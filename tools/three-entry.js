import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
/* chembilim: three.js r187 + r128-пен үйлесімділік қабаты (сайттағы көрініс өзгермеуі үшін) */
const THREE = Object.assign({}, T);
THREE.GLTFLoader = GLTFLoader;
// 1) Түс басқаруы r128 сияқты: hex түстер түрлендірілмейді
T.ColorManagement.enabled = false;
// 2) Ескі encoding API → colorSpace
THREE.sRGBEncoding = 3001; THREE.LinearEncoding = 3000;
Object.defineProperty(T.Texture.prototype, 'encoding', { configurable: true,
  get() { return this.colorSpace === T.SRGBColorSpace ? 3001 : 3000; },
  set(v) { this.colorSpace = v === 3001 ? T.SRGBColorSpace : T.NoColorSpace; this.needsUpdate = true; } });
Object.defineProperty(T.WebGLRenderer.prototype, 'outputEncoding', { configurable: true,
  get() { return this.outputColorSpace === T.SRGBColorSpace ? 3001 : 3000; },
  set(v) { this.outputColorSpace = v === 3001 ? T.SRGBColorSpace : T.LinearSRGBColorSpace; } });
Object.defineProperty(T.WebGLRenderer.prototype, 'physicallyCorrectLights', { configurable: true, get() { return false; }, set() {} });
// r128-де әдепкі шығыс сызықтық болатын
THREE.WebGLRenderer = class extends T.WebGLRenderer { constructor(o) { super(o); this.outputColorSpace = T.LinearSRGBColorSpace; } };
// 3) Нүктелік/прожектор жарықтың әдепкі decay мәні r128-дегідей 1
THREE.PointLight = class extends T.PointLight { constructor(c, i, d, k) { super(c, i, d, k === undefined ? 1 : k); } };
THREE.SpotLight = class extends T.SpotLight { constructor(c, i, d, a, p, k) { super(c, i, d, a, p, k === undefined ? 1 : k); } };
// 4) Жарық қарқындылығы r128 «legacy» режиміндегідей (×π, ескі өшу формуласы)
(function () {
  const C = T.ShaderChunk; let s = C.lights_pars_begin; const n0 = s.length; let hit = 0;
  const rep = (a, b) => { if (s.indexOf(a) < 0) throw new Error('chunk: ' + a); s = s.split(a).join(b); hit++; };
  rep('vec3 irradiance = ambientLightColor;', 'vec3 irradiance = ambientLightColor * PI;');
  rep('light.color = directionalLight.color;', 'light.color = directionalLight.color * PI;');
  rep('light.color = pointLight.color;', 'light.color = pointLight.color * PI;');
  rep('light.color = spotLight.color * spotAttenuation;', 'light.color = spotLight.color * spotAttenuation * PI;');
  rep('vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );', 'vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight ) * PI;');
  s = s.replace(/float getDistanceAttenuation\([^)]*\)\s*\{[\s\S]*?\n\}/, 'float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\treturn 1.0;\n}');
  if (s.indexOf('- lightDistance / cutoffDistance') < 0) throw new Error('attenuation');
  C.lights_pars_begin = s;
})();
// 5) PCFSoftShadowMap жойылған — PCFShadowMap қолданамыз (ескертусіз)
THREE.PCFSoftShadowMap = T.PCFShadowMap;
// 6) V189: беттен кеткен немесе экраннан тыс сахналарды салмау; беттен кеткенін 30 секундтан кейін жабу
(function () {
  const P = T.WebGLRenderer.prototype, base = P.render; let io = null;
  try { io = new IntersectionObserver(es => { for (const e of es) e.target.__chbVis = e.isIntersecting; }, { rootMargin: '200px' }); } catch (e) {}
  P.render = function (s, c) {
    if (this.__chbDead) return;
    const el = this.domElement, toScreen = this.getRenderTarget() === null;
    if (el && el.isConnected) {
      this.__chbConn = 1; this.__chbGone = 0;
      if (io && !el.__chbObs) { el.__chbObs = 1; io.observe(el); }
      if (toScreen && el.__chbVis === false) return;
    } else if (this.__chbConn) {
      if (++this.__chbGone > 1800) { this.__chbDead = 1; try { if (io) io.unobserve(el); this.dispose(); this.forceContextLoss(); } catch (e) {} }
      return;
    }
    return base.call(this, s, c);
  };
})();
window.THREE = THREE; window.MeshoptDecoder = MeshoptDecoder;
