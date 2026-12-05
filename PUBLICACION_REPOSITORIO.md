# Alcance de la importación pública

## Incluido

Código de `App/web`, pruebas, Docker, migraciones, archivos de ejemplo de entorno, documentación de producto y operación, diseños propios, media y fuentes con sus archivos de licencia, wiki, diagramas HTML finales y catálogo de conocimiento con sus fichas y generadores. Se conservan el README y el index.html que ya existían en el repositorio destino.

## Excluido deliberadamente

- `.env.local` y cualquier credencial real de Google, Resend, MCP u otros servicios.
- SQLite, sesiones, correos de desarrollo, usuarios de prueba, logs y respaldos.
- `node_modules`, `.next`, cachés y archivos de macOS.
- `catalogo/dashboard/config.json`: contiene configuración privada. El servidor importado no genera ni acepta una credencial predeterminada.
- Inventario personal de cuentas en `agentlab/`.
- Capturas externas de inspiración no revisadas, especialmente pantallas de cuentas/conexiones.
- ZIPs duplicados, borradores visuales sin marca y metadatos intermedios de herramientas.
- Tres capturas asociadas a pantallas de tokens; se conservan HTML de referencia con marcadores no funcionales donde correspondía.

## Diferencias respecto a la copia de trabajo privada

- `App/web/src/lib/legal.ts`: responsable, domicilio, correo personal de privacidad y jurisdicción se dejan en null en la copia pública. No se alteró la app en el VPS ni la copia privada del proyecto.
- Dos maquetas HTML contienen un marcador no funcional en lugar de una cadena con formato de token.
- `catalogo/dashboard/server.js`: se eliminó el código de acceso predeterminado; requiere configuración local o variables de entorno explícitas.

No asumir que un clone reproduce credenciales ni los datos de producción. No hacer deploy de la copia pública sin completar configuración y revisar los documentos legales.

## Interpretación de la documentación

La wiki de arquitectura y especificaciones incluyen propuestas aún no implementadas. Los informes HTML son cortes fechados, no monitoreo. La documentación de release vigente y el código son la referencia de lo ejecutable. Los manifiestos originales de diseño pueden mencionar capturas o archivos omitidos por seguridad; se conservaron como procedencia, no como inventario exacto de esta importación.

## Historial y repositorio

La importación parte de un clone del repositorio destino y preserva su historial. No se reescribe historia ni se hace force-push. El remoto del workspace original se mantiene intacto.
