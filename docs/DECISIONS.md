# Registro de decisiones

## Instrucciones confirmadas para la fase 0

| ID | Fuente y estado | Decisión y consecuencia |
| --- | --- | --- |
| D01 | Encargo del responsable, vigente en fase 0 | Auditar y documentar en docs/foundation-2027. Conservar material útil y presentar el cambio para revisión antes de integrar |
| D02 | Encargo del responsable, vigente en fase 0, con excepción en D04 | Mantener código, dependencias y configuración de Vercel. Sin despliegues ni fusión en main. Registrar defectos en [Estado](STATUS.md) |
| D03 | Encargo del responsable, vigente en fase 0 | Reabrir los objetivos. Separar mensajes históricos, evidencia técnica y propuestas futuras |
| D04 | Autorización del responsable en fase 0.1 | Publicar `docs/foundation-2027` y abrir una PR en borrador hacia `main`, con despliegues automáticos Preview permitidos si la rama carece de vínculo con producción. Se mantiene la prohibición de desplegar a producción, modificar la configuración de Vercel o fusionar la PR. Esta excepción actualiza D02 para la publicación documental |

Según la comprobación del responsable en el panel de Vercel, la rama de producción es `main`, el commit publicado es `b7a4732` y el último despliegue fue el 18 de agosto de 2025. El dominio principal es `www.node144.com` y el secundario es `node144-web.vercel.app`.

## Elecciones observadas en 2025

La primera revisión bce396e contiene una aplicación React con navegación propia y fichas locales. fb32b03 incorpora identidad fintech al HTML. b7a4732 ajusta la presentación móvil. No se encontró un registro que justifique las alternativas consideradas o su vigencia futura.

## Pendientes de resolución

La continuidad de la web y de cada producto, el público, el papel de la IA, el idioma y la autorización de correcciones quedan abiertos. La [hoja de ruta](ROADMAP.md) es una propuesta.

Para registrar una resolución futura incluir identificador, fecha, responsable, fuente, estado, pregunta, alternativas, decisión, consecuencias y condición de revisión. Si sustituye a otra, enlazar el registro anterior.
