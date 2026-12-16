/* CONCORSO — Istruttori amministrativi di Comuni, Province e Regioni (capitolo fisso)

   Per i tanti bandi da istruttore amministrativo (diploma) degli enti locali.
   Modello: prova scritta a quiz da 30 punti con soglia 21/30, come nella maggior parte dei bandi.
   Numero di quiz, tempo e punteggio cambiano da bando a bando: qui è una STIMA (40 quiz, 60 minuti). */
SPC.concorso({
  id: 'enti-locali-istruttori',         // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 21,

  titolo: 'Istruttori enti locali',
  sottotitolo: 'Comuni, Province, Regioni · diploma',
  sigla: 'EL',
  colori: ['#3d3424', '#19150d'],
  tema: 'comuni',
  categoria: 'enti-locali', sottocategoria: 'comuni',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '',
  ambito: 'nazionale',
  ente: 'Comuni, Province, Città metropolitane e Regioni',
  parole: 'comune comuni provincia regione istruttore amministrativo enti locali tuel impiegato comunale',

  scheda: [
    ['Per chi', 'concorsi da istruttore amministrativo (diploma) nei Comuni e negli altri enti locali'],
    ['Bandi', 'escono tutto l\'anno su inPA e sui siti dei singoli enti'],
    ['Prova', 'STIMA: 40 quiz in 60 minuti, soglia 21/30'],
    ['Attenzione', 'ogni bando ha il suo programma: controlla sempre quello ufficiale']
  ],
  linkUfficiale: 'https://www.inpa.gov.it',

  prova: {
    titolo: 'Prova scritta (modello)',
    domande: 40,
    minuti: 60,
    punteggio: { esatta: 0.75, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'enti-locali', n: 18 },
      { materia: 'diritto-pa',  n: 14 },
      { materia: 'logica',      n: 4 },
      { materia: 'informatica', n: 2 },
      { materia: 'inglese',     n: 2 }
    ]
  },

  programma: {
    'enti-locali': 'TUEL (d.lgs. 267/2000): organi, atti, controlli; bilancio e contabilità degli enti locali; tributi comunali.',
    'diritto-pa': 'Procedimento amministrativo, accesso e trasparenza, pubblico impiego, anticorruzione, privacy, contratti pubblici.',
    'logica': 'Ragionamento logico (presente in molti bandi).',
    'informatica': 'Conoscenze informatiche di base (spesso verificate all\'orale).',
    'inglese': 'Inglese di base (spesso verificato all\'orale).'
  }
});
