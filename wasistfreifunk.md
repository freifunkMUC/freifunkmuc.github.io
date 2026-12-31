---
layout: single
title: Was ist Freifunk?
description: "Freifunk ist ein freies, gemeinschaftlich betriebenes WLAN ohne Login und Tracking. Erfahre, wie Freifunk München funktioniert und warum es das Netz gibt."
permalink: /wasistfreifunk/
video: true
classes: wide
author_profile: false
---

## Kurz gesagt

**Freifunk** ist ein freies, gemeinschaftlich betriebenes WLAN-Netz. In München und Umgebung bauen wir mit vielen kleinen Routern („Knoten“) ein offenes Netz auf, das **ohne Login, ohne Registrierung und ohne Tracking** nutzbar ist.

Freifunk München ist Teil der bundesweiten Freifunk-Idee und wird vor Ort von der Community und dem Verein **Freie Netze München e.V.** getragen. Neben freiem WLAN betreiben wir offene digitale Dienste für **digitale Teilhabe**, etwa [privates DNS](https://dns-setup.ffmuc.net), [Videokonferenzen](https://meet.ffmuc.net) und [verschlüsselte Collaboration-Tools](https://cryptpad.ffmuc.net). Übersicht: [Dienste](/dienste/).

<p>
<video
    id="ffmuc"
    class="video-js"
    controls
    width="640"
    height="264"
    preload="auto"
    class="video-js vjs-default-skin col-xs-12"
    data-setup="{}"
  >
    <source src="/assets/media/freifunk.mp4" type="video/mp4">
    <source src="/assets/media/freifunk.webm" type="video/webm">
  </video>
</p>

## Warum gibt es Freifunk?

Wir finden: **Zugang zu Netz und digitalen Diensten ist ein Grundrecht**, unabhängig vom Geldbeutel und ohne unnötige Datensammlung.

Deshalb:

- bauen wir **offene Funknetze** in der Nachbarschaft, in Cafés, Vereinen und öffentlichen Orten
- leiten wir den Internetverkehr über **zentrale Gateways** des Vereins aus, damit Anfragen
  und Abmahnungen nicht beim Anschluss der Person landen, die den Knoten aufgestellt hat
- betreiben wir **in Europa gehostete** Dienste mit Fokus auf Datenschutz
- veröffentlichen wir Knotenzahlen und Auslastung auf [stats.ffmuc.net](https://stats.ffmuc.net/)

Freifunk ist nichtkommerziell und offen. Keiner Firma gehört das Netz: Die Knoten gehören den Leuten, die sie aufstellen, die Server und Gateways betreibt der Verein. Es lebt von Menschen, die mitmachen.

## So nutzt du Freifunk

1. Suche in den WLAN-Einstellungen nach **`muenchen.freifunk.net`**. An Knoten mit der
   älteren Firmware steht ein Segment dahinter, etwa `muenchen.freifunk.net/muc_sued`.
   Im Umland tragen die Netze den Namen der jeweiligen Gruppe.
2. Verbinde dich, **ohne Passwort und ohne Account**.
3. Fertig. Viele Orte siehst du auf der [Knotenkarte](https://map.ffmuc.net/).

Tipp: Freifunk ist ein Community-Netz. Bandbreite und Abdeckung hängen vom Standort und den Nachbar-Knoten ab.

## Wie funktioniert das technisch?

Jeder Freifunk-Router ist ein **Knoten**. Knoten in der Nähe können sich über WLAN oder über Kabel verbinden und Daten weiterreichen. Das heißt **Mesh**. So braucht nicht jeder Knoten einen eigenen Internetanschluss.

- Die Router laufen mit freier, quelloffener **Freifunk-Firmware** auf Basis von OpenWrt und Gluon.
- Dein Handy oder Laptop sieht ein offenes WLAN und kann surfen.
- Dein privates Heimnetz bleibt getrennt. Geräte im Freifunk kommen nicht daran.
- Ein Knoten mit Internetanschluss schickt den Verkehr durch einen verschlüsselten Tunnel zu unseren Servern, den **Gateways**. Erst von dort geht es ins Internet. Deshalb landen Anfragen nicht bei deinem Anschluss.

### Die neue Firmware heißt Parker

Wir stellen das Netz auf eine neue Firmware um, **Parker**. Am 26. Dezember 2026 liefen 1.473 von 1.654 Gluon-Knoten damit, das sind 89 Prozent. Der Rest folgt nach und nach.

Vorher gehörten alle Knoten eines Stadtteils zu einem großen gemeinsamen Netz. Jedes Gerät bekam den Hintergrundverkehr der anderen mit. Mit Parker hat jeder Knoten sein eigenes kleines Netz und routet selbst. Das macht das Netz ruhiger und stabiler.

Für München heißt das auch: Es gibt wieder **eine** SSID statt einer pro Segment. Knoten im Umland behalten den Namen ihrer Gruppe.

### Warum zeigt mein Handy nur IPv6?

Jedes Gerät im Internet braucht eine Adresse. Von der alten Sorte, IPv4, gibt es zu wenige. Die neue Sorte heißt IPv6, davon gibt es genug. Parker gibt deinem Gerät eine öffentliche IPv6-Adresse und sagt modernen Geräten, dass das Netz auch ohne IPv4 auskommt. iPhone, iPad, Mac, Android und neuere Windows-Versionen schalten IPv4 dann von selbst ab.

**Das ist richtig so, und IPv4 funktioniert trotzdem.** Webseiten, Apps, Spiele und VPNs, die nur IPv4 können, laufen weiter: Der Knoten übersetzt sie unterwegs nach IPv6, das Gateway übersetzt zurück. Ältere Geräte bekommen zusätzlich eine private IPv4-Adresse.

Drei Dinge, die auffallen können:

- **Eingehende IPv4-Verbindungen gehen nicht.** Einen eigenen Server über IPv4 kannst du nicht betreiben. Mit der alten Firmware war das genauso.
- **Mehrere Leute teilen sich eine öffentliche IPv4-Adresse.** Manche Webseiten fragen deshalb häufiger nach einem Captcha.
- **Unsere Gateways stehen in München und Wien.** Wechselt dein Knoten den Standort, brechen IPv4-Verbindungen kurz ab und bauen sich neu auf. IPv6-Verbindungen laufen weiter.

Über IPv6 ist dein Gerät direkt erreichbar, wir sperren nichts. Lass die Firewall deines Geräts eingeschaltet.

Ausführlicher steht das in [Parker einfach erklärt]({% post_url 2026-12-02-parker-einfach-erklaert %}), samt dem, was bei Problemen hilft. Du musst nichts davon verstehen, um mitzumachen. Fragen beantworten wir im [Chat](https://chat.ffmuc.net/) oder beim [Treffen](/kontakt/).

## Mitmachen (auch ohne Technik-Studium und ohne eigenen Router)

Es gibt viele Wege:

| Du möchtest … | Einstieg |
| --- | --- |
| Verstehen & erzählen | Diese Seite, [FAQ](/faq/), Freunde mitnehmen |
| Einen Knoten aufstellen | [Mitmachen](/mitmachen/) · aktuelle Hardware-Empfehlungen dort |
| Dienste ohne eigenen Router nutzen | [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net) · [Dienste](/dienste/) |
| Mit Geld unterstützen | [Spenden](https://spende.ffmuc.net) · [Mitglied werden](https://mitglieder.ffmuc.net) |
| Mitentwickeln / helfen | [Chat](https://chat.ffmuc.net/) · [Wiki](https://ffmuc.net/wiki/) |

**Wichtig vor dem Router-Kauf:** Immer Modell **und Hardware-Version** gegen die aktuelle [Firmware-Liste](https://firmware.ffmuc.net) prüfen. Hersteller ändern intern oft die Technik, dann passt eine „alte“ Kaufempfehlung plötzlich nicht mehr.

## Haftung und Sicherheit

Wenn du einen Teil deiner Internetverbindung freigibst, läuft der Verkehr nicht über deinen Anschluss ins Internet, sondern über die **Gateways** des Vereins. Anfragen von Behörden oder Rechteinhabern landen deshalb bei uns und nicht bei dir. Dein Heimnetz bleibt getrennt.

Schließ den Knoten trotzdem am besten am **Gast-LAN oder Gast-WLAN** deines Heimrouters an und lies die [Nutzungsbedingungen](/nutzungsbedingungen/).

Wir speichern keine Verbindungsdaten, mit denen sich Nutzerinnen und Nutzer identifizieren lassen.

## Prinzipien

- **Frei und offen:** Nutzung ohne Zwang zur Registrierung
- **Dezentral:** viele Menschen betreiben viele Knoten
- **Gemeinschaftlich:** Wissen, Firmware und Dienste werden geteilt
- **Datensparsam:** so wenig Logging und Tracking wie möglich
- **Nichtkommerziell:** Infrastruktur statt Profit

## Nächste Schritte

- [Mitmachen: Knoten aufstellen](/mitmachen/)
- [Alle Dienste im Überblick](/dienste/)
- [Knotenkarte](https://map.ffmuc.net/)
- [Firmware herunterladen](https://firmware.ffmuc.net)
- [Chat & Hilfe](https://chat.ffmuc.net/)

---

Teile dieser Seite basieren auf Texten von [Freifunk Magdeburg (CC BY-SA 4.0)](https://web.archive.org/web/20231210114145/https://md.freifunk.net/) und der [Berliner Mitmach-Seite](https://berlin.freifunk.net/de/participate/).
