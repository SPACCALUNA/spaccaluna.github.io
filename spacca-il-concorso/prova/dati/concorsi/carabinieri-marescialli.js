/* CONCORSO — Allievi Marescialli, Arma dei Carabinieri (2027)

   Dati presi dall'edizione 2026 (16° corso triennale 2026-2029, 898 posti, domande fino al 19 marzo 2026,
   banca dati ufficiale sul simulatore dell'Arma dal 21 febbraio al 24 marzo 2026).
   Prova preliminare 2026: fino a 100 quesiti in 60 minuti, +1 risposta esatta, 0 errata;
   passavano alla prova scritta i primi 3.600 in graduatoria.
   Il bando non indica quante domande ci sono per materia: la composizione qui sotto è una stima.
   Vanno verificati e aggiornati quando esce il bando 2027 (atteso tra febbraio e marzo). */
SPC.concorso({
  id: 'carabinieri-marescialli',       // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 4,

  titolo: 'Allievi Marescialli',
  sottotitolo: 'Arma dei Carabinieri · 2027',
  sigla: 'Mar',                        // niente stemmi ufficiali
  colori: ['#2b3157', '#10142e'],
  tema: 'carabinieri',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'forze-armate', sottocategoria: 'carabinieri',
  titoloStudio: 'diploma',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'atteso',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '',                     // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Arma dei Carabinieri',
  parole: 'carabiniere maresciallo ispettori arma militare',   // parole in più per la ricerca

  scheda: [
    ['Posti', '898 nel 2026 (2027 DA CONFERMARE col bando)'],
    ['Bando', 'atteso tra febbraio e marzo 2027 (stima sulle ultime edizioni)'],
    ['Requisiti', 'diploma, età e altri requisiti come da bando'],
    ['Prova', 'prova preliminare: fino a 100 quiz in 60 minuti'],
    ['Banca dati', 'nel 2026 l\'Arma ha pubblicato i quesiti ufficiali circa un mese prima della prova (esclusi lingua straniera e comprensione dei testi)']
  ],
  linkUfficiale: 'https://www.carabinieri.it/concorsi/area-concorsi/concorsi-pubblici',

  prova: {
    titolo: 'Prova preliminare',
    domande: 100,
    minuti: 60,                                     // come nel 2026, DA CONFERMARE
    punteggio: { esatta: 1, errata: 0, omessa: 0 }, // come nel 2026, DA CONFERMARE
    composizione: [                                 // stima: il bando non la indica
      { materia: 'logica',               n: 20 },
      { materia: 'italiano',             n: 18 },
      { materia: 'storia',               n: 10 },
      { materia: 'geografia',            n: 8 },
      { materia: 'educazione-civica',    n: 10 },
      { materia: 'scienze',              n: 8 },
      { materia: 'informatica',          n: 8 },
      { materia: 'inglese',              n: 8 },
      { materia: 'ragionamento-verbale', n: 10 }
    ]
  },

  programma: {
    'logica': 'Matematica e geometria (cultura generale).',
    'educazione-civica': 'Costituzione e cittadinanza italiana.',
    'inglese': 'Lingua straniera: nell\'app per ora c\'è l\'inglese.',
    'ragionamento-verbale': 'Capacità verbale, comprensione di testi e di istruzioni scritte. Queste domande nel 2026 non uscivano dalla banca dati ufficiale.'
  }
});
