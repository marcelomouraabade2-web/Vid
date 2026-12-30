-- Acervo de materiais: estrutura do banco, regras de acesso e armazenamento de arquivos.
-- Cole tudo no Supabase em: SQL Editor → New query → Run.
-- Não precisa editar nada. A primeira conta criada no site vira administradora.

create extension if not exists pgcrypto;

create table if not exists public.admins (
  email text primary key
);

create table if not exists public.members (
  email text primary key,
  nome text,
  expires_at date,           -- vazio = acesso sem prazo
  created_at timestamptz default now()
);

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  kind text not null default 'resumo' check (kind in ('resumo','texto','flashcards','dica','video','pdf','link','questoes','trilha')),
  description text,
  body text,                 -- texto do resumo (aceita Markdown)
  video_url text,            -- YouTube, Vimeo ou link direto
  file_path text,            -- arquivo enviado (PDF, imagem ou vídeo)
  is_free boolean default false,
  published boolean default true,
  created_at timestamptz default now()
);

-- Quem é administrador / quem tem acesso (a partir do e-mail do login)
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (
    select 1 from members
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
      and (expires_at is null or expires_at >= current_date)
  );
$$;

-- Vitrine pública: só título, categoria e descrição (o conteúdo fica protegido)
create or replace view public.catalog as
  select id, title, category, kind, description, is_free, created_at
  from public.materials where published;
grant select on public.catalog to anon, authenticated;

alter table public.admins enable row level security;
alter table public.members enable row level security;
alter table public.materials enable row level security;

drop policy if exists "admin lista admins" on public.admins;
create policy "admin lista admins" on public.admins for select using (public.is_admin());

drop policy if exists "ver membro" on public.members;
create policy "ver membro" on public.members for select
  using (public.is_admin() or email = lower(coalesce(auth.jwt() ->> 'email', '')));
drop policy if exists "admin gerencia membros" on public.members;
create policy "admin gerencia membros" on public.members for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "ler materiais" on public.materials;
create policy "ler materiais" on public.materials for select
  using (public.is_admin() or (published and (is_free or public.is_member())));
drop policy if exists "admin gerencia materiais" on public.materials;
create policy "admin gerencia materiais" on public.materials for all
  using (public.is_admin()) with check (public.is_admin());

-- Arquivos (privados: só abrem por link temporário para quem tem acesso)
insert into storage.buckets (id, name, public) values ('materiais', 'materiais', false)
  on conflict (id) do nothing;

drop policy if exists "ler arquivos" on storage.objects;
create policy "ler arquivos" on storage.objects for select using (
  bucket_id = 'materiais' and (
    public.is_member() or exists (
      select 1 from public.materials m where m.file_path = storage.objects.name and m.is_free and m.published
    )
  )
);
drop policy if exists "admin envia arquivos" on storage.objects;
create policy "admin envia arquivos" on storage.objects for insert with check (bucket_id = 'materiais' and public.is_admin());
drop policy if exists "admin altera arquivos" on storage.objects;
create policy "admin altera arquivos" on storage.objects for update using (bucket_id = 'materiais' and public.is_admin());
drop policy if exists "admin apaga arquivos" on storage.objects;
create policy "admin apaga arquivos" on storage.objects for delete using (bucket_id = 'materiais' and public.is_admin());

-- Administrador: a PRIMEIRA conta criada no site vira administradora automaticamente.
create or replace function public.first_admin() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.admins) then
    insert into public.admins (email) values (lower(new.email));
  end if;
  return new;
end $$;
drop trigger if exists first_admin on auth.users;
create trigger first_admin after insert on auth.users for each row execute function public.first_admin();

-- Permissões (projetos novos do Supabase não liberam tabelas novas automaticamente)
grant usage on schema public to anon, authenticated;
grant select on public.materials to anon, authenticated;
grant insert, update, delete on public.materials to authenticated;
grant select, insert, update, delete on public.members to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin(), public.is_member() to anon, authenticated;

-- Atualizações posteriores (questões, trilhas, selos, progresso do aluno): rode também o fase2.sql.
-- Fase 3 (casos clínicos, glossário, agendamento, reportar erro, questão do dia, indicação, imagens): rode também o fase3.sql.
-- Fase 4 (página Quem faz com fotos): rode também o fase4.sql.
