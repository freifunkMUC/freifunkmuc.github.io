---
layout: posts
title: "Parker einfach erklärt: Warum hat mein Handy nur IPv6?"
date: 2026-12-02 08:00:00 +0100
categories: freifunkmuc firmware
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

**Kurz gesagt:** Viele Knoten nutzen jetzt die neue Firmware **Parker** (aktuell **v2026.11.3-parker15**). Parker baut das Netz anders auf als die klassische Firmware: Jeder Knoten routet selbst, IPv6 kommt zuerst, und IPv4 läuft über IPv6. Das merkt ihr auf euren Geräten. Darum fragt ihr uns oft: „Warum hat mein Handy nur IPv6?“ oder „Geht IPv4 noch?“. Hier zeigen wir, was sich geändert hat, warum wir es so gebaut haben und was ihr bei Problemen prüfen könnt.

Frühere Beiträge: [Parker: experimentelle Tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker wird stabiler]({% post_url 2026-11-21-parker-stabiler %}), [Parker nach dem Wochenende]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) und [Der Testkreis wächst]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## So funktioniert Parker

![Weg der Daten mit Parker: Gerät, Knoten, Tunnel, Gateway, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Jeder Knoten ist ein kleiner Router.** Er hat ein eigenes Netz für seine Clients. Er gibt die Adressen selbst aus.
- Der Knoten schickt den Verkehr durch einen **verschlüsselten Tunnel** (WireGuard) zu unseren **Gateways**. Die Gateways verbinden mit dem Internet.
- Deine Geräte bekommen **öffentliche IPv6-Adressen**. Jeder Knoten hat für jeden Standort ein eigenes IPv6-Präfix.
- **IPv4 läuft über IPv6.** Der Knoten übersetzt IPv4 in IPv6 (CLAT). Das Gateway übersetzt es zurück in IPv4 (NAT64). Das Fachwort dafür ist **464XLAT**.

## Warum zeigt mein Handy nur eine IPv6-Adresse?

**Das ist richtig so.** Dein Handy macht alles richtig.

- Der Knoten sagt modernen Geräten: „Dieses Netz geht auch nur mit IPv6.“ Dafür sendet er die DHCP-Option 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)).
- iPhone, iPad, Mac, Android und neue Windows-Versionen schalten IPv4 dann selbst ab.
- Diese Geräte haben einen **eigenen Übersetzer** (CLAT). Apps, die IPv4 brauchen, funktionieren darum weiter.
- Manche Geräte zeigen dafür eine Adresse wie `192.0.0.2`. Auch das ist normal.

Unsere IPv6-Adressen beginnen mit **`2001:678:ed0:`** (München) oder **`2001:678:e68:`** (Wien). Oft siehst du Adressen von beiden Standorten. Das ist normal. Für neue Verbindungen nutzt das Gerät die Adresse des aktiven Standorts.

## Warum hat mein Gerät eine Adresse wie 10.80.96.x?

- Ältere Geräte bekommen vom Knoten auch eine **private IPv4-Adresse** per DHCP. Die Adresse kommt aus dem Bereich `10.80.96.0/22`.
- **Jeder Parker-Knoten nutzt diesen Bereich.** Das ist kein Problem: Die IPv4-Adresse verlässt den Knoten nie. Der Knoten übersetzt sie vorher in IPv6.
- Im Event-Modus für große Veranstaltungen ist der Bereich größer (`/20`).

## Funktioniert IPv4 noch? Alte Apps, Spiele, VPN?

**Ja.** Webseiten und Apps, die nur IPv4 können, funktionieren. Auch VPN-Apps und Spiele funktionieren normal. Es gibt diese Grenzen:

- **Keine eingehenden IPv4-Verbindungen.** Port-Weiterleitung oder ein eigener Server über IPv4 gehen nicht. Mit der alten Firmware war das auch so (NAT).
- **Viele Nutzer teilen sich eine öffentliche IPv4-Adresse.** Manche Webseiten zeigen darum öfter ein Captcha.
- **Wechsel des Standorts:** IPv4-Verbindungen brechen kurz ab und starten neu. Deine öffentliche IPv4-Adresse ändert sich. IPv6-Verbindungen laufen weiter.
- **Große IPv4-Pings:** `ping` über IPv4 mit sehr großen Paketen (zum Beispiel `ping -s 1400`) bekommt keine Antwort. Apps mit TCP oder UDP betrifft das nicht.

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

- **Parker-Knoten meshen nicht mit Knoten mit der alten Firmware.** Aktualisiere alle Knoten in deinem Mesh.
- **Dein Heimnetz bleibt getrennt.** Freifunk-Clients erreichen dein privates Netz nicht.

## Warum ist Parker stabiler?

- **Weniger Hintergrundverkehr.** Es gibt kein großes gemeinsames Netz mehr. Der Verkehr anderer Orte kommt nicht mehr zu deinem Knoten.
- **Zwei Standorte:** München (muc01) und Wien (vie01). Jeder Standort hat zwei Gateways. Der Knoten hat zu jedem Standort einen Tunnel.

![Zwei Standorte: München aktiv, Wien in Reserve, je zwei Gateways](/assets/posts/2026-12-02-parker-two-sites.svg)

- Der Knoten prüft das Gateway jedes Standorts **einmal pro Sekunde**.
- Nach **3 fehlenden Antworten** wechselt er zum zweiten Gateway des Standorts.
- Antworten alle Gateways eines Standorts nicht, nutzt der Knoten den **anderen Standort**.
- Der Knoten wechselt erst zurück, wenn der Standort wieder stabil ist (3 Antworten und mindestens 10 Sekunden).
- **Bewusster Kompromiss:** Bei einem Wechsel des Standorts laufen IPv6-Verbindungen weiter. IPv4-Verbindungen starten neu.

## Was ist das WLAN `muenchen.freifunk.net/encrypted`?

- Das ist das **gleiche Freifunk-Netz** mit verschlüsseltem Funk. Die Technik heißt **OWE** (Wi-Fi Enhanced Open).
- **Du brauchst kein Passwort.** Der Funk zwischen deinem Gerät und dem Knoten ist trotzdem verschlüsselt.
- Das WLAN ist **immer an**. Nur Router mit WPA3-Unterstützung senden es. Kleine Router senden nur das offene WLAN.
- Dein Gerät muss OWE unterstützen. Ältere Geräte zeigen dieses WLAN nicht an oder verbinden sich nicht. Nutze dann das offene WLAN.
- OWE verschlüsselt nur den Funk. Nutze für deine Daten weiter HTTPS.
- Die WLAN-Namen der anderen Communitys stehen im [letzten Beitrag]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Ist mein Gerät sicher?

- Dein Gerät bekommt eine **öffentliche IPv6-Adresse**. **Freifunk sperrt keine eingehenden IPv6-Verbindungen.** Lass die Firewall deines Geräts an. Moderne Geräte haben sie ab Werk an.
- Eingehende IPv4-Verbindungen sind nicht möglich.

## Mein Handy sagt „Kein Internet“. Was tun?

1. **Verbinde dich neu.** Schalte WLAN aus und wieder an.
2. **Teste ohne VPN und ohne eigene DNS-Einstellung.** Prüfe dann, ob das Problem bleibt.
3. **Ist der Knoten online?** Suche ihn auf der [Karte](https://map.ffmuc.net/). Ist er offline: Prüfe Strom, Kabel und deinen Internet-Router.
4. **Strenge Firewall oder Fritz!Box-Gastzugang?** Erlaube ausgehend **UDP 40000**. Mehr dazu steht in der [FAQ im Wiki](https://ffmuc.net/wiki/knb:faq).
5. **Schließe nichts an die Client-Ports des Knotens an, das selbst Adressen verteilt.** Ein anderer Router oder dein Heimnetz an diesen LAN-Ports gibt den Clients falsche Adressen. Dann geht nichts mehr.
6. **Es geht immer noch nicht?** Sammle die Debug-Infos des Knotens. Melde dich per SSH an und gib ein: `collect-debug-info > /tmp/debug-info.txt`. Schick uns die Datei **als Direktnachricht** im Chat, nicht öffentlich. Sie enthält die Einstellungen deines Knotens. Schreib dazu: Name des Knotens, Uhrzeit des Fehlers, Gerät und Betriebssystem.

## Fragen und Fehler

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Fehler melden:** als Issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (ohne Debug-Datei)
- **Karte:** [map.ffmuc.net](https://map.ffmuc.net/)

**Danke** an alle, die uns ihre Fragen schicken. Aus euren Fragen ist dieser Beitrag entstanden.

</section>

<section data-lang="en" class="language-content" markdown="1">

**In short:** Many nodes now use the new firmware **Parker** (currently **v2026.11.3-parker15**). Parker builds the network differently from the classic firmware: each node routes by itself, IPv6 comes first, and IPv4 travels over IPv6. You see this on your devices. So you often ask us: "Why does my phone only have IPv6?" or "Does IPv4 still work?". This post shows what changed, why we built it this way and what you can check when something does not work.

Earlier posts: [Parker: experimental tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker gets more stable]({% post_url 2026-11-21-parker-stabiler %}), [Parker after the weekend]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) and [The test group grows]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## How Parker works

![Path of your data with Parker: device, node, tunnel, gateway, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Each node is a small router.** It has its own network for its clients. It gives out the addresses itself.
- The node sends the traffic through an **encrypted tunnel** (WireGuard) to our **gateways**. The gateways connect to the Internet.
- Your devices get **public IPv6 addresses**. Each node has its own IPv6 prefix for each site.
- **IPv4 travels over IPv6.** The node translates IPv4 to IPv6 (CLAT). The gateway translates it back to IPv4 (NAT64). The technical term is **464XLAT**.

## Why does my phone show only an IPv6 address?

**This is correct.** Your phone does everything right.

- The node tells modern devices: "This network also works with IPv6 only." For this, it sends DHCP option 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)).
- iPhone, iPad, Mac, Android and new Windows versions then switch off IPv4 themselves.
- These devices have their **own translator** (CLAT). Apps that need IPv4 thus continue to work.
- Some devices show an address like `192.0.0.2` for this. This is also normal.

Our IPv6 addresses start with **`2001:678:ed0:`** (Munich) or **`2001:678:e68:`** (Vienna). Often you see addresses of both sites. This is normal. For new connections, the device uses the address of the active site.

## Why does my device have an address like 10.80.96.x?

- Older devices also get a **private IPv4 address** from the node by DHCP. The address comes from the range `10.80.96.0/22`.
- **Each Parker node uses this range.** This is not a problem: the IPv4 address never leaves the node. The node first translates it to IPv6.
- In event mode for large events, the range is larger (`/20`).

## Does IPv4 still work? Old apps, games, VPN?

**Yes.** Websites and apps that know only IPv4 work. VPN apps and games also work normally. There are these limits:

- **No incoming IPv4 connections.** Port forwarding or your own server over IPv4 does not work. This was the same with the old firmware (NAT).
- **Many users share one public IPv4 address.** Some websites thus show a captcha more often.
- **Change of site:** IPv4 connections stop for a short time and start again. Your public IPv4 address changes. IPv6 connections continue.
- **Large IPv4 pings:** `ping` over IPv4 with very large packets (for example `ping -s 1400`) gets no answer. This does not affect apps with TCP or UDP.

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

- **Parker nodes do not mesh with nodes with the old firmware.** Update all nodes in your mesh.
- **Your home network stays separate.** Freifunk clients cannot reach your private network.

## Why is Parker more stable?

- **Less background traffic.** There is no large shared network any more. The traffic of other places does not come to your node.
- **Two sites:** Munich (muc01) and Vienna (vie01). Each site has two gateways. The node has one tunnel to each site.

![Two sites: Munich active, Vienna on standby, two gateways each](/assets/posts/2026-12-02-parker-two-sites.svg)

- The node checks the gateway of each site **once per second**.
- After **3 missed answers**, it moves to the second gateway of the site.
- When all gateways of a site do not answer, the node uses the **other site**.
- The node goes back only when the site is stable again (3 answers and at least 10 seconds).
- **Known compromise:** when the site changes, IPv6 connections continue. IPv4 connections start again.

## What is the Wi-Fi `muenchen.freifunk.net/encrypted`?

- It is the **same Freifunk network** with encrypted radio. The technology is **OWE** (Wi-Fi Enhanced Open).
- **You need no password.** The radio between your device and the node is still encrypted.
- This Wi-Fi is **always on**. Only routers with WPA3 support send it. Small routers send only the open Wi-Fi.
- Your device must support OWE. Older devices do not show this Wi-Fi or do not connect. Then use the open Wi-Fi.
- OWE encrypts only the radio. Continue to use HTTPS for your data.
- The Wi-Fi names of the other communities are in the [last post]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Is my device safe?

- Your device gets a **public IPv6 address**. **Freifunk does not block incoming IPv6 connections.** Keep the firewall of your device on. Modern devices have it on by default.
- Incoming IPv4 connections are not possible.

## My phone says "No Internet". What do I do?

1. **Connect again.** Switch Wi-Fi off and on.
2. **Test without VPN and without your own DNS setting.** Then check if the problem stays.
3. **Is the node online?** Find it on the [map](https://map.ffmuc.net/). If it is offline: check power, cables and your Internet router.
4. **Strict firewall or Fritz!Box guest access?** Allow outgoing **UDP 40000**. More is in the [FAQ in the wiki](https://ffmuc.net/wiki/knb:faq).
5. **Do not connect a device that gives out addresses to the client ports of the node.** Another router or your home network on these LAN ports gives wrong addresses to the clients. Then nothing works.
6. **It still does not work?** Collect the debug info of the node. Log in with SSH and enter: `collect-debug-info > /tmp/debug-info.txt`. Send us the file **as a direct message** in the chat, not in public. It contains the settings of your node. Add: name of the node, time of the problem, device and operating system.

## Questions and bugs

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Report bugs:** as an issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (without the debug file)
- **Map:** [map.ffmuc.net](https://map.ffmuc.net/)

**Thank you** to all who send us their questions. This post comes from your questions.

</section>

<section data-lang="fr" class="language-content" markdown="1">

**En bref :** Beaucoup de nœuds utilisent maintenant le nouveau firmware **Parker** (version actuelle **v2026.11.3-parker15**). Parker construit le réseau autrement que le firmware classique : chaque nœud fait lui-même le routage, l'IPv6 passe en premier et l'IPv4 passe par l'IPv6. Vous le voyez sur vos appareils. C'est pourquoi vous nous demandez souvent : « Pourquoi mon téléphone n'a que de l'IPv6 ? » ou « Est-ce que l'IPv4 fonctionne encore ? ». Cet article montre ce qui a changé, pourquoi nous l'avons construit ainsi et ce que vous pouvez vérifier en cas de problème.

Articles précédents : [Parker : tests expérimentaux]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker devient plus stable]({% post_url 2026-11-21-parker-stabiler %}), [Parker après le week-end]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) et [Le groupe de test s'agrandit]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Comment fonctionne Parker

![Chemin de vos données avec Parker : appareil, nœud, tunnel, passerelle, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Chaque nœud est un petit routeur.** Il a son propre réseau pour ses clients. Il distribue lui-même les adresses.
- Le nœud envoie le trafic par un **tunnel chiffré** (WireGuard) vers nos **passerelles**. Les passerelles se connectent à Internet.
- Vos appareils reçoivent des **adresses IPv6 publiques**. Chaque nœud a son propre préfixe IPv6 pour chaque site.
- **L'IPv4 passe par l'IPv6.** Le nœud traduit l'IPv4 en IPv6 (CLAT). La passerelle le retraduit en IPv4 (NAT64). Le terme technique est **464XLAT**.

## Pourquoi mon téléphone affiche seulement une adresse IPv6 ?

**C'est correct.** Votre téléphone fait tout bien.

- Le nœud dit aux appareils modernes : « Ce réseau fonctionne aussi en IPv6 seul. » Pour cela, il envoie l'option DHCP 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)).
- iPhone, iPad, Mac, Android et les nouvelles versions de Windows désactivent alors eux-mêmes l'IPv4.
- Ces appareils ont leur **propre traducteur** (CLAT). Les applications qui ont besoin de l'IPv4 continuent donc de fonctionner.
- Certains appareils affichent pour cela une adresse comme `192.0.0.2`. C'est aussi normal.

Nos adresses IPv6 commencent par **`2001:678:ed0:`** (Munich) ou **`2001:678:e68:`** (Vienne). Souvent, vous voyez des adresses des deux sites. C'est normal. Pour les nouvelles connexions, l'appareil utilise l'adresse du site actif.

## Pourquoi mon appareil a une adresse comme 10.80.96.x ?

- Les appareils plus anciens reçoivent aussi du nœud une **adresse IPv4 privée** par DHCP. L'adresse vient de la plage `10.80.96.0/22`.
- **Chaque nœud Parker utilise cette plage.** Ce n'est pas un problème : l'adresse IPv4 ne quitte jamais le nœud. Le nœud la traduit d'abord en IPv6.
- En mode événement pour les grands événements, la plage est plus grande (`/20`).

## L'IPv4 fonctionne-t-il encore ? Anciennes applications, jeux, VPN ?

**Oui.** Les sites web et les applications qui connaissent seulement l'IPv4 fonctionnent. Les applications VPN et les jeux fonctionnent aussi normalement. Il y a ces limites :

- **Pas de connexions IPv4 entrantes.** La redirection de ports ou votre propre serveur en IPv4 ne fonctionnent pas. C'était pareil avec l'ancien firmware (NAT).
- **Beaucoup d'utilisateurs partagent une adresse IPv4 publique.** Certains sites web affichent donc plus souvent un captcha.
- **Changement de site :** les connexions IPv4 s'arrêtent un court moment et redémarrent. Votre adresse IPv4 publique change. Les connexions IPv6 continuent.
- **Grands pings IPv4 :** un `ping` en IPv4 avec de très grands paquets (par exemple `ping -s 1400`) ne reçoit pas de réponse. Cela n'affecte pas les applications en TCP ou UDP.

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

- **Les nœuds Parker ne font pas de mesh avec les nœuds à l'ancien firmware.** Mettez à jour tous les nœuds de votre mesh.
- **Votre réseau domestique reste séparé.** Les clients Freifunk ne peuvent pas atteindre votre réseau privé.

## Pourquoi Parker est-il plus stable ?

- **Moins de trafic de fond.** Il n'y a plus de grand réseau partagé. Le trafic des autres lieux n'arrive plus à votre nœud.
- **Deux sites :** Munich (muc01) et Vienne (vie01). Chaque site a deux passerelles. Le nœud a un tunnel vers chaque site.

![Deux sites : Munich actif, Vienne en réserve, deux passerelles chacun](/assets/posts/2026-12-02-parker-two-sites.svg)

- Le nœud vérifie la passerelle de chaque site **une fois par seconde**.
- Après **3 réponses manquées**, il passe à la deuxième passerelle du site.
- Quand aucune passerelle d'un site ne répond, le nœud utilise **l'autre site**.
- Le nœud revient seulement quand le site est de nouveau stable (3 réponses et au moins 10 secondes).
- **Compromis voulu :** lors d'un changement de site, les connexions IPv6 continuent. Les connexions IPv4 redémarrent.

## Qu'est-ce que le Wi-Fi `muenchen.freifunk.net/encrypted` ?

- C'est le **même réseau Freifunk** avec une radio chiffrée. La technologie s'appelle **OWE** (Wi-Fi Enhanced Open).
- **Vous n'avez pas besoin de mot de passe.** La radio entre votre appareil et le nœud est quand même chiffrée.
- Ce Wi-Fi est **toujours actif**. Seuls les routeurs avec prise en charge de WPA3 l'émettent. Les petits routeurs émettent seulement le Wi-Fi ouvert.
- Votre appareil doit prendre en charge OWE. Les appareils plus anciens n'affichent pas ce Wi-Fi ou ne se connectent pas. Utilisez alors le Wi-Fi ouvert.
- OWE chiffre seulement la radio. Continuez à utiliser HTTPS pour vos données.
- Les noms Wi-Fi des autres communautés sont dans le [dernier article]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Mon appareil est-il protégé ?

- Votre appareil reçoit une **adresse IPv6 publique**. **Freifunk ne bloque pas les connexions IPv6 entrantes.** Laissez le pare-feu de votre appareil actif. Les appareils modernes l'ont actif par défaut.
- Les connexions IPv4 entrantes ne sont pas possibles.

## Mon téléphone dit « Pas d'Internet ». Que faire ?

1. **Reconnectez-vous.** Désactivez puis réactivez le Wi-Fi.
2. **Testez sans VPN et sans votre propre réglage DNS.** Vérifiez ensuite si le problème reste.
3. **Le nœud est-il en ligne ?** Cherchez-le sur la [carte](https://map.ffmuc.net/). S'il est hors ligne : vérifiez l'alimentation, les câbles et votre routeur Internet.
4. **Pare-feu strict ou accès invité Fritz!Box ?** Autorisez en sortie **UDP 40000**. Plus d'informations dans la [FAQ du wiki](https://ffmuc.net/wiki/knb:faq).
5. **Ne branchez pas aux ports clients du nœud un appareil qui distribue lui-même des adresses.** Un autre routeur ou votre réseau domestique sur ces ports LAN donne de mauvaises adresses aux clients. Alors plus rien ne fonctionne.
6. **Ça ne fonctionne toujours pas ?** Collectez les informations de débogage du nœud. Connectez-vous en SSH et entrez : `collect-debug-info > /tmp/debug-info.txt`. Envoyez-nous le fichier **en message direct** dans le chat, pas en public. Il contient les réglages de votre nœud. Ajoutez : nom du nœud, heure du problème, appareil et système d'exploitation.

## Questions et bugs

- **Chat :** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Signaler un bug :** comme issue dans [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (sans le fichier de débogage)
- **Carte :** [map.ffmuc.net](https://map.ffmuc.net/)

**Merci** à tous ceux qui nous envoient leurs questions. Cet article vient de vos questions.

</section>

<section data-lang="es" class="language-content" markdown="1">

**En resumen:** Muchos nodos usan ahora el nuevo firmware **Parker** (versión actual **v2026.11.3-parker15**). Parker construye la red de otra forma que el firmware clásico: cada nodo hace su propio enrutamiento, IPv6 va primero e IPv4 viaja sobre IPv6. Lo notáis en vuestros dispositivos. Por eso nos preguntáis a menudo: «¿Por qué mi móvil solo tiene IPv6?» o «¿Funciona todavía IPv4?». Este artículo muestra qué ha cambiado, por qué lo hemos construido así y qué podéis comprobar si algo falla.

Artículos anteriores: [Parker: pruebas experimentales]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker es más estable]({% post_url 2026-11-21-parker-stabiler %}), [Parker después del fin de semana]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) y [El grupo de pruebas crece]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Cómo funciona Parker

![Camino de tus datos con Parker: dispositivo, nodo, túnel, gateway, Internet](/assets/posts/2026-12-02-parker-data-path.svg)

- **Cada nodo es un pequeño router.** Tiene su propia red para sus clientes. Reparte las direcciones él mismo.
- El nodo envía el tráfico por un **túnel cifrado** (WireGuard) a nuestros **gateways**. Los gateways conectan con Internet.
- Tus dispositivos reciben **direcciones IPv6 públicas**. Cada nodo tiene su propio prefijo IPv6 para cada sitio.
- **IPv4 viaja sobre IPv6.** El nodo traduce IPv4 a IPv6 (CLAT). El gateway lo traduce de vuelta a IPv4 (NAT64). El término técnico es **464XLAT**.

## ¿Por qué mi móvil muestra solo una dirección IPv6?

**Es correcto.** Tu móvil lo hace todo bien.

- El nodo dice a los dispositivos modernos: «Esta red también funciona solo con IPv6». Para ello envía la opción DHCP 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)).
- iPhone, iPad, Mac, Android y las versiones nuevas de Windows desactivan entonces IPv4 ellos mismos.
- Estos dispositivos tienen su **propio traductor** (CLAT). Por eso las apps que necesitan IPv4 siguen funcionando.
- Algunos dispositivos muestran para ello una dirección como `192.0.0.2`. También es normal.

Nuestras direcciones IPv6 empiezan por **`2001:678:ed0:`** (Múnich) o **`2001:678:e68:`** (Viena). A menudo ves direcciones de los dos sitios. Es normal. Para conexiones nuevas, el dispositivo usa la dirección del sitio activo.

## ¿Por qué mi dispositivo tiene una dirección como 10.80.96.x?

- Los dispositivos más antiguos reciben también del nodo una **dirección IPv4 privada** por DHCP. La dirección viene del rango `10.80.96.0/22`.
- **Cada nodo Parker usa este rango.** No es un problema: la dirección IPv4 nunca sale del nodo. El nodo la traduce antes a IPv6.
- En el modo evento para eventos grandes, el rango es más grande (`/20`).

## ¿Funciona todavía IPv4? ¿Apps antiguas, juegos, VPN?

**Sí.** Las webs y apps que solo conocen IPv4 funcionan. Las apps de VPN y los juegos también funcionan con normalidad. Hay estos límites:

- **No hay conexiones IPv4 entrantes.** La redirección de puertos o tu propio servidor por IPv4 no funcionan. Con el firmware antiguo era igual (NAT).
- **Muchos usuarios comparten una dirección IPv4 pública.** Por eso algunas webs muestran un captcha más a menudo.
- **Cambio de sitio:** las conexiones IPv4 se cortan un momento y empiezan de nuevo. Tu dirección IPv4 pública cambia. Las conexiones IPv6 siguen.
- **Pings IPv4 grandes:** un `ping` por IPv4 con paquetes muy grandes (por ejemplo `ping -s 1400`) no recibe respuesta. Esto no afecta a las apps con TCP o UDP.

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

- **Los nodos Parker no hacen mesh con nodos con el firmware antiguo.** Actualiza todos los nodos de tu mesh.
- **Tu red de casa queda separada.** Los clientes de Freifunk no llegan a tu red privada.

## ¿Por qué Parker es más estable?

- **Menos tráfico de fondo.** Ya no hay una gran red compartida. El tráfico de otros lugares ya no llega a tu nodo.
- **Dos sitios:** Múnich (muc01) y Viena (vie01). Cada sitio tiene dos gateways. El nodo tiene un túnel a cada sitio.

![Dos sitios: Múnich activo, Viena en reserva, dos gateways cada uno](/assets/posts/2026-12-02-parker-two-sites.svg)

- El nodo comprueba el gateway de cada sitio **una vez por segundo**.
- Tras **3 respuestas perdidas**, pasa al segundo gateway del sitio.
- Si no responde ningún gateway de un sitio, el nodo usa el **otro sitio**.
- El nodo solo vuelve cuando el sitio está estable de nuevo (3 respuestas y al menos 10 segundos).
- **Compromiso consciente:** al cambiar de sitio, las conexiones IPv6 siguen. Las conexiones IPv4 empiezan de nuevo.

## ¿Qué es el Wi-Fi `muenchen.freifunk.net/encrypted`?

- Es la **misma red Freifunk** con radio cifrada. La tecnología se llama **OWE** (Wi-Fi Enhanced Open).
- **No necesitas contraseña.** La radio entre tu dispositivo y el nodo está cifrada igualmente.
- Este Wi-Fi está **siempre activo**. Solo lo emiten los routers con soporte de WPA3. Los routers pequeños solo emiten el Wi-Fi abierto.
- Tu dispositivo debe soportar OWE. Los dispositivos más antiguos no muestran este Wi-Fi o no se conectan. Usa entonces el Wi-Fi abierto.
- OWE solo cifra la radio. Sigue usando HTTPS para tus datos.
- Los nombres de Wi-Fi de las otras comunidades están en el [último artículo]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## ¿Está seguro mi dispositivo?

- Tu dispositivo recibe una **dirección IPv6 pública**. **Freifunk no bloquea conexiones IPv6 entrantes.** Deja activado el cortafuegos de tu dispositivo. Los dispositivos modernos lo tienen activado de fábrica.
- Las conexiones IPv4 entrantes no son posibles.

## Mi móvil dice «Sin Internet». ¿Qué hago?

1. **Conéctate de nuevo.** Apaga y enciende el Wi-Fi.
2. **Prueba sin VPN y sin tu propio ajuste de DNS.** Comprueba después si el problema sigue.
3. **¿Está el nodo en línea?** Búscalo en el [mapa](https://map.ffmuc.net/). Si está desconectado: revisa la corriente, los cables y tu router de Internet.
4. **¿Cortafuegos estricto o acceso de invitados de Fritz!Box?** Permite la salida por **UDP 40000**. Más información en las [FAQ de la wiki](https://ffmuc.net/wiki/knb:faq).
5. **No conectes a los puertos de cliente del nodo un dispositivo que reparta direcciones.** Otro router o tu red de casa en estos puertos LAN da direcciones incorrectas a los clientes. Entonces nada funciona.
6. **¿Sigue sin funcionar?** Recoge la información de depuración del nodo. Entra por SSH y escribe: `collect-debug-info > /tmp/debug-info.txt`. Envíanos el archivo **por mensaje directo** en el chat, no en público. Contiene los ajustes de tu nodo. Añade: nombre del nodo, hora del problema, dispositivo y sistema operativo.

## Preguntas y errores

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Informar de errores:** como issue en [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (sin el archivo de depuración)
- **Mapa:** [map.ffmuc.net](https://map.ffmuc.net/)

**Gracias** a todos los que nos enviáis vuestras preguntas. Este artículo nace de vuestras preguntas.

</section>

<section data-lang="ua" class="language-content" markdown="1">

**Коротко:** Багато вузлів тепер використовують нову прошивку **Parker** (поточна версія **v2026.11.3-parker15**). Parker будує мережу інакше, ніж класична прошивка: кожен вузол сам виконує маршрутизацію, IPv6 іде першим, а IPv4 передається через IPv6. Ви бачите це на своїх пристроях. Тому ви часто питаєте нас: «Чому мій телефон має лише IPv6?» або «Чи працює ще IPv4?». Ця стаття показує, що змінилося, чому ми так це побудували і що ви можете перевірити, якщо щось не працює.

Попередні статті: [Parker: експериментальні тести]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker стає стабільнішим]({% post_url 2026-11-21-parker-stabiler %}), [Parker після вихідних]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) і [Тестове коло зростає]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Як працює Parker

![Шлях ваших даних з Parker: пристрій, вузол, тунель, шлюз, Інтернет](/assets/posts/2026-12-02-parker-data-path.svg)

- **Кожен вузол — це маленький роутер.** Він має власну мережу для своїх клієнтів. Він сам роздає адреси.
- Вузол надсилає трафік через **зашифрований тунель** (WireGuard) до наших **шлюзів**. Шлюзи з'єднуються з Інтернетом.
- Ваші пристрої отримують **публічні IPv6-адреси**. Кожен вузол має власний IPv6-префікс для кожного майданчика.
- **IPv4 передається через IPv6.** Вузол перекладає IPv4 в IPv6 (CLAT). Шлюз перекладає назад в IPv4 (NAT64). Технічна назва — **464XLAT**.

## Чому мій телефон показує лише IPv6-адресу?

**Так і має бути.** Ваш телефон робить усе правильно.

- Вузол повідомляє сучасним пристроям: «Ця мережа працює і лише з IPv6». Для цього він надсилає DHCP-опцію 108 ([RFC 8925](https://www.rfc-editor.org/rfc/rfc8925)).
- iPhone, iPad, Mac, Android і нові версії Windows тоді самі вимикають IPv4.
- Ці пристрої мають **власний перекладач** (CLAT). Тому застосунки, яким потрібен IPv4, працюють далі.
- Деякі пристрої показують для цього адресу на кшталт `192.0.0.2`. Це теж нормально.

Наші IPv6-адреси починаються з **`2001:678:ed0:`** (Мюнхен) або **`2001:678:e68:`** (Відень). Часто ви бачите адреси обох майданчиків. Це нормально. Для нових з'єднань пристрій використовує адресу активного майданчика.

## Чому мій пристрій має адресу на кшталт 10.80.96.x?

- Старші пристрої також отримують від вузла **приватну IPv4-адресу** через DHCP. Адреса з діапазону `10.80.96.0/22`.
- **Кожен вузол Parker використовує цей діапазон.** Це не проблема: IPv4-адреса ніколи не залишає вузол. Вузол спочатку перекладає її в IPv6.
- У режимі заходу для великих подій діапазон більший (`/20`).

## Чи працює ще IPv4? Старі застосунки, ігри, VPN?

**Так.** Сайти й застосунки, які знають лише IPv4, працюють. VPN-застосунки та ігри теж працюють нормально. Є такі обмеження:

- **Немає вхідних IPv4-з'єднань.** Переадресація портів або власний сервер через IPv4 не працюють. Зі старою прошивкою було так само (NAT).
- **Багато користувачів ділять одну публічну IPv4-адресу.** Тому деякі сайти частіше показують капчу.
- **Зміна майданчика:** IPv4-з'єднання на короткий час обриваються і починаються знову. Ваша публічна IPv4-адреса змінюється. IPv6-з'єднання працюють далі.
- **Великі IPv4-пінги:** `ping` через IPv4 з дуже великими пакетами (наприклад, `ping -s 1400`) не отримує відповіді. Це не стосується застосунків з TCP або UDP.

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

- **Вузли Parker не утворюють mesh з вузлами зі старою прошивкою.** Оновіть усі вузли у вашому mesh.
- **Ваша домашня мережа залишається окремою.** Клієнти Freifunk не мають доступу до вашої приватної мережі.

## Чому Parker стабільніший?

- **Менше фонового трафіку.** Великої спільної мережі більше немає. Трафік інших місць більше не приходить до вашого вузла.
- **Два майданчики:** Мюнхен (muc01) і Відень (vie01). Кожен майданчик має два шлюзи. Вузол має по одному тунелю до кожного майданчика.

![Два майданчики: Мюнхен активний, Відень у резерві, по два шлюзи](/assets/posts/2026-12-02-parker-two-sites.svg)

- Вузол перевіряє шлюз кожного майданчика **раз на секунду**.
- Після **3 пропущених відповідей** він переходить на другий шлюз майданчика.
- Якщо не відповідає жоден шлюз майданчика, вузол використовує **інший майданчик**.
- Вузол повертається лише тоді, коли майданчик знову стабільний (3 відповіді і щонайменше 10 секунд).
- **Свідомий компроміс:** при зміні майданчика IPv6-з'єднання працюють далі. IPv4-з'єднання починаються знову.

## Що таке Wi-Fi `muenchen.freifunk.net/encrypted`?

- Це **та сама мережа Freifunk** із зашифрованим радіоканалом. Технологія називається **OWE** (Wi-Fi Enhanced Open).
- **Пароль не потрібен.** Радіоканал між вашим пристроєм і вузлом усе одно зашифрований.
- Ця мережа Wi-Fi **завжди увімкнена**. Її транслюють лише роутери з підтримкою WPA3. Маленькі роутери транслюють лише відкриту мережу.
- Ваш пристрій має підтримувати OWE. Старші пристрої не показують цю мережу або не підключаються. Тоді використовуйте відкриту мережу.
- OWE шифрує лише радіоканал. Для ваших даних і далі використовуйте HTTPS.
- Назви Wi-Fi інших спільнот є в [попередній статті]({% post_url 2026-11-29-parker-testkreis-waechst %}).

## Чи захищений мій пристрій?

- Ваш пристрій отримує **публічну IPv6-адресу**. **Freifunk не блокує вхідні IPv6-з'єднання.** Залиште брандмауер вашого пристрою увімкненим. На сучасних пристроях він увімкнений за замовчуванням.
- Вхідні IPv4-з'єднання неможливі.

## Мій телефон пише «Немає Інтернету». Що робити?

1. **Підключіться знову.** Вимкніть і знову увімкніть Wi-Fi.
2. **Перевірте без VPN і без власних налаштувань DNS.** Потім перевірте, чи проблема залишилась.
3. **Чи вузол онлайн?** Знайдіть його на [карті](https://map.ffmuc.net/). Якщо він офлайн: перевірте живлення, кабелі та ваш інтернет-роутер.
4. **Суворий брандмауер або гостьовий доступ Fritz!Box?** Дозвольте вихідний **UDP 40000**. Більше — у [FAQ у вікі](https://ffmuc.net/wiki/knb:faq).
5. **Не підключайте до клієнтських портів вузла пристрій, який сам роздає адреси.** Інший роутер або ваша домашня мережа на цих LAN-портах дає клієнтам неправильні адреси. Тоді нічого не працює.
6. **Усе ще не працює?** Зберіть налагоджувальну інформацію вузла. Увійдіть через SSH і введіть: `collect-debug-info > /tmp/debug-info.txt`. Надішліть нам файл **особистим повідомленням** у чаті, не публічно. Він містить налаштування вашого вузла. Додайте: назву вузла, час проблеми, пристрій і операційну систему.

## Питання та помилки

- **Чат:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Повідомити про помилку:** як issue у [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues) (без налагоджувального файлу)
- **Карта:** [map.ffmuc.net](https://map.ffmuc.net/)

**Дякуємо** всім, хто надсилає нам свої питання. Ця стаття виросла з ваших питань.

</section>
