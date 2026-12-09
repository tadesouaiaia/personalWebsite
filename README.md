# Tade Souaiaia — personal website

Jekyll site published at https://tadesouaiaia.com using GitHub Pages.

## Preview

```bash
cd ~/Website/repo
bundle exec jekyll serve --livereload
```

Open http://localhost:4000. Restart the server after changing `_config.yml`.
Dependencies are recorded in `Gemfile` and `Gemfile.lock` (Ruby 3.3.5).
On a new machine, run `bundle install` first.

## Edit

| Content | Location |
| --- | --- |
| Home, research, publications, software, teaching, CV | `_pages/` |
| Publication, project and navigation data | `_data/` |
| Header, footer, search and theme controls | `_layouts/personal.liquid` |
| Styles | `assets/css/personal.css` |
| Search and filtering behavior | `assets/js/personal.js` |
| Banner and portrait | `assets/img/teaching-banner-bright.png`, `assets/img/portrait-bright.png` |
| Research illustrations | `assets/img/research/` |

After editing publications: `python3 scripts/export_bibliography.py`.
To refresh the GitHub project list: `python3 scripts/refresh_repositories.py`.
See `CONTENT_SOURCES.md` for content provenance.

## Publish

```bash
git add -A
git commit -m "Update website"
git push
```

The **Deploy site** GitHub Actions workflow builds the site and publishes `_site`
to the `gh-pages` branch. `CNAME` retains the custom domain. Generated `_site`
and `.jekyll-cache` directories can be deleted and will be recreated locally.

## Cleanup

Unused al-folio demo content, maintainer tests, screenshots, reports, Docker
support, sample CV data and template automation have been removed. The Ruby
plugin dependencies remain pinned so this cleanup does not require a dependency
migration. The original license is retained.
