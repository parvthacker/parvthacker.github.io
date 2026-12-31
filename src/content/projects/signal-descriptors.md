---
title: "Efficient Time Series SSL via Signal Descriptors"
short: "Signal descriptors for time-series SSL"
year: "2026"
kind: research
context: "IEEE DSAA 2026"
team: "With Ayush Shrivastava and Prof. Nipun Batra"
role: "Co-first and corresponding author"
summary: "Self-supervised learning for sensor signals where the encoder learns by predicting statistical, temporal and spectral descriptors of the raw signal. No augmentations, no contrastive pairs."
tools: ["PyTorch", "TSFEL", "ResNet-18", "PatchTST", "MLP-Mixer"]
links:
  - label: "Lab page"
    href: "https://sustainability-lab.github.io/papers/2026/signal-descriptors.html"
  - label: "PDF"
    href: "https://sustainability-lab.github.io/papers/2026/signal-descriptors-dsaa2026.pdf"
  - label: "Code"
    href: "https://github.com/parvthacker/SSL-for-Time-Series"
  - label: "BibTeX"
    href: "https://sustainability-lab.github.io/papers/bibtex/signal-descriptors2026.bib"
facts:
  - value: "1,360"
    label: "experiments"
  - value: "3.44"
    label: "average rank on HHAR, best of 9 methods"
  - value: "4.25"
    label: "average rank on PPG-DaLiA, best of 9 methods"
  - value: "Lowest"
    label: "compute cost of all methods"
cover: "../../assets/projects/signal-descriptors/rank-vs-compute-ppg.png"
coverAlt: "Scatter plot of average rank against relative compute. The signal-descriptor methods sit at the bottom left, with the best ranks and the least compute."
coverFit: contain
coverInBody: true
order: 1
publication:
  venue: "IEEE DSAA 2026"
  venueLong: "IEEE International Conference on Data Science and Advanced Analytics (DSAA), 2026"
  note: "* Equal contribution. An earlier version was an oral at the MILETS workshop at KDD 2026."
  authors:
    - name: "Parv Thacker"
      me: true
      star: true
    - name: "Ayush Shrivastava"
      star: true
    - name: "Nipun Batra"
---

## The problem

Self-supervised learning (SSL) trains a model on unlabelled data by giving it a task it can check by itself. Most SSL methods for time series borrow from images. They make altered copies of a signal by adding jitter, reversing it, shuffling pieces or masking parts, and train the model to treat the copies as the same thing.

That works for photos. A flipped cat is still a cat. A sensor signal is different, because its shape carries the meaning. Reverse a pulse wave or shuffle its pieces and you can end up with a signal no body could produce.

![An original PPG window, and the same window after jitter, time reversal, permutation and masking](../../assets/projects/signal-descriptors/augmentations.png)
*Common augmentations applied to a pulse (PPG) window. Several of them change what the signal means.*

## The idea

Signal processing already has names for what matters in a signal. A descriptor is a single number computed from a window of signal. Some are statistical (mean, variance, skewness), some are temporal (zero-crossing rate, autocorrelation) and some are spectral (dominant frequency, spectral centroid).

The descriptors are computed with the TSFEL library, and the encoder is trained to predict them from the raw signal with a plain mean squared error loss. There are no augmentations and no contrastive pairs. Versions with 15, 30, 45 and 90 descriptors per channel were tried.

## Evaluation

A single good number says little in SSL, because rankings between methods change with the setup. So the methods were run over a grid and compared by their average rank across all of it.

- **Datasets:** HHAR (activity recognition from phone and watch motion sensors) and PPG-DaLiA (heart rate from a wrist pulse sensor and accelerometer).
- **Backbones:** ResNet-18, an MLP, MLP-Mixer and PatchTST.
- **Baselines:** BYOL, Barlow Twins, TS2Vec, SimMTM and MPM.
- **Settings:** frozen and fine-tuned encoders, 5% and 100% of the labels, and several learning rates.

That is 1,360 experiments in total.

## Results

The 90-descriptor version had the best average rank on both datasets, 3.44 on HHAR and 4.25 on PPG-DaLiA, out of nine methods. It also needed the least compute. On HHAR, Barlow Twins came a close second, at roughly twice the compute.

![Average rank against relative compute on PPG-DaLiA](../../assets/projects/signal-descriptors/rank-vs-compute-ppg.png)
![Average rank against relative compute on HHAR](../../assets/projects/signal-descriptors/rank-vs-compute-hhar.png)
*Average rank against relative compute, on PPG-DaLiA (left) and HHAR (right). Lower and further left is better.*

The paper is careful about scope. These are two wearable benchmarks. The result says descriptors are a strong and cheap source of supervision there. It does not say they beat everything everywhere.

## Contribution

Co-first author with Ayush Shrivastava, and corresponding author. Wrote the PyTorch framework that ran every experiment. Sweeps are described in JSON files, and models and SSL methods plug in through registries, so adding a method does not mean touching the training loop.

Oral presentation of an earlier version at the MILETS workshop, KDD 2026.
