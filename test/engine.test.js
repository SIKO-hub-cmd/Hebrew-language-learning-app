const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/engine.js');

const seed = (n = 7) => E.rng(n);

test('course data is well formed', () => {
  assert.ok(E.UNITS.length >= 30, 'at least 30 units');
  const ids = new Set();
  for (const u of E.UNITS) {
    assert.ok(!ids.has(u.id), 'unique unit id ' + u.id); ids.add(u.id);
    assert.ok(u.items.length >= 8 && u.items.length <= 10, u.id + ' has 8–10 items');
    assert.ok(['letters', 'syllables', 'words'].includes(u.kind));
    const he = new Set(), labels = new Set();
    for (const it of u.items) {
      assert.ok(it.he && it.tr && it.en, `${it.id} has hebrew, transliteration and english`);
      assert.ok(E.hasHebrew(it.he), `${it.id} contains Hebrew letters`);
      assert.ok(!he.has(it.he), `${it.id} duplicate hebrew in unit`); he.add(it.he);
      assert.ok(!labels.has(E.label(it)), `${it.id} duplicate answer label "${E.label(it)}"`); labels.add(E.label(it));
      assert.ok(!/[A-Za-z]/.test(it.he.replace(/[()]/g, '')), `${it.id} Hebrew field has Latin letters: ${it.he}`);
    }
  }
  // Levels run in order and every level has units.
  const levels = E.UNITS.map((u) => u.level);
  assert.deepEqual(levels, [...levels].sort((a, b) => a - b));
  for (const l of E.LEVELS) assert.ok(E.UNITS.some((u) => u.level === l.n), 'level ' + l.code + ' has units');
});

test('pointed Hebrew up to A2, unpointed from B1', () => {
  for (const u of E.UNITS.filter((x) => x.kind === 'words')) {
    for (const it of u.items) {
      const pointed = E.stripNikud(it.he) !== it.he;
      if (u.level <= 2) assert.ok(pointed, `${it.id} should have vowel points`);
      else assert.ok(!pointed, `${it.id} should be unpointed`);
    }
  }
});

test('stripNikud and typing checks', () => {
  assert.equal(E.stripNikud('שָׁלוֹם'), 'שלום');
  const item = E.UNITS.find((u) => u.id === 'a1').items[0];
  assert.deepEqual(E.checkTyped(item, 'shalom'), { ok: true });
  assert.deepEqual(E.checkTyped(item, 'שלום'), { ok: true });
  assert.deepEqual(E.checkTyped(item, 'שָׁלוֹם'), { ok: true });
  assert.deepEqual(E.checkTyped(item, 'shalem'), { ok: true, typo: true }); // one slip is forgiven
  assert.equal(E.checkTyped(item, 'shlm').ok, false);
  const ken = E.UNITS.find((u) => u.id === 'a1').items[5];
  assert.equal(E.checkTyped(ken, 'kan').ok, false); // short words must be exact
  assert.equal(E.checkTyped(item, '').ok, false);
  const boker = E.UNITS.find((u) => u.id === 'a1').items[1]; // boker tov
  assert.equal(E.checkTyped(boker, 'Boker Tov').ok, true);
  assert.equal(E.checkTyped(boker, 'boker-tov!').ok, true);
  assert.deepEqual(E.checkTyped(boker, 'boker tuv'), { ok: true, typo: true });
  const kh = E.UNITS.find((u) => u.id === 'a3').items[3]; // tapuakh
  assert.equal(E.checkTyped(kh, 'tapuach').ok, true); // ch = kh
  const letter = E.UNITS.find((u) => u.id === 'l1').items[0];
  assert.equal(E.checkTyped(letter, 'א').ok, false); // letters are answered by name
  assert.equal(E.checkTyped(letter, 'Alef').ok, true);
});

test('lessons have the right shape for every unit', () => {
  for (const u of E.UNITS) {
    for (const part of [0, 1]) {
      const ex = E.lessonExercises(u, part, { rand: seed(u.index + part), canListen: true });
      const cards = ex.filter((e) => e.type === 'card');
      assert.equal(cards.length, u.parts[part].length, u.id + ' shows every new item');
      assert.ok(ex.length >= 12, `${u.id}/${part} has ${ex.length} exercises`);
      for (const e of ex.filter((x) => x.type === 'mc' || x.type === 'listen')) {
        assert.equal(e.options.length, 4, 'four options');
        assert.ok(e.options.some((o) => o.id === e.item.id), 'correct answer present');
        const labels = e.options.map((o) => (e.dir === 'show' ? E.label(o) : o.he));
        assert.equal(new Set(labels).size, 4, `${u.id}: options are distinct`);
      }
      for (const e of ex.filter((x) => x.type === 'build')) {
        for (const t of e.tokens) assert.ok(e.bank.some((b) => b.text === t));
      }
    }
    const cp = E.checkpointExercises(u, { rand: seed(3) });
    assert.ok(cp.length >= 12);
    assert.ok(!cp.some((e) => e.type === 'card'), 'checkpoint has no teaching cards');
  }
});

test('no listening exercises when there is no Hebrew voice, and none for bare letters/vowels', () => {
  for (const u of E.UNITS) {
    const ex = [...E.lessonExercises(u, 0, { rand: seed(1), canListen: false }), ...E.checkpointExercises(u, { rand: seed(1), canListen: false })];
    assert.ok(!ex.some((e) => e.type === 'listen'));
  }
  const syl = E.UNITS.find((u) => u.kind === 'syllables');
  assert.ok(!E.lessonExercises(syl, 0, { rand: seed(2), canListen: true }).some((e) => e.type === 'listen'));
});

test('sentences produce a word-build exercise, single words do not', () => {
  const a2 = E.UNITS.find((u) => u.id === 'a2');
  const ex = E.checkpointExercises(a2, { rand: seed(5) });
  assert.ok(ex.some((e) => e.type === 'build'));
  const letters = E.UNITS.find((u) => u.id === 'l1');
  assert.ok(!E.checkpointExercises(letters, { rand: seed(5) }).some((e) => e.type === 'build'));
});

test('unlocking: sequential, with placement', () => {
  const p = { lessons: {}, startUnit: 0 };
  const u0 = E.UNITS[0], u1 = E.UNITS[1];
  assert.equal(E.stepState(p, u0, 0).locked, false);
  assert.equal(E.stepState(p, u0, 1).locked, true);
  assert.equal(E.stepState(p, u0, 'cp').locked, true);
  assert.equal(E.stepState(p, u1, 0).locked, true);
  p.lessons['l1:0'] = 3;
  assert.equal(E.stepState(p, u0, 1).locked, false);
  p.lessons['l1:1'] = 2; p.lessons['l1:cp'] = 1;
  assert.equal(E.unitDone(p, u0), true);
  assert.equal(E.stepState(p, u1, 0).locked, false);
  assert.equal(E.currentUnit(p).id, 'l2');

  const skip = E.UNITS.findIndex((u) => u.level === 1);
  const q = { lessons: {}, startUnit: skip };
  assert.equal(E.currentUnit(q).id, E.UNITS[skip].id);
  assert.equal(E.currentLevel(q).code, 'A1');
  assert.equal(E.stepState(q, E.UNITS[0], 0).done, true);
  assert.equal(E.stepState(q, E.UNITS[skip], 0).locked, false);
});

test('stars and xp', () => {
  assert.equal(E.starsFor(0), 3); assert.equal(E.starsFor(1), 3);
  assert.equal(E.starsFor(3), 2); assert.equal(E.starsFor(4), 1);
  assert.equal(E.xpFor(0, 3), 15); assert.equal(E.xpFor('cp', 1), 20); assert.equal(E.xpFor('cp', 3), 25);
});

test('practice draws only from finished units and favours weak words', () => {
  const none = E.practiceExercises([], {}, { rand: seed(1) });
  assert.deepEqual(none, []);
  const ex = E.practiceExercises(['a1', 'a2'], { 'a1:3': 9 }, { rand: seed(1), canListen: false });
  assert.ok(ex.length >= 10);
  assert.ok(ex.every((e) => ['a1', 'a2'].includes(e.item.unit)));
  assert.ok(ex.some((e) => e.item.id === 'a1:3'), 'the weak word is included');
});
