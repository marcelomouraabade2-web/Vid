-- PERFIL DOS ALUNOS: nome, faculdade, ingresso, formatura e telefone.
-- Cole no Supabase: SQL Editor → New query → Run. Não precisa editar nada.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  nome text,
  faculdade text,
  ingresso text,
  formatura text,
  telefone text,
  consent boolean default false,
  marketing boolean default false,
  termos_versao text,
  aceite_em timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.profiles add column if not exists marketing boolean default false;
alter table public.profiles add column if not exists termos_versao text;
alter table public.profiles add column if not exists aceite_em timestamptz;
alter table public.profiles enable row level security;

drop policy if exists "ver perfil" on public.profiles;
create policy "ver perfil" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "criar perfil" on public.profiles;
create policy "criar perfil" on public.profiles for insert with check (id = auth.uid());
drop policy if exists "editar perfil" on public.profiles;
create policy "editar perfil" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
grant select, insert, update on public.profiles to authenticated;

create or replace function public.novo_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, nome, faculdade, ingresso, formatura, telefone, consent, marketing, termos_versao, aceite_em)
  values (new.id, lower(new.email), new.raw_user_meta_data->>'nome', new.raw_user_meta_data->>'faculdade',
          new.raw_user_meta_data->>'ingresso', new.raw_user_meta_data->>'formatura',
          new.raw_user_meta_data->>'telefone', coalesce((new.raw_user_meta_data->>'consent')::boolean, false),
          coalesce((new.raw_user_meta_data->>'marketing')::boolean, false), new.raw_user_meta_data->>'termos_versao',
          coalesce((new.raw_user_meta_data->>'aceite_em')::timestamptz, now()))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists novo_perfil on auth.users;
create trigger novo_perfil after insert on auth.users for each row execute function public.novo_perfil();

insert into public.profiles (id, email) select id, lower(email) from auth.users on conflict (id) do nothing;
