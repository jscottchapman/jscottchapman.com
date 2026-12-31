// Run npm run build, then node brand-assets/og.mjs [--force] [--only skills-research-prompt].
// Use the final HTML as the source of truth for titles, descriptions and image URLs.
// Keep earlier card URLs for people who shared those links before the redesign.
import { chromium } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicDir = join(root, 'public');
const output = join(root, 'dist/client');
const dataUrl = (path, mime) =>
  `data:${mime};base64,${readFileSync(join(publicDir, path)).toString('base64')}`;
const pages = readdirSync(output, { recursive: true }).filter((p) => p.endsWith('index.html'));
if (!pages.length) throw new Error('Run npm run build before rendering cards.');

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const template = `<!doctype html><html lang="en"><meta charset="utf-8">
<style>
@font-face { font-family: Archivo; src: url("${dataUrl('fonts/Archivo-SemiBold.woff', 'font/woff')}"); }
@font-face { font-family: Body; src: url("${dataUrl('fonts/SourceSansPro-Regular.ttf', 'font/ttf')}"); }
* { margin:0; box-sizing:border-box }
body { width:1200px; height:630px; overflow:hidden; color:#131c31; font:30px/1.28 Body; padding:62px 72px; }
header { display:flex; align-items:center; gap:18px; font:32px Archivo; letter-spacing:-.035em }
header img { width:76px; height:76px; object-fit:cover; object-position:50% 0; border-radius:50% }
header span { margin-left:auto; color:#1749dd; font:28px Body; letter-spacing:0 }
main { height:438px; width:610px; display:flex; flex-direction:column; justify-content:center }
h1 { font:82px/.99 Archivo; letter-spacing:-.04em; text-wrap:balance; overflow-wrap:anywhere }
p { margin-top:28px; max-width:34ch; color:#4c5a76; text-wrap:pretty }
aside { position:absolute; bottom:0; right:0; width:500px; height:430px; overflow:hidden; }
aside img { width:100%; height:100%; object-fit:cover; object-position:40% 50% }
</style>
<header><img src="${dataUrl(
  'images/portrait-work-shirt.webp',
  'image/webp'
)}">J Scott Chapman <span>jscottchapman.com</span></header>
<main><h1></h1><p></p></main>
<aside><img src="${dataUrl('images/mountain.webp', 'image/webp')}"></aside></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(template);
  let matched = false;
  for (const file of pages) {
    const card = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const image = doc.querySelector('meta[property="og:image"]')?.content;
      if (!image) return null;
      const title = doc.title.split(' · ')[0];
      return {
        out: new URL(image).pathname.slice(1),
        headline: title === 'J Scott Chapman' ? 'AI product consultant' : title,
        deck: doc.querySelector('meta[name=description]').content,
      };
    }, readFileSync(join(output, file), 'utf8'));
    if (!card || !/^og-[a-z0-9-]+-alpine\.png$/.test(card.out))
      throw new Error('Invalid OG image on ' + file);
    const id = card.out.slice(3, -11);
    if (only && only !== card.out && only !== id) continue;
    matched = true;
    const dest = join(publicDir, card.out);
    if (existsSync(dest) && !args.includes('--force')) continue;
    await page.evaluate(async ({ headline, deck }) => {
      const title = document.querySelector('h1');
      const main = document.querySelector('main');
      title.textContent = headline;
      title.style.fontSize = '82px';
      document.querySelector('p').textContent = deck;
      await document.fonts.ready;
      for (let size = 82; size >= 36; size -= 2) {
        title.style.fontSize = size + 'px';
        if (main.scrollHeight <= main.clientHeight && title.offsetHeight <= size * 3.05) return;
      }
      throw new Error('Card text too long: ' + headline);
    }, card);
    await page.screenshot({ path: dest });
    console.log(card.out);
  }
  if (!matched) throw new Error('No matching pages');
} finally {
  await browser.close();
}
