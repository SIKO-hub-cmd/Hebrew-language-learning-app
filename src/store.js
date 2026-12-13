/* Saved progress. Lives in the browser's localStorage; nothing leaves the device. */
(function (root) {
  const KEY = 'ivrit.v1';

  const DEFAULTS = () => ({
    v: 1,
    onboarded: false,
    name: '',
    settings: { nikud: true, translit: true, dailyGoal: 20, rate: 0.85 },
    progress: { lessons: {}, startUnit: 0 },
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
    out.name = a.name || b.name || '';
    out.settings = Object.assign({}, b.settings, a.settings);
    const keys = new Set([...Object.keys(a.progress.lessons), ...Object.keys(b.progress.lessons)]);
    keys.forEach((k) => { out.progress.lessons[k] = Math.max(a.progress.lessons[k] || 0, b.progress.lessons[k] || 0); });
    out.progress.startUnit = Math.min(a.progress.startUnit || 0, b.progress.startUnit || 0);
    out.xp = Math.max(a.xp || 0, b.xp || 0);
    new Set([...Object.keys(a.days), ...Object.keys(b.days)]).forEach((d) => { out.days[d] = Math.max(a.days[d] || 0, b.days[d] || 0); });
    new Set([...Object.keys(a.weak), ...Object.keys(b.weak)]).forEach((id) => { out.weak[id] = Math.max(a.weak[id] || 0, b.weak[id] || 0); });
    out.seen = Object.assign({}, b.seen, a.seen);
    return out;
  }

  function createStore(storage) {
    let mem = null;
    const read = () => { try { return storage ? storage.getItem(KEY) : mem; } catch { return mem; } };
    const write = (s) => { try { if (storage) storage.setItem(KEY, s); else mem = s; } catch { mem = s; } };
    let state;
    try { state = merge(DEFAULTS(), JSON.parse(read() || 'null')); } catch { state = DEFAULTS(); }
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
        replace(merge(DEFAULTS(), parsed)); state.onboarded = true; save();
      },
      // Fold in progress saved elsewhere (another device) without losing anything either side has.
      mergeRemote(remote) {
        if (!remote || typeof remote !== 'object' || !remote.progress) return false;
        replace(combine(state, merge(DEFAULTS(), remote))); save(); return true;
      },
      reset() { replace(DEFAULTS()); save(); }
    };
  }

  const api = { KEY, DEFAULTS, dayKey, addDays, streak, combine, createStore };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HebStore = api;
})(typeof self !== 'undefined' ? self : this);
