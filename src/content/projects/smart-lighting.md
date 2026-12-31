---
title: "Sustainable Lighting Management System"
short: "Sustainable lighting management system"
year: "2025"
kind: undergrad
context: "B.Tech major project, Nirma University"
team: "Individual"
summary: "Three small microcontroller boards that talk over MQTT and switch lights by daylight and by whether anyone is in the room."
tools: ["ESP32", "ESP8266", "MQTT", "Arduino C++", "OpenCV", "YOLOv8n"]
facts:
  - value: "3"
    label: "sensor and controller nodes"
  - value: "4"
    label: "kinds of sensor: lux, LDR, motion, obstacle"
cover: "../../assets/projects/lighting/nodes.jpg"
coverAlt: "Four photos of the breadboard prototype: a light sensor node, an LED under test, a motion sensor node and the relay controller."
order: 7
---

## The idea

Lights in classrooms and corridors are often left on in daylight or in empty rooms. This project switches them from two signals: how bright it already is, and whether someone is there.

## The hardware

There are three nodes, built on ESP32 and ESP8266 boards and programmed in Arduino C++.

- **Sensor nodes** read a BH1750 digital light sensor, an LDR (a resistor whose value changes with light), a PIR motion sensor and an infrared obstacle sensor.
- **A controller node** drives relays that switch the lights. It also has a manual override, so a person can always take over.

![The controller node on a breadboard, wired to a two-channel relay module with indicator LEDs lit](../../assets/projects/lighting/controller.jpg)
*The controller node and its relay module.*

## How the nodes talk

The nodes use MQTT, a lightweight publish and subscribe protocol. A sensor node publishes an event to a named topic, such as motion in a room. The controller subscribes to the topics it needs and decides what to switch. Adding a sensor means publishing to a new topic. Nothing else has to be rewired.

## The logic

The cheap LDR was calibrated against the lux readings of the BH1750, and thresholds were then set for switching by daylight. The firmware is a simple polling loop. It has no interrupts, sleep modes or real-time operating system, which would be the next things to add.

## Camera-based occupancy

Motion sensors miss people who sit still. Occupancy detection from a camera was prototyped with two detectors: the classic HOG person detector in OpenCV, and YOLOv8n, a small neural network.

## Power

Solar and wind power for a site were also estimated from Open-Meteo weather forecasts, to size an off-grid supply.

![A test board with a solar panel, a battery pack, a relay module and a lit LED](../../assets/projects/lighting/power-board.jpg)
*A test board with a solar panel and battery pack.*
