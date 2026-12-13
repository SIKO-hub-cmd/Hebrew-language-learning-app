#!/usr/bin/env node
/* Bundles the app into ONE file: dist/ivrit.html — double-click it, email it, or host it anywhere. */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

let html = read('index.html');
const css = read('src/style.css');
const favicon = 'data:image/svg+xml;base64,' + Buffer.from(read('favicon.svg')).toString('base64');

html = html.replace('<link rel="icon" href="favicon.svg" type="image/svg+xml">', `<link rel="icon" href="${favicon}">`);
html = html.replace('<link rel="stylesheet" href="src/style.css">', () => `<style>\n${css}\n</style>`);
html = html.replace(/<script src="(src\/[^"]+)"><\/script>/g, (_, p) => `<script>\n${read(p).replace(/<\/script/gi, '<\\/script')}\n</script>`);

if (/src="src\//.test(html) || /href="src\//.test(html)) throw new Error('A local file was not inlined');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'ivrit.html'), html);
fs.writeFileSync(path.join(root, 'TERMS.md'), require('../src/terms.js').markdown()); // the same Terms as in the app
console.log('dist/ivrit.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');
