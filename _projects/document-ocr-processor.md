---
title: "Document OCR Processor"
date: 2024-04-01
description: "A batch document pipeline using Gemini 2.0 Flash to extract text while retaining useful structure such as tables, columns and headings."
importance: 1
category: "Document AI"
github: "nijinjose/document-ocr-processor"
# Set to true once the repository is public to show the "View repository" button.
repo_public: false
status: "shipped"
focus: "structure-aware extraction"
icon: "ocr"
visual: ocr
visual_alt: "A scanned delivery note becomes structured text with its heading, table and note kept. In a batch of four pages, one failure is recorded and the others finish."
visual_caption: "Headings and tables come out as structured text, ready to search or review. If one page fails, it is recorded and the batch carries on."
visual_note: "Sample content, for illustration."
social_image: /assets/img/social/document-ocr-processor.jpg
tags:
  - Python
  - Gemini
  - Batch processing
  - CLI
---

## The problem

Traditional OCR is good at recognising characters but often poor at reconstructing a document. Tables collapse into disconnected cells, multi-column pages lose their reading order and headings become indistinguishable from body text.

For downstream search, review and language-model workflows, that structure is often as important as the words themselves.

## The approach

I built a Python command-line tool that sends document images to Gemini 2.0 Flash with instructions to preserve the visible hierarchy. It supports individual files and folders, tracks progress during larger runs and isolates failures so one difficult page does not stop the full batch.

The output can be written per image or consolidated into one document, depending on the downstream workflow.

## Processing loop

1. Discover supported images and create a deterministic processing order.
2. Validate each file before making an external request.
3. Ask the multimodal model for structured text rather than an unformatted transcript.
4. Capture the result, request metadata and any failure state.
5. Continue through the batch and produce an explicit completion summary.

## Why a multimodal model

The model can reason about the relationship between visual regions instead of treating recognition and layout as completely separate stages. In practice, this is helpful for preserving tables, columns and document hierarchy.

The trade-off is equally important: a generative model can alter or infer text. That means high-stakes documents need validation, confidence checks and—where appropriate—a conventional OCR comparison rather than blind trust in a fluent output.

## Reliability choices

### Failure isolation

Each image is processed independently. Errors are recorded with the relevant file, while the remaining batch continues.

### Progress visibility

Long-running document jobs need visible progress and a final accounting of successes and failures. Without this, a CLI can appear healthy while silently dropping pages.

### Output flexibility

Per-page files make review and retry straightforward; consolidated output is more convenient for downstream reading and analysis. Supporting both avoids coupling extraction to one consumer.

## Next iteration

The next production step would add schema-based validation, duplicate-page detection, cost and latency telemetry, and a review queue for low-confidence extractions. That turns the script into an observable document-processing system rather than a model wrapper.
