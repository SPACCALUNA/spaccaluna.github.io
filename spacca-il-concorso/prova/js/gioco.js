/* Spacca il Concorso — punti, gradi, serie di giorni, medaglie e «Sfida un amico».
   © 2026 SPACCALUNA Software. Tutti i diritti riservati.
   Tutto resta sul telefono: niente server, niente dati inviati.
   La condivisione parte solo quando l'utente tocca «Sfida un amico» e sceglie lui l'app. */
(function (g) {
  'use strict';
  var SPC = g.SPC, DB = SPC.DB;
  var K = 'spc-gioco-v1';
  var OBIETTIVO = 20;                 // risposte al giorno per l'obiettivo e per la serie
  var XP = { giusta: 10, ripasso: 15, obiettivo: 50, simulazione: 50, simOttima: 100 };

  var GRADI = [
    [0, 'Matricola', '🌱'], [200, 'Aspirante', '📘'], [500, 'Candidato', '✏️'], [1000, 'Preparato', '📚'],
    [1800, 'Determinato', '💪'], [3000, 'Esperto', '🎓'], [4600, 'Veterano', '🎖️'], [6800, 'Asso', '🃏'],
    [9600, 'Campione', '🏆'], [13200, 'Fuoriclasse', '⭐'], [17800, 'Leggenda', '👑'], [24000, 'Spaccaconcorsi', '🌙']
  ];

  // id, icona, nome, come si ottiene, controllo sulle statistiche
  var MEDAGLIE = [
    ['primo-passo', '🎯', 'Primo passo', 'Rispondi bene alla prima domanda', function (s) { return s.giuste >= 1; }],
    ['cento', '💯', 'Cento!', '100 risposte giuste', function (s) { return s.giuste >= 100; }],
    ['cinquecento', '📚', 'Secchione', '500 risposte giuste', function (s) { return s.giuste >= 500; }],
    ['mille', '🏛️', 'Mille', '1.000 risposte giuste', function (s) { return s.giuste >= 1000; }],
    ['tremila', '🚀', 'Inarrestabile', '3.000 risposte giuste', function (s) { return s.giuste >= 3000; }],
    ['prima-sim', '📝', 'Prima prova', 'Completa una simulazione d\'esame', function (s) { return s.sim >= 1; }],
    ['dieci-sim', '🗂️', 'Dieci prove', 'Completa 10 simulazioni', function (s) { return s.sim >= 10; }],
    ['ottimo', '⭐', 'Ottimo voto', 'Almeno l\'80% in una simulazione', function (s) { return s.simOttime >= 1; }],
    ['filotto', '💎', 'Filotto', 'Allenamento da 20 domande tutto giusto', function (s) { return s.perfetti >= 1; }],
    ['serie3', '🔥', 'Tre di fila', 'Obiettivo raggiunto 3 giorni di fila', function (s) { return s.serieMax >= 3; }],
    ['serie7', '🗓️', 'Una settimana', 'Obiettivo raggiunto 7 giorni di fila', function (s) { return s.serieMax >= 7; }],
    ['serie30', '🌙', 'Un mese', 'Obiettivo raggiunto 30 giorni di fila', function (s) { return s.serieMax >= 30; }],
    ['riscatto', '🔁', 'Riscatto', 'Correggi 50 errori con «Ripassa i tuoi errori»', function (s) { return s.ripassati >= 50; }],
    ['tuttofare', '🧩', 'Tuttofare', 'Rispondi bene in 8 materie diverse', function (s) { return Object.keys(s.materie || {}).length >= 8; }],
    ['gufo', '🦉', 'Gufo', 'Studia dopo le 23', function (s) { return !!s.gufo; }],
    ['allodola', '☀️', 'Allodola', 'Studia prima delle 7', function (s) { return !!s.allodola; }]
  ];

  function leggi() { try { return JSON.parse(localStorage.getItem(K)); } catch (e) { return null; } }
  function salva() { try { localStorage.setItem(K, JSON.stringify(G)); } catch (e) {} }
  function giorno(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  // settimana ISO (da lunedì a domenica), es. «2026-W49»: serve alle classifiche settimanali
  function settimana(d) {
    d = d ? new Date(d) : new Date();
    var t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    t.setDate(t.getDate() + 3 - (t.getDay() + 6) % 7);            // giovedì della stessa settimana
    var anno = t.getFullYear(), g4 = new Date(anno, 0, 4);
    var n = 1 + Math.round(((t - g4) / 864e5 - 3 + (g4.getDay() + 6) % 7) / 7);
    return anno + '-W' + ('0' + n).slice(-2);
  }
  function ieri() { var d = new Date(); d.setDate(d.getDate() - 1); return giorno(d); }
  function nuovo() {
    return { xp: 0, oggi: { g: giorno(), n: 0 }, serie: { n: 0, ultimo: '' }, medaglie: {}, sett: { k: settimana(), tot: 0, per: {} },
      st: { risposte: 0, giuste: 0, sim: 0, simOttime: 0, perfetti: 0, ripassati: 0, serieMax: 0, materie: {}, gufo: 0, allodola: 0, migliore: {} } };
  }

  /* Al primo avvio della versione con i punti, chi ha già studiato riceve i punti per le risposte giuste
     già date e per le simulazioni già fatte: nessuno riparte da zero. */
  var G = null;
  function pronto() {
    if (G) return;
    G = leggi();
    if (G && typeof G.xp === 'number') { if (!G.sett) G.sett = { k: settimana(), tot: 0, per: {} }; return; }
    G = nuovo();
    try {
      var P = JSON.parse(localStorage.getItem('spc-progressi-v1')) || {}, S = JSON.parse(localStorage.getItem('spc-storico-v1')) || {};
      Object.keys(P).forEach(function (id) {
        var r = P[id] || {};
        G.st.risposte += r.v || 0; G.st.giuste += r.ok || 0; G.xp += (r.ok || 0) * XP.giusta;
        var d = DB.perId && DB.perId[id]; if (d && r.ok) G.st.materie[d.materia] = 1;
      });
      Object.keys(S).forEach(function (c) {
        (S[c] || []).forEach(function (x) {
          G.st.sim++; G.xp += XP.simulazione;
          if (x.max && x.punti / x.max >= 0.8) { G.st.simOttime++; G.xp += XP.simOttima; }
          if (!G.st.migliore[c] || x.punti > G.st.migliore[c].punti) G.st.migliore[c] = { punti: x.punti, max: x.max };
        });
      });
    } catch (e) {}
    MEDAGLIE.forEach(function (m) { if (m[4](G.st)) G.medaglie[m[0]] = Date.now(); });
    salva();
  }

  function gradoDi(xp) {
    var i = 0; while (i + 1 < GRADI.length && xp >= GRADI[i + 1][0]) i++;
    var cur = GRADI[i], next = GRADI[i + 1];
    return { livello: i + 1, nome: cur[1], icona: cur[2], da: cur[0], a: next ? next[0] : null, prossimo: next ? next[1] : null,
      perc: next ? Math.min(100, Math.round((xp - cur[0]) / (next[0] - cur[0]) * 100)) : 100 };
  }
  function giornoOk() { if (G.oggi.g !== giorno()) G.oggi = { g: giorno(), n: 0 }; }
  function serieAttuale() { return (G.serie.ultimo === giorno() || G.serie.ultimo === ieri()) ? G.serie.n : 0; }

  // aggiunge punti e raccoglie gli eventi da festeggiare (nuovo grado, medaglie, obiettivo del giorno)
  function settOk() { if (!G.sett || G.sett.k !== settimana()) G.sett = { k: settimana(), tot: 0, per: {} }; }
  function aggiungi(xp, eventi, concorso) {
    var prima = gradoDi(G.xp).livello;
    G.xp += xp;
    settOk();
    if (xp > 0) { G.sett.tot += xp; if (concorso) G.sett.per[concorso] = (G.sett.per[concorso] || 0) + xp; }
    var dopo = gradoDi(G.xp);
    if (dopo.livello > prima) eventi.push({ tipo: 'grado', grado: dopo });
  }
  function contaRisposta(giusta, materia, eventi) {
    giornoOk();
    var h = new Date().getHours(), xp = 0;
    G.oggi.n++; G.st.risposte++;
    if (giusta) { G.st.giuste++; if (materia) G.st.materie[materia] = 1; }
    if (h >= 23) G.st.gufo = 1; else if (h < 7) G.st.allodola = 1;
    if (G.oggi.n === OBIETTIVO) {
      G.serie.n = G.serie.ultimo === ieri() ? G.serie.n + 1 : (G.serie.ultimo === giorno() ? G.serie.n : 1);
      G.serie.ultimo = giorno();
      G.st.serieMax = Math.max(G.st.serieMax, G.serie.n);
      xp += XP.obiettivo;
      eventi.push({ tipo: 'obiettivo', serie: G.serie.n, xp: XP.obiettivo });
    }
    return xp;
  }
  function controllaMedaglie(eventi) {
    MEDAGLIE.forEach(function (m) {
      if (!G.medaglie[m[0]] && m[4](G.st)) { G.medaglie[m[0]] = Date.now(); eventi.push({ tipo: 'medaglia', m: medaglia(m) }); }
    });
  }
  var ascolta = [];
  function avvisa() { ascolta.forEach(function (f) { try { f(); } catch (e) {} }); }
  function medaglia(m) { return { id: m[0], icona: m[1], nome: m[2], desc: m[3], presa: !!G.medaglie[m[0]] }; }

  SPC.gioco = {
    OBIETTIVO: OBIETTIVO, XP: XP, GRADI: GRADI,
    grado: function (xp) { pronto(); return gradoDi(xp == null ? G.xp : xp); },
    stato: function () {
      pronto(); giornoOk();
      return { xp: G.xp, grado: gradoDi(G.xp), oggi: G.oggi.n, obiettivo: OBIETTIVO, serie: serieAttuale(),
        serieOggi: G.serie.ultimo === giorno(), serieMax: G.st.serieMax, st: G.st,
        medaglie: MEDAGLIE.map(medaglia), nMedaglie: Object.keys(G.medaglie).length, totMedaglie: MEDAGLIE.length };
    },
    migliore: function (concorsoId) { pronto(); return G.st.migliore[concorsoId] || null; },
    settimana: settimana,
    // punti della settimana in corso: totale e per concorso (per le classifiche online)
    puntiSettimana: function () { pronto(); settOk(); return { k: G.sett.k, tot: G.sett.tot, per: JSON.parse(JSON.stringify(G.sett.per)) }; },
    // chi vuole sapere quando cambiano i punti (la classifica online) si registra qui
    alCambio: function (f) { ascolta.push(f); },

    // una risposta in allenamento o nel ripasso degli errori
    risposta: function (o) {
      pronto();
      var eventi = [], xp = 0;
      if (o.giusta) xp += o.modo === 'errori' ? XP.ripasso : XP.giusta;
      if (o.giusta && o.modo === 'errori') G.st.ripassati++;
      xp += contaRisposta(o.giusta, o.materia, eventi);
      aggiungi(xp, eventi, o.concorso); controllaMedaglie(eventi); salva(); avvisa();
      return { xp: xp, eventi: eventi };
    },
    // fine allenamento: medaglia «Filotto» se 20 su 20
    fineAllenamento: function (s) {
      pronto();
      var eventi = [], tutte = s.voci.length >= 20 && s.voci.every(function (v) { return v.scelta === v.d.esatta; });
      if (tutte) G.st.perfetti++;
      controllaMedaglie(eventi); salva();
      return { eventi: eventi };
    },
    // simulazione consegnata: punti per le giuste, bonus per averla finita e per il voto alto
    simulazione: function (s) {
      pronto();
      var eventi = [], xp = 0, r = s.esito, date = 0;
      s.voci.forEach(function (v) {
        if (v.scelta === null) return;
        date++;
        var ok = v.scelta === v.d.esatta;
        if (ok) xp += XP.giusta;
        xp += contaRisposta(ok, v.d.materia, eventi);
      });
      if (date >= s.voci.length / 2) { xp += XP.simulazione; G.st.sim++; }
      var ottima = r.max > 0 && r.punti / r.max >= 0.8;
      if (ottima && date >= s.voci.length / 2) { xp += XP.simOttima; G.st.simOttime++; }
      var mig = G.st.migliore[s.concorso], record = !mig || r.punti > mig.punti;
      if (record && date) G.st.migliore[s.concorso] = { punti: r.punti, max: r.max };
      aggiungi(xp, eventi, s.concorso); controllaMedaglie(eventi); salva(); avvisa();
      return { xp: xp, eventi: eventi, record: record && !!mig && date > 0, ottima: ottima };
    },
    azzera: function () { G = nuovo(); salva(); }
  };

  /* ---------- «Sfida un amico»: cartolina da condividere ---------- */
  var W = 1080, H = 1350;
  function linkStore() {
    return SPC.CONFIG.linkStore || 'https://play.google.com/store/apps/details?id=it.spaccaluna.spaccailconcorso';
  }
  function caricaImg(src) {
    return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; });
  }
  function aCapo(ctx, testo, maxW) {
    var parole = String(testo).split(' '), righe = [], r = '';
    parole.forEach(function (p) { var t = r ? r + ' ' + p : p; if (ctx.measureText(t).width > maxW && r) { righe.push(r); r = p; } else r = t; });
    if (r) righe.push(r);
    return righe;
  }
  function pillola(ctx, x, y, w, h, rag) {
    ctx.beginPath(); ctx.moveTo(x + rag, y); ctx.arcTo(x + w, y, x + w, y + h, rag); ctx.arcTo(x + w, y + h, x, y + h, rag);
    ctx.arcTo(x, y + h, x, y, rag); ctx.arcTo(x, y, x + w, y, rag); ctx.closePath();
  }
  function numIt(x) { return String(x).replace('.', ','); }
  function migliaia(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  // info: { tipo: 'esito' | 'profilo', titolo, sottotitolo, punti, max, esatte, errate, omesse }
  SPC.gioco.cartolina = function (info) {
    return caricaImg('risorse/icona/favicon-192.png').then(function (icona) {
      // se il browser non permette di usare l'icona nell'immagine, la rifaccio senza
      try { return disegna(icona); } catch (e) { return disegna(null); }
    });
    function disegna(icona) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var ctx = cv.getContext('2d'), st = SPC.gioco.stato(), gr = st.grado;
      var bg = ctx.createRadialGradient(W / 2, 260, 40, W / 2, H / 2, H * 0.85);
      bg.addColorStop(0, '#2a2068'); bg.addColorStop(0.55, '#130e38'); bg.addColorStop(1, '#040210');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      // stelle (sempre le stesse)
      var seme = 7; function caso() { seme = (seme * 9301 + 49297) % 233280; return seme / 233280; }
      for (var i = 0; i < 90; i++) { ctx.globalAlpha = 0.25 + caso() * 0.6; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(caso() * W, caso() * H, 1 + caso() * 2.2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      // luna spaccata in alto a destra
      ctx.save(); ctx.translate(W - 150, 150); ctx.rotate(-0.35);
      var oro = ctx.createLinearGradient(-60, -60, 60, 60); oro.addColorStop(0, '#fff3a8'); oro.addColorStop(0.5, '#ffc933'); oro.addColorStop(1, '#e08a00');
      ctx.shadowColor = '#ffcc33'; ctx.shadowBlur = 40; ctx.fillStyle = oro;
      ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.arc(30, -12, 58, 0, 7, true); ctx.fill('evenodd');
      ctx.shadowBlur = 0; ctx.strokeStyle = '#fffbe0'; ctx.lineWidth = 4; ctx.beginPath();
      [[-12, -66], [6, -36], [-6, -10], [10, 18], [-4, 44], [4, 66]].forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.stroke(); ctx.restore();

      // testata
      ctx.textAlign = 'left';
      if (icona) { ctx.save(); pillola(ctx, 80, 80, 120, 120, 28); ctx.clip(); ctx.drawImage(icona, 80, 80, 120, 120); ctx.restore(); }
      var tg = ctx.createLinearGradient(0, 95, 0, 160); tg.addColorStop(0, '#fff3a8'); tg.addColorStop(1, '#ffb300');
      ctx.fillStyle = tg; ctx.font = '900 58px system-ui,sans-serif'; ctx.fillText('Spacca il Concorso', 226, 150);
      ctx.fillStyle = '#a9addb'; ctx.font = '600 28px system-ui,sans-serif'; ctx.fillText('ALLENATI · SIMULA · SPACCA', 228, 192);

      ctx.textAlign = 'center';
      var y = 330;
      ctx.fillStyle = '#eef0ff'; ctx.font = '800 50px system-ui,sans-serif';
      aCapo(ctx, info.titolo || '', 900).slice(0, 2).forEach(function (r) { ctx.fillText(r, W / 2, y); y += 62; });
      if (info.sottotitolo) { ctx.fillStyle = '#a9addb'; ctx.font = '500 32px system-ui,sans-serif'; ctx.fillText(info.sottotitolo, W / 2, y); y += 20; }

      // cerchio centrale
      var cy = Math.max(y + 215, 620), R = 180;
      ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.arc(W / 2, cy, R, 0, 7); ctx.stroke();
      var frazione = info.tipo === 'esito' ? Math.max(0, Math.min(1, info.punti / (info.max || 1))) : gr.perc / 100;
      var ag = ctx.createLinearGradient(W / 2 - R, cy - R, W / 2 + R, cy + R); ag.addColorStop(0, '#fff3a8'); ag.addColorStop(1, '#e08a00');
      ctx.strokeStyle = ag; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(255,190,40,.6)'; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(W / 2, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.01, frazione)); ctx.stroke();
      ctx.shadowBlur = 0; ctx.lineCap = 'butt';
      if (info.tipo === 'esito') {
        ctx.fillStyle = '#fff3a8'; ctx.font = '900 140px system-ui,sans-serif'; ctx.fillText(numIt(info.punti), W / 2, cy + 40);
        ctx.fillStyle = '#a9addb'; ctx.font = '600 40px system-ui,sans-serif'; ctx.fillText('su ' + numIt(info.max), W / 2, cy + 100);
      } else {
        ctx.font = '120px system-ui,sans-serif'; ctx.fillText(gr.icona, W / 2, cy + 10);
        ctx.fillStyle = '#fff3a8'; var fs = 56; ctx.font = '900 56px system-ui,sans-serif';
        while (fs > 30 && ctx.measureText(gr.nome).width > 2 * R - 70) { fs -= 2; ctx.font = '900 ' + fs + 'px system-ui,sans-serif'; }
        ctx.fillText(gr.nome, W / 2, cy + 90);
      }

      // tre numeri sotto
      var tre = info.tipo === 'esito'
        ? [[info.esatte, 'esatte', '#5fe0a0'], [info.errate, 'errate', '#ff6b81'], [info.omesse, 'omesse', '#a9addb']]
        : [[migliaia(st.xp), 'punti XP', '#fff3a8'], [st.nMedaglie, 'medaglie', '#8fd6ff'], [st.serieMax, 'giorni di fila', '#ffb36b']];
      var y3 = cy + R + 95;
      tre.forEach(function (x, k) {
        var cx = W / 2 + (k - 1) * 300;
        ctx.fillStyle = 'rgba(255,255,255,.06)'; pillola(ctx, cx - 130, y3 - 70, 260, 140, 28); ctx.fill();
        ctx.fillStyle = x[2]; ctx.font = '900 56px system-ui,sans-serif'; ctx.fillText(String(x[0]), cx, y3 + 4);
        ctx.fillStyle = '#a9addb'; ctx.font = '600 28px system-ui,sans-serif'; ctx.fillText(x[1], cx, y3 + 46);
      });

      // grado (solo sulla cartolina dell'esito)
      var yc = y3 + 130;
      if (info.tipo === 'esito') {
        ctx.fillStyle = '#cfd6ff'; ctx.font = '600 32px system-ui,sans-serif';
        ctx.fillText(gr.icona + ' Grado: ' + gr.nome + ' · ' + migliaia(st.xp) + ' XP', W / 2, yc); yc += 30;
      }
      // invito
      var yb = Math.min(Math.max(yc + 60, H - 250), H - 190);
      var bt = ctx.createLinearGradient(0, yb - 60, 0, yb + 40); bt.addColorStop(0, '#ffc933'); bt.addColorStop(1, '#e08a00');
      ctx.fillStyle = bt; pillola(ctx, 110, yb - 62, W - 220, 108, 54); ctx.fill();
      ctx.fillStyle = '#2a1700'; ctx.font = '900 52px system-ui,sans-serif'; ctx.fillText(info.tipo === 'esito' ? 'RIESCI A BATTERMI?' : 'RIESCI A SUPERARMI?', W / 2, yb + 10);
      ctx.fillStyle = '#eef0ff'; ctx.font = '600 32px system-ui,sans-serif';
      ctx.fillText('Scarica gratis «Spacca il Concorso» su Google Play', W / 2, yb + 105);
      ctx.fillStyle = '#7d82b8'; ctx.font = '500 26px system-ui,sans-serif'; ctx.fillText('SPACCALUNA Software', W / 2, H - 36);
      return cv.toDataURL('image/png');
    }
  };

  SPC.gioco.testoSfida = function (info) {
    var gr = SPC.gioco.grado(), t;
    if (info.tipo === 'esito') {
      t = 'Ho fatto ' + numIt(info.punti) + ' su ' + numIt(info.max) + (info.sim ? ' nella simulazione «' : ' nell\'allenamento «') + info.titolo + '» su Spacca il Concorso 💪 Riesci a battermi?';
    } else {
      t = 'Sono «' + gr.nome + '» su Spacca il Concorso con ' + migliaia(SPC.gioco.stato().xp) + ' punti 🎖️ Riesci a superarmi?';
    }
    return t + '\nScaricala gratis: ' + linkStore();
  };

  function annullato(e) { return /cancel|annull|abort/i.test(String((e && (e.message || e.errorMessage)) || e)); }
  function plugin(nome) {
    var C = g.Capacitor;
    if (!C || !(C.isNativePlatform ? C.isNativePlatform() : C.isNative)) return null;
    if (C.isPluginAvailable && !C.isPluginAvailable(nome)) return null;
    return (C.Plugins && C.Plugins[nome]) || (C.registerPlugin ? C.registerPlugin(nome) : null);
  }

  /* Condivide cartolina + testo. Risponde con:
     'ok' | 'annullato' | { manuale: true, img, testo } (quando bisogna mostrare l'immagine e far copiare il testo) */
  SPC.gioco.condividi = function (info) {
    var testo = SPC.gioco.testoSfida(info), titolo = 'Sfida su Spacca il Concorso';
    return SPC.gioco.cartolina(info).then(function (img) {
      var Share = plugin('Share'), Fs = plugin('Filesystem');
      if (Share) {
        var soloTesto = function () {
          return Share.share({ title: titolo, text: testo, dialogTitle: 'Sfida un amico' }).then(function () { return 'ok'; },
            function (e) { return annullato(e) ? 'annullato' : { manuale: true, img: img, testo: testo }; });
        };
        if (!Fs) return soloTesto();
        return Fs.writeFile({ path: 'sfida-spacca-il-concorso.png', data: img.split(',')[1], directory: 'CACHE' }).then(function (w) {
          return Share.share({ title: titolo, text: testo, files: [w.uri], dialogTitle: 'Sfida un amico' }).then(function () { return 'ok'; },
            function (e) { return annullato(e) ? 'annullato' : soloTesto(); });
        }, soloTesto);
      }
      // browser: Web Share con l'immagine, se c'è
      if (navigator.share) {
        return fetch(img).then(function (r) { return r.blob(); }).then(function (b) {
          var f = typeof File === 'function' ? new File([b], 'sfida-spacca-il-concorso.png', { type: 'image/png' }) : null;
          var dati = f && navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], text: testo, title: titolo } : { text: testo, title: titolo };
          return navigator.share(dati).then(function () { return 'ok'; });
        }).catch(function (e) { return annullato(e) ? 'annullato' : { manuale: true, img: img, testo: testo }; });
      }
      return { manuale: true, img: img, testo: testo };
    });
  };
})(window);
