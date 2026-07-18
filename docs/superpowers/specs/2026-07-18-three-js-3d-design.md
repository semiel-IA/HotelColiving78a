# Diseño: Experiencias 3D con Three.js — Hotel Coliving 78A

**Fecha:** 2026-07-18 · **Estado:** aprobado (usuario delegó decisiones técnicas)

## Contexto y decisiones del usuario

- Sitio estático existente (HTML/CSS/JS plano, sin build) con estética oscura de lujo (ámbar `#d4a853`, Cinzel Decorative + Inter). La estética **se conserva**.
- Experiencias elegidas: **maqueta 3D del edificio + galería 3D de habitaciones + hero con escena 3D**.
- **3D adaptativo**: aligerado en móvil, maqueta bajo demanda, respeta `prefers-reduced-motion` y ausencia de WebGL.
- Hosting: **Netlify** (case-sensitive, archivos estáticos). El repo GitHub `semiel-IA/HotelColiving78a` es el canal de subida.
- Enfoque técnico: **A — Three.js autohospedado sin build system** (vendorizado en `js/vendor/`, import map, módulos ES cargados perezosamente). El flujo actual de edición y `generate-rooms.ps1` no cambian.
- Maqueta: **procedural con fotos reales como texturas** (frente.jpg / lado.jpg sobre volumen del edificio). Motivo: cuenta Higgsfield sin créditos para generar GLB por IA; el procedural pesa menos y carga más rápido. Si luego hay créditos, se sustituye por GLB con GLTFLoader.

## Arquitectura

```
index.html          ← importmap + <script type="module" src="js/main3d.js">
js/
  vendor/three.module.min.js          (three pinneado)
  vendor/addons/controls/OrbitControls.js
  main3d.js         ← detección de capacidades + lazy-load por sección (IntersectionObserver)
  hero3d.js         ← partículas doradas + parallax de mouse sobre el hero
  galeria3d.js      ← anillo 3D arrastrable con las 15 fotos de habitaciones
  edificio3d.js     ← maqueta del edificio con OrbitControls, fotos como texturas
```

**Contrato de módulo:** cada módulo exporta `export function init(container, ctx)` donde `ctx = { mobile:boolean, reducedMotion:boolean, dpr:number }`. Devuelve `{ dispose() }`. `main3d.js` es el único que decide cuándo inicializar (sección cerca del viewport) y cuándo descartar. Nada se ejecuta si no hay WebGL o si `saveData` está activo (fallback = contenido actual sin 3D).

## Las tres experiencias

1. **Hero 3D** (`hero3d.js`): canvas transparente superpuesto al fondo del hero actual; ~350 partículas doradas (~120 en móvil) con drift lento y parallax sutil al mover el mouse. Con `reducedMotion`: no se inicializa.
2. **Galería 3D de habitaciones** (`galeria3d.js`): en la sección Habitaciones, encima del grid actual (que se conserva por SEO/conversión/móvil), un anillo 3D con las 15 fotos `camahN.jpg` como planos; arrastrar/swipe para girar, inercia; foto frontal muestra nombre y precio; click/tap navega a `habitacion-N.html`. Texturas a resolución reducida en móvil.
3. **Maqueta del edificio** (`edificio3d.js`): nueva sección "El Edificio" (entre Servicios y Comodidades). Volumen del edificio (cajas: cuerpo + retranqueos) con `frente.jpg` en la fachada frontal, `lado.jpg` en la lateral, techo/laterales en tonos del sitio; suelo con sombra suave; OrbitControls limitado (sin pan, zoom acotado, auto-rotación lenta). En móvil y con datos limitados: póster estático (`frente.jpg`) con botón "Ver en 3D" que carga el módulo bajo demanda; en desktop se inicializa al entrar al viewport.

## Rendimiento / accesibilidad

- Presupuesto: three.module.min.js ~155 KB gzip, se descarga una vez y solo cuando alguna sección 3D va a mostrarse. Texturas = fotos ya existentes.
- `powerPreference:'low-power'` en móvil, DPR limitado a 2, `dispose()` al salir de viewport prolongadamente (galería/edificio pausan su rAF cuando no son visibles).
- Todos los contenidos siguen accesibles sin 3D (el 3D es capa de mejora progresiva). Canvas con `aria-hidden`; la información de habitaciones vive en el grid HTML.

## Publicación

- Sitio en la **raíz del repo** (Netlify publish dir = raíz, sin build command).
- Flujo: commit → push a `origin main`. El usuario conecta Netlify al repo.
- `last deploy/` queda fuera del repo como respaldo local del estado anterior.

## Verificación

- Sintaxis de módulos con `node --check` (como .mjs temporales).
- Chequeo de rutas de assets case-sensitive (script existente de la sesión anterior).
- Render smoke-test headless con Edge si el entorno lo permite; si no, revisión de código por el orquestador.

## Orquestación de modelos

- **Fable (orquestador):** diseño, integración HTML/CSS, revisión, git.
- **Sonnet (1 subagente):** implementación de los 4 módulos JS contra el contrato de arriba (tarea autocontenida, mejor costo/calidad; un solo agente reutiliza contexto y ahorra tokens frente a 3 agentes).
- **Haiku:** barrido QA mecánico final (greps, rutas) si aplica.
