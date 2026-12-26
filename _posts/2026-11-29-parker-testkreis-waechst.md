---
layout: posts
title: "Parker: Der Testkreis wächst. Alte SSID, neues Mesh, ein VPN-Port"
date: 2026-11-29 10:00:00 +0100
categories: freifunkmuc firmware
translations: [en, fr, es, ua]
description: "Kurz gesagt: Parker hat jetzt eine releasefähige Version: v2026.11.2-parker12. Darum machen wir den Testkreis größer. Einige Knoten mit der alten Firmware…"
---

<section data-lang="de" lang="de" class="language-content active" markdown="1">

**Kurz gesagt:** Parker hat jetzt eine releasefähige Version: **v2026.11.2-parker12**. Darum machen wir den Testkreis größer. Einige Knoten mit der alten Firmware bekommen Parker jetzt automatisch. Das passiert in Gruppen. Mit Parker bekommt München seine alte SSID **`muenchen.freifunk.net`** zurück. Die **Mesh-ID** und der **VPN-Port** ändern sich. Lies diesen Beitrag, bevor du Knoten von Hand aktualisierst.

Frühere Beiträge: [Parker: experimentelle Tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker wird stabiler]({% post_url 2026-11-21-parker-stabiler %}) und [Parker nach dem Wochenende]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## Der Testkreis wächst

- **firmware.ffmuc.net prüft die Firmware-Version** des Knotens. Danach entscheidet der Server, welches Image der Knoten bekommt.
- **Einige Knoten mit der alten Firmware bekommen Parker, in Gruppen.** Eine Freigabeliste (Canary) legt fest, welche Knoten Parker bekommen. Alle anderen Knoten behalten die alte Firmware. Wir machen die Liste Schritt für Schritt größer.
- **Wann?** Der Knoten sucht jede Nacht zwischen 04:00 und 05:00 Uhr nach Updates. Ist der Knoten nachts oft aus, installiert er das Update später in einem stündlichen Ersatz-Lauf (Fallback).
- **Der Knoten behält seine Einstellungen:** Name, Standort, Kontakt, Domäne, Mesh-VPN an oder aus, Bandbreitenlimit und Mesh über Kabel. Er behält auch seinen WireGuard-Schlüssel.
- **Du musst nichts tun.** Lass den Autoupdater an.

## Normale Autoupdater-Branches

- Parker nutzt jetzt die normalen Branches `stable`, `testing` und `experimental`. Der Autoupdater hat keinen eigenen Branch `parker` mehr.
- Knoten auf dem alten Branch `parker` wechseln beim Update automatisch auf den Branch `experimental`.
- Alle anderen Knoten behalten ihren Branch.

## SSIDs: Zurück zu den Wurzeln

Bis 2019 hatte München eine SSID: **`muenchen.freifunk.net`**. Im Juni 2019 haben wir das Netz in Segmente aufgeteilt. Jedes Segment hatte eigene IP-Adressen und bekam darum eine eigene SSID, zum Beispiel `muenchen.freifunk.net/muc_sued` ([Teil 1]({% post_url 2019-05-20-infrastruktur-reboot-teil1 %}), [Teil 2.0]({% post_url 2019-06-03-infrastruktur-reboot-teil2 %}), [Warum gibt es verschiedene SSIDs?]({% post_url 2019-07-02-verschiedene-ssids %})). Mit Parker hat München wieder nur eine Domäne. Darum geht München zurück zu seiner alten SSID **`muenchen.freifunk.net`**.

Neu ist nur die verschlüsselte SSID **`muenchen.freifunk.net/encrypted`**.

Die anderen Communitys behalten ihre eigene SSID. Die Tabelle unten zeigt alle SSIDs.

- Die 14 Münchner Domänen werden **eine Domäne**. Die alten Domänen-Codes funktionieren weiter. Du musst die Domäne nicht ändern.
- Die verschlüsselte SSID nutzt **OWE**. Sie ist immer an und hat kein Passwort. Nur Router mit Unterstützung für MFP (Management Frame Protection) senden sie. Kleine Router senden nur die offene SSID.
- Geräte, die nur eine Segment-SSID wie `muenchen.freifunk.net/muc_sued` kennen, musst du **einmal neu verbinden**.

Alle Communitys mit Parker:

| Community | SSID bisher | SSID mit Parker | Verschlüsselte SSID |
|---|---|---|---|
| München | `muenchen.freifunk.net/<Domäne>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de/enc` ¹ |
| Bachtal | `@Bachtal` | `@Bachtal` | `@Bachtal/encrypted` ¹ |

In Donau-Ries werden die 3 Domänen (Mitte, Nordwest, Süd) eine Domäne. In Wertingen werden die 2 Domänen (City, Events) eine Domäne.

¹ Neu ab parker-next3 und im nächsten Parker-Release. In parker12 ist sie noch nicht. Damit hat jede Domäne eine verschlüsselte SSID. Dillingen nutzt `/enc` statt `/encrypted`. Der Grund: Eine SSID hat höchstens 32 Bytes. `freifunk-dillingen-donau.de/encrypted` hat 37 Bytes.

## Neues Mesh: `ffmuc-mesh`

- Bisher hatte jede Domäne eine eigene Mesh-ID, zum Beispiel `ffmuc-muc_sued-mesh`. Mit Parker ist die Mesh-ID in allen Domänen **`ffmuc-mesh`**.
- **Parker-Knoten meshen nicht mit Knoten mit der alten Firmware.** Haben die Knoten eines Mesh verschiedene Firmware, ist das Mesh getrennt.

**Du aktualisierst eine Mesh-Gruppe von Hand?** Dann halte diese Reihenfolge ein:

1. **Jeder Knoten hat einen eigenen WAN-Uplink?** Aktualisiere alle Knoten zur gleichen Zeit.
2. **Nur ein Knoten hat einen Uplink?** Aktualisiere zuerst die Knoten ohne Uplink (Mesh-only). Aktualisiere den Knoten mit Uplink **zuletzt**. Grund: Die Mesh-only-Knoten erreichst du nur über das Mesh. Wenn der Uplink-Knoten zuerst Parker hat, erreichst du die anderen Knoten nicht mehr.

So findest du das Image: Öffne den Firmware-Selector auf [firmware.ffmuc.net](https://firmware.ffmuc.net/), gib dein Routermodell ein, klicke auf **Experimentelle Firmware anzeigen** und wähle **parker**. Prüfe Modell **und Hardware-Revision**. Spiele das Sysupgrade-Image ein und behalte die Einstellungen.

## Ein VPN-Port: UDP 40000

- Das WireGuard-VPN von Parker nutzt **einen UDP-Port: 40000**. Das gilt für alle Parker-Gateways (pgw01 bis pgw04 in München und Wien).
- Die alte Firmware nutzt einen Port pro Domäne: **UDP 40002 bis 40192**.
- **Strenge Firewall?** Erlaube ausgehend **UDP 40000**. Sonst baut der Knoten kein VPN auf.
- **Fritz!Box-Gastzugang:** Der Filter „alles außer Surfen und Mailen“ sperrt diesen Port. Entferne diese Option im Zugangsprofil „Gast“ (Internet → Filter → Zugangsprofile).
- Mehr dazu steht in der [FAQ im Wiki](https://ffmuc.net/wiki/knb:faq).

## So haben wir getestet

Jede Änderung lief durch diese Tests, bevor sie in ein Release kam:

- **Lab:** Virtuelle Parker-Knoten (QEMU) mit Client-VMs. Skripte führen die Tests jedes Mal gleich aus, zum Beispiel Update, Gateway-Wechsel und Offline-Fall.
- **Multi-Site-Lab:** Zwei Standorte (München und Wien) mit eigenen Gateways und eigenen Brokern. Das Lab lief auf kurzlebigen Testmaschinen in Azure. Die Produktion war nie betroffen.
- **Erst Lab, dann Release:** Wir bauen die Lab-Firmware aus lokalen Commits. Erst wenn alle Lab-Tests bestanden sind, pushen wir die Änderung und setzen die neue Version in site-ffm.
- **CI:** Für jeden PR baut GitHub die Firmware für alle 33 Targets. Ein Release entsteht nur, wenn alle Builds erfolgreich sind. Die CI prüft auch den Lua- und Shell-Code (luacheck, ShellCheck). 6 Parker-Pakete haben eigene Testskripte.
- **Monitoring:** Bei jeder Rollout-Gruppe haben wir die Knoten auf der [Karte](https://map-parker.ffmuc.net/) und in [Grafana](https://stats.ffmuc.net/) geprüft.

## Parker in Zahlen

Zeitraum: 17. bis 29. November 2026. Wir zählen nur gemergte PRs mit Parker-Bezug. Die Zeilen kommen aus der Statistik der PRs auf GitHub.

- **12 Releases** in 11 Tagen: parker1 am 18. November bis parker12 am 28. November.
- Dazu **2 Testversionen** auf Gluon v2026.1.x: parker-next1 und parker-next2.

| Repository | PRs | Commits | Zeilen neu | Zeilen gelöscht |
|---|--:|--:|--:|--:|
| [site-ffm](https://github.com/freifunkMUC/site-ffm) | 13 | 144 | +1.329 | −4.842 |
| [community-packages](https://github.com/freifunkMUC/community-packages) | 25 | 91 | +9.523 | −845 |
| [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | 33 | 66 | +6.562 | −1.149 |
| [wgkex](https://github.com/freifunkMUC/wgkex) | 8 | 114 | +11.527 | −285 |
| [polld](https://github.com/freifunkMUC/polld) | 3 | 3 | +56 | −33 |
| **Summe** | **82** | **418** | **+28.997** | **−7.154** |

Von den Zeilen in wgkex kommen +10.048 aus [wgkex#323](https://github.com/freifunkMUC/wgkex/pull/323). Dieser PR bringt die ältere Parker-Arbeit in den Hauptzweig. Die Arbeit an Parker begann schon im Oktober 2024 ([site-ffm#501](https://github.com/freifunkMUC/site-ffm/pull/501)). Diese ältere Arbeit zählen wir hier nicht.

## Fragen und Fehler

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Fehler melden:** als Issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Karte der Parker-Knoten:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Danke

**Danke an alle Tester und Knotenbetreiber.** Am 18. November kam parker1 als experimentelle Firmware. 10 Tage später, am 28. November, war parker12 bereit für ein Release. Dazwischen lagen 12 Releases. Ihr habt jedes Release installiert, geprüft und Fehler gemeldet. Nur so ging es so schnell. Danke!

</section>

<section data-lang="en" lang="en" class="language-content" markdown="1">

## Parker: the test circle grows. Old SSID, new mesh, one VPN port

**In short:** Parker now has a release-ready version: **v2026.11.2-parker12**. For this reason, we make the test circle larger. Some nodes with the old firmware now get Parker automatically. This happens in batches. With Parker, Munich gets back its old SSID **`muenchen.freifunk.net`**. The **mesh ID** and the **VPN port** change. Read this post before you update nodes by hand.

Earlier posts: [Parker: experimental tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker is getting more stable]({% post_url 2026-11-21-parker-stabiler %}) and [Parker after the weekend]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## The test circle grows

- **firmware.ffmuc.net checks the firmware version** of the node. Then the server decides which image the node gets.
- **Some nodes with the old firmware get Parker, in batches.** An allowlist (canary) sets which nodes get Parker. All other nodes keep the old firmware. We make the list larger step by step.
- **When?** The node looks for updates every night between 04:00 and 05:00. If the node is often off at night, it installs the update later in an hourly fallback run.
- **The node keeps its settings:** name, location, contact, domain, mesh VPN on or off, bandwidth limit and mesh over cable. It also keeps its WireGuard key.
- **You do not have to do anything.** Keep the autoupdater on.

## Normal autoupdater branches

- Parker now uses the normal branches `stable`, `testing` and `experimental`. The autoupdater has no separate `parker` branch anymore.
- Nodes on the old `parker` branch move to the `experimental` branch automatically during the update.
- All other nodes keep their branch.

## SSIDs: back to the roots

Until 2019, Munich had one SSID: **`muenchen.freifunk.net`**. In June 2019, we split the network into segments. Each segment had its own IP addresses and for this reason got its own SSID, for example `muenchen.freifunk.net/muc_sued` ([Teil 1]({% post_url 2019-05-20-infrastruktur-reboot-teil1 %}), [Teil 2.0]({% post_url 2019-06-03-infrastruktur-reboot-teil2 %}), [Warum gibt es verschiedene SSIDs?]({% post_url 2019-07-02-verschiedene-ssids %})). With Parker, Munich has only one domain again. For this reason, Munich goes back to its old SSID **`muenchen.freifunk.net`**.

The only new SSID is the encrypted SSID **`muenchen.freifunk.net/encrypted`**.

The other communities keep their own SSID. The table below shows all SSIDs.

- The 14 Munich domains become **one domain**. The old domain codes continue to work. You do not have to change the domain.
- The encrypted SSID uses **OWE**. It is always on and has no password. Only routers that support MFP (Management Frame Protection) send it. Small routers send only the open SSID.
- Devices that know only a segment SSID such as `muenchen.freifunk.net/muc_sued` must **connect again once**.

All communities with Parker:

| Community | SSID before | SSID with Parker | Encrypted SSID |
|---|---|---|---|
| Munich | `muenchen.freifunk.net/<domain>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de/enc` ¹ |
| Bachtal | `@Bachtal` | `@Bachtal` | `@Bachtal/encrypted` ¹ |

In Donau-Ries, the 3 domains (Mitte, Nordwest, Süd) become one domain. In Wertingen, the 2 domains (City, Events) become one domain.

¹ New in parker-next3 and in the next Parker release. It is not in parker12. With this, every domain has an encrypted SSID. Dillingen uses `/enc`, not `/encrypted`. The reason: an SSID has a maximum of 32 bytes. `freifunk-dillingen-donau.de/encrypted` has 37 bytes.

## New mesh: `ffmuc-mesh`

- Until now, each domain had its own mesh ID, for example `ffmuc-muc_sued-mesh`. With Parker, the mesh ID is **`ffmuc-mesh`** in all domains.
- **Parker nodes do not mesh with nodes that have the old firmware.** If the nodes of a mesh have different firmware, the mesh is split.

**Do you update a mesh group by hand?** Then use this order:

1. **Does each node have its own WAN uplink?** Update all nodes at the same time.
2. **Does only one node have an uplink?** First update the nodes without an uplink (mesh-only). Update the node with the uplink **last**. Reason: You can reach the mesh-only nodes only through the mesh. If the uplink node gets Parker first, you cannot reach the other nodes anymore.

How to find the image: Open the firmware selector on [firmware.ffmuc.net](https://firmware.ffmuc.net/), enter your router model, click **Experimentelle Firmware anzeigen** (show experimental firmware) and select **parker**. Check the model **and the hardware revision**. Install the sysupgrade image and keep the settings.

## One VPN port: UDP 40000

- The WireGuard VPN of Parker uses **one UDP port: 40000**. This is true for all Parker gateways (pgw01 to pgw04 in Munich and Vienna).
- The old firmware uses one port per domain: **UDP 40002 to 40192**.
- **Strict firewall?** Allow outgoing **UDP 40000**. If not, the node cannot start the VPN.
- **Fritz!Box guest access:** The filter "alles außer Surfen und Mailen" (everything except surfing and email) blocks this port. Remove this option in the access profile "Gast" (Internet → Filter → Zugangsprofile).
- For more information, see the [FAQ in the wiki](https://ffmuc.net/wiki/knb:faq) (German).

## How we tested

Each change went through these tests before it came into a release:

- **Lab:** Virtual Parker nodes (QEMU) with client VMs. Scripts run the tests the same way each time, for example update, gateway change and offline case.
- **Multi-site lab:** Two sites (Munich and Vienna) with their own gateways and their own brokers. The lab ran on short-lived test machines in Azure. Production was never touched.
- **Lab first, then release:** We build the lab firmware from local commits. Only when all lab tests pass, we push the change and set the new version in site-ffm.
- **CI:** For each PR, GitHub builds the firmware for all 33 targets. A release is made only when all builds pass. The CI also checks the Lua and shell code (luacheck, ShellCheck). 6 Parker packages have their own test scripts.
- **Monitoring:** For each rollout batch, we checked the nodes on the [map](https://map-parker.ffmuc.net/) and in [Grafana](https://stats.ffmuc.net/).

## Parker in numbers

Time window: 17 to 29 November 2026. We count only merged PRs that are related to Parker. The lines come from the PR statistics on GitHub.

- **12 releases** in 11 days: parker1 on 18 November to parker12 on 28 November.
- Plus **2 test versions** on Gluon v2026.1.x: parker-next1 and parker-next2.

| Repository | PRs | Commits | Lines added | Lines removed |
|---|--:|--:|--:|--:|
| [site-ffm](https://github.com/freifunkMUC/site-ffm) | 13 | 144 | +1,329 | −4,842 |
| [community-packages](https://github.com/freifunkMUC/community-packages) | 25 | 91 | +9,523 | −845 |
| [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | 33 | 66 | +6,562 | −1,149 |
| [wgkex](https://github.com/freifunkMUC/wgkex) | 8 | 114 | +11,527 | −285 |
| [polld](https://github.com/freifunkMUC/polld) | 3 | 3 | +56 | −33 |
| **Total** | **82** | **418** | **+28,997** | **−7,154** |

Of the lines in wgkex, +10,048 come from [wgkex#323](https://github.com/freifunkMUC/wgkex/pull/323). This PR brings the older Parker work into the main branch. The work on Parker started in October 2024 ([site-ffm#501](https://github.com/freifunkMUC/site-ffm/pull/501)). We do not count this older work here.

## Questions and bugs

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Report bugs:** as an issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Map of Parker nodes:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Thank you

**Thank you to all testers and node owners.** On 18 November, parker1 came as experimental firmware. 10 days later, on 28 November, parker12 was ready for a release. In between, there were 12 releases. You installed each release, checked it and reported bugs. Only because of this could we go so fast. Thank you!

</section>

<section data-lang="fr" lang="fr" class="language-content" markdown="1">

## Parker : le cercle de test s'agrandit. Ancien SSID, nouveau mesh, un seul port VPN

**En bref :** Parker a maintenant une version prête pour la publication : **v2026.11.2-parker12**. C'est pourquoi nous agrandissons le cercle de test. Certains nœuds avec l'ancien firmware reçoivent maintenant Parker automatiquement. Cela se fait par groupes. Avec Parker, Munich retrouve son ancien SSID **`muenchen.freifunk.net`**. L'**ID mesh** et le **port VPN** changent. Lisez cet article avant de mettre à jour des nœuds à la main.

Articles précédents : [Parker : tests expérimentaux]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker devient plus stable]({% post_url 2026-11-21-parker-stabiler %}) et [Parker après le week-end]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## Le cercle de test s'agrandit

- **firmware.ffmuc.net vérifie la version du firmware** du nœud. Ensuite, le serveur choisit l'image que le nœud reçoit.
- **Certains nœuds avec l'ancien firmware reçoivent Parker, par groupes.** Une liste d'autorisation (canary) définit les nœuds qui reçoivent Parker. Tous les autres nœuds gardent l'ancien firmware. Nous agrandissons la liste pas à pas.
- **Quand ?** Le nœud cherche des mises à jour chaque nuit entre 04h00 et 05h00. Si le nœud est souvent éteint la nuit, il installe la mise à jour plus tard, lors d'un passage de secours (fallback) toutes les heures.
- **Le nœud garde ses réglages :** nom, position, contact, domaine, VPN mesh activé ou non, limite de bande passante et mesh par câble. Il garde aussi sa clé WireGuard.
- **Vous n'avez rien à faire.** Laissez l'autoupdater activé.

## Branches normales de l'autoupdater

- Parker utilise maintenant les branches normales `stable`, `testing` et `experimental`. L'autoupdater n'a plus de branche `parker` séparée.
- Les nœuds sur l'ancienne branche `parker` passent automatiquement à la branche `experimental` lors de la mise à jour.
- Tous les autres nœuds gardent leur branche.

## SSID : retour aux sources

Jusqu'en 2019, Munich avait un seul SSID : **`muenchen.freifunk.net`**. En juin 2019, nous avons divisé le réseau en segments. Chaque segment avait ses propres adresses IP et a donc reçu son propre SSID, par exemple `muenchen.freifunk.net/muc_sued` ([Teil 1]({% post_url 2019-05-20-infrastruktur-reboot-teil1 %}), [Teil 2.0]({% post_url 2019-06-03-infrastruktur-reboot-teil2 %}), [Warum gibt es verschiedene SSIDs?]({% post_url 2019-07-02-verschiedene-ssids %})). Avec Parker, Munich n'a de nouveau qu'un seul domaine. C'est pourquoi Munich revient à son ancien SSID **`muenchen.freifunk.net`**.

Le seul SSID nouveau est le SSID chiffré **`muenchen.freifunk.net/encrypted`**.

Les autres communautés gardent leur propre SSID. Le tableau ci-dessous montre tous les SSID.

- Les 14 domaines de Munich deviennent **un seul domaine**. Les anciens codes de domaine fonctionnent toujours. Vous n'avez pas à changer le domaine.
- Le SSID chiffré utilise **OWE**. Il est toujours activé et n'a pas de mot de passe. Seuls les routeurs compatibles MFP (Management Frame Protection) l'émettent. Les petits routeurs émettent seulement le SSID ouvert.
- Les appareils qui connaissent seulement un SSID de segment comme `muenchen.freifunk.net/muc_sued` doivent **se connecter à nouveau une fois**.

Toutes les communautés avec Parker :

| Communauté | SSID avant | SSID avec Parker | SSID chiffré |
|---|---|---|---|
| Munich | `muenchen.freifunk.net/<domaine>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de/enc` ¹ |
| Bachtal | `@Bachtal` | `@Bachtal` | `@Bachtal/encrypted` ¹ |

À Donau-Ries, les 3 domaines (Mitte, Nordwest, Süd) deviennent un seul domaine. À Wertingen, les 2 domaines (City, Events) deviennent un seul domaine.

¹ Nouveau à partir de parker-next3 et dans la prochaine version de Parker. Il n'est pas encore dans parker12. Ainsi, chaque domaine a un SSID chiffré. Dillingen utilise `/enc` et pas `/encrypted`. La raison : un SSID a 32 octets au maximum. `freifunk-dillingen-donau.de/encrypted` a 37 octets.

## Nouveau mesh : `ffmuc-mesh`

- Avant, chaque domaine avait son propre ID mesh, par exemple `ffmuc-muc_sued-mesh`. Avec Parker, l'ID mesh est **`ffmuc-mesh`** dans tous les domaines.
- **Les nœuds Parker ne font pas de mesh avec les nœuds qui ont l'ancien firmware.** Si les nœuds d'un mesh ont des firmwares différents, le mesh est coupé.

**Vous mettez à jour un groupe mesh à la main ?** Alors suivez cet ordre :

1. **Chaque nœud a son propre uplink WAN ?** Mettez à jour tous les nœuds en même temps.
2. **Un seul nœud a un uplink ?** Mettez d'abord à jour les nœuds sans uplink (mesh seulement). Mettez à jour le nœud avec l'uplink **en dernier**. Raison : vous atteignez les nœuds mesh seulement par le mesh. Si le nœud avec l'uplink a Parker en premier, vous ne pouvez plus atteindre les autres nœuds.

Pour trouver l'image : ouvrez le sélecteur de firmware sur [firmware.ffmuc.net](https://firmware.ffmuc.net/), entrez le modèle de votre routeur, cliquez sur **Experimentelle Firmware anzeigen** (afficher le firmware expérimental) et choisissez **parker**. Vérifiez le modèle **et la révision matérielle**. Installez l'image sysupgrade et gardez les réglages.

## Un seul port VPN : UDP 40000

- Le VPN WireGuard de Parker utilise **un seul port UDP : 40000**. Cela vaut pour toutes les passerelles Parker (pgw01 à pgw04 à Munich et à Vienne).
- L'ancien firmware utilise un port par domaine : **UDP 40002 à 40192**.
- **Pare-feu strict ?** Autorisez **UDP 40000** en sortie. Sinon, le nœud ne peut pas établir le VPN.
- **Accès invité de la Fritz!Box :** le filtre « alles außer Surfen und Mailen » (tout sauf navigation et e-mail) bloque ce port. Supprimez cette option dans le profil d'accès « Gast » (Internet → Filter → Zugangsprofile).
- Plus d'informations dans la [FAQ du wiki](https://ffmuc.net/wiki/knb:faq) (en allemand).

## Comment nous avons testé

Chaque changement a passé ces tests avant d'entrer dans une version :

- **Lab :** Des nœuds Parker virtuels (QEMU) avec des VM clientes. Des scripts font les tests chaque fois de la même façon, par exemple mise à jour, changement de passerelle et cas hors ligne.
- **Lab multi-site :** Deux sites (Munich et Vienne) avec leurs propres passerelles et leurs propres brokers. Le lab a tourné sur des machines de test temporaires dans Azure. La production n'a jamais été touchée.
- **D'abord le lab, puis la version :** Nous construisons le firmware du lab à partir de commits locaux. Seulement quand tous les tests du lab passent, nous poussons le changement et mettons la nouvelle version dans site-ffm.
- **CI :** Pour chaque PR, GitHub construit le firmware pour les 33 cibles. Une version n'est publiée que si tous les builds réussissent. La CI vérifie aussi le code Lua et shell (luacheck, ShellCheck). 6 paquets Parker ont leurs propres scripts de test.
- **Monitoring :** Pour chaque groupe du déploiement, nous avons vérifié les nœuds sur la [carte](https://map-parker.ffmuc.net/) et dans [Grafana](https://stats.ffmuc.net/).

## Parker en chiffres

Période : du 17 au 29 novembre 2026. Nous comptons seulement les PR fusionnées liées à Parker. Les lignes viennent des statistiques des PR sur GitHub.

- **12 versions** en 11 jours : de parker1 le 18 novembre à parker12 le 28 novembre.
- En plus, **2 versions de test** sur Gluon v2026.1.x : parker-next1 et parker-next2.

| Dépôt | PR | Commits | Lignes ajoutées | Lignes supprimées |
|---|--:|--:|--:|--:|
| [site-ffm](https://github.com/freifunkMUC/site-ffm) | 13 | 144 | +1 329 | −4 842 |
| [community-packages](https://github.com/freifunkMUC/community-packages) | 25 | 91 | +9 523 | −845 |
| [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | 33 | 66 | +6 562 | −1 149 |
| [wgkex](https://github.com/freifunkMUC/wgkex) | 8 | 114 | +11 527 | −285 |
| [polld](https://github.com/freifunkMUC/polld) | 3 | 3 | +56 | −33 |
| **Total** | **82** | **418** | **+28 997** | **−7 154** |

Des lignes de wgkex, +10 048 viennent de [wgkex#323](https://github.com/freifunkMUC/wgkex/pull/323). Cette PR apporte l'ancien travail sur Parker dans la branche principale. Le travail sur Parker a commencé en octobre 2024 ([site-ffm#501](https://github.com/freifunkMUC/site-ffm/pull/501)). Nous ne comptons pas cet ancien travail ici.

## Questions et bugs

- **Chat :** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Signaler un bug :** comme issue dans [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Carte des nœuds Parker :** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Merci

**Merci à tous les testeurs et propriétaires de nœuds.** Le 18 novembre, parker1 est sorti comme firmware expérimental. 10 jours plus tard, le 28 novembre, parker12 était prêt pour une version stable. Entre les deux, il y a eu 12 versions. Vous avez installé chaque version, vous l'avez vérifiée et vous avez signalé les bugs. C'est pour cela que nous avons pu aller si vite. Merci !

</section>

<section data-lang="es" lang="es" class="language-content" markdown="1">

## Parker: el círculo de pruebas crece. SSID de antes, nuevo mesh, un solo puerto VPN

**En resumen:** Parker tiene ahora una versión lista para publicar: **v2026.11.2-parker12**. Por eso ampliamos el círculo de pruebas. Algunos nodos con el firmware antiguo reciben ahora Parker de forma automática. Esto ocurre por grupos. Con Parker, Múnich recupera su SSID de antes: **`muenchen.freifunk.net`**. El **ID de mesh** y el **puerto VPN** cambian. Lee este artículo antes de actualizar nodos a mano.

Artículos anteriores: [Parker: pruebas experimentales]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker es más estable]({% post_url 2026-11-21-parker-stabiler %}) y [Parker después del fin de semana]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## El círculo de pruebas crece

- **firmware.ffmuc.net comprueba la versión del firmware** del nodo. Después, el servidor decide qué imagen recibe el nodo.
- **Algunos nodos con el firmware antiguo reciben Parker, por grupos.** Una lista de permitidos (canary) define qué nodos reciben Parker. Todos los demás nodos conservan el firmware antiguo. Hacemos la lista más grande paso a paso.
- **¿Cuándo?** El nodo busca actualizaciones cada noche entre las 04:00 y las 05:00. Si el nodo está apagado a menudo por la noche, instala la actualización más tarde en una ejecución de respaldo (fallback) cada hora.
- **El nodo conserva su configuración:** nombre, ubicación, contacto, dominio, VPN de mesh activada o no, límite de ancho de banda y mesh por cable. También conserva su clave WireGuard.
- **No tienes que hacer nada.** Deja el autoupdater activado.

## Ramas normales del autoupdater

- Parker usa ahora las ramas normales `stable`, `testing` y `experimental`. El autoupdater ya no tiene una rama `parker` propia.
- Los nodos en la antigua rama `parker` pasan automáticamente a la rama `experimental` durante la actualización.
- Todos los demás nodos conservan su rama.

## SSID: vuelta a los orígenes

Hasta 2019, Múnich tenía un solo SSID: **`muenchen.freifunk.net`**. En junio de 2019 dividimos la red en segmentos. Cada segmento tenía sus propias direcciones IP y por eso recibió su propio SSID, por ejemplo `muenchen.freifunk.net/muc_sued` ([Teil 1]({% post_url 2019-05-20-infrastruktur-reboot-teil1 %}), [Teil 2.0]({% post_url 2019-06-03-infrastruktur-reboot-teil2 %}), [Warum gibt es verschiedene SSIDs?]({% post_url 2019-07-02-verschiedene-ssids %})). Con Parker, Múnich vuelve a tener un solo dominio. Por eso Múnich vuelve a su SSID de antes: **`muenchen.freifunk.net`**.

El único SSID nuevo es el SSID cifrado **`muenchen.freifunk.net/encrypted`**.

Las otras comunidades conservan su propio SSID. La tabla de abajo muestra todos los SSID.

- Los 14 dominios de Múnich pasan a ser **un solo dominio**. Los códigos de dominio antiguos siguen funcionando. No tienes que cambiar el dominio.
- El SSID cifrado usa **OWE**. Siempre está activado y no tiene contraseña. Solo los routers compatibles con MFP (Management Frame Protection) lo emiten. Los routers pequeños emiten solo el SSID abierto.
- Los dispositivos que solo conocen un SSID de segmento como `muenchen.freifunk.net/muc_sued` deben **conectarse de nuevo una vez**.

Todas las comunidades con Parker:

| Comunidad | SSID antes | SSID con Parker | SSID cifrado |
|---|---|---|---|
| Múnich | `muenchen.freifunk.net/<dominio>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de/enc` ¹ |
| Bachtal | `@Bachtal` | `@Bachtal` | `@Bachtal/encrypted` ¹ |

En Donau-Ries, los 3 dominios (Mitte, Nordwest, Süd) pasan a ser un solo dominio. En Wertingen, los 2 dominios (City, Events) pasan a ser un solo dominio.

¹ Nuevo a partir de parker-next3 y en la próxima versión de Parker. Todavía no está en parker12. Así, cada dominio tiene un SSID cifrado. Dillingen usa `/enc` y no `/encrypted`. El motivo: un SSID tiene 32 bytes como máximo. `freifunk-dillingen-donau.de/encrypted` tiene 37 bytes.

## Nuevo mesh: `ffmuc-mesh`

- Hasta ahora, cada dominio tenía su propio ID de mesh, por ejemplo `ffmuc-muc_sued-mesh`. Con Parker, el ID de mesh es **`ffmuc-mesh`** en todos los dominios.
- **Los nodos Parker no hacen mesh con nodos que tienen el firmware antiguo.** Si los nodos de un mesh tienen firmware distinto, el mesh queda dividido.

**¿Actualizas un grupo de mesh a mano?** Entonces sigue este orden:

1. **¿Cada nodo tiene su propio uplink WAN?** Actualiza todos los nodos al mismo tiempo.
2. **¿Solo un nodo tiene uplink?** Actualiza primero los nodos sin uplink (solo mesh). Actualiza el nodo con uplink **al final**. Motivo: a los nodos solo mesh llegas solo a través del mesh. Si el nodo con uplink tiene Parker primero, ya no puedes llegar a los otros nodos.

Cómo encontrar la imagen: abre el selector de firmware en [firmware.ffmuc.net](https://firmware.ffmuc.net/), escribe el modelo de tu router, haz clic en **Experimentelle Firmware anzeigen** (mostrar firmware experimental) y elige **parker**. Comprueba el modelo **y la revisión de hardware**. Instala la imagen sysupgrade y conserva la configuración.

## Un solo puerto VPN: UDP 40000

- La VPN WireGuard de Parker usa **un solo puerto UDP: 40000**. Esto vale para todos los gateways Parker (pgw01 a pgw04 en Múnich y Viena).
- El firmware antiguo usa un puerto por dominio: **UDP 40002 a 40192**.
- **¿Firewall estricto?** Permite **UDP 40000** de salida. Si no, el nodo no puede establecer la VPN.
- **Acceso de invitados de la Fritz!Box:** el filtro «alles außer Surfen und Mailen» (todo excepto navegar y correo) bloquea este puerto. Elimina esta opción en el perfil de acceso «Gast» (Internet → Filter → Zugangsprofile).
- Más información en las [FAQ del wiki](https://ffmuc.net/wiki/knb:faq) (en alemán).

## Cómo hemos probado

Cada cambio pasó por estas pruebas antes de entrar en una versión:

- **Laboratorio:** Nodos Parker virtuales (QEMU) con VM de clientes. Unos scripts hacen las pruebas siempre de la misma forma, por ejemplo actualización, cambio de gateway y caso sin conexión.
- **Laboratorio multisitio:** Dos sitios (Múnich y Viena) con sus propios gateways y sus propios brokers. El laboratorio funcionó en máquinas de prueba temporales en Azure. La producción nunca se tocó.
- **Primero el laboratorio, después la versión:** Construimos el firmware del laboratorio con commits locales. Solo cuando pasan todas las pruebas del laboratorio, subimos el cambio y fijamos la nueva versión en site-ffm.
- **CI:** Para cada PR, GitHub construye el firmware para los 33 targets. Solo sale una versión si todos los builds funcionan. La CI también revisa el código Lua y shell (luacheck, ShellCheck). 6 paquetes de Parker tienen sus propios scripts de prueba.
- **Monitorización:** En cada grupo del despliegue, revisamos los nodos en el [mapa](https://map-parker.ffmuc.net/) y en [Grafana](https://stats.ffmuc.net/).

## Parker en números

Periodo: del 17 al 29 de noviembre de 2026. Contamos solo los PR fusionados relacionados con Parker. Las líneas vienen de las estadísticas de los PR en GitHub.

- **12 versiones** en 11 días: de parker1 el 18 de noviembre a parker12 el 28 de noviembre.
- Además, **2 versiones de prueba** sobre Gluon v2026.1.x: parker-next1 y parker-next2.

| Repositorio | PR | Commits | Líneas nuevas | Líneas borradas |
|---|--:|--:|--:|--:|
| [site-ffm](https://github.com/freifunkMUC/site-ffm) | 13 | 144 | +1.329 | −4.842 |
| [community-packages](https://github.com/freifunkMUC/community-packages) | 25 | 91 | +9.523 | −845 |
| [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | 33 | 66 | +6.562 | −1.149 |
| [wgkex](https://github.com/freifunkMUC/wgkex) | 8 | 114 | +11.527 | −285 |
| [polld](https://github.com/freifunkMUC/polld) | 3 | 3 | +56 | −33 |
| **Total** | **82** | **418** | **+28.997** | **−7.154** |

De las líneas de wgkex, +10.048 vienen de [wgkex#323](https://github.com/freifunkMUC/wgkex/pull/323). Este PR lleva el trabajo anterior de Parker a la rama principal. El trabajo en Parker empezó en octubre de 2024 ([site-ffm#501](https://github.com/freifunkMUC/site-ffm/pull/501)). Aquí no contamos ese trabajo anterior.

## Preguntas y errores

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Informar de errores:** como issue en [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Mapa de nodos Parker:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Gracias

**Gracias a todos los testers y propietarios de nodos.** El 18 de noviembre salió parker1 como firmware experimental. 10 días después, el 28 de noviembre, parker12 estaba listo para una versión estable. Entre medias hubo 12 versiones. Instalasteis cada versión, la revisasteis e informasteis de los errores. Solo así pudimos ir tan rápido. ¡Gracias!

</section>

<section data-lang="ua" lang="uk" class="language-content" markdown="1">

## Parker: коло тестування зростає. Старий SSID, новий mesh, один порт VPN

**Коротко:** Parker тепер має версію, готову до релізу: **v2026.11.2-parker12**. Тому ми розширюємо коло тестування. Деякі вузли зі старою прошивкою тепер отримують Parker автоматично. Це відбувається групами. З Parker Мюнхен повертає свій старий SSID **`muenchen.freifunk.net`**. **ID mesh** і **порт VPN** змінюються. Прочитайте цей допис, перш ніж оновлювати вузли вручну.

Попередні дописи: [Parker: експериментальні тести]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker стає стабільнішим]({% post_url 2026-11-21-parker-stabiler %}) і [Parker після вихідних]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## Коло тестування зростає

- **firmware.ffmuc.net перевіряє версію прошивки** вузла. Потім сервер вирішує, який образ отримає вузол.
- **Деякі вузли зі старою прошивкою отримують Parker, групами.** Список дозволених вузлів (canary) визначає, які вузли отримують Parker. Усі інші вузли залишаються на старій прошивці. Ми збільшуємо список крок за кроком.
- **Коли?** Вузол шукає оновлення щоночі між 04:00 і 05:00. Якщо вузол часто вимкнений уночі, він встановить оновлення пізніше під час щогодинного резервного запуску (fallback).
- **Вузол зберігає свої налаштування:** ім'я, місце, контакт, домен, mesh VPN увімкнений чи ні, обмеження швидкості і mesh через кабель. Він також зберігає свій ключ WireGuard.
- **Вам нічого не треба робити.** Залиште autoupdater увімкненим.

## Звичайні гілки autoupdater

- Parker тепер використовує звичайні гілки `stable`, `testing` і `experimental`. В autoupdater більше немає окремої гілки `parker`.
- Вузли на старій гілці `parker` під час оновлення автоматично переходять на гілку `experimental`.
- Усі інші вузли залишаються на своїй гілці.

## SSID: назад до витоків

До 2019 року Мюнхен мав один SSID: **`muenchen.freifunk.net`**. У червні 2019 року ми поділили мережу на сегменти. Кожен сегмент мав свої IP-адреси і тому отримав свій SSID, наприклад `muenchen.freifunk.net/muc_sued` ([Teil 1]({% post_url 2019-05-20-infrastruktur-reboot-teil1 %}), [Teil 2.0]({% post_url 2019-06-03-infrastruktur-reboot-teil2 %}), [Warum gibt es verschiedene SSIDs?]({% post_url 2019-07-02-verschiedene-ssids %})). З Parker Мюнхен знову має лише один домен. Тому Мюнхен повертається до свого старого SSID **`muenchen.freifunk.net`**.

Новий лише зашифрований SSID **`muenchen.freifunk.net/encrypted`**.

Інші спільноти зберігають свій власний SSID. Таблиця нижче показує всі SSID.

- 14 мюнхенських доменів стають **одним доменом**. Старі коди доменів працюють далі. Змінювати домен не потрібно.
- Зашифрований SSID використовує **OWE**. Він завжди увімкнений і не має пароля. Його передають лише роутери з підтримкою MFP (Management Frame Protection). Малі роутери передають лише відкритий SSID.
- Пристрої, які знають лише SSID сегмента, наприклад `muenchen.freifunk.net/muc_sued`, треба **один раз підключити знову**.

Усі спільноти з Parker:

| Спільнота | SSID раніше | SSID з Parker | Зашифрований SSID |
|---|---|---|---|
| Мюнхен | `muenchen.freifunk.net/<домен>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de/enc` ¹ |
| Bachtal | `@Bachtal` | `@Bachtal` | `@Bachtal/encrypted` ¹ |

У Donau-Ries 3 домени (Mitte, Nordwest, Süd) стають одним доменом. У Wertingen 2 домени (City, Events) стають одним доменом.

¹ Нове з parker-next3 і в наступному релізі Parker. У parker12 цього ще немає. Тепер кожен домен має зашифрований SSID. Dillingen використовує `/enc`, а не `/encrypted`. Причина: SSID має не більше 32 байтів. `freifunk-dillingen-donau.de/encrypted` має 37 байтів.

## Новий mesh: `ffmuc-mesh`

- Раніше кожен домен мав свій ID mesh, наприклад `ffmuc-muc_sued-mesh`. З Parker ID mesh у всіх доменах — **`ffmuc-mesh`**.
- **Вузли Parker не утворюють mesh із вузлами зі старою прошивкою.** Якщо вузли одного mesh мають різну прошивку, mesh розділено.

**Оновлюєте групу mesh вручну?** Тоді дотримуйтеся такого порядку:

1. **Кожен вузол має власний WAN-uplink?** Оновіть усі вузли одночасно.
2. **Лише один вузол має uplink?** Спочатку оновіть вузли без uplink (лише mesh). Вузол з uplink оновіть **останнім**. Причина: вузли лише з mesh доступні тільки через mesh. Якщо вузол з uplink першим отримає Parker, ви більше не зможете дістатися до інших вузлів.

Як знайти образ: відкрийте вибір прошивки на [firmware.ffmuc.net](https://firmware.ffmuc.net/), введіть модель роутера, натисніть **Experimentelle Firmware anzeigen** (показати експериментальну прошивку) і виберіть **parker**. Перевірте модель **і апаратну ревізію**. Встановіть образ sysupgrade і збережіть налаштування.

## Один порт VPN: UDP 40000

- WireGuard VPN у Parker використовує **один порт UDP: 40000**. Це стосується всіх шлюзів Parker (pgw01–pgw04 у Мюнхені та Відні).
- Стара прошивка використовує один порт на домен: **UDP 40002–40192**.
- **Суворий фаєрвол?** Дозвольте вихідний **UDP 40000**. Інакше вузол не зможе встановити VPN.
- **Гостьовий доступ Fritz!Box:** фільтр «alles außer Surfen und Mailen» (усе, крім перегляду сайтів і пошти) блокує цей порт. Видаліть цю опцію в профілі доступу «Gast» (Internet → Filter → Zugangsprofile).
- Більше інформації — у [FAQ у вікі](https://ffmuc.net/wiki/knb:faq) (німецькою).

## Як ми тестували

Кожна зміна пройшла ці тести, перш ніж потрапити в реліз:

- **Лабораторія:** Віртуальні вузли Parker (QEMU) з клієнтськими VM. Скрипти щоразу виконують тести однаково, наприклад оновлення, зміну шлюзу і випадок без інтернету.
- **Лабораторія з кількома локаціями:** Дві локації (Мюнхен і Відень) з власними шлюзами і власними брокерами. Лабораторія працювала на тимчасових тестових машинах в Azure. Робоча мережа ніколи не постраждала.
- **Спочатку лабораторія, потім реліз:** Ми збираємо прошивку для лабораторії з локальних комітів. Лише коли всі тести в лабораторії пройдено, ми публікуємо зміну і встановлюємо нову версію в site-ffm.
- **CI:** Для кожного PR GitHub збирає прошивку для всіх 33 цілей (targets). Реліз виходить лише тоді, коли всі збірки успішні. CI також перевіряє код Lua і shell (luacheck, ShellCheck). 6 пакетів Parker мають власні тестові скрипти.
- **Моніторинг:** Для кожної групи розгортання ми перевіряли вузли на [карті](https://map-parker.ffmuc.net/) і в [Grafana](https://stats.ffmuc.net/).

## Parker у цифрах

Період: з 17 по 29 листопада 2026 року. Ми рахуємо лише злиті PR, пов'язані з Parker. Рядки взято зі статистики PR на GitHub.

- **12 релізів** за 11 днів: від parker1 18 листопада до parker12 28 листопада.
- Також **2 тестові версії** на Gluon v2026.1.x: parker-next1 і parker-next2.

| Репозиторій | PR | Коміти | Додано рядків | Видалено рядків |
|---|--:|--:|--:|--:|
| [site-ffm](https://github.com/freifunkMUC/site-ffm) | 13 | 144 | +1 329 | −4 842 |
| [community-packages](https://github.com/freifunkMUC/community-packages) | 25 | 91 | +9 523 | −845 |
| [ffmuc-salt-public](https://github.com/freifunkMUC/ffmuc-salt-public) | 33 | 66 | +6 562 | −1 149 |
| [wgkex](https://github.com/freifunkMUC/wgkex) | 8 | 114 | +11 527 | −285 |
| [polld](https://github.com/freifunkMUC/polld) | 3 | 3 | +56 | −33 |
| **Разом** | **82** | **418** | **+28 997** | **−7 154** |

З рядків у wgkex +10 048 походять з [wgkex#323](https://github.com/freifunkMUC/wgkex/pull/323). Цей PR переносить старішу роботу над Parker в основну гілку. Робота над Parker почалася ще в жовтні 2024 року ([site-ffm#501](https://github.com/freifunkMUC/site-ffm/pull/501)). Цю старішу роботу ми тут не рахуємо.

## Питання і помилки

- **Чат:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Повідомити про помилку:** як issue в [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Карта вузлів Parker:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Дякуємо

**Дякуємо всім тестувальникам і власникам вузлів.** 18 листопада вийшов parker1 як експериментальна прошивка. Через 10 днів, 28 листопада, parker12 був готовий до релізу. Між ними було 12 релізів. Ви встановлювали кожен реліз, перевіряли його і повідомляли про помилки. Лише завдяки цьому ми змогли рухатися так швидко. Дякуємо!

</section>
