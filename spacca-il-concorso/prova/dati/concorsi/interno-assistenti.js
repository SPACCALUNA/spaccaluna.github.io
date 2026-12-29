/* CONCORSO — Assistenti Ministero Interno (Ministero dell\'Interno)

   Autorizzato dal DPCM del 2 luglio 2026 (347 posti nell'Area assistenti, per diplomati).
   Il bando NON è ancora pubblicato (novembre 2026): numero di domande, tempo, punteggio e materie
   sono una STIMA basata sul modello RIPAM per assistenti (40 quesiti, 60 minuti, +0,75 / -0,25 / 0).
   Quando esce il bando: aggiornare scheda, prova, composizione e programma. */
SPC.concorso({
  id: 'interno-assistenti',                 // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 12,
  // bando atteso: capitolo visibile (dicembre 2026) per allenarsi in anticipo

  titolo: 'Assistenti Ministero Interno',
  sottotitolo: 'Ministero dell\'Interno · bando atteso',
  sigla: 'MI',
  colori: ['#22305a', '#0d1429'],
  tema: 'interno',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'ministeri', sottocategoria: 'interno',
  titoloStudio: 'diploma',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'atteso',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '',                     // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Ministero dell\'Interno',
  parole: 'ministero interno prefettura questura assistente amministrativo',   // parole in più per la ricerca

  scheda: [
    ['Posti', '347 autorizzati dal DPCM del 2 luglio 2026 (diploma)'],
    ['Bando', 'non ancora pubblicato: segui inPA e il sito dell\'ente'],
    ['Prova', 'STIMA sul modello RIPAM: 40 quiz in 60 minuti, soglia 21/30'],
    ['Attenzione', 'struttura e materie si aggiornano appena esce il bando'],
    ['Non confondere', 'con il bando del 29 dicembre 2026 per 317 posti a tempo determinato: ha un capitolo suo']
  ],
  linkUfficiale: 'https://www.interno.gov.it',

  prova: {
    titolo: 'Prova scritta (stima)',
    domande: 40,
    minuti: 60,
    punteggio: { esatta: 0.75, errata: -0.25, omessa: 0 },
    // dal motore 5 (app 1.4): situazionali come RIPAM, risposta neutra a metà punteggio e nessuna penalità
    punteggioMaterie: { situazionali: { esatta: 0.75, neutra: 0.375, errata: 0, omessa: 0 } },
    composizione: [
      { materia: 'diritto-pa',   n: 10 },
      { materia: 'ordinamento-interno', n: 15 },
      { materia: 'logica',       n: 7 },
      { materia: 'situazionali', n: 8 }
    ]
  },

  programma: {
    'diritto-pa': 'Materie comuni ai concorsi da assistente: procedimento amministrativo, pubblico impiego, trasparenza, privacy, reati contro la PA.',
    'ordinamento-interno': 'Organizzazione del Ministero, prefetture e pubblica sicurezza, immigrazione e cittadinanza, servizi demografici ed elettorali, enti locali.',
    'situazionali': 'Comportamento organizzativo: ogni risposta vale un punteggio diverso (+0,75 la più efficace, +0,375 la neutra, 0 la meno efficace, nessuna penalità). Dall\'app 1.4 la simulazione conta anche le risposte neutre.'
  }
});
