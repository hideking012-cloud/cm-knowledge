"""CM知識一覧：読み上げ辞書（yomi_cm.py）を全動画へ適用する。何度実行してもよい。
python3 video-build/yomi/apply_yomi.py  （リポジトリ直下で）"""
import re, glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yomi_cm import YOMI
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PAIRS = json.dumps(YOMI, ensure_ascii=False, separators=(',', ':'))
JS = "/*CMYOMI*/var CMY = (() => { const P = " + PAIRS + "; return s => { s = String(s); for (const [a, b] of P) s = s.split(a).join(b); return s; }; })();/*/CMYOMI*/"
RX = re.compile(r'/\*CMYOMI\*/.*?/\*/CMYOMI\*/', re.S)

def put(h, anchor):
    if RX.search(h): return RX.sub(lambda m: JS, h)
    i = h.index(anchor); ls = h.rfind('\n', 0, i) + 1
    return h[:ls] + '  ' + JS + '\n' + h[ls:]

def anim(p):
    h = open(p, encoding='utf8').read()
    if 'CAP.map(tts)' not in h and 'CAP.map(s => tts(CMY(s)))' not in h: return False
    h = put(h, 'const NARR = CAP.map(')
    h = h.replace('CAP.map(tts)', 'CAP.map(s => tts(CMY(s)))')
    open(p, 'w', encoding='utf8').write(h); return True

def film(p):
    h = open(p, encoding='utf8').read()
    old = "new SpeechSynthesisUtterance(text.replace(/CM/g, 'シーエム').replace(/㎡/g, '平方メートル').replace(/架空/g, 'かくう'))"
    if old in h: h = h.replace(old, "new SpeechSynthesisUtterance(CMY(text))")
    assert 'new SpeechSynthesisUtterance(CMY(text))' in h
    h = put(h, 'let utt = null, speaking = false;')
    open(p, 'w', encoding='utf8').write(h); return True

def wrap_utt(h):
    out, i, key = [], 0, 'new SpeechSynthesisUtterance('
    while True:
        j = h.find(key, i)
        if j < 0: out.append(h[i:]); break
        k = j + len(key); out.append(h[i:k])
        d, e = 1, k
        while d:
            c = h[e]; d += (c == '(') - (c == ')'); e += 1
        arg = h[k:e - 1]
        if arg.strip() in ("''", '""') or arg.startswith('CMY('): out.append(arg + ')')
        else: out.append('CMY(' + arg + '))')
        i = e
    return ''.join(out)

def slides(p):
    h = open(p, encoding='utf8').read()
    if 'new SpeechSynthesisUtterance(' not in h: return False
    h = wrap_utt(h)
    if not RX.search(h):
        m = [x for x in re.finditer(r'<script(?![^>]*src)[^>]*>', h) if 'SpeechSynthesisUtterance(' in h[x.end():h.find('</script>', x.end())]][0]
        h = h[:m.end()] + '\n' + JS + '\n' + h[m.end():]
    else: h = RX.sub(lambda m: JS, h)
    open(p, 'w', encoding='utf8').write(h); return True

if __name__ == '__main__':
    a = sum(anim(p) for p in sorted(glob.glob(os.path.join(ROOT, 'animations', '*_animation.html'))))
    f = film(os.path.join(ROOT, 'cm-hud-film.js'))
    s = sum(slides(p) for p in sorted(glob.glob(os.path.join(ROOT, '*-slides*.html'))))
    p = os.path.join(ROOT, 'cm-slide-controls.js'); h = open(p, encoding='utf8').read(); h = wrap_utt(h)
    h = RX.sub(lambda m: JS, h) if RX.search(h) else JS + '\n' + h
    open(p, 'w', encoding='utf8').write(h)
    print('animations', a, 'film', f, 'slides', s, 'words', len(YOMI))
