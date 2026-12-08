# Joseph Moramarco — Portfolio

[![Checks](https://github.com/frostbyte-dev-0b01/my-portfolio/actions/workflows/checks.yml/badge.svg)](https://github.com/frostbyte-dev-0b01/my-portfolio/actions/workflows/checks.yml)

Source for my personal site: **[frostbyte-dev-0b01.github.io/my-portfolio](https://frostbyte-dev-0b01.github.io/my-portfolio/)**

I'm a member of the Senior Professional Staff at the Johns Hopkins University Applied Physics Laboratory, working on modeling, simulation, and autonomy software in C++ and Python. The site covers selected work, personal projects, and my [résumé](https://frostbyte-dev-0b01.github.io/my-portfolio/resume.html).

[![Screenshot of the site](.github/screenshot.png)](https://frostbyte-dev-0b01.github.io/my-portfolio/)

## Approach

The site is deliberately small:

- **Hand-written HTML and CSS.** No framework and no build step. The only JavaScript is a small, optional light/dark toggle (`js/theme.js`).
- **No runtime dependencies.** Fonts ([IBM Plex](https://github.com/IBM/plex)) are self-hosted, so pages make no third-party requests.
- **One stylesheet.** Design tokens (colors, type scale, spacing) are defined at the top of `css/style.css`. Colors follow the system light/dark setting by default, and the toggle can override it.
- **Single-source résumé.** `resume.html` is both the web résumé and the source of the PDF, so the two never drift apart.

## Structure

```
index.html               Home page: intro, work, projects, experience, contact
resume.html              Résumé (web version and PDF source)
projects/_template.html  Template for project case-study pages
css/style.css            Site styles and design tokens
css/resume.css           Résumé layout and print rules
js/theme.js              Light/dark theme toggle
assets/                  Fonts, images, and the generated résumé PDF
tools/                   Helper scripts: résumé PDF, asset versions
.github/workflows/       CI checks
```

## Local development

No setup required. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
# then visit http://localhost:8000
```

### Updating the résumé PDF

After editing `resume.html` or `css/resume.css`, regenerate `assets/Joseph-Moramarco-Resume.pdf` with either:

- **Browser:** open `resume.html` in Chrome → Print → Save as PDF (paper: Letter, margins: None).
- **Script:** `node tools/build-resume-pdf.js` (requires [Playwright](https://playwright.dev/)).

### After changing CSS or JavaScript

Pages link stylesheets and scripts with a version taken from the file's contents (`css/style.css?v=1a2b3c4d`). Each change gets a new URL, so returning visitors never get a stale cached copy. After editing a `.css` or `.js` file, run:

```sh
python3 tools/stamp_assets.py
```

## Checks

[`checks.yml`](.github/workflows/checks.yml) runs on pull requests, on pushes to `main`, and weekly:

| Check | Purpose |
|---|---|
| Links | Verifies every internal file and external URL with [lychee](https://github.com/lycheeverse/lychee), including the live site. |
| HTML lint | Validates markup with [html-validate](https://html-validate.org/) (rules in `.htmlvalidate.json`). |
| Asset versions | Checks that each page's CSS/JS links carry the right `?v=` version (see below). |
| Résumé PDF | On pull requests, fails if the résumé source changed but the PDF was not regenerated. |

## Deployment

Served by GitHub Pages from the root of `main`. Every merge to `main` deploys automatically.

## License

Site content, including text, résumé, and images, © Joseph Moramarco. All rights reserved.
IBM Plex fonts are licensed under the [SIL Open Font License 1.1](assets/fonts/OFL.txt).
