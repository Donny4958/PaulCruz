/* --- idioma ES / EN --- */
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-set-lang]');
  var metaDescription = document.querySelector('meta[name="description"]');

  var TITLES = {
    es: 'Paúl Cruz Gómez | Ingeniero de Software EDI en Mexicali',
    en: 'Paúl Cruz Gómez | EDI Software Engineer in Mexicali'
  };
  var DESCRIPTIONS = {
    es: 'Paúl Cruz Gómez, Ingeniero de Software en Mexicali. Construyo sistemas EDI X12 y manifiestos para CBP en logística transfronteriza, con C#, ASP.NET y AWS.',
    en: 'Paúl Cruz Gómez, Software Engineer in Mexicali. I build X12 EDI systems and CBP manifests for cross-border logistics, with C#, ASP.NET and AWS.'
  };

  function setLang(lang, persist) {
    if (lang !== 'es' && lang !== 'en') lang = 'es';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = TITLES[lang];
    if (metaDescription) metaDescription.setAttribute('content', DESCRIPTIONS[lang]);

    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('img[data-alt-en]').forEach(function (el) {
      if (!el.hasAttribute('data-alt-es')) el.setAttribute('data-alt-es', el.alt);
      el.alt = el.getAttribute('data-alt-' + lang);
    });
    document.querySelectorAll('[data-aria-en]').forEach(function (el) {
      el.setAttribute('aria-label', el.getAttribute('data-aria-' + lang));
    });
    document.querySelectorAll('[data-href-en]').forEach(function (el) {
      el.setAttribute('href', el.getAttribute('data-href-' + lang));
    });

    if (persist) {
      try { localStorage.setItem('preferredLang', lang); } catch (e) { /* sin almacenamiento */ }
    }
  }

  var fromUrl = null;
  try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch (e) { /* ignore */ }
  var saved = null;
  try { saved = localStorage.getItem('preferredLang'); } catch (e) { /* ignore */ }
  var browserPrefersEnglish =
    navigator.language && navigator.language.toLowerCase().indexOf('en') === 0;

  setLang(fromUrl || saved || (browserPrefersEnglish ? 'en' : 'es'), false);

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.getAttribute('data-set-lang'), true);
    });
  });
})();

/* --- año del pie y fecha de corrida del encabezado --- */
(function () {
  var now = new Date();
  var y = String(now.getFullYear());
  document.querySelectorAll('.year').forEach(function (el) { el.textContent = y; });
  var run = document.getElementById('runDate');
  if (run) {
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    run.textContent = y + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  }
})();

/* --- segmentos X12: tocar un renglón lo resalta junto con su traducción --- */
(function () {
  var segs = document.querySelectorAll('.seg');
  segs.forEach(function (seg) {
    seg.addEventListener('click', function () {
      var on = !seg.classList.contains('is-lit');
      segs.forEach(function (s) { s.classList.remove('is-lit'); });
      if (on) seg.classList.add('is-lit');
    });
  });
})();

/* --- botón flotante de contacto en móvil: aparece al dejar atrás la primera vista --- */
(function () {
  var fab = document.getElementById('fabMail');
  var actions = document.querySelector('.hero .actions');
  var closing = document.getElementById('contacto');
  if (!fab || !actions || !('IntersectionObserver' in window)) return;

  var heroVisible = true;
  var closingVisible = false;

  function update() {
    var show = !heroVisible && !closingVisible;
    fab.classList.toggle('is-visible', show);
    fab.setAttribute('aria-hidden', show ? 'false' : 'true');
    fab.tabIndex = show ? 0 : -1;
  }

  new IntersectionObserver(function (entries) {
    heroVisible = entries[0].isIntersecting;
    update();
  }).observe(actions);

  if (closing) {
    new IntersectionObserver(function (entries) {
      closingVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.15 }).observe(closing);
  }
})();

/* --- visor de capturas de los proyectos --- */
(function () {
  var galleries = document.querySelectorAll('[data-gallery]');
  var box = document.getElementById('lightbox');
  if (!galleries.length || !box || typeof box.showModal !== 'function') return;

  var img = document.getElementById('lightboxImg');
  var caption = document.getElementById('lightboxCaption');
  var SETS = {
    metsure: [
      ['landing', 'Página de inicio', 'Home page'],
      ['servicios', 'Servicios y magnitudes', 'Services and measurement areas'],
      ['certificaciones', 'Certificaciones', 'Accreditations'],
      ['login', 'Inicio de sesión del portal', 'Portal sign-in'],
      ['portal-cliente', 'Portal de cliente', 'Client portal'],
      ['certificados-cliente', 'Certificados del cliente', 'Client certificates'],
      ['portal-admin', 'Portal administrativo', 'Admin portal'],
      ['admin-clientes', 'Gestión de clientes', 'Client management'],
      ['admin-certificados', 'Certificados de todos los clientes', 'Certificates across all clients']
    ],
    kodo: [
      ['inicio', 'Página de inicio', 'Home page'],
      ['chat', 'Cotiza con Kodo: chat con IA', 'Quote with Kodo: AI chat'],
      ['cuestionario', 'Cuestionario por pasos', 'Step-by-step questionnaire'],
      ['recibo', 'Recibo con el desglose', 'Receipt with the breakdown'],
      ['cotizacion', 'Cotización para el cliente', 'Client quote'],
      ['contrato', 'Contrato', 'Contract'],
      ['mis-proyectos', 'Mis proyectos', 'My projects'],
      ['como-va', 'Cómo va: horas reales contra cotizadas', 'Progress: real vs. quoted hours']
    ]
  };
  var base = '';
  var SLIDES = [];
  var current = 0;

  function langIndex() {
    return document.documentElement.getAttribute('data-lang') === 'en' ? 2 : 1;
  }

  function show(i) {
    current = (i + SLIDES.length) % SLIDES.length;
    var s = SLIDES[current];
    img.src = base + s[0] + '.webp';
    // el pie de foto ya describe la imagen; alt vacío evita que se anuncie dos veces
    img.alt = '';
    caption.textContent = (current + 1) + ' / ' + SLIDES.length + ' · ' + s[langIndex()];
  }

  galleries.forEach(function (gallery) {
    gallery.addEventListener('click', function (e) {
      var btn = e.target.closest('.shot');
      if (!btn) return;
      var set = gallery.getAttribute('data-gallery');
      base = 'projects/' + set + '/';
      SLIDES = SETS[set];
      show(parseInt(btn.getAttribute('data-index'), 10) || 0);
      box.showModal();
    });
  });

  box.addEventListener('click', function (e) {
    var action = e.target.closest('[data-lb]');
    if (action) {
      var a = action.getAttribute('data-lb');
      if (a === 'close') box.close();
      else show(current + (a === 'next' ? 1 : -1));
    } else if (e.target === box) {
      box.close();
    }
  });

  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'ArrowLeft') show(current - 1);
  });

  // deslizar con el dedo
  var startX = null;
  box.addEventListener('touchstart', function (e) {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();

/* --- easter egg: cinco clics en el nombre y un tráiler cruza la frontera --- */
(function () {
  var nameEl = document.querySelector('.name');
  var run = document.getElementById('borderRun');
  if (!nameEl || !run) return;

  var clicks = 0;
  var timer = null;
  var hideTimer = null;

  nameEl.addEventListener('click', function () {
    clicks++;
    clearTimeout(timer);
    timer = setTimeout(function () { clicks = 0; }, 700);
    if (clicks >= 5) {
      clicks = 0;
      start();
    }
  });

  function start() {
    clearTimeout(hideTimer);
    run.classList.remove('run');
    void run.offsetWidth; // reinicia la animación si ya estaba corriendo
    run.classList.add('run');
    hideTimer = setTimeout(function () { run.classList.remove('run'); }, 3600);
  }
})();

/* --- Kodo sigue al cursor con la mirada (misma lógica que soykodo.dev) --- */
(function () {
  var svg = document.querySelector('.mascot');
  var eyes = svg && svg.querySelector('.mascot-eyes');
  if (!eyes || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var MOVER_X = 4, MOVER_Y = 2.5;
  window.addEventListener('pointermove', function (e) {
    var r = svg.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height * 0.3);
    var d = Math.hypot(dx, dy) || 1;
    var f = Math.min(d / 160, 1);
    eyes.style.transform = 'translate(' + (dx / d) * MOVER_X * f + 'px,' + (dy / d) * MOVER_Y * f + 'px)';
  }, { passive: true });
})();
