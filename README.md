# babybot — Professional Growth Forum (wireframe)

A multi-page, **wireframe-quality** static site for the *babybot* organization
(placeholder brand). Real structure, real navigation, placeholder content — built
for a public review pass on **GitHub Pages**.

Pure HTML/CSS/vanilla JS. **No build tools, no dependencies, no config.**

## Pages
| File | Page |
|------|------|
| `index.html` | Home — hero "Professional Growth Forum" |
| `about.html` | About Us — mission + values |
| `members.html` | Members — 5 member cards |
| `event-highlights.html` | Event Highlights — carousel (3) |
| `photos.html` | Photos — 3-column grid |
| `speaker-highlights.html` | Speaker Project Highlights — carousel (3) |
| `contact.html` | Contact Us — info + static form |
| `404.html` | Not-found page (GitHub Pages serves this automatically) |

Shared assets: `css/styles.css`, `js/main.js`.

## Features
- Consistent header on every page: **Home · About Us · Members · Event ▾ · Contact Us**
- **Event** dropdown (hover on desktop, tap-to-expand accordion on mobile)
- Active page highlighted via `aria-current="page"`
- Mobile hamburger menu
- Two carousels: **one item at a time**, left/right arrows, dot indicators,
  smooth CSS transition, user-controlled (no auto-advance)
- All "images" are CSS placeholders (gray box with a diagonal X)
- Accessibility: skip link, visible keyboard focus, `prefers-reduced-motion` support
- Fonts: Playfair Display (headings) + DM Sans (body) via Google Fonts
- Green / honeydew color palette

## Run locally
Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages
1. Push these files to a GitHub repo (root of the default branch).
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   pick your branch and the `/ (root)` folder.
3. The site goes live at `https://<user>.github.io/<repo>/`.

`.nojekyll` is included so files are served as-is.
