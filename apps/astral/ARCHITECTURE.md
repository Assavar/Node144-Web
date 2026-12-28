# Arquitectura de Astral

## Aislamiento

La base de NODE144 en 05fd2b4 es una SPA React 19 con TypeScript, Vite 7, Tailwind y Framer Motion. No había un sistema compartido de aplicaciones, usuarios o servicios. Astral se incorpora como aplicación estática autónoma en el mismo repositorio. La carpeta public/ propia evita tanto el dist/ ignorado por Git como la copia automática de archivos desde public/ del portafolio. No hacen falta workspaces ni dependencias compartidas. El límite de despliegue es la carpeta, aunque las ramas e historial de Git son comunes.

## Módulos públicos

| Pieza | Responsabilidad |
| --- | --- |
| index.html, style.css, area.css, icons.js | Estructura, diseño adaptable, impresión e iconos SVG |
| app.js | Catálogo de rutas hash, títulos, navegación y cambio de idioma |
| base.js, forms.js | Estado temporal, ciudades y zonas IANA, tr, escape, fechas DD/MM/AAAA y MM/DD/YYYY |
| astro.js | Efemérides, horizonte, casas, calendarios, numerología y relaciones entre signos |
| content.js | Vocabulario bilingüe y tablas de interpretación, métodos y síntesis de casas |
| natal.js, horoscopes.js, compatibility.js, numbers.js | Formularios y resultados de cada herramienta |
| motion.js | Canvas orbital, construcción de carta, transiciones, pausa e impresión |
| about.js | Método, aproximaciones y fuentes |
| features.js, area.js | Clasificación por función y vistas ilustrativas de cuenta y ocho temas |

Los scripts defer comparten ámbito global. app.js arranca al final y detiene la animación anterior al cambiar de vista. La extracción editorial conserva las funciones originales. Persisten textos junto al HTML en cada vista y utilidades compartidas en natal.js. Evitar cambios de orden sin probar todas las rutas.

## Del formulario al resultado

1. La fecha se normaliza a ISO y la hora a 24 horas. Se resuelve la ciudad localmente o mediante coordenadas y zona manuales. localToUTC invierte la representación Intl, rechaza horas inexistentes y avisa de posibles repeticiones por cambio horario.
2. ephemeris aproxima longitudes tropicales geocéntricas de diez cuerpos mediante elementos orbitales y correcciones simplificadas. chart asigna signos de 30 grados, compara con el día siguiente para retrogradación y detecta aspectos según orbes. horizon calcula ascendente y medio cielo.
3. Placidus resuelve por bisección fracciones de semiarco. Casas iguales comienza en el ascendente y Signos enteros al inicio de su signo. Porfirio triseca los cuadrantes. chartOptions omite sistemas inviables en latitudes extremas. Sin hora se toma mediodía local y se omiten horizonte y casas.
4. La comparación conserva cada asignación. La lectura combinada agrupa casas distintas por planeta y explica qué métodos las producen. No promedia posiciones.
5. Horóscopos usa signo solar tropical, calendario chino de Intl, intervalos egipcios, ciclo maya y desplazamiento sideral aproximado para la tradición védica. Compatibilidad combina signos solares, elementos y modalidades. lifeNumber suma dígitos de la fecha y reduce conservando 11, 22 y 33.

Las fechas admitidas van de 1900 a 2099. La precisión astronómica es limitada y las zonas históricas y el calendario chino dependen del navegador. Los datos se mantienen en memoria y se pierden al recargar. El historial conserva indicadores de vista y sistema. Imprimir o guardar un PDF crea una copia bajo control del usuario.

## Extensiones sin activar

[contracts.d.ts](contracts.d.ts) define contratos independientes sin implementación ni importación desde el navegador. Identity resuelve un sujeto, AccessPolicy decide por capacidad, UserStorage abstrae la persistencia y BillingEntitlements aporta derechos de compra si se elige ese modelo. Los identificadores futuros son propuestas. No se asigna ninguna prestación de pago. La política del servidor deberá validar cada acceso antes de entregar contenido privado. featureAccess solo clasifica la presentación pública de hoy. El registro por sí solo no determinará derechos comerciales.
