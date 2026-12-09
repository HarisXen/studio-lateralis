# Lateralis — studiolateralis.com

Site of the architecture studio Lateralis (Πρέβεζα), published with GitHub Pages.
GitHub Pages builds it with Jekyll automatically on every push to `development`.

## Where things are

| Path | What it holds |
| --- | --- |
| `_layouts/default.html` | Page frame: `<head>`, SEO tags, loader, sidebar, scripts |
| `_includes/sidebar.html` | Logo, main menu, Instagram link, mobile menu button |
| `_includes/seo.html` | Description, canonical, Open Graph and Google structured data |
| `_data/business.yml` | Address, phone, email, hours, Instagram — edit once, used everywhere |
| `_data/navigation.yml` | Menu items and their order (`hidden: true` hides one) |
| `assets/css/site.css` | All styles |
| `assets/js/site.js` | Intro loader and mobile menu |
| `index.html`, `ypiresies/`, `omada/`, `epikoinonia/` | Page content, with title and description at the top |
| `images/` | Logo, photos, numerals |
| `about/`, `services/`, `contact/` | Redirects from the old site's addresses |
| `sitemap.xml`, `robots.txt` | For search engines (the sitemap lists pages automatically) |

## Adding a page

Create `new-page/index.html` that starts with:

```
---
title: "Page title | Lateralis"
description: "One or two sentences for Google."
nav: new-page
---
<main class="main">…</main>
```

and add it to `_data/navigation.yml` if it should appear in the menu.

## Projects page (hidden)

The projects pages (Έργα) are hidden for now. The full version with them is on the
`with-erga` branch; to bring them back, port those pages and remove `hidden: true`
from the ΕΡΓΑ entry in `_data/navigation.yml`.

## Previewing locally (optional)

With Ruby installed: `gem install jekyll -v 3.10.0 && jekyll serve`, then open
http://localhost:4000.
