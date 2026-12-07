# my-portfolio

Personal portfolio site. Hand-written HTML and CSS, no build step, no JavaScript.

```
index.html               home page: intro, work, projects, experience, contact
resume.html              résumé (web version, and the source of the PDF)
projects/_template.html  case-study template: copy to projects/<name>.html
css/style.css            site stylesheet; design tokens are at the top
css/resume.css           résumé layout and print rules
assets/fonts/            self-hosted IBM Plex Sans / Mono (SIL OFL, see OFL.txt)
assets/*.pdf             generated résumé PDF
tools/                   optional helper to regenerate the PDF
```

**Preview locally:** open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

**Update the résumé PDF:** edit `resume.html`, then either
- open it in Chrome → Print → Save as PDF (paper: Letter, margins: None), saving to `assets/Joseph-Moramarco-Resume.pdf`, or
- run `node tools/build-resume-pdf.js` (requires Playwright).

**Deploy:** GitHub Settings → Pages → "Deploy from a branch" → `main` / root.

**Checks (GitHub Actions):** `.github/workflows/checks.yml` checks every link and local file and lints the HTML (rules in `.htmlvalidate.json`) on pushes to `main`, on pull requests, and weekly. On pull requests it also fails if `resume.html` or `css/resume.css` changed without a regenerated PDF.
