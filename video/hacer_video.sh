#!/bin/bash
# Rehace el vídeo completo con ElevenLabs. Uso: ./hacer_video.sh [voice_id]  (por defecto Carmelo)
set -e; cd "$(dirname "$0")"
python3 tts_eleven.py ${1:-5egO01tkUjEzu7xSSE8M}
python3 audio.py
rm -rf build/frames; for w in 0 1 2 3; do node render.js $w 4 > /dev/null & done; wait
ffmpeg -v error -y -framerate 30 -i build/frames/f%05d.jpg -i build/mix.wav -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -profile:v high -c:a aac -b:a 192k -shortest -movflags +faststart ../${2:-el-hostal-parte1.mp4}
echo "listo: ../${2:-el-hostal-parte1.mp4}"
