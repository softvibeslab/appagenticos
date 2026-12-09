# Plantilla de guion de 60 s — Estudio de Animación AgenticOS

**Estado: APROBADO por Roger — 8 de diciembre de 2026.** Documento base oficial del estudio; se carga al perfil `metodo-contenido` de Hermes.
**Para:** perfil `metodo-contenido` de Hermes (Squad de Copy)
**Uso:** todo short del estudio nace en este formato. Es la estructura del workflow de @seb.ai (6 dic 2026), adoptada como plantilla oficial de AgenticOS.
**Origen:** pipeline Director → **Writer** → Character Designer → Animator → Editor → Publisher.

---

## 1. La estructura (fija)

| Sección | Tiempo | Qué hace | Regla |
|---|---|---|---|
| HOOK | 0–8 s | Una frase que promete o despierta curiosidad | Sin saludos ni intro. La frase más fuerte del video va aquí |
| PROBLEM | 8–20 s | El dolor del avatar, en su lenguaje | Una sola idea, concreta y reconocible |
| BUILD | 20–40 s | La construcción: el sistema/agente trabajando | Mostrar el proceso, no explicarlo en abstracto |
| RESULT | 40–55 s | El resultado visible del BUILD | Antes/después o evidencia en pantalla |
| CTA | 55–60 s | Una sola acción | Una. Nunca dos |

## 2. Reglas del Writer

- **Narración:** frases cortas, una idea por frase. Tono AgenticOS: directo, cálido, sin humo. Español de México.
- **Diálogo:** si hay dos personajes, líneas de máximo 8 palabras por intervención.
- **Ritmo:** cada escena dura 6–15 s (es la unidad que produce el Animator). Un short de 60 s = 4 a 6 escenas.
- **Consistencia:** el personaje se describe siempre con las palabras exactas de su hoja de personaje (ver `BRIEF_HOJA_PERSONAJE.md`); no improvisar rasgos.
- **CTA del taller/comunidad:** cuando el video es de AgenticOS, el CTA apunta a agenticos.club/taller o a la comunidad, según el objetivo del episodio que defina el Director.

## 3. Formato de salida (lo que el Writer entrega)

```
EPISODIO: <título>
OBJETIVO: <qué debe lograr el video>
DURACIÓN OBJETIVO: 60 s
PERSONAJES: <de la hoja de personaje, por nombre>

ESCENA 1 — HOOK (0:00–0:08)
Narración: «<línea exacta>»
Prompt de escena: <descripción visual: personaje, acción, entorno, cámara, iluminación>
ESCENA 2 — PROBLEM (0:08–0:20)
...
ESCENA N — CTA (0:55–1:00)
Narración: «<línea exacta>»
Prompt de escena: <...>

LÍNEAS DE VOZ (lista limpia, en orden, para el Editor):
1. ...
```

## 4. Ejemplo lleno — piloto del taller (15 dic 2026)

```
EPISODIO: De preguntarle a la IA a ponerla a trabajar
OBJETIVO: registros al taller gratuito del 15 de diciembre
DURACIÓN OBJETIVO: 60 s
PERSONAJES: Compañero AgenticOS (hoja v1)

ESCENA 1 — HOOK (0:00–0:08)
Narración: «Le preguntas a la IA todo el día… y sigues haciendo todo a mano.»
Prompt de escena: El Compañero frente a una pila de papeles y pantallas, cámara acercándose, luz cálida.

ESCENA 2 — PROBLEM (0:08–0:20)
Narración: «Contestas los mismos mensajes, armas los mismos reportes, pierdes las mismas horas.»
Prompt de escena: El Compañero repite la misma tarea en bucle, reloj avanzando rápido.

ESCENA 3 — BUILD (0:20–0:40)
Narración: «Ahora imagina delegarle esas tres tareas a un agente que trabaja supervisado por ti.»
Prompt de escena: El Compañero conecta nodos de luz; las tareas se ordenan solas en un tablero.

ESCENA 4 — RESULT (0:40–0:55)
Narración: «Eso se aprende en 90 minutos, en vivo y sin programar.»
Prompt de escena: El tablero completo y en verde; el Compañero celebra junto a la Pirámide Viva.

ESCENA 5 — CTA (0:55–1:00)
Narración: «Taller gratis, 15 de diciembre. Regístrate en agenticos.club/taller.»
Prompt de escena: El Compañero señala el texto del CTA; fondo negro de marca, acento verde #2EF59B.
```

## 5. Variantes por duración

- **30 s:** HOOK 0–4 · PROBLEM 4–10 · BUILD 10–20 · RESULT 20–27 · CTA 27–30 (2–3 escenas).
- **90–180 s (largo):** misma estructura, proporciones iguales; el BUILD se divide en 2–3 pasos numerados y el RESULT puede incluir un mini testimonio o ejemplo. Specs de exportación: ver `FICHA_PASO_EDITOR.md`.
