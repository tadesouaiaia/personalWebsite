---
layout: personal
title: Publications
permalink: /publications/
eyebrow: Papers & other work
description: Journal articles, preprints, conference abstracts, a book chapter, and a patent.
---

<div class="resource-bar"><a class="button primary" href="{{ '/assets/bib/papers.bib' | relative_url }}" download>Download BibTeX</a><a class="button" href="https://scholar.google.com/citations?user=eG92K3QAAAAJ">Google Scholar ↗</a><a class="button" href="https://orcid.org/0000-0003-3922-1372">ORCID ↗</a></div>
<div class="filters"><label>Search publications<input id="publication-search" type="search" placeholder="Title, author, year, or journal…"></label><label>Publication type<select id="publication-type"><option value="">All types</option><option>Article</option><option>Preprint</option><option>Conference abstract</option><option>Book chapter</option><option>Patent</option></select></label></div>
<p id="result-count" class="result-count" aria-live="polite">{{ site.data.publications.size }} entries</p>
<p id="no-results" hidden>No matching publications. Try a different search or publication type.</p>
{% for paper in site.data.publications %}
<article class="publication" data-type="{{ paper.category | escape }}" data-search="{{ paper.title | append: ' ' | append: paper.author | append: ' ' | append: paper.venue | append: ' ' | append: paper.year | downcase | escape }}">
  <div class="pub-meta"><span>{{ paper.year }}</span><span>{{ paper.category }}</span></div>
  <h2>{% if paper.url != '' %}<a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a>{% else %}{{ paper.title | escape }}{% endif %}</h2>
  <p class="authors">{{ paper.authors_display | escape }}</p>
  <p class="journal"><em>{{ paper.venue | escape }}</em>{% if paper.volume and paper.volume != '' %}, {{ paper.volume }}{% endif %}{% if paper.number and paper.number != '' and paper.category != 'Patent' %}({{ paper.number }}){% endif %}{% if paper.pages and paper.pages != '' %}, {{ paper.pages | replace: '--', '–' }}{% endif %}.</p>
  {% if paper.doi %}<a href="https://doi.org/{{ paper.doi }}">DOI ↗</a>{% elsif paper.url != '' %}<a href="{{ paper.url | escape }}">View {{ paper.category | downcase }} ↗</a>{% endif %}
  <details><summary>BibTeX citation</summary><pre><code>{{ paper.bibtex | escape }}</code></pre></details>
</article>
{% endfor %}
