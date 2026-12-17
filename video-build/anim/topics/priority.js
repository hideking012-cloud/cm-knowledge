  // 優先順位の決め方 12の型（CMの実務スキル）
  const P2 = '#5b6474', P3 = '#8a93a3', P4 = '#b0b8c6', ORG = '#e09a00';
  function typeTag(n, name, t) { pill('型' + n + '｜' + name, 70, 150, t, {bg: ACC, size: 22}); }
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }

  S.push({name: 'タイトル', d: 7, draw: sc.title('優先順位の決め方', '12の型を、場面で使い分ける', '自分の1日 ／ 効く所 ／ チームで決める ／ 流れと決め方 ― 4つの場面と12の型', 'CM知識一覧｜実務スキル')});

  S.push({name: '12の型の地図', d: 16, draw: sc.cards('12の型を[4つの場面]に分ける', [
    ['自分の1日を組む', '型1〜4　カエル・緊急と重要\nアイビー・リー・2分ルール', ACC],
    ['効く所を見つける', '型5〜7　パレート・狩野モデル\nペイオフ・マトリクス', BLUE],
    ['チームで決める', '型8〜9　ドット投票・RICE\n意見を数と点にする', ORG],
    ['流れと決め方を整える', '型10〜12　制約理論・MoSCoW\n一方通行のドア', GRN]], '型は道具。場面に合うものを1つ選んで使う')});

  S.push({name: '型1 カエルを食べる', d: 17, draw(t) {
    plain(); typeTag(1, 'カエルを食べる（Eat the Frog）', t);
    const X = h => 260 + (h - 9) * 95, row = (y, lab, blocks, tt, col) => {
      txt(lab, 240, y + 30, 22, 800, col, 'right'); ctx.fillStyle = '#e3e8ef'; ctx.fillRect(X(9), y, X(18) - X(9), 60);
      blocks.forEach(([a, b, c, l], i) => { const k = tt - i * .5; if (k <= 0) return; ctx.globalAlpha = eo(k / .4); ctx.fillStyle = c; ctx.fillRect(X(a), y, X(b) - X(a) - 3, 60); txt(l, (X(a) + X(b)) / 2, y + 31, 19, 800, '#fff', 'center'); ctx.globalAlpha = 1; });
    };
    for (let h = 9; h <= 18; h += 3) txt(h + '時', X(h), 205, 18, 700, P2, 'center');
    row(225, 'いつも', [[9, 12, P3, 'メール・電話'], [12, 15, P3, '打合せ・雑務'], [15, 17, P4, '割り込み'], [17, 18, HOT, '査定…']], t - 1, HOT);
    row(330, 'この型', [[9, 11, ACC, '査定根拠表'], [11, 13, P3, 'メール'], [13, 16, P3, '打合せ'], [16, 18, P4, '軽い仕事']], t - 4, ACC);
    if (t > 3) fx('重い仕事が夕方に残る', 900, 305, 24, HOT, t - 3);
    if (t > 6.5) fx('昼前に終わる', 520, 412, 26, ACC, t - 6.5);
    if (t > 8) box(170, 455, 940, 120, [['いちばん重く、後回しにしがちな1つを朝の最初に', 27, 900, INK], ['決めるのは前日の夕方。朝は迷わず着手する', 22, 700, '#4a5262']], t - 8);
    headline('[重い1つ]を、朝いちばんに', t);
  }});

  S.push({name: '型2 緊急と重要', d: 17, draw(t) {
    plain(); typeTag(2, 'アイゼンハワー・マトリクス', t);
    const x0 = 250, y0 = 205, w = 420, h = 180;
    txt('急ぐ', x0 + w / 2, y0 - 16, 21, 800, P2, 'center'); txt('急がない', x0 + w * 1.5 + 20, y0 - 16, 21, 800, P2, 'center');
    txt('重要', x0 - 18, y0 + h / 2, 21, 800, P2, 'right'); txt('重要でない', x0 - 18, y0 + h * 1.5 + 20, 21, 800, P2, 'right');
    [['すぐやる', '現場からの漏水連絡', HOT], ['予定に入れる', '長納期設備の承認準備', ACC], ['まとめる・任せる', '定型の日程調整', P3], ['やめる', '資料の過剰な体裁直し', P4]].forEach(([a, b, c], i) => {
      const tt = t - .6 - i * 1.4; if (tt <= 0) return; const x = x0 + (i % 2) * (w + 20), y = y0 + Math.floor(i / 2) * (h + 20);
      ctx.globalAlpha = cl(tt / .3); ctx.fillStyle = c; rr(x, y, w, h, 16); ctx.fill(); txt(a, x + w / 2, y + h / 2 - 22, 30, 900, '#fff', 'center'); txt(b, x + w / 2, y + h / 2 + 26, 22, 600, '#fff', 'center'); ctx.globalAlpha = 1; });
    if (t > 7) { ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 8; rr(x0 + w + 16, y0 - 4, w + 8, h + 8, 18); ctx.stroke(); }
    foot('大事だが急がない仕事は、締切が来る前に時間を押さえる', t - 9);
    headline('急ぐ仕事より、[大事な仕事]を先に', t);
  }});

  S.push({name: '型3 アイビー・リー', d: 17, draw(t) {
    plain(); typeTag(3, 'アイビー・リー・メソッド', t);
    const L = ['査定根拠表をまとめる', '稟議資料の比較表', '施工者への質問メール', '定例の議事録', '長納期品の納期確認', '立替経費の精算'];
    const x = 300, y0 = 200, rh = 62; txt('明日やる6つ（前日の夕方に、大事な順）', x, 182, 22, 800, INK);
    const done = Math.floor(cl((t - 6) / 4) * 2.99);
    L.forEach((s, i) => { const tt = t - .5 - i * .5; if (tt <= 0) return; const y = y0 + i * rh;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i === done ? '#e6f5f2' : '#fff'; rr(x, y + 8, 620, rh - 10, 10); ctx.fill();
      if (i === done && t > 6) { ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); }
      txt(String(i + 1), x + 30, y + rh / 2 + 3, 24, 900, ACC, 'center'); txt(s, x + 64, y + rh / 2 + 3, 24, 700, i < done ? P3 : INK);
      if (i < done) check(x + 580, y + rh / 2 + 3, t - 6 - i * 1.3); else if (i === done && t > 6) txt('今ここ', x + 600, y + rh / 2 + 3, 20, 900, ACC, 'right');
      ctx.globalAlpha = 1; });
    if (t > 10) { arrow(960, y0 + 4.5 * rh, 1040, y0 + 4.5 * rh, P2, 4, t - 10); txt('残りは', 1110, y0 + 4.3 * rh - 10, 21, 800, P2, 'center'); txt('翌日のリストへ', 1110, y0 + 4.7 * rh + 6, 21, 800, P2, 'center'); }
    foot('1つ終えるまで次に移らない。6つは目安で、件数より順番が大事', t - 12);
    headline('明日やる[6つ]を、今日のうちに書く', t);
  }});

  S.push({name: '型4 2分ルール', d: 16, draw(t) {
    plain(); typeTag(4, '2分ルール', t);
    docIcon(470, 190, 90, 110, 'メール', t - .5, P2); docIcon(580, 190, 90, 110, 'メモ', t - .8, P2); docIcon(690, 190, 90, 110, '依頼', t - 1.1, P2);
    if (t > 2) { ctx.globalAlpha = eo((t - 2) / .3); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(560, 365, 34, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(560, 365); ctx.lineTo(560 + Math.sin(t * 2) * 24, 365 - Math.cos(t * 2) * 24); ctx.stroke(); txt('2分で済む？', 610, 366, 30, 900, INK); ctx.globalAlpha = 1; }
    if (t > 3.5) { arrow(560, 405, 360, 455, ACC, 5, t - 3.5); arrow(720, 405, 920, 455, P2, 5, t - 3.5); }
    if (t > 4.5) box(160, 470, 420, 130, [['はい → 今やる', 28, 900, ACC], ['日程の返信・承認1件', 22, 700, '#4a5262']], t - 4.5);
    if (t > 6) box(700, 470, 420, 130, [['いいえ → 予定に入れる', 28, 900, P2], ['見積書の精査・図面確認', 22, 700, '#4a5262']], t - 6);
    foot('受信を処理する時間に使う。集中枠の最中は、メモして後で', t - 9);
    headline('[2分]で済むなら、その場でやる', t);
  }});

  S.push({name: '型5 パレート', d: 18, draw(t) {
    plain(); typeTag(5, 'パレートの法則（80:20）', t);
    const D = [['内装', 3400], ['空調', 2300], ['電気', 800], ['衛生', 600], ['仮設', 400], ['解体', 300], ['家具', 100], ['サイン', 50], ['清掃', 30], ['雑', 20]];
    txt('架空の客室改修見積もり　工種別の金額（万円、合計8,000）', 160, 192, 21, 700, P2);
    D.forEach(([l, v], i) => { const tt = t - .6 - i * .25, y = 215 + i * 38; txt(l, 230, y + 15, 20, 800, INK, 'right');
      if (tt > 0) { const k = eo(tt / .5), c = i < 2 ? ACC : P4; ctx.fillStyle = c; ctx.fillRect(250, y, v * .17 * k, 28); if (k > .9) txt(v.toLocaleString(), 258 + v * .17, y + 15, 18, 800, i < 2 ? ACC : P2); } });
    if (t > 4.5) { ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(900, 215); ctx.lineTo(920, 215); ctx.lineTo(920, 291); ctx.lineTo(900, 291); ctx.stroke(); fx('上位2工種で約7割', 1060, 253, 28, ACC, t - 4.5); }
    if (t > 7) box(700, 360, 500, 200, [['金額の大きい順に並べ', 25, 900, INK], ['上から査定・VE検討する', 25, 900, ACC], ['80:20は目安。数字で確かめる', 20, 700, '#4a5262']], t - 7);
    headline('[効く少数]に、時間を集中する', t);
  }});

  S.push({name: '型6 狩野モデル', d: 18, draw(t) {
    plain(); typeTag(6, '狩野モデル', t);
    const R = [['当たり前品質', '漏水しない・お湯が出る・静か', 'ないと強い不満、あってもふつう', HOT], ['一元的品質', '販売停止の日数が短い工程', '良いほど満足、悪いほど不満', BLUE], ['魅力的品質', '地元素材を使ったアート壁', 'なくても不満なし、あると嬉しい', GRN]];
    R.forEach(([a, b, c, col], i) => { const tt = t - .6 - i * 1.6; if (tt <= 0) return; const y = 195 + i * 128, dx = (1 - eo(tt / .4)) * 40;
      ctx.save(); ctx.globalAlpha = cl(tt / .25); ctx.translate(dx, 0); ctx.fillStyle = '#fff'; rr(110, y, 1060, 108, 14); ctx.fill();
      if (i === 0 && t > 6) { ctx.strokeStyle = HOT; ctx.lineWidth = 5; ctx.stroke(); }
      ctx.fillStyle = col; rr(110, y, 230, 108, [14, 0, 0, 14]); ctx.fill(); txt(a, 225, y + 54, 26, 900, '#fff', 'center');
      txt(b, 370, y + 38, 25, 800, INK); txt(c, 370, y + 76, 21, 600, '#4a5262'); ctx.restore(); });
    if (t > 6) fx('ここを先に', 1080, 160, 26, HOT, t - 6);
    foot('客室改修なら、まず防水・設備の当たり前を満たす。苦情の記録から拾う', t - 8);
    headline('[当たり前]を、先に満たす', t);
  }});

  S.push({name: '型7 ペイオフ', d: 17, draw(t) {
    plain(); typeTag(7, 'ペイオフ・マトリクス', t);
    const x0 = 300, x1 = 1100, y0 = 200, y1 = 600, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    if (t > .4) { ctx.fillStyle = '#e1f3ef'; ctx.fillRect(x0, y0, mx - x0, my - y0); arrow(x0, y1, x1 + 20, y1, INK, 4, 1); arrow(x0, y1, x0, y0 - 20, INK, 4, 1);
      txt('手間 →', x1 - 20, y1 + 28, 21, 800, INK, 'right'); txt('効き目', x0 - 20, y0 + 10, 21, 800, INK, 'right');
      txt('ここから', x0 + 20, y0 + 30, 26, 900, ACC); txt('計画して', x1 - 10, y0 + 30, 22, 800, P2, 'right'); txt('すきま時間に', x0 + 20, y1 - 26, 20, 700, P3); txt('やらない', x1 - 10, y1 - 26, 20, 700, P3, 'right'); }
    const pts = [['案内サインの追加', 420, 300], ['客室の照明ランプ交換', 470, 360], ['空調機の更新', 880, 270], ['ロビー全面改装', 950, 470], ['植栽の植え替え', 860, 545]];
    pts.forEach(([l, x, y], i) => { const tt = t - 1.5 - i * .8; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = x < mx && y < my ? ACC : INK;
      ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill(); txt(l, x + 18, y, 21, 800, ctx.fillStyle); ctx.globalAlpha = 1; });
    foot('点の位置は1つずつ決めず、案どうしを比べて置く', t - 7);
    headline('[手軽でよく効く]ものから', t);
  }});

  S.push({name: '型8 ドット投票', d: 17, draw(t) {
    plain(); typeTag(8, 'ドット投票', t);
    txt('改修メニューの候補（架空）　6人 × 3票 ＝ 18票', 200, 195, 22, 700, P2);
    const V = [['客室トイレの更新', 7], ['ロビー照明の改善', 5], ['喫煙所の移設', 3], ['外構の植栽', 2], ['自販機コーナー', 1]];
    V.forEach(([l, v], i) => { const y = 220 + i * 74, tt = t - .5 - i * .3; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(200, y, 760, 60, 12); ctx.fill(); if (i === 0 && t > 6) { ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); }
      txt(l, 222, y + 31, 23, 800, INK); const n = Math.min(v, Math.floor(cl((t - 2.5) / 3) * 7.99));
      for (let k = 0; k < n; k++) { ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(520 + k * 40, y + 30, 14, 0, Math.PI * 2); ctx.fill(); }
      if (t > 5.5) txt(v + '票', 940, y + 31, 24, 900, INK, 'right'); ctx.globalAlpha = 1; });
    if (t > 6) fx('候補の順位', 1090, 250, 26, ACC, t - 6);
    foot('票は全員が黙って一斉に貼る。決めるのは決裁権者（発注者）', t - 8.5);
    headline('[みんなの票]で、候補を絞る', t);
  }});

  S.push({name: '型9 RICE', d: 19, draw(t) {
    plain(); typeTag(9, 'RICEスコア', t);
    [['R', '届く人数'], ['I', '効き目'], ['C', '確信度'], ['E', '手間']].forEach(([a, b], i) => { const x = 230 + i * 210; ctx.fillStyle = '#fff'; rr(x, 180, 150, 78, 12); ctx.fill();
      txt(a, x + 75, 204, 24, 900, ACC, 'center'); txt(b, x + 75, 236, 20, 800, INK, 'center'); if (i < 3) txt(i < 2 ? '×' : '÷', x + 180, 219, 30, 900, P2, 'center'); });
    txt('＝ 点', 1080, 219, 30, 900, ACC, 'center');
    const R = [['ロビー全面改装', '200,000 × 2 × 50% ÷ 20', '10,000', 1, 3], ['客室Wi-Fiの増強', '80,000 × 2 × 80% ÷ 4', '32,000', 2, 2], ['朝食会場の混雑案内', '50,000 × 1 × 100% ÷ 1', '50,000', 3, 1]];
    txt('感覚の順位', 200, 300, 20, 800, P2); txt('点の順位', 1090, 300, 20, 800, P2, 'right');
    R.forEach(([a, b, c, s, r], i) => { const y = 320 + i * 96, tt = t - 1.5 - i * 1.6; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(170, y, 940, 82, 12); ctx.fill(); txt(String(s), 215, y + 41, 32, 900, P2, 'center');
      txt(a, 270, y + 27, 24, 900, INK); txt(b + ' ＝ ' + c + '点', 270, y + 60, 20, 700, '#4a5262');
      if (t > 7) txt(String(r), 1060, y + 41, 36, 900, r === 1 ? ACC : (r === 3 ? HOT : INK), 'center'); ctx.globalAlpha = 1; });
    foot('年単位・人月で条件を統一。必須対応は採点しない', t - 10);
    headline('[点数]にして、比べる', t);
  }});

  S.push({name: '型10 制約理論', d: 18, draw(t) {
    plain(); typeTag(10, '制約理論（TOC）', t);
    const st = [['見積もり受領', '週6件'], ['査定', '週3件'], ['稟議', '週5件'], ['発注', '週6件']];
    const fixd = t > 9;
    st.forEach(([a, b], i) => { const x = 140 + i * 270, y = 250, bad = i === 1 && !fixd; ctx.fillStyle = bad ? '#fde3df' : (i === 1 ? '#e1f3ef' : '#fff'); rr(x, y, 210, 110, 14); ctx.fill();
      ctx.strokeStyle = bad ? HOT : (i === 1 && fixd ? ACC : '#c4ccd8'); ctx.lineWidth = 4; ctx.stroke(); txt(a, x + 105, y + 38, 25, 900, INK, 'center');
      txt(i === 1 && fixd ? '週6件' : b, x + 105, y + 78, 23, 800, bad ? HOT : (i === 1 && fixd ? ACC : P2), 'center'); if (i < 3) arrow(x + 214, y + 55, x + 262, y + 55, P2, 4, t - 1); });
    if (t > 2 && !fixd) { const n = Math.min(9, Math.floor((t - 2) * 1.6)); for (let k = 0; k < n; k++) docIcon(150 + (k % 3) * 62, 390 + Math.floor(k / 3) * 48 - (k % 2) * 8, 54, 64, '', 1, HOT); fx('ここで詰まる', 520, 420, 28, HOT, t - 3); }
    if (fixd) box(250, 410, 780, 150, [['査定の型をそろえる（根拠表の様式・転記の自動化）', 25, 900, INK], ['査定を週6件に改善 → 次は週5件の稟議が制約', 24, 800, ACC]], t - 9);
    headline('[いちばん詰まる所]を、直す', t);
  }});

  S.push({name: '型11 MoSCoW', d: 19, draw(t) {
    plain(); typeTag(11, 'MoSCoW分析', t);
    const R = [['M', 'Must', '必ずやる', '放置できない漏水への対応・法令上の改修', HOT], ['S', 'Should', '重要・代替策あり', '客室の床の張り替え', BLUE], ['C', 'Could', '余裕があれば', 'アクセント照明の追加', P3], ['W', "Won't", '今回はやらない', '家具の全面更新（次期に回す）', INK]];
    R.forEach(([a, b, c, d, col], i) => { const y = 178 + i * 84, tt = t - .5 - i * 1.3; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(150, y, 980, 72, 12); ctx.fill(); if (i === 3 && t > 6) { ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.stroke(); }
      txt(a, 200, y + 32, 40, 900, col, 'center'); txt(b, 200, y + 62, 15, 700, P2, 'center'); txt(c, 260, y + 26, 25, 900, INK); txt(d, 260, y + 56, 21, 700, '#4a5262'); ctx.globalAlpha = 1; });
    if (t > 8) { const k = eo((t - 8) / .8), y = 545 + 12; txt('作業量の配分例（必須項目は削らない）', 150, y - 4, 19, 800, P2);
      [[0, .6, HOT, 'Must 約6割（目安）'], [.6, .8, BLUE, 'Should'], [.8, 1, P3, 'Could']].forEach(([a, b, c, l]) => { ctx.fillStyle = c; ctx.fillRect(150 + a * 980 * k, y + 10, (b - a) * 980 * k - 3, 40); if (k > .95) txt(l, 160 + a * 980, y + 31, 19, 800, '#fff'); }); }
    headline('[やらない事]まで、決める', t);
  }});

  S.push({name: '型12 一方通行のドア', d: 18, draw(t) {
    plain(); typeTag(12, '一方通行のドア', t);
    const P = [['戻せない決定', '一方通行のドア', ['構造・設備の方式選定', '長納期品の発注・契約', '解体・はつり'], '時間をかけ、根拠を残して決める', P2], ['戻せる決定', '行き来できるドア', ['仕上げの色の候補出し', '案内文・掲示の文言', '定例会議の進め方'], '早く決めて、試して直す', ACC]];
    P.forEach(([a, b, list, c, col], i) => { const x = 120 + i * 540, tt = t - .5 - i * 2.5; if (tt <= 0) return; ctx.globalAlpha = cl(tt / .3);
      ctx.fillStyle = i ? '#e1f3ef' : '#e8ebf0'; rr(x, 190, 500, 380, 16); ctx.fill(); if (i) { ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); }
      txt(a, x + 250, 228, 30, 900, col, 'center'); txt(b, x + 250, 266, 21, 700, P2, 'center');
      list.forEach((s, k) => txt('・' + s, x + 60, 320 + k * 44, 23, 700, INK)); arrow(x + 250, 460, x + 250, 500, col, 4, tt - 1); txt(c, x + 250, 535, 24, 900, col, 'center'); ctx.globalAlpha = 1; });
    foot('情報7割はAmazonの目安。安全確認・承認は省略しない', t - 8);
    headline('[戻せる決定]は、速く', t);
  }});

  S.push({name: '場面で選ぶ', d: 17, draw: sc.table('[場面]で、型を選ぶ', ['場面', '使う型'], [
    ['今日の自分の仕事', '1 カエル ／ 2 緊急と重要 ／ 3 アイビー・リー ／ 4 2分'],
    ['改修の範囲を絞る', '5 パレート ／ 6 狩野モデル ／ 7 ペイオフ ／ 11 MoSCoW'],
    ['チームで合意する', '8 ドット投票 ／ 9 RICE'],
    ['業務が滞る', '10 制約理論'],
    ['決められない', '12 一方通行のドア']], '迷ったら、1つの型で決めて、翌週に見直す', [300, 800])});

  S.push({name: '型より先に守るもの', d: 16, draw: sc.compare('型で並べ替えないもの', [
    ['', '型で並べ替えてよい', ['自分の作業の順番', '改善メニューの候補', '資料づくりの手間のかけ方'], P2],
    ['', '型の外で先に確保する', ['安全に関わる対応', '法令上の検査・届出の期限', '契約上の期限と\n発注者の決裁'], HOT]],'点数や投票の結果で、安全・法令・契約の確認を後回しにしない')});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['朝に重い1つ', '前日に\n決めておく', ACC], ['効く少数', '大きい順に\n並べる', BLUE], ['やらない事', 'Won\'tを\n書いて残す', ORG], ['戻せる決定', '速く決めて\n試す', GRN]], '例の金額・人数・点数はすべて架空例です')});
