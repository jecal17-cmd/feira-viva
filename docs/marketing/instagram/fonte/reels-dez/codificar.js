// Grava um Reel em MP4 (H.264 + AAC, 1080 x 1920, 30 qps) a partir de uma composição HTML, sem ffmpeg:
// o próprio Chromium do Playwright codifica o vídeo e o áudio (WebCodecs) e o mp4-muxer monta o arquivo.
//
// Uso (na raiz do repositório, com `npm i --no-save --no-package-lock playwright@1.66.0 mp4-muxer`):
//   node docs/marketing/instagram/fonte/reels-dez/codificar.js composicao.html saida.mp4
//   (a composição pode receber parâmetros: "r4.html?raw=C:/pasta&lb=C:/LerBrincando")
//
// A composição (página HTML de 1080 x 1920) define:
//   window.DUR            duração em segundos
//   async window.pose(t)  deixa a página como ela deve aparecer no tempo t (s); o quadro é a captura da tela
//   window.SONS (opcional) lista de sons a mixar: {src, em, ini=0, dur, ganho=1, entra=0, sai=0}
//        src: caminho do arquivo (mp3, wav, ogg ou mp4) relativo à composição; em: quando começa no vídeo;
//        ini: de onde ler no arquivo; dur: quanto tocar; entra/sai: fade de entrada e de saída (s)
//   window.PICO (opcional) pico final do áudio, padrão 0.89 (-1 dBFS)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const [compoArg, saida] = process.argv.slice(2);
const [compo, consulta] = (compoArg || '').split('?');   // composicao.html?param=valor: parâmetros para a página
if (!compo || !saida) { console.error('uso: node codificar.js composicao.html saida.mp4'); process.exit(1); }
const FPS = 30, W = 1080, H = 1920;
const url = f => 'file:///' + path.resolve(f).replace(/\\/g, '/').replace(/^\/+/, '');
const MUXER = require.resolve('mp4-muxer').replace(/mp4-muxer\.(m?js)$/, 'mp4-muxer.js');

(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });   // a composição lê raw/*.json e os vídeos ao lado
  const cena = await b.newPage({ viewport: { width: W, height: H } });
  const erros = []; cena.on('pageerror', e => erros.push(e.message)); cena.on('requestfailed', r => erros.push('falhou ' + r.url()));
  await cena.goto(url(compo) + (consulta ? '?' + consulta : '')); await cena.waitForFunction(() => window.DUR && window.pose);
  await cena.evaluate(() => document.fonts.ready);
  const { DUR, SONS, PICO } = await cena.evaluate(() => ({ DUR: window.DUR, SONS: window.SONS || [], PICO: window.PICO || 0.89 }));

  // Página do codificador: precisa ser um arquivo (contexto seguro) para ter WebCodecs.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-')), vazio = path.join(tmp, 'cod.html');
  fs.writeFileSync(vazio, '<!doctype html><html><body></body></html>');
  const cod = await b.newPage(); await cod.goto(url(vazio)); await cod.addScriptTag({ path: MUXER });
  await cod.evaluate(([W, H, FPS]) => {
    const { Muxer, ArrayBufferTarget } = window.Mp4Muxer;
    window.mux = new Muxer({ target: new ArrayBufferTarget(), fastStart: 'in-memory',
      video: { codec: 'avc', width: W, height: H, frameRate: FPS }, audio: { codec: 'aac', sampleRate: 48000, numberOfChannels: 2 } });
    window.venc = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: e => { window.falha = String(e); } });
    venc.configure({ codec: 'avc1.640028', width: W, height: H, bitrate: 9e6, framerate: FPS, avc: { format: 'avc' } });
    window.quadro = async (b64, i) => {
      const bmp = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: 'image/jpeg' }));
      const f = new VideoFrame(bmp, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
      venc.encode(f, { keyFrame: i % (FPS * 2) === 0 }); f.close(); bmp.close();
      while (venc.encodeQueueSize > 4) await new Promise(r => setTimeout(r, 5));
      if (window.falha) throw new Error(window.falha);
    };
  }, [W, H, FPS]);

  const N = Math.round(DUR * FPS);
  for (let i = 0; i < N; i++) {
    await cena.evaluate(t => window.pose(t), i / FPS);
    const jpg = await cena.screenshot({ type: 'jpeg', quality: 92 });
    await cod.evaluate(([b64, i]) => window.quadro(b64, i), [jpg.toString('base64'), i]);
    if (i % 90 === 0) process.stdout.write(`\r${(i / FPS).toFixed(0)} s de ${DUR} s`);
  }

  // Áudio: mixa os SONS numa linha de 48 kHz estéreo, normaliza o pico e codifica em AAC.
  const sons = SONS.map(s => ({ ...s, b64: fs.readFileSync(path.resolve(path.dirname(compo), s.src)).toString('base64') }));
  await cod.evaluate(async ([sons, DUR, PICO]) => {
    const SR = 48000, n = Math.round(DUR * SR), ctx = new OfflineAudioContext(2, n, SR);
    for (const s of sons) {
      const buf = await ctx.decodeAudioData(Uint8Array.from(atob(s.b64), c => c.charCodeAt(0)).buffer);
      const src = ctx.createBufferSource(); src.buffer = buf; const g = ctx.createGain(); src.connect(g); g.connect(ctx.destination);
      const ini = s.ini || 0, dur = Math.min(s.dur ?? buf.duration - ini, buf.duration - ini), em = s.em || 0, ganho = s.ganho ?? 1;
      g.gain.setValueAtTime(s.entra ? 0 : ganho, em);
      if (s.entra) g.gain.linearRampToValueAtTime(ganho, em + s.entra);
      if (s.sai) { g.gain.setValueAtTime(ganho, Math.max(em, em + dur - s.sai)); g.gain.linearRampToValueAtTime(0, em + dur); }
      src.start(em, ini, dur);
    }
    const r = await ctx.startRendering(), L = r.getChannelData(0), R = r.getChannelData(1);
    let pico = 0; for (let i = 0; i < n; i++) pico = Math.max(pico, Math.abs(L[i]), Math.abs(R[i]));
    const k = pico > 0 ? PICO / pico : 1;
    const aenc = new AudioEncoder({ output: (c, m) => mux.addAudioChunk(c, m), error: e => { window.falha = String(e); } });
    aenc.configure({ codec: 'mp4a.40.2', sampleRate: SR, numberOfChannels: 2, bitrate: 192000 });
    const BL = 4800;
    for (let i = 0; i < n; i += BL) {
      const m = Math.min(BL, n - i), d = new Float32Array(m * 2);
      for (let j = 0; j < m; j++) { d[j] = L[i + j] * k; d[m + j] = R[i + j] * k; }
      aenc.encode(new AudioData({ format: 'f32-planar', sampleRate: SR, numberOfFrames: m, numberOfChannels: 2, timestamp: Math.round(i * 1e6 / SR), data: d }));
    }
    await aenc.flush(); await venc.flush(); mux.finalize();
    if (window.falha) throw new Error(window.falha);
  }, [sons, DUR, PICO]);
  const b64 = await cod.evaluate(() => { const u = new Uint8Array(mux.target.buffer); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); });
  fs.writeFileSync(saida, Buffer.from(b64, 'base64'));
  console.log(`\r${saida}: ${N} quadros, ${DUR} s, ${(fs.statSync(saida).size / 1e6).toFixed(1)} MB${erros.length ? '\nAVISOS: ' + erros.join(' | ') : ''}`);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
