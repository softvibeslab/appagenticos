# Plan — App AgenticOS (gamificada) + dinámica del taller piloto

Fecha: 2026-12-02. De las notas de Roger (1 dic) + su análisis aprobado (2 dic).
Documentos hermanos:
- SPECs app full: ~/workspace/your_files/SPEC_APP_FULL_AGENTICOS.md (SPEC-00 a SPEC-14)
- SPECs MVP: ~/workspace/your_files/SPEC_MVP_APP_AGENTICOS.md (MVP-01 a MVP-09)

## 1. La idea en una frase

Cada usuario de AgenticOS tiene su propia bóveda de conocimiento en Hermes;
Hermes arma su grafo de contexto, y el Muse del usuario se conecta al MCP de
AgenticOS con su identificador para pedir su contexto y seguir su ruta de
aprendizaje como un juego: mundos por área, niveles y skills que se ganan
resolviendo problemas reales de su proyecto.

Pilares (no cambian nunca):
- El pilar de contexto es el mismo para todos (el observador y el proyector son
  lo mismo).
- Lo que cambia por nicho son las skills: "tropicalizar" los agentes sin romper
  el pilar, y crear skills nuevas desde la experiencia de cada usuario.
- Todo pasa por Hermes: la app y el Muse del usuario piden; Hermes guarda el
  grafo, diagnostica y guía.

## 2. El flujo completo (app full)

1. Registro: el usuario recibe su identificador (ligado a su correo).
2. Conexión social: con su propio Muse conecta sus redes sociales y se genera
   un análisis de quién es, qué hace y cómo se presenta.
3. Entrevista guía "Cuéntame tu proyecto": un agente empático pregunta y motiva;
   aterriza el proyecto y extrae superpoderes, debilidades, propósito/meta,
   templates, integraciones y casos de uso.
4. Diagnóstico: Hermes ubica al usuario en su nivel (propuesta: Explorador,
   Operador, Delegador, Orquestador) y le arma su ruta.
5. Bóveda: el usuario sube su base de conocimientos; Hermes la guarda como grafo
   personal, aislado por identificador.
6. Sincronización por MCP: el Muse del usuario pide al MCP de AgenticOS, con
   su identificador, el contexto y la ruta; trabaja con ese contexto y devuelve
   avances.
7. Gamificación: mundos por área, itinerario con propósito, XP/niveles, skills
   que se desbloquean aplicándolas en su día a día.
8. LA CEREZA — 4 casos de uso listos: con todo su contexto cargado y su nivel
   detectado, Hermes le muestra 4 casos de uso o plantillas según SUS
   necesidades, sencillos y aplicables ya (ej.: resumen diario de correos y
   redes sociales). Son su primer resultado real.
9. Podcast personal: su resumen de mañana, tarde y noche en formato podcast,
   motivador, con la ruta óptima del día; le pregunta sus objetivos, metas y
   prioridades, y con eso ajusta sus tareas y le sugiere qué delegar, usando
   design thinking, matriz de Eisenhower, time boxing, Pomodoro y Pareto.

## 3. La dinámica del taller piloto (el MVP)

El taller es la puerta de entrada: el participante vive el flujo completo en
versión guiada y sale con su cuenta creada, su diagnóstico, sus 4 casos de uso
y su primer podcast.

1. Bienvenida y registro (recibe su identificador).
2. Con su Muse: conecta sus redes y corre el análisis (prompts guía de
   AgenticOS, no se le deja solo).
3. Entrevista "cuéntame tu proyecto" (flujo guiado, con motivación).
4. Su diagnóstico en vivo: nivel + qué significa + su ruta inicial.
5. Crea su bóveda: sube su contexto base; queda guardado en Hermes con su
   identificador.
6. Conexión al MCP de AgenticOS con su identificador: su Muse pide su contexto
   y su ruta — el momento "wow" de la sincronización.
7. LA CEREZA: Hermes le presenta sus 4 casos de uso/plantillas según su
   diagnóstico, y activa el primero ahí mismo (ej.: su resumen diario).
8. Cierre con su primer podcast personal: la ruta óptima de su mañana siguiente,
   con sus prioridades preguntadas y sus tareas ajustadas (Eisenhower / time
   boxing / Pareto en simple).
9. Siguiente paso: sigue su ruta en la app (y aquí va la oferta — ver §6).

Plan B del taller (importante): Hermes está caído hasta el vie 4 dic ~19:58 por
el límite semanal de su plan de ChatGPT. El MVP está especificado para NO
depender de tareas pesadas de Hermes en vivo: la dinámica corre con prompts en
el Muse del participante y el registro en Hermes se completa en diferido.

## 4. Mapa de SPECs

App full (SPEC_APP_FULL_AGENTICOS.md):
- SPEC-00 Visión y pilares · SPEC-01 Arquitectura (app ↔ Hermes ↔ MCP ↔
  bóvedas, grafo) · SPEC-02 Bóveda por usuario · SPEC-03 Grafo de contexto en
  Hermes · SPEC-04 MCP para usuarios (auth, identificador, herramientas) ·
  SPEC-05 Diagnóstico de nivel · SPEC-06 Agente guía "Cuéntame tu proyecto" ·
  SPEC-07 Motor de skills por nicho (tropicalización + skills desde la
  experiencia) · SPEC-08 Gamificación (mundos, roadmap, niveles, logros) ·
  SPEC-09 Casos de uso y plantillas (biblioteca + recomendación de 4) ·
  SPEC-10 Podcast personal (mañana/tarde/noche, ruta óptima, repriorización) ·
  SPEC-11 Dinámica del taller piloto · SPEC-12 Monetización · SPEC-13 Privacidad
  y seguridad · SPEC-14 Operación con la colmena (el squad Dev construye y
  mantiene; auditor revisa).

MVP del taller (SPEC_MVP_APP_AGENTICOS.md): MVP-01 registro e identificador ·
MVP-02 análisis de redes con prompts guía · MVP-03 entrevista guía · MVP-04
diagnóstico simple · MVP-05 bóveda mínima · MVP-06 conexión MCP con
identificador · MVP-07 las 4 plantillas recomendadas · MVP-08 primer podcast ·
MVP-09 cierre y siguiente paso.

## 5. Lo que se le pregunta a Hermes AgenticOS (en cola)

Hermes sigue caído hasta el viernes 4 dic ~19:58. En cuanto vuelva, se le manda
(al orquestador, para que lo trabaje con su squad Dev):
- Validar este plan y los SPECs contra el ecosistema real: qué ya existe (la
  entrada OAuth del MCP ya está publicada; el puente tiene 4 herramientas) y qué
  hay que construir.
- Diseñar el grafo por usuario y la bóveda en el VPS: dónde vive, cómo se aísla
  por identificador, cómo se actualiza.
- Definir las herramientas nuevas del MCP para usuarios (pedir contexto, pedir
  ruta, subir conocimiento, registrar avance) sin romper el puente actual.
- El squad Dev estima el MVP del taller: qué alcanza para el evento piloto y qué
  queda para la app full.
- Riesgos que ve: cuota, privacidad de las bóvedas, costo de inferencia por
  usuario.

Si Roger prefiere no esperar al viernes, la alternativa sigue sobre la mesa:
autorizar el cambio de Hermes a la llave de API de pago por uso (pausado por él
el 2 dic).

## 6. Decisiones abiertas (con default propuesto)

1. Fecha del evento piloto: Roger escribió "4 nov". El 3 dic 2026 Roger confirmó
   que el piloto NO es el vie 4 dic — será otro día, fecha aún por definir.
2. Identificador de usuario: default = código corto del taller ligado a su
   correo (simple para el piloto; el correo solo sería incómodo en vivo).
3. Niveles: default = Explorador, Operador, Delegador, Orquestador.
4. Cobro: default = el taller piloto es el gancho; la app se cobra después
   (suscripción). La SPEC-12 deja las opciones abiertas; Roger decide el modelo.
5. Redes del análisis en el piloto: default = las que el participante pueda
   conectar con su Muse en el momento (Instagram/Facebook/LinkedIn según su
   caso).

## 7. Fases

- Fase 0 (ahora): este plan + los dos documentos de SPECs. Hermes valida el
  viernes.
- Fase 1: construir el MVP del taller (SPECs MVP) y probarlo en seco.
- Fase 2: correr el piloto en el evento; medir: cuántos completan el flujo,
  cuántos activan su primer caso de uso, cuántos escuchan su podcast.
- Fase 3: app full por módulos (SPEC-00 a SPEC-14), empezando por bóveda, grafo
  y MCP de usuarios; la gamificación completa entra cuando el flujo base ya
  retiene.

## 8. Riesgos honestos

- Hermes caído hasta el 4 dic: nada que dependa de él en vivo antes de esa
  fecha; el plan B del taller cubre el piloto.
- Privacidad: las bóvedas guardan conocimiento personal de cada usuario; el
  aislamiento por identificador y el consentimiento van en la SPEC-13 desde el
  MVP, no después.
- Costo por usuario: cada usuario activo consume inferencia (Hermes y/o el Muse
  del usuario); la monetización (SPEC-12) tiene que cubrirlo.
- Alcance: la app full es grande; el MVP del taller es la prueba. No construir
  los mundos completos antes de validar el flujo con gente real.

---

## Actualización 2 dic — webapp, landing, deploy y repositorio

Decisiones de Roger (2 dic 2026): la app es una **webapp**; el plan incluye una
**landing page**; todo se sube al **VPS de AgenticOS** y ahí se hace el deploy;
se crea un **repositorio en GitHub**; y se publica en **app.agenticos.club**.

Estado de ejecución (2 dic 2026):
- ✅ **Webapp + landing v1 construidas**: un solo sitio estático
  (~/workspace/app-agenticos/index.html) con la landing (qué es, cómo funciona,
  niveles, la cereza, el podcast) y la app del piloto en el navegador: registro
  con identificador, diagnóstico, entrevista «Cuéntame tu proyecto», mi ruta,
  mis 4 casos de uso (catálogo de 12) y el guion de mi podcast. Sin backend
  todavía: la bóveda se guarda en el dispositivo (plan B del MVP); la
  sincronización con Hermes es la siguiente fase.
- ✅ **Repo local creado** con commit inicial: el sitio, este plan, los SPECs y
  un README. ⏳ Falta empujarlo a GitHub: no hay sesión de GitHub iniciada en
  esta máquina (ni el conector conectado); se necesita el login de Roger.
- ✅ **DNS listo** para el subdominio interino app.softvibes.cloud → VPS.
- ⏳ **Deploy al VPS**: la carpeta y el log ya se crearon, pero la conexión SSH
  se cayó repetidas veces al subir el archivo; quedó un reintento programado y
  se confirma en el chat cuando el sitio responda 200.
- ⚠️ **app.agenticos.club**: el dominio agenticos.club NO está en la cuenta de
  Hostinger de Roger. Para publicar ahí hay que registrarlo o decir dónde vive
  su DNS. Mientras tanto el sitio queda vivo en app.softvibes.cloud; moverlo a
  app.agenticos.club después es solo un registro DNS y un bloque de Caddy.
