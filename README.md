# Tomates Pro — Guía & Dashboard

Repositorio educativo para cultivar tomates en maceta con **Phostrogen Plant Food (NPK 13-10-27)**.
Incluye:
- Guía paso a paso por etapas (plántula, vegetativo, floración, fructificación).
- Calculadora de dosis y calendario de tareas.
- Registro de riego/fertilización descargable (.csv).
- Vistas **3D**, **AR** y **VR** (con *placeholders* fácilmente reemplazables por tus modelos `.glb`).
- PWA para usar **offline** (service worker + manifest).

## Cómo reemplazar el modelo 3D
1. Copia tu archivo `.glb` en `assets/models/tomato.glb`.
2. Abre `index.html` y verifica que los botones **👁️ Ver en 3D / 📱 Ver en AR / 🥽 VR** apunten a ese archivo.
3. Sube el repositorio a GitHub Pages.

> Este repo incluye un modelo de **caja** como placeholder para VR (A‑Frame). Cuando agregues tu `.glb`, la vista 3D/AR se activará en dispositivos compatibles con WebXR / `<model-viewer>`.


## Novedades v2
- Formularios **🧪 Quiz** y **🎟️ Ticket** con envío opcional a Google Sheets (Apps Script) o descarga CSV.
- Archivo `js/config.js` para definir `GAS_WEB_APP_URL` y correos de notificación.
- Botones rápidos de compartir por WhatsApp y copiar al portapapeles.
