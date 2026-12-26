---
layout: single
title: Kontakt
description: "Kontakt zu Freifunk München: Treffen, Chat, Mastodon, Presse, Hilfe und Ticketsystem sowie Abuse-Kontakt und Anlaufstelle für Auskunftsersuchen."
permalink: /kontakt/
classes: wide
author_profile: false
---

{% include treffen.html %}

Twitter: [@FreifunkMUC](https://twitter.com/FreifunkMUC)

Mastodon: [@FreifunkMUC](https://social.ffmuc.net/@freifunkMUC)

## Chat

Mattermost: [https://chat.ffmuc.net](https://chat.ffmuc.net/) / [Firmware Development](https://chat.ffmuc.net/freifunk/channels/firmware)

## Presse

E-Mail: [presse@ffmuc.net](mailto:presse@ffmuc.net)

## Kontakt / Hilfe / Ticketsystem

E-Mail: [hilfe@ffmuc.net](mailto:hilfe@ffmuc.net) / Web: [tickets.ffmuc.net](https://tickets.ffmuc.net)

## Verschlüsselt schreiben (PGP)

Für Auskunftsersuchen, Abuse-Meldungen und alles andere, was nicht offen über
den Tisch soll, gibt es einen PGP-Schlüssel des Vereins. Er deckt unter
anderem `hilfe@ffmuc.net` ab.

<dl class="ff-bank">
  <dt>Fingerprint</dt>
  <dd><code>6F05 1F93 81AF D581 3FC0&nbsp;&nbsp;ABF0 1FF2 5C13 4699 D63D</code></dd>
  <dt>Verfahren</dt>
  <dd>Ed25519, gültig vom 08.08.2025 bis 07.08.2030</dd>
  <dt>Schlüssel</dt>
  <dd>
    <a href="/assets/pgp/hilfe-ffmuc-net.asc" download>hier herunterladen<span class="visually-hidden">: PGP-Schlüssel als ASC-Datei</span></a>
    oder <a href="https://keys.openpgp.org/vks/v1/by-fingerprint/6F051F9381AFD5813FC0ABF01FF25C134699D63D" rel="noopener">bei keys.openpgp.org<span class="visually-hidden">: denselben Schlüssel</span></a>
  </dd>
</dl>

Importieren lässt er sich direkt aus dem Keyserver:

```
gpg --locate-keys hilfe@ffmuc.net
```

Oder aus der Datei hier, mit anschließendem Abgleich des Fingerprints:

```
curl -O https://ffmuc.net/assets/pgp/hilfe-ffmuc-net.asc
gpg --show-keys --with-fingerprint hilfe-ffmuc-net.asc
```

Bitte vergleich den Fingerprint vor dem ersten Verschlüsseln mit einer zweiten
Quelle, zum Beispiel über unseren [Chat](https://chat.ffmuc.net). Ein
Fingerprint, den du nur von genau der Seite hast, die du prüfen willst, belegt
nichts.

## Abuse-Kontakt / Anlaufstelle für Auskunftsersuchen

E-Mail: [abuse@ffmuc.net](mailto:abuse@ffmuc.net)

## Wiki, Bugtracker, ...

[Freifunk München Wiki](https://ffmuc.net/wiki) \\
[Bugtracker](https://github.com/freifunkMUC/freifunkmuc.github.io/issues)

## Daten

Von allen Besuchern werden gespeichert:

- Datum/Uhrzeit,
- die abgerufene Seite,
- Statuscode des Webservers,
- Browser/Betriebssystem,
- der Referer.

Wie lange diese Logfiles aufbewahrt werden, steht in der
[Datenschutzerklärung](/privacy/). Wir geben die geloggten Daten nicht an Dritte weiter. Wir versuchen, im Rahmen der üblichen Vorsichtsmaßnahmen zur Sicherung unseres Servers zu verhindern, dass Dritte von diesen Daten Kenntnis erlangen.
