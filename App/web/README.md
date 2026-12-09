# AgenticOS by Softvibes — App web

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Better Auth. Interfaz en español (es-MX) con la identidad del **Brand Book v1.0**.

> Estado: **primer corte**. El login (Google y enlace mágico) es real. El contenido de las pantallas son **datos de ejemplo** (`src/lib/sample-data.ts`) hasta conectar el gateway de Hermes y el MCP de usuarios.

## Arranque

```bash
pnpm install
cp .env.example .env.local      # completa BETTER_AUTH_SECRET y, si los tienes, Google y Resend
pnpm db:migrate                 # crea las tablas de sesión en .data/agenticos.db (SQLite local)
pnpm dev                        # http://localhost:3000
```

Otros comandos: `pnpm build`, `pnpm lint`, `pnpm typecheck`.

## Acceso

| Método | Qué hace falta | Sin configurar |
|---|---|---|
| **Google** | `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` (Google Cloud › Credenciales › ID de cliente OAuth "Aplicación web"; URI de redirección `http://localhost:3000/api/auth/callback/google`) | El botón aparece deshabilitado con un aviso |
| **Enlace por correo** | `RESEND_API_KEY` y `EMAIL_FROM` con dominio verificado (SPF/DKIM/DMARC) | Solo en desarrollo: el enlace se imprime en la terminal y en `.data/dev-mail.log`. En producción falla a propósito |

Reglas aplicadas: scopes de Google `openid email profile` (sin Gmail, Drive ni Calendar); enlace de **un solo uso** que vence en **15 min** y se guarda con hash; sesión de 14 días; las cuentas solo se unen automáticamente con el mismo correo verificado; las redirecciones `next` solo aceptan rutas internas.

`src/proxy.ts` hace una redirección optimista si no hay cookie; **la autorización real** la hace cada página con `requireSession()` en el servidor.

## Estructura

```
src/
  app/
    login/                 L01 Iniciar sesión (Google + enlace por correo + "Próximamente")
    conecta-muse/          O04 Conecta tu Muse (UI; códigos de vinculación y tokens pendientes del servidor)
    (app)/                 Shell con sesión: barra inferior (móvil) y sidebar (escritorio)
      inicio/ ruta/ boveda/ marketplace/ perfil/
    api/auth/[...all]/     Better Auth
  components/brand/Logo    Isotipo "Nodo" + logotipo oficial (no redibujar)
  components/ui            Card, Chip, Button, PageHeader, SampleBadge…
  lib/                     auth, sesión, base de datos, correo, datos de ejemplo
```

## Compañero (avatar 3D)

La mascota **Compañero AgenticOS** vive en `src/components/companion`. La app es React, así que el visor es `@react-three/fiber` (con drei y un bloom de `@react-three/postprocessing`): hace falta cruzar Idle/Wave, pisar morph targets por frame y encender el verde emisivo. `<model-viewer>` no deja hacer eso con la misma precisión.

`CompanionSlot` carga three.js solo en el cliente y solo en las rutas que lo pintan. El resto de la app no descarga el GLB.

- **`/inicio`** — saluda una vez (`greet`) junto al «Hola». Requiere sesión.
- **`/companero`** — página pública para revisar saludo, sonrisa, parpadeo, visemas y un nivel de voz falso. No inicia sesión ni toca producción.

```tsx
import { CompanionSlot } from "@/components/companion/CompanionSlot";

<CompanionSlot
  greet
  label="Compañero"
  waveSignal={saludos}
  variant="base"
  expression={{ smile: 1, blink: 0 }}
  viseme={{ id: "aa", weight: 1 }}
  audioLevel={nivel}
/>
```

- `variant` es `"base"` (defecto) o `"staff"`. Staff carga siempre el GLB completo, con gafete y el hueso `Halo`.
- `animation` es `"idle"` (bucle) o `"wave"` (bucle). Con `"idle"`, `greet` y cada cambio de `waveSignal` reproducen Wave una vez y vuelven a Idle. Con `"wave"`, Wave se queda en bucle y esas señales no lo interrumpen. Si el sistema pide menos movimiento, no hay saludo.
- Si omites `smile` o `blink`, manda el clip (Idle y Wave ya sonríen, parpadean y levantan las cejas externas). Un número de 0 a 1 los pisa; la sonrisa también pone `browOuterUpLeft` y `browOuterUpRight` en 0.8 × sonrisa (80 % con sonrisa 1), igual que el clip a plena sonrisa.
- `viseme.id` acepta `aa` o `viseme_aa` (también `PP`, `sil`, `E`…). Tiene prioridad sobre `audioLevel`.
- `audioLevel` (0–1) abre `jawOpen` y `mouthOpen` cuando aún no hay un flujo de visemas. `expression.jawOpen` gana a los dos. Sirve para un lip-sync futuro; esta entrega no conecta un agente de voz.
- `lod`: `"auto"` (defecto), `"high"`, `"medium"` o `"low"`. En auto mira el ancho de la ventana, `deviceMemory`, los núcleos y Save-Data, y descarga **un** archivo.

Los GLB de la v2 están en `public/models/compa/`:

| Archivo | Uso |
|---|---|
| `compa_v2.glb` | base alto, 5 726 triángulos |
| `compa_v2_lod1.glb` | base medio, 1 912 |
| `compa_v2_lod2.glb` | base bajo, 684 |
| `compa_v2_staff.glb` | staff, solo LOD0, 5 974, con gafete y hueso `Halo` |

Para cambiar los modelos base, sustituye los tres GLB base (46 huesos, clips `Idle` y `Wave`, malla `Compa_Face` con los 36 morph targets). El staff es aparte: los mismos clips y la misma cara, más el hueso `Halo` (47 huesos). También puedes editar las rutas en `src/components/companion/lod.ts`. El brillo usa `KHR_materials_emissive_strength`; three.js lo lee al cargar y el componente añade un bloom suave. Con `prefers-reduced-motion` el cuerpo se queda en un fotograma sonriente, sin saludo ni bloom; la boca sigue a los visemas y al nivel de voz. Si el nivel cambia muchas veces por segundo, pásalo en `audioLevelRef` para no volver a pintar la página en cada muestra.

Límites: el nivel de detalle se elige al montar (no cambia al redimensionar); staff no tiene LOD; sin WebGL se muestra un error con reintento; el lip-sync todavía no está unido a audio real. En `/companero` hay un interruptor Base / Staff.

## Marca

Los tokens están en `src/app/globals.css` (`@theme`) y son solo los del Brand Book: `negro #070B0B`, `grafito #111817`, `acero #25302E`, `niebla #8E9C98`, `blanco #F5F7F4`, `verde #2EF59B` (máx. 10%), `menta`, `cristal`, `esmeralda`, `bosque`, más `aviso` y `error` solo para estados con ícono. Fuentes Inter Tight e Inter (OFL, incluidas en `src/fonts`). Íconos de línea 1.75 px (lucide).

No uses los colores del `DESIGN.md` que exporta Stitch (`#101414`, `#d1ffde`…): son variantes Material que no están en la marca.

## Pendiente (siguiente corte)

- Gateway de Hermes: reemplazar `sample-data.ts` por `mi_contexto`, `mi_ruta`, `mis_casos_de_uso`, `subir_conocimiento`.
- MCP-01/02: códigos de vinculación con Muse, token personal (se muestra una vez y se puede regenerar), `estado_conexion`.
- Onboarding O01–O03 y O05, "Mi acceso MCP" (X02) y panel de Operación (OP02).
- Producción: PostgreSQL con RLS en lugar de SQLite, dominio y correo transaccional.

## Páginas públicas y legales

- `/` portada pública, `/privacidad`, `/terminos`, `/eliminar-datos` (no requieren sesión; Google las exige para publicar el login).
- Los datos legales (responsable, domicilio, correo de privacidad, dominio, hosting, jurisdicción) viven en `src/lib/legal.ts`.
  Mientras falte alguno o `legalReviewed` sea `false`, las páginas muestran el aviso "Borrador pendiente de revisión legal".
- Guía completa de publicación: `../entregables/Publicacion_Google_OAuth_2026-12-05/GUIA_PUBLICACION.md`.
