/* Semply · hero 3D de las páginas internas (29-nov-2026).
   Las mismas piezas en L de la portada llegan volando y arman una figura que cuenta de qué trata la página
   («2» en la oferta, escalera en cómo funciona, «?» en preguntas…). Siguen el cursor, se apartan a su paso,
   se desarman al tocarlas y se dispersan al bajar. Se dibuja solo mientras el hero está a la vista. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const caja = document.querySelector('.js-hero3d');
const hero = caja && caja.closest('.p-hero');
const FIG = {
  dos: ['.#####.', '##...##', '.....##', '...###.', '.###...', '##.....', '#######'],
  escalera: ['......#', '.....##', '....###', '...####', '..#####', '.######'],
  pregunta: ['.#####.', '##...##', '....##.', '...##..', '...##..', '.......', '...##..'],
  corazon: ['.##...##.', '#..#.#..#', '#...#...#', '#.......#', '.#.....#.', '..#...#..', '...#.#...', '....#....'],
  libro: ['###...###', '#..#.#..#', '#...#...#', '#...#...#', '#...#...#', '###.#.###', '...###...'],
  check: ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'],
  burbuja: ['.#######.', '#.......#', '#..#.#..#', '#.......#', '.#######.', '.#.......', '#........'],
  escudo: ['#########', '#.......#', '#...#...#', '#..###..#', '.#..#..#.', '..#...#..', '...#.#...', '....#....'],
  suelto: ['#.#..#.', '..#.#..', '#....#.', '.#.#..#', '#..#.#.']
};
const figura = FIG[caja && caja.dataset.figura] || FIG.dos;
const sobreRojo = hero && hero.classList.contains('rojo');
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desarmada = caja && caja.dataset.figura === 'suelto';

const lienzo = document.createElement('canvas');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: /[?&]captura/.test(location.search) });
} catch (e) { throw e; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0x000000, 0);

const escena = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
escena.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
const camara = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
const luzClave = new THREE.DirectionalLight(0xfff0d0, 1.8); luzClave.position.set(8, 10, 12); escena.add(luzClave);
const luzRim = new THREE.DirectionalLight(sobreRojo ? 0xffd27a : 0xff3355, 1.3); luzRim.position.set(-10, -6, -4); escena.add(luzRim);
escena.add(new THREE.AmbientLight(0xffffff, 0.25));

function geometriaL() {
  const s = new THREE.Shape(), a = 3, w = 1;
  s.moveTo(0, 0); s.lineTo(a, 0); s.lineTo(a, w); s.lineTo(w, w); s.lineTo(w, a); s.lineTo(0, a); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.75, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.16, bevelSegments: 4, curveSegments: 4 });
  g.translate(-1.5, -1.5, -0.375);
  return g;
}
const geo = geometriaL();
const mat = (hex, rough) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(hex), roughness: rough, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.2, envMapIntensity: 0.6 });
// sobre el rojo no van piezas rojas
const MATS = sobreRojo ? [mat('#FFC225', 0.34), mat('#f4efe8', 0.36), mat('#3a3637', 0.4), mat('#FFC225', 0.34)]
                       : [mat('#F10E3B', 0.32), mat('#FFC225', 0.34), mat('#f4efe8', 0.36), mat('#F10E3B', 0.32)];

/* piezas: una por cada # de la figura */
const CELDA = 3.3, FILAS = figura.length, COLS = Math.max(...figura.map((r) => r.length));
const grupo = new THREE.Group(); escena.add(grupo);
const piezas = [];
const rnd = (a, b) => a + Math.random() * (b - a);
figura.forEach((fila, f) => [...fila].forEach((ch, c) => {
  if (ch !== '#') return;
  const m = new THREE.Mesh(geo, MATS[(c * 3 + f * 2 + (c * f) % 3) % MATS.length]);
  const dest = new THREE.Vector3((c - (COLS - 1) / 2) * CELDA, ((FILAS - 1) / 2 - f) * CELDA, 0);
  if (desarmada) dest.add(new THREE.Vector3(rnd(-1.2, 1.2), rnd(-1.2, 1.2), rnd(-2, 2)));
  const giro = desarmada ? new THREE.Euler(rnd(-.6, .6), rnd(-.6, .6), rnd(0, 6.28)) : new THREE.Euler(0, 0, ((c + f * 2) % 4) * Math.PI / 2);
  const p = {
    m, dest, qDest: new THREE.Quaternion().setFromEuler(giro),
    pos: new THREE.Vector3(rnd(-40, 40), rnd(-26, 26), rnd(-30, 10)), vel: new THREE.Vector3(),
    q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(0, 6.28), rnd(0, 6.28), rnd(0, 6.28))),
    retraso: 0, fase: rnd(0, 6.28), empuje: new THREE.Vector3()
  };
  p.retraso = 0.08 + (Math.abs(c - (COLS - 1) / 2) + Math.abs(f - (FILAS - 1) / 2)) * 0.05 + rnd(0, 0.12);
  if (reducir) { p.pos.copy(dest); p.q.copy(p.qDest); }
  m.position.copy(p.pos); m.quaternion.copy(p.q);
  piezas.push(p); grupo.add(m);
}));

/* encuadre */
function medir() {
  const w = caja.clientWidth || 400, h = caja.clientHeight || 400;
  renderer.setSize(w, h, false);
  camara.aspect = w / h;
  const t = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
  const gw = COLS * CELDA + 2, gh = FILAS * CELDA + 2;
  camara.position.set(0, 0, Math.max((gw / 2) / t / camara.aspect, (gh / 2) / t) * 1.12);
  camara.updateProjectionMatrix();
}

/* cursor, toque y scroll */
const puntero = new THREE.Vector2(0, 0), objetivo = new THREE.Vector2(0, 0);
let hayPuntero = false, golpe = 0, salida = 0;
const ray = new THREE.Raycaster(), plano = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), punto3 = new THREE.Vector3();
window.addEventListener('pointermove', (e) => {
  const r = caja.getBoundingClientRect();
  objetivo.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
  hayPuntero = e.clientX > r.left - 80 && e.clientX < r.right + 80 && e.clientY > r.top - 80 && e.clientY < r.bottom + 80;
  despertar();
}, { passive: true });
caja.addEventListener('pointerdown', () => {
  golpe = 1;
  piezas.forEach((p) => p.vel.add(new THREE.Vector3(p.dest.x * rnd(.6, 1.1), p.dest.y * rnd(.6, 1.1), rnd(6, 16)).multiplyScalar(0.9)));
  despertar();
});
function leerScroll() {
  const r = hero.getBoundingClientRect();
  salida = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
  despertar();
}
window.addEventListener('scroll', leerScroll, { passive: true });
window.addEventListener('resize', () => { medir(); despertar(); });

/* bucle: solo mientras hay algo que mover y el hero está a la vista */
const reloj = new THREE.Clock();
let t0 = performance.now(), activo = false, visible = true, quieto = 0;
function despertar() { if (!activo && visible && !document.hidden) { activo = true; reloj.getDelta(); requestAnimationFrame(cuadro); } }
new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) despertar(); }, { threshold: 0 }).observe(caja);
document.addEventListener('visibilitychange', despertar);

const tmpQ = new THREE.Quaternion();
function cuadro() {
  if (!visible || document.hidden) { activo = false; return; }
  const dt = Math.min(reloj.getDelta(), 1 / 30), t = (performance.now() - t0) / 1000;
  puntero.lerp(hayPuntero ? objetivo : new THREE.Vector2(0, 0), 0.08);
  // inclinación del conjunto hacia el cursor + vaivén suave
  const vaiven = reducir ? 0 : Math.sin(t * 0.6) * 0.12;
  grupo.rotation.y += ((puntero.x * 0.38 + vaiven) - grupo.rotation.y) * 0.08;
  grupo.rotation.x += ((-puntero.y * 0.28) - grupo.rotation.x) * 0.08;
  grupo.position.y = reducir ? 0 : Math.sin(t * 0.9) * 0.25;
  // dónde cae el cursor en el plano de la figura (para apartar piezas)
  ray.setFromCamera(puntero, camara); ray.ray.intersectPlane(plano, punto3); grupo.worldToLocal(punto3);
  let mov = 0;
  piezas.forEach((p) => {
    const llego = t > p.retraso;
    const meta = new THREE.Vector3().copy(p.dest);
    if (salida > 0) meta.add(new THREE.Vector3(p.dest.x * salida * 1.6, p.dest.y * salida * 1.2 - salida * 8, salida * 14 * Math.sin(p.fase)));
    if (hayPuntero && !reducir) {
      const d = meta.distanceTo(punto3);
      if (d < 6) { const f = (1 - d / 6); meta.add(new THREE.Vector3(meta.x - punto3.x, meta.y - punto3.y, 3).normalize().multiplyScalar(f * 2.6)); }
    }
    if (!reducir) meta.z += Math.sin(t * 1.4 + p.fase) * 0.18;
    if (llego) {
      // resorte
      const k = 38, amort = 9;
      const acc = meta.clone().sub(p.pos).multiplyScalar(k).sub(p.vel.clone().multiplyScalar(amort));
      p.vel.addScaledVector(acc, dt); p.pos.addScaledVector(p.vel, dt);
      tmpQ.copy(p.qDest);
      if (salida > 0) tmpQ.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(salida * p.fase, salida * 2, 0)));
      p.q.slerp(tmpQ, 1 - Math.pow(0.002, dt));
    }
    p.m.position.copy(p.pos); p.m.quaternion.copy(p.q);
    mov += p.vel.lengthSq();
  });
  golpe *= 0.9;
  renderer.render(escena, camara);
  // se duerme cuando todo quedó quieto y no hay cursor encima (el vaivén no justifica gastar batería)
  quieto = mov < 0.002 && !hayPuntero && t > 4 ? quieto + 1 : 0;
  if (quieto > 90 || reducir && t > 3) { activo = false; return; }
  requestAnimationFrame(cuadro);
}

medir();
caja.appendChild(lienzo);
renderer.compileAsync(escena, camara).then(() => {
  caja.classList.add('h3d-ok');
  t0 = performance.now();
  leerScroll(); despertar();
});
