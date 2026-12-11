---
layout: personal
title: Split-Stagger Calculator
permalink: /tools/tracktools/
description: Estimate the time advantage of a split-stagger start in a middle-distance track race.
---

<a class="project-back" href="{{ '/software/#web-tools' | relative_url }}">← Web Tools</a>

<form class="calculator" id="tracktools-calculator">
  <div class="calculator-fields">
    <label for="tracktools-track">Track
      <select name="track" id="tracktools-track">
        <option value="outdoor">Outdoor</option>
        <option value="indoor">Indoor</option>
      </select>
    </label>
    <label for="tracktools-distance">Race distance
      <select id="tracktools-distance" name="distance">
        <option value="800" data-indoor-only hidden disabled>800 m</option>
        <option value="1000">1000 m</option>
        <option value="1500" data-indoor-only hidden disabled>1500 m</option>
        <option value="1609.344" selected>Mile</option>
        <option value="2000">2000 m</option>
        <option value="3000">3000 m</option>
        <option value="3218.688">Two miles</option>
      </select>
    </label>
    <label for="tracktools-time">Finish time (m:ss or seconds)
      <input id="tracktools-time" name="time" type="text" value="3:42.66" required>
    </label>
    <label for="tracktools-start">Where the athlete started
      <select id="tracktools-start" name="start">
        <option value="front">Front group</option>
        <option value="back">Back group / waterfall</option>
      </select>
    </label>
    <label for="tracktools-turns">Split stagger
      <select id="tracktools-turns" name="turns">
        <option value="1">One turn</option>
        <option value="2" disabled>Two turns</option>
      </select>
    </label>
  </div>

  <details class="calculator-options" id="tracktools-options">
    <summary>Adjust lane and distance assumptions</summary>
    <p class="calculator-note" id="tracktools-defaults"></p>

    <fieldset class="calculator-group">
      <legend>Front group</legend>
      <div class="calculator-fields">
        <label for="tracktools-front-lane">Average lane on credited turns
          <input id="tracktools-front-lane" name="frontLane" type="number" min="1" step="any" value="5" required>
        </label>
        <label for="tracktools-front-extra">Extra distance run (m)
          <input id="tracktools-front-extra" name="frontExtra" type="number" min="0" step="any" value="0" required>
        </label>
      </div>
    </fieldset>

    <fieldset class="calculator-group">
      <legend>Back group / waterfall</legend>
      <div class="calculator-fields">
        <label for="tracktools-back-lane">Average lane on credited turns
          <input id="tracktools-back-lane" name="backLane" type="number" min="1" step="any" value="2.27" required>
        </label>
        <label for="tracktools-back-extra">Extra distance run (m)
          <input id="tracktools-back-extra" name="backExtra" type="number" min="0" step="any" value="5.33" required>
        </label>
      </div>
    </fieldset>
  </details>
  <button class="button calculator-button" type="submit" disabled>Correct time</button>
  <output class="calculator-result" id="tracktools-result" hidden></output>
  <noscript>Enable JavaScript to calculate the time advantage.</noscript>
  <figure class="tracktools-diagram" id="tracktools-diagram" hidden>
    <canvas width="920" height="384" role="img" aria-labelledby="tracktools-diagram-caption"></canvas>
    <figcaption id="tracktools-diagram-caption">
      <span class="tracktools-diagram-key"><i></i><span id="tracktools-athlete-path"></span></span>
      <span class="tracktools-diagram-key"><i class="tracktools-counterfactual-key"></i><span id="tracktools-counterfactual-path"></span></span>
      <span class="calculator-note" id="tracktools-diagram-description"></span>
    </figcaption>
  </figure>
</form>

<p><a href="https://github.com/tadesouaiaia/trackTools/blob/main/README_calibrateByStagger.md">Model and calibration</a> · <a href="https://arxiv.org/abs/2609.10833">Article</a></p>

<script src="{{ '/assets/js/tracktools.js' | relative_url | bust_file_cache }}" defer></script>
