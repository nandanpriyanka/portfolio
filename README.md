# Priyanka Nandan — personal site

Static site. No build step, no server. Deploy the contents of this folder as-is.

    index.html          the site
    ds/                 design-system tokens + component bundle
    assets/portrait.jpg portrait
    cv.pdf              downloadable CV

## Deploy — free options

**Netlify Drop** — drag this folder onto https://app.netlify.com/drop. Live immediately.

**Cloudflare Pages** — Create project → Direct upload → drop this folder.

**GitHub Pages** — push this folder to a public repo, then Settings → Pages →
Deploy from branch → main → / (root).

## Notes

- React, ReactDOM, Babel and Lucide load from unpkg at runtime; the page needs
  internet access on first load. Fonts come from Google Fonts.
- Everything else is local. Nothing tracks visitors.
- Update the CV by replacing cv.pdf with the same filename.
