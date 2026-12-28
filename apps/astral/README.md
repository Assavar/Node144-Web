# Astral · NODE144

Astral permite explorar una carta natal gratuita sin registro, comparar cuatro sistemas de casas, consultar cinco tradiciones de horóscopos, calcular compatibilidad y numerología. Las lecturas son simbólicas. Mi cuenta y Tu momento son demostraciones editoriales.

[Arquitectura](ARCHITECTURE.md) · [Migración y despliegue](MIGRATION.md) · [Hoja de ruta](ROADMAP.md) · [Guía de trabajo](AGENTS.md)

## Desarrollo

Desde la raíz del repositorio, ejecutar en una terminal con Python 3

```sh
cd apps/astral
python3 -m http.server 3000 --bind 127.0.0.1 --directory public
```

Abrir http://127.0.0.1:3000/ o http://127.0.0.1:3000/#natal. La aplicación usa HTML, CSS y JavaScript clásico, Canvas 2D e Intl. Funciona sin npm, compilación, secretos ni servidor de aplicación. Para desarrollar el portafolio seguir el [README raíz](../../README.md).

## Verificación

Desde esta carpeta con Node 22 o superior, usar una ruta de salida nueva fuera del proyecto.

```sh
node --test tests/*.test.mjs
node scripts/export.mjs ../../../astral-portable
ASTRAL_PUBLIC_DIR=../../../astral-portable node --test tests/*.test.mjs
```

El directorio exportado solo contiene recursos públicos. Para pruebas de navegador usar Python 3 con Playwright en un entorno virtual. Si Chromium ya está en PATH se puede omitir su descarga.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py
```

La prueba levanta un servidor efímero en loopback. Valida escritorio y móvil, ambos idiomas, controles de animación, navegación y retorno, formularios, ejemplos, PDF y ausencia de peticiones externas. Admite ASTRAL_PUBLIC_DIR para repetirla sobre la exportación o la referencia original. Antes del lanzamiento revisar también Safari, Firefox, teclado, movimiento reducido, impresión física y dispositivos reales.
