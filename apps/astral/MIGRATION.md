# Migración de Astral v11

## Procedencia

- Proyecto de Sites `appgprj_6b2853fa9e0c8191a0044cf98416166d`.
- Borrador 11 `appgprj_6b2853fa9e0c8191a0044cf98416166d~appgver_bf36182317108191b56250d5d049b407`, sin deployment_id al consultarlo.
- Commit fuente verificado `66a6d2754ef7e5d1e49fbf4ad897e5f60191d517`. Base de Assavar/Node144-Web `05fd2b4`. Rama `feature/astral-migration`.
- Se consultó [MIGRACION.md original](MIGRACION.md) y se ejecutaron las pruebas y el exportador en un checkout separado del commit. Se comprobó también la copia. El dominio público sirve una versión anterior según el responsable. No se usó como fuente.

## Diferencias y verificación

El original usa dist/. Aquí se sirve public/ y se adapta esa ruta en el exportador y el test estático. El manifiesto .openai/hosting.json queda fuera. Se trasladaron tablas y funciones editoriales a content.js y la identificación de vistas de ejemplo a features.js. Se preservaron el motor, la animación y las vistas de ejemplo. contracts.d.ts queda fuera de los recursos públicos.

Las pruebas de Chromium pasaron sobre el original y la migración a 1440 × 900 y 390 × 844. Se compararon el HTML del cuerpo y los rectángulos de sus elementos en ocho vistas con movimiento reducido. Coincidieron en esos tamaños. La comparación binaria de capturas fue variable. A 320 px la portada de referencia desbordaba por las tarjetas. En pantallas de hasta 360 px se apilan y el recorrido migrado pasa también a 320 × 568.

Caso de regresión de Gijón, 12 de marzo de 1992 a las 12:30, Europe/Madrid. Se obtiene 11:30 UTC, Sol en Piscis, Luna en Géminis y ascendente en Cáncer. El Sol ocupa las casas 10, 9, 9 y 10 en Placidus, iguales, enteros y Porfirio, respectivamente. [Comandos de validación](README.md).

## Portafolio y preview

La integración GitHub de Vercel ya desplegaba el portafolio. El despliegue de 05fd2b4 figura en GitHub como Production. No hay configuración versionada de dominios o reglas DNS. La rama de producción documentada es main. El panel de Vercel no se ha modificado.

La ficha 3 en HomePage y Header enlaza a https://astral.node144.com/ en compilaciones ordinarias. Para revisar el borrador sin depender del dominio, scripts/build.mjs de la raíz copia solo public/ de Astral a dist/astral y dirige la ficha a /astral/ cuando coinciden las dos variables siguientes. Desde la raíz, tras npm ci, reproducir con

```sh
npm run lint
npm run build
test ! -e dist/astral
VERCEL_ENV=preview VERCEL_GIT_COMMIT_REF=feature/astral-migration npm run build
diff -qr apps/astral/public dist/astral
npm run preview
```

Si la preview remota no contiene /astral/, comprobar que Vercel ejecuta npm run build y expone esas variables de sistema. Retirar la excepción de la rama al disponer de previews independientes. La rama de GitHub es pública por autorización expresa.

## Sustitución del alojamiento, pendiente de autorización

1. Crear un proyecto de alojamiento estático independiente. En Vercel seleccionar el mismo repositorio, Root Directory apps/astral, preset Other, sin instalación ni compilación y Output Directory public. En otro servidor publicar el contenido de public/ en la raíz HTTPS. Nunca servir el repositorio completo. Los fragmentos no necesitan reglas SPA.
2. Configurar revisiones por carpeta y promoción independiente. Verificar límites y coste antes de activar cualquier servicio. Probar primero la URL temporal, incluyendo /#natal, los recursos relativos y sus tipos MIME. Repetir las pruebas y revisar política de registros y caché. Los nombres de archivo carecen de hash, por lo que conviene revalidar al publicar.
3. Inventariar proveedor DNS, TTL, destino actual y requisitos de verificación y certificados de ambos alojamientos. Preparar la reversión. Confirmar autorización, ventana y responsable. No tocar www ni el dominio raíz.
4. En la ventana aprobada, verificar el subdominio en el destino y provisionar TLS según permita el proveedor. Coordinar la liberación de la asociación en Sites solo si se requiere, manteniendo el proyecto. Sustituir solo el destino de astral.node144.com con el valor que facilite el proveedor. Evitar valores DNS supuestos.
5. Validar resolución, certificado, HTTP, versión y caso de Gijón desde otra red. Comprobar el enlace del portafolio. Ante fallos restaurar el destino previo y su asociación, comprobar HTTPS y conservar ambos despliegues hasta estabilizar la propagación. La versión anterior de Sites puede diferir del borrador. No hay datos de usuarios que transferir.
