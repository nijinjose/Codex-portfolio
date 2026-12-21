---
layout: page
title: "Engineering notes"
eyebrow: "Writing index"
description: "Long-form notes on production ML, MLOps, cloud systems and building AI that organisations can trust."
permalink: /writing/
prose: false
---

<div class="writing-index">
  {% for post in site.posts %}
    <article class="writing-index-item">
      <div class="writing-index-meta">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%d %b %Y' }}</time>
        <span>{{ post.content | number_of_words | divided_by: 200 | plus: 1 }} min read</span>
      </div>
      <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
      <p>{{ post.description }}</p>
      <div class="tag-list">{% for tag in post.tags %}<span>#{{ tag }}</span>{% endfor %}</div>
    </article>
  {% endfor %}
</div>
