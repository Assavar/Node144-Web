# Inventario de productos

Fuente en b7a4732, `src/components/HomePage.tsx`, array projects y renderizado de acciones e ilustraciones. El campo price contiene una etiqueta de estado. No hay tarifas en las fichas.

| Evidencia | Wealth Management | Tax Oracle |
| --- | --- | --- |
| Categoría y etiqueta históricas | Fintech Application · Coming Soon | Tax Technology · In Development |
| Público descrito | Familias y empresas | Empresas y particulares |
| Capacidades anunciadas en 2025 | Seguimiento de gastos, presupuestos familiares, análisis en tiempo real y sugerencias con IA | Cálculo fiscal, identificación de deducciones, seguimiento de cumplimiento y recomendaciones con IA |
| Implementado en la web | Ficha y teléfono animado con importes y barras predefinidos | Ficha y calculadora ilustrativa con cursor animado |
| Acceso incompleto | View Project e iOS App Store deshabilitados | View Project y Preview deshabilitados |
| Sin evidencia en el repositorio | Aplicación iOS, cuentas, transacciones reales o motor de análisis | Demo operativa, jurisdicciones, normativa, cálculos o motor de recomendaciones |

El carrusel, el contador y la página institucional pertenecen al sitio común. Los botones de ficha tienen mensajes «Coming Soon» condicionados al hover y carecen de destino operativo. El ejemplo de apertura de Tax Oracle está comentado.

**Planificación.** Las capacidades anunciadas son intenciones históricas. Las etiquetas no acreditan desarrollo externo, publicación, usuarios ni compromisos vigentes. Queda por averiguar si existen otros repositorios, prototipos o documentos y decidir por separado la continuidad de cada concepto.

## Astral · migración posterior a la fase 0

[Aplicación y guía de desarrollo](../apps/astral/README.md) · [Procedencia y despliegue](../apps/astral/MIGRATION.md)

El carrusel incorpora Astral en tercera posición. Su acción abre la aplicación. Wealth Management y Tax Oracle conservan sus acciones desactivadas. El código de Astral vive fuera de la SPA del portafolio y se puede publicar por separado. El inventario histórico anterior mantiene su corte original.
