// ═══════════ English Go ═══════════
const WA = '5492604345465'; // Paula Girod
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ── WhatsApp (delegado)
const waOpen = txt => window.open(`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`,'_blank');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wa]');
  if(!b) return;
  e.preventDefault();
  waOpen(b.dataset.wa || 'Hola Paula! Quiero info sobre los cursos.');
});

// ── Nav scroll + mobile
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), {passive:true});
const navToggle = $('#navToggle'), navLinks = $('#navLinks');
navToggle.addEventListener('click', () => {
  const o = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', o);
  navToggle.setAttribute('aria-expanded', o);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open'); navToggle.classList.remove('open'); navToggle.setAttribute('aria-expanded','false');
}));

// ── Hero palabra por palabra
(function(){
  const h = $('#heroTitle'); if(!h) return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  h.innerHTML = h.textContent.trim().split(' ').map((w,i)=>
    `<span class="word" style="animation-delay:${.2+i*.08}s">${w}</span>`).join(' ');
})();

// ── CURSOS
const CURSOS = [
  {cat:'Viajes', ico:'✈️', nombre:'Inglés para tus Viajes', tags:['Intensivo · 1 mes','Online/Presencial'],
   desc:'Desenvolvete en aeropuertos, hoteles, restaurantes y cualquier situación de viaje con confianza.',
   wa:'Hola Paula! Me interesa el curso "Inglés para tus Viajes".'},
  {cat:'Exámenes', ico:'🎓', nombre:'Exámenes Internacionales', tags:['IELTS · TOEFL · Cambridge','Estrategias'],
   desc:'Preparate con exámenes reales, estrategias y técnicas para alcanzar tu puntaje objetivo.',
   wa:'Hola Paula! Quiero preparar un examen internacional (IELTS/TOEFL/Cambridge).'},
  {cat:'Exámenes', ico:'🏛️', nombre:'Certificado Nación — UTN', tags:['Examen oficial UTN','Nivelación'],
   desc:'Capacitación específica para rendir el examen oficial de la Universidad Tecnológica Nacional.',
   wa:'Hola Paula! Me interesa la preparación del Certificado Nación — UTN.'},
  {cat:'General', ico:'📗', nombre:'Inglés Básico', tags:['3 meses','Desde cero'],
   desc:'Aprendé desde cero: hablar de temas básicos, formar oraciones y perder el miedo a hablar.',
   wa:'Hola Paula! Quiero arrancar con el curso de Inglés Básico (desde cero).'},
  {cat:'Laboral', ico:'💼', nombre:'Entrevista Laboral en Inglés', tags:['Intensivo · 4 clases','Role play'],
   desc:'Preguntas frecuentes, vocabulario profesional y simulacros de entrevista para destacarte.',
   wa:'Hola Paula! Me interesa el curso "Entrevista Laboral en Inglés".'},
  {cat:'Viajes', ico:'🌎', nombre:'Inglés para Work & Travel', tags:['Para jóvenes','Entrevistas del programa'],
   desc:'Practicá situaciones reales, inglés para viajar y trabajar, y preparate para las entrevistas del programa.',
   wa:'Hola Paula! Quiero preparar mi Work & Travel.'},
  {cat:'Conversación', ico:'🎧', nombre:'Conversación con Podcasts', tags:['Nivel B1·B2','Online · 4 clases'],
   desc:'Mejorá tu comprensión, vocabulario y fluidez aprendiendo con podcasts reales.',
   wa:'Hola Paula! Me interesa el curso de Conversación en Inglés con Podcasts (B1-B2).'},
];
const cats = ['Todos', ...new Set(CURSOS.map(c=>c.cat))];
let filtroActivo = 'Todos';
const filtrosEl = $('#filtros'), cursosGrid = $('#cursosGrid');
if(filtrosEl){
  filtrosEl.innerHTML = cats.map(c=>`<button class="filtro${c==='Todos'?' active':''}" data-cat="${c}">${c}</button>`).join('');
  filtrosEl.addEventListener('click', e => {
    const b = e.target.closest('.filtro'); if(!b) return;
    filtroActivo = b.dataset.cat;
    $$('.filtro').forEach(f=>f.classList.toggle('active', f===b));
    renderCursos();
  });
}
function renderCursos(){
  const list = CURSOS.filter(c => filtroActivo==='Todos' || c.cat===filtroActivo);
  cursosGrid.innerHTML = list.map((c,i)=>`
    <article class="curso reveal d${(i%3)+1}" data-c="${c.cat}">
      <div class="curso-top">
        <div class="curso-ico">${c.ico}</div>
        <span class="curso-cat">${c.cat}</span>
        <h3 class="curso-name">${c.nombre}</h3>
      </div>
      <div class="curso-body">
        <div class="curso-meta">${c.tags.map(t=>`<span class="curso-tag">${t}</span>`).join('')}</div>
        <p class="curso-desc">${c.desc}</p>
        <a href="#" class="curso-cta" data-wa="${c.wa}">Quiero este curso →</a>
      </div>
    </article>`).join('');
  observeReveals();
}

// ── PASOS método
const PASOS = [
  {t:'Consultá', d:'Escribime por WhatsApp y me contás tu objetivo y nivel.'},
  {t:'Armamos tu plan', d:'Elegimos el curso ideal y la modalidad: online o presencial.'},
  {t:'Practicás hablando', d:'Clases dinámicas donde usás el inglés desde el día uno.'},
  {t:'Lográs tu meta', d:'Viajás, rendís, trabajás o conversás con confianza.'},
];
const pasosEl = $('#pasos');
if(pasosEl){
  pasosEl.innerHTML = PASOS.map((p,i)=>`
    <div class="paso reveal d${(i%3)+1}">
      <span class="paso-num">${String(i+1).padStart(2,'0')}</span>
      <h3>${p.t}</h3><p>${p.d}</p>
    </div>`).join('');
}

// ── TESTIMONIOS
const TESTIMONIOS = [
  {q:'Rendí el TOEFL con el puntaje que necesitaba. Las clases de Paula fueron clave, muy claras y prácticas.', n:'Martín R.', r:'Alumno · Exámenes', a:'M'},
  {q:'Hice el curso de viajes antes de irme a Europa y me salvó. Pude manejarme en todos lados sin trabarme.', n:'Caro G.', r:'Alumna · Viajes', a:'C'},
  {q:'Preparé mi entrevista laboral en inglés y conseguí el trabajo. Los simulacros me dieron muchísima seguridad.', n:'Lucas P.', r:'Alumno · Laboral', a:'L'},
];
const testiEl = $('#testiGrid');
if(testiEl){
  testiEl.innerHTML = TESTIMONIOS.map((t,i)=>`
    <article class="testi-card reveal d${(i%3)+1}">
      <div class="testi-stars">★★★★★</div>
      <p class="testi-quote">“${t.q}”</p>
      <div class="testi-who">
        <span class="testi-av">${t.a}</span>
        <span><span class="testi-name">${t.n}</span><br><span class="testi-rel">${t.r}</span></span>
      </div>
    </article>`).join('');
}

// ── Reveal observer
let io = null;
function observeReveals(){
  if(!io){
    io = new IntersectionObserver(es => es.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    }), {threshold:.12});
  }
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
}
renderCursos();
observeReveals();

// ── Count-up hero stats
(function(){
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const run = el => {
    const to = +el.dataset.to, suf = el.dataset.suffix || '';
    if(reduce){ el.textContent = to + suf; return; }
    const dur = 1300, t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0)/dur, 1);
      el.textContent = Math.round(to*(1-Math.pow(1-p,3))) + suf;
      if(p<1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const so = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting){ run(e.target); so.unobserve(e.target); }
  }), {threshold:.6});
  $$('.hstat b').forEach(el => so.observe(el));
})();

// ── Floaties de fondo (íconos de inglés)
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const C = $('#floaties'); if(!C) return;
  const ic = ['✈️','📚','🎧','🌎','💬','🎓','📘','✏️'];
  for(let i=0;i<11;i++){
    const p = document.createElement('div'); p.className='floaty';
    p.textContent = ic[i%ic.length];
    p.style.left = Math.random()*100+'vw';
    p.style.fontSize = (1+Math.random()*1.2)+'rem';
    p.style.animationDuration = (18+Math.random()*16)+'s';
    p.style.animationDelay = (-Math.random()*20)+'s';
    C.appendChild(p);
  }
})();

// ── Año
$('#yr').textContent = new Date().getFullYear();
