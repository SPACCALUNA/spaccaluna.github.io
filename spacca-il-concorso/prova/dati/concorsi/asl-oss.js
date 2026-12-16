/* CONCORSO — Operatore socio-sanitario (OSS) nelle aziende sanitarie (capitolo fisso)

   Per i tanti bandi OSS di ASL, ospedali e aziende pubbliche di servizi alla persona.
   Di solito: eventuale preselezione, prova pratica (spesso a quiz) con soglia 21/30, orale.
   Numero di quiz e tempo cambiano da bando a bando: qui è una STIMA (30 quiz, 30 minuti). */
SPC.concorso({
  id: 'asl-oss',                        // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 31,

  titolo: 'Operatori socio-sanitari (OSS)',
  sottotitolo: 'ASL e ospedali · attestato OSS',
  sigla: 'OSS',
  colori: ['#24504a', '#0d201d'],
  tema: 'sanita',
  categoria: 'sanita', sottocategoria: 'asl',
  titoloStudio: 'licenza-media',
  statoBando: 'aperto',
  scadenza: '',
  ambito: 'nazionale',
  ente: 'Aziende sanitarie e ospedaliere',
  parole: 'oss operatore socio sanitario asl ospedale rsa assistenza',

  scheda: [
    ['Per chi', 'concorsi OSS: serve la licenza media e l\'attestato di qualifica OSS'],
    ['Bandi', 'escono spesso, a livello regionale: segui inPA e i siti delle aziende'],
    ['Prova', 'STIMA: 30 quiz in 30 minuti, soglia 21/30'],
    ['Attenzione', 'ogni bando ha il suo programma: controlla sempre quello ufficiale']
  ],
  linkUfficiale: 'https://www.inpa.gov.it',

  prova: {
    titolo: 'Prova a quiz (modello)',
    domande: 30,
    minuti: 30,
    punteggio: { esatta: 1, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'oss',                    n: 26 },
      { materia: 'legislazione-sanitaria', n: 4 }
    ]
  },

  programma: {
    'oss': 'Profilo dell\'OSS, igiene e prevenzione delle infezioni, assistenza di base alla persona, mobilizzazione, parametri vitali, sicurezza sul lavoro, relazione d\'aiuto.',
    'legislazione-sanitaria': 'Elementi di organizzazione del Servizio sanitario nazionale e diritti del paziente.'
  }
});
