/* Ivrit — the interface. Plain DOM, no framework, no build step needed to run. */
(function () {
  const E = window.HebEngine;
  // Upgrade older saves: placement used to be a unit index, and there was no goal or time-per-day.
  const normalize = (st) => {
    const p = st.progress;
    if ('startUnit' in p) { p.startLevel = p.startUnit ? ((E.UNITS[p.startUnit] || {}).level || 0) : 0; delete p.startUnit; }
    if (!st.planned) {
      const near = E.PACES.reduce((best, x) => (Math.abs(x.goalXp - st.settings.dailyGoal) < Math.abs(best.goalXp - st.settings.dailyGoal) ? x : best));
      st.pace = near.id;
    }
    return st;
  };
  const store = window.HebStore.createStore((() => { try { return window.localStorage; } catch { return null; } })(), normalize);
  const S = store.state;
  let plan = E.makePlan(S.goal);
  const pace = () => E.paceById(S.pace);
  // The path for the learner's goal, and the lesson length for their time per day.
  const lessonOpts = () => ({ canListen: Speech.available, length: pace().length, mix: plan.goal.mix });
  const lessonMinutes = () => E.LESSON_MINUTES[pace().length];
  function setPlan(goalId, paceId) {
    S.goal = goalId; S.pace = paceId; S.planned = true; S.settings.dailyGoal = pace().goalXp;
    plan = E.makePlan(S.goal); store.save();
  }
  const $app = document.getElementById('app');
  const $sr = document.getElementById('sr');

  // ── tiny DOM helper ──────────────────────────────────────────
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs && typeof attrs === 'object' && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (k === 'text') el.textContent = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    } else if (attrs != null) kids.unshift(attrs);
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
    return el;
  }
  const say = (msg) => { $sr.textContent = ''; setTimeout(() => { $sr.textContent = msg; }, 30); };
  const toast = (msg) => {
    const t = h('div', { class: 'toast', role: 'status' }, msg);
    document.body.append(t); setTimeout(() => t.remove(), 3200);
  };

  // In-page replacement for confirm(), which embedded/sandboxed hosts silently block.
  function ask(message, okLabel = 'OK', danger = false) {
    return new Promise((resolve) => {
      const done = (v) => { dlg.remove(); document.removeEventListener('keydown', onKey); resolve(v); };
      const onKey = (e) => { if (e.key === 'Escape') done(false); };
      const ok = h('button', { class: 'btn ' + (danger ? 'danger' : 'primary'), onclick: () => done(true) }, okLabel);
      const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) done(false); } },
        h('div', { class: 'dialog card', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': message }, h('p', { class: 'ask' }, message),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => done(false) }, 'Cancel'), ok)));
      document.body.append(dlg); document.addEventListener('keydown', onKey); ok.focus();
    });
  }

  // ── Hebrew text display ──────────────────────────────────────
  // Letters and vowel signs always keep their points; words follow the "vowel points" setting.
  function heSpan(item, cls = '') {
    const text = item.kind === 'words' && !S.settings.nikud ? E.stripNikud(item.he) : item.he;
    return h('span', { class: 'he ' + cls, lang: 'he', dir: 'rtl' }, text);
  }
  const heText = (item) => (item.kind === 'words' && !S.settings.nikud ? E.stripNikud(item.he) : item.he);
  const trSpan = (item, cls = '') => (S.settings.translit ? h('span', { class: 'tr ' + cls }, item.tr) : null);

  // ── Speech ───────────────────────────────────────────────────
  // Two engines: the device's own Hebrew voice (Web Speech), and a hosted Claude voice where the page runs on
  // claude.ai. Every play is checked: if the device voice doesn't actually start (no tap yet on iOS, a voice that
  // is listed but not downloaded, a browser quirk) we fall back to the Claude voice, and a tap that can't make any
  // sound says so instead of failing silently.
  const Speech = {
    voice: null,
    cloud: null,
    deviceBroken: false, // the device voice failed for a reason a tap won't fix
    unlocked: false,
    current: null,       // keep the utterance referenced: Chrome drops events of collected ones
    warned: false,
    booted: false,       // the app has drawn once (re-rendering earlier would crash)
    init() {
      if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;
      const pick = () => {
        const all = speechSynthesis.getVoices().filter((v) => /^(he|iw)\b/i.test(v.lang));
        // Prefer an on-device voice; network ones are slower and fail offline.
        this.voice = all.find((v) => v.localService) || all[0] || null;
        if (this.voice && this.booted && !player) render();
      };
      pick();
      if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', pick);
      else speechSynthesis.onvoiceschanged = pick;
      // iOS/Safari only let a page speak after speech has started inside a tap. Speak a silent blip on the
      // first tap anywhere, so later automatic playback (new-word cards, listening questions) is allowed.
      const unlock = () => {
        if (this.unlocked) return;
        this.unlocked = true;
        ['pointerdown', 'touchend', 'keydown'].forEach((ev) => document.removeEventListener(ev, unlock, true));
        if (!this.voice) return;
        try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'he-IL'; u.__blip = true; this.current = u; speechSynthesis.speak(u); } catch { /* ignore */ }
      };
      ['pointerdown', 'touchend', 'keydown'].forEach((ev) => document.addEventListener(ev, unlock, true));
    },
    get device() { return !!this.voice && !this.deviceBroken; },
    get available() { return this.device || !!this.cloud; },
    get name() { return this.device ? 'your device’s voice (' + this.voice.name + ')' : this.cloud ? 'a Claude voice' : 'none'; },

    // Play Hebrew. Resolves to { ok, engine, error }. `user`: started by a tap, so report failures.
    async play(text, { rate, user = false } = {}) {
      const clean = E.stripNikud(String(text || '')).trim();
      if (!clean) return { ok: false, error: 'nothing to say' };
      let r = { ok: false, error: this.voice ? 'your device’s Hebrew voice isn’t working' : 'no Hebrew voice on this device' };
      if (this.device) r = await this.sayDevice(clean, rate);
      if (!r.ok && this.cloud) r = await this.sayCloud(clean, rate);
      if (!r.ok && user) this.report(r);
      return r;
    },

    sayDevice(text, rate) {
      return new Promise((resolve) => {
        const ss = window.speechSynthesis;
        let settled = false, timer = null;
        const done = (r) => { if (settled) return; settled = true; clearTimeout(timer); resolve(r); };
        const go = () => {
          try {
            if (ss.paused) ss.resume(); // Chrome can get stuck paused
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'he-IL'; u.voice = this.voice; u.rate = rate || S.settings.rate;
            this.current = u;
            u.onstart = () => done({ ok: true, engine: 'device' });
            u.onerror = (e) => {
              const err = (e && e.error) || 'error';
              // Replaced by a newer play, or stopped: not a failure.
              if (err === 'interrupted' || err === 'canceled') return done({ ok: true, engine: 'device' });
              // 'not-allowed' means "no tap yet": a later tap will fix it. Anything else won't.
              if (err !== 'not-allowed') this.deviceBroken = true;
              done({ ok: false, error: err === 'not-allowed' ? 'the browser wants a tap first' : 'device voice error: ' + err });
            };
            // Some browsers (iOS in particular) neither start nor report an error: give it a moment.
            timer = setTimeout(() => {
              try { ss.cancel(); } catch { /* ignore */ }
              if (this.unlocked) this.deviceBroken = true;
              done({ ok: false, error: 'the device voice did not start' });
            }, 2500);
            ss.speak(u);
          } catch (e) { this.deviceBroken = true; done({ ok: false, error: 'device voice unavailable' }); }
        };
        // Cancelling right before speaking makes Safari drop the next sentence: only cancel real speech
        // (not the silent unlock blip), and leave a beat before speaking again.
        const busy = (ss.speaking || ss.pending) && !(this.current && this.current.__blip);
        if (busy) { try { ss.cancel(); } catch { /* ignore */ } setTimeout(go, 80); } else go();
      });
    },

    async sayCloud(text, rate) {
      const r = Math.min(1.5, Math.max(0.7, rate || S.settings.rate));
      const attempt = (opts) => Promise.resolve().then(() => this.cloud.speak(text, opts));
      try { await attempt({ language: 'he', rate: r }); return { ok: true, engine: 'cloud' }; } catch (e) {
        const code = (e && e.code) || String(e && e.message || e);
        if (code === 'not_granted') { this.cloud = null; if (!player) render(); return { ok: false, error: 'the Claude voice is turned off for this page' }; }
        if (code === 'busy') return { ok: false, error: 'the Claude voice is busy — try again in a moment' };
        if (code === 'rate_limited') return { ok: false, error: 'too many plays for now — try again shortly' };
        if (code === 'viewer_stopped') return { ok: true, engine: 'cloud' };
        // Maybe the language tag isn't accepted: let it detect the language from the Hebrew text.
        try { await attempt({ rate: r }); return { ok: true, engine: 'cloud' }; } catch (e2) {
          return { ok: false, error: 'the Claude voice failed (' + ((e2 && e2.code) || code) + ')' };
        }
      }
    },

    report(r) {
      toast('🔇 Couldn’t play sound: ' + r.error + '. ' + (this.available ? 'Tap 🔊 to try again.' : 'Profile → Test sound has details.'));
      if (!this.available && !this.warned) { this.warned = true; if (!player) render(); }
    },
    // Old name, kept for the few call sites that don't care about the result.
    say(text, rate) { this.play(text, { rate }); }
  };
  Speech.init();
  let cloud = false; // true once progress is syncing to the viewer's account
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('tts').then((t) => { if (t) { Speech.cloud = t; if (!player) render(); } }).catch(() => {});
  }
  async function initCloud() {
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const ref = db.doc('data/users/' + id + '/progress');
      const snap = await ref.get();
      if (snap.metadata && snap.metadata.fromCache) return; // not a trustworthy read; stay local-only this visit
      if (snap.exists) { const d = snap.data(); if (d && d.json) store.mergeRemote(JSON.parse(d.json)); }
      cloud = true;
      let timer = null;
      const push = () => { clearTimeout(timer); timer = setTimeout(() => { ref.set({ json: JSON.stringify(S), updated: Date.now() }).catch(() => {}); }, 1500); };
      store.onChange(push); push();
      if (!player) render();
    } catch { /* sync is a bonus: the app keeps working from this browser */ }
  }
  if (window.claude && typeof window.claude.use === 'function') initCloud();
  const speakBtn = (item, cls = '') => (Speech.available && E.canSpeak(item)
    ? h('button', { class: 'icon-btn ' + cls, type: 'button', 'aria-label': 'Play pronunciation', onclick: (e) => { e.stopPropagation(); Speech.play(item.speak, { user: true }); } }, '🔊')
    : null);

  // ── Navigation ───────────────────────────────────────────────
  let route = 'learn';
  let player = null; // active lesson, if any
  function go(r) { route = r; render(); window.scrollTo(0, 0); }

  function render() {
    if (plan.goal.id !== S.goal) plan = E.makePlan(S.goal); // progress was replaced (restore/sync)
    $app.textContent = '';
    if (player) { $app.append(playerView()); return; }
    if (!S.onboarded) { $app.append(welcomeView()); return; }
    $app.append(topBar(), h('main', { id: 'view', tabindex: '-1' }, { learn: learnView, letters: lettersView, practice: practiceView, profile: profileView }[route]()));
  }
  store.onChange(() => { /* views re-render explicitly */ });

  function topBar() {
    const goal = S.settings.dailyGoal, today = store.today();
    const pct = Math.min(100, Math.round((today / goal) * 100));
    const lvl = plan.currentLevel(S.progress);
    const nav = [['learn', 'Learn', '🧭'], ['letters', 'Letters', 'א'], ['practice', 'Practice', '🎯'], ['profile', 'Profile', '👤']];
    return h('header', { class: 'top' },
      h('div', { class: 'brand' }, h('span', { class: 'he brand-he', lang: 'he', dir: 'rtl' }, 'עברית'), h('span', { class: 'brand-en' }, 'Ivrit')),
      h('nav', { 'aria-label': 'Main' }, nav.map(([id, name, ic]) => h('button', { class: 'nav-btn' + (route === id ? ' on' : ''), 'aria-current': route === id ? 'page' : null, onclick: () => go(id) }, h('span', { class: 'nav-ic', 'aria-hidden': 'true' }, ic), name))),
      h('div', { class: 'stats', 'aria-label': 'Your stats' },
        h('span', { class: 'chip', title: 'Days in a row you reached your daily goal' }, '🔥 ', h('b', store.streak()), ' day streak'),
        h('span', { class: 'chip', title: 'Total experience points' }, '⭐ ', h('b', S.xp), ' XP'),
        h('span', { class: 'chip goal', title: 'Today’s progress toward your daily goal' },
          h('span', { class: 'bar' }, h('span', { class: 'bar-fill', style: `width:${pct}%` })), h('span', `${Math.min(today, goal)}/${goal} XP today`)),
        h('span', { class: 'chip lvl' }, lvl.code)));
  }

  // ── Goal & time-per-day picker ───────────────────────────────
  // Returns { el, get() }. `onChange` fires whenever either choice changes.
  function planFields(initial, onChange) {
    let goal = initial.goal, paceId = initial.pace;
    const preview = h('p', { class: 'preview', role: 'status', 'aria-live': 'polite' });
    const show = () => {
      const c = E.makePlan(goal).counts(), pc = E.paceById(paceId), g = E.goalById(goal);
      const bits = [`${c.required} units on your path`];
      if (c.optional) bits.push(`${c.optional} marked optional`);
      if (c.goalUnits) bits.push(`${c.goalUnits} extra for “${g.title}”`);
      preview.textContent = `Your plan: ${bits.join(', ')}. Lessons take about ${E.LESSON_MINUTES[pc.length]} minutes; daily target ${pc.goalXp} XP.`;
      onChange && onChange({ goal, pace: paceId });
    };
    const radio = (name, value, checked, title, hint, onpick) => h('label', { class: 'choice' },
      h('input', { type: 'radio', name, value, checked, onchange: () => { onpick(); show(); } }), h('span', h('b', title), h('small', hint)));
    const el = h('div', { class: 'plan-fields' },
      h('h2', 'What do you want to achieve with Hebrew?'),
      h('div', { class: 'choices' }, E.GOALS.map((g) => radio('goal', g.id, g.id === goal, g.emoji + ' ' + g.title, g.blurb, () => { goal = g.id; }))),
      h('h2', 'How much time can you give each day?'),
      h('div', { class: 'choices' }, E.PACES.map((p) => radio('pace', p.id, p.id === paceId, `${p.name} · ${p.minutes} min a day`,
        `${{ quick: 'Short, focused lessons', standard: 'Standard-length lessons', deep: 'Longer lessons with extra practice' }[p.length]} · ${p.goalXp} XP daily target`, () => { paceId = p.id; }))),
      preview);
    show();
    return { el, get: () => ({ goal, pace: paceId }) };
  }

  function planDialog() {
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const fields = planFields({ goal: S.goal, pace: S.pace });
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card wide scroll', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Your goal and time' },
        fields.el,
        h('p', { class: 'note' }, 'Changing your plan keeps everything you’ve completed. Units are reordered and extra ones for your goal appear.'),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: close }, 'Cancel'),
          h('button', { class: 'btn primary', onclick: () => { const v = fields.get(); setPlan(v.goal, v.pace); close(); toast('Plan updated.'); render(); } }, 'Save plan'))));
    document.body.append(dlg); document.addEventListener('keydown', onKey);
  }

  // ── Welcome / placement ──────────────────────────────────────
  function welcomeView() {
    let start = 0, name = '', chosen = { goal: S.goal, pace: S.pace };
    const choices = [
      ['I’m brand new to Hebrew', 'Start with the alphabet and read your first words.', 0],
      ['I can read the letters', 'Skip the Alef-Bet; start with greetings and basics (A1).', 1],
      ['I know some everyday Hebrew', 'Start at A2 — shopping, routines, the past and future.', 2],
      ['I can hold a simple conversation', 'Start at B1 — work, travel, opinions (no vowel points).', 3]
    ];
    const opts = choices.map(([t, d, lvl], i) => h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'start', value: lvl, checked: i === 0, onchange: () => { start = lvl; } }), h('span', h('b', t), h('small', d))));
    const fields = planFields(chosen, (v) => { chosen = v; });
    return h('main', { class: 'welcome', id: 'view' },
      h('div', { class: 'hero' }, h('div', { class: 'he hero-he', lang: 'he', dir: 'rtl' }, 'שלום!'), h('h1', 'Learn Hebrew'), h('p', 'Lessons built around what you want to do with Hebrew — from the alphabet to advanced — with vowel points, transliteration and audio. Free, private, and it works offline.')),
      h('form', { class: 'card form', onsubmit: (e) => {
        e.preventDefault();
        S.name = name.trim().slice(0, 30); S.progress.startLevel = start; S.onboarded = true;
        setPlan(chosen.goal, chosen.pace); render(); window.scrollTo(0, 0);
      } },
        fields.el,
        h('h2', 'Where are you starting?'), h('div', { class: 'choices' }, opts),
        h('label', { class: 'field' }, h('span', 'What should we call you? (optional)'), h('input', { type: 'text', maxlength: '30', autocomplete: 'given-name', oninput: (e) => { name = e.target.value; } })),
        h('button', { class: 'btn primary big', type: 'submit' }, 'Build my plan'),
        h('p', { class: 'fine' }, 'You can change your goal and time any time. Progress is saved only in this browser.')));
  }

  // ── Learn path ───────────────────────────────────────────────
  function learnView() {
    const cur = plan.currentUnit(S.progress);
    const wrap = h('div', { class: 'page' });
    if (cur) {
      const step = [0, 1, 'cp'].find((s) => !plan.stepState(S.progress, cur, s).done);
      const stepName = step === 'cp' ? 'Checkpoint' : 'Lesson ' + (step + 1);
      wrap.append(h('section', { class: 'next card' },
        h('div', { class: 'next-ic', 'aria-hidden': 'true', lang: 'he' }, cur.emoji),
        h('div', { class: 'next-txt' }, h('small', (S.name ? S.name + ', up' : 'Up') + ' next'), h('h2', cur.title), h('p', `${stepName} · about ${lessonMinutes() * (step === 'cp' ? 1.5 : 1)} min · ${cur.blurb}`)),
        h('button', { class: 'btn primary', onclick: () => startStep(cur, step) }, 'Continue')));
    } else {
      wrap.append(h('section', { class: 'next card' }, h('div', { class: 'next-txt' }, h('h2', 'You finished the whole course! 🎉'), h('p', 'Keep it fresh with Practice, or replay any lesson below.'))));
    }
    wrap.append(h('button', { class: 'plan-chip', type: 'button', onclick: planDialog, title: 'Change your goal and time per day' },
      h('span', { class: 'plan-g' }, plan.goal.emoji + ' ' + plan.goal.title), h('span', { class: 'plan-t' }, pace().minutes + ' min a day'), h('span', { class: 'plan-c' }, 'Change')));
    if (!S.planned) wrap.append(h('section', { class: 'card nudge' }, h('h2', 'Make this course yours'), h('p', 'Tell us what you want to achieve with Hebrew and how long you can study each day. We’ll reorder the units, add some just for your goal, and set the lesson length.'),
      h('button', { class: 'btn primary', onclick: planDialog }, 'Choose my goal')));
    if (!Speech.available) wrap.append(h('p', { class: 'note-bar' }, (Speech.voice ? 'ℹ️ This device’s Hebrew voice isn’t playing' : 'ℹ️ No Hebrew voice was found on this device') + ', so listening exercises are switched off. Everything else works. (Chrome, Edge and Safari on most phones and computers have one.)'));
    for (const lv of E.LEVELS) {
      const units = plan.path.filter((u) => u.level === lv.n);
      if (!units.length) continue;
      const done = units.filter((u) => plan.unitDone(S.progress, u)).length;
      wrap.append(h('section', { class: 'level' },
        h('h2', { class: 'level-h' }, h('span', { class: 'lv-code' }, lv.code), lv.name, h('small', `${done}/${units.length} units`)),
        h('div', { class: 'units' }, units.map(unitCard))));
    }
    return wrap;
  }

  function unitCard(unit) {
    const locked = !plan.unitUnlocked(S.progress, unit);
    const tiles = [0, 1, 'cp'].map((s) => {
      const st = plan.stepState(S.progress, unit, s);
      const name = s === 'cp' ? 'Checkpoint' : 'Lesson ' + (s + 1);
      const stars = st.locked ? '' : '★'.repeat(st.stars) + '☆'.repeat(3 - st.stars);
      return h('button', { class: 'tile' + (st.done ? ' done' : '') + (s === 'cp' ? ' cp' : ''), disabled: st.locked, 'aria-label': `${unit.title}, ${name}${st.locked ? ', locked' : st.done ? ', ' + st.stars + ' stars' : ''}`, onclick: () => startStep(unit, s) },
        h('span', { class: 'tile-n' }, st.locked ? '🔒' : s === 'cp' ? '🏁' : String(s + 1)),
        h('span', { class: 'tile-l' }, name),
        h('span', { class: 'tile-s', 'aria-hidden': 'true' }, st.skipped ? 'skipped' : stars));
    });
    const tag = unit.goal ? h('span', { class: 'tag goal' }, '🎯 Made for your goal') : unit.core && plan.goal.id !== 'general' ? h('span', { class: 'tag core' }, '★ Key for your goal') : unit.optional ? h('span', { class: 'tag opt' }, 'Optional — won’t hold you up') : null;
    return h('article', { class: 'unit' + (locked ? ' locked' : '') + (unit.optional ? ' optional' : '') },
      h('div', { class: 'unit-h' }, h('span', { class: 'unit-ic', 'aria-hidden': 'true', lang: 'he' }, unit.emoji), h('div', h('h3', unit.title), h('p', unit.blurb), tag)),
      h('div', { class: 'tiles' }, tiles));
  }

  // ── Letters reference ────────────────────────────────────────
  function lettersView() {
    const groups = [['Letters', ['l1', 'l2', 'l3']], ['Vowel signs', ['l4']]];
    const wrap = h('div', { class: 'page' },
      h('section', { class: 'card tips' }, h('h2', 'How Hebrew is written'), h('ul',
        h('li', h('b', 'Right to left. '), 'Lines start on the right and run left. Books open from what English-speakers call the back.'),
        h('li', h('b', 'No capitals. '), 'Each letter has one form — except five that change shape at the end of a word (ך ם ן ף ץ).'),
        h('li', h('b', 'Vowels are tiny. '), 'Dots and dashes under the letters. Everyday Hebrew leaves most of them out, so you learn to read without them (switch them off in Profile).'),
        h('li', h('b', 'Some letters share a sound. '), 'ט and ת both say “t”; כּ and ק both say “k”; ס and שׂ both say “s”; and א and ע are both silent for most speakers.'))));
    for (const [title, ids] of groups) {
      const items = ids.flatMap((id) => E.unitById(id).items);
      wrap.append(h('section', { class: 'level' }, h('h2', { class: 'level-h' }, title),
        h('div', { class: 'letter-grid' }, items.map((it) => h('button', { class: 'letter', onclick: () => letterDialog(it) },
          h('span', { class: 'he big-he', lang: 'he', dir: 'rtl' }, it.he), h('span', { class: 'letter-n' }, it.tr))))));
    }
    return wrap;
  }
  function letterDialog(it) {
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card', role: 'dialog', 'aria-modal': 'true', 'aria-label': it.tr },
        h('div', { class: 'he huge-he', lang: 'he', dir: 'rtl' }, it.he),
        h('h2', it.kind === 'letters' ? it.tr : it.tr.toUpperCase()), h('p', { class: 'sound' }, it.en), it.note ? h('p', { class: 'note' }, it.note) : null,
        h('div', { class: 'row' }, speakBtn(it, 'labelled'), h('button', { class: 'btn', onclick: close }, 'Close'))));
    document.body.append(dlg); document.addEventListener('keydown', onKey); dlg.querySelector('.btn').focus();
  }

  // ── Practice ─────────────────────────────────────────────────
  function practiceView() {
    const ids = E.UNITS.filter((u) => u.items.some((it) => S.seen[it.id])).map((u) => u.id);
    const weak = Object.entries(S.weak).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id]) => E.ITEM_BY_ID[id]).filter(Boolean);
    return h('div', { class: 'page' },
      h('section', { class: 'card' }, h('h2', 'Practice'), h('p', 'A mixed set of questions from everything you’ve learned so far. Words you’ve missed come up more often.'),
        ids.length ? h('button', { class: 'btn primary big', onclick: () => startPractice(ids) }, 'Start practice') : h('p', { class: 'note' }, 'Finish your first lesson to unlock practice.')),
      weak.length ? h('section', { class: 'card' }, h('h2', 'Tricky for you'), h('ul', { class: 'weak' }, weak.map((it) => h('li', heSpan(it, 'weak-he'), h('span', { class: 'weak-m' }, it.kind === 'words' ? it.en : it.tr + ' — ' + it.en)))) ) : null);
  }

  // ── Profile & settings ───────────────────────────────────────
  function profileView() {
    const lessons = Object.keys(S.progress.lessons).length;
    const words = Object.keys(S.seen).length;
    const stat = (n, l) => h('div', { class: 'stat' }, h('b', n), h('span', l));
    const toggle = (label, hint, key) => h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: S.settings[key], onchange: (e) => { S.settings[key] = e.target.checked; store.save(); } }), h('span', h('b', label), h('small', hint)));
    return h('div', { class: 'page' },
      h('section', { class: 'card' }, h('h2', S.name ? S.name + '’s progress' : 'Your progress'),
        h('div', { class: 'stats-grid' }, stat(plan.currentLevel(S.progress).code, 'current level'), stat(S.xp, 'total XP'), stat(store.streak(), 'day streak'), stat(lessons, 'lessons & checkpoints'), stat(words, 'words & letters met'))),
      h('section', { class: 'card' }, h('h2', 'Your plan'),
        h('p', plan.goal.emoji + ' ', h('b', plan.goal.title), ' · ' + pace().minutes + ' minutes a day'),
        h('p', { class: 'note' }, `Lessons take about ${lessonMinutes()} minutes. Daily target: ${pace().goalXp} XP. ${{ listen: 'Your exercises lean towards listening.', read: 'Your exercises lean towards reading Hebrew script.', write: 'Your exercises lean towards building and typing Hebrew.', balanced: 'You get an even mix of exercises.' }[plan.goal.mix]}`),
        h('button', { class: 'btn', onclick: planDialog }, 'Change goal or time')),
      h('section', { class: 'card' }, h('h2', 'Settings'),
        toggle('Vowel points (nikud)', 'The dots and dashes under letters. Turn off to read Hebrew as it appears in newspapers.', 'nikud'),
        toggle('Transliteration', 'Show the sound in English letters under Hebrew.', 'translit'),
        h('label', { class: 'field' }, h('span', 'Speech speed'), h('select', { onchange: (e) => { S.settings.rate = +e.target.value; store.save(); } }, [[0.6, 'Slow'], [0.85, 'Normal'], [1.05, 'Fast']].map(([r, n]) => h('option', { value: r, selected: r === S.settings.rate }, n)))),
        h('label', { class: 'field' }, h('span', 'Your name'), h('input', { type: 'text', value: S.name, maxlength: '30', onchange: (e) => { S.name = e.target.value.trim().slice(0, 30); store.save(); render(); } })),
        soundTest()),
      h('section', { class: 'card' }, h('h2', 'Your data'), h('p', cloud ? 'Your progress is saved in this browser and synced to your account, so it follows you between devices.' : 'Everything is stored in this browser only. Save a backup to move to another device.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: backupDialog }, 'Backup & restore'),
          h('button', { class: 'btn danger', onclick: async () => { if (await ask('Erase all progress and start over?', 'Erase everything', true)) { store.reset(); route = 'learn'; render(); } } }, 'Start over'))));
  }

  function soundTest() {
    const status = h('p', { class: 'note', role: 'status', 'aria-live': 'polite' }, Speech.available ? 'Audio: ' + Speech.name + '.' : 'No Hebrew voice found on this device' + (window.claude ? ' and the Claude voice isn’t available here' : '') + ', so listening exercises are off.');
    const btn = h('button', { class: 'btn', type: 'button', onclick: async () => {
      btn.disabled = true; status.textContent = 'Playing “שלום, מה נשמע?” with ' + Speech.name + '…';
      const r = await Speech.play('שלום, מה נשמע?', { user: false });
      btn.disabled = false;
      status.textContent = r.ok
        ? '✓ Sound started (' + (r.engine === 'cloud' ? 'Claude voice' : 'device voice') + '). If you heard nothing, turn the volume up and check your phone isn’t on silent.'
        : '✗ No sound: ' + r.error + '. ' + (Speech.available ? 'Try again — the other voice will be used.' : 'Listening exercises are off; everything else works.');
    } }, '🔊 Test sound');
    return h('div', { class: 'sound-test' }, btn, status);
  }

  function backupDialog() {
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const box = h('textarea', { class: 'backup', rows: '7', spellcheck: 'false', 'aria-label': 'Backup text' });
    box.value = store.exportJSON();
    const restore = (text) => { try { store.importJSON(text); close(); toast('Progress restored.'); render(); } catch (err) { toast(err.message === 'nope' ? 'That is not a backup.' : (err instanceof SyntaxError ? 'That text is not a backup.' : err.message)); } };
    const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async (e) => { const f = e.target.files[0]; if (f) restore(await f.text()); } });
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card wide', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Backup and restore' },
        h('h2', 'Backup & restore'),
        h('p', { class: 'note' }, 'To save: copy this text somewhere safe. To restore: paste a saved backup over it and press Restore.'),
        box,
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: async () => { try { await navigator.clipboard.writeText(box.value); toast('Copied.'); } catch { box.select(); toast('Press copy on your keyboard to copy the selected text.'); } } }, 'Copy'),
          h('button', { class: 'btn', onclick: () => { const a = h('a', { href: URL.createObjectURL(new Blob([box.value], { type: 'application/json' })), download: 'ivrit-progress.json' }); document.body.append(a); a.click(); a.remove(); } }, 'Download file'),
          h('button', { class: 'btn primary', onclick: () => restore(box.value) }, 'Restore'),
          h('button', { class: 'btn', onclick: () => file.click() }, 'Choose file…'), file,
          h('button', { class: 'btn', onclick: close }, 'Close'))));
    document.body.append(dlg); document.addEventListener('keydown', onKey);
  }

  // ── Starting a session ───────────────────────────────────────
  function startStep(unit, step) {
    const opts = lessonOpts();
    const exercises = step === 'cp' ? E.checkpointExercises(unit, opts) : E.lessonExercises(unit, step, opts);
    player = newPlayer(exercises, { title: unit.title, unit, step, key: E.keyOf(unit.id, step) });
    render();
  }
  function startPractice(unitIds) {
    const exercises = E.practiceExercises(unitIds, S.weak, lessonOpts());
    player = newPlayer(exercises, { title: 'Practice', practice: true });
    render();
  }
  function newPlayer(exercises, meta) {
    return { meta, queue: exercises.slice(), i: 0, focus: 5, mistakes: 0, answered: 0, correct: 0, retried: new Set(), state: 'idle', result: null, started: Date.now(), touched: new Set(), missed: new Set() };
  }

  // ── Lesson player ────────────────────────────────────────────
  function playerView() {
    const p = player;
    if (p.result) return resultView(p);
    const ex = p.queue[p.i];
    const total = p.queue.length;
    const root = h('div', { class: 'player' });
    const body = h('div', { class: 'ex-body' });
    const footer = h('footer', { class: 'ex-foot' });
    root.append(
      h('div', { class: 'p-top' },
        h('button', { class: 'icon-btn', 'aria-label': 'Quit lesson', onclick: async () => { if (p.i === 0 || await ask('Quit this lesson? Your progress in it will be lost.', 'Quit', true)) { player = null; render(); } } }, '✕'),
        h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(p.i) }, h('div', { class: 'progress-fill', style: `width:${Math.round((p.i / total) * 100)}%` })),
        h('div', { class: 'pips', role: 'img', 'aria-label': `${p.focus} of 5 focus left` }, Array.from({ length: 5 }, (_, k) => h('span', { class: 'pip' + (k < p.focus ? ' on' : '') })))),
      body, footer);
    drawExercise(ex, body, footer);
    return root;
  }

  function drawExercise(ex, body, footer) {
    const p = player;
    const handlers = { card: exCard, mc: exMc, listen: exListen, build: exBuild, type: exType, match: exMatch };
    const api = handlers[ex.type](ex, body);
    // api: { check(): {ok, typo?, answer?}|null, ready(): bool, onReady(cb), auto }
    const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'assertive' });
    const btn = h('button', { class: 'btn primary big', type: 'button' }, ex.type === 'card' ? 'Got it' : 'Check');
    footer.append(fb, btn);
    btn.disabled = ex.type !== 'card' && !(api.ready && api.ready());
    api.onReady && api.onReady((r) => { if (p.state === 'idle') btn.disabled = !r; });
    p.state = 'idle';

    const advance = () => {
      p.i++;
      if (p.i >= p.queue.length) return finish();
      render();
    };
    const submit = () => {
      if (p.state === 'checked') return advance();
      if (btn.disabled) return;
      if (ex.type === 'card') { p.touched.add(ex.item.id); return advance(); }
      const r = api.check();
      if (!r) return;
      if (r.quiet) { if (p.focus === 0) return finish(); return advance(); }
      p.state = 'checked';
      p.answered++;
      footer.classList.add(r.ok ? 'good' : 'bad');
      const item = ex.item || null;
      if (r.ok) {
        p.correct++; if (item && ex.type !== 'match') { store.noteRight(item.id); }
        fb.append(h('b', r.typo ? 'Right — watch the spelling' : pick(['Correct!', 'Nice!', 'Well done!', 'Yes!'])));
        if (r.typo) fb.append(h('span', ' It’s ' + item.tr + '.'));
        say('Correct');
      } else {
        p.mistakes++; p.focus = Math.max(0, p.focus - 1);
        if (item && ex.type !== 'match') { store.noteWrong(item.id); p.missed.add(item.id); }
        const shown = item ? h('span', { class: 'ans' }, heSpan(item), item.kind === 'words' ? ' — ' + item.en : ' — ' + item.tr) : null;
        fb.append(h('b', 'Not quite. '), item ? h('span', 'Answer: ') : null, shown);
        // Give the learner a second go at what they missed, later in the same lesson.
        if (item && !p.retried.has(item.id) && ex.type !== 'match') { p.retried.add(item.id); p.queue.push(retryOf(ex)); }
        say('Not quite. The answer is ' + (item ? item.tr : ''));
      }
      if (item && ex.type !== 'match') p.touched.add(item.id);
      if (item && E.canSpeak(item) && Speech.available && ex.type !== 'listen') Speech.play(item.speak);
      btn.textContent = 'Continue'; btn.disabled = false; btn.focus();
      if (p.focus === 0) { btn.textContent = 'See results'; p.outOfFocus = true; }
    };
    btn.addEventListener('click', () => { if (p.outOfFocus && p.state === 'checked') return finish(); submit(); });
    api.submit = submit;
    // Keyboard: Enter checks / continues. Number keys pick options.
    const onKey = (e) => {
      if (!document.body.contains(btn)) { document.removeEventListener('keydown', onKey); return; }
      const a = document.activeElement, tag = a ? a.tagName : '';
      if (e.key === 'Enter') {
        if (tag === 'BUTTON') return; // buttons handle Enter natively
        e.preventDefault(); btn.click();
      } else if (/^[1-9]$/.test(e.key) && api.pickIndex && p.state === 'idle' && tag !== 'INPUT') api.pickIndex(+e.key - 1);
    };
    document.addEventListener('keydown', onKey);
  }
  const mc = (item, dir) => ({ type: 'mc', dir, item, options: E.shuffle([item, ...E.distractors(item, dir === 'pick' ? (it) => it.he : E.label, Math.random)], Math.random) });
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function retryOf(ex) {
    // A fresh multiple-choice on the same item (a typing/building slip becomes an easier recognise-it question).
    const item = ex.item;
    return { type: 'mc', dir: ex.dir || 'show', item, options: E.shuffle([item, ...E.distractors(item, ex.dir === 'pick' ? (it) => it.he : E.label, Math.random)], Math.random) };
  }

  // Prompt wording depends on what is being asked about.
  const askShow = (item) => ({ words: 'What does this mean?', letters: 'What is this letter called?', syllables: 'What sound does this make?' }[item.kind]);
  const askPick = (item) => ({ words: 'Which one means', letters: 'Which letter is called', syllables: 'Which one sounds like' }[item.kind]);

  function exCard(ex, body) {
    const it = ex.item;
    body.append(h('p', { class: 'kicker' }, it.kind === 'words' ? 'New word' : it.kind === 'letters' ? 'New letter' : 'New vowel sign'),
      h('div', { class: 'big-card' },
        heSpan(it, 'huge-he'),
        it.kind === 'words' ? trSpan(it, 'tr-big') : h('span', { class: 'tr tr-big' }, it.tr),
        h('div', { class: 'meaning' }, it.en),
        it.note ? h('p', { class: 'note' }, it.note) : null,
        speakBtn(it, 'labelled')));
    if (Speech.available && E.canSpeak(it)) Speech.play(it.speak);
    return { ready: () => true };
  }

  function optionButtons(ex, body, render1, onSelect) {
    let sel = -1; const btns = [];
    const list = h('div', { class: 'options', role: 'radiogroup' });
    ex.options.forEach((o, i) => {
      const b = h('button', { class: 'opt', type: 'button', role: 'radio', 'aria-checked': 'false', onclick: () => choose(i) }, h('span', { class: 'opt-k', 'aria-hidden': 'true' }, String(i + 1)), render1(o));
      btns.push(b); list.append(b);
    });
    let readyCb = null;
    function choose(i) {
      if (player.state !== 'idle') return;
      sel = i; btns.forEach((b, k) => { b.classList.toggle('sel', k === i); b.setAttribute('aria-checked', String(k === i)); });
      onSelect && onSelect(ex.options[i]); readyCb && readyCb(true);
    }
    body.append(list);
    return {
      pickIndex: (i) => { if (i < ex.options.length) choose(i); },
      ready: () => sel >= 0,
      onReady: (cb) => { readyCb = cb; },
      check() {
        const ok = ex.options[sel].id === ex.item.id;
        btns.forEach((b, k) => { if (ex.options[k].id === ex.item.id) b.classList.add('right'); else if (k === sel) b.classList.add('wrong'); b.disabled = true; });
        return { ok };
      }
    };
  }

  function exMc(ex, body) {
    const it = ex.item;
    if (ex.dir === 'show') {
      body.append(h('p', { class: 'kicker' }, askShow(it)), h('div', { class: 'prompt-card' }, heSpan(it, 'huge-he'), it.kind === 'words' ? trSpan(it, 'tr-big') : null, speakBtn(it)));
      return optionButtons(ex, body, (o) => h('span', { class: 'opt-t' }, E.label(o)));
    }
    body.append(h('p', { class: 'kicker' }, askPick(it)), h('div', { class: 'prompt-card' }, h('span', { class: 'prompt-en' }, '“' + E.label(it) + '”')));
    return optionButtons(ex, body, (o) => h('span', { class: 'opt-t he-opt' }, heSpan(o, 'opt-he'), o.kind === 'words' ? trSpan(o, 'opt-tr') : null));
  }

  function exListen(ex, body) {
    const it = ex.item;
    body.append(h('p', { class: 'kicker' }, 'Tap what you hear'),
      h('div', { class: 'prompt-card' }, h('button', { class: 'listen-btn', type: 'button', 'aria-label': 'Play the audio', onclick: () => Speech.play(it.speak, { user: true }) }, '🔊'),
        h('button', { class: 'link', type: 'button', onclick: () => Speech.play(it.speak, { rate: 0.7, user: true }) }, '🐢 Slower'),
        h('button', { class: 'link', type: 'button', onclick: () => { player.queue[player.i] = mc(it, 'show'); render(); } }, 'Can’t listen now? Show me the word')));
    Speech.play(it.speak);
    return optionButtons(ex, body, (o) => h('span', { class: 'opt-t he-opt' }, heSpan(o, 'opt-he'), trSpan(o, 'opt-tr')));
  }

  function exBuild(ex, body) {
    const it = ex.item;
    const answer = []; // bank keys, in order
    const bankEl = h('div', { class: 'bank', dir: 'rtl' });
    const ansEl = h('div', { class: 'answer-line', dir: 'rtl', 'aria-label': 'Your sentence' });
    let readyCb = null;
    const tile = (t, inAnswer) => h('button', { class: 'word-tile he', lang: 'he', type: 'button', onclick: () => { if (player.state !== 'idle') return; if (inAnswer) answer.splice(answer.indexOf(t.key), 1); else answer.push(t.key); draw(); readyCb && readyCb(answer.length > 0); } }, S.settings.nikud ? t.text : E.stripNikud(t.text));
    function draw() {
      ansEl.textContent = ''; bankEl.textContent = '';
      answer.forEach((k) => ansEl.append(tile(ex.bank.find((b) => b.key === k), true)));
      ex.bank.filter((b) => !answer.includes(b.key)).forEach((b) => bankEl.append(tile(b, false)));
    }
    draw();
    body.append(h('p', { class: 'kicker' }, 'Build this in Hebrew'), h('div', { class: 'prompt-card' }, h('span', { class: 'prompt-en' }, '“' + it.en + '”')), ansEl, bankEl,
      h('p', { class: 'hint' }, 'Tip: Hebrew reads right to left — your first word goes on the right.'));
    return {
      ready: () => answer.length > 0,
      onReady: (cb) => { readyCb = cb; },
      check() {
        const got = answer.map((k) => ex.bank.find((b) => b.key === k).text);
        const ok = got.length === ex.tokens.length && got.every((t, i) => t === ex.tokens[i]);
        ansEl.classList.add(ok ? 'right' : 'wrong');
        return { ok };
      }
    };
  }

  const HE_KEYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ך', 'ל', 'מ', 'ם', 'נ', 'ן', 'ס', 'ע', 'פ', 'ף', 'צ', 'ץ', 'ק', 'ר', 'ש', 'ת'];
  function exType(ex, body) {
    const it = ex.item;
    const words = it.kind === 'words';
    const input = h('input', { class: 'type-in', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', 'aria-label': 'Your answer', dir: 'auto', placeholder: words ? 'Hebrew letters or transliteration' : 'Type it in English letters' });
    let readyCb = null;
    input.addEventListener('input', () => readyCb && readyCb(input.value.trim().length > 0));
    const kb = words ? h('div', { class: 'kbd', dir: 'rtl' }, HE_KEYS.map((k) => h('button', { type: 'button', class: 'key he', lang: 'he', tabindex: '-1', onclick: () => { input.value += k; input.focus(); input.dispatchEvent(new Event('input')); } }, k)),
      h('button', { type: 'button', class: 'key wide', tabindex: '-1', onclick: () => { input.value += ' '; input.focus(); input.dispatchEvent(new Event('input')); } }, 'space'),
      h('button', { type: 'button', class: 'key wide', tabindex: '-1', 'aria-label': 'Backspace', onclick: () => { input.value = input.value.slice(0, -1); input.focus(); input.dispatchEvent(new Event('input')); } }, '⌫')) : null;
    const showKb = words ? h('button', { class: 'link', type: 'button', onclick: () => { kb.hidden = !kb.hidden; } }, '⌨️ Hebrew keyboard') : null;
    if (kb) kb.hidden = true;
    body.append(
      h('p', { class: 'kicker' }, words ? 'Write this in Hebrew' : it.kind === 'letters' ? 'What is this letter called?' : 'What sound does this make?'),
      h('div', { class: 'prompt-card' }, words ? h('span', { class: 'prompt-en' }, '“' + it.en + '”') : heSpan(it, 'huge-he')),
      input, showKb, kb);
    if (words) body.append(h('p', { class: 'hint' }, 'Type Hebrew letters (vowel points not needed) or the sound in English letters, like “toda”.'));
    setTimeout(() => input.focus(), 50);
    return {
      ready: () => false,
      onReady: (cb) => { readyCb = cb; },
      check() { const r = E.checkTyped(it, input.value); input.disabled = true; input.classList.add(r.ok ? 'right' : 'wrong'); return r; }
    };
  }

  function exMatch(ex, body) {
    const left = ex.items, right = ex.right;
    let selL = null, matched = 0, wrong = 0; const done = new Set();
    let readyCb = null;
    const lb = left.map((it) => h('button', { class: 'pair he-pair', type: 'button', onclick: () => pickSide('L', it, lb[left.indexOf(it)]) }, heSpan(it, 'pair-he'), it.kind === 'words' ? trSpan(it, 'opt-tr') : null));
    const rb = right.map((it) => h('button', { class: 'pair', type: 'button', onclick: () => pickSide('R', it, rb[right.indexOf(it)]) }, E.label(it)));
    function pickSide(side, it, el) {
      if (player.state !== 'idle' || done.has(it.id)) return;
      if (side === 'L') { lb.forEach((b) => b.classList.remove('sel')); selL = { it, el }; el.classList.add('sel'); return; }
      if (!selL) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 300); return; }
      if (selL.it.id === it.id) {
        done.add(it.id); matched++; selL.el.classList.remove('sel'); selL.el.classList.add('right'); el.classList.add('right'); selL.el.disabled = el.disabled = true; selL = null;
        if (matched === left.length) readyCb && readyCb(true);
      } else {
        wrong++; player.mistakes++; player.focus = Math.max(0, player.focus - 1); store.noteWrong(selL.it.id); player.missed.add(selL.it.id);
        el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 450);
        const on = [...document.querySelectorAll('.pip.on')]; if (on.length) on[on.length - 1].classList.remove('on');
        if (player.focus === 0) { player.outOfFocus = true; readyCb && readyCb(true); }
      }
    }
    body.append(h('p', { class: 'kicker' }, 'Match the pairs'), h('div', { class: 'match' }, h('div', { class: 'col' }, lb), h('div', { class: 'col' }, rb)));
    return {
      ready: () => false,
      onReady: (cb) => { readyCb = cb; },
      // Mistakes were already counted as they happened, so the final check is always "ok".
      check() { left.forEach((it) => player.touched.add(it.id)); return { ok: true, match: true, quiet: true }; }
    };
  }

  // ── Finishing ────────────────────────────────────────────────
  function finish() {
    const p = player;
    const failed = p.focus === 0;
    const m = p.meta;
    const stars = failed ? 0 : E.starsFor(p.mistakes);
    let xp = 0;
    if (!failed) {
      if (m.practice) xp = Math.round(E.BASE_XP[pace().length] / 2) + (stars === 3 ? 2 : 0);
      else {
        xp = E.xpFor(m.step, stars, pace().length);
        store.recordStep(m.key, stars);
        store.markSeen(m.unit.items.filter((it) => m.step === 'cp' || m.unit.parts[m.step].includes(it)).map((it) => it.id));
      }
      store.addXp(xp);
    }
    store.save();
    const acc = p.answered ? Math.round((p.correct / p.answered) * 100) : 100;
    p.result = { failed, stars, xp, acc, secs: Math.round((Date.now() - p.started) / 1000) };
    render();
  }

  function resultView(p) {
    const r = p.result, m = p.meta;
    const learned = (m.practice ? [] : (m.step === 'cp' ? m.unit.items : m.unit.parts[m.step]));
    const missed = [...p.missed].map((id) => E.ITEM_BY_ID[id]).filter(Boolean);
    const next = !m.practice && !r.failed && nextStepAfter(m.unit, m.step);
    const metGoal = store.today() >= S.settings.dailyGoal && store.today() - r.xp < S.settings.dailyGoal;
    return h('div', { class: 'player result' },
      h('div', { class: 'result-body' },
        r.failed
          ? [h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, '😮‍💨'), h('h1', 'Out of focus'), h('p', 'Too many slips this time — that’s normal! Have another go; the words will stick.')]
          : [h('div', { class: 'stars', 'aria-label': r.stars + ' of 3 stars' }, [1, 2, 3].map((n) => h('span', { class: 'star' + (n <= r.stars ? ' on' : '') }, '★'))),
            h('h1', m.practice ? 'Practice complete' : m.step === 'cp' ? 'Checkpoint passed!' : 'Lesson complete!'), h('p', { class: 'xp' }, '+' + r.xp + ' XP')],
        metGoal ? h('p', { class: 'goal-hit' }, '🔥 Daily goal reached! Streak: ' + store.streak() + (store.streak() === 1 ? ' day' : ' days')) : null,
        h('div', { class: 'stats-grid small' }, h('div', { class: 'stat' }, h('b', r.acc + '%'), h('span', 'accuracy')), h('div', { class: 'stat' }, h('b', p.mistakes), h('span', 'mistakes')), h('div', { class: 'stat' }, h('b', Math.max(1, Math.round(r.secs / 60)) + ' min'), h('span', 'time'))),
        !r.failed && learned.length ? h('section', { class: 'recap' }, h('h2', 'In this lesson'), h('ul', learned.map((it) => h('li', heSpan(it), h('span', { class: 'recap-m' }, (it.kind === 'words' ? '' : it.tr + ' · ') + it.en))))) : null,
        missed.length ? h('section', { class: 'recap' }, h('h2', 'Worth another look'), h('ul', missed.map((it) => h('li', heSpan(it), h('span', { class: 'recap-m' }, it.tr + ' · ' + it.en))))) : null),
      h('footer', { class: 'ex-foot result-foot' },
        r.failed ? h('button', { class: 'btn primary big', onclick: () => { restart(m); } }, 'Try again') : next ? h('button', { class: 'btn primary big', onclick: () => { player = null; startStep(next.unit, next.step); } }, 'Next: ' + next.label) : null,
        h('button', { class: 'btn big', onclick: () => { player = null; render(); } }, m.practice || !next || r.failed ? 'Back to path' : 'Back to path')));
  }
  function restart(m) { player = null; if (m.practice) { const ids = E.UNITS.filter((u) => u.items.some((it) => S.seen[it.id])).map((u) => u.id); startPractice(ids); } else startStep(m.unit, m.step); }
  function nextStepAfter(unit, step) {
    const n = plan.nextStep(S.progress, unit, step);
    if (!n) return null;
    return Object.assign(n, { label: n.step === 0 && n.unit !== unit ? n.unit.title : n.step === 'cp' ? 'Checkpoint' : 'Lesson ' + (n.step + 1) });
  }

  // Test hook (used by the browser tests, harmless in production).
  Speech.booted = true;
  window.__ivrit = { store, E, go, toast, startStep, startPractice, setPlan, get plan() { return plan; }, get player() { return player; }, Speech };
  document.addEventListener('visibilitychange', () => {});
  render();
})();
