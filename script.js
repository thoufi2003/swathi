'use strict';
/* ============ EDIT HERE ============ */
const PASSCODE = '2212'; // DDMM of Swathi's birthday (a playful lock, not real security)

// 18 GIFTS: change the title and message of each gift here. Order = gift number.
const GIFTS = [
  ['Surprise Gift', 'Baggy pant 💗'], ['Surprise Gift', 'Beer (non-alcoholic)💗'],
  ['Surprise Gift', 'Short Kurti 💗'], ['Surprise Gift', 'Tote Bag 💗'],
  ['Surprise Gift', 'Slippers💗'], ['Surprise Gift', 'Wodden comb 💗'],
  ['Surprise Gift', 'Mobile case 💗'], ['Surprise Gift', 'cup 💗'],
  ['Surprise Gift', 'Purse 💗'], ['Surprise Gift', 'Face mask💗'],
  ['Surprise Gift', 'Water Bottle 💗'], ['Surprise Gift', 'Eye Mask 💗'],
  ['Surprise Gift', 'Polaroid pictures 💗'], ['Surprise Gift', 'Oil massager 💗'],
  ['Surprise Gift', 'lays bouquet💗'], ['Surprise Gift', 'Ferro rocher 💗'],
  ['Surprise Gift', 'Panda and keyChain 💗'], ['Surprise Gift', 'Another short kurti 💗']
];
// PHOTOS: put your images in assets/images/ with these names (or change the names/captions).
const PHOTOS = [['photo-01.jpg','My favourite people.'],['photo-02.jpg','Little moments, big memories.'],['photo-03.jpg','Three hearts, one family.'],['photo-04.jpg','My forever girls.'],['photo-05.jpg','Crazy memories, endless love.'],['photo-06.jpg','Growing together.'],['photo-07.jpg','Forever my people.'],['photo-08.jpg','Always us. 💗']];
const WISHES = ['May every day bring you a reason to smile 💗','May your dreams grow bigger and brighter 🌟','May you always feel loved and never alone 🫶','May your 18th year be your sweetest yet 🎂'];
const FOODS = [['🥚','Egg Puffs','One egg puff is never enough when Swathi is around! 😂'],['🍗','Biriyani','Biriyani is not just food. It’s an emotion!'],['🍟','Loaded Fries','Keep calm and give Swathi her loaded fries!'],['🍚','Chicken Rice','Sweet girl, sensitive heart, unlimited snack cravings! 💗'],['🥔','Lays','Open one packet and watch it vanish 😋'],['🌽','Kurkure','Crunch, crunch, happy Swathi! 😄']];
/* ================================== */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* floating hearts */
if (!RM) { const h = $('#hearts'); for (let i = 0; i < 14; i++) { const e = document.createElement('i'); e.textContent = ['💗','💖','🌸','⭐'][i % 4]; e.style.cssText = `left:${Math.random()*100}%;font-size:${14+Math.random()*20}px;animation-duration:${9+Math.random()*10}s;animation-delay:-${Math.random()*12}s`; h.appendChild(e); } }

/* confetti */
const cv = $('#fx'), cx = cv.getContext('2d'); let ps = [], raf = 0;
const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
function burst(x = cv.width / 2, y = cv.height * .4, n = 110) {
  if (RM) return; const c = ['#e0457b','#ffb300','#ff8fb8','#7fd1c7','#9c8cff'];
  for (let i = 0; i < n; i++) ps.push({ x, y, vx: (Math.random()-.5)*14, vy: -Math.random()*12-2, s: 5+Math.random()*6, c: c[i%5], r: Math.random()*6, l: 150 });
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height); ps = ps.filter(p => p.l > 0);
  ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .33; p.vx *= .99; p.r += .2; p.l--; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.min(1, p.l/40); cx.fillRect(-p.s/2, -p.s/2, p.s, p.s*.6); cx.restore(); });
  raf = ps.length ? requestAnimationFrame(tick) : 0;
}

/* scroll reveal */
$$('.stag').forEach(p => [...p.children].forEach((c, i) => { c.classList.add('rv'); c.style.transitionDelay = i * .18 + 's'; }));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(e => io.observe(e));

/* passcode */
let ent = ''; const slots = $$('#slots i');
const drawSlots = () => { slots.forEach((s, i) => s.textContent = ent[i] ? '●' : ''); $('#unlock').classList.toggle('ready', ent.length === 4); };
['1','2','3','4','5','6','7','8','9','','0','✕'].forEach(k => {
  const b = document.createElement('button'); b.textContent = k; b.type = 'button'; if (!k) b.style.visibility = 'hidden';
  b.addEventListener('click', () => { if (k === '✕') ent = ent.slice(0, -1); else if (ent.length < 4) ent += k; drawSlots(); });
  $('#pad').appendChild(b);
});
$('#unlock').addEventListener('click', () => {
  if (ent === PASSCODE) { $('#lock').classList.add('gone'); document.body.classList.remove('locked'); burst(); setTimeout(() => burst(), 500); music(true); }
  else { const s = $('#slots'); s.classList.add('bad'); $('#hint').textContent = ent.length < 4 ? 'Enter all 4 digits 💗' : 'Not quite! Try her birthday: date then month 💗'; setTimeout(() => { s.classList.remove('bad'); ent = ''; drawSlots(); }, 450); }
});

/* nav */
$('#menu').addEventListener('click', () => { const o = $('#links').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', o); });
$$('#links a').forEach(a => a.addEventListener('click', () => { $('#links').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); }));
$('#party').addEventListener('click', e => { burst(e.clientX, e.clientY, 150); $('#balloons').scrollIntoView(); });
$('#again').addEventListener('click', () => { burst(); setTimeout(burst, 400); });

/* balloons */
let popped = 0;
['#7fb2ff','#ff9ec4','#7fe0a8','#a98bff'].forEach((c, i) => {
  const b = document.createElement('button'); b.className = 'bl'; b.style.setProperty('--c', c); b.setAttribute('aria-label', 'Balloon ' + (i + 1));
  b.addEventListener('click', e => { b.classList.add('pop'); burst(e.clientX, e.clientY, 40); popped++; $('#wishline').textContent = WISHES[i]; $('#bcount').textContent = `Tap all 4 · ${popped}/4 popped`; if (popped === 4) setTimeout(() => $('#bfinal').classList.add('show'), 900); });
  $('#bls').appendChild(b);
});

/* candle */
$('#blow').addEventListener('click', () => { $('#cakebox').classList.add('off'); $('#cakemsg').classList.remove('hid'); $('#cakemsg').classList.add('show'); $('#blow').disabled = true; burst(); });

/* gallery + lightbox */
PHOTOS.forEach(([f, cap], i) => {
  const fig = document.createElement('figure'); fig.className = 'pol'; fig.style.setProperty('--r', [-4, 3, -2, 4, -3, 2, -5, 3][i % 8] + 'deg');
  const ph = document.createElement('button'); ph.className = 'ph'; ph.type = 'button'; ph.setAttribute('aria-label', 'Open photo: ' + cap);
  const img = new Image(); img.alt = cap; img.loading = 'lazy'; img.src = 'assets/images/' + f;
  img.onerror = () => { img.remove(); ph.innerHTML = '<span>📷<br>' + f + '</span>'; };
  ph.appendChild(img); const fc = document.createElement('figcaption'); fc.textContent = cap; fig.append(ph, fc);
  ph.addEventListener('click', () => { const c = $('#lbc'); c.innerHTML = ''; const im = ph.querySelector('img'); if (im) { const n = new Image(); n.src = im.src; n.alt = cap; c.appendChild(n); } else { c.innerHTML = '<div class="ph" style="cursor:default"><span>📷 ' + f + '<br>Add this photo to assets/images/</span></div>'; } const p = document.createElement('p'); p.textContent = cap; c.appendChild(p); $('#lb').classList.add('on'); });
  $('#gal').appendChild(fig);
});
const closeLb = () => $('#lb').classList.remove('on');
$('#lbx').addEventListener('click', closeLb); $('#lb').addEventListener('click', e => { if (e.target.id === 'lb') closeLb(); }); addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

/* foods */
FOODS.forEach(([e, t, q]) => { const d = document.createElement('div'); d.className = 'food'; d.innerHTML = `<div class="e">${e}</div><h3>${t}</h3><p>${q}</p>`; $('#foods').appendChild(d); });

/* 18 gifts */
GIFTS.forEach(([t, m], i) => {
  const n = String(i + 1).padStart(2, '0'), b = document.createElement('button'); b.className = 'g'; b.innerHTML = `<b>${n}</b>🎁`; b.setAttribute('aria-label', 'Open gift ' + n);
  b.addEventListener('click', e => { b.classList.add('open'); b.lastChild.textContent = '🎉'; $('#giftmsg').innerHTML = `<div><b>Gift ${n} — ${t}</b><br>${m}</div>`; burst(e.clientX, e.clientY, 50); });
  $('#giftgrid').appendChild(b);
});

/* envelope */
$('#env').addEventListener('click', () => { $('#env').classList.add('open'); $('#theletter').classList.add('open'); $('#lhint').textContent = 'A letter just for you 💌'; burst(innerWidth / 2, innerHeight * .5, 50); });

/* background music */
const bgmusic = $('#bgmusic');
let on = false;
function updateMusicButton() {
  $('#snd').textContent = on ? '🔊' : '🔇';
  $('#snd').setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on');
}
function music(force) {
  const shouldPlay = typeof force === 'boolean' ? force : bgmusic.paused;
  if (!shouldPlay) {
    bgmusic.pause();
    on = false;
    updateMusicButton();
    return;
  }
  bgmusic.play().then(() => {
    on = true;
    updateMusicButton();
  }).catch(() => {
    on = false;
    updateMusicButton();
  });
}
$('#snd').addEventListener('click', () => music());
