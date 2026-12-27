---
layout: posts
title: "Jahresrückblick 2026"
date: 2026-12-31 14:00:00 +0100
categories: freifunk community
translations: [en, fr, es, ua]
---

<section data-lang="de" class="language-content active" markdown="1">

# Freifunk München - Jahresrückblick 2026

Liebe Freifunkerinnen und Freifunker,

dieses Jahr fing mit hängengebliebenen Routern an und endet damit, dass die meisten unserer Knoten auf einer neuen Technik laufen. Dazwischen gab es einiges an Meet und DNS zu tun, zwei Stellungnahmen und ein paar Spielereien mit Pings. All das passiert ehrenamtlich und wird durch Spenden und Mitgliedsbeiträge bezahlt.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Unterstütze freies Netz und freie Dienste!</h3>
  <p class="support-banner__text">Server, Bandbreite und Hardware kosten Geld. Jede Spende hält Freifunk München frei, werbefrei und unabhängig.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Jetzt spenden</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Mitglied werden</a>
  </div>
</div>

## Das Update, das hängen blieb

Im Januar haben wir eine neue Firmware verteilt, also das Betriebssystem auf den Freifunk-Routern. Ungefähr jeder zehnte Knoten [kam davon nicht zurück]({% post_url 2026-01-06-auffaelligkeiten-stable-firmware-rollout %}). Viele von euch haben Logs geschickt und mitgesucht, und am Ende war es ein Fehler in batman-adv, der Software, mit der sich die Router per Funk untereinander vernetzen.

Die Korrektur ist inzwischen im offiziellen Linux-Kernel. Damit war die Sache aber noch nicht erledigt, denn beim Update läuft ja noch die alte Firmware mit dem Fehler. Deshalb haben wir vor dem Rollout im August eine [Anleitung zum Update von Hand]({% post_url 2026-07-02-firmware-update-haenger-vermeiden %}) veröffentlicht. Danke an alle, die getestet und Fehler gemeldet haben.

## Parker

Die meiste Arbeit steckte in Parker. Die Idee ist alt: Schon 2021 haben wir über ein geroutetes Netz nachgedacht und erfahren, dass Freifunk Braunschweig genau so etwas bereits baut. Bisher hängen bei uns viele Knoten in einem großen gemeinsamen Netz, und jeder bekommt das Hintergrundrauschen aller anderen mit. Mit Parker hat jeder Knoten sein eigenes kleines Netz mit eigenen IPv6-Adressen. Ältere Geräte, die nur das alte Internetprotokoll IPv4 können, funktionieren trotzdem.

Am 18. November kam [die erste experimentelle Version]({% post_url 2026-11-18-parker-experimentelle-tests %}), und dann ging es sehr schnell. Nach ein paar Tagen waren [die großen Fehler behoben]({% post_url 2026-11-21-parker-stabiler %}). Am selben Wochenende sprangen Knoten in Wien ständig zwischen zwei Servern hin und her, was wir abstellen mussten. Im Labor hielt [ein einzelner Knoten etwa 4000 Geräte aus]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}). Ende November [wurde der Testkreis größer]({% post_url 2026-11-29-parker-testkreis-waechst %}), und München hat seinen alten WLAN-Namen `muenchen.freifunk.net` wieder. Zehn Tage nach der ersten Testversion war Parker reif für ein Release.

Danach haben uns viele gefragt, [warum ihr Handy nur noch eine IPv6-Adresse anzeigt]({% post_url 2026-12-02-parker-einfach-erklaert %}) (kurz: das ist richtig so). Beim [Umzug der ersten 1000 Knoten]({% post_url 2026-12-05-parker-migration-jool-bug %}) stellte sich heraus, dass manche VPN-Verbindungen hängen. Schuld war ein Fehler in Jool, einer Software, die auf unseren Servern zwischen IPv4 und IPv6 übersetzt. Wir haben ihn korrigiert und die Korrektur an das Projekt geschickt.

Seit dem 12. Dezember ist Parker die normale, stabile Firmware. Kurz vor dem Jahresende laufen rund 1400 Knoten damit, fast 90 % aller Gluon-Knoten, die online sind. Parker nutzen auch Donau-Ries, Wertingen, Dillingen und Bachtal. Die Technik kommt aus Braunschweig, und was wir daran verbessert haben, geht nach und nach an die Gluon-Community zurück. Ein Teil ist schon übernommen, anderes wartet noch auf Review. Danke auch an Lukas Stockner, dank dessen Korrektur IPv4 unter Parker auch auf PowerPC-Routern funktioniert, und an alle, die ein Testrelease nach dem anderen installiert haben.

## Meet

[meet.ffmuc.net](https://meet.ffmuc.net) kann jetzt [mitschreiben und große Runden verkraften]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}). Die Live-Untertitel entstehen auf unseren eigenen Servern, es geht kein Ton an fremde Dienste. Ab 50 Personen kommen weitere als Zuschauer dazu, so sind auch Veranstaltungen mit Hunderten möglich.

Lange gewünscht waren [reservierte Räume]({% post_url 2026-10-17-meet-zuschauer-raeume %}). Die gibt es jetzt unter [meet.ffmuc.net/reserve](https://meet.ffmuc.net/reserve/), mit eigenen Links für Moderation, Sprecher und Zuschauer und weiterhin ohne Konto und ohne E-Mail-Adresse. Sie sind auch in der [Desktop-App]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}) und [auf der Startseite]({% post_url 2026-11-14-meet-reservierte-raeume-startseite %}) angekommen. Wer neu ist, findet eine [Anleitung](https://ffmuc.net/wiki/knb:meet) in sechs Sprachen.

Im März mussten wir [das Einbetten von Meet in fremde Webseiten einschränken]({% post_url 2026-03-19-iframe-embedding-einschraenkungen %}), weil dort unsere Logos und Spendenlinks entfernt wurden. Befreundete Projekte schalten wir gerne frei.

## DNS

DNS ist das Telefonbuch des Internets, und unseres darf jede und jeder benutzen, ohne Anmeldung und ohne Filter. Seit Januar können Geräte [selbst herausfinden, dass wir auch verschlüsselt antworten]({% post_url 2026-01-09-rfc9462-rfc9463-support %}), und seit November [stehen unsere IP-Adressen im Zertifikat]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}), sodass viele ohne jede Einstellung umschalten.

Außerdem wurden wir bei [European Alternatives gelistet]({% post_url 2026-01-13-european-alternatives-listing %}), haben eine [Einrichtungshilfe und eine Seite, die eure IP-Adresse anzeigt]({% post_url 2026-02-16-dns-setup-guide-und-ip-lookup %}), gebaut und sind in der Linux-Distribution [CachyOS direkt auswählbar]({% post_url 2026-03-09-ffmuc-dns-nativ-in-cachyos %}).

Am Abend des 5. Mai waren wegen einer [Störung bei der DENIC]({% post_url 2026-05-05-denic-dnssec-stoerung %}) viele `.de`-Seiten nicht erreichbar. Wir haben die Signaturprüfung für `.de` vorübergehend ausgesetzt, damit sie bei uns erreichbar bleiben, und sie [nach dem Ende der Störung wieder eingeschaltet]({% post_url 2026-05-06-denic-dnssec-stoerung-behoben %}).

Und wir haben unsere Meinung geändert. Im Januar hatten wir [angekündigt, DNSCrypt abzuschalten]({% post_url 2026-01-03-dnscrypt-abschaltung %}), weil wir die Fehlermeldungen nicht in den Griff bekamen. Inzwischen ist die Ursache gefunden, [DNSCrypt bleibt]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}), und für reine IPv6-Netze gibt es zusätzlich `dns64.ffmuc.net`.

## Neues aus der Werkstatt

- Die [föderierte Freifunk-Karte]({% post_url 2026-02-24-neue-federated-knotenkarte %}) zeigt unter [federated-map.ffmuc.net](https://federated-map.ffmuc.net/) die Communities auf einer gemeinsamen Karte.
- Der [Knotenalarm](https://knotenalarm.ffmuc.net) sagt euch per E-Mail, Messenger oder Webhook Bescheid, wenn euer Knoten offline ist. Er funktioniert auch für viele andere Communities.
- [wg-access-server](https://github.com/freifunkMUC/wg-access-server), eine VPN-Verwaltung, die wir seit 2019 pflegen, hat Version 1.0 erreicht und später unter anderem Zwei-Faktor-Anmeldung und Passkeys bekommen.
- Ganz frisch ist [firmware-signer](https://github.com/freifunkMUC/firmware-signer). Damit können Gluon-Communities ihre Firmware unterschreiben, ohne dass der private Schlüssel das eigene Gerät verlässt.

Einiges von unserer Arbeit landet auch bei anderen: Verschlüsseltes DNS im Einrichtungswerkzeug von CachyOS, eine Korrektur in der DNS-Software dnsdist und Unterstützung für weitere Router in OpenWrt und Gluon.

Unsere Website und die Karte werden seit Dezember als signiertes Paket direkt aus GitHub ausgeliefert. Und als im Oktober mit „PHP2Shell“ eine kritische Lücke in PHP angekündigt war, haben wir [unsere PHP-Dienste vorsorglich abgeschaltet]({% post_url 2026-10-21-php2shell-dienste-offline %}), darunter Wiki und Cloud, bis Updates da waren.

## Pings, die Bilder malen

Zum Advent haben wir [zwei Spiele gebaut, die man per IPv6-Ping steuert]({% post_url 2026-12-09-ipv6-weihnachtsspiele %}). Bei den [Schneepings](https://christmas.ffmuc.net) schneit es auf dem Bild einer Webcam, und beim [Weihnachts-Puzzle](https://puzzle.ffmuc.net) wird gemeinsam geschoben.

Die große Variante davon ist [Pixelpings](https://pixelpings.ffmuc.net/), eine Leinwand mit 2560 × 1440 Pixeln, die wir parallel zum 40. Chaos Communication Congress (40C3) aufgesetzt haben. Das ist unser eigenes Projekt und kein offizieller Teil des Congress. Jeder Ping setzt einen Pixel, Position und Farbe stehen in der Zieladresse. Allein am ersten Congresstag waren es bis zum frühen Abend über 40 Milliarden Pixel. Zum Ausprobieren:

```
ping -6 -c 1 2001:678:ed0:1225:1280:720:ff00:0000
```

## Politik

Wir haben uns zweimal zu Wort gemeldet. Im Februar zum [Entwurf für eine Speicherpflicht von IP-Adressen]({% post_url 2026-02-11-stellungnahme-referentenentwurf-ip-adressspeicherung %}), die ein offenes, ehrenamtliches Netz nicht leisten kann, und im Juli [gegen die Chatkontrolle]({% post_url 2026-07-12-stellungnahme-chatkontrolle %}), also das Durchsuchen privater Nachrichten ohne Verdacht.

## Unterwegs

Im Mai standen wir beim [Augsburger Linux-Infotag]({% post_url 2026-04-22-linux-info-tag-augsburg-26 %}), im [Juni]({% post_url 2026-06-20-corsoleopold %}) und im [September]({% post_url 2026-09-12-corso-leopold %}) auf dem Corso Leopold in München. Im September konnte man dort alte Router mit wenig Speicher gegen neuere Geräte tauschen. Wer lieber zu Hause etwas tun möchte, kann am ersten Sonntag im Monat beim [Digital Independence Day]({% post_url 2026-11-01-digital-independence-day %}) einen Dienst gegen eine freie Alternative tauschen.

## 2027

Zuerst sollen die restlichen Knoten auf Parker umziehen, und unsere Änderungen sollen vollständig bei Gluon und Jool ankommen. Dafür und für alles andere brauchen wir euch. Kommt zum Online-Treffen am letzten Mittwoch im Monat um 19:30 Uhr auf [meet.ffmuc.net/ffmuctreffen](https://meet.ffmuc.net/ffmuctreffen) oder in den [Chat](https://chat.ffmuc.net).

Unsere Dienste sind kostenlos, aber nicht umsonst.

- Spenden: [spende.ffmuc.net](https://spende.ffmuc.net)
- Mitglied werden: [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net)
- Mitmachen: [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Danke an alle, die einen Knoten betreiben, testen, spenden, Mitglied sind oder uns anderweitig unterstützen. Wir wünschen euch ein gutes neues Jahr!

<p><a class="btn btn--primary btn--large" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Jetzt spenden</a></p>

</section>

<section data-lang="en" class="language-content" markdown="1">

# Freifunk Munich - Looking back at 2026

Dear Freifunk friends,

this year began with routers getting stuck and ends with most of our nodes running new technology. In between there was plenty to do on Meet and DNS, two public statements and some fun with pings. All of it is volunteer work, paid for by donations and membership fees.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Support a free network and free services!</h3>
  <p class="support-banner__text">Servers, bandwidth and hardware cost money. Every donation keeps Freifunk Munich free, ad-free and independent.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Donate now</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Become a member</a>
  </div>
</div>

## The update that got stuck

In January we rolled out new firmware, which is the operating system on Freifunk routers. About one node in ten [never came back]({% post_url 2026-01-06-auffaelligkeiten-stable-firmware-rollout %}). Many of you sent logs and helped with the search. The culprit was a bug in batman-adv, the software routers use to connect to each other over Wi-Fi.

The fix is now part of the official Linux kernel. That did not quite settle it, because the old firmware with the bug is still running while a router updates. So before the August rollout we published [instructions for updating by hand]({% post_url 2026-07-02-firmware-update-haenger-vermeiden %}). Thank you to everyone who tested and reported problems.

## Parker

Most of the work went into Parker. The idea is an old one: back in 2021 we were thinking about a routed network and learned that Freifunk Braunschweig was already building exactly that. Until now many of our nodes have shared one large network, where each of them picks up the background noise of all the others. With Parker every node has its own small network with its own IPv6 addresses. Older devices that only speak IPv4, the previous internet protocol, still work.

The [first experimental version]({% post_url 2026-11-18-parker-experimentelle-tests %}) came out on 18 November, and things moved fast. A few days later [the big bugs were fixed]({% post_url 2026-11-21-parker-stabiler %}). That same weekend, nodes in Vienna kept jumping back and forth between two servers, which we had to stop. In the lab [a single node handled about 4000 devices]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}). At the end of November [we widened the test group]({% post_url 2026-11-29-parker-testkreis-waechst %}), and Munich got its old Wi-Fi name `muenchen.freifunk.net` back. Ten days after the first test version, Parker was ready for a release.

After that many people asked us [why their phone only shows an IPv6 address now]({% post_url 2026-12-02-parker-einfach-erklaert %}) (short answer: that is how it should be). While [moving the first 1000 nodes]({% post_url 2026-12-05-parker-migration-jool-bug %}) we noticed that some VPN connections would hang. The cause was a bug in Jool, a program on our servers that translates between IPv4 and IPv6. We fixed it and sent the fix to the project.

Parker has been our regular stable firmware since 12 December. Just before the end of the year about 1400 nodes run it, almost 90 % of all Gluon nodes that are online. Donau-Ries, Wertingen, Dillingen and Bachtal use Parker too. The technology comes from Braunschweig, and our improvements are gradually going back to the Gluon community. Some have been accepted, others are still waiting for review. Thanks also to Lukas Stockner, whose fix made IPv4 work with Parker on PowerPC routers too, and to everyone who installed one test release after another.

## Meet

[meet.ffmuc.net](https://meet.ffmuc.net) can now [write along and cope with big crowds]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}). Live captions are generated on our own servers, so no audio goes to outside services. Once there are 50 people, everyone else joins as a viewer, which makes events with hundreds of people possible.

[Reserved rooms]({% post_url 2026-10-17-meet-zuschauer-raeume %}) had been on many wish lists. You can now get one at [meet.ffmuc.net/reserve](https://meet.ffmuc.net/reserve/), with separate links for moderators, speakers and viewers, and still without an account or email address. They have also made it into the [desktop app]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}) and [onto the start page]({% post_url 2026-11-14-meet-reservierte-raeume-startseite %}). If you are new, there is a [guide](https://ffmuc.net/wiki/knb:meet) in six languages.

In March we had to [restrict embedding Meet in other websites]({% post_url 2026-03-19-iframe-embedding-einschraenkungen %}), because our logos and donation links were being removed there. We are happy to allow it for friendly projects.

## DNS

DNS is the internet's phone book, and anyone may use ours, with no sign-up and no filtering. Since January devices can [find out by themselves that we also answer encrypted]({% post_url 2026-01-09-rfc9462-rfc9463-support %}), and since November [our IP addresses are part of the certificate]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}), so many devices switch over without any setting.

We were also [listed on European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), built a [setup guide and a page that shows your IP address]({% post_url 2026-02-16-dns-setup-guide-und-ip-lookup %}), and can now be [picked directly in the CachyOS Linux distribution]({% post_url 2026-03-09-ffmuc-dns-nativ-in-cachyos %}).

On the evening of 5 May an [outage at DENIC]({% post_url 2026-05-05-denic-dnssec-stoerung %}), which runs the `.de` domain, made many `.de` sites unreachable. We suspended signature checking for `.de` so that they stayed reachable through our resolvers, and [switched it back on once the outage was over]({% post_url 2026-05-06-denic-dnssec-stoerung-behoben %}).

And we changed our minds. In January we had [announced that we would switch off DNSCrypt]({% post_url 2026-01-03-dnscrypt-abschaltung %}), because we could not get to the bottom of the error reports. We have since found the cause, so [DNSCrypt stays]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}), and IPv6-only networks now have `dns64.ffmuc.net` as well.

## From the workshop

- The [federated Freifunk map]({% post_url 2026-02-24-neue-federated-knotenkarte %}) at [federated-map.ffmuc.net](https://federated-map.ffmuc.net/) shows the communities on one shared map.
- [Knotenalarm](https://knotenalarm.ffmuc.net) lets you know by email, messenger or webhook when your node goes offline. It works for many other communities too.
- [wg-access-server](https://github.com/freifunkMUC/wg-access-server), a VPN management tool we have maintained since 2019, reached version 1.0 and later gained two-factor login and passkeys, among other things.
- Brand new is [firmware-signer](https://github.com/freifunkMUC/firmware-signer). It lets Gluon communities sign their firmware while the private key stays on their own device.

Some of our work ends up elsewhere too: encrypted DNS in the CachyOS setup tool, a fix in the DNS software dnsdist, and support for more routers in OpenWrt and Gluon.

Since December our website and map have been delivered as a signed package straight from GitHub. And when a critical hole in PHP was announced in October under the name "PHP2Shell", we [took our PHP services offline as a precaution]({% post_url 2026-10-21-php2shell-dienste-offline %}), wiki and cloud among them, until updates were available.

## Pings that paint pictures

For Advent we built [two games you control with IPv6 pings]({% post_url 2026-12-09-ipv6-weihnachtsspiele %}). With [Schneepings](https://christmas.ffmuc.net) you make it snow on a webcam picture, and in the [Christmas puzzle](https://puzzle.ffmuc.net) everyone slides the tiles together.

The big version is [Pixelpings](https://pixelpings.ffmuc.net/), a canvas of 2560 × 1440 pixels that we set up in parallel to the 40th Chaos Communication Congress (40C3). It is our own project and not an official part of the congress. Each ping sets one pixel, and position and colour are part of the destination address. On the first day of the congress alone, there were more than 40 billion pixels by early evening. Try it:

```
ping -6 -c 1 2001:678:ed0:1225:1280:720:ff00:0000
```

## Policy

We spoke up twice: in February on a [draft law requiring providers to store IP addresses]({% post_url 2026-02-11-stellungnahme-referentenentwurf-ip-adressspeicherung %}), which an open, volunteer-run network cannot do, and in July [against chat control]({% post_url 2026-07-12-stellungnahme-chatkontrolle %}), meaning the scanning of private messages without any suspicion.

## Out and about

In May we had a stand at the [Augsburg Linux Info Day]({% post_url 2026-04-22-linux-info-tag-augsburg-26 %}), and in [June]({% post_url 2026-06-20-corsoleopold %}) and [September]({% post_url 2026-09-12-corso-leopold %}) at the Corso Leopold street festival in Munich. In September you could swap old routers with little memory for newer devices there. If you would rather do something from home, use [Digital Independence Day]({% post_url 2026-11-01-digital-independence-day %}), the first Sunday of each month, to swap one service for a free alternative.

## 2027

First we want to move the remaining nodes to Parker and get all of our changes into Gluon and Jool. For that and everything else we need you. Join the online meeting on the last Wednesday of the month at 19:30 on [meet.ffmuc.net/ffmuctreffen](https://meet.ffmuc.net/ffmuctreffen), or drop into the [chat](https://chat.ffmuc.net).

Our services are free to use, but they are not free to run.

- Donate: [spende.ffmuc.net](https://spende.ffmuc.net)
- Become a member: [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net)
- Get involved: [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Thank you to everyone who runs a node, tests, donates, is a member or supports us in some other way. Happy new year!

<p><a class="btn btn--primary btn--large" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Donate now</a></p>

</section>

<section data-lang="fr" class="language-content" markdown="1">

# Freifunk Munich - Retour sur 2026

L'année a commencé avec des routeurs bloqués et se termine avec la plupart de nos nœuds sur une nouvelle technique. Tout cela est fait par des bénévoles et payé par des dons et des cotisations.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Soutenez un réseau libre et des services libres !</h3>
  <p class="support-banner__text">Chaque don garde Freifunk Munich gratuit, sans publicité et indépendant.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Faire un don</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Devenir membre</a>
  </div>
</div>

- **Firmware :** en janvier, environ un nœud sur dix est resté bloqué pendant la mise à jour. Avec l'aide de la communauté, nous avons trouvé le bug dans batman-adv, et le correctif est dans le noyau Linux officiel.
- **Parker :** chaque nœud a maintenant son propre petit réseau IPv6. La technique vient de Freifunk Braunschweig. Première version expérimentale en novembre, [version stable]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) depuis le 12 décembre, aujourd'hui [près de 90 % des nœuds Gluon]({% post_url 2026-12-05-parker-migration-jool-bug %}) en ligne.
- **Meet :** [sous-titres en direct et spectateurs]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}), [salles réservées sans compte]({% post_url 2026-10-17-meet-zuschauer-raeume %}), aussi dans l'[application de bureau]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}).
- **DNS :** [chiffrement automatique sur de nombreux appareils]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}), [référencement sur European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), choix direct dans CachyOS. DNSCrypt [reste finalement]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}).
- **Nouveautés :** [carte Freifunk fédérée](https://federated-map.ffmuc.net/), [alerte quand un nœud est hors ligne](https://knotenalarm.ffmuc.net), [wg-access-server](https://github.com/freifunkMUC/wg-access-server) 1.0 et [firmware-signer](https://github.com/freifunkMUC/firmware-signer).
- **Pixelpings :** chaque ping IPv6 peint un pixel sur [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/), notre propre projet, lancé en parallèle du 40C3.
- **Politique et rencontres :** prises de position contre la conservation des adresses IP et contre le contrôle des conversations, stands à Augsbourg et au Corso Leopold.

En 2027, nous voulons passer les derniers nœuds à Parker.

Soutenez-nous : [spende.ffmuc.net](https://spende.ffmuc.net) · [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net) · [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Merci à toutes et à tous !

</section>

<section data-lang="es" class="language-content" markdown="1">

# Freifunk Múnich - Resumen de 2026

El año empezó con routers atascados y termina con la mayoría de nuestros nodos usando una técnica nueva. Todo lo hacen voluntarios y se paga con donaciones y cuotas de socios.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ ¡Apoya una red libre y servicios libres!</h3>
  <p class="support-banner__text">Cada donación mantiene Freifunk Múnich gratuito, sin publicidad e independiente.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Donar ahora</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Hacerse socio</a>
  </div>
</div>

- **Firmware:** en enero, más o menos uno de cada diez nodos se quedó colgado al actualizar. Con ayuda de la comunidad encontramos el error en batman-adv, y la corrección ya está en el kernel oficial de Linux.
- **Parker:** cada nodo tiene ahora su propia pequeña red IPv6. La técnica viene de Freifunk Braunschweig. Primera versión experimental en noviembre, [versión estable]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) desde el 12 de diciembre, hoy [casi el 90 % de los nodos Gluon]({% post_url 2026-12-05-parker-migration-jool-bug %}) en línea.
- **Meet:** [subtítulos en vivo y espectadores]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}), [salas reservadas sin cuenta]({% post_url 2026-10-17-meet-zuschauer-raeume %}), también en la [aplicación de escritorio]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}).
- **DNS:** [cifrado automático en muchos dispositivos]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}), [inclusión en European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), selección directa en CachyOS. DNSCrypt [al final se queda]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}).
- **Novedades:** [mapa Freifunk federado](https://federated-map.ffmuc.net/), [aviso cuando un nodo está caído](https://knotenalarm.ffmuc.net), [wg-access-server](https://github.com/freifunkMUC/wg-access-server) 1.0 y [firmware-signer](https://github.com/freifunkMUC/firmware-signer).
- **Pixelpings:** cada ping IPv6 pinta un píxel en [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/), un proyecto propio, puesto en marcha en paralelo al 40C3.
- **Política y encuentros:** posicionamientos contra la retención de direcciones IP y contra el control de chats, stands en Augsburgo y en el Corso Leopold.

En 2027 queremos pasar los últimos nodos a Parker.

Apóyanos: [spende.ffmuc.net](https://spende.ffmuc.net) · [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net) · [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

¡Gracias a todos!

</section>

<section data-lang="ua" class="language-content" markdown="1">

# Freifunk Мюнхен - підсумки 2026 року

Рік почався з роутерів, що зависали, а закінчується тим, що більшість наших вузлів працює на новій технології. Усе це роблять волонтери, а оплачується з пожертв і членських внесків.

<div class="support-banner">
  <h3 class="support-banner__title">❤️ Підтримайте вільну мережу та вільні сервіси!</h3>
  <p class="support-banner__text">Кожна пожертва допомагає Freifunk Мюнхен залишатися безкоштовним, без реклами та незалежним.</p>
  <div class="support-banner__actions">
    <a class="btn btn--primary" href="https://spende.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-heart" aria-hidden="true"></i> Пожертвувати</a>
    <a class="btn btn--outline" href="https://mitglieder.ffmuc.net" target="_blank" rel="noopener"><i class="fas fa-users" aria-hidden="true"></i> Стати членом</a>
  </div>
</div>

- **Прошивка:** у січні приблизно кожен десятий вузол завис під час оновлення. Завдяки спільноті ми знайшли помилку в batman-adv, виправлення вже є в офіційному ядрі Linux.
- **Parker:** кожен вузол тепер має власну невелику IPv6-мережу. Технологія походить від Freifunk Braunschweig. Перша експериментальна версія в листопаді, [стабільна]({% post_url 2026-11-23-parker-auf-dem-weg-zu-stable %}) з 12 грудня, зараз [майже 90 % вузлів Gluon]({% post_url 2026-12-05-parker-migration-jool-bug %}) онлайн.
- **Meet:** [живі субтитри та глядачі]({% post_url 2026-10-17-meet-untertitel-und-zuschauermodus %}), [зарезервовані кімнати без облікового запису]({% post_url 2026-10-17-meet-zuschauer-raeume %}), також у [настільному застосунку]({% post_url 2026-11-01-meet-desktop-app-v2026-10-100 %}).
- **DNS:** [автоматичне шифрування на багатьох пристроях]({% post_url 2026-11-10-verschluesseltes-dns-ip-zertifikat %}), [у списку European Alternatives]({% post_url 2026-01-13-european-alternatives-listing %}), прямий вибір у CachyOS. DNSCrypt [таки залишається]({% post_url 2026-12-10-dnscrypt-bleibt-dns64 %}).
- **Нове:** [федеративна карта Freifunk](https://federated-map.ffmuc.net/), [сповіщення, коли вузол офлайн](https://knotenalarm.ffmuc.net), [wg-access-server](https://github.com/freifunkMUC/wg-access-server) 1.0 і [firmware-signer](https://github.com/freifunkMUC/firmware-signer).
- **Pixelpings:** кожен IPv6-пінг малює піксель на [pixelpings.ffmuc.net](https://pixelpings.ffmuc.net/), наш власний проєкт, запущений паралельно з 40C3.
- **Політика та зустрічі:** позиції проти зберігання IP-адрес і проти контролю чатів, стенди в Аугсбурзі та на Corso Leopold.

У 2027 році ми хочемо перевести на Parker решту вузлів.

Підтримайте нас: [spende.ffmuc.net](https://spende.ffmuc.net) · [mitglieder.ffmuc.net](https://mitglieder.ffmuc.net) · [ffmuc.net/mitmachen](https://ffmuc.net/mitmachen/)

Дякуємо всім!

</section>
