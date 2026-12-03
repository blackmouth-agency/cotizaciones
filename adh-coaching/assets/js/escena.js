import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const FRAG = `
precision highp float;
uniform float uT; uniform vec2 uRes; uniform vec2 uM; uniform float uScroll; uniform float uInt;
varying vec2 vUv;
vec3 c0 = vec3(0.043,0.071,0.125);
vec3 c1 = vec3(0.122,0.153,0.235);
vec3 c2 = vec3(0.157,0.357,0.545);
vec3 c3 = vec3(0.192,0.639,0.792);
vec3 c4 = vec3(0.561,0.839,0.933);
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=.5; } return v; }
void main(){
  vec2 uv = vUv; vec2 p = (uv-.5); p.x *= uRes.x/uRes.y;
  float t = uT*.06;
  vec2 m = (uM-.5); m.x *= uRes.x/uRes.y;
  float dm = length(p-m);
  vec2 q = vec2(fbm(p*1.4+vec2(t,-t*.6)), fbm(p*1.4+vec2(-t*.7,t)+3.1));
  vec2 w = p + .55*q + .08*vec2(sin(uScroll*3.), cos(uScroll*2.));
  w += (m-p)*.12*exp(-dm*2.2);
  float band = w.y*3.2 + w.x*1.6 + fbm(w*2.2+t)*1.4;
  float s1 = sin(band*2.4 + t*6.);
  float silk = smoothstep(.2,1.,s1)*.9;
  float fold = pow(abs(sin(band*1.2 - t*4.)), 6.);
  vec3 col = mix(c0, c1, smoothstep(-.6,.6,w.y+.3));
  col = mix(col, c2, silk*.75*uInt);
  col = mix(col, c3, fold*.55*uInt*smoothstep(-.3,.8,w.x+.2));
  col += c4*pow(fold,3.)*.35*uInt;
  col += c3*.18*exp(-dm*3.5)*uInt;
  float vig = smoothstep(1.25,.2,length(p*vec2(.8,1.1)));
  col *= mix(.55,1.,vig);
  col += (hash(uv*uRes+uT)-.5)*.018;
  gl_FragColor = vec4(col,1.);
}`;

export function iniciar(canvas, op = {}) {
  const conLogo = !!op.logo;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  const dpr = Math.min(devicePixelRatio, op.dpr || 1.5);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.autoClear = false;

  const fondoEsc = new THREE.Scene();
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uni = { uT: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uM: { value: new THREE.Vector2(.7, .5) }, uScroll: { value: 0 }, uInt: { value: op.intensidad || 1 } };
  fondoEsc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: uni, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.); }', fragmentShader: FRAG, depthWrite: false })));

  let escena, cam, grupo, logo;
  if (conLogo) {
    escena = new THREE.Scene();
    cam = new THREE.PerspectiveCamera(32, 1, .1, 100);
    cam.position.set(0, 0, 12);
    const pm = new THREE.PMREMGenerator(renderer);
    escena.environment = pm.fromScene(new RoomEnvironment(renderer), .04).texture;
    const l1 = new THREE.DirectionalLight(0x8fd6ee, 2.2); l1.position.set(-4, 3, 5); escena.add(l1);
    const l2 = new THREE.PointLight(0x31a3ca, 40, 30); l2.position.set(4, -2, 4); escena.add(l2);
    const l3 = new THREE.DirectionalLight(0xffffff, .8); l3.position.set(2, 5, 2); escena.add(l3);
    grupo = new THREE.Group(); escena.add(grupo);
    new SVGLoader().load(op.logo, (data) => {
      const formas = [];
      data.paths.forEach((p) => SVGLoader.createShapes(p).forEach((s) => formas.push(s)));
      const geo = new THREE.ExtrudeGeometry(formas, { depth: 150, bevelEnabled: true, bevelThickness: 26, bevelSize: 14, bevelSegments: 6, curveSegments: 14 });
      geo.computeBoundingBox();
      const bb = geo.boundingBox, cx = (bb.max.x + bb.min.x) / 2, cy = (bb.max.y + bb.min.y) / 2, cz = (bb.max.z + bb.min.z) / 2;
      geo.translate(-cx, -cy, -cz);
      const s = 5.2 / (bb.max.x - bb.min.x);
      geo.scale(s, s, s);
      geo.rotateX(Math.PI);
      const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
      const a = new THREE.Color('#1F273C'), b = new THREE.Color('#285B8B'), c = new THREE.Color('#31A3CA'), tmp = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const t = THREE.MathUtils.clamp((pos.getX(i) + 2.6) / 5.2 * .85 + (pos.getY(i) + 1.3) / 2.6 * .25, 0, 1);
        if (t < .5) tmp.copy(a).lerp(b, t * 2); else tmp.copy(b).lerp(c, (t - .5) * 2);
        col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: .45, roughness: .18, clearcoat: 1, clearcoatRoughness: .08, iridescence: .35, iridescenceIOR: 1.4, envMapIntensity: 1.4 });
      logo = new THREE.Mesh(geo, mat);
      grupo.add(logo);
      renderer.compileAsync ? renderer.compileAsync(escena, cam).then(() => { listo = true; }) : (listo = true);
    });
  }

  let listo = !conLogo, w = 1, h = 1, visible = true, t0 = performance.now();
  const ptr = { x: .7, y: .5, tx: .7, ty: .5 };
  const rot = { x: 0, y: 0 };
  let scrollP = 0;

  function tam() {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    uni.uRes.value.set(w * dpr, h * dpr);
    if (cam) {
      cam.aspect = w / h; cam.updateProjectionMatrix();
      const ancho = w / h;
      const movil = ancho < .9;
      const altoV = 2 * cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      if (movil && op.anclaMovil) {
        const rc = canvas.getBoundingClientRect(), ra = op.anclaMovil.getBoundingClientRect();
        const libre = Math.max(90, Math.min(170, (op.limiteMovil ? op.limiteMovil.getBoundingClientRect().top : rc.bottom) - ra.bottom - 30));
        const py = ra.bottom - rc.top + 15 + libre / 2;
        grupo.position.set(.15, (1 - 2 * py / h) * altoV / 2, 0);
        grupo.scale.setScalar((libre * .8 / h * altoV) / 2.6);
      } else {
        grupo.position.set(movil ? 0 : Math.min(3.3, ancho * 1.72), movil ? 2.3 : .1, 0);
        grupo.scale.setScalar(movil ? .62 : Math.min(.8, .36 + ancho * .26));
      }
    }
  }
  addEventListener('resize', tam);
  tam();
  addEventListener('load', tam);
  if (document.fonts) document.fonts.ready.then(tam);

  const zona = op.zona || canvas.parentElement;
  zona.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.tx = (e.clientX - r.left) / r.width; ptr.ty = 1 - (e.clientY - r.top) / r.height;
  });
  if (op.giroCon) {
    let arr = null;
    op.giroCon.addEventListener('pointerdown', (e) => { arr = { x: e.clientX, y: e.clientY }; });
    addEventListener('pointerup', () => { arr = null; });
    addEventListener('pointermove', (e) => { if (!arr || !grupo) return; rot.y += (e.clientX - arr.x) * .01; rot.x += (e.clientY - arr.y) * .006; arr = { x: e.clientX, y: e.clientY }; });
  }

  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) bucle(); }, { threshold: 0 }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) bucle(); });

  let corriendo = false;
  function cuadro(now) {
    const t = reduce ? 8 : (now - t0) / 1000;
    ptr.x += (ptr.tx - ptr.x) * .05; ptr.y += (ptr.ty - ptr.y) * .05;
    uni.uT.value = t; uni.uM.value.set(ptr.x, ptr.y);
    if (op.scrollDe) {
      const r = op.scrollDe.getBoundingClientRect();
      scrollP = THREE.MathUtils.clamp(-r.top / Math.max(1, r.height), 0, 1);
      uni.uScroll.value = scrollP;
    }
    renderer.clear();
    renderer.render(fondoEsc, ortho);
    if (logo && listo) {
      rot.y *= .96; rot.x *= .96;
      const gx = (ptr.y - .5) * -.5 + Math.sin(t * .6) * .06 + rot.x;
      const gy = (ptr.x - .5) * .9 + Math.sin(t * .4) * .12 - .35 + scrollP * 2.6 + rot.y;
      logo.rotation.x += (gx - logo.rotation.x) * .06;
      logo.rotation.y += (gy - logo.rotation.y) * .06;
      logo.position.y = Math.sin(t * .9) * .08 - scrollP * 1.5;
      logo.position.z = -scrollP * 3;
      renderer.clearDepth();
      renderer.render(escena, cam);
    }
  }
  function bucle() {
    if (corriendo) return;
    corriendo = true;
    const paso = (now) => {
      if (!visible || document.hidden) { corriendo = false; return; }
      cuadro(now);
      if (reduce && listo) { corriendo = false; return; }
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  bucle();
  return { renderer };
}
