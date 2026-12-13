/* Português (Brasil). {1}, {2}… stand for the Hebrew quoted in the English text (see src/i18n.js). */
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('../i18n.js') : root.HEB_I18N;
  I.add('pt', {
    name: 'Português',
    ui: {
      "nav.partners": "Parceiros",
      "partners.title": "Parceiros de conversa",
      "partners.intro": "Pratique a conversação em hebraico com outros alunos que estão com o app aberto agora. Você vê alunos do seu nível ({level}) ou acima.",
      "partners.safe1": "Use só o seu primeiro nome e nunca compartilhe endereço, telefone ou outros dados pessoais.",
      "partners.safe2": "As chamadas abrem no Jitsi Meet, um serviço gratuito de videochamadas, numa nova aba. Saia quando quiser.",
      "partners.safe3": "Bloquear esconde a pessoa e ignora os convites dela daí em diante.",
      "partners.unavailable": "Os parceiros de conversa funcionam na versão do app hospedada no claude.ai, depois de compartilhada com outros alunos.",
      "partners.connecting": "Conectando a outros alunos… Se nada aparecer, os recursos ao vivo não estão disponíveis nesta página.",
      "partners.name": "Nome que os outros veem",
      "partners.available": "Estou livre para conversar",
      "partners.availableHint": "Enquanto isto estiver ligado e a página aberta, outros alunos veem seu nome, seu nível e o idioma do seu curso.",
      "partners.offHint": "Ative “Estou livre para conversar” para ver quem está online e receber convites.",
      "partners.online": "Alunos online do seu nível ou acima",
      "partners.nobody": "Ninguém do seu nível ou acima está livre agora. Deixe esta página aberta — os convites aparecem aqui.",
      "partners.invite": "📞 Convidar para uma chamada",
      "partners.waiting": "Aguardando… (cancelar)",
      "partners.noAnswer": "Sem resposta — o convite foi cancelado.",
      "partners.incoming": "{name} ({level}) convida você para praticar a conversação",
      "partners.accept": "Aceitar",
      "partners.decline": "Recusar",
      "partners.block": "Bloquear",
      "partners.ready": "Sua chamada com {name} está pronta",
      "partners.readyText": "Vocês dois recebem o mesmo link. Ele abre o Jitsi Meet numa nova aba — permita o microfone lá. Tentem falar só em hebraico!",
      "partners.join": "Entrar na chamada",
      "partners.done": "Pronto",
      "partners.unblock": "Desbloquear todos ({n})",
      "partners.unblocked": "Desbloqueados.",
      "partners.anon": "Aluno",
      "profile.machine": "Este idioma foi traduzido automaticamente pelo Google Tradutor e pode conter erros.",
      "partners.report": "Denunciar",
      "partners.banned": "Você foi removido dos parceiros de conversa por violar as regras da comunidade.",
      "rules.title": "Regras da comunidade",
      "rules.1": "Respeite todos — nada de discriminação ou ódio por raça, etnia, nacionalidade, religião, sexo, identidade de gênero, orientação sexual, deficiência, idade ou sotaque.",
      "rules.2": "Nada sexual, nunca. Conversa sexual com ou sobre um jovem é proibida e pode ser denunciada à polícia.",
      "rules.3": "Só para praticar — nada de vendas, propaganda ou spam.",
      "rules.4": "Nunca peça a ninguém dados pessoais, dinheiro ou contato fora deste app.",
      "rules.5": "Não grave uma chamada sem a permissão da outra pessoa.",
      "rules.enforce": "Denuncie quem violar estas regras. Quem as violar pode ser removido dos parceiros de conversa.",
      "rules.needAgree": "Aceite as regras da comunidade acima para conversar com outros alunos.",
      "report.title": "Denunciar {name}",
      "report.why": "O que aconteceu?",
      "report.r_harass": "Assédio, intimidação ou insultos",
      "report.r_sexual": "Comportamento sexual, violento ou inadequado",
      "report.r_spam": "Vendas, propaganda ou spam",
      "report.r_personal": "Pediu dados pessoais, dinheiro ou contato fora do app",
      "report.r_other": "Outra coisa que viola as regras da comunidade",
      "report.details": "Detalhes (opcional)",
      "report.detailsHint": "O que foi dito ou feito, e quando. Não inclua seus próprios dados pessoais.",
      "report.privacy": "Sua denúncia vai para quem administra este app, junto com a sua conta. {name} não é avisado. A pessoa também será bloqueada para você.",
      "report.send": "Enviar denúncia",
      "report.pick": "Escolha primeiro o que aconteceu.",
      "report.sent": "Denúncia enviada. {name} foi bloqueado.",
      "report.failed": "Não foi possível enviar a denúncia (talvez você não tenha permissão para enviar aqui). {name} foi bloqueado para você.",
      "mod.title": "Denúncias para analisar",
      "mod.hint": "Só você e os editores do app veem isto. Um banimento remove essa conta dos parceiros de conversa em todas as cópias do app.",
      "mod.none": "Nenhuma denúncia em aberto.",
      "mod.item": "{name} ({level}) — {reason}",
      "mod.by": "Denunciado pela conta {id}… · {when}",
      "mod.ban": "Banir dos parceiros",
      "mod.banAsk": "Banir {name} dos parceiros de conversa?",
      "mod.unban": "Remover banimento",
      "mod.done": "Marcar como analisada",
      "mod.reviewed": "Analisada",
      "mod.banned": "Banido",
      "mod.noId": "Sem id de conta: não é possível banir este aluno.",
      "mod.history": "Denúncias analisadas ({n})",
      "mod.failed": "Não foi salvo. Tente de novo.",
      "terms.read": "Ler os Termos de uso",
      "terms.welcome": "Ao usar o Ivrit, você aceita os Termos de uso.",
      "terms.englishOnly": "Os Termos de uso estão em inglês, e é o texto em inglês que vale.",
      "rules.agreeTerms": "Aceito os Termos de uso e as regras da comunidade",
      "rules.changed": "Os Termos de uso mudaram. Leia e aceite de novo.",
      "rules.6": "Seja gentil e paciente com cada aluno — nada de assédio, intimidação ou insultos.",
      "report.r_child": "Proteção infantil: conversa sexual com ou sobre um jovem, ou um adulto fingindo ser adolescente",
      "report.r_discrim": "Discriminação ou ódio (raça, religião, nacionalidade, gênero, sexualidade, deficiência, sotaque…)",
      "age.q": "Quantos anos você tem?",
      "age.why": "Para proteger os mais jovens, alunos de 13 a 17 anos só encontram outros de 13 a 17, e adultos só encontram adultos. Você escolhe isso uma única vez.",
      "age.u13": "Menos de 13",
      "age.teen": "13–17",
      "age.adult": "18 ou mais",
      "age.u13Note": "Os parceiros de conversa são para alunos a partir de 13 anos. Você ainda pode usar todas as lições.",
      "age.teenNote": "Você só vai encontrar alunos de 13 a 17 anos. Peça permissão a um responsável antes de usar os parceiros de conversa.",
      "age.adultNote": "Você só vai encontrar outros adultos.",
      "age.locked": "Faixa etária: {group}",
      "age.confirm": "Sua faixa etária é {group}? Não será possível mudar depois.",
      "age.pick": "Escolha primeiro sua faixa etária.",
      "age.save": "Salvar",
      "partners.teenSafe": "Deixe a câmera desligada, nunca envie fotos e nunca aceite encontrar ninguém. Se alguém deixar você desconfortável, saia da chamada, denuncie e conte a um responsável ou outro adulto de confiança.",
      "partners.nameHint": "Só o primeiro nome — sem sobrenome, idade, escola, lugar ou contato.",
      "mod.urgent": "Urgente",
      "mod.teens": "Envolve o grupo de 13 a 17",
      'nav.learn': 'Aprender', 'nav.letters': 'Letras', 'nav.practice': 'Praticar', 'nav.profile': 'Perfil',
      'nav.aria': 'Principal', 'stats.aria': 'Suas estatísticas',
      'top.streakTitle': 'Dias seguidos em que você atingiu a meta diária', 'top.streak': 'dias seguidos',
      'top.xpTitle': 'Total de pontos de experiência', 'top.todayTitle': 'Progresso de hoje rumo à meta diária', 'top.today': '{a}/{b} XP hoje',
      'plan.units': '{n} unidades no seu caminho', 'plan.optional': '{n} marcadas como opcionais', 'plan.extra': '{n} extras para “{goal}”',
      'plan.preview': 'Seu plano: {bits}. Cada lição leva cerca de {min} minutos; meta diária de {xp} XP.',
      'plan.goalQ': 'O que você quer conquistar com o hebraico?', 'plan.timeQ': 'Quanto tempo você pode dedicar por dia?',
      'plan.paceTitle': '{name} · {min} min por dia',
      'plan.hint.quick': 'Lições curtas e focadas', 'plan.hint.standard': 'Lições de duração padrão', 'plan.hint.deep': 'Lições mais longas com prática extra',
      'plan.paceXp': 'meta diária de {xp} XP',
      'plan.aria': 'Sua meta e seu tempo', 'plan.keep': 'Mudar o plano mantém tudo o que você já concluiu. As unidades são reordenadas e aparecem unidades extras para a sua meta.',
      'plan.save': 'Salvar plano', 'plan.updated': 'Plano atualizado.',
      'common.cancel': 'Cancelar', 'common.close': 'Fechar', 'common.ok': 'OK', 'common.continue': 'Continuar',
      'welcome.lang': 'Idioma do curso', 'welcome.title': 'Aprenda hebraico',
      'welcome.text': 'Lições pensadas para o que você quer fazer com o hebraico — do alfabeto ao nível avançado — com sinais vocálicos, transliteração e áudio. Grátis, privado e funciona off-line.',
      'welcome.s0': 'Sou totalmente iniciante', 'welcome.s0d': 'Comece pelo alfabeto e leia suas primeiras palavras.',
      'welcome.s1': 'Sei ler as letras', 'welcome.s1d': 'Pule o Alef-Bet; comece com cumprimentos e o básico (A1).',
      'welcome.s2': 'Sei um pouco de hebraico do dia a dia', 'welcome.s2d': 'Comece no A2: compras, rotina, passado e futuro.',
      'welcome.s3': 'Consigo manter uma conversa simples', 'welcome.s3d': 'Comece no B1: trabalho, viagens, opiniões (sem sinais vocálicos).',
      'welcome.startQ': 'De onde você vai começar?', 'welcome.nameQ': 'Como devemos chamar você? (opcional)',
      'welcome.go': 'Montar meu plano', 'welcome.fine': 'Você pode mudar sua meta e seu tempo quando quiser. O progresso fica salvo só neste navegador.',
      'learn.checkpoint': 'Revisão', 'learn.lesson': 'Lição {n}', 'learn.upNext': 'A seguir', 'learn.upNextName': '{name}, a seguir',
      'learn.about': 'cerca de {n} min', 'learn.doneTitle': 'Você concluiu o curso inteiro! 🎉', 'learn.doneText': 'Mantenha tudo fresco com Praticar ou refaça qualquer lição abaixo.',
      'learn.chipTitle': 'Mudar sua meta e o tempo por dia', 'learn.minDay': '{n} min por dia', 'learn.change': 'Mudar',
      'learn.nudgeTitle': 'Deixe o curso com a sua cara',
      'learn.nudgeText': 'Conte o que você quer conquistar com o hebraico e quanto tempo pode estudar por dia. Vamos reordenar as unidades, adicionar algumas só para a sua meta e ajustar a duração das lições.',
      'learn.chooseGoal': 'Escolher minha meta',
      'learn.voiceBroken': 'ℹ️ A voz em hebraico deste aparelho não está funcionando, então os exercícios de escuta estão desativados. Todo o resto funciona. (Chrome, Edge e Safari têm uma na maioria dos celulares e computadores.)',
      'learn.noVoice': 'ℹ️ Nenhuma voz em hebraico foi encontrada neste aparelho, então os exercícios de escuta estão desativados. Todo o resto funciona. (Chrome, Edge e Safari têm uma na maioria dos celulares e computadores.)',
      'learn.units': '{a}/{b} unidades', 'learn.locked': 'bloqueada', 'learn.stars': '{n} estrelas', 'learn.skipped': 'pulada',
      'tag.goal': '🎯 Feita para a sua meta', 'tag.core': '★ Essencial para a sua meta', 'tag.opt': 'Opcional — não trava seu avanço',
      'letters.letters': 'Letras', 'letters.vowels': 'Sinais vocálicos', 'letters.how': 'Como se escreve o hebraico',
      'letters.t1b': 'Da direita para a esquerda.', 'letters.t1': 'As linhas começam à direita e seguem para a esquerda. Os livros abrem pelo que seria o fim de um livro em português.',
      'letters.t2b': 'Sem maiúsculas.', 'letters.t2': 'Cada letra tem uma só forma — exceto cinco que mudam no fim da palavra (ך ם ן ף ץ).',
      'letters.t3b': 'As vogais são minúsculas.', 'letters.t3': 'Pontinhos e tracinhos sob as letras. O hebraico do dia a dia omite quase todos, então você aprende a ler sem eles (desative-os em Perfil).',
      'letters.t4b': 'Algumas letras têm o mesmo som.', 'letters.t4': 'ט e ת soam “t”; כּ e ק soam “k”; ס e שׂ soam “s”; e א e ע são mudas para a maioria dos falantes.',
      'practice.title': 'Praticar', 'practice.text': 'Uma mistura de perguntas sobre tudo o que você já aprendeu. As palavras que você errou aparecem com mais frequência.',
      'practice.start': 'Começar a praticar', 'practice.locked': 'Conclua sua primeira lição para liberar a prática.', 'practice.tricky': 'Difíceis para você',
      'profile.progressOf': 'Progresso de {name}', 'profile.progress': 'Seu progresso',
      'profile.level': 'nível atual', 'profile.xp': 'XP total', 'profile.streak': 'dias seguidos', 'profile.lessons': 'lições e revisões', 'profile.words': 'palavras e letras vistas',
      'profile.plan': 'Seu plano', 'profile.minutes': '{n} minutos por dia', 'profile.planNote': 'Cada lição leva cerca de {min} minutos. Meta diária: {xp} XP. {mix}',
      'mix.listen': 'Seus exercícios focam mais em ouvir.', 'mix.read': 'Seus exercícios focam mais em ler a escrita hebraica.',
      'mix.write': 'Seus exercícios focam mais em montar e digitar em hebraico.', 'mix.balanced': 'Você recebe uma mistura equilibrada de exercícios.',
      'profile.changePlan': 'Mudar meta ou tempo', 'profile.settings': 'Configurações',
      'profile.lang': 'Idioma do curso', 'profile.langHint': 'O idioma dos significados, das notas e da interface. Seu progresso continua o mesmo.',
      'profile.nikud': 'Sinais vocálicos (nikud)', 'profile.nikudHint': 'Os pontinhos e tracinhos sob as letras. Desative para ler hebraico como nos jornais.',
      'profile.translit': 'Transliteração', 'profile.translitHint': 'Mostra a pronúncia em letras latinas sob o hebraico.',
      'profile.speed': 'Velocidade da fala', 'profile.slow': 'Lenta', 'profile.normal': 'Normal', 'profile.fast': 'Rápida', 'profile.name': 'Seu nome',
      'profile.data': 'Seus dados', 'profile.dataCloud': 'Seu progresso fica salvo neste navegador e sincronizado com sua conta, então acompanha você entre aparelhos.',
      'profile.dataLocal': 'Tudo fica salvo só neste navegador. Faça um backup para passar para outro aparelho.',
      'profile.backup': 'Backup e restauração', 'profile.reset': 'Recomeçar', 'profile.resetQ': 'Apagar todo o progresso e recomeçar?', 'profile.resetOk': 'Apagar tudo',
      'sound.play': 'Ouvir a pronúncia', 'sound.test': '🔊 Testar o som', 'sound.audio': 'Áudio: {name}.',
      'sound.none': 'Nenhuma voz em hebraico encontrada neste aparelho, então os exercícios de escuta estão desativados.',
      'sound.noneHosted': 'Nenhuma voz em hebraico encontrada neste aparelho e a voz do Claude não está disponível aqui, então os exercícios de escuta estão desativados.',
      'sound.playing': 'Tocando “{text}” com {name}…',
      'sound.ok': '✓ O som começou ({engine}). Se não ouviu nada, aumente o volume e veja se o celular não está no silencioso.',
      'sound.engCloud': 'voz do Claude', 'sound.engDevice': 'voz do aparelho',
      'sound.fail': '✗ Sem som: {err}. {tail}', 'sound.retry': 'Tente de novo — a outra voz será usada.', 'sound.off': 'Os exercícios de escuta estão desativados; todo o resto funciona.',
      'sound.nameDevice': 'a voz do seu aparelho ({v})', 'sound.nameCloud': 'uma voz do Claude', 'sound.nameNone': 'nenhuma',
      'sound.toast': '🔇 Não foi possível tocar o som: {err}. {tail}', 'sound.tapRetry': 'Toque em 🔊 para tentar de novo.', 'sound.seeTest': 'Veja os detalhes em Perfil → Testar o som.',
      'err.nothing': 'nada para falar', 'err.broken': 'a voz em hebraico do seu aparelho não está funcionando', 'err.noVoice': 'não há voz em hebraico neste aparelho',
      'err.tap': 'o navegador precisa de um toque antes', 'err.device': 'erro na voz do aparelho: {e}', 'err.noStart': 'a voz do aparelho não começou',
      'err.unavailable': 'voz do aparelho indisponível', 'err.cloudOff': 'a voz do Claude está desativada nesta página',
      'err.busy': 'a voz do Claude está ocupada — tente daqui a pouco', 'err.rate': 'muitas reproduções por agora — tente em breve', 'err.cloud': 'a voz do Claude falhou ({e})',
      'backup.title': 'Backup e restauração', 'backup.help': 'Para salvar: copie este texto para um lugar seguro. Para restaurar: cole um backup salvo por cima e toque em Restaurar.',
      'backup.aria': 'Texto do backup', 'backup.copy': 'Copiar', 'backup.copied': 'Copiado.', 'backup.copyManual': 'Use o comando de copiar do teclado para copiar o texto selecionado.',
      'backup.download': 'Baixar arquivo', 'backup.restore': 'Restaurar', 'backup.file': 'Escolher arquivo…', 'backup.restored': 'Progresso restaurado.', 'backup.bad': 'Esse texto não é um backup.',
      'player.quit': 'Sair da lição', 'player.quitQ': 'Sair desta lição? O progresso nela será perdido.', 'player.quitOk': 'Sair',
      'player.focus': 'Restam {n} de 5 de foco', 'player.gotIt': 'Entendi', 'player.check': 'Verificar',
      'player.typo': 'Certo — mas atenção à grafia', 'player.praise': 'Correto!|Boa!|Muito bem!|Isso!', 'player.itIs': 'É {tr}.',
      'player.srRight': 'Correto', 'player.wrong': 'Não exatamente.', 'player.answer': 'Resposta:', 'player.srWrong': 'Não exatamente. A resposta é {tr}',
      'player.results': 'Ver resultados',
      'ask.show.words': 'O que isto significa?', 'ask.show.letters': 'Como se chama esta letra?', 'ask.show.syllables': 'Que som isto faz?',
      'ask.pick.words': 'Qual significa', 'ask.pick.letters': 'Qual letra se chama', 'ask.pick.syllables': 'Qual soa como',
      'card.words': 'Palavra nova', 'card.letters': 'Letra nova', 'card.syllables': 'Sinal vocálico novo',
      'listen.q': 'Toque no que você ouve', 'listen.play': 'Tocar o áudio', 'listen.slower': '🐢 Mais devagar', 'listen.cant': 'Não pode ouvir agora? Mostre a palavra',
      'build.q': 'Monte isto em hebraico', 'build.aria': 'Sua frase', 'build.tip': 'Dica: o hebraico se lê da direita para a esquerda — sua primeira palavra vai à direita.',
      'type.aria': 'Sua resposta', 'type.phWords': 'Letras hebraicas ou transliteração', 'type.phLatin': 'Digite em letras latinas',
      'type.space': 'espaço', 'type.backspace': 'Apagar', 'type.kb': '⌨️ Teclado hebraico', 'type.q': 'Escreva isto em hebraico',
      'type.hint': 'Digite em letras hebraicas (sem sinais vocálicos) ou a pronúncia em letras latinas, como “toda”.',
      'match.q': 'Ligue os pares',
      'result.out': 'Sem foco', 'result.outText': 'Muitos deslizes desta vez — é normal! Tente de novo; as palavras vão fixar.',
      'result.stars': '{n} de 3 estrelas', 'result.practice': 'Prática concluída', 'result.cp': 'Revisão concluída!', 'result.lesson': 'Lição concluída!',
      'result.goal': '🔥 Meta diária atingida! Sequência: {n}', 'result.acc': 'acertos', 'result.mistakes': 'erros', 'result.time': 'tempo', 'result.min': '{n} min',
      'result.learned': 'Nesta lição', 'result.missed': 'Vale revisar', 'result.again': 'Tentar de novo', 'result.next': 'Próxima: {x}', 'result.back': 'Voltar ao caminho'
    },
    levels: ['As letras', 'Iniciante', 'Básico', 'Intermediário', 'Intermediário avançado', 'Avançado', 'Domínio'],
    goals: {
      travel: ['Viajar por Israel', 'Circular, pedir comida, resolver problemas'],
      work: ['Trabalho e carreira', 'Reuniões, e-mails, entrevistas, hebraico de escritório'],
      family: ['Família e amigos', 'Conversar com parentes e com quem você ama'],
      faith: ['Oração, Bíblia e textos', 'Ler fontes em hebraico e entender como as palavras se formam'],
      move: ['Morar em Israel', 'Dia a dia, burocracia e ulpan'],
      culture: ['Filmes, música e notícias', 'Entender a mídia e a cultura israelense'],
      general: ['Só por curiosidade', 'O curso completo, em ordem']
    },
    paces: { p5: 'Rápido', p10: 'Constante', p20: 'Focado', p30: 'Intensivo' },
    units: {
      l1: ['Letras I', 'De alef a yod — as dez primeiras letras', [
        'muda — só carrega uma vogal|Como a pequena pausa em “uh-oh”. Exemplo: {1} (aba, papai).',
        'b como em “bola” (com ponto: {1}) · v como em “vaca” (sem)|Exemplo: {1} (bayit, casa).',
        'g como em “gato”|Exemplo: {1} (gadol, grande).',
        'd como em “dado”|Exemplo: {1} (delet, porta).',
        'h aspirado, como o “rr” carioca em “carro”, mas mais suave|No fim da palavra costuma ser muda. Exemplo: {1} (har, montanha).',
        'v como em “vaca”|Também escreve as vogais “o” e “u”. Exemplo: {1} (vered, rosa).',
        'z como em “zebra”|Exemplo: {1} (zahav, ouro).',
        'kh — como o “j” espanhol de “jota”|Um som áspero da garganta. Exemplo: {1} (khalav, leite).',
        't como em “tatu”|Soa igual a tav ({1}). Exemplo: {2} (tov, bom).',
        'i como em “iogurte”|Também escreve a vogal “i”. Exemplo: {1} (yad, mão).'
      ]],
      l2: ['Letras II', 'De kaf a resh — mais dez letras', [
        'k como em “casa” (com ponto: {1}) · kh (sem)|Exemplo: {1} (kelev, cachorro).',
        'l como em “lua”|Exemplo: {1} (lekhem, pão).',
        'm como em “mesa”|Exemplo: {1} (mayim, água).',
        'n como em “nuvem”|Exemplo: {1} (ner, vela).',
        's como em “sol”|Soa igual a sin ({1}). Exemplo: {2} (sefer, livro).',
        'muda na fala comum (um som gutural no hebraico antigo)|Exemplo: {1} (ayin, olho).',
        'p como em “pato” (com ponto: {1}) · f como em “faca” (sem)|Exemplo: {1} (pil, elefante).',
        'ts como em “tsunami”|Exemplo: {1} (tsipor, pássaro).',
        'k como em “casa”|Soa igual a kaf ({1}). Exemplo: {2} (kafe, café).',
        'r — um r suave, da garganta, como o r francês|Exemplo: {1} (rakevet, trem).'
      ]],
      l3: ['Letras III', 'Shin, sin, tav e as cinco formas finais', [
        'sh, como o “ch” de “chave”|O ponto fica à direita. Exemplo: {1} (shalom, olá).',
        's como em “sol”|O ponto fica à esquerda. Exemplo: {1} (sameakh, feliz).',
        't como em “tatu”|Exemplo: {1} (toda, obrigado).',
        'kh — só no fim da palavra|Cinco letras mudam de forma no fim da palavra. Exemplo: {1} (melekh, rei).',
        'm — só no fim da palavra|Uma caixa fechada. Exemplo: {1} (mayim, água).',
        'n — só no fim da palavra|Desce abaixo da linha. Exemplo: {1} (gan, jardim).',
        'f — só no fim da palavra|Exemplo: {1} (kaf, colher).',
        'ts — só no fim da palavra|Exemplo: {1} (ets, árvore).'
      ]],
      l4: ['Sinais vocálicos', 'Leia os pontinhos e tracinhos sob as letras', [
        'patach — “a” como em “casa”|Um tracinho sob a letra. Em {1} o ponto (dagesh) só torna o b duro.',
        'tsere — “e” como em “ipê”|Dois pontos lado a lado sob a letra.',
        'chirik — “i” como em “vida”|Um ponto sob a letra.',
        'cholam — “o” como em “avô”|Um ponto acima da letra.',
        'shuruk — “u” como em “lua”|Um ponto dentro de um vav.',
        'kamats — “a” como em “casa”|O sinal em forma de T. Soa igual ao patach.',
        'segol — “é” como em “café”|Três pontos em triângulo.',
        'chirik + yod — “i” como em “vida”|Um yod depois do ponto deixa o “i” longo.',
        'cholam male — “o” como em “avô”|Um vav com um ponto em cima é outra forma de escrever “o”.',
        'kubuts — “u” como em “lua”|Três pontos na diagonal sob a letra.'
      ]],
      a1: ['Primeiras palavras', 'Cumprimentos e boas maneiras', [
        'Olá; tchau; paz|Usado tanto para “olá” quanto para “tchau”.',
        'Bom dia', 'Boa noite (ao chegar)', 'Obrigado|Acrescente {1} (raba) para “muito obrigado”.',
        'Por favor; de nada', 'Sim', 'Não', 'Desculpe; com licença',
        'E aí? Tudo bem?|Literalmente “o que se ouve?”. Uma resposta comum é {1} (beseder, tudo bem).',
        'Até logo; tchau|Literalmente “até nos vermos”.'
      ]],
      a2: ['Eu e você', 'Apresente-se e conheça alguém', [
        'eu', 'você (para um homem)|O hebraico tem palavras diferentes para “você” para um homem e para uma mulher.',
        'você (para uma mulher)', 'ele', 'ela', 'nós',
        'Qual é o seu nome? (para um homem)|Para uma mulher: {1}? (ma shmekh?)',
        'Meu nome é Dana.|Literalmente “me chamam de Dana”.',
        'Muito prazer.', 'Sou de Israel.|{1} (mi-) significa “de”.'
      ]],
      a3: ['Comida e bebida', 'Peça algo e diga que está gostoso', [
        'água|Sempre no plural em hebraico.', 'pão', 'café', 'maçã', 'leite',
        'Eu quero água. (um homem falando)|Uma mulher diz {1} (rotsa). Os verbos concordam com o gênero de quem fala.',
        'Eu bebo café. (um homem falando)|Uma mulher diz {1} (shota).',
        'gostoso', 'O cardápio, por favor.', 'A conta, por favor.'
      ]],
      a4: ['Família e casa', 'Pessoas, lugares e bichos', [
        'mamãe', 'papai', 'menino; criança|Uma menina é {1} (yalda).', 'casa; lar', 'irmão', 'irmã', 'cachorro', 'gato',
        'Eu tenho um cachorro.|O hebraico não tem o verbo “ter”: diz “há para mim um cachorro”.',
        'Minha família é grande.'
      ]],
      a5: ['Locomoção', 'Pedir direções e ajuda', [
        'Onde fica a estação?', 'à direita', 'à esquerda', 'em frente', 'ônibus', 'trem',
        'aeroporto|Literalmente “campo de voo”.', 'hotel',
        'Preciso de ajuda. (um homem falando)|Uma mulher diz {1} (tsrikha).',
        'Não entendo. (um homem falando)|Uma mulher diz {1} (mevina).'
      ]],
      a6: ['Números e tempo', 'Contar até cinco e falar dos dias', [
        'um|Estas são as formas de contar. Antes de um substantivo masculino: {1}, {2}, {3}…',
        'dois', 'três', 'quatro', 'cinco', 'hoje', 'amanhã', 'ontem', 'agora', 'Até amanhã.'
      ]],
      b1: ['Compras e dinheiro', 'Preços, tamanhos e pagamento', [
        'Quanto custa?', 'caro', 'barato', 'shekel|A moeda de Israel. Plural: {1} (shkalim).',
        'Quero comprar uma camisa. (um homem falando)', 'tamanho',
        'Posso pagar com cartão?|{1} (efshar) = “é possível”. Muito útil.',
        'caixa (para pagar)', 'promoção; liquidação', 'Obrigado, só estou olhando. (um homem falando)'
      ]],
      b2: ['Rotina diária', 'Manhãs, noites e tudo entre elas', [
        'Acordo às sete. (um homem falando)', 'café da manhã', 'Vou para o trabalho. (um homem falando)', 'almoço', 'jantar',
        'Volto para casa. (um homem falando)', 'Assisto TV. (um homem falando)', 'Vou dormir. (um homem falando)', 'todo dia',
        'Tomo banho de manhã. (um homem falando)'
      ]],
      b3: ['Tempo e estações', 'Falar do clima e do ano', [
        'tempo (clima)', 'quente', 'frio', 'chuva', 'sol', 'verão', 'inverno|Em Israel, o inverno é a estação das chuvas.',
        'primavera', 'outono', 'Hoje está muito quente.'
      ]],
      b4: ['Corpo e saúde', 'Passar mal e pedir ajuda', [
        'cabeça', 'mão; braço', 'olho', 'barriga; estômago', 'médico|Uma médica: {1} (rofa).',
        'hospital|Literalmente “casa dos doentes”.', 'Estou com dor de cabeça.|Literalmente “a cabeça me dói”.',
        'Não estou me sentindo bem. (um homem falando)', 'remédio', 'É preciso ir ao médico.'
      ]],
      b5: ['Ontem e amanhã', 'Falar do passado e fazer planos', [
        'Ontem fui ao mercado.', 'Ontem comi pizza.', 'Amanhã vou à praia.', 'na semana que vem', 'na semana passada',
        'Vou estudar hebraico.', 'Estudei hebraico.|Passado: a terminação {1} (-ti) significa “eu”.',
        'domingo|Literalmente “primeiro dia”. A semana vai de domingo a sábado.',
        'O que você fez ontem? (para um homem)', 'O que você vai fazer amanhã? (para um homem)'
      ]],
      c1: ['Trabalho e estudo', 'Profissões, escritórios e aulas', [
        'trabalho; emprego', 'escritório', 'professor; professora', 'estudante (homem)|Uma mulher: {1} (studentit).',
        'Estudo na universidade. (um homem falando)', 'Tenho uma reunião às dez.',
        'Trabalho numa empresa de tecnologia. (um homem falando)', 'O que você faz da vida? (para um homem)', 'salário', 'currículo'
      ]],
      c2: ['Viagens', 'Hotéis, passagens e passeios', [
        'passaporte', 'passagem aérea', 'mala', 'Reservei um quarto num hotel.', 'A que horas é o voo?',
        'rodoviária central', 'férias', 'Viajamos para Eilat.', 'Onde dá para alugar um carro?', 'O voo atrasou.'
      ]],
      c3: ['Sentimentos e opiniões', 'Diga o que sente e pensa', [
        'Estou feliz. (um homem falando)|Uma mulher diz {1} (smekha).', 'Estou triste. (um homem falando)',
        'Estou emocionado; estou animado. (um homem falando)', 'na minha opinião', 'Acho que é uma boa ideia. (um homem falando)',
        'Concordo. (um homem falando)', 'Discordo. (um homem falando)', 'Isso é interessante.',
        'Estou de saco cheio.|Literalmente “ficou chato para mim”.', 'Eu me importo.'
      ]],
      c4: ['Tecnologia e mídia', 'Celulares, mensagens e notícias', [
        'telefone', 'mensagem', 'internet', 'senha', 'Você pode me mandar uma mensagem?', 'O aplicativo não está funcionando.',
        'notícias', 'matéria; reportagem', 'Achei isso na internet.', 'Baixe o aplicativo. (para um homem)'
      ]],
      c5: ['Planos e convites', 'Convidar, aceitar, recusar e remarcar', [
        'Está a fim de vir jantar? (para um homem)', 'com prazer; claro|Informal e muito comum.', 'Infelizmente, não vou poder.',
        'Dá para adiar?', 'Quando fica bom para você? (para um homem)', 'Até a noite.', 'Estou atrasado. (um homem falando)',
        'Vamos ao cinema. (para um homem)', 'o ponto de encontro', 'Combinamos às sete?'
      ]],
      c6: ['Tempo livre', 'Hobbies, esporte e música', [
        'hobby', 'esporte', 'música', 'filme', 'livro', 'Adoro correr. (um homem falando)', 'Jogo futebol. (um homem falando)',
        'a praia', 'show', 'O que você faz no tempo livre? (para um homem)'
      ]],
      d1: ['Sociedade e notícias', 'Discutir a atualidade', [
        'sociedade; empresa', 'governo', 'eleições', 'economia', 'protesto', 'custo de vida', 'O público exige mudança.',
        'O debate no Knesset esquentou.', 'direitos humanos', 'segundo a pesquisa'
      ]],
      d2: ['Argumentar', 'Argumentar, comparar e concluir', [
        'por um lado… por outro lado…', 'Na minha opinião, há um erro aqui.', 'além disso', 'por outro lado; em contrapartida', 'embora ele tenha razão',
        'o motivo principal', 'como resultado', 'Sou contra a proposta. (um homem falando)', 'Isso precisa ser provado.', 'em conclusão'
      ]],
      d3: ['No trabalho', 'Conversas profissionais', [
        'reunião', 'gerente', 'cliente', 'relatório', 'orçamento', 'prazo final', 'Vou te mandar o documento até o fim do dia.',
        'Teremos prazer em colaborar.', 'Podemos marcar uma videochamada?', 'O projeto está avançando conforme o planejado.'
      ]],
      d4: ['Cultura e feriados', 'Festas, costumes e comida', [
        'shabat; sábado', 'o Ano-Novo judaico', 'Dia do Perdão (Yom Kipur)', 'Pessach (Páscoa judaica)', 'Chanucá',
        'sonho recheado de geleia|O doce tradicional de Chanucá.', 'Boas festas!', 'jantar de shabat', 'Dia da Independência', 'Acendem-se velas.'
      ]],
      e1: ['Nuances', 'Suavizar, ponderar e ser preciso', [
        'talvez', 'aparentemente; provavelmente', 'com certeza; definitivamente', 'não necessariamente', 'relativamente', 'até certo ponto',
        'Não há dúvida de que a situação é complexa.', 'O que importa é o princípio.', 'se é que se pode dizer assim', 'mal; a duras penas'
      ]],
      e2: ['Escrita formal', 'Cartas, e-mails e linguagem oficial', [
        'Ao(À) (cabeçalho de carta formal)|Literalmente “em honra de”.', 'Assunto:; o tema em questão', 'Atenciosamente',
        'Escrevo-lhes a respeito da vaga.', 'Segue documento em anexo.', 'Agradeceria a sua resposta.',
        'de acordo com o contrato', 'Pedimos desculpas pelo transtorno.', 'validade', 'Favor manter sigilo.'
      ]],
      e3: ['E se…', 'Condições, desejos e arrependimentos', [
        'Se eu fosse rico… (um homem falando)', 'Se chover, ficamos em casa.', 'Quem me dera ter mais tempo.',
        'Pena que você não veio. (para um homem)', 'Se eu soubesse, teria vindo. (um homem falando)', 'desde que você chegue na hora',
        'não fosse por', 'mesmo que', 'nesse caso', 'O que teria acontecido se eu não estivesse lá?'
      ]],
      f1: ['Expressões e gírias', 'Como os israelenses falam de verdade', [
        'beleza; tranquilo; ok|Vem do árabe. Você vai ouvir o tempo todo.', 'vamos; bora|Vem do árabe.', 'de jeito nenhum',
        'péssimo; horrível|Literalmente “na cara”.', 'incrível; top|Literalmente “desperdício de tempo” — mas dito como elogio!',
        'quebrar a cabeça', 'a ficha caiu|Das antigas fichas de telefone público ({1}).',
        'não estou a fim; sem energia|Literalmente “não tenho força”.', 'justamente; de propósito; na verdade', 'resumindo; papo reto'
      ]],
      f2: ['Bíblico e literário', 'Frases que ecoam por todo o idioma', [
        'no princípio|A primeira palavra da Bíblia.', 'ama o teu próximo como a ti mesmo|Levítico 19:18.',
        'se eu não for por mim, quem será por mim?|Hillel, Pirkei Avot.', 'nem só de pão viverá o homem|Deuteronômio 8:3.',
        'olho por olho', 'o mundo inteiro é uma ponte muito estreita|Atribuído ao rabino Nachman de Breslov.',
        'Ouve, Israel|O início da oração central do judaísmo.', 'como é bom e agradável|Salmo 133.',
        'boas maneiras; decência|Literalmente “o caminho da terra”.', 'consertar o mundo'
      ]],
      f3: ['Ideias e retórica', 'Pesquisa, evidências e descobertas', [
        'hipótese', 'evidências; provas', 'pesquisa', 'descoberta', 'A conclusão decorre dos dados.',
        'É preciso examinar a premissa.', 'Isso não é óbvio.', 'A questão não é só o quê, mas também por quê.',
        'a distância entre a teoria e a prática', 'O ser humano é um ser social.'
      ]],
      tr1: ['Pela cidade', 'Táxis, ônibus, mapas e como não se perder', [
        'táxi', 'ponto de ônibus|Dois substantivos lado a lado: o primeiro muda um pouco ({1} → {2}).', 'mapa',
        'Estou perdido. (um homem falando)|Uma mulher diz {1} (avuda).', 'Pare aqui, por favor. (para um homem)|Para uma mulher: {1} (ta’atsri).',
        'Quanto tempo leva?', 'Tem um lugar livre?', 'Posso tirar uma foto?', 'praia', 'feira; mercado'
      ]],
      tr2: ['Quando algo dá errado', 'Perda, doença, roubo ou atraso', [
        'Perdi meu passaporte.', 'Chamem a polícia. (para várias pessoas)', 'Onde fica a farmácia?',
        'Preciso de um médico com urgência. (um homem falando)', 'Roubaram minha bolsa.', 'Sou alérgico a nozes. (um homem falando)',
        'O cartão não está funcionando.', 'Posso trocar dinheiro?', 'O último trem já saiu.', 'A reserva foi cancelada.'
      ]],
      wk1: ['Apresentar seu trabalho', 'Dizer o que você faz e organizar o dia', [
        'Sou engenheiro. (um homem falando)|Uma mulher diz {1} (mehandeset).', 'Trabalho numa empresa. (um homem falando)', 'equipe',
        'computador', 'e-mail', 'reunião', 'horário de trabalho', 'Tenho um dia cheio.', 'Te mando amanhã. (para um homem)', 'Desculpe o atraso.'
      ]],
      wk2: ['Procurar emprego', 'Candidaturas, entrevistas e propostas', [
        'entrevista de emprego', 'carta de apresentação', 'experiência', 'vaga; cargo', 'Estou procurando emprego. (um homem falando)',
        'Quais são seus pontos fortes? (para um homem)', 'Quando posso começar?', 'salário; remuneração', 'referências; recomendações', 'Obrigado pela oportunidade.'
      ]],
      fm1: ['Falar com a família', 'Avós, primos e palavras carinhosas', [
        'vovô', 'vovó', 'tio', 'tia', 'primo', 'Como vai a família?',
        'Eu te amo. (um homem para um homem)|Uma mulher diz {1} (ohevet); para uma mulher, {2} (otakh).',
        'Sinto sua falta. (um homem para um homem)', 'Feliz aniversário!', 'Venha nos visitar. (para um homem)'
      ]],
      fm2: ['Festas e conversa fiada', 'Casamentos, jantares de sexta e colocar o papo em dia', [
        'Parabéns!', 'casamento', 'Venha para o jantar de sexta. (para um homem)|O jantar de sexta à noite é a grande refeição semanal da família.',
        'O que há de novo?', 'Como vão as coisas?', 'Foi divertido estar com você. (para um homem)', 'Mande lembranças aos seus pais. (para um homem)',
        'Somos uma família grande.', 'Que bom te ver! (para um homem)', 'Falamos em breve.'
      ]],
      fa1: ['Shabat e oração', 'O vocabulário da sinagoga e da mesa de sexta-feira', [
        'shabat shalom — a saudação do shabat', 'bendito', 'amém', 'oração', 'sinagoga|Literalmente “casa de reunião”.',
        'rolo da Torá', 'velas de shabat', 'vinho', 'chalá (pão trançado)', 'kidush; a bênção sobre o vinho'
      ]],
      fa2: ['Raízes e texto', 'Como as palavras hebraicas se formam — a chave para ler as fontes', [
        'Torá; ensinamento', 'Profetas', 'Salmos', 'porção semanal da Torá', 'versículo',
        'raiz|Quase toda palavra hebraica nasce de uma raiz de três letras. {1} (k-t-v) dá {2}, {3}, {4}, {5} — tudo sobre escrever.',
        'padrão verbal|Sete padrões ({1}) moldam o sentido de uma raiz: ativo, passivo, intensivo, causativo…',
        'hebraico bíblico', 'comentário; explicação', 'estudo'
      ]],
      mv1: ['Tarefas do dia a dia', 'Banco, correio, aluguel e plano de saúde', [
        'carteira de identidade', 'banco', 'correio', 'apartamento', 'vizinho', 'aluguel',
        'plano de saúde (kupat cholim)|Os israelenses se filiam a uma kupat kholim para ter atendimento médico.', 'fila; consulta marcada',
        'Preciso preencher um formulário. (um homem falando)', 'conta de luz'
      ]],
      mv2: ['Burocracia e ulpan', 'Repartições, autorizações e o curso intensivo de hebraico', [
        'curso intensivo de hebraico', 'novo imigrante', 'Ministério do Interior', 'visto', 'IPTU (imposto municipal sobre imóveis)',
        'contrato de aluguel', 'Previdência Social (Bituach Leumi)', 'Posso marcar um horário?', 'O que preciso levar?', 'O documento ainda não chegou.'
      ]],
      cu1: ['Filmes e música', 'Falar do que você assiste e ouve', [
        'filme', 'canção; música', 'cantor', 'cinema', 'teatro', 'série', 'legendas', 'Adoro assistir filmes. (um homem falando)',
        'show; apresentação', 'O que vale a pena assistir?'
      ]],
      cu2: ['Por dentro da cultura israelense', 'Comida, atitude e o que todo mundo comenta', [
        'exército|A maioria dos israelenses serve; isso marca as conversas sobre escola, trabalho e amigos.', 'kibutz', 'feira; mercado', 'homus', 'salada israelense',
        'franqueza; papo reto|Emprestado do árabe: dizer exatamente o que pensa.', 'chutzpá; atrevimento', 'Vai dar tudo certo.|Quase um lema nacional.',
        'Não é nada demais.', 'cultura'
      ]]
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
