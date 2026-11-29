---
layout: posts
title: "Parker: Der Testkreis wächst. Neue SSID, neues Mesh, ein VPN-Port"
date: 2026-11-29 10:00:00 +0100
categories: freifunkmuc firmware
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

**Kurz gesagt:** Parker hat jetzt eine releasefähige Version: **v2026.11.2-parker12**. Darum machen wir den Testkreis größer. Einige Knoten mit der alten Firmware bekommen Parker jetzt automatisch. Das passiert in Gruppen. Mit Parker ändern sich die **Münchner SSID**, die **Mesh-ID** und der **VPN-Port**. Lies diesen Beitrag, bevor du Knoten von Hand aktualisierst.

Frühere Beiträge: [Parker: experimentelle Tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker wird stabiler]({% post_url 2026-11-21-parker-stabiler %}) und [Parker nach dem Wochenende]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## Der Testkreis wächst

- **firmware.ffmuc.net prüft die Firmware-Version** des Knotens. Danach entscheidet der Server, welches Image der Knoten bekommt.
- **Einige Knoten mit der alten Firmware bekommen Parker, in Gruppen.** Eine Freigabeliste (Canary) legt fest, welche Knoten Parker bekommen. Alle anderen Knoten behalten die alte Firmware. Wir machen die Liste Schritt für Schritt größer.
- **Wann?** Der Knoten sucht jede Nacht zwischen 04:00 und 05:00 Uhr nach Updates. Ist der Knoten nachts oft aus, installiert er das Update später in einem stündlichen Ersatz-Lauf (Fallback).
- **Der Knoten behält seine Einstellungen:** Name, Standort, Kontakt, Domäne, Mesh-VPN an oder aus, Bandbreitenlimit und Mesh über Kabel. Er behält auch seinen WireGuard-Schlüssel.
- **Du musst nichts tun.** Lass den Autoupdater an.

## Normale Update-Kanäle

- Parker nutzt jetzt die normalen Kanäle **stable**, **testing** und **experimental**. Der Autoupdater hat keinen eigenen Kanal `parker` mehr.
- Knoten auf dem alten Kanal `parker` wechseln beim Update automatisch auf **experimental**.
- Alle anderen Knoten behalten ihren Kanal.

## SSIDs: München hat nur noch eine SSID

Bisher hatte jede Münchner Domäne eine eigene SSID, zum Beispiel `muenchen.freifunk.net/muc_sued`. Mit Parker gibt es in München **eine SSID: `muenchen.freifunk.net`**. Dazu kommt die verschlüsselte SSID **`muenchen.freifunk.net/encrypted`**.

Die anderen Communitys behalten ihre eigene SSID. Die Tabelle unten zeigt alle SSIDs.

- Die 14 Münchner Domänen werden **eine Domäne**. Die alten Domänen-Codes funktionieren weiter. Du musst die Domäne nicht ändern.
- Die verschlüsselte SSID nutzt **OWE**. Sie ist immer an und hat kein Passwort. Nur Router mit Unterstützung für MFP (Management Frame Protection) senden sie. Kleine Router senden nur die offene SSID.
- In München ändert sich der Name der SSID. Geräte, die nur die alte SSID kennen, musst du **einmal neu verbinden**.

Alle Communitys mit Parker:

| Community | SSID bisher | SSID mit Parker | Verschlüsselte SSID |
|---|---|---|---|
| München | `muenchen.freifunk.net/<Domäne>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | keine |
| Bachtal | `@Bachtal` | `@Bachtal` | keine |

In Donau-Ries werden die 3 Domänen (Mitte, Nordwest, Süd) eine Domäne. In Wertingen werden die 2 Domänen (City, Events) eine Domäne.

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

## Fragen und Fehler

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Fehler melden:** als Issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Karte der Parker-Knoten:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Danke

**Danke an alle Tester und Knotenbetreiber.** Ohne euch wäre Parker nicht so weit!

</section>

<section data-lang="en" class="language-content" markdown="1">

## Parker: the test circle grows. New SSID, new mesh, one VPN port

**In short:** Parker now has a release-ready version: **v2026.11.2-parker12**. For this reason, we make the test circle larger. Some nodes with the old firmware now get Parker automatically. This happens in batches. With Parker, the **Munich SSID**, the **mesh ID** and the **VPN port** change. Read this post before you update nodes by hand.

Earlier posts: [Parker: experimental tests]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker is getting more stable]({% post_url 2026-11-21-parker-stabiler %}) and [Parker after the weekend]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## The test circle grows

- **firmware.ffmuc.net checks the firmware version** of the node. Then the server decides which image the node gets.
- **Some nodes with the old firmware get Parker, in batches.** An allowlist (canary) sets which nodes get Parker. All other nodes keep the old firmware. We make the list larger step by step.
- **When?** The node looks for updates every night between 04:00 and 05:00. If the node is often off at night, it installs the update later in an hourly fallback run.
- **The node keeps its settings:** name, location, contact, domain, mesh VPN on or off, bandwidth limit and mesh over cable. It also keeps its WireGuard key.
- **You do not have to do anything.** Keep the autoupdater on.

## Normal update channels

- Parker now uses the normal channels **stable**, **testing** and **experimental**. The autoupdater has no separate `parker` channel anymore.
- Nodes on the old `parker` channel move to **experimental** automatically during the update.
- All other nodes keep their channel.

## SSIDs: Munich has only one SSID

Until now, each Munich domain had its own SSID, for example `muenchen.freifunk.net/muc_sued`. With Parker, Munich has **one SSID: `muenchen.freifunk.net`**. There is also the encrypted SSID **`muenchen.freifunk.net/encrypted`**.

The other communities keep their own SSID. The table below shows all SSIDs.

- The 14 Munich domains become **one domain**. The old domain codes continue to work. You do not have to change the domain.
- The encrypted SSID uses **OWE**. It is always on and has no password. Only routers that support MFP (Management Frame Protection) send it. Small routers send only the open SSID.
- In Munich, the name of the SSID changes. Devices that know only the old SSID must **connect again once**.

All communities with Parker:

| Community | SSID before | SSID with Parker | Encrypted SSID |
|---|---|---|---|
| Munich | `muenchen.freifunk.net/<domain>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | none |
| Bachtal | `@Bachtal` | `@Bachtal` | none |

In Donau-Ries, the 3 domains (Mitte, Nordwest, Süd) become one domain. In Wertingen, the 2 domains (City, Events) become one domain.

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

## Questions and bugs

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Report bugs:** as an issue in [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Map of Parker nodes:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Thank you

**Thank you to all testers and node owners.** Without you, Parker would not be this far!

</section>

<section data-lang="fr" class="language-content" markdown="1">

## Parker : le cercle de test s'agrandit. Nouveau SSID, nouveau mesh, un seul port VPN

**En bref :** Parker a maintenant une version prête pour la publication : **v2026.11.2-parker12**. C'est pourquoi nous agrandissons le cercle de test. Certains nœuds avec l'ancien firmware reçoivent maintenant Parker automatiquement. Cela se fait par groupes. Avec Parker, le **SSID de Munich**, l'**ID mesh** et le **port VPN** changent. Lisez cet article avant de mettre à jour des nœuds à la main.

Articles précédents : [Parker : tests expérimentaux]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker devient plus stable]({% post_url 2026-11-21-parker-stabiler %}) et [Parker après le week-end]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## Le cercle de test s'agrandit

- **firmware.ffmuc.net vérifie la version du firmware** du nœud. Ensuite, le serveur choisit l'image que le nœud reçoit.
- **Certains nœuds avec l'ancien firmware reçoivent Parker, par groupes.** Une liste d'autorisation (canary) définit les nœuds qui reçoivent Parker. Tous les autres nœuds gardent l'ancien firmware. Nous agrandissons la liste pas à pas.
- **Quand ?** Le nœud cherche des mises à jour chaque nuit entre 04h00 et 05h00. Si le nœud est souvent éteint la nuit, il installe la mise à jour plus tard, lors d'un passage de secours (fallback) toutes les heures.
- **Le nœud garde ses réglages :** nom, position, contact, domaine, VPN mesh activé ou non, limite de bande passante et mesh par câble. Il garde aussi sa clé WireGuard.
- **Vous n'avez rien à faire.** Laissez l'autoupdater activé.

## Canaux de mise à jour normaux

- Parker utilise maintenant les canaux normaux **stable**, **testing** et **experimental**. L'autoupdater n'a plus de canal `parker` séparé.
- Les nœuds sur l'ancien canal `parker` passent automatiquement à **experimental** lors de la mise à jour.
- Tous les autres nœuds gardent leur canal.

## SSID : Munich n'a plus qu'un seul SSID

Avant, chaque domaine de Munich avait son propre SSID, par exemple `muenchen.freifunk.net/muc_sued`. Avec Parker, Munich a **un seul SSID : `muenchen.freifunk.net`**. Il y a aussi le SSID chiffré **`muenchen.freifunk.net/encrypted`**.

Les autres communautés gardent leur propre SSID. Le tableau ci-dessous montre tous les SSID.

- Les 14 domaines de Munich deviennent **un seul domaine**. Les anciens codes de domaine fonctionnent toujours. Vous n'avez pas à changer le domaine.
- Le SSID chiffré utilise **OWE**. Il est toujours activé et n'a pas de mot de passe. Seuls les routeurs compatibles MFP (Management Frame Protection) l'émettent. Les petits routeurs émettent seulement le SSID ouvert.
- À Munich, le nom du SSID change. Les appareils qui connaissent seulement l'ancien SSID doivent **se connecter à nouveau une fois**.

Toutes les communautés avec Parker :

| Communauté | SSID avant | SSID avec Parker | SSID chiffré |
|---|---|---|---|
| Munich | `muenchen.freifunk.net/<domaine>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | aucun |
| Bachtal | `@Bachtal` | `@Bachtal` | aucun |

À Donau-Ries, les 3 domaines (Mitte, Nordwest, Süd) deviennent un seul domaine. À Wertingen, les 2 domaines (City, Events) deviennent un seul domaine.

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

## Questions et bugs

- **Chat :** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Signaler un bug :** comme issue dans [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Carte des nœuds Parker :** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Merci

**Merci à tous les testeurs et propriétaires de nœuds.** Sans vous, Parker ne serait pas aussi avancé !

</section>

<section data-lang="es" class="language-content" markdown="1">

## Parker: el círculo de pruebas crece. Nuevo SSID, nuevo mesh, un solo puerto VPN

**En resumen:** Parker tiene ahora una versión lista para publicar: **v2026.11.2-parker12**. Por eso ampliamos el círculo de pruebas. Algunos nodos con el firmware antiguo reciben ahora Parker de forma automática. Esto ocurre por grupos. Con Parker cambian el **SSID de Múnich**, el **ID de mesh** y el **puerto VPN**. Lee este artículo antes de actualizar nodos a mano.

Artículos anteriores: [Parker: pruebas experimentales]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker es más estable]({% post_url 2026-11-21-parker-stabiler %}) y [Parker después del fin de semana]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## El círculo de pruebas crece

- **firmware.ffmuc.net comprueba la versión del firmware** del nodo. Después, el servidor decide qué imagen recibe el nodo.
- **Algunos nodos con el firmware antiguo reciben Parker, por grupos.** Una lista de permitidos (canary) define qué nodos reciben Parker. Todos los demás nodos conservan el firmware antiguo. Hacemos la lista más grande paso a paso.
- **¿Cuándo?** El nodo busca actualizaciones cada noche entre las 04:00 y las 05:00. Si el nodo está apagado a menudo por la noche, instala la actualización más tarde en una ejecución de respaldo (fallback) cada hora.
- **El nodo conserva su configuración:** nombre, ubicación, contacto, dominio, VPN de mesh activada o no, límite de ancho de banda y mesh por cable. También conserva su clave WireGuard.
- **No tienes que hacer nada.** Deja el autoupdater activado.

## Canales de actualización normales

- Parker usa ahora los canales normales **stable**, **testing** y **experimental**. El autoupdater ya no tiene un canal `parker` propio.
- Los nodos en el antiguo canal `parker` pasan automáticamente a **experimental** durante la actualización.
- Todos los demás nodos conservan su canal.

## SSID: Múnich tiene un solo SSID

Hasta ahora, cada dominio de Múnich tenía su propio SSID, por ejemplo `muenchen.freifunk.net/muc_sued`. Con Parker, Múnich tiene **un solo SSID: `muenchen.freifunk.net`**. Además está el SSID cifrado **`muenchen.freifunk.net/encrypted`**.

Las otras comunidades conservan su propio SSID. La tabla de abajo muestra todos los SSID.

- Los 14 dominios de Múnich pasan a ser **un solo dominio**. Los códigos de dominio antiguos siguen funcionando. No tienes que cambiar el dominio.
- El SSID cifrado usa **OWE**. Siempre está activado y no tiene contraseña. Solo los routers compatibles con MFP (Management Frame Protection) lo emiten. Los routers pequeños emiten solo el SSID abierto.
- En Múnich, el nombre del SSID cambia. Los dispositivos que solo conocen el SSID antiguo deben **conectarse de nuevo una vez**.

Todas las comunidades con Parker:

| Comunidad | SSID antes | SSID con Parker | SSID cifrado |
|---|---|---|---|
| Múnich | `muenchen.freifunk.net/<dominio>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | ninguno |
| Bachtal | `@Bachtal` | `@Bachtal` | ninguno |

En Donau-Ries, los 3 dominios (Mitte, Nordwest, Süd) pasan a ser un solo dominio. En Wertingen, los 2 dominios (City, Events) pasan a ser un solo dominio.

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

## Preguntas y errores

- **Chat:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Informar de errores:** como issue en [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Mapa de nodos Parker:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Gracias

**Gracias a todos los testers y propietarios de nodos.** ¡Sin vosotros, Parker no habría llegado tan lejos!

</section>

<section data-lang="ua" class="language-content" markdown="1">

## Parker: коло тестування зростає. Новий SSID, новий mesh, один порт VPN

**Коротко:** Parker тепер має версію, готову до релізу: **v2026.11.2-parker12**. Тому ми розширюємо коло тестування. Деякі вузли зі старою прошивкою тепер отримують Parker автоматично. Це відбувається групами. З Parker змінюються **мюнхенський SSID**, **ID mesh** і **порт VPN**. Прочитайте цей допис, перш ніж оновлювати вузли вручну.

Попередні дописи: [Parker: експериментальні тести]({% post_url 2026-11-18-parker-experimentelle-tests %}), [Parker стає стабільнішим]({% post_url 2026-11-21-parker-stabiler %}) і [Parker після вихідних]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}).

## Коло тестування зростає

- **firmware.ffmuc.net перевіряє версію прошивки** вузла. Потім сервер вирішує, який образ отримає вузол.
- **Деякі вузли зі старою прошивкою отримують Parker, групами.** Список дозволених вузлів (canary) визначає, які вузли отримують Parker. Усі інші вузли залишаються на старій прошивці. Ми збільшуємо список крок за кроком.
- **Коли?** Вузол шукає оновлення щоночі між 04:00 і 05:00. Якщо вузол часто вимкнений уночі, він встановить оновлення пізніше під час щогодинного резервного запуску (fallback).
- **Вузол зберігає свої налаштування:** ім'я, місце, контакт, домен, mesh VPN увімкнений чи ні, обмеження швидкості і mesh через кабель. Він також зберігає свій ключ WireGuard.
- **Вам нічого не треба робити.** Залиште autoupdater увімкненим.

## Звичайні канали оновлень

- Parker тепер використовує звичайні канали **stable**, **testing** і **experimental**. В autoupdater більше немає окремого каналу `parker`.
- Вузли на старому каналі `parker` під час оновлення автоматично переходять на **experimental**.
- Усі інші вузли залишаються на своєму каналі.

## SSID: Мюнхен має лише один SSID

Раніше кожен мюнхенський домен мав свій SSID, наприклад `muenchen.freifunk.net/muc_sued`. З Parker Мюнхен має **один SSID: `muenchen.freifunk.net`**. Також є зашифрований SSID **`muenchen.freifunk.net/encrypted`**.

Інші спільноти зберігають свій власний SSID. Таблиця нижче показує всі SSID.

- 14 мюнхенських доменів стають **одним доменом**. Старі коди доменів працюють далі. Змінювати домен не потрібно.
- Зашифрований SSID використовує **OWE**. Він завжди увімкнений і не має пароля. Його передають лише роутери з підтримкою MFP (Management Frame Protection). Малі роутери передають лише відкритий SSID.
- У Мюнхені назва SSID змінюється. Пристрої, які знають лише старий SSID, треба **один раз підключити знову**.

Усі спільноти з Parker:

| Спільнота | SSID раніше | SSID з Parker | Зашифрований SSID |
|---|---|---|---|
| Мюнхен | `muenchen.freifunk.net/<домен>` | `muenchen.freifunk.net` | `muenchen.freifunk.net/encrypted` |
| Donau-Ries | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries` | `Freifunk-Donau-Ries/encrypted` |
| Wertingen | `wertingen.freifunk.net` | `wertingen.freifunk.net` | `wertingen.freifunk.net/encrypted` |
| Dillingen | `freifunk-dillingen-donau.de` | `freifunk-dillingen-donau.de` | немає |
| Bachtal | `@Bachtal` | `@Bachtal` | немає |

У Donau-Ries 3 домени (Mitte, Nordwest, Süd) стають одним доменом. У Wertingen 2 домени (City, Events) стають одним доменом.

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

## Питання і помилки

- **Чат:** [Projekt Parker - L3-routed APs](https://chat.ffmuc.net/freifunk/channels/projekt---l3-routed-aps)
- **Повідомити про помилку:** як issue в [freifunkMUC/site-ffm](https://github.com/freifunkMUC/site-ffm/issues)
- **Карта вузлів Parker:** [map-parker.ffmuc.net](https://map-parker.ffmuc.net/)

## Дякуємо

**Дякуємо всім тестувальникам і власникам вузлів.** Без вас Parker не зайшов би так далеко!

</section>
