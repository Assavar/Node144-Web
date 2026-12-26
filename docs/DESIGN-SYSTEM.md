# Diseño observado en b7a4732

Inventario de la implementación. No hay una guía de marca aprobada en el árbol. Las decisiones visuales se reparten entre clases Tailwind, estilos en línea, SVG y propiedades de Framer Motion.

| Elemento | Implementación |
| --- | --- |
| Identidad | N blanca en círculo azul. Header usa un degradado a 135° de #03045E a #0077B6 y texto NODE144 en negrita. Favicon SVG de 32×32. El color de tema HTML es #03045E |
| Cabecera | Fija, 80 px, z-50, desenfoque y sombra. Contenido max-w-7xl. El fondo sigue la ficha. En About Us pasa a blanco translúcido y el botón activo a azul |
| Wealth Management | Fondo amber-100 → orange-100 → yellow-50, texto amber-900 y acento yellow-600 → amber-700. Teléfono con saldo, movimientos y gráfico |
| Tax Oracle | Fondo stone-100 → neutral-50 → amber-50, texto stone-700 y acento stone-600 → amber-600. Calculadora con cursor y números flotantes |
| About Us | Fondo slate-50 → blue-50, texto slate, cifras en dos columnas desde md y botón blue-500 → cyan-500 |
| Tipografía | Familia sans predeterminada de Tailwind, sin fuente de marca importada. Categoría en mayúsculas, título de ficha text-2xl a xl:text-7xl en negrita, estado ligero y descripción text-sm a md:text-xl |
| Controles | Flechas Lucide en círculos fijos, contador de dos dígitos, acción primaria en degradado y secundaria translúcida. Ambas acciones de ficha usan disabled, opacity-60 y cursor-not-allowed |

## Composición y movimiento

HomePage apila contenido hasta lg y después lo coloca en fila. El espacio superior usa clamp entre 80 y 120 px. AboutUsPage reserva 100 px arriba. Los umbrales predeterminados sm, md, lg y xl son 640, 768, 1024 y 1280 px. El xs de 475 px figura en la configuración con una clave errónea y no aparece en el CSS compilado.

Header entra desde arriba en 0,6 s. AnimatePresence en modo wait alterna las fichas mediante desplazamiento de 500 px, giro de 15°, escala y opacidad. Fondos, partículas e ilustraciones repiten animaciones. Tooltip coloca una burbuja oscura sobre el control y depende de la visibilidad que le envía HomePage.

`src/index.css` contiene además clases glass-panel, btn-*, nav-arrow y particles. Su declaración por sí sola no determina el aspecto del carrusel, construido principalmente con utilidades directamente en JSX. [Limitaciones y pruebas pendientes](STATUS.md).
