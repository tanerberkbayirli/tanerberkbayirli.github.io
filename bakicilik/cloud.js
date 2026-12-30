(()=>{
"use strict";
const $=id=>document.getElementById(id), alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const normalized=value=>String(value).trim().toUpperCase();
const validCode=value=>new RegExp("^(?:[A-HJ-NP-Z2-9]{3,6}|[A-HJ-NP-Z2-9]{20})$").test(value);
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>alphabet[n%32]).join("");
const newToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,"0")).join("");
const validName=value=>value.trim().length>=1&&value.trim().length<=40;
const validToken=value=>/^[0-9a-f]{64}$/.test(value);
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,"0")).join("");
const read=(key,fallback)=>{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback};
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
class LocalStore{
  prefix="bakicilik.local.v1";
  async get(code){const value=read(this.prefix+".farms",{})[code];if(!value)return null;const {ownerHash,...publicFarm}=value;return publicFarm}
  async create(name,token){const work=async()=>{const farms=read(this.prefix+".farms",{});let code;do{code=newCode()}while(farms[code]);const farm={code,name,created_at:new Date().toISOString()};farms[code]={...farm,ownerHash:await hash(token)};write(this.prefix+".farms",farms);return farm};return navigator.locks?await navigator.locks.request(this.prefix,work):await work()}
  async owns(code,token){return !!token&&validToken(token)&&read(this.prefix+".farms",{})[code]?.ownerHash===await hash(token)}
  async rename(code,name,token){const work=async()=>{if(!await this.owns(code,token))throw Error("Sahiplik doğrulanamadı.");const farms=read(this.prefix+".farms",{});farms[code].name=name;write(this.prefix+".farms",farms);return this.get(code)};return navigator.locks?await navigator.locks.request(this.prefix,work):await work()}
}
// Sync uses a revision per farm. Keep the revision displayed by a particular
// game view separate from metadata fetched in the lobby and other tabs.
class SharedStore {
  constructor({url,publishableKey}){
    if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(publishableKey))
      throw Error("Çevrimiçi kayıt ayarları eksik.");
    this.endpoint=new URL('/rest/v1/rpc/bakicilik_sync',url);
    this.prefix='bakicilik.cloud.v1.'+this.endpoint.hostname;
    this.key=publishableKey
  }
  async call(action,code,token=null,{name=null,state=null,revision=null,request=null}={}){
    const social=['send','open','leave','presence'].includes(action);
    if(!validCode(code)||state&&!social&&action!=='care'&&state.farmCode!==code)throw Error('Çiftlik kodu eşleşmiyor.');
    const body=JSON.stringify({p_action:action,p_code:code,p_token:token,p_name:name,p_state:state,p_revision:revision,p_request:request});
    const timeout=new AbortController(),timer=setTimeout(()=>timeout.abort(),9500);
    let value;
    try{
      const reply=await fetch(this.endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:this.key},
        body,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:timeout.signal});
      if(!reply.ok)throw Error();
      value=await reply.json()
    }catch{
      throw Object.assign(Error('Sunucuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.'),{kind:'network'})
    }finally{clearTimeout(timer)}
    if(value?.error){
      const messages={full:'Kutuda yer açmak için önce hediye açın.',expired:'Bekleme süresi doldu.',occupied:'Kod kullanımda.',invalid:'Bu kayıt doğrulanamadı.',conflict:'Çiftlik başka bir cihazda değişti.',denied:'Sahiplik doğrulanamadı.',missing:'Bu kodla kayıtlı çiftlik bulunamadı.'};
      throw Object.assign(Error(messages[value.error]||'İşlem tamamlanamadı.'),{kind:value.error})
    }
    if(value?.code!==code||!Number.isSafeInteger(value.revision)||value.revision<0)throw Error('Kayıt kodu veya sürümü hatalı.');
    if(social){
      if(!Array.isArray(value.peers)||!Array.isArray(value.letters))throw Error('Oda doğrulanamadı.');
      return value
    }
    if(action==='read'&&value.unchanged&&value.revision===revision)return null;
    if(typeof value.name!=='string'||!validName(value.name)||typeof value.owner!=='boolean')throw Error('Çiftlik bilgisi okunamadı.');
    if(value.state!==null){
      const checked=BakicilikState.validate(value.state);
      if(!checked.valid||checked.state.farmCode!==code)throw Error('Kayıt doğrulanamadı. Eski kayıt korunuyor.');
      value.state=checked.state
    }
    if(request&&(value.receipt!==request||!value.state||(action==='care'?value.revision<=revision:!value.owner||value.revision!==revision+1)))throw Error('Kayıt onayı alınamadı.');
    return value
  }
  async change(action,code,token,options){
    const args={...options,request:crypto.randomUUID()};
    try{return await this.call(action,code,token,args)}
    catch(err){
      if(err.kind!=='network')throw err;
      // The write may have committed before the connection failed.
      if(action==='care')return this.call(action,code,token,args);
      const latest=await this.call('read',code,token);
      if(latest?.owner&&latest.receipt===args.request&&latest.revision===args.revision+1&&latest.state)return latest;
      throw err
    }
  }
  async create(name,source=null){
    const code=Array.from(crypto.getRandomValues(new Uint8Array(20)),n=>alphabet[n%32]).join('');
    const token=newToken();
    const state=source?{...structuredClone(source),farmCode:code}:BakicilikState.initial(code);
    if(!BakicilikState.validate(state).valid)throw Error('Yerel kayıt doğrulanamadı. Değişiklik yapılmadı.');
    // Preserve the recovery key before sending a possibly successful request.
    remember(this,code,token);
    const result=await this.change('create',code,token,{name,state,revision:0});
    return result
  }
  session(farm,token,onChange){
    const code=farm.code,db=this;
    const scope=db.prefix+'.'+code;
    const playerKey=scope+'.actor';
    let player=localStorage.getItem(playerKey);
    if(!/^[a-f0-9-]{36}$/.test(player)){player=crypto.randomUUID();localStorage.setItem(playerKey,player)}
    // One persistent record per care. No ownership credential, farm snapshot
    // or point delta is ever placed in the queue. Keep the original receipt
    // through a lost response, a reload and a retry in a different tab.
    const out=scope+'.care.'+player+'.';
    let generation=farm.generation,serial=0;
    const queue=()=>{
      const active=[];
      for(const key of Object.keys(localStorage)){
        if(!key.startsWith(out))continue;
        const raw=localStorage.getItem(key);
        if(raw===null)continue;
        let row;
        try{row=JSON.parse(raw)}catch{row=null}
        if(!row||key!==out+row.request||row.code!==code||row.player!==player||
           typeof row.animal!=='string'||!Number.isSafeInteger(row.revision)||
           !['feed','play','clean','rest','pet'].includes(row.action)||
           !Number.isFinite(Date.parse(row.at))||!Number.isSafeInteger(row.order)||
           !/^[0-9a-f-]{36}$/.test(row.request))throw Object.assign(Error('Bekleyen kayıt doğrulanamadı.'),{kind:'queue'});
        active.push(row)
      }
      return active.sort((a,b)=>a.order-b.order||a.request.localeCompare(b.request))
    };
    const locked=fn=>navigator.locks?navigator.locks.request(out,fn):fn();
    const finish=async(row,delayed)=>{
      const {request,animal,action,at}=row;
      if(row.owner!==!!token||(!token&&(!team||row.generation!==generation))||
          Date.now()-Date.parse(at)>7*86400000){
        localStorage.removeItem(out+request);
        return {skipped:true}
      }
      try{
        const saved=await db.call('care',code,token,{revision:row.revision,request,
          state:{animal,action,player,generation:row.generation,at,delayed}});
        if(saved.revision<revision)throw Error('Eski yanıt.');
        const next=apply(saved);localStorage.removeItem(out+request);
        return {ok:true,state:next,duo:saved.duo,earned:saved.earned||0,repeat:saved.repeat}
      }catch(err){
        if(['denied','expired','invalid'].includes(err.kind)){
          localStorage.removeItem(out+request);
          return {skipped:true}
        }
        throw err
      }
    };
    const room=async(action,data={},request=null)=>{
      if(!team)throw Error('Birlikte bakım kapalı.');
      const rev=generation;
      const ans=await db.call(action,code,null,{request,state:{...data,generation:rev,player}});
      if(generation!==rev||!team||ans.generation!==generation)throw Error('Oda değişti.');
      return ans
    };

    let revision=farm.revision,sequence=0,team=farm.team===true;
    const apply=snapshot=>{
      if(!snapshot?.state||snapshot.code!==code||snapshot.revision<revision)throw Error('Geçersiz sürüm.');
      revision=snapshot.revision;generation=snapshot.generation;sequence++;team=snapshot.team===true;
      onChange(snapshot);
      return snapshot.state
    };
    return {
      async poll(){
        const at=sequence;
        const next=await db.call('read',code,null,{revision});
        if(at!==sequence||!next)return null;
        return next
      },
      receive:apply,
      get team(){return team},
      async invite(enable){
        return db.change(enable?'team_on':'team_off',code,token,{revision})
      },
      room,
      get generation(){return generation},
      get pending(){try{return queue().length}catch{return -1}},
      async replay(){return locked(async()=>{
        const row=queue()[0];return row?finish(row,true):null
      })},
      async care(animal,action){
        return locked(async()=>{
          const prior=queue();
          if(prior.length>=48)throw Object.assign(Error('Kuyruk dolu.'),{kind:'queue'});
          const order=Math.max(Date.now(),serial+1,(prior.at(-1)?.order||0)+1);serial=order;
          const row={request:crypto.randomUUID(),code,animal,action,player,order,
            owner:!!token,generation,revision,at:new Date().toISOString()};
          try{write(out+row.request,row)}catch{throw Object.assign(Error('Cihazda yer kalmadı.'),{kind:'queue'})}
          if(prior.length||!navigator.onLine)return {queued:true};
          try{return await finish(row,false)}
          catch(error){
            if(error.kind==='network')return {queued:true};
            throw error
          }
        })
      },
      async save(next){
        const checked=BakicilikState.validate({...next,updatedAt:new Date().toISOString()});
        if(!token||!checked.valid||checked.state.farmCode!==code)throw Error('Kayıt doğrulanamadı.');
        const saved=await db.change('save',code,token,{state:checked.state,revision});
        return {ok:true,state:apply(saved)}
      },
      async rename(name){
        const saved=await db.change('rename',code,token,{name,revision});
        return apply(saved)
      }
    }
  }
}
const config=window.BAKICILIK_CONFIG||{},local=new LocalStore();
let online,current,ownerToken,store,session,renderId=0;
const keys=db=>read(db.prefix+'.keys',{});
function remember(db,code,token){
  const values=keys(db);values[code]=token;write(db.prefix+'.keys',values)
}
function setStatus(text='',error=true){$('status').textContent=text;$('status').style.color=error?'#a04037':'#3c7653'}
function link(code){const url=new URL(location.pathname,location.origin);url.hash=code;return url.href}
function route(code){if(location.hash==='#'+code)render();else location.hash=code}
async function withButton(form,fn){
  const button=form.querySelector('button');if(button.disabled)return;
  const id=renderId;button.disabled=true;setStatus();
  try{await fn(id)}catch(error){if(id===renderId)setStatus(error.message||'Beklenmeyen hata.')}finally{button.disabled=false}
}
function mode(shared){
  $('mode').textContent=shared?'Ortak çiftlik':'Yerel oyun';
  $('notice').hidden=shared;
  $('copy-link').textContent=shared?'Ziyaret bağlantısını kopyala':'Yerel bağlantıyı kopyala';
  document.querySelector('footer span:last-child').textContent=shared?'Ziyaret kodu ile görüntüle, sahiplik anahtarınla yönet.':'Oyun ilerlemesi bu tarayıcıda tutulur.';
  $('key-description').textContent=shared?'Başka cihazda yönetmek için önce ziyaret kodunu aç, ardından bu anahtarı gir. Anahtarı kimseyle paylaşma.':'Anahtar, bu tarayıcıdaki çiftliğine yönetim erişimini geri verir. Silinen kaydı geri getirmez.';
  $('recover-data').hidden=shared;
  $('migrate').hidden=shared||!online
}
async function listFarms(id){
  const container=$('farms');container.replaceChildren();
  for(const db of [local,online].filter(Boolean)){
    const shared=db===online;
    for(const code of Object.keys(keys(db))){
      if(!validCode(code))continue;
      const entry=document.createElement('a'),label=document.createElement('span'),c=document.createElement('code');
      entry.className='farm-link';entry.href='#'+code;c.textContent=code;
      const prefix=shared?'Ortak · ':'Yerel · ';
      label.textContent=prefix+'Çiftliğim';
      entry.append(label,c);container.append(entry);
      const saved=shared?read(db.prefix+'.names',{})[code]:(await db.get(code))?.name;
      if(id!==renderId)return;
      if(saved)label.textContent=prefix+saved
    }
  }
  $('empty').hidden=container.children.length>0
}
function showFarm(farm){
  current=farm;
  const invited=store===online&&farm.team===true;
  $('role').textContent=ownerToken?'Çiftlik sahibi':invited?'Misafir · Birlikte bakım':'Misafir · Salt okunur';
  $('team').hidden=!(ownerToken&&store===online&&farm.state&&farm.code.length===20);
  $('team-about').textContent=invited?'Kodu bilenler birlikte bakım yapabilir ve hediye kutusunu görebilir. Çiftlik yönetimi sende kalır.':'Şu an ziyaretçiler yalnızca izleyebilir. Kodu bilen herkes için bakımı açabilirsin.';
  $('team').querySelector('button').textContent=invited?'Bakım iznini kapat':'Birlikte bakımı aç';
  $('farm-name').textContent=farm.name;$('farm-code').textContent=farm.code;
  $('rename').value=farm.name;
  window.BakicilikGame?.rename?.(farm.name);
  if(store===online&&ownerToken){
    try{const key=store.prefix+'.names';write(key,{...read(key,{}),[farm.code]:farm.name})}catch{}
  }
}
async function render(){
  window.BakicilikGame?.unmount();
  const id=++renderId;
  setStatus();mode(!!online);
  const code=normalized(location.hash.slice(1));
  current=ownerToken=session=null;
  $('owner-key').hidden=true;$('owner-key').textContent='';$('reveal-key').textContent='Anahtarı göster';
  $('recovery').value='';$('lobby').hidden=false;$('farm-view').hidden=true;
  try{
    if(!code){await listFarms(id);return}
    if(!validCode(code))throw Error('Geçerli bir çiftlik kodu gir.');
    const legacy=code.length<=6?await local.get(code):null;
    if(id!==renderId)return;
    store=legacy||!online?local:online;
    const shared=store===online;
    mode(shared);
    const token=keys(store)[code];
    const farm=shared?await store.call('read',code,validToken(token)?token:null):legacy;
    if(id!==renderId)return;
    if(!farm||farm.code!==code)throw Error('Bu çiftlik bulunamadı. Yerel kodlar yalnızca ilk tarayıcıda açılır.');
    const owns=shared?farm.owner:await local.owns(code,token);
    if(id!==renderId)return;
    ownerToken=owns?token:null;
    showFarm(farm);

    $('owner-panel').hidden=!owns;$('claim-panel').hidden=owns;
    $('lobby').hidden=true;$('farm-view').hidden=false;
    if(shared&&!farm.state){
      $('game').textContent='Bu eski çiftlikte henüz ortak bir oyun kaydı yok. Yerel kaydın varsa kendi tarayıcından bir çevrimiçi kopya oluştur.';
      return
    }
    if(shared)session=store.session(farm,ownerToken,next=>{if(id===renderId)showFarm(next)});
    window.BakicilikGame.mount($('game'),{code,name:farm.name,owner:owns,cloud:shared,session,snapshot:farm.state})
  }catch(error){if(id===renderId)setStatus(error.message||'Çiftlik yüklenemedi.')}
}
$('create-form').addEventListener('submit',event=>{
  event.preventDefault();
  withButton(event.currentTarget,async id=>{
    const name=$('name').value.trim();
    if(!validName(name))throw Error('1–40 karakterlik çiftlik adı gir.');
    let farm;
    if(online)farm=await online.create(name);
    else{
      const token=newToken();farm=await local.create(name,token);remember(local,farm.code,token)
    }
    if(id===renderId){$('name').value='';route(farm.code)}
  })
});
$('visit-form').addEventListener('submit',event=>{
  event.preventDefault();
  const code=normalized($('visit-code').value);
  if(!validCode(code))return setStatus('20 karakterli ziyaret kodunu veya eski yerel kodunu gir. I, O, 0 ve 1 kullanılmaz.');
  route(code)
});
$('claim-form').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    const code=current?.code,token=$('recovery').value.trim().toLowerCase(),db=store;
    $('recovery').value='';
    if(!code||!validToken(token)||!(db===online?(await db.call('read',code,token))?.owner:await db.owns(code,token)))throw Error('Sahiplik anahtarı geçersiz.');
    if(id===renderId){remember(db,code,token);render()}
  })
});
$('rename-form').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    const code=current?.code,name=$('rename').value.trim();
    if(!validName(name))throw Error('1–40 karakterlik çiftlik adı gir.');
    if(session)await session.rename(name);
    else if(store===local){const farm=await local.rename(code,name,ownerToken);if(id===renderId)showFarm(farm)}
    else throw Error('Önce oyun kaydını aktar.');
    if(id===renderId)setStatus('Çiftlik adı kaydedildi.',false)
  })
});
$('team').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    if(!session||!ownerToken||store!==online)return;
    const enable=!current.team;
    if(!confirm(enable?'Kodu bilen herkes bakım yapabilecek, adadaki karakterini ve hediye kutusunu görebilecek. Özel bilgi paylaşma. Birlikte bakım açılsın mı?':'Birlikte bakım duracak. Bekleyen misafir bakımları, hediyeler ve oda notları silinecek. Kapatılsın mı?'))return;
    await session.invite(enable);
    if(id===renderId)await render()
  })
});
$('migrate').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    const code=current?.code;
    if(!online||store!==local||!code||!await local.owns(code,ownerToken)||id!==renderId)return;
    const state=BakicilikState.load(code);
    if(state.farmCode!==code)throw Error('Yerel kod doğrulanamadı.');
    if(!confirm('Çiftlik adın, hayvanların ve ilerlemen yeni bir ziyaret koduyla çevrimiçi kaydedilecek. Eski yerel kaydın ayrı kalacak. Devam edilsin mi?'))return;
    const farm=await online.create(current.name,state);
    try{const k='bakicilik.avatar.v1.',look=localStorage.getItem(k+code);if(look!==null)localStorage.setItem(k+farm.code,look)}catch{}
    if(id===renderId)route(farm.code)
  })
});
$('copy-link').addEventListener('click',async()=>{
  if(!current)return;
  try{await navigator.clipboard.writeText(link(current.code));setStatus(store===online?'Ziyaret bağlantısı kopyalandı.':'Yerel bağlantı yalnızca bu tarayıcıda çalışır.',false)}
  catch{setStatus('Bağlantıyı adres çubuğundan kopyalayabilirsin.',false)}
});
$('reveal-key').addEventListener('click',()=>{
  const node=$('owner-key');node.hidden=!node.hidden;node.textContent=node.hidden?'':ownerToken;
  $('reveal-key').textContent=node.hidden?'Anahtarı göster':'Anahtarı gizle'
});
// A recovery always creates a separate local farm. It never replaces the
// original, even if the stored source is corrupt or from a future version.
function checkedState(value){
  const result=BakicilikState.validate(value);
  if(!result.valid||!validCode(result.state.farmCode)||
    result.state.decorations.some(d=>!['tree','pool','toy','path'].includes(d.type))||
    result.state.animals.some(a=>!['cat','seal'].includes(a.species)))throw Error('Bu yedek okunamadı. Mevcut kayıtlara dokunulmadı.');
  return result.state
}
async function recoverCopy(name,source,id){
  const state=checkedState(source);
  if(id!==renderId||!confirm('Yedeğin ayrı bir yerel çiftlik olarak açılsın mı? Mevcut çiftliklerin korunacak.'))return;
  const token=newToken(),farm=await local.create(name,token);
  const saved=BakicilikState.save(farm.code,{...state,farmCode:farm.code});
  if(!saved.ok)throw Error('Kopya kaydedilemedi. Tarayıcıda boş alanı kontrol et.');
  remember(local,farm.code,token);
  if(id===renderId)route(farm.code)
}
$('export-data').addEventListener('click',()=>{
  if(!current||!ownerToken)return;
  try{
    const state=checkedState(store===local?BakicilikState.load(current.code):current.state);
    if(state.farmCode!==current.code)throw Error();
    const file=new Blob([JSON.stringify({schemaVersion:2,name:current.name,state})],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='bakicilik-yedek.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),15000)
  }catch{setStatus('Kayıt okunamadı. Son sağlam kopyayı deneyebilirsin.')}
});
$('recover-data').addEventListener('click',async()=>{
  if(store!==local||!current||!ownerToken)return;
  try{
    const snapshot=JSON.parse(localStorage.getItem('bakicilik.snapshot.v2.'+current.code));
    if(snapshot.schemaVersion!==2||snapshot.farmCode!==current.code)throw Error();
    const state=JSON.parse(snapshot.latest);
    if(state.farmCode!==current.code)throw Error();
    await recoverCopy(current.name,state,renderId)
  }catch{setStatus('Bu çiftlik için okunabilir bir yedek bulunamadı.')}
});
$('import-data').addEventListener('change',async event=>{
  const id=renderId,file=event.target.files[0];event.target.value='';
  if(!file)return;
  try{
    if(file.size>131072)throw Error();
    const backup=JSON.parse(await file.text());
    if(backup.schemaVersion!==2||typeof backup.name!=='string'||!validName(backup.name))throw Error();
    await recoverCopy(backup.name,backup.state,id)
  }catch{setStatus('Yedek açılamadı. Geçerli bir Bakıcılık yedeği seç.')}
});
try{
  if(config.url||config.publishableKey)online=new SharedStore(config);
  write(local.prefix+'.check',true);localStorage.removeItem(local.prefix+'.check');
  $('back').addEventListener('click',event=>{event.preventDefault();location.hash=''});
  window.addEventListener('hashchange',render);render()
}catch(error){
  setStatus(error.message||'Tarayıcı depolaması kullanılamıyor.');
  document.querySelectorAll('button').forEach(b=>b.disabled=true)
}
})();
