---
layout: posts
title: "DNSCrypt bleibt, neu: DNS64"
date: 2026-12-10 08:00:00 +0100
categories: services dns
translations: [en, fr, es, ua]
description: "Zwei Neuigkeiten zu unseren öffentlichen DNS-Resolvern: DNSCrypt bleibt, und für IPv6-only-Netze gibt es einen neuen DNS64-Resolver."
---

<section data-lang="de" lang="de" class="language-content active" markdown="1">

**Liebe Freifunkerinnen und Freifunker,**

zwei Neuigkeiten zu unseren öffentlichen DNS-Resolvern: **DNSCrypt bleibt**, und für IPv6-only-Netze gibt es einen **neuen DNS64-Resolver**.

## DNSCrypt bleibt

Im Januar hatten wir [angekündigt](/services/dns/2026/01/03/dnscrypt-abschaltung/), DNSCrypt abzuschalten. **Das ist nicht passiert und wird auch nicht passieren.** Die gemeldeten Timeouts hatten eine klare Ursache: Hinter unserer gemeinsamen Anycast-Adresse hat jeder Server seine eigenen DNSCrypt-Schlüssel erzeugt, und nach jedem Neustart waren es neue. Clients, die zwischen zwei Servern landeten, bekamen ein Zertifikat, das nicht zu ihrer Verbindung passte.

Seit dem 25.11.2026 liefern alle Server **denselben Zertifikatssatz**, der Provider-Schlüssel liegt nicht mehr auf den Servern. Damit sind die Timeouts behoben. DNSCrypt läuft auf Port 8443; den passenden DNS-Stamp für `dnscrypt-proxy` findest du auf [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net) unter „DNS64 & DNSCrypt“. DoH, DoT und DoQ bleiben unsere empfohlenen Protokolle.

## Neu: DNS64

Unter `dns64.ffmuc.net` gibt es einen zusätzlichen, **optionalen** Resolver. Er ergänzt für Namen, die nur eine IPv4-Adresse haben, synthetische IPv6-Adressen im Bereich `64:ff9b::/96`. Das brauchen IPv6-only-Netze, die per NAT64 zu IPv4-Servern übersetzen.

> ⚠️ **Nur sinnvoll, wenn dein Netz ein NAT64-Gateway für `64:ff9b::/96` hat.** Ohne NAT64 führen die synthetischen Adressen ins Leere. Wenn du nicht weißt, was das ist: Nimm einfach unsere normalen Resolver. Du brauchst DNS64 nicht.

- **DoT:** `dns64.ffmuc.net:853` · **DoQ:** `dns64.ffmuc.net:853` · **DoH:** `https://dns64.ffmuc.net/dns-query`
- Nur verschlüsselt, kein Port 53. DNSSEC-validiert, mit denselben Datenschutzregeln wie unsere anderen Resolver ([DNS-Privacy](/dns-privacy/)).
- Für nicht-globale IPv4-Adressen (z. B. private Adressen) wird nichts synthetisiert (RFC 6052).
- Test: `ipv4only.arpa` liefert als AAAA `64:ff9b::c000:aa` und `64:ff9b::c000:ab`.
- Der Client muss den Namen `dns64.ffmuc.net` verwenden (TLS-Servername bzw. HTTP-Host), nicht nur die IP-Adresse.

## Weitere Informationen

- [Einrichtung: dns-setup.ffmuc.net](https://dns-setup.ffmuc.net)
- [Technische Details im Wiki](https://ffmuc.net/wiki/doku.php?id=knb:dohdot)
- [Datenschutzerklärung DNS](/dns-privacy)

---

Bei Fragen oder Anmerkungen könnt ihr euch jederzeit bei uns im Chat melden: <https://chat.ffmuc.net>

</section>

<section data-lang="en" lang="en" class="language-content" markdown="1">

**Dear Freifunk friends,**

Two pieces of news about our public DNS resolvers: **DNSCrypt stays**, and there is a **new DNS64 resolver** for IPv6-only networks.

## DNSCrypt stays

In January we [announced](/services/dns/2026/01/03/dnscrypt-abschaltung/) that we would shut DNSCrypt down. **That did not happen and will not happen.** The reported timeouts had a clear cause: behind our shared anycast address every server generated its own DNSCrypt keys, and new ones after every restart. Clients that landed on a different server got a certificate that did not match their connection.

Since 25 November 2026 all servers serve **the same certificate set**, and the provider key no longer lives on the servers. The timeouts are fixed. DNSCrypt runs on port 8443; you can find the matching DNS stamp for `dnscrypt-proxy` on [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net) under "DNS64 & DNSCrypt". DoH, DoT and DoQ remain our recommended protocols.

## New: DNS64

There is an additional, **optional** resolver at `dns64.ffmuc.net`. For names that only have an IPv4 address it adds synthetic IPv6 addresses in the `64:ff9b::/96` range. IPv6-only networks that translate to IPv4 servers via NAT64 need this.

> ⚠️ **Only useful if your network has a NAT64 gateway for `64:ff9b::/96`.** Without NAT64 the synthetic addresses lead nowhere. If you do not know what this is, just use our normal resolvers. You do not need DNS64.

- **DoT:** `dns64.ffmuc.net:853` · **DoQ:** `dns64.ffmuc.net:853` · **DoH:** `https://dns64.ffmuc.net/dns-query`
- Encrypted only, no port 53. DNSSEC-validated, with the same privacy rules as our other resolvers ([DNS privacy](/dns-privacy/)).
- Nothing is synthesized for non-global IPv4 addresses (e.g. private addresses) (RFC 6052).
- Test: `ipv4only.arpa` returns the AAAA records `64:ff9b::c000:aa` and `64:ff9b::c000:ab`.
- The client must use the name `dns64.ffmuc.net` (TLS server name or HTTP host), not just the IP address.

## More Information

- [Setup: dns-setup.ffmuc.net](https://dns-setup.ffmuc.net)
- [Technical details in the wiki](https://ffmuc.net/wiki/doku.php?id=knb:dohdot)
- [DNS Privacy Policy](/dns-privacy)

---

If you have questions or comments, you can reach us in the chat at any time: <https://chat.ffmuc.net>

</section>

<section data-lang="fr" lang="fr" class="language-content" markdown="1">

**Chères et chers Freifunkers,**

Deux nouvelles sur nos résolveurs DNS publics : **DNSCrypt est conservé**, et il y a un **nouveau résolveur DNS64** pour les réseaux IPv6 seul.

## DNSCrypt est conservé

En janvier, nous avions [annoncé](/services/dns/2026/01/03/dnscrypt-abschaltung/) l'arrêt de DNSCrypt. **Cela n'a pas eu lieu et n'aura pas lieu.** Les délais d'attente signalés avaient une cause claire : derrière notre adresse anycast commune, chaque serveur générait ses propres clés DNSCrypt, et de nouvelles après chaque redémarrage. Les clients qui arrivaient sur un autre serveur recevaient un certificat qui ne correspondait pas à leur connexion.

Depuis le 25 novembre 2026, tous les serveurs fournissent **le même jeu de certificats**, et la clé du fournisseur ne se trouve plus sur les serveurs. Les délais d'attente sont corrigés. DNSCrypt fonctionne sur le port 8443 ; vous trouverez le DNS stamp correspondant pour `dnscrypt-proxy` sur [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net) sous « DNS64 & DNSCrypt ». DoH, DoT et DoQ restent nos protocoles recommandés.

## Nouveau : DNS64

Un résolveur supplémentaire, **facultatif**, est disponible sous `dns64.ffmuc.net`. Pour les noms qui n'ont qu'une adresse IPv4, il ajoute des adresses IPv6 synthétiques dans la plage `64:ff9b::/96`. Les réseaux IPv6 seul qui traduisent vers des serveurs IPv4 via NAT64 en ont besoin.

> ⚠️ **Utile uniquement si votre réseau dispose d'une passerelle NAT64 pour `64:ff9b::/96`.** Sans NAT64, les adresses synthétiques ne mènent nulle part. Si vous ne savez pas ce que c'est, utilisez simplement nos résolveurs habituels. Vous n'avez pas besoin de DNS64.

- **DoT :** `dns64.ffmuc.net:853` · **DoQ :** `dns64.ffmuc.net:853` · **DoH :** `https://dns64.ffmuc.net/dns-query`
- Chiffré uniquement, pas de port 53. Validé par DNSSEC, avec les mêmes règles de confidentialité que nos autres résolveurs ([DNS privacy](/dns-privacy/)).
- Rien n'est synthétisé pour les adresses IPv4 non globales (par ex. adresses privées) (RFC 6052).
- Test : `ipv4only.arpa` renvoie les enregistrements AAAA `64:ff9b::c000:aa` et `64:ff9b::c000:ab`.
- Le client doit utiliser le nom `dns64.ffmuc.net` (nom de serveur TLS ou hôte HTTP), pas seulement l'adresse IP.

## Plus d'informations

- [Configuration : dns-setup.ffmuc.net](https://dns-setup.ffmuc.net)
- [Détails techniques dans le wiki](https://ffmuc.net/wiki/doku.php?id=knb:dohdot)
- [Politique de confidentialité DNS](/dns-privacy)

---

Si vous avez des questions ou des remarques, vous pouvez nous joindre à tout moment dans le chat : <https://chat.ffmuc.net>

</section>

<section data-lang="es" lang="es" class="language-content" markdown="1">

**Queridas y queridos Freifunkers,**

Dos novedades sobre nuestros resolvedores DNS públicos: **DNSCrypt se mantiene**, y hay un **nuevo resolvedor DNS64** para redes solo IPv6.

## DNSCrypt se mantiene

En enero [anunciamos](/services/dns/2026/01/03/dnscrypt-abschaltung/) que apagaríamos DNSCrypt. **Eso no ocurrió y no va a ocurrir.** Los tiempos de espera agotados tenían una causa clara: detrás de nuestra dirección anycast compartida, cada servidor generaba sus propias claves DNSCrypt, y nuevas tras cada reinicio. Los clientes que acababan en otro servidor recibían un certificado que no coincidía con su conexión.

Desde el 25 de noviembre de 2026, todos los servidores entregan **el mismo conjunto de certificados**, y la clave del proveedor ya no está en los servidores. Los tiempos de espera están corregidos. DNSCrypt funciona en el puerto 8443; el DNS stamp correspondiente para `dnscrypt-proxy` está en [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net) en «DNS64 & DNSCrypt». DoH, DoT y DoQ siguen siendo nuestros protocolos recomendados.

## Novedad: DNS64

En `dns64.ffmuc.net` hay un resolvedor adicional y **opcional**. Para los nombres que solo tienen una dirección IPv4, añade direcciones IPv6 sintéticas en el rango `64:ff9b::/96`. Lo necesitan las redes solo IPv6 que traducen a servidores IPv4 mediante NAT64.

> ⚠️ **Solo es útil si tu red tiene una pasarela NAT64 para `64:ff9b::/96`.** Sin NAT64, las direcciones sintéticas no llevan a ninguna parte. Si no sabes qué es esto, usa simplemente nuestros resolvedores habituales. No necesitas DNS64.

- **DoT:** `dns64.ffmuc.net:853` · **DoQ:** `dns64.ffmuc.net:853` · **DoH:** `https://dns64.ffmuc.net/dns-query`
- Solo cifrado, sin puerto 53. Validado con DNSSEC, con las mismas reglas de privacidad que nuestros otros resolvedores ([DNS privacy](/dns-privacy/)).
- No se sintetiza nada para direcciones IPv4 no globales (p. ej. privadas) (RFC 6052).
- Prueba: `ipv4only.arpa` devuelve los registros AAAA `64:ff9b::c000:aa` y `64:ff9b::c000:ab`.
- El cliente debe usar el nombre `dns64.ffmuc.net` (nombre de servidor TLS o host HTTP), no solo la dirección IP.

## Más información

- [Configuración: dns-setup.ffmuc.net](https://dns-setup.ffmuc.net)
- [Detalles técnicos en la wiki](https://ffmuc.net/wiki/doku.php?id=knb:dohdot)
- [Política de privacidad de DNS](/dns-privacy)

---

Si tienes preguntas o comentarios, puedes contactarnos en cualquier momento en el chat: <https://chat.ffmuc.net>

</section>

<section data-lang="ua" lang="uk" class="language-content" markdown="1">

**Дорогі фрайфункерки та фрайфункери,**

Дві новини про наші публічні DNS-резолвери: **DNSCrypt залишається**, а для мереж лише з IPv6 з'явився **новий резолвер DNS64**.

## DNSCrypt залишається

У січні ми [оголосили](/services/dns/2026/01/03/dnscrypt-abschaltung/), що вимкнемо DNSCrypt. **Цього не сталося і не станеться.** Повідомлені тайм-аути мали чітку причину: за нашою спільною anycast-адресою кожен сервер генерував власні ключі DNSCrypt, а після кожного перезапуску ще й нові. Клієнти, які потрапляли на інший сервер, отримували сертифікат, що не відповідав їхньому з'єднанню.

З 25 листопада 2026 року всі сервери віддають **один і той самий набір сертифікатів**, а ключ провайдера більше не зберігається на серверах. Тайм-аути усунено. DNSCrypt працює на порту 8443; відповідний DNS stamp для `dnscrypt-proxy` ви знайдете на [dns-setup.ffmuc.net](https://dns-setup.ffmuc.net) у розділі «DNS64 & DNSCrypt». DoH, DoT і DoQ залишаються нашими рекомендованими протоколами.

## Нове: DNS64

За адресою `dns64.ffmuc.net` працює додатковий, **необов'язковий** резолвер. Для імен, що мають лише адресу IPv4, він додає синтетичні адреси IPv6 з діапазону `64:ff9b::/96`. Це потрібно мережам лише з IPv6, які через NAT64 транслюють до серверів IPv4.

> ⚠️ **Корисно лише тоді, коли у вашій мережі є шлюз NAT64 для `64:ff9b::/96`.** Без NAT64 синтетичні адреси нікуди не ведуть. Якщо ви не знаєте, що це таке, просто користуйтеся нашими звичайними резолверами. DNS64 вам не потрібен.

- **DoT:** `dns64.ffmuc.net:853` · **DoQ:** `dns64.ffmuc.net:853` · **DoH:** `https://dns64.ffmuc.net/dns-query`
- Лише зашифровано, без порту 53. З перевіркою DNSSEC, з тими самими правилами конфіденційності, що й інші наші резолвери ([DNS privacy](/dns-privacy/)).
- Для неглобальних адрес IPv4 (наприклад, приватних) нічого не синтезується (RFC 6052).
- Тест: `ipv4only.arpa` повертає записи AAAA `64:ff9b::c000:aa` та `64:ff9b::c000:ab`.
- Клієнт має використовувати ім'я `dns64.ffmuc.net` (ім'я сервера TLS або HTTP-хост), а не лише IP-адресу.

## Додаткова інформація

- [Налаштування: dns-setup.ffmuc.net](https://dns-setup.ffmuc.net)
- [Технічні деталі у вікі](https://ffmuc.net/wiki/doku.php?id=knb:dohdot)
- [Політика приватності DNS](/dns-privacy)

---

Якщо у вас є питання чи зауваження, ви можете будь-коли звернутися до нас у чаті: <https://chat.ffmuc.net>

</section>
