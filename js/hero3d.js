// Partículas doradas flotantes con parallax suave para el hero.
import * as THREE from 'three';

const COLOR_AMBAR = 0xd4a853;

// Genera una textura de sprite circular suave (radial gradient) sin depender de assets externos.
function crearTexturaSprite() {
  const tam = 64;
  const canvas = document.createElement('canvas');
  canvas.width = tam;
  canvas.height = tam;
  const g = canvas.getContext('2d');
  const grad = g.createRadialGradient(tam / 2, tam / 2, 0, tam / 2, tam / 2, tam / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.7)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, tam, tam);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function init(container, ctx) {
  const cantidad = ctx.mobile ? 120 : 350;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 50);
  camera.position.set(0, 0, 10);
  const camBase = { x: 0, y: 0 };
  const camObjetivo = { x: 0, y: 0 };

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(ctx.dpr);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // --- geometría de partículas ---
  const posiciones = new Float32Array(cantidad * 3);
  const fases = new Float32Array(cantidad); // fase del seno de oscilación horizontal
  const velocidades = new Float32Array(cantidad); // velocidad ascendente individual
  const anchoX = 16, altoY = 10, profZ = 10;

  for (let i = 0; i < cantidad; i++) {
    posiciones[i * 3 + 0] = (Math.random() - 0.5) * anchoX;
    posiciones[i * 3 + 1] = (Math.random() - 0.5) * altoY;
    posiciones[i * 3 + 2] = (Math.random() - 0.5) * profZ;
    fases[i] = Math.random() * Math.PI * 2;
    velocidades[i] = 0.15 + Math.random() * 0.25;
  }

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));

  const textura = crearTexturaSprite();
  const material = new THREE.PointsMaterial({
    color: COLOR_AMBAR,
    size: 0.22,
    map: textura,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });

  const puntos = new THREE.Points(geometria, material);
  scene.add(puntos);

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

  // --- parallax con el mouse (solo desktop) ---
  let onMouseMove = null;
  if (!ctx.mobile) {
    onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      camObjetivo.x = camBase.x - nx * 0.5;
      camObjetivo.y = camBase.y + ny * 0.5;
    };
    window.addEventListener('mousemove', onMouseMove);
  }

  let pausado = false;
  let vivo = true;
  let rafId = 0;
  let anterior = performance.now();

  function tick(ahora) {
    if (!vivo) return;
    rafId = requestAnimationFrame(tick);
    if (pausado) { anterior = ahora; return; }

    const dt = Math.min((ahora - anterior) / 1000, 0.1);
    anterior = ahora;

    const arr = geometria.attributes.position.array;
    for (let i = 0; i < cantidad; i++) {
      const idx = i * 3;
      arr[idx + 1] += velocidades[i] * dt * 0.4; // drift ascendente lento
      if (arr[idx + 1] > altoY / 2) arr[idx + 1] = -altoY / 2; // envolvimiento
      fases[i] += dt * 0.6;
      arr[idx] += Math.sin(fases[i]) * 0.0015;
    }
    geometria.attributes.position.needsUpdate = true;

    // suavizado (lerp) de la cámara hacia el objetivo de parallax
    camera.position.x += (camObjetivo.x - camera.position.x) * 0.04;
    camera.position.y += (camObjetivo.y - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    dispose() {
      vivo = false;
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      if (onMouseMove) window.removeEventListener('mousemove', onMouseMove);
      geometria.dispose();
      material.dispose();
      textura.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
    setPaused(p) {
      pausado = p;
      anterior = performance.now();
    }
  };
}
