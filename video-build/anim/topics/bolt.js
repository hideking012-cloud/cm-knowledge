  // 鉄骨のボルト接合（高力ボルト・トルク・座金・緩み止め・二重ナット）
  const P2 = '#5b6474', P3 = '#8a93a3', P4 = '#c4ccd8', STL = '#9aa6b6', STD = '#6d7a8c', ORG = '#e09a00';
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function hexPath(x, y, r, rot = 0) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3; ctx[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); }
  // 断面：板3枚（添え板・母材・添え板）を縦に重ね、ボルトを縦に通す
  function joint(cx, top, t, o = {}) {
    const w = o.w || 380, pl = [['添え板', 22], ['母材', 30], ['添え板', 22]], tor = o.tor;
    let y = top; const ys = [];
    pl.forEach(([l, h], i) => { ctx.fillStyle = i === 1 ? '#b8c2cf' : '#cfd6df'; ctx.fillRect(cx - w / 2, y, w, h); ctx.strokeStyle = STD; ctx.lineWidth = 2; ctx.strokeRect(cx - w / 2, y, w, h); ys.push(y); y += h; });
    const bot = y, sw = 30;
    ctx.fillStyle = STL; ctx.fillRect(cx - sw / 2, top - 6, sw, bot - top + 50);
    if (o.thread !== false) { ctx.strokeStyle = STD; ctx.lineWidth = 1.5; for (let k = bot + 30; k < bot + 44; k += 4) { ctx.beginPath(); ctx.moveTo(cx - sw / 2, k); ctx.lineTo(cx + sw / 2, k + 2); ctx.stroke(); } }
    // 頭側
    if (tor) { ctx.fillStyle = STD; ctx.beginPath(); ctx.ellipse(cx, top, 40, 26, 0, Math.PI, 0); ctx.fill(); }
    else { ctx.fillStyle = '#e9edf2'; ctx.fillRect(cx - 42, top - 7, 84, 7); ctx.fillStyle = STD; ctx.fillRect(cx - 36, top - 33, 72, 26); }
    // ナット側
    ctx.fillStyle = '#e9edf2'; ctx.fillRect(cx - 42, bot, 84, 7); ctx.fillStyle = STD; ctx.fillRect(cx - 36, bot + 7, 72, 26);
    if (tor && !o.broken) { ctx.fillStyle = STL; ctx.fillRect(cx - 10, bot + 50, 20, 34); ctx.fillStyle = STD; ctx.fillRect(cx - 14, bot + 50, 28, 4); }
    return {top, bot, ys, w};
  }
  function mark(x, y, r, a, t, lab, col) { // 上から見たナットとマーク
    ctx.fillStyle = '#cfd6df'; ctx.beginPath(); ctx.arc(x, y, r + 34, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = P3; ctx.lineWidth = 2; ctx.stroke(); // 母材
    ctx.fillStyle = '#eef1f5'; ctx.beginPath(); ctx.arc(x, y, r + 16, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = STD; ctx.lineWidth = 2; ctx.stroke(); // 座金
    ctx.fillStyle = STD; hexPath(x, y, r, a.nut + Math.PI / 6); ctx.fill();
    ctx.fillStyle = STL; ctx.beginPath(); ctx.arc(x, y, r * .45, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ff4d4d'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const seg = (r0, r1, ang) => { ctx.beginPath(); ctx.moveTo(x + r0 * Math.cos(ang), y + r0 * Math.sin(ang)); ctx.lineTo(x + r1 * Math.cos(ang), y + r1 * Math.sin(ang)); ctx.stroke(); };
    const base = -Math.PI / 2; seg(r + 18, r + 33, base); seg(r + 2, r + 15, base + a.wsh); seg(r * .5, r - 2, base + a.nut); seg(0, r * .44, base + a.bolt);
    ctx.lineCap = 'butt'; if (lab) { txt(lab, x, y + r + 62, 23, 900, col || INK, 'center'); }
  }

  S.push({name: 'タイトル', d: 7, draw: sc.title('鉄骨のボルト接合', '高力ボルトの締付けと、緩み止め', 'JIS形・トルシア形 ／ トルク ／ 座金 ／ マーキング ／ 二重ナット', 'CM知識一覧｜躯体・基礎・仮設')});

  S.push({name: '2つのボルト接合', d: 18, draw(t) {
    plain();
    [['高力ボルト摩擦接合', '強く締めた軸力で板を押し付け\n板どうしの摩擦で力を伝える', ACC, 330], ['普通ボルト接合', 'ボルトの軸が孔の壁に当たり\nせん断で力を伝える（戻り止めが必要）', P2, 950]].forEach(([a, b, col, cx], i) => {
      const tt = t - .5 - i * 4; if (tt <= 0) return; ctx.globalAlpha = cl(tt / .4);
      const j = joint(cx, 250, tt, {w: 300});
      if (i === 0) { const k = .5 + .5 * Math.sin(t * 3); arrow(cx - 110, j.top - 50, cx - 110, j.top - 4, ACC, 5, 1); arrow(cx - 110, j.bot + 50, cx - 110, j.bot + 4, ACC, 5, 1); arrow(cx + 60, j.ys[1] + 15, cx + 60 + 70 * k, j.ys[1] + 15, HOT, 5, 1); fx('摩擦', cx + 150, j.ys[1] - 4, 22, ACC, tt - 1); }
      else { ctx.strokeStyle = HOT; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 15, j.ys[1] + 4); ctx.lineTo(cx - 15, j.ys[1] + 26); ctx.stroke(); arrow(cx + 120, j.ys[1] + 15, cx + 30, j.ys[1] + 15, HOT, 5, 1); fx('孔の壁に当たる', cx + 130, j.ys[1] - 30, 21, HOT, tt - 1); }
      txt(a, cx, 445, 28, 900, col, 'center'); b.split('\n').forEach((s, k) => txt(s, cx, 490 + k * 32, 21, 700, '#4a5262', 'center')); ctx.globalAlpha = 1; });
    headline('ボルト接合は[2種類]。力の伝え方が違う', t);
  }});

  S.push({name: '高力ボルトの種類', d: 19, draw: sc.table('[JIS形]と[トルシア形]', ['', 'JIS形（高力六角ボルト）', 'トルシア形'], [
    ['規格・等級', 'JIS B 1186　F10T（2種）', '大臣認定品　S10T'],
    ['頭の形', '六角', '丸頭＋ピンテール'],
    ['座金', '頭側とナット側に1枚ずつ', 'ナット側に1枚'],
    ['本締め', 'ナット回転法 か トルク法', 'ピンテールが破断するまで'],
    ['締付け後の確認', '回転量 または トルク値', 'ピンテール破断・マーク']], '溶融亜鉛めっき高力ボルトはF8T相当（認定品）で、ナット回転法で締める', [230, 430, 420])});

  S.push({name: '摩擦で力を伝える', d: 19, draw(t) {
    plain(); const j = joint(380, 260, t, {w: 420});
    const N = eo(cl((t - 1) / 3)); txt('軸力', 380, 200, 22, 900, ACC, 'center');
    for (let k = 0; k < 3; k++) { const x = 270 + k * 110; if (k === 1) continue; arrow(x, j.top - 60, x, j.top - 60 + 50 * N, ACC, 5, 1); arrow(x, j.bot + 60, x, j.bot + 60 - 50 * N, ACC, 5, 1); }
    if (t > 4.5) { const s = .5 + .5 * Math.sin(t * 2.5); arrow(380 - 240, j.ys[1] + 15, 380 - 240 - 60 * s, j.ys[1] + 15, HOT, 5, 1); arrow(380 + 240, j.ys[1] + 15, 380 + 240 + 60 * s, j.ys[1] + 15, HOT, 5, 1); }
    if (t > 6) box(690, 200, 500, 180, [['すべり耐力 ＝ すべり係数 × 軸力 × 摩擦面の数', 21, 900, INK], ['JIS形・トルシア形：0.45以上（7.4.2）', 21, 900, ACC], ['溶融亜鉛めっき：0.40以上（7.12.5）', 21, 900, ACC]], t - 6);
    if (t > 9) box(690, 380, 500, 170, [['軸力が足りない → すべる', 22, 800, HOT], ['摩擦面が汚れている → すべる', 22, 800, HOT], ['だから「締付け」と「摩擦面」を管理する', 21, 800, INK]], t - 9);
    headline('[軸力]で押し付け、[摩擦]で伝える', t);
  }});

  S.push({name: '摩擦面の処理', d: 18, draw: sc.compare('[摩擦面]は、すべる面にしない', [
    ['', '良い摩擦面', ['ミルスケールを除いて一様な赤錆', 'ブラストで表面粗さ50μmRz以上', 'フィラープレートも同じ処理'], GRN],
    ['', 'だめな摩擦面', ['塗装・油・浮き錆が残っている', 'まくれ・ひずみ・へこみ', '1mmを超える肌すきをそのまま'], HOT]], '1mmを超える肌すきはフィラープレートを入れる。孔が合わなければ添え板を替える')});

  S.push({name: '座金とナットの向き', d: 19, draw(t) {
    plain();
    const one = (cx, ok, tt) => { if (tt <= 0) return; ctx.globalAlpha = cl(tt / .4);
      ctx.fillStyle = '#cfd6df'; ctx.fillRect(cx - 150, 215, 300, 46); ctx.strokeStyle = STD; ctx.lineWidth = 2; ctx.strokeRect(cx - 150, 215, 300, 46); txt('部材', cx - 165, 238, 19, 800, P2, 'right');
      ctx.fillStyle = STL; ctx.fillRect(cx - 16, 261, 32, 190);
      const wy = 261, wh = 26; ctx.fillStyle = '#e9edf2'; ctx.fillRect(cx - 80, wy, 160, wh); ctx.strokeStyle = STD; ctx.strokeRect(cx - 80, wy, 160, wh);
      const cy = ok ? wy + wh - 7 : wy; ctx.fillStyle = ORG; ctx.fillRect(cx - 80, cy, 160, 7);
      const ny = wy + wh, nh = 50; ctx.fillStyle = STD; ctx.fillRect(cx - 62, ny, 124, nh);
      const my = ok ? ny + nh - 7 : ny; ctx.fillStyle = BLUE; ctx.fillRect(cx - 62, my, 124, 7);
      txt('座金', cx + 95, wy + 13, 19, 800, INK); txt('ナット', cx + 77, ny + 25, 19, 800, INK);
      txt(ok ? '面取り面（橙）→ ナット側' : '面取り面（橙）→ 部材側', cx, 485, 21, 800, ok ? INK : HOT, 'center');
      txt(ok ? '等級表示（青）→ 外側' : '等級表示（青）→ 内側', cx, 518, 21, 800, ok ? INK : HOT, 'center');
      ctx.globalAlpha = 1; };
    one(330, true, t - .5); one(930, false, t - 3.5);
    if (t > 1) check(330, 180, t - 1);
    if (t > 4) { ctx.strokeStyle = HOT; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(910, 160); ctx.lineTo(950, 200); ctx.moveTo(950, 160); ctx.lineTo(910, 200); ctx.stroke(); }
    if (t > 7) box(160, 545, 960, 64, [['逆向き（裏使い）はトルク係数が変わり、共回り・軸力のばらつきの原因になる', 21, 800, INK]], t - 7);
    headline('[座金]は面取り側をナットへ。ナットは表示を外へ', t);
  }});

  S.push({name: 'ボルトの長さと余長', d: 18, draw(t) {
    plain(); const j = joint(330, 230, t, {w: 300});
    if (t > 1) { ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(150, j.top); ctx.lineTo(150, j.bot); ctx.stroke(); txt('締付け長さ', 140, (j.top + j.bot) / 2, 20, 800, ACC, 'right'); }
    if (t > 2.5) { const y0 = j.bot + 33, y1 = j.bot + 44; ctx.strokeStyle = HOT; ctx.lineWidth = 4; ctx.strokeRect(330 - 22, y0, 44, y1 - y0 + 6); fx('余長：ねじ1〜6山', 470, y1 + 2, 22, HOT, t - 2.5); }
    if (t > 4) { const rows = [['ねじの呼び', 'トルシア形', 'JIS形'], ['M16', '25', '30'], ['M20', '30', '35'], ['M22', '35', '40'], ['M24', '40', '45']];
      txt('締付け長さに加える長さ（mm）', 700, 205, 21, 800, INK);
      rows.forEach((r, i) => { const y = 235 + i * 50, tt = t - 4 - i * .3; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i ? '#fff' : '#e3e8ef'; ctx.fillRect(700, y, 450, 44);
        r.forEach((c, k) => txt(c, 775 + k * 150, y + 23, 21, i ? 700 : 900, INK, 'center')); ctx.globalAlpha = 1; }); }
    foot('加えた長さに最も近い規格長さを選ぶ。短いとナットに掛からず、長すぎると締め切れない', t - 9);
    headline('[ボルトの長さ]は、締付け長さに足して選ぶ', t);
  }});

  S.push({name: '締付けの手順', d: 18, draw: sc.flow('締付けは[3段階]で進める', [
    ['仮ボルト', '板を密着させる'], ['一次締め', '群の中央から外へ'], ['マーキング', 'ボルト・ナット・座金・母材に一直線'], ['本締め', 'JIS形は回転量かトルク、トルシア形はピンテール破断まで']], '一次締めのあとに必ずマーク。締め忘れと異常を後から目で確かめられる')});

  S.push({name: '一次締めトルク', d: 16, draw(t) {
    plain();
    const R = [['M12', 50], ['M16', 100], ['M20', 150], ['M22', 150], ['M24', 200]];
    txt('一次締付けトルク（約・N·m）', 200, 205, 22, 800, INK);
    R.forEach(([l, v], i) => { const y = 235 + i * 66, tt = t - .5 - i * .4; txt(l, 250, y + 25, 26, 900, INK, 'right'); if (tt <= 0) return; const k = eo(tt / .5);
      ctx.fillStyle = ACC; ctx.fillRect(280, y, v * 3.2 * k, 50); if (k > .9) txt('約' + v, 296 + v * 3.2, y + 25, 24, 900, ACC); });
    if (t > 4) box(1000 - 140, 230, 400, 230, [['一次締めの目的', 24, 900, INK], ['板のすき間をなくし', 21, 700, '#4a5262'], ['ボルトごとの締まり具合を', 21, 700, '#4a5262'], ['そろえてから本締めへ', 21, 700, '#4a5262']], t - 4);
    foot('値は公共建築工事標準仕様書（令和7年版）の一次締めトルク。採用する仕様書・特記で確認する', t - 7);
    headline('[一次締め]のトルクは、径で決まる', t);
  }});

  S.push({name: 'トルクと軸力', d: 20, draw(t) {
    plain();
    txt('T ＝ k × d × N', 640, 210, 46, 900, ACC, 'center');
    [['T', '締付けトルク'], ['k', 'トルク係数値'], ['d', 'ねじの呼び径'], ['N', '軸力']].forEach(([a, b], i) => { const tt = t - 1 - i * .5; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); const x = 200 + i * 230;
      ctx.fillStyle = '#fff'; rr(x, 255, 200, 70, 12); ctx.fill(); txt(a, x + 34, 290, 30, 900, ACC, 'center'); txt(b, x + 64, 290, 20, 800, INK); ctx.globalAlpha = 1; });
    if (t > 4) box(140, 350, 480, 200, [['トルク係数値（JIS B 1186）', 22, 900, INK], ['A種：0.110〜0.150', 22, 800, '#4a5262'], ['B種：0.150〜0.190', 22, 800, '#4a5262'], ['ねじと座面の摩擦で変わる', 20, 700, HOT]], t - 4);
    if (t > 8) box(660, 350, 480, 200, [['計算例（M20・F10T）', 22, 900, INK], ['0.13 × 20mm × 182kN', 22, 800, '#4a5262'], ['≒ 473 N·m', 30, 900, ACC], ['実際は施工前の確認で決める', 20, 700, P2]], t - 8);
    foot('同じトルクでも、油・錆・座金の裏使いで k が変わると軸力が変わる', t - 13);
    headline('[トルク]は軸力そのものではない', t);
  }});

  S.push({name: 'JIS形の本締め', d: 19, draw(t) {
    plain();
    // 左：ナット回転法
    const cx = 330, cy = 330, r = 70, ang = cl((t - 1) / 3) * 2 * Math.PI / 3;
    txt('ナット回転法', cx, 200, 28, 900, ACC, 'center');
    mark(cx, cy, r, {nut: ang, wsh: 0, bolt: 0}, t);
    if (t > 1) { ctx.strokeStyle = ORG; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r + 40, -Math.PI / 2, -Math.PI / 2 + ang); ctx.stroke(); }
    if (t > 4) { txt('規定値 120° → 確認範囲 90～150°', cx, 459, 21, 900, INK, 'center'); txt('M12：規定値 60° → 確認範囲 60～90°', cx, 494, 20, 900, ACC, 'center'); txt('ボルト長さがねじ径の5倍超：特記', cx, 529, 16, 800, '#4a5262', 'center'); }
    // 右：トルクコントロール法
    if (t > 6) box(680, 220, 480, 260, [['トルクコントロール法', 28, 900, BLUE], ['施工前の確認で基準トルクを決め', 21, 700, '#4a5262'], ['トルクレンチで締める', 21, 700, '#4a5262'], ['著しいばらつきがある群', 20, 900, HOT], ['その群の全数：基準との差 ±10%以内', 20, 900, INK], ['レンチは毎日作業前に調整・記録', 20, 700, P2]], t - 6);
    foot('同じボルト群で2つの方法を混ぜない。検査の物差しが違う', t - 11);
    headline('[JIS形]は、回転量かトルクで締める', t);
  }});

  S.push({name: 'トルシア形の本締め', d: 18, draw(t) {
    plain(); const broken = t > 5;
    const j = joint(330, 230, t, {w: 320, tor: true, broken});
    if (!broken && t > 1.5) { ctx.fillStyle = INK; ctx.fillRect(330 - 50, j.bot + 30, 100, 60); txt('専用レンチ', 330, j.bot + 60, 19, 800, '#fff', 'center'); }
    if (broken) { const k = cl((t - 5) / 1.2); ctx.save(); ctx.translate(330 + k * 80, j.bot + 60 + k * 90); ctx.rotate(k * 1.4); ctx.fillStyle = STL; ctx.fillRect(-10, -10, 20, 34); ctx.restore(); fx('ピンテール破断', 520, j.bot + 60, 24, HOT, t - 5); }
    if (t > 7) box(700, 210, 460, 300, [['締付け後の確認', 26, 900, INK], ['・ピンテールが破断している', 21, 800, '#4a5262'], ['・マークで共回り・軸回りがない', 21, 800, '#4a5262'], ['・ナット回転量が群の平均 ±30°', 21, 800, '#4a5262'], ['・余長がねじ1〜6山', 21, 800, '#4a5262']], t - 7);
    headline('[トルシア形]は、ピンテールが切れるまで', t);
  }});

  S.push({name: 'マーキングで分かること', d: 20, draw(t) {
    plain();
    const C = [['正常', {nut: 2.1, wsh: 0, bolt: 0}, GRN], ['共回り', {nut: 2.1, wsh: 2.1, bolt: 0}, HOT], ['軸回り', {nut: 2.1, wsh: 0, bolt: 2.1}, HOT], ['締め忘れ', {nut: 0, wsh: 0, bolt: 0}, ORG]];
    C.forEach(([l, a, col], i) => { const tt = t - .6 - i * 1.5; if (tt <= 0) return; ctx.globalAlpha = cl(tt / .4); mark(190 + i * 300, 330, 60, a, tt, l, col); ctx.globalAlpha = 1; });
    if (t > 7) box(120, 470, 1040, 120, [['共回り：座金もナットと一緒に回った　　軸回り：ボルトごと回った', 21, 800, INK], ['どちらも軸力が確かでない → そのセットは新品に替えて締め直す', 22, 900, HOT]], t - 7);
    headline('[マーク]のずれで、締付けの異常を見つける', t);
  }});

  S.push({name: '標準ボルト張力', d: 15, draw(t) {
    plain(); const R = [['M16', 117], ['M20', 182], ['M22', 226], ['M24', 262]];
    txt('標準ボルト張力（kN）　F10T・S10T', 200, 205, 22, 800, INK);
    R.forEach(([l, v], i) => { const y = 240 + i * 80, tt = t - .5 - i * .4; txt(l, 250, y + 28, 26, 900, INK, 'right'); if (tt <= 0) return; const k = eo(tt / .5);
      ctx.fillStyle = BLUE; ctx.fillRect(280, y, v * 2.4 * k, 56); if (k > .9) txt(v + ' kN', 296 + v * 2.4, y + 28, 24, 900, BLUE); });
    if (t > 4) box(980 - 140, 250, 400, 200, [['M22なら約226kN', 24, 900, INK], ['約23トンの重さに', 21, 700, '#4a5262'], ['相当する力で', 21, 700, '#4a5262'], ['板を押し付けている', 21, 700, '#4a5262']], t - 4);
    headline('締付けの目標は[標準ボルト張力]', t);
  }});

  S.push({name: 'やってはいけないこと', d: 17, draw: sc.ng('高力ボルトで[やってはいけない]こと', [
    ['使ったセットを再使用する', '締め直しは必ず新品のセットで'],
    ['包装を早く開けて放置', '使う直前に開封。余りは再包装して保管'],
    ['試験に使ったボルトを本接合に', '施工法確認・機器調整用は流用しない'],
    ['着氷・雨の中で締める', 'トルク係数が変わる。措置がなければ締めない']], 'セットはボルト・ナット・座金で1組。部品を入れ替えない')});

  S.push({name: '緩みのしくみ', d: 18, draw: sc.cards('ボルトが[緩む]理由', [
    ['なじみ（初期の緩み）', '座面やねじの凹凸がつぶれ\n締めた直後より軸力が下がる', ORG],
    ['回転緩み', '振動や繰返しの力で\nナットが少しずつ戻る', HOT],
    ['高力ボルト', '高い軸力と摩擦で\n板がずれにくく緩みにくい', ACC],
    ['普通ボルト', '軸力が小さい\n戻り止めが必要', BLUE]], '緩み止めは「締める力」と「戻らない仕組み」の組み合わせ')});

  S.push({name: '法令の戻り止め', d: 20, draw(t) {
    plain();
    box(110, 185, 1060, 110, [['建築基準法施行令 第67条 第1項：鋼材の接合は 高力ボルト・溶接・リベット等が原則', 21, 900, INK], ['ただし、軒の高さ9m以下・張り間13m以下（延べ3,000㎡以下）等の建築物は、緩まない措置をした普通ボルト可', 19, 700, '#4a5262']], t - .3);
    const M = [['コンクリートに埋め込む', P2], ['ナットを溶接する', P2], ['ナットを二重に使う', HOT], ['同等以上の戻り止め', P2]];
    M.forEach(([l, col], i) => { const tt = t - 3 - i * .8; if (tt <= 0) return; const x = 120 + i * 265; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = col === HOT ? '#fde3df' : '#fff'; rr(x, 330, 240, 110, 14); ctx.fill();
      if (col === HOT) { ctx.strokeStyle = HOT; ctx.lineWidth = 4; ctx.stroke(); } txt('措置' + (i + 1), x + 120, 360, 19, 800, P2, 'center'); txt(l, x + 120, 405, 22, 900, col === HOT ? HOT : INK, 'center'); ctx.globalAlpha = 1; });
    foot('2025年4月から、告示（令和6年第955号）の基準に合う小規模な鉄骨造も対象に加わった', t - 9);
    headline('普通ボルトには[戻り止め]が要る', t);
  }});

  S.push({name: '二重ナットの締め方', d: 21, draw(t) {
    plain(); const cx = 330;
    ctx.fillStyle = '#cfd6df'; ctx.fillRect(cx - 170, 430, 340, 50); txt('ベースプレート等', cx - 100, 455, 18, 700, P2, 'center');
    ctx.fillStyle = STL; ctx.fillRect(cx - 18, 200, 36, 280);
    ctx.strokeStyle = STD; ctx.lineWidth = 1.5; for (let y = 205; y < 420; y += 7) { ctx.beginPath(); ctx.moveTo(cx - 18, y); ctx.lineTo(cx + 18, y + 3); ctx.stroke(); }
    ctx.fillStyle = '#e9edf2'; ctx.fillRect(cx - 60, 418, 120, 12);
    const ln = cl((t - 1) / 2), un = cl((t - 4) / 2);
    const yl = lerp(260, 380, ln), yu = lerp(180, 340, un);
    ctx.fillStyle = STD; ctx.fillRect(cx - 50, yl, 100, 38); txt('下ナット', cx + 70, yl + 19, 19, 800, INK);
    if (t > 4) { ctx.fillStyle = '#4f5b6b'; ctx.fillRect(cx - 50, yu, 100, 38); txt('上ナット', cx + 70, yu + 19, 19, 800, INK); }
    if (t > 7) { arrow(cx - 90, 360, cx - 90, 340, HOT, 5, 1); arrow(cx - 90, 344, cx - 90, 366, ACC, 5, 1); fx('押し合って固定', cx - 150, 300, 21, HOT, t - 7); }

    if (t > 3) box(640, 190, 540, 340, [['露出柱脚のアンカーボルト例（日建連）', 22, 900, INK], ['① 下ナットを一次締め（M16〜M22で約70N·m）', 20, 700, '#4a5262'], ['② マーキング', 20, 700, '#4a5262'], ['③ 下ナットを10〜30°追い締め', 20, 700, '#4a5262'], ['④ 上ナットを締めて戻り止め', 20, 700, '#4a5262'], ['上ナットだけ締めても効かない', 21, 900, HOT], ['手順は施工要領書で決めておく', 20, 800, ACC]], t - 3);
    headline('[二重ナット]：露出柱脚の一例', t);
  }});

  S.push({name: '普通ボルトの確認', d: 15, draw: sc.table('[普通ボルト]で確かめること', ['項目', '確認'], [
    ['座金', 'ボルト頭の下とナットの下に入っている'],
    ['締付け', '緩み・ずれのないように締めた'],
    ['余長', 'ナットの外にねじが3山以上出ている'],
    ['戻り止め', '二重ナット等の有効な戻り止めがある']], '母屋・胴縁など二次部材も、設計図書の指定どおりか見る', [260, 780])});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['摩擦で伝える', '軸力と\n摩擦面', ACC], ['座金の向き', '面取り側を\nナットへ', ORG], ['マーク', '共回り・\n軸回り', HOT], ['二重ナット', '施工要領で\n確認', BLUE]], '値は採用する仕様書・特記・製品の条件で確認する')});
