/* CONCORSO — Ministero dell'Interno, 317 posti a tempo determinato (Commissioni territoriali asilo)

   Bando RIPAM pubblicato su inPA il 29/12/2026, domande entro le 23:59 del 28/01/2027 (quota 10 euro).
   240 funzionari amministrativi (laurea) + 77 assistenti amministrativi (diploma), contratto di 12 mesi,
   per le Commissioni territoriali per il riconoscimento della protezione internazionale. Concorso su base
   territoriale: un solo profilo e una sola regione (15 regioni; Lazio 18 F + 7 A).
   Prova unica scritta al computer, niente preselezione né orale: 40 quesiti in 60 minuti, soglia 21/30.
   25 sulle materie (+0,75 / -0,25 / 0), 7 di logica e ragionamento critico-verbale (+0,75 / -0,25 / 0),
   8 situazionali (+0,75 più efficace, +0,375 neutra, 0 meno efficace: con punteggioMaterie dal motore 5; le app fino alla 1.3 contano solo la più efficace).
   Materie: diritto costituzionale, amministrativo (procedimento, accesso), diritto dell'immigrazione
   (anche Patto UE migrazione e asilo), reati contro la PA, ordinamento del Ministero dell'Interno,
   inglese (B1 funzionari, A2 assistenti), informatica. Per gli assistenti alcune materie «a livello di elementi».
   La divisione dei 25 quesiti tra le materie NON è nel bando: quella sotto è una nostra stima.
   Non confondere con 'interno-assistenti' (347 assistenti a tempo indeterminato, bando ancora atteso). */
SPC.concorso({
  id: 'interno-317-commissioni',        // non cambiarlo mai: i progressi degli utenti sono legati a questo id
  stato: 'attivo',
  ordine: 11,

  titolo: 'Ministero dell\'Interno · 317 posti',
  sottotitolo: 'Funzionari e assistenti · Commissioni asilo',
  sigla: 'MI',
  colori: ['#2a3a6e', '#0f1630'],
  tema: 'interno',
  categoria: 'ministeri', sottocategoria: 'interno',
  titoloStudio: 'diploma',
  statoBando: 'aperto',
  scadenza: '2027-01-28',
  ambito: 'nazionale',
  ente: 'Ministero dell\'Interno (Commissione RIPAM)',
  parole: 'ministero interno 317 posti funzionari assistenti commissioni territoriali protezione internazionale asilo immigrazione prefettura ripam inpa tempo determinato',

  scheda: [
    ['Posti', '317 a tempo determinato (12 mesi): 240 funzionari amministrativi (laurea) e 77 assistenti amministrativi (diploma)'],
    ['Dove', 'Commissioni territoriali per la protezione internazionale in 15 regioni: si sceglie un solo profilo e una sola regione'],
    ['Domande', 'su inPA entro il 28 gennaio 2027, ore 23:59 (quota 10 euro)'],
    ['Prova', 'unica prova scritta al computer, senza preselezione né orale: 40 quiz in 60 minuti, soglia 21/30'],
    ['Quiz', '25 sulle materie e 7 di logica (+0,75 / −0,25), 8 situazionali (+0,75 la più efficace, +0,375 la neutra, nessuna penalità)'],
    ['Attenzione', 'la divisione dei 25 quiz tra le materie è una nostra stima: il bando indica solo le materie']
  ],
  linkUfficiale: 'https://www.inpa.gov.it',

  prova: {
    titolo: 'Prova scritta',
    domande: 40,
    minuti: 60,
    punteggio: { esatta: 0.75, errata: -0.25, omessa: 0 },
    // dal motore 5 (app 1.4): situazionali come RIPAM, risposta neutra a metà punteggio e nessuna penalità
    punteggioMaterie: { situazionali: { esatta: 0.75, neutra: 0.375, errata: 0, omessa: 0 } },
    composizione: [
      { materia: 'immigrazione-asilo',  n: 8 },
      { materia: 'diritto-pa',          n: 6 },
      { materia: 'ordinamento-interno', n: 5 },
      { materia: 'educazione-civica',   n: 2 },
      { materia: 'inglese',             n: 2 },
      { materia: 'informatica',         n: 2 },
      { materia: 'logica',              n: 4 },
      { materia: 'ragionamento-verbale', n: 3 },
      { materia: 'situazionali',        n: 8 }
    ]
  },

  programma: {
    'immigrazione-asilo': 'Diritto dell\'immigrazione e della protezione internazionale: Testo unico immigrazione, procedure d\'asilo e Commissioni territoriali, accoglienza, Patto UE sulla migrazione e l\'asilo.',
    'diritto-pa': 'Diritto amministrativo (procedimento e accesso agli atti) e reati contro la pubblica amministrazione.',
    'ordinamento-interno': 'Ordinamento e attività del Ministero dell\'Interno: organizzazione, prefetture, pubblica sicurezza, immigrazione e cittadinanza.',
    'educazione-civica': 'Diritto costituzionale: principi, diritti e organi dello Stato, Unione europea.',
    'inglese': 'Lingua inglese: livello B1 per i funzionari, A2 per gli assistenti.',
    'informatica': 'Informatica e tecnologie della comunicazione.',
    'logica': 'Ragionamento logico e numerico.',
    'ragionamento-verbale': 'Ragionamento critico-verbale: comprensione di brani e deduzioni.',
    'situazionali': 'Comportamento organizzativo: ogni risposta vale un punteggio diverso (+0,75 la più efficace, +0,375 la neutra, 0 la meno efficace, nessuna penalità). Dall\'app 1.4 la simulazione conta anche le risposte neutre.'
  }
});
