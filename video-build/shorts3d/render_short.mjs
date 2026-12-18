// node render_short.mjs <outdir> <fps> [t1,t2,...]
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const [,, out, fpsArg, list] = process.argv; const fps = +fpsArg;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://127.0.0.1:8765/short.html'); await p.waitForFunction(() => window.ready === true, null, { timeout: 30000 });
await p.evaluate(() => document.fonts.ready);
const times = list ? list.split(',').map(Number) : Array.from({ length: Math.round((await p.evaluate(() => window.TOTAL || 70)) * fps) }, (_, i) => i / fps);
const t0 = Date.now();
for (let i = 0; i < times.length; i++) {
  await p.evaluate(t => window.render(t), times[i]);
  await p.screenshot({ path: `${out}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 });
  if (i % 150 === 0) console.log(i, ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
console.log('done', times.length, 'errors', JSON.stringify(errs.slice(0, 5)));
await b.close();
