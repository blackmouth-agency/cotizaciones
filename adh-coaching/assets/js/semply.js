(function () {
  var A = window.ADH, $ = A.$, $$ = A.$$, reduce = A.reduce, S = A.SEMPLY;
  var hayGsap = !!(window.gsap && window.ScrollTrigger);
  if (hayGsap) gsap.registerPlugin(ScrollTrigger);
  var tactil = matchMedia('(hover: none)').matches;

  A.duo($('#piezas'));

  $('#chips-s').innerHTML = S.datos.map(function (d) { return '<span><b>' + d[0] + '</b><small>' + d[1] + '</small></span>'; }).join('');
  $('#sem-prog').textContent = S.programa;
  $('#sem-reg').textContent = 'Registro ' + S.registro + ', Secretaría de Educación de Yumbo';
  $('#ganas').innerHTML = [
    S.descuento + ' % de descuento en el Técnico Laboral de Semply para estudiantes y egresados de ADH',
    'Formación 100 % virtual: clases grabadas a tu ritmo y sesiones en vivo con tu docente',
    'Marketing, contenido, pauta y SEO para mover tu práctica como coach',
    'Inteligencia artificial aplicada a tu negocio desde el primer semestre'
  ].map(function (x) { return '<li style="color:#fff">' + x + '</li>'; }).join('');
  $('#reg-coaching').textContent = 'El programa de coaching ontológico cuenta con registro ante la Secretaría de Educación de Yumbo como «' + S.coaching.nombre + '» (' + S.coaching.registro + ').';
  $('#wa-semply').href = 'https://wa.me/' + S.wa + '?text=' + encodeURIComponent('Hola, soy de la comunidad ADH Coaching y quiero inscribirme en el Técnico Laboral en Marketing Digital e IA con el 20 % de descuento.');

  /* módulos por semestre */
  (function () {
    var m = $('#mods'), tabs = $('#semestres'), marca = $('.marca', tabs);
    m.innerHTML = S.modulos.map(function (x, i) { return '<article class="modulo" data-s="' + x[1] + '"><small>Módulo ' + (i + 1) + ' · Semestre ' + x[1] + '</small><h3>' + x[0] + '</h3><p>' + x[2] + '</p></article>'; }).join('');
    function sel(s) {
      var bs = $$('button', tabs), b = bs[s];
      bs.forEach(function (x, j) { x.setAttribute('aria-selected', j === s); });
      marca.style.left = b.offsetLeft + 'px'; marca.style.width = b.offsetWidth + 'px';
      var vis = $$('.modulo', m).filter(function (x) { var ok = !s || +x.dataset.s === s; x.style.display = ok ? '' : 'none'; return ok; });
      if (hayGsap && !reduce) gsap.fromTo(vis, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .03, ease: 'power3.out' });
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) sel(+b.dataset.s); });
    addEventListener('resize', function () { var b = $('[aria-selected="true"]', tabs); if (b) { marca.style.left = b.offsetLeft + 'px'; marca.style.width = b.offsetWidth + 'px'; } });
    requestAnimationFrame(function () { sel(0); });
  })();

  A.listo();
})();
