# Bajo la bombilla — instrucciones del proyecto

Cuenta de TikTok / Instagram de **historias de miedo por partes**, en español de España.
Cada vídeo es un episodio vertical (1080×1920, 30 fps) con ilustraciones vectoriales animadas,
voz de ElevenLabs, subtítulos palabra a palabra y un final interactivo **A / B** que decide la parte siguiente.

## Estructura
- `motor/` — común a todos los episodios. No lo cambies salvo para añadir componentes o efectos reutilizables.
  - `plantilla.html` — paleta, componentes dibujados, cámara, subtítulos, grano, etiqueta y marca de la cuenta.
  - `voz.py` — locución en **una sola toma continua** (sin cortes) con tiempos exactos por palabra.
  - `audio.py` — voz + música ambiente + efectos sintetizados.
  - `render.js`, `preview.js`, `fabricar.sh` — renderizado y montaje.
- `episodios/<serie>-<n>/` — un episodio por carpeta:
  - `episodio.json` — serie, parte, `etiqueta` (p. ej. `EL HOSTAL · PARTE 2`), `cuenta`, `voz` (id de ElevenLabs), `velocidad`, `texto_publicacion` (texto del post con hashtags).
  - `guion.json` — lista de planos: `{id, escena, texto, efectos: [[nombre, segundos_desde_inicio_del_plano]]}`.
  - `escenas.js` — `const S = { escena(p, t, sh, lt) {...} }` devuelve SVG (lienzo 1080×1920); opcionales `CAM` (`[zoom_ini, zoom_fin, foco_x, foco_y]`) y `SHAKE` (`[desde_s, hasta_s, intensidad]`).
- `portadas/` — plantilla de portadas del perfil.

## Cómo crear un episodio nuevo
1. Copia la carpeta del episodio anterior a `episodios/<serie>-<n+1>/`.
2. Escribe el guion (`guion.json`) siguiendo las reglas de abajo y, si la parte continúa una elección A/B, sigue la opción ganadora que te indiquen.
3. Dibuja las escenas nuevas en `escenas.js` reutilizando los componentes del motor; añade al motor solo componentes que sirvan para más episodios.
4. Revisa con `node motor/preview.js episodios/<carpeta> 0.6` (un fotograma por plano en `build/prev/`); comprueba que nada tapa los subtítulos (franja superior, y≈260–460) y que todo se lee.
5. Actualiza `episodio.json` (parte, etiqueta, texto del post). Al subirlo a `main`, GitHub Actions fabrica el vídeo y lo publica como release.
6. Nunca subas `build/`, MP4 ni MP3 (están en `.gitignore`).

## Reglas del guion
- Narrado en **segunda persona** («Te despiertas…», «Abres el cajón…»), frases cortas, tono calmado.
- **Gancho en los 3 primeros segundos**: una situación imposible o una contradicción.
- Estructura: gancho → contexto rápido → reglas del lugar → detalle inquietante → algo pasa → descubrimiento → giro → cliffhanger → «¿Qué haces?» con **La A** y **La B** → «Sígueme para ver cómo sigue».
- **Duración objetivo: menos de 90 s** (unas 210 palabras con la voz actual). Instagram no muestra en la pestaña Reels los vídeos de más de 90 s.
- Un plano por frase o media frase (2–4 s), escenas siempre en movimiento (zoom lento).
- Números escritos con letra en el texto narrado («habitación nueve»).
- Historias y personajes **originales**; nada copiado de otras cuentas, libros o películas.

## Estilo visual (no cambiar)
- Paleta «Ámbar de bombilla»: `#0E0B09` negro carbón, `#2A1D15` marrón, `#E8A33D` ámbar, `#FFD38A` ámbar claro, `#8C1C13` / `#C4352A` rojo, `#E9DCC4` hueso.
- Títulos en Bebas Neue, textos en Inter, cursiva en Playfair Display, letra a mano en Caveat.
- Luz cálida de bombilla, viñeta y grano; ilustración plana con sombra lateral.
- Últimos planos: `choice` (tarjetas A/B), `choiceA` y `choiceB` (resaltan cada opción) y `endcard` («SÍGUEME»).

## Componentes del motor (`motor/plantilla.html`)
`bulb`, `snow`, `lobbyWall`, `counter`, `owner` (dueño: boca, parpadeo, preocupado, teléfono), `silhouette`, `hands` (manos en primera persona),
`brassBell`, `rings` (ondas de sonido), `elevator`, `ledger`, `badge`, `landline`, `card` (tarjetas A/B), utilidades `ease`, `easeOut`, `lerp`, `clamp`, `rnd`, `flick`, `speakingAt`.

## Efectos de sonido (`efectos` en guion.json)
`wind`, `keys`, `hit` (golpe grave), `paper`, `click`, `tick`, `elevator`, `chime`, `doors`, `steps`, `ding`, `drawer`, `ring`, `breath`, `whoosh`.

## Voz
- ElevenLabs, modelo `eleven_multilingual_v2`, una toma por episodio (~1.700 caracteres). Voz actual: Bill (`pqHfZKP75CvOlQylNhV4`), velocidad 1.0.
- En GitHub la clave va en el secreto `ELEVENLABS_API_KEY`.
