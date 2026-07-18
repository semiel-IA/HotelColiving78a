// Orquestador de los módulos 3D del sitio. Único punto de entrada cargado por index.html.
// Si no hay WebGL o el usuario tiene "ahorro de datos" activado, no se hace nada:
// el sitio funciona igual sin las capas 3D (son decorativas / progresivas).

function tieneWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

function idle(fn, timeout) {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(fn, { timeout: timeout || 2000 });
  } else {
    setTimeout(fn, 200);
  }
}

(function main() {
  if (!tieneWebGL()) return;
  if (navigator.connection && navigator.connection.saveData === true) return;

  const ctx = {
    mobile: window.matchMedia('(max-width: 768px), (pointer: coarse)').matches,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    dpr: Math.min(window.devicePixelRatio || 1, 2)
  };

  // Instancias activas para poder pausarlas globalmente.
  const instancias = [];
  function registrar(inst) {
    if (inst) instancias.push(inst);
  }

  document.addEventListener('visibilitychange', () => {
    const pausado = document.hidden;
    for (const inst of instancias) {
      if (inst && typeof inst.setPaused === 'function') inst.setPaused(pausado);
    }
  });

  // --- HERO: partículas doradas ---
  const heroEl = document.getElementById('hero3d');
  if (heroEl && !ctx.reducedMotion) {
    idle(() => {
      import('./hero3d.js').then((mod) => {
        registrar(mod.init(heroEl, ctx));
      }).catch(() => {});
    });
  }

  // --- GALERÍA: anillo 3D de habitaciones ---
  const galeriaEl = document.getElementById('galeria3d');
  if (galeriaEl) {
    let iniciado = false;
    const arrancarGaleria = () => {
      if (iniciado) return;
      iniciado = true;
      galeriaEl.removeAttribute('aria-hidden');
      import('./galeria3d.js').then((mod) => {
        registrar(mod.init(galeriaEl, ctx));
      }).catch(() => {
        galeriaEl.setAttribute('aria-hidden', 'true'); // vuelve a plegarse si el módulo no cargó
      });
    };
    const obsGaleria = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          arrancarGaleria();
          obsGaleria.disconnect();
        }
      }
    }, { rootMargin: '400px' });
    obsGaleria.observe(galeriaEl);
  }

  // --- EDIFICIO: maqueta 3D ---
  const edificioEl = document.getElementById('edificio3d');
  const edificioBtn = document.getElementById('edificio3dBtn');
  if (edificioEl) {
    let iniciado = false;
    const arrancarEdificio = () => {
      if (iniciado) return;
      iniciado = true;
      edificioEl.classList.add('is-3d');
      import('./edificio3d.js').then((mod) => {
        registrar(mod.init(edificioEl, ctx));
      }).catch(() => {
        edificioEl.classList.remove('is-3d'); // restaura póster y botón si el módulo no cargó
        iniciado = false;
      });
    };

    if (!ctx.mobile) {
      const obsEdificio = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            arrancarEdificio();
            obsEdificio.disconnect();
          }
        }
      }, { rootMargin: '400px' });
      obsEdificio.observe(edificioEl);
    }

    if (edificioBtn) {
      edificioBtn.addEventListener('click', arrancarEdificio);
    }
  }
})();
