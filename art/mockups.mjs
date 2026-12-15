// Draws the placeholder product images. Replace the files in public/products with real photos any time.
//   node art/mockups.mjs [cover|share|page ...]     (no name = draw them all)
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { Sheet, svg, P, A, C, stemPath, ell, blob, point } from './paper.mjs';
const require = createRequire(process.env.ART_TOOLS ? path.join(process.env.ART_TOOLS, 'x.js') : import.meta.url);
const puppeteer = require('puppeteer-core'), sharp = require('sharp');
const browser = await (puppeteer.default ?? puppeteer).launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Caprasimo&family=Andika:wght@400;700&display=block" rel="stylesheet">';
async function save(out, w, h, html, dpr = 1.2) {
  const p = await browser.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  await p.setContent(FONTS + `<style>*{box-sizing:border-box}body{margin:0}</style>` + html, { waitUntil: 'networkidle0' }); await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(out), { recursive: true }); const img = sharp(await p.screenshot()); await (out.endsWith(".png") ? img.png({ palette: true, quality: 85 }) : img.webp({ quality: 84 })).toFile(out); await p.close(); console.log(out);
}
const root = path.join(import.meta.dirname, '..', 'public');
const only = process.argv.slice(2), want = (name) => !only.length || only.some(o => name.startsWith(o));
const flower = (s, x, y, h, fn, lean = 0) => s.at(x, y, 0, 1, () => { s.cut(stemPath(h, lean, 8, 9), C.sageDeep); s.at(0, -h*.3, 54, 1, () => P.leaf(s, 90, 21)); s.at(lean*.3, -h*.46, -54, 1, () => P.leaf(s, 76, 18, C.sage)); s.at(lean, -h, lean*.2, 1, fn); });

// Cover
if (want('cover')) { const s = new Sheet({ seed: 8, shadow: 1.3 });
  s.at(450, 330, 0, 1, () => s.cut(ell(0, 0, 285), C.tanPale, 2));
  s.cut('M-40 690C160 560 360 620 520 690C700 600 860 610 940 660L940 1200L-40 1200Z', C.sagePale, 2);
  s.cut('M-40 800C200 730 420 840 600 790C740 750 860 790 940 780L940 1200L-40 1200Z', C.sage, 2);
  flower(s, 90, 1010, 420, () => P.balsam(s, 84), -14); flower(s, 780, 1020, 470, () => P.poppy(s, 92), 10); flower(s, 208, 1030, 270, () => P.daisy(s, 70), 10); flower(s, 672, 1030, 250, () => P.coneflower(s, 66), -8);
  s.at(440, 1000, 0, 1.2, () => A.rabbit(s)); s.at(600, 1010, 0, 1, () => P.mushroom(s, 52)); s.at(300, 1010, -4, 1, () => P.lupine(s, 170));
  s.at(612, 640, 10, 1, () => A.butterfly(s, 56)); s.at(300, 610, -8, 1.1, () => A.bee(s, 40)); s.at(60, 1090, 0, 1, () => P.fern(s, 180, 20)); s.at(850, 1090, 0, 1, () => P.fern(s, 190, -20));
  s.cut('M-40 1000C180 960 420 1020 600 985C760 960 860 1000 940 985L940 1200L-40 1200Z', C.moss, 2);
  s.at(160, 1070, 30, 1, () => P.acorn(s, 34)); s.at(742, 1084, 66, 1, () => P.oak(s, 110));
  await save(path.join(root, 'products/my-little-nature-explorer-pack/cover.webp'), 900, 1160, `<div style="position:relative;width:900px;height:1160px;background:${C.cream};overflow:hidden;font-family:Caprasimo">${svg(900, 1160, s)}<div style="position:absolute;inset:78px 0 auto;text-align:center;color:${C.moss};line-height:.98"><div style="font-size:56px;color:${C.roseDeep}">My Little</div><div style="font-size:122px">Nature<br>Explorer</div><div style="font-size:74px;margin-top:8px;color:${C.brown}">Pack</div></div><div style="position:absolute;bottom:34px;width:100%;text-align:center;color:${C.cream};font:700 30px Andika">Nine printable pages for ages 3–6</div></div>`); }
// Link-preview image
if (want('share')) { const s = new Sheet({ seed: 5, shadow: 1.2 });
  s.cut('M-40 420C160 330 360 380 600 430C800 350 1040 350 1240 420L1240 700L-40 700Z', C.sagePale, 2); s.cut('M-40 500C240 450 500 520 760 490C960 460 1100 500 1240 480L1240 700L-40 700Z', C.sage, 2);
  flower(s, 80, 640, 400, () => P.balsam(s, 70), -8); flower(s, 180, 640, 290, () => P.poppy(s, 70), 8); flower(s, 1130, 640, 420, () => P.poppy(s, 78), 8); flower(s, 1030, 640, 270, () => P.daisy(s, 66), -8); s.at(300, 640, 0, 1, () => P.lupine(s, 180)); s.at(600, 606, 0, .8, () => A.rabbit(s)); s.at(880, 440, 8, 1, () => A.butterfly(s, 42));
  s.cut('M-40 600C240 570 500 610 760 590C960 575 1100 600 1240 590L1240 700L-40 700Z', C.moss, 2);
  await save(path.join(root, 'art/share.png'), 1200, 630, `<div style="position:relative;width:1200px;height:630px;background:${C.cream};overflow:hidden">${svg(1200, 630, s)}<div style="position:absolute;top:66px;width:100%;text-align:center;font:400 112px/.95 Caprasimo;color:${C.moss}">Wildflower<br>&amp; Wonder</div><div style="position:absolute;top:302px;width:100%;text-align:center;font:700 29px Andika;color:${C.brownDeep}">Growing curious minds, one adventure at a time!</div></div>`, 1); }

// ─── Page previews: mockups of the pack's nine printable pages, until the real PDF exists ───
// A US Letter page at 100px per inch. Mostly pencil (to color, trace or tick off); paint only where color helps a child.
const W = 850, H = 1100;
const T = (x, y, w, text, css = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${css}">${text}</div>`;
const HEAD = `font:400 32px/1.1 Caprasimo;color:${C.moss}`, WORD = `font:700 25px/1.2 Andika;color:${C.soil};text-align:center`, BODY = 'font:400 23px/1.35 Andika';
// Draw part of a painted sheet as pencil outlines (fill = what's inside the lines; brown fill makes a shadow).
const pencil = (s, fn, fill = C.white) => { const was = [s.mode, s.pencilFill]; s.mode = 'pencil'; s.pencilFill = fill; fn(); [s.mode, s.pencilFill] = was; };
const dashed = (s, d) => s.out.push(`<path d="${d}" fill="none" stroke="${C.brown}" stroke-width="2.4" stroke-dasharray="14 10" stroke-linecap="round" filter="url(#rough)"/>`);
const box = (x0, y0, x1, y1) => `M${x0+16} ${y0}L${x1-20} ${y0+2}Q${x1} ${y0} ${x1-1} ${y0+18}L${x1+1} ${y1-14}Q${x1} ${y1} ${x1-16} ${y1}L${x0+22} ${y1-1}Q${x0} ${y1} ${x0+1} ${y1-20}L${x0-1} ${y0+14}Q${x0} ${y0} ${x0+16} ${y0}Z`;
const line = (s, x0, x1, y) => pencil(s, () => s.ink(`M${x0} ${y}Q${(x0+x1)/2} ${y+3} ${x1} ${y}`));
const ant = (s, r) => {
  s.ink(`M0 0L${-r*.5} ${r*.4}L${-r*.7} ${r*.75}M0 0L${r*.05} ${r*.5}L${-r*.05} ${r*.82}M0 0L${r*.5} ${r*.36}L${r*.66} ${r*.78}`, C.soil, r*.08);
  s.ink(`M${-r*.86} ${-r*.3}Q${-r*1.0} ${-r*.8} ${-r*1.36} ${-r*.86}M${-r*.7} ${-r*.36}Q${-r*.66} ${-r*.86} ${-r*.94} ${-r*1.06}`, C.soil, r*.07);
  s.cut(blob(s.r, r*.62, r*.46, 9, .05, r*.92, r*.02), C.brownDeep); s.cut(blob(s.r, r*.32, r*.24, 8, .05), C.brownDeep);
  s.cut(blob(s.r, r*.36, r*.33, 8, .05, -r*.72, -r*.1), C.brownDeep); s.cut(ell(-r*.84, -r*.16, r*.07), C.cream, 0);
};
const rock = (s) => { s.cut(blob(s.r, 26, 18, 8, .1, 58, 22), C.tanDeep); s.cut(blob(s.r, 62, 40, 9, .08), C.brownPale); s.cut(blob(s.r, 30, 12, 8, .12, -14, -18), C.tan, 0); [[18, 6], [-30, 14], [34, -12]].forEach(([x, y]) => s.cut(ell(x, y, 3.5), C.brown, 0)); };
const sun = (s, r) => { for (let i = 0; i < 10; i++) s.at(0, 0, i*36, 1, () => s.at(0, -r-8, 0, 1, () => s.cut(point(r*.6, r*.22), C.honey))); s.cut(ell(0, 0, r), C.honey); };
const CLOUD = 'M-62 22C-86 22 -88 -8 -64 -14C-64 -42 -30 -52 -12 -32C-4 -58 44 -60 52 -28C80 -30 88 16 62 22Z';
const weather = {
  Sunny: s => sun(s, 32), Cloudy: s => s.cut(CLOUD, C.white),
  Rainy: s => { [-34, 0, 34].forEach((x, i) => s.at(x, 62 - i % 2 * 10, 0, 1, () => s.cut(point(24, 9), C.white))); s.cut(CLOUD, C.white); },
  Snowy: s => { [-34, 0, 34].forEach((x, i) => s.at(x, 50 - i % 2 * 10, 0, 1, () => s.ink('M0 -10L0 10M-9 -5L9 5M-9 5L9 -5'))); s.cut(CLOUD, C.white); },
};
const wind = s => s.ink('M-60 -22C-20 -32 20 -12 40 -26C56 -38 44 -58 30 -50M-66 4C0 -6 30 8 64 -2M-56 30C-14 22 20 42 44 30C58 24 54 6 42 10', C.brown, 3);
// Branches leave the trunk at different heights: [x, y, angle, length, bend, width]
const tree = s => {
  [[404, 650, -60, 290, -26, 22], [446, 620, 58, 280, 24, 22], [410, 540, -32, 230, -18, 17], [440, 505, 36, 220, 16, 17], [424, 430, -4, 150, 8, 12]]
    .forEach(([x, y, a, h, b, w], i) => s.at(x, y, a, 1, () => {
      [[.5, 40], [.74, -36]].forEach(([t, r]) => s.at(b * t * t, -h * t, r * (i % 2 ? 1 : -1), 1, () => s.cut(stemPath(h * .3, 0, 6, w * .45), C.white)));
      s.cut(stemPath(h, b, 0, w), C.white); }));
  s.cut('M364 966C386 902 396 762 402 600C404 520 412 470 418 420L432 420C438 470 446 520 448 600C454 762 464 902 486 966Z', C.white);
  s.ink('M370 962Q346 972 326 966M480 962Q508 974 530 966M424 930Q418 890 428 850');
};

const PAGES = [
  { slug: 'scavenger-hunt', title: 'Nature Scavenger Hunt', help: 'Take this page outside. Each time you find one, color in its circle.',
    draw(s) {
      const items = [['Bee', s => A.bee(s, 40), 0, 18], ['Leaf', s => P.oak(s, 128), 14, 62, 14], ['Rabbit', s => A.rabbit(s, .5), 0, 62],
        ['Flower', s => P.daisy(s, 50), 0, 0], ['Rock', rock, -6, 8], ['Butterfly', s => A.butterfly(s, 46), 0, 4, 8],
        ['Mushroom', s => P.mushroom(s, 48), 0, 46], ['Bird', s => A.bird(s, .6), -10, 24], ['Acorn', s => P.acorn(s, 38), 0, 4, 14]];
      return items.map(([word, fn, dx, dy, rot = 0], i) => {
        const cx = 181 + 244 * (i % 3), cy = 356 + 258 * Math.floor(i / 3);
        pencil(s, () => { s.cut(blob(s.r, 110, 118, 10, .045, cx, cy), C.white); s.cut(ell(cx - 60, cy - 72, 15), C.white); });
        s.at(cx + dx, cy - 24 + dy, rot, 1, fn);
        return T(cx - 110, cy + 58, 220, word, WORD);
      }).join(''); } },

  { slug: 'leaf-identification', title: 'Which Leaf Is It?', help: 'Find a leaf outside and hold it next to these. Which shape is most like yours?',
    draw(s) {
      const leaves = [['Oak', 'Wavy, bumpy edges', s => s.at(0, 218, -12, 1, () => P.oak(s, 176, C.sageMid, C.sageDeep))],
        ['Aspen', 'Round, with a pointy tip', s => s.at(0, 188, 10, 1, () => P.aspen(s, 128))],
        ['Willow', 'Long and thin', s => s.at(-6, 240, 16, 1, () => P.leaf(s, 206, 30, C.sage, C.sageDeep))],
        ['Fern', 'Like a feather', s => s.at(-10, 250, 0, 1, () => P.fern(s, 220, 22))]];
      let html = leaves.map(([name, hint, fn], i) => {
        const x0 = 60 + 372 * (i % 2), y0 = 228 + 272 * Math.floor(i / 2);
        s.at(x0 + 96, y0, 0, 1, fn);
        return T(x0 + 190, y0 + 74, 170, name, HEAD + ';font-size:38px') + T(x0 + 190, y0 + 124, 170, hint, BODY);
      }).join('');
      dashed(s, box(60, 806, 790, 1010));
      return html + T(92, 828, 660, 'Leaf rubbing', HEAD) + T(92, 870, 640, 'Lay your leaf under this page, right here. Rub over it with the side of a crayon.', BODY);
    } },

  { slug: 'flower-coloring', title: 'Color the Meadow', help: 'What colors are the flowers near you? Use those, or make up your own.',
    draw(s) { s.pencilWidth = 3.2;
      pencil(s, () => {
        s.cut(box(60, 214, 790, 1010), C.white);
        s.at(690, 318, 0, 1, () => sun(s, 40)); s.at(210, 300, 0, 1, () => s.cut(CLOUD, C.white));
        s.ink('M62 800C220 742 400 782 560 820C660 790 740 780 788 792'); s.ink('M62 904C260 866 520 916 788 886');
        s.at(128, 968, 0, 1, () => P.lupine(s, 340));
        flower(s, 262, 978, 300, () => P.daisy(s, 62), -12); flower(s, 640, 980, 262, () => P.coneflower(s, 60), -8);
        flower(s, 442, 990, 432, () => P.poppy(s, 74), 8); flower(s, 714, 996, 380, () => P.balsam(s, 58), -12);
        [[96, 1006, -20], [330, 1008, 22], [560, 1008, -16], [770, 1006, 24]].forEach(([x, y, l]) => s.at(x, y, 0, 1, () => P.blade(s, 90, l, 12)));
        s.at(330, 440, -10, 1, () => A.bee(s, 40)); s.at(570, 470, 12, 1, () => A.butterfly(s, 54)); s.at(502, 858, 24, 1, () => A.ladybug(s, 20));
      }); return ''; } },

  { slug: 'bug-discovery', title: 'Bug Discovery', help: 'Look under leaves, on flowers and along the path. Color a circle for each one you see.',
    draw(s) {
      const bugs = [['Ladybug', s => A.ladybug(s, 30), 12], ['Bee', s => A.bee(s, 32), 16], ['Butterfly', s => A.butterfly(s, 38), 0], ['Ant', s => ant(s, 26), -2]];
      let html = bugs.map(([name, fn, dy], i) => {
        const cy = 292 + 126 * i;
        pencil(s, () => { s.cut(blob(s.r, 56, 54, 9, .05, 128, cy), C.white); for (let k = 0; k < 5; k++) s.cut(ell(476 + 68 * k, cy, 22), C.white); });
        s.at(128, cy + dy, 0, 1, fn);
        return T(206, cy - 20, 240, name, HEAD);
      }).join('');
      pencil(s, () => s.cut(box(60, 790, 500, 1010), C.white)); line(s, 540, 780, 900);
      return html + T(84, 806, 400, 'Draw a bug you found', HEAD + ';font-size:28px') + T(540, 800, 250, 'How many legs did it have?', BODY)
        + T(540, 930, 250, 'Could it fly?', BODY) + T(540, 966, 250, 'yes &nbsp; &nbsp; no', WORD + ';text-align:left');
    } },

  { slug: 'nature-matching', title: 'Match the Shadows', help: 'Draw a line from each one to its shadow.',
    draw(s) {
      const things = [[s => A.bee(s, 40), 0, 20], [s => P.acorn(s, 38), 0, 4, 14], [s => P.mushroom(s, 48), 0, 44], [s => P.oak(s, 118), 10, 58, 20], [s => A.butterfly(s, 46), 0, 4]];
      [2, 4, 0, 1, 3].forEach((k, i) => { const cy = 292 + 150 * i, [fn, dx, dy, rot = 0] = things[i], [gn, gx, gy, grot = 0] = things[k];
        s.at(190 + dx, cy + dy, rot, 1, fn); pencil(s, () => s.at(650 + gx, cy + gy, grot, 1, gn), C.brown);
        pencil(s, () => { s.cut(ell(312, cy, 9), C.brown); s.cut(ell(528, cy, 9), C.brown); }, C.brown); });
      return ''; } },

  { slug: 'outdoor-observation', title: 'What I Noticed Outside', help: 'Circle what you noticed. Then draw one thing you saw.',
    draw(s) {
      line(s, 128, 400, 248); line(s, 520, 790, 248);
      let html = T(60, 216, 70, 'Date', BODY) + T(440, 216, 80, 'Where', BODY) + T(60, 300, 400, 'The sky was', HEAD) + T(60, 534, 400, 'I heard', HEAD) + T(60, 762, 400, 'I saw', HEAD);
      pencil(s, () => Object.values(weather).forEach((fn, i) => s.at(150 + 182 * i, 404, 0, 1, fn)));
      html += Object.keys(weather).map((w, i) => T(150 + 182 * i - 90, 466, 180, w, WORD)).join('');
      const heard = [['Birds', s => A.bird(s, .56), 20], ['Buzzing', s => A.bee(s, 36), 14], ['Wind', wind, 0], ['Crunchy leaves', s => s.at(0, 50, 24, 1, () => P.oak(s, 104)), 0]];
      pencil(s, () => heard.forEach(([, fn, dy], i) => s.at(150 + 182 * i, 636 + dy, 0, 1, fn)));
      html += heard.map(([w], i) => T(150 + 182 * i - 100, 696, 200, w, WORD + ';white-space:nowrap')).join('');
      pencil(s, () => s.cut(box(60, 806, 790, 1010), C.white));
      return html; } },

  { slug: 'nature-counting', title: 'Count with Me', help: 'Color each one as you count it. Then circle the number.',
    draw(s) {
      const rows = [[3, 112, (s, g) => s.at(0, g - 40, 12, 1, () => P.acorn(s, 30))], [1, 0, (s, g) => s.at(10, g - 19, 0, 1, () => A.snail(s, 34))],
        [5, 80, (s, g) => s.at(0, g - 20, 0, 1, () => A.ladybug(s, 23))], [2, 150, (s, g) => s.at(0, g, 0, 1, () => P.mushroom(s, 44))],
        [4, 96, (s, g) => s.at(0, g, 0, 1, () => P.leaf(s, 92, 26))]];
      return rows.map(([n, gap, fn], i) => { const g = 340 + 150 * i;
        pencil(s, () => { for (let k = 0; k < n; k++) s.at(130 + gap * k, 0, 0, 1, () => fn(s, g)); s.ink(`M60 ${g + 4}Q260 ${g - 4} 470 ${g + 4}`); });
        return [1, 2, 3, 4, 5].map(k => T(500 + 58 * k - 24, g - 70, 48, k, `font:400 44px Caprasimo;color:${C.brown};text-align:center`)).join('');
      }).join(''); } },

  { slug: 'nature-collage', title: 'Make a Nature Collage', help: 'Collect leaves, petals, seeds and grass. Glue them onto the tree, or make something all your own.',
    draw(s) {
      dashed(s, blob(s.r, 350, 196, 12, .06, 425, 432));
      pencil(s, () => { tree(s); s.ink('M62 966C260 950 560 976 788 960'); [[120, -16], [690, 20], [250, 14]].forEach(([x, l]) => s.at(x, 964, 0, 1, () => P.blade(s, 70, l, 10))); });
      return ''; } },

  { slug: 'explorer-certificate',
    draw(s) {
      s.at(425, 180, 0, 1, () => { s.at(-24, 44, 196, 1, () => s.cut(point(84, 28), C.roseDeep)); s.at(24, 44, 164, 1, () => s.cut(point(84, 28), C.roseMid));
        let d = ''; for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI, r = 84 + (i % 2 ? 0 : 8); d += `${i ? 'L' : 'M'}${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }
        s.cut(d + 'Z', C.rose, 2); s.cut(ell(0, 0, 62), C.cream); s.at(0, 2, 8, 1, () => A.butterfly(s, 34)); });
      s.cut('M0 836C180 788 380 816 520 846C680 796 800 806 850 820L850 1012L0 1012Z', C.sagePale, 2);
      s.cut('M0 904C200 866 420 934 600 894C720 870 800 884 850 874L850 1012L0 1012Z', C.sage, 2);
      flower(s, 70, 1000, 210, () => P.balsam(s, 42), -8); flower(s, 786, 1000, 236, () => P.poppy(s, 46), 8);
      flower(s, 196, 1000, 150, () => P.daisy(s, 36), 8); flower(s, 664, 1000, 160, () => P.coneflower(s, 38), -6);
      s.at(300, 1000, 0, 1, () => P.lupine(s, 140)); s.at(440, 990, 0, .5, () => A.rabbit(s)); s.at(560, 996, 0, 1, () => P.mushroom(s, 30));
      s.cut('M0 964C200 940 420 978 600 954C740 940 800 954 850 948L850 1012L0 1012Z', C.moss, 2);
      line(s, 170, 680, 530); line(s, 140, 390, 720); line(s, 460, 710, 720);
      const mid = `text-align:center;${BODY};font-size:26px;text-wrap:balance`;
      return T(0, 326, W, 'Little Explorer', `font:400 78px/1 Caprasimo;color:${C.moss};text-align:center`) + T(0, 420, W, 'This certificate says that', mid)
        + T(125, 548, 600, 'went outside, looked closely and found wonderful things.', mid) + T(140, 730, 250, 'Date', mid + ';font-size:20px') + T(460, 730, 250, 'Signed by a grown-up', mid + ';font-size:20px');
    } },
];
const page = (n, { title, help }, s, html) => `<div style="position:relative;width:${W}px;height:${H}px;background:${C.white};overflow:hidden;color:${C.brownDeep}">${svg(W, H, s)}`
  + (title ? T(60, 50, 730, title, `font:400 60px/1.05 Caprasimo;color:${C.moss}`) + T(62, 128, 726, help, BODY) : '') + html
  + `<div style="position:absolute;left:60px;right:60px;top:1044px;display:flex;align-items:center;gap:18px;font:400 16px Andika;color:${C.brown}"><span style="font:400 19px Caprasimo;color:${C.moss}">Wildflower &amp; Wonder</span><span style="flex:1">My Little Nature Explorer Pack · page ${n} of 9</span><span style="border:2px solid ${C.brown};border-radius:13px 17px 12px 18px;padding:1px 14px 3px;font-weight:700">Mockup</span></div></div>`;
for (const [i, p] of PAGES.entries()) { const name = `page-${i + 1}-${p.slug}`; if (!want(name)) continue;
  const s = new Sheet({ seed: 40 + i, shadow: 1 }), html = p.draw(s);
  await save(path.join(root, `products/my-little-nature-explorer-pack/${name}.webp`), W, H, page(i + 1, p, s, html)); }
await browser.close();
