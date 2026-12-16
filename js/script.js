/* =========================================================
   EDIT YOUR CONTENT HERE (no need to touch the HTML)
   Replace "[Add ...]" placeholders with your real details.
   Screenshots: put files in assets/images and list them in `shots`.
   ========================================================= */
/* ===== SITE SETTINGS: your links and files ===== */
const site = {
  email:    "qaptcruz@tip.edu.ph",
  resume:   "assets/documents/Resume_Cruz, Ana Pauline.pdf",
  photo:    "assets/images/2x2 pic.png",
  linkedin: "https://www.linkedin.com/in/ana-pauline-cruz-4b5094305/",
  github:   ""    // e.g. "https://github.com/your-username"      (button stays hidden until filled)
};
function applyConfig() {
  document.querySelectorAll('[data-email]').forEach(a => { a.href = 'mailto:' + site.email; if (a.classList.contains('mail')) a.textContent = site.email; });
  document.querySelectorAll('[data-resume]').forEach(a => a.href = site.resume);
  document.querySelectorAll('[data-social]').forEach(a => { const u = site[a.dataset.social]; if (u) { a.href = u; a.hidden = false; } });
  if (site.photo) { const i = new Image(); i.src = site.photo; i.alt = 'Portrait of Ana Pauline T. Cruz'; i.onerror = () => i.remove(); document.getElementById('photo').appendChild(i); }
}

const projects = [
  { title:"Taralets!", year:"2026–Present", status:"Ongoing academic project",
    short:"A data-driven travel coordination and intelligent itinerary recommendation system.",
    tech:["Python","PostgreSQL"],
    overview:"An ongoing academic project: a data-driven travel coordination and intelligent itinerary recommendation system.",
    problem:"Planning a trip with a group can mean scattered destination ideas, schedules, and travel details. Travelers also need help finding an itinerary that fits their interests and plans.", solution:"Taralets! brings travel coordination and itinerary recommendations into one data-driven platform. It is currently in development, with Python and PostgreSQL supporting its recommendation and data management work.", shots:["assets/images/TARALETS1.png","assets/images/TARALETS2.png"] },
  { title:"WasteWise", year:"2026", status:"Research project",
    short:"Explored data-driven demand forecasting for sustainable supermarket inventory management.",
    tech:["Data-driven decision-making","Inventory management"],
    overview:"A project that explored data-driven demand forecasting for sustainable supermarket inventory management, with a focus on data-driven decision-making.",
    problem:"Supermarkets need to balance product availability with the cost and waste caused by excess stock. Demand can change, making inventory decisions difficult when they rely only on guesswork.", solution:"WasteWise explored demand forecasting as a way to support more informed supermarket inventory decisions. The research focused on using data to anticipate demand and encourage more sustainable stock management.", shots:["assets/images/WASTEWISE1.png","assets/images/WASTEWISE2.png"] },
  { title:"Fake Arab Shawarma Station Store Management System", year:"2026", status:"Academic project",
    short:"An integrated food business management system built with Python and SQL.",
    tech:["Python","SQL"],
    overview:"An integrated store management system for Fake Arab Shawarma Station, focused on managing business operations and information.",
    problem:"A food business needs a reliable way to keep operational information organized and make day-to-day store management easier.", solution:"The project brings store management tasks together in an integrated system, with Python and SQL used to support the application logic and structured business data.", shots:["assets/images/FakeArab1.png","assets/images/FakeArab2.png"] },
  { title:"SpeakSmart", year:"2026", status:"Mobile app",
    short:"A Flutter-based mobile app for improving pronunciation and learning proper communication.",
    tech:["Flutter","Dart"],
    overview:"A Flutter-based mobile application focused on improving pronunciation and learning proper communication.",
    problem:"Learners who want to improve their pronunciation and communication skills need a convenient way to practice and build confidence.", solution:"SpeakSmart is a Flutter and Dart mobile app centered on pronunciation practice and learning proper communication, making the learning experience accessible from a mobile device.", shots:["assets/images/Speaksmart1.png","assets/images/Speaksmart2.png"] },
  { title:"JBSon Hardware Product Management System with POS", year:"2025", status:"Academic project",
    short:"A system for inventory management and sales transactions.",
    tech:["Python","SQL"],
    overview:"A system developed for inventory management and sales transactions, connecting product management with point-of-sale operations.",
    problem:"Hardware stores need to keep product information and stock organized while processing customer purchases accurately.", solution:"The system combines product and inventory management with point-of-sale transactions, connecting store records and sales workflows in one application.", shots:["assets/images/JBSON1.png","assets/images/JBSON2.png"] }
];

const experience = [
  { role:"President", org:"Junior Philippine Computer Society – T.I.P. Quezon City", years:"2026–2027" },
  { role:"Vice President", org:"Junior Philippine Computer Society – T.I.P. Quezon City", years:"2025–2026" },
  { role:"Social Media Director", org:"T.I.P. Talents Guild", years:"2025–2026" },
  { role:"CS Representative", org:"Junior Philippine Computer Society – T.I.P. Quezon City", years:"2024–2025" },
  { role:"Vice President", org:"Student Council, Sta. Cecilia Parochial School", years:"2019–2020" }
];

const skills = {
  "Programming":["Python","Java"],
  "Data Analytics":["Python-based data analysis","Data interpretation","Demand forecasting"],
  "Web Development":["HTML","CSS","JavaScript"],
  "Mobile Development":["Flutter"],
  "Database Management":["PostgreSQL","Oracle SQL","SQL"],
  "UI/UX & Design":["Figma","Canva","Graphic Design & Layout"],
  "Productivity Tools":["Microsoft Word","Microsoft Excel","Microsoft PowerPoint"],
  "Professional Skills":["Leadership","Teamwork","Communication","Problem-solving","Critical thinking","Time management","Adaptability","Attention to detail"]
};

const certifications = [
  { title:"Oracle Data Platform 2025 Certified Foundations Associate", by:"Oracle", date:"2026", image:"assets/images/ORACLE CERTIFICATE FOUNDATION ASSOCIATE.png" },
  { title:"Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1", by:"Oracle", date:"2026", image:"assets/images/ORACLE AI AGENT CERT.png" },
  { title:"Certificate in Data Analysis with Python", by:"IBM Developer Skills Network / Cognitive Class", date:"March 2026", image:"assets/images/IBM CERTIFICATE.png" }
];
const seminars = [
  { title:"Where Devices Connect: Exploring the World of IOT", by:"T.I.P. Quezon City", date:"2026" },
  { title:"TECHX Summit", by:"T.I.P. Quezon City", date:"2026" },
  { title:"LeadCon", by:"T.I.P. Quezon City", date:"2026" },
  { title:"RENDER3D: A 3D Modeling Workshop for Game Development and Virtual Reality", by:"", date:"2026" },
  { title:"UI/UX Workshop: Introduction to Figma and the Principles of “New” vs. “Old” Design", by:"", date:"2026" },
  { title:"Structuring Your Research: Thesis Writing Seminar on Software Development Using the MVC Pattern", by:"T.I.P. Quezon City", date:"October 22, 2025" },
  { title:"From Code to Confidence: Excelling in Your Thesis Defense", by:"", date:"2025" }
];

/* ===== LEADERSHIP PHOTOS ===== */
const gallery = [
  { src:"assets/images/1.JPG" }, { src:"assets/images/2.JPG" }, { src:"assets/images/3.JPG" },
  { src:"assets/images/4.png" }, { src:"assets/images/5.jpg" }, { src:"assets/images/6.jfif" }
];

/* ================= Code below: no editing needed ================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function render() {
  const A = ['coral','mint','yellow','sky','peach'], C = ['lav','yellow','coral','mint','sky'];
  const col = (arr, i) => `style="--c:var(--${arr[i % arr.length]})"`;
  $('#projectList').innerHTML = projects.map((p, i) => `
    <article class="proj" data-i="${i}" ${col(A, i)}>
      <span class="stk">${esc(p.status)}</span>
      <div class="shot"><div class="bar"><b></b><b></b><b></b></div><div class="view">${p.shots[0] ? `<img src="${esc(p.shots[0])}" alt="Screenshot of ${esc(p.title)}">` : '<span>Project preview ✦</span>'}</div></div>
      <div class="pbody"><span class="meta">${esc(p.year)}</span><h3>${esc(p.title)}</h3><p>${esc(p.short)}</p>
        <span class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</span>
        <button class="more" data-i="${i}">View Details →<span class="sr"> of ${esc(p.title)}</span></button></div></article>`).join('');
  $('#timeline').innerHTML = experience.map((e, i) =>
    `<li class="${i === 0 ? 'feat' : ''}" ${col(C, i)}><span class="yr">${e.years}</span><div class="tcard"><b>${esc(e.role)}</b><span>${esc(e.org)}</span>${i === 0 ? '<br><em class="star">★ Latest role</em>' : ''}</div></li>`).join('');
  const skillGroups = Object.entries(skills);
  const skillColors = ['coral','lav','mint','sky','peach','yellow'];
  $('#skillExplorer').classList.toggle('eight-groups', skillGroups.length === 8);
  $('#skillExplorer').innerHTML = skillGroups.map(([name, items], i) =>
    `<article class="skill-card" style="--skill-color:var(--${skillColors[i % skillColors.length]})"><div class="skill-card-head"><span class="skill-index">${String(i + 1).padStart(2, '0')}</span><h3>${esc(name)}</h3><span class="skill-count">${String(items.length).padStart(2, '0')}</span></div><div class="skill-items">${items.map(item => `<span class="skill-pill">${esc(item)}</span>`).join('')}</div></article>`).join('');
  const gal = a => a.map((c, i) => `<li ${col(C, i + 1)}><div class="prev">${c.image ? `<a href="${esc(c.image)}" target="_blank" rel="noopener"><img src="${esc(c.image)}" alt="Certificate: ${esc(c.title)}"></a>` : '<span>Certificate preview ✦</span>'}</div><b>${esc(c.title)}</b>${c.by ? `<span>${esc(c.by)}</span>` : ''}<time>${esc(c.date)}</time></li>`).join('');
  $('#certList').innerHTML = gal(certifications);
  const T = ['peach','sky','lav','coral','yellow','cream'];
  $('#semList').innerHTML = seminars.map((c, i) => `<li ${col(T, i)}><b>${esc(c.title)}</b>${c.by ? `<span>${esc(c.by)}</span>` : ''}<time>${esc(c.date)}</time></li>`).join('');
  renderGallery();
  $('#year').textContent = new Date().getFullYear();
}

let lbList = [], lbIdx = 0;
function renderGallery() {
  const P = ['peach','sky','mint','lav','yellow','coral'];
  $('#scene').classList.remove('open');
  $('#scene').innerHTML = `<div class="fback"></div>
    <ul class="fan" id="fan" inert>${gallery.map((g, n) => `<li style="--i:${n}"><button class="ph" data-n="${n}" aria-label="Open photo ${n + 1} of ${gallery.length}"><span class="pimg" style="--c:var(--${P[n % 6]})">${g.src ? `<img src="${esc(g.src)}" alt="Photo ${n + 1}" loading="lazy">` : '<span>✦</span>'}</span></button></li>`).join('')}</ul>
    <button class="ffront" id="folderBtn" aria-expanded="false" aria-controls="fan"><span class="flabel">Moments &amp; people</span><span class="fmeta">${gallery.length} photos · tap to open ✦</span></button>`;
  layoutFan();
}
function layoutFan() {
  const sc = $('#scene'), lis = [...sc.querySelectorAll('.fan li')], n = lis.length; if (!n) return;
  const cs = getComputedStyle(sc), v = k => parseFloat(cs.getPropertyValue(k));
  const cw = v('--cw'), ch = v('--ch'), sh1 = v('--sh1');
  const step = n > 1 ? Math.min(cw + 16, (sc.clientWidth - cw - 36) / (n - 1)) : 0;
  lis.forEach((li, i) => {
    const m = i - (n - 1) / 2;
    li.style.setProperty('--ox', `${m * step}px`);
    li.style.setProperty('--oy', `${-(sh1 - 18 - ch - Math.abs(m) * 5)}px`);
    li.style.setProperty('--or', `${m * Math.min(4, 24 / n) + (i % 2 ? 1.5 : -1.5)}deg`);
    li.style.setProperty('--cr', `${(i % 3 - 1) * 4}deg`);
  });
}
function burst(el) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const r = el.getBoundingClientRect(), cols = ['#FF9F9F', '#E8B800', '#9B7FE0', '#4FB88A', '#5BA7D9'];
  for (let k = 0; k < 12; k++) {
    const s = document.createElement('span'); s.className = 'spark'; s.textContent = '✦'; s.setAttribute('aria-hidden', 'true');
    s.style.cssText = `left:${r.left + Math.random() * r.width}px;top:${r.top + Math.random() * 40}px;color:${cols[k % 5]};font-size:${14 + Math.random() * 16}px`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 800);
  }
}
function showPhoto(n) {
  lbIdx = (n + lbList.length) % lbList.length; const g = lbList[lbIdx];
  $('#lbBody').innerHTML = g.src ? `<img src="${esc(g.src)}" alt="Photo ${lbIdx + 1}">` : '<div class="lbph" style="--c:var(--peach)">Your photo here ✦</div>';
  $('#lbCount').textContent = `${lbIdx + 1} / ${lbList.length}`;
}

const val = t => t.startsWith('[') ? `<p class="ph">${esc(t)}</p>` : `<p>${esc(t)}</p>`;
function openProject(i) {
  const p = projects[i];
  $('#modal').style.setProperty('--c', `var(--${['coral','mint','yellow','sky','peach'][i % 5]})`);
  $('#mBody').innerHTML = `
    <p class="meta">${esc(p.year)} · ${esc(p.status)}</p><h2 id="mTitle">${esc(p.title)}</h2>
    <h3>Project overview</h3>${val(p.overview)}
    <h3>Purpose or problem</h3>${val(p.problem)}
    <h3>Solution</h3>${val(p.solution)}
    <h3>Technologies used</h3><p>${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join(' ')}</p>
    <h3>Screenshots</h3><div class="shots">${p.shots.length ? p.shots.map(s => `<img src="${esc(s)}" alt="${esc(p.title)} screenshot" style="width:100%;border-radius:4px">`).join('') : '<div>Screenshot placeholder</div><div>Screenshot placeholder</div>'}</div>`;
  document.body.style.overflow = 'hidden'; $('#modal').showModal();
}

function setup() {
  $('#projectList').addEventListener('click', e => { const b = e.target.closest('.proj'); if (b) openProject(+b.dataset.i); });
  const m = $('#modal');
  $('#mClose').onclick = () => m.close();
  m.addEventListener('click', e => { const r = m.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) m.close(); });
  m.addEventListener('close', () => { document.body.style.overflow = ''; });

  const lb = $('#lightbox');
  $('#scene').addEventListener('click', e => {
    const f = e.target.closest('.ffront');
    if (f) { const on = $('#scene').classList.toggle('open'); f.setAttribute('aria-expanded', on); $('#fan').inert = !on; if (on) burst(f); return; }
    const ph = e.target.closest('.ph');
    if (ph) { lbList = gallery; showPhoto(+ph.dataset.n); document.body.style.overflow = 'hidden'; lb.showModal(); }
  });
  addEventListener('resize', layoutFan);
  $('#lbPrev').onclick = () => showPhoto(lbIdx - 1); $('#lbNext').onclick = () => showPhoto(lbIdx + 1); $('#lbClose').onclick = () => lb.close();
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showPhoto(lbIdx - 1); if (e.key === 'ArrowRight') showPhoto(lbIdx + 1); });
  lb.addEventListener('click', e => { const r = lb.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) lb.close(); });
  lb.addEventListener('close', () => { document.body.style.overflow = ''; });

  const links = $('#links'), btn = $('#menuBtn');
  const toggle = o => { links.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
  btn.onclick = () => toggle(!links.classList.contains('open'));
  links.addEventListener('click', e => { if (e.target.tagName === 'A') toggle(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

  const root = document.documentElement;
  const setTheme = t => { root.dataset.theme = t; $('#themeBtn').setAttribute('aria-pressed', t === 'dark'); };
  try { const t = localStorage.getItem('theme'); if (t) setTheme(t); } catch (e) {}
  $('#themeBtn').onclick = () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  };

  const top = $('#topBtn');
  addEventListener('scroll', () => { top.hidden = scrollY < 600; if (innerHeight + scrollY >= document.body.scrollHeight - 4) setActive('contact'); }, { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

  const ro = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); ro.unobserve(x.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

  const navLinks = [...document.querySelectorAll('.links a')];
  function setActive(id) {
    navLinks.forEach(a => { const on = a.getAttribute('href') === '#' + id; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  }
  const so = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) setActive(x.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => so.observe(s));

  /* sparkle cursor trail (mouse only, off for reduced motion) */
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    let last = 0; const cols = ['#FF9F9F', '#E8B800', '#9B7FE0', '#4FB88A', '#5BA7D9'];
    addEventListener('pointermove', e => {
      const n = Date.now(); if (n - last < 80) return; last = n;
      const s = document.createElement('span'); s.className = 'spark'; s.textContent = '✦'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${cols[n % 5]}`;
      document.body.appendChild(s); setTimeout(() => s.remove(), 800);
    });
  }
}
applyConfig(); render(); setup();
