# Beef, veal, lamb and poultry cuts

A photoreal cow in a pasture that follows the real time and weather of Montreal. Left alone it lives its own day: it grazes, walks to its shed and comes back,
while the smaller animals walk around it. The cow, the calf, the lamb, the hen, the turkey, the duck and the goose can each be looked at from close by, turned and taken apart into their cuts. Click a part or an animal, or open the menu, to see
how tender it is, how to cook it, and a recipe for every product made from it. A slider looks inside: muscles, bones and organs. Follow the food through the body,
compare the skeletons, look inside a steak, or play Find it.
Every recipe can be cooked along with: big steps, timers, and amounts for the number of people at the table.

It is a plain static site: no build step, no server. The cow is a set of pictures
rendered in Blender, so it looks the same on a phone as on a big computer.

| File | What it is |
| --- | --- |
| `index.html`, `style.css`, `app.js` | the page and the player |
| `cow/` | the rendered cow and pasture, packed into a few files, and the click maps |
| `data.js`, `photos/` | products and photos, generated from the shop catalogue |
| `cuts.js` | tenderness, cooking advice, safe temperatures and sources. Edit this by hand to change the wording |
| `sky.js`, `cow/land/` | the sun, moon, season and weather, and the pasture pictures for each season and light |
| `recipes.js` | a recipe for every beef product. Edit this by hand too |
| `modes.js` | the Kosher, Halal and Regular switch: the cuts and recipes of the back half, and the words that change in each mode |
| `anatomy.js` | everything about muscles, bones and organs: the words, the charts, the body tours, the joints, the steaks and the sources |
| `cow/inside.js`, `cow/points.js` | the list of see-inside pictures, and where every organ and joint sits |
| `farm.js` | cuts, cooking advice and recipes for lamb, chicken and turkey |
| `more.js` | the same for veal, duck and goose, with their dishes from other countries |
| `world.js` | dishes from other countries for beef, lamb, chicken and turkey. One line per dish, edit by hand |
| `cook.js` | Cook along: the steps, the timers, and the sums for more or fewer people |
| `cow/close.js` | the list of close-up pictures of the small animals: turning, coming apart, and which piece is which cut |
| `cow/butcher.js` | the list of pictures of the butcher's view: the pieces of every animal without their skin (`bare-*.bin`, `lamb-bare-*.bin` and so on) |
| `cow/whole.js` | the list of pictures for Kosher mode, where the hindquarter of the cow and the lamb stays in one piece (`kopen-*.bin`, `kapart-*.bin`, `kbare-*.bin`) |
| `herd.js`, `cow/herd.js` | how the small animals behave, and the list of their pictures |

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

The hens are made from "[Chicken](https://sketchfab.com/3d-models/98830a78e8c54354a7fbe5ca8346fbf9)" by pooiloui2 and the turkey from
"[Turkey (textured)](https://sketchfab.com/3d-models/f1c8f97e85c84d288a1b663ce2b9bdcb)" by aellis43, and the lambs from
"[Sheep](https://sketchfab.com/3d-models/67abff7459f34afca11e3effab62c761)" by hendrikReyneke, all [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
modified (skeleton and movement added; the turkey also has new legs, eyes and colours, the lambs new proportions, eyes and wool; all three are cut into pieces with meat and bone added). The same rule applies: keep these credits.

The ducks are made from "[Duck](https://sketchfab.com/3d-models/278d7637c0da43058ae6bc06b0b99bf2)" by Chaitanya Krishnan and the geese from
"[Малый лебедь | Small swan](https://sketchfab.com/3d-models/b856c4f123694de3814645223fa3147a)" by darwinmuseum.ru, both [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
modified (new proportions and colours, skeleton and movement, cut into pieces with meat and bone added; the goose has the duck's feet). The calf is made from the cow. Keep these credits too.

Bones and hearts are built from scans of real ones, all [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), modified and completed:
"[lamb skeleton](https://sketchfab.com/3d-models/ae10ee3022bd4212970c723ffcae71fb)" by UNLMeat Collections,
"[Skull Cow](https://sketchfab.com/3d-models/63e27820d6354547ac8dfa27e2596ba6)" by Ravi Teja VFX,
"[Bird skeleton](https://sketchfab.com/3d-models/47561279b35642dbb1f169bbcbd3fca8)" by Emm (edemaistre),
"[Whole Cow Heart Fixed](https://sketchfab.com/3d-models/c49f873ba4be4193b880bdf624957dc4)" by VisibleHeartLabs,
"[Plastinated Whole Sheep Heart](https://sketchfab.com/3d-models/bf437f9641ba49e1928c39b13f42dcd0)" by VisibleHeartLabs. Keep these credits too.

The trees, plants, wood, straw and real skies come from [Poly Haven](https://polyhaven.com) (CC0, no credit required, given with thanks).
