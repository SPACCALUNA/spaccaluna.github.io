/* CONCORSO — ASL Roma 3, 131 assistenti amministrativi (concorso aggregato, diploma)

   Bando: delibera ASL Roma 3 n. 664 del 30/04/2026, domande chiuse il 21 luglio 2026.
   Posti: ASL Roma 2 (50), ASL Roma 1 (32), ASL Roma 3 capofila (28), Policlinico Umberto I (10), ARES 118 (3),
   Policlinico Tor Vergata (2) e altre aziende ospedaliere romane.
   Delibera n. 1617 del 29/10/2026: 12.805 candidati ammessi con riserva. Delibera n. 1661 del 09/11/2026: commissione.
   Prove (DPR 220/2001): eventuale preselezione; scritta 30 punti (soglia 21/30, elaborato e/o quiz);
   pratica 20 punti (soglia 14/20, anche lo stesso giorno della scritta); orale 20 punti (soglia 14/20, con informatica
   e inglese o francese); titoli 30 punti.
   Il bando NON dice quanti quiz né quanto tempo: qui 30 quiz in 45 minuti è una STIMA.
   Date delle prove non ancora uscite (dicembre 2026): quando escono, aggiornare scheda e sottotitolo.
   statoBando vuoto di proposito: le domande sono chiuse ma il concorso è in corso (la scheda mostra «Disponibile»). */
SPC.concorso({
  id: 'asl-roma3-assistenti',           // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 29,

  titolo: 'Assistenti amministrativi ASL Roma 3',
  sottotitolo: '131 posti · prove in arrivo',
  sigla: 'RM3',
  colori: ['#1f4a3c', '#0c1f19'],
  tema: 'sanita',
  categoria: 'sanita', sottocategoria: 'asl',
  titoloStudio: 'diploma',
  statoBando: '',
  scadenza: '',
  ambito: 'regionale', regione: 'Lazio',
  ente: 'ASL Roma 3 (capofila) e aziende sanitarie romane',
  parole: 'asl roma 3 roma lazio assistente amministrativo 131 posti concorso aggregato ares 118 asl roma 1 asl roma 2 umberto i tor vergata sant andrea san camillo san giovanni ospedale',

  scheda: [
    ['Posti', '131 assistenti amministrativi a tempo indeterminato: ASL Roma 2 (50), ASL Roma 1 (32), ASL Roma 3 (28) e altre aziende sanitarie romane'],
    ['Candidati', '12.805 ammessi con riserva (domande chiuse il 21 luglio 2026); preselezione possibile'],
    ['Prove', 'scritta (soglia 21/30), pratica (soglia 14/20), orale con informatica e lingua straniera (soglia 14/20); titoli fino a 30 punti'],
    ['Simulazione', 'STIMA: 30 quiz in 45 minuti sulle materie del bando'],
    ['Date', 'non ancora uscite: il calendario viene pubblicato sul sito dell\'ASL Roma 3 e in Gazzetta Ufficiale, senza avviso personale']
  ],
  linkUfficiale: 'https://www.aslroma3.it',

  prova: {
    titolo: 'Prova scritta (stima)',
    domande: 30,
    minuti: 45,
    punteggio: { esatta: 1, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'legislazione-sanitaria', n: 8 },
      { materia: 'diritto-pa',             n: 7 },
      { materia: 'lavoro-ssn',             n: 6 },
      { materia: 'contabilita-sanitaria',  n: 5 },
      { materia: 'appalti-sanita',         n: 4 }
    ]
  },

  programma: {
    'legislazione-sanitaria': 'Legislazione sanitaria nazionale e regionale (Lazio), organizzazione delle aziende sanitarie, diritti del paziente.',
    'diritto-pa': 'Elementi di diritto amministrativo: atti e procedimento (legge 241/1990), trasparenza e anticorruzione, protezione dei dati personali.',
    'lavoro-ssn': 'Rapporto di lavoro pubblico nel SSN, documentazione amministrativa (DPR 445/2000) e accesso agli atti, responsabilità civile, penale, amministrativa e contabile del dipendente pubblico, privacy in sanità.',
    'contabilita-sanitaria': 'Contabilità e bilancio delle aziende sanitarie (d.lgs. 118/2011): bilancio d\'esercizio e preventivo, principi contabili, controlli e pagamenti.',
    'appalti-sanita': 'Acquisizione di beni e servizi nelle aziende sanitarie: codice dei contratti pubblici (d.lgs. 36/2023), procedure, centrali di acquisto, esecuzione.'
  }
});
