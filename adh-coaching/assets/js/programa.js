(function () {
  var A = window.ADH, $ = A.$, $$ = A.$$, reduce = A.reduce;
  var hayGsap = !!(window.gsap && window.ScrollTrigger);
  if (hayGsap) gsap.registerPlugin(ScrollTrigger);
  var romano = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

  $$('[data-wa]').forEach(function (a) { a.href = A.wa(a.dataset.wa); });
  $$('[data-pensum]').forEach(function (a) { a.href = A.CONTACTO.pensum; });
  $$('[data-video-modal]').forEach(function (b) { b.addEventListener('click', function () { A.videoModal(b.dataset.videoModal); }); });

  var ch = $('#chips'); ch.className = 'chips-a rv';
  ch.innerHTML = [['416', 'horas académicas'], ['10', 'meses'], ['10', 'unidades'], ['3', 'fases de práctica']].map(function (c) { return '<span><b data-contar="' + c[0] + '">' + c[0] + '</b><small>' + c[1] + '</small></span>'; }).join('');

  $('#lista-enfoques').innerHTML = A.ENFOQUES.map(function (e, i) { return '<article class="enfoque rv" style="--d:' + i * .1 + 's"><b class="n">0' + (i + 1) + '</b><h3>' + e[0] + '</h3><p>' + e[1] + '</p></article>'; }).join('');

  /* unidades */
  (function () {
    var l = $('#u-lista'), p = $('#u-panel');
    l.innerHTML = A.UNIDADES.map(function (u, i) { return '<button role="tab" id="ut-' + i + '" aria-controls="u-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '"><span>' + romano[i] + '</span>' + u[0] + '</button>'; }).join('');
    function sel(i, foco) {
      var u = A.UNIDADES[i];
      $$('button', l).forEach(function (b, j) { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; if (i === j && foco) b.focus(); });
      p.setAttribute('aria-labelledby', 'ut-' + i);
      p.innerHTML = '<span class="ceja">Unidad ' + romano[i] + ' · ' + u[1].length + (u[1].length === 1 ? ' tema' : ' temas') + '</span><h3>' + u[0] + '</h3><ol>' + u[1].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>';
      if (hayGsap && !reduce) { gsap.from($$('li', p), { x: 24, opacity: 0, duration: .55, stagger: .05, ease: 'power3.out' }); }
    }
    l.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) sel(+b.dataset.i); });
    l.addEventListener('keydown', function (e) {
      var i = +document.activeElement.dataset.i; if (isNaN(i)) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); sel((i + 1) % 10, true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); sel((i + 9) % 10, true); }
    });
    sel(0);
  })();

  /* dona de horas */
  (function () {
    var cols = ['#1F273C', '#285B8B', '#31A3CA', '#8FD6EE', '#E6B422'], total = A.HORAS.reduce(function (s, h) { return s + h[0]; }, 0);
    var R = 80, C = 2 * Math.PI * R, acc = 0;
    var arcos = A.HORAS.map(function (h, i) { var len = h[0] / total * C, s = '<circle cx="100" cy="100" r="' + R + '" stroke="' + cols[i] + '" stroke-dasharray="' + (len - 2) + ' ' + (C - len + 2) + '" stroke-dashoffset="' + (-acc) + '" data-i="' + i + '"/>'; acc += len; return s; }).join('');
    var d = $('#dona');
    d.innerHTML = '<svg viewBox="0 0 200 200" aria-hidden="true">' + arcos + '</svg><div class="centro"><div><b id="dona-n">' + total + '</b><span id="dona-t">horas académicas en total</span></div></div>';
    var lista = $('#horas-lista');
    lista.innerHTML = A.HORAS.map(function (h, i) { return '<button type="button" data-i="' + i + '"><i style="background:' + cols[i] + '"></i><span><b>' + h[1] + '</b><small>' + h[2] + '</small></span><strong>' + h[0] + ' h</strong></button>'; }).join('');
    var circs = $$('circle', d), bs = $$('button', lista), n = $('#dona-n'), t = $('#dona-t');
    function marcar(i) {
      circs.forEach(function (c, j) { c.style.strokeWidth = i === j ? 44 : 34; c.style.opacity = i < 0 || i === j ? 1 : .35; });
      bs.forEach(function (b, j) { b.classList.toggle('activo', i === j); });
      if (i < 0) { n.textContent = total; t.textContent = 'horas académicas en total'; } else { n.textContent = A.HORAS[i][0]; t.textContent = A.HORAS[i][1].toLowerCase(); }
    }
    circs.concat(bs).forEach(function (el) {
      el.addEventListener('mouseenter', function () { marcar(+el.dataset.i); });
      el.addEventListener('focus', function () { marcar(+el.dataset.i); });
      el.addEventListener('click', function () { marcar(+el.dataset.i); });
    });
    d.addEventListener('mouseleave', function () { marcar(-1); });
    lista.addEventListener('mouseleave', function () { marcar(-1); });
    if (hayGsap && !reduce) gsap.from(circs, { strokeDasharray: '0 ' + C, duration: 1.6, ease: 'power3.inOut', stagger: .15, scrollTrigger: { trigger: d, start: 'top 75%' } });
  })();

  $('#fases').innerHTML = A.FASES.map(function (f, i) { return '<article class="fase rv" style="--d:' + i * .12 + 's"><div class="circ">' + (i + 1) + '</div><small>' + f[0] + '</small><h3>' + f[1] + '</h3><p>' + f[2] + '</p></article>'; }).join('');
  $('#guias').innerHTML = A.GUIAS.map(function (g, i) { return '<div class="rv" style="--d:' + i * .08 + 's"><b>Guías ' + g[0].toLowerCase() + '</b><p>' + g[1] + '</p></div>'; }).join('');
  $('#comp').innerHTML = A.COMPETENCIAS.map(function (c, i) { return '<article class="comp rv" style="--d:' + (i % 3) * .08 + 's"><div class="ic"><svg viewBox="0 0 24 24"><path d="' + c[2] + '"/></svg></div><h3>' + c[0] + '</h3><p>' + c[1] + '</p></article>'; }).join('');
  $('#campos-l').innerHTML = A.CAMPOS.map(function (c, i) { return '<article class="valor rv" style="--d:' + (i % 3) * .08 + 's"><small>0' + (i + 1) + '</small><h3>' + c[0] + '</h3><p>' + c[1] + '</p></article>'; }).join('');
  $('#ingreso').innerHTML = A.INGRESO.map(function (x) { return '<li>' + x + '</li>'; }).join('');
  $('#certificar').innerHTML = A.CERTIFICAR.map(function (x) { return '<li>' + x + '</li>'; }).join('');

  /* índice activo */
  (function () {
    var links = $$('#indice a'), secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    function act() {
      var i = -1; secs.forEach(function (s, j) { if (s && s.getBoundingClientRect().top < 200) i = j; });
      links.forEach(function (a, j) { a.classList.toggle('activo', i === j); });
      if (i >= 0) { var a = links[i], c = a.parentElement; if (a.offsetLeft < c.scrollLeft || a.offsetLeft + a.offsetWidth > c.scrollLeft + c.clientWidth) c.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); }
    }
    addEventListener('scroll', act, { passive: true }); act();
  })();

  A.listo();
  if (location.hash) setTimeout(function () { var t = document.getElementById(location.hash.slice(1)); if (t && A.lenis) A.lenis.scrollTo(t, { offset: -130, immediate: true }); }, 400);
})();
