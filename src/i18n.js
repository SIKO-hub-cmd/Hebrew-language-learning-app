/* Interface languages. The course teaches Hebrew; this decides the language it is explained in.
 *
 * English lives here. Every other language is a file in src/lang/ that calls HEB_I18N.add(code, pack):
 *   pack.name     – the language's own name, shown in the picker
 *   pack.plural   – optional (n) => form index, for strings written "one|few|many"
 *   pack.ui       – interface strings, same keys as EN below (missing keys fall back to English)
 *   pack.levels   – the 7 level names, in order
 *   pack.goals    – { goalId: [title, blurb] }
 *   pack.paces    – { paceId: name }
 *   pack.units    – { unitId: [title, blurb, ['meaning|note', …one per item, in the same order as data.js]] }
 * A note must be present in the translation exactly when the English item has one, and must quote the same
 * Hebrew: the tests check both.
 */
(function (root) {
  const EN = {
    // navigation & top bar
    'nav.learn': 'Learn', 'nav.letters': 'Letters', 'nav.practice': 'Practice', 'nav.profile': 'Profile',
    'nav.aria': 'Main', 'stats.aria': 'Your stats',
    'top.streakTitle': 'Days in a row you reached your daily goal', 'top.streak': 'day streak',
    'top.xpTitle': 'Total experience points', 'top.todayTitle': 'Today’s progress toward your daily goal', 'top.today': '{a}/{b} XP today',
    // plan picker
    'plan.units': '{n} units on your path', 'plan.optional': '{n} marked optional', 'plan.extra': '{n} extra for “{goal}”',
    'plan.preview': 'Your plan: {bits}. Lessons take about {min} minutes; daily target {xp} XP.',
    'plan.goalQ': 'What do you want to achieve with Hebrew?', 'plan.timeQ': 'How much time can you give each day?',
    'plan.paceTitle': '{name} · {min} min a day',
    'plan.hint.quick': 'Short, focused lessons', 'plan.hint.standard': 'Standard-length lessons', 'plan.hint.deep': 'Longer lessons with extra practice',
    'plan.paceXp': '{xp} XP daily target',
    'plan.aria': 'Your goal and time', 'plan.keep': 'Changing your plan keeps everything you’ve completed. Units are reordered and extra ones for your goal appear.',
    'plan.save': 'Save plan', 'plan.updated': 'Plan updated.',
    'common.cancel': 'Cancel', 'common.close': 'Close', 'common.ok': 'OK', 'common.continue': 'Continue',
    // welcome
    'welcome.lang': 'Course language', 'welcome.title': 'Learn Hebrew',
    'welcome.text': 'Lessons built around what you want to do with Hebrew — from the alphabet to advanced — with vowel points, transliteration and audio. Free, private, and it works offline.',
    'welcome.s0': 'I’m brand new to Hebrew', 'welcome.s0d': 'Start with the alphabet and read your first words.',
    'welcome.s1': 'I can read the letters', 'welcome.s1d': 'Skip the Alef-Bet; start with greetings and basics (A1).',
    'welcome.s2': 'I know some everyday Hebrew', 'welcome.s2d': 'Start at A2 — shopping, routines, the past and future.',
    'welcome.s3': 'I can hold a simple conversation', 'welcome.s3d': 'Start at B1 — work, travel, opinions (no vowel points).',
    'welcome.startQ': 'Where are you starting?', 'welcome.nameQ': 'What should we call you? (optional)',
    'welcome.go': 'Build my plan', 'welcome.fine': 'You can change your goal and time any time. Progress is saved only in this browser.',
    // learn path
    'learn.checkpoint': 'Checkpoint', 'learn.lesson': 'Lesson {n}', 'learn.upNext': 'Up next', 'learn.upNextName': '{name}, up next',
    'learn.about': 'about {n} min', 'learn.doneTitle': 'You finished the whole course! 🎉', 'learn.doneText': 'Keep it fresh with Practice, or replay any lesson below.',
    'learn.chipTitle': 'Change your goal and time per day', 'learn.minDay': '{n} min a day', 'learn.change': 'Change',
    'learn.nudgeTitle': 'Make this course yours',
    'learn.nudgeText': 'Tell us what you want to achieve with Hebrew and how long you can study each day. We’ll reorder the units, add some just for your goal, and set the lesson length.',
    'learn.chooseGoal': 'Choose my goal',
    'learn.voiceBroken': 'ℹ️ This device’s Hebrew voice isn’t playing, so listening exercises are switched off. Everything else works. (Chrome, Edge and Safari on most phones and computers have one.)',
    'learn.noVoice': 'ℹ️ No Hebrew voice was found on this device, so listening exercises are switched off. Everything else works. (Chrome, Edge and Safari on most phones and computers have one.)',
    'learn.units': '{a}/{b} units', 'learn.locked': 'locked', 'learn.stars': '{n} stars', 'learn.skipped': 'skipped',
    'tag.goal': '🎯 Made for your goal', 'tag.core': '★ Key for your goal', 'tag.opt': 'Optional — won’t hold you up',
    // letters page
    'letters.letters': 'Letters', 'letters.vowels': 'Vowel signs', 'letters.how': 'How Hebrew is written',
    'letters.t1b': 'Right to left.', 'letters.t1': 'Lines start on the right and run left. Books open from what would be the back of a book in English.',
    'letters.t2b': 'No capitals.', 'letters.t2': 'Each letter has one form — except five that change shape at the end of a word (ך ם ן ף ץ).',
    'letters.t3b': 'Vowels are tiny.', 'letters.t3': 'Dots and dashes under the letters. Everyday Hebrew leaves most of them out, so you learn to read without them (switch them off in Profile).',
    'letters.t4b': 'Some letters share a sound.', 'letters.t4': 'ט and ת both say “t”; כּ and ק both say “k”; ס and שׂ both say “s”; and א and ע are both silent for most speakers.',
    // practice
    'practice.title': 'Practice', 'practice.text': 'A mixed set of questions from everything you’ve learned so far. Words you’ve missed come up more often.',
    'practice.start': 'Start practice', 'practice.locked': 'Finish your first lesson to unlock practice.', 'practice.tricky': 'Tricky for you',
    // profile
    'profile.progressOf': '{name}’s progress', 'profile.progress': 'Your progress',
    'profile.level': 'current level', 'profile.xp': 'total XP', 'profile.streak': 'day streak', 'profile.lessons': 'lessons & checkpoints', 'profile.words': 'words & letters met',
    'profile.plan': 'Your plan', 'profile.minutes': '{n} minutes a day', 'profile.planNote': 'Lessons take about {min} minutes. Daily target: {xp} XP. {mix}',
    'mix.listen': 'Your exercises lean towards listening.', 'mix.read': 'Your exercises lean towards reading Hebrew script.',
    'mix.write': 'Your exercises lean towards building and typing Hebrew.', 'mix.balanced': 'You get an even mix of exercises.',
    'profile.changePlan': 'Change goal or time', 'profile.settings': 'Settings',
    'profile.lang': 'Course language', 'profile.langHint': 'The language used for meanings, notes and the interface. Your progress stays the same.',
    'profile.nikud': 'Vowel points (nikud)', 'profile.nikudHint': 'The dots and dashes under letters. Turn off to read Hebrew as it appears in newspapers.',
    'profile.translit': 'Transliteration', 'profile.translitHint': 'Show the sound in Latin letters under Hebrew.',
    'profile.speed': 'Speech speed', 'profile.slow': 'Slow', 'profile.normal': 'Normal', 'profile.fast': 'Fast', 'profile.name': 'Your name',
    'profile.data': 'Your data', 'profile.dataCloud': 'Your progress is saved in this browser and synced to your account, so it follows you between devices.',
    'profile.dataLocal': 'Everything is stored in this browser only. Save a backup to move to another device.',
    'profile.backup': 'Backup & restore', 'profile.reset': 'Start over', 'profile.resetQ': 'Erase all progress and start over?', 'profile.resetOk': 'Erase everything',
    // sound
    'sound.play': 'Play pronunciation', 'sound.test': '🔊 Test sound', 'sound.audio': 'Audio: {name}.',
    'sound.none': 'No Hebrew voice found on this device, so listening exercises are off.',
    'sound.noneHosted': 'No Hebrew voice found on this device and the Claude voice isn’t available here, so listening exercises are off.',
    'sound.playing': 'Playing “{text}” with {name}…',
    'sound.ok': '✓ Sound started ({engine}). If you heard nothing, turn the volume up and check your phone isn’t on silent.',
    'sound.engCloud': 'Claude voice', 'sound.engDevice': 'device voice',
    'sound.fail': '✗ No sound: {err}. {tail}', 'sound.retry': 'Try again — the other voice will be used.', 'sound.off': 'Listening exercises are off; everything else works.',
    'sound.nameDevice': 'your device’s voice ({v})', 'sound.nameCloud': 'a Claude voice', 'sound.nameNone': 'none',
    'sound.toast': '🔇 Couldn’t play sound: {err}. {tail}', 'sound.tapRetry': 'Tap 🔊 to try again.', 'sound.seeTest': 'Profile → Test sound has details.',
    'err.nothing': 'nothing to say', 'err.broken': 'your device’s Hebrew voice isn’t working', 'err.noVoice': 'no Hebrew voice on this device',
    'err.tap': 'the browser wants a tap first', 'err.device': 'device voice error: {e}', 'err.noStart': 'the device voice did not start',
    'err.unavailable': 'device voice unavailable', 'err.cloudOff': 'the Claude voice is turned off for this page',
    'err.busy': 'the Claude voice is busy — try again in a moment', 'err.rate': 'too many plays for now — try again shortly', 'err.cloud': 'the Claude voice failed ({e})',
    // backup
    'backup.title': 'Backup & restore', 'backup.help': 'To save: copy this text somewhere safe. To restore: paste a saved backup over it and press Restore.',
    'backup.aria': 'Backup text', 'backup.copy': 'Copy', 'backup.copied': 'Copied.', 'backup.copyManual': 'Press copy on your keyboard to copy the selected text.',
    'backup.download': 'Download file', 'backup.restore': 'Restore', 'backup.file': 'Choose file…', 'backup.restored': 'Progress restored.', 'backup.bad': 'That text is not a backup.',
    // lesson player
    'player.quit': 'Quit lesson', 'player.quitQ': 'Quit this lesson? Your progress in it will be lost.', 'player.quitOk': 'Quit',
    'player.focus': '{n} of 5 focus left', 'player.gotIt': 'Got it', 'player.check': 'Check',
    'player.typo': 'Right — watch the spelling', 'player.praise': 'Correct!|Nice!|Well done!|Yes!', 'player.itIs': 'It’s {tr}.',
    'player.srRight': 'Correct', 'player.wrong': 'Not quite.', 'player.answer': 'Answer:', 'player.srWrong': 'Not quite. The answer is {tr}',
    'player.results': 'See results',
    'ask.show.words': 'What does this mean?', 'ask.show.letters': 'What is this letter called?', 'ask.show.syllables': 'What sound does this make?',
    'ask.pick.words': 'Which one means', 'ask.pick.letters': 'Which letter is called', 'ask.pick.syllables': 'Which one sounds like',
    'card.words': 'New word', 'card.letters': 'New letter', 'card.syllables': 'New vowel sign',
    'listen.q': 'Tap what you hear', 'listen.play': 'Play the audio', 'listen.slower': '🐢 Slower', 'listen.cant': 'Can’t listen now? Show me the word',
    'build.q': 'Build this in Hebrew', 'build.aria': 'Your sentence', 'build.tip': 'Tip: Hebrew reads right to left — your first word goes on the right.',
    'type.aria': 'Your answer', 'type.phWords': 'Hebrew letters or transliteration', 'type.phLatin': 'Type it in Latin letters',
    'type.space': 'space', 'type.backspace': 'Backspace', 'type.kb': '⌨️ Hebrew keyboard', 'type.q': 'Write this in Hebrew',
    'type.hint': 'Type Hebrew letters (vowel points not needed) or the sound in Latin letters, like “toda”.',
    'match.q': 'Match the pairs',
    // results
    'result.out': 'Out of focus', 'result.outText': 'Too many slips this time — that’s normal! Have another go; the words will stick.',
    'result.stars': '{n} of 3 stars', 'result.practice': 'Practice complete', 'result.cp': 'Checkpoint passed!', 'result.lesson': 'Lesson complete!',
    'result.goal': '🔥 Daily goal reached! Day streak: {n}', 'result.acc': 'accuracy', 'result.mistakes': 'mistakes', 'result.time': 'time', 'result.min': '{n} min',
"nav.partners": "Partners",
    "partners.title": "Speaking partners",
    "partners.intro": "Practise speaking Hebrew with other learners who have this app open right now. You see learners at your level ({level}) or higher.",
    "partners.safe1": "Use your first name only, and never share your address, phone number or other personal details.",
    "partners.safe2": "Calls open in Jitsi Meet, a free video-call service, in a new tab. Leave whenever you like.",
    "partners.safe3": "Block hides someone and ignores their invites from then on.",
    "partners.unavailable": "Speaking partners work in the version of this app hosted on claude.ai, once it has been shared with other learners.",
    "partners.connecting": "Connecting to other learners… If nothing appears, live features aren’t available on this page.",
    "partners.name": "Name others see",
    "partners.available": "I’m free to talk now",
    "partners.availableHint": "While this is on and the page is open, other learners can see your name, level and course language.",
    "partners.offHint": "Turn on “I’m free to talk now” to see who is online and to receive invites.",
    "partners.online": "Learners online at your level or higher",
    "partners.nobody": "Nobody at your level or higher is free right now. Keep this page open — invites appear here.",
    "partners.invite": "📞 Invite to a call",
    "partners.waiting": "Waiting… (cancel)",
    "partners.noAnswer": "No answer — the invite was cancelled.",
    "partners.incoming": "{name} ({level}) invites you to practise speaking",
    "partners.accept": "Accept",
    "partners.decline": "Decline",
    "partners.block": "Block",
    "partners.ready": "Your call with {name} is ready",
    "partners.readyText": "You both get the same link. It opens Jitsi Meet in a new tab — allow your microphone there. Try to speak only Hebrew!",
    "partners.join": "Join the call",
    "partners.done": "Done",
    "partners.unblock": "Unblock everyone ({n})",
    "partners.unblocked": "Unblocked.",
    "partners.anon": "Learner",
    "profile.machine": "This language was translated automatically by Google Translate and may contain mistakes.",
        "partners.report": "Report",
    "partners.banned": "You’ve been removed from speaking partners for breaking the community rules.",
    "rules.title": "Community rules",
    "rules.1": "Respect everyone — no discrimination or hate because of race, ethnicity, nationality, religion, sex, gender identity, sexual orientation, disability, age or accent.",
    "rules.2": "Nothing sexual, ever. Sexual talk with or about a young person is never allowed and may be reported to the police.",
    "rules.3": "Speaking practice only — no selling, advertising or spam.",
    "rules.4": "Never ask anyone for personal details, money or contact outside this app.",
    "rules.5": "Don’t record a call without the other person’s permission.",
    "rules.enforce": "Report anyone who breaks these rules. People who break them can be removed from speaking partners.",
    "rules.needAgree": "Agree to the community rules above to talk with other learners.",
    "report.title": "Report {name}",
    "report.why": "What happened?",
    "report.r_harass": "Harassment, bullying or insults",
    "report.r_sexual": "Sexual, violent or inappropriate behaviour",
    "report.r_spam": "Selling, advertising or spam",
    "report.r_personal": "Asked for personal details, money or contact outside the app",
    "report.r_other": "Something else that breaks the community rules",
    "report.details": "Details (optional)",
    "report.detailsHint": "What was said or done, and when. Don’t include your own personal details.",
    "report.privacy": "Your report goes to the people who run this app, together with your account. {name} isn’t told. They’ll also be blocked for you.",
    "report.send": "Send report",
    "report.pick": "Choose what happened first.",
    "report.sent": "Report sent. {name} is blocked.",
    "report.failed": "The report couldn’t be sent (you may not have permission to submit here). {name} is blocked for you.",
    "mod.title": "Reports to review",
    "mod.hint": "Only you and the app’s editors see this. A ban removes that account from speaking partners in every copy of the app.",
    "mod.none": "No open reports.",
    "mod.item": "{name} ({level}) — {reason}",
    "mod.by": "Reported by account {id}… · {when}",
    "mod.ban": "Ban from partners",
    "mod.banAsk": "Ban {name} from speaking partners?",
    "mod.unban": "Lift ban",
    "mod.done": "Mark reviewed",
    "mod.reviewed": "Reviewed",
    "mod.banned": "Banned",
    "mod.noId": "No account id, so this learner can’t be banned.",
    "mod.history": "Reviewed reports ({n})",
    "mod.failed": "That didn’t save. Try again.",
    "terms.read": "Read the Terms of Use",
    "terms.welcome": "By using Ivrit you agree to its Terms of Use.",
    "terms.englishOnly": "The Terms of Use are written in English, and the English text is the one that applies.",
    "rules.agreeTerms": "I agree to the Terms of Use and the community rules",
    "rules.changed": "The Terms of Use have changed. Please read them and agree again.",
    "rules.6": "Be kind and patient with every learner — no harassment, bullying or insults.",
    "report.r_child": "Child safety: sexual talk with or about a young person, or an adult pretending to be a teen",
    "report.r_discrim": "Discrimination or hate (race, religion, nationality, gender, sexuality, disability, accent…)",
    "age.q": "How old are you?",
    "age.why": "To keep young learners safe, learners aged 13–17 are only matched with other 13–17-year-olds, and adults only with adults. You choose this once.",
    "age.u13": "Under 13",
    "age.teen": "13–17",
    "age.adult": "18 or older",
    "age.u13Note": "Speaking partners is for learners aged 13 and over. You can still use all the lessons.",
    "age.teenNote": "You’ll only be matched with other learners aged 13–17. Ask a parent or guardian before you use speaking partners.",
    "age.adultNote": "You’ll only be matched with other adults.",
    "age.locked": "Age group: {group}",
    "age.confirm": "Your age group is {group}? You can’t change it later.",
    "age.pick": "Choose your age group first.",
    "age.save": "Save",
    "partners.teenSafe": "Keep your camera off, never send photos, and never agree to meet anyone. If someone makes you uncomfortable, leave the call, report them and tell a parent or another adult you trust.",
    "partners.nameHint": "First name only — no surname, age, school, place or contact details.",
    "mod.urgent": "Urgent",
    "mod.teens": "Involves the 13–17 group",
    'result.learned': 'In this lesson', 'result.missed': 'Worth another look', 'result.again': 'Try again', 'result.next': 'Next: {x}', 'result.back': 'Back to path'
  };

  const PACKS = { en: { name: 'English', ui: EN } };
  const LANGS = [{ code: 'en', name: 'English' }];
  function add(code, pack) {
    PACKS[code] = pack;
    if (!LANGS.some((l) => l.code === code)) LANGS.push({ code, name: pack.name });
  }
  // The first language the browser prefers that we have, else English.
  function detect(prefs) {
    for (const p of prefs || []) {
      let code = String(p || '').toLowerCase().split('-')[0];
      code = { nb: 'no', nn: 'no', fil: 'tl' }[code] || code; // browsers name these differently
      if (PACKS[code]) return code;
    }
    return 'en';
  }
  // A translator for one language: t('key', { vars }) with English as the fallback for anything missing.
  function translator(code) {
    const pack = PACKS[code] || PACKS.en;
    const t = (key, vars) => {
      let s = pack.ui[key];
      if (s == null) s = EN[key];
      if (s == null) return key;
      if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
      return s;
    };
    t.code = PACKS[code] ? code : 'en';
    t.pack = pack;
    return t;
  }

  const api = { EN, PACKS, LANGS, add, detect, translator };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HEB_I18N = api;
})(typeof window !== 'undefined' ? window : globalThis);
