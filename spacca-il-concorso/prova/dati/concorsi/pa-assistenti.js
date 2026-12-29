/* CONCORSO — Assistenti PA (diplomati): capitolo fisso per i concorsi da assistente amministrativo
   di Ministeri, INPS, Agenzie fiscali e altri enti (soprattutto quelli gestiti da RIPAM/Formez).

   Modello: concorso unico RIPAM per 3.997 assistenti (bando del 23 dicembre 2025):
   40 quesiti in 60 minuti, +0,75 esatta, -0,25 errata, 0 omessa, soglia 21/30.
   Nel bando: 10 domande su materie comuni + 15 su materie del profilo + 7 di logica + 8 situazionali.
   Qui le 25 domande di materie (comuni + profilo) sono tutte di diritto pubblico e PA.
   Ogni bando ha le sue materie specifiche: questo capitolo copre la base comune. */
SPC.concorso({
  id: 'pa-assistenti',                 // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 10,

  titolo: 'Assistenti PA',
  sottotitolo: 'Ministeri, INPS, Agenzie · diplomati',
  sigla: 'PA',
  colori: ['#2e3d55', '#141c2b'],
  tema: 'pa',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'ministeri', sottocategoria: 'ripam',
  titoloStudio: 'diploma',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'atteso',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '',                     // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Dipartimento della Funzione pubblica (RIPAM)',
  parole: 'ministeri inps inail agenzie assistente amministrativo ripam funzione pubblica impiegato',   // parole in più per la ricerca

  scheda: [
    ['Per chi', 'concorsi da assistente (diploma) in Ministeri, INPS, Agenzie fiscali e altri enti'],
    ['Modello', 'concorso unico RIPAM per assistenti (bando di dicembre 2025, 3.997 posti)'],
    ['Prova', '40 quiz in 60 minuti, soglia 21/30'],
    ['Attenzione', 'ogni bando ha anche materie sue: controlla sempre il programma ufficiale']
  ],
  linkUfficiale: 'https://www.inpa.gov.it',

  prova: {
    titolo: 'Prova scritta (modello RIPAM)',
    domande: 40,
    minuti: 60,
    punteggio: { esatta: 0.75, errata: -0.25, omessa: 0 },
    // dal motore 5 (app 1.4): situazionali come RIPAM, risposta neutra a metà punteggio e nessuna penalità
    punteggioMaterie: { situazionali: { esatta: 0.75, neutra: 0.375, errata: 0, omessa: 0 } },
    composizione: [
      { materia: 'diritto-pa',   n: 25 },
      { materia: 'logica',       n: 7 },
      { materia: 'situazionali', n: 8 }
    ]
  },

  programma: {
    'diritto-pa': 'Costituzione e pubblica amministrazione, procedimento amministrativo (legge 241/1990), accesso e trasparenza, pubblico impiego e Codice di comportamento, anticorruzione e reati contro la PA, privacy (GDPR), amministrazione digitale, contratti pubblici.',
    'logica': 'Ragionamento logico-deduttivo (7 domande nel modello RIPAM).',
    'situazionali': 'Comportamento organizzativo: ogni risposta vale un punteggio diverso (+0,75 la più efficace, +0,375 la neutra, 0 la meno efficace, nessuna penalità). Dall\'app 1.4 la simulazione conta anche le risposte neutre.'
  }
});
