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
  }

]);
