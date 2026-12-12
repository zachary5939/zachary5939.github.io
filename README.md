# zachstallings.dev

My portfolio. One static page, served by GitHub Pages at [www.zachstallings.dev](https://www.zachstallings.dev/).
No framework, no JavaScript and no build step.

## Files

```
index.html         All content and copy
404.html           Shown for any address that doesn't exist
css/site.css       All styling; colors and sizes are in :root at the top
assets/img/        Portrait and project screenshots
assets/fonts/      Schibsted Grotesk (SIL Open Font License, see OFL.txt)
assets/og.jpg      Preview image used when the link is shared
assets/favicon.svg Site icon
assets/*.png       PNG copies of the icon for Safari and iOS, rendered from the SVG with sips
CNAME              Custom domain for GitHub Pages
```

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Editing

Everything is in `index.html`.

- **A project.** Copy an `<article class="feature">` (large) or `<article class="card">` (small) block.
  The last line of each block is `<p class="kind">` for something I built, or
  `<p class="kind kind--tested">` for something I tested.
- **A job.** Copy an `<article class="row">` block in the Experience section.
- **The résumé.** The intro links to `assets/Zachary-Stallings-Resume.pdf`. To update it, replace that file.

## Images

Screenshots are JPEGs shown at 16:10; the CSS crops anything else to fit. Large projects use two files,
800 and 1240 pixels wide. Small projects use two files, 400 and 800 pixels wide. On a Mac:

```bash
sips --resampleWidth 800 -s format jpeg -s formatOptions 74 source.png --out assets/img/name-800.jpg
```

Give every image real `alt` text and keep its `width` and `height` attributes in step with the file.
