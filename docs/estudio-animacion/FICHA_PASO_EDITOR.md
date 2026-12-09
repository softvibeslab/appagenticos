# Ficha del paso EDITOR — Estudio de Animación AgenticOS

**Estado: APROBADO por Roger — 8 de diciembre de 2026.** Documento base oficial del estudio; define el paso de edición del pipeline.
**Para:** quien ejecute la edición en el pipeline (Hermes con Runway + voces)
**Objetivo:** que «editar» deje de ser piezas sueltas (Runway por un lado, la voz por otro, los subtítulos a mano) y sea UN solo paso repetible, con parámetros fijos y control de calidad. Es el paso que el análisis marcó como PARCIAL: las piezas existen, falta unirlas.

---

## 1. Entradas (sin esto completo, el paso no empieza)

- [ ] Escenas animadas del Animator (clips de 6–15 s, en orden de guion).
- [ ] Guion final aprobado (de la `PLANTILLA_GUION_60S.md`) con sus líneas de voz numeradas.
- [ ] Hoja de personaje vigente (para el chequeo de consistencia).
- [ ] Pista de música del episodio (o la pista base del estudio).
- [ ] Objetivo del episodio y su CTA (lo define el Director).

## 2. Orden de ensamble (fijo, el del workflow original)

1. **Importar escenas** en el orden del guion y recortar a los tiempos de la plantilla.
2. **Añadir voz:** narración con las voces ya en uso en La Colmena (TTS) o voz grabada; la música va debajo, nunca compitiendo (la voz siempre al frente).
3. **Añadir subtítulos:** generados de las líneas de voz del guion (no de transcripción automática sin revisar).
4. **Cortar y marcar el ritmo:** cortes en los cambios de sección de la plantilla (HOOK/PROBLEM/BUILD/RESULT/CTA); nada de escenas muertas.
5. **Color y estilo:** look consistente de serie — fondo oscuro de marca, acentos verde #2EF59B, mismo tratamiento en todos los episodios.
6. **Exportar** según las specs de abajo y entregar al Publisher SOLO tras la aprobación de Roger.

## 3. Specs de exportación (fijas)

| Parámetro | Short (principal) | Largo (YouTube) |
|---|---|---|
| Relación | 9:16 | 16:9 |
| Resolución | 1080×1920 (hasta 4K si la fuente lo da) | 1920×1080 o 4K |
| FPS | 24–30 | 24–30 |
| Duración | 60 s (rango válido 30–180 s) | 60–180 s según guion |
| Subtítulos | Quemados en el video + archivo .srt/.vtt aparte | Archivo de subtítulos aparte |
| Cierre | Últimos 3–5 s: pantalla de marca con el CTA del episodio | Igual |

**Estilo de subtítulos:** Inter, blanco #F5F7F4 sobre fondo oscuro semitransparente, palabra clave del CTA en verde #2EF59B, máximo 2 líneas por pantalla, centrados en el tercio inferior sin tapar al personaje.

## 4. Control de calidad (antes de entregar)

- [ ] El personaje se ve igual al de la hoja en TODAS las escenas (muestreo: primera, una de en medio, última).
- [ ] Los subtítulos coinciden palabra por palabra con las líneas de voz y están en tiempo.
- [ ] El HOOK se entiende sin contexto en los primeros 8 s.
- [ ] El CTA está presente, es uno solo y se lee completo antes de que acabe el video.
- [ ] Sin textos con errores de ortografía en pantalla.
- [ ] La música no tapa la voz en ningún tramo.

## 5. Entrega al Publisher

- Archivos: `episodio-<slug>_9x16.mp4`, `episodio-<slug>_16x9.mp4` (si aplica), `episodio-<slug>.srt`.
- Acompaña: título propuesto, descripción corta y el CTA, en una nota del episodio en la bóveda.
- **Regla AgenticOS:** el Publisher no publica sin la aprobación previa de Roger sobre el video final. La vista previa se le entrega a Roger y su OK queda registrado como evidencia en la bóveda.
