/* Logo d'apertura SPACCALUNA (canvas + audio). © 2026 SPACCALUNA Software */
(function (global) {
  'use strict';
  var DURATION = 4.2;
  var CRACK = [[-8,-64],[6,-40],[-5,-20],[9,0],[-6,22],[7,42],[-3,64]];
  function ease(x){ return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3); }
  function moonPath(ctx, r, ix, iy, ir){
    ctx.beginPath(); ctx.arc(0,0,r,0,7); ctx.clip();
    ctx.beginPath(); ctx.rect(-120,-120,240,240); ctx.arc(ix,iy,ir,0,7); ctx.fill('evenodd');
  }
  function drawFrame(ctx, W, H, T, opts){
    var withBg = !opts || opts.background !== false;
    if (withBg){
      var bgg = ctx.createRadialGradient(W/2, H/2, 20, W/2, H/2, Math.max(W,H)*0.85);
      bgg.addColorStop(0,'#1b1546'); bgg.addColorStop(1,'#040210');
      ctx.fillStyle = bgg; ctx.fillRect(0,0,W,H);
    }
    var s = Math.min(W/456, H/360, 1.8), cx = 228, cy = 140;
    ctx.save();
    ctx.translate(W/2, H/2); ctx.scale(s, s); ctx.translate(-228, -180);
    var grow = ease(T/0.9), sp = ease((T-1.6)/0.9),
        fade = 1 - Math.min(1, Math.max(0, (T-1.7)/1.1));
    var gold = ctx.createLinearGradient(-40,-50,40,50);
    gold.addColorStop(0,'#fff3a8'); gold.addColorStop(0.5,'#ffc933'); gold.addColorStop(1,'#e08a00');
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(-0.35); ctx.scale(0.7+0.3*grow, 0.7+0.3*grow);
    ctx.shadowColor = '#ffcc33';
    ctx.shadowBlur = 26*grow*(T<1.6 ? 1 : fade);
    if (T < 1.6){
      var sh = T>0.9 ? Math.sin(T*90)*1.6*Math.min(1,(T-0.9)/0.3) : 0;
      ctx.save(); ctx.translate(sh,0); ctx.globalAlpha = grow; ctx.fillStyle = gold;
      moonPath(ctx,46,20,-8,38); ctx.restore();
      var n = Math.min(CRACK.length-1, Math.max(0,(T-0.9)/0.6*(CRACK.length-1)));
      if (n > 0){
        ctx.save(); ctx.translate(sh,0);
        ctx.shadowBlur = 14; ctx.shadowColor = '#fff';
        ctx.strokeStyle = '#fffbe0'; ctx.lineWidth = 2.4; ctx.lineJoin = 'miter';
        ctx.beginPath(); ctx.moveTo(CRACK[0][0], CRACK[0][1]);
        for (var i=1; i<=Math.floor(n); i++) ctx.lineTo(CRACK[i][0], CRACK[i][1]);
        if (n < CRACK.length-1){
          var f = n % 1, a = CRACK[Math.floor(n)], b = CRACK[Math.floor(n)+1];
          ctx.lineTo(a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f);
        }
        ctx.stroke(); ctx.restore();
      }
    } else if (fade > 0){
      ctx.globalAlpha = fade; ctx.fillStyle = gold;
      for (var k=0; k<2; k++){
        var sd = k ? 1 : -1;
        ctx.save();
        ctx.translate(sd*(sp*34), sp*8*sd); ctx.rotate(sd*sp*0.5);
        ctx.beginPath(); ctx.moveTo(CRACK[0][0], CRACK[0][1]);
        for (var c=0; c<CRACK.length; c++) ctx.lineTo(CRACK[c][0], CRACK[c][1]);
        ctx.lineTo(sd*140, 70); ctx.lineTo(sd*140, -70); ctx.closePath(); ctx.clip();
        moonPath(ctx,46,20,-8,38);
        ctx.restore();
      }
    }
    ctx.restore();
    if (T > 1.6 && T < 3.2){
      ctx.save(); ctx.translate(cx, cy);
      ctx.fillStyle = '#ffd34d'; ctx.shadowColor = '#ffcc33'; ctx.shadowBlur = 10;
      for (var j=0; j<12; j++){
        var an = j*2.399+0.5, v = 50+(j*37%60), d = v*sp*1.4;
        var y = d*Math.sin(an)+sp*sp*40, x = d*Math.cos(an), sz = 3+(j%3)*1.6;
        ctx.globalAlpha = Math.max(0, fade+0.15);
        ctx.save(); ctx.translate(x,y); ctx.rotate(an*3+T*4);
        ctx.beginPath(); ctx.moveTo(0,-sz); ctx.lineTo(sz*0.8,sz*0.7); ctx.lineTo(-sz*0.8,sz*0.7);
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
      ctx.restore();
    }
    var ta = ease((T-1.9)/0.8);
    if (ta > 0){
      ctx.save(); ctx.globalAlpha = ta; ctx.textAlign = 'center';
      ctx.translate(0,(1-ta)*10);
      var tg = ctx.createLinearGradient(0,205,0,245);
      tg.addColorStop(0,'#fff3a8'); tg.addColorStop(1,'#ffb300');
      ctx.fillStyle = tg; ctx.shadowColor = 'rgba(255,190,40,.55)'; ctx.shadowBlur = 14;
      ctx.font = '900 36px system-ui,sans-serif';
      try { ctx.letterSpacing = '3px'; } catch(e){}
      ctx.fillText('SPACCALUNA', 228, 238);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#cfd6ff'; ctx.font = '300 22px system-ui,sans-serif';
      try { ctx.letterSpacing = '8px'; } catch(e){}
      ctx.fillText((opts && opts.sub) || 'Games', 232, 270);
      try { ctx.letterSpacing = '0px'; } catch(e){}
      ctx.restore();
    }
    ctx.restore();
    if (T > 1.5 && T < 1.9){
      ctx.fillStyle = 'rgba(255,255,240,' + (0.9*(1-(T-1.5)/0.4)).toFixed(3) + ')';
      ctx.fillRect(0,0,W,H);
    }
    ctx.textAlign = 'left'; ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  function play(options){
    var o = options || {};
    var cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:' +
                       (o.z || 9999) + ';background:#040210;touch-action:none';
    var ctx = cv.getContext('2d'), dpr = 1, W = 0, H = 0;
    function size(){
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.floor(W*dpr); cv.height = Math.floor(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    size();
    document.body.appendChild(cv);
    var t0 = 0, done = false;
    function finish(){
      if (done) return; done = true;
      window.removeEventListener('resize', size);
      window.removeEventListener('keydown', skip, true);
      cv.style.transition = 'opacity .25s'; cv.style.opacity = '0';
      setTimeout(function(){
        if (cv.parentNode) cv.parentNode.removeChild(cv);
        if (typeof o.onEnd === 'function') o.onEnd();
      }, 250);
    }
    function skip(e){ if (e && e.preventDefault) e.preventDefault(); finish(); }
    if (o.skippable !== false){
      cv.addEventListener('click', skip);
      cv.addEventListener('touchstart', skip, {passive:true});
      window.addEventListener('keydown', skip, true);
    }
    window.addEventListener('resize', size);
    requestAnimationFrame(function frame(ts){
      if (!t0) t0 = ts;
      var T = (ts-t0)/1000;
      if (done) return;
      drawFrame(ctx, W, H, T, {background: o.background !== false, sub: o.sub});
      if (T >= DURATION) { finish(); return; }
      requestAnimationFrame(frame);
    });
    return { skip: finish };
  }
  global.SpaccalunaLogo = { DURATION: DURATION, CRACK: CRACK, drawFrame: drawFrame, play: play };
})(typeof window !== 'undefined' ? window : this);

/* ===== Audio del logo SPACCALUNA (sintetizzato, nessun file esterno) =====
   Il logo parte sempre da solo. Il suono parte insieme al logo dove il dispositivo lo permette
   (per esempio nell'app Android); nel browser, che blocca l'audio prima di un tocco, il logo resta muto. */
(function (global) {
  'use strict';
  var L = global.SpaccalunaLogo;
  if (!L || L.__audio) return;
  L.__audio = true;
  var AC = global.AudioContext || global.webkitAudioContext;
  var BASE = L.DURATION || 4.2, LATE = 3.2;
  var ac = null, cur = null, enabled = true;
  try { enabled = global.localStorage.getItem('spaccaluna-audio') !== 'off'; } catch (e) {}

  function getCtx(){ if (!ac && AC) { try { ac = new AC(); } catch (e) { ac = null; } } return ac; }
  function resumeCtx(){
    var c = getCtx(); if (!c || c.state === 'running') return;
    try { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }

  var run = { live: false, sounding: false, skipped: false, lastTry: 0 };
  function newRun(){ stopSound(0.05); run = { live: true, sounding: false, skipped: false, lastTry: 0 }; }
  ['pointerdown','touchstart','mousedown','keydown'].forEach(function (ev) {
    global.addEventListener(ev, function () { if (run.live && !run.sounding) run.skipped = true; }, true);
  });
  function tick(T){
    if (!enabled || !run.live || run.sounding || run.skipped || T > LATE) return;
    var c = getCtx(); if (!c) return;
    if (c.state === 'running') { run.sounding = true; startSound(T); return; }
    var now = Date.now();
    if (now - run.lastTry > 400) { run.lastTry = now; resumeCtx(); }
  }

  function getNoise(c){
    if (c.__spNoise) return c.__spNoise;
    var n = Math.floor(c.sampleRate*2), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random()*2 - 1;
    c.__spNoise = b; return b;
  }
  function schedule(c, out, t0, from){
    var nodes = [];
    function ok(T){ return T >= from - 0.02; }
    function at(T){ return t0 + T; }
    function osc(type, f){ var o = c.createOscillator(); o.type = type; o.frequency.value = f; nodes.push(o); return o; }
    function gain(v){ var g = c.createGain(); g.gain.value = v; return g; }
    function noiseSrc(){ var s = c.createBufferSource(); s.buffer = getNoise(c); nodes.push(s); return s; }
    function ping(T, f, amp, dec, dest){
      var o = osc('sine', f), g = gain(0);
      g.gain.setValueAtTime(0.0001, at(T)); g.gain.exponentialRampToValueAtTime(amp, at(T + 0.006));
      g.gain.exponentialRampToValueAtTime(0.0001, at(T + dec));
      o.connect(g); g.connect(dest || out); o.start(at(T)); o.stop(at(T + dec + 0.05));
    }
    if (ok(0)) {
      var g1 = gain(0); g1.connect(out);
      g1.gain.setValueAtTime(0, at(0)); g1.gain.linearRampToValueAtTime(0.12, at(0.85));
      g1.gain.setValueAtTime(0.12, at(1.35)); g1.gain.exponentialRampToValueAtTime(0.0001, at(1.58));
      [[196, 'sine', 0, 1], [196, 'triangle', 7, 0.7], [293.66, 'sine', -4, 0.35]].forEach(function (v) {
        var o = osc(v[1], v[0]), gv = gain(v[3]); o.detune.value = v[2];
        o.frequency.setValueAtTime(v[0], at(0)); o.frequency.exponentialRampToValueAtTime(v[0]*2, at(0.9));
        o.connect(gv); gv.connect(g1); o.start(at(0)); o.stop(at(1.62));
      });
      var ns = noiseSrc(); ns.loop = true;
      var bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 9;
      bp.frequency.setValueAtTime(3000, at(0)); bp.frequency.exponentialRampToValueAtTime(9000, at(0.9));
      var gn = gain(0); gn.gain.setValueAtTime(0, at(0)); gn.gain.linearRampToValueAtTime(0.06, at(0.8));
      gn.gain.exponentialRampToValueAtTime(0.0001, at(1.5));
      ns.connect(bp); bp.connect(gn); gn.connect(out); ns.start(at(0)); ns.stop(at(1.6));
    }
    for (var i = 0; i < 6; i++) {
      var T = 0.9 + i*0.1 + (i % 2 ? 0.012 : 0); if (!ok(T)) continue;
      var s = noiseSrc(), hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1500 + i*250;
      var gc = gain(0), pk = 0.2 + i*0.05;
      gc.gain.setValueAtTime(pk, at(T)); gc.gain.exponentialRampToValueAtTime(0.0001, at(T + 0.06));
      s.connect(hp); hp.connect(gc); gc.connect(out); s.start(at(T), Math.random()*1.5, 0.08);
      var tk = osc('square', 1800 - i*120), gt = gain(0);
      gt.gain.setValueAtTime(0.04, at(T)); gt.gain.exponentialRampToValueAtTime(0.0001, at(T + 0.03));
      tk.connect(gt); gt.connect(out); tk.start(at(T)); tk.stop(at(T + 0.05));
    }
    if (ok(0.9)) {
      var r = osc('sine', 62), lfo = osc('sine', 14.3), lg = gain(0.5), trem = gain(0.5), rg = gain(0);
      rg.gain.setValueAtTime(0.0001, at(0.9)); rg.gain.exponentialRampToValueAtTime(0.22, at(1.45));
      rg.gain.exponentialRampToValueAtTime(0.0001, at(1.56));
      lfo.connect(lg); lg.connect(trem.gain); r.connect(trem); trem.connect(rg); rg.connect(out);
      r.start(at(0.9)); lfo.start(at(0.9)); r.stop(at(1.6)); lfo.stop(at(1.6));
    }
    if (ok(1.5)) {
      var b = noiseSrc(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
      lp.frequency.setValueAtTime(9000, at(1.5)); lp.frequency.exponentialRampToValueAtTime(250, at(2.4));
      var bg = gain(0); bg.gain.setValueAtTime(0.0001, at(1.49)); bg.gain.exponentialRampToValueAtTime(0.5, at(1.505));
      bg.gain.exponentialRampToValueAtTime(0.0001, at(2.7));
      b.connect(lp); lp.connect(bg); bg.connect(out); b.start(at(1.49)); b.stop(at(2.8));
      var k = osc('sine', 140), kg = gain(0);
      k.frequency.setValueAtTime(140, at(1.5)); k.frequency.exponentialRampToValueAtTime(38, at(1.95));
      kg.gain.setValueAtTime(0.0001, at(1.49)); kg.gain.exponentialRampToValueAtTime(0.75, at(1.505));
      kg.gain.exponentialRampToValueAtTime(0.0001, at(2.3));
      k.connect(kg); kg.connect(out); k.start(at(1.49)); k.stop(at(2.35));
    }
    var penta = [1568, 1760, 2093, 2349, 2637, 3136];
    for (var j = 0; j < 12; j++) {
      var Tj = 1.62 + j*0.07 + ((j*37) % 60)/1500; if (!ok(Tj)) continue;
      var dest = out;
      if (c.createStereoPanner) { var pn = c.createStereoPanner(); pn.pan.value = Math.max(-0.8, Math.min(0.8, Math.cos(j*2.399 + 0.5))); pn.connect(out); dest = pn; }
      ping(Tj, penta[(j*5) % 6] * (j % 4 === 3 ? 0.5 : 1), 0.07*(1 - j/16), 0.45, dest);
    }
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, n) {
      var Tn = 1.9 + n*0.075; if (!ok(Tn)) return;
      ping(Tn, f, 0.1, 2.4); ping(Tn, f*2.756, 0.03, 0.7); ping(Tn, f*5.404, 0.012, 0.35);
    });
    if (ok(1.95)) {
      var lpf = c.createBiquadFilter(); lpf.type = 'lowpass'; lpf.frequency.value = 1600;
      var pg = gain(0); pg.gain.setValueAtTime(0.0001, at(1.95)); pg.gain.exponentialRampToValueAtTime(0.055, at(2.6));
      pg.gain.setValueAtTime(0.055, at(3.4)); pg.gain.exponentialRampToValueAtTime(0.0001, at(4.2));
      lpf.connect(pg); pg.connect(out);
      [261.63, 392, 523.25, 659.25].forEach(function (f, q) {
        var o = osc('triangle', f); o.detune.value = q % 2 ? 6 : -6; o.connect(lpf); o.start(at(1.95)); o.stop(at(4.25));
      });
    }
    return nodes;
  }

  function startSound(from){
    stopSound(0.05);
    if (!enabled) return;
    var c = getCtx(); if (!c) return;
    if (c.state !== 'running') { try { c.resume(); } catch (e) {} }
    from = Math.max(0, from || 0);
    if (from > BASE) return;
    var m = c.createGain(); m.gain.value = 0.85;
    var comp = c.createDynamicsCompressor ? c.createDynamicsCompressor() : null;
    if (comp) { m.connect(comp); comp.connect(c.destination); } else m.connect(c.destination);
    var r = { m: m, comp: comp, nodes: schedule(c, m, c.currentTime + 0.03 - from, from) };
    cur = r;
    setTimeout(function () { if (cur === r) stopSound(0.05); }, (BASE - from + 0.6)*1000);
  }
  function stopSound(fade){
    var r = cur; cur = null; if (!r || !ac) return;
    var f = fade == null ? 0.25 : fade, now = ac.currentTime;
    try { r.m.gain.cancelScheduledValues(now); r.m.gain.setValueAtTime(r.m.gain.value, now); r.m.gain.linearRampToValueAtTime(0, now + f); } catch (e) {}
    setTimeout(function () {
      r.nodes.forEach(function (n) { try { n.stop(); } catch (e) {} });
      try { r.m.disconnect(); if (r.comp) r.comp.disconnect(); } catch (e) {}
    }, f*1000 + 120);
  }

  var origDraw = L.drawFrame, origPlay = L.play;
  var B = { lastT: 0, lastCall: 0, wd: 0 };
  L.drawFrame = function (c, W, H, T, opts){
    var now = Date.now();
    if (!run.live || T < B.lastT - 0.05 || now - B.lastCall > 600) newRun();
    B.lastT = T; B.lastCall = now;
    clearTimeout(B.wd);
    B.wd = setTimeout(function () { run.live = false; stopSound(0.3); }, 250);
    tick(T);
    return origDraw.call(L, c, W, H, T, opts);
  };
  L.play = function (options){
    var o = options || {}, o2 = {}, k, t0 = Date.now();
    for (k in o) o2[k] = o[k];
    o2.onEnd = function () { run.live = false; stopSound(0.35); if (typeof o.onEnd === 'function') o.onEnd(); };
    newRun();
    var h = origPlay.call(L, o2);
    (function poll(){ if (!run.live || run.sounding) return; tick((Date.now() - t0)/1000); requestAnimationFrame(poll); })();
    return h;
  };
  L.setAudio = function (on){
    enabled = !!on; if (!enabled) stopSound(0.1);
    try { global.localStorage.setItem('spaccaluna-audio', enabled ? 'on' : 'off'); } catch (e) {}
  };
  L.audioOn = function (){ return enabled; };
  L.audioState = function (){ return ac ? ac.state : 'none'; };
})(typeof window !== 'undefined' ? window : this);
