/* DOMANDE — Ordinamento del Ministero dell'Interno
   Valgono per tutti i concorsi che hanno questa materia. Le norme citate vanno ricontrollate quando cambiano le leggi.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'INT-0001',            // unico e per sempre: prefisso INT + numero progressivo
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
SPC.domande('ordinamento-interno', [

  // ===== Blocco 1 (INT-0001 – INT-0050) =====
  {
    id: "INT-0001", argomento: "organizzazione", livello: 1,
    testo: "In quale palazzo di Roma ha sede il Ministero dell'Interno?",
    opzioni: ["Il Viminale", "Il Quirinale", "La Farnesina", "Palazzo Chigi"],
    esatta: 0,
    spiegazione: "Il Viminale ospita il Ministero dell'Interno. Il Quirinale è la sede del Presidente della Repubblica, Palazzo Chigi del Governo, la Farnesina del Ministero degli Esteri."
  },
  {
    id: "INT-0002", argomento: "organizzazione", livello: 2,
    testo: "Quale decreto legislativo del 1999 ha riformato l'organizzazione dei Ministeri, compreso quello dell'Interno?",
    opzioni: ["Il decreto legislativo n. 300 del 1999", "Il decreto legislativo n. 165 del 2001", "Il decreto legislativo n. 267 del 2000", "La legge n. 121 del 1981"],
    esatta: 0,
    spiegazione: "Il d.lgs. 300/1999 ha riorganizzato il Governo e i Ministeri, definendo anche le attribuzioni del Ministero dell'Interno."
  },
  {
    id: "INT-0003", argomento: "organizzazione", livello: 2,
    testo: "In quanti Dipartimenti è articolato, a livello centrale, il Ministero dell'Interno?",
    opzioni: ["Due", "Tre", "Dieci", "Cinque"],
    esatta: 3,
    spiegazione: "I Dipartimenti sono: affari interni e territoriali; pubblica sicurezza; libertà civili e immigrazione; vigili del fuoco, soccorso pubblico e difesa civile; politiche del personale dell'amministrazione civile e risorse strumentali e finanziarie."
  },
  {
    id: "INT-0004", argomento: "organizzazione", livello: 2,
    testo: "Di quali materie si occupa il Dipartimento per gli affari interni e territoriali?",
    opzioni: ["Prevenzione incendi e soccorso", "Immigrazione e asilo", "Servizi demografici, finanza locale e servizi elettorali", "Ordine pubblico e polizia"],
    esatta: 2,
    spiegazione: "Il Dipartimento per gli affari interni e territoriali segue anagrafe e stato civile, finanza degli enti locali ed elezioni."
  },
  {
    id: "INT-0005", argomento: "organizzazione", livello: 2,
    testo: "Quale Dipartimento del Ministero dell'Interno si occupa di cittadinanza, immigrazione, asilo e confessioni religiose?",
    opzioni: ["Il Dipartimento per gli affari interni e territoriali", "Il Dipartimento della pubblica sicurezza", "Il Dipartimento dei vigili del fuoco", "Il Dipartimento per le libertà civili e l'immigrazione"],
    esatta: 3,
    spiegazione: "Il Dipartimento per le libertà civili e l'immigrazione tutela i diritti civili, compresi quelli delle confessioni religiose, e segue cittadinanza, immigrazione e asilo."
  },
  {
    id: "INT-0006", argomento: "organizzazione", livello: 2,
    testo: "Da quale Dipartimento del Ministero dell'Interno dipende il Corpo nazionale dei vigili del fuoco?",
    opzioni: ["Dal Dipartimento dei vigili del fuoco, del soccorso pubblico e della difesa civile", "Dal Dipartimento per gli affari interni e territoriali", "Dal Dipartimento della pubblica sicurezza", "Dal Dipartimento della Protezione civile"],
    esatta: 0,
    spiegazione: "Il Corpo nazionale dei vigili del fuoco fa capo al Dipartimento dei vigili del fuoco, del soccorso pubblico e della difesa civile."
  },
  {
    id: "INT-0007", argomento: "organizzazione", livello: 3,
    testo: "Il Dipartimento della Protezione civile dipende:",
    opzioni: ["dalle Regioni", "dal Ministero dell'Interno", "dalla Presidenza del Consiglio dei ministri", "dal Ministero della Difesa"],
    esatta: 2,
    spiegazione: "Attenzione: la Protezione civile nazionale fa capo alla Presidenza del Consiglio dei ministri, non al Ministero dell'Interno, che invece cura la difesa civile attraverso i vigili del fuoco."
  },
  {
    id: "INT-0008", argomento: "organizzazione", livello: 2,
    testo: "Chi dirige il Dipartimento della pubblica sicurezza?",
    opzioni: ["Il Questore di Roma", "Il Prefetto di Roma", "Il Capo della Polizia – Direttore generale della pubblica sicurezza", "Il Comandante generale dei Carabinieri"],
    esatta: 2,
    spiegazione: "Il Dipartimento della pubblica sicurezza è diretto dal Capo della Polizia, che è anche Direttore generale della pubblica sicurezza."
  },
  {
    id: "INT-0009", argomento: "organizzazione", livello: 3,
    testo: "Quali sono, in ordine crescente, le qualifiche della carriera prefettizia?",
    opzioni: ["Funzionario, dirigente, prefetto", "Prefetto, viceprefetto, questore", "Commissario, vicequestore, questore", "Viceprefetto aggiunto, viceprefetto, prefetto"],
    esatta: 3,
    spiegazione: "La carriera prefettizia prevede le qualifiche di viceprefetto aggiunto, viceprefetto e prefetto."
  },
  {
    id: "INT-0010", argomento: "prefettura", livello: 1,
    testo: "Come si chiama oggi la Prefettura?",
    opzioni: ["Commissariato di Governo", "Prefettura – Ufficio territoriale del Governo", "Questura provinciale", "Ufficio provinciale dell'Interno"],
    esatta: 1,
    spiegazione: "Dalla riforma la Prefettura si chiama Prefettura – Ufficio territoriale del Governo (UTG)."
  },
  {
    id: "INT-0011", argomento: "prefettura", livello: 1,
    testo: "Dove ha sede, di regola, la Prefettura?",
    opzioni: ["Nel capoluogo di regione soltanto", "In ogni Comune", "Nel capoluogo di provincia", "A Roma soltanto"],
    esatta: 2,
    spiegazione: "La Prefettura – UTG ha sede nel capoluogo di ogni provincia."
  },
  {
    id: "INT-0012", argomento: "prefettura", livello: 2,
    testo: "Il prefetto rappresenta nella provincia:",
    opzioni: ["il Parlamento", "il Governo", "il sindaco del capoluogo", "il Presidente della Regione"],
    esatta: 1,
    spiegazione: "Il prefetto è il rappresentante del Governo nella provincia e garantisce il rapporto tra lo Stato e gli enti locali."
  },
  {
    id: "INT-0013", argomento: "prefettura", livello: 2,
    testo: "Chi è l'autorità provinciale di pubblica sicurezza?",
    opzioni: ["Il prefetto", "Il sindaco del capoluogo", "Il questore", "Il comandante provinciale dei Carabinieri"],
    esatta: 0,
    spiegazione: "Il prefetto ha la responsabilità generale dell'ordine e della sicurezza pubblica nella provincia; il questore è l'autorità tecnica."
  },
  {
    id: "INT-0014", argomento: "prefettura", livello: 2,
    testo: "Chi presiede il Comitato provinciale per l'ordine e la sicurezza pubblica?",
    opzioni: ["Il sindaco del capoluogo", "Il prefetto", "Il questore", "Il presidente della Provincia"],
    esatta: 1,
    spiegazione: "Il Comitato provinciale è presieduto dal prefetto; ne fanno parte, tra gli altri, il questore, il sindaco del capoluogo, il presidente della Provincia e i comandanti provinciali di Carabinieri e Guardia di Finanza."
  },
  {
    id: "INT-0015", argomento: "prefettura", livello: 3,
    testo: "Chi rilascia l'interdittiva antimafia nei confronti di un'impresa?",
    opzioni: ["Il sindaco", "Il giudice di pace", "Il questore", "Il prefetto"],
    esatta: 3,
    spiegazione: "L'informazione antimafia interdittiva, prevista dal Codice antimafia (d.lgs. 159/2011), è adottata dal prefetto."
  },
  {
    id: "INT-0016", argomento: "prefettura", livello: 2,
    testo: "Quale decreto legislativo contiene il Codice delle leggi antimafia?",
    opzioni: ["Il decreto legislativo n. 286 del 1998", "La legge n. 91 del 1992", "Il decreto legislativo n. 159 del 2011", "Il decreto legislativo n. 300 del 1999"],
    esatta: 2,
    spiegazione: "Il d.lgs. 159/2011 raccoglie le misure di prevenzione e la documentazione antimafia."
  },
  {
    id: "INT-0017", argomento: "prefettura", livello: 3,
    testo: "Entro quanti giorni si può presentare ricorso al prefetto contro un verbale per violazione del Codice della strada?",
    opzioni: ["30 giorni", "120 giorni", "15 giorni", "60 giorni"],
    esatta: 3,
    spiegazione: "Il ricorso al prefetto si presenta entro 60 giorni dalla contestazione o notificazione; quello al giudice di pace entro 30 giorni."
  },
  {
    id: "INT-0018", argomento: "prefettura", livello: 2,
    testo: "Presso quale ufficio si trova lo Sportello unico per l'immigrazione, che segue i nulla osta al lavoro dei cittadini stranieri?",
    opzioni: ["La Prefettura", "L'INPS", "Il Comune", "La Questura"],
    esatta: 0,
    spiegazione: "Lo Sportello unico per l'immigrazione è istituito presso ogni Prefettura – UTG."
  },
  {
    id: "INT-0019", argomento: "pubblica sicurezza", livello: 1,
    testo: "Chi è l'autorità nazionale di pubblica sicurezza?",
    opzioni: ["Il Ministro della Difesa", "Il Ministro dell'Interno", "Il Capo della Polizia", "Il Presidente del Consiglio"],
    esatta: 1,
    spiegazione: "La legge 121/1981 stabilisce che il Ministro dell'Interno è responsabile della tutela dell'ordine e della sicurezza pubblica ed è l'autorità nazionale di pubblica sicurezza."
  },
  {
    id: "INT-0020", argomento: "pubblica sicurezza", livello: 2,
    testo: "Quale legge del 1981 ha riformato l'Amministrazione della pubblica sicurezza e reso civile la Polizia di Stato?",
    opzioni: ["La legge n. 241 del 1990", "La legge n. 121 del 1981", "La legge n. 91 del 1992", "Il regio decreto n. 773 del 1931"],
    esatta: 1,
    spiegazione: "La legge 121/1981 («Nuovo ordinamento dell'Amministrazione della pubblica sicurezza») ha smilitarizzato la Polizia, che è diventata Polizia di Stato."
  },
  {
    id: "INT-0021", argomento: "pubblica sicurezza", livello: 2,
    testo: "Chi presiede il Comitato nazionale per l'ordine e la sicurezza pubblica?",
    opzioni: ["Il Ministro della Giustizia", "Il Presidente della Repubblica", "Il Ministro dell'Interno", "Il Capo della Polizia"],
    esatta: 2,
    spiegazione: "Il Comitato nazionale è un organo di consulenza del Ministro dell'Interno, che lo presiede."
  },
  {
    id: "INT-0022", argomento: "pubblica sicurezza", livello: 2,
    testo: "Quale forza di polizia dipende direttamente dal Ministero dell'Interno?",
    opzioni: ["L'Arma dei Carabinieri", "La Guardia di Finanza", "La Polizia di Stato", "La Polizia locale"],
    esatta: 2,
    spiegazione: "La Polizia di Stato dipende dal Ministero dell'Interno. I Carabinieri sono una Forza Armata (Difesa), la Guardia di Finanza dipende dal Ministero dell'Economia, la Polizia locale dal Comune."
  },
  {
    id: "INT-0023", argomento: "pubblica sicurezza", livello: 2,
    testo: "Chi è l'autorità provinciale tecnica di pubblica sicurezza, che dirige i servizi di ordine pubblico?",
    opzioni: ["Il sindaco", "Il presidente della Provincia", "Il prefetto", "Il questore"],
    esatta: 3,
    spiegazione: "Il questore ha la direzione tecnica dei servizi di ordine e sicurezza pubblica nella provincia."
  },
  {
    id: "INT-0024", argomento: "pubblica sicurezza", livello: 1,
    testo: "Quale ufficio rilascia il passaporto?",
    opzioni: ["Il Comune", "La Prefettura", "La Questura", "L'Agenzia delle Entrate"],
    esatta: 2,
    spiegazione: "Il passaporto si chiede alla Questura (o al commissariato di Polizia); all'estero alle rappresentanze diplomatiche."
  },
  {
    id: "INT-0025", argomento: "pubblica sicurezza", livello: 2,
    testo: "Quale regio decreto del 1931 contiene il Testo unico delle leggi di pubblica sicurezza (TULPS)?",
    opzioni: ["Il regio decreto n. 1398 del 1930", "Il regio decreto n. 773 del 1931", "Il regio decreto n. 262 del 1942", "Il regio decreto n. 12 del 1941"],
    esatta: 1,
    spiegazione: "Il TULPS è il R.D. 773/1931, ancora in vigore con molte modifiche. Il R.D. 1398/1930 è il codice penale, il R.D. 262/1942 il codice civile."
  },
  {
    id: "INT-0026", argomento: "pubblica sicurezza", livello: 3,
    testo: "Chi può disporre il DASPO, cioè il divieto di accesso alle manifestazioni sportive?",
    opzioni: ["Il prefetto", "Il sindaco", "Il questore", "Il presidente della società sportiva"],
    esatta: 2,
    spiegazione: "Il DASPO è una misura di prevenzione disposta dal questore."
  },
  {
    id: "INT-0027", argomento: "pubblica sicurezza", livello: 3,
    testo: "Con quanto anticipo, secondo il TULPS, i promotori devono dare avviso al questore di una riunione in luogo pubblico?",
    opzioni: ["Almeno un mese prima", "Almeno tre giorni prima", "Almeno un'ora prima", "Non serve alcun avviso"],
    esatta: 1,
    spiegazione: "L'articolo 17 della Costituzione richiede il preavviso per le riunioni in luogo pubblico; l'articolo 18 del TULPS fissa almeno tre giorni prima, al questore."
  },
  {
    id: "INT-0028", argomento: "pubblica sicurezza", livello: 3,
    testo: "Chi rilascia la licenza di porto di fucile per uso caccia?",
    opzioni: ["Il prefetto", "Il questore", "Il Ministro dell'Interno", "Il sindaco"],
    esatta: 1,
    spiegazione: "Le licenze di porto di fucile per caccia e tiro a volo sono rilasciate dal questore; il porto d'armi per difesa personale dal prefetto."
  },
  {
    id: "INT-0029", argomento: "immigrazione", livello: 2,
    testo: "Quale decreto legislativo contiene il Testo unico sull'immigrazione?",
    opzioni: ["Il decreto legislativo n. 159 del 2011", "Il decreto legislativo n. 286 del 1998", "La legge n. 91 del 1992", "La legge n. 121 del 1981"],
    esatta: 1,
    spiegazione: "Il d.lgs. 286/1998 è il Testo unico delle disposizioni sull'immigrazione e sulla condizione dello straniero."
  },
  {
    id: "INT-0030", argomento: "immigrazione", livello: 1,
    testo: "Quale ufficio rilascia il permesso di soggiorno ai cittadini stranieri?",
    opzioni: ["Il Comune", "La Questura", "L'Agenzia delle Entrate", "La Prefettura"],
    esatta: 1,
    spiegazione: "Il permesso di soggiorno è rilasciato dal questore della provincia in cui lo straniero si trova."
  },
  {
    id: "INT-0031", argomento: "immigrazione", livello: 3,
    testo: "Chi esamina le domande di protezione internazionale presentate in Italia?",
    opzioni: ["Le Commissioni territoriali per il riconoscimento della protezione internazionale", "I Comuni di residenza", "Il Tribunale per i minorenni", "Le ambasciate e i consolati italiani del Paese da cui proviene il richiedente, prima della partenza"],
    esatta: 0,
    spiegazione: "Le Commissioni territoriali, che fanno capo al Ministero dell'Interno, decidono sulle domande di asilo; contro le loro decisioni si può ricorrere al tribunale."
  },
  {
    id: "INT-0032", argomento: "cittadinanza", livello: 2,
    testo: "Quale legge regola la cittadinanza italiana?",
    opzioni: ["La legge n. 121 del 1981", "La legge n. 91 del 1992", "La Costituzione, articolo 97", "Il decreto legislativo n. 286 del 1998"],
    esatta: 1,
    spiegazione: "La legge 91/1992 disciplina acquisto, perdita e riacquisto della cittadinanza italiana."
  },
  {
    id: "INT-0033", argomento: "cittadinanza", livello: 2,
    testo: "Secondo la legge 91/1992, come si acquista per nascita la cittadinanza italiana?",
    opzioni: ["Solo se entrambi i genitori sono nati in Italia", "Si è cittadini se si nasce in Italia, qualunque sia la cittadinanza dei genitori", "Solo dopo il compimento dei 18 anni", "Si è cittadini per nascita se il padre o la madre sono cittadini italiani"],
    esatta: 3,
    spiegazione: "La legge si basa principalmente sullo «ius sanguinis»: è cittadino per nascita il figlio di padre o di madre cittadini."
  },
  {
    id: "INT-0034", argomento: "cittadinanza", livello: 3,
    testo: "Dopo quanti anni di residenza legale in Italia uno straniero extracomunitario può, di regola, chiedere la cittadinanza per residenza?",
    opzioni: ["Due", "Venti", "Dieci", "Cinque"],
    esatta: 2,
    spiegazione: "La legge 91/1992 prevede, per i cittadini extracomunitari, dieci anni di residenza legale; per i cittadini dell'Unione europea ne bastano quattro."
  },
  {
    id: "INT-0035", argomento: "servizi demografici", livello: 2,
    testo: "Che cos'è l'ANPR?",
    opzioni: ["L'Archivio nazionale dei passaporti", "L'Agenzia nazionale per la protezione dei rifugiati", "L'Anagrafe nazionale della popolazione residente", "L'Albo nazionale dei prefetti"],
    esatta: 2,
    spiegazione: "L'ANPR è la banca dati unica, gestita dal Ministero dell'Interno, che ha sostituito le anagrafi dei singoli Comuni."
  },
  {
    id: "INT-0036", argomento: "servizi demografici", livello: 2,
    testo: "Chi rilascia la carta d'identità elettronica (CIE) al cittadino?",
    opzioni: ["Il Comune", "La Prefettura", "La Questura", "L'Agenzia delle Entrate"],
    esatta: 0,
    spiegazione: "La CIE si richiede al Comune; è prodotta dall'Istituto Poligrafico e Zecca dello Stato per conto del Ministero dell'Interno."
  },
  {
    id: "INT-0037", argomento: "servizi demografici", livello: 2,
    testo: "In quali materie il sindaco agisce come ufficiale del Governo?",
    opzioni: ["Nomina della giunta", "Lavori pubblici e urbanistica", "Anagrafe, stato civile, servizi elettorali e statistica", "Bilancio comunale e tributi locali"],
    esatta: 2,
    spiegazione: "Per i servizi di competenza statale (anagrafe, stato civile, elettorale, leva e statistica) il sindaco agisce come ufficiale del Governo."
  },
  {
    id: "INT-0038", argomento: "servizi demografici", livello: 2,
    testo: "Che cos'è l'AIRE?",
    opzioni: ["Un registro delle associazioni religiose", "L'archivio delle impronte digitali", "L'anagrafe degli italiani residenti all'estero", "Un'agenzia per l'immigrazione regolare"],
    esatta: 2,
    spiegazione: "L'AIRE contiene i dati dei cittadini italiani che vivono stabilmente all'estero ed è tenuta dai Comuni."
  },
  {
    id: "INT-0039", argomento: "servizi elettorali", livello: 2,
    testo: "Quale documento permette all'elettore di votare insieme a un documento di identità?",
    opzioni: ["La tessera elettorale", "Il certificato di residenza", "Il codice fiscale", "La patente di guida"],
    esatta: 0,
    spiegazione: "La tessera elettorale, rilasciata dal Comune, va presentata al seggio con un documento di riconoscimento."
  },
  {
    id: "INT-0040", argomento: "servizi elettorali", livello: 2,
    testo: "Su quale portale del Ministero dell'Interno si possono consultare i risultati ufficiali delle elezioni?",
    opzioni: ["Fascicolo sanitario", "Normattiva", "inPA", "Eligendo"],
    esatta: 3,
    spiegazione: "Eligendo è il portale del Ministero dell'Interno con dati e risultati elettorali. Normattiva raccoglie le leggi, inPA i concorsi."
  },
  {
    id: "INT-0041", argomento: "enti locali", livello: 2,
    testo: "Quale decreto legislativo è il Testo unico delle leggi sull'ordinamento degli enti locali (TUEL)?",
    opzioni: ["Il decreto legislativo n. 300 del 1999", "Il decreto legislativo n. 165 del 2001", "Il decreto legislativo n. 267 del 2000", "La legge n. 241 del 1990"],
    esatta: 2,
    spiegazione: "Il TUEL (d.lgs. 267/2000) disciplina Comuni, Province e Città metropolitane."
  },
  {
    id: "INT-0042", argomento: "enti locali", livello: 3,
    testo: "Come avviene lo scioglimento di un consiglio comunale per infiltrazioni mafiose?",
    opzioni: ["Con ordinanza del sindaco", "Con delibera del consiglio regionale, su proposta del prefetto e dopo il parere obbligatorio della commissione antimafia della Regione interessata", "Con decreto del Presidente della Repubblica, su proposta del Ministro dell'Interno e previa deliberazione del Consiglio dei ministri", "Con sentenza del TAR"],
    esatta: 2,
    spiegazione: "Lo prevede l'articolo 143 del TUEL; il Comune viene poi amministrato da una commissione straordinaria."
  },
  {
    id: "INT-0043", argomento: "enti locali", livello: 2,
    testo: "Chi amministra temporaneamente un Comune quando il consiglio comunale viene sciolto, per esempio per le dimissioni della maggioranza dei consiglieri?",
    opzioni: ["Il consigliere più anziano", "Il segretario comunale", "Un commissario nominato dal prefetto, fino al decreto di scioglimento", "Il vicesindaco con pieni poteri, fino alle nuove elezioni comunali"],
    esatta: 2,
    spiegazione: "In attesa del decreto di scioglimento il prefetto sospende il consiglio e nomina un commissario per la provvisoria amministrazione dell'ente."
  },
  {
    id: "INT-0044", argomento: "enti locali", livello: 2,
    testo: "Da chi dipende la Polizia locale?",
    opzioni: ["Dal Comune (o dall'ente locale), sotto la direzione del sindaco", "Dal questore", "Dal Ministero della Difesa", "Dal Ministero dell'Interno, tramite il questore della provincia"],
    esatta: 0,
    spiegazione: "La Polizia locale è un servizio dell'ente locale; il sindaco (o il presidente dell'ente) ne impartisce le direttive."
  },
  {
    id: "INT-0045", argomento: "libertà civili", livello: 3,
    testo: "Quale ente, amministrato dal Ministero dell'Interno, è proprietario di molte chiese di interesse storico e artistico?",
    opzioni: ["La Conferenza episcopale italiana", "Il Fondo edifici di culto (FEC)", "Il Ministero della Cultura", "L'Agenzia del Demanio"],
    esatta: 1,
    spiegazione: "Il Fondo edifici di culto possiede centinaia di chiese ed è amministrato dal Dipartimento per le libertà civili e l'immigrazione."
  },
  {
    id: "INT-0046", argomento: "libertà civili", livello: 2,
    testo: "Secondo l'articolo 8 della Costituzione, i rapporti tra lo Stato e le confessioni religiose diverse dalla cattolica sono regolati:",
    opzioni: ["per legge sulla base di intese con le relative rappresentanze", "da regolamenti approvati dai Comuni in cui le confessioni hanno i loro luoghi di culto", "dai Patti Lateranensi", "da decreti del prefetto"],
    esatta: 0,
    spiegazione: "L'articolo 8 prevede leggi basate su intese; i rapporti con la Chiesa cattolica sono regolati dai Patti Lateranensi (articolo 7)."
  },
  {
    id: "INT-0047", argomento: "vigili del fuoco", livello: 1,
    testo: "Qual è il numero di emergenza dei Vigili del fuoco?",
    opzioni: ["117", "118", "113", "115"],
    esatta: 3,
    spiegazione: "Il 115 è il numero dei Vigili del fuoco (oggi raggiungibile anche dal 112). Il 113 è della Polizia di Stato, il 118 dell'emergenza sanitaria, il 117 della Guardia di Finanza."
  },
  {
    id: "INT-0048", argomento: "vigili del fuoco", livello: 2,
    testo: "Tra i compiti del Corpo nazionale dei vigili del fuoco rientra:",
    opzioni: ["il controllo dei permessi di soggiorno", "la prevenzione incendi", "il rilascio del passaporto", "la riscossione delle multe stradali"],
    esatta: 1,
    spiegazione: "I vigili del fuoco si occupano di soccorso tecnico urgente, prevenzione incendi e difesa civile."
  },
  {
    id: "INT-0049", argomento: "pubblica sicurezza", livello: 3,
    testo: "Nei Comuni dove non c'è un commissariato della Polizia di Stato, chi esercita le funzioni di autorità locale di pubblica sicurezza?",
    opzioni: ["Il comandante della stazione dei Carabinieri", "Il segretario comunale", "Il sindaco, come ufficiale del Governo", "Il presidente della Provincia"],
    esatta: 2,
    spiegazione: "La legge 121/1981 attribuisce in questi Comuni le funzioni di autorità locale di pubblica sicurezza al sindaco, quale ufficiale del Governo."
  },
  {
    id: "INT-0050", argomento: "pubblica sicurezza", livello: 3,
    testo: "Quale autorità può disporre il «foglio di via obbligatorio», cioè l'ordine di lasciare un Comune per persone ritenute pericolose?",
    opzioni: ["Il sindaco", "Il giudice di pace", "Il presidente della Regione", "Il questore"],
    esatta: 3,
    spiegazione: "Il foglio di via è una misura di prevenzione disposta dal questore, prevista dal Codice antimafia."
  },

  // ===== Blocco 2 (INT-0051 – INT-0150) =====
  {
    id: "INT-0051", argomento: "organizzazione", livello: 2,
    testo: "Quale Dipartimento del Ministero dell'Interno gestisce il personale dell'amministrazione civile e le risorse strumentali e finanziarie?",
    opzioni: ["Il Dipartimento per le politiche del personale dell'amministrazione civile e per le risorse strumentali e finanziarie", "Il Dipartimento dei vigili del fuoco", "Il Dipartimento della pubblica sicurezza, che gestisce tutto il personale civile e di polizia e le risorse finanziarie del Ministero", "Il Dipartimento per le libertà civili e l'immigrazione"],
    esatta: 0,
    spiegazione: "È il quinto Dipartimento, che si occupa di personale, bilancio, beni e servizi dell'amministrazione civile dell'Interno."
  },
  {
    id: "INT-0052", argomento: "organizzazione", livello: 2,
    testo: "Chi è a capo di ciascun Dipartimento del Ministero dell'Interno (escluso quello della pubblica sicurezza)?",
    opzioni: ["Un sottosegretario", "Un prefetto con l'incarico di Capo Dipartimento", "Un generale dei Carabinieri", "Un magistrato della Corte dei conti"],
    esatta: 1,
    spiegazione: "I Dipartimenti sono retti da un prefetto Capo Dipartimento; quello della pubblica sicurezza è diretto dal Capo della Polizia."
  },
  {
    id: "INT-0053", argomento: "organizzazione", livello: 2,
    testo: "Come si chiamano gli uffici che collaborano direttamente con il Ministro, come il Gabinetto e l'Ufficio legislativo?",
    opzioni: ["Direzioni regionali", "Uffici relazioni con il pubblico", "Uffici di diretta collaborazione", "Uffici territoriali del Governo"],
    esatta: 2,
    spiegazione: "Gli uffici di diretta collaborazione supportano il Ministro nell'indirizzo politico e nei rapporti con il Parlamento."
  },
  {
    id: "INT-0054", argomento: "organizzazione", livello: 3,
    testo: "Quale scuola cura la formazione dei funzionari della carriera prefettizia?",
    opzioni: ["La Scuola ispettori di L'Aquila", "La Scuola superiore dell'amministrazione dell'interno (SSAI)", "L'Accademia militare di Modena", "La Scuola superiore di polizia"],
    esatta: 1,
    spiegazione: "La SSAI si occupa della formazione iniziale e continua del personale dell'amministrazione civile dell'Interno, compresi i prefettizi."
  },
  {
    id: "INT-0055", argomento: "organizzazione", livello: 2,
    testo: "L'Agenzia per la cybersicurezza nazionale (ACN) dipende:",
    opzioni: ["dal Ministero della Difesa", "dal Ministero dell'Interno", "dalla Polizia di Stato", "dalla Presidenza del Consiglio dei ministri"],
    esatta: 3,
    spiegazione: "L'ACN, istituita nel 2021, opera presso la Presidenza del Consiglio; la Polizia postale resta invece nel Ministero dell'Interno."
  },
  {
    id: "INT-0056", argomento: "organizzazione", livello: 3,
    testo: "L'AISI, l'agenzia di intelligence per la sicurezza interna, dipende:",
    opzioni: ["dal Capo della Polizia", "dal Presidente del Consiglio dei ministri", "dal Presidente della Repubblica", "dal Ministro dell'Interno"],
    esatta: 1,
    spiegazione: "Con la legge 124/2007 i servizi di informazione (AISE e AISI) rispondono al Presidente del Consiglio, che si avvale del DIS."
  },
  {
    id: "INT-0057", argomento: "prefettura", livello: 2,
    testo: "Quale organo, presieduto dal prefetto, coordina gli uffici periferici dello Stato nella provincia?",
    opzioni: ["Il Comitato di quartiere", "La Giunta regionale", "Il Consiglio provinciale", "La Conferenza provinciale permanente"],
    esatta: 3,
    spiegazione: "La Conferenza provinciale permanente assiste il prefetto nel coordinamento dell'azione degli uffici statali sul territorio."
  },
  {
    id: "INT-0058", argomento: "prefettura", livello: 3,
    testo: "In caso di sciopero nei servizi pubblici essenziali che metta in pericolo diritti fondamentali, il prefetto può:",
    opzioni: ["sospendere le elezioni", "sciogliere il sindacato", "emanare un'ordinanza di precettazione", "licenziare i lavoratori"],
    esatta: 2,
    spiegazione: "La legge 146/1990 consente al prefetto (o al Presidente del Consiglio, per i conflitti nazionali) di ordinare prestazioni indispensabili."
  },
  {
    id: "INT-0059", argomento: "prefettura", livello: 3,
    testo: "Presso quale ufficio è tenuto il registro delle persone giuridiche private (per esempio associazioni e fondazioni riconosciute a livello statale)?",
    opzioni: ["Il tribunale penale", "La Prefettura", "La Camera di commercio", "La Questura"],
    esatta: 1,
    spiegazione: "Il D.P.R. 361/2000 attribuisce alle Prefetture la tenuta del registro e il riconoscimento delle persone giuridiche private."
  },
  {
    id: "INT-0060", argomento: "prefettura", livello: 3,
    testo: "Chi applica le sanzioni amministrative a chi viene trovato in possesso di sostanze stupefacenti per uso personale?",
    opzioni: ["Il prefetto", "Il giudice penale", "Il medico di famiglia", "Il sindaco"],
    esatta: 0,
    spiegazione: "L'articolo 75 del D.P.R. 309/1990 prevede sanzioni amministrative, come la sospensione della patente, disposte dal prefetto."
  },
  {
    id: "INT-0061", argomento: "prefettura", livello: 2,
    testo: "Chi presiede il Consiglio territoriale per l'immigrazione, che si occupa di integrazione nella provincia?",
    opzioni: ["Il sindaco del capoluogo", "Il prefetto", "Il presidente della Regione", "Il questore"],
    esatta: 1,
    spiegazione: "Il Consiglio territoriale per l'immigrazione è istituito in ogni Prefettura ed è presieduto dal prefetto."
  },
  {
    id: "INT-0062", argomento: "prefettura", livello: 2,
    testo: "I «patti per la sicurezza» sono accordi tra:",
    opzioni: ["il questore e i cittadini", "le forze di polizia e le imprese private", "le Regioni e l'Unione europea", "il prefetto e il sindaco, per interventi condivisi di sicurezza urbana"],
    esatta: 3,
    spiegazione: "Il decreto-legge 14/2017 prevede patti tra prefetto e sindaco per la sicurezza urbana."
  },
  {
    id: "INT-0063", argomento: "prefettura", livello: 2,
    testo: "Il prefetto può rilasciare la licenza per svolgere attività di investigazione privata?",
    opzioni: ["No, la licenza per gli istituti di investigazione privata la rilascia il sindaco del Comune", "Sì, la licenza per gli istituti di investigazione privata è rilasciata dal prefetto", "No, non serve alcuna licenza", "No, la rilascia il giudice"],
    esatta: 1,
    spiegazione: "L'articolo 134 del TULPS prevede la licenza prefettizia per istituti di vigilanza e di investigazione privata."
  },
  {
    id: "INT-0064", argomento: "prefettura", livello: 3,
    testo: "Le guardie particolari giurate, che svolgono vigilanza privata, sono nominate con:",
    opzioni: ["decreto di approvazione del prefetto", "decreto del Presidente della Repubblica", "decreto del sindaco", "contratto senza controlli pubblici"],
    esatta: 0,
    spiegazione: "Il TULPS richiede che la nomina delle guardie particolari giurate sia approvata dal prefetto."
  },
  {
    id: "INT-0065", argomento: "prefettura", livello: 2,
    testo: "Chi emana l'ordinanza-ingiunzione per molte sanzioni amministrative statali, secondo la legge 689/1981?",
    opzioni: ["Il Presidente della Repubblica, su proposta del Ministro competente", "L'interessato stesso", "L'autorità competente, che per molte violazioni è il prefetto", "Il giudice penale"],
    esatta: 2,
    spiegazione: "La legge 689/1981 sulle sanzioni amministrative attribuisce l'ordinanza-ingiunzione all'ufficio competente, spesso la Prefettura."
  },
  {
    id: "INT-0066", argomento: "polizia di Stato", livello: 1,
    testo: "Qual è il numero di emergenza della Polizia di Stato?",
    opzioni: ["115", "118", "113", "112"],
    esatta: 2,
    spiegazione: "Il 113 è il numero della Polizia di Stato; oggi in molte regioni le chiamate passano dal Numero unico di emergenza 112."
  },
  {
    id: "INT-0067", argomento: "polizia di Stato", livello: 2,
    testo: "Quale specialità della Polizia di Stato si occupa della sicurezza sulle strade e sulle autostrade?",
    opzioni: ["La Polizia stradale", "La Polizia di frontiera", "La Polizia ferroviaria", "La Polizia scientifica"],
    esatta: 0,
    spiegazione: "La Polizia stradale cura la prevenzione e il controllo della circolazione stradale."
  },
  {
    id: "INT-0068", argomento: "polizia di Stato", livello: 2,
    testo: "Quale specialità della Polizia di Stato si occupa della sicurezza nelle stazioni e sui treni?",
    opzioni: ["La Polizia di frontiera", "La Polizia stradale", "La Polizia ferroviaria", "La Polizia postale"],
    esatta: 2,
    spiegazione: "La Polfer garantisce la sicurezza dei viaggiatori nelle stazioni e a bordo dei treni."
  },
  {
    id: "INT-0069", argomento: "polizia di Stato", livello: 2,
    testo: "Quale specialità della Polizia di Stato contrasta i reati informatici e online?",
    opzioni: ["La Polizia postale e per la sicurezza cibernetica", "La Polizia ferroviaria, con il suo nucleo per i reati telematici", "La Polizia stradale", "I reparti mobili"],
    esatta: 0,
    spiegazione: "La Polizia postale si occupa di crimini informatici, truffe online, tutela dei minori in rete e sicurezza delle infrastrutture critiche."
  },
  {
    id: "INT-0070", argomento: "polizia di Stato", livello: 2,
    testo: "Quale specialità controlla gli ingressi alle frontiere, per esempio negli aeroporti internazionali?",
    opzioni: ["La Polizia ferroviaria", "La Polizia postale", "La Polizia stradale", "La Polizia di frontiera"],
    esatta: 3,
    spiegazione: "La Polizia di frontiera controlla i flussi di persone ai valichi di confine, nei porti e negli aeroporti."
  },
  {
    id: "INT-0071", argomento: "polizia di Stato", livello: 3,
    testo: "Che cos'è la DIA?",
    opzioni: ["La Direzione investigativa antimafia, organismo interforze contro la criminalità organizzata", "Un reparto della Polizia stradale", "L'ufficio del Ministero che rilascia i passaporti", "Un servizio di intelligence estera"],
    esatta: 0,
    spiegazione: "La DIA, istituita nel 1991 nel Dipartimento della pubblica sicurezza, riunisce personale di Polizia, Carabinieri e Guardia di Finanza."
  },
  {
    id: "INT-0072", argomento: "polizia di Stato", livello: 3,
    testo: "Quale servizio interforze del Dipartimento della pubblica sicurezza coordina il contrasto al traffico di droga?",
    opzioni: ["La Direzione centrale per i servizi antidroga (DCSA)", "La Direzione centrale dei servizi elettorali", "L'Ufficio centrale archivi", "La Polizia ferroviaria"],
    esatta: 0,
    spiegazione: "La DCSA coordina le indagini sul narcotraffico a livello nazionale e internazionale."
  },
  {
    id: "INT-0073", argomento: "polizia di Stato", livello: 3,
    testo: "Come si chiama la banca dati interforze in cui confluiscono le informazioni raccolte dalle forze di polizia?",
    opzioni: ["Sistema di indagine (SDI) del Centro elaborazione dati", "Registro delle imprese", "Anagrafe nazionale della popolazione residente", "Casellario dei titolari di partita IVA"],
    esatta: 0,
    spiegazione: "Il CED del Dipartimento della pubblica sicurezza gestisce lo SDI, previsto dalla legge 121/1981."
  },
  {
    id: "INT-0074", argomento: "polizia di Stato", livello: 3,
    testo: "Quale servizio del Dipartimento della pubblica sicurezza cura i rapporti con Interpol ed Europol?",
    opzioni: ["Il Gabinetto del Ministro", "Il Servizio per la cooperazione internazionale di polizia", "La Direzione centrale dei servizi civili per l'immigrazione", "La Polizia ferroviaria"],
    esatta: 1,
    spiegazione: "Lo SCIP è un servizio interforze che gestisce lo scambio di informazioni con le polizie estere."
  },
  {
    id: "INT-0075", argomento: "polizia di Stato", livello: 2,
    testo: "Qual è il ruolo iniziale della Polizia di Stato, a cui si accede con il concorso per allievi agenti?",
    opzioni: ["Il ruolo dei commissari", "Il ruolo degli ispettori", "Il ruolo degli agenti e assistenti", "Il ruolo dei dirigenti"],
    esatta: 2,
    spiegazione: "I ruoli sono: agenti e assistenti, sovrintendenti, ispettori, commissari e dirigenti (più i ruoli tecnici)."
  },
  {
    id: "INT-0076", argomento: "polizia di Stato", livello: 2,
    testo: "Quali sono le forze di polizia a competenza generale?",
    opzioni: ["Polizia penitenziaria, Polizia locale e Guardia costiera", "Polizia di Stato, Arma dei Carabinieri e Guardia di Finanza", "Carabinieri, Esercito e Marina", "Polizia di Stato, Polizia locale e Vigili del fuoco"],
    esatta: 1,
    spiegazione: "Polizia di Stato e Carabinieri hanno competenza generale; la Guardia di Finanza ha competenza generale in materia economico-finanziaria. La Polizia penitenziaria è forza di polizia con compiti specifici."
  },
  {
    id: "INT-0077", argomento: "polizia di Stato", livello: 2,
    testo: "Chi assicura il coordinamento delle forze di polizia a livello nazionale?",
    opzioni: ["Il Comandante generale della Guardia di Finanza", "Il Ministro della Difesa", "Il Ministro dell'Interno, tramite il Dipartimento della pubblica sicurezza", "Il Presidente del Senato"],
    esatta: 2,
    spiegazione: "La legge 121/1981 affida al Ministro dell'Interno l'alta direzione e il coordinamento dei compiti delle forze di polizia."
  },
  {
    id: "INT-0078", argomento: "pubblica sicurezza", livello: 2,
    testo: "Chi detiene armi o munizioni deve farne denuncia all'autorità di pubblica sicurezza:",
    opzioni: ["entro un anno", "mai, se sono per difesa personale", "solo se le usa", "entro 72 ore dall'acquisizione della disponibilità"],
    esatta: 3,
    spiegazione: "L'articolo 38 del TULPS prevede la denuncia all'ufficio di polizia o ai Carabinieri entro 72 ore."
  },
  {
    id: "INT-0079", argomento: "pubblica sicurezza", livello: 2,
    testo: "Che cos'è l'«avviso orale» del questore?",
    opzioni: ["Una multa per divieto di sosta", "Una misura di prevenzione con cui il questore invita una persona pericolosa a tenere una condotta conforme alla legge", "Un permesso per manifestare", "La comunicazione verbale con cui il questore autorizza una manifestazione pubblica non preavvisata, purché si svolga in modo pacifico"],
    esatta: 1,
    spiegazione: "L'avviso orale è previsto dal Codice antimafia; se la persona non cambia condotta possono seguire misure più gravi."
  },
  {
    id: "INT-0080", argomento: "pubblica sicurezza", livello: 3,
    testo: "Chi applica la «sorveglianza speciale di pubblica sicurezza»?",
    opzioni: ["Il questore senza alcun giudice", "Il prefetto, con un proprio decreto, senza bisogno della decisione di un giudice", "Il tribunale, su proposta di questore, procuratore o direttore della DIA", "Il sindaco"],
    esatta: 2,
    spiegazione: "La sorveglianza speciale è una misura di prevenzione personale disposta dall'autorità giudiziaria."
  },
  {
    id: "INT-0081", argomento: "pubblica sicurezza", livello: 2,
    testo: "Il cosiddetto «DASPO urbano» (ordine di allontanamento da alcune aree della città) è previsto dal:",
    opzioni: ["decreto-legge 14/2017 sulla sicurezza delle città", "codice civile", "codice della strada", "testo unico degli enti locali (TUEL) del 2000"],
    esatta: 0,
    spiegazione: "Il decreto-legge 14/2017 prevede l'ordine di allontanamento per 48 ore e, nei casi più gravi, il divieto di accesso disposto dal questore."
  },
  {
    id: "INT-0082", argomento: "pubblica sicurezza", livello: 2,
    testo: "Il sindaco, come ufficiale del Governo, può adottare:",
    opzioni: ["sentenze penali", "decreti-legge", "regolamenti di polizia urbana validi in tutta la provincia, approvati senza passare dal consiglio comunale e senza limiti di durata", "ordinanze contingibili e urgenti per prevenire gravi pericoli per l'incolumità pubblica e la sicurezza urbana"],
    esatta: 3,
    spiegazione: "Lo prevede l'articolo 54 del TUEL; il sindaco ne informa preventivamente il prefetto."
  },
  {
    id: "INT-0083", argomento: "pubblica sicurezza", livello: 2,
    testo: "Per le riunioni in luoghi aperti al pubblico (non pubblici), secondo l'articolo 17 della Costituzione:",
    opzioni: ["serve l'autorizzazione del prefetto", "sono vietate", "non è richiesto alcun preavviso", "serve il permesso del sindaco"],
    esatta: 2,
    spiegazione: "Il preavviso è richiesto solo per le riunioni in luogo pubblico; per quelle in luogo aperto al pubblico non serve."
  },
  {
    id: "INT-0084", argomento: "pubblica sicurezza", livello: 3,
    testo: "Il questore può vietare una riunione in luogo pubblico:",
    opzioni: ["solo per comprovati motivi di sicurezza o di incolumità pubblica", "se non è stata autorizzata dal sindaco", "per qualsiasi motivo politico", "se i partecipanti sono più di dieci"],
    esatta: 0,
    spiegazione: "L'articolo 17 della Costituzione consente il divieto solo per comprovati motivi di sicurezza o di incolumità pubblica."
  },
  {
    id: "INT-0085", argomento: "pubblica sicurezza", livello: 2,
    testo: "Chi è l'autorità locale di pubblica sicurezza nei capoluoghi di provincia?",
    opzioni: ["Il comandante della Polizia locale", "Il sindaco", "Il questore", "Il presidente della Provincia"],
    esatta: 2,
    spiegazione: "Nei Comuni capoluogo l'autorità locale di pubblica sicurezza è il questore; nei Comuni con un commissariato, il funzionario che lo dirige."
  },
  {
    id: "INT-0086", argomento: "immigrazione", livello: 2,
    testo: "Chi rilascia il visto d'ingresso in Italia a un cittadino straniero?",
    opzioni: ["L'Agenzia delle Entrate", "Il Comune di destinazione", "Le rappresentanze diplomatiche o consolari italiane nel Paese di origine o residenza", "La Questura della città in cui lo straniero intende stabilirsi, dopo il suo ingresso in Italia"],
    esatta: 2,
    spiegazione: "Il visto si chiede all'ambasciata o al consolato; arrivato in Italia, lo straniero chiede il permesso di soggiorno."
  },
  {
    id: "INT-0087", argomento: "immigrazione", livello: 2,
    testo: "Dopo quanti anni di soggiorno regolare uno straniero può chiedere il permesso di soggiorno UE per soggiornanti di lungo periodo?",
    opzioni: ["Un anno", "Venti anni", "Dieci anni", "Cinque anni"],
    esatta: 3,
    spiegazione: "Servono, tra l'altro, cinque anni di soggiorno regolare, un reddito minimo e la conoscenza della lingua italiana."
  },
  {
    id: "INT-0088", argomento: "immigrazione", livello: 2,
    testo: "Con quale atto il Governo stabilisce ogni anno le quote di ingresso dei lavoratori stranieri?",
    opzioni: ["Un regolamento comunale", "Un'ordinanza del prefetto", "La legge di bilancio", "Il decreto flussi"],
    esatta: 3,
    spiegazione: "Il decreto flussi (D.P.C.M.) fissa le quote massime di ingresso per lavoro subordinato, stagionale e autonomo."
  },
  {
    id: "INT-0089", argomento: "immigrazione", livello: 2,
    testo: "Chi dispone l'espulsione amministrativa di uno straniero irregolare?",
    opzioni: ["Il Presidente della Repubblica", "L'ambasciata del Paese di origine", "Il prefetto", "Il sindaco"],
    esatta: 2,
    spiegazione: "L'articolo 13 del Testo unico immigrazione attribuisce al prefetto il decreto di espulsione; l'esecuzione con accompagnamento alla frontiera è disposta dal questore."
  },
  {
    id: "INT-0090", argomento: "immigrazione", livello: 3,
    testo: "Quale giudice convalida l'accompagnamento alla frontiera e il trattenimento nei CPR dello straniero espulso?",
    opzioni: ["Il giudice di pace (o, per i richiedenti asilo, la sezione specializzata o la Corte d'appello secondo i casi)", "Il Tribunale amministrativo regionale (o, per i richiedenti asilo, direttamente il Consiglio di Stato in unico grado di giudizio)", "La Corte dei conti", "La Corte costituzionale"],
    esatta: 0,
    spiegazione: "Le misure che limitano la libertà personale devono essere convalidate da un giudice, come richiede l'articolo 13 della Costituzione."
  },
  {
    id: "INT-0091", argomento: "immigrazione", livello: 2,
    testo: "Che cosa sono i CPR?",
    opzioni: ["Centri per la richiesta del passaporto", "Centri di prima accoglienza per i minori stranieri non accompagnati appena arrivati", "Comitati provinciali per i rifugiati", "Centri di permanenza per il rimpatrio degli stranieri destinati all'espulsione"],
    esatta: 3,
    spiegazione: "Nei CPR possono essere trattenuti gli stranieri in attesa di rimpatrio, con convalida del giudice."
  },
  {
    id: "INT-0092", argomento: "immigrazione", livello: 2,
    testo: "Secondo la Convenzione di Ginevra del 1951, chi è un «rifugiato»?",
    opzioni: ["Chiunque arrivi in Italia per cercare lavoro o migliori condizioni economiche e chieda di restare, anche se nel suo Paese non corre alcun pericolo personale", "Solo chi fugge da un terremoto", "Chi ha perso il passaporto", "Chi ha un fondato timore di persecuzione per razza, religione, nazionalità, gruppo sociale od opinioni politiche e non può tornare nel suo Paese"],
    esatta: 3,
    spiegazione: "Lo status di rifugiato è riconosciuto a chi rischia persecuzioni individuali; la protezione sussidiaria copre chi rischia un danno grave."
  },
  {
    id: "INT-0093", argomento: "immigrazione", livello: 3,
    testo: "Quale regolamento europeo stabilisce quale Stato è competente a esaminare una domanda di asilo?",
    opzioni: ["Il regolamento GDPR", "Il Trattato di Maastricht", "La Convenzione europea dei diritti dell'uomo, applicata dalla Corte di Strasburgo, che assegna la domanda allo Stato di primo ingresso", "Il regolamento di Dublino (oggi sostituito dal regolamento sulla gestione dell'asilo e della migrazione)"],
    esatta: 3,
    spiegazione: "Il sistema di Dublino fissa i criteri per individuare lo Stato competente, spesso quello di primo ingresso. Il nuovo Patto UE su migrazione e asilo lo ha riformato con un regolamento applicato dal 2026."
  },
  {
    id: "INT-0094", argomento: "immigrazione", livello: 2,
    testo: "Che cos'è il SAI?",
    opzioni: ["Il Servizio di assistenza informatica del Ministero", "Il Sistema di accoglienza e integrazione, gestito dagli enti locali", "La Scuola per agenti di immigrazione", "Il Sistema antincendio integrato"],
    esatta: 1,
    spiegazione: "Il SAI (ex SPRAR) è la rete di accoglienza dei Comuni per titolari di protezione e altre categorie."
  },
  {
    id: "INT-0095", argomento: "immigrazione", livello: 2,
    testo: "Che cosa significa «minore straniero non accompagnato»?",
    opzioni: ["Un minorenne che viaggia da solo in aereo per una vacanza, con il servizio di assistenza della compagnia", "Un figlio di diplomatici", "Un minorenne con doppia cittadinanza", "Un minorenne straniero che si trova in Italia senza genitori o altri adulti legalmente responsabili"],
    esatta: 3,
    spiegazione: "I minori stranieri non accompagnati godono di tutele specifiche (legge 47/2017) e non possono essere respinti alla frontiera."
  },
  {
    id: "INT-0096", argomento: "immigrazione", livello: 3,
    testo: "Per ottenere il permesso UE per soggiornanti di lungo periodo, lo straniero deve dimostrare la conoscenza della lingua italiana almeno al livello:",
    opzioni: ["Nessuno: non è richiesta", "B2", "A2", "C2"],
    esatta: 2,
    spiegazione: "È richiesto un test di lingua italiana di livello A2 del Quadro comune europeo."
  },
  {
    id: "INT-0097", argomento: "cittadinanza", livello: 2,
    testo: "Dopo il matrimonio con un cittadino italiano, quanti anni di residenza legale in Italia servono, di regola, per chiedere la cittadinanza?",
    opzioni: ["Dieci anni", "Due anni", "Cinque anni", "Sei mesi"],
    esatta: 1,
    spiegazione: "Servono due anni di residenza legale in Italia (tre se si risiede all'estero), dimezzati in presenza di figli."
  },
  {
    id: "INT-0098", argomento: "cittadinanza", livello: 3,
    testo: "La cittadinanza per residenza (articolo 9 della legge 91/1992) è concessa con:",
    opzioni: ["delibera del consiglio comunale", "decreto del questore della provincia di residenza, dopo il parere favorevole del sindaco", "sentenza del tribunale", "decreto del Presidente della Repubblica, su proposta del Ministro dell'Interno"],
    esatta: 3,
    spiegazione: "La concessione è discrezionale; per il matrimonio provvede invece con decreto il Ministro dell'Interno."
  },
  {
    id: "INT-0099", argomento: "cittadinanza", livello: 2,
    testo: "Dopo il decreto di concessione, la cittadinanza italiana si acquista:",
    opzioni: ["con l'iscrizione all'AIRE", "con il pagamento del contributo previsto e l'iscrizione all'anagrafe del Comune", "automaticamente dopo dieci anni", "con il giuramento di fedeltà alla Repubblica, entro sei mesi dalla notifica"],
    esatta: 3,
    spiegazione: "Il giuramento si presta davanti all'ufficiale di stato civile del Comune di residenza."
  },
  {
    id: "INT-0100", argomento: "cittadinanza", livello: 3,
    testo: "Lo straniero nato in Italia e residente legalmente senza interruzioni fino alla maggiore età può diventare cittadino:",
    opzioni: ["solo dopo altri dieci anni di residenza legale, presentando domanda al Ministero dell'Interno", "automaticamente alla nascita", "solo sposando un cittadino italiano", "dichiarando di voler acquistare la cittadinanza entro un anno dal compimento dei 18 anni"],
    esatta: 3,
    spiegazione: "Lo prevede l'articolo 4, comma 2, della legge 91/1992."
  },
  {
    id: "INT-0101", argomento: "cittadinanza", livello: 3,
    testo: "Per la concessione della cittadinanza per residenza o matrimonio è richiesta la conoscenza della lingua italiana almeno al livello:",
    opzioni: ["Non è richiesta", "A1", "B1", "C2"],
    esatta: 2,
    spiegazione: "Dal 2018 è richiesta una certificazione di lingua italiana non inferiore al livello B1."
  },
  {
    id: "INT-0102", argomento: "servizi elettorali", livello: 2,
    testo: "Chi tiene e aggiorna le liste elettorali?",
    opzioni: ["I partiti politici", "Il Comune, tramite l'ufficio elettorale", "La Prefettura", "La Corte di cassazione"],
    esatta: 1,
    spiegazione: "Le liste elettorali sono compilate e aggiornate dal Comune, sotto la vigilanza della Commissione elettorale circondariale."
  },
  {
    id: "INT-0103", argomento: "servizi elettorali", livello: 3,
    testo: "Chi nomina il presidente di seggio nelle elezioni politiche?",
    opzioni: ["Il sindaco", "Il presidente della Corte d'appello", "Il prefetto", "Il segretario del partito più votato"],
    esatta: 1,
    spiegazione: "I presidenti di seggio sono scelti dal presidente della Corte d'appello da un apposito albo; gli scrutatori dalla commissione elettorale comunale."
  },
  {
    id: "INT-0104", argomento: "servizi elettorali", livello: 2,
    testo: "Nei Comuni con più di 15.000 abitanti, se nessun candidato sindaco ottiene la maggioranza assoluta al primo turno:",
    opzioni: ["si ripetono le elezioni dopo un anno", "vince il più anziano", "decide il consiglio comunale uscente", "si va al ballottaggio tra i due candidati più votati"],
    esatta: 3,
    spiegazione: "Il ballottaggio si tiene due settimane dopo il primo turno tra i due candidati più votati."
  },
  {
    id: "INT-0105", argomento: "servizi elettorali", livello: 2,
    testo: "Come votano, di regola, i cittadini italiani residenti all'estero iscritti all'AIRE nelle elezioni politiche?",
    opzioni: ["Per corrispondenza, eleggendo i parlamentari della circoscrizione Estero", "Solo tornando in Italia e votando nel seggio del loro ultimo Comune di residenza", "Non possono votare", "Per telefono"],
    esatta: 0,
    spiegazione: "I residenti all'estero votano per corrispondenza per i candidati della circoscrizione Estero."
  },
  {
    id: "INT-0106", argomento: "servizi elettorali", livello: 2,
    testo: "Quale ufficio del Ministero dell'Interno organizza i servizi elettorali a livello nazionale?",
    opzioni: ["La Direzione centrale anticrimine", "La Direzione centrale dei servizi elettorali", "Il Dipartimento dei vigili del fuoco", "La Polizia stradale"],
    esatta: 1,
    spiegazione: "La Direzione centrale dei servizi elettorali fa parte del Dipartimento per gli affari interni e territoriali."
  },
  {
    id: "INT-0107", argomento: "finanza locale", livello: 2,
    testo: "Quale fondo, gestito dal Ministero dell'Interno, distribuisce risorse ai Comuni con finalità anche perequative?",
    opzioni: ["Il Fondo edifici di culto", "Il Fondo di solidarietà comunale", "Il Fondo sociale europeo", "Il Fondo monetario internazionale"],
    esatta: 1,
    spiegazione: "Il Fondo di solidarietà comunale è ripartito dal Ministero dell'Interno tra i Comuni."
  },
  {
    id: "INT-0108", argomento: "finanza locale", livello: 3,
    testo: "Quando un Comune non riesce più a garantire le funzioni essenziali o a pagare i debiti, si trova in:",
    opzioni: ["pareggio di bilancio", "avanzo di amministrazione", "esercizio provvisorio", "dissesto finanziario"],
    esatta: 3,
    spiegazione: "Il dissesto è disciplinato dagli articoli 244 e seguenti del TUEL; la gestione dei debiti pregressi passa a un organo straordinario di liquidazione."
  },
  {
    id: "INT-0109", argomento: "finanza locale", livello: 3,
    testo: "Quale commissione presso il Ministero dell'Interno controlla le assunzioni e la stabilità degli enti locali in dissesto o in difficoltà?",
    opzioni: ["La Commissione territoriale per l'asilo", "La Conferenza Stato-Regioni", "La Commissione elettorale circondariale", "La COSFEL (Commissione per la stabilità finanziaria degli enti locali)"],
    esatta: 3,
    spiegazione: "La COSFEL esamina, tra l'altro, le assunzioni negli enti locali deficitari o in dissesto."
  },
  {
    id: "INT-0110", argomento: "servizi demografici", livello: 2,
    testo: "Secondo il codice civile, la residenza di una persona è:",
    opzioni: ["il luogo in cui ha la dimora abituale", "il luogo indicato sul passaporto", "il luogo in cui lavora", "il luogo in cui è nata"],
    esatta: 0,
    spiegazione: "L'articolo 43 del codice civile definisce la residenza come il luogo della dimora abituale; il domicilio è la sede principale di affari e interessi."
  },
  {
    id: "INT-0111", argomento: "servizi demografici", livello: 2,
    testo: "Entro quanti giorni dal trasferimento si deve dichiarare al Comune il cambio di residenza?",
    opzioni: ["1 anno", "20 giorni", "6 mesi", "3 giorni"],
    esatta: 1,
    spiegazione: "Il regolamento anagrafico (D.P.R. 223/1989) prevede la dichiarazione entro 20 giorni; il Comune registra il cambio entro 2 giorni lavorativi e poi verifica."
  },
  {
    id: "INT-0112", argomento: "servizi demografici", livello: 2,
    testo: "Quali eventi sono registrati negli archivi dello stato civile?",
    opzioni: ["I redditi annuali", "Solo i cambi di residenza e di indirizzo all'interno del territorio comunale", "Nascita, cittadinanza, matrimonio, unione civile e morte", "Le multe stradali"],
    esatta: 2,
    spiegazione: "L'ufficiale di stato civile forma gli atti relativi a nascita, cittadinanza, matrimonio, unione civile e morte."
  },
  {
    id: "INT-0113", argomento: "servizi demografici", livello: 2,
    testo: "Entro quanti giorni dalla nascita si può fare la dichiarazione di nascita presso il Comune?",
    opzioni: ["1 anno", "24 ore", "3 mesi", "10 giorni"],
    esatta: 3,
    spiegazione: "La dichiarazione si fa entro 10 giorni al Comune, oppure entro 3 giorni presso la struttura sanitaria dove è avvenuto il parto."
  },
  {
    id: "INT-0114", argomento: "servizi demografici", livello: 2,
    testo: "Chi è l'ufficiale di stato civile nel Comune?",
    opzioni: ["Il sindaco, che può delegare le funzioni a dipendenti o consiglieri", "Il parroco", "Il questore", "Il prefetto, che lo esercita tramite un funzionario della Prefettura distaccato in ogni Comune"],
    esatta: 0,
    spiegazione: "Il sindaco è ufficiale di stato civile in quanto ufficiale del Governo e può delegare le funzioni."
  },
  {
    id: "INT-0115", argomento: "servizi demografici", livello: 3,
    testo: "Dal 2014 i coniugi, in alcuni casi e senza figli minori o non autosufficienti, possono separarsi o divorziare consensualmente:",
    opzioni: ["solo davanti al Papa", "davanti al questore, che ne dà poi comunicazione al Comune", "davanti al prefetto", "davanti all'ufficiale dello stato civile del Comune"],
    esatta: 3,
    spiegazione: "Il decreto-legge 132/2014 ha introdotto questa procedura semplificata, oltre alla negoziazione assistita dagli avvocati."
  },
  {
    id: "INT-0116", argomento: "servizi demografici", livello: 2,
    testo: "Quale legge del 2016 ha introdotto le unioni civili tra persone dello stesso sesso?",
    opzioni: ["La legge n. 121 del 1981", "La legge n. 241 del 1990", "La legge n. 91 del 1992", "La legge n. 76 del 2016"],
    esatta: 3,
    spiegazione: "La legge 76/2016 («legge Cirinnà») disciplina le unioni civili e le convivenze di fatto."
  },
  {
    id: "INT-0117", argomento: "servizi demografici", livello: 2,
    testo: "Quanto dura la carta d'identità elettronica di un maggiorenne?",
    opzioni: ["Tutta la vita", "5 anni", "10 anni", "3 anni"],
    esatta: 2,
    spiegazione: "La validità è di 10 anni per i maggiorenni, 5 anni dai 3 ai 18 anni e 3 anni sotto i 3 anni."
  },
  {
    id: "INT-0118", argomento: "servizi demografici", livello: 2,
    testo: "Chi effettua il censimento della popolazione, oggi «permanente»?",
    opzioni: ["L'ISTAT, con la collaborazione dei Comuni", "Le Prefetture da sole", "L'INPS", "Il Ministero della Difesa"],
    esatta: 0,
    spiegazione: "Il censimento permanente è condotto dall'ISTAT ogni anno su un campione di famiglie, con il supporto degli uffici comunali."
  },
  {
    id: "INT-0119", argomento: "enti locali", livello: 2,
    testo: "In caso di scioglimento del consiglio comunale per infiltrazioni mafiose, il Comune è amministrato:",
    opzioni: ["dal consigliere più votato", "dal parroco", "da una commissione straordinaria di tre componenti", "dal comandante della stazione dei Carabinieri"],
    esatta: 2,
    spiegazione: "Il TUEL prevede una commissione straordinaria, che resta in carica per un periodo da 12 a 18 mesi, prorogabile."
  },
  {
    id: "INT-0120", argomento: "enti locali", livello: 3,
    testo: "Chi nomina l'organo straordinario di liquidazione di un Comune in dissesto?",
    opzioni: ["Il Presidente della Repubblica, su proposta del Ministro dell'Interno", "Il consiglio comunale, con una delibera approvata a maggioranza assoluta dei componenti", "La Corte costituzionale", "Il sindaco"],
    esatta: 0,
    spiegazione: "L'organo straordinario di liquidazione gestisce i debiti pregressi ed è nominato con D.P.R."
  },
  {
    id: "INT-0121", argomento: "enti locali", livello: 2,
    testo: "Chi vigila sulla regolarità degli organi degli enti locali e, nei casi di legge, propone lo scioglimento dei consigli?",
    opzioni: ["La Banca d'Italia", "L'INPS", "Il Ministero dell'Interno, tramite le Prefetture", "Il Ministero della Cultura"],
    esatta: 2,
    spiegazione: "Lo scioglimento dei consigli comunali e provinciali avviene con D.P.R. su proposta del Ministro dell'Interno."
  },
  {
    id: "INT-0122", argomento: "enti locali", livello: 2,
    testo: "Lo scioglimento di un consiglio comunale avviene, tra l'altro, quando:",
    opzioni: ["il bilancio è in attivo", "un consigliere comunale cambia partito o gruppo durante il mandato", "si dimette contemporaneamente la metà più uno dei consiglieri", "il sindaco va in ferie"],
    esatta: 2,
    spiegazione: "L'articolo 141 del TUEL elenca le cause, come le dimissioni della maggioranza dei consiglieri o la mancata approvazione del bilancio."
  },
  {
    id: "INT-0123", argomento: "vigili del fuoco", livello: 2,
    testo: "Quale decreto legislativo del 2006 contiene l'ordinamento del Corpo nazionale dei vigili del fuoco e le norme sulla prevenzione incendi?",
    opzioni: ["Il decreto legislativo n. 139 del 2006", "La legge n. 225 del 1992", "La legge n. 121 del 1981", "Il decreto legislativo n. 81 del 2008"],
    esatta: 0,
    spiegazione: "Il d.lgs. 139/2006 definisce funzioni e compiti del Corpo nazionale dei vigili del fuoco."
  },
  {
    id: "INT-0124", argomento: "vigili del fuoco", livello: 2,
    testo: "Come sono organizzati sul territorio i Vigili del fuoco?",
    opzioni: ["Solo in un comando centrale a Roma", "Presso ogni Comune, alle dipendenze del sindaco", "In Direzioni regionali e Comandi provinciali, con distaccamenti", "Presso le Questure"],
    esatta: 2,
    spiegazione: "Il Corpo è articolato in Direzioni regionali, Comandi provinciali e distaccamenti, anche volontari."
  },
  {
    id: "INT-0125", argomento: "vigili del fuoco", livello: 2,
    testo: "Per alcune attività soggette ai controlli di prevenzione incendi, prima di iniziare l'attività il titolare deve presentare ai Vigili del fuoco:",
    opzioni: ["la denuncia dei redditi", "la SCIA antincendio", "il modello 730", "una domanda di cittadinanza"],
    esatta: 1,
    spiegazione: "Il D.P.R. 151/2011 prevede la SCIA ai fini antincendio; per le attività più rischiose serve anche il parere sul progetto."
  },
  {
    id: "INT-0126", argomento: "vigili del fuoco", livello: 2,
    testo: "Esistono anche vigili del fuoco volontari?",
    opzioni: ["No, sono tutti dipendenti pubblici", "Sì, il Corpo comprende anche personale volontario", "Sì, ma solo all'estero", "No, sono tutti militari"],
    esatta: 1,
    spiegazione: "Accanto al personale permanente, il Corpo comprende vigili volontari, soprattutto nei distaccamenti dei piccoli centri."
  },
  {
    id: "INT-0127", argomento: "vigili del fuoco", livello: 3,
    testo: "Dove hanno sede le Scuole centrali antincendi, principale centro di formazione dei Vigili del fuoco?",
    opzioni: ["A Milano, presso il Comando regionale della Lombardia", "A Napoli", "A Torino", "A Roma, nella zona di Capannelle"],
    esatta: 3,
    spiegazione: "Le Scuole centrali antincendi di Roma Capannelle curano la formazione del personale del Corpo."
  },
  {
    id: "INT-0128", argomento: "libertà civili", livello: 2,
    testo: "Quali accordi regolano i rapporti tra lo Stato italiano e la Chiesa cattolica?",
    opzioni: ["Il Trattato di Roma del 1957, che regola anche i rapporti con la Città del Vaticano", "I Patti Lateranensi del 1929, modificati dall'Accordo di Villa Madama del 1984", "Lo Statuto Albertino", "La Convenzione di Ginevra"],
    esatta: 1,
    spiegazione: "L'articolo 7 della Costituzione richiama i Patti Lateranensi; le modifiche concordate non richiedono revisione costituzionale."
  },
  {
    id: "INT-0129", argomento: "libertà civili", livello: 3,
    testo: "La nomina dei ministri dei culti diversi dal cattolico, perché i loro atti (come i matrimoni) abbiano effetti civili, deve essere:",
    opzioni: ["approvata dalla Corte costituzionale", "approvata dal Papa", "approvata dal Ministero dell'Interno", "approvata dal sindaco"],
    esatta: 2,
    spiegazione: "Lo prevede la legge 1159/1929 sui culti ammessi, per le confessioni senza intesa."
  },
  {
    id: "INT-0130", argomento: "libertà civili", livello: 2,
    testo: "Quale Direzione del Ministero dell'Interno si occupa delle confessioni religiose?",
    opzioni: ["La Direzione centrale per la finanza locale", "La Direzione centrale dei servizi elettorali", "La Direzione centrale degli affari dei culti", "La Direzione centrale anticrimine"],
    esatta: 2,
    spiegazione: "Fa parte del Dipartimento per le libertà civili e l'immigrazione e gestisce anche il Fondo edifici di culto."
  },
  {
    id: "INT-0131", argomento: "organizzazione", livello: 2,
    testo: "Quale legge del 1991 ha istituito la Direzione investigativa antimafia (DIA)?",
    opzioni: ["La legge n. 410 del 1991 (conversione del decreto-legge 345/1991)", "La legge n. 121 del 1981 (riforma dell'Amministrazione della pubblica sicurezza)", "La legge n. 91 del 1992", "La legge n. 241 del 1990"],
    esatta: 0,
    spiegazione: "Il decreto-legge 345/1991, convertito dalla legge 410/1991, ha istituito la DIA nel Dipartimento della pubblica sicurezza."
  },
  {
    id: "INT-0132", argomento: "prefettura", livello: 2,
    testo: "Il prefetto svolge un ruolo di mediazione nei conflitti sociali, per esempio nelle vertenze di lavoro. Questa attività rientra nella sua funzione di:",
    opzioni: ["dirigente sindacale", "datore di lavoro privato", "rappresentante del Governo sul territorio e garante della coesione sociale", "giudice del lavoro, che decide le controversie tra datori di lavoro e sindacati in sede di conciliazione"],
    esatta: 2,
    spiegazione: "Le Prefetture ospitano spesso tavoli tra imprese, sindacati ed enti per prevenire tensioni sociali."
  },
  {
    id: "INT-0133", argomento: "prefettura", livello: 2,
    testo: "Le informazioni antimafia rilasciate dalle Prefetture servono soprattutto a:",
    opzioni: ["impedire che imprese infiltrate dalla criminalità organizzata ottengano contratti e finanziamenti pubblici", "verificare che chi chiede una casa popolare o un sussidio comunale non abbia mai avuto procedimenti giudiziari pendenti", "calcolare le tasse comunali", "rilasciare i passaporti"],
    esatta: 0,
    spiegazione: "La documentazione antimafia è richiesta prima di stipulare contratti pubblici o concedere contributi."
  },
  {
    id: "INT-0134", argomento: "prefettura", livello: 3,
    testo: "In quale banca dati sono gestite le richieste e il rilascio della documentazione antimafia?",
    opzioni: ["Il registro delle imprese tenuto dalle Camere di commercio, nella sezione antimafia", "Il Sistema di Interscambio", "L'ANPR", "La Banca dati nazionale unica della documentazione antimafia (BDNA)"],
    esatta: 3,
    spiegazione: "La BDNA, istituita presso il Ministero dell'Interno, consente di rilasciare comunicazioni e informazioni antimafia."
  },
  {
    id: "INT-0135", argomento: "pubblica sicurezza", livello: 2,
    testo: "Quale ente rilascia oggi le autorizzazioni per l'apertura di bar e ristoranti?",
    opzioni: ["La Questura", "Il Ministero dell'Interno, tramite la Prefettura della provincia in cui si trova il locale", "Il Comune, tramite lo Sportello unico per le attività produttive (SUAP)", "La Prefettura"],
    esatta: 2,
    spiegazione: "Le licenze per esercizi pubblici, un tempo di competenza dell'autorità di pubblica sicurezza, sono passate ai Comuni."
  },
  {
    id: "INT-0136", argomento: "polizia di Stato", livello: 3,
    testo: "In quale anno la Polizia di Stato è diventata un corpo civile ad ordinamento speciale, smettendo di essere militare?",
    opzioni: ["2000", "1946", "1861", "1981"],
    esatta: 3,
    spiegazione: "La legge 121 del 1° aprile 1981 ha smilitarizzato il Corpo delle guardie di pubblica sicurezza, che è diventato Polizia di Stato."
  },
  {
    id: "INT-0137", argomento: "polizia di Stato", livello: 2,
    testo: "Quale reparto della Polizia di Stato è specializzato negli interventi ad alto rischio, come il terrorismo e la liberazione di ostaggi?",
    opzioni: ["La Polizia ferroviaria", "La Polizia stradale", "Il NOCS", "La Polizia postale"],
    esatta: 2,
    spiegazione: "Il Nucleo operativo centrale di sicurezza è il reparto speciale della Polizia di Stato."
  },
  {
    id: "INT-0138", argomento: "polizia di Stato", livello: 2,
    testo: "Quali reparti della Polizia di Stato sono impiegati principalmente nei servizi di ordine pubblico durante manifestazioni ed eventi?",
    opzioni: ["La Polizia scientifica", "I Reparti mobili", "I Reparti volo", "Le Squadre nautiche"],
    esatta: 1,
    spiegazione: "I Reparti mobili intervengono nei servizi di ordine pubblico in occasione di manifestazioni, partite ed eventi di massa."
  },
  {
    id: "INT-0139", argomento: "immigrazione", livello: 2,
    testo: "Che cos'è il «permesso di soggiorno per protezione speciale»?",
    opzioni: ["Un permesso rilasciato agli stranieri che hanno svolto un servizio speciale per lo Stato italiano, per esempio come interpreti per le forze armate", "Un permesso per chi non ha diritto all'asilo ma non può essere espulso, per esempio perché rischierebbe trattamenti inumani", "Un visto per gli studenti Erasmus", "Il permesso dei diplomatici"],
    esatta: 1,
    spiegazione: "La protezione speciale tutela chi rischierebbe persecuzioni, torture o trattamenti inumani in caso di rimpatrio."
  },
  {
    id: "INT-0140", argomento: "immigrazione", livello: 2,
    testo: "Chi valuta la domanda di nulla osta al lavoro subordinato per un lavoratore straniero residente all'estero?",
    opzioni: ["La Camera di commercio", "Lo Sportello unico per l'immigrazione presso la Prefettura", "L'Agenzia delle Entrate", "Il Comune di residenza del datore di lavoro"],
    esatta: 1,
    spiegazione: "Il datore di lavoro presenta la domanda allo Sportello unico, nei limiti del decreto flussi."
  },
  {
    id: "INT-0141", argomento: "servizi demografici", livello: 2,
    testo: "Che cosa contiene il «microchip» della carta d'identità elettronica?",
    opzioni: ["I dati del titolare, la foto e le impronte digitali, protetti, e le credenziali per l'accesso ai servizi online", "Il conto corrente del titolare", "La cartella clinica, il gruppo sanguigno e le eventuali allergie del titolare, consultabili dai medici del pronto soccorso in caso di emergenza", "Il casellario giudiziale"],
    esatta: 0,
    spiegazione: "La CIE contiene dati anagrafici, fotografia e impronte e consente l'identificazione digitale."
  },
  {
    id: "INT-0142", argomento: "servizi demografici", livello: 2,
    testo: "L'iscrizione all'AIRE è:",
    opzioni: ["vietata ai minorenni", "facoltativa per tutti, ma consigliata a chi soggiorna all'estero per più di tre mesi all'anno", "un obbligo per i cittadini italiani che si trasferiscono all'estero per più di 12 mesi", "riservata ai diplomatici"],
    esatta: 2,
    spiegazione: "Chi si trasferisce all'estero per più di un anno deve iscriversi all'AIRE tramite il consolato."
  },
  {
    id: "INT-0143", argomento: "servizi elettorali", livello: 2,
    testo: "Che cosa succede se si perde la tessera elettorale?",
    opzioni: ["Si chiede alla Questura", "Non si può più votare", "Si chiede un duplicato al Comune di residenza", "Si vota con il codice fiscale"],
    esatta: 2,
    spiegazione: "Il Comune rilascia un duplicato, anche nei giorni delle elezioni, con l'ufficio elettorale aperto."
  },
  {
    id: "INT-0144", argomento: "enti locali", livello: 2,
    testo: "Che cos'è la Conferenza Stato-città ed autonomie locali?",
    opzioni: ["Un congresso di sindacati", "La sede di confronto tra Governo e rappresentanti di Comuni, Province e Città metropolitane", "Un'assemblea dei cittadini", "Un organo giudiziario che decide i ricorsi di Comuni, Province e Città metropolitane contro lo Stato"],
    esatta: 1,
    spiegazione: "Si riunisce presso il Ministero dell'Interno e la Presidenza del Consiglio per le materie di interesse degli enti locali."
  },
  {
    id: "INT-0145", argomento: "organizzazione", livello: 2,
    testo: "Chi rappresenta il Governo nelle Regioni a statuto speciale Valle d'Aosta e Trentino-Alto Adige per le funzioni prefettizie?",
    opzioni: ["Il questore di Roma", "Il sindaco del capoluogo di regione, che svolge le funzioni del prefetto su delega del Governo", "Il presidente della Regione in Valle d'Aosta e i commissari del Governo a Trento e Bolzano", "Il presidente della Corte d'appello"],
    esatta: 2,
    spiegazione: "In Valle d'Aosta le funzioni prefettizie sono svolte dal presidente della Regione; nelle province autonome di Trento e Bolzano ci sono i commissari del Governo."
  },
  {
    id: "INT-0146", argomento: "prefettura", livello: 2,
    testo: "In ogni Prefettura, chi coadiuva il prefetto e lo sostituisce in caso di assenza?",
    opzioni: ["Il sindaco del capoluogo", "Il vescovo", "Il questore", "Il viceprefetto vicario"],
    esatta: 3,
    spiegazione: "Il viceprefetto vicario sostituisce il prefetto in caso di assenza o impedimento."
  },
  {
    id: "INT-0147", argomento: "polizia di Stato", livello: 2,
    testo: "Quale ufficio della Polizia di Stato effettua i rilievi tecnici sulla scena di un crimine, come impronte e tracce biologiche?",
    opzioni: ["La Polizia scientifica", "I Reparti mobili", "La Polizia stradale", "La Polizia di frontiera"],
    esatta: 0,
    spiegazione: "La Polizia scientifica svolge accertamenti tecnici e analisi di laboratorio a supporto delle indagini."
  },
  {
    id: "INT-0148", argomento: "pubblica sicurezza", livello: 3,
    testo: "Che cos'è il TULPS rispetto alla legge 121/1981?",
    opzioni: ["Una legge del 2017 che ha abrogato e sostituito la legge 121/1981 sull'ordinamento della pubblica sicurezza, introducendo nuove misure per le città", "Un testo del 1931 su licenze, autorizzazioni e misure di polizia, ancora in vigore accanto alla legge di riforma del 1981", "Il regolamento interno della Questura di Roma", "Un codice europeo"],
    esatta: 1,
    spiegazione: "Il TULPS (R.D. 773/1931) disciplina poteri e autorizzazioni di polizia; la legge 121/1981 ha riformato l'organizzazione dell'Amministrazione della pubblica sicurezza."
  },
  {
    id: "INT-0149", argomento: "immigrazione", livello: 2,
    testo: "Quale ufficio raccoglie la domanda di protezione internazionale (asilo) di uno straniero già in Italia?",
    opzioni: ["Il tribunale civile", "La Questura (o la Polizia di frontiera)", "Il Comune", "L'Agenzia delle Entrate"],
    esatta: 1,
    spiegazione: "La domanda si presenta alla Polizia di frontiera o alla Questura, che la trasmette alla Commissione territoriale competente."
  },
  {
    id: "INT-0150", argomento: "servizi demografici", livello: 2,
    testo: "Che cos'è il certificato di residenza?",
    opzioni: ["Il permesso per costruire una casa", "Il documento che attesta il Comune e l'indirizzo in cui una persona risulta residente all'anagrafe", "Il contratto d'affitto", "La carta d'identità, che riporta l'indirizzo di residenza aggiornato e vale anche come certificato"],
    esatta: 1,
    spiegazione: "È rilasciato dall'ufficio anagrafe; nei rapporti con la pubblica amministrazione va sostituito dall'autocertificazione."
  }

]);
