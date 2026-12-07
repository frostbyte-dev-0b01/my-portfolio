# my-portfolio

Personal portfolio site. Hand-written HTML and CSS, no build step, no JavaScript.

```
index.html           home page: intro, work, projects, experience, contact
projects/*.html      case-study pages (copy projects/example.html to add one)
css/style.css        the only stylesheet; design tokens are at the top
assets/fonts/        self-hosted IBM Plex Sans / Mono (SIL OFL, see OFL.txt)
```

**Preview locally:** open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

**Deploy:** GitHub Settings → Pages → "Deploy from a branch" → `main` / root.
