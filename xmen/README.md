# A história completa dos X-Men — especial animado (YouTube, 1920×1080, 30 fps, ~27 min)

Canal: **Eu Tô Desocupado**. Narração neural offline (Piper, voz `pt_BR-faber`), trilha e efeitos sintetizados, animação 2D em canvas.

## Recursos visuais recorrentes
- **Cartões de personagem**: nome, ator, poderes e papel.
- **Placar "Quem ficou?"**: quem morreu ou sobreviveu ao fim de cada filme.
- **Relógio cronológico**: odômetro do ano da história a cada salto no tempo, mais o ano fixo no canto da tela.
- **Mapa das realidades**: azul = linha original · amarelo = linha alterada (após 1973) · cinza = Logan (ambígua) · roxo = multiverso/MCU.
- Cabeçalho com o filme atual (nº/14) e a cor da linha temporal; barra dos 14 filmes no topo.

## Como gerar
```bash
npm install                                  # fontes (na raiz do repositório)
pip install piper-tts scipy                  # + vozes em xmen/voices/ (Hugging Face rhasspy/piper-voices, pt_BR)
cd xmen
node tools/export.mjs                        # roteiro → frases faladas (com mapa de pronúncia)
python3 tools/tts.py faber 0.93 build/audio2 # narração
node tools/timeline.mjs                      # linha do tempo (blocos, legendas, efeitos)
python3 tools/audio.py                       # trilha + efeitos + mixagem (build/mix.wav)
node tools/render.mjs --stills 10,60,300     # quadros de conferência
node tools/render.mjs --fps 30 --workers 4   # vídeo mudo (~70 min)
./tools/mux.sh                               # out/x-men_historia_completa.mp4 (−14 LUFS)
```
Roteiro e direção visual: `script.mjs`. Para trocar a voz, use `cadu` ou `jeff` no `tts.py`; a linha do tempo se ajusta sozinha.

## Extras em `out/`
`miniatura.png` (1280×720) · `legendas_pt-BR.srt` · `capitulos.txt` · `descricao_youtube.txt`
