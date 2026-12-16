/* DOMANDE — Geografia
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'GEO-0001',            // unico e per sempre: prefisso GEO + numero progressivo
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
SPC.domande('geografia', [

  // ===== Blocco 1 (GEO-0001 – GEO-0050) =====
  {
    id: "GEO-0001", argomento: "Italia - rilievi", livello: 1,
    testo: "Qual è la montagna più alta d'Italia?",
    opzioni: ["Cervino", "Monte Bianco", "Monte Rosa", "Gran Paradiso"],
    esatta: 1,
    spiegazione: "Il Monte Bianco (circa 4.800 m), al confine con la Francia, è la vetta più alta d'Italia e delle Alpi. Il Gran Paradiso è la vetta più alta interamente in territorio italiano."
  },
  {
    id: "GEO-0002", argomento: "Italia - rilievi", livello: 1,
    testo: "Quale catena montuosa percorre la penisola italiana in tutta la sua lunghezza?",
    opzioni: ["Le Alpi", "Le Prealpi", "Le Dolomiti", "Gli Appennini"],
    esatta: 3,
    spiegazione: "Gli Appennini vanno dalla Liguria fino alla Calabria e proseguono in Sicilia."
  },
  {
    id: "GEO-0003", argomento: "Italia - rilievi", livello: 2,
    testo: "In quali regioni si trovano le Dolomiti?",
    opzioni: ["Abruzzo e Molise", "Piemonte e Valle d'Aosta", "Lombardia e Liguria", "Trentino-Alto Adige, Veneto e Friuli-Venezia Giulia"],
    esatta: 3,
    spiegazione: "Le Dolomiti, patrimonio UNESCO, si estendono tra Trentino-Alto Adige, Veneto e Friuli-Venezia Giulia."
  },
  {
    id: "GEO-0004", argomento: "Italia - rilievi", livello: 1,
    testo: "Qual è il vulcano attivo più alto d'Europa?",
    opzioni: ["Vesuvio", "Vulcano", "Stromboli", "Etna"],
    esatta: 3,
    spiegazione: "L'Etna, in Sicilia, supera i 3.300 metri ed è il vulcano attivo più alto d'Europa."
  },
  {
    id: "GEO-0005", argomento: "Italia - rilievi", livello: 1,
    testo: "In quale regione si trova il Vesuvio?",
    opzioni: ["Lazio", "Campania", "Sicilia", "Calabria"],
    esatta: 1,
    spiegazione: "Il Vesuvio domina il golfo di Napoli, in Campania."
  },
  {
    id: "GEO-0006", argomento: "Italia - pianure", livello: 1,
    testo: "Qual è la pianura più estesa d'Italia?",
    opzioni: ["La Piana Campana", "La Pianura Padana", "La Maremma", "Il Tavoliere delle Puglie"],
    esatta: 1,
    spiegazione: "La Pianura Padana, formata dal Po e dai suoi affluenti, è la più vasta pianura italiana."
  },
  {
    id: "GEO-0007", argomento: "Italia - acque", livello: 1,
    testo: "Qual è il lago più grande d'Italia?",
    opzioni: ["Lago Trasimeno", "Lago Maggiore", "Lago di Garda", "Lago di Como"],
    esatta: 2,
    spiegazione: "Il Lago di Garda, tra Lombardia, Veneto e Trentino, è il più esteso d'Italia."
  },
  {
    id: "GEO-0008", argomento: "Italia - acque", livello: 2,
    testo: "Qual è il secondo fiume più lungo d'Italia, dopo il Po?",
    opzioni: ["Adige", "Tevere", "Piave", "Arno"],
    esatta: 0,
    spiegazione: "L'Adige è lungo circa 410 km; il Tevere, di poco più corto, è il terzo."
  },
  {
    id: "GEO-0009", argomento: "Italia - acque", livello: 2,
    testo: "In quale regione nasce il Po, alle pendici del Monviso?",
    opzioni: ["Valle d'Aosta", "Emilia-Romagna", "Lombardia", "Piemonte"],
    esatta: 3,
    spiegazione: "Il Po nasce dal Monviso, in provincia di Cuneo (Piemonte), e sfocia nel mare Adriatico."
  },
  {
    id: "GEO-0010", argomento: "Italia - acque", livello: 1,
    testo: "Quale città è attraversata dal Tevere?",
    opzioni: ["Verona", "Roma", "Firenze", "Torino"],
    esatta: 1,
    spiegazione: "Il Tevere attraversa Roma e sfocia nel mar Tirreno vicino a Fiumicino."
  },
  {
    id: "GEO-0011", argomento: "Italia - acque", livello: 1,
    testo: "Quali città sono attraversate dall'Arno?",
    opzioni: ["Verona e Trento", "Roma e Napoli", "Torino e Milano", "Firenze e Pisa"],
    esatta: 3,
    spiegazione: "L'Arno attraversa la Toscana passando per Firenze e Pisa."
  },
  {
    id: "GEO-0012", argomento: "Italia - mari", livello: 1,
    testo: "Quale mare bagna Venezia?",
    opzioni: ["Mar Ionio", "Mar Tirreno", "Mar Ligure", "Mar Adriatico"],
    esatta: 3,
    spiegazione: "Venezia sorge nella laguna veneta, sull'Adriatico."
  },
  {
    id: "GEO-0013", argomento: "Italia - mari", livello: 1,
    testo: "Quali terre separa lo Stretto di Messina?",
    opzioni: ["Sicilia e Sardegna", "Sardegna e Corsica", "Sicilia e Calabria", "Calabria e Puglia"],
    esatta: 2,
    spiegazione: "Lo Stretto di Messina divide la Sicilia dalla Calabria."
  },
  {
    id: "GEO-0014", argomento: "Italia - mari", livello: 2,
    testo: "Quali isole separa lo Stretto di Bonifacio?",
    opzioni: ["Elba e Corsica", "Sardegna e Corsica", "Sicilia e Malta", "Sicilia e Sardegna"],
    esatta: 1,
    spiegazione: "Lo Stretto di Bonifacio separa la Sardegna (Italia) dalla Corsica (Francia)."
  },
  {
    id: "GEO-0015", argomento: "Italia - isole", livello: 1,
    testo: "Qual è l'isola più grande d'Italia?",
    opzioni: ["Sardegna", "Sicilia", "Corsica", "Elba"],
    esatta: 1,
    spiegazione: "La Sicilia è l'isola più grande d'Italia e del Mediterraneo. La Corsica appartiene alla Francia."
  },
  {
    id: "GEO-0016", argomento: "Italia - isole", livello: 2,
    testo: "A quale regione appartengono le isole Eolie?",
    opzioni: ["Sicilia", "Campania", "Sardegna", "Toscana"],
    esatta: 0,
    spiegazione: "Le Eolie (Lipari, Vulcano, Stromboli e le altre) si trovano a nord della Sicilia, in provincia di Messina."
  },
  {
    id: "GEO-0017", argomento: "Italia - isole", livello: 2,
    testo: "A quale regione appartiene l'isola d'Elba?",
    opzioni: ["Liguria", "Sardegna", "Toscana", "Lazio"],
    esatta: 2,
    spiegazione: "L'Elba è la più grande isola dell'arcipelago toscano, in provincia di Livorno."
  },
  {
    id: "GEO-0018", argomento: "Italia - regioni", livello: 2,
    testo: "Qual è la regione più estesa d'Italia?",
    opzioni: ["Lombardia", "Sardegna", "Piemonte", "Sicilia"],
    esatta: 3,
    spiegazione: "La Sicilia (circa 25.800 km²) supera di poco il Piemonte."
  },
  {
    id: "GEO-0019", argomento: "Italia - regioni", livello: 1,
    testo: "Qual è la regione più popolosa d'Italia?",
    opzioni: ["Campania", "Lombardia", "Lazio", "Sicilia"],
    esatta: 1,
    spiegazione: "La Lombardia ha circa 10 milioni di abitanti."
  },
  {
    id: "GEO-0020", argomento: "Italia - regioni", livello: 1,
    testo: "Qual è la regione più piccola d'Italia?",
    opzioni: ["Liguria", "Valle d'Aosta", "Molise", "Umbria"],
    esatta: 1,
    spiegazione: "La Valle d'Aosta è la più piccola sia per superficie sia per popolazione."
  },
  {
    id: "GEO-0021", argomento: "Italia - regioni", livello: 2,
    testo: "Quale di queste regioni NON è bagnata dal mare?",
    opzioni: ["Marche", "Molise", "Abruzzo", "Umbria"],
    esatta: 3,
    spiegazione: "Le regioni senza sbocco sul mare sono Valle d'Aosta, Piemonte, Lombardia, Trentino-Alto Adige e Umbria. Il Molise ha un breve tratto di costa adriatica."
  },
  {
    id: "GEO-0022", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della Sardegna?",
    opzioni: ["Olbia", "Sassari", "Cagliari", "Nuoro"],
    esatta: 2,
    spiegazione: "Cagliari è il capoluogo della Sardegna."
  },
  {
    id: "GEO-0023", argomento: "Italia - capoluoghi", livello: 2,
    testo: "Qual è il capoluogo della Calabria?",
    opzioni: ["Catanzaro", "Cosenza", "Reggio Calabria", "Crotone"],
    esatta: 0,
    spiegazione: "Il capoluogo è Catanzaro, anche se Reggio Calabria è la città più popolosa."
  },
  {
    id: "GEO-0024", argomento: "Italia - capoluoghi", livello: 2,
    testo: "Qual è il capoluogo del Molise?",
    opzioni: ["Potenza", "Pescara", "Isernia", "Campobasso"],
    esatta: 3,
    spiegazione: "Campobasso è il capoluogo del Molise. Pescara è in Abruzzo, Potenza è il capoluogo della Basilicata."
  },
  {
    id: "GEO-0025", argomento: "Italia - capoluoghi", livello: 2,
    testo: "Qual è il capoluogo della Basilicata?",
    opzioni: ["Potenza", "Bari", "Matera", "Campobasso"],
    esatta: 0,
    spiegazione: "Il capoluogo è Potenza; Matera è l'altro capoluogo di provincia della regione."
  },
  {
    id: "GEO-0026", argomento: "Italia - capoluoghi", livello: 2,
    testo: "Qual è il capoluogo del Trentino-Alto Adige?",
    opzioni: ["Verona", "Bolzano", "Trento", "Belluno"],
    esatta: 2,
    spiegazione: "Trento è il capoluogo della regione; Bolzano è il capoluogo della Provincia autonoma omonima."
  },
  {
    id: "GEO-0027", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo del Friuli-Venezia Giulia?",
    opzioni: ["Gorizia", "Pordenone", "Udine", "Trieste"],
    esatta: 3,
    spiegazione: "Trieste è il capoluogo del Friuli-Venezia Giulia."
  },
  {
    id: "GEO-0028", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della Puglia?",
    opzioni: ["Foggia", "Bari", "Lecce", "Taranto"],
    esatta: 1,
    spiegazione: "Bari è il capoluogo della Puglia."
  },
  {
    id: "GEO-0029", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo delle Marche?",
    opzioni: ["Ascoli Piceno", "Pesaro", "Macerata", "Ancona"],
    esatta: 3,
    spiegazione: "Ancona è il capoluogo delle Marche."
  },
  {
    id: "GEO-0030", argomento: "Italia - capoluoghi", livello: 2,
    testo: "Qual è il capoluogo dell'Abruzzo?",
    opzioni: ["Chieti", "Pescara", "Teramo", "L'Aquila"],
    esatta: 3,
    spiegazione: "Il capoluogo è L'Aquila, anche se Pescara è la città più popolosa della regione."
  },
  {
    id: "GEO-0031", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo dell'Umbria?",
    opzioni: ["Assisi", "Perugia", "Spoleto", "Terni"],
    esatta: 1,
    spiegazione: "Perugia è il capoluogo dell'Umbria."
  },
  {
    id: "GEO-0032", argomento: "Italia - confini", livello: 2,
    testo: "Quale di questi Stati NON confina con l'Italia?",
    opzioni: ["Croazia", "Svizzera", "Slovenia", "Austria"],
    esatta: 0,
    spiegazione: "L'Italia confina con Francia, Svizzera, Austria e Slovenia, oltre agli Stati interni di San Marino e Città del Vaticano."
  },
  {
    id: "GEO-0033", argomento: "Italia - popolazione", livello: 1,
    testo: "Quanti abitanti ha circa l'Italia?",
    opzioni: ["Circa 100 milioni", "Circa 75 milioni", "Circa 45 milioni", "Circa 59 milioni"],
    esatta: 3,
    spiegazione: "Secondo l'ISTAT, al 1° gennaio 2026 la popolazione residente era di circa 58,9 milioni, stabile rispetto all'anno precedente."
  },
  {
    id: "GEO-0034", argomento: "Italia - popolazione", livello: 1,
    testo: "Qual è la città più popolosa d'Italia?",
    opzioni: ["Roma", "Torino", "Napoli", "Milano"],
    esatta: 0,
    spiegazione: "Roma ha circa 2,7-2,8 milioni di abitanti; Milano è la seconda."
  },
  {
    id: "GEO-0035", argomento: "Italia - risorse", livello: 3,
    testo: "In quale regione si trova Larderello, il principale centro italiano di produzione di energia geotermica?",
    opzioni: ["Toscana", "Campania", "Lazio", "Sicilia"],
    esatta: 0,
    spiegazione: "A Larderello, in provincia di Pisa, si sfrutta il vapore naturale del sottosuolo: fu il primo impianto geotermico al mondo a produrre elettricità."
  },
  {
    id: "GEO-0036", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale della Polonia?",
    opzioni: ["Varsavia", "Praga", "Budapest", "Cracovia"],
    esatta: 0,
    spiegazione: "Varsavia è la capitale della Polonia. Praga è la capitale della Repubblica Ceca, Budapest dell'Ungheria."
  },
  {
    id: "GEO-0037", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Romania?",
    opzioni: ["Bucarest", "Sofia", "Belgrado", "Budapest"],
    esatta: 0,
    spiegazione: "Bucarest è la capitale della Romania; Sofia è quella della Bulgaria, Belgrado della Serbia."
  },
  {
    id: "GEO-0038", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale della Svezia?",
    opzioni: ["Oslo", "Helsinki", "Copenaghen", "Stoccolma"],
    esatta: 3,
    spiegazione: "Stoccolma è la capitale della Svezia. Oslo è in Norvegia, Helsinki in Finlandia, Copenaghen in Danimarca."
  },
  {
    id: "GEO-0039", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Croazia?",
    opzioni: ["Spalato", "Zagabria", "Sarajevo", "Lubiana"],
    esatta: 1,
    spiegazione: "Zagabria è la capitale della Croazia; Lubiana è quella della Slovenia."
  },
  {
    id: "GEO-0040", argomento: "Europa - capitali", livello: 3,
    testo: "Qual è la capitale dei Paesi Bassi?",
    opzioni: ["Rotterdam", "Amsterdam", "Bruxelles", "L'Aia"],
    esatta: 1,
    spiegazione: "La capitale è Amsterdam, mentre il governo e il parlamento hanno sede all'Aia."
  },
  {
    id: "GEO-0041", argomento: "Europa - Stati", livello: 2,
    testo: "Qual è lo Stato più esteso dell'Unione Europea?",
    opzioni: ["Spagna", "Svezia", "Francia", "Germania"],
    esatta: 2,
    spiegazione: "La Francia è il Paese più grande dell'UE (oltre 550.000 km² solo nella parte europea), seguita da Spagna e Svezia."
  },
  {
    id: "GEO-0042", argomento: "Europa - Stati", livello: 1,
    testo: "Qual è lo Stato più popoloso dell'Unione Europea?",
    opzioni: ["Spagna", "Germania", "Italia", "Francia"],
    esatta: 1,
    spiegazione: "La Germania ha circa 83 milioni di abitanti; seguono Francia e Italia."
  },
  {
    id: "GEO-0043", argomento: "Europa - Stati", livello: 2,
    testo: "Qual è lo Stato più piccolo dell'Unione Europea?",
    opzioni: ["Malta", "Slovenia", "Lussemburgo", "Cipro"],
    esatta: 0,
    spiegazione: "Malta ha una superficie di circa 316 km². San Marino e Vaticano sono più piccoli, ma non fanno parte dell'UE."
  },
  {
    id: "GEO-0044", argomento: "Europa - Stati", livello: 2,
    testo: "Quale di questi Paesi dell'Unione Europea NON usa l'euro?",
    opzioni: ["Danimarca", "Croazia", "Irlanda", "Francia"],
    esatta: 0,
    spiegazione: "La Danimarca ha mantenuto la corona danese. La Croazia usa l'euro dal 2023."
  },
  {
    id: "GEO-0045", argomento: "Europa - Stati", livello: 2,
    testo: "Quale Stato dell'Unione Europea è un'isola del Mediterraneo orientale?",
    opzioni: ["Portogallo", "Cipro", "Malta", "Irlanda"],
    esatta: 1,
    spiegazione: "Cipro si trova nel Mediterraneo orientale, a sud della Turchia. Malta è nel Mediterraneo centrale, l'Irlanda nell'Atlantico."
  },
  {
    id: "GEO-0046", argomento: "Europa - Stati", livello: 2,
    testo: "Quante lingue ufficiali ha il Belgio?",
    opzioni: ["4", "2", "1", "3"],
    esatta: 3,
    spiegazione: "Le lingue ufficiali del Belgio sono olandese (fiammingo), francese e tedesco."
  },
  {
    id: "GEO-0047", argomento: "Europa - Stati", livello: 1,
    testo: "Qual è la lingua ufficiale dell'Austria?",
    opzioni: ["Ungherese", "Austriaco", "Tedesco", "Francese"],
    esatta: 2,
    spiegazione: "In Austria la lingua ufficiale è il tedesco. L'«austriaco» non è una lingua a sé."
  },
  {
    id: "GEO-0048", argomento: "Europa - fisica", livello: 2,
    testo: "In quale mare sfocia il Danubio?",
    opzioni: ["Mar Baltico", "Mar Nero", "Mar Mediterraneo", "Mare del Nord"],
    esatta: 1,
    spiegazione: "Il Danubio nasce in Germania, attraversa dieci Paesi e sfocia nel Mar Nero con un ampio delta in Romania."
  },
  {
    id: "GEO-0049", argomento: "Europa - fisica", livello: 1,
    testo: "Quali Paesi separano i Pirenei?",
    opzioni: ["Germania e Austria", "Spagna e Portogallo", "Italia e Francia", "Francia e Spagna"],
    esatta: 3,
    spiegazione: "I Pirenei segnano il confine tra Francia e Spagna; tra le due catene si trova il piccolo Stato di Andorra."
  },
  {
    id: "GEO-0050", argomento: "Europa - fisica", livello: 3,
    testo: "Lisbona sorge alla foce di quale fiume?",
    opzioni: ["Guadalquivir", "Tago", "Ebro", "Douro"],
    esatta: 1,
    spiegazione: "Lisbona si affaccia sull'estuario del Tago, il fiume più lungo della penisola iberica. Il Douro sfocia a Porto."
  },

  // ===== Blocco 2 (GEO-0051 – GEO-0100) =====
  {
    id: "GEO-0051", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Piemonte?",
    opzioni: ["Alessandria", "Novara", "Cuneo", "Torino"],
    esatta: 3,
    spiegazione: "Torino è il capoluogo della regione Piemonte. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0052", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Valle d'Aosta?",
    opzioni: ["Courmayeur", "Aosta", "Ivrea", "Saint-Vincent"],
    esatta: 1,
    spiegazione: "Aosta è il capoluogo della regione Valle d'Aosta. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0053", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Lombardia?",
    opzioni: ["Bergamo", "Milano", "Monza", "Brescia"],
    esatta: 1,
    spiegazione: "Milano è il capoluogo della regione Lombardia. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0054", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Veneto?",
    opzioni: ["Vicenza", "Verona", "Venezia", "Padova"],
    esatta: 2,
    spiegazione: "Venezia è il capoluogo della regione Veneto. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0055", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Liguria?",
    opzioni: ["Imperia", "Genova", "Savona", "La Spezia"],
    esatta: 1,
    spiegazione: "Genova è il capoluogo della regione Liguria. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0056", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Emilia-Romagna?",
    opzioni: ["Ravenna", "Modena", "Bologna", "Parma"],
    esatta: 2,
    spiegazione: "Bologna è il capoluogo della regione Emilia-Romagna. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0057", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Toscana?",
    opzioni: ["Pisa", "Firenze", "Livorno", "Siena"],
    esatta: 1,
    spiegazione: "Firenze è il capoluogo della regione Toscana. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0058", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Campania?",
    opzioni: ["Avellino", "Napoli", "Caserta", "Salerno"],
    esatta: 1,
    spiegazione: "Napoli è il capoluogo della regione Campania. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0059", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Sicilia?",
    opzioni: ["Palermo", "Siracusa", "Messina", "Catania"],
    esatta: 0,
    spiegazione: "Palermo è il capoluogo della regione Sicilia. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0060", argomento: "Italia - capoluoghi", livello: 1,
    testo: "Qual è il capoluogo della regione Lazio?",
    opzioni: ["Viterbo", "Latina", "Frosinone", "Roma"],
    esatta: 3,
    spiegazione: "Roma è il capoluogo della regione Lazio. Le altre sono città della stessa regione."
  },
  {
    id: "GEO-0061", argomento: "Italia - città", livello: 1,
    testo: "In quale regione si trova la città di Bergamo?",
    opzioni: ["Veneto", "Lombardia", "Piemonte", "Emilia-Romagna"],
    esatta: 1,
    spiegazione: "Bergamo si trova in Lombardia."
  },
  {
    id: "GEO-0062", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Rimini?",
    opzioni: ["Toscana", "Veneto", "Marche", "Emilia-Romagna"],
    esatta: 3,
    spiegazione: "Rimini si trova in Emilia-Romagna."
  },
  {
    id: "GEO-0063", argomento: "Italia - città", livello: 1,
    testo: "In quale regione si trova la città di Lecce?",
    opzioni: ["Puglia", "Campania", "Basilicata", "Calabria"],
    esatta: 0,
    spiegazione: "Lecce si trova in Puglia."
  },
  {
    id: "GEO-0064", argomento: "Italia - città", livello: 1,
    testo: "In quale regione si trova la città di Siena?",
    opzioni: ["Toscana", "Umbria", "Emilia-Romagna", "Lazio"],
    esatta: 0,
    spiegazione: "Siena si trova in Toscana."
  },
  {
    id: "GEO-0065", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Matera?",
    opzioni: ["Puglia", "Campania", "Basilicata", "Calabria"],
    esatta: 2,
    spiegazione: "Matera si trova in Basilicata."
  },
  {
    id: "GEO-0066", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Pescara?",
    opzioni: ["Puglia", "Abruzzo", "Molise", "Marche"],
    esatta: 1,
    spiegazione: "Pescara si trova in Abruzzo."
  },
  {
    id: "GEO-0067", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Viterbo?",
    opzioni: ["Umbria", "Toscana", "Lazio", "Abruzzo"],
    esatta: 2,
    spiegazione: "Viterbo si trova in Lazio."
  },
  {
    id: "GEO-0068", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Treviso?",
    opzioni: ["Veneto", "Lombardia", "Friuli-Venezia Giulia", "Trentino-Alto Adige"],
    esatta: 0,
    spiegazione: "Treviso si trova in Veneto."
  },
  {
    id: "GEO-0069", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Savona?",
    opzioni: ["Toscana", "Lombardia", "Liguria", "Piemonte"],
    esatta: 2,
    spiegazione: "Savona si trova in Liguria."
  },
  {
    id: "GEO-0070", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Cuneo?",
    opzioni: ["Valle d'Aosta", "Lombardia", "Liguria", "Piemonte"],
    esatta: 3,
    spiegazione: "Cuneo si trova in Piemonte."
  },
  {
    id: "GEO-0071", argomento: "Italia - città", livello: 1,
    testo: "In quale regione si trova la città di Salerno?",
    opzioni: ["Basilicata", "Puglia", "Calabria", "Campania"],
    esatta: 3,
    spiegazione: "Salerno si trova in Campania."
  },
  {
    id: "GEO-0072", argomento: "Italia - città", livello: 1,
    testo: "In quale regione si trova la città di Agrigento?",
    opzioni: ["Sardegna", "Puglia", "Sicilia", "Calabria"],
    esatta: 2,
    spiegazione: "Agrigento si trova in Sicilia."
  },
  {
    id: "GEO-0073", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Cosenza?",
    opzioni: ["Sicilia", "Basilicata", "Campania", "Calabria"],
    esatta: 3,
    spiegazione: "Cosenza si trova in Calabria."
  },
  {
    id: "GEO-0074", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Terni?",
    opzioni: ["Umbria", "Toscana", "Lazio", "Marche"],
    esatta: 0,
    spiegazione: "Terni si trova in Umbria."
  },
  {
    id: "GEO-0075", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Pesaro?",
    opzioni: ["Emilia-Romagna", "Umbria", "Marche", "Abruzzo"],
    esatta: 2,
    spiegazione: "Pesaro si trova in Marche."
  },
  {
    id: "GEO-0076", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Udine?",
    opzioni: ["Veneto", "Trentino-Alto Adige", "Friuli-Venezia Giulia", "Lombardia"],
    esatta: 2,
    spiegazione: "Udine si trova in Friuli-Venezia Giulia."
  },
  {
    id: "GEO-0077", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Bolzano?",
    opzioni: ["Lombardia", "Veneto", "Trentino-Alto Adige", "Friuli-Venezia Giulia"],
    esatta: 2,
    spiegazione: "Bolzano si trova in Trentino-Alto Adige."
  },
  {
    id: "GEO-0078", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Isernia?",
    opzioni: ["Molise", "Abruzzo", "Basilicata", "Campania"],
    esatta: 0,
    spiegazione: "Isernia si trova in Molise."
  },
  {
    id: "GEO-0079", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Mantova?",
    opzioni: ["Piemonte", "Lombardia", "Emilia-Romagna", "Veneto"],
    esatta: 1,
    spiegazione: "Mantova si trova in Lombardia."
  },
  {
    id: "GEO-0080", argomento: "Italia - città", livello: 2,
    testo: "In quale regione si trova la città di Oristano?",
    opzioni: ["Sicilia", "Toscana", "Calabria", "Sardegna"],
    esatta: 3,
    spiegazione: "Oristano si trova in Sardegna."
  },
  {
    id: "GEO-0081", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale dell'Austria?",
    opzioni: ["Innsbruck", "Graz", "Vienna", "Salisburgo"],
    esatta: 2,
    spiegazione: "La capitale dell'Austria è Vienna."
  },
  {
    id: "GEO-0082", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale del Belgio?",
    opzioni: ["Bruxelles", "Liegi", "Bruges", "Anversa"],
    esatta: 0,
    spiegazione: "La capitale del Belgio è Bruxelles."
  },
  {
    id: "GEO-0083", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Bulgaria?",
    opzioni: ["Sofia", "Plovdiv", "Bucarest", "Varna"],
    esatta: 0,
    spiegazione: "La capitale della Bulgaria è Sofia. Bucarest è la capitale della Romania."
  },
  {
    id: "GEO-0084", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale di Cipro?",
    opzioni: ["Larnaca", "Nicosia", "Atene", "Limassol"],
    esatta: 1,
    spiegazione: "La capitale di Cipro è Nicosia. Atene è la capitale della Grecia."
  },
  {
    id: "GEO-0085", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Repubblica Ceca?",
    opzioni: ["Ostrava", "Brno", "Bratislava", "Praga"],
    esatta: 3,
    spiegazione: "La capitale della Repubblica Ceca è Praga."
  },
  {
    id: "GEO-0086", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Danimarca?",
    opzioni: ["Oslo", "Aarhus", "Copenaghen", "Stoccolma"],
    esatta: 2,
    spiegazione: "La capitale della Danimarca è Copenaghen."
  },
  {
    id: "GEO-0087", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale dell'Estonia?",
    opzioni: ["Tallinn", "Riga", "Tartu", "Vilnius"],
    esatta: 0,
    spiegazione: "La capitale dell'Estonia è Tallinn."
  },
  {
    id: "GEO-0088", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Finlandia?",
    opzioni: ["Oslo", "Stoccolma", "Helsinki", "Turku"],
    esatta: 2,
    spiegazione: "La capitale della Finlandia è Helsinki."
  },
  {
    id: "GEO-0089", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale della Germania?",
    opzioni: ["Berlino", "Bonn", "Monaco di Baviera", "Francoforte"],
    esatta: 0,
    spiegazione: "La capitale della Germania è Berlino. Bonn è stata la capitale della Germania Ovest fino alla riunificazione."
  },
  {
    id: "GEO-0090", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale della Grecia?",
    opzioni: ["Salonicco", "Patrasso", "Nicosia", "Atene"],
    esatta: 3,
    spiegazione: "La capitale della Grecia è Atene."
  },
  {
    id: "GEO-0091", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale dell'Irlanda?",
    opzioni: ["Dublino", "Galway", "Belfast", "Cork"],
    esatta: 0,
    spiegazione: "La capitale dell'Irlanda è Dublino. Belfast è il capoluogo dell'Irlanda del Nord, che fa parte del Regno Unito."
  },
  {
    id: "GEO-0092", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Lettonia?",
    opzioni: ["Tallinn", "Vilnius", "Riga", "Daugavpils"],
    esatta: 2,
    spiegazione: "La capitale della Lettonia è Riga."
  },
  {
    id: "GEO-0093", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Lituania?",
    opzioni: ["Vilnius", "Riga", "Kaunas", "Tallinn"],
    esatta: 0,
    spiegazione: "La capitale della Lituania è Vilnius."
  },
  {
    id: "GEO-0094", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale di Malta?",
    opzioni: ["La Valletta", "Sliema", "Gozo", "Mdina"],
    esatta: 0,
    spiegazione: "La capitale di Malta è La Valletta. Gozo è la seconda isola dell'arcipelago maltese."
  },
  {
    id: "GEO-0095", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale del Portogallo?",
    opzioni: ["Coimbra", "Lisbona", "Madrid", "Porto"],
    esatta: 1,
    spiegazione: "La capitale del Portogallo è Lisbona."
  },
  {
    id: "GEO-0096", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Slovacchia?",
    opzioni: ["Praga", "Košice", "Lubiana", "Bratislava"],
    esatta: 3,
    spiegazione: "La capitale della Slovacchia è Bratislava. Praga è la capitale della Repubblica Ceca: fino al 1993 i due Paesi formavano la Cecoslovacchia."
  },
  {
    id: "GEO-0097", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale della Slovenia?",
    opzioni: ["Lubiana", "Maribor", "Bratislava", "Zagabria"],
    esatta: 0,
    spiegazione: "La capitale della Slovenia è Lubiana."
  },
  {
    id: "GEO-0098", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale della Spagna?",
    opzioni: ["Siviglia", "Valencia", "Barcellona", "Madrid"],
    esatta: 3,
    spiegazione: "La capitale della Spagna è Madrid."
  },
  {
    id: "GEO-0099", argomento: "Europa - capitali", livello: 1,
    testo: "Qual è la capitale dell'Ungheria?",
    opzioni: ["Budapest", "Bucarest", "Debrecen", "Vienna"],
    esatta: 0,
    spiegazione: "La capitale dell'Ungheria è Budapest."
  },
  {
    id: "GEO-0100", argomento: "Europa - capitali", livello: 2,
    testo: "Qual è la capitale del Lussemburgo?",
    opzioni: ["Esch-sur-Alzette", "Lussemburgo", "Bruxelles", "Strasburgo"],
    esatta: 1,
    spiegazione: "La capitale del Lussemburgo è Lussemburgo. Lo Stato e la sua capitale hanno lo stesso nome."
  },

  // ===== Blocco 3 (GEO-0101 – GEO-0150) =====
  {
    id: "GEO-0101", argomento: "Italia - acque", livello: 2,
    testo: "Tra quali regioni (oltre alla Svizzera) si trova il Lago Maggiore?",
    opzioni: ["Piemonte e Valle d'Aosta", "Lombardia e Veneto", "Lombardia e Trentino-Alto Adige", "Piemonte e Lombardia"],
    esatta: 3,
    spiegazione: "La sponda occidentale del Lago Maggiore è piemontese, quella orientale lombarda; la parte nord è in Svizzera."
  },
  {
    id: "GEO-0102", argomento: "Italia - acque", livello: 1,
    testo: "In quale regione si trova il Lago Trasimeno?",
    opzioni: ["Toscana", "Lazio", "Umbria", "Marche"],
    esatta: 2,
    spiegazione: "Il Trasimeno, in provincia di Perugia, è il lago più grande dell'Italia peninsulare."
  },
  {
    id: "GEO-0103", argomento: "Italia - acque", livello: 2,
    testo: "In quale regione si trova il Lago di Bolsena?",
    opzioni: ["Campania", "Toscana", "Lazio", "Umbria"],
    esatta: 2,
    spiegazione: "Il Lago di Bolsena, in provincia di Viterbo, è il più grande lago di origine vulcanica d'Europa."
  },
  {
    id: "GEO-0104", argomento: "Italia - acque", livello: 1,
    testo: "Su quale lago si affacciano le città di Como e Lecco?",
    opzioni: ["Lago di Como", "Lago d'Iseo", "Lago di Garda", "Lago Maggiore"],
    esatta: 0,
    spiegazione: "Il Lago di Como (o Lario) ha la forma di una Y rovesciata: Como e Lecco sono sui due rami meridionali."
  },
  {
    id: "GEO-0105", argomento: "Italia - acque", livello: 2,
    testo: "Quale fiume del Veneto è ricordato per la resistenza dell'esercito italiano dopo Caporetto?",
    opzioni: ["Piave", "Isonzo", "Adige", "Brenta"],
    esatta: 0,
    spiegazione: "Dopo la ritirata di Caporetto (1917) l'esercito italiano si attestò sulla linea del Piave, «il fiume sacro alla Patria»."
  },
  {
    id: "GEO-0106", argomento: "Italia - acque", livello: 2,
    testo: "Quale fiume, teatro di numerose battaglie della Prima guerra mondiale, nasce in Slovenia e sfocia nel golfo di Trieste?",
    opzioni: ["Piave", "Tagliamento", "Isonzo", "Adige"],
    esatta: 2,
    spiegazione: "Sull'Isonzo si combatterono dodici battaglie tra il 1915 e il 1917."
  },
  {
    id: "GEO-0107", argomento: "Italia - acque", livello: 2,
    testo: "Quale fiume attraversa la Campania e sfocia nel Tirreno?",
    opzioni: ["Basento", "Volturno", "Ofanto", "Pescara"],
    esatta: 1,
    spiegazione: "Il Volturno è il principale fiume del Mezzogiorno per lunghezza. L'Ofanto sfocia nell'Adriatico, il Basento nello Ionio."
  },
  {
    id: "GEO-0108", argomento: "Italia - acque", livello: 3,
    testo: "Da quale monte nasce il Tevere?",
    opzioni: ["Monte Fumaiolo", "Monte Terminillo", "Monviso", "Monte Amiata"],
    esatta: 0,
    spiegazione: "Il Tevere nasce dal Monte Fumaiolo, nell'Appennino tosco-romagnolo (Emilia-Romagna). Dal Monviso nasce invece il Po."
  },
  {
    id: "GEO-0109", argomento: "Italia - rilievi", livello: 2,
    testo: "In quale regione si trova il Gran Sasso, con la vetta più alta degli Appennini?",
    opzioni: ["Abruzzo", "Lazio", "Molise", "Marche"],
    esatta: 0,
    spiegazione: "Il Corno Grande del Gran Sasso, circa 2.912 m, è la vetta più alta dell'Appennino."
  },
  {
    id: "GEO-0110", argomento: "Italia - rilievi", livello: 2,
    testo: "In quale regione si trova il Cervino?",
    opzioni: ["Trentino-Alto Adige", "Valle d'Aosta", "Piemonte", "Lombardia"],
    esatta: 1,
    spiegazione: "Il Cervino (4.478 m) è al confine tra la Valle d'Aosta e la Svizzera."
  },
  {
    id: "GEO-0111", argomento: "Italia - isole", livello: 2,
    testo: "A quale arcipelago appartiene l'isola di Stromboli?",
    opzioni: ["Isole Pelagie", "Isole Egadi", "Isole Eolie", "Arcipelago della Maddalena"],
    esatta: 2,
    spiegazione: "Stromboli è un vulcano attivo delle isole Eolie, a nord della Sicilia."
  },
  {
    id: "GEO-0112", argomento: "Italia - isole", livello: 1,
    testo: "In quale golfo si trova l'isola di Capri?",
    opzioni: ["Golfo di Taranto", "Golfo di Salerno", "Golfo di Napoli", "Golfo di Genova"],
    esatta: 2,
    spiegazione: "Capri chiude a sud il golfo di Napoli, davanti alla penisola sorrentina."
  },
  {
    id: "GEO-0113", argomento: "Italia - isole", livello: 2,
    testo: "A quale arcipelago appartiene Lampedusa?",
    opzioni: ["Isole Eolie", "Isole Egadi", "Isole Pelagie", "Isole Tremiti"],
    esatta: 2,
    spiegazione: "Lampedusa, Linosa e Lampione formano le Pelagie, in provincia di Agrigento: sono il territorio più a sud d'Italia."
  },
  {
    id: "GEO-0114", argomento: "Italia - mari", livello: 1,
    testo: "Quale mare bagna Genova?",
    opzioni: ["Mar Adriatico", "Mar Tirreno", "Mar Ionio", "Mar Ligure"],
    esatta: 3,
    spiegazione: "Genova si affaccia sul golfo omonimo, nel Mar Ligure."
  },
  {
    id: "GEO-0115", argomento: "Italia - mari", livello: 2,
    testo: "Quale di queste regioni è bagnata dal Mar Ionio?",
    opzioni: ["Liguria", "Basilicata", "Lazio", "Marche"],
    esatta: 1,
    spiegazione: "Lo Ionio bagna Calabria, Basilicata, Puglia (Salento) e Sicilia orientale. La Basilicata vi si affaccia con il golfo di Taranto."
  },
  {
    id: "GEO-0116", argomento: "Italia - rilievi", livello: 2,
    testo: "In quale regione si trova il promontorio del Gargano?",
    opzioni: ["Puglia", "Molise", "Calabria", "Campania"],
    esatta: 0,
    spiegazione: "Il Gargano, lo «sperone» d'Italia, è in provincia di Foggia."
  },
  {
    id: "GEO-0117", argomento: "Italia - acque", livello: 2,
    testo: "Tra quali regioni si trova il delta del Po?",
    opzioni: ["Piemonte e Lombardia", "Lombardia ed Emilia-Romagna", "Veneto e Friuli-Venezia Giulia", "Veneto ed Emilia-Romagna"],
    esatta: 3,
    spiegazione: "Il Po sfocia nell'Adriatico con un ampio delta tra le province di Rovigo (Veneto) e Ferrara (Emilia-Romagna)."
  },
  {
    id: "GEO-0118", argomento: "Italia - confini", livello: 2,
    testo: "Quale tratto di mare separa la Sicilia dalla Tunisia?",
    opzioni: ["Il Canale di Sicilia", "Il Mar Ligure", "Lo Stretto di Bonifacio", "Lo Stretto di Messina"],
    esatta: 0,
    spiegazione: "Il Canale di Sicilia unisce il Mediterraneo occidentale e quello orientale."
  },
  {
    id: "GEO-0119", argomento: "Italia - confini", livello: 2,
    testo: "Con quale Stato confina l'Italia al Passo del Brennero?",
    opzioni: ["Svizzera", "Germania", "Austria", "Slovenia"],
    esatta: 2,
    spiegazione: "Il Brennero, in Alto Adige, è uno dei principali valichi tra Italia e Austria."
  },
  {
    id: "GEO-0120", argomento: "Italia - confini", livello: 2,
    testo: "Quali Paesi collega il traforo del Monte Bianco?",
    opzioni: ["Francia e Svizzera", "Italia e Austria", "Italia e Francia", "Italia e Svizzera"],
    esatta: 2,
    spiegazione: "Il traforo collega Courmayeur (Valle d'Aosta) e Chamonix (Francia)."
  },
  {
    id: "GEO-0121", argomento: "Italia - confini", livello: 2,
    testo: "Con quali regioni confina la Repubblica di San Marino?",
    opzioni: ["Emilia-Romagna e Toscana", "Marche e Umbria", "Emilia-Romagna e Marche", "Toscana e Umbria"],
    esatta: 2,
    spiegazione: "San Marino è completamente circondato dal territorio italiano, tra le province di Rimini e di Pesaro e Urbino."
  },
  {
    id: "GEO-0122", argomento: "Italia - popolazione", livello: 1,
    testo: "Qual è la seconda città più popolosa d'Italia, dopo Roma?",
    opzioni: ["Palermo", "Napoli", "Torino", "Milano"],
    esatta: 3,
    spiegazione: "Milano ha circa 1,4 milioni di abitanti; Napoli è la terza."
  },
  {
    id: "GEO-0123", argomento: "Italia - regioni", livello: 2,
    testo: "Quale regione italiana ha il maggior numero di Comuni?",
    opzioni: ["Lombardia", "Piemonte", "Veneto", "Sicilia"],
    esatta: 0,
    spiegazione: "La Lombardia ha circa 1.500 Comuni; segue il Piemonte con circa 1.180."
  },
  {
    id: "GEO-0124", argomento: "Italia - popolazione", livello: 2,
    testo: "Qual è, all'incirca, la superficie dell'Italia?",
    opzioni: ["Circa 1 milione di km²", "Circa 550.000 km²", "Circa 302.000 km²", "Circa 150.000 km²"],
    esatta: 2,
    spiegazione: "L'Italia misura circa 302.000 km², poco più della metà della Francia."
  },
  {
    id: "GEO-0125", argomento: "Italia - risorse", livello: 2,
    testo: "Quale provincia piemontese è famosa per la coltivazione del riso?",
    opzioni: ["Biella", "Asti", "Vercelli", "Cuneo"],
    esatta: 2,
    spiegazione: "Vercelli, con Novara e la Lomellina pavese, è al centro della principale zona risicola d'Europa."
  },
  {
    id: "GEO-0126", argomento: "Italia - risorse", livello: 1,
    testo: "In quale regione si trova Carrara, famosa per il suo marmo?",
    opzioni: ["Emilia-Romagna", "Liguria", "Toscana", "Lazio"],
    esatta: 2,
    spiegazione: "Carrara è in provincia di Massa-Carrara; il suo marmo bianco è celebre fin dall'epoca romana."
  },
  {
    id: "GEO-0127", argomento: "Italia - risorse", livello: 2,
    testo: "Dove si concentra soprattutto la produzione di energia idroelettrica in Italia?",
    opzioni: ["Nella Pianura Padana", "Nell'arco alpino", "In Puglia", "In Sicilia"],
    esatta: 1,
    spiegazione: "Le Alpi offrono fiumi, dislivelli e laghi artificiali adatti alle centrali idroelettriche."
  },
  {
    id: "GEO-0128", argomento: "Italia - risorse", livello: 2,
    testo: "Da quali città era formato il «triangolo industriale» italiano?",
    opzioni: ["Roma, Napoli e Bari", "Milano, Venezia e Bologna", "Milano, Torino e Genova", "Torino, Firenze e Genova"],
    esatta: 2,
    spiegazione: "Fu il cuore dello sviluppo industriale italiano, soprattutto negli anni del miracolo economico."
  },
  {
    id: "GEO-0129", argomento: "Europa - fisica", livello: 2,
    testo: "Qual è il fiume più lungo d'Europa?",
    opzioni: ["Reno", "Danubio", "Volga", "Po"],
    esatta: 2,
    spiegazione: "Il Volga, in Russia, è lungo circa 3.500 km e sfocia nel Mar Caspio. Il Danubio è il secondo."
  },
  {
    id: "GEO-0130", argomento: "Europa - fisica", livello: 1,
    testo: "Quali Stati occupano la penisola iberica?",
    opzioni: ["Spagna e Portogallo (oltre ad Andorra)", "Portogallo e Marocco", "Spagna e Italia", "Spagna e Francia"],
    esatta: 0,
    spiegazione: "Nella penisola iberica si trovano Spagna, Portogallo, Andorra e il territorio britannico di Gibilterra."
  },
  {
    id: "GEO-0131", argomento: "Europa - fisica", livello: 2,
    testo: "Quali Stati occupano la penisola scandinava?",
    opzioni: ["Norvegia e Svezia", "Norvegia e Islanda", "Svezia e Danimarca", "Danimarca e Finlandia"],
    esatta: 0,
    spiegazione: "La penisola scandinava è divisa tra Norvegia e Svezia, con una piccola parte della Finlandia a nord."
  },
  {
    id: "GEO-0132", argomento: "Europa - Stati", livello: 3,
    testo: "Quali sono le lingue ufficiali dell'Irlanda?",
    opzioni: ["Irlandese e francese", "Solo inglese", "Inglese e scozzese", "Irlandese e inglese"],
    esatta: 3,
    spiegazione: "La Costituzione irlandese indica l'irlandese (gaelico) come prima lingua ufficiale e l'inglese come seconda."
  },
  {
    id: "GEO-0133", argomento: "Europa - Stati", livello: 2,
    testo: "Qual è la moneta della Polonia?",
    opzioni: ["Lo złoty", "L'euro", "La corona", "Il fiorino"],
    esatta: 0,
    spiegazione: "La Polonia fa parte dell'UE ma non ha adottato l'euro: la sua moneta è lo złoty."
  },
  {
    id: "GEO-0134", argomento: "Europa - Stati", livello: 2,
    testo: "Qual è la moneta della Svezia?",
    opzioni: ["L'euro", "Lo złoty", "La corona svedese", "Il fiorino"],
    esatta: 2,
    spiegazione: "La Svezia è nell'UE dal 1995 ma ha mantenuto la propria moneta."
  },
  {
    id: "GEO-0135", argomento: "Europa - Stati", livello: 2,
    testo: "Qual è la moneta dell'Ungheria?",
    opzioni: ["L'euro", "La corona", "Il fiorino (forint)", "Il leu"],
    esatta: 2,
    spiegazione: "L'Ungheria usa il fiorino ungherese (forint). Il leu è la moneta della Romania."
  },
  {
    id: "GEO-0136", argomento: "Europa - Stati", livello: 2,
    testo: "Quale di questi Paesi dell'UE non ha sbocco sul mare?",
    opzioni: ["Belgio", "Slovenia", "Austria", "Croazia"],
    esatta: 2,
    spiegazione: "Nell'UE non hanno coste Austria, Repubblica Ceca, Slovacchia, Ungheria e Lussemburgo. La Slovenia ha un breve tratto di costa sull'Adriatico."
  },
  {
    id: "GEO-0137", argomento: "Europa - Stati", livello: 2,
    testo: "Quale di questi NON è uno dei tre Paesi baltici?",
    opzioni: ["Lettonia", "Finlandia", "Estonia", "Lituania"],
    esatta: 1,
    spiegazione: "I Paesi baltici sono Estonia, Lettonia e Lituania. La Finlandia si affaccia sul Mar Baltico ma non fa parte di questo gruppo."
  },
  {
    id: "GEO-0138", argomento: "Europa - Stati", livello: 2,
    testo: "Quale di questi Paesi NON confina con il Lussemburgo?",
    opzioni: ["Belgio", "Germania", "Paesi Bassi", "Francia"],
    esatta: 2,
    spiegazione: "Il Lussemburgo confina con Belgio, Francia e Germania."
  },
  {
    id: "GEO-0139", argomento: "Europa - fisica", livello: 2,
    testo: "In quale mare sfocia il Reno?",
    opzioni: ["Mar Baltico", "Mar Nero", "Mar Mediterraneo", "Mare del Nord"],
    esatta: 3,
    spiegazione: "Il Reno nasce in Svizzera e sfocia nel Mare del Nord attraverso i Paesi Bassi."
  },
  {
    id: "GEO-0140", argomento: "Europa - fisica", livello: 1,
    testo: "Quale fiume attraversa Parigi?",
    opzioni: ["Loira", "Senna", "Rodano", "Garonna"],
    esatta: 1,
    spiegazione: "La Senna attraversa Parigi e sfocia nel canale della Manica."
  },
  {
    id: "GEO-0141", argomento: "Europa - isole", livello: 1,
    testo: "A quale Stato appartengono le isole Baleari (Maiorca, Minorca, Ibiza)?",
    opzioni: ["Francia", "Spagna", "Italia", "Portogallo"],
    esatta: 1,
    spiegazione: "Le Baleari sono una comunità autonoma della Spagna, nel Mediterraneo occidentale."
  },
  {
    id: "GEO-0142", argomento: "Europa - isole", livello: 1,
    testo: "A quale Stato appartiene l'isola di Creta?",
    opzioni: ["Grecia", "Turchia", "Malta", "Cipro"],
    esatta: 0,
    spiegazione: "Creta è la più grande isola greca."
  },
  {
    id: "GEO-0143", argomento: "Europa - isole", livello: 1,
    testo: "A quale Stato appartiene la Corsica?",
    opzioni: ["Spagna", "Francia", "Italia", "Malta"],
    esatta: 1,
    spiegazione: "La Corsica è francese dal 1768, quando Genova la cedette alla Francia."
  },
  {
    id: "GEO-0144", argomento: "Europa - isole", livello: 2,
    testo: "A quale Stato appartengono gli arcipelaghi di Madeira e delle Azzorre?",
    opzioni: ["Regno Unito", "Francia", "Portogallo", "Spagna"],
    esatta: 2,
    spiegazione: "Madeira e Azzorre sono regioni autonome portoghesi nell'oceano Atlantico. Le Canarie sono invece spagnole."
  },
  {
    id: "GEO-0145", argomento: "Europa - Stati", livello: 2,
    testo: "Quali sono le lingue ufficiali di Malta?",
    opzioni: ["Italiano e inglese", "Solo maltese", "Maltese e inglese", "Maltese e arabo"],
    esatta: 2,
    spiegazione: "Il maltese è una lingua di origine semitica scritta in caratteri latini; l'inglese è la seconda lingua ufficiale."
  },
  {
    id: "GEO-0146", argomento: "Europa - fisica", livello: 3,
    testo: "In quale Paese si trova il lago più grande dell'Unione Europea, il Vänern?",
    opzioni: ["Italia", "Svezia", "Ungheria", "Finlandia"],
    esatta: 1,
    spiegazione: "Il Vänern misura circa 5.600 km². Il Balaton (Ungheria) e il Garda sono molto più piccoli."
  },
  {
    id: "GEO-0147", argomento: "Europa - capitali", livello: 2,
    testo: "Quale di queste capitali dell'UE NON è attraversata dal Danubio?",
    opzioni: ["Bratislava", "Vienna", "Praga", "Budapest"],
    esatta: 2,
    spiegazione: "Praga è attraversata dalla Moldava (Vltava). Il Danubio passa per Vienna, Bratislava e Budapest."
  },
  {
    id: "GEO-0148", argomento: "Europa - fisica", livello: 2,
    testo: "Quale di questi Paesi è bagnato dal Mar Baltico?",
    opzioni: ["Austria", "Ungheria", "Polonia", "Repubblica Ceca"],
    esatta: 2,
    spiegazione: "Il Baltico bagna tra gli altri Polonia, Germania, Danimarca, Svezia, Finlandia e i Paesi baltici."
  },
  {
    id: "GEO-0149", argomento: "Europa - fisica", livello: 1,
    testo: "Quali terre separa lo Stretto di Gibilterra?",
    opzioni: ["Francia e Spagna", "Spagna e Marocco", "Italia e Tunisia", "Spagna e Portogallo"],
    esatta: 1,
    spiegazione: "Lo Stretto di Gibilterra collega il Mediterraneo all'oceano Atlantico e separa l'Europa dall'Africa."
  },
  {
    id: "GEO-0150", argomento: "Europa - fisica", livello: 1,
    testo: "Quali Paesi separa il canale della Manica?",
    opzioni: ["Francia e Regno Unito", "Regno Unito e Irlanda", "Paesi Bassi e Regno Unito", "Francia e Belgio"],
    esatta: 0,
    spiegazione: "Sotto la Manica passa dal 1994 il tunnel ferroviario tra Calais e Folkestone."
  }

]);
