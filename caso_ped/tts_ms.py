# Voz neural Microsoft (edge-tts) com marcação de palavras → mp3 + json
import asyncio, edge_tts, json, sys, ssl, os
import edge_tts.communicate as _C
_C.SSL_CTX = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
os.environ.setdefault('SSL_CERT_FILE', '/root/.ccr/ca-bundle.crt')
async def gen(text, out, voice='pt-BR-FranciscaNeural', rate='+4%'):
    c = edge_tts.Communicate(text, voice, rate=rate, boundary='WordBoundary')
    W = []
    with open(out + '.mp3', 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio': f.write(ch['data'])
            elif ch['type'] == 'WordBoundary': W.append({'text': ch['text'], 'start': round(ch['offset'] / 1e7, 3), 'end': round((ch['offset'] + ch['duration']) / 1e7, 3)})
    json.dump(W, open(out + '.json', 'w'), ensure_ascii=False)
    return W
if __name__ == '__main__':
    W = asyncio.run(gen(sys.argv[1], sys.argv[2], *(sys.argv[3:4] or [])))
    print(len(W), W[:4])
