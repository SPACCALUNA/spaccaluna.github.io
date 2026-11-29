/* © 2026 SPACCALUNA Games - Scacchi Lunari. Tutti i diritti riservati.
   Motore di gioco: regole complete degli scacchi + avversario CPU (alfa-beta). */
function engineFactory(){
  'use strict';
  var VAL = { p:100, n:320, b:330, r:500, q:900, k:0 };
  var PST = {
    p:[0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5,
       0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
    n:[-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30,
       -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
    b:[-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10,
       -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
    r:[0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5,
       -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
    q:[-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5,
       0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
    k:[-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30,
       -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
    ke:[-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30, -30,-10,30,40,40,30,-10,-30,
       -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30, -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50]
  };
  var KN = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  var KG = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  var DIAG = [[-1,-1],[-1,1],[1,-1],[1,1]], ORTH = [[-1,0],[1,0],[0,-1],[0,1]], ALL = DIAG.concat(ORTH);
  // diritti di arrocco: 1=K 2=Q 4=k 8=q
  var CR = []; for (var z=0; z<64; z++) CR[z] = 15;
  CR[60]=12; CR[63]=14; CR[56]=13; CR[4]=3; CR[7]=11; CR[0]=7;

  function isW(p){ return p < 'a'; }
  function sqIdx(s){ return (8 - +s[1])*8 + (s.charCodeAt(0) - 97); }
  function sqName(i){ return String.fromCharCode(97 + (i & 7)) + (8 - (i >> 3)); }

  function fromFEN(f){
    var parts = f.trim().split(/\s+/), b = [], rows = parts[0].split('/');
    for (var r=0; r<8; r++) for (var j=0; j<rows[r].length; j++){
      var ch = rows[r][j];
      if (/\d/.test(ch)) for (var k=0; k<+ch; k++) b.push(''); else b.push(ch);
    }
    var cs = parts[2] || '-', c = 0;
    if (cs.indexOf('K')>=0) c|=1; if (cs.indexOf('Q')>=0) c|=2; if (cs.indexOf('k')>=0) c|=4; if (cs.indexOf('q')>=0) c|=8;
    return { b:b, turn:parts[1]||'w', c:c, ep:(parts[3] && parts[3]!=='-') ? sqIdx(parts[3]) : -1,
             half:+(parts[4]||0), full:+(parts[5]||1) };
  }
  function newPos(){ return fromFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'); }
  function clonePos(p){ return { b:p.b.slice(), turn:p.turn, c:p.c, ep:p.ep, half:p.half, full:p.full }; }
  function key(p){ return p.b.join(',') + p.turn + p.c + p.ep; }

  function attacked(b, sq, by){
    var r = sq >> 3, c = sq & 7, i, rr, cc, p, d, W = by === 'w';
    var pr = W ? r+1 : r-1, pp = W ? 'P' : 'p';
    if (pr >= 0 && pr < 8){
      if (c > 0 && b[pr*8+c-1] === pp) return true;
      if (c < 7 && b[pr*8+c+1] === pp) return true;
    }
    var n = W?'N':'n', k = W?'K':'k', bb = W?'B':'b', rk = W?'R':'r', q = W?'Q':'q';
    for (i=0; i<8; i++){ rr=r+KN[i][0]; cc=c+KN[i][1]; if (rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===n) return true; }
    for (i=0; i<8; i++){ rr=r+KG[i][0]; cc=c+KG[i][1]; if (rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===k) return true; }
    for (i=0; i<4; i++){
      d = DIAG[i]; rr=r+d[0]; cc=c+d[1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8){ p=b[rr*8+cc]; if (p){ if (p===bb||p===q) return true; break; } rr+=d[0]; cc+=d[1]; }
      d = ORTH[i]; rr=r+d[0]; cc=c+d[1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8){ p=b[rr*8+cc]; if (p){ if (p===rk||p===q) return true; break; } rr+=d[0]; cc+=d[1]; }
    }
    return false;
  }
  function inCheck(pos, side){
    var ks = pos.b.indexOf(side === 'w' ? 'K' : 'k');
    return ks >= 0 && attacked(pos.b, ks, side === 'w' ? 'b' : 'w');
  }

  function gen(pos, caps){
    var b = pos.b, W = pos.turn === 'w', ms = [], i, p, r, c, t, d, rr, cc, lp, j;
    function add(f, t, fl, pr){ ms.push({ f:f, t:t, p:b[f], x:b[t], fl:fl||0, pr:pr||'' }); }
    function promos(f, t){ var L = W ? ['Q','R','B','N'] : ['q','r','b','n']; for (var k=0;k<4;k++) add(f, t, 0, L[k]); }
    for (i=0; i<64; i++){
      p = b[i]; if (!p || isW(p) !== W) continue;
      r = i >> 3; c = i & 7; lp = p.toLowerCase();
      if (lp === 'p'){
        var dir = W ? -1 : 1, start = W ? 6 : 1, last = W ? 0 : 7, nr = r + dir, f1 = nr*8 + c;
        if (nr < 0 || nr > 7) continue;
        if (!b[f1]){
          if (nr === last) promos(i, f1);
          else if (!caps){ add(i, f1); if (r === start && !b[f1 + dir*8]) add(i, f1 + dir*8, 2); }
        }
        for (d=-1; d<=1; d+=2){
          cc = c + d; if (cc < 0 || cc > 7) continue; t = nr*8 + cc;
          if (b[t] && isW(b[t]) !== W){ if (nr === last) promos(i, t); else add(i, t); }
          else if (t === pos.ep) add(i, t, 1);
        }
      } else if (lp === 'n' || lp === 'k'){
        var D = lp === 'n' ? KN : KG;
        for (j=0; j<8; j++){
          rr = r + D[j][0]; cc = c + D[j][1]; if (rr<0||rr>7||cc<0||cc>7) continue;
          t = rr*8 + cc;
          if (!b[t]){ if (!caps) add(i, t); } else if (isW(b[t]) !== W) add(i, t);
        }
        if (lp === 'k' && !caps){
          var o = W ? 'b' : 'w';
          if (W && i === 60){
            if ((pos.c&1) && !b[61] && !b[62] && b[63]==='R' && !attacked(b,60,o) && !attacked(b,61,o) && !attacked(b,62,o)) add(60,62,3);
            if ((pos.c&2) && !b[59] && !b[58] && !b[57] && b[56]==='R' && !attacked(b,60,o) && !attacked(b,59,o) && !attacked(b,58,o)) add(60,58,4);
          } else if (!W && i === 4){
            if ((pos.c&4) && !b[5] && !b[6] && b[7]==='r' && !attacked(b,4,o) && !attacked(b,5,o) && !attacked(b,6,o)) add(4,6,3);
            if ((pos.c&8) && !b[3] && !b[2] && !b[1] && b[0]==='r' && !attacked(b,4,o) && !attacked(b,3,o) && !attacked(b,2,o)) add(4,2,4);
          }
        }
      } else {
        var DS = lp === 'b' ? DIAG : lp === 'r' ? ORTH : ALL;
        for (j=0; j<DS.length; j++){
          d = DS[j]; rr = r + d[0]; cc = c + d[1];
          while (rr>=0&&rr<8&&cc>=0&&cc<8){
            t = rr*8 + cc;
            if (!b[t]){ if (!caps) add(i, t); }
            else { if (isW(b[t]) !== W) add(i, t); break; }
            rr += d[0]; cc += d[1];
          }
        }
      }
    }
    return ms;
  }

  function make(pos, m){
    var b = pos.b, u = { c:pos.c, ep:pos.ep, half:pos.half };
    b[m.t] = m.pr || m.p; b[m.f] = '';
    if (m.fl === 1){ u.epc = m.t + (m.p === 'P' ? 8 : -8); b[u.epc] = ''; }
    else if (m.fl === 3){ b[m.t-1] = b[m.t+1]; b[m.t+1] = ''; }
    else if (m.fl === 4){ b[m.t+1] = b[m.t-2]; b[m.t-2] = ''; }
    pos.ep = m.fl === 2 ? (m.f + m.t) / 2 : -1;
    pos.half = (m.p === 'P' || m.p === 'p' || m.x) ? 0 : pos.half + 1;
    pos.c &= CR[m.f] & CR[m.t];
    if (pos.turn === 'b') pos.full++;
    pos.turn = pos.turn === 'w' ? 'b' : 'w';
    return u;
  }
  function unmake(pos, m, u){
    var b = pos.b;
    pos.turn = pos.turn === 'w' ? 'b' : 'w';
    if (pos.turn === 'b') pos.full--;
    b[m.f] = m.p; b[m.t] = m.x;
    if (m.fl === 1) b[u.epc] = m.p === 'P' ? 'p' : 'P';
    else if (m.fl === 3){ b[m.t+1] = b[m.t-1]; b[m.t-1] = ''; }
    else if (m.fl === 4){ b[m.t-2] = b[m.t+1]; b[m.t+1] = ''; }
    pos.c = u.c; pos.ep = u.ep; pos.half = u.half;
  }
  function legal(pos){
    var ms = gen(pos, false), out = [], side = pos.turn;
    for (var i=0; i<ms.length; i++){
      var u = make(pos, ms[i]);
      if (!inCheck(pos, side)) out.push(ms[i]);
      unmake(pos, ms[i], u);
    }
    return out;
  }
  function perft(pos, d){
    if (d === 0) return 1;
    var ms = gen(pos, false), n = 0, side = pos.turn;
    for (var i=0; i<ms.length; i++){
      var u = make(pos, ms[i]);
      if (!inCheck(pos, side)) n += perft(pos, d-1);
      unmake(pos, ms[i], u);
    }
    return n;
  }

  function evaluate(pos){
    var b = pos.b, s = 0, i, p, lp, nonPawn = 0, queens = 0;
    for (i=0; i<64; i++){ p = b[i]; if (p){ lp = p.toLowerCase(); if (lp!=='p' && lp!=='k') nonPawn += VAL[lp]; if (lp==='q') queens++; } }
    var endgame = queens === 0 || nonPawn <= 2600;
    var bishopsW = 0, bishopsB = 0;
    for (i=0; i<64; i++){
      p = b[i]; if (!p) continue;
      lp = p.toLowerCase();
      var tbl = lp === 'k' && endgame ? PST.ke : PST[lp];
      if (isW(p)){ s += VAL[lp] + tbl[i]; if (lp==='b') bishopsW++; }
      else { s -= VAL[lp] + tbl[i ^ 56]; if (lp==='b') bishopsB++; }
    }
    if (bishopsW >= 2) s += 30; if (bishopsB >= 2) s -= 30;
    return pos.turn === 'w' ? s : -s;
  }

  var MATE = 100000, ABORT = {}, nodes = 0, deadline = 0;
  function score(m){ return (m.x ? 10*VAL[m.x.toLowerCase()] - VAL[m.p.toLowerCase()]/10 + 1000 : 0) + (m.pr ? VAL[m.pr.toLowerCase()] : 0); }
  function order(ms, first){
    for (var i=0; i<ms.length; i++) ms[i].s = score(ms[i]) + (first && ms[i].f===first.f && ms[i].t===first.t && ms[i].pr===first.pr ? 1e6 : 0);
    ms.sort(function(a, b){ return b.s - a.s; });
    return ms;
  }
  function qs(pos, alpha, beta, ply){
    if ((++nodes & 1023) === 0 && Date.now() > deadline) throw ABORT;
    var stand = evaluate(pos);
    if (stand >= beta) return beta;
    if (stand > alpha) alpha = stand;
    if (ply > 40) return alpha;
    var ms = order(gen(pos, true)), side = pos.turn;
    for (var i=0; i<ms.length; i++){
      var u = make(pos, ms[i]);
      if (inCheck(pos, side)){ unmake(pos, ms[i], u); continue; }
      var sc = -qs(pos, -beta, -alpha, ply+1);
      unmake(pos, ms[i], u);
      if (sc >= beta) return beta;
      if (sc > alpha) alpha = sc;
    }
    return alpha;
  }
  function negamax(pos, depth, alpha, beta, ply){
    if ((++nodes & 1023) === 0 && Date.now() > deadline) throw ABORT;
    var side = pos.turn, chk = inCheck(pos, side);
    if (chk) depth++;
    if (depth <= 0) return qs(pos, alpha, beta, ply);
    if (pos.half >= 100) return 0;
    var ms = order(gen(pos, false)), n = 0;
    for (var i=0; i<ms.length; i++){
      var u = make(pos, ms[i]);
      if (inCheck(pos, side)){ unmake(pos, ms[i], u); continue; }
      n++;
      var sc = -negamax(pos, depth-1, -beta, -alpha, ply+1);
      unmake(pos, ms[i], u);
      if (sc >= beta) return beta;
      if (sc > alpha) alpha = sc;
    }
    if (!n) return chk ? -MATE + ply : 0;
    return alpha;
  }
  // livelli: 0 facile, 1 medio, 2 difficile
  var LEVELS = [ { depth:1, time:300, noise:90 }, { depth:3, time:1200, noise:12 }, { depth:6, time:2600, noise:0 } ];
  function bestMove(pos0, level){
    var L = LEVELS[level] || LEVELS[1], pos = clonePos(pos0);
    var root = legal(pos); if (!root.length) return null;
    deadline = Date.now() + L.time; nodes = 0;
    var best = root[0], scores = null;
    for (var d=1; d<=L.depth; d++){
      try {
        order(root, best);
        var cur = [], alpha = -MATE-1, bm = null;
        for (var i=0; i<root.length; i++){
          var u = make(pos, root[i]);
          // con rumore cerchiamo a finestra piena per avere punteggi confrontabili
          var sc = -negamax(pos, d-1, -MATE-1, L.noise ? MATE+1 : -alpha, 1);
          unmake(pos, root[i], u);
          cur.push({ m:root[i], s:sc });
          if (sc > alpha){ alpha = sc; bm = root[i]; }
        }
        best = bm; scores = cur;
        if (alpha > MATE - 100) break;
      } catch(e){ if (e !== ABORT) throw e; pos = clonePos(pos0); break; }
    }
    if (L.noise && scores){
      var top = -Infinity; scores.forEach(function(x){ if (x.s > top) top = x.s; });
      var pool = scores.filter(function(x){ return x.s >= top - L.noise && x.s > -MATE + 100; });
      if (pool.length) best = pool[Math.floor(Math.random()*pool.length)].m;
    }
    return { f:best.f, t:best.t, pr:best.pr };
  }

  var LET = { k:'R', q:'D', r:'T', b:'A', n:'C', p:'' }; // notazione italiana
  function san(pos, m){
    var s, lp = m.p.toLowerCase();
    if (m.fl === 3) s = 'O-O';
    else if (m.fl === 4) s = 'O-O-O';
    else {
      s = LET[lp];
      if (lp === 'p'){ if (m.x || m.fl === 1) s = sqName(m.f)[0]; }
      else {
        var others = legal(pos).filter(function(o){ return o.p === m.p && o.t === m.t && o.f !== m.f; });
        if (others.length){
          var sameFile = others.some(function(o){ return (o.f&7) === (m.f&7); });
          var sameRank = others.some(function(o){ return (o.f>>3) === (m.f>>3); });
          if (!sameFile) s += sqName(m.f)[0]; else if (!sameRank) s += sqName(m.f)[1]; else s += sqName(m.f);
        }
      }
      if (m.x || m.fl === 1) s += 'x';
      s += sqName(m.t);
      if (m.pr) s += '=' + LET[m.pr.toLowerCase()];
    }
    var u = make(pos, m);
    if (inCheck(pos, pos.turn)) s += legal(pos).length ? '+' : '#';
    unmake(pos, m, u);
    return s;
  }
  function insufficient(pos){
    var minors = [], i, p;
    for (i=0; i<64; i++){
      p = pos.b[i]; if (!p) continue; var lp = p.toLowerCase();
      if (lp === 'k') continue;
      if (lp === 'p' || lp === 'r' || lp === 'q') return false;
      minors.push({ t:lp, sq:((i>>3)+(i&7))&1 });
    }
    if (minors.length <= 1) return true;
    return minors.every(function(m){ return m.t === 'b' && m.sq === minors[0].sq; });
  }

  return { fromFEN:fromFEN, newPos:newPos, clonePos:clonePos, key:key, legal:legal, make:make, unmake:unmake,
           inCheck:inCheck, bestMove:bestMove, san:san, insufficient:insufficient, perft:perft,
           sqName:sqName, VAL:VAL, evaluate:evaluate };
}
if (typeof module !== 'undefined') module.exports = engineFactory;
