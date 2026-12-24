---
layout: page
title: "Selected projects"
eyebrow: "Work index"
description: "Applied AI projects documented as systems: problem, decisions, implementation and what I learned."
permalink: /projects/
prose: false
---

<div class="index-grid">
  {% assign sorted_projects = site.projects | sort: 'importance' %}
  {% for project in sorted_projects %}
    <article class="index-card">
      <div class="index-card-meta"><span>0{{ forloop.index }}</span><time>{{ project.date | date: '%Y' }}</time></div>
      <p class="eyebrow">{{ project.category }}</p>
      <h2><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h2>
      <p>{{ project.description }}</p>
      <div class="tag-list">{% for tag in project.tags %}{% include tag.html %}{% endfor %}</div>
      <span class="card-link" aria-hidden="true">Open case study <span class="icon icon-arrow-up-right" aria-hidden="true"></span></span>
    </article>
  {% endfor %}
  {% for post in site.posts %}{% if post.demo == 'drift-or-skew' %}{% include demos/drift-or-skew-card.html %}{% endif %}{% if post.demo == 'release-gate' %}{% include demos/release-gate-card.html %}{% endif %}{% endfor %}
</div>
