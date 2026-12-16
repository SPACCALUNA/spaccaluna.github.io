/* CONCORSO — Allievi Agenti, Polizia Penitenziaria (2027)

   Dati presi dall'edizione 2026 (3.350 posti, bando del 12 febbraio 2026, domande fino al 25 marzo 2026,
   prova scritta dal 25 al 29 maggio 2026 a Roma). Il bando 2027 è atteso tra gennaio e marzo 2027:
   quando esce, aggiorna posti, date e requisiti e metti statoBando 'aperto'.

   Prova scritta 2026: 80 quiz a risposta multipla in 60 minuti, 0,125 punti per risposta esatta,
   0 per errata e non data (massimo 10), superata con almeno 6/10.
   I quiz uscivano da una banca dati ufficiale di 3.065 quesiti su cultura generale e materie della
   scuola dell'obbligo. La composizione qui sotto segue le proporzioni della banca dati 2026
   (cultura generale 957, italiano 801, scienze 534, geografia 390, storia 212, matematica 171):
   è una STIMA, perché il bando non dice quante domande escono per materia.
   La matematica (aritmetica e geometria) è nella materia «logica». */
SPC.concorso({
  id: 'penitenziaria-allievi-agenti',  // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 6,

  titolo: 'Allievi Agenti',
  sottotitolo: 'Polizia Penitenziaria · 2027',
  sigla: 'PP',                         // niente stemmi ufficiali
  colori: ['#23395e', '#0d1628'],
  tema: 'penitenziaria',
  categoria: 'forze-armate', sottocategoria: 'penitenziaria',
  titoloStudio: 'diploma',
  statoBando: 'atteso',
  scadenza: '',
  ambito: 'nazionale',
  ente: 'Polizia Penitenziaria',
  parole: 'polizia penitenziaria agente agenti allievi carceri ministero giustizia dap',

  scheda: [
    ['Bando', 'il bando 2027 è atteso tra gennaio e marzo 2027. Nel 2026 i posti erano 3.350: 1.340 per i civili e 2.010 riservati ai volontari delle Forze armate'],
    ['Requisiti (2026)', 'diploma, almeno 18 anni e meno di 28 per i civili (per i volontari il limite è 25 anni, elevabile fino a 3 anni)'],
    ['Prove', 'prova scritta a quiz, prove di efficienza fisica, accertamenti psico-fisici e attitudinali'],
    ['Prova scritta (2026)', '80 quiz in 60 minuti, 0,125 punti per risposta esatta, nessuna penalità; si supera con almeno 6/10'],
    ['Banca dati', 'nel 2026 i quiz uscivano da una banca dati ufficiale di 3.065 domande, pubblicata circa un mese e mezzo prima della prova'],
    ['In questa app', 'simulazioni con le stesse materie e lo stesso tempo, con domande originali. Quando uscirà la banca dati ufficiale, studiala insieme all\'app']
  ],
  linkUfficiale: 'https://www.giustizia.it',

  prova: {
    titolo: 'Prova scritta',
    domande: 80,
    minuti: 60,
    punteggio: { esatta: 0.125, errata: 0, omessa: 0 },
    composizione: [
      { materia: 'cultura-generale', n: 25 },
      { materia: 'italiano',         n: 21 },
      { materia: 'scienze',          n: 14 },
      { materia: 'geografia',        n: 10 },
      { materia: 'storia',           n: 6 },
      { materia: 'logica',           n: 4 }   // matematica: aritmetica e geometria
    ]
  },

  programma: {
    'cultura-generale': 'Arte, letteratura, musica, scienze e invenzioni, sport, mitologia, istituzioni internazionali, storia antica e medievale, geografia del mondo.',
    'italiano': 'Ortografia, grammatica, verbi, analisi logica e del periodo, significato delle parole.',
    'scienze': 'Corpo umano, biologia, chimica, fisica, astronomia e scienze della Terra.',
    'geografia': 'Geografia d\'Italia e d\'Europa: regioni, capoluoghi, fiumi, monti, capitali.',
    'storia': 'Storia d\'Italia e del mondo dall\'Ottocento a oggi.',
    'logica': 'Matematica di base: calcolo, frazioni, percentuali, proporzioni, geometria e problemi.'
  }
});
