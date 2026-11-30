const S = [...document.querySelectorAll('.slide')], $ = id => document.getElementById(id);
let i = -1;
const fit = () => document.documentElement.style.setProperty('--k', Math.min(innerWidth / 1280, innerHeight / 720) * .97);
function go(n, volta) {
  n = Math.max(0, Math.min(S.length - 1, n));
  S.forEach((s, k) => { s.classList.toggle('on', k === n); s.classList.toggle('sai', k < n); });
  if (n !== i) S[n].querySelectorAll('.frag').forEach(f => f.classList.toggle('on', !!volta));
  i = n; tanque(); contar(n); $('num').textContent = `${n + 1} / ${S.length}`; $('prog').style.width = `${(n + 1) / S.length * 100}%`;
  history.replaceState(null, '', '#' + (n + 1));
}
const prox = () => { const f = S[i].querySelector('.frag:not(.on)'); f ? (f.classList.add('on'), tanque()) : go(i + 1); };
const ant = () => { const on = [...S[i].querySelectorAll('.frag.on')]; on.length ? (on.pop().classList.remove('on'), tanque()) : go(i - 1, true); };
addEventListener('keydown', e => {
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); prox(); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); ant(); }
  else if (e.key.toLowerCase() === 'o') alterna(); else if (e.key === 'Escape') $('visao').hidden = true;
  else if (e.key === 'Home') go(0); else if (e.key === 'End') go(S.length - 1);
  else if (e.key.toLowerCase() === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
});
$('ant').onclick = ant; $('prox').onclick = prox;
let x0; addEventListener('touchstart', e => x0 = e.touches[0].clientX);
addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) d < 0 ? prox() : ant(); });
addEventListener('resize', fit); fit();
for (let k = 0; k < 16; k++) { const b = document.createElement('span'), t = 24 + Math.random() * 90;
  Object.assign(b.style, { left: Math.random() * 100 + '%', width: t + 'px', height: t + 'px', animationDuration: 14 + Math.random() * 18 + 's', animationDelay: -Math.random() * 30 + 's' });
  $('bolhas').appendChild(b); }
go(Math.max(0, (parseInt(location.hash.slice(1)) || 1) - 1));
document.addEventListener('click', e => { if (e.target.matches('button, select')) e.target.blur(); });

// tanque que clareia conforme as etapas aparecem
function tanque() {
  const sl = S[i]; if (!sl || !sl.hasAttribute('data-tank')) return;
  const ps = [...sl.querySelectorAll('.passo')], p = ps.filter(x => x.classList.contains('on')).length / ps.length;
  sl.style.setProperty('--p', p);
  sl.querySelector('.tq').textContent = p === 0 ? 'Água bruta' : p < .5 ? 'Clarificando…' : p < 1 ? 'Quase pronta…' : 'Água tratada';
}
// números que sobem
function contar(n) {
  S[n].querySelectorAll('.cnt').forEach(el => { const to = +el.dataset.to, d = +el.dataset.d, t0 = performance.now();
    (function f(t) { const k = Math.min(1, (t - t0) / 1400), v = to * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }); if (k < 1) requestAnimationFrame(f); })(t0); });
}
// visão geral
const vis = $('visao'), alterna = () => { vis.hidden = !vis.hidden; };
S.forEach((sl, k) => { const b = document.createElement('button'), t = (sl.querySelector('h1,h2') || {}).textContent || '';
  b.innerHTML = `<span class="orb">${k + 1}</span><span>${t}</span>`; b.onclick = () => { vis.hidden = true; go(k); }; vis.appendChild(b); });
$('vis').onclick = alterna;
// número da parte como marca d'água, parallax e quiz
S.forEach(sl => { const q = sl.querySelector('.quem'), m = q && q.textContent.match(/\d/); if (m) sl.dataset.p = m[0]; });
addEventListener('pointermove', e => { const r = document.documentElement.style; r.setProperty('--mx', (e.clientX / innerWidth - .5) * 2); r.setProperty('--my', (e.clientY / innerHeight - .5) * 2); });
document.querySelectorAll('.quiz .card').forEach(c => c.addEventListener('click', e => {
  const b = e.target.closest('.opc'); if (!b || c.classList.contains('feito')) return;
  c.classList.add('feito'); b.classList.add(b.hasAttribute('data-ok') ? 'certo' : 'errado'); c.querySelector('[data-ok]').classList.add('certo'); }));
