/* Pati Puanı uses the existing coins field so returning players keep their balance. */
(()=> {
'use strict';
const api=window.BakicilikState;
const kind={feed:'hunger',clean:'cleanliness',pet:'happiness',play:'happiness',rest:'energy'};
// Small in-game rewards only. The numbers are fantasy game stats, not portions.
const menu={
 "seal": {
  "fish": [
   "Balık",
   28,
   6
  ],
  "herring": [
   "Ringa",
   32,
   6
  ],
  "mackerel": [
   "Uskumru",
   36,
   6
  ],
  "squid": [
   "Kalamar",
   24,
   6
  ],
  "anchovy": [
   "Hamsi",
   15,
   10
  ],
  "sardine": [
   "Sardalya",
   22,
   8
  ],
  "salmon": [
   "Somon",
   45,
   5
  ],
  "cod": [
   "Morina",
   42,
   6
  ],
  "sprat": [
   "Çaça ikilisi",
   26,
   9
  ],
  "octopus": [
   "Ahtapot",
   30,
   8
  ],
  "flounder": [
   "Pisi balığı",
   34,
   7
  ],
  "prawn": [
   "Karides",
   18,
   9
  ]
 },
 "cat": {
  "fish": [
   "Balık",
   28,
   6
  ],
  "chicken": [
   "Tavuk",
   34,
   6
  ],
  "kibble": [
   "Kedi maması",
   31,
   6
  ],
  "treat": [
   "Ödül lokması",
   18,
   6
  ],
  "turkey": [
   "Hindi dilimi",
   36,
   7
  ],
  "fillet": [
   "Somon fileto",
   40,
   6
  ],
  "beef": [
   "Dana küpleri",
   42,
   5
  ],
  "mousse": [
   "Ton püresi",
   25,
   9
  ],
  "wet": [
   "Yaş mama",
   45,
   5
  ],
  "duck": [
   "Ördek eti",
   32,
   8
  ],
  "crunch": [
   "Pati bisküvisi",
   15,
   10
  ],
  "tuna": [
   "Ton dilimi",
   29,
   8
  ]
 },
 "panda": {
  "panda0": [
   "Bambu filizi",
   41,
   5
  ],
  "panda1": [
   "Genç bambu",
   38,
   6
  ],
  "panda2": [
   "Bambu yaprağı",
   36,
   6
  ],
  "panda3": [
   "Dağ bambusu",
   32,
   6
  ],
  "panda4": [
   "Bambu özü",
   42,
   5
  ],
  "panda5": [
   "Taze sürgün",
   38,
   6
  ],
  "panda6": [
   "Bambu demeti",
   36,
   6
  ],
  "panda7": [
   "Elma dilimi",
   18,
   8
  ],
  "panda8": [
   "Havuç",
   21,
   8
  ],
  "panda9": [
   "Armut",
   15,
   9
  ],
  "panda10": [
   "Bambu lifi",
   36,
   6
  ],
  "panda11": [
   "Bambu lokması",
   45,
   5
  ]
 },
 "flamingo": {
  "flamingo0": [
   "Spirulina",
   32,
   6
  ],
  "flamingo1": [
   "Minik karides",
   26,
   7
  ],
  "flamingo2": [
   "Yeşil alg",
   38,
   6
  ],
  "flamingo3": [
   "Artemia",
   22,
   8
  ],
  "flamingo4": [
   "Kril",
   42,
   5
  ],
  "flamingo5": [
   "Plankton",
   29,
   7
  ],
  "flamingo6": [
   "Göl yosunu",
   35,
   6
  ],
  "flamingo7": [
   "Su piresi",
   18,
   8
  ],
  "flamingo8": [
   "Lagün tanesi",
   24,
   7
  ],
  "flamingo9": [
   "Tuzlu su algi",
   15,
   9
  ],
  "flamingo10": [
   "Mikro kabuklu",
   31,
   7
  ],
  "flamingo11": [
   "Flamingo yemi",
   45,
   5
  ]
 },
 "otter": {
  "otter0": [
   "Alabalık",
   32,
   6
  ],
  "otter1": [
   "Nehir balığı",
   26,
   7
  ],
  "otter2": [
   "Midye",
   38,
   6
  ],
  "otter3": [
   "Tatlı su karidesi",
   22,
   8
  ],
  "otter4": [
   "Yengeç",
   42,
   5
  ],
  "otter5": [
   "Kerevit",
   29,
   7
  ],
  "otter6": [
   "Kum midyesi",
   35,
   6
  ],
  "otter7": [
   "Sazan",
   18,
   8
  ],
  "otter8": [
   "Levrek",
   24,
   7
  ],
  "otter9": [
   "Nehir salyangozu",
   15,
   9
  ],
  "otter10": [
   "Gümüş balığı",
   31,
   7
  ],
  "otter11": [
   "Balık fileto",
   45,
   5
  ]
 },
 "dog": {
  "dog0": [
   "Köpek maması",
   32,
   6
  ],
  "dog1": [
   "Hindi",
   26,
   7
  ],
  "dog2": [
   "Tavuk",
   38,
   6
  ],
  "dog3": [
   "Kabak püresi",
   22,
   8
  ],
  "dog4": [
   "Dana eti",
   42,
   5
  ],
  "dog5": [
   "Somon fileto",
   29,
   7
  ],
  "dog6": [
   "Kuzu lokması",
   35,
   6
  ],
  "dog7": [
   "Havuç",
   18,
   8
  ],
  "dog8": [
   "Pati ödülü",
   21,
   8
  ],
  "dog9": [
   "Yeşil fasulye",
   15,
   9
  ],
  "dog10": [
   "Pirinçli mama",
   31,
   7
  ],
  "dog11": [
   "Yaş mama",
   45,
   5
  ]
 },
 "fox": {
  "fox0": [
   "Böğürtlen",
   15,
   9
  ],
  "fox1": [
   "Tavuk",
   26,
   7
  ],
  "fox2": [
   "Yaban mersini",
   21,
   8
  ],
  "fox3": [
   "Yumurta",
   22,
   8
  ],
  "fox4": [
   "Hindi",
   42,
   5
  ],
  "fox5": [
   "Elma",
   21,
   8
  ],
  "fox6": [
   "Kriket böceği",
   35,
   6
  ],
  "fox7": [
   "Dana eti",
   18,
   8
  ],
  "fox8": [
   "Ahududu",
   21,
   8
  ],
  "fox9": [
   "Un kurdu",
   15,
   9
  ],
  "fox10": [
   "Balık",
   31,
   7
  ],
  "fox11": [
   "Ördek",
   45,
   5
  ]
 },
 "hamster": {
  "hamster0": [
   "Darı",
   32,
   6
  ],
  "hamster1": [
   "Yulaf",
   26,
   7
  ],
  "hamster2": [
   "Kabak çekirdeği",
   21,
   8
  ],
  "hamster3": [
   "Brokoli",
   22,
   8
  ],
  "hamster4": [
   "Tane yem",
   42,
   5
  ],
  "hamster5": [
   "Kabak",
   29,
   7
  ],
  "hamster6": [
   "Salatalık",
   35,
   6
  ],
  "hamster7": [
   "Ay çekirdeği",
   18,
   8
  ],
  "hamster8": [
   "Haşlanmış yumurta",
   24,
   7
  ],
  "hamster9": [
   "Havuç",
   15,
   9
  ],
  "hamster10": [
   "Buğday",
   31,
   7
  ],
  "hamster11": [
   "Bezelye",
   45,
   5
  ]
 },
 "hedgehog": {
  "hedgehog0": [
   "Kirpi yemi",
   32,
   6
  ],
  "hedgehog1": [
   "Un kurdu",
   18,
   8
  ],
  "hedgehog2": [
   "Cırcır böceği",
   38,
   6
  ],
  "hedgehog3": [
   "Yumurta",
   22,
   8
  ],
  "hedgehog4": [
   "Tavuk",
   42,
   5
  ],
  "hedgehog5": [
   "İpek böceği",
   21,
   8
  ],
  "hedgehog6": [
   "Çekirge",
   35,
   6
  ],
  "hedgehog7": [
   "Hindi",
   18,
   8
  ],
  "hedgehog8": [
   "Böcekli mama",
   24,
   7
  ],
  "hedgehog9": [
   "Dana lokması",
   15,
   9
  ],
  "hedgehog10": [
   "Larva",
   18,
   8
  ],
  "hedgehog11": [
   "Küçük böcek",
   45,
   5
  ]
 },
 "rabbit": {
  "rabbit0": [
   "Çayır otu",
   41,
   5
  ],
  "rabbit1": [
   "Timothy otu",
   38,
   6
  ],
  "rabbit2": [
   "Marul",
   36,
   6
  ],
  "rabbit3": [
   "Karahindiba",
   22,
   8
  ],
  "rabbit4": [
   "Kişniş",
   42,
   5
  ],
  "rabbit5": [
   "Çayır peleti",
   29,
   7
  ],
  "rabbit6": [
   "Dereotu",
   35,
   6
  ],
  "rabbit7": [
   "Fesleğen",
   32,
   6
  ],
  "rabbit8": [
   "Yonca yaprağı",
   24,
   7
  ],
  "rabbit9": [
   "Havuç dilimi",
   15,
   9
  ],
  "rabbit10": [
   "Salatalık",
   31,
   7
  ],
  "rabbit11": [
   "Taze çimen",
   32,
   6
  ]
 },
 "squirrel": {
  "squirrel0": [
   "Fındık",
   32,
   6
  ],
  "squirrel1": [
   "Ceviz",
   26,
   7
  ],
  "squirrel2": [
   "Meşe palamudu",
   38,
   6
  ],
  "squirrel3": [
   "Kozalak tohumu",
   15,
   9
  ],
  "squirrel4": [
   "Kabak çekirdeği",
   18,
   8
  ],
  "squirrel5": [
   "Elma",
   21,
   8
  ],
  "squirrel6": [
   "Böğürtlen",
   15,
   9
  ],
  "squirrel7": [
   "Filiz",
   18,
   8
  ],
  "squirrel8": [
   "Yaban mersini",
   21,
   8
  ],
  "squirrel9": [
   "Çam fıstığı",
   15,
   9
  ],
  "squirrel10": [
   "Armut",
   18,
   8
  ],
  "squirrel11": [
   "Taze tomurcuk",
   45,
   5
  ]
 },
 "beaver": {
  "beaver0": [
   "Söğüt dalı",
   32,
   6
  ],
  "beaver1": [
   "Kavak kabuğu",
   26,
   7
  ],
  "beaver2": [
   "Nilüfer kökü",
   21,
   8
  ],
  "beaver3": [
   "Titrek kavak",
   22,
   8
  ],
  "beaver4": [
   "Su yoncası",
   42,
   5
  ],
  "beaver5": [
   "Kamış",
   29,
   7
  ],
  "beaver6": [
   "Huş dalı",
   35,
   6
  ],
  "beaver7": [
   "Söğüt yaprağı",
   18,
   8
  ],
  "beaver8": [
   "Elma dilimi",
   21,
   8
  ],
  "beaver9": [
   "Su bitkisi",
   15,
   9
  ],
  "beaver10": [
   "Kızılağaç",
   31,
   7
  ],
  "beaver11": [
   "Taze filiz",
   45,
   5
  ]
 },
 "raccoon": {
  "raccoon0": [
    "Yaban mersini",
    19,
    9
  ],
  "raccoon1": [
    "Elma dilimi",
    24,
    8
  ],
  "raccoon2": [
    "Ceviz",
    29,
    7
  ],
  "raccoon3": [
    "Yumurta",
    38,
    6
  ],
  "raccoon4": [
    "Tatlı mısır",
    34,
    7
  ],
  "raccoon5": [
    "Balık",
    44,
    5
  ],
  "raccoon6": [
    "Böğürtlen",
    21,
    8
  ],
  "raccoon7": [
    "Yengeç",
    36,
    6
  ],
  "raccoon8": [
    "Bezelye",
    18,
    9
  ],
  "raccoon9": [
    "Fındık",
    30,
    7
  ],
  "raccoon10": [
    "Haşlanmış tavuk",
    42,
    6
  ],
  "raccoon11": [
    "Karışık orman tabağı",
    45,
    5
  ]
}
};
 const raccoonFoodCards=[74, 77, 121, 75, 44, 49, 72, 52, 95, 120, 62, 63];
function offers(a){
  const list=Object.entries(menu[a.species]);
  const favourite=Array.from(a.id).reduce((n,k)=>n+k.codePointAt(0),0)%4;
  return list.map(([key,[label,amount,joy]],i)=>({key,label,amount,slot:a.species==="raccoon"?raccoonFoodCards[i]:Object.keys(menu).indexOf(a.species)*12+i,joy:i===favourite?12:joy,favourite:i===favourite}))
}
function extraXp(s,slot,tag,value,now){
  const m=s.tasks.completed,k='bonus_'+tag+'_'+slot;
  if(now-Date.parse(m[k])<86400000)return 0;
  m[k]=new Date(now).toISOString();
  return value
}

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
// The v1 task map already stores per-slot care timestamps. Animals are append-only.
// Display-only projection: no ticking writes, no trust/XP loss or repeated offline charge.
const minute=60000;
function rhythm(state,i,now=Date.now()){
  const a=state.animals[i],m=state.tasks.completed,created=Date.parse(a.createdAt);
  const when=key=>Date.parse(m[key+'_'+i])||created;
  const start=when('pp_rest'),until=Date.parse(m['nap_'+i])||0,base=m['bed_'+i];
  const end=[10,20,30].includes((until-start)/minute)&&start<=now+minute?until:0;
  const nap=end!==0&&Number.isInteger(base)&&base>=0&&base<=100;
  const sleeping=nap&&now<end;
  const age=key=>Math.min(1440,Math.max(0,(now-Math.max(when('pp_'+key),
    key==='feed'?when('treat'):key==='play'?when('fun'):key==='rest'&&nap?end:created))/minute));
  const ramp=(v,low,high)=>Math.max(0,Math.min(1,(v-low)/(high-low)));
  const fade=(raw,elapsed,grace,slope,min)=>Math.max(Math.min(raw,min),raw-Math.floor(Math.max(0,elapsed-grace)*slope));
  const love=ramp(age('pet'),28,56),play=ramp(age('play'),40,76);
  const needs={
    hunger:fade(a.needs.hunger,age('feed'),12,1.1,35),
    cleanliness:fade(a.needs.cleanliness,age('clean'),20,.85,35),
    happiness:fade(a.needs.happiness,age('play')+age('pet'),48,.45,40),
    energy:sleeping?Math.round(base+(a.needs.energy-base)*ramp(now,start,end)):fade(a.needs.energy,age('rest'),30,.65,35)
  };
  const hunger=1-ramp(needs.hunger,35,61),dirt=1-ramp(needs.cleanliness,35,62);
  const wishes=[];
  if(hunger>.12)wishes.push('feed');
  if(dirt>.12)wishes.push('wash');
  if(love>.1)wishes.push('pet');
  if(play>.1)wishes.push('play');
  if(needs.energy<50)wishes.push('rest');
  return {needs,sleeping,end,start,wishes,hunger,dirt,love,play,
    minutes:[10,10,20,30,30][api.computeAgeStage(a,now,m,i).stageIndex]}
}
function care(old,id,action,now=Date.now(),wake=null,food='fish'){
  const slot=old.animals.findIndex(a=>a.id===id);
  if(slot<0)return {ok:false};
  const dish=action==='feed'?offers(old.animals[slot]).find(d=>d.key===food):null;
  if(action==='feed'&&!dish)return {ok:false};
  const r=rhythm(old,slot,now);
  if((action==='rest'&&now<r.end)||(r.sleeping&&wake!==r.end))return {ok:false};
  if(r.sleeping){
    old=structuredClone(old);
    old.animals[slot].needs.energy=r.needs.energy;
    delete old.tasks.completed['bed_'+slot]
  }
  const result=api.applyCareAction(old,id,action,now);
  if(!result.ok)return result;
  const i=old.animals.findIndex(a=>a.id===id);
  if(dish){
    const n=result.state.animals[i].needs;
    n.hunger=plus(r.needs.hunger,dish.amount);
    n.happiness=plus(old.animals[i].needs.happiness,dish.joy)
  }
  if(action==='rest'){
    const marks=result.state.tasks.completed;
    marks['nap_'+i]=new Date(now+r.minutes*minute).toISOString();
    marks['bed_'+i]=r.needs.energy;
    result.state.animals[i].needs.energy=plus(r.needs.energy,35)
  }
  const full=(action==='rest'||dish?r.needs:old.animals[i].needs)[kind[action]]>=100;
  const reward=full?Math.ceil(rewards[action]/2):rewards[action];
  const amount=earn(old,result.state,action+'_'+i,reward,now);
  if(action==='rest')result.state.tasks.completed['pp_rest_'+i]=new Date(now).toISOString();
  if(amount){
    const items=result.state.inventory.items;
    const item={feed:'fish',clean:'kelp',play:'grain',pet:'grain',rest:'kelp'}[action];
    if((items[item]||0)<99){items[item]=(items[item]||0)+1;result.item=recipes[item][1]}
  }
  return result
}
function treat(s,id,item,now=Date.now()){
  const pet=s.animals.find(a=>a.id===id),items=s.inventory.items;
  if(!pet||!Object.hasOwn(recipes,item)||!items[item])return {ok:false};
  const slot=s.animals.indexOf(pet);
  if(rhythm(s,slot,now).sleeping)return {ok:false};
  s.tasks.completed['treat_'+slot]=new Date(now).toISOString();
  const [,,food,xp,energy]=recipes[item];
  items[item]--;pet.needs.hunger=plus(pet.needs.hunger,food);
  pet.needs.happiness=plus(pet.needs.happiness,8);pet.needs.energy=plus(pet.needs.energy,energy);
  pet.careXp=plus(pet.careXp,extraXp(s,slot,"treat",xp,now),1000000);pet.trust=plus(pet.trust,3)
}
function game(s,id,key,score,now=Date.now()){
  const pet=s.animals.find(a=>a.id===id);
  if(!pet||!['rings','wool','light'].includes(key))return {ok:false};
  const marks=s.tasks.completed,slot=s.animals.indexOf(pet);
  if(rhythm(s,slot,now).sleeping)return {ok:false};
  marks['fun_'+slot]=new Date(now).toISOString();
  marks['best_'+key]=Math.max(marks['best_'+key]||0,score);
  if(earn(s,s,key,12+Math.min(6,score)*3,now)){
    pet.careXp=plus(pet.careXp,extraXp(s,slot,'fun',key==='light'?12:8,now),1000000);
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
window.Pati=Object.freeze({offers,rhythm,care,treat,game,recipes,level,checkpoint})
})();
