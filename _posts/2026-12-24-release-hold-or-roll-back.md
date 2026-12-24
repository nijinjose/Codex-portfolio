---
title: "Release, hold or roll back?"
date: 2026-12-24 00:00:00 +0000
description: "A model can score better on average and still be worse for some customers. Change its test results and see what a release gate decides."
demo: release-gate
social_image: /assets/img/social/release-gate.jpg
tags:
  - mlops
  - model-release
  - responsible-ai
---

## The average can hide the problem

A new model is usually compared with the current one on a single score. If the score is better, the model looks ready.

But an average mostly describes the largest group. If one customer in ten gets worse results and the other nine get slightly better ones, the average still improves. In the demo, choose "Better on average", then switch between the two gates.

## What each check is for

- **Overall error:** is the new model worth releasing at all?
- **Smallest group:** does the improvement come at someone's expense?
- **Response time:** is the answer still useful by the time it arrives?
- **The 5% trial:** do live results match the tests?

## Holding is cheap, rolling back takes preparation

When a model is held, no customer has seen it. The only cost is time.

A rollback is for the model that passes its tests and then does worse with real customers. It only works if the current model is still running, the switch back has been practised, and something is watching the trial.

Some outcomes take months to arrive, so a short trial can't always measure error. It then has to watch faster signals, such as the mix of predictions, missing values and response times.

## Agree the limits first

The hardest part of a gate isn't the code. It's agreeing the limits before anyone sees the results. Afterwards, every near miss looks like a special case.

For each check, write down:

1. The limit, and why it's set there.
2. Who can approve an exception.
3. What happens next if the model is held.

## How the demo works

The model, its results and the limits are all made up. The smallest group is one customer in ten.

The full gate holds a model if overall error rises at all, if error for the smallest group rises by more than 2%, or if an answer takes longer than 100 ms. It rolls back if error rises by more than 2% in the trial.

A real gate also has to allow for chance. A small group needs enough data before a 2% change means anything.
