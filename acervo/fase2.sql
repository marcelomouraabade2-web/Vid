-- Med por Gen Z — atualização: questões, trilhas, selos, "atualizado em" e progresso do aluno.
-- Rode UMA vez no Supabase → SQL Editor → New query → cole tudo → Run. Pode rodar de novo sem problema.

-- 1) novos tipos de material: questões e trilha
alter table public.materials drop constraint if exists materials_kind_check;
alter table public.materials add constraint materials_kind_check
  check (kind in ('resumo','texto','flashcards','dica','video','pdf','link','questoes','trilha'));

-- 2) selos (alto rendimento, cai muito, nível residência) e data de atualização
alter table public.materials add column if not exists selos text[] default '{}';
alter table public.materials add column if not exists updated_at timestamptz;

-- 3) vitrine pública passa a mostrar selos e data de atualização (o conteúdo continua protegido)
create or replace view public.catalog as
  select id, title, category, kind, description, is_free, created_at, selos, updated_at
  from public.materials where published;
grant select on public.catalog to anon, authenticated;

-- 4) progresso de cada aluno (estudados, favoritos, sequência de dias, revisão, questões)
create table if not exists public.aluno_dados (
  user_id uuid primary key references auth.users on delete cascade default auth.uid(),
  dados jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);
alter table public.aluno_dados enable row level security;
drop policy if exists "aluno le os seus dados" on public.aluno_dados;
create policy "aluno le os seus dados" on public.aluno_dados for select to authenticated using (user_id = auth.uid());
drop policy if exists "aluno cria os seus dados" on public.aluno_dados;
create policy "aluno cria os seus dados" on public.aluno_dados for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "aluno atualiza os seus dados" on public.aluno_dados;
create policy "aluno atualiza os seus dados" on public.aluno_dados for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.aluno_dados to authenticated;
