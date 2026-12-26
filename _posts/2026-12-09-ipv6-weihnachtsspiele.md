---
layout: posts
title: "Schneeflocken per Ping: zwei Weihnachtsspiele mit IPv6"
date: 2026-12-09 12:00:00 +0100
categories: freifunkmuc
translations: [en, fr, es, ua]
description: "Draußen wird es früh dunkel, überall leuchten Lichterketten – höchste Zeit für ein bisschen Schnee im Netz. 🎄"
---

<section data-lang="de" lang="de" class="language-content active" markdown="1">

*Draußen wird es früh dunkel, überall leuchten Lichterketten – höchste Zeit für ein bisschen Schnee im Netz.* 🎄

Zum Advent haben wir eine kleine, leicht nerdige Spielerei gebaut: zwei Weihnachtsspiele, die ihr per **IPv6-Ping** direkt aus dem Terminal steuert.

Bei Freifunk München ist das keine Hürde: **Jedes Gerät in unserem WLAN bekommt IPv6**, auch an Knoten mit der klassischen Firmware. Ihr könnt also alle sofort mitspielen. Mit der neuen Firmware **Parker** gehen wir noch einen Schritt weiter, hin zu IPv6 first: Parker setzt auf IPv6-mostly (DHCP-Option 108), und IPv4 läuft nur noch über IPv6 (464XLAT und NAT64). Mehr dazu: [Parker einfach erklärt]({% post_url 2026-12-02-parker-einfach-erklaert %}) und [1000 Knoten mit Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: Schneeflocken fallen über das Bild der Webcam](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

Auf **[christmas.ffmuc.net](https://christmas.ffmuc.net)** läuft eine Live-Webcam, und für den Schnee sorgt ihr selbst: Jeder Ping an eine Adresse aus `2001:678:ed0:1224::/64` lässt eine **Schneeflocke** ins Bild fallen. Wo sie landet und wie sie aussieht, bestimmt die Adresse. Der Schnee bleibt liegen, der echte Wind verweht ihn, und bei Sonne und Wärme schmilzt er wieder. Ab und zu geht sogar eine **Lawine** ab. Den passenden Ping-Befehl für euer Betriebssystem zeigt euch die Seite gleich mit.

Die Kamera hängt am **Silo** beim Heimstettner See, dem wichtigsten Knoten unseres **Wireless Backbone**, und ist komplett über 60-GHz-Richtfunk angebunden. Den Knoten findet ihr [auf der Karte](https://map.ffmuc.net/#/en/map/e43883225c99), und was gerade über das Backbone läuft, verrät live die [Statistik](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

## Freifunk Weihnachts-Puzzle

[![Freifunk Weihnachts-Puzzle: Schiebepuzzle mit Ping-Befehlen](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

Auf **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** löst ihr gemeinsam ein Schiebepuzzle. Über den nächsten Zug stimmt ihr per Ping ab: Jede Richtung hat ihre eigene Adresse, `::1` bis `::4` im selben Netz `2001:678:ed0:1224::/64`. Gezählt wird pro **/64-Netz**, und eine **Rangliste** zeigt, welcher Provider am fleißigsten mitpuzzelt.

An jedem Adventstag kommt ein Stück des großen Weihnachtsbilds dazu, bis es am **24. Dezember** komplett ist. Verpasste Tage könnt ihr nachholen.

## Warum ausgerechnet Pings?

Hinter jeder Flocke und jeder Stimme steckt genau ein ICMPv6 Echo Request. Das klappt, weil mit IPv6 **jedes Gerät eine eigene, erreichbare Adresse** hat – ganz ohne NAT-Tricks.

Die Idee haben wir uns bei [jinglepings.com](https://jinglepings.com/) abgeschaut – vielen Dank dafür! Beide Seiten gibt es auf Deutsch und Englisch.

Also: Terminal auf, mitpingen und dabei gleich prüfen, ob euer IPv6 sauber läuft. Wir wünschen euch eine schöne Adventszeit und frohe Weihnachten! ❄️

</section>

<section data-lang="en" lang="en" class="language-content" markdown="1">

*It gets dark early, fairy lights are glowing everywhere – high time for a little snow on the network.* 🎄

For Advent we built a small and slightly nerdy treat: two Christmas games that you play with an **IPv6 ping**, straight from your terminal.

On Freifunk München that is no obstacle at all: **every device on our Wi-Fi gets IPv6**, even on nodes that still run the classic firmware. So all of you can join in right away. With our new firmware **Parker** we go one step further, towards IPv6 first: Parker relies on IPv6-mostly (DHCP option 108), and IPv4 only travels over IPv6 (464XLAT and NAT64). Want to know more? Read [Parker explained simply]({% post_url 2026-12-02-parker-einfach-erklaert %}) and [1000 nodes on Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: snowflakes fall over the webcam picture](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

Over at **[christmas.ffmuc.net](https://christmas.ffmuc.net)** there is a live webcam, and the snow is up to you: every ping to an address in `2001:678:ed0:1224::/64` drops a **snowflake** into the picture. The address decides where it lands and what it looks like. The snow piles up, the real wind blows it around, and sunshine and mild weather melt it away again. Every now and then an **avalanche** even comes down. The page also shows you the right ping command for your operating system.

The camera sits on the **silo** by the Heimstettner See, the most important node of our **wireless backbone**, and is connected entirely over 60 GHz radio links. You can find the node [on the map](https://map.ffmuc.net/#/en/map/e43883225c99), and our [statistics](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m) show live what is flowing over the backbone right now.

## Freifunk Christmas Puzzle

[![Freifunk Christmas Puzzle: sliding puzzle with ping commands](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

On **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** we solve a sliding puzzle together. You vote on the next move with a ping: each direction has its own address, `::1` to `::4` in the same `2001:678:ed0:1224::/64` network. Votes are counted per **/64 network**, and a **leaderboard** shows which provider is puzzling along the hardest.

Each day of Advent adds a piece of the big Christmas picture until it is complete on **24 December**. Missed a day? You can catch up later.

## Why pings, of all things?

Behind every flake and every vote is exactly one ICMPv6 echo request. That works because with IPv6 **every device has its own reachable address** – no NAT tricks needed.

We borrowed the idea from [jinglepings.com](https://jinglepings.com/) – thank you! Both pages are available in German and English.

So: open a terminal, ping along, and check on the way that your IPv6 is working properly. We wish you a lovely Advent season and a merry Christmas! ❄️

</section>

<section data-lang="fr" lang="fr" class="language-content" markdown="1">

*La nuit tombe tôt, les guirlandes brillent partout – il est grand temps de faire neiger un peu sur le réseau.* 🎄

Pour l'Avent, nous avons bricolé un petit plaisir un brin geek : deux jeux de Noël que vous pilotez par **ping IPv6**, directement depuis votre terminal.

Chez Freifunk München, ce n'est pas un obstacle : **chaque appareil sur notre Wi-Fi reçoit une adresse IPv6**, même sur les nœuds qui tournent encore avec le firmware classique. Tout le monde peut donc jouer tout de suite. Avec notre nouveau firmware **Parker**, nous allons encore plus loin, vers l'IPv6 d'abord : Parker mise sur l'IPv6-mostly (option DHCP 108), et l'IPv4 ne passe plus que par l'IPv6 (464XLAT et NAT64). Pour en savoir plus : [Parker expliqué simplement]({% post_url 2026-12-02-parker-einfach-erklaert %}) et [1000 nœuds avec Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings : des flocons tombent sur l'image de la webcam](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

Sur **[christmas.ffmuc.net](https://christmas.ffmuc.net)**, une webcam filme en direct, et c'est vous qui apportez la neige : chaque ping vers une adresse de `2001:678:ed0:1224::/64` fait tomber un **flocon** dans l'image. L'adresse décide de l'endroit où il atterrit et de son allure. La neige s'accumule, le vrai vent la balaie, et le soleil et la douceur la font fondre. De temps en temps, une **avalanche** se déclenche même. La page vous donne aussi la bonne commande ping pour votre système.

La caméra est installée sur le **silo** près du lac Heimstettner See, le nœud le plus important de notre **backbone sans fil**, et elle est raccordée entièrement par faisceaux hertziens à 60 GHz. Vous trouverez le nœud [sur la carte](https://map.ffmuc.net/#/en/map/e43883225c99), et nos [statistiques](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m) montrent en direct ce qui circule sur le backbone.

## Puzzle de Noël Freifunk

[![Puzzle de Noël Freifunk : taquin avec des commandes ping](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

Sur **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)**, on résout un taquin tous ensemble. Le prochain coup se vote par ping : chaque direction a sa propre adresse, de `::1` à `::4` dans le même réseau `2001:678:ed0:1224::/64`. Les votes sont comptés par **réseau /64**, et un **classement** montre quel fournisseur d'accès s'active le plus.

Chaque jour de l'Avent ajoute un morceau de la grande image de Noël, jusqu'à ce qu'elle soit complète le **24 décembre**. Vous avez manqué un jour ? Vous pourrez le rattraper.

## Pourquoi des pings, justement ?

Derrière chaque flocon et chaque vote se cache exactement un ICMPv6 Echo Request. Cela fonctionne parce qu'avec l'IPv6, **chaque appareil a sa propre adresse joignable** – sans aucune astuce de NAT.

L'idée nous vient de [jinglepings.com](https://jinglepings.com/) – un grand merci ! Les deux pages existent en allemand et en anglais.

Alors : ouvrez un terminal, pinguez avec nous et vérifiez au passage que votre IPv6 fonctionne bien. Nous vous souhaitons une belle période de l'Avent et un joyeux Noël ! ❄️

</section>

<section data-lang="es" lang="es" class="language-content" markdown="1">

*Anochece pronto y las luces de Navidad brillan por todas partes: ya va siendo hora de que nieve un poco en la red.* 🎄

Para el Adviento hemos montado un pequeño capricho algo friki: dos juegos navideños que controláis con un **ping IPv6**, directamente desde la terminal.

En Freifunk München eso no es ningún problema: **todos los dispositivos de nuestro wifi reciben IPv6**, incluso en los nodos que aún usan el firmware clásico. Así que podéis jugar todos desde ya. Con nuestro nuevo firmware **Parker** vamos un paso más allá, hacia IPv6 primero: Parker apuesta por IPv6-mostly (opción DHCP 108), e IPv4 solo viaja ya sobre IPv6 (464XLAT y NAT64). Si queréis saber más: [Parker explicado fácil]({% post_url 2026-12-02-parker-einfach-erklaert %}) y [1000 nodos con Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: copos de nieve caen sobre la imagen de la webcam](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

En **[christmas.ffmuc.net](https://christmas.ffmuc.net)** hay una webcam en directo, y la nieve la ponéis vosotros: cada ping a una dirección de `2001:678:ed0:1224::/64` hace caer un **copo de nieve** en la imagen. La dirección decide dónde cae y qué aspecto tiene. La nieve se va acumulando, el viento real la arrastra y, con sol y buen tiempo, se derrite. De vez en cuando incluso se suelta un **alud**. La página también os muestra el comando ping adecuado para vuestro sistema operativo.

La cámara está en el **silo** junto al lago Heimstettner See, el nodo más importante de nuestra **red troncal inalámbrica** (wireless backbone), y se conecta por completo mediante radioenlaces de 60 GHz. El nodo lo encontráis [en el mapa](https://map.ffmuc.net/#/en/map/e43883225c99), y nuestras [estadísticas](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m) muestran en directo lo que circula ahora mismo por la red troncal.

## Puzle de Navidad Freifunk

[![Puzle de Navidad Freifunk: puzle deslizante con comandos ping](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

En **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** resolvemos juntos un puzle deslizante. El siguiente movimiento se vota con un ping: cada dirección tiene su propia dirección IP, de `::1` a `::4` en la misma red `2001:678:ed0:1224::/64`. Los votos se cuentan por **red /64**, y una **clasificación** muestra qué proveedor está echando más ganas.

Cada día de Adviento se suma un trozo de la gran imagen navideña, hasta que el **24 de diciembre** queda completa. ¿Os habéis perdido un día? Podéis recuperarlo más tarde.

## ¿Por qué precisamente pings?

Detrás de cada copo y de cada voto hay exactamente un ICMPv6 Echo Request. Funciona porque con IPv6 **cada dispositivo tiene su propia dirección alcanzable**, sin ningún truco de NAT.

La idea la sacamos de [jinglepings.com](https://jinglepings.com/): ¡muchas gracias! Las dos páginas están en alemán y en inglés.

Así que ya sabéis: abrid la terminal, haced ping con nosotros y, de paso, comprobad que vuestro IPv6 funciona bien. ¡Os deseamos un feliz Adviento y una feliz Navidad! ❄️

</section>

<section data-lang="ua" lang="uk" class="language-content" markdown="1">

*Рано темніє, всюди світяться гірлянди – саме час трохи засніжити мережу.* 🎄

До Адвенту ми зробили маленьку і трохи гіківську забавку: дві різдвяні гри, якими ви керуєте **IPv6-пінгом** просто з термінала.

У Freifunk München з цим немає жодних проблем: **кожен пристрій у нашій Wi-Fi-мережі отримує IPv6**, навіть на вузлах із класичною прошивкою. Тож грати можуть усі й одразу. З новою прошивкою **Parker** ми йдемо ще далі, до принципу IPv6 first: Parker робить ставку на IPv6-mostly (опція DHCP 108), а IPv4 передається лише через IPv6 (464XLAT і NAT64). Докладніше: [Parker простими словами]({% post_url 2026-12-02-parker-einfach-erklaert %}) і [1000 вузлів з Parker]({% post_url 2026-12-05-parker-migration-jool-bug %}).

## Schneepings

[![Schneepings: сніжинки падають на зображення вебкамери](/assets/posts/2026-12-09-schneepings.jpg)](https://christmas.ffmuc.net)

На **[christmas.ffmuc.net](https://christmas.ffmuc.net)** працює вебкамера в прямому ефірі, а про сніг дбаєте ви самі: кожен пінг на адресу з `2001:678:ed0:1224::/64` скидає в кадр **сніжинку**. Де вона впаде і як виглядатиме, вирішує адреса. Сніг накопичується, справжній вітер його розносить, а сонце й тепло знову його розтоплюють. Іноді навіть сходить **лавина**. Сторінка одразу підкаже потрібну команду ping для вашої операційної системи.

Камера висить на **силосній вежі** біля озера Heimstettner See – найважливішому вузлі нашої **бездротової магістралі** (wireless backbone) – і повністю підключена радіорелейними каналами 60 ГГц. Вузол можна знайти [на карті](https://map.ffmuc.net/#/en/map/e43883225c99), а що саме зараз іде магістраллю, наживо показує [статистика](https://stats.ffmuc.net/d/awhpft6/wireless-backbone?from=now-6h&to=now&timezone=browser&refresh=1m).

## Різдвяний пазл Freifunk

[![Різдвяний пазл Freifunk: пазл-п'ятнашки з командами ping](/assets/posts/2026-12-09-weihnachts-puzzle.jpg)](https://puzzle.ffmuc.net)

На **[puzzle.ffmuc.net](https://puzzle.ffmuc.net)** ми разом розв'язуємо пазл-п'ятнашки. За наступний хід голосують пінгом: кожен напрямок має власну адресу, від `::1` до `::4` в тій самій мережі `2001:678:ed0:1224::/64`. Голоси рахуються для кожної **мережі /64**, а **таблиця лідерів** показує, який провайдер пазлить найзавзятіше.

Щодня в Адвент додається шматочок великої різдвяної картини, аж поки **24 грудня** вона не буде готова. Пропустили день? Його можна надолужити пізніше.

## Чому саме пінги?

За кожною сніжинкою і кожним голосом стоїть рівно один ICMPv6 Echo Request. Це працює, бо з IPv6 **кожен пристрій має власну досяжну адресу** – без жодних трюків з NAT.

Ідею ми підгледіли на [jinglepings.com](https://jinglepings.com/) – щиро дякуємо! Обидві сторінки є німецькою та англійською.

Тож відкривайте термінал, пінгуйте разом з нами і заодно перевірте, чи добре працює ваш IPv6. Бажаємо вам затишного Адвенту і веселого Різдва! ❄️

</section>
