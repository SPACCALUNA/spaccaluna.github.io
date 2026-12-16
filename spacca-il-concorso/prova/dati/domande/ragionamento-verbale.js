/* DOMANDE — Ragionamento verbale (capacità verbale e comprensione del testo)
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'VER-0001',            // unico e per sempre: prefisso VER + numero progressivo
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
   se è sbagliata, correggila tenendo lo stesso id.
   Per le domande con un brano: testo = «brano» + riga vuota + domanda (l'app mostra il brano in un riquadro).
*/
SPC.domande('ragionamento-verbale', [

  // ===== Blocco 1 (VER-0001 – VER-0050) =====
  {
    id: "VER-0001", argomento: "comprensione del testo", livello: 1,
    testo: "«Il museo civico resta chiuso il lunedì. Negli altri giorni apre alle 9 e chiude alle 19; la domenica chiude alle 13. L'ingresso è gratuito la prima domenica di ogni mese.»\n\nIn base al testo, quale affermazione è vera?",
    opzioni: ["La prima domenica del mese si può entrare gratis fino alle 13", "Il lunedì il museo apre alle 9", "Il sabato il museo chiude alle 13", "L'ingresso è sempre gratuito la domenica"],
    esatta: 0,
    spiegazione: "Il museo la domenica chiude alle 13 e la prima domenica del mese l'ingresso è gratuito. Il lunedì è chiuso e il sabato chiude alle 19."
  },
  {
    id: "VER-0002", argomento: "comprensione del testo", livello: 1,
    testo: "«Marco è uscito di casa alle 7:30 per prendere il treno delle 8:05. Arrivato in stazione, ha scoperto che il treno era stato soppresso e ha preso l'autobus delle 8:20, arrivando in ufficio con mezz'ora di ritardo.»\n\nPerché Marco è arrivato in ritardo?",
    opzioni: ["Perché è uscito di casa tardi", "Perché ha perso l'autobus", "Perché il treno era in ritardo di mezz'ora", "Perché il treno era stato soppresso"],
    esatta: 3,
    spiegazione: "Il testo dice che il treno era stato soppresso, cioè cancellato: per questo Marco ha dovuto prendere l'autobus."
  },
  {
    id: "VER-0003", argomento: "comprensione del testo", livello: 2,
    testo: "«Le api non producono il miele per noi, ma come riserva di cibo per l'inverno. Un alveare sano ne produce più di quanto gli serve: l'apicoltore raccoglie solo l'eccedenza, lasciando alle api la quantità necessaria per superare la stagione fredda.»\n\nSecondo il testo, l'apicoltore:",
    opzioni: ["raccoglie solo il miele in più rispetto a quello che serve alle api", "raccoglie tutto il miele prodotto", "produce il miele al posto delle api", "raccoglie il miele solo in inverno"],
    esatta: 0,
    spiegazione: "Il testo dice che l'apicoltore raccoglie «solo l'eccedenza», cioè la parte in più, e lascia alle api ciò che serve per l'inverno."
  },
  {
    id: "VER-0004", argomento: "comprensione del testo", livello: 2,
    testo: "«Il comune ha deciso di chiudere al traffico il centro storico la domenica. I commercianti temevano un calo delle vendite, ma dopo tre mesi i negozi del centro hanno registrato più clienti di prima, soprattutto famiglie a piedi e in bicicletta.»\n\nChe cosa si può dedurre dal testo?",
    opzioni: ["Il centro è chiuso al traffico tutti i giorni", "I timori dei commercianti non si sono avverati", "I commercianti hanno chiesto la chiusura del centro", "Le vendite sono calate soprattutto nei primi tre mesi"],
    esatta: 1,
    spiegazione: "I commercianti temevano un calo, ma i clienti sono aumentati: il timore si è rivelato infondato. La chiusura riguarda solo la domenica."
  },
  {
    id: "VER-0005", argomento: "comprensione del testo", livello: 2,
    testo: "«Per ottenere il rimborso, il cliente deve presentare lo scontrino entro 30 giorni dall'acquisto. Il prodotto deve essere integro e nella confezione originale. I prodotti in saldo possono essere cambiati ma non rimborsati.»\n\nUn cliente ha comprato in saldo una giacca 10 giorni fa e la riporta integra con lo scontrino. Che cosa può ottenere?",
    opzioni: ["Né il cambio né il rimborso", "Il rimborso, ma solo se la confezione è aperta", "Solo il cambio con un altro prodotto", "Il rimborso del prezzo pagato"],
    esatta: 2,
    spiegazione: "Anche se rispetta i 30 giorni e ha lo scontrino, la giacca era in saldo: i prodotti in saldo si possono cambiare ma non rimborsare."
  },
  {
    id: "VER-0006", argomento: "comprensione del testo", livello: 2,
    testo: "«Nel 2025 la biblioteca ha prestato 12.000 libri, il 20% in più dell'anno precedente. L'aumento è dovuto soprattutto ai nuovi lettori under 18, attirati dalla sezione di fumetti aperta a gennaio.»\n\nSecondo il testo, che cosa ha fatto aumentare i prestiti?",
    opzioni: ["L'apertura di una nuova biblioteca", "La riduzione dei prezzi dei libri", "L'arrivo di nuovi lettori giovani interessati ai fumetti", "L'aumento degli orari di apertura"],
    esatta: 2,
    spiegazione: "Il testo attribuisce l'aumento ai nuovi lettori sotto i 18 anni attirati dalla sezione di fumetti."
  },
  {
    id: "VER-0007", argomento: "comprensione del testo", livello: 3,
    testo: "«Il farmaco va assunto due volte al giorno, a distanza di almeno otto ore, sempre dopo i pasti. Non deve essere preso insieme a latte o latticini, che ne riducono l'assorbimento.»\n\nQuale di questi comportamenti rispetta le istruzioni?",
    opzioni: ["Prenderlo dopo colazione alle 8 e dopo cena alle 20", "Prenderlo dopo pranzo con un bicchiere di latte", "Prenderlo una sola volta al giorno, a digiuno", "Prenderlo alle 8 e alle 12, prima dei pasti"],
    esatta: 0,
    spiegazione: "Dopo colazione alle 8 e dopo cena alle 20 significa due volte, dopo i pasti, a 12 ore di distanza e senza latte: tutte le condizioni sono rispettate."
  },
  {
    id: "VER-0008", argomento: "comprensione del testo", livello: 2,
    testo: "«Anna, Bruno e Carla hanno partecipato a una gara di corsa. Anna non è arrivata prima. Bruno è arrivato dopo Carla. Nessuno è arrivato a pari merito.»\n\nChi ha vinto la gara?",
    opzioni: ["Bruno", "Non si può stabilire", "Carla", "Anna"],
    esatta: 2,
    spiegazione: "Anna non ha vinto; Bruno è arrivato dopo Carla, quindi non ha vinto neanche lui. Resta Carla."
  },
  {
    id: "VER-0009", argomento: "comprensione del testo", livello: 2,
    testo: "«Il nuovo regolamento condominiale vieta di stendere i panni sui balconi che danno sulla strada. È invece permesso stenderli sui balconi interni, verso il cortile, purché non gocciolino sui piani inferiori.»\n\nSecondo il regolamento, è vietato:",
    opzioni: ["stendere i panni sui balconi che danno sulla strada", "stendere i panni asciutti", "stendere i panni sui balconi verso il cortile", "avere balconi verso la strada"],
    esatta: 0,
    spiegazione: "Il divieto riguarda solo i balconi sulla strada; verso il cortile si può, se i panni non gocciolano."
  },
  {
    id: "VER-0010", argomento: "comprensione del testo", livello: 3,
    testo: "«Molti pensano che i pipistrelli siano ciechi. In realtà la maggior parte delle specie vede, anche se di notte si orienta soprattutto con l'ecolocalizzazione: emette suoni acutissimi e ascolta l'eco che rimbalza sugli ostacoli.»\n\nQual è lo scopo principale del testo?",
    opzioni: ["Dimostrare che i pipistrelli sono ciechi", "Descrivere dove vivono i pipistrelli", "Spiegare che cosa mangiano i pipistrelli", "Correggere un'idea sbagliata diffusa sui pipistrelli"],
    esatta: 3,
    spiegazione: "Il testo parte da una convinzione diffusa («molti pensano che...») e la smentisce («in realtà...»)."
  },
  {
    id: "VER-0011", argomento: "comprensione del testo", livello: 2,
    testo: "«Per iscriversi al corso di nuoto serve il certificato medico. I bambini sotto i 6 anni devono essere accompagnati in acqua da un adulto. Chi si iscrive entro il 15 settembre ha uno sconto del 10%.»\n\nLuca ha 8 anni e si iscrive il 10 settembre con il certificato medico. Quale affermazione è vera?",
    opzioni: ["Non può iscriversi perché ha più di 6 anni", "Deve essere accompagnato in acqua da un adulto", "Ha diritto allo sconto e non deve essere accompagnato in acqua", "Non ha diritto allo sconto"],
    esatta: 2,
    spiegazione: "Si iscrive prima del 15 settembre, quindi ha lo sconto; ha più di 6 anni, quindi non serve l'accompagnatore."
  },
  {
    id: "VER-0012", argomento: "comprensione del testo", livello: 3,
    testo: "«Lo smartphone ha cambiato il modo di fotografare: oggi si scattano più foto in un giorno di quante se ne scattassero in un anno con la pellicola. Eppure, paradossalmente, se ne stampano pochissime e molte vanno perse quando si cambia telefono.»\n\nChe cosa vuole sottolineare l'autore con la parola «paradossalmente»?",
    opzioni: ["Che le foto con lo smartphone sono di qualità peggiore", "Che oggi si scattano meno foto di una volta", "Che la pellicola era più economica", "Che nonostante le tantissime foto scattate, poche vengono conservate"],
    esatta: 3,
    spiegazione: "Il paradosso è il contrasto tra la grande quantità di foto scattate e il fatto che se ne conservano pochissime."
  },
  {
    id: "VER-0013", argomento: "comprensione del testo", livello: 2,
    testo: "«Giulia lavora in un ufficio al quinto piano. Ogni mattina, per fare movimento, sale a piedi fino al terzo piano e prende l'ascensore per gli ultimi due. Quando l'ascensore è guasto, fa tutte le scale.»\n\nQuando l'ascensore funziona, quanti piani sale a piedi Giulia ogni mattina?",
    opzioni: ["Tre", "Nessuno", "Due", "Cinque"],
    esatta: 0,
    spiegazione: "Sale a piedi fino al terzo piano e prende l'ascensore per gli ultimi due: a piedi fa tre piani."
  },
  {
    id: "VER-0014", argomento: "comprensione del testo", livello: 3,
    testo: "«Il treno regionale ferma in tutte le stazioni. L'intercity ferma solo nelle città principali. Paolo deve scendere a Borgonuovo, un piccolo paese dove si fermano solo i treni regionali.»\n\nQuale conclusione è corretta?",
    opzioni: ["Paolo deve prendere un treno regionale", "Paolo può prendere qualsiasi treno", "Borgonuovo è una città principale", "Paolo deve prendere l'intercity"],
    esatta: 0,
    spiegazione: "Solo i regionali fermano a Borgonuovo, quindi Paolo deve prendere un regionale."
  },
  {
    id: "VER-0015", argomento: "comprensione del testo", livello: 2,
    testo: "«La ricetta originale prevede burro, ma può essere sostituito con olio extravergine nella stessa quantità divisa per quattro e moltiplicata per tre. Lo zucchero, invece, non va modificato.»\n\nSe la ricetta prevede 100 grammi di burro, quanto olio bisogna usare?",
    opzioni: ["75 grammi", "25 grammi", "100 grammi", "133 grammi"],
    esatta: 0,
    spiegazione: "100 diviso 4 fa 25, moltiplicato per 3 fa 75 grammi: cioè tre quarti della quantità di burro."
  },
  {
    id: "VER-0016", argomento: "comprensione del testo", livello: 3,
    testo: "«Non tutti i funghi che crescono nei boschi sono commestibili: alcuni sono velenosi anche in piccole quantità. Per questo è sempre consigliabile far controllare i funghi raccolti dagli esperti dell'ASL prima di mangiarli.»\n\nQuale affermazione è coerente con il testo?",
    opzioni: ["I funghi velenosi sono pericolosi solo in grandi quantità", "Tutti i funghi dei boschi sono velenosi", "Alcuni funghi dei boschi sono velenosi", "L'ASL raccoglie i funghi nei boschi"],
    esatta: 2,
    spiegazione: "«Non tutti sono commestibili» significa che alcuni non lo sono; il testo aggiunge che alcuni sono velenosi anche in piccole quantità."
  },
  {
    id: "VER-0017", argomento: "comprensione del testo", livello: 2,
    testo: "«Il parcheggio è gratuito per i primi 30 minuti. Dopo, si pagano 2 euro per ogni ora o frazione di ora.»\n\nQuanto paga chi resta nel parcheggio 1 ora e 10 minuti?",
    opzioni: ["2 euro", "3 euro", "Niente", "4 euro"],
    esatta: 0,
    spiegazione: "I primi 30 minuti sono gratis; restano 40 minuti, che sono una frazione di ora, quindi si pagano 2 euro."
  },
  {
    id: "VER-0018", argomento: "istruzioni scritte", livello: 3,
    testo: "«Scrivi la parola LUNA. Sostituisci la seconda lettera con una A. Poi aggiungi alla fine la lettera E.»\n\nQuale sequenza di lettere si ottiene?",
    opzioni: ["LUNAE", "LANEA", "LANAE", "ALUNE"],
    esatta: 2,
    spiegazione: "LUNA con la seconda lettera (U) sostituita da A diventa LANA; aggiungendo E alla fine si ottiene LANAE."
  },
  {
    id: "VER-0019", argomento: "istruzioni scritte", livello: 2,
    testo: "«In una fila ci sono cinque persone. Elena è al centro. Davide è subito alla sua destra. Franco è all'estremità sinistra.»\n\nQuante persone ci sono tra Franco ed Elena?",
    opzioni: ["Tre", "Nessuna", "Una", "Due"],
    esatta: 2,
    spiegazione: "Con cinque persone il centro è il terzo posto. Franco è al primo posto, Elena al terzo: tra loro c'è una persona, al secondo posto."
  },
  {
    id: "VER-0020", argomento: "istruzioni scritte", livello: 2,
    testo: "«Ordina queste parole in ordine alfabetico: mela, mare, molo, miele.»\n\nQuale parola viene per terza?",
    opzioni: ["mela", "mare", "molo", "miele"],
    esatta: 3,
    spiegazione: "L'ordine alfabetico è: mare, mela, miele, molo. La terza è «miele»."
  },
  {
    id: "VER-0021", argomento: "analogie verbali", livello: 1,
    testo: "Completa la proporzione: medico : ospedale = insegnante : ?",
    opzioni: ["libro", "scuola", "alunno", "lavagna"],
    esatta: 1,
    spiegazione: "Il medico lavora in ospedale come l'insegnante lavora a scuola."
  },
  {
    id: "VER-0022", argomento: "analogie verbali", livello: 1,
    testo: "Completa la proporzione: uccello : nido = ape : ?",
    opzioni: ["fiore", "alveare", "sciame", "miele"],
    esatta: 1,
    spiegazione: "Il nido è la casa dell'uccello, l'alveare quella dell'ape."
  },
  {
    id: "VER-0023", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: freddo : caldo = buio : ?",
    opzioni: ["ombra", "scuro", "notte", "luce"],
    esatta: 3,
    spiegazione: "Freddo e caldo sono contrari, come buio e luce."
  },
  {
    id: "VER-0024", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: pittore : pennello = scultore : ?",
    opzioni: ["statua", "tela", "museo", "scalpello"],
    esatta: 3,
    spiegazione: "Il pennello è lo strumento del pittore, lo scalpello quello dello scultore."
  },
  {
    id: "VER-0025", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: piede : scarpa = mano : ?",
    opzioni: ["dito", "braccio", "guanto", "anello"],
    esatta: 2,
    spiegazione: "La scarpa copre e protegge il piede, il guanto la mano."
  },
  {
    id: "VER-0026", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: grano : pane = uva : ?",
    opzioni: ["vino", "acino", "grappolo", "vigna"],
    esatta: 0,
    spiegazione: "Dal grano si ottiene il pane, dall'uva si ottiene il vino."
  },
  {
    id: "VER-0027", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: minuto : ora = giorno : ?",
    opzioni: ["secondo", "calendario", "settimana", "notte"],
    esatta: 2,
    spiegazione: "Il minuto è una parte dell'ora, il giorno è una parte della settimana."
  },
  {
    id: "VER-0028", argomento: "analogie verbali", livello: 3,
    testo: "Completa la proporzione: ? : pecora = muggito : mucca",
    opzioni: ["belato", "ruggito", "nitrito", "latrato"],
    esatta: 0,
    spiegazione: "Il muggito è il verso della mucca, il belato quello della pecora. Il nitrito è del cavallo, il ruggito del leone, il latrato del cane."
  },
  {
    id: "VER-0029", argomento: "analogie verbali", livello: 3,
    testo: "Completa la proporzione: giudice : sentenza = medico : ?",
    opzioni: ["paziente", "ospedale", "diagnosi", "malattia"],
    esatta: 2,
    spiegazione: "Il giudice emette una sentenza dopo aver valutato il caso, il medico formula una diagnosi."
  },
  {
    id: "VER-0030", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: lento : veloce = timido : ?",
    opzioni: ["calmo", "riservato", "sfacciato", "pauroso"],
    esatta: 2,
    spiegazione: "Lento e veloce sono contrari; il contrario di timido è sfacciato. Riservato è quasi un sinonimo."
  },
  {
    id: "VER-0031", argomento: "analogie verbali", livello: 3,
    testo: "Completa la proporzione: libro : capitolo = edificio : ?",
    opzioni: ["città", "architetto", "mattone", "piano"],
    esatta: 3,
    spiegazione: "Il libro è diviso in capitoli, l'edificio in piani. Il mattone è il materiale, non una suddivisione."
  },
  {
    id: "VER-0032", argomento: "analogie verbali", livello: 2,
    testo: "Completa la proporzione: autore : romanzo = compositore : ?",
    opzioni: ["strumento", "direttore", "orchestra", "sinfonia"],
    esatta: 3,
    spiegazione: "L'autore scrive un romanzo, il compositore scrive una sinfonia."
  },
  {
    id: "VER-0033", argomento: "parola estranea", livello: 1,
    testo: "Quale parola NON appartiene al gruppo? Rosa, tulipano, margherita, quercia",
    opzioni: ["tulipano", "quercia", "rosa", "margherita"],
    esatta: 1,
    spiegazione: "Rosa, tulipano e margherita sono fiori; la quercia è un albero."
  },
  {
    id: "VER-0034", argomento: "parola estranea", livello: 2,
    testo: "Quale parola NON appartiene al gruppo? Violino, chitarra, arpa, tromba",
    opzioni: ["chitarra", "arpa", "tromba", "violino"],
    esatta: 2,
    spiegazione: "Violino, chitarra e arpa sono strumenti a corda; la tromba è uno strumento a fiato."
  },
  {
    id: "VER-0035", argomento: "parola estranea", livello: 2,
    testo: "Quale parola NON appartiene al gruppo? Allegro, felice, contento, triste",
    opzioni: ["felice", "contento", "allegro", "triste"],
    esatta: 3,
    spiegazione: "Allegro, felice e contento hanno significato simile; triste è il contrario."
  },
  {
    id: "VER-0036", argomento: "parola estranea", livello: 3,
    testo: "Quale parola NON appartiene al gruppo? Correre, saltare, nuotare, velocità",
    opzioni: ["nuotare", "velocità", "saltare", "correre"],
    esatta: 1,
    spiegazione: "Correre, saltare e nuotare sono verbi; velocità è un nome."
  },
  {
    id: "VER-0037", argomento: "parola estranea", livello: 2,
    testo: "Quale parola NON appartiene al gruppo? Po, Tevere, Garda, Arno",
    opzioni: ["Arno", "Tevere", "Garda", "Po"],
    esatta: 2,
    spiegazione: "Po, Tevere e Arno sono fiumi; il Garda è un lago."
  },
  {
    id: "VER-0038", argomento: "relazioni tra parole", livello: 2,
    testo: "Quale parola è più generale e comprende tutte le altre?",
    opzioni: ["automobile", "camion", "veicolo", "motocicletta"],
    esatta: 2,
    spiegazione: "Automobile, camion e motocicletta sono tutti tipi di veicolo."
  },
  {
    id: "VER-0039", argomento: "relazioni tra parole", livello: 2,
    testo: "Quale coppia di parole ha la stessa relazione di «ago : sarto»?",
    opzioni: ["paziente : medico", "strada : automobile", "martello : falegname", "pane : forno"],
    esatta: 2,
    spiegazione: "L'ago è uno strumento di lavoro del sarto, come il martello lo è del falegname."
  },
  {
    id: "VER-0040", argomento: "relazioni tra parole", livello: 3,
    testo: "Quale coppia di parole ha la stessa relazione di «causa : effetto»?",
    opzioni: ["pioggia : bagnato", "mare : spiaggia", "scuola : alunno", "sole : luna"],
    esatta: 0,
    spiegazione: "La pioggia è la causa e il bagnato è l'effetto che produce."
  },
  {
    id: "VER-0041", argomento: "completamento di frasi", livello: 2,
    testo: "Completa la frase con il connettivo più adatto: «Ha studiato moltissimo, ___ non ha superato l'esame.»",
    opzioni: ["quindi", "perché", "infatti", "eppure"],
    esatta: 3,
    spiegazione: "C'è un contrasto tra lo studio e il risultato: serve un connettivo avversativo come «eppure» (o «ma», «tuttavia»)."
  },
  {
    id: "VER-0042", argomento: "completamento di frasi", livello: 2,
    testo: "Completa la frase con il connettivo più adatto: «Pioveva forte, ___ abbiamo rimandato la gita.»",
    opzioni: ["benché", "perciò", "anche se", "sebbene"],
    esatta: 1,
    spiegazione: "La pioggia è la causa della decisione: serve un connettivo conclusivo come «perciò» o «quindi»."
  },
  {
    id: "VER-0043", argomento: "completamento di frasi", livello: 2,
    testo: "Completa la frase: «___ fosse stanco, ha continuato a lavorare fino a tardi.»",
    opzioni: ["Poiché", "Siccome", "Sebbene", "Dato che"],
    esatta: 2,
    spiegazione: "«Sebbene» introduce una concessiva: nonostante la stanchezza, ha continuato. Gli altri connettivi sono causali e vogliono l'indicativo."
  },
  {
    id: "VER-0044", argomento: "completamento di frasi", livello: 3,
    testo: "Quale parola completa meglio la frase? «Il testimone fu molto ___: raccontò ogni dettaglio senza nascondere nulla.»",
    opzioni: ["evasivo", "esauriente", "reticente", "sbrigativo"],
    esatta: 1,
    spiegazione: "Chi racconta ogni dettaglio è esauriente, completo. Reticente ed evasivo significano il contrario, sbrigativo indica fretta."
  },
  {
    id: "VER-0045", argomento: "completamento di frasi", livello: 2,
    testo: "Quale parola completa meglio la frase? «Dopo la lunga siccità, la pioggia fu accolta con ___ dagli agricoltori.»",
    opzioni: ["rammarico", "timore", "sollievo", "indifferenza"],
    esatta: 2,
    spiegazione: "Dopo un lungo periodo senza pioggia, gli agricoltori la accolgono con sollievo."
  },
  {
    id: "VER-0046", argomento: "deduzioni", livello: 2,
    testo: "Tutti i carabinieri della stazione hanno superato il corso di primo soccorso. Andrea è un carabiniere della stazione. Quale conclusione è certa?",
    opzioni: ["Andrea non lavora in quella stazione", "Andrea insegna primo soccorso", "Solo Andrea ha superato il corso", "Andrea ha superato il corso di primo soccorso"],
    esatta: 3,
    spiegazione: "Se tutti i carabinieri della stazione hanno superato il corso e Andrea è uno di loro, anche lui l'ha superato."
  },
  {
    id: "VER-0047", argomento: "deduzioni", livello: 3,
    testo: "«Se domani piove, la partita sarà rinviata.» Domani la partita non viene rinviata. Che cosa si può concludere con certezza?",
    opzioni: ["Non si può dire nulla", "Domani non è piovuto", "La partita è stata annullata", "Domani è piovuto"],
    esatta: 1,
    spiegazione: "Se la pioggia comporta sempre il rinvio e il rinvio non c'è stato, allora non può essere piovuto."
  },
  {
    id: "VER-0048", argomento: "deduzioni", livello: 3,
    testo: "«Nessun rettile ha le piume. Il serpente è un rettile.» Quale conclusione è corretta?",
    opzioni: ["Alcuni serpenti hanno le piume", "Il serpente è un uccello", "Tutti gli animali senza piume sono rettili", "Il serpente non ha le piume"],
    esatta: 3,
    spiegazione: "Se nessun rettile ha le piume e il serpente è un rettile, il serpente non ha le piume."
  },
  {
    id: "VER-0049", argomento: "deduzioni", livello: 3,
    testo: "«Alcuni studenti del corso parlano inglese. Tutti gli studenti del corso sono maggiorenni.» Quale conclusione è certa?",
    opzioni: ["Tutti i maggiorenni parlano inglese", "Tutti quelli che parlano inglese sono studenti del corso", "Nessuno studente parla francese", "Alcuni maggiorenni parlano inglese"],
    esatta: 3,
    spiegazione: "Gli studenti che parlano inglese sono anche maggiorenni (lo sono tutti), quindi almeno alcuni maggiorenni parlano inglese."
  },
  {
    id: "VER-0050", argomento: "comprensione del testo", livello: 2,
    testo: "«La pattuglia è partita dalla caserma alle 14:00. Ha impiegato 20 minuti per raggiungere il luogo della segnalazione, dove è rimasta un'ora e mezza. Poi è rientrata in caserma, impiegando lo stesso tempo dell'andata.»\n\nA che ora è rientrata in caserma la pattuglia?",
    opzioni: ["16:30", "15:50", "15:30", "16:10"],
    esatta: 3,
    spiegazione: "14:00 + 20 minuti = 14:20; più un'ora e mezza = 15:50; più 20 minuti di ritorno = 16:10."
  }

]);
