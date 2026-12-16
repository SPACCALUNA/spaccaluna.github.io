/* CATEGORIE — come sono raggruppati i concorsi nella home.
   Ogni concorso dice in quale categoria e sottocategoria va, con i campi
   «categoria» e «sottocategoria» nel suo file (dati/concorsi/...).

   id        : nome tecnico, minuscolo e senza spazi
   nome      : come appare nell'app
   icona     : un'emoji
   tema      : motivo della scheda (forze, pa, comuni, sanita, scuola, oppure quelli dei concorsi)
   inArrivo  : true = la categoria (o sottocategoria) si vede anche se non ha ancora concorsi,
               con la scritta «In arrivo». Senza inArrivo, una categoria vuota non compare.
   messaggio : testo mostrato quando si tocca una categoria ancora vuota

   L'ordine qui sotto è l'ordine nella home.
   Le categorie viaggiano anche con gli aggiornamenti online (5-prepara-dati-online.bat). */
SPC.categorie([
  {
    id: 'forze-armate', nome: 'Forze armate e di polizia', icona: '🛡️', tema: 'forze',
    sottocategorie: [
      { id: 'gdf',           nome: 'Guardia di Finanza' },
      { id: 'carabinieri',   nome: 'Arma dei Carabinieri' },
      { id: 'esercito',      nome: 'Esercito Italiano' },
      { id: 'polizia',       nome: 'Polizia di Stato', inArrivo: true },
      { id: 'penitenziaria', nome: 'Polizia Penitenziaria', inArrivo: true }
    ]
  },
  {
    id: 'ministeri', nome: 'Ministeri e Agenzie', icona: '🏛️', tema: 'pa',
    sottocategorie: [
      { id: 'ripam',   nome: 'Concorsi unici RIPAM' },
      { id: 'interno', nome: 'Ministero dell\'Interno' },
      { id: 'entrate', nome: 'Agenzia delle Entrate' }
    ]
  },
  {
    id: 'enti-locali', nome: 'Regioni e Comuni', icona: '🏙️', tema: 'comuni', inArrivo: true,
    messaggio: 'Stiamo preparando i concorsi di Regioni, Comuni e Città metropolitane. Molte prove usano le stesse materie degli Assistenti PA: intanto puoi allenarti lì.',
    sottocategorie: [
      { id: 'regioni', nome: 'Regioni' },
      { id: 'comuni',  nome: 'Comuni' }
    ]
  },
  {
    id: 'sanita', nome: 'Sanità', icona: '🩺', tema: 'sanita', inArrivo: true,
    messaggio: 'Stiamo preparando i concorsi di ASL e aziende ospedaliere (amministrativi e OSS).',
    sottocategorie: [
      { id: 'asl', nome: 'ASL e ospedali' }
    ]
  },
  {
    id: 'scuola', nome: 'Scuola', icona: '🎓', tema: 'scuola', inArrivo: true,
    messaggio: 'Stiamo preparando i concorsi della scuola (docenti e personale ATA).',
    sottocategorie: [
      { id: 'docenti', nome: 'Docenti' },
      { id: 'ata', nome: 'Personale ATA' }
    ]
  }
]);
