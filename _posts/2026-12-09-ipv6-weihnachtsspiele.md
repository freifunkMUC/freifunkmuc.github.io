---
layout: posts
title: "Schneeflocken per Ping: zwei Weihnachtsspiele mit IPv6"
date: 2026-12-09 12:00:00 +0100
categories: freifunkmuc
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

*Draußen wird es früh dunkel, die Lichterketten leuchten, und im Netz liegt ein bisschen Schnee in der Luft.* 🎄

**Kurz gesagt:** Zum Advent haben wir etwas Kleines, Festliches und Nerdiges gebaut: zwei Weihnachtsspiele, die ihr mit **IPv6-Pings** spielt. Ihr braucht nur ein Gerät mit IPv6 und ein Terminal.

Wir unterstützen IPv6 sehr. **Jeder Client im Freifunk München hat IPv6**, auch mit der klassischen Firmware. Darum kann jeder in unserem WLAN mitspielen. Unsere neue Firmware **Parker** geht den nächsten Schritt: **IPv6 zuerst**. Moderne Geräte nutzen nur noch IPv6 (IPv6-mostly, DHCP-Option 108), und IPv4 läuft nur noch über IPv6 (464XLAT und NAT64). Mehr zu Parker: [Parker einfach erklärt]({% post_url 2026-12-02-parker-einfach-erklaert %}) und [1000 Knoten mit Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: Schneeflocken fallen über das Bild der Webcam](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

Auf **[christmas.ffmuc.net](https://christmas.ffmuc.net)** seht ihr eine Live-Webcam. Jeder Ping an eine Adresse in `2001:678:ed0:1224::/64` lässt eine **Schneeflocke** über das Bild fallen. Die Adresse bestimmt den Ort und die Art der Flocke.

Die Webcam hängt am **Silo** beim Heimstettener See. Das Silo ist der wichtigste Knotenpunkt unseres **Wireless Backbone**. Die Webcam ist komplett über das Backbone angebunden: über 60-GHz-Richtfunk. Den Silo-Knoten seht ihr [auf der Karte](https://map.ffmuc.net/#/en/map/e43883225c99). Den Verkehr im Backbone seht ihr live in der [Statistik](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

- Der Schnee bleibt liegen und wird höher.
- Er treibt mit dem echten Wind. In Sonne und Wärme schmilzt er (Live-Wetter).
- Manchmal rutscht eine **Lawine** ab.

Die Seite zeigt euch den Ping-Befehl für euer Betriebssystem.

## Freifunk Weihnachts-Puzzle

[![Freifunk Weihnachts-Puzzle: Schiebepuzzle mit Ping-Befehlen](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

Auf **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** löst ihr **alle zusammen** ein Schiebepuzzle. Mit einem Ping stimmt ihr über den nächsten Zug ab. Jede Richtung hat eine eigene Adresse: `::1` bis `::4` in `2001:678:ed0:1224::/64`.

- Wir zählen die Stimmen pro **/64-Netz**.
- Jeden Adventstag gibt es ein Teil eines großen Weihnachtsbilds. Am **24. Dezember** ist das Bild fertig.
- Verpasste Tage könnt ihr später lösen.
- Eine **Rangliste** zeigt, welcher Provider am meisten hilft.

## Warum Pings?

Jede Schneeflocke und jede Stimme ist ein einzelnes ICMPv6-Echo-Request-Paket. Mit IPv6 hat **jedes Gerät eine eigene, erreichbare Adresse**. Ein Ping erreicht genau eine Adresse. Wir brauchen keine NAT-Tricks. Die Spiele zeigen das auf eine lustige Art.

Die Idee kommt von [jinglepings.com](https://jinglepings.com/). Danke dafür!

**Probiert es aus:** Pingt mit, und prüft dabei euer eigenes IPv6. Beide Seiten gibt es auf Deutsch und Englisch.

Wir wünschen euch eine schöne Adventszeit, frohe Weihnachten und viele Pakete, die ankommen. 🎁❄️

</section>

<section data-lang="en" class="language-content" markdown="1">

*It gets dark early, the fairy lights are on, and there is a bit of snow in the network.* 🎄

**In short:** For Advent we built something small, festive and nerdy: two Christmas games that you play with **IPv6 pings**. You only need a device with IPv6 and a terminal.

We strongly support IPv6. **Every client on Freifunk München has IPv6**, also with the classic firmware. So everyone on our Wi-Fi can play. Our new firmware **Parker** takes the next step: **IPv6 first**. Modern devices use only IPv6 (IPv6-mostly, DHCP option 108), and IPv4 travels only over IPv6 (464XLAT and NAT64). More about Parker: [Parker explained simply]({% post_url 2026-12-02-parker-einfach-erklaert %}) and [1000 nodes on Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: snowflakes fall over the webcam picture](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

On **[christmas.ffmuc.net](https://christmas.ffmuc.net)** you see a live webcam. Each ping to an address in `2001:678:ed0:1224::/64` makes a **snowflake** fall over the picture. The address chooses the position and the style of the flake.

The webcam is on the **silo** near Lake Heimstetten. The silo is the main hop of our **wireless backbone**. The webcam connects fully through the backbone: over 60 GHz radio links. You can see the silo node [on the map](https://map.ffmuc.net/#/en/map/e43883225c99). You can see the live backbone traffic in our [statistics](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

- The snow stays and piles up.
- It drifts with the real wind. It melts in sun and warmth (live weather).
- Sometimes an **avalanche** slides down.

The page shows the ping command for your operating system.

## Freifunk Christmas Puzzle

[![Freifunk Christmas Puzzle: sliding puzzle with ping commands](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

On **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** you solve a sliding puzzle **all together**. With a ping you vote for the next move. Each direction has its own address: `::1` to `::4` in `2001:678:ed0:1224::/64`.

- We count the votes per **/64 network**.
- Every Advent day gives one part of a big Christmas picture. On **24 December** the picture is complete.
- You can solve missed days later.
- A **leaderboard** shows which provider helps most.

## Why pings?

Each snowflake and each vote is one ICMPv6 echo request packet. With IPv6, **every device has its own reachable address**. A ping reaches one specific address. We need no NAT tricks. The games show this in a fun way.

The idea comes from [jinglepings.com](https://jinglepings.com/). Thank you!

**Try it:** Ping along, and check your own IPv6. Both pages are in German and English.

We wish you a cosy Advent, a merry Christmas and many packets that arrive. 🎁❄️

</section>

<section data-lang="fr" class="language-content" markdown="1">

*La nuit tombe tôt, les guirlandes brillent, et il y a un peu de neige dans le réseau.* 🎄

**En bref :** Pour l'Avent, nous avons créé quelque chose de petit, festif et geek : deux jeux de Noël auxquels vous jouez avec des **pings IPv6**. Il vous faut seulement un appareil avec IPv6 et un terminal.

Nous soutenons fortement IPv6. **Chaque client de Freifunk München a IPv6**, aussi avec le firmware classique. Donc tout le monde sur notre Wi-Fi peut jouer. Notre nouveau firmware **Parker** fait le pas suivant : **IPv6 d'abord**. Les appareils modernes utilisent uniquement IPv6 (IPv6-mostly, option DHCP 108), et IPv4 passe uniquement par IPv6 (464XLAT et NAT64). Plus sur Parker : [Parker expliqué simplement]({% post_url 2026-12-02-parker-einfach-erklaert %}) et [1000 nœuds avec Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings : des flocons tombent sur l'image de la webcam](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

Sur **[christmas.ffmuc.net](https://christmas.ffmuc.net)** vous voyez une webcam en direct. Chaque ping vers une adresse dans `2001:678:ed0:1224::/64` fait tomber un **flocon de neige** sur l'image. L'adresse choisit la position et le style du flocon.

La webcam est sur le **silo** près du lac de Heimstetten. Le silo est le nœud principal de notre **backbone sans fil**. La webcam est connectée entièrement par ce backbone : par des liaisons radio à 60 GHz. Vous pouvez voir le nœud du silo [sur la carte](https://map.ffmuc.net/#/en/map/e43883225c99). Vous pouvez voir le trafic du backbone en direct dans nos [statistiques](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

- La neige reste et s'accumule.
- Elle dérive avec le vrai vent. Elle fond au soleil et à la chaleur (météo en direct).
- Parfois, une **avalanche** glisse.

La page montre la commande ping pour votre système.

## Puzzle de Noël Freifunk

[![Puzzle de Noël Freifunk : taquin avec des commandes ping](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

Sur **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** vous résolvez un taquin **tous ensemble**. Avec un ping, vous votez pour le prochain coup. Chaque direction a sa propre adresse : `::1` à `::4` dans `2001:678:ed0:1224::/64`.

- Nous comptons les votes par **réseau /64**.
- Chaque jour de l'Avent donne une partie d'une grande image de Noël. Le **24 décembre**, l'image est complète.
- Vous pouvez résoudre les jours manqués plus tard.
- Un **classement** montre quel fournisseur d'accès aide le plus.

## Pourquoi des pings ?

Chaque flocon et chaque vote est un seul paquet ICMPv6 echo request. Avec IPv6, **chaque appareil a sa propre adresse joignable**. Un ping atteint une adresse précise. Nous n'avons pas besoin d'astuces NAT. Les jeux le montrent de façon amusante.

L'idée vient de [jinglepings.com](https://jinglepings.com/). Merci !

**Essayez :** Pinguez avec nous et vérifiez votre propre IPv6. Les deux pages existent en allemand et en anglais.

Nous vous souhaitons un bel Avent, un joyeux Noël et beaucoup de paquets qui arrivent. 🎁❄️

</section>

<section data-lang="es" class="language-content" markdown="1">

*Anochece pronto, las luces de Navidad brillan y hay un poco de nieve en la red.* 🎄

**En resumen:** Para el Adviento hemos creado algo pequeño, festivo y friki: dos juegos de Navidad que se juegan con **pings IPv6**. Solo necesitas un dispositivo con IPv6 y una terminal.

Apoyamos mucho IPv6. **Cada cliente de Freifunk München tiene IPv6**, también con el firmware clásico. Por eso todos en nuestro wifi pueden jugar. Nuestro nuevo firmware **Parker** da el siguiente paso: **IPv6 primero**. Los dispositivos modernos usan solo IPv6 (IPv6-mostly, opción DHCP 108), e IPv4 viaja solo sobre IPv6 (464XLAT y NAT64). Más sobre Parker: [Parker explicado fácil]({% post_url 2026-12-02-parker-einfach-erklaert %}) y [1000 nodos con Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: copos de nieve caen sobre la imagen de la webcam](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

En **[christmas.ffmuc.net](https://christmas.ffmuc.net)** ves una webcam en directo. Cada ping a una dirección en `2001:678:ed0:1224::/64` hace caer un **copo de nieve** sobre la imagen. La dirección elige la posición y el estilo del copo.

La webcam está en el **silo** junto al lago de Heimstetten. El silo es el nodo principal de nuestra **red troncal inalámbrica** (wireless backbone). La webcam se conecta por completo a través de esta red: por radioenlaces de 60 GHz. Puedes ver el nodo del silo [en el mapa](https://map.ffmuc.net/#/en/map/e43883225c99). Puedes ver el tráfico de la red troncal en directo en nuestras [estadísticas](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

- La nieve se queda y se acumula.
- Se mueve con el viento real. Se derrite con sol y calor (tiempo en directo).
- A veces cae un **alud**.

La página muestra el comando ping para tu sistema operativo.

## Puzle de Navidad Freifunk

[![Puzle de Navidad Freifunk: puzle deslizante con comandos ping](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

En **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** resolvéis un puzle deslizante **todos juntos**. Con un ping votas el siguiente movimiento. Cada dirección tiene su propia dirección IP: `::1` a `::4` en `2001:678:ed0:1224::/64`.

- Contamos los votos por **red /64**.
- Cada día de Adviento da una parte de una gran imagen de Navidad. El **24 de diciembre** la imagen está completa.
- Puedes resolver los días perdidos más tarde.
- Una **clasificación** muestra qué proveedor ayuda más.

## ¿Por qué pings?

Cada copo y cada voto es un solo paquete ICMPv6 echo request. Con IPv6, **cada dispositivo tiene su propia dirección alcanzable**. Un ping llega a una dirección concreta. No necesitamos trucos de NAT. Los juegos lo muestran de forma divertida.

La idea viene de [jinglepings.com](https://jinglepings.com/). ¡Gracias!

**Pruébalo:** Haz ping con nosotros y comprueba tu propio IPv6. Las dos páginas están en alemán e inglés.

Os deseamos un bonito Adviento, una feliz Navidad y muchos paquetes que llegan. 🎁❄️

</section>

<section data-lang="ua" class="language-content" markdown="1">

*Рано темніє, світяться гірлянди, а в мережі вже трохи пахне снігом.* 🎄

**Коротко:** До Адвенту ми зробили щось маленьке, святкове і трохи гіківське: дві різдвяні гри, у які грають за допомогою **IPv6-пінгів**. Вам потрібен лише пристрій з IPv6 і термінал.

Ми дуже підтримуємо IPv6. **Кожен клієнт Freifunk München має IPv6**, також з класичною прошивкою. Тому кожен у нашій Wi-Fi-мережі може грати. Наша нова прошивка **Parker** робить наступний крок: **IPv6 перш за все**. Сучасні пристрої використовують лише IPv6 (IPv6-mostly, опція DHCP 108), а IPv4 передається лише через IPv6 (464XLAT і NAT64). Більше про Parker: [Parker простими словами]({% post_url 2026-12-02-parker-einfach-erklaert %}) і [1000 вузлів з Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: сніжинки падають на зображення вебкамери](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

На **[christmas.ffmuc.net](https://christmas.ffmuc.net)** ви бачите вебкамеру в реальному часі. Кожен пінг на адресу в `2001:678:ed0:1224::/64` змушує **сніжинку** впасти на зображення. Адреса визначає місце і вигляд сніжинки.

Вебкамера висить на **силосній вежі** біля озера Гаймштеттен. Ця вежа є головним вузлом нашої **бездротової магістралі** (wireless backbone). Вебкамера повністю підключена через цю магістраль: радіоканалами 60 ГГц. Вузол на вежі можна побачити [на карті](https://map.ffmuc.net/#/en/map/e43883225c99). Трафік магістралі в реальному часі можна побачити в нашій [статистиці](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

- Сніг залишається і накопичується.
- Він рухається зі справжнім вітром. Він тане на сонці та в теплі (погода в реальному часі).
- Іноді сходить **лавина**.

Сторінка показує команду ping для вашої операційної системи.

## Різдвяний пазл Freifunk

[![Різдвяний пазл Freifunk: пазл-п'ятнашки з командами ping](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

На **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** ви розв'язуєте пазл-п'ятнашки **всі разом**. Пінгом ви голосуєте за наступний хід. Кожен напрямок має свою адресу: `::1` до `::4` у `2001:678:ed0:1224::/64`.

- Ми рахуємо голоси для кожної **мережі /64**.
- Кожен день Адвенту дає одну частину великої різдвяної картини. **24 грудня** картина завершена.
- Пропущені дні можна розв'язати пізніше.
- **Таблиця лідерів** показує, який провайдер допомагає найбільше.

## Чому пінги?

Кожна сніжинка і кожен голос — це один пакет ICMPv6 echo request. З IPv6 **кожен пристрій має власну досяжну адресу**. Пінг досягає однієї конкретної адреси. Нам не потрібні трюки з NAT. Ігри показують це весело.

Ідея походить від [jinglepings.com](https://jinglepings.com/). Дякуємо!

**Спробуйте:** Пінгуйте разом з нами і перевірте своє IPv6. Обидві сторінки є німецькою та англійською мовами.

Бажаємо вам затишного Адвенту, веселого Різдва і багато пакетів, які доходять. 🎁❄️

</section>
