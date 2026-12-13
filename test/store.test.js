const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../src/store.js');

const fake = () => { const m = {}; return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = v; }, m }; };

test('streak counts consecutive goal days and survives an unfinished today', () => {
  const today = new Date(2026, 11, 13); // 13 Dec 2026 (local)
  const d = (n) => S.dayKey(S.addDays(today, -n));
  assert.equal(S.streak({}, 20, today), 0);
  assert.equal(S.streak({ [d(0)]: 20 }, 20, today), 1);
  assert.equal(S.streak({ [d(1)]: 25, [d(2)]: 20 }, 20, today), 2, 'today not done yet keeps yesterday’s streak');
  assert.equal(S.streak({ [d(0)]: 20, [d(1)]: 19, [d(2)]: 40 }, 20, today), 1, 'a missed goal breaks it');
  assert.equal(S.streak({ [d(0)]: 20, [d(1)]: 20 }, 40, today), 0, 'goal is configurable');
  // Crossing a month and a year boundary.
  const jan1 = new Date(2027, 0, 1);
  assert.equal(S.streak({ '2026-12-31': 30, '2026-12-30': 30, '2027-01-01': 30 }, 20, jan1), 3);
});

test('state persists, merges with defaults, and resets', () => {
  const ls = fake();
  const a = S.createStore(ls);
  a.state.name = 'Dana'; a.addXp(15); a.recordStep('a1:0', 2); a.recordStep('a1:0', 1); a.noteWrong('a1:2'); a.save();
  const b = S.createStore(ls);
  assert.equal(b.state.name, 'Dana');
  assert.equal(b.state.xp, 15);
  assert.equal(b.state.progress.lessons['a1:0'], 2, 'keeps the best stars');
  assert.equal(b.state.settings.dailyGoal, 20, 'defaults filled in');
  assert.equal(b.today(), 15);
  b.noteRight('a1:2'); assert.equal(b.state.weak['a1:2'], undefined);
  b.reset();
  assert.equal(S.createStore(ls).state.xp, 0);
});

test('survives corrupt or unavailable storage', () => {
  const bad = { getItem: () => '{not json', setItem: () => { throw new Error('quota'); } };
  const s = S.createStore(bad);
  assert.equal(s.state.xp, 0);
  s.addXp(5); s.save(); // must not throw
  const none = S.createStore(null); none.addXp(3); none.save();
  assert.equal(none.state.xp, 3);
});

test('export / import round-trips and rejects junk', () => {
  const a = S.createStore(fake()); a.recordStep('l1:0', 3); a.addXp(10);
  const text = a.exportJSON();
  const b = S.createStore(fake()); b.importJSON(text);
  assert.equal(b.state.progress.lessons['l1:0'], 3);
  assert.equal(b.state.onboarded, true);
  assert.throws(() => b.importJSON('{"hello":1}'));
  assert.throws(() => b.importJSON('nope'));
});

test('reset and import keep the same state object, so views never go stale', () => {
  const s = S.createStore(fake());
  const ref = s.state;
  s.addXp(10); s.reset();
  assert.equal(ref, s.state); assert.equal(ref.xp, 0);
  const other = S.createStore(fake()); other.addXp(7); other.recordStep('a1:0', 2);
  s.importJSON(other.exportJSON());
  assert.equal(ref.xp, 7); assert.equal(ref.progress.lessons['a1:0'], 2);
});

test('merging progress from another device loses nothing', () => {
  const a = S.createStore(fake()); a.state.onboarded = true;
  a.recordStep('a1:0', 2); a.recordStep('a1:1', 1); a.addXp(30); a.state.seen['a1:0'] = 1; a.state.progress.startLevel = 2;
  const b = S.createStore(fake());
  b.recordStep('a1:0', 3); b.recordStep('a2:0', 1); b.addXp(50); b.state.seen['a2:0'] = 1; b.noteWrong('a1:3'); b.state.name = 'Dana';
  a.mergeRemote(JSON.parse(b.exportJSON()));
  assert.equal(a.state.progress.lessons['a1:0'], 3, 'best stars');
  assert.equal(a.state.progress.lessons['a1:1'], 1);
  assert.equal(a.state.progress.lessons['a2:0'], 1);
  assert.equal(a.state.xp, 50);
  assert.equal(a.state.progress.startLevel, 0);
  assert.equal(a.state.name, 'Dana');
  assert.deepEqual(Object.keys(a.state.seen).sort(), ['a1:0', 'a2:0']);
  assert.equal(a.state.weak['a1:3'], 1);
  assert.equal(a.state.onboarded, true);
  assert.equal(a.mergeRemote(null), false);
  assert.equal(a.mergeRemote({ nope: 1 }), false);
});

test('goal and pace default sensibly, survive a round trip, and merge from the side that has a plan', () => {
  const d = S.createStore(fake());
  assert.equal(d.state.goal, 'general'); assert.equal(d.state.pace, 'p10'); assert.equal(d.state.planned, false);
  const a = S.createStore(fake()); a.state.onboarded = true;                   // never chose a plan
  const b = S.createStore(fake()); b.state.goal = 'travel'; b.state.pace = 'p5'; b.state.planned = true;
  a.mergeRemote(JSON.parse(b.exportJSON()));
  assert.equal(a.state.goal, 'travel'); assert.equal(a.state.pace, 'p5'); assert.equal(a.state.planned, true);
  const c = S.createStore(fake()); c.state.goal = 'work'; c.state.pace = 'p20'; c.state.planned = true;
  c.mergeRemote(JSON.parse(b.exportJSON()));
  assert.equal(c.state.goal, 'work', 'local plan wins when both chose one');
  const e = S.createStore(fake()); e.importJSON(c.exportJSON());
  assert.equal(e.state.goal, 'work'); assert.equal(e.state.pace, 'p20');
});

test('normalize upgrades saves from before goals existed', () => {
  const ls = fake();
  ls.setItem(S.KEY, JSON.stringify({ v: 1, onboarded: true, xp: 40, settings: { dailyGoal: 40, nikud: true, translit: true, rate: 0.85 }, progress: { lessons: { 'a1:0': 2 }, startUnit: 4 } }));
  const norm = (st) => { const p = st.progress; if ('startUnit' in p) { p.startLevel = p.startUnit ? 1 : 0; delete p.startUnit; } return st; };
  const s = S.createStore(ls, norm);
  assert.equal(s.state.progress.startLevel, 1); assert.equal('startUnit' in s.state.progress, false);
  assert.equal(s.state.progress.lessons['a1:0'], 2); assert.equal(s.state.xp, 40);
  assert.equal(s.state.goal, 'general');
});

test('speaking-partner settings: name kept locally, block lists combine, junk is cleaned', () => {
  const a = S.createStore(fake()); a.state.partner.name = 'Noa'; a.state.partner.blocked = ['u1'];
  const b = S.createStore(fake()); b.state.partner.name = 'Other'; b.state.partner.blocked = ['u2', 'u1'];
  a.mergeRemote(JSON.parse(b.exportJSON()));
  assert.equal(a.state.partner.name, 'Noa');
  assert.deepEqual([...a.state.partner.blocked].sort(), ['u1', 'u2']);
  const c = S.createStore(fake());
  assert.equal(c.mergeRemote({ ...JSON.parse(c.exportJSON()), partner: { name: 7, blocked: 'u3' } }), true);
  assert.deepEqual(c.state.partner, { name: '7', blocked: [], agreed: '', age: '' });
});
