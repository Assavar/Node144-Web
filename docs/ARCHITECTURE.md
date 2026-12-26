# Arquitectura técnica

Base b7a4732. Los 24 archivos versionados forman una sola aplicación de página única. El paquete ESM privado se llama `portfolio` y lleva la versión 0.0.0.

## Recorrido de una visita

1. `index.html` declara metadatos estáticos, carga `public/favicon.svg` desde /favicon.svg y ofrece #root. `src/main.tsx` importa `src/index.css` y monta App con createRoot y StrictMode.
2. `src/components/Router.tsx` inicializa la ruta desde location.pathname. Inyecta currentPath y navigate en su único hijo con cloneElement. Al navegar usa pushState y actualiza el estado. Escucha popstate para atrás y adelante y retira el listener al desmontar.
3. `src/App.tsx` mantiene Header y selecciona AboutUsPage únicamente para la coincidencia exacta `/about-us`. El resto, incluido `/about-us/`, cae en HomePage si el servidor entregó el HTML. No hay vista 404.
4. En `src/components/HomePage.tsx`, los botones y las teclas izquierda y derecha cambian el índice circular y la dirección. Un efecto comunica el índice a AppContent. `Header.tsx` consulta su propia tabla de colores por posición. La selección local vuelve a cero al remontar HomePage. No se guarda en la URL.
5. `Tooltip.tsx` recibe contenido, visibilidad y retardo. HomePage controla el estado de hover. `AboutUsPage.tsx` contiene texto y cifras fijas. Dive in y el logo navegan a la raíz.

Los datos residen en el cliente. No se encontraron llamadas a servicios de negocio, persistencia, autenticación, servidor propio, base de datos ni integración con modelos de IA.

## Dependencias y archivos de soporte

Versiones directas resueltas en `package-lock.json`. Los rangos se mantienen en `package.json`.

| Área | Paquetes |
| --- | --- |
| Interfaz | react y react-dom 19.1.1, framer-motion 12.23.12, lucide-react 0.539.0 |
| Compilación | vite 7.1.2, @vitejs/plugin-react 5.0.0, typescript 5.8.3, @types/react 19.1.10, @types/react-dom 19.1.7 |
| CSS | tailwindcss 3.3.6, postcss 8.4.31, autoprefixer 10.4.16 |
| Análisis | eslint y @eslint/js 9.33.0, typescript-eslint 8.39.1, eslint-plugin-react-hooks 5.2.0, eslint-plugin-react-refresh 0.4.20, globals 16.3.0 |

- `tsconfig.json` referencia `tsconfig.app.json` (src, ES2022) y `tsconfig.node.json` (vite.config.ts, ES2023). Ambos usan strict y noEmit. `src/vite-env.d.ts` aporta tipos de Vite.
- `vite.config.ts` activa React. `postcss.config.js` aplica Tailwind y Autoprefixer. `tailwind.config.js` busca clases en index.html y src. `src/App.css` y `src/assets/react.svg` son restos sin importar.
- `eslint.config.js` configura reglas JS, TS, Hooks y Fast Refresh para TS/TSX, excluyendo dist. `.gitignore` cubre dependencias, salidas, varios .env, logs, editores y .vercel. El README original describe la plantilla.

## Compilación y entrega

`npm run build` encadena `tsc -b && vite build`. TypeScript comprueba tipos antes de que Vite empaquete HTML, JS, CSS y copie public a dist. ESLint queda fuera de esa cadena. La vista previa local usa Vite.

El dominio comunicado corresponde a Vercel. El repositorio carece de vercel.json, flujos de CI versionados y script de despliegue. El comando y directorio anteriores describen el resultado local. Falta confirmar en Vercel la rama publicada, revisión, versión de Node, comandos efectivos y reglas de reescritura. Una visita directa a /about-us necesita recibir la aplicación antes de que Router pueda intervenir. Véanse las [pruebas](STATUS.md).
