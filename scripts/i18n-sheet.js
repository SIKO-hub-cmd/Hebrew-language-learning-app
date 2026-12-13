#!/usr/bin/env node
/* Machine-translated course languages, made with Google Translate through a Google Sheet.
 *
 *   node scripts/i18n-sheet.js sheet it nl pl > sheet.csv    a CSV whose cells are =GOOGLETRANSLATE() formulas
 *   (upload it to Google Drive as a Google Sheet, then export it as CSV again)
 *   node scripts/i18n-sheet.js import filled.csv             writes src/lang/<code>.js for every language column
 *
 * The English is the source. Hebrew quoted in English is sent as {1}, {2}… and interface variables as {name}…;
 * both are swapped for [[0]], [[1]]… while Google translates, then put back. Strings that come back broken fall back
 * to English (the import says which). Letter and vowel sounds are sent in a neutral form (b [b], “a” [a]) because
 * the English examples (“b as in bed”) mean nothing once translated.
 */
const fs = require('fs');
const path = require('path');
const E = require('../src/engine.js');
const I = require('../src/i18n.js');

const NAMES = {
  it: 'Italiano', nl: 'Nederlands', pl: 'Polski', uk: 'Українська', tr: 'Türkçe', ar: 'العربية', fa: 'فارسی', hi: 'हिन्दी',
  'zh-CN': '中文（简体）', ja: '日本語', ko: '한국어', id: 'Bahasa Indonesia', vi: 'Tiếng Việt', th: 'ไทย', el: 'Ελληνικά',
  ro: 'Română', hu: 'Magyar', cs: 'Čeština', sv: 'Svenska', am: 'አማርኛ', tl: 'Filipino', da: 'Dansk', no: 'Norsk', fi: 'Suomi'
};
const fileCode = (g) => (g === 'zh-CN' ? 'zh' : g);

// Fixes made by hand after reviewing Google's output: short labels lose their sense out of context
// (“Letters” came back as mail, “Profile” as an outline, “Report” as a noun). Applied on every import.
const OVERRIDES = {"am": {"nav.learn": "ተማር", "nav.letters": "ፊደላት", "nav.practice": "ልምምድ", "nav.partners": "አጋሮች", "nav.profile": "መገለጫ", "partners.report": "ሪፖርት አድርግ"}, "ar": {"nav.learn": "تعلّم", "nav.letters": "الحروف", "nav.practice": "تدرّب", "nav.partners": "شركاء", "nav.profile": "الملف الشخصي", "partners.report": "إبلاغ"}, "cs": {"nav.learn": "Učit se", "nav.letters": "Písmena", "nav.practice": "Procvičování", "nav.partners": "Partneři", "nav.profile": "Profil", "partners.report": "Nahlásit"}, "da": {"nav.learn": "Lær", "nav.letters": "Bogstaver", "nav.practice": "Øv", "nav.partners": "Partnere", "nav.profile": "Profil", "partners.report": "Anmeld"}, "el": {"nav.learn": "Μάθηση", "nav.letters": "Γράμματα", "nav.practice": "Εξάσκηση", "nav.partners": "Συνομιλητές", "nav.profile": "Προφίλ", "partners.report": "Αναφορά"}, "fa": {"nav.learn": "یادگیری", "nav.letters": "حروف", "nav.practice": "تمرین", "nav.partners": "هم‌صحبت‌ها", "nav.profile": "نمایه", "partners.report": "گزارش تخلف"}, "fi": {"nav.learn": "Opi", "nav.letters": "Kirjaimet", "nav.practice": "Harjoittele", "nav.partners": "Kumppanit", "nav.profile": "Profiili", "partners.report": "Ilmoita"}, "hi": {"nav.learn": "सीखें", "nav.letters": "अक्षर", "nav.practice": "अभ्यास", "nav.partners": "साथी", "nav.profile": "प्रोफ़ाइल", "partners.report": "रिपोर्ट करें"}, "hu": {"nav.learn": "Tanulás", "nav.letters": "Betűk", "nav.practice": "Gyakorlás", "nav.partners": "Partnerek", "nav.profile": "Profil", "partners.report": "Bejelentés"}, "id": {"nav.learn": "Belajar", "nav.letters": "Huruf", "nav.practice": "Latihan", "nav.partners": "Mitra", "nav.profile": "Profil", "partners.report": "Laporkan"}, "it": {"nav.learn": "Impara", "nav.letters": "Lettere", "nav.practice": "Esercizi", "nav.partners": "Partner", "nav.profile": "Profilo", "partners.report": "Segnala"}, "ja": {"nav.learn": "学習", "nav.letters": "文字", "nav.practice": "練習", "nav.partners": "パートナー", "nav.profile": "プロフィール", "partners.report": "通報"}, "ko": {"nav.learn": "학습", "nav.letters": "글자", "nav.practice": "연습", "nav.partners": "파트너", "nav.profile": "프로필", "partners.report": "신고"}, "nl": {"nav.learn": "Leren", "nav.letters": "Letters", "nav.practice": "Oefenen", "nav.partners": "Partners", "nav.profile": "Profiel", "partners.report": "Melden"}, "no": {"nav.learn": "Lær", "nav.letters": "Bokstaver", "nav.practice": "Øv", "nav.partners": "Partnere", "nav.profile": "Profil", "partners.report": "Rapporter"}, "pl": {"nav.learn": "Nauka", "nav.letters": "Litery", "nav.practice": "Ćwiczenia", "nav.partners": "Partnerzy", "nav.profile": "Profil", "partners.report": "Zgłoś"}, "ro": {"nav.learn": "Învață", "nav.letters": "Litere", "nav.practice": "Exersează", "nav.partners": "Parteneri", "nav.profile": "Profil", "partners.report": "Raportează"}, "sv": {"nav.learn": "Lär dig", "nav.letters": "Bokstäver", "nav.practice": "Öva", "nav.partners": "Partner", "nav.profile": "Profil", "partners.report": "Anmäl"}, "th": {"nav.learn": "เรียน", "nav.letters": "ตัวอักษร", "nav.practice": "ฝึกฝน", "nav.partners": "คู่สนทนา", "nav.profile": "โปรไฟล์", "partners.report": "รายงาน"}, "tl": {"nav.learn": "Matuto", "nav.letters": "Mga Titik", "nav.practice": "Magsanay", "nav.partners": "Mga Kapartner", "nav.profile": "Profile", "partners.report": "I-report"}, "tr": {"nav.learn": "Öğren", "nav.letters": "Harfler", "nav.practice": "Alıştırma", "nav.partners": "Partnerler", "nav.profile": "Profil", "partners.report": "Şikayet et"}, "uk": {"nav.learn": "Навчання", "nav.letters": "Літери", "nav.practice": "Практика", "nav.partners": "Партнери", "nav.profile": "Профіль", "partners.report": "Поскаржитися"}, "vi": {"nav.learn": "Học", "nav.letters": "Chữ cái", "nav.practice": "Luyện tập", "nav.partners": "Bạn luyện nói", "nav.profile": "Hồ sơ", "partners.report": "Báo cáo"}, "zh-CN": {"nav.learn": "学习", "nav.letters": "字母", "nav.practice": "练习", "nav.partners": "语伴", "nav.profile": "个人资料", "partners.report": "举报"}};

// Neutral sound descriptions for the alphabet units (same order and {n} as the English).
const SOUNDS = {
  l1: ['silent — it only carries a vowel', 'b [b] (with a dot: {1}) · v [v] (without)', 'g [ɡ]', 'd [d]', 'h [h]', 'v [v]', 'z [z]',
    'kh [χ] — a rasping sound from the throat', 't [t]', 'y [j]'],
  l2: ['k [k] (with a dot: {1}) · kh [χ] (without)', 'l [l]', 'm [m]', 'n [n]', 's [s]', 'silent in most speech (a throaty stop in older Hebrew)',
    'p [p] (with a dot: {1}) · f [f] (without)', 'ts [ts]', 'k [k]', 'r [ʁ] — a soft, throaty r'],
  l3: ['sh [ʃ]', 's [s]', 't [t]', 'kh [χ] — only at the end of a word', 'm [m] — only at the end of a word', 'n [n] — only at the end of a word',
    'f [f] — only at the end of a word', 'ts [ts] — only at the end of a word'],
  l4: ['patakh — “a” [a]', 'tsere — “e” [e]', 'khirik — “i” [i]', 'kholam — “o” [o]', 'shuruk — “u” [u]', 'kamats — “a” [a]',
    'segol — “e” [e]', 'khirik + yod — “i” [i]', 'kholam male — “o” [o]', 'kubuts — “u” [u]']
};

// Every English string to translate, as [key, text] with Hebrew already turned into {1}, {2}…
function sources() {
  E.setLanguage(null);
  const HE = /[א-ת֑-ׇװ-״]+(?: [א-ת֑-ׇװ-״]+)*/g;
  const ph = (s) => { let k = 0; return s.replace(HE, () => '{' + ++k + '}'); };
  const out = [];
  for (const [k, v] of Object.entries(I.EN)) out.push(['ui:' + k, v]);
  E.LEVELS.forEach((l, i) => out.push(['lv:' + i, l.name]));
  E.GOALS.forEach((g) => { out.push(['goal:' + g.id + ':0', g.title]); out.push(['goal:' + g.id + ':1', g.blurb]); });
  E.PACES.forEach((p) => out.push(['pace:' + p.id, p.name]));
  for (const u of E.UNITS) {
    out.push(['unit:' + u.id + ':t', u.title]); out.push(['unit:' + u.id + ':b', u.blurb]);
    u.items.forEach((it, i) => {
      out.push(['item:' + u.id + ':' + i + ':g', SOUNDS[u.id] ? SOUNDS[u.id][i] : ph(it.en)]);
      if (it.note) out.push(['item:' + u.id + ':' + i + ':n', ph(it.note)]);
    });
  }
  return out;
}
// {name} / {1} → [[0]] while Google translates; remembered per string to put back.
const protect = (s) => { const toks = []; return { text: s.replace(/\{\w+\}/g, (m) => '[[' + (toks.push(m) - 1) + ']]'), toks }; };
const restore = (s, toks) => {
  let ok = true, used = new Set();
  const out = s.replace(/\[\s*\[\s*(\d+)\s*\]\s*\]/g, (m, k) => { if (toks[k] == null) { ok = false; return m; } used.add(+k); return toks[k]; });
  if (used.size !== toks.length || /\[\[|\]\]/.test(out)) ok = false;
  return ok ? out : null;
};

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

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'sheet') {
  const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const rows = [['key', 'en', ...args].join(',')];
  sources().forEach(([key, text], k) => {
    const r = k + 2;
    rows.push([key, q(protect(text).text), ...args.map((c) => q(`=GOOGLETRANSLATE(B${r},"en","${c}")`))].join(','));
  });
  process.stdout.write(rows.join('\n') + '\n');
} else if (cmd === 'import') {
  const rows = parseCSV(fs.readFileSync(args[0], 'utf8'));
  const head = rows.shift();
  const src = new Map(sources());
  for (const g of head.slice(2)) {
    const col = head.indexOf(g), code = fileCode(g);
    const got = {}, broken = [];
    for (const r of rows) {
      if (!src.has(r[0])) continue;
      const { toks } = protect(src.get(r[0]));
      const v = String(r[col] || '').trim();
      const back = v && !/^#|^Loading/i.test(v) ? restore(v, toks) : null;
      // '|' separates fields in unit items, but splits the praise list in the interface: keep it only there.
      const pipes = (src.get(r[0]).match(/\|/g) || []).length;
      if (back != null && r[0].startsWith('ui:') && pipes && (back.match(/\|/g) || []).length !== pipes) broken.push(r[0]);
      else if (back == null) broken.push(r[0]);
      else got[r[0]] = r[0].startsWith('ui:') ? back : back.replace(/\|/g, '/');
    }
    // English stands in for anything Google broke (an interface string or a note keeps working that way).
    const pick = (key) => got[key] != null ? got[key] : src.get(key);
    const pack = { name: NAMES[g] || g, machine: true, ...(['ar', 'fa'].includes(g) ? { rtl: true } : {}), ui: {}, levels: [], goals: {}, paces: {}, units: {} };
    for (const k of Object.keys(I.EN)) pack.ui[k] = pick('ui:' + k);
    Object.assign(pack.ui, OVERRIDES[g] || {});
    E.LEVELS.forEach((l, i) => pack.levels.push(pick('lv:' + i)));
    E.GOALS.forEach((gl) => { pack.goals[gl.id] = [pick('goal:' + gl.id + ':0'), pick('goal:' + gl.id + ':1')]; });
    E.PACES.forEach((p) => { pack.paces[p.id] = pick('pace:' + p.id); });
    for (const u of E.UNITS) {
      const seen = new Set();
      const list = u.items.map((it, i) => {
        let gl = pick('item:' + u.id + ':' + i + ':g');
        // Two meanings that came back identical would make a question ambiguous: add the English to tell them apart.
        if (u.kind === 'words' && seen.has(gl.toLowerCase())) gl += ' (' + it.en + ')';
        seen.add(gl.toLowerCase());
        return it.note ? gl + '|' + pick('item:' + u.id + ':' + i + ':n') : gl;
      });
      pack.units[u.id] = [pick('unit:' + u.id + ':t'), pick('unit:' + u.id + ':b'), list];
    }
    const body = `/* ${pack.name}: machine-translated from English with Google Translate (via a Google Sheet), not reviewed by a person.
 * Regenerate with scripts/i18n-sheet.js; fix individual strings here. {1}, {2}… stand for Hebrew (see src/i18n.js). */
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('../i18n.js') : root.HEB_I18N;
  I.add(${JSON.stringify(code)}, ${JSON.stringify(pack, null, 1)});
})(typeof window !== 'undefined' ? window : globalThis);
`;
    fs.writeFileSync(path.join(__dirname, '..', 'src', 'lang', code + '.js'), body);
    console.log(code, 'written;', broken.length ? broken.length + ' strings fell back to English: ' + broken.slice(0, 8).join(', ') + (broken.length > 8 ? '…' : '') : 'nothing fell back');
  }
} else {
  console.log('usage: i18n-sheet.js sheet <google codes…> | import <filled.csv>');
}
