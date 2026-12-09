# La Pirámide Viva

Un solo viaje ascendente. No caminas sobre una pirámide de cartón: **recorres
una montaña-isla que crece contigo**, y cada mundo es un piso de tu pirámide
hecho lugar. El mapa se construyó cosiendo cinco piezas que ya existían en los
materiales de Roger: la Pirámide de Madurez como espina, las portadas del
classroom de Skool como lugares, la colmena hexagonal como mundo final, las 5
capas de la empresa agéntica como geología de cada isla, y el pipeline
Capturar → Comprender → Decidir → Ejecutar como ritmo interno de cada misión.

![Lámina de La Pirámide Viva](images/lamina-piramide-viva.png)

## Los cuatro mundos

### Mundo 1 · ASISTENCIA — «El Campamento» (el 90% se queda aquí)
Lugares: *Empieza aquí* (la puerta, tu compañero nace) y *Fundamentos de IA*
(el mirador donde ves la pirámide completa por primera vez). Se siente
sencillo, luminoso, casi vacío: una fogata, tu compañero, tus primeras
herramientas. El letrero de entrada usa la frase de Lasse Rouhiainen: «El 90%
se queda en el primer nivel. Tú no viniste a quedarte.» Misiones tipo: prompts
y plantillas aplicados a una tarea real tuya (15 min).

### Mundo 2 · CONTEXTO — «El Taller» (el 9% llega)
Lugares: *Trabaja con tu asistente*, *Elige tu asistente* y la *Bóveda de
recursos* (tu bóveda física dentro del mapa: ahí cae todo lo que produces). Un
taller cálido, con tu contexto colgado en las paredes; la isla gana su segunda
capa visible (Contexto sobre Datos). Misiones tipo: construir tu ficha de
contexto, tu primer encargo con revisión.

### Mundo 3 · AUTONOMÍA — «La Ciudadela» (menos del 1%)
Lugares: *Tu cerebro de negocio con grafos* (la torre del grafo: tu negocio
como red viva) y *Lanza tu primera campaña con IA* (el puerto de lanzamiento).
Ya no estás solo: hay agentes menores trabajando en las estaciones y tu
compañero pasa de asistente a capataz. Misiones tipo: tu primer agente
ejecutando un proceso completo sin ti presente, verificado con evidencia.

### Mundo 4 · ORQUESTACIÓN — «La Colmena» (el 0,01%)
**El mapa cambia de forma:** la isla se abre y se convierte en la red hexagonal
de tu empresa — Investigación, Ventas, Operaciones, Soporte, Finanzas y
Estrategia alrededor de la **Memoria Compartida** — y tú miras el tablero
completo: Objetivo → Resultado Coordinado. Misiones tipo: coordinar dos agentes
de áreas distintas en un solo resultado.

## El paquete visual

Las 17 imágenes únicas (y 3 videos) del concepto visual viven en
[`assets/piramide-viva/`](../assets/piramide-viva/), con nombres legibles:
onboarding (nacimiento del compañero, elección de interfaz), Esencial
(minimalista, home con avatar en el nodo, el grafo «Tu camino», el avatar
viajando), El Núcleo (home HUD, gamificado, Conecta tu Muse), El Mundo (mapa
de islas, home con compañero, interior de El Taller) y La Pirámide Viva en sus
renders (v5 mapa final, v5 variante, versión El Taller, v4 de pedestales).

⚠️ **Dos alertas del análisis del paquete** (detalle en
[ANALISIS_PAQUETE_VISUAL_PIRAMIDE_VIVA.md](../docs/ANALISIS_PAQUETE_VISUAL_PIRAMIDE_VIVA.md)):
en las imágenes conviven dos taxonomías de niveles (la del mapa de islas
«Curioso / Con contexto / Autónomo / Ecosistema» y la de La Pirámide Viva
«Asistencia / Contexto / Autonomía / Orquestación» — la ratificada es la
segunda), y el paquete de arquitectura que Gemini generó desde estas imágenes
es *greenfield* (PostgreSQL + pgvector, monorepo nuevo) y **diverge de la app
real** (Next.js + SQLite + Better Auth): no ejecutar su bootstrap tal cual; lo
rescatable es su DESIGN.md, los 4 prompts de Stitch y las reglas de Cursor.

Documento completo del mapa: [MAPA_DE_MUNDOS_PROPUESTA.md](../docs/MAPA_DE_MUNDOS_PROPUESTA.md)
