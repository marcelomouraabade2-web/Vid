-- Med por Gen Z — Consulta à IA: controle de uso diário
-- Rode UMA vez no Supabase → SQL Editor → New query → Run.

create table if not exists public.ia_uso (
  user_id uuid not null references auth.users on delete cascade,
  dia date not null default (now() at time zone 'America/Sao_Paulo')::date,
  n int not null default 0,
  primary key (user_id, dia)
);
alter table public.ia_uso enable row level security;
drop policy if exists "ve o proprio uso" on public.ia_uso;
create policy "ve o proprio uso" on public.ia_uso for select to authenticated using (user_id = auth.uid());

-- soma 1 pergunta; devolve o total do dia, ou NULL se já bateu o limite
create or replace function public.ia_registrar(uid uuid, limite int) returns int
language plpgsql security definer set search_path = public as $$
declare v int; d date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  insert into ia_uso (user_id, dia, n) values (uid, d, 1)
  on conflict (user_id, dia) do update set n = ia_uso.n + 1 where ia_uso.n < limite
  returning n into v;
  return v;
end $$;

-- devolve 1 pergunta quando a IA falha
create or replace function public.ia_devolver(uid uuid) returns void
language sql security definer set search_path = public as $$
  update ia_uso set n = greatest(n - 1, 0)
  where user_id = uid and dia = (now() at time zone 'America/Sao_Paulo')::date;
$$;

-- só a função do servidor (service_role) pode chamar
revoke all on function public.ia_registrar(uuid, int) from public, anon, authenticated;
revoke all on function public.ia_devolver(uuid) from public, anon, authenticated;
grant execute on function public.ia_registrar(uuid, int) to service_role;
grant execute on function public.ia_devolver(uuid) to service_role;
