/* DOMANDE — Scienze
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'SCI-0001',            // unico e per sempre: prefisso SCI + numero progressivo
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
SPC.domande('scienze', [

  // ===== Blocco 1 (SCI-0001 – SCI-0050) =====
  {
    id: "SCI-0001", argomento: "corpo umano", livello: 1,
    testo: "Quale organo pompa il sangue in tutto il corpo?",
    opzioni: ["I reni", "Il cuore", "I polmoni", "Il fegato"],
    esatta: 1,
    spiegazione: "Il cuore è un muscolo che, contraendosi, spinge il sangue nelle arterie verso tutto l'organismo."
  },
  {
    id: "SCI-0002", argomento: "corpo umano", livello: 1,
    testo: "In quale organo avvengono gli scambi di ossigeno e anidride carbonica con l'aria?",
    opzioni: ["Nel fegato", "Nel cuore", "Nei polmoni", "Nello stomaco"],
    esatta: 2,
    spiegazione: "Negli alveoli polmonari l'ossigeno passa nel sangue e l'anidride carbonica viene espulsa con l'espirazione."
  },
  {
    id: "SCI-0003", argomento: "corpo umano", livello: 1,
    testo: "Quanti sono i gruppi sanguigni del sistema AB0?",
    opzioni: ["Otto", "Due: positivo e negativo", "Quattro: A, B, AB e 0", "Tre: A, B e 0"],
    esatta: 2,
    spiegazione: "Il sistema AB0 distingue i gruppi A, B, AB e 0. Il fattore Rh (positivo o negativo) è un sistema diverso."
  },
  {
    id: "SCI-0004", argomento: "corpo umano", livello: 2,
    testo: "Qual è la funzione principale dei globuli rossi?",
    opzioni: ["Difendere dalle infezioni", "Produrre ormoni", "Far coagulare il sangue", "Trasportare l'ossigeno"],
    esatta: 3,
    spiegazione: "I globuli rossi contengono l'emoglobina, che lega l'ossigeno. I globuli bianchi difendono dalle infezioni, le piastrine servono alla coagulazione."
  },
  {
    id: "SCI-0005", argomento: "corpo umano", livello: 2,
    testo: "Quale organo produce l'insulina?",
    opzioni: ["La tiroide", "Il pancreas", "Il fegato", "Lo stomaco"],
    esatta: 1,
    spiegazione: "L'insulina è prodotta dal pancreas e serve a regolare il livello di zucchero (glucosio) nel sangue."
  },
  {
    id: "SCI-0006", argomento: "corpo umano", livello: 1,
    testo: "Qual è l'osso più lungo del corpo umano?",
    opzioni: ["La tibia", "La colonna vertebrale", "Il femore", "L'omero"],
    esatta: 2,
    spiegazione: "Il femore è l'osso della coscia ed è il più lungo e robusto dello scheletro."
  },
  {
    id: "SCI-0007", argomento: "corpo umano", livello: 2,
    testo: "Quale organo filtra il sangue e produce l'urina?",
    opzioni: ["La milza", "Il fegato", "I reni", "La vescica"],
    esatta: 2,
    spiegazione: "I reni filtrano il sangue eliminando sostanze di scarto e acqua in eccesso, che formano l'urina. La vescica la raccoglie soltanto."
  },
  {
    id: "SCI-0008", argomento: "corpo umano", livello: 2,
    testo: "Dove inizia la digestione dei cibi?",
    opzioni: ["Nell'intestino tenue", "Nell'esofago", "Nello stomaco", "Nella bocca"],
    esatta: 3,
    spiegazione: "La digestione inizia in bocca, con la masticazione e la saliva, che contiene un enzima che comincia a scomporre gli amidi."
  },
  {
    id: "SCI-0009", argomento: "corpo umano", livello: 1,
    testo: "Quale vitamina produce il corpo grazie all'esposizione al sole?",
    opzioni: ["La vitamina B12", "La vitamina C", "La vitamina A", "La vitamina D"],
    esatta: 3,
    spiegazione: "La pelle esposta ai raggi del sole produce vitamina D, importante per assorbire il calcio e mantenere sane le ossa."
  },
  {
    id: "SCI-0010", argomento: "corpo umano", livello: 2,
    testo: "Il sistema nervoso centrale è formato da:",
    opzioni: ["nervi e muscoli", "polmoni e trachea", "encefalo e midollo spinale", "cuore e vasi sanguigni"],
    esatta: 2,
    spiegazione: "Encefalo (cervello, cervelletto, tronco encefalico) e midollo spinale formano il sistema nervoso centrale; i nervi formano quello periferico."
  },
  {
    id: "SCI-0011", argomento: "biologia", livello: 1,
    testo: "Qual è l'unità fondamentale di tutti gli esseri viventi?",
    opzioni: ["L'organo", "La cellula", "L'atomo", "Il tessuto"],
    esatta: 1,
    spiegazione: "Tutti gli esseri viventi sono formati da una o più cellule. L'atomo è l'unità della materia, viva o non viva."
  },
  {
    id: "SCI-0012", argomento: "biologia", livello: 1,
    testo: "Con quale processo le piante producono zuccheri usando la luce del sole?",
    opzioni: ["La respirazione", "La fermentazione", "La digestione", "La fotosintesi clorofilliana"],
    esatta: 3,
    spiegazione: "Con la fotosintesi le piante usano luce, acqua e anidride carbonica per produrre zuccheri e liberano ossigeno."
  },
  {
    id: "SCI-0013", argomento: "biologia", livello: 2,
    testo: "Quale gas liberano le piante durante la fotosintesi?",
    opzioni: ["Anidride carbonica", "Metano", "Azoto", "Ossigeno"],
    esatta: 3,
    spiegazione: "Le piante assorbono anidride carbonica e liberano ossigeno."
  },
  {
    id: "SCI-0014", argomento: "biologia", livello: 2,
    testo: "Dove si trova il DNA nelle cellule animali e vegetali?",
    opzioni: ["Soprattutto nel nucleo", "Nella membrana cellulare", "Solo nei globuli rossi", "Nella parete cellulare"],
    esatta: 0,
    spiegazione: "Nelle cellule con nucleo (eucariote) il DNA si trova soprattutto nel nucleo; una piccola parte è anche nei mitocondri."
  },
  {
    id: "SCI-0015", argomento: "biologia", livello: 2,
    testo: "Che cosa sono gli organismi erbivori?",
    opzioni: ["Animali che si nutrono di altri animali", "Animali che si nutrono di vegetali", "Funghi che decompongono la materia", "Piante che producono il proprio nutrimento"],
    esatta: 1,
    spiegazione: "Gli erbivori mangiano piante. I carnivori mangiano altri animali, gli onnivori entrambi."
  },
  {
    id: "SCI-0016", argomento: "biologia", livello: 2,
    testo: "Quale di questi animali è un mammifero?",
    opzioni: ["Lo squalo", "Il pinguino", "Il delfino", "La tartaruga"],
    esatta: 2,
    spiegazione: "Il delfino respira con i polmoni e allatta i piccoli: è un mammifero. Lo squalo è un pesce, il pinguino un uccello, la tartaruga un rettile."
  },
  {
    id: "SCI-0017", argomento: "biologia", livello: 2,
    testo: "A che cosa servono i vaccini?",
    opzioni: ["A stimolare il sistema immunitario a difendersi da una malattia", "A curare le infezioni già in corso uccidendo i batteri", "A ridurre la febbre", "A sostituire i globuli rossi"],
    esatta: 0,
    spiegazione: "I vaccini «allenano» il sistema immunitario a riconoscere un microbo. Gli antibiotici, invece, curano le infezioni da batteri."
  },
  {
    id: "SCI-0018", argomento: "biologia", livello: 2,
    testo: "Gli antibiotici sono efficaci contro:",
    opzioni: ["i batteri", "i virus", "tutti i microbi", "i funghi e i virus"],
    esatta: 0,
    spiegazione: "Gli antibiotici agiscono sui batteri; contro i virus, come quelli dell'influenza, non funzionano."
  },
  {
    id: "SCI-0019", argomento: "biologia", livello: 3,
    testo: "Chi formulò la teoria dell'evoluzione per selezione naturale?",
    opzioni: ["Louis Pasteur", "Gregor Mendel", "Isaac Newton", "Charles Darwin"],
    esatta: 3,
    spiegazione: "Darwin la espose nel 1859 nell'«Origine delle specie». Mendel studiò l'ereditarietà dei caratteri, Pasteur i microrganismi."
  },
  {
    id: "SCI-0020", argomento: "ecologia", livello: 2,
    testo: "In una catena alimentare, chi sono i produttori?",
    opzioni: ["Le piante e gli altri organismi che fanno la fotosintesi", "I funghi e i batteri decompositori", "Gli animali erbivori", "Gli animali carnivori"],
    esatta: 0,
    spiegazione: "I produttori creano sostanza organica dalla luce del sole; i consumatori (erbivori e carnivori) la mangiano, i decompositori la riciclano."
  },
  {
    id: "SCI-0021", argomento: "chimica", livello: 1,
    testo: "Qual è la formula chimica dell'acqua?",
    opzioni: ["NaCl", "H2O", "O2", "CO2"],
    esatta: 1,
    spiegazione: "Una molecola d'acqua è formata da due atomi di idrogeno e uno di ossigeno. CO2 è l'anidride carbonica, NaCl il sale da cucina."
  },
  {
    id: "SCI-0022", argomento: "chimica", livello: 1,
    testo: "Qual è il simbolo chimico dell'oro?",
    opzioni: ["Fe", "Ag", "Or", "Au"],
    esatta: 3,
    spiegazione: "Au deriva dal latino aurum. Ag è l'argento (argentum), Fe il ferro."
  },
  {
    id: "SCI-0023", argomento: "chimica", livello: 2,
    testo: "Qual è il simbolo chimico del sodio?",
    opzioni: ["S", "Na", "So", "Sd"],
    esatta: 1,
    spiegazione: "Na deriva dal latino natrium. S è il simbolo dello zolfo."
  },
  {
    id: "SCI-0024", argomento: "chimica", livello: 1,
    testo: "Quale gas è il più abbondante nell'aria che respiriamo?",
    opzioni: ["L'ossigeno", "L'azoto", "L'idrogeno", "L'anidride carbonica"],
    esatta: 1,
    spiegazione: "L'aria contiene circa il 78% di azoto e il 21% di ossigeno; l'anidride carbonica è una piccolissima parte."
  },
  {
    id: "SCI-0025", argomento: "chimica", livello: 2,
    testo: "Una sostanza con pH 2 è:",
    opzioni: ["basica", "neutra", "salata", "acida"],
    esatta: 3,
    spiegazione: "La scala del pH va da 0 a 14: sotto 7 le sostanze sono acide, a 7 neutre (come l'acqua pura), sopra 7 basiche."
  },
  {
    id: "SCI-0026", argomento: "chimica", livello: 2,
    testo: "Come si chiama il passaggio di una sostanza dallo stato liquido a quello gassoso?",
    opzioni: ["Solidificazione", "Fusione", "Evaporazione", "Condensazione"],
    esatta: 2,
    spiegazione: "Da liquido a gas è evaporazione (o ebollizione); da gas a liquido è condensazione; da solido a liquido fusione; da liquido a solido solidificazione."
  },
  {
    id: "SCI-0027", argomento: "chimica", livello: 2,
    testo: "Quali particelle si trovano nel nucleo di un atomo?",
    opzioni: ["Elettroni e protoni", "Solo elettroni", "Protoni e neutroni", "Elettroni e neutroni"],
    esatta: 2,
    spiegazione: "Nel nucleo ci sono protoni (carica positiva) e neutroni (senza carica); gli elettroni (carica negativa) si muovono intorno al nucleo."
  },
  {
    id: "SCI-0028", argomento: "chimica", livello: 3,
    testo: "Chi ideò la tavola periodica degli elementi?",
    opzioni: ["Marie Curie", "Albert Einstein", "Antoine Lavoisier", "Dmitrij Mendeleev"],
    esatta: 3,
    spiegazione: "Mendeleev la pubblicò nel 1869, ordinando gli elementi in base alle loro proprietà e lasciando spazi per quelli non ancora scoperti."
  },
  {
    id: "SCI-0029", argomento: "chimica", livello: 2,
    testo: "Il sale da cucina è formato principalmente da:",
    opzioni: ["cloruro di sodio", "bicarbonato di sodio", "solfato di rame", "carbonato di calcio"],
    esatta: 0,
    spiegazione: "Il sale da cucina è cloruro di sodio, NaCl."
  },
  {
    id: "SCI-0030", argomento: "fisica", livello: 1,
    testo: "Qual è l'unità di misura della forza nel Sistema Internazionale?",
    opzioni: ["Il joule", "Il watt", "Il newton", "Il pascal"],
    esatta: 2,
    spiegazione: "La forza si misura in newton (N). Il joule misura l'energia, il watt la potenza, il pascal la pressione."
  },
  {
    id: "SCI-0031", argomento: "fisica", livello: 1,
    testo: "A quale temperatura bolle l'acqua al livello del mare?",
    opzioni: ["0 °C", "100 °C", "120 °C", "90 °C"],
    esatta: 1,
    spiegazione: "Alla pressione del livello del mare l'acqua bolle a 100 °C e congela a 0 °C. In alta montagna bolle a temperature più basse."
  },
  {
    id: "SCI-0032", argomento: "fisica", livello: 2,
    testo: "In quale unità si misura la potenza elettrica di un elettrodomestico?",
    opzioni: ["In ohm", "In watt", "In ampere", "In volt"],
    esatta: 1,
    spiegazione: "La potenza si misura in watt (W). Il volt misura la tensione, l'ampere la corrente, l'ohm la resistenza."
  },
  {
    id: "SCI-0033", argomento: "fisica", livello: 2,
    testo: "Che cosa viaggia più veloce?",
    opzioni: ["Il suono", "Un aereo supersonico", "Una nave", "La luce"],
    esatta: 3,
    spiegazione: "La luce viaggia a circa 300.000 km al secondo nel vuoto; il suono nell'aria a circa 340 metri al secondo."
  },
  {
    id: "SCI-0034", argomento: "fisica", livello: 2,
    testo: "Perché durante un temporale si vede prima il lampo e poi si sente il tuono?",
    opzioni: ["Perché gli occhi sono più vicini alle nuvole", "Perché il tuono nasce dopo il lampo", "Perché il suono viaggia solo di notte", "Perché la luce è molto più veloce del suono"],
    esatta: 3,
    spiegazione: "Lampo e tuono nascono insieme, ma la luce arriva quasi subito, mentre il suono impiega circa 3 secondi per percorrere un chilometro."
  },
  {
    id: "SCI-0035", argomento: "fisica", livello: 2,
    testo: "Il suono può propagarsi nel vuoto?",
    opzioni: ["Sì, ancora più velocemente", "Sì, ma solo i suoni acuti", "Sì, ma solo di notte", "No, ha bisogno di un mezzo come aria, acqua o solidi"],
    esatta: 3,
    spiegazione: "Il suono è una vibrazione che si trasmette attraverso la materia: nel vuoto, per esempio nello spazio, non si propaga."
  },
  {
    id: "SCI-0036", argomento: "fisica", livello: 3,
    testo: "Chi formulò la legge della gravitazione universale?",
    opzioni: ["Albert Einstein", "Alessandro Volta", "Galileo Galilei", "Isaac Newton"],
    esatta: 3,
    spiegazione: "Newton descrisse la gravitazione universale nel 1687. Galileo studiò la caduta dei corpi, Volta inventò la pila."
  },
  {
    id: "SCI-0037", argomento: "fisica", livello: 2,
    testo: "Quale scienziato italiano inventò la pila elettrica?",
    opzioni: ["Galileo Galilei", "Guglielmo Marconi", "Enrico Fermi", "Alessandro Volta"],
    esatta: 3,
    spiegazione: "Volta costruì la prima pila intorno al 1800. Da lui prende il nome l'unità di misura della tensione, il volt."
  },
  {
    id: "SCI-0038", argomento: "fisica", livello: 2,
    testo: "Quale di questi materiali è un buon conduttore di elettricità?",
    opzioni: ["Il rame", "La plastica", "La gomma", "Il legno secco"],
    esatta: 0,
    spiegazione: "I metalli come il rame conducono bene la corrente: per questo si usano nei fili elettrici, rivestiti di plastica che invece è isolante."
  },
  {
    id: "SCI-0039", argomento: "fisica", livello: 2,
    testo: "Qual è l'unità di misura dell'energia nel Sistema Internazionale?",
    opzioni: ["Il metro", "Il joule", "Il newton", "Il grado Celsius"],
    esatta: 1,
    spiegazione: "L'energia e il lavoro si misurano in joule (J)."
  },
  {
    id: "SCI-0040", argomento: "astronomia", livello: 1,
    testo: "Qual è il pianeta più vicino al Sole?",
    opzioni: ["Marte", "Venere", "Mercurio", "La Terra"],
    esatta: 2,
    spiegazione: "L'ordine dei pianeti dal Sole è: Mercurio, Venere, Terra, Marte, Giove, Saturno, Urano, Nettuno."
  },
  {
    id: "SCI-0041", argomento: "astronomia", livello: 1,
    testo: "Qual è il pianeta più grande del Sistema solare?",
    opzioni: ["Nettuno", "Saturno", "Giove", "La Terra"],
    esatta: 2,
    spiegazione: "Giove è il più grande: ha un diametro circa 11 volte quello terrestre."
  },
  {
    id: "SCI-0042", argomento: "astronomia", livello: 1,
    testo: "Che cos'è il Sole?",
    opzioni: ["Un satellite", "Una cometa", "Un pianeta", "Una stella"],
    esatta: 3,
    spiegazione: "Il Sole è una stella, cioè un enorme corpo di gas che produce energia con le reazioni nucleari nel suo interno."
  },
  {
    id: "SCI-0043", argomento: "astronomia", livello: 2,
    testo: "Quanto tempo impiega la Terra a compiere un giro intorno al Sole?",
    opzioni: ["Un giorno", "Circa dieci anni", "Un mese", "Circa un anno"],
    esatta: 3,
    spiegazione: "La rivoluzione intorno al Sole dura circa 365 giorni e 6 ore. La rotazione su sé stessa, invece, dura circa 24 ore."
  },
  {
    id: "SCI-0044", argomento: "astronomia", livello: 2,
    testo: "Da che cosa dipende l'alternarsi del giorno e della notte?",
    opzioni: ["Dalla rotazione della Terra su sé stessa", "Dalle fasi della Luna", "Dalla distanza tra la Terra e il Sole", "Dalla rivoluzione della Terra intorno al Sole"],
    esatta: 0,
    spiegazione: "Ruotando su sé stessa, la Terra espone al Sole metà della sua superficie alla volta: dove è illuminata è giorno."
  },
  {
    id: "SCI-0045", argomento: "astronomia", livello: 2,
    testo: "Qual è l'unico satellite naturale della Terra?",
    opzioni: ["Il Sole", "La Luna", "Venere", "Marte"],
    esatta: 1,
    spiegazione: "La Luna è l'unico satellite naturale della Terra e le gira intorno in circa 27 giorni."
  },
  {
    id: "SCI-0046", argomento: "scienze della Terra", livello: 2,
    testo: "Che cos'è l'epicentro di un terremoto?",
    opzioni: ["Il punto in profondità dove ha origine il terremoto", "Il punto della superficie terrestre che si trova sopra l'ipocentro", "Lo strumento che misura i terremoti", "Il cratere di un vulcano"],
    esatta: 1,
    spiegazione: "L'ipocentro è il punto in profondità dove si genera la scossa; l'epicentro è il punto in superficie proprio sopra di esso. Lo strumento che registra le scosse è il sismografo."
  },
  {
    id: "SCI-0047", argomento: "scienze della Terra", livello: 2,
    testo: "Quale strato dell'atmosfera è il più vicino alla superficie terrestre?",
    opzioni: ["La stratosfera", "La mesosfera", "La troposfera", "La termosfera"],
    esatta: 2,
    spiegazione: "Nella troposfera, lo strato più basso, avvengono i fenomeni meteorologici. Sopra c'è la stratosfera, che contiene lo strato di ozono."
  },
  {
    id: "SCI-0048", argomento: "scienze della Terra", livello: 2,
    testo: "A che cosa serve lo strato di ozono nell'atmosfera?",
    opzioni: ["A filtrare gran parte dei raggi ultravioletti del Sole", "A produrre la pioggia", "A generare i venti", "A trattenere l'ossigeno"],
    esatta: 0,
    spiegazione: "L'ozono della stratosfera assorbe gran parte dei raggi ultravioletti, dannosi per gli esseri viventi."
  },
  {
    id: "SCI-0049", argomento: "scienze della Terra", livello: 2,
    testo: "L'effetto serra è dovuto soprattutto:",
    opzioni: ["al buco nell'ozono", "all'avvicinamento della Terra al Sole", "alle eruzioni dei vulcani sottomarini", "a gas come l'anidride carbonica che trattengono il calore nell'atmosfera"],
    esatta: 3,
    spiegazione: "Alcuni gas (anidride carbonica, metano, vapore acqueo) trattengono il calore. L'aumento di questi gas dovuto alle attività umane riscalda il clima."
  },
  {
    id: "SCI-0050", argomento: "chimica", livello: 2,
    testo: "Che cos'è una miscela omogenea?",
    opzioni: ["Un composto che non si scioglie in acqua", "Una miscela in cui i componenti non si distinguono, come l'acqua con lo zucchero sciolto", "Una sostanza pura formata da un solo elemento", "Una miscela in cui i componenti si vedono, come acqua e sabbia"],
    esatta: 1,
    spiegazione: "Nelle miscele omogenee (soluzioni) i componenti sono distribuiti in modo uniforme e non si distinguono. In quelle eterogenee, come acqua e sabbia, si vedono."
  },

  // ===== Blocco 2 (SCI-0051 – SCI-0107) =====
  {
    id: "SCI-0051", argomento: "corpo umano", livello: 1,
    testo: "Quante ossa ha, all'incirca, lo scheletro di una persona adulta?",
    opzioni: ["306", "106", "56", "206"],
    esatta: 3,
    spiegazione: "Lo scheletro adulto conta circa 206 ossa; alla nascita sono di più, perché alcune poi si saldano tra loro."
  },
  {
    id: "SCI-0052", argomento: "corpo umano", livello: 1,
    testo: "Quale organo produce la bile?",
    opzioni: ["La milza", "Il fegato", "Lo stomaco", "Il pancreas"],
    esatta: 1,
    spiegazione: "La bile è prodotta dal fegato e raccolta nella cistifellea; aiuta a digerire i grassi."
  },
  {
    id: "SCI-0053", argomento: "corpo umano", livello: 2,
    testo: "Quale funzione hanno le piastrine nel sangue?",
    opzioni: ["Digeriscono gli zuccheri", "Aiutano la coagulazione e fermano le emorragie", "Producono anticorpi", "Trasportano l'ossigeno"],
    esatta: 1,
    spiegazione: "Le piastrine formano il tappo che chiude le piccole ferite. L'ossigeno lo trasportano i globuli rossi."
  },
  {
    id: "SCI-0054", argomento: "corpo umano", livello: 2,
    testo: "Quale funzione hanno i globuli bianchi?",
    opzioni: ["Fanno coagulare il sangue", "Trasportano l'ossigeno ai tessuti", "Producono la bile", "Difendono l'organismo da virus e batteri"],
    esatta: 3,
    spiegazione: "I globuli bianchi fanno parte del sistema immunitario e combattono le infezioni."
  },
  {
    id: "SCI-0055", argomento: "corpo umano", livello: 2,
    testo: "Quali vasi sanguigni portano il sangue dal cuore verso il resto del corpo?",
    opzioni: ["Le arterie", "I bronchi", "Le vene", "I vasi linfatici"],
    esatta: 0,
    spiegazione: "Le arterie partono dal cuore; le vene riportano il sangue al cuore. I bronchi sono le vie dell'aria nei polmoni."
  },
  {
    id: "SCI-0056", argomento: "corpo umano", livello: 2,
    testo: "Dove avviene principalmente l'assorbimento delle sostanze nutritive?",
    opzioni: ["Nella bocca", "Nell'esofago", "Nell'intestino tenue", "Nell'intestino crasso"],
    esatta: 2,
    spiegazione: "Nell'intestino tenue i nutrienti passano nel sangue attraverso i villi intestinali; il crasso assorbe soprattutto acqua."
  },
  {
    id: "SCI-0057", argomento: "corpo umano", livello: 1,
    testo: "Quante camere (cavità) ha il cuore umano?",
    opzioni: ["Tre: due atri e un ventricolo", "Quattro: due atri e due ventricoli", "Sei", "Due: un atrio e un ventricolo"],
    esatta: 1,
    spiegazione: "Il cuore ha due atri, che ricevono il sangue, e due ventricoli, che lo spingono fuori."
  },
  {
    id: "SCI-0058", argomento: "corpo umano", livello: 2,
    testo: "Qual è il muscolo principale della respirazione?",
    opzioni: ["Il cuore", "Il quadricipite", "Il bicipite", "Il diaframma"],
    esatta: 3,
    spiegazione: "Il diaframma, sotto i polmoni, si abbassa durante l'inspirazione e fa entrare l'aria."
  },
  {
    id: "SCI-0059", argomento: "corpo umano", livello: 3,
    testo: "Quale ghiandola è chiamata «ghiandola principale» perché regola molte altre ghiandole?",
    opzioni: ["Le surrenali", "Il pancreas", "La tiroide", "L'ipofisi"],
    esatta: 3,
    spiegazione: "L'ipofisi, alla base del cervello, produce ormoni che controllano tiroide, surrenali e ghiandole sessuali."
  },
  {
    id: "SCI-0060", argomento: "corpo umano", livello: 2,
    testo: "Di quale vitamina sono ricchi in particolare gli agrumi?",
    opzioni: ["Vitamina C", "Vitamina D", "Vitamina K", "Vitamina B12"],
    esatta: 0,
    spiegazione: "Arance, limoni e mandarini sono ricchi di vitamina C, importante per le difese e per i tessuti."
  },
  {
    id: "SCI-0061", argomento: "corpo umano", livello: 2,
    testo: "Quale parte dell'occhio regola la quantità di luce che entra?",
    opzioni: ["L'iride, con la pupilla", "La retina", "Il cristallino", "Il nervo ottico"],
    esatta: 0,
    spiegazione: "L'iride allarga o restringe la pupilla. La retina riceve le immagini, il cristallino le mette a fuoco."
  },
  {
    id: "SCI-0062", argomento: "biologia", livello: 2,
    testo: "Come si chiama la divisione di una cellula in due cellule figlie identiche?",
    opzioni: ["Meiosi", "Mitosi", "Osmosi", "Fotosintesi"],
    esatta: 1,
    spiegazione: "La mitosi produce due cellule uguali alla madre. La meiosi forma invece le cellule riproduttive con metà dei cromosomi."
  },
  {
    id: "SCI-0063", argomento: "biologia", livello: 2,
    testo: "Quanti cromosomi ha una cellula umana normale, escluse quelle riproduttive?",
    opzioni: ["64", "48", "23", "46"],
    esatta: 3,
    spiegazione: "Le cellule umane hanno 23 coppie di cromosomi, cioè 46. Ovuli e spermatozoi ne hanno 23."
  },
  {
    id: "SCI-0064", argomento: "biologia", livello: 2,
    testo: "Quale struttura delle cellule produce gran parte dell'energia?",
    opzioni: ["I mitocondri", "Il nucleo", "La parete cellulare", "I cloroplasti"],
    esatta: 0,
    spiegazione: "I mitocondri trasformano gli zuccheri in energia con la respirazione cellulare. I cloroplasti, presenti nelle piante, fanno la fotosintesi."
  },
  {
    id: "SCI-0065", argomento: "biologia", livello: 2,
    testo: "Quale di queste strutture si trova nelle cellule vegetali ma non in quelle animali?",
    opzioni: ["Il nucleo", "I mitocondri", "La membrana cellulare", "La parete cellulare"],
    esatta: 3,
    spiegazione: "La parete di cellulosa dà rigidità alla cellula vegetale; nucleo, membrana e mitocondri ci sono in entrambe."
  },
  {
    id: "SCI-0066", argomento: "biologia", livello: 1,
    testo: "Come si chiamano gli animali che hanno la colonna vertebrale?",
    opzioni: ["Molluschi", "Invertebrati", "Vertebrati", "Artropodi"],
    esatta: 2,
    spiegazione: "Pesci, anfibi, rettili, uccelli e mammiferi sono vertebrati. Molluschi e artropodi sono invertebrati."
  },
  {
    id: "SCI-0067", argomento: "biologia", livello: 1,
    testo: "Quale di questi animali è un anfibio?",
    opzioni: ["Il delfino", "La rana", "La lucertola", "Il pinguino"],
    esatta: 1,
    spiegazione: "La rana nasce in acqua come girino e da adulta vive anche sulla terra. La lucertola è un rettile, il delfino un mammifero, il pinguino un uccello."
  },
  {
    id: "SCI-0068", argomento: "biologia", livello: 2,
    testo: "Quale di questi animali è un rettile?",
    opzioni: ["Lo squalo", "Il pipistrello", "La salamandra", "La tartaruga"],
    esatta: 3,
    spiegazione: "La tartaruga è un rettile. La salamandra è un anfibio, il pipistrello un mammifero, lo squalo un pesce."
  },
  {
    id: "SCI-0069", argomento: "biologia", livello: 2,
    testo: "Come si chiamano gli organismi che si nutrono di resti di altri esseri viventi, come funghi e batteri del suolo?",
    opzioni: ["Decompositori", "Erbivori", "Produttori", "Carnivori"],
    esatta: 0,
    spiegazione: "I decompositori trasformano i resti organici in sostanze minerali, che tornano disponibili per le piante."
  },
  {
    id: "SCI-0070", argomento: "biologia", livello: 3,
    testo: "Chi è considerato il padre della genetica, per i suoi studi sui piselli?",
    opzioni: ["Alexander Fleming", "Charles Darwin", "Louis Pasteur", "Gregor Mendel"],
    esatta: 3,
    spiegazione: "Mendel scoprì le leggi dell'ereditarietà nell'Ottocento. Fleming scoprì la penicillina, Pasteur studiò i microrganismi."
  },
  {
    id: "SCI-0071", argomento: "biologia", livello: 2,
    testo: "Chi scoprì la penicillina, il primo antibiotico?",
    opzioni: ["Alexander Fleming", "Edward Jenner", "Robert Koch", "Louis Pasteur"],
    esatta: 0,
    spiegazione: "Fleming la scoprì nel 1928 osservando una muffa. Jenner sviluppò il primo vaccino, contro il vaiolo."
  },
  {
    id: "SCI-0072", argomento: "biologia", livello: 2,
    testo: "Da che cosa sono causate malattie come l'influenza e il morbillo?",
    opzioni: ["Da batteri", "Da carenze di vitamine", "Da virus", "Da funghi"],
    esatta: 2,
    spiegazione: "Influenza e morbillo sono malattie virali: per questo gli antibiotici non servono a curarle."
  },
  {
    id: "SCI-0073", argomento: "chimica", livello: 1,
    testo: "Qual è il simbolo chimico del ferro?",
    opzioni: ["Fr", "Fi", "F", "Fe"],
    esatta: 3,
    spiegazione: "Fe viene dal latino ferrum. F è il fluoro, Fr il francio."
  },
  {
    id: "SCI-0074", argomento: "chimica", livello: 1,
    testo: "Qual è il simbolo chimico dell'ossigeno?",
    opzioni: ["Og", "Ox", "O", "Os"],
    esatta: 2,
    spiegazione: "L'ossigeno ha simbolo O. Os è l'osmio."
  },
  {
    id: "SCI-0075", argomento: "chimica", livello: 2,
    testo: "Qual è il simbolo chimico dell'argento?",
    opzioni: ["Ar", "Ag", "Al", "Au"],
    esatta: 1,
    spiegazione: "Ag viene dal latino argentum. Au è l'oro, Ar l'argon, Al l'alluminio."
  },
  {
    id: "SCI-0076", argomento: "chimica", livello: 2,
    testo: "Qual è la formula chimica dell'anidride carbonica?",
    opzioni: ["CO", "H₂O", "O₂", "CO₂"],
    esatta: 3,
    spiegazione: "L'anidride carbonica (diossido di carbonio) ha un atomo di carbonio e due di ossigeno. CO è il monossido di carbonio."
  },
  {
    id: "SCI-0077", argomento: "chimica", livello: 2,
    testo: "Quale particella dell'atomo ha carica elettrica negativa?",
    opzioni: ["L'elettrone", "Il protone", "Il nucleo", "Il neutrone"],
    esatta: 0,
    spiegazione: "Gli elettroni sono negativi e girano intorno al nucleo; i protoni sono positivi, i neutroni senza carica."
  },
  {
    id: "SCI-0078", argomento: "chimica", livello: 2,
    testo: "Una soluzione con pH 7 è:",
    opzioni: ["Neutra", "Fortemente basica", "Fortemente acida", "Corrosiva per forza"],
    esatta: 0,
    spiegazione: "La scala del pH va da 0 a 14: 7 è neutro, sotto è acido, sopra è basico. L'acqua pura ha pH 7."
  },
  {
    id: "SCI-0079", argomento: "chimica", livello: 2,
    testo: "Come si chiama il passaggio di una sostanza dallo stato solido a quello liquido?",
    opzioni: ["Evaporazione", "Condensazione", "Fusione", "Sublimazione"],
    esatta: 2,
    spiegazione: "La fusione è il passaggio da solido a liquido, come il ghiaccio che diventa acqua."
  },
  {
    id: "SCI-0080", argomento: "chimica", livello: 3,
    testo: "Come si chiama il passaggio diretto dallo stato solido allo stato gassoso?",
    opzioni: ["Condensazione", "Sublimazione", "Solidificazione", "Fusione"],
    esatta: 1,
    spiegazione: "Nella sublimazione il solido diventa gas senza passare dal liquido, come la naftalina o il ghiaccio secco."
  },
  {
    id: "SCI-0081", argomento: "chimica", livello: 2,
    testo: "A quale temperatura l'acqua pura diventa ghiaccio, al livello del mare?",
    opzioni: ["4 °C", "0 °C", "100 °C", "−10 °C"],
    esatta: 1,
    spiegazione: "L'acqua solidifica a 0 °C e bolle a 100 °C, alla pressione del livello del mare."
  },
  {
    id: "SCI-0082", argomento: "chimica", livello: 3,
    testo: "Quale gas, inodore e molto pericoloso, si forma quando la combustione avviene con poco ossigeno?",
    opzioni: ["Il monossido di carbonio", "L'ossigeno", "L'elio", "L'azoto"],
    esatta: 0,
    spiegazione: "Il monossido di carbonio (CO) è tossico e non si sente: per questo stufe e caldaie vanno controllate e i locali aerati."
  },
  {
    id: "SCI-0083", argomento: "fisica", livello: 1,
    testo: "Qual è l'unità di misura della temperatura nel Sistema Internazionale?",
    opzioni: ["Il kelvin", "Il pascal", "Il grado Fahrenheit", "La caloria"],
    esatta: 0,
    spiegazione: "Nel Sistema Internazionale la temperatura si misura in kelvin; nella vita di tutti i giorni in Italia si usano i gradi Celsius."
  },
  {
    id: "SCI-0084", argomento: "fisica", livello: 2,
    testo: "Qual è l'unità di misura della pressione nel Sistema Internazionale?",
    opzioni: ["Il volt", "Il pascal", "Il newton", "Il watt"],
    esatta: 1,
    spiegazione: "La pressione si misura in pascal. Il newton misura la forza, il watt la potenza, il volt la tensione elettrica."
  },
  {
    id: "SCI-0085", argomento: "fisica", livello: 2,
    testo: "Qual è la velocità della luce nel vuoto, approssimativamente?",
    opzioni: ["3.000 km all'ora", "300 km al secondo", "340 metri al secondo", "300.000 km al secondo"],
    esatta: 3,
    spiegazione: "La luce viaggia a circa 300.000 km/s. 340 m/s è invece la velocità del suono nell'aria."
  },
  {
    id: "SCI-0086", argomento: "fisica", livello: 2,
    testo: "Qual è la velocità del suono nell'aria, approssimativamente?",
    opzioni: ["Circa 300.000 km al secondo", "Circa 340 metri al secondo", "Circa 34 km al secondo", "Circa 3 metri al secondo"],
    esatta: 1,
    spiegazione: "Il suono percorre circa 340 m al secondo nell'aria a temperatura ambiente: per questo il tuono arriva dopo il lampo."
  },
  {
    id: "SCI-0087", argomento: "fisica", livello: 2,
    testo: "Quale grandezza si misura in volt?",
    opzioni: ["La corrente elettrica", "La potenza elettrica", "La tensione elettrica", "La resistenza elettrica"],
    esatta: 2,
    spiegazione: "In volt si misura la tensione. La corrente si misura in ampere, la resistenza in ohm, la potenza in watt."
  },
  {
    id: "SCI-0088", argomento: "fisica", livello: 2,
    testo: "Quale grandezza si misura in ampere?",
    opzioni: ["La tensione elettrica", "L'intensità della corrente elettrica", "La temperatura", "La pressione"],
    esatta: 1,
    spiegazione: "L'ampere misura quanta carica elettrica passa ogni secondo in un conduttore."
  },
  {
    id: "SCI-0089", argomento: "fisica", livello: 2,
    testo: "Perché un oggetto di ferro pieno affonda in acqua, mentre una nave di ferro galleggia?",
    opzioni: ["Perché la nave, piena d'aria, sposta un volume d'acqua che pesa quanto lei", "Perché l'acqua di mare non ha peso", "Perché il ferro della nave è più leggero", "Perché la nave è verniciata"],
    esatta: 0,
    spiegazione: "Per il principio di Archimede un corpo galleggia se sposta un peso d'acqua uguale al proprio: la forma cava della nave lo permette."
  },
  {
    id: "SCI-0090", argomento: "fisica", livello: 3,
    testo: "Quale scienziato formulò il principio secondo cui un corpo immerso in un fluido riceve una spinta verso l'alto?",
    opzioni: ["Archimede", "Galileo Galilei", "Newton", "Einstein"],
    esatta: 0,
    spiegazione: "Il principio di Archimede risale al III secolo a.C."
  },
  {
    id: "SCI-0091", argomento: "fisica", livello: 2,
    testo: "Che cosa misura un termometro?",
    opzioni: ["L'umidità dell'aria", "La velocità del vento", "La temperatura", "La pressione atmosferica"],
    esatta: 2,
    spiegazione: "Il termometro misura la temperatura. La pressione si misura con il barometro, l'umidità con l'igrometro, il vento con l'anemometro."
  },
  {
    id: "SCI-0092", argomento: "fisica", livello: 2,
    testo: "Quale strumento misura la pressione atmosferica?",
    opzioni: ["L'anemometro", "Il sismografo", "Il barometro", "Il termometro"],
    esatta: 2,
    spiegazione: "Il barometro misura la pressione dell'aria ed è usato per le previsioni del tempo; il sismografo registra i terremoti."
  },
  {
    id: "SCI-0093", argomento: "astronomia", livello: 1,
    testo: "Quale pianeta è conosciuto come il «pianeta rosso»?",
    opzioni: ["Marte", "Giove", "Saturno", "Venere"],
    esatta: 0,
    spiegazione: "Marte deve il colore rossastro agli ossidi di ferro presenti sulla sua superficie."
  },
  {
    id: "SCI-0094", argomento: "astronomia", livello: 1,
    testo: "Quale pianeta è famoso per i suoi grandi anelli?",
    opzioni: ["Marte", "Mercurio", "Venere", "Saturno"],
    esatta: 3,
    spiegazione: "Anche altri pianeti giganti hanno anelli, ma quelli di Saturno sono i più grandi e visibili."
  },
  {
    id: "SCI-0095", argomento: "astronomia", livello: 2,
    testo: "Quanti sono i pianeti del Sistema solare?",
    opzioni: ["Nove", "Sette", "Otto", "Dieci"],
    esatta: 2,
    spiegazione: "Sono otto: Mercurio, Venere, Terra, Marte, Giove, Saturno, Urano e Nettuno. Dal 2006 Plutone è un pianeta nano."
  },
  {
    id: "SCI-0096", argomento: "astronomia", livello: 2,
    testo: "Quanto tempo impiega la Luna a compiere un giro intorno alla Terra, all'incirca?",
    opzioni: ["Circa 27 giorni", "Circa un anno", "Circa 7 giorni", "Circa 24 ore"],
    esatta: 0,
    spiegazione: "La Luna compie un'orbita in circa 27 giorni; il ciclo completo delle fasi lunari dura invece circa 29 giorni e mezzo."
  },
  {
    id: "SCI-0097", argomento: "astronomia", livello: 2,
    testo: "Che cosa provoca le stagioni sulla Terra?",
    opzioni: ["La rotazione della Terra su sé stessa", "Le macchie solari", "L'inclinazione dell'asse terrestre", "La distanza variabile tra Terra e Luna"],
    esatta: 2,
    spiegazione: "L'asse inclinato fa sì che, durante l'anno, i raggi del Sole arrivino più o meno diretti sui due emisferi."
  },
  {
    id: "SCI-0098", argomento: "astronomia", livello: 3,
    testo: "Che cos'è un'eclissi di Sole?",
    opzioni: ["La Luna si mette tra la Terra e il Sole e ne copre la luce", "Il Sole si spegne per qualche minuto", "La Terra si mette tra il Sole e la Luna", "Una nuvola copre il Sole"],
    esatta: 0,
    spiegazione: "Durante l'eclissi solare la Luna nasconde il Sole. Nell'eclissi di Luna è invece la Terra a fare ombra alla Luna."
  },
  {
    id: "SCI-0099", argomento: "astronomia", livello: 2,
    testo: "Come si chiama la galassia di cui fa parte il Sistema solare?",
    opzioni: ["Via Lattea", "Grande Carro", "Orione", "Andromeda"],
    esatta: 0,
    spiegazione: "Il Sistema solare si trova in un braccio della Via Lattea. Andromeda è una galassia vicina, Orione e il Grande Carro sono gruppi di stelle."
  },
  {
    id: "SCI-0100", argomento: "scienze della Terra", livello: 2,
    testo: "Come si chiama la roccia fusa che fuoriesce da un vulcano?",
    opzioni: ["Arenaria", "Granito", "Magma solido", "Lava"],
    esatta: 3,
    spiegazione: "Sotto terra si chiama magma, quando esce in superficie lava. Il granito è una roccia che si forma dal magma raffreddato in profondità."
  },
  {
    id: "SCI-0101", argomento: "scienze della Terra", livello: 2,
    testo: "Con quale scala si misura la magnitudo, cioè l'energia liberata da un terremoto?",
    opzioni: ["Scala Celsius", "Scala Mercalli", "Scala Richter", "Scala Beaufort"],
    esatta: 2,
    spiegazione: "La scala Richter misura l'energia del terremoto; la Mercalli valuta gli effetti e i danni; la Beaufort misura la forza del vento."
  },
  {
    id: "SCI-0102", argomento: "scienze della Terra", livello: 2,
    testo: "Quale strato della Terra si trova sotto la crosta?",
    opzioni: ["L'atmosfera", "Il nucleo interno", "Il mantello", "La litosfera esterna"],
    esatta: 2,
    spiegazione: "Dall'esterno verso l'interno: crosta, mantello, nucleo esterno e nucleo interno."
  },
  {
    id: "SCI-0103", argomento: "scienze della Terra", livello: 3,
    testo: "Come si chiama la teoria secondo cui la superficie terrestre è divisa in grandi placche in movimento?",
    opzioni: ["Teoria dell'evoluzione", "Tettonica delle placche", "Teoria eliocentrica", "Teoria del Big Bang"],
    esatta: 1,
    spiegazione: "Il movimento delle placche spiega terremoti, vulcani e la formazione delle montagne."
  },
  {
    id: "SCI-0104", argomento: "scienze della Terra", livello: 2,
    testo: "Quale fenomeno trasforma l'acqua dei mari in vapore, dando inizio al ciclo dell'acqua?",
    opzioni: ["L'evaporazione causata dal calore del Sole", "Il congelamento dei ghiacciai", "Le maree causate dalla Luna", "La condensazione delle nuvole"],
    esatta: 0,
    spiegazione: "Il Sole scalda l'acqua, che evapora, si condensa in nuvole e torna a terra come pioggia o neve."
  },
  {
    id: "SCI-0105", argomento: "ecologia", livello: 2,
    testo: "Quali di queste sono fonti di energia rinnovabili?",
    opzioni: ["Uranio e carbone", "Gas naturale e gasolio", "Sole, vento e acqua", "Petrolio, carbone e gas"],
    esatta: 2,
    spiegazione: "Le fonti rinnovabili si rigenerano in tempi brevi. Petrolio, carbone e gas sono fossili e si esauriscono."
  },
  {
    id: "SCI-0106", argomento: "ecologia", livello: 2,
    testo: "Che cosa si intende per raccolta differenziata?",
    opzioni: ["Lo smaltimento dei rifiuti in mare", "La raccolta dei rifiuti in un solo sacco", "La combustione di tutti i rifiuti", "La separazione dei rifiuti per tipo, per poterli riciclare"],
    esatta: 3,
    spiegazione: "Separare carta, plastica, vetro e organico permette di riciclare i materiali e ridurre le discariche."
  },
  {
    id: "SCI-0107", argomento: "ecologia", livello: 2,
    testo: "Che cos'è la biodiversità?",
    opzioni: ["Un tipo di energia rinnovabile", "Una malattia delle piante", "La varietà di specie viventi presenti in un ambiente", "Un metodo di coltivazione"],
    esatta: 2,
    spiegazione: "Più la biodiversità è alta, più un ecosistema è ricco e resistente ai cambiamenti."
  }

]);
