---
layout: personal
title: Long Jump Calculator
permalink: /tools/long-jump/
description: Estimate how wind and venue conditions affect a long-jump mark.
---

<a class="project-back" href="{{ '/software/#web-tools' | relative_url }}">← Web Tools</a>

{% assign venues = 'Los Angeles,Mexico City,Hammerfest' | split: ',' %}
<form class="calculator" id="long-jump-calculator">
  <fieldset class="calculator-group">
    <legend>Observed jump</legend>
    <div class="calculator-fields">
      <label>Distance (m)
        <input name="mark" type="number" min="0.01" step="any" value="8.90" required>
      </label>
      <label>Venue
        <select name="observedVenue">
          {% for venue in venues %}
            <option{% if venue == 'Mexico City' %} selected{% endif %}>{{ venue }}</option>
          {% endfor %}
        </select>
      </label>
      <label>Wind (m/s)
        <input name="observedWind" type="number" min="-4" max="4" step="any" value="2" required>
      </label>
    </div>
  </fieldset>
  <fieldset class="calculator-group">
    <legend>Comparison conditions</legend>
    <div class="calculator-fields">
      <label>Venue
        <select name="targetVenue">
          {% for venue in venues %}
            <option>{{ venue }}</option>
          {% endfor %}
        </select>
      </label>
      <label>Wind (m/s)
        <input name="targetWind" type="number" min="-4" max="4" step="any" value="0" required>
      </label>
    </div>
  </fieldset>
  <p class="calculator-note">Enter tailwinds as positive and headwinds as negative, from −4 to +4 m/s.</p>
  <button class="button calculator-button" type="submit" disabled>Correct distance</button>
  <output class="calculator-result" id="long-jump-result" hidden></output>
  <noscript>Enable JavaScript to calculate the corrected distance.</noscript>
</form>

<p class="calculator-note">The starting example is Bob Beamon’s 8.90 m jump in Mexico City with a +2.0 m/s tailwind. The calculator uses the three venue scenarios in Table 3 and interpolates between the published wind speeds.</p>

<p><a href="{{ '/assets/pdf/souaiaia-mureika-2012-long-jump.pdf' | relative_url }}" download>Download manuscript (PDF)</a></p>

<script src="{{ '/assets/js/long-jump.js' | relative_url | bust_file_cache }}" defer></script>
