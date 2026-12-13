/* Français. {1}, {2}… stand for the Hebrew quoted in the English text (see src/i18n.js). */
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('../i18n.js') : root.HEB_I18N;
  I.add('fr', {
    name: 'Français',
    ui: {
      "nav.partners": "Partenaires",
      "partners.title": "Partenaires de conversation",
      "partners.intro": "Entraîne-toi à parler hébreu avec d’autres apprenants qui ont l’appli ouverte en ce moment. Tu vois les apprenants de ton niveau ({level}) ou plus.",
      "partners.safe1": "N’utilise que ton prénom et ne partage jamais ton adresse, ton numéro de téléphone ou d’autres informations personnelles.",
      "partners.safe2": "Les appels s’ouvrent dans Jitsi Meet, un service gratuit d’appels vidéo, dans un nouvel onglet. Tu peux partir quand tu veux.",
      "partners.safe3": "Bloquer masque une personne et ignore ses invitations à partir de ce moment.",
      "partners.unavailable": "Les partenaires de conversation fonctionnent dans la version de l’appli hébergée sur claude.ai, une fois partagée avec d’autres apprenants.",
      "partners.connecting": "Connexion aux autres apprenants… Si rien n’apparaît, les fonctions en direct ne sont pas disponibles sur cette page.",
      "partners.name": "Nom visible par les autres",
      "partners.available": "Je suis libre pour parler",
      "partners.availableHint": "Tant que c’est activé et que la page est ouverte, les autres apprenants voient ton nom, ton niveau et la langue de ton cours.",
      "partners.offHint": "Active « Je suis libre pour parler » pour voir qui est en ligne et recevoir des invitations.",
      "partners.online": "Apprenants en ligne de ton niveau ou plus",
      "partners.nobody": "Personne de ton niveau ou plus n’est libre pour l’instant. Garde cette page ouverte : les invitations apparaissent ici.",
      "partners.invite": "📞 Inviter à un appel",
      "partners.waiting": "En attente… (annuler)",
      "partners.noAnswer": "Pas de réponse — l’invitation a été annulée.",
      "partners.incoming": "{name} ({level}) t’invite à pratiquer l’oral",
      "partners.accept": "Accepter",
      "partners.decline": "Refuser",
      "partners.block": "Bloquer",
      "partners.ready": "Ton appel avec {name} est prêt",
      "partners.readyText": "Vous recevez tous les deux le même lien. Il ouvre Jitsi Meet dans un nouvel onglet — autorise le micro là-bas. Essayez de ne parler qu’hébreu !",
      "partners.join": "Rejoindre l’appel",
      "partners.done": "Terminé",
      "partners.unblock": "Débloquer tout le monde ({n})",
      "partners.unblocked": "Débloqués.",
      "partners.anon": "Apprenant",
      "profile.machine": "Cette langue a été traduite automatiquement par Google Traduction et peut contenir des erreurs.",
      "partners.report": "Signaler",
      "partners.banned": "Tu as été retiré·e des partenaires de conversation pour non-respect des règles de la communauté.",
      "rules.title": "Règles de la communauté",
      "rules.1": "Respecte tout le monde : aucune discrimination ni haine liée à l’origine, l’ethnie, la nationalité, la religion, le sexe, l’identité de genre, l’orientation sexuelle, le handicap, l’âge ou l’accent.",
      "rules.2": "Jamais rien de sexuel. Toute conversation sexuelle avec ou à propos d’un jeune est interdite et peut être signalée à la police.",
      "rules.3": "Uniquement pour pratiquer : pas de vente, de publicité ni de spam.",
      "rules.4": "Ne demande jamais à quelqu’un ses données personnelles, de l’argent ou un contact hors de cette appli.",
      "rules.5": "N’enregistre pas un appel sans la permission de l’autre personne.",
      "rules.enforce": "Signale toute personne qui enfreint ces règles. Les contrevenants peuvent être retirés des partenaires de conversation.",
      "rules.needAgree": "Accepte les règles de la communauté ci-dessus pour parler avec d’autres apprenants.",
      "report.title": "Signaler {name}",
      "report.why": "Que s’est-il passé ?",
      "report.r_harass": "Harcèlement, intimidation ou insultes",
      "report.r_sexual": "Comportement sexuel, violent ou inapproprié",
      "report.r_spam": "Vente, publicité ou spam",
      "report.r_personal": "A demandé des données personnelles, de l’argent ou un contact hors de l’appli",
      "report.r_other": "Autre chose qui enfreint les règles de la communauté",
      "report.details": "Détails (facultatif)",
      "report.detailsHint": "Ce qui a été dit ou fait, et quand. N’indique pas tes propres données personnelles.",
      "report.privacy": "Ton signalement est envoyé aux personnes qui gèrent cette appli, avec ton compte. {name} n’est pas prévenu·e. La personne est aussi bloquée pour toi.",
      "report.send": "Envoyer le signalement",
      "report.pick": "Choisis d’abord ce qui s’est passé.",
      "report.sent": "Signalement envoyé. {name} est bloqué·e.",
      "report.failed": "Le signalement n’a pas pu être envoyé (tu n’as peut-être pas l’autorisation d’envoyer ici). {name} est bloqué·e pour toi.",
      "mod.title": "Signalements à examiner",
      "mod.hint": "Seuls toi et les éditeurs de l’appli voient ceci. Un bannissement retire ce compte des partenaires de conversation dans toutes les copies de l’appli.",
      "mod.none": "Aucun signalement en attente.",
      "mod.item": "{name} ({level}) — {reason}",
      "mod.by": "Signalé par le compte {id}… · {when}",
      "mod.ban": "Bannir des partenaires",
      "mod.banAsk": "Bannir {name} des partenaires de conversation ?",
      "mod.unban": "Lever le bannissement",
      "mod.done": "Marquer comme examiné",
      "mod.reviewed": "Examiné",
      "mod.banned": "Banni",
      "mod.noId": "Pas d’identifiant de compte : impossible de bannir cet apprenant.",
      "mod.history": "Signalements examinés ({n})",
      "mod.failed": "Ça n’a pas été enregistré. Réessaie.",
      "terms.read": "Lire les Conditions d’utilisation",
      "terms.welcome": "En utilisant Ivrit, tu acceptes ses Conditions d’utilisation.",
      "terms.englishOnly": "Les Conditions d’utilisation sont rédigées en anglais, et c’est le texte anglais qui s’applique.",
      "rules.agreeTerms": "J’accepte les Conditions d’utilisation et les règles de la communauté",
      "rules.changed": "Les Conditions d’utilisation ont changé. Lis-les et accepte-les de nouveau.",
      "rules.6": "Sois gentil·le et patient·e avec chaque apprenant : pas de harcèlement, d’intimidation ni d’insultes.",
      "report.r_child": "Protection de l’enfance : propos sexuels avec ou sur un jeune, ou adulte se faisant passer pour un ado",
      "report.r_discrim": "Discrimination ou haine (origine, religion, nationalité, genre, sexualité, handicap, accent…)",
      "age.q": "Quel âge as-tu ?",
      "age.why": "Pour protéger les plus jeunes, les apprenants de 13 à 17 ans ne sont mis en relation qu’avec des 13–17 ans, et les adultes qu’avec des adultes. Tu le choisis une seule fois.",
      "age.u13": "Moins de 13 ans",
      "age.teen": "13–17 ans",
      "age.adult": "18 ans ou plus",
      "age.u13Note": "Les partenaires de conversation sont réservés aux 13 ans et plus. Tu peux toujours suivre toutes les leçons.",
      "age.teenNote": "Tu ne seras mis·e en relation qu’avec des apprenants de 13 à 17 ans. Demande l’accord d’un parent ou tuteur avant d’utiliser les partenaires de conversation.",
      "age.adultNote": "Tu ne seras mis·e en relation qu’avec d’autres adultes.",
      "age.locked": "Tranche d’âge : {group}",
      "age.confirm": "Ta tranche d’âge est {group} ? Tu ne pourras plus la changer.",
      "age.pick": "Choisis d’abord ta tranche d’âge.",
      "age.save": "Enregistrer",
      "partners.teenSafe": "Garde ta caméra éteinte, n’envoie jamais de photos et n’accepte jamais de rencontrer quelqu’un. Si quelqu’un te met mal à l’aise, quitte l’appel, signale-le et parles-en à un parent ou à un autre adulte de confiance.",
      "partners.nameHint": "Prénom seulement : pas de nom de famille, d’âge, d’école, de lieu ni de coordonnées.",
      "mod.urgent": "Urgent",
      "mod.teens": "Concerne le groupe 13–17 ans",
      'nav.learn': 'Apprendre', 'nav.letters': 'Lettres', 'nav.practice': 'S’entraîner', 'nav.profile': 'Profil',
      'nav.aria': 'Principal', 'stats.aria': 'Tes statistiques',
      'top.streakTitle': 'Jours d’affilée où tu as atteint ton objectif quotidien', 'top.streak': 'jours de série',
      'top.xpTitle': 'Total des points d’expérience', 'top.todayTitle': 'Progrès du jour vers ton objectif quotidien', 'top.today': '{a}/{b} XP aujourd’hui',
      'plan.units': '{n} unités sur ton parcours', 'plan.optional': '{n} facultatives', 'plan.extra': '{n} en plus pour « {goal} »',
      'plan.preview': 'Ton plan : {bits}. Une leçon dure environ {min} minutes ; objectif quotidien {xp} XP.',
      'plan.goalQ': 'Que veux-tu faire avec l’hébreu ?', 'plan.timeQ': 'Combien de temps peux-tu y consacrer chaque jour ?',
      'plan.paceTitle': '{name} · {min} min par jour',
      'plan.hint.quick': 'Leçons courtes et ciblées', 'plan.hint.standard': 'Leçons de durée normale', 'plan.hint.deep': 'Leçons plus longues avec plus d’entraînement',
      'plan.paceXp': 'objectif quotidien de {xp} XP',
      'plan.aria': 'Ton objectif et ton temps', 'plan.keep': 'Changer de plan conserve tout ce que tu as terminé. Les unités sont réordonnées et des unités en plus pour ton objectif apparaissent.',
      'plan.save': 'Enregistrer le plan', 'plan.updated': 'Plan mis à jour.',
      'common.cancel': 'Annuler', 'common.close': 'Fermer', 'common.ok': 'OK', 'common.continue': 'Continuer',
      'welcome.lang': 'Langue du cours', 'welcome.title': 'Apprends l’hébreu',
      'welcome.text': 'Des leçons construites autour de ce que tu veux faire avec l’hébreu — de l’alphabet au niveau avancé — avec voyelles, translittération et audio. Gratuit, privé, et ça marche hors ligne.',
      'welcome.s0': 'Je débute complètement', 'welcome.s0d': 'Commence par l’alphabet et lis tes premiers mots.',
      'welcome.s1': 'Je sais lire les lettres', 'welcome.s1d': 'Passe l’Alef-Bet ; commence par les salutations et les bases (A1).',
      'welcome.s2': 'Je connais un peu d’hébreu courant', 'welcome.s2d': 'Commence au niveau A2 : courses, routines, passé et futur.',
      'welcome.s3': 'Je peux tenir une conversation simple', 'welcome.s3d': 'Commence au niveau B1 : travail, voyages, opinions (sans voyelles).',
      'welcome.startQ': 'Où en es-tu ?', 'welcome.nameQ': 'Comment t’appeler ? (facultatif)',
      'welcome.go': 'Créer mon plan', 'welcome.fine': 'Tu peux changer ton objectif et ton temps à tout moment. La progression est enregistrée uniquement dans ce navigateur.',
      'learn.checkpoint': 'Bilan', 'learn.lesson': 'Leçon {n}', 'learn.upNext': 'À suivre', 'learn.upNextName': '{name}, à suivre',
      'learn.about': 'environ {n} min', 'learn.doneTitle': 'Tu as terminé tout le cours ! 🎉', 'learn.doneText': 'Entretiens tes acquis avec S’entraîner, ou refais n’importe quelle leçon ci-dessous.',
      'learn.chipTitle': 'Changer ton objectif et ton temps quotidien', 'learn.minDay': '{n} min par jour', 'learn.change': 'Changer',
      'learn.nudgeTitle': 'Fais de ce cours le tien',
      'learn.nudgeText': 'Dis-nous ce que tu veux faire avec l’hébreu et combien de temps tu peux étudier chaque jour. Nous réordonnerons les unités, en ajouterons pour ton objectif et réglerons la durée des leçons.',
      'learn.chooseGoal': 'Choisir mon objectif',
      'learn.voiceBroken': 'ℹ️ La voix hébraïque de cet appareil ne fonctionne pas, donc les exercices d’écoute sont désactivés. Tout le reste fonctionne. (Chrome, Edge et Safari en ont une sur la plupart des téléphones et ordinateurs.)',
      'learn.noVoice': 'ℹ️ Aucune voix hébraïque n’a été trouvée sur cet appareil, donc les exercices d’écoute sont désactivés. Tout le reste fonctionne. (Chrome, Edge et Safari en ont une sur la plupart des téléphones et ordinateurs.)',
      'learn.units': '{a}/{b} unités', 'learn.locked': 'verrouillé', 'learn.stars': '{n} étoiles', 'learn.skipped': 'passé',
      'tag.goal': '🎯 Conçue pour ton objectif', 'tag.core': '★ Essentielle pour ton objectif', 'tag.opt': 'Facultative — ne te bloque pas',
      'letters.letters': 'Lettres', 'letters.vowels': 'Signes de voyelles', 'letters.how': 'Comment s’écrit l’hébreu',
      'letters.t1b': 'De droite à gauche.', 'letters.t1': 'Les lignes commencent à droite et vont vers la gauche. Les livres s’ouvrent par ce qui serait la fin d’un livre français.',
      'letters.t2b': 'Pas de majuscules.', 'letters.t2': 'Chaque lettre a une seule forme, sauf cinq qui changent en fin de mot (ך ם ן ף ץ).',
      'letters.t3b': 'Les voyelles sont minuscules.', 'letters.t3': 'Des points et des traits sous les lettres. L’hébreu courant les omet presque tous, donc tu apprends à lire sans (désactive-les dans Profil).',
      'letters.t4b': 'Certaines lettres se prononcent pareil.', 'letters.t4': 'ט et ת font « t » ; כּ et ק font « k » ; ס et שׂ font « s » ; et א et ע sont muettes pour la plupart des locuteurs.',
      'practice.title': 'S’entraîner', 'practice.text': 'Un mélange de questions sur tout ce que tu as appris. Les mots ratés reviennent plus souvent.',
      'practice.start': 'Commencer l’entraînement', 'practice.locked': 'Termine ta première leçon pour débloquer l’entraînement.', 'practice.tricky': 'Difficiles pour toi',
      'profile.progressOf': 'Progression de {name}', 'profile.progress': 'Ta progression',
      'profile.level': 'niveau actuel', 'profile.xp': 'XP au total', 'profile.streak': 'jours de série', 'profile.lessons': 'leçons et bilans', 'profile.words': 'mots et lettres vus',
      'profile.plan': 'Ton plan', 'profile.minutes': '{n} minutes par jour', 'profile.planNote': 'Une leçon dure environ {min} minutes. Objectif quotidien : {xp} XP. {mix}',
      'mix.listen': 'Tes exercices privilégient l’écoute.', 'mix.read': 'Tes exercices privilégient la lecture de l’écriture hébraïque.',
      'mix.write': 'Tes exercices privilégient la construction et l’écriture en hébreu.', 'mix.balanced': 'Tu as un mélange équilibré d’exercices.',
      'profile.changePlan': 'Changer d’objectif ou de temps', 'profile.settings': 'Réglages',
      'profile.lang': 'Langue du cours', 'profile.langHint': 'La langue des traductions, des notes et de l’interface. Ta progression ne change pas.',
      'profile.nikud': 'Voyelles (nikoud)', 'profile.nikudHint': 'Les points et traits sous les lettres. Désactive-les pour lire l’hébreu comme dans les journaux.',
      'profile.translit': 'Translittération', 'profile.translitHint': 'Affiche la prononciation en lettres latines sous l’hébreu.',
      'profile.speed': 'Vitesse de la voix', 'profile.slow': 'Lente', 'profile.normal': 'Normale', 'profile.fast': 'Rapide', 'profile.name': 'Ton prénom',
      'profile.data': 'Tes données', 'profile.dataCloud': 'Ta progression est enregistrée dans ce navigateur et synchronisée avec ton compte, elle te suit d’un appareil à l’autre.',
      'profile.dataLocal': 'Tout est enregistré uniquement dans ce navigateur. Fais une sauvegarde pour passer à un autre appareil.',
      'profile.backup': 'Sauvegarde et restauration', 'profile.reset': 'Tout recommencer', 'profile.resetQ': 'Effacer toute la progression et recommencer ?', 'profile.resetOk': 'Tout effacer',
      'sound.play': 'Écouter la prononciation', 'sound.test': '🔊 Tester le son', 'sound.audio': 'Audio : {name}.',
      'sound.none': 'Aucune voix hébraïque trouvée sur cet appareil, donc les exercices d’écoute sont désactivés.',
      'sound.noneHosted': 'Aucune voix hébraïque trouvée sur cet appareil et la voix de Claude n’est pas disponible ici, donc les exercices d’écoute sont désactivés.',
      'sound.playing': 'Lecture de « {text} » avec {name}…',
      'sound.ok': '✓ Le son a démarré ({engine}). Si tu n’as rien entendu, monte le volume et vérifie que ton téléphone n’est pas en silencieux.',
      'sound.engCloud': 'voix de Claude', 'sound.engDevice': 'voix de l’appareil',
      'sound.fail': '✗ Pas de son : {err}. {tail}', 'sound.retry': 'Réessaie — l’autre voix sera utilisée.', 'sound.off': 'Les exercices d’écoute sont désactivés ; tout le reste fonctionne.',
      'sound.nameDevice': 'la voix de ton appareil ({v})', 'sound.nameCloud': 'une voix de Claude', 'sound.nameNone': 'aucune',
      'sound.toast': '🔇 Impossible de lire le son : {err}. {tail}', 'sound.tapRetry': 'Touche 🔊 pour réessayer.', 'sound.seeTest': 'Profil → Tester le son donne les détails.',
      'err.nothing': 'rien à dire', 'err.broken': 'la voix hébraïque de ton appareil ne fonctionne pas', 'err.noVoice': 'aucune voix hébraïque sur cet appareil',
      'err.tap': 'le navigateur attend d’abord un toucher', 'err.device': 'erreur de la voix de l’appareil : {e}', 'err.noStart': 'la voix de l’appareil n’a pas démarré',
      'err.unavailable': 'voix de l’appareil indisponible', 'err.cloudOff': 'la voix de Claude est désactivée pour cette page',
      'err.busy': 'la voix de Claude est occupée — réessaie dans un instant', 'err.rate': 'trop de lectures pour l’instant — réessaie bientôt', 'err.cloud': 'la voix de Claude a échoué ({e})',
      'backup.title': 'Sauvegarde et restauration', 'backup.help': 'Pour sauvegarder : copie ce texte en lieu sûr. Pour restaurer : colle une sauvegarde par-dessus et appuie sur Restaurer.',
      'backup.aria': 'Texte de sauvegarde', 'backup.copy': 'Copier', 'backup.copied': 'Copié.', 'backup.copyManual': 'Utilise la commande copier de ton clavier pour copier le texte sélectionné.',
      'backup.download': 'Télécharger le fichier', 'backup.restore': 'Restaurer', 'backup.file': 'Choisir un fichier…', 'backup.restored': 'Progression restaurée.', 'backup.bad': 'Ce texte n’est pas une sauvegarde.',
      'player.quit': 'Quitter la leçon', 'player.quitQ': 'Quitter cette leçon ? Ta progression dans celle-ci sera perdue.', 'player.quitOk': 'Quitter',
      'player.focus': 'Il te reste {n} points de concentration sur 5', 'player.gotIt': 'Compris', 'player.check': 'Vérifier',
      'player.typo': 'Juste — attention à l’orthographe', 'player.praise': 'Correct !|Bien !|Bravo !|Oui !', 'player.itIs': 'C’est {tr}.',
      'player.srRight': 'Correct', 'player.wrong': 'Pas tout à fait.', 'player.answer': 'Réponse :', 'player.srWrong': 'Pas tout à fait. La réponse est {tr}',
      'player.results': 'Voir les résultats',
      'ask.show.words': 'Que veut dire ceci ?', 'ask.show.letters': 'Comment s’appelle cette lettre ?', 'ask.show.syllables': 'Quel son cela fait-il ?',
      'ask.pick.words': 'Lequel veut dire', 'ask.pick.letters': 'Quelle lettre s’appelle', 'ask.pick.syllables': 'Lequel se prononce',
      'card.words': 'Nouveau mot', 'card.letters': 'Nouvelle lettre', 'card.syllables': 'Nouveau signe de voyelle',
      'listen.q': 'Touche ce que tu entends', 'listen.play': 'Écouter l’audio', 'listen.slower': '🐢 Plus lentement', 'listen.cant': 'Impossible d’écouter maintenant ? Montre-moi le mot',
      'build.q': 'Construis ceci en hébreu', 'build.aria': 'Ta phrase', 'build.tip': 'Astuce : l’hébreu se lit de droite à gauche — ton premier mot va à droite.',
      'type.aria': 'Ta réponse', 'type.phWords': 'Lettres hébraïques ou translittération', 'type.phLatin': 'Écris-le en lettres latines',
      'type.space': 'espace', 'type.backspace': 'Effacer', 'type.kb': '⌨️ Clavier hébreu', 'type.q': 'Écris ceci en hébreu',
      'type.hint': 'Tape en lettres hébraïques (sans voyelles) ou la prononciation en lettres latines, comme « toda ».',
      'match.q': 'Associe les paires',
      'result.out': 'Plus de concentration', 'result.outText': 'Trop d’erreurs cette fois — c’est normal ! Réessaie ; les mots vont rentrer.',
      'result.stars': '{n} étoiles sur 3', 'result.practice': 'Entraînement terminé', 'result.cp': 'Bilan réussi !', 'result.lesson': 'Leçon terminée !',
      'result.goal': '🔥 Objectif quotidien atteint ! Série : {n}', 'result.acc': 'réussite', 'result.mistakes': 'erreurs', 'result.time': 'temps', 'result.min': '{n} min',
      'result.learned': 'Dans cette leçon', 'result.missed': 'À revoir', 'result.again': 'Réessayer', 'result.next': 'Suivant : {x}', 'result.back': 'Retour au parcours'
    },
    levels: ['Les lettres', 'Débutant', 'Élémentaire', 'Intermédiaire', 'Intermédiaire avancé', 'Avancé', 'Maîtrise'],
    goals: {
      travel: ['Voyager en Israël', 'Se déplacer, commander à manger, gérer les imprévus'],
      work: ['Travail et carrière', 'Réunions, e-mails, entretiens, hébreu de bureau'],
      family: ['Famille et amis', 'Parler avec tes proches et les gens que tu aimes'],
      faith: ['Prière, Bible et textes', 'Lire les sources hébraïques et comprendre comment les mots sont construits'],
      move: ['Vivre en Israël', 'Vie quotidienne, démarches et oulpan'],
      culture: ['Films, musique et actualité', 'Comprendre les médias et la culture israélienne'],
      general: ['Par simple curiosité', 'Le cours complet, dans l’ordre']
    },
    paces: { p5: 'Rapide', p10: 'Régulier', p20: 'Concentré', p30: 'Intensif' },
    units: {
      l1: ['Lettres I', 'D’alef à yod — les dix premières lettres', [
        'muette — elle porte seulement une voyelle|Comme la petite pause dans « oh-oh ». Exemple : {1} (aba, papa).',
        'b comme dans « bateau » (avec un point : {1}) · v comme dans « vélo » (sans)|Exemple : {1} (bayit, maison).',
        'g comme dans « gare »|Exemple : {1} (gadol, grand).',
        'd comme dans « dos »|Exemple : {1} (delet, porte).',
        'h expiré, comme dans l’anglais « hat »|En fin de mot, il est généralement muet. Exemple : {1} (har, montagne).',
        'v comme dans « vélo »|Elle écrit aussi les voyelles « o » et « ou ». Exemple : {1} (vered, rose).',
        'z comme dans « zoo »|Exemple : {1} (zahav, or).',
        'kh — comme la « jota » espagnole ou le « ch » allemand de « Bach »|Un son râpeux venu de la gorge. Exemple : {1} (khalav, lait).',
        't comme dans « table »|Se prononce exactement comme tav ({1}). Exemple : {2} (tov, bon).',
        'y comme dans « yeux »|Elle écrit aussi la voyelle « i ». Exemple : {1} (yad, main).'
      ]],
      l2: ['Lettres II', 'De kaf à resh — dix lettres de plus', [
        'k comme dans « kilo » (avec un point : {1}) · kh (sans)|Exemple : {1} (kelev, chien).',
        'l comme dans « lune »|Exemple : {1} (lekhem, pain).',
        'm comme dans « mer »|Exemple : {1} (mayim, eau).',
        'n comme dans « nez »|Exemple : {1} (ner, bougie).',
        's comme dans « soleil »|Se prononce exactement comme sin ({1}). Exemple : {2} (sefer, livre).',
        'muette dans la plupart des cas (un coup de glotte en hébreu ancien)|Exemple : {1} (ayin, œil).',
        'p comme dans « pain » (avec un point : {1}) · f comme dans « feu » (sans)|Exemple : {1} (pil, éléphant).',
        'ts comme dans « tsé-tsé »|Exemple : {1} (tsipor, oiseau).',
        'k comme dans « kilo »|Se prononce exactement comme kaf ({1}). Exemple : {2} (kafe, café).',
        'r — un r doux et guttural, comme le r français|Exemple : {1} (rakevet, train).'
      ]],
      l3: ['Lettres III', 'Shin, sin, tav et les cinq formes finales', [
        'ch comme dans « chat »|Le point est à droite. Exemple : {1} (shalom, bonjour).',
        's comme dans « soleil »|Le point est à gauche. Exemple : {1} (sameakh, joyeux).',
        't comme dans « table »|Exemple : {1} (toda, merci).',
        'kh — seulement en fin de mot|Cinq lettres changent de forme en fin de mot. Exemple : {1} (melekh, roi).',
        'm — seulement en fin de mot|Une boîte fermée. Exemple : {1} (mayim, eau).',
        'n — seulement en fin de mot|Elle descend sous la ligne. Exemple : {1} (gan, jardin).',
        'f — seulement en fin de mot|Exemple : {1} (kaf, cuillère).',
        'ts — seulement en fin de mot|Exemple : {1} (ets, arbre).'
      ]],
      l4: ['Signes de voyelles', 'Lis les points et traits sous les lettres', [
        'patah — « a » comme dans « papa »|Un petit trait sous la lettre. Dans {1}, le point (daguesh) en fait simplement un b dur.',
        'tséré — « é » comme dans « été »|Deux points côte à côte sous la lettre.',
        'hirik — « i » comme dans « ami »|Un point sous la lettre.',
        'holam — « o » comme dans « mot »|Un point au-dessus de la lettre.',
        'chourouk — « ou » comme dans « fou »|Un point à l’intérieur d’un vav.',
        'kamats — « a » comme dans « papa »|Le signe en forme de T. Il se prononce comme le patah.',
        'ségol — « è » comme dans « mère »|Trois points en triangle.',
        'hirik + yod — « i » comme dans « ami »|Un yod après le point allonge le son « i ».',
        'holam malé — « o » comme dans « mot »|Un vav surmonté d’un point est une autre façon d’écrire « o ».',
        'kibouts — « ou » comme dans « fou »|Trois points en diagonale sous la lettre.'
      ]],
      a1: ['Premiers mots', 'Salutations et politesse', [
        'Bonjour ; au revoir ; paix|S’emploie aussi bien pour « bonjour » que pour « au revoir ».',
        'Bonjour (le matin)', 'Bonsoir', 'Merci|Ajoute {1} (raba) pour dire « merci beaucoup ».',
        'S’il te plaît ; de rien', 'Oui', 'Non', 'Pardon ; excusez-moi',
        'Ça va ? Quoi de neuf ?|Littéralement « qu’entend-on ? ». Une réponse courante est {1} (beseder, ça va).',
        'À bientôt ; au revoir|Littéralement « à nous revoir ».'
      ]],
      a2: ['Moi et toi', 'Se présenter et faire connaissance', [
        'je ; moi', 'tu (à un homme)|L’hébreu a des mots différents pour « tu » selon qu’on parle à un homme ou à une femme.',
        'tu (à une femme)', 'il', 'elle', 'nous',
        'Comment tu t’appelles ? (à un homme)|À une femme : {1} ? (ma shmekh ?)',
        'Je m’appelle Dana.|Littéralement « on m’appelle Dana ».',
        'Enchanté.', 'Je viens d’Israël.|{1} (mi-) veut dire « de ».'
      ]],
      a3: ['Manger et boire', 'Commander et dire que c’est bon', [
        'eau|Toujours au pluriel en hébreu.', 'pain', 'café', 'pomme', 'lait',
        'Je veux de l’eau. (un homme parle)|Une femme dit {1} (rotsa). Les verbes s’accordent avec le genre de la personne qui parle.',
        'Je bois du café. (un homme parle)|Une femme dit {1} (shota).',
        'bon ; savoureux', 'Le menu, s’il vous plaît.', 'L’addition, s’il vous plaît.'
      ]],
      a4: ['Famille et maison', 'Personnes, lieux et animaux', [
        'maman', 'papa', 'garçon ; enfant|Une fille, c’est {1} (yalda).', 'maison ; chez-soi', 'frère', 'sœur', 'chien', 'chat',
        'J’ai un chien.|L’hébreu n’a pas de verbe « avoir » : il dit « il y a à moi un chien ».',
        'Ma famille est grande.'
      ]],
      a5: ['Se déplacer', 'Demander son chemin et de l’aide', [
        'Où est la gare ?', 'à droite', 'à gauche', 'tout droit', 'bus', 'train',
        'aéroport|Littéralement « champ de vol ».', 'hôtel',
        'J’ai besoin d’aide. (un homme parle)|Une femme dit {1} (tsrikha).',
        'Je ne comprends pas. (un homme parle)|Une femme dit {1} (mevina).'
      ]],
      a6: ['Nombres et temps', 'Compter jusqu’à cinq et parler des jours', [
        'un|Ce sont les formes pour compter. Devant un nom masculin : {1}, {2}, {3}…',
        'deux', 'trois', 'quatre', 'cinq', 'aujourd’hui', 'demain', 'hier', 'maintenant', 'À demain.'
      ]],
      b1: ['Achats et argent', 'Prix, tailles et paiement', [
        'Combien ça coûte ?', 'cher', 'bon marché', 'shekel|La monnaie d’Israël. Pluriel : {1} (shkalim).',
        'Je veux acheter une chemise. (un homme parle)', 'taille',
        'Je peux payer par carte ?|{1} (efshar) = « est-ce possible ». Très utile.',
        'caisse', 'promotion ; soldes', 'Merci, je regarde seulement. (un homme parle)'
      ]],
      b2: ['La journée', 'Le matin, le soir et tout ce qu’il y a entre les deux', [
        'Je me réveille à sept heures. (un homme parle)', 'petit-déjeuner', 'Je vais au travail. (un homme parle)', 'déjeuner', 'dîner',
        'Je rentre à la maison. (un homme parle)', 'Je regarde la télé. (un homme parle)', 'Je vais dormir. (un homme parle)', 'tous les jours',
        'Je me douche le matin. (un homme parle)'
      ]],
      b3: ['Météo et saisons', 'Parler du temps et de l’année', [
        'météo ; temps', 'chaud', 'froid', 'pluie', 'soleil', 'été', 'hiver|En Israël, l’hiver est la saison des pluies.',
        'printemps', 'automne', 'Il fait très chaud aujourd’hui.'
      ]],
      b4: ['Corps et santé', 'Ne pas se sentir bien et trouver de l’aide', [
        'tête', 'main ; bras', 'œil', 'ventre ; estomac', 'médecin|Une femme médecin : {1} (rofa).',
        'hôpital|Littéralement « maison des malades ».', 'J’ai mal à la tête.|Littéralement « la tête me fait mal ».',
        'Je ne me sens pas bien. (un homme parle)', 'médicament', 'Il faut aller chez le médecin.'
      ]],
      b5: ['Hier et demain', 'Parler du passé et faire des projets', [
        'Hier, je suis allé au marché.', 'Hier, j’ai mangé une pizza.', 'Demain, j’irai à la mer.', 'la semaine prochaine', 'la semaine dernière',
        'J’étudierai l’hébreu.', 'J’ai étudié l’hébreu.|Au passé, la terminaison {1} (-ti) veut dire « je ».',
        'dimanche|Littéralement « premier jour ». La semaine va du dimanche au samedi.',
        'Qu’as-tu fait hier ? (à un homme)', 'Que feras-tu demain ? (à un homme)'
      ]],
      c1: ['Travail et études', 'Métiers, bureaux et cours', [
        'travail ; emploi', 'bureau', 'professeur ; enseignant', 'étudiant|Une femme : {1} (studentit).',
        'J’étudie à l’université. (un homme parle)', 'J’ai une réunion à dix heures.',
        'Je travaille dans une entreprise de high-tech. (un homme parle)', 'Que fais-tu dans la vie ? (à un homme)', 'salaire', 'CV'
      ]],
      c2: ['Voyages', 'Hôtels, billets et excursions', [
        'passeport', 'billet d’avion', 'valise', 'J’ai réservé une chambre d’hôtel.', 'À quelle heure est le vol ?',
        'gare routière centrale', 'vacances', 'Nous sommes allés à Eilat.', 'Où peut-on louer une voiture ?', 'Le vol a été retardé.'
      ]],
      c3: ['Sentiments et opinions', 'Dire ce que tu ressens et ce que tu penses', [
        'Je suis content. (un homme parle)|Une femme dit {1} (smekha).', 'Je suis triste. (un homme parle)',
        'Je suis ému ; je suis tout excité. (un homme parle)', 'à mon avis', 'Je pense que c’est une bonne idée. (un homme parle)',
        'Je suis d’accord. (un homme parle)', 'Je ne suis pas d’accord. (un homme parle)', 'C’est intéressant.',
        'J’en ai marre.|Littéralement « ça m’est devenu ennuyeux ».', 'Ça compte pour moi.'
      ]],
      c4: ['Technologie et médias', 'Téléphones, messages et actualité', [
        'téléphone', 'message', 'internet', 'mot de passe', 'Tu peux m’envoyer un message ?', 'L’application ne marche pas.',
        'actualités ; informations', 'article ; reportage', 'Je l’ai trouvé sur internet.', 'Télécharge l’application. (à un homme)'
      ]],
      c5: ['Projets et invitations', 'Inviter, accepter, refuser et reporter', [
        'Ça te dit de venir dîner ? (à un homme)', 'avec plaisir|Familier et très courant.', 'Malheureusement, je ne pourrai pas.',
        'On peut reporter ?', 'Quand est-ce que ça t’arrange ? (à un homme)', 'À ce soir.', 'Je suis en retard. (un homme parle)',
        'Allons voir un film. (à un homme)', 'le lieu de rendez-vous', 'On dit sept heures ?'
      ]],
      c6: ['Temps libre', 'Loisirs, sport et musique', [
        'loisir ; passe-temps', 'sport', 'musique', 'film', 'livre', 'J’adore courir. (un homme parle)', 'Je joue au foot. (un homme parle)',
        'la plage', 'concert', 'Que fais-tu pendant ton temps libre ? (à un homme)'
      ]],
      d1: ['Société et actualité', 'Discuter de l’actualité', [
        'société (les gens) ; entreprise', 'gouvernement', 'élections', 'économie', 'manifestation ; protestation', 'coût de la vie', 'Le public exige du changement.',
        'Le débat à la Knesset s’est enflammé.', 'droits de l’homme', 'selon le sondage'
      ]],
      d2: ['Argumenter', 'Argumenter, comparer et conclure', [
        'd’un côté… de l’autre…', 'À mon avis, il y a une erreur ici.', 'en outre ; de plus', 'en revanche', 'même s’il a raison',
        'la raison principale', 'par conséquent', 'Je m’oppose à la proposition. (un homme parle)', 'Il faut le prouver.', 'en conclusion'
      ]],
      d3: ['Au travail', 'Conversations professionnelles', [
        'réunion', 'directeur ; responsable', 'client', 'rapport', 'budget', 'date limite', 'Je t’enverrai le document d’ici la fin de la journée.',
        'Nous serions ravis de collaborer.', 'Peut-on prévoir un appel vidéo ?', 'Le projet avance comme prévu.'
      ]],
      d4: ['Culture et fêtes', 'Fêtes, coutumes et cuisine', [
        'shabbat ; samedi', 'le Nouvel An juif', 'le Grand Pardon (Yom Kippour)', 'Pâque juive (Pessah)', 'Hanoukka',
        'beignet à la confiture|La gourmandise traditionnelle de Hanoukka.', 'Bonne fête !', 'dîner de shabbat', 'jour de l’Indépendance', 'On allume des bougies.'
      ]],
      e1: ['Nuances', 'Adoucir, nuancer et être précis', [
        'peut-être', 'apparemment ; probablement', 'absolument ; certainement', 'pas forcément', 'relativement', 'dans une certaine mesure',
        'Il ne fait aucun doute que la situation est complexe.', 'Ce qui compte, c’est le principe.', 'si l’on peut dire', 'à peine'
      ]],
      e2: ['Écrit formel', 'Lettres, e-mails et langue administrative', [
        'À l’attention de (en-tête d’une lettre formelle)|Littéralement « en l’honneur de ».', 'Objet : ; le sujet en question', 'Veuillez agréer mes salutations distinguées',
        'Je vous écris au sujet du poste.', 'Veuillez trouver ci-joint un document.', 'Je vous serais reconnaissant de votre réponse.',
        'conformément à l’accord', 'Nous nous excusons pour la gêne occasionnée.', 'validité', 'Merci de respecter la confidentialité.'
      ]],
      e3: ['Et si…', 'Conditions, souhaits et regrets', [
        'Si j’étais riche… (un homme parle)', 'S’il pleut, nous resterons à la maison.', 'Si seulement j’avais plus de temps.',
        'Dommage que tu ne sois pas venu. (à un homme)', 'Si j’avais su, je serais venu. (un homme parle)', 'à condition que tu arrives à l’heure',
        'sans ; s’il n’y avait pas eu', 'même si', 'dans ce cas', 'Que se serait-il passé si je n’avais pas été là ?'
      ]],
      f1: ['Expressions et argot', 'Comment les Israéliens parlent vraiment', [
        'cool ; d’accord ; OK|Vient de l’arabe. Tu l’entendras sans arrêt.', 'allez ; on y va|Vient de l’arabe.', 'pas question ; impossible',
        'nul ; horrible|Littéralement « sur la figure ».', 'génial ; top|Littéralement « dommage pour le temps » — mais c’est un compliment !',
        'se creuser la tête', 'le déclic s’est fait|Vient des anciens jetons de téléphone public ({1}).',
        'j’ai la flemme|Littéralement « je n’ai pas de force ».', 'justement ; exprès ; en fait', 'concrètement ; pour faire court'
      ]],
      f2: ['Bible et littérature', 'Des phrases qui résonnent dans toute la langue', [
        'au commencement|Le premier mot de la Bible.', 'tu aimeras ton prochain comme toi-même|Lévitique 19:18.',
        'si je ne suis pas pour moi, qui le sera ?|Hillel, Pirké Avot.', 'l’homme ne vivra pas de pain seulement|Deutéronome 8:3.',
        'œil pour œil', 'le monde entier est un pont très étroit|Attribué à rabbi Nahman de Bratslav.',
        'Écoute, Israël|Le début de la prière centrale du judaïsme.', 'qu’il est bon, qu’il est agréable|Psaume 133.',
        'politesse ; savoir-vivre|Littéralement « le chemin de la terre ».', 'réparation du monde'
      ]],
      f3: ['Idées et rhétorique', 'Recherche, preuves et découvertes', [
        'hypothèse', 'preuves', 'recherche', 'découverte', 'La conclusion découle des données.',
        'Il faut examiner l’hypothèse de départ.', 'Cela ne va pas de soi.', 'La question n’est pas seulement quoi, mais aussi pourquoi.',
        'l’écart entre la théorie et la pratique', 'L’homme est un être social.'
      ]],
      tr1: ['En ville', 'Taxis, bus, plans et retrouver son chemin', [
        'taxi', 'arrêt de bus|Deux noms côte à côte : le premier change un peu ({1} → {2}).', 'plan ; carte',
        'Je suis perdu. (un homme parle)|Une femme dit {1} (avuda).', 'Arrêtez-vous ici, s’il vous plaît. (à un homme)|À une femme : {1} (ta’atsri).',
        'Combien de temps ça prend ?', 'Il y a une place libre ?', 'Je peux prendre une photo ?', 'plage', 'marché'
      ]],
      tr2: ['Quand ça se passe mal', 'Perte, maladie, vol ou retard', [
        'J’ai perdu mon passeport.', 'Appelez la police. (à plusieurs personnes)', 'Où est la pharmacie ?',
        'J’ai besoin d’un médecin d’urgence. (un homme parle)', 'On m’a volé mon sac.', 'Je suis allergique aux noix. (un homme parle)',
        'La carte ne marche pas.', 'Je peux changer de l’argent ?', 'Le dernier train est déjà parti.', 'La réservation a été annulée.'
      ]],
      wk1: ['Présenter ton métier', 'Dire ce que tu fais et organiser ta journée', [
        'Je suis ingénieur. (un homme parle)|Une femme dit {1} (mehandeset).', 'Je travaille dans une entreprise. (un homme parle)', 'équipe',
        'ordinateur', 'e-mail', 'réunion', 'heures de travail', 'J’ai une journée chargée.', 'Je te l’envoie demain. (à un homme)', 'Désolé pour le retard.'
      ]],
      wk2: ['Chercher un emploi', 'Candidatures, entretiens et offres', [
        'entretien d’embauche', 'lettre de motivation', 'expérience', 'poste', 'Je cherche du travail. (un homme parle)',
        'Quels sont tes points forts ? (à un homme)', 'Quand puis-je commencer ?', 'salaire ; rémunération', 'références ; recommandations', 'Merci pour cette opportunité.'
      ]],
      fm1: ['Parler en famille', 'Grands-parents, cousins et mots doux', [
        'papi ; grand-père', 'mamie ; grand-mère', 'oncle', 'tante', 'cousin', 'Comment va la famille ?',
        'Je t’aime. (un homme à un homme)|Une femme dit {1} (ohevet) ; à une femme, {2} (otakh).',
        'Tu me manques. (un homme à un homme)', 'Joyeux anniversaire !', 'Viens nous voir. (à un homme)'
      ]],
      fm2: ['Fêtes et bavardage', 'Mariages, dîners du vendredi et nouvelles', [
        'Félicitations !', 'mariage', 'Viens au dîner du vendredi. (à un homme)|Le dîner du vendredi soir est le grand repas familial de la semaine.',
        'Quoi de neuf ?', 'Comment ça va ?', 'Je me suis bien amusé avec toi. (à un homme)', 'Transmets mes amitiés à tes parents. (à un homme)',
        'Nous sommes une grande famille.', 'Quel plaisir de te voir ! (à un homme)', 'On se parle bientôt.'
      ]],
      fa1: ['Shabbat et prière', 'Le vocabulaire de la synagogue et de la table du vendredi', [
        'shabbat shalom — la salutation du shabbat', 'béni', 'amen', 'prière', 'synagogue|Littéralement « maison de l’assemblée ».',
        'rouleau de la Torah', 'bougies de shabbat', 'vin', 'hallah (pain tressé)', 'kiddouch ; la bénédiction sur le vin'
      ]],
      fa2: ['Racines et texte', 'Comment se construisent les mots hébreux — la clé pour lire les sources', [
        'Torah ; enseignement', 'Prophètes', 'Psaumes', 'section hebdomadaire de la Torah (paracha)', 'verset',
        'racine|Presque chaque mot hébreu vient d’une racine de trois lettres. {1} (k-t-v) donne {2}, {3}, {4}, {5} — tout ce qui touche à l’écriture.',
        'schème verbal|Sept schèmes ({1}) façonnent le sens d’une racine : actif, passif, intensif, causatif…',
        'hébreu biblique', 'commentaire ; explication', 'étude'
      ]],
      mv1: ['Démarches du quotidien', 'Banque, poste, loyer et caisse maladie', [
        'carte d’identité', 'banque', 'poste ; courrier', 'appartement', 'voisin', 'loyer',
        'caisse maladie|Les Israéliens s’inscrivent à une koupat holim pour leurs soins.', 'file d’attente ; rendez-vous',
        'Je dois remplir un formulaire. (un homme parle)', 'facture d’électricité'
      ]],
      mv2: ['Administration et oulpan', 'Bureaux, permis et le cours intensif d’hébreu', [
        'cours intensif d’hébreu', 'nouvel immigrant', 'ministère de l’Intérieur', 'visa', 'taxe d’habitation municipale',
        'bail ; contrat de location', 'Sécurité sociale (Bitouah Léoumi)', 'Je peux prendre rendez-vous ?', 'Que faut-il apporter ?', 'Le document n’est pas encore arrivé.'
      ]],
      cu1: ['Films et musique', 'Parler de ce que tu regardes et écoutes', [
        'film', 'chanson', 'chanteur', 'cinéma', 'théâtre', 'série', 'sous-titres', 'J’adore regarder des films. (un homme parle)',
        'concert ; spectacle', 'Qu’est-ce qui vaut la peine d’être vu ?'
      ]],
      cu2: ['Au cœur de la culture israélienne', 'Cuisine, mentalité et ce dont tout le monde parle', [
        'armée|La plupart des Israéliens font leur service ; cela marque les conversations sur les études, le travail et les amis.', 'kibboutz', 'marché', 'houmous', 'salade israélienne',
        'franc-parler|Emprunté à l’arabe : dire exactement ce que l’on pense.', 'houtspa ; culot', 'Ça va aller.|Presque une devise nationale.',
        'Ce n’est pas grave.', 'culture'
      ]]
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
