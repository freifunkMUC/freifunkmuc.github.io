# How to Write Multi-Language Posts - Simple Guide

This is the **easiest way** to create posts in multiple languages without knowing HTML.

## Quick Start (Copy & Paste)

Just copy the template below into a new post file. Replace the text in each colored section with your content.

```markdown
---
layout: posts
title: "Your German Title Here"
description: "One or two German sentences for search engines."
date: 2026-01-31
categories: freifunk community
translations: [en, fr, es, ua]
---

<section data-lang="de" lang="de" class="language-content active" markdown="1">

Replace this with your German text. The title above is already the page heading.

## German section heading

You can write normally:
- Use bullet points
- **Make text bold**
- [Add links](https://example.com)
- Create | tables | like | this |

</section>

<section data-lang="en" lang="en" class="language-content" markdown="1">

## English title

Replace this with your English translation.

</section>

<section data-lang="fr" lang="fr" class="language-content" markdown="1">

## French title

Replace this with your French translation.

</section>

<section data-lang="es" lang="es" class="language-content" markdown="1">

## Spanish title

Replace this with your Spanish translation.

</section>

<section data-lang="ua" lang="uk" class="language-content" markdown="1">

## Ukrainian title

Replace this with your Ukrainian translation.

</section>
```

## What Each Line Means (For Reference)

- `description` = Shown by search engines, without it the entry stays empty
- `data-lang="de"` = This block is German, used by the language switcher
- `lang="de"` = Tells screen readers which language to speak. Ukrainian is `lang="uk"`, but `data-lang="ua"`
- `##` = Highest heading inside a post. Never use a single `#`, the title is the only one
- `class="language-content active"` = Show this by default
- `markdown="1"` = Render markdown inside this box
- The language switcher at the top of the page handles the rest automatically

## That's All You Need to Know!

- Just copy the template
- Replace the 5 text sections with your translations
- Save the file with format: `_posts/YYYY-MM-DD-your-title.md`
- Done! No HTML knowledge required.

The language switcher automatically:
- Shows German by default
- Saves user's choice in their browser
- Switches content when they click a language button
