# Webseite von Freifunk München

Quelltext von [ffmuc.net](https://ffmuc.net), gebaut mit [Jekyll](https://jekyllrb.com).

## Lokal ansehen

Du brauchst Ruby 3.4 und Bundler.

```bash
git clone https://github.com/freifunkMUC/freifunkmuc.github.io.git
cd freifunkmuc.github.io
bundle install
bundle exec jekyll serve
```

Die Seite liegt dann unter http://localhost:4000 und baut sich bei jeder Änderung neu.

## Wo liegt was?

| Pfad | Inhalt |
|---|---|
| `_posts/` | Beiträge, Dateiname `JJJJ-MM-TT-titel.md` |
| `*.md` | einzelne Seiten wie `mitmachen.md` oder `dienste.md` |
| `_pages/home.md`, `_includes/home-*.html` | Startseite |
| `_data/` | Navigation, Unterstützer, Freifunk-Gruppen |
| `_sass/ffmuc/` | Gestaltung, alle Farben stehen in `_tokens.scss` |

Layouts und Vorlagen kommen teilweise vom Theme [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes), das Stylesheet ist unser eigenes.

## Beitrag schreiben

Lege eine Datei in `_posts/` an. `description` ist der Text, den Suchmaschinen anzeigen:

```yaml
---
layout: posts
title: "Titel des Beitrags"
description: "Worum es geht, in ein bis zwei Sätzen."
date: 2026-12-31
categories: freifunk community
---
```

Übersetzungen kommen in denselben Beitrag, siehe [MULTILANG_SIMPLE_GUIDE.md](MULTILANG_SIMPLE_GUIDE.md).

## Prüfen

Diese Prüfungen laufen auch bei jedem Pull Request und müssen fehlerfrei sein:

```bash
bundle exec jekyll build
python3 -I script/check-html.py _site
npm install && npx playwright install chromium
node script/check-a11y.mjs
```

## Mitmachen

Änderungen bitte als Pull Request. Nach dem Merge auf `main` geht die Seite von selbst online. Regeln zu Gestaltung, Sprache und Barrierefreiheit stehen in [CLAUDE.md](CLAUDE.md), sie gelten für alle.
