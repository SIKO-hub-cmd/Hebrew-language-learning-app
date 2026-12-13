/* Lesson engine: pure functions, no DOM. Works in the browser and in Node (for tests). */
(function (root) {
  const D = (typeof module !== 'undefined' && module.exports) ? require('./data.js') : root.HEB_DATA;

  // ── Text helpers ─────────────────────────────────────────────
  // Vowel points, cantillation, dagesh, shin/sin dots (but not the maqaf hyphen U+05BE).
  const NIKUD = /[֑-ֽֿ-ׇ]/g;
  const HEBREW = /[א-ת]/;
  const stripNikud = (s) => s.replace(NIKUD, '');
  const hasHebrew = (s) => HEBREW.test(s);
  const stripPunct = (s) => s.replace(/[.,!?;:"“”‘’'()…־\-–—]/g, '').replace(/\s+/g, ' ').trim();

  // Make a transliteration comparable: "Kh" = "ch" = "kh", apostrophes and spaces ignored, etc.
  function normTr(s) {
    return s.toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[’'`´ʼ\-\s.,!?…()“”"]/g, '')
      .replace(/ch/g, 'kh').replace(/tz/g, 'ts').replace(/ee/g, 'i').replace(/oo/g, 'u')
      .replace(/ph/g, 'f').replace(/q/g, 'k').replace(/aa/g, 'a')
      .replace(/(.)\1+/g, '$1');
  }

  function distance(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  // ── Items & units ────────────────────────────────────────────
  function parseItem(str, unitId, idx) {
    const [he, tr, en, note, speak] = str.split('|');
    return { id: unitId + ':' + idx, he, tr, en, note: note || '', speak: speak || he, unit: unitId };
  }

  const UNITS = D.UNITS.map((u) => ({
    id: u.id, level: u.level, kind: u.kind, emoji: u.emoji, title: u.title, blurb: u.blurb,
    items: u.raw.map((s, i) => parseItem(s, u.id, i))
  }));
  UNITS.forEach((u, i) => { u.index = i; u.parts = [u.items.slice(0, Math.ceil(u.items.length / 2)), u.items.slice(Math.ceil(u.items.length / 2))]; });
  const LEVELS = D.LEVELS;
  const ALL_ITEMS = UNITS.flatMap((u) => u.items.map((it) => (it.kind = u.kind, it)));
  const ITEM_BY_ID = Object.fromEntries(ALL_ITEMS.map((it) => [it.id, it]));
  const unitById = (id) => UNITS.find((u) => u.id === id);

  // What the learner has to produce for an item, depending on the unit kind.
  const label = (item) => (item.kind === 'words' ? item.en : item.tr);
  const isSentence = (item) => item.kind === 'words' && item.he.trim().split(/\s+/).length >= 2;
  // Text-to-speech only makes sense for real words and phrases.
  const canSpeak = (item) => item.kind === 'words' || (item.kind === 'letters' && item.speak !== item.he);

  // ── Answer checking ──────────────────────────────────────────
  // Returns { ok, typo }. For words the learner may type Hebrew (pointed or not) or a transliteration.
  function checkTyped(item, input) {
    const raw = String(input || '').trim();
    if (!raw) return { ok: false };
    if (hasHebrew(raw)) {
      if (item.kind !== 'words') return { ok: false };
      const a = stripPunct(stripNikud(raw)), b = stripPunct(stripNikud(item.he));
      return { ok: a === b };
    }
    const a = normTr(raw), b = normTr(item.tr);
    if (!a) return { ok: false };
    if (a === b) return { ok: true };
    if (b.length >= 5 && distance(a, b) <= 1) return { ok: true, typo: true };
    return { ok: false };
  }

  // ── Randomness (seedable so tests are stable) ────────────────
  function rng(seed) {
    let s = (seed >>> 0) || 0x9e3779b9;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }
  function shuffle(arr, rand) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const sample = (arr, n, rand) => shuffle(arr, rand).slice(0, n);

  // Wrong answers for a multiple-choice question: same unit first, then same kind & level, then the rest.
  function distractors(item, field, rand, n = 3) {
    const u = unitById(item.unit);
    const seen = new Set([field(item)]);
    const out = [];
    const take = (pool) => {
      for (const it of shuffle(pool, rand)) {
        if (out.length >= n) return;
        const key = field(it);
        if (it.id === item.id || seen.has(key)) continue;
        seen.add(key); out.push(it);
      }
    };
    take(u.items);
    take(ALL_ITEMS.filter((it) => it.kind === item.kind && unitById(it.unit).level === u.level));
    take(ALL_ITEMS.filter((it) => it.kind === item.kind));
    return out;
  }

  // ── Exercise generation ──────────────────────────────────────
  // opts: { rand, canListen }
  function mc(item, dir, rand) {
    // dir: 'show' (see Hebrew, pick label) or 'pick' (see label, pick Hebrew)
    const field = dir === 'show' ? label : (it) => it.he;
    const options = shuffle([item, ...distractors(item, field, rand)], rand);
    return { type: 'mc', dir, item, options };
  }
  function listen(item, rand) {
    const options = shuffle([item, ...distractors(item, (it) => it.he, rand)], rand);
    return { type: 'listen', item, options };
  }
  function build(item, rand) {
    const tokens = item.he.trim().split(/\s+/);
    // Add a couple of decoy words taken from other sentences in the unit.
    const others = unitById(item.unit).items.filter((it) => it.id !== item.id && isSentence(it))
      .flatMap((it) => it.he.trim().split(/\s+/)).filter((t) => !tokens.includes(t));
    const decoys = sample([...new Set(others)], tokens.length > 3 ? 2 : 1, rand);
    const bank = shuffle([...tokens, ...decoys].map((text, i) => ({ text, key: i })), rand);
    return { type: 'build', item, tokens, bank };
  }
  const type = (item) => ({ type: 'type', item });
  const match = (items, rand) => ({ type: 'match', items, right: shuffle(items, rand) });
  const card = (item) => ({ type: 'card', item });

  function lessonExercises(unit, partIndex, opts = {}) {
    const rand = opts.rand || Math.random;
    const items = unit.parts[partIndex];
    const speakable = opts.canListen !== false;
    const ex = [];
    ex.push(...items.map(card));
    ex.push(...shuffle(items, rand).map((it) => mc(it, 'show', rand)));
    if (items.length >= 3) ex.push(match(items.slice(0, 5), rand));
    shuffle(items, rand).forEach((it, i) => {
      if (speakable && canSpeak(it) && i % 2 === 0) ex.push(listen(it, rand));
      else ex.push(mc(it, 'pick', rand));
    });
    sample(items.filter(isSentence), 2, rand).forEach((it) => ex.push(build(it, rand)));
    sample(items, Math.min(2, items.length), rand).forEach((it) => ex.push(type(it)));
    return ex;
  }

  function checkpointExercises(unit, opts = {}) {
    const rand = opts.rand || Math.random;
    const items = unit.items;
    const speakable = opts.canListen !== false;
    const ex = [];
    shuffle(items, rand).forEach((it, i) => {
      if (speakable && canSpeak(it) && i % 3 === 2) ex.push(listen(it, rand));
      else ex.push(mc(it, i % 2 ? 'pick' : 'show', rand));
    });
    sample(items.filter(isSentence), 3, rand).forEach((it) => ex.push(build(it, rand)));
    sample(items, 3, rand).forEach((it) => ex.push(type(it)));
    ex.push(match(sample(items, 5, rand), rand));
    return shuffle(ex, rand);
  }

  // Practice: a mixed set from everything the learner has finished, favouring words they get wrong.
  function practiceExercises(unitIds, weak = {}, opts = {}) {
    const rand = opts.rand || Math.random;
    const pool = ALL_ITEMS.filter((it) => unitIds.includes(it.unit));
    if (!pool.length) return [];
    const weighted = shuffle(pool, rand).sort((a, b) => (weak[b.id] || 0) - (weak[a.id] || 0) + (rand() - 0.5));
    const picks = weighted.slice(0, Math.min(10, weighted.length));
    const speakable = opts.canListen !== false;
    const ex = picks.map((it, i) => {
      if (speakable && canSpeak(it) && i % 3 === 2) return listen(it, rand);
      return mc(it, i % 2 ? 'pick' : 'show', rand);
    });
    picks.filter(isSentence).slice(0, 2).forEach((it) => ex.push(build(it, rand)));
    picks.slice(0, 2).forEach((it) => ex.push(type(it)));
    return shuffle(ex, rand);
  }

  // ── Progress rules ───────────────────────────────────────────
  // progress: { lessons: { 'a1:0': stars, 'a1:1': stars, 'a1:cp': stars }, startUnit: n }
  const keyOf = (unitId, step) => unitId + ':' + step; // step: 0, 1 or 'cp'
  const stepsOf = (unitId) => [0, 1, 'cp'].map((s) => keyOf(unitId, s));
  const unitDone = (progress, unit) => progress.lessons[keyOf(unit.id, 'cp')] > 0 || unit.index < (progress.startUnit || 0);
  const unitUnlocked = (progress, unit) => unit.index === 0 || unit.index <= (progress.startUnit || 0) || unitDone(progress, UNITS[unit.index - 1]);
  function stepState(progress, unit, step) {
    const stars = progress.lessons[keyOf(unit.id, step)] || 0;
    if (unit.index < (progress.startUnit || 0)) return { stars: Math.max(stars, 0), done: true, locked: false, skipped: !stars };
    if (!unitUnlocked(progress, unit)) return { stars, done: stars > 0, locked: true };
    const order = [0, 1, 'cp'];
    const i = order.indexOf(step);
    const prevDone = i === 0 || progress.lessons[keyOf(unit.id, order[i - 1])] > 0;
    return { stars, done: stars > 0, locked: !prevDone };
  }
  // First unit that still needs work.
  const currentUnit = (progress) => UNITS.find((u) => !unitDone(progress, u)) || null;
  // The level the learner is working on, as { n, code, name }.
  function currentLevel(progress) {
    const u = currentUnit(progress);
    return LEVELS[u ? u.level : LEVELS.length - 1];
  }
  // Stars from the number of mistakes: 3 = at most one, 2 = at most three, otherwise 1.
  const starsFor = (mistakes) => (mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1);
  const xpFor = (step, stars) => (step === 'cp' ? 20 : 10) + (stars === 3 ? 5 : 0);

  const api = {
    NIKUD, stripNikud, hasHebrew, stripPunct, normTr, distance,
    parseItem, UNITS, LEVELS, ALL_ITEMS, ITEM_BY_ID, unitById,
    label, isSentence, canSpeak, checkTyped,
    rng, shuffle, distractors,
    lessonExercises, checkpointExercises, practiceExercises,
    keyOf, stepsOf, unitDone, unitUnlocked, stepState, currentUnit, currentLevel, starsFor, xpFor
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HebEngine = api;
})(typeof self !== 'undefined' ? self : this);
