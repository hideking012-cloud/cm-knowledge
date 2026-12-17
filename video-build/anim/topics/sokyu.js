  // 既存遡及と法改正の変遷（既存不適格・基準時・きっかけ・緩和・消防法の遡及・年表）
  const P2 = '#5b6474', SUB = '#4a5262', ORG = '#e09a00', PVD = '#566273', WALL = '#dfe6f1', PUR = '#7a55c7';
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function tag(s, x, y, col, t, size = 21, align = 'center') { pill(s, x, y, t, {align, bg: col, size}); }
  function cross(x, y, t, r = 16) { if (t <= 0) return; ctx.save(); ctx.globalAlpha = eo(t / .3); ctx.strokeStyle = HOT; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.restore(); }
  function ground(y, x0 = 0, x1 = W) { ctx.fillStyle = '#cbb796'; ctx.fillRect(x0, y, x1 - x0, H - y); ctx.fillStyle = '#8f7a56'; ctx.fillRect(x0, y, x1 - x0, 6); }
  function hotel(x, y, w, fl, fh, o = {}) {               // y は地盤面。fill(f, c) で窓の色を変える
    ctx.fillStyle = o.wall || WALL; ctx.fillRect(x, y - fl * fh, w, fl * fh); ctx.strokeStyle = PVD; ctx.lineWidth = 3; ctx.strokeRect(x, y - fl * fh, w, fl * fh);
    const n = o.n || Math.max(2, Math.floor(w / 46)), cw = w / n;
    for (let i = 0; i < fl; i++) { ctx.fillStyle = '#9aa0aa'; ctx.fillRect(x, y - i * fh - 4, w, 4); for (let j = 0; j < n; j++) { ctx.fillStyle = (o.fill && o.fill(i, j)) || '#8fb4dc'; ctx.fillRect(x + j * cw + cw * .22, y - (i + 1) * fh + fh * .24, cw * .56, fh * .46); } }
    ctx.fillStyle = P2; ctx.fillRect(x - 6, y - fl * fh - 10, w + 12, 10); }
  function axis(x0, x1, y, y0, y1) { const X = v => x0 + (v - y0) / (y1 - y0) * (x1 - x0); ctx.strokeStyle = P2; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); return X; }

  S.push({name: 'タイトル', d: 7, draw: sc.title('既存遡及と法改正の変遷', '古い建物に、いまの基準はいつ効くのか', '既存不適格 ／ 基準時 ／ きっかけの工事 ／ 緩和 ／ 消防法の遡及 ／ 1950年からの年表', 'CM知識一覧｜建築確認・法定報告')});

  S.push({name: '基準は上がり、建物は残る', d: 21, draw(t) {
    plain('#dcecf5'); ground(590); const L = [[1968, 470], [1971, 420], [1981, 350], [2003, 300], [2026, 250]], xs = [90, 420, 600, 800, 990, 1200];
    const p = cl((t - .8) / 9), xe = lerp(90, 1200, p); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, xe, H); ctx.clip();
    ctx.fillStyle = 'rgba(43,125,233,.16)'; L.forEach(([, y], i) => ctx.fillRect(xs[i], y, xs[i + 1] - xs[i], 590 - y)); const pts = []; L.forEach(([, y], i) => { pts.push([xs[i], y], [xs[i + 1], y]); }); poly(pts, BLUE, 7); ctx.restore();
    hotel(120, 590, 230, 3, 40, {n: 4}); tag('建てたときの基準に合わせた', 235, 425, GRN, t - .6, 20);
    txt('法律の基準', 110, 385, 22, 900, BLUE);
    if (t > 4) [['排煙・非常用照明', 510, 1], ['新耐震', 700, 2], ['シックハウス', 895, 3], ['いまの基準', 1095, 4]].forEach(([s, x, i]) => { if (xe > x) txt(s, x, L[i][1] - 24, 20, 900, BLUE, 'center'); });
    if (t > 10.2) { hotel(990, 590, 180, 3, 40, {n: 3}); ctx.setLineDash([10, 8]); ctx.strokeStyle = HOT; ctx.lineWidth = 4; ctx.strokeRect(990, 262, 180, 198); ctx.setLineDash([]); txt('足りない分', 1080, 345, 24, 900, HOT, 'center'); txt('＝ 既存不適格', 1080, 378, 22, 900, HOT, 'center'); arrow(345, 625, 985, 625, P2, 5, t - 10.2); txt('建物は変わらず、基準だけが上がった', 665, 652, 21, 800, INK, 'center'); }
    headline('[既存不適格]は、基準のほうが動いてできる', t);
  }});

  S.push({name: '違反との違いと遡及', d: 20, draw: sc.compare('[既存不適格]と[違反]は、まったく別のもの', [
    ['', '既存不適格', ['建てたときは適法だった', '後から基準が変わった', 'そのまま使い続けてよい', '工事のきっかけで遡及する'], BLUE],
    ['', '違反建築物', ['建てたときから合っていない', '無断の増築・用途変更も', '緩和は使えない', '是正の対象になる'], HOT],
    ['', '既存遡及', ['古い建物に、いまの基準を\n当てはめること', '法律で決まったきっかけで\n起きる', '規定ごとに、範囲が違う'], ORG]], '根拠は建築基準法第3条。まず「適法に建てた」ことを、確認済証・検査済証などで示す')});

  S.push({name: '基準時は規定ごとに違う', d: 20, draw(t) {
    plain(); const X = axis(130, 1180, 250, 1960, 2030); [1960, 1970, 1980, 1990, 2000, 2010, 2020, 2030].forEach(v => { ctx.fillStyle = P2; ctx.fillRect(X(v) - 2, 240, 4, 20); txt(v + '年', X(v), 220, 18, 700, P2, 'center'); });
    if (t > .6) { hotel(X(1968) - 34, 190, 68, 2, 20, {n: 2}); tag('1968年 完成', X(1968) + 110, 165, GRN, t - .6, 19); }
    [['竪穴区画', 1969.3, '1969年5月1日', ORG], ['排煙設備・非常用照明', 1971, '1971年1月1日', ORG], ['新耐震基準', 1981.4, '1981年6月1日', HOT], ['シックハウス', 2003.5, '2003年7月1日', PUR]].forEach(([n, v, d, c], i) => { const tt = t - 2.5 - i * 2; if (tt <= 0) return; const y = 310 + i * 62, k = eo(tt / .8);
      ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(X(v), 252); ctx.lineTo(X(v), y); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = c; rr(X(v), y - 22, (X(2030) - X(v)) * k, 44, 8); ctx.fill(); ctx.beginPath(); ctx.arc(X(v), y, 11, 0, Math.PI * 2); ctx.fill(); if (tt > .6) txt(n + '　基準時 ' + d, Math.max(X(v) + 22, 270), y + 1, 21, 900, '#fff'); });
    if (t > 11.5) box(130, 550, 1050, 74, [['基準時 ＝ その規定が合わなくなった時。増築の面積は、この時の延べ面積と比べる', 22, 900, INK]], t - 11.5);
    headline('[基準時]は、規定ごとに別々に決まる', t);
  }});

  S.push({name: '遡及のきっかけ', d: 20, draw(t) {
    plain('#dcecf5'); ground(590); hotel(500, 590, 280, 5, 62, {n: 5}); tag('既存不適格のホテル', 640, 240, BLUE, t - .3, 22);
    const a = (d) => cl((t - d) / .5);
    if (t > 1.5) { ctx.globalAlpha = a(1.5); hotel(786, 590, 110, 2, 62, {n: 2, wall: '#ffe0c8'}); ctx.globalAlpha = 1; tag('増築', 960, 520, HOT, t - 1.5, 24); }
    if (t > 3) { ctx.globalAlpha = a(3) * .8; ctx.fillStyle = '#ffb27a'; ctx.fillRect(500, 404, 100, 62); ctx.globalAlpha = 1; tag('改築', 380, 435, HOT, t - 3, 24); arrow(425, 435, 492, 435, HOT, 5, t - 3.2); }
    if (t > 4.5) { arrow(500, 618, 360, 618, HOT, 7, t - 4.5); tag('移転', 300, 618, HOT, t - 4.5, 24); }
    if (t > 6) { ctx.strokeStyle = HOT; ctx.lineWidth = 9; ctx.strokeRect(500, 280, 280, 310); tag('大規模の修繕', 960, 330, HOT, t - 6, 24); tag('大規模の模様替', 960, 385, HOT, t - 6.8, 24); arrow(865, 355, 792, 355, HOT, 5, t - 6.5); }
    if (t > 8.5) { for (let j = 0; j < 5; j++) { ctx.fillStyle = '#c9a6ff'; ctx.fillRect(500 + j * 56 + 12, 590 - 62 + 15, 31, 29); } tag('用途変更（一部の規定）', 250, 540, PUR, t - 8.5, 22); arrow(400, 540, 492, 550, PUR, 5, t - 8.8); }
    if (t > 11) box(60, 160, 380, 170, [['工事に着手した時の', 22, 900, INK], ['基準に合わせるのが原則', 22, 900, HOT], ['法3条3項・87条3項', 18, 700, P2]], t - 11);
    headline('遡及の[きっかけ]は、この工事と用途変更', t);
  }});

  S.push({name: '過半かどうかを数える', d: 20, draw(t) {
    plain(); const n = 10; [[0, '屋根・外壁・柱など、種類ごとに数える', 6, HOT, '10枚のうち6枚 → 過半：大規模の修繕'], [1, '', 4, GRN, '10枚のうち4枚 → 過半ではない']].forEach(([r, l, m, c, s]) => { const tt = t - .6 - r * 5; if (tt <= 0) return; const y = 200 + r * 170; for (let i = 0; i < n; i++) { ctx.fillStyle = i < m && tt > .4 + i * .3 ? c : '#cfd6e0'; rr(100 + i * 72, y, 62, 92, 6); ctx.fill(); ctx.strokeStyle = PVD; ctx.lineWidth = 2; ctx.stroke(); } if (tt > 2.6) txt(s, 100, y + 122, 23, 900, c); });
    txt('外壁を直す枚数で見た例（架空）', 100, 170, 20, 700, P2);
    if (t > 4) box(860, 170, 360, 200, [['主要構造部', 24, 900, INK], ['壁・柱・床・はり・屋根・階段', 20, 800, SUB], ['1種類でも過半なら', 21, 900, HOT], ['「大規模」になる', 21, 900, HOT]], t - 4);
    if (t > 11) box(860, 395, 360, 190, [['仕上げだけの更新は', 21, 900, GRN], ['ふつう当たらない', 21, 900, GRN], ['ただし、直す部分は', 20, 700, SUB], ['いまの基準を守る', 20, 700, SUB]], t - 11);
    foot('壁紙・照明の交換でも、間仕切りを変えると排煙や避難の条件が変わる。図面で確かめる', t - 14);
    headline('「大規模」かは、[過半]で決まる', t);
  }});

  S.push({name: '遡及する範囲は3通り', d: 23, draw(t) {
    plain(); const B = [['法86条の7 第1項', '政令の範囲の工事', '建物全体が遡及しない', '構造・防火区画・階段など', () => '#a9dcbc'], ['法86条の7 第2項', '独立した部分が2つ以上', '工事しない側は遡及しない', 'EXP.J・区画で分かれる棟', (i, j) => j > 2 ? '#ffb27a' : '#a9dcbc'], ['法86条の7 第3項', '部分ごとの規定', '工事する部分だけ遡及', '内装・採光・換気・照明など', (i, j) => i === 1 ? '#ffb27a' : '#a9dcbc']];
    B.forEach(([a, b, c, d, fn], i) => { const tt = t - .5 - i * 4.2, x = 60 + i * 400; if (tt <= 0) return; ctx.save(); ctx.globalAlpha = cl(tt / .4); ctx.fillStyle = '#fff'; rr(x, 155, 370, 410, 16); ctx.fill(); ctx.fillStyle = ACC; rr(x, 155, 370, 52, [16, 16, 0, 0]); ctx.fill(); txt(a, x + 185, 182, 23, 900, '#fff', 'center');
      hotel(x + 65, 400, 240, 4, 42, {n: 5, fill: fn}); if (i === 1) { ctx.fillStyle = INK; ctx.fillRect(x + 65 + 141, 226, 7, 174); } if (i === 0) { hotel(x + 309, 400, 34, 1, 42, {n: 1, wall: '#ffe0c8', fill: () => '#ffb27a'}); }
      txt(b, x + 185, 436, 22, 800, INK, 'center'); txt(c, x + 185, 474, 24, 900, HOT, 'center'); txt(d, x + 185, 514, 19, 700, SUB, 'center'); ctx.restore(); });
    if (t > 13.5) { ctx.fillStyle = '#a9dcbc'; ctx.fillRect(330, 590, 30, 24); txt('いまの基準を求めない', 370, 603, 21, 800, INK); ctx.fillStyle = '#ffb27a'; ctx.fillRect(680, 590, 30, 24); txt('いまの基準に合わせる', 720, 603, 21, 800, INK); }
    foot('全部が遡及するわけではない。規定を1つずつ、どの項に当たるかで分ける', t - 15);
    headline('遡及の[範囲]は、規定ごとに3通り', t);
  }});

  S.push({name: '増築の大きさと構造', d: 21, draw(t) {
    plain(); const x0 = 110, w = 1060; [['小規模', '1/20以下 かつ 50㎡以下', '既存：危険性が増えないこと', GRN, .18], ['中規模', '1/2以下', '既存：告示などの基準で確かめる', ORG, .42], ['大規模', '1/2を超える', '既存：告示などの基準＋確かめ方が重い', HOT, .40]].reduce((x, [a, b, c, col, r], i) => { const tt = t - .6 - i * 2.6, ww = w * r; if (tt > 0) { ctx.fillStyle = col; rr(x, 175, (ww - 8) * eo(tt / .6), 90, 10); ctx.fill(); if (tt > .5) txt(a, x + ww / 2 - 4, 220, 30, 900, '#fff', 'center'); } return x + ww; }, x0);
    txt('増改築する部分の床面積 ÷ 基準時の延べ面積', x0, 155, 20, 800, P2);
    [['小規模', '1/20以下 かつ 50㎡以下', '既存部分の危険性が増えないこと', GRN], ['中規模', '1/20超〜1/2以下（50㎡超を含む）', '耐久性の規定と告示。木造は簡易な道も', ORG], ['大規模', '1/2を超える', '耐久性の規定と、告示の基準', HOT]].forEach(([a, b, c, col], i) => { const tt = t - 1.4 - i * 2.6; if (tt <= 0) return; const y = 295 + i * 62; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; ctx.fillRect(x0, y, w, 58); txt(a, x0 + 20, y + 30, 24, 900, col); txt(b, x0 + 150, y + 30, 22, 800, INK); txt(c, x0 + 600, y + 30, 22, 800, SUB); ctx.globalAlpha = 1; });
    if (t > 10) box(110, 495, 510, 120, [['計算例（架空）延べ6,000㎡のホテル', 20, 900, INK], ['1/20は300㎡。でも上限は50㎡', 21, 900, HOT], ['40㎡なら小規模、60㎡は中規模', 21, 800, INK]], t - 10);
    if (t > 14) box(660, 495, 510, 120, [['増改築する部分は、いつもいまの基準', 21, 900, INK], ['EXP.Jで切り離すと、棟ごとに考えられる', 20, 800, SUB], ['（令137条の2・137条の14）', 17, 700, P2]], t - 14);
    headline('構造の遡及は、[増築の大きさ]で重さが変わる', t);
  }});

  S.push({name: '1950年からの全体図', d: 24, draw(t) {
    plain(); const X = axis(90, 1190, 385, 1948, 2028); for (let v = 1950; v <= 2020; v += 10) { ctx.fillStyle = P2; ctx.fillRect(X(v) - 2, 375, 4, 20); txt(String(v), X(v), 408, 17, 700, P2, 'center'); }
    const E = [[1950.9, '1950 法律ができる', 0, P2, 0], [1959.9, '1959 耐火・防火区画', 0, HOT, 1], [1969.3, '1969 竪穴区画', 0, HOT, 0], [1971, '1971 排煙・非常用照明', 0, HOT, 2], [1981.4, '1981 新耐震', 0, HOT, 1], [2000.4, '2000 性能規定', 0, BLUE, 0], [2003.5, '2003 シックハウス', 0, HOT, 2], [2006.8, '2006 石綿', 0, HOT, 1], [2014.2, '2014 特定天井', 0, HOT, 0],
      [1974.4, '1974 消防法の遡及', 1, PUR, 0], [2005.4, '2005 段階的な改修', 1, GRN, 2], [2012.7, '2012 構造の緩和', 1, GRN, 1], [2013.9, '2013 耐震診断の義務', 1, PUR, 0], [2024.2, '2024 防火・避難の緩和', 1, GRN, 2], [2026.6, '2026 範囲の明確化', 1, GRN, 3]];
    [...E].sort((a, b) => a[0] - b[0]).forEach(([v, s, dn, c, lv], i) => { const tt = t - .6 - i * .95; if (tt <= 0) return; const x = X(v), y = dn ? 452 + lv * 46 : 335 - lv * 52, k = eo(tt / .35); ctx.globalAlpha = k; ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 385); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, 385, 10, 0, Math.PI * 2); ctx.fill();
      ctx.font = f(800, 19); const tw = ctx.measureText(s).width + 26, bx = Math.min(1235 - tw, Math.max(45, x - tw / 2)); ctx.fillStyle = c; rr(bx, y - 18, tw, 36, 18); ctx.fill(); txt(s, bx + tw / 2, y + 1, 19, 800, '#fff', 'center'); ctx.globalAlpha = 1; });
    if (t > 15) { [['厳しくした改正', HOT], ['既存を活かす改正', GRN], ['既存にも義務を課す法律', PUR]].forEach(([s, c], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(110 + i * 270, 630, 11, 0, Math.PI * 2); ctx.fill(); txt(s, 128 + i * 270, 631, 20, 900, INK); }); }
    if (t > 17) tag('2005年から「活かしながら直す」改正', 640, 165, GRN, t - 17, 22);
    headline('[法改正の変遷]を、1本の線で見る', t);
  }});

  S.push({name: '火災が変えた防火・避難', d: 21, draw(t) {
    plain(); ground(600, 60, 620); const x = 120, w = 440, fh = 84, y = 600; ctx.fillStyle = '#f2f4f7'; ctx.fillRect(x, y - 5 * fh + 30, w, 5 * fh - 30); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#9aa0aa'; ctx.fillRect(x, y - i * fh - 6, w, 8); } ctx.strokeStyle = PVD; ctx.lineWidth = 4; ctx.strokeRect(x, 210, w, 390);
    ctx.fillStyle = '#cfd6e0'; ctx.fillRect(x + 190, 210, 70, 390); for (let i = 0; i < 12; i++) { const yy = 590 - i * 31; ctx.strokeStyle = P2; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + (i % 2 ? 250 : 200), yy); ctx.lineTo(x + (i % 2 ? 200 : 250), yy - 31); ctx.stroke(); }
    const fi = .8 + .2 * Math.sin(t * 9); ctx.fillStyle = '#ff7a3a'; ctx.beginPath(); ctx.ellipse(x + 70, 575, 34 * fi, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.ellipse(x + 70, 582, 18 * fi, 15, 0, 0, Math.PI * 2); ctx.fill();
    const open = t < 6; for (let i = 0; i < 26; i++) { const ph = (t * .22 + i / 26) % 1; let px, py; if (open) { if (ph < .35) { px = x + 70 + ph / .35 * 150; py = 540 - Math.sin(ph * 9) * 8; } else { px = x + 225 + Math.sin(i * 3) * 20 + (i % 3 - 1) * Math.max(0, ph - .75) * 500; py = 540 - (ph - .35) / .65 * 310; } } else { px = x + 30 + ((i * 47) % 150); py = 532 + Math.sin(t + i) * 8; if (t > 11) { px = x + 30 + ph * 0 + ((i * 47) % 150) * (1 - ph) - ph * 60; py = 530 - ph * 12; } } ctx.fillStyle = 'rgba(70,74,84,.34)'; ctx.beginPath(); ctx.arc(px, py, 17, 0, Math.PI * 2); ctx.fill(); }
    if (!open) { ctx.strokeStyle = HOT; ctx.lineWidth = 8; ctx.strokeRect(x + 190, 214, 70, 382); tag('竪穴区画', x + 365, 262, HOT, t - 6, 22); } if (t > 11) tag('排煙口', 90, 490, GRN, t - 11, 20); if (t > 13) { for (let i = 0; i < 4; i++) { ctx.fillStyle = '#4a3a00'; ctx.beginPath(); ctx.arc(x + 310, 226 + i * 84, 10, 0, Math.PI * 2); ctx.fill(); } tag('非常用照明', x + 370, 345, ORG, t - 13, 20); }
    if (t > 1) box(660, 160, 560, 118, [['1959年12月23日', 24, 900, ACC], ['耐火建築物、防火区画（1,500㎡など）', 21, 800, INK], ['劇場・百貨店・旅館の火災が背景', 19, 700, SUB]], t - 1);
    if (t > 6) box(660, 300, 560, 118, [['1969年5月1日', 24, 900, ACC], ['階段などの竪穴区画、2つ以上の直通階段', 21, 800, INK], ['煙が階段で上の階へ広がるのを防ぐ', 19, 700, SUB]], t - 6);
    if (t > 11) box(660, 440, 560, 118, [['1971年1月1日', 24, 900, ACC], ['排煙設備・非常用照明・非常用進入口', 21, 800, INK], ['1970年改正。ビル火災が続いた時期', 19, 700, SUB]], t - 11);
    headline('[火災]のたびに、防火と避難が厳しくなった', t);
  }});

  S.push({name: '新耐震と耐震診断の義務', d: 20, draw(t) {
    plain('#dcecf5'); ground(560); const sh = t < 8 ? Math.sin(t * 13) * 5 : Math.sin(t * 13) * 1.2;
    [[130, '1981年5月まで', '旧耐震', HOT, 2.1], [400, '1981年6月から', '新耐震', GRN, .7]].forEach(([x, a, b, c, k], i) => { ctx.save(); ctx.translate(x, 560); ctx.transform(1, 0, -sh * k * .006, 1, 0, 0); hotel(0, 0, 170, 5, 54, {n: 3}); if (!i && t > 3) { ctx.strokeStyle = HOT; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20, -60); ctx.lineTo(60, -100); ctx.lineTo(45, -130); ctx.moveTo(150, -40); ctx.lineTo(110, -90); ctx.stroke(); } ctx.restore(); tag(b, x + 85, 235, c, t - .5 - i, 25); txt(a, x + 85, 590, 20, 800, INK, 'center'); });
    if (t > 2.5) box(650, 160, 570, 130, [['1981年6月1日 施行令の改正', 24, 900, ACC], ['大きな地震での倒壊を防ぐ検証を追加', 21, 800, INK], ['確認の日と着工の日を図書で確かめる', 19, 700, SUB]], t - 2.5);
    if (t > 7.5) box(650, 312, 570, 168, [['2013年11月25日 耐震改修促進法の改正', 23, 900, PUR], ['3階以上・5,000㎡以上のホテル・旅館など', 21, 800, INK], ['耐震診断を2015年末までに報告する義務', 21, 900, HOT], ['結果は自治体が公表する', 19, 700, SUB]], t - 7.5);
    if (t > 12.5) box(650, 500, 570, 96, [['耐震改修の計画が認定されると', 20, 800, INK], ['他の既存不適格を残したまま補強できる特例がある', 20, 900, GRN]], t - 12.5);
    headline('[1981年6月1日]が、構造の大きな分かれ目', t);
  }});

  S.push({name: '平成以降に加わった基準', d: 20, draw: sc.table('平成に加わった[基準]と、改修での見方', ['施行日', '加わったもの', '既存の建物を直すとき'], [
    ['2000年6月1日', '性能規定・避難安全検証', '検証で建てた建物は、間仕切り変更に注意'],
    ['2003年7月1日', 'シックハウス対策', '増改築する部分は、いまの基準'],
    ['2006年10月1日', '吹付け石綿などの規制', '1/2以下の増改築なら既存は封じ込めなど可'],
    ['2014年4月1日', '特定天井（6m超・200㎡超）', '宴会場・ロビーの吊り天井を確かめる']], '石綿は、増改築や大規模の修繕をする部分では除去が原則', [220, 380, 500])});

  S.push({name: '消防法は遡及する', d: 21, draw: sc.compare('[消防法]は、ホテルと店舗に遡及する', [
    ['', '建築基準法', ['ふだんは遡及しない（3条2項）', '工事・用途変更がきっかけ', '緩和がある（86条の7）', '建物のつくりが中心'], BLUE],
    ['', '消防法（17条の2の5）', ['事務所などは原則そのまま', 'ホテル・店舗・飲食店は、\nいつもいまの基準', '消火器・避難器具は全用途', '消防用設備が中心'], PUR]], 'ホテル・旅館、百貨店、飲食店、病院などを「特定防火対象物」と呼ぶ')});

  S.push({name: '消防法の遡及の歩み', d: 21, draw: sc.table('[火災]と、消防法の遡及の歩み', ['年', '遡及の広がり', '背景の火災'], [
    ['1960〜61年', '消火器・避難器具・誘導灯など', '（制度ができた時期）'],
    ['1969年', '自動火災報知設備を旅館・病院などへ', '1966年・1968年の温泉旅館火災'],
    ['1972年', '自動火災報知設備の対象をさらに拡大', '千日デパートビル火災 118名死亡'],
    ['1974年', '特定防火対象物は全設備を遡及', '大洋デパート火災 103名死亡'],
    ['2015年', '旅館・ホテルの自火報を面積に関係なく', '2012年 福山市ホテル火災 7名死亡']], '1974年の改正は公布から約3年・5年、2015年の改正は約3年の猶予を置いた', [180, 490, 430])});

  S.push({name: '建築基準法が遡及しない理由', d: 20, draw(t) {
    plain(); const st = [['1974年', '建築基準法にも、大規模な', '特殊建築物へ遡及する案', HOT], ['1974〜76年', '国会で議論が続き、', '遡及の条項は削られた', ORG], ['1979年', '行政の要綱で、', '既存ビルの防火改修を促す', BLUE], ['1984年', '対象の98.4%が', '措置済みに', GRN]];
    st.forEach(([a, b, c, col], i) => { const tt = t - .5 - i * 2.4, x = 60 + i * 295; if (tt <= 0) return; unit(x, 165, 265, 56, a, tt, {bg: col, color: '#fff', line: col, size: 26}); ctx.globalAlpha = cl((tt - .3) / .3); txt(b, x + 132, 252, 20, 800, INK, 'center'); txt(c, x + 132, 282, 20, 800, INK, 'center'); ctx.globalAlpha = 1; if (i < 3) arrow(x + 268, 193, x + 292, 193, P2, 4, tt - .6); });
    if (t > 10.5) { box(60, 330, 560, 240, [['一律に遡及させると…', 25, 900, HOT], ['壁・階段・柱の工事は大きく、使いながらできない', 20, 700, SUB], ['負担が重く、改修そのものをあきらめる', 21, 900, INK], ['→ 古いまま残る ＝ 凍結効果', 23, 900, HOT]], t - 10.5); }
    if (t > 14) { box(660, 330, 560, 240, [['だから、いまの考え方は', 25, 900, GRN], ['きっかけの工事があるときに遡及させ、', 20, 700, SUB], ['範囲と条件を決めて緩める', 21, 900, INK], ['→ 少しずつ安全にしていく', 23, 900, GRN]], t - 14); }
    foot('経緯は、火災科学の専門誌の解説（月刊フェスク 2023年5月号）による', t - 16);
    headline('建築基準法は、なぜ[一律に遡及しない]のか', t);
  }});

  S.push({name: '既存を活かす改正', d: 23, draw: sc.table('2005年からの[活かしながら直す]改正', ['施行など', '変わったこと'], [
    ['2005年6月', '全体計画認定。何回かの工事に分けて適合させてよい（法86条の8）'],
    ['2012年9月', '増改築のときの構造の遡及を緩めた'],
    ['2019年6月', '全体計画認定を、用途変更でも使えるようにした（法87条の2）'],
    ['2024年4月', '防火・避難の規定と、接道・道路内の制限に緩和を広げた'],
    ['2025年4月', '省エネ基準は、増改築した部分だけ適合すればよい'],
    ['2026年8月', '大規模の修繕で遡及する「部分」を、規定ごとに示した（通知）']], '2026年8月の通知は国住指第299号。解説集は第4版（2026年9月）が新しい', [210, 890])});

  S.push({name: '2024年の防火・避難の緩和', d: 22, draw(t) {
    plain('#dcecf5'); ground(470); const ok = '#a9dcbc', ng = '#ffb27a';
    [[70, '小さな増改築', '50㎡以下 かつ 1/20以下'], [470, '別棟とみなせる増築', '火や煙・避難が分かれる'], [870, '屋根・外壁の大規模修繕', '省エネ改修などで使う']].forEach(([x, a, b], i) => { const tt = t - .5 - i * 3.2; if (tt <= 0) return; ctx.save(); ctx.globalAlpha = cl(tt / .4); hotel(x + 60, 470, 190, 4, 50, {n: 4, fill: () => ok}); ctx.fillStyle = '#cfd6e0'; ctx.fillRect(x + 142, 270, 28, 200); ctx.strokeStyle = t > 11 ? HOT : P2; ctx.lineWidth = t > 11 ? 6 : 2; ctx.strokeRect(x + 142, 270, 28, 200);
      if (i === 0) hotel(x + 253, 470, 50, 1, 50, {n: 1, wall: '#ffe0c8', fill: () => ng}); if (i === 1) { ctx.fillStyle = INK; ctx.fillRect(x + 252, 360, 7, 110); hotel(x + 261, 470, 84, 2, 50, {n: 2, wall: '#ffe0c8', fill: () => ng}); } if (i === 2) { ctx.strokeStyle = '#ff8a3a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x + 56, 470); ctx.lineTo(x + 56, 262); ctx.lineTo(x + 254, 262); ctx.lineTo(x + 254, 470); ctx.stroke(); }
      ctx.restore(); tag(a, x + 165, 190, ACC, tt, 23); txt(b, x + 165, 226, 19, 800, INK, 'center'); });
    if (t > 11) box(70, 500, 560, 120, [['例外：直通階段の竪穴区画は遡及する', 24, 900, HOT], ['煙が階段に入ると、上の階の人が逃げられない', 20, 800, INK], ['避難経路の命綱なので、緩めない', 19, 700, SUB]], t - 11);
    if (t > 15) box(660, 500, 560, 120, [['2方向避難は、退避区画で代える道がある', 22, 900, INK], ['接道は、形を大きく変えない修繕なら緩和', 20, 800, SUB], ['どれも条件つき。特定行政庁と協議する', 19, 700, SUB]], t - 15);
    headline('2024年4月から、[防火・避難]も緩和の対象', t);
  }});

  S.push({name: '全体計画認定', d: 20, draw(t) {
    plain(); const Y = [0, 1, 2, 3, 4, 5], X = v => 150 + v * 190; Y.forEach(v => { txt(v === 0 ? '認定' : v + '年目', X(v), 170, 20, 800, P2, 'center'); ctx.strokeStyle = '#c4ccd8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(v), 190); ctx.lineTo(X(v), 420); ctx.stroke(); });
    [['第1期：増築と、その棟の補強', 0, 1.4, HOT], ['第2期：階段の竪穴区画・非常用照明', 1.6, 3.1, ORG], ['第3期：低層階の排煙・内装', 3.3, 4.8, GRN]].forEach(([s, a, b, c], i) => { const tt = t - 1 - i * 2.6; if (tt <= 0) return; const y = 205 + i * 72; ctx.fillStyle = c; rr(X(a), y, (X(b) - X(a)) * eo(tt / 1), 54, 10); ctx.fill(); if (tt > .8) txt(s, i === 2 ? X(a) - 14 : X(b) + 14, y + 28, 22, 900, INK, i === 2 ? 'right' : 'left'); });
    if (t > 8.5) box(90, 445, 540, 170, [['ふつうは、1つの工事でまとめて適合', 21, 800, INK], ['認定があれば、2つ以上の工事に分けられる', 22, 900, GRN], ['期間は、おおむね5年以内が目安', 21, 900, HOT], ['（5年を超えると報告を求める市もある）', 18, 700, P2]], t - 8.5);
    if (t > 13) box(660, 445, 540, 170, [['発注者が決めること', 22, 900, ACC], ['最後の工事まで予算を続けられるか', 21, 800, INK], ['途中でやめると、約束した適合が残る', 21, 900, HOT], ['違反のある建物は、先に是正が要る', 19, 700, SUB]], t - 13);
    headline('一度に直せないときは、[全体計画認定]', t);
  }});

  S.push({name: '建てた年で当たりをつける', d: 22, draw(t) {
    plain(); const C = ['竪穴区画\n1969.5', '排煙・照明\n1971.1', '新耐震\n1981.6', 'シックハウス\n2003.7', '石綿\n2006.10', '特定天井\n2014.4'], R = [['1968年 完成', [1, 1, 1, 1, 1, 1]], ['1985年 完成', [0, 0, 0, 1, 1, 1]], ['2008年 完成', [0, 0, 0, 0, 0, 1]], ['2016年 完成', [0, 0, 0, 0, 0, 0]]], x0 = 70, w0 = 220, cw = 153;
    ctx.fillStyle = DARK; rr(x0, 155, w0 + cw * 6, 72, [14, 14, 0, 0]); ctx.fill(); txt('架空のホテル', x0 + 20, 192, 21, 800, '#fff'); C.forEach((c, i) => c.split('\n').forEach((l, j) => txt(l, x0 + w0 + cw * i + cw / 2, 178 + j * 28, j ? 18 : 20, 800, '#fff', 'center')));
    R.forEach(([n, v], i) => { const tt = t - 1 - i * 2.4, y = 227 + i * 68; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; ctx.fillRect(x0, y, w0 + cw * 6, 68); txt(n, x0 + 20, y + 35, 24, 900, INK); v.forEach((k, j) => { if (tt < .3 + j * .15) return; const x = x0 + w0 + cw * j; if (k) { ctx.fillStyle = '#ffe1da'; ctx.fillRect(x + 6, y + 8, cw - 12, 52); txt('調べる', x + cw / 2, y + 35, 22, 900, HOT, 'center'); } else check(x + cw / 2, y + 33, tt - .3 - j * .15); }); ctx.globalAlpha = 1; });
    if (t > 11.5) box(70, 518, 1140, 100, [['境目は完成日ではない。改正の施行日に「建っていた・工事中だった」なら既存不適格になりうる', 22, 900, INK], ['その後の増改築で、すでに適合させた部分もある。改修の履歴と重ねて見る', 20, 700, SUB]], t - 11.5);
    headline('[建てた年]で、調べる規定の当たりをつける', t);
  }});

  S.push({name: '進め方', d: 19, draw: sc.flow('改修の[進め方]：工事を決める前に5つ', [
    ['適法に建てた証拠を集める', '確認済証・検査済証・台帳記載事項証明。なければ現況調査'],
    ['規定ごとに、合わない所と基準時を表にする', '法律・条文・基準時・いまの状態・図面の位置'],
    ['工事がきっかけに当たるかを判定する', '増築の面積、過半かどうか、用途変更の有無'],
    ['使える緩和と、残る遡及を分ける', '法86条の7の何項か。直通階段の竪穴区画は特に見る'],
    ['特定行政庁・消防と協議し、記録する', '相手・日付・図面の版・条件を残す']], '条例で上乗せがある。東京都などは建築安全条例も同じ表で確かめる')});

  S.push({name: 'よくある失敗', d: 18, draw: sc.ng('既存遡及で[よくある失敗]', [
    ['「何もしなくてよい」と思う', '消防法は別。ホテル・店舗はいつもいまの基準'],
    ['1/20だけを見て増築を決める', '50㎡以下も同時に要る。累計の面積でも数える'],
    ['違反を既存不適格と思い込む', '無断の増築には緩和が使えない。先に是正が要る'],
    ['遡及の是正費が見積もりにない', '階段の区画・排煙・照明は、工事の外にも広がる']], '「増える工事」を先に洗い出してから、予算と工期を決める')});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['既存不適格', '後から基準が\n変わった建物', BLUE], ['きっかけ', '増築・大規模修繕\n・用途変更', HOT], ['消防法', 'ホテル・店舗は\nいつも遡及', PUR], ['緩和', '規定ごとに\n条件つき', GRN]], '判断は、適用時点の条文・条例と、特定行政庁・消防署の協議で確認する')});
