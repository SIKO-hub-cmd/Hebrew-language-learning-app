# Ivrit — learn Hebrew

Short, structured Hebrew lessons from the **Alef-Bet to advanced (A1–C2)**, in a single static web page. A Hebrew-only take on the lesson side of [Verba](https://github.com/SIKO-hub-cmd/Language-learning-app): units → lessons → checkpoints, XP, streaks, focus pips and stars. There are no accounts, no server and no peer chat — just lessons.

## Use it

- **Easiest:** open [`dist/ivrit.html`](dist/ivrit.html) in any modern browser. It is one self-contained file (works offline, can be emailed or hosted anywhere).
- **From source:** open `index.html` (no build step, no dependencies).
- Progress is saved in your browser. **Profile → Backup & restore** copies it as text so you can move to another device.

## What's in it

| | |
|---|---|
| **Your language** | Learn Hebrew through any of **30 languages**. English, Español, Français, Русский, Português and Deutsch are written by hand; Italiano, Nederlands, Polski, Українська, Türkçe, العربية, فارسی, हिन्दी, 中文, 日本語, 한국어, Bahasa Indonesia, Tiếng Việt, ไทย, Ελληνικά, Română, Magyar, Čeština, Svenska, አማርኛ, Filipino, Dansk, Norsk and Suomi are **machine-translated with Google Translate** and say so in the app. Meanings, notes, letter-sound explanations and the whole interface switch; the Hebrew, transliteration and your progress stay the same. Arabic and Persian get a right-to-left layout. The browser's language is picked automatically, and you can change it on the welcome screen or in Profile. |
| **Speaking partners** | The Partners tab lists other learners who have the app open and are free to talk, **at your level or higher**. Invite one; when they accept, you both get the same **Jitsi Meet** voice/video link, which opens in a new tab. Only a first name, level and course language are shown; you can block anyone (their invites are ignored from then on). Works in the version hosted on claude.ai, between people it's shared with. |
| **Terms of Use** | Full terms in [`TERMS.md`](TERMS.md), also readable in the app (welcome screen, Profile, Partners). They cover eligibility (13+ for speaking partners, with 13–17s kept in their own group), the service and its accuracy limits, speaking partners and Jitsi Meet, community rules, blocking/reporting/bans, privacy, ownership, warranty and liability, changes and contact. Learners accept them before using speaking partners, and are asked again whenever `version` in `src/terms.js` changes. |
| **Child safety & anti-discrimination** | Before using speaking partners, learners choose their age group once: **13–17 are only ever matched with 13–17, adults only with adults**, and under-13s can't use partners. Display names are stripped of links, e-mails, @handles and phone numbers; calls start voice-only (cameras off); teens get specific safety advice. Rules forbid discrimination and hate (race, religion — antisemitism and Islamophobia named — nationality, gender, sexuality, disability, age, accent…) and any sexual talk with or about a young person. **Child-safety and discrimination reports are marked 🚨 urgent and shown first** to moderators. |
| **Community rules & reports** | Learners agree to five community rules (and the Terms) before they can talk to anyone. Anyone can be **reported** from their card, an invite or a finished call: pick what happened, add details, and the report goes to the app's owner and editors (the reported learner isn't told and is blocked for the reporter). Owners and editors get a **Reports to review** list on the Partners page where they can **ban** an account from speaking partners in every copy of the app, lift a ban, or mark a report reviewed. |
| **The alphabet** | 4 units before any vocabulary: the 22 letters (plus sin/shin and the five final forms) and the vowel signs (nikud). The Letters tab is a tap-to-hear reference chart. |
| **Your goal** | First launch asks **what you want to achieve** — travel, work & career, family & friends, prayer/Bible/texts, living in Israel, films/music/news, or just curiosity — and shapes the course around it. The most relevant units move to the front of each level, units that matter less are marked *optional* (they never block your progress), and **two extra units written for that goal** appear (e.g. “Around town” and “When things go wrong” for travel; “Roots & the text” for Bible readers). The exercise mix tilts too: travel and family goals get more listening, prayer/Bible and culture goals more reading practice, work and living-in-Israel goals more typing and sentence building. Change it any time from the chip on the Learn page; everything you've completed is kept. |
| **Your time** | It also asks **how much time you have each day** (5 / 10 / 20 / 30 min). That sets the **length of every lesson** — about 3, 6 or 10 minutes (≈12, 20 or 25+ exercises; checkpoints and practice scale the same way) — plus how much XP a lesson earns and your daily target, so a streak day is achievable in the time you chose. |
| **A1 → C2** | 31 core units (plus 12 goal units), 10 items each (letters/sounds first, then words and sentences): greetings, family, food, directions, numbers (A1) · shopping, routine, weather, health, past & future (A2) · work, travel, feelings, technology, plans, free time (B1) · society, arguing a case, office Hebrew, holidays (B2) · nuance, formal writing, conditionals (C1) · slang, biblical & literary phrases, ideas & rhetoric (C2). |
| **Vowel points** | A1–A2 are written with full vowel points; B1+ is unpointed, as Hebrew is normally written. A switch in Profile hides the points everywhere so you can practise reading without them. |
| **Transliteration** | Under every Hebrew item, switchable. |
| **Exercises** | New-item cards, multiple choice both ways, listening, building sentences from word tiles (right-to-left), typing (Hebrew letters *or* transliteration; points optional; one typo forgiven), pair matching. Mistakes come back later in the same lesson; 5 focus pips; 1–3 stars. |
| **Hebrew keyboard** | An on-screen keyboard for typing exercises, for anyone without a Hebrew layout. |
| **Gender notes** | Hebrew verbs and “you” change with gender, so sentences say who is speaking and notes give the other form (`רוֹצֶה` / `רוֹצָה`). |
| **Placement** | On first launch also pick where you're starting (brand new / read letters / A2 / B1); earlier units open for review. |
| **Practice** | Mixed review from everything you've met, favouring words you got wrong. |
| **Daily goal & streak** | Set by your time per day (10–45 XP); a streak day is a day you reach it. |
| **Audio** | Uses the Hebrew voice on your device (text-to-speech). Where there isn't one, listening exercises switch off rather than breaking; a “Can't listen now?” link is always offered. |
| **Hosted on claude.ai** | When published as a Claude artifact it also uses a Claude voice for Hebrew audio, and syncs progress to your account across devices. Both are optional and the page works without them. |

## Develop

```bash
npm test        # course-data checks, lesson engine, answer checking, streaks, storage, sync merge
npm run build   # regenerate dist/ivrit.html (everything inlined)
```

```
index.html        loads the four scripts below
src/data.js      THE COURSE: every unit and item, the goals and the time-per-day options (edit this to change lessons)
src/i18n.js      interface languages: the English interface strings and the language registry
src/lang/*.js    one file per course language: interface strings + a translation of every unit, item and note
src/engine.js    pure lesson logic: answer checking, goal paths, exercise generation by length, unlocking (unit-tested)
src/store.js     saved progress, streaks, backup/import, merge of progress from another device
src/app.js       the interface
src/style.css
scripts/build.js inlines everything into dist/ivrit.html
test/            node:test suites (no dependencies)
```

### Adding a goal or goal units

A goal in `src/data.js` (`GOALS`) lists `core` units (moved to the front of their level), `optional` units (never block the next one), and a `mix` (`listen`, `read`, `write`, `balanced`). Goal-only units are ordinary units with `goal: '<goal id>'` and `level: 2` or `3`; `npm test` checks every reference and that each goal has two.

### Adding or editing a course language

Copy `src/lang/es.js` to `src/lang/<code>.js`, change the code and name, translate, and add a `<script>` line for it in `index.html`. Hebrew quoted in an English note is written `{1}`, `{2}`… in the translation (in order of appearance) and filled back in, so the Hebrew is never retyped. `npm test` checks that every interface string, unit, item and note is translated, that placeholders like `{n}` survive, that every `{1}` is used, and that no unit ends up with two identical meanings. If you add or reorder items in `src/data.js`, the test tells you which language files need the same change.

Machine-translated languages are made with `scripts/i18n-sheet.js`: `sheet <codes…>` prints a CSV of every English string with `=GOOGLETRANSLATE()` formulas; import it into Google Sheets, let it fill, export it as CSV and run `import <file.csv>` to write the language files. Hand fixes go in its `OVERRIDES` table so they survive a re-import.

### Checking translations against Google Translate

`scripts/check-translations.js` compares each Hebrew word with Google Translate's reading of it in every hand-written course language and lists the ones that disagree, in `reports/translation-check.md`. It runs with a Cloud Translation key (`GOOGLE_TRANSLATE_KEY`) or from a filled Google Sheet (`--sheet`, then `--csv`).

### Adding or editing lessons

Each item in `src/data.js` is one string: `hebrew|transliteration|english|note|speak` (the last two optional). `npm test` checks that every unit has 8–10 items, nothing is duplicated, Hebrew fields contain only Hebrew, levels run in order, A1–A2 are pointed and B1+ unpointed, and that every lesson can be generated.

## Honest limits

- **The Terms of Use were drafted by Claude, not a lawyer.** They are a sensible starting point, not legal advice; have them checked for where you are before relying on them, especially if you share Ivrit publicly or charge for it.

- **The content and its translations were written by Claude and haven't been reviewed by native speakers.** Vowel points and transliterations in particular may contain slips — please correct them in `src/data.js` when you spot one. The sentence examples lean modern/colloquial Israeli Hebrew; C2 includes Biblical and rabbinic phrases that are quoted for recognition, not taught as grammar.
- Lessons build reading, vocabulary, listening and sentence-building. Speaking practice happens with other learners through the Partners tab; there is no speech recognition.
- **The 24 machine-translated course languages come straight from Google Translate** (with the navigation labels corrected by hand). Expect awkward or wrong phrases, especially in short labels and notes.
- **Age groups are self-declared.** Nothing can verify someone's age, so an adult could lie; that's why child-safety reports are urgent, false age groups are a bannable breach, and teens get safety advice. On claude.ai, accounts are for adults only, so in practice every learner there will be 18+.
- Reports are stored with the app's shared data, so a learner can only send one if they were given at least contributor ("can interact") access when the app was shared; view-only learners still block the person, and are told their report wasn't sent. Bans hide an account from speaking partners; they can't stop someone joining a Jitsi link they already have.
- Speaking partners: the claude.ai page can't use your microphone, so calls happen on Jitsi Meet (a free third-party service, which may ask the first person in a call to sign in). Learners only see each other if the artifact is shared with them. There is no moderation beyond blocking.
- There is no recorded native-speaker audio: sound comes from text-to-speech, which can mispronounce unpointed words.
- Transliteration is a simple English-friendly scheme (`kh` = ח/כ, `ts` = צ, ’ = א/ע), not a formal standard.
- Goal paths and lesson lengths are rules of thumb, not measured: the “about N minutes” figures are estimates, and the goal-to-unit choices are my judgement of what helps most for each aim.
- Progress lives in the browser (plus optional sync when hosted on claude.ai); clearing site data erases it, so use Backup.
