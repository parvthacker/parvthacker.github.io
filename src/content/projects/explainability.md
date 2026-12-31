---
title: "Reliability of Explainability Methods"
short: "How reliable are explainability methods?"
year: "2026"
kind: course
context: "Deep Learning course"
team: "Team of 3"
summary: "Four popular ways of explaining an image classifier, compared on three models. Which explainer you pick changed the result far more than which model you were explaining."
tools: ["PyTorch", "Grad-CAM", "Integrated Gradients", "LIME", "SHAP"]
facts:
  - value: "4 × 3"
    label: "explainers and models compared"
  - value: "21.5 vs 3.7"
    label: "ANOVA F for explainer and for model"
order: 6
---

## The question

An explainability method takes an image classifier and a picture, and highlights the pixels that it says drove the prediction. There are many such methods, and they often disagree about the same picture. The question was how far they can be trusted.

## What was compared

Four explainers: Grad-CAM, Integrated Gradients, LIME and SHAP. Three models: VGG-16, ResNet-50 and ViT-B/16.

Every explanation was scored on two things.

- **Faithfulness.** Delete the pixels the explainer says matter most, and see how far the model's confidence falls. If the pixels really mattered, it should fall a lot.
- **Stability.** Add a little noise to the picture and explain it again. A good explanation should hardly change.

## Results

The choice of explainer moved faithfulness far more than the choice of model did. In a one-way analysis of variance, the F statistic was 21.5 across explainers and 3.7 across models. A larger F means the groups differ more.

In plain words: an explanation tells you a good deal about the explainer you chose, and less than you would hope about the model.

## Limits

This was a small course study. It used 20 images and one deletion-based measure of faithfulness, with no follow-up tests between pairs of methods. The direction of the finding is more trustworthy than the exact numbers.
