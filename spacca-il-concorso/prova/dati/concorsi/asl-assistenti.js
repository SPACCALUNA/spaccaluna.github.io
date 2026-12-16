/* CONCORSO — Assistenti amministrativi ASL e aziende ospedaliere (capitolo fisso)

   Per i bandi da assistente amministrativo (diploma) delle aziende sanitarie.
   Esempi recenti: Azienda Zero Calabria (41 posti), ASL Caserta (40), AUSL Ferrara (6, categorie protette,
   scadenza 4 gennaio 2027). Spesso: preselezione eventuale, scritto a quiz (soglia 21/30), pratica e orale.
   Numero di quiz e tempo cambiano da bando a bando: qui è una STIMA (40 quiz, 60 minuti). */
SPC.concorso({
  id: 'asl-assistenti',                 // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 30,

  titolo: 'Assistenti amministrativi ASL',
  sottotitolo: 'ASL e ospedali · diploma',
  sigla: 'ASL',
  colori: ['#1f4a3c', '#0c1f19'],
  tema: 'sanita',
  categoria: 'sanita', sottocategoria: 'asl',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '',
  ambito: 'nazionale',
  ente: 'Aziende sanitarie e ospedaliere',
  parole: 'asl ausl ospedale azienda sanitaria assistente amministrativo sanità ssn',

  scheda: [
    ['Per chi', 'concorsi da assistente amministrativo (diploma) di ASL, ospedali e aziende sanitarie'],
    ['Bandi', 'escono spesso, a livello regionale: segui inPA e i siti delle aziende'],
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
      { materia: 'legislazione-sanitaria', n: 16 },
      { materia: 'diritto-pa',             n: 16 },
      { materia: 'informatica',            n: 4 },
      { materia: 'inglese',                n: 4 }
    ]
  },

  programma: {
    'legislazione-sanitaria': 'Art. 32 della Costituzione, Servizio sanitario nazionale (legge 833/1978, d.lgs. 502/1992), organizzazione delle aziende sanitarie, LEA, diritti del paziente, finanziamento.',
    'diritto-pa': 'Diritto amministrativo, procedimento (legge 241/1990), pubblico impiego (d.lgs. 165/2001), trasparenza, anticorruzione, privacy.',
    'informatica': 'Conoscenze informatiche di base.',
    'inglese': 'Inglese di base.'
  }
});
