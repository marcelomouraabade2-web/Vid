-- ATUALIZAÇÃO: novos tipos (Texto, Flashcards, Dica) e registro do aceite dos termos.
-- Cole no Supabase: SQL Editor → New query → Run. Pode rodar mais de uma vez sem problema.

-- 1) Novos tipos de material
alter table public.materials drop constraint if exists materials_kind_check;
alter table public.materials add constraint materials_kind_check
  check (kind in ('resumo','texto','flashcards','dica','video','pdf','link'));

-- 2) Perfil: colunas do aceite (LGPD) e cadastro automático atualizado
alter table public.profiles add column if not exists marketing boolean default false;
alter table public.profiles add column if not exists termos_versao text;
alter table public.profiles add column if not exists aceite_em timestamptz;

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
