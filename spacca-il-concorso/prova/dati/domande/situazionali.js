/* DOMANDE — Quesiti situazionali
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'SIT-0001',            // unico e per sempre: prefisso SIT + numero progressivo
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
   se è sbagliata, correggila tenendo lo stesso id.    Quesiti situazionali: la risposta «esatta» è la più efficace. Il campo facoltativo «neutra» indica la risposta
   «neutra» (dal motore 5: nei concorsi RIPAM vale metà punteggio, vedi punteggioMaterie nel concorso); le altre sono le meno efficaci.
*/
SPC.domande('situazionali', [

  // ===== Blocco 1 (SIT-0001 – SIT-0020) =====
  {
    id: "SIT-0001", argomento: "rapporto con il pubblico", livello: 1,
    testo: "Un cittadino si presenta allo sportello molto arrabbiato perché la sua pratica è in ritardo. Qual è il comportamento più efficace?",
    opzioni: ["Chiamare subito la vigilanza per farlo allontanare", "Ascoltarlo con calma, verificare lo stato della pratica e spiegargli tempi e passi successivi", "Dirgli che non è colpa tua, perché i ritardi dipendono da altri uffici, e invitarlo a tornare un altro giorno", "Rispondere con fermezza sullo stesso tono, per fargli capire subito che allo sportello non si può alzare la voce"],
    esatta: 1, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Ascoltare, verificare e dare informazioni chiare riduce il conflitto e risolve il problema. Le altre risposte lo aggravano o lo rimandano."
  },
  {
    id: "SIT-0002", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Un utente ti chiede un'informazione su una procedura che non conosci bene. Che cosa fai?",
    opzioni: ["Gli dai la risposta che ti sembra più probabile, così non lo fai aspettare e non gli fai perdere tempo", "Gli dici che verificherai, ti informi presso il collega o l'ufficio competente e gli dai una risposta corretta", "Gli consigli di cercare su Internet", "Gli spieghi che la procedura non è di tua competenza e lo inviti a informarsi da solo sul sito dell'ente"],
    esatta: 1, neutra: 3,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Meglio una risposta corretta dopo una verifica che un'informazione sbagliata. Indirizzare l'utente in modo preciso fa parte del servizio."
  },
  {
    id: "SIT-0003", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Allo sportello si è formata una lunga fila e un anziano ti chiede di passare avanti perché si sente poco bene. Qual è la scelta più adeguata?",
    opzioni: ["Valutare la situazione e, se necessario, dargli la precedenza spiegando la ragione agli altri utenti", "Dirgli con gentilezza di rispettare la fila come tutti, perché le regole devono valere per ogni utente senza eccezioni", "Servirlo subito senza dire niente agli altri, così eviti discussioni e la fila riprende a scorrere più in fretta", "Chiedergli un certificato medico"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Le esigenze di persone fragili possono giustificare una precedenza; spiegarlo agli altri utenti mantiene la trasparenza e la correttezza."
  },
  {
    id: "SIT-0004", argomento: "rapporto con il pubblico", livello: 3,
    testo: "Un utente ti offre un cesto regalo del valore di circa 300 euro per ringraziarti di una pratica che hai seguito. Che cosa fai?",
    opzioni: ["Accetti e lo dividi con i colleghi", "Accetti il regalo per non offenderlo, visto che te lo offre spontaneamente dopo che la pratica è già conclusa", "Ringrazi ma rifiuti, perché il regalo supera il modico valore consentito dal Codice di comportamento", "Accetti, ma solo se te lo consegna fuori dall'ufficio e fuori dall'orario di servizio, come gesto privato"],
    esatta: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Il Codice di comportamento vieta di accettare regali che superano il modico valore (di regola 150 euro) in relazione all'attività d'ufficio."
  },
  {
    id: "SIT-0005", argomento: "lavoro di gruppo", livello: 1,
    testo: "Un collega nuovo non sa usare il programma per protocollare i documenti e ti chiede aiuto. Che cosa fai?",
    opzioni: ["Gli mostri i passaggi principali e gli indichi dove trovare la guida, così diventa autonomo", "Fai tu il lavoro al posto suo ogni volta che serve, così i documenti vengono protocollati senza errori", "Gli dici di rivolgersi al dirigente, perché la formazione dei nuovi colleghi non rientra nei tuoi compiti", "Fingi di essere occupato"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Aiutare un collega a diventare autonomo migliora il lavoro di tutto l'ufficio nel tempo."
  },
  {
    id: "SIT-0006", argomento: "lavoro di gruppo", livello: 2,
    testo: "Durante una riunione non sei d'accordo con la proposta di un collega. Qual è il comportamento più efficace?",
    opzioni: ["Interromperlo per far capire subito che sbaglia", "Esporre con rispetto le tue ragioni e proporre un'alternativa concreta", "Restare in silenzio durante la riunione ed esprimere il tuo disaccordo dopo, parlandone con gli altri colleghi", "Non partecipare più alle riunioni"],
    esatta: 1, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Un dissenso espresso in modo costruttivo, con proposte, aiuta il gruppo a decidere meglio."
  },
  {
    id: "SIT-0007", argomento: "lavoro di gruppo", livello: 2,
    testo: "Ti accorgi che un collega ha commesso un errore in una pratica che sta per essere inviata. Che cosa fai?",
    opzioni: ["Lo segnali subito al dirigente senza parlarne con lui, così l'errore viene registrato", "Non dici nulla, perché non è una tua pratica", "Glielo fai notare con discrezione, in modo che possa correggerlo prima dell'invio", "Correggi tu la pratica di nascosto prima che parta, per evitargli una brutta figura"],
    esatta: 2, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Avvisare direttamente il collega permette di correggere l'errore in tempo e mantiene un buon clima di collaborazione."
  },
  {
    id: "SIT-0008", argomento: "lavoro di gruppo", livello: 3,
    testo: "Due colleghi del tuo ufficio litigano spesso e il lavoro ne risente. Qual è il comportamento più adeguato?",
    opzioni: ["Schierarti con il collega che secondo te ha ragione, così la discussione finisce prima e il lavoro riprende", "Mantenere un atteggiamento neutrale e, se il problema continua, segnalarlo al responsabile perché intervenga", "Raccontare i litigi agli altri uffici", "Ignorare la situazione anche se il lavoro rallenta, perché i rapporti tra colleghi sono una questione personale"],
    esatta: 1, neutra: 3,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Restare neutrali evita di peggiorare il conflitto; se incide sul servizio, è compito del responsabile intervenire."
  },
  {
    id: "SIT-0009", argomento: "organizzazione del lavoro", livello: 1,
    testo: "Hai tre pratiche da completare entro fine giornata e una di queste ha una scadenza di legge. Come ti organizzi?",
    opzioni: ["Dai priorità alla pratica con la scadenza di legge e poi completi le altre", "Rimandi a domani quella più complessa", "Fai prima le due più semplici, così ti liberi la mente e poi dedichi più tempo a quella con la scadenza", "Le inizi tutte insieme e le porti avanti alternandole, così nessuna resta indietro rispetto alle altre"],
    esatta: 0, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Le scadenze di legge hanno conseguenze precise: organizzare le attività in base all'urgenza e all'importanza è la scelta più efficace."
  },
  {
    id: "SIT-0010", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Il dirigente ti assegna un nuovo compito urgente mentre stai lavorando a un'altra attività importante. Che cosa fai?",
    opzioni: ["Gli segnali l'attività in corso e concordi con lui le priorità", "Accetti e fai entrambe le cose in fretta e male", "Rifiuti il nuovo compito perché sei già impegnato", "Lasci a metà quello che stavi facendo senza dire nulla"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Chiarire le priorità con il responsabile permette di gestire entrambe le attività senza errori."
  },
  {
    id: "SIT-0011", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Ti accorgi di non riuscire a rispettare una scadenza per un imprevisto. Qual è il comportamento più corretto?",
    opzioni: ["Dare la colpa a un collega", "Avvisare per tempo il responsabile, spiegare il motivo e proporre una nuova data realistica", "Consegnare comunque il lavoro alla scadenza anche se incompleto, senza segnalare le parti mancanti", "Aspettare il giorno della scadenza sperando di riuscire a finire, e solo allora avvisare il responsabile"],
    esatta: 1, neutra: 3,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Comunicare in anticipo permette al responsabile di riorganizzare il lavoro; nascondere il problema lo aggrava."
  },
  {
    id: "SIT-0012", argomento: "organizzazione del lavoro", livello: 3,
    testo: "L'ufficio deve adottare una nuova procedura digitale che molti colleghi trovano complicata. Qual è il tuo atteggiamento più utile?",
    opzioni: ["Continuare a usare il vecchio metodo finché è possibile, perché lo conosci meglio e fai meno errori", "Imparare la procedura, condividere con i colleghi i problemi incontrati e proporre soluzioni", "Lamentarti con gli utenti dei ritardi causati dal nuovo sistema", "Aspettare che siano gli altri colleghi a impararla per primi, per poi farti spiegare da loro come funziona"],
    esatta: 1, neutra: 3,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. L'adattamento ai cambiamenti e la collaborazione sono competenze valutate proprio nei quesiti situazionali."
  },
  {
    id: "SIT-0013", argomento: "etica e riservatezza", livello: 2,
    testo: "Un amico ti chiede di controllare se un vicino ha presentato una certa domanda al tuo ufficio. Che cosa fai?",
    opzioni: ["Rifiuti, perché non puoi usare le informazioni d'ufficio per scopi personali", "Gli dai l'accesso al sistema per controllare da solo", "Controlli nel sistema, ma gli dici soltanto «sì» o «no», senza rivelare altri dettagli della domanda", "Controlli e gli racconti quello che trovi, visto che si tratta di un amico di cui ti fidi"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Il dovere di riservatezza e le norme sulla privacy vietano di comunicare dati d'ufficio a chi non ne ha diritto."
  },
  {
    id: "SIT-0014", argomento: "etica e riservatezza", livello: 2,
    testo: "Una pratica di cui ti occupi riguarda un tuo parente stretto. Che cosa devi fare?",
    opzioni: ["Segnalare il conflitto di interessi al responsabile e astenerti dal trattarla", "Chiedere al parente di presentare la pratica in un altro ufficio, così nessuno può contestare nulla", "Trattarla normalmente senza dire nulla", "Trattarla con particolare cura e attenzione, rispettando comunque tutte le regole previste"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Il Codice di comportamento impone di astenersi in caso di conflitto di interessi, anche potenziale, e di comunicarlo."
  },
  {
    id: "SIT-0015", argomento: "etica e riservatezza", livello: 3,
    testo: "Scopri che un collega usa regolarmente la stampante dell'ufficio per stampare materiale di un'attività privata. Qual è il comportamento più adeguato?",
    opzioni: ["Fargli notare che non è consentito e, se continua, segnalarlo al responsabile", "Ignorare la cosa, perché si tratta di un consumo minimo e non spetta a te controllare i colleghi", "Pubblicare la notizia sui social", "Fare lo stesso anche tu ogni tanto, visto che il responsabile lo tollera senza dire nulla"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. I beni dell'amministrazione vanno usati per i fini d'ufficio; prima si richiama il collega, poi, se serve, si coinvolge il responsabile."
  },
  {
    id: "SIT-0016", argomento: "etica e riservatezza", livello: 2,
    testo: "Lasci la scrivania per una pausa e sul monitor sono aperti dati personali di alcuni utenti. Che cosa fai?",
    opzioni: ["Spegni il monitor ma lasci la sessione aperta", "Lasci tutto aperto, tanto la pausa è breve", "Chiedi a un utente in attesa di controllare la scrivania", "Blocchi il computer prima di allontanarti"],
    esatta: 3, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Bloccare la sessione è una misura semplice di sicurezza e di protezione dei dati personali."
  },
  {
    id: "SIT-0017", argomento: "comunicazione", livello: 2,
    testo: "Devi rispondere per email a un cittadino che ha chiesto informazioni su un servizio. Come scrivi la risposta?",
    opzioni: ["Usando le sigle e i termini tecnici dell'ufficio, perché sono più precisi e non lasciano dubbi", "In modo chiaro e cortese, con le informazioni essenziali e i riferimenti per eventuali chiarimenti", "Copiando il testo integrale della legge di riferimento, così il cittadino ha tutte le informazioni ufficiali", "Con una risposta di una sola parola"],
    esatta: 1, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Una comunicazione chiara e completa evita nuove richieste e rende il servizio più efficiente."
  },
  {
    id: "SIT-0018", argomento: "comunicazione", livello: 3,
    testo: "Un giornalista ti telefona in ufficio chiedendo informazioni su un'indagine interna. Che cosa fai?",
    opzioni: ["Gli rispondi solo se promette di non citarti nell'articolo e di non rivelare la fonte", "Riattacchi senza dire nulla", "Gli dai le informazioni che conosci, perché la trasparenza della pubblica amministrazione lo richiede", "Non rilasci dichiarazioni e lo indirizzi all'ufficio stampa o al responsabile competente"],
    esatta: 3, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. I rapporti con la stampa sono gestiti dagli uffici competenti; il dipendente non può diffondere informazioni d'ufficio."
  },
  {
    id: "SIT-0019", argomento: "comunicazione", livello: 2,
    testo: "Hai ricevuto dal responsabile un'istruzione che non ti è chiara. Qual è la scelta migliore?",
    opzioni: ["Non eseguirla finché qualcuno non te lo ricorda", "Interpretarla nel modo che ti sembra più ragionevole, per non disturbare il responsabile", "Chiedere a un collega più esperto di svolgerla al posto tuo", "Chiedere subito chiarimenti per eseguirla correttamente"],
    esatta: 3, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Chiarire subito i dubbi evita errori e lavoro da rifare."
  },
  {
    id: "SIT-0020", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Un utente non parla bene l'italiano e fatica a capire che documenti deve presentare. Che cosa fai?",
    opzioni: ["Parli più forte perché capisca meglio", "Gli dici con cortesia di tornare un altro giorno accompagnato da qualcuno che parli bene l'italiano", "Gli consegni il modulo con l'elenco dei documenti e lo inviti a farselo tradurre da un conoscente", "Spieghi con parole semplici, gli scrivi l'elenco dei documenti e, se esiste, gli indichi un servizio di mediazione"],
    esatta: 3, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Adattare la comunicazione e fornire indicazioni scritte garantisce a tutti l'accesso al servizio."
  },

  // ===== Blocco 2 (SIT-0021 – SIT-0050) =====
  {
    id: "SIT-0021", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Un utente si lamenta perché ha già telefonato tre volte senza ricevere risposta. Qual è il comportamento più efficace?",
    opzioni: ["Passarlo a un collega senza spiegazioni", "Gli chiedi di scrivere una email all'indirizzo dell'ufficio, così resta traccia, e chiudi la conversazione", "Gli spieghi che la gestione dei telefoni non è di tua competenza e che deve lamentarsi con il centralino", "Scusarti per il disservizio, prendere in carico la richiesta e indicargli quando riceverà una risposta"],
    esatta: 3, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Riconoscere il problema e prendersi in carico la richiesta, con tempi chiari, recupera la fiducia dell'utente."
  },
  {
    id: "SIT-0022", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Un utente insiste per avere subito un documento che, per legge, richiede alcuni giorni di istruttoria. Che cosa fai?",
    opzioni: ["Gli consigli di rivolgersi a un altro ufficio, dove le pratiche di solito vengono rilasciate più in fretta", "Gli spieghi con calma i motivi dei tempi e gli indichi come seguire lo stato della pratica", "Glielo rilasci subito saltando i controlli, visto che sembra una persona affidabile e ha urgenza", "Gli dici che non è un problema tuo"],
    esatta: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Spiegare le regole in modo chiaro, senza violarle, è il modo corretto di gestire la richiesta."
  },
  {
    id: "SIT-0023", argomento: "rapporto con il pubblico", livello: 3,
    testo: "Un utente ti insulta allo sportello e il tono diventa minaccioso. Qual è il comportamento più adeguato?",
    opzioni: ["Mantenere la calma, cercare di riportare il dialogo sul problema e, se le minacce continuano, chiedere l'intervento del responsabile o della vigilanza", "Abbandonare lo sportello senza dire nulla e tornare solo quando l'utente se ne sarà andato via da solo", "Rispondere con gli stessi toni, così l'utente capisce che non può permettersi di trattarti in quel modo", "Promettergli subito quello che chiede, anche se non è possibile, pur di calmarlo e farlo andare via"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Prima si prova a calmare la situazione; davanti a minacce si attivano le procedure di sicurezza previste."
  },
  {
    id: "SIT-0024", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Un utente ti chiede di consegnargli un documento che riguarda un'altra persona, dicendo di essere un suo parente. Che cosa fai?",
    opzioni: ["Glielo leggi ad alta voce senza consegnarlo, così l'informazione resta comunque in famiglia", "Verifichi se ha una delega valida o un titolo per ottenerlo; in mancanza, non lo consegni", "Gli consegni una fotocopia", "Glielo consegni dopo aver visto il suo documento, visto che dichiara di essere un parente"],
    esatta: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. I documenti personali si consegnano solo all'interessato o a chi ha una delega o un titolo previsto dalla legge."
  },
  {
    id: "SIT-0025", argomento: "rapporto con il pubblico", livello: 2,
    testo: "Un utente con disabilità motoria non riesce a raggiungere lo sportello al piano superiore, perché l'ascensore è guasto. Che cosa fai?",
    opzioni: ["Gli chiedi di mandare un familiare o un delegato, perché senza ascensore lo sportello non è raggiungibile", "Gli spieghi la procedura per telefono senza fornire il servizio", "Scendi tu a riceverlo o organizzi un'alternativa accessibile, e segnali il guasto", "Gli dici di tornare quando l'ascensore sarà riparato e gli lasci il numero dell'ufficio per informarsi"],
    esatta: 2, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. L'amministrazione deve garantire l'accessibilità del servizio; segnalare il guasto evita che il problema si ripeta."
  },
  {
    id: "SIT-0026", argomento: "rapporto con il pubblico", livello: 3,
    testo: "Un utente ti chiede un parere personale su quale candidato votare alle prossime elezioni comunali. Come rispondi?",
    opzioni: ["Con cortesia, spieghi che nel tuo ruolo non puoi esprimere preferenze politiche e torni al servizio richiesto", "Gli dici per chi voti tu, spiegando però che è solo un'opinione personale e non dell'ufficio", "Gli consigli il candidato più vicino all'amministrazione, perché conosce meglio il funzionamento del Comune", "Ti rifiuti di continuare a servirlo"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Il dipendente pubblico deve garantire imparzialità e neutralità nel rapporto con gli utenti."
  },
  {
    id: "SIT-0027", argomento: "lavoro di gruppo", livello: 2,
    testo: "Un collega si prende spesso il merito del lavoro che avete svolto insieme. Qual è il comportamento più efficace?",
    opzioni: ["Lamentarti con gli altri colleghi, così tutti sanno chi ha fatto davvero il lavoro", "Smettere di collaborare con lui", "Parlargliene direttamente e con calma, e proporre di indicare in modo chiaro i contributi di ciascuno", "Fare lo stesso con il suo lavoro alla prima occasione, così capisce come ci si sente"],
    esatta: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Un confronto diretto e rispettoso risolve il problema senza danneggiare il clima di lavoro."
  },
  {
    id: "SIT-0028", argomento: "lavoro di gruppo", livello: 2,
    testo: "Il tuo gruppo deve rispettare una scadenza vicina e un collega è assente per malattia. Che cosa fai?",
    opzioni: ["Ti coordini con il responsabile e i colleghi per ridistribuire le attività del collega assente", "Fai soltanto la tua parte e aspetti il suo rientro, perché le sue attività non sono state assegnate a te", "Comunichi agli utenti che la scadenza salterà, spiegando che manca personale per malattia", "Chiami il collega malato per chiedergli di lavorare"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Riorganizzare il lavoro insieme al responsabile permette di rispettare la scadenza senza pesare su chi è assente."
  },
  {
    id: "SIT-0029", argomento: "lavoro di gruppo", livello: 3,
    testo: "Durante un lavoro di gruppo ti accorgi che la soluzione decisa dal gruppo ha un problema che nessuno ha notato. Che cosa fai?",
    opzioni: ["Lo fai presente al gruppo, spiegando il problema e proponendo una correzione", "Taci per non sembrare polemico", "Correggi da solo la soluzione senza dirlo a nessuno, per non mettere in difficoltà il gruppo", "Aspetti che l'errore emerga da solo, così il gruppo impara a valutare meglio le decisioni"],
    esatta: 0, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Segnalare in modo costruttivo un problema prima che produca effetti è un contributo prezioso."
  },
  {
    id: "SIT-0030", argomento: "lavoro di gruppo", livello: 2,
    testo: "Un nuovo collega ti chiede spesso le stesse informazioni. Qual è il comportamento più utile?",
    opzioni: ["Preparargli un promemoria con le procedure principali, così può consultarlo da solo", "Chiedere al responsabile di affiancarlo a un altro collega, perché tu hai già molto lavoro da svolgere", "Rispondergli ogni volta in modo rapido e sbrigativo, così non perdi tempo con le tue pratiche", "Dirgli che deve arrangiarsi"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Un promemoria rende il collega autonomo e fa risparmiare tempo a tutti."
  },
  {
    id: "SIT-0031", argomento: "lavoro di gruppo", livello: 2,
    testo: "Un collega ti chiede di coprirlo dicendo al responsabile che era in ufficio, mentre era uscito per motivi personali. Che cosa fai?",
    opzioni: ["Rifiuti con chiarezza: non puoi dichiarare il falso", "Lo denunci subito ai Carabinieri", "Accetti, perché si tratta di un'assenza breve e non vuoi creare tensioni nel gruppo", "Accetti solo per questa volta, chiedendogli di non farlo più"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Attestare il falso sulla presenza in servizio è un illecito grave: il rifiuto chiaro è la risposta corretta."
  },
  {
    id: "SIT-0032", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Ricevi molte email ogni giorno e rischi di perdere quelle importanti. Qual è la soluzione più efficace?",
    opzioni: ["Leggere solo le email dei superiori", "Cancellare le email più vecchie senza leggerle, così la casella resta ordinata e trovi subito le nuove", "Rispondere a tutte appena arrivano, interrompendo ogni altra attività, così nessuna resta senza risposta", "Organizzare la posta con cartelle e priorità e dedicare momenti fissi della giornata alla sua gestione"],
    esatta: 3, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Un metodo di organizzazione riduce gli errori e protegge il tempo per le altre attività."
  },
  {
    id: "SIT-0033", argomento: "organizzazione del lavoro", livello: 3,
    testo: "Ti viene affidata un'attività nuova, che non hai mai svolto, con una scadenza stretta. Che cosa fai per prima cosa?",
    opzioni: ["Deleghi tutto a un collega più esperto", "Chiedi subito al responsabile di spostare la scadenza, prima ancora di iniziare a lavorarci", "Inizi subito a lavorare senza chiedere nulla, per non perdere tempo prezioso, e chiarisci i dubbi alla fine", "Chiarisci obiettivi e risultato atteso, ti informi sulle procedure e pianifichi le fasi di lavoro"],
    esatta: 3, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Capire bene obiettivi e passaggi all'inizio evita di dover rifare il lavoro dopo."
  },
  {
    id: "SIT-0034", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Ti accorgi di aver commesso un errore in una pratica già inviata a un cittadino. Qual è il comportamento più corretto?",
    opzioni: ["Informare il responsabile, correggere l'errore e avvisare il cittadino", "Aspettare che sia il cittadino ad accorgersene e correggere solo se lo segnala", "Spiegare che l'errore è dovuto al sistema informatico, per evitare reclami", "Nascondere l'errore per evitare problemi"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Riconoscere e correggere subito un errore limita i danni e rafforza la fiducia nell'amministrazione."
  },
  {
    id: "SIT-0035", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Il programma informatico che usi per lavorare si blocca e non puoi registrare le pratiche. Che cosa fai?",
    opzioni: ["Provi a risolvere il problema da solo riavviando i programmi e modificando le impostazioni del server", "Smetti di lavorare finché il programma non torna a funzionare, perché senza registrazione le pratiche non valgono", "Segnali subito il guasto all'assistenza tecnica e, nel frattempo, organizzi le attività che non richiedono il programma", "Mandi a casa gli utenti senza spiegazioni"],
    esatta: 2, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Segnalare il problema e riorganizzare le attività riduce il disservizio."
  },
  {
    id: "SIT-0036", argomento: "organizzazione del lavoro", livello: 3,
    testo: "Il tuo responsabile ti chiede di proporre un modo per ridurre i tempi di attesa allo sportello. Qual è l'approccio migliore?",
    opzioni: ["Raccogliere dati sui tempi e sulle cause dei ritardi e proporre soluzioni concrete, come appuntamenti online", "Suggerire di ridurre i controlli previsti dalla legge sulle pratiche più semplici, per accelerare il servizio", "Dire che non è un tuo compito", "Proporre di chiudere lo sportello alcuni giorni a settimana, così gli impiegati smaltiscono l'arretrato"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Analizzare le cause prima di proporre soluzioni porta a miglioramenti reali e sostenibili."
  },
  {
    id: "SIT-0037", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Devi andare in ferie e lasciare alcune pratiche in sospeso. Che cosa fai?",
    opzioni: ["Prepari un riepilogo dello stato delle pratiche e lo condividi con il collega che ti sostituirà", "Le lasci in ordine sulla scrivania, così chi ne ha bisogno può trovarle facilmente", "Le porti a casa", "Chiedi agli utenti interessati di aspettare il tuo ritorno, visto che conosci bene le loro pratiche"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Un passaggio di consegne chiaro garantisce la continuità del servizio."
  },
  {
    id: "SIT-0038", argomento: "organizzazione del lavoro", livello: 2,
    testo: "Ricevi istruzioni diverse da due responsabili sullo stesso lavoro. Qual è il comportamento più adeguato?",
    opzioni: ["Non fare nulla finché i due responsabili non si mettono d'accordo tra loro da soli", "Seguire quella del responsabile che ti è più simpatico", "Seguire entrambe le indicazioni, eseguendo a metà quello che chiede ciascuno dei due", "Segnalare il contrasto a entrambi e chiedere di chiarire quale indicazione seguire"],
    esatta: 3, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Far emergere il contrasto permette di ricevere un'indicazione univoca ed evita errori."
  },
  {
    id: "SIT-0039", argomento: "etica e riservatezza", livello: 2,
    testo: "Durante una pausa, alcuni colleghi parlano ad alta voce di dati personali di un utente in un luogo dove il pubblico può sentire. Che cosa fai?",
    opzioni: ["Lo racconti agli utenti in attesa", "Fai finta di nulla, perché sono colleghi e non spetta a te correggerli", "Fai notare con discrezione che quelle informazioni sono riservate e che è meglio non parlarne lì", "Ti unisci alla conversazione, ma a voce bassa per non farti sentire dagli utenti"],
    esatta: 2, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. La riservatezza dei dati degli utenti va tutelata anche nelle conversazioni informali."
  },
  {
    id: "SIT-0040", argomento: "etica e riservatezza", livello: 3,
    testo: "Un fornitore dell'ufficio ti invita a una cena costosa «per conoscerti meglio», mentre è in corso una gara a cui partecipa. Che cosa fai?",
    opzioni: ["Rifiuti l'invito e, se necessario, informi il responsabile", "Accetti e chiedi di portare anche un collega", "Accetti, perché è solo una cena e non ti impegna a favorire la sua offerta", "Accetti, ma insisti per pagare la tua parte del conto"],
    esatta: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Accettare utilità da chi ha interessi in una procedura in corso crea un conflitto di interessi e lede l'imparzialità."
  },
  {
    id: "SIT-0041", argomento: "etica e riservatezza", livello: 2,
    testo: "Ti accorgi che un documento con dati personali è stato inviato per errore a un destinatario sbagliato. Qual è il comportamento più corretto?",
    opzioni: ["Non dire nulla, sperando che nessuno se ne accorga", "Inviare lo stesso documento anche al destinatario giusto e chiudere la questione", "Segnalarlo subito al responsabile, perché potrebbe trattarsi di una violazione dei dati da gestire secondo le procedure", "Chiedere al destinatario di cancellarlo e tenere tutto per sé, senza avvisare nessuno in ufficio per non creare allarme"],
    esatta: 2, neutra: 3,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Un invio errato può essere un «data breach»: va segnalato subito perché l'ente possa valutare se notificarlo al Garante entro 72 ore."
  },
  {
    id: "SIT-0042", argomento: "etica e riservatezza", livello: 2,
    testo: "Un amico ti chiede di «sbloccare» più velocemente una sua pratica che è in coda insieme alle altre. Che cosa fai?",
    opzioni: ["Lo fai passare avanti, ma solo per questa volta e senza chiedergli nulla in cambio", "Lo fai passare avanti, visto che è un amico", "Gli spieghi che le pratiche si trattano in ordine e con le stesse regole per tutti", "Gli dai il numero personale del dirigente, così può chiedere direttamente a lui di sbloccarla"],
    esatta: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. L'imparzialità impone di trattare tutte le pratiche con gli stessi criteri."
  },
  {
    id: "SIT-0043", argomento: "etica e riservatezza", livello: 3,
    testo: "Vedi un post sui social in cui un collega pubblica foto di documenti dell'ufficio con dati di utenti visibili. Che cosa fai?",
    opzioni: ["Metti «mi piace» e lo condividi", "Lo avvisi subito perché lo rimuova e, se la cosa è grave o non viene rimossa, informi il responsabile", "Pubblichi un commento sotto il post per criticarlo, così anche gli altri capiscono che ha sbagliato", "Ignori la cosa, perché il profilo social è privato e non sono affari dell'ufficio"],
    esatta: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. La diffusione di dati personali va interrotta subito; se serve, l'ente deve attivare le procedure previste."
  },
  {
    id: "SIT-0044", argomento: "etica e riservatezza", livello: 2,
    testo: "Puoi usare la posta elettronica istituzionale per organizzare una vendita privata tra amici?",
    opzioni: ["Sì, purché tu lo faccia fuori dall'orario di servizio", "Sì, se nessuno se ne accorge", "No, gli strumenti dell'ufficio vanno usati per finalità di servizio", "Sì, se coinvolgi soltanto i colleghi del tuo stesso ufficio"],
    esatta: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Il Codice di comportamento richiede di usare beni e strumenti dell'amministrazione per i fini d'ufficio."
  },
  {
    id: "SIT-0045", argomento: "comunicazione", livello: 2,
    testo: "Devi spiegare a un utente anziano una procedura online complessa. Qual è il modo più efficace?",
    opzioni: ["Spiegare passo per passo con parole semplici, verificare che abbia capito e lasciargli una nota scritta", "Usare i termini tecnici corretti, così la spiegazione è precisa e non ci sono equivoci sulla procedura", "Dargli il link e dirgli di arrangiarsi", "Fare tutto tu al suo posto, usando le sue credenziali, senza spiegargli i passaggi per non confonderlo"],
    esatta: 0, neutra: 1,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Adattare il linguaggio e verificare la comprensione rende il servizio davvero accessibile."
  },
  {
    id: "SIT-0046", argomento: "comunicazione", livello: 3,
    testo: "Devi comunicare a un utente l'esito negativo della sua domanda. Come lo fai?",
    opzioni: ["Gli spieghi che la decisione è stata presa dal dirigente e che tu non c'entri, così non se la prende con te", "Rimandi la comunicazione il più a lungo possibile", "Gli consegni la lettera con l'esito senza commenti, perché i motivi sono già scritti nel provvedimento", "In modo chiaro e rispettoso, spiegando i motivi e indicando i rimedi possibili, come un ricorso"],
    esatta: 3, neutra: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Motivazioni chiare e indicazione dei rimedi sono anche un obbligo di legge per i provvedimenti amministrativi."
  },
  {
    id: "SIT-0047", argomento: "comunicazione", livello: 2,
    testo: "In una riunione non hai capito un punto importante della discussione. Che cosa fai?",
    opzioni: ["Fai finta di aver capito", "Lo ignori, tanto non riguarda solo te", "Chiedi un chiarimento durante la riunione o subito dopo", "Chiedi a un collega di farlo al posto tuo la settimana dopo"],
    esatta: 2, neutra: 3,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Chiarire subito evita incomprensioni ed errori nelle attività successive."
  },
  {
    id: "SIT-0048", argomento: "comunicazione", livello: 2,
    testo: "Un utente ti scrive un'email molto lunga e confusa. Come rispondi?",
    opzioni: ["Gli rispondi che non hai capito la richiesta e gli chiedi di riscrivere l'email da capo in modo più chiaro", "Non rispondi", "Inoltri l'email a tutto l'ufficio senza commenti, così chi è competente può rispondere al posto tuo", "Riassumi ciò che hai capito della sua richiesta, rispondi punto per punto e chiedi chiarimenti su ciò che non è chiaro"],
    esatta: 3, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Riformulare la richiesta e rispondere in modo ordinato aiuta l'utente e riduce gli scambi inutili."
  },
  {
    id: "SIT-0049", argomento: "adattamento al cambiamento", livello: 2,
    testo: "Il tuo ufficio viene riorganizzato e ti vengono assegnate mansioni diverse. Qual è l'atteggiamento più costruttivo?",
    opzioni: ["Continuare a svolgere soprattutto le vecchie attività, che conosci bene, finché qualcuno non ti forma", "Rifiutare le nuove mansioni", "Lamentarti con gli utenti della riorganizzazione, così capiscono perché il servizio è più lento", "Informarti sulle nuove attività, chiedere la formazione necessaria e impegnarti ad apprendere"],
    esatta: 3, neutra: 0,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Flessibilità e disponibilità alla formazione sono competenze valutate nei quesiti situazionali."
  },
  {
    id: "SIT-0050", argomento: "adattamento al cambiamento", livello: 3,
    testo: "Viene introdotto un nuovo sistema di lavoro agile e alcune attività si svolgono da remoto. Come ti organizzi?",
    opzioni: ["Non rispondi alle chiamate dei colleghi durante il lavoro da remoto, per concentrarti meglio sulle tue pratiche", "Usi il computer di servizio per attività private", "Pianifichi le attività, rispetti gli orari di contattabilità concordati e tieni aggiornati colleghi e responsabile", "Lavori negli orari che preferisci, anche di notte, visto che conta solo che le pratiche vengano completate"],
    esatta: 2,
    spiegazione: "Nei concorsi RIPAM ogni risposta ha un punteggio diverso: la più efficace vale il punteggio pieno. Il lavoro agile richiede organizzazione, reperibilità nelle fasce concordate e comunicazione costante."
  }

]);
