---
title: "Medical Question Answering with RAG"
short: "Medical question answering with RAG"
year: "2025"
kind: independent
context: "Independent project"
team: "Individual"
summary: "A question-answering chatbot over 16,407 MedQuAD question and answer pairs, built to run on one free Colab GPU. It answers only from retrieved text and reuses answers for near-repeat questions."
tools: ["MiniLM", "FAISS", "Gemma-2B (4-bit)", "Gradio"]
facts:
  - value: "16,407"
    label: "question and answer pairs indexed"
  - value: "1"
    label: "T4 GPU, with the model in 4-bit"
order: 4
---

## What it is

RAG stands for retrieval-augmented generation. Before the model answers, the system looks up passages related to the question and hands them to the model with the question. The model then writes its answer from those passages, not from memory.

This one answers medical questions, with the limit that it had to run on a single free Colab T4 GPU.

## How it works

1. **Data.** MedQuAD is a public set of medical questions and answers from US National Institutes of Health websites. Its XML files were parsed into 16,407 clean question and answer pairs.
2. **Index.** Each pair is turned into a vector with MiniLM, a small sentence-embedding model. The vectors go into FAISS, a library for fast nearest-neighbour search.
3. **Retrieve.** A new question is embedded the same way, and FAISS returns the closest stored pairs.
4. **Answer.** Gemma-2B writes the answer from the retrieved text. The model is loaded in 4-bit precision so that it fits on the T4.

## Two details

**A semantic cache.** If a new question is close enough in meaning to one already answered, the stored answer comes back straight away and the model is never called. Repeat questions are common in a help-desk setting, and this makes them nearly free.

**A grounded prompt.** The prompt tells the model to answer only from the retrieved text. If it has to fall back on general knowledge, it must say so. Every answer ends with a medical disclaimer.

## What it is not

It is served through a small Gradio chat page. There was no formal evaluation, so no claim about accuracy is made. The point was to build the whole pipeline end to end under a tight memory limit.
