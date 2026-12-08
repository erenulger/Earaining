// css/ ve js/ dosyalarını tek bir dist/index.html içine gömer (Claude artifact'i ya da tek dosya paylaşım için)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
let html = read('index.html');

html = html.replace(
  /<link rel="stylesheet" href="(css\/[^"]+)"\s*\/?>/g,
  (_, p) => `<style>\n${read(p)}</style>`,
);

const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)].map((m) => m[1]);
const code = scripts.map(read).join('\n').replaceAll("'use strict';\n", '');
html = html.replace(/\s*<script src="js\/[^"]+"><\/script>/g, '');
html = html.replace('</body>', () => `<script>\n{\n${code}\n}\n</script>\n</body>`);

mkdirSync(new URL('dist/', root), { recursive: true });
writeFileSync(new URL('dist/index.html', root), html);
console.log(`dist/index.html: ${scripts.length} betik, ${(html.length / 1024).toFixed(0)} KB`);
