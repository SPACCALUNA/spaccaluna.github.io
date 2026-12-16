/* CONCORSO — Allievi Finanzieri, Guardia di Finanza (26° corso)

   Aggiornato col bando per 1.640 allievi finanzieri, pubblicato sul Portale inPA il 3 dicembre 2026:
   domande entro le ore 12:00 del 2 gennaio 2027, preselezione dal 21 gennaio 2027.
   Il bando non indica durata e punteggio della preselezione (li fissa la commissione):
   qui restano quelli usati finora, da correggere quando escono le istruzioni della prova. */
SPC.concorso({
  id: 'gdf-allievi-finanzieri',        // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',                     // 'attivo' oppure 'prossimamente'
  ordine: 1,                           // posizione nella home (1 = primo)

  titolo: 'Allievi Finanzieri',
  sottotitolo: 'Guardia di Finanza · 26° corso',
  sigla: 'GdF',                        // scritta nel tondino della tessera (niente stemmi ufficiali)
  colori: ['#2a4a35', '#0f2017'],
  tema: 'gdf',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'forze-armate', sottocategoria: 'gdf',
  titoloStudio: 'diploma',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'aperto',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '2027-01-02',               // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Guardia di Finanza',
  parole: 'finanza finanziere fiamme gialle militare',   // parole in più per la ricerca

  scheda: [
    ['Posti', '1.640: 1.420 contingente ordinario (di cui 204 ATPI) e 220 contingente di mare'],
    ['Bando', 'aperto · domande entro le ore 12:00 del 2 gennaio 2027 sul Portale Concorsi GdF'],
    ['Requisiti', 'diploma (anche se conseguito nell\'anno scolastico 2026/2027), età 18-24 anni (25 per i volontari delle Forze Armate)'],
    ['Prova', 'preselezione dal 21 gennaio 2027: 90 quiz (35 logica e matematica, 25 italiano, 10 storia, 10 educazione civica, 10 geografia)']
  ],
  linkUfficiale: 'https://concorsi.gdf.gov.it',

  prova: {
    titolo: 'Prova scritta di preselezione',
    domande: 90,
    minuti: 60,                                     // il bando non la indica: la fissa la commissione
    punteggio: { esatta: 1, errata: 0, omessa: 0 }, // il bando non lo indica: lo fissa la commissione
    composizione: [
      { materia: 'logica',            n: 35 },
      { materia: 'italiano',          n: 25 },
      { materia: 'storia',            n: 10 },
      { materia: 'educazione-civica', n: 10 },
      { materia: 'geografia',         n: 10 }
    ]
  },

  programma: {
    'storia': 'Le due guerre mondiali, guerra di liberazione, regimi totalitari, Assemblea costituente, ONU, NATO, Patto di Varsavia, Unione Europea, decolonizzazione, crisi energetica, debito pubblico, inflazione e disoccupazione.',
    'educazione-civica': 'Costituzione, organi dello Stato, autonomie locali, cenni sulle istituzioni dell\'Unione Europea.',
    'geografia': 'Territorio, confini, popolazione e risorse dell\'Italia; caratteristiche dei Paesi dell\'Unione Europea.'
  }
});
