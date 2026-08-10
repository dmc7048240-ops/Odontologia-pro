/* =========================================================
   DENTALPRIME — SCRIPT PRINCIPAL (JavaScript puro, modular)
   1. Dados  2. Utilitários  3. Loader  4. Cursor  5. Tema
   6. Navbar  7. Scroll suave/Reveal  8. Parallax hero
   9. Renderização de conteúdo  10. Contadores + Progress bars
   11. Countdown promoções  12. Carrossel avaliações
   13. Antes/Depois slider  14. Lightbox  15. Modal
   16. Accordion  17. Validação formulários  18. Lazy load
   19. Voltar ao topo  20. Inicialização
   ========================================================= */
'use strict';

/* ==================== 1. DADOS ==================== */
const DATA = {
  treatments: [
    { icon: 'icon-tooth', img: 'photo-1606811841689-23dfddce3e95', title: 'Limpeza Dental', desc: 'Remoção de placa e tártaro para uma saúde bucal impecável.', time: '40 min', price: 'R$ 150 – R$ 250' },
    { icon: 'icon-shine', img: 'photo-1581585730331-3f2f8e942d94', title: 'Clareamento', desc: 'Sorriso mais branco com tecnologia a laser de última geração.', time: '1h', price: 'R$ 600 – R$ 1.200' },
    { icon: 'icon-implant', img: 'photo-1609840114035-3c981b782dfe', title: 'Implantes', desc: 'Reposição dentária com titânio biocompatível e alta durabilidade.', time: 'Variável', price: 'R$ 2.500 – R$ 5.000' },
    { icon: 'icon-braces', img: 'photo-1588776814546-1ffcf47267a5', title: 'Ortodontia', desc: 'Alinhadores estéticos e aparelhos modernos para o sorriso perfeito.', time: 'Sob avaliação', price: 'A partir de R$ 3.000' },
    { icon: 'icon-veneer', img: 'photo-1609840114035-3c981b782dfe', title: 'Lentes de Contato Dental', desc: 'Facetas ultrafinas para um sorriso natural e harmonioso.', time: '2h', price: 'R$ 900 / dente' },
    { icon: 'icon-facet', img: 'photo-1581585730331-3f2f8e942d94', title: 'Facetas', desc: 'Correção estética de forma, cor e alinhamento dos dentes.', time: '1h30', price: 'R$ 700 / dente' },
    { icon: 'icon-canal', img: 'photo-1629909613654-28e377c37b09', title: 'Canal', desc: 'Tratamento endodôntico indolor com tecnologia rotatória.', time: '1h', price: 'R$ 500 – R$ 900' },
    { icon: 'icon-extraction', img: 'photo-1606811841689-23dfddce3e95', title: 'Extração', desc: 'Procedimento seguro e humanizado, com foco no conforto do paciente.', time: '30 min', price: 'R$ 200 – R$ 500' },
    { icon: 'icon-prosthesis', img: 'photo-1588776814546-1ffcf47267a5', title: 'Prótese', desc: 'Reabilitação funcional e estética com próteses de alta precisão.', time: 'Variável', price: 'R$ 1.000 – R$ 3.500' },
    { icon: 'icon-kid', img: 'photo-1588776814546-1ffcf47267a5', title: 'Odontopediatria', desc: 'Atendimento acolhedor e lúdico para os pequenos pacientes.', time: '30 min', price: 'R$ 150 – R$ 300' },
    { icon: 'icon-harmony', img: 'photo-1581585730331-3f2f8e942d94', title: 'Harmonização Orofacial', desc: 'Procedimentos estéticos para equilíbrio facial e sorriso.', time: '45 min', price: 'A partir de R$ 800' },
    { icon: 'icon-perio', img: 'photo-1609840114035-3c981b782dfe', title: 'Periodontia', desc: 'Tratamento de gengivas para prevenir e reverter doenças periodontais.', time: '50 min', price: 'R$ 300 – R$ 700' },
    { icon: 'icon-endo', img: 'photo-1629909613654-28e377c37b09', title: 'Endodontia', desc: 'Tratamentos avançados de canal com tecnologia digital.', time: '1h', price: 'R$ 500 – R$ 900' },
    { icon: 'icon-surgery', img: 'photo-1606811841689-23dfddce3e95', title: 'Cirurgia Oral', desc: 'Procedimentos cirúrgicos com equipe especializada e alta tecnologia.', time: 'Variável', price: 'Sob avaliação' }
  ],

  differentials: [
    { icon: 'icon-scan', title: 'Equipamentos Digitais', desc: 'Diagnósticos precisos com tecnologia de ponta.' },
    { icon: 'icon-heart', title: 'Atendimento Humanizado', desc: 'Cuidado, escuta e conforto em cada etapa.' },
    { icon: 'icon-tooth', title: 'Radiografia Digital', desc: 'Menor exposição à radiação e resultados imediatos.' },
    { icon: 'icon-scan', title: 'Scanner Intraoral', desc: 'Moldagem digital sem desconforto para o paciente.' },
    { icon: 'icon-3d', title: 'Tecnologia 3D', desc: 'Planejamento cirúrgico e protético em três dimensões.' },
    { icon: 'icon-ac', title: 'Ambiente Climatizado', desc: 'Conforto térmico em todos os consultórios.' },
    { icon: 'icon-kid', title: 'Atendimento Infantil', desc: 'Espaço lúdico e equipe especializada em odontopediatria.' },
    { icon: 'icon-urgent', title: 'Urgência Odontológica', desc: 'Atendimento rápido para casos emergenciais.' }
  ],

  team: [
    { name: 'Dra. Fernanda Martins', spec: 'Ortodontia & Estética', exp: '14 anos de experiência', cro: 'CRO-SP 45210', bio: 'Especialista em alinhadores estéticos e harmonização de sorriso.', img: 'photo-1594824476967-48c8b964273f' },
    { name: 'Dr. Lucas Andrade', spec: 'Implantodontia', exp: '16 anos de experiência', cro: 'CRO-SP 38765', bio: 'Referência em implantes com tecnologia guiada por computador.', img: 'photo-1622253692010-333f2da6031d' },
    { name: 'Dra. Patrícia Gomes', spec: 'Odontopediatria', exp: '10 anos de experiência', cro: 'CRO-SP 52190', bio: 'Dedicada ao atendimento acolhedor e humanizado de crianças.', img: 'photo-1559839734-2b71ea197ec2' },
    { name: 'Dr. Marcelo Teixeira', spec: 'Endodontia & Cirurgia', exp: '12 anos de experiência', cro: 'CRO-SP 41980', bio: 'Especialista em tratamentos de canal com tecnologia rotatória.', img: 'photo-1612531385446-f7e6d131e1d0' }
  ],

  beforeAfter: [
    { label: 'Clareamento', before: 'photo-1601058268499-e52658b8bb88', after: 'photo-1606811841689-23dfddce3e95' },
    { label: 'Facetas', before: 'photo-1588776814546-1ffcf47267a5', after: 'photo-1581585730331-3f2f8e942d94' },
    { label: 'Implantes', before: 'photo-1629909613654-28e377c37b09', after: 'photo-1609840114035-3c981b782dfe' },
    { label: 'Ortodontia', before: 'photo-1606811841689-23dfddce3e95', after: 'photo-1588776814546-1ffcf47267a5' }
  ],

  gallery: [
    { img: 'photo-1629909613654-28e377c37b09', cat: 'Consultório' },
    { img: 'photo-1606811841689-23dfddce3e95', cat: 'Atendimento' },
    { img: 'photo-1609840114035-3c981b782dfe', cat: 'Equipamentos' },
    { img: 'photo-1622253692010-333f2da6031d', cat: 'Equipe' },
    { img: 'photo-1581585730331-3f2f8e942d94', cat: 'Sorrisos' },
    { img: 'photo-1588776814546-1ffcf47267a5', cat: 'Laboratório' },
    { img: 'photo-1517849845537-4d257902861a', cat: 'Famílias' },
    { img: 'photo-1601058268499-e52658b8bb88', cat: 'Recepção' }
  ],

  promos: [
    { title: 'Clareamento com 25% OFF', desc: 'Sorriso mais branco com condição exclusiva este mês.', deadline: 6 },
    { title: 'Avaliação Gratuita', desc: 'Primeira consulta de avaliação sem custo.', deadline: 10 },
    { title: 'Pacote Ortodôntico', desc: 'Aparelho + manutenções com parcelamento facilitado.', deadline: 14 },
    { title: 'Parcelamento Facilitado', desc: 'Trate seu sorriso em até 24x sem juros.', deadline: 20 },
    { title: 'Check-up Preventivo', desc: 'Avaliação completa com radiografia digital inclusa.', deadline: 8 }
  ],

  testimonials: [
    { name: 'Marina Alves', treatment: 'Clareamento Dental', avatar: 'photo-1544005313-94ddf0286df2', comment: 'Resultado impressionante! Equipe atenciosa e ambiente super sofisticado.' },
    { name: 'Felipe Costa', treatment: 'Implante Dentário', avatar: 'photo-1500648767791-00dcc994a43e', comment: 'Procedimento indolor e resultado natural. Recomendo de olhos fechados.' },
    { name: 'Juliana Prado', treatment: 'Facetas de Porcelana', avatar: 'photo-1531123897727-8f129e1688ce', comment: 'Transformaram meu sorriso completamente. Profissionalismo do início ao fim.' },
    { name: 'Ricardo Nunes', treatment: 'Ortodontia Invisível', avatar: 'photo-1500648767791-00dcc994a43e', comment: 'Tecnologia de ponta e acompanhamento próximo durante todo o tratamento.' }
  ],

  faq: [
    { q: 'O implante dentário dói?', a: 'O procedimento é feito com anestesia local e tecnologia guiada, garantindo conforto durante e após a cirurgia.' },
    { q: 'Quanto tempo dura o clareamento dental?', a: 'O resultado costuma durar de 1 a 2 anos, variando conforme hábitos alimentares e cuidados do paciente.' },
    { q: 'O tratamento de canal é doloroso?', a: 'Com anestesia e tecnologia rotatória moderna, o procedimento é praticamente indolor.' },
    { q: 'Quanto tempo leva o tratamento com facetas?', a: 'Em média de 2 a 3 sessões, dependendo da quantidade de dentes e complexidade do caso.' },
    { q: 'Quais aparelhos ortodônticos vocês oferecem?', a: 'Trabalhamos com aparelhos metálicos, estéticos e alinhadores invisíveis.' },
    { q: 'Quais formas de pagamento são aceitas?', a: 'Aceitamos cartões, PIX, boleto e parcelamento facilitado em até 24x.' }
  ]
};

const unsplash = (id, w = 600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ==================== 2. UTILITÁRIOS ==================== */
function debounce(fn, delay = 150) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 400);
  }, 3800);
}

function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ==================== 3. LOADER ==================== */
function initLoader() {
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => loader.classList.add('hidden'), 500);
  });
}

/* ==================== 4. CURSOR CUSTOMIZADO ==================== */
function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
    ringX = e.clientX; ringY = e.clientY;
  });
  (function animateRing() {
    ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .card, input, select, textarea')) {
      ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
    } else {
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
    }
  });
}

/* ==================== 5. TEMA CLARO/ESCURO ==================== */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const saved = localStorage.getItem('dentalprime-theme');

  if (saved) document.documentElement.setAttribute('data-theme', saved);
  icon.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', current);
    localStorage.setItem('dentalprime-theme', current);
    icon.textContent = current === 'dark' ? '☀️' : '🌙';
  });
}

/* ==================== 6. NAVBAR ==================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id], .hero[id]');

  window.addEventListener('scroll', debounce(() => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  }, 60));

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  links.forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
  }));
}

/* ==================== 7. SCROLL SUAVE + SCROLL REVEAL ==================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('in-view'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(item => observer.observe(item));
}

/* ==================== 8. PARALLAX HERO ==================== */
function initParallax() {
  const media = document.querySelector('[data-parallax]');
  if (!media) return;
  window.addEventListener('scroll', () => {
    const offset = window.scrollY;
    if (offset < window.innerHeight) {
      media.style.transform = `translateY(${offset * 0.35}px)`;
    }
  });
}

/* ==================== 9. RENDERIZAÇÃO DE CONTEÚDO ==================== */
function renderTreatments() {
  const grid = document.getElementById('treatmentsGrid');
  grid.innerHTML = DATA.treatments.map((t, i) => `
    <article class="card reveal" data-reveal="fade-up" data-delay="${(i % 3) * 100}">
      <div class="card-media">
        <img data-src="${unsplash(t.img, 500)}" alt="Tratamento de ${t.title} em clínica odontológica" class="lazy" loading="lazy">
        <span class="card-icon"><svg width="22" height="22"><use href="#${t.icon}"/></svg></span>
      </div>
      <div class="card-body">
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
        <div class="card-meta-row">
          <span class="card-meta"><svg width="14" height="14"><use href="#icon-clock"/></svg> ${t.time}</span>
          <span class="card-price">${t.price}</span>
        </div>
        <button class="card-link" data-modal="treatment" data-title="${t.title}" data-desc="${t.desc}" data-time="${t.time}" data-price="${t.price}">
          Saiba Mais <svg width="16" height="16"><use href="#icon-arrow"/></svg>
        </button>
      </div>
    </article>
  `).join('');
}

function renderDifferentials() {
  const grid = document.getElementById('diffGrid');
  grid.innerHTML = DATA.differentials.map((d, i) => `
    <div class="diff-card reveal" data-reveal="fade-up" data-delay="${(i % 4) * 100}">
      <div class="diff-icon"><svg width="26" height="26"><use href="#${d.icon}"/></svg></div>
      <h3>${d.title}</h3>
      <p>${d.desc}</p>
    </div>
  `).join('');
}

function renderTeam() {
  const grid = document.getElementById('teamGrid');
  grid.innerHTML = DATA.team.map((t, i) => `
    <article class="team-card reveal" data-reveal="fade-up" data-delay="${(i % 4) * 100}">
      <img data-src="${unsplash(t.img, 300)}" alt="Foto de ${t.name}, dentista especialista" class="team-photo lazy" loading="lazy">
      <h3>${t.name}</h3>
      <p class="team-specialty">${t.spec}</p>
      <p class="team-meta">${t.exp} · ${t.cro}</p>
      <p class="team-bio">${t.bio}</p>
      <div class="team-social">
        <a href="#" aria-label="Instagram de ${t.name}">📷</a>
        <a href="#" aria-label="LinkedIn de ${t.name}">💼</a>
      </div>
      <a href="#agendamento" class="btn btn-primary btn-sm">Agendar</a>
    </article>
  `).join('');
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = DATA.gallery.map((g, i) => `
    <div class="masonry-item reveal" data-reveal="zoom" data-delay="${(i % 4) * 80}" data-index="${i}">
      <img data-src="${unsplash(g.img, 500)}" alt="${g.cat} da clínica DentalPrime" class="lazy gallery-img" loading="lazy">
      <div class="masonry-overlay">🔍</div>
    </div>
  `).join('');
}

function renderPromos() {
  const grid = document.getElementById('promoGrid');
  grid.innerHTML = DATA.promos.map((p, i) => {
    const deadline = Date.now() + p.deadline * 86400000;
    return `
    <div class="promo-card reveal" data-reveal="fade-up" data-delay="${(i % 3) * 100}">
      <div><h3>${p.title}</h3><p>${p.desc}</p></div>
      <div class="promo-countdown" data-deadline="${deadline}">
        <div><span class="d">00</span><small>Dias</small></div>
        <div><span class="h">00</span><small>Hrs</small></div>
        <div><span class="m">00</span><small>Min</small></div>
        <div><span class="s">00</span><small>Seg</small></div>
      </div>
    </div>`;
  }).join('');
}

function renderFAQ() {
  const accordion = document.getElementById('faqAccordion');
  accordion.innerHTML = DATA.faq.map(item => `
    <div class="accordion-item">
      <button class="accordion-header" aria-expanded="false">${item.q} <span class="icon">+</span></button>
      <div class="accordion-panel"><p>${item.a}</p></div>
    </div>
  `).join('');
}

/* ==================== 10. CONTADORES + PROGRESS BARS ==================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimals = +el.dataset.decimal || 0;
  const duration = 1800;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = eased * target;
    el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString('pt-BR');
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString('pt-BR');
  }
  requestAnimationFrame(tick);
}

function initProgressBars() {
  const bars = document.querySelectorAll('.progress-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const percent = +fill.dataset.percent;
        const valueLabel = fill.closest('.progress-item').querySelector('.progress-value');
        fill.style.width = percent + '%';
        animateValueLabel(valueLabel, percent);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(bar => observer.observe(bar));
}

function animateValueLabel(el, target) {
  const duration = 1600;
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target) + '%';
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target + '%';
  }
  requestAnimationFrame(tick);
}

/* ==================== 11. COUNTDOWN DE PROMOÇÕES ==================== */
function initCountdowns() {
  const boxes = document.querySelectorAll('.promo-countdown');
  function update() {
    boxes.forEach(box => {
      const deadline = +box.dataset.deadline;
      let diff = Math.max(deadline - Date.now(), 0);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      box.querySelector('.d').textContent = String(d).padStart(2, '0');
      box.querySelector('.h').textContent = String(h).padStart(2, '0');
      box.querySelector('.m').textContent = String(m).padStart(2, '0');
      box.querySelector('.s').textContent = String(s).padStart(2, '0');
    });
  }
  update();
  setInterval(update, 1000);
}

/* ==================== 12. CARROSSEL DE AVALIAÇÕES ==================== */
function initTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testDots');
  let index = 0, autoplay;

  track.innerHTML = DATA.testimonials.map(t => `
    <div class="testimonial-slide">
      <img src="${unsplash(t.avatar, 140)}" alt="Foto de ${t.name}" class="avatar" loading="lazy">
      <div class="testimonial-stars">★★★★★</div>
      <p class="comment">"${t.comment}"</p>
      <h4>${t.name}</h4>
      <span>${t.treatment}</span>
    </div>
  `).join('');

  dotsContainer.innerHTML = DATA.testimonials.map((_, i) => `<button aria-label="Ir para depoimento ${i + 1}"></button>`).join('');
  const dots = dotsContainer.querySelectorAll('button');

  function goTo(i) {
    index = (i + DATA.testimonials.length) % DATA.testimonials.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('active', di === index));
  }

  document.getElementById('testPrev').addEventListener('click', () => { goTo(index - 1); resetAutoplay(); });
  document.getElementById('testNext').addEventListener('click', () => { goTo(index + 1); resetAutoplay(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAutoplay(); }));

  function resetAutoplay() { clearInterval(autoplay); autoplay = setInterval(() => goTo(index + 1), 5500); }

  const carousel = document.getElementById('testimonialCarousel');
  carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
  carousel.addEventListener('mouseleave', resetAutoplay);

  goTo(0);
  resetAutoplay();
}

/* ==================== 13. ANTES/DEPOIS SLIDER ==================== */
function initBeforeAfter() {
  const tabsContainer = document.getElementById('baTabs');
  const beforeImg = document.getElementById('baBefore');
  const afterImg = document.getElementById('baAfter');
  const beforeWrap = document.getElementById('baBeforeWrap');
  const range = document.getElementById('baRange');
  const handle = document.getElementById('baHandle');

  tabsContainer.innerHTML = DATA.beforeAfter.map((item, i) =>
    `<button class="ba-tab ${i === 0 ? 'active' : ''}" data-index="${i}">${item.label}</button>`
  ).join('');

  function loadItem(i) {
    const item = DATA.beforeAfter[i];
    beforeImg.src = unsplash(item.before, 900);
    afterImg.src = unsplash(item.after, 900);
    beforeImg.alt = `Antes do tratamento de ${item.label}`;
    afterImg.alt = `Depois do tratamento de ${item.label}`;
    setSlider(50);
  }

  function setSlider(value) {
    range.value = value;
    beforeWrap.style.width = value + '%';
    handle.style.left = value + '%';
  }

  range.addEventListener('input', () => setSlider(range.value));

  tabsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.ba-tab');
    if (!btn) return;
    tabsContainer.querySelectorAll('.ba-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    loadItem(+btn.dataset.index);
  });

  loadItem(0);
}

/* ==================== 14. LIGHTBOX DA GALERIA ==================== */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  let currentIndex = 0, items = [];

  function open(i) {
    items = document.querySelectorAll('.gallery-img');
    currentIndex = i;
    updateImage();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function updateImage() {
    const img = items[currentIndex];
    lightboxImg.src = img.dataset.src || img.src;
    lightboxImg.alt = img.alt;
  }
  function close() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }

  document.getElementById('galleryGrid').addEventListener('click', (e) => {
    const item = e.target.closest('.masonry-item');
    if (item) open(+item.dataset.index);
  });

  document.getElementById('lightboxClose').addEventListener('click', close);
  document.getElementById('lightboxNext').addEventListener('click', () => { currentIndex = (currentIndex + 1) % items.length; updateImage(); });
  document.getElementById('lightboxPrev').addEventListener('click', () => { currentIndex = (currentIndex - 1 + items.length) % items.length; updateImage(); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  });
}

/* ==================== 15. MODAL GENÉRICO (tratamentos) ==================== */
function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const body = document.getElementById('modalBody');

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal]');
    if (!trigger) return;

    if (trigger.dataset.modal === 'treatment') {
      body.innerHTML = `
        <h3>${trigger.dataset.title}</h3>
        <p>${trigger.dataset.desc}</p>
        <div class="modal-tags">
          <span>⏱️ ${trigger.dataset.time}</span>
          <span>💳 ${trigger.dataset.price}</span>
        </div>
        <p>Agende uma avaliação e nossa equipe especializada indicará o melhor plano de tratamento para você.</p>
        <a href="#agendamento" class="btn btn-primary" id="modalScheduleBtn">Agendar Agora</a>`;
    }
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function close() { overlay.classList.remove('open'); document.body.style.overflow = ''; }
  document.getElementById('modalClose').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ==================== 16. ACCORDION FAQ ==================== */
function initAccordion() {
  const accordion = document.getElementById('faqAccordion');
  accordion.addEventListener('click', (e) => {
    const header = e.target.closest('.accordion-header');
    if (!header) return;
    const item = header.parentElement;
    const panel = item.querySelector('.accordion-panel');
    const isActive = item.classList.contains('active');

    accordion.querySelectorAll('.accordion-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.accordion-panel').style.maxHeight = null;
      i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      panel.style.maxHeight = panel.scrollHeight + 'px';
      header.setAttribute('aria-expanded', 'true');
    }
  });
}

/* ==================== 17. VALIDAÇÃO DE FORMULÁRIOS ==================== */
function validateField(field) {
  const group = field.closest('.form-group');
  const errorSpan = group.querySelector('.error-msg');
  let message = '';

  if (field.hasAttribute('required') && !field.value.trim()) {
    message = 'Este campo é obrigatório.';
  } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
    message = 'Digite um e-mail válido.';
  } else if (field.type === 'tel' && field.value && field.value.replace(/\D/g, '').length < 10) {
    message = 'Digite um telefone válido com DDD.';
  } else if (field.minLength > 0 && field.value && field.value.trim().length < field.minLength) {
    message = `Mínimo de ${field.minLength} caracteres.`;
  } else if (field.type === 'date' && field.value && new Date(field.value) < new Date().setHours(0, 0, 0, 0)) {
    message = 'A data não pode ser no passado.';
  }

  group.classList.toggle('invalid', !!message);
  errorSpan.textContent = message;
  return !message;
}

function initFormValidation(formId, onSuccess) {
  const form = document.getElementById(formId);
  if (!form) return;
  const fields = form.querySelectorAll('input, select, textarea');

  fields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => { if (field.closest('.form-group').classList.contains('invalid')) validateField(field); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    fields.forEach(field => { if (!validateField(field)) valid = false; });

    if (valid) { onSuccess(form); form.reset(); }
    else {
      showToast('Por favor, corrija os campos destacados.', 'error');
      form.querySelector('.invalid input, .invalid select, .invalid textarea')?.focus();
    }
  });
}

function initForms() {
  initFormValidation('bookingForm', () => showToast('✅ Agendamento realizado com sucesso! Em breve entraremos em contato.'));
  initFormValidation('contactForm', () => showToast('✅ Mensagem enviada com sucesso! Responderemos em breve.'));

  const dateInput = document.getElementById('bDate');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
}

/* ==================== 18. LAZY LOADING DE IMAGENS ==================== */
function initLazyLoad() {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.addEventListener('load', () => img.classList.add('loaded'));
        obs.unobserve(img);
      }
    });
  }, { rootMargin: '150px' });

  document.querySelectorAll('img.lazy').forEach(img => observer.observe(img));
  return observer;
}
function refreshLazyLoad(observer) {
  document.querySelectorAll('img.lazy:not(.loaded)').forEach(img => observer.observe(img));
}

/* ==================== 19. BOTÃO VOLTAR AO TOPO ==================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', debounce(() => btn.classList.toggle('show', window.scrollY > 500), 100));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ==================== 20. INICIALIZAÇÃO ==================== */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  renderTreatments();
  renderDifferentials();
  renderTeam();
  renderGallery();
  renderPromos();
  renderFAQ();

  initLoader();
  initCursor();
  initTheme();
  initNavbar();
  initSmoothScroll();
  initScrollReveal();
  initParallax();
  initCounters();
  initProgressBars();
  initCountdowns();
  initTestimonials();
  initBeforeAfter();
  initLightbox();
  initModal();
  initAccordion();
  initForms();
  initBackToTop();
  initRipple();

  const lazyObserver = initLazyLoad();
  refreshLazyLoad(lazyObserver);
});