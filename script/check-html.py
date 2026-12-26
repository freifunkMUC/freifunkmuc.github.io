#!/usr/bin/env python3
"""Structural and accessibility checks over the built site.

Run after `bundle exec jekyll build`:

    python3 script/check-html.py _site

Catches the kind of thing that is invisible in a browser until somebody
arrives with a screen reader: duplicate ids, two main landmarks, images
without alt, links whose only content is an icon, headings that skip a level.
Exits non-zero if anything in ERRORS is found.
"""
import sys, os, re, html
from collections import Counter, defaultdict

ERRORS, WARNINGS = [], []

TAG = re.compile(r'<(/?)([a-zA-Z0-9-]+)((?:\s+[^<>]*?)?)/?>', re.S)
ATTR = re.compile(r'([a-zA-Z-]+)\s*=\s*"([^"]*)"')


def attrs(s):
    return {k.lower(): v for k, v in ATTR.findall(s)}


def strip_tags(s):
    return re.sub(r'<[^>]+>', '', s)


def check(path, rel):
    doc = open(path, encoding='utf-8', errors='replace').read()
    body = doc[doc.find('<body'):] if '<body' in doc else doc

    def err(msg):
        ERRORS.append(f'{rel}: {msg}')

    def warn(msg):
        WARNINGS.append(f'{rel}: {msg}')

    # --- duplicate ids ----------------------------------------------------
    ids = [a['id'] for _, _, s in TAG.findall(doc) for a in [attrs(s)] if a.get('id')]
    for i, n in Counter(ids).items():
        if n > 1:
            err(f'duplicate id="{i}" ({n}x)')

    # --- landmarks --------------------------------------------------------
    mains = len(re.findall(r'<main\b', body)) + len(re.findall(r'role="main"', body))
    if mains > 1:
        err(f'{mains} main landmarks (must be 1)')
    if mains == 0:
        err('no main landmark')

    h1s = re.findall(r'<h1\b[^>]*>(.*?)</h1>', body, re.S)
    if len(h1s) > 1:
        err(f'{len(h1s)} <h1> elements')
    if not h1s:
        warn('no <h1>')

    # --- heading order ----------------------------------------------------
    levels = [int(m.group(1)) for m in re.finditer(r'<h([1-6])\b', body)]
    prev = 0
    for lv in levels:
        if prev and lv > prev + 1:
            warn(f'heading jumps h{prev} -> h{lv}')
        prev = lv

    # --- images -----------------------------------------------------------
    for m in re.finditer(r'<img\b([^>]*)>', body):
        a = attrs(m.group(1))
        if 'alt' not in a:
            err(f'<img> without alt: {a.get("src", "?")}')

    # --- links ------------------------------------------------------------
    for m in re.finditer(r'<a\b([^>]*)>(.*?)</a>', body, re.S):
        a, inner = attrs(m.group(1)), m.group(2)
        href = a.get('href', '')
        text = html.unescape(strip_tags(inner)).strip()
        has_img_alt = bool(re.search(r'<img[^>]*\balt="[^"]+"', inner))
        labelled = a.get('aria-label') or a.get('title')
        if not href and 'name' not in a:
            warn('<a> without href')
        if not text and not has_img_alt and not labelled:
            err(f'link with no accessible name: href="{href}"')
        if href.startswith('http') and 'target="_blank"' in m.group(1) and 'noopener' not in m.group(1):
            warn(f'target=_blank without rel=noopener: {href}')

    # --- buttons ----------------------------------------------------------
    for m in re.finditer(r'<button\b([^>]*)>(.*?)</button>', body, re.S):
        a, inner = attrs(m.group(1)), m.group(2)
        text = html.unescape(strip_tags(inner)).strip()
        if not text and not a.get('aria-label'):
            err('button with no accessible name')

    # --- leftovers --------------------------------------------------------
    if re.search(r'<style\b', body):
        warn('inline <style> in body')
    for bad in ('PLATZHALTER', 'TODO', 'FIXME', 'Lorem ipsum'):
        if bad in body:
            err(f'placeholder text left in page: {bad!r}')

    # --- language ---------------------------------------------------------
    if not re.search(r'<html[^>]*\blang="', doc):
        err('<html> without lang')


def main(root):
    n = 0
    for dirpath, _, files in os.walk(root):
        for f in files:
            if f.endswith('.html'):
                n += 1
                p = os.path.join(dirpath, f)
                check(p, os.path.relpath(p, root))

    print(f'checked {n} pages\n')
    if WARNINGS:
        print(f'--- {len(WARNINGS)} warnings ---')
        for w in sorted(set(WARNINGS))[:60]:
            print(' ', w)
        extra = len(set(WARNINGS)) - 60
        if extra > 0:
            print(f'  … and {extra} more')
        print()
    if ERRORS:
        print(f'--- {len(ERRORS)} ERRORS ---')
        for e in sorted(set(ERRORS))[:60]:
            print(' ', e)
        extra = len(set(ERRORS)) - 60
        if extra > 0:
            print(f'  … and {extra} more')
        return 1
    print('no errors')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else '_site'))
