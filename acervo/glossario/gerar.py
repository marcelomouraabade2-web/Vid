# Gera o glossário do Med por Gen Z: SQL (uma colada no Supabase), .txt por disciplina e um .md completo
import unicodedata, collections, json
G = {}
for m in ('termos1', 'termos2', 'termos3'): G.update(__import__(m).G)
sem = lambda s: unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().upper()
todos = collections.Counter(t.lower() for l in G.values() for t, _ in l)
dup = [t for t, n in todos.items() if n > 1]
assert not dup, dup
def corpo(l):
    out, cur = [], None
    for t, d in sorted(l, key=lambda x: sem(x[0])):
        L = sem(t)[0]
        if L != cur: out.append(f'# {L}'); cur = L
        out.append(f'{t} :: {d}')
    return '\n'.join(out)
sql = ['-- Glossário médico completo do Med por Gen Z', '-- Cole no Supabase → SQL Editor → Run. Cria um material "glossario" por disciplina (grátis e publicado).', '-- Se rodar de novo, apaga antes os glossários com os mesmos títulos (não mexe em outros materiais).', 'begin;']
md = ['# Glossário médico — Med por Gen Z', '']
n = 0
for i, ((tit, cat, desc), l) in enumerate(G.items(), 1):
    b = corpo(l); n += len(l)
    q = lambda s: "'" + s.replace("'", "''") + "'"
    sql.append(f"delete from public.materials where kind = 'glossario' and title = {q(tit)};")
    sql.append(f"insert into public.materials (title, category, kind, description, body, is_free, published) values ({q(tit)}, {q(cat)}, 'glossario', {q(desc)}, $gl${b}$gl$, true, true);")
    open(f'{i:02d}_{sem(tit).lower().replace(" ", "_").replace("glossario_de_", "")}.txt', 'w').write(f'TÍTULO: {tit}\nDISCIPLINA: {cat}\nTIPO: glossario\nDESCRIÇÃO: {desc}\n\n{b}\n')
    md += [f'## {tit.replace("Glossário de ", "").capitalize()} ({len(l)} termos)', f'*{cat}*', ''] + [f'- **{t}**: {d}' for t, d in sorted(l, key=lambda x: sem(x[0]))] + ['']
sql.append('commit;')
open('glossario.sql', 'w').write('\n'.join(sql) + '\n'); open('GLOSSARIO_COMPLETO.md', 'w').write('\n'.join(md))
json.dump({k[0]: corpo(v) for k, v in G.items()}, open('/tmp/claude-0/s/992101507851/scratchpad/gl.json', 'w'), ensure_ascii=False)
print(len(G), 'materiais,', n, 'termos')
