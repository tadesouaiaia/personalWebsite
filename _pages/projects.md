---
layout: personal
title: Projects
permalink: /projects/
eyebrow: Projects
---

{% assign project_cards = '' %}
{% assign wide_cards = '' %}
{% for project in site.data.research_projects %}
  {% capture card %}
  <a class="project-card{% if project.full_width %} card-wide{% endif %}" href="{{ '/research/' | append: project.slug | append: '/' | relative_url }}">
    <div class="project-card-image{% if project.full_width %} card-wide-media{% endif %}">
      <img src="{{ project.image | relative_url }}" alt="" width="680" height="360" loading="lazy">
    </div>
    <div class="project-card-body{% if project.full_width %} card-wide-body{% endif %}">
      <h2>{{ project.title | escape }}</h2>
      <p>{{ project.description }}</p>
    </div>
  </a>
  {% endcapture %}
  {% if project.full_width %}
    {% assign wide_cards = wide_cards | append: card %}
  {% else %}
    {% assign project_cards = project_cards | append: card %}
  {% endif %}
{% endfor %}
<div class="research-grid">
{{ project_cards }}
</div>
{% if wide_cards != '' %}
<div class="card-wide-row" style="padding-top: 48px;">
{{ wide_cards }}
</div>
{% endif %}
