---
layout: personal
title: Run POPout
permalink: /tools/popout/
description: Test for departures from polygenic expectations using polygenic scores and trait values.
chart:
  chartjs: true
---

<a class="project-back" href="{{ '/software/#web-tools' | relative_url }}">← Web Tools</a>

<form class="calculator genetic-analysis" data-tool="popout" data-worker="{{ '/assets/genetics/genetic-analysis-worker.js' | relative_url | bust_file_cache }}">
  <p id="genetic-file-help">Use a two-column POP, CSV, or whitespace-delimited file with one person per row. Put the polygenic score first and the trait value second. The file is analyzed in this browser.</p>
  <label class="analysis-drop">Drop a POPout file here or choose a file
    <input name="dataFile" type="file" accept=".pop,.csv,.tsv,.txt" aria-describedby="genetic-file-help" required>
  </label>
  <div class="analysis-actions">
    <button class="button calculator-button" type="submit">Run POPout</button>
    <button class="button" type="button" data-action="example">Run example</button>
    <button class="button" type="button" data-action="cancel" hidden>Cancel</button>
  </div>
  <p data-analysis-status role="status"></p>
  <div data-analysis-result hidden>
    <div class="analysis-actions">
      <a data-analysis-download download>Download results (TXT)</a>
      <a data-popout-download download hidden>Download figure (PNG)</a>
    </div>
    <figure class="analysis-preview" data-popout-preview></figure>
    <pre tabindex="0" aria-label="POPout results">POPout results</pre>
  </div>
  <noscript>Enable JavaScript to run POPout in the browser.</noscript>
</form>

<p><a href="https://www.tailstests.org/">POPout</a> · <a href="https://doi.org/10.1038/s41586-026-10516-5">Manuscript</a></p>

{% al_charts_scripts %}
<script src="{{ '/assets/js/genetic-analysis.js' | relative_url | bust_file_cache }}" defer></script>
