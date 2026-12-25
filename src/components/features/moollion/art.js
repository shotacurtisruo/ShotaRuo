/**
 * Moollion's pixel art, copied from the game's src/art.ts so the homepage shows the real thing.
 * Sprites are letter grids (one letter, one colour) or rectangles at chosen spots.
 */
export const PAL = {
  k: '#231b2e', b: '#3a3048', B: '#574a66', w: '#fff4dc', s: '#d9c2b4', p: '#f4a0a0', P: '#c96674',
  y: '#ffc233', Y: '#d98420', h: '#ffe894', r: '#dc4430', R: '#9e2a38', o: '#f47d4c', g: '#c3cad2', G: '#7c8699',
  l: '#9cc04c', L: '#559446', D: '#2f6344', t: '#8a5534', T: '#54332e', e: '#e6bd70', E: '#bd8a48', c: '#fbe6b0',
  n: '#14704a', N: '#0d4f3c', v: '#b4e2ec', V: '#5c9cc2', a: '#ffd77a', u: '#7a4690', U: '#4a2c66',
};

export function bitmap(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  return [canvas, canvas.getContext('2d')];
}

/** Rows of palette letters; "." is empty. */
export function grid(art) {
  const rows = art.trim().split('\n').map((r) => r.trim());
  const [canvas, pen] = bitmap(Math.max(...rows.map((r) => r.length)), rows.length);
  rows.forEach((row, y) => [...row].forEach((letter, x) => {
    if (letter === '.') return;
    pen.fillStyle = PAL[letter] ?? '#f0f'; pen.fillRect(x, y, 1, 1);
  }));
  return canvas;
}

/** [colour, x, y, w, h] blocks, painted in order. */

export function blocks(w, h, list) {
  const [canvas, pen] = bitmap(w, h);
  for (const [color, x, y, bw = 1, bh = 1] of list) { pen.fillStyle = PAL[color] ?? color; pen.fillRect(x, y, bw, bh); }
  return canvas;
}

/** A stepped line through chosen points, `thick` pixels wide. */
export function path(pen, color, thick, ...points) {
  pen.fillStyle = PAL[color] ?? color;
  const back = Math.floor((thick - 1) / 2);
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let k = 0; k <= n; k++) pen.fillRect(Math.round(x0 + ((x1 - x0) * k) / n) - back, Math.round(y0 + ((y1 - y0) * k) / n) - back, thick, thick);
  }
}

/** One ink pixel around everything already drawn. */
export function inked(source, color = PAL.k) {
  const [canvas, pen] = bitmap(source.width, source.height);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) pen.drawImage(source, dx, dy);
  pen.globalCompositeOperation = 'source-in'; pen.fillStyle = color; pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.globalCompositeOperation = 'source-over'; pen.drawImage(source, 0, 0);
  return canvas;
}

// ---- the cow ---------------------------------------------------------------------------------

const HEAD = `
......kkkkkkk.........
....kkhhhyyyykk.......
...khhhyyyyyyyyk......
..khhyykyyyykyyyk.....
..khyyykyyyykyyyYk....
..kyyyykyyyykyyyYk....
..kyyyyyyyyyyyyYYk....
.krrrrrrrrrrrrrrrrk...
kbbkkkkkkkkkkkkkkk....
kpbbkbbbbwwwwwwwk.....
.kppkbbbbbwwkkwwk.....
..kkkbbbbbwwkkwwwkkk..
...kwbbbbwwwkkwwpppppk
...kwwbbwwwwwwwppppppk
...kwwwwwwwwwwppPppPPk
...ksswwwwwwwwpppppPPk
....ksswwwwwwwpkPPPPk.
.....kssswwwwwwpkkkPk.
......kkssssssspppPk..
........kkkkkkkkkkk...`;
const BLINK = `
wwww
wwww
kkkw`;

const BODY = `
..............kkkkkkk.......
...........kkkwwwwwwwkk.....
.........kkwwwwwwwwwwwwk....
.......kkwwwbbbbwwwwwwwwk...
.....kkwwwwBbbbbbwwwwwwwwk..
....kwwwwwBbbbbbbwwwwBbwwk..
...kwwwwwwwbbbbbwwwwBbbbwk..
..kwBbwwwwwwbbwwwwwwbbbbsk..
.kwBbbbwwwwwwwwwwwwwwbbsk...
.kBbbbbbwwwwwwwwwwwwwssk....
kwbbbbbbwwwwwwwwwwwwssk.....
kwwbbbbwwwwwwBbwwwssskk.....
kwwwbbwwwwwBbbbbwsssk.......
.kwwwwwwwwwbbbbssskk........
.kswwwwwwwwsbbsskk..........
..kssswwwwsssskk............
...kkppPssskkk..............
.....kkkkkk.................`;

const WHEEL = [`
.....kkkkkkk.....
...kkkkkkkkkkk...
..kkkgggggggkkk..
.kkkg...g...gkkk.
.kkg....g....gkk.
kkg.....g.....gkk
kkg.....G.....gkk
kkg....yyy....gkk
kkgggGGyyyGGgggkk
kkg....yYy....gkk
kkg.....G.....gkk
kkg.....g.....gkk
.kkg....g....gkk.
.kkkg...g...gkkk.
..kkkgggggggkkk..
...kkkkkkkkkkk...
.....kkkkkkk.....`, `
.....kkkkkkk.....
...kkkkkkkkkkk...
..kkkgggggggkkk..
.kkkg.......gkkk.
.kkgg.......ggkk.
kkg..g.....g..gkk
kkg...G...G...gkk
kkg....yyy....gkk
kkg....yyy....gkk
kkg....yYy....gkk
kkg...G...G...gkk
kkg..g.....g..gkk
.kkgg.......ggkk.
.kkkg.......gkkk.
..kkkgggggggkkk..
...kkkkkkkkkkk...
.....kkkkkkk.....`];
/** The tyre after a miss: rim on the ground, rubber puddled either side. */
const FLAT = `
.....kkkkkkk.....
...kkkkkkkkkkk...
..kkkgggggggkkk..
.kkkg...g...gkkk.
.kkg....g....gkk.
kkg.....g.....gkk
kkg.....G.....gkk
kkg....yyy....gkk
kkgggGGyyyGGgggkk
kkg....yYy....gkk
kkg.....G.....gkk
.kkg....g....gkk.
.kkkg...g...gkkk.
..kkkgggggggkkk..
kkkkkkkkkkkkkkkkk
kkkkkkkkkkkkkkkkk`;

export const COW = { w: 60, h: 51, x: 30 };
/** Knee and hoof for each quarter turn of the pedals. */
const LEGS = [[[35, 34], [32, 41]], [[33, 36], [28, 45]], [[31, 35], [24, 41]], [[34, 31], [28, 37]]];

const drawn = new Map ();
const sheet = { head: grid(HEAD), blink: grid(BLINK), body: grid(BODY), wheel: WHEEL.map(grid), flat: grid(FLAT) };

export function cow({ step, bob, blink, flat, tail }) {
  const key = [step, bob, blink, flat, tail].join();
  const done = drawn.get(key);
  if (done) return done;
  const [canvas, pen] = bitmap(COW.w, COW.h);
  const layer = (paint) => { const [c, p] = bitmap(COW.w, COW.h); paint(p); pen.drawImage(inked(c), 0, 0); };
  const leg = (turn, coat, shade) => layer((p) => {
    const [knee, hoof] = LEGS[turn % 4];
    path(p, coat, 4, [25, 28 + bob], knee, [hoof[0], hoof[1] - 2]);
    path(p, shade, 1, [25, 30 + bob], [knee[0] - 1, knee[1] + 2], [hoof[0] - 1, hoof[1] - 2]);
    p.fillStyle = PAL.b; p.fillRect(hoof[0] - 2, hoof[1] - 1, 6, 3);
  });

  leg(step + 2, 's', 's');
  pen.drawImage(sheet.wheel[step % 2], 6, 34);
  pen.drawImage(flat ? sheet.flat : sheet.wheel[step % 2], 38, flat ? 35 : 34);
  layer((p) => {
    path(p, 'R', 2, [14, 42], [24, 33]);
    path(p, 'r', 2, [14, 42], [28, 42], [40, 33], [24, 33]);
    path(p, 'r', 2, [28, 42], [23, 29]);
    path(p, 'r', 2, [46, 42], [41, 30]);
    path(p, 'o', 1, [25, 33], [39, 33]);
    path(p, 'g', 1, [41, 30], [40, 27], [45, 26]);
    p.fillStyle = PAL.b; p.fillRect(18, 28, 10, 2);
    p.fillStyle = PAL.G; p.fillRect(26, 40, 5, 5); p.fillStyle = PAL.g; p.fillRect(27, 41, 3, 3);
  });
  layer((p) => { path(p, 'w', 1, [18, 23 + bob], [13, 22 + bob], [10 + tail, 25 + bob], [9 + tail, 30 + bob]); p.fillStyle = PAL.b; p.fillRect(8 + tail, 30 + bob, 3, 5); });
  pen.drawImage(sheet.body, 16, 13 + bob);
  layer((p) => { path(p, 'w', 3, [35, 22 + bob], [38, 27], [42, 26]); path(p, 's', 1, [34, 24 + bob], [37, 28]); p.fillStyle = PAL.b; p.fillRect(42, 24, 3, 4); });
  pen.drawImage(sheet.head, 32, bob);
  if (blink) pen.drawImage(sheet.blink, 42, 10 + bob);
  layer((p) => { p.fillStyle = PAL.y; p.fillRect(38, 20 + bob, 4, 3); p.fillStyle = PAL.h; p.fillRect(38, 20 + bob, 1, 2); p.fillStyle = PAL.Y; p.fillRect(37, 23 + bob, 6, 1); });
  leg(step, 'w', 's');
  drawn.set(key, canvas);
  return canvas;
}

/** The whole of her, small enough to stand on the results hill. */

/** Her face on the route strip. */
export const COWLET = grid(`
..yyyyy..
.yyyyyyy.
.rrrrrrrr
bkwwwwwk.
pbwwkwwkk
.kbwwwppp
..kwwwpPp
...kkkkk.`);

// ---- plants and animals ------------------------------------------------------------------------

export const OAK = grid(`
..........kkkkkk............
.......kkkllllllkkk.........
.....kklllllllLllllkk.......
....klllllLLllllLLLLLkk.....
...kllllLLLLLllLLLLLLLLk....
..klllLLLLLLLLLLLLDDLLLLk...
..kllLLLDDLLLLLLDDDDLLLLLk..
.kllLLLLDDDDLLLLLDDDDDLLLk..
.kLLLLLLLDDDDLLLLLLDDDLLDDk.
kLLLDDLLLLLDDDLLLDLLDDDDDDDk
kLLDDDDLLLLLLDDDDDDDDDDDDDk.
kLDDDDDDDLLLDDDDDkDDDDDDDDk.
.kDDDDDDDDDDDDkkDDDDDDDDDk..
..kkDDDDDDDDkktTkDDDDDDkk...
....kkkDDkkkttTTTkkkkkk.....
.......kk..kttTTk...........
...........kttTk............
...........kttTk............
...........kttTk............
..........kttTTTk...........
.........kttkTkTTk..........`);
export const POPLAR = grid(`
.....kk.....
....kllk....
...kllLLk...
...klLLLk...
..kllLLDk...
..klLLLLDk..
..klLLDLDk..
.kllLLLDDk..
.klLLDLLDDk.
.klLLLDLDDk.
.klLLLLDDDk.
kllLDLLLDDk.
klLLLDLDDDDk
klLLLLDDLDDk
kLLDLLLDDDDk
.kLLLDLDDDk.
.kkLDDDDDkk.
...kkkTkk...
.....tT.....
.....tT.....
....ttTT....`);
export const ORCHARD = grid(`
....kkkkk....
..kkllLLLkk..
.kllLLLLLLDk.
.klLLoLLDLDk.
klLLLLLLLoDDk
kLLoLLDLLDDDk
kLLLLLLDDDDDk
.kDDLoDDDDDk.
..kkDDDDDkk..
....kktkk....
.....ttT.....
.....tTT.....`);
export const SUNFLOWERS = [grid(`
..kkk.kk..
.kyykyyyk.
kyhyyyyyYk
kyytttTyyk
kyytTTTyYk
kyyttTTyYk
.kyyyyyYk.
..kYkkYk..
....DD....
.ll.Dl....
.lLlD.....
..LLD..ll.
....DllLL.
....DlLL..
....D.....
....D.....`), grid(`
..kkkk..
.kyyyyk.
kyyytTyk
khytTTYk
kyyyTYYk
.kyYYYk.
..kkDk..
....D...
.ll.D...
..LLD.l.
....DlL.
....DL..
....D...`)];
export const TOMATO = grid(`
....lLl.LL....
..lLLlLLLlDD..
.lLrrLLDLLLDD.
.LLrRLlLrrLDDD
LLLLLLDLrRDLDD
.DrrLDDLLLDrD.
.DrRDDDDDDDRD.`);
export const VINE = grid(`
.....ll....lL.......
kkkllLLllllLLlLkkkkk
..lLLLuLLlLLLuLLl...
..LLLuUuLLLLuUuLLD..
...DLuUuDLDDuUuDD...
....DDuDDtTDDuDD....
.........tT.........
.k.......tT.........
.k......ttT.........`);
export const TUFT = grid(`
e...e..
.e.ee.e
.eeEe.e
..EEeE.`);
export const GREEN_TUFT = grid(`
l...l..
.l.lL.l
.lLLl.L
..LDLD.`);
export const GRAZERS = [grid(`
......kkkkkkkkkkk.....
...kkkwwwBbbwwwwwk....
..kwwwwwbbbbbwwwwwk...
.kwkwwwwwbbbwwwbbwk...
.k.kwwwwwwwwwwBbbbwk..
...kswwwwwwwwwwbbwwkkk
...kssswppwwwssswwwkbk
....kkwkkkkkkwkkwwwwwk
....kwk....kwk.kkwwkwk
....kwk....kwk..kwwwpk
....kbk....kbk...kkkk.`), grid(`
...................kk.
......kkkkkkkkkkkkkbwk
...kkkwwwwwwBbbwwwwkwk
..kwwBbwwwwbbbbwwkwwpp
.kwwbbbbwwwwbbwwwkkwPP
.kkwwbbwwwwwwwwwwk.kk.
.k.kswwwwwwwwwwswk....
.k.kssswppwwwssskk....
....kkwkkkkkkwkk......
....kwk....kwk........
....kwk....kwk........
....kbk....kbk........`)];
export const HENS = [grid(`
.....rr.
....kwkk
kk..kwkY
wwkkwwk.
kwwwswk.
.kwsswk.
..kkkk..
..Y.Y...`), grid(`
kk......
wwkkkkk.
kwwwswwk
.kwsswkwk
..kkkkrwY
..Y.Y..r`)];
export const CLOUDS = [grid(`
.............wwwwww..............
..........wwwwwwwwwww....www.....
.....wwwwwwwwwwwwwwwwwwwwwwwww...
..wwwwwwwwwwwwwwwwwwwwwwwwwwwwww.
wwwwwwwwcccwwwwwwwwwwwcccwwwwwwww
.ccccccc...ccccccccccc...ccccccc.`), grid(`
......wwwww..........
...wwwwwwwwwww.......
.wwwwwwwwwwwwwwwwww..
wwwwwccwwwwwwwwwwwwww
..ccc..cccccccccc....`)];
export const SPARK = grid(`
..h..
..h..
hhwhh
..h..
..h..`);

// ---- things along the road ----------------------------------------------------------------------

export const WATER_TOWER = blocks(40, 66, [
  ['k', 8, 0, 24, 1], ['k', 4, 1, 32, 1], ['k', 2, 2, 36, 2], ['k', 0, 4, 40, 20], ['k', 2, 24, 36, 2], ['k', 6, 26, 28, 2],
  ['w', 8, 1, 24, 1], ['w', 4, 2, 32, 2], ['w', 2, 4, 36, 14], ['s', 28, 2, 8, 2], ['s', 30, 4, 8, 14], ['r', 1, 18, 38, 3], ['R', 30, 18, 9, 3], ['g', 2, 21, 36, 3], ['G', 26, 21, 12, 3], ['G', 7, 24, 26, 2],
  ['k', 17, 28, 6, 38], ['g', 18, 28, 3, 38], ['G', 21, 28, 1, 38],
  ['k', 7, 28, 3, 38], ['g', 8, 28, 1, 38], ['k', 30, 28, 3, 38], ['G', 31, 28, 1, 38], ['k', 10, 41, 7, 1], ['k', 23, 41, 7, 1], ['k', 10, 54, 7, 1], ['k', 23, 54, 7, 1],
  // MOO
  ['k', 6, 7, 2, 8], ['k', 8, 8, 1, 3], ['k', 9, 9, 1, 3], ['k', 10, 8, 1, 3], ['k', 11, 7, 2, 8],
  ['k', 16, 7, 5, 1], ['k', 15, 8, 2, 6], ['k', 20, 8, 2, 6], ['k', 16, 14, 5, 1],
  ['k', 25, 7, 5, 1], ['k', 24, 8, 2, 6], ['k', 29, 8, 2, 6], ['k', 25, 14, 5, 1],
]);

export const BUS = blocks(54, 40, [
  ['k', 2, 0, 50, 1], ['k', 0, 2, 54, 34], ['k', 1, 1, 52, 36],
  ['r', 2, 1, 50, 34], ['r', 1, 3, 52, 32], ['o', 3, 2, 47, 1], ['R', 1, 17, 52, 2], ['R', 1, 32, 52, 3],
  ...[3, 12, 21, 30, 39].flatMap((x) => [['k', x, 5, 8, 9], ['v', x + 1, 6, 6, 7], ['w', x + 1, 6, 2, 3], ['V', x + 5, 9, 2, 4]]),
  ['k', 48, 5, 5, 10], ['v', 49, 6, 4, 8],
  ...[3, 12, 21].flatMap((x) => [['k', x, 21, 8, 8], ['v', x + 1, 22, 6, 6], ['w', x + 1, 22, 2, 2], ['V', x + 5, 25, 2, 3]]),
  ['k', 31, 20, 8, 16], ['v', 32, 21, 3, 13], ['v', 36, 21, 2, 13], ['k', 41, 20, 12, 10], ['v', 42, 21, 11, 8], ['w', 43, 21, 2, 4],
  ['c', 41, 15, 10, 2], ['y', 51, 31, 2, 2],
  ['k', 6, 32, 10, 8], ['k', 5, 33, 12, 6], ['g', 9, 34, 4, 4], ['G', 10, 35, 2, 2], ['k', 42, 32, 10, 8], ['k', 41, 33, 12, 6], ['g', 45, 34, 4, 4], ['G', 46, 35, 2, 2],
]);

const awning = (x, y, n, a) => Array.from({ length: n }, (_, i) => [[i % 2 ? 'w' : a, x + i * 3, y, 3, 4], [i % 2 ? 's' : 'R', x + i * 3, y + 4, 3, 1]]).flat();
export const MAIN_STREET = blocks(104, 46, [
  // brick hotel
  ['k', 0, 6, 34, 40], ['k', 2, 3, 30, 4], ['#b5553c', 1, 9, 32, 37], ['#d9774e', 1, 9, 32, 1], ['c', 3, 4, 28, 3], ['s', 1, 7, 32, 2], ['#8d3b35', 28, 10, 5, 36],
  ...[5, 14, 23].flatMap((x) => [['k', x, 13, 6, 10], ['v', x + 1, 14, 4, 8], ['w', x + 1, 14, 1, 4], ['c', x - 1, 23, 8, 1]]),
  ...awning(2, 28, 10, 'r'), ['k', 4, 34, 8, 12], ['v', 5, 35, 6, 8], ['k', 14, 34, 6, 12], ['t', 15, 35, 4, 11], ['k', 22, 34, 8, 12], ['v', 23, 35, 6, 8],
  // yellow shop with a false front
  ['k', 34, 14, 30, 32], ['k', 40, 10, 18, 5], ['y', 35, 15, 28, 31], ['h', 35, 15, 28, 1], ['y', 41, 11, 16, 5], ['Y', 59, 16, 4, 30], ['c', 38, 18, 21, 6], ['T', 41, 20, 3], ['T', 45, 20, 5], ['T', 51, 20, 4], ['T', 42, 22, 13],
  ...awning(35, 28, 9, 'n'), ['k', 38, 34, 10, 12], ['v', 39, 35, 8, 8], ['w', 39, 35, 2, 4], ['k', 51, 34, 7, 12], ['T', 52, 35, 5, 11], ['y', 56, 40],
  // blue corner building
  ['k', 64, 2, 40, 44], ['#5d86ab', 65, 6, 38, 40], ['c', 65, 3, 38, 3], ['s', 65, 5, 38, 1], ['#426489', 97, 6, 6, 40],
  ...[69, 79, 89].flatMap((x) => [['k', x, 11, 7, 12], ['c', x + 1, 12, 5, 10], ['v', x + 1, 13, 5, 9], ['w', x + 1, 13, 2, 3], ['k', x + 1, 17, 5, 1]]),
  ...awning(65, 28, 12, 'y'), ['k', 68, 34, 13, 12], ['v', 69, 35, 11, 8], ['w', 70, 35, 2, 5], ['k', 84, 34, 7, 12], ['r', 85, 35, 5, 11], ['k', 93, 34, 8, 9], ['v', 94, 35, 6, 7],
]);

export const DAM = blocks(92, 44, [
  ['k', 0, 0, 92, 5], ['g', 0, 1, 92, 3], ['w', 0, 1, 92, 1],
  ['k', 5, 5, 82, 9], ['k', 9, 14, 74, 9], ['k', 14, 23, 64, 9], ['k', 20, 32, 52, 12],
  ['g', 6, 5, 80, 9], ['g', 10, 14, 72, 9], ['g', 15, 23, 62, 9], ['g', 21, 32, 50, 12],
  ['w', 8, 6, 14, 1], ['w', 12, 15, 16, 1], ['w', 17, 24, 14, 1], ['G', 62, 5, 24, 9], ['G', 60, 14, 22, 9], ['G', 57, 23, 20, 9], ['G', 54, 32, 17, 12],
  ['G', 6, 13, 56, 1], ['G', 10, 22, 50, 1], ['G', 15, 31, 42, 1], ['G', 30, 6, 1, 7], ['G', 46, 6, 1, 7], ['G', 38, 15, 1, 7], ['G', 27, 24, 1, 7], ['G', 45, 24, 1, 7], ['G', 36, 33, 1, 11],
]);

/** Berryessa's round spillway, seen from the shore. */
export const SPILLWAY = grid(`
............kkkkkkkkkkkkkkkk............
.......kkkkkwwwwwwwwwwwwwwwwkkkkk.......
....kkkwwwwwwwggggggggggggwwwwwwwkkk....
..kkwwwwggggGGGGkkkkkkkkGGGGggggwwwwkk..
.kwwwgggGGGkkkkkkkkkkkkkkkkkkGGGgggwwwk.
kwwggGGGkkkkkkkkkkkkkkkkkkkkkkkkGGGggwwk
kggGGGkkkkkkkkkkkkkkkkkkkkkkkkkkkkGGGggk
.kkGGGkkkkkkkkkkkkkkkkkkkkkkkkkkkkGGGkk.
...kkkGGGGkkkkkkkkkkkkkkkkkkkkGGGGkkk...
......kkkkGGGGGGGGGGGGGGGGGGGGkkkk......
..........kkkkkkkkkkkkkkkkkkkk..........`);

export const WINERY = blocks(74, 46, [
  ['k', 8, 14, 50, 32], ['c', 9, 15, 48, 31], ['e', 48, 15, 9, 31], ['w', 9, 15, 39, 1],
  ['k', 30, 0, 6, 2], ['k', 24, 2, 18, 3], ['k', 18, 5, 30, 3], ['k', 12, 8, 42, 3], ['k', 6, 11, 54, 5],
  ['o', 31, 1, 4, 1], ['r', 25, 3, 16, 2], ['r', 19, 6, 28, 2], ['r', 13, 9, 40, 2], ['r', 7, 12, 52, 3], ['o', 25, 3, 8, 1], ['o', 19, 6, 9, 1], ['o', 13, 9, 11, 1], ['o', 7, 12, 14, 1], ['R', 38, 6, 9, 2], ['R', 42, 9, 11, 2], ['R', 45, 12, 14, 3],
  ['k', 24, 24, 18, 22], ['k', 26, 22, 14, 2], ['t', 25, 26, 16, 20], ['t', 27, 23, 12, 3], ['T', 33, 23, 1, 23], ['T', 25, 32, 16, 1], ['T', 25, 40, 16, 1], ['y', 31, 36, 1, 2], ['y', 35, 36, 1, 2],
  ['k', 12, 22, 8, 9], ['v', 13, 23, 6, 7], ['w', 13, 23, 2, 3], ['k', 46, 22, 8, 9], ['v', 47, 23, 6, 7],
  // barrels
  ['k', 60, 32, 13, 14], ['k', 59, 34, 15, 10], ['t', 61, 33, 11, 12], ['t', 60, 35, 13, 8], ['E', 61, 34, 3, 9], ['G', 60, 36, 13, 1], ['G', 60, 42, 13, 1], ['T', 70, 33, 2, 12],
  ['k', 0, 35, 9, 11], ['t', 1, 36, 7, 9], ['E', 2, 36, 2, 9], ['G', 1, 38, 7, 1], ['G', 1, 43, 7, 1],
]);

export const BARN = blocks(66, 48, [
  ['k', 50, 2, 12, 2], ['k', 48, 4, 16, 44], ['g', 51, 3, 10, 2], ['g', 49, 5, 14, 43], ['w', 50, 5, 3, 43], ['G', 58, 5, 5, 43], ['G', 49, 14, 14, 1], ['G', 49, 25, 14, 1], ['G', 49, 36, 14, 1],
  ['k', 18, 0, 14, 3], ['k', 11, 3, 28, 4], ['k', 5, 7, 40, 5], ['k', 2, 12, 46, 6], ['k', 4, 17, 42, 31],
  ['g', 19, 1, 12, 1], ['r', 19, 2, 12, 2], ['r', 12, 4, 26, 4], ['r', 7, 8, 36, 5], ['r', 5, 13, 40, 35], ['o', 5, 18, 1, 30], ['R', 38, 9, 5, 6], ['R', 39, 15, 6, 33],
  ['k', 20, 7, 10, 9], ['w', 21, 8, 8, 7], ['b', 22, 9, 6, 5],
  ['w', 13, 24, 24, 24], ['R', 15, 26, 20, 22], ['w', 24, 26, 2, 22], ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => [['w', 15 + i, 26 + i * 3, 2, 3], ['w', 33 - i, 26 + i * 3, 2, 3]]),
]);

export const LIGHTHOUSE = blocks(30, 66, [
  ['k', 13, 0, 4, 2], ['k', 9, 2, 12, 2], ['k', 6, 4, 18, 3], ['R', 10, 3, 10, 1], ['r', 7, 5, 16, 2], ['k', 8, 7, 14, 9], ['a', 9, 7, 12, 8], ['w', 11, 8, 3, 6], ['k', 14, 7, 1, 8], ['k', 5, 15, 20, 4], ['g', 6, 16, 18, 1],
  ['k', 7, 19, 16, 14], ['k', 6, 33, 18, 16], ['k', 5, 49, 20, 17], ['w', 8, 19, 14, 14], ['w', 7, 33, 16, 16], ['w', 6, 49, 18, 17], ['s', 18, 19, 4, 14], ['s', 18, 33, 5, 16], ['s', 19, 49, 5, 17],
  ['r', 7, 28, 16, 9], ['R', 18, 28, 5, 9], ['r', 6, 47, 18, 9], ['R', 19, 47, 5, 9], ['k', 13, 22, 4, 5], ['v', 14, 23, 2, 3], ['k', 13, 40, 4, 5], ['v', 14, 41, 2, 3], ['k', 11, 57, 8, 9], ['T', 12, 58, 6, 8],
]);

// ---- lettering -------------------------------------------------------------------------------------

/** Five-pixel capitals for road signs. */
const LETTERS = {
  A: '.##.,#..#,####,#..#,#..#', B: '###.,#..#,###.,#..#,###.', C: '.###,#...,#...,#...,.###', D: '###.,#..#,#..#,#..#,###.', E: '###,#..,##.,#..,###', F: '###,#..,##.,#..,#..',
  G: '.###,#...,#.##,#..#,.###', H: '#..#,#..#,####,#..#,#..#', I: '#,#,#,#,#', K: '#..#,#.#.,##..,#.#.,#..#', L: '#..,#..,#..,#..,###', M: '#...#,##.##,#.#.#,#...#,#...#',
  N: '#..#,##.#,#.##,#..#,#..#', O: '.##.,#..#,#..#,#..#,.##.', P: '###.,#..#,###.,#...,#...', R: '###.,#..#,###.,#.#.,#..#', S: '.###,#...,.##.,...#,###.', T: '###,.#.,.#.,.#.,.#.', U: '#..#,#..#,#..#,#..#,.##.',
  V: '#.#,#.#,#.#,#.#,.#.', W: '#...#,#...#,#.#.#,##.##,#...#', Y: '#.#,#.#,.#.,.#.,.#.', ' ': '..,..,..,..,..',
};
export function lettering(text, color) {
  const glyphs = [...text].map((ch) => (LETTERS[ch] ?? '').split(','));
  const [canvas, pen] = bitmap(glyphs.reduce((n, g) => n + g[0].length + 1, -1), 5);
  pen.fillStyle = PAL[color] ?? color;
  let x = 0;
  for (const g of glyphs) {
    const left = x;
    g.forEach((row, y) => [...row].forEach((c, i) => c === '#' && pen.fillRect(left + i, y, 1, 1)));
    x += g[0].length + 1;
  }
  return canvas;
}

export function roadSign(text) {
  const name = lettering(text, 'w'), w = name.width + 10, [canvas, pen] = bitmap(w, 34);
  const box = (c, x, y, bw, bh) => { pen.fillStyle = PAL[c]; pen.fillRect(x, y, bw, bh); };
  for (const x of [5, w - 8]) { box('k', x, 14, 3, 20); box('g', x + 1, 14, 1, 20); }
  box('k', 1, 0, w - 2, 15); box('k', 0, 1, w, 13); box('w', 1, 1, w - 2, 13); box('n', 2, 2, w - 4, 11); box('N', 2, 12, w - 4, 1);
  pen.drawImage(name, 5, 5);
  return canvas;
}

/** The wordmark: fat letters cut from a Holstein hide, with a cowbell for the dot of the i. */
export function wordmark() {
  const O = (x, y) => [['w', x + 4, y, 9, 21], ['w', x + 2, y + 1, 13, 19], ['w', x + 1, y + 3, 15, 15], ['w', x, y + 5, 17, 11]];
  const L = (x, y) => [['w', x, y, 7, 21], ['w', x, y + 15, 13, 6]];
  const letters = blocks(147, 32, [
    // M
    ['w', 2, 3, 7, 21], ['w', 17, 3, 7, 21], ['w', 7, 5, 3, 9], ['w', 9, 8, 3, 9], ['w', 11, 10, 4, 9], ['w', 14, 8, 3, 9], ['w', 16, 5, 3, 9],
    ...O(27, 3), ...O(46, 4), ...L(67, 2), ...L(81, 3),
    // i
    ['w', 95, 10, 8, 14], ['w', 94, 10, 3, 3],
    ...O(105, 3),
    // N
    ['w', 124, 4, 7, 21], ['w', 140, 4, 7, 21], ['w', 131, 5, 2, 9], ['w', 133, 8, 2, 9], ['w', 135, 11, 2, 9], ['w', 137, 14, 3, 9],
  ]);
  const pen = letters.getContext('2d');
  const cut = (x, y, w, h) => pen.clearRect(x, y, w, h);
  for (const [x, y] of [[27, 3], [46, 4], [105, 3]]) { cut(x + 6, y + 5, 5, 11); cut(x + 5, y + 7, 7, 7); }
  pen.globalCompositeOperation = 'source-atop';
  const hide = (list) => { pen.fillStyle = PAL.b; for (const r of list) pen.fillRect(...r); };
  hide([
    [2, 4, 4, 5], [2, 5, 6, 3], [19, 14, 5, 6], [18, 16, 6, 3], [11, 12, 3, 3],
    [35, 3, 7, 3], [37, 5, 7, 4], [39, 8, 5, 2], [27, 14, 5, 4], [28, 17, 6, 3],
    [46, 7, 5, 6], [47, 6, 5, 3], [55, 19, 6, 5], [58, 17, 5, 4],
    [70, 6, 4, 5], [69, 8, 5, 5], [73, 19, 6, 4],
    [81, 13, 4, 6], [81, 15, 6, 3], [85, 3, 3, 4],
    [99, 14, 4, 6], [97, 16, 6, 3],
    [107, 5, 6, 3], [105, 8, 5, 4], [116, 15, 6, 4], [114, 18, 6, 3],
    [124, 17, 5, 5], [124, 19, 7, 3], [142, 4, 5, 6], [140, 6, 6, 3], [133, 11, 3, 4],
  ]);
  pen.fillStyle = PAL.s;
  for (const [x, w] of [[2, 7], [17, 7], [67, 12], [81, 12], [95, 8], [124, 7], [140, 7]]) pen.fillRect(x, x === 67 ? 22 : x >= 124 ? 24 : 23, w, 1);
  pen.globalCompositeOperation = 'source-over';
  // cowbell
  for (const [c, x, y, w, h] of [['Y', 97, 1, 4, 1], ['y', 96, 2, 6, 3], ['y', 95, 4, 8, 3], ['h', 96, 2, 2, 4], ['Y', 94, 7, 10, 1]]) { pen.fillStyle = PAL[c]; pen.fillRect(x, y, w, h); }

  const [canvas, out] = bitmap(153, 34);
  const [pad, p] = bitmap(153, 34); p.drawImage(letters, 2, 2);
  const solid = (color, dx, dy) => { const [c, q] = bitmap(153, 34); q.drawImage(pad, dx, dy); q.globalCompositeOperation = 'source-in'; q.fillStyle = PAL[color]; q.fillRect(0, 0, 153, 34); return c; };
  const [deep, d] = bitmap(153, 34);
  d.drawImage(solid('R', 0, 4), 0, 0); d.drawImage(solid('r', 0, 3), 0, 0); d.drawImage(solid('r', 0, 2), 0, 0); d.drawImage(solid('k', 0, 1), 0, 0);
  d.drawImage(inked(pad), 0, 0);
  out.drawImage(inked(deep), 0, 0);
  return canvas;
}
