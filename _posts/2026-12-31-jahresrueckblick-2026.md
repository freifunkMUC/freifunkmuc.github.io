---
layout: posts
title: "Jahresrückblick 2026: Ein Jahr Innovation und Fortschritt"
date: 2026-12-31 14:00:00 +0100
categories: freifunk community
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

# Freifunk München 2026: Ein Jahr Innovation und Fortschritt

2026 war für Freifunk München ein Jahr des Aufbruchs. Wir haben ein neues Netzdesign gebaut, unsere Dienste stark erweitert und uns klar für digitale Grundrechte eingesetzt. Alles ehrenamtlich und durch Spenden finanziert.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Unterstütze freies Netz und freie Dienste!</h3>
  <p class="support-banner__text">Server, Bandbreite und Hardware kosten Geld. Jede Spende hält Freifunk München frei, werbefrei und unabhängig.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Jetzt spenden</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Mitglied werden</a>
  </div>
</div>

**Die Highlights in Kürze:**

- **Firmware:** Update-Hänger vom Januar gefunden und behoben, der Fix ist im offiziellen Linux-Kernel
- **Parker:** ein neues, IPv6-basiertes Netzdesign. Ende Dezember laufen fast 90 % unserer Knoten damit
- **Meet:** Live-Untertitel, Zuschauermodus, reservierte Räume ohne Konto und eine neue Desktop-App
- **DNS:** automatisch verschlüsselt, bei European Alternatives gelistet und nativ in CachyOS
- **Neue Werkzeuge:** föderierte Freifunk-Karte, DNS-Einrichtungshilfe und IP Lookup
- **Sicherheit:** Website und Firmware sind besser gegen Manipulation geschützt
- **Pixelpings:** unsere Ping-Leinwand ist eine Kunstinstallation auf dem 40C3
- **Politik:** Stellungnahmen gegen IP-Adressspeicherung und Chatkontrolle

---

## Firmware: Probleme gefunden und behoben

- **Januar:** Beim Stable-Rollout blieben rund 10 % der Knoten beim Update hängen. Mit [Logs aus der Community]({% post_url 2026-01-06-auffaelligkeiten-stable-firmware-rollout %}) fanden wir die Ursache: einen Fehler in batman-adv.
- Der Fix ist jetzt **im offiziellen Linux-Kernel**. Die Firmware v2025.12.3 enthält ihn. Wir haben dazu eine [Anleitung für ein sicheres manuelles Update]({% post_url 2026-07-02-firmware-update-haenger-vermeiden %}) veröffentlicht.

Danke an alle, die Logs geschickt, getestet und Fehler gemeldet haben!

---

## Das Netz: Parker, die nächste Generation

Unser größtes Projekt 2026 ist **Parker**. Die Technik kommt von Freifunk Braunschweig. Wir haben sie gemeinsam weiterentwickelt.

Heute bilden alle Knoten ein großes gemeinsames Netz. Jeder Knoten hört den Hintergrundverkehr aller anderen. Mit Parker bekommt **jeder Knoten sein eigenes kleines Netz** mit eigenen IPv6-Adressen. Das Netz wird stabiler und kann weiter wachsen.

- **November:** [erste experimentelle Firmware]({% post_url 2026-11-18-parker-experimentelle-tests %}) und Aufruf an Tester
- Wenige Tage später: [die großen Fehler sind behoben]({% post_url 2026-11-21-parker-stabiler %}), erste große Installationen laufen
- [Kurs auf Stable]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}): zwei Standorte (München und Wien) mit automatischem Umschalten, IPv4 über IPv6, verschlüsseltes WLAN (OWE), bis zu 1021 Clients pro Knoten und ein **Event-Modus** für große Veranstaltungen
- Im Labor: **etwa 4000 Clients auf einem Knoten**, kein Client ging verloren
- Ende November: [der Testkreis wächst]({% post_url 2026-11-29-parker-testkreis-waechst %}). Erste Knoten bekommen Parker automatisch, München bekommt seine alte SSID `muenchen.freifunk.net` zurück
- **Dezember:** [Parker einfach erklärt]({% post_url 2026-12-02-parker-einfach-erklaert %}): warum Handys oft nur IPv6 zeigen und IPv4 trotzdem funktioniert
- [1000 Knoten mit Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}). Dabei haben wir einen **Fehler in Jool** gefunden, der Software für NAT64 auf unseren Gateways. Unsere Korrektur haben wir an das Projekt geschickt. Auch andere Communities nutzen Parker jetzt, zum Beispiel Donau-Ries, Wertingen, Dillingen und Bachtal.
- **12. Dezember:** Parker ist die Standard-Firmware im Stable-Zweig
- **Ende Dezember:** Fast geschafft! **Rund 1400 Knoten** laufen mit Parker, das sind fast **90 % aller Gluon-Knoten** online

---

## Meet: Videokonferenzen ohne Konto

[meet.ffmuc.net](https://meet.ffmuc.net) hat 2026 so viele neue Funktionen bekommen wie nie zuvor:

- **[Live-Untertitel]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %})**: Die Spracherkennung läuft auf unseren eigenen Servern. Keine Audiodaten gehen an externe Dienste.
- **Zuschauermodus**: Meetings mit Hunderten Teilnehmenden sind jetzt möglich.
- **[Reservierte Räume]({% post_url 2026-10-17-meet-zuschauer-raeume %})** unter [meet.ffmuc.net/reserve](https://meet.ffmuc.net/reserve/): eigener Raum mit Moderation, Sprecher- und Zuschauerlinks. **Ohne Konto, ohne E-Mail-Adresse.**
- **[Desktop-App v2026.10.100]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %})** für Windows, macOS und Linux: neues Design, Dark Mode und „Meine Räume“
- **[Reservierte Räume auf der Startseite]({% post_url 2026-11-14-meet-reservierte-raeume-startseite %})**, schärfere Bildschirmfreigabe und stabilere Verbindungen
- Neue, einsteigerfreundliche [Meet-Anleitung](https://ffmuc.net/wiki/knb:meet) in sechs Sprachen

---

## DNS: Privat und automatisch verschlüsselt

Unsere öffentlichen DNS-Resolver stehen in der EU, loggen keine personenbezogenen Daten und blockieren keine Inhalte.

- **Januar:** Support für [RFC 9462 und RFC 9463]({% post_url 2026-01-09-rfc9462-rfc9463-support %}). Geräte finden unsere verschlüsselten Protokolle jetzt selbst.
- **Januar:** [Listung bei European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %})
- **Februar:** [dns-setup.ffmuc.net]({% post_url 2026-02-16-dns-setup-guide-und-ip-lookup %}): Einrichtung in wenigen Minuten, für Handy, Laptop und Router
- **März:** FFMUC DNS ist [nativ in CachyOS]({% post_url 2026-03-09-ffmuc-dns-nativ-in-cachyos %}) wählbar.
- **Mai:** Bei der [DENIC-DNSSEC-Störung]({% post_url 2026-05-05-denic-dnssec-stoerung %}) blieben `.de`-Domains über unsere Resolver erreichbar. Nach der Störung war die volle Validierung [sofort wieder aktiv]({% post_url 2026-05-06-denic-dnssec-stoerung-behoben %}).
- **November:** [Neues Zertifikat mit IP-Adressen]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}). Viele Geräte schalten jetzt **ohne Einstellung** auf verschlüsseltes DNS um.
- **Dezember:** [DNSCrypt bleibt]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}), der Fehler mit den Timeouts ist behoben. Neu ist **DNS64** unter `dns64.ffmuc.net` für IPv6-only-Netze.

---

## Neue Werkzeuge und Open Source

- **[Föderierte Freifunk-Karte]({% post_url 2026-02-24-neue-federated-knotenkarte %})** unter [federated-map.ffmuc.net](https://federated-map.ffmuc.net/): alle Freifunk-Communities auf einer Karte, mit Live-Daten
- **[IP Lookup]({% post_url 2026-02-16-dns-setup-guide-und-ip-lookup %})** unter [ip.ffmuc.net](https://ip.ffmuc.net): eigene IP-Adresse anzeigen, ohne Tracking
- Neue Open-Source-Projekte auf [GitHub](https://github.com/freifunkMUC), zum Beispiel [freifunk-map-modern](https://github.com/freifunkMUC/freifunk-map-modern) und [uradvd](https://github.com/freifunkMUC/uradvd)
- **Advent:** [zwei Weihnachtsspiele per IPv6-Ping]({% post_url 2026-12-09-ipv6-weihnachtsspiele %}): Schnee auf der Webcam mit [Schneepings](https://christmas.ffmuc.net) und ein gemeinsames [Weihnachts-Puzzle](https://puzzle.ffmuc.net)

---

## Pixelpings auf dem 40C3

Auf [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/) malen alle gemeinsam auf einer Leinwand mit 2560 × 1440 Pixeln. **Jeder IPv6-Ping setzt einen Pixel.** Die Position und die Farbe stehen in der Zieladresse. Du brauchst kein Konto und keine spezielle Software.

- Pro Tag kommen **Milliarden Pings** aus der ganzen Welt.
- Auf dem **40. Chaos Communication Congress (40C3)** in Hamburg ist Pixelpings eine Kunstinstallation. Die Leinwand läuft auch auf den Bildschirmen des Congress.

Probier es aus:

```
ping -6 -c 1 2001:678:ed0:1225:1280:720:ff00:0000
```

---

## Sicherheit und Fairness

- **März:** Dritte haben Meet in fremde Webseiten eingebettet und dabei Logos und Spendenlinks entfernt. Wir haben das [Iframe-Embedding eingeschränkt]({% post_url 2026-03-19-iframe-embedding-einschraenkungen %}). Für befreundete Projekte schalten wir es gerne frei.
- **Oktober:** Bei der kritischen PHP-Lücke „PHP2Shell“ haben wir [alle PHP-Dienste vorsorglich offline genommen]({% post_url 2026-10-21-php2shell-dienste-offline %}), bis Patches da waren. Das Netz und alle anderen Dienste liefen normal weiter.
- **Dezember:** Neue Sicherheitskette für Website und Firmware:
  - Die Website und die Karte kommen jetzt als **signierter Build** (Build-Attestation) direkt aus GitHub. Die Server installieren nur Builds aus `main`. Der SSH-Schlüssel für das Deployment ist weg.
  - Neues Werkzeug [firmware-signer](https://github.com/freifunkMUC/firmware-signer): Firmware sicher signieren, der private Schlüssel bleibt auf dem eigenen Gerät. Für alle Gluon-Communities.
  - Ein Alarm meldet sofort, wenn sich Signierer oder Update-Server der Firmware ändern.
  - Container-Images sind fest gepinnt. Updates übernehmen wir erst nach einer Wartezeit.

---

## Politisches Engagement

- **Februar:** [Stellungnahme zum Referentenentwurf zur IP-Adressspeicherung]({% post_url 2026-02-11-stellungnahme-referentenentwurf-ip-adressspeicherung %}). Eine dreimonatige Speicherpflicht ist mit offenen, gemeinnützigen Netzen nicht vereinbar.
- **Juli:** [Stellungnahme zur Chatkontrolle]({% post_url 2026-07-12-stellungnahme-chatkontrolle %}). Wir lehnen das anlasslose Scannen privater Kommunikation ab.
- **Digital Independence Day:** Jeden ersten Sonntag im Monat zeigen wir, wie [der Wechsel zu freien Diensten]({% post_url 2026-11-01-digital-independence-day %}) gelingt.

---

## Community und Events

- **Mai:** Stand auf dem [22. Augsburger Linux-Infotag]({% post_url 2026-04-22-linux-info-tag-augsburg-26 %})
- **Juni und September:** zweimal Stand auf dem [Corso Leopold]({% post_url 2026-09-12-corso-leopold %}), mit Tausch alter 4/32-Router gegen Aruba AP-325
- **Monatliches Online-Treffen** auf [meet.ffmuc.net/ffmuctreffen](https://meet.ffmuc.net/ffmuctreffen) und Austausch im [Chat](https://chat.ffmuc.net)
- Enge Zusammenarbeit mit anderen Communities, besonders Freifunk Braunschweig bei Parker

---

## Ausblick auf 2027

- **Die letzten Knoten auf Parker** bringen und die alte Firmware abschalten
- Mehr Unterkünfte, Vereine und Events mit freiem WLAN versorgen
- Meet und DNS weiter ausbauen

**Das alles geht nur mit euch.** Unsere Dienste sind kostenlos, aber nicht umsonst.

- **Spenden:** [spende.ffmuc.net](https://spende.ffmuc.net)
- **Mitglied werden:** [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net)
- **Mitmachen:** [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Danke an alle Knotenbetreiber:innen, Tester:innen, Spender:innen, Mitglieder, Sponsoren und Partner-Communities. Auf ein gutes 2027!

<p><a class="btn btn--primary btn--large" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Jetzt spenden</a></p>

</section>

<section data-lang="en" class="language-content" markdown="1">

# Freifunk Munich 2026: A Year of Innovation and Progress

2026 was a year of new beginnings for Freifunk Munich. We built a new network design, greatly extended our services and stood up for digital rights. All of it is run by volunteers and funded by donations.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Support a free network and free services!</h3>
  <p class="support-banner__text">Servers, bandwidth and hardware cost money. Every donation keeps Freifunk Munich free, ad-free and independent.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Donate now</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Become a member</a>
  </div>
</div>

**Highlights:**

- **Firmware:** the update hangs from January found and fixed, the fix is in the official Linux kernel
- **Parker:** a new IPv6-based network design. At the end of December, almost 90 % of our nodes run it
- **Meet:** live captions, visitor mode, reserved rooms without an account and a new desktop app
- **DNS:** automatically encrypted, listed on European Alternatives and built into CachyOS
- **New tools:** federated Freifunk map, DNS setup guide and IP lookup
- **Security:** the website and the firmware are better protected against tampering
- **Pixelpings:** our ping canvas is an art installation at 40C3
- **Policy:** statements against IP address retention and chat control

---

## Firmware: problems found and fixed

- **January:** During the stable rollout, about 10 % of nodes hung during the update. With [logs from the community]({% post_url 2026-01-06-auffaelligkeiten-stable-firmware-rollout %}) we found the cause: a bug in batman-adv.
- The fix is now **in the official Linux kernel**. Firmware v2025.12.3 contains it. We published a [guide for a safe manual update]({% post_url 2026-07-02-firmware-update-haenger-vermeiden %}).

Thank you to everyone who sent logs, tested and reported bugs!

---

## The network: Parker, the next generation

Our largest project in 2026 is **Parker**. The technology comes from Freifunk Braunschweig. We developed it further together.

Today, all nodes form one large shared network. Each node hears the background traffic of all others. With Parker, **each node gets its own small network** with its own IPv6 addresses. The network becomes more stable and can grow.

- **November:** [first experimental firmware]({% post_url 2026-11-18-parker-experimentelle-tests %}) and call for testers
- A few days later: [the large bugs are fixed]({% post_url 2026-11-21-parker-stabiler %}), first large sites run Parker
- [On the way to stable]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}): two sites (Munich and Vienna) with automatic failover, IPv4 over IPv6, encrypted Wi-Fi (OWE), up to 1021 clients per node and an **event mode** for large events
- In the lab: **about 4000 clients on one node**, no client lost
- End of November: [the test group grows]({% post_url 2026-11-29-parker-testkreis-waechst %}). First nodes get Parker automatically, and Munich gets its old SSID `muenchen.freifunk.net` back
- **December:** [Parker explained simply]({% post_url 2026-12-02-parker-einfach-erklaert %}): why phones often show only IPv6 and IPv4 still works
- [1000 nodes on Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}). On the way we found a **bug in Jool**, the NAT64 software on our gateways. We sent our fix to the project. Other communities now use Parker too, for example Donau-Ries, Wertingen, Dillingen and Bachtal.
- **12 December:** Parker is the default firmware in the stable branch
- **End of December:** Almost done! **About 1400 nodes** run Parker. That is almost **90 % of all online Gluon nodes**

---

## Meet: video conferences without an account

[meet.ffmuc.net](https://meet.ffmuc.net) got more new features in 2026 than ever before:

- **[Live captions]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %})**: speech recognition runs on our own servers. No audio goes to external services.
- **Visitor mode**: meetings with hundreds of participants are now possible.
- **[Reserved rooms]({% post_url 2026-10-17-meet-zuschauer-raeume %})** at [meet.ffmuc.net/reserve](https://meet.ffmuc.net/reserve/): your own room with moderator, speaker and visitor links. **No account, no email address.**
- **[Desktop app v2026.10.100]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %})** for Windows, macOS and Linux: new design, dark mode and "My rooms"
- **[Reserved rooms on the start page]({% post_url 2026-11-14-meet-reservierte-raeume-startseite %})**, sharper screen sharing and more stable connections
- New beginner-friendly [Meet guide](https://ffmuc.net/wiki/knb:meet) in six languages

---

## DNS: private and automatically encrypted

Our public DNS resolvers are in the EU, do not log personal data and do not block content.

- **January:** support for [RFC 9462 and RFC 9463]({% post_url 2026-01-09-rfc9462-rfc9463-support %}). Devices now find our encrypted protocols on their own.
- **January:** [listed on European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %})
- **February:** [dns-setup.ffmuc.net]({% post_url 2026-02-16-dns-setup-guide-und-ip-lookup %}): setup in a few minutes for phone, laptop and router
- **March:** FFMUC DNS is [built into CachyOS]({% post_url 2026-03-09-ffmuc-dns-nativ-in-cachyos %}).
- **May:** During the [DENIC DNSSEC outage]({% post_url 2026-05-05-denic-dnssec-stoerung %}), `.de` domains stayed reachable through our resolvers. After the outage, full validation was [active again at once]({% post_url 2026-05-06-denic-dnssec-stoerung-behoben %}).
- **November:** [new certificate with IP addresses]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}). Many devices now switch to encrypted DNS **without any setting**.
- **December:** [DNSCrypt stays]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}), the timeout problem is fixed. New: **DNS64** at `dns64.ffmuc.net` for IPv6-only networks.

---

## New tools and open source

- **[Federated Freifunk map]({% post_url 2026-02-24-neue-federated-knotenkarte %})** at [federated-map.ffmuc.net](https://federated-map.ffmuc.net/): all Freifunk communities on one map, with live data
- **[IP lookup]({% post_url 2026-02-16-dns-setup-guide-und-ip-lookup %})** at [ip.ffmuc.net](https://ip.ffmuc.net): show your IP address, no tracking
- New open-source projects on [GitHub](https://github.com/freifunkMUC), for example [freifunk-map-modern](https://github.com/freifunkMUC/freifunk-map-modern) and [uradvd](https://github.com/freifunkMUC/uradvd)
- **Advent:** [two Christmas games with IPv6 pings]({% post_url 2026-12-09-ipv6-weihnachtsspiele %}): snow on the webcam with [Schneepings](https://christmas.ffmuc.net) and a shared [Christmas puzzle](https://puzzle.ffmuc.net)

---

## Pixelpings at 40C3

On [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/), everybody paints together on a canvas with 2560 × 1440 pixels. **Each IPv6 ping sets one pixel.** The position and the colour are in the destination address. You need no account and no special software.

- **Billions of pings** come in every day, from all over the world.
- At the **40th Chaos Communication Congress (40C3)** in Hamburg, Pixelpings is an art installation. The canvas also shows on the screens of the congress.

Try it:

```
ping -6 -c 1 2001:678:ed0:1225:1280:720:ff00:0000
```

---

## Security and fairness

- **March:** Third parties embedded Meet in their websites and removed our logos and donation links. We [restricted iframe embedding]({% post_url 2026-03-19-iframe-embedding-einschraenkungen %}). We gladly allow it for friendly projects.
- **October:** For the critical PHP vulnerability "PHP2Shell", we [took all PHP services offline]({% post_url 2026-10-21-php2shell-dienste-offline %}) until patches were available. The network and all other services kept running.
- **December:** a new security chain for the website and the firmware:
  - The website and the map now come as a **signed build** (build attestation) directly from GitHub. The servers install only builds from `main`. The SSH key for the deployment is gone.
  - New tool [firmware-signer](https://github.com/freifunkMUC/firmware-signer): sign firmware safely, the private key stays on your own device. For all Gluon communities.
  - An alert tells us at once when the signers or the update servers of the firmware change.
  - Container images are pinned. We take updates only after a waiting time.

---

## Policy work

- **February:** [statement on the draft law for IP address retention]({% post_url 2026-02-11-stellungnahme-referentenentwurf-ip-adressspeicherung %}). A three-month retention duty does not work for open, non-profit networks.
- **July:** [statement on chat control]({% post_url 2026-07-12-stellungnahme-chatkontrolle %}). We reject the untargeted scanning of private communication.
- **Digital Independence Day:** every first Sunday of the month, we show how [to switch to free services]({% post_url 2026-11-01-digital-independence-day %}).

---

## Community and events

- **May:** booth at the [22nd Augsburg Linux Info Day]({% post_url 2026-04-22-linux-info-tag-augsburg-26 %})
- **June and September:** two booths at [Corso Leopold]({% post_url 2026-09-12-corso-leopold %}), with a swap of old 4/32 routers for Aruba AP-325
- **Monthly online meeting** at [meet.ffmuc.net/ffmuctreffen](https://meet.ffmuc.net/ffmuctreffen) and talks in our [chat](https://chat.ffmuc.net)
- Close work with other communities, especially Freifunk Braunschweig on Parker

---

## Outlook for 2027

- **Move the last nodes to Parker** and switch off the old firmware
- Free Wi-Fi for more shelters, clubs and events
- More features for Meet and DNS

**We can only do this with you.** Our services are free of charge, but they are not free to run.

- **Donate:** [spende.ffmuc.net](https://spende.ffmuc.net)
- **Become a member:** [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net)
- **Get involved:** [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Thank you to all node operators, testers, donors, members, sponsors and partner communities. Here is to a good 2027!

<p><a class="btn btn--primary btn--large" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Donate now</a></p>

</section>

<section data-lang="fr" class="language-content" markdown="1">

# Freifunk Munich 2026 : une année d'innovation et de progrès

2026 a été une année de renouveau pour Freifunk Munich. Nous avons construit une nouvelle architecture réseau, beaucoup étendu nos services et défendu les droits numériques. Tout cela est géré par des bénévoles et financé par des dons.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Soutenez un réseau libre et des services libres !</h3>
  <p class="support-banner__text">Chaque don garde Freifunk Munich gratuit, sans publicité et indépendant.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Faire un don</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Devenir membre</a>
  </div>
</div>

- **Firmware :** la cause des blocages lors de la mise à jour de janvier (un bug dans batman-adv) a été trouvée grâce à la communauté. Le correctif est maintenant dans le noyau Linux officiel.
- **Parker :** une nouvelle architecture réseau basée sur IPv6, plus stable et plus évolutive. Première firmware expérimentale en novembre, [en route vers la version stable]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}). En laboratoire : environ 4000 clients sur un seul nœud. Depuis le 12 décembre, Parker est la firmware par défaut. Fin décembre, [près de 90 % des nœuds Gluon]({% post_url 2026-12-05-parker-migration-jool-bug %}) en ligne utilisent Parker. Fin novembre, [le groupe de test s'agrandit]({% post_url 2026-11-29-parker-testkreis-waechst %}) et Munich retrouve son ancien SSID `muenchen.freifunk.net`.
- **Meet :** [sous-titres en direct et mode spectateur]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}), [salles réservées sans compte]({% post_url 2026-10-17-meet-zuschauer-raeume %}), nouvelle [application de bureau]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}) et salles réservées sur la page d'accueil.
- **DNS :** support de RFC 9462/9463, [référencé sur European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net), intégré à CachyOS et [chiffrement automatique]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}) grâce à un certificat avec adresses IP.
- **Nouveaux outils :** [carte Freifunk fédérée](https://federated-map.ffmuc.net/) et [ip.ffmuc.net](https://ip.ffmuc.net).
- **Sécurité :** limitation de l'intégration par iframe et mise hors ligne préventive des services PHP lors de « PHP2Shell ». En décembre : builds signés pour le site web, nouvel outil [firmware-signer](https://github.com/freifunkMUC/firmware-signer) et alerte en cas de changement des signataires de la firmware.
- **Pixelpings :** chaque ping IPv6 peint un pixel sur [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/). Installation artistique au **40C3** à Hambourg.
- **Politique :** prises de position contre la conservation des adresses IP et contre le contrôle des conversations (Chatkontrolle).
- **Communauté :** stands au Linux-Infotag d'Augsbourg et deux fois au Corso Leopold, travail commun avec Freifunk Braunschweig.

**Perspectives 2027 :** passer les derniers nœuds à Parker, plus de Wi-Fi gratuit pour les foyers, associations et événements.

Soutenez-nous : [spende.ffmuc.net](https://spende.ffmuc.net) · [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net) · [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Merci à toutes et à tous !

</section>

<section data-lang="es" class="language-content" markdown="1">

# Freifunk Múnich 2026: un año de innovación y progreso

2026 fue un año de nuevos comienzos para Freifunk Múnich. Construimos un nuevo diseño de red, ampliamos mucho nuestros servicios y defendimos los derechos digitales. Todo lo hacen voluntarios y se financia con donaciones.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ ¡Apoya una red libre y servicios libres!</h3>
  <p class="support-banner__text">Cada donación mantiene Freifunk Múnich gratuito, sin publicidad e independiente.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Donar ahora</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Hacerse socio</a>
  </div>
</div>

- **Firmware:** gracias a la comunidad encontramos la causa de los bloqueos en la actualización de enero (un error en batman-adv). La corrección ya está en el kernel oficial de Linux.
- **Parker:** un nuevo diseño de red basado en IPv6, más estable y escalable. Primera firmware experimental en noviembre, [en camino a la versión estable]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}). En el laboratorio: unos 4000 clientes en un solo nodo. Desde el 12 de diciembre, Parker es la firmware por defecto. A finales de diciembre, [casi el 90 % de los nodos Gluon]({% post_url 2026-12-05-parker-migration-jool-bug %}) en línea usan Parker. A finales de noviembre, [el grupo de prueba crece]({% post_url 2026-11-29-parker-testkreis-waechst %}) y Múnich recupera su antiguo SSID `muenchen.freifunk.net`.
- **Meet:** [subtítulos en vivo y modo espectador]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}), [salas reservadas sin cuenta]({% post_url 2026-10-17-meet-zuschauer-raeume %}), nueva [aplicación de escritorio]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}) y salas reservadas en la página de inicio.
- **DNS:** soporte de RFC 9462/9463, [listado en European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net), integrado en CachyOS y [cifrado automático]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}) con un certificado con direcciones IP.
- **Nuevas herramientas:** [mapa Freifunk federado](https://federated-map.ffmuc.net/) e [ip.ffmuc.net](https://ip.ffmuc.net).
- **Seguridad:** restricción de la inserción por iframe y desconexión preventiva de los servicios PHP durante «PHP2Shell». En diciembre: builds firmados para la web, nueva herramienta [firmware-signer](https://github.com/freifunkMUC/firmware-signer) y alerta si cambian los firmantes de la firmware.
- **Pixelpings:** cada ping IPv6 pinta un píxel en [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/). Instalación artística en el **40C3** en Hamburgo.
- **Política:** posicionamientos contra la retención de direcciones IP y contra el control de chats (Chatkontrolle).
- **Comunidad:** stands en el Linux-Infotag de Augsburgo y dos veces en el Corso Leopold, trabajo conjunto con Freifunk Braunschweig.

**Perspectivas 2027:** pasar los últimos nodos a Parker, más Wi-Fi libre para albergues, asociaciones y eventos.

Apóyanos: [spende.ffmuc.net](https://spende.ffmuc.net) · [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net) · [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

¡Gracias a todos!

</section>

<section data-lang="ua" class="language-content" markdown="1">

# Freifunk Мюнхен 2026: рік інновацій і прогресу

2026 рік став для Freifunk Мюнхен роком нових починань. Ми створили новий дизайн мережі, значно розширили наші сервіси та захищали цифрові права. Усе це роблять волонтери, а фінансування надходить від пожертв.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Підтримайте вільну мережу та вільні сервіси!</h3>
  <p class="support-banner__text">Кожна пожертва допомагає Freifunk Мюнхен залишатися безкоштовним, без реклами та незалежним.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Пожертвувати</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Стати членом</a>
  </div>
</div>

- **Прошивка:** завдяки спільноті ми знайшли причину зависань під час оновлення в січні (помилка в batman-adv). Виправлення вже є в офіційному ядрі Linux.
- **Parker:** новий дизайн мережі на основі IPv6 — стабільніший і масштабованіший. Перша експериментальна прошивка в листопаді, [на шляху до стабільної версії]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}). У лабораторії: близько 4000 клієнтів на одному вузлі. З 12 грудня Parker — стандартна прошивка. Наприкінці грудня [майже 90 % вузлів Gluon]({% post_url 2026-12-05-parker-migration-jool-bug %}) онлайн працюють на Parker. Наприкінці листопада [тестова група зростає]({% post_url 2026-11-29-parker-testkreis-waechst %}), а Мюнхен повертає свій старий SSID `muenchen.freifunk.net`.
- **Meet:** [живі субтитри та режим глядача]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}), [зарезервовані кімнати без облікового запису]({% post_url 2026-10-17-meet-zuschauer-raeume %}), новий [настільний застосунок]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}) і зарезервовані кімнати на стартовій сторінці.
- **DNS:** підтримка RFC 9462/9463, [у списку European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net), вбудовано в CachyOS і [автоматичне шифрування]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}) завдяки сертифікату з IP-адресами.
- **Нові інструменти:** [федеративна карта Freifunk](https://federated-map.ffmuc.net/) та [ip.ffmuc.net](https://ip.ffmuc.net).
- **Безпека:** обмеження вбудовування через iframe і превентивне вимкнення PHP-сервісів під час «PHP2Shell». У грудні: підписані збірки сайту, новий інструмент [firmware-signer](https://github.com/freifunkMUC/firmware-signer) і сповіщення про зміну підписантів прошивки.
- **Pixelpings:** кожен IPv6-пінг малює піксель на [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/). Арт-інсталяція на **40C3** в Гамбурзі.
- **Політика:** позиції проти зберігання IP-адрес і проти контролю чатів (Chatkontrolle).
- **Спільнота:** стенди на Linux-Infotag в Аугсбурзі та двічі на Corso Leopold, спільна робота з Freifunk Braunschweig.

**Плани на 2027:** перевести останні вузли на Parker, більше вільного Wi-Fi для притулків, об'єднань і заходів.

Підтримайте нас: [spende.ffmuc.net](https://spende.ffmuc.net) · [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net) · [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Дякуємо всім!

</section>
