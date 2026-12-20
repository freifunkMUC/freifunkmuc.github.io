---
layout: single
title: Wie mache ich mit?
description: "In vier Schritten zum eigenen Freifunk-Knoten: Karte prüfen, empfohlenes Gerät kaufen, Firmware aufspielen und aufstellen. Mit Kaufberatung für Einsteiger."
permalink: /mitmachen/
classes: wide
author_profile: false
---

## In 4 Schritten zum eigenen Knoten

1. **Schau auf die Karte**, ob in deiner Nähe schon Freifunk ist → [map.ffmuc.net](https://map.ffmuc.net/)
2. **Kauf ein empfohlenes Gerät** (siehe unten). **Vor dem Bestellen** Modell und Version auf [firmware.ffmuc.net](https://firmware.ffmuc.net) prüfen
3. **Firmware aufspielen** und einrichten → [Router flashen][router-flashen] · [konfigurieren][router-konfigurieren]
4. **Aufstellen** (Fensterbank / möglichst hoch) und bei Fragen in den [Chat](https://chat.ffmuc.net/)

Keine Lust auf Technik? Wir helfen beim [Treffen/Kontakt][kontakt]. Du kannst auch [spenden](https://spende.ffmuc.net) oder [Mitglied werden](https://mitglieder.ffmuc.net).

---

## Welches Gerät brauche ich?

<div class="hw-guide" markdown="1">

### Für fast alle Einsteiger: das hier kaufen

<div class="hw-pick hw-pick--primary" markdown="1">

#### D-Link DAP-X1860

- **Warum:** klein, günstig, Wi‑Fi&nbsp;6, steckt einfach in die Steckdose  
- **Preis:** oft ab ca. 30&nbsp;€  
- **Gut für:** Wohnung, WG, kleines Büro, Café-Einstieg  
- **Achtung:** auf dem Karton/Gerät die **Hardware-Version** prüfen und im [Firmware-Selector](https://firmware.ffmuc.net) nach „DAP-X1860“ suchen

</div>

**Alternative, wenn der DAP-X1860 aus ist oder du LAN-Buchsen willst:**

| Wenn du … | Dann eher … | ca. |
| --- | --- | --- |
| einen klassischen Router mit LAN-Ports willst | **ZyXEL WSM20** (auch Multy&nbsp;M1 / Telekom Multy&nbsp;M1) | ~50&nbsp;€ |
| ein Mesh-Set im Angebot siehst | **D-Link COVR-X1860** (auch X1862/X1863) | ~50&nbsp;€/Set |
| gebraucht sparen willst | **FRITZ!Box 7520 oder 7530** (nur **ohne „AX“** im Namen) | ~30&nbsp;€ |

</div>

<div class="hw-guide" markdown="1">

### Spezialfälle (nur wenn’s wirklich passt)

<details class="hw-details" markdown="1">
<summary><strong>Draußen / Balkon / Hof</strong></summary>

- **ZyXEL NWA55AXE** (ca. 95–100&nbsp;€): wetterfest, Mast/Wand, PoE+  
- Montage und Strom (PoE) vorher planen  
- Im [Chat](https://chat.ffmuc.net/) kurz nachfragen, lohnt sich oft

</details>

<details class="hw-details" markdown="1">
<summary><strong>Viele Nutzer, Wand-AP, LTE, Experimentelles</strong></summary>

**Wand-AP / mehr Clients (oft gebraucht):**

- ZyXEL **NWA50AX** (~70&nbsp;€, PoE)  
- Extreme Networks **WS-AP-3825i** / **3915i** (gebraucht, PoE)  
- AVM **FRITZ!Box 4040** oder **Genexis Pulse EX400** (günstig/gebraucht)

**LTE unterwegs (nur dieses Modell):**

- ZTE **MF289F** / Vodafone **GigaCube 4G Z21**. Andere Gigacubes funktionieren nicht.

**Mehr Leistung / nur mit Erfahrung:**

- Acer **Connect Vero W6M** (Wi‑Fi&nbsp;6E)  
- Darmstadt „experimentell“: **NWA50AX Pro**, ASUS **RT-AX52**, **TUF AX4200**

**Richtfunk / Dach / weite Strecke:** nicht allein planen. Bitte [Chat](https://chat.ffmuc.net/) oder Treffen.

</details>

</div>

### Wichtige Kauf-Regeln

1. **Nur Modelle von der Liste** (bzw. Aachen/Darmstadt, siehe Quellen)  
2. **Immer Hardware-Version prüfen.** Gleiche Modellnummer, neue Technik innen = oft keine Firmware  
3. **Vor dem Bezahlen** auf [firmware.ffmuc.net](https://firmware.ffmuc.net) das exakte Gerät suchen  
4. Unsicher? Foto vom Typenschild in den [Chat](https://chat.ffmuc.net/)

**Quellen der Empfehlungen:**  
[Freifunk Aachen Hardware](https://wiki.freifunk.net/Freifunk_Aachen/Hardware) · [Freifunk Darmstadt Kaufberatung](https://darmstadt.freifunk.net/mitmachen/kaufberatung/)  
Stand: 2026. Vor Nutzung der Geräte: Images bei **Freifunk München** prüfen.

---

## So hängt du den Knoten richtig ein

- Am besten am **Gastnetz / Gäste-LAN** deines Heimrouters (FritzBox: siehe [FAQ][faq])  
- Der Freifunk-Knoten sieht dein privates Heimnetz normalerweise **nicht**  
- Du kannst begrenzen, wie viel Internet du teilst  
- Aufstellen: **Fenster**, möglichst frei Richtung Nachbarschaft

Mehr Hintergrund: [Was ist Freifunk?](/wasistfreifunk/)

## Auch ohne eigenen Freifunk-Router

Du brauchst keinen Knoten, um dabei zu sein:

- **Dienste nutzen:** DNS, Meet, CryptPad und mehr unter [Dienste](/dienste/) (auch ohne Freifunk-WLAN)
- Freifunk erklären, Standorte finden, auf Events helfen
- Design, Texte, Social Media
- An Diensten mitentwickeln
- [Spenden](https://spende.ffmuc.net) · [Mitglied werden](https://mitglieder.ffmuc.net)

## Hilfe

- [FAQ][faq] · [Chat](https://chat.ffmuc.net/) · [Kontakt / Treffen][kontakt] · [Wiki](https://ffmuc.net/wiki/)

[faq]: /faq/
[kontakt]: /kontakt/
[router-flashen]: https://ffmuc.net/wiki/doku.php?id=knb:download#router_flashen_-_aufspielen_der_freifunk-firmware
[router-konfigurieren]: https://ffmuc.net/wiki/doku.php?id=knb:gui
