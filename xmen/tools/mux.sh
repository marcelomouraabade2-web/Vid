#!/bin/sh
# junta vídeo + mixagem, normaliza para -14 LUFS (padrão do YouTube)
set -e
ffmpeg -y -v error -i build/video_mudo.mp4 -i build/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "loudnorm=I=-14:TP=-1.0:LRA=11" -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest \
  out/x-men_historia_completa.mp4
