---
layout: personal
title: Software & Tools
permalink: /software/
hide_page_heading: true
---

<link rel="stylesheet" href="{{ '/assets/css/software.css' | relative_url | bust_file_cache }}">

<section aria-labelledby="web-tools">
  <h1 class="software-directory-heading" id="web-tools">Web Tools and Demos</h1>
  <div class="calculator-directory">
    <div>
      <h2>Genetics</h2>
      <ul>
        <li><a href="{{ '/tools/sibarc/' | relative_url }}">sibArc</a> · Calculate an expected sibling percentile or analyze a file of sibling pairs.</li>
        <li><a href="{{ '/tools/popout/' | relative_url }}">POPout</a> · Test for departures from polygenic expectations using scores and trait values.</li>
      </ul>
    </div>
    <div>
      <h2>Athletics</h2>
      <ul>
        <li><a href="{{ '/tools/tracktools/' | relative_url }}">Split-Stagger Calculator</a> · Estimate the time advantage of a split-stagger start in a middle-distance track race.</li>
        <li><a href="{{ '/tools/long-jump/' | relative_url }}">Long Jump Calculator</a> · Estimate how wind and venue conditions affect a long-jump mark.</li>
      </ul>
    </div>
  </div>
</section>

<section class="software-packages" aria-labelledby="software-packages">
<h2 class="software-directory-heading" id="software-packages">Software Packages</h2>
{% assign software_cards = '' %}
{% assign wide_cards = '' %}
{% for tool in site.data.software %}
  {% capture card %}
  <a class="software-card{% if tool.full_width %} card-wide{% endif %}" href="{{ tool.url | escape }}">
    <div class="software-logo{% if tool.full_width %} card-wide-media{% endif %}">
      {% if tool.logo and tool.logo != '' %}
      <img src="{{ tool.logo | relative_url }}" alt="" width="600" height="240" loading="lazy">
      {% else %}
      <span class="software-wordmark" aria-hidden="true">{{ tool.name | escape }}</span>
      {% endif %}
    </div>
    <div class="software-card-body{% if tool.full_width %} card-wide-body{% endif %}">
      <h3>{{ tool.name | escape }} <span class="software-card-link" aria-hidden="true">↗</span></h3>
      <p>{{ tool.description | escape }}</p>
    </div>
  </a>
  {% endcapture %}
  {% if tool.full_width %}
    {% assign wide_cards = wide_cards | append: card %}
  {% else %}
    {% assign software_cards = software_cards | append: card %}
  {% endif %}
{% endfor %}
<div class="software-grid">
{{ software_cards }}
</div>
{% if wide_cards != '' %}
<div class="card-wide-row" style="padding-top: 48px;">
{{ wide_cards }}
</div>
{% endif %}
</section>
