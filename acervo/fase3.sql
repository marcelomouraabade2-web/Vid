-- Med por Gen Z — FASE 3: casos clínicos, glossário, agendamento, "revisado em", reportar erro,
-- "me avise quando sair", questão do dia, indicação, painel de números e imagens nos flashcards.
-- Supabase → SQL Editor → New query. Pode colar tudo de uma vez OU uma PARTE por vez (no celular, prefira por partes).
-- Pode rodar de novo sem problema.

-- ═════════ PARTE 1 — novos tipos e campos dos materiais ═════════
alter table public.materials drop constraint if exists materials_kind_check;
alter table public.materials add constraint materials_kind_check
  check (kind in ('resumo','texto','flashcards','dica','video','pdf','link','questoes','trilha','caso','glossario'));
alter table public.materials add column if not exists revisado_em date;
alter table public.materials add column if not exists publish_at timestamptz;

create or replace view public.catalog as
  select id, title, category, kind, description, is_free, created_at, selos, updated_at, revisado_em, publish_at
  from public.materials where published and (publish_at is null or publish_at <= now());
grant select on public.catalog to anon, authenticated;

drop policy if exists "ler materiais" on public.materials;
create policy "ler materiais" on public.materials for select
  using (public.is_admin() or (published and (publish_at is null or publish_at <= now()) and (is_free or public.is_member())));

-- ═════════ PARTE 2 — reportar erro e "me avise quando sair" ═════════
create table if not exists public.reportes (
  id uuid primary key default gen_random_uuid(),
  material_id uuid,
  titulo text,
  texto text not null check (char_length(texto) between 3 and 4000),
  user_id uuid default auth.uid() references auth.users on delete set null,
  email text default lower(auth.jwt()->>'email'),
  resolvido boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reportes enable row level security;
drop policy if exists "aluno reporta" on public.reportes;
create policy "aluno reporta" on public.reportes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "admin le reportes" on public.reportes;
create policy "admin le reportes" on public.reportes for select using (public.is_admin());
drop policy if exists "admin resolve reportes" on public.reportes;
create policy "admin resolve reportes" on public.reportes for update using (public.is_admin());
drop policy if exists "admin apaga reportes" on public.reportes;
create policy "admin apaga reportes" on public.reportes for delete using (public.is_admin());

create table if not exists public.avisos (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  email text default lower(auth.jwt()->>'email'),
  categoria text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, categoria)
);
alter table public.avisos enable row level security;
drop policy if exists "aluno pede aviso" on public.avisos;
create policy "aluno pede aviso" on public.avisos for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "ver avisos" on public.avisos;
create policy "ver avisos" on public.avisos for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "admin apaga avisos" on public.avisos;
create policy "admin apaga avisos" on public.avisos for delete using (public.is_admin());

-- ═════════ PARTE 3 — questão do dia (% de acerto, sem mostrar quem respondeu) ═════════
create table if not exists public.questao_dia (
  dia date not null,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  acertou boolean not null,
  created_at timestamptz not null default now(),
  primary key (dia, user_id)
);
alter table public.questao_dia enable row level security;
drop policy if exists "aluno responde o dia" on public.questao_dia;
create policy "aluno responde o dia" on public.questao_dia for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "aluno ve a sua resposta" on public.questao_dia;
create policy "aluno ve a sua resposta" on public.questao_dia for select using (user_id = auth.uid());

create or replace function public.questao_dia_stats(d date) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('total', count(*), 'acertos', count(*) filter (where acertou)) from public.questao_dia where dia = d;
$$;
grant execute on function public.questao_dia_stats(date) to anon, authenticated;

-- ═════════ PARTE 4 — indicação e painel de números ═════════
alter table public.profiles add column if not exists indicado_por text;

create or replace function public.novo_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, nome, faculdade, ingresso, formatura, telefone, consent, marketing, termos_versao, aceite_em, indicado_por)
  values (new.id, lower(new.email), new.raw_user_meta_data->>'nome', new.raw_user_meta_data->>'faculdade',
          new.raw_user_meta_data->>'ingresso', new.raw_user_meta_data->>'formatura',
          new.raw_user_meta_data->>'telefone', coalesce((new.raw_user_meta_data->>'consent')::boolean, false),
          coalesce((new.raw_user_meta_data->>'marketing')::boolean, false), new.raw_user_meta_data->>'termos_versao',
          coalesce((new.raw_user_meta_data->>'aceite_em')::timestamptz, now()),
          left(new.raw_user_meta_data->>'indicado_por', 40))
  on conflict (id) do nothing;
  return new;
end $$;

drop policy if exists "admin le dados dos alunos" on public.aluno_dados;
create policy "admin le dados dos alunos" on public.aluno_dados for select using (public.is_admin());

-- ═════════ PARTE 5 — imagens (flashcards e resumos). Só o administrador envia; qualquer pessoa vê. ═════════
insert into storage.buckets (id, name, public) values ('imagens', 'imagens', true)
  on conflict (id) do update set public = true;
drop policy if exists "ver imagens" on storage.objects;
create policy "ver imagens" on storage.objects for select using (bucket_id = 'imagens');
drop policy if exists "admin envia imagens" on storage.objects;
create policy "admin envia imagens" on storage.objects for insert with check (bucket_id = 'imagens' and public.is_admin());
drop policy if exists "admin altera imagens" on storage.objects;
create policy "admin altera imagens" on storage.objects for update using (bucket_id = 'imagens' and public.is_admin());
drop policy if exists "admin apaga imagens" on storage.objects;
create policy "admin apaga imagens" on storage.objects for delete using (bucket_id = 'imagens' and public.is_admin());

-- ═════════ PARTE 6 — permissões de acesso (sem isto aparece "permission denied for table") ═════════
grant select, insert, update, delete on public.reportes to authenticated;
grant select, insert, delete on public.avisos to authenticated;
grant select, insert on public.questao_dia to authenticated;
grant select, insert, update on public.aluno_dados to authenticated;
