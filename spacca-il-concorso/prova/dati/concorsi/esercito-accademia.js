/* CONCORSO — Accademia Militare, Esercito Italiano (209° corso, anno accademico 2027-2028)

   Bando per 170 allievi uscito a dicembre 2026: domande entro le ore 23:59 del 12 gennaio 2027.
   In questo capitolo c'è la PROVA DI LINGUA INGLESE «Reading and Use of English»:
   60 quesiti in 1 ora e 45 minuti, divisi in 4 parti come nei test ufficiali delle ultime edizioni
   (10 cloze, 30 reading a scelta multipla, 10 gapped text, 10 multiple matching), 0,5 punti per risposta esatta.
   Secondo i riepiloghi del bando, in graduatoria la prova vale fino a 5 punti: fino a 35 risposte esatte
   non dà punti, poi 0,2 punti per ogni risposta esatta in più. DA VERIFICARE sul bando ufficiale (art. 13).
   I testi sono originali, scritti per l'app sul modello del formato ufficiale (nessun testo copiato).
   La preselezione (120 quiz) non è ancora nell'app. */
SPC.concorso({
  id: 'esercito-accademia',            // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 5,

  titolo: 'Accademia Militare',
  sottotitolo: 'Esercito · 209° corso · prova di inglese',
  sigla: 'AM',                         // niente stemmi ufficiali
  colori: ['#3d4a24', '#151b0c'],
  tema: 'esercito',
  categoria: 'forze-armate', sottocategoria: 'esercito',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '2027-01-12',
  ambito: 'nazionale',
  ente: 'Esercito Italiano',
  parole: 'esercito accademia militare modena ufficiali allievi inglese reading use of english cloze',

  scheda: [
    ['Posti', '170 al 209° corso: 100 Armi varie, 18 Trasporti e materiali, 40 Corpo degli ingegneri, 12 Corpo di commissariato'],
    ['Bando', 'aperto · domande entro le ore 23:59 del 12 gennaio 2027'],
    ['Requisiti', 'diploma (anche se conseguito nell\'anno scolastico 2026/2027), almeno 17 anni e meno di 22 (fino a 3 anni in più per chi ha prestato servizio militare)'],
    ['Prove', 'preselezione (120 quiz) tra fine gennaio e inizio febbraio 2027, prove fisiche e accertamenti, composizione italiana, inglese, orale di matematica, tirocinio a Modena'],
    ['Inglese', 'prova scritta il 28 aprile (Armi varie) o il 30 aprile 2027 (altri corpi): 60 quesiti in 105 minuti'],
    ['In questa app', 'la simulazione della prova di inglese «Reading and Use of English» con 3 test completi di testi originali (180 domande), che si mescolano a ogni simulazione. La preselezione arriverà più avanti']
  ],
  linkUfficiale: 'https://concorsi.difesa.it',

  prova: {
    titolo: 'Prova di lingua inglese · Reading and Use of English',
    domande: 60,
    minuti: 105,
    punteggio: { esatta: 0.5, errata: 0, omessa: 0 },   // come nei test ufficiali: 0,5 per esatta, massimo 30
    composizione: [
      { materia: 'eng-cloze',    n: 10 },   // Part 1: 2 testi da 5 spazi
      { materia: 'eng-reading',  n: 30 },   // Part 2: 6 testi da 5 domande
      { materia: 'eng-gapped',   n: 10 },   // Part 3: 2 testi da 5 frasi mancanti
      { materia: 'eng-matching', n: 10 }    // Part 4: 1 testo da 10 affermazioni
    ]
  },

  programma: {
    'eng-cloze': 'Part 1 — Multiple Choice Cloze: due testi con 5 spazi ciascuno; per ogni spazio scegli la parola giusta tra 4 (lessico, collocazioni, phrasal verbs).',
    'eng-reading': 'Part 2 — Multiple Choice: sei testi con 5 domande ciascuno sul contenuto, sul significato di una parola e sull\'opinione dell\'autore.',
    'eng-gapped': 'Part 3 — Gapped Text: due testi da cui sono state tolte 5 frasi; rimetti ogni frase (A-E) al suo posto.',
    'eng-matching': 'Part 4 — Multiple Matching: un testo diviso in 5 parti (A-E) e 10 affermazioni; per ognuna trova la parte giusta (due per parte).'
  }
});
