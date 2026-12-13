# Ivrit — learn Hebrew

Short, structured Hebrew lessons from the **Alef-Bet to advanced (A1–C2)**, in a single static web page. A Hebrew-only take on the lesson side of [Verba](https://github.com/SIKO-hub-cmd/Language-learning-app): units → lessons → checkpoints, XP, streaks, focus pips and stars. There are no accounts, no server and no peer chat — just lessons.

## Use it

- **Easiest:** open [`dist/ivrit.html`](dist/ivrit.html) in any modern browser. It is one self-contained file (works offline, can be emailed or hosted anywhere).
- **From source:** open `index.html` (no build step, no dependencies).
- Progress is saved in your browser. **Profile → Backup & restore** copies it as text so you can move to another device.

## What's in it

| | |
|---|---|
| **The alphabet** | 4 units before any vocabulary: the 22 letters (plus sin/shin and the five final forms) and the vowel signs (nikud). The Letters tab is a tap-to-hear reference chart. |
| **A1 → C2** | 31 units in all, 10 items each (letters/sounds first, then words and sentences): greetings, family, food, directions, numbers (A1) · shopping, routine, weather, health, past & future (A2) · work, travel, feelings, technology, plans, free time (B1) · society, arguing a case, office Hebrew, holidays (B2) · nuance, formal writing, conditionals (C1) · slang, biblical & literary phrases, ideas & rhetoric (C2). |
| **Vowel points** | A1–A2 are written with full vowel points; B1+ is unpointed, as Hebrew is normally written. A switch in Profile hides the points everywhere so you can practise reading without them. |
| **Transliteration** | Under every Hebrew item, switchable. |
| **Exercises** | New-item cards, multiple choice both ways, listening, building sentences from word tiles (right-to-left), typing (Hebrew letters *or* transliteration; points optional; one typo forgiven), pair matching. Mistakes come back later in the same lesson; 5 focus pips; 1–3 stars. |
| **Hebrew keyboard** | An on-screen keyboard for typing exercises, for anyone without a Hebrew layout. |
| **Gender notes** | Hebrew verbs and “you” change with gender, so sentences say who is speaking and notes give the other form (`רוֹצֶה` / `רוֹצָה`). |
| **Placement** | On first launch pick where you're starting (brand new / read letters / A2 / B1); earlier units open for review. |
| **Practice** | Mixed review from everything you've met, favouring words you got wrong. |
| **Daily goal & streak** | Choose 10 / 20 / 40 XP a day; a streak day is a day you reach it. |
| **Audio** | Uses the Hebrew voice on your device (text-to-speech). Where there isn't one, listening exercises switch off rather than breaking; a “Can't listen now?” link is always offered. |
| **Hosted on claude.ai** | When published as a Claude artifact it also uses a Claude voice for Hebrew audio, and syncs progress to your account across devices. Both are optional and the page works without them. |

## Develop

```bash
npm test        # course-data checks, lesson engine, answer checking, streaks, storage, sync merge
npm run build   # regenerate dist/ivrit.html (everything inlined)
```

```
index.html        loads the four scripts below
src/data.js      THE COURSE: every unit and item (edit this to change lessons)
src/engine.js    pure lesson logic: answer checking, exercise generation, unlocking (unit-tested)
src/store.js     saved progress, streaks, backup/import, merge of progress from another device
src/app.js       the interface
src/style.css
scripts/build.js inlines everything into dist/ivrit.html
test/            node:test suites (no dependencies)
```

### Adding or editing lessons

Each item in `src/data.js` is one string: `hebrew|transliteration|english|note|speak` (the last two optional). `npm test` checks that every unit has 8–10 items, nothing is duplicated, Hebrew fields contain only Hebrew, levels run in order, A1–A2 are pointed and B1+ unpointed, and that every lesson can be generated.

## Honest limits

- **The content was written by Claude and hasn't been reviewed by a native Hebrew speaker.** Vowel points and transliterations in particular may contain slips — please correct them in `src/data.js` when you spot one. The sentence examples lean modern/colloquial Israeli Hebrew; C2 includes Biblical and rabbinic phrases that are quoted for recognition, not taught as grammar.
- Lessons build reading, vocabulary, listening and sentence-building. Real fluency also needs speaking with people; there is no speech recognition.
- There is no recorded native-speaker audio: sound comes from text-to-speech, which can mispronounce unpointed words.
- Transliteration is a simple English-friendly scheme (`kh` = ח/כ, `ts` = צ, ’ = א/ע), not a formal standard.
- Progress lives in the browser (plus optional sync when hosted on claude.ai); clearing site data erases it, so use Backup.
