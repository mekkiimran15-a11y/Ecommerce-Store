# RESHAM — Pakistani Ethnic Wear E-commerce (Assignment Project)

A long-scroll, multi-section e-commerce demo website for Pakistani dresses/suits
(lawn, chiffon, silk, organza, bridal, casual). Pure HTML/CSS/JS — no build
tools, no npm install needed.

## Files
```
resham-store/
├── index.html      → all page sections (hero, categories, product grids, fabric guide, footer, etc.)
├── style.css        → color scheme, layout, responsive design
├── script.js         → product data, click-to-view detail modal, cart, search & filters
└── README.md
```

## Features
- 16 sample products across Lawn, Chiffon, Silk, Organza, Bridal and Casual
- Click any product card → detail modal opens with price, fabric, description,
  size selector, "Add to Bag" / "Buy Now"
- Sliding cart drawer with quantity, remove, and running subtotal
- Category filter pills + live search box
- Fabric guide section explaining Lawn / Chiffon / Silk / Organza
- Fully responsive (mobile hamburger menu, adaptive grids)
- No external JS frameworks or build step — works by just opening the file

## Run it locally in VS Code (localhost link)

1. Open the `resham-store` folder in VS Code (`File → Open Folder…`).
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions
   panel (`Ctrl+Shift+X`, search "Live Server").
3. Right-click `index.html` in the file explorer → **"Open with Live Server"**.
4. VS Code will open your browser at something like:
   ```
   http://127.0.0.1:5500/index.html
   ```
   That's your localhost link — the page auto-reloads whenever you save a file.

**No Live Server installed?** You can also run a quick local server from the
terminal inside the folder:
```bash
# Python 3
python -m http.server 5500
# then open http://localhost:5500 in your browser
```

## Deploy it (free, no backend needed)

**Option A — Netlify (fastest, drag & drop)**
1. Go to https://app.netlify.com/drop
2. Drag the whole `resham-store` folder onto the page.
3. Netlify gives you a live URL instantly (e.g. `random-name.netlify.app`).

**Option B — GitHub Pages**
1. Create a new GitHub repo and push these files to it.
2. Go to repo **Settings → Pages**.
3. Under "Source", pick the `main` branch and `/root` folder → Save.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

**Option C — Vercel**
1. Go to https://vercel.com/new and import the GitHub repo (or drag-drop via
   the Vercel CLI: `vercel` inside the folder).
2. Since it's static HTML, no build settings are needed — deploy as is.

## Notes for your submission
- Product images use https://picsum.photos as free placeholder photography —
  swap the `seed:"..."` values in `script.js`, or replace the `img src` URLs,
  with your own product photos before a real launch.
- Checkout is a UI demo only (no real payment gateway is wired up).
- Colors: deep maroon (`#7A1C2E`), gold (`#C89B3C`), forest green (`#1F4536`)
  and cream (`#FBF3E7`) — inspired by Pakistani ethnic-wear branding.
