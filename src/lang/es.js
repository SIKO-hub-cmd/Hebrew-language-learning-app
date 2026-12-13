/* Español. {1}, {2}… stand for the Hebrew quoted in the English text (see src/i18n.js). */
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('../i18n.js') : root.HEB_I18N;
  I.add('es', {
    name: 'Español',
    ui: {
      "nav.partners": "Compañeros",
      "partners.title": "Compañeros de conversación",
      "partners.intro": "Practica hablar hebreo con otros estudiantes que tienen la app abierta ahora mismo. Ves a estudiantes de tu nivel ({level}) o superior.",
      "partners.safe1": "Usa solo tu nombre de pila y nunca compartas tu dirección, tu teléfono ni otros datos personales.",
      "partners.safe2": "Las llamadas se abren en Jitsi Meet, un servicio gratuito de videollamadas, en una pestaña nueva. Puedes salir cuando quieras.",
      "partners.safe3": "Bloquear oculta a alguien e ignora sus invitaciones desde ese momento.",
      "partners.unavailable": "Los compañeros de conversación funcionan en la versión de la app alojada en claude.ai, una vez compartida con otros estudiantes.",
      "partners.connecting": "Conectando con otros estudiantes… Si no aparece nada, las funciones en directo no están disponibles en esta página.",
      "partners.name": "Nombre que ven los demás",
      "partners.available": "Estoy libre para hablar",
      "partners.availableHint": "Mientras esté activado y la página abierta, otros estudiantes ven tu nombre, tu nivel y el idioma de tu curso.",
      "partners.offHint": "Activa «Estoy libre para hablar» para ver quién está conectado y recibir invitaciones.",
      "partners.online": "Estudiantes conectados de tu nivel o superior",
      "partners.nobody": "Ahora mismo no hay nadie libre de tu nivel o superior. Deja esta página abierta: las invitaciones aparecen aquí.",
      "partners.invite": "📞 Invitar a una llamada",
      "partners.waiting": "Esperando… (cancelar)",
      "partners.noAnswer": "Sin respuesta: se canceló la invitación.",
      "partners.incoming": "{name} ({level}) te invita a practicar la conversación",
      "partners.accept": "Aceptar",
      "partners.decline": "Rechazar",
      "partners.block": "Bloquear",
      "partners.ready": "Tu llamada con {name} está lista",
      "partners.readyText": "Los dos recibís el mismo enlace. Se abre Jitsi Meet en una pestaña nueva; permite allí el micrófono. ¡Intentad hablar solo en hebreo!",
      "partners.join": "Unirse a la llamada",
      "partners.done": "Listo",
      "partners.unblock": "Desbloquear a todos ({n})",
      "partners.unblocked": "Desbloqueados.",
      "partners.anon": "Estudiante",
      "profile.machine": "Este idioma lo tradujo automáticamente Google Translate y puede contener errores.",
      "partners.report": "Denunciar",
      "partners.banned": "Te han retirado de los compañeros de conversación por incumplir las normas de la comunidad.",
      "rules.title": "Normas de la comunidad",
      "rules.1": "Respeta a todos: nada de discriminación ni odio por raza, etnia, nacionalidad, religión, sexo, identidad de género, orientación sexual, discapacidad, edad o acento.",
      "rules.2": "Nada sexual, nunca. Hablar de sexo con o sobre una persona joven está totalmente prohibido y puede denunciarse a la policía.",
      "rules.3": "Solo para practicar: nada de ventas, publicidad ni spam.",
      "rules.4": "Nunca pidas a nadie datos personales, dinero ni contacto fuera de esta app.",
      "rules.5": "No grabes una llamada sin el permiso de la otra persona.",
      "rules.enforce": "Denuncia a quien incumpla estas normas. Quien las incumpla puede ser retirado de los compañeros de conversación.",
      "rules.needAgree": "Acepta las normas de la comunidad de arriba para hablar con otros estudiantes.",
      "report.title": "Denunciar a {name}",
      "report.why": "¿Qué ha pasado?",
      "report.r_harass": "Acoso, intimidación o insultos",
      "report.r_sexual": "Comportamiento sexual, violento o inapropiado",
      "report.r_spam": "Ventas, publicidad o spam",
      "report.r_personal": "Me pidió datos personales, dinero o contacto fuera de la app",
      "report.r_other": "Otra cosa que incumple las normas de la comunidad",
      "report.details": "Detalles (opcional)",
      "report.detailsHint": "Qué se dijo o hizo, y cuándo. No incluyas tus propios datos personales.",
      "report.privacy": "Tu denuncia llega a quienes gestionan esta app, junto con tu cuenta. A {name} no se le avisa. Además, lo bloqueamos para ti.",
      "report.send": "Enviar denuncia",
      "report.pick": "Elige primero qué ha pasado.",
      "report.sent": "Denuncia enviada. {name} está bloqueado.",
      "report.failed": "No se pudo enviar la denuncia (puede que no tengas permiso para enviar aquí). {name} está bloqueado para ti.",
      "mod.title": "Denuncias por revisar",
      "mod.hint": "Solo tú y los editores de la app veis esto. Una expulsión retira esa cuenta de los compañeros de conversación en todas las copias de la app.",
      "mod.none": "No hay denuncias abiertas.",
      "mod.item": "{name} ({level}) — {reason}",
      "mod.by": "Denunciado por la cuenta {id}… · {when}",
      "mod.ban": "Expulsar de compañeros",
      "mod.banAsk": "¿Expulsar a {name} de los compañeros de conversación?",
      "mod.unban": "Levantar expulsión",
      "mod.done": "Marcar como revisada",
      "mod.reviewed": "Revisada",
      "mod.banned": "Expulsado",
      "mod.noId": "Sin id de cuenta: no se puede expulsar a este estudiante.",
      "mod.history": "Denuncias revisadas ({n})",
      "mod.failed": "No se guardó. Inténtalo de nuevo.",
      "terms.read": "Leer las Condiciones de uso",
      "terms.welcome": "Al usar Ivrit aceptas sus Condiciones de uso.",
      "terms.englishOnly": "Las Condiciones de uso están escritas en inglés, y el texto en inglés es el que se aplica.",
      "rules.agreeTerms": "Acepto las Condiciones de uso y las normas de la comunidad",
      "rules.changed": "Las Condiciones de uso han cambiado. Léelas y acéptalas de nuevo.",
      "rules.6": "Sé amable y paciente con cada estudiante: nada de acoso, intimidación ni insultos.",
      "report.r_child": "Protección infantil: conversación sexual con o sobre una persona joven, o un adulto que se hace pasar por adolescente",
      "report.r_discrim": "Discriminación u odio (raza, religión, nacionalidad, género, sexualidad, discapacidad, acento…)",
      "age.q": "¿Cuántos años tienes?",
      "age.why": "Para proteger a los más jóvenes, los estudiantes de 13 a 17 años solo coinciden con otros de 13 a 17, y los adultos solo con adultos. Lo eliges una sola vez.",
      "age.u13": "Menos de 13",
      "age.teen": "13–17",
      "age.adult": "18 o más",
      "age.u13Note": "Los compañeros de conversación son para mayores de 13 años. Puedes seguir usando todas las lecciones.",
      "age.teenNote": "Solo coincidirás con estudiantes de 13 a 17 años. Pide permiso a tu madre, padre o tutor antes de usar los compañeros de conversación.",
      "age.adultNote": "Solo coincidirás con otros adultos.",
      "age.locked": "Grupo de edad: {group}",
      "age.confirm": "¿Tu grupo de edad es {group}? No podrás cambiarlo después.",
      "age.pick": "Elige primero tu grupo de edad.",
      "age.save": "Guardar",
      "partners.teenSafe": "Mantén la cámara apagada, no envíes fotos y nunca aceptes quedar con nadie. Si alguien te hace sentir incómodo, sal de la llamada, denúncialo y cuéntaselo a tu madre, padre u otro adulto de confianza.",
      "partners.nameHint": "Solo tu nombre de pila: sin apellido, edad, colegio, lugar ni datos de contacto.",
      "mod.urgent": "Urgente",
      "mod.teens": "Afecta al grupo de 13 a 17",
      'nav.learn': 'Aprender', 'nav.letters': 'Letras', 'nav.practice': 'Practicar', 'nav.profile': 'Perfil',
      'nav.aria': 'Principal', 'stats.aria': 'Tus estadísticas',
      'top.streakTitle': 'Días seguidos en los que alcanzaste tu meta diaria', 'top.streak': 'días de racha',
      'top.xpTitle': 'Puntos de experiencia totales', 'top.todayTitle': 'Progreso de hoy hacia tu meta diaria', 'top.today': '{a}/{b} XP hoy',
      'plan.units': '{n} unidades en tu camino', 'plan.optional': '{n} marcadas como opcionales', 'plan.extra': '{n} extra para «{goal}»',
      'plan.preview': 'Tu plan: {bits}. Cada lección dura unos {min} minutos; meta diaria {xp} XP.',
      'plan.goalQ': '¿Qué quieres lograr con el hebreo?', 'plan.timeQ': '¿Cuánto tiempo puedes dedicarle cada día?',
      'plan.paceTitle': '{name} · {min} min al día',
      'plan.hint.quick': 'Lecciones cortas y centradas', 'plan.hint.standard': 'Lecciones de duración normal', 'plan.hint.deep': 'Lecciones más largas con práctica extra',
      'plan.paceXp': 'meta diaria de {xp} XP',
      'plan.aria': 'Tu meta y tu tiempo', 'plan.keep': 'Cambiar tu plan conserva todo lo que ya completaste. Las unidades se reordenan y aparecen otras extra para tu meta.',
      'plan.save': 'Guardar plan', 'plan.updated': 'Plan actualizado.',
      'common.cancel': 'Cancelar', 'common.close': 'Cerrar', 'common.ok': 'Aceptar', 'common.continue': 'Continuar',
      'welcome.lang': 'Idioma del curso', 'welcome.title': 'Aprende hebreo',
      'welcome.text': 'Lecciones pensadas para lo que quieres hacer con el hebreo — desde el alfabeto hasta el nivel avanzado — con puntos vocálicos, transliteración y audio. Gratis, privado y funciona sin conexión.',
      'welcome.s0': 'Soy totalmente principiante', 'welcome.s0d': 'Empieza por el alfabeto y lee tus primeras palabras.',
      'welcome.s1': 'Sé leer las letras', 'welcome.s1d': 'Sáltate el Alef-Bet; empieza con saludos y lo básico (A1).',
      'welcome.s2': 'Sé algo de hebreo cotidiano', 'welcome.s2d': 'Empieza en A2: compras, rutinas, el pasado y el futuro.',
      'welcome.s3': 'Puedo mantener una conversación sencilla', 'welcome.s3d': 'Empieza en B1: trabajo, viajes, opiniones (sin puntos vocálicos).',
      'welcome.startQ': '¿Desde dónde empiezas?', 'welcome.nameQ': '¿Cómo te llamamos? (opcional)',
      'welcome.go': 'Crear mi plan', 'welcome.fine': 'Puedes cambiar tu meta y tu tiempo cuando quieras. El progreso se guarda solo en este navegador.',
      'learn.checkpoint': 'Repaso final', 'learn.lesson': 'Lección {n}', 'learn.upNext': 'A continuación', 'learn.upNextName': '{name}, a continuación',
      'learn.about': 'unos {n} min', 'learn.doneTitle': '¡Terminaste todo el curso! 🎉', 'learn.doneText': 'Mantenlo fresco con Practicar o repite cualquier lección de abajo.',
      'learn.chipTitle': 'Cambia tu meta y tu tiempo diario', 'learn.minDay': '{n} min al día', 'learn.change': 'Cambiar',
      'learn.nudgeTitle': 'Haz tuyo este curso',
      'learn.nudgeText': 'Cuéntanos qué quieres lograr con el hebreo y cuánto tiempo puedes estudiar cada día. Reordenaremos las unidades, añadiremos algunas para tu meta y ajustaremos la duración de las lecciones.',
      'learn.chooseGoal': 'Elegir mi meta',
      'learn.voiceBroken': 'ℹ️ La voz hebrea de este dispositivo no suena, así que los ejercicios de escucha están desactivados. Todo lo demás funciona. (Chrome, Edge y Safari tienen una en la mayoría de teléfonos y ordenadores.)',
      'learn.noVoice': 'ℹ️ No se encontró ninguna voz hebrea en este dispositivo, así que los ejercicios de escucha están desactivados. Todo lo demás funciona. (Chrome, Edge y Safari tienen una en la mayoría de teléfonos y ordenadores.)',
      'learn.units': '{a}/{b} unidades', 'learn.locked': 'bloqueada', 'learn.stars': '{n} estrellas', 'learn.skipped': 'omitida',
      'tag.goal': '🎯 Hecha para tu meta', 'tag.core': '★ Clave para tu meta', 'tag.opt': 'Opcional: no te bloquea',
      'letters.letters': 'Letras', 'letters.vowels': 'Signos vocálicos', 'letters.how': 'Cómo se escribe el hebreo',
      'letters.t1b': 'De derecha a izquierda.', 'letters.t1': 'Las líneas empiezan a la derecha y avanzan hacia la izquierda. Los libros se abren por lo que en español sería la última página.',
      'letters.t2b': 'Sin mayúsculas.', 'letters.t2': 'Cada letra tiene una sola forma, salvo cinco que cambian al final de palabra (ך ם ן ף ץ).',
      'letters.t3b': 'Las vocales son diminutas.', 'letters.t3': 'Puntos y rayitas bajo las letras. El hebreo cotidiano omite casi todos, así que aprendes a leer sin ellos (desactívalos en Perfil).',
      'letters.t4b': 'Algunas letras suenan igual.', 'letters.t4': 'ט y ת suenan «t»; כּ y ק suenan «k»; ס y שׂ suenan «s»; y א y ע son mudas para la mayoría de los hablantes.',
      'practice.title': 'Practicar', 'practice.text': 'Una mezcla de preguntas de todo lo que has aprendido. Las palabras que fallaste salen más a menudo.',
      'practice.start': 'Empezar a practicar', 'practice.locked': 'Termina tu primera lección para desbloquear la práctica.', 'practice.tricky': 'Te cuestan',
      'profile.progressOf': 'Progreso de {name}', 'profile.progress': 'Tu progreso',
      'profile.level': 'nivel actual', 'profile.xp': 'XP total', 'profile.streak': 'días de racha', 'profile.lessons': 'lecciones y repasos', 'profile.words': 'palabras y letras vistas',
      'profile.plan': 'Tu plan', 'profile.minutes': '{n} minutos al día', 'profile.planNote': 'Cada lección dura unos {min} minutos. Meta diaria: {xp} XP. {mix}',
      'mix.listen': 'Tus ejercicios se centran más en escuchar.', 'mix.read': 'Tus ejercicios se centran más en leer la escritura hebrea.',
      'mix.write': 'Tus ejercicios se centran más en construir y escribir en hebreo.', 'mix.balanced': 'Tienes una mezcla equilibrada de ejercicios.',
      'profile.changePlan': 'Cambiar meta o tiempo', 'profile.settings': 'Ajustes',
      'profile.lang': 'Idioma del curso', 'profile.langHint': 'El idioma de los significados, las notas y la interfaz. Tu progreso no cambia.',
      'profile.nikud': 'Puntos vocálicos (nikud)', 'profile.nikudHint': 'Los puntos y rayitas bajo las letras. Desactívalos para leer el hebreo como en los periódicos.',
      'profile.translit': 'Transliteración', 'profile.translitHint': 'Muestra la pronunciación en letras latinas bajo el hebreo.',
      'profile.speed': 'Velocidad de la voz', 'profile.slow': 'Lenta', 'profile.normal': 'Normal', 'profile.fast': 'Rápida', 'profile.name': 'Tu nombre',
      'profile.data': 'Tus datos', 'profile.dataCloud': 'Tu progreso se guarda en este navegador y se sincroniza con tu cuenta, así te acompaña entre dispositivos.',
      'profile.dataLocal': 'Todo se guarda solo en este navegador. Haz una copia de seguridad para pasar a otro dispositivo.',
      'profile.backup': 'Copia de seguridad', 'profile.reset': 'Empezar de nuevo', 'profile.resetQ': '¿Borrar todo el progreso y empezar de nuevo?', 'profile.resetOk': 'Borrar todo',
      'sound.play': 'Escuchar la pronunciación', 'sound.test': '🔊 Probar el sonido', 'sound.audio': 'Audio: {name}.',
      'sound.none': 'No se encontró ninguna voz hebrea en este dispositivo, así que los ejercicios de escucha están desactivados.',
      'sound.noneHosted': 'No se encontró ninguna voz hebrea en este dispositivo y la voz de Claude no está disponible aquí, así que los ejercicios de escucha están desactivados.',
      'sound.playing': 'Reproduciendo «{text}» con {name}…',
      'sound.ok': '✓ El sonido empezó ({engine}). Si no oíste nada, sube el volumen y comprueba que el teléfono no esté en silencio.',
      'sound.engCloud': 'voz de Claude', 'sound.engDevice': 'voz del dispositivo',
      'sound.fail': '✗ Sin sonido: {err}. {tail}', 'sound.retry': 'Inténtalo otra vez: se usará la otra voz.', 'sound.off': 'Los ejercicios de escucha están desactivados; todo lo demás funciona.',
      'sound.nameDevice': 'la voz de tu dispositivo ({v})', 'sound.nameCloud': 'una voz de Claude', 'sound.nameNone': 'ninguna',
      'sound.toast': '🔇 No se pudo reproducir el sonido: {err}. {tail}', 'sound.tapRetry': 'Toca 🔊 para intentarlo de nuevo.', 'sound.seeTest': 'En Perfil → Probar el sonido verás los detalles.',
      'err.nothing': 'no hay nada que decir', 'err.broken': 'la voz hebrea de tu dispositivo no funciona', 'err.noVoice': 'no hay voz hebrea en este dispositivo',
      'err.tap': 'el navegador necesita primero un toque', 'err.device': 'error de la voz del dispositivo: {e}', 'err.noStart': 'la voz del dispositivo no arrancó',
      'err.unavailable': 'la voz del dispositivo no está disponible', 'err.cloudOff': 'la voz de Claude está desactivada en esta página',
      'err.busy': 'la voz de Claude está ocupada; inténtalo en un momento', 'err.rate': 'demasiadas reproducciones por ahora; inténtalo dentro de poco', 'err.cloud': 'la voz de Claude falló ({e})',
      'backup.title': 'Copia de seguridad', 'backup.help': 'Para guardar: copia este texto en un lugar seguro. Para restaurar: pega encima una copia guardada y pulsa Restaurar.',
      'backup.aria': 'Texto de la copia', 'backup.copy': 'Copiar', 'backup.copied': 'Copiado.', 'backup.copyManual': 'Usa la función copiar de tu teclado para copiar el texto seleccionado.',
      'backup.download': 'Descargar archivo', 'backup.restore': 'Restaurar', 'backup.file': 'Elegir archivo…', 'backup.restored': 'Progreso restaurado.', 'backup.bad': 'Ese texto no es una copia de seguridad.',
      'player.quit': 'Salir de la lección', 'player.quitQ': '¿Salir de esta lección? Perderás el progreso que llevas en ella.', 'player.quitOk': 'Salir',
      'player.focus': 'Te quedan {n} de 5 de concentración', 'player.gotIt': 'Entendido', 'player.check': 'Comprobar',
      'player.typo': 'Correcto, pero cuida la ortografía', 'player.praise': '¡Correcto!|¡Muy bien!|¡Bien hecho!|¡Sí!', 'player.itIs': 'Es {tr}.',
      'player.srRight': 'Correcto', 'player.wrong': 'No del todo.', 'player.answer': 'Respuesta:', 'player.srWrong': 'No del todo. La respuesta es {tr}',
      'player.results': 'Ver resultados',
      'ask.show.words': '¿Qué significa esto?', 'ask.show.letters': '¿Cómo se llama esta letra?', 'ask.show.syllables': '¿Qué sonido tiene esto?',
      'ask.pick.words': '¿Cuál significa', 'ask.pick.letters': '¿Qué letra se llama', 'ask.pick.syllables': '¿Cuál suena como',
      'card.words': 'Palabra nueva', 'card.letters': 'Letra nueva', 'card.syllables': 'Signo vocálico nuevo',
      'listen.q': 'Toca lo que oyes', 'listen.play': 'Reproducir el audio', 'listen.slower': '🐢 Más despacio', 'listen.cant': '¿No puedes escuchar ahora? Muéstrame la palabra',
      'build.q': 'Construye esto en hebreo', 'build.aria': 'Tu frase', 'build.tip': 'Consejo: el hebreo se lee de derecha a izquierda; tu primera palabra va a la derecha.',
      'type.aria': 'Tu respuesta', 'type.phWords': 'Letras hebreas o transliteración', 'type.phLatin': 'Escríbelo en letras latinas',
      'type.space': 'espacio', 'type.backspace': 'Borrar', 'type.kb': '⌨️ Teclado hebreo', 'type.q': 'Escribe esto en hebreo',
      'type.hint': 'Escribe en letras hebreas (sin puntos vocálicos) o la pronunciación en letras latinas, como «toda».',
      'match.q': 'Une las parejas',
      'result.out': 'Sin concentración', 'result.outText': 'Demasiados fallos esta vez, ¡es normal! Inténtalo otra vez; las palabras se quedarán.',
      'result.stars': '{n} de 3 estrellas', 'result.practice': 'Práctica completada', 'result.cp': '¡Repaso superado!', 'result.lesson': '¡Lección completada!',
      'result.goal': '🔥 ¡Meta diaria alcanzada! Racha: {n}', 'result.acc': 'aciertos', 'result.mistakes': 'errores', 'result.time': 'tiempo', 'result.min': '{n} min',
      'result.learned': 'En esta lección', 'result.missed': 'Para repasar', 'result.again': 'Intentar de nuevo', 'result.next': 'Siguiente: {x}', 'result.back': 'Volver al camino'
    },
    levels: ['Las letras', 'Principiante', 'Elemental', 'Intermedio', 'Intermedio alto', 'Avanzado', 'Maestría'],
    goals: {
      travel: ['Viajar por Israel', 'Moverte, pedir comida, resolver problemas'],
      work: ['Trabajo y carrera', 'Reuniones, correos, entrevistas, hebreo de oficina'],
      family: ['Familia y amigos', 'Hablar con tus parientes y con la gente que quieres'],
      faith: ['Oración, Biblia y textos', 'Leer fuentes hebreas y entender cómo se forman las palabras'],
      move: ['Vivir en Israel', 'Vida diaria, trámites y ulpán'],
      culture: ['Cine, música y noticias', 'Entender los medios y la cultura israelí'],
      general: ['Solo por curiosidad', 'El curso completo, en orden']
    },
    paces: { p5: 'Rápido', p10: 'Constante', p20: 'Centrado', p30: 'Intensivo' },
    units: {
      l1: ['Letras I', 'De alef a yod: las diez primeras letras', [
        'muda: solo lleva una vocal|Como la pequeña pausa en «¡uh-oh!». Ejemplo: {1} (aba, papá).',
        'b como en «bota» (con punto: {1}) · v como en inglés «van» (sin punto)|Ejemplo: {1} (bayit, casa).',
        'g como en «gato»|Ejemplo: {1} (gadol, grande).',
        'd como en «dedo»|Ejemplo: {1} (delet, puerta).',
        'h aspirada, como en inglés «hat»|Al final de palabra suele ser muda. Ejemplo: {1} (har, montaña).',
        'v como en inglés «van»|También escribe las vocales «o» y «u». Ejemplo: {1} (vered, rosa).',
        'z sonora, como en inglés «zoo»|Ejemplo: {1} (zahav, oro).',
        'kh, como la «j» de «jota»|Un sonido áspero de la garganta. Ejemplo: {1} (khalav, leche).',
        't como en «toro»|Suena igual que tav ({1}). Ejemplo: {2} (tov, bueno).',
        'y como en «yo»|También escribe la vocal «i». Ejemplo: {1} (yad, mano).'
      ]],
      l2: ['Letras II', 'De kaf a resh: diez letras más', [
        'k como en «casa» (con punto: {1}) · kh, como la «j» (sin punto)|Ejemplo: {1} (kelev, perro).',
        'l como en «luna»|Ejemplo: {1} (lekhem, pan).',
        'm como en «mesa»|Ejemplo: {1} (mayim, agua).',
        'n como en «nube»|Ejemplo: {1} (ner, vela).',
        's como en «sol»|Suena igual que sin ({1}). Ejemplo: {2} (sefer, libro).',
        'muda en el habla corriente (un golpe de garganta en el hebreo antiguo)|Ejemplo: {1} (ayin, ojo).',
        'p como en «pan» (con punto: {1}) · f como en «foca» (sin punto)|Ejemplo: {1} (pil, elefante).',
        'ts como en «tsunami»|Ejemplo: {1} (tsipor, pájaro).',
        'k como en «casa»|Suena igual que kaf ({1}). Ejemplo: {2} (kafe, café).',
        'r suave y gutural, como la «r» francesa|Ejemplo: {1} (rakevet, tren).'
      ]],
      l3: ['Letras III', 'Shin, sin, tav y las cinco formas finales', [
        'sh, como el «¡sh!» para pedir silencio|El punto está a la derecha. Ejemplo: {1} (shalom, hola).',
        's como en «sol»|El punto está a la izquierda. Ejemplo: {1} (sameakh, feliz).',
        't como en «toro»|Ejemplo: {1} (toda, gracias).',
        'kh, solo al final de palabra|Cinco letras cambian de forma al final de palabra. Ejemplo: {1} (melekh, rey).',
        'm, solo al final de palabra|Una caja cerrada. Ejemplo: {1} (mayim, agua).',
        'n, solo al final de palabra|Baja por debajo de la línea. Ejemplo: {1} (gan, jardín).',
        'f, solo al final de palabra|Ejemplo: {1} (kaf, cuchara).',
        'ts, solo al final de palabra|Ejemplo: {1} (ets, árbol).'
      ]],
      l4: ['Signos vocálicos', 'Lee los puntos y rayitas bajo las letras', [
        'patakh: «a» como en «casa»|Una rayita bajo la letra. En {1} el punto (dagesh) solo la convierte en una b dura.',
        'tsere: «e» como en «mesa»|Dos puntos uno al lado del otro bajo la letra.',
        'khirik: «i» como en «sí»|Un punto bajo la letra.',
        'kholam: «o» como en «sol»|Un punto encima de la letra.',
        'shuruk: «u» como en «luna»|Un punto dentro de una vav.',
        'kamats: «a» como en «casa»|El signo en forma de T. Suena igual que el patakh.',
        'segol: «e» como en «mesa»|Tres puntos en triángulo.',
        'khirik + yod: «i» como en «sí»|Una yod después del punto alarga la «i».',
        'kholam male: «o» como en «sol»|Una vav con un punto encima es otra forma de escribir la «o».',
        'kubuts: «u» como en «luna»|Tres puntos en diagonal bajo la letra.'
      ]],
      a1: ['Primeras palabras', 'Saludos y buenos modales', [
        'Hola; adiós; paz|Se usa tanto para «hola» como para «adiós».',
        'Buenos días', 'Buenas tardes', 'Gracias|Añade {1} (raba) para decir «muchas gracias».',
        'Por favor; de nada', 'Sí', 'No', 'Perdón; disculpe',
        '¿Qué tal? ¿Cómo estás?|Literalmente «¿qué se oye?». Una respuesta habitual es {1} (beseder, bien).',
        'Hasta luego; adiós|Literalmente «hasta vernos».'
      ]],
      a2: ['Tú y yo', 'Preséntate y conoce a alguien', [
        'yo', 'tú (a un hombre)|El hebreo tiene palabras distintas para «tú» según hables a un hombre o a una mujer.',
        'tú (a una mujer)', 'él', 'ella', 'nosotros',
        '¿Cómo te llamas? (a un hombre)|A una mujer: {1}? (ma shmekh?)',
        'Me llamo Dana.|Literalmente «me llaman Dana».',
        'Mucho gusto.', 'Soy de Israel.|{1} (mi-) significa «de».'
      ]],
      a3: ['Comida y bebida', 'Pide algo y di que está rico', [
        'agua|En hebreo siempre es plural.', 'pan', 'café', 'manzana', 'leche',
        'Quiero agua. (habla un hombre)|Una mujer dice {1} (rotsa). Los verbos concuerdan con el género de quien habla.',
        'Bebo café. (habla un hombre)|Una mujer dice {1} (shota).',
        'rico; sabroso', 'La carta, por favor.', 'La cuenta, por favor.'
      ]],
      a4: ['Familia y hogar', 'Personas, lugares y mascotas', [
        'mamá', 'papá', 'niño; chico|Una niña es {1} (yalda).', 'casa; hogar', 'hermano', 'hermana', 'perro', 'gato',
        'Tengo un perro.|El hebreo no tiene el verbo «tener»: dice «hay para mí un perro».',
        'Mi familia es grande.'
      ]],
      a5: ['Moverse', 'Pide indicaciones y ayuda', [
        '¿Dónde está la estación?', 'a la derecha', 'a la izquierda', 'todo recto', 'autobús', 'tren',
        'aeropuerto|Literalmente «campo de vuelo».', 'hotel',
        'Necesito ayuda. (habla un hombre)|Una mujer dice {1} (tsrikha).',
        'No entiendo. (habla un hombre)|Una mujer dice {1} (mevina).'
      ]],
      a6: ['Números y tiempo', 'Cuenta hasta cinco y habla de los días', [
        'uno|Estas son las formas para contar. Delante de un sustantivo masculino: {1}, {2}, {3}…',
        'dos', 'tres', 'cuatro', 'cinco', 'hoy', 'mañana', 'ayer', 'ahora', 'Nos vemos mañana.'
      ]],
      b1: ['Compras y dinero', 'Precios, tallas y pagar', [
        '¿Cuánto cuesta?', 'caro', 'barato', 'shéquel|La moneda de Israel. Plural: {1} (shkalim).',
        'Quiero comprar una camisa. (habla un hombre)', 'talla',
        '¿Puedo pagar con tarjeta?|{1} (efshar) = «¿es posible?». Muy útil.',
        'caja (para pagar)', 'oferta; rebajas', 'Gracias, solo estoy mirando. (habla un hombre)'
      ]],
      b2: ['Rutina diaria', 'Mañanas, noches y todo lo de en medio', [
        'Me despierto a las siete. (habla un hombre)', 'desayuno', 'Voy al trabajo. (habla un hombre)', 'almuerzo', 'cena',
        'Vuelvo a casa. (habla un hombre)', 'Veo la tele. (habla un hombre)', 'Me voy a dormir. (habla un hombre)', 'todos los días',
        'Me ducho por la mañana. (habla un hombre)'
      ]],
      b3: ['El tiempo y las estaciones', 'Habla del clima y del año', [
        'el tiempo (clima)', 'caluroso; calor', 'frío', 'lluvia', 'sol', 'verano', 'invierno|En Israel el invierno es la estación de lluvias.',
        'primavera', 'otoño', 'Hoy hace mucho calor.'
      ]],
      b4: ['Cuerpo y salud', 'Sentirse mal y pedir ayuda', [
        'cabeza', 'mano; brazo', 'ojo', 'barriga; estómago', 'médico|Una médica: {1} (rofa).',
        'hospital|Literalmente «casa de los enfermos».', 'Me duele la cabeza.|Literalmente «la cabeza me duele».',
        'No me encuentro bien. (habla un hombre)', 'medicamento', 'Hay que ir al médico.'
      ]],
      b5: ['Ayer y mañana', 'Habla del pasado y haz planes', [
        'Ayer fui al mercado.', 'Ayer comí pizza.', 'Mañana iré al mar.', 'la semana que viene', 'la semana pasada',
        'Estudiaré hebreo.', 'Estudié hebreo.|Pasado: la terminación {1} (-ti) significa «yo».',
        'domingo|Literalmente «primer día». La semana va de domingo a sábado.',
        '¿Qué hiciste ayer? (a un hombre)', '¿Qué harás mañana? (a un hombre)'
      ]],
      c1: ['Trabajo y estudios', 'Empleos, oficinas y clases', [
        'trabajo; empleo', 'oficina', 'profesor; profesora', 'estudiante (hombre)|Una mujer: {1} (studentit).',
        'Estudio en la universidad. (habla un hombre)', 'Tengo una reunión a las diez.',
        'Trabajo en una empresa de alta tecnología. (habla un hombre)', '¿A qué te dedicas? (a un hombre)', 'sueldo', 'currículum'
      ]],
      c2: ['Viajes', 'Hoteles, billetes y excursiones', [
        'pasaporte', 'billete de avión', 'maleta', 'Reservé una habitación en un hotel.', '¿A qué hora es el vuelo?',
        'estación central de autobuses', 'vacaciones', 'Viajamos a Eilat.', '¿Dónde se puede alquilar un coche?', 'El vuelo se retrasó.'
      ]],
      c3: ['Sentimientos y opiniones', 'Di lo que sientes y piensas', [
        'Estoy contento. (habla un hombre)|Una mujer dice {1} (smekha).', 'Estoy triste. (habla un hombre)',
        'Estoy emocionado. (habla un hombre)', 'en mi opinión', 'Creo que es una buena idea. (habla un hombre)',
        'Estoy de acuerdo. (habla un hombre)', 'No estoy de acuerdo. (habla un hombre)', 'Es interesante.',
        'Estoy harto.|Literalmente «se me ha hecho aburrido».', 'Me importa.'
      ]],
      c4: ['Tecnología y medios', 'Teléfonos, mensajes y noticias', [
        'teléfono', 'mensaje', 'internet', 'contraseña', '¿Me puedes enviar un mensaje?', 'La aplicación no funciona.',
        'noticias', 'artículo; reportaje', 'Lo encontré en internet.', 'Descarga la aplicación. (a un hombre)'
      ]],
      c5: ['Planes e invitaciones', 'Invitar, aceptar, rechazar y cambiar la cita', [
        '¿Te apetece venir a cenar? (a un hombre)', 'con gusto; encantado|Informal y muy común.', 'Lo siento, no podré.',
        '¿Podemos aplazarlo?', '¿Cuándo te viene bien? (a un hombre)', 'Nos vemos esta noche.', 'Llego tarde. (habla un hombre)',
        'Vamos al cine. (a un hombre)', 'el punto de encuentro', '¿Quedamos a las siete?'
      ]],
      c6: ['Tiempo libre', 'Aficiones, deporte y música', [
        'afición', 'deporte', 'música', 'película', 'libro', 'Me encanta correr. (habla un hombre)', 'Juego al fútbol. (habla un hombre)',
        'la playa', 'concierto', '¿Qué haces en tu tiempo libre? (a un hombre)'
      ]],
      d1: ['Sociedad y actualidad', 'Debate sobre la actualidad', [
        'sociedad; empresa', 'gobierno', 'elecciones', 'economía', 'protesta', 'coste de la vida', 'El público exige un cambio.',
        'El debate en la Knéset se acaloró.', 'derechos humanos', 'según la encuesta'
      ]],
      d2: ['Argumentar', 'Argumenta, compara y concluye', [
        'por un lado… por otro lado…', 'En mi opinión aquí hay un error.', 'además', 'en cambio', 'aunque él tiene razón',
        'la razón principal', 'como resultado', 'Me opongo a la propuesta. (habla un hombre)', 'Eso hay que demostrarlo.', 'en conclusión'
      ]],
      d3: ['En el trabajo', 'Conversaciones profesionales', [
        'reunión', 'gerente; jefe', 'cliente', 'informe', 'presupuesto', 'fecha límite', 'Te enviaré el documento antes de que acabe el día.',
        'Estaremos encantados de colaborar.', '¿Podemos programar una videollamada?', 'El proyecto avanza según lo previsto.'
      ]],
      d4: ['Cultura y fiestas', 'Celebraciones, costumbres y gastronomía', [
        'sábado (Shabat)', 'el Año Nuevo judío', 'Día del Perdón (Yom Kipur)', 'Pésaj (Pascua judía)', 'Janucá',
        'buñuelo relleno de mermelada|El dulce tradicional de Janucá.', '¡Felices fiestas!', 'cena de Shabat', 'Día de la Independencia', 'Se encienden velas.'
      ]],
      e1: ['Matices', 'Suaviza, matiza y sé preciso', [
        'quizás', 'al parecer; probablemente', 'sin duda; definitivamente', 'no necesariamente', 'relativamente', 'hasta cierto punto',
        'No cabe duda de que la situación es compleja.', 'Lo que importa es el principio.', 'si se puede decir así', 'apenas'
      ]],
      e2: ['Escritura formal', 'Cartas, correos y lenguaje oficial', [
        'A la atención de (encabezado de una carta formal)|Literalmente «en honor de».', 'Asunto:; el tema en cuestión', 'Atentamente',
        'Me dirijo a ustedes en relación con el puesto.', 'Se adjunta un documento.', 'Les agradecería su respuesta.',
        'de conformidad con el acuerdo', 'Pedimos disculpas por las molestias.', 'validez', 'Se ruega mantener la confidencialidad.'
      ]],
      e3: ['¿Y si…?', 'Condiciones, deseos y lamentos', [
        'Si yo fuera rico… (habla un hombre)', 'Si llueve, nos quedaremos en casa.', 'Ojalá tuviera más tiempo.',
        'Qué pena que no vinieras. (a un hombre)', 'Si lo hubiera sabido, habría venido. (habla un hombre)', 'con la condición de que llegues a tiempo',
        'de no ser por', 'incluso si', 'en ese caso', '¿Qué habría pasado si yo no hubiera estado allí?'
      ]],
      f1: ['Modismos y jerga', 'Cómo hablan de verdad los israelíes', [
        'guay; vale; bien|Viene del árabe. Lo oirás constantemente.', '¡vamos!; ¡venga!|Viene del árabe.', 'ni hablar; de ninguna manera',
        'fatal; horrible|Literalmente «sobre la cara».', 'increíble; de lo mejor|Literalmente «una pérdida de tiempo», ¡pero se dice como elogio!',
        'romperse la cabeza', 'caer en la cuenta|Por las antiguas fichas de teléfono público ({1}).',
        'no tengo ganas|Literalmente «no tengo fuerzas».', 'precisamente; a propósito; en realidad', 'en resumen; sin rodeos'
      ]],
      f2: ['Bíblico y literario', 'Frases que resuenan en todo el idioma', [
        'en el principio|La primera palabra de la Biblia.', 'ama a tu prójimo como a ti mismo|Levítico 19:18.',
        'si yo no soy para mí, ¿quién será para mí?|Hillel, Pirkei Avot.', 'no solo de pan vive el hombre|Deuteronomio 8:3.',
        'ojo por ojo', 'el mundo entero es un puente muy estrecho|Atribuido al rabí Najman de Breslov.',
        'Escucha, Israel|El comienzo de la oración central del judaísmo.', 'qué bueno y qué agradable|Salmo 133.',
        'buenos modales; decencia|Literalmente «el camino de la tierra».', 'reparar el mundo'
      ]],
      f3: ['Ideas y retórica', 'Investigación, pruebas y descubrimientos', [
        'hipótesis', 'pruebas; evidencias', 'investigación', 'descubrimiento', 'La conclusión se desprende de los datos.',
        'Hay que examinar la suposición.', 'Eso no es evidente.', 'La pregunta no es solo qué, sino también por qué.',
        'la brecha entre la teoría y la práctica', 'El hombre es un ser social.'
      ]],
      tr1: ['Por la ciudad', 'Taxis, autobuses, mapas y no perderse', [
        'taxi', 'parada de autobús|Dos sustantivos juntos: el primero cambia un poco ({1} → {2}).', 'mapa',
        'Estoy perdido. (habla un hombre)|Una mujer dice {1} (avuda).', 'Pare aquí, por favor. (a un hombre)|A una mujer: {1} (ta’atsri).',
        '¿Cuánto tiempo se tarda?', '¿Hay un asiento libre?', '¿Puedo hacer una foto?', 'playa', 'mercado'
      ]],
      tr2: ['Cuando algo sale mal', 'Pérdidas, enfermedad, robos o retrasos', [
        'He perdido el pasaporte.', 'Llamen a la policía. (a varias personas)', '¿Dónde está la farmacia?',
        'Necesito un médico urgentemente. (habla un hombre)', 'Me robaron el bolso.', 'Soy alérgico a los frutos secos. (habla un hombre)',
        'La tarjeta no funciona.', '¿Puedo cambiar dinero?', 'El último tren ya salió.', 'La reserva se canceló.'
      ]],
      wk1: ['Presentar tu trabajo', 'Di a qué te dedicas y organiza tu día', [
        'Soy ingeniero. (habla un hombre)|Una mujer dice {1} (mehandeset).', 'Trabajo en una empresa. (habla un hombre)', 'equipo',
        'ordenador', 'correo electrónico', 'reunión', 'horario de trabajo', 'Tengo un día muy ocupado.', 'Te lo envío mañana. (a un hombre)', 'Perdón por el retraso.'
      ]],
      wk2: ['Buscar trabajo', 'Candidaturas, entrevistas y ofertas', [
        'entrevista de trabajo', 'carta de presentación', 'experiencia', 'puesto', 'Busco trabajo. (habla un hombre)',
        '¿Cuáles son tus puntos fuertes? (a un hombre)', '¿Cuándo puedo empezar?', 'sueldo; salario', 'referencias; recomendaciones', 'Gracias por la oportunidad.'
      ]],
      fm1: ['Hablar con la familia', 'Abuelos, primos y palabras cariñosas', [
        'abuelo', 'abuela', 'tío', 'tía', 'primo', '¿Qué tal la familia?',
        'Te quiero. (un hombre a un hombre)|Una mujer dice {1} (ohevet); a una mujer, {2} (otakh).',
        'Te echo de menos. (un hombre a un hombre)', '¡Feliz cumpleaños!', 'Ven a visitarnos. (a un hombre)'
      ]],
      fm2: ['Celebraciones y charla', 'Bodas, cenas del viernes y ponerse al día', [
        '¡Enhorabuena!', 'boda', 'Ven a la cena del viernes. (a un hombre)|La cena del viernes por la noche es la gran comida familiar de la semana.',
        '¿Qué hay de nuevo?', '¿Qué tal va todo?', 'Me lo pasé bien contigo. (a un hombre)', 'Saluda a tus padres de mi parte. (a un hombre)',
        'Somos una familia grande.', '¡Qué alegría verte! (a un hombre)', 'Hablamos pronto.'
      ]],
      fa1: ['Shabat y oración', 'El vocabulario de la sinagoga y de la mesa del viernes', [
        'paz del Shabat: el saludo del Shabat', 'bendito', 'amén', 'oración', 'sinagoga|Literalmente «casa de reunión».',
        'rollo de la Torá', 'velas de Shabat', 'vino', 'jalá (pan trenzado)', 'kidush; la bendición sobre el vino'
      ]],
      fa2: ['Raíces y texto', 'Cómo se forman las palabras hebreas: la clave para leer las fuentes', [
        'Torá; enseñanza', 'Profetas', 'Salmos', 'porción semanal de la Torá', 'versículo',
        'raíz|Casi todas las palabras hebreas nacen de una raíz de tres letras. {1} (k-t-v) da {2}, {3}, {4}, {5}: todo sobre escribir.',
        'patrón verbal|Siete patrones ({1}) dan forma al significado de una raíz: activo, pasivo, intensivo, causativo…',
        'hebreo bíblico', 'comentario; explicación', 'estudio'
      ]],
      mv1: ['Gestiones diarias', 'Banco, correos, alquiler y la mutua de salud', [
        'documento de identidad', 'banco', 'correos; correo', 'piso; apartamento', 'vecino (hombre)', 'alquiler',
        'mutua de salud|Los israelíes se afilian a una kupat kholim para su atención médica.', 'cola; cita',
        'Tengo que rellenar un formulario. (habla un hombre)', 'factura de la luz'
      ]],
      mv2: ['Burocracia y ulpán', 'Oficinas, permisos y el curso intensivo de hebreo', [
        'curso intensivo de hebreo', 'nuevo inmigrante (hombre)', 'Ministerio del Interior', 'visado', 'impuesto municipal sobre la vivienda',
        'contrato de alquiler', 'Seguridad Social (Bituaj Leumí)', '¿Puedo pedir cita?', '¿Qué hay que traer?', 'El documento todavía no ha llegado.'
      ]],
      cu1: ['Cine y música', 'Habla de lo que ves y escuchas', [
        'película', 'canción', 'cantante (hombre)', 'cine', 'teatro', 'serie', 'subtítulos', 'Me encanta ver películas. (habla un hombre)',
        'concierto; actuación', '¿Qué vale la pena ver?'
      ]],
      cu2: ['Dentro de la cultura israelí', 'Comida, actitud y lo que todo el mundo menciona', [
        'ejército|La mayoría de los israelíes hacen el servicio militar; marca cómo se habla de estudios, trabajo y amigos.', 'kibutz', 'mercado', 'hummus', 'ensalada israelí',
        'hablar sin rodeos|Tomado del árabe: decir exactamente lo que piensas.', 'jutspá; descaro', 'Todo saldrá bien.|Algo muy parecido a un lema nacional.',
        'No pasa nada.', 'cultura'
      ]]
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
