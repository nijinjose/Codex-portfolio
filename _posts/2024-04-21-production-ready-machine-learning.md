---
title: "What I mean by production-ready machine learning"
date: 2024-04-21 00:00:00 +0000
description: "A model is only one component. Production readiness comes from the feedback loops, controls and operational choices around it."
social_image: /assets/img/social/production-ready.jpg
tags:
  - mlops
  - responsible-ai
  - systems
---

Most machine-learning projects have a moment when the notebook looks finished. The metric is strong, the chart is convincing and the model can answer the question it was trained to answer.

That is the point where the systems work begins.

## The model is not the product

A production system has to receive inputs it did not choose, run on infrastructure it does not fully control and produce decisions for people who were not in the training loop. Its job is larger than prediction.

For me, “production-ready” means the team can answer five questions:

1. What happens when the input is late, missing or different from training data?
2. Can we reproduce the model and the data assumptions behind it?
3. Who can see why a particular version was released?
4. How do we know when performance or behaviour changes?
5. What is the safe failure mode?

These questions move the centre of gravity from a single artefact to a lifecycle.

## Build the feedback loop

The useful unit of MLOps is not a pipeline diagram. It is a feedback loop that connects observation to action.

A prediction service emits operational and model signals. Monitoring turns those signals into evidence. A review process decides whether the evidence warrants investigation, retraining or rollback. The delivery system then makes that response controlled and repeatable.

If any part is missing, “automation” can simply make uncertainty move faster.

## Validation belongs in the architecture

Validation is often presented as a gate immediately before deployment. In mature systems it is a set of controls distributed through the lifecycle:

- data contracts before training;
- reproducible feature and label logic;
- performance checks across meaningful groups;
- load and failure testing around the service;
- approval evidence tied to the released version;
- post-release monitoring with an owned response path.

This matters even more in regulated environments. A validation document created after the engineering decisions cannot substitute for controls designed into those decisions.

## Observability is a product feature

CPU and memory are necessary signals, but they do not tell us whether a model is still useful. The operational view needs to connect service health with data quality, prediction behaviour and business outcomes.

The exact metrics depend on the system. The principle does not: monitoring should help somebody make a decision. Dashboards without an owner, threshold or response path are decoration.

## Prefer legible systems

There is a natural temptation to make an ML platform impressive. More services, more abstraction and more automation can look like maturity.

I prefer legibility: a new engineer should be able to identify where data enters, how a model version is produced, which evidence allowed it to ship and what happens when it misbehaves. Complexity has to earn its place by removing a real constraint.

## The working definition

A production-ready ML system is one that a team can operate, explain and change safely.

The model matters. But the lasting engineering value lives in the loop around it: reproducibility, delivery, observation, governance and response. That is the part I want to document in these notes.
