---
title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
date: {{ .Date }}
draft: true
# One or more names from data/categories.yaml, most important first
categories: [Methods]
languages: [en]
blurb: What the reader will be able to do at the end.
# To use an image from the web, remove the # below and paste its address.
# Without it, the site uses thumbnail.jpg from this folder. For no picture, write: thumbnail: none
# thumbnail: https://example.org/image.jpg
thumbnail_alt: Describe the thumbnail for people who can't see it
toc: true
facts:
  - [Tools, "R 4.4, tidyverse"]
  - [Level, Beginner]
  - [Code, "[GitHub](https://github.com/SofiaG1l)"]
---
Say what the tutorial covers and what the reader needs before starting.

## Get the data

Explain where the data comes from and how to download it.

```r
library(tidyverse)

posts <- read_csv("posts.csv")
glimpse(posts)
```

## Analyse it

Explain each step before the code that does it.

```r
posts |>
  count(year, topic) |>
  ggplot(aes(year, n, colour = topic)) +
  geom_line()
```

## Limitations

| Issue | What it means |
| --- | --- |
| Coverage | Who is missing from the data |
| Access | What may change or stop working |

## References

1. Author, A. (Year). *Title*. Publisher. https://doi.org/...
