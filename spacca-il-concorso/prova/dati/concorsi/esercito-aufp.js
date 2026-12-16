/* CONCORSO — Allievi Ufficiali in Ferma Prefissata (AUFP), Esercito Italiano · 16° corso

   Bando del Ministero della Difesa per 80 allievi (pubblicato su inPA il 29-30 novembre 2026),
   domande entro le ore 23:59 del 29 dicembre 2026. Ferma di 30 mesi.
   Con il DIPLOMA: 40 posti ruolo speciale delle Armi (fanteria, cavalleria, artiglieria, genio,
   trasmissioni) + 10 posti ruolo speciale dell'Arma dei Trasporti e Materiali.
   Gli altri 30 posti (ingegneri, sanitario, commissariato) richiedono lauree magistrali specifiche.

   Prova scritta di selezione culturale, uguale per tutti i profili: 100 quiz in 60 minuti su logica,
   storia, geografia, attualità, educazione civica, lingua italiana e lingua inglese;
   +0,30 per esatta, -0,05 per errata, 0 per omessa (massimo 30). La banca dati NON viene pubblicata.
   Il bando non dice quante domande per materia: la divisione qui sotto è una STIMA.
   L'attualità nell'app è coperta dalla materia «cultura generale». */
SPC.concorso({
  id: 'esercito-aufp',                 // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 7,

  titolo: 'Allievi Ufficiali AUFP',
  sottotitolo: 'Esercito · 16° corso · ferma prefissata',
  sigla: 'UFP',                        // niente stemmi ufficiali
  colori: ['#3a4526', '#14190c'],
  tema: 'esercito',
  categoria: 'forze-armate', sottocategoria: 'esercito',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '2026-12-29',
  ambito: 'nazionale',
  ente: 'Esercito Italiano',
  parole: 'esercito aufp ufficiali ferma prefissata sottotenente tenente ausiliario ruolo speciale',

  scheda: [
    ['Posti', '80 al 16° corso. Con il diploma: 40 nelle Armi (fanteria, cavalleria, artiglieria, genio, trasmissioni) e 10 nell\'Arma dei Trasporti e Materiali. Gli altri 30 sono per laureati magistrali (ingegneri, sanità, commissariato)'],
    ['Bando', 'aperto · domande entro le ore 23:59 del 29 dicembre 2026'],
    ['Requisiti', 'diploma (per i 50 posti delle Armi e dei Trasporti), non aver compiuto 38 anni alla scadenza'],
    ['Ferma', '30 mesi dall\'inizio del corso; si diventa sottotenente in ferma prefissata'],
    ['Prove', 'prova scritta a quiz, prove di efficienza fisica, accertamenti psicofisici e attitudinali, valutazione dei titoli'],
    ['Prova scritta', '100 quiz in 60 minuti: +0,30 per risposta esatta, −0,05 per errata, 0 se non risposta (massimo 30). Non c\'è una soglia fissa: passano i migliori di ogni profilo. La banca dati non viene pubblicata'],
    ['In questa app', 'simulazioni con le stesse materie, lo stesso tempo e gli stessi punteggi. Quante domande per materia non è scritto nel bando: qui è una stima']
  ],
  linkUfficiale: 'https://concorsi.difesa.it',

  prova: {
    titolo: 'Prova scritta di selezione culturale',
    domande: 100,
    minuti: 60,
    punteggio: { esatta: 0.30, errata: -0.05, omessa: 0 },
    composizione: [
      { materia: 'logica',            n: 20 },
      { materia: 'italiano',          n: 15 },
      { materia: 'storia',            n: 15 },
      { materia: 'educazione-civica', n: 15 },
      { materia: 'inglese',           n: 15 },
      { materia: 'geografia',         n: 10 },
      { materia: 'cultura-generale',  n: 10 }   // attualità e cultura generale
    ]
  },

  programma: {
    'logica': 'Ragionamento logico-deduttivo: serie, sillogismi, problemi, percentuali e proporzioni.',
    'italiano': 'Grammatica, sintassi, ortografia, sinonimi e contrari, completamento di frasi.',
    'storia': 'Storia d\'Italia e del mondo, soprattutto dall\'Ottocento a oggi.',
    'educazione-civica': 'Costituzione, organi dello Stato, autonomie locali, Unione Europea.',
    'inglese': 'Grammatica e lessico di base: tempi verbali, preposizioni, pronomi, vocaboli.',
    'geografia': 'Geografia d\'Italia e d\'Europa.',
    'cultura-generale': 'Cultura generale. Per l\'attualità (fatti recenti, istituzioni, cronaca internazionale) leggi anche le notizie dei giorni prima della prova.'
  }
});
