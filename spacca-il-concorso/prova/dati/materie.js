/* MATERIE — comuni a tutti i concorsi.
   Una materia si scrive una volta sola e la usano tutti i concorsi che la prevedono:
   le domande di logica fatte per la GdF valgono anche per Carabinieri, Polizia, ecc.

   id     : nome tecnico, minuscolo e senza spazi (non cambiarlo mai dopo l'uscita)
   nome   : come appare nell'app
   icona  : un'emoji
   colore : colore della barra di avanzamento
   nomeInFrase (facoltativo): come scriverla dentro una frase, se non va con la minuscola (es. Arma dei Carabinieri) */
SPC.materie([
  { id: 'logica',            nome: 'Logica e matematica', icona: '🧩', colore: '#8fd6ff' },
  { id: 'italiano',          nome: 'Lingua italiana',     icona: '✍️', colore: '#ffb3c7' },
  { id: 'storia',            nome: 'Storia',              icona: '📜', colore: '#ffd24a' },
  { id: 'cultura-generale', nome: 'Cultura generale', nomeInFrase: 'cultura generale', icona: '💡', colore: '#9ee6c9' },
  { id: 'enti-locali', nome: 'Enti locali (TUEL)', nomeInFrase: 'enti locali', icona: '🏙️', colore: '#e6c98f' },
  { id: 'legislazione-sanitaria', nome: 'Legislazione sanitaria', nomeInFrase: 'legislazione sanitaria', icona: '🩺', colore: '#8fe0c0' },
  { id: 'lavoro-ssn', nome: 'Lavoro, atti e responsabilità nel SSN', nomeInFrase: 'lavoro, atti e responsabilità nel SSN', icona: '📋', colore: '#9fd8b0' },
  { id: 'contabilita-sanitaria', nome: 'Contabilità delle aziende sanitarie', nomeInFrase: 'contabilità delle aziende sanitarie', icona: '📊', colore: '#c6e38f' },
  { id: 'appalti-sanita', nome: 'Acquisti di beni e servizi', nomeInFrase: 'acquisti di beni e servizi', icona: '🛒', colore: '#f0c98f' },
  { id: 'oss', nome: 'Assistenza OSS', nomeInFrase: 'assistenza OSS', icona: '🧤', colore: '#a8d8f0' },
  { id: 'pedagogia-didattica', nome: 'Pedagogia e didattica', nomeInFrase: 'pedagogia e didattica', icona: '🍎', colore: '#f2b98a' },
  { id: 'uff-pedagogia', nome: 'Pedagogia e didattica · ufficiali', nomeInFrase: 'pedagogia e didattica (domande ufficiali)', icona: '🏛️', colore: '#f2b98a' },
  { id: 'uff-inglese', nome: 'Inglese · ufficiali', nomeInFrase: 'inglese (domande ufficiali)', icona: '🇬🇧', colore: '#8fd6ff' },
  { id: 'uff-digitale', nome: 'Competenze digitali · ufficiali', nomeInFrase: 'competenze digitali (domande ufficiali)', icona: '💻', colore: '#b9c2ff' },
  { id: 'educazione-civica', nome: 'Educazione civica',   icona: '⚖️', colore: '#b7f59a' },
  { id: 'geografia',         nome: 'Geografia',           icona: '🌍', colore: '#c9a8ff' },
  { id: 'informatica',       nome: 'Informatica',         icona: '💻', colore: '#7fe3d0' },
  { id: 'inglese',           nome: 'Lingua inglese',      icona: '🗣️', colore: '#ffcf9e' },
  { id: 'scienze',           nome: 'Scienze',             icona: '🔬', colore: '#a8e6ff' },
  { id: 'ragionamento-verbale', nome: 'Ragionamento verbale', icona: '📖', colore: '#ffd98f' },
  { id: 'diritto-pa',        nome: 'Diritto pubblico e PA', icona: '🏛️', colore: '#9ad1c9' },
  { id: 'situazionali',      nome: 'Quesiti situazionali', icona: '🤝', colore: '#c3b6ff' },
  { id: 'diritto-tributario', nome: 'Diritto tributario', icona: '🧾', colore: '#b8e986' },
  { id: 'immigrazione-asilo', nome: 'Immigrazione e asilo', nomeInFrase: 'immigrazione e asilo', icona: '🌍', colore: '#8fc4ff' },
  { id: 'ordinamento-interno', nome: 'Ordinamento del Ministero dell\'Interno', nomeInFrase: 'ordinamento del Ministero dell\'Interno', icona: '🏢', colore: '#9fc5ff' },
  // prova di inglese «Reading and Use of English» (Accademia Militare): domande raggruppate per testo (campo «brano»)
  { id: 'eng-cloze',    nome: 'Inglese · Multiple Choice Cloze', nomeInFrase: 'multiple choice cloze', icona: '🧩', colore: '#ffcf9e' },
  { id: 'eng-reading',  nome: 'Inglese · Reading (Multiple Choice)', nomeInFrase: 'reading a scelta multipla', icona: '📰', colore: '#ffb98a' },
  { id: 'eng-gapped',   nome: 'Inglese · Gapped Text', nomeInFrase: 'gapped text', icona: '🧷', colore: '#f7a6a6' },
  { id: 'eng-matching', nome: 'Inglese · Multiple Matching', nomeInFrase: 'multiple matching', icona: '🔗', colore: '#e7a6f7' },
  { id: 'arma-carabinieri',  nome: 'Arma dei Carabinieri', nomeInFrase: 'Arma dei Carabinieri', icona: '🎖️', colore: '#ff8f8f' }

]);
