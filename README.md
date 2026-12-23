# Bajo la bombilla — historias de miedo por partes

Fábrica de vídeos verticales (1080×1920) para TikTok / Instagram: guion → voz (ElevenLabs) → ilustraciones animadas → MP4.

- `motor/` — motor común (plantilla visual, voz, audio, renderizado).
- `episodios/<serie>-<n>/` — cada episodio: `guion.json`, `escenas.js`, `episodio.json`.
- `portadas/` — plantilla de portadas del perfil.
- Instrucciones completas para crear episodios: [`CLAUDE.md`](CLAUDE.md).

## Automático (GitHub Actions)
Al subir o modificar `episodios/<carpeta>/episodio.json` en `main`, la acción **Fabricar vídeo** genera el MP4 y lo publica en *Releases*.
También se puede lanzar a mano: pestaña **Actions → Fabricar vídeo → Run workflow** e indicar la carpeta (p. ej. `el-hostal-1`).
Necesita el secreto `ELEVENLABS_API_KEY` (Settings → Secrets and variables → Actions).

## En local
Requisitos: Python 3 con numpy, Node con Playwright (Chromium), ffmpeg y la clave de ElevenLabs en `ELEVENLABS_API_KEY`.
```bash
motor/fabricar.sh episodios/el-hostal-1      # → episodios/el-hostal-1/build/video.mp4
node motor/preview.js episodios/el-hostal-1  # un fotograma por plano en build/prev/
```
