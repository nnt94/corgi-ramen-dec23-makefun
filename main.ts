// He Knitted the Noodles Into a Scarf
// Entry for make.fun "Corgi Astronaut Slurping Ramen in Zero Gravity".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.
//
// The readable field at build time (1,571 titles, 23 Dec 2026) was
// crowded with zero-G slurps, noodle orbits, Houston-we-have-a-noodle,
// escaping and runaway ramen, no-table-manners jokes, steam hearts,
// upside-down broth planets and noodle halos, rings and moustaches.
// Knitting, grandmas, needles, yarn and proud did not appear at all.
// So this entry changes the mechanism instead of the wording: the
// chopsticks have become knitting needles. A cheerful corgi in a tiny
// white-and-orange astronaut suit floats in a cozy cabin beside a
// big round window over Earth, eyes squeezed shut with pride, while
// the ramen escaping its floating instant cup has been knitted into
// a long golden scarf wrapped twice around its neck and trailing in
// a wave behind it. The work in progress still hangs from the two
// chopstick needles in its paws, and one loose noodle end runs from
// the scarf straight into its happy slurping mouth, because a good
// knitter tastes the yarn. Narutomaki swirls, a halved egg and green
// onion rings drift around the cabin like ornaments. There is no
// text anywhere in the frame, the corgi is large and centred, and
// the scarf gag reads at thumbnail size.
// Revision pass after inspecting the generated picture: the scarf's
// knitted braid is clean and continuous from neck to trailing end,
// both chopstick needles cross the work in progress in the paws, the
// loose strand reaches the mouth, the ramen cup floats open by the
// window with its foil lid peeled back, and Earth fills the porthole
// behind, so the comments now describe the picture as drawn. The
// gate is a whole PNG or JPEG, at most 1 MiB and 1024x1024;
// entry.jpg is a 1024x1024 JPEG well under that limit, copied byte
// for byte.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— he knitted the noodles into a scarf");
