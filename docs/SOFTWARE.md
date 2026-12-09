# Software cards

Edit `_data/software.json`. Cards appear in file order and link directly to the
external URL. There are no individual software pages to create.

To add a card, copy an entry and change `name`, `url`, `logo`, `description`, and
`link_label`. Put a logo in `assets/img/software/` and use its path in `logo`.
An empty logo string displays the software name instead. Keep commas between
entries, with no trailing comma after the final entry.

Edit `_pages/software.md` for the page heading or card markup, and
`assets/css/software.css` for card styling. Existing `personal.css` is unchanged.
Site search now reads this software list instead of the old repository listing.

Logos were retrieved from the software websites:
- https://www.sibarc.net/img/logo.jpg
- https://www.bridgeprs.net/img/fat_logo.png
- https://www.tailstests.org/img/POPOUT_LOGO_MAIN.jpg
- https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png

The tailTests website uses POPout branding; its card uses that existing logo.
