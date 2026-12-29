/* CATALOGO — l'elenco dei file di dati che l'app carica all'avvio.
   Per aggiungere un concorso o una materia nuova basta scrivere il suo file
   e aggiungere qui il nome. Non serve toccare nient'altro nell'app.

   versioneDati: aumentala di 1 ogni volta che cambi le domande,
   così il telefono ricarica i file aggiornati. */
SPC.catalogo({
  versioneDati: 25,
  cartella: 'dati/',

  // 0) impostazioni generali (email per le segnalazioni, versione)
  impostazioni: [
    'impostazioni.js'
  ],

  // 1) materie comuni a tutti i concorsi
  materie: [
    'materie.js'
  ],

  // 1b) categorie e sottocategorie della home (Forze armate, Ministeri, ...)
  categorie: [
    'categorie.js'
  ],

  // 2) un file per ogni concorso (capitolo dell'app)
  concorsi: [
    'concorsi/gdf-allievi-finanzieri.js',
    'concorsi/gdf-allievi-marescialli.js',
    'concorsi/carabinieri-allievi.js',
    'concorsi/carabinieri-marescialli.js',
    'concorsi/pa-assistenti.js',
    'concorsi/ade-assistenti.js',
    'concorsi/interno-317-commissioni.js',
    'concorsi/interno-assistenti.js',
    'concorsi/carabinieri-ausiliari.js',
    'concorsi/esercito-accademia.js',
    'concorsi/penitenziaria-allievi-agenti.js',
    'concorsi/esercito-aufp.js',
    'concorsi/comune-genova-istruttori.js',
    'concorsi/enti-locali-istruttori.js',
    'concorsi/asl-roma3-assistenti.js',
    'concorsi/asl-assistenti.js',
    'concorsi/asl-oss.js',
    'concorsi/docenti-primaria.js',
    'concorsi/docenti-secondaria.js',
    'concorsi/docenti-primaria-ufficiali.js',
    'concorsi/docenti-secondaria-ufficiali.js',
    'concorsi/prossimamente.js'
  ],

  // 3) le domande: un file per ogni materia
  domande: [
    'domande/logica.js',
    'domande/italiano.js',
    'domande/storia.js',
    'domande/educazione-civica.js',
    'domande/geografia.js',
    'domande/informatica.js',
    'domande/inglese.js',
    'domande/scienze.js',
    'domande/ragionamento-verbale.js',
    'domande/diritto-pa.js',
    'domande/situazionali.js',
    'domande/diritto-tributario.js',
    'domande/ordinamento-interno.js',
    'domande/immigrazione-asilo.js',
    'domande/arma-carabinieri.js',
    'domande/inglese-accademia.js',
    'domande/cultura-generale.js',
    'domande/enti-locali.js',
    'domande/legislazione-sanitaria.js',
    'domande/sanita-lazio.js',
    'domande/lavoro-ssn.js',
    'domande/contabilita-sanitaria.js',
    'domande/appalti-sanita.js',
    'domande/oss.js',
    'domande/pedagogia-didattica.js',
    'domande/docenti-ufficiali-2025.js',
    'domande/docenti-ufficiali-2024.js'
  ]
});
