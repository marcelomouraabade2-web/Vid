# Diagramas próprios (SVG) para os resumos: fluxogramas e quadros comparativos no visual do site.
import textwrap, html, re
COR = {'lime': '#c8f560', 'pink': '#ff8fab', 'sky': '#8fd3ff', 'sun': '#ffd84d', 'lilac': '#c9b6ff', 'red': '#ff7a66', 'mint': '#9ff0c4', 'white': '#ffffff', 'gray': '#eeeae0'}
W = 820
def _txt(x, y, linhas, size=17, peso=600, anchor='middle', cor='#111'):
    out = []
    for i, l in enumerate(linhas):
        out.append(f'<text x="{x}" y="{y + i * (size + 6)}" font-size="{size}" font-weight="{peso}" text-anchor="{anchor}" fill="{cor}">{html.escape(l)}</text>')
    return ''.join(out)
def _caixa(x, y, w, texto, cor='white', size=17, wrapc=None):
    linhas = []
    texto = re.sub(r'([≤≥<>=±×]) ', '\\1\u00a0', texto).replace(' min', '\u00a0min').replace(' h)', '\u00a0h)')
    for parte in texto.split('\n'):
        linhas += textwrap.wrap(parte, wrapc or max(12, int(w / (size * 0.56)))) or ['']
    h = 24 + len(linhas) * (size + 6)
    s = f'<rect x="{x + 5}" y="{y + 5}" width="{w}" height="{h}" rx="16" fill="#111"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{COR.get(cor, cor)}" stroke="#111" stroke-width="3"/>'
    s += _txt(x + w / 2, y + 12 + size, linhas, size)
    return s, h
def _seta(x1, y1, x2, y2):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2 - 8}" stroke="#111" stroke-width="3"/><path d="M{x2 - 8},{y2 - 12} L{x2},{y2} L{x2 + 8},{y2 - 12} Z" fill="#111"/>'
def _cab(titulo):
    return f'<rect x="0" y="0" width="{W}" height="64" fill="#111"/>' + _txt(24, 41, [titulo], 24, 800, 'start', '#fff')
def _doc(corpo, h, titulo, fonte):
    rod = _txt(W - 20, h - 14, [f'Med por Gen Z · esquema educativo · {fonte}'], 12, 500, 'end', '#555')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" aria-label="{html.escape(titulo)}" font-family="DM Sans, Segoe UI, Arial, sans-serif">'
            f'<rect width="{W}" height="{h}" rx="22" fill="#fbf8f1"/>{_cab(titulo)}{corpo}{rod}</svg>')
def fluxo(titulo, etapas, fonte='conferir diretriz vigente'):
    """etapas: lista; cada item é (texto, cor) ou lista de (texto, cor) para ramos lado a lado."""
    y, corpo, prev = 90, '', None
    for et in etapas:
        ramos = et if isinstance(et, list) else [et]
        n = len(ramos); gap = 18; w = (W - 60 - gap * (n - 1)) / n
        hs, xs = [], []
        for i, (t, c) in enumerate(ramos):
            x = 30 + i * (w + gap); s, h = _caixa(x, y, w, t, c, 17 if n < 3 else 15); corpo += s; hs.append(h); xs.append(x + w / 2)
        if prev is not None:
            py, pxs = prev
            for cx in xs:
                src = min(pxs, key=lambda p: abs(p - cx)) if len(pxs) > 1 else pxs[0]
                corpo = _seta(src, py + 6, cx, y) + corpo if src == cx else f'<path d="M{src},{py + 6} L{src},{(py + y) / 2} L{cx},{(py + y) / 2} L{cx},{y - 8}" fill="none" stroke="#111" stroke-width="3"/><path d="M{cx - 8},{y - 12} L{cx},{y} L{cx + 8},{y - 12} Z" fill="#111"/>' + corpo
        prev = (y + max(hs), xs); y += max(hs) + 44
    return _doc(corpo, y + 10, titulo, fonte)
def quadro(titulo, colunas, fonte='conferir diretriz vigente'):
    """colunas: lista de (cabeçalho, cor, [itens])."""
    n = len(colunas); gap = 16; w = (W - 60 - gap * (n - 1)) / n; y0 = 90; corpo = ''; hmax = 0
    size = 16 if n <= 3 else 14
    for i, (cab, cor, itens) in enumerate(colunas):
        x = 30 + i * (w + gap)
        c, hc = _caixa(x, y0, w, cab, cor, size + 2)
        yy = y0 + hc + 14; body = ''
        for it in itens:
            it = re.sub(r'([≤≥<>=±×]) ', '\\1\u00a0', it)
            linhas = textwrap.wrap(it, max(10, int((w - 30) / (size * 0.55))))
            body += f'<circle cx="{x + 16}" cy="{yy + size * 0.35 + 2}" r="4" fill="#111"/>' + _txt(x + 28, yy + size, linhas, size, 500, 'start')
            yy += len(linhas) * (size + 6) + 10
        hcol = yy - y0 + 6
        corpo += f'<rect x="{x}" y="{y0}" width="{w}" height="{hcol}" rx="16" fill="#fff" stroke="#111" stroke-width="3"/>' + c + body
        hmax = max(hmax, hcol)
    return _doc(corpo, y0 + hmax + 50, titulo, fonte)
