/* Saved progress. Lives in the browser's localStorage; nothing leaves the device. */
(function (root) {
  const KEY = 'ivrit.v1';

  const DEFAULTS = () => ({
    v: 1,
    onboarded: false,
    planned: false, // has the learner chosen a goal and time per day (older saves haven't)
    name: '',
    goal: 'general', // what the learner wants to achieve — shapes the path and exercise mix
    pace: 'p10',     // time per day — shapes lesson length and the daily XP target
    settings: { nikud: true, translit: true, dailyGoal: 20, rate: 0.85, lang: null },
    partner: { name: '', blocked: [], agreed: '', age: '' },
    progress: { lessons: {}, startLevel: 0 }, // units below startLevel are skipped (placement)
    xp: 0,
    days: {},      // 'YYYY-MM-DD' -> XP earned that day
    weak: {},      // item id -> times answered wrongly
    seen: {}       // item id -> 1 once shown in a finished lesson
  });

  // Local calendar day, not UTC, so a late-evening lesson counts for "today".
  const dayKey = (d = new Date()) =>
    d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; };

  // Streak = consecutive days that reached the daily goal. Today doesn't break it while still in progress.
  function streak(days, goal, today = new Date()) {
    const met = (d) => (days[dayKey(d)] || 0) >= goal;
    let d = today;
    if (!met(d)) d = addDays(d, -1);
    let n = 0;
    while (met(d)) { n++; d = addDays(d, -1); }
    return n;
  }

  function merge(base, saved) {
    const out = base;
    if (!saved || typeof saved !== 'object') return out;
    for (const k of Object.keys(out)) {
      if (!(k in saved)) continue;
      if (out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) out[k] = Object.assign(out[k], saved[k]);
      else out[k] = saved[k];
    }
    return out;
  }

  // Combine two saved states: best stars per step, most XP, best XP per day, every word either side has met.
  function combine(a, b) {
    const out = DEFAULTS();
    out.onboarded = !!(a.onboarded || b.onboarded);
    out.planned = !!(a.planned || b.planned);
    out.name = a.name || b.name || '';
    // Prefer the plan from the side that has one; local wins when both do.
    const planSide = a.planned || !b.planned ? a : b;
    out.goal = planSide.goal; out.pace = planSide.pace;
    out.settings = Object.assign({}, b.settings, a.settings);
    const keys = new Set([...Object.keys(a.progress.lessons), ...Object.keys(b.progress.lessons)]);
    keys.forEach((k) => { out.progress.lessons[k] = Math.max(a.progress.lessons[k] || 0, b.progress.lessons[k] || 0); });
    out.progress.startLevel = Math.min(a.progress.startLevel || 0, b.progress.startLevel || 0);
    out.xp = Math.max(a.xp || 0, b.xp || 0);
    new Set([...Object.keys(a.days), ...Object.keys(b.days)]).forEach((d) => { out.days[d] = Math.max(a.days[d] || 0, b.days[d] || 0); });
    new Set([...Object.keys(a.weak), ...Object.keys(b.weak)]).forEach((id) => { out.weak[id] = Math.max(a.weak[id] || 0, b.weak[id] || 0); });
    out.seen = Object.assign({}, b.seen, a.seen);
    const obj = (x) => (x && typeof x === 'object' ? x : {}), list = (x) => (Array.isArray(x) ? x.filter((v) => typeof v === 'string') : []);
    const pa = obj(a.partner), pb = obj(b.partner);
    out.partner = { name: String(pa.name || pb.name || ''), blocked: [...new Set([...list(pa.blocked), ...list(pb.blocked)])], agreed: [pa.agreed, pb.agreed].filter((x) => typeof x === 'string').sort().pop() || '',
      // An age group, once chosen, isn't changed by a sync; the younger group wins if two devices disagree.
      age: ['u13', 'teen', 'adult'].find((g) => g === pa.age || g === pb.age) || '' }; // newest Terms version either side agreed to
    return out;
  }

  // `normalize` upgrades older saved shapes (supplied by the app, which knows the course).
  function createStore(storage, normalize = (x) => x) {
    let mem = null;
    const read = () => { try { return storage ? storage.getItem(KEY) : mem; } catch { return mem; } };
    const write = (s) => { try { if (storage) storage.setItem(KEY, s); else mem = s; } catch { mem = s; } };
    let state;
    try { state = normalize(merge(DEFAULTS(), JSON.parse(read() || 'null'))); } catch { state = DEFAULTS(); }
    const listeners = [];
    const save = () => { write(JSON.stringify(state)); listeners.forEach((f) => f(state)); };
    // Views keep a reference to `state`, so replace its contents instead of the object itself.
    const replace = (next) => { Object.keys(state).forEach((k) => delete state[k]); Object.assign(state, next); };
    return {
      get state() { return state; },
      save,
      onChange(f) { listeners.push(f); },
      today() { return state.days[dayKey()] || 0; },
      streak() { return streak(state.days, state.settings.dailyGoal); },
      addXp(n) { state.xp += n; const k = dayKey(); state.days[k] = (state.days[k] || 0) + n; },
      recordStep(key, stars) { const p = state.progress.lessons; p[key] = Math.max(p[key] || 0, stars); },
      noteWrong(id) { state.weak[id] = (state.weak[id] || 0) + 1; },
      noteRight(id) { if (state.weak[id]) { state.weak[id] = Math.max(0, state.weak[id] - 1); if (!state.weak[id]) delete state.weak[id]; } },
      markSeen(ids) { ids.forEach((id) => { state.seen[id] = 1; }); },
      exportJSON() { return JSON.stringify(state, null, 2); },
      importJSON(text) {
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object' || !parsed.progress || typeof parsed.progress.lessons !== 'object') throw new Error('This file is not a saved Ivrit progress file.');
        replace(normalize(merge(DEFAULTS(), parsed))); state.onboarded = true; save();
      },
      // Fold in progress saved elsewhere (another device) without losing anything either side has.
      mergeRemote(remote) {
        if (!remote || typeof remote !== 'object' || !remote.progress) return false;
        replace(combine(state, normalize(merge(DEFAULTS(), remote)))); save(); return true;
      },
      reset() { replace(DEFAULTS()); save(); }
    };
  }

  const api = { KEY, DEFAULTS, dayKey, addDays, streak, combine, createStore };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HebStore = api;
})(typeof self !== 'undefined' ? self : this);
