# CLAUDE.md: Freifunk München website

Guidance for AI assistants and contributors in `freifunkMUC/freifunkmuc.github.io`.

## Stack

- Jekyll 4.4 (not the `github-pages` gem), dart-sass
- Minimal Mistakes 4.28 via `remote_theme`, used for **Liquid and layouts only**
- Site: https://ffmuc.net · default locale `de-DE`
- Homepage: `_pages/home.md`, `_includes/home-*.html`
- Styles: `_sass/ffmuc/*` — `assets/css/main.scss` is a one-line entry point

## Styles (strict)

**Do not import Minimal Mistakes' SCSS.** The theme compiles a skin's colours
to literal hex values across ~9,800 lines, so a dark mode can only be bolted on
one selector at a time, which is how the old contrast problems got in. We style
the theme's class names ourselves instead.

Every colour is a custom property in `_sass/ffmuc/_tokens.scss`. Light, dark and
`prefers-contrast: more` all derive from one place. Never hard-code a colour in a
component, and never add a `prefers-color-scheme` block outside `_tokens.scss`.

Two border tokens, and they are not interchangeable:
`--ff-border` is a decorative hairline, `--ff-border-ui` is for anything whose
edge carries meaning (inputs, buttons, control outlines) and meets 3:1.

The CI magenta `#de2c68` is exactly 4.50:1 on white, so it is a **graphic accent
only**. Text and links use `--ff-link` (`#a3004a`, 7.91:1).

## Screen readers and language (strict)

Posts carry their translations in `<section data-lang="xx">` blocks inside one
German page. Two rules:

- **`data-lang` is our own switch key; `lang` and `hreflang` must be BCP-47.**
  Ukrainian is `uk`. `ua` is the country. The `#ua` anchors stay for old links,
  so the two codes are mapped in `_includes/post-translations.html`.
- Every translated section needs `lang`. Without it a screen reader reads
  English, French, Spanish and Ukrainian with German pronunciation (WCAG 3.1.2).
  Put `lang` on the label only, never around German text.

Links that repeat (`Website`, `SVG`, `EN`) need a `visually-hidden` suffix
naming what they point at. A screen reader's link list shows link text with no
surrounding sentence, so four rows of "Website" are four identical links.

Do not auto-switch language from `navigator.language`. The URL is German, with
a German title and canonical; switching on the browser locale hid that from
readers and from rendering crawlers. A translation is shown when asked for.

## SEO

- `_includes/schema.html` is **deliberately empty** and must stay. It overrides
  the theme's, which emits a nameless `Organization` on the homepage, or
  `"@type": "Person"` if `site.social.type` is unset. The real record is the
  `Organization` + `WebSite` graph in `_includes/head/custom.html`, and `sameAs` comes
  from `site.social.links` so there is one source for it.
- Posts need `description:` front matter. The multilingual ones open with a
  `<section>` tag, so Jekyll's excerpt was empty and 31 pages shipped an empty
  meta description.
- `redirect_to:` in front matter makes a forwarding stub: instant refresh,
  `noindex`, canonical to the target. Never a nested `<head>` in the body, and
  never a delay a reader can notice.
- `_plugins/image_attributes.rb` adds `loading="lazy"` and intrinsic
  `width`/`height`. Most images are markdown `![]()` and cannot carry
  attributes, so this is a hook rather than markup.

## Checks before pushing

```bash
bundle exec jekyll build
python3 -I script/check-html.py _site   # landmarks, heading order, ids, alt text
npm install && npx playwright install chromium
node script/check-a11y.mjs              # axe-core, light + dark, desktop + mobile
```

Both run in CI. Both must be clean. Dark mode is audited separately on purpose.

## House style (strict)

The site should read as what it is: a volunteer association that has run a
network since 2014. Reviewers have flagged generated-looking design, so these
are out:

- Rows of three equal cards with an icon on top. Use a wide column and a narrow
  one (`.ff-split`), and give the route most people take more room.
- Stat/counter rows (big number, small label). Put figures in sentences.
- All-caps letter-spaced labels above headings, and badge pills above an `h1`.
- Gradients. There are none in the stylesheet; keep it that way.
- `transform: translateY()` lifts on hover. Change colour, not elevation.
- Arrows appended to link text.
- Left accent bars on cards and banners.
- Large corner radii and drop shadows. Radii are 2–4px; `--ff-shadow-sm/md` are
  `none`. Separate boxes with a 1px rule.
- Em dashes in German copy. Use a comma, a colon or a full stop.
- Marketing register and rule-of-three phrasing. Write what the thing does, name
  the real number, say when it broke.

## Hardware recommendations (strict)

When editing buy/hardware guidance (`mitmachen.md`, `firmware.md`, related copy):

**Only these two community sources may define which models we recommend:**

1. https://wiki.freifunk.net/Freifunk_Aachen/Hardware  
2. https://darmstadt.freifunk.net/mitmachen/kaufberatung/

Do **not** pull buy-lists from Ingolstadt, Lippe, MWU, random blogs, or model memory.

**Still required after picking models from Aachen/Darmstadt:**

- Verify the exact model appears on https://firmware.ffmuc.net/ (FFMUC images exist).
- Optional device map: https://firmware.ffmuc.net/.gluon-firmware-selector/devices.js
- Point to https://bitte-router-erneuern.ffmuc.net/ for retired/low-spec gear.
- Always warn: check **hardware revision** before purchase; prices are approximate.
- Cite Aachen/Darmstadt next to the list; add “Stand YYYY”.

Never invent support. If Aachen/DA recommend it but FFMUC has no image, say so or omit.

## Homepage UX

- Keep it **short**: hero + compact entry paths + **donation/membership banner** + compact service chips + treffen/status + news.
- Avoid repeating the same CTAs (Spenden/Mitglied/Mitmachen) in hero, path cards, and banner.
- Preserve the donation/support banner: it carries the mission (digitale Teilhabe).

## Mission surface

Reflect more than mesh Wi‑Fi: free network, DNS (`dns-setup.ffmuc.net`, listed on european-alternatives.eu), Meet (`meet.ffmuc.net`), IP lookup (`ip.ffmuc.net`), CryptPad, chat, stats, membership (`mitglieder.ffmuc.net`), donations (`spende.ffmuc.net`). Promote DNS and Meet prominently on home and `/dienste/`. Hub: `/dienste/`.

## Layout width

Posts and content pages are one centred column, `--ff-column` in
`_tokens.scss`. Text, headings, tables and boxes all fill it and share both
edges. Do not cap prose at a narrower `max-width` inside it: that is how
paragraphs once ended up in the left half of a 1268px page while the tables and
translated posts ran the full width.

The homepage and the taxonomy archives use `--ff-shell-wide`. `classes: wide`
only affects the archives now; on a content page it does nothing.

Links between posts say „Älterer Beitrag“ and „Neuerer Beitrag“
(`_includes/post-nav.html`). Not „Vorherige“/„Nächste“: readers took those for
swapped.

## Local dev

```bash
bundle exec jekyll serve --host 127.0.0.1 --port 4000 --livereload
```

## Don’t

- Don’t commit `_site/`, secrets, or huge vendor trees
- Don’t recommend EOL 4/32 or 8/64 class gear FFMUC is sunsetting
- Don’t remove membership/donation entry points from the homepage story

## Sprache (strict)

Die Design-Regeln oben haben ein Gegenstück im Text. Was Leserinnen und Leser
als maschinengeschrieben erkennen, ist selten ein einzelnes Wort, sondern eine
Figur, die sich wiederholt. Deshalb sind raus:

- Dreierfiguren mit Anapher: „ohne Passwort, ohne Anmeldung, ohne Zeitlimit“.
  Eine echte Aufzählung von Geräten oder Kostenposten ist etwas anderes und
  darf bleiben.
- „nicht X, sondern Y“ als Pointe. Schreib hin, was es ist.
- Dieselbe Satzfigur zweimal auf einer Seite, etwa zwei Sätze, die auf
  „fertig.“ enden.
- Floskeln: nahtlos, ganzheitlich, transformativ, skalierbar, innovativ,
  zukunftssicher, Mehrwert, maßgeschneidert.
- Gleichförmige Satzlängen. Ein Vierwortsatz neben einem langen ist gut.
- Haltungslosigkeit. Wer 40-Minuten-Limits doof findet, darf das schreiben.

Geviert- und Halbgeviertstriche sind in Überschriften als Trenner und in
Quellenangaben („RFC 8932 – BCP 232“) in Ordnung, im Fließtext nicht.

Gegenprobe vor dem Commit:

```bash
grep -rno -i 'nahtlos\|ganzheitlich\|transformativ\|skalierbar\|Mehrwert' *.md _includes/
```

## Slogan (strict)

> Die nichtkommerzielle Initiative für den Aufbau freier (Funk-)Netzwerke in München

Steht seit dem ersten Commit vom 01.09.2014 in der Config und wurde im August
2026 bei einem Homepage-Umbau versehentlich durch eine SEO-Beschreibung
ersetzt. Seitdem steht er wieder in der Hero-Überschrift und im Footer. Die
Klammer trägt beides: Netze allgemein, Funk im Besonderen, also auch DNS und
Meet. Nicht umformulieren.

Die Knoten stehen **nicht** überwiegend auf Balkonen. Nach den Knotennamen auf
`map.ffmuc.net`: 142 in Unterkünften und sozialen Einrichtungen, 122 in
Vereinen und Kultureinrichtungen, 22 in Cafés, 11 in Wohnungen.

## Änderungsdatum der Beiträge

`_plugins/post_modified.rb` setzt `last_modified_at` aus der Git-Historie und
zählt nur Commits, die den Text **unterhalb** des Front Matter geändert haben.
Sonst stempelt die nächste Sammeländerung alle Beiträge auf ein Datum.

- Eine Sammeländerung bekommt `[skip-modified]` in die Commit-Message, oder
  ihr Hash kommt in `.git-blame-ignore-revs`.
- Braucht `fetch-depth: 0`. Bei flachem Checkout setzt das Plugin **kein**
  Datum, statt ein falsches zu setzen.
- Angezeigt wird es unten im Beitrag, mit Link auf die Versionsgeschichte.

## Deployment

Pages baut über `.github/workflows/pages.yml` mit unserem Jekyll 4.4. Die
Repo-Einstellung Pages → Source steht auf „GitHub Actions". Vorher lief der
Legacy-Build mit dem `github-pages`-Gem, also Jekyll 3 mit Ruby-Sass: Das
kennt `@use` nicht und lieferte `main.css` als 13 Bytes Quelltext aus, lautlos.
Beide Workflows brechen jetzt ab, wenn `main.css` zu klein ist oder `@use`
enthält.

**`CNAME` darf nicht in `exclude:`.** Bei Actions wird nur das gebaute
Verzeichnis ausgeliefert; fehlt die Datei darin, ist die eigene Domain weg.

`www.freie-netze.org` liefert absichtlich den jeweiligen Testbranch aus. Ein
Push auf den Branch im Push-Trigger veröffentlicht ihn, sonst den Workflow von
Hand auf dem gewünschten Branch starten.

## Links prüfen

Statuscodes allein reichen nicht:

- **Soft-404:** `br.de/s/1ap5ymt` lieferte 200 mit dem Titel „Seite nicht
  gefunden". Also auch Titel auf Fehlerwörter prüfen.
- **Eigene Drosselung:** Die Versionsgeschichte-Links sorgen für ~55 Abrufe
  auf github.com. Ab etwa 50 antwortet GitHub mit 429. Das sind keine toten
  Links.
- **Veralteter Zertifikatsspeicher:** `curl` meldet hier Fehler bei gültigen
  Zertifikaten, etwa bei `picopeer.net`. Fehlschläge mit einem Browser
  gegenprüfen.
- **Bot-Sperren:** SZ, idealo und Arista antworten Automaten mit 403/406. Der
  Link ist trotzdem in Ordnung.

Totes Ziel umgezogen → neue Adresse. Ziel weg, Archivstand vorhanden →
`web.archive.org`, aber nur ein Stand mit Status 200, sonst verlinkt man eine
archivierte Fehlerseite. Nichts davon → Link raus und im Text sagen, dass es
den Beitrag gab. Alte Beiträge sind Zeitdokumente, keine Baustellen.

**Nicht mehr unsere Infrastruktur**, nie wieder verlinken: `37.120.168.150`,
`lqfb.freifunk-muenchen.de`, `liste.freifunk-muenchen.de`.
