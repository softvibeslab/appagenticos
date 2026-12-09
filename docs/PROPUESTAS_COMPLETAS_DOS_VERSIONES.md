# Propuestas completas — las dos versiones de la app AgenticOS

*6 dic 2026. Versión A «La Pirámide Viva» (rica/emocional) y Versión B «Esencial Viva» (minimalista con avatar viajero). Ninguna descarta a la otra: son dos temperaturas del mismo producto. La decisión pendiente de Roger es sobre cuál se construye el piloto del 15 de diciembre.*

---

# VERSIÓN A — «La Pirámide Viva»

**Concepto en una línea:** tu academia es un mundo neuronal vivo que recorres con tu compañero: de una neurona a la inteligencia en colmena.

**Para qué es mejor:** identidad, diferenciación, demo pública, celebración, posicionamiento. Es la versión que se *enseña*.

## Pantallas y flujo

1. **Splash** — el cerebro de partículas de la app actual; al tocar, las partículas se dispersan y forman la primera neurona (transición splash → mundo: el logo ES el destino final).
2. **Nacimiento (onboarding)** — la entrevista (¿a qué te dedicas?, tu primera tarea, tu nivel) ocurre mientras el compañero se forma dentro de un anillo de aura; cada respuesta le añade un rasgo (insignia del nicho, objeto de la tarea, aura del nivel) y enciende la primera neurona. Botón: «Confirmar y empezar».
3. **Inicio / La Sala ligera** — el compañero en el centro saludando por nombre; tarjeta «Tu misión de hoy»; tarjeta de aprobación cuando un agente prepara algo (vista previa + Aprobar); acceso al mapa.
4. **El Mapa (La Pirámide Viva)** — tierras flotantes apiladas con un camino luminoso (v5): M1 Asistencia · La Neurona y M2 Contexto · Tu Red en verde; M3 Autonomía · Redes que se coordinan y M4 Orquestación · Inteligencia en Colmena en azul. Los módulos del classroom son lugares (Empieza aquí, Fundamentos, Bóveda, Cerebro con grafos, Campaña). Las brechas son grietas ámbar en el camino con la misión que las cierra. Checks verdes = misiones verificadas. Al llegar a M4, el mapa se abre en la colmena hexagonal por áreas de la empresa.
5. **Conecta tu Muse** — el compañero tiende la mano a la constelación de tu Muse; al conectar el MCP fluyen contexto, bóveda y herramientas (chips visibles); el compañero «despierta» (aura mayor, primera sinapsis animada).
6. **Misión (pantalla de trabajo)** — la misión se juega en 4 latidos (Capturar → Comprender → Decidir → Ejecutar): el compañero trae el borrador, tú apruebas/editar; la evidencia cae a la bóveda; Hermes verifica y el check se enciende en el mapa.
7. **Bóveda** — los 8 pilares como estantes de cristal; cada artefacto con su estado (declarado / con artefacto / verificado).
8. **Subida de nivel** — momento cinematográfico: el camino se repara, la tierra siguiente se enciende (verde→azul en M3), el compañero evoluciona (nueva aura/accesorio).

## Sistema del avatar
Un solo personaje base (low-poly, <2–3 MB, riggeado) con personalización paramétrica: insignia por nicho, objeto por tarea elegida, aura por nivel. Animaciones: idle, saludo, celebración, viaje. Evolución por mundo: M1 compañero solo → M2 con herramienta → M3 capataz con ayudantes → M4 desaparece como personaje y se vuelve la colmena (él ES el sistema).

## Tecnología y costo honesto
Next.js + React Three Fiber (carga diferida, solo en Mapa/Inicio), un asset de personaje comprado o encargado, animaciones tipo Mixamo. Estimación: PoC 1–2 días dev; piloto presentable 1–2 semanas a tiempo parcial. Riesgos: rendimiento en Android gama media, peso de carga, producción continua de assets, y el riesgo UX documentado en el análisis de viabilidad (fricción diaria para un usuario que no se identifica como gamer).

## Guion de demo (taller, 5 min)
Pirámide de Lasse proyectada → «¿en qué nivel estás?» → la pirámide se vuelve el mapa → el piloto nace, conecta su Muse, completa la primera misión en vivo → Hermes verifica → el camino se enciende frente a todos.

---

# VERSIÓN B — «Esencial Viva» (minimalista + avatar viajero)

**Concepto en una línea:** una pantalla serena donde tu compañero viaja por la sinapsis de tu red: la interfaz es mínima, pero está viva.

**Para qué es mejor:** uso diario real de un dueño de negocio sin tiempo, rendimiento en cualquier Android, costo de producción bajo, adopción el lunes después del taller. Es la versión que se *usa*.

## La idea central nueva: el avatar VIAJA, la pantalla no

En vez de un mundo que explorar, hay **una línea-sinapsis** (en la home, a la derecha; en el camino completo, a pantalla entera) y el compañero la recorre:

- **La línea es tu red neuronal personal.** Abajo, densa y verde: las sinapsis que ya construiste (raíces de luz). Arriba, tenue: los nodos por venir (Contexto, Autonomía, Orquestación). La línea se ramifica con cada misión verificada: tu red literalmente crece.
- **El avatar vive parado en tu nodo actual.** No decora: marca dónde estás. Su aura refleja tu racha (brillante si vienes cumpliendo, tenue si llevas días fuera — sin castigo, solo verdad amable).
- **El viaje es la animación insignia (2–3 segundos):** al aceptar la misión de hoy, el compañero se desliza por la autopista de sinapsis — estela de partículas, chispas en cada sinapsis que cruza, la orbe de la misión en la mano — y aterriza en el nodo de la misión. Al verificarse, un pulso de luz viaja de regreso y la red gana una rama nueva. Al subir de nivel, el viaje es largo: cruza la frontera verde→azul y la red se reconfigura.
- Todo lo demás sigue el patrón ganador del research: intención → microtarjetas → aprobar/editar/deshacer siempre visibles; compositor fijo con chips (cero lienzo en blanco); tono funcional.

## Pantallas y flujo

1. **Splash** — igual que en A (el cerebro de partículas): es marca compartida.
2. **Nacimiento** — la misma entrevista, en formato mínimo: tres preguntas, y con cada respuesta la línea-sinapsis crece una rama y el compañero aparece en el primer nodo. «Naces con red, no con mundo.»
3. **Home Esencial** — saludo breve («Todo en orden. Esto es lo que sigue»), la línea-sinapsis con el avatar en su nodo a la derecha, UNA tarjeta de misión («Hacerla juntos»), la bandeja de aprobación solo si hay algo, compositor fijo con chips.
4. **El Viaje (transición animada)** — pantalla completa 2–3 s: el avatar viaja por la red hacia la misión; caption sobrio: «Viajando a tu misión · Red de contexto». Es el único «espectáculo» diario, y dura lo que una respiración.
5. **Misión** — igual que en A (4 latidos, borrador, aprobación, evidencia a la bóveda): aquí manda la estructura, no el escenario.
6. **Conecta tu Muse** — versión mínima: una tarjeta con el estado del MCP y lo que fluye (contexto, bóveda, herramientas); al conectar, la red de la home gana su primera gran ramificación (animación de 2 s).
7. **Tu camino (pantalla completa, a un toque)** — la línea se despliega en la red entera: nodos = misiones verificadas, ramas = brechas cerradas, grieta ámbar = brecha abierta con su misión. Es el «mapa» de B: un dibujo vivo, no un mundo.
8. **Bóveda y Memoria** — lista limpia de pilares y artefactos con estado; la memoria (lo que el sistema sabe de ti) editable en texto plano — superficie de memoria del research, sin adornos.

## Sistema del avatar y de animación
El mismo personaje de A (un solo asset sirve para ambas versiones), pero renderizado como **sprite/animación ligera (Rive o Lottie + canvas de partículas)**: sin 3D en tiempo real, sin WebGL pesado. Animaciones: idle respirando, viaje (la insignia), llegada, celebración breve, evolución de aura por nivel. La red se dibuja en SVG/canvas generativo: cada usuario tiene una red única porque nace de SUS datos (nodos = sus misiones, ramas = sus brechas) — personalización real con costo casi cero.

## Tecnología y costo honesto
Next.js actual + SVG/canvas + Rive/Lottie. Sin librerías 3D. Estimación: la home y el viaje, 2–4 días dev; piloto completo reutilizando lo que la app ya tiene (entrevista, bóveda, rutas), ~1 semana. Rendimiento: vuela en gama media. Riesgo principal: que se sienta «demasiado sobria» para posicionamiento — mitigado con el splash, el viaje y la lámina rica en la demo.

## Guion de demo (taller, 5 min)
«Esto no es un curso: es tu compañero de trabajo» → el piloto nace en 3 preguntas y su red echa la primera raíz → conecta su Muse y la red se ramifica → acepta la misión y el compañero VIAJA a ella frente a todos → la completa, Hermes verifica, el pulso regresa y la red crece → cierre: «en enero, esta red es tu empresa».

---

# Comparativa final

| | A · Pirámide Viva | B · Esencial Viva |
|---|---|---|
| Emoción / wow | ★★★★★ | ★★★☆ |
| Uso diario (usuario 28–50 sin tiempo) | ★★☆ | ★★★★★ |
| Rendimiento en Android gama media | ★★☆ | ★★★★★ |
| Costo y velocidad de construcción | ★★☆ | ★★★★ |
| Diferenciación de marca | ★★★★★ | ★★★☆ |
| Evidencia UX a favor (research de Roger) | Parcial | Fuerte |

**Recomendación (sin cambios respecto al análisis de viabilidad):** piloto del 15 sobre **B**, con la lámina y el mapa de **A** como el cierre emocional de la demo — y la promesa pública de que la Pirámide Viva llega como la vista de progreso. Si el piloto valida, A se construye sobre B sin rehacer nada: comparten splash, personaje, misiones, bóveda y MCP; solo cambia el escenario.
