-- Med por Gen Z — FASE 4: página "Quem faz" com foto e informações dos administradores.
-- Supabase → SQL Editor → New query → cole tudo → Run. Pode rodar de novo sem problema.
create table if not exists public.equipe (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  papel text, formacao text, instituicao text, registro text, bio text,
  foto_url text, instagram text, linkedin text, lattes text, site text,
  ordem int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.equipe enable row level security;
drop policy if exists "todos veem a equipe" on public.equipe;
create policy "todos veem a equipe" on public.equipe for select using (true);
drop policy if exists "admin gerencia equipe" on public.equipe;
create policy "admin gerencia equipe" on public.equipe for all using (public.is_admin()) with check (public.is_admin());
grant select on public.equipe to anon, authenticated;
grant insert, update, delete on public.equipe to authenticated;
