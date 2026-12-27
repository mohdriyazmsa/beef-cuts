/* Three ways to look at the same animals: kosher, halal and regular.
 * What changes: which half of the animal you see, what the recipes use, and how the meat is prepared.
 * The shop's products are kosher. In halal mode they are not listed: in Canada, food called halal must name who certified it.
 */
window.MODES = {
  kosher: { name: 'Kosher', say: 'The front half of the animal. The meat is soaked and salted, and never cooked with milk or butter.', bird: 'The whole bird. The meat is soaked and salted, and never cooked with milk or butter.' },
  halal: { name: 'Halal', say: 'The whole animal, front and back. No wine or beer in any recipe. Buy from a butcher who can tell you who certified the meat.', bird: 'The whole bird. No wine or beer in any recipe. Buy from a butcher who can tell you who certified the meat.' },
  regular: { name: 'Regular', say: 'The whole animal, front and back, and every way of cooking it.', bird: 'The whole bird, and every way of cooking it.' },
};

/* the back half: seen in halal and regular mode only (same layout as cuts.js) */
window.BACK = { beef: ['loin', 'rump', 'round', 'flank', 'hind-shank'], lamb: ['lamb-loin', 'lamb-leg'], veal: ['veal-loin', 'veal-leg'] };
Object.assign(window.CUTS, {
  'loin': { name: 'Loin and sirloin', fr: 'Longe et surlonge', t: 1, where: 'Along the back, from the last rib to the hip.',
    why: 'These muscles hardly move. The tenderloin, hidden under the backbone, came out softest of 40 beef muscles. The strip beside it is nearly as soft. The sirloin, close to the hip, is firmer.', cook: { grill: 2, pan: 2, roast: 2, stir: 1 },
    time: 'Strip, T-bone and tenderloin steaks: 3 to 5 minutes a side for 1 inch.', avoid: 'Stewing or braising. There is little collagen to melt, so it only goes dry.', tip: 'A T-bone is two steaks in one: strip on one side of the bone, tenderloin on the other.' },
  'rump': { name: 'Rump', fr: 'Croupe', t: 3, where: 'Behind the hip, above the thigh.',
    why: 'It pushes the animal forward. Lean, with a good beefy taste.', cook: { roast: 2, braise: 2, grill: 1, stir: 1 },
    time: 'Roast to medium-rare, or braise 2½ to 3 hours.', avoid: 'Roasting past medium.', tip: 'Rest it 15 minutes, then slice very thin across the grain.' },
  'round': { name: 'Round', fr: 'Ronde', t: 4, where: 'The thigh.',
    why: 'Big, lean walking muscles. The outside works hardest and is the toughest.', cook: { braise: 2, slow: 1, roast: 1, stir: 1 },
    time: 'Braise about 3 hours. The inside round can be roasted to medium-rare.', avoid: 'Thick steaks on a hot grill.', tip: 'The eye of round looks just like a tenderloin, but it is not soft. Cook it slowly, or slice it paper-thin.' },
  'flank': { name: 'Flank', fr: 'Flanc', t: 3, where: 'The belly, in front of the back leg.',
    why: 'One flat muscle with long, thick threads. Cut the short way across them, it is a pleasure. Cut along them, it is like string.', cook: { grill: 2, stir: 2, pan: 1, braise: 1 },
    time: 'Very hot, 4 to 5 minutes a side, to medium-rare.', avoid: 'Slicing along the grain.', tip: 'You can see the threads. Turn the knife straight across them.' },
  'hind-shank': { name: 'Hind shank', fr: 'Jarret arrière', t: 5, where: 'The lower back leg.',
    why: 'Many small muscles that never rest, wrapped in white skins of collagen. Slow heat turns those into gelatine.', cook: { braise: 2, slow: 2, simmer: 2 },
    time: 'Braise 3 to 4 hours.', avoid: 'Any quick, dry heat.', tip: 'Sliced across the bone it is osso buco. Eat the marrow with a small spoon.' },
  'lamb-loin': { name: 'Loin', fr: 'Longe', t: 1, where: 'Along the back, behind the rack.', why: 'It hardly works, so it is the softest part of the lamb. The chops look like tiny T-bones.', cook: { grill: 2, pan: 2, roast: 2 },
    time: 'Chops: 3 to 4 minutes a side.', avoid: 'Cooking past medium.', tip: 'Stand the chops on their fat edge for the first minute, so it turns crisp.' },
  'lamb-leg': { name: 'Leg', fr: 'Gigot', t: 2, where: 'The back leg, from the hip to the heel.', why: 'It walks all day, but the animal is young, so it still roasts well. It is the biggest cut of the lamb.', cook: { roast: 2, grill: 1, braise: 1, slow: 1 },
    time: 'Roast at 325°F (165°C), about 20 minutes a pound, to 145°F (63°C) inside.', avoid: 'Carving it straight from the oven.', tip: 'Rest it 20 minutes. Boned and opened flat, it also grills in 30 minutes.' },
});
/* which cut a muscle of the back half ends up in */
window.BACK_MUSCLE = { obliqueint: 'flank', tensor: 'loin', gluteus: 'loin', biceps: 'rump', semitendinosus: 'round', semimembranosus: 'round', quadriceps: 'round', gastrocnemius: 'hind-shank', extensors_hind: 'hind-shank' };
window.LAMB_BACK = { loin: 'lamb-loin', flank: 'lamb-brisket', rump: 'lamb-leg', round: 'lamb-leg', 'hind-shank': 'lamb-leg' };
window.VEAL_BACK = { loin: 'veal-loin', flank: 'veal-breast', rump: 'veal-leg', round: 'veal-leg', 'hind-shank': 'veal-leg' };

/* recipes for the back half: no alcohol, no milk, so they fit every table (same layout as recipes.js) */
const BACK_BOOK = [
  ['loin', 'Pepper steak from the strip', 4, '25 minutes', 'steak', '4 strip or sirloin steaks, 1 inch thick;1 tbsp oil;1 tbsp coarse black pepper;1 tsp salt;2 cloves garlic, crushed;2 sprigs thyme', 'Take the steaks out 30 minutes before. Pat them dry, then press in the pepper and salt.|Heat the oil in a heavy pan until it just smokes.|Sear 3 to 5 minutes a side. Add the garlic and thyme for the last minute and spoon the hot fat over.|Rest 5 minutes before you cut.'],
  ['loin', 'Roast beef tenderloin', 6, '1 hour', 'roast', '3 lb (1.4 kg) beef tenderloin, tied;2 tbsp olive oil;1½ tsp salt;1 tbsp mustard;1 tbsp chopped rosemary;3 cloves garlic, crushed', 'Heat the oven to 425°F (220°C). Salt the meat and brown it on every side in the oil.|Mix the mustard, rosemary and garlic and brush it over.|Roast 25 to 35 minutes. Start checking the middle early, because it is thin.|Rest 15 minutes and take off the string.'],
  ['rump', 'Rump roast with onion gravy', 8, '2 hours', 'roast', '4 lb (1.8 kg) rump roast;2 tsp salt;1 tsp pepper;2 tbsp oil;3 onions, sliced;2 cups beef stock;1 tbsp flour', 'Salt the roast and leave it an hour if you can. Brown it all over in the oil.|Put it on the onions and roast at 325°F (165°C), about 20 minutes a pound.|Take the meat out to rest. Stir the flour into the onions, add the stock and simmer 5 minutes.|Slice as thin as you can.'],
  ['round', 'Slow-braised round with carrots', 8, '3 hours 30 minutes', 'tender', '4 lb (1.8 kg) round roast;2 tsp salt;2 tbsp oil;3 onions, sliced;6 carrots, in chunks;1 can whole tomatoes;2 cups beef stock;2 bay leaves', 'Salt the meat and brown it well on every side.|Soften the onions in the same pot. Crush in the tomatoes, add the stock and bay.|Return the meat, cover and cook at 325°F (165°C) for 2 hours.|Add the carrots and cook 1 more hour. Slice across the grain and serve in the sauce.'],
  ['round', 'Quick beef and pepper stir-fry', 4, '25 minutes', 'thin', '1½ lb (700 g) inside round;3 tbsp soy sauce;1 tbsp cornstarch;2 tbsp oil;3 peppers, in strips;1 onion, sliced;1 tbsp grated ginger;2 cloves garlic', 'Put the meat in the freezer for 20 minutes, then slice it very thin across the grain. Mix with the soy and cornstarch.|Fry the meat in two batches on the highest heat, 1 to 2 minutes each. Take it out.|Fry the vegetables, ginger and garlic for 3 minutes.|Return the meat, toss once and serve over rice.'],
  ['flank', 'Grilled flank steak with lime and cumin', 5, '25 minutes, plus marinating', 'steak', '2 lb (900 g) flank steak;¼ cup lime juice;3 tbsp olive oil;3 cloves garlic, crushed;2 tsp cumin;1½ tsp salt', 'Mix everything and marinate the steak for 2 to 8 hours in the fridge.|Pat it dry and get the grill very hot.|Grill 4 to 5 minutes a side.|Rest 10 minutes. Find the long threads and slice thinly, straight across them.'],
  ['hind-shank', 'Osso buco with tomato and orange', 6, '3 hours 30 minutes', 'tender', '6 thick slices of shank, bone in;2 tsp salt;¼ cup flour;3 tbsp olive oil;2 onions, 2 carrots and 2 celery sticks, diced;1 can diced tomatoes;2 cups beef stock;1 strip of orange peel;Parsley, garlic and lemon peel, chopped', 'Tie a string round each slice so it keeps its shape. Salt and flour them, then brown in the oil.|Soften the vegetables. Add the tomatoes, stock and orange peel.|Return the meat, cover and cook at 325°F (165°C) for about 3 hours.|Scatter the parsley, garlic and lemon peel over the top.'],
  ['lamb-loin', 'Loin chops with mint and lemon', 4, '20 minutes', 'steak', '8 lamb loin chops;1 tsp salt;2 tbsp olive oil;2 cloves garlic, crushed;1 lemon;½ cup chopped mint', 'Salt the chops and rub them with the oil and garlic.|Stand them on the fat edge in a hot pan for 1 minute, then sear 3 to 4 minutes a side.|Rest 5 minutes. Squeeze the lemon over and scatter the mint.'],
  ['lamb-leg', 'Roast leg of lamb with garlic and rosemary', 8, '2 hours 30 minutes', 'roast', '5 to 6 lb (2.3 to 2.7 kg) leg of lamb;2½ tsp salt;8 cloves garlic, in slivers;4 sprigs rosemary;3 tbsp olive oil;3 lb (1.4 kg) potatoes, in chunks;2 lemons', 'Cut small slits all over and push in the garlic and rosemary. Rub with the oil and salt.|Roast at 325°F (165°C), about 20 minutes a pound, on top of the potatoes.|Squeeze the lemons over for the last 30 minutes.|Rest 20 minutes before you carve.'],
  ...window.VEAL_BACK_BOOK,
];

/* the words that change with the mode */
{
  let mode = 'kosher'; const RED = { '1½ cups': '¾ cup pomegranate juice and ¾ cup extra stock', '2 cups': '1 cup pomegranate juice and 1 cup extra stock', '3 cups': '1½ cups pomegranate juice and 1½ cups extra stock' };
  const dry = (s) => s.replace(/red wine vinegar/g, 'cider vinegar').replace(/¼ cup brandy or beef stock/g, '¼ cup beef stock').replace(/([\d½¼¾]+ cups?) (?:dry )?(?:kosher )?red wine/g, (_, n) => RED[n] || n + ' pomegranate juice').replace(/([\d½¼¾]+ cups?) (?:dry )?(?:kosher )?white wine/g, '$1 extra stock with 1 tbsp lemon juice').replace(/1 bottle dark beer/g, '1½ cups extra stock and 1 tbsp date syrup');
  const plain = (s) => s.replace(/koshered by broiling|broiled the kosher way/g, 'broiled or fried until cooked through').replace(/Liver must be broiled over an open flame first.*?how\./, 'Broil or fry the liver first, until it is no longer pink inside.').replace(/The livers must first be broiled over an open flame until cooked through\./, 'Broil or fry the livers until they are no longer pink inside.').replace(/ Add no salt, because skirt is already salty from koshering\./, ' Salt it lightly.').replace(/ Kosher (?:legs are|meat is) salted already:[^.]*\./g, '').replace(/kosher salt/g, 'coarse salt').replace(/\bkosher (?=red|white)/g, '').replace(/ or matzo\b/g, '').replace(/Crackers or challah/g, 'Crackers or bread').replace(/challah/g, 'soft white bread').replace(/, kosher style/, '').replace(/Shabbos meat/g, 'stewing beef').replace(/for Shabbos/, 'and served cold').replace(/Shabbos chuck/, 'Chuck');
  const table = (s) => s.replace(/, cholent or slow cooker/g, ' or slow cooker').replace(/(a|the|long|in) cholent\b/g, (_, a) => (a === 'in' ? 'in a' : a) + ' slow stew').replace(/Cholent:/g, 'Slow cooker:').replace(/Cholent pieces:/g, 'Small pieces:').replace(/, like a beef version of bacon/, ', in stripes').replace(/cholent/g, 'slow stew').replace(/pareve /g, '');
  const LIVER = { time: 'Sear thin slices 2 to 3 minutes a side, until cooked through.', avoid: 'Long cooking. It turns grainy and bitter.', tip: 'Pat it dry before it goes in the pan, or it steams.', cook: { pan: 2, grill: 2 } };
  const GIBLETS = { time: 'Gizzard and heart: 2 to 2½ hours, slowly. Liver: fry until cooked through.', avoid: 'Eating the liver pink.', tip: 'Cut away anything green on the liver. That is gall, and it is very bitter.' };
  const OTHER = { liver: LIVER, 'duck-giblets': GIBLETS, 'goose-giblets': GIBLETS, 'veal-offal': { time: 'Sweetbreads: simmer 10 minutes, press, then fry 3 minutes a side. Liver: sear thin slices 2 to 3 minutes a side, until cooked through.', avoid: 'Long cooking for the liver. It turns grainy.' }, 'veal-rack': { why: 'The back hardly works, so this is one of the softest parts. Only the loin behind it is softer.' }, rib: { why: 'These muscles hold the back up and hardly move, so they stay soft. Only the loin, right behind them, is softer.' }, 'chicken-giblets': { time: 'Liver: fry until cooked through. Stomachs: simmer 1½ to 2 hours.', avoid: 'Eating chicken liver pink.', tip: 'Cut away anything green on a liver. That is gall, and it is very bitter.' }, skirt: { tip: 'It is thin, so salt it lightly and have everything else ready before it goes on the heat.' } };
  window.RULE = {
    get mode() { return mode; }, set(m) { mode = window.MODES[m] ? m : 'kosher'; },
    word: (s) => mode === 'kosher' ? s : table(s),
    cut(a) { if (mode === 'kosher') return window.CUTS[a]; const c = { ...window.CUTS[a], ...OTHER[a] }; for (const k in c) if (typeof c[k] === 'string') c[k] = table(c[k]); return c; },
    how: (s) => mode === 'kosher' ? s : table(s).replace(/Broil over an open flame until cooked through\. That is also the only way to kosher it\./, 'Fry or broil until cooked through.'),
    about: (s) => mode === 'kosher' ? s : s.replace(/ Kosher (?:lamb|veal) is the front half.*$/, ''),
    recipe(r) {
      if (!r || mode === 'kosher') return r; let { title, items, steps } = r; const white = items.some((x) => /white wine/.test(x)), beer = items.some((x) => /beer/.test(x));
      if (mode === 'halal') {
        items = items.map(dry); const say = white ? 'stock and lemon' : beer ? 'extra stock' : 'pomegranate juice';
        title = title.replace(/ and beer/, '').replace(/red wine/, 'pomegranate').replace(/\bwine\b/, 'pomegranate'); steps = steps.map((x) => x.replace(/red wine vinegar/g, 'vinegar').replace(/the brandy off the flame and let it[^.]*\./, 'the stock and let it bubble.').replace(/brandy/g, 'stock').replace(/(the )?(red |white )?\bwine\b/g, `the ${say}`).replace(/\bbeer\b/g, say).replace(/the extra stock(,| and) stock/, 'all the stock'));
      } else items = items.map((x) => x.replace(/margarine/g, 'butter'));
      return { ...r, title: plain(title), time: table(r.time), items: items.map((x) => table(plain(x))), steps: steps.map((x) => table(mode === 'halal' ? plain(x) : plain(x).replace(/margarine/g, 'butter'))) };
    },
    note: () => ({ kosher: 'Kosher meat has already been salted, so taste before you add more.', halal: 'Season the meat before you cook it. Stock, soy sauce and gelatine can hide alcohol or meat that is not halal, so look for a halal mark.', regular: 'Meat from a kosher shop is already salted. Season any other meat before you cook it.' })[mode],
    back: (a) => BACK_BOOK.filter((r) => r[0] === a).map(([, title, serves, time, ready, items, steps]) => ({ title, serves, time, ready: window.READY[ready], items: items.split(';'), steps: steps.split('|') })),
    hidden: (r) => mode === 'halal' && /shabb|cholent|yapchik|zeroah|seder|helzel|pesach/i.test(r.title),
  };
}

/* how the meat is checked and prepared, in regular mode */
{
  const FIRST = { at: 'liver', s: 'A government vet or inspector sees the animals before slaughter, and checks the body and the organs after. What fails is not sold.' };
  const MEAT = [FIRST,
    { at: 'longissimus', in: 'muscles', s: 'Then a grader looks at this muscle, cut open at the ribs. The more fine white fat inside it, the higher the grade.', big: 'A, AA, AAA, Prime' },
    { at: 'longissimus', in: 'muscles', s: 'The meat rests in the cold. Its own enzymes loosen the threads, most of all in the first week, and it turns softer.', big: '7 to 28 days' },
    { at: 'biceps', in: 'muscles', s: 'Both halves are sold. The back half gives the sirloin, the rump and the round.' }];
  window.TOURS.beef.push(['How it is checked', MEAT, 'regular']);
  window.TOURS.lamb.push(['How it is checked', [FIRST, { at: 'biceps', in: 'muscles', s: 'Both halves are sold. The back half gives the loin chops and the leg.' }], 'regular']);
  window.TOURS.veal.push(['How it is checked', [FIRST, { at: 'biceps', in: 'muscles', s: 'Both halves are sold. The back half gives the loin chops and the leg, which is sliced for schnitzel.' }], 'regular']);
  for (const k of ['chicken', 'turkey', 'duck', 'goose']) window.TOURS[k].push(['How it is checked', [FIRST, { at: 'breast', in: 'muscles', s: 'Cooking does the rest. In the thickest part, a thermometer should read:', big: '165°F (74°C)' }], 'regular']);
  window.INSIDE_SOURCES.push(['Beef Cattle Research Council: inspection at Canadian meat plants', 'https://www.beefresearch.ca/files/pdf/inspection_at_federally_inspected_meat_plants.pdf'], ['Beef Cattle Research Council: carcass grading', 'https://www.beefresearch.ca/topics/carcass-grading/'], ['Meat ageing and tenderness, a review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4869541']);
}
