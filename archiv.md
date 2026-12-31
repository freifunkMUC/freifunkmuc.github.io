---
layout: single
title: Archiv
description: "Alle Neuigkeiten von Freifunk München, nach Jahren sortiert."
permalink: /archiv/
author_profile: false
classes: wide
---

Alle Neuigkeiten von Freifunk München, nach Jahren sortiert. Du kannst auch
nach [Kategorien]({{ '/categories/' | relative_url }}) stöbern.

{% assign posts_by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
{% for year in posts_by_year %}
## {{ year.name }}

<ul class="archive-posts">
{% for post in year.items %}
  <li class="archive-post">
    <time class="archive-post__date" datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%d.%m.%Y" }}</time>
    <a class="archive-post__link" href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
    {% include post-translations.html post=post %}
  </li>
{% endfor %}
</ul>
{% endfor %}
