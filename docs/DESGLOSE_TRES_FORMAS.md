# Desglose completo: las tres formas de la interfaz AgenticOS

*6 dic 2026. Las tres formas comparten el mismo motor (misiones del catálogo, grafo de contexto, bóveda de 8 pilares, verificación de Hermes, conexión Muse por MCP, energía y logros). Lo que cambia es el lente: cómo se ve, cómo se siente y cómo se opera. La elección se hace en el onboarding y cada forma evoluciona con el nivel del usuario (ver ONBOARDING_ELECCION_INTERFAZ.md).*

## Principio rector (confirmado por Roger, 6 dic 2026)

**Cambia la interfaz, NO el sistema.** Un solo sistema — datos, misiones, grafo, bóveda, verificaciones, memoria, niveles — y tres interfaces que son lentes intercambiables sobre él. Ninguna forma tiene funciones que otra no tenga; ninguna elección de interfaz limita lo que el sistema puede hacer por el usuario. Si una capacidad nueva nace en el sistema, nace para las tres formas el mismo día, vestida en el idioma de cada una.

---

# FORMA 1 · ESENCIAL — «Calma y foco»

## Esencia
Una pantalla serena que responde tres preguntas en 3 segundos: ¿qué sigue?, ¿qué necesita mi aprobación?, ¿cómo voy? Es la forma del dueño de negocio sin tiempo: la interfaz desaparece y queda el trabajo. El compañero existe como un avatar pequeño que vive sobre el grafo.

## Anatomía de la home (de arriba a abajo)
1. **Saludo breve + estado:** «Hola, Ana — Todo en orden. Esto es lo que sigue.» Sin ruido, sin contadores agresivos.
2. **El grafo de contexto (derecha o fondo sutil):** nodos y aristas rectas (estética base de datos de grafos). Abajo, la constelación ya construida en verde; arriba, la cadena de niveles (Asistencia ● → Contexto ○ → Autonomía ○ → Orquestación ○). **El avatar está parado sobre tu nodo actual.**
3. **Tu misión de hoy:** UNA tarjeta. Qué es, cuánto toma, su premio («+50 energía · desbloquea tu primera ficha») y el botón «Hacerla juntos».
4. **Bandeja de aprobación:** solo aparece si hay algo. Tarjeta compacta con vista previa y Aprobar / Revisar. Tras ejecutar, «Deshacer» visible unos segundos y registro en la bóveda.
5. **Píldoras de estado (discretas):** N1 · Asistencia — Energía 340 — Racha 6 días. Información, no presión.
6. **Compositor fijo con chips:** «Mi misión de hoy», «Mi bóveda», «¿En qué nivel estoy?» — nunca un lienzo en blanco.

## El día a día (flujo)
Abres (1 s de carga, sin espectáculo) → tocas «Hacerla juntos» → **el avatar viaja por la arista** hasta el nodo de la misión (animación de 2–3 s, la única «magia» diaria) → trabajas la misión en 4 latidos (Capturar → Comprender → Decidir → Ejecutar) con el agente trayendo borradores → Hermes verifica → un pulso regresa por el grafo, **nace un nodo o una arista nueva** y la energía sube → cierras la app en menos de 3 minutos.

## Cómo se ve cada pieza del motor
- **Grafo de contexto:** es LA pieza visual. Los primeros nodos son el contexto del negocio (Tu negocio, Tu cliente, Tu oferta, Tu tarea #1, Tu bóveda) y se encienden en secuencia al conectarse.
- **Bóveda:** lista limpia por pilares, artefactos con estado (declarado / con artefacto / verificado).
- **Conectar Muse:** una tarjeta sobria con el estado del MCP y lo que fluye; al conectar, el grafo gana su primera gran ramificación.
- **Gamificación:** píldoras discretas + el crecimiento visible del grafo (el «premio» es ver tu red crecer). Logros: lista con medallas pequeñas, sin estridencia.
- **Brechas:** una arista punteada en ámbar con el nombre de la misión que la cierra.

## Evolución por nivel
N1 grafo simple y avatar en el primer nodo → N2 el grafo se llena de contexto y el avatar viaja más lejos → N3 aparecen sub-redes que se coordinan y entra el azul → N4 el grafo se despliega en constelación completa a pantalla entera («Tu camino»).

## Tono
Frases cortas, funcionales, cálidas sin exceso: «Tu compañero ya llegó a tu misión de hoy.» Nunca «¡Increíble, campeón!».

## Tecnología y costo
La más barata: Next.js + SVG/canvas para el grafo + animaciones ligeras (Rive/Lottie) para el avatar. Sin WebGL pesado. Vuela en Android gama media. Piloto construible en ~1 semana reutilizando la app actual.

## Riesgos
Que se sienta «demasiado sobria» para vender — mitigado con el splash, el viaje del avatar y las láminas ricas en la demo.

---

# FORMA 2 · EL NÚCLEO — «Presencia total»

## Esencia
No navegas una app: **conversas con tu sistema operativo**. El Núcleo — la esfera de partículas del splash, viva — escucha, reporta y proyecta paneles holográficos con el trabajo. Es la forma del usuario tech que quiere sentirse dentro del futuro (referencia: J.A.R.V.I.S.), con la disciplina de la Esencial debajo.

## Anatomía de la home
1. **El Núcleo al centro:** esfera-red de partículas verdes con anillos holográficos que giran lento. Respira. Si un agente está trabajando, los anillos aceleran y se ven pulsos: **el trabajo se ve sin abrir nada**.
2. **Línea de estado (arriba):** «✓ Todos tus sistemas en orden, Roger» — o el aviso que toque («1 borrador esperando tu aprobación»).
3. **Píldoras de juego:** N1 · Asistencia — Energía 340 — Racha · 6 días.
4. **El anillo de nivel:** los arcos alrededor del Núcleo son la barra de progreso del nivel actual; se cierra al completarlo.
5. **Paneles flotantes (proyectados por intención):** misión de hoy (con premio y botón), mapa de contexto (el grafo en holograma), borrador listo (Aprobar/Revisar), logros (medallas). Nacen siempre en el mismo lugar y orden — contenido dinámico, posiciones predecibles.
6. **Barra de voz + chips (abajo):** onda de voz al hablar y chips («¿Qué sigue?», «Mi bóveda», «Conecta mi Muse»). La voz es una entrada más; todo lo pedido por voz se confirma en panel visual.

## El día a día (flujo)
Abres → el Núcleo despierta con tu nombre y el estado del sistema en una frase → el panel de la misión ya está proyectado → hablas o tocas «Hacerla juntos» → **el Núcleo envía un impulso por tu grafo** hasta el nodo de la tarea (visible en el panel de contexto) → el trabajo avanza con los anillos como indicador de progreso → el borrador llega como panel que orbita al frente: apruebas → las partículas del panel se disuelven y regresan al Núcleo, que **absorbe la energía** y brilla un poco más → «Misión verificada. A 3 de N2.»

## Cómo se ve cada pieza del motor
- **Grafo de contexto:** panel holográfico «Mapa de contexto»; el Núcleo lo recorre con pulsos cuando trabaja.
- **Bóveda:** panel con los pilares como celdas de luz; cada artefacto verificado «carga» una celda.
- **Conectar Muse:** el momento insignia — un **segundo núcleo dorado** (tu Muse) se acerca y ambos se sincronizan; tu red duplica densidad en pantalla.
- **El compañero:** el Núcleo lo proyecta como holograma (el robotito) en onboarding, celebraciones y subida de nivel: el sistema tiene cara cuando hace falta calidez.
- **Gamificación:** energía absorbida por la esfera, anillo de nivel cerrándose, medallas holográficas proyectadas al ganarlas, racha reportada como dato.
- **Brechas:** un arco del anillo parpadea en ámbar: «hay una brecha en tu red» + la misión que la cierra.

## Evolución por nivel
N1 esfera-neurona con un anillo → N2 red interna visible + segundo anillo (el de nivel) + panel de contexto permanente → N3 **núcleos satélite** orbitando (tus agentes coordinándose) y paneles simultáneos → N4 el Núcleo se abre en **colmena holográfica azul**: muchos núcleos pequeños como un solo sistema.

## Tono
Jefe de operaciones mexicano: directo, breve, con datos. «Tu red creció: 3 nodos nuevos esta semana.» Prohibido el falso humano («estoy orgulloso de ti» no; «buen ritmo: 6 días seguidos» sí).

## Tecnología y costo
Canvas/WebGL ligero para la esfera de partículas + paneles DOM. Sin mundo 3D. Costo medio: la esfera y sus estados (reposo, escuchando, trabajando, celebrando, evolucionando) son el trabajo fino. Rendimiento correcto en gama media si las partículas se mantienen en cientos, no miles.

## Riesgos
Expectativa J.A.R.V.I.S. altísima: si el sistema falla, la confianza cae más fuerte que en una UI modesta — se mitiga reportando límites con honestidad («esto aún no lo sé hacer») y con los controles deterministas siempre visibles.

---

# FORMA 3 · EL MUNDO — «Aventura visual»

## Esencia
La academia como un lugar: **La Pirámide Viva**. Tierras flotantes apiladas unidas por un camino; tu compañero camina el sendero; los módulos del classroom son lugares; tu progreso es un paisaje que se construye. Es la forma del usuario visual que se motiva viendo el viaje — y la cara pública del producto (láminas, demo, redes).

## Anatomía de la home / el mapa
1. **El mapa (pantalla principal):** la pirámide de tierras — M1 Asistencia · La Neurona y M2 Contexto · Tu Red en verde; M3 Autonomía · Redes que se coordinan y M4 Orquestación · Inteligencia en Colmena en azul. Camino luminoso serpenteante; checks verdes en misiones verificadas; grietas ámbar = brechas.
2. **El compañero** parado en tu posición actual del camino, con su insignia de nicho, su objeto de tarea y el aura de tu nivel.
3. **Los lugares son el classroom real:** Empieza aquí (la puerta), Fundamentos (el mirador), Trabaja con tu asistente (el taller), Bóveda de recursos (la bóveda física), Cerebro con grafos (la torre), Campaña con IA (el puerto).
4. **Tarjeta de misión del día** anclada abajo: la parada actual, su premio y «Ir con mi compañero».
5. **HUD mínimo:** nivel, energía y racha como insignias en una esquina — el juego se ve en el paisaje, no en contadores.

## El día a día (flujo)
Abres → estás donde ibas en el camino, tu compañero te saluda → tocas la misión → **caminan juntos** a la parada (transición breve) → la misión se juega en su lugar (en el Taller si es de contexto, en la Torre si es de grafos) con los 4 latidos → Hermes verifica → **el sendero se repara/ilumina** hasta la siguiente parada y el paisaje cambia un poco (un nodo nuevo en tu red-tierra, una luz más en la ciudadela) → al subir de nivel, la siguiente tierra se enciende entera frente a ti.

## Cómo se ve cada pieza del motor
- **Grafo de contexto:** es la «geología» de las tierras: las redes crecen SOBRE las terrazas como raíces de luz convertidas en constelaciones de nodos (versión v5 del mapa).
- **Bóveda:** un lugar físico dentro del Mundo 2 — entras y ves tus artefactos en estantes de cristal.
- **Conectar Muse:** una puerta/portal en el Taller: tu Muse entra como constelación dorada y el compañero gana su herramienta.
- **Gamificación:** el paisaje ES el progreso (nadie pregunta «¿cómo voy?» viendo el mapa); energía = la luz acumulada del camino; logros = monumentos pequeños que aparecen en tus tierras; racha = el clima (días seguidos = cielo despejado sobre tu tierra).
- **La Sala (endgame):** en M4 el mapa se abre en la colmena hexagonal por áreas de la empresa — el «sistema operativo» completo es el último paisaje.

## Evolución por nivel
Cada nivel enciende una tierra nueva completa (no un rasgo: un territorio), y el compañero evoluciona con ella: solo → con herramienta → capataz con ayudantes → se funde con la colmena (él ES el sistema).

## Tono
El más narrativo de los tres: el compañero habla como guía de viaje («Arriba nos espera la Ciudadela») pero las misiones se enuncian igual de concretas. La fantasía viste; el trabajo manda.

## Tecnología y costo
La más cara: React Three Fiber con carga diferida o mapas 2.5D ilustrados + el asset del compañero riggeado. PoC 1–2 días; piloto presentable 1–2 semanas a tiempo parcial. Rendimiento en gama media = el riesgo técnico principal (mitigación: versión 2.5D con capas ilustradas en vez de 3D real).

## Riesgos
Fricción diaria para el usuario que no se identifica como gamer (el research de Roger: sesiones cortas y pausables mandan) — por eso El Mundo brilla como vista de progreso y demo, y su uso diario es opcional por diseño: quien lo elige, lo eligió.

---

# Lo que NO cambia (el motor compartido)

- La entrevista de nacimiento y el diagnóstico de nivel.
- El catálogo de 41 fichas como misiones, con la cadena fuga → gap → ficha.
- La verificación de Hermes en tres estados (declarado → con artefacto → verificado) como única fuente de premios.
- La bóveda de 8 pilares y la memoria editable por el usuario.
- La conexión con Muse por el MCP de AgenticOS (contexto, bóveda, herramientas).
- Las 5 superficies del research en las tres formas: mandato (permisos), progreso (estado en vivo), evidencia (bóveda/diffs), recuperación (deshacer/escalar a humano), memoria (contexto visible y editable).
- La autonomía crece con el nivel en las tres formas: N1 sugerir/borrador → N2 confirmar → N3 acotado → N4 monitorear.

# Comparativa rápida

| | Esencial | El Núcleo | El Mundo |
|---|---|---|---|
| Sensación | Calma | Presencia | Aventura |
| Tiempo a la misión | ~3 segundos | ~5 segundos | ~10 segundos |
| Wow en demo | Medio | Muy alto | Muy alto |
| Uso diario sin fricción | Muy alto | Alto | Medio |
| Costo de construcción | Bajo | Medio | Alto |
| Riesgo en gama media | Nulo | Bajo | Medio-alto |
| Para quién | El operativo | El tech | El visual |
