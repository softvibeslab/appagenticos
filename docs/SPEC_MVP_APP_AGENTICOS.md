# SPEC — MVP App AgenticOS (Taller Piloto)

**Documento:** Especificación funcional del MVP
**Versión:** 1.0 — 2 de diciembre de 2026
**Estado:** Listo para construir
**Alcance:** MVP para taller piloto en vivo (fecha del evento por confirmar; no se asume ninguna fecha ni precio en este documento)

---

## 1. Objetivo del MVP

Validar, con participantes reales y en una sola sesión en vivo, la experiencia central de AgenticOS:

> Una persona llega con su propio Muse, conecta sus redes sociales, se analiza, hace la entrevista guía «cuéntame tu proyecto», recibe un diagnóstico de su nivel, crea su bóveda personal de contexto, se conecta al MCP de AgenticOS con su identificador, recibe **4 casos de uso o plantillas listos para aplicar en su día a día** según sus necesidades, y se lleva su **primer podcast personal** con su resumen y su ruta.

El MVP prueba la tesis del producto: el pilar de contexto es el mismo para todos; lo que cambia por persona es su diagnóstico, su bóveda y las skills/casos de uso que se le recomiendan según su nicho y su experiencia.

El MVP **no** es la app completa. Es la dinámica del taller piloto apoyada en piezas mínimas: prompts guía en el Muse del participante, un registro simple, la bóveda mínima por usuario y la conexión al MCP existente.

---

## 2. Alcance y no-alcance

### 2.1 Dentro del alcance (MVP)

- Registro del participante con identificador único de usuario.
- Análisis de redes sociales guiado por prompts, ejecutado en el Muse del propio participante.
- Entrevista guía «cuéntame tu proyecto» con salida estructurada.
- Diagnóstico de nivel con reglas simples y deterministas (Explorador, Operador, Delegador, Orquestador).
- Bóveda mínima por usuario: un paquete estructurado de contexto por participante.
- Conexión al MCP de AgenticOS con el identificador, usando las herramientas que ya existen en el puente.
- Recomendación de exactamente 4 casos de uso/plantillas por participante, desde un catálogo inicial fijo.
- Generación del primer podcast personal del participante (guion y, si el canal de voz está disponible, audio).
- Cierre con siguiente paso concreto para cada participante.
- **Plan B obligatorio:** todo el flujo funciona sin depender de tareas pesadas de Hermes en vivo (ver sección 5).

### 2.2 Fuera del alcance (no-MVP, va en la SPEC de la app full)

- Gamificación completa: mundos, mapa visual, economía de puntos/XP, niveles con recompensas, ligas o rankings.
- App nativa o web app con login propio y panel del usuario.
- Motor automático de creación de skills desde la experiencia del usuario.
- Grafo de conocimiento visualizable o editable por el usuario.
- Podcast diario automático (mañana/tarde/noche) como servicio recurrente.
- Cobro, suscripciones, pasarela de pago o precios de cualquier tipo.
- Integraciones directas por API con cada red social (en el MVP el análisis lo hace el Muse del participante con lo que él conecte o pegue).
- Sincronización en tiempo real entre la bóveda y Hermes durante el taller (en el MVP es diferida, ver MVP-05 y MVP-06).
- Panel de administración para facilitadores más allá del registro mínimo de participantes.

---

## 3. Contexto técnico real (base de estas specs)

Estas specs se apoyan solo en piezas que existen hoy:

- **Puente MCP de AgenticVibes** en producción, con 4 herramientas: `enviar_tarea`, `consultar_tarea`, `obtener_resultado`, `cancelar_tarea`.
- **Entrada OAuth del MCP:** `https://mcp.agenticvibes.cloud/oauth/mcp` — es la ruta para que un cliente Muse se conecte al MCP con autenticación.
- **Hermes** (el ecosistema de agentes en el VPS) es quien procesa las tareas del puente, arma el grafo de contexto por usuario y guarda las bóvedas.
- **Limitación vigente:** Hermes está caído por límite semanal de su plan de ChatGPT hasta el viernes 4 de diciembre (~19:58, hora Cancún). Además, las tareas largas de Hermes pueden cortarse por tiempo de espera del puente. **Consecuencia de diseño:** el MVP no puede depender de que Hermes responda en vivo durante el taller; cada paso crítico tiene Plan B (sección 5) y el registro en Hermes es diferido.

---

## 4. Dinámica del taller paso a paso (tiempos sugeridos)

Duración total sugerida: **~95 minutos**. Los tiempos son orientativos y se ajustan a la duración real del evento; el orden no cambia.

| # | Bloque | Tiempo sugerido | Qué pasa | Spec |
|---|--------|----------------|----------|------|
| 0 | Bienvenida y registro | 10 min | Cada participante se registra y recibe su identificador de usuario. Se explica la dinámica en una frase: «hoy sales con tu diagnóstico, tu bóveda y 4 cosas listas para delegar». | MVP-01 |
| 1 | Conecta tus redes y analízate | 15 min | Con su propio Muse, cada participante conecta (o pega) sus redes sociales y corre el prompt guía de análisis. Sale un retrato: qué hace, qué comunica, qué tan constante es, dónde está su audiencia. | MVP-02 |
| 2 | Entrevista «cuéntame tu proyecto» | 20 min | El agente guía entrevista al participante con preguntas y motivación: proyecto, propósito o meta, superpoderes, debilidades, tareas que le quitan tiempo. La salida queda estructurada. | MVP-03 |
| 3 | Tu diagnóstico de nivel | 10 min | Con las respuestas de los bloques 1 y 2 se aplica la regla de diagnóstico y cada quien recibe su nivel (Explorador, Operador, Delegador u Orquestador) y qué significa para su ruta. | MVP-04 |
| 4 | Crea tu bóveda | 10 min | Cada participante arma su bóveda mínima: su contexto queda empaquetado con su identificador (proyecto, propósito, superpoderes, debilidades, retrato de redes, nivel). | MVP-05 |
| 5 | Conéctate al MCP de AgenticOS | 10 min | Cada participante conecta su Muse al MCP (entrada OAuth) pasando su identificador, y hace su primera petición: su contexto y su ruta inicial. Si Hermes no responde en vivo, se aplica el Plan B y la petición queda registrada para procesarse diferida. | MVP-06 |
| 6 | **La cereza: tus 4 casos de uso** | 10 min | Con su diagnóstico y su bóveda, a cada participante se le muestran 4 casos de uso o plantillas del catálogo, elegidos según sus necesidades y debilidades — por ejemplo, su resumen diario de correos y redes sociales — listos para aplicar desde el día siguiente. | MVP-07 |
| 7 | Tu primer podcast y cierre | 10 min | Se genera el primer podcast personal de cada participante: su resumen, su nivel, su ruta y su siguiente paso, en tono motivador. Cierre: cada quien sale con su identificador, su bóveda, sus 4 casos de uso y su podcast. | MVP-08, MVP-09 |

**Regla de oro de la dinámica:** ningún bloque se detiene porque un sistema no responda. Si algo en vivo falla, se captura la información en el registro y se procesa después (Plan B); el participante siempre sale con su resultado en mano o con fecha de entrega del mismo día.

---

## 5. Plan B transversal (sin Hermes en vivo)

Hermes puede no estar disponible durante el taller (límite semanal, tiempos de espera del puente o saturación). El Plan B garantiza la experiencia completa sin él:

1. **Flujo asistido por prompts:** el análisis (MVP-02), la entrevista (MVP-03) y el borrador del podcast (MVP-08) corren en el Muse del propio participante, con los prompts guía oficiales del taller. El participante conserva esas salidas.
2. **Diagnóstico por reglas locales:** el nivel (MVP-04) se calcula con la tabla de reglas de este documento, aplicada por el prompt guía o por el facilitador — no requiere a Hermes.
3. **Registro diferido:** todo lo que deba llegar a Hermes (bóveda, diagnóstico, petición al MCP, guion del podcast) se guarda primero en el registro del taller (MVP-01) con el identificador del participante, y se envía a Hermes cuando esté disponible, usando `enviar_tarea` con el identificador en el objetivo y verificando con `consultar_tarea` / `obtener_resultado`.
4. **Entrega diferida con compromiso:** lo que no se pueda entregar en vivo (por ejemplo, el audio del podcast) se entrega el mismo día por el canal de contacto registrado, ligado al identificador.

---

---

## 6. Especificaciones del MVP

### MVP-01 — Registro e identificador del participante

**Propósito.** Dar de alta a cada participante una sola vez y asignarle el identificador único que liga todo lo demás: su análisis, su entrevista, su diagnóstico, su bóveda, su conexión al MCP, sus 4 casos de uso y su podcast.

**Requisitos funcionales.**
- RF-01.1 El registro captura: nombre, correo de contacto, canal de contacto preferido (correo o WhatsApp) y nicho o giro declarado (texto libre corto).
- RF-01.2 Al completar el registro se genera un `user_id` único con formato `ag-<slug>-<####>` (slug derivado del nombre, sin espacios ni acentos; sufijo numérico para evitar colisiones). El `user_id` es el identificador que se pasa al MCP en todas las peticiones.
- RF-01.3 El participante recibe su `user_id` en pantalla y por su canal de contacto, junto con la instrucción de guardarlo: es su llave durante todo el taller.
- RF-01.4 El registro guarda el consentimiento explícito del participante para: (a) analizar la información de las redes que él mismo conecte o pegue en su Muse, y (b) almacenar su bóveda de contexto en Hermes para su ruta de aprendizaje. Sin consentimiento no se continúa.
- RF-01.5 El registro es la fuente del Plan B: cada artefacto posterior (análisis, entrevista, diagnóstico, bóveda, casos de uso, guion) se guarda ligado al `user_id` aunque Hermes no esté disponible.
- RF-01.6 Un mismo correo no puede tener dos registros activos en el mismo taller; si se repite, se reutiliza el `user_id` existente.

**Datos que maneja.** `user_id`, nombre, correo, canal de contacto, nicho declarado, consentimientos (sí/no con hora), estado del participante en la dinámica (registrado → analizado → entrevistado → diagnosticado → bóveda creada → conectado → casos entregados → podcast entregado).

**Criterios de aceptación.**
- Un participante nuevo completa el registro en menos de 3 minutos y sale con su `user_id` visible.
- Dos participantes con el mismo nombre reciben `user_id` distintos.
- Todo artefacto generado en los bloques siguientes queda asociado a un `user_id` válido; no existen artefactos huérfanos.
- Si el participante no acepta el consentimiento, el flujo se detiene antes del análisis de redes.

---

### MVP-02 — Análisis de redes sociales con prompts guía

**Propósito.** Que cada participante obtenga, con su propio Muse, un retrato honesto de su presencia en redes: qué hace, qué comunica y cómo se presenta — la primera materia prima de su contexto.

**Requisitos funcionales.**
- RF-02.1 El taller entrega un **prompt guía oficial de análisis** (texto único, versionado) que el participante pega en su Muse junto con el acceso a sus redes: la conexión que su Muse ya tenga, enlaces públicos de sus perfiles, o contenido pegado manualmente. El MVP no exige ninguna integración por API.
- RF-02.2 El prompt guía instruye al Muse del participante a producir un **retrato estructurado** con campos fijos: giro/nicho detectado, oferta o actividad principal, tono de comunicación, frecuencia de publicación, temas recurrentes, audiencia aparente, fortalezas visibles y huecos visibles (lo que no comunica y debería).
- RF-02.3 El retrato se genera en un formato fijo (encabezados definidos en el prompt) para que pueda pegarse tal cual en la bóveda (MVP-05) sin edición manual.
- RF-02.4 Si el participante no tiene redes o no quiere conectarlas, el prompt guía ofrece la ruta corta: 5 preguntas de autodescripción que producen el mismo formato de retrato.
- RF-02.5 El análisis se hace sobre información que el participante aporta voluntariamente; el prompt guía prohíbe explícitamente inferir datos sensibles (salud, finanzas personales, terceros) y lo deja asentado en el retrato.

**Datos que maneja.** `user_id`, redes aportadas (plataforma + enlace o nota de «pegado manual»), retrato estructurado completo, ruta usada (conectada / pegada / autodescripción).

**Criterios de aceptación.**
- Con el prompt guía, un participante con al menos una red activa obtiene su retrato en el formato fijo en menos de 10 minutos.
- El retrato contiene los 8 campos definidos; ningún campo queda vacío (si no hay dato, se escribe «sin dato» y el porqué).
- Un participante sin redes completa la ruta corta y obtiene un retrato en el mismo formato.
- El retrato puede pegarse en la bóveda sin reformatear.

---

### MVP-03 — Entrevista guía «cuéntame tu proyecto»

**Propósito.** Extraer, con un agente empático que pregunta y motiva, el contexto que las redes no muestran: el proyecto, el propósito, los superpoderes, las debilidades y el tiempo que se le va en tareas delegables.

**Requisitos funcionales.**
- RF-03.1 La entrevista se conduce con un **prompt guía oficial de entrevista** (en el Muse del participante o, si Hermes está disponible, como tarea al agente guía) con tono empático y motivador: abre con «cuéntame tu proyecto» y guía con preguntas, no con formularios.
- RF-03.2 La entrevista cubre, en este orden: (1) el proyecto o actividad; (2) propósito, visión o meta; (3) superpoderes — lo que hace mejor que nadie; (4) debilidades — lo que le cuesta o evita; (5) las 3 tareas que más tiempo le quitan cada semana; (6) qué ya ha intentado delegar o automatizar, si algo; (7) cómo usa hoy la IA, si la usa.
- RF-03.3 La entrevista hace repreguntas cuando una respuesta es vaga («aterrizar» la idea): máximo 2 repreguntas por tema para no alargar la sesión.
- RF-03.4 La salida es una **ficha estructurada** con campos fijos: proyecto, propósito/meta, superpoderes[], debilidades[], tareas que le quitan tiempo[], intentos previos de delegación, uso actual de IA (texto + frecuencia declarada).
- RF-03.5 La ficha alimenta directamente el diagnóstico (MVP-04) y la recomendación de casos de uso (MVP-07); no se pide al participante capturar nada dos veces.

**Datos que maneja.** `user_id`, ficha de entrevista completa (7 campos), transcripción o resumen de la conversación (opcional, si el participante lo conserva), duración aproximada.

**Criterios de aceptación.**
- La entrevista completa toma entre 10 y 20 minutos por participante.
- La ficha resultante trae los 7 campos; superpoderes y debilidades traen al menos 1 elemento cada uno.
- Las respuestas de uso de IA y de intentos de delegación quedan registradas de forma que la regla de diagnóstico (MVP-04) pueda consumirlas sin interpretación adicional.
- El tono de las preguntas del prompt guía es empático y motivador en español; ninguna pregunta suena a examen.

---

### MVP-04 — Diagnóstico de nivel con reglas simples

**Propósito.** Ubicar a cada participante en uno de 4 niveles de madurez en el uso de IA y agentes, con reglas simples, explicables y aplicadas igual para todos — sin depender de Hermes.

**Niveles.**
- **Explorador:** apenas está conociendo la IA; la usa poco o nada, o solo para preguntas sueltas.
- **Operador:** ya usa la IA en su trabajo de forma recurrente, pero hace todo él, conversación por conversación.
- **Delegador:** ya le encarga tareas completas a la IA o a herramientas, con contexto y seguimiento; empieza a soltar trabajo repetitivo.
- **Orquestador:** coordina varios agentes o sistemas con contexto persistente; diseña flujos y supervisa resultados en vez de ejecutar.

**Requisitos funcionales.**
- RF-04.1 El diagnóstico se calcula con una **tabla de reglas determinista** sobre 4 señales de la entrevista (MVP-03) y el retrato (MVP-02): (a) frecuencia de uso de IA; (b) tipo de uso (preguntas sueltas / tareas completas / flujos con contexto); (c) intentos previos de delegación o automatización; (d) constancia de su presencia digital (como señal de sistema de trabajo, no de vanidad).
- RF-04.2 Regla base (puntos): frecuencia diaria = 2, semanal = 1, casi nunca = 0. Tipo de uso: flujos con contexto = 2, tareas completas = 1, preguntas sueltas = 0. Delegación previa: sí, con resultado = 2; sí, sin resultado = 1; no = 0. Presencia constante = 1, irregular = 0. Total 0–7.
- RF-04.3 Asignación: 0–1 = Explorador; 2–3 = Operador; 4–5 = Delegador; 6–7 = Orquestador.
- RF-04.4 El resultado se entrega al participante con: su nivel, una explicación de 2–3 líneas de por qué quedó ahí (citando sus propias respuestas) y una frase de qué sigue en su ruta. Sin juicios de valor: el nivel es un punto de partida, no una calificación.
- RF-04.5 El cálculo lo puede hacer el prompt guía, el facilitador con la tabla impresa, o Hermes si está disponible — el resultado debe ser idéntico en los tres caminos.
- RF-04.6 Si falta una señal (por ejemplo, no hizo el análisis de redes), el diagnóstico se emite como **provisional** y se marca qué señal falta; se completa cuando la tenga.

**Datos que maneja.** `user_id`, las 4 señales con su puntaje, puntaje total, nivel asignado, explicación generada, marca de provisional (sí/no).

**Criterios de aceptación.**
- Dos evaluadores (o el prompt y el facilitador) aplicando la tabla al mismo participante obtienen el mismo nivel.
- Todo participante que completó la entrevista recibe nivel y explicación en el mismo bloque del taller.
- La explicación cita al menos una respuesta concreta del participante.
- Un diagnóstico provisional queda marcado y es distinguible de uno completo en el registro.

---

### MVP-05 — Bóveda mínima por usuario

**Propósito.** Empaquetar todo el contexto del participante en una bóveda personal, independiente por usuario, que es la unidad que se sube a Hermes y sobre la que Hermes arma su grafo de contexto.

**Requisitos funcionales.**
- RF-05.1 La bóveda mínima es un paquete estructurado (documento o carpeta lógica) con secciones fijas: (1) identidad (nombre, nicho, contacto); (2) retrato de redes (salida de MVP-02); (3) ficha de entrevista (salida de MVP-03); (4) diagnóstico y nivel (salida de MVP-04); (5) propósito/meta en sus palabras; (6) espacio para su base de conocimientos (notas o documentos que el participante quiera subir).
- RF-05.2 La bóveda lleva el `user_id` en su nombre o encabezado y en cada sección; no se mezclan datos de dos participantes jamás.
- RF-05.3 El pilar de contexto es el mismo para todos: las secciones 1–5 tienen el mismo formato para cada participante. Lo que varía por nicho son las skills y casos de uso que se le recomiendan después (MVP-07), no la estructura de la bóveda.
- RF-05.4 En el taller, la bóveda se arma primero en el registro local (Plan B) y el participante se lleva una copia (archivo o enlace). La subida a Hermes es diferida: cuando Hermes esté disponible, se envía con `enviar_tarea` indicando el `user_id` y se verifica la recepción con `consultar_tarea` / `obtener_resultado`.
- RF-05.5 La bóveda es del participante: puede pedir su corrección o borrado por su canal de contacto, y queda registrado quién lo pidió y cuándo.

**Datos que maneja.** `user_id`, bóveda completa (6 secciones), versión (la del taller = v1), estado de subida a Hermes (pendiente / enviada / confirmada), copia entregada al participante (sí/no).

**Criterios de aceptación.**
- Al terminar el bloque de bóveda, cada participante tiene su paquete completo con las 5 secciones llenas (la 6 puede ir vacía si aún no sube material).
- Ninguna bóveda contiene datos de otro participante (verificación por muestreo del facilitador).
- Toda bóveda queda en estado «pendiente de subida» o «confirmada en Hermes»; ninguna queda en estado desconocido al cerrar el taller.
- El participante puede abrir su copia y reconocer su información sin ayuda.

---

### MVP-06 — Conexión al MCP de AgenticOS con identificador

**Propósito.** Que el Muse de cada participante quede conectado al MCP de AgenticOS pasando su identificador, y haga su primera petición real: «dame mi contexto y mi ruta inicial».

**Requisitos funcionales.**
- RF-06.1 La conexión se hace desde el cliente Muse del participante a la entrada OAuth del MCP: `https://mcp.agenticvibes.cloud/oauth/mcp`, siguiendo la guía de conexión del taller (pasos numerados, con captura o texto listo para pegar).
- RF-06.2 Toda petición al MCP incluye el `user_id` del participante dentro del objetivo de la tarea. Convención de objetivo para el MVP: `[AgenticOS] user_id=<id> · tipo=<petición> · <instrucción>`. Tipos de petición del MVP: `contexto` (devuelve el resumen de su bóveda) y `ruta` (devuelve su nivel y su siguiente paso).
- RF-06.3 Las herramientas mínimas que usa el MVP son las 4 que ya existen en el puente: `enviar_tarea` para enviar la petición, `consultar_tarea` para seguir su estado, `obtener_resultado` para leer la respuesta y `cancelar_tarea` si una petición se queda atorada. El MVP no requiere herramientas nuevas.
- RF-06.4 La primera petición en vivo es corta a propósito (contexto o ruta, nunca una tarea pesada): las tareas largas pueden cortarse por tiempo de espera del puente.
- RF-06.5 **Plan B de conexión:** si Hermes no responde durante el taller, la conexión OAuth se deja hecha o guiada, la petición se redacta y se guarda en el registro ligada al `user_id`, y se envía diferida en cuanto Hermes esté disponible. El participante sale sabiendo que su primera respuesta llegará por su canal de contacto, y la recibe el mismo día.
- RF-06.6 La guía de conexión advierte que el identificador es personal: no se comparte en pantalla ni en el chat grupal del taller.

**Datos que maneja.** `user_id`, estado de conexión (conectado en vivo / guiado sin respuesta / diferido), peticiones enviadas (tipo, id de tarea del puente, estado, resultado), hora de cada intento.

**Criterios de aceptación.**
- Un participante con su Muse listo completa la conexión OAuth siguiendo solo la guía, en menos de 10 minutos.
- Toda petición enviada contiene el `user_id` correcto en el formato de la convención.
- Si Hermes responde, el participante ve su contexto o su ruta (con su nombre y su nivel) antes de pasar al siguiente bloque.
- Si Hermes no responde, el 100% de las peticiones queda registrado como diferido; ninguna se pierde ni se marca como entregada sin estarlo.

---

### MVP-07 — Recomendación de 4 casos de uso / plantillas (la cereza)

**Propósito.** El momento «wow» del taller: con su contexto ya cargado y su nivel detectado, cada participante recibe exactamente 4 casos de uso o plantillas, elegidos según sus necesidades, listos para aplicar en su día a día desde el día siguiente.

**Requisitos funcionales.**
- RF-07.1 Cada participante recibe **exactamente 4** casos de uso. Ni 3 ni 7: 4 es el número que puede revisar en el bloque y empezar a usar sin saturarse.
- RF-07.2 La selección se hace cruzando: sus 3 tareas que más tiempo le quitan (MVP-03), sus debilidades (MVP-03), su nivel (MVP-04) y su nicho (MVP-01/02). Regla simple: al menos 2 de los 4 atacan directamente una tarea de su lista de «me quita tiempo»; al menos 1 corresponde a su nivel o al nivel siguiente (reto alcanzable); el cuarto es de victoria rápida (se implementa en menos de 30 minutos).
- RF-07.3 Cada caso de uso se entrega como **tarjeta** con: nombre, qué problema suyo resuelve (citando su caso), qué necesita para implementarlo (cuentas, accesos o nada), pasos de arranque en máximo 5 líneas, y el prompt o plantilla lista para pegar en su Muse.
- RF-07.4 La selección la puede hacer Hermes (si está disponible), el prompt guía con el catálogo cargado, o el facilitador con la tabla de cruce — el criterio de selección es el mismo (RF-07.2) en los tres caminos.
- RF-07.5 Los casos de uso quedan guardados en la bóveda del participante (MVP-05) como su ruta inicial de aplicación.

**Catálogo inicial de plantillas (v1 del MVP).** La selección sale solo de este catálogo; se amplía en la app full.
1. **Resumen diario de correos y redes sociales** — un solo resumen al día con lo importante de su correo y sus redes, y qué requiere respuesta. (El ejemplo insignia del taller.)
2. **Borradores de respuesta para mensajes frecuentes** — respuestas listas para revisar y enviar a los mensajes que siempre le llegan.
3. **Resumen y acuerdos de reuniones** — de sus notas o grabación, los acuerdos y pendientes en limpio.
4. **Seguimiento de pendientes** — su lista de pendientes ordenada por prioridad, con el siguiente paso de cada uno.
5. **Contenido para sus redes desde sus notas** — convierte sus notas o audios en borradores de publicaciones en su tono.
6. **Reporte semanal de su negocio** — un resumen semanal con sus números y actividades clave, en el mismo formato siempre.
7. **Clasificador de mensajes por prioridad** — separa lo urgente de lo que puede esperar, con criterio simple de matriz de importancia/urgencia.
8. **Preparador de su día** — cada mañana: su agenda, sus 3 prioridades y el primer paso de cada una.
9. **Respuestas a preguntas frecuentes de sus clientes** — base de respuestas en su tono para lo que siempre le preguntan.
10. **Minutas y seguimiento con su equipo o clientes** — acuerdos, responsables y fechas, listos para compartir.
11. **Investigación rápida de un tema o competidor** — un resumen con fuentes sobre lo que necesite decidir.
12. **Su podcast personal del día** — el resumen de su día y su ruta en audio motivador (conecta con MVP-08; en el MVP se entrega el primero).

**Datos que maneja.** `user_id`, los 4 casos entregados (id del catálogo, por qué se eligió cada uno, tarjeta completa), criterio aplicado (tarea que ataca / nivel / victoria rápida), estado (entregado en vivo / diferido).

**Criterios de aceptación.**
- Todo participante que completó su diagnóstico sale con exactamente 4 tarjetas.
- Al menos 2 tarjetas citan textualmente una tarea de su lista de «me quita tiempo».
- Cada tarjeta trae su prompt o plantilla lista para pegar; ninguna requiere que el participante redacte algo desde cero.
- El participante puede señalar, al cierre, cuál de los 4 va a implementar primero (queda registrado como su primer paso, MVP-09).

---

### MVP-08 — Primer podcast personal

**Propósito.** Que cada participante se lleve su primer podcast personal: un audio corto y motivador con su resumen, su nivel, su ruta y su siguiente paso — la muestra tangible de lo que AgenticOS hará por él todos los días en la versión full.

**Requisitos funcionales.**
- RF-08.1 El podcast se genera desde la bóveda del participante: su nombre, su proyecto, su propósito/meta, su nivel y qué significa, su ruta inicial (sus 4 casos de uso) y el primer paso que eligió.
- RF-08.2 Estructura fija del guion (3–5 minutos hablados): (1) saludo personal y su resumen en una frase — quién es y qué está construyendo; (2) su diagnóstico — su nivel y su fortaleza principal (su superpoder); (3) su ruta — los 4 casos de uso en orden sugerido de implementación; (4) su siguiente paso — el primero que eligió, dicho como compromiso concreto; (5) cierre motivador ligado a su propósito, sin frases genéricas de autoayuda.
- RF-08.3 El tono es motivador y personal: habla de SU proyecto y SUS datos; si el guion pudiera ser de cualquier otra persona, no pasa.
- RF-08.4 **Ruta de producción:** el guion lo redacta el prompt guía en el Muse del participante o Hermes si está disponible. El audio se produce con el servicio de voz/podcast disponible en el momento del taller; si la voz no está disponible en vivo, se entrega el guion en el taller y el audio el mismo día por su canal de contacto (Plan B).
- RF-08.5 El podcast queda ligado al `user_id` y registrado en su bóveda como entregable del taller. En el MVP es una sola emisión (la del taller); el podcast diario recurrente es de la app full.

**Datos que maneja.** `user_id`, guion completo, audio (archivo o enlace, si se produjo), estado (guion entregado / audio entregado / audio diferido), duración.

**Criterios de aceptación.**
- El guion menciona el nombre, el proyecto, el nivel y el propósito reales del participante (verificable contra su bóveda).
- Ningún guion supera los 5 minutos hablados ni baja de 3.
- Todo participante sale del taller con su guion en mano; el audio llega en vivo o el mismo día, sin excepciones sin registrar.
- El participante puede escuchar su podcast desde su celular sin instalar nada.

---

### MVP-09 — Cierre y siguiente paso del participante

**Propósito.** Que nadie salga del taller «a ver qué pasa»: cada participante cierra con un siguiente paso concreto, fechado por él mismo, y con todo su material en mano.

**Requisitos funcionales.**
- RF-09.1 El cierre verifica la lista de entregables por participante: `user_id` recibido, retrato de redes, ficha de entrevista, nivel diagnosticado, bóveda creada (y copia en su poder), conexión al MCP hecha o diferida con registro, 4 casos de uso entregados, podcast (guion y/o audio) entregado o diferido con registro.
- RF-09.2 Cada participante declara su **primer paso**: cuál de sus 4 casos de uso implementa primero y cuándo (día concreto de la semana siguiente). Queda registrado con su `user_id`.
- RF-09.3 Los pendientes diferidos (subida de bóveda a Hermes, respuesta de su primera petición al MCP, audio del podcast) quedan en una lista de seguimiento del taller con responsable y compromiso de entrega el mismo día.
- RF-09.4 El cierre incluye el mensaje de continuidad: qué sigue después del piloto para su ruta (sin prometer fechas ni precios: solo el siguiente contacto y por qué canal).
- RF-09.5 El facilitador cierra el registro del taller: ningún participante queda con estado intermedio sin nota de qué faltó y cómo se completa.

**Datos que maneja.** `user_id`, checklist de entregables (completo/pendiente por ítem), primer paso declarado y su día, lista de diferidos con responsable, estado final del participante (completo / completo con diferidos).

**Criterios de aceptación.**
- El 100% de los participantes tiene checklist de cierre llenado; los huecos tienen nota y responsable.
- Todo participante declara un primer paso con día concreto; ninguno queda en «luego veo».
- La lista de diferidos se procesa y verifica el mismo día del taller; al día siguiente no queda ningún diferido sin entregar o sin explicación al participante.

---

## 7. Riesgos y dependencias

### 7.1 Riesgos

| Riesgo | Impacto | Mitigación en el MVP |
|--------|---------|----------------------|
| **Hermes no disponible durante el taller** (límite semanal de su plan de ChatGPT — vigente hasta el vie 4 dic ~19:58 Cancún —, saturación o tiempos de espera del puente) | La conexión al MCP y la subida de bóvedas no responden en vivo | Plan B transversal (sección 5): prompts en el Muse del participante, diagnóstico por tabla local, registro diferido y entrega el mismo día. La dinámica nunca se detiene. |
| Tareas largas cortadas por tiempo de espera del puente | Peticiones al MCP sin resultado | MVP-06 limita las peticiones en vivo a `contexto` y `ruta` (cortas); lo pesado va diferido y en tareas chicas. |
| Participantes sin cuenta de Muse lista o sin acceso a sus redes | No pueden ejecutar los bloques 1–3 | Ruta corta de autodescripción (MVP-02) y apoyo del facilitador; el registro (MVP-01) detecta el problema en el bloque 0. |
| Privacidad: el análisis toca redes y contexto personal del participante | Desconfianza o exposición de datos entre participantes | Consentimiento explícito (MVP-01); el análisis corre en el Muse de cada quien, no en pantalla compartida; el `user_id` no se comparte en el chat grupal (MVP-06); bóvedas estrictamente separadas por usuario (MVP-05). |
| El servicio de voz/podcast no está disponible en vivo | El «wow» del podcast se retrasa | MVP-08 entrega el guion en el taller y el audio el mismo día; el compromiso queda registrado en MVP-09. |
| Expectativas de app completa | El participante espera mundos, puntos y app instalada | Alcance comunicado desde el bloque 0: el piloto entrega diagnóstico, bóveda, conexión y 4 casos de uso; la gamificación completa es de la versión full. |
| Calidad irregular de los retratos/entrevistas por prompts mal pegados | Bóvedas pobres y diagnósticos débiles | Prompts guía oficiales, versionados y únicos para todo el taller; formato de salida fijo y verificable (MVP-02, MVP-03). |

### 7.2 Dependencias

- **Puente MCP de AgenticVibes** operativo, con sus 4 herramientas (`enviar_tarea`, `consultar_tarea`, `obtener_resultado`, `cancelar_tarea`) y la entrada OAuth `https://mcp.agenticvibes.cloud/oauth/mcp` accesible para los clientes de los participantes.
- **Hermes** en el VPS para el procesamiento diferido (bóvedas, grafo de contexto, respuestas de `contexto` y `ruta`); su disponibilidad en vivo **no** es dependencia del taller gracias al Plan B, pero sí lo es para cerrar los diferidos el mismo día.
- **Cuentas de Muse de los participantes** (cada quien trabaja en el suyo) y acceso a sus propias redes o al contenido que decidan pegar.
- **Prompts guía oficiales** del taller: análisis de redes (MVP-02), entrevista (MVP-03), diagnóstico asistido (MVP-04) y guion de podcast (MVP-08) — deben existir y probarse antes del evento.
- **Registro del taller** (la herramienta que sea: hoja o formulario) capaz de guardar artefactos por `user_id` y la lista de diferidos.
- **Servicio de voz/podcast** para producir el audio de MVP-08, en vivo o diferido.
- **Decisiones de Roger aún abiertas** (no bloquean escribir estas specs, sí bloquean operar el evento): fecha del taller piloto, cómo se cobra el taller o la app, y validación de estas specs con Hermes AgenticOS y su squad de desarrollo cuando Hermes esté disponible.

---

*Fin de la SPEC del MVP. La SPEC de la app full (gamificación por mundos, bóveda completa con grafo, motor de skills por nicho, podcast diario recurrente) vive en su propio documento.*
