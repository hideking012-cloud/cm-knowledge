import json
from pathlib import Path
OUT = Path(__file__).resolve().parent.parent / 'content'
LAB = ['発生', '原因', '結果']
def T(key, series, place, title, steps, ask, hcap, pts, pcap, quiz, summ, scap, head='ホテル・店舗改修での注意'):
    d = {'series': series,
         'hiyari': {'place': place, 'title': title, 'steps': [[LAB[i], s] for i, s in enumerate(steps)], 'ask': ask, 'cap': hcap},
         'points': {'head': head, 'items': [list(p) for p in pts], 'cap': pcap},
         'quiz': [{'q': q, 'ok': ok, 'reason': r} for q, ok, r in quiz],
         'summary': {'items': [list(s) for s in summ], 'cap': scap}}
    assert len(steps) == 3 and len(pts) == 3 and len(quiz) == 2 and len(summ) == 3, key
    (OUT / f'{key}.json').write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf8')
