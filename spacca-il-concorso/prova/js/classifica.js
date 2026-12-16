/* Spacca il Concorso — classifiche online settimanali (Firebase, senza librerie esterne).
   © 2026 SPACCALUNA Software. Tutti i diritti riservati.

   Come funziona:
   - chi sceglie un soprannome riceve da Firebase un codice anonimo (niente email, niente nome vero);
   - l'app invia solo: soprannome, punti della settimana (in tutto e per concorso) e numero del grado;
   - le regole di sicurezza sul server (file firestore.rules) controllano che ognuno scriva solo i propri punti,
     che i punti non scendano e che non salgano più in fretta di quanto un essere umano possa rispondere;
   - le classifiche ripartono ogni lunedì; «Esci dalle classifiche» cancella tutto quello che è online. */
(function (g) {
  'use strict';
  var SPC = g.SPC;
  var K = 'spc-online-v1';
  var MAX_SALTO = 1250, BASE = 90, AL_SECONDO = 3.5;   // un po' sotto i limiti delle regole (1300, 100, 4)
  var GIORNI_SCADENZA = 35;      // campo «scade»: pronto per la cancellazione automatica (TTL) se un giorno il progetto passa al piano Blaze
  var SETTIMANE_TENUTE = 4;      // intanto è l'app a cancellare le proprie righe più vecchie di 4 settimane

  function cfg() { return SPC.CONFIG.firebase || null; }
  function leggi() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }
  var O = leggi();
  if (!O.inviati) O.inviati = {};
  if (!O.scritti) O.scritti = [];
  if (!O.cache) O.cache = {};
  function salva() { try { localStorage.setItem(K, JSON.stringify(O)); } catch (e) {} }

  /* ---------- soprannome: controlli e filtro ---------- */
  var VIETATE = ['cazo', 'cazi', 'caza', 'minchi', 'merd', 'stronz', 'putan', 'troia', 'troie', 'zocol', 'mignot', 'vafancul', 'fancul',
    'coglion', 'figa', 'pompin', 'bochin', 'froci', 'richion', 'negr', 'niga', 'niger', 'teron', 'porcodio', 'porcodi0', 'diocan', 'diobo',
    'dioporc', 'porcamadon', 'madonaput', 'nazist', 'nazism', 'hitler', 'musolin', 'stupr', 'pedofil', 'fuck', 'fuk', 'shit', 'bitch', 'cunt',
    'dick', 'pusy', 'whore', 'slut', 'porn', 'vagin', 'spacaluna', 'admin', 'staf', 'moderat', 'suport', 'uficial'];
  function normale(n) {
    var t = String(n).toLowerCase().replace(/[0134578@$]/g, function (c) { return { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's' }[c]; });
    return t.replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
  }
  function controllaNome(n) {
    n = String(n || '').trim();
    if (n.length < 3) return 'Almeno 3 caratteri.';
    if (n.length > 16) return 'Al massimo 16 caratteri.';
    if (!/^[A-Za-z0-9_.]+$/.test(n)) return 'Solo lettere senza accenti, numeri, punto e trattino basso (niente spazi).';
    if (/^__/.test(n) || /^\.+$/.test(n)) return 'Questo soprannome non si può usare.';
    var x = normale(n);
    for (var i = 0; i < VIETATE.length; i++) if (x.indexOf(VIETATE[i]) >= 0) return 'Questo soprannome non è adatto: scegline un altro.';
    return '';
  }

  /* ---------- rete ---------- */
  function errore(codice, msg) { var e = new Error(msg || codice); e.codice = codice; return e; }
  function chiama(url, corpo, tok, form) {
    var h = { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' };
    if (tok) h.Authorization = 'Bearer ' + tok;
    return fetch(url, { method: 'POST', headers: h, body: form ? corpo : JSON.stringify(corpo) }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : {}; } catch (e) { j = {}; }
        if (!r.ok) { var er = (Array.isArray(j) ? j[0] : j) || {}; er = er.error || {}; throw errore(er.status || er.message || ('HTTP ' + r.status), er.message); }
        return j;
      });
    }, function () { throw errore('RETE', 'Senza connessione'); });
  }

  /* ---------- accesso anonimo (Firebase Authentication) ---------- */
  function nuovoAccesso() {
    return chiama('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + cfg().apiKey, { returnSecureToken: true }).then(function (j) {
      O.uid = j.localId; O.refresh = j.refreshToken; O.tok = j.idToken; O.scadTok = Date.now() + (+j.expiresIn || 3600) * 1000;
      O.inviati = {}; salva(); return O.tok;
    });
  }
  function token() {
    if (!cfg()) return Promise.reject(errore('SPENTO'));
    if (O.tok && Date.now() < O.scadTok - 60000) return Promise.resolve(O.tok);
    if (!O.refresh) return nuovoAccesso();
    return chiama('https://securetoken.googleapis.com/v1/token?key=' + cfg().apiKey,
      'grant_type=refresh_token&refresh_token=' + encodeURIComponent(O.refresh), null, true).then(function (j) {
      O.tok = j.id_token; O.refresh = j.refresh_token; O.uid = j.user_id; O.scadTok = Date.now() + (+j.expires_in || 3600) * 1000;
      salva(); return O.tok;
    }, function (e) {
      if (e.codice === 'RETE') throw e;
      // codice anonimo non più valido: si riparte da capo (il soprannome va scelto di nuovo)
      O = { chiesto: O.chiesto, inviati: {}, scritti: [], cache: {} }; salva();
      throw errore('RIPARTI');
    });
  }

  /* ---------- Firestore ---------- */
  function radice() { return 'projects/' + cfg().projectId + '/databases/(default)/documents'; }
  function url(suffisso) { return 'https://firestore.googleapis.com/v1/' + radice() + suffisso; }
  function campi(o) {
    var f = {};
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (v instanceof Date) f[k] = { timestampValue: v.toISOString() };
      else if (typeof v === 'number') f[k] = { integerValue: String(Math.round(v)) };
      else f[k] = { stringValue: String(v) };
    });
    return f;
  }
  function leggiCampi(f) {
    var o = {};
    Object.keys(f || {}).forEach(function (k) {
      var v = f[k];
      o[k] = 'integerValue' in v ? +v.integerValue : ('doubleValue' in v ? +v.doubleValue : ('stringValue' in v ? v.stringValue : v.timestampValue));
    });
    return o;
  }
  function scrivi(percorso, dati, extra) {
    var w = { update: { name: radice() + '/' + percorso, fields: campi(dati) }, updateTransforms: [{ fieldPath: 'agg', setToServerValue: 'REQUEST_TIME' }] };
    if (extra) for (var k in extra) w[k] = extra[k];
    return w;
  }
  function commit(writes, tok) { return chiama(url(':commit'), { writes: writes }, tok); }

  function tabGenerale(k) { return k + '-generale'; }
  function tabConcorso(k, id) { return k + '-' + id; }

  /* ---------- invio dei punti, con il freno per stare nei limiti delle regole ---------- */
  var inCorso = null, riprova = 0;
  function sincronizza() {
    if (!cfg() || !O.nome || !O.uid) return Promise.resolve(false);
    if (inCorso) return inCorso;
    var ps = SPC.gioco.puntiSettimana(), gr = SPC.gioco.grado().livello;
    var voci = [[tabGenerale(ps.k), ps.tot]];
    Object.keys(ps.per).forEach(function (id) { voci.push([tabConcorso(ps.k, id), ps.per[id]]); });
    var restaIndietro = false;
    inCorso = token().then(function (tok) {
      var catena = Promise.resolve();
      voci.forEach(function (v) {
        var perc = 'classifiche/' + v[0] + '/punti/' + O.uid, prima = O.inviati[perc], vero = v[1], manda;
        if (prima && prima.xp >= vero && prima.nome === O.nome && prima.g === gr) return;
        if (!prima) manda = Math.min(vero, 1200);
        else {
          var sec = Math.max(0, (Date.now() - prima.t) / 1000);
          manda = Math.max(prima.xp, Math.min(vero, prima.xp + Math.floor(Math.min(MAX_SALTO, BASE + AL_SECONDO * sec))));
        }
        if (manda < vero) restaIndietro = true;
        catena = catena.then(function () {
          var dati = { nome: O.nome, xp: manda, grado: gr, scade: new Date(Date.now() + GIORNI_SCADENZA * 864e5) };
          return commit([scrivi(perc, dati)], tok).then(function () {
            O.inviati[perc] = { xp: manda, t: Date.now(), nome: O.nome, g: gr };
            if (O.scritti.indexOf(perc) < 0) O.scritti.push(perc);
            salva();
          }, function (e) {
            if (e.codice === 'RETE') throw e;
            restaIndietro = true;
            // la riga esiste già online ma il telefono non lo sapeva: rileggo i punti salvati
            if (!prima) return fetch(url('/' + perc), { headers: { Authorization: 'Bearer ' + tok } }).then(function (r) { return r.ok ? r.json() : null; })
              .then(function (d) { if (d && d.fields) { var x = leggiCampi(d.fields); O.inviati[perc] = { xp: x.xp, t: Date.now() - 600000, nome: x.nome, g: x.grado }; salva(); } }, function () {});
          });
        });
      });
      return catena;
    }).then(function () {
      // vecchie settimane: tengo solo l'elenco per poterle cancellare
      Object.keys(O.inviati).forEach(function (p) { if (p.indexOf('classifiche/' + ps.k + '-') !== 0) delete O.inviati[p]; });
      salva();
      pulisciVecchie(ps.k);
      clearTimeout(riprova);
      if (restaIndietro) riprova = setTimeout(sincronizza, 90000);
      return true;
    }, function () { return false; }).then(function (r) { inCorso = null; return r; });
    return inCorso;
  }
  // cancella da internet le proprie righe delle settimane più vecchie
  function numSett(k) { var m = /^(\d{4})-W(\d{2})/.exec(k || ''); return m ? +m[1] * 53 + +m[2] : 0; }
  function pulisciVecchie(k) {
    var ora = numSett(k), vecchie = O.scritti.filter(function (p) { return ora - numSett(p.split('/')[1]) > SETTIMANE_TENUTE; });
    if (!vecchie.length) return;
    token().then(function (tok) {
      return commit(vecchie.slice(0, 400).map(function (p) { return { delete: radice() + '/' + p }; }), tok);
    }).then(function () {
      O.scritti = O.scritti.filter(function (p) { return vecchie.indexOf(p) < 0; }); salva();
    }, function () {});
  }
  var attesa = 0;
  function sincronizzaTraPoco() { clearTimeout(attesa); attesa = setTimeout(sincronizza, 4000); }
  if (SPC.gioco && SPC.gioco.alCambio) SPC.gioco.alCambio(sincronizzaTraPoco);

  /* ---------- lettura della classifica ---------- */
  function classifica(tab) {
    return token().then(function (tok) {
      var genitore = url('/classifiche/' + tab);
      var cima = chiama(genitore + ':runQuery', { structuredQuery: { from: [{ collectionId: 'punti' }],
        orderBy: [{ field: { fieldPath: 'xp' }, direction: 'DESCENDING' }], limit: 50 } }, tok);
      var tot = chiama(genitore + ':runAggregationQuery', { structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'punti' }] },
        aggregations: [{ alias: 'n', count: {} }] } }, tok);
      var mio = O.uid && O.inviati['classifiche/' + tab + '/punti/' + O.uid];
      var sopra = mio ? chiama(genitore + ':runAggregationQuery', { structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'punti' }],
        where: { fieldFilter: { field: { fieldPath: 'xp' }, op: 'GREATER_THAN', value: { integerValue: String(mio.xp) } } } },
        aggregations: [{ alias: 'n', count: {} }] } }, tok) : Promise.resolve(null);
      return Promise.all([cima, tot, sopra]).then(function (r) {
        var righe = [], pos = 0, prec = null, i = 0;
        (r[0] || []).forEach(function (x) {
          if (!x.document) return;
          var d = leggiCampi(x.document.fields), uid = x.document.name.split('/').pop();
          i++; if (d.xp !== prec) { pos = i; prec = d.xp; }
          righe.push({ pos: pos, nome: d.nome, xp: d.xp, grado: d.grado, io: uid === O.uid });
        });
        function conta(a) { try { return +a[0].result.aggregateFields.n.integerValue; } catch (e) { return 0; } }
        var totale = conta(r[1]), mia = null;
        var inCima = righe.filter(function (x) { return x.io; })[0];
        if (inCima) mia = { pos: inCima.pos, xp: inCima.xp };
        else if (mio && r[2]) mia = { pos: conta(r[2]) + 1, xp: mio.xp };
        O.cache[tab] = { pos: mia ? mia.pos : null, tot: totale, t: Date.now() }; salva();
        return { righe: righe, mia: mia, totale: totale };
      });
    });
  }

  /* ---------- soprannome ---------- */
  function scegliNome(n) {
    n = String(n || '').trim();
    var err = controllaNome(n);
    if (err) return Promise.resolve({ ok: false, msg: err });
    if (O.nome && O.nome === n) return Promise.resolve({ ok: true });
    var vecchio = O.nome;
    return token().then(function (tok) {
      var w = [scrivi('soprannomi/' + n.toLowerCase(), { uid: O.uid, nome: n }, { currentDocument: { exists: false } })];
      if (vecchio && vecchio.toLowerCase() !== n.toLowerCase()) w.push({ delete: radice() + '/soprannomi/' + vecchio.toLowerCase() });
      return commit(w, tok);
    }).then(function () {
      O.nome = n; O.chiesto = true; salva();
      sincronizza();
      return { ok: true };
    }, function (e) {
      if (e.codice === 'RETE') return { ok: false, msg: 'Serve internet per entrare in classifica. Riprova quando sei connesso.' };
      if (e.codice === 'RIPARTI') return scegliNome(n);
      if (e.codice === 'SPENTO') return { ok: false, msg: 'Le classifiche non sono ancora attive.' };
      return { ok: false, msg: 'Questo soprannome è già usato o non è disponibile: scegline un altro.' };
    });
  }

  // «Esci dalle classifiche»: cancella righe, soprannome e codice anonimo
  function esci() {
    if (!O.uid) { O = { chiesto: true, inviati: {}, scritti: [], cache: {} }; salva(); return Promise.resolve(true); }
    return token().then(function (tok) {
      var w = O.scritti.map(function (p) { return { delete: radice() + '/' + p }; });
      if (O.nome) w.push({ delete: radice() + '/soprannomi/' + O.nome.toLowerCase() });
      var pezzi = [];
      for (var i = 0; i < w.length; i += 400) pezzi.push(w.slice(i, i + 400));
      return pezzi.reduce(function (p, pz) { return p.then(function () { return commit(pz, tok); }); }, Promise.resolve()).then(function () {
        return chiama('https://identitytoolkit.googleapis.com/v1/accounts:delete?key=' + cfg().apiKey, { idToken: tok }).catch(function () {});
      });
    }).then(function () {
      O = { chiesto: true, inviati: {}, scritti: [], cache: {} }; salva(); return true;
    }, function (e) { return e.codice === 'RIPARTI' ? (O = { chiesto: true, inviati: {}, scritti: [], cache: {} }, salva(), true) : false; });
  }

  /* ---------- etichette ---------- */
  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  function etichettaSettimana() {
    var d = new Date(), lun = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7), dom = new Date(lun.getFullYear(), lun.getMonth(), lun.getDate() + 6);
    return lun.getDate() + (lun.getMonth() !== dom.getMonth() ? ' ' + MESI[lun.getMonth()] : '') + ' – ' + dom.getDate() + ' ' + MESI[dom.getMonth()];
  }
  function suggerisci() {
    var base = SPC.gioco.grado().nome.replace(/[^A-Za-z]/g, '');
    return base + (100 + Math.floor(Math.random() * 900));
  }

  SPC.online = {
    attivo: function () { return !!cfg(); },
    soprannome: function () { return O.nome || null; },
    chiesto: function () { return !!O.chiesto; },
    segnaChiesto: function () { O.chiesto = true; salva(); },
    controllaNome: controllaNome,
    suggerisci: suggerisci,
    scegliNome: scegliNome,
    esci: esci,
    sincronizza: sincronizza,
    classifica: classifica,
    tabGenerale: function () { return tabGenerale(SPC.gioco.settimana()); },
    tabConcorso: function (id) { return tabConcorso(SPC.gioco.settimana(), id); },
    posizioneSalvata: function (tab) { return O.cache[tab] || null; },
    etichettaSettimana: etichettaSettimana
  };
})(window);
