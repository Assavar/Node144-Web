# Guía para trabajar en Astral

Leer primero [AGENTS raíz](../../AGENTS.md), [arquitectura](ARCHITECTURE.md) y [migración](MIGRATION.md). El encargo de Astral es posterior a la auditoría documental de fase 0.

- Trabajar desde apps/astral. Publicar exclusivamente public/. Mantener rutas relativas, fragmentos y orden defer. No introducir el runtime del portafolio.
- Conservar textos ES/EN, formatos de fecha, reloj de 24 horas, SVG de icons.js y controles de movimiento. Revisar impresión cuando cambien estilos o Canvas.
- Separar cálculos reproducibles de interpretaciones. Justificar cambios de precisión y ampliar los casos de regresión. Escapar entradas de usuario con esc al componer HTML.
- Usar datos de prueba. Evitar datos natales en registros, URL, almacenamiento o telemetría. No activar cuentas, cobros o proveedores con esta autorización. Las dos vistas de ejemplo deben permanecer accesibles y sin formularios de alta.
- Ejecutar las [pruebas](README.md) en public/ y la copia exportada. Revisar git diff --check. Si se toca la integración ejecutar también lint y build de la raíz, probar ambas variantes y recorrer las tres fichas.
- Registrar revisión, evidencia, límites y decisiones pendientes. No modificar Sites, dominios ni producción en esta fase.
