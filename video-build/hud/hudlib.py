"""CM知識 HUDブラッシュアップの共通部品（アニメーション用）"""
import json, re, html
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent.parent
SCENES_JS = (ROOT / 'cm-hud-scenes.js').read_text(encoding='utf8')
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800&family=Noto+Sans+JP:wght@500;600;700;800;900&display=swap" rel="stylesheet">'
J = lambda x: json.dumps(x, ensure_ascii=False)

CSS = '''
/* hud-up v1 */
body{background:#02060d!important;color:#e4f6ff}
.lesson-nav a{color:#9ff4ff}
.hs-player{--hs-ink:#e4f6ff;--hs-sub:#8fb4c9;--hs-line:rgba(57,215,255,.35);font-family:"Noto Sans JP","Hiragino Sans","Yu Gothic UI",sans-serif;color:#e4f6ff}
.hs-stage{background:#02060d;box-shadow:0 0 0 1px rgba(57,215,255,.35),0 0 40px rgba(57,215,255,.18)!important;border:0;border-radius:6px}
.hs-cap{background:rgba(6,22,38,.95)!important;color:#e4f6ff!important;border:1px solid rgba(57,215,255,.35);border-left:4px solid #39d7ff;border-radius:4px;font-size:18px}
.hs-btn{background:linear-gradient(90deg,#39d7ff,#9ff4ff)!important;color:#02121f!important;border:0}
.hs-snd,.hs-fs,.hs-voice,.hs-rate,.hs-bgm,.hs-captions{background:#061626!important;color:#e4f6ff!important;border:1px solid rgba(57,215,255,.4)!important;border-radius:8px!important}
.hs-bgm.hs-off{color:#8fb4c9!important}
.hs-voice-label,.hs-time{color:#8fb4c9!important}
.hs-track{background:rgba(57,215,255,.15)!important}.hs-fill{background:linear-gradient(90deg,#39d7ff,#9ff4ff)!important;box-shadow:0 0 10px rgba(57,215,255,.7)}
.hs-chip{background:#061626!important;color:#bfe9f7!important;border:1px solid rgba(57,215,255,.35)!important}.hs-chip[aria-current="true"]{background:#39d7ff!important;border-color:#39d7ff!important;color:#02121f!important}
.hs-tick{background:rgba(2,6,13,.85)!important;width:2px!important}
.hs-text summary{color:#9ff4ff}.hs-text,.hs-src{color:#8fb4c9}.hs-text a,.hs-src a{color:#9ff4ff}
'''

RATE = '<select class="hs-rate" aria-label="再生速度" title="再生速度"><option value="0.8">0.8倍</option><option value="0.9">0.9倍</option><option value="1" selected>1.0倍</option><option value="1.1">1.1倍</option><option value="1.25">1.25倍</option></select>'

# 声：女性を先頭（Haruka優先）、男性も選べる
VOICE_FN = r'''  const MALE_RE = /(Keita|Ichiro|Daichi|Naoki|Otoya|Hattori|Kenji|Takumi|Shota|Hiroshi|男性|\bMale\b)/i;
  const FEM_ORDER = ['Haruka', 'Nanami', 'Ayumi', 'Sayaka', 'Mayu', 'Aoi', 'Shiori', 'Kyoko', 'O-ren', 'Google'];
  function voiceLabel(v) { const n = v.name.replace(/^Microsoft\s*/, '').replace(/\s*(Online|Desktop).*$/, '').replace(/\s*-\s*Japanese.*$/, '').replace(/\s*\(.*\)$/, ''); return (MALE_RE.test(v.name) ? '男性｜' : '女性｜') + n; }
  function pickVoice() {
    const japanese = TTS ? speechSynthesis.getVoices().filter(v => /^ja(?:-|_|$)/i.test(v.lang)) : [];
    const rank = v => { if (MALE_RE.test(v.name)) return 100; const i = FEM_ORDER.findIndex(p => v.name.includes(p)); return i < 0 ? 50 : i; };
    const voices = japanese.slice().sort((a, b) => rank(a) - rank(b));
    const preferred = voiceSelect.value || savedVoice;
    voiceSelect.replaceChildren();
    for (const voice of voices) voiceSelect.add(new Option(voiceLabel(voice), voice.voiceURI));
    jaVoice = voices.find(v => v.voiceURI === preferred) || voices[0] || null;
    if (jaVoice) voiceSelect.value = jaVoice.voiceURI;
    else voiceSelect.add(new Option('日本語の音声を利用できません', ''));
    voiceSelect.disabled = !jaVoice;
  }
'''

BGM = '''  // BGM：静かなシンセパッドと低いパルス（控えめ）
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const CH = [[50, 57, 62, 69], [46, 53, 58, 65], [48, 55, 60, 67], [45, 52, 57, 64]];   // Dm – Bb – C – Am
  let rev = null;
  function makeRev() {
    if (rev) return rev;
    const len = AC.sampleRate * 3, ir = AC.createBuffer(2, len, AC.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    rev = AC.createConvolver(); rev.buffer = ir; const g = AC.createGain(); g.gain.value = .6; rev.connect(g); g.connect(bgmGain); return rev;
  }
  function padv(t, notes, dur) {
    notes.forEach(n => { const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
      o.type = 'sawtooth'; o2.type = 'sawtooth'; o.frequency.value = hz(n); o2.frequency.value = hz(n) * 1.004;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.010, t + 1.6); g.gain.linearRampToValueAtTime(.008, t + dur - 1); g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(bgmGain); g.connect(makeRev()); o.start(t); o2.start(t); o.stop(t + dur + .1); o2.stop(t + dur + .1); });
  }
  function pulse(t, freq, v) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .35); o.connect(g); g.connect(bgmGain); o.start(t); o.stop(t + .4); }
  const STEP = 0.5;
  function sched() {
    while (nextBeat < AC.currentTime + 0.6) {
      const bar = Math.floor(beatIdx / 8), k = beatIdx % 8, ch = CH[bar % 4];
      if (k === 0) padv(nextBeat, ch, STEP * 8 + .5);
      if (k % 2 === 0) pulse(nextBeat, hz(ch[0] - 12), .035);
      if (k === 3 || k === 7) pulse(nextBeat, hz(ch[3] + 12), .012);
      nextBeat += STEP; beatIdx++;
    }
  }
  function startBgm() {
    if (!AC || !soundOn || !bgmOn || schedTimer) return;
    makeRev(); nextBeat = AC.currentTime + .05; beatIdx = 0; sched(); schedTimer = setInterval(sched, 120);
    duck();
  }
  function stopBgm() { if (schedTimer) { clearInterval(schedTimer); schedTimer = null; } if (bgmGain) bgmGain.gain.setTargetAtTime(0, AC.currentTime, .3); }
  function duck() { if (bgmGain && soundOn) bgmGain.gain.setTargetAtTime(speaking ? 0.07 : 0.16, AC.currentTime, .6); }
'''

def caps_py(c):
    hc, tc = [], []
    if c.get('hiyari'): hc.append(('ヒヤリハット', c['hiyari']['cap']))
    if c.get('points'): tc.append((c['points'].get('head', 'ホテル・店舗改修での注意'), c['points']['cap']))
    for i, z in enumerate(c.get('quiz', [])):
        hd = '確認クイズ' + '①②③'[i]
        tc.append((hd, 'クイズです。' + z['q'] + '　まるか、ばつか、考えてみましょう。'))
        tc.append((hd + '（答え）', ('正解はまるです。' if z['ok'] else '正解はばつです。') + z['reason']))
    if c.get('summary'): tc.append(('まとめ', c['summary']['cap']))
    return hc, tc

def rep(h, a, b, cnt=1, must=True):
    if a not in h:
        if must: raise ValueError('not found: ' + a[:70])
        return h
    return h.replace(a, b, cnt)

def apply(h, cfg, mode='dark'):
    assert 'hud-up v1' not in h
    h = h.replace('</head>', FONTS + '</head>', 1) if FONTS not in h else h
    h = rep(h, '</style>', CSS + '</style>')
    # 速度
    h = re.sub(r'<select class="hs-rate"[^>]*>.*?</select>', RATE, h, count=1, flags=re.S)
    h = h.replace("if (r0 >= .5 && r0 <= 2) RATE = r0;", "if (r0 >= .8 && r0 <= 1.25) RATE = r0;")
    # 声
    s = h.index('  function pickVoice() {'); e = h.index("  voiceSelect.addEventListener('change'")
    h = h[:s] + VOICE_FN + h[e:]
    h = h.replace('ナレーションの声', '読み上げの声（女性・男性）')
    # BGM
    s = h.index('  // BGM：'); e = h.index('  // 効果音') if '  // 効果音' in h else h.index('  function pop()')
    h = h[:s] + BGM + '\n' + h[e:]
    # 進行表示の色・暗色化・共通枠
    h = h.replace("k <= i ? 'rgba(232,67,47,.95)' : 'rgba(255,255,255,.55)'", "k <= i ? 'rgba(57,215,255,.95)' : 'rgba(57,215,255,.2)'")
    h = rep(h, "S[i].draw(Math.min(T - starts[i], S[i].d)); ctx.restore();",
            "S[i].draw(Math.min(T - starts[i], S[i].d)); ctx.restore(); if (!S[i].raw) HX.darken(i); HX.overlay(T);")
    series = (cfg or {}).get('series', '')
    if not series:
        m = re.search(r'<title>(.*?)[｜|]', h); series = m.group(1) if m else ''
    # 追加場面
    block = f"  const HX = CMHUD(ctx, W, H, {J(series)});\n"
    hc, tc = ([], [])
    if cfg:
        block += f"  const HB = HX.build({J(cfg)});\n  S.splice(1, 0, ...HB.head);\n  S.splice(S.length - 1, 1, ...HB.tail);\n"
        hc, tc = caps_py(cfg)
    m = [h.find(x) for x in ('  const MECH', '  // ---------- narration ----------') if h.find(x) >= 0]
    pos = min(m); h = h[:pos] + block + h[pos:]
    if cfg:
        h = rep(h, '  const NARR = CAP.map(tts);', "  CAP.splice(1, 0, ...HB.headCaps); CAP.splice(CAP.length - 1, 1, ...HB.tailCaps);\n  const NARR = CAP.map(tts);")
        # テキストで読む
        ol = re.search(r'(<details class="hs-text">.*?<ol>)(.*?)(</ol>)', h, re.S)
        lis = re.findall(r'<li>.*?</li>', ol.group(2), re.S)
        mk = lambda n, t: f'<li><b>{html.escape(n)}：</b>{html.escape(t)}</li>'
        lis = lis[:1] + [mk(n, t) for n, t in hc] + lis[1:-1] + [mk(n, t) for n, t in tc]
        h = h[:ol.start(2)] + '\n      ' + '\n      '.join(lis) + '\n    ' + h[ol.end(2):]
    h = rep(h, '  // 再生は利用者の操作で開始します。', "  window.__cmHud = {get total() { return total; }, starts, frame: t => { T = t; scene = sceneAt(T); frame(T); }};\n  // 再生は利用者の操作で開始します。")
    # 共通シーンを本体の前に置く
    h = rep(h, '<script>', '<script>\n' + SCENES_JS + '\n</script>\n<script>')
    return h
