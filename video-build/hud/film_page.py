#!/usr/bin/env python3
"""図解動画（MP4）のページを、HUDプレーヤー（導入・動画・注意点・クイズ・要点3つ）に作り直す。
使い方: python3 video-build/hud/film_page.py <slug> [...]   例: hvac-renewal
元のページは video-build/hud/orig-pages/ に保存し、何度でもそこから作り直す。"""
import json, re, sys, html
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
J = lambda x: json.dumps(x, ensure_ascii=False)

def index_info():
    s = (ROOT / 'index.html').read_text(encoding='utf8'); out = {}
    for m in re.finditer(r'<a[^>]*href="([^"/]+-video\.html)"[^>]*>(.*?)</a>', s, re.S):
        t = re.sub(r'<[^>]+>', ' ', m.group(2)); t = re.sub(r'\s+', ' ', t).strip()
        t = re.sub(r'^(NEW\s+)?\d+:\d\d\s+', '', t)
        if t and t != '動画を見る' and m.group(1) not in out:
            title, _, sub = t.partition(' '); out[m.group(1)] = (title, sub.rstrip('。'))
    return out

def vtt_cues(text):
    cues = []
    for b in re.split(r'\n\s*\n', text.replace('\r', '')):
        m = re.search(r'(\d+):(\d\d):(\d\d)\.(\d+)\s*-->\s*(\d+):(\d\d):(\d\d)\.(\d+)', b)
        if not m: continue
        g = [int(x) for x in m.groups()]; st = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000; en = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        body = ''.join(b[m.end():].strip().split('\n'))
        cues.append((st, en, body))
    return cues

def chapters_from_vtt(cues):
    sents, cur, st = [], '', None
    for a, b, t in cues:
        if st is None: st = a
        cur += t
        if cur.endswith(('。', '？', '！')): sents.append((st, cur)); cur, st = '', None
    if cur: sents.append((st, cur))
    ch, buf, s0 = [], '', None
    for st, t in sents:
        if s0 is None: s0 = st
        buf += t
        if len(buf) > 70: ch.append({'start': round(s0, 2), 'text': buf}); buf, s0 = '', None
    if buf: ch.append({'start': round(s0, 2), 'text': buf})
    for i, c in enumerate(ch):
        if i == 0: c['label'] = 'タイトル'
        elif i == len(ch) - 1 and 'まとめ' in c['text']: c['label'] = 'まとめ'
        else:
            c['label'] = f'動画パート{i}'
    return ch

CSS = '''*{box-sizing:border-box}body{margin:0;padding:0 16px;background:#02060d;color:#e4f6ff;font:16px/1.7 "Noto Sans JP","Hiragino Sans","Yu Gothic UI",Meiryo,sans-serif}
.lesson-nav{max-width:1280px;margin:18px auto;display:flex;gap:24px;flex-wrap:wrap;font-weight:600}.lesson-nav a{color:#9ff4ff;text-underline-offset:4px}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.hs-player{max-width:1280px;margin:12px auto 40px;outline:none}
.hs-stage{position:relative;aspect-ratio:16/9;background:#02060d;box-shadow:0 0 0 1px rgba(57,215,255,.35),0 0 40px rgba(57,215,255,.18);border-radius:6px;overflow:hidden}
.hs-stage video,.hs-stage canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .35s}
.hs-cap{min-height:3.4em;margin:10px 0 0;padding:10px 16px;background:rgba(6,22,38,.95);border:1px solid rgba(57,215,255,.35);border-left:4px solid #39d7ff;border-radius:4px;font-size:18px;white-space:pre-line}
.hs-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}
.hs-bar button,.hs-bar select{height:38px;border-radius:8px;border:1px solid rgba(57,215,255,.4);background:#061626;color:#e4f6ff;font:600 14px "Noto Sans JP",sans-serif;padding:0 12px;cursor:pointer}
.hs-btn{background:linear-gradient(90deg,#39d7ff,#9ff4ff)!important;color:#02121f!important;border:0!important;min-width:52px;font-size:16px!important}
.hs-bgm.hs-off{color:#8fb4c9!important}.hs-voice{max-width:260px}
.hs-track{position:relative;flex:1 1 200px;height:10px;border-radius:5px;background:rgba(57,215,255,.15);cursor:pointer}.hs-fill{height:100%;border-radius:5px;background:linear-gradient(90deg,#39d7ff,#9ff4ff);box-shadow:0 0 10px rgba(57,215,255,.7)}
.hs-time{color:#8fb4c9;font-variant-numeric:tabular-nums;min-width:96px}
.hs-chips{list-style:none;display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:14px 0}
.hs-chip{background:#061626;color:#bfe9f7;border:1px solid rgba(57,215,255,.35);border-radius:6px;padding:5px 10px;font:600 13px "Noto Sans JP",sans-serif;cursor:pointer}.hs-chip[aria-current="true"]{background:#39d7ff;border-color:#39d7ff;color:#02121f}
.hs-text{color:#8fb4c9}.hs-text summary{color:#9ff4ff;cursor:pointer}.hs-text b{color:#e4f6ff}.hs-src{font-size:14px}.hs-src a{color:#9ff4ff}
button:focus-visible,select:focus-visible,.hs-track:focus-visible{outline:3px solid #ffb547;outline-offset:2px}
.hs-player:fullscreen,.hs-player.hs-full{max-width:none;width:100%;height:100dvh;margin:0;padding:12px;background:#02060d;display:flex;flex-direction:column}
.hs-player:fullscreen .hs-stage,.hs-player.hs-full .hs-stage{flex:1;min-height:0;aspect-ratio:auto}.hs-player:fullscreen .hs-chips,.hs-player:fullscreen .hs-text,.hs-player.hs-full .hs-chips,.hs-player.hs-full .hs-text{display:none}
.hs-player.hs-full{position:fixed;inset:0;z-index:99}
@media(max-width:600px){.hs-cap{font-size:15px}.hs-voice{max-width:180px}}'''
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800&family=Noto+Sans+JP:wght@500;600;700;800;900&display=swap" rel="stylesheet">'

def build(slug, info):
    page = ROOT / f'{slug}-video.html'; orig = HERE / 'orig-pages' / page.name
    if not orig.exists(): orig.parent.mkdir(exist_ok=True); orig.write_text(page.read_text(encoding='utf8'), encoding='utf8')
    s = orig.read_text(encoding='utf8')
    cfg = json.loads((HERE / 'content' / f'{slug}.json').read_text(encoding='utf8'))
    src = dict(re.findall(r'value="(haruka|ayumi)" data-src="([^"]+)"', s))
    vtt = re.search(r'<track[^>]*src="([^"]+)"', s).group(1)
    poster = re.search(r'poster="([^"]+)"', s).group(1)
    m = re.search(r'<script type="application/json" id="lesson-data">(.*?)</script>', s, re.S)
    if m:
        ld = json.loads(m.group(1)); chapters = ld['chapters']; dur = ld['duration']
    else:
        cues = vtt_cues((ROOT / vtt.split('?')[0]).read_text(encoding='utf8')); chapters = chapters_from_vtt(cues); dur = round(cues[-1][1] + .5, 2)
    title, sub = info.get(f'{slug}-video.html', (re.search(r'<title>(.*?)[｜|]', s).group(1), ''))
    report = f'{slug}-report.html'
    data = {'title': title, 'sub': sub, 'series': cfg.get('series', title), 'film': {'src': src, 'duration': dur}, 'chapters': chapters, 'cfg': cfg}
    first = src.get('haruka') or list(src.values())[0]
    out = f'''<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}｜CM知識一覧 動画</title>{FONTS}<style>{CSS}</style></head>
<body><nav class="lesson-nav" aria-label="教材の移動"><a href="index.html">CM知識一覧</a><a href="{report}">詳細レポートを読む</a></nav>
<main><h1 class="sr-only">{html.escape(title)}</h1><section class="hs-player" aria-label="{html.escape(title)} 動画解説" tabindex="0">
<div class="hs-stage"><video playsinline muted preload="metadata" src="{first}" poster="{poster}" aria-label="{html.escape(title)} 図解動画"><track kind="captions" srclang="ja" label="日本語" src="{vtt}"></video><canvas width="1280" height="720" role="img" aria-label="{html.escape(title)}の導入・確認クイズ・まとめ。下の「テキストで読む」に同じ内容があります。"></canvas></div>
<p class="hs-cap" aria-live="polite"></p>
<div class="hs-bar" role="group" aria-label="動画の操作">
<button class="hs-btn" type="button" aria-label="再生">▶</button>
<button class="hs-snd" type="button" aria-label="音声をオン" aria-pressed="false">🔇</button>
<select class="hs-voice" aria-label="読み上げの声（女性・男性）"></select>
<div class="hs-track" role="slider" aria-label="再生位置" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="hs-fill"></div></div>
<div class="hs-time">0:00 / 0:00</div>
<button class="hs-captions" type="button" aria-pressed="true">字幕 ON</button>
<button class="hs-bgm" type="button" aria-pressed="true">BGM オン</button>
<select class="hs-rate" aria-label="再生速度"><option value="0.8">0.8倍</option><option value="0.9">0.9倍</option><option value="1" selected>1.0倍</option><option value="1.1">1.1倍</option><option value="1.25">1.25倍</option></select>
<button class="hs-fs" type="button" aria-label="全画面">⛶</button></div>
<ul class="hs-chips" aria-label="章"></ul>
<details class="hs-text"><summary>テキストで読む</summary><ol></ol>
<p class="hs-src">構成：ヒヤリハット（架空の事例）→ 図解動画 → ホテル・店舗改修での注意 → 確認クイズ → 要点3つ。<br>声は、収録した女性の音声のほか、ブラウザの読み上げ音声（男性・女性）から選べます。速度は0.8〜1.25倍。<br>操作：スペースで再生・一時停止。数値の条件・出典は<a href="{report}">詳細レポート</a>で確認してください。事例と数値は説明用の架空のものです。</p></details>
</section></main>
<script type="application/json" id="hud-data">{J(data).replace('</', '<\\/')}</script>
<script src="cm-hud-scenes.js?v=2"></script><script src="cm-hud-film.js?v=2"></script>
</body></html>'''
    page.write_text(out, encoding='utf8'); return page

if __name__ == '__main__':
    info = index_info()
    for a in sys.argv[1:]: print(build(a, info))
