# Viabilidad y propuesta alternativa minimalista — interfaz de la academia AgenticOS

*Análisis del 6 dic 2026, a partir de los dos research de Roger: (A) «Videojuegos más jugados por personas de 20 a 40 años» y (B) «Mejores prácticas y sistemas de diseño para interfaces impulsadas por agentes de IA». La versión rica (Pirámide Viva + compañero 3D) NO se descarta: queda como capa emocional y de posicionamiento. Esto evalúa si debe ser la interfaz diaria.*

## 1. Qué dice tu research, cruzado con tu usuario

Tu avatar: 28–50 años, México, dueño/freelancer/empleado, usa IA a diario, no programa, tiene poco tiempo. Tu research describe exactamente a esa persona:

**Del research de videojuegos:**
- El jugador promedio tiene ~37 años, y **el 85% de los jugadores móviles no se identifica como «gamer»** aunque juegue varias veces por semana.
- En México, el 85.9% juega desde el smartphone y el juego favorito del país es **Candy Crush (18.3%)**: sesiones cortas, diarias, pausables, sin fricción.
- Después de los 25 años, el hábito migra a experiencias **pausables, de un solo jugador, compatibles con la jornada laboral**; lo competitivo y lo que exige horario fijo pierde (MIDiA: el single-player preferido crece del 30% al 49% entre los 16–19 y los 35–44).
- Lo que sí funciona de los juegos en este segmento no es el mundo explorable: es **el mapa-camino que se avanza sin jugarlo** (Candy Crush), la misión diaria, la racha, el progreso visible y la celebración breve.

**Del research de interfaces agénticas:**
- Reemplazar la GUI por chat o voz pura **fracasa mediblemente**: impuesto del lienzo en blanco, pérdida de descubribilidad, no determinismo, y los casos Humane AI Pin / Rabbit R1. La voz es inadecuada para ~80% de los casos de un smartphone.
- El patrón ganador es la **especificación de resultados por intención**: el usuario dice el objetivo, el agente ensambla microinterfaces (tarjetas, formularios prellenados, botones), y los controles deterministas — **aprobar, pausar, deshacer** — están siempre visibles.
- Toda interfaz agéntica seria necesita 5 superficies: **mandato** (alcance y permisos), **progreso** (pasos en vivo, pausa sin perder estado), **evidencia** (fuentes, diffs), **recuperación** (deshacer, traspaso humano) y **memoria** (lo que el agente recuerda, editable).
- La autonomía se calibra por niveles (L1 sugerir → L5 monitorear) otorgando siempre el **mínimo necesario** según impacto, reversibilidad, fiabilidad, sensibilidad y detección.
- Reglas finas que aplican directo: nada de lienzo en blanco (chips y capability cards dentro del diálogo, NN/g 2026), compositor fijo, tono funcional y no falsamente humano, y distinguir visualmente lo determinista de lo probabilístico.

## 2. El veredicto sobre la versión rica

**Como interfaz diaria, la Pirámide Viva explorable + avatar 3D es riesgosa para este usuario; como capa de identidad y progreso, es un activo.**

Riesgos concretos:
1. **Fricción percibida:** un dueño de negocio de 45 años que abre la app entre clientes no quiere «entrar a un mundo»: quiere saber qué sigue y hacerlo en 2 minutos. El mundo explorable se lee como juego — y tu usuario no se identifica como gamer.
2. **Costo técnico real:** 3D fluido en Android de gama media (el parque dominante en México), tiempos de carga y batería compiten contra la misión diaria. Cada segundo de «espectáculo» antes de la tarea es abandono potencial.
3. **Descubribilidad:** la evidencia del research B es clara — la estructura predecible gana para ejecutar; lo generativo/conversacional gana para explorar y aprender. La academia necesita ambas, en ese orden de prioridad diario: ejecutar primero.
4. **Mantenimiento:** un mundo 3D vivo exige producción continua de assets; una academia pequeña muere por ese costo antes que por falta de alumnos.

Lo que la versión rica sí aporta y no debe perderse: **diferenciación y memoria emocional** (nadie más en su nicho tiene esto), el momento demo del taller, y la metáfora neuronal que hace tangible algo invisible (tu nivel de madurez en IA). Candy Crush no se juega explorando el mapa: **el mapa es el espejo del progreso, no el lugar del trabajo**.

## 3. La síntesis que propongo: dos capas, un producto

| Capa | Qué es | Cuándo aparece |
|---|---|---|
| **La Esencial (diaria)** | Interfaz minimalista por intención: misión de hoy, bandeja de aprobaciones, evidencia, memoria. Rápida, predecible, en español, sin lienzo en blanco | Todos los días, para trabajar |
| **La Pirámide Viva (emocional)** | El mapa neuronal completo y el compañero: el espejo del progreso y la celebración | Al subir de nivel, al cerrar la semana, en la demo del taller, en el splash |

Y el puente perfecto ya lo tienes: **tu splash screen**. El cerebro de partículas es la promesa; la Pirámide Viva es su despliegue ocasional; la Esencial es el día a día. El compañero sobrevive en la Esencial como **la neurona**: un orbe mínimo que es tu avatar en el camino, sin mundo 3D que cargar.

## 4. Propuesta alternativa: «AgenticOS Esencial»

**Concepto:** una sola pantalla serena que responde tres preguntas en 3 segundos: *¿qué sigue?, ¿qué necesita mi aprobación?, ¿cómo voy?* Todo lo demás lo genera el agente en contexto, con botones, nunca con lienzo en blanco.

**La home, de arriba a abajo:**
1. **Saludo breve + tu neurona** (el compañero reducido a su mínima expresión: un orbe de partículas que pulsa; su «salud» visual = tu racha).
2. **Tu misión de hoy** — UNA tarjeta: qué es, cuánto toma (~15 min), el botón «Hacerla con mi agente». Nada más compite con ella.
3. **Bandeja de aprobaciones** (solo si hay algo): tarjetas con vista previa de impacto, botones Aprobar / Editar / Rechazar, y siempre visible el «deshacer» de lo último ejecutado (superficies de mandato + recuperación).
4. **Tu camino** — la Pirámide reducida a una línea-sinapsis vertical: 4 nodos (Asistencia, Contexto, Autonomía, Orquestación), tu punto luminoso avanzando; la línea se ramifica conforme tu red crece (la metáfora neuronal sobrevive como dibujo, no como mundo). Tocar el camino abre la Pirámide Viva completa — la capa emocional vive a un toque, no en el camino diario.
5. **Compositor fijo abajo** con chips («Mi misión de hoy», «Revisa mi bóveda», «¿En qué nivel estoy?») — cero lienzo en blanco, como manda NN/g.

**Cómo hereda el research B:** las 5 superficies están (mandato al conectar Muse y en permisos por acción; progreso en la tarjeta de misión en curso con pausa; evidencia en la bóveda enlazada desde cada resultado; recuperación con deshacer y «hablar con un humano»; memoria editable en el contexto). Y los niveles de autonomía L1–L5 calzan 1:1 con tus mundos: Asistencia = sugerir/borrador, Contexto = confirmar, Autonomía = acotado con límites, Orquestación = monitorear con alertas. **Tu pirámide de madurez ES la escala de autonomía del research** — eso te da un argumento de diseño defendible frente a cualquiera.

**Cómo hereda el research A:** sesión diaria de 2 minutos, pausable, progreso visible estilo Candy Crush (camino, no mundo), celebración breve al verificar misión, cero identidad «gamer» requerida.

## 5. Recomendación

Construir el piloto del 15 de diciembre sobre **la Esencial** (es lo que un asistente puede completar en vivo sin fricción y lo que un dueño de negocio adopta el lunes siguiente), y usar **la Pirámide Viva como el momento de cierre de la demo**: «esto que hiciste en 2 minutos… míralo en tu mapa». Las dos versiones no compiten: son el mismo producto en dos temperaturas.
