-- Bakıcılık v2.2. Run as the database owner in a dedicated Supabase project.
-- Fresh installation or in-place migration of existing farms (zero data deletion).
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
  add column if not exists team boolean not null default false,
  add column if not exists partner jsonb,
  add column if not exists recent uuid[] not null default '{}',
  add column if not exists game_state jsonb,
  add column if not exists reward_clock jsonb not null default '{}'::jsonb,
  add column if not exists revision bigint not null default 0,
  add column if not exists last_request uuid,
  add column if not exists generation integer not null default 0,
  add column if not exists last_care jsonb;

-- Keep legacy identity codes readable. New farms use 100 random bits (20 chars).
alter table bakicilik_private.farms drop constraint if exists farms_code_check;
alter table bakicilik_private.farms add constraint farms_code_check
  check (code ~ '^[A-HJ-NP-Z2-9]{6}([A-HJ-NP-Z2-9]{14})?$');
alter table bakicilik_private.farms enable row level security;
revoke all on table bakicilik_private.farms from public, anon, authenticated;

create unlogged table if not exists bakicilik_private.presence (
  code text not null, actor text not null, sample jsonb not null, seen timestamptz not null,
  primary key(code,actor)
);
create table if not exists bakicilik_private.gifts (
  code text not null, id uuid not null, sender text not null, kind text not null, note text not null,
  created timestamptz not null default now(), opened timestamptz, opener text,
  primary key(code,id)
);
create table if not exists bakicilik_private.receipts (
  code text not null, id uuid not null, expires timestamptz not null, primary key(code,id)
);

-- Visit membership & explicit care authorization (share code alone NEVER grants write access).
create table if not exists bakicilik_private.memberships (
  code text not null references bakicilik_private.farms(code) on delete cascade,
  actor text not null check (actor ~ '^[0-9a-f]{24}$'),
  role text not null check (role in ('visitor','care_guest')),
  status text not null check (status in ('pending','approved','revoked')),
  generation integer not null default 0,
  look jsonb,
  requested_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key(code,actor)
);

-- Separate 256-bit care invite tokens (stored hashed only, bound to generation & expiry).
create table if not exists bakicilik_private.invites (
  code text not null references bakicilik_private.farms(code) on delete cascade,
  invite_hash bytea not null check (octet_length(invite_hash)=32),
  generation integer not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked boolean not null default false,
  primary key(code,invite_hash)
);

alter table bakicilik_private.presence enable row level security;
alter table bakicilik_private.gifts enable row level security;
alter table bakicilik_private.receipts enable row level security;
alter table bakicilik_private.memberships enable row level security;
alter table bakicilik_private.invites enable row level security;
revoke all on bakicilik_private.presence, bakicilik_private.gifts, bakicilik_private.receipts,
  bakicilik_private.memberships, bakicilik_private.invites from public, anon, authenticated;

create index if not exists gifts_by_date on bakicilik_private.gifts(code,created desc);
create index if not exists receipts_expire on bakicilik_private.receipts(code,expires);
create index if not exists memberships_status_idx on bakicilik_private.memberships(code,status,updated_at desc);
create index if not exists invites_active_idx on bakicilik_private.invites(code,generation,revoked,expires_at);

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
    if k='welcome' then
      if n<>'true'::jsonb and not bakicilik_private.stamp(n) and not bakicilik_private.amount(n,1000000) then return false;end if;
    elsif k ~ '^pp_((feed|clean|play|pet|rest)_([0-9]|1[01])|rings|wool|light)$' then
      if not bakicilik_private.stamp(n) then return false;end if;
    elsif k ~ '^best_(rings|wool|light)$' then
      if not bakicilik_private.amount(n,6) then return false;end if;
    else return false;end if;
  end loop;
  if exists(select 1 from jsonb_each(i->'items') where key not in ('fish','kelp','grain') or not bakicilik_private.amount(value,9999))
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
  inv_h bytea;
  owns boolean:=false;
  guest_approved boolean:=false;
  can_care boolean:=false;
  member_status text:='visitor';
  inserted boolean:=false;
  opened_now boolean:=false;
  g jsonb; a jsonb; idx integer; spec record; act text;
  who text; actor_id text; target_actor text;
  partner_data jsonb; care_event jsonb; duo boolean:=false;
  reward text; cap int; diff int; clocks jsonb; tick bigint;
  avatar_id_val text; look_obj jsonb;
  members_json jsonb:='[]'::jsonb;
  pending_cnt integer:=0;
begin
  if p_action is null or p_action not in (
      'read','create','save','rename','care','team_on','team_off',
      'presence','send','open','leave',
      'visit_request','approve_guest','revoke_guest','create_invite','revoke_invites','redeem_invite'
    )
    or p_code is null or p_code !~ '^[A-HJ-NP-Z2-9]{6}([A-HJ-NP-Z2-9]{14})?$'
    or (p_action='create' and char_length(p_code)<>20)
  then return jsonb_build_object('error','invalid'); end if;

  if p_token ~ '^[0-9a-f]{64}$' then h:=sha256(convert_to(p_token,'UTF8')); end if;

  if p_action in ('create','save','rename','team_on','team_off','approve_guest','revoke_guest','create_invite','revoke_invites')
    and (h is null or p_request is null or p_revision is null or p_revision<0)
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
  elsif not inserted then
    select * into f from bakicilik_private.farms where code=p_code for update;
    if not found then return jsonb_build_object('error','denied');end if;
  end if;

  owns:=coalesce(h=f.owner_hash,false);

  if p_action='create' and not inserted and (not owns or f.last_request is distinct from p_request or f.game_state is distinct from p_state or f.name is distinct from btrim(p_name))
  then return jsonb_build_object('error','occupied');end if;

  -- Derive anonymous unforgeable per-farm actor ID when a player UUID is supplied.
  if p_state is not null and jsonb_typeof(p_state)='object' and coalesce((p_state->>'player') ~ '^[a-f0-9-]{36}$',false) then
    who:=p_state->>'player';
    actor_id:=left(encode(sha256(convert_to(p_code||':'||who,'UTF8')),'hex'),24);
  end if;

  if owns then
    member_status:='owner';
    can_care:=true;
  elsif actor_id is not null and char_length(p_code)=20 then
    select m.status into member_status
      from bakicilik_private.memberships m
      where m.code=p_code and m.actor=actor_id and m.generation=f.generation;
    if not found then member_status:='visitor'; end if;
    guest_approved:=(f.team and member_status='approved');
    can_care:=guest_approved;
  end if;

  -- Read shortcut: return lightweight unchanged reply only when revision matches.
  if p_action='read' then
    if owns then
      select coalesce(jsonb_agg(jsonb_build_object('actor',actor,'status',status,'role',role,'look',look,'requestedAt',requested_at) order by updated_at desc),'[]'::jsonb),
             count(*) filter (where status='pending')
        into members_json, pending_cnt
        from bakicilik_private.memberships where code=p_code and generation=f.generation and status in ('pending','approved');
    end if;
    if p_revision=f.revision and f.game_state is not null then
      return jsonb_build_object('code',p_code,'unchanged',true,'revision',f.revision,
        'generation',f.generation,'team',f.team,'owner',owns,'approved',guest_approved,
        'memberStatus',member_status,'lastCare',f.last_care,
        'members',case when owns then members_json else '[]'::jsonb end,
        'pendingRequests',case when owns then pending_cnt else 0 end);
    end if;
    return jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at,
      'owner',owns,'approved',guest_approved,'memberStatus',member_status,
      'state',f.game_state,'revision',f.revision,'generation',f.generation,
      'team',f.team,'lastCare',f.last_care,'receipt',case when owns then f.last_request else null end,
      'members',case when owns then members_json else '[]'::jsonb end,
      'pendingRequests',case when owns then pending_cnt else 0 end);
  end if;

  -- Visitor care-permission request (share code alone -> creates PENDING request only, never grants write).
  if p_action='visit_request' then
    if owns or actor_id is null or char_length(p_code)<>20 or f.game_state is null then
      return jsonb_build_object('error','denied'); end if;
    avatar_id_val:=nullif(p_state->>'avatarId','');
    if avatar_id_val is not null and avatar_id_val !~ '^[a-z0-9_-]{1,32}$' then avatar_id_val:=null; end if;
    look_obj:=jsonb_build_object(
      'look',case when bakicilik_private.amount(p_state->'look',63) then p_state->'look' else '0'::jsonb end,
      'avatarId',to_jsonb(avatar_id_val)
    );
    if member_status='approved' and f.team then
      return jsonb_build_object('code',p_code,'generation',f.generation,'revision',f.revision,'team',f.team,'approved',true,'memberStatus','approved');
    end if;
    insert into bakicilik_private.memberships(code,actor,role,status,generation,look,requested_at,updated_at)
      values(p_code,actor_id,'visitor','pending',f.generation,look_obj,clock_timestamp(),clock_timestamp())
      on conflict(code,actor) do update
        set role='visitor',
            status=case when bakicilik_private.memberships.status='approved' and bakicilik_private.memberships.generation=f.generation then 'approved' else 'pending' end,
            generation=f.generation,
            look=excluded.look,
            updated_at=clock_timestamp();
    return jsonb_build_object('code',p_code,'generation',f.generation,'revision',f.revision,'team',f.team,'approved',false,'memberStatus','pending');
  end if;

  -- Redeem a separate cryptographic care invite token (never the share code).
  if p_action='redeem_invite' then
    if actor_id is null or char_length(p_code)<>20 or f.game_state is null
      or not coalesce((p_state->>'inviteToken') ~ '^[0-9a-f]{64}$',false)
    then return jsonb_build_object('error','denied'); end if;
    inv_h:=sha256(convert_to(p_state->>'inviteToken','UTF8'));
    if not f.team or not exists(
      select 1 from bakicilik_private.invites
      where code=p_code and invite_hash=inv_h and generation=f.generation and not revoked and expires_at>now()
    ) then return jsonb_build_object('error','denied'); end if;
    avatar_id_val:=nullif(p_state->>'avatarId','');
    if avatar_id_val is not null and avatar_id_val !~ '^[a-z0-9_-]{1,32}$' then avatar_id_val:=null; end if;
    look_obj:=jsonb_build_object(
      'look',case when bakicilik_private.amount(p_state->'look',63) then p_state->'look' else '0'::jsonb end,
      'avatarId',to_jsonb(avatar_id_val)
    );
    insert into bakicilik_private.memberships(code,actor,role,status,generation,look,requested_at,updated_at)
      values(p_code,actor_id,'care_guest','approved',f.generation,look_obj,clock_timestamp(),clock_timestamp())
      on conflict(code,actor) do update
        set role='care_guest',status='approved',generation=f.generation,look=excluded.look,updated_at=clock_timestamp();
    return jsonb_build_object('code',p_code,'generation',f.generation,'revision',f.revision,'team',f.team,'approved',true,'memberStatus','approved');
  end if;

  -- Owner-only membership approval / revocation and separate invite management.
  if p_action in ('approve_guest','revoke_guest','create_invite','revoke_invites') then
    if not owns or char_length(p_code)<>20 or f.game_state is null then
      return jsonb_build_object('error','denied'); end if;
    if f.last_request is distinct from p_request and not exists(select 1 from bakicilik_private.receipts where code=p_code and id=p_request) then
      if p_revision<>f.revision then return jsonb_build_object('error','conflict'); end if;
      if p_action in ('approve_guest','revoke_guest') then
        target_actor:=p_state->>'actor';
        if target_actor is null or target_actor !~ '^[0-9a-f]{24}$' then return jsonb_build_object('error','invalid'); end if;
        if p_action='approve_guest' then
          if not f.team then
            update bakicilik_private.farms set team=true where code=p_code returning * into f;
          end if;
          insert into bakicilik_private.memberships(code,actor,role,status,generation,requested_at,updated_at)
            values(p_code,target_actor,'care_guest','approved',f.generation,clock_timestamp(),clock_timestamp())
            on conflict(code,actor) do update set role='care_guest',status='approved',generation=f.generation,updated_at=clock_timestamp();
        else
          update bakicilik_private.memberships set role='visitor',status='revoked',updated_at=clock_timestamp()
            where code=p_code and actor=target_actor;
        end if;
      elsif p_action='create_invite' then
        if not coalesce((p_state->>'inviteToken') ~ '^[0-9a-f]{64}$',false) then return jsonb_build_object('error','invalid'); end if;
        inv_h:=sha256(convert_to(p_state->>'inviteToken','UTF8'));
        if not f.team then
          update bakicilik_private.farms set team=true where code=p_code returning * into f;
        end if;
        insert into bakicilik_private.invites(code,invite_hash,generation,expires_at,revoked)
          values(p_code,inv_h,f.generation,now()+interval '24 hours',false)
          on conflict(code,invite_hash) do update set revoked=false,generation=f.generation,expires_at=excluded.expires_at;
      elsif p_action='revoke_invites' then
        update bakicilik_private.invites set revoked=true where code=p_code and not revoked;
      end if;
      delete from bakicilik_private.receipts where code=p_code and expires<now();
      insert into bakicilik_private.receipts values(p_code,p_request,now()+interval '8 days') on conflict do nothing;
      update bakicilik_private.farms set revision=revision+1,last_request=p_request where code=p_code returning * into f;
    end if;
    select coalesce(jsonb_agg(jsonb_build_object('actor',actor,'status',status,'role',role,'look',look,'requestedAt',requested_at) order by updated_at desc),'[]'::jsonb),
           count(*) filter (where status='pending')
      into members_json, pending_cnt
      from bakicilik_private.memberships where code=p_code and generation=f.generation and status in ('pending','approved');
    return jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at,
      'owner',true,'approved',true,'memberStatus','owner','state',f.game_state,
      'revision',f.revision,'generation',f.generation,'team',f.team,'lastCare',f.last_care,
      'receipt',p_request,'members',members_json,'pendingRequests',pending_cnt);
  end if;

  -- Live room presence (allowed for ALL visitors on 20-char farms; write actions still require can_care).
  if p_action in ('presence','send','open','leave') then
    if char_length(p_code)<>20 or f.game_state is null or actor_id is null then
      return jsonb_build_object('error','denied'); end if;
    if p_action in ('send','open') and (not can_care or (not owns and (p_state->'generation') is distinct from to_jsonb(f.generation))) then
      return jsonb_build_object('error','denied'); end if;

    if p_action='leave' then
      delete from bakicilik_private.presence where code=p_code and actor=actor_id;
    elsif p_action='presence' then
      avatar_id_val:=nullif(p_state->>'avatarId','');
      if not bakicilik_private.amount(p_state->'look',63)
        or (avatar_id_val is not null and avatar_id_val !~ '^[a-z0-9_-]{1,32}$')
        or coalesce(p_state->>'mode','') not in ('island','kitchen','play','away')
        or not bakicilik_private.amount(p_state->'x',16000)
        or not bakicilik_private.amount(p_state->'z',16000)
        or not bakicilik_private.amount(p_state->'yaw',6284)
      then return jsonb_build_object('error','invalid'); end if;
      delete from bakicilik_private.presence where code=p_code and seen<now()-interval '12 seconds';
      insert into bakicilik_private.presence(code,actor,sample,seen)
        values(p_code,actor_id,jsonb_build_object(
          'look',p_state->'look','avatarId',to_jsonb(avatar_id_val),
          'mode',p_state->>'mode','x',p_state->'x','z',p_state->'z','yaw',p_state->'yaw',
          'role',case when owns then 'owner' when guest_approved then 'care_guest' else 'visitor' end
        ),clock_timestamp())
        on conflict(code,actor) do update set sample=excluded.sample,seen=excluded.seen;
    elsif p_action='send' then
      if p_request is null or coalesce(p_state->>'kind','') not in ('star','leaf','shell')
        or jsonb_typeof(p_state->'note') is distinct from 'string'
        or char_length(p_state->>'note')>120 or p_state->>'note' ~ '[[:cntrl:]]'
      then return jsonb_build_object('error','invalid'); end if;
      if exists(select from bakicilik_private.gifts where code=p_code and id=p_request) then
        if not exists(select from bakicilik_private.gifts where code=p_code and id=p_request and sender=actor_id
          and kind=p_state->>'kind' and note=p_state->>'note') then return jsonb_build_object('error','conflict'); end if;
      else
        if (select count(*) from bakicilik_private.gifts where code=p_code and opened is null)>=24
          then return jsonb_build_object('error','full'); end if;
        insert into bakicilik_private.gifts(code,id,sender,kind,note) values(p_code,p_request,actor_id,p_state->>'kind',p_state->>'note');
      end if;
    elsif p_action='open' then
      update bakicilik_private.gifts set opened=clock_timestamp(),opener=actor_id
        where code=p_code and id=p_request and sender<>actor_id and opened is null;
      opened_now:=found;
      if not opened_now and not exists(select from bakicilik_private.gifts where code=p_code and id=p_request and opened is not null)
        then return jsonb_build_object('error','denied'); end if;
      delete from bakicilik_private.gifts where code=p_code and id in
        (select id from bakicilik_private.gifts where code=p_code and opened is not null order by opened desc offset 20);
    end if;

    if owns then
      select coalesce(jsonb_agg(jsonb_build_object('actor',actor,'status',status,'role',role,'look',look,'requestedAt',requested_at) order by updated_at desc),'[]'::jsonb),
             count(*) filter (where status='pending')
        into members_json, pending_cnt
        from bakicilik_private.memberships where code=p_code and generation=f.generation and status in ('pending','approved');
    end if;

    return jsonb_build_object(
      'code',p_code,'generation',f.generation,'revision',f.revision,'team',f.team,
      'owner',owns,'approved',guest_approved,'memberStatus',member_status,'selfActor',actor_id,
      'lastCare',f.last_care,'opened',opened_now,
      'peers',coalesce((select jsonb_agg(sample||jsonb_build_object('id',actor)) from bakicilik_private.presence
        where code=p_code and actor<>actor_id and seen>=clock_timestamp()-interval '12 seconds'),'[]'::jsonb),
      'letters',case when can_care then coalesce((select jsonb_agg(jsonb_build_object('id',id,'kind',kind,'mine',sender=actor_id,'opened',opened,
        'note',case when opened is not null or sender=actor_id then note else null end) order by created desc)
        from bakicilik_private.gifts where code=p_code and (p_action<>'presence' or p_state->'mail'='true'::jsonb)),'[]'::jsonb) else '[]'::jsonb end,
      'inbox',case when can_care then (select count(*) from bakicilik_private.gifts where code=p_code and sender<>actor_id and opened is null) else 0 end,
      'members',case when owns then members_json else '[]'::jsonb end,
      'pendingRequests',case when owns then pending_cnt else 0 end
    );
  end if;

  if p_action in ('team_on','team_off') then
    if not owns or char_length(p_code)<>20 then return jsonb_build_object('error','denied'); end if;
    if f.last_request is distinct from p_request then
      if p_revision<>f.revision then return jsonb_build_object('error','conflict'); end if;
      delete from bakicilik_private.gifts where code=p_code;
      update bakicilik_private.invites set revoked=true where code=p_code and not revoked;
      update bakicilik_private.memberships set status='revoked',role='visitor',updated_at=clock_timestamp()
        where code=p_code and status<>'revoked';
      update bakicilik_private.farms set generation=generation+1,team=(p_action='team_on'),revision=revision+1,last_request=p_request,partner=null
        where code=p_code returning * into f;
    end if;
  end if;

  -- Care action: owner OR explicitly approved/invited care guest only.
  -- Short/share code alone is NEVER sufficient. Locked current row computes all deltas.
  if p_action='care' then
    if f.game_state is null or p_request is null or actor_id is null then
      return jsonb_build_object('error','denied'); end if;
    if not owns and (not guest_approved or p_state->'generation' is distinct from to_jsonb(f.generation)) then
      return jsonb_build_object('error','denied'); end if;
    if p_request=any(f.recent) or exists(select from bakicilik_private.receipts where code=p_code and id=p_request) then
      return jsonb_build_object('code',f.code,'name',f.name,'generation',f.generation,'team',f.team,
        'state',f.game_state,'revision',f.revision,'owner',owns,'approved',guest_approved,
        'memberStatus',member_status,'lastCare',f.last_care,'receipt',p_request,'repeat',true);
    end if;
    if p_state ? 'at' then
      if not bakicilik_private.stamp(p_state->'at') or (p_state->>'at')::timestamptz not between now()-interval '7 days' and now()+interval '10 minutes'
        then return jsonb_build_object('error','expired'); end if;
    end if;
    if p_revision is null or p_revision>f.revision or p_revision<0 or (p_revision<f.revision-30 and not (p_state ? 'at'))
      then return jsonb_build_object('error','conflict'); end if;
    g:=f.game_state; act:=p_state->>'action';
    if act is null or act not in ('feed','clean','play','rest','pet') then
      return jsonb_build_object('error','invalid'); end if;
    select ordinal::int-1,pet into idx,a from jsonb_array_elements(g->'animals') with ordinality t(pet,ordinal)
      where pet->>'id'=p_state->>'animal';
    if not found then return jsonb_build_object('error','invalid'); end if;
    select * into spec from (values
      ('feed','feeds','hunger',12,10,4,'fish',28,6,4,0),
      ('clean','cleans','cleanliness',15,10,4,'kelp',0,8,0,32),
      ('play','plays','happiness',10,12,6,'grain',0,26,-8,-4),
      ('rest','rests','energy',10,8,3,'kelp',0,4,35,0),
      ('pet','pets','happiness',8,6,5,'grain',0,14,0,0)
    ) as choices(action,stat,need,pp,xp,trust,item,happyfood,happy,energy,clean) where action=act;
    tick:=floor(extract(epoch from clock_timestamp())*1000);
    reward:='pp_'||act||'_'||idx; clocks:=f.reward_clock;
    diff:=spec.pp;
    if (a#>>array['needs',spec.need])::int>=100 then diff:=(diff+1)/2; end if;
    if tick-coalesce((clocks->>reward)::bigint,0)<10000 then diff:=0; end if;
    if diff>0 then
      duo:=coalesce(p_state->>'delayed','false')<>'true' and coalesce(f.partner->>'actor'<>actor_id and f.partner->>'animal'=a->>'id' and f.partner->>'action'<>act
          and tick-(f.partner->>'tick')::bigint between 0 and 6000,false);
      partner_data:=case when duo or p_state->>'delayed'='true' then null else jsonb_build_object('actor',actor_id,'animal',a->>'id','action',act,'tick',tick) end;
      clocks:=jsonb_set(clocks,array[reward],to_jsonb(tick));
      g:=jsonb_set(g,array['tasks','completed',reward],to_jsonb(to_char(clock_timestamp() at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')));
      if coalesce((g#>>array['inventory','items',spec.item])::int,0)<99 then
        g:=jsonb_set(g,array['inventory','items',spec.item],to_jsonb(1+coalesce((g#>>array['inventory','items',spec.item])::int,0)));
      end if;
      if duo then diff:=diff+20; end if;
    else partner_data:=f.partner; end if;
    a:=jsonb_set(a,'{careXp}',to_jsonb(least(1000000,(a->>'careXp')::int+spec.xp+case when duo then 20 else 0 end)));
    a:=jsonb_set(a,'{trust}',to_jsonb(least(100,(a->>'trust')::int+spec.trust)));
    a:=jsonb_set(a,'{needs}',jsonb_build_object('hunger',least(100,(a#>>'{needs,hunger}')::int+spec.happyfood),
      'energy',greatest(0,least(100,(a#>>'{needs,energy}')::int+spec.energy)),
      'happiness',least(100,(a#>>'{needs,happiness}')::int+spec.happy),
      'cleanliness',greatest(0,least(100,(a#>>'{needs,cleanliness}')::int+spec.clean))));
    g:=jsonb_set(g,array['animals',idx::text],a);
    g:=jsonb_set(g,'{coins}',to_jsonb(least(999999,(g->>'coins')::int+diff)));
    g:=jsonb_set(g,'{updatedAt}',to_jsonb(to_char(clock_timestamp() at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')));
    g:=jsonb_set(g,'{tasks,progress,totalCareActions}',to_jsonb(least(1000000,(g#>>'{tasks,progress,totalCareActions}')::int+1)));
    g:=jsonb_set(g,array['tasks','progress',spec.stat],to_jsonb(least(1000000,(g#>>array['tasks','progress',spec.stat])::int+1)));
    if not bakicilik_private.valid_state(g,p_code) then return jsonb_build_object('error','invalid'); end if;
    care_event:=jsonb_build_object(
      'animal',a->>'id','action',act,'actor',actor_id,
      'at',to_char(clock_timestamp() at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
      'revision',f.revision+1,'duo',duo,'earned',diff
    );
    delete from bakicilik_private.receipts where code=p_code and expires<now();
    insert into bakicilik_private.receipts values(p_code,p_request,now()+interval '8 days');
    update bakicilik_private.farms set game_state=g,revision=revision+1,partner=partner_data,
      last_care=care_event,reward_clock=clocks,recent=array_prepend(p_request,recent[1:31]),last_request=p_request
      where code=p_code returning * into f;
  end if;

  if p_action in ('save','rename') then
    if not owns then return jsonb_build_object('error','denied'); end if;
    if f.last_request=p_request then
      if (p_action='save' and p_state is distinct from f.game_state) or (p_action='rename' and btrim(p_name) is distinct from f.name)
      then return jsonb_build_object('error','conflict'); end if;
    else
      if f.revision<>p_revision then return jsonb_build_object('error','conflict'); end if;
      if (p_action='save' or f.game_state is null) and not bakicilik_private.valid_state(p_state,p_code)
      then return jsonb_build_object('error','invalid'); end if;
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
      clocks:=f.reward_clock;
      if p_action='save' and f.game_state is not null then
        diff:=(p_state->>'coins')::int-(f.game_state->>'coins')::int;
        if diff>0 then
          select key into reward from jsonb_each(p_state#>'{tasks,completed}') where left(key,3)='pp_'
            and value is distinct from (f.game_state#>array['tasks','completed',key]) limit 1;
          cap:=case split_part(reward,'_',2) when 'feed' then 12 when 'clean' then 15
            when 'play' then 10 when 'pet' then 8 when 'rest' then 10
            when 'rings' then 30 when 'wool' then 30 when 'light' then 30 else 0 end;
          if diff>cap then return jsonb_build_object('error','invalid'); end if;
          tick:=floor(extract(epoch from clock_timestamp())*1000);
          if tick-coalesce((clocks->>reward)::bigint,0)<10000 then
            p_state:=jsonb_set(p_state,'{coins}',f.game_state->'coins');
            p_state:=jsonb_set(p_state,'{inventory}',f.game_state->'inventory');
          else clocks:=jsonb_set(clocks,array[reward],to_jsonb(tick)); end if;
        end if;
      end if;
      update bakicilik_private.farms
        set reward_clock=clocks,game_state=case when p_action='save' or f.game_state is null then p_state else f.game_state end,
            name=case when p_action='rename' then btrim(p_name) else f.name end,
            revision=f.revision+1,last_request=p_request
        where code=p_code and owner_hash=h and revision=p_revision returning * into f;
      if not found then return jsonb_build_object('error','conflict'); end if;
    end if;
  end if;

  return jsonb_build_object('code',f.code,'name',f.name,'created_at',f.created_at,
     'owner',owns,'approved',guest_approved,'memberStatus',member_status,
     'state',f.game_state,'revision',f.revision,
     'generation',f.generation,'team',f.team,'lastCare',f.last_care,
     'duo',duo,'earned',case when p_action='care' then diff else null end,
     'receipt',case when owns or p_action='care' then f.last_request else null end);
end $$;

revoke all on all functions in schema bakicilik_private from public, anon, authenticated;
grant usage on schema bakicilik_private to anon, authenticated;
grant execute on function bakicilik_private.sync(text,text,text,text,jsonb,bigint,uuid) to anon, authenticated;

create or replace function public.bakicilik_sync(
 p_action text, p_code text, p_token text, p_name text, p_state jsonb, p_revision bigint, p_request uuid
) returns jsonb language sql security invoker set search_path='' as $$
  select bakicilik_private.sync(p_action,p_code,p_token,p_name,p_state,p_revision,p_request)
$$;
revoke all on function public.bakicilik_sync(text,text,text,text,jsonb,bigint,uuid) from public;
grant execute on function public.bakicilik_sync(text,text,text,text,jsonb,bigint,uuid) to anon, authenticated;
notify pgrst,'reload schema';
commit;
