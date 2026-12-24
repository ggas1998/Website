# Gabriele Giuseppe Antonio Satta, PhD — Academic Website
Static bilingual (EN/IT) academic website. Free hosting via GitHub Pages: Settings → Pages → Deploy from branch `main` / root.

## Files
- `index.html`: page content, in English
- `script.js`: Italian text (`IT` object), publication list, canopy illustration
- `styles.css`, `theme.js`: look and light/dark theme
- `404.html`: not-found page
- `assets/fonts/`: self-hosted Fraunces and Instrument Sans (SIL OFL)

The page loads nothing from third-party servers. The map is inline SVG drawn from Natural Earth data.

When you change an English text that has a `data-i18n` attribute, change the matching entry in `IT` too. The same applies to `data-i18n-alt`, `data-i18n-label` (aria-label), `data-i18n-content` and `data-i18n-placeholder`.

Without JavaScript, or if `script.js` fails, elements with class `needs-js` are hidden and `fallback` links are shown.

The "Peer-reviewed journal articles" figure is counted from `data/publications.json` (preprints, posters and Sherwood articles are excluded). The number written in `index.html` is only what shows before the data loads.
After editing CSS or JS, bump the `?v=` number in `index.html`.

Local preview: `python -m http.server` then open http://localhost:8000

## Publications
`data/publications.json` is generated from public ORCID record `0009-0001-7762-0676`. The workflow `.github/workflows/update-orcid.yml` runs daily and supports manual dispatch. It only commits when the list changes.

The script leaves the file untouched if ORCID returns nothing, or returns fewer than 70% of the works it returned last time. If you really did remove works, run it once with `ORCID_ALLOW_DROP=1`.

`data/manual_publications.json` adds works that are not on ORCID, and fills fields ORCID leaves empty (match by DOI or title). An entry without a `year` only fills fields and is never added as a new work. A `url` here replaces an ORCID link that points only to a site's home page. Set `authors_truncated` when a long author list is incomplete.

Local run:
```bash
python -m pip install -r requirements.txt
python scripts/update_orcid.py
```

## Updates
The website renders the three newest entries of `data/updates.json`. Write your own entries there (`title_it` and `text_it` are optional Italian versions).

`.github/workflows/update-linkedin.yml` checks public search results every six hours and adds up to two recent posts from your own LinkedIn profile. Posts found this way are marked `"auto": true` and only those are capped; entries without that mark are never removed, even if they link to your own posts. It uses no account credentials.

## Profiles
- ORCID: https://orcid.org/0009-0001-7762-0676
- Google Scholar: https://scholar.google.it/citations?user=EMTdLEsAAAAJ&hl=it
- LinkedIn: https://www.linkedin.com/in/gabriele-giuseppe-antonio-satta/

## Current information
- Affiliation: Free University of Bozen-Bolzano
- Based in: Bolzano, Italy
- Email: gsatta@unibz.it

