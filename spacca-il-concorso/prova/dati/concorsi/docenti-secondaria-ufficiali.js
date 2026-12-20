/* CONCORSO — Prove ufficiali secondaria

   Domande UFFICIALI uscite nelle prove scritte dei concorsi docenti PNRR1 (marzo 2024), PNRR2 (febbraio 2025) e PNRR3 (2025),
   pubblicate dal Ministero dell'Istruzione e del Merito: 24 prove dei concorsi 2024 e 2025 (PNRR1 marzo 2024: 10 turni + suppletiva; PNRR2 febbraio 2025: 6 turni; PNRR3 2025: 7 turni), 1.200 domande.
   Le domande sono in dati/domande/docenti-ufficiali-2025.js e docenti-ufficiali-2024.js (campo concorsi: ['docenti-secondaria-ufficiali']).
   La prova è quella vera: 50 quiz in 100 minuti, 2 punti per esatta, soglia 70/100 (40 pedagogia/psicologia/metodologia, 5 inglese, 5 digitale). */
SPC.concorso({
  id: 'docenti-secondaria-ufficiali',       // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 43,

  titolo: 'Prove ufficiali secondaria',
  sottotitolo: 'Prove 2024-2025 · 1.200 domande vere',
  sigla: 'UFF',
  colori: ['#66410f', '#281906'],
  tema: 'scuola',
  categoria: 'scuola', sottocategoria: 'docenti',
  titoloStudio: 'laurea',
  statoBando: 'aperto',
  scadenza: '2026-12-30',
  ambito: 'nazionale',
  ente: 'Ministero dell\'Istruzione e del Merito',
  parole: 'docenti prove ufficiali domande vere tracce concorso 2024 2025 pnrr1 pnrr2 pnrr3 ministero secondaria',

  scheda: [
    ['Cosa sono', 'le domande uscite davvero nelle prove scritte dei concorsi docenti PNRR1 (marzo 2024), PNRR2 (febbraio 2025) e PNRR3 (2025): 24 prove, 1.200 domande'],
    ['Fonte', 'tracce pubblicate dal Ministero dell\'Istruzione e del Merito; risposte giuste ufficiali'],
    ['Spiegazioni', 'scritte da noi per aiutarti a capire ogni risposta'],
    ['Simulazione', '50 quiz in 100 minuti presi da queste prove, punteggio come all\'esame (soglia 70/100)'],
    ['Attenzione', 'al concorso 2027 le domande saranno nuove: usa questo capitolo insieme a quello di allenamento']
  ],
  linkUfficiale: 'https://www.mim.gov.it',

  prova: {
    titolo: 'Prova scritta (domande ufficiali 2024-2025)',
    domande: 50,
    minuti: 100,
    punteggio: { esatta: 2, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'uff-pedagogia', n: 40 },
      { materia: 'uff-inglese',  n: 5 },
      { materia: 'uff-digitale', n: 5 }
    ]
  },

  programma: {
    'uff-pedagogia': 'Domande ufficiali di pedagogia, psicopedagogia e inclusione, metodologia didattica e valutazione.',
    'uff-inglese': 'Domande ufficiali di inglese (livello B2).',
    'uff-digitale': 'Domande ufficiali sulle competenze digitali.'
  }
});
