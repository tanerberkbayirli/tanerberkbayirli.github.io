(()=>{
"use strict";
const $=id=>document.getElementById(id), alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const normalized=value=>String(value||"").trim().toUpperCase();
const validCode=value=>/^(?:[A-HJ-NP-Z2-9]{3,6}|[A-HJ-NP-Z2-9]{20})$/.test(value);
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>alphabet[n%32]).join("");
const newToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,"0")).join("");
const validName=value=>typeof value==='string'&&value.trim().length>=1&&value.trim().length<=40;
const validToken=value=>typeof value==='string'&&/^[0-9a-f]{64}$/.test(value);
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,"0")).join("");
const read=(key,fallback)=>{try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback}catch{return fallback}};
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));

function parseTarget(raw){
  const text=String(raw||'').trim();
  if(!text)return {code:'',invite:''};
  let hashPart=text;
  if(/^https?:\/\//i.test(text)){
    try{hashPart=new URL(text).hash.replace(/^#/,'')}catch{return {code:'',invite:''}}
  }else if(text.startsWith('#')){
    hashPart=text.slice(1);
  }
  const [codeRaw,queryRaw='']=hashPart.split('?');
  const params=new URLSearchParams(queryRaw);
  const invite=(params.get('invite')||'').trim().toLowerCase();
  return {code:normalized(codeRaw),invite:validToken(invite)?invite:''};
}

function parseInviteInput(raw){
  const text=String(raw||'').trim();
  if(!text)return '';
  const direct=text.toLowerCase();
  if(validToken(direct))return direct;
  return parseTarget(text).invite;
}

class LocalStore{
  prefix="bakicilik.local.v1";
  async get(code){const value=read(this.prefix+".farms",{})[code];if(!value)return null;const {ownerHash,...publicFarm}=value;return publicFarm}
  async create(name,token){const work=async()=>{const farms=read(this.prefix+".farms",{});let code;do{code=newCode()}while(farms[code]);const farm={code,name,created_at:new Date().toISOString()};farms[code]={...farm,ownerHash:await hash(token)};write(this.prefix+".farms",farms);return farm};return navigator.locks?await navigator.locks.request(this.prefix,work):await work()}
  async owns(code,token){return !!token&&validToken(token)&&read(this.prefix+".farms",{})[code]?.ownerHash===await hash(token)}
  async rename(code,name,token){const work=async()=>{if(!await this.owns(code,token))throw Error("Sahiplik doğrulanamadı.");const farms=read(this.prefix+".farms",{});farms[code].name=name;write(this.prefix+".farms",farms);return this.get(code)};return navigator.locks?await navigator.locks.request(this.prefix,work):await work()}
}

function allowedBackendUrl(url){
  if(typeof url!=='string')return false;
  if(/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url))return true;
  if(/^http:\/\/(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?\/?$/.test(url))return true;
  return false;
}

// Lightweight Supabase Realtime Broadcast channel (Phoenix v1 JSON protocol)
// with graceful reconnect and zero impact when WebSocket is unavailable.
class RealtimeRoom{
  constructor(wsUrl,topic,onEvent){
    this.wsUrl=wsUrl;this.topic=topic;this.onEvent=onEvent;
    this.ws=null;this.ref=0;this.closed=false;this.joined=false;
    this.hbTimer=null;this.retryTimer=null;this.backoff=1500;
    this.connect();
  }
  get connected(){return this.joined&&this.ws?.readyState===1}
  connect(){
    if(this.closed||typeof WebSocket!=='function'||!navigator.onLine)return;
    try{this.ws=new WebSocket(this.wsUrl)}catch{this.scheduleReconnect();return}
    this.ws.addEventListener('open',()=>{
      this.backoff=1500;
      this.sendRaw({topic:this.topic,event:'phx_join',payload:{config:{broadcast:{self:false,ack:false}}},ref:String(++this.ref)});
      clearInterval(this.hbTimer);
      this.hbTimer=setInterval(()=>this.sendRaw({topic:'phoenix',event:'heartbeat',payload:{},ref:String(++this.ref)}),25000);
    });
    this.ws.addEventListener('message',ev=>{
      let msg;
      try{msg=JSON.parse(ev.data)}catch{return}
      if(msg?.event==='phx_reply'&&msg.topic===this.topic&&msg.payload?.status==='ok'){
        this.joined=true;return;
      }
      if(msg?.event==='broadcast'&&msg.topic===this.topic&&msg.payload?.event){
        try{this.onEvent(msg.payload.event,msg.payload.payload||{})}catch{}
      }
    });
    const onDown=()=>{
      this.joined=false;clearInterval(this.hbTimer);this.hbTimer=null;
      this.scheduleReconnect();
    };
    this.ws.addEventListener('close',onDown);
    this.ws.addEventListener('error',onDown);
  }
  scheduleReconnect(){
    if(this.closed||this.retryTimer)return;
    this.retryTimer=setTimeout(()=>{this.retryTimer=null;this.backoff=Math.min(15000,this.backoff*1.7);this.connect()},this.backoff);
  }
  sendRaw(obj){
    if(this.ws&&this.ws.readyState===1){
      try{this.ws.send(JSON.stringify(obj))}catch{}
    }
  }
  broadcast(event,payload){
    if(!this.connected)return false;
    this.sendRaw({topic:this.topic,event:'broadcast',payload:{type:'broadcast',event,payload},ref:String(++this.ref)});
    return true;
  }
  close(){
    this.closed=true;this.joined=false;
    clearInterval(this.hbTimer);clearTimeout(this.retryTimer);
    if(this.ws){try{this.ws.close()}catch{}}
    this.ws=null;
  }
}

// Sync uses a server-monotonic revision per farm with explicit authorization
// (share code alone = read + presence only; writes require owner token or approved membership).
class SharedStore {
  constructor({url,publishableKey}){
    if(typeof publishableKey==='string'&&(/^(sb_secret_|service_role)/i.test(publishableKey)||publishableKey.includes('service_role'))){
      throw Error("Gizli sunucu anahtarı tarayıcıda kullanılamaz. Yalnızca sb_publishable_ anahtarını kullan.");
    }
    if(!allowedBackendUrl(url)||!/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(publishableKey))
      throw Error("Çevrimiçi kayıt ayarları eksik veya geçersiz.");
    const base=new URL(url);
    this.endpoint=new URL('/rest/v1/rpc/bakicilik_sync',base);
    const wsProto=base.protocol==='https:'?'wss:':'ws:';
    this.wsBase=wsProto+'//'+base.host+'/realtime/v1/websocket?apikey='+encodeURIComponent(publishableKey)+'&vsn=1.0.0';
    this.prefix='bakicilik.cloud.v1.'+base.host;
    this.key=publishableKey;
  }
  async call(action,code,token=null,{name=null,state=null,revision=null,request=null}={}){
    const social=['send','open','leave','presence'].includes(action);
    const membership=['visit_request','redeem_invite','approve_guest','revoke_guest','create_invite','revoke_invites'].includes(action);
    if(!validCode(code)||state&&!social&&!membership&&action!=='care'&&action!=='read'&&state.farmCode!==code)throw Error('Çiftlik kodu eşleşmiyor.');
    const body=JSON.stringify({p_action:action,p_code:code,p_token:token,p_name:name,p_state:state,p_revision:revision,p_request:request});
    const timeout=new AbortController(),timer=setTimeout(()=>timeout.abort(),9500);
    let value;
    try{
      const reply=await fetch(this.endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:this.key},
        body,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:timeout.signal});
      if(!reply.ok)throw Error();
      value=await reply.json();
      if(Number.isSafeInteger(value?.serverMs)&&value.rhythm===1){
        this.serverOffset=value.serverMs-Date.now()
      }
    }catch{
      throw Object.assign(Error('Sunucuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.'),{kind:'network'});
    }finally{clearTimeout(timer)}
    if(value?.error){
      const messages={
        full:'Kutuda yer açmak için önce hediye açın.',
        expired:'Bekleme süresi doldu.',
        occupied:'Kod kullanımda.',
        invalid:'Bu kayıt doğrulanamadı.',
        conflict:'Çiftlik başka bir cihazda değişti.',
        denied:'Bu işlem için sahip onayı veya geçerli davet gerekiyor.',
        missing:'Bu kodla kayıtlı çiftlik bulunamadı.'
      };
      throw Object.assign(Error(messages[value.error]||'İşlem tamamlanamadı.'),{kind:value.error});
    }
    if(value?.code!==code||!Number.isSafeInteger(value.revision)||value.revision<0)throw Error('Kayıt kodu veya sürümü hatalı.');
    if(social){
      if(!Array.isArray(value.peers)||!Array.isArray(value.letters))throw Error('Oda doğrulanamadı.');
      return value;
    }
    if(action==='visit_request'||action==='redeem_invite')return value;
    if(action==='read'&&value.unchanged&&value.revision===revision)return value;
    if(typeof value.name!=='string'||!validName(value.name)||typeof value.owner!=='boolean')throw Error('Çiftlik bilgisi okunamadı.');
    if(value.state!==null){
      const checked=BakicilikState.validate(value.state);
      if(!checked.valid||checked.state.farmCode!==code)throw Error('Kayıt doğrulanamadı. Eski kayıt korunuyor.');
      value.state=checked.state;
    }
    if(request&&(value.receipt!==request||!value.state||(action==='care'?value.revision<revision:!value.owner||value.revision<revision)))throw Error('Kayıt onayı alınamadı.');
    return value;
  }
  async change(action,code,token,options){
    const args={...options,request:options?.request||crypto.randomUUID()};
    let lastErr;
    for(let attempt=0;attempt<3;attempt++){
      try{return await this.call(action,code,token,args)}
      catch(err){
        if(err.kind!=='network')throw err;
        lastErr=err;
        // Idempotent retry using the exact same request UUID.
        if(attempt<2){await wait(attempt===0?350:900);continue}
        if(action==='care')return this.call(action,code,token,args);
        const latest=await this.call('read',code,token);
        if(latest?.owner&&latest.receipt===args.request&&latest.revision===args.revision+1&&latest.state)return latest;
      }
    }
    throw lastErr;
  }
  async create(name,source=null){
    const code=Array.from(crypto.getRandomValues(new Uint8Array(20)),n=>alphabet[n%32]).join('');
    const token=newToken();
    const state=source?{...structuredClone(source),farmCode:code}:BakicilikState.initial(code);
    if(!BakicilikState.validate(state).valid)throw Error('Yerel kayıt doğrulanamadı. Değişiklik yapılmadı.');
    // Preserve the recovery key before sending a possibly successful request.
    remember(this,code,token);
    const result=await this.change('create',code,token,{name,state,revision:0});
    return result;
  }
  now(){return Date.now()+(this.serverOffset||0)}
  actorFor(code){
    const playerKey=this.prefix+'.'+code+'.actor';
    let player=localStorage.getItem(playerKey);
    if(!/^[a-f0-9-]{36}$/.test(player)){player=crypto.randomUUID();localStorage.setItem(playerKey,player)}
    return player;
  }
  session(farm,token,onChange){
    const code=farm.code,db=this;
    const scope=db.prefix+'.'+code;
    const player=db.actorFor(code);
    const out=scope+'.care.'+player+'.';
    let generation=farm.generation||0,serial=0;
    let revision=farm.revision,sequence=0,team=farm.team===true;
    let approved=farm.approved===true,memberStatus=farm.memberStatus||(token?'owner':'visitor');
    let members=Array.isArray(farm.members)?farm.members:[],pendingRequests=farm.pendingRequests||0;
    let lastCare=farm.lastCare||null,selfActor='';
    hash(code+':'+player).then(h=>{selfActor=h.slice(0,24)}).catch(()=>{});

    const rtListeners=new Set();
    let rt=null;
    if(code.length===20){
      rt=new RealtimeRoom(db.wsBase,'realtime:bakicilik:'+code,(event,payload)=>{
        for(const fn of rtListeners){try{fn(event,payload)}catch{}}
      });
    }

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
        active.push(row);
      }
      return active.sort((a,b)=>a.order-b.order||a.request.localeCompare(b.request));
    };
    const locked=fn=>navigator.locks?navigator.locks.request(out,fn):fn();
    const syncMeta=meta=>{
      if(!meta)return;
      if(typeof meta.team==='boolean')team=meta.team;
      if(Number.isSafeInteger(meta.generation))generation=meta.generation;
      if(typeof meta.approved==='boolean')approved=meta.approved;
      if(typeof meta.memberStatus==='string')memberStatus=meta.memberStatus;
      if(Array.isArray(meta.members))members=meta.members;
      if(Number.isSafeInteger(meta.pendingRequests))pendingRequests=meta.pendingRequests;
      if(meta.lastCare!==undefined)lastCare=meta.lastCare;
      if(typeof meta.selfActor==='string'&&meta.selfActor)selfActor=meta.selfActor;
    };
    const apply=snapshot=>{
      if(!snapshot?.state||snapshot.code!==code||snapshot.revision<revision)throw Error('Geçersiz sürüm.');
      revision=snapshot.revision;sequence++;
      syncMeta(snapshot);
      onChange(snapshot);
      return snapshot.state;
    };
    const finish=async(row,delayed)=>{
      const {request,animal,action,at}=row;
      const allowed=!!token||(team&&approved&&row.generation===generation);
      if(row.owner!==!!token||!allowed||db.now()-Date.parse(at)>7*86400000){
        localStorage.removeItem(out+request);
        return {skipped:true};
      }
      try{
        const saved=await db.call('care',code,token,{revision:row.revision,request,
          state:{animal,action,player,generation:row.generation,at,delayed,wake:row.wake||null,food:row.food||null}});
        if(saved.revision<revision)throw Error('Eski yanıt.');
        const next=apply(saved);localStorage.removeItem(out+request);
        rt?.broadcast('farm_updated',{revision:saved.revision,lastCare:saved.lastCare||null,actor:selfActor});
        return {ok:true,state:next,duo:saved.duo,earned:saved.earned||0,repeat:saved.repeat,lastCare:saved.lastCare||null};
      }catch(err){
        if(['denied','expired','invalid','sleeping'].includes(err.kind)){
          localStorage.removeItem(out+request);
          return {skipped:true,sleeping:err.kind==='sleeping'};
        }
        throw err;
      }
    };
    const room=async(action,data={},request=null)=>{
      if(code.length!==20)throw Error('Eski kısa kodlarda canlı oda yok.');
      if((action==='send'||action==='open')&&!(token||(team&&approved)))throw Error('Bakım ve hediye kutusu için sahip onayı gerekiyor.');
      const rev=generation;
      const ans=await db.call(action,code,token||null,{request,state:{...data,generation:rev,player}});
      const prevApproved=approved,prevTeam=team,prevPending=pendingRequests,prevMembersLen=members.length;
      syncMeta(ans);
      if(prevApproved!==approved||prevTeam!==team||prevPending!==pendingRequests||prevMembersLen!==members.length){
        onChange({code,name:current?.name||farm.name,state:current?.state||farm.state,revision,generation,team,owner:!!token,approved,memberStatus,members,pendingRequests,lastCare,metaOnly:true});
      }
      return ans;
    };

    return {
      async poll(){
        const at=sequence;
        const next=await db.call('read',code,token||null,{revision,state:{player}});
        if(at!==sequence||!next)return null;
        if(next.unchanged){
          const changed=next.approved!==approved||next.memberStatus!==memberStatus||next.team!==team||next.pendingRequests!==pendingRequests||JSON.stringify(next.members||[])!==JSON.stringify(members);
          syncMeta(next);
          if(changed)onChange({code,name:current?.name||farm.name,state:current?.state||farm.state,revision,generation,team,owner:!!token,approved,memberStatus,members,pendingRequests,lastCare,metaOnly:true});
          return null;
        }
        return next;
      },
      receive:apply,
      get revision(){return revision},
      now:()=>db.now(),
      get fauna(){return farm.fauna===1},
      get raccoon(){return farm.raccoon===1},
      get timedCare(){return Number.isFinite(db.serverOffset)},
      get team(){return team},
      get generation(){return generation},
      get approved(){return approved},
      get canCare(){return !!token||(team&&approved)},
      get memberStatus(){return memberStatus},
      get members(){return members},
      get pendingRequests(){return pendingRequests},
      get lastCare(){return lastCare},
      get selfActor(){return selfActor},
      get realtimeConnected(){return !!rt?.connected},
      subscribeRealtime(fn){rtListeners.add(fn);return ()=>rtListeners.delete(fn)},
      broadcastRealtime(event,payload){return !!rt?.broadcast(event,payload)},
      close(){rt?.close();rtListeners.clear()},
      async invite(enable){
        const res=await db.change(enable?'team_on':'team_off',code,token,{revision});
        rt?.broadcast('member_updated',{revision:res.revision,team:res.team,generation:res.generation});
        return res;
      },
      async requestCare(look=0,avatarId=null){
        const res=await db.call('visit_request',code,null,{state:{player,look,avatarId}});
        syncMeta(res);
        rt?.broadcast('member_updated',{actor:selfActor,status:res.memberStatus});
        onChange({code,name:current?.name||farm.name,state:current?.state||farm.state,revision,generation,team,owner:false,approved,memberStatus,members,pendingRequests,lastCare,metaOnly:true});
        return res;
      },
      async redeemInvite(inviteToken,look=0,avatarId=null){
        if(!validToken(inviteToken))throw Error('Geçerli bir 64 karakterli bakım davet kodu gir.');
        const res=await db.call('redeem_invite',code,null,{state:{player,inviteToken,look,avatarId}});
        syncMeta(res);
        rt?.broadcast('member_updated',{actor:selfActor,status:'approved'});
        onChange({code,name:current?.name||farm.name,state:current?.state||farm.state,revision,generation,team,owner:false,approved,memberStatus,members,pendingRequests,lastCare,metaOnly:true});
        return res;
      },
      async approveGuest(actor){
        const res=await db.change('approve_guest',code,token,{revision,state:{actor}});
        apply(res);
        rt?.broadcast('member_updated',{actor,status:'approved',revision:res.revision});
        return res;
      },
      async revokeGuest(actor){
        const res=await db.change('revoke_guest',code,token,{revision,state:{actor}});
        apply(res);
        rt?.broadcast('member_updated',{actor,status:'revoked',revision:res.revision});
        return res;
      },
      async createInvite(){
        const inviteToken=newToken();
        const res=await db.change('create_invite',code,token,{revision,state:{inviteToken}});
        apply(res);
        rt?.broadcast('member_updated',{revision:res.revision});
        return {inviteToken,link:link(code,inviteToken),result:res};
      },
      async revokeInvites(){
        const res=await db.change('revoke_invites',code,token,{revision});
        apply(res);
        rt?.broadcast('member_updated',{revision:res.revision});
        return res;
      },
      room,
      get pending(){try{return queue().length}catch{return -1}},
      async replay(){return locked(async()=>{
        const row=queue()[0];return row?finish(row,true):null;
      })},
      async care(animal,action,wake=null,food=null){
        if(!(token||(team&&approved)))throw Object.assign(Error('Bakım için sahip onayı veya ayrı bakım daveti gerekiyor.'),{kind:'denied'});
        return locked(async()=>{
          const prior=queue();
          if(prior.length>=48)throw Object.assign(Error('Kuyruk dolu.'),{kind:'queue'});
          const order=Math.max(Date.now(),serial+1,(prior.at(-1)?.order||0)+1);serial=order;
          const row={request:crypto.randomUUID(),code,animal,action,player,order,food,
            owner:!!token,generation,revision,wake,at:new Date(db.now()).toISOString()};
          try{write(out+row.request,row)}catch{throw Object.assign(Error('Cihazda yer kalmadı.'),{kind:'queue'})}
          if(prior.length||!navigator.onLine)return {queued:true};
          try{return await finish(row,false)}
          catch(error){
            if(error.kind==='network')return {queued:true};
            throw error;
          }
        });
      },
      async save(next){
        const checked=BakicilikState.validate({...next,updatedAt:new Date().toISOString()});
        if(!token||!checked.valid||checked.state.farmCode!==code)throw Error('Kayıt doğrulanamadı.');
        const saved=await db.change('save',code,token,{state:checked.state,revision});
        const state=apply(saved);
        rt?.broadcast('farm_updated',{revision:saved.revision,actor:selfActor});
        return {ok:true,state};
      },
      async rename(name){
        const saved=await db.change('rename',code,token,{name,revision});
        const state=apply(saved);
        rt?.broadcast('farm_updated',{revision:saved.revision,actor:selfActor});
        return state;
      }
    };
  }
}

const config=window.BAKICILIK_CONFIG||{},local=new LocalStore();
let online,current,ownerToken,store,session,renderId=0;
const keys=db=>read(db.prefix+'.keys',{});
function remember(db,code,token){
  const values=keys(db);values[code]=token;write(db.prefix+'.keys',values);
  if(!localStorage.getItem(db.prefix+'.home'))try{localStorage.setItem(db.prefix+'.home',code)}catch{}
}
function getHomeCode(preferredDb=null){
  for(const db of [preferredDb,online,local].filter(Boolean)){
    const owned=keys(db);
    const saved=localStorage.getItem(db.prefix+'.home');
    if(saved&&validCode(saved)&&validToken(owned[saved]))return saved;
    const first=Object.keys(owned).find(c=>validCode(c)&&validToken(owned[c]));
    if(first)return first;
  }
  return null;
}
function setHomeCode(db,code){
  if(db&&validCode(code))try{localStorage.setItem(db.prefix+'.home',code)}catch{}
}
function setStatus(text='',error=true){$('status').textContent=text;$('status').style.color=error?'#a04037':'#3c7653'}
function link(code,invite=''){
  const url=new URL(location.pathname,location.origin);
  url.hash=invite?(code+'?invite='+invite):code;
  return url.href;
}
function route(code,invite=''){
  const target=invite?(code+'?invite='+invite):code;
  if(location.hash==='#'+target)render();else location.hash=target;
}
async function withButton(form,fn){
  const button=form.querySelector('button')||form;if(button.disabled)return;
  const id=renderId;button.disabled=true;setStatus();
  try{await fn(id)}catch(error){if(id===renderId)setStatus(error.message||'Beklenmeyen hata.')}finally{button.disabled=false}
}
function mode(shared){
  $('mode').textContent=shared?'Ortak çiftlik':'Yerel oyun';
  $('notice').hidden=shared;
  $('copy-link').textContent=shared?'Paylaşım bağlantısını kopyala':'Yerel bağlantıyı kopyala';
  document.querySelector('footer span:last-child').textContent=shared?'Paylaşım kodu ile ziyaret et; bakım için sahip onayı veya ayrı davet gerekir.':'Oyun ilerlemesi bu tarayıcıda tutulur.';
  $('key-description').textContent=shared?'Başka cihazda yönetmek için önce paylaşım kodunu aç, ardından bu anahtarı gir. Anahtarı kimseyle paylaşma.':'Anahtar, bu tarayıcıdaki çiftliğine yönetim erişimini geri verir. Silinen kaydı geri getirmez.';
  $('recover-data').hidden=shared;
  $('migrate').hidden=shared||!online;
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
      if(saved)label.textContent=prefix+saved;
    }
  }
  $('empty').hidden=container.children.length>0;
}

function renderGuestList(){
  const box=$('guest-list');
  if(!box)return;
  box.replaceChildren();
  if(!session||!ownerToken||store!==online)return;
  const list=session.members||[];
  if(!list.length){
    const p=document.createElement('p');
    p.textContent='Henüz bakım izni bekleyen veya onaylı ziyaretçi yok.';
    box.append(p);return;
  }
  for(const m of list){
    const row=document.createElement('div');row.className='guest-row';
    const info=document.createElement('span');
    const tag=m.status==='approved'?'Onaylı bakım misafiri':'Onay bekliyor';
    info.textContent=tag+' · #'+m.actor.slice(0,6);
    const btn=document.createElement('button');btn.type='button';
    btn.className=m.status==='approved'?'secondary':'';
    btn.textContent=m.status==='approved'?'İzni kaldır':'Onayla';
    btn.dataset.actor=m.actor;
    btn.dataset.action=m.status==='approved'?'revoke':'approve';
    btn.addEventListener('click',()=>withButton(btn,async id=>{
      if(!session)return;
      if(btn.dataset.action==='approve')await session.approveGuest(btn.dataset.actor);
      else await session.revokeGuest(btn.dataset.actor);
      if(id===renderId){showFarm(current);setStatus(btn.dataset.action==='approve'?'Ziyaretçiye bakım izni verildi.':'Ziyaretçinin bakım izni kaldırıldı.',false)}
    }));
    row.append(info,btn);box.append(row);
  }
}

function showFarm(farm){
  current=farm;
  const shared=store===online;
  const canCare=shared&&(!!ownerToken||(farm.team===true&&farm.approved===true));
  const pendingReq=shared&&!ownerToken&&farm.memberStatus==='pending';
  $('role').textContent=ownerToken?'Çiftlik sahibi':canCare?'Misafir · Onaylı bakım':pendingReq?'Misafir · Onay bekleniyor':'Misafir · Salt okunur ziyaret';
  $('team').hidden=!(ownerToken&&shared&&farm.state&&farm.code.length===20);
  $('guest-panel').hidden=!(ownerToken&&shared&&farm.state&&farm.code.length===20);
  $('team-about').textContent=farm.team?'Birlikte bakım açık. Yalnızca onayladığın veya ayrı davet verdiğin misafirler bakım yapabilir.':'Birlikte bakım kapalı. Ziyaretçiler adayı gezip konum/avatar paylaşabilir ama bakım yapamaz.';
  $('team').querySelector('button').textContent=farm.team?'Birlikte bakımı kapat':'Birlikte bakımı aç';

  const vp=$('visitor-panel');
  if(vp){
    const showVisitor=!ownerToken&&shared&&farm.code.length===20&&!!farm.state;
    vp.hidden=!showVisitor;
    if(showVisitor){
      $('visitor-about').textContent=canCare
        ?'Bu çiftlikte onaylı bakım iznin var. Bakım etkileşimlerin ve ilerleme gerçek zamanlı eşleşir.'
        :pendingReq
          ?'Bakım izni isteğin çiftlik sahibine iletildi. Onay gelince bakım yapabilirsin.'
          :'Paylaşım kodu ile adayı canlı gezebilirsin; ancak paylaşım kodu tek başına bakım yetkisi vermez. Bakım için sahip onayı iste veya ayrı davet kodu kullan.';
      $('request-care').hidden=canCare;
      $('request-care').disabled=pendingReq;
      $('request-care').textContent=pendingReq?'Onay bekleniyor…':'Bakım izni iste';
      $('invite-redeem-form').hidden=canCare;
    }
  }

  const home=getHomeCode(store);
  const ret=$('return-home');
  if(ret)ret.hidden=!(!ownerToken&&home&&home!==farm.code);

  $('farm-name').textContent=farm.name;$('farm-code').textContent=farm.code;
  $('rename').value=farm.name;
  window.BakicilikGame?.rename?.(farm.name);
  if(shared&&ownerToken){
    setHomeCode(online,farm.code);
    try{const key=store.prefix+'.names';write(key,{...read(key,{}),[farm.code]:farm.name})}catch{}
  }
  renderGuestList();
}

async function render(){
  if(session){try{session.close()}catch{}}
  window.BakicilikGame?.unmount();
  const id=++renderId;
  setStatus();mode(!!online);
  const {code,invite}=parseTarget(location.hash);
  if(invite&&code){
    // Strip one-time/separate invite token from URL bar immediately.
    try{history.replaceState(history.state,'','#'+code)}catch{}
  }
  current=ownerToken=session=null;
  $('owner-key').hidden=true;$('owner-key').textContent='';$('reveal-key').textContent='Anahtarı göster';
  if($('invite-link-box')){$('invite-link-box').hidden=true;$('invite-link-box').textContent=''}
  $('recovery').value='';$('lobby').hidden=false;$('farm-view').hidden=true;
  try{
    if(!code){await listFarms(id);return}
    if(!validCode(code))throw Error('Geçerli bir çiftlik paylaşım kodu gir.');
    const legacy=code.length<=6?await local.get(code):null;
    if(id!==renderId)return;
    store=legacy||!online?local:online;
    const shared=store===online;
    mode(shared);
    const token=keys(store)[code];
    const player=shared?store.actorFor(code):null;
    let farm=shared?await store.call('read',code,validToken(token)?token:null,{state:{player}}):legacy;
    if(id!==renderId)return;
    if(!farm||farm.code!==code)throw Error('Bu çiftlik bulunamadı. Yerel kodlar yalnızca ilk tarayıcıda açılır.');
    const owns=shared?farm.owner:await local.owns(code,token);
    if(id!==renderId)return;
    ownerToken=owns?token:null;
    if(owns&&!shared)setHomeCode(local,code);

    if(shared&&farm.state){
      session=store.session(farm,ownerToken,next=>{
        if(id!==renderId)return;
        showFarm(next.metaOnly?{...current,...next}:next);
      });
      if(invite&&!owns){
        try{
          const redeemed=await session.redeemInvite(invite);
          if(id!==renderId)return;
          farm={...farm,approved:redeemed.approved,memberStatus:redeemed.memberStatus,team:redeemed.team,generation:redeemed.generation};
          setStatus('Bakım daveti kabul edildi! Artık birlikte bakım yapabilirsin.',false);
        }catch(err){
          if(id===renderId)setStatus(err.message||'Bakım daveti geçersiz veya süresi dolmuş.');
        }
      }
    }

    showFarm(farm);
    $('owner-panel').hidden=!owns;$('claim-panel').hidden=owns;
    $('lobby').hidden=true;$('farm-view').hidden=false;
    if(shared&&!farm.state){
      $('game').textContent='Bu eski çiftlikte henüz ortak bir oyun kaydı yok. Yerel kaydın varsa kendi tarayıcından bir çevrimiçi kopya oluştur.';
      return;
    }
    const homeCode=getHomeCode(store);
    window.BakicilikGame.mount($('game'),{
      code,name:farm.name,owner:owns,cloud:shared,session,snapshot:farm.state,
      homeCode:homeCode&&homeCode!==code?homeCode:null,
      onNavigate:target=>{
        const parsed=parseTarget(target);
        if(!parsed.code||!validCode(parsed.code))return false;
        route(parsed.code,parsed.invite);return true;
      }
    });
  }catch(error){if(id===renderId)setStatus(error.message||'Çiftlik yüklenemedi.')}
}

$('create-form').addEventListener('submit',event=>{
  event.preventDefault();
  withButton(event.currentTarget,async id=>{
    const name=$('name').value.trim();
    if(!validName(name))throw Error('1–40 karakterlik çiftlik adı gir.');
    let farm;
    if(online){farm=await online.create(name);setHomeCode(online,farm.code)}
    else{
      const token=newToken();farm=await local.create(name,token);remember(local,farm.code,token);setHomeCode(local,farm.code);
    }
    if(id===renderId){$('name').value='';route(farm.code)}
  });
});
$('visit-form').addEventListener('submit',event=>{
  event.preventDefault();
  const parsed=parseTarget($('visit-code').value);
  if(!validCode(parsed.code))return setStatus('20 karakterli paylaşım kodunu veya eski yerel kodunu gir. I, O, 0 ve 1 kullanılmaz.');
  $('visit-code').value='';
  route(parsed.code,parsed.invite);
});
$('return-home')?.addEventListener('click',()=>{
  const home=getHomeCode(store);
  if(home)route(home);
});
$('request-care')?.addEventListener('click',event=>{
  withButton(event.currentTarget,async id=>{
    if(!session||ownerToken)return;
    const savedLook=Number(localStorage.getItem('bakicilik.avatar.v1.self')||0);
    const savedAvatarId=localStorage.getItem('bakicilik.avatarId.v1.self')||null;
    await session.requestCare(Number.isInteger(savedLook)?savedLook:0,savedAvatarId);
    if(id===renderId)setStatus('Bakım izni isteği çiftlik sahibine gönderildi.',false);
  });
});
$('invite-redeem-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  withButton(event.currentTarget,async id=>{
    if(!session||ownerToken)return;
    const token=parseInviteInput($('invite-token-input').value);
    $('invite-token-input').value='';
    const savedLook=Number(localStorage.getItem('bakicilik.avatar.v1.self')||0);
    const savedAvatarId=localStorage.getItem('bakicilik.avatarId.v1.self')||null;
    await session.redeemInvite(token,Number.isInteger(savedLook)?savedLook:0,savedAvatarId);
    if(id===renderId){showFarm({...current,approved:true,memberStatus:'approved'});setStatus('Bakım daveti onaylandı! Artık birlikte bakım yapabilirsin.',false)}
  });
});
$('create-invite')?.addEventListener('click',event=>{
  withButton(event.currentTarget,async id=>{
    if(!session||!ownerToken||store!==online)return;
    const {link:inviteLink}=await session.createInvite();
    if(id!==renderId)return;
    const box=$('invite-link-box');
    box.hidden=false;
    box.textContent='24 saat geçerli ayrı bakım davet bağlantısı (paylaşım kodundan ayrıdır): '+inviteLink;
    try{await navigator.clipboard.writeText(inviteLink);setStatus('Ayrı bakım davet bağlantısı kopyalandı.',false)}
    catch{setStatus('Ayrı bakım davet bağlantısı oluşturuldu.',false)}
  });
});
$('revoke-invites')?.addEventListener('click',event=>{
  withButton(event.currentTarget,async id=>{
    if(!session||!ownerToken||store!==online)return;
    await session.revokeInvites();
    if(id===renderId){
      $('invite-link-box').hidden=true;$('invite-link-box').textContent='';
      setStatus('Aktif bakım davetleri iptal edildi.',false);
    }
  });
});
$('claim-form').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    const code=current?.code,token=$('recovery').value.trim().toLowerCase(),db=store;
    $('recovery').value='';
    if(!code||!validToken(token)||!(db===online?(await db.call('read',code,token))?.owner:await db.owns(code,token)))throw Error('Sahiplik anahtarı geçersiz.');
    if(id===renderId){remember(db,code,token);render()}
  });
});
$('rename-form').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    const code=current?.code,name=$('rename').value.trim();
    if(!validName(name))throw Error('1–40 karakterlik çiftlik adı gir.');
    if(session)await session.rename(name);
    else if(store===local){const farm=await local.rename(code,name,ownerToken);if(id===renderId)showFarm(farm)}
    else throw Error('Önce oyun kaydını aktar.');
    if(id===renderId)setStatus('Çiftlik adı kaydedildi.',false);
  });
});
$('team').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    if(!session||!ownerToken||store!==online)return;
    const enable=!current.team;
    if(!confirm(enable?'Birlikte bakım açılacak. Yalnızca onayladığın veya ayrı davet verdiğin misafirler bakım yapabilir. Devam edilsin mi?':'Birlikte bakım kapanacak. Tüm misafir bakım izinleri, aktif davetler ve oda hediyeleri iptal edilecek. Kapatılsın mı?'))return;
    await session.invite(enable);
    if(id===renderId)await render();
  });
});
$('migrate').addEventListener('submit',event=>{
  event.preventDefault();withButton(event.currentTarget,async id=>{
    const code=current?.code;
    if(!online||store!==local||!code||!await local.owns(code,ownerToken)||id!==renderId)return;
    const state=BakicilikState.load(code);
    if(state.farmCode!==code)throw Error('Yerel kod doğrulanamadı.');
    if(!confirm('Çiftlik adın, hayvanların ve ilerlemen yeni bir paylaşım koduyla çevrimiçi kopyalanacak. Eski yerel kaydın silinmeyecek ve ayrı kalacak. Devam edilsin mi?'))return;
    const farm=await online.create(current.name,state);
    setHomeCode(online,farm.code);
    try{const k='bakicilik.avatar.v1.',look=localStorage.getItem(k+code);if(look!==null)localStorage.setItem(k+farm.code,look)}catch{}
    if(id===renderId)route(farm.code);
  });
});
$('copy-link').addEventListener('click',async()=>{
  if(!current)return;
  try{await navigator.clipboard.writeText(link(current.code));setStatus(store===online?'Paylaşım bağlantısı kopyalandı (salt okunur ziyaret + canlı konum).':'Yerel bağlantı yalnızca bu tarayıcıda çalışır.',false)}
  catch{setStatus('Bağlantıyı adres çubuğundan kopyalayabilirsin.',false)}
});
$('reveal-key').addEventListener('click',()=>{
  const node=$('owner-key');node.hidden=!node.hidden;node.textContent=node.hidden?'':ownerToken;
  $('reveal-key').textContent=node.hidden?'Anahtarı göster':'Anahtarı gizle';
});
// A recovery always creates a separate local farm. It never replaces the
// original, even if the stored source is corrupt or from a future version.
function checkedState(value){
  const result=BakicilikState.validate(value);
  if(!result.valid||!validCode(result.state.farmCode)||
    result.state.decorations.some(d=>!['tree','pool','toy','path'].includes(d.type))||
    result.state.animals.some(a=>!BakicilikState.SPECIES.includes(a.species)))throw Error('Bu yedek okunamadı. Mevcut kayıtlara dokunulmadı.');
  return result.state;
}
async function recoverCopy(name,source,id){
  const state=checkedState(source);
  if(id!==renderId||!confirm('Yedeğin ayrı bir yerel çiftlik olarak açılsın mı? Mevcut çiftliklerin korunacak.'))return;
  const token=newToken(),farm=await local.create(name,token);
  const saved=BakicilikState.save(farm.code,{...state,farmCode:farm.code});
  if(!saved.ok)throw Error('Kopya kaydedilemedi. Tarayıcıda boş alanı kontrol et.');
  remember(local,farm.code,token);
  if(id===renderId)route(farm.code);
}
$('export-data').addEventListener('click',()=>{
  if(!current||!ownerToken)return;
  try{
    const state=checkedState(store===local?BakicilikState.load(current.code):current.state);
    if(state.farmCode!==current.code)throw Error();
    const file=new Blob([JSON.stringify({schemaVersion:2,name:current.name,state})],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='bakicilik-yedek.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),15000);
  }catch{setStatus('Kayıt okunamadı. Son sağlam kopyayı deneyebilirsin.')}
});
$('recover-data').addEventListener('click',async()=>{
  if(store!==local||!current||!ownerToken)return;
  try{
    const snapshot=JSON.parse(localStorage.getItem('bakicilik.snapshot.v2.'+current.code));
    if(snapshot.schemaVersion!==2||snapshot.farmCode!==current.code)throw Error();
    const state=JSON.parse(snapshot.latest);
    if(state.farmCode!==current.code)throw Error();
    await recoverCopy(current.name,state,renderId);
  }catch{setStatus('Bu çiftlik için okunabilir bir yedek bulunamadı.')}
});
$('import-data').addEventListener('change',async event=>{
  const id=renderId,file=event.target.files[0];event.target.value='';
  if(!file)return;
  try{
    if(file.size>131072)throw Error();
    const backup=JSON.parse(await file.text());
    if(backup.schemaVersion!==2||typeof backup.name!=='string'||!validName(backup.name))throw Error();
    await recoverCopy(backup.name,backup.state,id);
  }catch{setStatus('Yedek açılamadı. Geçerli bir Bakıcılık yedeği seç.')}
});
window.BakicilikCloud=Object.freeze({SharedStore,LocalStore,parseTarget,allowedBackendUrl});
try{
  if(config.url||config.publishableKey)online=new SharedStore(config);
  write(local.prefix+'.check',true);localStorage.removeItem(local.prefix+'.check');
  $('back').addEventListener('click',event=>{event.preventDefault();location.hash=''});
  window.addEventListener('hashchange',render);render();
}catch(error){
  setStatus(error.message||'Tarayıcı depolaması kullanılamıyor.');
  document.querySelectorAll('button').forEach(b=>b.disabled=true);
}
})();
