// Anillo 3D arrastrable con las habitaciones (lee el DOM ya poblado de #roomGrid).
import * as THREE from 'three';

const RADIO = 6;
const ANCHO_TARJETA = 2.6;
const ALTO_TARJETA = 1.95; // relación 4:3
const PIXEL_A_RAD = 0.0032;
const RUEDA_A_RAD = 0.0022;

// Fallback de color sólido cuando una textura no carga (evita romper la escena).
function crearTexturaColor(hex) {
  const canvas = document.createElement('canvas');
  canvas.width = 8;
  canvas.height = 8;
  const g = canvas.getContext('2d');
  g.fillStyle = hex;
  g.fillRect(0, 0, 8, 8);
  return new THREE.CanvasTexture(canvas);
}

// Ajusta repeat/offset de la textura para un encaje tipo "cover" sin deformar la foto.
function ajustarCover(textura, anchoPlano, altoPlano) {
  const img = textura.image;
  if (!img || !img.width || !img.height) return;
  const aspectoPlano = anchoPlano / altoPlano;
  const aspectoImg = img.width / img.height;
  if (aspectoImg > aspectoPlano) {
    const repeatX = aspectoPlano / aspectoImg;
    textura.repeat.set(repeatX, 1);
    textura.offset.set((1 - repeatX) / 2, 0);
  } else {
    const repeatY = aspectoImg / aspectoPlano;
    textura.repeat.set(1, repeatY);
    textura.offset.set(0, (1 - repeatY) / 2);
  }
  textura.needsUpdate = true;
}

// Carga una textura; en móvil reduce la imagen a máx 512px vía canvas antes de subirla a la GPU.
function cargarTextura(url, mobile) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let textura;
      if (mobile) {
        const max = 512;
        const escala = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * escala));
        const h = Math.max(1, Math.round(img.height * escala));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        textura = new THREE.CanvasTexture(canvas);
      } else {
        textura = new THREE.Texture(img);
        textura.needsUpdate = true;
      }
      textura.colorSpace = THREE.SRGBColorSpace;
      resolve(textura);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function normalizarAngulo(a) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

export function init(container, ctx) {
  const caption = document.getElementById('galeria3dCaption');

  const nodos = Array.from(document.querySelectorAll('#roomGrid .room-card'));

  const habitaciones = nodos.map((a) => {
    const img = a.querySelector('.room-card-img');
    const h3 = a.querySelector('h3');
    const precio = a.querySelector('.room-card-price');
    return {
      src: img ? img.getAttribute('src') : '',
      nombre: h3 ? h3.textContent.trim() : '',
      precio: precio ? precio.textContent.trim() : '',
      href: a.getAttribute('href') || '#'
    };
  }).slice(0, 15);

  const total = habitaciones.length || 1;
  const angleStep = (Math.PI * 2) / total;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0.85, RADIO + 4.8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(ctx.dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.touchAction = 'pan-y';
  container.appendChild(renderer.domElement);

  const luzAmbiente = new THREE.AmbientLight(0xfff2df, 0.65);
  const luzCalida = new THREE.PointLight(0xd4a853, 1.3, 30, 2);
  luzCalida.position.set(0, 3, RADIO + 4);
  scene.add(luzAmbiente, luzCalida);

  const geometriaPlano = new THREE.PlaneGeometry(ANCHO_TARJETA, ALTO_TARJETA);
  const grupo = new THREE.Group();
  scene.add(grupo);

  const tarjetas = habitaciones.map((h, i) => {
    const baseAngle = i * angleStep;
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: crearTexturaColor('#3a3128'),
      roughness: 0.85,
      metalness: 0,
      transparent: true,
      opacity: 1,
      side: THREE.FrontSide
    });
    const mesh = new THREE.Mesh(geometriaPlano, material);
    mesh.position.set(Math.sin(baseAngle) * RADIO, 0, Math.cos(baseAngle) * RADIO);
    mesh.rotation.y = baseAngle;
    mesh.userData.baseAngle = baseAngle;
    mesh.userData.datos = h;
    grupo.add(mesh);
    return mesh;
  });

  // Carga diferida de texturas reales (aprovecha la caché HTTP de las imágenes ya usadas en el grid).
  tarjetas.forEach((mesh, i) => {
    const h = habitaciones[i];
    if (!h.src) return;
    cargarTextura(h.src, ctx.mobile).then((textura) => {
      if (!textura) return; // se conserva el material de respaldo
      ajustarCover(textura, ANCHO_TARJETA, ALTO_TARJETA);
      const anterior = mesh.material.map;
      mesh.material.map = textura;
      mesh.material.needsUpdate = true;
      if (anterior) anterior.dispose();
    });
  });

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

  // --- estado de interacción ---
  let rotY = 0;
  let velocidad = 0;
  let arrastrando = false;
  let punteroId = null;
  let ultimoX = 0;
  let inicioX = 0;
  let inicioY = 0;
  let ultimoTiempo = 0;
  let enSnap = false;
  let indiceAnunciado = -1;
  let temporizadorRueda = null;

  function indiceFrontalDesdeRotacion(rot) {
    const idxFloat = -rot / angleStep;
    return Math.round(idxFloat);
  }

  function iniciarSnap() {
    enSnap = true;
  }

  function actualizarCaption(idxObjetivo) {
    const idx = ((idxObjetivo % total) + total) % total;
    if (idx === indiceAnunciado) return;
    indiceAnunciado = idx;
    const h = habitaciones[idx];
    if (caption && h) caption.textContent = `${h.nombre} — ${h.precio}`;
  }

  const raycaster = new THREE.Raycaster();
  const puntero2D = new THREE.Vector2();

  function tarjetaFrontalActual() {
    let mejor = null;
    let mejorDist = Infinity;
    for (const mesh of tarjetas) {
      const efectivo = normalizarAngulo(mesh.userData.baseAngle + rotY);
      const d = Math.abs(efectivo);
      if (d < mejorDist) { mejorDist = d; mejor = mesh; }
    }
    return mejor;
  }

  function alPointerDown(e) {
    arrastrando = true;
    enSnap = false;
    velocidad = 0;
    punteroId = e.pointerId;
    ultimoX = e.clientX;
    inicioX = e.clientX;
    inicioY = e.clientY;
    ultimoTiempo = performance.now();
    try { renderer.domElement.setPointerCapture(punteroId); } catch (err) { /* ignorar */ }
  }

  function alPointerMove(e) {
    if (!arrastrando || e.pointerId !== punteroId) return;
    const ahora = performance.now();
    const dx = e.clientX - ultimoX;
    ultimoX = e.clientX;
    const dt = Math.max((ahora - ultimoTiempo) / 1000, 0.001);
    rotY -= dx * PIXEL_A_RAD;
    velocidad = (-dx * PIXEL_A_RAD) / dt;
    ultimoTiempo = ahora;
  }

  function alPointerUp(e) {
    if (e.pointerId !== punteroId) return;
    arrastrando = false;
    try { renderer.domElement.releasePointerCapture(punteroId); } catch (err) { /* ignorar */ }

    const movTotal = Math.hypot(e.clientX - inicioX, e.clientY - inicioY);
    if (movTotal < 6) {
      // Tap/click: si cae sobre la tarjeta frontal, navega a su habitación.
      const rect = renderer.domElement.getBoundingClientRect();
      puntero2D.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      puntero2D.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(puntero2D, camera);
      const frontal = tarjetaFrontalActual();
      if (frontal) {
        const hit = raycaster.intersectObject(frontal, false);
        if (hit.length > 0) {
          window.location.href = frontal.userData.datos.href;
          return;
        }
      }
      iniciarSnap();
    } else {
      iniciarSnap();
    }
  }

  function alWheel(e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // deja pasar el scroll vertical normal
    e.preventDefault();
    enSnap = false;
    rotY -= e.deltaX * RUEDA_A_RAD;
    velocidad = 0;
    clearTimeout(temporizadorRueda);
    temporizadorRueda = setTimeout(iniciarSnap, 140);
  }

  renderer.domElement.addEventListener('pointerdown', alPointerDown);
  renderer.domElement.addEventListener('pointermove', alPointerMove);
  renderer.domElement.addEventListener('pointerup', alPointerUp);
  renderer.domElement.addEventListener('pointercancel', alPointerUp);
  renderer.domElement.addEventListener('wheel', alWheel, { passive: false });

  // --- pausa automática fuera de viewport ---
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

    if (!arrastrando) {
      if (Math.abs(velocidad) > 0.02) {
        rotY += velocidad * (1 / 60);
        velocidad *= 0.93;
      } else if (!enSnap && Math.abs(velocidad) <= 0.02 && velocidad !== 0) {
        velocidad = 0;
        iniciarSnap();
      }
      if (enSnap) {
        const idxObjetivo = indiceFrontalDesdeRotacion(rotY);
        const objetivoRot = -idxObjetivo * angleStep;
        rotY += (objetivoRot - rotY) * 0.18;
        if (Math.abs(objetivoRot - rotY) < 0.0008) {
          rotY = objetivoRot;
          enSnap = false;
          actualizarCaption(idxObjetivo);
        }
      }
    }

    grupo.rotation.y = rotY;

    // Atenuación por distancia angular respecto al frente + realce de la tarjeta frontal.
    for (const mesh of tarjetas) {
      const efectivo = normalizarAngulo(mesh.userData.baseAngle + rotY);
      const d = Math.abs(efectivo) / Math.PI; // 0 = frente, 1 = fondo
      const brillo = THREE.MathUtils.lerp(1, 0.32, d);
      mesh.material.opacity = THREE.MathUtils.lerp(1, 0.4, d);
      mesh.material.color.setScalar(brillo);
      const escala = THREE.MathUtils.lerp(1.07, 1, Math.min(d * 3, 1));
      mesh.scale.set(escala, escala, 1);
    }

    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  // Snap inicial y caption con la primera tarjeta.
  actualizarCaption(0);

  return {
    dispose() {
      vivo = false;
      cancelAnimationFrame(rafId);
      clearTimeout(temporizadorRueda);
      resizeObs.disconnect();
      obsViewport.disconnect();
      renderer.domElement.removeEventListener('pointerdown', alPointerDown);
      renderer.domElement.removeEventListener('pointermove', alPointerMove);
      renderer.domElement.removeEventListener('pointerup', alPointerUp);
      renderer.domElement.removeEventListener('pointercancel', alPointerUp);
      renderer.domElement.removeEventListener('wheel', alWheel);

      geometriaPlano.dispose();
      for (const mesh of tarjetas) {
        if (mesh.material.map) mesh.material.map.dispose();
        mesh.material.dispose();
      }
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
