/* DOMANDE — Diritto pubblico e PA
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'DIR-0001',            // unico e per sempre: prefisso DIR + numero progressivo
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
SPC.domande('diritto-pa', [

  // ===== Blocco 1 (DIR-0001 – DIR-0051) =====
  {
    id: "DIR-0001", argomento: "principi costituzionali", livello: 1,
    testo: "Secondo l'articolo 97 della Costituzione, i pubblici uffici sono organizzati in modo da assicurare:",
    opzioni: ["il controllo dei cittadini sui dipendenti", "la massima riservatezza degli atti", "il buon andamento e l'imparzialità dell'amministrazione", "la prevalenza degli interessi dello Stato su quelli delle Regioni"],
    esatta: 2,
    spiegazione: "L'articolo 97 indica il buon andamento e l'imparzialità come principi dell'organizzazione dei pubblici uffici."
  },
  {
    id: "DIR-0002", argomento: "principi costituzionali", livello: 1,
    testo: "Secondo la Costituzione, come si accede di regola agli impieghi nelle pubbliche amministrazioni?",
    opzioni: ["Per chiamata nominativa dal centro per l'impiego", "Per nomina diretta del dirigente", "Per sorteggio tra i candidati", "Mediante concorso, salvo i casi stabiliti dalla legge"],
    esatta: 3,
    spiegazione: "L'articolo 97 stabilisce che agli impieghi nelle pubbliche amministrazioni si accede mediante concorso, salvo i casi stabiliti dalla legge."
  },
  {
    id: "DIR-0003", argomento: "principi costituzionali", livello: 2,
    testo: "Secondo l'articolo 98 della Costituzione, i pubblici impiegati sono al servizio esclusivo:",
    opzioni: ["del proprio dirigente", "del partito di maggioranza", "della Nazione", "del Governo in carica"],
    esatta: 2,
    spiegazione: "L'articolo 98 afferma che i pubblici impiegati sono al servizio esclusivo della Nazione."
  },
  {
    id: "DIR-0004", argomento: "principi costituzionali", livello: 2,
    testo: "Secondo l'articolo 28 della Costituzione, per gli atti compiuti in violazione di diritti i funzionari e i dipendenti pubblici:",
    opzioni: ["sono direttamente responsabili, e la responsabilità civile si estende allo Stato e agli enti pubblici", "non rispondono mai personalmente, perché la responsabilità per i loro atti ricade soltanto sullo Stato", "sono responsabili solo se il fatto costituisce reato, mentre i danni civili restano a carico dell'ente", "rispondono solo davanti al proprio dirigente"],
    esatta: 0,
    spiegazione: "L'articolo 28 prevede la responsabilità diretta dei dipendenti pubblici secondo le leggi penali, civili e amministrative, estesa in sede civile allo Stato e agli enti."
  },
  {
    id: "DIR-0005", argomento: "principi costituzionali", livello: 2,
    testo: "L'articolo 54 della Costituzione stabilisce che i cittadini cui sono affidate funzioni pubbliche hanno il dovere di adempierle:",
    opzioni: ["con disciplina e onore", "secondo le istruzioni del partito di maggioranza", "con la massima rapidità", "solo nei giorni lavorativi"],
    esatta: 0,
    spiegazione: "L'articolo 54 prevede il dovere di adempiere le funzioni pubbliche con disciplina e onore, prestando giuramento nei casi stabiliti dalla legge."
  },
  {
    id: "DIR-0006", argomento: "procedimento amministrativo", livello: 1,
    testo: "Quale legge disciplina in via generale il procedimento amministrativo e il diritto di accesso ai documenti?",
    opzioni: ["La legge n. 190 del 2012", "La legge n. 241 del 1990", "Il decreto legislativo n. 33 del 2013", "Il decreto legislativo n. 165 del 2001"],
    esatta: 1,
    spiegazione: "La legge 241/1990 contiene le norme generali sul procedimento amministrativo e sull'accesso agli atti. Il d.lgs. 165/2001 riguarda il pubblico impiego, il d.lgs. 33/2013 la trasparenza, la legge 190/2012 l'anticorruzione."
  },
  {
    id: "DIR-0007", argomento: "procedimento amministrativo", livello: 2,
    testo: "Se la legge o l'amministrazione non stabiliscono un termine diverso, entro quanti giorni deve concludersi un procedimento amministrativo?",
    opzioni: ["90 giorni", "120 giorni", "60 giorni", "30 giorni"],
    esatta: 3,
    spiegazione: "L'articolo 2 della legge 241/1990 fissa in 30 giorni il termine generale, salvo termini diversi stabiliti da leggi o regolamenti."
  },
  {
    id: "DIR-0008", argomento: "procedimento amministrativo", livello: 2,
    testo: "Chi è la figura che, secondo la legge 241/1990, cura l'istruttoria e segue il procedimento?",
    opzioni: ["Il segretario comunale", "Il Garante della privacy", "Il difensore civico", "Il responsabile del procedimento"],
    esatta: 3,
    spiegazione: "Gli articoli 4, 5 e 6 della legge 241/1990 disciplinano il responsabile del procedimento, che cura l'istruttoria e gli adempimenti necessari."
  },
  {
    id: "DIR-0009", argomento: "procedimento amministrativo", livello: 2,
    testo: "Secondo la legge 241/1990, ogni provvedimento amministrativo deve essere:",
    opzioni: ["motivato, salvo gli atti normativi e quelli a contenuto generale", "firmato da almeno due dirigenti, per garantire il controllo reciproco sulla decisione", "pubblicato sulla Gazzetta Ufficiale, salvo gli atti che riguardano una sola persona", "sempre approvato dal Consiglio dei ministri"],
    esatta: 0,
    spiegazione: "L'articolo 3 richiede la motivazione dei provvedimenti, indicando i presupposti di fatto e le ragioni giuridiche; non è richiesta per gli atti normativi e generali."
  },
  {
    id: "DIR-0010", argomento: "procedimento amministrativo", livello: 3,
    testo: "Che cos'è il «preavviso di rigetto» previsto dall'articolo 10-bis della legge 241/1990?",
    opzioni: ["La sanzione amministrativa prevista per chi presenta una domanda con dati falsi o incompleti", "La revoca di un provvedimento favorevole già adottato, comunicata all'interessato perché possa restituire quanto ha ricevuto nel frattempo", "La comunicazione all'interessato dei motivi che ostano all'accoglimento della domanda, prima del provvedimento negativo", "L'avviso con cui l'amministrazione comunica all'interessato l'avvio del procedimento e il suo responsabile"],
    esatta: 2,
    spiegazione: "Nei procedimenti a istanza di parte, prima di un diniego l'amministrazione comunica i motivi ostativi, e l'interessato può presentare osservazioni."
  },
  {
    id: "DIR-0011", argomento: "procedimento amministrativo", livello: 2,
    testo: "Con la SCIA (segnalazione certificata di inizio attività), l'attività può essere iniziata:",
    opzioni: ["solo dopo l'autorizzazione espressa", "dopo 90 giorni dalla presentazione", "solo dopo un sopralluogo dell'amministrazione", "dalla data di presentazione della segnalazione"],
    esatta: 3,
    spiegazione: "Con la SCIA (articolo 19 della legge 241/1990) l'attività può iniziare subito; l'amministrazione può poi verificare e, se mancano i requisiti, vietarne la prosecuzione."
  },
  {
    id: "DIR-0012", argomento: "procedimento amministrativo", livello: 3,
    testo: "Che cosa si intende per «silenzio-assenso»?",
    opzioni: ["Il silenzio dell'amministrazione che, scaduto il termine, equivale all'accoglimento della domanda", "La rinuncia del cittadino al procedimento", "L'obbligo per il dipendente di non divulgare le informazioni apprese durante il procedimento", "Il rifiuto tacito della domanda, che si forma quando l'amministrazione non risponde entro il termine"],
    esatta: 0,
    spiegazione: "In molti procedimenti a istanza di parte (articolo 20 della legge 241/1990), se l'amministrazione non risponde entro il termine, la domanda si considera accolta."
  },
  {
    id: "DIR-0013", argomento: "procedimento amministrativo", livello: 3,
    testo: "La conferenza di servizi serve a:",
    opzioni: ["svolgere in un'unica seduta le prove scritte e orali dei concorsi indetti da più amministrazioni", "eleggere i rappresentanti sindacali", "approvare il bilancio dell'ente quando servono i voti di più organi politici e amministrativi, riuniti insieme in un'unica seduta straordinaria", "esaminare contestualmente gli interessi pubblici coinvolti in un procedimento quando servono pareri o assensi di più amministrazioni"],
    esatta: 3,
    spiegazione: "La conferenza di servizi (articoli 14 e seguenti della legge 241/1990) semplifica i procedimenti che richiedono atti di più amministrazioni."
  },
  {
    id: "DIR-0014", argomento: "accesso e trasparenza", livello: 2,
    testo: "Chi può esercitare il diritto di accesso ai documenti amministrativi previsto dalla legge 241/1990?",
    opzioni: ["Chi ha un interesse diretto, concreto e attuale collegato al documento", "Chiunque, anche senza motivazione e senza un interesse personale collegato al documento", "Solo i giornalisti iscritti all'albo", "Solo i dipendenti pubblici"],
    esatta: 0,
    spiegazione: "L'accesso «documentale» della legge 241/1990 richiede un interesse diretto, concreto e attuale. L'accesso civico generalizzato, invece, spetta a chiunque."
  },
  {
    id: "DIR-0015", argomento: "accesso e trasparenza", livello: 2,
    testo: "L'accesso civico generalizzato previsto dal decreto legislativo 33/2013 permette:",
    opzioni: ["a chiunque, senza motivazione, di accedere a dati e documenti delle amministrazioni, nel rispetto di alcuni limiti", "solo ai dipendenti pubblici di accedere al proprio fascicolo personale e ai documenti che li riguardano", "a chiunque di chiedere la correzione o la modifica dei dati pubblicati dalle amministrazioni sul proprio sito, se ritiene che siano sbagliati", "solo agli avvocati di consultare gli atti giudiziari"],
    esatta: 0,
    spiegazione: "Introdotto nel 2016, è chiamato anche «FOIA italiano»: non richiede motivazione, ma ha limiti a tutela di interessi pubblici e privati."
  },
  {
    id: "DIR-0016", argomento: "accesso e trasparenza", livello: 3,
    testo: "Secondo la legge 241/1990, se l'amministrazione non risponde entro 30 giorni a una richiesta di accesso ai documenti, la richiesta:",
    opzioni: ["viene archiviata senza conseguenze", "si intende respinta", "viene trasmessa automaticamente al giudice", "si intende accolta"],
    esatta: 1,
    spiegazione: "Per l'accesso documentale, decorsi inutilmente 30 giorni la richiesta si intende respinta (silenzio-rigetto) e il richiedente può fare ricorso."
  },
  {
    id: "DIR-0017", argomento: "accesso e trasparenza", livello: 2,
    testo: "In quale sezione del sito istituzionale le amministrazioni pubblicano i dati previsti dagli obblighi di trasparenza?",
    opzioni: ["«Area riservata»", "«Albo dei fornitori e delle gare»", "«Ufficio stampa»", "«Amministrazione trasparente»"],
    esatta: 3,
    spiegazione: "Il decreto legislativo 33/2013 prevede la sezione «Amministrazione trasparente» nella home page dei siti istituzionali."
  },
  {
    id: "DIR-0018", argomento: "atti amministrativi", livello: 2,
    testo: "Quali sono i vizi che rendono annullabile un provvedimento amministrativo?",
    opzioni: ["Solo il ritardo nella notifica", "L'errore di battitura nella data o nel numero di protocollo del provvedimento", "Solo la mancanza della firma", "Violazione di legge, eccesso di potere e incompetenza"],
    esatta: 3,
    spiegazione: "L'articolo 21-octies della legge 241/1990 indica come vizi di legittimità la violazione di legge, l'eccesso di potere e l'incompetenza."
  },
  {
    id: "DIR-0019", argomento: "atti amministrativi", livello: 3,
    testo: "Secondo l'articolo 21-septies della legge 241/1990, è nullo il provvedimento:",
    opzioni: ["adottato dopo la scadenza del termine previsto per la conclusione del procedimento, anche se il ritardo è di pochi giorni", "privo del numero di protocollo o della data di registrazione", "notificato con raccomandata", "che manca degli elementi essenziali o è viziato da difetto assoluto di attribuzione"],
    esatta: 3,
    spiegazione: "Sono nulli i provvedimenti privi degli elementi essenziali, viziati da difetto assoluto di attribuzione, adottati in violazione o elusione del giudicato e negli altri casi previsti dalla legge."
  },
  {
    id: "DIR-0020", argomento: "atti amministrativi", livello: 3,
    testo: "Che differenza c'è tra revoca e annullamento d'ufficio di un provvedimento?",
    opzioni: ["La revoca si basa su ragioni di opportunità, l'annullamento su un vizio di legittimità", "La revoca può essere decisa solo dal giudice, l'annullamento d'ufficio solo dall'amministrazione", "L'annullamento si applica solo ai contratti", "Sono la stessa cosa: cambiano solo il nome e l'organo che li adotta"],
    esatta: 0,
    spiegazione: "La revoca (articolo 21-quinquies) elimina un atto per sopravvenuti motivi di interesse pubblico; l'annullamento d'ufficio (articolo 21-nonies) elimina un atto illegittimo."
  },
  {
    id: "DIR-0021", argomento: "atti amministrativi", livello: 3,
    testo: "Entro quale termine massimo, di regola, può essere disposto l'annullamento d'ufficio dei provvedimenti di autorizzazione o di attribuzione di vantaggi economici?",
    opzioni: ["Trenta giorni", "Dodici mesi", "Dieci anni", "Tre anni"],
    esatta: 1,
    spiegazione: "L'articolo 21-nonies della legge 241/1990 prevede un termine ragionevole, comunque non superiore a dodici mesi dall'adozione per questi provvedimenti (salvo falsità accertate)."
  },
  {
    id: "DIR-0022", argomento: "atti amministrativi", livello: 2,
    testo: "Il potere dell'amministrazione di riesaminare e correggere i propri atti senza ricorrere al giudice si chiama:",
    opzioni: ["autoriforma", "autotutela", "autonomia contrattuale", "autocertificazione"],
    esatta: 1,
    spiegazione: "L'autotutela comprende, tra l'altro, l'annullamento d'ufficio e la revoca dei provvedimenti."
  },
  {
    id: "DIR-0023", argomento: "tutela del cittadino", livello: 2,
    testo: "Quale giudice è competente in primo grado sui ricorsi contro i provvedimenti amministrativi illegittimi?",
    opzioni: ["La Corte costituzionale", "Il giudice di pace della città in cui ha sede l'amministrazione che ha adottato l'atto", "La Corte di cassazione", "Il Tribunale amministrativo regionale (TAR)"],
    esatta: 3,
    spiegazione: "Il TAR giudica in primo grado; contro le sue sentenze si fa appello al Consiglio di Stato."
  },
  {
    id: "DIR-0024", argomento: "tutela del cittadino", livello: 2,
    testo: "Entro quale termine si propone, di regola, il ricorso al TAR contro un provvedimento?",
    opzioni: ["60 giorni", "30 giorni", "1 anno", "120 giorni"],
    esatta: 0,
    spiegazione: "Il termine ordinario per il ricorso di annullamento al TAR è di 60 giorni dalla notifica o dalla piena conoscenza dell'atto."
  },
  {
    id: "DIR-0025", argomento: "tutela del cittadino", livello: 3,
    testo: "Entro quale termine si propone il ricorso straordinario al Presidente della Repubblica?",
    opzioni: ["120 giorni", "30 giorni", "60 giorni", "180 giorni"],
    esatta: 0,
    spiegazione: "Il ricorso straordinario al Presidente della Repubblica, alternativo a quello al TAR, si propone entro 120 giorni."
  },
  {
    id: "DIR-0026", argomento: "tutela del cittadino", livello: 2,
    testo: "Quale organo giudica in appello le sentenze dei TAR?",
    opzioni: ["Il Consiglio superiore della magistratura", "La Corte d'appello", "La Corte dei conti", "Il Consiglio di Stato"],
    esatta: 3,
    spiegazione: "Il Consiglio di Stato è il giudice amministrativo di secondo grado (in Sicilia c'è il Consiglio di giustizia amministrativa)."
  },
  {
    id: "DIR-0027", argomento: "tutela del cittadino", livello: 3,
    testo: "Quale organo giudica la responsabilità dei dipendenti pubblici per il danno erariale?",
    opzioni: ["La Corte dei conti", "Il TAR", "Il giudice di pace", "L'ANAC"],
    esatta: 0,
    spiegazione: "La Corte dei conti esercita la giurisdizione in materia di contabilità pubblica e di responsabilità per danno all'erario."
  },
  {
    id: "DIR-0028", argomento: "pubblico impiego", livello: 1,
    testo: "Quale norma è chiamata «Testo unico sul pubblico impiego»?",
    opzioni: ["Il decreto legislativo n. 165 del 2001", "Il decreto legislativo n. 82 del 2005", "Il decreto legislativo n. 196 del 2003", "La legge n. 241 del 1990"],
    esatta: 0,
    spiegazione: "Il d.lgs. 165/2001 contiene le norme generali sull'ordinamento del lavoro alle dipendenze delle pubbliche amministrazioni."
  },
  {
    id: "DIR-0029", argomento: "pubblico impiego", livello: 2,
    testo: "Quale soggetto rappresenta le pubbliche amministrazioni nella contrattazione collettiva nazionale?",
    opzioni: ["L'INPS", "Il CNEL", "L'ARAN", "L'ANAC"],
    esatta: 2,
    spiegazione: "L'ARAN (Agenzia per la rappresentanza negoziale delle pubbliche amministrazioni) firma i contratti collettivi nazionali con i sindacati."
  },
  {
    id: "DIR-0030", argomento: "pubblico impiego", livello: 3,
    testo: "Le controversie sul rapporto di lavoro dei dipendenti pubblici «privatizzati» sono di regola di competenza:",
    opzioni: ["del Tribunale amministrativo regionale della sede di servizio", "del giudice ordinario in funzione di giudice del lavoro", "del Consiglio di Stato", "della Corte dei conti, perché riguardano spese di personale pubblico"],
    esatta: 1,
    spiegazione: "Con la privatizzazione del pubblico impiego le liti sul rapporto di lavoro vanno al giudice ordinario; restano al giudice amministrativo, tra l'altro, le controversie sulle procedure concorsuali."
  },
  {
    id: "DIR-0031", argomento: "pubblico impiego", livello: 2,
    testo: "Quale regolamento contiene il Codice di comportamento dei dipendenti pubblici?",
    opzioni: ["Il codice civile", "Il D.P.R. n. 445 del 2000", "Il D.P.R. n. 62 del 2013", "Il codice della strada"],
    esatta: 2,
    spiegazione: "Il D.P.R. 62/2013, aggiornato nel 2023, definisce i doveri di diligenza, lealtà, imparzialità e buona condotta dei dipendenti pubblici."
  },
  {
    id: "DIR-0032", argomento: "pubblico impiego", livello: 3,
    testo: "Secondo il Codice di comportamento, i regali di modico valore che un dipendente può accettare hanno, di regola, un valore non superiore a:",
    opzioni: ["150 euro, anche sotto forma di sconto", "500 euro all'anno, purché il regalo sia un oggetto e non denaro", "50 euro, solo in denaro", "1.000 euro all'anno"],
    esatta: 0,
    spiegazione: "Il Codice di comportamento fissa il modico valore in 150 euro, anche sotto forma di sconto; le singole amministrazioni possono prevedere limiti più bassi."
  },
  {
    id: "DIR-0033", argomento: "pubblico impiego", livello: 2,
    testo: "Un dipendente pubblico che vuole svolgere un incarico retribuito esterno deve, di regola:",
    opzioni: ["solo comunicarlo all'ufficio del personale dopo averlo svolto", "ottenere l'autorizzazione della propria amministrazione", "non fare nulla di particolare", "chiedere il permesso al sindacato"],
    esatta: 1,
    spiegazione: "L'articolo 53 del d.lgs. 165/2001 richiede la previa autorizzazione dell'amministrazione per gli incarichi retribuiti non compresi nei compiti d'ufficio."
  },
  {
    id: "DIR-0034", argomento: "pubblico impiego", livello: 3,
    testo: "Che cos'è il «whistleblowing»?",
    opzioni: ["Lo sciopero dei dipendenti pubblici proclamato senza il preavviso minimo previsto dalla legge", "Un tipo di contratto di lavoro a termine", "La segnalazione di illeciti di cui si è venuti a conoscenza nel contesto lavorativo, con tutele per chi segnala", "La pubblicazione online degli stipendi, dei curriculum e delle dichiarazioni patrimoniali di tutti i dirigenti pubblici"],
    esatta: 2,
    spiegazione: "Il decreto legislativo 24/2023 tutela chi segnala violazioni di cui è venuto a conoscenza nel contesto lavorativo, vietando le ritorsioni."
  },
  {
    id: "DIR-0035", argomento: "anticorruzione", livello: 2,
    testo: "Quale autorità indipendente si occupa di prevenzione della corruzione e di vigilanza sui contratti pubblici?",
    opzioni: ["L'ARERA", "L'AGCOM", "La Consob", "L'ANAC"],
    esatta: 3,
    spiegazione: "L'Autorità nazionale anticorruzione (ANAC) vigila sulla prevenzione della corruzione, sulla trasparenza e sui contratti pubblici."
  },
  {
    id: "DIR-0036", argomento: "anticorruzione", livello: 2,
    testo: "Quale legge del 2012 ha introdotto il sistema di prevenzione della corruzione nelle pubbliche amministrazioni?",
    opzioni: ["La legge n. 190 del 2012", "La legge n. 104 del 1992", "La legge n. 241 del 1990", "La legge n. 300 del 1970"],
    esatta: 0,
    spiegazione: "La legge 190/2012 («legge Severino») ha previsto, tra l'altro, i piani anticorruzione e il responsabile della prevenzione della corruzione e della trasparenza."
  },
  {
    id: "DIR-0037", argomento: "anticorruzione", livello: 3,
    testo: "Quale documento di programmazione, introdotto nel 2021, riunisce in un unico piano obiettivi, fabbisogni di personale e misure anticorruzione delle amministrazioni?",
    opzioni: ["Il bilancio consuntivo", "Il PNRR (Piano nazionale di ripresa e resilienza) dell'amministrazione", "Il DEF", "Il PIAO (Piano integrato di attività e organizzazione)"],
    esatta: 3,
    spiegazione: "Il PIAO, introdotto dal decreto-legge 80/2021, ha assorbito diversi piani, tra cui quello per la prevenzione della corruzione e della trasparenza."
  },
  {
    id: "DIR-0038", argomento: "reati contro la PA", livello: 2,
    testo: "Il pubblico ufficiale che si appropria di denaro altrui di cui ha il possesso per ragione del suo ufficio commette il reato di:",
    opzioni: ["corruzione", "peculato", "concussione", "truffa"],
    esatta: 1,
    spiegazione: "Il peculato è previsto dall'articolo 314 del codice penale."
  },
  {
    id: "DIR-0039", argomento: "reati contro la PA", livello: 2,
    testo: "Il pubblico ufficiale che, abusando della sua qualità o dei suoi poteri, costringe qualcuno a dare o promettere denaro o altra utilità commette il reato di:",
    opzioni: ["peculato", "concussione", "corruzione per l'esercizio della funzione", "omissione di atti d'ufficio"],
    esatta: 1,
    spiegazione: "La concussione (articolo 317 del codice penale) si basa sulla costrizione; nella corruzione, invece, c'è un accordo tra le parti."
  },
  {
    id: "DIR-0040", argomento: "reati contro la PA", livello: 3,
    testo: "Che cosa caratterizza la corruzione rispetto alla concussione?",
    opzioni: ["Il rifiuto di un atto d'ufficio", "Un accordo tra pubblico ufficiale e privato, entrambi puniti", "L'appropriazione di beni pubblici", "La costrizione del privato da parte del pubblico ufficiale"],
    esatta: 1,
    spiegazione: "Nella corruzione il privato e il pubblico ufficiale si accordano liberamente e sono entrambi puniti; nella concussione il privato subisce una costrizione."
  },
  {
    id: "DIR-0041", argomento: "reati contro la PA", livello: 3,
    testo: "Quale reato contro la pubblica amministrazione è stato abrogato nel 2024?",
    opzioni: ["Il peculato", "La corruzione", "L'abuso d'ufficio", "La concussione"],
    esatta: 2,
    spiegazione: "La legge 114 del 2024 ha abrogato l'articolo 323 del codice penale, che prevedeva il reato di abuso d'ufficio."
  },
  {
    id: "DIR-0042", argomento: "reati contro la PA", livello: 2,
    testo: "Secondo il codice penale, è pubblico ufficiale chi:",
    opzioni: ["lavora in qualunque azienda privata", "esercita una pubblica funzione legislativa, giudiziaria o amministrativa", "è iscritto a un partito politico", "ha superato un concorso pubblico, anche se non è ancora in servizio"],
    esatta: 1,
    spiegazione: "L'articolo 357 del codice penale definisce pubblico ufficiale chi esercita una pubblica funzione legislativa, giudiziaria o amministrativa. L'articolo 358 definisce l'incaricato di pubblico servizio."
  },
  {
    id: "DIR-0043", argomento: "privacy", livello: 2,
    testo: "Quale regolamento europeo disciplina la protezione dei dati personali?",
    opzioni: ["Il Regolamento (UE) 2016/679, cioè il GDPR", "Il Trattato di Maastricht", "Il Regolamento (UE) 1/2003", "La direttiva europea sul commercio elettronico del 2000"],
    esatta: 0,
    spiegazione: "Il GDPR è applicato dal 25 maggio 2018 in tutti gli Stati dell'Unione europea."
  },
  {
    id: "DIR-0044", argomento: "privacy", livello: 2,
    testo: "Quale autorità italiana vigila sul rispetto delle norme sulla protezione dei dati personali?",
    opzioni: ["L'ANAC", "La Polizia postale e per la sicurezza cibernetica, su delega dell'ANAC", "Il Garante per la protezione dei dati personali", "L'AGID"],
    esatta: 2,
    spiegazione: "Il Garante privacy è l'autorità di controllo italiana prevista dal GDPR."
  },
  {
    id: "DIR-0045", argomento: "privacy", livello: 3,
    testo: "Secondo il GDPR, entro quanto tempo il titolare deve, di regola, notificare al Garante una violazione dei dati personali (data breach)?",
    opzioni: ["Entro un anno", "Entro 30 giorni dalla scoperta, dopo aver avvisato tutti gli interessati", "Non deve mai notificarla", "Entro 72 ore da quando ne è venuto a conoscenza"],
    esatta: 3,
    spiegazione: "L'articolo 33 del GDPR prevede la notifica senza ingiustificato ritardo e, ove possibile, entro 72 ore, salvo che la violazione non presenti rischi per le persone."
  },
  {
    id: "DIR-0046", argomento: "privacy", livello: 3,
    testo: "Per le autorità e gli organismi pubblici, la nomina del Responsabile della protezione dei dati (RPD o DPO) è:",
    opzioni: ["facoltativa", "obbligatoria", "richiesta solo per i Comuni sopra i 100.000 abitanti", "vietata"],
    esatta: 1,
    spiegazione: "L'articolo 37 del GDPR rende obbligatoria la designazione del DPO quando il trattamento è effettuato da un'autorità pubblica o da un organismo pubblico (tranne le autorità giudiziarie nell'esercizio delle loro funzioni)."
  },
  {
    id: "DIR-0047", argomento: "privacy", livello: 2,
    testo: "Nel GDPR, i dati relativi alla salute, all'origine etnica o alle convinzioni religiose rientrano tra:",
    opzioni: ["le categorie particolari di dati personali", "i dati pubblici liberamente utilizzabili", "i dati statistici", "i dati anonimi"],
    esatta: 0,
    spiegazione: "L'articolo 9 del GDPR chiama «categorie particolari» i dati un tempo detti «sensibili», per i quali il trattamento è di regola vietato salvo eccezioni."
  },
  {
    id: "DIR-0048", argomento: "amministrazione digitale", livello: 2,
    testo: "Quale norma è il Codice dell'amministrazione digitale (CAD)?",
    opzioni: ["Il D.P.R. n. 62 del 2013", "La legge n. 241 del 1990", "Il decreto legislativo n. 82 del 2005", "Il decreto legislativo n. 33 del 2013"],
    esatta: 2,
    spiegazione: "Il CAD regola l'uso delle tecnologie digitali nei rapporti tra amministrazioni, cittadini e imprese: documenti informatici, firme elettroniche, domicilio digitale."
  },
  {
    id: "DIR-0049", argomento: "amministrazione digitale", livello: 3,
    testo: "Quale documento permette, con il D.P.R. 445/2000, di attestare stati e qualità personali al posto dei certificati, sotto la propria responsabilità?",
    opzioni: ["Il certificato rilasciato dall'anagrafe del Comune di residenza, valido sei mesi", "La dichiarazione sostitutiva di certificazione (autocertificazione)", "La procura notarile", "La carta di soggiorno"],
    esatta: 1,
    spiegazione: "L'autocertificazione sostituisce i certificati; chi dichiara il falso risponde penalmente e perde i benefici ottenuti."
  },
  {
    id: "DIR-0050", argomento: "contratti pubblici", livello: 3,
    testo: "Quale decreto legislativo contiene il nuovo Codice dei contratti pubblici in vigore dal 2023?",
    opzioni: ["Il decreto legislativo n. 50 del 2016", "La legge n. 241 del 1990", "Il decreto legislativo n. 36 del 2023", "Il decreto legislativo n. 163 del 2006"],
    esatta: 2,
    spiegazione: "Il d.lgs. 36/2023 ha sostituito il precedente codice (d.lgs. 50/2016) ed è efficace dal 1° luglio 2023."
  },
  {
    id: "DIR-0051", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Quali sono gli organi di governo di un Comune?",
    opzioni: ["Il presidente, il senato e la camera", "Il segretario comunale, i dirigenti e i responsabili degli uffici", "Il prefetto, il questore e il sindaco", "Il sindaco, la giunta e il consiglio comunale"],
    esatta: 3,
    spiegazione: "Secondo il Testo unico degli enti locali (d.lgs. 267/2000) gli organi di governo del Comune sono il consiglio, la giunta e il sindaco."
  },

  // ===== Blocco 2 (DIR-0052 – DIR-0160) =====
  {
    id: "DIR-0052", argomento: "fonti del diritto", livello: 1,
    testo: "Nella gerarchia delle fonti, quale fonte è sopra le leggi ordinarie?",
    opzioni: ["La Costituzione", "I regolamenti governativi", "Le circolari ministeriali", "Le ordinanze dei sindaci"],
    esatta: 0,
    spiegazione: "Al vertice ci sono la Costituzione e le leggi costituzionali; seguono le leggi ordinarie e gli atti con forza di legge, poi i regolamenti."
  },
  {
    id: "DIR-0053", argomento: "fonti del diritto", livello: 2,
    testo: "Entro quanti giorni un decreto-legge deve essere convertito in legge dal Parlamento, a pena di perdere efficacia fin dall'inizio?",
    opzioni: ["60 giorni", "90 giorni", "30 giorni", "120 giorni"],
    esatta: 0,
    spiegazione: "L'articolo 77 della Costituzione prevede che il decreto-legge perda efficacia dall'inizio se non è convertito entro 60 giorni dalla pubblicazione."
  },
  {
    id: "DIR-0054", argomento: "fonti del diritto", livello: 2,
    testo: "Il decreto legislativo è adottato dal Governo:",
    opzioni: ["sulla base di una legge di delega del Parlamento", "solo dopo un referendum", "in casi straordinari di necessità e urgenza, senza delega", "solo in materia di bilancio"],
    esatta: 0,
    spiegazione: "Con la legge delega il Parlamento fissa principi, criteri, oggetto e tempo; il Governo adotta poi il decreto legislativo. Il decreto-legge, invece, si basa su necessità e urgenza."
  },
  {
    id: "DIR-0055", argomento: "fonti del diritto", livello: 2,
    testo: "Le circolari amministrative sono:",
    opzioni: ["atti del Parlamento", "sentenze del giudice amministrativo che i dirigenti devono applicare in casi simili", "atti interni con cui un'amministrazione dà indicazioni ai propri uffici", "fonti del diritto con forza di legge, vincolanti anche per i cittadini"],
    esatta: 2,
    spiegazione: "Le circolari orientano l'attività degli uffici ma non sono fonti del diritto e non vincolano i cittadini né il giudice."
  },
  {
    id: "DIR-0056", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Che cosa si intende per principio di sussidiarietà verticale (articolo 118 della Costituzione)?",
    opzioni: ["Le Regioni controllano gli atti dei Comuni e possono sostituirsi a essi quando non funzionano", "Le funzioni amministrative spettano di regola ai Comuni, salvo che servano livelli superiori per l'esercizio unitario", "Lo Stato svolge di regola le funzioni amministrative e le delega alle Regioni solo in casi eccezionali", "I privati sostituiscono sempre la pubblica amministrazione"],
    esatta: 1,
    spiegazione: "L'articolo 118 attribuisce le funzioni amministrative ai Comuni, salvo che, per assicurarne l'esercizio unitario, siano conferite a Province, Città metropolitane, Regioni e Stato."
  },
  {
    id: "DIR-0057", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Il principio di sussidiarietà orizzontale riguarda:",
    opzioni: ["il favore per l'iniziativa autonoma dei cittadini, singoli e associati, nelle attività di interesse generale", "i rapporti tra lo Stato e l'Unione europea, che interviene solo quando gli Stati non bastano", "i rapporti tra Camera e Senato", "la distribuzione delle risorse tra le Regioni più ricche e quelle con minore capacità fiscale"],
    esatta: 0,
    spiegazione: "L'ultimo comma dell'articolo 118 chiede agli enti pubblici di favorire l'autonoma iniziativa dei cittadini per attività di interesse generale."
  },
  {
    id: "DIR-0058", argomento: "organizzazione amministrativa", livello: 3,
    testo: "Che cos'è l'avocazione?",
    opzioni: ["Il trasferimento di un dipendente a un altro ufficio per motivi di servizio o di incompatibilità", "Il potere dell'organo superiore di adottare un atto di competenza dell'organo inferiore, per motivi particolari", "La sospensione di un provvedimento disposta dal giudice amministrativo in attesa della sentenza", "La nomina di un avvocato da parte della PA"],
    esatta: 1,
    spiegazione: "Nell'avocazione l'organo sovraordinato attrae a sé, in un caso concreto, la competenza dell'organo subordinato."
  },
  {
    id: "DIR-0059", argomento: "organizzazione amministrativa", livello: 3,
    testo: "Con la delega amministrativa, un organo:",
    opzioni: ["delega la propria responsabilità penale", "trasferisce a un altro organo l'esercizio di una propria competenza, nei casi previsti dalla legge", "rinuncia per sempre alla propria competenza, che passa definitivamente all'organo delegato", "affida lo svolgimento di un servizio pubblico a un privato, scelto con una gara"],
    esatta: 1,
    spiegazione: "La delega trasferisce l'esercizio, non la titolarità della competenza, e deve essere prevista dalla legge."
  },
  {
    id: "DIR-0060", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Le autorità amministrative indipendenti, come l'Autorità garante della concorrenza e del mercato, si caratterizzano per:",
    opzioni: ["il fatto di essere società private", "la dipendenza diretta dal Presidente del Consiglio", "l'elezione diretta dei componenti da parte dei cittadini", "l'autonomia dal Governo nell'esercizio delle loro funzioni"],
    esatta: 3,
    spiegazione: "Le autorità indipendenti operano in settori delicati (concorrenza, privacy, comunicazioni) senza indirizzo politico del Governo."
  },
  {
    id: "DIR-0061", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Quale organo esercita il controllo preventivo di legittimità su alcuni atti del Governo?",
    opzioni: ["Il CNEL", "L'ANAC", "Il Consiglio di Stato", "La Corte dei conti"],
    esatta: 3,
    spiegazione: "L'articolo 100 della Costituzione affida alla Corte dei conti il controllo preventivo di legittimità sugli atti del Governo e il controllo successivo sulla gestione del bilancio."
  },
  {
    id: "DIR-0062", argomento: "organizzazione amministrativa", livello: 3,
    testo: "Il Consiglio di Stato, oltre a essere giudice amministrativo d'appello, è:",
    opzioni: ["organo che nomina i prefetti e i questori su proposta del Ministro dell'Interno", "organo di consulenza giuridico-amministrativa del Governo", "organo di controllo sui bilanci di Comuni e Regioni", "organo di governo della magistratura ordinaria"],
    esatta: 1,
    spiegazione: "L'articolo 100 della Costituzione definisce il Consiglio di Stato organo di consulenza giuridico-amministrativa e di tutela della giustizia nell'amministrazione."
  },
  {
    id: "DIR-0063", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Gli enti pubblici economici, a differenza degli altri enti pubblici, svolgono:",
    opzioni: ["esclusivamente attività di controllo e vigilanza sugli altri enti pubblici", "solo funzioni di polizia", "un'attività imprenditoriale, con rapporti di lavoro regolati dal diritto privato", "soltanto attività di assistenza e beneficenza, senza alcuno scopo di lucro"],
    esatta: 2,
    spiegazione: "Gli enti pubblici economici operano come imprese; un esempio è Agenzia delle Entrate-Riscossione."
  },
  {
    id: "DIR-0064", argomento: "procedimento amministrativo", livello: 2,
    testo: "Per i procedimenti di competenza delle amministrazioni statali, il termine massimo che i regolamenti possono fissare, di regola, è:",
    opzioni: ["90 giorni", "30 giorni", "1 anno", "10 giorni"],
    esatta: 0,
    spiegazione: "L'articolo 2 della legge 241/1990 consente termini fino a 90 giorni; oltre, fino a 180 giorni, solo per particolari esigenze."
  },
  {
    id: "DIR-0065", argomento: "procedimento amministrativo", livello: 3,
    testo: "Se il responsabile non conclude il procedimento nei termini, il cittadino può rivolgersi:",
    opzioni: ["solo al giudice penale", "direttamente alla Corte costituzionale, che può sostituirsi all'amministrazione inadempiente", "al titolare del potere sostitutivo, che deve concluderlo in un termine pari alla metà di quello originario", "al Prefetto, che in ogni caso adotta il provvedimento al posto del responsabile"],
    esatta: 2,
    spiegazione: "L'articolo 2, comma 9-bis, della legge 241/1990 prevede un soggetto con potere sostitutivo in caso di inerzia."
  },
  {
    id: "DIR-0066", argomento: "procedimento amministrativo", livello: 2,
    testo: "Che cosa deve contenere, tra l'altro, la comunicazione di avvio del procedimento?",
    opzioni: ["L'amministrazione competente, l'oggetto, l'ufficio e la persona responsabile, la data entro cui deve concludersi", "L'esito finale del procedimento, già deciso dall'amministrazione, e i motivi della decisione", "Il nome del giudice competente e il termine per proporre ricorso contro l'avvio del procedimento", "Solo la data di nascita del richiedente"],
    esatta: 0,
    spiegazione: "L'articolo 8 della legge 241/1990 elenca i contenuti della comunicazione di avvio, compresi i rimedi in caso di inerzia e l'ufficio dove prendere visione degli atti."
  },
  {
    id: "DIR-0067", argomento: "procedimento amministrativo", livello: 2,
    testo: "Secondo la legge 241/1990, chi può intervenire in un procedimento amministrativo?",
    opzioni: ["Qualunque soggetto, anche associazioni, portatore di interessi che possono subire un pregiudizio dal provvedimento", "Solo i consiglieri comunali e gli avvocati incaricati dagli interessati", "Solo gli avvocati", "Solo il destinatario del provvedimento e le persone che hanno presentato la domanda insieme a lui"],
    esatta: 0,
    spiegazione: "L'articolo 9 riconosce la facoltà di intervento ai portatori di interessi pubblici o privati e ai portatori di interessi diffusi costituiti in associazioni o comitati."
  },
  {
    id: "DIR-0068", argomento: "procedimento amministrativo", livello: 3,
    testo: "Gli accordi previsti dall'articolo 11 della legge 241/1990 permettono all'amministrazione di:",
    opzioni: ["vendere i beni demaniali ai privati che ne fanno richiesta, a trattativa diretta", "concordare con gli interessati il contenuto del provvedimento o sostituirlo con un accordo, nel rispetto dell'interesse pubblico", "sospendere le leggi", "rinunciare all'interesse pubblico in cambio di un risarcimento economico offerto dal privato interessato, purché il dirigente sia d'accordo"],
    esatta: 1,
    spiegazione: "Sono accordi integrativi o sostitutivi del provvedimento; devono essere stipulati per iscritto e motivati."
  },
  {
    id: "DIR-0069", argomento: "procedimento amministrativo", livello: 3,
    testo: "Se un parere obbligatorio non viene reso nei termini, secondo l'articolo 16 della legge 241/1990 l'amministrazione:",
    opzioni: ["deve chiedere il parere al giudice", "deve sospendere il procedimento per sempre", "procede indipendentemente dall'espressione del parere", "deve archiviare la domanda"],
    esatta: 2,
    spiegazione: "Per evitare blocchi, la legge permette di andare avanti senza il parere (con alcune eccezioni, per esempio in materia ambientale e di salute)."
  },
  {
    id: "DIR-0070", argomento: "procedimento amministrativo", livello: 2,
    testo: "Un provvedimento che limita la sfera giuridica di un privato acquista efficacia, di regola:",
    opzioni: ["con la sola firma del dirigente", "con la pubblicazione su un giornale nazionale", "dopo 5 anni", "con la comunicazione al destinatario"],
    esatta: 3,
    spiegazione: "L'articolo 21-bis della legge 241/1990 prevede che i provvedimenti limitativi siano efficaci con la comunicazione al destinatario."
  },
  {
    id: "DIR-0071", argomento: "procedimento amministrativo", livello: 3,
    testo: "Che cosa si intende per «esecutorietà» del provvedimento amministrativo?",
    opzioni: ["La possibilità per l'amministrazione, nei casi previsti dalla legge, di imporre coattivamente l'adempimento degli obblighi", "La scadenza automatica dell'atto dopo un anno dalla sua adozione, salvo proroga espressa", "L'obbligo per l'amministrazione di pubblicare l'atto online prima che produca effetti verso i privati", "La possibilità del cittadino di ignorare l'atto"],
    esatta: 0,
    spiegazione: "L'articolo 21-ter della legge 241/1990 disciplina l'esecuzione coattiva, che va prevista dalla legge e preceduta da diffida."
  },
  {
    id: "DIR-0072", argomento: "procedimento amministrativo", livello: 2,
    testo: "Il silenzio dell'amministrazione che non risponde a un'istanza, quando la legge non gli attribuisce un significato, si chiama:",
    opzioni: ["silenzio-assenso", "silenzio-rigetto", "silenzio-inadempimento (o silenzio-rifiuto)", "silenzio-rigetto, che equivale a un diniego espresso dell'istanza"],
    esatta: 2,
    spiegazione: "Contro il silenzio-inadempimento si può ricorrere al giudice amministrativo per ottenere l'obbligo di provvedere."
  },
  {
    id: "DIR-0073", argomento: "procedimento amministrativo", livello: 2,
    testo: "In caso di ritardo nella conclusione di alcuni procedimenti a istanza di parte, il cittadino può avere diritto:",
    opzioni: ["al raddoppio dello stipendio", "a un indennizzo da ritardo, oltre all'eventuale risarcimento del danno", "all'esenzione dalle tasse comunali per tutto il periodo di ritardo", "alla nomina a responsabile del procedimento"],
    esatta: 1,
    spiegazione: "L'articolo 2-bis della legge 241/1990 prevede il risarcimento del danno da ritardo e, in certi casi, un indennizzo."
  },
  {
    id: "DIR-0074", argomento: "atti amministrativi", livello: 2,
    testo: "Che differenza c'è tra atto nullo e atto annullabile?",
    opzioni: ["L'atto annullabile non produce mai effetti, quello nullo li produce finché non viene dichiarato tale", "Sono la stessa cosa", "L'atto nullo non produce effetti; quello annullabile li produce finché non viene annullato", "L'atto nullo può essere solo revocato, quello annullabile solo sospeso"],
    esatta: 2,
    spiegazione: "L'atto annullabile è efficace fino all'annullamento del giudice o dell'amministrazione; quello nullo è inefficace."
  },
  {
    id: "DIR-0075", argomento: "atti amministrativi", livello: 2,
    testo: "Il vizio di «incompetenza» si ha quando un provvedimento è adottato:",
    opzioni: ["fuori dall'orario d'ufficio", "da un organo diverso da quello competente per legge", "con un errore di calcolo", "senza motivazione o con una motivazione insufficiente rispetto all'istruttoria svolta"],
    esatta: 1,
    spiegazione: "L'incompetenza riguarda il soggetto che adotta l'atto. Se manca del tutto il potere si parla di difetto assoluto di attribuzione, che causa nullità."
  },
  {
    id: "DIR-0076", argomento: "atti amministrativi", livello: 3,
    testo: "L'eccesso di potere è un vizio che riguarda:",
    opzioni: ["solo la forma dell'atto, per esempio la mancanza della firma o della data", "l'adozione dell'atto da parte di un organo diverso da quello indicato dalla legge", "l'uso scorretto della discrezionalità, per esempio per uno scopo diverso da quello previsto", "la lingua in cui è scritto l'atto"],
    esatta: 2,
    spiegazione: "Figure tipiche dell'eccesso di potere sono lo sviamento di potere, il travisamento dei fatti, la contraddittorietà, la disparità di trattamento."
  },
  {
    id: "DIR-0077", argomento: "atti amministrativi", livello: 3,
    testo: "Secondo l'articolo 21-octies della legge 241/1990, un provvedimento vincolato adottato violando norme sul procedimento:",
    opzioni: ["è sempre inesistente", "deve essere sempre revocato dall'amministrazione, anche se il contenuto è corretto", "è sempre nullo, perché le norme sul procedimento sono requisiti essenziali", "non è annullabile se è palese che il suo contenuto non avrebbe potuto essere diverso"],
    esatta: 3,
    spiegazione: "È il principio di «non annullabilità» dei vizi formali che non incidono sul contenuto del provvedimento vincolato."
  },
  {
    id: "DIR-0078", argomento: "atti amministrativi", livello: 2,
    testo: "Che cosa si intende per «discrezionalità amministrativa»?",
    opzioni: ["Il potere di ignorare la legge", "La libertà del dipendente di organizzare il proprio lavoro e i propri orari senza vincoli", "Il margine di scelta dell'amministrazione nel valutare gli interessi pubblici e privati, entro i limiti della legge", "La possibilità del cittadino di scegliere a quale ufficio rivolgersi per la sua pratica"],
    esatta: 2,
    spiegazione: "Quando la legge non stabilisce tutto, l'amministrazione sceglie la soluzione migliore per l'interesse pubblico; se invece è tutto stabilito, l'atto è vincolato."
  },
  {
    id: "DIR-0079", argomento: "atti amministrativi", livello: 2,
    testo: "La «sospensione» di un provvedimento amministrativo efficace può essere disposta:",
    opzioni: ["solo dal Presidente della Repubblica", "sempre, anche senza motivazione, purché per un periodo non superiore a un anno", "per gravi ragioni e per il tempo strettamente necessario", "solo dopo 10 anni"],
    esatta: 2,
    spiegazione: "L'articolo 21-quater della legge 241/1990 consente la sospensione per gravi ragioni, indicando il termine."
  },
  {
    id: "DIR-0080", argomento: "atti amministrativi", livello: 2,
    testo: "Un'autorizzazione amministrativa:",
    opzioni: ["rimuove un limite all'esercizio di un diritto che il privato già possiede", "è un contratto di lavoro", "punisce un comportamento illecito con una sanzione pecuniaria", "crea in capo al privato un diritto che prima non esisteva, trasferendogli un potere pubblico"],
    esatta: 0,
    spiegazione: "Le autorizzazioni (per esempio per un'attività) rimuovono un limite; le concessioni attribuiscono diritti nuovi, come l'uso di un bene pubblico."
  },
  {
    id: "DIR-0081", argomento: "atti amministrativi", livello: 2,
    testo: "Quale atto amministrativo attribuisce a un privato il diritto di usare un bene pubblico, come una spiaggia demaniale?",
    opzioni: ["La certificazione", "La sanzione", "La concessione", "L'autorizzazione"],
    esatta: 2,
    spiegazione: "Con la concessione l'amministrazione conferisce al privato diritti che prima non aveva, come l'uso di un bene demaniale."
  },
  {
    id: "DIR-0082", argomento: "accesso e trasparenza", livello: 3,
    testo: "Quale organo vigila sull'attuazione del diritto di accesso documentale e decide sui ricorsi contro le amministrazioni statali?",
    opzioni: ["L'Autorità garante della concorrenza e del mercato, tramite una sezione apposita", "La Commissione per l'accesso ai documenti amministrativi", "Il Garante per l'infanzia", "La Corte costituzionale"],
    esatta: 1,
    spiegazione: "La Commissione per l'accesso, presso la Presidenza del Consiglio, esamina i ricorsi contro i dinieghi delle amministrazioni centrali e periferiche dello Stato."
  },
  {
    id: "DIR-0083", argomento: "accesso e trasparenza", livello: 2,
    testo: "Contro il diniego di accesso agli atti di un ente locale, il cittadino può ricorrere, in alternativa al TAR:",
    opzioni: ["alla Polizia locale", "al sindaco di un altro Comune", "al difensore civico competente", "al Presidente della Repubblica"],
    esatta: 2,
    spiegazione: "L'articolo 25 della legge 241/1990 prevede il ricorso al difensore civico per gli atti di Regioni ed enti locali."
  },
  {
    id: "DIR-0084", argomento: "accesso e trasparenza", livello: 2,
    testo: "L'«accesso civico semplice» permette di chiedere:",
    opzioni: ["soltanto i documenti contenuti nel proprio fascicolo personale", "gli atti dei processi penali", "qualsiasi documento detenuto dall'amministrazione, senza alcun limite", "documenti e dati che l'amministrazione doveva pubblicare e non ha pubblicato"],
    esatta: 3,
    spiegazione: "L'accesso civico semplice (d.lgs. 33/2013) riguarda gli obblighi di pubblicazione non rispettati; quello generalizzato riguarda dati e documenti ulteriori."
  },
  {
    id: "DIR-0085", argomento: "accesso e trasparenza", livello: 3,
    testo: "Per quanto tempo, di regola, i dati soggetti a pubblicazione obbligatoria restano nella sezione «Amministrazione trasparente»?",
    opzioni: ["Due anni dalla pubblicazione, poi i dati vanno cancellati", "Un mese", "Per sempre, senza alcun limite di tempo", "Cinque anni, dal 1° gennaio dell'anno successivo all'obbligo di pubblicazione"],
    esatta: 3,
    spiegazione: "L'articolo 8 del d.lgs. 33/2013 fissa la durata in cinque anni, salvo termini diversi per alcuni dati."
  },
  {
    id: "DIR-0086", argomento: "accesso e trasparenza", livello: 2,
    testo: "L'accesso ai documenti amministrativi può essere escluso, tra l'altro, per:",
    opzioni: ["qualsiasi documento che riguarda un Comune", "i documenti scritti al computer", "tutti i documenti più vecchi di un anno", "i documenti coperti da segreto di Stato"],
    esatta: 3,
    spiegazione: "L'articolo 24 della legge 241/1990 esclude l'accesso per il segreto di Stato e per altri casi previsti dalla legge."
  },
  {
    id: "DIR-0087", argomento: "tutela del cittadino", livello: 2,
    testo: "Entro quale termine si propone, di regola, il ricorso gerarchico contro un atto amministrativo non definitivo?",
    opzioni: ["1 anno", "60 giorni", "30 giorni", "120 giorni"],
    esatta: 2,
    spiegazione: "Il ricorso gerarchico (D.P.R. 1199/1971) si presenta all'organo superiore entro 30 giorni."
  },
  {
    id: "DIR-0088", argomento: "tutela del cittadino", livello: 2,
    testo: "Il ricorso straordinario al Presidente della Repubblica e il ricorso al TAR sono:",
    opzioni: ["obbligatori entrambi", "alternativi: scelto uno, non si può proporre l'altro per lo stesso atto", "possibili solo uno dopo l'altro, prima il ricorso al TAR e poi quello straordinario", "riservati agli enti pubblici, mentre i privati possono ricorrere solo al giudice ordinario"],
    esatta: 1,
    spiegazione: "Vale il principio dell'alternatività: «electa una via, non datur recursus ad alteram»."
  },
  {
    id: "DIR-0089", argomento: "tutela del cittadino", livello: 2,
    testo: "Nel processo amministrativo, la «tutela cautelare» serve a:",
    opzioni: ["ottenere misure urgenti, come la sospensione dell'atto, in attesa della sentenza", "ottenere il rimborso delle spese legali sostenute prima che inizi il processo", "nominare un nuovo responsabile del procedimento quando il primo non risponde", "punire il dirigente"],
    esatta: 0,
    spiegazione: "Se l'atto può causare un danno grave e irreparabile, il giudice può sospenderlo o adottare altre misure cautelari."
  },
  {
    id: "DIR-0090", argomento: "tutela del cittadino", livello: 3,
    testo: "Il «giudizio di ottemperanza» serve a:",
    opzioni: ["contestare davanti al giudice di pace una multa stradale già pagata", "impugnare una legge", "ottenere l'esecuzione di una sentenza quando l'amministrazione non vi si adegua", "chiedere al Consiglio di Stato un parere sulla legittimità di un atto prima di impugnarlo"],
    esatta: 2,
    spiegazione: "Nel giudizio di ottemperanza il giudice amministrativo può sostituirsi all'amministrazione, anche nominando un commissario ad acta."
  },
  {
    id: "DIR-0091", argomento: "tutela del cittadino", livello: 2,
    testo: "In quali città hanno sede i TAR?",
    opzioni: ["In ogni Comune", "Di regola nel capoluogo di ogni Regione, con alcune sezioni staccate", "In ogni capoluogo di provincia, con una sezione per ciascun tribunale", "Solo a Roma"],
    esatta: 1,
    spiegazione: "C'è un TAR per Regione, con sede nel capoluogo e, in alcuni casi, sezioni staccate. Il TAR Lazio ha competenze nazionali su molti atti statali."
  },
  {
    id: "DIR-0092", argomento: "tutela del cittadino", livello: 3,
    testo: "Che cos'è l'«azione collettiva pubblica» (class action pubblica) prevista dal d.lgs. 198/2009?",
    opzioni: ["Una richiesta di risarcimento del danno presentata da molti cittadini insieme contro lo Stato", "Uno sciopero dei dipendenti pubblici", "Un ricorso dei cittadini per ripristinare il corretto svolgimento di un servizio pubblico, senza risarcimento", "Una petizione al Parlamento firmata da almeno cinquantamila cittadini"],
    esatta: 2,
    spiegazione: "Serve a ottenere che l'amministrazione o il concessionario di un servizio pubblico rispetti standard e obblighi; non dà diritto al risarcimento."
  },
  {
    id: "DIR-0093", argomento: "pubblico impiego", livello: 2,
    testo: "Con la «privatizzazione» del pubblico impiego, il rapporto di lavoro dei dipendenti pubblici è regolato:",
    opzioni: ["in gran parte dal codice civile, dalle leggi sul lavoro privato e dai contratti collettivi", "soltanto da leggi speciali e da decreti del Presidente della Repubblica, senza contratti collettivi", "solo dai regolamenti interni approvati da ciascuna amministrazione", "dal codice penale"],
    esatta: 0,
    spiegazione: "Dagli anni Novanta il rapporto di lavoro della maggior parte dei dipendenti pubblici è contrattualizzato; restano in regime pubblicistico, tra gli altri, magistrati, militari, forze di polizia, prefetti e diplomatici."
  },
  {
    id: "DIR-0094", argomento: "pubblico impiego", livello: 2,
    testo: "Quali categorie di personale restano in regime di diritto pubblico, non privatizzato?",
    opzioni: ["I dipendenti di INPS, INAIL e delle altre agenzie e degli enti pubblici non economici", "Magistrati, avvocati dello Stato, militari e forze di polizia, carriera prefettizia e diplomatica", "Gli insegnanti di scuola", "Tutti i dipendenti di Comuni, Province e Regioni"],
    esatta: 1,
    spiegazione: "L'articolo 3 del d.lgs. 165/2001 elenca il personale in regime di diritto pubblico."
  },
  {
    id: "DIR-0095", argomento: "pubblico impiego", livello: 3,
    testo: "Nel contratto collettivo delle Funzioni centrali, il personale è inquadrato nelle aree degli operatori, degli assistenti, dei funzionari e:",
    opzioni: ["dei dirigenti di prima fascia", "dei consulenti esterni", "dei commessi", "delle elevate professionalità"],
    esatta: 3,
    spiegazione: "Il CCNL Funzioni centrali 2019-2021 ha introdotto quattro aree: operatori, assistenti, funzionari ed elevate professionalità."
  },
  {
    id: "DIR-0096", argomento: "pubblico impiego", livello: 2,
    testo: "Qual è la sanzione prevista per il dipendente sorpreso a falsificare la propria presenza in servizio, per esempio facendo timbrare il cartellino da altri?",
    opzioni: ["Il licenziamento disciplinare", "Nessuna sanzione", "Una multa di 10 euro", "Un semplice richiamo verbale"],
    esatta: 0,
    spiegazione: "L'articolo 55-quater del d.lgs. 165/2001 prevede il licenziamento; in caso di flagranza è prevista anche la sospensione cautelare immediata."
  },
  {
    id: "DIR-0097", argomento: "pubblico impiego", livello: 2,
    testo: "Quale ufficio gestisce i procedimenti disciplinari più gravi nelle pubbliche amministrazioni?",
    opzioni: ["La ragioneria", "L'Ufficio per i procedimenti disciplinari (UPD)", "Il sindacato", "L'ufficio relazioni con il pubblico"],
    esatta: 1,
    spiegazione: "Le infrazioni più gravi sono di competenza dell'UPD; quelle di minore gravità, punibili con il rimprovero verbale, del responsabile della struttura."
  },
  {
    id: "DIR-0098", argomento: "pubblico impiego", livello: 3,
    testo: "Che cos'è il «pantouflage» (o divieto di revolving doors)?",
    opzioni: ["Il divieto, per tre anni dopo la cessazione, di lavorare per i privati destinatari dei poteri autoritativi esercitati dal dipendente", "L'obbligo di indossare la divisa", "Il passaggio di un dipendente da un ente pubblico a un altro tramite mobilità volontaria, con il consenso di entrambe le amministrazioni coinvolte", "Il diritto del dipendente di lavorare da casa per alcuni giorni alla settimana"],
    esatta: 0,
    spiegazione: "L'articolo 53, comma 16-ter, del d.lgs. 165/2001 vuole evitare che un dipendente favorisca un'impresa per poi esserne assunto."
  },
  {
    id: "DIR-0099", argomento: "pubblico impiego", livello: 2,
    testo: "Quale legge disciplina il lavoro agile (smart working)?",
    opzioni: ["La legge n. 190 del 2012", "La legge n. 104 del 1992", "La legge n. 81 del 2017", "La legge n. 241 del 1990"],
    esatta: 2,
    spiegazione: "La legge 81/2017 regola il lavoro agile, applicabile anche ai dipendenti pubblici secondo i contratti collettivi."
  },
  {
    id: "DIR-0100", argomento: "pubblico impiego", livello: 3,
    testo: "Quale organismo valuta il funzionamento del sistema di misurazione della performance e propone la valutazione dei dirigenti di vertice?",
    opzioni: ["Il sindacato maggioritario", "L'Organismo indipendente di valutazione (OIV)", "La Corte costituzionale", "Il Dipartimento della funzione pubblica, tramite i suoi ispettori territoriali"],
    esatta: 1,
    spiegazione: "L'OIV è previsto dal d.lgs. 150/2009, la riforma che ha introdotto il ciclo della performance."
  },
  {
    id: "DIR-0101", argomento: "pubblico impiego", livello: 2,
    testo: "Secondo l'articolo 98 della Costituzione, i pubblici impiegati che sono membri del Parlamento:",
    opzioni: ["non possono conseguire promozioni se non per anzianità", "ricevono due stipendi pieni", "non possono votare le leggi", "devono dimettersi dall'impiego pubblico per tutta la durata del mandato parlamentare"],
    esatta: 0,
    spiegazione: "L'articolo 98 stabilisce che i pubblici impiegati membri del Parlamento non possono conseguire promozioni se non per anzianità."
  },
  {
    id: "DIR-0102", argomento: "pubblico impiego", livello: 2,
    testo: "Su quale portale vengono pubblicati oggi i bandi dei concorsi delle amministrazioni pubbliche?",
    opzioni: ["inPA, il Portale unico del reclutamento", "Normattiva", "Il sito della Corte dei conti", "Il portale dell'INPS"],
    esatta: 0,
    spiegazione: "Dal 2023 i bandi di concorso delle amministrazioni pubbliche sono pubblicati sul portale inPA."
  },
  {
    id: "DIR-0103", argomento: "pubblico impiego", livello: 3,
    testo: "Il Codice di comportamento richiede al dipendente di comunicare al responsabile del proprio ufficio:",
    opzioni: ["la propria adesione a un partito politico o a un sindacato, di qualsiasi tipo, anche quando non ha alcun legame con le attività dell'ufficio", "l'adesione ad associazioni od organizzazioni i cui interessi possano interferire con l'attività dell'ufficio", "il proprio orientamento politico e religioso, se richiesto dal dirigente", "i propri hobby"],
    esatta: 1,
    spiegazione: "L'articolo 5 del D.P.R. 62/2013 lo richiede, escludendo però partiti politici e sindacati."
  },
  {
    id: "DIR-0104", argomento: "pubblico impiego", livello: 2,
    testo: "Secondo il Codice di comportamento aggiornato nel 2023, nell'uso dei social network il dipendente pubblico deve:",
    opzioni: ["condividere i dati degli utenti", "pubblicare ogni giorno notizie sull'attività dell'ufficio, per favorire la trasparenza", "usare sempre il nome e il logo dell'ente nel proprio profilo personale", "evitare dichiarazioni che possano nuocere al prestigio, al decoro o all'immagine dell'amministrazione"],
    esatta: 3,
    spiegazione: "Il D.P.R. 81/2023 ha aggiunto regole sull'uso dei social media e delle tecnologie informatiche."
  },
  {
    id: "DIR-0105", argomento: "pubblico impiego", livello: 2,
    testo: "La rotazione del personale nelle aree a rischio corruzione serve a:",
    opzioni: ["evitare che si consolidino rapporti e posizioni di potere favorevoli a comportamenti illeciti", "aumentare le ferie", "premiare i dipendenti più anziani con incarichi diversi e più prestigiosi", "ridurre i costi del personale spostando i dipendenti negli uffici con meno lavoro"],
    esatta: 0,
    spiegazione: "La rotazione è una misura anticorruzione prevista dalla legge 190/2012 e dai piani di prevenzione."
  },
  {
    id: "DIR-0106", argomento: "pubblico impiego", livello: 3,
    testo: "Quale decreto legislativo disciplina inconferibilità e incompatibilità degli incarichi nelle pubbliche amministrazioni?",
    opzioni: ["Il decreto legislativo n. 36 del 2023", "La legge n. 81 del 2017", "Il decreto legislativo n. 33 del 2013", "Il decreto legislativo n. 39 del 2013"],
    esatta: 3,
    spiegazione: "Il d.lgs. 39/2013, attuativo della legge anticorruzione, regola i casi in cui un incarico non può essere conferito o non è compatibile con altri."
  },
  {
    id: "DIR-0107", argomento: "responsabilità", livello: 2,
    testo: "Quali tipi di responsabilità può avere un dipendente pubblico?",
    opzioni: ["Civile, penale, amministrativo-contabile e disciplinare", "Solo disciplinare", "Nessuna, se ha eseguito gli ordini di un superiore", "Solo penale"],
    esatta: 0,
    spiegazione: "L'articolo 28 della Costituzione e le leggi prevedono più forme di responsabilità, che possono concorrere tra loro."
  },
  {
    id: "DIR-0108", argomento: "responsabilità", livello: 3,
    testo: "In quanto tempo si prescrive, di regola, l'azione di responsabilità per danno erariale davanti alla Corte dei conti?",
    opzioni: ["Trenta giorni", "Cinque anni", "Un anno", "Dieci anni"],
    esatta: 1,
    spiegazione: "La responsabilità amministrativo-contabile si prescrive in cinque anni dal fatto dannoso o, in caso di occultamento doloso, dalla sua scoperta."
  },
  {
    id: "DIR-0109", argomento: "responsabilità", livello: 2,
    testo: "Il pubblico ufficiale che, nell'esercizio delle sue funzioni, viene a conoscenza di un reato perseguibile d'ufficio deve:",
    opzioni: ["farne denuncia per iscritto all'autorità giudiziaria", "tenere la notizia riservata", "aspettare che la vittima sporga querela, perché solo così può nascere il procedimento", "informarne il proprio dirigente, senza alcun obbligo di denuncia all'autorità giudiziaria"],
    esatta: 0,
    spiegazione: "L'articolo 331 del codice di procedura penale prevede l'obbligo di denuncia per pubblici ufficiali e incaricati di pubblico servizio."
  },
  {
    id: "DIR-0110", argomento: "responsabilità", livello: 2,
    testo: "La responsabilità dirigenziale riguarda:",
    opzioni: ["il mancato raggiungimento degli obiettivi o l'inosservanza delle direttive da parte del dirigente", "i danni causati con l'auto di servizio durante gli spostamenti di lavoro", "i debiti personali del dirigente", "i reati commessi dal dirigente fuori dal servizio, nella sua vita privata"],
    esatta: 0,
    spiegazione: "La responsabilità dirigenziale (articolo 21 del d.lgs. 165/2001) è legata ai risultati e può portare fino alla revoca dell'incarico."
  },
  {
    id: "DIR-0111", argomento: "reati contro la PA", livello: 2,
    testo: "Il pubblico ufficiale che rivela notizie d'ufficio che devono rimanere segrete commette il reato di:",
    opzioni: ["peculato, perché si appropria di un bene dell'amministrazione", "concussione", "rivelazione e utilizzazione di segreti d'ufficio", "truffa"],
    esatta: 2,
    spiegazione: "Il reato è previsto dall'articolo 326 del codice penale."
  },
  {
    id: "DIR-0112", argomento: "reati contro la PA", livello: 2,
    testo: "Il pubblico ufficiale che indebitamente rifiuta un atto del suo ufficio che deve essere compiuto senza ritardo per ragioni di giustizia, sicurezza, ordine pubblico, igiene o sanità commette il reato di:",
    opzioni: ["abuso d'ufficio", "interruzione di pubblico servizio", "rifiuto di atti d'ufficio", "corruzione"],
    esatta: 2,
    spiegazione: "È previsto dall'articolo 328 del codice penale, che punisce anche l'omissione di atti d'ufficio dopo una richiesta scritta."
  },
  {
    id: "DIR-0113", argomento: "reati contro la PA", livello: 2,
    testo: "Chi offende l'onore e il prestigio di un pubblico ufficiale, in luogo pubblico e in presenza di più persone, mentre compie un atto d'ufficio, commette:",
    opzioni: ["interruzione di un servizio pubblico o di pubblica necessità", "oltraggio a pubblico ufficiale", "peculato", "concussione"],
    esatta: 1,
    spiegazione: "L'oltraggio a pubblico ufficiale è previsto dall'articolo 341-bis del codice penale."
  },
  {
    id: "DIR-0114", argomento: "reati contro la PA", livello: 3,
    testo: "Il pubblico ufficiale che, in un atto pubblico, attesta falsamente fatti come avvenuti in sua presenza commette:",
    opzioni: ["falsità materiale in scrittura privata", "oltraggio", "truffa aggravata", "falsità ideologica in atto pubblico"],
    esatta: 3,
    spiegazione: "Nel falso ideologico l'atto è autentico ma il contenuto è falso (articolo 479 c.p.); nel falso materiale l'atto è contraffatto o alterato (articolo 476 c.p.)."
  },
  {
    id: "DIR-0115", argomento: "reati contro la PA", livello: 3,
    testo: "Chi, sfruttando relazioni con un pubblico ufficiale, si fa dare denaro come prezzo della propria mediazione illecita commette:",
    opzioni: ["traffico di influenze illecite", "oltraggio", "peculato", "rifiuto di atti d'ufficio"],
    esatta: 0,
    spiegazione: "Il traffico di influenze illecite è previsto dall'articolo 346-bis del codice penale."
  },
  {
    id: "DIR-0116", argomento: "reati contro la PA", livello: 3,
    testo: "Chi, avendo ottenuto contributi pubblici per una finalità, non li destina a quella finalità commette il reato di:",
    opzioni: ["truffa aggravata per il conseguimento di erogazioni pubbliche", "concussione", "malversazione di erogazioni pubbliche", "peculato, perché il denaro pubblico è usato per fini privati"],
    esatta: 2,
    spiegazione: "La malversazione è prevista dall'articolo 316-bis del codice penale."
  },
  {
    id: "DIR-0117", argomento: "reati contro la PA", livello: 2,
    testo: "Chi offre denaro a un pubblico ufficiale per indurlo a compiere un atto contrario ai doveri d'ufficio, se l'offerta non è accettata, commette:",
    opzioni: ["nessun reato", "istigazione alla corruzione", "tentata concussione, punita come il reato consumato", "concussione"],
    esatta: 1,
    spiegazione: "L'istigazione alla corruzione (articolo 322 c.p.) punisce l'offerta o la promessa non accettata."
  },
  {
    id: "DIR-0118", argomento: "reati contro la PA", livello: 2,
    testo: "Secondo l'articolo 358 del codice penale, chi presta un pubblico servizio senza i poteri tipici della pubblica funzione è:",
    opzioni: ["un privato cittadino senza alcuna qualifica", "un esercente un servizio di pubblica necessità", "un pubblico ufficiale", "un incaricato di pubblico servizio"],
    esatta: 3,
    spiegazione: "L'incaricato di pubblico servizio svolge un'attività disciplinata come la pubblica funzione, ma senza poteri autoritativi o certificativi."
  },
  {
    id: "DIR-0119", argomento: "privacy", livello: 2,
    testo: "Quale principio del GDPR impone di trattare solo i dati adeguati, pertinenti e limitati a quanto necessario?",
    opzioni: ["La portabilità", "La minimizzazione dei dati", "La pubblicità legale", "La trasparenza fiscale"],
    esatta: 1,
    spiegazione: "Il principio di minimizzazione è previsto dall'articolo 5 del GDPR, insieme a liceità, correttezza, trasparenza, limitazione della finalità, esattezza, limitazione della conservazione, integrità e riservatezza."
  },
  {
    id: "DIR-0120", argomento: "privacy", livello: 2,
    testo: "Nel GDPR, chi è il «titolare del trattamento»?",
    opzioni: ["Il Garante privacy", "Il tecnico informatico che gestisce i server su cui sono conservati i dati", "Chi determina le finalità e i mezzi del trattamento dei dati", "La persona fisica a cui si riferiscono i dati personali trattati"],
    esatta: 2,
    spiegazione: "Il titolare decide perché e come trattare i dati; il responsabile del trattamento li tratta per suo conto; l'interessato è la persona a cui i dati si riferiscono."
  },
  {
    id: "DIR-0121", argomento: "privacy", livello: 2,
    testo: "Una pubblica amministrazione che tratta dati per svolgere un compito di interesse pubblico:",
    opzioni: ["non ha bisogno del consenso dell'interessato, perché la base giuridica è il compito pubblico previsto dalla legge", "deve chiedere ogni volta il permesso del Garante per la protezione dei dati", "non può mai trattare dati personali", "deve sempre chiedere il consenso scritto dell'interessato prima di trattare i suoi dati"],
    esatta: 0,
    spiegazione: "Per le amministrazioni la base giuridica tipica è l'esecuzione di un compito di interesse pubblico o connesso all'esercizio di pubblici poteri (articolo 6 del GDPR)."
  },
  {
    id: "DIR-0122", argomento: "privacy", livello: 3,
    testo: "Fino a quanto possono arrivare, nei casi più gravi, le sanzioni amministrative previste dal GDPR?",
    opzioni: ["100.000 euro per ogni violazione, raddoppiati in caso di recidiva", "Il 50% del fatturato annuo dell'organizzazione responsabile della violazione", "1.000 euro", "20 milioni di euro o il 4% del fatturato mondiale annuo, se superiore"],
    esatta: 3,
    spiegazione: "L'articolo 83 del GDPR prevede per le violazioni più gravi fino a 20 milioni di euro o, per le imprese, fino al 4% del fatturato mondiale."
  },
  {
    id: "DIR-0123", argomento: "privacy", livello: 2,
    testo: "Che cos'è il «diritto all'oblio» previsto dal GDPR?",
    opzioni: ["Il diritto di ottenere la cancellazione dei propri dati personali in determinati casi", "Il diritto di chiedere all'amministrazione di dimenticare le sanzioni non pagate dopo cinque anni", "Il diritto di non pagare le multe vecchie", "Il diritto di non essere fotografati o ripresi in strada senza consenso"],
    esatta: 0,
    spiegazione: "L'articolo 17 del GDPR disciplina il diritto alla cancellazione («diritto all'oblio»)."
  },
  {
    id: "DIR-0124", argomento: "privacy", livello: 3,
    testo: "Quando un trattamento può presentare un rischio elevato per i diritti delle persone, il titolare deve effettuare:",
    opzioni: ["un concorso pubblico", "una gara d'appalto per affidare il trattamento a un responsabile esterno certificato", "una valutazione d'impatto sulla protezione dei dati (DPIA)", "un referendum tra gli interessati"],
    esatta: 2,
    spiegazione: "La DPIA è prevista dall'articolo 35 del GDPR, per esempio in caso di sorveglianza sistematica su larga scala."
  },
  {
    id: "DIR-0125", argomento: "privacy", livello: 2,
    testo: "Il «registro delle attività di trattamento» serve a:",
    opzioni: ["contare gli accessi e i visitatori del sito internet dell'amministrazione, per poi pubblicare ogni anno le statistiche nella sezione trasparenza", "documentare quali trattamenti di dati personali svolge un'organizzazione, per quali finalità e con quali misure", "registrare le presenze e le assenze dei dipendenti che trattano dati personali", "annotare le multe pagate"],
    esatta: 1,
    spiegazione: "Il registro è previsto dall'articolo 30 del GDPR ed è obbligatorio per le pubbliche amministrazioni."
  },
  {
    id: "DIR-0126", argomento: "amministrazione digitale", livello: 2,
    testo: "Che valore ha un documento informatico sottoscritto con firma digitale?",
    opzioni: ["Vale solo per le email private", "Lo stesso della scrittura privata firmata a mano", "Il valore di una semplice bozza, finché il documento non viene stampato e firmato a mano", "Nessun valore legale"],
    esatta: 1,
    spiegazione: "Il CAD equipara il documento con firma digitale (o firma qualificata) alla scrittura privata con sottoscrizione autografa."
  },
  {
    id: "DIR-0127", argomento: "amministrazione digitale", livello: 2,
    testo: "Che cos'è il «domicilio digitale»?",
    opzioni: ["Il numero di telefono cellulare registrato all'anagrafe per ricevere gli avvisi", "Un indirizzo elettronico, come una PEC, valido per ricevere comunicazioni con valore legale", "La residenza anagrafica", "L'indirizzo del sito web del Comune in cui si è residenti"],
    esatta: 1,
    spiegazione: "Il domicilio digitale è previsto dal CAD; per cittadini e professionisti è registrato in appositi elenchi pubblici."
  },
  {
    id: "DIR-0128", argomento: "amministrazione digitale", livello: 2,
    testo: "Quale agenzia coordina la trasformazione digitale delle pubbliche amministrazioni e cura le regole tecniche del CAD?",
    opzioni: ["L'Agenzia per l'Italia digitale (AgID)", "L'Autorità nazionale anticorruzione (ANAC), tramite il suo ufficio digitale", "L'ARAN", "L'Agenzia delle Entrate"],
    esatta: 0,
    spiegazione: "AgID, sotto la vigilanza della Presidenza del Consiglio, emana le linee guida tecniche per l'attuazione del CAD."
  },
  {
    id: "DIR-0129", argomento: "amministrazione digitale", livello: 2,
    testo: "Che cos'è pagoPA?",
    opzioni: ["Il portale unico in cui sono pubblicati i bandi dei concorsi pubblici", "Una banca pubblica", "Il sistema con cui le amministrazioni pagano gli stipendi ai dipendenti pubblici", "La piattaforma per i pagamenti elettronici verso le pubbliche amministrazioni"],
    esatta: 3,
    spiegazione: "pagoPA permette di pagare tributi, multe, rette e servizi alle amministrazioni con diversi canali."
  },
  {
    id: "DIR-0130", argomento: "amministrazione digitale", livello: 2,
    testo: "Con quali strumenti si accede ai servizi online delle pubbliche amministrazioni?",
    opzioni: ["Solo con la tessera sanitaria cartacea e il codice fiscale", "Con il numero di telefono", "Solo con un nome utente e una password scelti liberamente dall'utente", "SPID, CIE (carta d'identità elettronica) e CNS (carta nazionale dei servizi)"],
    esatta: 3,
    spiegazione: "Il CAD prevede l'accesso ai servizi online tramite SPID, CIE e CNS."
  },
  {
    id: "DIR-0131", argomento: "amministrazione digitale", livello: 2,
    testo: "Che cos'è il protocollo informatico?",
    opzioni: ["Il sistema di registrazione dei documenti in entrata e in uscita da un'amministrazione", "Un programma antivirus", "Il sistema di posta elettronica interna usato dai dipendenti", "La procedura con cui il dirigente firma digitalmente gli atti in uscita"],
    esatta: 0,
    spiegazione: "Il protocollo informatico registra in modo certo data, numero e caratteristiche dei documenti ricevuti e spediti."
  },
  {
    id: "DIR-0132", argomento: "amministrazione digitale", livello: 3,
    testo: "Secondo il CAD, i dati pubblicati dalle amministrazioni senza una licenza esplicita si considerano, di regola:",
    opzioni: ["dati segreti", "dati di tipo aperto (open data), riutilizzabili", "dati riservati ai dipendenti", "dati riservati, che possono essere riutilizzati solo con il consenso scritto dell'ente"],
    esatta: 1,
    spiegazione: "Vale il principio dell'«open data by default»: i dati pubblicati senza licenza sono aperti, salvo i dati personali e i casi esclusi."
  },
  {
    id: "DIR-0133", argomento: "contratti pubblici", livello: 3,
    testo: "Qual è il primo principio indicato dal Codice dei contratti pubblici del 2023 (d.lgs. 36/2023)?",
    opzioni: ["Il principio del risultato", "Il principio della segretezza", "Il principio della rotazione dei dirigenti", "Il principio del prezzo più basso in ogni caso"],
    esatta: 0,
    spiegazione: "L'articolo 1 del d.lgs. 36/2023 indica il principio del risultato: affidare ed eseguire il contratto con tempestività e il miglior rapporto possibile tra qualità e prezzo. Seguono il principio della fiducia e quello dell'accesso al mercato."
  },
  {
    id: "DIR-0134", argomento: "contratti pubblici", livello: 3,
    testo: "Nel Codice dei contratti pubblici del 2023, che cosa significa la sigla RUP?",
    opzioni: ["Regolamento urbanistico pubblico", "Ruolo unico del personale", "Responsabile unico del progetto", "Registro unico dei prezzi"],
    esatta: 2,
    spiegazione: "Il d.lgs. 36/2023 ha trasformato il responsabile unico «del procedimento» in responsabile unico «del progetto»."
  },
  {
    id: "DIR-0135", argomento: "contratti pubblici", livello: 3,
    testo: "Secondo il d.lgs. 36/2023, l'affidamento diretto di servizi e forniture è consentito, di regola, per importi inferiori a:",
    opzioni: ["1 milione di euro", "140.000 euro", "5.000 euro", "40.000 euro"],
    esatta: 1,
    spiegazione: "L'articolo 50 consente l'affidamento diretto per lavori sotto i 150.000 euro e per servizi e forniture sotto i 140.000 euro."
  },
  {
    id: "DIR-0136", argomento: "contratti pubblici", livello: 2,
    testo: "Quali sono i criteri per aggiudicare un appalto pubblico?",
    opzioni: ["L'offerta economicamente più vantaggiosa (qualità/prezzo) oppure, in certi casi, il minor prezzo", "La scelta del sindaco", "Il sorteggio pubblico tra tutte le imprese che hanno presentato un'offerta valida", "L'ordine di arrivo delle offerte, con preferenza per le imprese del territorio"],
    esatta: 0,
    spiegazione: "Il criterio ordinario è l'offerta economicamente più vantaggiosa; il minor prezzo è ammesso in casi particolari."
  },
  {
    id: "DIR-0137", argomento: "contratti pubblici", livello: 2,
    testo: "Che cos'è il CIG?",
    opzioni: ["Il certificato di iscrizione dell'impresa alla Camera di commercio", "Il contratto integrativo del personale", "Il codice identificativo di gara, che identifica ogni procedura di affidamento", "Il codice fiscale dell'impresa che si aggiudica l'appalto"],
    esatta: 2,
    spiegazione: "Il CIG è rilasciato tramite i sistemi dell'ANAC e serve anche alla tracciabilità dei pagamenti."
  },
  {
    id: "DIR-0138", argomento: "contratti pubblici", livello: 2,
    testo: "Il DURC attesta:",
    opzioni: ["l'assenza di condanne penali a carico dei legali rappresentanti dell'impresa", "il possesso della patente", "la regolarità nel pagamento delle imposte da parte delle persone fisiche", "la regolarità di un'impresa nel pagamento dei contributi previdenziali e assicurativi"],
    esatta: 3,
    spiegazione: "Il Documento unico di regolarità contributiva riguarda i versamenti a INPS, INAIL e, per l'edilizia, Casse edili."
  },
  {
    id: "DIR-0139", argomento: "finanza pubblica", livello: 2,
    testo: "Entro quale data il Parlamento approva, di regola, la legge di bilancio dello Stato?",
    opzioni: ["Entro il 31 dicembre", "Entro il 30 giugno", "Entro il 31 marzo", "Non c'è alcuna scadenza"],
    esatta: 0,
    spiegazione: "La legge di bilancio va approvata entro la fine dell'anno; altrimenti si ricorre all'esercizio provvisorio."
  },
  {
    id: "DIR-0140", argomento: "finanza pubblica", livello: 3,
    testo: "Per quanto tempo al massimo può essere concesso l'esercizio provvisorio del bilancio dello Stato?",
    opzioni: ["Due mesi", "Sei mesi, rinnovabili una volta", "Quattro mesi", "Un anno"],
    esatta: 2,
    spiegazione: "L'articolo 81 della Costituzione prevede che l'esercizio provvisorio sia concesso per legge e per periodi non superiori complessivamente a quattro mesi."
  },
  {
    id: "DIR-0141", argomento: "finanza pubblica", livello: 2,
    testo: "Quale principio è stato introdotto nella Costituzione nel 2012 con la riforma dell'articolo 81?",
    opzioni: ["L'equilibrio tra entrate e spese del bilancio", "L'obbligo di aumentare le tasse ogni anno", "L'abolizione delle Province", "Il divieto di qualsiasi debito"],
    esatta: 0,
    spiegazione: "La legge costituzionale 1/2012 ha introdotto il principio dell'equilibrio di bilancio, tenendo conto delle fasi del ciclo economico."
  },
  {
    id: "DIR-0142", argomento: "enti locali", livello: 2,
    testo: "Quale organo del Comune ha funzioni di indirizzo e di controllo politico-amministrativo?",
    opzioni: ["La giunta", "Il segretario comunale", "Il consiglio comunale", "Il revisore dei conti"],
    esatta: 2,
    spiegazione: "Il consiglio approva statuto, regolamenti, bilancio e atti fondamentali; la giunta collabora con il sindaco nel governo dell'ente."
  },
  {
    id: "DIR-0143", argomento: "enti locali", livello: 2,
    testo: "Quanto dura, di regola, il mandato del sindaco e del consiglio comunale?",
    opzioni: ["Cinque anni", "Quattro anni", "Tre anni", "Sette anni"],
    esatta: 0,
    spiegazione: "Il TUEL prevede un mandato di cinque anni per sindaco e consiglio."
  },
  {
    id: "DIR-0144", argomento: "enti locali", livello: 3,
    testo: "Quale figura assicura la conformità dell'azione del Comune alle leggi e partecipa alle riunioni di giunta e consiglio?",
    opzioni: ["Il segretario comunale", "Il presidente del consiglio regionale", "Il prefetto", "Il revisore dei conti"],
    esatta: 0,
    spiegazione: "Il segretario comunale svolge compiti di collaborazione e assistenza giuridico-amministrativa agli organi dell'ente."
  },
  {
    id: "DIR-0145", argomento: "enti locali", livello: 2,
    testo: "Lo statuto comunale è approvato:",
    opzioni: ["dal sindaco con decreto", "dal prefetto", "dal consiglio comunale", "dalla giunta regionale"],
    esatta: 2,
    spiegazione: "Lo statuto, che stabilisce le norme fondamentali dell'ente, è approvato dal consiglio comunale con maggioranze qualificate."
  },
  {
    id: "DIR-0146", argomento: "rapporto con i cittadini", livello: 2,
    testo: "Che cos'è l'URP?",
    opzioni: ["L'Ufficio relazioni con il pubblico, che informa i cittadini e raccoglie segnalazioni", "L'ufficio che calcola e paga gli stipendi del personale dell'ente", "L'ufficio che rilascia i passaporti", "L'ufficio regionale che rilascia permessi e autorizzazioni"],
    esatta: 0,
    spiegazione: "L'URP, previsto dal d.lgs. 165/2001 e dalla legge 150/2000, cura informazione, accesso agli atti e ascolto dei cittadini."
  },
  {
    id: "DIR-0147", argomento: "rapporto con i cittadini", livello: 2,
    testo: "Che cos'è la «Carta dei servizi»?",
    opzioni: ["Il documento con cui un ente che eroga servizi pubblici indica standard di qualità e diritti degli utenti", "L'elenco dei dipendenti dell'ente con i relativi incarichi e recapiti", "La tessera sanitaria", "Il documento che riassume il bilancio dell'ente e indica quanto spende per ciascun servizio pubblico offerto ai cittadini residenti"],
    esatta: 0,
    spiegazione: "La Carta dei servizi indica impegni, standard di qualità e modalità di reclamo."
  },
  {
    id: "DIR-0148", argomento: "rapporto con i cittadini", livello: 3,
    testo: "Il D.P.R. 445/2000 stabilisce che le amministrazioni non possono richiedere ai cittadini certificati relativi a:",
    opzioni: ["fatti avvenuti all'estero, che devono essere sempre autocertificati", "la loro data di nascita al momento della nascita", "nessun tipo di informazione: ogni dato deve essere autocertificato dal cittadino", "stati, qualità personali e fatti già in possesso di altre pubbliche amministrazioni"],
    esatta: 3,
    spiegazione: "Per i dati già detenuti da altre amministrazioni si usano l'autocertificazione o l'acquisizione d'ufficio; i certificati valgono solo nei rapporti tra privati."
  },
  {
    id: "DIR-0149", argomento: "rapporto con i cittadini", livello: 2,
    testo: "Che cos'è la «dichiarazione sostitutiva dell'atto di notorietà»?",
    opzioni: ["Un certificato rilasciato dal Comune che attesta fatti noti a tutti i cittadini", "Una dichiarazione che il cittadino può usare soltanto nei rapporti con i privati e mai con la pubblica amministrazione, perché non ha alcun valore legale verso gli uffici", "Una dichiarazione con cui il cittadino attesta, sotto la propria responsabilità, fatti e stati a sua diretta conoscenza non coperti dall'autocertificazione", "Un atto redatto sempre da un notaio, alla presenza di due testimoni"],
    esatta: 2,
    spiegazione: "È prevista dall'articolo 47 del D.P.R. 445/2000 e non richiede, di regola, autenticazione della firma."
  },
  {
    id: "DIR-0150", argomento: "anticorruzione", livello: 2,
    testo: "Chi è il RPCT in una pubblica amministrazione?",
    opzioni: ["Il revisore dei conti", "Il rappresentante del personale tecnico nella contrattazione integrativa", "Il Responsabile della prevenzione della corruzione e della trasparenza", "Il responsabile dei pagamenti e dei controlli contabili sulle spese"],
    esatta: 2,
    spiegazione: "Il RPCT predispone le misure anticorruzione e vigila sugli obblighi di trasparenza."
  },
  {
    id: "DIR-0151", argomento: "anticorruzione", livello: 3,
    testo: "Chi nomina il Presidente dell'ANAC?",
    opzioni: ["Il Presidente della Repubblica, su proposta del Governo, previo parere favorevole delle commissioni parlamentari", "Il Presidente del Consiglio dei ministri, d'intesa con i Presidenti delle Camere e sentito il Consiglio di Stato, per un mandato rinnovabile", "Il Garante privacy", "Il Presidente della Corte dei conti, sentito il Consiglio di Stato"],
    esatta: 0,
    spiegazione: "Il Presidente e i componenti del Consiglio dell'ANAC sono nominati con D.P.R., previo parere favorevole delle commissioni parlamentari competenti."
  },
  {
    id: "DIR-0152", argomento: "pubblico impiego", livello: 2,
    testo: "Un dipendente pubblico deve astenersi dal partecipare a decisioni o attività:",
    opzioni: ["che riguardano più di dieci persone o importi superiori a una certa soglia economica fissata dal regolamento interno del proprio ente", "che richiedono l'uso del computer", "che si svolgono fuori dall'orario di servizio o fuori dalla sede di lavoro", "che possano coinvolgere interessi propri, di parenti o di persone con cui ha rapporti di frequentazione abituale"],
    esatta: 3,
    spiegazione: "Il Codice di comportamento (articolo 7 del D.P.R. 62/2013) impone l'obbligo di astensione in caso di conflitto di interessi."
  },
  {
    id: "DIR-0153", argomento: "procedimento amministrativo", livello: 2,
    testo: "Il principio del «contraddittorio» nel procedimento amministrativo si realizza soprattutto:",
    opzioni: ["permettendo agli interessati di presentare memorie e documenti che l'amministrazione deve valutare", "escludendo i privati dal procedimento, per garantire l'imparzialità della decisione", "facendo decidere il procedimento a un giudice", "sottoponendo il provvedimento al voto di un'assemblea pubblica di cittadini"],
    esatta: 0,
    spiegazione: "L'articolo 10 della legge 241/1990 riconosce il diritto di prendere visione degli atti e di presentare memorie e documenti."
  },
  {
    id: "DIR-0154", argomento: "atti amministrativi", livello: 2,
    testo: "La «motivazione» di un provvedimento deve indicare:",
    opzioni: ["solo il nome del dirigente che ha firmato e l'ufficio responsabile", "i presupposti di fatto e le ragioni giuridiche della decisione, in relazione alle risultanze dell'istruttoria", "solo la data e il numero di protocollo", "il parere personale del dipendente che ha istruito la pratica e le norme di legge che secondo lui sarebbero applicabili al caso concreto"],
    esatta: 1,
    spiegazione: "Lo stabilisce l'articolo 3 della legge 241/1990."
  },
  {
    id: "DIR-0155", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Il rapporto di «gerarchia» tra organi comporta che l'organo superiore possa, tra l'altro:",
    opzioni: ["impartire ordini e direttive all'organo inferiore", "sostituire la legge", "annullare le sentenze dei giudici che riguardano l'organo inferiore", "nominare i giudici"],
    esatta: 0,
    spiegazione: "Nella gerarchia il superiore impartisce ordini, vigila e, nei casi previsti, decide sui ricorsi gerarchici."
  },
  {
    id: "DIR-0156", argomento: "organizzazione amministrativa", livello: 2,
    testo: "Che cosa distingue un «organo» da un «ufficio» della pubblica amministrazione?",
    opzioni: ["L'organo è un edificio", "L'ufficio è sempre più importante dell'organo, perché ne controlla gli atti", "Sono sinonimi: indicano entrambi una struttura interna dell'ente", "L'organo può esprimere all'esterno la volontà dell'ente; l'ufficio svolge attività di supporto interno"],
    esatta: 3,
    spiegazione: "Gli atti dell'organo sono imputati direttamente all'ente; gli uffici sono strutture di lavoro."
  },
  {
    id: "DIR-0157", argomento: "fonti del diritto", livello: 2,
    testo: "I regolamenti governativi non possono:",
    opzioni: ["dare esecuzione alle leggi", "contrastare la Costituzione o le leggi", "disciplinare l'organizzazione degli uffici", "essere pubblicati in Gazzetta Ufficiale"],
    esatta: 1,
    spiegazione: "I regolamenti sono fonti secondarie: stanno sotto le leggi e la Costituzione e non possono contrastarle."
  },
  {
    id: "DIR-0158", argomento: "fonti del diritto", livello: 2,
    testo: "Dove vengono pubblicate le leggi dello Stato perché entrino in vigore?",
    opzioni: ["Sui giornali quotidiani", "Sul sito internet del Ministero della Giustizia, nella sezione «Leggi in vigore»", "Nell'albo pretorio delle scuole", "Nella Gazzetta Ufficiale della Repubblica italiana"],
    esatta: 3,
    spiegazione: "Le leggi sono pubblicate in Gazzetta Ufficiale ed entrano in vigore, di regola, dopo 15 giorni (vacatio legis)."
  },
  {
    id: "DIR-0159", argomento: "fonti del diritto", livello: 2,
    testo: "Le norme dei regolamenti dell'Unione europea:",
    opzioni: ["sono direttamente applicabili negli Stati membri, senza bisogno di una legge di recepimento", "devono essere sempre recepite con una legge nazionale o approvate con referendum", "valgono solo per le imprese e non per i cittadini e le pubbliche amministrazioni", "non hanno alcun valore in Italia"],
    esatta: 0,
    spiegazione: "I regolamenti UE sono obbligatori in tutti i loro elementi e direttamente applicabili; le direttive, invece, vanno recepite."
  },
  {
    id: "DIR-0160", argomento: "fonti del diritto", livello: 2,
    testo: "Le direttive dell'Unione europea:",
    opzioni: ["sono pareri senza effetti", "valgono solo per i cittadini non italiani residenti nell'Unione europea", "sono direttamente applicabili in tutti i loro elementi, come i regolamenti", "vincolano gli Stati quanto al risultato, lasciando la scelta dei mezzi per raggiungerlo"],
    esatta: 3,
    spiegazione: "Le direttive richiedono atti nazionali di recepimento entro un termine stabilito."
  }

]);
