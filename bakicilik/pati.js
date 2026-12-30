/* Pati Puanı uses the existing coins field so returning players keep their balance. */
(()=> {
'use strict';
const api=window.BakicilikState;
const kind={feed:'hunger',clean:'cleanliness',pet:'happiness',play:'happiness',rest:'energy'};
const rewards={feed:12,clean:15,pet:8,play:10,rest:10};
const recipes={
  fish:['Balık lokması','Balık',40,6,0],
  kelp:['Deniz püresi','Yosun',30,5,10],
  grain:['Kutlama pastası','Mama tanesi',50,20,0]
};
const plus=(a,b,max=100)=>Math.min(max,a+b);
function earn(old,next,tag,amount,now){
  const map=next.tasks.completed,key='pp_'+tag;
  const last=Date.parse(old.tasks.completed[key]);
  if(Number.isFinite(last)&&now-last<10000&&now>=last)amount=0;
  else map[key]=new Date(now).toISOString();
  next.coins=plus(old.coins,amount,999999);
  return amount
}
function care(old,id,action,now=Date.now()){
  const result=api.applyCareAction(old,id,action,now);
  if(!result.ok)return result;
  const i=old.animals.findIndex(a=>a.id===id);
  const full=old.animals[i].needs[kind[action]]>=100;
  const reward=full?Math.ceil(rewards[action]/2):rewards[action];
  const amount=earn(old,result.state,action+'_'+i,reward,now);
  if(amount){
    const items=result.state.inventory.items;
    const item={feed:'fish',clean:'kelp',play:'grain',pet:'grain',rest:'kelp'}[action];
    if((items[item]||0)<99){items[item]=(items[item]||0)+1;result.item=recipes[item][1]}
  }
  return result
}
function treat(s,id,item){
  const pet=s.animals.find(a=>a.id===id),items=s.inventory.items;
  if(!pet||!Object.hasOwn(recipes,item)||!items[item])return {ok:false};
  const [,,food,xp,energy]=recipes[item];
  items[item]--;pet.needs.hunger=plus(pet.needs.hunger,food);
  pet.needs.happiness=plus(pet.needs.happiness,8);pet.needs.energy=plus(pet.needs.energy,energy);
  pet.careXp=plus(pet.careXp,xp,1000000);pet.trust=plus(pet.trust,3)
}
function game(s,id,key,score,now=Date.now()){
  const pet=s.animals.find(a=>a.id===id);
  if(!pet||!['rings','wool','light'].includes(key))return {ok:false};
  const marks=s.tasks.completed;
  marks['best_'+key]=Math.max(marks['best_'+key]||0,score);
  if(earn(s,s,key,12+Math.min(6,score)*3,now)){
    pet.careXp=plus(pet.careXp,key==='light'?12:8,1000000);
    pet.needs.happiness=plus(pet.needs.happiness,15)
  }
}
function level(s){
  const value=s.animals.reduce((sum,a)=>sum+a.careXp,0)+s.tasks.progress.totalCareActions*3;
  return Math.min(15,1+Math.floor(Math.sqrt(value/28)))
}
// Never replace a broken or future-version source when loading. The backup
// holds the original raw JSON, including fields this build may not know about.
function checkpoint(code,s){
  const raw=localStorage.getItem(api.storageKey(code));
  if(!raw)return;
  const key='bakicilik.snapshot.v2.'+code;
  const previous=localStorage.getItem(key);
  if(previous===null){
    localStorage.setItem(key,JSON.stringify({schemaVersion:2,farmCode:code,original:raw,seq:0,latest:raw}));return
  }
  const record=JSON.parse(previous);
  if(record.farmCode!==code||record.schemaVersion!==2||record.latest===raw)return;
  if(s.farmCode!==code||!api.validate(s).valid)return;
  localStorage.setItem(key,JSON.stringify({...record,seq:record.seq+1,latest:raw}))
}
window.Pati=Object.freeze({care,treat,game,recipes,level,checkpoint})
})();
