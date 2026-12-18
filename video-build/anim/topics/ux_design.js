  // UXデザインと顧客理解（CMの実務スキル）— 公的資料・一般的な手法をもとに改修CMの目線で再構成。施設・人物はすべて架空
  const P2 = '#5b6474', P3 = '#8a93a3', P4 = '#c4ccd8', ORG = '#e09a00', PUR = '#6c5ce7', TEAL = '#0f9d9a';
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function lines(s, x, y, size, wt, col, align = 'left', lh) { s.split('\n').forEach((l, k) => txt(l, x, y + k * (lh || size * 1.4), size, wt, col, align)); }
  function tag(s, t) { pill(s, 70, 150, t, {bg: ACC, size: 22}); }
  function pop(t) { return t <= 0 ? 0 : .85 + .15 * eb(t / .35); }
  function node(x, y, w, h, label, t, col = ACC, sub) {
    if (t <= 0) return; const s = pop(t);
    ctx.save(); ctx.globalAlpha = cl(t / .2); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; rr(3, 5, w, h, 12); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, w, h, 12); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    txt(label, w / 2, sub ? h / 2 - 13 : h / 2 + 1, label.length > 12 ? 19 : 22, 800, INK, 'center'); if (sub) txt(sub, w / 2, h / 2 + 17, 17, 600, P2, 'center');
    ctx.restore();
  }
  function head(x, y, w, h, title, col, t) {   // 見出し付きの白い枠
    if (t <= 0) return; const s = pop(t);
    ctx.save(); ctx.globalAlpha = cl(t / .2); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; rr(4, 6, w, h, 16); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, w, h, 16); ctx.fill();
    ctx.fillStyle = col; rr(0, 0, w, 58, [16, 16, 0, 0]); ctx.fill(); txt(title, w / 2, 30, 24, 900, '#fff', 'center');
    ctx.restore();
  }
  function quote(s, x, y, t, col = ACC, size = 22) {   // 吹き出し
    if (t <= 0) return; ctx.save(); ctx.globalAlpha = eo(t / .3); ctx.font = f(800, size);
    const w = ctx.measureText(s).width + 44, h = size + 30;
    ctx.fillStyle = '#fff'; rr(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 14, y + h / 2 - 2); ctx.lineTo(x - 26, y + h / 2 + 16); ctx.lineTo(x + 2, y + h / 2 - 2); ctx.closePath(); ctx.fill();
    txt(s, x, y + 1, size, 800, INK, 'center'); ctx.restore();
  }
  function stick(x, y, s, col, t) {   // 人の記号
    if (t <= 0) return; ctx.save(); ctx.globalAlpha = cl(t / .25); ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y - 34 * s, 13 * s, 0, Math.PI * 2); ctx.fill(); rr(x - 17 * s, y - 18 * s, 34 * s, 40 * s, [14 * s, 14 * s, 4 * s, 4 * s]); ctx.fill(); ctx.restore();
  }

  S.push({name: 'タイトル', d: 8, draw: sc.title('UXデザインと顧客理解', 'ユーザーを知る → 価値を決める → 体験を描く', 'UX ／ 人間中心設計 ／ デザイン思考 ／ インタビュー ／ 上位下位関係分析 ／ VPC ／ 9コマシナリオ', 'CM知識一覧｜実務スキル')});

  S.push({name: '3つの段階', d: 16, draw(t) {
    plain();
    const L = [['知る', 'インタビューを設計し\n行動の奥の本音をつかむ', BLUE, '調査の5項目・対象者\n半構造化・質問の順番'],
               ['決める', '本質的な目的を見つけ\nどの課題に絞るか決める', ORG, '上位下位関係分析\nVPC・UXコンセプト'],
               ['描く', '体験を物語にして\n見せて直す', GRN, '9コマシナリオ\n3つのフィット・再評価']];
    L.forEach(([a, b, c, d], i) => { const tt = t - .6 - i * 2.4; if (tt <= 0) return; const x = 90 + i * 380, y = 190, s = pop(tt);
      ctx.save(); ctx.globalAlpha = cl(tt / .2); ctx.translate(x + 165, y + 170); ctx.scale(s, s); ctx.translate(-165, -170);
      ctx.fillStyle = 'rgba(0,0,0,.15)'; rr(4, 6, 330, 340, 18); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, 330, 340, 18); ctx.fill();
      ctx.fillStyle = c; rr(0, 0, 330, 80, [18, 18, 0, 0]); ctx.fill(); txt('STEP ' + (i + 1), 24, 40, 20, 900, '#fff'); txt(a, 306, 41, 34, 900, '#fff', 'right');
      b.split('\n').forEach((l, k) => txt(l, 165, 130 + k * 36, 24, 800, INK, 'center'));
      ctx.strokeStyle = P4; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, 210); ctx.lineTo(300, 210); ctx.stroke();
      d.split('\n').forEach((l, k) => txt(l, 165, 250 + k * 34, 20, 600, P2, 'center'));
      ctx.restore(); if (i < 2 && tt > .8) arrow(x + 336, y + 170, x + 374, y + 170, P3, 5, tt - .8); });
    if (t > 8.5) { const k = eo((t - 8.5) / .6); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(1040, 560); ctx.bezierCurveTo(1040, 610, 260, 610, 260, 560 + (1 - k) * 40); ctx.stroke(); ctx.setLineDash([]);
      txt('外れたら戻る', 640, 618, 20, 800, ACC, 'center'); }
    foot('前の段階の成果物が、次の段階の材料になる', t - 10);
    headline('[知る → 決める → 描く]の3段階', t);
  }});

  S.push({name: 'UXは線', d: 17, draw(t) {
    plain(); const x0 = 110, x1 = 1170, y = 330;
    const P = [['利用前', '予期', '探す・比べる\n期待がふくらむ', BLUE], ['利用中', '瞬間', '到着・チェックイン\n客室・朝食', ACC], ['利用後', 'エピソード', '写真を見返す\n人に話す・口コミ', ORG], ['全体', '累積', '何度も泊まり\n「また来たい」', GRN]];
    const k = eo(cl((t - .4) / 4)); ctx.strokeStyle = P4; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, k), y); ctx.stroke();
    P.forEach(([a, b, c, col], i) => { const tt = t - .6 - i * 1.1; if (tt <= 0) return; const x = x0 + 120 + i * 280;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      txt(a, x, y - 70, 30, 900, col, 'center'); txt(b + 'のUX', x, y - 38, 18, 700, P2, 'center');
      if (tt > .5) { ctx.globalAlpha = eo((tt - .5) / .3); ctx.fillStyle = '#fff'; rr(x - 120, y + 50, 240, 100, 14); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); lines(c, x, y + 84, 20, 700, INK, 'center', 32); ctx.globalAlpha = 1; } });
    if (t > 1.5) { const px = lerp(x0 + 120, x0 + 960, (Math.sin((t - 1.5) * .7 - Math.PI / 2) + 1) / 2); ctx.fillStyle = HOT; ctx.beginPath(); ctx.arc(px, y, 10, 0, Math.PI * 2); ctx.fill(); }
    if (t > 7) { ctx.globalAlpha = eo((t - 7) / .4); ctx.fillStyle = 'rgba(232,67,47,.12)'; rr(x0 + 290, y - 112, 180, 280, 16); ctx.fill(); ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);
      txt('ここだけ見ても', x0 + 380, y + 196, 20, 800, HOT, 'center'); txt('UXは分からない', x0 + 380, y + 222, 20, 800, HOT, 'center'); ctx.globalAlpha = 1; }
    foot('架空例：ホテルに泊まる。竣工の瞬間や画面1枚ではなく、前後を含めた線で見る', t - 10);
    headline('体験は[点ではなく線]', t);
  }});

  S.push({name: 'UXとUI', d: 17, draw(t) {
    plain(); const cx = 400, cy = 390;
    if (t > .3) { const r = 250 * eo(cl((t - .3) / .6)); ctx.fillStyle = 'rgba(214,51,108,.10)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); }
    if (t > .8) { txt('UX', cx, cy - 18, 64, 900, ACC, 'center'); txt('体験の全体', cx, cy + 34, 22, 800, INK, 'center'); }
    const U = ['予約サイト', '外観・サイン', 'フロント', '客室スイッチ', 'スタッフの声', '館内アプリ'];
    U.forEach((u, i) => { const a = -Math.PI / 2 + i * Math.PI / 3, tt = t - 2 - i * .6; const x = cx + Math.cos(a) * 185, y = cy + Math.sin(a) * 175; node(x - 78, y - 26, 156, 52, u, tt, BLUE); });
    if (t > 6) { txt('UI ＝ ユーザーとの接点', cx, 668, 22, 800, BLUE, 'center'); }
    box(720, 170, 480, 150, [['UXデザイン', 30, 900, ACC], ['良い体験をしてもらうための設計', 22, 700, INK], ['使いやすさ・速さ・満足・親しみ', 19, 600, '#4a5262']], t - 7.5);
    box(720, 350, 480, 170, [['改修CMでは', 28, 900, INK], ['建物・動線・設備・サインも', 22, 700, INK], ['利用者とスタッフの「接点」', 22, 700, INK], ['働く人の体験（EX）も同じ見方で', 19, 600, '#4a5262']], t - 10.5);
    headline('[UI]は接点、[UX]は体験の全体', t);
  }});

  S.push({name: '人間中心設計', d: 19, draw(t) {
    plain(); const cx = 640, cy = 390, R = 190;
    const N = [['① 利用状況の把握', '誰が・どこで・何のために'], ['② 要求事項の明確化', 'ユーザーと事業の要求'], ['③ 解決策の作成', '案を形にする'], ['④ 要求に照らして評価', '使ってもらって確かめる']];
    const ang = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    if (t > .5) { ctx.strokeStyle = P4; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eo(cl((t - .5) / 3))); ctx.stroke(); }
    if (t > 4) { const a = (t - 4) * 1.1; ctx.fillStyle = ACC; for (let k = 0; k < 6; k++) { const b = a + k * Math.PI / 3; ctx.beginPath(); ctx.arc(cx + Math.cos(b) * R, cy + Math.sin(b) * R, 7, 0, Math.PI * 2); ctx.fill(); } }
    N.forEach(([a, b], i) => { const x = cx + Math.cos(ang[i]) * (R + (i % 2 ? 150 : 0)), y = cy + Math.sin(ang[i]) * R; node(x - 140, y - 40, 280, 80, a, t - 1 - i * 1.6, [BLUE, ORG, GRN, ACC][i], b); });
    if (t > 7.5) { ctx.globalAlpha = eo((t - 7.5) / .4); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 92, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.stroke();
      txt('ユーザーを', cx, cy - 16, 22, 900, INK, 'center'); txt('起点に', cx, cy + 16, 22, 900, INK, 'center'); ctx.globalAlpha = 1; }
    pill('計画', 120, 170, t - .3, {bg: DARK, size: 20});
    if (t > 11) { arrow(1010, 600, 1180, 600, GRN, 6, t - 11); txt('要求を満たす → 実装', 1180, 640, 20, 800, GRN, 'right'); }
    if (t > 12.5) { txt('合わなければ、適切な段階へ戻る', 120, 610, 22, 800, ACC); }
    headline('人間中心設計は[4つの活動]を繰り返す', t);
  }});

  S.push({name: 'デザイン思考', d: 16, draw(t) {
    plain(); const S5 = [['共感', 'ユーザーを知る'], ['問題定義', '本当の課題を言葉に'], ['発想', '案を広く出す'], ['試作', '早く安く形に'], ['テスト', '使ってもらう']];
    S5.forEach(([a, b], i) => { const tt = t - .5 - i * 1; if (tt <= 0) return; const x = 170 + i * 235, y = 230, s = pop(tt);
      ctx.save(); ctx.globalAlpha = cl(tt / .2); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = i === 0 ? ACC : '#fff'; ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.stroke(); txt(a, 0, -6, a.length > 3 ? 25 : 30, 900, i === 0 ? '#fff' : INK, 'center'); txt(String(i + 1), 0, 32, 18, 800, i === 0 ? '#fff' : P3, 'center'); ctx.restore();
      txt(b, x, y + 108, 19, 700, P2, 'center');
      if (i < 4 && tt > .4) arrow(x + 82, y, x + 150, y, P3, 4, tt - .4); });
    if (t > 6) { ctx.strokeStyle = ORG; ctx.lineWidth = 4; ctx.setLineDash([9, 7]); ctx.globalAlpha = eo((t - 6) / .4);
      ctx.beginPath(); ctx.moveTo(1110, 372); ctx.bezierCurveTo(1110, 420, 640, 420, 405, 372); ctx.stroke(); ctx.beginPath(); ctx.moveTo(875, 372); ctx.bezierCurveTo(875, 412, 220, 412, 170, 372); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      txt('何度も行き来する', 640, 428, 20, 800, ORG, 'center'); }
    if (t > 8) { const a = eo((t - 8) / .4); ctx.globalAlpha = a;
      ctx.fillStyle = '#fff'; rr(150, 462, 470, 140, 16); ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); txt('デザイン思考', 385, 500, 26, 900, ACC, 'center'); txt('人の体験から問いを見つけ', 385, 540, 20, 700, INK, 'center'); txt('選択肢を広げる', 385, 572, 20, 700, INK, 'center');
      ctx.fillStyle = '#fff'; rr(660, 462, 470, 140, 16); ctx.fill(); ctx.strokeStyle = BLUE; ctx.stroke(); txt('ロジカルシンキング', 895, 500, 26, 900, BLUE, 'center'); txt('事実と因果で仮説を絞り', 895, 540, 20, 700, INK, 'center'); txt('妥当性を確かめる', 895, 572, 20, 700, INK, 'center');
      ctx.globalAlpha = 1; txt('⇄', 640, 532, 40, 900, P2, 'center'); }
    headline('[広げる]と[確かめる]を往復する', t);
  }});

  S.push({name: '声の奥のニーズ', d: 21, draw(t) {
    plain(); stick(150, 300, 1.4, P2, t - .3); quote('ロビーを広くしてほしい', 330, 200, t - .6, P2, 24);
    if (t > 2.5) { node(120, 360, 330, 72, '言われたまま → 面積を増やす', t - 2.5, P3); if (t > 3.5) { txt('費用は大きいのに', 285, 470, 20, 800, HOT, 'center'); txt('列は残るかもしれない', 285, 500, 20, 800, HOT, 'center'); } }
    const Q = [['いつ？', '15時のチェックインに集中'], ['どんな風に？', '荷物を持った列が入口まで'], ['きっかけは？', '団体バスの到着が重なる'], ['どう感じた？', '「いつ呼ばれるか分からない」']];
    Q.forEach(([a, b], i) => { const tt = t - 5 - i * 1.6; if (tt <= 0) return; const y = 175 + i * 82; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = ACC; rr(560, y, 170, 62, [12, 0, 0, 12]); ctx.fill(); txt(a, 645, y + 32, 22, 900, '#fff', 'center');
      ctx.fillStyle = '#fff'; rr(730, y, 450, 62, [0, 12, 12, 0]); ctx.fill(); txt(b, 750, y + 32, 21, 700, INK); ctx.globalAlpha = 1; });
    if (t > 12) box(560, 520, 620, 100, [['本当のニーズ：待つ不安を減らしたい', 25, 900, ACC], ['→ 荷物の先預け・呼び出し表示・動線の分離も候補に', 19, 700, '#4a5262']], t - 12);
    if (t > 12.5) arrow(1180 - 300, 505, 1180 - 300, 520, ACC, 5, t - 12.5);
    foot('医師が「眠れない、薬を」に、いつ・どんな風に・きっかけを聞くのと同じ', t - 15.5);
    headline('要望の[奥にあるニーズ]を掘る', t);
  }});

  S.push({name: '課題と価値の仮説', d: 17, draw(t) {
    plain(); const x0 = 120, y0 = 160, s = 380;
    if (t > .3) { ctx.globalAlpha = eo((t - .3) / .4); ctx.fillStyle = '#fff'; ctx.fillRect(x0, y0, s, s); ctx.strokeStyle = P4; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, s, s);
      ctx.beginPath(); ctx.moveTo(x0 + s / 2, y0); ctx.lineTo(x0 + s / 2, y0 + s); ctx.moveTo(x0, y0 + s / 2); ctx.lineTo(x0 + s, y0 + s / 2); ctx.stroke(); ctx.globalAlpha = 1; }
    if (t > .3) { ctx.save(); ctx.translate(x0 - 30, y0 + s / 2); ctx.rotate(-Math.PI / 2); txt('課題の大きさ →', 0, 0, 18, 800, P2, 'center'); ctx.restore(); txt('解決の質 →', x0 + s / 2, y0 + s + 28, 18, 800, P2, 'center'); }
    if (t > 2) { const a = eo((t - 2) / .4); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(214,51,108,.18)'; ctx.fillRect(x0 + s / 2 + 3, y0 + 3, s / 2 - 6, s / 2 - 6); ctx.globalAlpha = 1; txt('解決すべき課題', x0 + s * .75, y0 + s * .25 - 12, 22, 900, ACC, 'center'); txt('大きい × 解ける', x0 + s * .75, y0 + s * .25 + 18, 18, 700, INK, 'center'); }
    if (t > 3) { txt('困っていないのに', x0 + s * .75, y0 + s * .75 - 12, 18, 700, P3, 'center'); txt('立派に解いている', x0 + s * .75, y0 + s * .75 + 14, 18, 700, P3, 'center'); txt('大きいが', x0 + s * .25, y0 + s * .25 - 12, 18, 700, P3, 'center'); txt('解けていない', x0 + s * .25, y0 + s * .25 + 14, 18, 700, P3, 'center'); }
    const R = [['課題 0.1', '価値 0.1', '0.01', P3], ['課題 1', '価値 0.1', '0.1', ORG], ['課題 1', '価値 1', '1', ACC]];
    R.forEach(([a, b, c, col], i) => { const tt = t - 5 - i * 2.2; if (tt <= 0) return; const y = 190 + i * 130; ctx.globalAlpha = eo(tt / .3);
      txt(a, 600, y + 20, 24, 800, INK); txt('×', 735, y + 20, 26, 900, P2, 'center'); txt(b, 765, y + 20, 24, 800, INK); txt('=', 905, y + 20, 26, 900, P2, 'center');
      const w = 230 * Math.max(.04, +c) * eo(cl(tt / .8)); ctx.fillStyle = col; rr(940, y + 2, Math.max(8, w), 36, 8); ctx.fill(); txt(c, 950 + Math.max(8, w), y + 20, 24, 900, col); ctx.globalAlpha = 1; });
    foot('課題を正しくつかむと、同じ解決策でも結果は10倍に', t - 12);
    headline('[課題の仮説 × 価値の仮説]は掛け算', t);
  }});

  S.push({name: '早く知るほど安い', d: 15, draw(t) {
    plain(); const B = [['企画', '紙の上で直す', 20, GRN], ['設計', '図面を直す', 60, BLUE], ['施工中', '手戻り・追加工事', 150, ORG], ['開業後', '営業を止めて改修', 330, HOT]];
    ctx.strokeStyle = P4; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(160, 560); ctx.lineTo(1120, 560); ctx.stroke();
    B.forEach(([a, b, h, col], i) => { const tt = t - .6 - i * 1.4; if (tt <= 0) return; const x = 210 + i * 230, hh = h * eo(cl(tt / .7));
      ctx.fillStyle = col; rr(x, 560 - hh, 140, hh, [10, 10, 0, 0]); ctx.fill(); txt(a, x + 70, 592, 24, 900, INK, 'center'); if (tt > .6) txt(b, x + 70, 548 - hh, 19, 800, col, 'center'); });
    if (t > 6.5) { arrow(220, 215, 1060, 165, HOT, 5, t - 6.5); txt('後になるほど、直す費用は大きい', 760, 150, 24, 900, HOT, 'center'); }
    if (t > 9) box(170, 270, 520, 90, [['要件を決める前に、ユーザーを知りに行く', 21, 900, ACC]], t - 9);
    txt('（費用の大小を示す目安の図）', 1120, 626, 16, 600, P3, 'right');
    headline('ユーザーを[早く知るほど]安く直せる', t);
  }});

  S.push({name: '調査の手法', d: 19, draw: sc.compare('目的で[調査の手法]を選ぶ', [
    ['探索', 'ニーズ・機会を見つける', ['デプスインタビュー', '行動観察（エスノグラフィ）', '日記調査'], ACC],
    ['評価', '仮説を確かめる', ['ユーザビリティテスト', 'アンケート', 'A/Bテスト'], BLUE],
    ['改修', 'CMで使える形', ['ピーク時の現地観察', 'スタッフへの同行', '模型・仮設サインで確認'], GRN]], '探索は少人数を深く、評価は案を見せて確かめる')});

  S.push({name: '調査の5項目', d: 17, draw: sc.table('調査は[5項目]を1枚にそろえる', ['項目', '架空例｜ホテル朝食会場の改修'], [
    ['背景', '朝の混雑への不満が多いが、理由が分からない'],
    ['目的', '並ぶ・座れない・離れる、が起きる場面と理由'],
    ['手法', 'デプスインタビュー45分 ＋ 7時台の現地観察'],
    ['対象', '直近1か月に子ども連れで朝食を使った宿泊客'],
    ['成果', '分析結果を改修の目的・優先順位・要項に反映']], '何を明らかにし、結果を何に使うかを先に言葉にする', [220, 880])});

  S.push({name: 'NGな調査テーマ', d: 17, draw: sc.ng('避けたい[調査テーマ]4つ', [
    ['目的・範囲があいまい', '「朝食について調べる」\n誰の・どの場面の・何を、まで絞る'],
    ['仮説を確かめに行く', '「狭いから不満のはず」\n何が出たら覆るかも先に決める'],
    ['いきなり解決策', '「席数を増やす方法を探る」\nまず課題とニーズを理解する'],
    ['「ふだん」で終わる', '一般論は平均化された答えに\n「直近でいつ？」に引き戻す']], '仮説は立てる。ただし反証できる形で')});

  S.push({name: '対象者は行動で選ぶ', d: 18, draw(t) {
    plain();
    head(90, 160, 480, 300, '属性で選ぶ', P3, t - .4);
    if (t > 1) { ctx.globalAlpha = .75; lines('30代・女性・都内在住\n年収・家族構成…', 330, 280, 24, 700, P2, 'center', 44); ctx.globalAlpha = 1; }
    if (t > 2.5) { ctx.strokeStyle = HOT; ctx.lineWidth = 8; const k = eo(cl((t - 2.5) / .4)); ctx.beginPath(); ctx.moveTo(150, 250); ctx.lineTo(150 + 360 * k, 250 + 120 * k); ctx.stroke(); }
    head(710, 160, 480, 300, '行動で選ぶ', ACC, t - 3);
    ['直近1か月に朝食会場を使った', '子ども連れで泊まった', '行き先を自分で決めた'].forEach((s, i) => { if (t > 4 + i * 1) { check(745, 262 + i * 62, t - 4 - i, GRN); txt(s, 790, 262 + i * 62, 22, 800, INK); } });
    const X = [['業界の専門家', '玄人の反応になる'], ['調査の常連', '模範解答が出やすい'], ['同行しただけ', '決めた理由を語れない']];
    X.forEach(([a, b], i) => { const tt = t - 9 - i * 1.2; if (tt <= 0) return; const x = 90 + i * 375; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fbe9e6'; rr(x, 500, 350, 96, 14); ctx.fill(); txt('✕ ' + a, x + 20, 532, 22, 900, HOT); txt(b, x + 20, 568, 19, 700, INK); ctx.globalAlpha = 1; });
    headline('対象者は[実際にした行動]で選ぶ', t);
  }});

  S.push({name: '半構造化インタビュー', d: 18, draw(t) {
    plain(); const T = [['構造化', 'ツアー旅行', '質問と順番を固定\n比較・検証に向く', BLUE], ['半構造化', '出張', '共通の質問＋追い質問\n比べやすさと深さ', ACC], ['非構造化', '気ままな旅', '会話の流れを優先\n初期の探索に向く', ORG]];
    if (t > .3) { ctx.strokeStyle = P4; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(140, 520); ctx.lineTo(1140, 520); ctx.stroke(); txt('固定', 140, 556, 18, 800, P2, 'center'); txt('自由', 1140, 556, 18, 800, P2, 'center'); }
    T.forEach(([a, b, c, col], i) => { const tt = t - .8 - i * 2; const x = 140 + i * 365, hi = i === 1;
      head(x, hi ? 160 : 190, 300, hi ? 300 : 270, a, col, tt); if (tt <= .3) return;
      txt('旅で例えると：' + b, x + 150, (hi ? 160 : 190) + 98, 19, 700, P2, 'center'); lines(c, x + 150, (hi ? 160 : 190) + 160, 22, 800, INK, 'center', 36);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 150, 520, hi ? 16 : 11, 0, Math.PI * 2); ctx.fill(); });
    if (t > 7.5) pill('改修のヒアリングもこの型で', 640, 610, t - 7.5, {align: 'center', bg: ACC, size: 22});
    headline('[半構造化]で、比べられて深く聞ける', t);
  }});

  S.push({name: '質問の言い換え', d: 20, draw(t) {
    plain(); const R = [['手段を指定しない', '口コミの評価をどう見ますか？', '何を参考にしましたか？'], ['仮定でなく実際', 'もし雨なら、どうしますか？', '直近で雨のとき、実際どうしましたか？'], ['意向でなく行動', 'こんな設備があれば使いますか？', 'いま同じ困りごとに、どう対処していますか？']];
    R.forEach(([a, b, c], i) => { const tt = t - .5 - i * 3.2; if (tt <= 0) return; const y = 165 + i * 150;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = DARK; rr(70, y, 230, 120, 14); ctx.fill(); lines(a.replace('でなく', 'でなく\n'), 185, y + (a.includes('でなく') ? 44 : 60), 22, 900, '#fff', 'center', 32);
      ctx.fillStyle = '#fbe9e6'; rr(320, y, 420, 120, 14); ctx.fill(); txt('△', 350, y + 60, 30, 900, HOT, 'center'); txt(b, 380, y + 60, 20, 700, INK); ctx.globalAlpha = 1;
      if (tt > 1.2) { arrow(745, y + 60, 790, y + 60, P3, 5, tt - 1.2); ctx.globalAlpha = eo((tt - 1.4) / .3); ctx.fillStyle = '#e6f6ee'; rr(795, y, 420, 120, 14); ctx.fill(); txt('◯', 825, y + 60, 30, 900, GRN, 'center'); lines(c.length > 17 ? c.replace('、', '、\n') : c, 855, y + (c.length > 17 ? 44 : 60), 20, 800, INK, 'left', 32); ctx.globalAlpha = 1; } });
    headline('質問は[言い換え]で質が変わる', t);
  }});

  S.push({name: '行動→文脈→価値観', d: 19, draw(t) {
    plain(); const L = [['行動', '観察できる事実', '7時に朝食会場へ行き、15分並んだ', BLUE, 330], ['態度・背景', '行動の理由', '出発が9時。子どもが待てない', ORG, 450], ['価値観', '奥にある本音', '家族を慌てさせたくない', ACC, 570]];
    if (t > .3) { ctx.globalAlpha = eo((t - .3) / .4); ctx.strokeStyle = '#7fb3e6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(130, 338); ctx.lineTo(960, 338); ctx.stroke(); txt('▲ 見える', 960, 318, 18, 800, '#2b7de9', 'right'); txt('▼ 見えない', 960, 360, 18, 800, P2, 'right'); ctx.globalAlpha = 1; }
    L.forEach(([a, b, c, col, y], i) => { const tt = t - .8 - i * 2.4; if (tt <= 0) return; const w = 420 + i * 170, x = 640 - w / 2 - 120;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 40, y - 105 + (i ? 10 : 0)); ctx.lineTo(x + w - 40, y - 105 + (i ? 10 : 0)); ctx.lineTo(x + w, y); ctx.lineTo(x, y); ctx.closePath(); ctx.globalAlpha *= .9; ctx.fill(); ctx.globalAlpha = eo(tt / .3);
      txt(a, x + w / 2, y - 64, 28, 900, '#fff', 'center'); txt(b, x + w / 2, y - 30, 19, 700, '#fff', 'center');
      ctx.fillStyle = '#fff'; rr(980, y - 96, 260, 84, 12); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); const cc = c.replace('。', '。\n').replace('、', '、\n'); lines(cc, 998, y - (cc.includes('\n') ? 68 : 54), 18, 800, INK, 'left', 28); ctx.globalAlpha = 1; });
    if (t > 9) { arrow(100, 210, 100, 560, ACC, 6, t - 9); ctx.save(); ctx.translate(70, 390); ctx.rotate(-Math.PI / 2); txt('この順に聞く', 0, 0, 20, 900, ACC, 'center'); ctx.restore(); }
    foot('「なぜ」を先に聞くと、理由がその場で作られる', t - 12);
    headline('[行動 → 文脈・背景 → 価値観]の順に掘る', t);
  }});

  S.push({name: 'UXの4つの時間軸', d: 20, draw(t) {
    plain(); const C = [['予期的UX', '利用前', '何を期待して\n選びましたか？', BLUE], ['瞬間的UX', '利用中', 'その場で\n何が起きましたか？', ACC], ['エピソード的UX', '利用後', '帰ってから\nどんな話をしましたか？', ORG], ['累積的UX', '全体', '次の選び方は\n変わりましたか？', GRN]];
    if (t > .3) { const k = eo(cl((t - .3) / 2)); ctx.strokeStyle = P4; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(90, 560); ctx.lineTo(90 + 1100 * k, 560); ctx.stroke(); }
    C.forEach(([a, b, c, col], i) => { const tt = t - .8 - i * 2.2; const x = 80 + i * 285;
      head(x, 170, 265, 340, a, col, tt); if (tt <= .3) return; txt(b, x + 132, 260, 24, 900, col, 'center');
      lines(c, x + 132, 330, 21, 800, INK, 'center', 34);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 132, 560, 12, 0, Math.PI * 2); ctx.fill(); if (i < 3) arrow(x + 150, 560, x + 270, 560, col, 4, tt - .3); });
    if (t > 10.5) pill('属性 → 予期 → 瞬間 → エピソード → 累積、の順に質問を並べる', 640, 620, t - 10.5, {align: 'center', bg: DARK, size: 20});
    txt('出典の考え方：User Experience White Paper（2011）', 1190, 140, 15, 600, P3, 'right');
    headline('質問の順番は[UXの時間軸]で組む', t);
  }});

  S.push({name: '深掘りと記録', d: 21, draw(t) {
    plain(); const cx = 360, cy = 370;
    node(cx - 140, cy - 36, 280, 72, '大浴場はお好きですか？', t - .4, ACC);
    const Q = ['いつ入りますか？', '誰と入りますか？', '最高だったのは？', '選ぶ基準は？', 'それはなぜ？', '他に好きな所は？'];
    Q.forEach((q, i) => { const a = -Math.PI * .85 + i * (Math.PI * 1.7 / 5), tt = t - 1.5 - i * .5; if (tt <= 0) return; const x = cx + Math.cos(a) * 205, y = cy + Math.sin(a) * 175;
      ctx.globalAlpha = eo(tt / .3); ctx.strokeStyle = P4; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke(); ctx.globalAlpha = 1; node(x - 90, y - 24, 180, 48, q, tt, i === 4 ? ORG : BLUE); });
    node(cx - 140, cy - 36, 280, 72, '大浴場はお好きですか？', t - .4, ACC);
    const T = [['沈黙は3秒待つ', '相手が自分から続きを話し始める'], ['3役に分ける', '聞き手・記録・観察。記憶に頼らない'], ['具体的な場面を聞く', '「ここ半年でいちばん大変だったとき」']];
    T.forEach(([a, b], i) => { const tt = t - 7 - i * 2.4; if (tt <= 0) return; const y = 180 + i * 140; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(700, y, 500, 116, 14); ctx.fill(); ctx.fillStyle = ACC; rr(700, y, 12, 116, [14, 0, 0, 14]); ctx.fill();
      txt(a, 734, y + 40, 25, 900, INK); txt(b, 734, y + 80, 19, 700, '#4a5262'); ctx.globalAlpha = 1; });
    foot('答えやすい質問と、自由に語る質問を組み合わせ、具体と抽象を往復する', t - 15);
    headline('[深掘り]は少しずつ、[記録]は役割で', t);
  }});

  S.push({name: '上位下位関係分析', d: 23, draw(t) {
    plain(); const L = [[530, '本質的な目的（Be）', ACC], [400, '上位の理由', ORG], [270, '具体的な理由', BLUE], [150, '発話', P2]];
    const yBe = 180, yU = 300, yR = 420, yS = 540;
    node(430, yS - 34, 340, 68, '「朝食会場が狭い」', t - .4, P2);
    const R = [[120, '7時台は並ぶ'], [430, '子どもの席が取れない'], [740, '料理を取りに何度も離れる']];
    R.forEach(([x, s], i) => { const tt = t - 2 - i * .9; if (tt > 0) { arrow(600, yS - 36, x + 140, yR + 36, P4, 3, tt); node(x, yR - 30, 280, 60, s, tt, BLUE); } });
    const U = [[240, '出発前に慌てたくない'], [620, '子どもから目を離したくない']];
    U.forEach(([x, s], i) => { const tt = t - 6.5 - i * 1.2; if (tt > 0) { arrow(i ? x + 260 : x + 20, yR - 32, x + 140, yU + 32, P4, 3, tt); node(x, yU - 30, 280, 60, s, tt, ORG); } });
    if (t > 10) { arrow(380, yU - 32, 560, yBe + 38, ACC, 4, t - 10); arrow(760, yU - 32, 640, yBe + 38, ACC, 4, t - 10); }
    node(360, yBe - 38, 480, 76, '家族で落ち着いて一日を始めたい', t - 10.5, ACC);
    const side = [[yBe, '目的（Be）', ACC, '場面が変わっても残る'], [yU, '上位の理由', ORG, ''], [yR, 'したいこと（Do）', BLUE, '場面が変わると消える'], [yS, '発話', P2, '']];
    side.forEach(([y, a, col, b], i) => { if (t > 13 + i * .4) { txt(a, 1230, y - (b ? 10 : 0), 18, 900, col, 'right'); if (b) txt(b, 1230, y + 16, 15, 700, P2, 'right'); } });
    foot('決めつけない：誰の発話からの解釈か言える・一本の線でつながる・本人が違和感を持たない', t - 16);
    headline('[上位下位関係分析]で本質的な目的へ', t);
  }});

  S.push({name: 'バリュープロポジション', d: 19, draw(t) {
    plain(); const sx = 110, sy = 170, ss = 400, ccx = 960, ccy = 380, cr = 210;
    if (t > .4) { ctx.globalAlpha = eo((t - .4) / .4); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ccx, ccy); ctx.lineTo(ccx - cr, ccy); ctx.moveTo(ccx, ccy); ctx.lineTo(ccx + cr * Math.cos(-Math.PI / 3), ccy + cr * Math.sin(-Math.PI / 3)); ctx.moveTo(ccx, ccy); ctx.lineTo(ccx + cr * Math.cos(Math.PI / 3), ccy + cr * Math.sin(Math.PI / 3)); ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
      txt('顧客', ccx, sy - 22, 24, 900, ACC, 'center'); }
    const CU = [['ジョブ', '家族で落ち着いて\n朝を始める', ccx + 110, ccy, ACC], ['ゲイン', '子どもが喜ぶ\n時間どおり出発', ccx - 70, ccy - 105, GRN], ['ペイン', '並ぶ・座れない\n席を離れる', ccx - 70, ccy + 105, HOT]];
    CU.forEach(([a, b, x, y, col], i) => { const tt = t - 1.4 - i * 1.3; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); txt(a, x, y - 30, 21, 900, col, 'center'); lines(b, x, y + 2, 17, 700, INK, 'center', 24); ctx.globalAlpha = 1; });
    if (t > 5.5) { ctx.globalAlpha = eo((t - 5.5) / .4); ctx.fillStyle = '#fff'; ctx.fillRect(sx, sy, ss, ss); ctx.strokeStyle = BLUE; ctx.lineWidth = 4; ctx.strokeRect(sx, sy, ss, ss);
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx + ss / 2, sy); ctx.lineTo(sx + ss / 2, sy + ss); ctx.moveTo(sx + ss / 2, sy + ss / 2); ctx.lineTo(sx + ss, sy + ss / 2); ctx.stroke(); ctx.globalAlpha = 1; txt('提供するもの', sx + ss / 2, sy - 22, 24, 900, BLUE, 'center'); }
    const OF = [['製品・サービス', '朝食会場の改修\n子ども席ゾーン', sx + ss / 4, sy + ss / 2, BLUE], ['ゲインを生む', 'キッズ向けの\n低いビュッフェ台', sx + ss * .75, sy + ss / 4, GRN], ['ペインを除く', '混雑表示と\n席の事前確保', sx + ss * .75, sy + ss * .75, HOT]];
    OF.forEach(([a, b, x, y, col], i) => { const tt = t - 6.5 - i * 1.3; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); txt(a, x, y - 32, 20, 900, col, 'center'); lines(b, x, y + 2, 17, 700, INK, 'center', 24); ctx.globalAlpha = 1; });
    if (t > 11) { arrow(sx + ss + 10, sy + ss / 4, ccx - cr * .75, ccy - 105, GRN, 5, t - 11); arrow(sx + ss + 10, sy + ss * .75, ccx - cr * .75, ccy + 105, HOT, 5, t - 11.4); txt('フィット', 650, 380, 26, 900, ACC, 'center'); }
    foot('左右が1対1で対応しているか。「あったら便利」の羅列になっていないか', t - 13.5);
    headline('[バリュープロポジションキャンバス]で価値をかみ合わせる', t, 76, 34);
  }});

  S.push({name: '一点に絞る', d: 20, draw(t) {
    plain();
    head(80, 160, 540, 380, '一気通貫', ACC, t - .4);
    if (t > 1.2) { ['席を事前に確保', '子ども向けの台', '混雑を表示'].forEach((s, i) => { node(110, 250 + i * 80, 220, 56, s, t - 1.2 - i * .6, ACC); arrow(335, 278 + i * 80, 420, 378, ACC, 4, t - 1.6 - i * .6); });
      node(420, 340, 180, 76, 'やり遂げる', t - 3.4, GRN, '落ち着いた朝食'); }
    if (t > 4.5) txt('手段は多くてよい。途切れを消すため', 350, 510, 18, 800, ACC, 'center');
    head(660, 160, 540, 380, '寄せ集め', P3, t - 5.5);
    [['A：夜のバー改装', 250], ['B：ジム新設', 340], ['C：客室タブレット', 430]].forEach(([s, y], i) => { const tt = t - 6.3 - i * .6; if (tt <= 0) return; node(690, y - 28, 260, 56, s, tt, P3);
      ctx.globalAlpha = eo(tt / .3); ctx.strokeStyle = P4; ctx.lineWidth = 4; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(955, y); ctx.lineTo(1060, y); ctx.stroke(); ctx.setLineDash([]); txt('✕', 1090, y, 26, 900, HOT, 'center'); ctx.globalAlpha = 1; });
    if (t > 9) txt('どれも途中で止まる', 930, 510, 18, 800, HOT, 'center');
    if (t > 11) pill('絞り方：重要度が高く × いま満たされていない', 640, 600, t - 11, {align: 'center', bg: DARK, size: 22});
    headline('ペインとゲインは[バランスより一点に絞る]', t);
  }});

  S.push({name: 'UXコンセプト', d: 18, draw(t) {
    plain(); tag('1文テスト', t);
    if (t > .8) { ctx.globalAlpha = eo((t - .8) / .4); ctx.fillStyle = '#fff'; rr(90, 190, 1100, 180, 18); ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); ctx.globalAlpha = 1;
      txt('この改修は、', 130, 240, 28, 800, INK);
      if (t > 2) { ctx.fillStyle = 'rgba(30,158,90,.15)'; rr(300, 216, 330, 48, 10); ctx.fill(); txt('子ども連れの宿泊客', 315, 240, 28, 900, GRN); txt('が、', 640, 240, 28, 800, INK); }
      if (t > 3.5) { ctx.fillStyle = 'rgba(214,51,108,.14)'; rr(130, 286, 830, 48, 10); ctx.fill(); txt('朝食を落ち着いて済ませ、予定どおり出発できる', 145, 310, 28, 900, ACC); txt('ように', 975, 310, 28, 800, INK); txt('する。', 1065, 310, 28, 800, INK); } }
    const F = [['体験価値', '慌てない朝'], ['キーフレーズ', '「7時の朝食も、ゆったり」'], ['人物・状況', '子ども2人・9時出発'], ['ペイン・ゲイン', '並ぶ・離れる／喜ぶ顔'], ['解決策の上位3つ', '事前確保・子ども台・混雑表示']];
    F.forEach(([a, b], i) => { const tt = t - 7 - i * .8; if (tt <= 0) return; const x = 90 + (i % 3) * 370, y = 410 + Math.floor(i / 3) * 104; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(x, y, 350, 88, 12); ctx.fill(); txt(a, x + 18, y + 28, 18, 900, ACC); txt(b, x + 18, y + 60, 19, 700, INK); ctx.globalAlpha = 1; });
    if (t > 11.5) txt('言い切れないなら、まだ決まっていない', 1190, 620, 20, 900, HOT, 'right');
    headline('コンセプトは[1文]で言い切る', t);
  }});

  S.push({name: '9コマシナリオ', d: 22, draw(t) {
    plain(); const P = [['人物', '共働き・子ども2人\n年1回の家族旅行'], ['状況・課題', '前回は朝食で30分\n待ち、出発が遅れた'], ['きっかけ', '予約時に「朝食の\n席を確保」を選べた'], ['利用中①', '会場に入るとすぐ席へ\n「探さなくていい」'], ['利用中②', '子どもが自分で\n取れて誇らしげ'], ['利用中③', '混雑表示を見て\n戻る時間を決めた'], ['利用中④', 'コーヒーを\n座って飲めた'], ['利用後', '写真を家族に送り\n「また泊まろう」'], ['積み重なる価値', '慌てない朝が\nこの宿の定番に']];
    P.forEach(([a, b], i) => { const tt = t - .5 - i * 1.15; if (tt <= 0) return; const x = 110 + (i % 3) * 360, y = 140 + Math.floor(i / 3) * 160, s = pop(tt);
      ctx.save(); ctx.globalAlpha = cl(tt / .2); ctx.translate(x + 165, y + 70); ctx.scale(s, s); ctx.translate(-165, -70);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; rr(3, 5, 330, 140, 12); ctx.fill(); ctx.fillStyle = i === 8 ? '#fff0f5' : '#fff'; rr(0, 0, 330, 140, 12); ctx.fill(); ctx.strokeStyle = i === 8 ? ACC : P4; ctx.lineWidth = i === 8 ? 4 : 2; ctx.stroke();
      ctx.fillStyle = i < 2 ? P2 : i === 8 ? ACC : i === 7 ? ORG : BLUE; ctx.beginPath(); ctx.arc(30, 30, 18, 0, Math.PI * 2); ctx.fill(); txt(String(i + 1), 30, 31, 18, 900, '#fff', 'center');
      txt(a, 60, 31, 19, 900, INK); lines(b, 20, 76, 19, 700, '#3a4252', 'left', 30); ctx.restore(); });
    if (t > 12) { ctx.globalAlpha = eo((t - 12) / .4); ctx.fillStyle = '#fbe9e6'; rr(110, 630, 520, 46, 23); ctx.fill(); txt('✕ ボタンを押して日付を選んだ（操作の説明）', 370, 653, 18, 800, HOT, 'center');
      ctx.fillStyle = '#e6f6ee'; rr(650, 630, 520, 46, 23); ctx.fill(); txt('◯ 席が取れて「まず試せる」と感じた（行動＋感情）', 910, 653, 18, 800, GRN, 'center'); ctx.globalAlpha = 1; }
    headline('[9コマシナリオ]で体験を物語にする', t, 70, 34);
  }});

  S.push({name: '試して直す', d: 20, draw(t) {
    plain(); const cx = 300, cy = 400, R = 165;
    const L = [['複数つくる', '方向の違う2〜3案', -Math.PI / 2, BLUE], ['見せる', 'インタビューした本人に', Math.PI / 6, ORG], ['直す', '外れた所を次の案へ', Math.PI * 5 / 6, GRN]];
    if (t > .4) { ctx.strokeStyle = P4; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2 * eo(cl((t - .4) / 2))); ctx.stroke(); }
    if (t > 2.5) { const a = (t - 2.5) * 1.3; ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 9, 0, Math.PI * 2); ctx.fill(); }
    L.forEach(([a, b, ang, col], i) => node(cx + Math.cos(ang) * R - 105, cy + Math.sin(ang) * R - 36, 210, 72, a, t - .8 - i * 1, col, b));
    const F = [['文脈のフィット', '生活の流れに自然に入るか\n使う瞬間がはっきりしているか', BLUE], ['解決のフィット', '本質的な課題を正面から解くか\n今のやり方より良いか', ORG], ['価値観のフィット', '「こうありたい」に合うか\n面倒・不安の壁が低いか', ACC]];
    F.forEach(([a, b, col], i) => { const tt = t - 6 - i * 2.4; if (tt <= 0) return; const y = 170 + i * 150; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = col; rr(600, y, 200, 124, [14, 0, 0, 14]); ctx.fill(); lines(a.replace('の', 'の\n'), 700, y + 44, 23, 900, '#fff', 'center', 34);
      ctx.fillStyle = '#fff'; rr(800, y, 400, 124, [0, 14, 14, 0]); ctx.fill(); lines(b, 822, y + 44, 19, 700, INK, 'left', 34); ctx.globalAlpha = 1; });
    headline('完璧を目指さず[複数つくって、見せて、直す]', t, 76, 34);
  }});

  S.push({name: 'CMに置き換える', d: 22, draw: sc.table('改修CMの仕事に[置き換える]', ['UXデザインの道具', '改修CMでは'], [
    ['デプスインタビュー', '施設長・スタッフ・利用者へのヒアリング'],
    ['行動観察', 'ピーク時の現地調査・動線の記録'],
    ['上位下位関係分析', '要望の奥にある改修の目的を整理'],
    ['バリュープロポジション', '改修で何を解き、何を生むかの対応表'],
    ['9コマシナリオ', '改修後の利用シナリオ・パースの説明'],
    ['評価（ユーザビリティ）', 'モックアップ確認・竣工後の満足度調査']], 'お客さまと、お客さまに接する働く人の両方を「ユーザー」として見る', [400, 700])});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['線で見る', '利用前から\n全体まで', BLUE], ['奥まで聞く', '行動→文脈\n→価値観', ORG], ['一点に絞る', '本質的な\n目的から', ACC], ['描いて直す', '9コマと\n3つのフィット', GRN]], '事例・施設・人物はすべて架空例です')});
