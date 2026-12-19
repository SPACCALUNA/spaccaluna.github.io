/* DOMANDE — Logica e matematica
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'LOG-0001',            // unico e per sempre: prefisso LOG + numero progressivo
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
SPC.domande('logica', [

  // ===== Blocco 1 (LOG-0001 – LOG-0050) =====
  {
    id: "LOG-0001", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 3, 7, 11, 15, …",
    opzioni: ["21", "17", "18", "19"],
    esatta: 3,
    spiegazione: "Ogni numero aumenta di 4: 15 + 4 = 19."
  },
  {
    id: "LOG-0002", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 2, 6, 18, 54, …",
    opzioni: ["216", "108", "156", "162"],
    esatta: 3,
    spiegazione: "Ogni numero è il triplo del precedente: 54 × 3 = 162."
  },
  {
    id: "LOG-0003", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 1, 4, 9, 16, 25, …",
    opzioni: ["30", "36", "35", "49"],
    esatta: 1,
    spiegazione: "Sono i quadrati dei numeri naturali: 1², 2², 3², 4², 5², quindi 6² = 36."
  },
  {
    id: "LOG-0004", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 5, 8, 13, 20, 29, …",
    opzioni: ["41", "38", "40", "36"],
    esatta: 2,
    spiegazione: "Le differenze crescono di 2: +3, +5, +7, +9, poi +11. Quindi 29 + 11 = 40."
  },
  {
    id: "LOG-0005", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 1, 1, 2, 3, 5, 8, …",
    opzioni: ["13", "12", "16", "11"],
    esatta: 0,
    spiegazione: "Ogni numero è la somma dei due precedenti (successione di Fibonacci): 5 + 8 = 13."
  },
  {
    id: "LOG-0006", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 100, 95, 85, 70, 50, …",
    opzioni: ["35", "30", "20", "25"],
    esatta: 3,
    spiegazione: "Si sottrae ogni volta 5 in più: −5, −10, −15, −20, poi −25. Quindi 50 − 25 = 25."
  },
  {
    id: "LOG-0007", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 2, 3, 5, 7, 11, 13, …",
    opzioni: ["16", "15", "17", "19"],
    esatta: 2,
    spiegazione: "Sono i numeri primi in ordine: dopo 13 viene 17 (15 e 16 non sono primi)."
  },
  {
    id: "LOG-0008", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 4, 9, 7, 12, 10, 15, …",
    opzioni: ["12", "13", "20", "18"],
    esatta: 1,
    spiegazione: "Si alternano +5 e −2: 4 +5 = 9, −2 = 7, +5 = 12, −2 = 10, +5 = 15, −2 = 13."
  },
  {
    id: "LOG-0009", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 2, 6, 24, 120, …",
    opzioni: ["720", "840", "600", "240"],
    esatta: 0,
    spiegazione: "Si moltiplica per 2, 3, 4, 5 e poi per 6: 120 × 6 = 720."
  },
  {
    id: "LOG-0010", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 81, 27, 9, 3, …",
    opzioni: ["1/9", "0", "1", "2"],
    esatta: 2,
    spiegazione: "Ogni numero è un terzo del precedente: 3 : 3 = 1."
  },
  {
    id: "LOG-0011", argomento: "serie di lettere", livello: 1,
    testo: "Completa la serie (alfabeto italiano): A, C, E, G, …",
    opzioni: ["L", "I", "H", "M"],
    esatta: 1,
    spiegazione: "Si salta una lettera ogni volta: A (b) C (d) E (f) G (h) I."
  },
  {
    id: "LOG-0012", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): B, E, H, M, …",
    opzioni: ["P", "Q", "O", "N"],
    esatta: 0,
    spiegazione: "Si avanza di 3 posizioni: B(2), E(5), H(8), M(11), quindi P(14). Nell'alfabeto italiano dopo I viene L, poi M, N, O, P."
  },
  {
    id: "LOG-0013", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): Z, U, S, Q, …",
    opzioni: ["P", "N", "M", "O"],
    esatta: 3,
    spiegazione: "Si torna indietro di 2 posizioni: Z(21), U(19), S(17), Q(15), quindi O(13). Nell'alfabeto italiano non ci sono W, X, Y, J, K."
  },
  {
    id: "LOG-0014", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 20% di 150?",
    opzioni: ["30", "15", "20", "35"],
    esatta: 0,
    spiegazione: "150 × 20 : 100 = 30."
  },
  {
    id: "LOG-0015", argomento: "percentuali", livello: 1,
    testo: "Un articolo costa 80 € ed è scontato del 25%. Quanto si paga?",
    opzioni: ["75 €", "65 €", "55 €", "60 €"],
    esatta: 3,
    spiegazione: "Lo sconto è 80 × 25 : 100 = 20 €, quindi 80 − 20 = 60 €."
  },
  {
    id: "LOG-0016", argomento: "percentuali", livello: 2,
    testo: "Un prezzo aumenta del 10% e poi diminuisce del 10%. Rispetto al prezzo iniziale, quello finale:",
    opzioni: ["è uguale", "è diminuito dell'1%", "è aumentato dell'1%", "è diminuito del 2%"],
    esatta: 1,
    spiegazione: "Con 100 €: +10% = 110 €, poi −10% di 110 = 11 €, quindi 99 €. Il prezzo finale è più basso dell'1%."
  },
  {
    id: "LOG-0017", argomento: "proporzioni", livello: 1,
    testo: "Trova x nella proporzione 3 : 12 = 5 : x",
    opzioni: ["18", "20", "24", "15"],
    esatta: 1,
    spiegazione: "Prodotto dei medi uguale al prodotto degli estremi: 3 × x = 12 × 5 = 60, quindi x = 20."
  },
  {
    id: "LOG-0018", argomento: "proporzioni", livello: 1,
    testo: "4 operai finiscono un lavoro in 6 giorni. Lavorando allo stesso ritmo, quanti giorni impiegano 8 operai?",
    opzioni: ["2", "12", "4", "3"],
    esatta: 3,
    spiegazione: "È una proporzione inversa: il doppio degli operai impiega la metà del tempo. 4 × 6 = 24 giorni di lavoro, 24 : 8 = 3 giorni."
  },
  {
    id: "LOG-0019", argomento: "proporzioni", livello: 1,
    testo: "6 quaderni costano 9 €. Quanto costano 10 quaderni uguali?",
    opzioni: ["18 €", "13,50 €", "14 €", "15 €"],
    esatta: 3,
    spiegazione: "Un quaderno costa 9 : 6 = 1,50 €, quindi 10 quaderni costano 15 €."
  },
  {
    id: "LOG-0020", argomento: "percentuali", livello: 1,
    testo: "In una classe di 25 studenti il 40% sono femmine. Quanti sono i maschi?",
    opzioni: ["16", "12", "15", "10"],
    esatta: 2,
    spiegazione: "Le femmine sono 25 × 40 : 100 = 10, quindi i maschi sono 25 − 10 = 15."
  },
  {
    id: "LOG-0021", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 15% di 240?",
    opzioni: ["32", "36", "24", "40"],
    esatta: 1,
    spiegazione: "Il 10% di 240 è 24 e il 5% è 12: 24 + 12 = 36."
  },
  {
    id: "LOG-0022", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 2x − 7 = 11",
    opzioni: ["x = 2", "x = 18", "x = 8", "x = 9"],
    esatta: 3,
    spiegazione: "2x = 11 + 7 = 18, quindi x = 18 : 2 = 9."
  },
  {
    id: "LOG-0023", argomento: "frazioni", livello: 1,
    testo: "Quanto fa 3/4 + 1/8?",
    opzioni: ["7/8", "1", "5/8", "4/12"],
    esatta: 0,
    spiegazione: "Si porta tutto in ottavi: 3/4 = 6/8, e 6/8 + 1/8 = 7/8."
  },
  {
    id: "LOG-0024", argomento: "potenze", livello: 1,
    testo: "Quanto vale 2 elevato alla quinta (2⁵)?",
    opzioni: ["10", "25", "64", "32"],
    esatta: 3,
    spiegazione: "2 × 2 × 2 × 2 × 2 = 32."
  },
  {
    id: "LOG-0025", argomento: "calcolo", livello: 1,
    testo: "Qual è la media aritmetica di 4, 8, 15 e 21?",
    opzioni: ["15", "11", "13", "12"],
    esatta: 3,
    spiegazione: "La somma è 4 + 8 + 15 + 21 = 48, divisa per 4 numeri fa 12."
  },
  {
    id: "LOG-0026", argomento: "calcolo", livello: 2,
    testo: "Quanto fa 0,25 × 0,4?",
    opzioni: ["0,1", "1", "0,65", "0,01"],
    esatta: 0,
    spiegazione: "0,25 × 0,4 = 25 × 4 : 1000 = 100 : 1000 = 0,1. (0,65 è la somma, non il prodotto.)"
  },
  {
    id: "LOG-0027", argomento: "equazioni", livello: 2,
    testo: "La somma di due numeri è 30 e la loro differenza è 6. Qual è il numero maggiore?",
    opzioni: ["18", "24", "12", "16"],
    esatta: 0,
    spiegazione: "Maggiore = (somma + differenza) : 2 = (30 + 6) : 2 = 18. Il minore è 12."
  },
  {
    id: "LOG-0028", argomento: "divisibilità", livello: 2,
    testo: "Qual è il massimo comune divisore (MCD) di 36 e 48?",
    opzioni: ["12", "24", "144", "6"],
    esatta: 0,
    spiegazione: "36 = 2² × 3², 48 = 2⁴ × 3. I fattori comuni con l'esponente più basso: 2² × 3 = 12. (144 è il minimo comune multiplo.)"
  },
  {
    id: "LOG-0029", argomento: "divisibilità", livello: 1,
    testo: "Qual è il minimo comune multiplo (mcm) di 6 e 8?",
    opzioni: ["24", "2", "14", "48"],
    esatta: 0,
    spiegazione: "6 = 2 × 3, 8 = 2³. Fattori comuni e non comuni con l'esponente più alto: 2³ × 3 = 24."
  },
  {
    id: "LOG-0030", argomento: "problemi", livello: 2,
    testo: "Un'auto percorre 180 km in 2 ore e 15 minuti. Qual è la sua velocità media?",
    opzioni: ["85 km/h", "80 km/h", "75 km/h", "90 km/h"],
    esatta: 1,
    spiegazione: "2 ore e 15 minuti sono 2,25 ore. 180 : 2,25 = 80 km/h."
  },
  {
    id: "LOG-0031", argomento: "problemi", livello: 3,
    testo: "Marco ha il triplo degli anni di Luca. Tra 10 anni Marco avrà il doppio degli anni di Luca. Quanti anni ha Luca oggi?",
    opzioni: ["10", "5", "15", "20"],
    esatta: 0,
    spiegazione: "Se Luca ha L anni: 3L + 10 = 2 × (L + 10), quindi 3L + 10 = 2L + 20 e L = 10. Marco ne ha 30: tra 10 anni 40 e 20."
  },
  {
    id: "LOG-0032", argomento: "problemi", livello: 1,
    testo: "In un cesto ci sono 24 frutti tra mele e pere. Le mele sono il doppio delle pere. Quante sono le mele?",
    opzioni: ["12", "18", "16", "8"],
    esatta: 2,
    spiegazione: "Pere = P, mele = 2P: 3P = 24, quindi P = 8 e le mele sono 16."
  },
  {
    id: "LOG-0033", argomento: "problemi", livello: 1,
    testo: "Che angolo formano le lancette di un orologio alle ore 3:00?",
    opzioni: ["45°", "60°", "90°", "180°"],
    esatta: 2,
    spiegazione: "Il quadrante è diviso in 12 ore da 30° ciascuna: tra il 12 e il 3 ci sono 3 × 30° = 90°."
  },
  {
    id: "LOG-0034", argomento: "calendario", livello: 2,
    testo: "Oggi è mercoledì. Che giorno della settimana sarà tra 100 giorni?",
    opzioni: ["Venerdì", "Lunedì", "Giovedì", "Sabato"],
    esatta: 0,
    spiegazione: "100 giorni sono 14 settimane complete (98 giorni) più 2 giorni: mercoledì + 2 = venerdì."
  },
  {
    id: "LOG-0035", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 3 ore, un altro in 6 ore. Aperti insieme, in quanto tempo la riempiono?",
    opzioni: ["2 ore", "3 ore", "1 ora e 30 minuti", "4 ore e 30 minuti"],
    esatta: 0,
    spiegazione: "In un'ora il primo riempie 1/3 della vasca e il secondo 1/6: insieme 1/3 + 1/6 = 1/2 all'ora, quindi servono 2 ore."
  },
  {
    id: "LOG-0036", argomento: "probabilità", livello: 1,
    testo: "Si lancia un dado a sei facce. Qual è la probabilità di ottenere un numero pari?",
    opzioni: ["1/3", "1/2", "1/6", "2/3"],
    esatta: 1,
    spiegazione: "I numeri pari sono 3 (2, 4, 6) su 6 possibili: 3/6 = 1/2."
  },
  {
    id: "LOG-0037", argomento: "probabilità", livello: 2,
    testo: "Da un mazzo di 40 carte napoletane (4 semi da 10 carte) si estrae una carta. Qual è la probabilità che sia un asso?",
    opzioni: ["1/10", "1/4", "1/13", "1/40"],
    esatta: 0,
    spiegazione: "Gli assi sono 4 su 40 carte: 4/40 = 1/10."
  },
  {
    id: "LOG-0038", argomento: "combinatoria", livello: 2,
    testo: "In quanti modi diversi si possono mettere in fila 4 libri diversi su uno scaffale?",
    opzioni: ["4", "24", "16", "12"],
    esatta: 1,
    spiegazione: "Per il primo posto ci sono 4 scelte, poi 3, 2, 1: 4 × 3 × 2 × 1 = 24."
  },
  {
    id: "LOG-0039", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Tutti i gatti sono felini. Alcuni felini sono neri.» Quale conclusione è corretta?",
    opzioni: ["Alcuni gatti sono neri", "Dalle premesse non si può dedurre che alcuni gatti siano neri", "Tutti i felini sono gatti", "Tutti i gatti sono neri"],
    esatta: 1,
    spiegazione: "I felini neri potrebbero essere tutti non gatti (per esempio pantere): le premesse non dicono nulla sul colore dei gatti."
  },
  {
    id: "LOG-0040", argomento: "ragionamento deduttivo", livello: 1,
    testo: "«Tutti i medici sono laureati. Paolo è un medico.» Quale affermazione è sicuramente vera?",
    opzioni: ["Paolo non è laureato", "Paolo è laureato", "Alcuni laureati non sono medici", "Tutti i laureati sono medici"],
    esatta: 1,
    spiegazione: "Paolo fa parte dei medici e tutti i medici sono laureati, quindi Paolo è laureato. Le altre affermazioni non si possono ricavare dalle premesse."
  },
  {
    id: "LOG-0041", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Se piove, la strada è bagnata.» Sappiamo che la strada non è bagnata. Cosa si può concludere?",
    opzioni: ["Piove", "Non si può concludere nulla", "Non piove", "C'è il sole"],
    esatta: 2,
    spiegazione: "Se piovesse, la strada sarebbe bagnata. Siccome non è bagnata, non può piovere. Che ci sia il sole invece non si può dire."
  },
  {
    id: "LOG-0042", argomento: "negazioni", livello: 2,
    testo: "Qual è la negazione di «Tutti gli studenti hanno superato l'esame»?",
    opzioni: ["Almeno uno studente non ha superato l'esame", "Nessuno studente ha superato l'esame", "Tutti gli studenti non hanno superato l'esame", "Alcuni studenti hanno superato l'esame"],
    esatta: 0,
    spiegazione: "Per rendere falso «tutti», basta un solo studente che non l'ha superato. «Nessuno» è troppo forte."
  },
  {
    id: "LOG-0043", argomento: "negazioni", livello: 2,
    testo: "Qual è la negazione di «Alcuni cani abbaiano»?",
    opzioni: ["Nessun cane abbaia", "Non tutti i cani abbaiano", "Tutti i cani abbaiano", "Alcuni cani non abbaiano"],
    esatta: 0,
    spiegazione: "«Alcuni cani abbaiano» significa che almeno un cane abbaia. È falsa solo se nessun cane abbaia."
  },
  {
    id: "LOG-0044", argomento: "ordinamenti", livello: 1,
    testo: "Anna è più alta di Bruno. Carla è più bassa di Bruno. Dario è più alto di Anna. Chi è il più basso?",
    opzioni: ["Carla", "Dario", "Anna", "Bruno"],
    esatta: 0,
    spiegazione: "Dall'alto in basso: Dario, Anna, Bruno, Carla."
  },
  {
    id: "LOG-0045", argomento: "ordinamenti", livello: 1,
    testo: "Luca arriva prima di Marco, Marco arriva prima di Nicola e Ugo arriva dopo Nicola. Chi arriva terzo?",
    opzioni: ["Nicola", "Marco", "Luca", "Ugo"],
    esatta: 0,
    spiegazione: "L'ordine di arrivo è Luca, Marco, Nicola, Ugo: il terzo è Nicola."
  },
  {
    id: "LOG-0046", argomento: "analogie verbali", livello: 1,
    testo: "Medico : ospedale = insegnante : ?",
    opzioni: ["alunno", "libro", "scuola", "lavagna"],
    esatta: 2,
    spiegazione: "È la relazione tra chi lavora e il luogo di lavoro: il medico lavora in ospedale, l'insegnante a scuola."
  },
  {
    id: "LOG-0047", argomento: "analogie verbali", livello: 2,
    testo: "Libro : capitolo = ? : strofa",
    opzioni: ["rima", "verso", "poeta", "poesia"],
    esatta: 3,
    spiegazione: "Il capitolo è una parte del libro, la strofa è una parte della poesia."
  },
  {
    id: "LOG-0048", argomento: "analogie verbali", livello: 1,
    testo: "Caldo : freddo = ? : basso",
    opzioni: ["piccolo", "profondo", "alto", "sotto"],
    esatta: 2,
    spiegazione: "Sono coppie di contrari: il contrario di caldo è freddo, il contrario di basso è alto."
  },
  {
    id: "LOG-0049", argomento: "insiemi", livello: 3,
    testo: "In un gruppo di 30 persone, 18 parlano inglese, 15 parlano francese e 5 non parlano nessuna delle due lingue. Quante persone parlano entrambe le lingue?",
    opzioni: ["3", "10", "8", "13"],
    esatta: 2,
    spiegazione: "Chi parla almeno una lingua: 30 − 5 = 25. Sommando 18 + 15 = 33 si contano due volte quelli che parlano entrambe: 33 − 25 = 8."
  },
  {
    id: "LOG-0050", argomento: "intruso", livello: 1,
    testo: "Quale numero non appartiene al gruppo? 4, 9, 16, 20, 25",
    opzioni: ["16", "25", "9", "20"],
    esatta: 3,
    spiegazione: "4, 9, 16 e 25 sono quadrati perfetti (2², 3², 4², 5²); 20 non lo è."
  },

  // ===== Blocco 2 (LOG-0051 – LOG-0100) =====
  {
    id: "LOG-0051", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 2, 5, 11, 23, 47, …",
    opzioni: ["94", "96", "95", "71"],
    esatta: 2,
    spiegazione: "Ogni numero è il doppio del precedente più 1: 47 × 2 + 1 = 95."
  },
  {
    id: "LOG-0052", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 3, 4, 7, 11, 18, 29, …",
    opzioni: ["47", "58", "40", "45"],
    esatta: 0,
    spiegazione: "Ogni numero è la somma dei due precedenti: 18 + 29 = 47."
  },
  {
    id: "LOG-0053", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 8, 27, 64, …",
    opzioni: ["216", "125", "81", "100"],
    esatta: 1,
    spiegazione: "Sono i cubi dei numeri naturali: 1³, 2³, 3³, 4³, quindi 5³ = 125."
  },
  {
    id: "LOG-0054", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 2, 4, 3, 9, 4, 16, 5, …",
    opzioni: ["25", "20", "36", "6"],
    esatta: 0,
    spiegazione: "La serie va a coppie: un numero e il suo quadrato (2 e 4, 3 e 9, 4 e 16). Dopo 5 viene 5² = 25."
  },
  {
    id: "LOG-0055", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 7, 14, 11, 22, 19, 38, …",
    opzioni: ["76", "33", "41", "35"],
    esatta: 3,
    spiegazione: "Si alternano «× 2» e «− 3»: 7 × 2 = 14, − 3 = 11, × 2 = 22, − 3 = 19, × 2 = 38, − 3 = 35."
  },
  {
    id: "LOG-0056", argomento: "serie di lettere", livello: 3,
    testo: "Completa la serie (alfabeto italiano): A, B, D, G, …",
    opzioni: ["I", "N", "M", "L"],
    esatta: 2,
    spiegazione: "Si avanza di 1, 2, 3 e poi 4 posizioni: A(1), B(2), D(4), G(7), quindi la lettera numero 11, cioè M (dopo I viene L, poi M)."
  },
  {
    id: "LOG-0057", argomento: "percentuali", livello: 2,
    testo: "Uno stipendio di 1.500 € aumenta dell'8%. Quanto diventa?",
    opzioni: ["1.650 €", "1.620 €", "1.580 €", "1.608 €"],
    esatta: 1,
    spiegazione: "L'8% di 1.500 è 120 €, quindi 1.500 + 120 = 1.620 €."
  },
  {
    id: "LOG-0058", argomento: "percentuali", livello: 2,
    testo: "Con uno sconto del 20% un paio di scarpe costa 64 €. Qual era il prezzo pieno?",
    opzioni: ["76,80 €", "80 €", "72 €", "84 €"],
    esatta: 1,
    spiegazione: "64 € è l'80% del prezzo pieno: 64 : 0,8 = 80 €. Attenzione: aggiungere il 20% a 64 (76,80 €) è sbagliato, perché lo sconto si calcola sul prezzo pieno."
  },
  {
    id: "LOG-0059", argomento: "percentuali", livello: 2,
    testo: "Un prezzo viene scontato del 20% e poi di un ulteriore 10% sul prezzo già scontato. Qual è lo sconto totale?",
    opzioni: ["28%", "30%", "25%", "32%"],
    esatta: 0,
    spiegazione: "Con 100 €: −20% = 80 €, poi −10% di 80 = 8 €, quindi 72 €. Lo sconto totale è 28%, non 30%."
  },
  {
    id: "LOG-0060", argomento: "percentuali", livello: 2,
    testo: "30 è il 40% di quale numero?",
    opzioni: ["70", "120", "12", "75"],
    esatta: 3,
    spiegazione: "Se il 40% vale 30, l'1% vale 30 : 40 = 0,75 e il 100% vale 75."
  },
  {
    id: "LOG-0061", argomento: "percentuali", livello: 2,
    testo: "Gli abitanti di un paese passano da 2.000 a 2.500. Di quanto sono aumentati in percentuale?",
    opzioni: ["25%", "50%", "20%", "2,5%"],
    esatta: 0,
    spiegazione: "L'aumento è di 500 abitanti. 500 : 2.000 = 0,25, cioè il 25%. (Il 20% sarebbe 500 : 2.500, ma la percentuale si calcola sul valore di partenza.)"
  },
  {
    id: "LOG-0062", argomento: "problemi", livello: 1,
    testo: "Un treno parte alle 9:40 e il viaggio dura 2 ore e 35 minuti. A che ora arriva?",
    opzioni: ["11:15", "12:15", "12:25", "12:05"],
    esatta: 1,
    spiegazione: "9:40 + 2 ore = 11:40. Poi 11:40 + 35 minuti = 12:15."
  },
  {
    id: "LOG-0063", argomento: "problemi", livello: 1,
    testo: "Un'auto consuma 6 litri di benzina ogni 100 km. Quanti litri servono per 450 km?",
    opzioni: ["30", "27", "25", "24"],
    esatta: 1,
    spiegazione: "450 km sono 4,5 volte 100 km: 6 × 4,5 = 27 litri."
  },
  {
    id: "LOG-0064", argomento: "problemi", livello: 2,
    testo: "La somma di tre numeri interi consecutivi è 72. Qual è il più grande?",
    opzioni: ["23", "24", "25", "26"],
    esatta: 2,
    spiegazione: "Il numero di mezzo è 72 : 3 = 24, quindi i numeri sono 23, 24 e 25."
  },
  {
    id: "LOG-0065", argomento: "problemi", livello: 3,
    testo: "Un padre ha 40 anni e il figlio 12. Tra quanti anni il padre avrà il doppio dell'età del figlio?",
    opzioni: ["8", "16", "14", "20"],
    esatta: 1,
    spiegazione: "40 + x = 2 × (12 + x), quindi 40 + x = 24 + 2x e x = 16. Tra 16 anni avranno 56 e 28 anni."
  },
  {
    id: "LOG-0066", argomento: "geometria", livello: 3,
    testo: "Un rettangolo ha il perimetro di 30 cm e la base doppia dell'altezza. Qual è la sua area?",
    opzioni: ["50 cm²", "45 cm²", "60 cm²", "30 cm²"],
    esatta: 0,
    spiegazione: "Con altezza h e base 2h: il perimetro è 2 × (2h + h) = 6h = 30, quindi h = 5 cm e la base è 10 cm. Area = 10 × 5 = 50 cm²."
  },
  {
    id: "LOG-0067", argomento: "problemi", livello: 3,
    testo: "In un salvadanaio ci sono 20 monete, alcune da 2 € e altre da 50 centesimi, per un totale di 25 €. Quante sono le monete da 2 €?",
    opzioni: ["10", "5", "12", "8"],
    esatta: 0,
    spiegazione: "Se le monete da 2 € sono x: 2x + 0,5 × (20 − x) = 25, cioè 1,5x + 10 = 25 e x = 10. Prova: 10 × 2 € + 10 × 0,50 € = 25 €."
  },
  {
    id: "LOG-0068", argomento: "problemi", livello: 3,
    testo: "Anna fa un lavoro da sola in 4 ore, Bruno lo fa da solo in 12 ore. Lavorando insieme, in quanto tempo lo finiscono?",
    opzioni: ["6 ore", "3 ore", "2 ore", "8 ore"],
    esatta: 1,
    spiegazione: "In un'ora Anna fa 1/4 del lavoro e Bruno 1/12: insieme 3/12 + 1/12 = 4/12 = 1/3 all'ora. Servono 3 ore."
  },
  {
    id: "LOG-0069", argomento: "problemi", livello: 2,
    testo: "5 penne e 3 matite costano in tutto 9 €. Una penna costa 1,20 €. Quanto costa una matita?",
    opzioni: ["1,50 €", "1,20 €", "0,80 €", "1 €"],
    esatta: 3,
    spiegazione: "Le 5 penne costano 5 × 1,20 = 6 €. Per le 3 matite restano 3 €, quindi una matita costa 1 €."
  },
  {
    id: "LOG-0070", argomento: "problemi", livello: 1,
    testo: "Maria sale 3 gradini ogni 2 secondi. Quanto impiega per salire una scala di 45 gradini?",
    opzioni: ["30 secondi", "45 secondi", "22 secondi e mezzo", "15 secondi"],
    esatta: 0,
    spiegazione: "45 gradini sono 15 gruppi da 3 gradini, e ogni gruppo richiede 2 secondi: 15 × 2 = 30 secondi."
  },
  {
    id: "LOG-0071", argomento: "combinatoria", livello: 3,
    testo: "In un torneo partecipano 8 squadre e ognuna gioca contro tutte le altre una sola volta. Quante partite si giocano?",
    opzioni: ["28", "16", "56", "64"],
    esatta: 0,
    spiegazione: "Ogni squadra gioca 7 partite: 8 × 7 = 56, ma così ogni partita è contata due volte (A-B e B-A). Quindi 56 : 2 = 28."
  },
  {
    id: "LOG-0072", argomento: "percentuali", livello: 2,
    testo: "Un negoziante compra un oggetto a 40 € e lo rivende a 50 €. Qual è il guadagno in percentuale sul prezzo d'acquisto?",
    opzioni: ["25%", "50%", "10%", "20%"],
    esatta: 0,
    spiegazione: "Il guadagno è 10 €. 10 : 40 = 0,25, cioè il 25% del prezzo d'acquisto."
  },
  {
    id: "LOG-0073", argomento: "problemi", livello: 2,
    testo: "Un serbatoio da 200 litri è pieno per 3/5. Se si consumano 50 litri, quanti ne restano?",
    opzioni: ["70", "150", "90", "80"],
    esatta: 0,
    spiegazione: "3/5 di 200 litri sono 120 litri. 120 − 50 = 70 litri."
  },
  {
    id: "LOG-0074", argomento: "problemi", livello: 1,
    testo: "Una pizza è tagliata in 8 fette uguali. Anna ne mangia 1/4 e Luca mangia 3 fette. Quante fette restano?",
    opzioni: ["2", "4", "5", "3"],
    esatta: 3,
    spiegazione: "1/4 di 8 fette sono 2 fette. In tutto ne mangiano 2 + 3 = 5, quindi ne restano 8 − 5 = 3."
  },
  {
    id: "LOG-0075", argomento: "problemi", livello: 3,
    testo: "Due città distano 300 km. Due auto partono nello stesso momento, una verso l'altra, a 70 km/h e 80 km/h. Dopo quanto tempo si incontrano?",
    opzioni: ["4 ore", "1 ora e 30 minuti", "2 ore e 30 minuti", "2 ore"],
    esatta: 3,
    spiegazione: "Andando una verso l'altra, la distanza si accorcia di 70 + 80 = 150 km ogni ora: 300 : 150 = 2 ore."
  },
  {
    id: "LOG-0076", argomento: "orologi", livello: 1,
    testo: "Che angolo formano le lancette di un orologio alle ore 4:00?",
    opzioni: ["90°", "120°", "150°", "100°"],
    esatta: 1,
    spiegazione: "Tra un'ora e la successiva ci sono 30° (360° : 12). Dal 12 al 4 ci sono 4 × 30° = 120°."
  },
  {
    id: "LOG-0077", argomento: "calendario", livello: 2,
    testo: "Il 1° marzo è un lunedì. Che giorno della settimana è il 1° aprile dello stesso anno?",
    opzioni: ["Lunedì", "Mercoledì", "Venerdì", "Giovedì"],
    esatta: 3,
    spiegazione: "Marzo ha 31 giorni: 31 = 4 settimane + 3 giorni. Quindi il 1° aprile viene 3 giorni dopo il lunedì: giovedì."
  },
  {
    id: "LOG-0078", argomento: "calcolo", livello: 1,
    testo: "Quanti minuti ci sono in 3 ore e un quarto?",
    opzioni: ["180", "315", "195", "205"],
    esatta: 2,
    spiegazione: "3 ore sono 180 minuti e un quarto d'ora è 15 minuti: 180 + 15 = 195."
  },
  {
    id: "LOG-0079", argomento: "probabilità", livello: 3,
    testo: "Si lanciano due dadi. Qual è la probabilità che la somma sia 7?",
    opzioni: ["1/36", "7/36", "1/12", "1/6"],
    esatta: 3,
    spiegazione: "Le coppie possibili sono 6 × 6 = 36. Quelle con somma 7 sono 6: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. Quindi 6/36 = 1/6."
  },
  {
    id: "LOG-0080", argomento: "probabilità", livello: 2,
    testo: "Un'urna contiene 3 palline rosse, 5 blu e 2 verdi. Qual è la probabilità di estrarre una pallina che NON sia blu?",
    opzioni: ["1/5", "3/10", "2/5", "1/2"],
    esatta: 3,
    spiegazione: "Le palline non blu sono 3 + 2 = 5 su 10 in tutto: 5/10 = 1/2."
  },
  {
    id: "LOG-0081", argomento: "combinatoria", livello: 2,
    testo: "Quante sequenze di 3 lettere tutte diverse (anche senza significato) si possono formare con le lettere A, B, C, D?",
    opzioni: ["12", "24", "4", "64"],
    esatta: 1,
    spiegazione: "Per la prima lettera ci sono 4 scelte, per la seconda 3, per la terza 2: 4 × 3 × 2 = 24."
  },
  {
    id: "LOG-0082", argomento: "probabilità", livello: 2,
    testo: "Si lancia una moneta 3 volte. Qual è la probabilità di ottenere 3 volte testa?",
    opzioni: ["1/8", "1/3", "3/8", "1/6"],
    esatta: 0,
    spiegazione: "Ogni lancio dà testa con probabilità 1/2: 1/2 × 1/2 × 1/2 = 1/8."
  },
  {
    id: "LOG-0083", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Nessun pesce è un mammifero. Tutti i delfini sono mammiferi.» Quale conclusione è corretta?",
    opzioni: ["Alcuni pesci sono delfini", "Nessun delfino è un pesce", "Alcuni delfini sono pesci", "Tutti i mammiferi sono delfini"],
    esatta: 1,
    spiegazione: "I delfini stanno tutti tra i mammiferi, e nessun mammifero è un pesce: quindi nessun delfino è un pesce."
  },
  {
    id: "LOG-0084", argomento: "ragionamento deduttivo", livello: 3,
    testo: "«Se studio, supero l'esame.» Ho superato l'esame. Cosa si può concludere?",
    opzioni: ["Non ho studiato", "Studiare non serve", "Non si può stabilire con certezza se ho studiato", "Ho studiato"],
    esatta: 2,
    spiegazione: "La frase dice solo che studiare basta per superare l'esame, non che sia l'unico modo. Dal risultato non si può risalire con certezza alla causa: è l'errore chiamato «affermazione del conseguente»."
  },
  {
    id: "LOG-0085", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Tutti gli A sono B. Nessun B è C.» Quale conclusione è corretta?",
    opzioni: ["Tutti i C sono A", "Alcuni A sono C", "Tutti i B sono A", "Nessun A è C"],
    esatta: 3,
    spiegazione: "Gli A stanno tutti dentro i B, e i B non hanno nulla in comune con i C: quindi nemmeno gli A."
  },
  {
    id: "LOG-0086", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Ogni volta che Paolo va al mare prende il treno.» Oggi Paolo non ha preso il treno. Cosa si può concludere?",
    opzioni: ["Paolo prende sempre il treno", "Oggi Paolo non è andato al mare", "Paolo non va mai al mare", "Oggi Paolo è andato al mare in auto"],
    esatta: 1,
    spiegazione: "Se fosse andato al mare avrebbe preso il treno. Non l'ha preso, quindi non è andato al mare."
  },
  {
    id: "LOG-0087", argomento: "connettivi logici", livello: 3,
    testo: "Quale frase equivale a «Non è vero che Marco è alto e biondo»?",
    opzioni: ["Marco è basso e moro", "Marco non è alto e non è biondo", "Marco è alto ma non biondo", "Marco non è alto oppure non è biondo"],
    esatta: 3,
    spiegazione: "Per rendere falso «alto e biondo» basta che manchi una delle due cose: o non è alto, o non è biondo (o entrambe). È una delle leggi di De Morgan."
  },
  {
    id: "LOG-0088", argomento: "negazioni", livello: 2,
    testo: "Qual è la negazione di «Nessun impiegato è in ferie»?",
    opzioni: ["Tutti gli impiegati sono in ferie", "Almeno un impiegato è in ferie", "Nessun impiegato lavora", "Alcuni impiegati non sono in ferie"],
    esatta: 1,
    spiegazione: "Per rendere falso «nessuno» basta che ce ne sia almeno uno in ferie. «Tutti» è troppo forte."
  },
  {
    id: "LOG-0089", argomento: "negazioni", livello: 3,
    testo: "Qual è la negazione di «Se piove, prendo l'ombrello»?",
    opzioni: ["Se non piove, non prendo l'ombrello", "Non piove e prendo l'ombrello", "Piove e non prendo l'ombrello", "Se prendo l'ombrello, piove"],
    esatta: 2,
    spiegazione: "Una frase «se… allora…» è falsa solo in un caso: quando la prima parte è vera e la seconda è falsa. Cioè piove e non prendo l'ombrello."
  },
  {
    id: "LOG-0090", argomento: "vero o falso", livello: 3,
    testo: "Anna, Bruno e Carla dicono sempre la verità oppure mentono sempre. Anna dice: «Bruno mente». Bruno dice: «Carla mente». Carla dice: «Anna e Bruno mentono entrambi». Chi dice la verità?",
    opzioni: ["Solo Bruno", "Anna e Carla", "Solo Carla", "Solo Anna"],
    esatta: 0,
    spiegazione: "Se Carla dicesse il vero, Anna e Bruno mentirebbero; ma se Anna mente, Bruno dice il vero: contraddizione. Quindi Carla mente, e Bruno («Carla mente») dice il vero. Allora Anna («Bruno mente») mente."
  },
  {
    id: "LOG-0091", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Alcuni impiegati sono laureati. Tutti i laureati parlano inglese.» Quale conclusione è corretta?",
    opzioni: ["Tutti quelli che parlano inglese sono laureati", "Tutti gli impiegati parlano inglese", "Alcuni impiegati parlano inglese", "Nessun impiegato parla inglese"],
    esatta: 2,
    spiegazione: "Gli impiegati laureati parlano inglese come tutti i laureati: quindi almeno alcuni impiegati parlano inglese. Degli altri impiegati non si sa nulla."
  },
  {
    id: "LOG-0092", argomento: "ordinamenti", livello: 2,
    testo: "Cinque persone sono in fila. Gino è il primo, Elena è al centro, Franco è subito dopo Elena e Ivo è prima di Elena. In che posizione è Lia?",
    opzioni: ["Seconda", "Quinta", "Prima", "Quarta"],
    esatta: 1,
    spiegazione: "Gino 1°, Elena 3ª (centro di 5), Franco 4°, Ivo deve stare prima di Elena quindi 2°. A Lia resta il 5° posto."
  },
  {
    id: "LOG-0093", argomento: "ordinamenti", livello: 1,
    testo: "Rita è più giovane di Sara ma più vecchia di Tina. Ugo è più vecchio di Sara. Chi è il più vecchio?",
    opzioni: ["Tina", "Ugo", "Sara", "Rita"],
    esatta: 1,
    spiegazione: "Dal più vecchio al più giovane: Ugo, Sara, Rita, Tina."
  },
  {
    id: "LOG-0094", argomento: "posizioni", livello: 2,
    testo: "Quattro amici siedono a un tavolo quadrato, uno per lato. Aldo è di fronte a Bea e Carlo è alla sinistra di Aldo. Chi è di fronte a Carlo?",
    opzioni: ["Bea", "Aldo", "Non si può stabilire", "Dino"],
    esatta: 3,
    spiegazione: "Aldo e Bea occupano due lati opposti; Carlo e Dino occupano gli altri due, che sono anch'essi uno di fronte all'altro. Quindi di fronte a Carlo c'è Dino."
  },
  {
    id: "LOG-0095", argomento: "ordinamenti", livello: 1,
    testo: "In una gara a 4 concorrenti, Piero arriva davanti a Quinto ma dietro a Remo, e Sandro arriva subito dopo Quinto. Chi ha vinto?",
    opzioni: ["Sandro", "Remo", "Quinto", "Piero"],
    esatta: 1,
    spiegazione: "L'ordine di arrivo è Remo, Piero, Quinto, Sandro."
  },
  {
    id: "LOG-0096", argomento: "codici", livello: 2,
    testo: "In un codice ogni lettera è sostituita da quella che la segue nell'alfabeto: CANE diventa DBOF. Come diventa GATTO?",
    opzioni: ["FZSSN", "HBUVP", "HBUUP", "HBTTP"],
    esatta: 2,
    spiegazione: "G→H, A→B, T→U, T→U, O→P: HBUUP. (FZSSN usa la lettera precedente invece della successiva.)"
  },
  {
    id: "LOG-0097", argomento: "analogie verbali", livello: 1,
    testo: "Pittore : quadro = scultore : ?",
    opzioni: ["marmo", "museo", "scalpello", "statua"],
    esatta: 3,
    spiegazione: "È la relazione tra l'artista e la sua opera: il pittore crea il quadro, lo scultore la statua. Scalpello e marmo sono lo strumento e il materiale."
  },
  {
    id: "LOG-0098", argomento: "analogie numeriche", livello: 2,
    testo: "3 → 9 e 4 → 16. Quale coppia segue la stessa regola?",
    opzioni: ["5 → 15", "6 → 12", "5 → 25", "2 → 6"],
    esatta: 2,
    spiegazione: "Il secondo numero è il quadrato del primo: 3² = 9, 4² = 16, quindi 5² = 25. La regola «× 3» vale per 3 → 9 ma non per 4 → 16, per questo servono due esempi."
  },
  {
    id: "LOG-0099", argomento: "intruso", livello: 1,
    testo: "Quale parola è l'intrusa? Rosa, tulipano, margherita, quercia, giglio",
    opzioni: ["quercia", "rosa", "tulipano", "giglio"],
    esatta: 0,
    spiegazione: "Rosa, tulipano, margherita e giglio sono fiori; la quercia è un albero."
  },
  {
    id: "LOG-0100", argomento: "insiemi", livello: 2,
    testo: "In una classe di 28 studenti, 16 giocano a calcio, 12 a pallavolo e 6 praticano entrambi gli sport. Quanti non praticano nessuno dei due?",
    opzioni: ["10", "0", "4", "6"],
    esatta: 3,
    spiegazione: "Chi pratica almeno uno sport: 16 + 12 − 6 = 22 (i 6 erano contati due volte). Quindi 28 − 22 = 6 non praticano nessuno dei due."
  },

  // ===== Blocco 3 (LOG-0101 – LOG-0150) =====
  {
    id: "LOG-0101", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 1, 3, 6, 10, 15, …",
    opzioni: ["25", "21", "20", "18"],
    esatta: 1,
    spiegazione: "Si aggiunge ogni volta un numero in più: +2, +3, +4, +5, poi +6. Quindi 15 + 6 = 21."
  },
  {
    id: "LOG-0102", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 64, 32, 16, 8, …",
    opzioni: ["4", "0", "6", "2"],
    esatta: 0,
    spiegazione: "Ogni numero è la metà del precedente: 8 : 2 = 4."
  },
  {
    id: "LOG-0103", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 2, 3, 5, 9, 17, …",
    opzioni: ["33", "34", "31", "25"],
    esatta: 0,
    spiegazione: "Le differenze raddoppiano: +1, +2, +4, +8, poi +16. Quindi 17 + 16 = 33."
  },
  {
    id: "LOG-0104", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 10, 12, 9, 13, 8, …",
    opzioni: ["14", "15", "7", "12"],
    esatta: 0,
    spiegazione: "Si alternano somme e sottrazioni sempre più grandi: +2, −3, +4, −5, poi +6. Quindi 8 + 6 = 14."
  },
  {
    id: "LOG-0105", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 3, 6, 5, 10, 9, 18, …",
    opzioni: ["36", "17", "19", "16"],
    esatta: 1,
    spiegazione: "Si alternano «× 2» e «− 1»: 3 × 2 = 6, − 1 = 5, × 2 = 10, − 1 = 9, × 2 = 18, − 1 = 17."
  },
  {
    id: "LOG-0106", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): C, F, I, N, …",
    opzioni: ["P", "Q", "O", "R"],
    esatta: 1,
    spiegazione: "Si avanza di 3 posizioni: C(3), F(6), I(9), N(12), quindi Q(15). Nell'alfabeto italiano dopo I vengono L, M, N, O, P, Q."
  },
  {
    id: "LOG-0107", argomento: "percentuali", livello: 2,
    testo: "12 è il 15% di quale numero?",
    opzioni: ["60", "180", "1,8", "80"],
    esatta: 3,
    spiegazione: "Se il 15% vale 12, l'1% vale 12 : 15 = 0,8 e il 100% vale 80."
  },
  {
    id: "LOG-0108", argomento: "percentuali", livello: 2,
    testo: "Quanto è il 25% di un quarto di 400?",
    opzioni: ["75", "50", "25", "100"],
    esatta: 2,
    spiegazione: "Un quarto di 400 è 100, e il 25% di 100 è 25."
  },
  {
    id: "LOG-0109", argomento: "percentuali", livello: 2,
    testo: "Un prezzo passa da 120 € a 150 €. Di quanto è aumentato in percentuale?",
    opzioni: ["30%", "15%", "20%", "25%"],
    esatta: 3,
    spiegazione: "L'aumento è di 30 €. 30 : 120 = 0,25, cioè il 25% del prezzo iniziale."
  },
  {
    id: "LOG-0110", argomento: "proporzioni", livello: 2,
    testo: "Trova il numero positivo x nella proporzione 2 : x = x : 18",
    opzioni: ["6", "36", "9", "12"],
    esatta: 0,
    spiegazione: "Prodotto dei medi uguale al prodotto degli estremi: x × x = 2 × 18 = 36, quindi x = 6."
  },
  {
    id: "LOG-0111", argomento: "proporzioni", livello: 2,
    testo: "Su una carta in scala 1:50.000, due paesi distano 4 cm. Quanto distano nella realtà?",
    opzioni: ["20 km", "2 km", "4 km", "200 m"],
    esatta: 1,
    spiegazione: "Ogni cm sulla carta vale 50.000 cm reali, cioè 500 m. 4 cm × 500 m = 2.000 m = 2 km."
  },
  {
    id: "LOG-0112", argomento: "proporzioni", livello: 1,
    testo: "Una ricetta per 4 persone richiede 300 g di pasta. Quanta pasta serve per 6 persone?",
    opzioni: ["400 g", "500 g", "350 g", "450 g"],
    esatta: 3,
    spiegazione: "Per una persona servono 300 : 4 = 75 g, quindi per 6 persone 75 × 6 = 450 g."
  },
  {
    id: "LOG-0113", argomento: "proporzioni", livello: 3,
    testo: "3 macchine producono 120 pezzi in 4 ore. Allo stesso ritmo, quanti pezzi producono 5 macchine in 6 ore?",
    opzioni: ["300", "180", "360", "200"],
    esatta: 0,
    spiegazione: "Una macchina produce 120 : 3 : 4 = 10 pezzi all'ora. 5 macchine per 6 ore: 5 × 6 × 10 = 300 pezzi."
  },
  {
    id: "LOG-0114", argomento: "percentuali", livello: 1,
    testo: "Un prodotto costa 200 € più IVA al 22%. Quanto si paga in tutto?",
    opzioni: ["244 €", "264 €", "222 €", "242 €"],
    esatta: 0,
    spiegazione: "L'IVA è il 22% di 200 = 44 €. Totale: 200 + 44 = 244 €."
  },
  {
    id: "LOG-0115", argomento: "calcolo", livello: 2,
    testo: "Quanto fa 15 − 3 × 4 + 2?",
    opzioni: ["14", "5", "50", "−3"],
    esatta: 1,
    spiegazione: "Prima la moltiplicazione: 3 × 4 = 12. Poi da sinistra a destra: 15 − 12 + 2 = 5."
  },
  {
    id: "LOG-0116", argomento: "calcolo", livello: 1,
    testo: "Qual è la radice quadrata di 144?",
    opzioni: ["72", "16", "14", "12"],
    esatta: 3,
    spiegazione: "12 × 12 = 144."
  },
  {
    id: "LOG-0117", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 2/3 × 5/4?",
    opzioni: ["8/15", "7/12", "5/6", "10/7"],
    esatta: 2,
    spiegazione: "Si moltiplicano numeratori e denominatori: (2 × 5)/(3 × 4) = 10/12, che semplificato fa 5/6."
  },
  {
    id: "LOG-0118", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 3x + 2 = x + 10",
    opzioni: ["x = 6", "x = 2", "x = 3", "x = 4"],
    esatta: 3,
    spiegazione: "Porto le x a sinistra e i numeri a destra: 3x − x = 10 − 2, quindi 2x = 8 e x = 4."
  },
  {
    id: "LOG-0119", argomento: "potenze", livello: 2,
    testo: "Quanto fa 10³ × 10²?",
    opzioni: ["10⁵", "20⁵", "10⁶", "100⁵"],
    esatta: 0,
    spiegazione: "Nel prodotto di potenze con la stessa base si sommano gli esponenti: 10³⁺² = 10⁵ = 100.000."
  },
  {
    id: "LOG-0120", argomento: "frazioni", livello: 1,
    testo: "Quanto fa 1/2 + 1/3?",
    opzioni: ["2/5", "1/6", "5/6", "2/6"],
    esatta: 2,
    spiegazione: "Si porta tutto in sesti: 1/2 = 3/6 e 1/3 = 2/6, quindi 3/6 + 2/6 = 5/6."
  },
  {
    id: "LOG-0121", argomento: "divisibilità", livello: 1,
    testo: "Quale di questi numeri è primo?",
    opzioni: ["27", "33", "29", "21"],
    esatta: 2,
    spiegazione: "29 è divisibile solo per 1 e per sé stesso. 21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11."
  },
  {
    id: "LOG-0122", argomento: "frazioni", livello: 1,
    testo: "Quale frazione è uguale a 0,75?",
    opzioni: ["75/10", "1/75", "3/4", "7/5"],
    esatta: 2,
    spiegazione: "0,75 = 75/100, che semplificato (dividendo per 25) fa 3/4."
  },
  {
    id: "LOG-0123", argomento: "problemi", livello: 2,
    testo: "Gianni legge 25 pagine al giorno. Quanti giorni gli servono per finire un libro di 340 pagine?",
    opzioni: ["14", "15", "12", "13"],
    esatta: 0,
    spiegazione: "340 : 25 = 13,6. In 13 giorni legge 325 pagine e ne restano 15: serve un 14° giorno."
  },
  {
    id: "LOG-0124", argomento: "problemi", livello: 2,
    testo: "Un autobus parte ogni 12 minuti a partire dalle 7:00. Arrivi alla fermata alle 8:05: a che ora parte il prossimo autobus?",
    opzioni: ["8:12", "8:10", "8:24", "8:17"],
    esatta: 0,
    spiegazione: "Le partenze sono 7:00, 7:12, 7:24, 7:36, 7:48, 8:00, 8:12… Dopo le 8:05 il primo parte alle 8:12."
  },
  {
    id: "LOG-0125", argomento: "problemi", livello: 3,
    testo: "Tre amici si dividono 90 € in parti proporzionali a 2, 3 e 4. Quanto riceve chi prende di più?",
    opzioni: ["36 €", "45 €", "40 €", "30 €"],
    esatta: 2,
    spiegazione: "Le parti in tutto sono 2 + 3 + 4 = 9, quindi una parte vale 90 : 9 = 10 €. La quota più grande è 4 × 10 = 40 €."
  },
  {
    id: "LOG-0126", argomento: "geometria", livello: 3,
    testo: "Un pavimento rettangolare misura 8 m × 5 m. Quante piastrelle quadrate da 50 cm di lato servono per coprirlo?",
    opzioni: ["320", "160", "40", "80"],
    esatta: 1,
    spiegazione: "Il pavimento è 8 × 5 = 40 m². Una piastrella è 0,5 × 0,5 = 0,25 m². 40 : 0,25 = 160 piastrelle."
  },
  {
    id: "LOG-0127", argomento: "problemi", livello: 2,
    testo: "Un ciclista va a 15 km/h. Quanti km percorre in 40 minuti?",
    opzioni: ["10 km", "6 km", "8 km", "12 km"],
    esatta: 0,
    spiegazione: "40 minuti sono 2/3 di ora: 15 × 2/3 = 10 km."
  },
  {
    id: "LOG-0128", argomento: "problemi", livello: 1,
    testo: "Un litro di olio pesa 0,92 kg. Quanto pesano 5 litri?",
    opzioni: ["5,92 kg", "4,6 kg", "4,2 kg", "46 kg"],
    esatta: 1,
    spiegazione: "0,92 × 5 = 4,6 kg."
  },
  {
    id: "LOG-0129", argomento: "problemi", livello: 2,
    testo: "Madre e figlia hanno insieme 50 anni. La madre ha 26 anni più della figlia. Quanti anni ha la figlia?",
    opzioni: ["12", "13", "38", "24"],
    esatta: 0,
    spiegazione: "Se la figlia ha f anni: f + (f + 26) = 50, quindi 2f = 24 e f = 12. La madre ne ha 38."
  },
  {
    id: "LOG-0130", argomento: "geometria", livello: 2,
    testo: "Luigi cammina 4 km verso nord e poi 3 km verso est. Quanto dista in linea d'aria dal punto di partenza?",
    opzioni: ["6 km", "7 km", "1 km", "5 km"],
    esatta: 3,
    spiegazione: "I due tratti formano i cateti di un triangolo rettangolo. Per il teorema di Pitagora: √(4² + 3²) = √25 = 5 km."
  },
  {
    id: "LOG-0131", argomento: "percentuali", livello: 3,
    testo: "Un'auto costa 15.000 € e perde il 10% del suo valore ogni anno. Quanto vale dopo 2 anni?",
    opzioni: ["12.500 €", "12.150 €", "12.000 €", "13.500 €"],
    esatta: 1,
    spiegazione: "Dopo un anno: 15.000 − 10% = 13.500 €. Dopo due anni: 13.500 − 10% (1.350) = 12.150 €. Il 10% si calcola ogni anno sul valore nuovo."
  },
  {
    id: "LOG-0132", argomento: "problemi", livello: 3,
    testo: "In un parcheggio ci sono 30 veicoli tra auto e moto, per un totale di 100 ruote. Quante sono le auto?",
    opzioni: ["10", "25", "15", "20"],
    esatta: 3,
    spiegazione: "Se le auto sono a: 4a + 2 × (30 − a) = 100, quindi 2a + 60 = 100 e a = 20. Prova: 20 × 4 + 10 × 2 = 100."
  },
  {
    id: "LOG-0133", argomento: "problemi", livello: 3,
    testo: "Un rubinetto perde una goccia al secondo e 20 gocce fanno 1 ml. Quanti ml perde in un'ora?",
    opzioni: ["1.800 ml", "180 ml", "72 ml", "360 ml"],
    esatta: 1,
    spiegazione: "In un'ora ci sono 3.600 secondi, quindi 3.600 gocce. 3.600 : 20 = 180 ml."
  },
  {
    id: "LOG-0134", argomento: "geometria", livello: 1,
    testo: "Qual è il volume di un cubo con lo spigolo di 3 cm?",
    opzioni: ["9 cm³", "54 cm³", "27 cm³", "18 cm³"],
    esatta: 2,
    spiegazione: "Il volume del cubo è spigolo × spigolo × spigolo: 3 × 3 × 3 = 27 cm³."
  },
  {
    id: "LOG-0135", argomento: "combinatoria", livello: 3,
    testo: "6 persone si incontrano e ognuna stringe la mano a tutte le altre una sola volta. Quante strette di mano ci sono in tutto?",
    opzioni: ["15", "36", "12", "30"],
    esatta: 0,
    spiegazione: "Ogni persona stringe 5 mani: 6 × 5 = 30, ma ogni stretta è contata due volte. 30 : 2 = 15."
  },
  {
    id: "LOG-0136", argomento: "probabilità", livello: 1,
    testo: "Si lancia un dado a sei facce. Qual è la probabilità di ottenere un numero maggiore di 4?",
    opzioni: ["2/3", "1/2", "1/6", "1/3"],
    esatta: 3,
    spiegazione: "I numeri maggiori di 4 sono 5 e 6: 2 casi su 6, cioè 1/3."
  },
  {
    id: "LOG-0137", argomento: "probabilità", livello: 1,
    testo: "Da un mazzo di 40 carte napoletane (4 semi da 10 carte) si estrae una carta. Qual è la probabilità che sia di denari?",
    opzioni: ["1/4", "1/10", "1/3", "1/40"],
    esatta: 0,
    spiegazione: "Le carte di denari sono 10 su 40: 10/40 = 1/4."
  },
  {
    id: "LOG-0138", argomento: "combinatoria", livello: 1,
    testo: "Un menù offre 3 primi e 4 secondi. Quanti pranzi diversi si possono comporre scegliendo un primo e un secondo?",
    opzioni: ["9", "24", "7", "12"],
    esatta: 3,
    spiegazione: "Ogni primo si può abbinare a 4 secondi: 3 × 4 = 12 combinazioni."
  },
  {
    id: "LOG-0139", argomento: "ragionamento deduttivo", livello: 1,
    testo: "«Nessun vegetariano mangia carne.» Giulia mangia carne. Cosa si può concludere?",
    opzioni: ["Giulia è vegetariana", "Non si può dire nulla su Giulia", "Alcuni vegetariani mangiano carne", "Giulia non è vegetariana"],
    esatta: 3,
    spiegazione: "Se Giulia fosse vegetariana non mangerebbe carne. Mangia carne, quindi non è vegetariana."
  },
  {
    id: "LOG-0140", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Solo chi ha il biglietto può entrare.» Marco è entrato. Cosa si può concludere?",
    opzioni: ["Marco ha il biglietto", "Chi non è entrato non ha il biglietto", "Tutti quelli con il biglietto sono entrati", "Marco non ha il biglietto"],
    esatta: 0,
    spiegazione: "«Solo chi ha il biglietto può entrare» significa che per entrare il biglietto è necessario. Marco è entrato, quindi ce l'ha. Non si sa invece se tutti quelli con il biglietto siano entrati."
  },
  {
    id: "LOG-0141", argomento: "connettivi logici", livello: 3,
    testo: "Quale frase equivale a «Se Luca vince, festeggia»?",
    opzioni: ["Se Luca festeggia, ha vinto", "Se Luca non festeggia, non ha vinto", "Luca vince e festeggia sempre", "Se Luca non vince, non festeggia"],
    esatta: 1,
    spiegazione: "Una frase «se A allora B» equivale a «se non B allora non A» (la contronominale). Le altre due inversioni non sono equivalenti: Luca potrebbe festeggiare anche per altri motivi."
  },
  {
    id: "LOG-0142", argomento: "negazioni", livello: 3,
    testo: "Qual è la negazione di «Marco o Luca verranno alla festa»?",
    opzioni: ["Né Marco né Luca verranno alla festa", "Marco non verrà oppure Luca non verrà", "Verranno sia Marco sia Luca", "Verrà Marco ma non Luca"],
    esatta: 0,
    spiegazione: "La frase è vera se viene almeno uno dei due. È falsa solo se non viene nessuno dei due."
  },
  {
    id: "LOG-0143", argomento: "ragionamento deduttivo", livello: 2,
    testo: "Aldo, Bruno e Carlo hanno ciascuno un animale diverso: un cane, un gatto e un pesce. Aldo non ha il cane e Bruno ha il gatto. Chi ha il cane?",
    opzioni: ["Non si può stabilire", "Carlo", "Bruno", "Aldo"],
    esatta: 1,
    spiegazione: "Il gatto è di Bruno. Aldo non ha il cane, quindi ha il pesce. Il cane resta a Carlo."
  },
  {
    id: "LOG-0144", argomento: "calendario", livello: 2,
    testo: "Ieri era il giorno dopo domenica. Che giorno sarà dopodomani?",
    opzioni: ["Giovedì", "Mercoledì", "Venerdì", "Martedì"],
    esatta: 0,
    spiegazione: "Il giorno dopo domenica è lunedì: quindi ieri era lunedì e oggi è martedì. Dopodomani sarà giovedì."
  },
  {
    id: "LOG-0145", argomento: "trabocchetti", livello: 1,
    testo: "Il padre di Marco ha quattro figli: Aprile, Maggio, Giugno e…?",
    opzioni: ["Marzo", "Marco", "Agosto", "Luglio"],
    esatta: 1,
    spiegazione: "Il quarto figlio è Marco stesso: la domanda parte proprio da «il padre di Marco»."
  },
  {
    id: "LOG-0146", argomento: "ordinamenti", livello: 1,
    testo: "Il palazzo A è più alto del B, il C è più basso del B e il D è più alto di A. Quale palazzo è il secondo più alto?",
    opzioni: ["C", "A", "B", "D"],
    esatta: 1,
    spiegazione: "Dal più alto al più basso: D, A, B, C. Il secondo è A."
  },
  {
    id: "LOG-0147", argomento: "codici", livello: 3,
    testo: "Ogni lettera viene sostituita dalla sua posizione nell'alfabeto italiano di 21 lettere (A = 1, B = 2…). Come si scrive ROMA?",
    opzioni: ["17-14-11-1", "18-15-13-1", "16-13-12-1", "16-13-11-1"],
    esatta: 3,
    spiegazione: "Nell'alfabeto italiano (senza J, K, W, X, Y) R è la 16ª lettera, O la 13ª, M l'11ª e A la 1ª. 18-15-13-1 è il risultato con l'alfabeto inglese."
  },
  {
    id: "LOG-0148", argomento: "analogie verbali", livello: 1,
    testo: "Ape : alveare = formica : ?",
    opzioni: ["formicaio", "regina", "nido", "miele"],
    esatta: 0,
    spiegazione: "È la relazione tra l'insetto e la sua casa: l'ape vive nell'alveare, la formica nel formicaio."
  },
  {
    id: "LOG-0149", argomento: "intruso", livello: 1,
    testo: "Quale numero è l'intruso? 3, 5, 7, 9, 11",
    opzioni: ["3", "7", "9", "11"],
    esatta: 2,
    spiegazione: "3, 5, 7 e 11 sono numeri primi; 9 no, perché è divisibile per 3."
  },
  {
    id: "LOG-0150", argomento: "intruso", livello: 1,
    testo: "Quale parola è l'intrusa? Euro, dollaro, sterlina, borsa, yen",
    opzioni: ["borsa", "yen", "euro", "dollaro"],
    esatta: 0,
    spiegazione: "Euro, dollaro, sterlina e yen sono monete; la borsa no."
  },

  // ===== Blocco 4 (LOG-0151 – LOG-0200) =====
  {
    id: "LOG-0151", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 4, 10, 16, 22, 28, …",
    opzioni: ["33", "34", "36", "40"],
    esatta: 1,
    spiegazione: "Ogni numero aumenta di 6: 28 + 6 = 34."
  },
  {
    id: "LOG-0152", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 11, 18, 25, 32, 39, …",
    opzioni: ["46", "53", "48", "45"],
    esatta: 0,
    spiegazione: "Ogni numero aumenta di 7: 39 + 7 = 46."
  },
  {
    id: "LOG-0153", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 2, 11, 20, 29, 38, …",
    opzioni: ["47", "49", "46", "56"],
    esatta: 0,
    spiegazione: "Ogni numero aumenta di 9: 38 + 9 = 47."
  },
  {
    id: "LOG-0154", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 17, 29, 41, 53, 65, …",
    opzioni: ["89", "79", "77", "76"],
    esatta: 2,
    spiegazione: "Ogni numero aumenta di 12: 65 + 12 = 77."
  },
  {
    id: "LOG-0155", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 90, 82, 74, 66, 58, …",
    opzioni: ["52", "50", "51", "42"],
    esatta: 1,
    spiegazione: "Ogni numero diminuisce di 8: 58 − 8 = 50."
  },
  {
    id: "LOG-0156", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 75, 64, 53, 42, 31, …",
    opzioni: ["20", "9", "22", "21"],
    esatta: 0,
    spiegazione: "Ogni numero diminuisce di 11: 31 − 11 = 20."
  },
  {
    id: "LOG-0157", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 3, 6, 12, 24, 48, …",
    opzioni: ["96", "72", "144", "102"],
    esatta: 0,
    spiegazione: "Ogni numero è il doppio del precedente: 48 × 2 = 96."
  },
  {
    id: "LOG-0158", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 4, 16, 64, 256, …",
    opzioni: ["448", "1.280", "1.024", "1.028"],
    esatta: 2,
    spiegazione: "Ogni numero è 4 volte del precedente: 256 × 4 = 1.024."
  },
  {
    id: "LOG-0159", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 4, 12, 36, 108, 324, …",
    opzioni: ["540", "1.296", "972", "984"],
    esatta: 2,
    spiegazione: "Ogni numero è il triplo del precedente: 324 × 3 = 972."
  },
  {
    id: "LOG-0160", argomento: "serie numeriche", livello: 1,
    testo: "Completa la serie: 5, 10, 20, 40, 80, …",
    opzioni: ["240", "170", "160", "120"],
    esatta: 2,
    spiegazione: "Ogni numero è il doppio del precedente: 80 × 2 = 160."
  },
  {
    id: "LOG-0161", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 5, 25, 125, 625, …",
    opzioni: ["3.130", "3.750", "1.125", "3.125"],
    esatta: 3,
    spiegazione: "Ogni numero è 5 volte del precedente: 625 × 5 = 3.125."
  },
  {
    id: "LOG-0162", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 3, 7, 13, 21, …",
    opzioni: ["29", "33", "31", "30"],
    esatta: 2,
    spiegazione: "Le differenze tra un numero e il successivo sono +2, +4, +6, +8: crescono di 2 ogni volta, quindi la prossima è +10. 21 + 10 = 31."
  },
  {
    id: "LOG-0163", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 3, 4, 8, 15, 25, …",
    opzioni: ["37", "35", "41", "38"],
    esatta: 3,
    spiegazione: "Le differenze tra un numero e il successivo sono +1, +4, +7, +10: crescono di 3 ogni volta, quindi la prossima è +13. 25 + 13 = 38."
  },
  {
    id: "LOG-0164", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 10, 15, 25, 40, 60, …",
    opzioni: ["85", "90", "84", "80"],
    esatta: 0,
    spiegazione: "Le differenze tra un numero e il successivo sono +5, +10, +15, +20: crescono di 5 ogni volta, quindi la prossima è +25. 60 + 25 = 85."
  },
  {
    id: "LOG-0165", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 2, 6, 11, 17, 24, …",
    opzioni: ["32", "34", "33", "31"],
    esatta: 0,
    spiegazione: "Le differenze tra un numero e il successivo sono +4, +5, +6, +7: crescono di 1 ogni volta, quindi la prossima è +8. 24 + 8 = 32."
  },
  {
    id: "LOG-0166", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 6, 9, 14, 21, 30, …",
    opzioni: ["39", "43", "40", "41"],
    esatta: 3,
    spiegazione: "Le differenze tra un numero e il successivo sono +3, +5, +7, +9: crescono di 2 ogni volta, quindi la prossima è +11. 30 + 11 = 41."
  },
  {
    id: "LOG-0167", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 20, 30, 38, 44, 48, …",
    opzioni: ["48", "50", "49", "52"],
    esatta: 1,
    spiegazione: "Le differenze tra un numero e il successivo sono +10, +8, +6, +4: calano di 2 ogni volta, quindi la prossima è +2. 48 + 2 = 50."
  },
  {
    id: "LOG-0168", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 5, 9, 8, 12, 11, 15, 14, …",
    opzioni: ["13", "18", "17", "19"],
    esatta: 1,
    spiegazione: "Si alternano +4 e −1: dopo l'ultimo «−1» tocca di nuovo «+4». 14 + 4 = 18."
  },
  {
    id: "LOG-0169", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 20, 26, 24, 30, 28, 34, 32, …",
    opzioni: ["40", "38", "36", "30"],
    esatta: 1,
    spiegazione: "Si alternano +6 e −2: dopo l'ultimo «−2» tocca di nuovo «+6». 32 + 6 = 38."
  },
  {
    id: "LOG-0170", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 11, 8, 18, 15, 25, 22, …",
    opzioni: ["29", "35", "32", "19"],
    esatta: 2,
    spiegazione: "Si alternano +10 e −3: dopo l'ultimo «−3» tocca di nuovo «+10». 22 + 10 = 32."
  },
  {
    id: "LOG-0171", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 8, 15, 10, 17, 12, 19, 14, …",
    opzioni: ["9", "26", "21", "16"],
    esatta: 2,
    spiegazione: "Si alternano +7 e −5: dopo l'ultimo «−5» tocca di nuovo «+7». 14 + 7 = 21."
  },
  {
    id: "LOG-0172", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 1, 5, 13, 29, 61, …",
    opzioni: ["128", "93", "125", "122"],
    esatta: 2,
    spiegazione: "Ogni numero è il doppio del precedente più 3: 61 × 2 + 3 = 125."
  },
  {
    id: "LOG-0173", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 4, 7, 13, 25, 49, …",
    opzioni: ["98", "73", "96", "97"],
    esatta: 3,
    spiegazione: "Ogni numero è il doppio del precedente meno 1: 49 × 2 − 1 = 97."
  },
  {
    id: "LOG-0174", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 3, 8, 18, 38, 78, …",
    opzioni: ["158", "160", "118", "156"],
    esatta: 0,
    spiegazione: "Ogni numero è il doppio del precedente più 2: 78 × 2 + 2 = 158."
  },
  {
    id: "LOG-0175", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 2, 5, 10, 17, 26, …",
    opzioni: ["36", "50", "37", "39"],
    esatta: 2,
    spiegazione: "Sono i quadrati più 1: 1²+1, 2²+1, 3²+1… Il prossimo è 6² + 1 = 37."
  },
  {
    id: "LOG-0176", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 3, 8, 15, 24, 35, …",
    opzioni: ["49", "63", "50", "48"],
    esatta: 3,
    spiegazione: "Sono i quadrati meno 1: 2²−1, 3²−1, 4²−1… Il prossimo è 7² − 1 = 48."
  },
  {
    id: "LOG-0177", argomento: "serie numeriche", livello: 3,
    testo: "Completa la serie: 4, 7, 12, 19, 28, …",
    opzioni: ["41", "39", "52", "36"],
    esatta: 1,
    spiegazione: "Sono i quadrati più 3: 1²+3, 2²+3, 3²+3… Il prossimo è 6² + 3 = 39."
  },
  {
    id: "LOG-0178", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): A, D, G, L, …",
    opzioni: ["Q", "O", "P", "N"],
    esatta: 1,
    spiegazione: "Si avanza di 3 posizioni: A(1), D(4), G(7), L(10), quindi O(13). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0179", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): B, F, L, P, …",
    opzioni: ["V", "U", "S", "T"],
    esatta: 3,
    spiegazione: "Si avanza di 4 posizioni: B(2), F(6), L(10), P(14), quindi T(18). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0180", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): C, E, G, I, …",
    opzioni: ["M", "N", "L", "O"],
    esatta: 0,
    spiegazione: "Si avanza di 2 posizioni: C(3), E(5), G(7), I(9), quindi M(11). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0181", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): Z, T, Q, N, …",
    opzioni: ["I", "L", "H", "M"],
    esatta: 0,
    spiegazione: "Si torna indietro di 3 posizioni: Z(21), T(18), Q(15), N(12), quindi I(9). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0182", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): D, G, L, O, …",
    opzioni: ["S", "T", "Q", "R"],
    esatta: 3,
    spiegazione: "Si avanza di 3 posizioni: D(4), G(7), L(10), O(13), quindi R(16). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0183", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): A, F, M, R, …",
    opzioni: ["V", "T", "U", "Z"],
    esatta: 3,
    spiegazione: "Si avanza di 5 posizioni: A(1), F(6), M(11), R(16), quindi Z(21). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0184", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): U, S, Q, O, …",
    opzioni: ["M", "O", "L", "N"],
    esatta: 0,
    spiegazione: "Si torna indietro di 2 posizioni: U(19), S(17), Q(15), O(13), quindi M(11). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0185", argomento: "serie di lettere", livello: 2,
    testo: "Completa la serie (alfabeto italiano): F, H, L, N, …",
    opzioni: ["O", "R", "P", "Q"],
    esatta: 2,
    spiegazione: "Si avanza di 2 posizioni: F(6), H(8), L(10), N(12), quindi P(14). L'alfabeto italiano non ha J, K, W, X, Y."
  },
  {
    id: "LOG-0186", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 30% di 250?",
    opzioni: ["175", "105", "75", "750"],
    esatta: 2,
    spiegazione: "250 × 30 : 100 = 75."
  },
  {
    id: "LOG-0187", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 12% di 400?",
    opzioni: ["60", "352", "48", "480"],
    esatta: 2,
    spiegazione: "400 × 12 : 100 = 48."
  },
  {
    id: "LOG-0188", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 45% di 80?",
    opzioni: ["36", "81", "360", "44"],
    esatta: 0,
    spiegazione: "80 × 45 : 100 = 36."
  },
  {
    id: "LOG-0189", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 5% di 360?",
    opzioni: ["180", "342", "23", "18"],
    esatta: 3,
    spiegazione: "360 × 5 : 100 = 18."
  },
  {
    id: "LOG-0190", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 75% di 64?",
    opzioni: ["48", "16", "480", "123"],
    esatta: 0,
    spiegazione: "64 × 75 : 100 = 48."
  },
  {
    id: "LOG-0191", argomento: "percentuali", livello: 1,
    testo: "Quanto è l'8% di 650?",
    opzioni: ["520", "52", "598", "60"],
    esatta: 1,
    spiegazione: "650 × 8 : 100 = 52."
  },
  {
    id: "LOG-0192", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 35% di 300?",
    opzioni: ["1.050", "105", "140", "195"],
    esatta: 1,
    spiegazione: "300 × 35 : 100 = 105."
  },
  {
    id: "LOG-0193", argomento: "percentuali", livello: 1,
    testo: "Quanto è il 60% di 45?",
    opzioni: ["27", "18", "87", "270"],
    esatta: 0,
    spiegazione: "45 × 60 : 100 = 27."
  },
  {
    id: "LOG-0194", argomento: "percentuali", livello: 1,
    testo: "Un oggetto costa 120 € ed è scontato del 15%. Quanto si paga?",
    opzioni: ["105 €", "102 €", "84 €", "18 €"],
    esatta: 1,
    spiegazione: "Lo sconto è 120 × 15 : 100 = 18 €, quindi 120 − 18 = 102 €."
  },
  {
    id: "LOG-0195", argomento: "percentuali", livello: 1,
    testo: "Un oggetto costa 250 € ed è scontato del 40%. Quanto si paga?",
    opzioni: ["50 €", "100 €", "150 €", "210 €"],
    esatta: 2,
    spiegazione: "Lo sconto è 250 × 40 : 100 = 100 €, quindi 250 − 100 = 150 €."
  },
  {
    id: "LOG-0196", argomento: "percentuali", livello: 1,
    testo: "Un oggetto costa 45 € ed è scontato del 20%. Quanto si paga?",
    opzioni: ["9 €", "25 €", "36 €", "27 €"],
    esatta: 2,
    spiegazione: "Lo sconto è 45 × 20 : 100 = 9 €, quindi 45 − 9 = 36 €."
  },
  {
    id: "LOG-0197", argomento: "percentuali", livello: 1,
    testo: "Un oggetto costa 360 € ed è scontato del 25%. Quanto si paga?",
    opzioni: ["335 €", "180 €", "270 €", "90 €"],
    esatta: 2,
    spiegazione: "Lo sconto è 360 × 25 : 100 = 90 €, quindi 360 − 90 = 270 €."
  },
  {
    id: "LOG-0198", argomento: "percentuali", livello: 1,
    testo: "Un oggetto costa 70 € ed è scontato del 30%. Quanto si paga?",
    opzioni: ["21 €", "28 €", "49 €", "40 €"],
    esatta: 2,
    spiegazione: "Lo sconto è 70 × 30 : 100 = 21 €, quindi 70 − 21 = 49 €."
  },
  {
    id: "LOG-0199", argomento: "percentuali", livello: 1,
    testo: "Un oggetto costa 1.200 € ed è scontato del 35%. Quanto si paga?",
    opzioni: ["780 €", "360 €", "420 €", "1.165 €"],
    esatta: 0,
    spiegazione: "Lo sconto è 1.200 × 35 : 100 = 420 €, quindi 1.200 − 420 = 780 €."
  },
  {
    id: "LOG-0200", argomento: "percentuali", livello: 2,
    testo: "Una cifra di 800 € aumenta del 15%. Quanto diventa?",
    opzioni: ["815 €", "920 €", "680 €", "120 €"],
    esatta: 1,
    spiegazione: "L'aumento è 800 × 15 : 100 = 120 €, quindi 800 + 120 = 920 €."
  },

  // ===== Blocco 5 (LOG-0201 – LOG-0250) =====
  {
    id: "LOG-0201", argomento: "percentuali", livello: 2,
    testo: "Una cifra di 2.400 € aumenta del 5%. Quanto diventa?",
    opzioni: ["2.520 €", "2.405 €", "2.280 €", "120 €"],
    esatta: 0,
    spiegazione: "L'aumento è 2.400 × 5 : 100 = 120 €, quindi 2.400 + 120 = 2.520 €."
  },
  {
    id: "LOG-0202", argomento: "percentuali", livello: 2,
    testo: "Una cifra di 50 € aumenta del 12%. Quanto diventa?",
    opzioni: ["6 €", "56 €", "44 €", "62 €"],
    esatta: 1,
    spiegazione: "L'aumento è 50 × 12 : 100 = 6 €, quindi 50 + 6 = 56 €."
  },
  {
    id: "LOG-0203", argomento: "percentuali", livello: 2,
    testo: "Una cifra di 1.750 € aumenta del 4%. Quanto diventa?",
    opzioni: ["1.820 €", "1.680 €", "1.754 €", "70 €"],
    esatta: 0,
    spiegazione: "L'aumento è 1.750 × 4 : 100 = 70 €, quindi 1.750 + 70 = 1.820 €."
  },
  {
    id: "LOG-0204", argomento: "percentuali", livello: 2,
    testo: "18 è il 30% di quale numero?",
    opzioni: ["60", "48", "5,4", "120"],
    esatta: 0,
    spiegazione: "Se il 30% vale 18, il 100% vale 18 × 100 : 30 = 60."
  },
  {
    id: "LOG-0205", argomento: "percentuali", livello: 2,
    testo: "45 è il 75% di quale numero?",
    opzioni: ["33,75", "15", "60", "120"],
    esatta: 2,
    spiegazione: "Se il 75% vale 45, il 100% vale 45 × 100 : 75 = 60."
  },
  {
    id: "LOG-0206", argomento: "percentuali", livello: 2,
    testo: "9 è il 12% di quale numero?",
    opzioni: ["1,08", "150", "21", "75"],
    esatta: 3,
    spiegazione: "Se il 12% vale 9, il 100% vale 9 × 100 : 12 = 75."
  },
  {
    id: "LOG-0207", argomento: "percentuali", livello: 2,
    testo: "14 è il 35% di quale numero?",
    opzioni: ["49", "40", "4,9", "80"],
    esatta: 1,
    spiegazione: "Se il 35% vale 14, il 100% vale 14 × 100 : 35 = 40."
  },
  {
    id: "LOG-0208", argomento: "percentuali", livello: 2,
    testo: "36 è il 45% di quale numero?",
    opzioni: ["80", "160", "16,2", "81"],
    esatta: 0,
    spiegazione: "Se il 45% vale 36, il 100% vale 36 × 100 : 45 = 80."
  },
  {
    id: "LOG-0209", argomento: "percentuali", livello: 2,
    testo: "Un valore passa da 80 a 100. Qual è la variazione percentuale?",
    opzioni: ["−25%", "+20%", "+25%", "+30%"],
    esatta: 2,
    spiegazione: "La variazione è 20 su un valore di partenza di 80: 20 : 80 = 0,25, cioè +25%. Si divide sempre per il valore iniziale."
  },
  {
    id: "LOG-0210", argomento: "percentuali", livello: 2,
    testo: "Un valore passa da 500 a 400. Qual è la variazione percentuale?",
    opzioni: ["+20%", "−25%", "−20%", "−100%"],
    esatta: 2,
    spiegazione: "La variazione è −100 su un valore di partenza di 500: −100 : 500 = -0,2, cioè −20%. Si divide sempre per il valore iniziale."
  },
  {
    id: "LOG-0211", argomento: "percentuali", livello: 2,
    testo: "Un valore passa da 40 a 50. Qual è la variazione percentuale?",
    opzioni: ["+25%", "+20%", "+10%", "−25%"],
    esatta: 0,
    spiegazione: "La variazione è 10 su un valore di partenza di 40: 10 : 40 = 0,25, cioè +25%. Si divide sempre per il valore iniziale."
  },
  {
    id: "LOG-0212", argomento: "percentuali", livello: 2,
    testo: "Un valore passa da 250 a 300. Qual è la variazione percentuale?",
    opzioni: ["+20%", "−20%", "+50%", "+16,67%"],
    esatta: 0,
    spiegazione: "La variazione è 50 su un valore di partenza di 250: 50 : 250 = 0,2, cioè +20%. Si divide sempre per il valore iniziale."
  },
  {
    id: "LOG-0213", argomento: "proporzioni", livello: 1,
    testo: "3 biglietti costano 7,5 €. Quanto costano 8 biglietti uguali?",
    opzioni: ["15 €", "22,5 €", "12,5 €", "20 €"],
    esatta: 3,
    spiegazione: "Un biglietto costa 7,5 : 3 = 2,5 €, quindi 8 biglietti costano 2,5 × 8 = 20 €."
  },
  {
    id: "LOG-0214", argomento: "proporzioni", livello: 1,
    testo: "5 biglietti costano 12 €. Quanto costano 7 biglietti uguali?",
    opzioni: ["16,8 €", "14,4 €", "14 €", "19,2 €"],
    esatta: 0,
    spiegazione: "Un biglietto costa 12 : 5 = 2,4 €, quindi 7 biglietti costano 2,4 × 7 = 16,8 €."
  },
  {
    id: "LOG-0215", argomento: "proporzioni", livello: 1,
    testo: "4 biglietti costano 18 €. Quanto costano 10 biglietti uguali?",
    opzioni: ["45 €", "24 €", "49,5 €", "36 €"],
    esatta: 0,
    spiegazione: "Un biglietto costa 18 : 4 = 4,5 €, quindi 10 biglietti costano 4,5 × 10 = 45 €."
  },
  {
    id: "LOG-0216", argomento: "proporzioni", livello: 1,
    testo: "6 biglietti costano 4,2 €. Quanto costano 15 biglietti uguali?",
    opzioni: ["10,5 €", "11,2 €", "13,2 €", "9 €"],
    esatta: 0,
    spiegazione: "Un biglietto costa 4,2 : 6 = 0,7 €, quindi 15 biglietti costano 0,7 × 15 = 10,5 €."
  },
  {
    id: "LOG-0217", argomento: "proporzioni", livello: 1,
    testo: "2 biglietti costano 3,6 €. Quanto costano 9 biglietti uguali?",
    opzioni: ["16,2 €", "18 €", "10,6 €", "10,8 €"],
    esatta: 0,
    spiegazione: "Un biglietto costa 3,6 : 2 = 1,8 €, quindi 9 biglietti costano 1,8 × 9 = 16,2 €."
  },
  {
    id: "LOG-0218", argomento: "proporzioni", livello: 2,
    testo: "6 operai completano un lavoro in 10 giorni. Lavorando allo stesso ritmo, in quanti giorni lo completano 4 operai?",
    opzioni: ["6,67", "16", "12", "15"],
    esatta: 3,
    spiegazione: "È una proporzione inversa: più operai, meno giorni. Il lavoro vale 6 × 10 = 60 giornate, e 60 : 4 = 15 giorni."
  },
  {
    id: "LOG-0219", argomento: "proporzioni", livello: 2,
    testo: "3 operai completano un lavoro in 12 giorni. Lavorando allo stesso ritmo, in quanti giorni lo completano 9 operai?",
    opzioni: ["36", "5", "4", "6"],
    esatta: 2,
    spiegazione: "È una proporzione inversa: più operai, meno giorni. Il lavoro vale 3 × 12 = 36 giornate, e 36 : 9 = 4 giorni."
  },
  {
    id: "LOG-0220", argomento: "proporzioni", livello: 2,
    testo: "5 operai completano un lavoro in 8 giorni. Lavorando allo stesso ritmo, in quanti giorni lo completano 10 operai?",
    opzioni: ["3", "4", "5", "16"],
    esatta: 1,
    spiegazione: "È una proporzione inversa: più operai, meno giorni. Il lavoro vale 5 × 8 = 40 giornate, e 40 : 10 = 4 giorni."
  },
  {
    id: "LOG-0221", argomento: "proporzioni", livello: 2,
    testo: "8 operai completano un lavoro in 15 giorni. Lavorando allo stesso ritmo, in quanti giorni lo completano 12 operai?",
    opzioni: ["11", "9", "10", "22,5"],
    esatta: 2,
    spiegazione: "È una proporzione inversa: più operai, meno giorni. Il lavoro vale 8 × 15 = 120 giornate, e 120 : 12 = 10 giorni."
  },
  {
    id: "LOG-0222", argomento: "proporzioni", livello: 2,
    testo: "2 operai completano un lavoro in 30 giorni. Lavorando allo stesso ritmo, in quanti giorni lo completano 5 operai?",
    opzioni: ["13", "75", "12", "27"],
    esatta: 2,
    spiegazione: "È una proporzione inversa: più operai, meno giorni. Il lavoro vale 2 × 30 = 60 giornate, e 60 : 5 = 12 giorni."
  },
  {
    id: "LOG-0223", argomento: "proporzioni", livello: 1,
    testo: "Trova x nella proporzione 4 : 10 = 6 : x",
    opzioni: ["x = 15", "x = 12", "x = 16", "x = 19"],
    esatta: 0,
    spiegazione: "Il prodotto dei medi è uguale al prodotto degli estremi: 4 × x = 10 × 6 = 60, quindi x = 60 : 4 = 15."
  },
  {
    id: "LOG-0224", argomento: "proporzioni", livello: 1,
    testo: "Trova x nella proporzione 2 : 7 = 8 : x",
    opzioni: ["x = 13", "x = 28", "x = 30", "x = 29"],
    esatta: 1,
    spiegazione: "Il prodotto dei medi è uguale al prodotto degli estremi: 2 × x = 7 × 8 = 56, quindi x = 56 : 2 = 28."
  },
  {
    id: "LOG-0225", argomento: "proporzioni", livello: 1,
    testo: "Trova x nella proporzione 5 : 15 = 9 : x",
    opzioni: ["x = 28", "x = 27", "x = 3", "x = 19"],
    esatta: 1,
    spiegazione: "Il prodotto dei medi è uguale al prodotto degli estremi: 5 × x = 15 × 9 = 135, quindi x = 135 : 5 = 27."
  },
  {
    id: "LOG-0226", argomento: "proporzioni", livello: 1,
    testo: "Trova x nella proporzione 3 : 8 = 12 : x",
    opzioni: ["x = 32", "x = 17", "x = 35", "x = 33"],
    esatta: 0,
    spiegazione: "Il prodotto dei medi è uguale al prodotto degli estremi: 3 × x = 8 × 12 = 96, quindi x = 96 : 3 = 32."
  },
  {
    id: "LOG-0227", argomento: "proporzioni", livello: 1,
    testo: "Trova x nella proporzione 6 : 9 = 10 : x",
    opzioni: ["x = 21", "x = 16", "x = 15", "x = 13"],
    esatta: 2,
    spiegazione: "Il prodotto dei medi è uguale al prodotto degli estremi: 6 × x = 9 × 10 = 90, quindi x = 90 : 6 = 15."
  },
  {
    id: "LOG-0228", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 4x + 3 = 31",
    opzioni: ["x = 7", "x = 9", "x = 8", "x = 28"],
    esatta: 0,
    spiegazione: "4x = 31 − 3 = 28, quindi x = 28 : 4 = 7."
  },
  {
    id: "LOG-0229", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 5x − 2 = 23",
    opzioni: ["x = 7", "x = 5", "x = 6", "x = 25"],
    esatta: 1,
    spiegazione: "5x = 23 + 2 = 25, quindi x = 25 : 5 = 5."
  },
  {
    id: "LOG-0230", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 7x + 4 = 46",
    opzioni: ["x = 6", "x = 42", "x = 8", "x = 7"],
    esatta: 0,
    spiegazione: "7x = 46 − 4 = 42, quindi x = 42 : 7 = 6."
  },
  {
    id: "LOG-0231", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 3x − 9 = 0",
    opzioni: ["x = 9", "x = 3", "x = 4", "x = −3"],
    esatta: 1,
    spiegazione: "3x = 0 + 9 = 9, quindi x = 9 : 3 = 3."
  },
  {
    id: "LOG-0232", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 6x + 5 = −7",
    opzioni: ["x = −1", "x = −2", "x = −12", "x = 0"],
    esatta: 1,
    spiegazione: "6x = −7 − 5 = −12, quindi x = −12 : 6 = −2."
  },
  {
    id: "LOG-0233", argomento: "equazioni", livello: 1,
    testo: "Risolvi: 2x + 11 = 3",
    opzioni: ["x = −4", "x = 7", "x = −8", "x = −3"],
    esatta: 0,
    spiegazione: "2x = 3 − 11 = −8, quindi x = −8 : 2 = −4."
  },
  {
    id: "LOG-0234", argomento: "equazioni", livello: 2,
    testo: "Risolvi: 5x + 2 = 3x + 10",
    opzioni: ["x = 1", "x = 5", "x = 4", "x = 6"],
    esatta: 2,
    spiegazione: "Porto le x a sinistra e i numeri a destra: 5x − 3x = 10 − 2, cioè 2x = 8, quindi x = 4."
  },
  {
    id: "LOG-0235", argomento: "equazioni", livello: 2,
    testo: "Risolvi: 7x − 1 = 2x + 14",
    opzioni: ["x = 3", "x = 1", "x = 4", "x = 6"],
    esatta: 0,
    spiegazione: "Porto le x a sinistra e i numeri a destra: 7x − 2x = 14 + 1, cioè 5x = 15, quindi x = 3."
  },
  {
    id: "LOG-0236", argomento: "equazioni", livello: 2,
    testo: "Risolvi: 4x + 9 = x + 3",
    opzioni: ["x = 4", "x = −4", "x = −2", "x = −1"],
    esatta: 2,
    spiegazione: "Porto le x a sinistra e i numeri a destra: 4x − 1x = 3 − 9, cioè 3x = -6, quindi x = −2."
  },
  {
    id: "LOG-0237", argomento: "equazioni", livello: 2,
    testo: "Risolvi: 6x − 5 = 2x + 7",
    opzioni: ["x = 4", "x = 3", "x = 1", "x = 6"],
    esatta: 1,
    spiegazione: "Porto le x a sinistra e i numeri a destra: 6x − 2x = 7 + 5, cioè 4x = 12, quindi x = 3."
  },
  {
    id: "LOG-0238", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 2/5 + 1/10?",
    opzioni: ["1/5", "1/25", "4", "1/2"],
    esatta: 3,
    spiegazione: "Si portano allo stesso denominatore e si sommano i numeratori: il risultato, ridotto ai minimi termini, è 1/2."
  },
  {
    id: "LOG-0239", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 3/4 − 2/3?",
    opzioni: ["5/7", "1/2", "9/8", "1/12"],
    esatta: 3,
    spiegazione: "Si portano allo stesso denominatore e si sottraggono i numeratori: il risultato, ridotto ai minimi termini, è 1/12."
  },
  {
    id: "LOG-0240", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 5/6 + 1/4?",
    opzioni: ["5/24", "3/5", "10/3", "13/12"],
    esatta: 3,
    spiegazione: "Si portano allo stesso denominatore e si sommano i numeratori: il risultato, ridotto ai minimi termini, è 13/12."
  },
  {
    id: "LOG-0241", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 4/9 × 3/4?",
    opzioni: ["16/27", "1/3", "4/9", "7/13"],
    esatta: 1,
    spiegazione: "Si moltiplicano numeratori e denominatori: (4 × 3)/(9 × 4) = 1/3, semplificato 1/3."
  },
  {
    id: "LOG-0242", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 7/8 : 7/4?",
    opzioni: ["1/2", "49/32", "5/8", "7/6"],
    esatta: 0,
    spiegazione: "Dividere per una frazione vuol dire moltiplicare per la sua inversa: 7/8 × 4/7 = 1/2."
  },
  {
    id: "LOG-0243", argomento: "frazioni", livello: 2,
    testo: "Quanto fa 2/3 + 3/5?",
    opzioni: ["10/9", "19/15", "2/5", "5/8"],
    esatta: 1,
    spiegazione: "Si portano allo stesso denominatore e si sommano i numeratori: il risultato, ridotto ai minimi termini, è 19/15."
  },
  {
    id: "LOG-0244", argomento: "frazioni", livello: 1,
    testo: "Quanto sono i 3/5 di 40?",
    opzioni: ["32", "16", "24", "8"],
    esatta: 2,
    spiegazione: "Si divide per il denominatore e si moltiplica per il numeratore: 40 : 5 = 8, poi × 3 = 24."
  },
  {
    id: "LOG-0245", argomento: "frazioni", livello: 1,
    testo: "Quanto sono i 2/7 di 63?",
    opzioni: ["9", "45", "27", "18"],
    esatta: 3,
    spiegazione: "Si divide per il denominatore e si moltiplica per il numeratore: 63 : 7 = 9, poi × 2 = 18."
  },
  {
    id: "LOG-0246", argomento: "frazioni", livello: 1,
    testo: "Quanto sono i 5/8 di 96?",
    opzioni: ["12", "36", "60", "72"],
    esatta: 2,
    spiegazione: "Si divide per il denominatore e si moltiplica per il numeratore: 96 : 8 = 12, poi × 5 = 60."
  },
  {
    id: "LOG-0247", argomento: "frazioni", livello: 1,
    testo: "Quanto sono i 3/4 di 180?",
    opzioni: ["240", "45", "135", "145"],
    esatta: 2,
    spiegazione: "Si divide per il denominatore e si moltiplica per il numeratore: 180 : 4 = 45, poi × 3 = 135."
  },
  {
    id: "LOG-0248", argomento: "divisibilità", livello: 2,
    testo: "Qual è il massimo comune divisore (MCD) di 24 e 36?",
    opzioni: ["12", "6", "72", "36"],
    esatta: 0,
    spiegazione: "Il MCD è il numero più grande che divide sia 24 sia 36: 24 = 12 × 2 e 36 = 12 × 3, e 2 e 3 non hanno altri divisori comuni. (72 è invece il mcm.)"
  },
  {
    id: "LOG-0249", argomento: "divisibilità", livello: 2,
    testo: "Qual è il massimo comune divisore (MCD) di 18 e 30?",
    opzioni: ["3", "18", "6", "90"],
    esatta: 2,
    spiegazione: "Il MCD è il numero più grande che divide sia 18 sia 30: 18 = 6 × 3 e 30 = 6 × 5, e 3 e 5 non hanno altri divisori comuni. (90 è invece il mcm.)"
  },
  {
    id: "LOG-0250", argomento: "divisibilità", livello: 2,
    testo: "Qual è il massimo comune divisore (MCD) di 42 e 56?",
    opzioni: ["168", "42", "7", "14"],
    esatta: 3,
    spiegazione: "Il MCD è il numero più grande che divide sia 42 sia 56: 42 = 14 × 3 e 56 = 14 × 4, e 3 e 4 non hanno altri divisori comuni. (168 è invece il mcm.)"
  },

  // ===== Blocco 6 (LOG-0251 – LOG-0300) =====
  {
    id: "LOG-0251", argomento: "divisibilità", livello: 2,
    testo: "Qual è il massimo comune divisore (MCD) di 45 e 75?",
    opzioni: ["15", "45", "30", "225"],
    esatta: 0,
    spiegazione: "Il MCD è il numero più grande che divide sia 45 sia 75: 45 = 15 × 3 e 75 = 15 × 5, e 3 e 5 non hanno altri divisori comuni. (225 è invece il mcm.)"
  },
  {
    id: "LOG-0252", argomento: "divisibilità", livello: 1,
    testo: "Qual è il minimo comune multiplo (mcm) di 4 e 6?",
    opzioni: ["2", "24", "6", "12"],
    esatta: 3,
    spiegazione: "Il mcm è il più piccolo numero divisibile sia per 4 sia per 6: 12 = 4 × 3 = 6 × 2."
  },
  {
    id: "LOG-0253", argomento: "divisibilità", livello: 1,
    testo: "Qual è il minimo comune multiplo (mcm) di 9 e 12?",
    opzioni: ["108", "36", "3", "72"],
    esatta: 1,
    spiegazione: "Il mcm è il più piccolo numero divisibile sia per 9 sia per 12: 36 = 9 × 4 = 12 × 3."
  },
  {
    id: "LOG-0254", argomento: "divisibilità", livello: 1,
    testo: "Qual è il minimo comune multiplo (mcm) di 10 e 15?",
    opzioni: ["5", "150", "60", "30"],
    esatta: 3,
    spiegazione: "Il mcm è il più piccolo numero divisibile sia per 10 sia per 15: 30 = 10 × 3 = 15 × 2."
  },
  {
    id: "LOG-0255", argomento: "divisibilità", livello: 1,
    testo: "Qual è il minimo comune multiplo (mcm) di 8 e 12?",
    opzioni: ["48", "96", "4", "24"],
    esatta: 3,
    spiegazione: "Il mcm è il più piccolo numero divisibile sia per 8 sia per 12: 24 = 8 × 3 = 12 × 2."
  },
  {
    id: "LOG-0256", argomento: "calcolo", livello: 1,
    testo: "Qual è la media aritmetica di 6, 9, 12 e 13?",
    opzioni: ["11", "40", "10", "9"],
    esatta: 2,
    spiegazione: "Somma: 6 + 9 + 12 + 13 = 40. Divisa per 4 numeri: 10."
  },
  {
    id: "LOG-0257", argomento: "calcolo", livello: 1,
    testo: "Qual è la media aritmetica di 15, 20, 25, 30 e 35?",
    opzioni: ["125", "25", "26", "24"],
    esatta: 1,
    spiegazione: "Somma: 15 + 20 + 25 + 30 + 35 = 125. Divisa per 5 numeri: 25."
  },
  {
    id: "LOG-0258", argomento: "calcolo", livello: 1,
    testo: "Qual è la media aritmetica di 7, 7, 10 e 16?",
    opzioni: ["11", "40", "9", "10"],
    esatta: 3,
    spiegazione: "Somma: 7 + 7 + 10 + 16 = 40. Divisa per 4 numeri: 10."
  },
  {
    id: "LOG-0259", argomento: "calcolo", livello: 2,
    testo: "La media di 4 numeri è 15. Tre di questi sono 12, 18 e 10. Qual è l'ultimo?",
    opzioni: ["20", "12", "15", "24"],
    esatta: 0,
    spiegazione: "La somma di tutti i numeri deve essere 15 × 4 = 60. Quelli noti fanno 40, quindi l'ultimo è 60 − 40 = 20."
  },
  {
    id: "LOG-0260", argomento: "calcolo", livello: 2,
    testo: "La media di 5 numeri è 7. Quattro di questi sono 5, 9, 6 e 8. Qual è l'ultimo?",
    opzioni: ["3", "7", "2", "12"],
    esatta: 1,
    spiegazione: "La somma di tutti i numeri deve essere 7 × 5 = 35. Quelli noti fanno 28, quindi l'ultimo è 35 − 28 = 7."
  },
  {
    id: "LOG-0261", argomento: "problemi", livello: 2,
    testo: "Un veicolo viaggia a 60 km/h. Quanti km percorre in 45 minuti?",
    opzioni: ["80 km", "60 km", "27 km", "45 km"],
    esatta: 3,
    spiegazione: "45 minuti sono 3/4 di ora: 60 × 45 : 60 = 45 km."
  },
  {
    id: "LOG-0262", argomento: "problemi", livello: 2,
    testo: "Un veicolo viaggia a 90 km/h. Quanti km percorre in 20 minuti?",
    opzioni: ["18 km", "270 km", "30 km", "52,5 km"],
    esatta: 2,
    spiegazione: "20 minuti sono 1/3 di ora: 90 × 20 : 60 = 30 km."
  },
  {
    id: "LOG-0263", argomento: "problemi", livello: 2,
    testo: "Un veicolo viaggia a 48 km/h. Quanti km percorre in 75 minuti?",
    opzioni: ["36 km", "38,4 km", "60 km", "72 km"],
    esatta: 2,
    spiegazione: "75 minuti sono 5/4 di ora: 48 × 75 : 60 = 60 km."
  },
  {
    id: "LOG-0264", argomento: "problemi", livello: 2,
    testo: "Un veicolo viaggia a 24 km/h. Quanti km percorre in 50 minuti?",
    opzioni: ["12 km", "28,8 km", "26 km", "20 km"],
    esatta: 3,
    spiegazione: "50 minuti sono 5/6 di ora: 24 × 50 : 60 = 20 km."
  },
  {
    id: "LOG-0265", argomento: "problemi", livello: 2,
    testo: "Quanto tempo serve per percorrere 210 km alla velocità costante di 70 km/h?",
    opzioni: ["3 ore e 30 minuti", "4 ore", "2 ore e 30 minuti", "3 ore"],
    esatta: 3,
    spiegazione: "Tempo = distanza : velocità = 210 : 70 = 3 ore, cioè 3 ore."
  },
  {
    id: "LOG-0266", argomento: "problemi", livello: 2,
    testo: "Quanto tempo serve per percorrere 45 km alla velocità costante di 18 km/h?",
    opzioni: ["2 ore e 40 minuti", "2 ore e 30 minuti", "3 ore e 30 minuti", "2 ore e 50 minuti"],
    esatta: 1,
    spiegazione: "Tempo = distanza : velocità = 45 : 18 = 2,5 ore, cioè 2 ore e 30 minuti. Attenzione: 0,5 ore sono 30 minuti, non 50."
  },
  {
    id: "LOG-0267", argomento: "problemi", livello: 2,
    testo: "Quanto tempo serve per percorrere 330 km alla velocità costante di 60 km/h?",
    opzioni: ["5 ore e 50 minuti", "5 ore e 40 minuti", "5 ore e 30 minuti", "6 ore e 30 minuti"],
    esatta: 2,
    spiegazione: "Tempo = distanza : velocità = 330 : 60 = 5,5 ore, cioè 5 ore e 30 minuti. Attenzione: 0,5 ore sono 30 minuti, non 50."
  },
  {
    id: "LOG-0268", argomento: "calendario", livello: 2,
    testo: "Oggi è lunedì. Che giorno della settimana sarà tra 30 giorni?",
    opzioni: ["Lunedì", "Mercoledì", "Martedì", "Giovedì"],
    esatta: 1,
    spiegazione: "30 giorni sono 4 settimane complete e 2 giorni. Le settimane complete riportano allo stesso giorno, quindi conta solo 2: lunedì + 2 = mercoledì."
  },
  {
    id: "LOG-0269", argomento: "calendario", livello: 2,
    testo: "Oggi è venerdì. Che giorno della settimana sarà tra 45 giorni?",
    opzioni: ["Martedì", "Lunedì", "Mercoledì", "Domenica"],
    esatta: 1,
    spiegazione: "45 giorni sono 6 settimane complete e 3 giorni. Le settimane complete riportano allo stesso giorno, quindi conta solo 3: venerdì + 3 = lunedì."
  },
  {
    id: "LOG-0270", argomento: "calendario", livello: 2,
    testo: "Oggi è domenica. Che giorno della settimana sarà tra 17 giorni?",
    opzioni: ["Giovedì", "Domenica", "Mercoledì", "Martedì"],
    esatta: 2,
    spiegazione: "17 giorni sono 2 settimane complete e 3 giorni. Le settimane complete riportano allo stesso giorno, quindi conta solo 3: domenica + 3 = mercoledì."
  },
  {
    id: "LOG-0271", argomento: "calendario", livello: 2,
    testo: "Oggi è mercoledì. Che giorno della settimana sarà tra 365 giorni?",
    opzioni: ["Mercoledì", "Lunedì", "Giovedì", "Venerdì"],
    esatta: 2,
    spiegazione: "365 giorni sono 52 settimane complete e 1 giorno (52 × 7 = 364). Le settimane complete riportano allo stesso giorno, quindi conta solo quel giorno in più: mercoledì + 1 = giovedì. Attenzione: la domanda conta i giorni, non dice «tra un anno», quindi febbraio di 28 o 29 giorni non cambia nulla. Sarebbe diverso con «tra un anno»: se in mezzo c'è un 29 febbraio, un anno dura 366 giorni e si arriverebbe a venerdì."
  },
  {
    id: "LOG-0272", argomento: "calendario", livello: 2,
    testo: "Oggi è giovedì. Che giorno della settimana sarà tra 50 giorni?",
    opzioni: ["Venerdì", "Domenica", "Giovedì", "Sabato"],
    esatta: 0,
    spiegazione: "50 giorni sono 7 settimane complete e 1 giorno. Le settimane complete riportano allo stesso giorno, quindi conta solo 1: giovedì + 1 = venerdì."
  },
  {
    id: "LOG-0273", argomento: "calendario", livello: 2,
    testo: "Oggi è mercoledì. Che giorno della settimana era 10 giorni fa?",
    opzioni: ["Martedì", "Domenica", "Sabato", "Lunedì"],
    esatta: 1,
    spiegazione: "10 giorni sono 1 settimane e 3 giorni: basta tornare indietro di 3 giorni da mercoledì, e si arriva a domenica."
  },
  {
    id: "LOG-0274", argomento: "calendario", livello: 2,
    testo: "Oggi è sabato. Che giorno della settimana era 22 giorni fa?",
    opzioni: ["Sabato", "Domenica", "Giovedì", "Venerdì"],
    esatta: 3,
    spiegazione: "22 giorni sono 3 settimane e 1 giorno: basta tornare indietro di 1 giorno da sabato, e si arriva a venerdì."
  },
  {
    id: "LOG-0275", argomento: "orologi", livello: 2,
    testo: "Che angolo (il minore) formano le lancette di un orologio alle ore 2:00?",
    opzioni: ["40°", "60°", "90°", "300°"],
    esatta: 1,
    spiegazione: "Ogni ora del quadrante vale 360° : 12 = 30°. Alle 2:00 le lancette sono a 2 ore di distanza: 2 × 30° = 60°."
  },
  {
    id: "LOG-0276", argomento: "orologi", livello: 2,
    testo: "Che angolo (il minore) formano le lancette di un orologio alle ore 5:00?",
    opzioni: ["180°", "210°", "100°", "150°"],
    esatta: 3,
    spiegazione: "Ogni ora del quadrante vale 360° : 12 = 30°. Alle 5:00 le lancette sono a 5 ore di distanza: 5 × 30° = 150°."
  },
  {
    id: "LOG-0277", argomento: "orologi", livello: 2,
    testo: "Che angolo (il minore) formano le lancette di un orologio alle ore 8:00?",
    opzioni: ["240°", "150°", "120°", "160°"],
    esatta: 2,
    spiegazione: "Ogni ora del quadrante vale 360° : 12 = 30°. Alle 8:00 le lancette sono a 8 ore di distanza: 8 × 30° = 240°, e l'angolo minore è 360° − 240° = 120°."
  },
  {
    id: "LOG-0278", argomento: "calcolo", livello: 1,
    testo: "A quante ore e minuti corrispondono 150 minuti?",
    opzioni: ["3 ore e 30 minuti", "1 ora e 50 minuti", "2 ore e 30 minuti", "2 ore e 40 minuti"],
    esatta: 2,
    spiegazione: "150 : 60 = 2 con resto 30: quindi 2 ore e 30 minuti. Un'ora ha 60 minuti, non 100."
  },
  {
    id: "LOG-0279", argomento: "calcolo", livello: 1,
    testo: "A quante ore e minuti corrispondono 405 minuti?",
    opzioni: ["6 ore e 45 minuti", "6 ore e 55 minuti", "7 ore e 45 minuti", "4 ore e 5 minuti"],
    esatta: 0,
    spiegazione: "405 : 60 = 6 con resto 45: quindi 6 ore e 45 minuti. Un'ora ha 60 minuti, non 100."
  },
  {
    id: "LOG-0280", argomento: "calcolo", livello: 1,
    testo: "A quante ore e minuti corrispondono 1.000 minuti?",
    opzioni: ["16 ore e 50 minuti", "16 ore e 40 minuti", "15 ore e 40 minuti", "17 ore e 40 minuti"],
    esatta: 1,
    spiegazione: "1.000 : 60 = 16 con resto 40: quindi 16 ore e 40 minuti. Un'ora ha 60 minuti, non 100."
  },
  {
    id: "LOG-0281", argomento: "probabilità", livello: 2,
    testo: "Si lancia un dado a sei facce. Qual è la probabilità di ottenere un multiplo di 3?",
    opzioni: ["1/3", "1/2", "2/3", "1/6"],
    esatta: 0,
    spiegazione: "I multipli di 3 sono 3 e 6: 2 casi su 6, cioè 1/3."
  },
  {
    id: "LOG-0282", argomento: "probabilità", livello: 2,
    testo: "Si lancia un dado a sei facce. Qual è la probabilità di NON ottenere 6?",
    opzioni: ["5/6", "2/3", "1/6", "1/2"],
    esatta: 0,
    spiegazione: "I casi favorevoli sono 5 (da 1 a 5) su 6: 5/6. È anche 1 − 1/6."
  },
  {
    id: "LOG-0283", argomento: "probabilità", livello: 2,
    testo: "Un'urna contiene 4 palline bianche e 6 nere. Qual è la probabilità di estrarre una pallina bianca?",
    opzioni: ["2/3", "1/4", "2/5", "3/5"],
    esatta: 2,
    spiegazione: "Le palline bianche sono 4 su 10: 4/10 = 2/5. (2/3 sarebbe il rapporto bianche/nere, non la probabilità.)"
  },
  {
    id: "LOG-0284", argomento: "probabilità", livello: 2,
    testo: "Da un mazzo di 40 carte napoletane (4 semi da 10 carte) si estrae una carta. Qual è la probabilità che sia una figura (fante, cavallo o re)?",
    opzioni: ["3/40", "3/10", "1/4", "1/10"],
    esatta: 1,
    spiegazione: "Ogni seme ha 3 figure, quindi 12 figure su 40 carte: 12/40 = 3/10."
  },
  {
    id: "LOG-0285", argomento: "probabilità", livello: 2,
    testo: "Si lanciano due monete. Qual è la probabilità di ottenere una testa e una croce?",
    opzioni: ["3/4", "1/2", "1/3", "1/4"],
    esatta: 1,
    spiegazione: "I casi possibili sono 4: TT, TC, CT, CC. Quelli con una testa e una croce sono 2 (TC e CT): 2/4 = 1/2."
  },
  {
    id: "LOG-0286", argomento: "probabilità", livello: 2,
    testo: "Si lanciano due dadi. Qual è la probabilità che escano due 6?",
    opzioni: ["1/18", "1/12", "1/36", "1/6"],
    esatta: 2,
    spiegazione: "Le coppie possibili sono 6 × 6 = 36 e solo una è (6, 6): 1/36."
  },
  {
    id: "LOG-0287", argomento: "combinatoria", livello: 2,
    testo: "In quanti modi diversi si possono mettere in fila 5 persone?",
    opzioni: ["32", "120", "25", "20"],
    esatta: 1,
    spiegazione: "Per il primo posto ci sono 5 scelte, poi 4, e così via: 5 × 4 × 3 × 2 × 1 = 120."
  },
  {
    id: "LOG-0288", argomento: "combinatoria", livello: 2,
    testo: "In quanti modi diversi si possono mettere in fila 6 persone?",
    opzioni: ["30", "720", "64", "36"],
    esatta: 1,
    spiegazione: "Per il primo posto ci sono 6 scelte, poi 5, e così via: 6 × 5 × 4 × 3 × 2 × 1 = 720."
  },
  {
    id: "LOG-0289", argomento: "combinatoria", livello: 3,
    testo: "In un gruppo di 5 persone ognuna stringe la mano a tutte le altre una sola volta. Quante strette di mano ci sono?",
    opzioni: ["20", "10", "15", "25"],
    esatta: 1,
    spiegazione: "Ognuno stringe 4 mani: 5 × 4 = 20, ma così ogni stretta è contata due volte. 20 : 2 = 10."
  },
  {
    id: "LOG-0290", argomento: "combinatoria", livello: 3,
    testo: "In un gruppo di 10 persone ognuna stringe la mano a tutte le altre una sola volta. Quante strette di mano ci sono?",
    opzioni: ["100", "45", "20", "90"],
    esatta: 1,
    spiegazione: "Ognuno stringe 9 mani: 10 × 9 = 90, ma così ogni stretta è contata due volte. 90 : 2 = 45."
  },
  {
    id: "LOG-0291", argomento: "combinatoria", livello: 1,
    testo: "Per un panino si sceglie un tipo di pane tra 4, un ripieno tra 3 e una salsa tra 2. Quanti panini diversi si possono comporre?",
    opzioni: ["24", "14", "9", "48"],
    esatta: 0,
    spiegazione: "Ogni scelta si combina con tutte le altre: 4 × 3 × 2 = 24."
  },
  {
    id: "LOG-0292", argomento: "combinatoria", livello: 1,
    testo: "Per un panino si sceglie un tipo di pane tra 5, un ripieno tra 2 e una salsa tra 3. Quanti panini diversi si possono comporre?",
    opzioni: ["30", "60", "13", "10"],
    esatta: 0,
    spiegazione: "Ogni scelta si combina con tutte le altre: 5 × 2 × 3 = 30."
  },
  {
    id: "LOG-0293", argomento: "problemi", livello: 2,
    testo: "Due fratelli hanno in tutto 36 figurine. Il più grande ne ha il triplo di quelle del più piccolo. Quante ne ha il più grande?",
    opzioni: ["9", "12", "24", "27"],
    esatta: 3,
    spiegazione: "Il piccolo ha 1 parte e il grande 3 parti: 4 parti in tutto. Una parte vale 36 : 4 = 9, quindi il grande ne ha 3 × 9 = 27."
  },
  {
    id: "LOG-0294", argomento: "problemi", livello: 2,
    testo: "Due fratelli hanno in tutto 45 figurine. Il più grande ne ha il quadruplo di quelle del più piccolo. Quante ne ha il più grande?",
    opzioni: ["36", "11", "34", "9"],
    esatta: 0,
    spiegazione: "Il piccolo ha 1 parte e il grande 4 parti: 5 parti in tutto. Una parte vale 45 : 5 = 9, quindi il grande ne ha 4 × 9 = 36."
  },
  {
    id: "LOG-0295", argomento: "problemi", livello: 2,
    testo: "Due fratelli hanno in tutto 60 figurine. Il più grande ne ha il quintuplo di quelle del più piccolo. Quante ne ha il più grande?",
    opzioni: ["50", "12", "10", "48"],
    esatta: 0,
    spiegazione: "Il piccolo ha 1 parte e il grande 5 parti: 6 parti in tutto. Una parte vale 60 : 6 = 10, quindi il grande ne ha 5 × 10 = 50."
  },
  {
    id: "LOG-0296", argomento: "problemi", livello: 3,
    testo: "Una madre ha 35 anni e il figlio 5. Tra quanti anni la madre avrà il triplo degli anni del figlio?",
    opzioni: ["10", "8", "30", "12"],
    esatta: 0,
    spiegazione: "35 + x = 3 × (5 + x), quindi 35 + x = 15 + 3x e 20 = 2x: x = 10. Prova: 45 = 3 × 15."
  },
  {
    id: "LOG-0297", argomento: "problemi", livello: 3,
    testo: "Una madre ha 44 anni e il figlio 12. Tra quanti anni la madre avrà il doppio degli anni del figlio?",
    opzioni: ["18", "22", "20", "32"],
    esatta: 2,
    spiegazione: "44 + x = 2 × (12 + x), quindi 44 + x = 24 + 2x e 20 = 1x: x = 20. Prova: 64 = 2 × 32."
  },
  {
    id: "LOG-0298", argomento: "problemi", livello: 3,
    testo: "Una madre ha 50 anni e il figlio 14. Tra quanti anni la madre avrà il triplo degli anni del figlio?",
    opzioni: ["2", "4", "6", "36"],
    esatta: 1,
    spiegazione: "50 + x = 3 × (14 + x), quindi 50 + x = 42 + 3x e 8 = 2x: x = 4. Prova: 54 = 3 × 18."
  },
  {
    id: "LOG-0299", argomento: "problemi", livello: 3,
    testo: "In un parcheggio ci sono 25 veicoli tra auto e moto, con 80 ruote in tutto. Quante sono le auto?",
    opzioni: ["15", "18", "10", "20"],
    esatta: 0,
    spiegazione: "Se fossero tutte moto le ruote sarebbero 25 × 2 = 50. Ogni auto ne aggiunge 2: (80 − 50) : 2 = 15 auto. Prova: 15 × 4 + 10 × 2 = 80."
  },
  {
    id: "LOG-0300", argomento: "problemi", livello: 3,
    testo: "In un parcheggio ci sono 40 veicoli tra auto e moto, con 110 ruote in tutto. Quante sono le auto?",
    opzioni: ["15", "25", "27", "20"],
    esatta: 0,
    spiegazione: "Se fossero tutte moto le ruote sarebbero 40 × 2 = 80. Ogni auto ne aggiunge 2: (110 − 80) : 2 = 15 auto. Prova: 15 × 4 + 25 × 2 = 110."
  },

  // ===== Blocco 7 (LOG-0301 – LOG-0350) =====
  {
    id: "LOG-0301", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 12 ore, un altro in 6 ore. Aperti insieme, in quanto tempo la riempiono?",
    opzioni: ["9 ore", "4 ore", "18 ore", "6 ore"],
    esatta: 1,
    spiegazione: "In un'ora riempiono 1/12 + 1/6 = 1/4 della vasca. Il tempo è l'inverso: 4 ore, cioè 4 ore."
  },
  {
    id: "LOG-0302", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 10 ore, un altro in 15 ore. Aperti insieme, in quanto tempo la riempiono?",
    opzioni: ["12,5 ore", "6 ore", "5 ore", "25 ore"],
    esatta: 1,
    spiegazione: "In un'ora riempiono 1/10 + 1/15 = 1/6 della vasca. Il tempo è l'inverso: 6 ore, cioè 6 ore."
  },
  {
    id: "LOG-0303", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 20 ore, un altro in 30 ore. Aperti insieme, in quanto tempo la riempiono?",
    opzioni: ["10 ore", "50 ore", "25 ore", "12 ore"],
    esatta: 3,
    spiegazione: "In un'ora riempiono 1/20 + 1/30 = 1/12 della vasca. Il tempo è l'inverso: 12 ore, cioè 12 ore."
  },
  {
    id: "LOG-0304", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Tutti i pittori sono artisti. Nessun artista è noioso.» Quale conclusione è corretta?",
    opzioni: ["Alcuni pittori sono noiosi", "Tutti gli artisti sono pittori", "Nessun artista è pittore", "Nessun pittore è noioso"],
    esatta: 3,
    spiegazione: "I pittori stanno tutti dentro gli artisti, e nessun artista è noioso: quindi nessun pittore lo è."
  },
  {
    id: "LOG-0305", argomento: "ragionamento deduttivo", livello: 3,
    testo: "«Alcuni studenti sono atleti. Nessun atleta fuma.» Quale conclusione è corretta?",
    opzioni: ["Alcuni studenti fumano", "Tutti gli atleti sono studenti", "Alcuni studenti non fumano", "Nessuno studente fuma"],
    esatta: 2,
    spiegazione: "Gli studenti che sono atleti non fumano, quindi almeno alcuni studenti non fumano. Degli altri studenti non si sa nulla."
  },
  {
    id: "LOG-0306", argomento: "ragionamento deduttivo", livello: 1,
    testo: "«Tutti i cani sono animali.» Fido non è un animale. Cosa si può concludere?",
    opzioni: ["Non si può dire nulla", "Fido è un gatto", "Fido non è un cane", "Fido è un cane"],
    esatta: 2,
    spiegazione: "Se Fido fosse un cane sarebbe un animale. Non è un animale, quindi non può essere un cane."
  },
  {
    id: "LOG-0307", argomento: "ragionamento deduttivo", livello: 1,
    testo: "«Ogni impiegato di questo ufficio ha un badge.» Luca non ha il badge. Cosa si può concludere?",
    opzioni: ["Nessun impiegato ha il badge", "Luca ha perso il badge", "Luca è un impiegato di questo ufficio", "Luca non è un impiegato di questo ufficio"],
    esatta: 3,
    spiegazione: "Tutti gli impiegati hanno il badge: chi non ce l'ha non può essere un impiegato di quell'ufficio."
  },
  {
    id: "LOG-0308", argomento: "ragionamento deduttivo", livello: 3,
    testo: "«Nessun rettile ha le piume. Alcuni animali con le piume volano.» Quale affermazione è corretta?",
    opzioni: ["Tutti gli animali che volano hanno le piume", "Nessun rettile vola", "Alcuni rettili volano", "Dalle premesse non si può stabilire se qualche rettile voli"],
    esatta: 3,
    spiegazione: "Le premesse dicono solo che i rettili non stanno tra gli animali con le piume. Sugli animali che volano senza piume non dicono nulla, quindi sui rettili che volano non si può concludere niente."
  },
  {
    id: "LOG-0309", argomento: "ragionamento deduttivo", livello: 2,
    testo: "«Se c'è il sole, vado al mare.» Oggi non sono andato al mare. Cosa si può concludere?",
    opzioni: ["Oggi c'era il sole", "Oggi pioveva", "Non si può concludere nulla", "Oggi non c'era il sole"],
    esatta: 3,
    spiegazione: "Se ci fosse stato il sole sarei andato al mare. Non ci sono andato, quindi il sole non c'era. Che piovesse invece non si può dire."
  },
  {
    id: "LOG-0310", argomento: "ragionamento deduttivo", livello: 3,
    testo: "«Se c'è il sole, vado al mare.» Oggi non c'è il sole. Cosa si può concludere?",
    opzioni: ["Non si può stabilire se vado al mare", "Non vado al mare", "Vado al mare", "Piove"],
    esatta: 0,
    spiegazione: "La frase dice cosa succede quando c'è il sole, non quando manca. Senza sole potrei andare al mare lo stesso: è l'errore chiamato «negazione dell'antecedente»."
  },
  {
    id: "LOG-0311", argomento: "ragionamento deduttivo", livello: 3,
    testo: "«Per guidare un'auto è necessario avere la patente.» Marco ha la patente. Cosa si può concludere?",
    opzioni: ["Marco guida solo di giorno", "Marco non guida", "Non si può stabilire se Marco guidi", "Marco guida"],
    esatta: 2,
    spiegazione: "La patente è necessaria per guidare, ma non basta: avere la patente non obbliga a guidare."
  },
  {
    id: "LOG-0312", argomento: "ragionamento deduttivo", livello: 3,
    testo: "«Solo se studi superi l'esame.» Hai superato l'esame. Cosa si può concludere?",
    opzioni: ["Non hai studiato", "Hai studiato", "L'esame era facile", "Non si può concludere nulla"],
    esatta: 1,
    spiegazione: "«Solo se» indica una condizione necessaria: senza studio non si supera l'esame. Se l'hai superato, quindi, hai studiato."
  },
  {
    id: "LOG-0313", argomento: "negazioni", livello: 2,
    testo: "Qual è la negazione di «Oggi tutti i treni sono in orario»?",
    opzioni: ["Oggi alcuni treni sono in orario", "Oggi tutti i treni sono in ritardo", "Oggi nessun treno è in orario", "Oggi almeno un treno non è in orario"],
    esatta: 3,
    spiegazione: "Per rendere falso «tutti» basta un solo treno non in orario. «Nessuno» o «tutti in ritardo» sono troppo forti."
  },
  {
    id: "LOG-0314", argomento: "negazioni", livello: 3,
    testo: "Qual è la negazione di «Luca è alto e simpatico»?",
    opzioni: ["Luca è alto ma antipatico", "Luca non è alto oppure non è simpatico", "Luca è basso e antipatico", "Luca non è alto e non è simpatico"],
    esatta: 1,
    spiegazione: "Una frase con «e» è falsa quando manca almeno una delle due cose. È una delle leggi di De Morgan."
  },
  {
    id: "LOG-0315", argomento: "negazioni", livello: 2,
    testo: "Qual è la negazione di «Arrivo sempre in ritardo»?",
    opzioni: ["Non arrivo mai in ritardo", "Qualche volta arrivo in ritardo", "Arrivo sempre in anticipo", "Qualche volta non arrivo in ritardo"],
    esatta: 3,
    spiegazione: "Per rendere falso «sempre» basta una volta in cui non arrivo in ritardo. «Mai» è troppo forte."
  },
  {
    id: "LOG-0316", argomento: "negazioni", livello: 3,
    testo: "Qual è la negazione di «Ogni giorno qualcuno chiama in ufficio»?",
    opzioni: ["Nessun giorno qualcuno chiama in ufficio", "Ogni giorno nessuno chiama in ufficio", "Qualche giorno qualcuno chiama in ufficio", "C'è almeno un giorno in cui nessuno chiama in ufficio"],
    esatta: 3,
    spiegazione: "La frase è falsa se esiste almeno un giorno senza telefonate. Si nega «ogni» con «almeno uno… non» e «qualcuno» con «nessuno»."
  },
  {
    id: "LOG-0317", argomento: "ordinamenti", livello: 1,
    testo: "Marta è più veloce di Lia, Lia è più veloce di Ada e Bea è più lenta di Ada. Chi è la più lenta?",
    opzioni: ["Lia", "Bea", "Ada", "Marta"],
    esatta: 1,
    spiegazione: "Dalla più veloce alla più lenta: Marta, Lia, Ada, Bea."
  },
  {
    id: "LOG-0318", argomento: "ordinamenti", livello: 2,
    testo: "Aldo è più vecchio di Bruno ma più giovane di Carlo. Dario è più giovane di Bruno. Chi è il secondo più giovane?",
    opzioni: ["Dario", "Carlo", "Bruno", "Aldo"],
    esatta: 2,
    spiegazione: "Dal più vecchio al più giovane: Carlo, Aldo, Bruno, Dario. Il più giovane è Dario, il secondo più giovane è Bruno."
  },
  {
    id: "LOG-0319", argomento: "posizioni", livello: 2,
    testo: "In una fila di 7 persone Paolo è il terzo partendo da sinistra. In che posizione è partendo da destra?",
    opzioni: ["Terzo", "Sesto", "Quarto", "Quinto"],
    esatta: 3,
    spiegazione: "Alla sua sinistra ci sono 2 persone, quindi alla sua destra ce ne sono 7 − 3 = 4: partendo da destra è il quinto."
  },
  {
    id: "LOG-0320", argomento: "posizioni", livello: 3,
    testo: "In una classifica Sara è la 12ª partendo dall'alto e l'8ª partendo dal basso. Quanti sono i concorrenti?",
    opzioni: ["21", "19", "20", "18"],
    esatta: 1,
    spiegazione: "Sopra di lei ce ne sono 11 e sotto 7: 11 + 7 + Sara = 19. (Sommare 12 + 8 = 20 conta Sara due volte.)"
  },
  {
    id: "LOG-0321", argomento: "parentele", livello: 1,
    testo: "Il figlio di mia sorella è mio…",
    opzioni: ["nipote", "cugino", "fratello", "zio"],
    esatta: 0,
    spiegazione: "Il figlio di un fratello o di una sorella è un nipote."
  },
  {
    id: "LOG-0322", argomento: "parentele", livello: 2,
    testo: "La figlia del fratello di mio padre è mia…",
    opzioni: ["sorella", "cugina", "zia", "nipote"],
    esatta: 1,
    spiegazione: "Il fratello di mio padre è mio zio, e sua figlia è mia cugina."
  },
  {
    id: "LOG-0323", argomento: "analogie verbali", livello: 2,
    testo: "Libro : biblioteca = quadro : ?",
    opzioni: ["pinacoteca", "cornice", "pittore", "tela"],
    esatta: 0,
    spiegazione: "La biblioteca è il luogo dove si raccolgono i libri; la pinacoteca è il luogo dove si raccolgono i quadri."
  },
  {
    id: "LOG-0324", argomento: "analogie verbali", livello: 1,
    testo: "Ago : sarto = bisturi : ?",
    opzioni: ["ospedale", "infermiere", "paziente", "chirurgo"],
    esatta: 3,
    spiegazione: "È la relazione tra lo strumento e chi lo usa per lavorare."
  },
  {
    id: "LOG-0325", argomento: "analogie verbali", livello: 1,
    testo: "Acqua : sete = cibo : ?",
    opzioni: ["piatto", "gusto", "cuoco", "fame"],
    esatta: 3,
    spiegazione: "L'acqua toglie la sete, il cibo toglie la fame."
  },
  {
    id: "LOG-0326", argomento: "analogie verbali", livello: 1,
    testo: "Giorno : settimana = mese : ?",
    opzioni: ["anno", "calendario", "stagione", "ora"],
    esatta: 0,
    spiegazione: "Una settimana è fatta di giorni, un anno è fatto di mesi."
  },
  {
    id: "LOG-0327", argomento: "analogie verbali", livello: 2,
    testo: "Pecora : gregge = ape : ?",
    opzioni: ["fiore", "alveare", "miele", "sciame"],
    esatta: 3,
    spiegazione: "Un gruppo di pecore è un gregge, un gruppo di api è uno sciame. L'alveare è la casa delle api, non il loro gruppo."
  },
  {
    id: "LOG-0328", argomento: "analogie verbali", livello: 1,
    testo: "Vista : occhio = udito : ?",
    opzioni: ["naso", "orecchio", "bocca", "suono"],
    esatta: 1,
    spiegazione: "È la relazione tra il senso e l'organo che lo permette."
  },
  {
    id: "LOG-0329", argomento: "intruso", livello: 1,
    testo: "Quale parola è l'intrusa? Milano, Torino, Venezia, Lione, Genova",
    opzioni: ["Milano", "Lione", "Genova", "Venezia"],
    esatta: 1,
    spiegazione: "Lione è una città francese; le altre sono italiane."
  },
  {
    id: "LOG-0330", argomento: "intruso", livello: 2,
    testo: "Quale parola è l'intrusa? Quadrato, triangolo, cerchio, cubo, rettangolo",
    opzioni: ["triangolo", "quadrato", "cubo", "cerchio"],
    esatta: 2,
    spiegazione: "Il cubo è un solido; gli altri sono figure piane."
  },
  {
    id: "LOG-0331", argomento: "intruso", livello: 1,
    testo: "Quale parola è l'intrusa? Marte, Venere, Luna, Giove, Saturno",
    opzioni: ["Venere", "Giove", "Luna", "Marte"],
    esatta: 2,
    spiegazione: "La Luna è un satellite; gli altri sono pianeti."
  },
  {
    id: "LOG-0332", argomento: "intruso", livello: 1,
    testo: "Quale numero è l'intruso? 12, 18, 24, 31, 36",
    opzioni: ["24", "18", "31", "36"],
    esatta: 2,
    spiegazione: "12, 18, 24 e 36 sono multipli di 6; 31 no."
  },
  {
    id: "LOG-0333", argomento: "intruso", livello: 2,
    testo: "Quale mese è l'intruso? Aprile, giugno, settembre, novembre, agosto",
    opzioni: ["giugno", "novembre", "aprile", "agosto"],
    esatta: 3,
    spiegazione: "Aprile, giugno, settembre e novembre hanno 30 giorni; agosto ne ha 31."
  },
  {
    id: "LOG-0334", argomento: "codici", livello: 3,
    testo: "Con A = 1, B = 2… nell'alfabeto italiano di 21 lettere, quale parola corrisponde a 10-19-12-1?",
    opzioni: ["LUCE", "LUNA", "LANA", "MUNA"],
    esatta: 1,
    spiegazione: "Nell'alfabeto italiano L è la 10ª lettera, U la 19ª, N la 12ª e A la 1ª: LUNA."
  },
  {
    id: "LOG-0335", argomento: "codici", livello: 1,
    testo: "Se BOSCO si scrive OCSOB, come si scrive CAMPO?",
    opzioni: ["OPAMC", "OPMAC", "PMACO", "OMPAC"],
    esatta: 1,
    spiegazione: "La parola viene scritta al contrario: C-A-M-P-O diventa O-P-M-A-C."
  },
  {
    id: "LOG-0336", argomento: "codici", livello: 2,
    testo: "Se a ♦ b = a × b + a, quanto vale 5 ♦ 2?",
    opzioni: ["17", "10", "12", "15"],
    esatta: 3,
    spiegazione: "Si applica la regola: 5 × 2 + 5 = 15."
  },
  {
    id: "LOG-0337", argomento: "trabocchetti", livello: 3,
    testo: "Un mattone pesa 1 kg più mezzo mattone. Quanto pesa un mattone?",
    opzioni: ["2 kg", "3 kg", "1,5 kg", "1 kg"],
    esatta: 0,
    spiegazione: "Se il mattone pesa x: x = 1 + x/2, quindi x/2 = 1 e x = 2 kg. (1,5 kg è la risposta istintiva, ma è sbagliata.)"
  },
  {
    id: "LOG-0338", argomento: "trabocchetti", livello: 3,
    testo: "Una bottiglia con il tappo costa 1,10 €. La bottiglia costa 1 € più del tappo. Quanto costa il tappo?",
    opzioni: ["5 centesimi", "15 centesimi", "10 centesimi", "1 centesimo"],
    esatta: 0,
    spiegazione: "Se il tappo costa t, la bottiglia costa t + 1: t + (t + 1) = 1,10, quindi 2t = 0,10 e t = 0,05 €. Con un tappo da 10 centesimi la bottiglia costerebbe 1,10 € da sola."
  },
  {
    id: "LOG-0339", argomento: "trabocchetti", livello: 2,
    testo: "Quanti mesi dell'anno hanno 28 giorni?",
    opzioni: ["Nessuno", "2", "Solo febbraio", "Tutti e 12"],
    esatta: 3,
    spiegazione: "Tutti i mesi hanno almeno 28 giorni: febbraio ne ha solo 28 (29 negli anni bisestili), gli altri ne hanno di più."
  },
  {
    id: "LOG-0340", argomento: "trabocchetti", livello: 3,
    testo: "5 macchine producono 5 pezzi in 5 minuti. Quanto tempo impiegano 100 macchine per produrre 100 pezzi?",
    opzioni: ["100 minuti", "1 minuto", "20 minuti", "5 minuti"],
    esatta: 3,
    spiegazione: "Ogni macchina produce 1 pezzo in 5 minuti. 100 macchine che lavorano insieme producono 100 pezzi negli stessi 5 minuti."
  },
  {
    id: "LOG-0341", argomento: "problemi", livello: 3,
    testo: "Un orologio ritarda di 2 minuti ogni ora. Oggi a mezzogiorno segna l'ora giusta. Che ora segnerà domani a mezzogiorno?",
    opzioni: ["11:36", "11:12", "11:58", "12:48"],
    esatta: 1,
    spiegazione: "In 24 ore accumula 24 × 2 = 48 minuti di ritardo: quando sono le 12:00 segnerà 11:12."
  },
  {
    id: "LOG-0342", argomento: "problemi", livello: 3,
    testo: "Una lumaca sale un palo di 10 m: di giorno sale 3 m, di notte scivola giù di 2 m. In quanti giorni arriva in cima?",
    opzioni: ["9", "7", "8", "10"],
    esatta: 2,
    spiegazione: "Ogni giorno intero (giorno + notte) guadagna 1 m. Dopo 7 giorni e 7 notti è a 7 m; l'ottavo giorno sale di 3 m e arriva a 10 m, senza scivolare."
  },
  {
    id: "LOG-0343", argomento: "insiemi", livello: 2,
    testo: "In una classe di 30 studenti, 20 studiano inglese e 15 francese. Tutti studiano almeno una delle due lingue. Quanti le studiano entrambe?",
    opzioni: ["15", "10", "5", "0"],
    esatta: 2,
    spiegazione: "20 + 15 = 35, ma gli studenti sono 30: i 5 in più sono quelli contati due volte, cioè quelli che studiano entrambe le lingue."
  },
  {
    id: "LOG-0344", argomento: "insiemi", livello: 2,
    testo: "Su 50 persone, 32 hanno l'auto, 20 la bicicletta e 10 entrambe. Quante non hanno né auto né bicicletta?",
    opzioni: ["18", "2", "0", "8"],
    esatta: 3,
    spiegazione: "Chi ha almeno uno dei due mezzi: 32 + 20 − 10 = 42 (le 10 erano contate due volte). Quindi 50 − 42 = 8."
  },
  {
    id: "LOG-0345", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un triangolo con base 10 cm e altezza 6 cm?",
    opzioni: ["32 cm²", "30 cm²", "60 cm²", "16 cm²"],
    esatta: 1,
    spiegazione: "Area del triangolo = base × altezza : 2 = 10 × 6 : 2 = 30 cm². (60 cm² è l'area del rettangolo con le stesse misure.)"
  },
  {
    id: "LOG-0346", argomento: "geometria", livello: 2,
    testo: "Quanto misura la circonferenza di un cerchio di raggio 5 cm (usando π ≈ 3,14)?",
    opzioni: ["31,4 cm", "78,5 cm", "62,8 cm", "15,7 cm"],
    esatta: 0,
    spiegazione: "Circonferenza = 2 × π × r = 2 × 3,14 × 5 = 31,4 cm. (78,5 cm² è l'area: π × r².)"
  },
  {
    id: "LOG-0347", argomento: "geometria", livello: 3,
    testo: "Quanto misura la somma degli angoli interni di un pentagono?",
    opzioni: ["480°", "540°", "720°", "360°"],
    esatta: 1,
    spiegazione: "La somma degli angoli interni di un poligono di n lati è (n − 2) × 180°: per il pentagono (5 − 2) × 180° = 540°."
  },
  {
    id: "LOG-0348", argomento: "geometria", livello: 2,
    testo: "Un quadrato ha l'area di 49 cm². Qual è il suo perimetro?",
    opzioni: ["49 cm", "28 cm", "196 cm", "14 cm"],
    esatta: 1,
    spiegazione: "Il lato è √49 = 7 cm, quindi il perimetro è 4 × 7 = 28 cm."
  },
  {
    id: "LOG-0349", argomento: "analogie numeriche", livello: 1,
    testo: "2 → 6, 5 → 15, 7 → ?",
    opzioni: ["49", "14", "21", "17"],
    esatta: 2,
    spiegazione: "Il secondo numero è sempre il triplo del primo: 7 × 3 = 21."
  },
  {
    id: "LOG-0350", argomento: "serie numeriche", livello: 2,
    testo: "Completa la serie: 1, 2, 4, 7, 11, 16, …",
    opzioni: ["20", "21", "23", "22"],
    esatta: 3,
    spiegazione: "Le differenze crescono di 1: +1, +2, +3, +4, +5, poi +6. Quindi 16 + 6 = 22."
  },

  // ===== Blocco 8 (calcolo, generato e verificato dal codice) (LOG-0351 – LOG-0400) =====
  {
    id: "LOG-0351", argomento: "percentuali", livello: 2,
    testo: "Un articolo costa 200 euro. Viene scontato del 10% e poi, sul nuovo prezzo, di un ulteriore 20%. Quanto costa alla fine?",
    opzioni: ["180 euro", "144 euro", "160 euro", "140 euro"],
    esatta: 1,
    spiegazione: "Dopo il primo sconto: 200 euro × 90% = 180 euro. Dopo il secondo: × 80% = 144 euro. Due sconti successivi non si sommano: non è uno sconto del 30%."
  },
  {
    id: "LOG-0352", argomento: "percentuali", livello: 2,
    testo: "Un articolo costa 80 euro. Viene scontato del 25% e poi, sul nuovo prezzo, di un ulteriore 10%. Quanto costa alla fine?",
    opzioni: ["52 euro", "72 euro", "54 euro", "60 euro"],
    esatta: 2,
    spiegazione: "Dopo il primo sconto: 80 euro × 75% = 60 euro. Dopo il secondo: × 90% = 54 euro. Due sconti successivi non si sommano: non è uno sconto del 35%."
  },
  {
    id: "LOG-0353", argomento: "percentuali", livello: 2,
    testo: "Un articolo costa 500 euro. Viene scontato del 20% e poi, sul nuovo prezzo, di un ulteriore 5%. Quanto costa alla fine?",
    opzioni: ["380 euro", "475 euro", "375 euro", "400 euro"],
    esatta: 0,
    spiegazione: "Dopo il primo sconto: 500 euro × 80% = 400 euro. Dopo il secondo: × 95% = 380 euro. Due sconti successivi non si sommano: non è uno sconto del 25%."
  },
  {
    id: "LOG-0354", argomento: "percentuali", livello: 2,
    testo: "Un articolo costa 150 euro. Viene scontato del 40% e poi, sul nuovo prezzo, di un ulteriore 50%. Quanto costa alla fine?",
    opzioni: ["45 euro", "75 euro", "15 euro", "90 euro"],
    esatta: 0,
    spiegazione: "Dopo il primo sconto: 150 euro × 60% = 90 euro. Dopo il secondo: × 50% = 45 euro. Due sconti successivi non si sommano: non è uno sconto del 90%."
  },
  {
    id: "LOG-0355", argomento: "percentuali", livello: 2,
    testo: "Un articolo costa 1.200 euro. Viene scontato del 15% e poi, sul nuovo prezzo, di un ulteriore 10%. Quanto costa alla fine?",
    opzioni: ["1.080 euro", "918 euro", "900 euro", "1.020 euro"],
    esatta: 1,
    spiegazione: "Dopo il primo sconto: 1.200 euro × 85% = 1.020 euro. Dopo il secondo: × 90% = 918 euro. Due sconti successivi non si sommano: non è uno sconto del 25%."
  },
  {
    id: "LOG-0356", argomento: "percentuali", livello: 3,
    testo: "Un prezzo di 100 euro aumenta del 10% e poi diminuisce del 10%. Qual è il prezzo finale?",
    opzioni: ["99 euro", "100 euro", "110 euro", "90 euro"],
    esatta: 0,
    spiegazione: "100 euro + 10% = 110 euro; poi −10% calcolato sul nuovo prezzo: 99 euro. Il prezzo finale è più basso di quello iniziale."
  },
  {
    id: "LOG-0357", argomento: "percentuali", livello: 3,
    testo: "Un prezzo di 400 euro aumenta del 20% e poi diminuisce del 20%. Qual è il prezzo finale?",
    opzioni: ["400 euro", "384 euro", "320 euro", "480 euro"],
    esatta: 1,
    spiegazione: "400 euro + 20% = 480 euro; poi −20% calcolato sul nuovo prezzo: 384 euro. Il prezzo finale è più basso di quello iniziale."
  },
  {
    id: "LOG-0358", argomento: "percentuali", livello: 3,
    testo: "Un prezzo di 250 euro aumenta del 50% e poi diminuisce del 50%. Qual è il prezzo finale?",
    opzioni: ["187,50 euro", "375 euro", "250 euro", "125 euro"],
    esatta: 0,
    spiegazione: "250 euro + 50% = 375 euro; poi −50% calcolato sul nuovo prezzo: 187,50 euro. Il prezzo finale è più basso di quello iniziale."
  },
  {
    id: "LOG-0359", argomento: "percentuali", livello: 3,
    testo: "Un prezzo di 1.000 euro aumenta del 30% e poi diminuisce del 30%. Qual è il prezzo finale?",
    opzioni: ["910 euro", "700 euro", "1.300 euro", "1.000 euro"],
    esatta: 0,
    spiegazione: "1.000 euro + 30% = 1.300 euro; poi −30% calcolato sul nuovo prezzo: 910 euro. Il prezzo finale è più basso di quello iniziale."
  },
  {
    id: "LOG-0360", argomento: "percentuali", livello: 3,
    testo: "Un prezzo di 60 euro aumenta del 50% e poi diminuisce del 50%. Qual è il prezzo finale?",
    opzioni: ["90 euro", "45 euro", "60 euro", "30 euro"],
    esatta: 1,
    spiegazione: "60 euro + 50% = 90 euro; poi −50% calcolato sul nuovo prezzo: 45 euro. Il prezzo finale è più basso di quello iniziale."
  },
  {
    id: "LOG-0361", argomento: "percentuali", livello: 3,
    testo: "Dopo uno sconto del 20% un cappotto costa 72 euro. Quanto costava prima dello sconto?",
    opzioni: ["92 euro", "86,40 euro", "90 euro", "60 euro"],
    esatta: 2,
    spiegazione: "Il prezzo pagato è l'80% del prezzo iniziale: 72 ÷ 0,8 = 90 euro. Attenzione: aggiungere il 20% a 72 euro dà un risultato sbagliato."
  },
  {
    id: "LOG-0362", argomento: "percentuali", livello: 3,
    testo: "Dopo uno sconto del 25% un cappotto costa 90 euro. Quanto costava prima dello sconto?",
    opzioni: ["120 euro", "72 euro", "112,50 euro", "115 euro"],
    esatta: 0,
    spiegazione: "Il prezzo pagato è il 75% del prezzo iniziale: 90 ÷ 0,75 = 120 euro. Attenzione: aggiungere il 25% a 90 euro dà un risultato sbagliato."
  },
  {
    id: "LOG-0363", argomento: "percentuali", livello: 3,
    testo: "Dopo uno sconto del 30% un cappotto costa 63 euro. Quanto costava prima dello sconto?",
    opzioni: ["90 euro", "95 euro", "93 euro", "81,90 euro"],
    esatta: 0,
    spiegazione: "Il prezzo pagato è il 70% del prezzo iniziale: 63 ÷ 0,7 = 90 euro. Attenzione: aggiungere il 30% a 63 euro dà un risultato sbagliato."
  },
  {
    id: "LOG-0364", argomento: "percentuali", livello: 3,
    testo: "Dopo uno sconto del 5% un cappotto costa 171 euro. Quanto costava prima dello sconto?",
    opzioni: ["180 euro", "179,55 euro", "176 euro", "185 euro"],
    esatta: 0,
    spiegazione: "Il prezzo pagato è il 95% del prezzo iniziale: 171 ÷ 0,95 = 180 euro. Attenzione: aggiungere il 5% a 171 euro dà un risultato sbagliato."
  },
  {
    id: "LOG-0365", argomento: "percentuali", livello: 3,
    testo: "Dopo uno sconto del 40% un cappotto costa 48 euro. Quanto costava prima dello sconto?",
    opzioni: ["88 euro", "67,20 euro", "85 euro", "80 euro"],
    esatta: 3,
    spiegazione: "Il prezzo pagato è il 60% del prezzo iniziale: 48 ÷ 0,6 = 80 euro. Attenzione: aggiungere il 40% a 48 euro dà un risultato sbagliato."
  },
  {
    id: "LOG-0366", argomento: "problemi", livello: 2,
    testo: "Si investono 1.000 euro a un interesse semplice annuo del 3%. Quanto interesse si ottiene in 2 anni?",
    opzioni: ["120 euro", "90 euro", "60 euro", "30 euro"],
    esatta: 2,
    spiegazione: "Interesse semplice = capitale × tasso × anni = 1.000 × 3% × 2 = 60 euro."
  },
  {
    id: "LOG-0367", argomento: "problemi", livello: 2,
    testo: "Si investono 5.000 euro a un interesse semplice annuo del 2%. Quanto interesse si ottiene in 4 anni?",
    opzioni: ["800 euro", "500 euro", "100 euro", "400 euro"],
    esatta: 3,
    spiegazione: "Interesse semplice = capitale × tasso × anni = 5.000 × 2% × 4 = 400 euro."
  },
  {
    id: "LOG-0368", argomento: "problemi", livello: 2,
    testo: "Si investono 2.000 euro a un interesse semplice annuo del 5%. Quanto interesse si ottiene in 3 anni?",
    opzioni: ["600 euro", "100 euro", "300 euro", "400 euro"],
    esatta: 2,
    spiegazione: "Interesse semplice = capitale × tasso × anni = 2.000 × 5% × 3 = 300 euro."
  },
  {
    id: "LOG-0369", argomento: "problemi", livello: 2,
    testo: "Si investono 8.000 euro a un interesse semplice annuo dell'1%. Quanto interesse si ottiene in 5 anni?",
    opzioni: ["480 euro", "400 euro", "80 euro", "800 euro"],
    esatta: 1,
    spiegazione: "Interesse semplice = capitale × tasso × anni = 8.000 × 1% × 5 = 400 euro."
  },
  {
    id: "LOG-0370", argomento: "problemi", livello: 2,
    testo: "Si investono 12.000 euro a un interesse semplice annuo del 4%. Quanto interesse si ottiene in 2 anni?",
    opzioni: ["1.440 euro", "1.920 euro", "480 euro", "960 euro"],
    esatta: 3,
    spiegazione: "Interesse semplice = capitale × tasso × anni = 12.000 × 4% × 2 = 960 euro."
  },
  {
    id: "LOG-0371", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 5 ore, un altro in 20 ore. Aperti insieme, in quante ore la riempiono?",
    opzioni: ["4 ore", "15 ore", "25 ore", "12,5 ore"],
    esatta: 0,
    spiegazione: "In un'ora il primo riempie 1/5 della vasca, il secondo 1/20: insieme 1/5 + 1/20 = 1/4. Servono quindi 4 ore."
  },
  {
    id: "LOG-0372", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 12 ore, un altro in 4 ore. Aperti insieme, in quante ore la riempiono?",
    opzioni: ["3 ore", "4 ore", "8 ore", "16 ore"],
    esatta: 0,
    spiegazione: "In un'ora il primo riempie 1/12 della vasca, il secondo 1/4: insieme 1/12 + 1/4 = 1/3. Servono quindi 3 ore."
  },
  {
    id: "LOG-0373", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 14 ore, un altro in 35 ore. Aperti insieme, in quante ore la riempiono?",
    opzioni: ["10 ore", "24,5 ore", "49 ore", "21 ore"],
    esatta: 0,
    spiegazione: "In un'ora il primo riempie 1/14 della vasca, il secondo 1/35: insieme 1/14 + 1/35 = 1/10. Servono quindi 10 ore."
  },
  {
    id: "LOG-0374", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 12 ore, un altro in 24 ore. Aperti insieme, in quante ore la riempiono?",
    opzioni: ["8 ore", "18 ore", "12 ore", "36 ore"],
    esatta: 0,
    spiegazione: "In un'ora il primo riempie 1/12 della vasca, il secondo 1/24: insieme 1/12 + 1/24 = 1/8. Servono quindi 8 ore."
  },
  {
    id: "LOG-0375", argomento: "problemi", livello: 3,
    testo: "Un rubinetto riempie una vasca in 9 ore, un altro in 18 ore. Aperti insieme, in quante ore la riempiono?",
    opzioni: ["6 ore", "9 ore", "13,5 ore", "27 ore"],
    esatta: 0,
    spiegazione: "In un'ora il primo riempie 1/9 della vasca, il secondo 1/18: insieme 1/9 + 1/18 = 1/6. Servono quindi 6 ore."
  },
  {
    id: "LOG-0376", argomento: "problemi", livello: 3,
    testo: "Un padre ha 40 anni e il figlio 10. Tra quanti anni il padre avrà il doppio degli anni del figlio?",
    opzioni: ["22", "30", "10", "20"],
    esatta: 3,
    spiegazione: "Tra x anni: 40 + x = 2 × (10 + x), cioè 40 + x = 20 + 2x, quindi x = 40 − 20 = 20. Verifica: 60 = 2 × 30."
  },
  {
    id: "LOG-0377", argomento: "problemi", livello: 3,
    testo: "Un padre ha 36 anni e il figlio 9. Tra quanti anni il padre avrà il doppio degli anni del figlio?",
    opzioni: ["27", "20", "18", "9"],
    esatta: 2,
    spiegazione: "Tra x anni: 36 + x = 2 × (9 + x), cioè 36 + x = 18 + 2x, quindi x = 36 − 18 = 18. Verifica: 54 = 2 × 27."
  },
  {
    id: "LOG-0378", argomento: "problemi", livello: 3,
    testo: "Un padre ha 50 anni e il figlio 20. Tra quanti anni il padre avrà il doppio degli anni del figlio?",
    opzioni: ["30", "20", "10", "12"],
    esatta: 2,
    spiegazione: "Tra x anni: 50 + x = 2 × (20 + x), cioè 50 + x = 40 + 2x, quindi x = 50 − 40 = 10. Verifica: 60 = 2 × 30."
  },
  {
    id: "LOG-0379", argomento: "problemi", livello: 3,
    testo: "Un padre ha 45 anni e il figlio 15. Tra quanti anni il padre avrà il doppio degli anni del figlio?",
    opzioni: ["17", "30", "15", "13"],
    esatta: 2,
    spiegazione: "Tra x anni: 45 + x = 2 × (15 + x), cioè 45 + x = 30 + 2x, quindi x = 45 − 30 = 15. Verifica: 60 = 2 × 30."
  },
  {
    id: "LOG-0380", argomento: "problemi", livello: 3,
    testo: "Un padre ha 33 anni e il figlio 6. Tra quanti anni il padre avrà il doppio degli anni del figlio?",
    opzioni: ["6", "27", "21", "23"],
    esatta: 2,
    spiegazione: "Tra x anni: 33 + x = 2 × (6 + x), cioè 33 + x = 12 + 2x, quindi x = 33 − 12 = 21. Verifica: 54 = 2 × 27."
  },
  {
    id: "LOG-0381", argomento: "proporzioni", livello: 2,
    testo: "Due soci si dividono un guadagno di 1.200 euro in proporzione a 1 e 3. Quanto spetta al socio che riceve la parte maggiore?",
    opzioni: ["600 euro", "720 euro", "900 euro", "300 euro"],
    esatta: 2,
    spiegazione: "Le parti sono 4 in tutto: ogni parte vale 300 euro. Il socio con 3 parti riceve 3 × 300 euro = 900 euro."
  },
  {
    id: "LOG-0382", argomento: "proporzioni", livello: 2,
    testo: "Due soci si dividono un guadagno di 900 euro in proporzione a 2 e 7. Quanto spetta al socio che riceve la parte maggiore?",
    opzioni: ["200 euro", "630 euro", "700 euro", "450 euro"],
    esatta: 2,
    spiegazione: "Le parti sono 9 in tutto: ogni parte vale 100 euro. Il socio con 7 parti riceve 7 × 100 euro = 700 euro."
  },
  {
    id: "LOG-0383", argomento: "proporzioni", livello: 2,
    testo: "Due soci si dividono un guadagno di 750 euro in proporzione a 2 e 3. Quanto spetta al socio che riceve la parte maggiore?",
    opzioni: ["300 euro", "375 euro", "460 euro", "450 euro"],
    esatta: 3,
    spiegazione: "Le parti sono 5 in tutto: ogni parte vale 150 euro. Il socio con 3 parti riceve 3 × 150 euro = 450 euro."
  },
  {
    id: "LOG-0384", argomento: "proporzioni", livello: 2,
    testo: "Due soci si dividono un guadagno di 2.000 euro in proporzione a 3 e 5. Quanto spetta al socio che riceve la parte maggiore?",
    opzioni: ["750 euro", "1.000 euro", "1.250 euro", "1.270 euro"],
    esatta: 2,
    spiegazione: "Le parti sono 8 in tutto: ogni parte vale 250 euro. Il socio con 5 parti riceve 5 × 250 euro = 1.250 euro."
  },
  {
    id: "LOG-0385", argomento: "proporzioni", livello: 2,
    testo: "Due soci si dividono un guadagno di 480 euro in proporzione a 5 e 7. Quanto spetta al socio che riceve la parte maggiore?",
    opzioni: ["200 euro", "280 euro", "240 euro", "300 euro"],
    esatta: 1,
    spiegazione: "Le parti sono 12 in tutto: ogni parte vale 40 euro. Il socio con 7 parti riceve 7 × 40 euro = 280 euro."
  },
  {
    id: "LOG-0386", argomento: "aritmetica", livello: 2,
    testo: "La somma di tre numeri interi consecutivi è 48. Qual è il maggiore dei tre?",
    opzioni: ["18", "15", "17", "16"],
    esatta: 2,
    spiegazione: "Il numero centrale è 48 ÷ 3 = 16; i tre numeri sono 15, 16, 17. Il maggiore è 17."
  },
  {
    id: "LOG-0387", argomento: "aritmetica", livello: 2,
    testo: "La somma di tre numeri interi consecutivi è 87. Qual è il maggiore dei tre?",
    opzioni: ["28", "29", "30", "31"],
    esatta: 2,
    spiegazione: "Il numero centrale è 87 ÷ 3 = 29; i tre numeri sono 28, 29, 30. Il maggiore è 30."
  },
  {
    id: "LOG-0388", argomento: "aritmetica", livello: 2,
    testo: "La somma di tre numeri interi consecutivi è 105. Qual è il maggiore dei tre?",
    opzioni: ["35", "37", "34", "36"],
    esatta: 3,
    spiegazione: "Il numero centrale è 105 ÷ 3 = 35; i tre numeri sono 34, 35, 36. Il maggiore è 36."
  },
  {
    id: "LOG-0389", argomento: "aritmetica", livello: 2,
    testo: "La somma di tre numeri interi consecutivi è 39. Qual è il maggiore dei tre?",
    opzioni: ["12", "15", "13", "14"],
    esatta: 3,
    spiegazione: "Il numero centrale è 39 ÷ 3 = 13; i tre numeri sono 12, 13, 14. Il maggiore è 14."
  },
  {
    id: "LOG-0390", argomento: "aritmetica", livello: 2,
    testo: "La somma di tre numeri interi consecutivi è 201. Qual è il maggiore dei tre?",
    opzioni: ["67", "69", "66", "68"],
    esatta: 3,
    spiegazione: "Il numero centrale è 201 ÷ 3 = 67; i tre numeri sono 66, 67, 68. Il maggiore è 68."
  },
  {
    id: "LOG-0391", argomento: "medie", livello: 2,
    testo: "Uno studente ha preso i voti 6, 7, 8. Quale voto deve prendere nella prossima prova per avere la media esatta di 7?",
    opzioni: ["8", "7", "6", "9"],
    esatta: 1,
    spiegazione: "Con 4 voti, per avere media 7 la somma deve essere 7 × 4 = 28. Ora la somma è 21: serve 28 − 21 = 7."
  },
  {
    id: "LOG-0392", argomento: "medie", livello: 2,
    testo: "Uno studente ha preso i voti 5, 6, 7, 6. Quale voto deve prendere nella prossima prova per avere la media esatta di 6?",
    opzioni: ["6", "7", "5", "8"],
    esatta: 0,
    spiegazione: "Con 5 voti, per avere media 6 la somma deve essere 6 × 5 = 30. Ora la somma è 24: serve 30 − 24 = 6."
  },
  {
    id: "LOG-0393", argomento: "medie", livello: 2,
    testo: "Uno studente ha preso i voti 8, 9, 7. Quale voto deve prendere nella prossima prova per avere la media esatta di 8?",
    opzioni: ["10", "7", "9", "8"],
    esatta: 3,
    spiegazione: "Con 4 voti, per avere media 8 la somma deve essere 8 × 4 = 32. Ora la somma è 24: serve 32 − 24 = 8."
  },
  {
    id: "LOG-0394", argomento: "medie", livello: 2,
    testo: "Uno studente ha preso i voti 4, 6, 5, 7. Quale voto deve prendere nella prossima prova per avere la media esatta di 6?",
    opzioni: ["6", "9", "7", "8"],
    esatta: 3,
    spiegazione: "Con 5 voti, per avere media 6 la somma deve essere 6 × 5 = 30. Ora la somma è 22: serve 30 − 22 = 8."
  },
  {
    id: "LOG-0395", argomento: "medie", livello: 2,
    testo: "Uno studente ha preso i voti 7, 7, 6. Quale voto deve prendere nella prossima prova per avere la media esatta di 7?",
    opzioni: ["7", "8", "10", "9"],
    esatta: 1,
    spiegazione: "Con 4 voti, per avere media 7 la somma deve essere 7 × 4 = 28. Ora la somma è 20: serve 28 − 20 = 8."
  },
  {
    id: "LOG-0396", argomento: "aritmetica", livello: 2,
    testo: "Quanti numeri multipli di 7 ci sono tra 1 e 100 (compresi)?",
    opzioni: ["14", "13", "15", "12"],
    esatta: 0,
    spiegazione: "Si divide 100 per 7 e si prende la parte intera: 100 ÷ 7 = 14 con resto 2. L'ultimo multiplo è 98."
  },
  {
    id: "LOG-0397", argomento: "aritmetica", livello: 2,
    testo: "Quanti numeri multipli di 6 ci sono tra 1 e 200 (compresi)?",
    opzioni: ["32", "33", "28", "34"],
    esatta: 1,
    spiegazione: "Si divide 200 per 6 e si prende la parte intera: 200 ÷ 6 = 33 con resto 2. L'ultimo multiplo è 198."
  },
  {
    id: "LOG-0398", argomento: "aritmetica", livello: 2,
    testo: "Quanti numeri multipli di 9 ci sono tra 1 e 150 (compresi)?",
    opzioni: ["15", "17", "18", "16"],
    esatta: 3,
    spiegazione: "Si divide 150 per 9 e si prende la parte intera: 150 ÷ 9 = 16 con resto 6. L'ultimo multiplo è 144."
  },
  {
    id: "LOG-0399", argomento: "aritmetica", livello: 2,
    testo: "Quanti numeri multipli di 12 ci sono tra 1 e 500 (compresi)?",
    opzioni: ["42", "41", "38", "40"],
    esatta: 1,
    spiegazione: "Si divide 500 per 12 e si prende la parte intera: 500 ÷ 12 = 41 con resto 8. L'ultimo multiplo è 492."
  },
  {
    id: "LOG-0400", argomento: "aritmetica", livello: 2,
    testo: "Quanti numeri multipli di 15 ci sono tra 1 e 400 (compresi)?",
    opzioni: ["26", "25", "28", "27"],
    esatta: 0,
    spiegazione: "Si divide 400 per 15 e si prende la parte intera: 400 ÷ 15 = 26 con resto 10. L'ultimo multiplo è 390."
  },

  // ===== Blocco 9 — geometria (LOG-0401 – LOG-0449) =====
  {
    id: "LOG-0401", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un rettangolo con base 12 cm e altezza 7 cm?",
    opzioni: ["19 cm²", "84 cm²", "168 cm²", "38 cm²"],
    esatta: 1,
    spiegazione: "L'area del rettangolo è base × altezza: 12 × 7 = 84 cm². Il perimetro sarebbe 38 cm."
  },
  {
    id: "LOG-0402", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un rettangolo con base 15 cm e altezza 4 cm?",
    opzioni: ["120 cm²", "38 cm²", "19 cm²", "60 cm²"],
    esatta: 3,
    spiegazione: "L'area del rettangolo è base × altezza: 15 × 4 = 60 cm². Il perimetro sarebbe 38 cm."
  },
  {
    id: "LOG-0403", argomento: "geometria", livello: 1,
    testo: "Qual è il perimetro di un rettangolo con base 9 cm e altezza 6 cm?",
    opzioni: ["54 cm", "15 cm", "36 cm", "30 cm"],
    esatta: 3,
    spiegazione: "Il perimetro è la somma dei quattro lati: 2 × (9 + 6) = 30 cm."
  },
  {
    id: "LOG-0404", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un quadrato con il lato di 8 cm?",
    opzioni: ["64 cm²", "16 cm²", "32 cm²", "128 cm²"],
    esatta: 0,
    spiegazione: "L'area del quadrato è lato × lato: 8 × 8 = 64 cm²."
  },
  {
    id: "LOG-0405", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un quadrato con il lato di 13 cm?",
    opzioni: ["338 cm²", "169 cm²", "52 cm²", "26 cm²"],
    esatta: 1,
    spiegazione: "L'area del quadrato è lato × lato: 13 × 13 = 169 cm²."
  },
  {
    id: "LOG-0406", argomento: "geometria", livello: 2,
    testo: "Un quadrato ha il perimetro di 36 cm. Qual è la sua area?",
    opzioni: ["144 cm²", "36 cm²", "72 cm²", "81 cm²"],
    esatta: 3,
    spiegazione: "Il lato è 36 : 4 = 9 cm, quindi l'area è 9 × 9 = 81 cm²."
  },
  {
    id: "LOG-0407", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un triangolo con base 14 cm e altezza 9 cm?",
    opzioni: ["63 cm²", "140 cm²", "23 cm²", "126 cm²"],
    esatta: 0,
    spiegazione: "L'area del triangolo è base × altezza diviso 2: 14 × 9 : 2 = 63 cm²."
  },
  {
    id: "LOG-0408", argomento: "geometria", livello: 1,
    testo: "Qual è l'area di un triangolo con base 7 cm e altezza 12 cm?",
    opzioni: ["42 cm²", "91 cm²", "84 cm²", "19 cm²"],
    esatta: 0,
    spiegazione: "L'area del triangolo è base × altezza diviso 2: 7 × 12 : 2 = 42 cm²."
  },
  {
    id: "LOG-0409", argomento: "geometria", livello: 2,
    testo: "Un triangolo equilatero ha il lato di 11 cm. Qual è il suo perimetro?",
    opzioni: ["33 cm", "121 cm", "22 cm", "44 cm"],
    esatta: 0,
    spiegazione: "Nel triangolo equilatero i tre lati sono uguali: 3 × 11 = 33 cm."
  },
  {
    id: "LOG-0410", argomento: "geometria", livello: 2,
    testo: "Qual è l'area di un trapezio con le basi di 10 cm e 6 cm e l'altezza di 5 cm?",
    opzioni: ["40 cm²", "150 cm²", "80 cm²", "13 cm²"],
    esatta: 0,
    spiegazione: "L'area del trapezio è (base maggiore + base minore) × altezza : 2 = (10 + 6) × 5 : 2 = 40 cm²."
  },
  {
    id: "LOG-0411", argomento: "geometria", livello: 2,
    testo: "Qual è l'area di un trapezio con le basi di 15 cm e 9 cm e l'altezza di 4 cm?",
    opzioni: ["48 cm²", "96 cm²", "16 cm²", "270 cm²"],
    esatta: 0,
    spiegazione: "L'area del trapezio è (base maggiore + base minore) × altezza : 2 = (15 + 9) × 4 : 2 = 48 cm²."
  },
  {
    id: "LOG-0412", argomento: "geometria", livello: 2,
    testo: "Qual è l'area di un rombo con le diagonali di 12 cm e 8 cm?",
    opzioni: ["48 cm²", "20 cm²", "40 cm²", "96 cm²"],
    esatta: 0,
    spiegazione: "L'area del rombo è il prodotto delle diagonali diviso 2: 12 × 8 : 2 = 48 cm²."
  },
  {
    id: "LOG-0413", argomento: "geometria", livello: 2,
    testo: "Qual è l'area di un rombo con le diagonali di 10 cm e 7 cm?",
    opzioni: ["17 cm²", "34 cm²", "35 cm²", "70 cm²"],
    esatta: 2,
    spiegazione: "L'area del rombo è il prodotto delle diagonali diviso 2: 10 × 7 : 2 = 35 cm²."
  },
  {
    id: "LOG-0414", argomento: "geometria", livello: 2,
    testo: "Un rettangolo ha l'area di 54 cm² e la base di 9 cm. Quanto misura l'altezza?",
    opzioni: ["6 cm", "8 cm", "12 cm", "45 cm"],
    esatta: 0,
    spiegazione: "L'altezza è area : base = 54 : 9 = 6 cm."
  },
  {
    id: "LOG-0415", argomento: "geometria", livello: 2,
    testo: "Quanto misura l'area di un cerchio di raggio 10 cm (usando π ≈ 3,14)?",
    opzioni: ["1.256 cm²", "31,4 cm²", "62,8 cm²", "314 cm²"],
    esatta: 3,
    spiegazione: "L'area del cerchio è π × raggio²: 3,14 × 10 × 10 = 314 cm². La circonferenza sarebbe 62,8 cm."
  },
  {
    id: "LOG-0416", argomento: "geometria", livello: 2,
    testo: "Quanto misura l'area di un cerchio di raggio 3 cm (usando π ≈ 3,14)?",
    opzioni: ["9,42 cm²", "18,84 cm²", "113,04 cm²", "28,26 cm²"],
    esatta: 3,
    spiegazione: "L'area del cerchio è π × raggio²: 3,14 × 3 × 3 = 28,26 cm². La circonferenza sarebbe 18,84 cm."
  },
  {
    id: "LOG-0417", argomento: "geometria", livello: 2,
    testo: "Un cerchio ha il diametro di 8 cm. Quanto misura la sua circonferenza (π ≈ 3,14)?",
    opzioni: ["50,24 cm", "200,96 cm", "25,12 cm", "12,56 cm"],
    esatta: 2,
    spiegazione: "La circonferenza è π × diametro: 3,14 × 8 = 25,12 cm."
  },
  {
    id: "LOG-0418", argomento: "geometria", livello: 1,
    testo: "In un cerchio, quanto misura il diametro rispetto al raggio?",
    opzioni: ["La metà", "Il doppio", "È uguale", "Il triplo"],
    esatta: 1,
    spiegazione: "Il diametro attraversa tutto il cerchio passando per il centro: è lungo due raggi."
  },
  {
    id: "LOG-0419", argomento: "geometria", livello: 2,
    testo: "Qual è il volume di un parallelepipedo con spigoli di 5 cm, 4 cm e 3 cm?",
    opzioni: ["20 cm³", "12 cm³", "94 cm³", "60 cm³"],
    esatta: 3,
    spiegazione: "Il volume è il prodotto delle tre dimensioni: 5 × 4 × 3 = 60 cm³."
  },
  {
    id: "LOG-0420", argomento: "geometria", livello: 2,
    testo: "Qual è il volume di un parallelepipedo con spigoli di 10 cm, 6 cm e 2 cm?",
    opzioni: ["18 cm³", "60 cm³", "184 cm³", "120 cm³"],
    esatta: 3,
    spiegazione: "Il volume è il prodotto delle tre dimensioni: 10 × 6 × 2 = 120 cm³."
  },
  {
    id: "LOG-0421", argomento: "geometria", livello: 2,
    testo: "Un cubo ha lo spigolo di 5 cm. Qual è il suo volume?",
    opzioni: ["125 cm³", "25 cm³", "150 cm³", "15 cm³"],
    esatta: 0,
    spiegazione: "Il volume del cubo è spigolo³: 5 × 5 × 5 = 125 cm³. 150 cm² sarebbe la superficie totale."
  },
  {
    id: "LOG-0422", argomento: "geometria", livello: 3,
    testo: "Un cubo ha lo spigolo di 4 cm. Qual è la sua superficie totale?",
    opzioni: ["48 cm²", "64 cm²", "16 cm²", "96 cm²"],
    esatta: 3,
    spiegazione: "Il cubo ha 6 facce quadrate da 4 × 4 = 16 cm²: 6 × 16 = 96 cm². 64 cm³ sarebbe il volume."
  },
  {
    id: "LOG-0423", argomento: "geometria", livello: 3,
    testo: "Una vasca a forma di parallelepipedo misura 2 m × 1 m × 0,5 m. Quanti litri d'acqua può contenere?",
    opzioni: ["3.500 litri", "100 litri", "1.000 litri", "10.000 litri"],
    esatta: 2,
    spiegazione: "Il volume è 2 × 1 × 0,5 = 1 m³, cioè 1.000 dm³. Un dm³ corrisponde a un litro, quindi 1.000 litri."
  },
  {
    id: "LOG-0424", argomento: "geometria", livello: 2,
    testo: "Un triangolo rettangolo ha i cateti di 6 cm e 8 cm. Quanto misura l'ipotenusa?",
    opzioni: ["12 cm", "8 cm", "14 cm", "10 cm"],
    esatta: 3,
    spiegazione: "Per il teorema di Pitagora l'ipotenusa è √(6² + 8²) = √100 = 10 cm."
  },
  {
    id: "LOG-0425", argomento: "geometria", livello: 2,
    testo: "Un triangolo rettangolo ha i cateti di 5 cm e 12 cm. Quanto misura l'ipotenusa?",
    opzioni: ["13 cm", "11 cm", "17 cm", "15 cm"],
    esatta: 0,
    spiegazione: "Per il teorema di Pitagora l'ipotenusa è √(5² + 12²) = √169 = 13 cm."
  },
  {
    id: "LOG-0426", argomento: "geometria", livello: 2,
    testo: "Un triangolo rettangolo ha i cateti di 9 cm e 12 cm. Quanto misura l'ipotenusa?",
    opzioni: ["21 cm", "17 cm", "15 cm", "13 cm"],
    esatta: 2,
    spiegazione: "Per il teorema di Pitagora l'ipotenusa è √(9² + 12²) = √225 = 15 cm."
  },
  {
    id: "LOG-0427", argomento: "geometria", livello: 3,
    testo: "In un triangolo rettangolo l'ipotenusa misura 17 cm e un cateto 8 cm. Quanto misura l'altro cateto?",
    opzioni: ["15 cm", "9 cm", "25 cm", "12 cm"],
    esatta: 0,
    spiegazione: "Per Pitagora: √(17² − 8²) = √(289 − 64) = √225 = 15 cm."
  },
  {
    id: "LOG-0428", argomento: "geometria", livello: 3,
    testo: "Una scala lunga 5 m è appoggiata a un muro con la base a 3 m dal muro. A che altezza tocca il muro?",
    opzioni: ["4 m", "2 m", "8 m", "6 m"],
    esatta: 0,
    spiegazione: "Scala, muro e pavimento formano un triangolo rettangolo: √(5² − 3²) = √16 = 4 m."
  },
  {
    id: "LOG-0429", argomento: "geometria", livello: 1,
    testo: "Quanto misura la somma degli angoli interni di un triangolo?",
    opzioni: ["90 gradi", "270 gradi", "360 gradi", "180 gradi"],
    esatta: 3,
    spiegazione: "In ogni triangolo la somma degli angoli interni è 180°."
  },
  {
    id: "LOG-0430", argomento: "geometria", livello: 2,
    testo: "In un triangolo due angoli misurano 50° e 60°. Quanto misura il terzo angolo?",
    opzioni: ["80 gradi", "110 gradi", "250 gradi", "70 gradi"],
    esatta: 3,
    spiegazione: "La somma degli angoli è 180°: 180 − 50 − 60 = 70°."
  },
  {
    id: "LOG-0431", argomento: "geometria", livello: 2,
    testo: "In un triangolo due angoli misurano 35° e 90°. Quanto misura il terzo angolo?",
    opzioni: ["235 gradi", "55 gradi", "65 gradi", "125 gradi"],
    esatta: 1,
    spiegazione: "La somma degli angoli è 180°: 180 − 35 − 90 = 55°."
  },
  {
    id: "LOG-0432", argomento: "geometria", livello: 1,
    testo: "Quanto misura la somma degli angoli interni di un quadrilatero?",
    opzioni: ["360 gradi", "180 gradi", "720 gradi", "540 gradi"],
    esatta: 0,
    spiegazione: "Un quadrilatero si divide in due triangoli con una diagonale: 2 × 180° = 360°."
  },
  {
    id: "LOG-0433", argomento: "geometria", livello: 2,
    testo: "Quanto misura la somma degli angoli interni di un esagono?",
    opzioni: ["540 gradi", "900 gradi", "360 gradi", "720 gradi"],
    esatta: 3,
    spiegazione: "La formula è (numero di lati − 2) × 180°: (6 − 2) × 180 = 720°."
  },
  {
    id: "LOG-0434", argomento: "geometria", livello: 3,
    testo: "Quanto misura ciascun angolo interno di un esagono regolare?",
    opzioni: ["120 gradi", "60 gradi", "135 gradi", "108 gradi"],
    esatta: 0,
    spiegazione: "La somma degli angoli è 720° e sono 6 uguali: 720 : 6 = 120°."
  },
  {
    id: "LOG-0435", argomento: "geometria", livello: 2,
    testo: "Qual è l'angolo complementare di un angolo di 35°?",
    opzioni: ["145 gradi", "325 gradi", "65 gradi", "55 gradi"],
    esatta: 3,
    spiegazione: "Due angoli sono complementari se la loro somma è 90°: 90 − 35 = 55°. Il supplementare sarebbe 145°."
  },
  {
    id: "LOG-0436", argomento: "geometria", livello: 2,
    testo: "Qual è l'angolo supplementare di un angolo di 70°?",
    opzioni: ["290 gradi", "90 gradi", "20 gradi", "110 gradi"],
    esatta: 3,
    spiegazione: "Due angoli sono supplementari se la loro somma è 180°: 180 − 70 = 110°."
  },
  {
    id: "LOG-0437", argomento: "geometria", livello: 1,
    testo: "Come si chiama un angolo che misura più di 90° e meno di 180°?",
    opzioni: ["Retto", "Piatto", "Ottuso", "Acuto"],
    esatta: 2,
    spiegazione: "L'angolo acuto è minore di 90°, il retto misura 90°, il piatto 180°."
  },
  {
    id: "LOG-0438", argomento: "geometria", livello: 1,
    testo: "Quanto misura un angolo retto?",
    opzioni: ["180 gradi", "45 gradi", "90 gradi", "360 gradi"],
    esatta: 2,
    spiegazione: "L'angolo retto misura 90°, come gli angoli di un quadrato."
  },
  {
    id: "LOG-0439", argomento: "geometria", livello: 1,
    testo: "Come si chiama un triangolo con tutti i lati diversi tra loro?",
    opzioni: ["Rettangolo", "Scaleno", "Equilatero", "Isoscele"],
    esatta: 1,
    spiegazione: "Scaleno: tre lati diversi. Isoscele: due lati uguali. Equilatero: tre lati uguali."
  },
  {
    id: "LOG-0440", argomento: "geometria", livello: 1,
    testo: "Come si chiama un triangolo con due lati uguali?",
    opzioni: ["Ottusangolo", "Scaleno", "Equilatero", "Isoscele"],
    esatta: 3,
    spiegazione: "Il triangolo isoscele ha due lati uguali e quindi anche due angoli uguali alla base."
  },
  {
    id: "LOG-0441", argomento: "geometria", livello: 2,
    testo: "Quante diagonali ha un pentagono?",
    opzioni: ["2", "10", "3", "5"],
    esatta: 3,
    spiegazione: "La formula è n × (n − 3) : 2: per il pentagono 5 × 2 : 2 = 5."
  },
  {
    id: "LOG-0442", argomento: "geometria", livello: 3,
    testo: "Quante diagonali ha un esagono?",
    opzioni: ["6", "12", "9", "3"],
    esatta: 2,
    spiegazione: "Con la formula n × (n − 3) : 2: 6 × 3 : 2 = 9."
  },
  {
    id: "LOG-0443", argomento: "geometria", livello: 2,
    testo: "Come si chiamano due rette che non si incontrano mai, pur stando nello stesso piano?",
    opzioni: ["Perpendicolari", "Incidenti", "Oblique", "Parallele"],
    esatta: 3,
    spiegazione: "Le rette parallele mantengono sempre la stessa distanza. Le perpendicolari si incontrano formando angoli retti."
  },
  {
    id: "LOG-0444", argomento: "geometria", livello: 2,
    testo: "Quale quadrilatero ha quattro lati uguali ma angoli che possono non essere retti?",
    opzioni: ["Il trapezio", "Il quadrato", "Il rombo", "Il rettangolo"],
    esatta: 2,
    spiegazione: "Il rombo ha i lati uguali; se ha anche gli angoli retti è un quadrato."
  },
  {
    id: "LOG-0445", argomento: "geometria", livello: 1,
    testo: "Quante facce ha un cubo?",
    opzioni: ["6", "12", "8", "4"],
    esatta: 0,
    spiegazione: "Il cubo ha 6 facce quadrate, 12 spigoli e 8 vertici."
  },
  {
    id: "LOG-0446", argomento: "geometria", livello: 2,
    testo: "Quanti spigoli ha un cubo?",
    opzioni: ["10", "8", "12", "6"],
    esatta: 2,
    spiegazione: "Il cubo ha 12 spigoli: 4 in alto, 4 in basso e 4 verticali."
  },
  {
    id: "LOG-0447", argomento: "geometria", livello: 2,
    testo: "Quanti centimetri quadrati ci sono in un metro quadrato?",
    opzioni: ["1.000.000", "100", "1.000", "10.000"],
    esatta: 3,
    spiegazione: "Un metro quadrato è un quadrato di 100 cm × 100 cm, cioè 10.000 cm²."
  },
  {
    id: "LOG-0448", argomento: "geometria", livello: 2,
    testo: "A quanti litri corrisponde un metro cubo?",
    opzioni: ["10.000", "10", "1.000", "100"],
    esatta: 2,
    spiegazione: "Un metro cubo contiene 1.000 decimetri cubi, e un decimetro cubo è un litro."
  },
  {
    id: "LOG-0449", argomento: "geometria", livello: 3,
    testo: "Un terreno quadrato ha il lato di 200 m. Quanti ettari misura? (1 ettaro = 10.000 m²)",
    opzioni: ["2", "4", "40", "0,4"],
    esatta: 1,
    spiegazione: "L'area è 200 × 200 = 40.000 m², cioè 40.000 : 10.000 = 4 ettari."
  }

]);
