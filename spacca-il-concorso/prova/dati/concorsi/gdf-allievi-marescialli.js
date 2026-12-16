/* CONCORSO — Allievi Marescialli, Guardia di Finanza (2027)

   Dati presi dall'edizione 2026 (98° corso, 983 posti, domande dal 20 febbraio al 23 marzo 2026,
   preselezione dal 14 aprile 2026). Vanno verificati e aggiornati quando esce il bando 2027.
   Nella prova vera le domande sono 50 facili (1 punto) e 50 difficili (3 punti):
   qui ogni risposta giusta vale 1 punto. Storia/educazione civica (20) e inglese/informatica (20)
   nel bando sono a coppie: la divisione 10 + 10 è una stima. */
SPC.concorso({
  id: 'gdf-allievi-marescialli',       // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 2,

  titolo: 'Allievi Marescialli',
  sottotitolo: 'Guardia di Finanza · 2027',
  sigla: 'Mar',                        // niente stemmi ufficiali
  colori: ['#28443f', '#0e1d1b'],
  tema: 'gdf',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'forze-armate', sottocategoria: 'gdf',
  titoloStudio: 'diploma',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'atteso',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '',                     // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Guardia di Finanza',
  parole: 'finanza maresciallo ispettori fiamme gialle militare',   // parole in più per la ricerca

  scheda: [
    ['Posti', '983 nel 2026 (2027 DA CONFERMARE col bando)'],
    ['Bando', 'atteso nei primi mesi del 2027 (stima sull\'edizione 2026)'],
    ['Requisiti', 'diploma, età e altri requisiti come da bando'],
    ['Prova', 'preselezione a quiz: 100 domande in 100 minuti'],
    ['Punteggio', 'nella prova vera le 50 domande difficili valgono 3 punti; qui ogni risposta giusta vale 1']
  ],
  linkUfficiale: 'https://concorsi.gdf.gov.it',

  prova: {
    titolo: 'Prova scritta di preselezione',
    domande: 100,
    minuti: 100,                                    // come nel 2026, DA CONFERMARE
    punteggio: { esatta: 1, errata: 0, omessa: 0 }, // semplificato: vedi nota in alto
    composizione: [
      { materia: 'logica',            n: 35 },
      { materia: 'italiano',          n: 25 },
      { materia: 'storia',            n: 10 },      // storia + educazione civica = 20
      { materia: 'educazione-civica', n: 10 },
      { materia: 'inglese',           n: 10 },      // inglese + informatica = 20
      { materia: 'informatica',       n: 10 }
    ]
  },

  programma: {
    'logica': 'Abilità logico-matematiche (35 domande nel 2026).',
    'italiano': 'Conoscenza ortografica, grammaticale e sintattica (25 domande nel 2026).',
    'storia': 'Storia ed educazione civica insieme: 20 domande nel 2026.',
    'inglese': 'Inglese e informatica insieme: 20 domande nel 2026.'
  }
});
