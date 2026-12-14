# Nischal Mahat — Portfolio

Research portfolio: projects, BSc thesis, certifications and gallery.

**Live site:** https://nischalmahat.github.io/

Plain HTML, CSS and JavaScript. No build step — push to `main` and GitHub Pages
serves it. The repository must stay named `nischalmahat.github.io` so the site is
served from the root address, which every link, the canonical tags and the
sitemap depend on.

## URLs

Each page is a folder with an `index.html`, so the addresses have no `.html`:

| Page | URL |
|---|---|
| Home | `/` |
| Projects | `/projects/` |
| Independent research project | `/projects/kp-research/` |
| Complete workflow | `/projects/kp-workflow/` |
| BSc thesis | `/projects/thesis/` |
| Certifications | `/certifications/` |
| Gallery | `/gallery/` |
| Contact | `/contact/` |

The old `*.html` files are kept at the root as redirect stubs, so any link
shared before the move still arrives at the right page. They are marked
`noindex` and point a canonical tag at the new address, so search engines
only ever index the clean URL.

## Editing

- Page content: the `index.html` inside that page's folder.
- Shared styles: `css/style.css`. Thesis and project pages add `css/thesis.css`
  and `css/project.css`.
- Scripts: `js/script.js` (navigation, gallery, lightbox), `js/thesis.js`
  (contents sidebar, reading progress), `js/icons.js` (inline icon set).
- Images: `assets/images/`. Social preview cards: `assets/images/social/`.

All links and asset paths are root-relative (`/css/style.css`,
`/projects/thesis/`), so a page works at any folder depth. Keep that style when
adding links.

When you add a page, add it to `sitemap.xml` and to the footer nav in every
page so it stays reachable from everywhere.

Project code lives in its own repository:
https://github.com/nischalmahat/klebsiella-amr-one-health
