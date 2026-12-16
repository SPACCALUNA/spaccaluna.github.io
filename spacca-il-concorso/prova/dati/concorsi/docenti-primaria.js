/* CONCORSO — Docenti infanzia e primaria (concorso docenti 2027, PNRR)

   Bando pubblicato: domande dall'11 al 30 dicembre 2026 su inPA.
   Prova scritta uguale per tutte le classi: 50 quesiti a 4 opzioni in 100 minuti, 2 punti per risposta esatta,
   0 per errata o non data; si supera con almeno 70/100.
   Ripartizione ufficiale: 10 ambito pedagogico, 15 psicopedagogico (inclusione), 15 metodologico-didattico
   (valutazione), 5 inglese (livello B2), 5 competenze digitali. Qui i 40 quesiti dei tre ambiti sono
   tutti della materia «pedagogia-didattica». */
SPC.concorso({
  id: 'docenti-primaria',                 // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 40,

  titolo: 'Docenti infanzia e primaria',
  sottotitolo: '7.668 posti · concorso 2027',
  sigla: 'PRI',
  colori: ['#5a3d1c', '#24180a'],
  tema: 'scuola',
  categoria: 'scuola', sottocategoria: 'docenti',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '2026-12-30',
  ambito: 'nazionale',
  ente: 'Ministero dell\'Istruzione e del Merito',
  parole: 'docenti insegnanti scuola concorso pnrr maestra maestro professore primaria',

  scheda: [
    ['Posti', '7.668 posti per scuola dell\x27infanzia e primaria (anche sostegno)'],
    ['Requisiti', 'laurea in Scienze della formazione primaria, oppure diploma magistrale abilitante ottenuto entro l\x27a.s. 2001/2002'],
    ['Domande', 'dall\'11 al 30 dicembre 2026 su inPA'],
    ['Prova', '50 quiz in 100 minuti, 2 punti per esatta, niente penalità; si supera con 70/100'],
    ['Attenzione', 'dopo lo scritto ci sono la prova orale (con lezione simulata) e la valutazione dei titoli']
  ],
  linkUfficiale: 'https://www.mim.gov.it',

  prova: {
    titolo: 'Prova scritta',
    domande: 50,
    minuti: 100,
    punteggio: { esatta: 2, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'pedagogia-didattica', n: 40 },
      { materia: 'inglese',             n: 5 },
      { materia: 'informatica',         n: 5 }
    ]
  },

  programma: {
    'pedagogia-didattica': 'Ambito pedagogico (10 quesiti), psicopedagogico con inclusione (15) e metodologico-didattico con valutazione (15): autori, teorie dell\'apprendimento, BES e DSA, metodologie, valutazione, ordinamento scolastico.',
    'inglese': 'Lingua inglese di livello B2 (5 quesiti).',
    'informatica': 'Competenze digitali e uso didattico delle tecnologie (5 quesiti).'
  }
});
