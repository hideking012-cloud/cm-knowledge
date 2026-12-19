# 3D短編（three.js）の作り方

- `dx-rfp.html` … 「DX企画とシステムRFP」の3D短編（70秒・1920×1080・字幕＋BGM、公開版は男性ナレーション入り）。`window.render(t)` で任意の時刻を描画する。
- `ux-design.html` … 「UXデザインと顧客理解」の3D短編（78秒・1920×1080・字幕＋BGM、公開版は男性ナレーション入り）。BGMは numpy で合成したオリジナル（`bgm_ux.py`）。
- `permit-triggers.html` … 「改修・解体の法令許認可 14のトリガー」の3D短編（78秒・字幕＋BGM、公開版は男性ナレーション入り）。BGMは `bgm_ux.py` と同じもの。
- 描画：このフォルダに `npm install three@0.170.0` し、`python3 -m http.server 8765` で配信して
  `node render_short.mjs <出力フォルダ> 30` を実行（長さはページの `window.TOTAL`、未設定なら70秒）（ページ名は `short.html` を想定。必要ならファイル名を合わせる）。
- 書き出し：`ffmpeg -framerate 30 -i f%05d.jpg -i bgm.wav -filter:a volume=0.63 -r 24 -c:v libx264 -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest -movflags +faststart shorts/dx-rfp.mp4`

公開版ナレーション：VOICEVOX:玄野武宏。
