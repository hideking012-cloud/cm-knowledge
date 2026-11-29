#!/usr/bin/env python3
"""CM知識 アニメーションの共通ブラッシュアップ（HUDデザイン・速度・声・BGM・追加場面）。
使い方: python3 video-build/hud/upgrade.py animations/xxx_animation.html [...]
何度実行しても同じ結果になる（未加工の元ファイルを video-build/hud/orig-anim/ に保存して、そこから作り直す）。"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
import hudlib as L

def upgrade(path, mode='dark'):
    p = Path(path); orig = HERE / 'orig-anim' / p.name
    if not orig.exists(): orig.parent.mkdir(exist_ok=True); orig.write_text(p.read_text(encoding='utf8'), encoding='utf8')
    h = orig.read_text(encoding='utf8')
    key = p.name.replace('_animation.html', '')
    cfg_p = HERE / 'content' / f'{key}.json'
    cfg = json.loads(cfg_p.read_text(encoding='utf8')) if cfg_p.exists() else None
    h = L.apply(h, cfg, mode)
    p.write_text(h, encoding='utf8'); return p, bool(cfg)

if __name__ == '__main__':
    for a in sys.argv[1:]:
        print(*upgrade(a))
