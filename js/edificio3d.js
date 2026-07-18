// Maqueta procedural del edificio (fachadas con fotos reales) para #edificio3d.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const COLOR_FONDO = 0x0c0b0a;
const COLOR_OSCURO = 0x1f1d1a;
const COLOR_TECHO = 0x14120f;
const COLOR_AMBAR = 0xd4a853;

const ANCHO = 10;
const ALTO = 12;
const FONDO = 14;

// Ajusta repeat/offset para que la foto cubra la cara sin deformarse (estilo "cover").
function ajustarCover(textura, anchoCara, altoCara) {
  const img = textura.image;
  if (!img || !img.width || !img.height) return;
  const aspectoCara = anchoCara / altoCara;
  const aspectoImg = img.width / img.height;
  if (aspectoImg > aspectoCara) {
    const rx = aspectoCara / aspectoImg;
    textura.repeat.set(rx, 1);
    textura.offset.set((1 - rx) / 2, 0);
  } else {
    const ry = aspectoImg / aspectoCara;
    textura.repeat.set(1, ry);
    textura.offset.set(0, (1 - ry) / 2);
  }
  textura.needsUpdate = true;
}

// Textura de suelo: gradiente radial suave generado en canvas (sin assets externos).
function crearTexturaSuelo() {
  const tam = 256;
  const canvas = document.createElement('canvas');
  canvas.width = tam;
  canvas.height = tam;
  const g = canvas.getContext('2d');
  const grad = g.createRadialGradient(tam / 2, tam / 2, tam * 0.05, tam / 2, tam / 2, tam / 2);
  grad.addColorStop(0, '#171410');
  grad.addColorStop(1, '#0f0e0c');
  g.fillStyle = grad;
  g.fillRect(0, 0, tam, tam);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function init(container, ctx) {
  const desktop = !ctx.mobile;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(COLOR_FONDO, 0.022);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  camera.position.set(14, 11, 22);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(ctx.dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = desktop;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // --- luces ---
  const luzAmbiente = new THREE.AmbientLight(0xfff2df, 0.6);
  const luzSol = new THREE.DirectionalLight(0xffdcae, 1.25);
  luzSol.position.set(10, 22, 16);
  luzSol.castShadow = desktop;
  if (desktop) {
    luzSol.shadow.mapSize.set(1024, 1024);
    luzSol.shadow.camera.near = 1;
    luzSol.shadow.camera.far = 60;
    luzSol.shadow.camera.left = -18;
    luzSol.shadow.camera.right = 18;
    luzSol.shadow.camera.top = 18;
    luzSol.shadow.camera.bottom = -18;
    luzSol.shadow.bias = -0.0015;
  }
  const luzFria = new THREE.DirectionalLight(0x4c6273, 0.18);
  luzFria.position.set(-14, 8, -12);
  scene.add(luzAmbiente, luzSol, luzFria);

  // --- suelo ---
  const geometriaSuelo = new THREE.CircleGeometry(34, 48);
  const texturaSuelo = crearTexturaSuelo();
  const materialSuelo = new THREE.MeshStandardMaterial({ map: texturaSuelo, color: 0x0f0e0c, roughness: 1, metalness: 0 });
  const suelo = new THREE.Mesh(geometriaSuelo, materialSuelo);
  suelo.rotation.x = -Math.PI / 2;
  suelo.position.y = -ALTO / 2;
  suelo.receiveShadow = desktop;
  scene.add(suelo);

  // --- edificio principal ---
  const texturas = [];
  function materialFachada(colorFallback) {
    return new THREE.MeshStandardMaterial({ color: colorFallback, roughness: 0.9, metalness: 0.05 });
  }
  const matDerecha = materialFachada(COLOR_OSCURO); // +x, lado.jpg
  const matIzquierda = materialFachada(COLOR_OSCURO); // -x
  const matTecho = materialFachada(COLOR_TECHO); // +y
  const matBase = materialFachada(COLOR_TECHO); // -y
  const matFrente = materialFachada(COLOR_OSCURO); // +z, frente.jpg
  const matAtras = materialFachada(COLOR_OSCURO); // -z

  const loader = new THREE.TextureLoader();
  loader.load('images/exterior/lado.jpg', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    ajustarCover(tex, FONDO, ALTO);
    matDerecha.map = tex;
    matDerecha.color.set(0xffffff); // el mapa se multiplica por el color: sin esto la foto queda casi negra
    matDerecha.needsUpdate = true;
    texturas.push(tex);
  }, undefined, () => {});
  loader.load('images/exterior/frente.jpg', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    ajustarCover(tex, ANCHO, ALTO);
    matFrente.map = tex;
    matFrente.color.set(0xffffff);
    matFrente.needsUpdate = true;
    texturas.push(tex);
  }, undefined, () => {});

  const geometriaEdificio = new THREE.BoxGeometry(ANCHO, ALTO, FONDO);
  const edificio = new THREE.Mesh(geometriaEdificio, [matDerecha, matIzquierda, matTecho, matBase, matFrente, matAtras]);
  edificio.castShadow = desktop;
  edificio.receiveShadow = desktop;
  scene.add(edificio);

  // --- volumen menor 1: terraza retranqueada con barandal ámbar ---
  const geomTerraza = new THREE.BoxGeometry(6, 1.1, 7);
  const matTerraza = new THREE.MeshStandardMaterial({ color: COLOR_OSCURO, roughness: 0.85, metalness: 0.05 });
  const terraza = new THREE.Mesh(geomTerraza, matTerraza);
  terraza.position.set(0, ALTO / 2 + 0.55, -1);
  terraza.castShadow = desktop;
  terraza.receiveShadow = desktop;
  scene.add(terraza);

  const geomBarandal = new THREE.BoxGeometry(1, 1, 1); // se reescala por barra
  const matBarandal = new THREE.MeshStandardMaterial({
    color: COLOR_AMBAR, emissive: COLOR_AMBAR, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.2
  });
  const barras = [];
  const yBarandal = ALTO / 2 + 1.1 + 0.25;
  const anchoT = 6, fondoT = 7, zT = -1, grosor = 0.08, altoBarra = 0.5;
  const tramos = [
    { w: anchoT, d: grosor, x: 0, z: zT - fondoT / 2 },
    { w: anchoT, d: grosor, x: 0, z: zT + fondoT / 2 },
    { w: grosor, d: fondoT, x: -anchoT / 2, z: zT },
    { w: grosor, d: fondoT, x: anchoT / 2, z: zT }
  ];
  for (const t of tramos) {
    const barra = new THREE.Mesh(geomBarandal, matBarandal);
    barra.scale.set(t.w, altoBarra, t.d);
    barra.position.set(t.x, yBarandal, t.z);
    scene.add(barra);
    barras.push(barra);
  }

  // --- volumen menor 2: cuerpo lateral bajo (variación de masa) ---
  const geomAnexo = new THREE.BoxGeometry(3, 3.4, 4.5);
  const matAnexo = new THREE.MeshStandardMaterial({ color: COLOR_OSCURO, roughness: 0.9, metalness: 0.05 });
  const anexo = new THREE.Mesh(geomAnexo, matAnexo);
  anexo.position.set(ANCHO / 2 + 1.5, -ALTO / 2 + 1.7, 3);
  anexo.castShadow = desktop;
  anexo.receiveShadow = desktop;
  scene.add(anexo);

  // --- controles ---
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0.5, 0);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.6;
  controls.minDistance = 16;
  controls.maxDistance = 42;
  controls.maxPolarAngle = 1.45;
  controls.update();

  function ajustarTamano() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, true);
  }
  ajustarTamano();
  const resizeObs = new ResizeObserver(ajustarTamano);
  resizeObs.observe(container);

  // --- pausa fuera de viewport ---
  let visible = true;
  const obsViewport = new IntersectionObserver((entries) => {
    for (const e of entries) visible = e.isIntersecting;
  }, { threshold: 0.01 });
  obsViewport.observe(container);

  let pausadoExterno = false;
  let vivo = true;
  let rafId = 0;

  function tick() {
    if (!vivo) return;
    rafId = requestAnimationFrame(tick);
    if (pausadoExterno || !visible) return;
    controls.update();
    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    dispose() {
      vivo = false;
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      obsViewport.disconnect();
      controls.dispose();

      geometriaSuelo.dispose();
      materialSuelo.dispose();
      texturaSuelo.dispose();

      geometriaEdificio.dispose();
      [matDerecha, matIzquierda, matTecho, matBase, matFrente, matAtras].forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
      texturas.forEach((t) => t.dispose());

      geomTerraza.dispose();
      matTerraza.dispose();
      geomBarandal.dispose();
      matBarandal.dispose();
      geomAnexo.dispose();
      matAnexo.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
    setPaused(p) {
      pausadoExterno = p;
    }
  };
}
