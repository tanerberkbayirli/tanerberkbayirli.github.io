-- Bakıcılık v2.1. Run as the database owner in a dedicated Supabase project.
-- Fresh installation or in-place migration of the previous farms table.
begin;
create schema if not exists bakicilik_private;
revoke all on schema bakicilik_private from public, anon, authenticated;
create table if not exists bakicilik_private.farms (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  owner_hash bytea not null check (octet_length(owner_hash)=32),
  created_at timestamptz not null default now()
);
alter table bakicilik_private.farms
  add column if not exists game_state jsonb,
  add column if not exists revision bigint not null default 0,
  add column if not exists last_request uuid;
-- Keep legacy identity codes readable. New farms use 100 random bits.
alter table bakicilik_private.farms drop constraint if exists farms_code_check;
alter table bakicilik_private.farms add constraint farms_code_check
  check (code ~ '^[A-HJ-NP-Z2-9]{6}([A-HJ-NP-Z2-9]{14})?$');
alter table bakicilik_private.farms enable row level security;
revoke all on table bakicilik_private.farms from public, anon, authenticated;
-- Retire the original identity-only entry points without dropping any data.
do $m$
declare f regprocedure;
begin
  for f in select p.oid::regprocedure from pg_catalog.pg_proc p
     where p.pronamespace='public'::regnamespace and p.proname in
     ('bakicilik_create_farm','bakicilik_get_farm','bakicilik_owns_farm','bakicilik_rename_farm')
  loop execute format('revoke all on function %s from public, anon, authenticated',f); end loop;
end $m$;

-- Only state v1 fields used by this game may enter the visit snapshot.
create or replace function bakicilik_private.exact_keys(o jsonb, names text[])
returns boolean language sql immutable set search_path='' as $$
  select coalesce(jsonb_typeof(o)='object' and o ?& names and o - names = '{}'::jsonb,false)
$$;
create or replace function bakicilik_private.amount(v jsonb, m int)
returns boolean language sql immutable set search_path='' as $$
  select coalesce(case when jsonb_typeof(v)='number' then
    v::numeric between 0 and m and trunc(v::numeric)=v::numeric else false end,false)
$$;
create or replace function bakicilik_private.label(v jsonb, m int)
returns boolean language sql immutable set search_path='' as $$
  select coalesce(jsonb_typeof(v)='string' and char_length(v#>>'{}') between 1 and m
     and btrim(v#>>'{}')<>'' and (v#>>'{}') !~ '[[:cntrl:]]',false)
$$;
create or replace function bakicilik_private.stamp(v jsonb)
returns boolean language plpgsql stable set search_path='' as $$
begin
  return coalesce(jsonb_typeof(v)='string' and (v#>>'{}') ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}([.][0-9]{1,6})?Z$'
    and isfinite((v#>>'{}')::timestamptz),false);
exception when data_exception then return false;
end $$;
create or replace function bakicilik_private.valid_state(s jsonb, c text)
returns boolean language plpgsql stable set search_path='' as $$
declare a jsonb; n jsonb; i jsonb; k text; ids text[]:='{}';
begin
  if s is null or octet_length(s::text)>65536 or
     not bakicilik_private.exact_keys(s,array['farmCode','version','createdAt','updatedAt','coins','animals','decorations','tasks','inventory'])
     or s->'version' is distinct from '1'::jsonb or s->'farmCode' is distinct from to_jsonb(c)
     or not bakicilik_private.stamp(s->'createdAt') or not bakicilik_private.stamp(s->'updatedAt')
     or not bakicilik_private.amount(s->'coins',999999)
     or jsonb_typeof(s->'animals')<>'array' or jsonb_array_length(s->'animals') not between 1 and 12
     or jsonb_typeof(s->'decorations')<>'array' or jsonb_array_length(s->'decorations')>100 then return false; end if;
  for a in select value from jsonb_array_elements(s->'animals') loop
    n:=a->'needs';
    if not bakicilik_private.exact_keys(a,array['id','species','name','createdAt','careXp','trust','needs','accessory','personality'])
      or not bakicilik_private.label(a->'id',64) or a->>'id'=any(ids)
      or not bakicilik_private.label(a->'name',24) or not bakicilik_private.stamp(a->'createdAt')
      or coalesce(a->>'species','') not in ('seal','cat')
      or coalesce(a->>'personality','') not in ('curious','playful','gentle','sleepy','cheerful')
      or (a->'accessory'<>'null'::jsonb and a->>'accessory' not in ('bow','hat','scarf'))
      or not bakicilik_private.amount(a->'careXp',1000000) or not bakicilik_private.amount(a->'trust',100)
      or not bakicilik_private.exact_keys(n,array['hunger','happiness','cleanliness','energy']) then return false; end if;
    ids:=array_append(ids,a->>'id');
    if exists(select 1 from jsonb_each(n) where not bakicilik_private.amount(value,100)) then return false;end if;
  end loop;
  ids:='{}';
  for a in select value from jsonb_array_elements(s->'decorations') loop
    if not bakicilik_private.exact_keys(a,array['id','type','x','z','rotation'])
      or not bakicilik_private.label(a->'id',64) or a->>'id'=any(ids)
      or coalesce(a->>'type','') not in ('tree','pool','path','toy') then return false;end if;
    ids:=array_append(ids,a->>'id');
    foreach k in array array['x','z','rotation'] loop
      if jsonb_typeof(a->k)<>'number' or abs((a->k)::numeric)>(case when k='rotation' then 360 else 100 end)
      then return false;end if;
    end loop;
  end loop;
  a:=s->'tasks'; i:=s->'inventory';
  if not bakicilik_private.exact_keys(a,array['completed','progress'])
    or not bakicilik_private.exact_keys(a->'progress',array['totalCareActions','feeds','plays','cleans','rests','pets','adoptions'])
    or exists(select 1 from jsonb_each(a->'progress') where not bakicilik_private.amount(value,1000000))
    or jsonb_typeof(a->'completed')<>'object'
    or not bakicilik_private.exact_keys(i,array['items','accessories','decorations'])
    or jsonb_typeof(i->'items')<>'object' or jsonb_typeof(i->'decorations')<>'object'
    or jsonb_typeof(i->'accessories')<>'array' then return false;end if;
  for k,n in select key,value from jsonb_each(a->'completed') loop
    if k<>'welcome' or (n<>'true'::jsonb and not bakicilik_private.stamp(n) and not bakicilik_private.amount(n,1000000)) then return false; end if;
  end loop;
  if exists(select 1 from jsonb_each(i->'items') where key<>'fish' or not bakicilik_private.amount(value,9999))
    or exists(select 1 from jsonb_each(i->'decorations') where key not in ('pool','tree','path','toy') or not bakicilik_private.amount(value,999))
    or exists(select 1 from jsonb_array_elements(i->'accessories') x where jsonb_typeof(x.value)<>'string' or x.value#>>'{}' not in ('hat','bow','scarf'))
    or (select count(distinct value) from jsonb_array_elements(i->'accessories'))<>jsonb_array_length(i->'accessories')
  then return false;end if;
  return true;
exception when data_exception then return false;
end $$;

-- Only this private function has elevated privileges. Keep its schema unexposed.
create or replace function bakicilik_private.sync(
 p_action text, p_code text, p_token text, p_name text, p_state jsonb, p_revision bigint, p_request uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
  f bakicilik_private.farms%rowtype;
  h bytea;
  owns boolean:=false;
  inserted boolean:=false;
begin
  if p_action is null or p_action not in ('read','create','save','rename')
    or p_code is null or p_code !~ '^[A-HJ-NP-Z2-9]{6}([A-HJ-NP-Z2-9]{14})?$' or (p_action='create' and char_length(p_code)<>20)
  then return jsonb_build_object('error','invalid'); end if;
  if p_token ~ '^[0-9a-f]{64}$' then h:=sha256(convert_to(p_token,'UTF8')); end if;
  if p_action<>'read' and (h is null or p_request is null or p_revision is null or p_revision<0)
  then return jsonb_build_object('error','denied'); end if;
  if p_action in ('create','rename') and (p_name is null or char_length(btrim(p_name)) not between 1 and 40 or p_name ~ '[[:cntrl:]]')
  then return jsonb_build_object('error','invalid'); end if;
  if p_action='create' then
    if p_revision<>0 or not bakicilik_private.valid_state(p_state,p_code) then return jsonb_build_object('error','invalid');end if;
    insert into bakicilik_private.farms(code,name,owner_hash,game_state,revision,last_request)
      values(p_code,btrim(p_name),h,p_state,1,p_request)
      on conflict(code) do nothing returning * into f;
    inserted:=found;
  end if;
  if p_action='read' then
    select * into f from bakicilik_private.farms where code=p_code;
    if not found then return jsonb_build_object('error','missing');end if;
    if p_revision=f.revision and f.game_state is not null then
      return jsonb_build_object('code',p_code,'unchanged',true,'revision',f.revision);
    end if;
  elsif not inserted then
    select * into f from bakicilik_private.farms where code=p_code for update;
    if not found then return jsonb_build_object('error','denied');end if;
  end if;
  owns:=coalesce(h=f.owner_hash,false);
  if p_action='create' and not inserted and (not owns or f.last_request is distinct from p_request or f.game_state is distinct from p_state or f.name is distinct from btrim(p_name))
  then return jsonb_build_object('error','occupied');end if;
  if p_action in ('save','rename') then
    if not owns then return jsonb_build_object('error','denied');end if;
    if f.last_request=p_request then
      if (p_action='save' and p_state is distinct from f.game_state) or (p_action='rename' and btrim(p_name) is distinct from f.name)
      then return jsonb_build_object('error','conflict');end if;
    else
      if f.revision<>p_revision then return jsonb_build_object('error','conflict');end if;
      if (p_action='save' or f.game_state is null) and not bakicilik_private.valid_state(p_state,p_code)
      then return jsonb_build_object('error','invalid');end if;
      -- Reject a fresh starter snapshot over an existing farm, even if the revision was copied.
      if p_action='save' and f.game_state is not null and (
         p_state->'createdAt' is distinct from f.game_state->'createdAt'
         or exists (
           select 1 from jsonb_array_elements(f.game_state->'animals') old_pet
           where not exists(select 1 from jsonb_array_elements(p_state->'animals') new_pet
             where new_pet->'id'=old_pet->'id' and new_pet->'createdAt'=old_pet->'createdAt'
             and new_pet->'species'=old_pet->'species' and (new_pet->'careXp')::numeric >= (old_pet->'careXp')::numeric)
         )
      ) then return jsonb_build_object('error','invalid'); end if;
      update bakicilik_private.farms
        set game_state=case when p_action='save' or f.game_state is null then p_state else f.game_state end,
            name=case when p_action='rename' then btrim(p_name) else f.name end,
            revision=f.revision+1,last_request=p_request
        where code=p_code and owner_hash=h and revision=p_revision returning * into f;
      if not found then return jsonb_build_object('error','conflict');end if;
    end if;
  end if;
  return jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at,
     'owner',owns,'state',f.game_state,'revision',f.revision,
     'receipt',case when owns then f.last_request else null end);
end $$;
revoke all on all functions in schema bakicilik_private from public,anon,authenticated;
grant usage on schema bakicilik_private to anon,authenticated;
grant execute on function bakicilik_private.sync(text,text,text,text,jsonb,bigint,uuid) to anon,authenticated;
create or replace function public.bakicilik_sync(
 p_action text, p_code text, p_token text, p_name text, p_state jsonb, p_revision bigint, p_request uuid
) returns jsonb language sql security invoker set search_path='' as $$
  select bakicilik_private.sync(p_action,p_code,p_token,p_name,p_state,p_revision,p_request)
$$;
revoke all on function public.bakicilik_sync(text,text,text,text,jsonb,bigint,uuid) from public;
grant execute on function public.bakicilik_sync(text,text,text,text,jsonb,bigint,uuid) to anon,authenticated;
notify pgrst,'reload schema';
commit;
