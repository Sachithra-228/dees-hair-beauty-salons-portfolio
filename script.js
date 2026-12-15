// Dee's Hair & Beauty Salons: concept website built by SYNCODE.
// Plain JavaScript, no build step. Booking never sends anything itself: it prepares a message and opens WhatsApp for the visitor to send.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const img = n => `assets/img/${n}.jpg`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- data ---------- */
  // Numbers are the booking numbers from the salon's own Instagram posts, in international format without the plus sign.
  const branches = [
    { id: 'colombo7', name: 'Colombo 07', phone: '94776607607', show: '077 660 7607' },
    { id: 'pelawatta', name: 'Pelawatta', phone: '94775567567', show: '077 556 7567' },
    { id: 'piliyandala', name: 'Piliyandala', phone: '94740155855', show: '074 015 5855' },
    { id: 'thalawathugoda', name: 'Thalawathugoda', phone: '94703877877', show: '070 387 7877' },
    { id: 'biyagama', name: 'Biyagama', phone: '94719937775', show: '071 993 7775' }
  ];
  const services = [
    { id: 'colour', name: 'Hair Colour', text: 'Fresh shades and a flawless glow, from soft tones to bold colour.', pic: 'colour-long' },
    { id: 'treat', name: 'Hair Treatments', text: 'Keratin, rebonding, Hair Botox and Nano Plasty for smoother, shinier, more manageable hair.', pic: 'hair-glow' },
    { id: 'cut', name: 'Cut & Styling', text: 'Haircuts, blow dries and finishing touches for every occasion.', pic: 'blowdry' },
    { id: 'makeup', name: 'Makeup & Bridal Dressing', text: 'Camera ready makeup and bridal dressing by Dilukshi Narangoda and the team.', pic: 'makeup-saree' },
    { id: 'facial', name: 'Sothys Hydra Facial', text: 'Instantly plumper, smoother, refreshed looking skin with Sothys Paris, for women and men.', pic: 'facial-led' },
    { id: 'body', name: 'Body Scrub & Massage', text: 'A relaxing LYCON body scrub and massage to leave you feeling refreshed and glowing.', pic: 'body-care' },
    { id: 'nails', name: 'Gel Nails & Nail Art', text: 'Gel nails and nail art, from classic colours to creative designs.', pic: null }
  ];

  /* ---------- loader: cutting the ribbon ---------- */
  const loader = $('#loader'), scissors = $('#scissors');
  const t0 = performance.now(), dur = calm ? 150 : 2300;
  let loaded = false;
  addEventListener('load', () => { loaded = true; });
  setTimeout(() => { loaded = true; }, 5000);
  const words = ['Preparing your chair', 'Warming the lights', 'Laying out the tools', 'Almost ready'];
  (function tick(now = performance.now()) {
    const t = clamp((now - t0) / dur, 0, 1);
    const pct = Math.round(t * (loaded ? 100 : 92));
    loader.style.setProperty('--p', pct + '%');
    $('#loadPct').textContent = pct;
    $('#loadWord').textContent = words[Math.min(3, Math.floor(t * 4))];
    scissors.classList.toggle('snip', Math.floor(now / 110) % 2 === 0);
    if (t < 1 || !loaded) return requestAnimationFrame(tick);
    scissors.classList.add('snip');
    setTimeout(() => { loader.classList.add('done'); document.body.classList.remove('loading'); }, calm ? 0 : 250);
    setTimeout(() => { loader.hidden = true; }, calm ? 50 : 1900);
  })();

  /* ---------- menu ---------- */
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const setMenu = o => { nav.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- hero: the mirror ---------- */
  const mirror = $('#mirror'), bulbs = $('#bulbs');
  function lightBulbs() {
    const W = mirror.clientWidth, H = mirror.clientHeight, inset = 13, r = W / 2 - inset;
    const pts = [];
    // arch: a half circle on top, straight sides, flat bottom
    const arcN = 15, sideN = 5, botN = 7, cy = W / 2;
    for (let i = 0; i <= arcN; i++) { const a = Math.PI + Math.PI * i / arcN; pts.push([W / 2 + r * Math.cos(a), cy + r * Math.sin(a)]); }
    for (let i = 1; i <= sideN; i++) pts.push([W - inset, cy + (H - inset - cy) * i / (sideN + 1)]);
    for (let i = 0; i <= botN; i++) pts.push([W - inset - (W - 2 * inset) * i / botN, H - inset]);
    for (let i = sideN; i >= 1; i--) pts.push([inset, cy + (H - inset - cy) * i / (sideN + 1)]);
    bulbs.innerHTML = pts.map(([x, y], i) => `<i style="left:${x}px;top:${y}px;animation-delay:${(i % 6) * .35}s"></i>`).join('');
  }
  lightBulbs(); addEventListener('resize', lightBulbs);

  const looks = [
    ['makeup-red', 'A model with a sleek ponytail and glowing makeup against a deep red wall', 'Makeup by Dilukshi Narangoda'],
    ['makeup-saree', 'A model in a cream saree with a golden necklace, eyes closed', 'Makeup by Dilukshi Narangoda'],
    ['colour-long', 'A woman with long, wavy, deep burgundy hair', 'Fresh hair colour at Dee\'s'],
    ['makeup-sofa', 'A model in a cream saree seated on a dark leather sofa', 'Makeup by Dilukshi Narangoda']
  ];
  let look = 0;
  $('#mirrorBtn').addEventListener('click', () => {
    look = (look + 1) % looks.length;
    const pic = $('#mirrorImg');
    pic.src = img(looks[look][0]); pic.alt = looks[look][1];
    $('#mirrorNote').textContent = looks[look][2];
    pic.classList.remove('swap'); void pic.offsetWidth; pic.classList.add('swap');
    burst(.5, .5, 26);
  });
  // sparkles
  const cv = $('#sparkle'), cx = cv.getContext('2d');
  let stars = [], cw = 0, ch = 0;
  function sizeCv() { const r = cv.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1); cw = r.width; ch = r.height; cv.width = cw * d; cv.height = ch * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  sizeCv(); addEventListener('resize', sizeCv);
  function burst(fx, fy, n) { for (let i = 0; i < n; i++) stars.push({ x: fx * cw, y: fy * ch, vx: (Math.random() - .5) * 3.2, vy: (Math.random() - .5) * 3.2 - .4, life: 1, s: 3 + Math.random() * 7, hue: Math.random() < .5 ? 42 : 350 }); }
  const glass = $('.glass');
  let lastStar = 0;
  glass.addEventListener('pointermove', e => {
    const now = performance.now(); if (now - lastStar < 40) return; lastStar = now;
    const r = glass.getBoundingClientRect(); burst((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, 2);
  });
  function star(x, y, s, a, hue) {
    cx.save(); cx.translate(x, y); cx.globalAlpha = a; cx.fillStyle = `hsl(${hue} 90% 80%)`;
    cx.beginPath();
    for (let i = 0; i < 8; i++) { const rr = i % 2 ? s * .22 : s; const ang = i * Math.PI / 4; cx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
    cx.closePath(); cx.fill(); cx.restore();
  }
  (function loop() {
    cx.clearRect(0, 0, cw, ch);
    if (!calm && Math.random() < .05) burst(Math.random(), Math.random() * .8, 1);
    stars = stars.filter(s => s.life > 0);
    stars.forEach(s => { s.x += s.vx; s.y += s.vy; s.vy += .02; s.life -= .018; star(s.x, s.y, s.s * s.life, s.life, s.hue); });
    requestAnimationFrame(loop);
  })();

  const mq = $('#marquee'); mq.innerHTML += mq.innerHTML;

  /* ---------- services menu ---------- */
  const list = $('#svcList');
  list.innerHTML = services.map((s, i) => `
    <li>
      <button class="svc-btn" aria-expanded="false" aria-controls="sp${i}" data-i="${i}">
        <span class="n">0${i + 1}</span><span class="name">${s.name}</span><span class="plus" aria-hidden="true">+</span>
      </button>
      <div class="svc-panel" id="sp${i}"><div><div class="svc-inner">
        ${s.pic ? `<img src="${img(s.pic)}" alt="" loading="lazy">` : `<div class="nailswatch" style="width:140px;aspect-ratio:4/5;border-radius:80px 80px 8px 8px;display:none">Nails</div>`}
        <p>${s.text}</p>
        <button class="btn small" data-book="${s.id}">Book this</button>
      </div></div></div>
    </li>`).join('');
  list.addEventListener('click', e => {
    const bookBtn = e.target.closest('[data-book]');
    if (bookBtn) { pickService(bookBtn.dataset.book); $('#book').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); return; }
    const b = e.target.closest('.svc-btn'); if (!b) return;
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('.svc-btn', list).forEach(x => { x.setAttribute('aria-expanded', 'false'); x.nextElementSibling.classList.remove('open'); });
    if (!open) { b.setAttribute('aria-expanded', 'true'); b.nextElementSibling.classList.add('open'); }
  });
  // floating preview that follows the pointer (desktop only)
  const peek = $('#peek'), peekImg = $('img', peek);
  if (fine && !calm) {
    let px = 0, py = 0, tx = 0, ty = 0, active = false;
    list.addEventListener('pointermove', e => { tx = e.clientX + 30; ty = e.clientY - 140; });
    list.addEventListener('pointerover', e => {
      const b = e.target.closest('.svc-btn'); if (!b) return;
      const s = services[b.dataset.i];
      if (!s.pic) { peek.classList.remove('on'); return; }
      peekImg.src = img(s.pic); peek.classList.add('on'); active = true;
    });
    list.addEventListener('pointerleave', () => { peek.classList.remove('on'); active = false; });
    (function follow() {
      px += (tx - px) * .16; py += (ty - py) * .16;
      peek.style.transform = `translate(${px}px, ${py}px) rotate(${(tx - px) * .05}deg)`;
      requestAnimationFrame(follow);
    })();
  }

  /* ---------- the fan of looks ---------- */
  const fanPics = [
    ['makeup-red', 'Makeup by Dilukshi Narangoda'], ['colour-long', 'Hair colour'], ['makeup-saree', 'Makeup by Dilukshi Narangoda'],
    ['hair-glow', 'Hair treatment'], ['makeup-sofa', 'Makeup by Dilukshi Narangoda'], ['facial-seated', 'Sothys Hydra Facial'],
    ['colour-sit', 'Hair colour'], ['makeup-lamp', 'Makeup by Dilukshi Narangoda'], ['makeup-ponytail', 'Makeup by Dilukshi Narangoda']
  ];
  const fan = $('#fan');
  fan.innerHTML = fanPics.map(([n, c], i) => `<button class="fan-card" style="--i:${i}" data-f="${i}" aria-label="Open photo: ${c}"><img src="${img(n)}" alt="${c}" loading="lazy"><span>${c}</span></button>`).join('');
  const narrowMq = matchMedia('(max-width: 980px)');
  function setSpread(v) { fan.style.setProperty('--spread', v.toFixed(3)); }
  setSpread(.25);
  fan.addEventListener('pointermove', e => {
    if (narrowMq.matches) return;
    const r = fan.getBoundingClientRect();
    setSpread(clamp((e.clientX - r.left) / r.width, 0, 1) * 1);
  });
  fan.addEventListener('pointerleave', () => { if (!narrowMq.matches) setSpread(.25); });
  $('#fanSub').textContent = narrowMq.matches ? 'Swipe along the fan. Tap a card to see it big.' : $('#fanSub').textContent;

  /* ---------- reels + viewer ---------- */
  const reels = [
    { code: 'Dg2TrbGCcLi', cover: 'reel-hydra', title: 'Sothys Hydra Facial', sub: '511 likes' },
    { code: 'Dg7dRI8jQTw', cover: 'reel-botox', title: 'Hair Botox Treatment', sub: 'Smooth, silky, frizz free' },
    { code: 'Dg44efjFFoV', cover: 'reel-nano', title: 'Nano Plasty Treatment', sub: 'Softer, shinier hair' },
    { code: 'DgulTmrCeyh', cover: 'reel-facial', title: 'Hydra Facial for men', sub: 'Skincare for him' }
  ];
  const row = $('#reelRow');
  row.innerHTML = reels.map((r, i) => `<button class="reel reveal" data-reel="${i}" aria-label="Play reel: ${r.title}"><img src="${img(r.cover)}" alt="" loading="lazy"><span class="play" aria-hidden="true">▶</span><span class="meta"><b>${r.title}</b><span>${r.sub}</span></span></button>`).join('');

  const modal = $('#modal'), box = $('#modalBox');
  let items = [], idx = 0, opener = null;
  function render() {
    const it = items[idx];
    box.innerHTML = it.type === 'img' ? `<img src="${img(it.src)}" alt="${it.cap}"><p>${it.cap}</p>` : `<iframe src="https://www.instagram.com/reel/${it.code}/embed/" title="${it.cap}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  }
  function openViewer(list, i, from) {
    items = list; idx = i; opener = from; render();
    modal.classList.toggle('single', list.length < 2);
    modal.hidden = false; document.body.classList.add('locked'); $('.close', modal).focus();
  }
  function closeViewer() {
    if (modal.hidden) return;
    modal.hidden = true; box.innerHTML = ''; document.body.classList.remove('locked');
    if (opener) opener.focus({ preventScroll: true });
  }
  const step = d => { idx = (idx + d + items.length) % items.length; render(); };
  fan.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) openViewer(fanPics.map(([n, c]) => ({ type: 'img', src: n, cap: c })), +b.dataset.f, b); });
  row.addEventListener('click', e => { const b = e.target.closest('[data-reel]'); if (b) openViewer(reels.map(r => ({ type: 'reel', code: r.code, cap: r.title })), +b.dataset.reel, b); });
  $('#mPrev').addEventListener('click', () => step(-1)); $('#mNext').addEventListener('click', () => step(1));
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeViewer(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeViewer(); setMenu(false); }
    if (!modal.hidden && items.length > 1 && e.key === 'ArrowLeft') step(-1);
    if (!modal.hidden && items.length > 1 && e.key === 'ArrowRight') step(1);
  });

  /* ---------- booking ---------- */
  // Branch "chairs": picking one fills the slip and decides which WhatsApp / phone number the booking goes to.
  const chairIcon = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 6h16v14H12z"/><path d="M9 20h22l-2 8H11z"/><path d="M20 28v6M13 36h14"/></svg>';
  const chairs = $('#chairs'), chips = $('#svcChips');
  chairs.innerHTML = branches.map(b => `<button type="button" class="chair" role="radio" aria-checked="false" data-b="${b.id}">${chairIcon}<b>${b.name}</b><small>${b.show}</small></button>`).join('');
  chips.innerHTML = services.map(s => `<button type="button" class="chip" role="radio" aria-checked="false" data-s="${s.id}">${s.name}</button>`).join('');
  const state = { branch: null, service: null };
  const fDate = $('#fDate'), fTime = $('#fTime'), fName = $('#fName'), fNote = $('#fNote');
  const today = new Date(); const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  fDate.min = iso(today);

  const setText = (id, text, empty) => {
    const el = $(id); if (el.textContent === text) return;
    el.textContent = text; el.classList.toggle('empty', !!empty);
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  };
  const niceDate = v => v ? new Date(v + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const niceTime = v => { if (!v) return ''; const [h, m] = v.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
  const branchOf = () => branches.find(b => b.id === state.branch);
  const serviceOf = () => services.find(s => s.id === state.service);

  function refresh() {
    const b = branchOf(), s = serviceOf();
    setText('#sBranch', b ? b.name : 'Choose a branch', !b);
    setText('#sService', s ? s.name : 'Choose a service', !s);
    setText('#sDate', niceDate(fDate.value) || '—', !fDate.value);
    setText('#sTime', niceTime(fTime.value) || '—', !fTime.value);
    setText('#sName', fName.value.trim() || '—', !fName.value.trim());
    const call = $('#callBtn');
    if (b) { call.href = `tel:+${b.phone}`; call.textContent = `Call ${b.name}`; call.removeAttribute('aria-disabled'); }
    else { call.href = '#book'; call.textContent = 'Call this branch'; call.setAttribute('aria-disabled', 'true'); }
    $$('.chair', chairs).forEach(c => c.setAttribute('aria-checked', c.dataset.b === state.branch));
    $$('.chip', chips).forEach(c => c.setAttribute('aria-checked', c.dataset.s === state.service));
  }
  function pickService(id) { state.service = id; refresh(); }
  chairs.addEventListener('click', e => { const c = e.target.closest('[data-b]'); if (c) { state.branch = c.dataset.b; refresh(); } });
  chips.addEventListener('click', e => { const c = e.target.closest('[data-s]'); if (c) pickService(c.dataset.s); });
  $('#quickTimes').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { fTime.value = b.dataset.t; refresh(); } });
  [fDate, fTime, fName, fNote].forEach(el => el.addEventListener('input', refresh));
  refresh();

  const err = $('#formError');
  function buildLink() {
    const b = branchOf(), s = serviceOf();
    const lines = [`Hello Dee's Hair & Beauty Salons, ${b.name}!`, `I'd like to book an appointment.`, '', `Service: ${s.name}`, `Preferred date: ${niceDate(fDate.value)}`, `Preferred time: ${niceTime(fTime.value)}`, `Name: ${fName.value.trim()}`];
    if (fNote.value.trim()) lines.push(`Note: ${fNote.value.trim()}`);
    lines.push('', 'Please confirm if this time is available. Thank you!');
    return `https://wa.me/${b.phone}?text=${encodeURIComponent(lines.join('\n'))}`;
  }
  $('#booker').addEventListener('submit', e => {
    e.preventDefault();
    const missing = [];
    if (!state.branch) missing.push('a branch');
    if (!state.service) missing.push('a service');
    if (!fDate.value) missing.push('a date');
    else if (fDate.value < fDate.min) missing.push('a date from today onwards');
    if (!fTime.value) missing.push('a time');
    if (!fName.value.trim()) missing.push('your name');
    if (missing.length) {
      err.hidden = false; err.textContent = `Please choose ${missing.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`;
      return;
    }
    err.hidden = true;
    const url = buildLink();
    $('#sendBtn').dataset.href = url;
    window.open(url, '_blank', 'noopener');
  });

  /* ---------- careers (CVs go to the salon's own WhatsApp numbers) ---------- */
  const cvText = encodeURIComponent("Hello Dee's Hair & Beauty Salons, I'd like to apply for a position. I'm sending my CV here.");
  $('#cv1').href = `https://wa.me/94776607607?text=${cvText}`;
  $('#cv2').href = `https://wa.me/94740155855?text=${cvText}`;
  $$('#cv1, #cv2').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- reveal on scroll + counters ---------- */
  function count(el) {
    const target = +el.dataset.count, dec = +(el.dataset.dec || 0), suffix = el.dataset.suffix || '';
    const fmt = v => (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suffix;
    if (calm) { el.textContent = fmt(target); return; }
    const s = performance.now();
    (function stepAnim(now = s) {
      const t = Math.min(1, (now - s) / 1400);
      el.textContent = fmt(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(stepAnim);
    })();
  }
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    $$('[data-count]', en.target).forEach(count);
    io.unobserve(en.target);
  }), { threshold: .12 });
  $$('.reveal, .facts').forEach(el => io.observe(el));
})();
