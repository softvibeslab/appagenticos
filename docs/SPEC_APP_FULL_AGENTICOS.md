# SPECs — App AgenticOS (versión full)

Documento de especificaciones completas de la app AgenticOS, organizado por módulos
(SPEC-00 a SPEC-14) para construirse por partes. Cada spec trae: propósito, alcance,
requisitos funcionales, datos/entidades, integraciones, criterios de aceptación y
dependencias.

**Estado:** borrador de trabajo para construir. No incluye fechas de entrega ni
precios: las decisiones de calendario y de cobro quedan abiertas (ver SPEC-12).

**Convenciones**

- Los requisitos funcionales se numeran `RF-<spec>.<n>` para poder referenciarlos
  desde tareas de construcción.
- "Usuario" = la persona que usa la app. "Su Muse" = el asistente Muse del
  propio usuario, conectado al MCP de AgenticOS. "La colmena" = el ecosistema de
  agentes Hermes (ver SPEC-14). "Hermes" = el sistema de agentes que corre en el
  servidor (VPS) de AgenticOS.
- Ningún módulo puede romper el aislamiento entre usuarios: la bóveda, el grafo,
  el diagnóstico, la ruta y el podcast de un usuario son solo suyos (SPEC-13).

---

## SPEC-00 — Visión y pilares

### Propósito
Definir qué es la app AgenticOS, para quién es y qué principios no se negocian,
para que todos los demás módulos se construyan alineados.

### Alcance
Aplica a toda la app: experiencia del usuario, bóveda, grafo, MCP, diagnóstico,
agente guía, skills, gamificación, casos de uso, podcast, taller piloto y
monetización.

### La idea en una frase
Cada usuario tiene su propia bóveda de conocimiento dentro de Hermes; Hermes arma
un grafo con su contexto, y su Muse se conecta al MCP de AgenticOS con su
identificador para pedir ese contexto y seguir una ruta de aprendizaje gamificada
que lo lleva, nivel por nivel, de preguntarle a la IA a ponerla a trabajar.

### Requisitos funcionales
- RF-00.1 La app debe tener como puerta de entrada un diagnóstico del usuario
  (SPEC-05) precedido por la entrevista del agente guía (SPEC-06): nadie recibe
  una ruta genérica.
- RF-00.2 Toda experiencia debe organizarse como un juego con propósito: mundos
  por área, un itinerario (roadmap) visible y skills que se ganan resolviendo
  problemas reales del proyecto del usuario (SPEC-08). Referencia de diseño de
  Roger: Age of Empires, pero con agentes de IA y aprendizaje en tiempo real.
- RF-00.3 El sistema debe mantener un único pilar de contexto compartido por
  todos los usuarios (SPEC-03); lo que cambia por usuario y por nicho son las
  skills, no el pilar (SPEC-07).
- RF-00.4 La app debe funcionar aunque el usuario no programe: toda interacción
  técnica (conexión al MCP, carga de conocimiento) se resuelve con pasos guiados.

### Pilares (no negociables)
1. **El observador y el proyector son lo mismo.** Un solo campo de contexto
   compartido; quien observa el contexto es quien proyecta la acción. En la app:
   el mismo grafo que "ve" al usuario es el que genera su ruta, sus casos de uso
   y su podcast.
2. **Bóveda independiente por usuario.** El conocimiento de cada usuario vive
   aislado y le pertenece (SPEC-02, SPEC-13).
3. **Pilar fijo, skills variables.** El núcleo de contexto no cambia; las skills
   se tropicalizan por nicho y se crean desde la experiencia del usuario
   (SPEC-07).
4. **Aprender haciendo.** Los niveles se suben delegando tareas reales, no
   consumiendo contenido (SPEC-08).
5. **Acompañamiento empático.** El agente guía pregunta, motiva y aterriza; no
   solo entrega información (SPEC-06).
6. **Evidencia antes que promesa.** Todo lo que la app afirma del usuario (su
   nivel, su avance, sus resultados) sale de su grafo y de sus acciones
   registradas, no de textos genéricos.

### Datos/entidades
- Ninguna entidad propia; este spec fija el vocabulario que usan los demás:
  usuario, bóveda, grafo, ruta, mundo, nivel, skill, caso de uso, plantilla.

### Integraciones
- Ninguna directa; es el marco de SPEC-01 a SPEC-14.

### Criterios de aceptación
- Cualquier módulo nuevo puede explicar en una línea cómo respeta los 6 pilares.
- Ningún módulo introduce rutas, niveles o contenidos genéricos iguales para
  todos los usuarios.

### Dependencias
- Ninguna. Es la base de todas las demás specs.

---

## SPEC-01 — Arquitectura del sistema

### Propósito
Describir cómo se conectan las piezas: la app del usuario, Hermes, el MCP de
AgenticOS, las bóvedas y el grafo de contexto.

### Alcance
Arquitectura lógica y de datos. No define el lenguaje ni el framework de la app;
define componentes, responsabilidades y flujos.

### Componentes
1. **App AgenticOS** (cliente del usuario): registro, entrevista con el guía,
   diagnóstico, mapa de mundos y ruta, carga de conocimiento, casos de uso,
   podcast y ajustes. Es la cara visible del sistema.
2. **Hermes** (servidor, en el VPS): el ecosistema de agentes. Contiene al
   orquestador `orquestadorgrok`, los 6 escuadrones (PM, Copy, Ops, Ventas, Dev,
   Ads), sus especialistas y los 3 agentes externos (auditor-colmena,
   tracker-colmena, facilitador-colmena). Hermes guarda las bóvedas, arma los
   grafos y ejecuta el trabajo de los agentes (SPEC-14).
3. **MCP de AgenticOS** (puerta de acceso): el servicio al que se conecta el
   Muse de cada usuario con su identificador para pedir contexto y ruta
   (SPEC-04). Es la única vía por la que un cliente externo toca el grafo.
4. **Bóvedas por usuario** (almacenamiento aislado dentro del entorno Hermes):
   una por usuario (SPEC-02).
5. **Grafo de contexto** (motor dentro de Hermes): representación viva de cada
   usuario construida desde su bóveda, su diagnóstico y su actividad (SPEC-03).
6. **Servicios de apoyo**: generación del podcast (guion + voces, SPEC-10),
   análisis de redes sociales del usuario (con su autorización, SPEC-05) y
   notificaciones.

### Flujos principales
- **Flujo A — Alta y diagnóstico:** el usuario se registra en la app → el agente
  guía lo entrevista (SPEC-06) → con su autorización se analizan sus redes →
  se crea su bóveda y su grafo inicial → el diagnóstico fija su nivel y su ruta
  (SPEC-05) → se le recomiendan 4 casos de uso (SPEC-09).
- **Flujo B — Uso diario:** el usuario abre la app → ve su ruta y su mundo
  actual → trabaja con su Muse conectado al MCP (el MCP le entrega contexto y
  siguiente paso de la ruta) → lo que logra se registra, actualiza el grafo y
  puede desbloquear skills y logros (SPEC-08).
- **Flujo C — Podcast:** en los horarios configurados, Hermes genera el resumen
  del usuario (mañana, tarde y noche) desde su grafo, su agenda de tareas y sus
  respuestas de prioridades, y lo publica en su app (SPEC-10).
- **Flujo D — Crecimiento del conocimiento:** el usuario sube documentos o notas
  a su bóveda → Hermes los incorpora al grafo → el contexto que recibe su Muse
  mejora sin que el usuario repita su historia.

### Requisitos funcionales
- RF-01.1 La app nunca accede directo a la bóveda ni al grafo de otro usuario;
  todo acceso pasa por servicios con el identificador del usuario autenticado.
- RF-01.2 El MCP es la única interfaz externa hacia el grafo; la app y el Muse
  del usuario consumen la misma fuente de verdad (el grafo en Hermes).
- RF-01.3 Cada componente debe poder fallar sin tumbar a los demás: si el
  podcast falla, la ruta sigue; si el MCP no responde, la app muestra el último
  estado conocido del usuario y lo dice con claridad.
- RF-01.4 Todo evento relevante (diagnóstico, avance de nivel, skill ganada,
  caso de uso aplicado, podcast generado) queda registrado con usuario, fecha y
  origen, para auditoría (SPEC-13) y para el tracker de la colmena (SPEC-14).

### Datos/entidades
- `Usuario` (identidad y credenciales de acceso a la app y al MCP).
- `EventoSistema` (registro de auditoría: usuario, tipo, fecha, origen).
- `EstadoConocido` (última copia del estado del usuario que la app puede mostrar
  sin conexión).

### Integraciones
- Hermes y su puente de tareas (la app le encarga trabajo a la colmena por la
  misma vía que ya usa el orquestador).
- MCP de AgenticOS (SPEC-04).
- Conectores de redes sociales y de correo del usuario, siempre con su
  autorización explícita (SPEC-05, SPEC-13).

### Criterios de aceptación
- Un usuario nuevo puede completar el Flujo A sin ayuda técnica externa.
- Con el MCP detenido, la app sigue abriendo y muestra el último estado conocido
  marcado como tal.
- No existe ninguna ruta de código por la que un usuario lea datos de otro.

### Dependencias
- SPEC-00 (pilares), SPEC-02 (bóveda), SPEC-03 (grafo), SPEC-04 (MCP),
  SPEC-13 (seguridad), SPEC-14 (operación Hermes).

---

## SPEC-02 — Bóveda de conocimiento por usuario

### Propósito
Dar a cada usuario un espacio propio e independiente donde vive su conocimiento
(documentos, notas, enlaces, respuestas de entrevista, material de su proyecto),
que se sube a Hermes y alimenta su grafo.

### Alcance
Carga, organización, consulta y borrado del conocimiento del usuario dentro de
la app y en Hermes. No incluye el análisis de redes sociales (eso entra como
fuente autorizada vía SPEC-05) ni la estructura interna del grafo (SPEC-03).

### Requisitos funcionales
- RF-02.1 Al crear la cuenta se crea automáticamente una bóveda vacía, ligada al
  identificador del usuario y a ningún otro.
- RF-02.2 El usuario puede subir conocimiento en varios formatos: texto escrito
  en la app, documentos (PDF, documentos de texto, hojas de cálculo),
  presentaciones, enlaces web, notas de voz transcritas y respuestas pegadas de
  otras herramientas.
- RF-02.3 Cada pieza subida queda registrada con nombre, tipo, fecha, origen y
  estado de procesamiento (recibida, incorporada al grafo, con error).
- RF-02.4 El usuario puede ver, buscar, renombrar, reclasificar y eliminar
  cualquier pieza de su bóveda; al eliminarla, también sale de su grafo
  (SPEC-03) en el siguiente ciclo de actualización.
- RF-02.5 La app ofrece una guía de "qué subir" según el nicho del usuario
  (ejemplos: su oferta, su lista de servicios, sus procesos, sus preguntas
  frecuentes), sin obligar ningún contenido.
- RF-02.6 La bóveda acepta conocimiento continuo: el usuario puede seguir
  subiendo material cuando quiera, y el grafo se actualiza sin rehacer su
  diagnóstico.
- RF-02.7 Ningún proceso de la colmena puede leer la bóveda de un usuario para
  beneficio de otro usuario; el acceso de agentes es siempre en nombre del
  dueño y queda registrado (SPEC-13).

### Datos/entidades
- `Boveda` (id, usuario_id, fecha de creación, tamaño total, estado).
- `PiezaConocimiento` (id, boveda_id, nombre, tipo, origen, fecha, estado de
  procesamiento, clasificación/etiquetas).
- `CargaLote` (agrupa subidas hechas en una misma sesión, p. ej. durante el
  taller).

### Integraciones
- Hermes: recibe las piezas y las entrega al motor del grafo (SPEC-03).
- App: pantalla de carga y gestión de la bóveda.
- Agente guía (SPEC-06): durante la entrevista sugiere qué subir y puede
  registrar respuestas directamente como piezas.

### Criterios de aceptación
- Dos usuarios de prueba suben piezas con el mismo nombre y jamás se mezclan ni
  se ven entre sí.
- Al borrar una pieza, deja de aparecer en la app y deja de influir en el
  contexto entregado por el MCP tras el ciclo de actualización.
- El usuario puede ver en todo momento cuánto conocimiento tiene cargado y el
  estado de cada pieza.

### Dependencias
- SPEC-01 (arquitectura), SPEC-03 (grafo), SPEC-13 (privacidad y aislamiento).

---

## SPEC-03 — Grafo de contexto en Hermes

### Propósito
Convertir la bóveda, el diagnóstico y la actividad del usuario en un grafo vivo
que representa quién es, qué hace, qué quiere y en qué punto va — y que es la
única fuente desde la que se genera su contexto, su ruta, sus casos de uso y su
podcast.

### Alcance
Modelo del grafo, su construcción y actualización, y la "vista de contexto" que
se entrega al MCP. No define la interfaz del MCP (SPEC-04) ni el diagnóstico que
lo alimenta (SPEC-05).

### El pilar de contexto (fijo para todos)
El grafo de cada usuario se construye sobre el mismo esquema de pilar, que no
cambia por nicho:
- **Identidad**: quién es, su rol, su negocio o proyecto.
- **Propósito**: su visión, su meta principal y el porqué.
- **Superpoderes y debilidades**: fortalezas y fricciones detectadas (SPEC-06).
- **Oferta y trabajo**: qué vende o hace, sus procesos y herramientas.
- **Personas**: clientes, equipo, contactos clave.
- **Proyectos y tareas**: lo que está en curso, lo que delega, lo que sigue.
- **Preferencias**: cómo trabaja, cómo se comunica, sus horarios y ritmos.
- **Aprendizaje**: su nivel, su ruta, skills ganadas y casos de uso aplicados.

### Requisitos funcionales
- RF-03.1 Hermes construye el grafo inicial desde la entrevista del guía y el
  análisis autorizado de redes, y lo enriquece con cada pieza de la bóveda.
- RF-03.2 Cada nodo del grafo guarda su fuente (entrevista, documento, red
  social, actividad en la app) y su fecha, para poder explicar de dónde sale
  cualquier afirmación sobre el usuario.
- RF-03.3 El grafo se actualiza con la actividad: tareas completadas, skills
  ganadas, casos de uso aplicados, respuestas del podcast y cambios en la
  bóveda.
- RF-03.4 El motor genera una **vista de contexto** resumida y ordenada por el
  pilar (no el grafo crudo): es lo que el MCP entrega al Muse del usuario
  (SPEC-04) y lo que alimenta la ruta (SPEC-08) y el podcast (SPEC-10).
- RF-03.5 Si dos fuentes se contradicen (p. ej. la entrevista dice una meta y un
  documento otra), el grafo marca el conflicto y el guía lo resuelve con el
  usuario en la siguiente sesión; no se sobrescribe en silencio.
- RF-03.6 El usuario puede ver una versión legible de su grafo ("esto es lo que
  AgenticOS sabe de ti") y corregir cualquier dato; la corrección queda como
  fuente prioritaria.

### Datos/entidades
- `GrafoContexto` (id, usuario_id, versión, última actualización).
- `NodoContexto` (id, grafo_id, pilar, tipo, contenido, fuente, fecha,
  confianza, estado: vigente/en conflicto/corregido por el usuario).
- `RelacionContexto` (nodo origen, nodo destino, tipo de relación).
- `VistaContexto` (resumen generado por pilar, con fecha de generación).

### Integraciones
- Bóveda (SPEC-02) como fuente principal.
- Diagnóstico (SPEC-05) y agente guía (SPEC-06) como fuentes de arranque.
- MCP (SPEC-04) como salida hacia el Muse del usuario.
- Gamificación (SPEC-08), casos de uso (SPEC-09) y podcast (SPEC-10) como
  consumidores de la vista de contexto.

### Criterios de aceptación
- Para un usuario de prueba, la vista de contexto cubre los 8 apartados del
  pilar o marca explícitamente cuáles están vacíos.
- Cada afirmación de la vista puede rastrearse a su fuente.
- Una corrección del usuario se refleja en la siguiente vista generada.

### Dependencias
- SPEC-02 (bóveda), SPEC-05 (diagnóstico), SPEC-06 (guía), SPEC-13 (seguridad).

---

## SPEC-04 — MCP para usuarios (AgenticOS MCP)

### Propósito
Que el Muse de cada usuario se conecte al MCP de AgenticOS con su
identificador y obtenga, de forma segura, su contexto y su ruta de aprendizaje.

### Alcance
Autenticación, identificador de usuario, herramientas expuestas por el MCP y
reglas de uso. La conexión se hace desde la herramienta del usuario (su Muse);
la app guía el proceso paso a paso.

### Requisitos funcionales
- RF-04.1 Cada usuario tiene un **identificador único** y una **credencial de
  acceso personal y revocable** para el MCP; la app genera y muestra el par
  (identificador + credencial) y permite regenerarlo (lo anterior deja de
  funcionar).
- RF-04.2 El MCP valida la credencial en cada llamada y resuelve el usuario
  únicamente desde esa credencial: ningún parámetro de la llamada puede pedir
  datos de otro usuario.
- RF-04.3 Herramientas mínimas del MCP para usuarios:
  - `mi_contexto`: devuelve la vista de contexto del usuario (SPEC-03).
  - `mi_ruta`: devuelve su nivel, mundo actual, siguiente paso y skills en
    curso (SPEC-08).
  - `mi_siguiente_paso`: devuelve la acción concreta recomendada ahora, con el
    porqué en una línea.
  - `registrar_avance`: el Muse del usuario reporta una tarea delegada o un
    caso de uso aplicado, para actualizar grafo y ruta.
  - `mis_casos_de_uso`: devuelve sus 4 casos de uso recomendados y el estado de
    cada uno (SPEC-09).
  - `subir_conocimiento`: permite enviar una pieza nueva a su bóveda desde la
    conversación (SPEC-02).
- RF-04.4 Toda respuesta del MCP trae fecha de generación y nivel de frescura
  del contexto, para que el Muse del usuario sepa si trabaja con datos del
  momento o con el último estado conocido.
- RF-04.5 La app incluye una guía de conexión paso a paso (dónde pegar la
  dirección del MCP, dónde poner la credencial, cómo probar que funcionó) y una
  comprobación automática dentro de la app: "tu Muse está conectado".
- RF-04.6 Las llamadas quedan registradas (usuario, herramienta, fecha,
  resultado) para auditoría y para medir uso; el contenido de la bóveda no se
  expone en los registros más allá de lo necesario (SPEC-13).

### Datos/entidades
- `CredencialMCP` (id, usuario_id, identificador público, secreto cifrado,
  estado: activa/revocada, fecha de creación, último uso).
- `LlamadaMCP` (id, usuario_id, herramienta, fecha, resultado, duración).

### Integraciones
- Grafo de contexto (SPEC-03) y gamificación (SPEC-08) como fuentes.
- Hermes: el MCP vive en el mismo entorno servidor que Hermes y comparte su
  control de acceso.
- App: guía de conexión y estado de conexión.

### Criterios de aceptación
- Con una credencial válida, `mi_contexto` devuelve solo el contexto del dueño
  de la credencial; con una credencial de otro usuario, es imposible obtenerlo.
- Al revocar la credencial desde la app, la siguiente llamada con ella falla.
- Un usuario sin conocimientos técnicos completa la conexión siguiendo la guía
  de la app.

### Dependencias
- SPEC-01 (arquitectura), SPEC-03 (grafo), SPEC-08 (ruta), SPEC-13 (seguridad).

---

## SPEC-05 — Diagnóstico de nivel

### Propósito
Ubicar a cada usuario en su nivel de uso real de la IA y de delegación, a partir
de evidencia (su entrevista, sus redes con autorización y su contexto), para que
su ruta empiece donde él está y no en un temario genérico.

### Alcance
El diagnóstico inicial al entrar y los re-diagnósticos cuando el usuario sube de
nivel. Los niveles son los de SPEC-08; esta spec define cómo se asignan.

### Niveles (propuestos)
- **Explorador**: usa la IA para preguntar y redactar; todavía hace casi todo a
  mano.
- **Operador**: ya usa la IA en tareas concretas de su semana con plantillas y
  pasos definidos.
- **Delegador**: tiene casos de uso corriendo con agentes y sistemas; supervisa
  resultados en vez de ejecutar todo.
- **Orquestador**: coordina varios agentes y skills como un sistema; diseña
  flujos y crea skills propias.

### Requisitos funcionales
- RF-05.1 El diagnóstico combina tres fuentes: (a) la entrevista del agente
  guía, (b) el análisis de las redes sociales del usuario **solo con su
  autorización explícita por red**, y (c) el conocimiento inicial de su bóveda.
- RF-05.2 El análisis de redes busca evidencia de: qué hace y qué ofrece, a
  quién le habla, qué tan digital es su operación y qué tareas repetitivas se
  asoman. No juzga contenido personal ajeno a su trabajo.
- RF-05.3 El resultado del diagnóstico incluye: nivel asignado, la evidencia que
  lo sostiene (en lenguaje simple), sus 3 fortalezas (superpoderes) y sus 3
  fricciones (debilidades) principales, y el mundo de arranque de su ruta.
- RF-05.4 El usuario puede no estar de acuerdo: puede pedir revisión, y el guía
  ajusta con él; el nivel revisado queda registrado con su motivo.
- RF-05.5 El diagnóstico se repite de forma ligera cada vez que el usuario
  completa un mundo: si la evidencia muestra que ya opera en el siguiente
  nivel, sube; el historial de niveles queda guardado.
- RF-05.6 Sin autorización de redes, el diagnóstico funciona igual con la
  entrevista y la bóveda; la app lo dice con claridad y no bloquea el avance.

### Datos/entidades
- `Diagnostico` (id, usuario_id, fecha, tipo: inicial/revisión/por mundo,
  nivel resultante, evidencia resumida, fuentes usadas, estado).
- `HallazgoDiagnostico` (diagnóstico, tipo: superpoder/debilidad, descripción,
  fuente).

### Integraciones
- Agente guía (SPEC-06) para la entrevista.
- Conectores de redes sociales del usuario (autorización por red, SPEC-13).
- Grafo (SPEC-03): el diagnóstico siembra nodos del pilar.
- Gamificación (SPEC-08) y casos de uso (SPEC-09) consumen el resultado.

### Criterios de aceptación
- El diagnóstico inicial se completa en una sola sesión guiada.
- Cada nivel asignado puede explicarse con su evidencia en la app, sin tecnicismos.
- Sin ninguna red autorizada, el diagnóstico se emite igual (con la marca de
  "basado en entrevista").

### Dependencias
- SPEC-03 (grafo), SPEC-06 (guía), SPEC-08 (niveles), SPEC-13 (consentimiento).

---

## SPEC-06 — Agente guía "cuéntame tu proyecto"

### Propósito
Un agente empático que recibe al usuario, lo entrevista con preguntas y
motivación, aterriza su proyecto y extrae lo que el sistema necesita para
diagnosticarlo y armar su ruta: propósito, superpoderes, debilidades, templates,
integraciones y casos de uso candidatos.

### Alcance
La conversación de bienvenida y las sesiones de seguimiento del guía dentro de
la app. El guía conversa; no ejecuta las tareas del usuario (eso lo delega el
usuario con su Muse y la colmena apoya según SPEC-14).

### Requisitos funcionales
- RF-06.1 La primera sesión abre con la invitación literal del concepto:
  "cuéntame tu proyecto". El guía pregunta de una en una, en lenguaje simple, y
  adapta el orden según las respuestas.
- RF-06.2 Guion de extracción (cubrir, sin interrogatorio): qué hace y para
  quién; su propósito, visión o meta; qué se le da muy bien (superpoderes); qué
  le cuesta o le quita tiempo (debilidades); cómo es su semana típica y qué
  tareas se repiten; qué herramientas ya usa; qué le gustaría dejar de hacer.
- RF-06.3 El guía motiva con base en lo que el usuario ya hace bien: refleja sus
  superpoderes, nombra avances y conecta cada respuesta con el siguiente paso
  ("con esto que me cuentas, tu primer caso de uso podría ser…").
- RF-06.4 Cada respuesta relevante se guarda como nodo del grafo (con fuente
  "entrevista") y, si el usuario quiere, como pieza de su bóveda; el usuario
  puede ver y corregir lo que el guía entendió antes de cerrar la sesión.
- RF-06.5 Al cerrar la primera sesión, el guía entrega: resumen del proyecto en
  sus palabras, superpoderes y debilidades detectados, y la antesala del
  diagnóstico ("con esto, Hermes detecta tu nivel").
- RF-06.6 En sesiones posteriores el guía retoma donde iba: pregunta por los
  objetivos y prioridades del momento, resuelve conflictos del grafo (SPEC-03)
  y sugiere qué conocimiento subir para fortalecer la bóveda.
- RF-06.7 El tono es cálido, directo y sin humo: nada de promesas de resultados;
  celebra delegaciones reales y aprendizaje aplicado, no rachas vacías.

### Datos/entidades
- `SesionGuia` (id, usuario_id, fecha, tipo: bienvenida/seguimiento, estado).
- `RespuestaEntrevista` (sesión, tema del guion, contenido, nodo del grafo
  generado).
- `ResumenProyecto` (texto validado por el usuario, versión, fecha).

### Integraciones
- Grafo (SPEC-03) y bóveda (SPEC-02) como destino de lo extraído.
- Diagnóstico (SPEC-05): el guía entrega la materia prima.
- Podcast (SPEC-10): el guía es la voz conceptual del podcast (pregunta
  objetivos y prioridades).

### Criterios de aceptación
- Un usuario nuevo termina la bienvenida con su resumen de proyecto validado y
  sus superpoderes/debilidades visibles en la app.
- Ninguna respuesta de la entrevista se pierde: todo queda en grafo o bóveda.
- El usuario puede corregir lo entendido antes de que se use para el diagnóstico.

### Dependencias
- SPEC-02 (bóveda), SPEC-03 (grafo), SPEC-05 (diagnóstico).

---

## SPEC-07 — Motor de skills por nicho (tropicalización)

### Propósito
Que las skills que el usuario gana y usa no sean genéricas: se adaptan a su
nicho ("tropicalizar" los agentes) y se crean skills nuevas desde su propia
experiencia, manteniendo fijo el pilar de contexto.

### Alcance
Catálogo base de skills, adaptación por nicho, creación de skills desde la
experiencia del usuario y su instalación en su ruta y en su Muse vía MCP.

### Conceptos
- **Skill**: una capacidad empaquetada (instrucciones + pasos + criterios de
  calidad) que el usuario o su Muse pueden ejecutar; ej.: "resumen diario de
  correos", "responder mensajes frecuentes", "cotizar en minutos".
- **Tropicalización**: tomar una skill base y ajustarla al nicho, vocabulario,
  herramientas y casos del usuario, usando su grafo como fuente.
- **Skill desde la experiencia**: cuando el usuario resuelve algo bien (con o sin
  ayuda), el sistema le propone convertir ese procedimiento en su skill propia.

### Requisitos funcionales
- RF-07.1 Existe un catálogo base de skills por mundo y nivel (SPEC-08), cada
  una con: nombre, para qué sirve, qué necesita (accesos/datos), pasos y cómo se
  ve un buen resultado.
- RF-07.2 Al asignarse una skill a un usuario, el motor la tropicaliza: la
  reescribe con su nicho, sus herramientas y ejemplos de su grafo. La versión
  tropicalizada es la que ve el usuario y la que entrega el MCP.
- RF-07.3 El usuario puede proponer skills desde su experiencia ("esto lo hago
  así"); el guía lo ayuda a documentarla y queda como skill propia en su
  catálogo personal, reutilizable por su Muse.
- RF-07.4 Las skills propias del usuario son suyas: no se comparten con otros
  usuarios sin su autorización expresa (SPEC-13). La colmena puede proponer al
  catálogo base skills anonimizadas y generalizadas solo con aprobación de
  Roger/Chris (SPEC-14).
- RF-07.5 Cada skill instalada registra su uso: veces ejecutada, última vez y
  resultado percibido por el usuario; eso alimenta el avance de nivel (SPEC-08)
  y las recomendaciones (SPEC-09).
- RF-07.6 Si una skill deja de servir (cambió la herramienta del usuario o su
  proceso), el usuario puede retirarla o pedir su ajuste; la ruta se recalcula.

### Datos/entidades
- `Skill` (id, nombre, descripción, mundo, nivel mínimo, versión base).
- `SkillTropicalizada` (id, skill_id, usuario_id, nicho, ajustes aplicados,
  contenido final, origen: catálogo/experiencia del usuario).
- `UsoSkill` (skill_tropicalizada_id, fecha, resultado, nota del usuario).

### Integraciones
- Grafo (SPEC-03) como fuente de tropicalización.
- Gamificación (SPEC-08): las skills son la moneda de avance.
- MCP (SPEC-04): entrega las skills tropicalizadas al Muse del usuario.
- Agente guía (SPEC-06): ayuda a crear skills desde la experiencia.

### Criterios de aceptación
- Dos usuarios de nichos distintos con la misma skill base ven versiones
  visiblemente distintas y pertinentes a su trabajo.
- Un usuario crea una skill desde su experiencia y su Muse puede ejecutarla
  vía MCP sin pasos manuales extra.
- Ninguna skill de un usuario aparece en la cuenta de otro.

### Dependencias
- SPEC-03 (grafo), SPEC-04 (MCP), SPEC-08 (mundos y niveles), SPEC-13 (propiedad
  y consentimiento).

---

## SPEC-08 — Gamificación: mundos, roadmap, niveles y logros

### Propósito
Convertir la ruta de aprendizaje en un juego con propósito: mundos por área, un
itinerario visible, niveles que se suben delegando trabajo real y logros que
reconocen avance verdadero.

### Alcance
Mapa de mundos, estructura de la ruta, reglas de niveles y logros, y la pantalla
de progreso. Los contenidos de cada mundo los alimentan las skills (SPEC-07) y
los casos de uso (SPEC-09).

### Mundos por área (estructura base)
Cada mundo es un área de su trabajo donde la IA puede operar. La lista base:
- **Mundo Comunicación**: correos, mensajes, redes sociales, atención a clientes.
- **Mundo Operación**: agenda, tareas, seguimiento, recordatorios, reportes.
- **Mundo Ventas**: prospección, cotizaciones, seguimiento comercial, CRM.
- **Mundo Contenido**: publicaciones, copies, guiones, diseño asistido.
- **Mundo Datos**: hojas de cálculo, resúmenes, análisis, tableros.
- **Mundo Delegación**: casos de uso corriendo solos, supervisión y sistemas
  (el mundo donde se consolida el nivel Delegador y se abre Orquestador).

Los mundos se activan según el nicho y el grafo del usuario: no todos ven los
mismos mundos primero, pero la estructura del juego es la misma para todos.

### Requisitos funcionales
- RF-08.1 Cada usuario tiene un **roadmap** visible en la app: su nivel actual,
  su mundo actual, los mundos completados y los siguientes, con el siguiente
  paso siempre destacado.
- RF-08.2 Cada mundo se compone de **misiones**: acciones reales y acotadas
  sobre su propio trabajo (ej.: "deja corriendo tu resumen diario de correos"),
  cada una con skill asociada, pasos y criterio de "hecha".
- RF-08.3 Una misión se marca hecha solo con evidencia: la registra el usuario,
  la reporta su Muse vía MCP (`registrar_avance`) o la verifica un caso de uso
  activo; la app muestra qué evidencia la respalda.
- RF-08.4 **Niveles**: Explorador, Operador, Delegador, Orquestador (SPEC-05).
  Se sube de nivel completando los mundos y misiones definidos para ese salto y
  con un re-diagnóstico ligero que lo confirme; bajar de nivel no existe: el
  progreso no se quita.
- RF-08.5 **Logros**: reconocimientos por hitos con sentido (primera delegación,
  primera skill propia, una semana con el resumen diario activo, primer mundo
  completado). Los logros se muestran en su perfil dentro de la app; no hay
  castigos ni rachas que se pierdan por no entrar.
- RF-08.6 El aprendizaje es en tiempo real y sobre problemas reales: el juego no
  usa ejercicios ficticios si el usuario tiene trabajo real pendiente que sirva
  como misión.
- RF-08.7 La ruta se recalcula cuando cambia el grafo (nueva meta, nuevo nicho,
  skill retirada): el roadmap siempre refleja su situación actual, conservando
  lo ya ganado.

### Datos/entidades
- `Mundo` (id, nombre, área, descripción, orden base).
- `Mision` (id, mundo_id, nivel, título, skill_id, criterio de evidencia).
- `RutaUsuario` (usuario_id, nivel actual, mundo actual, estado por mundo).
- `ProgresoMision` (usuario_id, misión, estado, evidencia, fecha).
- `Logro` (id, nombre, descripción, condición) y `LogroUsuario` (usuario,
  logro, fecha).

### Integraciones
- Diagnóstico (SPEC-05) para nivel inicial y re-diagnósticos.
- Skills (SPEC-07) como contenido de las misiones.
- MCP (SPEC-04): `mi_ruta` y `registrar_avance`.
- Podcast (SPEC-10): narra el avance y el siguiente paso de la ruta.

### Criterios de aceptación
- El usuario siempre puede responder, viendo su app: "¿en qué nivel estoy, en
  qué mundo voy y cuál es mi siguiente paso?".
- Ninguna misión se completa sin evidencia registrada.
- Completar un mundo dispara el re-diagnóstico ligero y, si aplica, la subida
  de nivel con su celebración en la app.

### Dependencias
- SPEC-05 (niveles), SPEC-07 (skills), SPEC-09 (casos de uso como misiones
  avanzadas), SPEC-03 (grafo para recalcular la ruta).

---

## SPEC-09 — Casos de uso y plantillas: biblioteca y recomendación de 4

### Propósito
La cereza del taller y de la app: cuando Hermes ya tiene el contexto del
usuario y detecta su nivel, le muestra **4 casos de uso o plantillas** que puede
implementar ya en su día a día, elegidos según sus necesidades — no un catálogo
genérico.

### Alcance
La biblioteca de casos de uso/plantillas, el motor que elige los 4 de cada
usuario, su activación guiada y su seguimiento.

### Ejemplos de casos de uso (biblioteca base, enunciativos)
- Resumen diario de correos y redes sociales (qué llegó, qué urge, qué puede
  esperar).
- Respuestas asistidas a mensajes frecuentes de clientes.
- Agenda del día con prioridades y recordatorios.
- Cotización o propuesta a partir de una plantilla y los datos del cliente.
- Reporte semanal de su operación o de sus ventas.
- Contenido de la semana para sus redes a partir de sus temas.
- Seguimiento de prospectos que quedaron sin respuesta.
- Minuta y pendientes después de cada reunión.

### Requisitos funcionales
- RF-09.1 Cada caso de uso de la biblioteca trae: nombre, problema que resuelve,
  qué necesita (accesos, datos, herramientas), pasos de activación, skill
  asociada, mundo y nivel mínimo, y cómo se ve funcionando.
- RF-09.2 El motor de recomendación elige exactamente 4 para cada usuario al
  cerrar su diagnóstico, cruzando: sus debilidades y tareas repetitivas (grafo),
  su nivel, su nicho y lo que su Muse puede ejecutar con los accesos que el
  usuario autorizó.
- RF-09.3 Cada recomendación se presenta con el porqué en una línea ("porque
  dijiste que los correos te comen la mañana") y con el beneficio esperado en su
  tiempo, sin prometer cifras.
- RF-09.4 El usuario puede aceptar, posponer o rechazar cada uno; si rechaza,
  el motor ofrece un reemplazo y aprende la preferencia en su grafo.
- RF-09.5 Activar un caso de uso es guiado paso a paso (en la app y con su
  Muse vía MCP) y termina en una primera ejecución real verificable; al
  activarse, se convierte en misión avanzada de su mundo (SPEC-08).
- RF-09.6 Los 4 casos se revisan cuando el usuario sube de nivel o cambia su
  contexto: la app le propone la siguiente tanda, conservando los que ya corren.
- RF-09.7 El resumen diario (correos/redes) es el caso insignia: debe estar
  disponible como recomendación prioritaria para todo usuario cuyo dolor sea la
  bandeja de entrada, y su salida alimenta el podcast (SPEC-10).

### Datos/entidades
- `CasoDeUso` (id, nombre, problema, requisitos, pasos, skill_id, mundo, nivel
  mínimo).
- `Plantilla` (id, caso_id, contenido base, variables por nicho).
- `Recomendacion` (id, usuario_id, caso_id, motivo, fecha, estado:
  ofrecida/aceptada/pospuesta/rechazada/activa).
- `ActivacionCaso` (recomendación, pasos completados, primera ejecución, estado).

### Integraciones
- Grafo (SPEC-03) y diagnóstico (SPEC-05) para elegir los 4.
- Skills (SPEC-07): cada caso usa o crea su skill tropicalizada.
- MCP (SPEC-04): `mis_casos_de_uso` y la activación con su Muse.
- Gamificación (SPEC-08) y podcast (SPEC-10).

### Criterios de aceptación
- Dos usuarios con grafos distintos reciben 4 casos distintos y justificables.
- Cada recomendación muestra su motivo sin tecnicismos.
- Un caso aceptado llega a su primera ejecución real dentro de la misma sesión
  guiada del taller (SPEC-11) o de la app.

### Dependencias
- SPEC-03 (grafo), SPEC-05 (diagnóstico), SPEC-07 (skills), SPEC-08
  (gamificación), SPEC-11 (su estreno en el taller).

---

## SPEC-10 — Podcast personal del usuario

### Propósito
Cada usuario recibe su propio podcast: un resumen hablado de su mañana, su
tarde y su noche que lo motiva, le muestra su ruta óptima y lo ayuda a
repriorizar — preguntándole sus objetivos, metas y prioridades, y ordenando sus
tareas y delegaciones con métodos probados de productividad.

### Alcance
Generación de los episodios (guion y audio), su contenido por franja, la
captación de respuestas del usuario y cómo esas respuestas ajustan su ruta y
sus delegaciones. No define las voces concretas (decisión de producción
aparte), sí el formato y el contenido.

### Las tres franjas
- **Mañana — "Tu ruta de hoy"**: cómo amaneció su mundo (correos, mensajes,
  agenda), la ruta óptima sugerida para el día, la pregunta del día sobre
  objetivos y prioridades, y el foco: qué hacer él y qué delegar.
- **Tarde — "Cómo va tu día"**: avance contra la ruta, lo que se movió, lo que
  se atoró, y el reajuste propuesto para cerrar el día.
- **Noche — "Cierre y mañana"**: lo logrado (con reconocimiento), lo que queda
  vivo, la preparación de mañana y una pregunta breve para ajustar prioridades.

### Requisitos funcionales
- RF-10.1 El podcast se genera desde el grafo y la actividad real del usuario
  (su resumen diario de correos/redes si el caso está activo, su agenda de
  tareas, su ruta y su avance); si un dato no existe, el guion no lo inventa:
  lo pregunta o lo omite.
- RF-10.2 Cada episodio incluye motivación con fundamento: nombra un avance real
  del usuario y su siguiente paso concreto de la ruta (SPEC-08).
- RF-10.3 Cada episodio **pregunta** (sobre todo el de la mañana): objetivos,
  metas o prioridades del día; el usuario responde en la app (texto o voz) y su
  respuesta actualiza el grafo y reprioriza sus tareas antes del episodio
  siguiente.
- RF-10.4 La repriorización aplica, de forma visible y explicada en simple, los
  marcos que Roger definió:
  - **Matriz de Eisenhower**: urgente/importante para ordenar qué va primero y
    qué se delega.
  - **Pareto (80/20)**: detectar las pocas tareas que producen la mayoría del
    resultado y protegerlas.
  - **Time boxing**: asignar bloques de tiempo concretos a lo importante.
  - **Pomodoro**: sugerir bloques de enfoque con descansos para las tareas que
    él ejecuta.
  - **Design thinking**: cuando un problema se repite, el podcast lo plantea
    como reto a rediseñar (empatizar, definir, idear) y lo convierte en
    candidato a caso de uso o skill nueva.
- RF-10.5 El resultado de la repriorización es práctico: una lista corta del día
  con tres columnas — **haces tú**, **delegas a tu Muse/agentes**, **puede
  esperar** — que queda registrada y alimenta la ruta y el siguiente episodio.
- RF-10.6 El usuario configura: qué franjas quiere (mañana/tarde/noche), a qué
  hora, y puede pausar el podcast cuando quiera; los episodios quedan en su app
  para oírlos cuando sea.
- RF-10.7 El podcast es privado por usuario: se genera desde su grafo, se guarda
  en su espacio y nadie más puede escucharlo (SPEC-13).

### Datos/entidades
- `EpisodioPodcast` (id, usuario_id, franja, fecha, guion, audio, estado,
  fuentes usadas).
- `RespuestaPodcast` (episodio, pregunta, respuesta del usuario, fecha,
  nodos del grafo actualizados).
- `PriorizacionDiaria` (usuario, fecha, tareas en: haces tú/delegas/espera,
  marcos aplicados, origen: episodio/respuesta).

### Integraciones
- Grafo (SPEC-03) y ruta (SPEC-08) como fuentes y destino.
- Caso de uso de resumen diario (SPEC-09) como insumo principal.
- Pipeline de producción de audio (guion + síntesis de voz) del entorno
  AgenticOS.
- App: reproductor, respuestas y configuración de franjas.

### Criterios de aceptación
- Un episodio de mañana contiene: resumen real, ruta sugerida, la pregunta de
  prioridades y la lista haces tú/delegas/espera — sin ningún dato inventado.
- La respuesta del usuario a la pregunta se refleja en la priorización del
  episodio siguiente.
- Con el caso de resumen diario inactivo, el podcast se genera igual (con las
  fuentes disponibles) y dice qué le falta para ser mejor.

### Dependencias
- SPEC-03 (grafo), SPEC-08 (ruta), SPEC-09 (resumen diario), SPEC-13
  (privacidad del audio y de los datos).

---

## SPEC-11 — Dinámica del taller piloto

### Propósito
El taller piloto es la puerta de entrada a la app: en una sola sesión en vivo,
el participante vive la experiencia completa en miniatura — conecta, se
diagnostica, recibe sus 4 casos de uso y su primer podcast — y sale con su
cuenta creada y su ruta empezada.

### Alcance
La dinámica paso a paso del taller (presencial o en línea), lo que hace el
participante, lo que hace el sistema y lo que se llevan al final. La fecha, la
sede y el cupo del piloto los define Roger aparte; esta spec no los fija.

### La dinámica (momentos)
1. **Bienvenida y promesa simple**: "De preguntarle a la IA a ponerla a
   trabajar". Se explica el juego: cada quien sale con su nivel, su ruta y su
   primer caso de uso corriendo.
2. **Conexión con su Muse**: cada participante, guiado paso a paso, trabaja
   con su propio Muse durante todo el taller (es su herramienta, no una demo
   del presentador).
3. **Conexión a sus redes sociales**: con su autorización, su Muse se conecta
   a sus redes para el análisis. Se explica antes qué se lee, para qué y que
   puede negarse y seguir con la entrevista.
4. **Análisis y entrevista**: el agente guía hace su parte ("cuéntame tu
   proyecto") apoyado por el análisis de redes; el participante ve cómo se va
   formando su contexto.
5. **Conexión al MCP de AgenticOS**: el participante conecta su Muse al MCP
   con su identificador (SPEC-04) y comprueba que su Muse ya "lo conoce":
   pide su contexto y su ruta en vivo.
6. **El diagnóstico**: Hermes detecta su nivel (Explorador, Operador,
   Delegador u Orquestador) y se lo muestra con su evidencia en simple.
7. **La cereza — sus 4 casos de uso**: con su contexto cargado y su nivel
   detectado, Hermes le muestra 4 casos de uso o plantillas para su día a día
   según sus necesidades (SPEC-09); elige al menos uno y lo activa ahí mismo
   (el resumen diario de correos y redes es el favorito).
8. **Su primer podcast**: se le genera o agenda su primer episodio personal
   (SPEC-10) con su ruta óptima, y se le muestra cómo el podcast le preguntará
   sus objetivos para repriorizar y delegar.
9. **Cierre y siguiente nivel**: cada quien ve su roadmap, su mundo de arranque
   y su siguiente misión; se explica cómo seguir en la app y en la comunidad.

### Requisitos funcionales
- RF-11.1 La dinámica completa cabe en una sesión de taller y cada paso tiene
  su instrucción en pantalla o en la guía del facilitador, sin pasos "técnicos"
  sin acompañamiento.
- RF-11.2 Al terminar, cada participante tiene: cuenta creada, bóveda iniciada,
  grafo inicial, diagnóstico con nivel, Muse conectado al MCP, al menos un
  caso de uso activo y su primer episodio de podcast generado o agendado.
- RF-11.3 Existe un plan B para cada conexión (si una red no autoriza o el MCP
  tarda): el participante sigue por la vía de la entrevista y no se queda fuera
  de la dinámica.
- RF-11.4 El taller no usa datos de ejemplo de otra persona: todo lo que cada
  participante ve es suyo.
- RF-11.5 Al cierre se recoge retroalimentación corta (qué le sirvió, qué no se
  entendió, qué caso de uso le faltó) que alimenta a la colmena (SPEC-14).

### Datos/entidades
- `SesionTaller` (id, edición del taller, facilitador, estado).
- `ParticipanteTaller` (sesión, usuario_id, pasos completados, caso activado,
  retroalimentación).

### Integraciones
- Todas las de la app: guía (SPEC-06), diagnóstico (SPEC-05), MCP (SPEC-04),
  casos de uso (SPEC-09) y podcast (SPEC-10).
- Comunidad de AgenticOS como continuidad posterior al taller.

### Criterios de aceptación
- Un participante sin experiencia técnica completa los 9 momentos con la guía.
- Ningún participante ve datos de otro en ningún momento.
- La lista de RF-11.2 se cumple para cada participante que termina la sesión.

### Dependencias
- SPEC-04, SPEC-05, SPEC-06, SPEC-09, SPEC-10 funcionando en su versión del
  piloto (ver el documento de SPECs del MVP).

---

## SPEC-12 — Monetización (cómo cobrar)

### Propósito
Dejar definidos los modelos de cobro posibles para el taller piloto y para la
app, sin cerrar todavía la decisión: Roger define el modelo (y los precios) en
una decisión aparte. **Esta spec no fija precios.**

### Alcance
Modelos candidatos, qué se cobra en cada uno y qué debe poder hacer el sistema
para cobrar. No incluye montos, monedas ni pasarela elegida.

### Modelos candidatos (a decidir, pueden combinarse)
- **M1 — Taller como producto**: se cobra la entrada al taller piloto y a
  ediciones siguientes; la app arranca como parte de la experiencia.
- **M2 — Suscripción a la app**: acceso continuo a la app, el MCP, la ruta y el
  podcast con un pago recurrente.
- **M3 — Freemium con niveles**: entrada gratuita (diagnóstico, primer mundo) y
  pago para desbloquear mundos, casos de uso avanzados o el podcast completo.
- **M4 — Comunidad + app**: la app se incluye dentro de la membresía de la
  comunidad de AgenticOS (p. ej. en Skool) y el cobro vive ahí.
- **M5 — Por implementación**: cobro por activar casos de uso o skills a la
  medida para un negocio, encima de la suscripción.

### Requisitos funcionales
- RF-12.1 El sistema debe poder registrar el **derecho de acceso** de cada
  usuario según el modelo elegido: qué tiene activo (taller, app, podcast,
  mundos) y hasta cuándo.
- RF-12.2 Si el modelo incluye niveles de pago, la app muestra con claridad qué
  está incluido y qué se desbloquea al pagar, sin bloquear lo ya ganado (su
  bóveda, su grafo y su progreso nunca se pierden por falta de pago; se pausa
  lo premium, no su información).
- RF-12.3 El cobro se hace con una pasarela externa; la app solo guarda la
  referencia del pago y el estado, nunca datos de tarjeta.
- RF-12.4 Debe existir un modo de cortesía/equipo para cuentas de prueba,
  facilitadores y socios, sin pasar por la pasarela.
- RF-12.5 La decisión de modelo y precios queda registrada como documento
  aparte; cambiar de modelo no debe obligar a reconstruir la app (los derechos
  de acceso son configuración, no código).

### Datos/entidades
- `DerechoAcceso` (usuario_id, alcance: taller/app/podcast/mundos, origen:
  pago/comunidad/cortesía, vigencia, estado).
- `ReferenciaPago` (usuario_id, pasarela, referencia externa, estado, fecha).

### Integraciones
- Pasarela de pago por definir.
- Comunidad (si aplica el modelo M4): validación de membresía activa.
- App: pantallas de acceso y de desbloqueo.

### Criterios de aceptación
- Con cualquier modelo de M1 a M5, el acceso de un usuario puede activarse,
  pausarse y reactivarse sin tocar su bóveda ni su progreso.
- La app nunca almacena datos de tarjeta.

### Dependencias
- Decisión de Roger sobre modelo y precios (fuera de esta spec).
- SPEC-13 (seguridad de pagos y datos).

---

## SPEC-13 — Privacidad y seguridad

### Propósito
Proteger lo más sensible del producto: el conocimiento de cada usuario, el
análisis de sus redes y su podcast. La confianza es parte de la oferta.

### Alcance
Consentimiento, aislamiento entre usuarios, credenciales, registros, borrado y
uso de datos por parte de la colmena.

### Requisitos funcionales
- RF-13.1 **Consentimiento por fuente**: cada conexión (cada red social, el
  correo, la subida de documentos) se autoriza por separado, con explicación en
  simple de qué se lee y para qué. Sin autorización, esa fuente no se toca.
- RF-13.2 **Aislamiento total**: bóveda, grafo, diagnóstico, ruta, casos y
  podcast de un usuario son inaccesibles para cualquier otro usuario, en la app,
  en el MCP y en los procesos internos.
- RF-13.3 **Credenciales**: la credencial del MCP es personal, se guarda
  cifrada, se puede revocar y regenerar desde la app (SPEC-04); nunca se pide
  al usuario que la pegue en chats o formularios externos.
- RF-13.4 **Datos de redes**: el análisis guarda hallazgos (SPEC-05), no copias
  masivas del contenido; el usuario puede desconectar una red y pedir el
  borrado de sus hallazgos.
- RF-13.5 **Borrado real**: el usuario puede borrar piezas de su bóveda, su
  grafo completo o su cuenta; el borrado se ejecuta también en respaldos en el
  ciclo definido y queda registrado.
- RF-13.6 **Acceso de la colmena**: cuando un agente de Hermes trabaja sobre el
  grafo de un usuario (generar su podcast, tropicalizar una skill), lo hace en
  nombre de ese usuario, con el mínimo contexto necesario y con registro de
  auditoría (qué agente, qué hizo, cuándo).
- RF-13.7 **Nada de entrenamiento cruzado**: el conocimiento de un usuario no se
  usa para mejorar respuestas de otro. Las mejoras del catálogo base (SPEC-07)
  solo salen de patrones anonimizados y aprobados por Roger/Chris.
- RF-13.8 **Aviso de privacidad**: la app presenta un aviso claro, en español
  simple, con los datos del responsable (los aporta Roger como decisión aparte,
  ver SPEC-12 de decisiones abiertas en el análisis de la colmena) y los
  derechos del usuario sobre sus datos (acceso, corrección, borrado).
- RF-13.9 **Seguridad básica de plataforma**: cifrado en tránsito para app y
  MCP, sesiones con expiración, y registro de accesos sospechosos (credenciales
  inválidas repetidas) con alerta al equipo (SPEC-14).

### Datos/entidades
- `Consentimiento` (usuario_id, fuente, alcance, fecha, estado:
  otorgado/revocado).
- `RegistroAuditoria` (usuario afectado, actor: usuario/agente/sistema, acción,
  fecha).
- `SolicitudBorrado` (usuario, alcance, fecha, estado, fecha de ejecución).

### Integraciones
- MCP (SPEC-04): validación y registro de llamadas.
- Hermes: control de acceso de agentes por usuario.
- App: pantallas de consentimiento, privacidad y borrado.

### Criterios de aceptación
- Prueba de aislamiento: con dos usuarios de prueba, ninguna vía (app, MCP,
  procesos) cruza datos entre ellos.
- Revocar un consentimiento detiene el uso de esa fuente desde ese momento.
- El borrado de cuenta elimina bóveda, grafo y audios del usuario y lo confirma.

### Dependencias
- Todas las specs que tocan datos (SPEC-02 a SPEC-10).

---

## SPEC-14 — Operación con la colmena Hermes

### Propósito
Definir qué parte de la app construye, opera y mantiene cada escuadrón de la
colmena Hermes, para que la app full tenga dueños claros desde el día uno.

### Alcance
Responsabilidades de los escuadrones y agentes externos sobre la app. La
jerarquía y los protocolos internos de la colmena ya existen (orquestador →
líderes de escuadrón → especialistas, con escalación a Roger cuando falta algo);
esta spec solo asigna la app dentro de ese orden.

### Asignación por escuadrón
- **Squad Dev — construye la app.** Es el dueño técnico: app, MCP para usuarios,
  bóveda, grafo, motor de skills, pipeline del podcast y la infraestructura en
  el VPS. Recibe las specs (este documento) como su fuente de trabajo y entrega
  por módulos con evidencia.
- **Squad PM — ordena el proyecto.** Prioriza módulos, mantiene el roadmap de
  construcción, da seguimiento a bloqueos y escala a Roger lo que necesite su
  decisión (como el modelo de cobro, SPEC-12).
- **Squad Copy — la voz del producto.** Textos de la app, guion del agente guía,
  guiones base del podcast, mensajes de niveles y logros; todo en el tono de
  AgenticOS: simple, directo, sin humo.
- **Squad Ops — la operación diaria.** Monitoreo de la app y del MCP, respaldos,
  altas del taller, soporte de primer nivel y el registro de incidentes.
- **Squad Ventas — el taller y la conversión.** La dinámica comercial del taller
  piloto (SPEC-11), el seguimiento a participantes y la ruta hacia la comunidad
  o la suscripción, según el modelo que se decida (SPEC-12).
- **Squad Ads — la captación.** Campañas para llenar el taller y dar a conocer
  la app, usando como insumo los casos de uso y niveles reales (sin prometer lo
  que la app no hace).
- **Auditor-colmena (externo) — verifica.** Audita que lo construido cumpla las
  specs y, sobre todo, el aislamiento y la privacidad (SPEC-13) antes de que un
  módulo se dé por listo.
- **Tracker-colmena (externo) — el mapa vivo.** Mantiene el estado del proyecto:
  módulos, avances, bloqueos y la cuota de servicios compartidos, como ya hace
  con el resto de la operación.
- **Facilitador-colmena (externo) — consigue lo que falta.** Información,
  accesos o decisiones que un escuadrón no tenga; escala a Roger solo lo que
  nadie más puede resolver.

### Requisitos funcionales
- RF-14.1 Cada módulo (SPEC-01 a SPEC-13) tiene un escuadrón dueño registrado;
  Dev construye, Auditor verifica, PM da seguimiento: ningún módulo se cierra
  sin evidencia revisada por el orquestador.
- RF-14.2 El trabajo sobre la app sigue el mismo flujo que el resto de la
  colmena: tareas con responsable, estados compartidos y escalación cuando
  falta skill, acceso o contexto.
- RF-14.3 El squad Dev **incluye el nuevo equipo de ingeniería de software** que
  Roger está armando en Hermes: cuando ese equipo exista, la construcción de la
  app pasa a ser su responsabilidad directa bajo la misma jerarquía (líder Dev →
  orquestador), sin cambiar las interfaces de esta spec.
- RF-14.4 La operación con usuarios reales respeta SPEC-13: ningún escuadrón
  accede a bóvedas o grafos de usuarios fuera de lo que su tarea requiere y con
  registro de auditoría.
- RF-14.5 Las decisiones que son de Roger (precios, modelo de cobro, voces del
  podcast, fechas del taller) se escalan como paquetes de decisión, no se
  asumen.

### Datos/entidades
- `AsignacionModulo` (spec/módulo, escuadrón dueño, verificador, estado).
- `IncidenteOperacion` (fecha, módulo, descripción, responsable, resolución).

### Integraciones
- Hermes completo (orquestador, escuadrones, externos).
- Sala virtual y oficina de la colmena: la app aparece como proyecto más en el
  mapa del tracker.
- ClickUp: las tareas de construcción viven en el mismo sistema de seguimiento
  de la colmena.

### Criterios de aceptación
- Cada spec de este documento tiene dueño y verificador asignados.
- El primer módulo construido pasa por Dev → Auditor → cierre del orquestador
  con evidencia.
- Ninguna decisión marcada como "de Roger" aparece ejecutada sin su aprobación
  registrada.

### Dependencias
- SPEC-00 a SPEC-13 (es la capa que las construye y opera).
- Disponibilidad de Hermes (la colmena ejecuta cuando su proveedor de modelos
  está disponible; los límites de ese proveedor son un riesgo operativo
  conocido y ajeno a esta spec).

---

## Notas de cierre

- Este documento es la versión **full**. La versión ejecutable inmediata es el
  documento hermano de SPECs del MVP, basado en la dinámica del taller piloto
  (SPEC-11).
- Decisiones abiertas que no bloquean escribir código pero sí lanzar: modelo y
  precios de cobro (SPEC-12), datos del responsable del aviso de privacidad
  (SPEC-13), fecha y formato del taller piloto (SPEC-11) y voces del podcast
  (SPEC-10).
- Orden sugerido de construcción por dependencias: SPEC-02/03 (bóveda y grafo) →
  SPEC-04 (MCP) → SPEC-06/05 (guía y diagnóstico) → SPEC-09 (casos de uso) →
  SPEC-08 (gamificación) → SPEC-07 (skills) → SPEC-10 (podcast) → SPEC-11
  (taller) → SPEC-12 (cobro), con SPEC-13 y SPEC-14 atravesando todo.
