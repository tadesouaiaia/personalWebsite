---
layout: personal
title: Software
permalink: /software/
description: Research software, documentation, and source code.
---

<link rel="stylesheet" href="{{ '/assets/css/software.css' | relative_url }}">
<div class="software-grid">
{% for tool in site.data.software %}
  <a class="software-card" href="{{ tool.url | escape }}">
    <div class="software-logo">
      {% if tool.logo and tool.logo != '' %}
      <img src="{{ tool.logo | relative_url }}" alt="" width="600" height="240" loading="lazy">
      {% else %}
      <span class="software-wordmark" aria-hidden="true">{{ tool.name | escape }}</span>
      {% endif %}
    </div>
    <div class="software-card-body">
      <h2>{{ tool.name | escape }}</h2>
      <p>{{ tool.description | escape }}</p>
      <span class="software-card-link">{{ tool.link_label | default: 'Visit website' | escape }} <span aria-hidden="true">↗</span></span>
    </div>
  </a>
{% endfor %}
</div>
