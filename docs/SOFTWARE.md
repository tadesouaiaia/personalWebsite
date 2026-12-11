# Software cards

Edit `_data/software.json`. Cards link directly to their external URLs.
The standard cards appear in file order, followed by the full-width cards.

To add a card, copy an entry and change `name`, `url`, `logo`, and
`description`. Put a logo in `assets/img/software/` and use its path in `logo`.
An empty logo string displays the software name instead. Keep commas between
entries, with no trailing comma after the final entry.
Set `full_width` to `true` to give a card its own row below the grid, as with GitHub.

Edit `_pages/software.md` for the page heading or card markup, and
`assets/css/software.css` for card styling. Existing `personal.css` is unchanged.
Site search now reads this software list instead of the old repository listing.

Logos were retrieved from the software websites:
- https://www.bridgeprs.net/img/fat_logo.png
- https://www.tailstests.org/img/POPOUT_LOGO_MAIN.jpg
- https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png

The sibArc and trackTools cards use custom marks saved in `assets/img/software/`.
The POPout card uses the logo from the tailTests website.
