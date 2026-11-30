// Música de fundo: tema gerado no navegador (Web Audio), arquivo do computador ou link de áudio.
const mus = { modo: 'aero', tocando: false, vol: .5, ctx: null, arq: new Audio(), i: 0 };
mus.arq.loop = true; mus.arq.volume = mus.vol;
const ACORDES = [[261.63, 329.63, 392, 587.33], [220, 261.63, 329.63, 493.88], [174.61, 220, 261.63, 392], [196, 246.94, 293.66, 440]];
const PENTA = [523.25, 659.25, 783.99, 880, 1174.66];
const $m = id => document.getElementById(id);
const msg = t => $m('musMsg').textContent = t;

function aeroIniciar() {
  const c = mus.ctx = new (window.AudioContext || window.webkitAudioContext)();
  mus.mestre = c.createGain(); mus.mestre.gain.value = mus.vol * .6; mus.mestre.connect(c.destination);
  mus.eco = c.createDelay(); mus.eco.delayTime.value = .32;
  const fb = c.createGain(); fb.gain.value = .35; mus.eco.connect(fb); fb.connect(mus.eco); mus.eco.connect(mus.mestre);
  mus.tA = mus.tB = c.currentTime + .1;
  setInterval(agendar, 200); agendar();
}
function acorde(t) {
  const c = mus.ctx, f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400; f.connect(mus.mestre);
  ACORDES[mus.i++ % 4].forEach((hz, k) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = k % 2 ? 'sine' : 'triangle'; o.frequency.value = hz; o.detune.value = (k - 1.5) * 4;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + 2); g.gain.linearRampToValueAtTime(0, t + 6.5);
    o.connect(g); g.connect(f); o.start(t); o.stop(t + 6.6);
  });
}
function bolha(t) {
  const c = mus.ctx, o = c.createOscillator(), g = c.createGain(), hz = PENTA[Math.floor(Math.random() * PENTA.length)];
  o.type = 'sine'; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 1.25, t + .12);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .5);
  o.connect(g); g.connect(mus.mestre); g.connect(mus.eco); o.start(t); o.stop(t + .6);
}
function agendar() {
  const c = mus.ctx;
  while (mus.tA < c.currentTime + .6) { acorde(mus.tA); mus.tA += 6; }
  while (mus.tB < c.currentTime + .6) { bolha(mus.tB); mus.tB += 1.1 + Math.random() * 2.4; }
}
function ui() { $m('tocar').textContent = mus.tocando ? 'Pausar' : 'Tocar'; $m('mus').classList.toggle('on', mus.tocando); }
function tocar() {
  if (mus.modo === 'aero') { mus.ctx ? mus.ctx.resume() : aeroIniciar(); }
  else if (!mus.arq.src) return msg('Escolha um arquivo ou cole um link primeiro.');
  else mus.arq.play().catch(() => { mus.tocando = false; ui(); msg('Não foi possível tocar esse áudio.'); });
  mus.tocando = true; ui(); msg('Atalho: M liga e desliga.');
}
function pausar() { mus.ctx && mus.ctx.suspend(); mus.arq.pause(); mus.tocando = false; ui(); }

$m('mus').onclick = () => $m('musica').classList.toggle('aberto');
$m('tocar').onclick = () => mus.tocando ? pausar() : tocar();
$m('vol').oninput = e => { mus.vol = +e.target.value; mus.arq.volume = mus.vol; if (mus.mestre) mus.mestre.gain.value = mus.vol * .6; };
$m('fonte').onchange = e => {
  const estava = mus.tocando; pausar(); mus.modo = e.target.value === 'aero' ? 'aero' : 'arq';
  $m('boxArq').hidden = e.target.value !== 'arquivo'; $m('url').hidden = e.target.value !== 'link';
  if (estava && (mus.modo === 'aero' || mus.arq.src)) tocar();
};
$m('arq').onchange = e => { const f = e.target.files[0]; if (!f) return; mus.arq.src = URL.createObjectURL(f); $m('nomeArq').textContent = f.name; tocar(); };
$m('url').onchange = e => { const u = e.target.value.trim(); if (u) { mus.arq.src = u; tocar(); } };
mus.arq.onerror = () => { mus.tocando = false; ui(); msg('Não foi possível carregar esse áudio.'); };
addEventListener('keydown', e => { if (!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.key.toLowerCase() === 'm') mus.tocando ? pausar() : tocar(); });
