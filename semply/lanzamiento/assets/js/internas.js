/* Semply · páginas internas: nosotros, oferta académica, cómo funciona, preguntas, inscripciones y contacto */
(function () {
  var S = window.SMP, $ = S.$, $$ = S.$$, pag = S.pagina(), C = S.CONTACTO;
  var hero = $('.p-hero');
  S.iniciarComun(function () { return hero ? hero.offsetHeight - 90 : 40; });

  /* ---------- hero: figura 3D con las piezas en L y título que entra palabra por palabra (29-nov-2026) ---------- */
  (function () {
    if (!hero || hero.classList.contains('post-hero')) return;
    var FIG = { nosotros: 'corazon', oferta: 'dos', funciona: 'escalera', preguntas: 'pregunta', inscripcion: 'check', contacto: 'burbuja', gracias: 'check', legal: 'escudo', noexiste: 'suelto', blog: 'libro' };
    var fig = FIG[pag]; if (!fig) return;
    var raiz = document.body.dataset.raiz || '';
    // opción B: palabra gigante detrás de una persona del equipo
    var ESC = { nosotros: ['EQUIPO', 'grupo'], oferta: ['APRENDE', 'sebastian'], funciona: ['PASOS', 'joaquin'], preguntas: ['¿DUDAS?', 'diego'], inscripcion: ['CUPO', 'jhon'],
      contacto: ['HOLA', 'karol'], blog: ['IDEAS', 'edeyson'], gracias: ['¡LISTO!', 'grupo'], legal: ['CLARO', ''], noexiste: ['404', ''] };
    if (S.HERO !== '3d' && ESC[pag]) {
      var e = ESC[pag], pz = function (cl, col) { return '<i class="esc-pz ' + cl + '"><svg viewBox="0 0 60 60"><path d="M4 4h18v34h34v18H4z" fill="' + col + '"/></svg></i>'; };
      var rojo = hero.classList.contains('rojo');
      var st = document.createElement('div'); st.className = 'p-hero-esc js-esc' + (e[1] ? '' : ' sin-persona') + (e[1] === 'grupo' ? ' es-grupo' : ''); st.setAttribute('aria-hidden', 'true');
      st.innerHTML = '<div class="esc-palabra" data-w="' + e[0] + '"><span>' + e[0] + '</span></div>' +
        (e[1] ? '<img class="esc-persona" src="' + raiz + 'assets/img/hero-persona/' + e[1] + '.webp" data-p="' + e[1] + '" alt="" width="1000" height="1100" fetchpriority="high">' : '') +
        pz('z1', rojo ? '#FFC225' : '#F10E3B') + pz('z2', '#ffffff') + pz('z3', rojo ? '#373435' : '#FFC225') + pz('z4', rojo ? '#FFC225' : '#F10E3B');
      hero.appendChild(st); hero.classList.add('con-esc');
      var sello0 = $('.burst', hero); if (sello0) st.appendChild(sello0);
      if (!S.reducir) {
        var mx = 0, my = 0, tx = 0, ty = 0, sc = 0, corre = false;
        function pinta() { mx += (tx - mx) * 0.08; my += (ty - my) * 0.08; st.style.setProperty('--mx', mx.toFixed(3)); st.style.setProperty('--my', my.toFixed(3)); st.style.setProperty('--sc', sc.toFixed(3));
          if (Math.abs(tx - mx) + Math.abs(ty - my) > 0.002) requestAnimationFrame(pinta); else corre = false; }
        function mover() { if (!corre) { corre = true; requestAnimationFrame(pinta); } }
        if (!S.tactil) hero.addEventListener('pointermove', function (ev) { var r = hero.getBoundingClientRect(); tx = (ev.clientX - r.left) / r.width * 2 - 1; ty = (ev.clientY - r.top) / r.height * 2 - 1; mover(); });
        hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; mover(); });
        window.addEventListener('scroll', function () { var r = hero.getBoundingClientRect(); sc = Math.min(1, Math.max(0, -r.top / r.height)); st.style.setProperty('--sc', sc.toFixed(3)); }, { passive: true });
      }
    }
    if (S.HERO !== '3d') { partirTitulo(); return; }
    var c = document.createElement('div'); c.className = 'p-hero-3d js-hero3d'; c.dataset.figura = fig; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<img class="h3d-foto" src="' + raiz + 'assets/img/hero/' + fig + (hero.classList.contains('rojo') ? '-r' : '') + '.webp" alt="" width="900" height="900">';
    hero.appendChild(c); hero.classList.add('con-3d');
    var sello = $('.burst', hero); if (sello) c.appendChild(sello);   // el sello va en la esquina de la figura, no sobre el texto
    partirTitulo();
    function partirTitulo() {
    var h1 = $('h1', hero), n = 0;
    if (h1 && !S.reducir && !h1.querySelector('.pw')) {
      (function partir(el) {
        Array.prototype.slice.call(el.childNodes).forEach(function (nd) {
          if (nd.nodeType === 3) {
            var f = document.createDocumentFragment();
            nd.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w) return;
              if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
              var sp = document.createElement('span'); sp.className = 'pw'; sp.style.setProperty('--i', n++); sp.textContent = w; f.appendChild(sp);
            });
            el.replaceChild(f, nd);
          } else if (nd.nodeType === 1) partir(nd);
        });
      })(h1);
      hero.classList.add('h1-entra');
    }
    }
    // el 3D solo en pantallas grandes con puntero fino; en el celular queda la imagen fija
    if (S.movil || S.reducir || !window.WebGLRenderingContext) return;
    function cargar() {
      if (!document.querySelector('script[type=importmap]')) {
        var im = document.createElement('script'); im.type = 'importmap';
        im.textContent = JSON.stringify({ imports: { three: 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js', 'three/addons/': 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/' } });
        document.head.appendChild(im);
      }
      var sc = document.createElement('script'); sc.type = 'module'; sc.src = raiz + 'assets/js/hero3d.js?v=1'; document.head.appendChild(sc);
    }
    if (document.readyState === 'complete') setTimeout(cargar, 200); else window.addEventListener('load', function () { setTimeout(cargar, 200); });
  })();
  var b = $('.js-burst-p');
  if (b) b.outerHTML = { nosotros: S.burst('100%<small>virtual</small>', '#FFC225', '#373435', 130), oferta: S.burst('1.200<small>horas</small>', '#FFC225', '#373435', 140), funciona: S.burst('5<small>pasos</small>', '#F10E3B', '#fff', 130), preguntas: S.burst('¿?', '#FFC225', '#373435', 120), inscripcion: S.burst('¡Abiertas!', '#F10E3B', '#fff', 130), contacto: S.burst('Hola<small>¿qué tal?</small>', '#FFC225', '#373435', 120), gracias: S.burst('¡Listo!', '#FFC225', '#373435', 130), noexiste: S.burst('404', '#FFC225', '#373435', 130), blog: S.burst('Lee<small>y aplica</small>', '#FFC225', '#373435', 130) }[pag] || '';
  var TIPOS = [['Grabadas', '#F10E3B'], ['En vivo', '#FFC225'], ['Práctica', '#373435'], ['Evaluación', '#9b9591']];
  // barra apilada de horas: [grabadas, en vivo, práctica, evaluación]
  function barra(h, con) {
    var t = h.reduce(function (a, v) { return a + v; }, 0);
    return '<div class="apilada">' + h.map(function (v, i) { return v ? '<i style="--w:' + (v / t * 100) + '%;--c:' + TIPOS[i][1] + '" title="' + TIPOS[i][0] + ': ' + v + ' h">' + (con ? '<span>' + v + ' h</span>' : '') + '</i>' : ''; }).join('') + '</div>' +
      (con ? '<div class="leyenda">' + TIPOS.map(function (x, i) { return '<span style="--c:' + x[1] + '">' + x[0] + ' · <b>' + h[i] + ' h</b></span>'; }).join('') + '</div>' : '');
  }

  /* ---------- nosotros ---------- */
  if (pag === 'nosotros') {
    $('.js-equipo').innerHTML = S.EQUIPO.map(S.tarjetaEquipo).join(''); S.revelar();
    // misión y visión: las palabras entran una tras otra y luego se subrayan las claves
    $$('.js-palabras').forEach(function (el) {
      var i = 0, m = 0;
      (function partir(nodo) {
        [].slice.call(nodo.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var f = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w) return;
              if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
              var s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = w; f.appendChild(s);
            });
            n.parentNode.replaceChild(f, n);
          } else if (n.nodeType === 1) { if (n.tagName === 'MARK') n.style.setProperty('--m', m++); partir(n); }
        });
      })(el);
      if (S.reducir) { el.classList.add('ver'); return; }
      new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { el.classList.add('ver'); o.disconnect(); } }); }, { threshold: 0.3 }).observe(el);
    });
    // historia (corregida el 25-nov-2026): un riel se llena con el scroll y enciende los pasos uno por uno;
    // el contador y la barra siguen el avance real y en celular se quedan fijos arriba (.hist-medidor sticky)
    var riel = $('.js-hist'), pasos = $$('.js-hist .hist-paso'), num = $('.js-hist-n'), barra = $('.js-hist-barra'), ultK = -2;
    function pintarHist(k, prog) {
      riel.style.setProperty('--p', prog.toFixed(4));
      barra.style.transform = 'scaleX(' + Math.max(0.04, prog).toFixed(4) + ')';
      if (k === ultK) return; ultK = k;
      pasos.forEach(function (p, j) { p.classList.toggle('on', j <= k); p.classList.toggle('actual', j === k); });
      num.textContent = String(Math.max(k, 0) + 1).padStart(2, '0');
      num.classList.remove('cambia'); void num.offsetWidth; num.classList.add('cambia');
    }
    if (S.reducir) pintarHist(pasos.length - 1, 1);
    else {
      var pendH = false;
      var medirH = function () {
        pendH = false;
        var linea = innerHeight * (S.movil ? 0.62 : 0.55), k = -1;
        var top0 = riel.getBoundingClientRect().top + 8;
        var puntos = pasos.map(function (p) { return p.getBoundingClientRect().top + 14; });
        puntos.forEach(function (y, j) { if (y < linea) k = j; });
        var prog = Math.min(1, Math.max(0, (linea - top0) / (puntos[puntos.length - 1] - top0)));
        pintarHist(k, prog);
      };
      addEventListener('scroll', function () { if (!pendH) { pendH = true; requestAnimationFrame(medirH); } }, { passive: true });
      addEventListener('resize', medirH);
      medirH();
    }
    var simple = $('.js-simple');
    simple.addEventListener('click', function () { simple.classList.remove('wig'); void simple.offsetWidth; simple.classList.add('wig'); S.confeti(); setTimeout(function () { simple.classList.remove('wig'); }, 500); });
  }

  /* ---------- oferta académica ---------- */
  if (pag === 'oferta') {
    var cont = $('.js-modulos'), PM = window.SMP_MODULOS || [];
    function porNum(n) { return PM.filter(function (x) { return x.n === n; })[0]; }
    cont.innerHTML = S.MODULOS.map(function (m, i) {
      return '<article class="modp rv tilt" data-s="' + m.s + '" style="--d:' + (i % 3 * 0.05) + 's"><div class="modp-img"><img src="assets/img/cursos/' + m.img + '-sm.webp" alt="" loading="lazy"><span class="tag tag-y">Temario completo</span></div>' +
        '<div class="modp-c"><small>Módulo ' + String(m.num).padStart(2, '0') + ' · Semestre ' + m.s + ' · 100 h</small><h3>' + m.n + '</h3><p>' + m.d + '</p>' +
        '<div class="modp-acc"><a class="btn btn-s" href="' + m.plan + '" data-mira>Ver temario ' + S.ico(S.I.flecha, 'ico-f') + '</a><button class="btn btn-s btn-o js-ver-plan" data-k="' + m.num + '" data-mira>Resumen</button></div></div></article>';
    }).join('');
    var so = $('.js-semestres-o');
    if (so) {
      so.innerHTML = [1, 2].map(function (s) {
        return '<div class="semestre"><h3><span>Semestre ' + s + '</span><small>600 horas</small></h3><ol>' + S.MODULOS.filter(function (m) { return m.s === s; }).map(function (m, i) {
          return '<li class="mod con" style="--i:' + i + '" data-mira role="link" tabindex="0" data-href="' + m.plan + '"><b>' + String(m.num).padStart(2, '0') + '</b><span>' + m.n + '<small>' + m.d + '</small></span><em>Ver temario</em></li>';
        }).join('') + '</ol></div>';
      }).join('');
      so.addEventListener('click', function (e) { var li = e.target.closest('[data-href]'); if (li) location.href = li.dataset.href; });
      so.addEventListener('keydown', function (e) { var li = e.target.closest('[data-href]'); if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); location.href = li.dataset.href; } });
    }
    $$('.js-filtro button').forEach(function (bt) {
      bt.addEventListener('click', function () {
        $$('.js-filtro button').forEach(function (x) { x.classList.toggle('on', x === bt); });
        var s = bt.dataset.s; $$('.modp', cont).forEach(function (c) { c.style.display = s === '0' || c.dataset.s === s ? '' : 'none'; });
      });
    });
    var planEl = $('.js-plan'), tabs = $('.js-plan-tabs');
    tabs.innerHTML = PM.map(function (m) { return '<button data-k="' + m.n + '" title="' + S.esc(m.corto) + '">' + String(m.n).padStart(2, '0') + '</button>'; }).join('');
    function plan(k) {
      var m = porNum(+k); if (!m) return;
      $$('button', tabs).forEach(function (x) { x.classList.toggle('on', +x.dataset.k === m.n); });
      planEl.innerHTML = '<div class="plan-cab"><div><small>Módulo ' + String(m.n).padStart(2, '0') + ' · Semestre ' + m.s + ' · 100 horas · ' + m.unidades.length + ' unidades</small><h3>' + S.esc(m.corto) + '</h3><p class="plan-lema">' + S.esc(m.lema) + '</p></div>' + S.burst(m.horas[2] + '%<small>práctica</small>', '#FFC225', '#373435', 96) + '</div>' +
        '<div class="plan-tres"><div><h4>Para quién es</h4><p>' + S.esc(m.paraQuien) + '</p></div><div><h4>Qué necesitas</h4><ul>' + m.necesitas.map(function (r) { return '<li>' + S.esc(r) + '</li>'; }).join('') + '</ul></div><div><h4>Lo que vas a hacer</h4><p>' + S.esc(m.haras) + '</p></div></div>' +
        '<div class="plan-horas"><h4>Cómo se reparten las 100 horas</h4>' + barra(m.horas, true) + '</div>' +
        '<h4 class="plan-u-t">Unidades <small>Toca una para ver de qué se trata y el entregable</small></h4><ol class="unidades">' + m.unidades.map(function (u, i) {
          var t = u.h.reduce(function (a, v) { return a + v; }, 0);
          return '<li class="unidad' + (i === 0 ? ' abierta' : '') + '"><button class="unidad-bt" aria-expanded="' + (i === 0) + '" data-mira><b>U' + (i + 1) + '</b><span>' + S.esc(u.t) + '</span><em>' + String(t).replace('.', ',') + ' h</em>' + barra(u.h) + '<i class="mas">' + S.ico(S.I.mas) + '</i></button>' +
            '<div class="unidad-c"><div><p class="unidad-txt">' + S.esc(u.c) + '</p><div class="entregable"><small>Entregable</small><p>' + S.esc(u.e) + '</p></div></div></div></li>';
        }).join('') + '</ol>' +
        '<div class="plan-ir"><p>Herramientas, horas por unidad y el proyecto que sustentas al final, en el plan de estudios.</p><a class="btn" href="plan-de-estudios/#m' + m.n + '" data-mira>Ver el módulo completo ' + S.ico(S.I.flecha, 'ico-f') + '</a></div>';
    }
    plan(1);
    planEl.addEventListener('click', function (e) { var bt = e.target.closest('.unidad-bt'); if (!bt) return; var a = bt.parentNode.classList.toggle('abierta'); bt.setAttribute('aria-expanded', a); });
    $$('button', tabs).forEach(function (bt) { bt.addEventListener('click', function () { plan(bt.dataset.k); }); });
    cont.addEventListener('click', function (e) { var bt = e.target.closest('.js-ver-plan'); if (!bt) return; plan(bt.dataset.k); $('#plan').scrollIntoView({ behavior: S.reducir ? 'auto' : 'smooth' }); });
    var hm = /^#plan-(\d+)$/.exec(location.hash); if (hm) plan(hm[1]);
    S.revelar(); S.tilt();
  }

  /* ---------- cómo funciona ---------- */
  if (pag === 'funciona') {
    var PASOS = [
      ['Te inscribes', 'Llenas el formulario en dos minutos o nos escribes por WhatsApp. Nos cuentas qué te interesa aprender.', 'inscripcion.html', 'Ir al formulario'],
      ['Te contacta admisiones', 'El equipo de admisiones resuelve tus dudas: valor, formas de pago, fecha de inicio del próximo grupo, horarios y documentos.', S.waLink('Hola, quiero hablar con admisiones de Semply.'), 'Hablar con admisiones'],
      ['Haces tu matrícula', 'Formalizas tu cupo en el próximo grupo y recibes tu acceso a la plataforma.', '', ''],
      ['Estudias dos semestres', 'Seis módulos por semestre, de 100 horas cada uno. La mitad del tiempo es práctica sobre un negocio real, con un entregable por unidad.', 'oferta-academica.html', 'Ver los 12 módulos'],
      ['Sustentas y te certificas', 'Presentas tu proyecto integrador ante el panel de mentores y recibes el certificado de Técnico Laboral por Competencias en Marketing Digital e IA.', '#evaluacion', 'Cómo se aprueba']
    ];
    var rec = $('.js-recorrido'), pi = 0;
    function pintaRec() {
      rec.innerHTML = '<ol class="rec-pasos" role="tablist">' + PASOS.map(function (p, i) { return '<li><button class="' + (i === pi ? 'on' : '') + (i < pi ? ' hecho' : '') + '" data-i="' + i + '" role="tab" aria-selected="' + (i === pi) + '" data-mira><b>' + (i + 1) + '</b><span>' + p[0] + '</span></button></li>'; }).join('') + '</ol>' +
        '<div class="rec-det"><span class="rec-n">' + (pi + 1) + '</span><div><h3>' + PASOS[pi][0] + '</h3><p>' + PASOS[pi][1] + '</p>' + (PASOS[pi][2] ? '<a class="btn btn-s" href="' + PASOS[pi][2] + '"' + (PASOS[pi][2].indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + ' data-mira>' + PASOS[pi][3] + S.ico(S.I.flecha, 'ico-f') + '</a>' : '') + '</div><div class="rec-nav"><button class="js-rec-ant" aria-label="Paso anterior"' + (pi ? '' : ' disabled') + '>' + S.ico('<path d="M19 12H5M11 6l-6 6 6 6"/>') + '</button><button class="js-rec-sig" aria-label="Paso siguiente"' + (pi < PASOS.length - 1 ? '' : ' disabled') + '>' + S.ico(S.I.flecha) + '</button></div></div>';
      rec.style.setProperty('--avn', pi / (PASOS.length - 1));
    }
    pintaRec();
    rec.addEventListener('click', function (e) {
      var bt = e.target.closest('[data-i]'); if (bt) { pi = +bt.dataset.i; pintaRec(); }
      if (e.target.closest('.js-rec-sig') && pi < PASOS.length - 1) { pi++; pintaRec(); if (pi === PASOS.length - 1) S.confeti(); }
      if (e.target.closest('.js-rec-ant') && pi) { pi--; pintaRec(); }
    });

    // cómo se estudia a distancia: tres momentos de cada unidad
    var VIR = {
      grabadas: ['Clases grabadas', 'Cápsulas de 8 a 10 minutos con la teoría, casos reales y demostraciones. Las ves cuando quieras y las repites las veces que necesites.', S.ico(S.I.libro), 'A tu ritmo, cualquier día'],
      vivo: ['Sesiones en vivo', 'Talleres con tu docente y tu grupo para resolver dudas y avanzar en tu proyecto. Tienen horario fijo por grupo y quedan grabadas.', S.ico(S.I.chat), 'Horario que te confirma admisiones'],
      practica: ['Práctica y entregas', 'Construyes el entregable de cada unidad sobre un negocio real, lo subes a la plataforma y recibes retroalimentación con rúbrica.', S.ico(S.I.check), 'A tu ritmo, con fecha de entrega']
    };
    var sel = 'grabadas', res = $('.js-elige');
    function pintaElige() {
      var v = VIR[sel];
      res.innerHTML = '<div class="elige-tarj"><span class="elige-ic">' + v[2] + '</span><h3>' + v[0] + '</h3><p>' + v[1] + '</p><p class="elige-cuando">' + S.ico(S.I.reloj) + v[3] + '</p>' +
        '<p class="elige-nota">Solo necesitas computador o celular con buena conexión.</p><a class="btn btn-y btn-s" href="inscripcion.html" data-mira>Inscribirme ' + S.ico(S.I.flecha, 'ico-f') + '</a></div>';
    }
    pintaElige();
    $('.js-virtual').addEventListener('click', function (e) {
      var bt = e.target.closest('button'); if (!bt) return; sel = bt.dataset.v;
      $$('button', $('.js-virtual')).forEach(function (x) { x.classList.toggle('on', x === bt); x.setAttribute('aria-checked', x === bt); });
      pintaElige();
    });

    var rep = $('.js-reparto'), PM2 = window.SMP_MODULOS || [];
    var REP = { mod: PM2.length ? PM2[0].horas : [15, 20, 50, 15], prog: PM2.reduce(function (a, m) { return a.map(function (v, i) { return v + m.horas[i]; }); }, [0, 0, 0, 0]) };
    function pintaRep(k) { if (!REP[k]) return; rep.innerHTML = barra(REP[k], true); $$('.js-reparto-tabs button').forEach(function (x) { x.classList.toggle('on', x.dataset.k === k); }); }
    pintaRep('mod');
    $$('.js-reparto-tabs button').forEach(function (bt) { bt.addEventListener('click', function () { pintaRep(bt.dataset.k); }); });

    // dona de la evaluación: se resalta el peso que tocas
    var PESOS = [[40, '#F10E3B', 'Talleres y entregables'], [40, '#FFC225', 'Proyecto integrador'], [10, '#373435', 'Quices'], [10, '#9b9591', 'Sesiones en vivo']];
    var dona = $('.js-dona'), dc = $('.js-dona-c'), ac = 0, r = 15.915;
    dona.innerHTML = '<circle cx="21" cy="21" r="' + r + '" fill="none" stroke="#efe9e3" stroke-width="6"/>' + PESOS.map(function (p, i) { var s = '<circle class="seg" data-i="' + i + '" cx="21" cy="21" r="' + r + '" fill="none" stroke="' + p[1] + '" stroke-width="6" stroke-dasharray="' + (p[0] - 0.6) + ' ' + (100 - p[0] + 0.6) + '" stroke-dashoffset="' + (25 - ac) + '"/>'; ac += p[0]; return s; }).join('');
    function marca(i) { $$('.seg', dona).forEach(function (c) { c.classList.toggle('apaga', +c.dataset.i !== i); }); $$('.js-pesos li').forEach(function (l) { l.classList.toggle('on', +l.dataset.i === i); }); dc.innerHTML = '<b>' + PESOS[i][0] + '%</b><span>' + PESOS[i][2] + '</span>'; }
    $$('.js-pesos li').forEach(function (l) { ['mouseenter', 'click'].forEach(function (ev) { l.addEventListener(ev, function () { marca(+l.dataset.i); }); }); });
    marca(0);
    S.tilt();
  }

  /* ---------- preguntas frecuentes ---------- */
  if (pag === 'preguntas') {
    var faq = $('.js-faq-p'), tema = 'todas', q = '';
    var TEMAS = [['todas', 'Todas']].concat(S.FAQ_TEMAS);
    $('.js-temas').innerHTML = TEMAS.map(function (t) { var n = t[0] === 'todas' ? S.FAQ.length : S.FAQ.filter(function (f) { return f[0] === t[0]; }).length; return '<button class="tema' + (t[0] === tema ? ' on' : '') + '" data-t="' + t[0] + '" data-mira>' + t[1] + '<small>' + n + '</small></button>'; }).join('');
    function norm(t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function pintaFaq() {
      var lista = S.FAQ.filter(function (f) { return (tema === 'todas' || f[0] === tema) && (!q || norm(f[1] + ' ' + f[2]).indexOf(norm(q)) > -1); });
      S.acordeon(faq, lista.map(function (f) { return [f[1], f[2]]; }), true);
      if (q && lista.length) $$('.acc-it', faq).forEach(function (it) { it.classList.add('abierto'); $('.acc-bt', it).setAttribute('aria-expanded', 'true'); });
      $('.js-vacio').hidden = !!lista.length;
    }
    pintaFaq();
    $('.js-temas').addEventListener('click', function (e) { var bt = e.target.closest('.tema'); if (!bt) return; tema = bt.dataset.t; $$('.tema').forEach(function (x) { x.classList.toggle('on', x === bt); }); pintaFaq(); });
    $('.js-buscar').addEventListener('input', function (e) { q = e.target.value.trim(); pintaFaq(); });
    S.contactos($('.js-contactos'));
  }

  /* ---------- inscripciones ---------- */
  if (pag === 'inscripcion') {
    var qs = new URLSearchParams(location.search), interes = qs.get('interes'), progQ = qs.get('programa') === 'coaching' ? 'coaching' : 'marketing', adhQ = qs.get('adh') === '1', simQ = qs.get('sim') || '';
    var temas = { ia: 'inteligencia artificial', seo: 'SEO y posicionamiento', con: 'contenido y redes', pau: 'pauta y ventas' };
    var caja = $('.js-form-caja');
    function formulario() {
      caja.innerHTML = (S.preventa() ? S.burst('−50%<small>preventa</small>', '#FFC225', '#373435', 110) : S.burst('Cupos<small>abiertos</small>', '#FFC225', '#373435', 110)) + '<h3>Formulario de inscripción</h3><p style="color:var(--tx2)">Elige tu programa y te contactamos.</p>' +
        '<form class="js-insc" novalidate><div class="campos">' +
        '<div class="fld full"><label for="i-p">Programa</label><select id="i-p" class="inp"><option value="marketing"' + (progQ === 'marketing' ? ' selected' : '') + '>' + S.PROGRAMAS[0].nombre + '</option><option value="coaching"' + (progQ === 'coaching' ? ' selected' : '') + '>' + S.PROGRAMAS[1].nombre + ' (con ADH Coaching)</option></select></div>' +
        '<div class="fld full"><label for="i-n">Nombre completo</label><input id="i-n" class="inp" autocomplete="name" required><span class="err">Escribe tu nombre.</span></div>' +
        '<div class="fld"><label for="i-t">Celular o WhatsApp</label><input id="i-t" type="tel" class="inp" inputmode="numeric" autocomplete="tel" placeholder="300 123 4567" required><span class="err">Escribe un número de 10 dígitos.</span></div>' +
        '<div class="fld"><label for="i-c">Correo</label><input id="i-c" type="email" class="inp" autocomplete="email" required><span class="err">Revisa el correo.</span></div>' +
        '<div class="fld"><label for="i-ci">Ciudad</label><input id="i-ci" class="inp" autocomplete="address-level2" list="ciudades" placeholder="Tu ciudad"><datalist id="ciudades"><option>Yumbo</option><option>Cali</option><option>Palmira</option><option>Jamundí</option><option>Buga</option><option>Tuluá</option></datalist></div>' +
        '<div class="fld"><label for="i-co">¿Cómo nos conociste?</label><select id="i-co" class="inp"><option>Redes sociales</option><option>Un amigo o familiar</option><option>Google</option><option>Otro</option></select></div>' +
        '<div class="fld"><label for="i-ne">Último nivel de estudios</label><select id="i-ne" class="inp"><option>Bachiller</option><option>Técnico o tecnólogo</option><option>Profesional</option><option>Estoy terminando el colegio</option><option>Otro</option></select></div>' +
        '<div class="fld"><label for="i-ed">Edad</label><select id="i-ed" class="inp"><option>18 a 24 años</option><option>25 a 34 años</option><option>35 a 44 años</option><option>45 años o más</option><option>Menor de 18 años</option></select></div>' +
        '<div class="fld"><label for="i-ho">Horario para las clases en vivo</label><select id="i-ho" class="inp"><option>Mañana</option><option>Tarde</option><option>Noche</option><option>Fin de semana</option></select></div>' +
        '<div class="fld"><label for="i-cu">¿Cuándo quieres empezar?</label><select id="i-cu" class="inp"><option>En el próximo grupo</option><option>En los próximos 3 meses</option><option>Todavía lo estoy pensando</option></select></div>' +
        '<label class="check full"><input type="checkbox" id="i-adh"' + (adhQ ? ' checked' : '') + '><span>Soy estudiante o exestudiante de ADH Coaching (20 % de descuento en Marketing Digital e IA).</span></label>' +
        '<div class="fld full"><label for="i-m">¿Algo que quieras contarnos? (opcional)</label><textarea id="i-m" class="inp">' + S.esc(simQ ? 'Mi simulación: ' + simQ + '.' : interes && temas[interes] ? 'Me interesa sobre todo ' + temas[interes] + '.' : '') + '</textarea></div>' +
        S.casillaDatos('i') +
        '<button class="btn full" data-mira>Enviar inscripción ' + S.ico(S.I.flecha, 'ico-f') + '</button></div></form>';
    }
    formulario();
    caja.addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target; if (!S.validar(f)) return;
      var d = { programa: $('#i-p').value, adh: $('#i-adh').checked, nombre: $('#i-n').value.trim(), tel: $('#i-t').value.trim(), correo: $('#i-c').value.trim(), ciudad: $('#i-ci').value.trim(), como: $('#i-co').value, estudios: $('#i-ne').value, edad: $('#i-ed').value, horario: $('#i-ho').value, inicio: $('#i-cu').value, nota: $('#i-m').value.trim(), autoriza_datos: true, autoriza_publicidad: $('#i-pub').checked };
      var btn = $('button.btn', f); btn.classList.add('cargando');
      S.enviar('inscripcion', d).then(function (llego) {
        var nomP = d.programa === 'coaching' ? S.PROGRAMAS[1].nombre : 'Técnico Laboral en Marketing Digital e IA';
        var msg = 'Hola, quiero inscribirme al ' + nomP + '.' + (d.adh ? '\nSoy estudiante o exestudiante de ADH Coaching.' : '') + '\nNombre: ' + d.nombre + '\nCelular: ' + d.tel + '\nCorreo: ' + d.correo + '\nCiudad: ' + d.ciudad + '\nEdad: ' + d.edad + '\nHorario que prefiero: ' + d.horario + (d.nota ? '\nNota: ' + d.nota : '');
        // la página de gracias cuenta la inscripción; lo que necesita viaja solo durante esta visita (sessionStorage, se borra al leerlo)
        try { sessionStorage.setItem('smpl.gracias', JSON.stringify({ nombre: d.nombre.split(' ')[0], programa: nomP, msg: msg, llego: llego })); location.href = S.ruta('gracias.html'); return; } catch (er) {}
        S.medir('inscripcion', { programa: d.programa });
        caja.innerHTML = '<div class="exito">' + S.burst('¡Listo!', '#F10E3B', '#fff', 120, 'rel') + '<h3>Gracias, ' + S.esc(d.nombre.split(' ')[0]) + '.</h3><p style="color:var(--tx2);max-width:420px">Recibimos tu inscripción al ' + S.esc(nomP) + '. Para que admisiones te atienda más rápido, envíanos también tus datos por WhatsApp.</p>' +
          '<div class="compartir"><a class="btn" href="' + S.waLink(msg) + '" target="_blank" rel="noopener">' + S.ico(S.I.chat) + 'Enviar por WhatsApp</a><button class="btn btn-o btn-s js-otra">Inscribir a otra persona</button></div></div>';
        S.confeti();
      });
    });
    caja.addEventListener('focusin', function () { if (!caja._ini) { caja._ini = true; S.medir('formulario_inicio', { formulario: 'inscripcion' }); } });
    caja.addEventListener('click', function (e) { if (e.target.closest('.js-otra')) formulario(); });
    S.contactos($('.js-contactos'));
    S.acordeon($('.js-faq'), S.FAQ.filter(function (f) { return f[0] === 'inscripcion' || f[3] === 'insc'; }).map(function (f) { return [f[1], f[2]]; }));
  }

  /* ---------- contacto ---------- */
  if (pag === 'contacto') {
    S.contactos($('.js-contactos'));
    var caja2 = $('.js-form-caja');
    function form2() {
      caja2.innerHTML = '<h3>Escríbenos</h3><p style="color:var(--tx2)">Te respondemos lo antes posible.</p><form class="js-cont" novalidate><div class="campos">' +
        '<div class="fld full"><label for="c-n">Nombre</label><input id="c-n" class="inp" autocomplete="name" required><span class="err">Escribe tu nombre.</span></div>' +
        '<div class="fld"><label for="c-t">Celular</label><input id="c-t" type="tel" class="inp" inputmode="numeric" autocomplete="tel" required><span class="err">Escribe un número de 10 dígitos.</span></div>' +
        '<div class="fld"><label for="c-c">Correo (opcional)</label><input id="c-c" type="email" class="inp" autocomplete="email"></div>' +
        '<div class="fld full"><label for="c-m">Mensaje</label><textarea id="c-m" class="inp" required></textarea><span class="err">Cuéntanos en qué te ayudamos.</span></div>' +
        S.casillaDatos('c') +
        '<button class="btn full" data-mira>Enviar mensaje</button></div></form>';
    }
    form2();
    caja2.addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target; if (!S.validar(f)) return;
      var n = $('#c-n').value.trim(), msg = 'Hola, soy ' + n + ' (' + $('#c-t').value.trim() + '). ' + $('#c-m').value.trim();
      S.enviar('contacto', { nombre: n, tel: $('#c-t').value.trim(), correo: $('#c-c').value.trim(), mensaje: $('#c-m').value.trim(), autoriza_datos: true, autoriza_publicidad: $('#c-pub').checked });
      S.medir('contacto');
      caja2.innerHTML = '<div class="exito">' + S.burst('¡Gracias!', '#FFC225', '#373435', 110, 'rel') + '<h3>Mensaje listo, ' + S.esc(n.split(' ')[0]) + '.</h3><p style="color:var(--tx2)">Para que llegue de una vez, envíalo por WhatsApp o por correo.</p><div class="compartir"><a class="btn" href="' + S.waLink(msg) + '" target="_blank" rel="noopener">' + S.ico(S.I.chat) + 'WhatsApp</a><a class="btn btn-o" href="mailto:' + C.correo + '?subject=' + encodeURIComponent('Contacto desde la web') + '&body=' + encodeURIComponent(msg) + '">' + S.ico(S.I.correo) + 'Correo</a></div><button class="js-otra" style="font-size:13.5px;color:var(--tx2);text-decoration:underline">Escribir otro mensaje</button></div>';
    });
    caja2.addEventListener('click', function (e) { if (e.target.closest('.js-otra')) form2(); });
  }

  /* ---------- gracias: aquí se cuenta cada inscripción ---------- */
  if (pag === 'gracias') {
    var g = null; try { g = JSON.parse(sessionStorage.getItem('smpl.gracias') || 'null'); sessionStorage.removeItem('smpl.gracias'); } catch (e) {}
    if (g) {
      S.medir('inscripcion', { programa: g.programa });
      $('.js-gr-t').innerHTML = '¡Gracias, ' + S.esc(g.nombre) + '! <span>Ya casi.</span>';
      $('.js-gr-p').textContent = 'Recibimos tu inscripción al ' + g.programa + '. El equipo de admisiones te va a contactar para contarte el paso a paso de la matrícula.';
      var wa = $('.js-gr-wa'); wa.classList.remove('js-wa'); wa.href = S.waLink(g.msg);
      if (!g.llego) { $('.js-gr-h').textContent = 'Último paso: envíanos tus datos'; $('.js-gr-n').textContent = 'Toca el botón y se abre WhatsApp con tu inscripción escrita. Solo tienes que enviarla.'; }
      S.confeti();
    }
  }

  /* ---------- políticas ---------- */
  if (pag === 'legal') {
    $$('.js-razon').forEach(function (e) { e.textContent = S.LEGAL.razon + (S.LEGAL.nit ? ', NIT ' + S.LEGAL.nit : ''); });
    $$('.js-dir').forEach(function (e) { e.textContent = C.dir + ', ' + C.ciudad; });
    $$('.js-tel').forEach(function (e) { e.textContent = C.tel; });
    $$('.js-correo').forEach(function (e) { e.innerHTML = '<a class="enl" href="mailto:' + C.correo + '">' + C.correo + '</a>'; });
    $$('.js-vigila').forEach(function (e) { e.textContent = S.LEGAL.vigila; });
    $('.js-aclara').innerHTML = S.LEGAL.aclaracion;
    $('.js-registro').textContent = 'Licencia de funcionamiento: ' + S.PROGRAMA.licencia + '. Programa «' + S.PROGRAMA.nombre + '», registrado por la ' + S.LEGAL.vigila + ', ' + S.PROGRAMA.registro + ', vigente hasta el ' + S.PROGRAMA.vigencia + '. Metodología: ' + S.PROGRAMA.metodologiaRes + '.';
    $$('.js-mail').forEach(function (e) { e.href = 'mailto:' + C.correo + '?subject=' + encodeURIComponent('PQRS Semply'); });
    S.whatsapp();
  }
})();
