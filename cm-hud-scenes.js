/* CM知識 HUD共通シーン（ヒヤリハット・注意点・確認クイズ・要点3つ・暗色化）
   使い方: const HX = CMHUD(ctx, 1280, 720, '防火・避難｜排煙設備'); S.push(HX.hiyari(cfg.hiyari)); … */
function CMHUD(ctx, W, H, SERIES) {
  'use strict';
  const JP = '"Noto Sans JP","Hiragino Sans","Yu Gothic UI","Meiryo",sans-serif', HF = '"Orbitron","Noto Sans JP",sans-serif';
  const F = (w, s) => `${w} ${s}px ${JP}`;
  const CY = '#39d7ff', CY2 = '#9ff4ff', AM = '#ffb547', TX = '#e4f6ff', SB = '#8fb4c9', OK = '#5dffb0', NG = '#ff5a5a', PAPER = 'rgba(8,28,46,.92)';
  const TAGC = {'ホテル': CY, '店舗': AM, '共通': OK, 'CM': '#c792ff'};
  const cl = x => Math.max(0, Math.min(1, x)), eo = x => 1 - Math.pow(1 - cl(x), 3), lerp = (a, b, k) => a + (b - a) * k;
  let ms = 7; const mr = () => (ms = (ms * 16807) % 2147483647) / 2147483647;
  const STARS = Array.from({length: 80}, () => [mr() * W, mr() * H, .4 + mr() * 1.4, mr() * 6.28, (mr() - .5) * 8, (mr() - .5) * 8]);
  let clock = 0;
  function rr(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function wrap(text, maxW, font) {
    ctx.font = font; const out = [];
    for (const para of String(text).split('\n')) {
      let line = '';
      for (const ch of para) { if (ctx.measureText(line + ch).width > maxW && line) { if ('、。）」』'.includes(ch)) { line += ch; continue; } out.push(line); line = ch; } else line += ch; }
      out.push(line);
    }
    return out;
  }
  function textBox(text, x, y, maxW, size, col, wt = 600, lh = 1.5, align = 'left') {
    const ls = wrap(text, maxW, F(wt, size)); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'top';
    ls.forEach((l, i) => ctx.fillText(l, x, y + i * size * lh)); return ls.length * size * lh;
  }
  function brackets(x, y, w, h, c = CY, L = 16) {
    ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x, y + L); ctx.lineTo(x, y); ctx.lineTo(x + L, y); ctx.moveTo(x + w - L, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - L); ctx.stroke();
  }
  function panel(x, y, w, h, c = 'rgba(57,215,255,.35)') {
    ctx.save(); ctx.fillStyle = PAPER; ctx.shadowColor = 'rgba(57,215,255,.18)'; ctx.shadowBlur = 20; rr(x, y, w, h, 4); ctx.fill(); ctx.restore();
    ctx.strokeStyle = c; ctx.lineWidth = 1.2; rr(x, y, w, h, 4); ctx.stroke();
  }
  function bg(t) {
    clock = t;
    ctx.fillStyle = '#02060d'; ctx.fillRect(0, 0, W, H);
    const rg = ctx.createRadialGradient(W * .7, H * .2, 0, W * .7, H * .2, W * .6); rg.addColorStop(0, 'rgba(57,215,255,.13)'); rg.addColorStop(1, 'rgba(57,215,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(57,215,255,.06)'; ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const [x, y, r, p, vx, vy] of STARS) { const xx = (x + vx * t + W * 9) % W, yy = (y + vy * t + H * 9) % H; ctx.fillStyle = `rgba(150,235,255,${.25 + .25 * Math.sin(t * 1.3 + p)})`; ctx.fillRect(xx, yy, r, r); }
    overlay(t);
  }
  // 全場面共通の枠（四隅のブラケット・走査線・シリーズ名）
  function overlay(t) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sx = ctx.canvas.width / W; ctx.scale(sx, sx);
    const sy = ((t || 0) * 60) % (H + 200) - 100, sg = ctx.createLinearGradient(0, sy - 60, 0, sy + 60);
    sg.addColorStop(0, 'rgba(57,215,255,0)'); sg.addColorStop(.5, 'rgba(57,215,255,.045)'); sg.addColorStop(1, 'rgba(57,215,255,0)'); ctx.fillStyle = sg; ctx.fillRect(0, sy - 60, W, 120);
    ctx.strokeStyle = 'rgba(57,215,255,.5)'; ctx.lineWidth = 2;
    [[16, 16, 1, 1], [W - 16, 16, -1, 1], [16, H - 16, 1, -1], [W - 16, H - 16, -1, -1]].forEach(([x, y, a, b]) => { ctx.beginPath(); ctx.moveTo(x, y + 28 * b); ctx.lineTo(x, y); ctx.lineTo(x + 28 * a, y); ctx.stroke(); });
    ctx.font = `600 11px ${HF}`; ctx.fillStyle = 'rgba(143,180,201,.75)'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText('CMIS ▸ ' + (SERIES || ''), W - 30, H - 26);
    ctx.restore();
  }
  // 明るい図解を暗いHUD調に反転（色相は保つ）
  let scratch = null; const canFilter = 'filter' in ctx;
  const lumCache = {}; let tiny = null;
  function isLight(key) {
    if (key in lumCache && lumCache[key].n > 2) return lumCache[key].v;
    if (!tiny) { tiny = document.createElement('canvas'); tiny.width = 16; tiny.height = 9; }
    const tc = tiny.getContext('2d', {willReadFrequently: true}); tc.drawImage(ctx.canvas, 0, 0, 16, 9);
    const d = tc.getImageData(0, 0, 16, 9).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2];
    const v = s / (d.length / 4) / 255 > .42; const c = lumCache[key] || (lumCache[key] = {n: 0, v}); c.n++; c.v = v; return v;
  }
  function darken(key) {
    if (key !== undefined && !isLight(key)) return;
    const cv = ctx.canvas; if (!scratch) { scratch = document.createElement('canvas'); }
    if (scratch.width !== cv.width) { scratch.width = cv.width; scratch.height = cv.height; }
    const s2 = scratch.getContext('2d'); s2.globalCompositeOperation = 'copy'; s2.drawImage(cv, 0, 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (canFilter) { ctx.globalCompositeOperation = 'copy'; ctx.filter = 'invert(1) hue-rotate(180deg) saturate(1.25)'; ctx.drawImage(scratch, 0, 0); ctx.filter = 'none'; }
    else { ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); }
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#9fc6dc'; ctx.fillRect(0, 0, cv.width, cv.height);   // 青みを足して背景をさらに暗く
    ctx.globalCompositeOperation = 'screen'; ctx.strokeStyle = 'rgba(57,215,255,.07)'; ctx.lineWidth = 1; const k = cv.width / W;
    for (let x = 0; x <= cv.width; x += 40 * k) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cv.height); ctx.stroke(); }
    for (let y = 0; y <= cv.height; y += 40 * k) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke(); }
    ctx.restore();
  }
  function headline(text, t, y = 64, size = 34, col = TX) {
    ctx.save(); ctx.globalAlpha = cl(t / .8); ctx.font = F(800, size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const yy = y + (1 - eo(t)) * 10; ctx.shadowColor = 'rgba(57,215,255,.6)'; ctx.shadowBlur = 12; ctx.fillStyle = col; ctx.fillText(text, W / 2, yy); ctx.shadowBlur = 0;
    const tw = ctx.measureText(text).width, lw = (tw / 2 + 40) * eo(t / 1.2);
    ctx.strokeStyle = CY; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W / 2 - lw, yy + size * .8); ctx.lineTo(W / 2 + lw, yy + size * .8); ctx.stroke();
    ctx.fillStyle = CY; ctx.fillRect(W / 2 - lw - 8, yy + size * .8 - 3, 6, 6); ctx.fillRect(W / 2 + lw + 2, yy + size * .8 - 3, 6, 6);
    ctx.restore();
  }
  function chip(text, x, y, col, a = 1, size = 16) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, size); const w = ctx.measureText(text).width + 22, h = size + 12;
    ctx.fillStyle = col; rr(x, y, w, h, 3); ctx.fill(); ctx.fillStyle = '#02121f'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x + 11, y + h / 2 + 1); ctx.restore(); return w;
  }
  // 建物のアイコン（ホテル＝高層、店舗＝商業施設の店先）
  function building(kind, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 2 / s;
    if (kind === 'store') {
      ctx.strokeStyle = AM; ctx.fillStyle = 'rgba(255,181,71,.08)'; ctx.fillRect(-170, -150, 340, 150); ctx.strokeRect(-170, -150, 340, 150);
      for (let k = 0; k < 3; k++) { const x0 = -160 + k * 110; ctx.strokeStyle = 'rgba(255,181,71,.7)'; ctx.strokeRect(x0, -120, 100, 110);
        ctx.fillStyle = k === 1 ? 'rgba(255,90,90,.35)' : 'rgba(57,215,255,.12)'; ctx.fillRect(x0 + 6, -90, 88, 74);
        for (let j = 0; j < 5; j++) { ctx.fillStyle = j % 2 ? 'rgba(255,181,71,.55)' : 'rgba(255,181,71,.25)'; ctx.fillRect(x0 + j * 20, -120, 20, 22); } }
      ctx.fillStyle = 'rgba(57,215,255,.18)'; ctx.fillRect(-190, 0, 380, 8);
      ctx.font = F(800, 16); ctx.fillStyle = AM; ctx.textAlign = 'center'; ctx.fillText('商業施設・店舗', 0, 34);
    } else {
      ctx.strokeStyle = CY; ctx.fillStyle = 'rgba(57,215,255,.07)'; ctx.fillRect(-90, -300, 180, 300); ctx.strokeRect(-90, -300, 180, 300);
      for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { const lit = (r * 7 + c * 3) % 5 !== 0, warn = r === 5 && c === 2;
        ctx.fillStyle = warn ? `rgba(255,90,90,${.5 + .4 * Math.sin(t * 6)})` : lit ? 'rgba(159,244,255,.35)' : 'rgba(57,215,255,.1)'; ctx.fillRect(-74 + c * 40, -284 + r * 30, 26, 16); }
      ctx.fillStyle = 'rgba(57,215,255,.25)'; ctx.fillRect(-130, -40, 260, 40); ctx.strokeRect(-130, -40, 260, 40);
      ctx.font = F(800, 16); ctx.fillStyle = CY2; ctx.textAlign = 'center'; ctx.fillText('ホテル', 0, 26);
    }
    ctx.restore();
  }
  function warnSign(x, y, r, t) {
    const p = .6 + .4 * Math.sin(t * 5); ctx.save(); ctx.globalAlpha = p; ctx.strokeStyle = NG; ctx.lineWidth = 4; ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * .9, y + r * .6); ctx.lineTo(x - r * .9, y + r * .6); ctx.closePath(); ctx.stroke();
    ctx.font = F(900, r * .9); ctx.fillStyle = NG; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', x, y + r * .12); ctx.restore();
    ctx.save(); ctx.globalAlpha = .25 * (1 - ((t * .8) % 1)); ctx.strokeStyle = NG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * (1.2 + ((t * .8) % 1)), 0, 7); ctx.stroke(); ctx.restore();
  }
  // ---------- 場面 ----------
  function hiyari(c) {
    const kind = c.place === 'store' ? 'store' : 'hotel';
    return {name: 'ヒヤリハット', d: 24, raw: true, draw(t) {
      bg(t); headline('ヒヤリハット：' + c.title, t);
      ctx.save(); ctx.globalAlpha = cl(t / .8); building(kind, 250, kind === 'store' ? 520 : 560, 1.15, t); ctx.restore();
      if (t > 2) warnSign(kind === 'store' ? 250 : 400, kind === 'store' ? 290 : 220, 34, t);
      chip('架空の事例', 90, 120, AM, cl((t - .5) / .6));
      c.steps.forEach(([lab, body], i) => {
        const tt = t - 2.5 - i * 3.2; if (tt <= 0) return; const a = eo(tt / .7), y = 130 + i * 150, x = 520 + (1 - a) * 30;
        ctx.save(); ctx.globalAlpha = a; const col = i === 0 ? AM : i === 1 ? NG : CY;
        panel(x, y, 680, 128, col); ctx.fillStyle = col; ctx.fillRect(x, y, 5, 128);
        ctx.font = `800 14px ${HF}`; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(String(i + 1).padStart(2, '0'), x + 22, y + 16);
        ctx.font = F(800, 20); ctx.fillText(lab, x + 60, y + 13);
        textBox(body, x + 22, y + 48, 636, 19, TX, 600, 1.45);
        if (i < c.steps.length - 1) { ctx.strokeStyle = 'rgba(57,215,255,.5)'; ctx.beginPath(); ctx.moveTo(x + 340, y + 128); ctx.lineTo(x + 340, y + 150); ctx.stroke(); }
        ctx.restore(); });
      if (c.ask) { const a = cl((t - 13) / .8); if (a > 0) { ctx.save(); ctx.globalAlpha = a; panel(90, 610, 1100, 56, AM); ctx.font = F(800, 20); ctx.fillStyle = AM; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('問いかけ ▸ ' + c.ask, 116, 638); ctx.restore(); } }
    }};
  }
  function points(c) {
    const items = c.items, n = items.length;
    return {name: c.head || 'ホテル・店舗改修での注意', d: 26, raw: true, draw(t) {
      bg(t); headline(c.head || 'ホテル・店舗改修での注意', t);
      const gap = 24, w = (1100 - gap * (n - 1)) / n, x0 = 90;
      items.forEach(([tag, title, body], i) => {
        const tt = t - 1.2 - i * 2.4; if (tt <= 0) return; const a = eo(tt / .7), x = x0 + i * (w + gap), y = 140 + (1 - a) * 24, col = TAGC[tag] || CY;
        ctx.save(); ctx.globalAlpha = a; panel(x, y, w, 470, col); brackets(x - 1, y - 1, w + 2, 472, col);
        // アイコン
        ctx.save(); ctx.translate(x + w / 2, y + 100); if (tag === '店舗') building('store', 0, 40, .42, t); else if (tag === 'ホテル') building('hotel', 0, 60, .3, t);
        else { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.stroke(); ctx.font = `800 26px ${HF}`; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tag === 'CM' ? 'CM' : '✓', 0, 2); }
        ctx.restore();
        chip(tag, x + 20, y + 186, col, 1, 15);
        const hh = textBox(title, x + 20, y + 226, w - 40, 23, TX, 800, 1.35);
        textBox(body, x + 20, y + 236 + hh, w - 40, 18, SB, 600, 1.55);
        ctx.restore(); });
    }};
  }
  function quiz(head, q, ok, reason, reveal) {
    return {name: head, d: reveal ? 12 : 12, raw: true, draw(t) {
      bg(t); headline(head, t);
      panel(110, 130, 1060, 200); chip('確認クイズ ○×', 110, 112, CY, 1, 15);
      textBox(q, 150, 168, 980, 27, TX, 700, 1.55);
      if (!reveal) {
        const k = cl(t / 8); ctx.fillStyle = 'rgba(57,215,255,.15)'; rr(240, 420, 800, 10, 5); ctx.fill(); ctx.fillStyle = AM; rr(240, 420, 800 * (1 - k), 10, 5); ctx.fill();
        ctx.font = F(800, 30); ctx.fillStyle = TX; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('○ か × か、考えてみましょう', W / 2, 500);
        ['○', '×'].forEach((m, j) => { const x = W / 2 + (j ? 1 : -1) * 260, p = .5 + .5 * Math.sin(t * 3 + j * 3); ctx.save(); ctx.globalAlpha = .35 + .3 * p; ctx.font = F(900, 90); ctx.fillStyle = j ? NG : OK; ctx.fillText(m, x, 590); ctx.restore(); });
      } else {
        const a = eo(t / .6), col = ok ? OK : NG;
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 12;
        if (ok) { ctx.beginPath(); ctx.arc(230, 500, 62 * a, 0, 7); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(180, 450); ctx.lineTo(180 + 100 * a, 450 + 100 * a); ctx.moveTo(280, 450); ctx.lineTo(280 - 100 * a, 450 + 100 * a); ctx.stroke(); }
        panel(340, 380, 830, 230, col); ctx.font = F(800, 26); ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('正解は ' + (ok ? '○' : '×'), 370, 402);
        textBox(reason, 370, 450, 770, 21, TX, 600, 1.55); ctx.restore();
      }
    }};
  }
  function summary(items, src) {
    return {name: 'まとめ', d: 22, raw: true, draw(t) {
      bg(t); headline('要点は3つ', t, 70, 38);
      items.forEach(([title, body], i) => {
        const tt = t - 1 - i * 1.8; if (tt <= 0) return; const a = eo(tt / .7), x = 110 + i * 366, y = 150 + (1 - a) * 24;
        ctx.save(); ctx.globalAlpha = a; panel(x, y, 330, 380); brackets(x - 1, y - 1, 332, 382);
        ctx.strokeStyle = CY; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 165, y + 64, 32, 0, 7); ctx.stroke();
        ctx.font = `800 28px ${HF}`; ctx.fillStyle = CY2; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), x + 165, y + 66);
        const ls = wrap(title, 290, F(800, 26)); ctx.font = F(800, 26); ctx.fillStyle = TX; ls.forEach((l, k) => ctx.fillText(l, x + 165, y + 135 + k * 34));
        const bl = wrap(body, 286, F(600, 19)); ctx.font = F(600, 19); ctx.fillStyle = SB; bl.forEach((l, k) => ctx.fillText(l, x + 165, y + 150 + ls.length * 34 + k * 30));
        ctx.restore(); });
      if (src) { ctx.save(); ctx.globalAlpha = cl((t - 6) / 1); ctx.font = F(500, 13); ctx.fillStyle = SB; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; String(src).split('\n').forEach((l, k) => ctx.fillText(l, W / 2, 580 + k * 20)); ctx.restore(); }
    }};
  }
  function title(main, sub, list) {
    return {name: 'タイトル', d: 10, raw: true, draw(t) {
      bg(t); const a = eo(t / .8);
      ctx.save(); ctx.globalAlpha = a; ctx.font = `600 13px ${HF}`; ctx.fillStyle = CY; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('CM KNOWLEDGE ▸ ' + (SERIES || ''), 90, 150);
      ctx.font = F(900, 64); ctx.fillStyle = TX; ctx.shadowColor = 'rgba(57,215,255,.7)'; ctx.shadowBlur = 18; ctx.fillText(main, 90, 230); ctx.shadowBlur = 0;
      ctx.strokeStyle = CY; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(90, 280); ctx.lineTo(90 + 380 * eo(t / 1.2), 280); ctx.stroke();
      ctx.font = F(800, 26); ctx.fillStyle = CY2; ctx.fillText(sub || '', 90, 322);
      if (list) textBox(list, 90, 380, 600, 17, SB, 600, 1.6);
      ctx.restore();
      const cx = 960, cy = 360; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(57,215,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 170, t * .4, t * .4 + 4.8); ctx.stroke();
      ctx.strokeStyle = AM; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, 150, -t * .7, -t * .7 + .9); ctx.stroke();
      for (let k = 0; k < 60; k++) { const an = k / 60 * 6.283; ctx.strokeStyle = k % 5 ? 'rgba(57,215,255,.25)' : CY; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * 120, cy + Math.sin(an) * 120); ctx.lineTo(cx + Math.cos(an) * (k % 5 ? 126 : 132), cy + Math.sin(an) * (k % 5 ? 126 : 132)); ctx.stroke(); }
      ctx.restore();
    }};
  }
  // 台本からナレーション文を作る
  function caps(c) {
    const out = {};
    if (c.hiyari) out.hiyari = c.hiyari.cap;
    if (c.points) out.points = c.points.cap;
    if (c.quiz) out.quiz = c.quiz.map(z => ['クイズです。' + z.q + '　まるか、ばつか、考えてみましょう。', (z.ok ? '正解はまるです。' : '正解はばつです。') + z.reason]);
    if (c.summary) out.summary = c.summary.cap;
    return out;
  }
  // 台本から場面の並びを作る：[ヒヤリハット], [注意点, クイズ…, まとめ]
  function build(c) {
    const head = [], tail = [], ch = caps(c), hc = [], tc = [];
    if (c.hiyari) { head.push(hiyari(c.hiyari)); hc.push(ch.hiyari); }
    if (c.points) { tail.push(points(c.points)); tc.push(ch.points); }
    (c.quiz || []).forEach((z, i) => { const hd = '確認クイズ' + '①②③'[i]; tail.push(quiz(hd, z.q, z.ok, z.reason, false), quiz(hd, z.q, z.ok, z.reason, true)); tc.push(...ch.quiz[i]); });
    if (c.summary) { tail.push(summary(c.summary.items, c.summary.src || '')); tc.push(ch.summary); }
    [[head, hc], [tail, tc]].forEach(([s, cp]) => s.forEach((x, i) => { x.d = Math.max(x.d, cp[i].length / 6.5 + 2.5); }));
    return {head, tail, headCaps: hc, tailCaps: tc};
  }
  return {bg, overlay, darken, headline, panel, hiyari, points, quiz, summary, title, build, caps, wrap};
}
if (typeof module !== 'undefined') module.exports = CMHUD;
