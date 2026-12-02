---
layout: posts
title: "Parker einfach erklärt: Warum hat mein Handy nur IPv6?"
date: 2026-12-02 08:00:00 +0100
categories: freifunkmuc firmware
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

**Kurz gesagt:** Viele Knoten nutzen jetzt die neue Firmware **Parker** (aktuell **v2026.11.3-parker15**). Seitdem fragt ihr uns oft: „Warum hat mein Handy nur IPv6?“ oder „Geht IPv4 noch?“. Dieser Beitrag gibt die Antworten. Du brauchst dafür kein Fachwissen.

**Vorab:** Im Text stehen einige Fachwörter. Beim ersten Vorkommen steht zu jedem Fachwort ein Bild aus dem Alltag. Das wichtigste Bild: Eine **IP-Adresse** ist die Postanschrift deines Geräts im Internet. Jedes Datenpaket ist ein Brief mit Absender und Empfänger.

Frühere Beiträge: [Parker: experimentelle Tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker wird stabiler]({% post_url 2026-11-21-parker-stabiler %}), [Parker nach dem Wochenende]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) und [Der Testkreis wächst]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## So funktioniert Parker

![Weg der Daten mit Parker: Gerät, Knoten, Tunnel, Gateway, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Jeder Knoten ist ein kleiner Router.** Ein Router ist wie ein Postverteilzentrum: Er schickt jedes Datenpaket in die richtige Richtung. Der Knoten hat ein eigenes Netz für seine **Clients**. Clients sind deine Geräte im WLAN oder am Kabel: Handy, Laptop, Tablet. Der Knoten gibt die Adressen selbst aus.
- Der Knoten schickt den Verkehr durch einen **verschlüsselten Tunnel** (WireGuard) zu unseren **Gateways**. Der Tunnel ist wie eine verschlossene Rohrpost durch das Internet: Der Internetanbieter am Knoten sieht nur verschlüsselte Daten. Ein Gateway ist das Tor zum Internet: ein großer Server von uns im Rechenzentrum. Die Gateways verbinden mit dem Internet.
- Deine Geräte bekommen **öffentliche IPv6-Adressen**. **IPv4** und **IPv6** sind zwei Formate für Adressen. IPv4 ist das alte, kurze Format (zum Beispiel `192.168.1.10`). Davon gibt es nur etwa 4 Milliarden. Das ist zu wenig für alle Geräte der Welt. IPv6 ist das neue, lange Format (zum Beispiel `2001:678:ed0:4000::1`). Davon gibt es genug für jedes Gerät. „Öffentlich“ heißt: Die Adresse gilt im ganzen Internet, wie eine Anschrift mit Straße und Ort.
- Jeder Knoten hat für jeden Standort ein eigenes **IPv6-Präfix**. Das Präfix ist der vordere Teil der Adresse, wie der Straßenname. Alle Geräte am Knoten wohnen in derselben Straße. Jedes Gerät hat seine eigene Hausnummer. Ein **Standort** ist eines unserer zwei Rechenzentren: München und Wien.
- **IPv4 läuft über IPv6.** Der Knoten übersetzt IPv4 in IPv6 (**CLAT**). Das Gateway übersetzt es zurück in IPv4 (**NAT64**). Stell dir zwei Dolmetscher vor: Der erste übersetzt deinen Brief in die neue Sprache. Der zweite übersetzt ihn vor dem Ziel zurück in die alte Sprache. Das Fachwort für dieses Paar ist **464XLAT** (4 → 6 → 4).

## Warum zeigt mein Handy nur eine IPv6-Adresse?

**Das ist richtig so.** Dein Handy macht alles richtig.

- Der Knoten sagt modernen Geräten: „Dieses Netz geht auch nur mit IPv6.“ Dafür sendet er die DHCP-Option 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)). **DHCP** ist wie die Rezeption im Hotel: Dein Gerät kommt an, und DHCP gibt ihm automatisch eine Adresse. Die Option 108 ist ein Zettel dazu: „Du brauchst keine IPv4-Adresse.“
- Der Knoten sendet auch **PREF64** (`64:ff9b::/96`). Das ist wie eine Vorwahl: Mit dieser Vorwahl erreicht das Gerät über IPv6 auch Ziele, die nur IPv4 haben.
- iPhone, iPad, Mac, Android und neue Windows-Versionen schalten IPv4 dann selbst ab.
- Diese Geräte haben einen **eigenen Übersetzer** (CLAT), also den ersten Dolmetscher direkt im Gerät. Apps, die IPv4 brauchen, funktionieren darum weiter.
- Manche Geräte zeigen dafür eine Adresse wie `192.0.0.2`. Auch das ist normal. Diese Adresse nutzt nur der Dolmetscher im Gerät. Sie geht nie ins Netz.

Unsere IPv6-Adressen beginnen mit **`2001:678:ed0:`** (München) oder **`2001:678:e68:`** (Wien). Oft siehst du Adressen von beiden Standorten. Das ist normal: Dein Gerät hat dann zwei Anschriften, eine pro Standort. Für neue Verbindungen nutzt das Gerät die Adresse des aktiven Standorts.

## Warum hat mein Gerät eine Adresse wie 10.80.96.x?

- Ältere Geräte bekommen vom Knoten auch eine **private IPv4-Adresse** per DHCP. „Privat“ heißt: Die Adresse gilt nur hier, wie eine Zimmernummer im Hotel. Viele Hotels haben ein Zimmer 101. Die Adresse kommt aus dem Bereich `10.80.96.0/22`. Die Zahl nach dem Schrägstrich sagt, wie groß der Bereich ist: `/22` sind 1024 Adressen.
- **Jeder Parker-Knoten nutzt diesen Bereich.** Das ist kein Problem: Die IPv4-Adresse verlässt den Knoten nie. Der Knoten übersetzt sie vorher in IPv6.
- Im Event-Modus für große Veranstaltungen ist der Bereich größer (`/20`, also 4096 Adressen).

## Funktioniert IPv4 noch? Alte Apps, Spiele, VPN?

**Ja.** Webseiten und Apps, die nur IPv4 können, funktionieren. Auch VPN-Apps und Spiele funktionieren normal. Ein **VPN** ist ein eigener verschlüsselter Tunnel, zum Beispiel zum Netz deiner Firma. Es gibt diese Grenzen:

- **Keine eingehenden IPv4-Verbindungen.** „Eingehend“ heißt: Jemand im Internet ruft dein Gerät an, nicht umgekehrt. Port-Weiterleitung (eine feste Tür von außen zu einem Gerät) oder ein eigener Server über IPv4 gehen nicht. Mit der alten Firmware war das auch so. Der Grund war damals **NAT**: Viele Geräte teilen sich eine Adresse, wie eine Firma mit einer Telefonnummer für alle Mitarbeiter.
- **Viele Nutzer teilen sich eine öffentliche IPv4-Adresse.** Manche Webseiten zeigen darum öfter ein Captcha (ein Rätsel wie „Klicke alle Ampeln an“).
- **Wechsel des Standorts:** IPv4-Verbindungen brechen kurz ab und starten neu. Deine öffentliche IPv4-Adresse ändert sich. IPv6-Verbindungen laufen weiter.
- **Große IPv4-Pings:** `ping` ist ein Testbefehl. Er ruft ein Ziel an und wartet auf ein Echo. `ping` über IPv4 mit sehr großen Paketen (zum Beispiel `ping -s 1400`) bekommt keine Antwort. Apps mit TCP oder UDP betrifft das nicht. TCP und UDP sind die normalen Transportwege fast aller Apps.

Eine App geht trotzdem nicht? Sag uns den Namen der App und dein Gerät (siehe unten).

## Was ist anders als mit der alten Firmware?

| | Alte Firmware | Parker |
|---|---|---|
| Netz | Ein großes gemeinsames Netz für alle Knoten einer Domäne | Jeder Knoten hat ein eigenes Netz und routet |
| IPv4 für Clients | Vom Gateway, über das ganze Netz | Vom eigenen Knoten, unterwegs als IPv6 |
| IPv6 für Clients | Ein Präfix für die ganze Domäne | Ein eigenes Präfix pro Knoten und Standort |
| WLAN-Name (München) | `muenchen.freifunk.net/<Domäne>` | `muenchen.freifunk.net` und `muenchen.freifunk.net/encrypted` |
| Mesh-ID | Eine pro Domäne | `ffmuc-mesh` |
| VPN-Port | UDP 40002 bis 40192 | UDP 40000 |

Begriffe in der Tabelle:

- **Domäne:** ein Teilgebiet des alten Netzes, zum Beispiel eine Region.
- **Routen:** Pakete selbst in die richtige Richtung schicken, wie ein Postverteilzentrum.
- **Mesh:** Knoten verbinden sich per Funk direkt miteinander, ohne Kabel. Die **Mesh-ID** ist der Name dieses Funknetzes zwischen den Knoten.
- **Port:** die Türnummer, an der der Tunnel am Gateway ankommt.

Wichtig:

- **Parker-Knoten meshen nicht mit Knoten mit der alten Firmware.** Aktualisiere alle Knoten in deinem Mesh.
- **Dein Heimnetz bleibt getrennt.** Freifunk-Clients erreichen dein privates Netz nicht.

## Warum ist Parker stabiler?

- **Weniger Hintergrundverkehr.** Im alten Netz hörte jeder Knoten die Rundrufe vieler anderer Knoten, wie eine Durchsage im ganzen Hochhaus. Es gibt kein großes gemeinsames Netz mehr. Der Verkehr anderer Orte kommt nicht mehr zu deinem Knoten.
- **Zwei Standorte:** München (muc01) und Wien (vie01). Jeder Standort hat zwei Gateways. Der Knoten hat zu jedem Standort einen Tunnel.

![Zwei Standorte: München aktiv, Wien in Reserve, je zwei Gateways](/assets/posts/2026-12-02-parker-two-sites.svg)

**Failover** heißt: Der Knoten schaltet automatisch auf Reserve um, wie ein Notstromaggregat bei Stromausfall. So läuft es ab:

- Der Knoten prüft das Gateway jedes Standorts **einmal pro Sekunde**. Er schickt einen Ping und wartet auf das Echo.
- Nach **3 fehlenden Antworten** wechselt er zum zweiten Gateway des Standorts.
- Antworten alle Gateways eines Standorts nicht, nutzt der Knoten den **anderen Standort**.
- Der Knoten wechselt erst zurück, wenn der Standort wieder stabil ist (3 Antworten und mindestens 10 Sekunden).
- **Bewusster Kompromiss:** Bei einem Wechsel des Standorts laufen IPv6-Verbindungen weiter. IPv4-Verbindungen starten neu.

## Was ist das WLAN `muenchen.freifunk.net/encrypted`?

- Das ist das **gleiche Freifunk-Netz** mit verschlüsseltem Funk. Die Technik heißt **OWE** (Wi-Fi Enhanced Open). Jedes Gerät vereinbart automatisch einen eigenen Schlüssel mit dem Knoten. Wie ein Gespräch in einer Geheimsprache, die nur ihr zwei kennt.
- **Du brauchst kein Passwort.** Der Funk zwischen deinem Gerät und dem Knoten ist trotzdem verschlüsselt.
- Das WLAN ist **immer an**. Nur Router mit WPA3-Unterstützung senden es. WPA3 ist der neueste Sicherheitsstandard für WLAN. Kleine Router senden nur das offene WLAN.
- Dein Gerät muss OWE unterstützen. Ältere Geräte zeigen dieses WLAN nicht an oder verbinden sich nicht. Nutze dann das offene WLAN.
- OWE verschlüsselt nur den Funk. Nutze für deine Daten weiter HTTPS (das Schloss im Browser). HTTPS schützt den ganzen Weg bis zur Webseite.
- Die WLAN-Namen der anderen Communitys stehen im [letzten Beitrag]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Ist mein Gerät sicher?

- Dein Gerät bekommt eine **öffentliche IPv6-Adresse**. **Freifunk sperrt keine eingehenden IPv6-Verbindungen.** Lass die Firewall deines Geräts an. Die Firewall ist wie ein Türsteher: Sie lässt nur Verbindungen herein, die dein Gerät selbst begonnen oder erlaubt hat. Moderne Geräte haben sie ab Werk an.
- Eingehende IPv4-Verbindungen sind nicht möglich.

## Mein Handy sagt „Kein Internet“. Was tun?

1. **Verbinde dich neu.** Schalte WLAN aus und wieder an.
2. **Teste ohne VPN und ohne eigene DNS-Einstellung.** **DNS** ist das Telefonbuch des Internets: Es macht aus einem Namen wie `ffmuc.net` eine Adresse. Unsere Gateways haben ein eigenes Telefonbuch (**DNS64**). Es kennt auch eine IPv6-Nummer für Ziele, die nur IPv4 haben. Eine eigene DNS-Einstellung (zum Beispiel „Privates DNS“ bei Android) umgeht unser Telefonbuch. Prüfe dann, ob das Problem bleibt.
3. **Ist der Knoten online?** Suche ihn auf der [Karte](https://map.ffmuc.net/). Ist er offline: Prüfe Strom, Kabel und deinen Internet-Router.
4. **Strenge Firewall oder Fritz!Box-Gastzugang?** Erlaube ausgehend **UDP 40000**. Durch diese Tür geht der Tunnel zum Gateway. Mehr dazu steht in der [FAQ im Wiki](https://ffmuc.net/wiki/knb:faq).
5. **Schließe nichts an die Client-Ports des Knotens an, das selbst Adressen verteilt.** Client-Ports sind die LAN-Buchsen am Knoten für Geräte mit Kabel. Ein anderer Router oder dein Heimnetz an diesen LAN-Ports gibt den Clients falsche Adressen. Dann geht nichts mehr. Das ist wie eine zweite Hotel-Rezeption, die falsche Zimmernummern verteilt.
6. **Es geht immer noch nicht?** Sammle die Debug-Infos des Knotens (ein Bericht über den Zustand des Knotens). Melde dich per SSH an (ein Fernzugang zum Knoten mit Text-Befehlen) und gib ein: `collect-debug-info > /tmp/debug-info.txt`. Schick uns die Datei **als Direktnachricht** im Chat, nicht öffentlich. Sie enthält die Einstellungen deines Knotens. Schreib dazu: Name des Knotens, Uhrzeit des Fehlers, Gerät und Betriebssystem.

## Fragen und Fehler

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Fehler melden:** als Issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (ohne Debug-Datei)
- **Karte:** [map.ffmuc.net](https://map.ffmuc.net/)

**Danke** an alle, die uns ihre Fragen schicken. Aus euren Fragen ist dieser Beitrag entstanden.

</section>

<section data-lang="en" class="language-content" markdown="1">

**In short:** Many nodes now use the new firmware **Parker** (currently **v2026.11.3-parker15**). Since then, you often ask us: "Why does my phone only have IPv6?" or "Does IPv4 still work?". This post gives the answers. You do not need technical knowledge.

**First:** The text uses some technical terms. Where a term first appears, we explain it with a picture from everyday life. The most important picture: an **IP address** is the postal address of your device on the Internet. Each data packet is a letter with a sender and a receiver.

Earlier posts: [Parker: experimental tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker gets more stable]({% post_url 2026-11-21-parker-stabiler %}), [Parker after the weekend]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) and [The test group grows]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## How Parker works

![Path of your data with Parker: device, node, tunnel, gateway, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Each node is a small router.** A router is like a mail sorting center: it sends each data packet in the correct direction. The node has its own network for its **clients**. Clients are your devices on Wi-Fi or cable: phone, laptop, tablet. The node gives out the addresses itself.
- The node sends the traffic through an **encrypted tunnel** (WireGuard) to our **gateways**. The tunnel is like a locked pneumatic tube through the Internet: the Internet provider at the node sees only encrypted data. A gateway is the door to the Internet: a large server of ours in a data center. The gateways connect to the Internet.
- Your devices get **public IPv6 addresses**. **IPv4** and **IPv6** are two formats for addresses. IPv4 is the old, short format (for example `192.168.1.10`). There are only about 4 billion of them. That is not enough for all devices in the world. IPv6 is the new, long format (for example `2001:678:ed0:4000::1`). There are enough for every device. "Public" means: the address is valid on the whole Internet, like an address with street and city.
- Each node has its own **IPv6 prefix** for each site. The prefix is the first part of the address, like the street name. All devices at the node live in the same street. Each device has its own house number. A **site** is one of our two data centers: Munich and Vienna.
- **IPv4 travels over IPv6.** The node translates IPv4 to IPv6 (**CLAT**). The gateway translates it back to IPv4 (**NAT64**). Think of two interpreters: the first translates your letter into the new language. The second translates it back into the old language before it reaches the receiver. The technical term for this pair is **464XLAT** (4 → 6 → 4).

## Why does my phone show only an IPv6 address?

**This is correct.** Your phone does everything right.

- The node tells modern devices: "This network also works with IPv6 only." For this, it sends DHCP option 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)). **DHCP** is like the reception desk of a hotel: your device arrives, and DHCP gives it an address automatically. Option 108 is a note with it: "You do not need an IPv4 address."
- The node also sends **PREF64** (`64:ff9b::/96`). This is like a dialing code: with it, the device can reach destinations that have only IPv4, over IPv6.
- iPhone, iPad, Mac, Android and new Windows versions then switch off IPv4 themselves.
- These devices have their **own translator** (CLAT): the first interpreter is inside the device. Apps that need IPv4 thus continue to work.
- Some devices show an address like `192.0.0.2` for this. This is also normal. Only the interpreter inside the device uses this address. It never goes into the network.

Our IPv6 addresses start with **`2001:678:ed0:`** (Munich) or **`2001:678:e68:`** (Vienna). Often you see addresses of both sites. This is normal: your device then has two addresses, one for each site. For new connections, the device uses the address of the active site.

## Why does my device have an address like 10.80.96.x?

- Older devices also get a **private IPv4 address** from the node by DHCP. "Private" means: the address is valid only here, like a room number in a hotel. Many hotels have a room 101. The address comes from the range `10.80.96.0/22`. The number after the slash tells the size of the range: `/22` is 1024 addresses.
- **Each Parker node uses this range.** This is not a problem: the IPv4 address never leaves the node. The node first translates it to IPv6.
- In event mode for large events, the range is larger (`/20`, that is 4096 addresses).

## Does IPv4 still work? Old apps, games, VPN?

**Yes.** Websites and apps that know only IPv4 work. VPN apps and games also work normally. A **VPN** is your own encrypted tunnel, for example to the network of your company. There are these limits:

- **No incoming IPv4 connections.** "Incoming" means: someone on the Internet calls your device, not the other way round. Port forwarding (a fixed door from outside to one device) or your own server over IPv4 does not work. This was the same with the old firmware. The reason then was **NAT**: many devices share one address, like a company with one phone number for all staff.
- **Many users share one public IPv4 address.** Some websites thus show a captcha more often (a puzzle like "click all traffic lights").
- **Change of site:** IPv4 connections stop for a short time and start again. Your public IPv4 address changes. IPv6 connections continue.
- **Large IPv4 pings:** `ping` is a test command. It calls a destination and waits for an echo. `ping` over IPv4 with very large packets (for example `ping -s 1400`) gets no answer. This does not affect apps with TCP or UDP. TCP and UDP are the normal transport methods of almost all apps.

An app still does not work? Tell us the name of the app and your device (see below).

## What is different from the old firmware?

| | Old firmware | Parker |
|---|---|---|
| Network | One large shared network for all nodes of a domain | Each node has its own network and routes |
| IPv4 for clients | From the gateway, over the full network | From your own node, sent as IPv6 |
| IPv6 for clients | One prefix for the full domain | One prefix for each node and site |
| Wi-Fi name (Munich) | `muenchen.freifunk.net/<domain>` | `muenchen.freifunk.net` and `muenchen.freifunk.net/encrypted` |
| Mesh ID | One for each domain | `ffmuc-mesh` |
| VPN port | UDP 40002 to 40192 | UDP 40000 |

Terms in the table:

- **Domain:** a part of the old network, for example a region.
- **Route:** send packets in the correct direction itself, like a mail sorting center.
- **Mesh:** nodes connect directly to each other by radio, without cables. The **mesh ID** is the name of this radio network between the nodes.
- **Port:** the door number where the tunnel arrives at the gateway.

Important:

- **Parker nodes do not mesh with nodes with the old firmware.** Update all nodes in your mesh.
- **Your home network stays separate.** Freifunk clients cannot reach your private network.

## Why is Parker more stable?

- **Less background traffic.** In the old network, each node heard the broadcasts of many other nodes, like an announcement in a full high-rise building. There is no large shared network any more. The traffic of other places does not come to your node.
- **Two sites:** Munich (muc01) and Vienna (vie01). Each site has two gateways. The node has one tunnel to each site.

![Two sites: Munich active, Vienna on standby, two gateways each](/assets/posts/2026-12-02-parker-two-sites.svg)

**Failover** means: the node switches to the reserve automatically, like an emergency generator during a power cut. This is how it works:

- The node checks the gateway of each site **once per second**. It sends a ping and waits for the echo.
- After **3 missed answers**, it moves to the second gateway of the site.
- When all gateways of a site do not answer, the node uses the **other site**.
- The node goes back only when the site is stable again (3 answers and at least 10 seconds).
- **Known compromise:** when the site changes, IPv6 connections continue. IPv4 connections start again.

## What is the Wi-Fi `muenchen.freifunk.net/encrypted`?

- It is the **same Freifunk network** with encrypted radio. The technology is **OWE** (Wi-Fi Enhanced Open). Each device agrees on its own key with the node automatically. It is like a talk in a secret language that only the two of you know.
- **You need no password.** The radio between your device and the node is still encrypted.
- This Wi-Fi is **always on**. Only routers with WPA3 support send it. WPA3 is the newest security standard for Wi-Fi. Small routers send only the open Wi-Fi.
- Your device must support OWE. Older devices do not show this Wi-Fi or do not connect. Then use the open Wi-Fi.
- OWE encrypts only the radio. Continue to use HTTPS for your data (the lock in the browser). HTTPS protects the full path to the website.
- The Wi-Fi names of the other communities are in the [last post]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Is my device safe?

- Your device gets a **public IPv6 address**. **Freifunk does not block incoming IPv6 connections.** Keep the firewall of your device on. The firewall is like a doorman: it lets in only connections that your device started or allowed. Modern devices have it on by default.
- Incoming IPv4 connections are not possible.

## My phone says "No Internet". What do I do?

1. **Connect again.** Switch Wi-Fi off and on.
2. **Test without VPN and without your own DNS setting.** **DNS** is the phone book of the Internet: it changes a name like `ffmuc.net` into an address. Our gateways have their own phone book (**DNS64**). It also knows an IPv6 number for destinations that have only IPv4. Your own DNS setting (for example "Private DNS" on Android) goes around our phone book. Then check if the problem stays.
3. **Is the node online?** Find it on the [map](https://map.ffmuc.net/). If it is offline: check power, cables and your Internet router.
4. **Strict firewall or Fritz!Box guest access?** Allow outgoing **UDP 40000**. The tunnel to the gateway goes through this door. More is in the [FAQ in the wiki](https://ffmuc.net/wiki/knb:faq).
5. **Do not connect a device that gives out addresses to the client ports of the node.** Client ports are the LAN sockets on the node for devices with a cable. Another router or your home network on these LAN ports gives wrong addresses to the clients. Then nothing works. It is like a second hotel reception that gives out wrong room numbers.
6. **It still does not work?** Collect the debug info of the node (a report about the state of the node). Log in with SSH (remote access to the node with text commands) and enter: `collect-debug-info > /tmp/debug-info.txt`. Send us the file **as a direct message** in the chat, not in public. It contains the settings of your node. Add: name of the node, time of the problem, device and operating system.

## Questions and bugs

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Report bugs:** as an issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (without the debug file)
- **Map:** [map.ffmuc.net](https://map.ffmuc.net/)

**Thank you** to all who send us their questions. This post comes from your questions.

</section>

<section data-lang="fr" class="language-content" markdown="1">

**En bref :** Beaucoup de nœuds utilisent maintenant le nouveau firmware **Parker** (version actuelle **v2026.11.3-parker15**). Depuis, vous nous demandez souvent : « Pourquoi mon téléphone n'a que de l'IPv6 ? » ou « Est-ce que l'IPv4 fonctionne encore ? ». Cet article donne les réponses. Vous n'avez pas besoin de connaissances techniques.

**D'abord :** le texte utilise quelques termes techniques. Là où un terme apparaît pour la première fois, nous l'expliquons avec une image de la vie quotidienne. L'image la plus importante : une **adresse IP** est l'adresse postale de votre appareil sur Internet. Chaque paquet de données est une lettre avec un expéditeur et un destinataire.

Articles précédents : [Parker : tests expérimentaux]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker devient plus stable]({% post_url 2026-11-21-parker-stabiler %}), [Parker après le week-end]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) et [Le groupe de test s'agrandit]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Comment fonctionne Parker

![Chemin de vos données avec Parker : appareil, nœud, tunnel, passerelle, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Chaque nœud est un petit routeur.** Un routeur est comme un centre de tri postal : il envoie chaque paquet de données dans la bonne direction. Le nœud a son propre réseau pour ses **clients**. Les clients sont vos appareils en Wi-Fi ou par câble : téléphone, ordinateur portable, tablette. Le nœud distribue lui-même les adresses.
- Le nœud envoie le trafic par un **tunnel chiffré** (WireGuard) vers nos **passerelles**. Le tunnel est comme un tube pneumatique fermé à clé à travers Internet : le fournisseur d'accès du nœud voit seulement des données chiffrées. Une passerelle est la porte vers Internet : un grand serveur à nous dans un centre de données. Les passerelles se connectent à Internet.
- Vos appareils reçoivent des **adresses IPv6 publiques**. **IPv4** et **IPv6** sont deux formats d'adresses. L'IPv4 est l'ancien format, court (par exemple `192.168.1.10`). Il en existe seulement environ 4 milliards. Ce n'est pas assez pour tous les appareils du monde. L'IPv6 est le nouveau format, long (par exemple `2001:678:ed0:4000::1`). Il y en a assez pour chaque appareil. « Publique » veut dire : l'adresse est valable sur tout Internet, comme une adresse avec rue et ville.
- Chaque nœud a son propre **préfixe IPv6** pour chaque site. Le préfixe est la première partie de l'adresse, comme le nom de la rue. Tous les appareils du nœud habitent dans la même rue. Chaque appareil a son propre numéro de maison. Un **site** est un de nos deux centres de données : Munich et Vienne.
- **L'IPv4 passe par l'IPv6.** Le nœud traduit l'IPv4 en IPv6 (**CLAT**). La passerelle le retraduit en IPv4 (**NAT64**). Imaginez deux interprètes : le premier traduit votre lettre dans la nouvelle langue. Le second la retraduit dans l'ancienne langue avant le destinataire. Le terme technique pour ce duo est **464XLAT** (4 → 6 → 4).

## Pourquoi mon téléphone affiche seulement une adresse IPv6 ?

**C'est correct.** Votre téléphone fait tout bien.

- Le nœud dit aux appareils modernes : « Ce réseau fonctionne aussi en IPv6 seul. » Pour cela, il envoie l'option DHCP 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)). Le **DHCP** est comme la réception d'un hôtel : votre appareil arrive, et le DHCP lui donne automatiquement une adresse. L'option 108 est une note en plus : « Vous n'avez pas besoin d'adresse IPv4. »
- Le nœud envoie aussi **PREF64** (`64:ff9b::/96`). C'est comme un indicatif téléphonique : avec lui, l'appareil atteint en IPv6 aussi les destinations qui ont seulement l'IPv4.
- iPhone, iPad, Mac, Android et les nouvelles versions de Windows désactivent alors eux-mêmes l'IPv4.
- Ces appareils ont leur **propre traducteur** (CLAT) : le premier interprète est dans l'appareil. Les applications qui ont besoin de l'IPv4 continuent donc de fonctionner.
- Certains appareils affichent pour cela une adresse comme `192.0.0.2`. C'est aussi normal. Seul l'interprète dans l'appareil utilise cette adresse. Elle ne va jamais dans le réseau.

Nos adresses IPv6 commencent par **`2001:678:ed0:`** (Munich) ou **`2001:678:e68:`** (Vienne). Souvent, vous voyez des adresses des deux sites. C'est normal : votre appareil a alors deux adresses, une par site. Pour les nouvelles connexions, l'appareil utilise l'adresse du site actif.

## Pourquoi mon appareil a une adresse comme 10.80.96.x ?

- Les appareils plus anciens reçoivent aussi du nœud une **adresse IPv4 privée** par DHCP. « Privée » veut dire : l'adresse est valable seulement ici, comme un numéro de chambre d'hôtel. Beaucoup d'hôtels ont une chambre 101. L'adresse vient de la plage `10.80.96.0/22`. Le nombre après la barre oblique donne la taille de la plage : `/22` fait 1024 adresses.
- **Chaque nœud Parker utilise cette plage.** Ce n'est pas un problème : l'adresse IPv4 ne quitte jamais le nœud. Le nœud la traduit d'abord en IPv6.
- En mode événement pour les grands événements, la plage est plus grande (`/20`, soit 4096 adresses).

## L'IPv4 fonctionne-t-il encore ? Anciennes applications, jeux, VPN ?

**Oui.** Les sites web et les applications qui connaissent seulement l'IPv4 fonctionnent. Les applications VPN et les jeux fonctionnent aussi normalement. Un **VPN** est votre propre tunnel chiffré, par exemple vers le réseau de votre entreprise. Il y a ces limites :

- **Pas de connexions IPv4 entrantes.** « Entrante » veut dire : quelqu'un sur Internet appelle votre appareil, et pas l'inverse. La redirection de ports (une porte fixe de l'extérieur vers un appareil) ou votre propre serveur en IPv4 ne fonctionnent pas. C'était pareil avec l'ancien firmware. La raison était le **NAT** : beaucoup d'appareils partagent une adresse, comme une entreprise avec un seul numéro de téléphone pour tout le personnel.
- **Beaucoup d'utilisateurs partagent une adresse IPv4 publique.** Certains sites web affichent donc plus souvent un captcha (une énigme comme « cliquez sur tous les feux »).
- **Changement de site :** les connexions IPv4 s'arrêtent un court moment et redémarrent. Votre adresse IPv4 publique change. Les connexions IPv6 continuent.
- **Grands pings IPv4 :** `ping` est une commande de test. Elle appelle une destination et attend un écho. Un `ping` en IPv4 avec de très grands paquets (par exemple `ping -s 1400`) ne reçoit pas de réponse. Cela n'affecte pas les applications en TCP ou UDP. TCP et UDP sont les modes de transport normaux de presque toutes les applications.

Une application ne fonctionne toujours pas ? Donnez-nous le nom de l'application et votre appareil (voir ci-dessous).

## Qu'est-ce qui change par rapport à l'ancien firmware ?

| | Ancien firmware | Parker |
|---|---|---|
| Réseau | Un grand réseau partagé pour tous les nœuds d'un domaine | Chaque nœud a son propre réseau et route |
| IPv4 pour les clients | De la passerelle, à travers tout le réseau | De votre propre nœud, transporté en IPv6 |
| IPv6 pour les clients | Un préfixe pour tout le domaine | Un préfixe pour chaque nœud et chaque site |
| Nom du Wi-Fi (Munich) | `muenchen.freifunk.net/<domaine>` | `muenchen.freifunk.net` et `muenchen.freifunk.net/encrypted` |
| ID du mesh | Un par domaine | `ffmuc-mesh` |
| Port VPN | UDP 40002 à 40192 | UDP 40000 |

Termes du tableau :

- **Domaine :** une partie de l'ancien réseau, par exemple une région.
- **Router :** envoyer soi-même les paquets dans la bonne direction, comme un centre de tri postal.
- **Mesh :** les nœuds se connectent directement entre eux par radio, sans câble. L'**ID du mesh** est le nom de ce réseau radio entre les nœuds.
- **Port :** le numéro de porte où le tunnel arrive à la passerelle.

Important :

- **Les nœuds Parker ne font pas de mesh avec les nœuds à l'ancien firmware.** Mettez à jour tous les nœuds de votre mesh.
- **Votre réseau domestique reste séparé.** Les clients Freifunk ne peuvent pas atteindre votre réseau privé.

## Pourquoi Parker est-il plus stable ?

- **Moins de trafic de fond.** Dans l'ancien réseau, chaque nœud entendait les messages diffusés de beaucoup d'autres nœuds, comme une annonce dans une grande tour d'habitation. Il n'y a plus de grand réseau partagé. Le trafic des autres lieux n'arrive plus à votre nœud.
- **Deux sites :** Munich (muc01) et Vienne (vie01). Chaque site a deux passerelles. Le nœud a un tunnel vers chaque site.

![Deux sites : Munich actif, Vienne en réserve, deux passerelles chacun](/assets/posts/2026-12-02-parker-two-sites.svg)

**Failover** (basculement) veut dire : le nœud passe automatiquement sur la réserve, comme un groupe électrogène pendant une panne de courant. Voici comment :

- Le nœud vérifie la passerelle de chaque site **une fois par seconde**. Il envoie un ping et attend l'écho.
- Après **3 réponses manquées**, il passe à la deuxième passerelle du site.
- Quand aucune passerelle d'un site ne répond, le nœud utilise **l'autre site**.
- Le nœud revient seulement quand le site est de nouveau stable (3 réponses et au moins 10 secondes).
- **Compromis voulu :** lors d'un changement de site, les connexions IPv6 continuent. Les connexions IPv4 redémarrent.

## Qu'est-ce que le Wi-Fi `muenchen.freifunk.net/encrypted` ?

- C'est le **même réseau Freifunk** avec une radio chiffrée. La technologie s'appelle **OWE** (Wi-Fi Enhanced Open). Chaque appareil convient automatiquement d'une clé propre avec le nœud. C'est comme une conversation dans une langue secrète que vous deux seuls connaissez.
- **Vous n'avez pas besoin de mot de passe.** La radio entre votre appareil et le nœud est quand même chiffrée.
- Ce Wi-Fi est **toujours actif**. Seuls les routeurs avec prise en charge de WPA3 l'émettent. WPA3 est la norme de sécurité Wi-Fi la plus récente. Les petits routeurs émettent seulement le Wi-Fi ouvert.
- Votre appareil doit prendre en charge OWE. Les appareils plus anciens n'affichent pas ce Wi-Fi ou ne se connectent pas. Utilisez alors le Wi-Fi ouvert.
- OWE chiffre seulement la radio. Continuez à utiliser HTTPS pour vos données (le cadenas dans le navigateur). HTTPS protège tout le chemin jusqu'au site web.
- Les noms Wi-Fi des autres communautés sont dans le [dernier article]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Mon appareil est-il protégé ?

- Votre appareil reçoit une **adresse IPv6 publique**. **Freifunk ne bloque pas les connexions IPv6 entrantes.** Laissez le pare-feu de votre appareil actif. Le pare-feu est comme un portier : il laisse entrer seulement les connexions que votre appareil a commencées ou autorisées. Les appareils modernes l'ont actif par défaut.
- Les connexions IPv4 entrantes ne sont pas possibles.

## Mon téléphone dit « Pas d'Internet ». Que faire ?

1. **Reconnectez-vous.** Désactivez puis réactivez le Wi-Fi.
2. **Testez sans VPN et sans votre propre réglage DNS.** Le **DNS** est l'annuaire téléphonique d'Internet : il change un nom comme `ffmuc.net` en adresse. Nos passerelles ont leur propre annuaire (**DNS64**). Il connaît aussi un numéro IPv6 pour les destinations qui ont seulement l'IPv4. Votre propre réglage DNS (par exemple « DNS privé » sur Android) contourne notre annuaire. Vérifiez ensuite si le problème reste.
3. **Le nœud est-il en ligne ?** Cherchez-le sur la [carte](https://map.ffmuc.net/). S'il est hors ligne : vérifiez l'alimentation, les câbles et votre routeur Internet.
4. **Pare-feu strict ou accès invité Fritz!Box ?** Autorisez en sortie **UDP 40000**. Le tunnel vers la passerelle passe par cette porte. Plus d'informations dans la [FAQ du wiki](https://ffmuc.net/wiki/knb:faq).
5. **Ne branchez pas aux ports clients du nœud un appareil qui distribue lui-même des adresses.** Les ports clients sont les prises LAN du nœud pour les appareils avec câble. Un autre routeur ou votre réseau domestique sur ces ports LAN donne de mauvaises adresses aux clients. Alors plus rien ne fonctionne. C'est comme une deuxième réception d'hôtel qui donne de faux numéros de chambre.
6. **Ça ne fonctionne toujours pas ?** Collectez les informations de débogage du nœud (un rapport sur l'état du nœud). Connectez-vous en SSH (un accès à distance au nœud avec des commandes texte) et entrez : `collect-debug-info > /tmp/debug-info.txt`. Envoyez-nous le fichier **en message direct** dans le chat, pas en public. Il contient les réglages de votre nœud. Ajoutez : nom du nœud, heure du problème, appareil et système d'exploitation.

## Questions et bugs

- **Chat :** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Signaler un bug :** comme issue dans [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (sans le fichier de débogage)
- **Carte :** [map.ffmuc.net](https://map.ffmuc.net/)

**Merci** à tous ceux qui nous envoient leurs questions. Cet article vient de vos questions.

</section>

<section data-lang="es" class="language-content" markdown="1">

**En resumen:** Muchos nodos usan ahora el nuevo firmware **Parker** (versión actual **v2026.11.3-parker15**). Desde entonces nos preguntáis a menudo: «¿Por qué mi móvil solo tiene IPv6?» o «¿Funciona todavía IPv4?». Este artículo da las respuestas. No necesitas conocimientos técnicos.

**Antes de empezar:** el texto usa algunos términos técnicos. Donde un término aparece por primera vez, lo explicamos con una imagen de la vida diaria. La imagen más importante: una **dirección IP** es la dirección postal de tu dispositivo en Internet. Cada paquete de datos es una carta con remitente y destinatario.

Artículos anteriores: [Parker: pruebas experimentales]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker es más estable]({% post_url 2026-11-21-parker-stabiler %}), [Parker después del fin de semana]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) y [El grupo de pruebas crece]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Cómo funciona Parker

![Camino de tus datos con Parker: dispositivo, nodo, túnel, gateway, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Cada nodo es un pequeño router.** Un router es como un centro de clasificación de correo: envía cada paquete de datos en la dirección correcta. El nodo tiene su propia red para sus **clientes**. Los clientes son tus dispositivos en el Wi-Fi o por cable: móvil, portátil, tableta. El nodo reparte las direcciones él mismo.
- El nodo envía el tráfico por un **túnel cifrado** (WireGuard) a nuestros **gateways**. El túnel es como un tubo neumático cerrado con llave a través de Internet: el proveedor de Internet del nodo solo ve datos cifrados. Un gateway es la puerta a Internet: un servidor grande nuestro en un centro de datos. Los gateways conectan con Internet.
- Tus dispositivos reciben **direcciones IPv6 públicas**. **IPv4** e **IPv6** son dos formatos de dirección. IPv4 es el formato antiguo y corto (por ejemplo `192.168.1.10`). Solo hay unos 4 mil millones. No son suficientes para todos los dispositivos del mundo. IPv6 es el formato nuevo y largo (por ejemplo `2001:678:ed0:4000::1`). Hay suficientes para cada dispositivo. «Pública» significa: la dirección vale en todo Internet, como una dirección con calle y ciudad.
- Cada nodo tiene su propio **prefijo IPv6** para cada sitio. El prefijo es la primera parte de la dirección, como el nombre de la calle. Todos los dispositivos del nodo viven en la misma calle. Cada dispositivo tiene su propio número de casa. Un **sitio** es uno de nuestros dos centros de datos: Múnich y Viena.
- **IPv4 viaja sobre IPv6.** El nodo traduce IPv4 a IPv6 (**CLAT**). El gateway lo traduce de vuelta a IPv4 (**NAT64**). Imagina dos intérpretes: el primero traduce tu carta al idioma nuevo. El segundo la traduce de vuelta al idioma antiguo antes del destinatario. El término técnico para esta pareja es **464XLAT** (4 → 6 → 4).

## ¿Por qué mi móvil muestra solo una dirección IPv6?

**Es correcto.** Tu móvil lo hace todo bien.

- El nodo dice a los dispositivos modernos: «Esta red también funciona solo con IPv6». Para ello envía la opción DHCP 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)). **DHCP** es como la recepción de un hotel: tu dispositivo llega y DHCP le da una dirección automáticamente. La opción 108 es una nota adicional: «No necesitas dirección IPv4».
- El nodo envía también **PREF64** (`64:ff9b::/96`). Es como un prefijo telefónico: con él, el dispositivo llega por IPv6 también a destinos que solo tienen IPv4.
- iPhone, iPad, Mac, Android y las versiones nuevas de Windows desactivan entonces IPv4 ellos mismos.
- Estos dispositivos tienen su **propio traductor** (CLAT): el primer intérprete está dentro del dispositivo. Por eso las apps que necesitan IPv4 siguen funcionando.
- Algunos dispositivos muestran para ello una dirección como `192.0.0.2`. También es normal. Solo el intérprete dentro del dispositivo usa esta dirección. Nunca sale a la red.

Nuestras direcciones IPv6 empiezan por **`2001:678:ed0:`** (Múnich) o **`2001:678:e68:`** (Viena). A menudo ves direcciones de los dos sitios. Es normal: tu dispositivo tiene entonces dos direcciones, una por sitio. Para conexiones nuevas, el dispositivo usa la dirección del sitio activo.

## ¿Por qué mi dispositivo tiene una dirección como 10.80.96.x?

- Los dispositivos más antiguos reciben también del nodo una **dirección IPv4 privada** por DHCP. «Privada» significa: la dirección solo vale aquí, como un número de habitación de hotel. Muchos hoteles tienen una habitación 101. La dirección viene del rango `10.80.96.0/22`. El número después de la barra indica el tamaño del rango: `/22` son 1024 direcciones.
- **Cada nodo Parker usa este rango.** No es un problema: la dirección IPv4 nunca sale del nodo. El nodo la traduce antes a IPv6.
- En el modo evento para eventos grandes, el rango es más grande (`/20`, es decir, 4096 direcciones).

## ¿Funciona todavía IPv4? ¿Apps antiguas, juegos, VPN?

**Sí.** Las webs y apps que solo conocen IPv4 funcionan. Las apps de VPN y los juegos también funcionan con normalidad. Una **VPN** es tu propio túnel cifrado, por ejemplo a la red de tu empresa. Hay estos límites:

- **No hay conexiones IPv4 entrantes.** «Entrante» significa: alguien en Internet llama a tu dispositivo, y no al revés. La redirección de puertos (una puerta fija desde fuera a un dispositivo) o tu propio servidor por IPv4 no funcionan. Con el firmware antiguo era igual. El motivo era el **NAT**: muchos dispositivos comparten una dirección, como una empresa con un solo número de teléfono para todo el personal.
- **Muchos usuarios comparten una dirección IPv4 pública.** Por eso algunas webs muestran un captcha más a menudo (un acertijo como «haz clic en todos los semáforos»).
- **Cambio de sitio:** las conexiones IPv4 se cortan un momento y empiezan de nuevo. Tu dirección IPv4 pública cambia. Las conexiones IPv6 siguen.
- **Pings IPv4 grandes:** `ping` es un comando de prueba. Llama a un destino y espera un eco. Un `ping` por IPv4 con paquetes muy grandes (por ejemplo `ping -s 1400`) no recibe respuesta. Esto no afecta a las apps con TCP o UDP. TCP y UDP son los modos de transporte normales de casi todas las apps.

¿Una app sigue sin funcionar? Dinos el nombre de la app y tu dispositivo (ver abajo).

## ¿Qué cambia respecto al firmware antiguo?

| | Firmware antiguo | Parker |
|---|---|---|
| Red | Una gran red compartida para todos los nodos de un dominio | Cada nodo tiene su propia red y enruta |
| IPv4 para clientes | Del gateway, a través de toda la red | De tu propio nodo, transportado como IPv6 |
| IPv6 para clientes | Un prefijo para todo el dominio | Un prefijo para cada nodo y sitio |
| Nombre del Wi-Fi (Múnich) | `muenchen.freifunk.net/<dominio>` | `muenchen.freifunk.net` y `muenchen.freifunk.net/encrypted` |
| ID de mesh | Uno por dominio | `ffmuc-mesh` |
| Puerto VPN | UDP 40002 a 40192 | UDP 40000 |

Términos de la tabla:

- **Dominio:** una parte de la red antigua, por ejemplo una región.
- **Enrutar:** enviar uno mismo los paquetes en la dirección correcta, como un centro de clasificación de correo.
- **Mesh:** los nodos se conectan directamente entre sí por radio, sin cable. El **ID de mesh** es el nombre de esta red de radio entre los nodos.
- **Puerto:** el número de puerta por donde el túnel llega al gateway.

Importante:

- **Los nodos Parker no hacen mesh con nodos con el firmware antiguo.** Actualiza todos los nodos de tu mesh.
- **Tu red de casa queda separada.** Los clientes de Freifunk no llegan a tu red privada.

## ¿Por qué Parker es más estable?

- **Menos tráfico de fondo.** En la red antigua, cada nodo oía los mensajes de difusión de muchos otros nodos, como un aviso por megafonía en un rascacielos lleno. Ya no hay una gran red compartida. El tráfico de otros lugares ya no llega a tu nodo.
- **Dos sitios:** Múnich (muc01) y Viena (vie01). Cada sitio tiene dos gateways. El nodo tiene un túnel a cada sitio.

![Dos sitios: Múnich activo, Viena en reserva, dos gateways cada uno](/assets/posts/2026-12-02-parker-two-sites.svg)

**Failover** significa: el nodo pasa automáticamente a la reserva, como un generador de emergencia durante un apagón. Así funciona:

- El nodo comprueba el gateway de cada sitio **una vez por segundo**. Envía un ping y espera el eco.
- Tras **3 respuestas perdidas**, pasa al segundo gateway del sitio.
- Si no responde ningún gateway de un sitio, el nodo usa el **otro sitio**.
- El nodo solo vuelve cuando el sitio está estable de nuevo (3 respuestas y al menos 10 segundos).
- **Compromiso consciente:** al cambiar de sitio, las conexiones IPv6 siguen. Las conexiones IPv4 empiezan de nuevo.

## ¿Qué es el Wi-Fi `muenchen.freifunk.net/encrypted`?

- Es la **misma red Freifunk** con radio cifrada. La tecnología se llama **OWE** (Wi-Fi Enhanced Open). Cada dispositivo acuerda automáticamente su propia clave con el nodo. Es como una conversación en un idioma secreto que solo conocéis vosotros dos.
- **No necesitas contraseña.** La radio entre tu dispositivo y el nodo está cifrada igualmente.
- Este Wi-Fi está **siempre activo**. Solo lo emiten los routers con soporte de WPA3. WPA3 es el estándar de seguridad Wi-Fi más nuevo. Los routers pequeños solo emiten el Wi-Fi abierto.
- Tu dispositivo debe soportar OWE. Los dispositivos más antiguos no muestran este Wi-Fi o no se conectan. Usa entonces el Wi-Fi abierto.
- OWE solo cifra la radio. Sigue usando HTTPS para tus datos (el candado en el navegador). HTTPS protege todo el camino hasta la web.
- Los nombres de Wi-Fi de las otras comunidades están en el [último artículo]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## ¿Está seguro mi dispositivo?

- Tu dispositivo recibe una **dirección IPv6 pública**. **Freifunk no bloquea conexiones IPv6 entrantes.** Deja activado el cortafuegos de tu dispositivo. El cortafuegos es como un portero: solo deja entrar las conexiones que tu dispositivo empezó o permitió. Los dispositivos modernos lo tienen activado de fábrica.
- Las conexiones IPv4 entrantes no son posibles.

## Mi móvil dice «Sin Internet». ¿Qué hago?

1. **Conéctate de nuevo.** Apaga y enciende el Wi-Fi.
2. **Prueba sin VPN y sin tu propio ajuste de DNS.** El **DNS** es la guía telefónica de Internet: convierte un nombre como `ffmuc.net` en una dirección. Nuestros gateways tienen su propia guía (**DNS64**). También conoce un número IPv6 para destinos que solo tienen IPv4. Tu propio ajuste de DNS (por ejemplo «DNS privado» en Android) evita nuestra guía. Comprueba después si el problema sigue.
3. **¿Está el nodo en línea?** Búscalo en el [mapa](https://map.ffmuc.net/). Si está desconectado: revisa la corriente, los cables y tu router de Internet.
4. **¿Cortafuegos estricto o acceso de invitados de Fritz!Box?** Permite la salida por **UDP 40000**. El túnel al gateway pasa por esta puerta. Más información en las [FAQ de la wiki](https://ffmuc.net/wiki/knb:faq).
5. **No conectes a los puertos de cliente del nodo un dispositivo que reparta direcciones.** Los puertos de cliente son las tomas LAN del nodo para dispositivos con cable. Otro router o tu red de casa en estos puertos LAN da direcciones incorrectas a los clientes. Entonces nada funciona. Es como una segunda recepción de hotel que reparte números de habitación falsos.
6. **¿Sigue sin funcionar?** Recoge la información de depuración del nodo (un informe sobre el estado del nodo). Entra por SSH (un acceso remoto al nodo con comandos de texto) y escribe: `collect-debug-info > /tmp/debug-info.txt`. Envíanos el archivo **por mensaje directo** en el chat, no en público. Contiene los ajustes de tu nodo. Añade: nombre del nodo, hora del problema, dispositivo y sistema operativo.

## Preguntas y errores

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Informar de errores:** como issue en [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (sin el archivo de depuración)
- **Mapa:** [map.ffmuc.net](https://map.ffmuc.net/)

**Gracias** a todos los que nos enviáis vuestras preguntas. Este artículo nace de vuestras preguntas.

</section>

<section data-lang="ua" class="language-content" markdown="1">

**Коротко:** Багато вузлів тепер використовують нову прошивку **Parker** (поточна версія **v2026.11.3-parker15**). Відтоді ви часто питаєте нас: «Чому мій телефон має лише IPv6?» або «Чи працює ще IPv4?». Ця стаття дає відповіді. Технічні знання не потрібні.

**Спочатку:** у тексті є кілька технічних термінів. Там, де термін з'являється вперше, ми пояснюємо його образом із повсякденного життя. Найважливіший образ: **IP-адреса** — це поштова адреса вашого пристрою в Інтернеті. Кожен пакет даних — це лист із відправником і одержувачем.

Попередні статті: [Parker: експериментальні тести]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker стає стабільнішим]({% post_url 2026-11-21-parker-stabiler %}), [Parker після вихідних]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) і [Тестове коло зростає]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Як працює Parker

![Шлях ваших даних з Parker: пристрій, вузол, тунель, шлюз, Інтернет](/assets/posts/2026-12-02-parker-data-path.svg)

- **Кожен вузол — це маленький роутер.** Роутер схожий на поштовий сортувальний центр: він надсилає кожен пакет даних у правильному напрямку. Вузол має власну мережу для своїх **клієнтів**. Клієнти — це ваші пристрої у Wi-Fi або на кабелі: телефон, ноутбук, планшет. Вузол сам роздає адреси.
- Вузол надсилає трафік через **зашифрований тунель** (WireGuard) до наших **шлюзів**. Тунель схожий на замкнену пневмопошту через Інтернет: інтернет-провайдер вузла бачить лише зашифровані дані. Шлюз — це двері в Інтернет: наш великий сервер у дата-центрі. Шлюзи з'єднуються з Інтернетом.
- Ваші пристрої отримують **публічні IPv6-адреси**. **IPv4** і **IPv6** — це два формати адрес. IPv4 — старий, короткий формат (наприклад, `192.168.1.10`). Таких адрес лише близько 4 мільярдів. Цього замало для всіх пристроїв світу. IPv6 — новий, довгий формат (наприклад, `2001:678:ed0:4000::1`). Таких адрес вистачає для кожного пристрою. «Публічна» означає: адреса діє в усьому Інтернеті, як адреса з вулицею і містом.
- Кожен вузол має власний **IPv6-префікс** для кожного майданчика. Префікс — це перша частина адреси, як назва вулиці. Усі пристрої вузла живуть на одній вулиці. Кожен пристрій має свій номер будинку. **Майданчик** — це один із наших двох дата-центрів: Мюнхен і Відень.
- **IPv4 передається через IPv6.** Вузол перекладає IPv4 в IPv6 (**CLAT**). Шлюз перекладає назад в IPv4 (**NAT64**). Уявіть двох перекладачів: перший перекладає ваш лист новою мовою. Другий перекладає його назад старою мовою перед одержувачем. Технічна назва цієї пари — **464XLAT** (4 → 6 → 4).

## Чому мій телефон показує лише IPv6-адресу?

**Так і має бути.** Ваш телефон робить усе правильно.

- Вузол повідомляє сучасним пристроям: «Ця мережа працює і лише з IPv6». Для цього він надсилає DHCP-опцію 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)). **DHCP** схожий на рецепцію готелю: ваш пристрій приходить, і DHCP автоматично дає йому адресу. Опція 108 — це записка до неї: «Вам не потрібна IPv4-адреса».
- Вузол також надсилає **PREF64** (`64:ff9b::/96`). Це як телефонний код: з ним пристрій через IPv6 досягає і тих адрес, які мають лише IPv4.
- iPhone, iPad, Mac, Android і нові версії Windows тоді самі вимикають IPv4.
- Ці пристрої мають **власний перекладач** (CLAT): перший перекладач є всередині пристрою. Тому застосунки, яким потрібен IPv4, працюють далі.
- Деякі пристрої показують для цього адресу на кшталт `192.0.0.2`. Це теж нормально. Цю адресу використовує лише перекладач усередині пристрою. Вона ніколи не виходить у мережу.

Наші IPv6-адреси починаються з **`2001:678:ed0:`** (Мюнхен) або **`2001:678:e68:`** (Відень). Часто ви бачите адреси обох майданчиків. Це нормально: ваш пристрій тоді має дві адреси, по одній для кожного майданчика. Для нових з'єднань пристрій використовує адресу активного майданчика.

## Чому мій пристрій має адресу на кшталт 10.80.96.x?

- Старші пристрої також отримують від вузла **приватну IPv4-адресу** через DHCP. «Приватна» означає: адреса діє лише тут, як номер кімнати в готелі. Багато готелів мають кімнату 101. Адреса з діапазону `10.80.96.0/22`. Число після скісної риски показує розмір діапазону: `/22` — це 1024 адреси.
- **Кожен вузол Parker використовує цей діапазон.** Це не проблема: IPv4-адреса ніколи не залишає вузол. Вузол спочатку перекладає її в IPv6.
- У режимі заходу для великих подій діапазон більший (`/20`, тобто 4096 адрес).

## Чи працює ще IPv4? Старі застосунки, ігри, VPN?

**Так.** Сайти й застосунки, які знають лише IPv4, працюють. VPN-застосунки та ігри теж працюють нормально. **VPN** — це ваш власний зашифрований тунель, наприклад до мережі вашої компанії. Є такі обмеження:

- **Немає вхідних IPv4-з'єднань.** «Вхідне» означає: хтось з Інтернету дзвонить вашому пристрою, а не навпаки. Переадресація портів (постійні двері ззовні до одного пристрою) або власний сервер через IPv4 не працюють. Зі старою прошивкою було так само. Причиною тоді був **NAT**: багато пристроїв ділять одну адресу, як компанія з одним номером телефону для всіх працівників.
- **Багато користувачів ділять одну публічну IPv4-адресу.** Тому деякі сайти частіше показують капчу (загадку на кшталт «натисніть на всі світлофори»).
- **Зміна майданчика:** IPv4-з'єднання на короткий час обриваються і починаються знову. Ваша публічна IPv4-адреса змінюється. IPv6-з'єднання працюють далі.
- **Великі IPv4-пінги:** `ping` — це тестова команда. Вона кличе адресата і чекає на відлуння. `ping` через IPv4 з дуже великими пакетами (наприклад, `ping -s 1400`) не отримує відповіді. Це не стосується застосунків з TCP або UDP. TCP і UDP — звичайні способи передачі майже всіх застосунків.

Застосунок усе одно не працює? Напишіть нам назву застосунку і ваш пристрій (див. нижче).

## Що змінилося порівняно зі старою прошивкою?

| | Стара прошивка | Parker |
|---|---|---|
| Мережа | Одна велика спільна мережа для всіх вузлів домену | Кожен вузол має власну мережу і маршрутизує |
| IPv4 для клієнтів | Від шлюзу, через усю мережу | Від власного вузла, передається як IPv6 |
| IPv6 для клієнтів | Один префікс для всього домену | Окремий префікс для кожного вузла і майданчика |
| Назва Wi-Fi (Мюнхен) | `muenchen.freifunk.net/<домен>` | `muenchen.freifunk.net` і `muenchen.freifunk.net/encrypted` |
| Mesh-ID | Один на домен | `ffmuc-mesh` |
| VPN-порт | UDP 40002–40192 | UDP 40000 |

Терміни в таблиці:

- **Домен:** частина старої мережі, наприклад регіон.
- **Маршрутизувати:** самому надсилати пакети в правильному напрямку, як поштовий сортувальний центр.
- **Mesh:** вузли з'єднуються напряму між собою по радіо, без кабелю. **Mesh-ID** — це назва цієї радіомережі між вузлами.
- **Порт:** номер дверей, у які тунель приходить на шлюз.

Важливо:

- **Вузли Parker не утворюють mesh з вузлами зі старою прошивкою.** Оновіть усі вузли у вашому mesh.
- **Ваша домашня мережа залишається окремою.** Клієнти Freifunk не мають доступу до вашої приватної мережі.

## Чому Parker стабільніший?

- **Менше фонового трафіку.** У старій мережі кожен вузол чув широкомовні повідомлення багатьох інших вузлів, як оголошення в повному багатоповерховому будинку. Великої спільної мережі більше немає. Трафік інших місць більше не приходить до вашого вузла.
- **Два майданчики:** Мюнхен (muc01) і Відень (vie01). Кожен майданчик має два шлюзи. Вузол має по одному тунелю до кожного майданчика.

![Два майданчики: Мюнхен активний, Відень у резерві, по два шлюзи](/assets/posts/2026-12-02-parker-two-sites.svg)

**Failover** (перемикання на резерв) означає: вузол автоматично переходить на резерв, як аварійний генератор під час відключення світла. Ось як це працює:

- Вузол перевіряє шлюз кожного майданчика **раз на секунду**. Він надсилає пінг і чекає на відлуння.
- Після **3 пропущених відповідей** він переходить на другий шлюз майданчика.
- Якщо не відповідає жоден шлюз майданчика, вузол використовує **інший майданчик**.
- Вузол повертається лише тоді, коли майданчик знову стабільний (3 відповіді і щонайменше 10 секунд).
- **Свідомий компроміс:** при зміні майданчика IPv6-з'єднання працюють далі. IPv4-з'єднання починаються знову.

## Що таке Wi-Fi `muenchen.freifunk.net/encrypted`?

- Це **та сама мережа Freifunk** із зашифрованим радіоканалом. Технологія називається **OWE** (Wi-Fi Enhanced Open). Кожен пристрій автоматично домовляється з вузлом про власний ключ. Це як розмова таємною мовою, яку знаєте лише ви двоє.
- **Пароль не потрібен.** Радіоканал між вашим пристроєм і вузлом усе одно зашифрований.
- Ця мережа Wi-Fi **завжди увімкнена**. Її транслюють лише роутери з підтримкою WPA3. WPA3 — найновіший стандарт безпеки Wi-Fi. Маленькі роутери транслюють лише відкриту мережу.
- Ваш пристрій має підтримувати OWE. Старші пристрої не показують цю мережу або не підключаються. Тоді використовуйте відкриту мережу.
- OWE шифрує лише радіоканал. Для ваших даних і далі використовуйте HTTPS (замок у браузері). HTTPS захищає весь шлях до сайту.
- Назви Wi-Fi інших спільнот є в [попередній статті]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Чи захищений мій пристрій?

- Ваш пристрій отримує **публічну IPv6-адресу**. **Freifunk не блокує вхідні IPv6-з'єднання.** Залиште брандмауер вашого пристрою увімкненим. Брандмауер схожий на охоронця на вході: він пропускає лише з'єднання, які ваш пристрій сам почав або дозволив. На сучасних пристроях він увімкнений за замовчуванням.
- Вхідні IPv4-з'єднання неможливі.

## Мій телефон пише «Немає Інтернету». Що робити?

1. **Підключіться знову.** Вимкніть і знову увімкніть Wi-Fi.
2. **Перевірте без VPN і без власних налаштувань DNS.** **DNS** — це телефонна книга Інтернету: вона перетворює ім'я, наприклад `ffmuc.net`, на адресу. Наші шлюзи мають власну телефонну книгу (**DNS64**). Вона знає також IPv6-номер для адрес, які мають лише IPv4. Власне налаштування DNS (наприклад, «Приватний DNS» на Android) обходить нашу телефонну книгу. Потім перевірте, чи проблема залишилась.
3. **Чи вузол онлайн?** Знайдіть його на [карті](https://map.ffmuc.net/). Якщо він офлайн: перевірте живлення, кабелі та ваш інтернет-роутер.
4. **Суворий брандмауер або гостьовий доступ Fritz!Box?** Дозвольте вихідний **UDP 40000**. Через ці двері йде тунель до шлюзу. Більше — у [FAQ у вікі](https://ffmuc.net/wiki/knb:faq).
5. **Не підключайте до клієнтських портів вузла пристрій, який сам роздає адреси.** Клієнтські порти — це LAN-роз'єми вузла для пристроїв із кабелем. Інший роутер або ваша домашня мережа на цих LAN-портах дає клієнтам неправильні адреси. Тоді нічого не працює. Це як друга рецепція готелю, яка роздає неправильні номери кімнат.
6. **Усе ще не працює?** Зберіть налагоджувальну інформацію вузла (звіт про стан вузла). Увійдіть через SSH (віддалений доступ до вузла текстовими командами) і введіть: `collect-debug-info > /tmp/debug-info.txt`. Надішліть нам файл **особистим повідомленням** у чаті, не публічно. Він містить налаштування вашого вузла. Додайте: назву вузла, час проблеми, пристрій і операційну систему.

## Питання та помилки

- **Чат:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Повідомити про помилку:** як issue у [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (без налагоджувального файлу)
- **Карта:** [map.ffmuc.net](https://map.ffmuc.net/)

**Дякуємо** всім, хто надсилає нам свої питання. Ця стаття виросла з ваших питань.

</section>
