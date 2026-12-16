/* DOMANDE — Educazione civica
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'CIV-0001',            // unico e per sempre: prefisso CIV + numero progressivo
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
SPC.domande('educazione-civica', [

  // ===== Blocco 1 (CIV-0001 – CIV-0050) =====
  {
    id: "CIV-0001", argomento: "Costituzione", livello: 2,
    testo: "Da quanti articoli è composta la Costituzione italiana?",
    opzioni: ["134", "139", "150", "100"],
    esatta: 1,
    spiegazione: "La Costituzione ha 139 articoli, più 18 disposizioni transitorie e finali. Alcuni articoli sono stati abrogati, ma la numerazione resta 1-139."
  },
  {
    id: "CIV-0002", argomento: "Costituzione", livello: 1,
    testo: "Come si conclude il primo comma dell'articolo 1: «L'Italia è una Repubblica democratica, fondata…»?",
    opzioni: ["sulla libertà", "sul lavoro", "sulla pace", "sulla famiglia"],
    esatta: 1,
    spiegazione: "Art. 1: «L'Italia è una Repubblica democratica, fondata sul lavoro.»"
  },
  {
    id: "CIV-0003", argomento: "Costituzione", livello: 1,
    testo: "Secondo l'articolo 1 della Costituzione, a chi appartiene la sovranità?",
    opzioni: ["Al Governo", "Al Presidente della Repubblica", "Al Parlamento", "Al popolo"],
    esatta: 3,
    spiegazione: "Art. 1: «La sovranità appartiene al popolo, che la esercita nelle forme e nei limiti della Costituzione.»"
  },
  {
    id: "CIV-0004", argomento: "Costituzione", livello: 3,
    testo: "In quale data fu promulgata la Costituzione italiana?",
    opzioni: ["1° gennaio 1948", "2 giugno 1946", "22 dicembre 1947", "27 dicembre 1947"],
    esatta: 3,
    spiegazione: "Fu approvata dall'Assemblea Costituente il 22 dicembre 1947, promulgata da De Nicola il 27 dicembre 1947 ed è entrata in vigore il 1° gennaio 1948."
  },
  {
    id: "CIV-0005", argomento: "Costituzione", livello: 2,
    testo: "Quale articolo della Costituzione riconosce e garantisce i diritti inviolabili dell'uomo?",
    opzioni: ["Articolo 21", "Articolo 13", "Articolo 2", "Articolo 3"],
    esatta: 2,
    spiegazione: "Art. 2: «La Repubblica riconosce e garantisce i diritti inviolabili dell'uomo…» e richiede l'adempimento dei doveri di solidarietà."
  },
  {
    id: "CIV-0006", argomento: "Costituzione", livello: 1,
    testo: "Quale principio sancisce l'articolo 3 della Costituzione?",
    opzioni: ["Il ripudio della guerra", "Il diritto alla salute", "L'uguaglianza dei cittadini", "La libertà religiosa"],
    esatta: 2,
    spiegazione: "Art. 3: tutti i cittadini hanno pari dignità sociale e sono eguali davanti alla legge, senza distinzioni di sesso, razza, lingua, religione, opinioni politiche, condizioni personali e sociali."
  },
  {
    id: "CIV-0007", argomento: "Costituzione", livello: 2,
    testo: "Quale articolo della Costituzione stabilisce che «l'Italia ripudia la guerra»?",
    opzioni: ["Articolo 32", "Articolo 21", "Articolo 1", "Articolo 11"],
    esatta: 3,
    spiegazione: "Art. 11: l'Italia ripudia la guerra come strumento di offesa alla libertà degli altri popoli e come mezzo di risoluzione delle controversie internazionali."
  },
  {
    id: "CIV-0008", argomento: "Costituzione", livello: 2,
    testo: "Che cosa stabilisce l'articolo 12 della Costituzione?",
    opzioni: ["Qual è la lingua ufficiale", "Qual è l'inno nazionale", "Qual è la capitale", "Com'è fatta la bandiera della Repubblica"],
    esatta: 3,
    spiegazione: "Art. 12: «La bandiera della Repubblica è il tricolore italiano: verde, bianco e rosso, a tre bande verticali di eguali dimensioni.»"
  },
  {
    id: "CIV-0009", argomento: "Costituzione", livello: 2,
    testo: "Che cosa tutela l'articolo 21 della Costituzione?",
    opzioni: ["Il diritto alla salute", "Il diritto di voto", "La libertà religiosa e di culto, in forma individuale o associata", "La libertà di manifestare il proprio pensiero"],
    esatta: 3,
    spiegazione: "Art. 21: tutti hanno diritto di manifestare liberamente il proprio pensiero con la parola, lo scritto e ogni altro mezzo; la stampa non può essere soggetta ad autorizzazioni o censure."
  },
  {
    id: "CIV-0010", argomento: "Costituzione", livello: 2,
    testo: "Quale diritto tutela l'articolo 32 della Costituzione?",
    opzioni: ["La salute", "Il lavoro", "L'istruzione", "La proprietà privata"],
    esatta: 0,
    spiegazione: "Art. 32: la Repubblica tutela la salute come fondamentale diritto dell'individuo e interesse della collettività, e garantisce cure gratuite agli indigenti."
  },
  {
    id: "CIV-0011", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 139, che cosa non può essere oggetto di revisione costituzionale?",
    opzioni: ["Il numero delle Regioni", "La durata della legislatura", "La forma repubblicana", "Il numero dei parlamentari"],
    esatta: 2,
    spiegazione: "Art. 139: «La forma repubblicana non può essere oggetto di revisione costituzionale.»"
  },
  {
    id: "CIV-0012", argomento: "Costituzione", livello: 3,
    testo: "Per modificare la Costituzione, ogni Camera deve votare la legge due volte. Quale intervallo minimo deve passare tra le due votazioni?",
    opzioni: ["6 mesi", "3 mesi", "1 mese", "1 anno"],
    esatta: 1,
    spiegazione: "Art. 138: le leggi di revisione costituzionale sono adottate da ciascuna Camera con due deliberazioni successive a intervallo non minore di tre mesi."
  },
  {
    id: "CIV-0013", argomento: "Parlamento", livello: 1,
    testo: "Da quali organi è composto il Parlamento italiano?",
    opzioni: ["Camera dei deputati e Consiglio dei ministri", "Senato e Corte costituzionale", "Camera dei deputati e Governo", "Camera dei deputati e Senato della Repubblica"],
    esatta: 3,
    spiegazione: "Art. 55: il Parlamento si compone della Camera dei deputati e del Senato della Repubblica. Le due Camere hanno gli stessi poteri (bicameralismo perfetto)."
  },
  {
    id: "CIV-0014", argomento: "Parlamento", livello: 2,
    testo: "Quanti sono i deputati eletti alla Camera dopo la riforma del 2020?",
    opzioni: ["315", "400", "200", "630"],
    esatta: 1,
    spiegazione: "La legge costituzionale del 2020 ha ridotto i deputati da 630 a 400, a partire dalle elezioni del 2022."
  },
  {
    id: "CIV-0015", argomento: "Parlamento", livello: 2,
    testo: "Quanti sono i senatori eletti dopo la riforma del 2020?",
    opzioni: ["315", "100", "400", "200"],
    esatta: 3,
    spiegazione: "I senatori elettivi sono passati da 315 a 200. A questi si aggiungono i senatori a vita."
  },
  {
    id: "CIV-0016", argomento: "Parlamento", livello: 1,
    testo: "Quanto dura una legislatura, cioè il mandato delle Camere?",
    opzioni: ["6 anni", "7 anni", "4 anni", "5 anni"],
    esatta: 3,
    spiegazione: "Art. 60: la Camera dei deputati e il Senato sono eletti per cinque anni."
  },
  {
    id: "CIV-0017", argomento: "Parlamento", livello: 1,
    testo: "A chi spetta la funzione legislativa, cioè fare le leggi?",
    opzioni: ["Alla magistratura", "Al Parlamento", "Al Governo", "Al Presidente della Repubblica"],
    esatta: 1,
    spiegazione: "Art. 70: la funzione legislativa è esercitata collettivamente dalle due Camere."
  },
  {
    id: "CIV-0018", argomento: "Parlamento", livello: 2,
    testo: "Quale età minima bisogna avere per votare alle elezioni della Camera e del Senato?",
    opzioni: ["21 anni", "16 anni", "18 anni", "25 anni"],
    esatta: 2,
    spiegazione: "Si vota a 18 anni per entrambe le Camere. Fino al 2021 per il Senato servivano 25 anni."
  },
  {
    id: "CIV-0019", argomento: "Parlamento", livello: 2,
    testo: "Quale età minima bisogna avere per essere eletti deputati?",
    opzioni: ["40 anni", "21 anni", "18 anni", "25 anni"],
    esatta: 3,
    spiegazione: "Art. 56: sono eleggibili a deputati gli elettori che il giorno delle elezioni hanno compiuto 25 anni."
  },
  {
    id: "CIV-0020", argomento: "Parlamento", livello: 2,
    testo: "Quale età minima bisogna avere per essere eletti senatori?",
    opzioni: ["50 anni", "40 anni", "25 anni", "35 anni"],
    esatta: 1,
    spiegazione: "Art. 58: sono eleggibili a senatori gli elettori che hanno compiuto 40 anni."
  },
  {
    id: "CIV-0021", argomento: "Parlamento", livello: 3,
    testo: "Quanti senatori a vita nominati dal Presidente della Repubblica possono essere in carica contemporaneamente?",
    opzioni: ["Al massimo 5", "Al massimo 3", "Al massimo 10", "Non c'è un limite"],
    esatta: 0,
    spiegazione: "Art. 59: il numero complessivo dei senatori in carica nominati dal Presidente della Repubblica non può essere superiore a cinque. Gli ex Presidenti della Repubblica sono invece senatori a vita di diritto."
  },
  {
    id: "CIV-0022", argomento: "Parlamento", livello: 2,
    testo: "Entro quanti giorni un decreto-legge deve essere convertito in legge dal Parlamento?",
    opzioni: ["120 giorni", "60 giorni", "90 giorni", "30 giorni"],
    esatta: 1,
    spiegazione: "Art. 77: i decreti-legge perdono efficacia fin dall'inizio se non sono convertiti in legge entro 60 giorni dalla pubblicazione."
  },
  {
    id: "CIV-0023", argomento: "Presidente della Repubblica", livello: 1,
    testo: "Quanto dura il mandato del Presidente della Repubblica?",
    opzioni: ["7 anni", "5 anni", "6 anni", "9 anni"],
    esatta: 0,
    spiegazione: "Art. 85: il Presidente della Repubblica è eletto per sette anni."
  },
  {
    id: "CIV-0024", argomento: "Presidente della Repubblica", livello: 2,
    testo: "Quale età minima bisogna avere per essere eletti Presidente della Repubblica?",
    opzioni: ["40 anni", "45 anni", "35 anni", "50 anni"],
    esatta: 3,
    spiegazione: "Art. 84: può essere eletto Presidente ogni cittadino che abbia compiuto 50 anni e goda dei diritti civili e politici."
  },
  {
    id: "CIV-0025", argomento: "Presidente della Repubblica", livello: 2,
    testo: "Chi elegge il Presidente della Repubblica?",
    opzioni: ["I cittadini con voto diretto, al primo turno o al ballottaggio tra i due candidati più votati", "Il Governo", "Il solo Senato", "Il Parlamento in seduta comune, integrato dai delegati delle Regioni"],
    esatta: 3,
    spiegazione: "Art. 83: lo eleggono i membri delle due Camere riuniti, più tre delegati per ogni Regione (uno solo per la Valle d'Aosta)."
  },
  {
    id: "CIV-0026", argomento: "Presidente della Repubblica", livello: 1,
    testo: "Chi promulga le leggi?",
    opzioni: ["Il Presidente della Repubblica", "Il Presidente del Senato", "La Corte costituzionale", "Il Presidente del Consiglio"],
    esatta: 0,
    spiegazione: "Art. 73: le leggi sono promulgate dal Presidente della Repubblica entro un mese dall'approvazione."
  },
  {
    id: "CIV-0027", argomento: "Presidente della Repubblica", livello: 2,
    testo: "Chi presiede il Consiglio Superiore della Magistratura?",
    opzioni: ["Il Primo presidente della Corte di cassazione", "Il Ministro della Giustizia", "Il Presidente del Consiglio", "Il Presidente della Repubblica"],
    esatta: 3,
    spiegazione: "Art. 104: il CSM è presieduto dal Presidente della Repubblica. Il Primo presidente e il Procuratore generale della Cassazione ne fanno parte di diritto."
  },
  {
    id: "CIV-0028", argomento: "Governo", livello: 1,
    testo: "Da chi è composto il Governo?",
    opzioni: ["Da deputati e senatori", "Dal Presidente del Consiglio e dai ministri", "Dai presidenti delle Regioni", "Dal Presidente della Repubblica e dai ministri"],
    esatta: 1,
    spiegazione: "Art. 92: il Governo è composto dal Presidente del Consiglio e dai ministri, che insieme formano il Consiglio dei ministri."
  },
  {
    id: "CIV-0029", argomento: "Governo", livello: 2,
    testo: "Chi nomina il Presidente del Consiglio dei ministri?",
    opzioni: ["Il Parlamento", "Il Presidente della Repubblica", "La Corte costituzionale", "I cittadini"],
    esatta: 1,
    spiegazione: "Art. 92: il Presidente della Repubblica nomina il Presidente del Consiglio e, su sua proposta, i ministri."
  },
  {
    id: "CIV-0030", argomento: "Governo", livello: 2,
    testo: "Per governare, il Governo deve avere la fiducia di:",
    opzioni: ["la Corte costituzionale", "solo la Camera dei deputati", "entrambe le Camere", "solo il Presidente della Repubblica"],
    esatta: 2,
    spiegazione: "Art. 94: il Governo deve avere la fiducia delle due Camere e deve presentarsi a ciascuna entro dieci giorni dalla formazione."
  },
  {
    id: "CIV-0031", argomento: "separazione dei poteri", livello: 1,
    testo: "A chi spetta il potere esecutivo?",
    opzioni: ["Ai Comuni", "Alla magistratura", "Al Governo", "Al Parlamento"],
    esatta: 2,
    spiegazione: "Il Governo attua le leggi e dirige l'amministrazione dello Stato: è il potere esecutivo."
  },
  {
    id: "CIV-0032", argomento: "Corte costituzionale", livello: 2,
    testo: "Da quanti giudici è composta la Corte costituzionale?",
    opzioni: ["9", "12", "15", "21"],
    esatta: 2,
    spiegazione: "Art. 135: 15 giudici, nominati per un terzo dal Presidente della Repubblica, per un terzo dal Parlamento in seduta comune e per un terzo dalle magistrature superiori."
  },
  {
    id: "CIV-0033", argomento: "Corte costituzionale", livello: 3,
    testo: "Quanto dura il mandato dei giudici della Corte costituzionale?",
    opzioni: ["5 anni", "12 anni", "7 anni", "9 anni"],
    esatta: 3,
    spiegazione: "Art. 135: i giudici costituzionali sono nominati per nove anni e non possono essere nuovamente nominati."
  },
  {
    id: "CIV-0034", argomento: "magistratura", livello: 2,
    testo: "Qual è l'organo di autogoverno della magistratura?",
    opzioni: ["Il Consiglio di Stato", "Il Consiglio Superiore della Magistratura", "La Corte costituzionale", "Il CNEL"],
    esatta: 1,
    spiegazione: "Il CSM decide su assunzioni, assegnazioni, trasferimenti, promozioni e provvedimenti disciplinari dei magistrati (art. 105)."
  },
  {
    id: "CIV-0035", argomento: "referendum", livello: 2,
    testo: "Quanti elettori servono per chiedere un referendum abrogativo?",
    opzioni: ["50.000", "500.000", "1.000.000", "100.000"],
    esatta: 1,
    spiegazione: "Art. 75: il referendum abrogativo si indice quando lo chiedono 500.000 elettori o cinque Consigli regionali."
  },
  {
    id: "CIV-0036", argomento: "referendum", livello: 2,
    testo: "Quanti elettori servono per presentare una proposta di legge di iniziativa popolare?",
    opzioni: ["Almeno 5.000", "Almeno 100.000", "Almeno 500.000", "Almeno 50.000"],
    esatta: 3,
    spiegazione: "Art. 71: il popolo può proporre leggi con un progetto redatto in articoli e firmato da almeno 50.000 elettori."
  },
  {
    id: "CIV-0037", argomento: "referendum", livello: 3,
    testo: "Quando è valido un referendum abrogativo?",
    opzioni: ["Quando vota la maggioranza degli aventi diritto", "Quando votano almeno due terzi degli aventi diritto", "Quando vota almeno un terzo degli aventi diritto", "Sempre, qualunque sia il numero dei votanti"],
    esatta: 0,
    spiegazione: "Art. 75: la proposta è approvata se ha partecipato alla votazione la maggioranza degli aventi diritto (quorum) e se ottiene la maggioranza dei voti validi."
  },
  {
    id: "CIV-0038", argomento: "autonomie locali", livello: 3,
    testo: "Secondo l'articolo 114, quale di questi enti NON fa parte di quelli che costituiscono la Repubblica?",
    opzioni: ["Le Comunità montane", "Le Province", "I Comuni", "Le Città metropolitane"],
    esatta: 0,
    spiegazione: "Art. 114: «La Repubblica è costituita dai Comuni, dalle Province, dalle Città metropolitane, dalle Regioni e dallo Stato.»"
  },
  {
    id: "CIV-0039", argomento: "autonomie locali", livello: 1,
    testo: "Quante sono le Regioni italiane?",
    opzioni: ["22", "19", "21", "20"],
    esatta: 3,
    spiegazione: "Le Regioni sono 20; il Trentino-Alto Adige è formato dalle due Province autonome di Trento e Bolzano."
  },
  {
    id: "CIV-0040", argomento: "autonomie locali", livello: 1,
    testo: "Quante sono le Regioni a statuto speciale?",
    opzioni: ["3", "4", "6", "5"],
    esatta: 3,
    spiegazione: "Sono Valle d'Aosta, Trentino-Alto Adige, Friuli-Venezia Giulia, Sicilia e Sardegna (art. 116)."
  },
  {
    id: "CIV-0041", argomento: "autonomie locali", livello: 1,
    testo: "Quale di queste Regioni NON è a statuto speciale?",
    opzioni: ["Sardegna", "Toscana", "Sicilia", "Valle d'Aosta"],
    esatta: 1,
    spiegazione: "La Toscana è una Regione a statuto ordinario."
  },
  {
    id: "CIV-0042", argomento: "autonomie locali", livello: 2,
    testo: "Quali sono gli organi della Regione?",
    opzioni: ["Il Presidente e il Consiglio dei ministri", "Il Prefetto e il Questore", "Il Consiglio regionale, la Giunta e il Presidente", "Il Sindaco, la Giunta e il Consiglio"],
    esatta: 2,
    spiegazione: "Art. 121: sono organi della Regione il Consiglio regionale, la Giunta e il suo Presidente."
  },
  {
    id: "CIV-0043", argomento: "autonomie locali", livello: 1,
    testo: "Chi elegge il sindaco?",
    opzioni: ["Il Consiglio comunale", "Il Prefetto", "I cittadini elettori del Comune", "La Regione"],
    esatta: 2,
    spiegazione: "Dal 1993 il sindaco è eletto direttamente dai cittadini."
  },
  {
    id: "CIV-0044", argomento: "autonomie locali", livello: 1,
    testo: "Quanto dura il mandato del sindaco?",
    opzioni: ["6 anni", "4 anni", "7 anni", "5 anni"],
    esatta: 3,
    spiegazione: "Il sindaco e il Consiglio comunale restano in carica cinque anni."
  },
  {
    id: "CIV-0045", argomento: "Unione Europea", livello: 2,
    testo: "Come viene eletto il Parlamento europeo?",
    opzioni: ["Dalla Commissione europea", "Dai cittadini europei, a suffragio universale diretto, ogni 5 anni", "Dai parlamenti nazionali, che vi inviano una delegazione proporzionale ai seggi di ogni partito", "Dai capi di Stato e di governo"],
    esatta: 1,
    spiegazione: "Dal 1979 i cittadini degli Stati membri eleggono direttamente i deputati europei ogni cinque anni."
  },
  {
    id: "CIV-0046", argomento: "Unione Europea", livello: 3,
    testo: "Dove ha la sua sede ufficiale il Parlamento europeo, che vi tiene le sessioni plenarie?",
    opzioni: ["Strasburgo", "Bruxelles", "Francoforte", "Lussemburgo"],
    esatta: 0,
    spiegazione: "La sede ufficiale è Strasburgo, dove si tengono le sessioni plenarie; a Bruxelles lavorano le commissioni e si tengono alcune sedute, a Lussemburgo c'è il segretariato."
  },
  {
    id: "CIV-0047", argomento: "Unione Europea", livello: 2,
    testo: "Dove ha sede la Banca centrale europea?",
    opzioni: ["Roma", "Francoforte", "Strasburgo", "Bruxelles"],
    esatta: 1,
    spiegazione: "La BCE ha sede a Francoforte sul Meno, in Germania."
  },
  {
    id: "CIV-0048", argomento: "Unione Europea", livello: 2,
    testo: "Quale istituzione dell'UE propone le leggi europee ed è considerata il suo organo esecutivo?",
    opzioni: ["Il Parlamento europeo", "La Commissione europea", "Il Consiglio d'Europa", "La Corte di giustizia"],
    esatta: 1,
    spiegazione: "La Commissione ha il potere di proporre gli atti legislativi e cura l'attuazione delle politiche dell'UE. Il Consiglio d'Europa non è un'istituzione dell'UE."
  },
  {
    id: "CIV-0049", argomento: "Unione Europea", livello: 1,
    testo: "Quanti sono gli Stati membri dell'Unione Europea?",
    opzioni: ["30", "28", "27", "25"],
    esatta: 2,
    spiegazione: "Gli Stati membri sono 27 dal 2020, quando il Regno Unito è uscito dall'Unione."
  },
  {
    id: "CIV-0050", argomento: "Unione Europea", livello: 3,
    testo: "Che cos'è il Consiglio d'Europa, con sede a Strasburgo?",
    opzioni: ["Il nome del Parlamento europeo", "L'istituzione che riunisce i capi di Stato e di governo dell'UE", "Il governo dell'Unione Europea", "Un'organizzazione internazionale distinta dall'UE che si occupa soprattutto di diritti umani"],
    esatta: 3,
    spiegazione: "Il Consiglio d'Europa non fa parte dell'UE: conta più Paesi membri e ha creato la Convenzione europea dei diritti dell'uomo. Da non confondere con il Consiglio europeo (capi di Stato e di governo dell'UE)."
  },

  // ===== Blocco 2 (CIV-0051 – CIV-0100) =====
  {
    id: "CIV-0051", argomento: "Costituzione", livello: 2,
    testo: "Quale diritto riconosce a tutti i cittadini l'articolo 4 della Costituzione?",
    opzioni: ["Il diritto alla salute", "Il diritto al lavoro", "Il diritto alla proprietà", "Il diritto di voto"],
    esatta: 1,
    spiegazione: "Art. 4: la Repubblica riconosce a tutti i cittadini il diritto al lavoro e promuove le condizioni che lo rendono effettivo."
  },
  {
    id: "CIV-0052", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 5 della Costituzione, la Repubblica è:",
    opzioni: ["divisa in tre macroregioni", "federale, divisa in Stati autonomi", "centralizzata, senza autonomie locali", "una e indivisibile, e riconosce e promuove le autonomie locali"],
    esatta: 3,
    spiegazione: "Art. 5: la Repubblica, una e indivisibile, riconosce e promuove le autonomie locali e attua il più ampio decentramento amministrativo."
  },
  {
    id: "CIV-0053", argomento: "Costituzione", livello: 2,
    testo: "Che cosa tutela l'articolo 6 della Costituzione?",
    opzioni: ["Le minoranze linguistiche", "Il paesaggio", "La famiglia", "Le confessioni religiose"],
    esatta: 0,
    spiegazione: "Art. 6: la Repubblica tutela con apposite norme le minoranze linguistiche."
  },
  {
    id: "CIV-0054", argomento: "Costituzione", livello: 2,
    testo: "Quale articolo della Costituzione regola i rapporti tra lo Stato e la Chiesa cattolica?",
    opzioni: ["Articolo 7", "Articolo 19", "Articolo 11", "Articolo 3"],
    esatta: 0,
    spiegazione: "Art. 7: Stato e Chiesa cattolica sono, ciascuno nel proprio ordine, indipendenti e sovrani; i loro rapporti sono regolati dai Patti Lateranensi."
  },
  {
    id: "CIV-0055", argomento: "Costituzione", livello: 2,
    testo: "Che cosa stabilisce l'articolo 8 della Costituzione?",
    opzioni: ["Che il cattolicesimo è religione di Stato", "Che tutte le confessioni religiose sono egualmente libere davanti alla legge", "Che lo Stato non riconosce alcuna religione", "Che le religioni devono essere approvate dal Parlamento"],
    esatta: 1,
    spiegazione: "Art. 8: tutte le confessioni religiose sono egualmente libere davanti alla legge."
  },
  {
    id: "CIV-0056", argomento: "Costituzione", livello: 3,
    testo: "Che cosa tutela l'articolo 9 della Costituzione, modificato nel 2022?",
    opzioni: ["Il diritto al lavoro", "Solo il patrimonio storico e artistico della Nazione, mentre l'ambiente è tutelato da leggi ordinarie e regionali", "Cultura, ricerca, paesaggio, patrimonio storico e artistico e anche ambiente, biodiversità ed ecosistemi", "Le minoranze linguistiche"],
    esatta: 2,
    spiegazione: "Nel 2022 all'art. 9 è stata aggiunta la tutela dell'ambiente, della biodiversità e degli ecosistemi, anche nell'interesse delle future generazioni."
  },
  {
    id: "CIV-0057", argomento: "Costituzione", livello: 2,
    testo: "Che cosa riconosce l'articolo 10 della Costituzione allo straniero a cui nel suo Paese sono negate le libertà democratiche?",
    opzioni: ["Il diritto d'asilo", "Il diritto di voto", "La cittadinanza automatica", "L'esenzione dalle tasse"],
    esatta: 0,
    spiegazione: "Art. 10: lo straniero al quale sia impedito l'esercizio delle libertà democratiche ha diritto d'asilo nel territorio della Repubblica."
  },
  {
    id: "CIV-0058", argomento: "Costituzione", livello: 1,
    testo: "Secondo l'articolo 13 della Costituzione, la libertà personale è:",
    opzioni: ["sospendibile dal sindaco", "inviolabile", "limitabile dal Governo", "garantita solo ai cittadini maggiorenni"],
    esatta: 1,
    spiegazione: "Art. 13: la libertà personale è inviolabile; si può limitare solo con atto motivato dell'autorità giudiziaria e nei casi previsti dalla legge."
  },
  {
    id: "CIV-0059", argomento: "Costituzione", livello: 2,
    testo: "Quale articolo della Costituzione dichiara inviolabile il domicilio?",
    opzioni: ["Articolo 13", "Articolo 15", "Articolo 21", "Articolo 14"],
    esatta: 3,
    spiegazione: "Art. 14: il domicilio è inviolabile. Ispezioni, perquisizioni e sequestri sono ammessi solo nei casi e modi previsti dalla legge."
  },
  {
    id: "CIV-0060", argomento: "Costituzione", livello: 2,
    testo: "Che cosa tutela l'articolo 15 della Costituzione?",
    opzioni: ["La libertà di stampa", "La libertà e la segretezza della corrispondenza", "La libertà di circolare e soggiornare in qualsiasi parte del territorio", "Il diritto di riunione"],
    esatta: 1,
    spiegazione: "Art. 15: la libertà e la segretezza della corrispondenza e di ogni altra forma di comunicazione sono inviolabili."
  },
  {
    id: "CIV-0061", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 17, come possono riunirsi i cittadini?",
    opzioni: ["Solo in gruppi di massimo dieci persone", "Solo con autorizzazione del Prefetto", "Solo in luoghi privati", "Pacificamente e senza armi"],
    esatta: 3,
    spiegazione: "Art. 17: i cittadini hanno diritto di riunirsi pacificamente e senz'armi. Per le riunioni in luogo pubblico serve solo un preavviso alle autorità."
  },
  {
    id: "CIV-0062", argomento: "Costituzione", livello: 2,
    testo: "Quale articolo della Costituzione garantisce la libertà di associazione?",
    opzioni: ["Articolo 49", "Articolo 17", "Articolo 39", "Articolo 18"],
    esatta: 3,
    spiegazione: "Art. 18: i cittadini possono associarsi liberamente, senza autorizzazione, per fini non vietati dalla legge penale. Sono proibite le associazioni segrete."
  },
  {
    id: "CIV-0063", argomento: "Costituzione", livello: 2,
    testo: "Che cosa stabilisce l'articolo 27 della Costituzione sulla pena di morte?",
    opzioni: ["È ammessa solo in tempo di guerra", "Non è ammessa", "Può essere decisa dal Parlamento", "È ammessa per i reati più gravi"],
    esatta: 1,
    spiegazione: "Art. 27: non è ammessa la pena di morte. Dal 2007 il divieto vale anche per le leggi militari di guerra."
  },
  {
    id: "CIV-0064", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 27, a che cosa devono tendere le pene?",
    opzioni: ["Alla rieducazione del condannato", "Alla vendetta della vittima", "Al risarcimento dello Stato", "All'isolamento del condannato"],
    esatta: 0,
    spiegazione: "Art. 27: le pene non possono consistere in trattamenti contrari al senso di umanità e devono tendere alla rieducazione del condannato."
  },
  {
    id: "CIV-0065", argomento: "Costituzione", livello: 2,
    testo: "Secondo la Costituzione, per almeno quanti anni l'istruzione inferiore è obbligatoria e gratuita?",
    opzioni: ["10 anni", "13 anni", "8 anni", "5 anni"],
    esatta: 2,
    spiegazione: "Art. 34: l'istruzione inferiore, impartita per almeno otto anni, è obbligatoria e gratuita. Oggi la legge ha portato l'obbligo a 10 anni."
  },
  {
    id: "CIV-0066", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 36, il lavoratore può rinunciare alle ferie annuali retribuite?",
    opzioni: ["Sì, in cambio di denaro", "No, non può rinunciarvi", "Sì, se lo chiede il datore di lavoro", "Sì, ma solo nel settore privato"],
    esatta: 1,
    spiegazione: "Art. 36: il lavoratore ha diritto al riposo settimanale e a ferie annuali retribuite, e non può rinunziarvi."
  },
  {
    id: "CIV-0067", argomento: "Costituzione", livello: 1,
    testo: "Quale diritto riconosce l'articolo 40 della Costituzione?",
    opzioni: ["Il diritto d'asilo", "Il diritto di voto", "Il diritto di sciopero", "Il diritto di proprietà"],
    esatta: 2,
    spiegazione: "Art. 40: il diritto di sciopero si esercita nell'ambito delle leggi che lo regolano."
  },
  {
    id: "CIV-0068", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 48, come deve essere il voto?",
    opzioni: ["Pubblico e obbligatorio", "Delegabile a un familiare", "Personale ed eguale, libero e segreto", "Ponderato in base al reddito"],
    esatta: 2,
    spiegazione: "Art. 48: il voto è personale ed eguale, libero e segreto; il suo esercizio è dovere civico."
  },
  {
    id: "CIV-0069", argomento: "Costituzione", livello: 2,
    testo: "Che cosa riconosce l'articolo 49 della Costituzione?",
    opzioni: ["Il diritto di petizione", "La libertà di organizzarsi in sindacati riconosciuti dallo Stato", "Il diritto di sciopero", "Il diritto di associarsi liberamente in partiti"],
    esatta: 3,
    spiegazione: "Art. 49: tutti i cittadini hanno diritto di associarsi liberamente in partiti per concorrere con metodo democratico a determinare la politica nazionale."
  },
  {
    id: "CIV-0070", argomento: "Costituzione", livello: 1,
    testo: "Secondo l'articolo 52, la difesa della Patria è:",
    opzioni: ["sacro dovere del cittadino", "compito esclusivo dei militari", "un obbligo solo per gli uomini", "un diritto facoltativo"],
    esatta: 0,
    spiegazione: "Art. 52: la difesa della Patria è sacro dovere del cittadino."
  },
  {
    id: "CIV-0071", argomento: "Costituzione", livello: 2,
    testo: "Secondo l'articolo 53, in base a che cosa tutti devono concorrere alle spese pubbliche?",
    opzioni: ["Alla propria capacità contributiva", "Al numero di figli", "Alla propria età", "Alla regione di residenza"],
    esatta: 0,
    spiegazione: "Art. 53: tutti sono tenuti a concorrere alle spese pubbliche in ragione della loro capacità contributiva. Il sistema tributario è informato a criteri di progressività."
  },
  {
    id: "CIV-0072", argomento: "Costituzione", livello: 3,
    testo: "Che cosa impone l'articolo 54 ai cittadini a cui sono affidate funzioni pubbliche?",
    opzioni: ["Di rinunciare al diritto di voto", "Di iscriversi a un partito", "Di risiedere a Roma", "Di adempierle con disciplina e onore"],
    esatta: 3,
    spiegazione: "Art. 54: tutti devono essere fedeli alla Repubblica; chi ha funzioni pubbliche deve adempierle con disciplina e onore, prestando giuramento nei casi previsti dalla legge."
  },
  {
    id: "CIV-0073", argomento: "pubblica amministrazione", livello: 2,
    testo: "Secondo l'articolo 97, come si accede di regola agli impieghi nelle pubbliche amministrazioni?",
    opzioni: ["Per anzianità di iscrizione al collocamento", "Per nomina politica", "Per sorteggio", "Mediante concorso"],
    esatta: 3,
    spiegazione: "Art. 97: agli impieghi nelle pubbliche amministrazioni si accede mediante concorso, salvo i casi stabiliti dalla legge."
  },
  {
    id: "CIV-0074", argomento: "pubblica amministrazione", livello: 2,
    testo: "Quali principi deve assicurare la pubblica amministrazione secondo l'articolo 97?",
    opzioni: ["La segretezza e la rapidità", "Il buon andamento e l'imparzialità", "L'obbedienza al Governo", "Il profitto e la concorrenza"],
    esatta: 1,
    spiegazione: "Art. 97: i pubblici uffici sono organizzati in modo che siano assicurati il buon andamento e l'imparzialità dell'amministrazione."
  },
  {
    id: "CIV-0075", argomento: "pubblica amministrazione", livello: 2,
    testo: "Secondo l'articolo 98, i pubblici impiegati sono al servizio esclusivo di:",
    opzioni: ["il proprio partito", "la Nazione", "il Presidente della Repubblica", "il Governo in carica"],
    esatta: 1,
    spiegazione: "Art. 98: i pubblici impiegati sono al servizio esclusivo della Nazione."
  },
  {
    id: "CIV-0076", argomento: "Costituzione", livello: 2,
    testo: "Come sono raggruppati i primi 12 articoli della Costituzione?",
    opzioni: ["Diritti e doveri dei cittadini", "Disposizioni transitorie e finali", "Principi fondamentali", "Ordinamento della Repubblica"],
    esatta: 2,
    spiegazione: "La Costituzione si apre con i Principi fondamentali (artt. 1-12); seguono la Parte I (diritti e doveri) e la Parte II (ordinamento della Repubblica)."
  },
  {
    id: "CIV-0077", argomento: "fonti del diritto", livello: 2,
    testo: "Quale fonte del diritto è al vertice dell'ordinamento italiano?",
    opzioni: ["I decreti-legge", "Le leggi ordinarie approvate dal Parlamento", "La Costituzione e le leggi costituzionali", "I regolamenti"],
    esatta: 2,
    spiegazione: "Nessuna legge può contrastare con la Costituzione: se lo fa, la Corte costituzionale la può dichiarare illegittima."
  },
  {
    id: "CIV-0078", argomento: "fonti del diritto", livello: 3,
    testo: "In che anno è entrato in vigore il Codice civile italiano ancora oggi vigente?",
    opzioni: ["1970", "1948", "1865", "1942"],
    esatta: 3,
    spiegazione: "Il Codice civile in vigore è del 1942, ma è stato più volte modificato per adeguarlo alla Costituzione."
  },
  {
    id: "CIV-0079", argomento: "Parlamento", livello: 2,
    testo: "Chi sostituisce il Presidente della Repubblica quando non può adempiere le sue funzioni?",
    opzioni: ["Il Presidente del Senato", "Il Presidente del Consiglio", "Il Presidente della Camera", "Il Presidente della Corte costituzionale"],
    esatta: 0,
    spiegazione: "Art. 86: le funzioni del Presidente della Repubblica sono esercitate dal Presidente del Senato. Per questo è considerato la seconda carica dello Stato."
  },
  {
    id: "CIV-0080", argomento: "Parlamento", livello: 2,
    testo: "Chi presiede il Parlamento quando si riunisce in seduta comune?",
    opzioni: ["Il Presidente della Repubblica", "Il senatore più anziano", "Il Presidente della Camera dei deputati", "Il Presidente del Senato"],
    esatta: 2,
    spiegazione: "Art. 63: quando il Parlamento si riunisce in seduta comune, il Presidente e l'Ufficio di presidenza sono quelli della Camera dei deputati."
  },
  {
    id: "CIV-0081", argomento: "Parlamento", livello: 2,
    testo: "Chi diventa senatore a vita di diritto, salvo rinuncia?",
    opzioni: ["Chi è stato Presidente della Repubblica", "Chi è stato Presidente del Consiglio", "Chi è stato giudice costituzionale", "Chi è stato Presidente della Camera"],
    esatta: 0,
    spiegazione: "Art. 59: è senatore di diritto e a vita, salvo rinunzia, chi è stato Presidente della Repubblica."
  },
  {
    id: "CIV-0082", argomento: "Parlamento", livello: 3,
    testo: "Che cosa garantisce l'articolo 68 ai membri del Parlamento?",
    opzioni: ["Che non possono essere chiamati a rispondere delle opinioni espresse e dei voti dati nell'esercizio delle loro funzioni", "Che non possono essere sottoposti ad alcun processo penale per tutta la durata del mandato, nemmeno per reati commessi prima dell'elezione", "Che restano in carica a vita", "Che non pagano le tasse"],
    esatta: 0,
    spiegazione: "Art. 68: è la cosiddetta insindacabilità. Per alcuni atti (perquisizioni, arresti, intercettazioni) serve inoltre l'autorizzazione della Camera di appartenenza."
  },
  {
    id: "CIV-0083", argomento: "Parlamento", livello: 3,
    testo: "Quale di questi soggetti NON ha il potere di iniziativa legislativa?",
    opzioni: ["I Consigli regionali", "Il Governo", "La Corte costituzionale", "Ciascun parlamentare"],
    esatta: 2,
    spiegazione: "L'iniziativa delle leggi spetta al Governo, a ciascun parlamentare, al popolo (50.000 elettori), al CNEL e ai Consigli regionali (artt. 71, 99, 121)."
  },
  {
    id: "CIV-0084", argomento: "Parlamento", livello: 2,
    testo: "Entro quanto tempo dall'approvazione il Presidente della Repubblica deve promulgare una legge?",
    opzioni: ["Non c'è un termine", "Entro una settimana", "Entro un mese", "Entro sei mesi"],
    esatta: 2,
    spiegazione: "Art. 73: le leggi sono promulgate entro un mese dall'approvazione, o entro un termine più breve se le Camere ne dichiarano l'urgenza."
  },
  {
    id: "CIV-0085", argomento: "Parlamento", livello: 2,
    testo: "Di regola, dopo quanti giorni dalla pubblicazione in Gazzetta Ufficiale entra in vigore una legge?",
    opzioni: ["Subito", "15 giorni", "30 giorni", "60 giorni"],
    esatta: 1,
    spiegazione: "Art. 73: le leggi entrano in vigore il quindicesimo giorno successivo alla pubblicazione, salvo che stabiliscano un termine diverso. Questo periodo si chiama «vacatio legis»."
  },
  {
    id: "CIV-0086", argomento: "Parlamento", livello: 3,
    testo: "Che cosa succede se il Presidente della Repubblica rinvia una legge alle Camere e queste la approvano di nuovo?",
    opzioni: ["La legge decade", "Il Presidente può rinviarla ancora", "Il Presidente deve promulgarla", "Decide la Corte costituzionale"],
    esatta: 2,
    spiegazione: "Art. 74: il Presidente può chiedere una nuova deliberazione con messaggio motivato; se le Camere approvano di nuovo la legge, questa deve essere promulgata."
  },
  {
    id: "CIV-0087", argomento: "Parlamento", livello: 2,
    testo: "Che cos'è un decreto legislativo?",
    opzioni: ["Un atto del Parlamento senza intervento del Governo", "Un regolamento comunale", "Un atto con forza di legge adottato dal Governo su delega del Parlamento", "Un atto urgente del Governo da convertire in 60 giorni"],
    esatta: 2,
    spiegazione: "Art. 76: il Parlamento delega il Governo con una legge che fissa principi, criteri, tempi e oggetto. Il decreto-legge invece è adottato dal Governo per urgenza (art. 77)."
  },
  {
    id: "CIV-0088", argomento: "Parlamento", livello: 3,
    testo: "Quanti parlamentari devono firmare, come minimo, una mozione di sfiducia al Governo?",
    opzioni: ["Almeno 50 parlamentari di entrambe le Camere", "Almeno un decimo dei componenti della Camera", "Almeno la metà dei componenti", "Almeno due terzi dei componenti"],
    esatta: 1,
    spiegazione: "Art. 94: la mozione di sfiducia deve essere firmata da almeno un decimo dei componenti della Camera e non può essere discussa prima di tre giorni dalla presentazione."
  },
  {
    id: "CIV-0089", argomento: "Presidente della Repubblica", livello: 2,
    testo: "Chi può sciogliere le Camere?",
    opzioni: ["La Corte costituzionale", "Il Presidente della Repubblica", "Le Camere stesse a maggioranza", "Il Presidente del Consiglio"],
    esatta: 1,
    spiegazione: "Art. 88: il Presidente della Repubblica può, sentiti i loro Presidenti, sciogliere le Camere o anche una sola di esse."
  },
  {
    id: "CIV-0090", argomento: "Presidente della Repubblica", livello: 3,
    testo: "Che cos'è il «semestre bianco»?",
    opzioni: ["Gli ultimi sei mesi del mandato del Presidente della Repubblica, in cui non può sciogliere le Camere", "Il periodo di sei mesi dopo le elezioni in cui il Governo non può emanare decreti-legge, salvo casi di guerra", "I primi sei mesi di una legislatura", "I sei mesi prima delle elezioni europee"],
    esatta: 0,
    spiegazione: "Art. 88: il Presidente non può sciogliere le Camere negli ultimi sei mesi del suo mandato, salvo che coincidano con gli ultimi sei mesi della legislatura."
  },
  {
    id: "CIV-0091", argomento: "Presidente della Repubblica", livello: 3,
    testo: "Per quali reati il Presidente della Repubblica può essere messo in stato d'accusa?",
    opzioni: ["Alto tradimento e attentato alla Costituzione", "Non può mai essere accusato", "Qualsiasi reato", "Solo reati fiscali"],
    esatta: 0,
    spiegazione: "Art. 90: il Presidente non è responsabile degli atti compiuti nell'esercizio delle sue funzioni, tranne che per alto tradimento o per attentato alla Costituzione. Lo mette in stato d'accusa il Parlamento in seduta comune."
  },
  {
    id: "CIV-0092", argomento: "Presidente della Repubblica", livello: 3,
    testo: "Quale maggioranza serve per eleggere il Presidente della Repubblica nei primi tre scrutini?",
    opzioni: ["I tre quarti dell'assemblea", "La maggioranza assoluta", "La maggioranza semplice dei presenti", "I due terzi dell'assemblea"],
    esatta: 3,
    spiegazione: "Art. 83: nei primi tre scrutini servono i due terzi dell'assemblea; dal quarto basta la maggioranza assoluta."
  },
  {
    id: "CIV-0093", argomento: "Presidente della Repubblica", livello: 2,
    testo: "Davanti a chi presta giuramento il Presidente della Repubblica?",
    opzioni: ["Alla Corte costituzionale", "Al Presidente del Consiglio", "Al Parlamento in seduta comune", "Al Presidente del Senato"],
    esatta: 2,
    spiegazione: "Art. 91: prima di assumere le funzioni presta giuramento di fedeltà alla Repubblica e di osservanza della Costituzione davanti al Parlamento in seduta comune."
  },
  {
    id: "CIV-0094", argomento: "Presidente della Repubblica", livello: 2,
    testo: "Chi è il comandante delle Forze armate secondo la Costituzione?",
    opzioni: ["Il Capo di Stato maggiore della Difesa", "Il Presidente del Consiglio", "Il Presidente della Repubblica", "Il Ministro della Difesa"],
    esatta: 2,
    spiegazione: "Art. 87: il Presidente della Repubblica ha il comando delle Forze armate e presiede il Consiglio supremo di difesa."
  },
  {
    id: "CIV-0095", argomento: "Governo", livello: 2,
    testo: "Che cos'è un ministro «senza portafoglio»?",
    opzioni: ["Un ministro non eletto in Parlamento", "Un ministro che non è a capo di un ministero", "Un ministro dimissionario", "Un ministro senza stipendio"],
    esatta: 1,
    spiegazione: "I ministri senza portafoglio fanno parte del Governo ma non guidano un ministero con un proprio bilancio: di solito si occupano di un settore tramite un dipartimento della Presidenza del Consiglio."
  },
  {
    id: "CIV-0096", argomento: "Governo", livello: 2,
    testo: "Che cosa significa la sigla DPCM?",
    opzioni: ["Decreto del Presidente del Consiglio dei ministri", "Decreto del Parlamento e della Camera dei ministri", "Decreto Presidenziale di Conversione dei decreti Ministeriali", "Disposizione Provvisoria del Consiglio dei ministri"],
    esatta: 0,
    spiegazione: "È un atto amministrativo firmato dal Presidente del Consiglio, che non ha forza di legge."
  },
  {
    id: "CIV-0097", argomento: "Governo", livello: 2,
    testo: "Davanti a chi giurano il Presidente del Consiglio e i ministri prima di assumere le funzioni?",
    opzioni: ["Al Parlamento in seduta comune", "Al Presidente del Senato", "Al Presidente della Repubblica", "Alla Corte costituzionale"],
    esatta: 2,
    spiegazione: "Art. 93: il Presidente del Consiglio e i ministri, prima di assumere le funzioni, prestano giuramento nelle mani del Presidente della Repubblica."
  },
  {
    id: "CIV-0098", argomento: "Governo", livello: 2,
    testo: "Entro quanti giorni dalla sua formazione il Governo deve presentarsi alle Camere per ottenere la fiducia?",
    opzioni: ["30 giorni", "10 giorni", "60 giorni", "5 giorni"],
    esatta: 1,
    spiegazione: "Art. 94: entro dieci giorni dalla sua formazione il Governo si presenta alle Camere per ottenerne la fiducia."
  },
  {
    id: "CIV-0099", argomento: "magistratura", livello: 1,
    testo: "Quanti sono, di regola, i gradi di giudizio in Italia?",
    opzioni: ["2", "3", "4", "1"],
    esatta: 1,
    spiegazione: "Primo grado, appello e Cassazione. La Cassazione giudica solo sulla corretta applicazione della legge (legittimità)."
  },
  {
    id: "CIV-0100", argomento: "magistratura", livello: 1,
    testo: "Dove ha sede la Corte di cassazione?",
    opzioni: ["Roma", "Milano", "Firenze", "Napoli"],
    esatta: 0,
    spiegazione: "La Corte suprema di cassazione ha sede a Roma, nel Palazzo di Giustizia."
  },

  // ===== Blocco 3 (CIV-0101 – CIV-0150) =====
  {
    id: "CIV-0101", argomento: "magistratura", livello: 2,
    testo: "Di che cosa si occupa principalmente la Corte dei conti?",
    opzioni: ["Dei processi penali", "Della riscossione delle tasse", "Del controllo sulla spesa pubblica", "Della legittimità delle leggi"],
    esatta: 2,
    spiegazione: "Art. 100 e 103: la Corte dei conti esercita il controllo sulla gestione del bilancio dello Stato e giudica in materia di contabilità pubblica."
  },
  {
    id: "CIV-0102", argomento: "magistratura", livello: 2,
    testo: "Qual è il giudice amministrativo di primo grado?",
    opzioni: ["Il giudice di pace", "Il TAR (Tribunale amministrativo regionale)", "Il Consiglio di Stato, in sede giurisdizionale", "La Corte dei conti"],
    esatta: 1,
    spiegazione: "I TAR giudicano i ricorsi contro gli atti della pubblica amministrazione; in appello decide il Consiglio di Stato."
  },
  {
    id: "CIV-0103", argomento: "magistratura", livello: 2,
    testo: "Quali funzioni ha il Consiglio di Stato?",
    opzioni: ["Elegge il Presidente della Repubblica", "È organo di consulenza giuridico-amministrativa e giudice amministrativo di secondo grado", "È il governo delle Regioni", "Giudica la legittimità costituzionale delle leggi e dei decreti del Governo, su richiesta dei giudici"],
    esatta: 1,
    spiegazione: "Art. 100: il Consiglio di Stato è organo di consulenza giuridico-amministrativa e di tutela della giustizia nell'amministrazione."
  },
  {
    id: "CIV-0104", argomento: "organi ausiliari", livello: 2,
    testo: "Che cosa significa la sigla CNEL?",
    opzioni: ["Consiglio nazionale degli enti locali", "Consiglio nazionale dell'economia e del lavoro", "Commissione nazionale per l'etica legislativa", "Comitato nazionale per l'energia e il lavoro"],
    esatta: 1,
    spiegazione: "Art. 99: il CNEL è un organo di consulenza delle Camere e del Governo, composto da esperti e rappresentanti delle categorie produttive."
  },
  {
    id: "CIV-0105", argomento: "magistratura", livello: 2,
    testo: "Secondo l'articolo 112 della Costituzione, l'azione penale da parte del pubblico ministero è:",
    opzioni: ["decisa dal Ministro della Giustizia", "obbligatoria", "decisa dalla vittima", "facoltativa"],
    esatta: 1,
    spiegazione: "Art. 112: il pubblico ministero ha l'obbligo di esercitare l'azione penale."
  },
  {
    id: "CIV-0106", argomento: "magistratura", livello: 3,
    testo: "Che cosa significa che i magistrati sono «inamovibili»?",
    opzioni: ["Che non possono essere processati", "Che non possono essere trasferiti o sospesi se non con le garanzie stabilite dalla legge e su decisione del CSM", "Che restano in carica a vita e non possono essere sospesi o rimossi in nessun caso, nemmeno con un provvedimento disciplinare", "Che non possono cambiare città di residenza"],
    esatta: 1,
    spiegazione: "Art. 107: i magistrati sono inamovibili; possono essere dispensati, sospesi o trasferiti solo con decisione del CSM, con le garanzie di legge o con il loro consenso."
  },
  {
    id: "CIV-0107", argomento: "Corte costituzionale", livello: 2,
    testo: "Quale di queste NON è una funzione della Corte costituzionale?",
    opzioni: ["Giudicare la legittimità costituzionale delle leggi", "Giudicare sulle accuse contro il Presidente della Repubblica", "Nominare il Presidente del Consiglio", "Risolvere i conflitti di attribuzione tra i poteri dello Stato"],
    esatta: 2,
    spiegazione: "Art. 134: la Corte giudica sulla legittimità delle leggi, sui conflitti di attribuzione e sulle accuse al Presidente della Repubblica; decide anche sull'ammissibilità dei referendum abrogativi. Il Presidente del Consiglio è nominato dal Presidente della Repubblica."
  },
  {
    id: "CIV-0108", argomento: "Corte costituzionale", livello: 3,
    testo: "Quando cessa di avere efficacia una legge dichiarata incostituzionale?",
    opzioni: ["Dopo un referendum confermativo", "Quando il Parlamento la abroga", "Dal giorno successivo alla pubblicazione della decisione", "Dopo 60 giorni dalla pubblicazione della decisione nella Gazzetta Ufficiale"],
    esatta: 2,
    spiegazione: "Art. 136: quando la Corte dichiara illegittima una norma, questa cessa di avere efficacia dal giorno successivo alla pubblicazione della decisione."
  },
  {
    id: "CIV-0109", argomento: "autonomie locali", livello: 2,
    testo: "Con quale tipo di legge sono adottati gli statuti delle Regioni a statuto speciale?",
    opzioni: ["Con legge costituzionale", "Con legge regionale", "Con decreto del Presidente della Repubblica", "Con legge ordinaria dello Stato"],
    esatta: 0,
    spiegazione: "Art. 116: le cinque Regioni speciali dispongono di forme particolari di autonomia secondo statuti adottati con legge costituzionale."
  },
  {
    id: "CIV-0110", argomento: "autonomie locali", livello: 2,
    testo: "In che anno è stato riformato il Titolo V della Costituzione, che riguarda Regioni ed enti locali?",
    opzioni: ["2016", "1990", "1970", "2001"],
    esatta: 3,
    spiegazione: "La legge costituzionale 3 del 2001 ha ampliato i poteri di Regioni ed enti locali e riscritto l'articolo 117."
  },
  {
    id: "CIV-0111", argomento: "autonomie locali", livello: 1,
    testo: "Quali sono gli organi del Comune?",
    opzioni: ["Il Prefetto e il Questore", "Il Consiglio regionale e la Giunta", "Il Sindaco e il Presidente della Provincia", "Il Consiglio comunale, la Giunta e il Sindaco"],
    esatta: 3,
    spiegazione: "Il Consiglio è l'organo di indirizzo, la Giunta collabora con il Sindaco, che è il responsabile dell'amministrazione."
  },
  {
    id: "CIV-0112", argomento: "autonomie locali", livello: 2,
    testo: "Chi rappresenta il Governo in ogni provincia?",
    opzioni: ["Il Sindaco del capoluogo", "Il Presidente della Regione", "Il Prefetto", "Il Questore"],
    esatta: 2,
    spiegazione: "Il Prefetto guida la Prefettura (Ufficio territoriale del Governo) e ha competenze in materia di ordine e sicurezza pubblica."
  },
  {
    id: "CIV-0113", argomento: "autonomie locali", livello: 3,
    testo: "Quante Città metropolitane istituì la legge Delrio del 2014 nelle Regioni a statuto ordinario?",
    opzioni: ["20", "107", "10", "14"],
    esatta: 2,
    spiegazione: "Sono Roma, Milano, Napoli, Torino, Bari, Firenze, Bologna, Genova, Venezia e Reggio Calabria. Altre Città metropolitane sono state istituite dalle Regioni a statuto speciale (Sicilia e Sardegna) con proprie leggi."
  },
  {
    id: "CIV-0114", argomento: "autonomie locali", livello: 2,
    testo: "Chi è il sindaco della Città metropolitana?",
    opzioni: ["Di diritto, il sindaco del comune capoluogo", "Il Prefetto", "Un sindaco eletto dai cittadini di tutta l'area", "Il Presidente della Regione"],
    esatta: 0,
    spiegazione: "Per legge (legge Delrio del 2014) il sindaco metropolitano è il sindaco del comune capoluogo."
  },
  {
    id: "CIV-0115", argomento: "autonomie locali", livello: 2,
    testo: "Nei Comuni con più di 15.000 abitanti, che cosa succede se nessun candidato sindaco ottiene la maggioranza assoluta al primo turno?",
    opzioni: ["Vince comunque chi ha più voti", "Si ripetono le elezioni dopo un anno", "Decide il Consiglio comunale", "Si va al ballottaggio tra i due candidati più votati"],
    esatta: 3,
    spiegazione: "Il ballottaggio si tiene due settimane dopo il primo turno. Nei Comuni più piccoli vince invece chi prende più voti."
  },
  {
    id: "CIV-0116", argomento: "autonomie locali", livello: 3,
    testo: "Quale di queste materie è di competenza legislativa esclusiva dello Stato?",
    opzioni: ["Turismo", "Difesa e Forze armate", "Agricoltura", "Artigianato"],
    esatta: 1,
    spiegazione: "Art. 117: difesa, moneta, politica estera, ordine pubblico e altre materie sono riservate allo Stato. Turismo, agricoltura e artigianato non sono elencati e spettano alle Regioni."
  },
  {
    id: "CIV-0117", argomento: "autonomie locali", livello: 3,
    testo: "Nelle materie di legislazione «concorrente», come si dividono i compiti Stato e Regioni?",
    opzioni: ["Decide la Corte costituzionale caso per caso", "Decidono solo le Regioni", "Lo Stato fissa i principi fondamentali, le Regioni fanno le leggi nel dettaglio", "Decide solo lo Stato"],
    esatta: 2,
    spiegazione: "Art. 117, terzo comma: nelle materie concorrenti (es. tutela della salute, istruzione) la potestà legislativa spetta alle Regioni, salvo i principi fondamentali riservati allo Stato."
  },
  {
    id: "CIV-0118", argomento: "simboli della Repubblica", livello: 1,
    testo: "Qual è l'inno nazionale italiano?",
    opzioni: ["Va' pensiero", "La leggenda del Piave", "Il Canto degli Italiani", "Inno alla gioia"],
    esatta: 2,
    spiegazione: "Il Canto degli Italiani (detto anche «Inno di Mameli»), con testo di Goffredo Mameli e musica di Michele Novaro, è l'inno ufficiale per legge dal 2017."
  },
  {
    id: "CIV-0119", argomento: "simboli della Repubblica", livello: 1,
    testo: "Quale festa nazionale si celebra il 2 giugno?",
    opzioni: ["La Festa della Repubblica", "La Festa della Liberazione", "La Giornata dell'Unità nazionale e delle Forze armate", "La Festa dei lavoratori"],
    esatta: 0,
    spiegazione: "Il 2 giugno ricorda il referendum del 1946 con cui gli italiani scelsero la Repubblica."
  },
  {
    id: "CIV-0120", argomento: "simboli della Repubblica", livello: 2,
    testo: "Quali elementi compongono l'emblema della Repubblica italiana?",
    opzioni: ["Il tricolore e una torre", "Una stella, una ruota dentata, un ramo d'ulivo e uno di quercia", "Una lupa e i gemelli Romolo e Remo", "Un'aquila con le ali spiegate, una corona turrita e una spada"],
    esatta: 1,
    spiegazione: "La stella rappresenta l'Italia, la ruota dentata il lavoro, l'ulivo la pace e la quercia la forza e la dignità del popolo."
  },
  {
    id: "CIV-0121", argomento: "simboli della Repubblica", livello: 1,
    testo: "Che cosa ricorda il 4 novembre, Giornata dell'Unità nazionale e delle Forze armate?",
    opzioni: ["La fine della Prima guerra mondiale per l'Italia", "La Liberazione", "La nascita della Repubblica", "L'Unità d'Italia del 1861"],
    esatta: 0,
    spiegazione: "Il 4 novembre 1918 entrò in vigore l'armistizio di Villa Giusti con l'Austria-Ungheria."
  },
  {
    id: "CIV-0122", argomento: "Unione Europea", livello: 1,
    testo: "Com'è la bandiera dell'Unione Europea?",
    opzioni: ["27 stelle dorate su fondo blu", "12 stelle blu su fondo bianco", "12 stelle dorate in cerchio su fondo blu", "Una stella dorata su fondo rosso"],
    esatta: 2,
    spiegazione: "Il numero 12 non indica gli Stati membri: è un simbolo di completezza e unità, e non cambia con gli allargamenti."
  },
  {
    id: "CIV-0123", argomento: "Unione Europea", livello: 1,
    testo: "Qual è l'inno dell'Unione Europea?",
    opzioni: ["L'Inno alla gioia di Beethoven", "Il Bolero di Ravel", "La Marsigliese", "Il Canto degli Italiani"],
    esatta: 0,
    spiegazione: "È il finale della Nona sinfonia di Beethoven, eseguito senza parole."
  },
  {
    id: "CIV-0124", argomento: "Unione Europea", livello: 2,
    testo: "Qual è il motto dell'Unione Europea?",
    opzioni: ["«Uno per tutti, tutti per uno»", "«Libertà, uguaglianza, fratellanza»", "«Dio, patria e famiglia»", "«Unita nella diversità»"],
    esatta: 3,
    spiegazione: "Il motto indica che gli europei collaborano per la pace e il benessere restando arricchiti dalle loro diverse culture e lingue."
  },
  {
    id: "CIV-0125", argomento: "Unione Europea", livello: 3,
    testo: "Da chi è composto il Consiglio europeo?",
    opzioni: ["Dai capi di Stato o di governo degli Stati membri, dal suo Presidente e dal Presidente della Commissione", "Dai deputati europei", "Dai ministri degli Stati membri, diversi a seconda della materia", "Dai giudici della Corte di giustizia"],
    esatta: 0,
    spiegazione: "Il Consiglio europeo definisce gli orientamenti politici generali dell'UE. Il Consiglio dell'UE, invece, riunisce i ministri."
  },
  {
    id: "CIV-0126", argomento: "Unione Europea", livello: 3,
    testo: "Da chi è composto il Consiglio dell'Unione Europea?",
    opzioni: ["Dai ministri degli Stati membri, diversi a seconda della materia", "Dai commissari europei", "Dai presidenti dei parlamenti nazionali", "Dai capi di Stato o di governo"],
    esatta: 0,
    spiegazione: "Il Consiglio dell'UE adotta le leggi insieme al Parlamento europeo: per l'agricoltura si riuniscono i ministri dell'agricoltura, per l'economia quelli dell'economia, e così via."
  },
  {
    id: "CIV-0127", argomento: "Unione Europea", livello: 2,
    testo: "Dove ha sede la Corte di giustizia dell'Unione Europea?",
    opzioni: ["Lussemburgo", "L'Aia", "Bruxelles", "Strasburgo"],
    esatta: 0,
    spiegazione: "La Corte di giustizia ha sede a Lussemburgo e garantisce l'interpretazione e l'applicazione uniforme del diritto UE."
  },
  {
    id: "CIV-0128", argomento: "Unione Europea", livello: 2,
    testo: "Dove ha sede principale la Commissione europea?",
    opzioni: ["Francoforte", "Bruxelles", "Strasburgo", "Lussemburgo"],
    esatta: 1,
    spiegazione: "La Commissione ha sede a Bruxelles."
  },
  {
    id: "CIV-0129", argomento: "Unione Europea", livello: 2,
    testo: "Quanti commissari compongono la Commissione europea?",
    opzioni: ["Uno per ogni Stato membro", "Due per ogni Stato membro", "Dieci in tutto", "Il numero varia in base alla popolazione degli Stati"],
    esatta: 0,
    spiegazione: "La Commissione è composta da un commissario per ciascuno dei 27 Stati membri, compreso il Presidente."
  },
  {
    id: "CIV-0130", argomento: "Unione Europea", livello: 3,
    testo: "Chi elegge il Presidente della Commissione europea?",
    opzioni: ["I cittadini europei con voto diretto", "Il Consiglio dell'UE all'unanimità", "La Corte di giustizia", "Il Parlamento europeo, su proposta del Consiglio europeo"],
    esatta: 3,
    spiegazione: "Il Consiglio europeo propone un candidato tenendo conto delle elezioni europee; il Parlamento europeo lo elegge a maggioranza dei suoi membri."
  },
  {
    id: "CIV-0131", argomento: "Unione Europea", livello: 3,
    testo: "Di che cosa si occupa il Mediatore europeo?",
    opzioni: ["Delle controversie tra gli Stati membri sull'applicazione dei trattati europei", "Dei casi di cattiva amministrazione da parte delle istituzioni dell'UE", "Dell'elezione del Parlamento europeo", "Della politica monetaria"],
    esatta: 1,
    spiegazione: "Qualunque cittadino UE può rivolgersi al Mediatore europeo per denunciare casi di cattiva amministrazione delle istituzioni europee."
  },
  {
    id: "CIV-0132", argomento: "Unione Europea", livello: 3,
    testo: "Che cosa caratterizza un regolamento dell'Unione Europea?",
    opzioni: ["Non è vincolante", "Vale solo per gli Stati che lo approvano", "È obbligatorio in tutti i suoi elementi e direttamente applicabile in ogni Stato membro", "Vincola solo nel risultato, lasciando agli Stati la scelta dei mezzi"],
    esatta: 2,
    spiegazione: "Il regolamento si applica così com'è, senza bisogno di leggi nazionali. È la direttiva che vincola solo nel risultato."
  },
  {
    id: "CIV-0133", argomento: "Unione Europea", livello: 3,
    testo: "Che cosa caratterizza una direttiva dell'Unione Europea?",
    opzioni: ["Non è vincolante", "Vale solo per le istituzioni europee", "Vincola gli Stati nel risultato da raggiungere, lasciando loro la scelta della forma e dei mezzi", "È direttamente applicabile in tutti gli Stati membri, senza bisogno di alcuna legge nazionale di recepimento"],
    esatta: 2,
    spiegazione: "Gli Stati devono «recepire» la direttiva con proprie leggi entro un termine stabilito."
  },
  {
    id: "CIV-0134", argomento: "Unione Europea", livello: 3,
    testo: "Quanti deputati elegge l'Italia al Parlamento europeo nella legislatura 2024-2029?",
    opzioni: ["73", "96", "54", "76"],
    esatta: 3,
    spiegazione: "All'Italia spettano 76 seggi su 720. Il numero di seggi di ogni Paese dipende dalla popolazione."
  },
  {
    id: "CIV-0135", argomento: "Unione Europea", livello: 3,
    testo: "Quanti sono in tutto i deputati del Parlamento europeo eletti nel 2024?",
    opzioni: ["630", "705", "720", "751"],
    esatta: 2,
    spiegazione: "Nel 2024 sono stati eletti 720 deputati; nella legislatura precedente erano 705 (751 prima della Brexit)."
  },
  {
    id: "CIV-0136", argomento: "Unione Europea", livello: 2,
    testo: "Che cosa ha introdotto il Trattato di Maastricht per i cittadini degli Stati membri?",
    opzioni: ["La doppia cittadinanza obbligatoria", "Il passaporto unico al posto delle carte d'identità", "L'abolizione delle cittadinanze nazionali", "La cittadinanza europea, che si aggiunge a quella nazionale"],
    esatta: 3,
    spiegazione: "È cittadino dell'UE chiunque abbia la cittadinanza di uno Stato membro; la cittadinanza europea non sostituisce quella nazionale."
  },
  {
    id: "CIV-0137", argomento: "Unione Europea", livello: 2,
    testo: "Quale documento, proclamato a Nizza nel 2000, elenca i diritti fondamentali dei cittadini dell'UE?",
    opzioni: ["Il Manifesto di Ventotene", "La Dichiarazione universale dei diritti umani", "La Carta dei diritti fondamentali dell'Unione Europea", "La Convenzione europea dei diritti dell'uomo"],
    esatta: 2,
    spiegazione: "Con il Trattato di Lisbona la Carta ha lo stesso valore giuridico dei trattati."
  },
  {
    id: "CIV-0138", argomento: "diritti umani", livello: 2,
    testo: "Quale organizzazione adottò nel 1948 la Dichiarazione universale dei diritti umani?",
    opzioni: ["Il Consiglio d'Europa", "La NATO", "L'Unione Europea", "L'ONU"],
    esatta: 3,
    spiegazione: "La Dichiarazione fu approvata dall'Assemblea generale delle Nazioni Unite il 10 dicembre 1948."
  },
  {
    id: "CIV-0139", argomento: "diritti umani", livello: 3,
    testo: "Dove ha sede la Corte europea dei diritti dell'uomo?",
    opzioni: ["Bruxelles", "Lussemburgo", "Strasburgo", "L'Aia"],
    esatta: 2,
    spiegazione: "La Corte EDU, organo del Consiglio d'Europa, giudica le violazioni della Convenzione europea dei diritti dell'uomo. Non va confusa con la Corte di giustizia dell'UE, che ha sede a Lussemburgo."
  },
  {
    id: "CIV-0140", argomento: "forze di polizia", livello: 2,
    testo: "Da quale Ministro dipende direttamente la Guardia di Finanza?",
    opzioni: ["Dal Ministro della Giustizia", "Dal Ministro della Difesa", "Dal Ministro dell'Economia e delle Finanze", "Dal Ministro dell'Interno"],
    esatta: 2,
    spiegazione: "La Guardia di Finanza è un corpo di polizia a ordinamento militare che dipende direttamente dal Ministro dell'Economia e delle Finanze."
  },
  {
    id: "CIV-0141", argomento: "forze di polizia", livello: 2,
    testo: "Da quale Ministero dipende la Polizia di Stato?",
    opzioni: ["Dal Ministero dell'Economia e delle Finanze", "Dal Ministero della Difesa", "Dal Ministero dell'Interno", "Dal Ministero della Giustizia"],
    esatta: 2,
    spiegazione: "La Polizia di Stato fa parte del Dipartimento della Pubblica Sicurezza del Ministero dell'Interno."
  },
  {
    id: "CIV-0142", argomento: "forze di polizia", livello: 2,
    testo: "Da quale Ministero dipende la Polizia Penitenziaria?",
    opzioni: ["Dal Ministero dell'Interno", "Dal Ministero della Giustizia", "Dal Ministero della Salute", "Dal Ministero della Difesa"],
    esatta: 1,
    spiegazione: "La Polizia Penitenziaria opera negli istituti di pena e dipende dal Dipartimento dell'amministrazione penitenziaria del Ministero della Giustizia."
  },
  {
    id: "CIV-0143", argomento: "forze di polizia", livello: 2,
    testo: "L'Arma dei Carabinieri è:",
    opzioni: ["un corpo di polizia civile", "un corpo dei Vigili del fuoco", "una Forza armata con compiti di polizia", "una polizia locale"],
    esatta: 2,
    spiegazione: "Dal 2000 i Carabinieri sono la quarta Forza armata, inquadrata nel Ministero della Difesa; per l'ordine e la sicurezza pubblica dipendono funzionalmente dal Ministro dell'Interno."
  },
  {
    id: "CIV-0144", argomento: "forze di polizia", livello: 1,
    testo: "Qual è il numero unico europeo per le emergenze?",
    opzioni: ["113", "118", "115", "112"],
    esatta: 3,
    spiegazione: "Il 112 è il numero unico di emergenza europeo. In Italia esistono anche il 113 (Polizia), il 115 (Vigili del fuoco) e il 118 (emergenza sanitaria), che nelle zone attive confluiscono nel 112."
  },
  {
    id: "CIV-0145", argomento: "magistratura", livello: 3,
    testo: "Come sono eletti i membri non di diritto del Consiglio Superiore della Magistratura?",
    opzioni: ["Per due terzi dai magistrati e per un terzo dal Parlamento in seduta comune", "Metà dal Governo e metà dal Parlamento in seduta comune, tra magistrati con almeno quindici anni di servizio", "Tutti dai magistrati", "Tutti dal Parlamento"],
    esatta: 0,
    spiegazione: "Art. 104: i membri elettivi sono scelti per due terzi da tutti i magistrati ordinari e per un terzo dal Parlamento tra professori di diritto e avvocati con almeno 15 anni di esercizio."
  },
  {
    id: "CIV-0146", argomento: "referendum", livello: 3,
    testo: "Per quale di queste leggi NON è ammesso il referendum abrogativo?",
    opzioni: ["Le leggi sul nucleare", "La legge sul divorzio", "Le leggi sulla caccia", "Le leggi tributarie e di bilancio"],
    esatta: 3,
    spiegazione: "Art. 75: non è ammesso il referendum per le leggi tributarie e di bilancio, di amnistia e di indulto e di autorizzazione a ratificare trattati internazionali."
  },
  {
    id: "CIV-0147", argomento: "Costituzione", livello: 1,
    testo: "Secondo l'articolo 21, la stampa può essere soggetta ad autorizzazioni o censure?",
    opzioni: ["No", "Sì, se lo decide il Governo", "Sì, sempre", "Sì, in tempo di elezioni"],
    esatta: 0,
    spiegazione: "Art. 21: la stampa non può essere soggetta ad autorizzazioni o censure. Il sequestro è possibile solo con atto motivato dell'autorità giudiziaria nei casi previsti dalla legge."
  },
  {
    id: "CIV-0148", argomento: "autonomie locali", livello: 3,
    testo: "Secondo l'articolo 117, nel rispetto di che cosa Stato e Regioni esercitano la potestà legislativa?",
    opzioni: ["Solo della Costituzione", "Dei regolamenti comunali", "Della Costituzione, dei vincoli derivanti dall'Unione Europea e degli obblighi internazionali", "Solo delle leggi dello Stato e dei principi fissati dalla Corte costituzionale, senza vincoli esterni"],
    esatta: 2,
    spiegazione: "Art. 117, primo comma: la potestà legislativa è esercitata dallo Stato e dalle Regioni nel rispetto della Costituzione, dei vincoli dell'ordinamento comunitario e degli obblighi internazionali."
  },
  {
    id: "CIV-0149", argomento: "Costituzione", livello: 3,
    testo: "Che cosa prevede l'articolo 81 della Costituzione, riformato nel 2012?",
    opzioni: ["L'obbligo di aumentare la spesa ogni anno", "L'equilibrio tra le entrate e le spese del bilancio dello Stato", "Il divieto di emettere titoli di Stato", "L'abolizione delle tasse locali"],
    esatta: 1,
    spiegazione: "Con la legge costituzionale 1 del 2012 è stato introdotto il principio dell'equilibrio di bilancio, tenendo conto delle fasi del ciclo economico."
  },
  {
    id: "CIV-0150", argomento: "Costituzione", livello: 3,
    testo: "Quando una legge di revisione costituzionale NON può essere sottoposta a referendum?",
    opzioni: ["Quando è stata approvata in seconda votazione da ciascuna Camera con la maggioranza dei due terzi", "Mai: il referendum è sempre obbligatorio", "Quando riguarda le Regioni", "Quando è proposta dal Governo e approvata da entrambe le Camere entro dodici mesi dalla presentazione"],
    esatta: 0,
    spiegazione: "Art. 138: il referendum si può chiedere (da 1/5 dei membri di una Camera, 500.000 elettori o 5 Consigli regionali) solo se la legge è stata approvata a maggioranza assoluta ma inferiore ai due terzi."
  }

]);
