/* CM知識 HUD動画プレーヤー：導入（ヒヤリハット）→ 図解動画 → 注意点・確認クイズ・要点3つ を1本の流れで再生
   声：女性（収録音声）／ブラウザの読み上げ（女性・男性）を選べる。速度 0.75〜2倍。 */
(() => {
  'use strict';
  const root = document.querySelector('.hs-player');
  const D = JSON.parse(document.getElementById('hud-data').textContent);
  const video = root.querySelector('video'), cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
  const W = 1280, H = 720;
  const HX = CMHUD(ctx, W, H, D.series);
  const btn = root.querySelector('.hs-btn'), snd = root.querySelector('.hs-snd'), voiceSel = root.querySelector('.hs-voice');
  const track = root.querySelector('.hs-track'), fill = root.querySelector('.hs-fill'), time = root.querySelector('.hs-time');
  const cap = root.querySelector('.hs-cap'), chipsEl = root.querySelector('.hs-chips'), bgmBtn = root.querySelector('.hs-bgm');
  voiceSel.setAttribute('aria-label', '音源と声（収録音声／端末の読み上げ）');
  const cueTrack = video.textTracks[0];
  if (cueTrack) cueTrack.mode = 'hidden';
  cap.style.fontSize = 'clamp(17px, 1.55vw, 25px)';
  const rateSel = root.querySelector('.hs-rate'), fsBtn = root.querySelector('.hs-fs'), ccBtn = root.querySelector('.hs-captions');
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
  const cl = x => Math.max(0, Math.min(1, x));
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  // ---------- 場面の並び ----------
  const HB = HX.build(D.cfg);
  const intro = [HX.title(D.title, D.sub || '', D.chapters.map(c => c.label).slice(1, -1).join(' ／ ')), ...HB.head];
  const introCaps = [`CM知識、${D.title}です。${D.sub ? D.sub + '。' : ''}ホテルと店舗の改修の目線で見ていきます。`, ...HB.headCaps];
  intro[0].d = Math.max(intro[0].d, introCaps[0].length / 6.5 + 2.5);
  const outro = HB.tail, outroCaps = HB.tailCaps;
  let FD = D.film.duration;
  const sum = a => a.reduce((s, x) => s + x.d, 0);
  const A = () => sum(intro), B = () => sum(outro), TOTAL = () => A() + FD + B();
  // 男性など読み上げ用の文（章の文を句点で分け、時間を文字数で割り振る）
  const SEGS = [];
  D.chapters.forEach((c, i) => {
    const end = i + 1 < D.chapters.length ? D.chapters[i + 1].start : FD;
    const ss = (c.text.match(/[^。！？]+[。！？]?/g) || [c.text]).map(s => s.trim()).filter(Boolean);
    const tot = ss.reduce((a, s) => a + s.length, 0) || 1; let acc = 0;
    ss.forEach(s => { SEGS.push({start: c.start + (end - c.start) * acc / tot, text: s}); acc += s.length; });
  });

  // ---------- 声 ----------
  const TTS = 'speechSynthesis' in window;
  const MALE_RE = /(Keita|Ichiro|Daichi|Naoki|Otoya|Hattori|Kenji|Takumi|Shota|Hiroshi|男性|\bMale\b)/i;
  const FEM = ['Haruka', 'Nanami', 'Ayumi', 'Sayaka', 'Mayu', 'Aoi', 'Shiori', 'Kyoko', 'O-ren', 'Google'];
  let ttsVoices = [], femVoice = null, mode = 'rec', recKey = 'haruka', ttsVoice = null;
  const vlabel = v => v.name.replace(/^Microsoft\s*/, '').replace(/\s*(Online|Desktop).*$/, '').replace(/\s*-\s*Japanese.*$/, '').replace(/\s*\(.*\)$/, '');
  let preferredVoice = store('cmFilmVoice') || 'rec:haruka';
  function fillVoices() {
    ttsVoices = TTS ? speechSynthesis.getVoices().filter(v => /^ja(?:-|_|$)/i.test(v.lang)) : [];
    const rank = v => { if (MALE_RE.test(v.name)) return 100; const i = FEM.findIndex(p => v.name.includes(p)); return i < 0 ? 50 : i; };
    ttsVoices.sort((a, b) => rank(a) - rank(b));
    femVoice = ttsVoices.find(v => !MALE_RE.test(v.name)) || ttsVoices[0] || null;
    const cur = preferredVoice;
    voiceSel.replaceChildren();
    const g1 = document.createElement('optgroup'); g1.label = D.film.voiceLabels ? '収録音声' : '収録音声（女性）';
    Object.keys(D.film.src).forEach(k => g1.appendChild(new Option(D.film.voiceLabels?.[k] || ('女性｜' + k[0].toUpperCase() + k.slice(1) + '（収録）'), 'rec:' + k)));
    voiceSel.appendChild(g1);
    if (ttsVoices.length) { const g = document.createElement('optgroup'); g.label = 'ブラウザ読み上げ（端末の音声）'; ttsVoices.forEach(v => { const gender = MALE_RE.test(v.name) ? '男性｜' : FEM.slice(0, -1).some(name => v.name.includes(name)) ? '女性｜' : ''; g.appendChild(new Option(gender + vlabel(v) + '（端末）', 'tts:' + v.voiceURI)); }); voiceSel.appendChild(g); }
    voiceSel.value = [...voiceSel.options].some(o => o.value === cur) ? cur : 'rec:haruka';
    applyVoice(false);
  }
  function applyVoice(user) {
    const v = voiceSel.value; if (user) { preferredVoice = v; store('cmFilmVoice', v); }
    if (v.startsWith('rec:')) { mode = 'rec'; const k = v.slice(4); if (k !== recKey) { recKey = k; swapSrc(D.film.src[k]); } }
    else { mode = 'tts'; ttsVoice = ttsVoices.find(x => x.voiceURI === v.slice(4)) || null; }
    video.muted = !(soundOn && mode === 'rec');
    if (user) { stopSpeech(); lastSeg = -1; lastScene = -1; }
  }
  function swapSrc(src) {
    const t = video.currentTime; video.src = src;
    video.addEventListener('loadedmetadata', () => { video.currentTime = t; video.playbackRate = SPEED; if (playing && phase() === 'film' && !filmHold) video.play().catch(() => {}); }, {once: true});
  }
  voiceSel.addEventListener('change', () => applyVoice(true));

  /*CMYOMI*/var CMY = (() => { const P = [["粗骨材","そこつざい"],["軽量骨材","けいりょうこつざい"],["骨材","こつざい"],["露出柱脚","ろしゅつちゅうきゃく"],["柱脚","ちゅうきゃく"],["通り芯","とおりしん"],["柱幅","はしらはば"],["回転剛性","かいてんごうせい"],["定着板","ていちゃくばん"],["定着長さ","ていちゃくながさ"],["縁端距離","えんたんきょり"],["最下端","さいかたん"],["告示第1456号","こくじだいせんよんひゃくごじゅうろくごう"],["高力ボルト","こうりきボルト"],["台直し","だいなおし"],["孔の径","あなのけい"],["ボルト径","ボルトけい"],["超音波探傷","ちょうおんぱたんしょう"],["自動火災報知設備","じどうかさいほうちせつび"],["陽極酸化皮膜","ようきょくさんかひまく"],["改良圧着張り","かいりょうあっちゃくばり"],["水平投影面積","すいへいとうえいめんせき"],["工事監理者","こうじかんりしゃ"],["主要構造部","しゅようこうぞうぶ"],["火気使用室","かきしようしつ"],["随時閉鎖式","ずいじへいさしき"],["既存不適格","きぞんふてきかく"],["屋外広告物","おくがいこうこくぶつ"],["親杭横矢板","おやぐいよこやいた"],["親杭","おやぐい"],["繊維飽和点","せんいほうわてん"],["改良圧着張","かいりょうあっちゃくばり"],["接着剤張り","せっちゃくざいばり"],["完全溶込み","かんぜんとけこみ"],["杭周固定液","くいしゅうこていえき"],["現場封かん","げんばふうかん"],["BATNA","バトナ"],["受入検査","うけいれけんさ"],["見積もり","みつもり"],["原状回復","げんじょうかいふく"],["間仕切り","まじきり"],["間仕切壁","まじきりかべ"],["吹き抜け","ふきぬけ"],["防煙区画","ぼうえんくかく"],["直通階段","ちょくつうかいだん"],["存置期間","そんちきかん"],["場所打ち","ばしょうち"],["一側足場","ひとかわあしば"],["素地調整","そじちょうせい"],["溶融亜鉛","ようゆうあえん"],["立上がり","たちあがり"],["耐火被覆","たいかひふく"],["異種金属","いしゅきんぞく"],["囲い込み","かこいこみ"],["検査済証","けんさずみしょう"],["確認済証","かくにんずみしょう"],["施行規則","しこうきそく"],["施行区域","せこうくいき"],["溶接焼け","ようせつやけ"],["気乾比重","きかんひじゅう"],["圧着張り","あっちゃくばり"],["密着張り","みっちゃくばり"],["接着剤張","せっちゃくざいばり"],["封孔処理","ふうこうしょり"],["電着塗装","でんちゃくとそう"],["焼付塗装","やきつけとそう"],["押出形材","おしだしかたざい"],["隅肉溶接","すみにくようせつ"],["完全溶込","かんぜんとけこみ"],["異形棒鋼","いけいぼうこう"],["一次締め","いちじじめ"],["回転貫入","かいてんかんにゅう"],["予備打ち","よびうち"],["簡易宿所","かんいしゅくしょ"],["可使時間","かしじかん"],["排水立て","はいすいたて"],["水和反応","すいわはんのう"],["天井吊り","てんじょうづり"],["分家住宅","ぶんけじゅうたく"],["顔合わせ","かおあわせ"],["JASS","ジャス"],["ZOPA","ゾーパ"],["SBAR","エスバー"],["見積もる","みつもる"],["見積もれ","みつもれ"],["見積もら","みつもら"],["天井高さ","てんじょうたかさ"],["出来高","できだか"],["出来形","できがた"],["手戻り","てもどり"],["段取り","だんどり"],["値引き","ねびき"],["先送り","さきおくり"],["仮置き","かりおき"],["要領書","ようりょうしょ"],["見積り","みつもり"],["繁忙期","はんぼうき"],["間仕切","まじきり"],["天井裏","てんじょううら"],["天井高","てんじょうだか"],["吹抜け","ふきぬけ"],["防火戸","ぼうかど"],["防煙壁","ぼうえんへき"],["排煙口","はいえんこう"],["排煙機","はいえんき"],["進入口","しんにゅうこう"],["対象物","たいしょうぶつ"],["無窓階","むそうかい"],["避難階","ひなんかい"],["誘導灯","ゆうどうとう"],["感知器","かんちき"],["受信機","じゅしんき"],["蓄電池","ちくでんち"],["準不燃","じゅんふねん"],["昇降機","しょうこうき"],["上下階","じょうげかい"],["階段室","かいだんしつ"],["点検口","てんけんこう"],["開口部","かいこうぶ"],["貫通部","かんつうぶ"],["熱割れ","ねつわれ"],["網入り","あみいり"],["支保工","しほこう"],["山留め","やまどめ"],["根切り","ねぎり"],["埋戻し","うめもどし"],["締固め","しめかため"],["打込み","うちこみ"],["場所打","ばしょうち"],["既製杭","きせいぐい"],["杭工事","くいこうじ"],["支持層","しじそう"],["支持力","しじりょく"],["本締め","ほんじめ"],["締付け","しめつけ"],["本足場","ほんあしば"],["筋交い","すじかい"],["筋かい","すじかい"],["上塗り","うわぬり"],["中塗り","なかぬり"],["下塗り","したぬり"],["塗布量","とふりょう"],["付着量","ふちゃくりょう"],["雨仕舞","あまじまい"],["水切り","みずきり"],["立上り","たちあがり"],["吹付け","ふきつけ"],["防湿層","ぼうしつそう"],["雨漏り","あまもり"],["含水率","がんすいりつ"],["面接着","めんせっちゃく"],["墨出し","すみだし"],["見切り","みきり"],["のり面","のりめん"],["嵩上げ","かさあげ"],["蹴上げ","けあげ"],["垂れ壁","たれかべ"],["根巻き","ねまき"],["車寄せ","くるまよせ"],["模様替","もようがえ"],["工作物","こうさくぶつ"],["建築物","けんちくぶつ"],["竣工図","しゅんこうず"],["施行者","せこうしゃ"],["打継ぎ","うちつぎ"],["余盛り","よもり"],["根入れ","ねいれ"],["根固め","ねがため"],["盛替え","もりかえ"],["段切り","だんぎり"],["床付け","とこづけ"],["土止め","どどめ"],["鋼矢板","こうやいた"],["鉄骨梁","てっこつばり"],["羽目板","はめいた"],["引違い","ひきちがい"],["内開き","うちびらき"],["間取り","まどり"],["敷均し","しきならし"],["練混ぜ","ねりまぜ"],["荷卸し","におろし"],["打換え","うちかえ"],["打替え","うちかえ"],["張替え","はりかえ"],["溶接焼","ようせつやけ"],["錆汚れ","さびよごれ"],["錆割れ","さびわれ"],["御影石","みかげいし"],["花崗岩","かこうがん"],["凝灰岩","ぎょうかいがん"],["粘板岩","ねんばんがん"],["安山岩","あんざんがん"],["本磨き","ほんみがき"],["水磨き","みずみがき"],["磁器質","じきしつ"],["陶器質","とうきしつ"],["先付け","さきづけ"],["圧着張","あっちゃくばり"],["密着張","みっちゃくばり"],["石張り","いしばり"],["板張り","いたばり"],["結束線","けっそくせん"],["供試体","きょうしたい"],["密粒度","みつりゅうど"],["粗粒度","そりゅうど"],["開粒度","かいりゅうど"],["初転圧","しょてんあつ"],["針入度","しんにゅうど"],["軟化点","なんかてん"],["山形鋼","やまがたこう"],["溝形鋼","みぞがたこう"],["一次締","いちじじめ"],["突合せ","つきあわせ"],["抜取り","ぬきとり"],["建入れ","たていれ"],["引抜き","ひきぬき"],["杭打機","くいうちき"],["鋼管杭","こうかんぐい"],["試験杭","しけんぐい"],["支持杭","しじぐい"],["摩擦杭","まさつぐい"],["予備打","よびうち"],["吹込み","ふきこみ"],["自火報","じかほう"],["雑種地","ざっしゅち"],["遊技場","ゆうぎじょう"],["寄宿舎","きしゅくしゃ"],["別置型","べっちがた"],["中廊下","なかろうか"],["据付け","すえつけ"],["丸投げ","まるなげ"],["面格子","めんごうし"],["亜鉛末","あえんまつ"],["腐朽菌","ふきゅうきん"],["水回り","みずまわり"],["造膜型","ぞうまくがた"],["雨養生","あめようじょう"],["研磨目","けんまめ"],["圧延縁","あつえんえん"],["排水立","はいすいたて"],["観測井","かんそくせい"],["細粒分","さいりゅうぶん"],["手直し","てなおし"],["天井吊","てんじょうづり"],["搬出入","はんしゅつにゅう"],["引渡し","ひきわたし"],["取付け","とりつけ"],["SUS","サス"],["JIS","ジス"],["JAS","ジャス"],["立上げ","たちあげ"],["吹抜き","ふきぬき"],["仕掛り","しかかり"],["引張り","ひっぱり"],["受入れ","うけいれ"],["施工","せこう"],["施主","せしゅ"],["竣工","しゅんこう"],["手戻","てもどり"],["段取","だんどり"],["稟議","りんぎ"],["値引","ねびき"],["先送","さきおくり"],["仮置","かりおき"],["残土","ざんど"],["産廃","さんぱい"],["特記","とっき"],["受入","うけいれ"],["見積","みつもり"],["一式","いっしき"],["割増","わりまし"],["目地","めじ"],["下地","したじ"],["打設","だせつ"],["躯体","くたい"],["什器","じゅうき"],["吹抜","ふきぬけ"],["竪穴","たてあな"],["火気","かき"],["無窓","むそう"],["難燃","なんねん"],["架台","かだい"],["充填","じゅうてん"],["熱割","ねつわれ"],["網入","あみいり"],["山留","やまどめ"],["根切","ねぎり"],["埋戻","うめもどし"],["型枠","かたわく"],["側圧","そくあつ"],["締固","しめかため"],["打込","うちこみ"],["杭頭","くいとう"],["高力","こうりょく"],["柱脚","ちゅうきゃく"],["座金","ざがね"],["余長","よちょう"],["継手","つぎて"],["配筋","はいきん"],["建方","たてかた"],["締付","しめつけ"],["建地","たてじ"],["親綱","おやづな"],["単管","たんかん"],["素地","そじ"],["上塗","うわぬり"],["中塗","なかぬり"],["下塗","したぬり"],["塗膜","とまく"],["膜厚","まくあつ"],["白華","はっか"],["孔食","こうしょく"],["鋳鉄","ちゅうてつ"],["防錆","ぼうせい"],["打診","だしん"],["剥離","はくり"],["笠木","かさぎ"],["立上","たちあがり"],["入隅","いりすみ"],["出隅","ですみ"],["湿式","しっしき"],["乾式","かんしき"],["吹付","ふきつけ"],["被覆","ひふく"],["冷媒","れいばい"],["給湯","きゅうとう"],["塩害","えんがい"],["雨漏","あまもり"],["漏水","ろうすい"],["樹種","じゅしゅ"],["路盤","ろばん"],["鋼種","こうしゅ"],["鋼板","こうはん"],["溶剤","ようざい"],["引張","ひっぱり"],["追従","ついじゅう"],["金物","かなもの"],["下端","したば"],["上端","うわば"],["天端","てんば"],["役物","やくもの"],["見切","みきり"],["巾木","はばき"],["廻縁","まわりぶち"],["野縁","のぶち"],["胴縁","どうぶち"],["垂木","たるき"],["竪樋","たてどい"],["斫り","はつり"],["間知","けんち"],["法面","のりめん"],["小口","こぐち"],["不陸","ふりく"],["勾配","こうばい"],["段鼻","だんばな"],["蹴上","けあげ"],["踏面","ふみづら"],["手摺","てすり"],["袖壁","そでかべ"],["軒裏","のきうら"],["土間","どま"],["現し","あらわし"],["車寄","くるまよせ"],["含有","がんゆう"],["飛散","ひさん"],["負圧","ふあつ"],["石綿","いしわた"],["幅員","ふくいん"],["角地","かどち"],["盛土","もりど"],["切土","きりど"],["擁壁","ようへき"],["地目","ちもく"],["延べ","のべ"],["遮煙","しゃえん"],["遮炎","しゃえん"],["地階","ちかい"],["雨水","うすい"],["内法","うちのり"],["一棟","いっとう"],["CM","シーエム"],["架空","かくう"],["仕口","しぐち"],["打継","うちつぎ"],["余盛","よもり"],["根入","ねいれ"],["根固","ねがため"],["杭伏","くいぶせ"],["盛替","もりかえ"],["段切","だんぎり"],["床付","とこづけ"],["土止","どどめ"],["矢板","やいた"],["切梁","きりばり"],["大梁","おおばり"],["梁下","はりした"],["間柱","まばしら"],["腰壁","こしかべ"],["引違","ひきちがい"],["内開","うちびらき"],["間口","まぐち"],["間取","まどり"],["付室","ふしつ"],["豆板","じゃんか"],["敷均","しきならし"],["練混","ねりまぜ"],["荷卸","におろし"],["打換","うちかえ"],["打替","うちかえ"],["張替","はりかえ"],["穿孔","せんこう"],["溶断","ようだん"],["柾目","まさめ"],["板目","いため"],["木表","きおもて"],["錆汚","さびよごれ"],["錆割","さびわれ"],["剥落","はくらく"],["雲母","うんも"],["本磨","ほんみがき"],["水磨","みずみがき"],["割肌","わりはだ"],["粗面","そめん"],["先付","さきづけ"],["石張","いしばり"],["板張","いたばり"],["治具","じぐ"],["幅木","はばき"],["帆布","はんぷ"],["圧接","あっせつ"],["主筋","しゅきん"],["調質","ちょうしつ"],["早強","そうきょう"],["材齢","ざいれい"],["暑中","しょちゅう"],["寒中","かんちゅう"],["路床","ろしょう"],["乳剤","にゅうざい"],["切削","せっさく"],["受板","うけいた"],["階高","かいだか"],["平場","ひらば"],["端部","たんぶ"],["形鋼","かたこう"],["突合","つきあわせ"],["抜取","ぬきとり"],["建入","たていれ"],["孔壁","こうへき"],["引抜","ひきぬき"],["本杭","ほんぐい"],["熱橋","ねっきょう"],["吹込","ふきこみ"],["給気","きゅうき"],["発報","はっぽう"],["縦管","たてかん"],["窓台","まどだい"],["据付","すえつけ"],["仕掛","しかけ"],["湧水","ゆうすい"],["丸投","まるなげ"],["析出","せきしゅつ"],["脱脂","だっし"],["水栓","すいせん"],["端面","たんめん"],["顔料","がんりょう"],["木部","もくぶ"],["水回","みずまわり"],["軸受","じくうけ"],["筋目","すじめ"],["基剤","きざい"],["泥水","でいすい"],["天窓","てんまど"],["常閉","じょうへい"],["手直","てなおし"],["出水","しゅっすい"],["掲出","けいしゅつ"],["引渡","ひきわたし"],["取付","とりつけ"],["附属","ふぞく"],["顔合","かおあわせ"],["m³","立方メートル"],["kW","キロワット"],["錆び","さび"],["框","かまち"],["樋","とい"],["㎡","平方メートル"],["梁","はり"],["錆","さび"],["杭","くい"],["㎥","立方メートル"]]; return s => { s = String(s); for (const [a, b] of P) s = s.split(a).join(b); return s; }; })();/*/CMYOMI*/
  let utt = null, speaking = false;
  function speak(text, voice) {
    stopSpeech(); if (!TTS || !soundOn || !voice) return;
    const u = new SpeechSynthesisUtterance(CMY(text));
    u.lang = 'ja-JP'; u.voice = voice; u.rate = Math.min(2, 1.08 * SPEED); u.pitch = 1;
    u.onend = u.onerror = () => { if (utt === u) { utt = null; speaking = false; duck(); } };
    utt = u; speaking = true; duck(); speechSynthesis.speak(u);
  }
  function stopSpeech() { if (TTS) { utt = null; speaking = false; speechSynthesis.cancel(); duck(); } }
  const sceneVoice = () => (mode === 'tts' && ttsVoice) ? ttsVoice : femVoice;

  // ---------- 音 ----------
  let soundOn = false, AC = null, master = null, bgmGain = null, schedTimer = null, nextBeat = 0, beatIdx = 0, bgmOn = store('hs-bgm') !== 'off';
  function unlock() {
    if (soundOn) return; soundOn = true; setSnd();
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume();
      if (!master) { master = AC.createGain(); master.gain.value = .9; master.connect(AC.destination); bgmGain = AC.createGain(); bgmGain.gain.value = 0; bgmGain.connect(master); } } catch (e) { AC = null; }
    if (TTS) speechSynthesis.speak(new SpeechSynthesisUtterance(''));
    video.muted = mode !== 'rec';
  }
  function mute() { soundOn = false; setSnd(); stopSpeech(); stopBgm(); video.muted = true; }
  function setSnd() { snd.textContent = soundOn ? '🔊' : '🔇'; snd.setAttribute('aria-label', soundOn ? '音声をオフ' : '音声をオン'); snd.setAttribute('aria-pressed', soundOn); }
  const hz = n => 440 * Math.pow(2, (n - 69) / 12), CH = [[50, 57, 62, 69], [46, 53, 58, 65], [48, 55, 60, 67], [45, 52, 57, 64]];
  function padv(t, notes, dur) { notes.forEach(n => { const o = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; o.type = 'sawtooth'; o.frequency.value = hz(n);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.011, t + 1.6); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(lp); lp.connect(g); g.connect(bgmGain); o.start(t); o.stop(t + dur + .1); }); }
  function pulse(t, f, v) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .35); o.connect(g); g.connect(bgmGain); o.start(t); o.stop(t + .4); }
  function sched() { while (nextBeat < AC.currentTime + .6) { const bar = Math.floor(beatIdx / 8), k = beatIdx % 8, ch = CH[bar % 4]; if (k === 0) padv(nextBeat, ch, 4.5); if (k % 2 === 0) pulse(nextBeat, hz(ch[0] - 12), .035); nextBeat += .5; beatIdx++; } }
  function startBgm() { if (!AC || !soundOn || !bgmOn || schedTimer) return; nextBeat = AC.currentTime + .05; beatIdx = 0; sched(); schedTimer = setInterval(sched, 120); duck(); }
  function stopBgm() { if (schedTimer) { clearInterval(schedTimer); schedTimer = null; } if (bgmGain) bgmGain.gain.setTargetAtTime(0, AC.currentTime, .3); }
  function duck() { if (bgmGain && soundOn) bgmGain.gain.setTargetAtTime(phase() === 'film' && mode === 'rec' ? .05 : speaking ? .07 : .16, AC.currentTime, .6); }
  function setBgmBtn() { bgmBtn.textContent = bgmOn ? 'BGM オン' : 'BGM オフ'; bgmBtn.setAttribute('aria-pressed', bgmOn); bgmBtn.classList.toggle('hs-off', !bgmOn); }
  bgmBtn.onclick = () => { bgmOn = !bgmOn; store('hs-bgm', bgmOn ? 'on' : 'off'); setBgmBtn(); if (!bgmOn) stopBgm(); else if (playing) startBgm(); };

  // ---------- 速度 ----------
  let SPEED = parseFloat(store('cmRate')) || 1; if (!(SPEED >= .75 && SPEED <= 2)) SPEED = 1;
  const rates = [.75, 1, 1.25, 1.5, 1.75, 2];
  if (!rates.includes(SPEED)) rates.push(SPEED);
  rates.sort((a, b) => a - b);
  rateSel.replaceChildren(...rates.map(rate => new Option(rate + '倍', String(rate))));
  rateSel.value = String(SPEED);
  rateSel.onchange = () => { SPEED = parseFloat(rateSel.value) || 1; store('cmRate', SPEED); video.playbackRate = SPEED; };

  // ---------- 時間軸 ----------
  let T = 0, playing = false, last = 0, holdT = 0, lastScene = -1, lastSeg = -1, filmHold = false, showCC = true;
  function phase(t = T) { return t < A() ? 'intro' : t < A() + FD ? 'film' : 'outro'; }
  function sceneOf(t) {           // [配列, 番号, 場面内の時刻, 通し番号, 字幕]
    if (t < A()) { let s = 0; for (let i = 0; i < intro.length; i++) { if (t < s + intro[i].d || i === intro.length - 1) return [intro, i, t - s, i, introCaps[i]]; s += intro[i].d; } }
    let s = A() + FD; const u = Math.max(t, s);
    for (let i = 0; i < outro.length; i++) { if (u < s + outro[i].d || i === outro.length - 1) return [outro, i, u - s, 1000 + i, outroCaps[i]]; s += outro[i].d; }
  }
  function segAt(vt) { let k = 0; for (let i = 0; i < SEGS.length; i++) if (SEGS[i].start <= vt + .01) k = i; return k; }
  function draw() {
    const ph = phase();
    cv.style.opacity = ph === 'film' ? 0 : 1; video.style.opacity = ph === 'film' ? 1 : 0;
    if (ph !== 'film') { const [arr, i, lt] = sceneOf(T); ctx.save(); ctx.clearRect(0, 0, W, H); arr[i].draw(Math.min(lt, arr[i].d)); ctx.restore();
      if (!soundOn) { ctx.font = '700 20px "Noto Sans JP",sans-serif'; const tx = manuallyMuted ? '🔇 消音中：音声ボタンで解除' : '🔇 タップで音声つき再生', w = ctx.measureText(tx).width + 28; ctx.fillStyle = 'rgba(2,6,13,.8)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(18, 14, w, 36, 18) : ctx.rect(18, 14, w, 36); ctx.fill(); ctx.fillStyle = '#e4f6ff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(tx, 32, 33); } }
    const tot = TOTAL(); fill.style.width = (T / tot * 100) + '%'; track.setAttribute('aria-valuenow', Math.round(T / tot * 100)); time.textContent = `${fmt(T)} / ${fmt(tot)}`;
    let txt = '';
    if (ph === 'film') {
      const exact = mode === 'rec' && !!cueTrack && video.querySelector('track')?.readyState === 2;
      txt = exact ? Array.from(cueTrack.activeCues || [], cue => cue.text).join(' ') : (SEGS.length ? SEGS[segAt(T - A())].text : '');
    } else txt = sceneOf(T)[4];
    if (cap.dataset.t !== txt) { cap.dataset.t = txt; cap.textContent = txt; }
    cap.hidden = !showCC;
    const ci = chipIndex(); chipEls.forEach((c, k) => c.setAttribute('aria-current', k === ci ? 'true' : 'false'));
  }
  function enterPhaseFilm() { video.currentTime = Math.max(0, Math.min(FD - .05, T - A())); video.playbackRate = SPEED; video.muted = !(soundOn && mode === 'rec'); if (playing) video.play().catch(() => {}); }
  function loop(now) {
    if (!playing) return;
    const dt = Math.min(.1, (now - last) / 1000); last = now; const ph = phase();
    if (ph === 'film') {
      if (filmHold && (mode !== 'tts' || !soundOn)) {
        filmHold = false;
        if (video.paused && !video.ended) video.play().catch(() => {});
      }
      if (!video.paused || filmHold) T = A() + video.currentTime;
      if (mode === 'tts' && soundOn) {
        const vt = T - A(), k = segAt(vt);
        if (k !== lastSeg) { if (speaking && lastSeg >= 0) { if (!video.paused) { video.pause(); filmHold = true; } } else { lastSeg = k; speak(SEGS[k].text, ttsVoice); } }
        if (filmHold && !speaking) { filmHold = false; lastSeg = k; speak(SEGS[k].text, ttsVoice); video.play().catch(() => {}); }
      }
      if (video.ended || T >= A() + FD - .05) { T = A() + FD; video.pause(); filmHold = false; lastScene = -1; }
    } else {
      const [arr, i, lt, gid, c] = sceneOf(T);
      if (gid !== lastScene) { lastScene = gid; speak(c, sceneVoice()); }
      const end = arr[i].d; const holding = soundOn && speaking && lt + dt * SPEED >= end - .02 && (holdT += dt) < 6;
      if (!holding) { holdT = 0; T += dt * SPEED; }
      if (ph === 'intro' && T >= A()) { stopSpeech(); lastSeg = -1; enterPhaseFilm(); }
      if (T >= TOTAL()) { T = TOTAL() - .001; playing = false; stopBgm(); setBtn(); }
    }
    draw(); if (playing) requestAnimationFrame(loop);
  }
  function setBtn() { btn.textContent = playing ? '❚❚' : (T >= TOTAL() - .01 ? '↻' : '▶'); btn.setAttribute('aria-label', playing ? '一時停止' : '再生'); }
  function play() { if (T >= TOTAL() - .01) { T = 0; lastScene = -1; } playing = true; last = performance.now(); lastScene = -1; lastSeg = -1; if (phase() === 'film') enterPhaseFilm(); startBgm(); setBtn(); requestAnimationFrame(loop); }
  function pause() { playing = false; video.pause(); filmHold = false; stopSpeech(); stopBgm(); setBtn(); draw(); }
  function seekTo(t) { T = Math.max(0, Math.min(TOTAL() - .01, t)); stopSpeech(); lastScene = -1; lastSeg = -1; filmHold = false; if (phase() === 'film') enterPhaseFilm(); else video.pause(); draw(); }
  let manuallyMuted = false;
  btn.onclick = () => { if (!manuallyMuted) unlock(); playing ? pause() : play(); };
  cv.onclick = video.onclick = () => { if (!soundOn && !manuallyMuted) { unlock(); if (!playing) play(); else { lastScene = -1; lastSeg = -1; startBgm(); } return; } playing ? pause() : play(); };
  snd.onclick = () => { if (soundOn) { manuallyMuted = true; mute(); draw(); return; } manuallyMuted = false; unlock(); lastScene = -1; lastSeg = -1; if (playing) { startBgm(); if (phase() === 'film') video.muted = mode !== 'rec'; } };
  ccBtn.onclick = () => { showCC = !showCC; ccBtn.textContent = showCC ? '字幕 ON' : '字幕 OFF'; ccBtn.setAttribute('aria-pressed', showCC); draw(); };
  const seek = e => { const r = track.getBoundingClientRect(); seekTo(cl((e.clientX - r.left) / r.width) * TOTAL()); };
  track.addEventListener('pointerdown', e => { seek(e); track.setPointerCapture(e.pointerId); track.onpointermove = seek; });
  track.addEventListener('pointerup', () => track.onpointermove = null);
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') seekTo(T + 3); else if (e.key === 'ArrowLeft') seekTo(T - 3); else return; e.preventDefault(); });
  root.addEventListener('keydown', e => { if (e.target.matches('button,select,a,summary,input')) return; if (e.code === 'Space') { e.preventDefault(); btn.click(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });

  // ---------- 章ボタン ----------
  const chips = [];
  intro.forEach((s, i) => chips.push({label: s.name, at: () => sum(intro.slice(0, i))}));
  D.chapters.forEach((c, i) => chips.push({label: i === 0 ? '図解動画' : (i === D.chapters.length - 1 && c.label === 'まとめ' ? '動画のまとめ' : c.label), at: () => A() + c.start, film: true}));
  outro.forEach((s, i) => chips.push({label: s.name, at: () => A() + FD + sum(outro.slice(0, i))}));
  const chipEls = chips.map((c, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.className = 'hs-chip'; b.textContent = `${i + 1}. ${c.label}`;
    b.onclick = () => { if (!manuallyMuted) unlock(); seekTo(c.at() + .01); if (!playing) play(); }; li.appendChild(b); chipsEl.appendChild(li); return b; });
  function chipIndex() { let k = 0; chips.forEach((c, i) => { if (c.at() <= T + .02) k = i; }); return k; }
  // テキストで読む
  const ol = root.querySelector('.hs-text ol');
  if (ol) { const items = [...intro.map((s, i) => [s.name, introCaps[i]]), ...D.chapters.map(c => [c.label, c.text]), ...outro.map((s, i) => [s.name, outroCaps[i]])];
    ol.replaceChildren(...items.map(([n, t]) => { const li = document.createElement('li'); const b = document.createElement('b'); b.textContent = n + '：'; li.append(b, t); return li; })); }

  // ---------- 全画面 ----------
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function setFs() { const on = !!fsEl() || root.classList.contains('hs-full'); fsBtn.textContent = on ? '✕' : '⛶'; fsBtn.setAttribute('aria-label', on ? '全画面を終了' : '全画面'); }
  fsBtn.onclick = () => { if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; } if (root.classList.contains('hs-full')) { root.classList.remove('hs-full'); setFs(); return; }
    const req = root.requestFullscreen || root.webkitRequestFullscreen; if (!req) { root.classList.add('hs-full'); setFs(); return; } try { const p = req.call(root); if (p && p.catch) p.catch(() => { root.classList.add('hs-full'); setFs(); }); } catch (e) { root.classList.add('hs-full'); setFs(); } };
  document.addEventListener('fullscreenchange', setFs); document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('hs-full')) { root.classList.remove('hs-full'); setFs(); } });

  cueTrack?.addEventListener('cuechange', draw);
  video.addEventListener('loadedmetadata', () => { if (isFinite(video.duration) && video.duration > 1) FD = video.duration; video.playbackRate = SPEED; draw(); });
  video.addEventListener('ended', () => { if (playing) { T = A() + FD; lastScene = -1; } });
  video.muted = true; video.controls = false; setSnd(); setBgmBtn(); setBtn();
  if (TTS) { fillVoices(); speechSynthesis.addEventListener('voiceschanged', fillVoices); } else fillVoices();
  window.__cmHud = {get total() { return TOTAL(); }, get starts() { const r = []; let s = 0; intro.forEach(x => { r.push(s); s += x.d; }); s = A() + FD; outro.forEach(x => { r.push(s); s += x.d; }); return r; },
    frame: t => { T = t; draw(); }};
  draw();
})();
