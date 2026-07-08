# Alex Rivera — Portfolio

A sophisticated, single-page portfolio for a **Data & AI leader**, built as a fast,
zero-build static site and ready to deploy to **GitHub Pages**.

> Content is placeholder ("Alex Rivera") — edit [`src/data/portfolio.js`](src/data/portfolio.js)
> and the copy in `index.html` to make it yours.

---

## ✨ Features

- **Modern editorial design** — dark aurora background, gradient accents, glassy cards, subtle grid.
- **Data-driven content** — experience, expertise, projects, talks, and testimonials all render
  from one config file (`src/data/portfolio.js`). No HTML surgery to update your work.
- **Interactive polish** — scroll-reveal animations, animated count-up stats, sticky nav with
  scroll progress + active-section highlighting, filterable project cards, mobile menu.
- **Printable résumé** — a dedicated `/resume/` page styled for screen *and* print-to-PDF.
- **Responsive & accessible** — works from 320px to widescreen; respects `prefers-reduced-motion`.
- **No build step, no dependencies** — plain HTML/CSS/JS. Just open it or serve it.

---

## 📁 Project structure

```
portfolio-demo/
├── index.html              # main single-page site
├── css/
│   └── styles.css          # full design system + components
├── src/
│   ├── js/
│   │   └── main.js         # rendering + interactions
│   └── data/
│       └── portfolio.js    # ← EDIT THIS: all your content
├── resume/
│   ├── index.html          # printable résumé page
│   └── resume.css          # résumé styles (screen + print)
├── assets/
│   ├── icons/favicon.svg   # site favicon / logo mark
│   └── img/og-cover.svg    # social share image
├── temp/                   # scratch/working files (safe to ignore)
├── .nojekyll               # tells GitHub Pages to serve files as-is
└── README.md
```

---

## 🖥️ Run locally

No dependencies required. From this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(Or simply open `index.html` in a browser — the fonts load from Google Fonts over the network.)

---

## 🚀 Deploy to GitHub Pages

1. Create a new GitHub repo and push this folder's contents to it:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source = Deploy from a branch**,
   **Branch = `main`**, folder = **`/ (root)`**, then **Save**.
4. Your site goes live at `https://<you>.github.io/<repo>/` within a minute or two.

The included `.nojekyll` file ensures GitHub Pages serves the `src/` and `assets/`
folders untouched.

> **Custom domain?** Add a `CNAME` file with your domain, or set it under Settings → Pages.

---

## 🎨 Customize

| To change… | Edit… |
|---|---|
| Your name, roles, stats, all list content | `src/data/portfolio.js` and hero copy in `index.html` |
| Colors, spacing, fonts | the `:root` tokens at the top of `css/styles.css` |
| Résumé content | `resume/index.html` |
| Logo / favicon | `assets/icons/favicon.svg` (and the inline SVG in the nav) |
| Real profile photo | drop `portrait.jpg` into `assets/img/` and swap the SVG in the hero |
| Contact form target | the `mailto:` in `src/js/main.js` (or wire a form service like Formspree) |

---

Crafted as a clean, hackable foundation — swap in your story and ship it.
