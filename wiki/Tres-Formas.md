# Las tres formas

Las tres formas comparten el mismo motor: misiones del catálogo, grafo de
contexto, bóveda de 8 pilares, verificación de Hermes, conexión Muse por MCP,
energía y logros. Lo que cambia es el lente: cómo se ve, cómo se siente y cómo
se opera. La elección se hace en el onboarding y cada forma evoluciona con el
nivel del usuario.

## Esencial — «Calma y foco»

Una pantalla serena que responde tres preguntas en 3 segundos: ¿qué sigue?,
¿qué necesita mi aprobación?, ¿cómo voy? Es la forma del dueño de negocio sin
tiempo: la interfaz desaparece y queda el trabajo.

- **El grafo de contexto es LA pieza visual:** los primeros nodos son Tu
  negocio, Tu cliente, Tu oferta, Tu tarea #1 y Tu bóveda, y se encienden en
  secuencia al conectarse. Tu avatar está parado sobre tu nodo actual.
- **Tu misión de hoy:** UNA tarjeta, con su premio («+50 energía · desbloquea
  tu primera ficha») y el botón «Hacerla juntos». El avatar viaja por la arista
  hasta el nodo de la misión: es la única «magia» diaria.
- **Bandeja de aprobación:** solo aparece si hay algo; tras ejecutar,
  «Deshacer» visible unos segundos y registro en la bóveda.
- **Tecnología:** la más barata — Next.js + SVG/canvas para el grafo y
  animaciones ligeras (Rive/Lottie) para el avatar. Sin WebGL pesado.

![Prototipo Stitch de Esencial, nivel 1](images/stitch-esencial-n1.png)

## El Núcleo — «Presencia total»

No navegas una app: **conversas con tu sistema operativo**. El Núcleo — la
esfera de partículas del splash, viva — escucha, reporta y proyecta paneles
holográficos con el trabajo. Es la forma del usuario tech que quiere sentirse
dentro del futuro (referencia: J.A.R.V.I.S.), con la disciplina de la Esencial
debajo.

- La esfera respira al centro; si un agente está trabajando, los anillos
  aceleran y se ven pulsos: **el trabajo se ve sin abrir nada**.
- Los arcos alrededor del Núcleo son la barra de progreso del nivel actual.
- Paneles flotantes por intención: misión de hoy, mapa de contexto, borrador
  listo (Aprobar/Revisar), logros. Contenido dinámico, posiciones predecibles.
- Barra de voz + chips: la voz es una entrada más; todo lo pedido por voz se
  confirma en panel visual.

![Prototipo Stitch de El Núcleo, nivel 1](images/stitch-nucleo-n1.png)

## El Mundo — «Aventura visual»

El mapa de [La Pirámide Viva](Piramide-Viva.md): una montaña-isla que crece
contigo, donde cada nivel es un lugar — **El Campamento** (Asistencia),
**El Taller** (Contexto), **La Ciudadela** (Autonomía) y **La Colmena**
(Orquestación) — y tu compañero camina la ruta contigo.

![Prototipo Stitch de El Mundo, nivel 1](images/stitch-mundo-n1.png)

## Evolución por nivel

| Nivel | Esencial | El Núcleo | El Mundo |
|---|---|---|---|
| N1 Asistencia | Grafo simple, avatar en su nodo | Esfera-neurona, un anillo | Una tierra, el campamento |
| N2 Contexto | El grafo se llena de contexto; el avatar viaja más lejos | La esfera gana su red interna y el segundo anillo | Se enciende la segunda tierra (El Taller) |
| N3 Autonomía | Sub-redes que se coordinan; entra el azul | Núcleos satélite orbitando; paneles simultáneos | La Ciudadela: agentes trabajando en las estaciones |
| N4 Orquestación | La constelación completa a pantalla entera | El Núcleo se abre en colmena holográfica azul | El mapa se abre en la colmena por áreas de la empresa |

Documento completo: [DESGLOSE_TRES_FORMAS.md](../docs/DESGLOSE_TRES_FORMAS.md) ·
Comparativas visuales: [dos versiones](images/comparativa-dos-versiones.png) ·
[tres versiones](images/comparativa-tres-versiones.png)
