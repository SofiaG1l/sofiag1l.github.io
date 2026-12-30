---
title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
date: {{ .Date }}
draft: true
# One or more names from data/categories.yaml, most important first
categories: [AI and society]
languages: [en]
blurb: What the event was about, in one sentence.
# To use an image from the web, remove the # below and paste its address.
# Without it, the site uses thumbnail.jpg from this folder. For no picture, write: thumbnail: none
# thumbnail: https://example.org/image.jpg
thumbnail_alt: Describe the thumbnail for people who can't see it
facts:
  - [When, 1 January 2027]
  - [Where, "Vrije Universiteit Amsterdam"]
  - [With, "Names of the co-organisers"]
  - [Slides, "[Download](https://example.org)"]
---
Say why the event took place and who came.

## What we discussed

- **First topic:** the main point
- **Second topic:** the main point

## What I took away

Two or three things you learned.

## What comes next

Say what will follow from the event, and how readers can take part.
