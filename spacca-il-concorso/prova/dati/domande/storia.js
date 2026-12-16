/* DOMANDE — Storia
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'STO-0001',            // unico e per sempre: prefisso STO + numero progressivo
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
SPC.domande('storia', [

  // ===== Blocco 1 (STO-0001 – STO-0050) =====
  {
    id: "STO-0001", argomento: "prima guerra mondiale", livello: 1,
    testo: "In che anno iniziò la Prima guerra mondiale?",
    opzioni: ["1914", "1912", "1918", "1915"],
    esatta: 0,
    spiegazione: "La guerra scoppiò nell'estate del 1914, un mese dopo l'attentato di Sarajevo."
  },
  {
    id: "STO-0002", argomento: "prima guerra mondiale", livello: 1,
    testo: "In che anno l'Italia entrò nella Prima guerra mondiale?",
    opzioni: ["1917", "1914", "1916", "1915"],
    esatta: 3,
    spiegazione: "L'Italia, inizialmente neutrale, entrò in guerra il 24 maggio 1915 contro l'Austria-Ungheria."
  },
  {
    id: "STO-0003", argomento: "prima guerra mondiale", livello: 1,
    testo: "Quale evento fece scoppiare la Prima guerra mondiale?",
    opzioni: ["L'invasione della Polonia", "L'assassinio dell'arciduca Francesco Ferdinando a Sarajevo", "L'affondamento del Lusitania", "La Rivoluzione russa"],
    esatta: 1,
    spiegazione: "Il 28 giugno 1914 l'erede al trono austro-ungarico fu ucciso a Sarajevo. L'invasione della Polonia (1939) avviò invece la Seconda guerra mondiale."
  },
  {
    id: "STO-0004", argomento: "prima guerra mondiale", livello: 1,
    testo: "Quale fu la grave sconfitta subita dall'esercito italiano nell'ottobre 1917?",
    opzioni: ["Piave", "Vittorio Veneto", "Bainsizza", "Caporetto"],
    esatta: 3,
    spiegazione: "A Caporetto le truppe austro-tedesche sfondarono il fronte e l'esercito italiano dovette ritirarsi fino al Piave. Vittorio Veneto (1918) fu invece la vittoria finale."
  },
  {
    id: "STO-0005", argomento: "prima guerra mondiale", livello: 2,
    testo: "In quale data l'Italia ricorda la fine della Prima guerra mondiale?",
    opzioni: ["2 giugno 1946", "11 novembre 1918", "24 maggio 1915", "4 novembre 1918"],
    esatta: 3,
    spiegazione: "Il 4 novembre 1918 entrò in vigore l'armistizio di Villa Giusti con l'Austria-Ungheria. L'11 novembre è la data dell'armistizio con la Germania."
  },
  {
    id: "STO-0006", argomento: "prima guerra mondiale", livello: 1,
    testo: "In che anno fu firmato il Trattato di Versailles con la Germania?",
    opzioni: ["1920", "1918", "1919", "1945"],
    esatta: 2,
    spiegazione: "Il trattato fu firmato il 28 giugno 1919 e impose alla Germania dure condizioni di pace."
  },
  {
    id: "STO-0007", argomento: "organizzazioni internazionali", livello: 1,
    testo: "Quale organizzazione internazionale nacque dopo la Prima guerra mondiale e precedette l'ONU?",
    opzioni: ["La NATO", "La Società delle Nazioni", "Il Patto di Varsavia", "La CEE"],
    esatta: 1,
    spiegazione: "La Società delle Nazioni nacque con i trattati di pace del 1919 per mantenere la pace, ma non riuscì a evitare la Seconda guerra mondiale."
  },
  {
    id: "STO-0008", argomento: "rivoluzione russa", livello: 1,
    testo: "Chi guidò la rivoluzione bolscevica dell'ottobre 1917 in Russia?",
    opzioni: ["Nicola II", "Stalin", "Gorbaciov", "Lenin"],
    esatta: 3,
    spiegazione: "Lenin guidò i bolscevichi alla presa del potere. Nicola II era lo zar già deposto, Stalin prese il potere dopo la morte di Lenin (1924)."
  },
  {
    id: "STO-0009", argomento: "fascismo", livello: 1,
    testo: "In che anno avvenne la Marcia su Roma?",
    opzioni: ["1922", "1925", "1919", "1924"],
    esatta: 0,
    spiegazione: "Il 28 ottobre 1922 i fascisti marciarono su Roma e il re affidò a Mussolini l'incarico di formare il governo."
  },
  {
    id: "STO-0010", argomento: "nazismo", livello: 1,
    testo: "In che anno Hitler fu nominato cancelliere della Germania?",
    opzioni: ["1929", "1933", "1923", "1939"],
    esatta: 1,
    spiegazione: "Hitler divenne cancelliere il 30 gennaio 1933 e in pochi mesi trasformò la Germania in una dittatura."
  },
  {
    id: "STO-0011", argomento: "crisi del 1929", livello: 1,
    testo: "Da quale evento partì la grande crisi economica del 1929?",
    opzioni: ["La Rivoluzione russa", "Il Trattato di Versailles", "La guerra civile spagnola", "Il crollo della Borsa di New York"],
    esatta: 3,
    spiegazione: "Nell'ottobre 1929 crollò la Borsa di Wall Street, a New York: la crisi si estese poi a tutto il mondo."
  },
  {
    id: "STO-0012", argomento: "fascismo", livello: 2,
    testo: "Tra chi furono firmati i Patti Lateranensi del 1929?",
    opzioni: ["L'Italia e la Germania", "L'Italia e l'Austria", "Lo Stato italiano e la Santa Sede", "L'Italia e la Francia"],
    esatta: 2,
    spiegazione: "Con i Patti Lateranensi lo Stato italiano e la Chiesa cattolica chiusero la «questione romana» aperta nel 1870. Nacque lo Stato della Città del Vaticano."
  },
  {
    id: "STO-0013", argomento: "fascismo", livello: 2,
    testo: "In che anno furono emanate in Italia le leggi razziali?",
    opzioni: ["1935", "1940", "1938", "1943"],
    esatta: 2,
    spiegazione: "Le leggi razziali del 1938 esclusero gli ebrei italiani dalla scuola, dagli impieghi pubblici e da molte professioni."
  },
  {
    id: "STO-0014", argomento: "totalitarismi", livello: 2,
    testo: "Quale di questi NON fu un regime totalitario?",
    opzioni: ["Il fascismo", "Il nazismo", "Lo stalinismo", "La Repubblica di Weimar"],
    esatta: 3,
    spiegazione: "La Repubblica di Weimar fu la repubblica democratica tedesca nata nel 1919 e travolta dall'ascesa del nazismo nel 1933."
  },
  {
    id: "STO-0015", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Il Patto d'Acciaio del 1939 fu un'alleanza tra:",
    opzioni: ["Italia e Giappone", "Germania e Unione Sovietica", "Italia e Francia", "Italia e Germania"],
    esatta: 3,
    spiegazione: "Il Patto d'Acciaio fu firmato nel maggio 1939 da Italia e Germania. Il Giappone si unì con il Patto tripartito del 1940."
  },
  {
    id: "STO-0016", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Il patto Molotov-Ribbentrop (agosto 1939) fu un patto di non aggressione tra:",
    opzioni: ["Germania e Italia", "Germania e Unione Sovietica", "Unione Sovietica e Stati Uniti", "Regno Unito e Francia"],
    esatta: 1,
    spiegazione: "Molotov e Ribbentrop erano i ministri degli Esteri di URSS e Germania. Il patto, con un accordo segreto per spartirsi la Polonia, precedette di pochi giorni l'inizio della guerra."
  },
  {
    id: "STO-0017", argomento: "seconda guerra mondiale", livello: 1,
    testo: "Quale evento diede inizio alla Seconda guerra mondiale?",
    opzioni: ["L'annessione dell'Austria", "L'attacco a Pearl Harbor", "L'invasione tedesca della Polonia", "L'invasione dell'Etiopia"],
    esatta: 2,
    spiegazione: "Il 1° settembre 1939 la Germania invase la Polonia; due giorni dopo Francia e Regno Unito le dichiararono guerra."
  },
  {
    id: "STO-0018", argomento: "seconda guerra mondiale", livello: 2,
    testo: "In quale data l'Italia entrò nella Seconda guerra mondiale?",
    opzioni: ["7 dicembre 1941", "10 giugno 1940", "8 settembre 1943", "1° settembre 1939"],
    esatta: 1,
    spiegazione: "Il 10 giugno 1940 Mussolini dichiarò guerra a Francia e Regno Unito."
  },
  {
    id: "STO-0019", argomento: "seconda guerra mondiale", livello: 1,
    testo: "Quale Paese attaccò la base americana di Pearl Harbor nel dicembre 1941?",
    opzioni: ["La Germania", "Il Giappone", "L'Unione Sovietica", "L'Italia"],
    esatta: 1,
    spiegazione: "L'attacco giapponese del 7 dicembre 1941 portò gli Stati Uniti a entrare in guerra."
  },
  {
    id: "STO-0020", argomento: "seconda guerra mondiale", livello: 2,
    testo: "In che anno gli Alleati sbarcarono in Sicilia?",
    opzioni: ["1944", "1945", "1943", "1942"],
    esatta: 2,
    spiegazione: "Lo sbarco in Sicilia avvenne nel luglio 1943 e contribuì alla caduta del fascismo pochi giorni dopo."
  },
  {
    id: "STO-0021", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Che cosa accadde in Italia il 25 luglio 1943?",
    opzioni: ["Il Nord Italia fu liberato", "Nacque la Repubblica", "Cadde il governo di Mussolini", "Fu firmato l'armistizio con gli Alleati"],
    esatta: 2,
    spiegazione: "Dopo il voto del Gran Consiglio del fascismo, il re fece arrestare Mussolini e affidò il governo al maresciallo Badoglio."
  },
  {
    id: "STO-0022", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Che cosa fu annunciato l'8 settembre 1943?",
    opzioni: ["L'armistizio dell'Italia con gli Alleati", "Il referendum istituzionale", "La fine della guerra in Europa", "Lo sbarco in Normandia"],
    esatta: 0,
    spiegazione: "Badoglio annunciò l'armistizio firmato a Cassibile. I tedeschi occuparono il Centro-Nord e l'esercito italiano rimase senza ordini."
  },
  {
    id: "STO-0023", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Che cos'era la Repubblica Sociale Italiana, detta anche Repubblica di Salò?",
    opzioni: ["Il governo del re nel Sud Italia", "Lo Stato fascista creato da Mussolini nel Nord Italia occupato dai tedeschi", "Il primo governo dell'Italia repubblicana", "Una repubblica partigiana dell'Ossola"],
    esatta: 1,
    spiegazione: "Liberato dai tedeschi, Mussolini fondò nel settembre 1943 la RSI, che governava il Centro-Nord sotto il controllo della Germania."
  },
  {
    id: "STO-0024", argomento: "seconda guerra mondiale", livello: 2,
    testo: "In quale data avvenne lo sbarco degli Alleati in Normandia?",
    opzioni: ["8 settembre 1943", "10 luglio 1943", "25 aprile 1945", "6 giugno 1944"],
    esatta: 3,
    spiegazione: "Il «D-Day», 6 giugno 1944, aprì il fronte occidentale contro la Germania. Il 10 luglio 1943 è la data dello sbarco in Sicilia."
  },
  {
    id: "STO-0025", argomento: "resistenza", livello: 1,
    testo: "Che cosa si festeggia in Italia il 25 aprile?",
    opzioni: ["Il lavoro", "La Liberazione dal nazifascismo", "L'Unità nazionale e le Forze Armate", "La nascita della Repubblica"],
    esatta: 1,
    spiegazione: "Il 25 aprile 1945 il Comitato di Liberazione Nazionale dell'Alta Italia proclamò l'insurrezione generale nelle città del Nord."
  },
  {
    id: "STO-0026", argomento: "seconda guerra mondiale", livello: 1,
    testo: "Su quali città giapponesi furono sganciate le bombe atomiche nell'agosto 1945?",
    opzioni: ["Okinawa e Iwo Jima", "Tokyo e Osaka", "Kyoto e Kobe", "Hiroshima e Nagasaki"],
    esatta: 3,
    spiegazione: "Gli Stati Uniti sganciarono le bombe su Hiroshima (6 agosto) e Nagasaki (9 agosto); il Giappone si arrese poco dopo."
  },
  {
    id: "STO-0027", argomento: "nascita della repubblica", livello: 1,
    testo: "In quale data si tenne il referendum tra monarchia e repubblica?",
    opzioni: ["25 aprile 1945", "18 aprile 1948", "2 giugno 1946", "1° gennaio 1948"],
    esatta: 2,
    spiegazione: "Il 2 giugno 1946 gli italiani scelsero la repubblica e, lo stesso giorno, elessero l'Assemblea Costituente. Per questo il 2 giugno è la Festa della Repubblica."
  },
  {
    id: "STO-0028", argomento: "nascita della repubblica", livello: 2,
    testo: "In che anno le donne italiane votarono per la prima volta?",
    opzioni: ["1925", "1948", "1946", "1919"],
    esatta: 2,
    spiegazione: "Le donne votarono per la prima volta nel 1946: prima alle elezioni comunali di primavera, poi il 2 giugno al referendum e per la Costituente."
  },
  {
    id: "STO-0029", argomento: "assemblea costituente", livello: 3,
    testo: "Chi era il presidente dell'Assemblea Costituente che firmò la Costituzione?",
    opzioni: ["Umberto Terracini", "Enrico De Nicola", "Palmiro Togliatti", "Alcide De Gasperi"],
    esatta: 0,
    spiegazione: "La Costituzione porta le firme di Enrico De Nicola (Capo provvisorio dello Stato), Umberto Terracini (presidente dell'Assemblea Costituente) e Alcide De Gasperi (presidente del Consiglio)."
  },
  {
    id: "STO-0030", argomento: "nascita della repubblica", livello: 2,
    testo: "Chi fu il Capo provvisorio dello Stato dal 1946 al 1948?",
    opzioni: ["Alcide De Gasperi", "Enrico De Nicola", "Luigi Einaudi", "Giuseppe Saragat"],
    esatta: 1,
    spiegazione: "Enrico De Nicola fu eletto Capo provvisorio dello Stato dall'Assemblea Costituente nel 1946; dal 1° gennaio 1948 assunse il titolo di Presidente della Repubblica."
  },
  {
    id: "STO-0031", argomento: "nascita della repubblica", livello: 2,
    testo: "Chi fu il primo Presidente della Repubblica eletto dal Parlamento secondo la nuova Costituzione, nel 1948?",
    opzioni: ["Luigi Einaudi", "Enrico De Nicola", "Sandro Pertini", "Giovanni Gronchi"],
    esatta: 0,
    spiegazione: "Luigi Einaudi fu eletto l'11 maggio 1948 dal primo Parlamento repubblicano."
  },
  {
    id: "STO-0032", argomento: "organizzazioni internazionali", livello: 1,
    testo: "In che anno fu fondata l'ONU?",
    opzioni: ["1945", "1955", "1919", "1948"],
    esatta: 0,
    spiegazione: "L'Organizzazione delle Nazioni Unite nacque nel 1945 con la Carta firmata a San Francisco."
  },
  {
    id: "STO-0033", argomento: "organizzazioni internazionali", livello: 1,
    testo: "Dove ha sede il quartier generale dell'ONU?",
    opzioni: ["Ginevra", "Bruxelles", "New York", "Parigi"],
    esatta: 2,
    spiegazione: "La sede principale dell'ONU è a New York; a Ginevra c'è un'altra importante sede, ma non il quartier generale."
  },
  {
    id: "STO-0034", argomento: "guerra fredda", livello: 2,
    testo: "In che anno nacque la NATO?",
    opzioni: ["1945", "1949", "1957", "1955"],
    esatta: 1,
    spiegazione: "Il Patto Atlantico fu firmato a Washington il 4 aprile 1949; l'Italia fu tra i Paesi fondatori."
  },
  {
    id: "STO-0035", argomento: "guerra fredda", livello: 2,
    testo: "In che anno fu firmato il Patto di Varsavia?",
    opzioni: ["1945", "1955", "1961", "1949"],
    esatta: 1,
    spiegazione: "Il Patto di Varsavia fu l'alleanza militare dell'URSS con i Paesi comunisti dell'Europa orientale, nata nel 1955 in risposta alla NATO."
  },
  {
    id: "STO-0036", argomento: "guerra fredda", livello: 1,
    testo: "Che cosa si intende per «guerra fredda»?",
    opzioni: ["La guerra tra Stati Uniti e Giappone nel Pacifico", "Il conflitto tra Italia e Austria per Trieste", "La contrapposizione tra il blocco guidato dagli USA e quello guidato dall'URSS, senza uno scontro armato diretto tra i due", "Una guerra combattuta nei Paesi del Nord Europa durante l'inverno"],
    esatta: 2,
    spiegazione: "Dopo il 1945 USA e URSS si contrapposero politicamente, economicamente e militarmente, senza mai combattersi direttamente."
  },
  {
    id: "STO-0037", argomento: "guerra fredda", livello: 1,
    testo: "Che cosa fu il Piano Marshall?",
    opzioni: ["Un piano per la decolonizzazione dell'Africa", "Un programma di aiuti economici degli Stati Uniti per la ricostruzione dell'Europa", "Un piano sovietico per l'Europa dell'Est", "Il trattato di pace con la Germania"],
    esatta: 1,
    spiegazione: "Il Piano Marshall (1948-1951) portò miliardi di dollari di aiuti americani ai Paesi dell'Europa occidentale, Italia compresa."
  },
  {
    id: "STO-0038", argomento: "guerra fredda", livello: 1,
    testo: "In che anno cadde il Muro di Berlino?",
    opzioni: ["1961", "1989", "1985", "1991"],
    esatta: 1,
    spiegazione: "Il Muro, costruito nel 1961, cadde il 9 novembre 1989. La Germania si riunificò nel 1990."
  },
  {
    id: "STO-0039", argomento: "guerra fredda", livello: 2,
    testo: "In che anno si dissolse l'Unione Sovietica?",
    opzioni: ["1989", "1991", "1993", "1985"],
    esatta: 1,
    spiegazione: "L'URSS cessò di esistere nel dicembre 1991, dopo le dimissioni di Gorbaciov."
  },
  {
    id: "STO-0040", argomento: "unione europea", livello: 2,
    testo: "Di cosa si occupava la CECA, primo nucleo dell'integrazione europea (1951)?",
    opzioni: ["Della moneta unica", "Di carbone e acciaio", "Della difesa comune", "Di agricoltura"],
    esatta: 1,
    spiegazione: "La Comunità Europea del Carbone e dell'Acciaio mise in comune queste risorse fondamentali tra sei Paesi, tra cui l'Italia."
  },
  {
    id: "STO-0041", argomento: "unione europea", livello: 2,
    testo: "Quale di questi Paesi NON fu tra i fondatori della Comunità Economica Europea nel 1957?",
    opzioni: ["Regno Unito", "Belgio", "Italia", "Lussemburgo"],
    esatta: 0,
    spiegazione: "I sei fondatori furono Italia, Francia, Germania Ovest, Belgio, Paesi Bassi e Lussemburgo. Il Regno Unito entrò nel 1973 e uscì dall'UE nel 2020."
  },
  {
    id: "STO-0042", argomento: "unione europea", livello: 2,
    testo: "In che anno fu firmato il Trattato di Maastricht, che istituì l'Unione Europea?",
    opzioni: ["1992", "1979", "2002", "1957"],
    esatta: 0,
    spiegazione: "Il trattato fu firmato nel febbraio 1992 ed entrò in vigore nel novembre 1993."
  },
  {
    id: "STO-0043", argomento: "unione europea", livello: 2,
    testo: "In che anno le monete e le banconote in euro entrarono in circolazione in Italia?",
    opzioni: ["1992", "1999", "2008", "2002"],
    esatta: 3,
    spiegazione: "L'euro nacque nel 1999 come moneta per i pagamenti elettronici; monete e banconote arrivarono il 1° gennaio 2002."
  },
  {
    id: "STO-0044", argomento: "decolonizzazione", livello: 2,
    testo: "In che anno l'India ottenne l'indipendenza dal Regno Unito?",
    opzioni: ["1947", "1960", "1950", "1945"],
    esatta: 0,
    spiegazione: "L'India divenne indipendente il 15 agosto 1947; nacque contemporaneamente il Pakistan."
  },
  {
    id: "STO-0045", argomento: "decolonizzazione", livello: 1,
    testo: "Chi guidò il movimento non violento per l'indipendenza dell'India?",
    opzioni: ["Gandhi", "Nelson Mandela", "Martin Luther King", "Mao Zedong"],
    esatta: 0,
    spiegazione: "Gandhi guidò la lotta per l'indipendenza con la disobbedienza civile non violenta."
  },
  {
    id: "STO-0046", argomento: "decolonizzazione", livello: 3,
    testo: "Quale anno è chiamato «l'anno dell'Africa» perché molti Paesi africani ottennero l'indipendenza?",
    opzioni: ["1960", "1975", "1989", "1945"],
    esatta: 0,
    spiegazione: "Nel 1960 diventarono indipendenti 17 Paesi africani, in gran parte ex colonie francesi."
  },
  {
    id: "STO-0047", argomento: "economia", livello: 2,
    testo: "La crisi energetica del 1973 fu causata soprattutto da:",
    opzioni: ["la caduta del Muro di Berlino", "il crollo della Borsa di New York", "il forte aumento del prezzo del petrolio deciso dai Paesi arabi produttori", "la crisi dei missili di Cuba"],
    esatta: 2,
    spiegazione: "Dopo la guerra del Kippur, i Paesi arabi produttori aumentarono il prezzo del petrolio e ridussero le forniture all'Occidente."
  },
  {
    id: "STO-0048", argomento: "economia", livello: 1,
    testo: "Che cos'è l'inflazione?",
    opzioni: ["Un aumento dei salari", "Un aumento generale e prolungato dei prezzi", "Una diminuzione generale dei prezzi", "Un aumento della disoccupazione"],
    esatta: 1,
    spiegazione: "Con l'inflazione i prezzi salgono e il denaro perde potere d'acquisto. Il calo generale dei prezzi si chiama deflazione."
  },
  {
    id: "STO-0049", argomento: "economia", livello: 2,
    testo: "Che cos'è il debito pubblico?",
    opzioni: ["Il totale dei debiti accumulati dallo Stato", "La differenza tra importazioni ed esportazioni", "Il deficit di un solo anno", "I debiti delle famiglie verso le banche"],
    esatta: 0,
    spiegazione: "Il debito pubblico è la somma di tutti i debiti dello Stato verso chi ha comprato i suoi titoli. Il deficit è la differenza tra spese ed entrate di un solo anno, che fa crescere il debito."
  },
  {
    id: "STO-0050", argomento: "economia", livello: 3,
    testo: "Che cosa misura il tasso di disoccupazione?",
    opzioni: ["La percentuale di persone in cerca di lavoro sul totale delle forze di lavoro (occupati più disoccupati)", "La percentuale di disoccupati su tutta la popolazione", "Il numero di pensionati", "La percentuale di lavoratori con contratto a termine"],
    esatta: 0,
    spiegazione: "Si calcola solo sulle forze di lavoro, cioè su chi lavora o cerca lavoro: bambini, studenti e pensionati non sono compresi."
  },

  // ===== Blocco 2 (STO-0051 – STO-0100) =====
  {
    id: "STO-0051", argomento: "Risorgimento", livello: 1,
    testo: "In quale data fu proclamato il Regno d'Italia?",
    opzioni: ["17 marzo 1861", "20 settembre 1870", "4 novembre 1918", "2 giugno 1946"],
    esatta: 0,
    spiegazione: "Il 17 marzo 1861 il Parlamento proclamò Vittorio Emanuele II re d'Italia. Il 20 settembre 1870 è la data della presa di Roma."
  },
  {
    id: "STO-0052", argomento: "Risorgimento", livello: 1,
    testo: "Chi guidò la Spedizione dei Mille nel 1860?",
    opzioni: ["Camillo Benso di Cavour", "Giuseppe Mazzini", "Vittorio Emanuele II", "Giuseppe Garibaldi"],
    esatta: 3,
    spiegazione: "Garibaldi partì da Quarto (Genova) con circa mille volontari e conquistò il Regno delle Due Sicilie."
  },
  {
    id: "STO-0053", argomento: "Risorgimento", livello: 1,
    testo: "Chi fu il primo re d'Italia?",
    opzioni: ["Vittorio Emanuele II", "Vittorio Emanuele III", "Carlo Alberto", "Umberto I"],
    esatta: 0,
    spiegazione: "Vittorio Emanuele II, già re di Sardegna, divenne re d'Italia nel 1861."
  },
  {
    id: "STO-0054", argomento: "Risorgimento", livello: 2,
    testo: "In che anno le truppe italiane entrarono a Roma attraverso la breccia di Porta Pia?",
    opzioni: ["1866", "1870", "1861", "1871"],
    esatta: 1,
    spiegazione: "Il 20 settembre 1870 l'esercito italiano entrò a Roma; la città divenne capitale l'anno seguente."
  },
  {
    id: "STO-0055", argomento: "Risorgimento", livello: 2,
    testo: "Quale fu la prima capitale del Regno d'Italia?",
    opzioni: ["Roma", "Torino", "Firenze", "Milano"],
    esatta: 1,
    spiegazione: "La capitale fu Torino fino al 1865, poi Firenze e, dal 1871, Roma."
  },
  {
    id: "STO-0056", argomento: "Risorgimento", livello: 2,
    testo: "In che anno fu concesso lo Statuto Albertino?",
    opzioni: ["1848", "1861", "1821", "1870"],
    esatta: 0,
    spiegazione: "Lo Statuto fu concesso da Carlo Alberto nel 1848 al Regno di Sardegna e divenne poi la legge fondamentale del Regno d'Italia fino al 1948."
  },
  {
    id: "STO-0057", argomento: "Risorgimento", livello: 1,
    testo: "Chi fondò la Giovine Italia?",
    opzioni: ["Camillo Benso di Cavour", "Giuseppe Mazzini", "Silvio Pellico", "Giuseppe Garibaldi"],
    esatta: 1,
    spiegazione: "Mazzini fondò la Giovine Italia nel 1831 con l'obiettivo di un'Italia unita, libera e repubblicana."
  },
  {
    id: "STO-0058", argomento: "Risorgimento", livello: 2,
    testo: "Chi fu il primo presidente del Consiglio del Regno d'Italia?",
    opzioni: ["Bettino Ricasoli", "Camillo Benso di Cavour", "Francesco Crispi", "Giovanni Giolitti"],
    esatta: 1,
    spiegazione: "Cavour guidò il primo governo del Regno d'Italia nel 1861 e morì pochi mesi dopo."
  },
  {
    id: "STO-0059", argomento: "Risorgimento", livello: 2,
    testo: "Quale regione ottenne l'Italia con la Terza guerra d'indipendenza (1866)?",
    opzioni: ["Il Veneto", "Il Lazio", "La Lombardia", "Il Trentino"],
    esatta: 0,
    spiegazione: "Con la guerra del 1866, alleata della Prussia contro l'Austria, l'Italia ottenne il Veneto. La Lombardia era stata annessa nel 1859, Trento nel 1918."
  },
  {
    id: "STO-0060", argomento: "Italia liberale", livello: 2,
    testo: "Quale presidente del Consiglio fece approvare nel 1912 il suffragio universale maschile?",
    opzioni: ["Giovanni Giolitti", "Francesco Crispi", "Benito Mussolini", "Antonio Salandra"],
    esatta: 0,
    spiegazione: "La riforma elettorale di Giolitti estese il voto a quasi tutti gli uomini adulti; si votò così alle elezioni del 1913."
  },
  {
    id: "STO-0061", argomento: "Italia liberale", livello: 2,
    testo: "Quale territorio conquistò l'Italia con la guerra del 1911-1912 contro l'Impero ottomano?",
    opzioni: ["L'Eritrea", "La Somalia", "L'Etiopia", "La Libia"],
    esatta: 3,
    spiegazione: "Con la guerra italo-turca l'Italia ottenne la Libia e le isole del Dodecaneso."
  },
  {
    id: "STO-0062", argomento: "prima guerra mondiale", livello: 2,
    testo: "Quali Paesi formavano la Triplice Alleanza prima della Prima guerra mondiale?",
    opzioni: ["Francia, Regno Unito e Russia", "Germania, Italia e Giappone", "Germania, Austria-Ungheria e Italia", "Austria-Ungheria, Russia e Germania"],
    esatta: 2,
    spiegazione: "La Triplice Alleanza nacque nel 1882. L'Italia, però, nel 1915 entrò in guerra contro gli ex alleati."
  },
  {
    id: "STO-0063", argomento: "prima guerra mondiale", livello: 2,
    testo: "Quali Paesi formavano la Triplice Intesa?",
    opzioni: ["Regno Unito, Germania e Russia", "Germania, Austria-Ungheria e Italia", "Francia, Regno Unito e Russia", "Francia, Italia e Stati Uniti"],
    esatta: 2,
    spiegazione: "L'Intesa riuniva Francia, Regno Unito e Impero russo; durante la guerra si aggiunsero altri Paesi, tra cui l'Italia."
  },
  {
    id: "STO-0064", argomento: "prima guerra mondiale", livello: 2,
    testo: "Con quale accordo segreto del 1915 l'Italia si impegnò a entrare in guerra a fianco dell'Intesa?",
    opzioni: ["Il Patto di Londra", "Il Patto d'Acciaio", "Il Trattato di Versailles", "Il Trattato di Rapallo"],
    esatta: 0,
    spiegazione: "Il Patto di Londra (aprile 1915) prometteva all'Italia, in caso di vittoria, Trentino, Alto Adige, Venezia Giulia e parte della Dalmazia."
  },
  {
    id: "STO-0065", argomento: "prima guerra mondiale", livello: 2,
    testo: "In che anno gli Stati Uniti entrarono nella Prima guerra mondiale?",
    opzioni: ["1914", "1917", "1915", "1918"],
    esatta: 1,
    spiegazione: "Gli Stati Uniti dichiararono guerra alla Germania nell'aprile 1917, anche a causa della guerra sottomarina tedesca."
  },
  {
    id: "STO-0066", argomento: "prima guerra mondiale", livello: 3,
    testo: "Con quale trattato la Russia rivoluzionaria uscì dalla Prima guerra mondiale nel 1918?",
    opzioni: ["Il Trattato di Saint-Germain", "Il Trattato di Versailles", "La pace di Parigi", "La pace di Brest-Litovsk"],
    esatta: 3,
    spiegazione: "Con la pace di Brest-Litovsk (marzo 1918) il governo bolscevico cedette alla Germania vasti territori."
  },
  {
    id: "STO-0067", argomento: "prima guerra mondiale", livello: 2,
    testo: "Chi coniò l'espressione «vittoria mutilata» per indicare la delusione italiana dopo la Prima guerra mondiale?",
    opzioni: ["Gabriele D'Annunzio", "Giovanni Giolitti", "Benito Mussolini", "Vittorio Emanuele Orlando"],
    esatta: 0,
    spiegazione: "D'Annunzio usò l'espressione per denunciare che l'Italia non aveva ottenuto tutti i territori promessi."
  },
  {
    id: "STO-0068", argomento: "prima guerra mondiale", livello: 2,
    testo: "Chi guidò nel 1919 l'occupazione della città di Fiume?",
    opzioni: ["Giuseppe Garibaldi", "Benito Mussolini", "Gabriele D'Annunzio", "Italo Balbo"],
    esatta: 2,
    spiegazione: "D'Annunzio occupò Fiume con un gruppo di legionari nel settembre 1919 e vi rimase fino al «Natale di sangue» del 1920."
  },
  {
    id: "STO-0069", argomento: "prima guerra mondiale", livello: 1,
    testo: "In quale battaglia l'Italia sconfisse definitivamente l'Austria-Ungheria nel 1918?",
    opzioni: ["Caporetto", "Vittorio Veneto", "Verdun", "Isonzo"],
    esatta: 1,
    spiegazione: "La battaglia di Vittorio Veneto (ottobre-novembre 1918) portò all'armistizio di Villa Giusti."
  },
  {
    id: "STO-0070", argomento: "fascismo", livello: 2,
    testo: "In che anno Mussolini fondò a Milano i Fasci di combattimento?",
    opzioni: ["1922", "1919", "1915", "1925"],
    esatta: 1,
    spiegazione: "I Fasci di combattimento nacquero il 23 marzo 1919 in piazza San Sepolcro a Milano."
  },
  {
    id: "STO-0071", argomento: "fascismo", livello: 1,
    testo: "In che anno fu assassinato il deputato socialista Giacomo Matteotti?",
    opzioni: ["1924", "1926", "1922", "1929"],
    esatta: 0,
    spiegazione: "Matteotti fu rapito e ucciso da squadristi fascisti nel giugno 1924, dopo aver denunciato le violenze delle elezioni."
  },
  {
    id: "STO-0072", argomento: "fascismo", livello: 2,
    testo: "Che cosa fu la «secessione dell'Aventino» del 1924?",
    opzioni: ["L'abbandono del Parlamento da parte dei deputati di opposizione dopo il delitto Matteotti", "Lo spostamento della capitale a Firenze", "La marcia dei fascisti su Roma", "L'uscita dell'Italia dalla Società delle Nazioni"],
    esatta: 0,
    spiegazione: "I deputati di opposizione lasciarono la Camera per protesta, ma la loro iniziativa non riuscì a far cadere Mussolini."
  },
  {
    id: "STO-0073", argomento: "fascismo", livello: 2,
    testo: "Come furono chiamate le leggi del 1925-1926 che trasformarono l'Italia in una dittatura?",
    opzioni: ["Statuto Albertino", "Leggi razziali", "Leggi fascistissime", "Patti Lateranensi"],
    esatta: 2,
    spiegazione: "Con le leggi fascistissime furono sciolti i partiti di opposizione, abolita la libertà di stampa e rafforzati i poteri del capo del governo."
  },
  {
    id: "STO-0074", argomento: "fascismo", livello: 2,
    testo: "In quali anni l'Italia combatté la guerra d'Etiopia?",
    opzioni: ["1940-1941", "1911-1912", "1935-1936", "1922-1923"],
    esatta: 2,
    spiegazione: "L'Italia invase l'Etiopia nell'ottobre 1935 e nel maggio 1936 Mussolini proclamò l'Impero."
  },
  {
    id: "STO-0075", argomento: "fascismo", livello: 2,
    testo: "Quale organizzazione internazionale applicò sanzioni economiche all'Italia per l'invasione dell'Etiopia?",
    opzioni: ["La NATO", "L'ONU", "La Società delle Nazioni", "La CEE"],
    esatta: 2,
    spiegazione: "Nel 1935 la Società delle Nazioni condannò l'aggressione e votò sanzioni economiche, poco efficaci."
  },
  {
    id: "STO-0076", argomento: "fascismo", livello: 3,
    testo: "Che cos'era l'OVRA durante il fascismo?",
    opzioni: ["L'organizzazione giovanile", "Il sindacato fascista", "La polizia politica segreta del regime", "Il partito unico"],
    esatta: 2,
    spiegazione: "L'OVRA sorvegliava e reprimeva gli oppositori del regime."
  },
  {
    id: "STO-0077", argomento: "fascismo", livello: 2,
    testo: "Quale organo votò la sfiducia a Mussolini nella notte tra il 24 e il 25 luglio 1943?",
    opzioni: ["Il Consiglio dei ministri", "La Camera dei fasci e delle corporazioni", "Il Gran Consiglio del fascismo", "Il Senato del Regno"],
    esatta: 2,
    spiegazione: "Il Gran Consiglio approvò l'ordine del giorno Grandi; il giorno dopo il re fece arrestare Mussolini."
  },
  {
    id: "STO-0078", argomento: "nazismo", livello: 1,
    testo: "Quale libro scrisse Hitler esponendo le sue idee politiche e razziste?",
    opzioni: ["Il Capitale", "Mein Kampf", "Il Principe", "La dottrina del fascismo"],
    esatta: 1,
    spiegazione: "Hitler scrisse il «Mein Kampf» («La mia battaglia») mentre era in carcere, nel 1924."
  },
  {
    id: "STO-0079", argomento: "nazismo", livello: 2,
    testo: "In che anno la Germania nazista emanò le leggi di Norimberga contro gli ebrei?",
    opzioni: ["1938", "1933", "1941", "1935"],
    esatta: 3,
    spiegazione: "Le leggi di Norimberga del 1935 tolsero agli ebrei tedeschi la cittadinanza e vietarono i matrimoni misti."
  },
  {
    id: "STO-0080", argomento: "nazismo", livello: 2,
    testo: "Che cosa fu la «Notte dei cristalli» del novembre 1938?",
    opzioni: ["Un pogrom contro gli ebrei in tutta la Germania", "L'eliminazione dei capi delle SA", "L'incendio del Parlamento tedesco", "Il primo bombardamento su Londra"],
    esatta: 0,
    spiegazione: "Furono distrutti negozi, case e sinagoghe e migliaia di ebrei furono deportati nei campi di concentramento."
  },
  {
    id: "STO-0081", argomento: "totalitarismi", livello: 2,
    testo: "Con quali piani Stalin avviò l'industrializzazione forzata dell'Unione Sovietica?",
    opzioni: ["La NEP", "I piani quinquennali", "Il New Deal", "Il Piano Marshall"],
    esatta: 1,
    spiegazione: "Dal 1928 i piani quinquennali puntarono sull'industria pesante, insieme alla collettivizzazione forzata delle campagne. La NEP era la politica economica precedente, voluta da Lenin."
  },
  {
    id: "STO-0082", argomento: "anni Trenta", livello: 2,
    testo: "Chi vinse la guerra civile spagnola (1936-1939)?",
    opzioni: ["Benito Mussolini", "Antonio Salazar", "Francisco Franco", "Il governo repubblicano"],
    esatta: 2,
    spiegazione: "I nazionalisti di Franco, aiutati da Italia e Germania, sconfissero la Repubblica e instaurarono una dittatura durata fino al 1975."
  },
  {
    id: "STO-0083", argomento: "anni Trenta", livello: 1,
    testo: "Come si chiamò il programma di riforme economiche di Roosevelt contro la crisi del 1929?",
    opzioni: ["Piano Marshall", "Piano quinquennale", "New Deal", "Welfare State"],
    esatta: 2,
    spiegazione: "Il New Deal puntò su lavori pubblici, aiuti ai disoccupati e regole per banche e Borsa."
  },
  {
    id: "STO-0084", argomento: "anni Trenta", livello: 2,
    testo: "In che anno la Germania annesse l'Austria (Anschluss)?",
    opzioni: ["1933", "1939", "1938", "1936"],
    esatta: 2,
    spiegazione: "L'annessione avvenne nel marzo 1938, senza reazioni militari delle altre potenze."
  },
  {
    id: "STO-0085", argomento: "anni Trenta", livello: 3,
    testo: "Che cosa decise la Conferenza di Monaco del 1938?",
    opzioni: ["La spartizione dell'Austria", "La nascita dell'Asse Roma-Berlino-Tokyo", "L'invasione della Polonia", "La cessione alla Germania della regione dei Sudeti, in Cecoslovacchia"],
    esatta: 3,
    spiegazione: "Francia e Regno Unito accettarono le richieste di Hitler sperando di evitare la guerra (politica dell'«appeasement»)."
  },
  {
    id: "STO-0086", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Come si chiamò l'attacco aereo tedesco contro il Regno Unito nel 1940?",
    opzioni: ["Sbarco in Normandia", "Battaglia d'Inghilterra", "Operazione Barbarossa", "Blitzkrieg di Polonia"],
    esatta: 1,
    spiegazione: "La Luftwaffe tentò di distruggere l'aviazione britannica, ma fu respinta dalla RAF."
  },
  {
    id: "STO-0087", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Che cosa fu l'operazione Barbarossa (giugno 1941)?",
    opzioni: ["Lo sbarco alleato in Sicilia", "L'attacco giapponese a Pearl Harbor", "L'invasione tedesca dell'Unione Sovietica", "L'invasione tedesca della Francia"],
    esatta: 2,
    spiegazione: "Hitler ruppe il patto con Stalin e attaccò l'URSS il 22 giugno 1941."
  },
  {
    id: "STO-0088", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Quale battaglia, combattuta tra il 1942 e il 1943, segnò la svolta della guerra sul fronte orientale?",
    opzioni: ["Stalingrado", "Montecassino", "Midway", "El Alamein"],
    esatta: 0,
    spiegazione: "La resa della VI armata tedesca a Stalingrado (febbraio 1943) avviò la ritirata tedesca dall'URSS."
  },
  {
    id: "STO-0089", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Dove si combatté nel 1942 la battaglia di El Alamein?",
    opzioni: ["In Tunisia", "In Egitto", "In Libia", "In Sicilia"],
    esatta: 1,
    spiegazione: "A El Alamein, in Egitto, gli inglesi fermarono l'avanzata italo-tedesca verso il canale di Suez."
  },
  {
    id: "STO-0090", argomento: "seconda guerra mondiale", livello: 1,
    testo: "Qual era il più grande campo di sterminio nazista?",
    opzioni: ["Fossoli", "Auschwitz-Birkenau", "Dachau", "Buchenwald"],
    esatta: 1,
    spiegazione: "Ad Auschwitz-Birkenau, in Polonia, furono uccise circa 1,1 milioni di persone, in gran parte ebrei. Il 27 gennaio, giorno della sua liberazione, è il Giorno della Memoria."
  },
  {
    id: "STO-0091", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Quali leader parteciparono alla Conferenza di Yalta (febbraio 1945)?",
    opzioni: ["Roosevelt, Churchill e Stalin", "Churchill, Mussolini e Hitler", "Roosevelt, De Gaulle e Stalin", "Truman, Attlee e Stalin"],
    esatta: 0,
    spiegazione: "A Yalta i «tre grandi» discussero l'assetto dell'Europa dopo la guerra."
  },
  {
    id: "STO-0092", argomento: "seconda guerra mondiale", livello: 1,
    testo: "Dove si svolse il processo ai principali criminali di guerra nazisti?",
    opzioni: ["A Berlino", "A Ginevra", "A Norimberga", "All'Aia"],
    esatta: 2,
    spiegazione: "Il processo di Norimberga (1945-1946) fu il primo grande processo internazionale per crimini contro l'umanità."
  },
  {
    id: "STO-0093", argomento: "resistenza", livello: 2,
    testo: "In quale città avvenne nel marzo 1944 l'eccidio delle Fosse Ardeatine?",
    opzioni: ["Roma", "Napoli", "Firenze", "Milano"],
    esatta: 0,
    spiegazione: "Per rappresaglia contro l'attentato di via Rasella, i nazisti uccisero 335 persone."
  },
  {
    id: "STO-0094", argomento: "resistenza", livello: 2,
    testo: "In quale regione si trova Marzabotto, luogo di una delle più gravi stragi naziste del 1944?",
    opzioni: ["Emilia-Romagna", "Piemonte", "Lazio", "Toscana"],
    esatta: 0,
    spiegazione: "Sull'Appennino bolognese, tra settembre e ottobre 1944, le SS uccisero centinaia di civili."
  },
  {
    id: "STO-0095", argomento: "resistenza", livello: 1,
    testo: "Che cos'era il CLN?",
    opzioni: ["Il Comando Logistico della NATO", "Il Consiglio delle Leggi Nazionali", "Il Corpo dei Lavoratori Nazionali", "Il Comitato di Liberazione Nazionale"],
    esatta: 3,
    spiegazione: "Il CLN riuniva i partiti antifascisti e coordinò la Resistenza dopo l'8 settembre 1943."
  },
  {
    id: "STO-0096", argomento: "resistenza", livello: 2,
    testo: "Dove fu catturato Mussolini dai partigiani nell'aprile 1945?",
    opzioni: ["A Milano", "Al confine con la Svizzera, a Chiasso", "A Salò, sul lago di Garda", "A Dongo, sul lago di Como"],
    esatta: 3,
    spiegazione: "Mussolini fu fermato a Dongo mentre fuggiva con una colonna tedesca e fu fucilato il 28 aprile 1945."
  },
  {
    id: "STO-0097", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Quale presidente degli Stati Uniti decise di usare la bomba atomica contro il Giappone?",
    opzioni: ["Franklin D. Roosevelt", "Harry Truman", "Dwight Eisenhower", "John F. Kennedy"],
    esatta: 1,
    spiegazione: "Truman era diventato presidente nell'aprile 1945, alla morte di Roosevelt."
  },
  {
    id: "STO-0098", argomento: "seconda guerra mondiale", livello: 1,
    testo: "In che anno terminò la Seconda guerra mondiale?",
    opzioni: ["1945", "1944", "1943", "1946"],
    esatta: 0,
    spiegazione: "La guerra finì in Europa nel maggio 1945 e in Asia nel settembre 1945, con la resa del Giappone."
  },
  {
    id: "STO-0099", argomento: "seconda guerra mondiale", livello: 2,
    testo: "Chi guidò il governo italiano dopo la caduta di Mussolini nel luglio 1943?",
    opzioni: ["Pietro Badoglio", "Dino Grandi", "Alcide De Gasperi", "Ivanoe Bonomi"],
    esatta: 0,
    spiegazione: "Il re affidò il governo al maresciallo Badoglio, che firmò l'armistizio con gli Alleati."
  },
  {
    id: "STO-0100", argomento: "Italia repubblicana", livello: 2,
    testo: "Quale partito vinse le elezioni politiche del 18 aprile 1948?",
    opzioni: ["Il Partito Liberale", "Il Partito Comunista Italiano", "Il Partito Socialista", "La Democrazia Cristiana"],
    esatta: 3,
    spiegazione: "La DC di De Gasperi ottenne il 48% dei voti, superando il Fronte Popolare di comunisti e socialisti."
  },

  // ===== Blocco 3 (STO-0101 – STO-0150) =====
  {
    id: "STO-0101", argomento: "Italia repubblicana", livello: 1,
    testo: "A quale partito apparteneva Alcide De Gasperi?",
    opzioni: ["Partito Comunista Italiano", "Partito Repubblicano", "Democrazia Cristiana", "Partito Socialista Italiano"],
    esatta: 2,
    spiegazione: "De Gasperi fu tra i fondatori della DC e guidò otto governi tra il 1945 e il 1953."
  },
  {
    id: "STO-0102", argomento: "Italia repubblicana", livello: 3,
    testo: "Che cosa perse l'Italia con il trattato di pace di Parigi del 1947?",
    opzioni: ["Le colonie e gran parte dell'Istria e della Venezia Giulia", "L'Alto Adige", "La Sardegna", "Il Trentino"],
    esatta: 0,
    spiegazione: "L'Italia cedette alla Jugoslavia gran parte dell'Istria e di Zara, perse tutte le colonie e le isole del Dodecaneso."
  },
  {
    id: "STO-0103", argomento: "Italia repubblicana", livello: 3,
    testo: "In che anno la città di Trieste tornò sotto l'amministrazione italiana?",
    opzioni: ["1947", "1975", "1945", "1954"],
    esatta: 3,
    spiegazione: "Con il Memorandum di Londra del 1954 la zona A del Territorio Libero di Trieste, con la città, passò all'Italia."
  },
  {
    id: "STO-0104", argomento: "Italia repubblicana", livello: 1,
    testo: "Come viene chiamato il periodo di forte crescita economica italiana tra gli anni Cinquanta e Sessanta?",
    opzioni: ["Età giolittiana", "Grande depressione", "Miracolo economico", "Anni di piombo"],
    esatta: 2,
    spiegazione: "In pochi anni l'Italia diventò un Paese industriale: crebbero produzione, consumi e migrazioni interne dal Sud al Nord."
  },
  {
    id: "STO-0105", argomento: "Italia repubblicana", livello: 2,
    testo: "In che anno fu approvato lo Statuto dei lavoratori?",
    opzioni: ["1962", "1970", "1978", "1948"],
    esatta: 1,
    spiegazione: "La legge 300 del 1970 riconobbe diritti e tutele dei lavoratori nei luoghi di lavoro."
  },
  {
    id: "STO-0106", argomento: "Italia repubblicana", livello: 2,
    testo: "In che anno fu introdotto il divorzio in Italia?",
    opzioni: ["1970", "1974", "1981", "1946"],
    esatta: 0,
    spiegazione: "La legge sul divorzio è del 1970; nel 1974 gli italiani respinsero il referendum che voleva abrogarla."
  },
  {
    id: "STO-0107", argomento: "Italia repubblicana", livello: 2,
    testo: "In che anno si svolsero le prime elezioni dei Consigli delle Regioni a statuto ordinario?",
    opzioni: ["1948", "1990", "1946", "1970"],
    esatta: 3,
    spiegazione: "Le Regioni ordinarie, previste dalla Costituzione, furono attivate solo nel 1970."
  },
  {
    id: "STO-0108", argomento: "Italia repubblicana", livello: 1,
    testo: "Quale politico fu rapito e ucciso dalle Brigate Rosse nel 1978?",
    opzioni: ["Enrico Berlinguer", "Giulio Andreotti", "Aldo Moro", "Bettino Craxi"],
    esatta: 2,
    spiegazione: "Moro, presidente della DC, fu rapito il 16 marzo 1978 e ucciso dopo 55 giorni di prigionia."
  },
  {
    id: "STO-0109", argomento: "Italia repubblicana", livello: 2,
    testo: "In quale data avvenne la strage alla stazione di Bologna?",
    opzioni: ["16 marzo 1978", "12 dicembre 1969", "23 maggio 1992", "2 agosto 1980"],
    esatta: 3,
    spiegazione: "L'esplosione di una bomba alla stazione uccise 85 persone. Il 12 dicembre 1969 è la data della strage di piazza Fontana a Milano."
  },
  {
    id: "STO-0110", argomento: "Italia repubblicana", livello: 2,
    testo: "In che anno fu istituito il Servizio Sanitario Nazionale?",
    opzioni: ["1948", "1978", "1970", "1992"],
    esatta: 1,
    spiegazione: "La legge 833 del 1978 creò un servizio sanitario pubblico e universale."
  },
  {
    id: "STO-0111", argomento: "Italia repubblicana", livello: 2,
    testo: "Come fu chiamata l'inchiesta sulla corruzione politica avviata a Milano nel 1992?",
    opzioni: ["Strategia della tensione", "Anni di piombo", "Mani pulite", "Compromesso storico"],
    esatta: 2,
    spiegazione: "L'inchiesta Mani pulite scoprì un vasto sistema di tangenti («Tangentopoli») e portò alla fine dei partiti della Prima Repubblica."
  },
  {
    id: "STO-0112", argomento: "Italia repubblicana", livello: 1,
    testo: "Quale magistrato fu ucciso dalla mafia nella strage di Capaci del 23 maggio 1992?",
    opzioni: ["Giovanni Falcone", "Paolo Borsellino", "Rocco Chinnici", "Antonino Caponnetto"],
    esatta: 0,
    spiegazione: "Con Falcone morirono la moglie e tre agenti della scorta. Paolo Borsellino fu ucciso due mesi dopo in via D'Amelio."
  },
  {
    id: "STO-0113", argomento: "Italia repubblicana", livello: 2,
    testo: "Chi fu la prima donna a presiedere la Camera dei deputati?",
    opzioni: ["Nilde Iotti", "Laura Boldrini", "Tina Anselmi", "Irene Pivetti"],
    esatta: 0,
    spiegazione: "Nilde Iotti fu eletta presidente della Camera nel 1979 e rimase in carica fino al 1992. Tina Anselmi fu invece la prima donna ministro."
  },
  {
    id: "STO-0114", argomento: "Italia repubblicana", livello: 1,
    testo: "Come vengono chiamati gli anni Settanta in Italia, segnati dal terrorismo politico?",
    opzioni: ["Anni di piombo", "Anni ruggenti", "Miracolo economico", "Belle époque"],
    esatta: 0,
    spiegazione: "Furono anni di attentati e omicidi compiuti da gruppi terroristici di estrema sinistra e di estrema destra."
  },
  {
    id: "STO-0115", argomento: "Italia repubblicana", livello: 2,
    testo: "Quale segretario del PCI propose negli anni Settanta il «compromesso storico» con la Democrazia Cristiana?",
    opzioni: ["Enrico Berlinguer", "Pietro Nenni", "Bettino Craxi", "Palmiro Togliatti"],
    esatta: 0,
    spiegazione: "Berlinguer lanciò la proposta nel 1973, dopo il colpo di Stato in Cile, per un'intesa tra le grandi forze popolari."
  },
  {
    id: "STO-0116", argomento: "Italia repubblicana", livello: 2,
    testo: "Da quale anno in Italia è sospeso il servizio militare obbligatorio?",
    opzioni: ["1990", "2000", "2005", "2010"],
    esatta: 2,
    spiegazione: "La leva obbligatoria è sospesa dal 1° gennaio 2005; da allora le Forze armate sono formate da professionisti volontari."
  },
  {
    id: "STO-0117", argomento: "guerra fredda", livello: 2,
    testo: "Come risposero gli Alleati occidentali al blocco sovietico di Berlino Ovest (1948-1949)?",
    opzioni: ["Abbandonando la città", "Con la costruzione del Muro", "Con l'invasione di Berlino Est", "Con un ponte aereo per rifornire la città"],
    esatta: 3,
    spiegazione: "Per quasi un anno aerei americani e britannici portarono a Berlino Ovest cibo e carburante, finché Stalin tolse il blocco."
  },
  {
    id: "STO-0118", argomento: "guerra fredda", livello: 2,
    testo: "In quali anni si combatté la guerra di Corea?",
    opzioni: ["1945-1948", "1939-1945", "1962-1975", "1950-1953"],
    esatta: 3,
    spiegazione: "La guerra iniziò con l'invasione della Corea del Sud da parte del Nord comunista e finì con un armistizio che mantenne la divisione del Paese."
  },
  {
    id: "STO-0119", argomento: "guerra fredda", livello: 2,
    testo: "In che anno avvenne la crisi dei missili di Cuba?",
    opzioni: ["1956", "1968", "1962", "1959"],
    esatta: 2,
    spiegazione: "Nell'ottobre 1962 USA e URSS arrivarono vicinissimi a una guerra nucleare per i missili sovietici installati a Cuba."
  },
  {
    id: "STO-0120", argomento: "guerra fredda", livello: 1,
    testo: "In quale città fu assassinato il presidente americano John F. Kennedy nel 1963?",
    opzioni: ["Washington", "New York", "Dallas", "Los Angeles"],
    esatta: 2,
    spiegazione: "Kennedy fu ucciso a Dallas, in Texas, il 22 novembre 1963."
  },
  {
    id: "STO-0121", argomento: "guerra fredda", livello: 2,
    testo: "In che anno si concluse la guerra del Vietnam con la caduta di Saigon?",
    opzioni: ["1968", "1973", "1975", "1979"],
    esatta: 2,
    spiegazione: "Le truppe americane si erano ritirate nel 1973; nel 1975 il Vietnam del Nord conquistò Saigon e il Paese fu unificato."
  },
  {
    id: "STO-0122", argomento: "guerra fredda", livello: 1,
    testo: "Chi fu il primo uomo a camminare sulla Luna, nel 1969?",
    opzioni: ["Neil Armstrong", "John Glenn", "Buzz Aldrin", "Jurij Gagarin"],
    esatta: 0,
    spiegazione: "Armstrong scese per primo dal modulo lunare il 20 luglio 1969; lo seguì Buzz Aldrin."
  },
  {
    id: "STO-0123", argomento: "guerra fredda", livello: 1,
    testo: "Chi fu il primo uomo a volare nello spazio, nel 1961?",
    opzioni: ["Valentina Tereškova", "Jurij Gagarin", "Neil Armstrong", "Alan Shepard"],
    esatta: 1,
    spiegazione: "Il sovietico Gagarin compì un'orbita intorno alla Terra il 12 aprile 1961."
  },
  {
    id: "STO-0124", argomento: "guerra fredda", livello: 2,
    testo: "In quale Paese avvenne la «Primavera di Praga» del 1968?",
    opzioni: ["Cecoslovacchia", "Ungheria", "Germania Est", "Polonia"],
    esatta: 0,
    spiegazione: "Il tentativo di riforma del socialismo guidato da Dubček fu stroncato dai carri armati del Patto di Varsavia."
  },
  {
    id: "STO-0125", argomento: "guerra fredda", livello: 2,
    testo: "In che anno la rivolta ungherese contro il regime filosovietico fu repressa dall'URSS?",
    opzioni: ["1948", "1968", "1981", "1956"],
    esatta: 3,
    spiegazione: "Nell'autunno 1956 l'Armata Rossa intervenne a Budapest e soffocò la rivolta."
  },
  {
    id: "STO-0126", argomento: "guerra fredda", livello: 2,
    testo: "In che anno Mao Zedong proclamò la Repubblica Popolare Cinese?",
    opzioni: ["1937", "1966", "1945", "1949"],
    esatta: 3,
    spiegazione: "Il 1° ottobre 1949, dopo la vittoria nella guerra civile, Mao proclamò la Repubblica Popolare a Pechino."
  },
  {
    id: "STO-0127", argomento: "dopoguerra", livello: 2,
    testo: "In che anno nacque lo Stato di Israele?",
    opzioni: ["1956", "1967", "1945", "1948"],
    esatta: 3,
    spiegazione: "Lo Stato di Israele fu proclamato il 14 maggio 1948; subito dopo scoppiò la prima guerra arabo-israeliana."
  },
  {
    id: "STO-0128", argomento: "guerra fredda", livello: 2,
    testo: "Con quali riforme Gorbaciov cercò di rinnovare l'Unione Sovietica?",
    opzioni: ["Destalinizzazione e disgelo", "Perestrojka e glasnost", "Piani quinquennali", "NEP e collettivizzazione"],
    esatta: 1,
    spiegazione: "La perestrojka (ristrutturazione) riguardava l'economia, la glasnost (trasparenza) la libertà di informazione."
  },
  {
    id: "STO-0129", argomento: "mondo contemporaneo", livello: 1,
    testo: "Chi divenne nel 1994 il primo presidente nero del Sudafrica, dopo la fine dell'apartheid?",
    opzioni: ["Martin Luther King", "Kofi Annan", "Desmond Tutu", "Nelson Mandela"],
    esatta: 3,
    spiegazione: "Mandela, rimasto in carcere per 27 anni, vinse le prime elezioni libere a suffragio universale."
  },
  {
    id: "STO-0130", argomento: "mondo contemporaneo", livello: 1,
    testo: "Per quale causa si batté Martin Luther King?",
    opzioni: ["L'indipendenza dell'India", "La fine dell'apartheid in Sudafrica", "L'unificazione della Germania", "I diritti civili degli afroamericani"],
    esatta: 3,
    spiegazione: "King guidò il movimento non violento per l'uguaglianza dei diritti negli Stati Uniti e fu ucciso nel 1968."
  },
  {
    id: "STO-0131", argomento: "mondo contemporaneo", livello: 1,
    testo: "In che anno avvennero gli attentati alle Torri Gemelle di New York?",
    opzioni: ["2001", "1999", "2008", "2003"],
    esatta: 0,
    spiegazione: "L'11 settembre 2001 aerei dirottati da terroristi di al-Qaeda colpirono le Torri Gemelle e il Pentagono."
  },
  {
    id: "STO-0132", argomento: "guerra fredda", livello: 2,
    testo: "In che anno si riunificò la Germania?",
    opzioni: ["1985", "1989", "1990", "1991"],
    esatta: 2,
    spiegazione: "Il Muro cadde nel novembre 1989; la riunificazione formale avvenne il 3 ottobre 1990."
  },
  {
    id: "STO-0133", argomento: "decolonizzazione", livello: 2,
    testo: "Da quale Paese ottenne l'indipendenza l'Algeria nel 1962, dopo una lunga guerra?",
    opzioni: ["Francia", "Regno Unito", "Spagna", "Italia"],
    esatta: 0,
    spiegazione: "La guerra d'Algeria durò dal 1954 al 1962 e provocò una grave crisi politica in Francia."
  },
  {
    id: "STO-0134", argomento: "decolonizzazione", livello: 2,
    testo: "Quale crisi scoppiò nel 1956 quando l'Egitto di Nasser nazionalizzò il canale di Suez?",
    opzioni: ["La crisi di Berlino", "La crisi di Cuba", "La crisi di Suez", "La guerra del Kippur"],
    esatta: 2,
    spiegazione: "Regno Unito, Francia e Israele attaccarono l'Egitto, ma dovettero ritirarsi per le pressioni di USA e URSS."
  },
  {
    id: "STO-0135", argomento: "decolonizzazione", livello: 3,
    testo: "Che cosa fu la Conferenza di Bandung del 1955?",
    opzioni: ["Un vertice della NATO", "La conferenza che fondò l'ONU", "Un incontro dei Paesi afroasiatici da poco indipendenti", "L'incontro che pose fine alla guerra di Corea"],
    esatta: 2,
    spiegazione: "A Bandung, in Indonesia, 29 Paesi di Africa e Asia condannarono il colonialismo; nacque l'idea dei Paesi «non allineati»."
  },
  {
    id: "STO-0136", argomento: "decolonizzazione", livello: 3,
    testo: "Quale battaglia del 1954 segnò la fine del dominio francese in Indocina?",
    opzioni: ["Saigon", "Algeri", "Suez", "Dien Bien Phu"],
    esatta: 3,
    spiegazione: "La sconfitta francese a Dien Bien Phu portò agli accordi di Ginevra e alla divisione del Vietnam."
  },
  {
    id: "STO-0137", argomento: "decolonizzazione", livello: 3,
    testo: "In che anno ottenne l'indipendenza la Libia, ex colonia italiana?",
    opzioni: ["1960", "1951", "1969", "1947"],
    esatta: 1,
    spiegazione: "La Libia divenne un regno indipendente il 24 dicembre 1951, sotto re Idris."
  },
  {
    id: "STO-0138", argomento: "unione europea", livello: 2,
    testo: "Quale trattato, entrato in vigore nel 2009, ha riformato le istituzioni dell'Unione Europea?",
    opzioni: ["Il Trattato di Maastricht", "Il Trattato di Lisbona", "Il Trattato di Nizza", "I Trattati di Roma"],
    esatta: 1,
    spiegazione: "Il Trattato di Lisbona ha creato tra l'altro la figura del presidente del Consiglio europeo e rafforzato il Parlamento europeo."
  },
  {
    id: "STO-0139", argomento: "unione europea", livello: 2,
    testo: "In che anno si tennero le prime elezioni dirette del Parlamento europeo?",
    opzioni: ["1957", "1979", "1999", "1992"],
    esatta: 1,
    spiegazione: "Dal 1979 i cittadini eleggono direttamente i deputati europei ogni cinque anni."
  },
  {
    id: "STO-0140", argomento: "unione europea", livello: 3,
    testo: "In che anno furono firmati i primi accordi di Schengen sulla libera circolazione?",
    opzioni: ["1985", "2002", "1995", "1992"],
    esatta: 0,
    spiegazione: "Gli accordi furono firmati nel 1985 da cinque Paesi; la convenzione di applicazione è del 1990 e l'Italia vi aderì nello stesso anno."
  },
  {
    id: "STO-0141", argomento: "unione europea", livello: 2,
    testo: "In quale data il Regno Unito è uscito ufficialmente dall'Unione Europea?",
    opzioni: ["29 marzo 2019", "1° gennaio 2019", "23 giugno 2016", "31 gennaio 2020"],
    esatta: 3,
    spiegazione: "Il referendum sulla Brexit si tenne il 23 giugno 2016, ma l'uscita effettiva avvenne il 31 gennaio 2020."
  },
  {
    id: "STO-0142", argomento: "unione europea", livello: 2,
    testo: "Quanti Paesi entrarono nell'Unione Europea con il grande allargamento del 2004?",
    opzioni: ["10", "5", "3", "12"],
    esatta: 0,
    spiegazione: "Nel 2004 entrarono Cipro, Estonia, Lettonia, Lituania, Malta, Polonia, Repubblica Ceca, Slovacchia, Slovenia e Ungheria."
  },
  {
    id: "STO-0143", argomento: "unione europea", livello: 2,
    testo: "Chi scrisse, con Ernesto Rossi, il Manifesto di Ventotene per un'Europa unita?",
    opzioni: ["Altiero Spinelli", "Robert Schuman", "Alcide De Gasperi", "Jean Monnet"],
    esatta: 0,
    spiegazione: "Il Manifesto fu scritto nel 1941 da Spinelli e Rossi, confinati dal fascismo sull'isola di Ventotene."
  },
  {
    id: "STO-0144", argomento: "unione europea", livello: 2,
    testo: "Perché il 9 maggio è la Festa dell'Europa?",
    opzioni: ["Ricorda la dichiarazione di Robert Schuman del 1950", "Ricorda la caduta del Muro di Berlino", "Ricorda l'introduzione dell'euro", "Ricorda la firma dei Trattati di Roma"],
    esatta: 0,
    spiegazione: "Il 9 maggio 1950 il ministro francese Schuman propose di mettere in comune carbone e acciaio: fu il primo passo verso la CECA."
  },
  {
    id: "STO-0145", argomento: "unione europea", livello: 1,
    testo: "In quale città furono firmati nel 1957 i trattati che istituirono la Comunità Economica Europea?",
    opzioni: ["Bruxelles", "Roma", "Parigi", "Maastricht"],
    esatta: 1,
    spiegazione: "I Trattati di Roma furono firmati il 25 marzo 1957 in Campidoglio."
  },
  {
    id: "STO-0146", argomento: "economia", livello: 3,
    testo: "Che cos'è la stagflazione?",
    opzioni: ["Una forte crescita dell'economia", "Un calo generale dei prezzi", "Un aumento delle esportazioni", "La presenza contemporanea di stagnazione economica e alta inflazione"],
    esatta: 3,
    spiegazione: "Fu tipica degli anni Settanta, dopo la crisi petrolifera: economia ferma e prezzi in forte aumento."
  },
  {
    id: "STO-0147", argomento: "economia", livello: 2,
    testo: "Quale evento del settembre 2008 viene considerato il simbolo della crisi finanziaria mondiale?",
    opzioni: ["L'introduzione dell'euro", "Il fallimento della banca Lehman Brothers", "La caduta del Muro di Berlino", "L'uscita del Regno Unito dall'UE"],
    esatta: 1,
    spiegazione: "Il fallimento della banca d'affari americana scatenò una crisi finanziaria che colpì tutto il mondo. Il crollo di Wall Street è del 1929."
  },
  {
    id: "STO-0148", argomento: "economia", livello: 3,
    testo: "Che cosa indica lo «spread» di cui si parla nelle notizie economiche italiane?",
    opzioni: ["Il tasso di inflazione", "Il tasso di disoccupazione giovanile", "La differenza di rendimento tra i titoli di Stato italiani e quelli tedeschi", "Il debito pubblico in rapporto al PIL"],
    esatta: 2,
    spiegazione: "Si confrontano di solito i BTP decennali italiani con i Bund tedeschi: più è alto lo spread, più l'Italia paga per finanziarsi."
  },
  {
    id: "STO-0149", argomento: "economia", livello: 1,
    testo: "Che cos'è la deflazione?",
    opzioni: ["Un aumento delle tasse", "Un aumento generale dei prezzi", "Un aumento della produzione", "Un calo generale e prolungato dei prezzi"],
    esatta: 3,
    spiegazione: "È il contrario dell'inflazione; può essere dannosa perché spinge a rinviare acquisti e investimenti."
  },
  {
    id: "STO-0150", argomento: "economia", livello: 2,
    testo: "Che cosa misura il PIL (prodotto interno lordo)?",
    opzioni: ["Il reddito medio di una famiglia", "Il valore dei beni e servizi finali prodotti in un Paese in un anno", "Le entrate fiscali dello Stato", "Il totale dei debiti dello Stato"],
    esatta: 1,
    spiegazione: "Il PIL è il principale indicatore della dimensione di un'economia."
  }

]);
