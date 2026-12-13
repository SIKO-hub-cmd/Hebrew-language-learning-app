/* Deutsch. {1}, {2}… stand for the Hebrew quoted in the English text (see src/i18n.js). */
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('../i18n.js') : root.HEB_I18N;
  I.add('de', {
    name: 'Deutsch',
    ui: {
      "nav.partners": "Partner",
      "partners.title": "Sprechpartner",
      "partners.intro": "Übe Hebräisch sprechen mit anderen Lernenden, die die App gerade geöffnet haben. Du siehst Lernende auf deinem Niveau ({level}) oder höher.",
      "partners.safe1": "Nutze nur deinen Vornamen und gib nie Adresse, Telefonnummer oder andere persönliche Daten weiter.",
      "partners.safe2": "Anrufe öffnen sich in Jitsi Meet, einem kostenlosen Videoanruf-Dienst, in einem neuen Tab. Du kannst jederzeit gehen.",
      "partners.safe3": "Blockieren blendet jemanden aus und ignoriert ab dann seine Einladungen.",
      "partners.unavailable": "Sprechpartner funktionieren in der Version der App auf claude.ai, sobald sie mit anderen Lernenden geteilt wurde.",
      "partners.connecting": "Verbinde mit anderen Lernenden… Wenn nichts erscheint, sind Live-Funktionen auf dieser Seite nicht verfügbar.",
      "partners.name": "Name, den andere sehen",
      "partners.available": "Ich habe jetzt Zeit zum Reden",
      "partners.availableHint": "Solange das an ist und die Seite offen ist, sehen andere Lernende deinen Namen, dein Niveau und deine Kurssprache.",
      "partners.offHint": "Schalte „Ich habe jetzt Zeit zum Reden“ ein, um zu sehen, wer online ist, und Einladungen zu bekommen.",
      "partners.online": "Lernende online auf deinem Niveau oder höher",
      "partners.nobody": "Gerade hat niemand auf deinem Niveau oder höher Zeit. Lass diese Seite offen — Einladungen erscheinen hier.",
      "partners.invite": "📞 Zum Anruf einladen",
      "partners.waiting": "Warte… (abbrechen)",
      "partners.noAnswer": "Keine Antwort — die Einladung wurde zurückgezogen.",
      "partners.incoming": "{name} ({level}) lädt dich zum Sprechen üben ein",
      "partners.accept": "Annehmen",
      "partners.decline": "Ablehnen",
      "partners.block": "Blockieren",
      "partners.ready": "Dein Anruf mit {name} ist bereit",
      "partners.readyText": "Ihr bekommt beide denselben Link. Er öffnet Jitsi Meet in einem neuen Tab — erlaube dort das Mikrofon. Versucht, nur Hebräisch zu sprechen!",
      "partners.join": "Anruf beitreten",
      "partners.done": "Fertig",
      "partners.unblock": "Alle entsperren ({n})",
      "partners.unblocked": "Entsperrt.",
      "partners.anon": "Lernende:r",
      "profile.machine": "Diese Sprache wurde automatisch mit Google Übersetzer übersetzt und kann Fehler enthalten.",
      "partners.report": "Melden",
      "partners.banned": "Du wurdest wegen Verstößen gegen die Community-Regeln von den Sprechpartnern ausgeschlossen.",
      "rules.title": "Community-Regeln",
      "rules.1": "Respektiere alle — keine Diskriminierung oder Hass wegen Herkunft, Ethnie, Nationalität, Religion, Geschlecht, Geschlechtsidentität, sexueller Orientierung, Behinderung, Alter oder Akzent.",
      "rules.2": "Niemals etwas Sexuelles. Sexuelle Gespräche mit oder über junge Menschen sind verboten und können der Polizei gemeldet werden.",
      "rules.3": "Nur zum Üben — kein Verkauf, keine Werbung, kein Spam.",
      "rules.4": "Frag niemanden nach persönlichen Daten, Geld oder Kontakt außerhalb dieser App.",
      "rules.5": "Nimm kein Gespräch ohne Erlaubnis der anderen Person auf.",
      "rules.enforce": "Melde alle, die gegen diese Regeln verstoßen. Wer dagegen verstößt, kann von den Sprechpartnern ausgeschlossen werden.",
      "rules.needAgree": "Stimme den Community-Regeln oben zu, um mit anderen Lernenden zu sprechen.",
      "report.title": "{name} melden",
      "report.why": "Was ist passiert?",
      "report.r_harass": "Belästigung, Mobbing oder Beleidigungen",
      "report.r_sexual": "Sexuelles, gewalttätiges oder unangemessenes Verhalten",
      "report.r_spam": "Verkauf, Werbung oder Spam",
      "report.r_personal": "Hat nach persönlichen Daten, Geld oder Kontakt außerhalb der App gefragt",
      "report.r_other": "Etwas anderes, das gegen die Community-Regeln verstößt",
      "report.details": "Details (optional)",
      "report.detailsHint": "Was gesagt oder getan wurde, und wann. Gib keine eigenen persönlichen Daten an.",
      "report.privacy": "Deine Meldung geht zusammen mit deinem Konto an die Betreiber dieser App. {name} erfährt nichts davon. Die Person wird außerdem für dich blockiert.",
      "report.send": "Meldung senden",
      "report.pick": "Wähle zuerst, was passiert ist.",
      "report.sent": "Meldung gesendet. {name} ist blockiert.",
      "report.failed": "Die Meldung konnte nicht gesendet werden (vielleicht darfst du hier nichts einreichen). {name} ist für dich blockiert.",
      "mod.title": "Zu prüfende Meldungen",
      "mod.hint": "Nur du und die Bearbeiter der App sehen das. Eine Sperre schließt das Konto in allen Kopien der App von den Sprechpartnern aus.",
      "mod.none": "Keine offenen Meldungen.",
      "mod.item": "{name} ({level}) — {reason}",
      "mod.by": "Gemeldet von Konto {id}… · {when}",
      "mod.ban": "Von Partnern sperren",
      "mod.banAsk": "{name} von den Sprechpartnern sperren?",
      "mod.unban": "Sperre aufheben",
      "mod.done": "Als geprüft markieren",
      "mod.reviewed": "Geprüft",
      "mod.banned": "Gesperrt",
      "mod.noId": "Keine Konto-ID — diese Person kann nicht gesperrt werden.",
      "mod.history": "Geprüfte Meldungen ({n})",
      "mod.failed": "Das wurde nicht gespeichert. Versuch es noch einmal.",
      "terms.read": "Nutzungsbedingungen lesen",
      "terms.welcome": "Mit der Nutzung von Ivrit stimmst du den Nutzungsbedingungen zu.",
      "terms.englishOnly": "Die Nutzungsbedingungen sind auf Englisch verfasst, und es gilt der englische Text.",
      "rules.agreeTerms": "Ich stimme den Nutzungsbedingungen und den Community-Regeln zu",
      "rules.changed": "Die Nutzungsbedingungen haben sich geändert. Bitte lies sie und stimme erneut zu.",
      "rules.6": "Sei freundlich und geduldig mit allen Lernenden — keine Belästigung, kein Mobbing, keine Beleidigungen.",
      "report.r_child": "Kinderschutz: sexuelle Gespräche mit oder über junge Menschen, oder ein Erwachsener gibt sich als Jugendliche:r aus",
      "report.r_discrim": "Diskriminierung oder Hass (Herkunft, Religion, Nationalität, Geschlecht, Sexualität, Behinderung, Akzent…)",
      "age.q": "Wie alt bist du?",
      "age.why": "Zum Schutz junger Lernender werden 13- bis 17-Jährige nur mit 13- bis 17-Jährigen verbunden und Erwachsene nur mit Erwachsenen. Du wählst das nur einmal.",
      "age.u13": "Unter 13",
      "age.teen": "13–17",
      "age.adult": "18 oder älter",
      "age.u13Note": "Sprechpartner gibt es ab 13 Jahren. Alle Lektionen kannst du weiterhin nutzen.",
      "age.teenNote": "Du wirst nur mit Lernenden zwischen 13 und 17 verbunden. Frag ein Elternteil oder deinen Vormund, bevor du Sprechpartner nutzt.",
      "age.adultNote": "Du wirst nur mit anderen Erwachsenen verbunden.",
      "age.locked": "Altersgruppe: {group}",
      "age.confirm": "Deine Altersgruppe ist {group}? Du kannst sie später nicht ändern.",
      "age.pick": "Wähle zuerst deine Altersgruppe.",
      "age.save": "Speichern",
      "partners.teenSafe": "Lass die Kamera aus, schick nie Fotos und verabrede dich nie mit jemandem. Wenn dir jemand unangenehm ist, verlass den Anruf, melde die Person und erzähl es einem Elternteil oder einer anderen erwachsenen Vertrauensperson.",
      "partners.nameHint": "Nur der Vorname — kein Nachname, Alter, Schule, Ort oder Kontaktdaten.",
      "mod.urgent": "Dringend",
      "mod.teens": "Betrifft die Gruppe 13–17",
      'nav.learn': 'Lernen', 'nav.letters': 'Buchstaben', 'nav.practice': 'Üben', 'nav.profile': 'Profil',
      'nav.aria': 'Hauptmenü', 'stats.aria': 'Deine Statistik',
      'top.streakTitle': 'Tage in Folge, an denen du dein Tagesziel erreicht hast', 'top.streak': 'Tage in Folge',
      'top.xpTitle': 'Erfahrungspunkte insgesamt', 'top.todayTitle': 'Heutiger Fortschritt zu deinem Tagesziel', 'top.today': '{a}/{b} XP heute',
      'plan.units': '{n} Einheiten auf deinem Weg', 'plan.optional': '{n} davon optional', 'plan.extra': '{n} zusätzlich für „{goal}“',
      'plan.preview': 'Dein Plan: {bits}. Eine Lektion dauert etwa {min} Minuten; Tagesziel {xp} XP.',
      'plan.goalQ': 'Was möchtest du mit Hebräisch erreichen?', 'plan.timeQ': 'Wie viel Zeit hast du jeden Tag?',
      'plan.paceTitle': '{name} · {min} Min. am Tag',
      'plan.hint.quick': 'Kurze, fokussierte Lektionen', 'plan.hint.standard': 'Lektionen in normaler Länge', 'plan.hint.deep': 'Längere Lektionen mit zusätzlicher Übung',
      'plan.paceXp': 'Tagesziel {xp} XP',
      'plan.aria': 'Dein Ziel und deine Zeit', 'plan.keep': 'Wenn du deinen Plan änderst, bleibt alles Erledigte erhalten. Die Einheiten werden neu sortiert, und zusätzliche für dein Ziel kommen hinzu.',
      'plan.save': 'Plan speichern', 'plan.updated': 'Plan aktualisiert.',
      'common.cancel': 'Abbrechen', 'common.close': 'Schließen', 'common.ok': 'OK', 'common.continue': 'Weiter',
      'welcome.lang': 'Kurssprache', 'welcome.title': 'Lerne Hebräisch',
      'welcome.text': 'Lektionen rund um das, was du mit Hebräisch vorhast — vom Alphabet bis zum fortgeschrittenen Niveau — mit Vokalzeichen, Umschrift und Audio. Kostenlos, privat und funktioniert offline.',
      'welcome.s0': 'Ich fange ganz neu an', 'welcome.s0d': 'Beginne mit dem Alphabet und lies deine ersten Wörter.',
      'welcome.s1': 'Ich kann die Buchstaben lesen', 'welcome.s1d': 'Überspring das Alef-Bet; beginne mit Begrüßungen und Grundlagen (A1).',
      'welcome.s2': 'Ich kann etwas Alltagshebräisch', 'welcome.s2d': 'Beginne bei A2 — Einkaufen, Alltag, Vergangenheit und Zukunft.',
      'welcome.s3': 'Ich kann ein einfaches Gespräch führen', 'welcome.s3d': 'Beginne bei B1 — Arbeit, Reisen, Meinungen (ohne Vokalzeichen).',
      'welcome.startQ': 'Wo fängst du an?', 'welcome.nameQ': 'Wie sollen wir dich nennen? (optional)',
      'welcome.go': 'Meinen Plan erstellen', 'welcome.fine': 'Du kannst Ziel und Zeit jederzeit ändern. Dein Fortschritt wird nur in diesem Browser gespeichert.',
      'learn.checkpoint': 'Test', 'learn.lesson': 'Lektion {n}', 'learn.upNext': 'Als Nächstes', 'learn.upNextName': '{name}, als Nächstes',
      'learn.about': 'etwa {n} Min.', 'learn.doneTitle': 'Du hast den ganzen Kurs geschafft! 🎉', 'learn.doneText': 'Halte alles frisch mit Üben oder wiederhole eine Lektion unten.',
      'learn.chipTitle': 'Ziel und Zeit pro Tag ändern', 'learn.minDay': '{n} Min. am Tag', 'learn.change': 'Ändern',
      'learn.nudgeTitle': 'Mach den Kurs zu deinem',
      'learn.nudgeText': 'Sag uns, was du mit Hebräisch erreichen möchtest und wie lange du täglich lernen kannst. Wir sortieren die Einheiten um, fügen welche für dein Ziel hinzu und passen die Lektionslänge an.',
      'learn.chooseGoal': 'Mein Ziel wählen',
      'learn.voiceBroken': 'ℹ️ Die hebräische Stimme dieses Geräts spielt nicht ab, deshalb sind Hörübungen ausgeschaltet. Alles andere funktioniert. (Chrome, Edge und Safari haben auf den meisten Handys und Computern eine.)',
      'learn.noVoice': 'ℹ️ Auf diesem Gerät wurde keine hebräische Stimme gefunden, deshalb sind Hörübungen ausgeschaltet. Alles andere funktioniert. (Chrome, Edge und Safari haben auf den meisten Handys und Computern eine.)',
      'learn.units': '{a}/{b} Einheiten', 'learn.locked': 'gesperrt', 'learn.stars': '{n} Sterne', 'learn.skipped': 'übersprungen',
      'tag.goal': '🎯 Für dein Ziel gemacht', 'tag.core': '★ Wichtig für dein Ziel', 'tag.opt': 'Optional — hält dich nicht auf',
      'letters.letters': 'Buchstaben', 'letters.vowels': 'Vokalzeichen', 'letters.how': 'So wird Hebräisch geschrieben',
      'letters.t1b': 'Von rechts nach links.', 'letters.t1': 'Zeilen beginnen rechts und laufen nach links. Bücher öffnet man dort, wo bei einem deutschen Buch die letzte Seite wäre.',
      'letters.t2b': 'Keine Großbuchstaben.', 'letters.t2': 'Jeder Buchstabe hat nur eine Form — außer fünf, die am Wortende ihre Gestalt ändern (ך ם ן ף ץ).',
      'letters.t3b': 'Vokale sind winzig.', 'letters.t3': 'Punkte und Striche unter den Buchstaben. Im Alltag werden sie meist weggelassen, also lernst du, ohne sie zu lesen (schalte sie im Profil aus).',
      'letters.t4b': 'Manche Buchstaben klingen gleich.', 'letters.t4': 'ט und ת sind beide „t“; כּ und ק beide „k“; ס und שׂ beide „s“; und א und ע sind für die meisten Sprecher stumm.',
      'practice.title': 'Üben', 'practice.text': 'Gemischte Fragen zu allem, was du bisher gelernt hast. Wörter, bei denen du Fehler gemacht hast, kommen öfter.',
      'practice.start': 'Üben starten', 'practice.locked': 'Schließ deine erste Lektion ab, um das Üben freizuschalten.', 'practice.tricky': 'Knifflig für dich',
      'profile.progressOf': 'Fortschritt von {name}', 'profile.progress': 'Dein Fortschritt',
      'profile.level': 'aktuelles Niveau', 'profile.xp': 'XP insgesamt', 'profile.streak': 'Tage in Folge', 'profile.lessons': 'Lektionen und Tests', 'profile.words': 'Wörter und Buchstaben gesehen',
      'profile.plan': 'Dein Plan', 'profile.minutes': '{n} Minuten am Tag', 'profile.planNote': 'Eine Lektion dauert etwa {min} Minuten. Tagesziel: {xp} XP. {mix}',
      'mix.listen': 'Deine Übungen legen den Schwerpunkt aufs Hören.', 'mix.read': 'Deine Übungen legen den Schwerpunkt aufs Lesen der hebräischen Schrift.',
      'mix.write': 'Deine Übungen legen den Schwerpunkt aufs Bilden und Tippen von Hebräisch.', 'mix.balanced': 'Du bekommst eine ausgewogene Mischung an Übungen.',
      'profile.changePlan': 'Ziel oder Zeit ändern', 'profile.settings': 'Einstellungen',
      'profile.lang': 'Kurssprache', 'profile.langHint': 'Die Sprache für Bedeutungen, Hinweise und Oberfläche. Dein Fortschritt bleibt gleich.',
      'profile.nikud': 'Vokalzeichen (Nikud)', 'profile.nikudHint': 'Die Punkte und Striche unter den Buchstaben. Schalte sie aus, um Hebräisch wie in der Zeitung zu lesen.',
      'profile.translit': 'Umschrift', 'profile.translitHint': 'Zeigt die Aussprache in lateinischen Buchstaben unter dem Hebräischen.',
      'profile.speed': 'Sprechtempo', 'profile.slow': 'Langsam', 'profile.normal': 'Normal', 'profile.fast': 'Schnell', 'profile.name': 'Dein Name',
      'profile.data': 'Deine Daten', 'profile.dataCloud': 'Dein Fortschritt wird in diesem Browser gespeichert und mit deinem Konto synchronisiert, so begleitet er dich auf allen Geräten.',
      'profile.dataLocal': 'Alles wird nur in diesem Browser gespeichert. Mach eine Sicherung, um auf ein anderes Gerät umzuziehen.',
      'profile.backup': 'Sichern & wiederherstellen', 'profile.reset': 'Neu anfangen', 'profile.resetQ': 'Den gesamten Fortschritt löschen und neu anfangen?', 'profile.resetOk': 'Alles löschen',
      'sound.play': 'Aussprache anhören', 'sound.test': '🔊 Ton testen', 'sound.audio': 'Audio: {name}.',
      'sound.none': 'Auf diesem Gerät wurde keine hebräische Stimme gefunden, deshalb sind Hörübungen ausgeschaltet.',
      'sound.noneHosted': 'Auf diesem Gerät wurde keine hebräische Stimme gefunden, und die Claude-Stimme ist hier nicht verfügbar, deshalb sind Hörübungen ausgeschaltet.',
      'sound.playing': '„{text}“ wird abgespielt mit {name}…',
      'sound.ok': '✓ Ton gestartet ({engine}). Wenn du nichts gehört hast, dreh die Lautstärke auf und prüfe, ob dein Handy stumm geschaltet ist.',
      'sound.engCloud': 'Claude-Stimme', 'sound.engDevice': 'Gerätestimme',
      'sound.fail': '✗ Kein Ton: {err}. {tail}', 'sound.retry': 'Versuch es noch einmal — dann wird die andere Stimme verwendet.', 'sound.off': 'Hörübungen sind ausgeschaltet; alles andere funktioniert.',
      'sound.nameDevice': 'die Stimme deines Geräts ({v})', 'sound.nameCloud': 'eine Claude-Stimme', 'sound.nameNone': 'keine',
      'sound.toast': '🔇 Ton konnte nicht abgespielt werden: {err}. {tail}', 'sound.tapRetry': 'Tippe auf 🔊, um es noch einmal zu versuchen.', 'sound.seeTest': 'Details unter Profil → Ton testen.',
      'err.nothing': 'nichts zu sagen', 'err.broken': 'die hebräische Stimme deines Geräts funktioniert nicht', 'err.noVoice': 'keine hebräische Stimme auf diesem Gerät',
      'err.tap': 'der Browser braucht zuerst ein Antippen', 'err.device': 'Fehler der Gerätestimme: {e}', 'err.noStart': 'die Gerätestimme ist nicht gestartet',
      'err.unavailable': 'Gerätestimme nicht verfügbar', 'err.cloudOff': 'die Claude-Stimme ist für diese Seite ausgeschaltet',
      'err.busy': 'die Claude-Stimme ist gerade beschäftigt — versuch es gleich noch einmal', 'err.rate': 'gerade zu viele Wiedergaben — versuch es bald noch einmal', 'err.cloud': 'die Claude-Stimme ist fehlgeschlagen ({e})',
      'backup.title': 'Sichern & wiederherstellen', 'backup.help': 'Zum Sichern: Kopiere diesen Text an einen sicheren Ort. Zum Wiederherstellen: Füge eine gespeicherte Sicherung darüber ein und tippe auf Wiederherstellen.',
      'backup.aria': 'Sicherungstext', 'backup.copy': 'Kopieren', 'backup.copied': 'Kopiert.', 'backup.copyManual': 'Kopiere den markierten Text mit der Kopierfunktion deiner Tastatur.',
      'backup.download': 'Datei herunterladen', 'backup.restore': 'Wiederherstellen', 'backup.file': 'Datei wählen…', 'backup.restored': 'Fortschritt wiederhergestellt.', 'backup.bad': 'Dieser Text ist keine Sicherung.',
      'player.quit': 'Lektion beenden', 'player.quitQ': 'Diese Lektion beenden? Dein Fortschritt darin geht verloren.', 'player.quitOk': 'Beenden',
      'player.focus': 'Noch {n} von 5 Konzentration', 'player.gotIt': 'Verstanden', 'player.check': 'Prüfen',
      'player.typo': 'Richtig — achte auf die Schreibweise', 'player.praise': 'Richtig!|Super!|Gut gemacht!|Ja!', 'player.itIs': 'Es heißt {tr}.',
      'player.srRight': 'Richtig', 'player.wrong': 'Nicht ganz.', 'player.answer': 'Lösung:', 'player.srWrong': 'Nicht ganz. Die Lösung ist {tr}',
      'player.results': 'Ergebnisse ansehen',
      'ask.show.words': 'Was bedeutet das?', 'ask.show.letters': 'Wie heißt dieser Buchstabe?', 'ask.show.syllables': 'Wie klingt das?',
      'ask.pick.words': 'Was bedeutet', 'ask.pick.letters': 'Welcher Buchstabe heißt', 'ask.pick.syllables': 'Was klingt wie',
      'card.words': 'Neues Wort', 'card.letters': 'Neuer Buchstabe', 'card.syllables': 'Neues Vokalzeichen',
      'listen.q': 'Tippe an, was du hörst', 'listen.play': 'Audio abspielen', 'listen.slower': '🐢 Langsamer', 'listen.cant': 'Kannst du gerade nicht hören? Zeig mir das Wort',
      'build.q': 'Bilde das auf Hebräisch', 'build.aria': 'Dein Satz', 'build.tip': 'Tipp: Hebräisch liest man von rechts nach links — dein erstes Wort kommt nach rechts.',
      'type.aria': 'Deine Antwort', 'type.phWords': 'Hebräische Buchstaben oder Umschrift', 'type.phLatin': 'In lateinischen Buchstaben tippen',
      'type.space': 'Leertaste', 'type.backspace': 'Löschen', 'type.kb': '⌨️ Hebräische Tastatur', 'type.q': 'Schreib das auf Hebräisch',
      'type.hint': 'Tippe hebräische Buchstaben (ohne Vokalzeichen) oder die Aussprache in lateinischen Buchstaben, z. B. „toda“.',
      'match.q': 'Ordne die Paare zu',
      'result.out': 'Keine Konzentration mehr', 'result.outText': 'Diesmal zu viele Patzer — das ist normal! Versuch es noch einmal; die Wörter bleiben hängen.',
      'result.stars': '{n} von 3 Sternen', 'result.practice': 'Übung abgeschlossen', 'result.cp': 'Test bestanden!', 'result.lesson': 'Lektion geschafft!',
      'result.goal': '🔥 Tagesziel erreicht! Serie: {n}', 'result.acc': 'Trefferquote', 'result.mistakes': 'Fehler', 'result.time': 'Zeit', 'result.min': '{n} Min.',
      'result.learned': 'In dieser Lektion', 'result.missed': 'Noch einmal anschauen', 'result.again': 'Nochmal versuchen', 'result.next': 'Weiter: {x}', 'result.back': 'Zurück zum Lernpfad'
    },
    levels: ['Die Buchstaben', 'Anfänger', 'Grundstufe', 'Mittelstufe', 'Obere Mittelstufe', 'Fortgeschritten', 'Meisterschaft'],
    goals: {
      travel: ['Reisen in Israel', 'Sich zurechtfinden, Essen bestellen, Probleme lösen'],
      work: ['Arbeit & Karriere', 'Meetings, E-Mails, Vorstellungsgespräche, Bürohebräisch'],
      family: ['Familie & Freunde', 'Mit Verwandten und lieben Menschen sprechen'],
      faith: ['Gebet, Bibel & Texte', 'Hebräische Quellen lesen und verstehen, wie Wörter gebaut sind'],
      move: ['Leben in Israel', 'Alltag, Behördengänge und Ulpan'],
      culture: ['Filme, Musik & Nachrichten', 'Medien und israelische Kultur verstehen'],
      general: ['Einfach neugierig', 'Der ganze Kurs, der Reihe nach']
    },
    paces: { p5: 'Kurz', p10: 'Stetig', p20: 'Konzentriert', p30: 'Intensiv' },
    units: {
      l1: ['Buchstaben I', 'Von Alef bis Jod — die ersten zehn Buchstaben', [
        'stumm — trägt nur einen Vokal|Wie die kleine Pause in „oh-oh“. Beispiel: {1} (aba, Papa).',
        'b wie in „Ball“ (mit Punkt: {1}) · w wie in „Wasser“ (ohne)|Beispiel: {1} (bayit, Haus).',
        'g wie in „gut“|Beispiel: {1} (gadol, groß).',
        'd wie in „Dach“|Beispiel: {1} (delet, Tür).',
        'h wie in „Haus“|Am Wortende meist stumm. Beispiel: {1} (har, Berg).',
        'w wie in „Wasser“|Schreibt auch die Vokale „o“ und „u“. Beispiel: {1} (vered, Rose).',
        's wie in „Sonne“ (stimmhaft)|Beispiel: {1} (zahav, Gold).',
        'ch wie in „Bach“|Ein rauer Laut aus der Kehle. Beispiel: {1} (khalav, Milch).',
        't wie in „Tisch“|Klingt genau wie Taw ({1}). Beispiel: {2} (tov, gut).',
        'j wie in „ja“|Schreibt auch den Vokal „i“. Beispiel: {1} (yad, Hand).'
      ]],
      l2: ['Buchstaben II', 'Von Kaf bis Resch — zehn weitere Buchstaben', [
        'k wie in „Kind“ (mit Punkt: {1}) · ch wie in „Bach“ (ohne)|Beispiel: {1} (kelev, Hund).',
        'l wie in „Licht“|Beispiel: {1} (lekhem, Brot).',
        'm wie in „Mond“|Beispiel: {1} (mayim, Wasser).',
        'n wie in „Nase“|Beispiel: {1} (ner, Kerze).',
        'ss wie in „Wasser“ (stimmlos)|Klingt genau wie Sin ({1}). Beispiel: {2} (sefer, Buch).',
        'in der Alltagssprache stumm (im älteren Hebräisch ein Kehllaut)|Beispiel: {1} (ayin, Auge).',
        'p wie in „Post“ (mit Punkt: {1}) · f wie in „Fisch“ (ohne)|Beispiel: {1} (pil, Elefant).',
        'z wie in „Zeit“|Beispiel: {1} (tsipor, Vogel).',
        'k wie in „Kind“|Klingt genau wie Kaf ({1}). Beispiel: {2} (kafe, Kaffee).',
        'r — ein weiches Rachen-R, wie im Deutschen|Beispiel: {1} (rakevet, Zug).'
      ]],
      l3: ['Buchstaben III', 'Schin, Sin, Taw und die fünf Endformen', [
        'sch wie in „Schule“|Der Punkt ist rechts. Beispiel: {1} (shalom, hallo).',
        'ss wie in „Wasser“|Der Punkt ist links. Beispiel: {1} (sameakh, fröhlich).',
        't wie in „Tisch“|Beispiel: {1} (toda, danke).',
        'ch — nur am Wortende|Fünf Buchstaben ändern am Wortende ihre Form. Beispiel: {1} (melekh, König).',
        'm — nur am Wortende|Ein geschlossenes Kästchen. Beispiel: {1} (mayim, Wasser).',
        'n — nur am Wortende|Er reicht unter die Zeile. Beispiel: {1} (gan, Garten).',
        'f — nur am Wortende|Beispiel: {1} (kaf, Löffel).',
        'z wie in „Zeit“ — nur am Wortende|Beispiel: {1} (ets, Baum).'
      ]],
      l4: ['Vokalzeichen', 'Lies die Punkte und Striche unter den Buchstaben', [
        'Patach — „a“ wie in „Vater“|Ein kleiner Strich unter dem Buchstaben. In {1} macht der Punkt (Dagesch) nur ein hartes b daraus.',
        'Zere — „e“ wie in „Bett“|Zwei Punkte nebeneinander unter dem Buchstaben.',
        'Chirik — „i“ wie in „Kino“|Ein Punkt unter dem Buchstaben.',
        'Cholam — „o“ wie in „Ofen“|Ein Punkt über dem Buchstaben.',
        'Schuruk — „u“ wie in „Mut“|Ein Punkt in einem Waw.',
        'Kamatz — „a“ wie in „Vater“|Das T-förmige Zeichen. Klingt wie Patach.',
        'Segol — „e“ wie in „Bett“|Drei Punkte im Dreieck.',
        'Chirik + Jod — „i“ wie in „Kino“|Ein Jod nach dem Punkt macht das „i“ lang.',
        'Cholam male — „o“ wie in „Ofen“|Ein Waw mit Punkt darüber ist eine andere Schreibweise für „o“.',
        'Kubutz — „u“ wie in „Mut“|Drei schräge Punkte unter dem Buchstaben.'
      ]],
      a1: ['Erste Wörter', 'Begrüßungen und gute Manieren', [
        'Hallo; tschüss; Frieden|Wird für „hallo“ und für „tschüss“ verwendet.',
        'Guten Morgen', 'Guten Abend', 'Danke|Mit {1} (raba) heißt es „vielen Dank“.',
        'Bitte; gern geschehen', 'Ja', 'Nein', 'Entschuldigung',
        'Wie geht’s? Was gibt’s Neues?|Wörtlich „was ist zu hören?“. Eine häufige Antwort ist {1} (beseder, gut).',
        'Bis dann; auf Wiedersehen|Wörtlich „auf ein Wiedersehen“.'
      ]],
      a2: ['Ich & du', 'Stell dich vor und lerne jemanden kennen', [
        'ich', 'du (zu einem Mann)|Im Hebräischen gibt es verschiedene Wörter für „du“ zu einem Mann und zu einer Frau.',
        'du (zu einer Frau)', 'er', 'sie (Singular)', 'wir',
        'Wie heißt du? (zu einem Mann)|Zu einer Frau: {1}? (ma shmekh?)',
        'Ich heiße Dana.|Wörtlich „man nennt mich Dana“.',
        'Freut mich.', 'Ich komme aus Israel.|{1} (mi-) bedeutet „aus“.'
      ]],
      a3: ['Essen & Trinken', 'Bestell etwas und sag, dass es schmeckt', [
        'Wasser|Im Hebräischen immer im Plural.', 'Brot', 'Kaffee', 'Apfel', 'Milch',
        'Ich möchte Wasser. (ein Mann spricht)|Eine Frau sagt {1} (rotsa). Verben richten sich nach dem Geschlecht der sprechenden Person.',
        'Ich trinke Kaffee. (ein Mann spricht)|Eine Frau sagt {1} (shota).',
        'lecker', 'Die Speisekarte, bitte.', 'Die Rechnung, bitte.'
      ]],
      a4: ['Familie & Zuhause', 'Menschen, Orte und Haustiere', [
        'Mama', 'Papa', 'Junge; Kind|Ein Mädchen ist {1} (yalda).', 'Haus; Zuhause', 'Bruder', 'Schwester', 'Hund', 'Katze',
        'Ich habe einen Hund.|Das Hebräische hat kein Verb „haben“: Es sagt „es gibt mir einen Hund“.',
        'Meine Familie ist groß.'
      ]],
      a5: ['Unterwegs', 'Nach dem Weg und nach Hilfe fragen', [
        'Wo ist der Bahnhof?', 'nach rechts', 'nach links', 'geradeaus', 'Bus', 'Zug',
        'Flughafen|Wörtlich „Feld des Fliegens“.', 'Hotel',
        'Ich brauche Hilfe. (ein Mann spricht)|Eine Frau sagt {1} (tsrikha).',
        'Ich verstehe nicht. (ein Mann spricht)|Eine Frau sagt {1} (mevina).'
      ]],
      a6: ['Zahlen & Zeit', 'Bis fünf zählen und über Tage sprechen', [
        'eins|Das sind die Zählformen. Vor einem männlichen Substantiv: {1}, {2}, {3}…',
        'zwei', 'drei', 'vier', 'fünf', 'heute', 'morgen', 'gestern', 'jetzt', 'Bis morgen.'
      ]],
      b1: ['Einkaufen & Geld', 'Preise, Größen und Bezahlen', [
        'Wie viel kostet das?', 'teuer', 'billig', 'Schekel|Die Währung Israels. Plural: {1} (shkalim).',
        'Ich möchte ein Hemd kaufen. (ein Mann spricht)', 'Größe',
        'Kann ich mit Karte zahlen?|{1} (efshar) = „ist es möglich“. Sehr nützlich.',
        'Kasse', 'Angebot; Sonderaktion', 'Danke, ich schaue nur. (ein Mann spricht)'
      ]],
      b2: ['Tagesablauf', 'Morgens, abends und alles dazwischen', [
        'Ich wache um sieben auf. (ein Mann spricht)', 'Frühstück', 'Ich gehe zur Arbeit. (ein Mann spricht)', 'Mittagessen', 'Abendessen',
        'Ich gehe nach Hause zurück. (ein Mann spricht)', 'Ich sehe fern. (ein Mann spricht)', 'Ich gehe schlafen. (ein Mann spricht)', 'jeden Tag',
        'Ich dusche morgens. (ein Mann spricht)'
      ]],
      b3: ['Wetter & Jahreszeiten', 'Über das Wetter und das Jahr sprechen', [
        'Wetter', 'heiß', 'kalt', 'Regen', 'Sonne', 'Sommer', 'Winter|In Israel ist der Winter die Regenzeit.',
        'Frühling', 'Herbst', 'Heute ist es sehr heiß.'
      ]],
      b4: ['Körper & Gesundheit', 'Sich unwohl fühlen und Hilfe holen', [
        'Kopf', 'Hand; Arm', 'Auge', 'Bauch; Magen', 'Arzt|Eine Ärztin: {1} (rofa).',
        'Krankenhaus|Wörtlich „Haus der Kranken“.', 'Ich habe Kopfschmerzen.|Wörtlich „der Kopf tut mir weh“.',
        'Ich fühle mich nicht gut. (ein Mann spricht)', 'Medikament', 'Man muss zum Arzt gehen.'
      ]],
      b5: ['Gestern & morgen', 'Über die Vergangenheit sprechen und Pläne machen', [
        'Gestern bin ich auf den Markt gegangen.', 'Gestern habe ich Pizza gegessen.', 'Morgen gehe ich ans Meer.', 'nächste Woche', 'letzte Woche',
        'Ich werde Hebräisch lernen.', 'Ich habe Hebräisch gelernt.|Vergangenheit: die Endung {1} (-ti) bedeutet „ich“.',
        'Sonntag|Wörtlich „erster Tag“. Die Woche läuft von Sonntag bis Samstag.',
        'Was hast du gestern gemacht? (zu einem Mann)', 'Was machst du morgen? (zu einem Mann)'
      ]],
      c1: ['Arbeit & Studium', 'Berufe, Büros und Unterricht', [
        'Arbeit; Job', 'Büro', 'Lehrer; Lehrerin', 'Student|Eine Frau: {1} (studentit).',
        'Ich studiere an der Universität. (ein Mann spricht)', 'Ich habe um zehn ein Meeting.',
        'Ich arbeite bei einer Hightech-Firma. (ein Mann spricht)', 'Was machst du beruflich? (zu einem Mann)', 'Gehalt', 'Lebenslauf'
      ]],
      c2: ['Reisen', 'Hotels, Tickets und Ausflüge', [
        'Reisepass', 'Flugticket', 'Koffer', 'Ich habe ein Hotelzimmer gebucht.', 'Um wie viel Uhr ist der Flug?',
        'zentraler Busbahnhof', 'Urlaub; Ferien', 'Wir sind nach Eilat gefahren.', 'Wo kann man ein Auto mieten?', 'Der Flug hatte Verspätung.'
      ]],
      c3: ['Gefühle & Meinungen', 'Sag, was du fühlst und denkst', [
        'Ich bin froh. (ein Mann spricht)|Eine Frau sagt {1} (smekha).', 'Ich bin traurig. (ein Mann spricht)',
        'Ich bin aufgeregt; ich bin gerührt. (ein Mann spricht)', 'meiner Meinung nach', 'Ich finde, das ist eine gute Idee. (ein Mann spricht)',
        'Ich bin einverstanden. (ein Mann spricht)', 'Ich bin nicht einverstanden. (ein Mann spricht)', 'Das ist interessant.',
        'Ich habe die Nase voll.|Wörtlich „es ist mir langweilig geworden“.', 'Es ist mir wichtig.'
      ]],
      c4: ['Technik & Medien', 'Handys, Nachrichten und News', [
        'Telefon', 'Nachricht', 'Internet', 'Passwort', 'Kannst du mir eine Nachricht schicken?', 'Die App funktioniert nicht.',
        'Nachrichten (News)', 'Artikel; Bericht', 'Ich habe es im Netz gefunden.', 'Lade die App herunter. (zu einem Mann)'
      ]],
      c5: ['Pläne & Einladungen', 'Einladen, zusagen, absagen und verschieben', [
        'Hast du Lust, zum Abendessen zu kommen? (zu einem Mann)', 'gern; mit Vergnügen|Umgangssprachlich und sehr häufig.', 'Leider kann ich nicht.',
        'Können wir es verschieben?', 'Wann passt es dir? (zu einem Mann)', 'Bis heute Abend.', 'Ich bin spät dran. (ein Mann spricht)',
        'Lass uns ins Kino gehen. (zu einem Mann)', 'der Treffpunkt', 'Sagen wir sieben Uhr?'
      ]],
      c6: ['Freizeit', 'Hobbys, Sport und Musik', [
        'Hobby', 'Sport', 'Musik', 'Film', 'Buch', 'Ich laufe sehr gern. (ein Mann spricht)', 'Ich spiele Fußball. (ein Mann spricht)',
        'der Strand', 'Konzert', 'Was machst du in deiner Freizeit? (zu einem Mann)'
      ]],
      d1: ['Gesellschaft & Nachrichten', 'Über aktuelle Ereignisse diskutieren', [
        'Gesellschaft; Firma', 'Regierung', 'Wahlen', 'Wirtschaft', 'Protest', 'Lebenshaltungskosten', 'Die Öffentlichkeit fordert Veränderung.',
        'Die Debatte in der Knesset wurde hitzig.', 'Menschenrechte', 'laut der Umfrage'
      ]],
      d2: ['Argumentieren', 'Argumentieren, vergleichen und schlussfolgern', [
        'einerseits… andererseits…', 'Meiner Ansicht nach ist hier ein Fehler.', 'außerdem', 'im Gegensatz dazu', 'obwohl er recht hat',
        'der Hauptgrund', 'infolgedessen', 'Ich bin gegen den Vorschlag. (ein Mann spricht)', 'Das muss bewiesen werden.', 'zusammenfassend'
      ]],
      d3: ['Bei der Arbeit', 'Berufliche Gespräche', [
        'Besprechung', 'Manager; Leiter', 'Kunde', 'Bericht', 'Budget', 'Abgabetermin; Deadline', 'Ich schicke dir das Dokument bis Ende des Tages.',
        'Wir würden uns über eine Zusammenarbeit freuen.', 'Können wir einen Videoanruf vereinbaren?', 'Das Projekt läuft nach Plan.'
      ]],
      d4: ['Kultur & Feiertage', 'Feste, Bräuche und Esskultur', [
        'Schabbat; Samstag', 'das jüdische Neujahr', 'Versöhnungstag (Jom Kippur)', 'Pessach', 'Chanukka',
        'Berliner (Krapfen mit Marmelade)|Die traditionelle Chanukka-Leckerei.', 'Frohes Fest!', 'Schabbat-Abendessen', 'Unabhängigkeitstag', 'Man zündet Kerzen an.'
      ]],
      e1: ['Nuancen', 'Abschwächen, einschränken und präzise sein', [
        'vielleicht', 'anscheinend; wahrscheinlich', 'auf jeden Fall', 'nicht unbedingt', 'relativ', 'in gewissem Maße',
        'Es besteht kein Zweifel, dass die Lage komplex ist.', 'Worauf es ankommt, ist das Prinzip.', 'wenn man es so sagen kann', 'kaum'
      ]],
      e2: ['Formelles Schreiben', 'Briefe, E-Mails und Amtssprache', [
        'An (Anrede im formellen Brief)|Wörtlich „zu Ehren von“.', 'Betreff:; die vorliegende Angelegenheit', 'Mit freundlichen Grüßen',
        'Ich wende mich an Sie bezüglich der Stelle.', 'Anbei ein Dokument.', 'Für eine Antwort wäre ich Ihnen dankbar.',
        'gemäß der Vereinbarung', 'Wir entschuldigen uns für die Unannehmlichkeiten.', 'Gültigkeit', 'Bitte Vertraulichkeit wahren.'
      ]],
      e3: ['Was wäre, wenn…', 'Bedingungen, Wünsche und Bedauern', [
        'Wenn ich reich wäre… (ein Mann spricht)', 'Wenn es regnet, bleiben wir zu Hause.', 'Hätte ich doch mehr Zeit.',
        'Schade, dass du nicht gekommen bist. (zu einem Mann)', 'Hätte ich es gewusst, wäre ich gekommen. (ein Mann spricht)', 'unter der Bedingung, dass du pünktlich kommst',
        'wäre nicht … gewesen', 'selbst wenn', 'in diesem Fall', 'Was wäre passiert, wenn ich nicht da gewesen wäre?'
      ]],
      f1: ['Redewendungen & Slang', 'Wie Israelis wirklich reden', [
        'cool; passt; okay|Aus dem Arabischen. Hörst du ständig.', 'los; komm schon|Aus dem Arabischen.', 'auf keinen Fall',
        'furchtbar; mies|Wörtlich „auf dem Gesicht“.', 'genial; spitze|Wörtlich „schade um die Zeit“ — aber als Lob gemeint!',
        'sich den Kopf zerbrechen', 'der Groschen ist gefallen|Von den alten Telefonmünzen ({1}).',
        'ich habe keine Lust|Wörtlich „ich habe keine Kraft“.', 'gerade; absichtlich; eigentlich', 'unterm Strich; mal ehrlich'
      ]],
      f2: ['Biblisch & literarisch', 'Wendungen, die durch die ganze Sprache klingen', [
        'im Anfang|Das erste Wort der Bibel.', 'liebe deinen Nächsten wie dich selbst|Levitikus 19,18.',
        'wenn ich nicht für mich bin, wer ist für mich?|Hillel, Pirke Avot.', 'der Mensch lebt nicht vom Brot allein|Deuteronomium 8,3.',
        'Auge um Auge', 'die ganze Welt ist eine sehr schmale Brücke|Rabbi Nachman von Breslov zugeschrieben.',
        'Höre, Israel|Der Anfang des zentralen jüdischen Gebets.', 'wie gut und wie schön|Psalm 133.',
        'Anstand; gute Manieren|Wörtlich „der Weg des Landes“.', 'die Welt verbessern (Tikkun Olam)'
      ]],
      f3: ['Ideen & Rhetorik', 'Forschung, Belege und Entdeckungen', [
        'Hypothese', 'Belege; Beweise', 'Forschung', 'Entdeckung', 'Die Schlussfolgerung ergibt sich aus den Daten.',
        'Man muss die Annahme prüfen.', 'Das ist nicht selbstverständlich.', 'Die Frage ist nicht nur was, sondern auch warum.',
        'die Kluft zwischen Theorie und Praxis', 'Der Mensch ist ein soziales Wesen.'
      ]],
      tr1: ['In der Stadt', 'Taxis, Busse, Karten und sich zurechtfinden', [
        'Taxi', 'Bushaltestelle|Zwei Substantive nebeneinander: Das erste ändert sich leicht ({1} → {2}).', 'Karte; Stadtplan',
        'Ich habe mich verlaufen. (ein Mann spricht)|Eine Frau sagt {1} (avuda).', 'Halten Sie hier, bitte. (zu einem Mann)|Zu einer Frau: {1} (ta’atsri).',
        'Wie lange dauert das?', 'Ist ein Platz frei?', 'Darf ich ein Foto machen?', 'Strand', 'Markt'
      ]],
      tr2: ['Wenn etwas schiefgeht', 'Verloren, krank, bestohlen oder verspätet', [
        'Ich habe meinen Pass verloren.', 'Ruft die Polizei. (zu mehreren Personen)', 'Wo ist die Apotheke?',
        'Ich brauche dringend einen Arzt. (ein Mann spricht)', 'Mir wurde die Tasche gestohlen.', 'Ich bin allergisch gegen Nüsse. (ein Mann spricht)',
        'Die Karte funktioniert nicht.', 'Kann ich Geld wechseln?', 'Der letzte Zug ist schon abgefahren.', 'Die Buchung wurde storniert.'
      ]],
      wk1: ['Deinen Beruf vorstellen', 'Sag, was du machst, und plane deinen Tag', [
        'Ich bin Ingenieur. (ein Mann spricht)|Eine Frau sagt {1} (mehandeset).', 'Ich arbeite bei einer Firma. (ein Mann spricht)', 'Team',
        'Computer', 'E-Mail', 'Meeting', 'Arbeitszeiten', 'Ich habe einen vollen Tag.', 'Ich schicke es dir morgen. (zu einem Mann)', 'Entschuldige die Verspätung.'
      ]],
      wk2: ['Jobsuche', 'Bewerbungen, Vorstellungsgespräche und Angebote', [
        'Vorstellungsgespräch', 'Anschreiben', 'Erfahrung', 'Stelle; Position', 'Ich suche Arbeit. (ein Mann spricht)',
        'Was sind deine Stärken? (zu einem Mann)', 'Wann kann ich anfangen?', 'Gehalt; Bezahlung', 'Referenzen; Empfehlungen', 'Danke für die Gelegenheit.'
      ]],
      fm1: ['Mit der Familie sprechen', 'Großeltern, Cousins und liebe Worte', [
        'Opa', 'Oma', 'Onkel', 'Tante', 'Cousin', 'Wie geht es der Familie?',
        'Ich liebe dich. (ein Mann zu einem Mann)|Eine Frau sagt {1} (ohevet); zu einer Frau {2} (otakh).',
        'Ich vermisse dich. (ein Mann zu einem Mann)', 'Alles Gute zum Geburtstag!', 'Komm zu Besuch. (zu einem Mann)'
      ]],
      fm2: ['Feiern & Smalltalk', 'Hochzeiten, Freitagabendessen und Neuigkeiten', [
        'Herzlichen Glückwunsch!', 'Hochzeit', 'Komm zum Freitagabendessen. (zu einem Mann)|Das Abendessen am Freitag ist das große wöchentliche Familienessen.',
        'Was gibt’s Neues?', 'Wie läuft’s?', 'Es hat Spaß gemacht mit dir. (zu einem Mann)', 'Grüß deine Eltern von mir. (zu einem Mann)',
        'Wir sind eine große Familie.', 'Wie schön, dich zu sehen! (zu einem Mann)', 'Bis bald.'
      ]],
      fa1: ['Schabbat & Gebet', 'Der Wortschatz der Synagoge und des Freitagstischs', [
        'Schabbat Schalom — der Schabbatgruß', 'gesegnet', 'Amen', 'Gebet', 'Synagoge|Wörtlich „Haus der Versammlung“.',
        'Torarolle', 'Schabbatkerzen', 'Wein', 'Challa (Zopfbrot)', 'Kiddusch; der Segen über den Wein'
      ]],
      fa2: ['Wurzeln & Text', 'Wie hebräische Wörter gebaut sind — der Schlüssel zu den Quellen', [
        'Tora; Lehre', 'Propheten', 'Psalmen', 'Wochenabschnitt der Tora', 'Vers',
        'Wurzel|Fast jedes hebräische Wort wächst aus einer Wurzel mit drei Buchstaben. {1} (k-t-v) ergibt {2}, {3}, {4}, {5} — alles rund ums Schreiben.',
        'Verbstamm (Binjan)|Sieben Stämme ({1}) formen die Bedeutung einer Wurzel: aktiv, passiv, intensiv, kausativ…',
        'biblisches Hebräisch', 'Kommentar; Auslegung', 'Studium; Lernen'
      ]],
      mv1: ['Alltägliche Erledigungen', 'Bank, Post, Miete und Krankenkasse', [
        'Personalausweis', 'Bank', 'Post', 'Wohnung', 'Nachbar', 'Miete',
        'Krankenkasse|Israelis treten einer Kupat Cholim bei, um medizinisch versorgt zu werden.', 'Warteschlange; Termin',
        'Ich muss ein Formular ausfüllen. (ein Mann spricht)', 'Stromrechnung'
      ]],
      mv2: ['Bürokratie & Ulpan', 'Ämter, Genehmigungen und der Hebräisch-Intensivkurs', [
        'Hebräisch-Intensivkurs', 'Neueinwanderer', 'Innenministerium', 'Visum', 'kommunale Grundsteuer (Arnona)',
        'Mietvertrag', 'Nationalversicherung (Bituach Leumi)', 'Kann ich einen Termin vereinbaren?', 'Was muss ich mitbringen?', 'Das Dokument ist noch nicht angekommen.'
      ]],
      cu1: ['Filme & Musik', 'Über das sprechen, was du siehst und hörst', [
        'Film', 'Lied', 'Sänger', 'Kino', 'Theater', 'Serie', 'Untertitel', 'Ich sehe sehr gern Filme. (ein Mann spricht)',
        'Konzert; Auftritt', 'Was lohnt sich anzuschauen?'
      ]],
      cu2: ['Mitten in der israelischen Kultur', 'Essen, Haltung und das, wovon alle reden', [
        'Armee|Die meisten Israelis leisten Wehrdienst; das prägt Gespräche über Schule, Arbeit und Freunde.', 'Kibbuz', 'Markt', 'Hummus', 'israelischer Salat',
        'Klartext; Direktheit|Aus dem Arabischen: genau sagen, was man denkt.', 'Chuzpe; Dreistigkeit', 'Wird schon gut gehen.|So etwas wie ein Nationalmotto.',
        'Nicht so schlimm.', 'Kultur'
      ]]
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
