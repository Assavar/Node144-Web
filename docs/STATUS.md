# Estado de NODE144 · fase 0

Corte b7a4732, coincidente con origin/main al iniciar la revisión. Se inspeccionaron los 24 archivos versionados y los cinco commits disponibles. La revisión combina lectura de código y pruebas locales de compilación. No incluye una sesión visual en navegador, una auditoría de seguridad ni acceso al panel de Vercel.

**Resultado principal.** Se puede compilar el escaparate. La navegación está implementada en el código. Los accesos a los productos permanecen desactivados. [Alcance de cada ficha](PROJECTS.md).

## Pruebas reproducibles

En una carpeta temporal vacía, extraer `git archive b7a4732` desde el repositorio y ejecutar los comandos siguientes dentro de la copia. Entorno observado con Node 24.22.3 y npm 11.19.1.

| Comprobación | Resultado observado |
| --- | --- |
| `npm ci --no-audit --no-fund` con caché temporal | 273 paquetes instalados. npm advierte sobre el postinstall de esbuild 0.25.9 |
| `npm run lint` | Falla con dos errores y cero avisos. Interfaz vacía AppContentProps en src/App.tsx línea 8 y parámetro sin usar _navigate en src/components/HomePage.tsx línea 57 |
| `npm run build` | Correcto. Vite transforma 2060 módulos. HTML 0,85 kB, CSS 31,86 kB y JS 329,27 kB (103,81 kB gzip). Browserslist avisa de datos caniuse-lite antiguos |
| Inspección de dist/assets/*.css | Existe el umbral de 640 px. Faltan 475 px, las variantes xs y la regla md:top-13 |
| HEAD a / y /about-us del dominio indicado | El proxy del entorno rechazó CONNECT con 403. No se obtuvo respuesta del origen. Disponibilidad y versión publicadas sin verificar |

No hay script test ni suite versionada. Las prioridades siguientes son una propuesta de revisión. No se aplicaron correcciones.

## Hallazgos y riesgos

| Prioridad | Evidencia en la base | Impacto o incertidumbre |
| --- | --- | --- |
| Alta | AboutUsPage.tsx muestra «5+ years», «99% satisfaction» y alude a familias usuarias sin citar fuentes | Riesgo de atribuir trayectoria o resultados sin respaldo. Solicitar fuente, periodo, muestra y definición antes de reutilizar las cifras |
| Alta | tailwind.config.js usa `creens` en extend. Ambas vistas usan xs. HomePage usa md:top-13 sin definición | Se omiten estilos previstos para tamaños y posiciones. Ambas páginas combinan 100vh y overflow-hidden con mínimos interiores de 500 y 400 px. El recorte real requiere prueba visual |
| Alta | Header usa un div con clic para el logo. Las flechas de HomePage solo contienen iconos y su Tooltip recibe show=false | El logo carece de activación propia por teclado y las flechas de nombre accesible explícito. Comprobar recorrido y anuncios con lector de pantalla |
| Media | HomePage líneas 196, 211 y 222 usa comillas simples alrededor de expresiones con `${current.textColor}` | El contador y los dos iconos reciben texto literal en lugar de la clase de color calculada |
| Media | index.html indica español y metadatos en español. La interfaz visible es principalmente inglesa. Hay animaciones infinitas sin tratamiento explícito de movimiento reducido | Posible pronunciación incorrecta y malestar por movimiento. Validar idioma y preferencias del sistema |
| Media | Router depende del servidor para cargas directas. App trata rutas desconocidas como portada | Puede fallar una recarga en producción o quedar oculta una URL equivocada. No hay evidencia de un 404 real en Vercel |
| Media | Dos fallos de lint, sin pruebas ni automatización versionada. App registra la ruta en consola | El build por sí solo no detecta estas regresiones |
| Baja | HomePage reúne 664 líneas de datos, maquetas, eventos y estilos. Header duplica el orden. La ilustración depende del nombre exacto de Wealth Management | Renombrar o reordenar una ficha puede cambiar su imagen o desincronizar colores. También quedan campos icon sin consumir y recursos de plantilla |

## Verificaciones pendientes propuestas

- Comparar entrada directa, recarga y navegación interna a /about-us en el dominio publicado. Registrar estado HTTP, vista y revisión desplegada. Probar también atrás, adelante y una ruta inexistente.
- Revisar a 320×568, 568×320, 475, 640 y 1024 px de ancho y con zoom al 200 %. Comprobar acceso al texto, flechas y Dive in sin solapamientos ni recortes.
- Recorrer con Tab, Enter y flechas. Verificar nombres, foco tras navegar, lectura del proyecto activo y comportamiento sin ratón y con movimiento reducido.
