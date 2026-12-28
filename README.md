# NODE144

[Astral · aplicación independiente](apps/astral/README.md) · [Migración de la v11](apps/astral/MIGRATION.md)

Esta web presenta dos conceptos fintech mediante un carrusel y una página institucional. En la revisión `b7a4732` hay una interfaz pública en React. Las maquetas de Wealth Management y Tax Oracle carecen de operaciones financieras o fiscales. El rumbo del proyecto está en revisión.

[Web indicada por el responsable](https://node144-web.vercel.app) · [Auditoría y límites de verificación](docs/STATUS.md) · [Guía para asistentes](AGENTS.md)

## Cómo orientarse

| Pregunta | Documento |
| --- | --- |
| ¿Qué se muestra y qué funciona? | [Productos](docs/PROJECTS.md) |
| ¿Cómo circulan los datos y cómo se compila? | [Arquitectura](docs/ARCHITECTURE.md) |
| ¿Cómo se construye la interfaz? | [Diseño](docs/DESIGN-SYSTEM.md) |
| ¿Qué cambió en 2025? | [Historial](docs/HISTORY.md) |
| ¿Qué está decidido? | [Decisiones](docs/DECISIONS.md) |
| ¿Qué se quería conseguir? | [Visión histórica](docs/VISION.md) |
| ¿Qué falta definir? | [Objetivos](docs/OBJECTIVES.md) |
| ¿En qué orden podría abordarse? | [Hoja de ruta propuesta](docs/ROADMAP.md) |

## Ejecución local

Usar npm y una versión de Node compatible con Vite 7 (`^20.19.0 || >=22.12.0`). En una copia limpia, ejecutar `npm ci` y después `npm run dev`. Abrir la URL que indique Vite. Probar las flechas, About Us y Dive in.

Ejecutar por separado `npm run lint` y `npm run build`. El primero tiene dos errores conocidos. Tras compilar, `npm run preview` sirve localmente el contenido de `dist/`. No se requieren claves para las vistas actuales.

## Referencia heredada

Se conserva la guía original de la plantilla. Aquí se usa el plugin React con Babel. SWC y las reglas adicionales de abajo son alternativas de la plantilla.

<details>
<summary>Guía original de React, TypeScript y Vite</summary>

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

</details>
