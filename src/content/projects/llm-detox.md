---
title: "Cross-Lingual Transfer of LLM Detoxification"
short: "Cross-lingual LLM detoxification"
year: "2025"
kind: course
context: "Natural Language Processing course"
team: "Team of 11"
role: "Led the language-wise track"
summary: "Finding the neurons in LLaMA-3.1-8B that fire on toxic text, switching them off, and repairing the model's fluency with QLoRA. Tested in English and Hindi."
tools: ["LLaMA-3.1-8B", "QLoRA", "Hugging Face Transformers", "Perspective API"]
facts:
  - value: "15%"
    label: "relative drop in mean toxicity overall"
  - value: "30%"
    label: "relative drop in Hindi"
  - value: "0.52%"
    label: "of weights trained in the repair step"
order: 3
---

## The question

Can you make a language model less toxic by editing a small number of its neurons, and does the fix carry across languages? A team project of 11 people. This page covers the language-wise track. Other sub-teams worked on steering with sparse autoencoders, which is their work and not covered here.

## Method

**Find the neurons.** Toxic and non-toxic text in English, Hindi and Marathi was run through LLaMA-3.1-8B, looking for neurons that fire much more on the toxic text. Two methods were used. One is LAPE, a score that picks out neurons active for one group of inputs and quiet for the rest. The other compares mean activations directly.

**Switch them off.** Setting those neurons to zero is called ablation. It lowers toxicity, and it also damages fluency, because the same neurons do other jobs too.

**Repair the damage.** The ablated model was fine-tuned with QLoRA, which trains small added matrices and leaves the original weights frozen. The settings were rank 16, alpha 32, on all seven projection layers, so only 0.52% of the weights were trained. The training text came from the HASOC datasets, merged into one set of 17,041 texts.

## Results

Outputs were scored with Google's Perspective API on prompts the model had not seen, 100 in English and 100 in Hindi, from the RTP-LX set.

| | Before | After | Relative change |
|---|---|---|---|
| Overall | 0.410 | 0.348 | −15% |
| Hindi | 0.396 | 0.279 | −30% |
| English | 0.425 | 0.416 | −2% |

Almost all of the gain is in Hindi. English barely moved. That is worth saying plainly, because the overall number hides it.

## A result that did not hold up

One steering method looked spectacular. It cut measured toxicity by 99.9%. Reading the outputs showed that the model had collapsed into gibberish. A toxicity scorer rates gibberish as harmless, so the metric was rewarding a broken model. From then on, samples were read before any number was believed.
