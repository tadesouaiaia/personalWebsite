---
layout: personal
title: Projects
permalink: /projects/
eyebrow: Projects
description: Explore research projects, their publications, and the software behind them.
---

<div class="research-grid">
{% for project in site.data.research_projects %}
  <a class="project-card" href="{{ '/research/' | append: project.slug | append: '/' | relative_url }}">
    <img src="{{ project.image | relative_url }}" alt="" width="680" height="360" loading="lazy">
    <div class="project-card-body">
      <span class="eyebrow">{{ project.tag }}</span>
      <h2>{{ project.title }}</h2>
      <p>{{ project.description }}</p>
      <span class="project-open">Explore project <span aria-hidden="true">→</span></span>
    </div>
  </a>
{% endfor %}
</div>
