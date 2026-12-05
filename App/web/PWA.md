# Hotfix: instalación de AgenticOS (PWA)

## Experiencia

- Invitación no modal al abrir portada, login o Inicio; aparece tras un segundo. No interrumpe onboarding ni documentos legales.
- «Instalar» solo cuando existe `beforeinstallprompt`. Se invoca el cuadro nativo únicamente tras tocar el botón, nunca automáticamente.
- Si no hay evento: «Ver cómo instalar» lleva a `/instalar`.
- Guías para iPhone/iPad Safari, Android, Mac Safari reciente/Chrome/Edge y Windows/otros navegadores. Nombres/opciones pueden variar por versión.
- Perfil incluye «Instalar AgenticOS en mi dispositivo» para volver a la ayuda.
- «Ahora no» o cerrar oculta la invitación 7 días en ese navegador mediante localStorage. No se envía esa preferencia al servidor.
- `display-mode: standalone`, `navigator.standalone` y `appinstalled` evitan insistir cuando se detecta el modo instalado. No existe detección universal de instalaciones en otros navegadores.

## Compatibilidad y límites

Chrome/Edge compatibles ofrecen instalador nativo cuando cumplen sus criterios. Safari iOS/iPadOS requiere Compartir → Agregar a pantalla de inicio; Mac Safari 17+ en macOS compatible usa Agregar al Dock. Otros navegadores pueden ofrecer instalación o solo un acceso directo. Navegación privada, navegadores internos y equipos administrados pueden bloquearla.

No es una aplicación distribuida por App Store/Google Play/Microsoft Store. No se promete instalación nativa automática en todos los navegadores. La app instalada puede requerir iniciar sesión de nuevo. El dominio temporal y el definitivo representan instalaciones distintas.

## Privacidad y red

El service worker es exclusivamente de red: no usa Cache Storage, IndexedDB ni guardado offline. No intercepta `/api/*`, métodos distintos de GET ni otros dominios. No altera login Google ni el guardado de contexto. Las páginas privadas no se almacenan como copia offline por esta función. El navegador conserva sus mecanismos normales de sesión/recursos.

La app necesita internet. Instalar no guarda respuestas de una entrevista ni crea backups. Registro del worker solo en producción y contexto seguro (HTTPS o localhost). `/sw.js` se sirve con no-store y scope `/`.

## Archivos

- `src/app/manifest.ts`: identidad, alcance, start_url `/inicio`, nombre y colores.
- `public/brand/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: derivados del Nodo oficial.
- `scripts/generate-pwa-icons.mjs`: regeneración usando sharp ya incluido por Next.
- `src/components/pwa/`: proveedor de eventos y aviso.
- `src/app/instalar/`: instrucciones públicas por plataforma.
- `public/sw.js`: worker sin caché.
- `src/app/layout.tsx`: metadatos Apple e integración global.

## Verificar

```sh
pnpm test:pwa
pnpm typecheck
pnpm lint
pnpm build
pnpm test:context:http
```

Para probar controles con Chrome CDP en 9333 y datos sintéticos, usar el servidor aislado documentado en ONBOARDING.md y ejecutar `node tests/pwa-browser.mjs` con `CONTEXT_UI_FIXTURE` y `PI_SCRATCH_DIR`. La prueba simula beforeinstallprompt, appinstalled, iOS y standalone; no instala una app real en el sistema operativo.

La validación en Chrome y la simulación de instrucciones NO sustituyen una prueba física en iPhone, Android, Windows y Safari de Mac. Prueba manual recomendada: abrir la URL HTTPS, aceptar instalación según el navegador, abrir desde el icono, iniciar sesión y consultar el contexto; confirmar que la invitación no estorba al usar la app instalada.

No requiere migración de base de datos. Revertir la imagen anterior quita la interfaz de instalación; un worker ya registrado seguirá siendo solo red hasta ser actualizado o eliminado por el navegador. No borrar otros service workers de sitios ajenos.

## Resultado del hotfix · 5 dic 2026

- Publicado en https://agenticapp.softvibes.cloud; ayuda en `/instalar`.
- Release e imagen `pwa-20261205`. Respaldo previo verificado; contenedor healthy; sin cambios de esquema.
- Tipos, lint y build aprobados; siete pruebas Node (contexto/API/PWA) aprobadas en la imagen Linux.
- Recorrido CDP con descarte, acción explícita del instalador, evento appinstalled e iOS/standalone simulados: aprobado.
- Chrome sobre HTTPS público: `Page.getInstallabilityErrors` devolvió lista vacía; invitación y botón nativo Instalar visibles; service worker controlando la página.
- Manifiesto, iconos y worker públicos 200, tipo MIME correcto; worker no-store.
- No se realizó instalación real en dispositivos iPhone/Android/Windows/Safari. La compatibilidad manual depende de versión y políticas del dispositivo.
- Commit de código: `9f84bdd1ddae86c5fbe09e8a430b0883168579b4` en `softvibeslab/appagenticos`.
