const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const I = require('../src/i18n.js');
const E = require('../src/engine.js');

const dir = path.join(__dirname, '..', 'src', 'lang');
const codes = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
codes.forEach((c) => require(path.join(dir, c + '.js')));
E.setLanguage(null);
const ORIG = E.UNITS.map((u) => ({ id: u.id, items: u.items.map((it) => ({ en: it.en, note: it.note })) }));
const vars = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
const HEB = /[א-ת]/;

test('every language file is loaded and listed', () => {
  assert.ok(codes.length >= 5);
  for (const c of codes) assert.ok(I.LANGS.some((l) => l.code === c), c);
  assert.equal(I.LANGS[0].code, 'en');
});

for (const code of codes) {
  test(`${code}: interface strings are complete and keep their placeholders`, () => {
    const ui = I.PACKS[code].ui;
    for (const [k, en] of Object.entries(I.EN)) {
      assert.ok(typeof ui[k] === 'string' && ui[k].trim(), `${code} is missing ${k}`);
      assert.equal(vars(ui[k]), vars(en), `${code} ${k} placeholders`);
    }
    for (const k of Object.keys(ui)) assert.ok(k in I.EN, `${code} has unknown key ${k}`);
    assert.equal(ui['player.praise'].split('|').length >= 2, true);
  });

  test(`${code}: every unit, item and note is translated`, () => {
    const P = I.PACKS[code];
    assert.equal(P.levels.length, E.LEVELS.length);
    for (const g of E.GOALS) assert.equal(P.goals[g.id].length, 2, code + ' goal ' + g.id);
    for (const p of E.PACES) assert.ok(P.paces[p.id], code + ' pace ' + p.id);
    for (const u of ORIG) {
      const t = P.units[u.id];
      assert.ok(t, `${code} is missing unit ${u.id}`);
      assert.ok(t[0] && t[1], `${code} ${u.id} title/blurb`);
      assert.equal(t[2].length, u.items.length, `${code} ${u.id} item count`);
      t[2].forEach((s, i) => {
        const where = `${code} ${u.id}:${i}`;
        const [gloss, ...rest] = s.split('|');
        const note = rest.join('|');
        assert.ok(gloss.trim(), where + ' meaning');
        assert.equal(rest.length > 0, !!u.items[i].note, where + ' has a note exactly when English does');
        // Hebrew is referenced as {1}, {2}… never retyped, and every quoted piece is used.
        for (const [mine, en] of [[gloss, u.items[i].en], [note, u.items[i].note]]) {
          assert.ok(!HEB.test(mine), where + ' retypes Hebrew instead of using {n}: ' + mine);
          const n = E.heRuns(en).length;
          const used = new Set([...mine.matchAll(/\{(\d+)\}/g)].map((m) => +m[1]));
          for (let k = 1; k <= n; k++) assert.ok(used.has(k), `${where} should use {${k}}: ${mine}`);
          for (const k of used) assert.ok(k >= 1 && k <= n, `${where} uses {${k}} but there are only ${n}`);
        }
      });
    }
  });

  test(`${code}: switching language changes the course text and switching back restores English`, () => {
    E.setLanguage(I.PACKS[code]);
    const shalom = E.ITEM_BY_ID['a1:0'];
    assert.notEqual(shalom.en, ORIG.find((u) => u.id === 'a1').items[0].en);
    assert.ok(E.ITEM_BY_ID['l1:1'].note.includes('בַּיִת'), 'Hebrew filled back in');
    assert.ok(!/\{\d\}/.test(E.ALL_ITEMS.map((it) => it.en + it.note).join('')), 'no placeholder left');
    // Two items in a unit with the same meaning would make matching and multiple choice ambiguous.
    for (const u of E.UNITS) {
      if (u.kind !== 'words') continue;
      const seen = new Set();
      for (const it of u.items) { const k = it.en.toLowerCase(); assert.ok(!seen.has(k), `${code} ${u.id} repeats “${it.en}”`); seen.add(k); }
    }
    // Exercises build fine with translated labels (distractors must differ).
    const ex = E.lessonExercises(E.unitById('a1'), 0, { rand: E.rng(3), canListen: true });
    assert.ok(ex.length > 5);
    E.setLanguage(null);
    assert.equal(E.ITEM_BY_ID['a1:0'].en, ORIG.find((u) => u.id === 'a1').items[0].en);
  });
}

test('translator falls back to English and fills variables', () => {
  const t = I.translator('es');
  assert.equal(t('learn.lesson', { n: 2 }), 'Lección 2');
  const en = I.translator('xx');
  assert.equal(en.code, 'en');
  assert.equal(en('top.today', { a: 3, b: 20 }), '3/20 XP today');
  assert.equal(I.detect(['ru-RU', 'en']), codes.includes('ru') ? 'ru' : 'en');
  assert.equal(I.detect(['ja']), codes.includes('ja') ? 'ja' : 'en');
  assert.equal(I.detect(['sw-KE']), 'en');
  assert.equal(I.detect(['nb-NO']), codes.includes('no') ? 'no' : 'en');
  assert.equal(I.detect(['zh-CN']), codes.includes('zh') ? 'zh' : 'en');
});
