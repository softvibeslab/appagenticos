# AgenticOS by Softvibes — app y base de conocimiento

Repositorio de la app principal, documentación funcional/técnica, diseños, media propia y catálogo de conocimiento. Importación curada: 5 de diciembre de 2026.

## Qué es ejecutable hoy

- **App principal:** [App/web](App/web/README.md), Next.js 16.5 + React + Better Auth + SQLite.
- Login Google, entrevista retomable, borrador y contexto confirmado por usuario, Inicio/Mi bóveda/Perfil con datos reales.
- [Onboarding](App/web/ONBOARDING.md) · [Despliegue](App/web/DEPLOYMENT.md).
- Piloto: https://agenticapp.softvibes.cloud
- Informe/wiki: https://wikiagenticos.softvibes.art

Las especificaciones no acreditan implementación. Muse, el gateway de identidad, diagnóstico, rutas personalizadas y otros flujos descritos pueden ser propuestas. Priorizar código y documentación de release vigente frente a diagramas de visión o informes históricos.

## Ejecutar la app localmente

Requisitos: Node.js 24 y pnpm 10.33.2 (versión indicada en package.json).

```sh
cd App/web
pnpm install --frozen-lockfile
cp .env.example .env.local
# Editar .env.local: generar BETTER_AUTH_SECRET y configurar BETTER_AUTH_URL.
# Google y Resend necesitan credenciales propias; no se incluyen en Git.
pnpm db:migrate
pnpm dev
```

El puerto habitual es http://localhost:3000. Los datos se guardan en `.data/`, ignorado por Git. `src/lib/legal.ts` conserva el esquema pero omite datos personales del responsable en esta copia pública: completarlos en el entorno autorizado antes de publicar documentos legales. El aviso sigue siendo un borrador, no aprobación jurídica.

### Verificación

```sh
cd App/web
pnpm typecheck
pnpm lint
pnpm test:context
pnpm build
pnpm test:context:http
```

Las pruebas HTTP usan base temporal y usuarios sintéticos; nunca una cuenta de producción. Para recorrer el navegador con CDP, consultar ONBOARDING.md.

## Mapa del repositorio

| Carpeta | Contenido | Uso |
|---|---|---|
| `App/web/` | Código, pruebas, migraciones, Docker y documentación operativa | Implementación actual |
| `App/*.md` | Requisitos, planes, validaciones y especificaciones | Diseño/intención; comprobar vigencia |
| `App/design/` | Exportaciones de UI y capturas de diseño | Referencia visual, no backend |
| `App/entregables/` | Brand Book, activos, pantallas y dashboard de informe/wiki | Diseño y conocimiento |
| `App/.archify/` | Diagramas HTML finales | Referencia arquitectónica |
| `App/muse/radio/` | Documentación del compañero Radio | Proyecto relacionado, no app principal |
| `wiki/` | Arquitectura del ecosistema y diagramas | Visión y explicaciones |
| `catalogo/` | Fichas, esquema, gaps, niveles y generador | Base de conocimiento para evolución del producto |
| `catalogo/dashboard/` | Herramienta separada de administración del catálogo | No forma parte del login ni del despliegue principal |
| `muse/` | Notas exploratorias de conexión | Hipótesis a verificar; no ejecutar como instrucciones certificadas |
| `index.html` raíz | Piloto estático anterior, conservado del repositorio original | Histórico; no confundir con App/web |

## Catálogo

Consulta [CATALOGO.md](catalogo/CATALOGO.md), [PLAN_CATALOGO.md](catalogo/PLAN_CATALOGO.md) y el esquema en `catalogo/esquema/`. Los estados editoriales de las fichas no prueban que cada workflow esté integrado o desplegado.

El dashboard auxiliar requiere `CATALOG_ADMIN_CODE` de al menos 12 caracteres y `CATALOG_SESSION_SECRET` de al menos 32, o un `config.json` local excluido de Git. No hay credenciales predeterminadas. Antes de iniciarlo, preparar `catalogo/dashboard/data/catalogo.json` como copia de trabajo de `catalogo/catalogo.json`. Revisar `server.js` y su alcance; no abrir el panel al público sin revisar seguridad y operación.

## Marca y media

Fuente de verdad: [BRAND_LOCK.md](App/entregables/Stitch_App_principal_2026-12-04/brand/BRAND_LOCK.md). Las exportaciones de Stitch pueden incluir paletas anteriores: la app implementada usa los tokens oficiales. Se preservan licencias OFL de Inter e Inter Tight. No se concede una licencia nueva sobre marca, activos propios o referencias de terceros por subirlos aquí.

## Seguridad de esta publicación

Ver [PUBLICACION_REPOSITORIO.md](PUBLICACION_REPOSITORIO.md). Se excluyeron secretos, datos de miembros, cuentas de prueba, dependencias, cachés y material no revisado. Los comandos de despliegue son documentación, no autorización para operar servicios externos. Este push no cambia DNS, no despliega y no modifica el VPS.
