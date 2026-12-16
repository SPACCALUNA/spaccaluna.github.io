/* CONCORSO — Allievi Carabinieri, Arma dei Carabinieri (2027)

   Dati presi dall'edizione 2026 (bando del 7 marzo 2026, 3.081 posti, prova scritta dal 21 aprile).
   Vanno verificati e aggiornati quando esce il bando 2027. Le voci "DA CONFERMARE" sono stime.
   Il bando non indica quante domande ci sono per materia: la composizione qui sotto è una stima.
   Tutte le materie del programma sono presenti (lingua straniera: solo inglese).
   Materie allineate all'allegato F del bando 2026. La banca dati ufficiale era consultabile solo sul
   simulatore dell'Arma con il codice del candidato (12 marzo – 19 aprile 2026): le domande dell'app
   sono scritte da SPACCALUNA Software, non copiate dalla banca dati. */
SPC.concorso({
  id: 'carabinieri-allievi',           // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 3,

  titolo: 'Allievi Carabinieri',
  sottotitolo: 'Arma dei Carabinieri · 2027',
  sigla: 'CC',                         // niente stemmi ufficiali
  colori: ['#24365f', '#0e1731'],
  tema: 'carabinieri',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'forze-armate', sottocategoria: 'carabinieri',
  titoloStudio: 'diploma',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'atteso',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '',                     // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Arma dei Carabinieri',
  parole: 'carabiniere arma militare',   // parole in più per la ricerca

  scheda: [
    ['Posti', '3.081 nel 2026 (2027 DA CONFERMARE col bando)'],
    ['Bando', 'atteso verso marzo 2027 (stima sull\'edizione 2026)'],
    ['Requisiti', 'diploma, età e altri requisiti come da bando'],
    ['Prova', 'questionario a risposta multipla, fino a 100 quesiti']
  ],
  linkUfficiale: 'https://www.carabinieri.it/concorsi/area-concorsi/concorsi-pubblici',

  prova: {
    titolo: 'Prova scritta di selezione',
    domande: 100,
    minuti: 60,                                     // DA CONFERMARE col bando
    punteggio: { esatta: 1, errata: 0, omessa: 0 }, // come nel 2026, DA CONFERMARE
    composizione: [                                 // stima: il bando non la indica
      // pesi ricavati dalle materie dell'allegato F e da quanto pesano nella banca dati 2026
      { materia: 'logica',               n: 18 },   // matematica, geometria, logica deduttiva
      { materia: 'italiano',             n: 14 },
      { materia: 'storia',               n: 12 },
      { materia: 'geografia',            n: 8 },
      { materia: 'educazione-civica',    n: 7 },    // costituzione e cittadinanza italiana
      { materia: 'scienze',              n: 6 },
      { materia: 'informatica',          n: 10 },
      { materia: 'arma-carabinieri',     n: 10 },   // storia e struttura ordinativa dell'Arma
      { materia: 'inglese',              n: 8 },
      { materia: 'ragionamento-verbale', n: 7 }
    ]
  },

  programma: {
    'italiano': 'Cultura generale: lingua italiana (grammatica, ortografia, lessico).',
    'storia': 'Cultura generale: storia, con molte domande nella banca dati ufficiale.',
    'geografia': 'Cultura generale: geografia d\'Italia, d\'Europa e del mondo.',
    'logica': 'Cultura generale e logica: matematica, geometria e quesiti logico-deduttivi.',
    'educazione-civica': 'Cultura generale: Costituzione e cittadinanza italiana.',
    'scienze': 'Cultura generale: corpo umano, biologia, chimica, fisica, astronomia e scienze della Terra.',
    'informatica': 'Conoscenza delle apparecchiature e delle applicazioni informatiche più diffuse.',
    'arma-carabinieri': 'Storia e struttura ordinativa dell\'Arma dei Carabinieri.',
    'ragionamento-verbale': 'Ragionamento verbale e comprensione di testi e istruzioni scritte (non presenti nella banca dati ufficiale).',
    'inglese': 'Lingua straniera a scelta tra inglese, francese, spagnolo e tedesco: nell\'app per ora c\'è l\'inglese.'
  }
});
