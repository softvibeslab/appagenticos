# Documentación de la app AgenticOS

Todo el trabajo de diseño, producto y assets de la **app AgenticOS**, reunido en
esta rama (`docs/app-completo`) el 8 de diciembre de 2026.

## Qué es la app

Cada usuario de AgenticOS tiene su propia bóveda de conocimiento en Hermes;
Hermes arma su grafo de contexto, y el Muse del usuario se conecta al MCP de
AgenticOS con su identificador para pedir su contexto y seguir su ruta de
aprendizaje como un juego: mundos por área, niveles y skills que se ganan
resolviendo problemas reales de su proyecto. Las tres formas comparten el mismo
motor: misiones del catálogo, grafo de contexto, bóveda de 8 pilares,
verificación de Hermes, conexión Muse por MCP, energía y logros.

## Principio rector

**Cambia la interfaz, pero no el sistema.** Un solo sistema — datos, misiones,
grafo, bóveda, verificaciones, memoria, niveles — y tres interfaces que son
lentes intercambiables sobre él. Ninguna forma tiene funciones que otra no
tenga; si una capacidad nueva nace en el sistema, nace para las tres formas el
mismo día, vestida en el idioma de cada una.

## Las tres formas

| Forma | Lema | Esencia |
|---|---|---|
| **Esencial** | «Calma y foco» | Una pantalla serena que responde en 3 segundos: ¿qué sigue?, ¿qué necesita mi aprobación?, ¿cómo voy? El grafo de contexto es la pieza visual y el compañero vive sobre él como un avatar pequeño. |
| **El Núcleo** | «Presencia total» | No navegas una app: conversas con tu sistema operativo. Una esfera de partículas viva (referencia J.A.R.V.I.S.) escucha, reporta y proyecta paneles holográficos con el trabajo. |
| **El Mundo** | «Aventura visual» | El mapa de La Pirámide Viva: una montaña-isla que crece contigo, donde cada nivel es un lugar que se visita y se juega, acompañado por tu compañero. |

## Los niveles

| Nivel | Nombre | Qué pasa |
|---|---|---|
| N1 | **Asistencia** | Nace tu primera neurona: tu compañero y tu primera misión. |
| N2 | **Contexto** | Sinapsis con tu contexto: tu negocio, tu cliente, tu oferta, tu tarea #1 y tu bóveda se encienden en el grafo. |
| N3 | **Autonomía** | Las redes se coordinan y automatizan: agentes ejecutando procesos completos. |
| N4 | **Orquestación** | Inteligencia en colmena: el mapa se abre en los distritos de tu empresa alrededor de la memoria compartida. |

En El Mundo, los niveles son lugares: **El Campamento** (Asistencia) →
**El Taller** (Contexto) → **La Ciudadela** (Autonomía) → **La Colmena**
(Orquestación).

## Documentos

### Producto y specs
- [PLAN_APP_AGENTICOS.md](PLAN_APP_AGENTICOS.md) — Plan de la app gamificada + dinámica del taller piloto (2 dic 2026).
- [SPEC_APP_FULL_AGENTICOS.md](SPEC_APP_FULL_AGENTICOS.md) — Spec completa de la app (SPEC-00 a SPEC-14).
- [SPEC_MVP_APP_AGENTICOS.md](SPEC_MVP_APP_AGENTICOS.md) — Spec del MVP (MVP-01 a MVP-09).
- [PLAN_PRODUCTOS_HOTMART_AGENTICOS.md](PLAN_PRODUCTOS_HOTMART_AGENTICOS.md) — Escalera de productos y precios en Hotmart.

### Las tres formas y el mundo
- [DESGLOSE_TRES_FORMAS.md](DESGLOSE_TRES_FORMAS.md) — Desglose completo de Esencial, El Núcleo y El Mundo sobre el mismo motor.
- [PROPUESTAS_COMPLETAS_DOS_VERSIONES.md](PROPUESTAS_COMPLETAS_DOS_VERSIONES.md) — Las dos versiones completas comparadas.
- [PROPUESTA_VERSION_C_NUCLEO_JARVIS.md](PROPUESTA_VERSION_C_NUCLEO_JARVIS.md) — La versión C: El Núcleo estilo J.A.R.V.I.S.
- [VIABILIDAD_Y_PROPUESTA_MINIMALISTA.md](VIABILIDAD_Y_PROPUESTA_MINIMALISTA.md) — Viabilidad y propuesta minimalista.
- [PROPUESTAS_DISRUPTIVAS_APP_AGENTICOS.md](PROPUESTAS_DISRUPTIVAS_APP_AGENTICOS.md) — Propuestas disruptivas para la app.
- [MAPA_DE_MUNDOS_PROPUESTA.md](MAPA_DE_MUNDOS_PROPUESTA.md) — El mapa de los mundos construido desde las imágenes de Roger: La Pirámide Viva.
- [WORKFLOWS_Y_WIREFRAMES_3_FORMAS.md](WORKFLOWS_Y_WIREFRAMES_3_FORMAS.md) — Workflows y wireframes de las tres formas.
- [ONBOARDING_ELECCION_INTERFAZ.md](ONBOARDING_ELECCION_INTERFAZ.md) — El onboarding: elegir tu interfaz y dejarla evolucionar con tu nivel.
- [AVATAR_3D_EVALUACION.md](AVATAR_3D_EVALUACION.md) — Evaluación del avatar 3D del compañero.
- [ENFOQUE_COMUNIDAD_ACADEMIA_APP.md](ENFOQUE_COMUNIDAD_ACADEMIA_APP.md) — Enfoque de comunidad y academia dentro de la app.

### Estudio de Animación AgenticOS
Documentos base aprobados por Roger (8 dic 2026) en
[estudio-animacion/](estudio-animacion/):
- [PLANTILLA_GUION_60S.md](estudio-animacion/PLANTILLA_GUION_60S.md) — Plantilla de guion de 60 segundos (hook 0–8 s → CTA 55–60 s).
- [BRIEF_HOJA_PERSONAJE.md](estudio-animacion/BRIEF_HOJA_PERSONAJE.md) — Brief de la hoja de personaje del Compañero.
- [FICHA_PASO_EDITOR.md](estudio-animacion/FICHA_PASO_EDITOR.md) — Ficha del paso Editor (ensamble en un solo paso, 9:16/16:9, aprobación de Roger antes de publicar).

### Análisis del paquete visual
- [ANALISIS_PAQUETE_VISUAL_PIRAMIDE_VIVA.md](ANALISIS_PAQUETE_VISUAL_PIRAMIDE_VIVA.md) — Análisis completo (6 dic 2026) de los 24 enlaces de Drive: las 17 imágenes únicas y 3 videos del paquete visual de La Pirámide Viva, con sus duplicados verificados por md5 y las alertas de fondo (el paquete de Gemini es greenfield y diverge de la app real; conviven dos taxonomías de niveles).

## Assets

- [../assets/](../assets/) — raíz de assets.
  - `assets/LAMINA_PIRAMIDE_VIVA.png` y las láminas comparativas de dos y tres versiones.
  - [../assets/piramide-viva/](../assets/piramide-viva/) — Las 17 imágenes únicas del paquete visual, con nombres legibles y sin duplicados (lámina del taller ×3 → 1; avatar viajando ×2 → 1).
  - [../assets/prototipos-stitch/](../assets/prototipos-stitch/) — Las 16 capturas de los prototipos de Stitch (proyecto 13886824146697703087) + `manifest.json`: onboarding (ob-*), Esencial (es-*), El Núcleo (nu-*) y El Mundo (mu-*), niveles N1–N4.
  - [../assets/estudio-animacion/](../assets/estudio-animacion/) — Hoja de personaje del Compañero v1: hoja, expresiones, poses y vestuario.
  - [../assets/brand/](../assets/brand/) — `AgenticOS-BrandBook-v1.pdf`: Negro Sistema #070B0B, Verde Agente #2EF59B, Blanco Señal #F5F7F4; Inter Tight / Inter / JetBrains Mono; «Menos prompts, más sistemas»; «Personas + IA, trabajando juntas».

## Wiki

Las páginas de la wiki viven en [../wiki/](../wiki/) (Home, Tres Formas,
Onboarding, Pirámide Viva, Estudio de Animación), listas para publicarse en la
wiki de GitHub cuando se apruebe el merge de esta rama.
