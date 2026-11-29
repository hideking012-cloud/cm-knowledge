/* CM知識 HUD動画プレーヤー：導入（ヒヤリハット）→ 図解動画 → 注意点・確認クイズ・要点3つ を1本の流れで再生
   声：女性（収録音声）／ブラウザの読み上げ（女性・男性）を選べる。速度 0.8〜1.25倍。 */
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
  function fillVoices() {
    ttsVoices = TTS ? speechSynthesis.getVoices().filter(v => /^ja(?:-|_|$)/i.test(v.lang)) : [];
    const rank = v => { if (MALE_RE.test(v.name)) return 100; const i = FEM.findIndex(p => v.name.includes(p)); return i < 0 ? 50 : i; };
    ttsVoices.sort((a, b) => rank(a) - rank(b));
    femVoice = ttsVoices.find(v => !MALE_RE.test(v.name)) || ttsVoices[0] || null;
    const cur = voiceSel.value || store('cmFilmVoice') || 'rec:haruka';
    voiceSel.replaceChildren();
    const g1 = document.createElement('optgroup'); g1.label = '収録音声（女性）';
    Object.keys(D.film.src).forEach(k => g1.appendChild(new Option('女性｜' + k[0].toUpperCase() + k.slice(1) + '（収録）', 'rec:' + k)));
    voiceSel.appendChild(g1);
    const males = ttsVoices.filter(v => MALE_RE.test(v.name)), fems = ttsVoices.filter(v => !MALE_RE.test(v.name));
    if (males.length) { const g = document.createElement('optgroup'); g.label = '読み上げ（男性）'; males.forEach(v => g.appendChild(new Option('男性｜' + vlabel(v), 'tts:' + v.voiceURI))); voiceSel.appendChild(g); }
    if (fems.length) { const g = document.createElement('optgroup'); g.label = '読み上げ（女性）'; fems.forEach(v => g.appendChild(new Option('女性｜' + vlabel(v), 'tts:' + v.voiceURI))); voiceSel.appendChild(g); }
    voiceSel.value = [...voiceSel.options].some(o => o.value === cur) ? cur : 'rec:haruka';
    applyVoice(false);
  }
  function applyVoice(user) {
    const v = voiceSel.value; store('cmFilmVoice', v);
    if (v.startsWith('rec:')) { mode = 'rec'; const k = v.slice(4); if (k !== recKey) { recKey = k; swapSrc(D.film.src[k]); } }
    else { mode = 'tts'; ttsVoice = ttsVoices.find(x => x.voiceURI === v.slice(4)) || null; }
    video.muted = !(soundOn && mode === 'rec');
    if (user) { stopSpeech(); lastSeg = -1; lastScene = -1; if (playing && phase() === 'film' && mode === 'rec' && video.paused) video.play().catch(() => {}); }
  }
  function swapSrc(src) {
    const t = video.currentTime, was = !video.paused; video.src = src;
    video.addEventListener('loadedmetadata', () => { video.currentTime = t; video.playbackRate = SPEED; if (was) video.play().catch(() => {}); }, {once: true});
  }
  voiceSel.addEventListener('change', () => applyVoice(true));

  let utt = null, speaking = false;
  function speak(text, voice) {
    stopSpeech(); if (!TTS || !soundOn || !voice) return;
    const u = new SpeechSynthesisUtterance(text.replace(/CM/g, 'シーエム').replace(/㎡/g, '平方メートル').replace(/架空/g, 'かくう'));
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
  let SPEED = parseFloat(store('cmRate')) || 1; if (!(SPEED >= .8 && SPEED <= 1.25)) SPEED = 1; rateSel.value = String(SPEED);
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
      if (!soundOn) { ctx.font = '700 20px "Noto Sans JP",sans-serif'; const tx = '🔇 タップで音声つき再生', w = ctx.measureText(tx).width + 28; ctx.fillStyle = 'rgba(2,6,13,.8)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(18, 14, w, 36, 18) : ctx.rect(18, 14, w, 36); ctx.fill(); ctx.fillStyle = '#e4f6ff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(tx, 32, 33); } }
    const tot = TOTAL(); fill.style.width = (T / tot * 100) + '%'; track.setAttribute('aria-valuenow', Math.round(T / tot * 100)); time.textContent = `${fmt(T)} / ${fmt(tot)}`;
    let txt = '';
    if (ph === 'film') txt = SEGS.length ? SEGS[segAt(T - A())].text : ''; else txt = sceneOf(T)[4];
    if (cap.dataset.t !== txt) { cap.dataset.t = txt; cap.textContent = txt; }
    cap.hidden = !showCC;
    const ci = chipIndex(); chipEls.forEach((c, k) => c.setAttribute('aria-current', k === ci ? 'true' : 'false'));
  }
  function enterPhaseFilm() { video.currentTime = Math.max(0, Math.min(FD - .05, T - A())); video.playbackRate = SPEED; video.muted = !(soundOn && mode === 'rec'); if (playing) video.play().catch(() => {}); }
  function loop(now) {
    if (!playing) return;
    const dt = Math.min(.1, (now - last) / 1000); last = now; const ph = phase();
    if (ph === 'film') {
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
  btn.onclick = () => { unlock(); playing ? pause() : play(); };
  cv.onclick = video.onclick = () => { if (!soundOn) { unlock(); if (!playing) play(); else { lastScene = -1; lastSeg = -1; startBgm(); } return; } playing ? pause() : play(); };
  snd.onclick = () => { if (soundOn) { mute(); draw(); return; } unlock(); lastScene = -1; lastSeg = -1; if (playing) { startBgm(); if (phase() === 'film') video.muted = mode !== 'rec'; } };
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
    b.onclick = () => { unlock(); seekTo(c.at() + .01); if (!playing) play(); }; li.appendChild(b); chipsEl.appendChild(li); return b; });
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

  video.addEventListener('loadedmetadata', () => { if (isFinite(video.duration) && video.duration > 1) FD = video.duration; video.playbackRate = SPEED; draw(); });
  video.addEventListener('ended', () => { if (playing) { T = A() + FD; lastScene = -1; } });
  video.muted = true; video.controls = false; setSnd(); setBgmBtn(); setBtn();
  if (TTS) { fillVoices(); speechSynthesis.addEventListener('voiceschanged', fillVoices); } else fillVoices();
  window.__cmHud = {get total() { return TOTAL(); }, get starts() { const r = []; let s = 0; intro.forEach(x => { r.push(s); s += x.d; }); s = A() + FD; outro.forEach(x => { r.push(s); s += x.d; }); return r; },
    frame: t => { T = t; draw(); }};
  draw();
})();
