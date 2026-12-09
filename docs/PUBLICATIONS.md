# Editing publications

The source is `_bibliography/papers.bib`. Append or edit normal BibTeX entries
there. Each entry needs a unique citation key, title and year. Use `author`,
`journal` (or `booktitle`), `doi`, `url`, `volume`, `number`, and `pages` as usual.
For authors, separate names with `and`.

Restart Jekyll once after installing this plugin:

```bash
cd ~/Website/repo
bundle exec jekyll serve --livereload
```

Subsequent BibTeX edits rebuild the publication list and search index automatically.
Push changes normally to publish them through the existing GitHub Actions build.
No new gems are required: bibtex-ruby is already in Gemfile.lock via Jekyll Scholar.

## Ordering

Newest year first, then newest month. Month accepts `month = sep`,
`month = {September}`, or `month = {9}`. An ISO `date = {2026-09-15}` is also
accepted when year/month are absent. Unknown months go last within that year.
Ties retain the order of entries in the BibTeX file. Day does not affect sorting.

## Publication types

`@article` maps to Article; `@incollection`/`@inbook` to Book chapter;
`@patent` to Patent; `@book` to Book; `@inproceedings` to Conference paper.
Use `keywords = {Preprint}` or `keywords = {Conference abstract}` for those
categories. arXiv entries are recognized automatically. A `category` field can
explicitly override the type. Any new categories are added to the filter menu.

The existing `_data/publications.json` is ignored for publications at build time;
it can be deleted after verifying the new setup. The old `assets/bib/papers.bib`
is likewise replaced in the build output by an exact copy of the authoritative
source. Do not edit that old download copy. The old export script now only prints
instructions and cannot overwrite your BibTeX edits.

The manually selected homepage publications and project-page prose remain manually
curated. This change drives the full Publications list and site-wide search.
