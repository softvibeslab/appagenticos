# Avatar 3D en la app — qué tan complicado es (evaluación, 5 dic 2026)

*Base: la app real (Next.js 16.5 + React 19 + Tailwind 4, PWA, contexto del usuario ya persistido vía la entrevista). Hoy NO hay ninguna librería 3D instalada.*

## El veredicto en una línea

**Girar 360° es lo fácil. El trabajo real es el personaje: conseguir el modelo, y mapear las respuestas de la entrevista a sus rasgos.** Con alcance de piloto, es viable; con alcance «creador de personaje tipo Sims», no para diciembre.

## Las piezas, por dificultad

| Pieza | Dificultad | Por qué |
|---|---|---|
| Canvas 3D en Inicio/onboarding (three.js + React Three Fiber) | Baja | Patrón resuelto en React; se carga perezoso solo en esas pantallas |
| Rotación 360° (arrastrar + giro lento en reposo) | Baja | OrbitControls limitado al eje Y, o rotación por arrastre manual |
| El modelo del personaje (low-poly, riggeado) | **Media-alta: es EL costo** | Comprar uno riggeado (decenas de USD) o comisionarlo; debe pesar <2–3 MB para móvil/PWA |
| Animaciones de «vida» (respirar, parpadear, saludar, celebrar) | Media | Clips gratuitos tipo Mixamo + mezcla de estados por evento |
| Personalización desde la entrevista | Media-baja | La app YA guarda el contexto confirmado: nicho, proyecto, tarea elegida, nivel. Es un mapeo de datos → rasgos |
| Evolución por nivel (N1→N4) | Media | Variantes del mismo personaje: aura, accesorios, «equipo» que gana por mundo |
| Persistencia | Baja | Un JSON de configuración del avatar junto al contexto del usuario (SQLite) |

## Las 3 rutas

**Ruta A — Creador externo embebido (tipo Ready Player Me/Avaturn).** El usuario crea su avatar en un editor de terceros y guardas la URL del modelo. *Días, no semanas.* Contras: dependencia externa (los planes gratuitos de estos servicios cambian — verificar vigencia antes de apostar), el estilo puede no casar con la marca, y el editor rompe la magia del onboarding («sal de la app a crear tu muñeco»).

**Ruta B — Un personaje base, personalización paramétrica (RECOMENDADA).** Un solo personaje con identidad AgenticOS; el código lo personaliza con lo que la entrevista ya sabe: tono, colores de su mundo/nivel, un accesorio por su giro (inmobiliaria, restaurante, ventas, creador…), un objeto por su tarea elegida. El usuario no «crea un muñeco»: **su compañero nace de su contexto**, que es justo la tesis de la app. El onboarding se vuelve la escena de nacimiento: cada respuesta de la entrevista le da algo visible (contesta a qué se dedica → aparece su accesorio; elige su tarea → la trae en la mano; Hermes confirma su nivel → su mundo lo ilumina).

**Ruta C — Creador de personaje completo.** Semanas/meses, equipo de arte 3D. Fuera del piloto; quizá nunca: compite con el producto en vez de servirlo.

## El onboarding como «darle vida» (Ruta B, escena por escena)

1. **Despierta:** la intro «neural brain» actual desemboca en el personaje dormido/neutro que abre los ojos al iniciar la entrevista.
2. **Te conoce:** cada bloque de la entrevista le suma un rasgo visible (ver arriba). La entrevista deja de sentirse formulario: es ver nacer a tu compañero.
3. **Te saluda:** al confirmar el contexto, saluda por tu nombre y trae tu primera misión en la mano (la tarea elegida).
4. **Vive en Inicio:** en reposo respira y te mira; cuando hay algo (misión de hoy, aprobación pendiente) reacciona y te lo señala. Es Uno/La Sala con cuerpo: el compañero de las propuestas de diseño.
5. **Crece contigo:** misión verificada → celebra; subir de mundo → evoluciona (aura, equipo, postura). Su evolución ES el medidor de progreso de la academia.

## Riesgos honestos

- **Rendimiento móvil:** modelo ligero o nada; si el 3D tarda, el onboarding se cae. Fallback obligatorio: imagen estática del mismo personaje.
- **Arte antes que código:** sin el modelo riggeado en mano, todo lo demás espera. Es la primera compra/encargo a resolver.
- **Uncanny valley:** low-poly estilizado y simpático (tipo Finch/Duolingo), jamás realismo.

## Alcance para la demo del 15 de diciembre

Factible si se acota YA: personaje placeholder riggeado girando en Inicio, saluda por nombre, nace con 2–3 rasgos según la entrevista (giro, mundo, tarea) y celebra la misión verificada del piloto. Estimación orientativa: prueba de concepto en 1–2 días de desarrollo; v1 de piloto (personalización + 2–3 animaciones + celebración) en 1–2 semanas a medio tiempo. Lo que NO cabe para el 15: creador de personaje libre ni evolución completa de los 4 mundos.
