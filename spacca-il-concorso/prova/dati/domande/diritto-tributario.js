/* DOMANDE — Diritto tributario
   Valgono per tutti i concorsi che hanno questa materia. Le norme citate vanno ricontrollate quando cambiano le leggi.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'TRI-0001',            // unico e per sempre: prefisso TRI + numero progressivo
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
SPC.domande('diritto-tributario', [

  // ===== Blocco 1 (TRI-0001 – TRI-0050) =====
  {
    id: "TRI-0001", argomento: "principi", livello: 1,
    testo: "Secondo l'articolo 53 della Costituzione, tutti sono tenuti a concorrere alle spese pubbliche:",
    opzioni: ["in ragione della loro capacità contributiva", "in base al numero dei componenti della famiglia", "in parti uguali", "solo se lavoratori dipendenti"],
    esatta: 0,
    spiegazione: "L'articolo 53 lega il dovere di pagare i tributi alla capacità contributiva e stabilisce che il sistema tributario è informato a criteri di progressività."
  },
  {
    id: "TRI-0002", argomento: "principi", livello: 2,
    testo: "Il principio di progressività del sistema tributario significa che:",
    opzioni: ["le imposte aumentano ogni anno", "tutti pagano la stessa somma", "l'aliquota media cresce al crescere della base imponibile", "l'imposta diminuisce con il reddito"],
    esatta: 2,
    spiegazione: "Con la progressività chi ha di più paga in proporzione di più, non solo in valore assoluto."
  },
  {
    id: "TRI-0003", argomento: "principi", livello: 3,
    testo: "L'articolo 23 della Costituzione stabilisce che nessuna prestazione personale o patrimoniale può essere imposta:",
    opzioni: ["se non in base alla legge", "senza il consenso del contribuente", "se non con un decreto del Ministro dell'Economia", "senza un referendum"],
    esatta: 0,
    spiegazione: "È la «riserva di legge» in materia di tributi."
  },
  {
    id: "TRI-0004", argomento: "principi", livello: 2,
    testo: "Qual è la differenza tra imposta e tassa?",
    opzioni: ["Sono la stessa cosa", "La tassa si paga solo una volta, al momento della richiesta, mentre l'imposta si paga ogni anno in base al reddito", "L'imposta si paga solo ai Comuni", "L'imposta non è legata a un servizio specifico; la tassa si paga per un servizio pubblico richiesto"],
    esatta: 3,
    spiegazione: "L'imposta colpisce una manifestazione di ricchezza senza controprestazione; la tassa è dovuta per un servizio che il cittadino chiede, come il rilascio di un documento."
  },
  {
    id: "TRI-0005", argomento: "principi", livello: 2,
    testo: "Quale di queste è un'imposta INDIRETTA?",
    opzioni: ["L'IRAP", "L'IVA", "L'IRPEF", "L'IRES"],
    esatta: 1,
    spiegazione: "Le imposte dirette colpiscono il reddito o il patrimonio (IRPEF, IRES); quelle indirette colpiscono i consumi o gli scambi, come l'IVA."
  },
  {
    id: "TRI-0006", argomento: "principi", livello: 3,
    testo: "Quale legge del 2000 contiene lo Statuto dei diritti del contribuente?",
    opzioni: ["La legge n. 212 del 2000", "La legge n. 241 del 1990", "Il D.P.R. n. 633 del 1972", "Il D.P.R. n. 917 del 1986"],
    esatta: 0,
    spiegazione: "Lo Statuto del contribuente (legge 212/2000) fissa principi come chiarezza delle norme, irretroattività, tutela dell'affidamento e diritto di interpello."
  },
  {
    id: "TRI-0007", argomento: "IRPEF", livello: 1,
    testo: "Che cosa significa la sigla IRPEF?",
    opzioni: ["Imposta regionale sulle persone e le famiglie", "Imposta sul reddito delle persone fisiche", "Imposta regionale sulle produzioni fiscali", "Imposta sui redditi pubblici e finanziari"],
    esatta: 1,
    spiegazione: "L'IRPEF colpisce il reddito delle persone fisiche ed è un'imposta progressiva per scaglioni."
  },
  {
    id: "TRI-0008", argomento: "IRPEF", livello: 2,
    testo: "Quale testo contiene le norme sulle imposte sui redditi (TUIR)?",
    opzioni: ["La legge n. 212 del 2000", "Il D.P.R. n. 917 del 1986", "Il D.P.R. n. 633 del 1972", "Il D.P.R. n. 600 del 1973"],
    esatta: 1,
    spiegazione: "Il Testo unico delle imposte sui redditi è il D.P.R. 917/1986; il D.P.R. 633/1972 riguarda l'IVA, il D.P.R. 600/1973 l'accertamento."
  },
  {
    id: "TRI-0009", argomento: "IRPEF", livello: 3,
    testo: "Quante sono le categorie di reddito previste dal TUIR?",
    opzioni: ["Tre: redditi da lavoro, redditi d'impresa e redditi da immobili, ciascuno con un'aliquota diversa", "Sei: fondiari, di capitale, di lavoro dipendente, di lavoro autonomo, d'impresa e diversi", "Dieci", "Due: dipendente e autonomo"],
    esatta: 1,
    spiegazione: "L'articolo 6 del TUIR elenca sei categorie di reddito."
  },
  {
    id: "TRI-0010", argomento: "IRPEF", livello: 2,
    testo: "Che differenza c'è tra deduzione e detrazione?",
    opzioni: ["La detrazione riduce il reddito, la deduzione l'imposta", "Sono la stessa cosa", "La deduzione vale solo per le imprese", "La deduzione riduce il reddito imponibile, la detrazione riduce l'imposta lorda"],
    esatta: 3,
    spiegazione: "Le deduzioni (oneri deducibili) abbassano il reddito su cui si calcola l'imposta; le detrazioni si sottraggono direttamente dall'imposta."
  },
  {
    id: "TRI-0011", argomento: "IRPEF", livello: 2,
    testo: "Chi è il «sostituto d'imposta»?",
    opzioni: ["Il soggetto, per esempio il datore di lavoro, che trattiene le imposte dalle somme che paga e le versa allo Stato", "Il commercialista o il CAF che, su delega del contribuente, presenta la dichiarazione dei redditi al suo posto", "Il dipendente dell'Agenzia delle Entrate", "Il familiare a carico"],
    esatta: 0,
    spiegazione: "Il datore di lavoro, come sostituto d'imposta, trattiene l'IRPEF dalla busta paga e la versa all'Erario."
  },
  {
    id: "TRI-0012", argomento: "IRPEF", livello: 2,
    testo: "Oltre all'IRPEF statale, sul reddito delle persone fisiche si pagano anche:",
    opzioni: ["l'IRES e l'IRAP", "le accise", "l'IVA e l'IMU sulla prima casa", "le addizionali regionale e comunale"],
    esatta: 3,
    spiegazione: "Regioni e Comuni applicano addizionali all'IRPEF, entro i limiti fissati dalla legge."
  },
  {
    id: "TRI-0013", argomento: "IRPEF", livello: 1,
    testo: "Con quale modello un lavoratore dipendente o un pensionato può presentare in modo semplificato la dichiarazione dei redditi?",
    opzioni: ["Il modello F24", "Il modello ISEE", "Il modello 730", "Il modello Unico IVA"],
    esatta: 2,
    spiegazione: "Il 730 è la dichiarazione semplificata per dipendenti e pensionati; l'Agenzia delle Entrate lo mette a disposizione anche precompilato."
  },
  {
    id: "TRI-0014", argomento: "IVA", livello: 1,
    testo: "Qual è l'aliquota IVA ordinaria in Italia?",
    opzioni: ["4%", "22%", "20%", "10%"],
    esatta: 1,
    spiegazione: "L'aliquota ordinaria è il 22%; esistono aliquote ridotte del 10%, del 5% e del 4% per determinati beni e servizi."
  },
  {
    id: "TRI-0015", argomento: "IVA", livello: 2,
    testo: "Quale decreto disciplina l'IVA?",
    opzioni: ["Il decreto legislativo n. 446 del 1997", "La legge n. 212 del 2000", "Il D.P.R. n. 633 del 1972", "Il D.P.R. n. 917 del 1986"],
    esatta: 2,
    spiegazione: "L'IVA è regolata dal D.P.R. 633/1972. Il d.lgs. 446/1997 ha istituito l'IRAP."
  },
  {
    id: "TRI-0016", argomento: "IVA", livello: 3,
    testo: "Quali sono i tre presupposti perché un'operazione sia soggetta a IVA?",
    opzioni: ["Personale, familiare e patrimoniale", "Formale, sostanziale e temporale", "Economico, sociale e politico", "Oggettivo, soggettivo e territoriale"],
    esatta: 3,
    spiegazione: "Serve una cessione di beni o prestazione di servizi (oggettivo), fatta da un'impresa o un professionista (soggettivo), in Italia (territoriale)."
  },
  {
    id: "TRI-0017", argomento: "IVA", livello: 2,
    testo: "Chi sopporta economicamente l'IVA?",
    opzioni: ["Lo Stato", "Solo il produttore", "Solo il commerciante all'ingrosso", "Il consumatore finale"],
    esatta: 3,
    spiegazione: "Le imprese versano l'IVA ma possono detrarre quella pagata sugli acquisti: il peso finale ricade sul consumatore."
  },
  {
    id: "TRI-0018", argomento: "IVA", livello: 2,
    testo: "Attraverso quale sistema transitano le fatture elettroniche?",
    opzioni: ["Il sito dell'INPS", "Il Sistema di Interscambio (SdI)", "Il registro delle imprese", "La PEC del Comune"],
    esatta: 1,
    spiegazione: "Le fatture elettroniche sono inviate e ricevute attraverso il Sistema di Interscambio gestito dall'Agenzia delle Entrate."
  },
  {
    id: "TRI-0019", argomento: "IVA", livello: 1,
    testo: "Da quante cifre è composta la partita IVA?",
    opzioni: ["9", "16", "13", "11"],
    esatta: 3,
    spiegazione: "La partita IVA ha 11 cifre; il codice fiscale delle persone fisiche ha 16 caratteri alfanumerici."
  },
  {
    id: "TRI-0020", argomento: "altre imposte", livello: 2,
    testo: "Quale imposta colpisce il reddito delle società di capitali?",
    opzioni: ["La TARI", "L'IRES", "L'IMU", "L'IRPEF"],
    esatta: 1,
    spiegazione: "L'IRES (imposta sul reddito delle società) ha un'aliquota ordinaria del 24%."
  },
  {
    id: "TRI-0021", argomento: "altre imposte", livello: 2,
    testo: "L'IRAP è un'imposta:",
    opzioni: ["comunale sui rifiuti", "europea sui consumi", "regionale sulle attività produttive", "statale sulle successioni"],
    esatta: 2,
    spiegazione: "L'IRAP è l'imposta regionale sulle attività produttive, istituita nel 1997."
  },
  {
    id: "TRI-0022", argomento: "altre imposte", livello: 2,
    testo: "Quale tributo locale riguarda il possesso di immobili, con esenzione per l'abitazione principale non di lusso?",
    opzioni: ["La TARI", "L'IRAP", "L'imposta di bollo", "L'IMU"],
    esatta: 3,
    spiegazione: "L'IMU è l'imposta municipale sugli immobili; non si paga sull'abitazione principale, salvo quelle di lusso."
  },
  {
    id: "TRI-0023", argomento: "altre imposte", livello: 1,
    testo: "La TARI è il tributo comunale che finanzia:",
    opzioni: ["l'illuminazione pubblica", "i trasporti regionali", "il servizio di raccolta e smaltimento dei rifiuti", "le scuole statali"],
    esatta: 2,
    spiegazione: "La TARI copre i costi del servizio rifiuti."
  },
  {
    id: "TRI-0024", argomento: "altre imposte", livello: 2,
    testo: "Le accise sono imposte che colpiscono in particolare:",
    opzioni: ["carburanti, alcolici, tabacchi ed energia", "gli immobili", "i redditi da lavoro", "le donazioni"],
    esatta: 0,
    spiegazione: "Le accise sono imposte sulla produzione o sul consumo di alcuni prodotti; sono gestite dall'Agenzia delle Dogane e dei Monopoli."
  },
  {
    id: "TRI-0025", argomento: "altre imposte", livello: 3,
    testo: "Che cos'è la «cedolare secca»?",
    opzioni: ["Un'imposta sui conti correnti", "Un regime facoltativo di tassazione dei canoni di locazione delle abitazioni, con imposta sostitutiva", "Un'imposta fissa applicata sulle cedole dei titoli di Stato e delle obbligazioni, trattenuta dalla banca", "Una tassa sulle successioni"],
    esatta: 1,
    spiegazione: "Con la cedolare secca il proprietario paga un'imposta sostitutiva sui canoni (21%, o 10% per i contratti a canone concordato) invece dell'IRPEF."
  },
  {
    id: "TRI-0026", argomento: "altre imposte", livello: 3,
    testo: "Quali imposte si pagano, tra le altre, quando si compra una casa?",
    opzioni: ["Solo l'imposta di bollo", "Le imposte di registro, ipotecaria e catastale (oppure l'IVA se il venditore è un'impresa)", "L'IRES e l'IRAP, calcolate sul prezzo indicato nell'atto di compravendita firmato dal notaio", "La TARI e l'IMU arretrate"],
    esatta: 1,
    spiegazione: "Sui trasferimenti immobiliari si applicano imposta di registro, ipotecaria e catastale; se vende un'impresa costruttrice può applicarsi l'IVA."
  },
  {
    id: "TRI-0027", argomento: "altre imposte", livello: 2,
    testo: "Il regime forfettario per le partite IVA può essere usato, di regola, da chi ha ricavi o compensi annui non superiori a:",
    opzioni: ["1 milione di euro", "150.000 euro", "85.000 euro", "30.000 euro"],
    esatta: 2,
    spiegazione: "Dal 2023 la soglia del regime forfettario è di 85.000 euro; l'imposta sostitutiva è del 15% (5% per i primi cinque anni di nuova attività, a certe condizioni)."
  },
  {
    id: "TRI-0028", argomento: "adempimenti", livello: 1,
    testo: "Da quanti caratteri è composto il codice fiscale di una persona fisica?",
    opzioni: ["11", "9", "20", "16"],
    esatta: 3,
    spiegazione: "Il codice fiscale delle persone fisiche ha 16 caratteri tra lettere e numeri, calcolati da cognome, nome, data e luogo di nascita e sesso."
  },
  {
    id: "TRI-0029", argomento: "adempimenti", livello: 1,
    testo: "Con quale modello si pagano la maggior parte delle imposte e dei contributi?",
    opzioni: ["Il modello 730", "Il modello ISEE", "Il modello F24", "Il modello CUD"],
    esatta: 2,
    spiegazione: "L'F24 permette di versare imposte, contributi e premi, anche compensando crediti e debiti."
  },
  {
    id: "TRI-0030", argomento: "adempimenti", livello: 2,
    testo: "Che cos'è il «cassetto fiscale»?",
    opzioni: ["Il servizio online dell'Agenzia delle Entrate che permette di consultare i propri dati fiscali", "Un modulo per chiedere i rimborsi", "L'archivio cartaceo in cui il commercialista conserva per dieci anni le dichiarazioni dei clienti", "Un conto corrente per pagare le tasse"],
    esatta: 0,
    spiegazione: "Nel cassetto fiscale si trovano dichiarazioni, versamenti, rimborsi e altri dati fiscali del contribuente."
  },
  {
    id: "TRI-0031", argomento: "adempimenti", livello: 2,
    testo: "Che cos'è il «ravvedimento operoso»?",
    opzioni: ["Il ricorso al giudice tributario", "Un condono decennale", "La possibilità di regolarizzare spontaneamente errori o ritardi pagando sanzioni ridotte", "La richiesta di pagare a rate una cartella esattoriale già notificata, senza interessi né sanzioni"],
    esatta: 2,
    spiegazione: "Il contribuente può correggere da solo violazioni e omessi versamenti, prima che siano contestati, con sanzioni ridotte."
  },
  {
    id: "TRI-0032", argomento: "adempimenti", livello: 3,
    testo: "Che cos'è l'interpello?",
    opzioni: ["La richiesta all'Agenzia delle Entrate di un parere su come applicare una norma tributaria a un caso concreto", "L'interrogazione con cui un parlamentare chiede al Ministro dell'Economia chiarimenti su una nuova imposta", "Un controllo a sorpresa della Guardia di Finanza", "La notifica di una cartella"],
    esatta: 0,
    spiegazione: "Con l'interpello, previsto dallo Statuto del contribuente, il contribuente chiede un parere preventivo; la risposta vincola l'amministrazione su quel caso."
  },
  {
    id: "TRI-0033", argomento: "accertamento", livello: 2,
    testo: "Con quale atto l'Agenzia delle Entrate contesta al contribuente un maggior reddito o un'imposta non versata?",
    opzioni: ["La dichiarazione precompilata", "Il modello F24", "L'avviso di accertamento", "La cartella esattoriale"],
    esatta: 2,
    spiegazione: "L'avviso di accertamento è l'atto con cui l'amministrazione rettifica la dichiarazione o accerta un reddito non dichiarato."
  },
  {
    id: "TRI-0034", argomento: "accertamento", livello: 3,
    testo: "Per le imposte sui redditi, entro quale termine l'Agenzia può, di regola, notificare l'avviso di accertamento se la dichiarazione è stata presentata?",
    opzioni: ["Entro un anno", "Non c'è alcun termine", "Entro il 31 dicembre del decimo anno", "Entro il 31 dicembre del quinto anno successivo a quello di presentazione"],
    esatta: 3,
    spiegazione: "Il termine ordinario è il 31 dicembre del quinto anno successivo; in caso di dichiarazione omessa diventa il settimo."
  },
  {
    id: "TRI-0035", argomento: "accertamento", livello: 2,
    testo: "Che differenza c'è tra evasione ed elusione fiscale?",
    opzioni: ["L'evasione riguarda solo le imprese", "Sono la stessa cosa", "L'evasione viola la legge nascondendo redditi; l'elusione usa operazioni formalmente lecite per ottenere vantaggi fiscali indebiti", "L'elusione è sempre un reato più grave dell'evasione, perché riguarda importi più alti; l'evasione è solo un illecito amministrativo"],
    esatta: 2,
    spiegazione: "L'elusione (o abuso del diritto, articolo 10-bis dello Statuto del contribuente) aggira lo scopo delle norme senza violarle formalmente; l'evasione le viola."
  },
  {
    id: "TRI-0036", argomento: "riscossione", livello: 2,
    testo: "Quale ente ha sostituito Equitalia nella riscossione nazionale dei tributi?",
    opzioni: ["Agenzia delle Entrate-Riscossione", "La Banca d'Italia", "L'INPS", "Poste Italiane"],
    esatta: 0,
    spiegazione: "Dal 1° luglio 2017 la riscossione è affidata ad Agenzia delle Entrate-Riscossione, ente pubblico economico."
  },
  {
    id: "TRI-0037", argomento: "riscossione", livello: 2,
    testo: "Con quale atto l'agente della riscossione chiede il pagamento delle somme iscritte a ruolo?",
    opzioni: ["L'avviso di accertamento", "La cartella di pagamento", "Il modello 730", "La fattura elettronica"],
    esatta: 1,
    spiegazione: "La cartella di pagamento contiene le somme dovute e l'invito a pagarle entro 60 giorni dalla notifica."
  },
  {
    id: "TRI-0038", argomento: "contenzioso", livello: 2,
    testo: "Come si chiamano oggi i giudici tributari di primo e secondo grado?",
    opzioni: ["Commissioni tributarie provinciali e regionali", "Corti di giustizia tributaria di primo e di secondo grado", "Corti dei conti regionali", "Tribunali amministrativi regionali"],
    esatta: 1,
    spiegazione: "Con la riforma del 2022 (legge 130/2022) le Commissioni tributarie sono diventate Corti di giustizia tributaria."
  },
  {
    id: "TRI-0039", argomento: "contenzioso", livello: 2,
    testo: "Entro quale termine si presenta, di regola, il ricorso contro un atto impositivo davanti al giudice tributario?",
    opzioni: ["120 giorni dalla notifica", "60 giorni dalla notifica", "30 giorni", "1 anno"],
    esatta: 1,
    spiegazione: "Il ricorso va notificato entro 60 giorni dalla notifica dell'atto impugnato."
  },
  {
    id: "TRI-0040", argomento: "contenzioso", livello: 3,
    testo: "Quale giudice decide in ultimo grado le controversie tributarie, per motivi di legittimità?",
    opzioni: ["La Corte costituzionale", "La Corte dei conti", "La Corte di cassazione", "Il Consiglio di Stato"],
    esatta: 2,
    spiegazione: "Contro le sentenze delle Corti di giustizia tributaria di secondo grado si ricorre in Cassazione."
  },
  {
    id: "TRI-0041", argomento: "amministrazione finanziaria", livello: 2,
    testo: "Da quale Ministero sono vigilate le Agenzie fiscali, come l'Agenzia delle Entrate?",
    opzioni: ["Dalla Presidenza della Repubblica", "Dal Ministero dell'Economia e delle Finanze", "Dal Ministero della Giustizia", "Dal Ministero dell'Interno"],
    esatta: 1,
    spiegazione: "Le Agenzie fiscali operano sotto la vigilanza del MEF, con cui stipulano convenzioni sugli obiettivi."
  },
  {
    id: "TRI-0042", argomento: "amministrazione finanziaria", livello: 2,
    testo: "Quale di queste NON è un'Agenzia fiscale?",
    opzioni: ["L'Agenzia del Demanio", "L'Agenzia delle Entrate", "L'INPS", "L'Agenzia delle Dogane e dei Monopoli"],
    esatta: 2,
    spiegazione: "L'INPS è l'ente di previdenza sociale. Le Agenzie fiscali sono Entrate, Dogane e Monopoli e Demanio."
  },
  {
    id: "TRI-0043", argomento: "amministrazione finanziaria", livello: 3,
    testo: "Dal 2012 l'Agenzia del Territorio, che gestiva il catasto, è stata incorporata:",
    opzioni: ["nell'Agenzia del Demanio", "nell'Agenzia delle Entrate", "nell'ISTAT", "nei Comuni"],
    esatta: 1,
    spiegazione: "Dal 1° dicembre 2012 catasto e servizi di pubblicità immobiliare sono gestiti dall'Agenzia delle Entrate."
  },
  {
    id: "TRI-0044", argomento: "amministrazione finanziaria", livello: 2,
    testo: "Quale corpo di polizia ha compiti di polizia economico-finanziaria e collabora con l'Agenzia delle Entrate nei controlli fiscali?",
    opzioni: ["I Vigili del fuoco", "La Polizia postale", "La Guardia di Finanza", "La Polizia locale"],
    esatta: 2,
    spiegazione: "La Guardia di Finanza è la forza di polizia a ordinamento militare con competenza generale in materia economica e finanziaria."
  },
  {
    id: "TRI-0045", argomento: "amministrazione finanziaria", livello: 2,
    testo: "Che cos'è la rendita catastale?",
    opzioni: ["L'affitto incassato dal proprietario", "Il prezzo di mercato di una casa, stabilito ogni anno dal notaio", "Il valore attribuito dal catasto a un immobile, usato per calcolare diverse imposte", "Il mutuo residuo"],
    esatta: 2,
    spiegazione: "La rendita catastale, moltiplicata per specifici coefficienti, è la base per IMU, imposte di registro e altri tributi."
  },
  {
    id: "TRI-0046", argomento: "adempimenti", livello: 2,
    testo: "Chi predispone la dichiarazione dei redditi precompilata?",
    opzioni: ["Il Comune di residenza", "L'INPS", "L'Agenzia delle Entrate", "Il datore di lavoro"],
    esatta: 2,
    spiegazione: "L'Agenzia delle Entrate mette a disposizione online la dichiarazione precompilata, con i dati di redditi, spese sanitarie, mutui e altri oneri."
  },
  {
    id: "TRI-0047", argomento: "principi", livello: 2,
    testo: "L'evasione fiscale consiste nel:",
    opzioni: ["pagare le imposte in ritardo con ravvedimento", "chiedere un rimborso", "sottrarsi in modo illecito al pagamento delle imposte dovute", "scegliere legalmente un regime fiscale più conveniente"],
    esatta: 2,
    spiegazione: "Evadere significa non dichiarare redditi o non pagare imposte dovute, violando la legge."
  },
  {
    id: "TRI-0048", argomento: "adempimenti", livello: 2,
    testo: "Con quale documento i commercianti al dettaglio certificano oggi le vendite, trasmettendo i dati all'Agenzia delle Entrate?",
    opzioni: ["La bolla di accompagnamento", "La ricevuta fiscale cartacea, compilata a mano e conservata dal commerciante per dieci anni", "Il modello 730", "Il documento commerciale, con memorizzazione e invio telematico dei corrispettivi"],
    esatta: 3,
    spiegazione: "Lo scontrino tradizionale è stato sostituito dal documento commerciale emesso con registratori telematici, che inviano i dati dei corrispettivi all'Agenzia delle Entrate."
  },
  {
    id: "TRI-0049", argomento: "altre imposte", livello: 2,
    testo: "La tassa automobilistica (il cosiddetto «bollo auto») è un tributo:",
    opzioni: ["regionale", "europeo", "comunale", "dovuto solo alla motorizzazione civile"],
    esatta: 0,
    spiegazione: "Il bollo auto è riscosso dalle Regioni (in alcune, tramite convenzioni con l'Agenzia delle Entrate o l'ACI)."
  },
  {
    id: "TRI-0050", argomento: "IRPEF", livello: 3,
    testo: "Che cosa si intende per «no tax area»?",
    opzioni: ["Il periodo dell'anno in cui non si pagano imposte", "Una zona d'Italia esente da tasse", "La fascia di reddito al di sotto della quale, grazie alle detrazioni, non si paga IRPEF", "L'insieme dei redditi esclusi dalla dichiarazione"],
    esatta: 2,
    spiegazione: "Per alcuni redditi bassi le detrazioni azzerano l'imposta lorda: è la cosiddetta no tax area."
  },
  {"id": "TRI-0051", "argomento": "principi", "livello": 2, "testo": "Qual è la differenza tra imposta diretta e indiretta?", "opzioni": ["La diretta colpisce il reddito o il patrimonio; l'indiretta colpisce consumi, scambi o trasferimenti", "La diretta si paga in contanti, l'indiretta con bonifico", "La diretta è statale, l'indiretta è sempre comunale", "Non c'è differenza"], "esatta": 0, "spiegazione": "IRPEF e IRES sono dirette; IVA, accise e imposta di registro sono indirette."},
  {"id": "TRI-0052", "argomento": "principi", "livello": 2, "testo": "Che cos'è un contributo nel diritto tributario?", "opzioni": ["Un prelievo legato a un vantaggio particolare che deriva a un gruppo da un'opera o attività pubblica", "Una donazione volontaria", "Un'imposta sui consumi", "Una sanzione"], "esatta": 0, "spiegazione": "I tributi si distinguono tradizionalmente in imposte, tasse e contributi."},
  {"id": "TRI-0053", "argomento": "principi", "livello": 2, "testo": "Quali sono gli elementi essenziali di un tributo?", "opzioni": ["Presupposto, soggetto passivo, base imponibile e aliquota", "Solo l'importo", "Il nome dell'ufficio e la data", "La firma del contribuente"], "esatta": 0, "spiegazione": "Per l'art. 23 della Costituzione questi elementi devono essere fissati dalla legge (riserva di legge)."},
  {"id": "TRI-0054", "argomento": "principi", "livello": 2, "testo": "Che cos'è la base imponibile?", "opzioni": ["La grandezza su cui si applica l'aliquota per calcolare l'imposta", "L'imposta finale da pagare", "Il reddito esente", "Il numero di contribuenti"], "esatta": 0, "spiegazione": "Ad esempio, nell'IRPEF è il reddito complessivo meno gli oneri deducibili."},
  {"id": "TRI-0055", "argomento": "principi", "livello": 2, "testo": "Che cos'è un'aliquota marginale?", "opzioni": ["L'aliquota applicata alla parte di reddito che rientra in uno scaglione", "L'aliquota media su tutto il reddito", "Un'aliquota agevolata per i giovani", "Una sanzione"], "esatta": 0, "spiegazione": "Nel sistema a scaglioni, ogni aliquota si applica solo alla parte di reddito del relativo scaglione."},
  {"id": "TRI-0056", "argomento": "principi", "livello": 2, "testo": "Che cosa prevede lo Statuto del contribuente sulla retroattività delle norme tributarie?", "opzioni": ["Di regola le norme tributarie non hanno effetto retroattivo", "Sono sempre retroattive", "Valgono solo per i redditi futuri di cinque anni", "Valgono solo per le imprese"], "esatta": 0, "spiegazione": "Lo prevede l'art. 3 della legge 212/2000."},
  {"id": "TRI-0057", "argomento": "principi", "livello": 2, "testo": "Che cosa prevede il principio del contraddittorio introdotto nel 2023 nello Statuto del contribuente?", "opzioni": ["Prima di adottare un atto impugnabile, l'amministrazione deve, di regola, comunicare lo schema di atto e dare al contribuente un termine per osservazioni", "Il contribuente non può mai difendersi", "Il giudice decide senza ascoltare le parti", "Il contribuente deve pagare prima di parlare"], "esatta": 0, "spiegazione": "La riforma fiscale (d.lgs. 219/2023) ha introdotto l'art. 6-bis nella legge 212/2000."},
  {"id": "TRI-0058", "argomento": "principi", "livello": 2, "testo": "Che cos'è il divieto di doppia imposizione?", "opzioni": ["Lo stesso presupposto non può essere tassato due volte nei confronti dello stesso soggetto", "Il divieto di pagare due tasse in un anno", "Il divieto di avere due lavori", "Il divieto di avere due residenze"], "esatta": 0, "spiegazione": "Esistono anche convenzioni internazionali contro le doppie imposizioni tra Stati."},
  {"id": "TRI-0059", "argomento": "IRPEF", "livello": 2, "testo": "Quali sono le categorie di reddito del TUIR?", "opzioni": ["Fondiari, di capitale, di lavoro dipendente, di lavoro autonomo, d'impresa, diversi", "Solo lavoro dipendente e pensioni", "Alti, medi e bassi", "Nazionali ed esteri soltanto"], "esatta": 0, "spiegazione": "Le sei categorie sono elencate all'art. 6 del TUIR (DPR 917/1986)."},
  {"id": "TRI-0060", "argomento": "IRPEF", "livello": 2, "testo": "I redditi fondiari comprendono:", "opzioni": ["I redditi dominicali e agrari dei terreni e i redditi dei fabbricati", "Gli interessi bancari", "Gli stipendi", "I dividendi"], "esatta": 0, "spiegazione": "Sono determinati di regola in base alle rendite catastali."},
  {"id": "TRI-0061", "argomento": "IRPEF", "livello": 2, "testo": "Le pensioni sono considerate, ai fini IRPEF:", "opzioni": ["Redditi assimilati al lavoro dipendente", "Redditi d'impresa", "Redditi fondiari", "Redditi esenti"], "esatta": 0, "spiegazione": "Il TUIR equipara le pensioni ai redditi di lavoro dipendente."},
  {"id": "TRI-0062", "argomento": "IRPEF", "livello": 2, "testo": "Quale periodo d'imposta si usa per l'IRPEF?", "opzioni": ["L'anno solare", "Il trimestre", "L'anno scolastico", "Due anni"], "esatta": 0, "spiegazione": "L'imposta è dovuta per anni solari, a ciascuno dei quali corrisponde un'obbligazione autonoma."},
  {"id": "TRI-0063", "argomento": "IRPEF", "livello": 2, "testo": "Che cosa sono gli oneri detraibili, come le spese mediche?", "opzioni": ["Spese che danno diritto a ridurre l'imposta lorda di una percentuale", "Spese che aumentano il reddito", "Spese non dichiarabili", "Spese rimborsate dall'INPS"], "esatta": 0, "spiegazione": "Per le spese sanitarie la detrazione è del 19% sulla parte che supera la franchigia di 129,11 euro."},
  {"id": "TRI-0064", "argomento": "IRPEF", "livello": 2, "testo": "Che cosa sono le detrazioni per familiari a carico?", "opzioni": ["Riduzioni dell'imposta per coniuge e altri familiari che hanno redditi sotto una certa soglia", "Contributi pagati dai familiari", "Sanzioni per chi ha familiari", "Deduzioni dal patrimonio"], "esatta": 0, "spiegazione": "Per i figli sotto i 21 anni le detrazioni sono state sostituite dall'Assegno unico universale."},
  {"id": "TRI-0065", "argomento": "IRPEF", "livello": 2, "testo": "Che cos'è l'Assegno unico universale?", "opzioni": ["Un sostegno economico mensile per i figli a carico, erogato dall'INPS in base all'ISEE", "Un rimborso IVA", "Una pensione di vecchiaia", "Un bonus per le imprese"], "esatta": 0, "spiegazione": "È stato introdotto dal 2022 e ha sostituito diverse misure precedenti."},
  {"id": "TRI-0066", "argomento": "IRPEF", "livello": 2, "testo": "Che cos'è il modello Redditi Persone Fisiche?", "opzioni": ["La dichiarazione dei redditi per chi non usa il 730 o ha redditi non dichiarabili con esso", "Il modello per pagare l'IVA", "La busta paga", "Il modello per l'IMU"], "esatta": 0, "spiegazione": "Si chiamava in passato modello Unico."},
  {"id": "TRI-0067", "argomento": "IRPEF", "livello": 2, "testo": "Che cos'è la Certificazione Unica (CU)?", "opzioni": ["Il documento con cui il sostituto d'imposta attesta i redditi pagati e le ritenute operate", "Un certificato di residenza", "Un attestato di laurea", "Un documento catastale"], "esatta": 0, "spiegazione": "Il datore di lavoro o l'ente pensionistico la consegna ogni anno."},
  {"id": "TRI-0068", "argomento": "IRPEF", "livello": 2, "testo": "Che cos'è il conguaglio fiscale?", "opzioni": ["Il ricalcolo delle imposte dovute che il sostituto d'imposta effettua a fine anno o a fine rapporto", "Una multa", "Un rimborso INPS", "Un condono"], "esatta": 0, "spiegazione": "Con il conguaglio si sistemano differenze tra ritenute versate e imposta effettiva."},
  {"id": "TRI-0069", "argomento": "IRPEF", "livello": 2, "testo": "Che cos'è l'ISEE?", "opzioni": ["L'indicatore della situazione economica equivalente, usato per accedere a prestazioni agevolate", "Un'imposta sugli immobili", "Un'aliquota IRPEF", "Il codice dell'azienda"], "esatta": 0, "spiegazione": "Si ottiene presentando la DSU (Dichiarazione sostitutiva unica)."},
  {"id": "TRI-0070", "argomento": "IVA", "livello": 2, "testo": "Quali sono le aliquote IVA ridotte in Italia?", "opzioni": ["4%, 5% e 10%", "2% e 8%", "15% e 20%", "Non esistono aliquote ridotte"], "esatta": 0, "spiegazione": "L'aliquota ordinaria è il 22%; le ridotte si applicano a beni e servizi indicati dalla legge."},
  {"id": "TRI-0071", "argomento": "IVA", "livello": 2, "testo": "A quali beni si applica di solito l'IVA al 4%?", "opzioni": ["Beni di prima necessità come alcuni alimenti di base, libri e giornali", "Automobili di lusso", "Gioielli", "Sigarette"], "esatta": 0, "spiegazione": "Ad esempio pane, latte fresco, frutta e verdura e libri."},
  {"id": "TRI-0072", "argomento": "IVA", "livello": 2, "testo": "Che cos'è il reverse charge (inversione contabile)?", "opzioni": ["Un meccanismo per cui l'IVA è versata dal cliente invece che dal fornitore", "Il rimborso dell'IVA ai turisti", "Un'imposta sulle esportazioni", "Uno sconto in fattura"], "esatta": 0, "spiegazione": "Si applica in alcuni settori, come l'edilizia, per contrastare le frodi."},
  {"id": "TRI-0073", "argomento": "IVA", "livello": 2, "testo": "Che cos'è lo split payment?", "opzioni": ["Il meccanismo per cui la PA paga al fornitore l'imponibile e versa direttamente l'IVA all'Erario", "Il pagamento rateale dell'IVA", "Il rimborso dell'IVA ai privati", "L'esenzione IVA per gli enti locali"], "esatta": 0, "spiegazione": "È applicato alle forniture verso le pubbliche amministrazioni."},
  {"id": "TRI-0074", "argomento": "IVA", "livello": 2, "testo": "Come si calcola, in linea generale, l'IVA da versare per un'impresa?", "opzioni": ["IVA sulle vendite meno IVA sugli acquisti detraibile", "IVA sulle vendite più IVA sugli acquisti", "Il 22% del reddito annuo", "Un importo fisso stabilito dal Comune"], "esatta": 0, "spiegazione": "È il meccanismo della detrazione dell'imposta pagata a monte."},
  {"id": "TRI-0075", "argomento": "IVA", "livello": 2, "testo": "Le esportazioni di beni verso Paesi fuori dall'UE sono di regola:", "opzioni": ["Non imponibili IVA", "Soggette all'IVA del 22%", "Soggette a IVA doppia", "Vietate"], "esatta": 0, "spiegazione": "Le cessioni all'esportazione non sono imponibili, pur restando operazioni rilevanti ai fini IVA."},
  {"id": "TRI-0076", "argomento": "IVA", "livello": 2, "testo": "Che cos'è la dichiarazione IVA annuale?", "opzioni": ["La dichiarazione con cui il soggetto IVA riepiloga le operazioni dell'anno", "La fattura emessa a un cliente", "Il versamento dell'IMU", "Il modello 730"], "esatta": 0, "spiegazione": "Si presenta telematicamente all'Agenzia delle Entrate."},
  {"id": "TRI-0077", "argomento": "imprese", "livello": 2, "testo": "Qual è l'aliquota ordinaria dell'IRES?", "opzioni": ["24%", "33%", "12%", "43%"], "esatta": 0, "spiegazione": "Dal 2017 l'aliquota IRES è del 24%."},
  {"id": "TRI-0078", "argomento": "imprese", "livello": 2, "testo": "Su quale base si calcola l'IRAP?", "opzioni": ["Sul valore della produzione netta", "Sull'utile distribuito ai soci", "Sul fatturato lordo", "Sul patrimonio immobiliare"], "esatta": 0, "spiegazione": "L'IRAP è un'imposta regionale istituita dal d.lgs. 446/1997."},
  {"id": "TRI-0079", "argomento": "imprese", "livello": 2, "testo": "Che cosa sono gli ammortamenti nel reddito d'impresa?", "opzioni": ["La ripartizione del costo di un bene durevole su più esercizi", "Un debito verso la banca", "Una sanzione fiscale", "Un'entrata straordinaria"], "esatta": 0, "spiegazione": "I coefficienti di ammortamento fiscalmente deducibili sono fissati con decreto ministeriale."},
  {"id": "TRI-0080", "argomento": "imprese", "livello": 2, "testo": "Che cos'è il concordato preventivo biennale?", "opzioni": ["Un accordo con cui il contribuente accetta una proposta del Fisco sul reddito dei due anni successivi", "Una procedura fallimentare", "Un condono edilizio", "Una forma di assunzione"], "esatta": 0, "spiegazione": "È stato introdotto dalla riforma fiscale con il d.lgs. 13/2024."},
  {"id": "TRI-0081", "argomento": "imprese", "livello": 2, "testo": "Che cosa sono gli ISA?", "opzioni": ["Gli Indici sintetici di affidabilità fiscale, che attribuiscono un voto alle imprese e ai professionisti", "Imposte sugli acquisti", "Istituti di sorveglianza amministrativa", "Un tipo di fattura"], "esatta": 0, "spiegazione": "Hanno sostituito gli studi di settore; un voto alto dà accesso a benefici premiali."},
  {"id": "TRI-0082", "argomento": "accertamento", "livello": 2, "testo": "Che cos'è il controllo formale delle dichiarazioni (art. 36-ter DPR 600/1973)?", "opzioni": ["Il controllo che confronta i dati dichiarati con i documenti, ad esempio per detrazioni e ritenute", "Un'ispezione della Guardia di Finanza in azienda", "Il controllo della residenza", "Un esame del catasto"], "esatta": 0, "spiegazione": "Il contribuente può essere invitato a esibire ricevute e documenti."},
  {"id": "TRI-0083", "argomento": "accertamento", "livello": 2, "testo": "Che cos'è l'accertamento sintetico (redditometro)?", "opzioni": ["La determinazione del reddito in base alle spese sostenute dal contribuente", "Il calcolo dell'IVA", "Il controllo degli scontrini", "La stima del valore di un immobile"], "esatta": 0, "spiegazione": "Si basa sul principio che le spese devono essere coerenti con il reddito dichiarato."},
  {"id": "TRI-0084", "argomento": "accertamento", "livello": 2, "testo": "Che cos'è l'accertamento con adesione?", "opzioni": ["Un accordo tra Fisco e contribuente sulla pretesa tributaria, con sanzioni ridotte", "Un ricorso al giudice", "Un condono automatico", "Una rateizzazione obbligatoria"], "esatta": 0, "spiegazione": "È disciplinato dal d.lgs. 218/1997."},
  {"id": "TRI-0085", "argomento": "accertamento", "livello": 2, "testo": "Che cos'è l'autotutela tributaria?", "opzioni": ["Il potere dell'amministrazione di annullare o rettificare i propri atti illegittimi o infondati", "La difesa del contribuente in tribunale", "Una sanzione per chi non paga", "Un'esenzione per i redditi bassi"], "esatta": 0, "spiegazione": "Dopo la riforma del 2023 l'autotutela è in alcuni casi obbligatoria e in altri facoltativa."},
  {"id": "TRI-0086", "argomento": "accertamento", "livello": 2, "testo": "Entro quale termine l'Agenzia può notificare l'accertamento se la dichiarazione è stata omessa?", "opzioni": ["Entro il 31 dicembre del settimo anno successivo", "Entro sei mesi", "Entro il secondo anno", "Non c'è un termine"], "esatta": 0, "spiegazione": "Con dichiarazione presentata il termine ordinario è il quinto anno successivo."},
  {"id": "TRI-0087", "argomento": "riscossione", "livello": 2, "testo": "Che cos'è la rateizzazione delle somme iscritte a ruolo?", "opzioni": ["La possibilità di pagare a rate quanto richiesto con una cartella, se si è in temporanea difficoltà", "Una sanzione aggiuntiva", "Un condono", "Un ricorso"], "esatta": 0, "spiegazione": "Le regole sono state riviste dalla riforma della riscossione (d.lgs. 110/2024)."},
  {"id": "TRI-0088", "argomento": "riscossione", "livello": 2, "testo": "Che cos'è il fermo amministrativo?", "opzioni": ["Una misura che impedisce di circolare con un veicolo del debitore per crediti non pagati", "Una sospensione dal lavoro", "Il blocco del conto corrente", "Una multa stradale"], "esatta": 0, "spiegazione": "È un atto dell'agente della riscossione, preceduto da un preavviso."},
  {"id": "TRI-0089", "argomento": "riscossione", "livello": 2, "testo": "Che cos'è l'ipoteca esattoriale?", "opzioni": ["Una garanzia che l'agente della riscossione può iscrivere sugli immobili del debitore oltre determinate soglie", "Un mutuo agevolato", "Un affitto con riscatto", "Una tassa sulla casa"], "esatta": 0, "spiegazione": "Può essere iscritta per debiti di almeno 20.000 euro."},
  {"id": "TRI-0090", "argomento": "contenzioso", "livello": 2, "testo": "Che cos'è la conciliazione giudiziale nel processo tributario?", "opzioni": ["Un accordo tra le parti durante il processo, con sanzioni ridotte", "La sentenza di condanna", "Il ricorso in Cassazione", "La notifica della cartella"], "esatta": 0, "spiegazione": "È disciplinata dal d.lgs. 546/1992."},
  {"id": "TRI-0091", "argomento": "contenzioso", "livello": 2, "testo": "Quale decreto legislativo del 1992 regola il processo tributario?", "opzioni": ["Il d.lgs. 546/1992", "Il d.lgs. 165/2001", "Il DPR 600/1973", "Il DPR 633/1972"], "esatta": 0, "spiegazione": "È la legge storica del processo tributario; le sue norme sono state poi riunite nel Testo unico della giustizia tributaria (d.lgs. 175/2024)."}
]);
