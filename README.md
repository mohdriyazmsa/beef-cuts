# Beef cuts

A photoreal cow in a pasture that follows the real time and weather of Montreal. It grazes, walks to its shed and back, turns, and comes apart into its cuts. Click a part, or open the menu, to see
how tender it is, how to cook it, and every product made from it.

It is a plain static site: no build step, no server. The cow is a set of pictures
rendered in Blender, so it looks the same on a phone as on a big computer.

| File | What it is |
| --- | --- |
| `index.html`, `style.css`, `app.js` | the page and the player |
| `cow/` | the rendered cow and pasture, packed into a few files, and the click maps |
| `data.js`, `photos/` | products and photos, generated from the shop catalogue |
| `cuts.js` | tenderness, cooking advice, safe temperatures and sources. Edit this by hand to change the wording |
| `sky.js`, `cow/land/` | the sun, moon, season and weather, and the pasture pictures for each season and light |
| `recipes.js` | a recipe for every product. Edit this by hand too |

## Time and weather

The sun, moon and stars are worked out from the clock in Montreal. Every ten minutes the page asks
Environment and Climate Change Canada's open data service for the current weather and the snow on the ground.
No key is needed and nothing about the visitor is sent. If it cannot be reached, the page shows an ordinary day.

To look at another moment, add it to the address, for example
`?at=2026-06-21T05:20&wx=a few clouds` or `?at=2027-01-15T19:30&wx=light snow&snow=20`.

## Add products or photos

`data.js` and `photos/` are made by a small program on the shop computer, not by hand:

1. Type the product into **Website products.xlsx** (name and cut; the sheet "How to use" explains the rest).
2. Put its photo, named like the product, in the folder **Website photos**. White paper underneath and daylight work best.
3. Double-click **Update website.bat**.
4. Upload `data.js` and the `photos` folder to GitHub again (**Add file > Upload files**, drag them in, commit).

## Put it online with GitHub Pages

1. On github.com, create a new **public** repository, for example `beef-cuts`.
2. Choose **uploading an existing file**, drag in everything inside this folder (including the `cow` and `photos` folders), and commit.
3. Open **Settings > Pages**. Under **Branch** pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is at `https://mohdriyazmsa.github.io/beef-cuts/`.

Opening `index.html` by double-clicking shows the page with a still cow. Browsers only
allow the moving one on a real website address.

## Credit

Weather data source: [Environment and Climate Change Canada](https://eccc-msc.github.io/open-data/). Keep this credit too.

The cow is made from "[Cow Model](https://sketchfab.com/3d-models/dd6d0ae5da8849b49cce1dc8f8950b52)"
by Thunk3D 3D Scanner, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
modified (cut into pieces, coat, hair and meat added). Keep this credit, here and on the
page, for as long as the pictures are used: the licence requires it.

The trees, plants, wood, straw and real skies come from [Poly Haven](https://polyhaven.com) (CC0, no credit required, given with thanks).
