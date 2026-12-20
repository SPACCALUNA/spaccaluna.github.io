/* CONCORSO — Prove ufficiali infanzia e primaria

   Domande UFFICIALI uscite nelle prove scritte dei concorsi docenti PNRR1 (marzo 2024), PNRR2 (febbraio 2025) e PNRR3 (2025),
   pubblicate dal Ministero dell'Istruzione e del Merito: 8 prove dei concorsi 2024 e 2025 (PNRR1 marzo 2024: 3 turni + suppletiva; PNRR2 febbraio 2025: 2 turni; PNRR3 2025: 2 turni), 400 domande.
   Le domande sono in dati/domande/docenti-ufficiali-2025.js e docenti-ufficiali-2024.js (campo concorsi: ['docenti-primaria-ufficiali']).
   La prova è quella vera: 50 quiz in 100 minuti, 2 punti per esatta, soglia 70/100 (40 pedagogia/psicologia/metodologia, 5 inglese, 5 digitale). */
SPC.concorso({
  id: 'docenti-primaria-ufficiali',       // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 42,

  titolo: 'Prove ufficiali infanzia e primaria',
  sottotitolo: 'Prove 2024-2025 · 400 domande vere',
  sigla: 'UFF',
  colori: ['#6b4a12', '#2a1d07'],
  tema: 'scuola',
  categoria: 'scuola', sottocategoria: 'docenti',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '2026-12-30',
  ambito: 'nazionale',
  ente: 'Ministero dell\'Istruzione e del Merito',
  parole: 'docenti prove ufficiali domande vere tracce concorso 2024 2025 pnrr1 pnrr2 pnrr3 ministero primaria',

  scheda: [
    ['Cosa sono', 'le domande uscite davvero nelle prove scritte dei concorsi docenti PNRR1 (marzo 2024), PNRR2 (febbraio 2025) e PNRR3 (2025): 8 prove, 400 domande'],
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
