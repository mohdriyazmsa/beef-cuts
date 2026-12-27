/* What is inside: one entry for every part that lights up in the see-through layers.
 * n name, s one short line, you = the same part in a person, w = how hard it works (1 to 5), t = how tough it is to eat (1 to 5), cut = the cut it is sold as, c = which small chart goes with it.
 * The numbers come from the university and beef industry pages in INSIDE_SOURCES. */
{
const RUM = {
  bones: {
    skull: { n: 'Skull', s: 'The eyes sit on the sides, so it sees almost all the way round without moving its head.', you: 'Skull' },
    jaw: { n: 'Lower jaw', s: 'It has no upper front teeth. The lower ones press the grass against a hard pad.', you: 'Lower jaw' },
    spine: { n: 'Backbone', s: '7 bones in the neck, 13 in the chest, 6 in the loin. The tall spikes over the shoulders hold up the heavy head.', you: 'Backbone', c: 'neck' },
    ribs: { n: 'Ribs', s: '13 pairs. They guard the heart and lungs, and swing out with every breath.', you: 'Ribs', c: 'ribs' },
    sternum: { n: 'Breastbone', s: 'The floor of the chest. The brisket sits right on top of it.', you: 'Breastbone' },
    sacrum: { n: 'Rump bone and tail', s: 'Loose bones that grew into one. It ties the backbone to the hips, and the tail carries on from it.', you: 'Sacrum and tailbone' },
    hips: { n: 'Hip bones', s: 'The two bony corners you can see on the back of the animal are the front ends of these.', you: 'Hip bones' },
    scapula: { n: 'Shoulder blade', s: 'No bone joins it to the body. Muscle alone hangs the chest between the front legs.', you: 'Shoulder blade' },
    humerus: { n: 'Upper arm bone', s: 'Short, and hidden inside the shoulder. You cannot see it from outside.', you: 'Upper arm' },
    radius: { n: 'Forearm bones', s: 'Two bones grown together. What looks like a front knee, at the bottom of them, is the wrist.', you: 'Forearm and wrist' },
    cannonF: { n: 'Front cannon bone', s: 'Two hand bones that became one strong post.', you: 'Palm of the hand' },
    toesF: { n: 'Front toes', s: 'It walks on the tips of two fingers. The hoof is the nail.', you: 'Two fingers' },
    femur: { n: 'Thigh bone', s: 'It runs from the hip down to the real knee, high up beside the belly.', you: 'Thigh' },
    tibia: { n: 'Shin bone', s: 'From the real knee down to the hock. The hock is the heel, and it never touches the ground.', you: 'Shin and heel' },
    cannonH: { n: 'Hind cannon bone', s: 'Two foot bones that became one. Everything below the hock is foot.', you: 'Arch of the foot' },
    toesH: { n: 'Hind toes', s: 'Two toes carry the weight. Two small ones hang behind and hardly touch the ground.', you: 'Two toes' },
  },
  organs: {
    rumen: { n: 'Rumen, first stomach', s: 'A warm vat full of microbes, filling the whole left side. They need up to two days to break the grass down.', c: 'stomach' },
    reticulum: { n: 'Reticulum, second stomach', s: 'Lined like a honeycomb. It catches the heavy things, even a swallowed nail, right behind the heart.', c: 'stomach' },
    omasum: { n: 'Omasum, third stomach', s: 'Packed with thin leaves, like a book. It presses the water out.', c: 'stomach' },
    abomasum: { n: 'Abomasum, fourth stomach', s: 'The only one that works like yours, with acid.', you: 'Stomach', c: 'stomach' },
    liver: { n: 'Liver', s: 'Cleans the blood, stores energy and makes bile. The big stomach pushes it over to the right side.', you: 'Liver' },
    gallbladder: { n: 'Gallbladder', s: 'A small green bag that keeps the bile from the liver until it is needed.', you: 'Gallbladder' },
    spleen: { n: 'Spleen', s: 'A flat strap lying on the rumen. It filters the blood and holds some in reserve.', you: 'Spleen' },
    kidney: { n: 'Kidneys', s: 'They wash the blood and make urine.', you: 'Kidneys' },
    bladder: { n: 'Bladder', s: 'Holds the urine until it is let go.', you: 'Bladder' },
    smallgut: { n: 'Small intestine', s: 'A very long, thin tube, folded up tightly. Most of the food passes into the blood here.', you: 'Small intestine' },
    colon: { n: 'Large intestine', s: 'Coiled flat, like a snail shell. It takes the last water back.', you: 'Large intestine' },
    cecum: { n: 'Cecum', s: 'A blind pouch where microbes get a second try at the tough bits.', you: 'Beside the appendix' },
    lung: { n: 'Lungs', s: 'The right one is bigger, because the heart leans to the left.', you: 'Lungs', c: 'breath' },
    windpipe: { n: 'Windpipe', s: 'Rings of gristle hold it open. It feels like a vacuum cleaner hose.', you: 'Windpipe' },
    gullet: { n: 'Gullet', s: 'It works both ways: grass goes down, and comes back up to be chewed again.', you: 'Gullet' },
    brain: { n: 'Brain', s: 'Small for such a big head. Most of the skull is face, jaw and air.', you: 'Brain' },
    tongue: { n: 'Tongue', s: 'All muscle, and always busy.', you: 'Tongue' },
    heart: { n: 'Heart', s: 'Low in the chest, just behind the elbows. It never rests, so its muscle is firm and lean.', you: 'Heart', c: 'pulse' },
  },
  muscles: {
    masseter: { n: 'Cheek', s: 'It chews for most of the day, first the grass and then the cud.', you: 'Jaw muscle', w: 5, t: 5, cut: 'head' },
    temporal: { n: 'Temple', s: 'Helps the cheek close the jaw.', you: 'Temple', w: 4, cut: 'head' },
    facial: { n: 'Face and nose', s: 'Moves the lips and opens the nostrils.', you: 'Face', w: 2, cut: 'head' },
    buccal: { n: 'Mouth wall', s: 'Keeps the food between the teeth.', you: 'Inside of the cheek', w: 3, cut: 'head' },
    sternocephalic: { n: 'Throat muscle', s: 'Pulls the head down to the grass.', you: 'Front of the neck', w: 3, t: 5, cut: 'neck' },
    brachiocephalic: { n: 'Neck to arm', s: 'A long strap that swings the front leg forward at every step.', you: 'Side of the neck', w: 4, t: 5, cut: 'neck' },
    splenius: { n: 'Side of the neck', s: 'Lifts the heavy head and turns it.', you: 'Back of the neck', w: 4, t: 4, cut: 'chuck' },
    rhomboid: { n: 'Neck crest', s: 'Ties the shoulder blade to the neck and the back.', you: 'Between the shoulder blades', w: 4, t: 5, cut: 'chuck' },
    trapezius: { n: 'Cape muscle', s: 'A thin sheet that steadies the shoulder blade.', you: 'Top of the shoulders', w: 3, t: 4, cut: 'chuck' },
    supraspinatus: { n: 'Front of the shoulder blade', s: 'Stops the shoulder from folding under the weight.', you: 'Top of the shoulder blade', w: 5, t: 5, cut: 'chuck' },
    infraspinatus: { n: 'Flat of the shoulder blade', s: 'A surprise: of 40 beef muscles tested, only the tenderloin was softer. One line of gristle runs through the middle.', you: 'Back of the shoulder blade', w: 3, t: 2, cut: 'minute-roast' },
    deltoid: { n: 'Shoulder cap', s: 'Bends the shoulder to lift the leg.', you: 'Shoulder cap', w: 3, t: 3, cut: 'shoulder' },
    triceps: { n: 'Triceps', s: 'The big one behind the shoulder. It keeps the elbow straight, so the animal can stand.', you: 'Back of the upper arm', w: 4, t: 3, cut: 'shoulder' },
    brachialis: { n: 'Elbow bender', s: 'Folds the front leg at the elbow.', you: 'Biceps', w: 4, t: 4, cut: 'shoulder' },
    latissimus: { n: 'Broad back muscle', s: 'A wide, thin fan that pulls the body forward over the front leg.', you: 'Side of the back', w: 3, t: 4, cut: 'plate-ribs' },
    longissimus: { n: 'Long back muscle', s: 'It only steadies the back, so it stays soft. The shiny white sheet on it is silver skin.', you: 'Along the backbone', w: 1, t: 1, cut: 'rib' },
    serratus: { n: 'Chest sling', s: 'Hangs the whole chest between the two front legs, like a hammock.', you: 'Side of the ribs', w: 4, t: 2, cut: 'chuck' },
    pectoral: { n: 'Chest', s: 'There is no collarbone, so this muscle holds the front legs in all day.', you: 'Chest', w: 5, t: 5, cut: 'brisket' },
    oblique: { n: 'Belly wall', s: 'A broad sheet that carries the stomachs. The fibres run slanting down and back.', you: 'Side of the belly', w: 3, t: 4, cut: 'plate' },
    rectus: { n: 'Belly strap', s: 'Runs along the bottom from the ribs to the hips, under the white sheet.', you: 'Stomach muscles', w: 3, t: 4, cut: 'plate' },
    obliqueint: { n: 'Flank', s: 'The soft hollow in front of the hip. No bones here at all.', you: 'Side, above the hip', w: 2, t: 4, cut: 'hind' },
    tensor: { n: 'Front of the thigh', s: 'Tightens the sheet over the thigh.', you: 'Side of the hip', w: 3, t: 3, cut: 'hind' },
    gluteus: { n: 'Rump', s: 'Pushes the animal forward and lets it rear up.', you: 'Buttock', w: 4, t: 3, cut: 'hind' },
    biceps: { n: 'Outer thigh', s: 'The biggest muscle on the outside of the leg. A motor for walking.', you: 'Back of the thigh', w: 5, t: 4, cut: 'hind' },
    semitendinosus: { n: 'Back of the thigh', s: 'A neat, round, pale log of meat. It looks tender, but is not.', you: 'Hamstring', w: 4, t: 4, cut: 'hind' },
    semimembranosus: { n: 'Inner thigh', s: 'Pulls the leg back and in.', you: 'Inner hamstring', w: 4, t: 4, cut: 'hind' },
    quadriceps: { n: 'Above the knee', s: 'Straightens the knee, and keeps it locked while standing.', you: 'Front of the thigh', w: 4, t: 3, cut: 'hind' },
    gastrocnemius: { n: 'Calf', s: 'It ends in the big tendon that you can feel above your own heel.', you: 'Calf', w: 5, t: 5, cut: 'hind' },
    extensors_hind: { n: 'Hind shin', s: 'Lifts the toes and puts the foot down flat.', you: 'Shin', w: 5, t: 5, cut: 'hind' },
    tendons_hind: { n: 'Hind tendons', s: 'No meat down here. Long cords work the hoof from far above, like the strings of a puppet.', you: 'Tendons of the foot' },
    extensors_fore: { n: 'Front of the forearm', s: 'Straightens the wrist and throws the hoof forward.', you: 'Back of the forearm', w: 5, t: 5, cut: 'shank' },
    flexors_fore: { n: 'Back of the forearm', s: 'Folds the hoof back at every step.', you: 'Inside of the forearm', w: 5, t: 5, cut: 'shank' },
    tendons_fore: { n: 'Front tendons', s: 'Long cords instead of meat. That keeps the leg light and quick.', you: 'Tendons of the hand' },
    tail: { n: 'Tail', s: 'Swings all summer against the flies.', w: 5, t: 5, cut: 'oxtail' },
    hoof: { n: 'Hooves', s: 'The nails of two toes. They grow all its life.', you: 'Nails' },
    eye: { n: 'Eye', s: 'The pupil is a wide slot, made to watch the whole horizon.', you: 'Eye' },
  },
};
const BIRD = {
  bones: {
    skull: { n: 'Skull and beak', s: 'Light, and without a single tooth. The chewing happens in the gizzard.', you: 'Skull' },
    neck: { n: 'Neck', s: 'Many small bones where you have 7. That is how it can reach its own back.', you: 'Neck', c: 'neck' },
    trunk: { n: 'Body and keel', s: 'Back, ribs and hips are nearly one stiff frame. The deep blade below, the keel, holds the breast muscles.', you: 'Backbone, ribs and hips', c: 'ribs' },
    humerus: { n: 'Upper wing', s: 'Hollow. It is even joined to the bird’s breathing.', you: 'Upper arm' },
    ulna: { n: 'Lower wing', s: 'Two bones side by side, as in your arm. The big feathers are fixed to one of them.', you: 'Forearm' },
    hand: { n: 'Wing tip', s: 'A hand whose fingers have grown together.', you: 'Hand' },
    femur: { n: 'Thigh bone', s: 'Short, and held close to the body under the feathers.', you: 'Thigh' },
    tibia: { n: 'Drumstick bone', s: 'The longest bone in the leg.', you: 'Shin' },
    knuckles: { n: 'Heel', s: 'It looks like a knee that bends backwards. It is the heel.', you: 'Heel' },
    shank: { n: 'Lower leg', s: 'Really a foot: the foot bones grew into one long post.', you: 'Arch of the foot' },
    toes: { n: 'Toes', s: 'Three in front and one behind. The bird stands on its toes all its life.', you: 'Toes' },
  },
  organs: {
    gullet: { n: 'Gullet', s: 'Food slides down whole.', you: 'Gullet' },
    crop: { n: 'Crop', s: 'A bag at the bottom of the neck. The bird fills it quickly and digests later, somewhere safe.' },
    glandular: { n: 'Glandular stomach', s: 'The first stomach. It adds acid, but does not grind.', you: 'Stomach' },
    gizzard: { n: 'Gizzard', s: 'A mill made of thick muscle. The small stones the bird swallows do the chewing.', you: 'Teeth', w: 5, t: 5, giblet: true },
    liver: { n: 'Liver', s: 'Two big lobes wrapped around the heart. It cleans the blood and makes bile.', you: 'Liver', t: 1, giblet: true },
    gallbladder: { n: 'Gallbladder', s: 'A small green bag of bile, tucked under the liver.', you: 'Gallbladder' },
    lung: { n: 'Lungs', s: 'Small and stiff, pressed against the ribs. Air sacs all over the body pump fresh air through them in one direction.', you: 'Lungs' },
    kidney: { n: 'Kidneys', s: 'Set into hollows of the hip bones. A bird has no bladder: the white part of a dropping is its urine.', you: 'Kidneys' },
    ceca: { n: 'Ceca', s: 'Two blind tubes where microbes work on the fibre.', you: 'Beside the appendix' },
    duodenum: { n: 'First loop of the gut', s: 'A long loop straight after the gizzard. Digestive juices come in here.', you: 'Duodenum' },
    pancreas: { n: 'Pancreas', s: 'Lies inside the first loop of the gut and makes digestive juice.', you: 'Pancreas' },
    smallgut: { n: 'Small intestine', s: 'Folded tubes where the food passes into the blood.', you: 'Small intestine' },
    largegut: { n: 'Large intestine', s: 'Very short. A flying animal cannot carry much waste around.', you: 'Large intestine' },
    cloaca: { n: 'Vent', s: 'One way out for everything.', you: 'No match' },
    spleen: { n: 'Spleen', s: 'A little round ball that filters the blood.', you: 'Spleen' },
    windpipe: { n: 'Windpipe', s: 'The voice is made at the bottom of it, not in the throat.', you: 'Windpipe' },
    ovary: { n: 'Ovary', s: 'A bunch of growing yolks, from tiny to full size. Most hens use only the left one.', you: 'Ovary' },
    eggtube: { n: 'Egg tube', s: 'The yolk travels down it for about a day, and is wrapped in white, skin and shell on the way.', you: 'Oviduct' },
    egg: { n: 'Egg', s: 'Nearly ready. One shell takes almost half of the calcium in her body.' },
    testes: { n: 'Testes', s: 'Inside the body, high up by the kidneys. This one is a tom.', you: 'Testes' },
    brain: { n: 'Brain', s: 'Small, with a big share of it for seeing.', you: 'Brain' },
    tongue: { n: 'Tongue', s: 'Stiff and pointed. It pushes the grain back.', you: 'Tongue' },
    heart: { n: 'Heart', s: 'Big for the size of the bird, and very fast.', you: 'Heart', c: 'pulse', giblet: true },
  },
  muscles: {
    breast: { n: 'Breast', s: 'Made for a short burst of flight and hardly used, so it stays pale and soft. The tender lies underneath, along the keel.', you: 'Chest', w: 1, t: 1, cut: 'breast' },
    back: { n: 'Back', s: 'Thin muscle over a stiff back that never bends.', you: 'Back', w: 1, t: 2, cut: 'back' },
    belly: { n: 'Belly wall', s: 'A thin sheet that holds the gut in and helps to breathe out.', you: 'Belly', w: 2 },
    ribs: { n: 'Rib muscles', s: 'They swing the ribs and the keel. That is the pump for the air sacs.', you: 'Between the ribs', w: 3 },
    thigh: { n: 'Thigh', s: 'It walks and stands all day, so it stores oxygen. That is what makes the meat dark.', you: 'Front of the thigh', w: 4, t: 2, cut: 'thigh' },
    hamstring: { n: 'Back of the thigh', s: 'Pulls the leg back at every step.', you: 'Hamstring', w: 4, t: 2, cut: 'thigh' },
    drumstick: { n: 'Drumstick', s: 'The calf. Its tendons run down to the toes and make them grip.', you: 'Calf', w: 5, t: 3, cut: 'leg' },
    shin: { n: 'Front of the drumstick', s: 'Lifts the toes.', you: 'Shin', w: 5, t: 3, cut: 'leg' },
    wing_upper: { n: 'Upper wing', s: 'Folds and opens the wing. This is the little drumstick on your plate.', you: 'Upper arm', w: 2, t: 3, cut: 'wing' },
    wing_lower: { n: 'Lower wing', s: 'Small muscles between two bones. This is the flat piece.', you: 'Forearm', w: 2, t: 3, cut: 'wing' },
    wing_tip: { n: 'Wing tip', s: 'Hardly any meat. Good for soup.', you: 'Hand', w: 1, cut: 'wing' },
    neck: { n: 'Neck', s: 'Never still, so it is dark and full of flavour.', you: 'Neck', w: 5, t: 4, cut: 'neck' },
    tail: { n: 'Tail', s: 'Moves the tail feathers.', you: 'Tailbone', w: 2 },
    head: { n: 'Comb and wattles', s: 'Full of blood. They let the heat out in summer.', you: 'No match' },
    foot: { n: 'Feet', s: 'Tendon and scale, no meat.', you: 'Foot' },
    eye: { n: 'Eye', s: 'It sees colours that we cannot.', you: 'Eye' },
  },
};
const ONLY = {
  beef: { bones: { sacrum: { n: 'Rump bone', s: 'Five bones that grew into one. It ties the backbone to the hips.', you: 'Sacrum' }, tail: { n: 'Tail bones', s: 'About 19 small bones in a row, smaller and smaller. Sliced across, they are oxtail.', you: 'Tailbone', cut: 'oxtail' }, jaw: { s: 'A cow has no upper front teeth. The lower ones press the grass against a hard pad.' } }, organs: {
    smallgut: { s: 'Up to 46 metres long, folded up tightly. Most of the food passes into the blood here.' }, kidney: { s: 'They wash the blood. A cow’s kidneys are lumpy, like a bunch of grapes.' }, tongue: { s: 'Long and rough. It wraps round the grass like a hand and pulls it off.' } } },
  lamb: { bones: { sacrum: { n: 'Rump bone and tail' }, spine: { s: '7 bones in the neck, 13 in the chest, 6 or 7 in the loin.' } }, organs: { kidney: { s: 'They wash the blood. A sheep’s kidneys are smooth, like a bean.' }, tongue: { s: 'A sheep nibbles with its lips and front teeth, so its tongue has less to do than a cow’s.' } } },
  turkey: { bones: { shank: { s: 'Really a foot. The spur on the back of it is a weapon.' } }, muscles: { head: { n: 'Snood and wattles', s: 'The bare skin turns red, white or blue with its mood.' }, drumstick: { s: 'The calf. In a turkey, many of its tendons turn to bone.', t: 4 }, shin: { t: 4 }, thigh: { t: 3 }, hamstring: { t: 3 } } },
  chicken: {},
  veal: { bones: { sacrum: { n: 'Rump bone', s: 'In a calf, the parts of it have not all grown together yet.', you: 'Sacrum' }, tail: { n: 'Tail bones', s: 'Small bones in a row, smaller and smaller.', you: 'Tailbone' }, femur: { s: 'The ends are still soft cartilage. That is where a young bone grows longer.' }, jaw: { s: 'Milk teeth first, as in a child. There are never any upper front teeth.' } }, organs: {
    abomasum: { n: 'Abomasum, the milk stomach', s: 'In a newborn calf this is the biggest of the four, about two thirds. All the milk lands here.' }, rumen: { n: 'Rumen, first stomach', s: 'Tiny at birth. It only grows once the calf starts to eat hay and grain.' }, kidney: { s: 'They wash the blood. Lumpy, like a bunch of grapes, as in the grown cow.' }, tongue: { s: 'Rolled into a tube, it makes a perfect straw for drinking milk.' } },
    muscles: { masseter: { s: 'A calf on milk hardly chews. This muscle grows with the first hay.', w: 2, t: 3 } } },
  duck: { bones: { skull: { n: 'Skull and bill', s: 'Along the edge of the bill sit fine combs. Water runs out, food stays in.', you: 'Skull' }, neck: { s: 'About 15 small bones where you have 7. It can reach the bottom of a pond without diving.' }, shank: { s: 'Really a foot. It is short and set far back, which is good for paddling and bad for walking. Hence the waddle.' }, toes: { s: 'Three in front, joined by a web, and a small one behind.' } }, organs: {
    gullet: { s: 'A duck has no round crop. The gullet simply stretches, and food waits in there.' }, testes: { s: 'Inside the body, high up by the kidneys. This one is a drake.' }, windpipe: { s: 'A drake has a small round bulb at the bottom of it. That is why he only whispers, while the duck quacks.' } },
    muscles: { breast: { s: 'A duck really flies, for hours. So this muscle is packed with the red stuff that stores oxygen, and the meat is dark.', w: 4, t: 2 }, head: { n: 'Bill and head', s: 'The tip of the bill is hard. The rest is soft skin full of nerves, so it can feel its food in muddy water.', you: 'Lips' }, foot: { n: 'Webbed feet', s: 'Cold blood coming up is warmed by the blood going down. That is how it can stand on ice.' }, drumstick: { s: 'The calf. It pushes the web through the water.', t: 4 }, shin: { t: 4 }, thigh: { t: 3 }, hamstring: { t: 3 }, wing_upper: { w: 4, t: 4 }, wing_lower: { w: 4, t: 4 }, tail: { s: 'A gland on top of it makes oil. The duck spreads it over its feathers, so water rolls off.' } } },
  goose: { bones: { skull: { n: 'Skull and bill', s: 'The edges of the bill are cut like a saw. It snips grass as fast as a pair of scissors.', you: 'Skull' }, neck: { s: '17 to 19 small bones where you have 7.' }, toes: { s: 'Three in front, joined by a web, and a small one behind.' } }, organs: {
    gullet: { s: 'A goose has no round crop. The gullet simply stretches, and grass waits in there.' }, gizzard: { s: 'The strongest one of all these birds. It grinds whole grass with small stones.' }, ceca: { s: 'Long in a goose, because it lives on grass. Microbes work on the fibre here.' }, ovary: { s: 'A goose lays in spring only, some 30 to 50 eggs a year. The yolks wait here for their turn.' }, eggtube: { s: 'The yolk is wrapped in white, skin and shell on the way down.' }, egg: { s: 'About as heavy as three hen eggs.' } },
    muscles: { breast: { s: 'Wild geese cross a continent with this muscle. It is packed with the red stuff that stores oxygen, so the meat is dark.', w: 5, t: 3 }, head: { n: 'Bill and head', s: 'No comb and no wattles. A smooth head goes through water easily.', you: 'No match' }, foot: { n: 'Webbed feet', s: 'Cold blood coming up is warmed by the blood going down. That is how it can stand on ice.' }, thigh: { t: 4 }, hamstring: { t: 4 }, drumstick: { s: 'The calf. A goose grazes on foot all day long.', t: 5 }, shin: { t: 5 }, wing_upper: { w: 5, t: 5 }, wing_lower: { w: 5, t: 5 }, neck: { t: 5 }, tail: { s: 'A gland on top of it makes oil. The goose spreads it over its feathers, so water rolls off.' } } },
};
const LAMB_CUT = { neck: 'neck', chuck: 'shoulder', shoulder: 'shoulder', 'minute-roast': 'shoulder', rib: 'rack', brisket: 'brisket', 'plate-ribs': 'brisket', plate: 'brisket', shank: 'shank', hind: 'hind' }, VEAL_CUT = { neck: 'neck', chuck: 'shoulder', shoulder: 'shoulder', 'minute-roast': 'shoulder', rib: 'rack', brisket: 'breast', 'plate-ribs': 'breast', plate: 'breast', shank: 'shank', hind: 'hind' }, WATER = { breast: 'breast', back: 'bones', thigh: 'leg', leg: 'leg', wing: 'wing', neck: 'neck' }, BIRD_CUT = { duck: WATER, goose: WATER, chicken: { breast: 'breast', back: 'bones', thigh: 'thigh', leg: 'leg', wing: 'wing', neck: 'neck' }, turkey: { breast: 'breast', back: 'neck', thigh: 'leg', leg: 'leg', wing: 'wing', neck: 'neck' } };
window.LAYERS = [['skin', 'Skin'], ['muscles', 'Muscles'], ['bones', 'Bones'], ['organs', 'Organs']];
window.BIRDS = ['chicken', 'turkey', 'duck', 'goose'];
window.PART = (animal, layer, id) => {
  const bird = window.BIRDS.includes(animal), base = (bird ? BIRD : RUM)[layer]?.[id] || (ONLY[animal]?.[layer]?.[id]?.n && {}); if (!base) return null; const p = { id, layer, ...base, ...ONLY[animal]?.[layer]?.[id] };
  if (p.giblet) p.cut = animal !== 'turkey' ? animal + '-giblets' : id === 'gizzard' ? 'turkey-neck' : null;
  else if (p.cut && animal === 'lamb') { p.cut = LAMB_CUT[p.cut] ? 'lamb-' + LAMB_CUT[p.cut] : null; if (p.t > 1) p.t--; }
  else if (p.cut && animal === 'veal') { p.cut = VEAL_CUT[p.cut] ? 'veal-' + VEAL_CUT[p.cut] : null; if (p.t > 1) p.t--; }
  else if (animal === 'veal' && id === 'liver') p.cut = 'veal-offal';
  else if (p.cut && bird) p.cut = BIRD_CUT[animal][p.cut] ? animal + '-' + BIRD_CUT[animal][p.cut] : null;
  else if (animal === 'beef' && id === 'liver') p.cut = 'liver';
  return p;
};
/* small charts: [who, from, to]. One number where from and to are the same */
window.CHARTS = {
  pulse: { title: 'Heartbeats a minute', unit: '', rows: { beef: ['Cow', 40, 70], veal: ['Calf', 100, 140], lamb: ['Sheep', 60, 90], chicken: ['Chicken', 200, 400], turkey: ['Turkey', 180, 340], duck: ['Duck', 190, 190], goose: ['Goose', 130, 175], you: ['You', 60, 100] } },
  breath: { title: 'Breaths a minute, at rest', unit: '', rows: { beef: ['Cow', 10, 30], veal: ['Calf', 30, 60], lamb: ['Sheep', 12, 20], you: ['You', 12, 20] } },
  heat: { title: 'Body temperature', unit: '°C', from: 35, rows: { beef: ['Cow', 38, 39.5], veal: ['Calf', 38.6, 39.4], lamb: ['Sheep', 39, 40.5], chicken: ['Chicken', 40.6, 41.7], you: ['You', 36.1, 37.2] } },
  neck: { title: 'Bones in the neck', unit: '', rows: { beef: ['Cow and calf', 7, 7], lamb: ['Sheep', 7, 7], chicken: ['Chicken', 14, 14], duck: ['Duck', 14, 16], goose: ['Goose', 17, 19], you: ['You', 7, 7] }, same: { veal: 'beef' } },
  ribs: { title: 'Pairs of ribs', unit: '', rows: { beef: ['Cow and calf', 13, 13], lamb: ['Sheep', 13, 13], chicken: ['Chicken', 7, 7], you: ['You', 12, 12] }, same: { veal: 'beef' } },
  stomach: { veal: { title: 'Share of the four stomachs in a newborn calf', unit: '%', rows: { rumen: ['First three', 35, 35], abomasum: ['Fourth', 65, 65] }, same: { reticulum: 'rumen', omasum: 'rumen' } }, beef: { title: 'How much each stomach holds, at most', unit: ' litres', rows: { rumen: ['First', 150, 150], reticulum: ['Second', 19, 19], omasum: ['Third', 57, 57], abomasum: ['Fourth', 26, 26] } },
    lamb: { title: 'Share of the four stomachs', unit: '%', rows: { rumen: ['First and second', 73, 73], omasum: ['Third', 9, 9], abomasum: ['Fourth', 18, 18] }, same: { reticulum: 'rumen' } } },
};
/* how the body works: each step lights one part (at), says one thing, and lets something flow along a path (go: names of tubes and organs; '-' in front = backwards) */
const COLOR = { milk: '252,246,228', grass: '126,190,52', cud: '196,176,84', food: '214,150,60', water: '120,190,235', blood: '214,40,40', grain: '240,196,70', air: '190,226,255', used: '236,150,140', egg: '255,206,84' };
const RUM_FOOD = (cow) => [
  { at: 'gullet', s: 'Grass is swallowed almost whole. The real chewing comes later.', go: ['tongue', 'gullet', 'rumen'], color: 'grass' },
  { at: 'rumen', s: 'In the first stomach, microbes go to work on it. They do what no animal can do alone: turn grass into food.', big: 'up to 48 hours', go: ['rumen', 'rumen', 'rumen'], swirl: 1, color: 'grass' },
  { at: 'gullet', s: 'A ball of it, the cud, comes back up the same way and is chewed again. A cow does this for a large part of the day.', big: cow ? '6 to 9 hours a day' : '', go: ['reticulum', '-gullet', 'tongue'], color: 'cud' },
  { at: 'omasum', s: 'Once it is fine enough, it slips past into the third stomach. Its leaves press the water out.', go: ['reticulum', 'omasum'], color: 'water' },
  { at: 'abomasum', s: 'Only now comes a stomach like yours, with acid. The microbes themselves are digested here too, and they are good protein.', go: ['omasum', 'abomasum'], swirl: .5, color: 'food' },
  { at: 'smallgut', s: 'Food passes through the wall of this long tube into the blood.', big: cow ? 'up to 46 metres' : '', go: ['abomasum', 'smallgut', 'smallgut'], swirl: 1, color: 'blood' },
  { at: 'colon', s: 'The last water goes back into the body. The rest feeds the field, and the grass grows again.', go: ['smallgut', 'cecum', 'colon'], swirl: .5, color: 'water' },
];
const CALF_FOOD = [
  { at: 'gullet', s: 'Milk goes past the first three stomachs. While the calf sucks, a groove closes into a pipe and leads it straight on.', go: ['tongue', 'gullet', 'abomasum'], color: 'milk' },
  { at: 'abomasum', s: 'The fourth stomach is the milk stomach. The milk sets here into a soft curd, and is digested slowly.', big: 'about 65% of all four', go: ['abomasum', 'abomasum'], swirl: .5, color: 'milk' },
  { at: 'smallgut', s: 'Food passes through the wall of this long tube into the blood.', go: ['abomasum', 'smallgut', 'smallgut'], swirl: 1, color: 'blood' },
  { at: 'rumen', s: 'Then comes the first hay and grain. Microbes move in, and the first stomach starts to grow. That is how a calf turns into a grass eater.', go: ['tongue', 'gullet', 'rumen'], swirl: 1, color: 'grass' },
];
const WATER_FOOD = (duck) => [
  { at: 'gullet', s: `${duck ? 'A duck strains its food out of the water.' : 'A goose snips off grass.'} There is no round crop: the gullet just stretches, and food waits in it.`, go: ['tongue', 'gullet'], color: duck ? 'grain' : 'grass' },
  { at: 'glandular', s: 'The first stomach pours acid over it.', go: ['gullet', 'glandular'], color: duck ? 'grain' : 'grass' },
  { at: 'gizzard', s: duck ? 'The second stomach is the mill. It cracks even small snails and shells.' : 'The second stomach is the mill. It crushes the grass between small stones.', go: ['glandular', 'gizzard'], swirl: 1, color: duck ? 'grain' : 'grass' },
  ...BIRD_FOOD.slice(3),
];
const BIRD_FOOD = [
  { at: 'crop', s: 'No teeth, no chewing. Grain is swallowed whole and waits in the crop.', go: ['tongue', 'gullet', 'crop'], color: 'grain' },
  { at: 'glandular', s: 'The first stomach pours acid over it.', go: ['crop', 'glandular'], color: 'grain' },
  { at: 'gizzard', s: 'The second stomach is the mill. Thick muscle grinds the grain between small stones the bird has swallowed.', go: ['glandular', 'gizzard'], swirl: 1, color: 'grain' },
  { at: 'duodenum', s: 'Bile and digestive juice are added in this loop.', go: ['gizzard', 'duodenum'], swirl: .5, color: 'food' },
  { at: 'smallgut', s: 'Food passes through the wall into the blood.', go: ['duodenum', 'smallgut'], swirl: 1, color: 'blood' },
  { at: 'cloaca', s: 'The end of the line. Dung and urine leave together, and eggs come out here too.', go: ['smallgut', 'largegut', 'cloaca'], color: 'food' },
];
const BIRD_AIR = [
  { at: 'windpipe', s: 'First breath in. The air goes past the lungs, into the sacs at the back.', go: ['windpipe', 'lung', 'back'], color: 'air', sacs: [1, 0] },
  { at: 'lung', s: 'First breath out. Now that air is pushed through the lungs.', go: ['back', 'lung'], color: 'air', sacs: [0, 0] },
  { at: 'lung', s: 'Second breath in. The used air moves on, into the sacs at the front.', go: ['lung', 'front'], color: 'used', sacs: [0, 1] },
  { at: 'windpipe', s: 'Second breath out, and it is gone. The lungs get fresh air both times, in and out. Yours only get it on the way in.', go: ['front', '-windpipe'], color: 'used', sacs: [0, 0] },
];
const RUM_AIR = [{ at: 'windpipe', s: 'Air goes in through the nose and down the windpipe.', go: ['windpipe', 'lung'], color: 'air', beat: 'lung' }, { at: 'lung', s: 'The lungs fill like two sponges. Oxygen passes into the blood, and the used air goes back up the same way.', go: ['lung', '-windpipe'], color: 'used', beat: 'lung' }];
const HEART = (n) => [{ at: 'heart', s: n, beat: 'heart', hearts: true }];
const EGG = [
  { at: 'ovary', s: 'Yolks grow here in a bunch, each at its own stage. When one is ripe it lets go.', beat: 'ovary' },
  { at: 'eggtube', s: 'The yolk rolls down the tube. First it is wrapped in egg white, then in a thin skin.', big: 'about 4 hours', go: ['ovary', 'eggtube'], color: 'egg' },
  { at: 'egg', s: 'The shell takes the longest. It is built up slowly, mostly at night.', big: 'about 20 hours', go: ['eggtube', 'egg'], color: 'egg', beat: 'egg' },
  { at: 'cloaca', s: 'Then she lays it, and half an hour later the next yolk is on its way.', big: 'about 25 hours in all', go: ['egg', 'cloaca'], color: 'egg' },
];
window.TOURS = {
  beef: [['Follow the grass', RUM_FOOD(true)], ['Heartbeat', HEART('It beats all its life without a rest. These hearts beat at their real speed.')], ['Breathing', RUM_AIR]],
  lamb: [['Follow the grass', RUM_FOOD(false)], ['Heartbeat', HEART('A smaller animal has a quicker heart. These hearts beat at their real speed.')], ['Breathing', RUM_AIR]],
  veal: [['Follow the milk', CALF_FOOD], ['Heartbeat', HEART('Young and small, so it beats twice as fast as in a grown cow. These hearts beat at their real speed.')], ['Breathing', RUM_AIR]],
  duck: [['Follow the food', WATER_FOOD(true)], ['Two breaths', BIRD_AIR], ['Heartbeat', HEART('Three times as fast as a cow’s, and much faster again when it takes off. These hearts beat at their real speed.')]],
  goose: [['Follow the grass', WATER_FOOD(false)], ['Two breaths', BIRD_AIR], ['Heartbeat', HEART('Slower than a duck’s, because a goose is bigger. These hearts beat at their real speed.')]],
  chicken: [['Follow the grain', BIRD_FOOD], ['Two breaths', BIRD_AIR], ['An egg a day', EGG], ['Heartbeat', HEART('Four or five times as fast as a cow’s. These hearts beat at their real speed.')]],
  turkey: [['Follow the grain', BIRD_FOOD], ['Two breaths', BIRD_AIR], ['Heartbeat', HEART('Close to a chicken’s, and far faster than yours. These hearts beat at their real speed.')]],
};
window.FLOW = COLOR;
/* the same joint in four animals */
window.JOINTS = [
  ['knee', 'Knee', 'High up, beside the belly. On the birds it is hidden under the feathers.'],
  ['heel', 'Heel', 'The joint that seems to bend backwards is the heel. All four stand on their toes.'],
  ['wrist', 'Wrist', 'The front knee of a cow or a sheep is really its wrist. On a bird, it is the bend of the wing.'],
  ['elbow', 'Elbow', 'Close to the chest, where the front leg or the wing leaves the body.'],
  ['shoulder', 'Shoulder', 'On a cow and a sheep, only muscle holds it to the body. A bird has a wishbone to keep the two apart.'],
  ['hip', 'Hip', 'A ball in a cup, just like yours.'],
];
/* inside a steak: outlines on the photo cow/steak-<cut>.webp (720 x 420), what each part is, and the muscle or bone it belongs to */
window.STEAKS = {
  rib: { n: 'Rib steak', parts: [
    { n: 'The eye', s: 'The long back muscle, cut across. It hardly works, so it stays tender.', see: ['muscles', 'longissimus'], p: '234,192 262,166 330,142 400,129 447,130 478,100 497,84 530,104 560,136 583,176 599,205 590,226 560,250 524,264 482,254 477,290 440,314 392,328 340,332 290,322 250,306 230,272 222,232' },
    { n: 'The cap', s: 'A thin muscle wrapped round the eye. Many people think it is the best bite on the animal.', p: '512,80 560,82 598,102 618,140 640,170 652,206 668,262 672,284 660,306 636,336 600,364 560,384 524,380 490,366 474,340 448,328 480,306 524,298 566,268 600,230 606,206 590,176 566,140 536,102' },
    { n: 'The fat seam', s: 'A line of fat between two muscles. It melts and bastes both.', p: '478,254 520,262 560,254 584,226 604,208 606,214 590,236 566,266 530,284 522,298 500,304 476,292' },
    { n: 'Meat along the rib', s: 'The muscles between the ribs. They move with every breath, so they are chewier and full of taste.', see: ['bones', 'ribs'], p: '44,174 80,172 112,146 160,140 214,144 262,142 250,160 214,184 160,196 144,184 146,170 122,168 104,178 122,208 118,220 96,218 70,196' },
  ] },
  chuck: { n: 'Chuck steak', parts: [
    { n: 'Tip of the shoulder blade', s: 'This pale oval is not bone yet. It is cartilage, the soft edge of the shoulder blade.', see: ['bones', 'scapula'], p: '454,184 470,170 510,164 560,160 592,158 596,168 576,184 530,194 484,199 456,197' },
    { n: 'Muscles on one side of the blade', s: 'Not one big muscle but many small ones, each with its own job. That is why chuck needs slow cooking.', p: '120,160 150,146 190,130 230,126 290,132 330,124 400,130 470,140 506,150 470,166 450,182 446,212 404,218 380,228 320,230 280,238 238,232 226,248 190,252 156,244 124,228 122,200 128,184' },
    { n: 'The seam', s: 'Fat and silver skin where the two halves meet. It turns soft in a stew, but stays tough in a pan.', p: '152,246 200,254 236,234 280,240 340,232 400,220 450,214 456,200 530,196 580,186 604,166 600,180 560,212 500,228 440,236 400,244 402,256 440,268 420,274 360,262 320,258 260,268 170,276 80,274 70,262 130,268' },
    { n: 'Muscles on the other side', s: 'Look at the lines: they run a different way here. Slice across them and each bite is shorter.', p: '60,284 120,284 230,274 290,264 340,258 420,276 480,240 560,222 600,184 630,146 646,150 640,190 646,240 636,290 604,328 560,334 498,356 480,336 400,352 300,370 200,392 150,366 60,366 42,350 44,310' },
  ] },
  shank: { n: 'Shin, cut across', parts: [
    { n: 'The bone', s: 'A leg carries weight, so the bone is thick. The soft middle is marrow, which melts into the broth.', see: ['bones', 'radius'], p: '344,150 366,132 396,138 430,160 470,182 488,206 490,226 470,244 440,254 400,258 370,256 366,232 344,200 340,170' },
    { n: 'Small, hard-working muscles', s: 'Each one moves the foot. They work all day, so they are dark, full of taste and tough.', see: ['muscles', 'extensors_fore'], p: '300,82 340,68 396,68 416,84 420,98 396,108 372,128 340,132 318,128 300,140 338,148 340,186 316,196 270,182 206,152 192,136 196,112 230,100 270,90' },
    { n: 'The big shin muscle', s: 'Slow heat in liquid is what it needs. Two to three hours turns it from tough to soft.', see: ['muscles', 'flexors_fore'], p: '110,142 150,132 184,140 204,158 280,186 316,204 350,240 340,256 300,280 250,302 214,320 160,304 130,306 60,300 48,280 54,230 72,182' },
    { n: 'White skins between them', s: 'Collagen. It holds the leg together. Cooked slowly it becomes gelatin, and makes the sauce thick.', see: ['muscles', 'tendons_fore'], p: '482,120 520,90 560,88 620,98 640,140 660,180 678,222 664,250 646,244 590,242 552,238 544,206 560,204 566,226 640,222 656,150 610,142 564,146 520,140 500,150 484,144' },
  ] },
};
window.INSIDE_SOURCES = [['Michigan State University Extension: how a calf’s stomach grows', 'https://www.canr.msu.edu/news/rumen-development-of-calves'], ['UC Davis: vital signs of farm animals', 'https://cvet.sf.ucdavis.edu/sites/g/files/dgvnsk13661/files/inline-files/CVET%20Vital%20Signs%2006_2024.pdf'], ['Frontiers in Veterinary Science: the backbone of geese and ducks', 'https://www.frontiersin.org/articles/10.3389/fvets.2025.1531363/full'], ['New South Wales Department of Education: turkeys', 'https://education.nsw.gov.au/teaching-and-learning/animals-in-schools/animals-in-schools-species/poultry-turkeys/turkeys-introduction'], ['Mississippi State University Extension: the ruminant stomach', 'https://extension.msstate.edu/publications/understanding-the-ruminant-animal-digestive-system'], ['Penn State Extension: how the rumen works', 'https://extension.psu.edu/from-feed-to-milk-understanding-rumen-function'], ['Virginia Tech Extension: vital signs and bones', 'https://pubs.ext.vt.edu/APSC/APSC-169/APSC-169.html'], ['University of Nebraska: muscle by muscle', 'https://bovine.unl.edu/'], ['Beef Research: tenderness of 40 muscles', 'https://beefresearch.org/resources/product-quality/fact-sheets/ranking-of-beef-muscles-for-tenderness'], ['Poultry Hub: anatomy of the chicken', 'https://poultryhub.org/anatomy-of-the-chicken'], ['Poultry Extension: bones, digestion and breathing', 'https://poultry.extension.org/articles/poultry-anatomy/']];
}
