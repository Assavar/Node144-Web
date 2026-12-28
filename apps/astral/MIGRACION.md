# Astral en un alojamiento propio

La versión 11 es estática. El directorio público es `dist/`. No necesita un servidor de aplicaciones, proveedor de identidad, claves, cookies de registro ni servicios de pago. La carta natal se calcula en el navegador. Los datos se pierden al recargar la página.

## Copia y comprobación

Con Node.js 22 o superior, desde la raíz del proyecto y con una carpeta de destino que todavía no exista, ejecuta

```sh
node --test tests/static.test.mjs
node scripts/export.mjs ../astral-portable
ASTRAL_PUBLIC_DIR=../astral-portable node --test tests/static.test.mjs
```

También se puede copiar directamente el contenido de `dist/`. Sirve esos archivos con sus tipos HTML, CSS y JavaScript desde una carpeta de pruebas. Los recursos tienen rutas relativas y la navegación usa fragmentos como `#natal`. Comprueba en móvil y escritorio la entrada directa, la recarga, el botón Atrás, los dos idiomas y la impresión. Antes de cambiar el dominio, comprueba el certificado HTTPS en el alojamiento de destino. Este proyecto no cambia DNS.

## Qué se puede sustituir por separado

| Pieza | Archivo | Alcance |
| --- | --- | --- |
| Navegación | `dist/app.js` | El catálogo define las rutas, los títulos bilingües y las vistas de ejemplo. |
| Cálculos y animación | `dist/astro.js`, `dist/motion.js` | Posiciones, casas y presentación de la carta. |
| Herramientas abiertas | `dist/natal.js`, `dist/numbers.js`, `dist/compatibility.js`, `dist/horoscopes.js` | Cada herramienta tiene su propia vista. |
| Elementos compartidos | `dist/base.js`, `dist/forms.js`, `dist/icons.js`, `dist/style.css` | Estado temporal, formularios, iconos y estilos. Mantén el orden de carga de `index.html`. |
| Vistas futuras | `dist/area.js`, `dist/area.css` | Mi cuenta y Tu momento. Los ocho temas muestran ejemplos editoriales y el gráfico es ilustrativo. |

## Decisiones para una fase posterior

- Mantener la carta natal pública y gratuita. Las demás herramientas actuales siguen abiertas.
- Cuando se elija un sistema propio de cuentas, separar la identidad de los permisos. Reservar las lecturas personalizadas de Tu momento a usuarios registrados y validar el acceso en el servidor antes de entregar resultados. El indicador `preview` solo rotula una vista.
- Decidir por separado qué prestaciones, si las hay, serán de pago. No asumir que registrarse equivale a suscribirse. Prever que el servidor consulte permisos por función y que el proveedor de facturación pueda sustituirse.
- Antes de guardar una carta, definir consentimiento, conservación, exportación y borrado. Esta versión no crea perfiles ni recopila datos de alta.

No hay cuentas, sesiones, pagos, fechas personalizadas de Tu momento ni datos de usuarios que migrar en esta entrega.
