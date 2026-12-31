---
title: "RELAY: Gaze-Guided Step Instructions in VR"
short: "RELAY: gaze-guided instructions in VR"
year: "2026"
kind: course
context: "Human-Computer Interaction course"
team: "Team of 3"
role: "Built most of the Unity prototype and the Gemini bridge"
summary: "A VR assistant for tasks where your hands are busy, like cooking. A look previews the next step, and the step moves on when the work itself shows it is done."
tools: ["Unity", "VIVE Focus Vision", "Quest 2", "Python", "Gemini"]
facts:
  - value: "291"
    label: "automated checks in the project"
  - value: "3.34°"
    label: "eye-calibration error in the pilot"
cover: "../../assets/projects/relay/step-card.jpg"
coverAlt: "The RELAY interface in VR: a banner saying step 3 is done, and a card for step 4, Close the cap."
order: 5
---

## The problem

Recipe apps and instruction videos assume a free hand. You are meant to tap Next with fingers that are covered in oil. Voice control helps a little, but saying "next" over and over is tiring and it mishears.

RELAY is a VR prototype that tries another way. It follows where you look and what you do.

![Two views of the kitchen scene, with a step card floating near the pan](../../assets/projects/relay/kitchen.png)
*The kitchen scene. The step card sits near the work, not in a fixed corner.*

## How it works

**A look previews.** Looking at the step card shows what comes next. A look only previews. It never moves the task forward by itself.

**The work advances the step.** The step moves on when there is evidence in the scene that it is done: a bottle is grabbed, a cap comes off, a pour reaches its line. There is still a controller button for moving on by hand.

**A language model fills the gaps.** A Python program on a laptop connects the headset to Gemini. Gemini writes the task steps, rewords a step when asked, finds ingredients, judges whether food is done, and suggests repairs when something goes wrong, such as too much oil in the pan. The person picks the repair. Nothing changes until they do.

**Code checks every answer.** Nothing from Gemini reaches the user unchecked. Code confirms that the names, the numbers and the order of steps match what the task allows. If the laptop link is down or slow, the task carries on with its pre-written text.

## Contribution

A team of three. Built most of the Unity prototype and the Gemini bridge. It runs standalone on the VIVE Focus Vision with eye tracking, and a second build for the Quest 2 uses head direction in place of eye gaze.

## Limits

Piloted only within the team. A proper study that compares it with a normal tap-to-advance interface was planned and not run, so there is no evidence yet that it is better. The pieces do work together, and 291 automated checks keep them that way.
