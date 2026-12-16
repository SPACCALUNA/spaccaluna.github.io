/* DOMANDE — Lingua italiana
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'ITA-0001',            // unico e per sempre: prefisso ITA + numero progressivo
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
SPC.domande('italiano', [

  // ===== Blocco 1 (ITA-0001 – ITA-0050) =====
  {
    id: "ITA-0001", argomento: "ortografia", livello: 1,
    testo: "Quale parola è scritta correttamente?",
    opzioni: ["efficienza", "efficenza", "eficienza", "efficiensa"],
    esatta: 0,
    spiegazione: "Si scrive «efficienza», con la i dopo la c (come «efficiente»)."
  },
  {
    id: "ITA-0002", argomento: "ortografia", livello: 1,
    testo: "Quale parola è scritta correttamente?",
    opzioni: ["sciensa", "scienza", "sienza", "scenza"],
    esatta: 1,
    spiegazione: "Si scrive «scienza», con la i dopo «sc»."
  },
  {
    id: "ITA-0003", argomento: "ortografia", livello: 1,
    testo: "Quale parola è scritta correttamente?",
    opzioni: ["coscienza", "coscensa", "coscenza", "conscienza"],
    esatta: 0,
    spiegazione: "Si scrive «coscienza», come «scienza»."
  },
  {
    id: "ITA-0004", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «camicia»?",
    opzioni: ["camicie", "camicce", "camice", "camiscie"],
    esatta: 0,
    spiegazione: "Nei nomi in -cia e -gia, se la c o la g è preceduta da una vocale, al plurale la i resta: camicia → camicie. («Camice» è un'altra parola: il camice del medico.)"
  },
  {
    id: "ITA-0005", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «arancia»?",
    opzioni: ["arancie", "aranscie", "arance", "arancce"],
    esatta: 2,
    spiegazione: "Nei nomi in -cia e -gia, se la c o la g è preceduta da una consonante, al plurale la i cade: arancia → arance."
  },
  {
    id: "ITA-0006", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «goccia»?",
    opzioni: ["goccie", "goccee", "gocci", "gocce"],
    esatta: 3,
    spiegazione: "Davanti a -cia c'è una consonante (la doppia c), quindi la i cade: goccia → gocce."
  },
  {
    id: "ITA-0007", argomento: "ortografia", livello: 1,
    testo: "In quale caso l'apostrofo è usato correttamente?",
    opzioni: ["qual'è", "un'amica", "un'albero", "un'uomo"],
    esatta: 1,
    spiegazione: "L'apostrofo con «un» si usa solo davanti a nomi femminili («un'amica»), perché è l'elisione di «una». Davanti ai maschili si scrive «un albero», «un uomo»; «qual è» non vuole mai l'apostrofo."
  },
  {
    id: "ITA-0008", argomento: "ortografia", livello: 1,
    testo: "Quale forma è corretta?",
    opzioni: ["perché", "pèrche", "perchè", "perche'"],
    esatta: 0,
    spiegazione: "«Perché» vuole l'accento acuto (é chiusa), come «affinché», «poiché», «benché»."
  },
  {
    id: "ITA-0009", argomento: "ortografia", livello: 2,
    testo: "Completa: «Non voglio ___ tè ___ caffè.»",
    opzioni: ["nè … nè", "ne … ne", "né … né", "ne' … ne'"],
    esatta: 2,
    spiegazione: "La congiunzione negativa «né» vuole l'accento acuto, per distinguerla dal pronome e avverbio «ne» («ne voglio due»)."
  },
  {
    id: "ITA-0010", argomento: "ortografia", livello: 1,
    testo: "Completa: «Luca ___ un libro a Marta.»",
    opzioni: ["da'", "da", "dà", "dá"],
    esatta: 2,
    spiegazione: "È il verbo «dare» e vuole l'accento grave: «dà». Senza accento «da» è una preposizione; «da'» con l'apostrofo è l'imperativo («da' una mano»)."
  },
  {
    id: "ITA-0011", argomento: "ortografia", livello: 2,
    testo: "Quale forma è corretta?",
    opzioni: ["ce n'è", "cen'è", "ce né", "c'e n'è"],
    esatta: 0,
    spiegazione: "«Ce n'è» unisce «ce», «ne» (che si elide e prende l'apostrofo) ed «è» (verbo, con l'accento)."
  },
  {
    id: "ITA-0012", argomento: "ortografia", livello: 1,
    testo: "Quale forma è corretta?",
    opzioni: ["un po'", "un po", "un pó", "un pò"],
    esatta: 0,
    spiegazione: "«Po'» è il troncamento di «poco» e vuole l'apostrofo, non l'accento."
  },
  {
    id: "ITA-0013", argomento: "ortografia", livello: 2,
    testo: "Quale parola è scritta correttamente?",
    opzioni: ["accellerare", "accelerrare", "acelerare", "accelerare"],
    esatta: 3,
    spiegazione: "Si scrive «accelerare», con due c e una sola l (come «celere»)."
  },
  {
    id: "ITA-0014", argomento: "ortografia", livello: 1,
    testo: "Quale parola è scritta correttamente?",
    opzioni: ["soddisfare", "sodddisfare", "sodisfare", "soddisfarre"],
    esatta: 0,
    spiegazione: "Si scrive «soddisfare», con due d e una sola r."
  },
  {
    id: "ITA-0015", argomento: "ortografia", livello: 1,
    testo: "Quale parola è scritta correttamente?",
    opzioni: ["eccezione", "ecezione", "eccesione", "eccezzione"],
    esatta: 0,
    spiegazione: "Si scrive «eccezione»: due c all'inizio e una sola z. Le parole in -zione hanno sempre una z sola."
  },
  {
    id: "ITA-0016", argomento: "ortografia", livello: 2,
    testo: "Come si divide in sillabe la parola «aereo»?",
    opzioni: ["a-e-re-o", "aer-e-o", "a-er-eo", "ae-re-o"],
    esatta: 0,
    spiegazione: "In «aereo» le vocali a-e ed e-o non formano dittonghi (sono in iato), quindi stanno in sillabe diverse: a-e-re-o."
  },
  {
    id: "ITA-0017", argomento: "ortografia", livello: 2,
    testo: "Come si divide in sillabe la parola «psicologo»?",
    opzioni: ["psi-co-lo-go", "psi-col-o-go", "psic-o-lo-go", "p-si-co-lo-go"],
    esatta: 0,
    spiegazione: "Il gruppo «ps» all'inizio di parola non si separa e va con la vocale che segue: psi-co-lo-go."
  },
  {
    id: "ITA-0018", argomento: "verbi", livello: 2,
    testo: "Completa: «È necessario che voi ___ puntuali.»",
    opzioni: ["siete", "foste", "sareste", "siate"],
    esatta: 3,
    spiegazione: "Dopo «è necessario che» ci vuole il congiuntivo. Con la principale al presente si usa il congiuntivo presente: «siate»."
  },
  {
    id: "ITA-0019", argomento: "verbi", livello: 2,
    testo: "Completa: «Se avessi tempo, ___ in palestra.»",
    opzioni: ["andavo", "vado", "andrei", "andrò"],
    esatta: 2,
    spiegazione: "Nel periodo ipotetico dell'irrealtà nel presente: «se» + congiuntivo imperfetto (avessi) e condizionale presente (andrei)."
  },
  {
    id: "ITA-0020", argomento: "verbi", livello: 2,
    testo: "Completa: «Se lo ___ saputo, sarei venuto.»",
    opzioni: ["avevo", "avessi", "ho", "avrei"],
    esatta: 1,
    spiegazione: "Periodo ipotetico nel passato: «se» + congiuntivo trapassato (avessi saputo) e condizionale passato (sarei venuto)."
  },
  {
    id: "ITA-0021", argomento: "verbi", livello: 2,
    testo: "In quale tempo è la forma «io avevo mangiato»?",
    opzioni: ["Trapassato remoto", "Imperfetto", "Trapassato prossimo", "Passato prossimo"],
    esatta: 2,
    spiegazione: "Imperfetto dell'ausiliare (avevo) + participio passato (mangiato) = trapassato prossimo."
  },
  {
    id: "ITA-0022", argomento: "verbi", livello: 1,
    testo: "In quale tempo è la forma «noi andremo»?",
    opzioni: ["Presente", "Futuro anteriore", "Futuro semplice", "Condizionale presente"],
    esatta: 2,
    spiegazione: "«Andremo» è futuro semplice. Il futuro anteriore sarebbe «saremo andati», il condizionale «andremmo»."
  },
  {
    id: "ITA-0023", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «venire» alla terza persona singolare?",
    opzioni: ["venne", "venette", "vennì", "venì"],
    esatta: 0,
    spiegazione: "Il passato remoto di «venire» è irregolare: io venni, tu venisti, egli venne."
  },
  {
    id: "ITA-0024", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «rompere»?",
    opzioni: ["romputo", "rotto", "rompito", "ruppe"],
    esatta: 1,
    spiegazione: "Il participio passato di «rompere» è irregolare: «rotto». «Ruppe» è il passato remoto."
  },
  {
    id: "ITA-0025", argomento: "verbi", livello: 1,
    testo: "Qual è il passato remoto del verbo «dire» alla prima persona singolare?",
    opzioni: ["disi", "dissi", "dicei", "dicetti"],
    esatta: 1,
    spiegazione: "Il passato remoto di «dire» è irregolare: io dissi, tu dicesti, egli disse."
  },
  {
    id: "ITA-0026", argomento: "verbi", livello: 1,
    testo: "Completa: «Maria e Giulia sono ___ al cinema.»",
    opzioni: ["andate", "andata", "andati", "andato"],
    esatta: 0,
    spiegazione: "Con l'ausiliare «essere» il participio concorda con il soggetto: due femminili plurali, quindi «andate»."
  },
  {
    id: "ITA-0027", argomento: "verbi", livello: 1,
    testo: "Qual è la forma passiva di «Il gatto mangia il topo»?",
    opzioni: ["Il topo mangia il gatto", "Il topo ha mangiato il gatto", "Il topo è mangiato dal gatto", "Il gatto è mangiato dal topo"],
    esatta: 2,
    spiegazione: "Nella forma passiva il complemento oggetto (il topo) diventa soggetto e il soggetto diventa complemento d'agente (dal gatto). Il significato non cambia."
  },
  {
    id: "ITA-0028", argomento: "parti del discorso", livello: 1,
    testo: "Nella frase «Il cane corre velocemente», che cos'è «velocemente»?",
    opzioni: ["Un avverbio", "Un aggettivo", "Un nome", "Un verbo"],
    esatta: 0,
    spiegazione: "«Velocemente» indica il modo in cui il cane corre: è un avverbio di modo."
  },
  {
    id: "ITA-0029", argomento: "parti del discorso", livello: 1,
    testo: "Nella frase «Che bel tempo!», che cos'è «bel»?",
    opzioni: ["Un avverbio", "Un aggettivo qualificativo", "Un articolo", "Un pronome"],
    esatta: 1,
    spiegazione: "«Bel» (forma tronca di «bello») indica una qualità del tempo: è un aggettivo qualificativo."
  },
  {
    id: "ITA-0030", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Lo vedo spesso», che cos'è «lo»?",
    opzioni: ["Un pronome personale", "Un avverbio", "Un articolo determinativo", "Una congiunzione"],
    esatta: 0,
    spiegazione: "Qui «lo» sta al posto di un nome («vedo lui») ed è accanto a un verbo: è un pronome personale complemento. Come articolo starebbe davanti a un nome («lo zaino»)."
  },
  {
    id: "ITA-0031", argomento: "parti del discorso", livello: 1,
    testo: "Quale forma è corretta?",
    opzioni: ["l'psicologo", "lo psicologo", "la psicologo", "il psicologo"],
    esatta: 1,
    spiegazione: "Davanti a parole maschili che iniziano con «ps» si usa l'articolo «lo»: lo psicologo, lo pseudonimo."
  },
  {
    id: "ITA-0032", argomento: "parti del discorso", livello: 1,
    testo: "Quale forma è corretta?",
    opzioni: ["le gnomi", "gli gnomi", "li gnomi", "i gnomi"],
    esatta: 1,
    spiegazione: "Davanti ai maschili plurali che iniziano con «gn» si usa «gli»: gli gnomi (al singolare «lo gnomo»)."
  },
  {
    id: "ITA-0033", argomento: "parti del discorso", livello: 2,
    testo: "Completa: «Ho visto Anna e ___ ho detto la verità.»",
    opzioni: ["le", "gli", "la", "li"],
    esatta: 0,
    spiegazione: "«A lei» si rende con «le». «Gli» vale «a lui» (o «a loro»), «la» è complemento oggetto."
  },
  {
    id: "ITA-0034", argomento: "parti del discorso", livello: 1,
    testo: "Completa: «Nella stanza ___ molte persone.»",
    opzioni: ["ci era", "ce n'era", "c'erano", "c'era"],
    esatta: 2,
    spiegazione: "Il soggetto è «molte persone», plurale: il verbo va al plurale, «c'erano»."
  },
  {
    id: "ITA-0035", argomento: "parti del discorso", livello: 1,
    testo: "Quale di questi è un nome collettivo?",
    opzioni: ["gregge", "pastore", "prato", "pecora"],
    esatta: 0,
    spiegazione: "Un nome collettivo indica al singolare un insieme di elementi: il gregge è un insieme di pecore."
  },
  {
    id: "ITA-0036", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «attore»?",
    opzioni: ["attora", "attoressa", "attrice", "attrica"],
    esatta: 2,
    spiegazione: "I nomi in -tore fanno di solito il femminile in -trice: attore → attrice."
  },
  {
    id: "ITA-0037", argomento: "parti del discorso", livello: 2,
    testo: "Quale parola equivale a «più buono»?",
    opzioni: ["buonissimo", "migliore", "ottimo", "maggiore"],
    esatta: 1,
    spiegazione: "«Migliore» è il comparativo di maggioranza di «buono». «Ottimo» e «buonissimo» sono superlativi; «maggiore» è il comparativo di «grande»."
  },
  {
    id: "ITA-0038", argomento: "analisi logica", livello: 1,
    testo: "Nella frase «Marco regala un libro a Giulia», che complemento è «a Giulia»?",
    opzioni: ["Complemento oggetto", "Soggetto", "Complemento di specificazione", "Complemento di termine"],
    esatta: 3,
    spiegazione: "Risponde alla domanda «a chi?»: è il complemento di termine."
  },
  {
    id: "ITA-0039", argomento: "analisi logica", livello: 1,
    testo: "Nella frase «Il libro di Paolo è sul tavolo», che complemento è «di Paolo»?",
    opzioni: ["Complemento di termine", "Complemento di mezzo", "Complemento di causa", "Complemento di specificazione"],
    esatta: 3,
    spiegazione: "Risponde alla domanda «di chi?» e specifica di quale libro si parla: complemento di specificazione."
  },
  {
    id: "ITA-0040", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Viaggio in treno», che complemento è «in treno»?",
    opzioni: ["Complemento di modo", "Complemento di luogo", "Complemento di tempo", "Complemento di mezzo"],
    esatta: 3,
    spiegazione: "Il treno è il mezzo con cui si viaggia: risponde a «con che cosa?», quindi complemento di mezzo."
  },
  {
    id: "ITA-0041", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «La lettera è stata scritta da Anna», che complemento è «da Anna»?",
    opzioni: ["Complemento di moto da luogo", "Complemento d'agente", "Complemento di termine", "Complemento di causa efficiente"],
    esatta: 1,
    spiegazione: "Indica la persona che compie l'azione in una frase passiva: complemento d'agente. Se fosse una cosa («distrutta dal vento») sarebbe causa efficiente."
  },
  {
    id: "ITA-0042", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Tremava di paura», che complemento è «di paura»?",
    opzioni: ["Complemento di causa", "Complemento di modo", "Complemento di fine", "Complemento di specificazione"],
    esatta: 0,
    spiegazione: "La paura è il motivo per cui tremava: risponde a «per quale motivo?», quindi complemento di causa."
  },
  {
    id: "ITA-0043", argomento: "analisi logica", livello: 1,
    testo: "Qual è il soggetto della frase «Ieri a Roma è arrivato mio fratello»?",
    opzioni: ["è arrivato", "mio fratello", "ieri", "Roma"],
    esatta: 1,
    spiegazione: "Chi è arrivato? Mio fratello. Il soggetto può stare anche dopo il verbo."
  },
  {
    id: "ITA-0044", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Esco perché ho finito i compiti», che tipo di proposizione è «perché ho finito i compiti»?",
    opzioni: ["Temporale", "Concessiva", "Causale", "Finale"],
    esatta: 2,
    spiegazione: "Spiega il motivo per cui esco: è una subordinata causale. Con il congiuntivo («perché tu finisca») «perché» introdurrebbe invece una finale."
  },
  {
    id: "ITA-0045", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Studio per superare l'esame», che tipo di proposizione è «per superare l'esame»?",
    opzioni: ["Causale", "Relativa", "Consecutiva", "Finale"],
    esatta: 3,
    spiegazione: "Indica lo scopo dello studio: è una subordinata finale (implicita, con l'infinito)."
  },
  {
    id: "ITA-0046", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Benché piovesse, siamo usciti», che tipo di proposizione è «Benché piovesse»?",
    opzioni: ["Causale", "Ipotetica", "Concessiva", "Temporale"],
    esatta: 2,
    spiegazione: "Indica una circostanza nonostante la quale avviene il fatto principale: è una subordinata concessiva."
  },
  {
    id: "ITA-0047", argomento: "lessico", livello: 2,
    testo: "Qual è il sinonimo di «esiguo»?",
    opzioni: ["esteso", "abbondante", "scarso", "evidente"],
    esatta: 2,
    spiegazione: "«Esiguo» significa piccolo, scarso, di poca entità (es. «un numero esiguo di posti»)."
  },
  {
    id: "ITA-0048", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «loquace»?",
    opzioni: ["taciturno", "allegro", "chiacchierone", "intelligente"],
    esatta: 0,
    spiegazione: "«Loquace» è chi parla molto; il contrario è «taciturno», chi parla poco. «Chiacchierone» è un sinonimo."
  },
  {
    id: "ITA-0049", argomento: "lessico", livello: 3,
    testo: "Che cosa significa «ineluttabile»?",
    opzioni: ["incomprensibile", "inutile", "inevitabile", "illeggibile"],
    esatta: 2,
    spiegazione: "«Ineluttabile» è ciò contro cui non si può lottare, cioè inevitabile (es. «un destino ineluttabile»)."
  },
  {
    id: "ITA-0050", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «solerte»?",
    opzioni: ["solitario", "solenne", "pigro", "diligente"],
    esatta: 3,
    spiegazione: "«Solerte» indica chi fa le cose con impegno e prontezza: diligente, zelante."
  },

  // ===== Blocco 2 (ITA-0051 – ITA-0100) =====
  {
    id: "ITA-0051", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «prendere» alla terza persona singolare (egli/ella)?",
    opzioni: ["prese", "prendé", "prendette", "prendeva"],
    esatta: 0,
    spiegazione: "«Prendere» ha il passato remoto irregolare: prese. «prendeva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0052", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «mettere» alla terza persona singolare (egli/ella)?",
    opzioni: ["mise", "metteva", "metté", "mettette"],
    esatta: 0,
    spiegazione: "«Mettere» ha il passato remoto irregolare: mise. «metteva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0053", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «scrivere» alla terza persona singolare (egli/ella)?",
    opzioni: ["scriveva", "scrisse", "scrivette", "scrivé"],
    esatta: 1,
    spiegazione: "«Scrivere» ha il passato remoto irregolare: scrisse. «scriveva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0054", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «leggere» alla terza persona singolare (egli/ella)?",
    opzioni: ["lesse", "leggeva", "leggette", "leggé"],
    esatta: 0,
    spiegazione: "«Leggere» ha il passato remoto irregolare: lesse. «leggeva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0055", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «nascere» alla terza persona singolare (egli/ella)?",
    opzioni: ["nasché", "nasceva", "nascette", "nacque"],
    esatta: 3,
    spiegazione: "«Nascere» ha il passato remoto irregolare: nacque. «nasceva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0056", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «piacere» alla terza persona singolare (egli/ella)?",
    opzioni: ["piaceva", "piacé", "piacette", "piacque"],
    esatta: 3,
    spiegazione: "«Piacere» ha il passato remoto irregolare: piacque. «piaceva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0057", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «rimanere» alla terza persona singolare (egli/ella)?",
    opzioni: ["rimaneva", "rimané", "rimase", "rimanette"],
    esatta: 2,
    spiegazione: "«Rimanere» ha il passato remoto irregolare: rimase. «rimaneva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0058", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «scegliere» alla terza persona singolare (egli/ella)?",
    opzioni: ["scelse", "sceglié", "sceglette", "sceglieva"],
    esatta: 0,
    spiegazione: "«Scegliere» ha il passato remoto irregolare: scelse. «sceglieva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0059", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «chiudere» alla terza persona singolare (egli/ella)?",
    opzioni: ["chiudette", "chiuse", "chiudeva", "chiudé"],
    esatta: 1,
    spiegazione: "«Chiudere» ha il passato remoto irregolare: chiuse. «chiudeva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0060", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «decidere» alla terza persona singolare (egli/ella)?",
    opzioni: ["decideva", "decidette", "decise", "decidé"],
    esatta: 2,
    spiegazione: "«Decidere» ha il passato remoto irregolare: decise. «decideva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0061", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «correre» alla terza persona singolare (egli/ella)?",
    opzioni: ["corse", "correté", "correva", "corré"],
    esatta: 0,
    spiegazione: "«Correre» ha il passato remoto irregolare: corse. «correva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0062", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «vivere» alla terza persona singolare (egli/ella)?",
    opzioni: ["viveva", "visse", "vivé", "vivette"],
    esatta: 1,
    spiegazione: "«Vivere» ha il passato remoto irregolare: visse. «viveva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0063", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «volere» alla terza persona singolare (egli/ella)?",
    opzioni: ["volle", "voleva", "volette", "volé"],
    esatta: 0,
    spiegazione: "«Volere» ha il passato remoto irregolare: volle. «voleva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0064", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «sapere» alla terza persona singolare (egli/ella)?",
    opzioni: ["seppe", "sapeva", "sapette", "sapé"],
    esatta: 0,
    spiegazione: "«Sapere» ha il passato remoto irregolare: seppe. «sapeva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0065", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «conoscere» alla terza persona singolare (egli/ella)?",
    opzioni: ["conosceva", "conobbe", "conoscette", "conoscé"],
    esatta: 1,
    spiegazione: "«Conoscere» ha il passato remoto irregolare: conobbe. «conosceva» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0066", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «stare» alla terza persona singolare (egli/ella)?",
    opzioni: ["stò", "stava", "stette", "stiede"],
    esatta: 2,
    spiegazione: "«Stare» ha il passato remoto irregolare: stette. «stava» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0067", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «vedere» alla prima persona singolare (io)?",
    opzioni: ["vedevo", "vidi", "vedii", "vedé"],
    esatta: 1,
    spiegazione: "«Vedere» ha il passato remoto irregolare: vidi. «vedevo» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0068", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «mettere» alla prima persona singolare (io)?",
    opzioni: ["misi", "mettai", "mettii", "mettevo"],
    esatta: 0,
    spiegazione: "«Mettere» ha il passato remoto irregolare: misi. «mettevo» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0069", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «fare» alla prima persona singolare (io)?",
    opzioni: ["feci", "facevo", "facei", "facetti"],
    esatta: 0,
    spiegazione: "«Fare» ha il passato remoto irregolare: feci. «facevo» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0070", argomento: "verbi", livello: 2,
    testo: "Qual è il passato remoto del verbo «avere» alla prima persona singolare (io)?",
    opzioni: ["avai", "avevo", "avii", "ebbi"],
    esatta: 3,
    spiegazione: "«Avere» ha il passato remoto irregolare: ebbi. «avevo» è l'imperfetto; le altre forme sono sbagliate nell'italiano di oggi."
  },
  {
    id: "ITA-0071", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «aprire»?",
    opzioni: ["aprì", "aperto", "aprito", "apruto"],
    esatta: 1,
    spiegazione: "Il participio passato di «aprire» è irregolare: «aperto» (es. «ho aperto»). «aprì» è il passato remoto."
  },
  {
    id: "ITA-0072", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «chiedere»?",
    opzioni: ["chiese", "chieduto", "chiedito", "chiesto"],
    esatta: 3,
    spiegazione: "Il participio passato di «chiedere» è irregolare: «chiesto» (es. «ho chiesto»). «chiese» è il passato remoto."
  },
  {
    id: "ITA-0073", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «spegnere»?",
    opzioni: ["spegnuto", "spento", "spense", "spegnito"],
    esatta: 1,
    spiegazione: "Il participio passato di «spegnere» è irregolare: «spento» (es. «ho spento»). «spense» è il passato remoto."
  },
  {
    id: "ITA-0074", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «vincere»?",
    opzioni: ["vinciuto", "vincito", "vinse", "vinto"],
    esatta: 3,
    spiegazione: "Il participio passato di «vincere» è irregolare: «vinto» (es. «ho vinto»). «vinse» è il passato remoto."
  },
  {
    id: "ITA-0075", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «offrire»?",
    opzioni: ["offruto", "offrito", "offerto", "offrì"],
    esatta: 2,
    spiegazione: "Il participio passato di «offrire» è irregolare: «offerto» (es. «ho offerto»). «offrì» è il passato remoto."
  },
  {
    id: "ITA-0076", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «soffrire»?",
    opzioni: ["soffrito", "soffrì", "soffruto", "sofferto"],
    esatta: 3,
    spiegazione: "Il participio passato di «soffrire» è irregolare: «sofferto» (es. «ho sofferto»). «soffrì» è il passato remoto."
  },
  {
    id: "ITA-0077", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «cuocere»?",
    opzioni: ["cosse", "cuocito", "cotto", "cuociuto"],
    esatta: 2,
    spiegazione: "Il participio passato di «cuocere» è irregolare: «cotto» (es. «ho cotto»). «cosse» è il passato remoto."
  },
  {
    id: "ITA-0078", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «dipingere»?",
    opzioni: ["dipinguto", "dipingito", "dipinse", "dipinto"],
    esatta: 3,
    spiegazione: "Il participio passato di «dipingere» è irregolare: «dipinto» (es. «ho dipinto»). «dipinse» è il passato remoto."
  },
  {
    id: "ITA-0079", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «muovere»?",
    opzioni: ["mosso", "muovuto", "muovito", "mosse"],
    esatta: 0,
    spiegazione: "Il participio passato di «muovere» è irregolare: «mosso» (es. «ho mosso»). «mosse» è il passato remoto."
  },
  {
    id: "ITA-0080", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «piangere»?",
    opzioni: ["pianto", "piangito", "pianse", "pianguto"],
    esatta: 0,
    spiegazione: "Il participio passato di «piangere» è irregolare: «pianto» (es. «ho pianto»). «pianse» è il passato remoto."
  },
  {
    id: "ITA-0081", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «rispondere»?",
    opzioni: ["risponduto", "rispose", "risposto", "rispondito"],
    esatta: 2,
    spiegazione: "Il participio passato di «rispondere» è irregolare: «risposto» (es. «ho risposto»). «rispose» è il passato remoto."
  },
  {
    id: "ITA-0082", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «scegliere»?",
    opzioni: ["scelse", "scelto", "scegliuto", "sceglito"],
    esatta: 1,
    spiegazione: "Il participio passato di «scegliere» è irregolare: «scelto» (es. «ho scelto»). «scelse» è il passato remoto."
  },
  {
    id: "ITA-0083", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «morire»?",
    opzioni: ["morì", "morito", "morto", "moruto"],
    esatta: 2,
    spiegazione: "Il participio passato di «morire» è irregolare: «morto» (es. «è morto»). «morì» è il passato remoto."
  },
  {
    id: "ITA-0084", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «correre»?",
    opzioni: ["corse", "corso", "correto", "corruto"],
    esatta: 1,
    spiegazione: "Il participio passato di «correre» è irregolare: «corso» (es. «ho corso»). «corse» è il passato remoto."
  },
  {
    id: "ITA-0085", argomento: "verbi", livello: 1,
    testo: "Qual è il participio passato del verbo «decidere»?",
    opzioni: ["decise", "deciso", "deciduto", "decidito"],
    esatta: 1,
    spiegazione: "Il participio passato di «decidere» è irregolare: «deciso» (es. «ho deciso»). «decise» è il passato remoto."
  },
  {
    id: "ITA-0086", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «valigia»?",
    opzioni: ["valiggie", "valigge", "valigi", "valigie"],
    esatta: 3,
    spiegazione: "Davanti a -cia/-gia c'è una vocale, quindi al plurale la i resta: valigia → valigie."
  },
  {
    id: "ITA-0087", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «acacia»?",
    opzioni: ["acace", "acaccie", "acacie", "acaci"],
    esatta: 2,
    spiegazione: "Davanti a -cia/-gia c'è una vocale, quindi al plurale la i resta: acacia → acacie."
  },
  {
    id: "ITA-0088", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «socia»?",
    opzioni: ["soci", "socie", "socce", "soce"],
    esatta: 1,
    spiegazione: "Davanti a -cia/-gia c'è una vocale, quindi al plurale la i resta: socia → socie."
  },
  {
    id: "ITA-0089", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «farmacia»?",
    opzioni: ["farmace", "farmacie", "farmacee", "farmaci"],
    esatta: 1,
    spiegazione: "Qui la i è accentata (si pronuncia: farmacìa), quindi resta sempre al plurale: farmacie."
  },
  {
    id: "ITA-0090", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «bugia»?",
    opzioni: ["bugie", "buge", "buggie", "bugi"],
    esatta: 0,
    spiegazione: "Qui la i è accentata (si pronuncia: bugìa), quindi resta sempre al plurale: bugie."
  },
  {
    id: "ITA-0091", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «spiaggia»?",
    opzioni: ["spiage", "spiaggi", "spiagge", "spiaggie"],
    esatta: 2,
    spiegazione: "Davanti a -cia/-gia c'è una consonante, quindi al plurale la i cade: spiaggia → spiagge."
  },
  {
    id: "ITA-0092", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «pioggia»?",
    opzioni: ["pioggi", "pioggie", "piogge", "pioge"],
    esatta: 2,
    spiegazione: "Davanti a -cia/-gia c'è una consonante, quindi al plurale la i cade: pioggia → piogge."
  },
  {
    id: "ITA-0093", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «guancia»?",
    opzioni: ["guance", "guancie", "guancce", "guanci"],
    esatta: 0,
    spiegazione: "Davanti a -cia/-gia c'è una consonante, quindi al plurale la i cade: guancia → guance."
  },
  {
    id: "ITA-0094", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «roccia»?",
    opzioni: ["roccie", "rocci", "rocce", "roce"],
    esatta: 2,
    spiegazione: "Davanti a -cia/-gia c'è una consonante, quindi al plurale la i cade: roccia → rocce."
  },
  {
    id: "ITA-0095", argomento: "ortografia", livello: 2,
    testo: "Qual è il plurale di «torcia»?",
    opzioni: ["torci", "torce", "torcce", "torcie"],
    esatta: 1,
    spiegazione: "Davanti a -cia/-gia c'è una consonante, quindi al plurale la i cade: torcia → torce."
  },
  {
    id: "ITA-0096", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il plurale di «uomo»?",
    opzioni: ["uomine", "uomoi", "uomi", "uomini"],
    esatta: 3,
    spiegazione: "È un plurale irregolare: l'uomo, gli uomini."
  },
  {
    id: "ITA-0097", argomento: "parti del discorso", livello: 2,
    testo: "Qual è il plurale di «uovo»?",
    opzioni: ["uova", "uovi", "uovo", "uove"],
    esatta: 0,
    spiegazione: "Al plurale «uovo» diventa femminile: l'uovo, le uova."
  },
  {
    id: "ITA-0098", argomento: "parti del discorso", livello: 2,
    testo: "Qual è il plurale di «bue»?",
    opzioni: ["bue", "buoi", "bui", "buei"],
    esatta: 1,
    spiegazione: "È un plurale irregolare: il bue, i buoi."
  },
  {
    id: "ITA-0099", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il plurale di «mano»?",
    opzioni: ["manni", "mane", "mano", "mani"],
    esatta: 3,
    spiegazione: "«Mano» è femminile ma finisce in -o: la mano, le mani."
  },
  {
    id: "ITA-0100", argomento: "parti del discorso", livello: 2,
    testo: "Qual è il plurale di «ala»?",
    opzioni: ["alai", "alee", "alis", "ali"],
    esatta: 3,
    spiegazione: "«Ala» fa al plurale «ali» (come «arma» → «armi»)."
  },

  // ===== Blocco 3 (ITA-0101 – ITA-0150) =====
  {
    id: "ITA-0101", argomento: "parti del discorso", livello: 2,
    testo: "Qual è il plurale di «paio»?",
    opzioni: ["pai", "paia", "paii", "paie"],
    esatta: 1,
    spiegazione: "Al plurale «paio» diventa femminile: un paio, due paia."
  },
  {
    id: "ITA-0102", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il plurale di «re»?",
    opzioni: ["ree", "rei", "re", "regi"],
    esatta: 2,
    spiegazione: "I nomi monosillabi sono invariabili: il re, i re."
  },
  {
    id: "ITA-0103", argomento: "parti del discorso", livello: 2,
    testo: "Qual è il plurale di «arcobaleno»?",
    opzioni: ["arcobaleni", "arcibaleni", "arcobalena", "archibaleni"],
    esatta: 0,
    spiegazione: "È un nome composto ormai sentito come parola unica: cambia solo la desinenza finale."
  },
  {
    id: "ITA-0104", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["conoscenza", "conoscensa", "connoscenza", "conoscienza"],
    esatta: 0,
    spiegazione: "Si scrive «conoscenza», senza la i dopo «sc» (come «conoscere»)."
  },
  {
    id: "ITA-0105", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["sufficiente", "sufficente", "suficiente", "sufficcente"],
    esatta: 0,
    spiegazione: "Si scrive «sufficiente», con la i (come «efficiente»)."
  },
  {
    id: "ITA-0106", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["sociètà", "socità", "società", "socetà"],
    esatta: 2,
    spiegazione: "Si scrive «società», con la i dopo la c e l'accento sulla a finale."
  },
  {
    id: "ITA-0107", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["superfice", "superficcie", "superficie", "soperficie"],
    esatta: 2,
    spiegazione: "Si scrive «superficie», con la i dopo la c."
  },
  {
    id: "ITA-0108", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["spece", "spiecie", "specie", "speccie"],
    esatta: 2,
    spiegazione: "Si scrive «specie», con la i dopo la c."
  },
  {
    id: "ITA-0109", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["cuocco", "quoco", "qoco", "cuoco"],
    esatta: 3,
    spiegazione: "Davanti a «uo» si usa di solito la c: cuoco, cuore, scuola. Le eccezioni con «qu» sono poche (es. «quota», «quoziente»)."
  },
  {
    id: "ITA-0110", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["tacuino", "tacquino", "taquino", "taccuino"],
    esatta: 3,
    spiegazione: "Si scrive «taccuino», con la doppia c e senza q."
  },
  {
    id: "ITA-0111", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["soquadro", "socquadro", "soccuadro", "soqquadro"],
    esatta: 3,
    spiegazione: "«Soqquadro» è l'unica parola italiana con la doppia q."
  },
  {
    id: "ITA-0112", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["accqua", "acua", "aqua", "acqua"],
    esatta: 3,
    spiegazione: "Si scrive «acqua», con «cq»: come «acquisto», «acquario»."
  },
  {
    id: "ITA-0113", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["proficquo", "proficuo", "profiquo", "proffiquo"],
    esatta: 1,
    spiegazione: "Si scrive «proficuo», con la c (come «cospicuo», «innocuo»)."
  },
  {
    id: "ITA-0114", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["aereoporto", "aeroporto", "aeroportto", "areoporto"],
    esatta: 1,
    spiegazione: "Si scrive «aeroporto»: «aero-» come in «aeroplano»."
  },
  {
    id: "ITA-0115", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["eccelente", "ecellente", "eccellente", "eccellentte"],
    esatta: 2,
    spiegazione: "Si scrive «eccellente», con due c e due l."
  },
  {
    id: "ITA-0116", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["pazzienza", "pazienzza", "pazienza", "pacienza"],
    esatta: 2,
    spiegazione: "Si scrive «pazienza», con una sola z: davanti a «-ienza» la z non si raddoppia."
  },
  {
    id: "ITA-0117", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["acione", "azione", "aziione", "azzione"],
    esatta: 1,
    spiegazione: "Le parole in «-zione» hanno sempre una z sola: azione, nazione, stazione."
  },
  {
    id: "ITA-0118", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["amissione", "ammisione", "amisione", "ammissione"],
    esatta: 3,
    spiegazione: "Si scrive «ammissione», con due m e due s (come «ammettere»)."
  },
  {
    id: "ITA-0119", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["cospiquo", "cospicquo", "cospiccuo", "cospicuo"],
    esatta: 3,
    spiegazione: "Si scrive «cospicuo», con la c."
  },
  {
    id: "ITA-0120", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["innoquo", "innocquo", "innocuo", "inocuo"],
    esatta: 2,
    spiegazione: "Si scrive «innocuo», con due n e la c."
  },
  {
    id: "ITA-0121", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["scienzziato", "sciensiato", "scienziato", "scenziato"],
    esatta: 2,
    spiegazione: "Si scrive «scienziato», come «scienza»."
  },
  {
    id: "ITA-0122", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["iggiene", "igienne", "igene", "igiene"],
    esatta: 3,
    spiegazione: "Si scrive «igiene», con la i dopo la g."
  },
  {
    id: "ITA-0123", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["eficacia", "efficacia", "efficaccia", "efficascia"],
    esatta: 1,
    spiegazione: "Si scrive «efficacia», con due f e una sola c finale."
  },
  {
    id: "ITA-0124", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["daccordo", "d'acordo", "d'accordo", "dacordo"],
    esatta: 2,
    spiegazione: "Si scrive «d'accordo»: «di» con l'apostrofo, e «accordo» con la doppia c."
  },
  {
    id: "ITA-0125", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["qualcun altro", "qualcun' altro", "qualcunaltro", "qualcun'altro"],
    esatta: 0,
    spiegazione: "Al maschile «qualcun» è un troncamento e non vuole l'apostrofo. Al femminile invece si scrive «qualcun'altra»."
  },
  {
    id: "ITA-0126", argomento: "ortografia", livello: 1,
    testo: "Quale forma è scritta correttamente?",
    opzioni: ["un altra", "unaltra", "un' altra", "un'altra"],
    esatta: 3,
    spiegazione: "Al femminile «una» si elide davanti a vocale e prende l'apostrofo: un'altra."
  },
  {
    id: "ITA-0127", argomento: "ortografia", livello: 1,
    testo: "Quale frase è scritta correttamente?",
    opzioni: ["Ho rimesso tutto a posto.", "Ho rimesso tutto apposto.", "Ho rimesso tutto appòsto.", "Ho rimesso tutto a pposto."],
    esatta: 0,
    spiegazione: "«A posto» (in ordine) si scrive staccato. «Apposto» è il participio di «apporre» (es. «una firma apposta»)."
  },
  {
    id: "ITA-0128", argomento: "ortografia", livello: 1,
    testo: "Completa: «Luca ___ sport tutti i giorni.»",
    opzioni: ["fá", "fà", "fa", "fa'"],
    esatta: 2,
    spiegazione: "«Fa» (verbo fare) non vuole l'accento: i monosillabi si accentano solo per distinguerli da parole uguali. «Fa'» con l'apostrofo è l'imperativo."
  },
  {
    id: "ITA-0129", argomento: "ortografia", livello: 1,
    testo: "Completa: «Io non ___ fame.»",
    opzioni: ["o", "hò", "ho", "ò"],
    esatta: 2,
    spiegazione: "«Ho» è il verbo avere e vuole l'h. «O» senza h è una congiunzione («questo o quello»)."
  },
  {
    id: "ITA-0130", argomento: "ortografia", livello: 1,
    testo: "Completa: «Marco ___ bene.»",
    opzioni: ["sta", "stà", "sta'", "stá"],
    esatta: 0,
    spiegazione: "«Sta» (verbo stare) non vuole l'accento. «Sta'» con l'apostrofo è l'imperativo («sta' fermo»)."
  },
  {
    id: "ITA-0131", argomento: "lessico", livello: 2,
    testo: "Qual è il sinonimo di «celere»?",
    opzioni: ["celebre", "lento", "veloce", "nascosto"],
    esatta: 2,
    spiegazione: "«Celere» significa veloce. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0132", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «effimero»?",
    opzioni: ["passeggero", "evidente", "efficace", "duraturo"],
    esatta: 0,
    spiegazione: "«Effimero» significa passeggero. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0133", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «futile»?",
    opzioni: ["utile", "insignificante", "futuro", "importante"],
    esatta: 1,
    spiegazione: "«Futile» significa insignificante. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0134", argomento: "lessico", livello: 2,
    testo: "Qual è il sinonimo di «mesto»?",
    opzioni: ["misto", "triste", "allegro", "modesto"],
    esatta: 1,
    spiegazione: "«Mesto» significa triste. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0135", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «prolisso»?",
    opzioni: ["verboso", "conciso", "preciso", "prolifico"],
    esatta: 0,
    spiegazione: "«Prolisso» significa verboso. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0136", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «perspicace»?",
    opzioni: ["acuto", "ingenuo", "trasparente", "pigro"],
    esatta: 0,
    spiegazione: "«Perspicace» significa acuto. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0137", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «reticente»?",
    opzioni: ["evasivo", "loquace", "ritardatario", "ripetitivo"],
    esatta: 0,
    spiegazione: "«Reticente» significa evasivo. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0138", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «indulgente»?",
    opzioni: ["tollerante", "severo", "indiscreto", "indolente"],
    esatta: 0,
    spiegazione: "«Indulgente» significa tollerante. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0139", argomento: "lessico", livello: 2,
    testo: "Qual è il sinonimo di «impavido»?",
    opzioni: ["immobile", "impaziente", "coraggioso", "pauroso"],
    esatta: 2,
    spiegazione: "«Impavido» significa coraggioso. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0140", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «parsimonioso»?",
    opzioni: ["risparmiatore", "spendaccione", "paziente", "pigro"],
    esatta: 0,
    spiegazione: "«Parsimonioso» significa risparmiatore. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0141", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «ostico»?",
    opzioni: ["esotico", "semplice", "ostinato", "difficile"],
    esatta: 3,
    spiegazione: "«Ostico» significa difficile. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0142", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «tangibile»?",
    opzioni: ["tagliente", "concreto", "astratto", "tangente"],
    esatta: 1,
    spiegazione: "«Tangibile» significa concreto. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0143", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «esimio»?",
    opzioni: ["esile", "modesto", "illustre", "estremo"],
    esatta: 2,
    spiegazione: "«Esimio» significa illustre. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0144", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «astruso»?",
    opzioni: ["astuto", "chiaro", "assurdo", "oscuro"],
    esatta: 3,
    spiegazione: "«Astruso» significa oscuro. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0145", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «alacre»?",
    opzioni: ["operoso", "pigro", "allegro", "acre"],
    esatta: 0,
    spiegazione: "«Alacre» significa operoso. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0146", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «laconico»?",
    opzioni: ["prolisso", "malinconico", "conciso", "lacunoso"],
    esatta: 2,
    spiegazione: "«Laconico» significa conciso. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0147", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «fulgido»?",
    opzioni: ["fulmineo", "opaco", "furioso", "splendente"],
    esatta: 3,
    spiegazione: "«Fulgido» significa splendente. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0148", argomento: "lessico", livello: 2,
    testo: "Qual è il sinonimo di «incauto»?",
    opzioni: ["innocente", "prudente", "incapace", "imprudente"],
    esatta: 3,
    spiegazione: "«Incauto» significa imprudente. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0149", argomento: "lessico", livello: 2,
    testo: "Qual è il sinonimo di «placido»?",
    opzioni: ["tranquillo", "piacevole", "agitato", "pallido"],
    esatta: 0,
    spiegazione: "«Placido» significa tranquillo. Attenzione alle parole che gli somigliano solo nel suono."
  },
  {
    id: "ITA-0150", argomento: "lessico", livello: 3,
    testo: "Qual è il sinonimo di «arguto»?",
    opzioni: ["ottuso", "ingegnoso", "arrogante", "arido"],
    esatta: 1,
    spiegazione: "«Arguto» significa ingegnoso. Attenzione alle parole che gli somigliano solo nel suono."
  },

  // ===== Blocco 4 (ITA-0151 – ITA-0200) =====
  {
    id: "ITA-0151", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «avaro»?",
    opzioni: ["ricco", "generoso", "tirchio", "avido"],
    esatta: 1,
    spiegazione: "Il contrario di «avaro» è «generoso». «Tirchio» ha invece un significato simile a «avaro»."
  },
  {
    id: "ITA-0152", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «ottimista»?",
    opzioni: ["ottuso", "allegro", "ottimo", "pessimista"],
    esatta: 3,
    spiegazione: "Il contrario di «ottimista» è «pessimista»."
  },
  {
    id: "ITA-0153", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «temporaneo»?",
    opzioni: ["temporale", "provvisorio", "tempestivo", "permanente"],
    esatta: 3,
    spiegazione: "Il contrario di «temporaneo» è «permanente». «Provvisorio» ha invece un significato simile a «temporaneo»."
  },
  {
    id: "ITA-0154", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «concavo»?",
    opzioni: ["concreto", "cavo", "convesso", "conico"],
    esatta: 2,
    spiegazione: "Il contrario di «concavo» è «convesso»."
  },
  {
    id: "ITA-0155", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «umile»?",
    opzioni: ["umido", "superbo", "utile", "modesto"],
    esatta: 1,
    spiegazione: "Il contrario di «umile» è «superbo». «Modesto» ha invece un significato simile a «umile»."
  },
  {
    id: "ITA-0156", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «diurno»?",
    opzioni: ["notturno", "giornaliero", "duraturo", "diuretico"],
    esatta: 0,
    spiegazione: "Il contrario di «diurno» è «notturno». «Giornaliero» ha invece un significato simile a «diurno»."
  },
  {
    id: "ITA-0157", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «accrescere»?",
    opzioni: ["accogliere", "accorgersi", "aumentare", "diminuire"],
    esatta: 3,
    spiegazione: "Il contrario di «accrescere» è «diminuire». «Aumentare» ha invece un significato simile a «accrescere»."
  },
  {
    id: "ITA-0158", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «esplicito»?",
    opzioni: ["esperto", "espulso", "chiaro", "implicito"],
    esatta: 3,
    spiegazione: "Il contrario di «esplicito» è «implicito». «Chiaro» ha invece un significato simile a «esplicito»."
  },
  {
    id: "ITA-0159", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «ingenuo»?",
    opzioni: ["innocente", "scaltro", "ingegnoso", "genuino"],
    esatta: 1,
    spiegazione: "Il contrario di «ingenuo» è «scaltro». «Innocente» ha invece un significato simile a «ingenuo»."
  },
  {
    id: "ITA-0160", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «ostile»?",
    opzioni: ["ostinato", "nemico", "ostico", "amichevole"],
    esatta: 3,
    spiegazione: "Il contrario di «ostile» è «amichevole». «Nemico» ha invece un significato simile a «ostile»."
  },
  {
    id: "ITA-0161", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «assenso»?",
    opzioni: ["consenso", "ascesa", "assenza", "dissenso"],
    esatta: 3,
    spiegazione: "Il contrario di «assenso» è «dissenso». «Consenso» ha invece un significato simile a «assenso»."
  },
  {
    id: "ITA-0162", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «vietare»?",
    opzioni: ["vagare", "proibire", "vincolare", "permettere"],
    esatta: 3,
    spiegazione: "Il contrario di «vietare» è «permettere». «Proibire» ha invece un significato simile a «vietare»."
  },
  {
    id: "ITA-0163", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «esordio»?",
    opzioni: ["epilogo", "esempio", "inizio", "esodo"],
    esatta: 0,
    spiegazione: "Il contrario di «esordio» è «epilogo». «Inizio» ha invece un significato simile a «esordio»."
  },
  {
    id: "ITA-0164", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «florido»?",
    opzioni: ["fluido", "fiorito", "prospero", "misero"],
    esatta: 3,
    spiegazione: "Il contrario di «florido» è «misero». «Prospero» ha invece un significato simile a «florido»."
  },
  {
    id: "ITA-0165", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «affabile»?",
    opzioni: ["scontroso", "affidabile", "cordiale", "afflitto"],
    esatta: 0,
    spiegazione: "Il contrario di «affabile» è «scontroso». «Cordiale» ha invece un significato simile a «affabile»."
  },
  {
    id: "ITA-0166", argomento: "lessico", livello: 2,
    testo: "Qual è il contrario di «nitido»?",
    opzioni: ["chiaro", "netto", "nitrito", "offuscato"],
    esatta: 3,
    spiegazione: "Il contrario di «nitido» è «offuscato». «Chiaro» ha invece un significato simile a «nitido»."
  },
  {
    id: "ITA-0167", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «procrastinare»?",
    opzioni: ["proclamare", "procurare", "anticipare", "rinviare"],
    esatta: 3,
    spiegazione: "«Procrastinare» significa rimandare a un altro momento, rinviare."
  },
  {
    id: "ITA-0168", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «ubiquo»?",
    opzioni: ["sempre assente", "obbediente", "presente ovunque", "unico nel suo genere"],
    esatta: 2,
    spiegazione: "«Ubiquo» indica chi o ciò che è (o sembra essere) presente dappertutto."
  },
  {
    id: "ITA-0169", argomento: "lessico", livello: 3,
    testo: "Che cosa significa «dirimere» una questione?",
    opzioni: ["risolverla", "rimandarla", "dirigerla", "aggravarla"],
    esatta: 0,
    spiegazione: "«Dirimere» significa troncare, risolvere una controversia o una questione."
  },
  {
    id: "ITA-0170", argomento: "lessico", livello: 3,
    testo: "Che cosa significa «esautorare»?",
    opzioni: ["autorizzare", "esaurire le forze", "privare dell'autorità", "esaltare"],
    esatta: 2,
    spiegazione: "«Esautorare» significa togliere a qualcuno l'autorità o il potere."
  },
  {
    id: "ITA-0171", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «obsoleto»?",
    opzioni: ["ostinato", "evidente", "superato, antiquato", "nuovissimo"],
    esatta: 2,
    spiegazione: "«Obsoleto» si dice di ciò che non è più in uso perché superato."
  },
  {
    id: "ITA-0172", argomento: "lessico", livello: 3,
    testo: "Che cosa significa «ottemperare» a un ordine?",
    opzioni: ["obbedirvi", "opporvisi", "modificarlo", "ottenerlo"],
    esatta: 0,
    spiegazione: "«Ottemperare» significa conformarsi, obbedire a un ordine o a una norma."
  },
  {
    id: "ITA-0173", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «inopinato»?",
    opzioni: ["inopportuno", "imprevisto", "discutibile", "inutile"],
    esatta: 1,
    spiegazione: "«Inopinato» è ciò che non era stato previsto o pensato."
  },
  {
    id: "ITA-0174", argomento: "lessico", livello: 2,
    testo: "Che cosa significa «pleonastico»?",
    opzioni: ["pieno", "indispensabile", "superfluo", "popolare"],
    esatta: 2,
    spiegazione: "«Pleonastico» si dice di ciò che è in più e non necessario, come una parola ripetuta."
  },
  {
    id: "ITA-0175", argomento: "lessico", livello: 2,
    testo: "Che cos'è un'iperbole?",
    opzioni: ["Una ripetizione di parole", "Un paragone introdotto da «come»", "Un'esagerazione", "Un'attenuazione"],
    esatta: 2,
    spiegazione: "L'iperbole esagera per dare forza al discorso: «te l'ho detto mille volte»."
  },
  {
    id: "ITA-0176", argomento: "lessico", livello: 2,
    testo: "Che cos'è un ossimoro?",
    opzioni: ["Una parola che imita un suono", "La ripetizione di una parola a inizio verso", "Un'esagerazione", "L'unione di due parole di significato opposto"],
    esatta: 3,
    spiegazione: "L'ossimoro accosta due termini contrari: «ghiaccio bollente», «silenzio assordante»."
  },
  {
    id: "ITA-0177", argomento: "lessico", livello: 2,
    testo: "Che cos'è un'onomatopea?",
    opzioni: ["Un errore di ortografia", "Un nome proprio", "Una parola che imita un suono", "Una parola straniera"],
    esatta: 2,
    spiegazione: "Le onomatopee riproducono suoni e rumori: «tic tac», «bau», «drin»."
  },
  {
    id: "ITA-0178", argomento: "lessico", livello: 2,
    testo: "Che cos'è una metafora?",
    opzioni: ["Una parola che imita un suono", "Una domanda senza risposta", "Un'esagerazione", "Un paragone senza «come»"],
    esatta: 3,
    spiegazione: "La metafora sostituisce una parola con un'altra per somiglianza, senza «come»: «sei un leone» invece di «sei coraggioso come un leone»."
  },
  {
    id: "ITA-0179", argomento: "lessico", livello: 2,
    testo: "Che cos'è l'anafora?",
    opzioni: ["Un'esagerazione", "Una parola che imita un suono", "La ripetizione di una parola all'inizio di frasi o versi successivi", "L'unione di due termini opposti"],
    esatta: 2,
    spiegazione: "Esempio: «Per me si va nella città dolente, per me si va nell'etterno dolore…» (Dante)."
  },
  {
    id: "ITA-0180", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «eroe»?",
    opzioni: ["erotrice", "eroessa", "eroa", "eroina"],
    esatta: 3,
    spiegazione: "Il femminile di «eroe» è «eroina»."
  },
  {
    id: "ITA-0181", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «re»?",
    opzioni: ["reina", "regina", "ressa", "rea"],
    esatta: 1,
    spiegazione: "Il femminile di «re» è «regina»."
  },
  {
    id: "ITA-0182", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «dottore»?",
    opzioni: ["dottorina", "dottora", "dottoressa", "dottrice"],
    esatta: 2,
    spiegazione: "Il femminile di «dottore» è «dottoressa»."
  },
  {
    id: "ITA-0183", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «poeta»?",
    opzioni: ["poetaia", "poetessa", "poetrice", "poetina"],
    esatta: 1,
    spiegazione: "Il femminile di «poeta» è «poetessa»."
  },
  {
    id: "ITA-0184", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «imperatore»?",
    opzioni: ["imperatora", "imperatrice", "imperatina", "imperatoressa"],
    esatta: 1,
    spiegazione: "Il femminile di «imperatore» è «imperatrice»."
  },
  {
    id: "ITA-0185", argomento: "parti del discorso", livello: 1,
    testo: "Qual è il femminile di «dio»?",
    opzioni: ["diessa", "dioa", "dea", "dia"],
    esatta: 2,
    spiegazione: "Il femminile di «dio» è «dea»."
  },
  {
    id: "ITA-0186", argomento: "parti del discorso", livello: 1,
    testo: "Quale articolo è corretto con «sciopero»?",
    opzioni: ["lo sciopero", "la sciopero", "il sciopero", "l'sciopero"],
    esatta: 0,
    spiegazione: "Davanti a s + consonante si usa «lo»: lo sciopero, lo studente."
  },
  {
    id: "ITA-0187", argomento: "parti del discorso", livello: 1,
    testo: "Quale articolo è corretto con «zio»?",
    opzioni: ["l'zio", "lo zio", "la zio", "il zio"],
    esatta: 1,
    spiegazione: "Davanti a z si usa «lo»: lo zio, lo zaino."
  },
  {
    id: "ITA-0188", argomento: "parti del discorso", livello: 1,
    testo: "Quale articolo è corretto con «dei (plurale di dio)»?",
    opzioni: ["le dei", "i dei", "gli dei", "li dei"],
    esatta: 2,
    spiegazione: "«Gli dei» è un'eccezione storica: si dice «gli dei» anche se la parola inizia con d."
  },
  {
    id: "ITA-0189", argomento: "parti del discorso", livello: 1,
    testo: "Quale articolo è corretto con «xilofono»?",
    opzioni: ["il xilofono", "la xilofono", "lo xilofono", "l'xilofono"],
    esatta: 2,
    spiegazione: "Davanti a x si usa «lo»: lo xilofono."
  },
  {
    id: "ITA-0190", argomento: "parti del discorso", livello: 1,
    testo: "Quale articolo è corretto con «gnocco»?",
    opzioni: ["lo gnocco", "il gnocco", "l'gnocco", "la gnocco"],
    esatta: 0,
    spiegazione: "Davanti a gn si usa «lo»: lo gnocco, lo gnomo."
  },
  {
    id: "ITA-0191", argomento: "verbi", livello: 2,
    testo: "Completa: «Credo che Luca ___ già partito.»",
    opzioni: ["è", "era", "sia", "fu"],
    esatta: 2,
    spiegazione: "Dopo i verbi di opinione come «credere» si usa il congiuntivo: «credo che sia partito»."
  },
  {
    id: "ITA-0192", argomento: "verbi", livello: 2,
    testo: "Completa: «Speravo che tu ___ venire.»",
    opzioni: ["puoi", "possa", "potessi", "potevi"],
    esatta: 2,
    spiegazione: "Con la principale al passato («speravo») si usa il congiuntivo imperfetto: «potessi»."
  },
  {
    id: "ITA-0193", argomento: "verbi", livello: 2,
    testo: "Completa: «Se ___ ricco, comprerei una barca.»",
    opzioni: ["sono", "fossi", "sarei", "ero"],
    esatta: 1,
    spiegazione: "Periodo ipotetico dell'irrealtà: «se» + congiuntivo imperfetto (fossi) e condizionale (comprerei)."
  },
  {
    id: "ITA-0194", argomento: "verbi", livello: 2,
    testo: "Completa: «Se avessi studiato, ___ l'esame.»",
    opzioni: ["avrei superato", "ho superato", "avevo superato", "avessi superato"],
    esatta: 0,
    spiegazione: "Periodo ipotetico nel passato: «se» + congiuntivo trapassato e condizionale passato."
  },
  {
    id: "ITA-0195", argomento: "verbi", livello: 2,
    testo: "Completa: «Bisogna che tutti ___ le regole.»",
    opzioni: ["rispettassero", "rispettano", "rispettino", "rispetteranno"],
    esatta: 2,
    spiegazione: "«Bisogna che» regge il congiuntivo; con la principale al presente si usa il congiuntivo presente."
  },
  {
    id: "ITA-0196", argomento: "verbi", livello: 2,
    testo: "Completa: «Vorrei che voi ___ più attenti.»",
    opzioni: ["siate", "foste", "sareste", "siete"],
    esatta: 1,
    spiegazione: "Dopo «vorrei» (condizionale) si usa il congiuntivo imperfetto: «vorrei che foste»."
  },
  {
    id: "ITA-0197", argomento: "verbi", livello: 2,
    testo: "Completa: «Mi sembra che oggi ___ freddo.»",
    opzioni: ["fa", "fece", "faccia", "facesse"],
    esatta: 2,
    spiegazione: "Dopo «mi sembra che» si usa il congiuntivo; con la principale al presente, il congiuntivo presente."
  },
  {
    id: "ITA-0198", argomento: "verbi", livello: 2,
    testo: "Completa: «Benché ___ stanco, ha continuato a lavorare.»",
    opzioni: ["era", "è", "sarebbe", "fosse"],
    esatta: 3,
    spiegazione: "«Benché» vuole sempre il congiuntivo. Il fatto è contemporaneo a un'azione passata, quindi congiuntivo imperfetto."
  },
  {
    id: "ITA-0199", argomento: "verbi", livello: 2,
    testo: "Completa: «Qualora ___ problemi, chiamami.»",
    opzioni: ["ci sarebbero", "ci saranno", "ci fossero", "ci sono"],
    esatta: 2,
    spiegazione: "«Qualora» introduce un'ipotesi e vuole il congiuntivo."
  },
  {
    id: "ITA-0200", argomento: "verbi", livello: 2,
    testo: "Completa con la forma di cortesia: «___ un caffè, per favore.»",
    opzioni: ["Voglia", "Vorrò", "Volessi", "Vorrei"],
    esatta: 3,
    spiegazione: "Per chiedere con cortesia si usa il condizionale presente: «vorrei»."
  },

  // ===== Blocco 5 (ITA-0201 – ITA-0250) =====
  {
    id: "ITA-0201", argomento: "verbi", livello: 2,
    testo: "Completa: «Pensavo che Marco ___ già arrivato.»",
    opzioni: ["sarà", "sia", "fosse", "era"],
    esatta: 2,
    spiegazione: "Con la principale al passato («pensavo») e un fatto anteriore si usa il congiuntivo trapassato: «fosse arrivato»."
  },
  {
    id: "ITA-0202", argomento: "verbi", livello: 2,
    testo: "Completa: «È probabile che domani ___.»",
    opzioni: ["pioverebbe", "piove", "piovesse", "piova"],
    esatta: 3,
    spiegazione: "«È probabile che» regge il congiuntivo presente."
  },
  {
    id: "ITA-0203", argomento: "verbi", livello: 2,
    testo: "Completa: «Le mele? Le ho ___ tutte.»",
    opzioni: ["mangiato", "mangiati", "mangiate", "mangiata"],
    esatta: 2,
    spiegazione: "Con l'ausiliare avere, se prima del verbo c'è il pronome «le», il participio concorda: «le ho mangiate»."
  },
  {
    id: "ITA-0204", argomento: "verbi", livello: 2,
    testo: "Completa: «I ragazzi si sono ___ molto alla festa.»",
    opzioni: ["divertita", "divertito", "divertiti", "divertite"],
    esatta: 2,
    spiegazione: "Con l'ausiliare essere il participio concorda con il soggetto: i ragazzi (maschile plurale) → divertiti."
  },
  {
    id: "ITA-0205", argomento: "verbi", livello: 2,
    testo: "Completa: «___ di casa, ho dimenticato le chiavi.»",
    opzioni: ["Uscente", "Uscito", "Uscire", "Uscendo"],
    esatta: 3,
    spiegazione: "Il gerundio «uscendo» indica un'azione contemporanea a quella principale (mentre uscivo)."
  },
  {
    id: "ITA-0206", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «che io fossi»?",
    opzioni: ["Congiuntivo presente", "Condizionale presente", "Congiuntivo imperfetto", "Indicativo imperfetto"],
    esatta: 2,
    spiegazione: "«che io fossi» è congiuntivo imperfetto."
  },
  {
    id: "ITA-0207", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «avrei detto»?",
    opzioni: ["Trapassato prossimo", "Futuro anteriore", "Condizionale passato", "Congiuntivo trapassato"],
    esatta: 2,
    spiegazione: "«avrei detto» è condizionale passato."
  },
  {
    id: "ITA-0208", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «ebbi finito»?",
    opzioni: ["Passato remoto", "Futuro anteriore", "Trapassato prossimo", "Trapassato remoto"],
    esatta: 3,
    spiegazione: "«ebbi finito» è trapassato remoto."
  },
  {
    id: "ITA-0209", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «avrò visto»?",
    opzioni: ["Futuro anteriore", "Futuro semplice", "Condizionale passato", "Passato prossimo"],
    esatta: 0,
    spiegazione: "«avrò visto» è futuro anteriore."
  },
  {
    id: "ITA-0210", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «sono stato»?",
    opzioni: ["Presente", "Trapassato prossimo", "Passato remoto", "Passato prossimo"],
    esatta: 3,
    spiegazione: "«sono stato» è passato prossimo."
  },
  {
    id: "ITA-0211", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «leggendo»?",
    opzioni: ["Gerundio presente", "Participio presente", "Gerundio passato", "Infinito presente"],
    esatta: 0,
    spiegazione: "«leggendo» è gerundio presente."
  },
  {
    id: "ITA-0212", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «che voi abbiate letto»?",
    opzioni: ["Condizionale passato", "Indicativo passato prossimo", "Congiuntivo trapassato", "Congiuntivo passato"],
    esatta: 3,
    spiegazione: "«che voi abbiate letto» è congiuntivo passato."
  },
  {
    id: "ITA-0213", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «mangiavamo»?",
    opzioni: ["Congiuntivo imperfetto", "Indicativo imperfetto", "Condizionale presente", "Passato remoto"],
    esatta: 1,
    spiegazione: "«mangiavamo» è indicativo imperfetto."
  },
  {
    id: "ITA-0214", argomento: "verbi", livello: 2,
    testo: "In quale modo e tempo è la forma «verremmo»?",
    opzioni: ["Condizionale presente", "Futuro semplice", "Passato remoto", "Congiuntivo imperfetto"],
    esatta: 0,
    spiegazione: "«verremmo» è condizionale presente."
  },
  {
    id: "ITA-0215", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Vado a Roma», che cos'è «a Roma»?",
    opzioni: ["Complemento di stato in luogo", "Complemento di moto a luogo", "Complemento di moto da luogo", "Complemento di termine"],
    esatta: 1,
    spiegazione: "Indica il luogo verso cui ci si muove («dove?» con verbo di movimento)."
  },
  {
    id: "ITA-0216", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Sono appena tornato da Milano», che cos'è «da Milano»?",
    opzioni: ["Complemento d'agente", "Complemento di moto a luogo", "Complemento di causa", "Complemento di moto da luogo"],
    esatta: 3,
    spiegazione: "Indica il luogo da cui ci si muove («da dove?»)."
  },
  {
    id: "ITA-0217", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Passeggio per il parco», che cos'è «per il parco»?",
    opzioni: ["Complemento di causa", "Complemento di moto per luogo", "Complemento di fine", "Complemento di stato in luogo"],
    esatta: 1,
    spiegazione: "Indica il luogo attraverso cui ci si muove («per dove?»)."
  },
  {
    id: "ITA-0218", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Abito a Torino», che cos'è «a Torino»?",
    opzioni: ["Complemento di stato in luogo", "Complemento di moto a luogo", "Complemento di termine", "Complemento di tempo"],
    esatta: 0,
    spiegazione: "Indica il luogo in cui ci si trova, senza movimento («dove?»)."
  },
  {
    id: "ITA-0219", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Scrivo con la penna», che cos'è «con la penna»?",
    opzioni: ["Complemento di modo", "Complemento di mezzo", "Complemento di compagnia", "Complemento di materia"],
    esatta: 1,
    spiegazione: "La penna è lo strumento con cui si scrive («con che cosa?»)."
  },
  {
    id: "ITA-0220", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Esco con Marta», che cos'è «con Marta»?",
    opzioni: ["Complemento di compagnia", "Complemento di termine", "Complemento di mezzo", "Complemento di modo"],
    esatta: 0,
    spiegazione: "Indica la persona insieme a cui si fa l'azione («con chi?»)."
  },
  {
    id: "ITA-0221", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Parla con gentilezza», che cos'è «con gentilezza»?",
    opzioni: ["Complemento di mezzo", "Complemento di compagnia", "Complemento di modo", "Complemento di causa"],
    esatta: 2,
    spiegazione: "Indica il modo in cui si compie l'azione («come?»)."
  },
  {
    id: "ITA-0222", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Studio di sera», che cos'è «di sera»?",
    opzioni: ["Complemento di tempo determinato", "Complemento di tempo continuato", "Complemento di modo", "Complemento di specificazione"],
    esatta: 0,
    spiegazione: "Indica quando avviene l'azione («quando?»)."
  },
  {
    id: "ITA-0223", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Ha lavorato per tre ore», che cos'è «per tre ore»?",
    opzioni: ["Complemento di tempo continuato", "Complemento di tempo determinato", "Complemento di causa", "Complemento di fine"],
    esatta: 0,
    spiegazione: "Indica per quanto tempo dura l'azione («per quanto tempo?»)."
  },
  {
    id: "ITA-0224", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Una statua di marmo», che cos'è «di marmo»?",
    opzioni: ["Complemento di specificazione", "Complemento di qualità", "Complemento di origine", "Complemento di materia"],
    esatta: 3,
    spiegazione: "Indica il materiale di cui è fatta la cosa («di che cosa è fatta?»)."
  },
  {
    id: "ITA-0225", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Un uomo dagli occhi azzurri», che cos'è «dagli occhi azzurri»?",
    opzioni: ["Complemento di qualità", "Complemento di specificazione", "Complemento d'agente", "Complemento di moto da luogo"],
    esatta: 0,
    spiegazione: "Indica una caratteristica della persona («con quale qualità?»)."
  },
  {
    id: "ITA-0226", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Il cielo è azzurro», che cos'è «è azzurro»?",
    opzioni: ["Predicato verbale", "Complemento predicativo", "Predicato nominale", "Attributo"],
    esatta: 2,
    spiegazione: "È formato dal verbo essere (copula) e da un aggettivo (parte nominale)."
  },
  {
    id: "ITA-0227", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Luca è stato eletto sindaco», che cos'è «sindaco»?",
    opzioni: ["Complemento predicativo del soggetto", "Complemento oggetto", "Complemento di termine", "Apposizione"],
    esatta: 0,
    spiegazione: "Completa il significato del verbo «essere eletto» riferendosi al soggetto (Luca)."
  },
  {
    id: "ITA-0228", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Lo hanno nominato presidente», che cos'è «presidente»?",
    opzioni: ["Complemento predicativo dell'oggetto", "Apposizione", "Soggetto", "Complemento oggetto"],
    esatta: 0,
    spiegazione: "Completa il verbo «nominare» riferendosi al complemento oggetto («lo»)."
  },
  {
    id: "ITA-0229", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Il ponte fu distrutto dalla piena», che cos'è «dalla piena»?",
    opzioni: ["Complemento d'agente", "Complemento di moto da luogo", "Complemento di causa", "Complemento di causa efficiente"],
    esatta: 3,
    spiegazione: "In una frase passiva indica la cosa (non la persona) che compie l'azione."
  },
  {
    id: "ITA-0230", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Ho comprato il pane per la cena», che cos'è «per la cena»?",
    opzioni: ["Complemento di fine", "Complemento di vantaggio", "Complemento di tempo", "Complemento di causa"],
    esatta: 0,
    spiegazione: "Indica lo scopo per cui si compra il pane («per quale fine?»)."
  },
  {
    id: "ITA-0231", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Marco è più alto di me», che cos'è «di me»?",
    opzioni: ["Complemento di specificazione", "Complemento di paragone", "Complemento di termine", "Complemento di origine"],
    esatta: 1,
    spiegazione: "Indica il secondo termine di un confronto."
  },
  {
    id: "ITA-0232", argomento: "analisi logica", livello: 2,
    testo: "Nella frase «Un bambino di cinque anni», che cos'è «di cinque anni»?",
    opzioni: ["Complemento di tempo continuato", "Complemento di specificazione", "Complemento di età", "Complemento di quantità"],
    esatta: 2,
    spiegazione: "Indica l'età della persona."
  },
  {
    id: "ITA-0233", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Ti chiamo quando arrivo», che tipo di proposizione è «quando arrivo»?",
    opzioni: ["Finale", "Causale", "Relativa", "Temporale"],
    esatta: 3,
    spiegazione: "Indica il momento in cui avviene l'azione principale."
  },
  {
    id: "ITA-0234", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Era così stanco che si addormentò», che tipo di proposizione è «che si addormentò»?",
    opzioni: ["Oggettiva", "Consecutiva", "Relativa", "Causale"],
    esatta: 1,
    spiegazione: "Indica la conseguenza della stanchezza («così… che»)."
  },
  {
    id: "ITA-0235", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Il libro che leggo è bello», che tipo di proposizione è «che leggo»?",
    opzioni: ["Oggettiva", "Consecutiva", "Relativa", "Dichiarativa"],
    esatta: 2,
    spiegazione: "«Che» è un pronome relativo (= il quale) riferito a «libro»."
  },
  {
    id: "ITA-0236", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Dico che hai ragione», che tipo di proposizione è «che hai ragione»?",
    opzioni: ["Relativa", "Causale", "Soggettiva", "Oggettiva"],
    esatta: 3,
    spiegazione: "Fa da complemento oggetto del verbo «dico» (dico che cosa?)."
  },
  {
    id: "ITA-0237", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «È giusto che tu parli», che tipo di proposizione è «che tu parli»?",
    opzioni: ["Relativa", "Oggettiva", "Finale", "Soggettiva"],
    esatta: 3,
    spiegazione: "Fa da soggetto dell'espressione «è giusto» (che cosa è giusto?)."
  },
  {
    id: "ITA-0238", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Mi chiedo se verrà», che tipo di proposizione è «se verrà»?",
    opzioni: ["Temporale", "Interrogativa indiretta", "Oggettiva", "Ipotetica"],
    esatta: 1,
    spiegazione: "Riporta una domanda in modo indiretto, dopo un verbo come «chiedersi»."
  },
  {
    id: "ITA-0239", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Lavora più di quanto pensassi», che tipo di proposizione è «di quanto pensassi»?",
    opzioni: ["Concessiva", "Relativa", "Consecutiva", "Comparativa"],
    esatta: 3,
    spiegazione: "Esprime un confronto con la principale."
  },
  {
    id: "ITA-0240", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Pur essendo stanco, uscì», che tipo di proposizione è «Pur essendo stanco»?",
    opzioni: ["Causale", "Ipotetica", "Concessiva", "Temporale"],
    esatta: 2,
    spiegazione: "Indica una circostanza nonostante la quale avviene il fatto principale (forma implicita con «pur» + gerundio)."
  },
  {
    id: "ITA-0241", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Se vuoi, ti accompagno», che tipo di proposizione è «Se vuoi»?",
    opzioni: ["Temporale", "Causale", "Ipotetica (condizionale)", "Interrogativa indiretta"],
    esatta: 2,
    spiegazione: "Indica la condizione da cui dipende la principale."
  },
  {
    id: "ITA-0242", argomento: "analisi del periodo", livello: 2,
    testo: "Nella frase «Ho studiato molto, ma non ho superato l'esame», che tipo di proposizione è «ma non ho superato l'esame»?",
    opzioni: ["Coordinata copulativa", "Subordinata causale", "Subordinata concessiva", "Coordinata avversativa"],
    esatta: 3,
    spiegazione: "È unita alla prima con «ma», che esprime un contrasto: è una coordinata avversativa."
  },
  {
    id: "ITA-0243", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Il libro che leggo è bello», che cos'è «che»?",
    opzioni: ["Un aggettivo", "Una congiunzione", "Un avverbio", "Un pronome relativo"],
    esatta: 3,
    spiegazione: "Sostituisce «il quale» e si riferisce a «libro»: è un pronome relativo."
  },
  {
    id: "ITA-0244", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Spero che tu venga», che cos'è «che»?",
    opzioni: ["Un pronome relativo", "Un avverbio", "Una congiunzione", "Un aggettivo interrogativo"],
    esatta: 2,
    spiegazione: "Qui «che» unisce due frasi e non sostituisce nessun nome: è una congiunzione."
  },
  {
    id: "ITA-0245", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Questo libro è mio», che cos'è «questo»?",
    opzioni: ["Un avverbio", "Un pronome dimostrativo", "Un aggettivo dimostrativo", "Un articolo"],
    esatta: 2,
    spiegazione: "Accompagna il nome «libro»: è un aggettivo. Da solo («questo è mio») sarebbe un pronome."
  },
  {
    id: "ITA-0246", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Corre molto», che cos'è «molto»?",
    opzioni: ["Un nome", "Un pronome indefinito", "Un avverbio", "Un aggettivo indefinito"],
    esatta: 2,
    spiegazione: "Modifica il verbo «corre»: è un avverbio di quantità. In «molti amici» sarebbe un aggettivo."
  },
  {
    id: "ITA-0247", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Non è venuto nessuno», che cos'è «nessuno»?",
    opzioni: ["Un nome", "Un aggettivo indefinito", "Un pronome indefinito", "Un avverbio"],
    esatta: 2,
    spiegazione: "Sta al posto di un nome (nessuna persona): è un pronome indefinito."
  },
  {
    id: "ITA-0248", argomento: "parti del discorso", livello: 2,
    testo: "Nella frase «Il gatto dorme sotto il tavolo», che cos'è «sotto»?",
    opzioni: ["Una congiunzione", "Un aggettivo", "Una preposizione", "Un avverbio"],
    esatta: 2,
    spiegazione: "Introduce il nome «il tavolo»: è una preposizione (impropria). Da solo («è sotto») sarebbe un avverbio."
  },
  {
    id: "ITA-0249", argomento: "parti del discorso", livello: 2,
    testo: "Quale di questi verbi è intransitivo?",
    opzioni: ["arrivare", "mangiare", "leggere", "scrivere"],
    esatta: 0,
    spiegazione: "Un verbo intransitivo non può avere un complemento oggetto: si arriva, ma non si «arriva qualcosa»."
  },
  {
    id: "ITA-0250", argomento: "parti del discorso", livello: 2,
    testo: "Quale di questi è un nome astratto?",
    opzioni: ["coraggio", "albero", "tavolo", "sedia"],
    esatta: 0,
    spiegazione: "I nomi astratti indicano cose che non si possono percepire con i sensi: sentimenti, qualità, idee."
  }

]);
