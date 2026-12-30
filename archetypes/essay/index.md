---
title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
date: {{ .Date }}
draft: true
# One or more names from data/categories.yaml, most important first
categories: [Climate]
languages: [en]
blurb: One or two sentences that say what the reader will learn. Shown on the Writing page and under the title.
# To use an image from the web, remove the # below and paste its address.
# Without it, the site uses thumbnail.jpg from this folder. For no picture, write: thumbnail: none
# thumbnail: https://example.org/image.jpg
thumbnail_alt: Describe the thumbnail for people who can't see it
---
Open with the point you want to make, or with a short story that leads to it.

## The first part of the argument

Explain it in plain words. Link to [your sources](https://example.org) as you go.

> A quote or a sentence you want readers to remember.

## The second part of the argument

Add a picture by putting it in this folder and removing the comment marks below.

<!-- ![What the picture shows](picture.jpg "The caption, with its source") -->

## What we can do

End with something the reader can do or think about.

## References

1. Author, A. (Year). *Title*. Publisher. https://doi.org/...
