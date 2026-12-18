  // 改修・解体の法令許認可 14のトリガー（建築確認・法定報告）— 公的資料で確認した代表的な基準。事例は架空
  const P2 = '#5b6474', P3 = '#8a93a3', P4 = '#c4ccd8', ORG = '#e09a00', PUR = '#6c5ce7', PINK = '#d6336c';
  function txt(s, x, y, size, wt, col, align = 'left') { ctx.font = f(wt, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function lines(s, x, y, size, wt, col, align = 'left', lh) { s.split('\n').forEach((l, k) => txt(l, x, y + k * (lh || size * 1.4), size, wt, col, align)); }
  function pop(t) { return t <= 0 ? 0 : .85 + .15 * eb(t / .35); }
  function node(x, y, w, h, label, t, col = ACC, sub, size) {
    if (t <= 0) return; const s = pop(t);
    ctx.save(); ctx.globalAlpha = cl(t / .2); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; rr(3, 5, w, h, 12); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, w, h, 12); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    txt(label, w / 2, sub ? h / 2 - 13 : h / 2 + 1, size || (label.length > 12 ? 19 : 22), 800, INK, 'center'); if (sub) txt(sub, w / 2, h / 2 + 17, 17, 600, P2, 'center');
    ctx.restore();
  }
  function day(s, x, y, t, col = ORG) { if (t <= 0) return; ctx.save(); ctx.globalAlpha = eo(t / .3); ctx.font = f(900, 20); const w = ctx.measureText(s).width + 24; ctx.fillStyle = col; rr(x, y - 16, w, 32, 16); ctx.fill(); txt(s, x + w / 2, y + 1, 20, 900, '#fff', 'center'); ctx.restore(); return w; }
  function rowList(items, x0, y0, rh, t, t0 = .6, step = .8, wName = 520) {   // [id, name, law, days?, col?]
    items.forEach(([id, a, b, d, col], i) => { const tt = t - t0 - i * step; if (tt <= 0) return; const y = y0 + i * rh; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = i % 2 ? '#f6f8fb' : '#fff'; rr(x0, y, 1140, rh - 6, 10); ctx.fill();
      ctx.fillStyle = col || ACC; rr(x0, y, 110, rh - 6, [10, 0, 0, 10]); ctx.fill(); txt(id, x0 + 55, y + (rh - 6) / 2, 18, 900, '#fff', 'center');
      txt(a, x0 + 128, y + (rh - 6) / 2, 21, 800, INK); txt(b, x0 + 128 + wName, y + (rh - 6) / 2, 17, 600, P2); ctx.globalAlpha = 1;
      if (d) day(d, x0 + 1140 - 118, y + (rh - 6) / 2, tt - .2, d.includes('以内') ? PINK : ORG); });
  }

  S.push({name: 'タイトル', d: 9, draw: sc.title('法令許認可 14のトリガー', '工事名ではなく「行為」から引く', '改修・解体・用途変更・小規模新築 ／ 三層の法令 ／ 着工日から逆算', 'CM知識一覧｜建築確認・法定報告')});

  S.push({name: '3つの章', d: 15, draw(t) {
    plain(); const L = [['第1章', '引き方', '行為で分解\n三層を同時に見る\n14のトリガー', BLUE], ['第2章', 'トリガー別の手続', 'T1〜T14の項目\n判断を分ける図解\n法定の日数', ACC], ['第3章', '期間から逆算', '半年〜1年／1〜3か月\n法定日数\n完了後の期限', GRN]];
    L.forEach(([a, b, c, col], i) => { const tt = t - .6 - i * 2.2; if (tt <= 0) return; const x = 90 + i * 380, y = 180, s = pop(tt);
      ctx.save(); ctx.globalAlpha = cl(tt / .2); ctx.translate(x + 165, y + 175); ctx.scale(s, s); ctx.translate(-165, -175);
      ctx.fillStyle = 'rgba(0,0,0,.15)'; rr(4, 6, 330, 350, 18); ctx.fill(); ctx.fillStyle = '#fff'; rr(0, 0, 330, 350, 18); ctx.fill();
      ctx.fillStyle = col; rr(0, 0, 330, 84, [18, 18, 0, 0]); ctx.fill(); txt(a, 24, 42, 22, 900, '#fff'); txt(b, 306, 43, b.length > 6 ? 24 : 30, 900, '#fff', 'right');
      lines(c, 165, 150, 23, 800, INK, 'center', 50); ctx.restore(); if (i < 2 && tt > .8) arrow(x + 336, y + 175, x + 374, y + 175, P3, 5, tt - .8); });
    foot('同じトリガーの番号（T1〜T14）で、チェック表と工程表をつなぐ', t - 9);
    headline('[引き方 → トリガー → 逆算]の3章', t);
  }});

  S.push({name: '行為で引く', d: 22, draw(t) {
    plain(); pill('工事名「外壁改修」', 210, 150, t - .3, {align: 'center', bg: DARK, size: 22});
    ['足場を組む', '窓を替える', '防水を打つ', '機器を更新'].forEach((s, i) => { if (t > 1 + i * .5) { arrow(210, 172, 120 + i * 62, 232, P3, 3, t - 1 - i * .5); } node(40 + (i % 2) * 175, 250 + Math.floor(i / 2) * 76, 160, 56, s, t - 1.2 - i * .5, BLUE); });
    const F = [['行為を洗い出す', '要項書・図面から全部書き出す'], ['トリガーを選ぶ', 'T1〜T14。通常3〜6件が該当'], ['各項目を判定', '該当／非該当／要確認'], ['着工日から逆算', '契約日を起点にしない'], ['要確認を潰す', '事前相談は日付と担当者を記録']];
    F.forEach(([a, b], i) => { const tt = t - 3.5 - i * 1.6; if (tt <= 0) return; const y = 150 + i * 94, x = 420; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(x, y, 800, 80, 14); ctx.fill(); ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(x + 44, y + 40, 24, 0, Math.PI * 2); ctx.fill();
      txt(String(i + 1), x + 44, y + 41, 24, 900, '#fff', 'center'); txt(a, x + 90, y + 28, 25, 900, INK); txt(b, x + 90, y + 58, 19, 700, P2); ctx.globalAlpha = 1; });
    if (t > 13) box(40, 430, 340, 150, [['数値が決まるまでは', 21, 900, HOT], ['「要確認」のまま', 26, 900, HOT], ['石綿・PCB・土壌・文化財・構造', 16, 700, '#4a5262']], t - 13);
    headline('工事名ではなく[行為]で引く', t);
  }});

  S.push({name: '三層の法令', d: 18, draw(t) {
    plain(); const L = [['建築基準法', '建物の基準と、確認申請・完了検査', '確認申請／用途変更／大規模の修繕・模様替／防火区画／避難／内装制限／定期報告', BLUE], ['消防法', '用途と規模に応じた消防用設備等', '消防同意／消防用設備等／着工届・設置届／防火管理者／防炎／火気使用設備', HOT], ['個別法・条例', '工事の内容ごとに、窓口もそれぞれ', '石綿／廃棄物・建設リサイクル／フロン・PCB／水質・下水／道路／都市計画・盛土／景観／登記', GRN]];
    L.forEach(([a, b, c, col], i) => { const tt = t - .6 - i * 2.4; if (tt <= 0) return; const y = 160 + i * 140, x = 90 + i * 30, w = 1100 - i * 60; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; rr(x + 4, y + 6, w, 120, 16); ctx.fill(); ctx.fillStyle = '#fff'; rr(x, y, w, 120, 16); ctx.fill(); ctx.fillStyle = col; rr(x, y, 230, 120, [16, 0, 0, 16]); ctx.fill();
      txt(a, x + 115, y + 48, 26, 900, '#fff', 'center'); txt('第' + (i + 1) + '層', x + 115, y + 84, 18, 800, 'rgba(255,255,255,.85)', 'center');
      txt(b, x + 254, y + 38, 22, 900, INK); txt(c, x + 254, y + 82, 16, 700, P2); ctx.globalAlpha = 1; });
    if (t > 9.5) pill('確認申請が不要な工事でも、消防法と個別法は掛かる', 640, 620, t - 9.5, {align: 'center', bg: HOT, size: 22});
    headline('法令は[三層]が同時に掛かる', t);
  }});

  S.push({name: '14のトリガー', d: 19, draw(t) {
    plain(); const G = [['建物に手を入れる', BLUE, [['T1', '外壁・屋根・防水'], ['T2', '内装・間仕切り'], ['T3', '用途の変更'], ['T4', '建築設備の更新'], ['T5', '厨房・水回り'], ['T6', '構造躯体・増築'], ['T7', '屋上の機器設置'], ['T12', '昇降機の更新']]],
      ['壊す・建てる', HOT, [['T8', '建物の解体'], ['T14', '小規模な新築']]], ['敷地・外まわり', GRN, [['T9', '仮設・足場・搬入'], ['T10', '造成・外構'], ['T11', '看板・サイン']]], ['工事のあと', PUR, [['T13', '竣工後の手続']]]];
    let k = 0; const hl = t > 12 ? ['T1', 'T9', 'T4', 'T7', 'T13'] : [];
    G.forEach(([g, col, items], gi) => { const x = gi === 0 ? 60 : 680, y0 = gi === 0 ? 150 : [150, 300, 500][gi - 1]; const tt0 = t - .4 - gi * 1.2; if (tt0 <= 0) return;
      txt(g, x, y0 + 4, 21, 900, col);
      items.forEach(([id, n], i) => { const tt = tt0 - .3 - i * .25; if (tt <= 0) return; const yy = y0 + 22 + (gi === 0 ? i * 58 : i * 50), on = hl.includes(id);
        ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = on ? '#fff4e6' : '#fff'; rr(x, yy, gi === 0 ? 560 : 540, gi === 0 ? 50 : 42, 10); ctx.fill(); if (on) { ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke(); }
        ctx.fillStyle = col; rr(x, yy, 74, gi === 0 ? 50 : 42, [10, 0, 0, 10]); ctx.fill(); txt(id, x + 37, yy + (gi === 0 ? 25 : 21), 20, 900, '#fff', 'center'); txt(n, x + 92, yy + (gi === 0 ? 25 : 21), 21, 800, INK); ctx.globalAlpha = 1; }); });
    if (t > 12) txt('例：外壁改修 → T1＋T9＋T4＋T7＋T13', 1220, 660, 21, 900, ACC, 'right');
    headline('[14のトリガー]を4つのグループで', t);
  }});

  S.push({name: 'T1 外装', d: 23, draw(t) {
    plain(); pill('T1 外壁・屋根・防水', 70, 140, t, {bg: ACC, size: 22});
    rowList([['必ず', '石綿の事前調査・結果報告', '大気汚染防止法／石綿則', '', HOT], ['必ず', '産業廃棄物の委託契約・マニフェスト', '廃棄物処理法', '', HOT], ['規模', '大規模の修繕・模様替の確認申請', '建築基準法 第6条', '', BLUE], ['立地', '防火・準防火地域の外壁・軒裏の性能', '建築基準法 第61条', '', BLUE], ['立地', '景観計画区域内行為の届出', '景観法 第16条／条例', '30日前', GRN], ['立地', '自然公園 普通地域の届出／特別地域の許可', '自然公園法 第33条・第20条', '', GRN], ['仮設', '足場の設置届（機械等設置届）', '労働安全衛生法 第88条', '30日前', PUR]], 70, 175, 62, t, .6, 1.1, 470);
    if (t > 10) box(70, 618, 1140, 56, [['修繕・模様替は、2025年4月以降も省エネ基準の適合義務の対象外（新築・増改築が対象）', 19, 800, INK]], t - 10);
    headline('T1 外装は「修繕だから[申請不要]」と決め打ちしない', t, 76, 34);
  }});

  S.push({name: '石綿の手続', d: 25, draw: sc.table('石綿：[調査は全工事]、報告と届出は規模とレベルで', ['区分', '事前調査', '電子報告', '作業届（14日前）'], [
    ['解体 床面積80㎡以上', '必要（有資格者）', '必要', 'レベル1・2のみ'],
    ['解体 80㎡未満', '必要（有資格者）', '不要', 'レベル1・2のみ'],
    ['改修 請負100万円以上', '必要（有資格者）', '必要', 'レベル1・2のみ'],
    ['改修 100万円未満', '必要（有資格者）', '不要', 'レベル1・2のみ']], '作業届の義務者は発注者。L1＝吹付け石綿等、L2＝保温材・耐火被覆・断熱材', [300, 280, 220, 300])});

  S.push({name: 'T2 内装', d: 22, draw(t) {
    plain(); pill('T2 内装・間仕切り', 70, 140, t, {bg: ACC, size: 22});
    const A = ['防火区画（面積・竪穴・異種用途）', '区画貫通部の措置', '内装制限', '採光・無窓居室の判定', '非常用照明・排煙', '廊下幅・歩行距離・直通階段', '非常用進入口・代替進入口', '天井高・シックハウス換気'];
    if (t > .5) txt('設計段階で検証', 70, 200, 22, 900, BLUE);
    A.forEach((s, i) => { const tt = t - .8 - i * .5; if (tt <= 0) return; const x = 70 + (i % 2) * 330, y = 225 + Math.floor(i / 2) * 70; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = '#fff'; rr(x, y, 315, 58, 10); ctx.fill(); ctx.fillStyle = BLUE; rr(x, y, 8, 58, [10, 0, 0, 10]); ctx.fill(); txt(s, x + 22, y + 30, s.length > 13 ? 16 : 18, 800, INK); ctx.globalAlpha = 1; });
    if (t > 6) txt('手続', 780, 200, 22, 900, ORG);
    [['消防用設備等の着工届', '10日前'], ['消防用設備等の設置届', '4日以内'], ['分別解体等の届出（該当時）', '7日前'], ['防炎物品の使用', '']].forEach(([s, d], i) => { const tt = t - 6.4 - i * .9; if (tt <= 0) return; const y = 225 + i * 70; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = '#fff'; rr(780, y, 430, 58, 10); ctx.fill(); txt(s, 800, y + 30, 18, 800, INK); ctx.globalAlpha = 1; if (d) day(d, 1100, y + 29, tt - .2, d.includes('以内') ? PINK : ORG); });
    if (t > 11) pill('申請が不要でも、法適合は別。平面が動くたびに再検証', 640, 620, t - 11, {align: 'center', bg: HOT, size: 22});
    headline('T2 内装は[設計の検証]と[消防の手続]', t);
  }});

  S.push({name: '防火区画', d: 18, draw(t) {
    plain();
    const P = [['面積区画', '耐火構造なら\n1,500㎡以内ごと', BLUE], ['竪穴区画', '階段・吹抜け・EVの\nたて穴を囲む', ACC], ['異種用途区画', '用途が混在する\n部分の間を区画', GRN]];
    P.forEach(([a, b, col], i) => { const tt = t - .5 - i * 2.4; const x = 80 + i * 390; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(x, 160, 350, 400, 16); ctx.fill(); txt(a, x + 175, 200, 26, 900, col, 'center'); lines(b, x + 175, 486, 19, 800, INK, 'center', 30);
      ctx.strokeStyle = P4; ctx.lineWidth = 3;
      if (i === 0) { ctx.strokeRect(x + 40, 250, 270, 190); if (tt > .8) { ctx.strokeStyle = HOT; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x + 175, 250); ctx.lineTo(x + 175, 440); ctx.stroke(); txt('≦1,500㎡', x + 108, 345, 18, 900, BLUE, 'center'); txt('≦1,500㎡', x + 242, 345, 18, 900, BLUE, 'center'); } }
      if (i === 1) { for (let k = 0; k < 4; k++) ctx.strokeRect(x + 60, 250 + k * 48, 230, 48); if (tt > .8) { ctx.strokeStyle = HOT; ctx.lineWidth = 7; ctx.strokeRect(x + 150, 250, 60, 192); txt('階段', x + 180, 346, 16, 900, HOT, 'center'); } }
      if (i === 2) { ctx.strokeRect(x + 60, 250, 230, 96); ctx.strokeRect(x + 60, 346, 230, 96); txt('事務所など', x + 175, 298, 18, 800, P2, 'center'); txt('飲食店・物販など', x + 175, 394, 18, 800, P2, 'center'); if (tt > .8) { ctx.strokeStyle = HOT; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x + 60, 346); ctx.lineTo(x + 290, 346); ctx.stroke(); } }
      ctx.globalAlpha = 1; });
    if (t > 9) pill('赤線＝区画の床・壁と防火設備。ここを動かすと確認申請の対象になり得る', 640, 615, t - 9, {align: 'center', bg: DARK, size: 20});
    headline('[防火区画]は3種類', t);
  }});

  S.push({name: 'T3 用途変更', d: 27, draw(t) {
    plain(); const Q = [['変更後は特殊建築物か', 'いいえ → 申請不要'], ['その部分が200㎡超か', 'いいえ → 申請不要'], ['政令の類似用途相互間か', 'はい → 申請不要']];
    Q.forEach(([a, b], i) => { const tt = t - .6 - i * 1.6; if (tt <= 0) return; const y = 150 + i * 118; node(70, y, 380, 76, a, tt, BLUE); if (tt > .5) { txt(b, 470, y + 40, 19, 800, P2); } if (i < 2 && tt > .6) arrow(260, y + 78, 260, y + 114, BLUE, 4, tt - .6); });
    if (t > 5.5) { arrow(260, 152 + 2 * 118 + 78, 260, 152 + 2 * 118 + 116, ACC, 4, t - 5.5); node(70, 510, 380, 80, '用途変更の確認申請（法87条）', t - 5.8, ACC); }
    if (t > 8) { ctx.globalAlpha = eo((t - 8) / .4); ctx.fillStyle = '#fff4e6'; rr(760, 150, 450, 440, 16); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha = 1; txt('申請の要否と関係なく検討', 985, 186, 22, 900, ORG, 'center'); }
    ['消防用設備の現行基準', '耐火・準耐火の要件', '積載荷重の構造検証', '保健所の施設基準', 'バリアフリー法の基準', '駐車場の附置義務', '定期報告の対象か'].forEach((s, i) => { if (t > 8.8 + i * .7) { check(800, 236 + i * 50, t - 8.8 - i * .7, GRN); txt(s, 840, 236 + i * 50, 21, 800, INK); } });
    if (t > 15.5) pill('検査済証がない建物は、法適合状況の調査から始まる', 640, 640, t - 15.5, {align: 'center', bg: HOT, size: 21});
    headline('T3 用途変更：[申請不要]は[法適合]ではない', t);
  }});

  S.push({name: '消防法の遡及', d: 22, draw: sc.compare('[消防法]は現行基準が掛かりやすい', [
    ['建築基準法', '既存不適格の扱い', ['原則、現行規定は適用しない', '（法第3条第2項）', '増改築等で一部が遡及'], BLUE],
    ['消防法', '既存の特例と例外', ['特定防火対象物へ用途変更→\n消防用設備等は現行基準', '消火器・誘導灯などは\n用途を問わず現行基準', '一定の増改築・模様替で現行基準'], HOT]], 'スプリンクラーの新設が必要になると工事費の桁が変わる。検討の初期に消防と協議')});

  S.push({name: 'T4 設備更新', d: 22, draw(t) {
    plain(); pill('T4 建築設備の更新', 70, 140, t, {bg: ACC, size: 22});
    rowList([['フロン', '回収の委託・引取証明書（3年保存）', 'フロン排出抑制法', '', GRN], ['PCB', '含有機器の確認・届出・処分', 'PCB特別措置法', '', HOT], ['電気', '自家用電気工作物の工事計画届出', '電気事業法', '30日前', BLUE], ['冷凍', '冷凍設備の許可・届出', '高圧ガス保安法', '', BLUE], ['水道', '給水装置工事の事前協議・申請', '水道法／水道条例', '', BLUE], ['消防', '消防用設備等の着工届・設置届', '消防法 第17条の14 ほか', '10日前', HOT], ['区画', '防火区画貫通部の措置（ルート変更）', '建築基準法施行令 第112条', '', PUR]], 70, 175, 62, t, .6, 1, 470);
    if (t > 10) box(70, 618, 1140, 56, [['低濃度PCB廃棄物の処分期限は2027年3月31日。フロン・PCBの書類は発注者（管理者）側に残す', 19, 800, INK]], t - 10);
    headline('T4 設備更新は[個別法]が主役', t);
  }});

  S.push({name: 'T5 厨房', d: 21, draw(t) {
    plain(); const x0 = 170, x1 = 1110, y = 330;
    if (t > .4) { ctx.strokeStyle = P4; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0 - 60, y); ctx.lineTo(x0 - 60 + (x1 - x0 + 120) * eo(cl((t - .4) / 1.5)), y); ctx.stroke(); }
    if (t > 1.5) { node(x0 - 110, y - 150, 220, 74, '届出', t - 1.5, BLUE, '水質汚濁防止法 第5条'); arrow(x0, y - 74, x0, y - 16, BLUE, 4, t - 1.8); txt('着手の60日前まで', x0, y + 36, 18, 800, BLUE, 'center'); }
    if (t > 3) { const k = eo(cl((t - 3) / 2.5)); ctx.fillStyle = 'rgba(232,67,47,.18)'; ctx.fillRect(x0, y - 24, (x1 - x0) * k, 48); ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.strokeRect(x0, y - 24, (x1 - x0) * k, 48); if (k > .9) { txt('受理から60日間は着手できない', (x0 + x1) / 2, y - 60, 24, 900, HOT, 'center'); txt('（期間が短縮される場合あり）', (x0 + x1) / 2, y - 30 - 2, 16, 700, HOT, 'center'); } }
    if (t > 5.5) { node(x1 - 90, y + 50, 180, 64, '着手', t - 5.5, GRN); }
    const L = [['保健所協議', '営業許可の施設基準', 1], ['確認申請図に反映', '動線・間仕切り', 2], ['グリース阻集器', '容量・清掃動線', 3]];
    L.forEach(([a, b], i) => node(140 + i * 360, 520, 320, 76, a, t - 8 - i * 1.4, ORG, b));
    if (t > 9) { arrow(460, 558, 500, 558, ORG, 4, t - 9); arrow(820, 558, 860, 558, ORG, 4, t - 10.4); }
    if (t > 12) txt('この順序を守らないと、計画変更で開業日が動く', 640, 640, 21, 900, HOT, 'center');
    headline('T5 厨房は[60日前]の届出が工程を決める', t);
  }});

  S.push({name: 'T6 構造・増築', d: 22, draw: sc.compare('T6 2025年4月から[大規模な修繕]も確認申請の対象が拡大', [
    ['新2号', '階数2以上 または 200㎡超', ['構造によらず対象', '主要構造部の過半の修繕・\n模様替で確認申請が必要', '管理棟・休憩所クラスも対象に'], ACC],
    ['新3号', '平屋 かつ 200㎡以下', ['大規模の修繕・模様替の\n確認申請は不要', '実体規定（単体規定）は適用', '既存図がなければ現況調査から'], BLUE]], '水回りのリフォームや仕上げ材だけの改修は、過半の修繕に当たらない')});

  S.push({name: '過半の数え方', d: 20, draw(t) {
    plain(); const R = [['壁', '面積 または 長さ'], ['柱', '本数'], ['床', '面積'], ['はり', '本数'], ['屋根', '面積'], ['階段', '箇所数']];
    R.forEach(([a, b], i) => { const tt = t - .4 - i * .5; if (tt <= 0) return; const y = 160 + i * 66; ctx.globalAlpha = eo(tt / .3); ctx.fillStyle = '#fff'; rr(70, y, 420, 56, 10); ctx.fill(); ctx.fillStyle = BLUE; rr(70, y, 110, 56, [10, 0, 0, 10]); ctx.fill(); txt(a, 125, y + 29, 24, 900, '#fff', 'center'); txt(b, 200, y + 29, 21, 800, INK); ctx.globalAlpha = 1; });
    const B = [[45, '過半に満たない → 該当しない', GRN], [62, '過半を超える → 確認申請が必要', HOT]];
    B.forEach(([p, s, col], i) => { const tt = t - 5 - i * 2.4; if (tt <= 0) return; const y = 220 + i * 170, x = 580, w = 600; ctx.fillStyle = '#e6eaf0'; rr(x, y, w, 56, 10); ctx.fill();
      const k = eo(cl(tt / 1.2)); ctx.fillStyle = col; rr(x, y, w * p / 100 * k, 56, 10); ctx.fill(); txt(Math.round(p * k) + '%', x + w * p / 100 * k + 12, y + 29, 26, 900, col);
      if (tt > 1.2) txt(s, x, y + 90, 22, 900, col); });
    if (t > 4.6) { ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(880, 190); ctx.lineTo(880, 500); ctx.stroke(); ctx.setLineDash([]); txt('1/2', 880, 176, 22, 900, INK, 'center'); }
    if (t > 11) pill('数え方で結論が変わる。審査機関との合意を議事録に残す', 640, 620, t - 11, {align: 'center', bg: DARK, size: 21});
    headline('主要構造部の[過半]を数える', t);
  }});

  S.push({name: 'T7・T11・T12', d: 22, draw: sc.cards('[軽く見える工事]にも手続が重なる', [
    ['T7 屋上の機器', '追加荷重の構造検証\n航空法の制限表面（クレーンも対象）', BLUE],
    ['T11 看板・サイン', '屋外広告物の許可と更新\n4m超の広告塔は工作物の確認申請', GRN],
    ['T12 昇降機', '全面的な更新は確認申請の対象\n完了検査・定期検査報告', PUR],
    ['見落とし例', '外装サインで代替進入口をふさぐ\n期限切れの看板が改修で発覚', HOT]], '更新機器が既存より重いことは多い。据付前に荷重を確認')});

  S.push({name: 'T8 解体', d: 24, draw(t) {
    plain(); const x0 = 90, x1 = 1190, y = 330, P = [['契約前', 0, '石綿の事前調査（有資格者）\nPCBの確認・業者の登録確認', HOT], ['D−30日', .32, '土地の形質変更の届出\n（3,000㎡以上など）', ORG], ['D−14日', .52, '石綿の作業届\n（レベル1・2）', ORG], ['D−7日', .7, '分別解体等の届出（80㎡以上）\n特定建設作業の届出', ORG], ['完了後', 1, 'マニフェストの確認\n滅失登記（1か月以内）', PINK]];
    if (t > .3) { ctx.strokeStyle = P4; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0) * eo(cl((t - .3) / 2)), y); ctx.stroke(); }
    if (t > 2) { const xd = x0 + (x1 - x0) * .85; ctx.fillStyle = GRN; ctx.beginPath(); ctx.moveTo(xd, y - 30); ctx.lineTo(xd + 16, y - 52); ctx.lineTo(xd - 16, y - 52); ctx.fill(); txt('着工 D日', xd, y - 68, 20, 900, GRN, 'center'); }
    P.forEach(([a, k, b, col], i) => { const tt = t - 2.4 - i * 1.6; if (tt <= 0) return; const x = x0 + (x1 - x0) * k; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill(); txt(a, x, y + (i % 2 ? -40 : 44), 22, 900, col, 'center');
      const by = i % 2 ? 150 : 400, bx = Math.min(Math.max(x - 150, 40), 940); ctx.fillStyle = '#fff'; rr(bx, by, 300, 100, 12); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); lines(b, bx + 16, by + 34, 17, 800, INK, 'left', 30); ctx.globalAlpha = 1; });
    if (t > 12) pill('分別解体等の届出と石綿の作業届は、発注者が届け出る', 640, 600, t - 12, {align: 'center', bg: DARK, size: 21});
    headline('T8 解体は[契約前の調査]から逆算', t);
  }});

  S.push({name: 'T9 仮設・道路', d: 19, draw: sc.compare('T9 道路は[占用]と[使用]の2つがそろって着工', [
    ['道路法', '占用許可', ['足場・仮囲いを置き続ける', '窓口：道路管理者（第32条）', '歩行者通路の幅を確保'], BLUE],
    ['道交法', '使用許可', ['道路上で作業・工事をする', '窓口：警察署（第77条）', '通常は占用許可を先に取る'], ORG],
    ['安衛法', '設置届', ['足場・ゴンドラは30日前', '乗入れ口の新設は道路法24条', '期日の管理はCMが持つ'], PUR]], '片方だけでは着工できない')});

  S.push({name: 'T10 造成・外構', d: 22, draw: sc.table('T10 造成・外構は[企画段階]で確認する', ['手続', '根拠', '期間の目安'], [
    ['林地開発許可', '森林法 第10条の2', '半年〜1年'],
    ['農用地区域からの除外・農地転用', '農振法／農地法', '数か月〜1年以上'],
    ['開発許可／盛土規制法の許可', '都市計画法 第29条／盛土規制法', '3〜6か月'],
    ['埋蔵文化財の届出', '文化財保護法 第93条', '60日前＋調査次第'],
    ['土地の形質変更の届出', '土壌汚染対策法 第4条', '30日前'],
    ['河川区域内の占用・工作物', '河川法 第24条・第26条', '1〜3か月（出水期に注意）']], '面積は一体の工事区域で判定。工区や契約を分けても合算される', [430, 400, 270])});

  S.push({name: '盛土規制法', d: 22, draw(t) {
    plain(); const C = [['盛土で崖', '1m超', BLUE], ['切土で崖', '2m超', ORG], ['盛土の高さ', '2m超', ACC], ['土地の面積', '500㎡超', GRN]];
    C.forEach(([a, b, col], i) => { const tt = t - .6 - i * 1.8; const x = 70 + i * 290; if (tt <= 0) return; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = '#fff'; rr(x, 160, 270, 340, 16); ctx.fill(); txt(a, x + 135, 196, 24, 900, col, 'center'); txt(b, x + 135, 450, 36, 900, col, 'center');
      ctx.fillStyle = '#e9dcc5'; ctx.strokeStyle = '#a08560'; ctx.lineWidth = 3;
      if (i === 0) { ctx.beginPath(); ctx.moveTo(x + 30, 400); ctx.lineTo(x + 30, 330); ctx.lineTo(x + 130, 330); ctx.lineTo(x + 170, 280); ctx.lineTo(x + 240, 280); ctx.lineTo(x + 240, 400); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(43,125,233,.35)'; ctx.beginPath(); ctx.moveTo(x + 130, 330); ctx.lineTo(x + 170, 280); ctx.lineTo(x + 240, 280); ctx.lineTo(x + 240, 330); ctx.closePath(); ctx.fill(); }
      if (i === 1) { ctx.beginPath(); ctx.moveTo(x + 30, 400); ctx.lineTo(x + 30, 250); ctx.lineTo(x + 120, 250); ctx.lineTo(x + 160, 340); ctx.lineTo(x + 240, 340); ctx.lineTo(x + 240, 400); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      if (i === 2) { ctx.beginPath(); ctx.moveTo(x + 30, 400); ctx.lineTo(x + 80, 290); ctx.lineTo(x + 190, 290); ctx.lineTo(x + 240, 400); ctx.closePath(); ctx.fillStyle = 'rgba(232,89,12,.3)'; ctx.fill(); ctx.stroke(); }
      if (i === 3) { ctx.fillStyle = 'rgba(30,158,90,.25)'; ctx.fillRect(x + 40, 260, 190, 130); ctx.strokeRect(x + 40, 260, 190, 130); txt('高さを問わず', x + 135, 325, 18, 800, GRN, 'center'); }
      ctx.globalAlpha = 1; });
    if (t > 9) box(70, 530, 1140, 110, [['2023年の改正で、宅地以外の農地・森林も規制の対象に', 22, 900, INK], ['開発許可を受けた工事は盛土規制法の許可を受けたものとみなす。区域図の確認を必須の手順に', 18, 700, '#4a5262']], t - 9);
    headline('[盛土規制法]で許可が要る4つの規模（規制区域内）', t, 76, 34);
  }});

  S.push({name: 'T13 竣工後', d: 21, draw(t) {
    plain(); pill('T13 竣工後の届出・登記・報告', 70, 140, t, {bg: ACC, size: 22});
    rowList([['建築', '完了検査の申請 → 検査済証', '建築基準法 第7条', '4日以内', BLUE], ['消防', '消防用設備等の設置届・消防検査', '消防法 第17条の3の2', '4日以内', HOT], ['消防', '防火対象物の使用開始届', '各市町村の火災予防条例', '', HOT], ['登記', '建物表題部の変更登記・滅失登記', '不動産登記法 第51条・第57条', '1か月以内', GRN], ['報告', '定期調査・定期検査の報告', '建築基準法 第12条', '', PUR]], 70, 175, 66, t, .6, 1.1, 460);
    if (t > 7.5) { ctx.globalAlpha = eo((t - 7.5) / .4); ctx.fillStyle = '#fff'; rr(70, 520, 1140, 120, 14); ctx.fill(); ctx.globalAlpha = 1; txt('受け取る書類', 100, 552, 22, 900, ACC);
      ['確認済証・検査済証', '石綿の調査記録', 'フロン引取証明書', 'マニフェスト', '許可書の写し'].forEach((s, i) => { if (t > 8 + i * .5) { check(110 + i * 222, 602, t - 8 - i * .5, GRN); txt(s, 140 + i * 222, 602, 17, 800, INK); } }); }
    headline('T13 竣工後は[期限が短い]。1か月前から準備', t);
  }});

  S.push({name: 'T14 小規模新築', d: 21, draw(t) {
    plain(); node(70, 150, 330, 70, '建築物を建てる', t - .3, DARK);
    if (t > 1) { arrow(235, 222, 235, 262, P3, 4, t - 1); node(70, 266, 330, 70, '新築か、増築・改築・移転か', t - 1.2, BLUE); }
    if (t > 2.5) { arrow(400, 300, 470, 300, HOT, 4, t - 2.5); node(475, 264, 330, 74, '新築：面積を問わず申請', t - 2.7, HOT, '10㎡の緩和は使えない'); }
    if (t > 3.5) { arrow(235, 338, 235, 378, P3, 4, t - 3.5); node(70, 382, 330, 64, '増改築・移転で 10㎡以内か', t - 3.7, BLUE); }
    if (t > 5) { arrow(235, 448, 235, 488, P3, 4, t - 5); node(70, 492, 330, 64, '防火・準防火地域の外か', t - 5.2, BLUE); }
    if (t > 6.5) { arrow(235, 558, 235, 590, GRN, 4, t - 6.5); node(70, 594, 330, 60, '確認申請・完了検査は不要', t - 6.7, GRN); }
    if (t > 8.5) { ctx.globalAlpha = eo((t - 8.5) / .4); ctx.fillStyle = '#fff4e6'; rr(860, 160, 360, 480, 16); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha = 1; txt('不要でも掛かるもの', 1040, 196, 22, 900, ORG, 'center'); }
    ['市街化調整区域の建築許可', '浄化槽の設置届', '消防用設備等', '建物表題登記', '単体規定（構造・防火など）', '近隣説明・標識（条例）'].forEach((s, i) => { if (t > 9.2 + i * .7) { check(895, 250 + i * 62, t - 9.2 - i * .7, GRN); txt(s, 930, 250 + i * 62, 19, 800, INK); } });
    headline('T14 [10㎡の緩和]は新築には使えない', t);
  }});

  S.push({name: '長くかかる手続', d: 23, draw(t) {
    plain(); const B = [['林地開発許可・農用地区域の除外', 12, 6, HOT], ['埋蔵文化財の本発掘（試掘の結果次第）', 12, 3, HOT], ['開発許可・盛土規制法の許可', 6, 3, ORG], ['法適合状況調査（検査済証なし）', 6, 3, ORG], ['確認申請（事前協議＋本申請）', 3, 1, BLUE], ['消防・保健所の事前協議', 2, 1, BLUE]];
    const x0 = 520, mw = 640 / 12;
    if (t > .3) { ctx.strokeStyle = P4; ctx.lineWidth = 2; for (let m = 0; m <= 12; m += 3) { ctx.beginPath(); ctx.moveTo(x0 + m * mw, 160); ctx.lineTo(x0 + m * mw, 580); ctx.stroke(); txt(m + 'か月', x0 + m * mw, 600, 16, 700, P2, 'center'); } }
    B.forEach(([a, mx, mn, col], i) => { const tt = t - .8 - i * 1.4; if (tt <= 0) return; const y = 172 + i * 68; ctx.globalAlpha = eo(tt / .3); txt(a, 500, y + 24, 18, 800, INK, 'right'); ctx.globalAlpha = 1;
      const k = eo(cl(tt / 1)); ctx.fillStyle = col; ctx.globalAlpha = .35; rr(x0 + mn * mw, y + 6, (mx - mn) * mw * k, 36, 8); ctx.fill(); ctx.globalAlpha = 1; rr(x0, y + 6, mn * mw * k, 36, [8, 0, 0, 8]); ctx.fill(); });
    if (t > 10) pill('上の4つは用地・企画の段階で、遺跡地図・森林簿・区域図・検査済証を確認', 640, 650, t - 10, {align: 'center', bg: HOT, size: 20});
    txt('（期間は目安）', 1180, 140, 16, 700, P3, 'right');
    headline('[半年〜1年]かかる手続は企画段階で', t);
  }});

  S.push({name: '法定日数から逆算', d: 24, draw(t) {
    plain(); const y = 360, XS = [150, 340, 530, 700, 860], xD = 1000, xA = 1150;
    if (t > .3) { ctx.strokeStyle = P4; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(70 + 1150 * eo(cl((t - .3) / 2)), y); ctx.stroke(); txt('（間隔は日数に比例していません）', 1210, 140, 15, 700, P3, 'right'); }
    if (t > 1.5) { ctx.fillStyle = GRN; ctx.fillRect(xD - 4, y - 60, 8, 120); txt('着工日', xD, y - 80, 24, 900, GRN, 'center'); }
    const P = [[60, '水質汚濁防止法の特定施設\n埋蔵文化財の届出'], [30, '景観／足場・ゴンドラ\n電気工作物／形質変更'], [14, '石綿の作業届\n（レベル1・2）'], [10, '消防用設備等の\n着工届'], [7, '分別解体等／\n特定建設作業']];
    P.forEach(([d, s2], i) => { const tt = t - 2.4 - i * 1.6; if (tt <= 0) return; const x = XS[i], up = i % 2 === 0; ctx.globalAlpha = eo(tt / .3);
      ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill(); txt(d + '日前', x, y + (up ? 36 : -34), 24, 900, ORG, 'center');
      const by = up ? y - 190 : y + 64; ctx.fillStyle = '#fff'; rr(x - 110, by, 220, 100, 12); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.stroke(); lines(s2, x, by + 36, 17, 800, INK, 'center', 28); ctx.globalAlpha = 1; });
    if (t > 11) { ctx.fillStyle = PINK; ctx.beginPath(); ctx.arc(xA, y, 13, 0, Math.PI * 2); ctx.fill(); txt('完了後', xA, y - 34, 22, 900, PINK, 'center'); ctx.fillStyle = '#fff'; rr(xA - 110, y + 64, 200, 100, 12); ctx.fill(); ctx.strokeStyle = PINK; ctx.lineWidth = 2; ctx.stroke(); lines('4日以内：完了検査\n・消防の設置届\n1か月以内：登記', xA - 96, y + 90, 15, 800, INK, 'left', 24); }
    if (t > 13) pill('起点は契約日ではなく着工日。契約が遅れても着工日は動かない前提で組む', 640, 640, t - 13, {align: 'center', bg: DARK, size: 20});
    headline('[法定日数]は着工日から逆算する', t);
  }});

  S.push({name: '判定を記録する', d: 20, draw: sc.table('判定は[項目ごとに表で]残す', ['列', '書くこと（架空例：T1-05）'], [
    ['判定', '該当／非該当／要確認（数値が決まるまで要確認）'],
    ['根拠', '建築基準法 第6条。屋根の全面改修＝主要構造部の過半か'],
    ['期限', '着工日の◯日前。起点日と期限日'],
    ['相手先', '審査機関・消防・保健所などの窓口'],
    ['記録', '事前相談の日付・担当者名・回答の要旨']], '口頭の回答も記録に残す。同じ窓口への手続はまとめて相談する', [220, 880])});

  S.push({name: 'まとめ', d: 12, draw: sc.summary([['行為で引く', '工事名を\n分解する', BLUE], ['三層を見る', '建基法・消防\n・個別法', HOT], ['着工日から', '法定日数を\n逆算', ORG], ['要確認を残す', '数値が\n決まるまで', GRN]], '日数・面積は代表的な基準です。自治体の条例と案件の条件で確認してください')});
