  // DX企画とシステムRFP（CMの実務スキル）— 研修内容の再構成。会社・金額はすべて架空
  const P2 = '#5b6474', P3 = '#8a93a3', P4 = '#c4ccd8', ORG = '#e09a00', PUR = '#6c5ce7';
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function tag(s, t) { pill(s, 70, 150, t, {bg: ACC, size: 22}); }
  function node(x, y, w, h, label, t, col = ACC, sub) {
    if (t <= 0) return; const s = .85 + .15 * eb(t / .35);
    ctx.save(); ctx.globalAlpha = cl(t / .2); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; rr(3, 5, w, h, 12); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, w, h, 12); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    txt(label, w / 2, sub ? h / 2 - 13 : h / 2 + 1, 22, 800, INK, 'center'); if (sub) txt(sub, w / 2, h / 2 + 17, 17, 600, P2, 'center');
    ctx.restore();
  }

  S.push({name: 'タイトル', d: 8, draw: sc.title('DX企画とシステムRFP', '業務を見る → 要求を書く → 提案を比べて選ぶ', '5W1H ／ 業務フロー ／ MoSCoW ／ 非機能要求 ／ 受け入れテスト ／ RFI・RFP ／ 提案評価', 'CM知識一覧｜実務スキル')});

  S.push({name: '3つの段階', d: 15, draw(t) {
    plain();
    const L = [['業務を見る', '現状を図にし\n目的・理想・指標を決める', BLUE, '5W1H・業務フロー\nAsIs／ToBe・PoC'],
               ['要求を書く', '必要なことを\n数値と条件で書く', ORG, 'MoSCoW・SMART\n非機能・受け入れテスト'],
               ['RFPで選ぶ', '提案を依頼し\n物差しで比べて選ぶ', GRN, 'RFI・RFP・費用と契約\n配点・論点・フィードバック']];
    L.forEach(([a, b, c, d], i) => { const tt = t - .6 - i * 2.4; if (tt <= 0) return; const x = 90 + i * 380, y = 190, s = .85 + .15 * eb(tt / .35);
      ctx.save(); ctx.globalAlpha = cl(tt / .2); ctx.translate(x + 165, y + 170); ctx.scale(s, s); ctx.translate(-165, -170);
      ctx.fillStyle = 'rgba(0,0,0,.15)'; rr(4, 6, 330, 340, 18); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, 330, 340, 18); ctx.fill();
      ctx.fillStyle = c; rr(0, 0, 330, 80, [18, 18, 0, 0]); ctx.fill(); txt('STEP ' + (i + 1), 24, 40, 20, 900, '#fff'); txt(a, 306, 41, 30, 900, '#fff', 'right');
      b.split('\n').forEach((l, k) => txt(l, 165, 130 + k * 36, 24, 800, INK, 'center'));
      ctx.strokeStyle = P4; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, 210); ctx.lineTo(300, 210); ctx.stroke();
      d.split('\n').forEach((l, k) => txt(l, 165, 250 + k * 34, 20, 600, P2, 'center'));
      ctx.restore(); if (i < 2 && tt > .8) arrow(x + 336, y + 170, x + 374, y + 170, P3, 5, tt - .8); });
    foot('研修8日間の流れ。後の工程ほど、前の成果物を材料に使う', t - 9);
    headline('[業務 → 要求 → 選定]の3段階', t);
  }});

  S.push({name: '変化と変革', d: 15, draw(t) {
    plain(); const y0 = 520, x0 = 170, x1 = 1110;
    node(x0 - 80, y0 - 40, 170, 80, '現状 AsIs', t - .3, P2);
    node(x1 - 90, 170, 180, 80, '理想 ToBe', t - .6, ACC);
    if (t > 1.2) { const k = eo((t - 1.2) / 3); ctx.strokeStyle = P3; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(x0 + 90, y0);
      for (let i = 1; i <= 6; i++) { const xx = lerp(x0 + 90, 760, i / 6); if (i / 6 > k) break; ctx.lineTo(xx, y0 - i * 22 + (i % 2) * 16); } ctx.stroke(); ctx.setLineDash([]);
      if (t > 3) txt('変化：今から積み上げる（フォアキャスト）', 120, y0 + 75, 24, 800, P2); }
    if (t > 5) { arrow(x1, 252, x1 - 360, 420, ACC, 7, t - 5); arrow(x1 - 360, 420, x0 + 100, y0 - 10, ACC, 7, t - 6); }
    if (t > 6.5) txt('変革：理想から逆算する（バックキャスト）', 560, 250, 24, 900, ACC, 'center');
    if (t > 9) box(760, 470, 440, 110, [['両方を使う', 28, 900, INK], ['現状の把握 ＋ 理想の言語化', 22, 700, '#4a5262']], t - 9);
    headline('理想から[逆算]して道筋を決める', t);
  }});

  S.push({name: '5W1Hで言語化', d: 20, draw(t) {
    plain(); tag('架空例｜定例会議の議事録づくり', t);
    const R = [['Who', '担当者が作り、参加者全員が確認', ''], ['What', '決定事項・宿題・発言要旨の記録', 'この記録、要る？'],
      ['When', '会議後に下書き → 確認 → 3日で配布', 'もっと短く？'], ['Where', '会議室とオンライン。PCで作成', ''],
      ['Why', '決定と宿題を明確にし、次の行動へ', '最低限の情報は？'], ['How', 'メモ → 下書き → 全員確認 → 修正', '確認を減らせない？']];
    R.forEach(([a, b, c], i) => { const tt = t - .6 - i * .9; if (tt <= 0) return; const y = 190 + i * 66;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; rr(110, y, 760, 58, 10); ctx.fill();
      txt(a, 140, y + 30, 24, 900, ACC); txt(b, 250, y + 30, 22, 700, INK); ctx.globalAlpha = 1;
      if (c && t > 7 + i * .5) { const k = t - 7 - i * .5; ctx.globalAlpha = eo(k / .3); ctx.fillStyle = '#fff3d6'; rr(900, y + 6, 280, 46, 23); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.stroke(); txt(c, 1040, y + 30, 20, 800, '#8a5a00', 'center'); ctx.globalAlpha = 1; } });
    foot('書き出したら、自分でツッコミを入れる。目的が分かると削れる作業が見える', t - 12);
    headline('[5W1H]で業務を言葉にする', t);
  }});

  S.push({name: '業務フロー図', d: 21, draw(t) {
    plain(); const lanes = ['施設担当', 'CM担当', '承認者'], ly = [200, 330, 460], lh = 110;
    lanes.forEach((l, i) => { ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; ctx.fillRect(60, ly[i] - 10, 1160, lh); ctx.fillStyle = DARK; ctx.fillRect(60, ly[i] - 10, 150, lh); txt(l, 135, ly[i] + 45, 22, 800, '#fff', 'center'); });
    const N = [[240, 0, '修繕依頼'], [430, 1, '見積もり依頼'], [620, 1, '査定'], [810, 2, '稟議'], [1010, 1, '発注']];
    N.forEach(([x, l, s], i) => node(x, ly[l] + 14, 160, 64, s, t - .5 - i * .8, i === 2 || i === 3 ? ORG : ACC));
    for (let i = 0; i < N.length - 1; i++) { const [xa, la] = N[i], [xb, lb] = N[i + 1]; if (t > 1.2 + i * .8) arrow(xa + 162, ly[la] + 46, xb - 4, ly[lb] + 46, P2, 4, t - 1.2 - i * .8); }
    if (t > 6) { const a = eo((t - 6) / .4), pulseW = 4 + Math.sin(t * 6) * 1.5; ctx.globalAlpha = a; ctx.strokeStyle = HOT; ctx.lineWidth = pulseW; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(890, ly[2] + 80); ctx.bezierCurveTo(890, 640, 700, 640, 700, ly[1] + 80); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      fx('差戻しループ ×N回', 1050, 610, 26, HOT, t - 6.3); }
    if (t > 9) { ctx.globalAlpha = eo((t - 9) / .4); ctx.fillStyle = '#e6f0ff'; rr(440, ly[1] + 84, 300, 36, 18); ctx.fill(); txt('Excel台帳にデータは貯まるが使われない', 590, ly[1] + 102, 17, 800, BLUE, 'center'); ctx.globalAlpha = 1; }
    if (t > 12) box(820, 160, 400, 30, [['年400件なら、1回の手間 ×400', 20, 900, HOT]], t - 12);
    foot('見る所は2つ：繰り返し（ループ）と、貯まっているのに使われないデータ', t - 14);
    headline('[業務フロー図]で時間とデータの所を探す', t);
  }});

  S.push({name: '集める・まとめる・使う', d: 18, draw(t) {
    plain('#eef3f7'); const cx = 640, cy = 390, R = 175;
    const P = [['集める', '入力の形を決める\nフォーム・スマホ写真', BLUE, -90], ['まとめる', 'ひとつの台帳・DBへ\n重複と転記をなくす', ORG, 30], ['使う', '可視化・通知・予測\n自動化・生成', GRN, 150]];
    if (t > .5) { const k = eo((t - .5) / 1.2); ctx.strokeStyle = P4; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke(); }
    if (t > 2) { for (let i = 0; i < 9; i++) { const a = (t * .9 + i / 9 * Math.PI * 2); ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 7, 0, Math.PI * 2); ctx.fill(); } }
    P.forEach(([a, b, c, ang], i) => { const tt = t - 1 - i * 1.5; const x = cx + Math.cos(ang * Math.PI / 180) * R, y = cy + Math.sin(ang * Math.PI / 180) * R;
      if (tt <= 0) return; const s = eb(tt / .35); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fill(); txt(a, 0, 2, 28, 900, '#fff', 'center'); ctx.restore();
      const bx = i === 0 ? x + 90 : i === 1 ? x + 85 : x - 85; const al = i === 2 ? 'right' : 'left';
      b.split('\n').forEach((l, k) => { ctx.globalAlpha = eo((tt - .4) / .3); txt(l, bx, y - 14 + k * 30, 21, 700, INK, al); ctx.globalAlpha = 1; }); });
    if (t > 7) box(cx - 150, cy - 50, 300, 100, [['使う施策が増える', 22, 900, INK], ['→ 次のデータが集まる', 20, 700, ACC]], t - 7);
    foot('鍵は、安定したデータ収集から、このサイクルを速く回すこと', t - 11);
    headline('データは[集める・まとめる・使う]', t);
  }});

  S.push({name: '目的と指標', d: 17, draw: sc.table('[目的・現状・理想・指標]を1枚に', ['項目', '架空例：修繕案件の管理'], [
    ['DXの目的', '進み具合がすぐ分かり、手配が早まる（顧客体験・従業員体験）'],
    ['現状 AsIs', 'Excel台帳とメール。施設からの問い合わせ 週15件'],
    ['理想 ToBe', '登録 → 見積もり → 査定 → 稟議 → 発注を1画面で追える'],
    ['指標', '月次集計 2日 → 半日 ／ 問い合わせ ほぼ0件']], '指標は「ビジネスの目線」と「現場が嬉しい目線」の両方で', [250, 850])});

  S.push({name: '小さく検証', d: 17, draw(t) {
    plain(); tag('PoC（概念実証）で3つを確かめる', t);
    [['価値', '使われるか・効果は出るか', BLUE], ['技術', '仕組みで実現できるか', ORG], ['事業性', '費用に見合うか', GRN]].forEach(([a, b, c], i) => {
      const tt = t - .5 - i * .8; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = c; rr(70, 200 + i * 100, 400, 80, 14); ctx.fill();
      txt(a, 96, 240 + i * 100, 28, 900, '#fff'); txt(b, 210, 240 + i * 100, 20, 700, '#fff'); ctx.globalAlpha = 1; });
    const st = ['① 台帳を集める', '② 書き出して分析', '③ 通知を足す', '④ ダッシュボード'];
    st.forEach((s, i) => { const tt = t - 4 - i * 1.3; if (tt <= 0) return; const x = 520 + i * 180, h = 90 + i * 70, y = 540 - h;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = i === 3 ? ACC : ['#cfc8ff', '#b7adff', '#9d90ff'][i]; rr(x, y, 160, h, 10); ctx.fill();
      txt(s, x + 80, y - 18, 19, 800, INK, 'center'); ctx.globalAlpha = 1; if (i < 3 && tt > .4) arrow(x + 120, y - 40, x + 200, y - 100, P3, 3, tt - .4); });
    foot('いきなり大きく変えず、現場が恩恵を受ける所から。シナリオの合意は先に取る', t - 10);
    headline('シナリオは大きく、[検証は小さく]', t);
  }});

  S.push({name: '道具より業務', d: 21, draw(t) {
    plain(); tag('架空例｜少額修繕の承認', t);
    const lx = 90, rx = 690;
    if (t > .5) { ctx.globalAlpha = eo((t - .5) / .3); ctx.fillStyle = '#fbeceb'; rr(lx, 190, 500, 380, 16); ctx.fill(); txt('Before：承認ルート10通り', lx + 250, 220, 24, 900, HOT, 'center'); ctx.globalAlpha = 1;
      for (let i = 0; i < 10; i++) { const y = 260 + (i % 5) * 52, x = lx + 30 + Math.floor(i / 5) * 235; if (t < 1 + i * .15) continue;
        node(x, y, 70, 38, '申請', 1, P3); arrow(x + 74, y + 19, x + 104, y + 19, P3, 3, 1); node(x + 108, y, 50, 38, '課', 1, P3); arrow(x + 162, y + 19, x + 182, y + 19, P3, 3, 1); node(x + 184, y, 40, 38, i % 3 ? '部' : '長', 1, P3); } }
    if (t > 5) fx('アプリ化しても使われない', lx + 250, 540, 26, HOT, t - 5);
    if (t > 8) { box(rx, 190, 500, 110, [['記録を見ると', 22, 700, '#4a5262'], ['少額の却下は 0件', 34, 900, ACC]], t - 8); }
    if (t > 11) { ctx.globalAlpha = eo((t - 11) / .3); ctx.fillStyle = '#e6f5ee'; rr(rx, 320, 500, 250, 16); ctx.fill(); txt('After：事後報告に変更', rx + 250, 350, 24, 900, GRN, 'center'); ctx.globalAlpha = 1;
      node(rx + 40, 400, 120, 56, '申請', t - 11.5, GRN); arrow(rx + 164, 428, rx + 214, 428, GRN, 4, t - 12); node(rx + 218, 400, 120, 56, '手配', t - 12.3, GRN);
      node(rx + 218, 480, 240, 56, '上長へ通知・記録', t - 12.8, P2); if (t > 13.5) { txt('仕組みは数日で完成', rx + 250, 555, 20, 800, GRN, 'center'); } }
    foot('「その手続きは本当に要るか」を先に問う。道具の前に、業務を見直す', t - 15);
    headline('[道具の前に]業務を疑う', t);
  }});

  S.push({name: 'MECEと優先度', d: 18, draw(t) {
    plain(); const G = [['戦略', '目的が不明確・経営の理解不足', BLUE], ['人', '推進人材・現場のITリテラシー', ORG], ['手段', '予算・意思決定の遅さ', GRN], ['環境', '縦割り・既存システムの制約', P2]];
    G.forEach(([a, b, c], i) => { const tt = t - .5 - i * .7; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = c; rr(70, 180 + i * 98, 120, 80, 12); ctx.fill(); txt(a, 130, 220 + i * 98, 26, 900, '#fff', 'center');
      ctx.fillStyle = '#fff'; rr(200, 180 + i * 98, 330, 80, 12); ctx.fill(); txt(b, 216, 220 + i * 98, 18, 700, INK); ctx.globalAlpha = 1; });
    if (t > 4) { const x0 = 640, y0 = 175, w = 560, h = 400; ctx.globalAlpha = eo((t - 4) / .4);
      ctx.fillStyle = '#fff'; ctx.fillRect(x0, y0, w, h); ctx.strokeStyle = P3; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, w, h); ctx.beginPath(); ctx.moveTo(x0 + w / 2, y0); ctx.lineTo(x0 + w / 2, y0 + h); ctx.moveTo(x0, y0 + h / 2); ctx.lineTo(x0 + w, y0 + h / 2); ctx.stroke();
      txt('すぐやる', x0 + 20, y0 + 26, 19, 800, GRN); txt('主要プロジェクト', x0 + w - 20, y0 + 26, 19, 800, ACC, 'right'); txt('後回し', x0 + 20, y0 + h - 22, 19, 800, P3); txt('難題・慎重に計画', x0 + w - 20, y0 + h - 22, 19, 800, HOT, 'right');
      txt('影響度 →', x0 + w / 2, y0 + h + 22, 18, 700, P2, 'center'); ctx.save(); ctx.translate(x0 - 20, y0 + h / 2); ctx.rotate(-Math.PI / 2); txt('実現性 →', 0, 0, 18, 700, P2, 'center'); ctx.restore(); ctx.globalAlpha = 1;
      [['部門間の連携', .2, .25, GRN], ['経営の理解', .72, .3, BLUE], ['人材不足', .7, .75, ORG], ['既存システム', .85, .82, P2]].forEach(([s, px, py, c], i) => { const tt = t - 6 - i * .8; if (tt <= 0) return; const x = x0 + px * w, y = y0 + py * h;
        ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill(); txt(s, x, y - 26, 18, 800, INK, 'center'); ctx.globalAlpha = 1; }); }
    foot('「なぜその位置か」を根拠で説明できるようにする', t - 11);
    headline('[モレなくダブりなく]分けて、2軸に置く', t);
  }});

  S.push({name: '要求と要件', d: 20, draw(t) {
    plain(); const L = [['要求定義', 210], ['要件定義', 290], ['基本設計', 370], ['詳細設計', 450]], R = [['受け入れテスト', 210], ['システムテスト', 290], ['結合テスト', 370], ['単体テスト', 450]];
    L.forEach(([s, y], i) => node(150 + i * 70, y - 28, 210, 56, s, t - .4 - i * .4, i === 0 ? ORG : P3));
    node(500, 500, 280, 56, '製造（コーディング）', t - 2, P3);
    R.forEach(([s, y], i) => node(920 - i * 70, y - 28, 210, 56, s, t - 2.4 - (3 - i) * .4, i === 0 ? ORG : P3));
    if (t > 4.5) { for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(108,92,231,.35)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(364 + i * 70, L[i][1]); ctx.lineTo(916 - i * 70, R[i][1]); ctx.stroke(); ctx.setLineDash([]); } }
    if (t > 6) { pill('発注者が主体', 255, 168, t - 6, {align: 'center', bg: ORG, size: 20}); pill('発注者が確かめる', 1025, 168, t - 6, {align: 'center', bg: ORG, size: 20}); }
    if (t > 8) { box(90, 590, 520, 70, [['要求＝What　何を実現したいか', 23, 900, INK]], t - 8); box(670, 590, 520, 70, [['要件＝How　システムでどう実現するか', 23, 900, INK]], t - 8.6); }
    if (t > 11) fx('下流ほど直す費用が増える', 640, 400, 26, HOT, t - 11);
    headline('[要求]を具体化して、上流で決める', t);
  }});

  S.push({name: 'MoSCoW', d: 18, draw(t) {
    plain(); const C = [['Must', 'ないと運用できない', '案件の登録・稟議の承認', HOT], ['Should', '必要だが代わりがある', '写真の添付', ORG], ['Could', '余裕があれば', '施設別のグラフ', BLUE], ["Won't", '今回はやらない', '他社システムとの自動連携', P3]];
    C.forEach(([a, b, c, col], i) => { const tt = t - .5 - i * 1.1; if (tt <= 0) return; const x = 70 + i * 290, s = .85 + .15 * eb(tt / .35);
      ctx.save(); ctx.globalAlpha = cl(tt / .2); ctx.translate(x + 130, 330); ctx.scale(s, s); ctx.translate(-130, -150);
      ctx.fillStyle = '#fff'; rr(0, 0, 260, 300, 18); ctx.fill(); ctx.fillStyle = col; rr(0, 0, 260, 90, [18, 18, 0, 0]); ctx.fill();
      txt(a, 130, 46, 38, 900, '#fff', 'center'); txt(b, 130, 135, 21, 800, INK, 'center'); txt('例', 130, 190, 18, 700, P3, 'center'); txt(c, 130, 225, 18, 700, '#4a5262', 'center'); ctx.restore(); });
    if (t > 6) box(170, 510, 940, 100, [['「登録して、承認状況も見たい」→ 2つに分けてから並べる', 24, 900, INK], ['1文に2つの要求があると、全部Mustになってしまう', 20, 700, '#4a5262']], t - 6);
    headline('[MoSCoW]で優先度をつける', t);
  }});

  S.push({name: '曖昧語を数値に', d: 20, draw: sc.table('[曖昧な言葉]を、数値と条件に', ['曖昧な言葉', '書き換えの例'], [
    ['簡単に', 'PCかスマホから 3クリック以内で'],
    ['すぐに', '申請から 10秒以内に承認待ち一覧へ表示'],
    ['連携する', '連携元・連携先・方法・タイミングを書く'],
    ['把握したい', '誰が・いつ・何を見て・次に何をするか'],
    ['自動で', '自動にする作業と範囲を明確にする']], '「その数字は、誰がどうやって測りますか」に答えられれば合格', [260, 840])});

  S.push({name: '非機能要求', d: 21, draw: sc.table('機能以外も[数字で]書く（FURPS＋）', ['観点', '書き方の例（架空）'], [
    ['使いやすさ', '初めての人が説明書なしで登録できる'],
    ['信頼性', '稼働率 99.9%以上。障害は2時間以内に復旧'],
    ['性能', '朝のピークも95%の操作で3秒以内'],
    ['保守性', '問い合わせ窓口 平日9〜18時。操作ログ1年'],
    ['＋制約', 'SSOで社内IDと連携。データは国内に保存']], '数字は仮置きでよい。協力企業の提案で現実的な水準にすり合わせる', [240, 860])});

  S.push({name: '受け入れテスト', d: 18, draw(t) {
    plain(); tag('要求 → テストを番号で紐づける', t);
    const rows = [['前提', '施設担当のアカウントでログイン済み'], ['手順', 'スマホで「新規案件」→ 写真を撮る → 登録'], ['期待結果', '案件一覧に表示され、CM担当に通知が届く'], ['合否基準', '3クリック以内／通知は10秒以内']];
    rows.forEach(([a, b], i) => { const tt = t - .6 - i * .9; if (tt <= 0) return; const y = 200 + i * 78; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = DARK; rr(110, y, 170, 62, [12, 0, 0, 12]); ctx.fill(); txt(a, 195, y + 32, 22, 900, '#fff', 'center');
      ctx.fillStyle = '#fff'; rr(280, y, 560, 62, [0, 12, 12, 0]); ctx.fill(); txt(b, 300, y + 32, 21, 700, INK); ctx.globalAlpha = 1; });
    if (t > 5) { [['要求1 Must', 'T1 OK', 'T2 NG'], ['要求2 Should', 'T3 OK', ''], ['要求3 Could', 'T4 未', '']].forEach(([a, b, c], i) => { const tt = t - 5 - i * .6; if (tt <= 0) return; const y = 200 + i * 105;
      ctx.globalAlpha = eo(tt / .3); node(900, y, 170, 50, a, 1, i === 0 ? HOT : P3); txt(b, 1090, y + 15, 18, 800, b.includes('OK') ? GRN : P3); if (c) txt(c, 1090, y + 40, 18, 900, HOT); ctx.globalAlpha = 1; }); }
    if (t > 9) box(110, 540, 1060, 70, [['遅れたときは、Must の要求が動くことを最優先で確かめる', 24, 900, INK]], t - 9);
    headline('[誰がやっても同じ判定]になるテスト', t);
  }});

  S.push({name: '作り方を選ぶ', d: 20, draw: sc.compare('作り方は[期限・予算・運用体制]で選ぶ', [
    ['A', 'SaaS', ['設定中心で早く・安い', '運用は事業者に任せられる', '標準機能の範囲内'], GRN],
    ['B', 'クラウドで個別開発', ['業務に合わせて作れる', '基盤は任せ、アプリは保守', '費用と期間がかかる'], ORG],
    ['C', 'オンプレミス', ['自由度が高い', '機器の調達から必要', '運用もすべて自社'], P2]], '正解は1つではない。合わない部分は「どう実現するか」をRFPで提案してもらう')});

  S.push({name: 'RFIとRFP', d: 17, draw(t) {
    plain(); const st = [['ロングリスト', '候補を広く', 12, P3], ['RFI', '情報提供依頼\n実績・概算を聞く', 6, BLUE], ['ショートリスト', '数社に絞る', 3, ORG], ['RFP', '提案依頼\n方法・費用・日程', 2, ACC]];
    st.forEach(([a, b, n, c], i) => { const tt = t - .5 - i * 1.6; if (tt <= 0) return; const x = 80 + i * 295, y = 200;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = '#fff'; rr(x, y, 260, 330, 16); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.stroke();
      txt(a, x + 130, y + 40, 26, 900, c, 'center'); b.split('\n').forEach((l, k) => txt(l, x + 130, y + 90 + k * 30, 20, 700, INK, 'center'));
      for (let k = 0; k < n; k++) { const bx = x + 30 + (k % 4) * 52, by = y + 170 + Math.floor(k / 4) * 46; ctx.fillStyle = c; rr(bx, by, 40, 34, 6); ctx.fill(); }
      ctx.globalAlpha = 1; if (i < 3 && tt > .6) arrow(x + 264, y + 165, x + 292, y + 165, P3, 4, tt - .6); });
    foot('RFIは情報集め、RFPは具体的な提案集め。RFPは要求定義のあとに出す', t - 8);
    headline('[RFI]で絞り、[RFP]で提案をもらう', t);
  }});

  S.push({name: 'RFPの中身', d: 19, draw(t) {
    plain(); const it = [['1', 'プロジェクト概要', '背景・目的・効果を数字で（Why）', HOT], ['2', '機能要件', '機能一覧（重要度H/M/L）と業務の流れ', ACC], ['3', '非機能要件', '稼働率・性能・SSO・保存場所・移行', ACC], ['4', '前提・制約', '利用者数・連携先・期限・予算・体制', P2],
      ['5', '提案依頼内容', '実現方式・体制・移行・サポート', P2], ['6', '見積もり条件', '初期と運用を分け、5年総額で', ORG], ['7', '評価基準と配点', '合計100点。重視する所に厚く', GRN], ['8', '日程と提出方法', '質問期限・提出期限・説明会', P3]];
    it.forEach(([n, a, b, c], i) => { const tt = t - .5 - i * .7; const x = 80 + (i % 2) * 570, y = 180 + Math.floor(i / 2) * 104; if (tt <= 0) return;
      ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = '#fff'; rr(x, y, 540, 88, 12); ctx.fill(); ctx.fillStyle = c; rr(x, y, 10, 88, [12, 0, 0, 12]); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 46, y + 44, 20, 0, Math.PI * 2); ctx.fill(); txt(n, x + 46, y + 45, 20, 900, '#fff', 'center');
      txt(a, x + 80, y + 30, 23, 900, INK); txt(b, x + 80, y + 62, 18, 600, '#4a5262'); ctx.globalAlpha = 1; });
    if (t > 7) { ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 6; rr(76, 176, 548, 96, 14); ctx.stroke(); }
    headline('RFPは[なぜ]から書く', t);
  }});

  S.push({name: '費用と契約', d: 20, draw: sc.compare('費用は[5年総額]、契約は[責任の所在]で見る', [
    ['', '初期費用', ['開発・初期設定', '導入支援・マニュアル', '超えたらMの機能から\n範囲を見直す'], BLUE],
    ['', '運用費', ['利用料・サポート・更新', '含まれる内容を確認', '追加料金の条件まで聞く'], ORG],
    ['', '請負と準委任', ['請負：成果物の完成に責任', '準委任：作業の遂行を約束', '準委任は進め方と品質の\n判断が発注者側に残る'], P2]], '「一式」「別途」は、内訳と条件を質問で確かめる')});

  S.push({name: '先にものさし', d: 21, draw(t) {
    plain(); tag('評価項目の例｜運用・サポート', t);
    [['5点', '窓口・障害対応・操作説明が具体的で、\n発注者の運用負担が増えない', GRN], ['3点', '窓口と操作説明はあるが、\n障害時の対応時間などが一部あいまい', ORG], ['1点', '窓口・障害対応・説明のどれかがない、\nまたは運用作業を発注者に任せる', HOT]].forEach(([a, b, c], i) => {
      const tt = t - .5 - i * 1; if (tt <= 0) return; const y = 190 + i * 112; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = c; rr(70, y, 110, 96, [14, 0, 0, 14]); ctx.fill(); txt(a, 125, y + 49, 32, 900, '#fff', 'center');
      ctx.fillStyle = '#fff'; rr(180, y, 520, 96, [0, 14, 14, 0]); ctx.fill(); b.split('\n').forEach((l, k) => txt(l, 200, y + 34 + k * 30, 19, 700, INK)); ctx.globalAlpha = 1; });
    [['抜け', '頼んだのに答えていない', P2], ['あいまい', '書いてあるが判断できない', ORG], ['不一致', 'RFPの条件と違う', HOT]].forEach(([a, b, c], i) => {
      const tt = t - 5.5 - i * 1.2; if (tt <= 0) return; const y = 190 + i * 112; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(760, y, 450, 96, 14); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.stroke();
      txt(a, 790, y + 34, 26, 900, c); txt(b, 790, y + 70, 19, 700, INK); ctx.globalAlpha = 1; });
    if (t > 6) txt('論点の3つの種類', 985, 170, 20, 800, P2, 'center');
    foot('書いていないことは良い方に解釈しない。「満たしていない」として採点し、質問に回す', t - 11);
    headline('読む前に[ものさし]を決める', t);
  }});

  S.push({name: '2社の提案', d: 24, draw(t) {
    plain(); const x0 = 70, ws = [300, 400, 440], y0 = 140, rh = 54;
    const head = ['確認する条件（架空のRFP）', 'X社｜SaaS', 'Y社｜個別開発'];
    const rows = [['5年総額（予算内か）', ['1,200万円', GRN], ['2,280万円', INK]], ['運用費 年240万円以内', ['年180万円', GRN], ['年300万円 予算超', HOT]], ['SSO（稼働時から）', ['稼働の半年後', HOT], ['稼働時から', GRN]],
      ['会計CSV（既存の形式）', ['自社標準の形式', HOT], ['既存の形式に合わせる', GRN]], ['データ移行（3年分）', ['別途見積もり', ORG], ['3年分・リハーサル2回', GRN]], ['稼働率 99.9%以上', ['99.5%', HOT], ['99.9%', GRN]], ['運用の負担', ['事業者が運用', GRN], ['OS更新を発注者へ', HOT]]];
    let x = x0; ctx.fillStyle = DARK; rr(x0, y0, ws[0] + ws[1] + ws[2], 54, [14, 14, 0, 0]); ctx.fill(); head.forEach((h, k) => { txt(h, x + 20, y0 + 28, 21, 900, '#fff'); x += ws[k]; });
    rows.forEach((r, i) => { const tt = t - .8 - i * 1.3; if (tt <= 0) return; const y = y0 + 54 + i * rh; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; ctx.fillRect(x0, y, ws[0] + ws[1] + ws[2], rh); txt(r[0], x0 + 20, y + rh / 2, 20, 800, INK);
      txt(r[1][0], x0 + ws[0] + 20, y + rh / 2, 21, 800, r[1][1]); txt(r[2][0], x0 + ws[0] + ws[1] + 20, y + rh / 2, 21, 800, r[2][1]); ctx.globalAlpha = 1; });
    if (t > 11) { pill('X社：安く早いが、必須条件（SSO・連携形式）に論点', 640, 616, t - 11, {align: 'center', bg: HOT, size: 20}); }
    if (t > 14) { pill('Y社：条件にほぼ数字で回答。予算超過と運用負担に論点', 640, 666, t - 14, {align: 'center', bg: ORG, size: 20}); }
    headline('架空の[2社]の提案を比べる', t, 76, 34);
  }});

  S.push({name: '選び方と伝え方', d: 21, draw(t) {
    plain(); [['① 合計点', '差は参考にとどめる', P3], ['② 必須条件', '期限・予算・SSO・保存場所', HOT], ['③ 解決できるか', '修正・交渉で直せるか', GRN]].forEach(([a, b, c], i) => {
      const tt = t - .5 - i * 1; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = '#fff'; rr(70, 180 + i * 100, 470, 84, 14); ctx.fill(); ctx.fillStyle = c; rr(70, 180 + i * 100, 12, 84, [14, 0, 0, 14]); ctx.fill();
      txt(a, 100, 210 + i * 100, 25, 900, c); txt(b, 100, 245 + i * 100, 19, 700, INK); ctx.globalAlpha = 1; });
    if (t > 4) box(70, 490, 470, 110, [['条件つきで第一候補を決める', 23, 900, INK], ['例：Y社。運用費の見直しと保守範囲を条件に', 18, 700, '#4a5262']], t - 4);
    const F = [['良い点', '朝のピークを想定した性能試験が\n計画にある点は心強いです', GRN], ['事実', '運用費が年300万円で、\nRFPの上限（年240万円）を超えています', P2], ['理由', '社内で承認済みの予算の上限です', P2], ['依頼', '範囲や保守内容を見直した案を\n○月○日までにお示しください', ACC]];
    F.forEach(([a, b, c], i) => { const tt = t - 7 - i * 1.4; if (tt <= 0) return; const y = 170 + i * 112; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = c; rr(600, y, 120, 96, [14, 0, 0, 14]); ctx.fill(); txt(a, 660, y + 49, 24, 900, '#fff', 'center');
      ctx.fillStyle = '#fff'; rr(720, y, 490, 96, [0, 14, 14, 0]); ctx.fill(); b.split('\n').forEach((l, k) => txt(l, 740, y + (b.includes('\n') ? 34 : 49) + k * 30, 19, 700, INK)); ctx.globalAlpha = 1; });
    foot('決めつけない・丸投げしない。何を、いつまでに示してほしいかまで書く', t - 14);
    headline('合計点だけで決めず、[事実→理由→依頼]で伝える', t, 76, 34);
  }});

  S.push({name: 'CMに置き換える', d: 20, draw: sc.table('建設CMの仕事に[置き換える]', ['システム発注', '改修工事のCMでは'], [
    ['RFP（提案依頼書）', '見積要項書・現場説明書'],
    ['RFI（情報提供依頼）', '事前の業者ヒアリング・参考見積もり'],
    ['MoSCoW', '必須工事／要望工事／次期へ回す工事'],
    ['非機能要求', '性能・保証・営業中の制約の特記'],
    ['受け入れテスト', '竣工検査・試運転の合格基準'],
    ['提案の評価と配点', '業者選定の評価表・査定の根拠']], '請負と準委任の違いは、工事請負契約とCM業務の委託の違いにも重なる', [380, 720])});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['業務を図に', '5W1Hと\nフロー図', BLUE], ['数値で書く', '誰がどう\n測るか', ORG], ['先にものさし', '配点と\n5・3・1点', ACC], ['良い点も伝える', '事実→理由\n→依頼', GRN]], '会社・金額・件数はすべて架空例です')});
