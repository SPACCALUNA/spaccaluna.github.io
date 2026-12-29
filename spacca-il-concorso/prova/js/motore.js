/* Spacca il Concorso — motore dati e quiz.
   © 2026 SPACCALUNA Software. Tutti i diritti riservati.

   QUESTO FILE NON VA TOCCATO PER AGGIUNGERE DOMANDE O CONCORSI.
   Tutti i contenuti stanno nella cartella dati/ (vedi LEGGIMI.md).

   Come funziona:
   - dati/catalogo.js dice quali file di dati caricare.
   - ogni file di dati chiama una di queste funzioni:
       SPC.materie([...])           elenco delle materie (comuni a tutti i concorsi)
       SPC.categorie([...])         categorie e sottocategorie della home
       SPC.concorso({...})          un concorso (capitolo dell'app)
       SPC.domande('materia', [...]) domande di una materia
   - il motore controlla i dati e segnala gli errori in Info > Controllo dati. */
(function (g) {
  'use strict';

  var DB = {
    catalogo: null,
    materie: {}, ordineMaterie: [],
    concorsi: {}, ordineConcorsi: [],
    categorie: {}, ordineCategorie: [],
    domande: {},          // materiaId -> [domande]
    perId: {},            // idDomanda -> domanda
    errori: [],
    file: ''
  };

  function errore(msg) {
    DB.errori.push((DB.file ? '[' + DB.file + '] ' : '') + msg);
    try { console.warn('[Spacca il Concorso] ' + msg); } catch (e) {}
  }

  function mescola(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- Registrazione dei dati ---------- */

  var SPC = { VERSIONE_MOTORE: 5, DB: DB, mescola: mescola };

  SPC.catalogo = function (c) { DB.catalogo = c; };

  // impostazioni generali (dati/impostazioni.js)
  SPC.CONFIG = { versioneApp: '1.0', emailSegnalazioni: '', urlDati: '', avviso: null };
  SPC.impostazioni = function (o) { for (var k in o) SPC.CONFIG[k] = o[k]; };

  SPC.materie = function (lista) {
    (lista || []).forEach(function (m) {
      if (!m || !m.id) { errore('materia senza id'); return; }
      if (DB.materie[m.id]) { errore('materia duplicata: ' + m.id); return; }
      DB.materie[m.id] = m;
      DB.ordineMaterie.push(m.id);
      if (!DB.domande[m.id]) DB.domande[m.id] = [];
    });
  };

  SPC.categorie = function (lista) {
    (lista || []).forEach(function (k) {
      if (!k || !k.id || !k.nome) { errore('categoria senza id o nome'); return; }
      if (DB.categorie[k.id]) { errore('categoria duplicata: ' + k.id); return; }
      k.sottocategorie = Array.isArray(k.sottocategorie) ? k.sottocategorie.filter(function (x) { return x && x.id && x.nome; }) : [];
      DB.categorie[k.id] = k;
      DB.ordineCategorie.push(k.id);
    });
  };
  function azzeraCategorie() { DB.categorie = {}; DB.ordineCategorie = []; }

  SPC.concorso = function (c) {
    if (!c || !c.id) { errore('concorso senza id'); return; }
    if (DB.concorsi[c.id]) { errore('concorso duplicato: ' + c.id); return; }
    c.stato = c.stato || 'prossimamente';
    c.ordine = typeof c.ordine === 'number' ? c.ordine : 100;
    DB.concorsi[c.id] = c;
    DB.ordineConcorsi.push(c.id);
  };

  SPC.domande = function (materiaId, lista) {
    if (!DB.materie[materiaId]) {
      errore('materia sconosciuta "' + materiaId + '": aggiungila prima in dati/materie.js');
      return;
    }
    (lista || []).forEach(function (d, i) {
      var dove = materiaId + ' n.' + (i + 1);
      if (!d || typeof d.id !== 'string' || !d.id) { errore(dove + ': manca l\'id'); return; }
      if (DB.perId[d.id]) { errore('id ripetuto: ' + d.id + ' (ogni domanda deve avere un id unico)'); return; }
      if (!d.testo) { errore(d.id + ': manca il testo'); return; }
      if (!Array.isArray(d.opzioni) || d.opzioni.length < 2) { errore(d.id + ': servono almeno 2 opzioni'); return; }
      if (typeof d.esatta !== 'number' || d.esatta < 0 || d.esatta >= d.opzioni.length || d.esatta % 1) {
        errore(d.id + ': "esatta" deve essere il numero dell\'opzione giusta (0 = prima)'); return;
      }
      d.materia = materiaId;
      DB.domande[materiaId].push(d);
      DB.perId[d.id] = d;
    });
  };

  /* ---------- Caricamento (legge dati/catalogo.js) ---------- */

  function caricaScript(src) {
    return new Promise(function (ok) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { ok(true); };
      s.onerror = function () { errore('file non trovato: ' + src); ok(false); };
      document.head.appendChild(s);
    });
  }

  function verifica() {
    DB.ordineConcorsi.forEach(function (id) {
      var c = DB.concorsi[id];
      if (c.stato !== 'attivo') return;
      if (!c.prova || !Array.isArray(c.prova.composizione)) { errore(id + ': manca prova.composizione'); return; }
      c.prova.composizione.forEach(function (p) {
        if (!DB.materie[p.materia]) errore(id + ': la materia "' + p.materia + '" non esiste in materie.js');
      });
    });
    DB.ordineConcorsi.forEach(function (id) {
      var c = DB.concorsi[id];
      if (c.visibile === false || !c.categoria || !DB.ordineCategorie.length) return;
      var k = DB.categorie[c.categoria];
      if (!k) { errore(id + ': la categoria "' + c.categoria + '" non esiste in categorie.js'); return; }
      if (c.sottocategoria && !k.sottocategorie.some(function (x) { return x.id === c.sottocategoria; }))
        errore(id + ': la sottocategoria "' + c.sottocategoria + '" non esiste nella categoria ' + k.id);
    });
    DB.ordineConcorsi.sort(function (a, b) { return DB.concorsi[a].ordine - DB.concorsi[b].ordine; });
  }

  SPC.carica = function () {
    var c = DB.catalogo;
    if (!c) { errore('dati/catalogo.js mancante'); return Promise.resolve(DB); }
    var base = c.cartella || 'dati/', v = c.versioneDati || 1;
    DB.versioneInterna = v;
    var file = [].concat(c.impostazioni || [], c.materie || [], c.categorie || [], c.concorsi || [], c.domande || []);
    return file.reduce(function (p, f) {
      return p.then(function () { DB.file = f; return caricaScript(base + f + '?v=' + v); });
    }, Promise.resolve()).then(function () {
      DB.file = ''; verifica();
      SPC.applicaDatiScaricati();   // se c'è un aggiornamento online più nuovo già scaricato, lo uso
      return DB;
    });
  };

  /* ---------- Aggiornamenti delle domande da internet ----------
     Le domande e i concorsi possono arrivare da un indirizzo online (CONFIG.urlDati),
     senza pubblicare una nuova versione dell'app su Google Play.
     Online ci sono due file, creati da 5-prepara-dati-online.bat:
       versione.json  piccolo: numero di versione dei dati + avviso per la home
       dati.json      grande: materie, categorie, concorsi e domande (pacchetto completo)
     L'app controlla versione.json a ogni avvio; se trova dati più nuovi scarica dati.json,
     lo controlla e lo salva sul telefono. Senza internet usa l'ultimo pacchetto salvato,
     oppure i dati dentro l'app. Un pacchetto sbagliato viene scartato: l'app non si rompe. */

  var CHIAVE_DATI = 'spc-dati-online', CHIAVE_AVVISO = 'spc-avviso-online';

  function leggiLS(k) { try { var t = localStorage.getItem(k); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function scriviLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function cancellaLS(k) { try { localStorage.removeItem(k); } catch (e) {} }

  // controlla un pacchetto PRIMA di usarlo: restituisce l'elenco dei problemi (vuoto = va bene)
  SPC.validaPacchetto = function (p) {
    var err = [];
    if (!p || typeof p !== 'object') return ['pacchetto vuoto'];
    if (p.formato !== 1) err.push('formato sconosciuto');
    if (typeof p.versioneDati !== 'number') err.push('manca versioneDati');
    if (!Array.isArray(p.materie) || !p.materie.length) err.push('mancano le materie');
    if (!Array.isArray(p.concorsi) || !p.concorsi.length) err.push('mancano i concorsi');
    if (!p.domande || typeof p.domande !== 'object') err.push('mancano le domande');
    if (p.categorie != null && (!Array.isArray(p.categorie) || p.categorie.some(function (k) { return !k || !k.id || !k.nome; }))) err.push('categorie non valide');
    if (err.length) return err;
    var mat = {}, ids = {}, quante = {};
    p.materie.forEach(function (m) { if (!m || !m.id || !m.nome) err.push('materia non valida'); else mat[m.id] = 1; });
    Object.keys(p.domande).forEach(function (m) {
      if (!mat[m]) { err.push('domande di una materia sconosciuta: ' + m); return; }
      var l = p.domande[m];
      if (!Array.isArray(l)) { err.push(m + ': elenco non valido'); return; }
      quante[m] = l.length;
      l.forEach(function (d) {
        if (!d || typeof d.id !== 'string' || !d.id) { err.push(m + ': domanda senza id'); return; }
        if (ids[d.id]) err.push('id ripetuto: ' + d.id); ids[d.id] = 1;
        if (!d.testo || !Array.isArray(d.opzioni) || d.opzioni.length < 2) err.push(d.id + ': testo o opzioni mancanti');
        else if (typeof d.esatta !== 'number' || d.esatta < 0 || d.esatta >= d.opzioni.length || d.esatta % 1) err.push(d.id + ': esatta non valida');
        else if (d.neutra != null && (typeof d.neutra !== 'number' || d.neutra < 0 || d.neutra >= d.opzioni.length || d.neutra % 1 || d.neutra === d.esatta)) err.push(d.id + ': neutra non valida');
      });
    });
    p.concorsi.forEach(function (c) {
      if (!c || !c.id || !c.titolo) { err.push('concorso non valido'); return; }
      if (c.stato !== 'attivo') return;
      if (!c.prova || !Array.isArray(c.prova.composizione)) { err.push(c.id + ': manca prova.composizione'); return; }
      c.prova.composizione.forEach(function (x) {
        if (!mat[x.materia]) err.push(c.id + ': materia sconosciuta ' + x.materia);
        else if ((quante[x.materia] || 0) < (x.n || 0)) err.push(c.id + ': poche domande di ' + x.materia);
      });
    });
    return err.slice(0, 20);
  };

  // sostituisce i dati in memoria con quelli del pacchetto (già controllato)
  var CAMPI_HOME = ['categoria', 'sottocategoria', 'titoloStudio', 'statoBando', 'scadenza', 'ambito', 'regione', 'ente', 'parole'];
  function usaPacchetto(p) {
    var prima = DB.concorsi;   // concorsi già caricati (quelli dentro l'app)
    DB.materie = {}; DB.ordineMaterie = []; DB.concorsi = {}; DB.ordineConcorsi = [];
    DB.domande = {}; DB.perId = {};
    var erroriPrima = DB.errori.length;
    DB.file = 'dati online v' + p.versioneDati;
    SPC.materie(p.materie);
    // le categorie arrivano col pacchetto; un pacchetto vecchio senza categorie tiene quelle dentro l'app
    if (Array.isArray(p.categorie) && p.categorie.length) { azzeraCategorie(); SPC.categorie(p.categorie); }
    p.concorsi.forEach(function (c) {
      // pacchetto vecchio (senza categorie): prendo categoria e filtri dal concorso uguale dentro l'app
      var vecchio = prima[c.id];
      if (!c.categoria && vecchio) CAMPI_HOME.forEach(function (k) { if (c[k] == null && vecchio[k] != null) c[k] = vecchio[k]; });
      if (c.id === 'prossimamente' && vecchio && vecchio.visibile === false) c.visibile = false;
      SPC.concorso(c);
    });
    Object.keys(p.domande).forEach(function (m) { SPC.domande(m, p.domande[m]); });
    DB.file = ''; verifica();
    if (DB.catalogo) DB.catalogo.versioneDati = p.versioneDati;
    DB.origine = 'online';
    return DB.errori.length === erroriPrima;
  }

  // all'avvio (e dopo un download): usa il pacchetto salvato se è più nuovo dei dati dentro l'app
  SPC.applicaDatiScaricati = function () {
    var salvato = leggiLS(CHIAVE_DATI);
    if (!salvato || !salvato.pacchetto) { DB.origine = DB.origine || 'app'; return false; }
    var attuale = (DB.catalogo && DB.catalogo.versioneDati) || 0;
    if (salvato.versioneDati <= (DB.versioneInterna || 0)) {
      // l'app aggiornata da Google Play ha già dati uguali o più nuovi: il pacchetto vecchio non serve più
      cancellaLS(CHIAVE_DATI); return false;
    }
    if (salvato.versioneDati <= attuale && DB.origine === 'online') return false;
    if (SPC.validaPacchetto(salvato.pacchetto).length) { cancellaLS(CHIAVE_DATI); return false; }
    // copia: il pacchetto salvato non va modificato dal motore
    return usaPacchetto(JSON.parse(JSON.stringify(salvato.pacchetto)));
  };

  function scarica(url, ms) {
    return new Promise(function (ok, ko) {
      var finito = false, t = setTimeout(function () { finito = true; ko(new Error('tempo scaduto')); }, ms || 10000);
      fetch(url, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (j) { if (!finito) { clearTimeout(t); ok(j); } }, function (e) { if (!finito) { clearTimeout(t); ko(e); } });
    });
  }

  // controlla online; risponde { nuovo: true/false, versioneDati, errore }
  SPC.controllaAggiornamenti = function () {
    var base = String(SPC.CONFIG.urlDati || '').trim();
    if (!base || typeof fetch !== 'function') return Promise.resolve({ nuovo: false, spento: true });
    if (base.slice(-1) !== '/') base += '/';
    var attuale = (DB.catalogo && DB.catalogo.versioneDati) || 0;
    return scarica(base + 'versione.json?t=' + Date.now(), 8000).then(function (v) {
      if (!v || typeof v.versioneDati !== 'number') throw new Error('versione.json non valido');
      scriviLS(CHIAVE_AVVISO, v.avviso || null);
      if (v.versioneDati <= attuale) return { nuovo: false, versioneDati: attuale };
      if ((v.richiedeMotore || 1) > SPC.VERSIONE_MOTORE) return { nuovo: false, versioneDati: attuale, serveApp: true };
      return scarica(base + (v.file || 'dati.json') + '?v=' + v.versioneDati, 30000).then(function (p) {
        var err = SPC.validaPacchetto(p);
        if (err.length) throw new Error('pacchetto scartato: ' + err[0]);
        if (p.versioneDati !== v.versioneDati) throw new Error('versioni diverse tra versione.json e dati.json');
        if (!scriviLS(CHIAVE_DATI, { versioneDati: p.versioneDati, scaricato: Date.now(), pacchetto: p })) throw new Error('spazio insufficiente sul telefono');
        return { nuovo: true, versioneDati: p.versioneDati };
      });
    }).catch(function (e) {
      try { console.warn('[Spacca il Concorso] aggiornamento online: ' + e.message); } catch (x) {}
      return { nuovo: false, errore: e.message };
    });
  };

  // avviso da mostrare in home: quello online (se c'è) ha la precedenza su quello dentro l'app
  SPC.avviso = function () {
    var online = leggiLS(CHIAVE_AVVISO), a = online || SPC.CONFIG.avviso;
    if (!a || !a.id || !a.testo) return null;
    if (a.scadenza && new Date() > new Date(a.scadenza + 'T23:59:59')) return null;
    try { if (localStorage.getItem('spc-avviso-chiuso') === String(a.id)) return null; } catch (e) {}
    return a;
  };
  SPC.chiudiAvviso = function (id) { try { localStorage.setItem('spc-avviso-chiuso', String(id)); } catch (e) {} };

  /* ---------- Domande per concorso ---------- */

  // Una domanda vale per tutti i concorsi che usano la sua materia,
  // a meno che abbia "concorsi": [...] (allora vale solo per quelli).
  SPC.domandePer = function (concorsoId, materiaId) {
    return (DB.domande[materiaId] || []).filter(function (d) {
      return !d.concorsi || d.concorsi.indexOf(concorsoId) >= 0;
    });
  };

  /* ---------- Concorsi nascosti ----------
     Un concorso con «visibile: false» resta nei dati (domande comprese) ma non compare agli utenti.
     Per vederlo lo stesso (prove, anteprima): Info → tocca 5 volte la riga «Versione». */
  SPC.anteprima = function () {
    try { if (localStorage.getItem('spc-anteprima') === '1') return true; } catch (e) {}
    return /anteprima/.test(location.search || '');
  };
  SPC.setAnteprima = function (on) { try { localStorage.setItem('spc-anteprima', on ? '1' : '0'); } catch (e) {} };
  SPC.visibile = function (c) { return !!c && (c.visibile !== false || SPC.anteprima()); };
  SPC.concorsiVisibili = function () {
    return DB.ordineConcorsi.filter(function (id) { return SPC.visibile(DB.concorsi[id]); });
  };
  SPC.nascosti = function () {
    return DB.ordineConcorsi.filter(function (id) { return DB.concorsi[id].visibile === false; });
  };

  /* ---------- Categorie, filtri e ricerca (home) ---------- */
  var GRADO = { 'licenza-media': 1, 'diploma': 2, 'laurea': 3 };
  SPC.TITOLI = [['licenza-media', 'Licenza media'], ['diploma', 'Diploma'], ['laurea', 'Laurea']];
  SPC.STATI_BANDO = [['aperto', 'Bando aperto'], ['atteso', 'Bando atteso'], ['chiuso', 'Bando chiuso']];
  SPC.REGIONI = ['Abruzzo', 'Basilicata', 'Calabria', 'Campania', 'Emilia-Romagna', 'Friuli-Venezia Giulia', 'Lazio', 'Liguria',
    'Lombardia', 'Marche', 'Molise', 'Piemonte', 'Puglia', 'Sardegna', 'Sicilia', 'Toscana', 'Trentino-Alto Adige', 'Umbria',
    'Valle d\'Aosta', 'Veneto'];

  // stato del bando: se la scadenza è passata, il bando aperto diventa chiuso da solo
  SPC.statoBando = function (c) {
    var st = c && c.statoBando;
    if (st === 'aperto' && c.scadenza && new Date() > new Date(c.scadenza + 'T23:59:59')) return 'chiuso';
    return st || '';
  };
  SPC.sottocategoria = function (c) {
    var k = c && DB.categorie[c.categoria]; if (!k) return null;
    for (var i = 0; i < k.sottocategorie.length; i++) if (k.sottocategorie[i].id === c.sottocategoria) return k.sottocategorie[i];
    return null;
  };
  // id della categoria in cui mostrare un concorso ('altri' se non ne ha una valida)
  SPC.categoriaDi = function (c) { return c && DB.categorie[c.categoria] ? c.categoria : 'altri'; };

  function normale(t) {
    t = String(t == null ? '' : t).toLowerCase();
    try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    return t.replace(/[^a-z0-9]+/g, ' ').trim();
  }
  SPC.normale = normale;

  // f = { titolo: 'diploma', bando: 'aperto', dove: 'nazionali' | 'Lazio' | '' }, testo = ricerca
  SPC.passaFiltri = function (c, f, testo) {
    f = f || {};
    if (f.titolo) { var g = GRADO[c.titoloStudio]; if (g && g > GRADO[f.titolo]) return false; }
    if (f.bando && SPC.statoBando(c) !== f.bando) return false;
    if (f.dove) {
      var reg = c.ambito === 'regionale';
      if (f.dove === 'nazionali') { if (reg) return false; }
      else if (reg && c.regione !== f.dove) return false;
    }
    var q = normale(testo);
    if (q) {
      var k = DB.categorie[c.categoria], sc = SPC.sottocategoria(c);
      var dove = normale([c.titolo, c.sottotitolo, c.sigla, c.ente, c.parole, c.regione, k && k.nome, sc && sc.nome,
        (SPC.TITOLI.filter(function (x) { return x[0] === c.titoloStudio; })[0] || [])[1]].join(' '));
      var parole = q.split(' ');
      for (var i = 0; i < parole.length; i++) if (dove.indexOf(parole[i]) < 0) return false;
    }
    return true;
  };
  SPC.filtra = function (f, testo) {
    return SPC.concorsiVisibili().filter(function (id) {
      var c = DB.concorsi[id];
      return id !== 'prossimamente' && SPC.passaFiltri(c, f, testo);
    });
  };
  SPC.filtriAttivi = function (f) { return !!(f && (f.titolo || f.bando || f.dove)); };

  SPC.materieDi = function (concorsoId) {
    var c = DB.concorsi[concorsoId];
    return c && c.prova ? c.prova.composizione.map(function (p) { return p.materia; }) : [];
  };

  // Numero totale di domande nella banca dati (tutte le materie), per la scritta in home
  // conta solo le materie dei concorsi visibili e attivi, così la scritta in home non promette domande nascoste
  SPC.totaleBanca = function () {
    var usate = {}, n = 0;
    SPC.concorsiVisibili().forEach(function (id) {
      if (DB.concorsi[id].stato === 'attivo') SPC.materieDi(id).forEach(function (m) { usate[m] = 1; });
    });
    for (var m in usate) n += (DB.domande[m] || []).length;
    return n;
  };

  SPC.totaleDomande = function (concorsoId) {
    return SPC.materieDi(concorsoId).reduce(function (n, m) { return n + SPC.domandePer(concorsoId, m).length; }, 0);
  };

  /* ---------- Progressi (salvati sul telefono) ---------- */

  var KP = 'spc-progressi-v1', KS = 'spc-storico-v1';
  function leggi(k, def) { try { return JSON.parse(localStorage.getItem(k)) || def; } catch (e) { return def; } }
  function scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var P = leggi(KP, {});

  // per ogni domanda: v = volte vista, ok = volte giusta, u = ultima risposta giusta (1) o sbagliata (0)
  SPC.registra = function (id, giusta) {
    var r = P[id] || { v: 0, ok: 0, u: 0 };
    r.v++; if (giusta) r.ok++; r.u = giusta ? 1 : 0;
    P[id] = r; scrivi(KP, P);
  };

  SPC.statMateria = function (concorsoId, materiaId) {
    var lista = SPC.domandePer(concorsoId, materiaId), s = { totale: lista.length, viste: 0, giuste: 0, errori: 0 };
    lista.forEach(function (d) {
      var r = P[d.id]; if (!r) return;
      s.viste++; if (r.u) s.giuste++; else s.errori++;
    });
    return s;
  };

  SPC.erroriDi = function (concorsoId) {
    var out = [];
    SPC.materieDi(concorsoId).forEach(function (m) {
      SPC.domandePer(concorsoId, m).forEach(function (d) { if (P[d.id] && !P[d.id].u) out.push(d); });
    });
    return out;
  };

  SPC.storico = function (concorsoId) { return (leggi(KS, {})[concorsoId] || []); };
  function salvaStorico(concorsoId, voce) {
    var s = leggi(KS, {}); s[concorsoId] = [voce].concat(s[concorsoId] || []).slice(0, 20); scrivi(KS, s);
  }

  SPC.azzera = function () { P = {}; scrivi(KP, P); scrivi(KS, {}); };

  /* ---------- Segnalazioni di errori ---------- */
  var KR = 'spc-segnalate-v1', SEG = leggi(KR, {});
  SPC.segnalata = function (id) { return !!SEG[id]; };
  SPC.segnaSegnalata = function (id) { SEG[id] = Date.now(); scrivi(KR, SEG); };

  // testo della segnalazione; la risposta giusta si include solo se la domanda non è in una simulazione in corso
  SPC.testoSegnalazione = function (d, motivo, nota, conRisposta) {
    var righe = [
      'Codice domanda: ' + d.id,
      'Motivo: ' + (motivo || 'non indicato'),
      'Nota: ' + (nota && nota.trim() ? nota.trim() : '—'),
      '',
      'Domanda: ' + (d.brano ? '[brano ' + d.brano + '] ' + SPC.parti(d).domanda : d.testo),
      'Opzioni: ' + d.opzioni.join(' | ')
    ];
    if (conRisposta) righe.push('Risposta indicata come giusta: ' + d.opzioni[d.esatta]);
    righe.push('', 'Spacca il Concorso ' + SPC.CONFIG.versioneApp + ' · dati v' + ((DB.catalogo && DB.catalogo.versioneDati) || 1));
    return righe.join('\n');
  };

  /* ---------- Sessioni di quiz ---------- */

  function voce(d) {
    var ordine = d.opzioni.map(function (_, i) { return i; });
    if (!d.ordineFisso) mescola(ordine);
    return { d: d, ordine: ordine, scelta: null };   // scelta = indice ORIGINALE dell'opzione
  }

  /* ---------- Brani (dal motore 4) ----------
     Le domande con lo stesso campo «brano» (es. un testo con 5 spazi da completare) restano insieme:
     nella simulazione e nell'allenamento si prende il brano intero, con le domande nell'ordine dei dati.
     Il testo del brano è dentro il campo «testo» di ogni domanda (brano + riga vuota + domanda),
     così anche le app con il motore 3 le mostrano bene. */
  function gruppi(lista) {
    var perB = {}, out = [];
    lista.forEach(function (d) {
      if (!d.brano) { out.push([d]); return; }
      if (!perB[d.brano]) { perB[d.brano] = []; out.push(perB[d.brano]); }
      perB[d.brano].push(d);
    });
    return out;
  }
  function appiattisci(gs) { return [].concat.apply([], gs); }
  SPC.haBrani = function (concorsoId, materiaId) {
    return SPC.domandePer(concorsoId, materiaId).some(function (d) { return !!d.brano; });
  };
  // parti del testo di una domanda con brano: { brano, domanda }
  SPC.parti = function (d) {
    var p = String(d.testo).split('\n\n');
    return { brano: p.length > 1 ? p.slice(0, -1).join('\n\n') : '', domanda: p[p.length - 1] };
  };

  // opzioni: { concorso, modo: 'simulazione' | 'materia' | 'errori', materia, n }
  SPC.creaSessione = function (o) {
    var c = DB.concorsi[o.concorso], lista = [], mancanti = 0;
    function peso(d) { var r = P[d.id]; return !r ? 0 : (r.u ? 2 : 1); }
    function pesoG(g) { return Math.min.apply(null, g.map(peso)); }
    if (o.modo === 'simulazione') {
      c.prova.composizione.forEach(function (p) {
        var gs = mescola(gruppi(SPC.domandePer(c.id, p.materia))), presi = [], n = 0;
        // gruppi interi finché arrivo al numero di domande della prova
        for (var i = 0; i < gs.length && n < p.n; i++) {
          if (n + gs[i].length > p.n && gs[i].length > 1) continue;
          presi.push(gs[i]); n += gs[i].length;
        }
        if (n < p.n) mancanti += p.n - n;
        lista = lista.concat(appiattisci(presi));
      });
    } else if (o.modo === 'materia') {
      var gs = mescola(gruppi(SPC.domandePer(c.id, o.materia)));
      // prima le mai viste, poi le sbagliate, poi le altre (per i brani conta la domanda più indietro)
      gs.sort(function (a, b) { return pesoG(a) - pesoG(b); });
      var conBrani = gs.some(function (g) { return g.length > 1; }), max = o.n || (conBrani ? 10 : 20), presi = [], n = 0;
      for (var i = 0; i < gs.length && n < max; i++) { presi.push(gs[i]); n += gs[i].length; }
      lista = appiattisci(presi);
    } else if (o.modo === 'errori') {
      // gli errori dello stesso brano restano vicini e in ordine
      lista = appiattisci(mescola(gruppi(SPC.erroriDi(c.id)))).slice(0, o.n || 30);
    }
    var simul = o.modo === 'simulazione';
    return {
      concorso: c.id, modo: o.modo, materia: o.materia || null,
      voci: lista.map(voce), i: 0,
      mancanti: mancanti,
      secondi: simul && c.prova.minuti ? Math.round(c.prova.minuti * lista.length / c.prova.domande * 60) : 0,
      inCorso: true, inizio: Date.now()
    };
  };

  /* Punteggio di una materia (dal motore 5): prova.punteggioMaterie può dare a una materia regole sue,
     es. situazionali RIPAM { esatta: 0.75, neutra: 0.375, errata: 0, omessa: 0 }.
     «neutra» vale per le domande che hanno il campo neutra (indice della risposta neutra). */
  SPC.punteggioDi = function (c, materia) {
    var base = (c && c.prova && c.prova.punteggio) || { esatta: 1, errata: 0, omessa: 0 },
        pm = c && c.prova && c.prova.punteggioMaterie && c.prova.punteggioMaterie[materia];
    if (!pm) return base;
    return { esatta: pm.esatta != null ? pm.esatta : base.esatta, errata: pm.errata != null ? pm.errata : base.errata,
             omessa: pm.omessa != null ? pm.omessa : base.omessa, neutra: pm.neutra };
  };
  SPC.eNeutra = function (d, scelta) { return scelta !== null && d.neutra != null && scelta === d.neutra; };

  SPC.chiudiSessione = function (s) {
    var c = DB.concorsi[s.concorso];
    var r = { esatte: 0, errate: 0, neutre: 0, omesse: 0, punti: 0, max: 0, perMateria: {} };
    s.voci.forEach(function (v) {
      var m = r.perMateria[v.d.materia] || (r.perMateria[v.d.materia] = { n: 0, esatte: 0 });
      var pt = SPC.punteggioDi(c, v.d.materia);
      m.n++; r.max += pt.esatta;
      if (v.scelta === null) { r.omesse++; r.punti += pt.omessa; }
      else if (v.scelta === v.d.esatta) { r.esatte++; m.esatte++; r.punti += pt.esatta; }
      else if (pt.neutra != null && SPC.eNeutra(v.d, v.scelta)) { r.errate++; r.neutre++; r.punti += pt.neutra; }
      else { r.errate++; r.punti += pt.errata; }
      if (v.scelta !== null && s.modo === 'simulazione') SPC.registra(v.d.id, v.scelta === v.d.esatta);
    });
    r.punti = Math.round(r.punti * 100) / 100;
    r.max = Math.round(r.max * 100) / 100;
    s.inCorso = false; s.esito = r;
    if (s.modo === 'simulazione' && s.voci.length) {
      salvaStorico(s.concorso, { data: Date.now(), punti: r.punti, max: r.max, n: s.voci.length });
    }
    return r;
  };

  g.SPC = SPC;
})(window);
