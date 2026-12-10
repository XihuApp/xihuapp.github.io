# Xihu website

The public site for Xihu (the app was called Aakhor while in development): home, about, support and the privacy policy that
the App Store and Google Play link to. Plain HTML and CSS on GitHub Pages, like the TimeFlew site.

## Edit

The pages are generated from `tools/build.py` so the name, address and shared head (SEO, Open Graph,
JSON-LD) stay consistent:

```
python3 tools/build.py
```

Commit the generated `.html`, `sitemap.xml`, `robots.txt` and `llms.txt` with the change.

Renaming: change `NAME` and `BASE` at the top of `tools/build.py`, rebuild, and update `SITE_URL` in
the app (`src/core/config.ts`) and the URLs in its `release/settings.json`.

## Publish (once)

1. On GitHub, create an organisation for the app (like TimeFlewApp), `XihuApp`.
2. Create the repo `xihuapp.github.io` in it (public), and push this folder to `main`.
3. Settings → Pages → Deploy from a branch → `main` / root. The site appears at
   https://xihuapp.github.io/ within a minute or two.
4. Search Console: add the URL-prefix property, verify with the HTML file Google gives you (commit it
   to the root and never delete it), then submit `sitemap.xml`. Same steps as TimeFlew
   (`pointless-app/release/launch/SEARCH-CONSOLE.md`).

## Keep true

The privacy policy describes the shipped app: no data collected, no network use, grown-ups links
behind a parent gate. Update it (and the store privacy forms) before shipping anything that changes
that, such as payments, cloud backup or analytics.

## Assets

- `assets/*.jpg`: real app screens (web build, 390×844 at 2×, resized to 590 wide).
- `assets/social-preview.jpg`: 1200×630 link preview.
- `assets/baloo-da-2-800.woff2`: Baloo Da 2 ExtraBold, subset to Latin + Bengali script, SIL OFL
  (`assets/OFL.txt`).
