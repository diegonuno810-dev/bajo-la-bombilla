# Bajo la bombilla — historias de miedo por partes

Fábrica de vídeos verticales (1080×1920) para TikTok / Instagram.

## Estructura
- `portadas.html` — plantilla de portadas del perfil (paleta «Ámbar de bombilla»).
- `video/shots.py` — guion del episodio dividido en planos (texto, escena, efectos).
- `video/scenes.html` — ilustraciones vectoriales y animación de cada escena + subtítulos.
- `video/tts_eleven_toma.py` — locución con ElevenLabs en una sola toma continua (sin cortes) y tiempos por palabra.
- `video/audio.py` — mezcla de voz, música ambiente y efectos.
- `video/render.js` — renderiza los fotogramas con Playwright.

## Generar un vídeo
```bash
cd video
python3 tts_eleven_toma.py <voice_id> 1.0   # voz (Bill: pqHfZKP75CvOlQylNhV4, Carmelo: 5egO01tkUjEzu7xSSE8M)
python3 audio.py
for w in 0 1 2 3; do node render.js $w 4 & done; wait
ffmpeg -framerate 30 -i build/frames/f%05d.jpg -i build/mix.wav -c:v libx264 -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest salida.mp4
```
Requisitos: Python 3 con numpy, Node con Playwright (Chromium), ffmpeg y una clave de ElevenLabs.
