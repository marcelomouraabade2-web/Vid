# A Origem do Doutor Destino nas HQs — vídeo animado

Vídeo explicativo horizontal (1920×1080, 24 fps, ~6min19s) em português do Brasil, no estilo de animação de referência: cenários 3D low-poly com sombreamento chapado e personagens cartoon 2D de olhos grandes "recortados" dentro do cenário, com narração, dublagem dos personagens, legendas, letreiros, trilha e efeitos sonoros.

Arquivo final: `out/origem_doutor_destino.mp4`

## Estrutura narrativa

| Bloco | Planos | Conteúdo |
|---|---|---|
| Abertura | s01–s03 + título | Destino no trono da Latvéria; gancho e apresentação |
| 1 · Os bastidores | s04–s07 | Stan Lee e Jack Kirby; estreia em *Fantastic Four* #5 (jul/1962); origem completa em *Fantastic Four Annual* #2 (1964) |
| 2 · Latvéria | s08–s19 | Família romani; Werner (curandeiro) e Cynthia (feiticeira); o Barão; fuga na nevasca e morte de Werner; o baú da mãe |
| 3 · O gênio | s20–s30 | Fama, bolsa nos EUA, Reed Richards, a máquina, o erro de cálculo, a explosão e a expulsão |
| 4 · A máscara | s31–s37 | Tibete, os monges, a armadura, a máscara em brasa, o trono da Latvéria, imunidade diplomática, a obsessão por Reed |
| 5 · Curiosidades | s38–s40 | "Doutor" sem diploma; a cicatriz pequena segundo Kirby; *Triumph and Torment* (1989) |
| Encerramento | s41–s43 | Síntese do personagem e chamada final |

Texto integral em [`roteiro.json`](roteiro.json); direção de cada plano em [`src/shots.js`](src/shots.js).

## Elenco de vozes (ElevenLabs, modelo eleven_v4)

Narrador: Mateus · Doutor Destino: Leonardo (Deep & Resonant) · Victor jovem: Will Brian · Werner: Manoel Lopes · Reed Richards: João Matheus · O Barão: Mauricio Nocce.

## Como gerar

```bash
npm install                                  # (na raiz) three.js + fontes
python3 doom/tools/fetch_audio.py <respostas>  # baixa as falas e as marcações de palavras
cd doom
python3 tools/build_timeline.py              # tempos, legendas e sincronia labial → build/timeline.js
node tools/render.mjs --stills 10,40,90      # quadros de conferência
node tools/render.mjs --workers 3            # vídeo mudo → build/video_mudo.mp4
python3 tools/mix.py                         # trilha + efeitos + vozes → build/mix.wav
ffmpeg -i build/video_mudo.mp4 -i build/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -c:a aac -b:a 192k out/origem_doutor_destino.mp4
```

## Notas de conteúdo

- Fatos centrais conforme *Fantastic Four* #5 (1962) e *Fantastic Four Annual* #2 (1964). Detalhes como a máscara vestida em brasa vêm de recontagens posteriores e são apresentados assim no vídeo.
- A afirmação de Jack Kirby sobre a cicatriz pequena é amplamente citada em entrevistas e textos sobre o personagem; convém conferir a fonte primária antes de publicar.
- Doutor Destino e personagens relacionados © Marvel. Trabalho informativo de fã, com arte original, sem uso de páginas ou ilustrações das revistas.
