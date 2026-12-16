/* DOMANDE — Arma dei Carabinieri (storia e ordinamento)
   Materia specifica dei concorsi dell'Arma dei Carabinieri.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'ARM-0001',            // unico e per sempre: prefisso ARM + numero progressivo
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
SPC.domande('arma-carabinieri', [

  // ===== Blocco 1 (ARM-0001 – ARM-0050) =====
  {
    id: "ARM-0001", argomento: "fondazione", livello: 1,
    testo: "In quale data fu fondato il Corpo dei Carabinieri Reali?",
    opzioni: ["2 giugno 1946", "5 giugno 1920", "17 marzo 1861", "13 luglio 1814"],
    esatta: 3,
    spiegazione: "Il 13 luglio 1814 il re Vittorio Emanuele I emanò a Torino le Regie Patenti che istituirono il Corpo dei Carabinieri Reali."
  },
  {
    id: "ARM-0002", argomento: "fondazione", livello: 1,
    testo: "Quale sovrano istituì il Corpo dei Carabinieri Reali?",
    opzioni: ["Vittorio Emanuele II", "Carlo Alberto", "Vittorio Emanuele I di Savoia", "Umberto I"],
    esatta: 2,
    spiegazione: "Fu Vittorio Emanuele I, re di Sardegna, appena tornato a Torino dopo la caduta di Napoleone."
  },
  {
    id: "ARM-0003", argomento: "fondazione", livello: 1,
    testo: "Con quale atto furono istituiti i Carabinieri nel 1814?",
    opzioni: ["Un trattato internazionale", "Lo Statuto Albertino", "Le Regie Patenti", "La Costituzione"],
    esatta: 2,
    spiegazione: "Le Regie Patenti del 13 luglio 1814 riorganizzarono la sicurezza pubblica del Regno e crearono il Corpo dei Carabinieri Reali."
  },
  {
    id: "ARM-0004", argomento: "fondazione", livello: 1,
    testo: "In quale città nacque il Corpo dei Carabinieri Reali?",
    opzioni: ["Torino", "Milano", "Roma", "Firenze"],
    esatta: 0,
    spiegazione: "Torino era la capitale del Regno di Sardegna, dove regnava Vittorio Emanuele I."
  },
  {
    id: "ARM-0005", argomento: "fondazione", livello: 1,
    testo: "Qual era il nome originario dell'Arma dei Carabinieri?",
    opzioni: ["Corpo dei Carabinieri Reali", "Corpo delle Guardie di Pubblica Sicurezza", "Guardia Nazionale", "Gendarmeria Italiana"],
    esatta: 0,
    spiegazione: "Il nome «Carabinieri Reali» rimase fino alla nascita della Repubblica nel 1946."
  },
  {
    id: "ARM-0006", argomento: "fondazione", livello: 2,
    testo: "Su quale modello fu organizzato il Corpo dei Carabinieri Reali?",
    opzioni: ["La polizia inglese", "L'esercito prussiano", "La gendarmeria francese", "La guardia svizzera"],
    esatta: 2,
    spiegazione: "Il nuovo corpo riprese il modello delle gendarmerie create in Italia durante il periodo napoleonico: militari con compiti di polizia."
  },
  {
    id: "ARM-0007", argomento: "fondazione", livello: 2,
    testo: "Chi fu il primo comandante del Corpo dei Carabinieri Reali?",
    opzioni: ["Il maggiore Alessandro Negri di Sanfront", "Il generale Giuseppe Thaon di Revel di Sant'Andrea", "Il generale Carlo Alberto dalla Chiesa", "Il generale Alfonso La Marmora"],
    esatta: 1,
    spiegazione: "Vittorio Emanuele I affidò il comando al generale Giuseppe Thaon di Revel di Sant'Andrea. Negri di Sanfront guidò invece la carica di Pastrengo del 1848."
  },
  {
    id: "ARM-0008", argomento: "fondazione", livello: 2,
    testo: "Da che cosa deriva il nome «carabinieri»?",
    opzioni: ["Dalla carabina, l'arma in dotazione ai primi militari del corpo", "Da una città del Piemonte", "Dal colore della divisa", "Dal nome del primo comandante"],
    esatta: 0,
    spiegazione: "I primi carabinieri erano armati di carabina, un fucile più corto, adatto anche ai reparti a cavallo."
  },
  {
    id: "ARM-0009", argomento: "fondazione", livello: 2,
    testo: "Quali erano i due compiti principali affidati ai Carabinieri dalle Regie Patenti del 1814?",
    opzioni: ["La difesa dello Stato e la tutela dell'ordine e della sicurezza pubblica", "La gestione delle carceri e dei tribunali", "La riscossione delle tasse e il controllo delle dogane", "La difesa delle coste e la pesca"],
    esatta: 0,
    spiegazione: "Fin dall'origine i Carabinieri hanno una doppia natura: militari per la difesa dello Stato e polizia per la sicurezza dei cittadini."
  },
  {
    id: "ARM-0010", argomento: "ricorrenze", livello: 1,
    testo: "In quale giorno si celebra ogni anno la Festa dell'Arma dei Carabinieri?",
    opzioni: ["4 novembre", "5 giugno", "13 luglio", "21 novembre"],
    esatta: 1,
    spiegazione: "La festa è il 5 giugno, anche se l'Arma è nata il 13 luglio 1814. Il 21 novembre si celebra invece la Virgo Fidelis, la patrona."
  },
  {
    id: "ARM-0011", argomento: "ricorrenze", livello: 2,
    testo: "Perché la Festa dell'Arma si celebra il 5 giugno?",
    opzioni: ["Perché è la data della carica di Pastrengo", "Perché è la data di fondazione", "Perché il 5 giugno 1920 la Bandiera dell'Arma ricevette la prima Medaglia d'oro al valor militare", "Perché è il giorno della patrona"],
    esatta: 2,
    spiegazione: "La prima Medaglia d'oro alla Bandiera fu concessa per il valore dimostrato dai Carabinieri nella Prima guerra mondiale."
  },
  {
    id: "ARM-0012", argomento: "ricorrenze", livello: 1,
    testo: "Chi è la patrona dell'Arma dei Carabinieri?",
    opzioni: ["San Michele Arcangelo", "Santa Barbara", "La Virgo Fidelis", "San Matteo"],
    esatta: 2,
    spiegazione: "La Virgo Fidelis, la Vergine fedele, fu scelta per il legame con il motto «Nei secoli fedele». Santa Barbara è patrona di artiglieri e Vigili del Fuoco, San Michele della Polizia di Stato, San Matteo della Guardia di Finanza."
  },
  {
    id: "ARM-0013", argomento: "ricorrenze", livello: 2,
    testo: "In quale giorno si celebra la Virgo Fidelis, patrona dei Carabinieri?",
    opzioni: ["5 giugno", "13 luglio", "21 novembre", "8 dicembre"],
    esatta: 2,
    spiegazione: "La ricorrenza fu fissata al 21 novembre, festa della Presentazione di Maria al Tempio."
  },
  {
    id: "ARM-0014", argomento: "ricorrenze", livello: 3,
    testo: "Quale Papa proclamò la Virgo Fidelis patrona dell'Arma dei Carabinieri nel 1949?",
    opzioni: ["Paolo VI", "Giovanni XXIII", "Pio XI", "Pio XII"],
    esatta: 3,
    spiegazione: "Pio XII, nel 1949, affidò i Carabinieri alla protezione della Virgo Fidelis."
  },
  {
    id: "ARM-0015", argomento: "simboli", livello: 1,
    testo: "Qual è il motto dell'Arma dei Carabinieri?",
    opzioni: ["Fedeli alla Patria", "Nei secoli fedele", "Usque ad finem", "Sempre e ovunque"],
    esatta: 1,
    spiegazione: "«Nei secoli fedele» esprime la lealtà dell'Arma verso lo Stato e i cittadini."
  },
  {
    id: "ARM-0016", argomento: "simboli", livello: 1,
    testo: "Con quale soprannome è conosciuta l'Arma dei Carabinieri?",
    opzioni: ["La Benemerita", "La Fedelissima", "La Vigilante", "La Gloriosa"],
    esatta: 0,
    spiegazione: "Nella relazione di una commissione della Camera del 24 giugno 1864 l'Arma fu definita «veramente benemerita del Paese»: da allora «la Benemerita» è diventato il suo soprannome."
  },
  {
    id: "ARM-0017", argomento: "simboli", livello: 3,
    testo: "In quale anno l'Arma fu definita «benemerita del Paese» in una relazione della Camera dei deputati?",
    opzioni: ["1946", "1814", "1920", "1864"],
    esatta: 3,
    spiegazione: "La relazione della Commissione della Camera del 24 giugno 1864 la definì «veramente benemerita del Paese», pochi anni dopo l'Unità d'Italia."
  },
  {
    id: "ARM-0018", argomento: "simboli", livello: 2,
    testo: "Quale simbolo compare nel fregio dei Carabinieri?",
    opzioni: ["Una granata con la fiamma", "Un'ancora", "Una spada incrociata con un ramo d'ulivo", "Un'aquila con le ali aperte"],
    esatta: 0,
    spiegazione: "Il fregio è la «granata fiammeggiante», una bomba sferica da cui esce una fiamma."
  },
  {
    id: "ARM-0019", argomento: "simboli", livello: 2,
    testo: "Come si chiama il caratteristico cappello a due punte della grande uniforme dei Carabinieri?",
    opzioni: ["Basco", "Kepì", "Lucerna", "Elmetto"],
    esatta: 2,
    spiegazione: "La lucerna è il cappello a due punte (bicorno) con il pennacchio rosso e blu, usato nella grande uniforme speciale."
  },
  {
    id: "ARM-0020", argomento: "simboli", livello: 3,
    testo: "Il verso «Usi obbedir tacendo e tacendo morir», legato alla tradizione dell'Arma, è attribuito a:",
    opzioni: ["Alessandro Manzoni", "Gabriele D'Annunzio", "Costantino Nigra", "Giosuè Carducci"],
    esatta: 2,
    spiegazione: "Il verso è tratto da una poesia di Costantino Nigra, diplomatico e poeta piemontese, ed è diventato un motto storico dei Carabinieri."
  },
  {
    id: "ARM-0021", argomento: "storia", livello: 2,
    testo: "In quale guerra si svolse la famosa carica dei Carabinieri a Pastrengo?",
    opzioni: ["Nella Seconda guerra mondiale", "Nella guerra di Crimea", "Nella Prima guerra d'indipendenza", "Nella Prima guerra mondiale"],
    esatta: 2,
    spiegazione: "La carica di Pastrengo avvenne il 30 aprile 1848, durante la Prima guerra d'indipendenza contro l'Austria."
  },
  {
    id: "ARM-0022", argomento: "storia", livello: 3,
    testo: "In quale data avvenne la carica dei Carabinieri a Pastrengo?",
    opzioni: ["5 giugno 1920", "13 luglio 1814", "24 maggio 1915", "30 aprile 1848"],
    esatta: 3,
    spiegazione: "Il 30 aprile 1848 tre squadroni di Carabinieri caricarono gli austriaci per proteggere il re Carlo Alberto, che si era spinto troppo avanti."
  },
  {
    id: "ARM-0023", argomento: "storia", livello: 2,
    testo: "Chi era il re che i Carabinieri protessero durante la carica di Pastrengo?",
    opzioni: ["Carlo Alberto", "Vittorio Emanuele I", "Vittorio Emanuele III", "Umberto I"],
    esatta: 0,
    spiegazione: "Nel 1848 regnava Carlo Alberto, che guidava l'esercito sardo nella Prima guerra d'indipendenza."
  },
  {
    id: "ARM-0024", argomento: "storia", livello: 2,
    testo: "Nel 1861, con la nascita del Regno d'Italia, i Carabinieri Reali divennero:",
    opzioni: ["un reparto della Marina", "un corpo di polizia civile", "la prima Arma dell'Esercito italiano", "una forza armata autonoma"],
    esatta: 2,
    spiegazione: "Con l'Unità i Carabinieri diventarono la prima Arma dell'Esercito italiano. L'autonomia come Forza Armata arrivò solo nel 2000."
  },
  {
    id: "ARM-0025", argomento: "storia", livello: 3,
    testo: "In quale battaglia della Prima guerra mondiale si distinse il reggimento dei Carabinieri nel luglio 1915?",
    opzioni: ["Pastrengo", "Vittorio Veneto", "Podgora", "Caporetto"],
    esatta: 2,
    spiegazione: "Il 19 luglio 1915 il Reggimento Carabinieri assaltò le posizioni austriache sul Podgora, vicino a Gorizia, con gravissime perdite. Il suo nome è ricordato da uno dei Comandi Interregionali dell'Arma."
  },
  {
    id: "ARM-0026", argomento: "storia", livello: 2,
    testo: "Quale vicebrigadiere dei Carabinieri si sacrificò nel 1943 a Palidoro per salvare 22 ostaggi?",
    opzioni: ["Giovanni Falcone", "Carlo Alberto dalla Chiesa", "Salvo D'Acquisto", "Emanuele Basile"],
    esatta: 2,
    spiegazione: "Il 23 settembre 1943 Salvo D'Acquisto si accusò di un fatto che non aveva commesso e fu fucilato dai tedeschi al posto di 22 civili. Ebbe la Medaglia d'oro al valor militare."
  },
  {
    id: "ARM-0027", argomento: "storia", livello: 2,
    testo: "In quale località si sacrificò Salvo D'Acquisto il 23 settembre 1943?",
    opzioni: ["Podgora, vicino a Gorizia", "Palidoro, vicino a Roma", "Culqualber, in Etiopia", "Pastrengo, vicino a Verona"],
    esatta: 1,
    spiegazione: "Salvo D'Acquisto fu fucilato presso la Torre di Palidoro, nel territorio dell'attuale comune di Fiumicino."
  },
  {
    id: "ARM-0028", argomento: "storia", livello: 2,
    testo: "Dopo il referendum del 1946, come cambiò il nome dei Carabinieri?",
    opzioni: ["Diventarono Polizia di Stato", "Diventarono Guardia Nazionale Repubblicana", "Persero l'aggettivo «Reali» e diventarono Arma dei Carabinieri", "Non cambiò nulla"],
    esatta: 2,
    spiegazione: "Con la nascita della Repubblica cadde il riferimento al re: da allora il nome è Arma dei Carabinieri."
  },
  {
    id: "ARM-0029", argomento: "storia", livello: 3,
    testo: "Quale generale dei Carabinieri, Prefetto di Palermo, fu ucciso dalla mafia nel 1982?",
    opzioni: ["Giuseppe Thaon di Revel", "Salvo D'Acquisto", "Carlo Alberto dalla Chiesa", "Alessandro Negri di Sanfront"],
    esatta: 2,
    spiegazione: "Il generale Carlo Alberto dalla Chiesa, che aveva guidato la lotta al terrorismo, fu ucciso a Palermo il 3 settembre 1982 insieme alla moglie e all'agente di scorta."
  },
  {
    id: "ARM-0030", argomento: "ordinamento", livello: 1,
    testo: "In quale anno l'Arma dei Carabinieri è diventata una Forza Armata autonoma?",
    opzioni: ["2000", "1861", "2017", "1946"],
    esatta: 0,
    spiegazione: "Con la legge delega n. 78 del 2000 e il decreto legislativo n. 297 del 2000 l'Arma è diventata la quarta Forza Armata, accanto a Esercito, Marina e Aeronautica."
  },
  {
    id: "ARM-0031", argomento: "ordinamento", livello: 1,
    testo: "Quante sono le Forze Armate italiane, compresa l'Arma dei Carabinieri?",
    opzioni: ["Quattro", "Due", "Cinque", "Tre"],
    esatta: 0,
    spiegazione: "Le Forze Armate sono Esercito, Marina Militare, Aeronautica Militare e Arma dei Carabinieri."
  },
  {
    id: "ARM-0032", argomento: "ordinamento", livello: 2,
    testo: "Come Forza Armata, da quale Ministro dipende l'Arma dei Carabinieri?",
    opzioni: ["Dal Ministro dell'Economia", "Dal Ministro dell'Interno", "Dal Ministro della Giustizia", "Dal Ministro della Difesa"],
    esatta: 3,
    spiegazione: "Per i compiti militari l'Arma dipende dal Ministro della Difesa, tramite il Capo di Stato Maggiore della Difesa."
  },
  {
    id: "ARM-0033", argomento: "ordinamento", livello: 2,
    testo: "Per i compiti di ordine e sicurezza pubblica, da quale Ministro dipende funzionalmente l'Arma?",
    opzioni: ["Dal Ministro dell'Interno", "Dal Ministro della Difesa", "Dal Ministro della Salute", "Dal Presidente della Repubblica"],
    esatta: 0,
    spiegazione: "Quando svolge compiti di ordine e sicurezza pubblica, l'Arma dipende funzionalmente dal Ministro dell'Interno, che è l'autorità nazionale di pubblica sicurezza."
  },
  {
    id: "ARM-0034", argomento: "ordinamento", livello: 2,
    testo: "Dove ha sede il Comando Generale dell'Arma dei Carabinieri?",
    opzioni: ["A Torino", "A Firenze", "A Roma", "A Milano"],
    esatta: 2,
    spiegazione: "Il Comando Generale, vertice dell'Arma, ha sede a Roma."
  },
  {
    id: "ARM-0035", argomento: "ordinamento", livello: 3,
    testo: "Quale grado ha il Comandante Generale dell'Arma dei Carabinieri?",
    opzioni: ["Generale di Brigata", "Colonnello", "Generale di Corpo d'Armata", "Ammiraglio"],
    esatta: 2,
    spiegazione: "Il Comandante Generale è scelto tra i Generali di Corpo d'Armata dell'Arma."
  },
  {
    id: "ARM-0036", argomento: "ordinamento", livello: 1,
    testo: "Quale organizzazione costituisce la struttura portante dell'Arma e impiega la maggior parte del personale?",
    opzioni: ["L'organizzazione centrale", "L'organizzazione addestrativa", "L'organizzazione territoriale", "L'organizzazione mobile e speciale"],
    esatta: 2,
    spiegazione: "L'organizzazione territoriale, con le Stazioni diffuse in tutta Italia, impiega oltre l'80% del personale ed è a diretto contatto con i cittadini."
  },
  {
    id: "ARM-0037", argomento: "ordinamento", livello: 1,
    testo: "Qual è il reparto di base dell'organizzazione territoriale, il più vicino ai cittadini?",
    opzioni: ["Il Comando Interregionale", "La Stazione", "La Legione", "Il Reggimento"],
    esatta: 1,
    spiegazione: "Le Stazioni sono migliaia, presenti anche nei comuni più piccoli: sono il primo punto di contatto tra l'Arma e i cittadini."
  },
  {
    id: "ARM-0038", argomento: "ordinamento", livello: 2,
    testo: "Qual è l'ordine corretto dei comandi territoriali, dal più grande al più piccolo?",
    opzioni: ["Stazione, Compagnia, Comando Provinciale, Comando Legione", "Comando Provinciale, Comando Legione, Stazione, Compagnia", "Comando Legione, Comando Provinciale, Compagnia, Stazione", "Compagnia, Comando Legione, Stazione, Comando Provinciale"],
    esatta: 2,
    spiegazione: "Sopra le Legioni ci sono i Comandi Interregionali e, al vertice, il Comando Generale."
  },
  {
    id: "ARM-0039", argomento: "ordinamento", livello: 3,
    testo: "Quale di queste NON è una delle organizzazioni in cui è articolata l'Arma?",
    opzioni: ["Organizzazione territoriale", "Organizzazione mobile e speciale", "Organizzazione per la tutela forestale, ambientale e agroalimentare", "Organizzazione navale"],
    esatta: 3,
    spiegazione: "L'Arma è articolata in organizzazione centrale, addestrativa, territoriale, mobile e speciale e per la tutela forestale, ambientale e agroalimentare. Non esiste un'organizzazione navale."
  },
  {
    id: "ARM-0040", argomento: "ordinamento", livello: 2,
    testo: "Da quale anno il Corpo Forestale dello Stato fa parte dell'Arma dei Carabinieri?",
    opzioni: ["2000", "2017", "1946", "2010"],
    esatta: 1,
    spiegazione: "Con il decreto legislativo n. 177 del 2016 il Corpo Forestale è stato assorbito nell'Arma dal 1° gennaio 2017: oggi ci sono i Carabinieri Forestali."
  },
  {
    id: "ARM-0041", argomento: "ordinamento", livello: 2,
    testo: "Oltre ai compiti di polizia, l'Arma svolge per le altre Forze Armate funzioni di:",
    opzioni: ["difesa delle coste", "polizia militare", "controllo del traffico aereo", "soccorso alpino"],
    esatta: 1,
    spiegazione: "L'Arma esercita la polizia militare presso le Forze Armate, anche nelle missioni all'estero."
  },
  {
    id: "ARM-0042", argomento: "ordinamento", livello: 2,
    testo: "Quale numero di emergenza, storicamente legato ai Carabinieri, è oggi il Numero unico di emergenza europeo?",
    opzioni: ["112", "115", "118", "113"],
    esatta: 0,
    spiegazione: "Il 112 era il pronto intervento dei Carabinieri ed è diventato il Numero unico di emergenza europeo. Il 113 è della Polizia di Stato, il 115 dei Vigili del Fuoco, il 118 del soccorso sanitario."
  },
  {
    id: "ARM-0043", argomento: "ruoli e gradi", livello: 1,
    testo: "In quale ruolo entrano i vincitori del concorso per Allievi Carabinieri?",
    opzioni: ["Nel ruolo Sovrintendenti", "Nel ruolo Appuntati e Carabinieri", "Nel ruolo Ispettori", "Nel ruolo Ufficiali"],
    esatta: 1,
    spiegazione: "Il concorso per Allievi Carabinieri recluta personale per il ruolo Appuntati e Carabinieri, il primo livello della carriera."
  },
  {
    id: "ARM-0044", argomento: "ruoli e gradi", livello: 2,
    testo: "A quale ruolo appartengono i Marescialli dei Carabinieri?",
    opzioni: ["Al ruolo Ufficiali", "Al ruolo Appuntati e Carabinieri", "Al ruolo Ispettori", "Al ruolo Sovrintendenti"],
    esatta: 2,
    spiegazione: "I ruoli sono Ufficiali, Ispettori (Marescialli), Sovrintendenti (Brigadieri) e Appuntati e Carabinieri."
  },
  {
    id: "ARM-0045", argomento: "ruoli e gradi", livello: 2,
    testo: "Quale grado viene subito dopo quello di carabiniere?",
    opzioni: ["Brigadiere", "Appuntato", "Carabiniere scelto", "Maresciallo"],
    esatta: 2,
    spiegazione: "Nel ruolo Appuntati e Carabinieri la progressione è: carabiniere, carabiniere scelto, appuntato, appuntato scelto."
  },
  {
    id: "ARM-0046", argomento: "ruoli e gradi", livello: 3,
    testo: "Il grado di brigadiere appartiene al ruolo:",
    opzioni: ["Ufficiali", "Sovrintendenti", "Appuntati e Carabinieri", "Ispettori"],
    esatta: 1,
    spiegazione: "Il ruolo Sovrintendenti comprende vicebrigadiere, brigadiere e brigadiere capo."
  },
  {
    id: "ARM-0047", argomento: "formazione", livello: 3,
    testo: "In quale città ha sede la Scuola Marescialli e Brigadieri dei Carabinieri?",
    opzioni: ["Roma", "Torino", "Firenze", "Napoli"],
    esatta: 2,
    spiegazione: "La Scuola Marescialli e Brigadieri ha sede a Firenze. La Scuola Ufficiali Carabinieri è invece a Roma."
  },
  {
    id: "ARM-0048", argomento: "formazione", livello: 3,
    testo: "Dove frequentano i primi due anni di formazione i futuri Ufficiali dei Carabinieri?",
    opzioni: ["Alla Scuola Ufficiali di Firenze", "All'Accademia Navale di Livorno", "All'Accademia Militare di Modena", "Alla Scuola Militare Nunziatella"],
    esatta: 2,
    spiegazione: "Gli allievi ufficiali dell'Arma frequentano il biennio all'Accademia Militare di Modena e poi la Scuola Ufficiali Carabinieri a Roma."
  },
  {
    id: "ARM-0049", argomento: "reparti speciali", livello: 2,
    testo: "Qual è il compito principale del Reggimento Corazzieri?",
    opzioni: ["Proteggere i boschi e i parchi", "Fare da guardia d'onore e di sicurezza al Presidente della Repubblica", "Controllare la qualità degli alimenti", "Combattere la criminalità organizzata"],
    esatta: 1,
    spiegazione: "I Corazzieri, scelti anche per la statura, prestano servizio al Quirinale e accompagnano il Presidente della Repubblica nelle cerimonie."
  },
  {
    id: "ARM-0050", argomento: "reparti speciali", livello: 2,
    testo: "Di che cosa si occupano i NAS dei Carabinieri?",
    opzioni: ["Della tutela della salute, per esempio controlli su alimenti, farmaci e strutture sanitarie", "Della lotta al terrorismo internazionale", "Della sicurezza stradale in autostrada", "Della tutela del patrimonio culturale"],
    esatta: 0,
    spiegazione: "I NAS (Nuclei Antisofisticazioni e Sanità) fanno parte del Comando per la tutela della salute, che dipende funzionalmente dal Ministro della Salute."
  },

  // ===== Blocco 2 (ARM-0051 – ARM-0109) =====
  {
    id: "ARM-0051", argomento: "reparti speciali", livello: 2,
    testo: "Quale reparto dell'Arma è specializzato nelle operazioni antiterrorismo e nella liberazione di ostaggi?",
    opzioni: ["Il GIS, Gruppo di Intervento Speciale", "Il NAS, Nucleo Antisofisticazioni e Sanità", "Il TPC, Tutela Patrimonio Culturale", "Il NOE, Nucleo Operativo Ecologico"],
    esatta: 0,
    spiegazione: "Il GIS interviene nelle situazioni ad alto rischio: terrorismo, sequestri, ostaggi. Gli altri reparti si occupano di ambiente, salute e beni culturali."
  },
  {
    id: "ARM-0052", argomento: "reparti speciali", livello: 3,
    testo: "In quale anno fu costituito il GIS, il Gruppo di Intervento Speciale dei Carabinieri?",
    opzioni: ["1990", "1978", "2000", "1962"],
    esatta: 1,
    spiegazione: "Il GIS nacque nel 1978, negli anni del terrorismo. Il 1962 è l'anno dei NAS, il 1990 quello del ROS."
  },
  {
    id: "ARM-0053", argomento: "reparti speciali", livello: 2,
    testo: "Di che cosa si occupa principalmente il ROS dei Carabinieri?",
    opzioni: ["Delle indagini su criminalità organizzata ed eversione", "Della ricerca e del soccorso delle persone disperse in montagna", "Della scorta al Presidente della Repubblica", "Dei controlli su alimenti, farmaci e strutture sanitarie"],
    esatta: 0,
    spiegazione: "Il Raggruppamento Operativo Speciale svolge indagini contro mafia, terrorismo ed eversione su tutto il territorio nazionale."
  },
  {
    id: "ARM-0054", argomento: "reparti speciali", livello: 3,
    testo: "In quale anno fu istituito il ROS, Raggruppamento Operativo Speciale dei Carabinieri?",
    opzioni: ["1978", "1814", "2017", "1990"],
    esatta: 3,
    spiegazione: "Il ROS fu creato nel 1990 per concentrare le indagini più complesse su criminalità organizzata e terrorismo."
  },
  {
    id: "ARM-0055", argomento: "reparti speciali", livello: 1,
    testo: "Di quali reati si occupa il NOE, Nucleo Operativo Ecologico dei Carabinieri?",
    opzioni: ["Dei reati informatici, come le truffe online e gli accessi abusivi", "Dei furti di opere d'arte", "Delle frodi fiscali e dell'evasione delle imposte sui redditi", "Dei reati contro l'ambiente, come lo smaltimento illegale dei rifiuti"],
    esatta: 3,
    spiegazione: "Il NOE lavora con il Ministero dell'Ambiente contro inquinamento, discariche abusive e traffico illecito di rifiuti."
  },
  {
    id: "ARM-0056", argomento: "reparti speciali", livello: 1,
    testo: "Quale reparto dei Carabinieri recupera le opere d'arte rubate?",
    opzioni: ["Il Reggimento Corazzieri", "Il Comando per la Tutela del Patrimonio Culturale", "Il Nucleo Operativo Ecologico per l'ambiente", "Il Gruppo di Intervento Speciale antiterrorismo"],
    esatta: 1,
    spiegazione: "Il Comando TPC indaga su furti, scavi clandestini e falsi d'arte, e gestisce una grande banca dati dei beni culturali rubati."
  },
  {
    id: "ARM-0057", argomento: "reparti speciali", livello: 3,
    testo: "In quale anno fu istituito il reparto dei Carabinieri per la tutela del patrimonio culturale?",
    opzioni: ["2003", "1946", "1990", "1969"],
    esatta: 3,
    spiegazione: "Il reparto nacque il 3 maggio 1969, un anno prima della Convenzione UNESCO del 1970 contro il traffico illecito di beni culturali. Oggi si chiama Comando Carabinieri per la Tutela del Patrimonio Culturale."
  },
  {
    id: "ARM-0058", argomento: "reparti speciali", livello: 3,
    testo: "In quale anno furono istituiti i NAS, i Nuclei Antisofisticazioni e Sanità dei Carabinieri?",
    opzioni: ["1969", "1978", "1990", "1962"],
    esatta: 3,
    spiegazione: "I NAS furono istituiti il 15 ottobre 1962 per controllare la sicurezza di alimenti, farmaci e strutture sanitarie; oggi fanno parte del Comando Carabinieri per la Tutela della Salute."
  },
  {
    id: "ARM-0059", argomento: "reparti speciali", livello: 1,
    testo: "Di che cosa si occupano i RIS dei Carabinieri?",
    opzioni: ["Della sorveglianza delle coste e dei porti turistici", "Della riscossione delle multe", "Delle analisi scientifiche sulle prove, come DNA e impronte", "Della guardia d'onore al Quirinale durante le cerimonie"],
    esatta: 2,
    spiegazione: "I Reparti Investigazioni Scientifiche analizzano le tracce raccolte sulla scena del crimine con metodi di laboratorio."
  },
  {
    id: "ARM-0060", argomento: "reparti speciali", livello: 2,
    testo: "Come si chiama il reggimento di paracadutisti dei Carabinieri?",
    opzioni: ["Reggimento «Lagunari Serenissima»", "1° Reggimento Carabinieri Paracadutisti «Tuscania»", "Reggimento paracadutisti «Folgore» dell'Esercito", "Reggimento d'assalto «San Marco» della Marina"],
    esatta: 1,
    spiegazione: "Il «Tuscania» è il reparto paracadutisti dell'Arma. La «Folgore» è una brigata dell'Esercito, il «San Marco» appartiene alla Marina e i Lagunari sono un reggimento dell'Esercito."
  },
  {
    id: "ARM-0061", argomento: "reparti speciali", livello: 3,
    testo: "In quale città ha sede il 1° Reggimento Carabinieri Paracadutisti «Tuscania»?",
    opzioni: ["Livorno", "Vicenza", "Torino", "Pisa"],
    esatta: 0,
    spiegazione: "Il «Tuscania» ha sede a Livorno, dove si trova anche il GIS."
  },
  {
    id: "ARM-0062", argomento: "reparti speciali", livello: 1,
    testo: "In quale palazzo prestano servizio i Corazzieri, guardia d'onore del Presidente della Repubblica?",
    opzioni: ["Il Palazzo del Quirinale", "Palazzo Chigi", "Palazzo Madama", "Palazzo Montecitorio"],
    esatta: 0,
    spiegazione: "Il Quirinale è la residenza del Presidente della Repubblica. Palazzo Chigi è la sede del Governo, Madama del Senato, Montecitorio della Camera."
  },
  {
    id: "ARM-0063", argomento: "reparti speciali", livello: 2,
    testo: "Come si chiamano gli squadroni eliportati dei Carabinieri che operano nelle zone impervie di Calabria, Sardegna e Sicilia?",
    opzioni: ["Corazzieri", "Alpini", "Lancieri", "Cacciatori"],
    esatta: 3,
    spiegazione: "Gli Squadroni eliportati Cacciatori cercano latitanti e covi in montagna e nei boschi, spesso arrivando in elicottero."
  },
  {
    id: "ARM-0064", argomento: "reparti speciali", livello: 2,
    testo: "Con quale amministrazione collabora il Comando Carabinieri per la Tutela del Lavoro?",
    opzioni: ["Con l'Agenzia delle Dogane, contro il contrabbando e i traffici illeciti", "Con l'Ispettorato del lavoro, contro lavoro nero e violazioni sulla sicurezza", "Con l'ENAC, per i controlli negli aeroporti", "Con il Ministero della Cultura, contro i furti e i falsi d'arte"],
    esatta: 1,
    spiegazione: "I carabinieri del lavoro controllano le aziende insieme agli ispettori: lavoro irregolare, caporalato e sicurezza nei luoghi di lavoro."
  },
  {
    id: "ARM-0065", argomento: "reparti speciali", livello: 2,
    testo: "Come si chiama il comando che riunisce i Carabinieri Forestali?",
    opzioni: ["Comando Unità Mobili e Specializzate «Palidoro»", "Comando Unità Forestali, Ambientali e Agroalimentari", "Comando delle Scuole dell'Arma dei Carabinieri", "Comando Generale"],
    esatta: 1,
    spiegazione: "Il CUFA guida i Carabinieri Forestali, nati dall'assorbimento del Corpo Forestale dello Stato nel 2017."
  },
  {
    id: "ARM-0066", argomento: "reparti speciali", livello: 1,
    testo: "Che cosa proteggono soprattutto i Carabinieri Forestali?",
    opzioni: ["Porti, aeroporti e stazioni ferroviarie", "Boschi, parchi nazionali e biodiversità", "Ambasciate straniere", "Banche, uffici postali e portavalori"],
    esatta: 1,
    spiegazione: "I Forestali vigilano sul patrimonio naturale: aree protette, specie animali e vegetali, filiera agroalimentare."
  },
  {
    id: "ARM-0067", argomento: "reparti speciali", livello: 3,
    testo: "Dopo l'assorbimento del Corpo Forestale nel 2017, a chi è affidato principalmente lo spegnimento degli incendi boschivi?",
    opzioni: ["Ai Vigili del Fuoco", "All'Esercito", "Alla Protezione Civile regionale", "Ai Carabinieri Forestali"],
    esatta: 0,
    spiegazione: "Con la riforma del 2016 lo spegnimento degli incendi boschivi è passato ai Vigili del Fuoco; i Carabinieri Forestali indagano sulle cause e sui responsabili."
  },
  {
    id: "ARM-0068", argomento: "reparti speciali", livello: 2,
    testo: "Quali reparti dell'Arma intervengono di solito per l'ordine pubblico negli stadi e durante le grandi manifestazioni?",
    opzioni: ["I Nuclei Antisofisticazioni e Sanità", "Le Stazioni dei piccoli comuni di montagna", "Il Reggimento Corazzieri", "I Battaglioni e i Reggimenti mobili"],
    esatta: 3,
    spiegazione: "I reparti mobili sono addestrati per l'ordine pubblico e vengono inviati dove serve un gran numero di militari."
  },
  {
    id: "ARM-0069", argomento: "reparti speciali", livello: 3,
    testo: "Quale reparto dell'Arma esegue il Carosello storico a cavallo?",
    opzioni: ["Il 4° Reggimento Carabinieri a cavallo", "Lo Squadrone Cacciatori di Sardegna", "Il Reggimento Corazzieri del Quirinale", "Il 1° Reggimento paracadutisti «Tuscania»"],
    esatta: 0,
    spiegazione: "Il Carosello storico, con le cariche in uniforme d'epoca, è eseguito dal 4° Reggimento Carabinieri a cavallo di Roma."
  },
  {
    id: "ARM-0070", argomento: "ordinamento", livello: 3,
    testo: "Quanti sono i Comandi Interregionali dell'Arma dei Carabinieri?",
    opzioni: ["Venti", "Cinque", "Tre", "Dieci"],
    esatta: 1,
    spiegazione: "Sono cinque: Pastrengo (Milano), Vittorio Veneto (Padova), Podgora (Roma), Ogaden (Napoli) e Culqualber (Messina). I nomi ricordano luoghi di battaglie e campagne in cui si distinse l'Arma."
  },
  {
    id: "ARM-0071", argomento: "ordinamento", livello: 3,
    testo: "In quale città ha sede il Comando Interregionale Carabinieri «Podgora»?",
    opzioni: ["Messina", "Milano", "Roma", "Napoli"],
    esatta: 2,
    spiegazione: "Il «Podgora» ha sede a Roma. Pastrengo è a Milano, Ogaden a Napoli, Culqualber a Messina, Vittorio Veneto a Padova."
  },
  {
    id: "ARM-0072", argomento: "ordinamento", livello: 2,
    testo: "A quale territorio corrisponde di norma una Legione Carabinieri?",
    opzioni: ["A un quartiere", "A una provincia", "A un comune", "A una regione"],
    esatta: 3,
    spiegazione: "Le Legioni coordinano i Comandi Provinciali di una regione, per esempio la Legione Carabinieri «Lazio»."
  },
  {
    id: "ARM-0073", argomento: "ordinamento", livello: 1,
    testo: "Quanti Comandi Provinciali Carabinieri ci sono, di norma, in ogni provincia?",
    opzioni: ["Nessuno", "Uno", "Uno ogni comune", "Tre"],
    esatta: 1,
    spiegazione: "Ogni provincia ha il suo Comando Provinciale, da cui dipendono le Compagnie e le Stazioni del territorio."
  },
  {
    id: "ARM-0074", argomento: "ordinamento", livello: 1,
    testo: "Che cosa raggruppa una Compagnia Carabinieri?",
    opzioni: ["Più Comandi Provinciali", "Più Comandi Interregionali", "Più Legioni", "Più Stazioni di una zona"],
    esatta: 3,
    spiegazione: "La Compagnia coordina le Stazioni di un'area della provincia ed è guidata di solito da un capitano."
  },
  {
    id: "ARM-0075", argomento: "ordinamento", livello: 3,
    testo: "Come si chiama il comando da cui dipendono i reparti mobili e i reparti specializzati dell'Arma?",
    opzioni: ["Comando delle Scuole dell'Arma dei Carabinieri", "Comando Unità Mobili e Specializzate «Palidoro»", "Comando Interregionale Carabinieri «Pastrengo»", "Comando Legione «Lazio»"],
    esatta: 1,
    spiegazione: "Il CUMS «Palidoro», con sede a Roma, guida la Divisione Unità Mobili, la Divisione Unità Specializzate e il ROS."
  },
  {
    id: "ARM-0076", argomento: "ordinamento", livello: 2,
    testo: "Da quale comando dipendono le scuole in cui si formano i carabinieri?",
    opzioni: ["Dal Comando Interregionale Carabinieri «Ogaden»", "Dal Comando delle Scuole dell'Arma dei Carabinieri", "Dal Ministero dell'Istruzione", "Dal Comando Unità Forestali, Ambientali e Agroalimentari"],
    esatta: 1,
    spiegazione: "L'organizzazione addestrativa fa capo al Comando delle Scuole, che coordina scuole allievi, Scuola Marescialli e Scuola Ufficiali."
  },
  {
    id: "ARM-0077", argomento: "ordinamento", livello: 2,
    testo: "A quale organizzazione dell'Arma appartiene il Comando Generale?",
    opzioni: ["All'organizzazione centrale", "All'organizzazione addestrativa", "All'organizzazione territoriale", "All'organizzazione mobile e speciale"],
    esatta: 0,
    spiegazione: "L'organizzazione centrale comprende il Comando Generale, che dirige e coordina tutta l'Arma."
  },
  {
    id: "ARM-0078", argomento: "ordinamento", livello: 3,
    testo: "Quale testo raccoglie le norme sull'ordinamento delle Forze Armate, compresa l'Arma dei Carabinieri?",
    opzioni: ["Il Codice della strada", "Il Codice penale militare di pace del 1941", "Il Testo unico delle leggi di pubblica sicurezza (1931)", "Il Codice dell'ordinamento militare (d.lgs. 66/2010)"],
    esatta: 3,
    spiegazione: "Il Codice dell'ordinamento militare del 2010 riunisce in un unico testo le regole su organizzazione, personale e compiti delle Forze Armate."
  },
  {
    id: "ARM-0079", argomento: "ordinamento", livello: 2,
    testo: "L'Arma dei Carabinieri è una forza di polizia a competenza:",
    opzioni: ["solo stradale", "solo militare", "solo economico-finanziaria", "generale"],
    esatta: 3,
    spiegazione: "L'Arma si occupa di tutti i tipi di reati e di sicurezza pubblica. La Guardia di Finanza è invece la polizia economico-finanziaria."
  },
  {
    id: "ARM-0080", argomento: "ordinamento", livello: 3,
    testo: "Quale legge del 1981 ha riordinato l'Amministrazione della pubblica sicurezza e il coordinamento delle forze di polizia?",
    opzioni: ["La legge n. 241 del 1990", "La legge n. 121 del 1981", "La legge n. 400 del 1988", "La legge n. 78 del 2000"],
    esatta: 1,
    spiegazione: "La legge 121/1981 ha creato la Polizia di Stato civile e ha regolato il coordinamento con Carabinieri e Guardia di Finanza. La 241/1990 riguarda il procedimento amministrativo, la 400/1988 il Governo."
  },
  {
    id: "ARM-0081", argomento: "ordinamento", livello: 2,
    testo: "Sotto la direzione di chi i Carabinieri svolgono le indagini di polizia giudiziaria?",
    opzioni: ["Dell'autorità giudiziaria, cioè del pubblico ministero", "Del Sindaco", "Del Presidente della Regione in cui avviene il reato", "Del Ministro della Difesa, tramite lo Stato Maggiore"],
    esatta: 0,
    spiegazione: "Quando indagano su un reato, i Carabinieri lavorano come polizia giudiziaria e rispondono al pubblico ministero."
  },
  {
    id: "ARM-0082", argomento: "ordinamento", livello: 3,
    testo: "Quale articolo della Costituzione stabilisce che l'autorità giudiziaria dispone direttamente della polizia giudiziaria?",
    opzioni: ["L'articolo 52", "L'articolo 109", "L'articolo 87", "L'articolo 1"],
    esatta: 1,
    spiegazione: "L'articolo 109 lega la polizia giudiziaria ai magistrati. L'articolo 52 riguarda la difesa della Patria, l'87 il Presidente della Repubblica."
  },
  {
    id: "ARM-0083", argomento: "ordinamento", livello: 2,
    testo: "Che cosa significa che l'Arma è una forza di polizia «a ordinamento militare»?",
    opzioni: ["Che dipende solo dalla NATO e opera esclusivamente nelle missioni all'estero", "Che si occupa solo di guerre all'estero", "Che il suo personale è militare e segue la disciplina militare, pur svolgendo compiti di polizia", "Che non può fare indagini sui reati, ma solo pattugliare le strade e i confini"],
    esatta: 2,
    spiegazione: "I carabinieri sono militari a tutti gli effetti, ma il loro lavoro quotidiano è soprattutto di polizia al servizio dei cittadini."
  },
  {
    id: "ARM-0084", argomento: "ordinamento", livello: 2,
    testo: "Perché si parla di «Arma» dei Carabinieri?",
    opzioni: ["Perché in origine erano una delle armi dell'Esercito, come fanteria e artiglieria", "Perché è l'abbreviazione di Armata, il nome del corpo fino al 1946", "Perché sono l'unica forza di polizia autorizzata a portare armi in servizio", "Perché il primo comandante si chiamava Arma"],
    esatta: 0,
    spiegazione: "Nell'Esercito le «armi» sono le grandi specialità: fanteria, cavalleria, artiglieria, genio. I Carabinieri ne erano la prima."
  },
  {
    id: "ARM-0085", argomento: "ruoli e gradi", livello: 2,
    testo: "Qual è il grado più alto del ruolo Appuntati e Carabinieri?",
    opzioni: ["Carabiniere scelto", "Maresciallo", "Brigadiere capo", "Appuntato scelto"],
    esatta: 3,
    spiegazione: "La progressione è carabiniere, carabiniere scelto, appuntato, appuntato scelto. Brigadiere capo e maresciallo appartengono ad altri ruoli."
  },
  {
    id: "ARM-0086", argomento: "ruoli e gradi", livello: 2,
    testo: "Qual è il primo grado del ruolo Sovrintendenti?",
    opzioni: ["Brigadiere capo", "Appuntato", "Maresciallo ordinario", "Vicebrigadiere"],
    esatta: 3,
    spiegazione: "Il ruolo Sovrintendenti comincia con il vicebrigadiere, poi brigadiere e brigadiere capo."
  },
  {
    id: "ARM-0087", argomento: "ruoli e gradi", livello: 3,
    testo: "Qual è il grado più alto del ruolo Ispettori?",
    opzioni: ["Brigadiere capo", "Maresciallo", "Luogotenente", "Sottotenente"],
    esatta: 2,
    spiegazione: "Nel ruolo Ispettori si va da maresciallo a maresciallo ordinario, maresciallo capo, maresciallo maggiore e infine luogotenente."
  },
  {
    id: "ARM-0088", argomento: "ruoli e gradi", livello: 1,
    testo: "Qual è il primo grado del ruolo Ufficiali?",
    opzioni: ["Colonnello", "Maresciallo", "Sottotenente", "Capitano"],
    esatta: 2,
    spiegazione: "La carriera da ufficiale comincia con il grado di sottotenente, poi tenente e capitano."
  },
  {
    id: "ARM-0089", argomento: "ruoli e gradi", livello: 1,
    testo: "Quale grado si trova tra capitano e tenente colonnello?",
    opzioni: ["Colonnello", "Tenente", "Generale di brigata", "Maggiore"],
    esatta: 3,
    spiegazione: "L'ordine è tenente, capitano, maggiore, tenente colonnello, colonnello."
  },
  {
    id: "ARM-0090", argomento: "ruoli e gradi", livello: 2,
    testo: "Qual è il primo grado degli ufficiali generali dell'Arma?",
    opzioni: ["Generale di brigata", "Generale di divisione", "Generale di corpo d'armata", "Colonnello"],
    esatta: 0,
    spiegazione: "Gli ufficiali generali sono, in ordine: generale di brigata, generale di divisione e generale di corpo d'armata."
  },
  {
    id: "ARM-0091", argomento: "ruoli e gradi", livello: 1,
    testo: "Per quanti anni si arruolano gli Allievi Carabinieri vincitori del concorso?",
    opzioni: ["Dieci", "Quattro, con la ferma quadriennale", "Per tutta la vita, fin dal primo giorno di corso", "Uno, con la ferma annuale rinnovabile"],
    esatta: 1,
    spiegazione: "Il concorso recluta allievi carabinieri in ferma quadriennale; al termine si può passare in servizio permanente."
  },
  {
    id: "ARM-0092", argomento: "ruoli e gradi", livello: 2,
    testo: "Chi comanda di solito una Stazione Carabinieri?",
    opzioni: ["Un colonnello", "Un carabiniere scelto", "Un generale", "Un maresciallo"],
    esatta: 3,
    spiegazione: "Le Stazioni sono guidate di norma da un ispettore, cioè un maresciallo; nelle più piccole può esserci un brigadiere."
  },
  {
    id: "ARM-0093", argomento: "simboli", livello: 3,
    testo: "In quale anno fu istituito il Museo Storico dell'Arma dei Carabinieri?",
    opzioni: ["2000", "1946", "1925", "1814"],
    esatta: 2,
    spiegazione: "Il Museo Storico fu istituito a Roma nel 1925 e inaugurato nella sede di piazza del Risorgimento il 6 giugno 1937."
  },
  {
    id: "ARM-0094", argomento: "simboli", livello: 3,
    testo: "Quale scultore realizzò il Monumento al Carabiniere dei Giardini Reali di Torino?",
    opzioni: ["Arturo Martini", "Antonio Canova", "Gian Lorenzo Bernini", "Edoardo Rubino"],
    esatta: 3,
    spiegazione: "Il Monumento Nazionale al Carabiniere, iniziato nel 1928 e inaugurato nel 1933, è opera dello scultore torinese Edoardo Rubino."
  },
  {
    id: "ARM-0095", argomento: "storia", livello: 3,
    testo: "In quale Paese si trova Culqualber, dove i Carabinieri combatterono eroicamente nel 1941?",
    opzioni: ["Etiopia", "Albania", "Russia", "Libia"],
    esatta: 0,
    spiegazione: "La battaglia di Culqualber, nell'Africa Orientale, valse alla Bandiera dell'Arma una Medaglia d'oro al valor militare."
  },
  {
    id: "ARM-0096", argomento: "storia", livello: 1,
    testo: "In quale Paese si trovava la base italiana colpita dall'attentato di Nassiriya del 2003?",
    opzioni: ["Iraq", "Libano", "Kosovo", "Afghanistan"],
    esatta: 0,
    spiegazione: "La base «Maestrale» dei Carabinieri a Nassiriya, in Iraq, fu colpita da un camion carico di esplosivo."
  },
  {
    id: "ARM-0097", argomento: "storia", livello: 2,
    testo: "In quale data avvenne l'attentato di Nassiriya contro la base dei Carabinieri?",
    opzioni: ["5 giugno 1920", "12 novembre 2003", "11 settembre 2001", "23 settembre 1943"],
    esatta: 1,
    spiegazione: "Il 12 novembre 2003 un attacco suicida colpì la base italiana in Iraq."
  },
  {
    id: "ARM-0098", argomento: "storia", livello: 3,
    testo: "Quanti carabinieri morirono nell'attentato di Nassiriya del 12 novembre 2003?",
    opzioni: ["22", "19", "5", "12"],
    esatta: 3,
    spiegazione: "Le vittime italiane furono 19: 12 carabinieri, 5 militari dell'Esercito e 2 civili."
  },
  {
    id: "ARM-0099", argomento: "ricorrenze", livello: 2,
    testo: "Che cosa si ricorda in Italia ogni 12 novembre?",
    opzioni: ["La festa delle Forze Armate e dell'Unità nazionale", "La fondazione dell'Arma dei Carabinieri Reali, avvenuta nel 1814", "La patrona dei Carabinieri", "I caduti militari e civili nelle missioni internazionali di pace"],
    esatta: 3,
    spiegazione: "La data, scelta in memoria di Nassiriya, è la Giornata del ricordo dei caduti nelle missioni internazionali per la pace."
  },
  {
    id: "ARM-0100", argomento: "ricorrenze", livello: 1,
    testo: "Che cosa ricorda il 13 luglio per l'Arma dei Carabinieri?",
    opzioni: ["La nascita della Repubblica con il referendum", "La festa della patrona", "La carica di Pastrengo durante la guerra d'indipendenza", "L'anniversario della fondazione, avvenuta nel 1814"],
    esatta: 3,
    spiegazione: "Il 13 luglio 1814 furono firmate le Regie Patenti. La Festa dell'Arma si celebra invece il 5 giugno."
  },
  {
    id: "ARM-0101", argomento: "simboli", livello: 3,
    testo: "In quale città si trova il Monumento al Carabiniere dei Giardini Reali?",
    opzioni: ["Torino", "Roma", "Firenze", "Napoli"],
    esatta: 0,
    spiegazione: "Il monumento sorge a Torino, la città dove nacquero i Carabinieri Reali nel 1814."
  },
  {
    id: "ARM-0102", argomento: "simboli", livello: 2,
    testo: "Dove si trova il Museo Storico dell'Arma dei Carabinieri?",
    opzioni: ["A Firenze, in piazza della Signoria", "A Roma, in piazza del Risorgimento", "A Torino, in piazza Castello", "A Milano, in piazza del Duomo"],
    esatta: 1,
    spiegazione: "Il Museo Storico, vicino al Vaticano, conserva uniformi, armi e documenti dalla fondazione a oggi."
  },
  {
    id: "ARM-0103", argomento: "simboli", livello: 2,
    testo: "Come si chiama la rivista dell'Arma curata dalla Scuola Ufficiali Carabinieri per l'aggiornamento professionale?",
    opzioni: ["Polizia Moderna", "Fiamme Gialle", "Rivista Militare", "Rassegna dell'Arma dei Carabinieri"],
    esatta: 3,
    spiegazione: "La «Rassegna dell'Arma dei Carabinieri» è curata dalla Scuola Ufficiali. «Fiamme Gialle» è della Guardia di Finanza, «Polizia Moderna» della Polizia di Stato, la «Rivista Militare» dell'Esercito."
  },
  {
    id: "ARM-0104", argomento: "simboli", livello: 3,
    testo: "Qual è la marcia d'ordinanza dell'Arma dei Carabinieri?",
    opzioni: ["Flik Flok", "La Fedelissima", "La leggenda del Piave", "Il Canto degli Italiani"],
    esatta: 1,
    spiegazione: "«La Fedelissima» è la marcia dell'Arma. Il «Canto degli Italiani» è l'inno nazionale, «Flik Flok» la marcia dei Bersaglieri."
  },
  {
    id: "ARM-0105", argomento: "simboli", livello: 2,
    testo: "Di quali colori è il pennacchio della lucerna dei Carabinieri?",
    opzioni: ["Bianco e azzurro", "Rosso e blu", "Giallo e nero", "Verde e bianco"],
    esatta: 1,
    spiegazione: "Il pennacchio rosso e blu della lucerna è uno dei simboli più riconoscibili della grande uniforme."
  },
  {
    id: "ARM-0106", argomento: "simboli", livello: 2,
    testo: "Come si chiamano i fregi d'argento sul colletto della divisa dei Carabinieri?",
    opzioni: ["Alamari", "Spalline", "Galloni", "Mostrine verdi"],
    esatta: 0,
    spiegazione: "Gli alamari d'argento sul bavero sono il segno distintivo dei Carabinieri."
  },
  {
    id: "ARM-0107", argomento: "simboli", livello: 1,
    testo: "Di che colore è la banda sui pantaloni della divisa dei Carabinieri?",
    opzioni: ["Rossa", "Bianca", "Verde", "Gialla"],
    esatta: 0,
    spiegazione: "La banda rossa sui pantaloni neri è tipica della divisa dei Carabinieri."
  },
  {
    id: "ARM-0108", argomento: "storia", livello: 3,
    testo: "In quale città ha sede la Forza di Gendarmeria Europea (EUROGENDFOR), di cui fa parte l'Arma?",
    opzioni: ["Parigi", "Bruxelles", "Madrid", "Vicenza"],
    esatta: 3,
    spiegazione: "La Forza di Gendarmeria Europea riunisce forze di polizia a ordinamento militare di diversi Paesi europei e ha il suo quartier generale a Vicenza."
  },
  {
    id: "ARM-0109", argomento: "storia", livello: 3,
    testo: "Che cosa fa il CoESPU, il centro dei Carabinieri con sede a Vicenza?",
    opzioni: ["Seleziona e addestra i Corazzieri del Quirinale", "Addestra le forze di polizia di altri Paesi per le missioni di pace", "Gestisce il numero di emergenza 112", "Restaura e cataloga le opere d'arte recuperate dai furti"],
    esatta: 1,
    spiegazione: "Il Centro di eccellenza per le unità di polizia di stabilità forma poliziotti di molti Paesi destinati alle missioni internazionali."
  }

]);
