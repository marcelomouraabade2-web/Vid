# Gera os resumos do Ciclo Clínico: SVG (imagens próprias), SQL para o Supabase e Markdown para leitura.
# Uso: python3 gerar.py  → cria ../img/resumos/*.svg, resumos_ciclo_clinico.sql e saida/*.md
import unicodedata, re, os, importlib, glob, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import svg
from mapa import MAPA
RESUMO_GRATIS = False      # resumos completos: só para membros (mude para True para liberar)
TREINO_GRATIS = True       # flashcards e questões: grátis (amostra para atrair)
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()).strip('-')
q = lambda s: "'" + s.replace("'", "''") + "'"
temas = []
for f in sorted(glob.glob('temas*.py')):
    temas += importlib.import_module(f[:-3]).T
grupo = {m: g for g, ms in MAPA.items() for m in ms}
os.makedirs('../img/resumos', exist_ok=True); os.makedirs('saida', exist_ok=True)
sql = ['-- Resumos do Ciclo Clínico — Med por Gen Z', '-- Cole no Supabase → SQL Editor → Run. Pode rodar de novo: apaga e recria os materiais com os mesmos títulos.', 'begin;']
def ins(tit, cat, kind, desc, body, free):
    sql.append(f"delete from public.materials where kind = '{kind}' and title = {q(tit)};")
    sql.append(f"insert into public.materials (title, category, kind, description, body, is_free, published) values ({q(tit)}, {q(cat)}, '{kind}', {q(desc)}, $rs${body}$rs$, {'true' if free else 'false'}, true);")
por_mat = {}
for t in temas:
    assert t['m'] in grupo, t['m']
    assert len({x['t'] for x in temas}) == len(temas), 'título repetido'
    s = slug(t['t']); cat = f"Ciclo Clínico › {t['m']}"
    tipo, tit, dados, fonte = t['fig']
    open(f'../img/resumos/{s}.svg', 'w').write(svg.fluxo(tit, dados, fonte) if tipo == 'fluxo' else svg.quadro(tit, dados, fonte))
    corpo = t['corpo'].replace('{FIG}', f'![{tit}](img/resumos/{s}.svg)')
    assert '{FIG}' not in corpo and '## 📚 Referências' in corpo, t['t']
    ins(t['t'], cat, 'resumo', t['d'], corpo, RESUMO_GRATIS)
    fl = f"# {t['t']}\n" + '\n'.join(f'{a} :: {b}' for a, b in t['flash'])
    ins(f"Flashcards: {t['t']}", cat, 'flashcards', f"Revisão rápida de {t['t'].lower()}.", fl, TREINO_GRATIS)
    qs = t['quest'].strip()
    assert qs.count('\n*') == qs.count('\n1.') + qs.count('\n2.') + qs.count('\n3.') + qs.count('\n4.') + qs.count('\n5.') + (1 if qs.startswith('1.') else 0), t['t']
    ins(f"Questões: {t['t']}", cat, 'questoes', f"Questões comentadas de {t['t'].lower()}.", f"# {t['t']}\n" + qs, TREINO_GRATIS)
    por_mat.setdefault(t['m'], []).append(t)
    md = f"# {t['t']}\n*{cat}*\n\n" + corpo.replace('](img/', '](../../img/') + '\n\n## Flashcards\n' + '\n'.join(f'- **{a}**: {b}' for a, b in t['flash']) + '\n\n## Questões\n' + qs + '\n'
    open(f"saida/{slug(t['m'])}--{s}.md", 'w').write(md)
# mapa do ciclo clínico (material grátis, tipo texto)
from cobertura import COBRE
cobertos = set()
for t in temas:
    for (m, a) in COBRE.get(t['t'], []) + t.get('cobre', []):
        assert m in grupo and a in dict(MAPA[grupo[m]][m]), (t['t'], m, a)
        cobertos.add((m, a))
sem = [t['t'] for t in temas if t['t'] not in COBRE and not t.get('cobre')]
assert not sem, sem
linhas = ['O que estudar em cada matéria do Ciclo Clínico, por prioridade de prova.', '', '> **Prioridade** é uma estimativa editorial com base no que mais aparece em provas de residência, Revalida e ENAMED: 🔴 cai muito · 🟡 cai às vezes · ⚪ cai pouco. ✅ = já tem resumo no site.', '',
          '> Base: Matriz de Referência do Inep para Revalida e ENAMED (Portaria Inep nº 540/2020 e matriz comum de 2025), Diretrizes Curriculares Nacionais de Medicina e temas frequentes em provas de residência.', '']
ic = {'A': '🔴', 'M': '🟡', 'B': '⚪'}
for g, ms in MAPA.items():
    linhas.append(f'## {g}')
    for m, ass in ms.items():
        linhas.append(f'### {m}')
        for a, p in sorted(ass, key=lambda x: 'AMB'.index(x[1])):
            linhas.append(f"- {ic[p]} {a}{' ✅' if (m, a) in cobertos else ''}")
        linhas.append('')
mapa_md = '\n'.join(linhas)
ins('Mapa do Ciclo Clínico: o que estudar', 'Ciclo Clínico › Medicina Baseada em Evidências', 'texto', 'Todas as matérias do ciclo clínico e seus assuntos, por prioridade de prova.', mapa_md, True)
open('MAPA_CICLO_CLINICO.md', 'w').write('# Mapa do Ciclo Clínico — Med por Gen Z\n\n' + mapa_md)
# trilha: primeiro resumo de cada matéria
sql.append('commit;')
open('resumos_ciclo_clinico.sql', 'w').write('\n'.join(sql) + '\n')
print(len(temas), 'temas →', 3 * len(temas) + 1, 'materiais;', sum(len(a) for ms in MAPA.values() for a in ms.values()), 'assuntos no mapa;', len(por_mat), 'matérias com resumo')
