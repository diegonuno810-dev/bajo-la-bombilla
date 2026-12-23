#!/bin/bash
# Fabrica el vídeo de un episodio. Uso: motor/fabricar.sh episodios/<carpeta>
# Resultado: episodios/<carpeta>/build/video.mp4
set -euo pipefail
EP="${1:?Indica la carpeta del episodio, p. ej. episodios/el-hostal-1}"
M="$(cd "$(dirname "$0")" && pwd)"
python3 "$M/voz.py" "$EP"
python3 "$M/audio.py" "$EP"
rm -rf "$EP/build/frames"
for w in 0 1 2 3; do node "$M/render.js" "$EP" $w 4 & done; wait
ffmpeg -v error -y -framerate 30 -i "$EP/build/frames/f%05d.jpg" -i "$EP/build/mix.wav" \
  -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -profile:v high \
  -c:a aac -b:a 192k -shortest -movflags +faststart "$EP/build/video.mp4"
echo "listo: $EP/build/video.mp4"
