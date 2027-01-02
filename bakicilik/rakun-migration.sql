begin;
set local lock_timeout='5s';
lock table bakicilik_private.farms in share mode;
do $patch$
declare f regprocedure; src text; dst text; n integer; oldacl aclitem[]; oldowner oid; oldsec boolean; oldconfig text[];
begin
  if exists(select from bakicilik_private.farms where game_state is not null and bakicilik_private.valid_state(game_state,code) is not true) then raise exception 'Existing farm invalid';end if;
  f:='bakicilik_private.valid_state(jsonb,text)'::regprocedure;
  select prosrc,proacl,proowner,prosecdef,proconfig into strict src,oldacl,oldowner,oldsec,oldconfig from pg_proc where oid=f;
  if md5(src)<>'268dd1b4638067904ca2426983385ff9' then raise exception 'Unexpected state validator version';end if;
  dst:=replace(replace(replace(src,'between 1 and 14','between 1 and 15'),'1[0-3]','1[0-4]'),$s$'squirrel', 'beaver'$s$,$s$'squirrel', 'beaver', 'raccoon'$s$);
  if dst=src then raise exception 'No validator change';end if;
  execute replace(pg_get_functiondef(f),src,dst);
  if not exists(select from pg_proc where oid=f and prosrc=dst and proacl is not distinct from oldacl and proowner=oldowner and prosecdef=oldsec and proconfig is not distinct from oldconfig) then raise exception 'Validator not preserved';end if;
  f:='bakicilik_private.sync(text,text,text,text,jsonb,bigint,uuid)'::regprocedure;
  select prosrc,proacl,proowner,prosecdef,proconfig into strict src,oldacl,oldowner,oldsec,oldconfig from pg_proc where oid=f;
  if md5(src)<>'b1703cb97025243e9816be80541a33bc' then raise exception 'Unexpected care routine version';end if;
  dst:=replace(src,$s$('beaver11',11,45,'beaver',5)$s$,$s$('beaver11',11,45,'beaver',5),
        ('raccoon0',0,19,'raccoon',9),
        ('raccoon1',1,24,'raccoon',8),
        ('raccoon2',2,29,'raccoon',7),
        ('raccoon3',3,38,'raccoon',6),
        ('raccoon4',4,34,'raccoon',7),
        ('raccoon5',5,44,'raccoon',5),
        ('raccoon6',6,21,'raccoon',8),
        ('raccoon7',7,36,'raccoon',6),
        ('raccoon8',8,18,'raccoon',9),
        ('raccoon9',9,30,'raccoon',7),
        ('raccoon10',10,42,'raccoon',6),
        ('raccoon11',11,45,'raccoon',5)$s$);
  if dst=src then raise exception 'No care change';end if;
  execute replace(pg_get_functiondef(f),src,dst);
  if not exists(select from pg_proc where oid=f and prosrc=dst and proacl is not distinct from oldacl and proowner=oldowner and prosecdef=oldsec and proconfig is not distinct from oldconfig) then raise exception 'Care routine not preserved';end if;
  f:='public.bakicilik_sync(text,text,text,text,jsonb,bigint,uuid)'::regprocedure;
  select prosrc,proacl,proowner,prosecdef,proconfig into strict src,oldacl,oldowner,oldsec,oldconfig from pg_proc where oid=f;
  if md5(src)<>'886b418954b4af28a9bb3f5aac11ab7c' then raise exception 'Unexpected public routine version';end if;
  dst:=replace(src,$s$'fauna',1$s$,$s$'fauna',1,'raccoon',1$s$);
  if dst=src then raise exception 'No feature flag change';end if;
  execute replace(pg_get_functiondef(f),src,dst);
  if not exists(select from pg_proc where oid=f and prosrc=dst and proacl is not distinct from oldacl and proowner=oldowner and prosecdef=oldsec and proconfig is not distinct from oldconfig) or exists(select from bakicilik_private.farms where game_state is not null and bakicilik_private.valid_state(game_state,code) is not true) then raise exception 'Postflight failed';end if;
end $patch$;
notify pgrst,'reload schema';
commit;
select count(*) as preserved_farms from bakicilik_private.farms;
