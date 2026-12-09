# Enfoque corregido — la app es una academia jugable con comunidad

*Ajuste al documento de propuestas disruptivas, 5 dic 2026, con la precisión de Roger: la app es para una comunidad y una academia. Fuentes: página pública de la comunidad en Skool (emprendedores-con-ia-6640), el PLAN_CATALOGO y NIVELES del repo de la app, y el classroom destilado.*

## 1. Lo que la comunidad ya promete (Skool, público)

«Aprende a aplicar la IA en tu trabajo y en tu empresa.» Comunidad gratuita (solicitud de acceso) para emprendedores, profesionales y empresas: fundamentos, herramientas y habilidades «con criterio y supervisión humana». Su frase de entrada es el manifiesto del diseño: **«No necesitas saberlo todo para empezar. Necesitas una tarea real y ganas de construir.»**

Eso define el trabajo de la app: no es enseñar teoría, es **poner a la persona a aplicar IA en su día a día, con tareas reales de su negocio**, subiendo de nivel con complejidad creciente.

## 2. La división de trabajo: Skool ↔ App

| | Skool (la comunidad) | La app (la academia jugable) |
|---|---|---|
| Qué es | El lugar social: discusión, clases en vivo, eventos, preguntas, victorias compartidas | El lugar de práctica: tu ruta, tus misiones, tus agentes trabajando, tu bóveda |
| Ritmo | Semanal / por eventos (el taller del 15 dic vive aquí) | Diario: la misión de hoy, el progreso de hoy |
| Quién acompaña | Las personas: Roger, Chris, los pares | El colectivo de agentes + Hermes verificando |
| Evidencia | Lo que la persona cuenta | Lo que la persona **hizo**: artefactos en su bóveda, verificados |

Regla de oro: **nada de contenido duplicado compitiendo**. La clase se anuncia y se discute en Skool; la misión que la aplica se juega en la app; la victoria se celebra en Skool con el artefacto que la app generó.

## 3. La espina de gamificación (ya existe en el catálogo — hay que usarla)

El PLAN_CATALOGO ya define la mecánica; el rediseño solo tiene que hacerla visible y deseable:

- **4 Mundos = los 4 niveles** (N1 Curioso → N2 Con contexto → N3 Autónomo → N4 Ecosistema). Cada mundo se ve y se siente distinto: más agentes, más autonomía, más complejidad. *(Pendiente de Roger: ratificar nombres — la app usa Curioso/Con contexto/Autónomo/Ecosistema; el spec proponía Explorador/Operador/Delegador/Orquestador.)*
- **Las misiones son las fichas del catálogo aplicadas a TU negocio.** No ejercicios de juguete: «Asistente de análisis de presencia digital» se juega auditando tu presencia real; «Inbox cero asistido» se juega con tu correo real. Aprender haciendo, con tu chamba real.
- **Verificación en 3 peldaños** (la hace Hermes): *declarado* (dijiste que lo hiciste) → *con artefacto* (está en tu bóveda) → *verificado* (la evidencia lo demuestra, p. ej. nueva captura). El nivel se sube con verificado, no con clics.
- **Los gaps personalizan la ruta:** el diagnóstico detecta tus gaps (reglas de detección del catálogo) y la ruta te propone las misiones que los cierran: ≥2 contra lo que te quita tiempo, 1 de tu nivel o el siguiente, 1 victoria rápida.
- **Sencillo → complejo por diseño:** N1 son plantillas de un prompt y 15 minutos; N4 es dirigir un departamento de agentes. La complejidad la marca el mundo, no un examen.

## 4. El loop diario (el corazón de la UX, igual en ambas propuestas)

**Misión de hoy → la haces CON tu agente → la evidencia cae en tu bóveda → Hermes verifica → tu mundo avanza → la comunidad lo ve y lo celebra.**

Todo lo demás (marketplace, perfil, cursos) cuelga de este loop. Si un día el usuario no abre la app, el loop se rompe: por eso la misión de hoy es lo primero que se ve, antes que cualquier menú.

## 5. Cómo absorbe esto cada propuesta

### La Sala (propuesta 1) — la comunidad entra a la sala
- La sala deja de ser solo «tu oficina»: es **tu base en un mundo compartido**. Alrededor ves las estaciones de otros miembros (avatares, su mundo/nivel, en qué misión están) sin invadir su bóveda: presencia social ligera, como en un coworking.
- El **tablero de misiones** es el centro visual del mundo: las misiones del día/semana como encargos en la pared, con quién más las está jugando («12 personas están cerrando el gap-002 esta semana»).
- Las **clases en vivo** (Skool) aparecen como eventos en la sala: entras al taller desde tu mundo, y al terminar, la misión de aplicación ya está esperándote en tu tablero.
- El río de actividad se divide en dos corrientes: **tu equipo** (agentes) y **tu comunidad** (victorias verificadas de otros, con su artefacto). Aprender viendo hacer.

### Uno (propuesta 2) — el compañero es el tutor de la academia
- Uno no es un chatbot: es **tu tutor personal de la academia**. Cada mañana te propone la misión de hoy según tu mundo y tus gaps («ayer dejaste tu ficha de contexto a medias; 10 minutos y cierras tu primera misión verificada»).
- La clase de Skool se convierte en conversación: Uno te resume lo que pasó, te pregunta qué parte aplica a tu negocio y te arma la misión de aplicación.
- La comunidad entra como contexto del tutor: «3 personas de tu mundo cerraron esta misión así» — con sus artefactos públicos como ejemplo, nunca como ranking de vergüenza.
- El mapa de mundos lo genera Uno cuando lo pides («muéstrame mi ruta»): la progresión es una historia que te cuenta tu compañero, no un menú que navegas.

## 6. Recomendación ajustada

Se mantiene: **La Sala como producto, Uno como anfitrión** — pero ahora el centro de gravedad no es «ver a los agentes trabajar» sino **el loop de misiones verificadas**: la Sala es el mundo donde vives tu academia, Uno es el tutor que te recibe, te propone la misión y te acompaña, y Skool es la plaza donde la comunidad celebra y aprende en vivo.

Para la demo del 15 de diciembre, el momento cumbre cambia: no es «mira cómo trabaja mi agente», es **«un asistente completa su primera misión en vivo, Hermes la verifica, su mundo sube de nivel y la comunidad lo ve»** — aprender haciendo, en 5 minutos, con el taller mirando.
