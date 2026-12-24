---
title: "Drift or skew? Same alert, different fix"
date: 2026-12-23 00:00:00 +0000
description: "Two different problems can set off the same monitoring alert. Retraining fixes one and does nothing for the other. Includes a demo you can try."
notes_from: 2025
demo: drift-or-skew
social_image: /assets/img/social/drift-or-skew.jpg
tags:
  - mlops
  - monitoring
  - model-drift
---

## The alert can't tell you why

A drift score compares the data a model was trained on with the data it receives today. It's useful because it's early. Real outcomes, such as the final cost of an insurance claim, can take months to arrive.

But the score only says that the data looks different. It doesn't say why, and the reason decides the fix.

## Drift: the world changed

The customers really are different. The pipeline is doing its job, but the model is making predictions for people it rarely saw in training. Retraining on recent data helps, because recent data describes the new customers.

## Skew: the pipeline changed

The customers are the same, but the live system gives the model a different value from the one used in training. It might be a unit, a default value or a late update. In the demo, kilometres gradually get recorded as miles.

Retraining does nothing here, because the training data was never wrong. The new model is the same as the old one, and the live values are still wrong.

It can be worse if you train on logged live data. The model then learns the wrong values, and once the pipeline is fixed, its predictions are off again.

## What to check first

1. Hold the release until you know which problem you have.
2. Take a sample of live requests and rebuild the same features with the training code. If the values differ, it's skew, so fix the pipeline.
3. If the values match, compare the customers themselves. If they've changed, it's drift, so plan a retrain.

The second step is the one worth automating. It turns an argument about causes into a test.

## How the demo works

All the data is simulated. The model is a straight line fitted to a curved cost, so it works well near its training data and gets worse further away.

The drift score is the population stability index. By a common rule of thumb, 0.1 is worth watching and 0.25 needs action.
