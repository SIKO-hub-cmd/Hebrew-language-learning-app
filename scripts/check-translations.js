#!/usr/bin/env node
/* Cross-checks the course against Google Translate (Cloud Translation API v2).
 *
 * For every word and sentence, Google translates the Hebrew into each course language; the script compares that
 * with the course's own meaning and lists the ones that share no content word. A flagged item is not necessarily
 * wrong (Google misses gender notes, idioms and context, and unpointed Hebrew is ambiguous): each needs a human look.
 *
 *   GOOGLE_TRANSLATE_KEY=… node scripts/check-translations.js   # or let a proxy add the X-Goog-Api-Key header
 * or, with no API key, from a Google Sheet that did the translating with =GOOGLETRANSLATE() (columns: id, he, then one
 * per language code), exported as CSV:
 *   node scripts/check-translations.js --csv sheet.csv        (node scripts/check-translations.js --sheet writes the sheet to fill)
 * Writes reports/translation-check.json and reports/translation-check.md.
 */
const fs = require('fs');
const path = require('path');
const E = require('../src/engine.js');
const I = require('../src/i18n.js');
const LANGS = ['en', ...fs.readdirSync(path.join(__dirname, '..', 'src', 'lang')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3))];
LANGS.slice(1).forEach((c) => require('../src/lang/' + c + '.js'));

const ENDPOINT = 'https://translation.googleapis.com/language/translate/v2';
const KEY = process.env.GOOGLE_TRANSLATE_KEY || '';

async function translate(texts, target) {
  const out = [];
  for (let i = 0; i < texts.length; i += 100) {
    const body = { q: texts.slice(i, i + 100), source: 'he', target, format: 'text' };
    const headers = { 'Content-Type': 'application/json' };
    if (KEY) headers['X-Goog-Api-Key'] = KEY;
    const res = await fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify(body) });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`Google Translate ${res.status}: ${JSON.stringify(json.error || json).slice(0, 300)}`);
    out.push(...json.data.translations.map((t) => t.translatedText));
  }
  return out;
}

// Compare loosely: lower case, no accents or punctuation, no "(a man speaking)"-style notes, short words ignored.
const STOP = new Set(('the a an to of in on at is it i you he she we they be my your his her our and or not for with by from this that ' +
  'el la los las un una de del y o en es que se lo le mi tu su no por con para al ' +
  'le la les un une de des du et ou en est que se ne pas je tu il elle nous vous mon ton son au aux ' +
  'и в на с не я ты он она мы это что как по к у о из за ' +
  'o a os as um uma de do da e ou em no na que se eu voce ele ela nos meu seu ao ' +
  'der die das ein eine und oder in im ist zu den dem des ich du er sie wir mein dein nicht mit von').split(' '));
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ё/g, 'е')
  .replace(/\([^)]*\)/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const stems = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.slice(0, 5)));
function agrees(ours, google) {
  const g = stems(google);
  if (!g.size) return true;
  return ours.split(';').some((alt) => { const a = stems(alt); return !a.size || [...a].some((w) => g.has(w)); });
}

function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1] || ''; };

(async () => {
  const items = E.ALL_ITEMS.filter((it) => it.kind === 'words');
  if (process.argv.includes('--sheet')) {
    const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    const rows = [['id', 'he', ...LANGS].join(',')];
    items.forEach((it, k) => rows.push([it.id, q(it.he), ...LANGS.map((c) => q(`=GOOGLETRANSLATE(B${k + 2},"iw","${c}")`))].join(',')));
    process.stdout.write(rows.join('\n') + '\n');
    return;
  }
  let fromSheet = null;
  if (arg('--csv')) {
    const rows = parseCSV(fs.readFileSync(arg('--csv'), 'utf8'));
    const head = rows.shift();
    fromSheet = {};
    for (const code of LANGS) { const col = head.indexOf(code); fromSheet[code] = Object.fromEntries(rows.map((r) => [r[0], r[col]])); }
  }
  const hebrew = items.map((it) => E.stripNikud(it.speak || it.he));
  const report = { checked: items.length, languages: LANGS, flagged: [] };
  for (const code of LANGS) {
    E.setLanguage(code === 'en' ? null : I.PACKS[code]);
    const google = fromSheet ? items.map((it) => fromSheet[code][it.id] || '') : await translate(hebrew, code);
    items.forEach((it, k) => {
      if (!agrees(it.en, google[k])) report.flagged.push({ lang: code, id: it.id, he: E.stripNikud(it.he), ours: it.en, google: google[k] });
    });
    console.log(code, 'flagged', report.flagged.filter((f) => f.lang === code).length, 'of', items.length);
  }
  E.setLanguage(null);
  const dir = path.join(__dirname, '..', 'reports');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'translation-check.json'), JSON.stringify(report, null, 1));
  const md = ['# Google Translate cross-check', '', `${items.length} words and sentences × ${LANGS.length} languages. Listed: items where the course and Google share no content word.`, ''];
  for (const code of LANGS) {
    const rows = report.flagged.filter((f) => f.lang === code);
    md.push(`## ${code} (${rows.length})`, '', '| item | Hebrew | course | Google |', '|---|---|---|---|');
    rows.forEach((f) => md.push(`| ${f.id} | ${f.he} | ${f.ours.replace(/\|/g, '/')} | ${f.google.replace(/\|/g, '/')} |`));
    md.push('');
  }
  fs.writeFileSync(path.join(dir, 'translation-check.md'), md.join('\n'));
  console.log('wrote reports/translation-check.md');
})().catch((e) => { console.error(e.message); process.exit(1); });
