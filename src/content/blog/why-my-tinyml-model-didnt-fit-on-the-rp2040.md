---
title: "Why my barcode model didn’t fit on the RP2040"
description: "I trained a small CNN to find barcodes on a microcontroller. The model exported fine, then ran out of memory on the device. Here is what went wrong and what I would try next."
pubDate: 2026-12-14
tags: ["Embedded", "TinyML", "Machine Learning"]
category: Project
series:
  name: "TinyML on the RP2040"
  part: 1
draft: true
---

<!--
  DRAFT written by Claude from the facts on your portfolio. Rewrite it in your own words,
  fill in every TODO, then change `draft: true` to `draft: false` and push.
-->

For my master’s Project T at Hochschule Emden/Leer, I wanted a camera board to detect barcodes on its own, with no cloud and no laptop. The board was an Arducam Pico4ML: an RP2040 microcontroller, an HM01B0 camera, a small ST7735 LCD, all in a 3D-printed enclosure.

The model trained. It exported to INT8 TensorFlow Lite Micro. And then it would not run on the device. This post is about why.

## The setup

- **Hardware:** RP2040 (264 KB of SRAM, 2 MB of flash), HM01B0 camera, ST7735 LCD.
- **Model:** a small 3-layer CNN that predicts two things: whether a barcode is in the frame, and its bounding box.
- **Data:** a Kaggle barcode dataset, plus synthetic EAN-13 images I generated to add variety.
- **Training:** TensorFlow in Google Colab, then INT8 quantization for TensorFlow Lite Micro.

TODO: add a photo of the hardware and the input image size you used.

## Where it broke

TODO: describe what you saw: the error, a crash, a hard fault? How large were the model file and the tensor arena?

The short version: the model and its working memory (the *tensor arena*) needed more stack and RAM than the RP2040 could give it.

## What I learned

TODO: 2–4 concrete lessons. For example: check memory budgets before training, not after; how input resolution drives arena size; what the INT8 conversion did and did not save.

## What I would try next

TODO: for example: a smaller input resolution, depthwise-separable convolutions, a presence-only classifier first, or moving the arena to static memory.

---

If you have run vision models on an RP2040 or a similar microcontroller, I’d like to hear what worked for you. You can reach me on [LinkedIn](https://www.linkedin.com/in/akshay-c-kashyap/).
