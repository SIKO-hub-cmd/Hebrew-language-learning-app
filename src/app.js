/* Ivrit — the interface. Plain DOM, no framework, no build step needed to run. */
(function () {
  const E = window.HebEngine;
  // Upgrade older saves: placement used to be a unit index, and there was no goal or time-per-day.
  const normalize = (st) => {
    const p = st.progress;
    if (!st.partner || typeof st.partner !== 'object') st.partner = { name: '', blocked: [] };
    if (!Array.isArray(st.partner.blocked)) st.partner.blocked = [];
    st.partner.blocked = st.partner.blocked.filter((x) => typeof x === 'string').slice(-200);
    st.partner.name = String(st.partner.name || '').slice(0, 30);
    st.partner.age = ['u13', 'teen', 'adult'].includes(st.partner.age) ? st.partner.age : '';
    st.partner.agreed = typeof st.partner.agreed === 'string' ? st.partner.agreed.slice(0, 20) : ''; // the Terms version agreed to
    if ('startUnit' in p) { p.startLevel = p.startUnit ? ((E.UNITS[p.startUnit] || {}).level || 0) : 0; delete p.startUnit; }
    if (!st.planned) {
      const near = E.PACES.reduce((best, x) => (Math.abs(x.goalXp - st.settings.dailyGoal) < Math.abs(best.goalXp - st.settings.dailyGoal) ? x : best));
      st.pace = near.id;
    }
    return st;
  };
  const store = window.HebStore.createStore((() => { try { return window.localStorage; } catch { return null; } })(), normalize);
  const S = store.state;
  // Course language: meanings, notes and the interface. Unset = the browser's language if we have it.
  const I18N = window.HEB_I18N;
  let t = I18N.translator('en');
  const wantedLang = () => (S.settings.lang && I18N.PACKS[S.settings.lang] ? S.settings.lang : I18N.detect(navigator.languages || [navigator.language]));
  function applyLang() {
    const code = wantedLang();
    t = I18N.translator(code);
    E.setLanguage(code === 'en' ? null : I18N.PACKS[code]);
    document.documentElement.lang = code;
    document.documentElement.dir = I18N.PACKS[code] && I18N.PACKS[code].rtl ? 'rtl' : 'ltr';
  }
  // Course languages made with Google Translate say so wherever the language is picked.
  const machineNote = () => (I18N.PACKS[t.code] && I18N.PACKS[t.code].machine ? h('small', { class: 'field-hint machine' }, '⚠️ ' + t('profile.machine')) : null);
  applyLang();
  const langSelect = (onpick) => h('select', { class: 'lang-select', 'aria-label': t('profile.lang'), onchange: (e) => onpick(e.target.value) },
    I18N.LANGS.map((l) => h('option', { value: l.code, selected: l.code === t.code }, l.name)));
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
  function ask(message, okLabel = t('common.ok'), danger = false) {
    return new Promise((resolve) => {
      const done = (v) => { dlg.remove(); document.removeEventListener('keydown', onKey); resolve(v); };
      const onKey = (e) => { if (e.key === 'Escape') done(false); };
      const ok = h('button', { class: 'btn ' + (danger ? 'danger' : 'primary'), onclick: () => done(true) }, okLabel);
      const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) done(false); } },
        h('div', { class: 'dialog card', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': message }, h('p', { class: 'ask' }, message),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => done(false) }, t('common.cancel')), ok)));
      document.body.append(dlg); document.addEventListener('keydown', onKey); ok.focus();
    });
  }

  // ── Hebrew text display ──────────────────────────────────────
  // Letters and vowel signs always keep their points; words follow the "vowel points" setting.
  function heSpan(item, cls = '') {
    const text = item.kind === 'words' && !S.settings.nikud ? item.plain : item.he;
    return h('span', { class: 'he ' + cls, lang: 'he', dir: 'rtl' }, text);
  }
  const heText = (item) => (item.kind === 'words' && !S.settings.nikud ? item.plain : item.he);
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
    get name() { return this.device ? t('sound.nameDevice', { v: this.voice.name }) : this.cloud ? t('sound.nameCloud') : t('sound.nameNone'); },

    // Play Hebrew. Resolves to { ok, engine, error }. `user`: started by a tap, so report failures.
    async play(text, { rate, user = false } = {}) {
      const clean = E.stripNikud(String(text || '')).trim();
      if (!clean) return { ok: false, error: t('err.nothing') };
      let r = { ok: false, error: this.voice ? t('err.broken') : t('err.noVoice') };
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
              done({ ok: false, error: err === 'not-allowed' ? t('err.tap') : t('err.device', { e: err }) });
            };
            // Some browsers (iOS in particular) neither start nor report an error: give it a moment.
            timer = setTimeout(() => {
              try { ss.cancel(); } catch { /* ignore */ }
              if (this.unlocked) this.deviceBroken = true;
              done({ ok: false, error: t('err.noStart') });
            }, 2500);
            ss.speak(u);
          } catch (e) { this.deviceBroken = true; done({ ok: false, error: t('err.unavailable') }); }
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
        if (code === 'not_granted') { this.cloud = null; if (!player) render(); return { ok: false, error: t('err.cloudOff') }; }
        if (code === 'busy') return { ok: false, error: t('err.busy') };
        if (code === 'rate_limited') return { ok: false, error: t('err.rate') };
        if (code === 'viewer_stopped') return { ok: true, engine: 'cloud' };
        // Maybe the language tag isn't accepted: let it detect the language from the Hebrew text.
        try { await attempt({ rate: r }); return { ok: true, engine: 'cloud' }; } catch (e2) {
          return { ok: false, error: t('err.cloud', { e: (e2 && e2.code) || code }) };
        }
      }
    },

    report(r) {
      toast(t('sound.toast', { err: r.error, tail: this.available ? t('sound.tapRetry') : t('sound.seeTest') }));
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

  // ── Speaking partners ────────────────────────────────────────
  // Learners who have the page open and say they're free to talk publish a small presence record (first name,
  // level, course language). You see those at your level or higher and can invite one; an accepted invite gives both
  // of you the same Jitsi Meet link. The claude.ai viewer allows no microphone or WebRTC, so the call itself opens in
  // a new tab. Everything here is live only: nothing about partners is stored except your own block list.
  const lvlCode = (n) => (E.LEVELS[n] || {}).code || '';
  // Display names can't carry contact details: links, e-mail addresses, @handles and phone numbers are removed.
  const cleanName = (v) => String(v || '').replace(/https?:\/\/\S*|www\.\S*|\S+@\S+|@\w+|\S+\.(?:com|net|org|io|me|ly|gg)\b\S*/gi, '')
    .replace(/[+(]?\d[\d\s().-]{4,}\d/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
  const ageOk = () => S.partner.age === 'teen' || S.partner.age === 'adult';
  const Partners = {
    room: null, peers: [], me: null, el: null,
    on: false, invite: null, accepted: null, declined: new Set(), call: null,
    INVITE_MS: 120000,
    async init() {
      try { this.room = await window.claude.use('room'); } catch { this.room = null; }
      if (!this.room) return;
      this.room.onPeers(({ peers }) => { this.peers = peers; this.update(); });
      if (route === 'partners' && !player) render();
    },
    id() { const a = new Uint8Array(8); crypto.getRandomValues(a); return Array.from(a, (b) => (b % 36).toString(36)).join(''); },
    level() { return plan.currentLevel(S.progress).n; },
    self() { return this.peers.find((p) => p.isMe && p.sameTab) || null; },
    blocked(p) { return S.partner.blocked.includes(p.by || p.peer) || Safety.isBanned(p.by); },
    // A presence record from someone else is untrusted: keep only well-formed fields.
    card(p) {
      const x = p.presence && p.presence.ivrit;
      if (!x || typeof x !== 'object' || x.on !== true) return null;
      const lvl = Number.isInteger(x.lvl) && x.lvl >= 0 && x.lvl <= 6 ? x.lvl : null;
      if (lvl == null) return null;
      if (x.age !== 'teen' && x.age !== 'adult') return null;
      const lang = I18N.LANGS.find((l) => l.code === x.lang);
      return { peer: p.peer, by: p.by, guest: p.guest, name: cleanName(x.name) || t('partners.anon'), lvl, age: x.age, lang: lang ? lang.name : '', inv: x.inv, acc: x.acc, dec: x.dec };
    },
    publish() {
      if (!this.room) return;
      const mine = this.on ? { on: true, name: cleanName(S.partner.name || S.name), age: S.partner.age, lvl: this.level(), lang: t.code, inv: this.invite, acc: this.accepted, dec: null } : { on: false };
      this.room.presence({ ivrit: mine }).catch(() => {});
    },
    setOn(v) { if (v && (Safety.isBanned() || !agreedNow() || !ageOk())) v = false; this.on = v; if (!v) { this.invite = null; this.accepted = null; } this.publish(); this.update(); },
    sendInvite(c) { this.invite = { to: c.peer, id: this.id(), at: Date.now() }; this.publish(); this.update(); },
    cancel() { this.invite = null; this.publish(); this.update(); },
    accept(c) { this.accepted = { to: c.peer, id: c.inv.id }; this.call = { id: c.inv.id, name: c.name, card: c }; this.publish(); this.update(); },
    decline(c) { this.declined.add(c.inv.id); this.update(); },
    block(c) { S.partner.blocked.push(c.by || c.peer); store.save(); if (this.invite && this.invite.to === c.peer) this.invite = null; this.declined.add(c.inv && c.inv.id); this.publish(); this.update(); },
    endCall() { this.call = null; this.invite = null; this.accepted = null; this.publish(); this.update(); },
    // Calls start voice-only (camera off); people can still turn video on in Jitsi themselves.
    link(id) { return 'https://meet.jit.si/IvritPractice-' + id + '#config.startAudioOnly=true&config.startWithVideoMuted=true&config.prejoinConfig.enabled=true'; },
    // Redraw only the live part of the page, so typing in the name field isn't interrupted.
    update() {
      if (!this.el || !document.body.contains(this.el)) return;
      const me = this.self(), myPeer = me && me.peer, now = Date.now();
      // Teens (13–17) only ever see and hear from teens, adults only from adults.
      const cards = this.peers.filter((p) => !p.isMe && p.kind === 'viewer' && !this.blocked(p)).map((p) => this.card(p)).filter((c) => c && c.age === S.partner.age);
      // My invite was answered?
      if (this.invite) {
        const to = cards.find((c) => c.peer === this.invite.to);
        if (!to || now - this.invite.at > this.INVITE_MS) { this.invite = null; this.publish(); toast(t('partners.noAnswer')); }
        else if (to.acc && to.acc.to === myPeer && to.acc.id === this.invite.id) { this.call = { id: this.invite.id, name: to.name, card: to }; this.invite = null; this.publish(); }
      }
      const incoming = cards.filter((c) => c.inv && c.inv.to === myPeer && typeof c.inv.id === 'string' && /^[a-z0-9]{6,16}$/.test(c.inv.id)
        && !this.declined.has(c.inv.id) && !(this.call && this.call.id === c.inv.id) && now - (+c.inv.at || 0) < this.INVITE_MS);
      const mine = this.level();
      const list = cards.filter((c) => c.lvl >= mine).sort((a, b) => a.lvl - b.lvl);
      const el = this.el; el.textContent = '';
      if (this.call) {
        el.append(h('section', { class: 'card call-ready' }, h('h2', '📞 ' + t('partners.ready', { name: this.call.name })),
          h('p', t('partners.readyText')),
          h('div', { class: 'row' }, h('a', { class: 'btn primary big', href: this.link(this.call.id), target: '_blank', rel: 'noopener noreferrer' }, t('partners.join')),
            h('button', { class: 'btn', onclick: () => this.endCall() }, t('partners.done')),
            this.call.card ? h('button', { class: 'link', onclick: () => reportDialog(this.call.card) }, '⚑ ' + t('partners.report')) : null)));
      }
      for (const c of incoming) {
        el.append(h('section', { class: 'card invite-in', role: 'alert' }, h('h2', t('partners.incoming', { name: c.name, level: lvlCode(c.lvl) })),
          h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => this.accept(c) }, t('partners.accept')),
            h('button', { class: 'btn', onclick: () => this.decline(c) }, t('partners.decline')),
            h('button', { class: 'btn danger', onclick: () => this.block(c) }, t('partners.block')),
            h('button', { class: 'link', onclick: () => reportDialog(c) }, '⚑ ' + t('partners.report')))));
      }
      if (!this.on) { el.append(h('p', { class: 'note' }, t('partners.offHint'))); return; }
      el.append(h('h2', { class: 'level-h' }, t('partners.online'), h('small', String(list.length))));
      if (!list.length) el.append(h('p', { class: 'note' }, t('partners.nobody')));
      el.append(h('div', { class: 'partner-list' }, list.map((c) => {
        const waiting = this.invite && this.invite.to === c.peer;
        return h('article', { class: 'partner' },
          h('div', { class: 'partner-who' }, h('b', c.name), h('span', { class: 'chip lvl' }, lvlCode(c.lvl)), c.lang ? h('small', c.lang) : null),
          h('div', { class: 'row' },
            waiting ? h('button', { class: 'btn', onclick: () => this.cancel() }, t('partners.waiting'))
              : h('button', { class: 'btn primary', disabled: !!this.invite || !!this.call, onclick: () => this.sendInvite(c) }, t('partners.invite')),
            h('button', { class: 'link', onclick: () => this.block(c) }, t('partners.block')),
            h('button', { class: 'link', onclick: () => reportDialog(c) }, '⚑ ' + t('partners.report'))));
      })));
    }
  };
  if (window.claude && typeof window.claude.use === 'function') Partners.init();

  // ── Reports, bans and moderation ─────────────────────────────
  // A report goes to reports/<reporter id> (one document per reporter, newest 30 kept). Only the app's owner and
  // editors can read reports; they can ban an account (bans/<id>, readable by everyone so every copy of the app hides
  // that learner) and mark reports reviewed. Reporting also blocks the learner for the reporter straight away.
  const REASONS = ['child', 'discrim', 'harass', 'sexual', 'spam', 'personal', 'other'];
  const URGENT = ['child', 'discrim']; // shown first, marked urgent
  const Safety = {
    db: null, me: null, admin: false, ready: false, banned: new Set(), reports: [], reviews: {}, el: null,
    async init() {
      try {
        const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
        if (!db || !user) return;
        this.db = db;
        this.me = await user.id().catch(() => null);
        this.admin = !!(await Promise.resolve(user.canEdit()).catch(() => false));
        db.collection('bans').onSnapshot((snap) => {
          this.banned = new Set(snap.docs.map((d) => { const x = d.data(); return x && typeof x.uid === 'string' ? x.uid : null; }).filter(Boolean));
          if (this.isBanned() && Partners.on) Partners.setOn(false);
          this.ready = true; this.refresh();
        }, () => {});
        if (this.admin) {
          db.collection('reports').onSnapshot((snap) => {
            const out = [];
            for (const d of snap.docs) {
              const x = d.data(); if (!x || !Array.isArray(x.list)) continue;
              for (const r of x.list) if (r && typeof r.id === 'string' && REASONS.includes(r.reason)) out.push({ ...r, from: typeof x.uid === 'string' ? x.uid : '' });
            }
            this.reports = out.sort((a, b) => (+b.at || 0) - (+a.at || 0)); this.refresh();
          }, () => {});
          db.collection('reviews').onSnapshot((snap) => {
            const out = {}; for (const d of snap.docs) { const x = d.data(); if (x && typeof x.rid === 'string') out[x.rid] = x; }
            this.reviews = out; this.refresh();
          }, () => {});
        }
        this.refresh();
      } catch { /* reporting needs the hosted version; blocking still works */ }
    },
    isBanned(id = this.me) { return !!id && this.banned.has(id); },
    refresh() { if (route === 'partners' && !player) { if (this.el && document.body.contains(this.el)) this.drawMod(); Partners.update(); } },
    async report(c, reason, details) {
      if (!this.db || !this.me) return false;
      const ref = this.db.doc('reports/' + this.me);
      const snap = await ref.get();
      const old = snap.exists && Array.isArray(snap.data().list) ? snap.data().list : [];
      const entry = { id: Partners.id(), who: typeof c.by === 'string' ? c.by : null, name: c.name, lvl: c.lvl, age: c.age || '', myAge: S.partner.age, reason, details: details.slice(0, 500), at: Date.now() };
      await ref.set({ uid: this.me, list: [...old, entry].slice(-30) });
      return true;
    },
    async ban(r) { await this.db.doc('bans/' + r.who).set({ uid: r.who, at: Date.now(), rid: r.id }); await this.review(r, 'banned'); },
    async unban(who) { await this.db.doc('bans/' + who).delete(); },
    async review(r, action) { await this.db.doc('reviews/' + r.id).set({ rid: r.id, action, at: Date.now() }); },
    // The moderation list: only drawn for the owner and editors.
    drawMod() {
      const el = this.el; el.textContent = '';
      if (!this.admin) return;
      const urgentFirst = (a, b) => (URGENT.includes(b.reason) - URGENT.includes(a.reason)) || (+b.at || 0) - (+a.at || 0);
      const open = this.reports.filter((r) => !this.reviews[r.id]).sort(urgentFirst), done = this.reports.filter((r) => this.reviews[r.id]);
      const act = (fn) => async () => { try { await fn(); } catch { toast(t('mod.failed')); } };
      const row = (r) => h('article', { class: 'report' + (this.reviews[r.id] ? ' done' : '') + (URGENT.includes(r.reason) ? ' urgent' : '') },
        URGENT.includes(r.reason) && !this.reviews[r.id] ? h('span', { class: 'chip urgent' }, '🚨 ' + t('mod.urgent')) : null,
        r.age === 'teen' || r.myAge === 'teen' ? h('small', t('mod.teens')) : null,
        h('b', t('mod.item', { name: r.name || t('partners.anon'), level: Number.isInteger(r.lvl) ? lvlCode(r.lvl) : '?', reason: t('report.r_' + r.reason) })),
        r.details ? h('p', { class: 'report-text' }, String(r.details).slice(0, 500)) : null,
        h('small', t('mod.by', { id: String(r.from).slice(0, 8), when: new Date(+r.at || 0).toLocaleString(t.code) })),
        h('div', { class: 'row' },
          !r.who ? h('small', t('mod.noId'))
            : this.banned.has(r.who) ? h('button', { class: 'btn', onclick: act(() => this.unban(r.who)) }, t('mod.unban'))
              : h('button', { class: 'btn danger', onclick: act(async () => { if (await ask(t('mod.banAsk', { name: r.name || t('partners.anon') }), t('mod.ban'), true)) await this.ban(r); }) }, t('mod.ban')),
          this.reviews[r.id] ? h('span', { class: 'chip' }, '✓ ' + (this.reviews[r.id].action === 'banned' ? t('mod.banned') : t('mod.reviewed')))
            : h('button', { class: 'btn', onclick: act(() => this.review(r, 'reviewed')) }, t('mod.done'))));
      el.append(h('section', { class: 'card mod' }, h('h2', '🛡️ ' + t('mod.title'), ' ', h('small', String(open.length))), h('p', { class: 'note' }, t('mod.hint')),
        open.length ? h('div', { class: 'report-list' }, open.map(row)) : h('p', { class: 'note' }, t('mod.none')),
        done.length ? h('details', h('summary', t('mod.history', { n: done.length })), h('div', { class: 'report-list' }, done.slice(0, 50).map(row))) : null));
    }
  };
  if (window.claude && typeof window.claude.use === 'function') Safety.init();

  // ── Terms of Use ─────────────────────────────────────────────
  const TERMS = window.HEB_TERMS;
  const agreedNow = () => S.partner.agreed === TERMS.version;
  function termsDialog() {
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const para = (b) => (Array.isArray(b) ? h('ul', b.map((x) => h('li', x))) : h('p', b));
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card wide scroll terms', role: 'dialog', 'aria-modal': 'true', 'aria-label': TERMS.title, lang: 'en', dir: 'ltr', tabindex: '-1' },
        h('h2', '📄 Ivrit — ' + TERMS.title),
        h('p', { class: 'note' }, 'Last updated: ' + TERMS.updated),
        t.code !== 'en' ? h('p', { class: 'note warn', lang: t.code, dir: I18N.PACKS[t.code] && I18N.PACKS[t.code].rtl ? 'rtl' : 'ltr' }, t('terms.englishOnly')) : null,
        h('p', TERMS.intro),
        TERMS.sections.map((sec) => h('section', h('h3', sec.h), sec.body.map(para))),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: close }, t('common.close')))));
    document.body.append(dlg); document.addEventListener('keydown', onKey);
    const box = dlg.querySelector('.terms'); box.focus(); box.scrollTop = 0; // start reading at the top
  }

  function reportDialog(c) {
    let reason = null;
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const details = h('textarea', { class: 'report-in', rows: '3', maxlength: '500', 'aria-label': t('report.details') });
    const send = h('button', { class: 'btn danger', onclick: async () => {
      if (!reason) { toast(t('report.pick')); return; }
      send.disabled = true;
      let ok = false;
      try { ok = await Safety.report(c, reason, details.value.trim()); } catch { ok = false; }
      Partners.block(c);
      close();
      toast(t(ok ? 'report.sent' : 'report.failed', { name: c.name }));
    } }, t('report.send'));
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card wide scroll', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('report.title', { name: c.name }) },
        h('h2', '⚑ ' + t('report.title', { name: c.name })),
        h('p', h('b', t('report.why'))),
        h('div', { class: 'choices', role: 'radiogroup' }, REASONS.map((r) => h('label', { class: 'choice' },
          h('input', { type: 'radio', name: 'report-reason', value: r, onchange: () => { reason = r; } }), h('span', t('report.r_' + r))))),
        h('label', { class: 'field col' }, h('span', t('report.details')), details, h('small', { class: 'field-hint' }, t('report.detailsHint'))),
        h('p', { class: 'note' }, t('report.privacy', { name: c.name })),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: close }, t('common.cancel')), send)));
    document.body.append(dlg); document.addEventListener('keydown', onKey);
    dlg.querySelector('input').focus();
  }

  // Age group: chosen once. 13–17 are matched only with 13–17, adults only with adults; under 13 can't use partners.
  function ageCard() {
    const label = { u13: t('age.u13'), teen: t('age.teen'), adult: t('age.adult') };
    if (S.partner.age) {
      return h('section', { class: 'card' + (S.partner.age === 'u13' ? ' invite-in' : '') },
        h('p', h('b', t('age.locked', { group: label[S.partner.age] }))),
        h('p', { class: 'note' }, t(S.partner.age === 'u13' ? 'age.u13Note' : S.partner.age === 'teen' ? 'age.teenNote' : 'age.adultNote')),
        S.partner.age === 'teen' ? h('p', { class: 'note warn' }, t('partners.teenSafe')) : null);
    }
    let pick = '';
    return h('section', { class: 'card' }, h('h2', t('age.q')), h('p', { class: 'note' }, t('age.why')),
      h('div', { class: 'choices', role: 'radiogroup' }, ['u13', 'teen', 'adult'].map((a) => h('label', { class: 'choice' },
        h('input', { type: 'radio', name: 'age', value: a, onchange: () => { pick = a; } }), h('span', label[a])))),
      h('button', { class: 'btn primary', onclick: async () => {
        if (!pick) { toast(t('age.pick')); return; }
        if (!(await ask(t('age.confirm', { group: label[pick] }), t('common.ok')))) return;
        S.partner.age = pick; store.save(); render();
      } }, t('age.save')));
  }

  function partnersView() {
    const wrap = h('div', { class: 'page' });
    wrap.append(h('section', { class: 'card' }, h('h2', '🗣️ ' + t('partners.title')), h('p', t('partners.intro', { level: plan.currentLevel(S.progress).code })),
      h('ul', { class: 'safety' }, h('li', t('partners.safe1')), h('li', t('partners.safe2')), h('li', t('partners.safe3')))));
    wrap.append(h('section', { class: 'card rules' }, h('h2', '📜 ' + t('rules.title')),
      h('ol', { class: 'safety' }, ['1', '6', '2', '3', '4', '5'].map((n) => h('li', t('rules.' + n)))),
      h('p', { class: 'note' }, t('rules.enforce')),
      S.partner.agreed && !agreedNow() ? h('p', { class: 'note warn' }, t('rules.changed')) : null,
      h('button', { class: 'link', onclick: termsDialog }, '📄 ' + t('terms.read')),
      h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: agreedNow(), onchange: (e) => { S.partner.agreed = e.target.checked ? TERMS.version : ''; store.save(); if (!e.target.checked) Partners.setOn(false); render(); } }),
        h('span', h('b', t('rules.agreeTerms'))))));
    Safety.el = h('div', { class: 'mod-live' });
    const finish = () => { wrap.append(Safety.el); queueMicrotask(() => Safety.drawMod()); return wrap; };
    if (!Partners.room) {
      wrap.append(h('section', { class: 'card' }, h('p', { class: 'note' }, window.claude ? t('partners.connecting') : t('partners.unavailable'))));
      return finish();
    }
    if (Safety.isBanned()) { wrap.append(h('section', { class: 'card invite-in' }, h('p', t('partners.banned')))); return finish(); }
    if (!agreedNow()) { wrap.append(h('section', { class: 'card' }, h('p', { class: 'note' }, t('rules.needAgree')))); return finish(); }
    wrap.append(ageCard());
    if (!ageOk()) return finish();
    wrap.append(h('section', { class: 'card' },
      h('label', { class: 'field' }, h('span', t('partners.name')), h('input', { type: 'text', maxlength: '30', value: cleanName(S.partner.name || S.name), autocomplete: 'given-name',
        onchange: (e) => { S.partner.name = cleanName(e.target.value); e.target.value = S.partner.name; store.save(); Partners.publish(); } }), h('small', { class: 'field-hint' }, t('partners.nameHint'))),
      h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: Partners.on, onchange: (e) => Partners.setOn(e.target.checked) }),
        h('span', h('b', t('partners.available')), h('small', t('partners.availableHint')))),
      S.partner.blocked.length ? h('button', { class: 'link', onclick: () => { S.partner.blocked = []; store.save(); Partners.update(); toast(t('partners.unblocked')); } }, t('partners.unblock', { n: S.partner.blocked.length })) : null));
    Partners.el = h('div', { class: 'partners-live', 'aria-live': 'polite' });
    wrap.append(Partners.el);
    queueMicrotask(() => Partners.update());
    return finish();
  }
  const speakBtn = (item, cls = '') => (Speech.available && E.canSpeak(item)
    ? h('button', { class: 'icon-btn ' + cls, type: 'button', 'aria-label': t('sound.play'), onclick: (e) => { e.stopPropagation(); Speech.play(item.speak, { user: true }); } }, '🔊')
    : null);

  // ── Navigation ───────────────────────────────────────────────
  let route = 'learn';
  let player = null; // active lesson, if any
  function go(r) { route = r; render(); window.scrollTo(0, 0); }

  function render() {
    if (wantedLang() !== t.code) applyLang(); // language changed (setting, restore or sync)
    if (plan.goal.id !== S.goal) plan = E.makePlan(S.goal); // progress was replaced (restore/sync)
    $app.textContent = '';
    if (player) { $app.append(playerView()); return; }
    if (!S.onboarded) { $app.append(welcomeView()); return; }
    $app.append(topBar(), h('main', { id: 'view', tabindex: '-1' }, { learn: learnView, letters: lettersView, practice: practiceView, partners: partnersView, profile: profileView }[route]()));
  }
  store.onChange(() => { /* views re-render explicitly */ });

  function topBar() {
    const goal = S.settings.dailyGoal, today = store.today();
    const pct = Math.min(100, Math.round((today / goal) * 100));
    const lvl = plan.currentLevel(S.progress);
    const nav = [['learn', t('nav.learn'), '🧭'], ['letters', t('nav.letters'), 'א'], ['practice', t('nav.practice'), '🎯'], ['partners', t('nav.partners'), '🗣️'], ['profile', t('nav.profile'), '👤']];
    return h('header', { class: 'top' },
      h('div', { class: 'brand' }, h('span', { class: 'he brand-he', lang: 'he', dir: 'rtl' }, 'עברית'), h('span', { class: 'brand-en' }, 'Ivrit')),
      h('nav', { 'aria-label': t('nav.aria') }, nav.map(([id, name, ic]) => h('button', { class: 'nav-btn' + (route === id ? ' on' : ''), 'aria-current': route === id ? 'page' : null, onclick: () => go(id) }, h('span', { class: 'nav-ic', 'aria-hidden': 'true' }, ic), name))),
      h('div', { class: 'stats', 'aria-label': t('stats.aria') },
        h('span', { class: 'chip', title: t('top.streakTitle') }, '🔥 ', h('b', store.streak()), ' ' + t('top.streak')),
        h('span', { class: 'chip', title: t('top.xpTitle') }, '⭐ ', h('b', S.xp), ' XP'),
        h('span', { class: 'chip goal', title: t('top.todayTitle') },
          h('span', { class: 'bar' }, h('span', { class: 'bar-fill', style: `width:${pct}%` })), h('span', t('top.today', { a: Math.min(today, goal), b: goal }))),
        h('span', { class: 'chip lvl' }, lvl.code)));
  }

  // ── Goal & time-per-day picker ───────────────────────────────
  // Returns { el, get() }. `onChange` fires whenever either choice changes.
  function planFields(initial, onChange) {
    let goal = initial.goal, paceId = initial.pace;
    const preview = h('p', { class: 'preview', role: 'status', 'aria-live': 'polite' });
    const show = () => {
      const c = E.makePlan(goal).counts(), pc = E.paceById(paceId), g = E.goalById(goal);
      const bits = [t('plan.units', { n: c.required })];
      if (c.optional) bits.push(t('plan.optional', { n: c.optional }));
      if (c.goalUnits) bits.push(t('plan.extra', { n: c.goalUnits, goal: g.title }));
      preview.textContent = t('plan.preview', { bits: bits.join(', '), min: E.LESSON_MINUTES[pc.length], xp: pc.goalXp });
      onChange && onChange({ goal, pace: paceId });
    };
    const radio = (name, value, checked, title, hint, onpick) => h('label', { class: 'choice' },
      h('input', { type: 'radio', name, value, checked, onchange: () => { onpick(); show(); } }), h('span', h('b', title), h('small', hint)));
    const el = h('div', { class: 'plan-fields' },
      h('h2', t('plan.goalQ')),
      h('div', { class: 'choices' }, E.GOALS.map((g) => radio('goal', g.id, g.id === goal, g.emoji + ' ' + g.title, g.blurb, () => { goal = g.id; }))),
      h('h2', t('plan.timeQ')),
      h('div', { class: 'choices' }, E.PACES.map((p) => radio('pace', p.id, p.id === paceId, t('plan.paceTitle', { name: p.name, min: p.minutes }),
        t('plan.hint.' + p.length) + ' · ' + t('plan.paceXp', { xp: p.goalXp }), () => { paceId = p.id; }))),
      preview);
    show();
    return { el, get: () => ({ goal, pace: paceId }) };
  }

  function planDialog() {
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const fields = planFields({ goal: S.goal, pace: S.pace });
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card wide scroll', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('plan.aria') },
        fields.el,
        h('p', { class: 'note' }, t('plan.keep')),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: close }, t('common.cancel')),
          h('button', { class: 'btn primary', onclick: () => { const v = fields.get(); setPlan(v.goal, v.pace); close(); toast(t('plan.updated')); render(); } }, t('plan.save')))));
    document.body.append(dlg); document.addEventListener('keydown', onKey);
  }

  // ── Welcome / placement ──────────────────────────────────────
  function welcomeView() {
    let start = 0, name = '', chosen = { goal: S.goal, pace: S.pace };
    const choices = [0, 1, 2, 3].map((k) => [t('welcome.s' + k), t('welcome.s' + k + 'd'), k]);
    const opts = choices.map(([t, d, lvl], i) => h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'start', value: lvl, checked: i === 0, onchange: () => { start = lvl; } }), h('span', h('b', t), h('small', d))));
    const fields = planFields(chosen, (v) => { chosen = v; });
    return h('main', { class: 'welcome', id: 'view' },
      h('label', { class: 'lang-pick' }, h('span', '🌐 ' + t('welcome.lang')), langSelect((code) => { S.settings.lang = code; store.save(); render(); }), machineNote()),
      h('div', { class: 'hero' }, h('div', { class: 'he hero-he', lang: 'he', dir: 'rtl' }, 'שלום!'), h('h1', t('welcome.title')), h('p', t('welcome.text'))),
      h('form', { class: 'card form', onsubmit: (e) => {
        e.preventDefault();
        S.name = name.trim().slice(0, 30); S.progress.startLevel = start; S.onboarded = true;
        setPlan(chosen.goal, chosen.pace); render(); window.scrollTo(0, 0);
      } },
        fields.el,
        h('h2', t('welcome.startQ')), h('div', { class: 'choices' }, opts),
        h('label', { class: 'field' }, h('span', t('welcome.nameQ')), h('input', { type: 'text', maxlength: '30', autocomplete: 'given-name', oninput: (e) => { name = e.target.value; } })),
        h('button', { class: 'btn primary big', type: 'submit' }, t('welcome.go')),
        h('p', { class: 'fine' }, t('welcome.fine')),
        h('p', { class: 'fine' }, t('terms.welcome'), ' ', h('button', { class: 'link', type: 'button', onclick: termsDialog }, t('terms.read')))));
  }

  // ── Learn path ───────────────────────────────────────────────
  function learnView() {
    const cur = plan.currentUnit(S.progress);
    const wrap = h('div', { class: 'page' });
    if (cur) {
      const step = [0, 1, 'cp'].find((s) => !plan.stepState(S.progress, cur, s).done);
      const stepName = step === 'cp' ? t('learn.checkpoint') : t('learn.lesson', { n: step + 1 });
      wrap.append(h('section', { class: 'next card' },
        h('div', { class: 'next-ic', 'aria-hidden': 'true', lang: 'he' }, cur.emoji),
        h('div', { class: 'next-txt' }, h('small', S.name ? t('learn.upNextName', { name: S.name }) : t('learn.upNext')), h('h2', cur.title), h('p', `${stepName} · ${t('learn.about', { n: lessonMinutes() * (step === 'cp' ? 1.5 : 1) })} · ${cur.blurb}`)),
        h('button', { class: 'btn primary', onclick: () => startStep(cur, step) }, t('common.continue'))));
    } else {
      wrap.append(h('section', { class: 'next card' }, h('div', { class: 'next-txt' }, h('h2', t('learn.doneTitle')), h('p', t('learn.doneText')))));
    }
    wrap.append(h('button', { class: 'plan-chip', type: 'button', onclick: planDialog, title: t('learn.chipTitle') },
      h('span', { class: 'plan-g' }, plan.goal.emoji + ' ' + plan.goal.title), h('span', { class: 'plan-t' }, t('learn.minDay', { n: pace().minutes })), h('span', { class: 'plan-c' }, t('learn.change'))));
    if (!S.planned) wrap.append(h('section', { class: 'card nudge' }, h('h2', t('learn.nudgeTitle')), h('p', t('learn.nudgeText')),
      h('button', { class: 'btn primary', onclick: planDialog }, t('learn.chooseGoal'))));
    if (!Speech.available) wrap.append(h('p', { class: 'note-bar' }, Speech.voice ? t('learn.voiceBroken') : t('learn.noVoice')));
    for (const lv of E.LEVELS) {
      const units = plan.path.filter((u) => u.level === lv.n);
      if (!units.length) continue;
      const done = units.filter((u) => plan.unitDone(S.progress, u)).length;
      wrap.append(h('section', { class: 'level' },
        h('h2', { class: 'level-h' }, h('span', { class: 'lv-code' }, lv.code), lv.name, h('small', t('learn.units', { a: done, b: units.length }))),
        h('div', { class: 'units' }, units.map(unitCard))));
    }
    return wrap;
  }

  function unitCard(unit) {
    const locked = !plan.unitUnlocked(S.progress, unit);
    const tiles = [0, 1, 'cp'].map((s) => {
      const st = plan.stepState(S.progress, unit, s);
      const name = s === 'cp' ? t('learn.checkpoint') : t('learn.lesson', { n: s + 1 });
      const stars = st.locked ? '' : '★'.repeat(st.stars) + '☆'.repeat(3 - st.stars);
      return h('button', { class: 'tile' + (st.done ? ' done' : '') + (s === 'cp' ? ' cp' : ''), disabled: st.locked, 'aria-label': `${unit.title}, ${name}${st.locked ? ', ' + t('learn.locked') : st.done ? ', ' + t('learn.stars', { n: st.stars }) : ''}`, onclick: () => startStep(unit, s) },
        h('span', { class: 'tile-n' }, st.locked ? '🔒' : s === 'cp' ? '🏁' : String(s + 1)),
        h('span', { class: 'tile-l' }, name),
        h('span', { class: 'tile-s', 'aria-hidden': 'true' }, st.skipped ? t('learn.skipped') : stars));
    });
    const tag = unit.goal ? h('span', { class: 'tag goal' }, t('tag.goal')) : unit.core && plan.goal.id !== 'general' ? h('span', { class: 'tag core' }, t('tag.core')) : unit.optional ? h('span', { class: 'tag opt' }, t('tag.opt')) : null;
    return h('article', { class: 'unit' + (locked ? ' locked' : '') + (unit.optional ? ' optional' : '') },
      h('div', { class: 'unit-h' }, h('span', { class: 'unit-ic', 'aria-hidden': 'true', lang: 'he' }, unit.emoji), h('div', h('h3', unit.title), h('p', unit.blurb), tag)),
      h('div', { class: 'tiles' }, tiles));
  }

  // ── Letters reference ────────────────────────────────────────
  function lettersView() {
    const groups = [[t('letters.letters'), ['l1', 'l2', 'l3']], [t('letters.vowels'), ['l4']]];
    const wrap = h('div', { class: 'page' },
      h('section', { class: 'card tips' }, h('h2', t('letters.how')), h('ul',
        [1, 2, 3, 4].map((k) => h('li', h('b', t('letters.t' + k + 'b') + ' '), t('letters.t' + k))))));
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
        h('div', { class: 'row' }, speakBtn(it, 'labelled'), h('button', { class: 'btn', onclick: close }, t('common.close')))));
    document.body.append(dlg); document.addEventListener('keydown', onKey); dlg.querySelector('.btn').focus();
  }

  // ── Practice ─────────────────────────────────────────────────
  function practiceView() {
    const ids = E.UNITS.filter((u) => u.items.some((it) => S.seen[it.id])).map((u) => u.id);
    const weak = Object.entries(S.weak).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id]) => E.ITEM_BY_ID[id]).filter(Boolean);
    return h('div', { class: 'page' },
      h('section', { class: 'card' }, h('h2', t('practice.title')), h('p', t('practice.text')),
        ids.length ? h('button', { class: 'btn primary big', onclick: () => startPractice(ids) }, t('practice.start')) : h('p', { class: 'note' }, t('practice.locked'))),
      weak.length ? h('section', { class: 'card' }, h('h2', t('practice.tricky')), h('ul', { class: 'weak' }, weak.map((it) => h('li', heSpan(it, 'weak-he'), h('span', { class: 'weak-m' }, it.kind === 'words' ? it.en : it.tr + ' — ' + it.en)))) ) : null);
  }

  // ── Profile & settings ───────────────────────────────────────
  function profileView() {
    const lessons = Object.keys(S.progress.lessons).length;
    const words = Object.keys(S.seen).length;
    const stat = (n, l) => h('div', { class: 'stat' }, h('b', n), h('span', l));
    const toggle = (label, hint, key) => h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: S.settings[key], onchange: (e) => { S.settings[key] = e.target.checked; store.save(); } }), h('span', h('b', label), h('small', hint)));
    return h('div', { class: 'page' },
      h('section', { class: 'card' }, h('h2', S.name ? t('profile.progressOf', { name: S.name }) : t('profile.progress')),
        h('div', { class: 'stats-grid' }, stat(plan.currentLevel(S.progress).code, t('profile.level')), stat(S.xp, t('profile.xp')), stat(store.streak(), t('profile.streak')), stat(lessons, t('profile.lessons')), stat(words, t('profile.words')))),
      h('section', { class: 'card' }, h('h2', t('profile.plan')),
        h('p', plan.goal.emoji + ' ', h('b', plan.goal.title), ' · ' + t('profile.minutes', { n: pace().minutes })),
        h('p', { class: 'note' }, t('profile.planNote', { min: lessonMinutes(), xp: pace().goalXp, mix: t('mix.' + plan.goal.mix) })),
        h('button', { class: 'btn', onclick: planDialog }, t('profile.changePlan'))),
      h('section', { class: 'card' }, h('h2', t('profile.settings')),
        h('label', { class: 'field' }, h('span', '🌐 ' + t('profile.lang')), langSelect((code) => { S.settings.lang = code; store.save(); render(); }), h('small', { class: 'field-hint' }, t('profile.langHint')), machineNote()),
        toggle(t('profile.nikud'), t('profile.nikudHint'), 'nikud'),
        toggle(t('profile.translit'), t('profile.translitHint'), 'translit'),
        h('label', { class: 'field' }, h('span', t('profile.speed')), h('select', { onchange: (e) => { S.settings.rate = +e.target.value; store.save(); } }, [[0.6, t('profile.slow')], [0.85, t('profile.normal')], [1.05, t('profile.fast')]].map(([r, n]) => h('option', { value: r, selected: r === S.settings.rate }, n)))),
        h('label', { class: 'field' }, h('span', t('profile.name')), h('input', { type: 'text', value: S.name, maxlength: '30', onchange: (e) => { S.name = e.target.value.trim().slice(0, 30); store.save(); render(); } })),
        soundTest()),
      h('section', { class: 'card' }, h('h2', t('profile.data')), h('p', cloud ? t('profile.dataCloud') : t('profile.dataLocal')),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: backupDialog }, t('profile.backup')),
          h('button', { class: 'btn', onclick: termsDialog }, '📄 ' + t('terms.read')),
          h('button', { class: 'btn danger', onclick: async () => { if (await ask(t('profile.resetQ'), t('profile.resetOk'), true)) { const lang = S.settings.lang; store.reset(); S.settings.lang = lang; store.save(); route = 'learn'; render(); } } }, t('profile.reset')))));
  }

  function soundTest() {
    const status = h('p', { class: 'note', role: 'status', 'aria-live': 'polite' }, Speech.available ? t('sound.audio', { name: Speech.name }) : window.claude ? t('sound.noneHosted') : t('sound.none'));
    const btn = h('button', { class: 'btn', type: 'button', onclick: async () => {
      btn.disabled = true; status.textContent = t('sound.playing', { text: 'שלום, מה נשמע?', name: Speech.name });
      const r = await Speech.play('שלום, מה נשמע?', { user: false });
      btn.disabled = false;
      status.textContent = r.ok
        ? t('sound.ok', { engine: r.engine === 'cloud' ? t('sound.engCloud') : t('sound.engDevice') })
        : t('sound.fail', { err: r.error, tail: Speech.available ? t('sound.retry') : t('sound.off') });
    } }, t('sound.test'));
    return h('div', { class: 'sound-test' }, btn, status);
  }

  function backupDialog() {
    const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const box = h('textarea', { class: 'backup', rows: '7', spellcheck: 'false', 'aria-label': t('backup.aria') });
    box.value = store.exportJSON();
    const restore = (text) => { try { store.importJSON(text); close(); toast(t('backup.restored')); render(); } catch (err) { toast(t('backup.bad')); } };
    const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async (e) => { const f = e.target.files[0]; if (f) restore(await f.text()); } });
    const dlg = h('div', { class: 'overlay', onclick: (e) => { if (e.target === dlg) close(); } },
      h('div', { class: 'dialog card wide', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('backup.title') },
        h('h2', t('backup.title')),
        h('p', { class: 'note' }, t('backup.help')),
        box,
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: async () => { try { await navigator.clipboard.writeText(box.value); toast(t('backup.copied')); } catch { box.select(); toast(t('backup.copyManual')); } } }, t('backup.copy')),
          h('button', { class: 'btn', onclick: () => { const a = h('a', { href: URL.createObjectURL(new Blob([box.value], { type: 'application/json' })), download: 'ivrit-progress.json' }); document.body.append(a); a.click(); a.remove(); } }, t('backup.download')),
          h('button', { class: 'btn primary', onclick: () => restore(box.value) }, t('backup.restore')),
          h('button', { class: 'btn', onclick: () => file.click() }, t('backup.file')), file,
          h('button', { class: 'btn', onclick: close }, t('common.close')))));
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
    player = newPlayer(exercises, { title: t('practice.title'), practice: true });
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
        h('button', { class: 'icon-btn', 'aria-label': t('player.quit'), onclick: async () => { if (p.i === 0 || await ask(t('player.quitQ'), t('player.quitOk'), true)) { player = null; render(); } } }, '✕'),
        h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(p.i) }, h('div', { class: 'progress-fill', style: `width:${Math.round((p.i / total) * 100)}%` })),
        h('div', { class: 'pips', role: 'img', 'aria-label': t('player.focus', { n: p.focus }) }, Array.from({ length: 5 }, (_, k) => h('span', { class: 'pip' + (k < p.focus ? ' on' : '') })))),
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
    const btn = h('button', { class: 'btn primary big', type: 'button' }, ex.type === 'card' ? t('player.gotIt') : t('player.check'));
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
        fb.append(h('b', r.typo ? t('player.typo') : pick(t('player.praise').split('|'))));
        if (r.typo) fb.append(h('span', ' ' + t('player.itIs', { tr: item.tr })));
        say(t('player.srRight'));
      } else {
        p.mistakes++; p.focus = Math.max(0, p.focus - 1);
        if (item && ex.type !== 'match') { store.noteWrong(item.id); p.missed.add(item.id); }
        const shown = item ? h('span', { class: 'ans' }, heSpan(item), item.kind === 'words' ? ' — ' + item.en : ' — ' + item.tr) : null;
        fb.append(h('b', t('player.wrong') + ' '), item ? h('span', t('player.answer') + ' ') : null, shown);
        // Give the learner a second go at what they missed, later in the same lesson.
        if (item && !p.retried.has(item.id) && ex.type !== 'match') { p.retried.add(item.id); p.queue.push(retryOf(ex)); }
        say(t('player.srWrong', { tr: item ? item.tr : '' }));
      }
      if (item && ex.type !== 'match') p.touched.add(item.id);
      if (item && E.canSpeak(item) && Speech.available && ex.type !== 'listen') Speech.play(item.speak);
      btn.textContent = t('common.continue'); btn.disabled = false; btn.focus();
      if (p.focus === 0) { btn.textContent = t('player.results'); p.outOfFocus = true; }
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
  const askShow = (item) => t('ask.show.' + item.kind);
  const askPick = (item) => t('ask.pick.' + item.kind);

  function exCard(ex, body) {
    const it = ex.item;
    body.append(h('p', { class: 'kicker' }, t('card.' + it.kind)),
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
    body.append(h('p', { class: 'kicker' }, t('listen.q')),
      h('div', { class: 'prompt-card' }, h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('listen.play'), onclick: () => Speech.play(it.speak, { user: true }) }, '🔊'),
        h('button', { class: 'link', type: 'button', onclick: () => Speech.play(it.speak, { rate: 0.7, user: true }) }, t('listen.slower')),
        h('button', { class: 'link', type: 'button', onclick: () => { player.queue[player.i] = mc(it, 'show'); render(); } }, t('listen.cant'))));
    Speech.play(it.speak);
    return optionButtons(ex, body, (o) => h('span', { class: 'opt-t he-opt' }, heSpan(o, 'opt-he'), trSpan(o, 'opt-tr')));
  }

  function exBuild(ex, body) {
    const it = ex.item;
    const answer = []; // bank keys, in order
    const bankEl = h('div', { class: 'bank', dir: 'rtl' });
    const ansEl = h('div', { class: 'answer-line', dir: 'rtl', 'aria-label': t('build.aria') });
    let readyCb = null;
    const tile = (t, inAnswer) => h('button', { class: 'word-tile he', lang: 'he', type: 'button', onclick: () => { if (player.state !== 'idle') return; if (inAnswer) answer.splice(answer.indexOf(t.key), 1); else answer.push(t.key); draw(); readyCb && readyCb(answer.length > 0); } }, S.settings.nikud ? t.text : t.plain);
    function draw() {
      ansEl.textContent = ''; bankEl.textContent = '';
      answer.forEach((k) => ansEl.append(tile(ex.bank.find((b) => b.key === k), true)));
      ex.bank.filter((b) => !answer.includes(b.key)).forEach((b) => bankEl.append(tile(b, false)));
    }
    draw();
    body.append(h('p', { class: 'kicker' }, t('build.q')), h('div', { class: 'prompt-card' }, h('span', { class: 'prompt-en' }, '“' + it.en + '”')), ansEl, bankEl,
      h('p', { class: 'hint' }, t('build.tip')));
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
    const input = h('input', { class: 'type-in', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', 'aria-label': t('type.aria'), dir: 'auto', placeholder: words ? t('type.phWords') : t('type.phLatin') });
    let readyCb = null;
    input.addEventListener('input', () => readyCb && readyCb(input.value.trim().length > 0));
    const kb = words ? h('div', { class: 'kbd', dir: 'rtl' }, HE_KEYS.map((k) => h('button', { type: 'button', class: 'key he', lang: 'he', tabindex: '-1', onclick: () => { input.value += k; input.focus(); input.dispatchEvent(new Event('input')); } }, k)),
      h('button', { type: 'button', class: 'key wide', tabindex: '-1', onclick: () => { input.value += ' '; input.focus(); input.dispatchEvent(new Event('input')); } }, t('type.space')),
      h('button', { type: 'button', class: 'key wide', tabindex: '-1', 'aria-label': t('type.backspace'), onclick: () => { input.value = input.value.slice(0, -1); input.focus(); input.dispatchEvent(new Event('input')); } }, '⌫')) : null;
    const showKb = words ? h('button', { class: 'link', type: 'button', onclick: () => { kb.hidden = !kb.hidden; } }, t('type.kb')) : null;
    if (kb) kb.hidden = true;
    body.append(
      h('p', { class: 'kicker' }, words ? t('type.q') : askShow(it)),
      h('div', { class: 'prompt-card' }, words ? h('span', { class: 'prompt-en' }, '“' + it.en + '”') : heSpan(it, 'huge-he')),
      input, showKb, kb);
    if (words) body.append(h('p', { class: 'hint' }, t('type.hint')));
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
    body.append(h('p', { class: 'kicker' }, t('match.q')), h('div', { class: 'match' }, h('div', { class: 'col' }, lb), h('div', { class: 'col' }, rb)));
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
          ? [h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, '😮‍💨'), h('h1', t('result.out')), h('p', t('result.outText'))]
          : [h('div', { class: 'stars', 'aria-label': t('result.stars', { n: r.stars }) }, [1, 2, 3].map((n) => h('span', { class: 'star' + (n <= r.stars ? ' on' : '') }, '★'))),
            h('h1', m.practice ? t('result.practice') : m.step === 'cp' ? t('result.cp') : t('result.lesson')), h('p', { class: 'xp' }, '+' + r.xp + ' XP')],
        metGoal ? h('p', { class: 'goal-hit' }, t('result.goal', { n: store.streak() })) : null,
        h('div', { class: 'stats-grid small' }, h('div', { class: 'stat' }, h('b', r.acc + '%'), h('span', t('result.acc'))), h('div', { class: 'stat' }, h('b', p.mistakes), h('span', t('result.mistakes'))), h('div', { class: 'stat' }, h('b', t('result.min', { n: Math.max(1, Math.round(r.secs / 60)) })), h('span', t('result.time')))),
        !r.failed && learned.length ? h('section', { class: 'recap' }, h('h2', t('result.learned')), h('ul', learned.map((it) => h('li', heSpan(it), h('span', { class: 'recap-m' }, (it.kind === 'words' ? '' : it.tr + ' · ') + it.en))))) : null,
        missed.length ? h('section', { class: 'recap' }, h('h2', t('result.missed')), h('ul', missed.map((it) => h('li', heSpan(it), h('span', { class: 'recap-m' }, it.tr + ' · ' + it.en))))) : null),
      h('footer', { class: 'ex-foot result-foot' },
        r.failed ? h('button', { class: 'btn primary big', onclick: () => { restart(m); } }, t('result.again')) : next ? h('button', { class: 'btn primary big', onclick: () => { player = null; startStep(next.unit, next.step); } }, t('result.next', { x: next.label })) : null,
        h('button', { class: 'btn big', onclick: () => { player = null; render(); } }, t('result.back'))));
  }
  function restart(m) { player = null; if (m.practice) { const ids = E.UNITS.filter((u) => u.items.some((it) => S.seen[it.id])).map((u) => u.id); startPractice(ids); } else startStep(m.unit, m.step); }
  function nextStepAfter(unit, step) {
    const n = plan.nextStep(S.progress, unit, step);
    if (!n) return null;
    return Object.assign(n, { label: n.step === 0 && n.unit !== unit ? n.unit.title : n.step === 'cp' ? t('learn.checkpoint') : t('learn.lesson', { n: n.step + 1 }) });
  }

  // Test hook (used by the browser tests, harmless in production).
  Speech.booted = true;
  window.__ivrit = { store, E, I18N, Partners, Safety, go, toast, startStep, startPractice, setPlan, get plan() { return plan; }, get player() { return player; }, get t() { return t; }, Speech };
  document.addEventListener('visibilitychange', () => {});
  render();
})();
