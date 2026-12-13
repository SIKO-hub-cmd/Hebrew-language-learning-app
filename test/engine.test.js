const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/engine.js');

const seed = (n = 7) => E.rng(n);

test('course data is well formed', () => {
  assert.ok(E.UNITS.length >= 40, 'base course plus goal units');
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
  // Levels run in order (goal units are extras, checked separately) and every level has units.
  const levels = E.UNITS.filter((u) => !u.goal).map((u) => u.level);
  assert.deepEqual(levels, [...levels].sort((a, b) => a - b));
  for (const l of E.LEVELS) assert.ok(E.UNITS.some((u) => u.level === l.n), 'level ' + l.code + ' has units');
});

test('goals reference real units and give each goal its own extra units', () => {
  const ids = new Set(E.UNITS.map((u) => u.id));
  assert.ok(E.GOALS.some((g) => g.id === 'general'));
  for (const g of E.GOALS) {
    for (const id of [...g.core, ...g.optional]) {
      assert.ok(ids.has(id), `${g.id} mentions unknown unit ${id}`);
      assert.ok(!E.unitById(id).goal, `${g.id} lists another goal's unit ${id}`);
    }
    assert.deepEqual(g.core.filter((id) => g.optional.includes(id)), [], g.id + ': core and optional overlap');
    for (const id of g.optional) assert.ok(E.unitById(id).level >= 2, `${g.id}: ${id} is too basic to be optional`);
    assert.ok(['balanced', 'listen', 'read', 'write'].includes(g.mix));
    const own = E.UNITS.filter((u) => u.goal === g.id);
    assert.equal(own.length, g.id === 'general' ? 0 : 2, g.id + ' has two goal units');
    own.forEach((u) => assert.ok([2, 3].includes(u.level)));
  }
  for (const u of E.UNITS.filter((x) => x.goal)) assert.ok(E.GOALS.some((g) => g.id === u.goal));
  assert.deepEqual(E.PACES.map((p) => p.minutes), [5, 10, 20, 30]);
  for (const p of E.PACES) assert.ok(['quick', 'standard', 'deep'].includes(p.length));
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
  const plan = E.makePlan('general');
  const p = { lessons: {}, startLevel: 0 };
  const u0 = plan.path[0], u1 = plan.path[1];
  assert.equal(plan.stepState(p, u0, 0).locked, false);
  assert.equal(plan.stepState(p, u0, 1).locked, true);
  assert.equal(plan.stepState(p, u0, 'cp').locked, true);
  assert.equal(plan.stepState(p, u1, 0).locked, true);
  p.lessons['l1:0'] = 3;
  assert.equal(plan.stepState(p, u0, 1).locked, false);
  p.lessons['l1:1'] = 2; p.lessons['l1:cp'] = 1;
  assert.equal(plan.unitDone(p, u0), true);
  assert.equal(plan.stepState(p, u1, 0).locked, false);
  assert.equal(plan.currentUnit(p).id, 'l2');

  const q = { lessons: {}, startLevel: 1 };
  assert.equal(plan.currentUnit(q).id, 'a1');
  assert.equal(plan.currentLevel(q).code, 'A1');
  assert.equal(plan.stepState(q, plan.path[0], 0).done, true);
  assert.equal(plan.stepState(q, plan.path.find((u) => u.id === 'a1'), 0).locked, false);
  assert.equal(plan.currentLevel({ lessons: {}, startLevel: 3 }).code, 'B1');
});

test('plans: every goal gives a complete, ordered path', () => {
  const base = E.UNITS.filter((u) => !u.goal);
  for (const g of E.GOALS) {
    const plan = E.makePlan(g.id);
    const ids = plan.path.map((u) => u.id);
    assert.equal(new Set(ids).size, ids.length, g.id + ': no repeats');
    const goalUnits = E.UNITS.filter((u) => u.goal === g.id).map((u) => u.id);
    assert.equal(ids.length, base.length + goalUnits.length, g.id + ': all base units plus its own');
    goalUnits.forEach((id) => assert.ok(ids.includes(id)));
    // Levels never go backwards, and each level starts with its usual first unit.
    const lv = plan.path.map((u) => u.level);
    assert.deepEqual(lv, [...lv].sort((a, b) => a - b), g.id + ': level order');
    E.LEVELS.forEach((l) => {
      const first = plan.path.find((u) => u.level === l.n);
      assert.equal(first.optional, false, `${g.id}: ${l.code} does not open on an optional unit`);
      assert.equal(first.id, base.find((u) => u.level === l.n && !g.optional.includes(u.id)).id, `${g.id}: ${l.code} starts with its first required unit`);
    });
    assert.equal(plan.path.find((u) => u.level === 1).id, 'a1', g.id + ': greetings always come first');
    plan.path.forEach((u, i) => assert.equal(u.index, i));
  }
  // Other goals' units never appear.
  assert.ok(!E.makePlan('travel').path.some((u) => u.goal && u.goal !== 'travel'));
  assert.ok(!E.makePlan('general').path.some((u) => u.goal));
});

test('plans: goal units and key units come first within a level; optional units never block', () => {
  const plan = E.makePlan('travel');
  const ids = plan.path.map((u) => u.id);
  const b1 = ids.filter((id) => ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'tr2'].includes(id));
  assert.deepEqual(b1.slice(0, 3), ['c2', 'tr2', 'c5'], 'first required unit, then the goal unit, then core units, in B1');
  assert.ok(plan.path.find((u) => u.id === 'c1').optional && plan.path.find((u) => u.id === 'd3').optional);
  assert.ok(!plan.path.find((u) => u.id === 'a1').optional);

  // Finish everything required up to the first optional unit: the unit after it opens without doing it.
  const p = { lessons: {}, startLevel: 0 };
  const c1 = plan.path.find((u) => u.id === 'c1');
  plan.path.slice(0, c1.index).forEach((u) => { p.lessons[u.id + ':cp'] = 1; });
  assert.equal(plan.unitDone(p, c1), false);
  const after = plan.path[c1.index + 1];
  assert.equal(plan.unitUnlocked(p, after), true, 'an optional unit does not block the next one');
  assert.notEqual(plan.currentUnit(p).id, 'c1', 'and is not suggested as the next step');
  assert.equal(plan.nextStep(p, plan.path[c1.index - 1], 'cp').unit.optional, false);
  // The general plan has nothing optional.
  assert.equal(E.makePlan('general').counts().optional, 0);
  assert.ok(E.makePlan('travel').counts().required < E.makePlan('general').counts().required + 2);
});

test('stars and xp, which grow with lesson length', () => {
  assert.equal(E.starsFor(0), 3); assert.equal(E.starsFor(1), 3);
  assert.equal(E.starsFor(3), 2); assert.equal(E.starsFor(4), 1);
  assert.equal(E.xpFor(0, 3), 15); assert.equal(E.xpFor('cp', 1), 20); assert.equal(E.xpFor('cp', 3), 30);
  assert.equal(E.xpFor(0, 1, 'quick'), 5); assert.equal(E.xpFor(0, 3, 'quick'), 8);
  assert.equal(E.xpFor(0, 1, 'deep'), 15); assert.equal(E.xpFor(0, 3, 'deep'), 23);
  // A day's target is reachable in roughly the stated time: ~2 lessons of the matching length.
  assert.ok(E.xpFor(0, 1, 'quick') * 2 >= E.paceById('p5').goalXp);
  assert.ok(E.xpFor(0, 1, 'standard') * 2 >= E.paceById('p10').goalXp);
  assert.ok(E.xpFor(0, 1, 'deep') * 2 >= E.paceById('p20').goalXp);
});

test('practice draws only from finished units and favours weak words', () => {
  const none = E.practiceExercises([], {}, { rand: seed(1) });
  assert.deepEqual(none, []);
  const ex = E.practiceExercises(['a1', 'a2'], { 'a1:3': 9 }, { rand: seed(1), canListen: false });
  assert.ok(ex.length >= 10);
  assert.ok(ex.every((e) => ['a1', 'a2'].includes(e.item.unit)));
  assert.ok(ex.some((e) => e.item.id === 'a1:3'), 'the weak word is included');
});

test('lesson length follows time per day: quick < standard < deep', () => {
  for (const u of E.UNITS) {
    for (const part of [0, 1]) {
      const n = {};
      for (const length of ['quick', 'standard', 'deep']) n[length] = E.lessonExercises(u, part, { rand: seed(9), canListen: false, length }).length;
      assert.ok(n.quick < n.standard && n.standard < n.deep, `${u.id}/${part}: ${JSON.stringify(n)}`);
      assert.ok(n.quick <= 14, `${u.id}/${part} quick lesson is short (${n.quick})`);
    }
    const c = {};
    for (const length of ['quick', 'standard', 'deep']) c[length] = E.checkpointExercises(u, { rand: seed(9), canListen: false, length }).length;
    assert.ok(c.quick < c.standard && c.standard < c.deep, `${u.id} checkpoint ${JSON.stringify(c)}`);
  }
  const u = E.unitById('a2');
  const p = {};
  for (const length of ['quick', 'standard', 'deep']) p[length] = E.practiceExercises(['a1', 'a2', 'a3'], {}, { rand: seed(4), canListen: false, length }).length;
  assert.ok(p.quick < p.standard && p.standard < p.deep, JSON.stringify(p));
  assert.ok(E.lessonExercises(u, 0, { rand: seed(1), length: 'quick' }).length <= 14);
});

test('every length and goal mix still produces valid exercises', () => {
  for (const length of ['quick', 'standard', 'deep']) for (const mix of ['balanced', 'listen', 'read', 'write']) for (const canListen of [true, false]) {
    for (const u of E.UNITS) {
      const all = [...E.lessonExercises(u, 1, { rand: seed(2), canListen, length, mix }), ...E.checkpointExercises(u, { rand: seed(2), canListen, length, mix })];
      for (const e of all) {
        if (e.type === 'mc' || e.type === 'listen') { assert.equal(e.options.length, 4); assert.ok(e.options.some((o) => o.id === e.item.id)); }
        if (e.type === 'listen') assert.ok(canListen && E.canSpeak(e.item));
      }
    }
  }
});

test('goal mix changes the exercise mix', () => {
  const u = E.unitById('a2');
  const count = (mix, type) => E.lessonExercises(u, 0, { rand: seed(3), canListen: true, length: 'standard', mix }).filter((e) => e.type === type).length;
  const w = E.unitById('b2'); // sentences, so builds and types matter
  const cnt = (mix, type) => E.lessonExercises(w, 0, { rand: seed(3), canListen: true, length: 'standard', mix }).filter((e) => e.type === type).length;
  assert.ok(cnt('listen', 'listen') >= cnt('balanced', 'listen'), 'listening goal hears at least as much');
  assert.ok(count('listen', 'listen') > count('balanced', 'listen'), 'and strictly more on a word unit');
  assert.ok(cnt('write', 'type') > cnt('balanced', 'type'), 'writing goal types more');
  assert.ok(cnt('read', 'match') > cnt('balanced', 'match'), 'reading goal gets an extra matching round');
});

test('everyday spelling (vowel points off) is well formed', () => {
  for (const it of E.ALL_ITEMS.filter((x) => x.kind === 'words')) {
    assert.ok(!/[֑-ֽֿ-ׇ]/.test(it.plain), it.id + ' plain has no points');
    const a = it.he.trim().split(/\s+/), b = it.plain.trim().split(/\s+/);
    assert.equal(b.length, a.length, it.id + ' same number of words');
    // Unpointed spelling only ADDS vowel letters (ו, י) to the pointed word's letters.
    a.forEach((w, i) => {
      const base = E.stripNikud(w); let k = 0;
      for (const ch of b[i]) { if (ch === base[k]) k++; else assert.ok('וי'.includes(ch), `${it.id}: ${b[i]} vs ${base}`); }
      assert.equal(k, base.length, `${it.id}: ${b[i]} keeps every letter of ${base}`);
    });
  }
  assert.equal(E.ITEM_BY_ID['a1:1'].plain, 'בוקר טוב');
  assert.equal(E.checkTyped(E.ITEM_BY_ID['b3:6'], 'חורף').ok, true);
  assert.equal(E.checkTyped(E.ITEM_BY_ID['b3:6'], 'חרף').ok, true);
  const ex = E.lessonExercises(E.unitById('b2'), 0, { rand: E.rng(5), canListen: false, length: 'deep' }).find((x) => x.type === 'build');
  if (ex) assert.ok(ex.bank.every((t) => t.plain && !/[ְ-ּ]/.test(t.plain)));
});
