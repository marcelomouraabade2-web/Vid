-- Med por Gen Z — FASE 5: reorganização, plantão, sala vermelha, imagens, newsletter, dúvidas e primeiros conteúdos.
-- Supabase → SQL Editor → New query → cole tudo → Run. Pode rodar de novo sem problema (não apaga seus outros materiais).

-- ═════════ PARTE 1 — novo tipo de material: imagem comentada ═════════
alter table public.materials drop constraint if exists materials_kind_check;
alter table public.materials add constraint materials_kind_check
  check (kind in ('resumo','texto','flashcards','dica','video','pdf','link','questoes','trilha','caso','glossario','imagem'));

-- ═════════ PARTE 2 — newsletter (com consentimento, LGPD) ═════════
create table if not exists public.newsletter (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  nome text,
  consentimento boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.newsletter enable row level security;
drop policy if exists "qualquer um se inscreve" on public.newsletter;
create policy "qualquer um se inscreve" on public.newsletter for insert to anon, authenticated with check (consentimento);
drop policy if exists "admin ve inscritos" on public.newsletter;
create policy "admin ve inscritos" on public.newsletter for select using (public.is_admin());
drop policy if exists "admin apaga inscritos" on public.newsletter;
create policy "admin apaga inscritos" on public.newsletter for delete using (public.is_admin());
grant insert on public.newsletter to anon, authenticated;
grant select, delete on public.newsletter to authenticated;

-- ═════════ PARTE 3 — "mande sua dúvida" ═════════
create table if not exists public.duvidas (
  id uuid primary key default gen_random_uuid(),
  nome text,
  email text,
  materia text,
  texto text not null check (length(texto) between 5 and 3000),
  respondida boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.duvidas enable row level security;
drop policy if exists "qualquer um pergunta" on public.duvidas;
create policy "qualquer um pergunta" on public.duvidas for insert to anon, authenticated with check (not respondida);
drop policy if exists "admin le duvidas" on public.duvidas;
create policy "admin le duvidas" on public.duvidas for select using (public.is_admin());
drop policy if exists "admin marca duvidas" on public.duvidas;
create policy "admin marca duvidas" on public.duvidas for update using (public.is_admin());
drop policy if exists "admin apaga duvidas" on public.duvidas;
create policy "admin apaga duvidas" on public.duvidas for delete using (public.is_admin());
grant insert on public.duvidas to anon, authenticated;
grant select, update, delete on public.duvidas to authenticated;

-- ═════════ PARTE 4 — ranking da sala vermelha (simulador) ═════════
-- Guarda só o primeiro nome, a pontuação e o tempo. Nada de e-mail no ranking.
create table if not exists public.sim_resultados (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  caso text not null,
  nome text,
  pontos int not null check (pontos between 0 and 1000),
  segundos int not null check (segundos between 0 and 36000),
  created_at timestamptz not null default now()
);
alter table public.sim_resultados enable row level security;
drop policy if exists "aluno grava resultado" on public.sim_resultados;
create policy "aluno grava resultado" on public.sim_resultados for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "todos veem ranking" on public.sim_resultados;
create policy "todos veem ranking" on public.sim_resultados for select using (true);
revoke all on public.sim_resultados from anon, authenticated;
grant select (id, caso, nome, pontos, segundos, created_at) on public.sim_resultados to anon, authenticated;
grant insert (caso, nome, pontos, segundos) on public.sim_resultados to authenticated;

-- ═════════ PARTE 5 — primeiros conteúdos (gasometria, ABCDE, engasgo) e a trilha de emergência ═════════
do $do$
declare
  g_res uuid; g_q uuid; g_fc uuid; g_caso uuid; a_res uuid; a_fc uuid; e_res uuid; glo uuid;
begin
  delete from public.materials where title in (
    'Gasometria arterial em 5 passos', 'Questões: gasometria arterial', 'Flashcards: gasometria arterial',
    'Caso: jovem com diabetes, vômitos e respiração rápida', 'ABCDE do paciente grave', 'Flashcards: ABCDE do paciente grave',
    'Engasgo (OVACE): o que fazer', 'Trilha: emergência do zero');

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Gasometria arterial em 5 passos', 'Ciclo Clínico › Medicina Intensiva', 'resumo', 'pH, distúrbio primário, compensação, ânion gap e oxigenação, na ordem certa.', $t$## Valores de referência
| Parâmetro | Referência |
|---|---|
| pH | 7,35 a 7,45 |
| PaCO₂ | 35 a 45 mmHg |
| HCO₃⁻ | 22 a 26 mEq/L |
| BE | −2 a +2 |
| PaO₂ | 80 a 100 mmHg (ar ambiente, adulto) |
| SatO₂ | ≥ 95% |

> Os valores variam um pouco entre laboratórios e livros. Use sempre a referência do seu serviço.

## Passo 1: o pH
- **< 7,35**: acidemia.
- **> 7,45**: alcalemia.
- **Normal com PaCO₂ e HCO₃⁻ alterados**: pense em distúrbio misto.

## Passo 2: o distúrbio primário
Olhe quem "explica" o pH.
- Acidemia com **HCO₃⁻ baixo**: acidose metabólica.
- Acidemia com **PaCO₂ alta**: acidose respiratória.
- Alcalemia com **HCO₃⁻ alto**: alcalose metabólica.
- Alcalemia com **PaCO₂ baixa**: alcalose respiratória.

## Passo 3: a compensação esperada
| Distúrbio | Resposta esperada |
|---|---|
| Acidose metabólica | PaCO₂ = 1,5 × HCO₃⁻ + 8 (± 2) — fórmula de Winter |
| Alcalose metabólica | PaCO₂ ≈ 0,7 × HCO₃⁻ + 21 (± 2) |
| Acidose respiratória aguda | HCO₃⁻ sobe cerca de 1 para cada 10 de PaCO₂ |
| Acidose respiratória crônica | HCO₃⁻ sobe cerca de 3,5 para cada 10 de PaCO₂ |
| Alcalose respiratória aguda | HCO₃⁻ cai cerca de 2 para cada 10 de PaCO₂ |
| Alcalose respiratória crônica | HCO₃⁻ cai cerca de 4 a 5 para cada 10 de PaCO₂ |

Se o valor medido foge da faixa esperada, existe um **segundo distúrbio** associado.

## Passo 4: o ânion gap (AG)
- **AG = Na⁺ − (Cl⁻ + HCO₃⁻)**. Normal: cerca de 8 a 12.
- **Corrija pela albumina:** some 2,5 ao AG para cada 1 g/dL de albumina abaixo de 4.
- **AG alto**: cetoacidose, acidose lática, insuficiência renal, intoxicações.
- **AG normal (hiperclorêmica)**: diarreia, acidose tubular renal, excesso de soro fisiológico.
- **Delta/delta** (no AG alto): (AG − 12) ÷ (24 − HCO₃⁻). Abaixo de 1 sugere acidose de AG normal associada; acima de 2 sugere alcalose metabólica associada.

## Passo 5: a oxigenação
- **Relação P/F = PaO₂ ÷ FiO₂** (FiO₂ em fração: 21% = 0,21).
- Nos critérios de Berlim para SDRA (com PEEP ≥ 5): **≤ 300 leve, ≤ 200 moderada, ≤ 100 grave**.
- P/F baixa só classifica SDRA se os outros critérios estiverem presentes.

## 🎯 Como cai na prova
Caso de jovem com diabetes tipo 1, vômitos e taquipneia: pH 7,25, PaCO₂ 26, HCO₃⁻ 12, Na 138, Cl 100. Winter: 1,5 × 12 + 8 = 26 ± 2, compensado. AG = 138 − 112 = 26, alto. Resposta: **acidose metabólica de AG elevado, compensada**, compatível com cetoacidose diabética.

## ⚠️ Pegadinhas
- Nunca pule o passo 3: é ele que revela o distúrbio misto.
- AG "normal" com albumina baixa pode esconder uma acidose de AG alto.
- Gasometria venosa não serve para avaliar oxigenação.

## 📚 Referências
- Harrison's Principles of Internal Medicine, capítulo de distúrbios ácido-básicos (edição mais recente).
- The ARDS Definition Task Force. Acute Respiratory Distress Syndrome: The Berlin Definition. JAMA, 2012.$t$, true, true)
  returning id into g_res;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Questões: gasometria arterial', 'Ciclo Clínico › Medicina Intensiva', 'questoes', 'Treine os 5 passos com gabarito comentado.', $t$# Gasometria
1. Paciente com pH 7,25, PaCO₂ 26 mmHg e HCO₃⁻ 12 mEq/L. Qual é o distúrbio primário?
a) Acidose respiratória
*b) Acidose metabólica
c) Alcalose metabólica
d) Alcalose respiratória
e) Gasometria normal
> Há acidemia (pH < 7,35) e o HCO₃⁻ está baixo: o distúrbio primário é metabólico. A PaCO₂ baixa é a compensação respiratória.

2. No mesmo paciente (HCO₃⁻ 12), qual é a PaCO₂ esperada pela fórmula de Winter?
a) 12 ± 2
b) 18 ± 2
*c) 26 ± 2
d) 35 ± 2
e) 40 ± 2
> Winter: PaCO₂ = 1,5 × HCO₃⁻ + 8 ± 2 = 1,5 × 12 + 8 = 26 ± 2. Como a PaCO₂ medida foi 26, a compensação está adequada.

3. Na 138, Cl 100 e HCO₃⁻ 12. Quanto vale o ânion gap e como ele se classifica?
a) 14, normal
b) 18, limítrofe
*c) 26, elevado
d) 38, elevado
e) 10, normal
> AG = Na − (Cl + HCO₃) = 138 − (100 + 12) = 26. Acima de cerca de 12, é elevado: pense em cetoacidose, acidose lática, insuficiência renal ou intoxicação.

4. PaO₂ de 90 mmHg com FiO₂ de 50%. Qual é a relação P/F?
a) 45
*b) 180
c) 300
d) 450
e) 90
> P/F = PaO₂ ÷ FiO₂ = 90 ÷ 0,5 = 180. Se os demais critérios de Berlim estiverem presentes, corresponde a SDRA moderada (≤ 200).

5. Ânion gap calculado de 10 com albumina de 2 g/dL. Qual é o AG corrigido?
a) 10
b) 12,5
*c) 15
d) 20
e) 8
> Corrigido = AG + 2,5 × (4 − albumina) = 10 + 2,5 × 2 = 15. O AG que parecia normal, na verdade, está elevado.$t$, true, true)
  returning id into g_q;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Flashcards: gasometria arterial', 'Ciclo Clínico › Medicina Intensiva', 'flashcards', 'Referências e fórmulas para decorar de vez.', $t$# Referências
Faixa normal do pH? :: 7,35 a 7,45.
Faixa normal da PaCO₂? :: 35 a 45 mmHg.
Faixa normal do HCO₃⁻? :: 22 a 26 mEq/L.
# Fórmulas
Fórmula de Winter? :: PaCO₂ esperada = 1,5 × HCO₃⁻ + 8 (± 2), na acidose metabólica.
Como calcular o ânion gap? :: AG = Na⁺ − (Cl⁻ + HCO₃⁻). Normal: cerca de 8 a 12.
Como corrigir o ânion gap pela albumina? :: Some 2,5 para cada 1 g/dL de albumina abaixo de 4.
O que é a relação P/F? :: PaO₂ dividida pela FiO₂ em fração (21% = 0,21).
Cortes de P/F nos critérios de Berlim? :: ≤ 300 leve, ≤ 200 moderada, ≤ 100 grave (com PEEP ≥ 5 e demais critérios).
# Raciocínio
Acidemia com HCO₃⁻ baixo indica? :: Acidose metabólica.
Acidemia com PaCO₂ alta indica? :: Acidose respiratória.
Causas clássicas de acidose com AG alto? :: Cetoacidose, acidose lática, insuficiência renal e intoxicações.
Causas de acidose com AG normal? :: Diarreia, acidose tubular renal e excesso de soro fisiológico (hiperclorêmica).$t$, true, true)
  returning id into g_fc;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Caso: jovem com diabetes, vômitos e respiração rápida', 'Ciclo Clínico › Medicina Intensiva', 'caso', 'Você interpreta a gasometria passo a passo.', $t$[inicio]
Paciente de 19 anos, com diabetes tipo 1, chega ao pronto-socorro com vômitos há 1 dia e dor abdominal. FC 118, FR 32, PA 104/66, SpO₂ 97%.
Gasometria arterial: pH 7,25 · PaCO₂ 26 · HCO₃⁻ 12 · Na 138 · Cl 100 · PaO₂ 98 em ar ambiente.

Qual é o primeiro passo da interpretação?
- Olhar o pH -> ph | ✅ Sempre comece pelo pH: ele diz se há acidemia ou alcalemia.
- Calcular logo o ânion gap -> pulou | ❌ O ânion gap vem depois. Sem o pH você não sabe nem qual distúrbio investigar.

[pulou]
❌ Você pulou etapas. Volte e siga a ordem: pH, distúrbio primário, compensação, ânion gap e oxigenação.

[ph]
pH 7,25: acidemia. Quem explica a acidemia?
- O HCO₃⁻ baixo: acidose metabólica -> winter | ✅ HCO₃⁻ de 12 explica a acidemia. A PaCO₂ baixa é resposta compensatória.
- A PaCO₂ baixa: acidose respiratória -> erroresp | ❌ PaCO₂ baixa causaria alcalose, não acidose.

[erroresp]
❌ Na acidose respiratória a PaCO₂ está alta. Aqui ela está baixa porque o paciente hiperventila para compensar.

[winter]
Agora a compensação. Pela fórmula de Winter, qual PaCO₂ você espera?
- 26 ± 2 -> ag | ✅ 1,5 × 12 + 8 = 26. A PaCO₂ medida foi 26: compensação adequada, sem distúrbio respiratório associado.
- 40 ± 2 -> errowinter | ❌ 40 é a PaCO₂ normal, não a esperada para esse HCO₃⁻.

[errowinter]
❌ Use Winter: PaCO₂ = 1,5 × HCO₃⁻ + 8 ± 2.

[ag]
Calcule o ânion gap: Na 138, Cl 100, HCO₃⁻ 12.
- 26, elevado -> final | ✅ 138 − 112 = 26. Com a história clínica, o quadro é compatível com cetoacidose diabética.
- 14, normal -> erroag | ❌ Reveja a conta: Na − (Cl + HCO₃).

[erroag]
❌ AG = 138 − (100 + 12) = 26. Está elevado.

[final]
✅ Acidose metabólica de ânion gap elevado, compensada, com oxigenação normal (P/F ≈ 467). O quadro sugere cetoacidose diabética. Confirme com glicemia e cetonas e siga o protocolo da sua instituição.$t$, true, true)
  returning id into g_caso;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('ABCDE do paciente grave', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'A sequência que organiza o primeiro minuto de qualquer paciente grave.', $t$## Regra de ouro
Avalie e trate **na ordem**. Só avance para a próxima letra depois de resolver o problema da anterior. Se o paciente piorar, **volte ao A**.

## A: vias aéreas
- **Avalie:** ele fala? Há ronco, estridor, secreção ou corpo estranho?
- **Trate:** aspire, posicione (elevação do mento ou tração da mandíbula) e, se preciso, garanta a via aérea definitiva.
- **No trauma:** proteja a coluna cervical.

## B: respiração
- **Avalie:** frequência respiratória, SpO₂, expansibilidade, ausculta e desvio de traqueia.
- **Trate:** ofereça oxigênio conforme a saturação. Suspeite e trate o pneumotórax hipertensivo.

## C: circulação
- **Avalie:** pulso, pressão arterial, enchimento capilar, pele e sangramentos.
- **Trate:** controle hemorragias, faça dois acessos venosos calibrosos e reposição volêmica conforme o protocolo.

## D: neurológico
- **Avalie:** escala de Coma de Glasgow e pupilas.
- **Nunca esqueça a glicemia capilar.**

## E: exposição
- **Avalie:** retire a roupa e examine o corpo todo em busca de lesões.
- **Trate:** previna a hipotermia com cobertores e fluidos aquecidos.

## 💡 Macetes
- No trauma, muitos protocolos usam **XABCDE**: o X é o controle da hemorragia exsanguinante, antes do A.
- Reavalie sempre após cada intervenção.

## ⚠️ Pegadinhas
- Não avance para o B com a via aérea obstruída.
- Hipotermia piora a coagulação: o E também trata.

## 📚 Referências
- ATLS (Advanced Trauma Life Support), American College of Surgeons, edição mais recente.
- Resuscitation Council UK. The ABCDE approach.$t$, true, true)
  returning id into a_res;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Flashcards: ABCDE do paciente grave', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'A sequência do paciente grave, letra por letra.', $t$# Sequência
O que significa cada letra do ABCDE? :: A vias aéreas, B respiração, C circulação, D neurológico, E exposição.
O que é o X do XABCDE? :: Controle da hemorragia exsanguinante, antes do A, no trauma.
O que fazer se o paciente piorar? :: Voltar ao A e reavaliar tudo.
# Letras
No A, o que proteger no trauma? :: A coluna cervical.
Quais emergências do B não podem passar? :: Pneumotórax hipertensivo e hipoxemia.
O que fazer no C? :: Controlar sangramentos, dois acessos venosos calibrosos e reposição volêmica conforme protocolo.
Qual exame não pode faltar no D? :: Glicemia capilar (além de Glasgow e pupilas).
Por que prevenir hipotermia no E? :: Porque a hipotermia piora a coagulação e o prognóstico.$t$, true, true)
  returning id into a_fc;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Engasgo (OVACE): o que fazer', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Obstrução de vias aéreas por corpo estranho no adulto e no bebê.', $t$## Reconheça
- **Obstrução leve:** a pessoa tosse com força e consegue falar. Incentive a tosse e observe.
- **Obstrução grave:** não consegue falar, tossir nem respirar; pode levar as mãos ao pescoço. Aja imediatamente.

## Adulto e criança consciente
- Peça ajuda e ligue para o **192 (SAMU)**.
- Faça **compressões abdominais** (manobra de Heimlich): por trás da vítima, punho acima do umbigo, puxando para dentro e para cima.
- Algumas diretrizes (como a europeia) alternam **5 golpes nas costas e 5 compressões abdominais**. Siga a diretriz adotada no seu curso ou serviço.
- Em gestantes e pessoas obesas: compressões no **tórax**, e não no abdome.

## Bebê (menor de 1 ano) consciente
- Apoie o bebê de bruços no antebraço, com a cabeça mais baixa que o corpo.
- **5 golpes nas costas**, entre as escápulas.
- Vire e faça **5 compressões torácicas** com dois dedos no centro do peito.
- Repita até desobstruir ou o bebê ficar inconsciente.
- **Nunca faça compressões abdominais no bebê.**

## Se ficar inconsciente
- Coloque no chão, chame o socorro e **inicie a RCP** começando pelas compressões.
- Ao abrir a via aérea, olhe a boca: retire o objeto só se estiver visível. **Não faça varredura às cegas.**

## ⚠️ Pegadinhas
- Dar tapas nas costas de quem tosse bem pode piorar. Na obstrução leve, só incentive a tosse.
- Após a desobstrução, a vítima deve ser avaliada por um médico.

## 📚 Referências
- American Heart Association. Guidelines for CPR and ECC (versão mais recente).
- European Resuscitation Council Guidelines (versão mais recente).$t$, true, true)
  returning id into e_res;

  select id into glo from public.materials where kind = 'glossario' and title = 'Glossário de urgência e emergência' limit 1;

  insert into public.materials (title, category, kind, description, body, is_free, published) values
  ('Trilha: emergência do zero', 'Ciclo Clínico › Urgência e Emergência', 'trilha', 'Um roteiro de 7 dias para chegar ao primeiro plantão sabendo por onde começar.',
   '# Dia 1: o vocabulário' || chr(10) || coalesce('@' || glo, 'Leia o glossário de urgência e emergência (menu Estudar → Glossário).') || chr(10) ||
   'Dica: leia em voz alta os termos que você não conhece.' || chr(10) || chr(10) ||
   '# Dia 2: ABCDE' || chr(10) || '@' || a_res || chr(10) || '@' || a_fc || chr(10) || chr(10) ||
   '# Dia 3: treino do ABCDE' || chr(10) || 'Dica: abra Plantão → Checklist ABCDE e faça o primeiro minuto cronometrado três vezes.' || chr(10) || chr(10) ||
   '# Dia 4: engasgo' || chr(10) || '@' || e_res || chr(10) || chr(10) ||
   '# Dia 5: gasometria' || chr(10) || '@' || g_res || chr(10) || '@' || g_fc || chr(10) || chr(10) ||
   '# Dia 6: treino de gasometria' || chr(10) || '@' || g_q || chr(10) || '@' || g_caso || chr(10) || chr(10) ||
   '# Dia 7: sala vermelha' || chr(10) || 'Dica: jogue o caso da semana em Praticar → Sala vermelha e tente entrar no ranking.',
   true, true);
end
$do$;
