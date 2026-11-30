// Sprites vetoriais em estilo Aero (vidro, gradiente, brilho). Desenhados em torno de (0,0), ~40px.
const lg = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const brilho = (c, x, y, w, h) => { c.fillStyle = 'rgba(255,255,255,.6)'; rr(c, x, y, w, h, w / 2); c.fill(); };
const borda = (c, cor = 'rgba(10,50,80,.45)') => { c.strokeStyle = cor; c.lineWidth = 1.2; c.stroke(); };
const SPR = {
  garrafa(c) { c.fillStyle = lg(c, -20, 20, '#8ee8b0', '#2f9e6b'); rr(c, -9, -6, 18, 27, 6); c.fill(); borda(c); rr(c, -4, -19, 8, 15, 3); c.fill(); borda(c);
    c.fillStyle = '#2b78d4'; rr(c, -5, -24, 10, 5, 2); c.fill(); brilho(c, -6, -3, 4, 18); },
  lata(c) { c.fillStyle = lg(c, -16, 16, '#f7f9fb', '#9aa8b5'); rr(c, -10, -16, 20, 32, 4); c.fill(); borda(c);
    c.fillStyle = '#d9402e'; c.fillRect(-10, -5, 20, 10); brilho(c, -7, -14, 4, 28); },
  galho(c) { c.strokeStyle = '#7a4b24'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-18, 10); c.quadraticCurveTo(0, -8, 18, -12); c.moveTo(-3, 0); c.lineTo(5, 12); c.stroke();
    c.fillStyle = lg(c, -16, 4, '#9be26a', '#3e9a34'); [[-6, -7, -.6], [8, -14, .5]].forEach(([x, y, r]) => { c.beginPath(); c.ellipse(x, y, 8, 4, r, 0, 7); c.fill(); borda(c, 'rgba(20,80,20,.5)'); }); },
  barro(c) { c.fillStyle = lg(c, -14, 18, '#b88455', '#5c3b1e'); c.beginPath(); c.arc(0, 2, 15, 0, 7); c.arc(-11, 8, 9, 0, 7); c.arc(11, 8, 9, 0, 7); c.fill(); borda(c, 'rgba(60,30,10,.5)');
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-4, -5, 5, 3, -.5, 0, 7); c.fill(); },
  pedra(c) { c.fillStyle = lg(c, -14, 16, '#d4dae0', '#68737e'); c.beginPath(); c.moveTo(-16, 10); c.lineTo(-10, -9); c.lineTo(5, -14); c.lineTo(17, -2); c.lineTo(13, 12); c.closePath(); c.fill(); borda(c);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -6); c.lineTo(4, -11); c.stroke(); },
  bacteria(c) { c.strokeStyle = '#4a8a22'; c.lineWidth = 1.5; for (let i = -12; i <= 12; i += 6) { c.beginPath(); c.moveTo(-9, i); c.lineTo(-15, i + 3); c.moveTo(9, i); c.lineTo(15, i + 3); c.stroke(); }
    c.fillStyle = lg(c, -18, 18, '#d0f576', '#5aa02c'); rr(c, -9, -18, 18, 36, 9); c.fill(); borda(c, 'rgba(40,90,20,.6)'); brilho(c, -6, -14, 4, 16); },
  virus(c) { c.strokeStyle = '#b03a2c'; c.lineWidth = 2; for (let a = 0; a < 7; a += Math.PI / 4) { c.beginPath(); c.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); c.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); c.stroke(); c.fillStyle = '#d9402e'; c.beginPath(); c.arc(Math.cos(a) * 19, Math.sin(a) * 19, 2.5, 0, 7); c.fill(); }
    c.fillStyle = lg(c, -12, 12, '#ffc2b8', '#d9402e'); c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); borda(c, 'rgba(120,20,10,.5)'); brilho(c, -7, -9, 5, 9); },
  barril(c) { c.fillStyle = lg(c, -18, 18, '#ffa347', '#bf3f0a'); rr(c, -14, -18, 28, 36, 6); c.fill(); borda(c);
    c.fillStyle = 'rgba(80,20,0,.35)'; c.fillRect(-14, -9, 28, 3); c.fillRect(-14, 7, 28, 3); brilho(c, -10, -15, 4, 30); },
  quimico(c) { c.fillStyle = lg(c, -18, 14, '#ffe36b', '#f2a900'); c.beginPath(); c.moveTo(0, -18); c.lineTo(19, 14); c.lineTo(-19, 14); c.closePath(); c.fill(); c.strokeStyle = '#3a2a00'; c.lineWidth = 2; c.lineJoin = 'round'; c.stroke();
    c.fillStyle = '#3a2a00'; c.font = 'bold 18px "Segoe UI",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 0, 3); }
};
function sprite(c, k, x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); SPR[k](c); c.restore(); }
document.querySelectorAll('canvas.mini').forEach(cv => {
  const ks = cv.dataset.s.split(' '); cv.width = 40 * ks.length; cv.height = 44;
  const c = cv.getContext('2d'); ks.forEach((k, i) => sprite(c, k, 20 + 40 * i, 22, .85));
});
