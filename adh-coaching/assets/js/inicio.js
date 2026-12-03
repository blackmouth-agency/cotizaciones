(function () {
  var A = window.ADH, $ = A.$, $$ = A.$$, reduce = A.reduce, IC = A.IC;
  var tactil = matchMedia('(hover: none)').matches;
  var hayGsap = !!(window.gsap && window.ScrollTrigger);
  if (hayGsap) gsap.registerPlugin(ScrollTrigger);

  /* enlaces */
  $$('[data-wa]').forEach(function (a) { a.href = A.wa(a.dataset.wa); });
  $$('[data-pensum]').forEach(function (a) { a.href = A.CONTACTO.pensum; });
  $$('[data-plataforma]').forEach(function (a) { a.href = A.CONTACTO.plataforma; });
  $$('[data-video-modal]').forEach(function (b) { b.addEventListener('click', function () { A.videoModal(b.dataset.videoModal); }); });
  $$('.video[data-video]').forEach(A.videoFachada);

  /* sellos del héroe */
  $('#sellos').insertAdjacentHTML('beforeend', A.ALIADOS.slice(0, 3).map(function (a, i) {
    return '<a class="sello' + (a.nuevo ? ' nuevo' : '') + '" style="animation:entra 1s ' + (.6 + i * .1) + 's both cubic-bezier(.22,1,.36,1)" href="' + a.url + '"' + (/^http/.test(a.url) ? ' target="_blank" rel="noopener"' : '') + '><span>' + a.rol + '</span><img src="' + a.img + '" alt="' + A.esc(a.n) + '"></a>';
  }).join(''));

  /* título del héroe */
  if (hayGsap && !reduce) {
    gsap.from('.heroe h1 .l > span', { yPercent: 110, rotate: 4, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .15 });
  }

  /* carrusel cilíndrico */
  (function () {
    var zona = $('#cilindro-zona'), cil = $('#cilindro'), n = A.PROMOS.length;
    cil.innerHTML = A.PROMOS.map(function (p) { return '<figure><img src="' + p[0] + '" alt="' + A.esc(p[1]) + '" loading="lazy" draggable="false"></figure>'; }).join('');
    var figs = $$('figure', cil), ang = 0, vel = reduce ? 0 : .06, arr = null, radio = 0;
    function medir() { var w = figs[0].getBoundingClientRect().width || 400; radio = Math.round((w / 2) / Math.tan(Math.PI / n)) + 40; }
    function pintar() {
      figs.forEach(function (f, i) {
        var a = ang + i * 360 / n, rad = a * Math.PI / 180, cos = Math.cos(rad);
        f.style.transform = 'rotateY(' + a + 'deg) translateZ(' + radio + 'px)';
        f.style.filter = 'brightness(' + (0.45 + 0.55 * Math.max(0, cos)) + ')';
        f.style.zIndex = Math.round(cos * 100);
      });
      cil.style.transform = 'translateZ(' + (-radio) + 'px)';
    }
    medir(); addEventListener('resize', function () { medir(); pintar(); });
    zona.addEventListener('pointerdown', function (e) { arr = { x: e.clientX, v: 0 }; zona.setPointerCapture(e.pointerId); });
    zona.addEventListener('pointermove', function (e) { if (!arr) return; var dx = e.clientX - arr.x; ang += dx * .25; arr.v = dx * .25; arr.x = e.clientX; });
    zona.addEventListener('pointerup', function () { if (arr) vel = arr.v * .9 || vel; arr = null; });
    zona.addEventListener('pointercancel', function () { arr = null; });
    var visible = false;
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) bucle(); }).observe(zona);
    var ultimoY = scrollY, corr = false;
    function bucle() {
      if (corr) return; corr = true;
      (function paso() {
        if (!visible) { corr = false; return; }
        if (!arr) { var dy = scrollY - ultimoY; vel += dy * .004; vel += ((reduce ? 0 : .06) - vel) * .03; ang += vel; }
        ultimoY = scrollY;
        pintar(); requestAnimationFrame(paso);
      })();
    }
    pintar();
  })();

  /* cifras */
  $('#cifras').innerHTML = A.CIFRAS.map(function (c, i) { return '<div class="cifra rv" style="--d:' + i * .08 + 's"><b data-contar="' + c[0] + '">' + c[0] + '</b><span>' + c[1] + '</span></div>'; }).join('');

  /* dominios del observador */
  (function () {
    var cols = ['#1F273C', '#285B8B', '#31A3CA'], pos = [[200, 160], [128, 285], [272, 285]], tpos = [[200, 105], [92, 330], [308, 330]];
    var svg = '<svg viewBox="-24 -10 448 430" role="img" aria-label="Lenguaje, emoción y cuerpo se cruzan en el observador"><defs><radialGradient id="dg" cx="50%" cy="40%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
      A.DOMINIOS.map(function (d, i) { return '<g class="dom-c" data-i="' + i + '"><circle cx="' + pos[i][0] + '" cy="' + pos[i][1] + '" r="118" fill="' + cols[i] + '" fill-opacity=".86"/><circle cx="' + pos[i][0] + '" cy="' + pos[i][1] + '" r="118" fill="url(#dg)"/></g>'; }).join('') +
      A.DOMINIOS.map(function (d, i) { return '<text class="dom-t" x="' + tpos[i][0] + '" y="' + tpos[i][1] + '" text-anchor="middle">' + d.n + '</text>'; }).join('') +
      '<circle cx="200" cy="243" r="44" fill="#fff"/><text class="dom-centro" x="200" y="241" text-anchor="middle">el</text><text class="dom-centro" x="200" y="266" text-anchor="middle" style="font-size:19px">observador</text></svg>';
    $('#dominios').innerHTML = svg;
    var tabs = $('#dom-tabs'), panel = $('#dom-panel');
    tabs.innerHTML = A.DOMINIOS.map(function (d, i) { return '<button role="tab" id="dt-' + i + '" aria-controls="dom-panel" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + d.n + '</button>'; }).join('');
    var grupos = $$('.dom-c');
    function sel(i) {
      var d = A.DOMINIOS[i];
      $$('button', tabs).forEach(function (b, j) { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'dt-' + i);
      panel.innerHTML = '<h3>' + d.n + '</h3><p>' + d.d + '</p><p class="ej">' + d.ej + '</p>';
      grupos.forEach(function (g, j) { g.querySelector('circle').setAttribute('r', j === i ? 132 : 112); g.style.opacity = j === i ? 1 : .55; });
      if (hayGsap && !reduce) gsap.from(panel.children, { y: 16, opacity: 0, duration: .6, stagger: .06, ease: 'power3.out' });
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) sel(+b.dataset.i); });
    tabs.addEventListener('keydown', function (e) { var bs = $$('button', tabs), i = bs.indexOf(document.activeElement); if (i < 0) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = (i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length; bs[n].focus(); sel(n); } });
    grupos.forEach(function (g) { g.addEventListener('click', function () { sel(+g.dataset.i); }); g.addEventListener('mouseenter', function () { if (!tactil) sel(+g.dataset.i); }); });
    sel(0);
  })();

  /* órdenes de aprendizaje */
  (function () {
    var ord = $('#ordenes'), cad = $('#cadena'), desc = $('#osar-d'), marca = $('.marca', ord);
    ord.insertAdjacentHTML('beforeend', A.ORDENES.map(function (o, i) { return '<button role="tab" aria-selected="' + (i === 1) + '" data-i="' + i + '">' + o.corto + '</button>'; }).join(''));
    var fl = '<svg class="fl" viewBox="0 0 46 24"><path d="M2 12h38M32 4l8 8-8 8"/></svg>';
    function sel(i) {
      var o = A.ORDENES[i], bs = $$('button', ord), b = bs[i];
      bs.forEach(function (x, j) { x.setAttribute('aria-selected', i === j); });
      marca.style.left = b.offsetLeft + 'px'; marca.style.width = b.offsetWidth + 'px';
      var vivo = i === 0 ? [0, 1, 0] : [1, 1, 1];
      cad.innerHTML = '<div class="eslabon' + (vivo[0] ? ' vivo' : '') + '"><small>Observador</small><b>' + o.obs + '</b></div>' + fl +
        '<div class="eslabon' + (vivo[1] ? ' vivo' : '') + '"><small>Acción</small><b>' + o.acc + '</b></div>' + fl +
        '<div class="eslabon' + (i > 0 ? ' vivo' : '') + '"><small>Resultado</small><b>' + o.res + '</b></div>';
      desc.innerHTML = '<b>' + o.n + '.</b> ' + o.d;
      if (hayGsap && !reduce) gsap.from($$('.eslabon', cad), { y: 22, opacity: 0, duration: .7, stagger: .12, ease: 'power3.out' });
    }
    ord.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) sel(+b.dataset.i); });
    addEventListener('resize', function () { var b = $('[aria-selected="true"]', ord); if (b) { marca.style.left = b.offsetLeft + 'px'; marca.style.width = b.offsetWidth + 'px'; } });
    requestAnimationFrame(function () { sel(1); });
  })();

  /* camino de 10 unidades */
  (function () {
    var pista = $('#camino-pista'), romano = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
    pista.innerHTML = A.UNIDADES.map(function (u, i) {
      return '<article class="mes" data-n="' + (i + 1) + '"><small>Unidad ' + romano[i] + '</small><h3>' + u[0] + '</h3><ul>' + u[1].slice(0, 5).map(function (t) { return '<li>' + t + '</li>'; }).join('') + (u[1].length > 5 ? '<li>y ' + (u[1].length - 5) + ' temas más</li>' : '') + '</ul></article>';
    }).join('') + '<article class="mes fin"><small>Al final del camino</small><h3>Coach ontológico certificado</h3><p style="margin:0;color:rgba(255,255,255,.9)">416 horas, prácticas supervisadas y un certificado con aval internacional.</p><a class="btn claro chico" href="#certificacion" style="width:fit-content">Ver el certificado</a></article>';
    var pin = $('#camino-pin'), riel = $('#riel');
    if (hayGsap && !reduce && innerWidth > 900) {
      var dist = function () { return pista.scrollWidth - innerWidth + 40; };
      var tw = gsap.to(pista, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: '#camino', start: 'top top', end: function () { return '+=' + dist(); }, pin: pin, scrub: .8, invalidateOnRefresh: true, onUpdate: function (s) { riel.style.transform = 'scaleX(' + s.progress + ')'; } } });
      $$('.mes', pista).forEach(function (m) {
        gsap.from(m, { opacity: .3, scale: .9, rotateY: -14, transformPerspective: 900, ease: 'none', scrollTrigger: { trigger: m, containerAnimation: tw, start: 'left 100%', end: 'left 60%', scrub: true } });
      });
    } else {
      pin.style.height = 'auto'; pista.style.overflowX = 'auto'; pista.style.scrollSnapType = 'x mandatory';
      $$('.mes', pista).forEach(function (m) { m.style.scrollSnapAlign = 'start'; });
      pista.addEventListener('scroll', function () { riel.style.transform = 'scaleX(' + (pista.scrollLeft / Math.max(1, pista.scrollWidth - pista.clientWidth)) + ')'; }, { passive: true });
    }
  })();

  /* certificado: inclinación y giro */
  (function () {
    var t = $('#tarjeta'), giro = 0, rx = 0, ry = 0, bs = $$('[data-cara]');
    function aplicar() { t.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + (giro * 180 + ry) + 'deg)'; }
    function cara(i) { giro = i; bs.forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.cara === i); }); aplicar(); }
    t.addEventListener('click', function () { cara(giro ? 0 : 1); });
    bs.forEach(function (b) { b.addEventListener('click', function () { cara(+b.dataset.cara); }); });
    if (!tactil && !reduce) {
      t.parentElement.addEventListener('pointermove', function (e) {
        var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ry = (x - .5) * 18; rx = (.5 - y) * 12; t.style.transition = 'transform .25s ease-out'; aplicar();
        $$('.brillo', t).forEach(function (b) { b.style.setProperty('--bx', (x * 100) + '%'); b.style.setProperty('--by', (y * 100) + '%'); });
      });
      t.parentElement.addEventListener('pointerleave', function () { rx = ry = 0; t.style.transition = ''; aplicar(); });
    }
    if (hayGsap && !reduce) gsap.from(t, { rotateY: -60, rotateX: 20, scale: .85, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 80%' } });
  })();

  /* alianza */
  A.duo($('#piezas'));

  /* coaches */
  (function () {
    var r = A.COACHES[0];
    $('#lider').innerHTML = '<img src="assets/img/coaches/' + r.k + '.webp?v=2" alt=""' + r.n + '" loading="lazy"><div class="datos"><span class="ceja" style="color:#8FD6EE">Fundador</span><h3 style="margin-top:12px">' + r.n + '</h3><span class="rol">' + r.r + '</span><ul>' + r.b.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    var rej = $('#rejilla');
    rej.innerHTML = A.COACHES.slice(1).map(function (c, i) {
      return '<button class="coach rv" style="--d:' + (i % 6) * .05 + 's" type="button" aria-expanded="false"><span class="mas-i" aria-hidden="true">+</span><span class="foto"><img src="assets/img/coaches/' + c.k + '.webp?v=2" alt="" loading="lazy" width="600" height="660"></span><span class="pie"><b>' + c.n + '</b><span>' + c.r + '</span></span><span class="bio"><b>' + c.n + '</b><ul>' + c.b.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></span></button>';
    }).join('');
    rej.addEventListener('click', function (e) {
      var b = e.target.closest('.coach'); if (!b) return;
      var abrir = !b.classList.contains('abierto');
      $$('.coach.abierto', rej).forEach(function (x) { x.classList.remove('abierto'); x.setAttribute('aria-expanded', 'false'); });
      b.classList.toggle('abierto', abrir); b.setAttribute('aria-expanded', abrir);
    });
    if (!tactil) {
      rej.addEventListener('mouseover', function (e) { var b = e.target.closest('.coach'); if (b && !b.classList.contains('abierto')) { $$('.coach.abierto', rej).forEach(function (x) { x.classList.remove('abierto'); x.setAttribute('aria-expanded', 'false'); }); } });
    }
  })();

  /* mapa de sedes */
  (function () {
    var CO = [[-71.67, 12.46], [-72.25, 11.95], [-72.9, 11.55], [-73.6, 11.27], [-74.2, 11.25], [-74.8, 11.05], [-75.3, 10.75], [-75.55, 10.4], [-75.7, 9.45], [-76.25, 9.3], [-76.8, 8.6], [-76.75, 8.1], [-77.36, 8.67], [-77.9, 7.2], [-77.5, 6.6], [-77.4, 6.2], [-77.35, 5.5], [-77.5, 4.5], [-77.1, 3.9], [-77.5, 3.3], [-77.9, 2.6], [-78.75, 1.8], [-78.85, 1.45], [-78.1, .85], [-77.6, .8], [-77.0, .4], [-76.2, .25], [-75.3, -.1], [-74.4, -.5], [-73.6, -1.25], [-72.9, -2.45], [-71.6, -2.2], [-70.3, -2.6], [-70.05, -2.75], [-70.0, -4.2], [-69.95, -4.23], [-69.4, -1.1], [-69.6, -.6], [-70.05, .6], [-69.2, .65], [-69.4, 1.05], [-68.2, 1.75], [-67.3, 2.0], [-67.85, 2.8], [-67.3, 3.4], [-67.6, 3.7], [-67.8, 4.5], [-67.5, 6.2], [-69.0, 6.1], [-70.1, 6.95], [-70.75, 7.08], [-71.9, 7.0], [-72.45, 7.9], [-72.8, 9.1], [-72.9, 10.4], [-72.4, 11.1], [-71.95, 11.65], [-71.32, 11.85]];
    var mapa = $('#mapa'), cv = $('#mapa-c'), ctx = cv.getContext('2d');
    var X0 = -79.4, X1 = -66.4, Y0 = -4.6, Y1 = 12.9;
    function proy(lon, lat, w, h) { return [(lon - X0) / (X1 - X0) * w, (Y1 - lat) / (Y1 - Y0) * h]; }
    function dentro(x, y) { var c = false; for (var i = 0, j = CO.length - 1; i < CO.length; j = i++) { var a = CO[i], b = CO[j]; if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) c = !c; } return c; }
    var puntos = [];
    for (var lat = Y1; lat > Y0; lat -= .32) for (var lon = X0; lon < X1; lon += .32) if (dentro(lon, lat)) puntos.push([lon, lat]);
    var sel = 7, w, h, dpr = Math.min(devicePixelRatio, 2), t0 = performance.now(), visible = false;
    var pins = A.SEDES.map(function (s, i) {
      var b = document.createElement('button'); b.className = 'pin' + (s[0] === 'Tuluá' || s[0] === 'Cali' ? ' izq' : ''); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.style.setProperty('--d', (i * .27) + 's');
      b.innerHTML = '<i></i><span>' + s[0] + '</span>'; b.addEventListener('click', function () { elegir(i); }); mapa.appendChild(b); return b;
    });
    function tam() { var r = mapa.getBoundingClientRect(); w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; A.SEDES.forEach(function (s, i) { var p = proy(s[2], s[1], w, h); pins[i].style.left = p[0] + 'px'; pins[i].style.top = p[1] + 'px'; }); }
    function dibujar(now) {
      var t = (now - t0) / 1000, s = A.SEDES[sel], c = proy(s[2], s[1], w, h);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      var paso = w / ((X1 - X0) / .32), rad = Math.max(1.2, paso * .3);
      puntos.forEach(function (p) {
        var q = proy(p[0], p[1], w, h), d = Math.hypot(q[0] - c[0], q[1] - c[1]);
        var ola = reduce ? 0 : Math.max(0, 1 - Math.abs(d - ((t * 160) % (w * 1.2))) / 40);
        var cerca = Math.max(0, 1 - d / (w * .35));
        ctx.globalAlpha = .18 + cerca * .5 + ola * .5;
        ctx.fillStyle = cerca > .2 || ola > .2 ? '#8FD6EE' : '#3E6E9E';
        ctx.beginPath(); ctx.arc(q[0], q[1], rad * (1 + ola * .6), 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = .55; ctx.strokeStyle = '#31A3CA'; ctx.lineWidth = 1;
      A.SEDES.forEach(function (o, i) { if (i === sel) return; var p = proy(o[2], o[1], w, h); ctx.beginPath(); ctx.setLineDash([3, 5]); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo((c[0] + p[0]) / 2 + 20, (c[1] + p[1]) / 2 - 30, p[0], p[1]); ctx.stroke(); });
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    function bucle() { if (!visible) return; dibujar(performance.now()); if (!reduce) requestAnimationFrame(bucle); }
    var lista = $('#ciudades'), card = $('#sede-card');
    lista.innerHTML = A.SEDES.map(function (s, i) { return '<button type="button" aria-pressed="false" data-i="' + i + '">' + s[0] + '</button>'; }).join('');
    lista.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) elegir(+b.dataset.i); });
    function elegir(i) {
      sel = i; var s = A.SEDES[i];
      pins.forEach(function (p, j) { p.setAttribute('aria-pressed', i === j); });
      $$('button', lista).forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); });
      card.innerHTML = '<div><span>Sede</span><b>' + s[0] + '</b><span>Un fin de semana al mes · sábado y domingo</span></div><a class="btn wa chico" target="_blank" rel="noopener" href="' + A.wa('Hola, quiero información de las clases presenciales en ' + s[0] + '.') + '">' + IC.wa + 'Fechas en ' + s[0] + '</a>';
      if (reduce) dibujar(performance.now());
    }
    tam(); elegir(sel);
    addEventListener('resize', function () { tam(); if (reduce) dibujar(performance.now()); });
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) { tam(); bucle(); } }).observe(mapa);

    var vc = $('#ver-cal'), marco = $('#cal-marco');
    vc.addEventListener('click', function () {
      var ab = !marco.classList.contains('abierto');
      if (ab && !marco.firstChild) marco.innerHTML = '<iframe src="' + A.CONTACTO.calendario + '" title="Calendario de clases presenciales de ADH Coaching" loading="lazy"></iframe>';
      marco.classList.toggle('abierto', ab); vc.setAttribute('aria-expanded', ab); vc.textContent = ab ? 'Ocultar calendario' : 'Ver calendario de clases';
      setTimeout(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }, 950);
    });
  })();

  /* ¿es para ti? */
  (function () {
    var l = $('#pt-lista'), res = $('#pt-res'), marcados = [];
    l.innerHTML = A.PARA_TI.map(function (p, i) { return '<button type="button" aria-pressed="false" data-i="' + i + '"><i>' + IC.check + '</i>' + p + '</button>'; }).join('');
    function pintar() {
      var n = marcados.length, pct = Math.round(n / A.PARA_TI.length * 100);
      var tit = n === 0 ? 'Empieza por marcar una' : n <= 2 ? 'Hay algo que quiere moverse' : n <= 4 ? 'Este programa es para ti' : 'Es tu momento';
      var txt = n === 0 ? 'Cada frase que marques es una señal. No hay respuestas correctas: solo lo que sientes hoy.' : n <= 2 ? 'Ya diste el primer paso: declararlo. El coaching ontológico te ayuda a convertir esa inquietud en una meta clara.' : 'Lo que marcaste es exactamente lo que trabajamos en los 10 meses de formación. Hablemos y te contamos cómo empezar.';
      var msg = 'Hola, hice el test «¿Es para ti?» en la web de ADH Coaching y me identifiqué con: ' + marcados.map(function (i) { return '«' + A.PARA_TI[i] + '»'; }).join(', ') + '. Quiero saber más de la certificación.';
      res.innerHTML = '<span class="ceja">Tu resultado</span><div class="pt-medidor"><i style="width:' + pct + '%"></i></div><h3>' + tit + '</h3><p>' + txt + '</p>' + (n ? '<a class="btn wa" target="_blank" rel="noopener" href="' + A.wa(msg) + '">' + IC.wa + 'Enviar mi resultado</a>' : '');
    }
    l.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var i = +b.dataset.i, k = marcados.indexOf(i);
      if (k < 0) marcados.push(i); else marcados.splice(k, 1);
      b.setAttribute('aria-pressed', k < 0); pintar();
    });
    pintar();
  })();

  /* libro 3D + formulario */
  (function () {
    $('#cinta-promo').textContent = A.CONTACTO.promo;
    var esc = $('#libro-esc'), libro = $('#libro3d'), tapa = $('.tapa', libro);
    if (!reduce) {
      var t0 = performance.now(), ptr = null, vis = false;
      esc.addEventListener('pointermove', function (e) { var r = esc.getBoundingClientRect(); ptr = [(e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5]; });
      esc.addEventListener('pointerleave', function () { ptr = null; });
      new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) paso(); }).observe(esc);
      var cur = [-28, 6];
      function paso() {
        if (!vis) return;
        var t = (performance.now() - t0) / 1000;
        var obj = ptr ? [ptr[0] * 60 - 10, -ptr[1] * 25] : [-28 + Math.sin(t * .6) * 14, 6 + Math.sin(t * .8) * 3];
        cur[0] += (obj[0] - cur[0]) * .06; cur[1] += (obj[1] - cur[1]) * .06;
        libro.style.transition = 'none'; libro.style.transform = 'rotateY(' + cur[0] + 'deg) rotateX(' + cur[1] + 'deg) translateY(' + Math.sin(t * 1.1) * 6 + 'px)';
        tapa.style.setProperty('--brillo', (cur[0] * 3) + '%');
        requestAnimationFrame(paso);
      }
    }
    var f = $('#form-libro'), g = $('#gracias');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      $$('input', f).forEach(function (i) { var v = i.value.trim(), bien = !!v && (i.type !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) && (i.type !== 'tel' || v.replace(/\D/g, '').length >= 7); i.setAttribute('aria-invalid', !bien); if (!bien && ok) { i.focus(); ok = false; } });
      if (!ok) return;
      var d = Object.fromEntries(new FormData(f));
      var msg = 'Hola, quiero recibir el libro gratis «160 preguntas de coaching».\nNombre: ' + d.nombre + '\nCorreo: ' + d.correo + '\nWhatsApp: ' + d.whatsapp + '\nPaís: ' + d.pais + '\nCiudad: ' + d.ciudad;
      f.style.display = 'none';
      g.innerHTML = '<h3 style="font-size:26px;font-weight:900;text-transform:uppercase;margin-bottom:10px">¡Listo, ' + A.esc(d.nombre.split(' ')[0]) + '!</h3><p>Envíanos el mensaje por WhatsApp y te compartimos el libro de inmediato.</p><a class="btn wa" target="_blank" rel="noopener" href="' + A.wa(msg) + '">' + IC.wa + 'Recibir mi libro</a>';
      g.classList.add('ver');
      if (!reduce) { libro.style.transition = 'transform 1.4s cubic-bezier(.22,1,.36,1)'; libro.style.transform = 'rotateY(330deg) rotateX(4deg)'; }
    });
  })();

  /* valores */
  $('#val-grid').innerHTML = A.VALORES.map(function (v, i) { return '<article class="valor rv" style="--d:' + (i % 3) * .08 + 's"><small>0' + (i + 1) + '</small><h3>' + v[0] + '</h3><p>' + v[1] + '</p></article>'; }).join('');

  /* preguntas */
  (function () {
    var l = $('#faq-lista');
    l.innerHTML = A.FAQ.map(function (q, i) { return '<div class="faq-item' + (i === 0 ? ' abierto' : '') + '"><button type="button" aria-expanded="' + (i === 0) + '" aria-controls="fr-' + i + '" id="fq-' + i + '">' + q[0] + '<i aria-hidden="true"></i></button><div class="resp" id="fr-' + i + '" role="region" aria-labelledby="fq-' + i + '"><div><p>' + q[1] + '</p></div></div></div>'; }).join('');
    l.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var it = b.parentElement, ab = !it.classList.contains('abierto');
      it.classList.toggle('abierto', ab); b.setAttribute('aria-expanded', ab);
      setTimeout(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }, 600);
    });
    $('#faq-buscar').addEventListener('input', function (e) {
      var q = e.target.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      $$('.faq-item', l).forEach(function (it, i) { var t = (A.FAQ[i][0] + ' ' + A.FAQ[i][1]).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); var ok = !q || q.split(/\s+/).every(function (p) { return t.indexOf(p) >= 0; }); it.style.display = ok ? '' : 'none'; if (q && ok) { it.classList.add('abierto'); $('button', it).setAttribute('aria-expanded', 'true'); } });
    });
  })();

  A.listo();
  addEventListener('load', function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
})();
