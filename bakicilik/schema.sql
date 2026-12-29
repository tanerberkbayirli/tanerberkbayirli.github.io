-- Bakıcılık v0.1: install only in a dedicated Supabase project.
begin;
create schema if not exists bakicilik_private;
revoke all on schema bakicilik_private from public, anon, authenticated;
create table if not exists bakicilik_private.farms (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  owner_hash bytea not null check (octet_length(owner_hash)=32),
  created_at timestamptz not null default now()
);
alter table bakicilik_private.farms enable row level security;
revoke all on bakicilik_private.farms from public, anon, authenticated;

-- Only exact-code public lookup; no listing or owner hash exposed.
create or replace function public.bakicilik_get_farm(p_code text)
returns jsonb language sql stable security definer set search_path='' as $f$
  select jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at)
  from bakicilik_private.farms f where f.code=upper(btrim(p_code))
$f$;

create or replace function public.bakicilik_create_farm(p_name text,p_owner_token text)
returns jsonb language plpgsql security definer set search_path='' as $f$
declare
  alphabet constant text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  candidate text;
  bytes bytea;
  i integer;
  attempt integer;
  result jsonb;
begin
  if p_name is null or char_length(btrim(p_name)) not between 1 and 40
     or p_owner_token is null or p_owner_token !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid input' using errcode='22023';
  end if;
  for attempt in 1..32 loop
    candidate:='';
    bytes:=decode(replace(gen_random_uuid()::text,'-',''),'hex');
    for i in 0..5 loop
      candidate:=candidate||substr(alphabet,(get_byte(bytes,i)%32)+1,1);
    end loop;
    insert into bakicilik_private.farms as f(code,name,owner_hash)
      values(candidate,btrim(p_name),sha256(convert_to(p_owner_token,'UTF8')))
      on conflict (code) do nothing
      returning jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at) into result;
    if found then return result; end if;
  end loop;
  raise exception 'Code generation failed, retry' using errcode='40001';
end
$f$;

create or replace function public.bakicilik_owns_farm(p_code text,p_owner_token text)
returns boolean language sql stable security definer set search_path='' as $f$
  select coalesce(p_owner_token ~ '^[0-9a-f]{64}$' and exists(
    select 1 from bakicilik_private.farms f
      where f.code=upper(btrim(p_code))
      and f.owner_hash=sha256(convert_to(p_owner_token,'UTF8'))
  ),false)
$f$;

create or replace function public.bakicilik_rename_farm(p_code text,p_name text,p_owner_token text)
returns jsonb language plpgsql security definer set search_path='' as $f$
declare result jsonb;
begin
  if p_name is null or char_length(btrim(p_name)) not between 1 and 40
     or p_owner_token is null or p_owner_token !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid input' using errcode='22023';
  end if;
  update bakicilik_private.farms f set name=btrim(p_name)
    where f.code=upper(btrim(p_code))
    and f.owner_hash=sha256(convert_to(p_owner_token,'UTF8'))
    returning jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at) into result;
  if not found then raise exception 'Not authorized' using errcode='42501'; end if;
  return result;
end
$f$;

revoke all on function public.bakicilik_get_farm(text) from public, anon, authenticated;
revoke all on function public.bakicilik_create_farm(text,text) from public, anon, authenticated;
revoke all on function public.bakicilik_owns_farm(text,text) from public, anon, authenticated;
revoke all on function public.bakicilik_rename_farm(text,text,text) from public, anon, authenticated;
grant execute on function public.bakicilik_get_farm(text) to anon, authenticated;
grant execute on function public.bakicilik_create_farm(text,text) to anon, authenticated;
grant execute on function public.bakicilik_owns_farm(text,text) to anon, authenticated;
grant execute on function public.bakicilik_rename_farm(text,text,text) to anon, authenticated;
commit;
notify pgrst, 'reload schema';
