# Guía de trabajo en NODE144

Aplicable a este repositorio. Para ChatGPT, Codex, Dots u otro asistente, compartir esta guía junto con README.md, docs/STATUS.md y docs/DECISIONS.md. Si la conversación carece de acceso al árbol, indicar la revisión de los documentos y qué no se pudo contrastar.

1. Comprobar `git status -sb` y `git rev-parse --short HEAD`. Respetar cambios ajenos. El corte técnico de la fase 0 es b7a4732. Comparar revisiones antes de reutilizar diagnósticos.
2. Leer docs/PROJECTS.md y docs/VISION.md antes de atribuir capacidades u objetivos. Para cambios técnicos consultar docs/ARCHITECTURE.md y docs/DESIGN-SYSTEM.md.
3. En fase 0 trabajar en `docs/foundation-2027` y limitar el cambio a Markdown. Mantener intactos código, dependencias, lockfile y configuración de Vercel. En fase 0.1 se permite publicar esta rama y abrir una PR en borrador hacia `main`, incluidos los despliegues automáticos de tipo Preview, siempre que no haya evidencia de que la rama esté vinculada a producción. Los despliegues de producción y la fusión en `main` quedan fuera de la autorización. Consultar D04 en [docs/DECISIONS.md](docs/DECISIONS.md).
4. Separar hechos con ruta o commit, contexto aportado, hipótesis con forma de validación y propuestas pendientes. Registrar decisiones aceptadas con su fuente. Una conversación exploratoria o una frase comercial no constituye aprobación.
5. Revisar enlaces, `git diff --check` y el inventario frente a la base. Para reproducir las pruebas de esta fase usar una copia temporal de la revisión y los comandos del README. Informar por separado de lint y compilación.
6. Al cerrar una sesión entregar rama, revisión, cambios, comprobaciones, límites y próxima decisión. Si cambia un dato, actualizar su documento de referencia y enlazarlo desde los demás. Evitar incluir secretos o datos personales en los traspasos.
