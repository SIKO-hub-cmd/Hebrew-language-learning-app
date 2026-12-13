const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const T = require('../src/terms.js');

test('terms have a version, every section has a heading and text, and TERMS.md matches', () => {
  assert.match(T.version, /^\d{4}-\d{2}-\d{2}(\.\d+)?$/);
  assert.ok(T.sections.length >= 10);
  for (const s of T.sections) {
    assert.ok(s.h && s.body.length, s.h);
    for (const b of s.body) assert.ok(Array.isArray(b) ? b.every((x) => typeof x === 'string' && x.length) : typeof b === 'string' && b.length, s.h);
  }
  const md = T.markdown();
  for (const s of T.sections) assert.ok(md.includes('## ' + s.h));
  const file = path.join(__dirname, '..', 'TERMS.md');
  if (fs.existsSync(file)) assert.equal(fs.readFileSync(file, 'utf8'), md, 'run npm run build to refresh TERMS.md');
});

test('the terms cover what the app actually does', () => {
  const md = T.markdown();
  for (const must of ['13–17', 'zero tolerance', 'antisemitism', 'police', 'Jitsi Meet', 'report', 'ban', 'block', 'Anthropic', 'machine', 'as is', 'English text applies']) assert.ok(md.includes(must), must);
});
