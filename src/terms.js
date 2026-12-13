/* Ivrit — Terms of Use (English is the governing text).
 * Shown in the app (Profile → Terms of Use, the welcome screen and the Partners tab) and written to TERMS.md by
 * scripts/build.js. Change `version` whenever the meaning changes: learners are asked to agree again before they
 * can use speaking partners. Each section is a heading plus paragraphs; an array inside `body` is a bulleted list. */
(function (root) {
  const TERMS = {
    version: '2026-12-13.2',
    updated: '13 December 2026',
    title: 'Terms of Use',
    intro: 'These terms are an agreement between you and the person or organisation that runs this copy of Ivrit (“we”, “us”, “the operator”). Please read them. They explain what Ivrit is, the rules for using it, how speaking partners and reports work, and what we do with your information.',
    sections: [
      {
        h: '1. Accepting these terms',
        body: [
          'By using Ivrit you agree to these terms. If you don’t agree, please don’t use it.',
          'You must tick “I agree” before you use speaking partners. When we change these terms in a way that matters, we will ask you to agree again before you can use speaking partners.',
          'Ivrit may be hosted on claude.ai. If so, Anthropic’s own terms and privacy policy also apply to your use of claude.ai, and nothing here changes them.'
        ]
      },
      {
        h: '2. Who can use Ivrit',
        body: [
          'The lessons can be used by anyone.',
          'Speaking partners is open to learners aged 13 and over. Before using it you choose your age group once: 13–17 or 18 and over. Learners aged 13–17 are only ever matched with other learners aged 13–17, and adults only with adults. Learners under 13 cannot use speaking partners.',
          'If you are 13–17, you need permission from a parent or guardian to use speaking partners, and they are responsible for your use of it. Parents and guardians: please talk with your child about the safety advice in section 6.',
          'You must give your real age group. Choosing the wrong age group on purpose — above all, an adult choosing 13–17 — is a serious breach of these terms: we will ban you and may report you to the police.',
          'Ivrit may be hosted on a service with its own minimum age, such as claude.ai. That service’s age rules also apply to you.',
          'You may not use Ivrit if we have banned you, or by using someone else’s account to get around a ban.'
        ]
      },
      {
        h: '3. What Ivrit is — and isn’t',
        body: [
          'Ivrit is a free tool for learning Hebrew: lessons, exercises, audio from text-to-speech, and optional speaking practice with other learners.',
          'It is not an accredited course and gives no qualification. The lessons and translations were written with the help of AI and machine translation, and have not all been checked by native speakers. They may contain mistakes, so don’t rely on Ivrit for anything where accuracy really matters — for example legal, medical, religious or official texts.',
          'Course languages marked as machine-translated were translated automatically by Google Translate.',
          'We may change, pause or stop Ivrit, or any part of it, at any time.'
        ]
      },
      {
        h: '4. Your progress and data',
        body: [
          'Your progress, settings and display name are saved in your browser. When Ivrit runs on claude.ai and you’re signed in, they are also saved to your account so they follow you between devices. You can copy or restore a backup in Profile.',
          'Clearing your browser data can erase progress that isn’t saved anywhere else. We are not responsible for lost progress.'
        ]
      },
      {
        h: '5. Speaking partners',
        body: [
          'Speaking partners is optional. While “I’m free to talk now” is on, other learners using this copy of Ivrit can see the display name you choose, your level and your course language. Turn it off at any time.',
          'Calls take place on Jitsi Meet, a separate service run by a third party, which opens in a new tab and starts with cameras off. Jitsi Meet’s own terms and privacy policy apply there. We don’t host, record or listen to calls, and we can’t see what is said in them.',
          'Other learners are not checked or vetted by us. You are responsible for what you say and share, and for deciding who you talk to. Leave any call you are not comfortable in. Never share personal details such as your address, phone number, workplace, financial information or passwords, and never agree to meet someone in person through Ivrit.'
        ]
      },
      {
        h: '6. Keeping young learners safe',
        body: [
          'We have zero tolerance for the sexual abuse or exploitation of children, and for any attempt at it.',
          [
            'Learners aged 13–17 are kept in a separate group: adults can’t see them, invite them or be invited by them.',
            'Display names can’t contain links, e-mail addresses, social-media handles or phone numbers.',
            'Calls start with cameras off. Young learners should keep them off, never send photos, never share where they live or go to school, and never agree to meet anyone.',
            'Anyone can report a learner for child safety. These reports are marked urgent and reviewed first.',
            'Any adult who seeks sexual contact with a young person, asks them for images, or pretends to be a teen will be banned permanently. Where we have reason to believe a child is at risk, we will report it to the police or the relevant child-protection authority, and share the information we hold with them.'
          ],
          'If you are 13–17: if anyone makes you feel uncomfortable, leave the call straight away, report them and tell a parent or another adult you trust. You will never be in trouble for reporting.'
        ]
      },
      {
        h: '7. Community rules',
        body: [
          'When you use Ivrit, and especially speaking partners, you must not:',
          [
            'discriminate against anyone, or express hatred or contempt for anyone, because of their race, colour, ethnicity, nationality, religion or belief (including antisemitism, Islamophobia and any other religious hatred), sex, gender identity, sexual orientation, disability, age, accent or level of Hebrew — including slurs, stereotypes, “jokes” and refusing to speak with someone for those reasons;',
            'harass, bully, threaten, insult or intimidate anyone;',
            'share or show sexual, violent, hateful or otherwise inappropriate content, or behave in a sexual way towards anyone;',
            'have any sexual conversation with or about someone under 18, ask a young person for images or personal details, or try to befriend a young person in order to abuse or exploit them;',
            'give a false age group;',
            'sell, advertise, promote, recruit, beg or send spam;',
            'ask anyone for personal details, money, gifts or contact outside Ivrit, or try to scam or deceive them;',
            'record, screenshot or share a call, or anything said in it, without the permission of everyone in it;',
            'pretend to be someone else, or use a display name that is offensive or misleading;',
            'do anything illegal, or encourage anyone else to;',
            'interfere with Ivrit or other people’s use of it — for example by flooding invites, getting around blocks or bans, or trying to read or change data that isn’t yours;',
            'make false or malicious reports.'
          ],
          'Every learner is welcome in Ivrit, whatever their background or reason for learning Hebrew. Disagreeing about politics or religion is not, on its own, against these rules — attacking people for who they are is.',
          'The short version of these rules is shown on the Partners tab, and you agree to it there.'
        ]
      },
      {
        h: '8. Blocking, reporting and enforcement',
        body: [
          'You can block any learner. Blocking hides them from you and ignores their invites. Your block list is saved with your progress.',
          'You can report a learner who breaks these terms. A report contains the reason you choose, any details you write, the reported learner’s display name, level and account identifier, the time, and your own account identifier. Reports are seen only by the operator and anyone the operator allows to edit this copy of Ivrit (“moderators”). The person you report isn’t told who reported them. Reporting someone also blocks them for you.',
          'Child-safety and discrimination reports are marked urgent and reviewed first. Moderators may take action including warning, banning a learner from speaking partners, or removing their access to Ivrit. Child sexual exploitation and serious hate always lead to a permanent ban. We can’t watch every call or stop someone using a call link they already have, so please report anything that breaks these rules.',
          'If you think you were banned by mistake, contact the person who shared Ivrit with you and explain why. We will consider it, but the decision is ours.'
        ]
      },
      {
        h: '9. Privacy',
        body: [
          'We collect only what Ivrit needs to work:',
          [
            'your progress and settings (in your browser and, on claude.ai, your account);',
            'while speaking partners is on: your display name, level and course language, shared live with other learners online and not stored;',
            'your age group (13–17 or 18 and over), which is used only to keep the two groups apart and is shared with learners in your group while you are available;',
            'reports you send or that are made about you, and bans, which moderators can see.'
          ],
          'We don’t sell your information or use it for advertising. Reports and bans are kept until a moderator deletes them, and only the 30 most recent reports sent by each learner are kept. Hosting is provided by Anthropic (claude.ai) and calls by Jitsi Meet, under their own privacy policies.',
          'You can ask the operator, through the person who shared Ivrit with you, for a copy of the reports or bans that concern you, or to delete them. We may keep information, and share it with the police or child-protection authorities, where we need to protect a child or other learners or to comply with the law.'
        ]
      },
      {
        h: '10. Content and ownership',
        body: [
          'The course content, design and code of Ivrit belong to their authors. You may use Ivrit for your own personal, non-commercial learning. You may not copy, sell or republish the course as your own.',
          'Quotations from the Hebrew Bible and other classical texts are in the public domain. Names of other services belong to their owners.'
        ]
      },
      {
        h: '11. No warranty',
        body: [
          'Ivrit is free and provided “as is” and “as available”. As far as the law allows, we make no promises that it will be accurate, uninterrupted, secure or free of errors, or that other learners will behave well.'
        ]
      },
      {
        h: '12. Limits on our responsibility',
        body: [
          'As far as the law allows, we are not responsible for any loss or harm that comes from using Ivrit, including from mistakes in the lessons, lost progress, or the behaviour of other learners or what happens on third-party services such as Jitsi Meet. Where we can’t exclude responsibility, it is limited to the amount you paid to use Ivrit, which is nothing.',
          'Nothing in these terms limits any responsibility that cannot be limited by law, or takes away rights you have as a consumer under the law where you live.'
        ]
      },
      {
        h: '13. Ending your use',
        body: [
          'You can stop using Ivrit at any time. To remove your progress, use “Start over” in Profile and clear your browser’s data for this page.',
          'We may suspend or end your access to speaking partners or to Ivrit if you break these terms, or if we need to protect other learners.'
        ]
      },
      {
        h: '14. Changes to these terms',
        body: [
          'We may update these terms. The date at the top shows the latest version. If a change matters, we will ask you to agree again before you use speaking partners. Using Ivrit after a change means you accept it.'
        ]
      },
      {
        h: '15. General',
        body: [
          'These terms are governed by the law of the place where the operator is based, without removing any protection you have under the law of the country where you live. If any part of these terms can’t be enforced, the rest still applies. If we don’t enforce a term straight away, we can still enforce it later.',
          'These terms are written in English. Translations of the app don’t change them; if there is a difference, the English text applies.'
        ]
      },
      {
        h: '16. Contact',
        body: [
          'For questions about these terms, to appeal a ban, or to ask about your information, contact the person or organisation who shared Ivrit with you. To report a learner, use the Report button.'
        ]
      }
    ]
  };
  // Markdown copy, for TERMS.md.
  TERMS.markdown = () => ['# Ivrit — ' + TERMS.title, '', '*Last updated: ' + TERMS.updated + '*', '', TERMS.intro, '',
    ...TERMS.sections.flatMap((s) => ['## ' + s.h, '', ...s.body.flatMap((b) => (Array.isArray(b) ? [...b.map((x) => '- ' + x), ''] : [b, '']))])].join('\n');
  if (typeof module !== 'undefined' && module.exports) module.exports = TERMS;
  else root.HEB_TERMS = TERMS;
})(typeof window !== 'undefined' ? window : globalThis);
