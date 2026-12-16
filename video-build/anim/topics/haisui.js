  // 汚水・雑排水と塩ビ管 VP・VU（排水の種類・系統・材料・勾配・区画貫通・試験）
  const P2 = '#5b6474', P3 = '#8a93a3', OSU = '#b06a2c', ZAT = '#2b7de9', AME = '#1e9e5a', TSU = '#8a93a3', PVC = '#8f9aa8', PVD = '#566273', SUB = '#4a5262', ORG = '#e09a00';
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function pipe(pts, w, col, t, o = {}) {                 // 透けた管の中を水が流れる
    poly(pts, PVD, w + 6); poly(pts, '#dfe5ec', w); if (t > 0) { poly(pts, col, w * .42); flow(pts, t, '#ffffff', o.n || Math.max(4, Math.round(polyLen(pts) / 46)), o.speed || 80, Math.max(2.5, w * .13)); } }
  function tag(s, x, y, col, t, size = 21, align = 'center') { pill(s, x, y, t, {align, bg: col, size}); }
  function cross(x, y, t, r = 22) { if (t <= 0) return; ctx.save(); ctx.globalAlpha = eo(t / .3); ctx.strokeStyle = HOT; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.restore(); }
  function ring(cx, cy, od, th, k, col) {                 // 管の切り口（縮尺 k px/mm）
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, cy, od * k / 2, 0, Math.PI * 2); ctx.arc(cx, cy, (od / 2 - th) * k, 0, Math.PI * 2, true); ctx.fill('evenodd');
    ctx.strokeStyle = PVD; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, od * k / 2, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, (od / 2 - th) * k, 0, Math.PI * 2); ctx.stroke(); }
  function toilet(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.strokeStyle = PVD; ctx.lineWidth = 3;
    rr(-46, -92, 26, 62, 5); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-22, -46); ctx.lineTo(46, -46); ctx.quadraticCurveTo(44, -12, 12, -8); ctx.lineTo(14, 0); ctx.lineTo(-18, 0); ctx.lineTo(-20, -14); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  function basin(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.strokeStyle = PVD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-44, -70); ctx.lineTo(44, -70); ctx.quadraticCurveTo(38, -38, 10, -36); ctx.lineTo(-10, -36); ctx.quadraticCurveTo(-38, -38, -44, -70); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(22, -70); ctx.lineTo(22, -92); ctx.lineTo(4, -92); ctx.lineTo(4, -84); ctx.stroke(); ctx.restore(); }
  function bath(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.strokeStyle = PVD; ctx.lineWidth = 3; rr(-66, -48, 132, 46, [4, 4, 20, 20]); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fd0ff'; ctx.fillRect(-58, -40, 116, 12); ctx.restore(); }
  function sink(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#d9dee6'; ctx.strokeStyle = PVD; ctx.lineWidth = 3; rr(-62, -78, 124, 14, 3); ctx.fill(); ctx.stroke(); rr(-40, -64, 80, 30, [0, 0, 8, 8]); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-58, -64); ctx.lineTo(-58, 0); ctx.moveTo(58, -64); ctx.lineTo(58, 0); ctx.stroke(); ctx.restore(); }
  function dH(x0, x1, y, t, l) { if (t <= 0) return; const k = eo(t / .5), xx = lerp(x0, x1, k); ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xx, y); ctx.moveTo(x0, y - 10); ctx.lineTo(x0, y + 10); ctx.moveTo(xx, y - 10); ctx.lineTo(xx, y + 10); ctx.stroke(); if (k > .8) txt(l, (x0 + x1) / 2, y - 24, 24, 900, HOT, 'center'); }
  function dV(x, y0, y1, t, l, side = 1) { if (t <= 0) return; const k = eo(t / .5), yy = lerp(y0, y1, k); ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, yy); ctx.moveTo(x - 10, y0); ctx.lineTo(x + 10, y0); ctx.moveTo(x - 10, yy); ctx.lineTo(x + 10, yy); ctx.stroke(); if (k > .8) txt(l, x + side * 18, (y0 + y1) / 2, 23, 900, HOT, side > 0 ? 'left' : 'right'); }
  function ground(y, x0 = 0, x1 = W) { ctx.fillStyle = '#cbb796'; ctx.fillRect(x0, y, x1 - x0, H - y); ctx.fillStyle = '#8f7a56'; ctx.fillRect(x0, y, x1 - x0, 6); }
  function slab(x, y, w, h = 14) { ctx.fillStyle = '#9aa0aa'; ctx.fillRect(x, y, w, h); }

  S.push({name: 'タイトル', d: 7, draw: sc.title('汚水・雑排水とVP・VU', '排水の呼び名と、塩ビ管の使い分け', '汚水 ／ 雑排水 ／ 雨水 ／ 合流・分流 ／ トラップ ／ VP・VU ／ 勾配 ／ 区画貫通', 'CM知識一覧｜設備の仕組みと更新')});

  S.push({name: '排水は全体の呼び名', d: 18, draw(t) {
    plain();
    unit(490, 140, 300, 74, '排水', t - .3, {bg: INK, color: '#fff', size: 34, line: INK});
    const C = [['汚水', 'し尿を含む水\n大便器・小便器', OSU], ['雑排水', 'し尿を含まない使った水\n洗面・浴室・厨房・洗濯', ZAT], ['雨水', '屋根・庇・駐車場に\n降った雨', AME], ['特殊な排水', '薬品など\n処理してから流す水', P2]];
    C.forEach(([a, b, c], i) => { const tt = t - 1.6 - i * 2, x = 60 + i * 295; if (tt <= 0) return; const k = eo(tt / .4);
      ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(640, 216); ctx.lineTo(640, 250); ctx.lineTo(lerp(640, x + 137, k), 250); if (k > .95) ctx.lineTo(x + 137, 290); ctx.stroke();
      if (tt > .4) { unit(x, 290, 275, 70, a, tt - .4, {bg: c, color: '#fff', size: 30, line: c}); ctx.globalAlpha = cl((tt - .7) / .3); b.split('\n').forEach((l, j) => txt(l, x + 137, 396 + j * 34, 22, 700, INK, 'center')); ctx.globalAlpha = 1; } });
    if (t > 10.5) box(150, 500, 980, 100, [['「排水」とだけ書いた図面・見積もりは、どの水か分からない', 25, 900, HOT], ['系統名（汚水・雑排水・雨水）まで書いて、はじめて比べられる', 21, 700, SUB]], t - 10.5);
    headline('[排水]は全体の呼び名。中身は分かれている', t);
  }});

  S.push({name: '汚水とは', d: 16, draw(t) {
    plain(); slab(80, 440, 620); ctx.fillStyle = '#e8edf3'; ctx.fillRect(80, 160, 620, 280);
    toilet(250, 440, 1.5);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = PVD; ctx.lineWidth = 3; rr(470, 250, 74, 130, [10, 10, 26, 26]); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#dfe9f3'; rr(482, 290, 50, 64, 18); ctx.fill();
    pipe([[244, 452], [244, 520], [640, 534], [640, 600]], 34, OSU, t - 1);
    pipe([[507, 380], [507, 528]], 20, OSU, t - 1);
    tag('大便器', 250, 205, P2, t - .6); tag('小便器', 507, 205, P2, t - .9); if (t > 2) tag('汚水管', 400, 590, OSU, t - 2);
    if (t > 3) box(760, 170, 440, 170, [['汚水', 34, 900, OSU], ['便器から出る、し尿を含む排水', 22, 800, INK], ['（建物の設備での呼び方）', 19, 700, P2]], t - 3);
    if (t > 6) box(760, 375, 440, 190, [['固形物が流れる', 25, 900, HOT], ['管は太め（大便器は75mm以上が目安）', 20, 700, SUB], ['勾配・曲がり・掃除口が大事', 20, 700, SUB], ['節水便器は洗浄水量と横引き長さも確認', 19, 700, SUB]], t - 6);
    headline('[汚水]は、便器から出る排水', t);
  }});

  S.push({name: '雑排水とは', d: 19, draw(t) {
    plain(); slab(50, 400, 1180); ctx.fillStyle = '#e8edf3'; ctx.fillRect(50, 150, 1180, 250);
    const X = [[170, '洗面', basin, 1.45], [430, '浴室', bath, 1.35], [690, '厨房', sink, 1.45], [950, '洗濯', null, 1]];
    X.forEach(([x, l, fn, s], i) => { const tt = t - .5 - i * 1.1; if (tt <= 0) return; ctx.globalAlpha = cl(tt / .3); if (fn) fn(x, 400, s); else { ctx.fillStyle = '#fff'; ctx.strokeStyle = PVD; ctx.lineWidth = 3; rr(x - 55, 288, 110, 110, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, 348, 34, 0, Math.PI * 2); ctx.stroke(); }
      ctx.globalAlpha = 1; tag(l, x, 185, i === 2 ? ORG : ZAT, tt); });
    const c = t - 5; pipe([[170, 412], [170, 462], [1120, 478], [1120, 590]], 28, ZAT, c); [430, 950].forEach(x => pipe([[x, 412], [x, 468]], 18, ZAT, c));
    pipe([[690, 412], [690, 520], [860, 524]], 20, ORG, c); if (t > 7) { unit(860, 496, 170, 62, 'グリース阻集器', t - 7, {bg: '#fff4d6', line: ORG, size: 20}); pipe([[1030, 530], [1106, 532]], 18, ZAT, c); }
    if (t > 8) box(70, 506, 560, 112, [['雑排水 ＝ し尿を含まない、使った後の水', 23, 900, ZAT], ['厨房は油が出るので、阻集器を通してから流す', 20, 800, SUB]], t - 8);
    headline('[雑排水]は、洗面・浴室・厨房・洗濯の水', t);
  }});

  S.push({name: '汚水の意味は法律で違う', d: 20, draw: sc.table('[汚水]の範囲は、決まりごとに違う', ['どこで使うか', '汚水', '雑排水（洗面・厨房など）'], [
    ['建物の設備', 'し尿を含む排水', '汚水とは別に呼ぶ'],
    ['下水道法 2条', '生活・事業から出る廃水', 'これも「汚水」に入る'],
    ['浄化槽法 2条', '条文は「し尿」', 'し尿と併せて処理する']], '下水道課の「汚水桝」には雑排水も入る。設備図の「汚水」と範囲が違うので、言葉を確かめる', [260, 380, 460])});

  S.push({name: '建物の中の系統', d: 20, draw(t) {
    plain('#dcecf5'); ground(590); const bx = 330, bw = 620;
    ctx.fillStyle = '#f2f4f7'; ctx.fillRect(bx, 170, bw, 420); for (let i = 0; i < 4; i++) slab(bx, 170 + i * 135, bw, 12);
    [305, 440].forEach(y => { toilet(440, y, .9); basin(600, y, .95); bath(740, y, .72); });
    pipe([[880, 130], [880, 628], [1180, 640]], 22, AME, t - 5.5); ctx.fillStyle = AME; ctx.beginPath(); ctx.moveTo(855, 158); ctx.lineTo(905, 158); ctx.lineTo(888, 176); ctx.lineTo(872, 176); ctx.fill();
    [305, 440].forEach(y => { pipe([[436, y + 12], [436, y + 34], [390, y + 38]], 14, OSU, t - 1); pipe([[600, y + 12], [600, y + 30], [520, y + 36]], 12, ZAT, t - 3); pipe([[740, y + 12], [740, y + 26], [600, y + 30]], 12, ZAT, t - 3); });
    pipe([[380, 320], [380, 640], [90, 652]], 24, OSU, t - 1); pipe([[514, 320], [514, 606], [90, 618]], 20, ZAT, t - 3);
    poly([[380, 318], [380, 140]], TSU, 8); poly([[514, 318], [514, 200], [380, 200]], TSU, 8);
    tag('汚水立て管', 190, 330, OSU, t - 1.4); tag('雑排水立て管', 190, 390, ZAT, t - 3.4); tag('通気管', 190, 190, TSU, t - 4.5); tag('雨水立て管', 1070, 330, AME, t - 6);
    if (t > 8) box(965, 400, 300, 150, [['雨水立て管は', 21, 900, INK], ['汚水管・通気管と', 21, 900, HOT], ['兼用も連結もしない', 21, 900, HOT], ['昭50建告1597号', 17, 700, P2]], t - 8);
    headline('建物の中は、[系統]を分けて下ろす', t);
  }});

  S.push({name: '合流と分流の2つの意味', d: 20, draw: sc.compare('[合流・分流]は、2つの場所で使う', [
    ['', '建物の中の話', ['合流：汚水と雑排水を1本にまとめる', '分流：汚水と雑排水を別の管で流す', '改修では、詰まりと臭気の広がりに関わる'], OSU],
    ['', '公共下水道の話', ['合流式：汚水と雨水を同じ管で流す', '分流式：汚水と雨水を別の管で流す', 'ここでの汚水には、雑排水も含む'], AME]], '「うちは分流です」と聞いたら、建物の中か下水道か、どちらの話かを確かめる')});

  S.push({name: '敷地から下水道へ', d: 20, draw(t) {
    plain('#dcecf5'); ground(330);
    [[40, '分流式の区域', false], [670, '合流式の区域', true]].forEach(([x, l, gou], i) => { const tt = t - .4 - i * 6; if (tt <= 0) return; ctx.save(); ctx.globalAlpha = cl(tt / .4);
      ctx.fillStyle = '#f2f4f7'; ctx.fillRect(x + 20, 180, 200, 150); ctx.fillStyle = P2; ctx.fillRect(x + 10, 168, 220, 14); tag(l, x + 400, 190, gou ? ORG : ACC, tt, 25);
      const u = tt - .6; pipe([[x + 70, 260], [x + 70, 400], [x + 290, 408]], 18, OSU, u); pipe([[x + 120, 260], [x + 120, 376], [x + 290, 400]], 14, ZAT, u); pipe([[x + 205, 182], [x + 205, gou ? 352 : 352], [x + 290, 356]], 14, AME, u);
      const mas = (mx, my, c, s) => { ctx.fillStyle = '#e8edf3'; ctx.fillRect(mx, 324, 62, my - 324); ctx.strokeStyle = P2; ctx.lineWidth = 3; ctx.strokeRect(mx, 324, 62, my - 324); ctx.fillStyle = c; ctx.fillRect(mx - 4, 316, 70, 12); };
      if (gou) { mas(x + 290, 450, P2); pipe([[x + 352, 430], [x + 470, 540]], 26, P2, u); ctx.strokeStyle = PVD; ctx.lineWidth = 8; ctx.fillStyle = '#b7a98a'; ctx.beginPath(); ctx.arc(x + 500, 556, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); txt('合流管', x + 500, 556, 21, 900, INK, 'center'); txt('公共桝', x + 321, 478, 19, 800, INK, 'center'); txt('汚水・雑排水・雨水が1本', x + 210, 560, 22, 900, INK, 'center'); }
      else { pipe([[x + 290, 356], [x + 380, 360]], 14, AME, u); mas(x + 290, 450, OSU); pipe([[x + 352, 430], [x + 420, 520]], 22, OSU, u); ctx.fillStyle = '#e8edf3'; ctx.fillRect(x + 380, 324, 56, 60); ctx.strokeStyle = P2; ctx.lineWidth = 3; ctx.strokeRect(x + 380, 324, 56, 60); ctx.fillStyle = AME; ctx.fillRect(x + 376, 316, 64, 12); pipe([[x + 436, 366], [x + 530, 420]], 18, AME, u);
        [[x + 440, 546, OSU, '汚水管'], [x + 560, 440, AME, '雨水管']].forEach(([a, b, c, n]) => { ctx.strokeStyle = PVD; ctx.lineWidth = 8; ctx.fillStyle = '#e8edf3'; ctx.beginPath(); ctx.arc(a, b, 38, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); txt(n, a, b, 19, 900, c, 'center'); }); txt('汚水桝', x + 321, 478, 19, 800, OSU, 'center'); txt('雨水桝', x + 408, 404, 18, 800, AME, 'center'); txt('汚水＋雑排水 と 雨水 を分ける', x + 200, 560, 22, 900, INK, 'center'); }
      ctx.restore(); });
    foot('その敷地がどちらの区域かは、下水道台帳と下水道課の窓口で最初に確かめる', t - 12);
    headline('外の管は、[区域の方式]に合わせる', t);
  }});

  S.push({name: '誤接続の公表事例', d: 20, draw(t) {
    plain('#dcecf5'); ground(400);
    ctx.fillStyle = '#f2f4f7'; ctx.fillRect(80, 180, 420, 220); ctx.fillStyle = P2; ctx.fillRect(70, 166, 440, 16); tag('駅舎内の店舗', 290, 205, P2, t - .3); sink(210, 400, 1.3); basin(390, 400, 1.3);
    const bad = t < 9; pipe([[210, 412], [210, 450], [390, 458]], 18, ZAT, t - 1); pipe([[390, 412], [390, 458]], 16, ZAT, t - 1);
    if (bad) pipe([[390, 458], [640, 470], [760, 470]], 18, ZAT, t - 1.6); else { pipe([[390, 458], [640, 560], [760, 568]], 18, ZAT, t - 9); }
    [[810, 470, AME, '雨水管'], [810, 572, OSU, '汚水管']].forEach(([x, y, c, n]) => { ctx.strokeStyle = PVD; ctx.lineWidth = 8; ctx.fillStyle = '#e8edf3'; ctx.beginPath(); ctx.arc(x, y, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); txt(n, x, y, 21, 900, c, 'center'); });
    if (bad) { pipe([[856, 470], [1010, 486]], 18, ZAT, t - 2.4); ctx.fillStyle = '#6db7e8'; ctx.beginPath(); ctx.moveTo(1010, 470); for (let x = 1010; x <= 1280; x += 12) ctx.lineTo(x, 474 + Math.sin(x / 20 + t * 3) * 5); ctx.lineTo(1280, 600); ctx.lineTo(1010, 600); ctx.fill(); txt('川・海へ', 1145, 530, 25, 900, '#0f3f63', 'center'); cross(600, 466, t - 3); } else check(600, 530, t - 9.4);
    if (t > 4) box(560, 165, 660, 170, [['平成30年に東京都下水道局が公表した例', 21, 800, P2], ['改良工事で、店の雑排水を雨水系統につないでいた', 24, 900, HOT], ['手洗いの排水では、平成8年からの誤接続も見つかった', 20, 700, SUB]], t - 4);
    if (t > 11) foot('つなぎ替えの前後に水を流し、出てくる桝を見て記録する', t - 11);
    headline('[誤接続]は、改修工事で起きる', t);
  }});

  S.push({name: 'トラップと封水', d: 20, draw(t) {
    plain(); basin(330, 318, 1.75);
    const tr = [[330, 258], [330, 430], [346, 462], [380, 474], [414, 462], [430, 430], [430, 360], [450, 340], [600, 346]];
    poly(tr, PVD, 54); poly(tr, '#eef3f8', 44);
    ctx.save(); ctx.beginPath(); ctx.rect(300, 366, 160, 130); ctx.clip(); poly(tr, '#3aa0ff', 42); ctx.restore();
    const g = t * 60; for (let i = 0; i < 7; i++) { const x = 590 - (g + i * 24) % 160; if (x > 440) { ctx.fillStyle = 'rgba(176,106,44,.55)'; ctx.beginPath(); ctx.arc(x, 342 + Math.sin(x / 9) * 6, 6, 0, Math.PI * 2); ctx.fill(); } }
    if (t > 1.5) { ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); [366, 452].forEach(y => { ctx.beginPath(); ctx.moveTo(210, y); ctx.lineTo(372, y); ctx.stroke(); }); ctx.setLineDash([]); arrow(230, 410, 230, 368, HOT, 4, 1); arrow(230, 410, 230, 450, HOT, 4, 1); txt('封水深', 200, 396, 22, 900, HOT, 'right'); txt('5〜10cm', 200, 426, 24, 900, HOT, 'right'); }
    if (t > 3) tag('← 臭気・虫を水で止める', 560, 290, OSU, t - 3);
    if (t > 5) box(740, 160, 460, 170, [['排水トラップ（昭50建告1597号）', 21, 900, INK], ['封水の深さは 5cm以上10cm以下', 22, 900, ACC], ['阻集器を兼ねるものは 5cm以上', 19, 700, SUB]], t - 5);
    if (t > 9) box(740, 360, 460, 200, [['二重トラップは禁止', 25, 900, HOT], ['器具にトラップがあるのに、', 20, 700, SUB], ['トラップ桝にもつなぐのが典型', 20, 700, SUB], ['空気が挟まり、流れが悪くなる', 20, 800, INK]], t - 9);
    foot('使わない客室・床排水は封水が蒸発する。休館や改修の後は、水を足して臭気を確かめる', t - 13);
    headline('臭気は、[トラップ]の水で止める', t);
  }});

  S.push({name: '厨房の排水と阻集器', d: 20, draw(t) {
    plain(); const x0 = 150, y0 = 270, w = 620, h = 250;
    ctx.fillStyle = '#c6ccd5'; ctx.fillRect(x0 - 16, y0 - 12, w + 32, h + 28); ctx.fillStyle = '#eef3f8'; ctx.fillRect(x0, y0, w, h);
    ctx.fillStyle = '#9fc8ea'; ctx.fillRect(x0, y0 + 60, w, h - 60);
    const oil = 10 + 26 * cl((t - 2) / 9); ctx.fillStyle = '#f0b93c'; ctx.fillRect(x0 + 150, y0 + 60 - oil * .2, 260, oil);
    ctx.fillStyle = '#8a6d4b'; ctx.beginPath(); ctx.moveTo(x0, y0 + h); ctx.lineTo(x0 + 420, y0 + h); ctx.quadraticCurveTo(x0 + 200, y0 + h - 20 - 22 * cl((t - 2) / 9), x0, y0 + h - 18); ctx.fill();
    ctx.fillStyle = P2; ctx.fillRect(x0 + 140, y0 + 30, 10, h - 90); ctx.fillRect(x0 + 410, y0 + 30, 10, h - 80); ctx.strokeStyle = P2; ctx.lineWidth = 3; ctx.strokeRect(x0 + 18, y0 + 34, 104, 74); for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x0 + 18 + i * 17, y0 + 34); ctx.lineTo(x0 + 18 + i * 17, y0 + 108); ctx.stroke(); }
    pipe([[60, 290], [x0 + 60, 296]], 24, ORG, t - .3); poly([[x0 + 500, y0 + h - 60], [x0 + 500, y0 + 64], [x0 + w + 90, y0 + 70]], PVD, 30); poly([[x0 + 500, y0 + h - 60], [x0 + 500, y0 + 64], [x0 + w + 90, y0 + 70]], '#dfe5ec', 22); flow([[x0 + 60, y0 + 90], [x0 + 110, y0 + h - 50], [x0 + 460, y0 + h - 44], [x0 + 500, y0 + h - 60], [x0 + 500, y0 + 64], [x0 + w + 90, y0 + 70]], t, '#2b7de9', 12, 80, 6);
    tag('厨房から', 100, 235, ORG, t - .6); tag('① かごで残菜を取る', 225, 570, P2, t - 1.5, 20); tag('② 油が浮いて残る', 455, 235, ORG, t - 3, 20); tag('③ 下の水だけ流れる', 640, 570, ZAT, t - 4.5, 20);
    if (t > 6) box(880, 170, 350, 190, [['下水道へ流す水の基準例', 20, 900, INK], ['温度：45℃未満', 23, 900, HOT], ['動植物油脂類：30mg/L以下', 21, 900, HOT], ['（自治体の条例で確認）', 18, 700, P2]], t - 6);
    if (t > 10) box(880, 385, 350, 170, [['掃除を契約で決める', 22, 900, ACC], ['かご・油・底の泥を', 20, 700, SUB], ['誰が、いつ、どこへ出すか', 20, 800, INK]], t - 10);
    headline('厨房の[雑排水]は、油を取ってから流す', t);
  }});

  S.push({name: '間接排水', d: 18, draw(t) {
    plain();
    [[90, true], [680, false]].forEach(([x, ok], i) => { const tt = t - .4 - i * 4; if (tt <= 0) return; ctx.save(); ctx.globalAlpha = cl(tt / .3);
      unit(x + 60, 175, 240, 120, '製氷機・冷蔵庫\n空調機 など', tt, {size: 22, bg: '#e8f3ff', line: ZAT}); const px = x + 180;
      if (ok) { pipe([[px, 295], [px, 385]], 18, ZAT, tt); ctx.strokeStyle = PVD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px - 60, 440); ctx.lineTo(px - 22, 492); ctx.lineTo(px + 22, 492); ctx.lineTo(px + 60, 440); ctx.stroke(); flow([[px, 386], [px, 480]], tt, '#3aa0ff', 5, 80, 5); pipe([[px, 496], [px, 590]], 22, ZAT, tt); dV(px + 92, 388, 440, tt - 1, '排水口空間'); tag('水受けで空気を挟む', px - 10, 620, GRN, tt - .8); check(x + 350, 200, tt - .6); }
      else { pipe([[px, 295], [px, 590]], 20, ZAT, tt); for (let k = 0; k < 6; k++) { const y = 580 - ((tt * 60 + k * 46) % 280); ctx.fillStyle = 'rgba(176,106,44,.85)'; ctx.beginPath(); ctx.arc(px + Math.sin(y / 14) * 5, y, 6, 0, Math.PI * 2); ctx.fill(); } tag('直結すると逆流・臭気が機器へ', px + 60, 620, HOT, tt - .8); cross(x + 350, 200, tt - .6); }
      ctx.restore(); });
    if (t > 8) box(960, 330, 280, 170, [['直結しないもの', 21, 900, INK], ['冷蔵庫・水飲器', 19, 700, SUB], ['給水タンクの水抜き', 19, 700, SUB], ['空調機 など', 19, 700, SUB]], t - 8);
    headline('食べ物・飲み水の機器は、[直結しない]', t);
  }});

  S.push({name: 'VPとVUの違い', d: 20, draw(t) {
    plain(); const k = 2.35, cy = 365;
    [[300, 6.6, 'VP100', '肉厚の管'], [680, 3.1, 'VU100', '薄肉の管']].forEach(([cx, th, n, s], i) => { const tt = t - .4 - i * 3; if (tt <= 0) return; ctx.save(); ctx.globalAlpha = cl(tt / .4); ring(cx, cy, 114, th, k, i ? '#b9c2ce' : PVC); txt(n, cx, cy - 22, 36, 900, i ? BLUE : HOT, 'center'); txt(s, cx, cy + 22, 22, 800, INK, 'center');
      if (tt > 1) { const r = 57 * k, ri = (57 - th) * k; ctx.strokeStyle = HOT; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + ri * .707, cy + ri * .707); ctx.lineTo(cx + r * .707 + 34, cy + r * .707 + 34); ctx.stroke(); txt('厚さ ' + th.toFixed(1) + 'mm', cx + r * .707 + 34, cy + r * .707 + 56, 25, 900, HOT, 'center'); }
      ctx.restore(); });
    if (t > 5.5) { dH(300 - 57 * k, 300 + 57 * k, 205, t - 5.5, '外径 114mm'); dH(680 - 57 * k, 680 + 57 * k, 205, t - 6, '外径 114mm'); }
    if (t > 7) box(930, 180, 300, 310, [['同じ塩ビ管', 25, 900, INK], ['どちらも JIS K 6741', 20, 700, SUB], ['色も同じ灰色', 20, 700, SUB], ['外径が同じ', 25, 900, ACC], ['違うのは厚さ', 25, 900, HOT], ['内径・重さ・強さも変わる', 20, 700, SUB]], t - 7);
    foot('呼び径100の切り口を同じ縮尺で描いた図。厚さはJIS K 6741の最小値', t - 10);
    headline('[VP]は厚い、[VU]は薄い。外径は同じ', t);
  }});

  S.push({name: '寸法くらべ', d: 20, draw: sc.table('呼び径ごとの[寸法]（mm）', ['呼び径', '外径（共通）', 'VP 厚さ／内径', 'VU 厚さ／内径', '重さ VP／VU（kg/m）'], [
    ['50', '60', '4.1／51', '1.8／56', '1.12／0.52'],
    ['75', '89', '5.5／77', '2.7／83', '2.20／1.16'],
    ['100', '114', '6.6／100', '3.1／107', '3.41／1.74'],
    ['125', '140', '7.0／125', '4.1／131', '4.46／2.74'],
    ['150', '165', '8.9／146', '5.1／154', '6.70／3.94']], '厚さは最小値、内径と重さは参考値（JIS K 6741）。管の外に書かれた数字は外径ではなく呼び径', [140, 190, 240, 240, 290])});

  S.push({name: '圧力への強さ', d: 18, draw(t) {
    plain();
    [['VP', 1.0, HOT], ['VU', .6, BLUE]].forEach(([n, v, c], i) => { const tt = t - .5 - i * 1.4, y = 190 + i * 115; txt(n, 130, y + 42, 44, 900, c, 'center'); if (tt <= 0) return; ctx.fillStyle = '#dfe4ec'; rr(190, y, 620, 84, 12); ctx.fill(); ctx.fillStyle = c; rr(190, y, 620 * v * eo(tt / .8), 84, 12); ctx.fill(); if (tt > .7) txt('0〜' + v.toFixed(1) + ' MPa', 215, y + 43, 32, 900, '#fff'); });
    txt('水を圧送するときの設計圧力（JIS K 6741・水撃を含む）', 190, 435, 21, 800, INK);
    if (t > 4) box(860, 170, 370, 270, [['排水はふつう自然流下', 22, 900, INK], ['圧力がかからないので', 20, 700, SUB], ['VUの薄さでも流せる', 20, 700, SUB], ['ポンプで送る管は別', 23, 900, HOT], ['圧力・継手・支持を確認', 20, 700, SUB]], t - 4);
    if (t > 8) { pipe([[190, 590], [190, 490], [480, 490]], 22, OSU, t - 8, {speed: 170}); unit(130, 560, 120, 56, 'ポンプ', t - 8, {size: 21}); tag('地下の排水槽からの圧送管', 650, 490, HOT, t - 8.4, 21); txt('VPや鋼管など、圧力に合う管と継手を選ぶ', 300, 560, 21, 800, INK); }
    headline('[厚さの差]は、圧力への強さの差', t);
  }});

  S.push({name: 'VPとVUを使う場所', d: 21, draw(t) {
    plain('#dcecf5'); ground(420); ctx.fillStyle = '#f2f4f7'; ctx.fillRect(90, 150, 450, 270); [150, 280].forEach(y => slab(90, y, 450, 12)); slab(80, 414, 470, 16);
    toilet(220, 414, .95); toilet(220, 280, .95); basin(350, 280, .9); basin(350, 414, .9);
    pipe([[460, 170], [460, 470], [560, 478]], 24, OSU, t - .6); [280, 414].forEach(y => pipe([[216, y + 14], [216, y + 30], [460, y + 38]], 14, OSU, t - .6));
    tag('建物の中：VP', 690, 385, HOT, t - 1, 25);
    if (t > 4) { pipe([[560, 478], [1010, 506]], 24, OSU, t - 4); ctx.fillStyle = '#e8edf3'; ctx.fillRect(1010, 414, 64, 130); ctx.strokeStyle = P2; ctx.lineWidth = 3; ctx.strokeRect(1010, 414, 64, 130); ctx.fillStyle = OSU; ctx.fillRect(1004, 406, 76, 12); txt('桝', 1042, 450, 22, 900, INK, 'center'); tag('外の地中：VU（またはVP）', 800, 560, BLUE, t - 4.2, 25); }
    if (t > 7) { dV(900, 426, 486, t - 7, '土かぶり'); }
    if (t > 8) box(610, 150, 620, 190, [['公共建築工事標準仕様書（機械）令和7年版', 20, 800, P2], ['VP・VUとも 汚水・雑排水・雨水・通気・ドレンに使う', 20, 800, INK], ['ただし VUは「屋外埋設用」', 26, 900, HOT], ['採用する仕様書・特記で確認。戸建て住宅は別の慣行', 18, 700, P2]], t - 8);
    foot('地中の深さ（一般敷地300mm以上・車両道路600mm以上）は同仕様書。寒冷地は凍結深度以上', t - 12);
    headline('[建物の中はVP]、外の地中はVU', t);
  }});

  S.push({name: '仲間の管と継手', d: 20, draw: sc.table('[記号]で見分ける、塩ビ管と継手', ['記号', 'どんなものか', '使いどころ'], [
    ['HIVP', '衝撃に強い。暗い灰青色', '給水（JIS K 6742）'],
    ['HT', '熱に強い。90℃まで', '給湯・食洗機の高温排水'],
    ['RF-VP ／ RS-VU', 'リサイクル材の3層管', '屋内 ／ 屋外埋設'],
    ['DV継手', '排水用。JIS K 6739', '建物の中の排水'],
    ['VU継手', '屋外排水用。AS 38', '外の地中の排水']], '外径が同じなので、違う継手にも入ってしまう。内側に段ができないかを確かめる', [270, 440, 390])});

  S.push({name: '熱に弱い', d: 20, draw(t) {
    plain(); const x0 = 170, x1 = 1110, y = 300, X = v => lerp(x0, x1, v / 100);
    const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#3aa0ff'); g.addColorStop(.5, '#ffd84a'); g.addColorStop(1, '#e8432f'); ctx.fillStyle = g; rr(x0, y, x1 - x0, 30, 15); ctx.fill();
    for (let v = 0; v <= 100; v += 10) { txt(v + '℃', X(v), y + 52, 18, 700, P2, 'center'); ctx.fillStyle = P2; ctx.fillRect(X(v) - 1, y + 30, 2, 8); }
    [[5, 60, 'VP・VU 圧力のない排水 5〜60℃', BLUE, 250, 1], [5, 45, 'VU 下水管（土圧あり）5〜45℃', GRN, 205, 3.5], [5, 90, 'HT 5〜90℃', HOT, 160, 6]].forEach(([a, b, l, c, yy, d]) => { const tt = t - d; if (tt <= 0) return; ctx.fillStyle = c; rr(X(a), yy, (X(b) - X(a)) * eo(tt / .6), 36, 8); ctx.fill(); if (tt > .5) txt(l, X(a) + 14, yy + 19, 20, 900, '#fff'); });
    if (t > 8) box(90, 385, 530, 190, [['熱い湯をそのまま流さない', 24, 900, HOT], ['食洗機・ゆで麺機・スチコン・ボイラーの排水は', 19, 700, SUB], ['排水温度を機器表で確かめ、HT管や鋼管を選ぶ', 19, 700, SUB], ['下水道へは45℃未満に冷ます', 21, 900, INK]], t - 8);
    if (t > 12) { const k = .5 + .5 * Math.sin(t * 2); box(660, 385, 530, 190, [['温度で伸び縮みする', 24, 900, ORG], ['長さ10m・温度差30℃で 約21mm', 23, 900, INK], ['（線膨張係数 約70×10⁻⁶/℃ の計算例）', 18, 700, P2], ['長い横引き・立て管は伸縮継手と支持を確認', 19, 700, SUB]], t - 12); ctx.fillStyle = PVC; rr(740, 590, 300 + 60 * k, 20, 6); ctx.fill(); ctx.fillStyle = P2; ctx.fillRect(728, 580, 12, 40); }
    headline('塩ビ管は[熱]に弱い。湯の温度を見る', t);
  }});

  S.push({name: '排水の勾配', d: 21, draw(t) {
    plain(); slab(80, 150, 720, 18); ctx.fillStyle = '#c4ccd8'; ctx.fillRect(80, 470, 720, 8); txt('天井の仕上げ', 92, 496, 18, 700, P2);
    const k = eo((t - .5) / 1.2), yb = lerp(225, 345, k); pipe([[120, 225], [760, yb]], 40, OSU, t - 1);
    if (t > 2) { ctx.strokeStyle = P2; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(120, 225); ctx.lineTo(760, 225); ctx.stroke(); ctx.setLineDash([]); dH(120, 760, 205, t - 2, '長さ 10m'); dV(720, 227, 335, t - 3, ''); if (t > 3.4) txt('100mm下がる', 700, 400, 24, 900, HOT, 'center'); }
    txt('（図の傾きは強調しています）', 440, 440, 18, 700, P2, 'center'); tag('呼び径100：1/100', 300, 380, OSU, t - 3.5, 24);
    const R = [['65以下', '1/50'], ['75・100', '1/100'], ['125', '1/150'], ['150以上', '1/200']];
    txt('屋内横走り管の最小勾配', 1025, 165, 21, 900, INK, 'center');
    R.forEach((r, i) => { const tt = t - 4.5 - i * .6; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; ctx.fillRect(860, 190 + i * 62, 330, 60); txt(r[0], 955, 221 + i * 62, 24, 800, INK, 'center'); txt(r[1], 1105, 221 + i * 62, 28, 900, ACC, 'center'); ctx.globalAlpha = 1; });
    if (t > 8) box(100, 520, 1090, 100, [['細い管ほど、急な勾配がいる。距離が長いほど、天井の中の高さがいる', 23, 900, INK], ['トイレや洗面の移設は、縦管までの距離と、梁・ダクトの下をくぐれるかで決まる', 20, 700, SUB]], t - 8);
    headline('[勾配]が、動かせる範囲を決める', t);
  }});

  S.push({name: '防火区画の貫通', d: 24, draw(t) {
    plain(); const cx = [90, 370, 570, 800, 1010], cw = [290, 190, 220, 210, 180], y0 = 150, hh = 58;
    ctx.fillStyle = DARK; rr(90, y0, 1100, hh, [14, 14, 0, 0]); ctx.fill(); ['塩ビの排水管（覆いなし）', '外径', '防火・30分耐火', '1時間耐火', '2時間耐火'].forEach((h, i) => txt(h, cx[i] + (i ? cw[i] / 2 : 20), y0 + 30, 21, 800, '#fff', i ? 'center' : 'left'));
    const R = [['VP50（厚さ4.1）', '60mm', 1, 1, 1], ['VP75（厚さ5.5）', '89mm', 1, 1, 0], ['VP100（厚さ6.6）', '114mm', 1, 0, 0], ['VU（呼び径50〜150）', '—', -1, -1, -1]];
    R.forEach((r, i) => { const tt = t - 1 - i * 2.2, y = y0 + hh + i * 66; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; ctx.fillRect(90, y, 1100, 66); txt(r[0], 110, y + 34, 23, 900, INK); txt(r[1], cx[1] + 95, y + 34, 23, 800, SUB, 'center');
      [2, 3, 4].forEach(c => { const v = r[c], x = cx[c] + cw[c] / 2; if (v === 1) check(x, y + 33, tt - .2); else if (v === 0) cross(x, y + 33, tt - .2, 14); else txt('表に合わない', x, y + 34, 19, 800, HOT, 'center'); }); ctx.globalAlpha = 1; });
    if (t > 11) box(90, 488, 530, 130, [['平12建告1422号の外径（この値未満）', 20, 900, INK], ['1時間：61／90／90mm　2時間：61mm', 20, 800, SUB], ['厚さ4.1／5.5／6.6mm以上の区分ごと', 18, 700, P2]], t - 11);
    if (t > 14) box(660, 488, 530, 130, [['合わないときの方法', 20, 900, HOT], ['両側1m以内を不燃材料／耐火二層管', 20, 800, INK], ['／国土交通大臣の認定工法', 20, 800, INK]], t - 14);
    headline('[防火区画]を抜ける管は、太さと厚さで決まる', t);
  }});

  S.push({name: '満水試験と通水試験', d: 20, draw(t) {
    plain(); ctx.fillStyle = '#f2f4f7'; ctx.fillRect(90, 150, 560, 450); [150, 300, 450, 590].forEach(y => slab(90, y, 560, 12));
    const L = cl((t - 1) / 5), P = [[300, 200], [300, 560]]; poly(P, PVD, 46); poly(P, '#eef3f8', 38); const yt = lerp(556, 210, L); ctx.fillStyle = '#3aa0ff'; ctx.fillRect(282, yt, 36, 560 - yt);
    [[340, 250], [340, 400]].forEach(([x, y]) => { poly([[320, y + 12], [520, y]], PVD, 28); poly([[320, y + 12], [520, y]], yt < y ? '#3aa0ff' : '#eef3f8', 20); ctx.fillStyle = HOT; ctx.fillRect(516, y - 16, 12, 32); });
    ctx.fillStyle = HOT; ctx.fillRect(274, 556, 52, 16); tag('下で止める', 430, 565, HOT, t - .8, 20); tag('枝の口もふさぐ', 560, 200, HOT, t - 1.6, 20);
    if (t > 6) { const m = Math.min(30, Math.floor((t - 6) * 6)); thermo(190, 320, m + '分', m >= 30 ? GRN : BLUE, '水位が下がらない', t - 6); }
    if (t > 5) box(710, 160, 490, 170, [['満水試験', 28, 900, BLUE], ['隠れる前・保温の前に行う', 21, 800, INK], ['30分以上おいて、漏れがないか見る', 21, 800, INK]], t - 5);
    if (t > 9) box(710, 355, 490, 170, [['通水試験', 28, 900, GRN], ['器具を付けた後に行う', 21, 800, INK], ['実際に流して、詰まり・漏れ・行き先を見る', 20, 800, INK]], t - 9);
    foot('数値と時期は公共建築工事標準仕様書（機械）令和7年版。試験日・範囲・写真を記録に残す', t - 12);
    headline('天井を閉じる前に[満水試験]', t);
  }});

  S.push({name: '現場での見分け方', d: 19, draw: sc.flow('既存の管は、[4つの順]で見分ける', [
    ['図面と系統名', '汚水・雑排水・雨水・通気のどれか。竣工図と改修の記録を見る'],
    ['管の表示', 'JIS番号・VP／VU・呼び径の印字を探す。色だけでは分からない'],
    ['端の厚さ', '呼び径100なら、約7mmでVP、約3mmでVU'],
    ['水を流す', '色水や水音で、どの桝に出るかを確かめて写真に残す']], '鋳鉄管・鉛管・鋼管が途中に残ることもある。つなぎ目の継手まで見て数量を拾う')});

  S.push({name: 'よくある失敗', d: 18, draw: sc.ng('排水の改修で[よくある失敗]', [
    ['図面の「排水」を汚水と思い込む', '雑排水管に便器をつなぐと、太さ・通気が足りない'],
    ['屋内の更新をVUで見積もる', '仕様書はVP。安い見積もりの理由が管種の違い'],
    ['区画貫通にVP100をそのまま', '1時間・2時間の区画は告示の外径を超える'],
    ['雨水の桝に雑排水をつなぐ', '分流式の区域では、そのまま川や海へ出る']], '見積もりは、系統名・管種・呼び径・区画の処理・試験まで同じ条件で比べる')});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['汚水', '便器の水\nし尿を含む', OSU], ['雑排水', '洗面・浴室・\n厨房の水', ZAT], ['VP', '厚い\n建物の中', HOT], ['VU', '薄い\n外の地中', AME]], '値は採用する仕様書・特記・自治体の基準で確認する')});
