---
layout: personal
title: sibArc
permalink: /tools/sibarc/
description: Calculate expected sibling percentiles or analyze sibling-pair trait data.
---

<a class="project-back" href="{{ '/software/#web-tools' | relative_url }}">← Web Tools</a>

<h2 id="sibling-percentile">Sibling percentile calculator</h2>

<fieldset class="calculator" id="sibling-calculator">
  <legend>Inputs</legend>
  <div class="calculator-fields">
    <label for="sibling-conditioning">Predict from
      <select id="sibling-conditioning">
        <option value="siblings">Siblings</option>
        <option value="parents">Parents</option>
      </select>
    </label>
    <label for="sibling-heritability">Trait heritability (h², 0 to 1)
      <input id="sibling-heritability" type="number" min="0" max="1" step="any" value="0.90" required>
    </label>
  </div>
  <fieldset class="calculator-group" id="sibling-inputs">
    <legend>Known siblings</legend>
    <div class="calculator-fields" id="sibling-percentiles">
      <label>Sibling 1 percentile
        <input id="sibling-percentile" type="number" min="0.01" max="99.99" step="any" value="99" required>
      </label>
    </div>
    <div class="calculator-options">
      <button class="calculator-button" id="sibling-add" type="button">Add sibling</button>
      <button class="calculator-button" id="sibling-remove" type="button" hidden>Remove last sibling</button>
    </div>
  </fieldset>
  <fieldset class="calculator-group" id="sibling-parents" hidden>
    <legend>Parents’ trait percentiles</legend>
    <div class="calculator-fields">
      <label>Parent 1 percentile
        <input type="number" min="0.01" max="99.99" step="any" value="50" required>
      </label>
      <label>Parent 2 percentile
        <input type="number" min="0.01" max="99.99" step="any" value="50" required>
      </label>
    </div>
    <p class="calculator-note">The mid-parent value is the average of the parents’ trait z-scores.</p>
  </fieldset>
  <p id="sibling-error" class="calculator-note" role="status" hidden></p>
  <div id="sibling-results" aria-live="polite">
    <p class="calculator-result"><span id="sibling-result-label">Most likely sibling trait value (percentile)</span> <output id="sibling-result" aria-live="off">85.24</output></p>
  </div>
  <template id="sibling-percentile-template">
    <label><span></span>
      <input type="number" min="0.01" max="99.99" step="any" required>
    </label>
  </template>
  <noscript>Enable JavaScript to recalculate the prediction.</noscript>
</fieldset>

<p class="calculator-note">Under the additive polygenic model, the most likely trait value is the peak of the predicted distribution on the z-score scale, shown here as a population percentile. The model assumes random mating and no shared environmental effect.</p>

<h2 id="analyze-sibling-pairs">Analyze sibling pairs</h2>

<form class="calculator genetic-analysis" data-tool="sibarc" data-worker="{{ '/assets/genetics/genetic-analysis-worker.js' | relative_url | bust_file_cache }}">
  <p id="genetic-file-help">Use a two-column CSV or whitespace-delimited file with one sibling pair per row. Put the index sibling’s trait value first. The file is analyzed in this browser.</p>
  <label class="analysis-drop">Drop a sibling file here or choose a file
    <input name="dataFile" type="file" accept=".csv,.tsv,.txt" aria-describedby="genetic-file-help" required>
  </label>
  <p><label><input name="normalize" type="checkbox" checked> Rank-normalize trait values</label></p>
  <div class="analysis-actions">
    <button class="button calculator-button" type="submit">Run sibArc</button>
    <button class="button" type="button" data-action="example">Run example</button>
    <button class="button" type="button" data-action="cancel" hidden>Cancel</button>
  </div>
  <p data-analysis-status role="status"></p>
  <div data-analysis-result hidden>
    <div class="analysis-actions">
      <a data-analysis-download download>Download results (TXT)</a>
      <a data-analysis-pdf download>Download figure (PDF)</a>
    </div>
    <figure class="analysis-preview" data-analysis-preview></figure>
    <pre tabindex="0" aria-label="sibArc results">sibArc results</pre>
  </div>
  <noscript>Enable JavaScript to run sibArc in the browser.</noscript>
</form>

<p><a href="https://www.sibarc.net/">sibArc</a> · <a href="https://doi.org/10.7554/elife.87522">Manuscript</a></p>

<script src="{{ '/assets/js/genetic-analysis.js' | relative_url | bust_file_cache }}" defer></script>

<script src="{{ '/assets/js/sibling-calculator.js' | relative_url | bust_file_cache }}" defer></script>
