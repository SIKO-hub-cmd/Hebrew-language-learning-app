# Google Translate cross-check

## Review (December 2026)

Run through Google Sheets' `GOOGLETRANSLATE`, Hebrew → each hand-written course language. Every flagged row below was read by hand. Verdict:

- **One real defect, now fixed:** with vowel points turned off, A1–A2 words were shown in the pointed (defective) spelling with the points stripped, which reads as a different word: חרף “despite” instead of חורף “winter”, קפה “coffee” instead of קופה “checkout”, בקר “cattle” instead of בוקר “morning”, and 15 more. Those items now carry their everyday spelling (`plain` field in `src/data.js`), used for display and accepted when typing.
- **Everything else is Google, not the course:** idioms Google reads literally (להתראות → “to show off”, נמאס לי → “I'm tired”, בכיף → “have fun”), register (אמא “mum” vs “mother”), synonyms (תרופה “medicine” vs “drug”), and transliterated names (יום כיפור). No course meaning was found to be wrong.
- This checks meanings only. Vowel points and transliteration still need a native speaker's review.

The 24 machine-translated course languages were *made* with Google Translate, so they aren't checked against it.

390 words and sentences × 6 languages. Listed: items where the course and Google share no content word.

## en (59)

| item | Hebrew | course | Google |
|---|---|---|---|
| a1:7 | סליחה | Sorry; excuse me | forgiveness |
| a1:9 | להתראות | See you; goodbye | To show off |
| a2:8 | נעים מאוד. | Nice to meet you. | Very pleasant. |
| a4:0 | אמא | mum | mother |
| a4:1 | אבא | dad | father |
| a5:6 | שדה תעופה | airport | Aviation field |
| b1:5 | מדה | size | footage |
| b1:7 | קפה | checkout; cash desk | coffee |
| b1:8 | מבצע | sale; special offer | operation |
| b2:1 | ארוחת בקר | breakfast | Morning rest |
| b3:0 | מזג אוויר | weather | Air conditioning |
| b3:6 | חרף | winter | despite |
| b4:6 | כואב לי הראש. | I have a headache. | My head hurts. |
| b4:8 | תרופה | medicine | drug |
| c2:6 | חופשה | holiday; vacation | freedom |
| c3:8 | נמאס לי. | I’m fed up. | I'm tired. |
| c4:7 | כתבה | article; news report | story |
| c5:1 | בכיף | gladly; with pleasure | Have fun |
| c6:5 | אני אוהב לרוץ. | I love running. (a man speaking) | I like to run. |
| c6:7 | חוף הים | the beach | seaside |
| d2:3 | לעומת זאת | by contrast | On the other hand |
| d4:2 | יום כיפור | Day of Atonement | Yom Kippur |
| d4:4 | חנוכה | Hanukkah | inauguration |
| d4:5 | סופגנייה | jelly doughnut | Donut |
| e1:0 | אולי | maybe | perhaps |
| e1:8 | אם אפשר לומר כך | if one can put it that way | If I may say so |
| e2:2 | בכבוד רב | Yours sincerely | With great respect |
| e2:5 | אודה לכם על תשובתכם. | I would be grateful for your reply. | Thank you for your response. |
| f1:3 | על הפנים | awful | On the face |
| f1:4 | חבל על הזמן | amazing; top quality | A waste of time |
| f1:5 | לשבור את הראש | to rack one’s brain | To break your head |
| f1:6 | ירד לי האסימון | the penny dropped | I lost my token. |
| f1:7 | אין לי כוח | I can’t be bothered | I have no strength. |
| f1:8 | דווקא | specifically; on purpose; actually | Exactly |
| f1:9 | תכלס | to be frank; bottom line | All right. |
| f2:0 | בראשית | in the beginning | Genesis |
| f2:4 | עין תחת עין | an eye for an eye | tit for tat |
| f2:8 | דרך ארץ | good manners; decency | Derech Eretz |
| f2:9 | תיקון עולם | repairing the world | Tikun Olam (Repair of the World) |
| f3:6 | אין זה מובן מאליו. | That is not self-evident. | This is not obvious. |
| wk1:2 | צות | team | crew |
| wk2:3 | משרה | position; post | job |
| wk2:7 | שכר | pay; salary | wage |
| fm1:7 | אני מתגעגע אליך. | I miss you. (a man to a man) | I am stuttering to you. |
| fa1:2 | אמן | amen | artist |
| fa1:6 | נרות שבת | Shabbat candles | Sabbath lights |
| fa1:8 | חלה | challah | Sick |
| fa1:9 | קדוש | kiddush; the blessing over wine | holy |
| fa2:3 | פרשה | weekly Torah portion | affair |
| fa2:6 | בניין | verb pattern | Building |
| fa2:8 | פירוש | commentary; explanation | Interpretation |
| mv1:7 | תור | queue; appointment | turn |
| mv2:0 | אולפן | intensive Hebrew course | studio |
| mv2:1 | עולה חדש | new immigrant (male) | newcomer |
| cu1:6 | כתוביות | subtitles | Writings |
| cu1:8 | הופעה | concert; performance | appearance |
| cu2:5 | דוגרי | straight talk | forthright |
| cu2:6 | חוצפה | chutzpah; audacity | gall |
| cu2:8 | לא נורא. | No big deal. | Not bad. |

## de (80)

| item | Hebrew | course | Google |
|---|---|---|---|
| a1:7 | סליחה | Entschuldigung | Vergebung |
| a1:9 | להתראות | Bis dann; auf Wiedersehen | Um anzugeben |
| a2:8 | נעים מאוד. | Freut mich. | Sehr angenehm. |
| a4:0 | אמא | Mama | Mutter |
| a4:1 | אבא | Papa | Vater |
| a5:0 | איפה התחנה? | Wo ist der Bahnhof? | Wo befinden sich die Parkplätze? |
| a5:6 | שדה תעופה | Flughafen | Luftfahrtbereich |
| b1:5 | מדה | Größe | Filmmaterial |
| b1:7 | קפה | Kasse | Kaffee |
| b1:8 | מבצע | Angebot; Sonderaktion | Betrieb |
| b2:1 | ארוחת בקר | Frühstück | Morgenruhe |
| b3:0 | מזג אוויר | Wetter | Klimaanlage |
| b3:6 | חרף | Winter | trotz |
| b4:6 | כואב לי הראש. | Ich habe Kopfschmerzen. | Mir tut der Kopf weh. |
| b4:8 | תרופה | Medikament | Arzneimittel |
| c1:9 | קורות חיים | Lebenslauf | wieder aufnehmen |
| c2:5 | תחנה מרכזית | zentraler Busbahnhof | Hauptbahnhof |
| c2:6 | חופשה | Urlaub; Ferien | Freiheit |
| c3:5 | אני מסכים. | Ich bin einverstanden. (ein Mann spricht) | Ich stimme zu. |
| c3:8 | נמאס לי. | Ich habe die Nase voll. | Ich bin müde. |
| c3:9 | אכפת לי. | Es ist mir wichtig. | Ich kümmere mich. |
| c4:7 | כתבה | Artikel; Bericht | Geschichte |
| c5:1 | בכיף | gern; mit Vergnügen | Viel Spaß |
| c6:7 | חוף הים | der Strand | Küste |
| d1:0 | חברה | Gesellschaft; Firma | Unternehmen |
| d2:2 | בנוסף | außerdem | Zusätzlich |
| d2:3 | לעומת זאת | im Gegensatz dazu | Auf der anderen Seite |
| d2:8 | צריך להוכיח את זה. | Das muss bewiesen werden. | Du musst es beweisen. |
| d2:9 | לסיכום | zusammenfassend | Abschließend |
| d3:0 | ישיבה | Besprechung | treffen |
| d3:5 | מועד אחרון | Abgabetermin; Deadline | Frist |
| d4:0 | שבת | Schabbat; Samstag | Sabbat |
| d4:2 | יום כיפור | Versöhnungstag (Jom Kippur) | Jom Kippur |
| d4:3 | פסח | Pessach | Passah |
| d4:4 | חנוכה | Chanukka | Amtseinführung |
| d4:5 | סופגנייה | Berliner (Krapfen mit Marmelade) | Krapfen |
| e1:2 | בהחלט | auf jeden Fall | definitiv |
| e2:1 | הנדון | Betreff:; die vorliegende Angelegenheit | Das Thema |
| e2:2 | בכבוד רב | Mit freundlichen Grüßen | Mit großem Respekt |
| e3:6 | אלמלא | wäre nicht … gewesen | wenn es nicht |
| f1:0 | סבבה | cool; passt; okay | Gut |
| f1:3 | על הפנים | furchtbar; mies | Im Gesicht |
| f1:4 | חבל על הזמן | genial; spitze | Zeitverschwendung |
| f1:6 | ירד לי האסימון | der Groschen ist gefallen | Ich habe meine Wertmarke verloren. |
| f1:8 | דווקא | gerade; absichtlich; eigentlich | genau |
| f1:9 | תכלס | unterm Strich; mal ehrlich | In Ordnung. |
| f2:0 | בראשית | im Anfang | Genesis |
| f2:4 | עין תחת עין | Auge um Auge | wie du mir so ich dir |
| f2:8 | דרך ארץ | Anstand; gute Manieren | Derech Eretz |
| f2:9 | תיקון עולם | die Welt verbessern (Tikkun Olam) | Tikun Olam (Reparatur der Welt) |
| f3:6 | אין זה מובן מאליו. | Das ist nicht selbstverständlich. | Das ist nicht offensichtlich. |
| tr1:3 | אני אבוד. | Ich habe mich verlaufen. (ein Mann spricht) | Ich bin verloren. |
| wk1:2 | צות | Team | Crew |
| wk1:5 | פגישה | Meeting | treffen |
| wk1:6 | שעות עבודה | Arbeitszeiten | Geschäftszeiten |
| wk2:1 | מכתב מקדים | Anschreiben | Motivationsschreiben |
| wk2:3 | משרה | Stelle; Position | Arbeit |
| wk2:7 | שכר | Gehalt; Bezahlung | Lohn |
| fm1:0 | סבא | Opa | Großvater |
| fm1:1 | סבתא | Oma | Großmutter |
| fm1:7 | אני מתגעגע אליך. | Ich vermisse dich. (ein Mann zu einem Mann) | Ich stottere vor Ihnen. |
| fm2:4 | מה קורה? | Wie läuft’s? | Was ist los? |
| fa1:2 | אמן | Amen | Künstler |
| fa1:6 | נרות שבת | Schabbatkerzen | Sabbatlichter |
| fa1:8 | חלה | Challa (Zopfbrot) | Krank |
| fa1:9 | קדוש | Kiddusch; der Segen über den Wein | heilig |
| fa2:3 | פרשה | Wochenabschnitt der Tora | Affäre |
| fa2:6 | בניין | Verbstamm (Binjan) | Gebäude |
| fa2:8 | פירוש | Kommentar; Auslegung | Interpretation |
| mv1:0 | תעודת זהות | Personalausweis | Ausweis |
| mv1:7 | תור | Warteschlange; Termin | drehen |
| mv2:0 | אולפן | Hebräisch-Intensivkurs | Studio |
| mv2:1 | עולה חדש | Neueinwanderer | Neuling |
| mv2:4 | ארנונה | kommunale Grundsteuer (Arnona) | Vermögenssteuer |
| mv2:6 | ביטוח לאומי | Nationalversicherung (Bituach Leumi) | Sozialversicherung |
| cu1:6 | כתוביות | Untertitel | Schriften |
| cu1:8 | הופעה | Konzert; Auftritt | Aussehen |
| cu2:5 | דוגרי | Klartext; Direktheit | offen |
| cu2:6 | חוצפה | Chuzpe; Dreistigkeit | Galle |
| cu2:8 | לא נורא. | Nicht so schlimm. | Nicht schlecht. |

## es (78)

| item | Hebrew | course | Google |
|---|---|---|---|
| a1:1 | בקר טוב | Buenos días | Buen día |
| a1:8 | מה נשמע? | ¿Qué tal? ¿Cómo estás? | ¿Qué escuchamos? |
| a1:9 | להתראות | Hasta luego; adiós | Para presumir |
| a2:8 | נעים מאוד. | Mucho gusto. | Muy agradable. |
| a4:0 | אמא | mamá | madre |
| a4:1 | אבא | papá | padre |
| a5:1 | ימינה | a la derecha | bien |
| a5:3 | ישר | todo recto | derecho |
| a5:6 | שדה תעופה | aeropuerto | campo de la aviación |
| b1:3 | שקל | shéquel | siclo |
| b1:5 | מדה | talla | imágenes |
| b1:7 | קפה | caja (para pagar) | café |
| b1:8 | מבצע | oferta; rebajas | operación |
| b2:1 | ארוחת בקר | desayuno | Descanso matutino |
| b2:8 | כל יום | todos los días | Todo el día |
| b3:0 | מזג אוויר | el tiempo (clima) | Aire acondicionado |
| b3:1 | חם | caluroso; calor | caliente |
| b3:6 | חרף | invierno | a pesar de |
| b4:4 | רופא | médico | doctor |
| b4:8 | תרופה | medicamento | droga |
| b5:3 | בשבוע הבא | la semana que viene | El sábado próximo |
| c1:2 | מורה | profesor; profesora | maestro |
| c1:3 | סטודנט | estudiante (hombre) | alumno |
| c1:8 | משכורת | sueldo | salario |
| c1:9 | קורות חיים | currículum | reanudar |
| c2:6 | חופשה | vacaciones | libertad |
| c4:7 | כתבה | artículo; reportaje | historia |
| c5:1 | בכיף | con gusto; encantado | Divertirse |
| c5:2 | לצערי, לא אוכל. | Lo siento, no podré. | Lamentablemente, no puedo. |
| c6:0 | תחביב | afición | pasatiempo |
| d1:0 | חברה | sociedad; empresa | compañía |
| d2:3 | לעומת זאת | en cambio | Por otro lado |
| d3:1 | מנהל | gerente; jefe | gestión |
| d4:2 | יום כיפור | Día del Perdón (Yom Kipur) | Yom Kippur |
| d4:3 | פסח | Pésaj (Pascua judía) | Pascua |
| d4:4 | חנוכה | Janucá | inauguración |
| d4:5 | סופגנייה | buñuelo relleno de mermelada | Rosquilla |
| e1:0 | אולי | quizás | tal vez |
| e2:0 | לכבוד | A la atención de (encabezado de una carta formal) | en honor de |
| e2:2 | בכבוד רב | Atentamente | Con gran respeto |
| e3:6 | אלמלא | de no ser por | si no fuera por |
| f1:3 | על הפנים | fatal; horrible | En la cara |
| f1:4 | חבל על הזמן | increíble; de lo mejor | Una pérdida de tiempo |
| f1:6 | ירד לי האסימון | caer en la cuenta | Perdí mi ficha. |
| f1:8 | דווקא | precisamente; a propósito; en realidad | Exactamente |
| f1:9 | תכלס | en resumen; sin rodeos | Está bien. |
| f2:0 | בראשית | en el principio | Génesis |
| f2:4 | עין תחת עין | ojo por ojo | tal para cual |
| f2:8 | דרך ארץ | buenos modales; decencia | Derech Eretz |
| f2:9 | תיקון עולם | reparar el mundo | Tikun Olam (Reparación del Mundo) |
| f3:6 | אין זה מובן מאליו. | Eso no es evidente. | Esto no es obvio. |
| wk1:2 | צות | equipo | multitud |
| wk1:3 | מחשב | ordenador | computadora |
| wk1:9 | סליחה על האחור. | Perdón por el retraso. | Pido disculpas por la demora. |
| wk2:3 | משרה | puesto | trabajo |
| fm1:6 | אני אוהב אותך. | Te quiero. (un hombre a un hombre) | Te amo. |
| fm1:7 | אני מתגעגע אליך. | Te echo de menos. (un hombre a un hombre) | Estoy tartamudeando al hablar contigo. |
| fm2:0 | מזל טוב! | ¡Enhorabuena! | ¡Felicidades! |
| fm2:4 | מה קורה? | ¿Qué tal va todo? | ¿Qué está sucediendo? |
| fa1:1 | ברוך | bendito | bendecido |
| fa1:2 | אמן | amén | artista |
| fa1:6 | נרות שבת | velas de Shabat | luces del Sabbat |
| fa1:8 | חלה | jalá (pan trenzado) | Enfermo |
| fa1:9 | קדוש | kidush; la bendición sobre el vino | santo |
| fa2:3 | פרשה | porción semanal de la Torá | amorío |
| fa2:6 | בניין | patrón verbal | Edificio |
| fa2:8 | פירוש | comentario; explicación | Interpretación |
| mv1:3 | דירה | piso; apartamento | departamento |
| mv1:6 | קופת חולים | mutua de salud | seguro médico |
| mv1:7 | תור | cola; cita | doblar |
| mv2:0 | אולפן | curso intensivo de hebreo | estudio |
| mv2:1 | עולה חדש | nuevo inmigrante (hombre) | recién llegado |
| mv2:3 | אשרה | visado | visa |
| mv2:8 | מה צריך להביא? | ¿Qué hay que traer? | ¿Qué debo llevar? |
| cu1:6 | כתוביות | subtítulos | Escritos |
| cu1:8 | הופעה | concierto; actuación | apariencia |
| cu2:5 | דוגרי | hablar sin rodeos | directo |
| cu2:6 | חוצפה | jutspá; descaro | hiel |

## fr (68)

| item | Hebrew | course | Google |
|---|---|---|---|
| a1:2 | ערב טוב | Bonsoir | Bonne soirée |
| a1:8 | מה נשמע? | Ça va ? Quoi de neuf ? | Qu'avons-nous entendu ? |
| a1:9 | להתראות | À bientôt ; au revoir | Pour se montrer |
| a2:6 | מה שמך? | Comment tu t’appelles ? (à un homme) | Quel est ton nom? |
| a2:8 | נעים מאוד. | Enchanté. | Très agréable. |
| a4:0 | אמא | maman | mère |
| a4:1 | אבא | papa | père |
| a5:0 | איפה התחנה? | Où est la gare ? | Où se trouve le parking ? |
| a5:5 | רכבת | train | former |
| a5:6 | שדה תעופה | aéroport | domaine de l'aviation |
| b1:5 | מדה | taille | images |
| b1:7 | קפה | caisse | café |
| b1:8 | מבצע | promotion ; soldes | opération |
| b2:1 | ארוחת בקר | petit-déjeuner | Repos du matin |
| b2:8 | כל יום | tous les jours | Toute la journée |
| b3:0 | מזג אוויר | météo ; temps | Climatisation |
| b3:6 | חרף | hiver | malgré |
| c2:6 | חופשה | vacances | liberté |
| c3:8 | נמאס לי. | J’en ai marre. | Je suis fatigué. |
| c3:9 | אכפת לי. | Ça compte pour moi. | Je m'en soucie. |
| c4:6 | חדשות | actualités ; informations | nouvelles |
| c4:7 | כתבה | article ; reportage | histoire |
| c5:1 | בכיף | avec plaisir | Amusez-vous |
| c6:7 | חוף הים | la plage | bord de la mer |
| d2:3 | לעומת זאת | en revanche | D'autre part |
| d3:1 | מנהל | directeur ; responsable | gestion |
| d4:0 | שבת | shabbat ; samedi | Sabbat |
| d4:2 | יום כיפור | le Grand Pardon (Yom Kippour) | Yom Kippour |
| d4:4 | חנוכה | Hanoukka | inauguration |
| d4:5 | סופגנייה | beignet à la confiture | Donut |
| d4:6 | חג שמח! | Bonne fête ! | Joyeuses fêtes ! |
| e1:3 | לא בהכרח | pas forcément | Pas nécessairement |
| e2:0 | לכבוד | À l’attention de (en-tête d’une lettre formelle) | en l'honneur de |
| e2:2 | בכבוד רב | Veuillez agréer mes salutations distinguées | Avec tout mon respect |
| f1:2 | אין מצב | pas question ; impossible | Certainement pas |
| f1:3 | על הפנים | nul ; horrible | Sur le visage |
| f1:4 | חבל על הזמן | génial ; top | Une perte de temps |
| f1:6 | ירד לי האסימון | le déclic s’est fait | J'ai perdu mon jeton. |
| f1:7 | אין לי כוח | j’ai la flemme | Je n'ai plus de force. |
| f1:8 | דווקא | justement ; exprès ; en fait | Exactement |
| f1:9 | תכלס | concrètement ; pour faire court | D'accord. |
| f2:0 | בראשית | au commencement | Genèse |
| f2:8 | דרך ארץ | politesse ; savoir-vivre | Derech Eretz |
| f2:9 | תיקון עולם | réparation du monde | Tikoun Olam (Réparation du monde) |
| f3:6 | אין זה מובן מאליו. | Cela ne va pas de soi. | Ce n'est pas évident. |
| tr1:6 | יש מקום פנוי? | Il y a une place libre ? | Y a-t-il un siège vacant ? |
| wk2:3 | משרה | poste | emploi |
| fm1:7 | אני מתגעגע אליך. | Tu me manques. (un homme à un homme) | Je bégaye devant vous. |
| fm1:9 | בוא לבקר. | Viens nous voir. (à un homme) | Venez nous rendre visite. |
| fm2:4 | מה קורה? | Comment ça va ? | Que se passe-t-il? |
| fa1:2 | אמן | amen | artiste |
| fa1:6 | נרות שבת | bougies de shabbat | lumières du sabbat |
| fa1:8 | חלה | hallah (pain tressé) | Malade |
| fa1:9 | קדוש | kiddouch ; la bénédiction sur le vin | saint |
| fa2:3 | פרשה | section hebdomadaire de la Torah (paracha) | affaire |
| fa2:6 | בניין | schème verbal | Bâtiment |
| fa2:8 | פירוש | commentaire ; explication | Interprétation |
| mv1:2 | דואר | poste ; courrier | mail |
| mv1:5 | שכר דירה | loyer | louer |
| mv1:7 | תור | file d’attente ; rendez-vous | tourner |
| mv2:0 | אולפן | cours intensif d’hébreu | studio |
| mv2:4 | ארנונה | taxe d’habitation municipale | impôt foncier |
| mv2:6 | ביטוח לאומי | Sécurité sociale (Bitouah Léoumi) | Assurance nationale |
| cu1:6 | כתוביות | sous-titres | Écrits |
| cu1:8 | הופעה | concert ; spectacle | apparence |
| cu2:6 | חוצפה | houtspa ; culot | fiel |
| cu2:7 | יהיה בסדר. | Ça va aller. | Tout ira bien. |
| cu2:8 | לא נורא. | Ce n’est pas grave. | Pas mal. |

## pt (69)

| item | Hebrew | course | Google |
|---|---|---|---|
| a1:7 | סליחה | Desculpe; com licença | perdão |
| a1:8 | מה נשמע? | E aí? Tudo bem? | O que ouvimos? |
| a1:9 | להתראות | Até logo; tchau | Para se exibir |
| a3:7 | טעים | gostoso | saboroso |
| a4:0 | אמא | mamãe | mãe |
| a4:1 | אבא | papai | pai |
| a5:1 | ימינה | à direita | certo |
| a5:3 | ישר | em frente | direto |
| a5:6 | שדה תעופה | aeroporto | Campo da aviação |
| b1:5 | מדה | tamanho | imagens de vídeo |
| b1:7 | קפה | caixa (para pagar) | café |
| b1:8 | מבצע | promoção; liquidação | operação |
| b2:1 | ארוחת בקר | café da manhã | Descanso matinal |
| b3:0 | מזג אוויר | tempo (clima) | Ar condicionado |
| b3:6 | חרף | inverno | apesar de |
| b4:4 | רופא | médico | doutor |
| b4:8 | תרופה | remédio | medicamento |
| b5:3 | בשבוע הבא | na semana que vem | Próximo sábado |
| b5:6 | למדתי עברית. | Estudei hebraico. | Eu sou hebreu. |
| c1:9 | קורות חיים | currículo | retomar |
| c2:1 | כרטיס טיסה | passagem aérea | Bilhete aéreo |
| c2:6 | חופשה | férias | liberdade |
| c4:7 | כתבה | matéria; reportagem | história |
| c5:1 | בכיף | com prazer; claro | Divirta-se |
| c6:0 | תחביב | hobby | passatempo |
| c6:7 | חוף הים | a praia | beira-mar |
| c6:8 | קונצרט | show | concerto |
| d2:4 | למרות שהוא צודק | embora ele tenha razão | Mesmo que ele esteja certo |
| d4:2 | יום כיפור | Dia do Perdão (Yom Kipur) | Yom Kippur |
| d4:3 | פסח | Pessach (Páscoa judaica) | Páscoa |
| d4:4 | חנוכה | Chanucá | inauguração |
| d4:5 | סופגנייה | sonho recheado de geleia | Rosquinha |
| e1:5 | במידה מסוימת | até certo ponto | Em certa medida |
| e1:9 | בקושי | mal; a duras penas | por muito pouco |
| e2:2 | בכבוד רב | Atenciosamente | Com o máximo respeito. |
| e3:7 | אפילו אם | mesmo que | Ainda que |
| f1:2 | אין מצב | de jeito nenhum | Sem chance |
| f1:3 | על הפנים | péssimo; horrível | No rosto |
| f1:4 | חבל על הזמן | incrível; top | Uma perda de tempo |
| f1:8 | דווקא | justamente; de propósito; na verdade | Exatamente |
| f1:9 | תכלס | resumindo; papo reto | Tudo bem. |
| f2:0 | בראשית | no princípio | Gênese |
| f2:8 | דרך ארץ | boas maneiras; decência | Derech Eretz |
| f2:9 | תיקון עולם | consertar o mundo | Tikun Olam (Reparação do Mundo) |
| wk2:3 | משרה | vaga; cargo | trabalho |
| fm1:0 | סבא | vovô | avô |
| fm1:1 | סבתא | vovó | avó |
| fm1:7 | אני מתגעגע אליך. | Sinto sua falta. (um homem para um homem) | Estou gaguejando para você. |
| fm2:4 | מה קורה? | Como vão as coisas? | O que está acontecendo? |
| fa1:1 | ברוך | bendito | abençoado |
| fa1:2 | אמן | amém | artista |
| fa1:6 | נרות שבת | velas de shabat | Luzes do Sabá |
| fa1:8 | חלה | chalá (pão trançado) | Doente |
| fa1:9 | קדוש | kidush; a bênção sobre o vinho | sagrado |
| fa2:3 | פרשה | porção semanal da Torá | assunto |
| fa2:4 | פסוק | versículo | verso |
| fa2:6 | בניין | padrão verbal | Prédio |
| fa2:8 | פירוש | comentário; explicação | Interpretação |
| mv1:7 | תור | fila; consulta marcada | vez |
| mv2:0 | אולפן | curso intensivo de hebraico | estúdio |
| mv2:1 | עולה חדש | novo imigrante | recém-chegado |
| mv2:3 | אשרה | visto | Visa |
| mv2:4 | ארנונה | IPTU (imposto municipal sobre imóveis) | imposto predial |
| mv2:6 | ביטוח לאומי | Previdência Social (Bituach Leumi) | Seguro Nacional |
| cu1:6 | כתוביות | legendas | Escritos |
| cu1:8 | הופעה | show; apresentação | aparência |
| cu2:3 | חומוס | homus | Hummus |
| cu2:5 | דוגרי | franqueza; papo reto | franco |
| cu2:6 | חוצפה | chutzpá; atrevimento | bílis |

## ru (76)

| item | Hebrew | course | Google |
|---|---|---|---|
| a1:7 | סליחה | Извини; простите | прощение |
| a1:8 | מה נשמע? | Как дела? Что слышно? | Что мы услышали? |
| a1:9 | להתראות | До встречи; пока | Чтобы похвастаться |
| a3:5 | אני רוצה מים. | Я хочу воды. (говорит мужчина) | Мне нужна вода. |
| a4:0 | אמא | мама | мать |
| a4:1 | אבא | папа | отец |
| a5:1 | ימינה | направо | верно |
| a5:2 | שמאלה | налево | Слева |
| a5:5 | רכבת | поезд | тренироваться |
| a5:6 | שדה תעופה | аэропорт | Авиационная сфера |
| a5:7 | מלון | гостиница | отель |
| b1:5 | מדה | размер | отснятый материал |
| b1:7 | קפה | касса | кофе |
| b1:8 | מבצע | распродажа; акция | операция |
| b2:1 | ארוחת בקר | завтрак | Утренний отдых |
| b2:9 | אני מתקלח בבקר. | Я принимаю душ утром. (говорит мужчина) | Я промокаю по утрам. |
| b3:0 | מזג אוויר | погода | Кондиционер |
| b3:6 | חרף | зима | несмотря на |
| b4:3 | בטן | живот | желудок |
| b5:6 | למדתי עברית. | Я учил иврит. | Я еврей. |
| b5:8 | מה עשית אתמול? | Что ты делал вчера? (мужчине) | Что ты сделал, Этмол? |
| c2:1 | כרטיס טיסה | билет на самолёт | авиабилет |
| c2:6 | חופשה | отпуск; каникулы | свобода |
| c3:0 | אני שמח. | Я рад. (говорит мужчина) | Я счастлив. |
| c3:2 | אני מתרגש. | Я волнуюсь; я тронут. (говорит мужчина) | Я взволнован. |
| c3:8 | נמאס לי. | Мне надоело. | Я устал. |
| c4:7 | כתבה | статья; репортаж | история |
| c5:1 | בכיף | с удовольствием | Веселиться |
| c5:3 | אפשר לדחות? | Можно перенести? | Могу ли я отложить? |
| c6:7 | חוף הים | пляж | приморский |
| d2:3 | לעומת זאת | напротив; зато | С другой стороны |
| d3:0 | ישיבה | совещание | встреча |
| d3:1 | מנהל | руководитель | управление |
| d4:2 | יום כיפור | Судный день (Йом Кипур) | Йом Киппур |
| d4:4 | חנוכה | Ханука | инаугурация |
| d4:7 | ארוחת שבת | субботний ужин | Шаббатняя трапеза |
| e1:0 | אולי | может быть | возможно |
| e1:2 | בהחלט | безусловно | определенно |
| e1:5 | במידה מסוימת | в определённой мере | В некоторой степени |
| e2:0 | לכבוד | Кому (обращение в официальном письме) | в честь |
| e2:8 | תוקף | срок действия; сила (закона) | достоверность |
| f1:0 | סבבה | класс; ладно; окей | Хороший |
| f1:3 | על הפנים | ужасно; отвратительно | На лице |
| f1:4 | חבל על הזמן | потрясающе; высший класс | Пустая трата времени |
| f1:6 | ירד לי האסימון | до меня дошло | Я потерял свой жетон. |
| f1:8 | דווקא | именно; назло; как раз | Точно |
| f1:9 | תכלס | короче; по сути | Все в порядке. |
| f2:0 | בראשית | в начале | Бытие |
| f2:6 | שמע ישראל | Слушай, Израиль | Шема Исраэль |
| f2:8 | דרך ארץ | вежливость; порядочность | Дерех Эрец |
| f2:9 | תיקון עולם | исправление мира | Тикун Олам (Восстановление мира) |
| f3:6 | אין זה מובן מאליו. | Это не само собой разумеется. | Это неочевидно. |
| wk1:2 | צות | команда | экипаж |
| wk2:3 | משרה | должность; вакансия | работа |
| wk2:7 | שכר | зарплата; оплата | заработная плата |
| fm1:7 | אני מתגעגע אליך. | Я по тебе скучаю. (мужчина мужчине) | Я заикаюсь. |
| fm2:4 | מה קורה? | Как дела? | Что происходит? |
| fa1:2 | אמן | аминь | художник |
| fa1:8 | חלה | хала | Больной |
| fa1:9 | קדוש | кидуш; благословение над вином | святой |
| fa2:3 | פרשה | недельная глава Торы | роман |
| fa2:6 | בניין | глагольная модель (биньян) | Здание |
| fa2:8 | פירוש | комментарий; толкование | Интерпретация |
| fa2:9 | לימוד | изучение; учёба | Изучать |
| mv1:6 | קופת חולים | больничная касса | Медицинское страхование |
| mv1:7 | תור | очередь; запись на приём | повернуть |
| mv2:0 | אולפן | интенсивный курс иврита | студия |
| mv2:1 | עולה חדש | новый репатриант | новичок |
| mv2:4 | ארנונה | арнона (муниципальный налог на жильё) | налог на имущество |
| mv2:6 | ביטוח לאומי | Битуах леуми (Институт национального страхования) | Национальное страхование |
| cu1:3 | קולנוע | кинотеатр | кино |
| cu1:5 | סדרה | сериал | ряд |
| cu1:6 | כתוביות | субтитры | Сочинения |
| cu1:8 | הופעה | концерт; выступление | появление |
| cu2:6 | חוצפה | хуцпа; наглость | желчный |
| cu2:8 | לא נורא. | Ничего страшного. | Неплохо. |
