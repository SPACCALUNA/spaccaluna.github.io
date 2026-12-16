/* CONCORSO — Comune di Genova, 19 Istruttori amministrativi (diploma)

   Bando aperto a dicembre 2026: domande entro il 30 dicembre 2026 alle 23:59. Nessuna preselezione.
   Prova scritta a quiz (max 30 punti, soglia 21/30), poi orale con verifica di inglese e informatica.
   Prime comunicazioni sulle prove dal 14 gennaio 2027.
   Il bando NON dice quanti quesiti né quanto tempo: qui 40 quiz in 60 minuti è una STIMA.
   Quando escono le istruzioni sulla prova: aggiornare prova e scheda. */
SPC.concorso({
  id: 'comune-genova-istruttori',       // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 20,

  titolo: 'Istruttori Comune di Genova',
  sottotitolo: '19 posti · diploma',
  sigla: 'GE',
  colori: ['#4a3b22', '#1f180c'],
  tema: 'comuni',
  categoria: 'enti-locali', sottocategoria: 'comuni',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '2026-12-30',
  ambito: 'regionale', regione: 'Liguria',
  ente: 'Comune di Genova',
  parole: 'genova liguria comune istruttore amministrativo enti locali tuel',

  scheda: [
    ['Posti', '19 istruttori amministrativi (area degli istruttori, diploma)'],
    ['Scadenza', 'domande entro il 30 dicembre 2026 alle 23:59'],
    ['Prova', 'scritto a quiz (STIMA: 40 quiz in 60 minuti), soglia 21/30; niente preselezione'],
    ['Orale', 'sulle stesse materie, con verifica di inglese e informatica'],
    ['Attenzione', 'il numero di quiz e il tempo non sono ancora noti: controlla le comunicazioni del Comune (dal 14 gennaio 2027)']
  ],
  linkUfficiale: 'https://www.comune.genova.it',

  prova: {
    titolo: 'Prova scritta (stima)',
    domande: 40,
    minuti: 60,
    punteggio: { esatta: 0.75, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'enti-locali', n: 20 },
      { materia: 'diritto-pa',  n: 20 }
    ]
  },

  programma: {
    'enti-locali': 'Ordinamento degli enti locali (d.lgs. 267/2000), contabilità e bilancio degli enti locali, tributi e servizi del Comune.',
    'diritto-pa': 'Diritto amministrativo: atti, procedimento (legge 241/1990), accesso, trasparenza e anticorruzione, privacy, contratti pubblici, reati contro la PA, codice di comportamento.'
  }
});
