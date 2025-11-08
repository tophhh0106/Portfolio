# Gabayno Portfolio

Short description
- A personal portfolio website for Christopher M. Gabayno that showcases skills, projects, and a beginner HTML tutorial page. It includes a hero parallax header, about section, skills cards with 3D tilt, a flip-card project gallery, and a small tutorial page (learn.html).

Purpose and usage
- Purpose: Present portfolio content and simple learning resources. Use this repo to view the live portfolio locally, inspect layout/CSS patterns (parallax, 3D tilt, flip-cards), and reuse components for learning or personal sites.
- Main pages:
  - [index.html](index.html) — main portfolio page
  - [learn.html](learn.html) — HTML tutorial page

How to run locally
1. Clone or copy the project folder to your machine.
2. Recommended: serve with a simple local server (some features like linked assets and some browsers handle file:// differently):
   - Python 3:
     ```sh
     python -m http.server 8000
     ```
     Open http://localhost:8000/index.html
   - Node (http-server):
     ```sh
     npx http-server -c-1
     ```
3. Alternatively, open [index.html](http://_vscodecontentref_/0) or [learn.html](http://_vscodecontentref_/1) directly in your browser for quick checks.

Key files and functionality
- Layout and styles:
  - [style.css](http://_vscodecontentref_/2)
  - [learn.css](http://_vscodecontentref_/3)
- Scripts:
  - [main.js](http://_vscodecontentref_/4) — mobile menu and skills card 3D tilt. Main functions: [openMenu](http://_vscodecontentref_/5), [closeMenu](http://_vscodecontentref_/6).
  - [learn.js](http://_vscodecontentref_/7) — mobile menu handlers for the tutorial page. Main functions: [openMenu](http://_vscodecontentref_/8), [closeMenu](http://_vscodecontentref_/9).
- Content pages:
  - [index.html](http://_vscodecontentref_/10)
  - [learn.html](http://_vscodecontentref_/11)

Assets
- Image folders:
  - [pics](http://_vscodecontentref_/12)
  - [blues](http://_vscodecontentref_/13)
  - [parallax](http://_vscodecontentref_/14)

Credits
- Icons: Ionicons (used via CDN in HTML files).
  - CDN referenced in pages: ionicons v7.1.0
- Fonts:
  - "Press Start 2P" and "Playfair Display" (served via Google Fonts).
  - Licenses: Google Fonts (open source). See Google Fonts site for license details.
- Images:
  - Images used from the local [pics](http://_vscodecontentref_/15) folder (examples used in markup: `logo.png`, `picKo.png`, [background.png](http://_vscodecontentref_/16), `html.png`, `css.png`, `js.png`, `python.png`, `sql.png`, `htmlbg.png`, `cssbg.png`, `jsbg.png`, `pythonbg.png`, `sqlbg.png`, `firstWebImg.png`, `project2.png`, `posProject.png`). If any of these come from third-party sources, please add individual attribution files in the repo with original source and license. Otherwise they are treated as project-owned assets.

Notes and tips
- Mobile menu behavior is implemented in both [main.js](http://_vscodecontentref_/17) and [learn.js](http://_vscodecontentref_/18). The menu open/close functions are exposed so the HTML `onclick="closeMenu()"` links work.
- For development, enable a server (see "How to run locally") to avoid cross-origin or asset loading quirks.
- If you add third-party images or icons, include a short credits section or LICENSES directory with attribution.

Files in this workspace
- [index.html](http://_vscodecontentref_/19)
- [learn.html](http://_vscodecontentref_/20)
- [style.css](http://_vscodecontentref_/21)
- [learn.css](http://_vscodecontentref_/22)
- [main.js](http://_vscodecontentref_/23)
- [learn.js](http://_vscodecontentref_/24)
- [README.md](http://_vscodecontentref_/25)
- [parallax](http://_vscodecontentref_/26)
- [pics](http://_vscodecontentref_/27)
- [blues](http://_vscodecontentref_/28)