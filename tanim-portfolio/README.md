# Imtiaz Ahmed Tanim, portfolio website

A one-page portfolio with Three.js scenes. Plain HTML, CSS and JavaScript: nothing to install or build.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub.
2. Choose **Add file > Upload files** and drag in everything inside this folder (not the folder itself). `index.html` must sit at the top level.
3. Commit the changes.
4. Open **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then save.
5. After a minute or two the site is live at `https://USERNAME.github.io/REPOSITORY/`.

## See it on your own computer

Open it through a small local server, because browsers block 3D textures on pages opened by double-click:

```
python -m http.server 8000
```

Then visit http://localhost:8000. The "Live Server" extension in VS Code also works.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure and fixed text |
| `css/style.css` | All styling, in page order |
| `js/main.js` | Services, industries, documents, social cards and the quote builder |
| `js/scroll.js` | Smooth scrolling and scroll animation |
| `js/hero.js` | Opening portrait with the liquid reveal |
| `js/services.js` | Full-screen services scene |
| `js/effects.js` | Page background and link hover effects |
| `images/` | Portraits, detail photo and logo |

## Common changes

Search for `EDIT HERE` in the `js` folder to find each list.

| To change | Where |
|---|---|
| Facebook, Instagram, YouTube, TikTok links | `js/main.js`, `SO`: put the address between the empty quotes |
| Services and their items | `js/main.js`, `SV` |
| Industries | `js/main.js`, `IN` |
| Document types | `js/main.js`, `DC` |
| Pictures in the opening portrait | `js/hero.js`, `LK` |
| Name, introduction, education | `index.html` |
| Page colours from white to black | `js/scroll.js`, `WAY` |
| Colour behind each service | `js/main.js`, `PH` |
| Main colours | `css/style.css`, first lines (`--b`, `--n`, `--c`). The 3D scenes keep their own colour lists in the `js` files |

The WhatsApp number and email address appear in both `index.html` and `js/main.js`. Change them in both.

New portraits should be transparent WebP files, 1199 x 1312 px, with the face in the same position as the current ones.

## Loaded from the internet

- [Three.js](https://threejs.org) 0.158.0 from jsDelivr (MIT licence)
- Rethink Sans from Google Fonts (SIL Open Font License)
