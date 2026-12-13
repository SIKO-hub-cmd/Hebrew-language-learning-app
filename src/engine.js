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
    const [he, tr, en, note, speak, plain] = str.split('|');
    return { id: unitId + ':' + idx, he, tr, en, note: note || '', speak: speak || plain || he, plain: plain || stripNikud(he), unit: unitId };
  }

  const UNITS = D.UNITS.map((u) => ({
    id: u.id, goal: u.goal || null, level: u.level, kind: u.kind, emoji: u.emoji, title: u.title, blurb: u.blurb,
    items: u.raw.map((s, i) => parseItem(s, u.id, i))
  }));
  UNITS.forEach((u, i) => { u.index = i; u.parts = [u.items.slice(0, Math.ceil(u.items.length / 2)), u.items.slice(Math.ceil(u.items.length / 2))]; });
  const LEVELS = D.LEVELS, GOALS = D.GOALS, PACES = D.PACES;
  const goalById = (id) => GOALS.find((g) => g.id === id) || GOALS.find((g) => g.id === 'general');
  const paceById = (id) => PACES.find((p) => p.id === id) || PACES.find((p) => p.id === 'p10');
  const ALL_ITEMS = UNITS.flatMap((u) => u.items.map((it) => (it.kind = u.kind, it)));
  const ITEM_BY_ID = Object.fromEntries(ALL_ITEMS.map((it) => [it.id, it]));
  const unitById = (id) => UNITS.find((u) => u.id === id);

  // ── Course language ──────────────────────────────────────────
  // The English text is kept; setLanguage(pack) swaps meanings, notes and names in place (null = English),
  // so everything built on the units (plans, exercises) follows without being rebuilt.
  const ORIG = {
    levels: LEVELS.map((l) => l.name),
    goals: GOALS.map((g) => [g.title, g.blurb]),
    paces: PACES.map((p) => p.name),
    units: UNITS.map((u) => [u.title, u.blurb, u.items.map((it) => [it.en, it.note])])
  };
  // Hebrew quoted inside English text. A translation refers to it as {1}, {2}… so the Hebrew is never retyped.
  const HE_RUN = /[\u05D0-\u05EA\u0591-\u05C7\u05F0-\u05F4]+(?: [\u05D0-\u05EA\u0591-\u05C7\u05F0-\u05F4]+)*/g;
  const heRuns = (s) => String(s || '').match(HE_RUN) || [];
  const fill = (text, orig) => { const runs = heRuns(orig); return text.replace(/\{(\d+)\}/g, (m, k) => (runs[k - 1] != null ? runs[k - 1] : m)); };
  function setLanguage(pack) {
    const P = pack || {};
    LEVELS.forEach((l, i) => { l.name = (P.levels && P.levels[i]) || ORIG.levels[i]; });
    GOALS.forEach((g, i) => { const t = P.goals && P.goals[g.id]; g.title = (t && t[0]) || ORIG.goals[i][0]; g.blurb = (t && t[1]) || ORIG.goals[i][1]; });
    PACES.forEach((p, i) => { p.name = (P.paces && P.paces[p.id]) || ORIG.paces[i]; });
    UNITS.forEach((u, i) => {
      const t = P.units && P.units[u.id], o = ORIG.units[i];
      u.title = (t && t[0]) || o[0]; u.blurb = (t && t[1]) || o[1];
      u.items.forEach((it, k) => {
        const s = t && t[2] && t[2][k];
        const [en0, note0] = o[2][k];
        if (s) { const cut = s.indexOf('|'); it.en = fill(cut < 0 ? s : s.slice(0, cut), en0); it.note = cut < 0 ? '' : fill(s.slice(cut + 1), note0); } else { it.en = en0; it.note = note0; }
      });
    });
  }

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
      const a = stripPunct(stripNikud(raw));
      return { ok: a === stripPunct(stripNikud(item.he)) || a === stripPunct(item.plain) };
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
  // opts: { rand, canListen, length: 'quick'|'standard'|'deep', mix: 'balanced'|'listen'|'read'|'write' }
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
    const words = (it) => { const p = it.he.trim().split(/\s+/), q = it.plain.trim().split(/\s+/); return p.map((text, i) => ({ text, plain: q.length === p.length ? q[i] : stripNikud(text) })); };
    const own = words(item), tokens = own.map((w) => w.text);
    // Add a couple of decoy words taken from other sentences in the unit.
    const others = new Map();
    unitById(item.unit).items.filter((it) => it.id !== item.id && isSentence(it)).flatMap(words)
      .forEach((w) => { if (!tokens.includes(w.text)) others.set(w.text, w); });
    const decoys = sample([...others.values()], tokens.length > 3 ? 2 : 1, rand);
    const bank = shuffle([...own, ...decoys].map((w, i) => ({ text: w.text, plain: w.plain, key: i })), rand);
    return { type: 'build', item, tokens, bank };
  }
  const type = (item) => ({ type: 'type', item });
  const match = (items, rand) => ({ type: 'match', items, right: shuffle(items, rand) });
  const card = (item) => ({ type: 'card', item });

  // Rough minutes per lesson, used for the "about N min" hints and to explain the plan.
  const LESSON_MINUTES = { quick: 3, standard: 6, deep: 10 };
  // XP per lesson by length; checkpoints are worth double; three stars add half again.
  const BASE_XP = { quick: 5, standard: 10, deep: 15 };

  // The "second pass" over the same items: recognise the Hebrew, or listen for it.
  function secondPass(items, o, rand) {
    return shuffle(items, rand).map((it, i) => {
      const hear = o.speakable && canSpeak(it) && (o.mix === 'listen' || i % 2 === 0);
      return hear ? listen(it, rand) : mc(it, 'pick', rand);
    });
  }
  const optsOf = (opts) => ({
    rand: opts.rand || Math.random, length: opts.length || 'standard', mix: opts.mix || 'balanced',
    speakable: opts.canListen !== false
  });

  function lessonExercises(unit, partIndex, opts = {}) {
    const o = optsOf(opts), rand = o.rand;
    const items = unit.parts[partIndex];
    const sentences = items.filter(isSentence);
    const ex = items.map(card);
    ex.push(...shuffle(items, rand).map((it) => mc(it, 'show', rand)));
    if (items.length >= 3) ex.push(match(items.slice(0, 5), rand));
    if (o.length === 'quick') {
      ex.push(...sample(items, 1, rand).map(type));
      return ex;
    }
    ex.push(...secondPass(items, o, rand));
    // Reading goals get a second matching round over the script.
    if (o.mix === 'read' && items.length >= 3) ex.push(match(shuffle(items, rand).slice(0, 5), rand));
    const builds = o.length === 'deep' ? 4 : o.mix === 'write' ? 3 : 2;
    const types = o.length === 'deep' ? items.length : o.mix === 'write' ? 3 : 2;
    sample(sentences, builds, rand).forEach((it) => ex.push(build(it, rand)));
    sample(items, Math.min(types, items.length), rand).forEach((it) => ex.push(type(it)));
    return ex;
  }

  function checkpointExercises(unit, opts = {}) {
    const o = optsOf(opts), rand = o.rand;
    const items = unit.items;
    const ex = [];
    if (o.length === 'quick') {
      sample(items, Math.min(8, items.length), rand).forEach((it, i) => ex.push(mc(it, i % 2 ? 'pick' : 'show', rand)));
      ex.push(...sample(items, 1, rand).map(type), match(sample(items, 5, rand), rand));
      return shuffle(ex, rand);
    }
    shuffle(items, rand).forEach((it, i) => {
      if (o.speakable && canSpeak(it) && (o.mix === 'listen' ? i % 2 === 0 : i % 3 === 2)) ex.push(listen(it, rand));
      else ex.push(mc(it, i % 2 ? 'pick' : 'show', rand));
    });
    if (o.length === 'deep') shuffle(items, rand).forEach((it, i) => ex.push(mc(it, i % 2 ? 'show' : 'pick', rand)));
    sample(items.filter(isSentence), o.length === 'deep' || o.mix === 'write' ? 4 : 3, rand).forEach((it) => ex.push(build(it, rand)));
    sample(items, o.length === 'deep' ? 4 : o.mix === 'write' ? 4 : 3, rand).forEach((it) => ex.push(type(it)));
    ex.push(match(sample(items, 5, rand), rand));
    return shuffle(ex, rand);
  }

  // Practice: a mixed set from everything the learner has finished, favouring words they get wrong.
  function practiceExercises(unitIds, weak = {}, opts = {}) {
    const o = optsOf(opts), rand = o.rand;
    const pool = ALL_ITEMS.filter((it) => unitIds.includes(it.unit));
    if (!pool.length) return [];
    const weighted = shuffle(pool, rand).sort((a, b) => (weak[b.id] || 0) - (weak[a.id] || 0) + (rand() - 0.5));
    const count = { quick: 6, standard: 10, deep: 16 }[o.length];
    const picks = weighted.slice(0, Math.min(count, weighted.length));
    const ex = picks.map((it, i) => {
      if (o.speakable && canSpeak(it) && (o.mix === 'listen' ? i % 2 === 0 : i % 3 === 2)) return listen(it, rand);
      return mc(it, i % 2 ? 'pick' : 'show', rand);
    });
    if (o.length !== 'quick') {
      picks.filter(isSentence).slice(0, o.length === 'deep' ? 3 : 2).forEach((it) => ex.push(build(it, rand)));
      picks.slice(0, o.length === 'deep' ? 4 : 2).forEach((it) => ex.push(type(it)));
    }
    return shuffle(ex, rand);
  }

  // ── The learner's path ───────────────────────────────────────
  // A plan orders the units for one goal. Rules:
  //  • each level opens with its first required unit (greetings before anything else);
  //  • the goal's own extra units come next, then the units the goal lists as core, then the rest;
  //  • units a goal lists as optional never block the next unit.
  // progress: { lessons: { 'a1:0': stars, 'a1:1': stars, 'a1:cp': stars }, startLevel: n }
  const keyOf = (unitId, step) => unitId + ':' + step; // step: 0, 1 or 'cp'
  const STEPS = [0, 1, 'cp'];
  const startLevelOf = (progress) => progress.startLevel || 0;
  const starsFor = (mistakes) => (mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1);
  const xpFor = (step, stars, length = 'standard') => {
    const base = BASE_XP[length] || BASE_XP.standard;
    const full = step === 'cp' ? base * 2 : base;
    return full + (stars === 3 ? Math.round(full / 2) : 0);
  };

  function makePlan(goalId) {
    const goal = goalById(goalId);
    const core = new Set(goal.core), optional = new Set(goal.optional);
    const base = UNITS.filter((u) => !u.goal), extra = UNITS.filter((u) => u.goal === goal.id);
    const order = [];
    for (const lv of LEVELS) {
      const inLevel = base.filter((u) => u.level === lv.n);
      const anchor = inLevel.find((u) => !optional.has(u.id)); // a level never opens on an optional unit
      if (!anchor) continue;
      const rest = inLevel.filter((u) => u !== anchor);
      order.push(anchor, ...extra.filter((u) => u.level === lv.n), ...rest.filter((u) => core.has(u.id)), ...rest.filter((u) => !core.has(u.id)));
    }
    const path = order.map((u, index) => Object.create(u, {
      index: { value: index }, optional: { value: optional.has(u.id) }, core: { value: !!u.goal || core.has(u.id) }
    }));
    const skipped = (p, u) => u.level < startLevelOf(p);
    const done = (p, u) => (p.lessons[keyOf(u.id, 'cp')] || 0) > 0 || skipped(p, u);
    // A unit opens once every required unit before it is finished; optional units never hold anything up.
    const unlocked = (p, u) => path.slice(0, u.index).every((v) => v.optional || done(p, v));
    const plan = {
      goal, path,
      unitDone: done, unitUnlocked: unlocked,
      stepState(p, u, step) {
        const stars = p.lessons[keyOf(u.id, step)] || 0;
        if (skipped(p, u)) return { stars, done: true, locked: false, skipped: !stars };
        if (!unlocked(p, u)) return { stars, done: stars > 0, locked: true };
        const i = STEPS.indexOf(step);
        const prevDone = i === 0 || (p.lessons[keyOf(u.id, STEPS[i - 1])] || 0) > 0;
        return { stars, done: stars > 0, locked: !prevDone };
      },
      // What to do next: the first required unit not finished, else any optional one left.
      currentUnit: (p) => path.find((u) => !u.optional && !done(p, u)) || path.find((u) => !done(p, u)) || null,
      currentLevel(p) { const u = path.find((v) => !v.optional && !done(p, v)); return LEVELS[u ? u.level : LEVELS.length - 1]; },
      // The step after (unit, step): the next lesson, the checkpoint, then the next unit worth doing.
      nextStep(p, u, step) {
        const i = STEPS.indexOf(step);
        if (i < 2) return { unit: u, step: STEPS[i + 1] };
        const nu = path.slice(u.index + 1).find((v) => !v.optional && !done(p, v)) || path[u.index + 1];
        return nu ? { unit: nu, step: 0 } : null;
      },
      counts: () => ({ required: path.filter((u) => !u.optional).length, optional: path.filter((u) => u.optional).length, goalUnits: extra.length })
    };
    return plan;
  }

  const api = {
    NIKUD, stripNikud, hasHebrew, stripPunct, normTr, distance,
    parseItem, UNITS, LEVELS, ALL_ITEMS, ITEM_BY_ID, unitById,
    label, isSentence, canSpeak, checkTyped,
    rng, shuffle, distractors,
    lessonExercises, checkpointExercises, practiceExercises,
    GOALS, PACES, goalById, paceById, LESSON_MINUTES, BASE_XP, makePlan, keyOf, startLevelOf, starsFor, xpFor, setLanguage, heRuns
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HebEngine = api;
})(typeof self !== 'undefined' ? self : this);
