/* DOMANDE — Lingua inglese
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'ING-0001',            // unico e per sempre: prefisso ING + numero progressivo
     testo: 'Testo della domanda',
     opzioni: ['Risposta A', 'Risposta B', 'Risposta C', 'Risposta D'],
     esatta: 0,                 // posizione della risposta giusta: 0 = prima, 1 = seconda...
     spiegazione: 'Perché la risposta è giusta (facoltativa ma consigliata)',
     argomento: 'sottoargomento',   // facoltativo
     livello: 1,                    // facoltativo: 1 facile, 2 media, 3 difficile
     concorsi: ['gdf-allievi-finanzieri'], // facoltativo: SOLO per questi concorsi
     ordineFisso: true              // facoltativo: non mescolare le opzioni (es. "tutte le precedenti")
   },

   Le opzioni vengono mescolate da sole a ogni quiz.
   Non cancellare mai una domanda già pubblicata cambiandone l'id:
   se è sbagliata, correggila tenendo lo stesso id. */
SPC.domande('inglese', [

  // ===== Blocco 1 (ING-0001 – ING-0050) =====
  {
    id: "ING-0001", argomento: "to be", livello: 1,
    testo: "Completa: «She ___ a teacher.»",
    opzioni: ["be", "are", "am", "is"],
    esatta: 3,
    spiegazione: "Con he, she, it il verbo to be al presente è «is». «Am» va con I, «are» con you, we, they."
  },
  {
    id: "ING-0002", argomento: "to be", livello: 1,
    testo: "Completa: «They ___ at home now.»",
    opzioni: ["be", "am", "is", "are"],
    esatta: 3,
    spiegazione: "Con they si usa «are»: they are."
  },
  {
    id: "ING-0003", argomento: "to be", livello: 1,
    testo: "Completa: «I ___ twenty years old.»",
    opzioni: ["is", "have", "am", "are"],
    esatta: 2,
    spiegazione: "In inglese l'età si dice con il verbo essere: I am twenty (years old). Non si usa «have», come invece in italiano («ho vent'anni»)."
  },
  {
    id: "ING-0004", argomento: "to have", livello: 1,
    testo: "Completa: «He ___ two brothers.»",
    opzioni: ["have", "has", "haves", "is"],
    esatta: 1,
    spiegazione: "Con he, she, it il verbo to have diventa «has»."
  },
  {
    id: "ING-0005", argomento: "to be", livello: 2,
    testo: "Qual è la forma negativa corretta di «You are tired»?",
    opzioni: ["You don't are tired.", "You aren't tired.", "You isn't tired.", "You not are tired."],
    esatta: 1,
    spiegazione: "Con il verbo to be la negazione si fa aggiungendo «not» dopo il verbo: you are not, abbreviato you aren't."
  },
  {
    id: "ING-0006", argomento: "there is", livello: 1,
    testo: "Completa: «There ___ three books on the table.»",
    opzioni: ["is", "are", "has", "be"],
    esatta: 1,
    spiegazione: "«There is» si usa con il singolare, «there are» con il plurale: three books è plurale."
  },
  {
    id: "ING-0007", argomento: "present simple", livello: 1,
    testo: "Completa: «My father ___ in a bank.»",
    opzioni: ["works", "working", "work", "is work"],
    esatta: 0,
    spiegazione: "Al present simple, con he, she, it il verbo prende la -s: my father works."
  },
  {
    id: "ING-0008", argomento: "present simple", livello: 2,
    testo: "Qual è la forma interrogativa corretta?",
    opzioni: ["Are you speak English?", "You speak English?", "Do you speak English?", "Speak you English?"],
    esatta: 2,
    spiegazione: "Al present simple le domande si fanno con l'ausiliare do (does con he, she, it): Do you speak English?"
  },
  {
    id: "ING-0009", argomento: "present simple", livello: 2,
    testo: "Completa: «She ___ like coffee.»",
    opzioni: ["don't", "isn't", "doesn't", "not"],
    esatta: 2,
    spiegazione: "La negazione del present simple con he, she, it si fa con doesn't + verbo base: she doesn't like."
  },
  {
    id: "ING-0010", argomento: "present continuous", livello: 2,
    testo: "Completa: «Look! It ___.»",
    opzioni: ["rains", "raining", "rain", "is raining"],
    esatta: 3,
    spiegazione: "Per un'azione che sta accadendo adesso si usa il present continuous: to be + verbo in -ing."
  },
  {
    id: "ING-0011", argomento: "present simple", livello: 2,
    testo: "Quale frase indica un'abitudine?",
    opzioni: ["I got up at seven yesterday.", "I am getting up now.", "I will get up at seven tomorrow.", "I usually get up at seven."],
    esatta: 3,
    spiegazione: "Le abitudini si esprimono con il present simple, spesso con avverbi di frequenza come usually, always, often."
  },
  {
    id: "ING-0012", argomento: "past simple", livello: 1,
    testo: "Qual è il passato (past simple) del verbo «to go»?",
    opzioni: ["gone", "going", "went", "goed"],
    esatta: 2,
    spiegazione: "To go è irregolare: go, went, gone. «Gone» è il participio passato."
  },
  {
    id: "ING-0013", argomento: "past simple", livello: 1,
    testo: "Qual è il passato (past simple) del verbo «to see»?",
    opzioni: ["seed", "sawed", "saw", "seen"],
    esatta: 2,
    spiegazione: "To see è irregolare: see, saw, seen."
  },
  {
    id: "ING-0014", argomento: "past simple", livello: 2,
    testo: "Completa: «Yesterday I ___ a letter to my friend.»",
    opzioni: ["wrote", "written", "writed", "write"],
    esatta: 0,
    spiegazione: "Yesterday indica un momento finito nel passato, quindi si usa il past simple. To write è irregolare: write, wrote, written."
  },
  {
    id: "ING-0015", argomento: "past simple", livello: 2,
    testo: "Completa: «___ you see the match last night?»",
    opzioni: ["Were", "Have", "Do", "Did"],
    esatta: 3,
    spiegazione: "Le domande al past simple si fanno con did + verbo base: Did you see...?"
  },
  {
    id: "ING-0016", argomento: "past simple", livello: 2,
    testo: "Qual è la forma negativa corretta di «She bought a car»?",
    opzioni: ["She doesn't bought a car.", "She not bought a car.", "She didn't bought a car.", "She didn't buy a car."],
    esatta: 3,
    spiegazione: "Dopo didn't il verbo torna alla forma base: didn't buy, non didn't bought."
  },
  {
    id: "ING-0017", argomento: "present perfect", livello: 3,
    testo: "Completa: «I ___ never ___ to London.»",
    opzioni: ["did / go", "has / be", "am / gone", "have / been"],
    esatta: 3,
    spiegazione: "Per le esperienze di vita, senza un momento preciso, si usa il present perfect: have + participio passato (been)."
  },
  {
    id: "ING-0018", argomento: "present perfect", livello: 3,
    testo: "Quale frase è corretta?",
    opzioni: ["I am living here since 2015.", "I have lived here since 2015.", "I lived here since 2015.", "I live here since 2015."],
    esatta: 1,
    spiegazione: "Con «since» (da quando) per un'azione iniziata nel passato che continua oggi si usa il present perfect."
  },
  {
    id: "ING-0019", argomento: "futuro", livello: 2,
    testo: "Completa: «Tomorrow we ___ visit our grandparents.»",
    opzioni: ["was", "did", "are", "will"],
    esatta: 3,
    spiegazione: "Will + verbo base esprime il futuro: we will visit."
  },
  {
    id: "ING-0020", argomento: "futuro", livello: 2,
    testo: "Quale frase esprime un'intenzione già decisa per il futuro?",
    opzioni: ["I'm going to buy a new phone.", "I buy a new phone yesterday.", "I bought a new phone.", "I have bought a new phone."],
    esatta: 0,
    spiegazione: "«To be going to» + verbo si usa per i progetti e le intenzioni già decise."
  },
  {
    id: "ING-0021", argomento: "verbi modali", livello: 2,
    testo: "Quale verbo esprime un obbligo?",
    opzioni: ["may", "might", "must", "can"],
    esatta: 2,
    spiegazione: "Must indica un obbligo o una forte necessità: You must wear a seatbelt. Can indica capacità o permesso, may e might possibilità."
  },
  {
    id: "ING-0022", argomento: "verbi modali", livello: 1,
    testo: "Completa: «___ you help me, please?»",
    opzioni: ["Can", "Have", "Are", "Is"],
    esatta: 0,
    spiegazione: "Per chiedere un favore si usa can (o, più cortese, could): Can you help me?"
  },
  {
    id: "ING-0023", argomento: "verbi modali", livello: 2,
    testo: "Che cosa significa «You shouldn't smoke»?",
    opzioni: ["Non hai fumato", "Non vuoi fumare", "Non dovresti fumare", "Non puoi fumare mai"],
    esatta: 2,
    spiegazione: "Should esprime un consiglio: you shouldn't = non dovresti."
  },
  {
    id: "ING-0024", argomento: "articoli", livello: 1,
    testo: "Completa: «I eat ___ apple every day.»",
    opzioni: ["some", "any", "a", "an"],
    esatta: 3,
    spiegazione: "Davanti a una parola che inizia con un suono vocalico si usa «an»: an apple."
  },
  {
    id: "ING-0025", argomento: "articoli", livello: 2,
    testo: "Completa: «She is ___ university student.»",
    opzioni: ["—", "a", "an", "any"],
    esatta: 1,
    spiegazione: "University inizia con il suono «iu» (consonantico), quindi si usa «a»: a university. Conta il suono, non la lettera."
  },
  {
    id: "ING-0026", argomento: "plurali", livello: 1,
    testo: "Qual è il plurale di «child»?",
    opzioni: ["childes", "children", "childs", "childrens"],
    esatta: 1,
    spiegazione: "Child ha il plurale irregolare children."
  },
  {
    id: "ING-0027", argomento: "plurali", livello: 1,
    testo: "Qual è il plurale di «woman»?",
    opzioni: ["womanes", "womens", "womans", "women"],
    esatta: 3,
    spiegazione: "Woman ha il plurale irregolare women, come man e men."
  },
  {
    id: "ING-0028", argomento: "plurali", livello: 2,
    testo: "Qual è il plurale di «city»?",
    opzioni: ["cityies", "cities", "cityes", "citys"],
    esatta: 1,
    spiegazione: "I nomi che finiscono in consonante + y al plurale cambiano la y in -ies: city, cities."
  },
  {
    id: "ING-0029", argomento: "pronomi", livello: 1,
    testo: "Completa: «This is my sister. ___ name is Anna.»",
    opzioni: ["His", "She", "Their", "Her"],
    esatta: 3,
    spiegazione: "Per indicare che il nome appartiene a una persona femminile si usa l'aggettivo possessivo «her»."
  },
  {
    id: "ING-0030", argomento: "pronomi", livello: 2,
    testo: "Completa: «Can you give ___ the keys, please?»",
    opzioni: ["my", "mine", "me", "I"],
    esatta: 2,
    spiegazione: "Dopo un verbo, come complemento, si usa il pronome «me». «I» è soggetto, «my» possessivo, «mine» pronome possessivo."
  },
  {
    id: "ING-0031", argomento: "pronomi", livello: 2,
    testo: "Completa: «This book isn't mine, it's ___.»",
    opzioni: ["you", "yourself", "yours", "your"],
    esatta: 2,
    spiegazione: "«Yours» è il pronome possessivo (il tuo) e sta da solo, senza nome dopo. «Your» è l'aggettivo e vuole un nome: your book."
  },
  {
    id: "ING-0032", argomento: "preposizioni", livello: 1,
    testo: "Completa: «My birthday is ___ May.»",
    opzioni: ["in", "to", "on", "at"],
    esatta: 0,
    spiegazione: "Con mesi, anni e stagioni si usa «in»: in May, in 2027, in summer."
  },
  {
    id: "ING-0033", argomento: "preposizioni", livello: 2,
    testo: "Completa: «The meeting is ___ Monday.»",
    opzioni: ["to", "at", "on", "in"],
    esatta: 2,
    spiegazione: "Con i giorni della settimana e le date si usa «on»: on Monday, on 5 June."
  },
  {
    id: "ING-0034", argomento: "preposizioni", livello: 2,
    testo: "Completa: «The train leaves ___ 8 o'clock.»",
    opzioni: ["on", "for", "in", "at"],
    esatta: 3,
    spiegazione: "Con gli orari si usa «at»: at 8 o'clock, at noon."
  },
  {
    id: "ING-0035", argomento: "comparativi", livello: 2,
    testo: "Completa: «Rome is ___ than Florence.»",
    opzioni: ["more big", "bigger", "biggest", "big"],
    esatta: 1,
    spiegazione: "Gli aggettivi corti formano il comparativo con -er; big raddoppia la g: bigger than."
  },
  {
    id: "ING-0036", argomento: "comparativi", livello: 2,
    testo: "Qual è il superlativo di «good»?",
    opzioni: ["the better", "the best", "the goodest", "the most good"],
    esatta: 1,
    spiegazione: "Good è irregolare: good, better, the best."
  },
  {
    id: "ING-0037", argomento: "comparativi", livello: 2,
    testo: "Completa: «This exercise is ___ difficult than the first one.»",
    opzioni: ["most", "more", "very", "much"],
    esatta: 1,
    spiegazione: "Con gli aggettivi lunghi il comparativo si forma con more: more difficult than."
  },
  {
    id: "ING-0038", argomento: "domande", livello: 1,
    testo: "Quale parola si usa per chiedere «dove»?",
    opzioni: ["When", "Who", "Why", "Where"],
    esatta: 3,
    spiegazione: "Where = dove, when = quando, who = chi, why = perché."
  },
  {
    id: "ING-0039", argomento: "domande", livello: 1,
    testo: "Che cosa significa «How old are you?»",
    opzioni: ["Quanti anni hai?", "Come ti chiami?", "Da dove vieni?", "Come stai?"],
    esatta: 0,
    spiegazione: "How old are you? chiede l'età. «Come stai?» si dice How are you?"
  },
  {
    id: "ING-0040", argomento: "domande", livello: 2,
    testo: "Che cosa significa «How much is it?»",
    opzioni: ["Quanti sono?", "Quanto costa?", "Quanto dura?", "Com'è?"],
    esatta: 1,
    spiegazione: "How much is it? si usa per chiedere il prezzo."
  },
  {
    id: "ING-0041", argomento: "lessico", livello: 1,
    testo: "Come si dice «biblioteca» in inglese?",
    opzioni: ["librarian", "library", "bookshop", "bookcase"],
    esatta: 1,
    spiegazione: "Library è un «falso amico»: significa biblioteca, non libreria. La libreria (negozio) è bookshop, il bibliotecario librarian."
  },
  {
    id: "ING-0042", argomento: "lessico", livello: 2,
    testo: "Che cosa significa l'inglese «actually»?",
    opzioni: ["Attivamente", "Attualmente", "In realtà", "Finalmente"],
    esatta: 2,
    spiegazione: "Actually è un falso amico: significa «in realtà, effettivamente». Attualmente si dice currently o at the moment."
  },
  {
    id: "ING-0043", argomento: "lessico", livello: 2,
    testo: "Che cosa significa l'inglese «sensible»?",
    opzioni: ["Sensibile", "Assennato, ragionevole", "Sensoriale", "Sensuale"],
    esatta: 1,
    spiegazione: "Sensible significa giudizioso, di buon senso. Sensibile in inglese si dice sensitive."
  },
  {
    id: "ING-0044", argomento: "lessico", livello: 1,
    testo: "Come si dice «mercoledì» in inglese?",
    opzioni: ["Tuesday", "Thursday", "Monday", "Wednesday"],
    esatta: 3,
    spiegazione: "Monday lunedì, Tuesday martedì, Wednesday mercoledì, Thursday giovedì."
  },
  {
    id: "ING-0045", argomento: "lessico", livello: 1,
    testo: "Qual è il contrario di «expensive»?",
    opzioni: ["rich", "large", "dear", "cheap"],
    esatta: 3,
    spiegazione: "Expensive significa costoso, il contrario è cheap, economico."
  },
  {
    id: "ING-0046", argomento: "lessico", livello: 1,
    testo: "Come si dice «poliziotto» in inglese?",
    opzioni: ["polite man", "politician", "police officer", "policy"],
    esatta: 2,
    spiegazione: "Police officer (o policeman) è il poliziotto. Policy significa linea politica o polizza, politician è un politico, polite significa educato."
  },
  {
    id: "ING-0047", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «to arrest»?",
    opzioni: ["Arrestare, mettere in stato di arresto", "Arrivare", "Riposare", "Fermarsi"],
    esatta: 0,
    spiegazione: "To arrest significa arrestare qualcuno. Fermarsi si dice to stop."
  },
  {
    id: "ING-0048", argomento: "lessico", livello: 2,
    testo: "Completa: «Can you turn ___ the light? It's too dark.»",
    opzioni: ["at", "in", "on", "off"],
    esatta: 2,
    spiegazione: "Turn on significa accendere, turn off spegnere. Se è buio, si chiede di accendere la luce."
  },
  {
    id: "ING-0049", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «I'm looking for my keys»?",
    opzioni: ["Ho trovato le mie chiavi", "Sto cercando le mie chiavi", "Sto guardando le mie chiavi", "Ho perso le mie chiavi"],
    esatta: 1,
    spiegazione: "To look for = cercare; to look at = guardare; to find = trovare; to lose = perdere."
  },
  {
    id: "ING-0050", argomento: "lessico", livello: 1,
    testo: "Quale frase si usa per scusarsi con qualcuno?",
    opzioni: ["I'm sorry.", "Excuse me, where is the station?", "Never mind.", "You're welcome."],
    esatta: 0,
    spiegazione: "«I'm sorry» si usa per scusarsi. «Excuse me» serve per attirare l'attenzione, «You're welcome» risponde a un grazie, «Never mind» significa «non importa»."
  },

  // ===== Blocco 2 (ING-0051 – ING-0080) =====
  {
    id: "ING-0051", argomento: "present simple", livello: 1,
    testo: "Completa la frase: «She ___ to work by bus every day.»",
    opzioni: ["go", "going", "gone", "goes"],
    esatta: 3,
    spiegazione: "Con he, she e it il present simple aggiunge -s o -es: she goes."
  },
  {
    id: "ING-0052", argomento: "present simple", livello: 2,
    testo: "Qual è la forma negativa corretta di «He plays football»?",
    opzioni: ["He don't play football", "He not plays football", "He doesn't plays football", "He doesn't play football"],
    esatta: 3,
    spiegazione: "Alla terza persona singolare si usa doesn't + verbo base, senza -s."
  },
  {
    id: "ING-0053", argomento: "present simple", livello: 2,
    testo: "Completa la domanda: «___ you like coffee?»",
    opzioni: ["Is", "Do", "Are", "Does"],
    esatta: 1,
    spiegazione: "Le domande al present simple si fanno con do (does per he, she, it): Do you like coffee?"
  },
  {
    id: "ING-0054", argomento: "present continuous", livello: 1,
    testo: "Completa la frase: «Look! It ___ raining.»",
    opzioni: ["does", "be", "is", "are"],
    esatta: 2,
    spiegazione: "Il present continuous si forma con to be + verbo in -ing: it is raining."
  },
  {
    id: "ING-0055", argomento: "present continuous", livello: 2,
    testo: "Quale frase descrive un'azione che sta accadendo in questo momento?",
    opzioni: ["I have read a book", "I am reading a book now", "I read a book every week", "I will read a book"],
    esatta: 1,
    spiegazione: "Per un'azione in corso adesso si usa il present continuous: I am reading."
  },
  {
    id: "ING-0056", argomento: "past simple", livello: 1,
    testo: "Qual è il passato di «go»?",
    opzioni: ["went", "goed", "going", "gone"],
    esatta: 0,
    spiegazione: "Go è irregolare: go, went, gone. Went è il past simple, gone il participio passato."
  },
  {
    id: "ING-0057", argomento: "past simple", livello: 1,
    testo: "Qual è il passato di «buy»?",
    opzioni: ["bought", "brought", "buyed", "buys"],
    esatta: 0,
    spiegazione: "Buy è irregolare: buy, bought, bought. Brought è invece il passato di bring."
  },
  {
    id: "ING-0058", argomento: "past simple", livello: 2,
    testo: "Completa la frase: «Yesterday we ___ a great film.»",
    opzioni: ["seen", "saw", "see", "seeing"],
    esatta: 1,
    spiegazione: "Yesterday indica un'azione passata e conclusa: si usa il past simple, saw."
  },
  {
    id: "ING-0059", argomento: "past simple", livello: 2,
    testo: "Qual è la forma negativa corretta di «They went to Rome»?",
    opzioni: ["They not go to Rome", "They didn't go to Rome", "They didn't went to Rome", "They don't went to Rome"],
    esatta: 1,
    spiegazione: "Al past simple il negativo si fa con didn't + verbo base: didn't go."
  },
  {
    id: "ING-0060", argomento: "past simple", livello: 2,
    testo: "Qual è il passato di «write»?",
    opzioni: ["wrote", "written", "writes", "writed"],
    esatta: 0,
    spiegazione: "Write è irregolare: write, wrote, written."
  },
  {
    id: "ING-0061", argomento: "present perfect", livello: 2,
    testo: "Completa la frase: «I have ___ my homework.»",
    opzioni: ["finished", "to finish", "finish", "finishing"],
    esatta: 0,
    spiegazione: "Il present perfect si forma con have/has + participio passato: have finished."
  },
  {
    id: "ING-0062", argomento: "present perfect", livello: 3,
    testo: "Completa la frase: «She has lived in London ___ 2015.»",
    opzioni: ["ago", "for", "from", "since"],
    esatta: 3,
    spiegazione: "Since indica il momento d'inizio (since 2015); for indica la durata (for ten years)."
  },
  {
    id: "ING-0063", argomento: "futuro", livello: 2,
    testo: "Completa la frase: «Tomorrow it ___ rain.»",
    opzioni: ["is", "will", "has", "does"],
    esatta: 1,
    spiegazione: "Will + verbo base esprime il futuro: it will rain."
  },
  {
    id: "ING-0064", argomento: "futuro", livello: 2,
    testo: "Quale frase esprime un'intenzione già decisa?",
    opzioni: ["I bought a new car", "I have bought a car", "I am going to buy a new car", "I buy a new car yesterday"],
    esatta: 2,
    spiegazione: "Be going to + verbo indica un progetto o un'intenzione per il futuro."
  },
  {
    id: "ING-0065", argomento: "verbi modali", livello: 2,
    testo: "Quale verbo esprime un obbligo forte?",
    opzioni: ["could", "might", "may", "must"],
    esatta: 3,
    spiegazione: "Must indica obbligo o necessità: You must wear a seatbelt. May e might esprimono possibilità."
  },
  {
    id: "ING-0066", argomento: "verbi modali", livello: 2,
    testo: "Completa la frase: «___ I open the window, please?»",
    opzioni: ["Must", "Do", "Am", "Can"],
    esatta: 3,
    spiegazione: "Can (o could, più cortese) si usa per chiedere un permesso."
  },
  {
    id: "ING-0067", argomento: "comparativi", livello: 2,
    testo: "Qual è il comparativo di «good»?",
    opzioni: ["best", "better", "more good", "gooder"],
    esatta: 1,
    spiegazione: "Good è irregolare: good, better, best. Best è il superlativo."
  },
  {
    id: "ING-0068", argomento: "comparativi", livello: 2,
    testo: "Completa la frase: «This is the ___ building in the city.»",
    opzioni: ["tallest", "tall", "taller", "most tall"],
    esatta: 0,
    spiegazione: "Con the + aggettivo breve si usa il superlativo in -est: the tallest."
  },
  {
    id: "ING-0069", argomento: "comparativi", livello: 2,
    testo: "Completa la frase: «My car is ___ expensive than yours.»",
    opzioni: ["most", "more", "very", "much"],
    esatta: 1,
    spiegazione: "Gli aggettivi lunghi formano il comparativo con more: more expensive than."
  },
  {
    id: "ING-0070", argomento: "pronomi", livello: 1,
    testo: "Quale pronome sostituisce «Maria and I» in una frase come soggetto?",
    opzioni: ["She", "We", "They", "Us"],
    esatta: 1,
    spiegazione: "Maria e io siamo «noi»: we. Us è il pronome complemento."
  },
  {
    id: "ING-0071", argomento: "pronomi", livello: 2,
    testo: "Completa la frase: «This book is ___, not yours.»",
    opzioni: ["I", "me", "my", "mine"],
    esatta: 3,
    spiegazione: "Mine è il pronome possessivo: il libro è mio. My va invece davanti a un nome: my book."
  },
  {
    id: "ING-0072", argomento: "preposizioni", livello: 1,
    testo: "Completa la frase: «The meeting is ___ Monday.»",
    opzioni: ["at", "to", "in", "on"],
    esatta: 3,
    spiegazione: "Con i giorni della settimana si usa on: on Monday. In si usa con mesi e anni, at con le ore."
  },
  {
    id: "ING-0073", argomento: "preposizioni", livello: 1,
    testo: "Completa la frase: «The train leaves ___ 8 o'clock.»",
    opzioni: ["on", "at", "for", "in"],
    esatta: 1,
    spiegazione: "Con le ore si usa at: at 8 o'clock."
  },
  {
    id: "ING-0074", argomento: "preposizioni", livello: 2,
    testo: "Completa la frase: «I was born ___ 1999.»",
    opzioni: ["in", "on", "at", "by"],
    esatta: 0,
    spiegazione: "Con gli anni e i mesi si usa in: in 1999, in May."
  },
  {
    id: "ING-0075", argomento: "domande", livello: 2,
    testo: "Quale parola si usa per chiedere «quanto costa»?",
    opzioni: ["How often", "How many", "How much", "How long"],
    esatta: 2,
    spiegazione: "How much si usa per prezzi e quantità non numerabili, how many per quantità numerabili."
  },
  {
    id: "ING-0076", argomento: "domande", livello: 2,
    testo: "Quale parola si usa per chiedere «perché»?",
    opzioni: ["Who", "Where", "When", "Why"],
    esatta: 3,
    spiegazione: "Why significa perché. Where è dove, when è quando, who è chi."
  },
  {
    id: "ING-0077", argomento: "lessico", livello: 1,
    testo: "Che cosa significa la parola inglese «police officer»?",
    opzioni: ["Vigile del fuoco", "Agente di polizia", "Ufficio postale", "Avvocato"],
    esatta: 1,
    spiegazione: "Police officer è l'agente di polizia; il vigile del fuoco è firefighter."
  },
  {
    id: "ING-0078", argomento: "lessico", livello: 1,
    testo: "Come si dice «patente di guida» in inglese?",
    opzioni: ["Car paper", "Road pass", "Driving licence", "Driving card"],
    esatta: 2,
    spiegazione: "In inglese britannico si dice driving licence, in quello americano driver's license."
  },
  {
    id: "ING-0079", argomento: "lessico", livello: 2,
    testo: "Che cosa significa la parola inglese «witness»?",
    opzioni: ["Giudice", "Testimone", "Ladro", "Vittima"],
    esatta: 1,
    spiegazione: "Witness è il testimone. Il ladro è thief, il giudice judge, la vittima victim."
  },
  {
    id: "ING-0080", argomento: "lessico", livello: 2,
    testo: "Come si dice «arrestare» in inglese?",
    opzioni: ["To rest", "To arrest", "To stop over", "To arrive"],
    esatta: 1,
    spiegazione: "To arrest significa arrestare. To rest vuol dire riposare, to arrive arrivare: sono falsi amici facili da confondere."
  }

]);
