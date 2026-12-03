(function () {
  var A = window.ADH;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  A.reduce = reduce;
  A.$ = function (s, r) { return (r || document).querySelector(s); };
  A.$$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  A.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  A.pesos = function (n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };

  var IC = {
    wa: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>',
    flecha: '<svg class="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    lupa: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    descarga: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
    pantalla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.1c-.1-1.6-.4-3-1.6-4.2S17.6 1.4 16 1.3C14.3 1.2 9.7 1.2 8 1.3c-1.6.1-3 .4-4.2 1.6S2.2 5.5 2.1 7.1C2 8.8 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.7.1 6.3.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.7.1-6.2.2-7.9zM19.8 18c-.4.9-1 1.6-2 2-1.4.5-4.7.4-5.8.4s-4.4.1-5.8-.4c-.9-.4-1.6-1-2-2-.5-1.4-.4-4.7-.4-6.2s-.1-4.8.4-6.2c.4-.9 1-1.6 2-2 1.4-.5 4.7-.4 5.8-.4s4.4-.1 5.8.4c.9.4 1.6 1 2 2 .5 1.4.4 4.7.4 6.2s.1 4.8-.4 6.2z"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h2.5V1.1L14.1 1C10.4 1 9.6 3.8 9.6 5.6V8H7v4h2.6v11H14V12h3.1l.4-4z"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.6a2.9 2.9 0 1 1-2-2.7V9.4a6.3 6.3 0 1 0 5.4 6.2V8.7a8.1 8.1 0 0 0 4.7 1.5V6.8z"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24"><path d="M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5zM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>'
  };
  A.IC = IC;

  var pagina = document.body.dataset.pagina || 'inicio';
  var NAV = [['inicio', 'index.html', 'Inicio'], ['programa', 'programa.html', 'Programa'], ['coaches', 'index.html#coaches', 'Coaches'], ['sedes', 'index.html#sedes', 'Sedes'], ['semply', 'semply.html', 'Semply', true], ['preguntas', 'index.html#preguntas', 'Preguntas']];

  function cabecera() {
    var h = document.createElement('header');
    h.className = 'barra'; h.id = 'barra';
    h.innerHTML = '<div class="barra-in">' +
      '<a class="logo-b" href="index.html" aria-label="ADH Coaching, inicio"><img class="l-bl" src="assets/img/logos/adh-blanco.svg" alt="ADH Coaching" width="58" height="38"><img class="l-co" src="assets/img/logos/adh.webp" alt="ADH Coaching" width="58" height="38"></a>' +
      '<nav class="nav" aria-label="Principal">' + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === pagina ? ' aria-current="page"' : '') + '>' + n[2] + (n[3] ? '<span class="nuevo">Nuevo</span>' : '') + '</a>'; }).join('') + '</nav>' +
      '<div class="acciones"><a class="btn lin chico" href="' + A.CONTACTO.plataforma + '" target="_blank" rel="noopener">' + IC.pantalla + 'Plataforma</a>' +
      '<a class="btn prim chico" href="' + A.wa('Hola, quiero matricularme en la Certificación Internacional en Coaching Ontológico.') + '" target="_blank" rel="noopener">Matricúlate</a>' +
      '<button class="hamb" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu-movil"><span></span><span></span></button></div></div>';
    document.body.prepend(h);
    var m = document.createElement('nav');
    m.className = 'menu-movil'; m.id = 'menu-movil'; m.setAttribute('aria-label', 'Menú');
    m.innerHTML = NAV.map(function (n) { return '<a href="' + n[1] + '">' + n[2] + '</a>'; }).join('') + '<a href="' + A.CONTACTO.plataforma + '" target="_blank" rel="noopener">Plataforma virtual</a><a class="btn wa" href="' + A.wa() + '" target="_blank" rel="noopener">' + IC.wa + 'Escríbenos por WhatsApp</a>';
    m.inert = true;
    document.body.appendChild(m);
    var b = A.$('.hamb', h);
    function toggle(abrir) {
      m.classList.toggle('abierto', abrir); m.inert = !abrir; b.setAttribute('aria-expanded', abrir);
      b.children[0].style.transform = abrir ? 'translateY(3px) rotate(45deg)' : '';
      b.children[1].style.transform = abrir ? 'translateY(-3px) rotate(-45deg)' : '';
      document.documentElement.style.overflow = abrir ? 'hidden' : '';
    }
    b.addEventListener('click', function () { toggle(!m.classList.contains('abierto')); });
    A.$$('a', m).forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('abierto')) { toggle(false); b.focus(); } });

    var ultimo = 0;
    function enScroll() {
      var y = scrollY, oscuros = A.$$('[data-oscuro]'), claro = true;
      for (var i = 0; i < oscuros.length; i++) { var r = oscuros[i].getBoundingClientRect(); if (r.top <= 50 && r.bottom > 50) { claro = false; break; } }
      h.classList.toggle('claro', claro);
      h.classList.toggle('oculta', y > ultimo && y > 400 && !m.classList.contains('abierto'));
      ultimo = y;
    }
    addEventListener('scroll', enScroll, { passive: true }); enScroll();
  }

  function pie() {
    var f = document.createElement('footer');
    f.className = 'pie-sitio';
    f.innerHTML = '<div class="envoltura"><div class="pie-grid">' +
      '<div><img class="pie-logo" src="assets/img/logos/adh-blanco.svg" alt="ADH Coaching" width="84" height="54"><p>Academia de Desarrollo Humano y Coaching Ontológico. Despertamos el potencial humano.</p><div class="redes">' + A.CONTACTO.redes.map(function (r) { return '<a href="' + r[1] + '" target="_blank" rel="noopener" aria-label="' + r[0] + '">' + IC[r[0]] + '</a>'; }).join('') + '</div></div>' +
      '<div><h4>Formación</h4><ul><li><a href="programa.html">Certificación Internacional</a></li><li><a href="programa.html#unidades">Las 10 unidades</a></li><li><a href="programa.html#certificacion">Certificación</a></li><li><a href="' + A.CONTACTO.pensum + '" target="_blank" rel="noopener">Descargar pénsum</a></li></ul></div>' +
      '<div><h4>ADH</h4><ul><li><a href="index.html#coaches">Coaches</a></li><li><a href="index.html#sedes">Sedes y calendario</a></li><li><a href="semply.html">Alianza con Semply</a></li><li><a href="index.html#preguntas">Preguntas frecuentes</a></li></ul></div>' +
      '<div><h4>Contacto</h4><ul><li><a href="' + A.wa() + '" target="_blank" rel="noopener">WhatsApp ' + A.CONTACTO.tel + '</a></li><li><a href="' + A.CONTACTO.plataforma + '" target="_blank" rel="noopener">Plataforma virtual</a></li><li><a href="index.html#libro">Libro gratis</a></li></ul></div>' +
      '</div><div class="pie-aliados">' + A.ALIADOS.map(function (a) { return '<a href="' + a.url + '"' + (/^http/.test(a.url) ? ' target="_blank" rel="noopener"' : '') + ' title="' + A.esc(a.rol + ': ' + a.n) + '"><img src="' + a.img + '" alt="' + A.esc(a.n) + '" loading="lazy"></a>'; }).join('') + '</div>' +
      '<div class="pie-legal"><span>© ' + new Date().getFullYear() + ' ADH Coaching. Todos los derechos reservados.</span><span>Diseño y desarrollo: BLACKMOUTH</span></div></div>';
    document.body.appendChild(f);
    var w = document.createElement('a');
    w.className = 'wa-flota'; w.href = A.wa(); w.target = '_blank'; w.rel = 'noopener'; w.setAttribute('aria-label', 'Escríbenos por WhatsApp'); w.innerHTML = IC.wa;
    document.body.appendChild(w);
  }

  A.revelar = function (raiz) {
    var els = A.$$('.rv:not(.ok)', raiz);
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('ok'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ok'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  };

  A.contar = function (raiz) {
    A.$$('[data-contar]', raiz).forEach(function (el) {
      var fin = +el.dataset.contar, hecho = false;
      if (reduce) { el.textContent = fin; return; }
      el.textContent = '0';
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting || hecho) return; hecho = true; io.disconnect();
        var t0 = performance.now(), dur = 1600;
        (function paso(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(fin * e); if (p < 1) requestAnimationFrame(paso); })(t0);
      }, { threshold: .5 });
      io.observe(el);
    });
  };

  A.magnetico = function (raiz) {
    if (reduce || matchMedia('(hover: none)').matches) return;
    A.$$('.btn', raiz).forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  };

  A.videoModal = function (id) {
    var m = A.$('#modal-video');
    if (!m) {
      m = document.createElement('div'); m.className = 'modal'; m.id = 'modal-video'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Video');
      m.innerHTML = '<button class="cerrar" aria-label="Cerrar video">×</button><div class="caja"></div>';
      document.body.appendChild(m);
      var cerrar = function () { m.classList.remove('ver'); A.$('.caja', m).innerHTML = ''; if (A.lenis) A.lenis.start(); };
      A.$('.cerrar', m).addEventListener('click', cerrar);
      m.addEventListener('click', function (e) { if (e.target === m) cerrar(); });
      addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('ver')) cerrar(); });
    }
    A.$('.caja', m).innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video de ADH Coaching"></iframe>';
    m.classList.add('ver'); if (A.lenis) A.lenis.stop();
    A.$('.cerrar', m).focus();
  };

  A.videoFachada = function (el) {
    el.addEventListener('click', function () { A.videoModal(el.dataset.video); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); A.videoModal(el.dataset.video); } });
  };


  A.duo = function (cont) {
    var hayGsap = !!(window.gsap && window.ScrollTrigger), tactil = matchMedia('(hover: none)').matches;
    var S = A.SEMPLY;
    cont.classList.add('duo');
    cont.innerHTML =
      '<article class="dcard adh"><img class="marca-agua" src="assets/img/logos/adh-simbolo.svg" alt=""><img class="dlogo" src="assets/img/logos/adh-blanco.svg" alt="ADH Coaching" width="92" height="60"><small>Aporta el ser</small><h3>Coaching ontológico</h3><div class="dchips"><span><b>416</b> horas</span><span><b>10</b> meses</span><span>Presencial y virtual</span></div><p class="dpie">Certifica CEL · Avala Florida Global University</p></article>' +
      '<article class="dcard sem"><span class="corchete"></span><img class="dlogo" src="assets/img/logos/semply-blanco.svg" alt="Semply" width="150" height="38"><small>Aporta el alcance</small><h3>Marketing digital e IA</h3><div class="dchips"><span><b>1.200</b> horas</span><span><b>12</b> módulos</span><span>100 % virtual</span></div><p class="dpie">Registro ' + S.registro + ' · Secretaría de Educación de Yumbo</p></article>' +
      '<div class="dsello" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#circ">ALIANZA ACADÉMICA · ADH × SEMPLY · 2026 · </textPath></text></svg><b>×</b></div>';
    var cards = A.$$('.dcard', cont);
    if (hayGsap && !A.reduce) {
      gsap.timeline({ scrollTrigger: { trigger: cont, start: 'top 90%', end: 'center 50%', scrub: 1 } })
        .from(cards[0], { xPercent: -22, yPercent: -10, rotate: -14 }, 0)
        .from(cards[1], { xPercent: 22, yPercent: 10, rotate: 14 }, 0)
        .from(A.$('.dsello', cont), { scale: 0, rotate: -120 }, .35);
    }
    if (!tactil && !A.reduce) {
      cont.addEventListener('pointermove', function (e) {
        var r = cont.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        cont.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg'); cont.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
      });
      cont.addEventListener('pointerleave', function () { cont.style.setProperty('--rx', '0deg'); cont.style.setProperty('--ry', '0deg'); });
    }
    cards.forEach(function (c) { c.addEventListener('pointerenter', function () { cards.forEach(function (o) { o.classList.toggle('frente', o === c); }); }); });
  };

  function suave() {
    if (reduce || !window.Lenis) return;
    var l = A.lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      l.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { l.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { l.raf(t); requestAnimationFrame(raf); })(0);
    }
    A.$$('a[href^="#"], a[href^="index.html#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var hash = a.getAttribute('href').split('#')[1];
        if (!hash) return;
        if (a.getAttribute('href').indexOf('index.html') === 0 && pagina !== 'inicio') return;
        var t = document.getElementById(hash); if (!t) return;
        e.preventDefault(); l.scrollTo(t, { offset: document.querySelector('.indice') ? -140 : -80 }); history.replaceState(null, '', '#' + hash);
      });
    });
  }

  cabecera();
  pie();
  A.listo = function () { A.revelar(); A.contar(); A.magnetico(); suave(); };
})();
