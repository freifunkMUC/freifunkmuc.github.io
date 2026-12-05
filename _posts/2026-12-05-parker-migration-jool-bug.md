---
layout: posts
title: "Parker: 1000 Knoten, ein Fehler in Jool und CLAT auf dem Laptop"
date: 2026-12-05 10:00:00 +0100
categories: freifunkmuc firmware
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

**Kurz gesagt:** Seit dem [letzten Beitrag]({% post_url 2026-12-02-parker-einfach-erklaert %}) sind viele weitere Knoten auf **Parker** umgezogen. Stand 5. Dezember 2026, 09:53 Uhr laufen **1000 Knoten** mit Parker, davon **944 online**. Das sind **50,0 %** aller Gluon-Knoten in München. Auf dem Weg haben wir einen **Fehler in Jool** gefunden und behoben. Jool übersetzt auf unseren Gateways IPv4 und IPv6 (NAT64). Dazu kommen weitere Korrekturen, eine Anleitung für **CLAT auf Windows und Linux** und Antworten für andere Communities.

Alle Aufgaben zu Parker verfolgen wir im Tracking-Issue [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011).

Frühere Beiträge: [experimentelle Tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker wird stabiler]({% post_url 2026-11-21-parker-stabiler %}), [nach dem Wochenende]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}), [der Testkreis wächst]({% post_url 2026-11-29-parker-testkreis-waechst %}) und [Parker einfach erklärt]({% post_url 2026-12-02-parker-einfach-erklaert %}).

## Wie viele Knoten sind umgezogen?

![Online-Knoten in Grafana vom 17. November bis 5. Dezember 2026: Parker steigt, Classic fällt](/assets/posts/2026-12-05-parker-vs-classic-nodes.png)

*Online-Knoten pro Stunde, Parker (grün) und Classic (gelb). Quelle: [stats.ffmuc.net](https://stats.ffmuc.net/d/kUoZ2DRWz/network-overview), Stand 5. Dezember 2026, 09:53 Uhr.*

| | Knoten | davon online |
|---|--:|--:|
| Parker | 1000 | 944 |
| Alle Gluon-Knoten ([map.ffmuc.net](https://map.ffmuc.net/)) | 2001 | 1836 |
| Anteil Parker | 50,0 % | 51,4 % |

Stand 5. Dezember 2026, 09:53 Uhr. Wir zählen alle Knoten ohne Gateways. Ein Knoten zählt als Parker, wenn seine Firmware-Version „parker“ enthält. Die Daten kommen aus `meshviewer.json` der beiden Karten.

Umzüge seit dem 2. Dezember:

- **3. Dezember:** 100 einzelne Knoten aus dem Stable-Zweig ([ffmuc-salt-public#1393](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1393)).
- **4. Dezember:** Das Mesh in **Weßling**: 3 Access Points und 1 Offloader ([#1426](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1426), [#1427](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1427)). Am Abend waren alle 4 Knoten auf parker15. 141 Clients waren wieder online.
- **Freising:** Das Mesh in Freising mit 44 Knoten ist umgezogen. In der Domäne Freising laufen jetzt 57 Knoten mit Parker.
- **5. Dezember:** Eine Gruppe von 215 einzelnen Knoten. Sie kamen um 09:30 und 09:35 Uhr in die Canary-Gruppe. Um 09:53 Uhr liefen 16 davon schon mit Parker. Die anderen 199 laden das Update in der nächsten Stunde. In der Tabelle zählen wir alle 215 Knoten schon als Parker. Die Grafik zeigt nur die Knoten, die schon umgezogen sind.

## Wir haben einen Fehler in Jool gefunden

Unsere Gateways übersetzen IPv4 und IPv6 mit [Jool](https://github.com/NICMx/Jool) 4.1.15. Beim Test von VPNs haben wir einen Fehler gefunden.

**Das Problem:**

- Ein IPv4-UDP-Paket darf die Prüfsumme 0 haben. Das heißt: „keine Prüfsumme“.
- In IPv6 ist die UDP-Prüfsumme Pflicht. Jool muss sie darum selbst ausrechnen.
- Wenn das IPv6-Paket größer als 1375 Bytes ist, teilt Jool es in Fragmente. Das macht Jool nur, wenn im IPv4-Paket „nicht fragmentieren“ (DF) aus ist.
- Bei diesen Paketen rechnete Jool die Prüfsumme nur mit der Länge des ersten Fragments. Die Prüfsumme war falsch.
- Der Empfänger verwarf das ganze Paket.

**Die Folge:** Manche VPNs (IPsec mit NAT-Traversal, ESP in UDP) blieben bei großen Paketen hängen. Pakete mit einer echten Prüfsumme und kleine Pakete waren nicht betroffen.

**Die Lösung:**

- Jool rechnet die Prüfsumme jetzt über alle Fragmente.
- Wenn das Ergebnis 0 ist, sendet Jool `0xffff` ([RFC 8200, Abschnitt 8.1](https://www.rfc-editor.org/rfc/rfc8200#section-8.1)).
- Im Test kamen vorher 0 von 3 Paketen mit 1356 bis 3000 Bytes an. Mit der Korrektur kamen 3 von 3 an.

**Der Stand:**

- Wir haben den Fehler an Jool gemeldet ([NICMx/Jool#461](https://github.com/NICMx/Jool/issues/461)) und eine Korrektur geschickt ([NICMx/Jool#462](https://github.com/NICMx/Jool/pull/462)). Der PR wartet auf ein Review der Maintainer.
- Bis dahin laufen unsere Gateways mit einem eigenen Paket `jool-dkms 4.1.15-1+ffmuc1` ([ffmuc-salt-public#1412](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1412)). Seit dem 4. Dezember läuft es auf allen 4 Parker-Gateways.
- Ein ähnliches Thema ist [NICMx/Jool#446](https://github.com/NICMx/Jool/issues/446): UDP-Pakete mit Prüfsumme 0 sollen unverändert weitergehen, zum Beispiel für WLAN-Telefonie (VoWiFi). Auch dieser Weg braucht unsere Korrektur.
- Unsere Notizen zum Fehler: [site-ffm#1070](https://github.com/freifunkMUC/site-ffm/issues/1070).

## Weitere Korrekturen seit dem 2. Dezember

Live auf den Gateways und Servern:

- **DNS64:** Für Namen mit nur einer privaten IPv4-Adresse erzeugt der DNS-Server keine IPv6-Adresse mehr. Das hilft bei VPNs auf Android, die private IPv4-Netze nutzen ([ffmuc-salt-public#1337](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1337)).
- **Monitoring:** Icinga prüft jetzt die Parker-Gateways: Dienste, NAT64, WireGuard-Peers, wgkex, yanic und BGP ([#1413](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1413)).
- **Pakete prüfen:** Das Parker-Setup prüft heruntergeladene Pakete und legt die Version von polld fest ([#1348](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1348)).

Gemergt, kommt mit dem nächsten Firmware-Release:

- **PowerPC-Router (PPC32):** eine neue Version der Korrektur für den eBPF-JIT ([site-ffm#1062](https://github.com/freifunkMUC/site-ffm/pull/1062)).
- **Gluon v2026.1.x:** Parker gibt es jetzt auch für den neuen Gluon-Zweig ([site-ffm#1065](https://github.com/freifunkMUC/site-ffm/pull/1065), [#1064](https://github.com/freifunkMUC/site-ffm/pull/1064)). Das ist noch ein Testzweig.

## CLAT auf Windows und Linux einschalten

Ein Nutzer aus dem Chat hat gefragt: „Wie schalte ich CLAT auf dem Laptop ein?“ Er nutzt CLAT seit 2 Monaten auf Windows und Linux. Auch Spiele laufen gut. Mit CLAT braucht das Gerät keine IPv4-Adresse vom Knoten. Apps, die IPv4 brauchen, funktionieren trotzdem. Parker-Knoten senden dafür das NAT64-Präfix (PREF64, [RFC 8781](https://www.rfc-editor.org/rfc/rfc8781)) und die DHCP-Option 108.

### Windows 11

- Du brauchst Windows 11 25H2 oder 26H2 mit dem Update [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update) (Build 26200.9818 oder 26300.9818) oder neuer.
- Öffne eine Eingabeaufforderung als Administrator und gib ein:

```
netsh interface clat set global permit=enabled pref64fromdns=enabled pref64fromra=enabled
```

- Starte den Rechner neu.
- Prüfen: `netsh interface clat show global`
- Ausschalten: `netsh interface clat set global permit=disabled`, dann neu starten.

**Achtung:** Mit CLAT hat **WSL** zurzeit kein IPv4. Microsoft unterstützt WSL mit CLAT noch nicht. Wenn du das Netz wechselst, schalte das WLAN einmal aus und wieder ein.

Quellen: [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update), [Ankündigung von Microsoft](https://techcommunity.microsoft.com/blog/networkingblog/announcing-windows-clat-public-preview/4506046), [netsh interface](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface).

### Linux mit NetworkManager

- Du brauchst **NetworkManager 1.58** oder neuer. Prüfen: `nmcli --version`
- Schalte CLAT für dein WLAN-Profil ein:

```
nmcli connection modify "<Profilname>" ipv4.clat auto
nmcli connection up "<Profilname>"
```

- Mit `auto` nutzt NetworkManager CLAT nur, wenn es kein natives IPv4 gibt.
- NetworkManager findet das NAT64-Präfix nur über PREF64 in den Router Advertisements. Parker-Knoten senden PREF64.

Quellen: [NetworkManager 1.58](https://networkmanager.dev/blog/networkmanager-1-58/), [Einstellung `ipv4.clat`](https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html).

## Parker für andere Communities

Im [Forum](https://forum.freifunk.net/t/ffmuc-in-neu-ipv6-mostly-netz-powered-by-parker/24718/3) kam die Frage: „Wie können andere Communities Parker nutzen? Geht das ohne NetBox? Für die Präfixe reicht doch eine CSV-Datei.“ Die kurze Antwort: **Ja.** Alle Teile sind offen. NetBox ist nur unsere Wahl.

**Die Teile:**

| Teil | Wo | Stand |
|---|---|---|
| Firmware-Pakete | [freifunkMUC/community-packages](https://github.com/freifunkMUC/community-packages) (`ffbs-mesh-vpn-parker` und andere) | Das Paket kommt von Freifunk Braunschweig. Wir bringen unsere Änderungen zurück nach [freifunk-gluon/community-packages](https://github.com/freifunk-gluon/community-packages): [#208](https://github.com/freifunk-gluon/community-packages/pull/208), [#210](https://github.com/freifunk-gluon/community-packages/pull/210) und [#198](https://github.com/freifunk-gluon/community-packages/pull/198) sind gemergt. [#199](https://github.com/freifunk-gluon/community-packages/pull/199) bis [#203](https://github.com/freifunk-gluon/community-packages/pull/203) (464XLAT, eBPF-CLAT, Multi-Site, respondd) sind noch offen. |
| Site-Konfiguration | [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm) | Wichtig sind `parker.config_server`, `parker.config_pubkey` und `mesh_vpn.parker.mtu`. |
| Gateways | [freifunkMUC/ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | Alle Salt-States sind öffentlich: Jool (NAT64), DNS64, WireGuard, wgkex-Worker, Monitoring. |
| Broker | [freifunkMUC/wgkex](https://github.com/freifunkMUC/wgkex) | Ihr könnt wgkex nutzen oder einen eigenen Broker schreiben. |

**Die Schnittstelle zwischen Knoten und Broker** ist klein:

1. Der Knoten fragt regelmäßig per HTTP: `GET http://<config_server>/config?pubkey=…&nonce=…&v6mtu=…`
   - Pflicht: `pubkey` (WireGuard-Schlüssel des Knotens).
   - Der Knoten sendet auch `nonce` (Zufallswert), `v6mtu` (MTU des Uplinks, sonst 1280), `version` und bei aktivem Bandbreitenlimit `tc_ingress`/`tc_egress`. wgkex nutzt `nonce` und `v6mtu`. wgkex kennt auch die optionalen Felder `domain` und `preferred_site`.
2. Der Broker antwortet mit **einer Zeile JSON**, dann einer Zeile mit der **Ed25519-Signatur** (base64). Der Knoten prüft die Signatur mit `usign` und `parker.config_pubkey`. Er prüft auch `nonce` und die Zeit (`time`, maximal 60 Sekunden Abweichung).
3. Die Felder im JSON:
   - `nonce`, `time`, `id` (Schlüssel des Knotens)
   - `mtu` (für den Tunnel, bei wgkex maximal 1375)
   - `concentrators`: Liste der Gateways mit `endpoint`, `pubkey`, `address4`, `address6`, `id`
   - `range6`, `address6`: das IPv6-/64 für die Clients
   - `xlat_range6`: das /64 für 464XLAT (Ergänzung von FFMUC)
   - `range4`, `address4`: das IPv4-Netz für die Clients
   - `wg_keepalive`, `retry` (Sekunden bis zur nächsten Abfrage)
   - Optional: `captive_portal_url`. Nur bei mehreren Standorten: `primary_site` und `sites`.
4. Der Broker muss die Gateways informieren, damit sie den Knoten als WireGuard-Peer annehmen. wgkex macht das über MQTT.

Die vollständige Beschreibung ist in wgkex: [`Docs/openapi.yaml`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/openapi.yaml) (OpenAPI 3) und [`Docs/parker.md`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/parker.md).

**Ohne NetBox:** In wgkex ist die Präfix-Quelle ein austauschbares Backend (`parker.ipam`). Es gibt zwei Backends: `netbox` und `json`. Das JSON-Backend speichert die Präfixe in einer lokalen Datei. Ein CSV-Backend, eine statische Liste oder ein anderes IPAM ist ein neues Backend mit 5 Methoden. **PRs für weitere Backends nehmen wir gerne an.**

**Achtung bei mehreren Standorten:** Eine lokale Datei pro Broker reicht für einen Standort. Bei mehreren Standorten mit eigenen Brokern müssen alle Broker dieselben Zuweisungen sehen. Ob das mit einer kopierten CSV- oder JSON-Datei gut geht, haben wir nicht getestet. Wir nutzen dafür NetBox mit einem Cache in jedem Broker.

## Parker in Zahlen

Wir zählen gemergte PRs mit „parker“ im Titel, im Text oder im Namen des Branches, ohne Renovate und Dependabot. Issues zählen wir mit „parker“ im Titel oder Text. Repositories: [site-ffm](https://github.com/freifunkMUC/site-ffm), [community-packages](https://github.com/freifunkMUC/community-packages), [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public), [wgkex](https://github.com/freifunkMUC/wgkex) und [polld](https://github.com/freifunkMUC/polld). Diese Regel ist breiter als im Beitrag vom 29. November. Die Zahlen sind darum nicht direkt vergleichbar. Stand 5. Dezember 2026, 09:53 Uhr.

**Seit dem letzten Beitrag (2. Dezember):**

| Repository | PRs | Zeilen neu | Zeilen gelöscht |
|---|--:|--:|--:|
| site-ffm | 3 | +1.616 | −1.917 |
| ffmuc-salt-public | 9 | +1.459 | −24 |
| community-packages, wgkex, polld | 0 | 0 | 0 |
| **Summe** | **12** | **+3.075** | **−1.941** |

- 2 Issues neu, 1 Issue geschlossen.
- Bei Jool: 1 Issue und 1 PR von uns.
- Keine neue Firmware-Version. parker15 vom 1. Dezember ist aktuell.

**Seit dem Start von Parker (17. November):**

| Repository | PRs | Zeilen neu | Zeilen gelöscht | Issues neu | Issues geschlossen |
|---|--:|--:|--:|--:|--:|
| site-ffm | 27 | +3.225 | −6.829 | 13 | 8 |
| community-packages | 36 | +11.377 | −982 | 4 | 4 |
| ffmuc-salt-public | 68 | +13.806 | −6.343 | 3 | 3 |
| wgkex | 17 | +15.098 | −820 | 0 | 0 |
| polld | 1 | +8 | 0 | 0 | 0 |
| **Summe** | **149** | **+43.514** | **−14.974** | **20** | **15** |

- **15 Releases:** parker1 bis parker15. Dazu 4 Testversionen auf Gluon v2026.1.x (parker-next1 bis parker-next4).

## Fragen und Fehler

- **Tracking-Issue:** [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011)
- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Fehler melden:** als Issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Karte der Parker-Knoten:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)
- **Alter Router?** Prüfe auf [bitte-router-erneuern.ffmuc.net](https://bitte-router-erneuern.ffmuc.net/), ob er noch Updates bekommt.

## Danke

**Danke an alle Knotenbetreiber**, die umgezogen sind und Fehler gemeldet haben. Danke an alle, die im Chat ihre Erfahrungen teilen. Ohne eure Berichte hätten wir den Fehler in Jool nicht so schnell gefunden.

</section>

<section data-lang="en" class="language-content" markdown="1">

## Parker: 1000 nodes, a bug in Jool, and CLAT on your laptop

**In short:** Since the [last post]({% post_url 2026-12-02-parker-einfach-erklaert %}), many more nodes moved to **Parker**. At 5 December 2026, 09:53 CET, **1000 nodes** run Parker. **944** of them are online. This is **50.0 %** of all Gluon nodes in Munich. On the way, we found and fixed a **bug in Jool**. Jool translates between IPv4 and IPv6 on our gateways (NAT64). We also fixed other problems. We show how to turn on **CLAT on Windows and Linux**. And we answer questions from other communities.

We track all Parker tasks in the tracking issue [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011).

Earlier posts: [experimental tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker gets more stable]({% post_url 2026-11-21-parker-stabiler %}), [after the weekend]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}), [the test group grows]({% post_url 2026-11-29-parker-testkreis-waechst %}) and [Parker explained]({% post_url 2026-12-02-parker-einfach-erklaert %}).

## How many nodes moved?

![Online nodes in Grafana from 17 November to 5 December 2026: Parker goes up, Classic goes down](/assets/posts/2026-12-05-parker-vs-classic-nodes.png)

*Online nodes per hour, Parker (green) and Classic (yellow). Source: [stats.ffmuc.net](https://stats.ffmuc.net/d/kUoZ2DRWz/network-overview), at 5 December 2026, 09:53 CET.*

| | Nodes | Online |
|---|--:|--:|
| Parker | 1000 | 944 |
| All Gluon nodes ([map.ffmuc.net](https://map.ffmuc.net/)) | 2001 | 1836 |
| Parker share | 50.0 % | 51.4 % |

At 5 December 2026, 09:53 CET. We count all nodes except gateways. A node is a Parker node if its firmware version contains "parker". The data comes from `meshviewer.json` of the two maps.

Moves since 2 December:

- **3 December:** 100 single nodes from the stable branch ([ffmuc-salt-public#1393](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1393)).
- **4 December:** The mesh in **Weßling**: 3 access points and 1 offloader ([#1426](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1426), [#1427](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1427)). In the evening, all 4 nodes ran parker15. 141 clients were online again.
- **Freising:** The mesh in Freising with 44 nodes moved. The Freising domain now has 57 Parker nodes.
- **5 December:** A group of 215 single nodes. They went into the canary group at 09:30 and 09:35. At 09:53, 16 of them already ran Parker. The other 199 get the update in the next hour. In the table, we count all 215 nodes as Parker already. The graph shows only the nodes that already moved.

## We found a bug in Jool

Our gateways translate IPv4 and IPv6 with [Jool](https://github.com/NICMx/Jool) 4.1.15. We found a bug when we tested VPNs.

**The problem:**

- An IPv4 UDP packet can have the checksum 0. This means "no checksum".
- In IPv6, the UDP checksum is mandatory. So Jool must calculate it.
- If the IPv6 packet is larger than 1375 bytes, Jool splits it into fragments. Jool does this only if "don't fragment" (DF) is off in the IPv4 packet.
- For these packets, Jool used only the length of the first fragment for the checksum. The checksum was wrong.
- The receiver dropped the full packet.

**The effect:** Some VPNs (IPsec with NAT traversal, ESP in UDP) stopped on large packets. Packets with a real checksum and small packets were not affected.

**The fix:**

- Jool now calculates the checksum over all fragments.
- If the result is 0, Jool sends `0xffff` ([RFC 8200, section 8.1](https://www.rfc-editor.org/rfc/rfc8200#section-8.1)).
- In the test, 0 of 3 packets with 1356 to 3000 bytes arrived before the fix. With the fix, 3 of 3 arrived.

**The status:**

- We reported the bug to Jool ([NICMx/Jool#461](https://github.com/NICMx/Jool/issues/461)) and sent a fix ([NICMx/Jool#462](https://github.com/NICMx/Jool/pull/462)). The PR waits for a review by the maintainers.
- Until then, our gateways use our own package `jool-dkms 4.1.15-1+ffmuc1` ([ffmuc-salt-public#1412](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1412)). Since 4 December, it runs on all 4 Parker gateways.
- A related topic is [NICMx/Jool#446](https://github.com/NICMx/Jool/issues/446): UDP packets with checksum 0 must pass without change, for example for Wi-Fi calling (VoWiFi). This path also needs our fix.
- Our notes on the bug: [site-ffm#1070](https://github.com/freifunkMUC/site-ffm/issues/1070).

## Other fixes since 2 December

Live on the gateways and servers:

- **DNS64:** For names with only a private IPv4 address, the DNS server does not make an IPv6 address anymore. This helps VPNs on Android that use private IPv4 networks ([ffmuc-salt-public#1337](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1337)).
- **Monitoring:** Icinga now checks the Parker gateways: services, NAT64, WireGuard peers, wgkex, yanic and BGP ([#1413](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1413)).
- **Package checks:** The Parker setup checks downloaded packages and pins the polld version ([#1348](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1348)).

Merged, comes with the next firmware release:

- **PowerPC routers (PPC32):** a new version of the eBPF JIT fix ([site-ffm#1062](https://github.com/freifunkMUC/site-ffm/pull/1062)).
- **Gluon v2026.1.x:** Parker is now also on the new Gluon branch ([site-ffm#1065](https://github.com/freifunkMUC/site-ffm/pull/1065), [#1064](https://github.com/freifunkMUC/site-ffm/pull/1064)). This is still a test branch.

## Turn on CLAT on Windows and Linux

A user in the chat asked: "How do I turn on CLAT on my laptop?" He uses CLAT on Windows and Linux for 2 months. Games also work well. With CLAT, the device does not need an IPv4 address from the node. Apps that need IPv4 still work. For this, Parker nodes send the NAT64 prefix (PREF64, [RFC 8781](https://www.rfc-editor.org/rfc/rfc8781)) and DHCP option 108.

### Windows 11

- You need Windows 11 25H2 or 26H2 with update [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update) (build 26200.9818 or 26300.9818) or newer.
- Open a command prompt as administrator and type:

```
netsh interface clat set global permit=enabled pref64fromdns=enabled pref64fromra=enabled
```

- Restart the computer.
- Check: `netsh interface clat show global`
- Turn off: `netsh interface clat set global permit=disabled`, then restart.

**Caution:** With CLAT, **WSL** has no IPv4 at the moment. Microsoft does not support WSL with CLAT yet. If you change the network, turn Wi-Fi off and on again.

Sources: [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update), [Microsoft announcement](https://techcommunity.microsoft.com/blog/networkingblog/announcing-windows-clat-public-preview/4506046), [netsh interface](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface).

### Linux with NetworkManager

- You need **NetworkManager 1.58** or newer. Check: `nmcli --version`
- Turn on CLAT for your Wi-Fi profile:

```
nmcli connection modify "<profile name>" ipv4.clat auto
nmcli connection up "<profile name>"
```

- With `auto`, NetworkManager uses CLAT only if there is no native IPv4.
- NetworkManager finds the NAT64 prefix only from PREF64 in router advertisements. Parker nodes send PREF64.

Sources: [NetworkManager 1.58](https://networkmanager.dev/blog/networkmanager-1-58/), [setting `ipv4.clat`](https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html).

## Parker for other communities

In the [forum](https://forum.freifunk.net/t/ffmuc-in-neu-ipv6-mostly-netz-powered-by-parker/24718/3), someone asked: "How can other communities use Parker? Does it work without NetBox? A CSV file is enough for the prefixes." The short answer: **Yes.** All parts are open. NetBox is only our choice.

**The parts:**

| Part | Where | Status |
|---|---|---|
| Firmware packages | [freifunkMUC/community-packages](https://github.com/freifunkMUC/community-packages) (`ffbs-mesh-vpn-parker` and others) | The package comes from Freifunk Braunschweig. We send our changes back to [freifunk-gluon/community-packages](https://github.com/freifunk-gluon/community-packages): [#208](https://github.com/freifunk-gluon/community-packages/pull/208), [#210](https://github.com/freifunk-gluon/community-packages/pull/210) and [#198](https://github.com/freifunk-gluon/community-packages/pull/198) are merged. [#199](https://github.com/freifunk-gluon/community-packages/pull/199) to [#203](https://github.com/freifunk-gluon/community-packages/pull/203) (464XLAT, eBPF CLAT, multi-site, respondd) are still open. |
| Site configuration | [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm) | Important: `parker.config_server`, `parker.config_pubkey` and `mesh_vpn.parker.mtu`. |
| Gateways | [freifunkMUC/ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | All Salt states are public: Jool (NAT64), DNS64, WireGuard, wgkex worker, monitoring. |
| Broker | [freifunkMUC/wgkex](https://github.com/freifunkMUC/wgkex) | You can use wgkex or write your own broker. |

**The interface between node and broker** is small:

1. The node asks at regular intervals over HTTP: `GET http://<config_server>/config?pubkey=…&nonce=…&v6mtu=…`
   - Required: `pubkey` (WireGuard key of the node).
   - The node also sends `nonce` (random value), `v6mtu` (uplink MTU, else 1280), `version` and, with an active bandwidth limit, `tc_ingress`/`tc_egress`. wgkex uses `nonce` and `v6mtu`. wgkex also knows the optional fields `domain` and `preferred_site`.
2. The broker replies with **one line of JSON**, then one line with the **Ed25519 signature** (base64). The node checks the signature with `usign` and `parker.config_pubkey`. It also checks `nonce` and the time (`time`, maximum 60 seconds difference).
3. The JSON fields:
   - `nonce`, `time`, `id` (key of the node)
   - `mtu` (for the tunnel, maximum 1375 with wgkex)
   - `concentrators`: list of gateways with `endpoint`, `pubkey`, `address4`, `address6`, `id`
   - `range6`, `address6`: the IPv6 /64 for the clients
   - `xlat_range6`: the /64 for 464XLAT (FFMUC addition)
   - `range4`, `address4`: the IPv4 network for the clients
   - `wg_keepalive`, `retry` (seconds until the next request)
   - Optional: `captive_portal_url`. Only with more than one site: `primary_site` and `sites`.
4. The broker must tell the gateways to accept the node as a WireGuard peer. wgkex does this over MQTT.

The full description is in wgkex: [`Docs/openapi.yaml`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/openapi.yaml) (OpenAPI 3) and [`Docs/parker.md`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/parker.md).

**Without NetBox:** In wgkex, the prefix source is a replaceable backend (`parker.ipam`). There are two backends: `netbox` and `json`. The JSON backend keeps the prefixes in a local file. A CSV backend, a static list or another IPAM is a new backend with 5 methods. **We are happy to accept PRs for more backends.**

**Caution with more than one site:** One local file per broker is enough for one site. With more than one site and their own brokers, all brokers must see the same assignments. We did not test if a copied CSV or JSON file works well for this. We use NetBox with a cache in each broker.

## Parker in numbers

We count merged PRs with "parker" in the title, the text or the branch name. We do not count Renovate and Dependabot. We count issues with "parker" in the title or text. Repositories: [site-ffm](https://github.com/freifunkMUC/site-ffm), [community-packages](https://github.com/freifunkMUC/community-packages), [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public), [wgkex](https://github.com/freifunkMUC/wgkex) and [polld](https://github.com/freifunkMUC/polld). This rule is wider than in the post from 29 November. So the numbers are not directly comparable. At 5 December 2026, 09:53 CET.

**Since the last post (2 December):**

| Repository | PRs | Lines added | Lines deleted |
|---|--:|--:|--:|
| site-ffm | 3 | +1,616 | −1,917 |
| ffmuc-salt-public | 9 | +1,459 | −24 |
| community-packages, wgkex, polld | 0 | 0 | 0 |
| **Total** | **12** | **+3,075** | **−1,941** |

- 2 issues opened, 1 issue closed.
- At Jool: 1 issue and 1 PR from us.
- No new firmware version. parker15 from 1 December is current.

**Since the start of Parker (17 November):**

| Repository | PRs | Lines added | Lines deleted | Issues opened | Issues closed |
|---|--:|--:|--:|--:|--:|
| site-ffm | 27 | +3,225 | −6,829 | 13 | 8 |
| community-packages | 36 | +11,377 | −982 | 4 | 4 |
| ffmuc-salt-public | 68 | +13,806 | −6,343 | 3 | 3 |
| wgkex | 17 | +15,098 | −820 | 0 | 0 |
| polld | 1 | +8 | 0 | 0 | 0 |
| **Total** | **149** | **+43,514** | **−14,974** | **20** | **15** |

- **15 releases:** parker1 to parker15. Also 4 test versions on Gluon v2026.1.x (parker-next1 to parker-next4).

## Questions and bugs

- **Tracking issue:** [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011)
- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Report bugs:** as an issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Map of Parker nodes:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)
- **Old router?** Check on [bitte-router-erneuern.ffmuc.net](https://bitte-router-erneuern.ffmuc.net/) if it still gets updates.

## Thank you

**Thank you to all node operators** who moved and reported bugs. Thank you to everyone who shares experiences in the chat. Without your reports, we would not have found the Jool bug so fast.

</section>

<section data-lang="fr" class="language-content" markdown="1">

## Parker : 1000 nœuds, un bug dans Jool et CLAT sur votre ordinateur portable

**En bref :** Depuis le [dernier article]({% post_url 2026-12-02-parker-einfach-erklaert %}), beaucoup d'autres nœuds sont passés à **Parker**. Le 5 décembre 2026, 09:53 CET, **1000 nœuds** fonctionnent avec Parker. **944** d'entre eux sont en ligne. Cela fait **50,0 %** de tous les nœuds Gluon à Munich. En chemin, nous avons trouvé et corrigé un **bug dans Jool**. Jool traduit entre IPv4 et IPv6 sur nos passerelles (NAT64). Nous avons aussi corrigé d'autres problèmes. Nous montrons comment activer **CLAT sous Windows et Linux**. Et nous répondons aux questions d'autres communautés.

Nous suivons toutes les tâches Parker dans le ticket de suivi [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011).

Articles précédents : [tests expérimentaux]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker devient plus stable]({% post_url 2026-11-21-parker-stabiler %}), [après le week-end]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}), [le groupe de test s'agrandit]({% post_url 2026-11-29-parker-testkreis-waechst %}) et [Parker expliqué]({% post_url 2026-12-02-parker-einfach-erklaert %}).

## Combien de nœuds sont passés à Parker ?

![Nœuds en ligne dans Grafana du 17 novembre au 5 décembre 2026 : Parker monte, Classic descend](/assets/posts/2026-12-05-parker-vs-classic-nodes.png)

*Nœuds en ligne par heure, Parker (vert) et Classic (jaune). Source : [stats.ffmuc.net](https://stats.ffmuc.net/d/kUoZ2DRWz/network-overview), le 5 décembre 2026, 09:53 CET.*

| | Nœuds | En ligne |
|---|--:|--:|
| Parker | 1000 | 944 |
| Tous les nœuds Gluon ([map.ffmuc.net](https://map.ffmuc.net/)) | 2001 | 1836 |
| Part de Parker | 50,0 % | 51,4 % |

Le 5 décembre 2026, 09:53 CET. Nous comptons tous les nœuds sauf les passerelles. Un nœud est un nœud Parker si sa version de firmware contient « parker ». Les données viennent du fichier `meshviewer.json` des deux cartes.

Passages depuis le 2 décembre :

- **3 décembre :** 100 nœuds isolés de la branche stable ([ffmuc-salt-public#1393](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1393)).
- **4 décembre :** Le maillage de **Weßling** : 3 points d'accès et 1 offloader ([#1426](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1426), [#1427](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1427)). Le soir, les 4 nœuds fonctionnaient avec parker15. 141 clients étaient de nouveau en ligne.
- **Freising :** Le maillage de Freising avec 44 nœuds est passé à Parker. Le domaine Freising a maintenant 57 nœuds Parker.
- **5 décembre :** Un groupe de 215 nœuds isolés. Ils sont entrés dans le groupe canary à 09:30 et à 09:35. À 09:53, 16 d'entre eux fonctionnaient déjà avec Parker. Les 199 autres reçoivent la mise à jour dans l'heure qui suit. Dans le tableau, nous comptons déjà les 215 nœuds comme nœuds Parker. Le graphique montre seulement les nœuds déjà passés.

## Nous avons trouvé un bug dans Jool

Nos passerelles traduisent IPv4 et IPv6 avec [Jool](https://github.com/NICMx/Jool) 4.1.15. Nous avons trouvé un bug pendant des tests de VPN.

**Le problème :**

- Un paquet UDP IPv4 peut avoir la somme de contrôle 0. Cela signifie « pas de somme de contrôle ».
- En IPv6, la somme de contrôle UDP est obligatoire. Jool doit donc la calculer.
- Si le paquet IPv6 fait plus de 1375 octets, Jool le découpe en fragments. Jool fait cela seulement si « don't fragment » (DF) est désactivé dans le paquet IPv4.
- Pour ces paquets, Jool utilisait seulement la longueur du premier fragment pour la somme de contrôle. La somme de contrôle était fausse.
- Le destinataire rejetait le paquet entier.

**L'effet :** Certains VPN (IPsec avec traversée de NAT, ESP dans UDP) s'arrêtaient sur les grands paquets. Les paquets avec une vraie somme de contrôle et les petits paquets n'étaient pas concernés.

**La correction :**

- Jool calcule maintenant la somme de contrôle sur tous les fragments.
- Si le résultat est 0, Jool envoie `0xffff` ([RFC 8200, section 8.1](https://www.rfc-editor.org/rfc/rfc8200#section-8.1)).
- Dans le test, 0 paquet sur 3 de 1356 à 3000 octets arrivait avant la correction. Avec la correction, 3 sur 3 arrivaient.

**L'état :**

- Nous avons signalé le bug à Jool ([NICMx/Jool#461](https://github.com/NICMx/Jool/issues/461)) et envoyé une correction ([NICMx/Jool#462](https://github.com/NICMx/Jool/pull/462)). La PR attend une revue des mainteneurs.
- En attendant, nos passerelles utilisent notre propre paquet `jool-dkms 4.1.15-1+ffmuc1` ([ffmuc-salt-public#1412](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1412)). Depuis le 4 décembre, il fonctionne sur les 4 passerelles Parker.
- Un sujet lié est [NICMx/Jool#446](https://github.com/NICMx/Jool/issues/446) : les paquets UDP avec la somme de contrôle 0 doivent passer sans modification, par exemple pour les appels Wi-Fi (VoWiFi). Ce chemin a aussi besoin de notre correction.
- Nos notes sur le bug : [site-ffm#1070](https://github.com/freifunkMUC/site-ffm/issues/1070).

## Autres corrections depuis le 2 décembre

En production sur les passerelles et les serveurs :

- **DNS64 :** Pour les noms avec seulement une adresse IPv4 privée, le serveur DNS ne crée plus d'adresse IPv6. Cela aide les VPN sous Android qui utilisent des réseaux IPv4 privés ([ffmuc-salt-public#1337](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1337)).
- **Supervision :** Icinga vérifie maintenant les passerelles Parker : services, NAT64, pairs WireGuard, wgkex, yanic et BGP ([#1413](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1413)).
- **Vérification des paquets :** La configuration Parker vérifie les paquets téléchargés et fixe la version de polld ([#1348](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1348)).

Fusionné, arrive avec la prochaine version du firmware :

- **Routeurs PowerPC (PPC32) :** une nouvelle version de la correction du JIT eBPF ([site-ffm#1062](https://github.com/freifunkMUC/site-ffm/pull/1062)).
- **Gluon v2026.1.x :** Parker est maintenant aussi sur la nouvelle branche Gluon ([site-ffm#1065](https://github.com/freifunkMUC/site-ffm/pull/1065), [#1064](https://github.com/freifunkMUC/site-ffm/pull/1064)). C'est encore une branche de test.

## Activer CLAT sous Windows et Linux

Un utilisateur a demandé dans le chat : « Comment activer CLAT sur mon ordinateur portable ? » Il utilise CLAT sous Windows et Linux depuis 2 mois. Les jeux fonctionnent aussi bien. Avec CLAT, l'appareil n'a pas besoin d'une adresse IPv4 du nœud. Les applications qui ont besoin d'IPv4 fonctionnent quand même. Pour cela, les nœuds Parker envoient le préfixe NAT64 (PREF64, [RFC 8781](https://www.rfc-editor.org/rfc/rfc8781)) et l'option DHCP 108.

### Windows 11

- Vous avez besoin de Windows 11 25H2 ou 26H2 avec la mise à jour [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update) (build 26200.9818 ou 26300.9818) ou plus récente.
- Ouvrez une invite de commandes en tant qu'administrateur et tapez :

```
netsh interface clat set global permit=enabled pref64fromdns=enabled pref64fromra=enabled
```

- Redémarrez l'ordinateur.
- Vérification : `netsh interface clat show global`
- Désactivation : `netsh interface clat set global permit=disabled`, puis redémarrez.

**Attention :** Avec CLAT, **WSL** n'a pas d'IPv4 pour le moment. Microsoft ne prend pas encore en charge WSL avec CLAT. Si vous changez de réseau, désactivez puis réactivez le Wi-Fi.

Sources : [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update), [annonce de Microsoft](https://techcommunity.microsoft.com/blog/networkingblog/announcing-windows-clat-public-preview/4506046), [netsh interface](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface).

### Linux avec NetworkManager

- Vous avez besoin de **NetworkManager 1.58** ou plus récent. Vérification : `nmcli --version`
- Activez CLAT pour votre profil Wi-Fi :

```
nmcli connection modify "<nom du profil>" ipv4.clat auto
nmcli connection up "<nom du profil>"
```

- Avec `auto`, NetworkManager utilise CLAT seulement s'il n'y a pas d'IPv4 native.
- NetworkManager trouve le préfixe NAT64 seulement via PREF64 dans les annonces de routeur. Les nœuds Parker envoient PREF64.

Sources : [NetworkManager 1.58](https://networkmanager.dev/blog/networkmanager-1-58/), [paramètre `ipv4.clat`](https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html).

## Parker pour d'autres communautés

Dans le [forum](https://forum.freifunk.net/t/ffmuc-in-neu-ipv6-mostly-netz-powered-by-parker/24718/3), quelqu'un a demandé : « Comment d'autres communautés peuvent-elles utiliser Parker ? Est-ce que cela fonctionne sans NetBox ? Un fichier CSV suffit pour les préfixes. » La réponse courte : **Oui.** Toutes les parties sont ouvertes. NetBox est seulement notre choix.

**Les parties :**

| Partie | Où | État |
|---|---|---|
| Paquets du firmware | [freifunkMUC/community-packages](https://github.com/freifunkMUC/community-packages) (`ffbs-mesh-vpn-parker` et autres) | Le paquet vient de Freifunk Braunschweig. Nous renvoyons nos modifications à [freifunk-gluon/community-packages](https://github.com/freifunk-gluon/community-packages) : [#208](https://github.com/freifunk-gluon/community-packages/pull/208), [#210](https://github.com/freifunk-gluon/community-packages/pull/210) et [#198](https://github.com/freifunk-gluon/community-packages/pull/198) sont fusionnées. [#199](https://github.com/freifunk-gluon/community-packages/pull/199) à [#203](https://github.com/freifunk-gluon/community-packages/pull/203) (464XLAT, eBPF CLAT, multi-site, respondd) sont encore ouvertes. |
| Configuration du site | [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm) | Important : `parker.config_server`, `parker.config_pubkey` et `mesh_vpn.parker.mtu`. |
| Passerelles | [freifunkMUC/ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | Tous les états Salt sont publics : Jool (NAT64), DNS64, WireGuard, worker wgkex, supervision. |
| Broker | [freifunkMUC/wgkex](https://github.com/freifunkMUC/wgkex) | Vous pouvez utiliser wgkex ou écrire votre propre broker. |

**L'interface entre le nœud et le broker** est petite :

1. Le nœud interroge à intervalles réguliers via HTTP : `GET http://<config_server>/config?pubkey=…&nonce=…&v6mtu=…`
   - Obligatoire : `pubkey` (clé WireGuard du nœud).
   - Le nœud envoie aussi `nonce` (valeur aléatoire), `v6mtu` (MTU de la liaison montante, sinon 1280), `version` et, avec une limite de bande passante active, `tc_ingress`/`tc_egress`. wgkex utilise `nonce` et `v6mtu`. wgkex connaît aussi les champs optionnels `domain` et `preferred_site`.
2. Le broker répond avec **une ligne de JSON**, puis une ligne avec la **signature Ed25519** (base64). Le nœud vérifie la signature avec `usign` et `parker.config_pubkey`. Il vérifie aussi `nonce` et l'heure (`time`, différence maximale de 60 secondes).
3. Les champs JSON :
   - `nonce`, `time`, `id` (clé du nœud)
   - `mtu` (pour le tunnel, maximum 1375 avec wgkex)
   - `concentrators` : liste des passerelles avec `endpoint`, `pubkey`, `address4`, `address6`, `id`
   - `range6`, `address6` : le /64 IPv6 pour les clients
   - `xlat_range6` : le /64 pour 464XLAT (ajout FFMUC)
   - `range4`, `address4` : le réseau IPv4 pour les clients
   - `wg_keepalive`, `retry` (secondes jusqu'à la prochaine requête)
   - Optionnel : `captive_portal_url`. Seulement avec plusieurs sites : `primary_site` et `sites`.
4. Le broker doit dire aux passerelles d'accepter le nœud comme pair WireGuard. wgkex fait cela via MQTT.

La description complète se trouve dans wgkex : [`Docs/openapi.yaml`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/openapi.yaml) (OpenAPI 3) et [`Docs/parker.md`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/parker.md).

**Sans NetBox :** Dans wgkex, la source des préfixes est un backend remplaçable (`parker.ipam`). Il existe deux backends : `netbox` et `json`. Le backend JSON garde les préfixes dans un fichier local. Un backend CSV, une liste statique ou un autre IPAM est un nouveau backend avec 5 méthodes. **Nous acceptons avec plaisir des PR pour d'autres backends.**

**Attention avec plusieurs sites :** Un fichier local par broker suffit pour un site. Avec plusieurs sites et leurs propres brokers, tous les brokers doivent voir les mêmes attributions. Nous n'avons pas testé si un fichier CSV ou JSON copié fonctionne bien pour cela. Nous utilisons NetBox avec un cache dans chaque broker.

## Parker en chiffres

Nous comptons les PR fusionnées avec « parker » dans le titre, le texte ou le nom de branche. Nous ne comptons pas Renovate et Dependabot. Nous comptons les tickets avec « parker » dans le titre ou le texte. Dépôts : [site-ffm](https://github.com/freifunkMUC/site-ffm), [community-packages](https://github.com/freifunkMUC/community-packages), [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public), [wgkex](https://github.com/freifunkMUC/wgkex) et [polld](https://github.com/freifunkMUC/polld). Cette règle est plus large que dans l'article du 29 novembre. Les chiffres ne sont donc pas directement comparables. Le 5 décembre 2026, 09:53 CET.

**Depuis le dernier article (2 décembre) :**

| Dépôt | PR | Lignes ajoutées | Lignes supprimées |
|---|--:|--:|--:|
| site-ffm | 3 | +1 616 | −1 917 |
| ffmuc-salt-public | 9 | +1 459 | −24 |
| community-packages, wgkex, polld | 0 | 0 | 0 |
| **Total** | **12** | **+3 075** | **−1 941** |

- 2 tickets ouverts, 1 ticket fermé.
- Chez Jool : 1 ticket et 1 PR de notre part.
- Pas de nouvelle version du firmware. parker15 du 1er décembre est la version actuelle.

**Depuis le début de Parker (17 novembre) :**

| Dépôt | PR | Lignes ajoutées | Lignes supprimées | Tickets ouverts | Tickets fermés |
|---|--:|--:|--:|--:|--:|
| site-ffm | 27 | +3 225 | −6 829 | 13 | 8 |
| community-packages | 36 | +11 377 | −982 | 4 | 4 |
| ffmuc-salt-public | 68 | +13 806 | −6 343 | 3 | 3 |
| wgkex | 17 | +15 098 | −820 | 0 | 0 |
| polld | 1 | +8 | 0 | 0 | 0 |
| **Total** | **149** | **+43 514** | **−14 974** | **20** | **15** |

- **15 versions :** parker1 à parker15. En plus, 4 versions de test sur Gluon v2026.1.x (parker-next1 à parker-next4).

## Questions et bugs

- **Ticket de suivi :** [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011)
- **Chat :** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Signaler des bugs :** sous forme de ticket dans [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Carte des nœuds Parker :** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)
- **Ancien routeur ?** Vérifiez sur [bitte-router-erneuern.ffmuc.net](https://bitte-router-erneuern.ffmuc.net/) s'il reçoit encore des mises à jour.

## Merci

**Merci à tous les opérateurs de nœuds** qui sont passés à Parker et ont signalé des bugs. Merci à toutes les personnes qui partagent leurs expériences dans le chat. Sans vos signalements, nous n'aurions pas trouvé le bug de Jool aussi vite.

</section>

<section data-lang="es" class="language-content" markdown="1">

## Parker: 1000 nodos, un error en Jool y CLAT en tu portátil

**En resumen:** Desde la [última entrada]({% post_url 2026-12-02-parker-einfach-erklaert %}), muchos más nodos se pasaron a **Parker**. El 5 de diciembre de 2026, 09:53 CET, **1000 nodos** funcionan con Parker. **944** de ellos están en línea. Esto es el **50,0 %** de todos los nodos Gluon de Múnich. Por el camino, encontramos y corregimos un **error en Jool**. Jool traduce entre IPv4 e IPv6 en nuestras pasarelas (NAT64). También corregimos otros problemas. Mostramos cómo activar **CLAT en Windows y Linux**. Y respondemos preguntas de otras comunidades.

Seguimos todas las tareas de Parker en la incidencia de seguimiento [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011).

Entradas anteriores: [pruebas experimentales]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker es más estable]({% post_url 2026-11-21-parker-stabiler %}), [después del fin de semana]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}), [el grupo de prueba crece]({% post_url 2026-11-29-parker-testkreis-waechst %}) y [Parker explicado]({% post_url 2026-12-02-parker-einfach-erklaert %}).

## ¿Cuántos nodos se pasaron?

![Nodos en línea en Grafana del 17 de noviembre al 5 de diciembre de 2026: Parker sube, Classic baja](/assets/posts/2026-12-05-parker-vs-classic-nodes.png)

*Nodos en línea por hora, Parker (verde) y Classic (amarillo). Fuente: [stats.ffmuc.net](https://stats.ffmuc.net/d/kUoZ2DRWz/network-overview), a 5 de diciembre de 2026, 09:53 CET.*

| | Nodos | En línea |
|---|--:|--:|
| Parker | 1000 | 944 |
| Todos los nodos Gluon ([map.ffmuc.net](https://map.ffmuc.net/)) | 2001 | 1836 |
| Proporción de Parker | 50,0 % | 51,4 % |

A 5 de diciembre de 2026, 09:53 CET. Contamos todos los nodos excepto las pasarelas. Un nodo es un nodo Parker si su versión de firmware contiene «parker». Los datos vienen de `meshviewer.json` de los dos mapas.

Cambios desde el 2 de diciembre:

- **3 de diciembre:** 100 nodos individuales de la rama stable ([ffmuc-salt-public#1393](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1393)).
- **4 de diciembre:** La malla de **Weßling**: 3 puntos de acceso y 1 offloader ([#1426](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1426), [#1427](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1427)). Por la tarde, los 4 nodos funcionaban con parker15. 141 clientes estaban otra vez en línea.
- **Freising:** La malla de Freising con 44 nodos se pasó a Parker. El dominio Freising tiene ahora 57 nodos Parker.
- **5 de diciembre:** Un grupo de 215 nodos individuales. Entraron en el grupo canary a las 09:30 y a las 09:35. A las 09:53, 16 de ellos ya funcionaban con Parker. Los otros 199 reciben la actualización en la próxima hora. En la tabla, ya contamos los 215 nodos como Parker. El gráfico muestra solo los nodos que ya se pasaron.

## Encontramos un error en Jool

Nuestras pasarelas traducen IPv4 e IPv6 con [Jool](https://github.com/NICMx/Jool) 4.1.15. Encontramos un error al probar VPN.

**El problema:**

- Un paquete UDP IPv4 puede tener la suma de comprobación 0. Esto significa «sin suma de comprobación».
- En IPv6, la suma de comprobación UDP es obligatoria. Por eso Jool debe calcularla.
- Si el paquete IPv6 tiene más de 1375 bytes, Jool lo divide en fragmentos. Jool hace esto solo si «don't fragment» (DF) está desactivado en el paquete IPv4.
- Para estos paquetes, Jool usaba solo la longitud del primer fragmento para la suma de comprobación. La suma de comprobación era incorrecta.
- El receptor descartaba el paquete completo.

**El efecto:** Algunas VPN (IPsec con NAT traversal, ESP en UDP) se detenían con paquetes grandes. Los paquetes con una suma de comprobación real y los paquetes pequeños no se veían afectados.

**La corrección:**

- Jool calcula ahora la suma de comprobación sobre todos los fragmentos.
- Si el resultado es 0, Jool envía `0xffff` ([RFC 8200, sección 8.1](https://www.rfc-editor.org/rfc/rfc8200#section-8.1)).
- En la prueba, antes de la corrección llegaron 0 de 3 paquetes de 1356 a 3000 bytes. Con la corrección, llegaron 3 de 3.

**El estado:**

- Informamos del error a Jool ([NICMx/Jool#461](https://github.com/NICMx/Jool/issues/461)) y enviamos una corrección ([NICMx/Jool#462](https://github.com/NICMx/Jool/pull/462)). La PR espera una revisión de los mantenedores.
- Hasta entonces, nuestras pasarelas usan nuestro propio paquete `jool-dkms 4.1.15-1+ffmuc1` ([ffmuc-salt-public#1412](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1412)). Desde el 4 de diciembre, funciona en las 4 pasarelas Parker.
- Un tema relacionado es [NICMx/Jool#446](https://github.com/NICMx/Jool/issues/446): los paquetes UDP con suma de comprobación 0 deben pasar sin cambios, por ejemplo para las llamadas por Wi-Fi (VoWiFi). Esta ruta también necesita nuestra corrección.
- Nuestras notas sobre el error: [site-ffm#1070](https://github.com/freifunkMUC/site-ffm/issues/1070).

## Otras correcciones desde el 2 de diciembre

Activas en las pasarelas y los servidores:

- **DNS64:** Para nombres con solo una dirección IPv4 privada, el servidor DNS ya no crea una dirección IPv6. Esto ayuda a las VPN en Android que usan redes IPv4 privadas ([ffmuc-salt-public#1337](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1337)).
- **Monitorización:** Icinga comprueba ahora las pasarelas Parker: servicios, NAT64, pares WireGuard, wgkex, yanic y BGP ([#1413](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1413)).
- **Comprobación de paquetes:** La configuración de Parker comprueba los paquetes descargados y fija la versión de polld ([#1348](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1348)).

Fusionado, llega con la próxima versión del firmware:

- **Routers PowerPC (PPC32):** una nueva versión de la corrección del JIT de eBPF ([site-ffm#1062](https://github.com/freifunkMUC/site-ffm/pull/1062)).
- **Gluon v2026.1.x:** Parker está ahora también en la nueva rama de Gluon ([site-ffm#1065](https://github.com/freifunkMUC/site-ffm/pull/1065), [#1064](https://github.com/freifunkMUC/site-ffm/pull/1064)). Todavía es una rama de prueba.

## Activar CLAT en Windows y Linux

Un usuario preguntó en el chat: «¿Cómo activo CLAT en mi portátil?». Él usa CLAT en Windows y Linux desde hace 2 meses. Los juegos también funcionan bien. Con CLAT, el dispositivo no necesita una dirección IPv4 del nodo. Las aplicaciones que necesitan IPv4 siguen funcionando. Para esto, los nodos Parker envían el prefijo NAT64 (PREF64, [RFC 8781](https://www.rfc-editor.org/rfc/rfc8781)) y la opción DHCP 108.

### Windows 11

- Necesitas Windows 11 25H2 o 26H2 con la actualización [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update) (compilación 26200.9818 o 26300.9818) o más reciente.
- Abre un símbolo del sistema como administrador y escribe:

```
netsh interface clat set global permit=enabled pref64fromdns=enabled pref64fromra=enabled
```

- Reinicia el ordenador.
- Comprobar: `netsh interface clat show global`
- Desactivar: `netsh interface clat set global permit=disabled` y después reinicia.

**Atención:** Con CLAT, **WSL** no tiene IPv4 por el momento. Microsoft todavía no admite WSL con CLAT. Si cambias de red, desactiva el Wi-Fi y vuelve a activarlo.

Fuentes: [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update), [anuncio de Microsoft](https://techcommunity.microsoft.com/blog/networkingblog/announcing-windows-clat-public-preview/4506046), [netsh interface](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface).

### Linux con NetworkManager

- Necesitas **NetworkManager 1.58** o más reciente. Comprobar: `nmcli --version`
- Activa CLAT para tu perfil de Wi-Fi:

```
nmcli connection modify "<nombre del perfil>" ipv4.clat auto
nmcli connection up "<nombre del perfil>"
```

- Con `auto`, NetworkManager usa CLAT solo si no hay IPv4 nativo.
- NetworkManager obtiene el prefijo NAT64 solo de PREF64 en los anuncios de router. Los nodos Parker envían PREF64.

Fuentes: [NetworkManager 1.58](https://networkmanager.dev/blog/networkmanager-1-58/), [ajuste `ipv4.clat`](https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html).

## Parker para otras comunidades

En el [foro](https://forum.freifunk.net/t/ffmuc-in-neu-ipv6-mostly-netz-powered-by-parker/24718/3), alguien preguntó: «¿Cómo pueden otras comunidades usar Parker? ¿Funciona sin NetBox? Un archivo CSV es suficiente para los prefijos». La respuesta corta: **Sí.** Todas las partes son abiertas. NetBox es solo nuestra elección.

**Las partes:**

| Parte | Dónde | Estado |
|---|---|---|
| Paquetes del firmware | [freifunkMUC/community-packages](https://github.com/freifunkMUC/community-packages) (`ffbs-mesh-vpn-parker` y otros) | El paquete viene de Freifunk Braunschweig. Devolvemos nuestros cambios a [freifunk-gluon/community-packages](https://github.com/freifunk-gluon/community-packages): [#208](https://github.com/freifunk-gluon/community-packages/pull/208), [#210](https://github.com/freifunk-gluon/community-packages/pull/210) y [#198](https://github.com/freifunk-gluon/community-packages/pull/198) están fusionadas. [#199](https://github.com/freifunk-gluon/community-packages/pull/199) a [#203](https://github.com/freifunk-gluon/community-packages/pull/203) (464XLAT, eBPF CLAT, multi-site, respondd) siguen abiertas. |
| Configuración del sitio | [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm) | Importante: `parker.config_server`, `parker.config_pubkey` y `mesh_vpn.parker.mtu`. |
| Pasarelas | [freifunkMUC/ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | Todos los estados de Salt son públicos: Jool (NAT64), DNS64, WireGuard, worker de wgkex, monitorización. |
| Broker | [freifunkMUC/wgkex](https://github.com/freifunkMUC/wgkex) | Puedes usar wgkex o escribir tu propio broker. |

**La interfaz entre nodo y broker** es pequeña:

1. El nodo pregunta a intervalos regulares por HTTP: `GET http://<config_server>/config?pubkey=…&nonce=…&v6mtu=…`
   - Obligatorio: `pubkey` (clave WireGuard del nodo).
   - El nodo también envía `nonce` (valor aleatorio), `v6mtu` (MTU del enlace de subida, si no 1280), `version` y, con un límite de ancho de banda activo, `tc_ingress`/`tc_egress`. wgkex usa `nonce` y `v6mtu`. wgkex también conoce los campos opcionales `domain` y `preferred_site`.
2. El broker responde con **una línea de JSON** y después una línea con la **firma Ed25519** (base64). El nodo comprueba la firma con `usign` y `parker.config_pubkey`. También comprueba `nonce` y la hora (`time`, diferencia máxima de 60 segundos).
3. Los campos JSON:
   - `nonce`, `time`, `id` (clave del nodo)
   - `mtu` (para el túnel, máximo 1375 con wgkex)
   - `concentrators`: lista de pasarelas con `endpoint`, `pubkey`, `address4`, `address6`, `id`
   - `range6`, `address6`: la /64 IPv6 para los clientes
   - `xlat_range6`: la /64 para 464XLAT (añadido de FFMUC)
   - `range4`, `address4`: la red IPv4 para los clientes
   - `wg_keepalive`, `retry` (segundos hasta la próxima petición)
   - Opcional: `captive_portal_url`. Solo con más de un sitio: `primary_site` y `sites`.
4. El broker debe decir a las pasarelas que acepten el nodo como par WireGuard. wgkex hace esto por MQTT.

La descripción completa está en wgkex: [`Docs/openapi.yaml`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/openapi.yaml) (OpenAPI 3) y [`Docs/parker.md`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/parker.md).

**Sin NetBox:** En wgkex, la fuente de los prefijos es un backend reemplazable (`parker.ipam`). Hay dos backends: `netbox` y `json`. El backend JSON guarda los prefijos en un archivo local. Un backend CSV, una lista estática u otro IPAM es un nuevo backend con 5 métodos. **Aceptamos con gusto PR para más backends.**

**Atención con más de un sitio:** Un archivo local por broker es suficiente para un sitio. Con más de un sitio y sus propios brokers, todos los brokers deben ver las mismas asignaciones. No probamos si un archivo CSV o JSON copiado funciona bien para esto. Nosotros usamos NetBox con una caché en cada broker.

## Parker en cifras

Contamos las PR fusionadas con «parker» en el título, el texto o el nombre de la rama. No contamos Renovate ni Dependabot. Contamos las incidencias con «parker» en el título o el texto. Repositorios: [site-ffm](https://github.com/freifunkMUC/site-ffm), [community-packages](https://github.com/freifunkMUC/community-packages), [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public), [wgkex](https://github.com/freifunkMUC/wgkex) y [polld](https://github.com/freifunkMUC/polld). Esta regla es más amplia que en la entrada del 29 de noviembre. Por eso, las cifras no son directamente comparables. A 5 de diciembre de 2026, 09:53 CET.

**Desde la última entrada (2 de diciembre):**

| Repositorio | PR | Líneas añadidas | Líneas eliminadas |
|---|--:|--:|--:|
| site-ffm | 3 | +1.616 | −1.917 |
| ffmuc-salt-public | 9 | +1.459 | −24 |
| community-packages, wgkex, polld | 0 | 0 | 0 |
| **Total** | **12** | **+3.075** | **−1.941** |

- 2 incidencias abiertas, 1 incidencia cerrada.
- En Jool: 1 incidencia y 1 PR nuestras.
- No hay una nueva versión del firmware. parker15 del 1 de diciembre es la actual.

**Desde el inicio de Parker (17 de noviembre):**

| Repositorio | PR | Líneas añadidas | Líneas eliminadas | Incidencias abiertas | Incidencias cerradas |
|---|--:|--:|--:|--:|--:|
| site-ffm | 27 | +3.225 | −6.829 | 13 | 8 |
| community-packages | 36 | +11.377 | −982 | 4 | 4 |
| ffmuc-salt-public | 68 | +13.806 | −6.343 | 3 | 3 |
| wgkex | 17 | +15.098 | −820 | 0 | 0 |
| polld | 1 | +8 | 0 | 0 | 0 |
| **Total** | **149** | **+43.514** | **−14.974** | **20** | **15** |

- **15 versiones:** parker1 a parker15. Además, 4 versiones de prueba en Gluon v2026.1.x (parker-next1 a parker-next4).

## Preguntas y errores

- **Incidencia de seguimiento:** [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011)
- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Informar de errores:** como incidencia en [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Mapa de los nodos Parker:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)
- **¿Router antiguo?** Comprueba en [bitte-router-erneuern.ffmuc.net](https://bitte-router-erneuern.ffmuc.net/) si todavía recibe actualizaciones.

## Gracias

**Gracias a todos los operadores de nodos** que se pasaron a Parker e informaron de errores. Gracias a todas las personas que comparten sus experiencias en el chat. Sin vuestros informes, no habríamos encontrado el error de Jool tan rápido.

</section>

<section data-lang="ua" class="language-content" markdown="1">

## Parker: 1000 вузлів, помилка в Jool і CLAT на вашому ноутбуці

**Коротко:** Після [останнього допису]({% post_url 2026-12-02-parker-einfach-erklaert %}) багато інших вузлів перейшли на **Parker**. Станом на 5 грудня 2026, 09:53 CET, **1000 вузлів** працюють на Parker. **944** з них онлайн. Це **50,0 %** усіх вузлів Gluon у Мюнхені. Дорогою ми знайшли й виправили **помилку в Jool**. Jool перекладає між IPv4 та IPv6 на наших шлюзах (NAT64). Ми також виправили інші проблеми. Ми показуємо, як увімкнути **CLAT у Windows та Linux**. І ми відповідаємо на запитання інших спільнот.

Ми відстежуємо всі завдання Parker у задачі для відстеження [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011).

Попередні дописи: [експериментальні тести]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker стає стабільнішим]({% post_url 2026-11-21-parker-stabiler %}), [після вихідних]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}), [тестова група зростає]({% post_url 2026-11-29-parker-testkreis-waechst %}) і [Parker простими словами]({% post_url 2026-12-02-parker-einfach-erklaert %}).

## Скільки вузлів перейшло?

![Онлайн-вузли в Grafana з 17 листопада до 5 грудня 2026: Parker зростає, Classic падає](/assets/posts/2026-12-05-parker-vs-classic-nodes.png)

*Онлайн-вузли за годину, Parker (зелений) і Classic (жовтий). Джерело: [stats.ffmuc.net](https://stats.ffmuc.net/d/kUoZ2DRWz/network-overview), станом на 5 грудня 2026, 09:53 CET.*

| | Вузли | Онлайн |
|---|--:|--:|
| Parker | 1000 | 944 |
| Усі вузли Gluon ([map.ffmuc.net](https://map.ffmuc.net/)) | 2001 | 1836 |
| Частка Parker | 50,0 % | 51,4 % |

Станом на 5 грудня 2026, 09:53 CET. Ми рахуємо всі вузли, крім шлюзів. Вузол є вузлом Parker, якщо його версія прошивки містить «parker». Дані взято з `meshviewer.json` обох мап.

Переходи з 2 грудня:

- **3 грудня:** 100 окремих вузлів зі стабільної гілки ([ffmuc-salt-public#1393](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1393)).
- **4 грудня:** Меш-мережа у **Weßling**: 3 точки доступу та 1 offloader ([#1426](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1426), [#1427](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1427)). Увечері всі 4 вузли працювали на parker15. 141 клієнт знову був онлайн.
- **Freising:** Меш-мережа у Freising із 44 вузлами перейшла на Parker. Домен Freising тепер має 57 вузлів Parker.
- **5 грудня:** Група з 215 окремих вузлів. Вони потрапили до групи canary о 09:30 та о 09:35. О 09:53 16 з них уже працювали на Parker. Інші 199 отримають оновлення протягом наступної години. У таблиці ми вже рахуємо всі 215 вузлів як Parker. Графік показує лише вузли, які вже перейшли.

## Ми знайшли помилку в Jool

Наші шлюзи перекладають IPv4 та IPv6 за допомогою [Jool](https://github.com/NICMx/Jool) 4.1.15. Ми знайшли помилку, коли тестували VPN.

**Проблема:**

- Пакет UDP IPv4 може мати контрольну суму 0. Це означає «без контрольної суми».
- В IPv6 контрольна сума UDP обов'язкова. Тому Jool мусить її обчислити.
- Якщо пакет IPv6 більший за 1375 байтів, Jool ділить його на фрагменти. Jool робить це лише тоді, коли «don't fragment» (DF) вимкнено в пакеті IPv4.
- Для таких пакетів Jool використовував для контрольної суми лише довжину першого фрагмента. Контрольна сума була неправильною.
- Отримувач відкидав увесь пакет.

**Наслідок:** Деякі VPN (IPsec із NAT traversal, ESP в UDP) зупинялися на великих пакетах. Пакети зі справжньою контрольною сумою та малі пакети не постраждали.

**Виправлення:**

- Тепер Jool обчислює контрольну суму за всіма фрагментами.
- Якщо результат 0, Jool надсилає `0xffff` ([RFC 8200, розділ 8.1](https://www.rfc-editor.org/rfc/rfc8200#section-8.1)).
- У тесті до виправлення надійшло 0 з 3 пакетів розміром від 1356 до 3000 байтів. З виправленням надійшло 3 з 3.

**Стан:**

- Ми повідомили про помилку в Jool ([NICMx/Jool#461](https://github.com/NICMx/Jool/issues/461)) і надіслали виправлення ([NICMx/Jool#462](https://github.com/NICMx/Jool/pull/462)). PR чекає на перевірку від супровідників.
- До того часу наші шлюзи використовують наш власний пакет `jool-dkms 4.1.15-1+ffmuc1` ([ffmuc-salt-public#1412](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1412)). З 4 грудня він працює на всіх 4 шлюзах Parker.
- Пов'язана тема — [NICMx/Jool#446](https://github.com/NICMx/Jool/issues/446): пакети UDP із контрольною сумою 0 мають проходити без змін, наприклад для дзвінків через Wi-Fi (VoWiFi). Цьому шляху теж потрібне наше виправлення.
- Наші нотатки про помилку: [site-ffm#1070](https://github.com/freifunkMUC/site-ffm/issues/1070).

## Інші виправлення з 2 грудня

Уже працюють на шлюзах і серверах:

- **DNS64:** Для імен лише з приватною адресою IPv4 DNS-сервер більше не створює адресу IPv6. Це допомагає VPN на Android, які використовують приватні мережі IPv4 ([ffmuc-salt-public#1337](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1337)).
- **Моніторинг:** Icinga тепер перевіряє шлюзи Parker: сервіси, NAT64, піри WireGuard, wgkex, yanic і BGP ([#1413](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1413)).
- **Перевірка пакетів:** Налаштування Parker перевіряє завантажені пакети та фіксує версію polld ([#1348](https://github.com/freifunkMUC/ffmuc-salt-public/pull/1348)).

Злито, з'явиться в наступному випуску прошивки:

- **Маршрутизатори PowerPC (PPC32):** нова версія виправлення eBPF JIT ([site-ffm#1062](https://github.com/freifunkMUC/site-ffm/pull/1062)).
- **Gluon v2026.1.x:** Parker тепер також є в новій гілці Gluon ([site-ffm#1065](https://github.com/freifunkMUC/site-ffm/pull/1065), [#1064](https://github.com/freifunkMUC/site-ffm/pull/1064)). Це ще тестова гілка.

## Увімкнення CLAT у Windows та Linux

Користувач у чаті запитав: «Як увімкнути CLAT на моєму ноутбуці?» Він використовує CLAT у Windows та Linux уже 2 місяці. Ігри теж працюють добре. З CLAT пристрою не потрібна адреса IPv4 від вузла. Застосунки, яким потрібен IPv4, усе одно працюють. Для цього вузли Parker надсилають префікс NAT64 (PREF64, [RFC 8781](https://www.rfc-editor.org/rfc/rfc8781)) і опцію DHCP 108.

### Windows 11

- Вам потрібна Windows 11 25H2 або 26H2 з оновленням [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update) (збірка 26200.9818 або 26300.9818) або новіша.
- Відкрийте командний рядок від імені адміністратора та введіть:

```
netsh interface clat set global permit=enabled pref64fromdns=enabled pref64fromra=enabled
```

- Перезавантажте комп'ютер.
- Перевірка: `netsh interface clat show global`
- Вимкнення: `netsh interface clat set global permit=disabled`, потім перезавантажте.

**Увага:** З CLAT **WSL** зараз не має IPv4. Microsoft поки не підтримує WSL із CLAT. Якщо ви змінюєте мережу, вимкніть і знову ввімкніть Wi-Fi.

Джерела: [KB5127936](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127936-windows-11-25h2-26h2-update), [оголошення Microsoft](https://techcommunity.microsoft.com/blog/networkingblog/announcing-windows-clat-public-preview/4506046), [netsh interface](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface).

### Linux з NetworkManager

- Вам потрібен **NetworkManager 1.58** або новіший. Перевірка: `nmcli --version`
- Увімкніть CLAT для вашого профілю Wi-Fi:

```
nmcli connection modify "<назва профілю>" ipv4.clat auto
nmcli connection up "<назва профілю>"
```

- З `auto` NetworkManager використовує CLAT лише тоді, коли немає нативного IPv4.
- NetworkManager знаходить префікс NAT64 лише з PREF64 в оголошеннях маршрутизатора. Вузли Parker надсилають PREF64.

Джерела: [NetworkManager 1.58](https://networkmanager.dev/blog/networkmanager-1-58/), [параметр `ipv4.clat`](https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html).

## Parker для інших спільнот

На [форумі](https://forum.freifunk.net/t/ffmuc-in-neu-ipv6-mostly-netz-powered-by-parker/24718/3) хтось запитав: «Як інші спільноти можуть використовувати Parker? Чи працює він без NetBox? Для префіксів достатньо файлу CSV». Коротка відповідь: **Так.** Усі частини відкриті. NetBox — це лише наш вибір.

**Частини:**

| Частина | Де | Стан |
|---|---|---|
| Пакети прошивки | [freifunkMUC/community-packages](https://github.com/freifunkMUC/community-packages) (`ffbs-mesh-vpn-parker` та інші) | Пакет походить від Freifunk Braunschweig. Ми надсилаємо наші зміни назад до [freifunk-gluon/community-packages](https://github.com/freifunk-gluon/community-packages): [#208](https://github.com/freifunk-gluon/community-packages/pull/208), [#210](https://github.com/freifunk-gluon/community-packages/pull/210) і [#198](https://github.com/freifunk-gluon/community-packages/pull/198) злито. [#199](https://github.com/freifunk-gluon/community-packages/pull/199) – [#203](https://github.com/freifunk-gluon/community-packages/pull/203) (464XLAT, eBPF CLAT, multi-site, respondd) ще відкриті. |
| Конфігурація сайту | [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm) | Важливо: `parker.config_server`, `parker.config_pubkey` і `mesh_vpn.parker.mtu`. |
| Шлюзи | [freifunkMUC/ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | Усі стани Salt публічні: Jool (NAT64), DNS64, WireGuard, worker wgkex, моніторинг. |
| Брокер | [freifunkMUC/wgkex](https://github.com/freifunkMUC/wgkex) | Ви можете використовувати wgkex або написати власний брокер. |

**Інтерфейс між вузлом і брокером** невеликий:

1. Вузол регулярно запитує через HTTP: `GET http://<config_server>/config?pubkey=…&nonce=…&v6mtu=…`
   - Обов'язково: `pubkey` (ключ WireGuard вузла).
   - Вузол також надсилає `nonce` (випадкове значення), `v6mtu` (MTU висхідного каналу, інакше 1280), `version` і, за активного обмеження смуги, `tc_ingress`/`tc_egress`. wgkex використовує `nonce` і `v6mtu`. wgkex також знає необов'язкові поля `domain` і `preferred_site`.
2. Брокер відповідає **одним рядком JSON**, потім одним рядком із **підписом Ed25519** (base64). Вузол перевіряє підпис за допомогою `usign` і `parker.config_pubkey`. Він також перевіряє `nonce` і час (`time`, різниця не більше 60 секунд).
3. Поля JSON:
   - `nonce`, `time`, `id` (ключ вузла)
   - `mtu` (для тунелю, максимум 1375 з wgkex)
   - `concentrators`: список шлюзів з `endpoint`, `pubkey`, `address4`, `address6`, `id`
   - `range6`, `address6`: IPv6 /64 для клієнтів
   - `xlat_range6`: /64 для 464XLAT (доповнення FFMUC)
   - `range4`, `address4`: мережа IPv4 для клієнтів
   - `wg_keepalive`, `retry` (секунди до наступного запиту)
   - Необов'язково: `captive_portal_url`. Лише з кількома сайтами: `primary_site` і `sites`.
4. Брокер мусить сказати шлюзам прийняти вузол як пір WireGuard. wgkex робить це через MQTT.

Повний опис є у wgkex: [`Docs/openapi.yaml`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/openapi.yaml) (OpenAPI 3) і [`Docs/parker.md`](https://github.com/freifunkMUC/wgkex/blob/main/Docs/parker.md).

**Без NetBox:** У wgkex джерело префіксів — це змінний бекенд (`parker.ipam`). Є два бекенди: `netbox` і `json`. Бекенд JSON зберігає префікси в локальному файлі. Бекенд CSV, статичний список або інша IPAM — це новий бекенд із 5 методами. **Ми радо приймемо PR для інших бекендів.**

**Увага, якщо сайтів кілька:** Для одного сайту достатньо одного локального файлу на брокер. З кількома сайтами та їхніми власними брокерами всі брокери мусять бачити однакові призначення. Ми не перевіряли, чи добре для цього працює скопійований файл CSV або JSON. Ми використовуємо NetBox із кешем у кожному брокері.

## Parker у цифрах

Ми рахуємо злиті PR зі словом «parker» у назві, тексті або назві гілки. Ми не рахуємо Renovate і Dependabot. Ми рахуємо задачі зі словом «parker» у назві або тексті. Репозиторії: [site-ffm](https://github.com/freifunkMUC/site-ffm), [community-packages](https://github.com/freifunkMUC/community-packages), [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public), [wgkex](https://github.com/freifunkMUC/wgkex) і [polld](https://github.com/freifunkMUC/polld). Це правило ширше, ніж у дописі від 29 листопада. Тому цифри не можна порівнювати напряму. Станом на 5 грудня 2026, 09:53 CET.

**Від останнього допису (2 грудня):**

| Репозиторій | PR | Додано рядків | Видалено рядків |
|---|--:|--:|--:|
| site-ffm | 3 | +1 616 | −1 917 |
| ffmuc-salt-public | 9 | +1 459 | −24 |
| community-packages, wgkex, polld | 0 | 0 | 0 |
| **Разом** | **12** | **+3 075** | **−1 941** |

- 2 задачі відкрито, 1 задачу закрито.
- У Jool: 1 задача та 1 PR від нас.
- Нової версії прошивки немає. Актуальна версія — parker15 від 1 грудня.

**Від початку Parker (17 листопада):**

| Репозиторій | PR | Додано рядків | Видалено рядків | Відкрито задач | Закрито задач |
|---|--:|--:|--:|--:|--:|
| site-ffm | 27 | +3 225 | −6 829 | 13 | 8 |
| community-packages | 36 | +11 377 | −982 | 4 | 4 |
| ffmuc-salt-public | 68 | +13 806 | −6 343 | 3 | 3 |
| wgkex | 17 | +15 098 | −820 | 0 | 0 |
| polld | 1 | +8 | 0 | 0 | 0 |
| **Разом** | **149** | **+43 514** | **−14 974** | **20** | **15** |

- **15 випусків:** від parker1 до parker15. Також 4 тестові версії на Gluon v2026.1.x (від parker-next1 до parker-next4).

## Запитання та помилки

- **Задача для відстеження:** [site-ffm#1011](https://github.com/freifunkMUC/site-ffm/issues/1011)
- **Чат:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Повідомити про помилку:** як задачу в [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Мапа вузлів Parker:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)
- **Старий маршрутизатор?** Перевірте на [bitte-router-erneuern.ffmuc.net](https://bitte-router-erneuern.ffmuc.net/), чи він ще отримує оновлення.

## Дякуємо

**Дякуємо всім операторам вузлів**, які перейшли на Parker і повідомили про помилки. Дякуємо всім, хто ділиться досвідом у чаті. Без ваших повідомлень ми б не знайшли помилку в Jool так швидко.

</section>
