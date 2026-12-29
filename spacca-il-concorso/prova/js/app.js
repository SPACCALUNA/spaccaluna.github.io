/* Spacca il Concorso — schermate dell'app.
   © 2026 SPACCALUNA Software. Tutti i diritti riservati.
   Le schermate si costruiscono da sole leggendo i dati: per aggiungere
   concorsi o domande non serve modificare questo file. */
(function () {
  'use strict';

  /* Android: se il sistema non comunica lo spazio dei tasti in basso (WebView vecchie),
     lascio comunque almeno 48px, così Avanti non finisce sotto i tasti del telefono */
  (function () {
    var C = window.Capacitor;
    if (!C || !(C.isNativePlatform && C.isNativePlatform()) || !C.getPlatform || C.getPlatform() !== 'android') return;
    document.documentElement.style.setProperty('--sicuro-basso',
      'max(48px, var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))');
  })();

  var $app = document.getElementById('app');
  var $modale = document.getElementById('modale');
  var $box = $modale.querySelector('.modale-box');
  var $toast = document.getElementById('toast');
  var DB = SPC.DB;
  var S = null;               // sessione di quiz in corso
  var timer = 0, ultimaRotta = '';
  var LETTERE = 'ABCDEFGH';

  /* ---------- utilità ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function grad(c) { var k = (c && c.colori) || ['#3a3470', '#1b1546']; return 'linear-gradient(145deg,' + k[0] + ',' + k[1] + ')'; }
  function temaCl(c) { return c && c.tema ? ' tema-' + String(c.tema).replace(/[^a-z]/g, '') : ''; }
  function mmss(s) { s = Math.max(0, s | 0); return (s / 60 | 0) + ':' + ('0' + s % 60).slice(-2); }
  function plur(n, uno, tanti) { return n + ' ' + (n === 1 ? uno : tanti); }
  var tt = 0;
  // «Lingua inglese» → «lingua inglese», ma «Diritto pubblico e PA» resta con PA maiuscolo
  function minuscolaIniziale(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  // «Oltre 1.700 domande…»: arrotonda per difetto alle centinaia, così la scritta è sempre vera
  function bannerBanca() {
    var n = SPC.totaleBanca();
    if (n < 100) return '';
    var giu = Math.floor(n / 100) * 100;
    return '<div class="banca"><b>📚 Oltre ' + String(giu).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' domande</b> con spiegazione per allenarti</div>';
  }
  function numIt(x) { return String(x).replace('.', ','); }
  var codaToast = [];
  function mostraToast(msg) {
    $toast.textContent = msg; $toast.classList.add('vedi');
    clearTimeout(tt); tt = setTimeout(function () {
      $toast.classList.remove('vedi');
      if (codaToast.length) setTimeout(function () { mostraToast(codaToast.shift()); }, 250);
    }, 2400);
  }
  function toast(msg) { codaToast = []; mostraToast(msg); }
  function toastInCoda(msg) { if ($toast.classList.contains('vedi')) codaToast.push(msg); else mostraToast(msg); }
  function migliaia(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ---------- modale (al posto degli alert del browser) ---------- */
  var azioniModale = {};
  function modale(html, azioni) { $box.innerHTML = html; azioniModale = azioni || {}; $modale.classList.remove('nascosto'); }
  function chiudiModale() { $modale.classList.add('nascosto'); azioniModale = {}; }
  $modale.addEventListener('click', function (e) {
    if (e.target === $modale) { chiudiModale(); return; }
    var b = e.target.closest('[data-m]'); if (!b) return;
    var f = azioniModale[b.getAttribute('data-m')];
    if (f) f(b); else chiudiModale();
  });
  function conferma(titolo, testo, si, noTesto, fatto) {
    modale('<h3>' + esc(titolo) + '</h3><p>' + esc(testo) + '</p>' +
      '<button class="btn oro" data-m="si">' + esc(si) + '</button>' +
      '<button class="btn vetro" data-m="no">' + esc(noTesto) + '</button>',
      { si: function () { chiudiModale(); fatto(); } });
  }

  /* ---------- navigazione (funziona anche col tasto indietro di Android) ---------- */
  function vai(h) { if (location.hash === h) render(); else location.hash = h; }
  window.addEventListener('hashchange', function () {
    var h = location.hash || '#home';
    if (ultimaRotta === '#quiz' && h !== '#quiz' && h !== '#esito' && S && S.inCorso) {
      history.pushState(null, '', '#quiz');   // resto nel quiz e chiedo conferma
      chiediUscita(); return;
    }
    render();
  });

  function render() {
    chiudiModale();
    var h = location.hash || '#home', p = h.slice(1).split('/');
    ultimaRotta = h;
    if (p[0] !== 'quiz') fermaTimer();
    window.scrollTo(0, 0);
    if (p[0] === 'c' && DB.concorsi[p[1]] && DB.concorsi[p[1]].stato === 'attivo' && SPC.visibile(DB.concorsi[p[1]])) return paginaConcorso(DB.concorsi[p[1]]);
    if (p[0] === 'quiz' && S && S.inCorso) return paginaQuiz();
    if (p[0] === 'esito' && S && S.esito) return paginaEsito();
    if (p[0] === 'rivedi' && S && S.esito) return paginaRivedi();
    if (p[0] === 'privacy') return paginaPrivacy();
    if (p[0] === 'profilo') return paginaProfilo();
    if (p[0] === 'classifica') return paginaClassifica(p[1] || 'generale');
    if (p[0] === 'cat' && (DB.categorie[p[1]] || p[1] === 'altri')) return paginaCategoria(p[1]);
    if (h !== '#home' && h !== '') { location.replace('#home'); return; }
    if (datiInSospeso) applicaInSospeso();
    paginaHome();
  }

  /* ---------- HOME: categorie, ricerca e filtri ---------- */
  var KF = 'spc-filtri-v1', KU = 'spc-ultimo';
  var filtri = (function () { try { return JSON.parse(localStorage.getItem(KF)) || {}; } catch (e) { return {}; } })();
  var ricerca = '';
  function salvaFiltri() { try { localStorage.setItem(KF, JSON.stringify(filtri)); } catch (e) {} }
  function etichetta(lista, v) { for (var i = 0; i < lista.length; i++) if (lista[i][0] === v) return lista[i][1]; return ''; }
  function staScrivendo() { var a = document.activeElement; return !!(a && a.id === 'cerca'); }

  function tessera(id) {
    var c = DB.concorsi[id], att = c.stato === 'attivo', nasc = c.visibile === false, st = SPC.statoBando(c);
    var eti = nasc ? '👁 Nascosto' : !att ? 'In arrivo' : st ? { aperto: 'Aperto', atteso: 'Atteso', chiuso: 'Chiuso' }[st] || 'Disponibile' : 'Disponibile';
    var meta = [];
    if (c.titoloStudio) meta.push('🎓 ' + etichetta(SPC.TITOLI, c.titoloStudio));
    if (c.ambito === 'regionale' && c.regione) meta.push('📍 ' + c.regione);
    if (st === 'aperto' && c.scadenza) meta.push('⏳ entro il ' + new Date(c.scadenza + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }));
    return '<button class="tessera' + (att ? '' : ' bloccata') + (nasc ? ' in-anteprima' : '') + temaCl(c) + '" data-c="' + esc(id) + '" style="background:' + grad(c) + '">' +
      '<span class="eti' + (st === 'aperto' && att && !nasc ? ' eti-aperto' : '') + '"' + (st && att && !nasc ? ' title="' + esc(etichetta(SPC.STATI_BANDO, st)) + '"' : '') + '>' + esc(eti) + '</span>' +
      '<span class="sigla' + (String(c.sigla || '?').length < 2 ? ' corta' : '') + '">' + esc(c.sigla || '?') + '</span>' +
      '<span><div class="tit">' + esc(c.titolo) + '</div><div class="sot">' + esc(c.sottotitolo || '') + '</div>' +
      (meta.length ? '<div class="meta">' + esc(meta.join(' · ')) + '</div>' : '') + '</span></button>';
  }
  function griglia(ids) { return '<div class="griglia">' + ids.map(tessera).join('') + '</div>'; }

  function barraFiltri() {
    var t = '<div class="filtri">';
    t += '<button class="filtro' + (filtri.titolo ? ' on' : '') + '" data-filtro="titolo">🎓 ' + esc(filtri.titolo ? etichetta(SPC.TITOLI, filtri.titolo) : 'Titolo di studio') + ' ▾</button>';
    t += '<button class="filtro' + (filtri.bando ? ' on' : '') + '" data-filtro="bando">📅 ' + esc(filtri.bando ? etichetta(SPC.STATI_BANDO, filtri.bando) : 'Bando') + ' ▾</button>';
    t += '<button class="filtro' + (filtri.dove ? ' on' : '') + '" data-filtro="dove">📍 ' + esc(filtri.dove === 'nazionali' ? 'Nazionali' : filtri.dove || 'Dove') + ' ▾</button>';
    if (SPC.filtriAttivi(filtri)) t += '<button class="filtro azzera" data-azzera-filtri>✕ Azzera</button>';
    return t + '</div>';
  }

  function apriFiltro(tipo) {
    var cur = filtri[tipo] || '', h, ops;
    function op(v, testo) {
      return '<button class="opz-filtro' + (cur === v ? ' sel' : '') + '" data-m="scegli" data-v="' + esc(v) + '">' + esc(testo) + (cur === v ? '<span>✓</span>' : '') + '</button>';
    }
    if (tipo === 'titolo') {
      h = '<h3>Il tuo titolo di studio</h3><p>Vedi solo i concorsi a cui puoi partecipare con il titolo che hai.</p>';
      ops = op('', 'Tutti i concorsi') + SPC.TITOLI.map(function (x) { return op(x[0], x[1]); }).join('');
    } else if (tipo === 'bando') {
      h = '<h3>Stato del bando</h3><p><b>Aperto</b>: puoi fare domanda adesso. <b>Atteso</b>: il bando non è ancora uscito, è il momento giusto per prepararsi.</p>';
      ops = op('', 'Tutti') + SPC.STATI_BANDO.map(function (x) { return op(x[0], x[1]); }).join('');
    } else {
      h = '<h3>Dove</h3><p>Scegli la tua regione: vedrai i concorsi nazionali e quelli della tua regione.</p>';
      ops = op('', 'Tutta Italia') + op('nazionali', 'Solo concorsi nazionali') +
        '<div class="regioni">' + SPC.REGIONI.map(function (r) { return op(r, r); }).join('') + '</div>';
    }
    modale(h + '<div class="elenco-filtri">' + ops + '</div><button class="btn vetro" data-m="chiudi">Chiudi</button>', {
      scegli: function (b) {
        var v = b.getAttribute('data-v');
        if (v) filtri[tipo] = v; else delete filtri[tipo];
        salvaFiltri(); chiudiModale(); render();
      }
    });
  }

  // concorsi visibili di una categoria (con i filtri, se richiesto)
  function concorsiDi(catId, conFiltri) {
    return SPC.filtra(conFiltri ? filtri : null, '').filter(function (id) { return SPC.categoriaDi(DB.concorsi[id]) === catId; });
  }
  function categorieHome() {
    var ids = DB.ordineCategorie.slice();
    if (SPC.filtra(null, '').some(function (id) { return SPC.categoriaDi(DB.concorsi[id]) === 'altri'; })) ids.push('altri');
    return ids.filter(function (k) { return concorsiDi(k, false).length || (DB.categorie[k] && DB.categorie[k].inArrivo); });
  }
  function infoCategoria(k) {
    return DB.categorie[k] || { id: 'altri', nome: 'Altri concorsi', icona: '📋', tema: 'neutro', sottocategorie: [] };
  }

  function contenutoHome() {
    var t = '', cercando = SPC.normale(ricerca) !== '';
    if (!DB.ordineCategorie.length) return griglia(SPC.filtra(filtri, ricerca));   // dati senza categorie: elenco semplice
    if (cercando || SPC.filtriAttivi(filtri)) {
      var ris = SPC.filtra(filtri, ricerca);
      t += '<h4 class="sezione-tit">' + (ris.length ? plur(ris.length, 'concorso trovato', 'concorsi trovati') : 'Nessun concorso trovato') + '</h4>';
      if (ris.length) t += griglia(ris);
      else t += '<div class="vuoto"><div class="grande">🔎</div>Nessun concorso ' + (cercando ? 'per «' + esc(ricerca.trim()) + '»' : '') +
        (SPC.filtriAttivi(filtri) ? (cercando ? ' con' : 'con') + ' questi filtri' : '') + '.<br>Stiamo aggiungendo sempre nuovi concorsi.' +
        (SPC.filtriAttivi(filtri) ? '<button class="btn vetro" data-azzera-filtri>Azzera i filtri</button>' : '') + '</div>';
      return t;
    }
    var u = null; try { u = localStorage.getItem(KU); } catch (e) {}
    var cu = u && DB.concorsi[u];
    if (cu && cu.stato === 'attivo' && SPC.visibile(cu)) {
      t += '<button class="riprendi' + temaCl(cu) + '" data-c="' + esc(u) + '" style="background:' + grad(cu) + '">' +
        '<span class="sigla">' + esc(cu.sigla || '') + '</span><span class="info"><small>Riprendi da dove eri</small><b>' + esc(cu.titolo) + '</b>' +
        '<span>' + esc(cu.sottotitolo || '') + '</span></span><span class="freccia">›</span></button>';
    }
    t += '<h4 class="sezione-tit">Categorie</h4><div class="categorie">';
    categorieHome().forEach(function (kid) {
      var k = infoCategoria(kid), n = concorsiDi(kid, false).length;
      var sub = k.sottocategorie.filter(function (x) {
        return x.inArrivo || SPC.filtra(null, '').some(function (id) { var c = DB.concorsi[id]; return c.categoria === kid && c.sottocategoria === x.id; });
      }).map(function (x) { return x.nome; });
      t += '<button class="categoria' + temaCl(k) + (n ? '' : ' vuota') + '" data-cat="' + esc(kid) + '">' +
        '<span class="cat-ico">' + esc(k.icona || '📋') + '</span>' +
        '<span class="cat-info"><div class="cat-nome">' + esc(k.nome) + '</div>' +
        (sub.length ? '<div class="cat-sub">' + esc(sub.slice(0, 3).join(' · ') + (sub.length > 3 ? ' e altri' : '')) + '</div>' : '') + '</span>' +
        (n ? '<span class="cat-n"><b>' + n + '</b>' + (n === 1 ? 'concorso' : 'concorsi') + '</span>' : '<span class="eti-arrivo">In arrivo</span>') +
        '<span class="freccia">›</span></button>';
    });
    t += '</div>';
    return t;
  }
  function aggiornaRisultati() {
    var r = document.getElementById('risultati'); if (r) r.innerHTML = contenutoHome();
    var x = document.querySelector('.cerca .pulisci'); if (x) x.classList.toggle('nascosto', !ricerca);
  }

  function paginaHome() {
    var t = '';
    t += '<div class="marchio"><img class="icona-app" src="risorse/icona/favicon-192.png" alt=""><h1>Spacca il Concorso</h1><p>ALLENATI · SIMULA · SPACCA</p>' + bannerBanca() + '</div>';
    if (DB.errori.length) t += '<div class="avviso-dati">⚠️ Ci sono ' + plur(DB.errori.length, 'errore', 'errori') +
      ' nei file dei dati. Apri <b>Info</b> per vederli.</div>';
    var av = SPC.avviso();
    if (av) t += '<div class="avviso-online"><div class="testo">📣 ' + esc(av.testo) +
      (av.link ? ' <a href="' + esc(av.link) + '" target="_blank" rel="noopener">' + esc(av.linkTesto || 'Apri il link') + '</a>' : '') +
      (av.concorso && DB.concorsi[av.concorso] ? '<button class="avviso-vai" data-c="' + esc(av.concorso) + '">Allenati ora ›</button>' : '') +
      '</div><button class="chiudi" data-chiudi-avviso="' + esc(av.id) + '" aria-label="Chiudi avviso">✕</button></div>';
    t += profiloMini() + classificaMini();
    t += '<div class="cerca"><span class="lente">🔍</span><input id="cerca" type="search" enterkeyhint="search" autocomplete="off" ' +
      'placeholder="Cerca: finanza, carabinieri, ministero…" value="' + esc(ricerca) + '">' +
      '<button class="pulisci' + (ricerca ? '' : ' nascosto') + '" data-pulisci aria-label="Cancella ricerca">✕</button></div>';
    t += barraFiltri();
    t += '<div id="risultati">' + contenutoHome() + '</div>';
    setTimeout(aggiornaPosizioneHome, 0);
    t += '<div class="pie"><button class="link" data-fonti>Da dove vengono le domande?</button><br><button class="link" data-info>Info e note legali</button> · <button class="link" data-privacy>Privacy</button>' +
      '<div class="brandRow"><span class="moon">🌙</span><span class="nameTxt">Spaccaluna Software</span></div>' +
      '<div style="margin-top:6px">© 2026 SPACCALUNA Software · Spacca il Concorso</div></div>';
    $app.innerHTML = t;
  }

  /* ---------- CATEGORIA: sottocategorie con i loro concorsi ---------- */
  function paginaCategoria(kid) {
    var k = infoCategoria(kid), tutti = concorsiDi(kid, false), vis = concorsiDi(kid, true), messi = {};
    var t = '<div class="testata"><button class="indietro" data-back>‹</button><h2>' + esc((k.icona ? k.icona + ' ' : '') + k.nome) + '</h2></div>';
    if (!tutti.length) {
      t += '<div class="blocco vuoto"><div class="grande">' + esc(k.icona || '📋') + '</div><b style="color:var(--testo)">In arrivo</b><br>' +
        esc(k.messaggio || 'Stiamo preparando i concorsi di questa categoria.') + '</div>';
      var prev = k.sottocategorie.map(function (x) { return x.nome; });
      if (prev.length) t += '<div class="in-arrivo"><b>Ci saranno:</b> ' + prev.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
      $app.innerHTML = t; return;
    }
    t += barraFiltri();
    k.sottocategorie.forEach(function (x) {
      var ids = vis.filter(function (id) { return DB.concorsi[id].sottocategoria === x.id; });
      ids.forEach(function (id) { messi[id] = 1; });
      if (ids.length) t += '<h4 class="sezione-tit">' + esc(x.nome) + '</h4>' + griglia(ids);
    });
    var resto = vis.filter(function (id) { return !messi[id]; });
    if (resto.length) t += '<h4 class="sezione-tit">' + (kid === 'altri' ? 'Concorsi' : 'Altri concorsi') + '</h4>' + griglia(resto);
    if (!vis.length) t += '<div class="vuoto"><div class="grande">🔎</div>Nessun concorso di questa categoria con i filtri scelti.' +
      '<button class="btn vetro" data-azzera-filtri>Azzera i filtri</button></div>';
    var arrivo = k.sottocategorie.filter(function (x) {
      return x.inArrivo && !tutti.some(function (id) { return DB.concorsi[id].sottocategoria === x.id; });
    });
    if (arrivo.length) t += '<div class="in-arrivo"><b>In arrivo:</b> ' + arrivo.map(function (x) { return '<span>' + esc(x.nome) + '</span>'; }).join('') + '</div>';
    $app.innerHTML = t;
  }

  /* ---------- CONCORSO ---------- */
  function paginaConcorso(c) {
    var tot = SPC.totaleDomande(c.id), pr = c.prova, err = SPC.erroriDi(c.id).length, st = SPC.storico(c.id);
    var nSim = pr.composizione.reduce(function (n, p) { return n + Math.min(p.n, SPC.domandePer(c.id, p.materia).length); }, 0);
    var t = '<div class="testata"><button class="indietro" data-back>‹</button><h2>' + esc(c.titolo) + '</h2></div>';

    t += '<div class="banner' + temaCl(c) + '" style="background:' + grad(c) + '"><div class="sigla">' + esc(c.sigla || '') + '</div>' +
      '<h3>' + esc(c.titolo) + '</h3><div class="sot">' + esc(c.sottotitolo || '') + '</div><div class="scheda">';
    (c.scheda || []).forEach(function (r) { t += '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; });
    t += '</div></div>';

    // simulazione
    t += '<div class="blocco"><h4>' + esc(pr.titolo || 'Prova d\'esame') + '</h4>';
    t += '<button class="btn oro" data-sim' + (tot ? '' : ' disabled') + '>🎯 Simulazione d\'esame</button>';
    t += '<div class="nota">' + pr.domande + ' domande' + (pr.minuti ? ' · ' + pr.minuti + ' minuti' : '') + ' · ' +
      pr.composizione.map(function (p) { return p.n + ' ' + esc(DB.materie[p.materia] ? (DB.materie[p.materia].nomeInFrase || minuscolaIniziale(DB.materie[p.materia].nome)) : p.materia); }).join(', ') + '.</div>';
    if (!tot) t += '<div class="nota">La banca dati è in preparazione: le domande arriveranno presto.</div>';
    else if (nSim < pr.domande) t += '<div class="nota">Per ora la simulazione userà ' + nSim + ' domande su ' + pr.domande + ' (la banca dati sta crescendo).</div>';
    if (st.length) {
      var rec = SPC.gioco.migliore(c.id);
      t += '<div class="nota">Ultima simulazione: <b>' + numIt(st[0].punti) + ' / ' + numIt(st[0].max) + '</b> · ' +
        new Date(st[0].data).toLocaleDateString('it-IT') + (rec ? ' · 🏆 record <b>' + numIt(rec.punti) + '</b>' : '') + '</div>';
    }
    t += '<button class="btn vetro" data-errori' + (err ? '' : ' disabled') + '>🔁 Ripassa i tuoi errori' + (err ? ' (' + err + ')' : '') + '</button>';
    t += '</div>';

    if (SPC.online.attivo()) {
      var pc = SPC.online.soprannome() && SPC.online.posizioneSalvata(SPC.online.tabConcorso(c.id));
      t += '<button class="cl-mini" data-classifica="' + esc(c.id) + '"><span class="cl-ico">🏆</span><span class="cl-info"><b>Classifica della settimana</b>' +
        '<span>' + (pc && pc.pos ? 'Sei ' + pc.pos + 'º su ' + pc.tot + ' in questo concorso' : 'Chi ha fatto più punti in questo concorso?') + '</span></span><span class="freccia">›</span></button>';
    }

    // materie
    t += '<div class="blocco"><h4>Allenati per materia</h4>';
    pr.composizione.forEach(function (p) {
      var m = DB.materie[p.materia]; if (!m) return;
      var s = SPC.statMateria(c.id, m.id), perc = s.totale ? Math.round(s.giuste / s.totale * 100) : 0;
      t += '<button class="materia" data-mat="' + esc(m.id) + '"' + (s.totale ? '' : ' disabled') + '>' +
        '<span class="ico">' + esc(m.icona || '📘') + '</span><span class="info"><div class="nome">' + esc(m.nome) + '</div>' +
        '<div class="det">' + (s.totale ? plur(s.totale, 'domanda', 'domande') + ' · ' + perc + '% padroneggiate' : 'domande in arrivo') + '</div>' +
        '<div class="barra"><i style="width:' + perc + '%;background:' + esc(m.colore || '#8fd6ff') + '"></i></div></span>' +
        '<span class="freccia">›</span></button>';
    });
    t += '</div>';

    // programma
    if (c.programma) {
      t += '<div class="blocco"><h4>Programma d\'esame</h4>';
      Object.keys(c.programma).forEach(function (k) {
        t += '<div class="nota" style="margin:0 0 8px"><b style="color:var(--testo)">' + esc(DB.materie[k] ? DB.materie[k].nome : k) + ':</b> ' + esc(c.programma[k]) + '</div>';
      });
      t += '</div>';
    }

    t += '<div class="nota" style="text-align:center">App non ufficiale, non affiliata all\'ente del concorso' + (c.sottotitolo ? ' (' + esc(c.sottotitolo.split('·')[0].trim()) + ')' : '') +
      '. Per bando, date e requisiti fa fede solo il sito ufficiale' +
      (c.linkUfficiale ? ': <a style="color:var(--azzurro)" href="' + esc(c.linkUfficiale) + '" target="_blank" rel="noopener">' + esc(c.linkUfficiale.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a>' : '') + '.</div>';
    t += '<div style="text-align:center;margin-top:4px"><button class="link" style="color:var(--azzurro);text-decoration:underline;background:none;border:0;font-size:12px;padding:6px" data-fonti>Da dove vengono le domande?</button></div>';

    $app.innerHTML = t;
    $app.dataset.concorso = c.id;
    try { localStorage.setItem(KU, c.id); } catch (e) {}
  }

  function avviaQuiz(opz) {
    var s = SPC.creaSessione(opz);
    if (!s.voci.length) { toast('Non ci sono ancora domande qui.'); return; }
    S = s; vai('#quiz');
  }

  /* ---------- QUIZ ---------- */
  function paginaQuiz() {
    var v = S.voci[S.i], d = v.d, sim = S.modo === 'simulazione', m = DB.materie[d.materia] || {};
    var rivelata = !sim && v.scelta !== null, ultimo = S.i === S.voci.length - 1;
    var t = '<div class="quiz-top"><button class="chiudi" data-esci>✕</button>' +
      '<div class="cont">' + (S.i + 1) + ' / ' + S.voci.length + '</div>' +
      (!sim ? '<div class="xp-sessione">⭐ ' + (S.xp || 0) + ' XP</div>' : '') +
      (sim && S.secondi ? '<div class="tempo" id="tempo">' + mmss(S.secondi) + '</div>' : '') +
      (sim ? '<button class="azione" style="color:var(--oro2);font-weight:800;padding:8px" data-consegna>Consegna</button>' : '') + '</div>';
    t += '<div class="avanz"><i style="width:' + ((S.i + 1) / S.voci.length * 100) + '%"></i></div>';
    t += '<span class="chip">' + esc(m.icona || '') + ' ' + esc(m.nome || d.materia) + '</span>';
    // Se la domanda ha un brano (testo separato da una riga vuota), il brano va in un riquadro a parte
    var parti = SPC.parti(d);
    if (d.brano) {
      // brano lungo (prova di inglese): riquadro che scorre, con lo spazio della domanda evidenziato
      var pos = posNelBrano(S.i);
      t += '<div class="brano-info"><span>📄 Testo ' + pos.k + ' · domanda ' + pos.j + ' di ' + pos.n + '</span>' +
        '<button class="azione" data-espandi>' + (braniAperti ? 'Riduci ▴' : 'Ingrandisci ▾') + '</button></div>';
      var hb = evidenzia(esc(parti.brano), d.segna), a1 = hb.indexOf('\n');
      if (a1 > 0) hb = '<b class="tit-brano">' + hb.slice(0, a1) + '</b>' + hb.slice(a1);
      t += '<div class="brano lungo' + (braniAperti ? ' aperto' : '') + '" id="brano">' + hb + '</div>';
    } else if (parti.brano) t += '<div class="brano">' + esc(parti.brano) + '</div>';
    t += '<div class="domanda">' + esc(parti.domanda) + '</div>';
    v.ordine.forEach(function (orig, k) {
      var cl = 'opz';
      if (rivelata) { if (orig === d.esatta) cl += ' giusta'; else if (orig === v.scelta) cl += ' sbagliata'; }
      else if (v.scelta === orig) cl += ' scelta';
      t += '<button class="' + cl + '" data-opz="' + orig + '"' + (rivelata ? ' disabled style="opacity:1"' : '') + '>' +
        '<span class="let">' + LETTERE[k] + '</span><span>' + esc(d.opzioni[orig]) + '</span></button>';
    });
    if (rivelata && v.xp) t += '<div class="xp-piu">+' + v.xp + ' XP</div>';
    if (rivelata && SPC.eNeutra(d, v.scelta)) t += '<div class="nota" style="margin:8px 0">≈ Hai scelto la risposta «neutra»: non è la più efficace, ma nei concorsi RIPAM vale metà punteggio.</div>';
    if (rivelata && d.spiegazione) t += '<div class="spiega">💡 ' + esc(d.spiegazione) + '</div>';

    t += '<div class="nav">';
    if (sim) {
      t += '<button class="btn vetro piccolo" data-prec' + (S.i ? '' : ' disabled') + '>‹</button>';
      t += ultimo ? '<button class="btn oro" data-consegna>Consegna</button>'
                  : '<button class="btn oro" data-succ>' + (v.scelta === null ? 'Salta ›' : 'Avanti ›') + '</button>';
    } else if (rivelata) {
      t += ultimo ? '<button class="btn oro" data-fine>Vedi il risultato</button>' : '<button class="btn oro" data-succ>Avanti ›</button>';
    }
    t += '</div>';
    t += bottoneSegnala(d.id);
    $app.innerHTML = t;
    var bx = document.getElementById('brano'), mk = bx && bx.querySelector('mark');
    if (bx) {
      // tengo la posizione di lettura quando si resta sullo stesso brano, altrimenti vado allo spazio evidenziato
      var dove = mk ? mk.getBoundingClientRect().top - bx.getBoundingClientRect().top : 0;
      if (mk && !braniAperti) bx.scrollTop = dove > bx.clientHeight * 0.6 ? dove - 70 : 0;
      else if (ultimoBrano === d.brano) bx.scrollTop = scrollBrano;
      bx.addEventListener('scroll', function () { scrollBrano = bx.scrollTop; });
    }
    if (ultimoBrano !== d.brano) scrollBrano = 0;
    ultimoBrano = d.brano || null;
    if (sim && S.secondi && !timer) avviaTimer();
  }

  // brani della prova di inglese
  var braniAperti = false, ultimoBrano = null, scrollBrano = 0;
  function evidenzia(html, segna) {
    if (!segna) return html;
    var e = esc(segna), i = html.indexOf(e);
    return i < 0 ? html : html.slice(0, i) + '<mark>' + e + '</mark>' + html.slice(i + e.length);
  }
  // quale testo è (k), quale domanda del testo (j) e quante domande ha (n)
  function posNelBrano(i) {
    var b = S.voci[i].d.brano, k = 0, prima = null, j = 0, n = 0;
    for (var x = 0; x < S.voci.length; x++) {
      var bx = S.voci[x].d.brano;
      if (bx && bx !== prima) { if (x <= i) k++; }
      prima = bx;
      if (bx === b) { n++; if (x <= i) j++; }
    }
    return { k: k, j: j, n: n };
  }

  function avviaTimer() {
    timer = setInterval(function () {
      if (!S || !S.inCorso) { fermaTimer(); return; }
      S.secondi--;
      var e = document.getElementById('tempo');
      if (e) { e.textContent = mmss(S.secondi); e.classList.toggle('poco', S.secondi <= 60); }
      if (S.secondi <= 0) { fermaTimer(); toast('Tempo scaduto!'); consegna(); }
    }, 1000);
  }
  function fermaTimer() { clearInterval(timer); timer = 0; }

  function scegli(orig) {
    var v = S.voci[S.i];
    if (S.modo === 'simulazione') { v.scelta = v.scelta === orig ? null : orig; paginaQuiz(); return; }
    if (v.scelta !== null) return;
    v.scelta = orig;
    SPC.registra(v.d.id, orig === v.d.esatta);
    var pr = SPC.gioco.risposta({ giusta: orig === v.d.esatta, modo: S.modo, materia: v.d.materia, concorso: S.concorso });
    v.xp = pr.xp; S.xp = (S.xp || 0) + pr.xp;
    paginaQuiz();
    festeggia(pr.eventi);
  }

  function consegna() {
    fermaTimer();
    SPC.chiudiSessione(S);
    if (S.modo === 'simulazione') S.premio = SPC.gioco.simulazione(S);
    else { S.premio = SPC.gioco.fineAllenamento(S); S.premio.xp = S.xp || 0; }
    S.premioDaFesteggiare = true;
    location.replace('#esito');
  }
  function chiediConsegna() {
    var om = S.voci.filter(function (v) { return v.scelta === null; }).length;
    if (!om) { consegna(); return; }
    conferma('Consegnare la prova?', 'Hai ancora ' + plur(om, 'domanda', 'domande') + ' senza risposta.', 'Consegna', 'Continua la prova', consegna);
  }
  function chiediUscita() {
    var sim = S.modo === 'simulazione';
    conferma(sim ? 'Interrompere la simulazione?' : 'Uscire dall\'allenamento?',
      sim ? 'La prova non verrà salvata.' : 'Le risposte date finora restano salvate nei tuoi progressi.',
      'Esci', 'Resta', function () { S.inCorso = false; fermaTimer(); history.back(); });
  }

  /* ---------- ESITO ---------- */
  function paginaEsito() {
    var r = S.esito, sim = S.modo === 'simulazione', c = DB.concorsi[S.concorso];
    var t = '<div class="testata"><button class="indietro" data-back>‹</button><h2>' + (sim ? 'Esito simulazione' : 'Fine allenamento') + '</h2></div>';
    t += '<div class="esito-tondo"><div><b>' + (sim ? numIt(r.punti) : r.esatte) + '</b><span>su ' + (sim ? numIt(r.max) : S.voci.length) + '</span></div></div>';
    if (S.mancanti) t += '<div class="nota" style="text-align:center;margin-bottom:12px">Simulazione ridotta: mancavano ' + S.mancanti + ' domande nella banca dati.</div>';
    t += '<div class="tre"><div><b style="color:var(--ok)">' + r.esatte + '</b>esatte</div><div><b style="color:var(--ko)">' + r.errate +
      '</b>errate</div><div><b style="color:var(--tenue)">' + r.omesse + '</b>omesse</div></div>';
    t += '<div class="blocco"><h4>Per materia</h4>';
    Object.keys(r.perMateria).forEach(function (k) {
      var x = r.perMateria[k], m = DB.materie[k] || {}, p = Math.round(x.esatte / x.n * 100);
      t += '<div class="materia" style="cursor:default"><span class="ico">' + esc(m.icona || '') + '</span><span class="info"><div class="nome">' + esc(m.nome || k) +
        '</div><div class="det">' + x.esatte + ' / ' + x.n + ' esatte</div><div class="barra"><i style="width:' + p + '%;background:' + esc(m.colore || '#8fd6ff') + '"></i></div></span></div>';
    });
    t += '</div>';
    if (sim && c.prova && c.prova.punteggio) {
      var pmat = c.prova.punteggioMaterie || {}, extra = '';
      Object.keys(pmat).forEach(function (k) {
        var q = SPC.punteggioDi(c, k), mm = DB.materie[k] || {};
        extra += '<br>' + esc(mm.nome || k) + ': +' + numIt(q.esatta) + ' più efficace' + (q.neutra != null ? ', +' + numIt(q.neutra) + ' neutra' : '') + ', ' + numIt(q.errata) + ' meno efficace.';
      });
      t += '<div class="nota" style="margin-bottom:12px">Punteggio: +' + numIt(c.prova.punteggio.esatta) + ' esatta, ' +
        numIt(c.prova.punteggio.errata) + ' errata, ' + numIt(c.prova.punteggio.omessa) + ' omessa (come da bando).' + extra +
        (r.neutre ? '<br>Risposte neutre: ' + r.neutre + ' (contate tra le errate, ma con mezzo punto).' : '') + '</div>';
    }
    t += bloccoPremio(S.premio);
    t += '<button class="btn oro" data-sfida="esito">📣 Sfida un amico</button>';
    t += '<button class="btn vetro" data-rivedi>Rivedi le risposte</button>';
    t += '<button class="btn vetro" data-back>Torna al concorso</button>';
    $app.innerHTML = t;
    if (S.premioDaFesteggiare) {
      S.premioDaFesteggiare = false;
      // in allenamento medaglie e gradi sono già stati festeggiati risposta per risposta
      festeggia((S.premio && S.premio.eventi) || [], true);
    }
  }

  function paginaRivedi() {
    var t = '<div class="testata"><button class="indietro" data-back>‹</button><h2>Rivedi le risposte</h2></div><div class="blocco">';
    var braPrec = null;
    S.voci.forEach(function (v, i) {
      var d = v.d, ok = v.scelta === d.esatta, pz = SPC.parti(d);
      if (d.brano && d.brano !== braPrec) {
        var tit = pz.brano.split('\n')[0];
        t += '<details class="rev-brano"><summary>📄 ' + esc(tit.length > 70 ? tit.slice(0, 70) + '…' : tit) + '</summary><div class="brano lungo aperto">' + esc(pz.brano) + '</div></details>';
      }
      braPrec = d.brano || null;
      t += '<div class="rev"><div class="q">' + (i + 1) + '. ' + esc(d.brano ? pz.domanda : d.testo) + '</div>';
      if (v.scelta === null) t += '<div class="om">— Nessuna risposta</div>';
      else if (!ok && SPC.eNeutra(d, v.scelta)) t += '<div class="om">≈ ' + esc(d.opzioni[v.scelta]) + ' (risposta neutra)</div>';
      else if (!ok) t += '<div class="ko">✗ ' + esc(d.opzioni[v.scelta]) + '</div>';
      t += '<div class="ok">✓ ' + esc(d.opzioni[d.esatta]) + '</div>';
      if (d.spiegazione) t += '<div class="nota">💡 ' + esc(d.spiegazione) + '</div>';
      t += bottoneSegnala(d.id, true);
      t += '</div>';
    });
    t += '</div>';
    $app.innerHTML = t;
  }

  /* ---------- PUNTI, GRADI, MEDAGLIE ---------- */
  function barraGrado(gr, xp) {
    return '<div class="grado-barra"><i style="width:' + gr.perc + '%"></i></div>' +
      '<div class="grado-prossimo">' + (gr.a ? migliaia(xp) + ' / ' + migliaia(gr.a) + ' XP · prossimo grado: <b>' + esc(gr.prossimo) + '</b>' : migliaia(xp) + ' XP · grado massimo raggiunto!') + '</div>';
  }
  function profiloMini() {
    var st = SPC.gioco.stato(), gr = st.grado, ob = Math.min(st.oggi, st.obiettivo);
    return '<button class="profilo-mini" data-profilo>' +
      '<span class="grado-ico">' + gr.icona + '</span>' +
      '<span class="pm-info"><span class="pm-riga"><b>' + esc(gr.nome) + '</b><span class="pm-xp">' + migliaia(st.xp) + ' XP</span></span>' +
      '<span class="grado-barra"><i style="width:' + gr.perc + '%"></i></span>' +
      '<span class="pm-oggi">' + (st.oggi >= st.obiettivo ? '✅ Obiettivo di oggi raggiunto' : '🎯 Oggi ' + ob + '/' + st.obiettivo + ' risposte') + '</span></span>' +
      '<span class="pm-serie' + (st.serieOggi ? ' accesa' : '') + '"><b>🔥 ' + st.serie + '</b>' + (st.serie === 1 ? 'giorno' : 'giorni') + '</span>' +
      '</button>';
  }
  function paginaProfilo() {
    var st = SPC.gioco.stato(), gr = st.grado, ob = Math.min(st.oggi, st.obiettivo);
    var t = '<div class="testata"><button class="indietro" data-back>‹</button><h2>Il mio profilo</h2></div>';
    t += '<div class="blocco profilo-testa"><div class="grado-grande">' + gr.icona + '</div><div class="grado-nome">' + esc(gr.nome) + '</div>' +
      '<div class="nota" style="margin:2px 0 10px">Grado ' + gr.livello + ' di ' + SPC.gioco.GRADI.length + '</div>' + barraGrado(gr, st.xp) + '</div>';
    t += '<div class="blocco"><h4>Obiettivo di oggi</h4>' +
      '<div class="grado-barra verde"><i style="width:' + Math.round(ob / st.obiettivo * 100) + '%"></i></div>' +
      '<div class="grado-prossimo">' + (st.oggi >= st.obiettivo ? '✅ Fatto! ' + st.oggi + ' risposte oggi' : ob + ' / ' + st.obiettivo + ' risposte · al traguardo +' + SPC.gioco.XP.obiettivo + ' XP') + '</div>' +
      '<div class="nota" style="margin-top:8px">🔥 Serie: <b>' + plur(st.serie, 'giorno', 'giorni') + '</b> di fila' + (st.serieMax > st.serie ? ' · record ' + st.serieMax : '') +
      (st.serie && !st.serieOggi ? '. Raggiungi l\'obiettivo anche oggi per non perderla!' : '.') + '</div></div>';
    t += '<div class="tre"><div><b style="color:var(--ok)">' + migliaia(st.st.giuste) + '</b>risposte giuste</div><div><b style="color:var(--oro2)">' + st.st.sim +
      '</b>simulazioni</div><div><b style="color:var(--azzurro)">' + st.nMedaglie + '/' + st.totMedaglie + '</b>medaglie</div></div>';
    t += '<div class="blocco"><h4>Medaglie</h4><div class="medaglie">';
    st.medaglie.forEach(function (m) {
      t += '<div class="medaglia' + (m.presa ? '' : ' chiusa') + '"><span class="m-ico">' + (m.presa ? m.icona : '🔒') + '</span><b>' + esc(m.nome) + '</b><small>' + esc(m.desc) + '</small></div>';
    });
    t += '</div></div>';
    t += '<div class="blocco"><h4>Come guadagni punti</h4><div class="nota" style="margin:0;line-height:1.6">' +
      '✅ Risposta giusta: +' + SPC.gioco.XP.giusta + ' XP<br>🔁 Errore corretto nel ripasso: +' + SPC.gioco.XP.ripasso + ' XP<br>' +
      '🎯 Obiettivo del giorno (' + st.obiettivo + ' risposte): +' + SPC.gioco.XP.obiettivo + ' XP<br>' +
      '📝 Simulazione completata: +' + SPC.gioco.XP.simulazione + ' XP · con almeno l\'80%: altri +' + SPC.gioco.XP.simOttima + ' XP</div></div>';
    t += '<button class="btn oro" data-sfida="profilo">📣 Sfida un amico</button>';
    if (SPC.online.attivo()) {
      var sn = SPC.online.soprannome();
      t += '<div class="blocco" style="margin-top:14px"><h4>Classifiche online</h4>' + (sn
        ? '<p class="nota" style="margin:0 0 8px">Il tuo soprannome: <b style="color:var(--oro1)">' + esc(sn) + '</b></p>' +
          '<button class="btn vetro" data-classifica="generale">🏆 Vedi le classifiche</button>' +
          '<button class="btn vetro" data-soprannome>✏️ Cambia soprannome</button>' +
          '<button class="btn vetro" style="color:var(--ko)" data-esci-classifiche>Esci dalle classifiche</button>'
        : '<p class="nota" style="margin:0 0 8px">Scegli un soprannome per comparire nelle classifiche settimanali e sfidare tutti gli altri.</p>' +
          '<button class="btn vetro" data-soprannome>🏆 Entra in classifica</button>') + '</div>';
    }
    t += '<div class="nota" style="text-align:center;margin-top:10px">' + (SPC.online.soprannome()
      ? 'Online vanno solo soprannome, grado e punti della settimana; il resto resta su questo telefono.'
      : 'Punti e medaglie restano solo su questo telefono.') + '</div>';
    $app.innerHTML = t;
  }
  function bloccoPremio(pr) {
    if (!pr) return '';
    var st = SPC.gioco.stato(), gr = st.grado, t = '<div class="blocco premio"><div class="premio-xp">+' + migliaia(pr.xp || 0) + ' XP</div>';
    if (pr.record) t += '<div class="premio-riga">🏆 Nuovo record personale in questo concorso!</div>';
    if (pr.ottima) t += '<div class="premio-riga">⭐ Ottimo risultato: almeno l\'80%!</div>';
    t += '<div class="premio-grado"><span>' + gr.icona + '</span><b>' + esc(gr.nome) + '</b></div>' + barraGrado(gr, st.xp);
    var med = (pr.eventi || []).filter(function (e) { return e.tipo === 'medaglia'; });
    if (med.length) t += '<div class="premio-med">' + med.map(function (e) { return '<span>' + e.m.icona + ' ' + esc(e.m.nome) + '</span>'; }).join('') + '</div>';
    t += '<button class="link" data-profilo>Vedi il tuo profilo ›</button></div>';
    return t;
  }
  // gradi nuovi in una finestra, medaglie e obiettivo in brevi messaggi in fila
  function festeggia(eventi, soloGrado) {
    eventi.forEach(function (e) {
      if (e.tipo === 'grado') {
        modale('<div class="festa"><div class="festa-ico">' + e.grado.icona + '</div><h3>Nuovo grado!</h3><p>Ora sei <b style="color:var(--oro1)">' + esc(e.grado.nome) + '</b>.' +
          (e.grado.prossimo ? '<br>Prossimo traguardo: ' + esc(e.grado.prossimo) + '.' : '<br>Hai raggiunto il grado più alto!') + '</p>' +
          '<button class="btn oro" data-m="ok">Continua</button></div>');
      } else if (!soloGrado && e.tipo === 'medaglia') toastInCoda('🏅 Nuova medaglia: ' + e.m.nome);
      else if (!soloGrado && e.tipo === 'obiettivo') toastInCoda('🔥 Obiettivo di oggi raggiunto! +' + e.xp + ' XP' + (e.serie > 1 ? ' · ' + e.serie + ' giorni di fila' : ''));
    });
  }
  var sfidaInCorso = false;
  function sfida(tipo, bottone) {
    if (sfidaInCorso) return;
    var info = { tipo: tipo };
    if (tipo === 'esito' && S && S.esito) {
      var r = S.esito, sim = S.modo === 'simulazione', c = DB.concorsi[S.concorso], m = S.materia && DB.materie[S.materia];
      info.titolo = c ? c.titolo : 'Spacca il Concorso'; info.sim = sim;
      info.sottotitolo = sim ? 'Simulazione d\'esame' : (S.modo === 'errori' ? 'Ripasso degli errori' : 'Allenamento' + (m ? ' · ' + m.nome : ''));
      info.punti = sim ? r.punti : r.esatte; info.max = sim ? r.max : S.voci.length;
      info.esatte = r.esatte; info.errate = r.errate; info.omesse = r.omesse;
    } else {
      var gr = SPC.gioco.grado();
      info.tipo = 'profilo'; info.titolo = 'Il mio grado'; info.sottotitolo = 'Grado ' + gr.livello + ' di ' + SPC.gioco.GRADI.length;
    }
    sfidaInCorso = true;
    var testoB = bottone.textContent; bottone.textContent = 'Preparo l\'immagine…';
    SPC.gioco.condividi(info).then(function (esito) {
      sfidaInCorso = false; bottone.textContent = testoB;
      if (esito && esito.manuale) {
        modale('<h3>📣 Sfida un amico</h3><img class="sfida-img" src="' + esito.img + '" alt="Immagine della sfida">' +
          '<p>Tieni premuto sull\'immagine per salvarla, poi copia il messaggio e mandalo a chi vuoi.</p>' +
          '<div class="sfida-testo">' + esc(esito.testo) + '</div>' +
          '<button class="btn oro" data-m="copia">Copia il messaggio</button><button class="btn vetro" data-m="chiudi">Chiudi</button>',
          { copia: function () { copiaTesto(esito.testo, function () { chiudiModale(); toast('Messaggio copiato: incollalo dove vuoi!'); }); } });
      } else if (esito === 'ok') toast('Sfida lanciata! 💪');
    }, function () { sfidaInCorso = false; bottone.textContent = testoB; toast('Non sono riuscito a preparare la sfida. Riprova.'); });
  }
  function copiaTesto(testo, fatto) {
    function ripiego() {
      var ta = document.createElement('textarea'); ta.value = testo; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); fatto();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(testo).then(fatto, ripiego); else ripiego();
  }

  /* ---------- CLASSIFICHE ONLINE ---------- */
  function classificaMini() {
    if (!SPC.online.attivo()) return '';
    var sn = SPC.online.soprannome(), pc = sn && SPC.online.posizioneSalvata(SPC.online.tabGenerale());
    var sotto = !sn ? 'Scegli un soprannome e sfida tutti' : (pc && pc.pos ? 'Sei ' + pc.pos + 'º su ' + pc.tot + ' · ' + sn : sn + ' · guarda dove sei');
    return '<button class="cl-mini" data-classifica="generale"><span class="cl-ico">🏆</span><span class="cl-info"><b>Classifica della settimana</b>' +
      '<span id="cl-mini-sotto">' + esc(sotto) + '</span></span><span class="freccia">›</span></button>';
  }
  // in home aggiorno la posizione senza bloccare nulla
  function aggiornaPosizioneHome() {
    if (!SPC.online.attivo() || !SPC.online.soprannome()) return;
    var tab = SPC.online.tabGenerale(), pc = SPC.online.posizioneSalvata(tab);
    if (pc && Date.now() - pc.t < 5 * 60000) return;
    SPC.online.sincronizza().then(function () { return SPC.online.classifica(tab); }).then(function (r) {
      var e = document.getElementById('cl-mini-sotto');
      if (e && r.mia) e.textContent = 'Sei ' + r.mia.pos + 'º su ' + r.totale + ' · ' + SPC.online.soprannome();
    }, function () {});
  }
  function nomeTab(id) {
    if (id === 'generale') return 'Generale';
    var c = DB.concorsi[id]; return c ? (c.sigla ? c.sigla + ' · ' : '') + c.titolo : id;
  }
  function paginaClassifica(id) {
    if (id !== 'generale' && !(DB.concorsi[id] && DB.concorsi[id].stato === 'attivo')) id = 'generale';
    var t = '<div class="testata"><button class="indietro" data-back>‹</button><h2>🏆 Classifiche</h2></div>';
    var ids = ['generale'].concat(SPC.concorsiVisibili().filter(function (k) { var c = DB.concorsi[k]; return c.stato === 'attivo' && SPC.visibile(c); }));
    t += '<div class="cl-tabs">' + ids.map(function (k) {
      return '<button class="cl-tab' + (k === id ? ' sel' : '') + '" data-tab-cl="' + esc(k) + '">' + esc(k === 'generale' ? '🌍 Generale' : (DB.concorsi[k].sigla || '') + ' ' + DB.concorsi[k].titolo) + '</button>';
    }).join('') + '</div>';
    t += '<div class="cl-sett">Settimana ' + esc(SPC.online.etichettaSettimana()) + ' · si riparte da zero ogni lunedì</div>';
    if (!SPC.online.soprannome()) t += '<div class="blocco cl-invito"><b>Vuoi comparire in classifica?</b><p class="nota">Scegli un soprannome: i punti che fai da ora in poi entrano nella classifica della settimana.</p>' +
      '<button class="btn oro" data-soprannome>Scegli il soprannome</button></div>';
    t += '<div class="blocco"><h4>' + esc(nomeTab(id)) + '</h4><div id="cl-lista"><div class="nota">Carico la classifica…</div></div></div>';
    t += '<div class="nota" style="text-align:center">Contano i punti XP fatti questa settimana' + (id === 'generale' ? ' in tutti i concorsi' : ' in questo concorso') + '.</div>';
    $app.innerHTML = t;
    var sel = $app.querySelector('.cl-tab.sel'), barra = $app.querySelector('.cl-tabs');
    if (sel && barra) barra.scrollLeft = sel.offsetLeft - (barra.clientWidth - sel.offsetWidth) / 2;
    caricaClassifica(id);
  }
  var richiestaCl = 0;
  function caricaClassifica(id) {
    var tab = id === 'generale' ? SPC.online.tabGenerale() : SPC.online.tabConcorso(id), mia = ++richiestaCl;
    var box = document.getElementById('cl-lista'); if (!box) return;
    box.innerHTML = '<div class="nota">Carico la classifica…</div>';
    SPC.online.sincronizza().then(function () { return SPC.online.classifica(tab); }).then(function (r) {
      if (mia !== richiestaCl || !(box = document.getElementById('cl-lista'))) return;
      if (!r.righe.length) { box.innerHTML = '<div class="vuoto" style="padding:18px 0"><div class="grande">🏁</div>Nessuno in classifica per ora: fai qualche domanda e prendi il primo posto!</div>'; return; }
      var gr = SPC.gioco.GRADI, h = '<div class="cl-lista">';
      r.righe.forEach(function (x) {
        var ico = gr[Math.max(0, Math.min(gr.length - 1, (x.grado || 1) - 1))][2];
        h += '<div class="cl-riga' + (x.io ? ' io' : '') + '"><span class="cl-pos">' + (x.pos <= 3 ? ['🥇', '🥈', '🥉'][x.pos - 1] : x.pos + 'º') + '</span>' +
          '<span class="cl-nome">' + ico + ' ' + esc(x.nome) + (x.io ? ' <small>(tu)</small>' : '') + '</span><span class="cl-xp">' + migliaia(x.xp) + ' XP</span></div>';
      });
      h += '</div>';
      if (r.mia && !r.righe.some(function (x) { return x.io; })) h += '<div class="cl-riga io staccata"><span class="cl-pos">' + r.mia.pos + 'º</span><span class="cl-nome">' +
        esc(SPC.online.soprannome()) + ' <small>(tu)</small></span><span class="cl-xp">' + migliaia(r.mia.xp) + ' XP</span></div>';
      h += '<div class="cl-pie">' + plur(r.totale, 'partecipante', 'partecipanti') + ' questa settimana · <button class="link" data-aggiorna-cl="' + esc(id) + '">↻ Aggiorna</button></div>';
      box.innerHTML = h;
    }, function () {
      if (mia !== richiestaCl || !(box = document.getElementById('cl-lista'))) return;
      box.innerHTML = '<div class="vuoto" style="padding:18px 0"><div class="grande">📡</div>Per vedere la classifica serve internet.' +
        '<button class="btn vetro" data-aggiorna-cl="' + esc(id) + '">Riprova</button></div>';
    });
  }
  function apriSoprannome(primaVolta) {
    var attuale = SPC.online.soprannome();
    SPC.online.segnaChiesto();
    modale('<h3>' + (attuale ? '✏️ Cambia soprannome' : '🏆 Entra in classifica') + '</h3>' +
      (primaVolta ? '<p>Ogni settimana sfida chi si prepara come te: scegli il soprannome con cui comparirai nelle classifiche.</p>' : '') +
      '<input id="soprannome" class="campo" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(attuale || SPC.online.suggerisci()) + '">' +
      '<div class="nota" id="soprannome-err" style="min-height:18px;margin:6px 0 10px">Da 3 a 16 caratteri: lettere, numeri, punto o trattino basso. Non usare il tuo nome e cognome.</div>' +
      '<button class="btn oro" data-m="nome">' + (attuale ? 'Salva' : 'Entra in classifica') + '</button>' +
      '<button class="btn vetro" data-m="no">' + (primaVolta ? 'Non ora' : 'Annulla') + '</button>' +
      '<p class="nota" style="font-size:12px;margin-top:10px">Online vanno solo soprannome, grado e punti della settimana. Puoi uscire quando vuoi dal tuo profilo. ' +
      '<a href="#privacy" data-m="privacy">Privacy</a></p>',
      { nome: function (b) { inviaSoprannome(b); }, privacy: function () { chiudiModale(); vai('#privacy'); } });
    var i = document.getElementById('soprannome');
    if (i && !primaVolta) { i.focus(); i.select(); }
  }
  function inviaSoprannome(b) {
    var i = document.getElementById('soprannome'), err = document.getElementById('soprannome-err');
    if (!i || b.disabled) return;
    var e = SPC.online.controllaNome(i.value);
    if (e) { err.textContent = e; err.style.color = 'var(--ko)'; return; }
    b.disabled = true; b.textContent = 'Controllo…';
    SPC.online.scegliNome(i.value).then(function (r) {
      if (r.ok) { chiudiModale(); toast('🏆 Sei in classifica come ' + SPC.online.soprannome() + '!'); render(); return; }
      b.disabled = false; b.textContent = 'Riprova'; err.textContent = r.msg; err.style.color = 'var(--ko)';
    });
  }
  $modale.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'soprannome' && e.key === 'Enter') { e.preventDefault(); var b = $modale.querySelector('[data-m="nome"]'); if (b) inviaSoprannome(b); }
  });
  function chiediUscitaClassifiche() {
    conferma('Uscire dalle classifiche?', 'Cancelliamo da internet il tuo soprannome e i tuoi punti in classifica. Punti, grado e medaglie restano su questo telefono.',
      'Esci e cancella', 'Annulla', function () {
        toast('Cancello i dati online…');
        SPC.online.esci().then(function (ok) { toast(ok ? 'Fatto: non sei più nelle classifiche.' : 'Serve internet per cancellare i dati online. Riprova.'); render(); });
      });
  }

  /* ---------- SEGNALA UN ERRORE ---------- */
  var MOTIVI = ['La risposta giusta è sbagliata', 'Più risposte sono giuste', 'Il testo non è chiaro', 'Errore di scrittura', 'Altro'];
  function bottoneSegnala(id, compatto) {
    var gia = SPC.segnalata(id);
    return '<div class="segnala-riga' + (compatto ? ' compatta' : '') + '"><span class="cod">' + esc(id) + '</span>' +
      '<button class="segnala" data-segnala="' + esc(id) + '">' + (gia ? '✓ Segnalata · grazie!' : '⚑ Segnala un errore') + '</button></div>';
  }
  function apriSegnala(id) {
    var d = DB.perId[id]; if (!d) return;
    var inSimulazione = S && S.inCorso && S.modo === 'simulazione';
    var email = (SPC.CONFIG.emailSegnalazioni || '').trim(), motivo = '';
    var h = '<h3>Segnala un errore</h3>' +
      '<p style="margin:0 0 4px">Domanda <b style="color:var(--testo)">' + esc(id) + '</b></p>' +
      '<p style="margin:0 0 12px;font-size:13px">' + esc(d.testo.length > 140 ? d.testo.slice(0, 140) + '…' : d.testo) + '</p>' +
      '<div class="motivi">' + MOTIVI.map(function (m) { return '<button class="motivo" data-m="motivo" data-v="' + esc(m) + '">' + esc(m) + '</button>'; }).join('') + '</div>' +
      '<textarea id="nota-segnala" class="nota-segnala" rows="3" maxlength="500" placeholder="Spiega l\'errore (facoltativo)"></textarea>' +
      (email ? '<button class="btn oro" data-m="invia">✉️ Invia via email</button>'
             : '<p class="nota" style="margin:4px 0 10px">L\'invio via email non è ancora attivo: copia il testo e mandalo allo sviluppatore.</p>') +
      '<button class="btn vetro" data-m="copia">📋 Copia il testo</button>' +
      '<button class="btn vetro" data-m="chiudi">Annulla</button>' +
      (inSimulazione ? '<p class="nota" style="text-align:center">Il tempo della simulazione continua a scorrere.</p>' : '');
    function testo() { return SPC.testoSegnalazione(d, motivo, (document.getElementById('nota-segnala') || {}).value || '', !inSimulazione); }
    function fatto(msg) { SPC.segnaSegnalata(id); chiudiModale(); toast(msg); aggiornaBottoni(id); }
    modale(h, {
      motivo: function (b) {
        motivo = b.getAttribute('data-v');
        $box.querySelectorAll('.motivo').forEach(function (x) { x.classList.toggle('sel', x === b); });
      },
      invia: function () {
        var url = 'mailto:' + email + '?subject=' + encodeURIComponent('Segnalazione ' + id + ' – Spacca il Concorso') +
          '&body=' + encodeURIComponent(testo());
        fatto('Si apre la tua app di posta: grazie della segnalazione!');
        setTimeout(function () { window.location.href = url; }, 150);
      },
      copia: function () {
        var t = testo();
        function ok() { fatto('Testo copiato: grazie della segnalazione!'); }
        function ripiego() {
          var ta = document.getElementById('nota-segnala'); ta.value = t; ta.rows = 9; ta.select();
          try { if (document.execCommand('copy')) { ok(); return; } } catch (e) {}
          toast('Seleziona il testo e copialo a mano');
        }
        try { navigator.clipboard.writeText(t).then(ok, ripiego); } catch (e) { ripiego(); }
      }
    });
  }
  function aggiornaBottoni(id) {
    $app.querySelectorAll('[data-segnala="' + id + '"]').forEach(function (b) { b.textContent = '✓ Segnalata · grazie!'; });
  }

  /* ---------- PRIVACY ---------- */
  function paginaPrivacy() {
    var P = window.PRIVACY_TESTO || { html: '<p>Informativa non disponibile.</p>' };
    $app.innerHTML = '<div class="testata"><button class="indietro" data-back>‹</button><h2>Privacy</h2></div>' +
      '<div class="blocco privacy">' + P.html + '</div>';
  }

  /* ---------- DA DOVE VENGONO LE DOMANDE (dalla 1.4) ---------- */
  function apriFonti() {
    var h = '<h3>Da dove vengono le domande?</h3>' +
      '<p>Quasi tutte le domande dell\'app sono <b style="color:var(--testo)">scritte da noi</b> per allenarsi: seguono i programmi dei bandi ufficiali ' +
      'e il modo in cui sono fatte le prove (numero di quiz, tempo, punteggio, penalità). Non sono le domande che usciranno all\'esame, ' +
      'e nessuna app può saperle in anticipo.</p>' +
      '<p>Fanno eccezione i capitoli <b style="color:var(--testo)">«Prove ufficiali»</b>: lì trovi le domande uscite davvero nelle prove passate, ' +
      'pubblicate dall\'ente. Le risposte sono quelle ufficiali e nella spiegazione è indicata la fonte (concorso, prova e numero della domanda).</p>' +
      '<p>Le spiegazioni sono sempre nostre. Le norme cambiano spesso: aggiorniamo le domande quando escono leggi e bandi nuovi. ' +
      'Se trovi un errore usa «Segnala un errore» sotto la domanda: lo correggiamo.</p>' +
      '<p class="nota">Spacca il Concorso non è un\'app ufficiale e non è affiliata a nessun ente. Per bandi, date e requisiti fanno fede solo i siti ufficiali.</p>' +
      '<button class="btn vetro" data-m="chiudi">Chiudi</button>';
    modale(h, {});
  }

  /* ---------- INFO ---------- */
  var tocchiVersione = 0;
  function apriInfo() {
    var audio = SpaccalunaLogo.audioOn ? SpaccalunaLogo.audioOn() : true;
    var nDom = SPC.totaleBanca(), nVis = SPC.concorsiVisibili().filter(function (id) { return DB.concorsi[id].visibile !== false && DB.concorsi[id].stato === 'attivo'; }).length,
        nNasc = SPC.nascosti().length, ant = SPC.anteprima();
    var h = '<h3>Info</h3>' +
      '<p><b style="color:var(--testo)">Spacca il Concorso</b> è un\'app indipendente per allenarsi ai concorsi pubblici. ' +
      'Non è un\'app ufficiale e non è affiliata a nessuna amministrazione o ente. Le domande sono esercitazioni: ' +
      'per bandi, date, requisiti e prove fanno fede solo i siti ufficiali degli enti.</p>' +
      '<div class="interr"><span>Suono del logo all\'avvio</span><button class="switch' + (audio ? ' on' : '') + '" data-m="audio"></button></div>' +
      '<div class="interr"><span>Azzera progressi, punti e medaglie</span><button class="azione" style="color:var(--ko);padding:6px" data-m="azzera">Azzera</button></div>' +
      '<h3 style="margin-top:14px;font-size:15px">Controllo dati</h3>' +
      '<p style="margin:0 0 6px">' + plur(nVis, 'concorso', 'concorsi') + ' · ' + plur(nDom, 'domanda', 'domande') + '</p>' +
      (ant && nNasc ? '<p class="nota" style="margin:0 0 6px">👁 Anteprima attiva: vedi anche ' + plur(nNasc, 'concorso nascosto', 'concorsi nascosti') + ' (' + plur(Object.keys(DB.perId).length, 'domanda', 'domande') + ' in tutto).</p>' : '') +
      (DB.errori.length ? '<div class="errori-dati">' + esc(DB.errori.join('\n')) + '</div>' : '<p style="margin:0;color:var(--ok)">Nessun errore nei dati ✓</p>') +
      '<p style="font-size:12px;margin-top:14px" data-m="versione">Versione ' + esc(SPC.CONFIG.versioneApp) + ' · dati v' + ((DB.catalogo && DB.catalogo.versioneDati) || 1) + '<br>© 2026 SPACCALUNA Software</p>' +
      '<button class="btn vetro" data-m="fonti">❓ Da dove vengono le domande?</button>' +
      '<button class="btn vetro" data-m="privacy">🔒 Informativa sulla privacy</button>' +
      '<button class="btn vetro" data-m="chiudi">Chiudi</button>';
    modale(h, {
      privacy: function () { chiudiModale(); vai('#privacy'); },
      fonti: function () { apriFonti(); },
      versione: function () {
        tocchiVersione++;
        if (tocchiVersione < 5) return;
        tocchiVersione = 0;
        var on = !SPC.anteprima(); SPC.setAnteprima(on);
        chiudiModale(); render();
        toast(on ? '👁 Anteprima: ora vedi anche i concorsi nascosti' : 'Anteprima disattivata');
      },
      audio: function (b) { var on = !b.classList.contains('on'); if (SpaccalunaLogo.setAudio) SpaccalunaLogo.setAudio(on); b.classList.toggle('on', on); },
      azzera: function () {
        conferma('Azzerare tutto?', 'Cancelli progressi, punti, grado, medaglie, errori salvati e storico delle simulazioni su questo telefono.', 'Azzera', 'Annulla',
          function () { SPC.azzera(); SPC.gioco.azzera(); toast('Progressi azzerati'); render(); });
      }
    });
  }

  /* ---------- tocchi ---------- */
  $app.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.hasAttribute('data-back')) { history.back(); return; }
    if (b.hasAttribute('data-info')) { apriInfo(); return; }
    if (b.hasAttribute('data-fonti')) { apriFonti(); return; }
    if (b.hasAttribute('data-cat')) { vai('#cat/' + b.getAttribute('data-cat')); return; }
    if (b.hasAttribute('data-filtro')) { apriFiltro(b.getAttribute('data-filtro')); return; }
    if (b.hasAttribute('data-azzera-filtri')) { filtri = {}; salvaFiltri(); render(); return; }
    if (b.hasAttribute('data-pulisci')) { ricerca = ''; var ic = document.getElementById('cerca'); if (ic) ic.value = ''; aggiornaRisultati(); return; }
    if (b.hasAttribute('data-c')) {
      var c = DB.concorsi[b.getAttribute('data-c')];
      if (c.stato === 'attivo') vai('#c/' + c.id); else if (c.messaggio) modale('<h3>' + esc(c.titolo) + '</h3><p class="nota" style="margin:0 0 8px">' + esc(c.sottotitolo || '') + '</p><p>' + esc(c.messaggio) + '</p>' +
        (c.linkUfficiale ? '<p class="nota">Fonte ufficiale: <a href="' + esc(c.linkUfficiale) + '" target="_blank" rel="noopener">' + esc(c.linkUfficiale.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a></p>' : '') +
        '<button class="btn oro" data-m="ok">Ho capito</button>');
      else toast('In arrivo: stiamo preparando nuovi concorsi!');
      return;
    }
    var cid = $app.dataset.concorso;
    if (b.hasAttribute('data-sim')) { avviaQuiz({ concorso: cid, modo: 'simulazione' }); return; }
    if (b.hasAttribute('data-errori')) { avviaQuiz({ concorso: cid, modo: 'errori' }); return; }
    if (b.hasAttribute('data-mat')) { var mt = b.getAttribute('data-mat'); avviaQuiz({ concorso: cid, modo: 'materia', materia: mt, n: SPC.haBrani(cid, mt) ? 10 : 20 }); return; }
    if (b.hasAttribute('data-espandi')) {
      braniAperti = !braniAperti;
      var bx = document.getElementById('brano'); if (bx) bx.classList.toggle('aperto', braniAperti);
      b.textContent = braniAperti ? 'Riduci ▴' : 'Ingrandisci ▾'; return;
    }
    if (b.hasAttribute('data-opz')) { scegli(+b.getAttribute('data-opz')); return; }
    if (b.hasAttribute('data-succ')) { S.i++; paginaQuiz(); window.scrollTo(0, 0); return; }
    if (b.hasAttribute('data-prec')) { S.i--; paginaQuiz(); window.scrollTo(0, 0); return; }
    if (b.hasAttribute('data-consegna')) { chiediConsegna(); return; }
    if (b.hasAttribute('data-fine')) { consegna(); return; }
    if (b.hasAttribute('data-esci')) { chiediUscita(); return; }
    if (b.hasAttribute('data-rivedi')) { vai('#rivedi'); return; }
    if (b.hasAttribute('data-segnala')) { apriSegnala(b.getAttribute('data-segnala')); return; }
    if (b.hasAttribute('data-privacy')) { vai('#privacy'); return; }
    if (b.hasAttribute('data-profilo')) { vai('#profilo'); return; }
    if (b.hasAttribute('data-sfida')) { sfida(b.getAttribute('data-sfida'), b); return; }
    if (b.hasAttribute('data-classifica')) { vai('#classifica/' + b.getAttribute('data-classifica')); return; }
    if (b.hasAttribute('data-tab-cl')) { location.replace('#classifica/' + b.getAttribute('data-tab-cl')); return; }
    if (b.hasAttribute('data-aggiorna-cl')) { caricaClassifica(b.getAttribute('data-aggiorna-cl')); return; }
    if (b.hasAttribute('data-soprannome')) { apriSoprannome(false); return; }
    if (b.hasAttribute('data-esci-classifiche')) { chiediUscitaClassifiche(); return; }
    if (b.hasAttribute('data-chiudi-avviso')) { SPC.chiudiAvviso(b.getAttribute('data-chiudi-avviso')); render(); return; }
  });

  // ricerca: aggiorno solo l'elenco, così la tastiera resta aperta
  $app.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'cerca') { ricerca = e.target.value; aggiornaRisultati(); }
  });
  $app.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'cerca' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); }
  });

  /* ---------- avvio: logo SPACCALUNA Software + caricamento dati ---------- */
  var pronto = { logo: false, dati: false };
  function mostra() {
    if (!pronto.logo || !pronto.dati) return;
    $app.classList.remove('nascosto');
    if (location.hash && location.hash !== '#home') history.replaceState(null, '', '#home');
    render();
    if (SPC.online.attivo() && !SPC.online.chiesto()) setTimeout(function () { if ($modale.classList.contains('nascosto')) apriSoprannome(true); }, 700);
    else aggiornaPosizioneHome();
  }
  SpaccalunaLogo.play({ sub: 'Software', onEnd: function () { pronto.logo = true; mostra(); } });
  SPC.carica().then(function () { pronto.dati = true; mostra(); controllaOnline(); });

  /* ---------- aggiornamento delle domande da internet (senza passare da Google Play) ---------- */
  var datiInSospeso = false;
  function applicaInSospeso() {
    datiInSospeso = false;
    if (SPC.applicaDatiScaricati()) toast('📚 Domande aggiornate: ora sono ' + numIt(SPC.totaleBanca()).replace(/\B(?=(\d{3})+(?!\d))/g, '.'));
  }
  function controllaOnline() {
    SPC.controllaAggiornamenti().then(function (r) {
      var inHome = (location.hash || '#home') === '#home' && !(S && S.inCorso);
      if (staScrivendo()) inHome = false;         // non interrompo chi sta scrivendo nella ricerca
      if (r.nuovo) {
        datiInSospeso = true;
        if (inHome && pronto.logo) render();      // la home applica subito i dati nuovi
      } else if (inHome && pronto.logo && $modale.classList.contains('nascosto')) {
        render();                                  // per mostrare un eventuale avviso nuovo
      }
    });
  }
  // quando l'app torna in primo piano dopo molte ore, ricontrolla
  var ultimoControllo = Date.now();
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && Date.now() - ultimoControllo > 6 * 3600 * 1000) {
      ultimoControllo = Date.now(); controllaOnline(); SPC.online.sincronizza();
    }
  });
})();
