/* Bakıcılık • Deniz Bahçesi. Artwork, motion and play. Requires Three r169 and BakicilikState. */
(() => {
'use strict';
const TAU = Math.PI * 2, {sin,cos,max,min,abs,hypot} = Math;
const clamp = (x,a,b)=>max(a,min(x,b));
const dist = (a,b)=>hypot(a.x-b.x,a.z-b.z);
const lerp = (a,b,k)=>a+(b-a)*k;
const turn = (a,b,k)=>a+Math.atan2(sin(b-a),cos(b-a))*k;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const colors = {cream:0xfff3d7, brown:0x925339, dark:0x3b2632, gold:0xffae29, coral:0xff574c, aqua:0x079b9d, mint:0x70d9ae,leaf:0x4eb449};
const {cream,brown,dark,gold,coral,aqua,mint,leaf}=colors;
const newcomers={"panda": ["Panda", "Bambu"], "flamingo": ["Flamingo", "Mercan"], "otter": ["Su samuru", "Çakıl"], "dog": ["Köpek", "Karamel"], "fox": ["Tilki", "Kıvılcım"], "hamster": ["Hamster", "Fındık"], "hedgehog": ["Kirpi", "Kestane"], "rabbit": ["Tavşan", "Ponpon"], "squirrel": ["Sincap", "Palamut"], "beaver": ["Kunduz", "Kütük"], "raccoon": ["Rakun", "Çakılcık"]};
const ages=['Bebek','Çocuk','Genç','Yetişkin','Yaşlı'];
let growthClock=()=>Date.now();
const days=a=>Math.floor(growth(a).elapsedDays);
const growth=a=>window.BakicilikState.computeAgeStage(a,growthClock());
const age=a=>growth(a).stageIndex;
const avatarNames=['Bahçıvan','Çiçekçi','Kaptan','Kaşif','Müzisyen','Dağcı','Dalgıç','Zeynep','Betül','Sörfçü','Taner','Sena','Deniz','Ebru Abla','Halil Dede'];
// Retired avatars retain their old numeric and stable IDs for saved records and older clients.
const selectableAvatars=avatarNames.map((_,i)=>i).filter(i=>i>=7);
const validOutfit=id=>typeof id==='string'&&selectableAvatars.some(i=>String(i)===id);
const avatarSlug=name=>String(name||'').toLocaleLowerCase('tr-TR').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,32);
const avatarIds=avatarNames.map((n,i)=>avatarSlug(n)||('avatar-'+i));
const avatarIndexOf=(avatarId,look)=>{if(typeof avatarId==='string'&&avatarId){const i=avatarIds.indexOf(avatarId);if(i>=0)return i}return Number.isInteger(look)&&look>=0&&look<avatarNames.length?look:-1};
const landmarks=[
  {name:'Fener iskelesi',x:7.29,z:.67,icon:'home',hint:'Gün batınca deniz feneri teknelere yol gösterir.',stamp:'Fener ışığı'},
  {name:'Kayalık kıyı',x:-7.08,z:1.33,icon:'seal',hint:'Dalgaların taşıdığı pembe kabukları gördün mü?',stamp:'İnci kabuğu'},
  {name:'Yonca tarlası',x:2.26,z:-6.42,icon:'pet',hint:'En uzun yoncanın dört yaprağı var.',stamp:'Dört yaprak'}
];

// Each cut builds a distinct garment on the original named character's rig.
const wardrobeSets={
  7:[
    ['Krem triko','knit',0xffefcf,0xb67c51,0x5a4237,'cable'],
    ['Denim ceket','jean',0x4a87b9,0xfff4de,0x233c60,'bag'],
    ['Bordo yağmurluk','rain',0x9e2346,0xf7b559,0x312c47,'boots'],
    ['Uzun kaban','long',0x83929d,0xe5e8df,0x323645,'belt'],
    ['Haki tulum','bib',0x647745,0xffd796,0x647745,'carrot'],
    ['Lavanta baharı','dress',0xc1a6ea,0xfffae7,0x625180,'flower']],
  8:[
    ['Bej trençkot','trench',0xe4bf90,0x875744,0x2c3757,'belt'],
    ['Bol kazak','loose',0xf787aa,0xffd2c5,0x5d4074,'heart'],
    ['Orman montu','puff',0x226248,0xaad296,0x2c3542,'hood'],
    ['Krem etek','skirt',0xffecd3,0x98405f,0x743e50,'pearl'],
    ['Mavi tulum','bib',0x3d77b6,0xffe8e9,0x3d77b6,'flower'],
    ['Kış kabanı','winter',0x82223c,0xffe3ca,0x372d43,'fur']],
  9:[
    ['Kıyı gömleği','beach',0x17c6c0,0xffef94,0x166381,'leaf'],
    ['Limon yağmurluk','rain',0xffbf18,0x1c5d87,0x1b4275,'boots'],
    ['Lacivert spor','track',0x162f64,0x63efff,0x183357,'stripe'],
    ['Keten yazlık','shirt',0xfff5d5,0xbd8e59,0xc89a68,'beads'],
    ['Can yeleği','float',0xff722d,0x202d45,0x22617f,'buckle'],
    ['Palmiye desenli','hood',0x168252,0xb8ef7c,0x304842,'leaf']],
  10:[
    ['Developer','hood',0x393e49,0xaeb6c9,0x293039,'cargo'],
    ['Kahve kaban','long',0x804834,0xffedcc,0x543c30,'cable'],
    ['Lacivert şıklık','blazer',0x18365b,0xe4f2ff,0xc1a077,'scarf'],
    ['Siyah spor','track',0x181d29,0xf9f9ff,0x242938,'stripe'],
    ['Kot ceket','jean',0x4b80ba,0xc04335,0x253450,'badge'],
    ['İş ceketi','work',0x266342,0xdcab49,0x434939,'cargo']],
  11:[
    ['Bahar elbisesi','dress',0xffdf80,0xfff6d7,0xfff1da,'flower'],
    ['Pudra hırka','cardi',0xe9a3ae,0xfffcf1,0x484357,'heart'],
    ['Mavi denim','jean',0x5a99cc,0xfdf5eb,0x2b426d,'pearl'],
    ['Buz mavisi spor','track',0x99d9fc,0xfafcff,0x4f79a9,'bag'],
    ['Krem palto','winter',0xf0dec3,0x956347,0x503633,'belt'],
    ['Bahçe tulumu','bib',0x478778,0xffe59c,0x478778,'flower']],
  12:[
    ['Krem blazer','blazer',0xf7e7ca,0x7698ac,0x182949,'square'],
    ['Gök gömlek','shirt',0x89c9f0,0xeff8ff,0x33456b,'stripe'],
    ['Gece hoodie','hood',0x202538,0x57b6ca,0x485265,'sport'],
    ['Kahve ceket','work',0x834935,0xedc596,0x433a39,'suede'],
    ['Zeytin mont','puff',0x77804b,0xffac52,0x414334,'cargo'],
    ['Siyah takım','blazer',0x20232e,0xfaf8f2,0x20232e,'tie']],
  13:[
    ['Bordo hırka','cardi',0x932b4c,0xf9dfc8,0x362c40,'pearl'],
    ['Bej trençkot','trench',0xeac699,0x693f34,0x825340,'bag'],
    ['Lavanta bluz','blouse',0xb99bd8,0xffedfa,0x463a5c,'bow'],
    ['Lacivert klasik','skirt',0x1d3862,0xffede9,0x213653,'pearl'],
    ['Bahçe önlüğü','apron',0x569360,0xffe6a7,0x403c55,'carrot'],
    ['Kış paltosu','winter',0x818997,0xd6c4bd,0x363045,'fur']],
  14:[
    ['Kareli ve yelek','vest',0x75452d,0xffd9a1,0x413737,'check'],
    ['Gri hırka','cardi',0x83838a,0xcde7f8,0x353a4b,'cable'],
    ['Kaşe ve kasket','long',0x213459,0xad7150,0x252b3e,'flat'],
    ['Yaz gömleği','shirt',0xffebc4,0xb37540,0x866853,'pen'],
    ['Bahçıvan ceketi','work',0x61764b,0xe8c47a,0x494532,'carrot'],
    ['Bordo triko','knit',0x872640,0xffe0be,0x39405a,'diamond']]
};
const styleOf=n=>Number.isInteger(n)&&n>0&&n<=6?n:0;

function world(canvas,clock) {
  const T=window.Bakicilik3D;
  const v=(...p)=>new T.Vector3(...p);
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-8,8,5,-5,.1,90);
  scene.background=new T.Color(0x7edee1);
  const sun=new T.DirectionalLight(0xffeed0,2.08);
  sun.position.set(-6,12,6); sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:32});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025;sun.shadow.bias=-.00026;sun.shadow.radius=3;
  scene.add(sun,new T.HemisphereLight(0xfff9ff,0xdbeaff,1.97));
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
  let seed=6371;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const geo=new Map(), mats=new Map(),maps=new Set();
  const geometry=(id,make)=>{if(!geo.has(id))geo.set(id,make());return geo.get(id)};
  function paint(color,flat=false) {
    if(color?.isMaterial)return color;
    let key=color+'_'+flat;
    if(!mats.has(key)) mats.set(key,flat?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.81}));
    return mats.get(key);
  }
  function softTexture(id,stops) {
    const c=document.createElement('canvas');c.width=c.height=128;
    const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);
    stops.forEach(([t,color])=>grad.addColorStop(t,color));
    ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;maps.add(map);
    const mat=new T.MeshBasicMaterial({map,transparent:id==='shadow',depthWrite:id!=='shadow'});
    mats.set(id,mat);return mat;
  }
  const ao=softTexture('shadow',[[0,'#36264266'],[.55,'#40304a33'],[1,'#331b4300']]);
  const ocean=softTexture('sea',[[0,'#60e4d1'],[.21,'#68dfdb'],[.26,'#54cdd8'],[.36,'#46bcdc'],[.52,'#4dafdd'],[1,'#90dcf0']]);
  function put(p,o,x,y,z) {p.add(o);o.position.set(x,y,z);return o}
  const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z);
  function mesh(p,g,c,x,y,z,w=1,h=1,d=1) {
    let m=put(p,new T.Mesh(g,paint(c)),x,y,z);
    m.scale.set(w,h,d);m.castShadow=m.receiveShadow=!m.material.isMeshBasicMaterial;
    return m;
  }
  function shade(p,x,z,w,d,y=.015) {
    let m=mesh(p,geometry('plane',()=>new T.PlaneGeometry()),ao,x,y,z,w,d,1);
    m.rotation.x=-Math.PI/2;return m;
  }
  function egg(p,c,x,y,z,w,h=w,d=w,detail=16) {
    return mesh(p,geometry('e'+detail,()=>new T.SphereGeometry(1,detail,Math.ceil(detail*.67))),c,x,y,z,w,h,d)
  }
  function box(p,c,x,y,z,w,h,d,round=false) {
    return mesh(p,geometry(round?'rounded':'box',()=>round?new T.RoundedBoxGeometry(1,1,1,2,.16):new T.BoxGeometry()),c,x,y,z,w,h,d)
  }
  function cyl(p,c,x,y,z,r,h,b=r,s=24) {
    const a=b/r;
    return mesh(p,geometry('c'+s+'-'+a,()=>new T.CylinderGeometry(1,a,1,s)),c,x,y,z,r,h,r)
  }
  function ring(p,c,x,y,z,r,b,flat=true) {
    const t=mesh(p,geometry('t'+b/r,()=>new T.TorusGeometry(1,b/r,8,48)),c,x,y,z,r,r,r);
    if(flat)t.rotation.x=-Math.PI/2;return t
  }
  function curve(p,c,r,points) {
    const g=geometry(JSON.stringify([r,points]),()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>v(...q))),12,r,6,false));
    return mesh(p,g,c,0,0,0)
  }
  // Batch rigid pieces by geometry and surface. Animated joints stay independent.
  function batch(root) {
    root.updateWorldMatrix(true,true);
    const inv=root.matrixWorld.clone().invert(), lists=new Map();
    root.traverse(m=>{if(m.isMesh&&!m.material.transparent){
      const k=[m.geometry.id,m.material.id,m.castShadow,m.receiveShadow].join('-');
      if(!lists.has(k))lists.set(k,[]);lists.get(k).push(m)
    }});
    for(const list of lists.values()){
      if(list.length<2)continue;
      const m=list[0], pack=new T.InstancedMesh(m.geometry,m.material,list.length);
      list.forEach((child,i)=>{pack.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,child.matrixWorld));child.removeFromParent()});
      pack.castShadow=m.castShadow;pack.receiveShadow=m.receiveShadow;root.add(pack)
    }
  }
  function remove(o) {
    if(!o)return;
    o.removeFromParent();o.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.userData.coat)m.geometry.dispose()})
  }
  const land=group(scene), foam=paint(0xe2fff7,true), light=paint(0xfffbe1,true);
  let sea=mesh(land,geometry('plane',()=>new T.PlaneGeometry()),ocean,0,-.86,0,72,72,1);
  sea.rotation.x=-Math.PI/2;
  const disc=(p,c,x,y,z,r,h,b=r)=>cyl(p,c,x,y,z,r,h,b,96);
  disc(land,0xffd28b,0,-.58,0,8.43,.8,8.93);
  disc(land,0x8cc854,0,-.22,0,8.1,.32,8.22);
  disc(land,0x9cd975,0,-.055,0,7.98,.11,8.1);
  ring(land,0xffda98,0,-.34,0,8.26,.23);
  const waves=[],glints=[],clouds=[],buoys=[],lilies=[];
  for(let i=0;i<3;i++)waves.push(ring(scene,foam,0,-.86,0,8.8+i*.4,.037));
  for(let i=0;i<235;i++){
    const a=rand()*TAU,r=9.4+rand()*10;
    egg(land,paint(i%4?0x94e2e8:0xbffff6,true),r*cos(a),-.85,r*sin(a),.08+rand()*.36,.01,.034,8)
  }
  function sparkle(x,y,z) {
    let node=group(scene,x,y,z);
    egg(node,light,0,0,0,.025,.14,.025,8);
    egg(node,light,0,0,0,.105,.023,.022,8);
    glints.push(node)
  }
  for(let i=0;i<30;i++){
    let a=rand()*TAU,r=9.1+rand()*6; sparkle(r*cos(a),-.71,r*sin(a))
  }
  for (let i=0;i<8;i++) {
    const a=i*TAU/8+.28,b=group(scene,10.5*cos(a),-.8,10.5*sin(a));
    cyl(b,coral,0,.18,0,.26,.36,.32);cyl(b,cream,0,.18,0,.292,.124,.31);
    egg(b,coral,0,.35,0,.264,.21,.264);
    ring(b,gold,0,.58,0,.078,.026,false); ring(b,foam,0,.013,0,.55,.018);buoys.push(b)
  }
  function ball(p,x,y,z,r){
    const node=group(p,x,y,z);
    for(let i=0;i<6;i++){
      const sector=geometry('stripe'+i,()=>new T.SphereGeometry(1,9,20,i*TAU/6,TAU/6));
      mesh(node,sector,[coral,cream,aqua,cream,gold,cream][i],0,0,0,r,r,r)
    }
    egg(node,cream,0,r*.96,0,r*.21,r*.07,r*.21);node.rotation.z=.74;return node
  }
  function pool(p,x,z,r,main=false) {
    let k=group(p,x,0,z);
    shade(k,0,0,2.7*r,2.7*r);
    disc(k,0x54a59b,0,.065,0,r+.15,.12,r+.18);
    disc(k,0x42d2dd,0,.145,0,r,.06);
    if(main){
      const prevSeed=seed;
      const size=512, image=document.createElement('canvas');image.width=image.height=size;
      const ctx=image.getContext('2d'), water=ctx.createRadialGradient(256,256,0,256,256,254);
      ['#248ed9','#31ace9','#4ecfea','#75e6de'].forEach((color,i)=>water.addColorStop([0,.55,.85,1][i],color));
      ctx.fillStyle=water;ctx.fillRect(0,0,size,size);
      ctx.lineCap='round';
      for(let j=0;j<71;j++){
        let x=rand()*size,y=rand()*size;
        ctx.strokeStyle='rgba(255,255,255,'+(.06+rand()*.26)+')';ctx.lineWidth=1.5+rand()*3;
        ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+13,y-6,x+18,y+4,x+31,y);ctx.stroke()
      }
      seed=prevSeed;
      const surface=new T.CanvasTexture(image); surface.colorSpace=T.SRGBColorSpace;maps.add(surface);
      const mat=new T.MeshBasicMaterial({map:surface});mats.set('pool',mat);
      mesh(k,geometry('water',()=>new T.CircleGeometry(r,96)),mat,0,.186,0).rotation.x=-Math.PI/2;
    }
    if(!main)disc(k,0x2ca9e5,0,.177,0,r*.82,.009);
    if(!main)disc(k,0x268bd2,0,.183,0,r*.62,.005);
    ring(k,0x85efe1,0,.17,0,r-.11,.056);
    const count=main?29:14;
    for(let i=0;i<count;i++) {
      const a=i*TAU/count;
      let stone=egg(k,[0xffedc8,0xffdfb7,0xfff1d9,0xffe1b8][i%4],cos(a)*r,.14,sin(a)*r,.21,.145+(i%3)*.027,r*3.53/count);
      stone.rotation.y=-a;
      if(i%3===0)egg(k,foam,.85*r*cos(a),.191,.85*r*sin(a),.12,.008,.028,8);
    }
    if(!main)return;
    for(let i=0;i<6;i++){
      const a=3+i*.97; sparkle(x+.66*r*cos(a),.27,z+.66*r*sin(a))
    }
    for(const [xx,zz] of [[-1.8,.2],[1.45,-1.34],[-1.42,.64]]){
      const pad=group(scene,x+xx,.2,z+zz);
      cyl(pad,0x57ca64,0,0,0,.26,.047);
      if(zz<.5){
        for(let i=0;i<5;i++)egg(pad,0xff93bb,.105*cos(i*TAU/5),.056,.105*sin(i*TAU/5),.096,.067,.096,10);
        egg(pad,gold,0,.107,0,.068)
      }
      batch(pad);lilies.push(pad)
    }
  }
  pool(land,-.42,-.42,2.63,true);
  function tree(p,x,z,s,kind=0) {
    const q=group(p,x,0,z);q.scale.setScalar(s);
    shade(q,0,0,2.6,2.3);
    cyl(q,brown,0,.77,0,.16,1.54,.23,10);
    cyl(q,brown,-.21,1.01,0,.089,.69,.13,10).rotation.z=.93;
    if(kind===1) {
      for(let i=0;i<3;i++) cyl(q,[0x207f69,0x32a675,0x6bc75d][i],0,1.48+i*.59,0,.095,1.19,1.04-i*.19,13)
    } else {
      const c=kind===2?[0xff909e,0xffafac,0xffc6ad]:[0x45ab52,0x68c448,0x94d94f];
      egg(q,c[0],0,1.9,0,1.03,1,.97);
      egg(q,c[1],-.52,2.16,.06,.81,.85,.82);
      egg(q,c[1],.55,2.13,.07,.76,.78,.86);
      egg(q,c[2],-.04,2.67,0,.85,.85,.86);
      for(let i=0;i<7;i++){
        const a=i*2.4;
        egg(q,kind===2?cream:i%2?0xff7944:gold,cos(a)*1.01,1.77+(i%3)*.38,sin(a)*.91,.139,.173,.139,10)
      }
    }
  }
  for(let a of [[-6.6,-1.5,1.04,2],[-6,-3.9,.98,1],[-2,-6.5,.94,1],[-.6,-6.89,1.14],[1,-6.54,.95,1],[5,-4.8,.93,2],[6.7,-2.5,1.19],[6.75,-.8,.76,1],[-6.36,2.42,.77],[5.93,3.32,.74,1]])tree(land,...a);
  function bush(x,z,s) {
    const q=group(land,x,0,z);q.scale.setScalar(s);
    shade(q,0,0,2.2,1.6);
    for(let i=0;i<3;i++)egg(q,[0x248c65,0x44b458,0x84ce4b][i],(i-1)*.44,i===1?.38:.19,0,.52,i===1?.64:.49,.52,12);
    for(let i=0;i<6;i++)egg(q,i%2?0xffef91:0xff9078,(rand()-.5)*1.42,.52+rand()*.25,.39,.074,.078,.074,8)
  }
  for(const pair of [[-6,-2,1.22],[-5.5,3.2,.87],[6.6,-2,1.17],[4.8,-4.2,.9],[1,-5.45,1.21],[-1,-5.9,.77],[-3.4,-1.52,.73],[5.83,3.63,.79],[2.6,5.76,.75],[-3.3,5.75,1],[-4.55,5.18,.78]])bush(...pair);
  function flower(x,z,i) {
    const q=group(land,x,0,z); q.rotation.y=rand()*TAU;
    const c=[0xfffbda,0xff6376,0xffbf13,0xfffdea,0xd689fa][i%5];
    cyl(q,leaf,0,.133,0,.023,.27,.032,6);
    for(let j=0;j<5;j++)egg(q,c,.079*cos(j*TAU/5),.278,.079*sin(j*TAU/5),.073,.056,.073,7);
    egg(q,gold,0,.327,0,.059,.044,.059,7)
  }
  for(let i=0;i<280;i++){
    const a=rand()*TAU,r=3.37+rand()*4.46,x=-.25+r*cos(a),z=-.19+r*sin(a);
    if(hypot(x,z)>7.83 || (abs(x)<1.25&&z>0) || (z<0&&x<-2&&x>-5.6) || (x>3.3&&z>-.91&&z<1.9))continue;
    if(i%4===0)flower(x,z,i);
    else if(i%3===0){
      for(let j=-1;j<=1;j++)egg(land,i%2?leaf:0x71be42,x+j*.07,.085,z,.043,.102+rand()*.053,.039,6).rotation.z=-j*.62;
    } else egg(land,i%2?0x9ad357:0xc9e77a,x,.002,z,.087+rand()*.13,.009,.07,7)
  }
  const paths=[];
  function path(p,x,z,rot=0) {
    if(p===land)paths.push([x,z,rot]);
    let o=group(p,x,.028,z);o.rotation.y=rot;
    box(o,0xeeb976,0,0,0,1.12,.09,.61,true);
    box(o,0xffdf9f,0,.037,0,1.12,.09,.61,true)
  }
  for(let i=0;i<7;i++)path(land,.36*sin(i*.87),3.18+.69*i,.19*cos(i*.87));
  for(let i=0;i<6;i++)path(land,-3.94+.18*sin(i),-1.44+i*.72,.11*sin(i));
  for(let i=0;i<6;i++)path(land,3.94+i*.71,.74+.17*cos(i),1.5);
  function fence(x,z,angle,n,flags=false) {
    const f=group(land,x,0,z); f.rotation.y=angle;
    for(let i=0;i<=n;i++){
      box(f,cream,i, .41,0,.172,.82,.18,true);
      cyl(f,0xffce88,i,.84,0,.042,.17,.145,4).rotation.y=.785;
    }
    for(let y of [.27,.62])box(f,0xffdfaf,n*.5,y,-.048,n,.145,.11);
    if(flags){
      for(let u of [0,n]){
        cyl(f,brown,u,1.24,0,.063,2.48);egg(f,gold,u,2.51,0,.118)
      }
      curve(f,brown,.023,[[0,2.42,0],[n/2,1.84,0],[n,2.42,0]]);
      for(let i=0;i<8;i++){
        const u=(i+.5)/8;
        let flag=cyl(f,[coral,gold,aqua,0xff8fab][i%4],u*n,1.65+2.32*(u-.5)**2,0,.265,.42,.007,3);
        flag.scale.z*=.12;flag.rotation.y=Math.PI/6
      }
    }
  }
  fence(-6.95,.71,.65,3);fence(.37,-4.84,-.29,4,true);fence(1.5,6.65,.48,3);fence(-4.15,5.82,-.47,3);
  // Boathouse, complete with scalloped roof, porthole and a life ring.
  const home=group(land,-4.05,0,-3.45);home.rotation.y=.35;
  shade(home,0,0,5,4.25);
  box(home,0xe79a62,0,.19,0,3.33,.33,2.87,true);
  box(home,0xffdfaa,0,1.22,0,3.02,2.13,2.52,true);
  for(let i=-5;i<=5;i++)box(home,0xffedc3,i*.266,1.26,1.253,.251,1.97,.081,true);
  for(const side of [-1,1]){
    box(home,cream,side*1.43,1.23,1.25,.2,2.12,.2,true);
    let wing=group(home,0,3.42,0);wing.rotation.z=-side*.64;
    box(wing,0x193c75,side*1.13,0,0,2.42,.21,3.17,true);
    for(let i=-5;i<=5;i++)
      box(wing,i%2?0x2a79c9:0x459be2,side*1.13,.117,i*.288,2.45,.28,.302,true);
    box(wing,cream,side*1.13,.027,1.624,2.48,.21,.16,true)
  }
  for(let i=0;i<11;i++)box(home,0xffdfac,0,2.2+i*.1,.14,2.93-i*.265,.118,2.31);
  box(home,coral,0,3.6,0,.32,.24,3.53,true);
  box(home,cream,.96,3.11,-.54,.45,1.2,.49,true);
  box(home,coral,.96,3.74,-.54,.6,.22,.62,true);
  for(let i=0;i<3;i++)clouds.push(egg(scene,paint(0xfff8f1,true),-3.28,4+i*.39,-4.29,.175));
  egg(home,aqua,0,2.56,1.341,.345,.345,.041);
  ring(home,cream,0,2.56,1.378,.334,.07,false);
  for(let i=0;i<2;i++)box(home,cream,0,2.56,1.39,.058,.64,.05).rotation.z=i*1.57;
  box(home,0xb76639,-.32,1.014,1.341,1.05,1.76,.15,true);
  box(home,0x2278ac,-.32,1.017,1.412,.891,1.6,.14,true);
  egg(home,gold,-.06,1.034,1.522,.085);
  box(home,cream,.788,1.34,1.37,.813,.86,.14,true);
  box(home,0x49899a,.788,1.34,1.453,.66,.68,.03);
  for(let i=0;i<2;i++)box(home,cream,.788,1.34,1.49,.07,.71,.05).rotation.z=i*1.57;
  box(home,0xd57650,.788,.91,1.5,.96,.25,.36,true);
  for(let i=0;i<5;i++)egg(home,[coral,leaf,gold,leaf,coral][i],.42+i*.19,1.07,1.61,.107,.138,.113,10);
  box(home,0xdf975c,-.34,.18,1.771,1.4,.26,.58,true);
  ring(home,coral,-1.19,1.18,1.48,.274,.092,false);
  for(let i=0;i<4;i++)box(home,cream,-1.19+.27*cos(i*1.57),1.18+.27*sin(i*1.57),1.48,.183,.13,.19,true).rotation.z=i*1.57;
  // Timber jetty, parasol and striped picnic rug.
  for(let i=0;i<7;i++){
    const x=7.95+.46*i;
    box(land,i%2?0xd78348:0xe89e5e,x,.022,.72,.444,.19,2.13,true);
    if(i%3===0)for(let z of [-.245,1.685]){
      cyl(land,brown,x,-.23,z,.139,1.37);
      cyl(land,0xffcf85,x,.483,z,.158,.11)
    }
  }
  const umbrella=group(land,4.16,0,-2.18);
  shade(umbrella,0,0,3.65,3.3);
  cyl(umbrella,cream,0,1,0,.056,2.2);
  egg(umbrella,gold,0,2.41,0,.135);
  for(let i=0;i<10;i++){
    let wedge=geometry('sun'+i,()=>new T.SphereGeometry(1,7,8,i*TAU/10,TAU/10,0,1.29));
    mesh(umbrella,wedge,i%2?cream:coral,wedge,0,1.66,0,1.37,.71,1.37)
  }
  box(umbrella,cream,0,.04,.5,2.13,.07,1.74,true);
  for(let i=-3;i<=3;i++)box(umbrella,0xff9790,i*.287,.082,.5,.127,.012,1.66);
  box(umbrella,0xe5a455,.477,.341,.78,.71,.48,.52,true);
  box(umbrella,brown,.477,.546,.78,.76,.09,.575,true);
  ring(umbrella,brown,.477,.574,.78,.232,.036,false);

  // Shoreline landmarks sit beyond the walkable rim, so older furniture and
  // the pool / beach ball paths keep their exact coordinates.
  const beacon=group(land,9.91,0,.61);
  cyl(beacon,0x1a557e,0,.23,0,.71,.23,.8);
  cyl(beacon,cream,0,1.17,0,.395,1.69,.612);
  for(let i=0;i<2;i++)cyl(beacon,coral,0,.79+.65*i,0,.546-.084*i,.243,.582-.084*i);
  cyl(beacon,0x195478,0,2.05,0,.64,.14);
  cyl(beacon,paint(0xffdf76,true),0,2.42,0,.414,.67);
  for(let i=0;i<6;i++)cyl(beacon,0x1a557e,.42*cos(TAU*i/6),2.42,.42*sin(TAU*i/6),.036,.67);
  cyl(beacon,0x1a557e,0,2.93,0,.05,.44,.62);
  egg(beacon,gold,0,3.21,0,.112);
  const glimmer=egg(scene,paint(0xfff6cf,true),9.91,2.46,1.051,.169);
  const rocky=group(land,-7.92,-.35,1.16);
  for(let j=0;j<5;j++){
    const b=egg(rocky,[0x7096b2,0x89a9c9,0x536f98][j%3],-.34*(j%2),.025,-1.47+j*.72,.67,.67+(j%2)*.32,.66,10);
    b.rotation.y=j*.76
  }
  const shell=group(rocky,-.26,.89,-.84);shell.rotation.y=1.91;shell.rotation.x=-.37;
  for(let j=-3;j<=3;j++){
    const f=group(shell);f.rotation.z=j*.35;
    egg(f,j%2?0xff9d91:0xffc4ac,0,.34,0,.141,.39,.165)
  }
  egg(shell,cream,0,.116,.2,.173);
  const meadow=group(land,3.08,.25,-7.39);
  egg(meadow,0x67c97c,0,-.62,0,1.72,.68,.84);
  meadow.rotation.y=-.37;meadow.rotation.x=.26;
  for(let j=-2;j<=2;j++){
    const stem=group(meadow,j*.49,-.14,.22*cos(j*2));stem.rotation.z=-.21*j;
    const h=1.4+.42*cos(j*2);
    cyl(stem,0x2b9574,0,h*.5,0,.035,h);
    for(let k=0;k<4;k++){
      const l=group(stem,0,h,0);l.rotation.z=k*Math.PI/2+j*.42;
      for(const sign of [-1,1])egg(l,k%2?0x49bc7e:0x83dd7a,sign*.084,.18,0,.122,.211,.089).rotation.z=-sign*.39
    }
    egg(stem,gold,0,h,.072,.084)
  }

  batch(land);

  // The hinged chin, tongue and food all share the muzzle's coordinate system.
  // The same motion therefore follows the head through turns and growth.
  function makeMouth(face,cat,fur) {
    const top=cat?-.156:-.153,depth=cat?.745:.748,width=cat?.134:.155;
    const jaw=group(face,0,top,depth),hinge=group(jaw,0,0,-.148);
    egg(hinge,cat?0xfff0dd:fur,0,-.047,.097,width*1.12,.083,.076,24);
    const opening=egg(jaw,0x602c40,0,0,0,width,.1,.022,28);
    const tongue=egg(jaw,0xff8899,0,0,.018,width*.68,.04,.012,24);
    const food=group(face);

    jaw.visible=food.visible=false;food.scale.setScalar(0);
    return {jaw,hinge,opening,tongue,food,top,depth}
  }
  // Shared by the in-game mouth rig and the offline catalogue renderer.
  function seaCatch(p,k){
    const fish=(g,c,belly,fin,len,h,pattern)=>{
      const l=len;
      egg(g,c,-.042,0,0,l,h,.104,24);
      egg(g,belly,-.057,-h*.37,.016,l*.9,h*.61,.101,20);
      for(const s of [-1,1]){
        const tail=egg(g,fin,l+.021,s*h*.33,0,.103,.044,.027);
        tail.rotation.z=s*.56
      }
      egg(g,fin,.018,h*.85,0,.069,.04,.024).rotation.z=.23;
      egg(g,0xfffdee,-.042-l*.59,.016,.091,.041);
      egg(g,0x152c48,-.042-l*.62,.014,.118,.026);
      egg(g,fin,-.044,-.02,.098,.063,.028,.018).rotation.z=-.45;
      if(pattern==='spots')for(let i=0;i<4;i++)egg(g,fin,-.044+.044*i,.064-.011*(i%2),.092,.013);
      if(pattern==='stripe')curve(g,fin,.009,[[-.132,0,.098],[-.01,.017,.11],[.156,.005,.073]]);
      if(pattern==='rainbow')egg(g,0xf5807d,.012,.009,.096,.154,.024,.014);
      if(pattern==='chin')curve(g,0xad976f,.009,[[-.262,-.052,0],[-.237,-.09,0],[-.235,-.126,0]])
    };
    if(k==='anchovy'){
      fish(p,0x405886,0xe4eef5,0x659bc1,.258,.077,'stripe')
    }else if(k==='sardine'){
      fish(p,0x548cc4,0xe1fcf4,0x183c74,.223,.118,'spots')
    }else if(k==='salmon'){
      fish(p,0x5a9c91,0xffddc6,0xb94a51,.249,.132,'rainbow')
    }else if(k==='cod'){
      fish(p,0xaf884f,0xffedc7,0x6a542c,.233,.139,'chin');
      for(const x of [-.08,.107])egg(p,0x886639,x,.103,0,.053,.056,.015)
    }else if(k==='sprat'){
      for(let s of [-1,1]){
        const fry=group(p,s*.068,s*.079,0);fry.scale.setScalar(.69);fry.rotation.z=.13*s;
        fish(fry,0x3a99aa,0xfff9cc,0xf8b644,.232,.095,'')
      }
    }else if(k==='octopus'){
      egg(p,0xb879c4,-.119,.024,0,.14,.15,.119);
      for(let i=-2;i<=2;i++)curve(p,i%2?0xd48dac:0xa36caf,.026,[[-.084,.002,.026*i],[.05,.027*i-.024,0],[.153,.066*i,.031],[.224,.055*i+.023,.041],[.213,.055*i+.048,.049]]);
      egg(p,0xffffff,-.099,.015,.115,.042);egg(p,dark,-.108,.012,.142,.022)
    }else if(k==='flounder'){
      egg(p,0xd68e41,-.034,0,0,.247,.174,.05,24);
      egg(p,0xba7038,-.052,0,.014,.231,.136,.052);
      cyl(p,0xe5a353,.221,0,0,.021,.12,.115,3).rotation.z=-1.57;
      for(const s of [-1,1]){egg(p,0xfff9e4,-.177,.043*s,.054,.036);egg(p,dark,-.187,.043*s,.078,.021)}
      for(const [x,y] of [[.068,0],[0,.079],[0,-.068],[-.076,.021]])egg(p,0xfbc27a,x,y,.065,.025,.023,.011)
    }else if(k==='prawn'){
      for(let j=0;j<6;j++){
        const a=j*.46;
        egg(p,j%2?0xff8b69:0xffbe97,.153*cos(a),.117*sin(a)-.046,0,.069,.053+j*.007,.086).rotation.z=a
      }
      for(const s of [0,1])egg(p,0xe15649,.084+s*.087,-.123,0,.05,.089,.026).rotation.z=s?1.12:-.8;
      egg(p,dark,-.106,.055,.076,.022)
    }else return false;
    return true
  }
  function catBites(p,k){
    if(k==='turkey'||k==='duck'){
      const pale=k==='turkey';
      for(let i=-1;i<=1;i++){
        const cut=group(p,i*.117,i*.021,-i*.039);
        cut.rotation.z=-.53;
        egg(cut,pale?0xcb8748:0x8c4137,0,0,0,.105,.153,.052);
        egg(cut,pale?0xffe4ba:0xe08e73,0,.004,.017,.088,.135,.05);
        if(!pale)for(let j=-1;j<=1;j++)egg(cut,0xffbc78,0,j*.049,.063,.059,.011,.009).rotation.z=.41
      }
    }else if(k==='fillet'){
      box(p,0x3f6774,0,-.075,0,.493,.043,.181,true);
      box(p,0xff825f,0,.023,0,.51,.174,.185,true);
      for(let i=-2;i<=2;i++){
        const x=i*.092;
        curve(p,0xffddd1,.011,[[x-.034,-.055,.093],[x+.005,.021,.096],[x-.022,.091,.092],[x-.036,.111,0]])
      }
    }else if(k==='beef'){
      for(let i=-1;i<=1;i++){
        const cube=group(p,i*.153,i===0?.066:-.054,.015);
        cube.rotation.set(.34,.27*i,.27*i);
        box(cube,0xa34c36,0,0,0,.17,.16,.166,true);
        for(const x of [-.033,.03])box(cube,0xffaa80,x,0,.081,.016,.119,.009,true).rotation.z=.53
      }
    }else if(k==='mousse'){
      for(let i=-1;i<=1;i++){
        const x=i*.124;
        egg(p,0xe88876,x,i===0?.05:-.052,i*.019,.115,.083,.1);
        egg(p,0xfbb69a,x,(i===0?.05:-.052)+.023,.031+i*.019,.109,.082,.084);
        for(const j of [-1,1])egg(p,0xb9615d,x+j*.029,(i===0?.05:-.052)+.039,.112+i*.019,.009,.036,.007).rotation.z=-.53
      }
    }else if(k==='wet'){
      cyl(p,0xb25841,0,-.021,0,.147,.182,.196,24);
      egg(p,0xffaa64,0,.062,0,.172,.046,.17);
      for(let j=0;j<5;j++)egg(p,j%2?0x903e2b:0xc87542,.093*cos(j*1.37),.104,.087*sin(j*1.37),.06,.047,.052,12);
      egg(p,0xffbd73,.064,.026,.155,.028,.068,.022)
    }else if(k==='crunch'){
      egg(p,0xcb7a32,0,-.053,0,.127,.094,.057);
      egg(p,0xfbc975,0,-.046,.02,.109,.076,.052);
      for(let i of [-1.5,-.5,.5,1.5])egg(p,0xec9c4e,i*.094,.136-.038*Math.abs(i*1.4),.007,.047,.064,.053).rotation.z=-i*.3
    }else if(k==='tuna'){
      const slice=group(p);slice.rotation.z=.08;
      egg(slice,0xb8494e,0,0,0,.23,.137,.073);
      egg(slice,0xf58378,0,0,.022,.213,.12,.074);
      for(let j=-1;j<=1;j++)curve(slice,0xffccb9,.009,[[j*.084-.012,-.091,.063],[j*.084+.018,0,.091],[j*.084-.014,.094,.052]])
    }else return false;
    return true
  }
  const pantry={"panda0": ["shoot", 0], "panda1": ["cane", 1], "panda2": ["leaf", 2], "panda3": ["cane", 3], "panda4": ["mix", 4], "panda5": ["shoot", 5], "panda6": ["bundle", 6], "panda7": ["apple", 7], "panda8": ["carrot", 8], "panda9": ["pear", 9], "panda10": ["bundle", 10], "panda11": ["cube", 11], "flamingo0": ["mix", 1], "flamingo1": ["prawn", 2], "flamingo2": ["leaf", 3], "flamingo3": ["shrimp", 4], "flamingo4": ["shrimp", 5], "flamingo5": ["roe", 6], "flamingo6": ["bundle", 7], "flamingo7": ["roe", 8], "flamingo8": ["grain", 9], "flamingo9": ["leaf", 10], "flamingo10": ["shell", 11], "flamingo11": ["grain", 12], "otter0": ["salmon", 2], "otter1": ["fish", 3], "otter2": ["shell", 4], "otter3": ["prawn", 5], "otter4": ["crab", 6], "otter5": ["shrimp", 7], "otter6": ["shell", 8], "otter7": ["cod", 9], "otter8": ["flounder", 10], "otter9": ["snail", 11], "otter10": ["herring", 12], "otter11": ["fillet", 13], "dog0": ["kibble", 3], "dog1": ["turkey", 4], "dog2": ["chicken", 5], "dog3": ["mix", 6], "dog4": ["beef", 7], "dog5": ["fillet", 8], "dog6": ["cube", 9], "dog7": ["carrot", 10], "dog8": ["crunch", 11], "dog9": ["cane", 12], "dog10": ["bowl", 13], "dog11": ["wet", 14], "fox0": ["berry", 4], "fox1": ["chicken", 5], "fox2": ["blue", 6], "fox3": ["egg", 7], "fox4": ["turkey", 8], "fox5": ["apple", 9], "fox6": ["insect", 10], "fox7": ["beef", 11], "fox8": ["red", 12], "fox9": ["worm", 13], "fox10": ["fish", 14], "fox11": ["duck", 15], "hamster0": ["bundle", 5], "hamster1": ["grain", 6], "hamster2": ["seed", 7], "hamster3": ["tree", 8], "hamster4": ["grain", 9], "hamster5": ["round", 10], "hamster6": ["round", 11], "hamster7": ["seed", 12], "hamster8": ["egg", 13], "hamster9": ["carrot", 14], "hamster10": ["bundle", 15], "hamster11": ["pea", 16], "hedgehog0": ["kibble", 6], "hedgehog1": ["worm", 7], "hedgehog2": ["insect", 8], "hedgehog3": ["egg", 9], "hedgehog4": ["chicken", 10], "hedgehog5": ["worm", 11], "hedgehog6": ["insect", 12], "hedgehog7": ["turkey", 13], "hedgehog8": ["bowl", 14], "hedgehog9": ["beef", 15], "hedgehog10": ["worm", 16], "hedgehog11": ["insect", 17], "rabbit0": ["bundle", 7], "rabbit1": ["bundle", 8], "rabbit2": ["leaf", 9], "rabbit3": ["bloom", 10], "rabbit4": ["sprig", 11], "rabbit5": ["grain", 12], "rabbit6": ["sprig", 13], "rabbit7": ["leaf", 14], "rabbit8": ["sprig", 15], "rabbit9": ["carrot", 16], "rabbit10": ["round", 17], "rabbit11": ["bundle", 18], "squirrel0": ["nut", 8], "squirrel1": ["walnut", 9], "squirrel2": ["acorn", 10], "squirrel3": ["seed", 11], "squirrel4": ["seed", 12], "squirrel5": ["apple", 13], "squirrel6": ["berry", 14], "squirrel7": ["shoot", 15], "squirrel8": ["blue", 16], "squirrel9": ["nut", 17], "squirrel10": ["pear", 18], "squirrel11": ["bloom", 19], "beaver0": ["stick", 9], "beaver1": ["bark", 10], "beaver2": ["carrot", 11], "beaver3": ["stick", 12], "beaver4": ["sprig", 13], "beaver5": ["bundle", 14], "beaver6": ["stick", 15], "beaver7": ["leaf", 16], "beaver8": ["apple", 17], "beaver9": ["leaf", 18], "beaver10": ["bark", 19], "beaver11": ["shoot", 20], "raccoon0": ["blue", 10],"raccoon1": ["apple", 11],"raccoon2": ["walnut", 12],"raccoon3": ["egg", 13],"raccoon4": ["grain", 14],"raccoon5": ["fish", 15],"raccoon6": ["berry", 16],"raccoon7": ["crab", 17],"raccoon8": ["pea", 18],"raccoon9": ["nut", 19],"raccoon10": ["chicken", 20],"raccoon11": ["mix", 21]};
  function harvest(p,k){
    const [shape,j]=pantry[k],green=[0x459851,0x79b94a,0x2e9c63,0xb3cd4a][j%4];
    const seed=0xf3c66e,peach=0xf99161, cocoa=0x8c4937;
    const dot=(c,x,y,z,w,h=w,d=w,r=0)=>{const m=egg(p,c,x,y,z,w,h,d,12);m.rotation.z=r;return m};
    const stem=(x,y)=>{dot(cocoa,x,y,0,.016,.07,.013,-.3);dot(green,x+.055,y+.026,0,.072,.032,.016,.5)};
    if(['leaf','sprig','bloom'].includes(shape)){
      for(let i=-1;i<=1;i++){
        dot(green,i*.103,0,.012*(1-abs(i)),.088,.184,.042,-i*.74);
        dot(0xd5ef84,i*.077,-.029,.052,.009,.131,.009,-i*.74)
      }
      if(shape==='bloom')for(let i=0;i<9;i++)dot(0xffc325,.061*cos(i*.7),.061*sin(i*.7),.093,.037)
    }else if(['stick','shoot','cane','bundle','bark'].includes(shape)){
      const wood=shape==='bark'||shape==='stick',c=wood?cocoa:green;
      const count=shape==='bundle'?6:shape==='shoot'?1:2;
      for(let i=0;i<count;i++){
        const y=(i-(count-1)*.5)*.207/count,rad=shape==='shoot'?.133:.108/count;
        const rod=cyl(p,c,0,y,i*.006,rad,.46+(i%3)*.044,shape==='shoot'?.018:rad,10);
        rod.rotation.z=1.5+i*.046;
        if(count<=2)for(let t of [-1,0,1])dot(wood?seed:0xbddd69,t*.145,y,.01,.012,rad+.008,rad+.008,.09)
      }
      if(shape!=='bark')dot(0x93d348,.123,.12,.028,.1,.04,.024,.55)
    }else if(['round','carrot'].includes(shape)){
      if(shape==='round'){
        for(let i=-1;i<=1;i++){dot(green,i*.113,i*.026,i*.047,.117,.134,.033);dot(0xe0f79b,i*.113,i*.026,i*.047+.015,.095,.112,.03)}
      }else{
        cyl(p,0xff8d2f,-.034,0,0,.118,.407,.014).rotation.z=-1.42;
        for(let i=-1;i<=1;i++)dot(green,.209,.068*i+.03,0,.1,.036,.027,i*.61);
        for(let i=0;i<3;i++)dot(0xd66125,.107-i*.08,.011,.105-.018*i,.008,.037,.007,.24)
      }
    }else if(['red','blue','berry','pea','tree'].includes(shape)){
      const c=({red:0xe83d52,blue:0x4d64c5,berry:0x5a377b,pea:0x87c635,tree:0x439e36})[shape];
      if(shape==='tree')dot(0x93ce54,0,-.079,-.033,.072,.155,.065);
      for(let i=0;i<6;i++){let x=.129*cos(i*2.4),y=.091*sin(i*2.4);
        dot(c,x,y,i*.016,.085);dot(0xffffff,x-.022,y+.039,i*.016+.071,.012)}
      if(shape!=='tree')dot(green,.078,.146,.067,.086,.042,.021,.23)
    }else if(['apple','pear','nut','walnut','acorn','egg'].includes(shape)){
      const c=({apple:0xf4534b,pear:0xc7d950,nut:0xe09b51,walnut:0xbc733d,acorn:0xe1a25b,egg:0xfffdf0})[shape];
      dot(c,0,-.02,0,.177,.169,.13);
      if(shape==='apple'||shape==='pear'){dot(c,0,.069,0,shape==='pear'?.098:.175,.114,.111);stem(0,.19)}
      else if(shape==='egg')dot(0xfdb32f,0,-.02,.112,.092,.096,.059);
      else if(shape==='acorn'){dot(cocoa,0,.106,0,.187,.082,.152);stem(0,.173)}
      else for(let i=-1;i<=1;i++)dot(seed,i*.081,0,.121-.019*abs(i),.013,.116,.012,i*.21)
    }else if(['worm','insect','snail','shrimp','shell','crab'].includes(shape)){
      const shell=shape==='shell'||shape==='snail',c=shell?0x835488:shape==='insect'?cocoa:shape==='worm'?seed:peach;
      if(shell){
        dot(c,0,0,0,.226,.147,.113);
        for(let i=-2;i<=2;i++)dot(0xffbb9a,i*.057,0,.106-i*i*.009,.015,.118,.015,-i*.23);
        if(shape==='snail')dot(seed,0,-.127,.01,.239,.062,.074)
      }else{
        for(let i=-3;i<=3;i++)dot(c,i*.068,.076-.019*i*i,0,.057,.079-.008*abs(i),.061);
        if(shape==='crab'||shape==='insect')for(const t of [-1,1]){
          dot(c,t*.229,.093,0,.065,.092,.06,-t*.52);
          for(let i=0;i<3;i++)dot(c,t*(.069+.042*i),-.09,.013,.015,.089,.016,t*.52)
        }
        dot(dark,-.173,-.02,.059,.014)
      }
    }else if(shape==='cube'){
      for(let i=-1;i<=1;i++)box(p,[0xb4b94c,0xad5840][+(k.startsWith('dog'))],i*.139,i===0?.064:-.046,0,.173,.134,.146,true).rotation.z=.18*i
    }else{
      const color=shape==='mix'?(k.startsWith('dog')?0xff9c34:green):seed;
      if(shape==='bowl'||shape==='mix')cyl(p,0x4cb4b4,0,-.058,0,.213,.128,.147);
      for(let i=0;i<9;i++)dot(i%2?color:shape==='seed'?0x926347:0xffe4aa,.153*cos(2.4*i),.046+.068*sin(2.4*i),.038+.012*i,.039,shape==='seed'?.09:.057,.043,i)
    }
  }
  function serve(m,key){
    if(m.dish===key)return;
    const p=m.food;
    p.clear();m.dish=key;
    if(Object.hasOwn(pantry,key)){
      const shape=pantry[key][0];
      if(['salmon','fish','cod','herring','flounder','fillet','kibble','turkey','chicken','beef','crunch','wet','duck','prawn'].includes(shape))key=shape;
      else return harvest(p,key)
    }
    if(seaCatch(p,key)||catBites(p,key))return;
    if(key==='chicken'){
      egg(p,0xffcc80,-.068,0,0,.235,.16,.137);
      for(let i=0;i<3;i++)egg(p,0xc37c3c,-.17+i*.101,.033,.128,.025,.072,.014).rotation.z=-.38;
      egg(p,0xffefc5,.17,0,0,.119,.087,.057)
    }else if(key==='kibble'){
      for(let i=0;i<7;i++)cyl(p,i%2?0x975039:0xe7994d,(i%4)*.145-.216+(i>3?.066:0),i<4?-.05:.068,.04,.078,.105,.085,6).rotation.x=1.38
    }else if(key==='treat'){
      for(let side of [-1,1])egg(p,0xed6b64,.071*side,.01,0,.103,.168,.08).rotation.z=-side*.69;
      egg(p,0xffcf84,0,.01,.078,.04)
    }else if(key==='squid'){
      egg(p,0xffd3cf,-.095,0,0,.21,.133,.111);
      for(let side of [-1,1])egg(p,0xea8697,-.174,.077*side,0,.116,.099,.041);
      for(let i=-1;i<=1;i++)curve(p,0xf49b9e,.026,[[.025,i*.038,0],[.143,i*.063,.031],[.224,i*.095-.03,.057],[.27,i*.112,0]]);
      egg(p,dark,-.053,.037,.109,.028)
    }else{
      const stripe=key==='mackerel',slim=key==='herring';
      egg(p,stripe?0x208e95:slim?0xbfdaf3:0x50b9f4,0,0,0,.315,slim?.115:.16,.112);
      const fin=stripe?0x176778:slim?0xf5bd53:0x1472be;
      for(const sign of [-1,1])egg(p,fin,.288,.051*sign,0,.102,.046,.031).rotation.z=sign*.62;
      egg(p,fin,-.041,-.042,.104,.062,.026,.015).rotation.z=-.51;
      egg(p,0xfffff6,-.165,.038,.096,.047);
      egg(p,dark,-.17,.038,.133,.025);
      if(stripe)for(let j=-1;j<=2;j++)egg(p,0x183954,j*.071,.057,.098,.017,.084,.017).rotation.z=.28;
      if(slim)egg(p,0xffffff,.018,-.039,.098,.2,.029,.021)
    }
  }
  function eat(pet,u,still){
    const {cat,head,mouth:m}=pet;
    const {jaw,hinge,opening,tongue,food,top,depth}=m;
    if(u<=0||u>=1){
      if(jaw.visible||food.visible||hinge.rotation.x){
        jaw.visible=food.visible=false;hinge.rotation.x=hinge.position.y=0;food.scale.setScalar(0)
      }
      return
    }
    const ramp=(a,b)=>ease((u-a)/(b-a));
    const pulse=(at,duration)=>1-ease(abs(u-at)/duration);
    const bite=ramp(.145,.31)*(1-ramp(.456,.548));
    const chew=cat?.61*pulse(.60,.055)+.46*pulse(.723,.061)+.34*pulse(.847,.053)
                  :.57*pulse(.618,.071)+.38*pulse(.777,.079);
    const open=(bite+chew)*(still?.64:1);
    const drop=(cat?.218:.247)*open;
    jaw.visible=open>.005;
    // The upper lip remains fixed. The lower jaw pivots back as it opens.
    hinge.rotation.x=Math.asin(drop*.50/.148);
    hinge.position.y=-drop*.51;
    opening.position.y=-drop*.5;
    opening.scale.y=drop*.53;
    opening.scale.x=(cat?.134:.155)*(.58+.42*open);
    tongue.position.y=-drop*.788;
    tongue.scale.y=drop*.164;
    tongue.scale.x=opening.scale.x*.63;
    const reach=ramp(.058,.324),swallow=ramp(.324,.505);
    const pose=ramp(0,.185)*(1-ramp(.836,1));
    if(!still){
      head.rotation.x=lerp(head.rotation.x,-.26-.43*pitch-.076*bite+.093*chew+.14*pulse(.91,.08),pose);
      head.rotation.y=lerp(head.rotation.y,(cat?.18:.14)*(1-reach)-.055*chew,pose);
      head.rotation.z*=1-pose*.82
    }
    // The fish reaches the lips nose first. Its tail clears the lip before
    // the bite closes, then the remaining geometry is hidden inside the snout.
    const size=(cat?.62:.705)*ramp(0,.089)*(1-swallow);
    const angle=still?.78:.23+.55*reach+.59*swallow;
    const front=.315*size;
    const approach=still?0:1-reach;
    food.visible=size>.0001;
    food.scale.setScalar(size);
    food.rotation.set(0,-angle,-.24*approach+(still?0:({kibble:.58,squid:-.32,treat:.24,chicken:-.46,beef:.55,octopus:-.43,flounder:.19,sprat:.27,salmon:-.18,prawn:.54,crunch:.35,mousse:-.22,turkey:.17,duck:-.3,tuna:.26,wet:.18,fillet:-.16,anchovy:-.2,sardine:.18,cod:-.12}[m.dish]||0)*sin(Math.PI*reach)));
    food.position.set(.75*approach+cos(angle)*front,
      top-drop*.50-.32*approach+(still?0:.126*sin(Math.PI*reach)),
      depth+.43*approach+sin(angle)*front-.13*swallow)
  }
  // Each animal has its own skeleton of hinged primitive groups.
  // Camera-facing thought bubbles, shared material per wish, no external assets.
  function thought(key){
    const name='thought-'+key;
    if(!mats.has(name)){
      const c=document.createElement('canvas');c.width=c.height=192;
      const a=c.getContext('2d');
      const oval=(x,y,rx,ry,color)=>{a.fillStyle=color;a.beginPath();a.ellipse(x,y,rx,ry,0,0,TAU);a.fill()};
      const path=(d,color)=>{a.fillStyle=color;a.fill(new Path2D(d))};
      oval(96,78,88,72,'#216387');oval(96,76,83,66,'#fffdf4');
      oval(62,155,13,12,'#fffdf4');oval(42,177,7,7,'#fffdf4');
      if(key==='feed'){
        for(let i=0;i<5;i++)oval(63+i*16,67-15*sin(i*.78),14,13,i%2?'#a24d2c':'#e39035');
        path('M35 69H157Q148 117 96 117Q44 117 35 69','#f47945');
        path('M35 69H157V78H35','#c1472e');oval(96,95,10,9,'#fff5ce')
      }else if(key==='wash'){
        path('M96 23Q43 84 69 108Q96 131 123 108Q149 84 96 23','#1689d8');oval(81,86,6,11,'white')
      }else if(key==='pet'){
        path('M96 122C-8 55 64 10 96 53C129 10 200 55 96 122','#ee4a6b')
      }else if(key==='play'){
        oval(96,75,47,47,'#007fc9');path('M49 75A47 47 0 0 1 96 28Q119 62 49 75','#ff8050');
        path('M96 28A47 47 0 0 1 143 75Q102 90 96 28M49 75Q100 46 105 121Q61 126 49 75','#ffda66');
        oval(96,66,9,8,'white')
      }else path('M62 35H133V53L88 96H134V114H59V96L105 53H62Z','#295699');
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;maps.add(map);
      mats.set(name,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
    }
    return mats.get(name)
  }
  function expression(actor,face,cat){
    const bubble=mesh(actor,geometry('plane',()=>new T.PlaneGeometry()),thought('feed'),0,0,0);
    bubble.visible=false;bubble.rotation.order='YXZ';
    const brows=[],spots=[];
    for(const side of [-1,1]){
      const brow=group(face,side*.294,.205,.557);
      brow.rotation.order='YXZ';brow.rotation.y=side*.41;
      egg(brow,cat?0x77371d:0x42506a,0,0,0,.139,.026,.023,12);
      brows.push(brow);
      for(const [u,vv,r] of (side<0?[[.54,.36,.082],[.67,.23,.039],[.78,-.22,.071]]:[[.21,.55,.075],[.38,.59,.046],[.79,.08,.043],[.65,-.37,.055]])){
        const z=Math.sqrt(1-u*u-vv*vv),spot=egg(face,cat?0x91502e:0xaf8463,side*u*.745,vv*.659,z*.65,r,r*.7,.018,12);
        spot.quaternion.setFromUnitVectors(v(0,0,1),v(side*u,vv,z));spot.rotateZ(u*6);
        spots.push({spot,r})
      }
    }
    return {bubble,brows,spots}
  }
  // Bake the rigid coat and mask separately. Blinking, ears, jaw, tail and feet remain articulated.
  function knit(root){
    const vertices=[],normals=[],colors=[],indices=[];
    root.updateWorldMatrix(true,true);
    const inv=root.matrixWorld.clone().invert(),q=v();
    root.traverse(m=>{
      if(!m.isMesh)return;
      const tx=inv.clone().multiply(m.matrixWorld),normal=m.normalMatrix.clone().getNormalMatrix(tx);
      const {position:a,normal:n}=m.geometry.attributes,idx=m.geometry.index,offset=vertices.length/3;
      for(let j=0;j<a.count;j++){
        q.fromBufferAttribute(a,j).applyMatrix4(tx).toArray(vertices,vertices.length);
        q.fromBufferAttribute(n,j).applyMatrix3(normal).normalize().toArray(normals,normals.length);
        m.material.color.toArray(colors,colors.length)
      }
      for(let j=0;j<(idx?.count??a.count);j++)indices.push(offset+(idx?idx.getX(j):j))
    });
    if(!vertices.length)return;
    const coat=new T.Mesh().geometry;
    for(const [k,a] of [['position',vertices],['normal',normals],['color',colors]])coat.setAttribute(k,new (geometry('plane',()=>new T.PlaneGeometry()).attributes.position.constructor)(a,3));
    coat.setIndex(indices);
    if(!mats.has('pelage'))mats.set('pelage',new T.MeshStandardMaterial({vertexColors:true,roughness:.88}));
    root.clear();const piece=mesh(root,coat,mats.get('pelage'),0,0,0);piece.userData.coat=true
  }
  function meadowPet(animal){
    const kind=animal.species,life=age(animal),stage=[0,.5,1,2,2][life];
    const [baseColor,accent,scale,width,length,height]={
      panda:[0xfffaf1,0x28273c,1.06,.56,.66,1.05],
      flamingo:[0xff9baf,0xe24866,.944,.371,.571,1.914],
      otter:[0xa56744,0x633830,.86,.38,.79,.9],
      dog:[0xeab16b,0x8a4936,1,.46,.7,1.08],
      fox:[0xf27332,0x482a32,.93,.422,.72,1.04],
      hamster:[0xf3ba65,0xbe763e,.69,.55,.56,.91],
      hedgehog:[0xffdaaf,0x744032,.77,.53,.635,.88],
      rabbit:[0xe3e5f5,0x9c8fac,.84,.47,.6,1],
      squirrel:[0xcd6d34,0x873c29,.78,.39,.57,1.05],
      beaver:[0xae6940,0x633632,.94,.51,.68,1],
      raccoon:[0x939ba4,0x2b303b,.92,.49,.72,1.04]
    }[kind];
    const bird=kind==='flamingo',bear=kind==='panda',bunny=kind==='rabbit',fox=kind==='fox',dog=kind==='dog',hog=kind==='hedgehog',chip=kind==='squirrel',otter=kind==='otter',ham=kind==='hamster',dam=kind==='beaver',raccoon=kind==='raccoon';
    const ink=0x242337,milk=0xfff5df,blush=0xff9a93;
    const fur=life===4?new T.Color(baseColor).lerp(new T.Color(0xd6d1ce),.26):baseColor;
    const size=scale*[1,1.067,1.13,1.24,1.24][life],headY=height+stage*.12;
    const actor=group(scene),body=group(actor),head=group(body,0,headY,bird?.38:.32);
    const face=group(head),mask=group(face),coat=group(body),eyes=[],paws=[],ears=[];
    body.scale.setScalar(size);
    face.scale.setScalar([1,.968,.93,.864,.864][life]*(bird?.63:otter?.84:ham?.96:.91));
    const dark=0x37242d,pink=0xf89c9d;
    egg(mask,fur,0,0,0,.745,.659,.65,24);
    const y=(bird?.806:.548)+stage*.073,z=-.124;
    egg(coat,fur,0,y,z,width,(bird?.337:.496)+stage*.073,length+stage*.133,18);
    if(!bird)egg(coat,milk,0,y-.059,.301+stage*.102,width*.68,.306,.285);
    if(bear)egg(coat,accent,0,y+.079,.119,.592,.422,.317);
    if(hog){
      egg(coat,accent,0,y+.041,-.27,.62,.545,.69+stage*.128);
      for(let j=0;j<28;j++){
        const u=j*2.4,w=Math.acos((j+.4)/28),nx=cos(u)*sin(w),ny=cos(w),nz=sin(u)*sin(w);
        const spike=cyl(coat,[0x99583d,0x69382c,0xc58351][j%3],nx*.594,y+.04+ny*.526,-.27+nz*(.645+stage*.128),.033,.35,.152,7);
        spike.quaternion.setFromUnitVectors(v(0,1,0),v(nx,ny,nz))
      }
      for(let i=-4;i<=4;i++){
        const a=i*.32;
        egg(mask,accent,.674*sin(a),.619*cos(a),-.11,.138,.172,.19,10).rotation.z=-a
      }
    }
    let neck;
    if(bird){
      neck=group(body,0,y,.08);
      curve(neck,fur,.114,[[0,0,0],[0,.269,.141],[0,.584,.112],[0,.807,.264],[0,1.108,.30]]);
      for(let j=-1;j<=1;j++)egg(mask,accent,j*.098,.632,.014,.083,.17,.084).rotation.x=-.4;
      egg(mask,0xffeddb,0,-.076,.694,.212,.149,.26);
      egg(mask,ink,0,-.128,.932,.137,.119,.126)
    }
    const tail=group(body,0,y,-length-stage*.13);
    if(chip||fox){
      const plume=group(tail,.14,.026,0);plume.rotation.z=-.48;
      egg(plume,fur,.08,.42,-.295,.339,.664,.327).rotation.x=-.58;
      if(chip){
        egg(plume,fur,.136,.989,-.419,.437,.579,.412);
        egg(plume,0xf89a46,.154,1.287,-.235,.39,.339,.34);
        egg(plume,cream,.197,1.206,-.006,.29,.246,.201)
      }else egg(plume,milk,.084,.93,-.641,.25,.398,.241).rotation.x=-.6
    }else if(raccoon){
      const rings=[.246,.257,.251,.238,.22,.193,.15,.092];
      for(let j=0;j<rings.length;j++){
        const rad=rings[j],t=j/(rings.length-1);
        egg(tail,j%2?accent:fur,0,.065+.18*sin(t*2.2),-.115-j*.132,rad,rad,.139,20);
      }
    }else if(dam){
      egg(tail,accent,.082,-.12,-.417,.33,.099,.614).rotation.x=-.18;
      for(let j=-2;j<=2;j++){
        const dz=j*.141;
        egg(tail,0x935645,.082,-.125+.099*Math.sqrt(1-(dz/.614)**2)+.18*dz,-.417+dz,.231,.016,.02,10)
      }
    }else if(otter){
      curve(tail,fur,.123,[[0,0,0],[.24,-.147,-.36],[.605,-.173,-.64],[.763,-.116,-.777]]);
      egg(tail,accent,.765,-.117,-.78,.123)
    }else if(dog){
      curve(tail,fur,.118,[[0,0,0],[.136,.3,-.332],[.065,.582,-.302],[-.172,.622,-.158]]);
      egg(tail,milk,-.172,.62,-.16,.147)
    }else if(bird)egg(tail,accent,0,.037,-.199,.172,.109,.335).rotation.x=.4;
    else egg(tail,bear?accent:milk,0,.065,-.064,bunny?.257:.139);
    for(const s of [-1,1]){
      const ear=group(face,s*(bunny?.286:.505),dog?.329:bunny?.483:.442,-.022);
      ears.push(ear);
      if(bunny||fox||chip){
        const r=bunny?.55:chip?.235:.309;
        if(!bunny){
          cyl(ear,fox?fur:accent,0,.12,0,.025,.638,.27,12).scale.z*=.66;
          cyl(ear,pink,0,.121,.078,.014,.389,.171,10).scale.z*=.61;
          if(fox)egg(ear,accent,0,.38,.002,.061,.107,.044)
        }else{
          egg(ear,fur,0,.362,0,.187,r,.153);
          egg(ear,pink,0,.39,.051,.124,r*.77,.127)
        }
      }else if(dog){
        egg(ear,accent,s*.123,-.205,.066,.211,.466,.205);
        egg(ear,0x9e5636,s*.15,-.451,.071,.204,.213,.185)
      }else if(!bird){
        const r=bear?.239:hog||otter?.123:.177;
        egg(ear,bear||dam||otter||raccoon?accent:fur,0,0,0,r,r,.124);
        if(!bear)egg(ear,pink,0,0,.054,r*.68,r*.67,.079)
      }
      if(raccoon){
        const cheek=egg(mask,milk,s*.34,.058,.49,.331,.25,.124);cheek.rotation.y=s*.38;
        const band=egg(mask,accent,s*.32,.034,.561,.287,.158,.095);band.rotation.y=s*.29;band.rotation.z=-s*.21;
        egg(mask,milk,s*.278,.235,.528,.18,.058,.068).rotation.z=-s*.18;
      }
      if(bear||dog&&s<0){
        const patch=egg(mask,accent,.339*s,.03,.528,.226,.265,.086);
        patch.rotation.order='YXZ';patch.rotation.y=s*.439;patch.rotation.z=s*.49
      }
      if(ham||chip||fox||otter||dam||raccoon){
        const puff=egg(mask,milk,s*.365,-.219,.435,ham?.34:.314,ham?.259:.182,.142);
        puff.rotation.y=s*.52;puff.rotation.z=s*.21
      }
      if(fox)for(let j=0;j<2;j++)egg(mask,milk,s*(.534-j*.04),-.164-j*.086,.342,.226,.085,.148).rotation.z=s*.31;
      const eye=group(face,s*.306,.035,raccoon?.657:(bear||dog&&s<0)?.617:.59);
      egg(eye,ink,0,0,0,.098,.122,.061);
      if(bear)egg(eye,0x61444a,0,-.038,.024,.078,.071,.047);
      egg(eye,paint(0xffffff,true),-.024,.043,.053,.034);
      egg(eye,paint(0xade4ff,true),.027,-.047,.058,.014);
      eyes.push(eye);
      egg(mask,blush,s*.459,-.112,bear||dog&&s<0?.566:.526,.093,.046,.028).rotation.y=s*.68;
      if(!bird){
        egg(mask,milk,s*.106,-.144,.634,.174,.142,.103);
        if(otter||dam||chip)for(let j=0;j<2;j++)
          curve(mask,dark,.009,[[s*.184,-.114-.043*j,.699],[s*.361,-.108-.073*j,.674],[s*.538,-.094-.109*j,.593]]);
        if(dam||bunny)box(mask,0xfffcf1,s*.047,-.216,.731,.082,dam?.157:.091,.044,true);
        curve(mask,dark,.012,[[0,-.107,.74],[s*.066,-.164,.746],[s*.128,-.141,.735]])
      }
      if(life===1)egg(mask,milk,s*.215,.425,.458,.056,.087,.04).rotation.x=-.72;
      if(life===4){
        curve(mask,0xfff8eb,.033,[[s*.21,.214,.592],[s*.303,.244,.573],[s*.414,.195,.521]]);
        for(let a=0;a<3;a++)egg(mask,0xf7f4ea,s*(.435+.05*a),-.27+.043*a,.449-.036*a,.125,.047,.055).rotation.z=.43*s
      }
      for(const j of [-1,1]){
        const wing=bird&&j===1;
        const hip=v(s*(wing?.345:bird?.146:width*.52),wing?y+.057:bird?y:.421+stage*.067,wing?-.196:bird?-.119:j*(length*.46+stage*.096)-.136);
        const legs=fox||bear||dam||raccoon?accent:bird?0xf7736a:fur;
        const shin=egg(actor,wing?fur:legs,0,0,0,(wing?.145:bird?.042:.148)*size,.222*size,(wing?.19:bird?.042:.145)*size,12);
        const pad=egg(actor,wing?accent:bird?0xff9175:bear||dam||raccoon?accent:milk,0,0,0,(wing?.15:.151)*size,(wing?.208:.115)*size,(wing?.318:bunny?.226:.18)*size,12);
        paws.push({hip,shin,pad,wing})
      }
    }
    if(ham||chip||dog){
      for(let i=-1;i<=1;i++)egg(mask,ham?milk:dog?0xf9d5a2:0xe9984c,.113*i,.504,.405,.055,.145,.035).rotation.x=-.81
    }
    if(!bird)egg(mask,ham||bunny?0xda7b84:dark,0,-.073,.735,dog||hog?.13:.089,.063,.069);
    if(animal.accessory==='hat'){
      const hat=group(mask,0,.615,.145);
      cyl(hat,0x295797,0,0,0,.423,.071);cyl(hat,0x51b7e8,0,.134,0,.265,.201,.327);
      cyl(hat,milk,0,.084,0,.329,.055)
    }else if(animal.accessory==='bow'){
      for(const s of [-1,1])egg(mask,coral,-.399+.114*s,.475,.36,.117,.104,.082);
      egg(mask,gold,-.399,.475,.415,.063)
    }else if(animal.accessory==='scarf'){
      ring(coat,0x2557aa,0,headY-(bird?.341:.418),.233,bird?.201:.477,.099);
      box(coat,0x5297ef,.172,headY-.58,bird?.454:.668,.161,.343,.1,true).rotation.z=.28
    }
    knit(mask);knit(coat);knit(tail);
    const mouth=makeMouth(face,true,fur);
    if(bird){mouth.depth=.982;mouth.jaw.position.z=.982;mouth.hinge.children[0].material=paint(ink)}
    const exp=expression(actor,face,true);
    if(bear||dog)for(const b of exp.brows){b.position.z=.623;b.children[0].material=paint(0xac714f)}
    const shadow=shade(actor,0,-.1,size*1.94,size*2.22,.016),ripple=group(actor);
    const label=group(actor,0,size*(headY+(bunny?1.65:1.234)),0);
    return {...exp,actor,body,head,face,tail,size,stage,life,paws,eyes,ears,mouth,shadow,ripple,label,kind,headY,neck,cat:true,flukes:[]}
  }
  function model(animal) {
    if(Object.hasOwn(newcomers,animal.species))return meadowPet(animal);
    const cat=animal.species==='cat',life=age(animal),stage=[0,.5,1,2,2][life],size=[1,1.067,1.13,1.24,1.24][life];
    const actor=group(scene),body=group(actor),head=group(body,0,(cat?1.04: .795)+stage*.12,.32);
    const eyes=[],paws=[],flukes=[],fur=cat?(life===4?0xe3ad76:0xffa44b):[0xfffcf6,0xeff6ff,0xddebf7,0xb0cae2,0xb9c4d1][life];
    const white=0xfffdf7, ink=0x23213b, inner=0xff958a;
    body.scale.setScalar(size);
    const face=group(head);face.scale.setScalar([1,.968,.93,.864,.864][life]*(cat?.91:1));
    egg(face,fur,0,0,0,.745,.659,.65,32);
    for(let side of [-1,1]){
      const x=side*.306;
      const eye=group(face,x,.026,.591);
      egg(eye,ink,0,0,0,.101,.123,.065,20);
      egg(eye,paint(0xffffff,true),-.029,.045,.054,.034);
      egg(eye,paint(0xaddbff,true),.032,-.041,.057,.016);
      eyes.push(eye);
      if(life===1){
        for(let j=0;j<3;j++)egg(face,cat?0xd57334:0x96b5cc,side*(.193+.084*j),.321+.036*(j%2),.531-j*.039,.042,.059,.039).rotation.z=.31*side
      }
      if(life===4){
        for(let j=0;j<3;j++)egg(face,0xfbf8ef,side*(.372+.057*j),-.18+.039*j,.535-.036*j,.106,.053,.057).rotation.z=.44*side;
        curve(face,0xf4f3ee,.028,[[side*.23,.233,.574],[side*.299,.257,.553],[side*.409,.232,.504]]);
        egg(face,0xf9f7f0,side*.058,.635,.106,.054,.116,.061).rotation.z=-side*.66
      }
      egg(face,inner,side*.446,-.114,.503,.106,.054,.029).rotation.y=side*.72;
      egg(face,white,side*.107,-.139,.636,.18,.151,.102);
      curve(face,ink,.014,[[0,-.119,.74],[side*.069,-.176,.745],[side*.123,-.159,.738]]);
      for(let i=0;i<2;i++)curve(face,cat?brown:0x7a879b,.009,[[side*.21,-.141-i*.045,.688],[side*.395,-.137-i*.06,.672],[side*.575,-.114-i*.104,.61]]);
      if(cat){
        let ear=group(face,side*.473,.446,0);ear.rotation.z=-side*.44;
        cyl(ear,fur,0,.043,0,.046,.525,.301,12).scale.z*=.7;
        cyl(ear,inner,0,.026,.082,.013,.334,.208,12).scale.z*=.54
      } else {
        for(let j=0;j<3;j++)egg(face,0x9ca4ae,side*(.142+.045*j),-.114+.019*(j%2),.73-.011*j,.012)
      }
    }
    egg(face,cat?0x81414d:ink,0,-.073,.739,.089,.059,.049);
    if(cat)for(let i=-1;i<=1;i++)egg(face,0xc36730,i*.139,.49,.421,.045,.133,.025).rotation.x=-.82;
    else for(let i=-1;i<=1;i++)egg(face,fur,i*.074,.625,.072,.057,.119+.038*(i===0),.079).rotation.z=-.57+i*.28;
    const accessory=animal.accessory;
    if(accessory==='bow'){
      const bow=group(face,-.45,.464,.305);bow.rotation.z=.4;
      for(let i of [-1,1])egg(bow,coral,.137*i,0,0,.14,.131,.078);
      egg(bow,gold,0,0,.061,.086)
    } else if(accessory==='hat'){
      const hat=group(face,.111,.586,0);hat.rotation.z=-.19;
      cyl(hat,0x2674cf,0,.04,0,.48,.093);cyl(hat,0x68bff4,0,.171,0,.303,.227,.352);
      cyl(hat,cream,0,.119,0,.355,.069);egg(hat,gold,0,.306,0,.054)
    }
    if(accessory==='scarf'){
      ring(body,0x166bd6,0,head.position.y-.433,.15,.525,.113);
      box(body,0x4099ff,.364,head.position.y-.59,.525,.2,.42,.1,true).rotation.z=.49
    }
    const tail=group(body,0,cat?.53:.268,-.548-stage*.17);
    if(cat) {
      egg(body,fur,0,.548+stage*.073,-.124,.457,.496+stage*.073,.636+stage*.177);
      egg(body,cream,0,.439+stage*.073,.295,.315,.327,.182);
      curve(tail,fur,.106,[[0,0,0],[.297,.208,-.46],[.491,.727,-.657],[.369,1,-.563]]);
      egg(tail,cream,.37,1,-.56,.114,.163,.118);
      for(let side of [-1,1]) for(let j of [-1,1]){
        const hip=v(.237*side,.421+stage*.067,j*(.297+stage*.108)-.136);
        const shin=egg(actor,fur,0,0,0,.15*size,.233*size,.145*size);
        const pad=egg(actor,cream,0,0,0,.151*size,.115*size,.18*size);
        paws.push({hip,shin,pad})
      }
    } else {
      egg(body,fur,0,.408+stage*.069,-.219,.61,.471+stage*.064,.793+stage*.235,24).rotation.x=-stage*.117;
      egg(body,white,0,.328,.23,.477,.331,.414);
      egg(tail,fur,0,0,-.253,.366,.21,.408+stage*.17);
      for(let side of [-1,1]) {
        const fin=group(body,.417*side,.32,.117);
        egg(fin,fur,.253*side,-.103,.071,.411,.148,.193).rotation.z=-side*.254;
        paws.push(fin);
        const fluke=egg(tail,fur,.184*side,-.029,-.65-stage*.225,.178,.111,.394);
        fluke.rotation.y=-side*.49;fluke.rotation.x=.17;flukes.push(fluke);
        for(let i=0;i<stage*3;i++)egg(body,0x879cb9,side*.414,.675+stage*.057,-.247-i*.112,.059,.038,.072)
      }
    }
    const shadow=shade(actor,0,-.091,2.03,2.34,.023);
    const ripple=ring(actor,foam,0,.19,0,.79,.02);
    const label=group(actor,0,size*(cat?2.52:2.12)+stage*.14,0);
    return {...expression(actor,face,cat),actor,cat,life,stage,size,body,head,face,mouth:makeMouth(face,cat,fur),tail,eyes,paws,flukes,shadow,ripple,label}
  }
  const walker=group(scene,1.515,0,2.27);
  let coat,legs,arms;
  shade(walker,0,0,1.2,.92);
  const blue=0x2869b6;
  // New looks use the same hip, shoulder, grip and sole coordinates as the
  // original walker. Cloth and facial details move with the relevant joint.
  function developer(cap){
    const id='developer-stitch';
    if(!mats.has(id)){
      const c=document.createElement('canvas');c.width=768;c.height=192;
      const a=c.getContext('2d');
      a.fillStyle='#fffdf6';a.textAlign='center';a.font='900 145px sans-serif';
      a.fillText('Developer',384,144,733);
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;maps.add(map);
      mats.set(id,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
    }
    mesh(cap,geometry(id,()=>new T.CylinderGeometry(.394,.439,.16,44,1,true,-.716,1.432)),mats.get(id),0,.04,-.011);
  }
  function dressRig(index,style,rig,coat,legs,arms,skin,head){
    const [,cut,c,t,p,detail]=wardrobeSets[index][style-1];
    const is=(...xs)=>xs.includes(cut);
    const width=[.258,.264,.27,.292,.277,.268,.29,.307][index-7];
    const top=[.21,.21,.212,.245,.222,.273,.259,.272][index-7];
    const white=0xfff8e9,brass=0xe3aa51,leather=0x613c31,sole=0x343142;
    const darken=k=>new T.Color(k).multiplyScalar(.62).getHex();
    const seam=darken(c),dress=is('dress','skirt'),long=is('long','trench','winter'),bib=is('bib','apron');
    const winter=is('winter','puff'),sleeveless=bib||is('vest','float');
    const jacket=long||is('cardi','vest','blazer','work','jean','beach');
    const outer=width+(winter||is('loose','hood')?.036:.012),neck=top+.016;
    const button=(x,y,z,color=brass,r=.016)=>egg(coat,color,x,y,z,r,r,.012);
    const panel=(x,y,z,w,h,d,color,tilt=0)=>{
      const piece=box(coat,color,x,y,z,w,h,d,true);
      piece.rotation.z=tilt;return piece
    };
    const band=(y,r,h,color)=>cyl(coat,color,0,y,0,r,h,r,40);
    function fabric(a,b,y,h,color,gap=0){
      const key=['tailor',a,b,h,gap].join('/');
      return mesh(coat,geometry(key,()=>new T.CylinderGeometry(a,b,h,48,1,gap>0,gap,TAU-2*gap)),color,0,y,0)
    }
    function flower(x,y,z){
      for(let i=0;i<5;i++)button(x+.026*cos(i*TAU/5),y+.026*sin(i*TAU/5),z,white,.018);
      button(x,y,z+.012,0xffac21,.019)
    }
    if(index>=10)cyl(coat,skin,0,.92,0,.121,.196);
    const inside=is('skirt','float')||jacket||bib?t:c;
    fabric(top,width,.639,.518,inside);
    ring(coat,is('knit','hood','loose')?seam:inside,0,.875,0,.174,.032);
    if(detail==='check'){
      for(let j=0;j<6;j++)band(.468+.067*j,width-.008*j,.012,0xa35032);
      for(let s of [-1,1])panel(s*.045,.672,width-.02,.012,.42,.01,0xa35032).rotation.x=-.12
    }
    if(jacket){
      const low=long?.235:.384,gap=is('long','trench','winter')?.154:is('beach','blazer')?.49:.319;
      const waist=outer+(long?.048:0);
      fabric(neck,waist,(.89+low)/2,.89-low,c,gap);
      for(const s of [-1,1]){
        curve(coat,is('cardi','jean')?t:seam,.011,[[s*neck*sin(gap),.886,neck*cos(gap)],[s*(neck+waist)/2*sin(gap),(.89+low)/2,(neck+waist)/2*cos(gap)],[s*waist*sin(gap),low,waist*cos(gap)]]);
        if(!is('cardi','vest')){
          const collar=panel(.124*s,.76,neck*.95,.084,.222,.045,is('winter')?t:c,-s*.49);
          collar.rotation.y=s*.37;panel(.166*s,.826,neck*.82,.111,.08,.042,is('winter','work')?t:seam,s*.55).rotation.y=s*.44
        }
        const pocket=group(coat,s*waist*.615,long?.425:.515,waist*.73);pocket.rotation.y=s*.7;
        const square=is('work','jean','cardi');
        box(pocket,seam,0,0,0,.115,square?.098:.027,.028,true);
        box(pocket,c,0,square?.04:.015,.01,.117,.029,.032,true);
        if(square)egg(pocket,brass,0,.036,.032,.01);
        if(long)for(let j=0;j<3;j++)button(s*.105,.45+j*.102,waist-.031-j*.012,brass,.019);
        if(is('jean','work')){panel(s*.151,.683,neck*.836,.094,.055,.039,seam).rotation.y=.51*s;button(s*.145,.689,neck*.836+.022)}
      }
      if(!long&&!is('beach','blazer'))for(let i=0;i<3;i++)button(.071,.458+i*.098,width-.009*i-.004,brass);
      if(is('trench')||detail==='belt'){
        const r=(neck+waist)/2+.019;band(.542,r,.049,detail==='belt'?seam:t);
        panel(.028,.543,r,.086,.066,.023,brass);panel(.028,.543,r+.011,.053,.038,.018,leather)
      }
      if(detail==='tie'){
        panel(0,.721,top+.01,.06,.239,.03,0x8b2344).rotation.x=-.09;
        panel(0,.827,top+.014,.073,.073,.03,0x9b3653,.76)
      }
      if(detail==='square'||detail==='badge')panel(.173,.698,neck*.8,.085,.057,.037,detail==='badge'?brass:0x207eb1,.21).rotation.y=.69
    }
    if(dress||cut==='apron'){
      const r=width+.114;
      fabric(width+.004,r,.421,.416,c);
      band(.616,width+.014,.051,dress?t:seam);
      ring(coat,detail==='pearl'?brass:t,0,.229,0,r-.002,.011);
      for(let j=0;j<12;j++){
        const a=TAU*j/12;
        curve(coat,seam,.006,[[sin(a)*width,.589,cos(a)*width],[sin(a)*(width+.067),.385,cos(a)*(width+.067)],[sin(a)*r,.226,cos(a)*r]])
      }
      if(detail==='flower')for(let j=-1;j<=1;j++)flower(j*.114,.324,r-.028-.017*abs(j));
    }
    if(bib){
      if(cut==='bib')fabric(width+.003,width+.014,.463,.195,c);
      panel(0,.631,width-.002,.302,.222,.046,c).rotation.x=-.105;
      for(const s of [-1,1]){
        curve(coat,c,.036,[[s*.112,.695,top+.015],[s*.162,.879,.105],[s*.17,.884,-.052],[s*.111,.532,-width]]);
        button(s*.11,.712,width+.014,brass,.023)
      }
      panel(0,.556,width+.019,.173,.128,.047,seam);panel(0,.558,width+.03,.151,.106,.044,c)
    }
    if(is('knit','loose','hood','blouse','cardi')||detail==='cable'){
      band(.414,outer,.057,seam);
      const col=detail==='cable'&&long?white:is('cardi')?c:t;
      if(is('knit','loose')||detail==='cable'){
        for(let j=-1;j<=1;j++){
          const x=j*.119;
          for(let h=0;h<5;h++){
            const y=.481+h*.062,z=width-.012*h-.026*abs(j);
            curve(coat,col,.011,[[x-.032,y+.048,z-.009],[x,y+.01,z+.009],[x+.032,y+.048,z-.009]])
          }
        }
      }
      if(is('loose'))fabric(neck,outer,.654,.425,c);
      if(detail==='heart')for(const s of [-1,1])egg(coat,0xe63860,.13+s*.026,.689,top+.019,.039,.061,.027).rotation.z=-s*.69;
      if(detail==='bow')for(const s of [-1,1])egg(coat,t,s*.049,.767,top+.047,.061,.041,.024).rotation.z=s*.32
    }
    if(is('rain','track','hood','puff','float')){
      if(is('rain','hood','puff')){
        egg(coat,c,0,.792,-.213,.329,.186,.173);
        ring(coat,seam,0,.81,-.043,neck,.064);
      }
      fabric(neck,outer,.638,.526,c);
      if(is('puff','float'))for(let j=0;j<4;j++)egg(coat,c,0,.472+j*.103,0,outer+.013-j*.011,.095,outer+.013-j*.011,28);
      if(is('hood')){
        panel(0,.527,outer-.008,.323,.149,.071,seam);
        for(let s of [-1,1]){
          curve(coat,t,.011,[[s*.058,.834,neck],[s*.077,.724,neck+.038],[s*.073,.651,neck+.051]]);
          button(s*.073,.648,neck+.052,t,.017)
        }
      }else{
        curve(coat,is('float')?sole:t,.013,[[0,.388,outer+.021],[0,.626,(outer+neck)/2+.041],[0,.852,neck+.024]]);
        button(0,.753,neck+.059,brass,.026)
      }
      if(is('float','track','rain'))for(const y of (is('track')?[.655,.719]:[.479,.618])){
        const r=outer+.028-(y-.476)*.119;
        band(y,r,is('track')?.025:.042,t);
        if(is('float'))panel(0,y,r+.01,.109,.067,.025,white)
      }
    }
    if(is('shirt','beach')){
      for(const s of [-1,1])panel(s*.092,.812,top-.006,.106,.127,.045,is('shirt')?t:c,-s*.618);
      for(let j=0;j<4;j++)button(0,.46+j*.09,width-.009*j,t);
      panel(.156,.671,top-.012,.099,.108,.038,seam).rotation.y=.69;
      if(detail==='pen')panel(.151,.724,top+.016,.023,.084,.02,0x19689f)
    }
    if(detail==='leaf')for(let j=0;j<13;j++){
      const a=j*2.4,y=.446+(j%5)*.076,r=outer-.012*(j%5);
      const leaf=egg(coat,t,sin(a)*r,y,cos(a)*r,.031,.059,.019);
      leaf.rotation.order='YXZ';leaf.rotation.y=a;leaf.rotation.z=.59
    }
    if(detail==='flower')flower(.108,.661,width+.014);
    if(detail==='pearl'||detail==='beads')for(let j=-4;j<=4;j++)button(j*.037,.721+.005*j*j,top+.05-j*j*.005,white,.021);
    if(detail==='carrot'){
      cyl(coat,0xff8c30,.068,.589,width+.064,.032,.11,.004).rotation.z=-.32;
      for(let j=-1;j<=1;j++)egg(coat,0x3f891f,.09+.018*j,.657,width+.063,.012,.042,.019).rotation.z=-.54*j
    }
    if(detail==='fur'||detail==='scarf'){
      ring(coat,t,0,.811,0,neck,.058);
      panel(-.133,.688,neck+.009,.095,.263,.059,t,-.22)
    }
    if(detail==='bag'){
      curve(coat,leather,.018,[[-.158,.863,.178],[0,.663,outer+.028],[.239,.485,.233]]);
      const bag=group(coat,.215,.437,.235);bag.rotation.y=.63;
      box(bag,leather,0,0,0,.195,.16,.083,true);box(bag,0xac6241,0,.043,.039,.2,.089,.04,true);
      egg(bag,brass,0,.02,.064,.02)
    }
    if(detail==='flat'){
      const crown=group(head,0,.306,-.016);crown.rotation.x=.09;
      egg(crown,c,0,.052,0,.423,.18,.409,32);egg(crown,seam,0,-.036,.222,.353,.033,.282,32);
      ring(crown,seam,0,-.019,0,.372,.023);egg(crown,c,0,.229,0,.024)
    }
    for(const s of [-1,1]){
      const leg=group(rig,s*.139,.478,0);legs.push(leg);
      const boots=long||winter||bib||detail==='boots',shoe=boots?leather:is('track','hood','jean','beach')?white:seam;
      const radius=index<10?.102:.116;
      cyl(leg,p,0,-.141,0,radius,.316,radius*.924);
      if(boots)cyl(leg,shoe,0,-.262,0,.119,.167,.115);
      cyl(leg,boots?darken(shoe):darken(p),0,boots?-.191:-.228,0,.123,.035);
      egg(leg,shoe,0,-.353,.047,.126,.129,.18,24);
      egg(leg,boots?sole:0xd9e2ee,0,-.424,.052,.126,.056,.176,24);
      box(leg,boots?brass:t,0,-.318,.208,.087,.023,.016,true);
      if(detail==='cargo'){
        box(leg,seam,s*.111,-.129,0,.05,.124,.166,true);box(leg,c,s*.126,-.092,0,.042,.057,.173,true)
      }
      const arm=group(coat,s*.245,.8,0);arms.push(arm);
      const sleeve=group(arm,s*.073,-.119,0);sleeve.rotation.z=s*.431;
      const armColor=sleeveless?t:c,r=winter||is('loose','blouse')?.14:index<10?.102:.119;
      egg(sleeve,armColor,0,.049,0,r,.158,r,24);
      cyl(sleeve,armColor,0,-.037,0,r*.979,.194,r*.79);
      cyl(sleeve,is('track','hood','rain','shirt','blouse')?t:darken(armColor),0,-.136,0,r*.859,.054);
      if(is('puff','loose')||detail==='check')for(let j=0;j<3;j++)cyl(sleeve,detail==='check'?0xa35032:seam,0,.083-j*.078,0,r+.002,.012);
      if(is('track')||detail==='sport')for(const z of [.012,.045])box(sleeve,t,s*(r-.009),.036,z,.022,.272,.017,true);
      egg(arm,skin,s*.127,-.276,.031,.083,.101,.093)
    }
    return {rig,coat,legs,arms}
  }
  function tailored(parent,index,style) {
    const glasses=index===7,scarf=index<9;
    const skin=glasses?0xe5a575:index===8?0xc98b63:0xe49460;
    const cloth=glasses?0x79432f:scarf?0x142652:0x0c8290;
    const fold=glasses?0x995c42:0x2d4376;
    const ink=0x18141e,white=0xfffefa,denim=0x192f5c,pink=0xff88ac;
    const rig=group(parent),coat=group(rig),legs=[],arms=[];
    const tee=glasses?white:scarf?pink:0xffe8ae;
    // Segments follow the tapered shirt all the way around the body.
    const panel=(p,c,top,bottom,h,angle,width,y)=>{
      const id=['panel',top,bottom,h,angle,width].join('/');
      return mesh(p,geometry(id,()=>new T.CylinderGeometry(top,bottom,h,32,1,true,angle,width)),c,0,y,0)
    };
    if(!style){
      cyl(coat,tee,0,.657,0,.201,.526,.263,40);
      if(glasses||!scarf){
        panel(coat,glasses?0xf0f3f8:cloth,.21,.274,.53,.325,TAU-.65,.657);
        if(glasses)for(let j=0;j<22;j++)panel(coat,0x99a4b6,.213,.277,.53,.41+j*.259,.078,.657);
        for(const s of [-1,1]){
          box(coat,glasses?white:0x36c6bb,.094*s,.638,.228,.029,.494,.021,true).rotation.x=-.12;
          if(!scarf){
            box(coat,0x43c0bd,.129*s,.787,.191,.114,.222,.038,true).rotation.z=-s*.45;
            for(let j=0;j<3;j++)egg(coat,0xffe5ae,s*.167,.474+.082*j,.213-.015*j,.024,.043,.014).rotation.z=s*.75
          }
        }
        for(let j=0;j<3;j++)egg(coat,glasses?0x718297:gold,.092,.477+.103*j,.264-.015*j,.014)
      }else{
        for(let j=0;j<5;j++){
          const y=.443+j*.094,r=.268-(y-.394)*.118;
          cyl(coat,ink,0,y,0,r,.034,r+.005,40)
        }
        cyl(coat,0xde547e,0,.412,0,.27,.042,.273)
      }
      for(const s of [-1,1]){
        const leg=group(rig,s*.139,.478,0);legs.push(leg);
        cyl(leg,scarf?denim:0x15516f,0,-.141,0,.102,.31,.092);
        cyl(leg,scarf?0x315386:0x3a7992,0,-.255,0,.099,.055);
        egg(leg,white,0,-.353,.047,.121,.129,.181);
        egg(leg,0xdde8f7,0,-.404,.055,.122,.071,.181);
        for(const z of [.105,.14])box(leg,0xb6c9df,0,-.239-(z-.105)*2/3,z,.117,.014,.022,true);
        const arm=group(coat,s*.245,.8,0);arms.push(arm);
        const sleeve=group(arm,s*.073,-.121,0);sleeve.rotation.z=s*.431;
        const base=glasses?white:scarf?pink:cloth;
        cyl(sleeve,base,0,0,0,.091,.28,.078);
        egg(sleeve,base,0,.129,0,.092,.084,.092);
        if(glasses)for(let j=0;j<9;j++)panel(sleeve,0xa6b0c1,.093,.08,.273,j*TAU/9,.204,0);
        else if(scarf)for(let j=0;j<3;j++)cyl(sleeve,ink,0,.103-j*.096,0,.093-j*.0046,.032);
        cyl(sleeve,glasses?white:scarf?0xdf5883:0x47caba,0,-.125,0,.087,.051);
        egg(arm,skin,s*.127,-.276,.031,.083,.101,.093)
      }
    }
    const head = egg(coat,skin,0,1.225,.03,.373,.358,.357,36);
    if(index===8){
      const key='betul-face';
      if(!mats.has(key)){
        const face=paint(skin).clone();
        face.emissive.copy(face.color);
        face.emissiveIntensity=.20;
        mats.set(key,face);
      }
      head.material=mats.get(key);
    }
    for(const s of [-1,1]){
      egg(coat,0x100f18,s*.144,1.226,.362,.04,.06,.027,20);
      egg(coat,white,s*.144-.01,1.248,.386,.0125);
      egg(coat,glasses?0xec7a68:0xde624f,s*.218,1.145,.309,.048,.021,.017).rotation.y=s*.57;
      curve(coat,ink,.015,[[.084*s,1.337,.364],[.141*s,1.361,.348],[.199*s,1.344,.321]]);
      if(glasses){
        ring(coat,0x392538,.155*s,1.222,.395,.121,.013,false);
        curve(coat,0x392538,.011,[[.274*s,1.233,.394],[.313*s,1.236,.336],[.346*s,1.248,.217]])
      }
    }
    if(glasses)curve(coat,0x392538,.013,[[-.036,1.232,.397],[0,1.241,.403],[.036,1.232,.397]]);
    if(scarf){
      curve(coat,0x993e42,glasses?.009:.013,[[-.063,1.121,.371],[0,1.106,.372],[.063,1.121,.371]]);
      egg(coat,glasses?0xd56965:0xc25755,0,1.094,.368,.054,glasses?.021:.014,.013);
      // Soft hood, tucked face opening, a wrap under the chin and a loose end.
      egg(coat,cloth,0,1.24,-.073,.454,.465,.436,32);
      egg(coat,cloth,0,.991,-.211,.385,.415,.217,24);
      for(const s of [-1,1]){
        egg(coat,cloth,.345*s,1.223,.077,.116,.316,.165,24).rotation.z=s*.078;
        curve(coat,cloth,.07,[[0,1.58,.196],[s*.213,1.532,.167],[s*.347,1.396,.137],[s*.387,1.184,.125],[s*.331,1.011,.134],[s*.197,.92,.177],[0,.895,.206]]);
      }
      ring(coat,fold,0,1.217,.249,.316,.042,false).scale.y=.309;
      const wrap=ring(coat,cloth,0,.904,.004,.266,.09);wrap.rotation.y=glasses?.22:-.22;
      const drape=glasses?1:-1;
      egg(coat,cloth,drape*.155,.81,.173,.103,.235,.065).rotation.z=-drape*.4;
      curve(coat,fold,.022,[[-drape*.275,.935,.123],[0,.844,.279],[drape*.162,.757,.245],[drape*.203,.651,.206]]);
      egg(coat,glasses?gold:0xffc7ca,drape*.188,.871,.254,.032,.032,.021)
    }else{
      const hair=0x512438;
      egg(coat,hair,0,1.332,-.085,.42,.38,.377);
      for(let i=-3;i<=3;i++){
        const x=i*.099,y=1.532-.017*i*i;
        egg(coat,hair,x,y,.237-.014*i*i,.151,.147,.135).rotation.z=-.44;
        egg(coat,i%2?0x83372c:0x672a2d,x+.034,y+.075,.26-.014*i*i,.123,.097,.107).rotation.z=-.5
      }
      for(const s of [-1,1])egg(coat,skin,s*.357,1.222,.01,.068,.086,.051);
      curve(coat,brown,.015,[[-.076,1.136,.37],[0,1.104,.371],[.071,1.123,.369]]);
      if(!style){
      curve(coat,0x85383a,.012,[[-.156,.867,.159],[0,.719,.239],[.156,.867,.159]]);
      egg(coat,gold,0,.716,.247,.042,.055,.021)
      }
    }
    if(style)return dressRig(index,style,rig,coat,legs,arms,skin,head);
    return {rig,coat,legs,arms}
  }
  // Taner's stubble is part of the albedo, so it never changes the jaw silhouette.
  function tanerSkin() {
    const key='taner-skin';
    if(mats.has(key))return mats.get(key);
    const c=document.createElement('canvas');c.width=768;c.height=384;
    const ctx=c.getContext('2d'),pixels=ctx.createImageData(c.width,c.height);
    const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
    let seed=557;
    for(let j=0;j<c.height;j++){
      const lat=(j+.5)*Math.PI/c.height,y=cos(lat),rad=sin(lat);
      for(let i=0;i<c.width;i++){
        const lng=TAU*(i+.5)/c.width,x=abs(rad*cos(lng)),z=rad*sin(lng);
        const fade=smooth((.76-z)*2.5);
        const jaw=smooth((-y-.47+.37*fade)/.36)*smooth((.13-y)*4);
        const lip=Math.exp(-(((x-.145)/.124)**2+((y+.279+.19*x)/.054)**2))*smooth(z);
        const chin=Math.exp(-((x/.36)**2+((y+.62)/.21)**2))*smooth(z);
        seed=seed*16807%2147483647;
        const grain=seed/2147483647;
        const tint=(.2*jaw+.158*lip+.066*chin)*(.87+.26*grain+(grain>.947?.53:0));
        const k=(j*c.width+i)*4;
        pixels.data[k]=245-tint*149;pixels.data[k+1]=173-tint*102;
        pixels.data[k+2]=132-tint*65;pixels.data[k+3]=255
      }
    }
    ctx.putImageData(pixels,0,0);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;maps.add(map);
    const mat=new T.MeshStandardMaterial({map,roughness:.81});mats.set(key,mat);
    return mat
  }
  // Smoothed, tapered locks. Each ribbon of reflected light follows its curl.
  function lock(parent,color,points,width,tip=.08) {
    const key='lock'+JSON.stringify([points,width,tip]);
    return mesh(parent,geometry(key,()=>{
      const spline=new T.CatmullRomCurve3(points.map(p=>v(...p)));
      const g=new T.TubeGeometry(spline,36,width,14,false);
      const a=g.attributes.position;
      for(let i=0;i<=36;i++){
        const u=i/36,c=spline.getPointAt(u),r=1-(1-tip)*Math.pow(u,3.7);
        for(let j=0;j<=14;j++){
          const k=i*15+j,p=v().fromBufferAttribute(a,k).sub(c).multiplyScalar(r).add(c);
          a.setXYZ(k,p.x,p.y,p.z)
        }
      }
      g.computeVertexNormals();return g
    }),color,0,0,0)
  }
  function islandFriends(parent,index,style){
    const sena=index===11,white=0xfffdf6,ink=0x211826;
    const skin=sena?0xffc299:0xf5ad84,hair=sena?0x30202b:0x261923;
    const jacket=sena?0x192941:0x595039,hem=sena?0x374965:0x3b342c;
    const pants=sena?0x1b1d2b:0x3466a1,tee=sena?white:0xdb3734;
    const rig=group(parent),coat=group(rig),arms=[],legs=[];
    const head=group(coat,0,sena?1.277:1.266,0);
    head.rotation.z=sena?.167:-.03;
    if(sena)egg(head,skin,0,0,.02,.365,.37,.349,48);
    else egg(head,tanerSkin(),0,0,.02,.377,.362,.349,64);
    for(const s of [-1,1]){
      egg(head,skin,.36*s,-.027,.011,.066,.079,.047,24);
      const eye=group(head,s*(sena?.148:.144),sena?.002:-.004,.344);
      eye.rotation.y=s*.34;
      egg(eye,ink,0,0,0,.047,sena?.061:.059,.029,32);
      egg(eye,sena?0x754027:0x764431,0,-.015,.017,.034,.031,.009,24);
      egg(eye,0x160f17,0,.006,.019,.031,.038,.012,24);
      egg(eye,white,-.014,.022,.031,.013);
      if(sena){
        egg(eye,0xffe6bc,.015,-.027,.027,.006);
        lock(eye,hair,[[s*.008,.05,.003],[s*.046,.034,.002],[s*.068,.048,0]],.011);
      }
      if(!sena)egg(eye,0xffd9af,.015,-.023,.029,.006);
      const brow=sena?.128:.113;
      egg(head,hair,s*.075,brow,.343,sena?.015:.017);
      if(sena)lock(head,hair,[[s*.075,brow,.343],[s*.142,.149,.318],[s*.203,.146,.287],[s*.242,.121,.262]],.016,.21);
      else lock(head,hair,[[s*.075,brow,.343],[s*.133,.13,.329],[s*.191,.129,.302],[s*.237,.104,.276]],.018,.23);
      egg(head,sena?0xf6927e:0xe98769,.222*s,-.078,.29,.05,.022,.013,20).rotation.y=s*.74;
    }
    egg(head,skin,0,-.053,.363,.028,.021,.018,20);
    if(sena){
      // A gently lifted smile with a deeper corner on one side.
      curve(head,0xb64c53,.011,[[-.098,-.122,.339],[-.052,-.141,.341],[0,-.146,.342],[.056,-.134,.342],[.093,-.114,.341]]);
      egg(head,0xb64c53,-.098,-.122,.339,.011);
      egg(head,0xb64c53,.093,-.114,.341,.011);
      egg(head,0xe67e73,0,-.154,.338,.058,.016,.009,24).rotation.z=.047;
      egg(head,0xe88876,.104,-.114,.336,.01,.008,.006);
      egg(head,hair,0,.058,-.118,.412,.388,.362,40);
      egg(head,hair,0,-.268,-.225,.437,.577,.229,36);
      for(const s of [-1,1]){
        // Layer the back, side and face-framing waves in three distinct planes.
        for(let j=0;j<3;j++){
          const x=.27+j*.058;
          lock(head,j===1?0x3c2831:hair,[[s*.15,.25,-.16],[s*x,.102,-.15],[s*(x+.038),-.16,-.145],[s*x,-.363,-.174],[s*(x+.062),-.546,-.122],[s*(x-.046),-.84+j*.046,-.173]],.133);
        }
        const high=s>0;
        const line=[[-.042,.338,.143],[s*.128,high?.321:.366,.208],[s*.31,high?.195:.242,.185],[s*.385,.023,.118],[s*.349,-.161,.187],[s*.391,-.327,.164],[s*.32,-.53,.235],[s*.37,-.714,.189]];
        lock(head,high?0x36232d:hair,line,.104);
        lock(head,0x513039,line.map(([x,y,z],j)=>[x+s*.014,y+.026,z+.091*(1-(j/7)**3)]),.014);
        lock(head,0x36232d,[[s*.339,.081,.069],[s*.329,-.14,.166],[s*.272,-.328,.244],[s*.311,-.502,.251],[s*.242,-.714,.257],[s*.274,-.787,.252]],.062);
        lock(head,0x57363c,[[s*.312,-.277,.289],[s*.293,-.357,.299],[s*.326,-.505,.307],[s*.271,-.661,.287]],.008);
        if(s<0){
          egg(head,gold,-.348,-.146,.212,.021);
          egg(head,white,-.348,-.186,.214,.021,.032,.021)
        }
      }
    }else{
      egg(head,hair,0,.102,-.105,.399,.35,.329,32);
      for(const s of [-1,1]){
        egg(head,hair,s*.341,.112,.066,.062,.15,.128,20);
      }
      const smile=[[-.092,-.129,.339],[-.052,-.145,.341],[0,-.152,.339],[.052,-.144,.341],[.094,-.119,.34]];
      curve(head,0x863f37,.011,smile);
      for(const [x,y,z] of [smile[0],smile[4]])egg(head,0x863f37,x,y,z,.011);
      egg(head,0xd87867,0,-.162,.336,.055,.013,.008,24).rotation.z=.042;
      lock(head,hair,[[.115,.264,.248],[.012,.258,.322],[-.071,.184,.345],[-.163,.184,.321],[-.232,.22,.288]],.068);
      const cap=group(head,0,.255,0);cap.rotation.x=-.117;
      if(style===1){
        egg(cap,0x15161b,0,.048,-.022,.431,.272,.401,40);
        cyl(cap,0x101116,0,.038,-.018,.383,.179,.433,48);
        egg(cap,0x0d1016,0,-.042,.306,.417,.046,.339,36).rotation.x=.08;
        egg(cap,0x242630,0,.319,-.024,.039,.031,.039);
        developer(cap)
      }else{
      egg(cap,0x794c36,0,.048,-.022,.431,.272,.401,40);
      cyl(cap,0x80513b,0,.038,-.018,.383,.179,.433,48);
      egg(cap,0x70422e,0,-.042,.306,.417,.046,.339,36).rotation.x=.08;
      egg(cap,0x89563b,0,.319,-.024,.039,.031,.039);
      for(let s of [-1,1])curve(cap,0x976850,.006,[[0,.319,-.018],[s*.213,.275,.043],[s*.329,.167,.105],[s*.374,.015,.143]]);
      if(!mats.has('cap-letters')){
        const label=document.createElement('canvas');label.width=512;label.height=168;
        const ctx=label.getContext('2d');
        ctx.textAlign='center';ctx.fillStyle='#fff5de';ctx.font='bold 102px Georgia, serif';
        ctx.fillText('VIENNA',256,109);
        ctx.fillRect(185,128,142,6);
        const map=new T.CanvasTexture(label);map.colorSpace=T.SRGBColorSpace;maps.add(map);
        mats.set('cap-letters',new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
      }
      const logo=mesh(cap,geometry('cap-logo',()=>new T.PlaneGeometry()),mats.get('cap-letters'),0,.076,.406,.326,.107,1);
      logo.rotation.x=-.238;
      }
    }
    if(style)return dressRig(index,style,rig,coat,legs,arms,skin,head);
    const width=sena?.343:.314;
    cyl(coat,skin,0,.928,0,.112,.174);
    cyl(coat,tee,0,.637,0,.222,.481,.284,36);
    ring(coat,sena?0xf1eae1:0xb42c24,0,.862,0,.146,.019);
    mesh(coat,geometry('open-coat-'+index,()=>new T.CylinderGeometry(.277,width,.524,48,1,true,.39,TAU-.78)),jacket,0,.623,0);
    for(let s of [-1,1]){
      const edge=group(coat,s*.11,.63,.274);edge.rotation.x=-.118;
      box(edge,hem,0,0,0,.022,.534,.024,true);
      box(edge,sena?0x8292a8:0xbda280,-s*.01,0,.012,.006,.51,.005);
      box(coat,hem,s*.157,.827,.202,.122,.18,.072,true).rotation.z=-s*.52;
      const pocket=group(coat,s*.208,.508,sena?.236:.209);
      pocket.rotation.y=s*.728;pocket.rotation.z=s*.26;
      box(pocket,hem,0,0,0,.033,.14,.021,true);
      box(pocket,sena?0x91a2b5:0xa38c65,0,.066,.013,.033,.009,.006);
      box(pocket,sena?0x91a2b5:0xa38c65,0,-.066,.013,.033,.009,.006);
      const leg=group(rig,s*.139,.478,0);legs.push(leg);
      cyl(leg,pants,0,-.141,0,.116,.312,.105);
      egg(leg,white,0,-.353,.047,.121,.129,.181);
      egg(leg,0xc8dbea,0,-.41,.055,.122,.066,.179);
      const arm=group(coat,s*.245,.8,0);arms.push(arm);
      const sleeve=group(arm,s*.073,-.119,0);sleeve.rotation.z=s*.431;
      const r=sena?.137:.113;
      egg(sleeve,jacket,0,.02,0,r,.216,r,24);
      cyl(sleeve,hem,0,-.122,0,r*.91,.064,r*.83);
      ring(sleeve,sena?0x71839f:0x746949,0,-.094,0,r*.899,.005);
      egg(arm,skin,s*.127,-.276,.031,.083,.101,.093)
    }
    if(sena){
      box(coat,0xb7c0cb,.1,.472,.313,.031,.08,.018,true)
    }else{
      box(coat,0x18457e,-.188,.704,.227,.092,.358,.067,true).rotation.z=.154;
      box(coat,0x3286d4,-.187,.735,.252,.068,.244,.036,true).rotation.z=.154;
      box(coat,0x17416d,0,.628,-.302,.537,.483,.235,true)
    }
    return {rig,coat,legs,arms}
  }
  // One gently sculpted surface, including the eye sockets and lids.
  // The iris, gaze and expression follow its UVs at every viewing angle.
  function denizFace(head){
    const key='deniz-face';
    if(!mats.has(key)){
      const c=document.createElement('canvas');c.width=2048;c.height=1024;
      const a=c.getContext('2d');
      a.fillStyle='#f4bd94';a.fillRect(0,0,c.width,c.height);
      a.translate(512,512);a.scale(2048/(376*TAU),1024/(369*Math.PI));
      function oval(x,y,w,h,color){
        a.beginPath();a.ellipse(x,y,w,h,0,0,TAU);a.fillStyle=color;a.fill()
      }
      function tint(x,y,w,h,color){
        a.save();a.translate(x,y);a.scale(w,h);
        const g=a.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
        oval(0,0,1,1,g);a.restore()
      }
      function fill(path,color){a.fillStyle=color;a.fill(new Path2D(path))}
      for(const s of [-1,1]){
        a.save();a.scale(s,1);
        tint(206,93,99,56,'#e96d607d');
        tint(148,6,98,72,'#ab58493b');
        tint(147,-40,77,33,'#ffddad66');
        // A soft tapered brow with no heavy inner corner.
        fill('M77 -65 C69 -72 103 -88 136 -88 Q179 -88 207 -63 Q175 -76 143 -74 C109 -74 87 -56 77 -65','#a16c46');
        a.translate(144,13);
        const opening=new Path2D('M-50 5 C-48 -43 -8 -54 25 -37 Q50 -25 51 1 C50 28 30 40 0 40 C-29 40 -46 30 -50 5');
        a.save();a.clip(opening);
        a.fillStyle='#f9eee1';a.fillRect(-55,-55,110,110);
        oval(-3,-2,40,45,'#29313f');
        const iris=a.createLinearGradient(0,-34,0,40);
        iris.addColorStop(0,'#2e3b4b');iris.addColorStop(.58,'#496278');iris.addColorStop(1,'#89a7b7');
        oval(-3,0,35,39,iris);
        oval(-3,-5,26,32,'#19202b');
        const lid=a.createLinearGradient(0,-39,0,-6);
        lid.addColorStop(0,'#33232d80');lid.addColorStop(1,'#33232d00');
        a.fillStyle=lid;a.fillRect(-55,-45,110,40);
        oval(-4-12*s,-16,9.3,9.3,'#fffdf6');
        oval(-3+13*s,12,3.6,3.6,'#ecf7fc');
        a.restore();
        fill('M-51 8 C-58 -52 22 -73 51 -13 Q54 -5 51 6 C43 -45 -37 -54 -51 8','#51322d');
        fill('M-48 15 Q-42 37 -2 39 Q37 40 50 10 C42 51 -39 53 -48 15','#b27359');
        a.restore()
      }
      tint(0,69,34,21,'#cd795184');
      tint(1,161,79,24,'#cc69484a');
      fill('M-70 118 Q-35 130 -11 126 Q-4 126 0 129 Q5 126 12 126 Q38 130 70 118 C45 159 -38 161 -70 118','#b96251');
      fill('M-68 120 Q0 160 68 120 C37 174 -33 174 -68 120','#e48a77');
      fill('M-73 114 Q-9 144 72 114 C56 141 -42 154 -73 114','#723a34');
      tint(1,148,26,4,'#ffc4a3b0');
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;maps.add(map);
      mats.set(key,new T.MeshStandardMaterial({map,roughness:.89}))
    }
    const shape=geometry(key,()=>{
      const g=new T.SphereGeometry(1,112,80),p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        if(z<=0)continue;
        const soft=(u,v,w,h)=>Math.exp(-(((abs(x)-u)/w)**2+((y-v)/h)**2));
        const socket=soft(.374,-.034,.166,.142),lid=soft(.374,.091,.18,.064);
        const cheek=soft(.48,-.266,.26,.21),nose=soft(0,-.154,.067,.053);
        p.setZ(i,z*(1-.033*socket+.007*lid+.021*cheek+.042*nose+.009*soft(0,-.08,.073,.145)))
      }
      g.computeVertexNormals();return g
    });
    mesh(head,shape,mats.get(key),0,0,.015,.376,.369,.355).receiveShadow=false;
    for(const s of [-1,1]){
      egg(head,0xf4bd94,.356*s,-.024,.011,.059,.078,.053,24);
      egg(head,0xe29876,.379*s,-.026,.054,.022,.04,.009)
    }
  }
  // Deniz uses the existing shoulder, palm and shoe anchors so care and
  // locomotion can use the same contact solver as the other islanders.
  function deniz(parent,style){
    const rig=group(parent),coat=group(rig),arms=[],legs=[];
    const skin=0xf4bd94,hair=0xa5754f,shadow=0x865637;
    const linen=0xffedce,lapel=0xfff7e6,seam=0xdabf93,tee=0xfffefe,navy=0x1c3158;
    const head=group(coat,0,1.264,.009);
    head.rotation.z=-.042;
    denizFace(head);
    // Layered, gently waved side part. Each lock narrows at its temple.
    egg(head,shadow,0,.086,-.09,.399,.352,.336,40);
    egg(head,hair,-.018,.226,-.055,.398,.238,.345,40);
    for(const s of [-1,1]){
      egg(head,hair,.335*s,.159,.025,.072,.186,.178,24).rotation.z=s*.2;
      lock(head,shadow,[[s*.33,.25,.128],[s*.358,.138,.136],[s*.352,.025,.13]],.038,.28)
    }
    egg(head,hair,-.202,.281,.173,.192,.119,.143,40);
    egg(head,hair,.173,.263,.173,.179,.123,.147,40);
    const waves=[
      [[.097,.298,.104],[.024,.385,.203],[-.156,.37,.241],[-.303,.272,.211],[-.369,.201,.148],[-.419,.221,.105]],
      [[.124,.283,.17],[.045,.32,.28],[-.088,.277,.329],[-.219,.2,.314],[-.309,.197,.242],[-.362,.241,.168]],
      [[.117,.274,.14],[.202,.297,.227],[.289,.242,.209],[.345,.16,.162],[.388,.12,.105]],
      [[.147,.28,.193],[.089,.292,.306],[.016,.214,.347],[-.057,.174,.343],[-.114,.19,.327]],
      [[-.218,.321,.179],[-.16,.384,.263],[-.047,.428,.21],[.033,.475,.095],[.126,.473,.031]],
      [[.102,.305,.238],[.039,.361,.334],[-.072,.33,.386],[-.179,.257,.381],[-.263,.222,.323]],
      [[.105,.276,.168],[.148,.319,.27],[.245,.284,.299],[.317,.201,.243],[.346,.158,.196]]
    ];
    waves.forEach((path,i)=>lock(head,[hair,0xb58456,hair,0xbf8f61,0xb4835a,0xc49364,0xb98557][i],
      path,[.117,.081,.091,.037,.063,.015,.028][i],.04));
    if(style)return dressRig(12,style,rig,coat,legs,arms,skin,head);
    cyl(coat,skin,0,.918,0,.12,.17);
    cyl(coat,tee,0,.654,0,.236,.482,.224,36);
    ring(coat,0xe4e6e7,0,.871,0,.157,.017);
    const body=mesh(coat,geometry('deniz-jacket',()=>new T.CylinderGeometry(.302,.268,.51,48,1,true,.38,TAU-.76)),linen,0,.624,0);
    body.scale.z=.95;
    for(const s of [-1,1]){
      const panel=group(coat,s*.107,.625,.248);
      box(panel,seam,0,-.038,.002,.017,.343,.021,true).rotation.z=-s*.047;
      box(panel,lapel,s*.033,.095,-.004,.092,.248,.041,true).rotation.z=-s*.443;
      box(panel,lapel,s*.058,.201,-.01,.099,.107,.038,true).rotation.z=s*.612;
      const pocket=group(coat,s*.191,.492,.184);pocket.rotation.y=s*.76;
      box(pocket,seam,0,0,0,.119,.023,.019,true);
      box(pocket,lapel,0,.012,.004,.12,.021,.02,true);
      const leg=group(rig,s*.139,.478,0);legs.push(leg);
      cyl(leg,navy,0,-.141,0,.119,.313,.104);
      cyl(leg,0x2c4266,0,-.256,0,.109,.044);
      egg(leg,linen,0,-.353,.047,.129,.129,.181,24);
      egg(leg,0xc1c7ce,0,-.424,.053,.125,.057,.175,24);
      curve(leg,navy,.013,[[-.081,-.312,.181],[0,-.3,.216],[.081,-.312,.181]]);
      for(let j=0;j<2;j++)box(leg,tee,0,-.278+j*.023,.196-j*.029,.092,.016,.019,true);
      const arm=group(coat,s*.245,.8,0);arms.push(arm);
      const sleeve=group(arm,s*.073,-.119,0);sleeve.rotation.z=s*.431;
      egg(sleeve,linen,0,.03,0,.127,.205,.132,24);
      cyl(sleeve,linen,0,-.075,0,.112,.151,.092);
      cyl(sleeve,tee,0,-.162,0,.088,.032);
      for(let j=0;j<2;j++)egg(sleeve,0xb88448,s*.081,-.121+j*.038,.058,.014);
      egg(arm,skin,s*.127,-.276,.031,.083,.101,.093)
    }
    for(const y of [.475,.577])egg(coat,0xbf8846,-.135,y,.248,.019,.019,.012);
    const kerchief=group(coat,.205,.698,.19);kerchief.rotation.y=.784;
    box(kerchief,0x4e90be,0,.011,0,.065,.038,.015,true).rotation.z=.25;
    box(kerchief,lapel,0,-.009,.009,.094,.027,.018,true);
    return {rig,coat,legs,arms}
  }
  // Ebru Abla. The eyes and smile are drawn directly on the sculpted face.
  function ebruFace(head){
    const key='ebru-face';
    if(!mats.has(key)){
      const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024;
      const ctx=canvas.getContext('2d');
      ctx.fillStyle='#f3b99c';ctx.fillRect(0,0,2048,1024);
      ctx.translate(512,512);ctx.scale(2048/(380*TAU),1024/(398*Math.PI));
      const oval=(x,y,w,h,ink)=>{
        ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,TAU);ctx.fillStyle=ink;ctx.fill()
      };
      const blush=(x,y,w,h,ink)=>{
        ctx.save();ctx.translate(x,y);ctx.scale(w,h);
        const g=ctx.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(0,ink);g.addColorStop(1,ink.slice(0,7)+'00');
        oval(0,0,1,1,g);ctx.restore()
      };
      const draw=(ink,path)=>{ctx.fillStyle=ink;ctx.fill(new Path2D(path))};
      for(const s of [-1,1]){
        ctx.save();ctx.scale(s,1);
        blush(219,82,116,86,'#d968658c');
        blush(178,71,62,44,'#ffddbb70');
        blush(142,-15,107,67,'#b16a555e');
        blush(138,-61,97,27,'#fbd1ad93');
        draw('#50352d','M64 -69 C67 -94 125 -112 154 -103 Q178 -99 221 -71 Q177 -89 157 -88 C114 -89 85 -66 64 -69');
        draw('#8b554874','M76 5 C88 -51 169 -75 205 -20 C165 -68 94 -42 76 5');
        ctx.translate(143,-2);
        ctx.save();
        ctx.clip(new Path2D('M-58 10 C-36 -46 25 -49 55 -4 C43 35 -20 43 -58 10'));
        ctx.fillStyle='#fff2e0';ctx.fillRect(-64,-52,130,102);
        oval(-5,-3,38,38,'#3d2d2b');
        const iris=ctx.createLinearGradient(0,-28,0,32);
        iris.addColorStop(0,'#473429');iris.addColorStop(.63,'#846136');iris.addColorStop(1,'#b89855');
        oval(-5,-3,33,35,iris);oval(-5,-6,24,27,'#251c20');
        oval(-5-12*s,-15,8.5,8.5,'#fff9ec');oval(-5+14*s,10,3.5,3.5,'#ffedc8');
        ctx.restore();
        draw('#442c30','M-59 12 C-45 -35 4 -52 41 -24 Q56 -13 68 -16 L57 -8 L68 -9 Q62 0 50 4 C23 -40 -29 -38 -59 12');
        draw('#905548','M-58 11 C-24 36 27 34 54 -4 Q56 0 50 8 C25 39 -27 38 -58 11');
        draw('#ae67593b','M-34 36 Q10 58 49 23 Q19 61 -34 36 M56 2 L85 -5 Q72 1 56 2 M55 7 L80 16 Q64 13 55 7');
        ctx.restore()
      }
      blush(0,59,51,29,'#d4725c88');blush(-5,50,26,14,'#ffdcbdac');
      for(const s of [-1,1]){
        blush(26*s,69,11,6,'#ad664876');
        blush(94*s,134,19,23,'#bb635b4e')
      }
      blush(0,173,75,22,'#b0614c5c');
      draw('#b55454','M-87 123 C-41 131 -29 111 -3 125 C22 113 50 136 86 125 C56 159 -40 165 -87 123');
      draw('#dd7770','M-84 126 Q-6 149 85 126 C59 169 -34 177 -84 126');
      draw('#72363b','M-90 121 C-49 141 44 135 88 123 C64 144 -54 152 -90 121');
      blush(-8,151,42,6,'#ffc9a982');
      const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;maps.add(map);
      mats.set(key,new T.MeshStandardMaterial({map,roughness:.87}))
    }
    const surface=geometry(key,()=>{
      const g=new T.SphereGeometry(1,112,80),a=g.attributes.position;
      for(let i=0;i<a.count;i++){
        const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
        const spot=(u,v,w,h)=>Math.exp(-(((abs(x)-u)/w)**2+((y-v)/h)**2));
        const eyes=spot(.367,.005,.17,.116),lid=spot(.37,.102,.195,.062);
        const cheek=spot(.49,-.229,.325,.246),nose=spot(0,-.136,.097,.072);
        const bridge=spot(0,-.055,.079,.19),chin=spot(0,-.59,.28,.21);
        const relief=.04*cheek-.039*eyes+.009*lid+.066*nose+.025*bridge+.025*chin+.019*spot(0,-.34,.19,.084);
        a.setXYZ(i,x*(1-.024*max(0,-y)),y,z>0?z*(1+relief):z)
      }
      g.computeVertexNormals();return g
    });
    mesh(head,surface,mats.get(key),0,0,.018,.38,.398,.355).receiveShadow=false
  }
  function ebru(parent,style){
    const rig=group(parent),coat=group(rig),arms=[],legs=[];
    const skin=0xf3b99c,wine=0x831c3d,trim=0x64142d,rose=0x9b3051,brass=0xe3b768;
    const head=group(coat,0,1.282,.027);head.rotation.z=-.096;
    ebruFace(head);
    const ash=0x99764e,honey=0xc69a65,flax=0xe4c58d,root=0x86613f;
    egg(head,root,0,.046,-.112,.427,.425,.349,48);
    egg(head,ash,-.014,.232,-.083,.416,.25,.326,48);
    // Fan the bob behind the ears. Tips curve inward above the shoulders.
    for(let i=-5;i<=5;i++){
      const a=i*.292,x=sin(a),z=-cos(a),y=-.417+.018*cos(i*2);
      lock(head,[ash,0xb68755,0x9e744d][(i+6)%3],[[x*.23,.242,z*.218-.048],[x*.348,.117,z*.335-.046],[x*.365,-.09,z*.329-.046],[x*.394,-.287,z*.302-.042],[x*.351,y,z*.286-.052]],.101,.58);
      egg(head,[ash,0xb68755,0x9e744d][(i+6)%3],x*.351,y,z*.286-.052,.059,.043,.059,24)
    }
    for(const s of [-1,1]){
      egg(head,skin,s*.363,-.053,.037,.067,.088,.048,24);
      egg(head,0xe9997b,s*.384,-.059,.079,.024,.041,.009);
      const hoop=ring(head,brass,s*.386,-.156,.103,.035,.007,false);
      hoop.rotation.y=.69*s;hoop.scale.y=.048;
      egg(head,brass,s*.378,-.113,.111,.014);
      lock(head,honey,[[s*.324,.167,.046],[s*.403,.031,.025],[s*.402,-.152,-.008],[s*.43,-.317,.002],[s*.381,-.43,.067],[s*.339,-.45,.06]],.063,.035);
      lock(head,flax,[[s*.365,.122,.079],[s*.434,-.003,.061],[s*.449,-.173,.018],[s*.463,-.307,.041],[s*.422,-.397,.063]],.017,.11)
    }
    const strands=[
      [ash,.11,[[.085,.332,.149],[-.092,.383,.17],[-.264,.284,.216],[-.37,.085,.14],[-.412,-.015,.022]]],
      [honey,.082,[[.116,.309,.203],[.006,.346,.268],[-.184,.262,.303],[-.317,.111,.238],[-.39,.006,.113],[-.42,-.078,.026]]],
      [0xb78656,.092,[[.114,.303,.167],[.238,.296,.2],[.321,.19,.17],[.377,.059,.098],[.392,-.025,.001]]],
      [flax,.017,[[.144,.306,.218],[.078,.348,.321],[-.058,.31,.372],[-.197,.202,.357],[-.271,.116,.294],[-.318,.079,.246]]],
      [0xd9ad73,.027,[[.114,.353,.178],[-.058,.401,.272],[-.23,.319,.299],[-.347,.18,.236],[-.404,.022,.124]]],
      [flax,.019,[[.122,.334,.231],[.228,.303,.291],[.307,.217,.257],[.358,.105,.189],[.38,.017,.117]]],
      [0xcaa36c,.016,[[.132,.366,.175],[.02,.442,.25],[-.178,.416,.282],[-.314,.286,.301],[-.389,.141,.189]]],
      [0xd3aa72,.024,[[-.173,.29,.191],[-.29,.257,.211],[-.392,.087,.138],[-.429,-.06,.072],[-.459,-.268,.062],[-.4,-.409,.087]]],
      [0xd3ae78,.026,[[.205,.31,.193],[.326,.228,.162],[.408,.067,.079],[.422,-.092,.049],[.441,-.239,.072],[.383,-.41,.078]]],
      [0xddaf74,.018,[[.118,.367,.166],[.224,.369,.221],[.327,.269,.225],[.409,.091,.101]]]
    ];
    for(const [color,width,points] of strands)lock(head,color,points,width,.055);
    if(style)return dressRig(13,style,rig,coat,legs,arms,skin,head);
    cyl(coat,skin,0,.893,0,.126,.19,.146,36);
    // A draped burgundy top, piping at the neckline and a fine pendant.
    cyl(coat,wine,0,.592,0,.268,.457,.29,40);
    egg(coat,wine,0,.748,.006,.271,.158,.259,36);
    egg(coat,skin,0,.859,.125,.132,.055,.091,32);
    for(const s of [-1,1]){
      curve(coat,rose,.018,[[s*.16,.861,.105],[s*.13,.839,.197],[s*.072,.798,.255],[0,.755,.277]]);
      curve(coat,0xf4dbac,.0048,[[s*.117,.885,.103],[s*.088,.86,.207],[s*.055,.824,.277],[0,.792,.29]]);
      const leg=group(rig,s*.139,.478,0);legs.push(leg);
      cyl(leg,0x293249,0,-.141,0,.119,.313,.104);
      egg(leg,0x552035,0,-.353,.047,.129,.129,.181,24);
      egg(leg,0xf2dcca,0,-.424,.053,.125,.057,.175,24);
      curve(leg,wine,.017,[[-.094,-.31,.16],[0,-.283,.184],[.094,-.31,.16]]);
      box(leg,brass,0,-.289,.201,.052,.023,.019,true);
      const arm=group(coat,s*.245,.8,0);arms.push(arm);
      const sleeve=group(arm,s*.073,-.119,0);sleeve.rotation.z=s*.431;
      egg(sleeve,wine,0,.052,0,.131,.165,.137,24);
      cyl(sleeve,wine,0,-.055,0,.115,.195,.089);
      cyl(sleeve,trim,0,-.145,0,.093,.049);
      cyl(sleeve,rose,0,-.122,0,.096,.014);
      egg(arm,skin,s*.127,-.276,.031,.083,.101,.093)
    }
    egg(coat,brass,0,.783,.291,.017,.022,.011);
    ring(coat,trim,0,.371,0,.283,.012);
    return {rig,coat,legs,arms}
  }
  // One sculpted surface from the brow to the jaw. Eyes follow its UVs.
  function halilFace(head){
    const key='halil-face';
    if(!mats.has(key)){
      const c=document.createElement('canvas');c.width=2048;c.height=1024;
      const a=c.getContext('2d');
      a.fillStyle='#eab393';a.fillRect(0,0,2048,1024);
      a.translate(512,512);a.scale(2048/(387*TAU),1024/(406*Math.PI));
      function oval(x,y,w,h,ink){
        a.beginPath();a.ellipse(x,y,w,h,0,0,TAU);a.fillStyle=ink;a.fill()
      }
      function tint(x,y,w,h,ink){
        a.save();a.translate(x,y);a.scale(w,h);
        const g=a.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(0,ink);g.addColorStop(1,ink.slice(0,7)+'00');
        oval(0,0,1,1,g);a.restore()
      }
      const draw=(ink,path)=>{a.fillStyle=ink;a.fill(new Path2D(path))};
      let seed=763;
      const noise=()=>((seed=seed*16807%2147483647)/2147483647);
      for(const s of [-1,1]){
        a.save();a.scale(s,1);
        tint(202,83,124,88,'#cb665571');
        tint(153,8,112,82,'#91483f56');
        tint(145,56,89,17,'#ffd9b188');
        tint(82,118,105,29,'#775b5135');
        tint(146,240,156,85,'#fff7e875');
        tint(253,153,78,158,'#faeee856');
        for(let i=0;i<3600;i++){
          const x=noise()*346,y=70+noise()*260;
          const lip=y>95+.12*x&&y<130+.035*x&&x<114;
          if(!lip&&(y<225-.002*x*x||y>325-.00115*x*x))continue;
          if(x<128&&y>127&&y<177)continue;
          a.fillStyle=noise()<.77?'#fff6e66f':'#64595224';a.fillRect(x,y,1.5,noise()*4+1)
        }
        draw('#995c4837','M1 -170 Q71 -186 208 -150 Q84 -178 1 -165 M0 -139 Q79 -149 166 -127 Q72 -142 0 -135 M22 -53 Q15 -89 35 -100 Q23 -78 26 -55');
        draw('#a2614c45','M63 80 Q128 109 134 173 Q118 112 63 80');
        draw('#ffe0b954','M72 80 Q135 109 142 161 Q125 118 72 80');
        draw('#534945','M53 -65 C68 -97 128 -117 168 -102 Q203 -91 227 -62 L203 -74 L211 -63 Q175 -84 144 -81 Q116 -83 71 -60 L74 -68 L56 -58 Z');
        draw('#b9af9a97','M60 -72 Q104 -108 162 -98 Q119 -103 60 -72 M81 -66 Q104 -84 138 -84 Q102 -81 81 -66');
        a.translate(141,2);
        draw('#92534466','M-63 -4 Q-20 -68 61 -26 Q-14 -61 -63 -4');
        a.save();a.clip(new Path2D('M-56 6 C-44 -40 32 -45 57 1 C43 41 -29 43 -56 6'));
        a.fillStyle='#fff1da';a.fillRect(-64,-48,130,98);
        oval(-3,-2,37,37,'#38211e');
        const iris=a.createLinearGradient(0,-32,0,32);
        iris.addColorStop(0,'#39241e');iris.addColorStop(.58,'#674331');iris.addColorStop(1,'#ac7345');
        oval(-3,-1,32,32,iris);oval(-3,-6,23,25,'#231920');
        oval(-3-11*s,-12,8,8,'#fffcef');oval(-3+13*s,10,3,3,'#f6dcc3');
        a.restore();
        draw('#4a3430','M-56 9 C-50 -35 30 -56 60 3 Q54 -1 50 0 C24 -35 -36 -30 -56 9');
        draw('#9e5f4f','M-55 6 Q-7 53 57 0 Q52 10 40 18 Q-13 49 -55 6');
        draw('#9c574656','M-42 32 Q15 61 58 17 Q19 68 -42 32 M59 3 L97 -6 Q75 4 59 3 M58 9 Q83 13 93 26 L58 9 M54 17 L73 37 L53 20');
        a.restore()
      }
      tint(0,65,59,38,'#c76c5477');tint(-5,54,28,19,'#ffdec485');
      for(const s of [-1,1]){
        tint(31*s,79,14,7,'#91493598');tint(108*s,146,22,15,'#ac695452')
      }
      tint(0,175,88,21,'#99574551');
      draw('#c97c69','M-96 134 Q-43 145 -14 140 Q1 145 21 141 Q63 144 96 130 Q3 198 -96 134');
      draw('#793e36','M-102 133 Q-7 159 103 129 Q9 171 -102 133');
      tint(0,160,49,6,'#fcccac79');
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;maps.add(map);
      mats.set(key,new T.MeshStandardMaterial({map,roughness:.89}))
    }
    const face=geometry(key,()=>{
      const g=new T.SphereGeometry(1,112,84),a=g.attributes.position;
      for(let i=0;i<a.count;i++){
        const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
        const bump=(u,v,w,h)=>Math.exp(-(((abs(x)-u)/w)**2+((y-v)/h)**2));
        const eyes=bump(.35,0,.18,.118),brow=bump(.35,.16,.22,.09),cheek=bump(.47,-.24,.25,.21);
        const nose=.089*bump(0,-.145,.112,.085)+.045*bump(0,-.025,.083,.2)+.028*bump(.099,-.175,.047,.048);
        const dz=nose-.04*eyes+.016*brow+.033*cheek+.02*bump(0,-.37,.225,.12)+.053*bump(0,-.63,.36,.222);
        a.setXYZ(i,x*(1+.041*bump(.64,-.56,.37,.228)),y,z>0?z*(1+dz):z)
      }
      g.computeVertexNormals();return g
    });
    mesh(head,face,mats.get(key),0,0,.018,.387,.406,.358).receiveShadow=false
  }
  function halil(parent,style){
    const rig=group(parent),coat=group(rig),arms=[],legs=[];
    const skin=0xeab393,vest=0x404957,edge=0x555e68,pearl=0xe6ecf0,ink=0x2e3540;
    const head=group(coat,0,1.291,.018);head.rotation.z=-.091;
    halilFace(head);
    // A high hairline, silver at the temples, finer on the crown.
    const hair=geometry('halil-hair',()=>{
      // Preserve both triangles along the tucked edge, which is an open ring.
      const g=new T.SphereGeometry(1,112,32,0,TAU,0,3),a=g.attributes.position;
      for(let i=0;i<a.count;i++){
        const angle=TAU*g.attributes.uv.getX(i),v=1-g.attributes.uv.getY(i),t=Math.min(1,v*32/31);
        const front=sin(angle),limit=1.52-.84*front-.16*front*front+.08*sin(angle*5+.8);
        const theta=t*limit,r=1.035+.074*sin(theta)*Math.pow(cos(angle),2)+.016*cos(7*angle)*sin(theta);
        const hem=v===1 ? .925 : 1;
        a.setXYZ(i,-cos(angle)*sin(theta)*r*hem,cos(theta)*1.044*hem,sin(angle)*sin(theta)*r*hem)
      }
      g.computeVertexNormals();return g
    });
    mesh(head,hair,0xc9c8c2,0,0,.018,.387,.406,.358);
    for(const s of [-1,1]){
      egg(head,skin,s*.373,-.054,.012,.064,.103,.055,28);
      egg(head,0xd68f74,s*.398,-.049,.057,.024,.052,.012,24);
      lock(head,0xddded9,[[s*.301,.24,.081],[s*.366,.175,.099],[s*.384,.07,.096],[s*.37,-.028,.094]],.031,.105);
      for(let j=0;j<3;j++)lock(head,j===1?0xc0c1c3:0xe4e3da,
        [[s*.318,.226,.024-j*.034],[s*.386,.168,.052-j*.038],[s*.402,.046,.041-j*.04]],.015,.08)
    }
    for(let i=0;i<6;i++){
      const x=i*.044-.176;
      lock(head,[0xdedfd9,0xf1eee2,0xd7d8d2][i%3],[[x-.055,.348-.7*x*x,.128],[x,.388-.6*x*x,.154],[x+.085,.411-.48*x*x,.133],[x+.139,.424-.83*x*x,.092]],.019,.02)
    }
    if(style)return dressRig(14,style,rig,coat,legs,arms,skin,head);
    // Woven blue checks, generated once for each UV scale.
    function cotton(id,u,v){
      if(!mats.has(id)){
        const c=document.createElement('canvas');c.width=c.height=128;
        const a=c.getContext('2d');a.fillStyle='#f5faff';a.fillRect(0,0,128,128);
        for(let i=0;i<2;i++){
          a.fillStyle='#94b9df66';a.fillRect(31,0,64,128);
          a.fillStyle='#577aa19c';a.fillRect(28,0,5,128);a.fillRect(93,0,5,128);
          a.fillStyle='#3c648165';a.fillRect(20,0,2,128);a.fillRect(104,0,2,128);
          a.translate(128,0);a.rotate(Math.PI/2)
        }
        const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(u,v);map.colorSpace=T.SRGBColorSpace;
        maps.add(map);mats.set(id,new T.MeshStandardMaterial({map,roughness:.92}))
      }
      return mats.get(id)
    }
    const shirt=cotton('halil-shirt',11,3.5),sleeve=cotton('halil-sleeve',5,2);
    cyl(coat,skin,0,.887,0,.148,.17);
    cyl(coat,shirt,0,.623,0,.27,.507,.282,48);
    const jacket=geometry('halil-vest',()=>{
      const g=new T.CylinderGeometry(.305,.314,.535,54,10,true);
      const a=g.attributes.position,uv=g.attributes.uv;
      for(let i=0;i<a.count;i++){
        const t=uv.getY(i),gap=.339+.199*t*t,angle=gap+(TAU-2*gap)*uv.getX(i);
        const r=.314-.009*t+.011*sin(t*Math.PI)-.043*Math.max(0,10*t-9);
        a.setXYZ(i,r*sin(angle),a.getY(i),r*cos(angle))
      }
      g.computeVertexNormals();return g
    });
    mesh(coat,jacket,vest,0,.621,0);
    for(let i=0;i<4;i++)egg(coat,pearl,0,.439+i*.119,.282,.015,.015,.008);
    for(const s of [-1,1]){
      const collar=box(coat,0xd9e8f6,s*.085,.851,.236,.11,.129,.048,true);
      collar.rotation.z=s*-.48;collar.rotation.y=s*.24;
      curve(coat,edge,.012,[[s*.104,.359,.296],[s*.122,.6,.292],[s*.143,.886,.224]]);
      const trim=group(coat,s*.185,.794,.248);trim.rotation.y=s*.59;
      box(trim,edge,0,0,0,.084,.169,.027,true).rotation.z=-s*.19;
      box(trim,vest,s*.041,.055,-.004,.069,.077,.032,true).rotation.z=s*.52;
      const pocket=group(coat,s*.206,.524,.246);pocket.rotation.y=s*.706;
      box(pocket,ink,0,0,0,.135,.037,.024,true);
      box(pocket,edge,0,.013,.007,.132,.021,.023,true);
      const leg=group(rig,s*.139,.478,0);legs.push(leg);
      cyl(leg,ink,0,-.141,0,.121,.313,.112);
      egg(leg,0x613d30,0,-.353,.047,.13,.129,.18,28);
      egg(leg,0x3c3233,0,-.424,.052,.128,.057,.177,24);
      curve(leg,0x96634a,.012,[[-.083,-.312,.181],[0,-.3,.216],[.083,-.312,.181]]);
      const arm=group(coat,s*.245,.8,0);arms.push(arm);
      const cuff=group(arm,s*.073,-.119,0);cuff.rotation.z=s*.431;
      egg(cuff,vest,0,.102,0,.127,.134,.139,24);
      cyl(cuff,sleeve,0,-.034,0,.12,.237,.099,32);
      cyl(cuff,0xc4dcf3,0,-.145,0,.102,.056);
      egg(cuff,pearl,s*.087,-.144,.055,.013);
      egg(arm,skin,s*.127,-.276,.031,.083,.101,.093)
    }
    return {rig,coat,legs,arms}
  }
  function character(parent,index,style=0) {
    if(index===14)return halil(parent,style);
    if(index===13)return ebru(parent,style);
    if(index===12)return deniz(parent,style);
    if(index===10||index===11)return islandFriends(parent,index,style);
    if(index>=7)return tailored(parent,index,style);
    const [skin,hair,shirt,pants,shoe]=[
      [0xffbf8e,0x603438,0xffbd32,blue,0x173f72],
      [0xd48454,0x3e2538,0xff7586,0x643774,0xffefb7],
      [0xffca9e,0xb94d2d,0x357cdf,0x133361,0x643438],
      [0x995037,0x271d37,0x54d0a4,0x19445d,0xfead25],
      [0xffd5b3,0x412962,0xb18dff,0x633b93,0xffeedb],
      [0xb96b47,0x382539,0xff824f,0x315878,0x25354b],
      [0xf2a570,0xfac053,0x33a4b8,0x147584,0xf05054]
    ][index];
    const rig=group(parent),coat=group(rig),legs=[],arms=[];
    cyl(coat,shirt,0,.66,0,.221,.534,index===1||index===4?.395:.325);
    ring(coat,shirt,0,.868,0,.268,.068);
    egg(coat,skin,0,1.218,0,.391,.368,.368);
    egg(coat,hair,0,1.269,-.072,.414,.402,.374);
    for(let i of [-1,1]){
      egg(coat,dark,.142*i,1.222,.341,.039,.061,.028);
      egg(coat,cream,.142*i-.009,1.245,.366,.012);
      egg(coat,0xf89376,.219*i,1.144,.301,.056,.031,.027);
      egg(coat,skin,.379*i,1.216,0,.067,.074,.057);
      const leg=group(rig,i*.139,.478,0);
      cyl(leg,pants,0,-.141,0,.112,.31);
      egg(leg,shoe,0,-.353,.047,.121,.129,.181);legs.push(leg);
      const arm=group(coat,i*.245,.8,0);
      egg(arm,shirt,i*.077,-.113,0,.107,.196,.124).rotation.z=i*.314;
      egg(arm,skin,i*.127,-.276,.031,.083,.101,.093);arms.push(arm);
      if(!index||index===3)box(coat,pants,i*.17,.692,-.176,.074,.367,.215,true);
      if(index)egg(coat,hair,.186*i,1.456,.207,.213,.119,.16).rotation.z=-.31*i
    }
    curve(coat,brown,.014,[[-.055,1.139,.36],[0,1.12,.36],[.055,1.139,.36]]);
    if(!index){
      cyl(coat,0xffda89,0,1.46,0,.56,.093);
      egg(coat,0xffda89,0,1.509,0,.39,.262,.39);
      cyl(coat,blue,0,1.548,0,.37,.077,.399);
      box(coat,blue,0,.643,-.289,.464,.497,.269,true);
      box(coat,0x67b5e6,0,.577,-.424,.373,.252,.09,true);
      egg(coat,cream,0,.601,-.477,.042)
    }else if(index===1){
      for(const i of [-1,1]){
        egg(coat,hair,i*.382,1.513,-.067,.235,.225,.219);
        ring(coat,gold,i*.351,1.434,.002,.149,.032);
        egg(coat,cream,i*.071,.827,.26,.107,.055,.044)
      }
      for(let j=0;j<5;j++)egg(coat,cream,.326+.064*cos(j*TAU/5),1.514+.064*sin(j*TAU/5),.169,.054);
      egg(coat,gold,.326,1.514,.211,.046);
      ring(coat,cream,0,.46,0,.368,.022)
    }else if(index===2){
      cyl(coat,cream,0,1.571,0,.437,.199,.391);
      cyl(coat,blue,0,1.492,0,.415,.061);
      egg(coat,cream,0,1.674,0,.433,.088,.43);
      egg(coat,gold,0,1.585,.42,.053);
      for(const y of [.485,.616,.747])ring(coat,cream,0,y,0,.404-.2*y,.029);
      for(const i of [-1,1])egg(coat,coral,.058*i,.779,.28,.095,.046,.041).rotation.z=i*.66
    }else if(index===3){
      for(let j=0;j<11;j++)egg(coat,hair,.318*cos(j*TAU/11),1.469+.043*sin(j*3),.285*sin(j*TAU/11),.163,.173,.139);
      egg(coat,hair,0,1.562,0,.37,.216,.354);
      for(const i of [-1,1]){
        ring(coat,0x56384b,i*.152,1.224,.354,.121,.02,false);
        box(coat,pants,i*.145,.743,.202,.072,.311,.074,true);
        egg(coat,gold,i*.145,.717,.247,.032)
      }
      box(coat,0x56384b,0,1.24,.37,.075,.026,.023);
      box(coat,pants,0,.561,.212,.412,.295,.16,true)
    }else if(index===4){
      egg(coat,hair,0,1.136,-.182,.438,.532,.329);
      for(const i of [-1,1]){
        egg(coat,hair,i*.358,1.118,.105,.103,.327,.146);
        egg(coat,shirt,i*.409,1.223,0,.094,.174,.156);
        egg(coat,cream,i*.477,1.223,0,.036,.099,.106)
      }
      curve(coat,shirt,.044,[[-.408,1.22,0],[-.34,1.556,0],[0,1.682,0],[.34,1.556,0],[.408,1.22,0]]);
      ring(coat,0xffabe2,0,.787,0,.29,.073);
      box(coat,0xffabe2,.113,.647,.292,.119,.331,.069,true).rotation.z=.26
    }else if(index===5){
      egg(coat,0x126e88,0,1.521,-.029,.428,.304,.412);
      cyl(coat,0x199cb1,0,1.479,0,.438,.137);
      egg(coat,cream,0,1.838,-.038,.119);
      ring(coat,cream,0,.858,0,.277,.079);
      box(coat,cream,0,.614,.271,.029,.36,.044);
      for(let i of [-1,1])box(coat,0xbf4336,i*.15,.534,.251,.135,.099,.061,true).rotation.z=i*.47
    }else{
      egg(coat,hair,0,1.421,-.425,.195,.267,.258);
      ring(coat,coral,0,1.451,0,.396,.047);
      for(const i of [-1,1]){
        egg(coat,cream,i*.147,1.507,.351,.157,.118,.066);
        egg(coat,0x166991,i*.147,1.509,.385,.126,.087,.049);
        cyl(coat,gold,i*.106,.688,-.347,.094,.438);
        box(coat,0x164969,i*.169,.673,.192,.064,.41,.068,true)
      }
      ring(coat,gold,0,.529,0,.304,.039);
      egg(coat,cream,0,.719,.261,.07)
    }
    return {rig,coat,legs,arms}
  }
  let suit,portraits;
  // Reuse the world renderer. The preview is painted only on selection or rotation.
  let fitting=null;
  function portrait(target,index,style,angle){
    const key=index+'-'+style;
    if(fitting?.key!==key){
      const stage=new T.Scene(),lens=new T.OrthographicCamera(-1.02,1.02,1.02,-1.02,.1,20);
      stage.background=new T.Color(0xe3f4fb);
      const lamp=new T.DirectionalLight(0xfff2d6,2.16);
      lamp.position.set(-3,5,6);stage.add(lamp,new T.HemisphereLight(0xfffeff,0xcde2ff,2.08));
      lens.position.z=7;
      const {rig}=character(stage,index,style);
      rig.position.y=-.893;
      shade(stage,0,0,1.32,.533,-.844).rotation.x=-1.21;
      fitting={stage,lens,rig,key}
    }
    const {stage,lens,rig}=fitting;
    rig.rotation.y=angle;rig.rotation.x=.08;
    const size=min(canvas.width,canvas.height,target.width),edge=size/renderer.getPixelRatio();
    try{
      renderer.setViewport(0,0,edge,edge);renderer.render(stage,lens);
      target.getContext('2d').drawImage(canvas,0,canvas.height-size,size,size,0,0,target.width,target.height)
    }finally{
      renderer.setViewport(0,0,canvas.width/renderer.getPixelRatio(),canvas.height/renderer.getPixelRatio());
      renderer.render(scene,camera)
    }
  }
  function outfit(index,style=0) {
    if(suit)walker.remove(suit);
    ({rig:suit,coat,legs,arms}=character(walker,index,style))
  }
  // Render the portraits together, using the game's own meshes and GPU.
  function gallery() {
    if(portraits)return portraits;
    const rows=Math.ceil(selectableAvatars.length/4);
    const stage=new T.Scene(),lens=new T.OrthographicCamera(-4.4,4.4,1.1*rows,-1.1*rows,.1,20);
    stage.background=new T.Color(0xdff4ff);
    const lamp=new T.DirectionalLight(0xfff8ed,2.1);
    lamp.position.set(-3,5,6);stage.add(lamp,new T.HemisphereLight(0xfffaff,0xe1ecff,2.13));
    lens.position.z=8;
    selectableAvatars.forEach((id,i)=>{
      const {rig}=character(stage,id);
      rig.position.set((i%4-1.5)*2.2,1.1*rows-2.005-2.2*Math.floor(i/4),0);rig.rotation.y=i%2?-.265:.265;rig.rotation.x=.135
    });
    const s=Math.floor(min(224,canvas.width/4,canvas.height/rows)),ratio=renderer.getPixelRatio();
    renderer.setViewport(0,0,4*s/ratio,rows*s/ratio);
    try{
      renderer.render(stage,lens);
      const pic=document.createElement('canvas');pic.width=pic.height=s;
      portraits={};selectableAvatars.forEach((id,i)=>{
        pic.getContext('2d').drawImage(canvas,(i%4)*s,canvas.height-(rows-Math.floor(i/4))*s,s,s,0,0,s,s);
        portraits[id]=pic.toDataURL()
      })
    }finally{
      renderer.setViewport(0,0,canvas.width/ratio,canvas.height/ratio);
      renderer.render(scene,camera)
    }
    return portraits
  }
  walker.rotation.y=-1.986;
  const cursor=ring(scene,light,0,.124,0,.284,.034);
  cursor.visible=false;
  const radiusBall=.372,restSpot=v(-3.09,radiusBall,1.96);
  const toy=ball(scene,restSpot.x,radiusBall,restSpot.z,radiusBall);
  const shadeBall=shade(scene,restSpot.x,restSpot.z,1.1,1);
  const spray=group(scene);
  for(let i=0;i<11;i++){
    const q=group(spray);egg(q,i<5?0x45c5ff:i%2?0xc2f3ff:0xf3fcff,0,0,0,.062+i*.009);
    egg(q,light,.033,.053,.067,.026)
  }
  spray.visible=false;
  // Hearts and sleepy letters float beside the face in camera space.
  const hearts=[];
  for(let i=0;i<3;i++) {
    const heart=group(scene);
    for(let s of [-1,1])egg(heart,paint(0xff5d85,true),s*.049,.014,0,.068,.104,.05).rotation.z=-s*.67;
    hearts.push(heart)
  }
  const people=new Map(),furniture=new Map(),center={x:-.42,z:-.42};
  const obstacles=[[-4.05,-3.45,1.99],[4.16,-2.18,1.08],[-6.6,-1.5,.66],[-6,-3.9,.65],[-2,-6.5,.68],[-.6,-6.89,.66],[1,-6.54,.62],[5,-4.8,.78],[6.7,-2.5,.61],[6.75,-.8,.65],[-6.36,2.42,.69],[5.93,3.32,.68]];
  let selected, zoom=.846,yaw=.195,pitch=.562, aim=v(0,.55,.48),goal=aim.clone(),time=0,walk=0;
  let route=[],keys=new Set(),activity=null,preview=null,cameraMode='home',intro=true;
  const yawHome=.195;
  const radius=type=>({pool:1.31,tree:.78,toy:.46,path:.51}[type]||.6);
  function blocked(p,r=.29,except) {
    return hypot(p.x,p.z)>7.96-r||dist(p,center)<2.83+r||
      obstacles.some(([x,z,s])=>dist(p,{x,z})<s+r)||
      [...furniture.values()].some(o=>o.data.id!==except&&o.data.type!=='path'&&dist(p,o.data)<radius(o.data.type)+r)
  }
  function decorate(d) {
    const q=group(scene,d.x,0,d.z);q.rotation.y=d.rotation||0;
    if(d.type==='tree')tree(q,0,0,.789,2);
    if(d.type==='pool')pool(q,0,0,1.08);
    if(d.type==='path')path(q,0,0);
    if(d.type==='toy'){ball(q,0,.378,0,.378);shade(q,0,0,1.08,1.1)}
    batch(q);return q
  }
  // Choose distinct walkable spots even on islands with existing decorations.
  const rails=[[-6.95,.71,.65,3],[.37,-4.84,-.29,4],[1.5,6.65,.48,3],[-4.15,5.82,-.47,3]];
  const atFence=(q,r)=>rails.some(([x,z,a,n])=>{
    const t=clamp((q.x-x)*cos(a)-(q.z-z)*sin(a),0,n);
    return hypot(q.x-x-t*cos(a),q.z-z+t*sin(a))<r
  });
  function den(slot){
    let best,score=-Infinity;
    for(let j=0;j<72;j++){
      const a=(slot+j%24/2.4)*TAU/10,r=[5.16,6.56,4.22][Math.floor(j/24)];
      const q={x:r*cos(a),z:r*sin(a)};
      if(blocked(q,.68)||atFence(q,.78))continue;
      const clearance=min(2.95,dist(q,restSpot),dist(q,walker.position),dist(q,{x:2.96,z:1.58}),...[...people.values()].map(o=>dist(q,o.actor.position)));
      const weight=clearance-j*.003;
      if(weight>score){best=[q.x,q.z];score=weight}
    }
    return best||[3.4,1.5]
  }
  let nextMood=0;
  function sync(state,id) {
    selected=id;
    for(let [key,value] of furniture) {
      const d=state.decorations.find(f=>f.id===key);
      if(!d||JSON.stringify(d)!==value.sig){remove(value.object);furniture.delete(key)}
    }
    for(let d of state.decorations)if(!furniture.has(d.id))
      furniture.set(d.id,{object:decorate(d),sig:JSON.stringify(d),data:d});
    let poolSlot=-1;
    state.animals.forEach((a,i)=>{
      if(a.species==='seal')poolSlot++;
      let pet=people.get(a.id),signature=[a.species,age(a),a.accessory].join();
      if(!pet||pet.signature!==signature) {
        const old=pet?.actor.position,oldYaw=pet?.actor.rotation.y;
        remove(pet?.actor);
        pet={...model(a),id:a.id,signature,offset:i*2.161,slot:i};
        if(old){pet.actor.position.copy(old);pet.actor.rotation.y=oldYaw}
        else if(pet.cat){
          const j=Object.keys(newcomers).indexOf(a.species),pos=pet.kind?den(j):[2.96,1.58];
          pet.actor.position.set(pos[0],0,pos[1])
        }
        else if(!poolSlot)pet.actor.position.set(-.397,.196,1.137);
        else {
          // Existing swimmers can be anywhere on their arcs when a friend arrives.
          const swimmers=[...people.values()].filter(o=>!o.cat);
          let best=-1;
          for(let j=0;j<36;j++){
            const theta=j*TAU/36;
            const point=v(center.x+1.54*sin(theta),.196,center.z+1.54*cos(theta));
            const clearance=min(...swimmers.map(o=>dist(point,o.actor.position)));
            if(clearance>best){pet.actor.position.copy(point);best=clearance}
          }
        }
        if(pet.cat&&blocked(pet.actor.position,.4)){const spot=nearest(pet.actor.position);if(spot)pet.actor.position.set(spot.x,0,spot.z)}
        people.set(a.id,pet)
      }
      if(pet.cat&&!pet.home)pet.home=pet.actor.position.clone();
      const sharp=state.animals.length<6||pet.id===id;
      if(pet.kind&&pet.sharp!==sharp){
        pet.sharp=sharp;
        pet.actor.traverse(m=>{if(m.isMesh&&!m.material.transparent&&m.material.isMeshStandardMaterial)m.castShadow=sharp})
      }
      pet.poolSlot=poolSlot;pet.slot=i;pet.farm=state;nextMood=0;
      pet.tempo=1+(Array.from(a.personality||'').reduce((s,c)=>s+c.charCodeAt(0),0)%5-2)*.079
    });
    // An older island may already have a tree or pool on the original spot.
    // Move only the ball and keep that choice stable for the rest of this visit.
    if(blocked(restSpot,.45)){
      search:for(let i=1;i<=14;i++)for(let j=0;j<24;j++){
        const spot=v(-3.09+.34*i*cos(j*TAU/24),radiusBall,1.96+.34*i*sin(j*TAU/24));
        if(!blocked(spot,.45)&&ground(spot)===0){restSpot.copy(spot);break search}
      }
    }
    if(blocked(walker.position)) {
      const safe=nearest(walker.position);if(safe)walker.position.set(safe.x,0,safe.z)
    }
  }
  function nearest(p) {
    if(!blocked(p))return p;
    for(let r=.25;r<8;r+=.25)for(let i=0;i<24;i++){
      const q={x:p.x+r*cos(i*TAU/24),z:p.z+r*sin(i*TAU/24)};
      if(!blocked(q))return q
    }
  }
  function clear(a,b){
    const n=Math.ceil(dist(a,b)/.124);
    for(let i=1;i<=n;i++)if(blocked({x:lerp(a.x,b.x,i/n),z:lerp(a.z,b.z,i/n)}))return false;
    return true
  }
  function walkTo(goalPoint) {
    const start=walker.position,end=nearest(goalPoint);
    if(!end)return;
    // Breadth-first navigation over the lawn, then remove redundant turns.
    const queue=[{x:start.x,z:start.z}], seen=new Set();
    for(let i=0;i<queue.length;i++) {
      const p=queue[i];
      if(clear(p,end)) {
        route=[end];
        let q=p;
        while(q.prev){if(!clear(q.prev,route[0]))route.unshift(q);q=q.prev}
        cursor.position.set(end.x,.138,end.z);cursor.visible=true;
        return
      }
      for(let dx of [-.4,0,.4])for(let dz of [-.4,0,.4]){
        const x=p.x+dx,z=p.z+dz,k=Math.round(x*10)*1000+Math.round(z*10);
        if(seen.has(k))continue;seen.add(k);
        if(!blocked({x,z}))queue.push({x,z,prev:p})
      }
    }
  }
  function approach(id) {
    const pet=people.get(id),p=pet.actor.position;
    let a=Math.atan2(p.x-center.x,p.z-center.z);
    walkTo(pet.cat?{x:p.x+1.5*cos(yaw)+.31*sin(yaw),z:p.z+.31*cos(yaw)-1.5*sin(yaw)}:{x:center.x+3.36*sin(a+.82),z:center.z+3.36*cos(a+.82)})
  }
  function focus(id,close=true,walkIn=true) {
    cancelBall();activity=null;
    selected=id;intro=false;cameraMode='pet';if(close)zoom=max(zoom,1.44);
    if(walkIn)approach(id)
  }
  // Meet at the water's edge or beside the cat, leaving room for the ball.
  function meet(pet) {
    const from=pet.actor.position.clone(),options=[];
    const gap=(pet.cat?1.147:1.208)+.025*pet.stage;
    for(let j=0;j<32;j++){
      const facing=yaw+(j%2?1:-1)*Math.ceil(j/2)*TAU/32;
      for(const side of [1,-1]){
        const out=forward(facing+side*Math.PI/2);
        const to=pet.cat?from.clone():v(center.x,0,center.z).addScaledVector(out,3.2-gap);
        const stand=to.clone().addScaledVector(out,gap).addScaledVector(forward(facing),.25);
        if(blocked(stand)||atFence(stand,.35)||dist(stand,restSpot)<.71)continue;
        const crowd=[...people.values()].some(o=>o!==pet&&
          (dist(o.actor.position,to)<1.5||dist(o.actor.position,stand)<1.03));
        const through=!pet.cat&&[...people.values()].some(o=>o!==pet&&!o.cat&&
          [.25,.5,.75].some(t=>dist(o.actor.position,from.clone().lerp(to,t))<1.38));
        const travel=dist(from,to);
        const score=dist(walker.position,stand)+travel+32*(1-cos(facing-yaw-side*.293))+(crowd?32:0)+(through?14:0);
        options.push({score,from,to,stand,facing,side,travel})
      }
    }
    route=[];cursor.visible=false;keys.clear();
    for(const plan of options.sort((a,b)=>a.score-b.score)){
      walkTo(plan.stand);
      if(route.length)return {...plan,waiting:true,begin:time,travel:max(.19,plan.travel/2.35)}
    }
  }
  function stopCare(){
    if(!activity||rally)return;
    if(activity.touch){route=[];cursor.visible=false}
    activity=null;spray.visible=false
  }
  function meetFrame(k){
    const plan=activity?.touch;
    if(!plan)return;
    const {stand,facing,side,begin,travel}=plan;
    if(plan.waiting){
      activity.start=time;
      if(time-begin>9||(!route.length&&dist(walker.position,stand)>.1)){stopCare();return}
      if(!route.length&&time-begin>=travel)plan.waiting=false
    }
    if(!route.length)walker.rotation.y=turn(walker.rotation.y,facing-side*Math.PI/2,1-(1-k)**2)
  }
  // Aim the actual sleeve and hand at a point on the rounded cheek. Work in
  // shoulder space, compensating for sleeve extension to keep the palm round.
  function stroke(pet,plan,phase,strength){
    const {side}=plan,arm=arms[side>0?1:0],face=pet.face;
    const n=v(side,.124+.16*sin(phase),.325+.121*cos(phase)).normalize();
    const palm=face.localToWorld(v(n.x*.745,n.y*.659,n.z*.65));
    const normal=v(n.x/.745,n.y/.659,n.z/.65).transformDirection(face.matrixWorld);
    palm.addScaledVector(normal,.081);
    const dir=arm.parent.worldToLocal(palm).sub(arm.position);
    const scale=Math.sqrt(max(.028,dir.lengthSq()-.127**2-.031**2))/.276;
    arm.scale.y=lerp(1,scale,strength);
    arm.children[arm.children.length-1].scale.y=.101/arm.scale.y;
    const axis=v(side*.127,-.276*arm.scale.y,.031).normalize();
    arm.quaternion.slerp(arm.quaternion.clone().setFromUnitVectors(axis,dir.normalize()),strength)
  }
  function rinse(face,side,u,still){
    const foam=ease((u-.14)/.21)*(1-ease((u-.59)/.24));
    const water=ease((u-.39)/.19)*(1-ease((u-.75)/.18));
    spray.visible=foam+water>0;
    if(!spray.visible)return;
    spray.children.forEach((q,i)=>{
      const drop=i<5;
      const a=still?.33:((u*2.67+i*.37)%1);
      const b=drop?1.39-2*a:.98+.26*sin(3*i+u*5);
      const angle=side*(drop?i*.65-1.19:1.13+(i-8)*.34);
      const radius=drop?1.16:1.035;
      const point=v(.745*sin(angle)*cos(b),.659*sin(b),.65*cos(angle)*cos(b));
      q.position.copy(face.localToWorld(point.multiplyScalar(radius)));
      q.scale.setScalar(drop?water*sin(Math.PI*a):foam*(.87+.2*cos(19*u+i)));
      if(drop)q.scale.y*=1.55
    })
  }
  function act(id,type,food='fish') {
    if(type==='play'){startBall(id);return}
    const close=type==='pet'||type==='wash';
    focus(id,false,!close&&type!=='rest');
    const touch=close?meet(people.get(id)):null;
    activity={id,type,food,start:time,duration:type==='rest'?3.84:2.56,touch}
  }
  function resize() {
    let w=canvas.clientWidth||1,h=canvas.clientHeight||1;
    renderer.setPixelRatio(min(devicePixelRatio||1,1.75,Math.sqrt(2400000/(w*h))));
    renderer.setSize(w,h,false);updateCamera(1)
  }
  function updateCamera(k) {
    const w=canvas.clientWidth||1,h=canvas.clientHeight||1;
    let span=cameraMode==='design'?max(17.45,16.45*w/h)*.62/zoom:max(7.76,min(19.2,10.9*w/h))/zoom;
    const gamePet=rally&&people.get(rally.id).actor;
    const closePet=cameraMode==='pet'&&activity&&!rally&&!reduced.matches?people.get(activity.id):null;
    const plan=closePet&&activity.touch;
    const frameWeight=closePet?1-ease(((time-activity.start)/activity.duration-.796)/.204):0;
    if(frameWeight){
      const near=plan?max(4.93,4.95*w/h,dist(walker.position,closePet.actor.position)+3.4):max(4.55,4.3*w/h);
      span=lerp(span,plan?near:min(span,near),frameWeight)
    }
    if(gamePet&&!reduced.matches)span=max(6.5,dist(gamePet.position,restSpot)+3.9,7.72*w/h);
    if(cameraMode==='trail')span=max(6.15,6.8*w/h);
    if(arrival){
      const u=ease((time-arrival.start)/1.6);
      span=max(5.7,4.18*w/h)+1.75*(1-u);
      pitch=.33+.17*(1-u);yaw=-.41-.34*u
    }
    spanNow=spanNow?lerp(spanNow,span,k):span;span=spanNow;
    camera.left=-span/2;camera.right=span/2;camera.top=span*h/(2*w);camera.bottom=-camera.top;
    const pet=people.get(selected)?.actor;
    if(gamePet&&!reduced.matches)goal.copy(restSpot).lerp(gamePet.position,.55).setY(1.36);
    else if(cameraMode==='pet'&&pet)goal.set(pet.position.x,.39,pet.position.z);
    else if(cameraMode==='trail'){
      // Keep the player and the shoreline in frame regardless of aspect ratio.
      goal.copy(walker.position).multiplyScalar(1.047).setY(1.68)
    }
    else if(cameraMode==='walk')goal.set(walker.position.x*.87,.36,walker.position.z*.87);
    else if(cameraMode==='design')goal.set(0,.24,0);
    else goal.set(-.18,.835,w<h?.26:.27);
    if(frameWeight){
      const h=closePet.head.getWorldPosition(v());
      if(plan)h.lerp(walker.position.clone().setY(.87),.44);
      goal.lerp(h,frameWeight)
    }
    if(arrival)goal.copy(walker.position).lerp(pet.position,.18+.27*ease((time-arrival.start)/1.3)).setY(1.02);
    aim.lerp(goal,k);
    const target=aim.clone();
    if(intro&&w>h&&h<=540)target.add(v(cos(yaw),0,-sin(yaw)).multiplyScalar(span*.207));target.y-=min(.61,camera.top*.102);
    camera.position.copy(target).add(v(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)).multiplyScalar(32));
    camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  }
  function project(obj) {
    let p=obj.getWorldPosition(v()).project(camera);
    return {x:(p.x+1)*canvas.clientWidth/2,y:(1-p.y)*canvas.clientHeight/2}
  }
  function pick(x,y) {
    const ray=new T.Raycaster();ray.setFromCamera({x:x/canvas.clientWidth*2-1,y:1-y/canvas.clientHeight*2},camera);
    const point=ray.ray.intersectPlane(new T.Plane(v(0,1,0),0),v());
    const ballPos=project(toy);
    const hitBall=ray.intersectObject(toy,true)[0]||hypot(ballPos.x-x,ballPos.y-y)<20;
    let selectedPet,closest=Infinity;
    for(let pet of people.values()){
      const hit=ray.intersectObject(pet.body,true).find(({object})=>{
        for(let q=object;q;q=q.parent)if(!q.visible)return false;
        return true
      });
      if(hit&&hit.distance<closest){selectedPet=pet.id;closest=hit.distance}
      else if(!selectedPet){const pos=project(pet.head);if(hypot(pos.x-x,pos.y-y)<32)selectedPet=pet.id}
    }
    const player=ray.intersectObject(walker,true).find(hit=>hit.object.material!==ao);
    return {point,id:selectedPet,player:player&&player.distance<closest,hitBall:!!hitBall&&(!selectedPet||hitBall.distance<closest)}
  }
  function move(p){
    if(!p||hypot(p.x,p.z)>9.2)return false;
    stopCare();cancelBall();cameraMode='walk';intro=false;walkTo(p);return true
  }
  function place(d) {
    stopCare();cancelBall();remove(preview);preview=null;
    for(const item of furniture.values())item.object.visible=item.data.id!==d?.id;
    if(!d){cameraMode='home';zoom=.846;pitch=.562;updateCamera(1);return}
    cameraMode='design';pitch=.94;zoom=.62;updateCamera(1);
    const r=radius(d.type),ok=dist(d,restSpot)>r+.51&&!blocked(d,r,d.id)&&![...furniture.values()].some(o=>o.data.id!==d.id&&dist(d,o.data)<.49+r*.53)
      && ![...people.values()].some(p=>p.cat&&dist(p.actor.position,d)<r+.5);
    preview=decorate(d);ring(preview,paint(ok?0xffffff:0xe11a42,true),0,.167,0,r+.165,.068);
    return ok
  }
  function control(kind,x=0,y=0) {
    if(kind==='home'||kind==='down'||kind==='blur'||kind==='exit'){
      stopCare();cancelBall(kind==='exit')
    }
    if(kind==='intro'){cameraMode='pet';zoom=canvas.clientWidth<canvas.clientHeight?1.59:1.87;updateCamera(1)}
    if(kind==='home'){intro=false;cameraMode='home';yaw=yawHome;pitch=.562;zoom=.846;keys.clear();route=[];cursor.visible=false}
    if(kind==='orbit'){yaw-=x;pitch=clamp(pitch+y,.313,1.29)}
    if(kind==='zoom')zoom=clamp(zoom*x,.45,2.4);
    if(kind==='down'){keys.add(x);cameraMode='walk';route=[];cursor.visible=false}
    if(kind==='up')keys.delete(x);
    if(kind==='blur'||kind==='exit')keys.clear()
  }
  const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
  // The grass disk ends at y=0. Paths have a raised cream top and rounded edges.
  function ground(p) {
    let height=0;
    function tile(x,z,a) {
      const dx=p.x-x,dz=p.z-z;
      if(abs(dx)>.72||abs(dz)>.72)return;
      const u=abs(dx*cos(a)-dz*sin(a)),w=abs(dx*sin(a)+dz*cos(a));
      height=max(height,.11*ease((.615-u)/.11)*ease((.36-w)/.11))
    }
    for(const t of paths)tile(...t);
    for(const {data:d} of furniture.values())if(d.type==='path')tile(d.x,d.z,d.rotation||0);
    return height
  }
  // Each diagonal pair steps only after the other has planted. Stored points
  // are in world space so a turn or a moving shoulder cannot drag a foot.
  function stepCat(pet,dt,moving,pose) {
    const {actor,body,paws,size}=pet;
    const stance=paws.map(({hip})=>actor.localToWorld(hip.clone().multiplyScalar(size)));
    const dtStep=.215;
    if(pet.stride==null)pet.stride=0;
    const pair=pet.stride%2;
    let floor=0,lift=0;
    paws.forEach((leg,i)=>{
      const ideal=stance[i];
      if(!leg.point)leg.point=ideal.clone();
      const offset=dist(ideal,leg.point);
      if(!leg.from&&pair===(i===0||i===3?0:1)&&offset>(moving?.048:.024)){
        leg.from=leg.point.clone();leg.phase=0
      }
      if(leg.from){
        leg.phase=min(1,leg.phase+dt/dtStep);
        leg.point.lerpVectors(leg.from,ideal,ease(leg.phase));
        if(leg.phase===1)leg.from=null
      }
      const h=ground(leg.point);
      floor+=h/4;
      leg.point.y=h;
      leg.lift=leg.from?.125*sin(Math.PI*leg.phase):0;
      lift=max(lift,leg.lift)
    });
    if(dt&&!paws.some(l=>l.from))pet.stride++;
    // During a deliberate pounce the whole rig follows one ballistic arc.
    const jump=pose?.jump||0;
    body.position.y=max(-.03*size,body.position.y)+floor+jump+.18*lift;
    body.rotation.x*=.29;body.rotation.z*=.48;
    pet.shadow.position.y=ground(actor.position)+.016;
    paws.forEach((leg,i)=>{
      const {pad,shin,point,hip}=leg;
      const top=body.localToWorld(hip.clone());
      const foot=point.clone();
      foot.y+=.115*size+leg.lift+jump;
      if(leg.wing){
        const side=i===1?-1:1,spread=pose?.reach[side<0?0:1]||0;
        const wingTip=body.localToWorld(v(side*(.34+.37*spread),.86+.08*pet.stage+.28*spread,-.18+.78*spread));
        foot.copy(wingTip);
        pad.rotation.x=.18-.69*spread
      }else if(pose&&i%2){
        const reach=pose.reach[i===1?0:1];
        const target=actor.localToWorld(v((i===1?-1:1)*.68,.65+pet.stage*.07,.72).multiplyScalar(size));
        target.y+=floor+jump;
        foot.lerp(target,reach)
      }
      pad.position.copy(actor.worldToLocal(foot));
      const joint=actor.worldToLocal(top);
      shin.position.lerpVectors(joint,pad.position,.5);
      const axis=joint.sub(pad.position);
      shin.scale.y=axis.length()*.5+.081*size;
      shin.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
    })
  }
  // One beach ball lives on the grass, in the player's hands, or in flight.
  // A queued walk can be cancelled without recording a care action.
  let pickup=null,rally=null,returning=null,spanNow=0;
  const takeoff=.76,beat=.071,lastHit=3.22,landing=4.19,finish=4.97;
  const forward=a=>v(sin(a),0,cos(a));
  const bearing=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
  const nearBall=()=>dist(walker.position,restSpot)<1.5;
  function fetchBall(id,ready,fail) {
    if(pickup||rally)return;
    const target=people.get(id).actor.position;
    const a=bearing(restSpot,target);
    for(const offset of [0,.45,-.45,.9,-.9,1.6,-1.6,2.4,-2.4,Math.PI]){
      const stand=restSpot.clone().addScaledVector(forward(a+offset),-.574);
      if(blocked(stand))continue;
      route=[];walkTo(stand);
      if(!route.length)continue;
      activity=null;keys.clear();intro=false;cameraMode='walk';
      pickup={id,stand,ready,fail,until:time+9};
      return
    }
    fail()
  }
  function cancelBall(immediate=false) {
    if(pickup){route=[];cursor.visible=false;pickup=null}
    if(rally){
      if(!reduced.matches&&toy.position.distanceTo(restSpot)>.02)
        returning={from:toy.position.clone(),start:time,spin:toy.rotation.y};
      activity=null;rally=null
    }
    if(immediate) {returning=null;toy.position.copy(restSpot);toy.rotation.set(0,0,.74)}
  }
  function startBall(id) {
    const pet=people.get(id),facing=yaw,side=sin(bearing(pet.actor.position,restSpot)-facing)<0?-1:1;
    const strikes=[{at:1.51,side},{at:2.37,side:pet.cat?-side:0},{at:lastHit,side}];
    rally={id,start:time,facing,strikes,spin:toy.rotation.y%TAU,throwDir:bearing(walker.position,pet.actor.position),grip:bearing(walker.position,restSpot)};
    // Sample fixed flight endpoints once. A skipped frame must never alter an arc.
    rally.release=walker.localToWorld(v(0,0,0));
    rally.release.y=.8-.276*cos(-2.54)-.031*sin(-2.54);
    rally.release.addScaledVector(forward(rally.throwDir),.256-.276*sin(-2.54)+.031*cos(-2.54));
    activity={id,type:'play',start:time};
    cameraMode='pet'
  }
  function throwPose(t) {
    const {grip,throwDir}=rally;
    const reach=ease(t/.31),swing=ease((t-.33)/.43),relax=ease((t-.78)/.41);
    walker.rotation.y=turn(walker.rotation.y,turn(grip,throwDir,swing),ease(t/.23)*(1-relax));
    coat.position.y=lerp(coat.position.y,-.246*reach*(1-swing),1-relax);
    for(const arm of arms)arm.rotation.x=lerp(arm.rotation.x,-1.02*reach-1.52*swing,1-relax);
    if(t<takeoff){
      const hand=arms[0].localToWorld(v(-.127,-.276,.031)).lerp(arms[1].localToWorld(v(.127,-.276,.031)),.5);
      hand.addScaledVector(forward(walker.rotation.y),.256);
      hand.y=max(hand.y,radiusBall);
      toy.position.lerpVectors(restSpot,hand,ease((t-.28)/.08))
    }
  }
  function playPose(pet,t) {
    const {cat,actor,body,head,paws}=pet,reach=[0,0];
    const blend=ease(t/.49)*(1-ease((t-lastHit-.18)/.48));
    let jump=0,nod=0,tilt=0,dip=0,look=0;
    actor.rotation.y=turn(actor.rotation.y,rally.facing,blend);
    for(const {at,side} of rally.strikes){
      const d=t-at,raise=ease((d+.36)/.27)*(1-ease((d-.1)/.28));
      const push=ease((d+.045)/.16),press=1-ease(abs(d+.023)/.117);
      look+=side*raise;
      dip+=press;
      if(side)reach[side>0?1:0]+=raise*(.9-.13*press+.1*push);
      else nod=raise*(.83-.103*press+.135*push);
      if(cat){
        const u=clamp((d+.245)/.53,0,1);
        jump+=1.4*u*(1-u);
        if(raise)reach[side>0?1:0]=raise
      }else tilt+=side*raise*(.047-.084*push)
    }
    body.rotation.z=lerp(body.rotation.z,tilt,blend);
    head.rotation.y=lerp(head.rotation.y,.38*look,blend);
    head.rotation.z=lerp(head.rotation.z,-.092*look,blend);
    head.rotation.x=lerp(head.rotation.x,-.47-1.07*nod+.31*abs(look),blend);
    if(!cat){
      actor.position.y=lerp(actor.position.y,.165,blend);
      body.position.y=lerp(body.position.y,.023*nod-.073*dip,blend);
      paws.forEach((fin,i)=>{
        const s=i?1:-1;
        fin.rotation.z=lerp(fin.rotation.z,s*(.07+.81*reach[i]),blend);
        fin.rotation.y=lerp(fin.rotation.y,-s*(.28+.04*reach[i]),blend)
      })
    }
    return {jump,reach}
  }
  // Tangency on the actual ellipsoid. Transform both the surface point and
  // its normal, including growth, roll and joint rotation, before adding R.
  function contact(pet,side) {
    const i=side>0?1:0;
    if(!side){
      const nose=pet.face.localToWorld(v(0,-.073,.788));
      return nose.addScaledVector(v(0,0,1).transformDirection(pet.face.matrixWorld),radiusBall)
    }
    const mesh=pet.cat?pet.paws[i?3:1].pad:pet.paws[i].children[0];
    const local=pet.cat?v(side*.4,.86,.32):v(.91*side,.416,.012);
    const point=mesh.localToWorld(local.normalize().clone());
    const normal=local.applyMatrix3(mesh.normalMatrix.clone().getNormalMatrix(mesh.matrixWorld)).normalize();
    return point.addScaledVector(normal,radiusBall)
  }
  function flight(a,b,u,h,front=0) {
    const arc=4*u*(1-u);
    toy.position.lerpVectors(a,b,u);
    toy.position.y+=arc*h;
    if(front)toy.position.addScaledVector(forward(rally.facing),front*arc)
  }
  function bounce(t) {
    // Shorter flights after each impact, then a decelerating roll to rest.
    const elapsed=t-landing;
    const roll=1-(1-clamp(elapsed/.78,0,1))**2;
    const u=elapsed<.38?elapsed/.38:clamp((elapsed-.38)/.193,0,1);
    toy.position.copy(restSpot).addScaledVector(forward(rally.throwDir),.34*(1-roll));
    toy.position.y+=4*u*(1-u)*(elapsed<.38?.263:.064);
    toy.rotation.y=rally.spin+landing*6.15+roll*1.16
  }
  function ballFrame() {
    const t=rally?time-rally.start:0;
    if(returning){
      const u=min(1,(time-returning.start)/.69);
      flight(returning.from,restSpot,u,.53);
      toy.rotation.y=returning.spin+u*3;
      if(u===1)returning=null
    } else if(rally&&!reduced.matches){
      if(t>=landing)bounce(t);
      else {
        toy.rotation.y=rally.spin+t*6.15;
        if(t>=takeoff){
          const pet=people.get(rally.id);
          let from=rally.release,begin=takeoff;
          for(const hit of rally.strikes){
            if(t<hit.at-beat){
              const u=(t-begin)/(hit.at-beat-begin);
              flight(from,hit.arrival,u,begin===takeoff?1.17:1.36,begin===takeoff?0:.49);
              break
            }
            if(t<=hit.at+beat){
              toy.position.copy(contact(pet,hit.side));break
            }
            from=hit.departure;begin=hit.at+beat;
            if(hit.at===lastHit){
              const end=restSpot.clone().addScaledVector(forward(rally.throwDir),.34);
              flight(from,end,(t-begin)/(landing-begin),1.4)
            }
          }
        }
      }
    }else toy.position.copy(restSpot);
    const pos=toy.position,water=dist(pos,center)<2.64;
    shadeBall.position.set(pos.x,water?.201:ground(pos)+.015,pos.z);
    const spread=1/(1+.34*max(0,pos.y-radiusBall));
    shadeBall.scale.set(1.1*spread,spread,1)
  }
  // Interpolate remote rigs in world coordinates. Network samples describe a
  // desired pose only; the local path and sole solvers still own the terrain.
  const visitors=new Map();
  function presence(look,mode,style){
    return {look,style,avatarId:avatarIds[look]||null,mode,x:Math.round((walker.position.x+8)*1000),z:Math.round((walker.position.z+8)*1000),
      yaw:Math.round(((walker.rotation.y%TAU+TAU)%TAU)*1000)}
  }
  function peers(list){
    const keep=new Set();
    for(const row of list){
      const lookIdx=avatarIndexOf(row.avatarId,row.look);
      if(lookIdx<0||row.mode==='away')continue;
      const target=v(row.x/1000-8,0,row.z/1000-8);
      if(!Number.isFinite(target.x+target.z+row.yaw)||hypot(target.x,target.z)>7.9)continue;
      if(blocked(target,.286))continue;
      // Separate overlapping avatars at the default spawn and care stations.
      const close=q=>dist(walker.position,q)<.66||[...keep].some(id=>dist(visitors.get(id).to,q)<.66);
      if(close(target))for(let j=0;j<12;j++){
        const q=target.clone().addScaledVector(forward(j*TAU/12),.84);
        if(!blocked(q)&&!close(q)){target.copy(q);break}
      }
      let guest=visitors.get(row.id);
      const style=styleOf(row.style);
      if(guest&&(guest.look!==lookIdx||guest.style!==style)){remove(guest.actor);visitors.delete(row.id);guest=null}
      if(!guest){
        const actor=group(scene,target.x,0,target.z);shade(actor,0,0,1.2,.92);
        const marker=ring(actor,paint(0x69f8ff,true),0,.045,0,.49,.034);
        guest={actor,...character(actor,lookIdx,style),style,marker,look:lookIdx,walk:0};visitors.set(row.id,guest)
      }
      keep.add(row.id);guest.to=target;guest.angle=row.yaw/1000;guest.seen=performance.now()
    }
    for(const [id,guest] of visitors)if(!keep.has(id)){remove(guest.actor);visitors.delete(id)}
  }
  function visitFrame(dt,t,still){
    for(const [id,guest] of visitors){
      if(performance.now()-guest.seen>12000){remove(guest.actor);visitors.delete(id);continue}
      const {actor,to,legs,arms,coat}=guest,p=actor.position;
      const d=dist(p,to),next=p.clone().lerp(to,Math.min(1,dt*6.2,4.7*dt/Math.max(.001,d)));
      if(d>4||blocked(next,.284))p.copy(to);else p.copy(next);
      const moving=d>.045&&!still;
      actor.rotation.y=turn(actor.rotation.y,moving?bearing(p,to):guest.angle,Math.min(1,dt*10));
      if(moving)guest.walk+=dt*12;
      guest.marker.position.y=ground(p)+.029;
      coat.position.y=ground(p)+(moving?.046*abs(sin(guest.walk)):.014*sin(t*3));
      legs.forEach((leg,i)=>{
        const s=i===0?1:-1;
        const a=leg.rotation.x=lerp(leg.rotation.x,moving?s*sin(guest.walk)*.66:0,Math.min(1,dt*10));
        arms[i].rotation.x=-a*.74;
        const foot=actor.localToWorld(v(s*-.139,0,.047*cos(a)-.353*sin(a)));
        const bottom=.125-.353*(cos(a)-1)-.047*sin(a)-hypot(.129*cos(a),.181*sin(a));
        leg.position.y=.478+ground(foot)-bottom+(moving?.089*max(0,s*cos(guest.walk)):0)
      })
    }
  }
  function trail(index){
    const spot=landmarks[index];
    if(!spot)return false;
    route=[];move(spot);
    if(!route.length||dist(route.at(-1),spot)>1.29){route=[];cursor.visible=false;return false}
    cameraMode='trail';zoom=1.48;pitch=index===2?.94:.49;yaw=[-.89,1.97,.17][index];
    return true
  }
  const here=()=>({x:walker.position.x,z:walker.position.z,moving:!!(route.length||keys.size)});

  let arrival=null;
  function greet(start){
    if(!start){
      if(arrival)walker.position.copy(arrival.end);
      coat.rotation.z=0;arrival=null;route=[];cursor.visible=false;
      walker.rotation.y=-1.986;control('home');control('intro');return
    }
    const end=walker.position.clone();
    arrival={end,start:time};
    cameraMode='arrival';intro=false;pitch=.43;yaw=-.63;
    const from=nearest({x:4.72,z:4.4});
    if(from&&clear(from,end)){
      walker.position.set(from.x,0,from.z);walker.rotation.y=bearing(walker.position,end);
      walkTo(end);cursor.visible=false
    }
    updateCamera(1)
  }
  function salute(k){
    const s=time-arrival.start;
    const wave=ease((s-1)/.44)*(1-ease((s-2.48)/.48));
    if(!route.length)walker.rotation.y=turn(walker.rotation.y,-.68,k*wave);
    arms[1].rotation.z=wave*(1.78+.23*sin(s*11));
    arms[1].rotation.x=.15*wave;
    arms[1].scale.y=1+.37*wave;
    arms[1].children.at(-1).scale.y=.101/arms[1].scale.y;
    coat.rotation.z=.073*sin(s*5)*wave;
    const friend=people.get(selected);
    if(friend)hearts.forEach((q,i)=>{
      const u=clamp((s-1.44-i*.28)/1.12,0,1);
      q.visible=u>0&&u<1;
      q.scale.setScalar(1.29*sin(Math.PI*u));
      q.position.copy(friend.head.getWorldPosition(v())).add(v(.08+i*.18,.37+u*.82,.15));
      q.rotation.set(-pitch,yaw,0,'YXZ')
    })
  }
  const greeted=()=>arrival&&time-arrival.start>=3.42;
  const dots=()=>[...people.values()].map(p=>p.actor.position);
  function frame(dt) {
    const still=reduced.matches;
    time+=dt;
    const t=still?.68:time, k=still?1:1-Math.exp(-dt*6);
    if(rally&&time-rally.start>=finish){rally=null;activity=null;if(!still&&cameraMode==='pet'){cameraMode='home';zoom=min(zoom,.92)}}
    if(!rally&&activity&&time-activity.start>activity.duration)activity=null;
    const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));
    let dx=pressed('d','arrowright')-pressed('a','arrowleft'),dz=pressed('s','arrowdown')-pressed('w','arrowup');
    let x=cos(yaw)*dx+sin(yaw)*dz,z=-sin(yaw)*dx+cos(yaw)*dz;
    const p=walker.position;
    if(route.length){
      x=route[0].x-p.x;z=route[0].z-p.z;
      if(hypot(x,z)<.083){route.shift();if(!route.length)cursor.visible=false}
    }
    const len=hypot(x,z),step=min(3.9*dt,len);
    if(len>.018){
      const next={x:p.x+x*step/len,z:p.z+z*step/len};
      if(!blocked(next))p.set(next.x,0,next.z);
      else if(!blocked({x:next.x,z:p.z}))p.x=next.x;
      else if(!blocked({x:p.x,z:next.z}))p.z=next.z;
      else {route=[];cursor.visible=false}
      walker.rotation.y=turn(walker.rotation.y,Math.atan2(x,z),k*1.4);
      walk+=dt*12
    }else if(people.has(selected)){
      const a=people.get(selected).actor.position;
      walker.rotation.y=turn(walker.rotation.y,Math.atan2(a.x-p.x,a.z-p.z),k)
    }
    meetFrame(k);
    if(pickup&&!returning&&(!route.length||time>pickup.until)){
      const request=pickup;pickup=null;
      route=[];cursor.visible=false;
      if(dist(p,request.stand)<.1)request.ready();
      else request.fail()
    }
    legs.forEach((leg,i)=>{
      const s=i===0?1:-1;
      leg.rotation.x=lerp(leg.rotation.x,len>.01?s*sin(walk)*.66:0,k);
      const arm=arms[i];
      arm.rotation.set(-leg.rotation.x*.74,0,0);
      arm.scale.y=1;arm.children[arm.children.length-1].scale.y=.101
    });
    coat.position.y=ground(walker.position)+.018*sin(t*3)+(len>.01?.051*abs(sin(walk)):0);
    if(rally&&!still)throwPose(time-rally.start);
    legs.forEach((leg,i)=>{
      const s=i===0?1:-1;
      const a=leg.rotation.x,foot=walker.localToWorld(v(s*-.139,0,.047*cos(a)-.353*sin(a)));
      const bottom=.125-.353*(cos(a)-1)-.047*sin(a)-hypot(.129*cos(a),.181*sin(a));
      leg.position.y=.478+ground(foot)-bottom+.089*max(0,s*cos(walk))*min(1,len*7);
    });
    cursor.scale.setScalar(.28+.055*sin(t*5));
    waves.forEach((o,i)=>{o.scale.setScalar((8.89+i*.35+.105*sin(t*1.76+i))/ (8.8+i*.4));o.position.y=-.85+.026*cos(t*1.76+i)});
    glints.forEach((g,i)=>{g.scale.setScalar(max(.001,sin(t*2.27+i*3.72))**3);g.rotation.y=yaw});
    buoys.forEach((b,i)=>{b.position.y=-.8+.07*sin(t*2+i);b.rotation.z=.132*cos(t*2+i)});
    lilies.forEach((l,i)=>{l.position.y=.212+.015*sin(t*2+i);l.rotation.y=.28*sin(t+i)});
    clouds.forEach((c,i)=>{const u=(i/3+t*.23)%1;c.position.y=3.84+u*1.54;c.position.x=-3.31+.94*u*u;c.scale.setScalar(.25*sin(u*Math.PI))});
    spray.visible=false;
    let current;
    for(const q of hearts)q.visible=false;
    const now=clock(),update=now>=nextMood||now<nextMood-500;
    if(update)nextMood=now+500;
    for(let pet of people.values()){
      const {actor,body,head,cat,stage,tempo,eyes,tail,paws,shadow,ripple}=pet;
      if(update||!pet.mood)pet.mood=Pati.rhythm(pet.farm,pet.slot,now);
      const mood=pet.mood,asleep=mood.sleeping&&now<mood.end;
      const active=pet.id===selected,action=activity?.id===pet.id?activity.type:'';
      const cycle=t*tempo*(pet.life===4?.89:pet.life===1?1.06:1)+pet.offset;
      const progress=action?clamp((time-activity.start)/(rally?finish:activity.duration),0,1):0;
      // The persisted deadline survives focus changes, idle tabs and simultaneous naps.
      const playing=action==='play',sleep=asleep||(!action&&pet.drowse>.005),wash=action==='wash',feed=action==='feed';
      const plan=action&&activity.touch;
      const reach=plan?ease(progress/.205)*(1-ease((progress-.785)/.215)):0;
      const phase=still?0:TAU*progress*(wash?3.59:2.78);
      if(pet.drowse==null)pet.drowse=asleep?1:0;
      pet.drowse=lerp(pet.drowse,asleep?1:0,still?1:k*.56);
      const rest=sleep?pet.drowse:0,breath=still?0:sin(cycle*2.1);
      const idle=!sleep&&!action,wan=idle?max(mood.love,mood.play):0;
      pet.frown=lerp(pet.frown||0,wan,k*.72);
      pet.grime=lerp(pet.grime??mood.dirt,mood.dirt,still?1:wash&&progress<.38?0:k*.63);
      pet.spots.forEach(({spot,r})=>{
        const size=pet.grime*r;
        spot.visible=size>.002;spot.scale.set(size,size*.7,.017*pet.grime)
      });
      pet.brows.forEach((brow,i)=>{
        const side=i?1:-1;
        brow.visible=pet.frown>.025;
        brow.scale.setScalar(Math.sqrt(pet.frown));
        brow.rotation.z=side*(.36+.09*sin(cycle*2.5));
        brow.position.y=.219+.02*cos(cycle*2.5)
      });
      const wish=asleep?'rest':idle&&mood.wishes.length?mood.wishes[(still?0:Math.floor(now/4000))%mood.wishes.length]:null;
      const bubble=pet.bubble;
      bubble.visible=!!wish&&(!arrival||asleep);
      if(bubble.visible){
        bubble.material=thought(wish);
        const side=pet.slot%2?-1:1,theta=yaw-actor.rotation.y;
        bubble.rotation.y=theta;bubble.rotation.x=-pitch;
        bubble.position.set(side*.74*cos(theta),pet.label.position.y-(cat?.46:.34)+.07*sin(2.8*cycle),-side*.74*sin(theta));
        bubble.scale.setScalar((asleep?.58:.76)*(still?1:.94+.06*cos(3*cycle)))
      }
      if(plan&&!cat){
        const swim=ease((time-plan.begin)/plan.travel);
        actor.position.lerpVectors(plan.from,plan.to,swim)
      }
      let moving=false,angle=yaw,base=.214,fit=0;
      if(cat){
        const u=(cycle*.61) % TAU,fast=!sleep&&u<2.43&&(!active||cameraMode==='home')&&!action&&!preview&&!pickup;
        if(fast&&!still) {
          const xx=pet.home.x+.93*cos(cycle*.89),zz=pet.home.z+.89*sin(cycle*.89);
          const stride=min(k*.48,1.32*dt/max(.001,hypot(xx-actor.position.x,zz-actor.position.z)));
          const q={x:lerp(actor.position.x,xx,stride),z:lerp(actor.position.z,zz,stride)};
          if(!blocked(q,.52)&&!atFence(q,.67)&&![...people.values()].some(o=>o!==pet&&dist(q,o.actor.position)<1.86)&&dist(q,restSpot)>.87){
            angle=Math.atan2(q.x-actor.position.x,q.z-actor.position.z);actor.position.x=q.x;actor.position.z=q.z;moving=true
          }
        }
        base=0;tail.rotation.z=.35*sin(cycle*2.5);
        tail.rotation.x=.22*cos(cycle*2.3)+(playing?.38:0);

      } else {
        const u=t*(.39-stage*.025)+([0,4.18,2.09][pet.poolSlot]??pet.offset);
        const swimming=!sleep&&!action&&!activity?.touch&&!still&&!preview&&!pickup&&(!active||cameraMode==='home')&&time>6;
        if(swimming){
          const r=1.54;
          const xx=center.x+r*sin(u),zz=center.z+r*cos(u);
          const nextSwim={x:lerp(actor.position.x,xx,k*.164),z:lerp(actor.position.z,zz,k*.164)};
          if(![...people.values()].some(other=>other!==pet&&!other.cat&&dist(nextSwim,other.actor.position)<min(1.55,dist(actor.position,other.actor.position)))){
            angle=Math.atan2(xx-actor.position.x,zz-actor.position.z);
            actor.position.x=lerp(actor.position.x,xx,k*.164);actor.position.z=lerp(actor.position.z,zz,k*.164);moving=true
          }
        }
        if(active)angle=yaw+.165*sin(cycle*1.23);
        if(plan&&time-plan.begin<plan.travel&&!still)moving=true;
        tail.rotation.y=lerp(tail.rotation.y,active?-1.24:.38*sin(cycle*2),k);
        base=.172+.017*sin(cycle*2.56);fit=moving?-.081:0;
        tail.rotation.x=.043+.132*sin(cycle*(3.41-stage*.22))+stage*.067;
        paws.forEach((fin,i)=>{fin.rotation.z=(i?1:-1)*.27*sin(cycle*(moving?5:2));fin.rotation.y=.37*cos(cycle*4)});
      }
      if(sleep)angle=action==='rest'&&progress<.31?yaw-.31:actor.rotation.y;
      if(plan)angle=plan.facing;
      if(active)current=pet;
      actor.position.y=base;actor.rotation.y=turn(actor.rotation.y,angle,plan?1-(1-k)**2:k*.7);
      ripple.visible=!cat;ripple.scale.setScalar(.759+((cycle*.58)%1)*.315);
      body.scale.y=pet.size*(1-rest*((cat?.18:.032)-.015*breath));
      body.position.y=(still?0:.014*sin(cycle*2.9))+(sleep?-(cat?.029:.059)*rest:fit);
      body.rotation.x=(sleep?(cat?.057:.13)*rest:0)+(moving&&!cat?.134+stage*.042:0);
      body.rotation.z=wash?sin(phase)*.057*reach:0;
      const baseHead=pet.headY??((cat?1.04:.795)+stage*.12);
      head.position.y=baseHead-(baseHead-clamp((cat?.863:.773)/pet.size,.76,baseHead))*reach
        -rest*((cat?.246:.126)+stage*.059-.016*breath);
      head.rotation.z=.081*sin(cycle*1.79)+rest*(cat?.287:.39);
      head.rotation.x=-.166-.048*cos(cycle*2)-.19*(pitch-.562)+rest*(cat?.29:.164);
      head.rotation.y=(cat?.218:.112)*sin(cycle*1.31);
      if(idle){
        const rumble=mood.hunger*max(0,cos(cycle*1.52))**4;
        head.rotation.x+=.19*rumble+.07*wan;
        head.position.y-=.067*rumble+.044*wan;
        head.rotation.z+=.081*rumble*sin(cycle*14);
        tail.rotation.x+=.14*mood.play*sin(cycle*5)
      }
      if(reach){
        head.rotation.y=lerp(head.rotation.y,plan.side*.106,reach);
        head.rotation.z=lerp(head.rotation.z,-plan.side*(.114+.074*sin(phase)),reach);
        head.rotation.x+=reach*(.061*cos(phase)-.046)
      }
      if(rest){
        // Leave a slow breathing motion and let the ears, tail and flippers settle.
        head.rotation.z-=.071*sin(cycle*1.79)*rest;
        head.rotation.x+=.043*cos(cycle*2)*rest;
        if(!cat)paws.forEach(fin=>{fin.rotation.y*=1-.92*rest;fin.rotation.z*=1-.94*rest});
        head.rotation.y=lerp(head.rotation.y,cat?.39:-.204,rest);
        if(cat){
          tail.rotation.x=lerp(tail.rotation.x,-.88,rest);
          tail.rotation.z=lerp(tail.rotation.z,-.52,rest)
        }else tail.rotation.x*=1-.82*rest
      }
      if(pet.kind){
        const bird=pet.kind==='flamingo',big=pet.kind==='squirrel'||pet.kind==='fox';
        pet.ears.forEach((ear,j)=>{
          const side=j?1:-1,bunny=pet.kind==='rabbit',dog=pet.kind==='dog';
          ear.rotation.z=-side*((bunny?.225:dog?-.17:.34)+.067*sin(cycle*3+j)+rest*(bunny?.68:.021));
          ear.rotation.x=(bunny?-.16:0)+.16*reach+.13*(moving?sin(cycle*8):cos(cycle*2))-.19*rest
        });
        if(bird){head.position.y=max(1.251,head.position.y-.255*rest);pet.neck.scale.y=(head.position.y-pet.neck.position.y)/1.108}
        if(big)tail.rotation.z=-.19+.25*sin(cycle*2.5);
        if(pet.kind==='otter'||pet.kind==='beaver'||bird)tail.rotation.x=clamp(tail.rotation.x,-.09,.18);
        if(pet.kind==='raccoon'){tail.rotation.x=clamp(tail.rotation.x,-.16,.30);tail.rotation.y=.20*sin(cycle*2.6)}
        if(pet.kind==='dog')tail.rotation.y=(reach?.8:.46)*sin(cycle*(reach?12:5))
      }
      if(feed)serve(pet.mouth,activity.food||'fish');
      eat(pet,feed?progress:0,still);
      let pose;
      if(playing&&!still){
        const elapsed=time-rally.start;
        if(!rally.sampled&&elapsed>=.5){
          for(const hit of rally.strikes)for(const [key,offset] of [['arrival',-beat],['departure',beat]]){
            const sample=playPose(pet,hit.at+offset);
            if(cat){
              const y=body.position.y;
              stepCat(pet,0,false,sample);
              body.position.y=y
            }
            hit[key]=contact(pet,hit.side)
          }
          rally.sampled=true
        }
        pose=playPose(pet,elapsed)
      }
      if(cat)stepCat(pet,dt,moving,pose);
      else {shadow.position.y=.195-actor.position.y;ripple.position.y=.198-actor.position.y}
      if(reach)stroke(pet,plan,phase,reach);
      if(wash&&plan)rinse(pet.face,plan.side,progress,still);
      const eyesClosed=rest>.43||reach>.69||(!still&&cycle%4.79<.144);
      eyes.forEach(eye=>eye.scale.y=eyesClosed?.113:1-.15*pet.frown);
      if(action==='pet'&&reach){
        const h=head.getWorldPosition(v());
        hearts.forEach((q,i)=>{
          const u=clamp((progress-.15)*1.76-.19*i,0,1);
          q.visible=true;
          q.scale.setScalar(still?.86:1.29*sin(Math.PI*u));
          const r=(plan?-plan.side:1)*(.77+(still?.13*i:.15*sin(u*TAU+i)));
          q.position.set(h.x+r*cos(yaw),h.y+.22+(still?.3*i:u*1.12),h.z-r*sin(yaw));
          q.rotation.y=yaw;q.rotation.x=-pitch
        })
      }
    }
    if(arrival)salute(k);visitFrame(dt,t,still);glimmer.scale.setScalar(.15+.03*sin(t*3));
    ballFrame();updateCamera(k);renderer.render(scene,camera);
    return current&&!rally&&!activity?project(current.label):null
  }
  function dispose() {
    remove(scene);geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());maps.forEach(m=>m.dispose());
    sun.shadow.dispose();renderer.dispose()
  }
  return {greet,greeted,peers,presence,trail,here,dots,sync,frame,dispose,pick,move,focus,act,control,resize,place,fetchBall,nearBall,outfit,gallery,portrait}
}

const pictograms={
  map:'<path fill="#b0e8c8" d="M3 8L12 4L20 8L29 4V24L20 28L12 24L3 28ZM12 4V24M20 8V28"/><circle fill="#ffe784" cx="16" cy="14" r="4"/>',
  gift:'<path fill="#ffacac" d="M5 13H27V28H5Z"/><path fill="#ffe18b" d="M3 10H29V16H3ZM14 10H18V28H14Z"/><path d="M16 10C3 10 7 -3 16 10C25 -3 29 10 16 10Z"/>',
  avatar:'<path d="M4 28C4 16 28 16 28 28Z" fill="#69c4ff"/><circle cx="16" cy="12" r="8" fill="#ffe1be"/><path d="M6 11C7 0 24 0 26 11H6Z" fill="#ffcd52"/><path d="M3 11H29M13 14V15M19 14V15"/>',
  feed:'<path d="M5 15C10 5 22 6 26 15C22 25 10 25 5 15Z" fill="#67ccff"/><path d="M24 15L30 9V22Z" fill="#41a2ee"/><path d="M15 8L19 4L22 10M15 23L19 27L22 21" fill="#3291d7"/><circle cx="11.5" cy="14" r="1.1" fill="currentColor"/><path d="M16 11Q19 15 16 19"/>',
  wash:'<circle cx="13" cy="19" r="9" fill="#83dcff"/><circle cx="24" cy="10" r="5.5" fill="#cff7ff"/><circle cx="24" cy="24" r="3.8" fill="#5fbcff"/><path d="M8 18Q8 15 11 14M23 8L22 9" stroke="white" stroke-width="2.6"/><path d="M9 3V8M6.5 5.5H11.5"/>',
  play:'<circle cx="16" cy="16" r="12.7" fill="#fff9e7"/><path d="M7 7Q19 4 19 16Q14 26 5 22Q0 14 7 7" fill="#ff856b"/><path d="M19 16Q21 8 27 10Q31 19 25 25Q21 24 19 16" fill="#65baff"/><path d="M19 16Q20 24 17 29Q11 29 7 25Q13 26 19 16" fill="#ffc645"/><circle cx="18" cy="15" r="3" fill="white"/>',
  rest:'<path d="M15 4C12 14 17 21 28 19A12.7 12.7 0 1 1 15 4Z" fill="#ffcf54"/><path d="M20 7H27L20 14H27"/>',
  pet:'<path d="M16 27C-9 12 10-2 16 10C23-2 41 12 16 27Z" fill="#ff8292"/><path d="M7 13Q7 10 10 10" stroke="white"/>',
  coins:'<circle cx="16" cy="16" r="14" fill="#ffda68" stroke="#bd7215"/><g fill="#a7531b" stroke="none"><ellipse cx="16" cy="20" rx="7" ry="5"/><circle cx="9" cy="14" r="2.4"/><circle cx="14" cy="10" r="2.5"/><circle cx="20" cy="10" r="2.5"/><circle cx="24" cy="15" r="2.4"/></g>',
  tasks:'<rect x="5" y="6" width="22" height="23" rx="4" fill="#a2ddff"/><rect x="8" y="9" width="16" height="17" rx="2" fill="#fffdf2" stroke="none"/><rect x="11" y="3" width="10" height="7" rx="2" fill="#ffc453"/><path d="M11 18L15 21L22 14" stroke="#097c74" stroke-width="3"/>',
  shop:'<path d="M6 13H26V28H6Z" fill="#fff1c3"/><path d="M13 28V19H19V28" fill="#66a8fb"/><path d="M4 11L7 5H25L28 11V14Q24 18 20 14Q16 18 12 14Q8 18 4 14Z" fill="#ff8271"/><path d="M12 12L13 6H19L20 12V14Q16 18 12 14Z" fill="#fff9dc"/>',
  friends:'<path d="M5 18Q3 6 6 4L12 9Q16 7 20 9L26 4Q29 6 27 18C32 31 0 31 5 18Z" fill="#ffbc70"/><path d="M11 16V17M21 16V17M14 20Q16 23 18 20"/>',
  seal:'<ellipse cx="16" cy="17" rx="13" ry="11" fill="#ffffff"/><path d="M10 16V17M22 16V17M14 21Q16 23 18 21M5 20L9 19M27 20L23 19M15 19H17"/>',
  home:'<path d="M5 15V28H27V15" fill="#fff0d3"/><path d="M2 15L16 3L30 15Z" fill="#6daef4"/><path d="M12 28V18H20V28" fill="#2688d5"/>',
  close:'<path d="M9 9L23 23M9 23L23 9"/>', help:'<path d="M10 11A6 6 0 1 1 19 16Q16 17 16 20M16 25V26" stroke-width="3"/>',
  camera:'<path d="M4 10H10L12 6H20L22 10H28V26H4Z" fill="#c9efff"/><circle cx="16" cy="17" r="5.5" fill="#fff"/>',
  plus:'<path d="M8 16H24M16 8V24"/>', minus:'<path d="M8 16H24"/>',
  turn:'<path d="M8 8C18 0 30 10 27 20Q25 28 16 28Q5 28 4 17M3 4V12H11"/>',
  tree:'<path d="M16 18V29" stroke="#b87946" stroke-width="4"/><path d="M10 23C0 23 2 10 8 11C8 0 24 0 24 11C32 10 32 25 19 23Z" fill="#7ed786"/>',
  pool:'<ellipse cx="16" cy="17" rx="14" ry="9" fill="#5ed8ff"/><path d="M8 18Q12 15 16 18Q20 21 24 18" stroke="white"/>',
  path:'<rect x="4" y="18" rx="4" width="17" height="9" fill="#f8cb89"/><rect x="11" y="6" width="17" rx="4" height="9" fill="#ffe5ae"/>',
  bow:'<path d="M16 16Q-1-4 5 25Q8 29 16 16Q32 36 27 8Q24 4 16 16" fill="#ff7a84"/><circle cx="16" cy="16" r="4" fill="#ffd06e"/>',
  hat:'<path d="M6 21L10 8Q16 4 22 8L26 21" fill="#73ceff"/><rect x="2" y="19" width="28" height="6" rx="3" fill="#2e93e3"/>',
  scarf:'<path d="M6 7L25 9V17H18L23 26L15 28L11 17H6Z" fill="#63beff"/>',
  check:'<path d="M6 16L13 23L26 9" stroke-width="3"/>'
};
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+pictograms[key==='toy'?'play':key]+'</svg>'}
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function button(action,label,key,cls='',attrs='') {
  const [text,title=text]=label.split('|');
  return '<button type="button" data-do="'+action+'" class="'+cls+'" aria-label="'+escapeText(title)+'" title="'+escapeText(title)+'" '+attrs+'>'+(key?icon(key):'')+(text?'<span>'+escapeText(text)+'</span>':'')+'</button>'
}

const careTitles={feed:'Besle',wash:'Yıka',play:'Top oyna',pet:'Sev',rest:'Dinlendir'};
const needs={hunger:'Tokluk',happiness:'Neşe',cleanliness:'Temizlik',energy:'Enerji'};
const goods={tree:['Çiçekli ağaç',12],pool:['Süs havuzu',24],toy:['Plaj topu',6],path:['Taş yol',3],bow:['Mercan fiyonk',9],hat:['Denizci şapkası',14],scarf:['Mavi atkı',10]};
const plans=['tree','pool','toy','path'],wear=['bow','hat','scarf'];
const species=a=>newcomers[a.species]?.[0].toLocaleLowerCase('tr-TR')||(a.species==='seal'?'fok':'kedi');
const speciesIcon=a=>a.species==='seal'?'seal':'friends';
const animalIntro=a=>ages[age(a)]+' '+species(a);
function mission(state) {
  const p=state.tasks.progress;
  const first=[['feed',p.feeds,'Balık ver'],['wash',p.cleans,'Köpüklerle yıka'],['play',p.plays,'Top oyna']];
  const cat=state.animals.some(a=>a.species==='cat'), seals=state.animals.filter(a=>a.species==='seal').length;
  const target=seals*10;
  if(state.animals.length>=15)return {title:'Ada dostları',steps:[],ready:false};
  if(!cat)return {species:'cat',title:'Minik bir kedi',steps:first,ready:first.every(s=>s[1]>0),hint:first.find(s=>!s[1])?.[0]};
  if(seals<3)return {species:'seal',title:'Kıyıda yeni bir fok',steps:[['pet',p.totalCareActions>=target,'Toplam '+target+' bakım yap ('+min(p.totalCareActions,target)+'/'+target+')']],ready:p.totalCareActions>=target};
  return {title:'Birlikte büyüyoruz',steps:[],ready:false}
}
let teardown=()=>{},renameFarm=()=>{};
function mount(holder,{code,name,owner=false,cloud=false,session=null,snapshot=null,homeCode=null,onNavigate=null}){
  teardown();
  const api=window.BakicilikState;
  const abort=new AbortController(),signal=abort.signal;
  const on=(el,key,fn,opts={})=>el.addEventListener(key,fn,{...opts,signal});
  let view,state,selected,raf,timer,last=0,playing=false,busy=false,placing=null,showTutorial=false;
  // A cosmetic preference in this browser. Never changes a farm save or its version.
  // Resolve stable avatarId first (falling back to numeric index and player-level choice across visits).
  const outfitKey='bakicilik.avatar.v1.'+code;
  const outfitIdKey='bakicilik.avatarId.v1.'+code;
  const selfOutfitKey='bakicilik.avatar.v1.self';
  const selfOutfitIdKey='bakicilik.avatarId.v1.self';
  const closetKey=id=>'bakicilik.clothes.v1.'+avatarIds[id];
  function savedStyle(id){try{return styleOf(Number(localStorage.getItem(closetKey(id))))}catch{return 0}}
  let chosen=0,spin=0,worn=0;
  let costume=selectableAvatars[0],draft=costume,needsAvatarChoice=false;
  try{
    const storedId=localStorage.getItem(outfitIdKey)||localStorage.getItem(selfOutfitIdKey);
    const storedNum=localStorage.getItem(outfitKey)??localStorage.getItem(selfOutfitKey);
    const resolved=avatarIndexOf(storedId,typeof storedNum==='string'&&/^\d+$/.test(storedNum)?Number(storedNum):-1);
    if(selectableAvatars.includes(resolved))costume=resolved;
    else if(storedId||storedNum!==null)needsAvatarChoice=true;
  }catch{}
  const root=document.createElement('dialog');
  root.className='bk';root.setAttribute('aria-label','Bakıcılık · '+name);
  const openButton=document.createElement('button');
  openButton.className='bk-entry';openButton.textContent='Adaya dön';
  holder.replaceChildren(openButton,root);
  renameFarm=next=>{name=next;if(get('.bk-top b'))get('.bk-top b').textContent=next;root.setAttribute('aria-label','Bakıcılık · '+next)};
  let entering=false,firstChoice=false,destination=-1,others=[],inbox=0,draftMail=null,sending=false;
  let lastSeenCareRev=session?.lastCare?.revision||0;
  function enter(){
    firstChoice=false;
    if(reduced.matches){finishEntry();return}
    entering=true;view.greet(true);
    get('.bk-deck').inert=true;root.classList.add('bk-arrival');
    get('.bk-skip').hidden=false;get('.bk-skip button').focus()
  }
  function finishEntry(){
    entering=false;view.greet(false);root.classList.remove('bk-arrival');
    get('.bk-skip').hidden=true;nameForm('welcome')
  }
  const stampKey='bakicilik.trails.v1.'+code+'.';
  function collected(i){try{return localStorage.getItem(stampKey+i)==='1'}catch{return false}}
  function explore(){
    if(destination<0)return;
    const pos=view.here();if(pos.moving)return;
    const spot=landmarks[destination];
    if(dist(spot,pos)<1.35){
      try{localStorage.setItem(stampKey+destination,'1')}catch{}
      notify(spot.stamp+' · '+spot.hint,5200)
    }
    destination=-1
  }
  const modes={island:'adada',kitchen:'mutfakta',play:'oyunda',away:'uzakta'};
  const peerLabel=p=>{const i=avatarIndexOf(p.avatarId,p.look);return (i>=0?avatarNames[i]:'Misafir')+' '+(modes[p.mode]||'adada')};
  function island(){
    const dot=(p,color,r=4)=>'<circle cx="'+(100+10*p.x)+'" cy="'+(91+10*p.z)+'" r="'+r+'" fill="'+color+'" stroke="white" stroke-width="2"/>';
    const map='<svg class="bk-atlas" viewBox="0 0 200 182" role="img" aria-label="Sen mavi, dostların pembe, diğer oyuncular mor">'+
      '<circle cx="100" cy="91" r="82" fill="#a2db91" stroke="#ffe7ad" stroke-width="8"/><circle cx="96" cy="87" r="28" fill="#63cfff" stroke="#eff5ed" stroke-width="4"/>'+
      landmarks.map((p,i)=>dot(p,'#166453',10)+'<text text-anchor="middle" x="'+(100+p.x*10)+'" y="'+(95+p.z*10)+'" fill="white" font-size="12">'+(i+1)+'</text>').join('')+
      view.dots().map(p=>dot(p,'#e43d67',5)).join('')+others.map(p=>dot({x:p.x/1000-8,z:p.z/1000-8},'#8736a6',6)).join('')+dot(view.here(),'#1647cd',7)+'</svg>';
    const list=landmarks.map((p,i)=>button('trail-'+i,(i+1)+' · '+p.name+(collected(i)?' ✓':''),p.icon)).join('');
    let social='';
    if(session&&code.length===20){
      social+='<small class="bk-company"></small>';
      if(mayCare())social+=button('letters','Hediye kutusu'+(inbox?' · '+inbox:''),'gift','primary');
      if(!owner&&!session.canCare){
        social+=session.memberStatus==='pending'
          ?'<small>Bakım izni isteğin gönderildi · Sahip onayı bekleniyor.</small>'
          :button('reqcare','Bakım izni iste','pet','primary');
      }
      if(owner&&session.members?.length){
        social+='<div class="bk-stack">'+session.members.map(m=>
          m.status==='approved'
            ?button('revoke-'+m.actor,'Onaylı misafir #'+m.actor.slice(0,6)+' · İzni kaldır','close')
            :button('approve-'+m.actor,'Bakım isteği #'+m.actor.slice(0,6)+' · Onayla','check','primary')
        ).join('')+'</div>';
      }
      social+='<small>'+(mayCare()?'Onaylı birlikte bakım etkin. Konumun, karakterin ve bakımlar canlı eşleşir.':'Ziyaret modundasın. Konumun ve karakterin paylaşılır; bakım için sahip onayı veya ayrı davet gerekir.')+'</small>';
    }
    let nav='';
    if(homeCode&&onNavigate)nav+=button('gohome','Kendi çiftliğime dön','home','primary');
    if(onNavigate){
      nav+='<form data-kind="visit-code"><label for="bk-visit-code">Başka bir çiftliği kodla ziyaret et</label><div class="bk-input"><input id="bk-visit-code" maxlength="128" placeholder="Paylaşım kodu" autocomplete="off" spellcheck="false" required><button>Ziyaret et</button></div></form>';
    }
    panel('Ada haritası',map+'<small>Mavi nokta sensin. Pembe noktalar dostların. Mor noktalar adadaki arkadaşların.</small><div class="bk-stack">'+list+'</div>'+social+nav,'atlas');
    company()
  }
  function company(){
    const node=get('.bk-company');
    if(node)node.textContent=others.length?others.map(peerLabel).join(' · '):'Şimdilik adada yalnızsın.';
    const b=get('.bk-mapbtn');if(!b)return;
    const badgeCount=inbox+(owner?(session?.pendingRequests||0):0);
    b.dataset.count=badgeCount?String(badgeCount):'';
    b.setAttribute('aria-label','Ada haritası'+(badgeCount?' · '+badgeCount+' bildirim':''))
  }
  const gifts={star:'Deniz yıldızı',leaf:'Şans yoncası',shell:'İnci kabuğu'};
  let sampling=false,due=0,epoch=0,unsubRt=null;
  function sample(){
    return view.presence(costume,round?'play':get('.bk-bowl')?'kitchen':'island',worn)
  }
  function leave(){
    epoch++;others=[];inbox=0;draftMail=null;view?.peers([]);
    if(session&&code.length===20){
      if(session.selfActor)session.broadcastRealtime('presence_leave',{id:session.selfActor});
      session.room('leave').catch(()=>{});
    }
  }
  function mergePeerSample(row){
    if(!row||typeof row.id!=='string'||!row.id||row.id===session?.selfActor)return;
    if(row.mode==='away'){
      others=others.filter(p=>p.id!==row.id);
    }else if(avatarIndexOf(row.avatarId,row.look)>=0){
      const next=others.filter(p=>p.id!==row.id);
      next.push(row);
      others=next;
    }
    view?.peers(others);company();
  }
  async function pulse(force=false){
    if(!session||code.length!==20||!playing||!view||signal.aborted||document.hidden||!navigator.onLine||sampling)return;
    if(!force&&performance.now()<due)return;
    sampling=true;
    const at=epoch;
    const snap=sample();
    if(session.selfActor)session.broadcastRealtime('presence_update',{id:session.selfActor,...snap});
    try{
      const prevCanCare=session.canCare,prevPending=session.pendingRequests,prevRev=session.revision;
      const ans=await session.room('presence',snap);
      if(at!==epoch||signal.aborted||!view||!playing)return;
      others=ans.peers.filter(p=>p.mode!=='away'&&avatarIndexOf(p.avatarId,p.look)>=0);
      view.peers(others);
      if(ans.inbox>inbox&&get('.bk-overlay').hidden)notify('Bir hediyen var! Haritadan kutuyu aç.');
      if(owner&&ans.pendingRequests>prevPending&&get('.bk-overlay').hidden)notify('Bir ziyaretçi bakım izni istiyor! Haritadan onaylayabilirsin.',4600);
      inbox=ans.inbox;company();
      if(session.canCare!==prevCanCare){drawHUD();label()}
      if(ans.revision>prevRev)setTimeout(refresh,0);
      due=performance.now()+(view.here().moving?220:others.length?650:1800)
    }catch{
      due=performance.now()+3200;
      if(at===epoch&&!signal.aborted&&view){others=[];view.peers([]);company()}
    }finally{sampling=false}
  }
  async function letters(action='presence',request=null){
    if(!mayCare()||!session||sending||!get('.atlas,.post'))return;
    const at=epoch,overlay=get('.bk-overlay'),heading=get('#bk-heading');
    sending=true;
    const note=get('#bk-note')?.value.trim()||'',kind=get('#bk-gift')?.value||'star';
    if(action==='send'){
      if(draftMail?.note!==note||draftMail?.kind!==kind)draftMail={note,kind,id:crypto.randomUUID()};
      request=draftMail.id
    }
    try{
      const ans=await session.room(action,action==='presence'?{...sample(),mail:true}:action==='send'?{note,kind}:{},request);
      if(at!==epoch||signal.aborted||!playing||!mayCare()||!heading?.isConnected||overlay.hidden)return;
      if(action==='send')draftMail=null;
      inbox=ans.inbox;company();
      const rows=ans.letters.filter(m=>Object.hasOwn(gifts,m.kind)&&/^[a-f0-9-]{36}$/.test(m.id)).map(m=>{
        const locked=!m.mine&&!m.opened;
        return '<article class="bk-letter'+(ans.opened&&m.id===request?' revealed':'')+'">'+icon('gift')+'<div><b>'+gifts[m.kind]+'</b><small>'+
          (m.opened?'Açıldı · '+new Date(m.opened).toLocaleDateString('tr-TR'):m.mine?'Arkadaşını bekliyor':'Sana bir sürpriz var')+'</small>'+
          (locked?'':m.note?'<p dir="auto">'+escapeText(m.note)+'</p>':'')+'</div>'+(locked?button('unwrap-'+m.id,'Aç',null,'primary'):'')+'</article>'
      }).join('');
      panel('Hediye kutusu','<small>Hediye bırakmak ücretsiz. Notunu açıldıktan sonra herkes okuyabilir. Özel bilgi yazma.</small>'+
        '<label for="bk-gift">Adaya bir hediye bırak</label><select id="bk-gift">'+Object.entries(gifts).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select>'+
        '<input id="bk-note" aria-label="Kısa not" placeholder="Kısa not · isteğe bağlı" maxlength="120" autocomplete="off">'+button('send','Hediye bırak','gift','primary')+
        (rows||'<small>Kutuda henüz hediye yok.</small>')+button('letters','Kutuyu yenile','turn'),'post');
      if(action!=='send'){get('#bk-note').value=note;get('#bk-gift').value=kind}
      if(action==='send')notify('Hediyen kutuda!');
      if(ans.opened){get('.revealed')?.scrollIntoView({block:'nearest'});notify('Sürpriz! Hediyeyi birlikte açtınız.')}
    }catch(e){
      if(at===epoch&&!signal.aborted&&playing)notify(e.kind==='full'?e.message:'Kutuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.')
    }finally{sending=false}
  }

  const close=()=>{leave();stopRound();playing=false;cancelAnimationFrame(raf);view?.control('exit');root.close();document.documentElement.classList.remove('bk-active')};
  teardown=()=>{if(signal.aborted)return;abort.abort();unsubRt?.();unsubRt=null;clearTimeout(timer);close();view?.dispose();holder.replaceChildren()};
  const get=s=>root.querySelector(s);
  function failure(message) {
    playing=false;cancelAnimationFrame(raf);view?.dispose();view=null;
    root.innerHTML='<div class="bk-fail"><h2>Adaya ulaşamadık</h2><p>'+escapeText(message)+'</p>'+button('retry','Yeniden dene','turn','primary')+button('exit','Çiftlik kartına dön','home')+'</div>';
    openButton.textContent='Adayı aç';
  }
  function notify(msg,duration=3300) {
    const box=get('.bk-toast');if(!box)return;
    clearTimeout(timer);box.textContent=msg;box.hidden=false;
    timer=setTimeout(()=>box.hidden=true,duration)
  }
  const active=()=>state.animals.find(a=>a.id===selected);
  const mayCare=()=>owner||!!session?.canCare;
  const clock=()=>session?session.now():Date.now();
  growthClock=clock;
  const statusOf=a=>Pati.rhythm(state,state.animals.indexOf(a),clock());
  const wishes={feed:'Acıktı',wash:'Yıkanmak istiyor',play:'Top istiyor',pet:'Sevgi istiyor',rest:'Uykusu var'};
  const remaining=end=>{
    const s=max(0,Math.ceil((end-clock())/1000));
    return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
  };
  const feeling=r=>r.sleeping?'Uyuyor · '+remaining(r.end):r.wishes.map(w=>wishes[w]).join(' · ');
  let lastSecond=-1,wakePrompt=null;
  let agesSeen='';
  function updateNeeds(){
    const key=state.animals.map(age).join();
    if(key!==agesSeen){agesSeen=key;view.sync(state,selected)}
    const a=active(),r=statusOf(a),summary=get('.bk-profile small');
    if(table)updateTable(r.needs.hunger);
    if(!summary)return;
    const wish=r.wishes[(reduced.matches?0:Math.floor(clock()/4000))%r.wishes.length];
    summary.textContent=r.sleeping?feeling(r):(wishes[wish]||animalIntro(a))+' ›';
    const rest=get('[data-do="care-rest"]');
    if(rest){
      const label=r.sleeping?'Uyuyor':r.end>clock()?remaining(r.end):'Dinlendir';
      rest.lastChild.textContent=label;
      rest.title=r.sleeping?feeling(r):r.end>clock()?'Sonraki uykuya '+label:'Dinlendir · '+r.minutes+' dk';
      rest.setAttribute('aria-label',rest.title)
    }
    root.querySelectorAll('.bk-stats meter').forEach((bar,i)=>{
      const val=r.needs[Object.keys(needs)[i]];
      if(bar.value!==val){bar.value=val;bar.previousElementSibling.lastChild.textContent=val}
    })
  }
  function drawHUD(){
    const a=active(),quest=mission(state);
    const stats=Object.entries(needs).map(([key,label])=>'<div><span>'+label+' <b>'+Math.round(a.needs[key])+'</b></span><meter min="0" max="100" aria-label="'+label+'" value="'+a.needs[key]+'"></meter></div>').join('');
    get('.bk-balance').innerHTML=icon('coins')+'<strong>'+state.coins+'</strong><small aria-label="Pati Puanı">PP</small>';
    get('.bk-side').innerHTML=(owner&&quest.species?button('tasks',quest.ready?'Sahiplen':'Görevler','tasks',quest.ready?'ready':''):'')+button('list',owner&&available().length?'Dostlar +':'Dostlar','friends')+(owner?button('club','Kulüp','home')+button('shop','Kulübe','shop'):'')+(homeCode&&onNavigate?button('gohome','Çiftliğim','home'):'');
    get('.bk-tag').textContent=a.name;
    const profile='<button class="bk-profile" data-do="profile" aria-label="Dost kartı">'+icon(speciesIcon(a))+'<span><b>'+escapeText(a.name)+'</b><small>'+animalIntro(a)+' ›</small></span></button>';
    let visitorDock='<div class="bk-visitor">Ziyaretçisin · Adayı canlı gezebilirsin.';
    if(session&&code.length===20){
      visitorDock+=session.memberStatus==='pending'
        ?' <b>Bakım onayı bekleniyor…</b>'
        :' '+button('reqcare','Bakım izni iste','pet','primary');
    }
    visitorDock+='</div>';
    get('.bk-dock').innerHTML='<div class="bk-summary">'+profile+'<div class="bk-stats">'+stats+'</div></div>'+
      (mayCare()?'<div class="bk-care">'+Object.entries(careTitles).map(([key,label])=>button('care-'+key,label,key,quest.hint===key?'suggest':'')).join('')+'</div>':visitorDock);
    view.sync(state,a.id);updateNeeds()
  }
  function panel(title,body,kind=''){
    stopRound();
    get('.bk-toast').hidden=true;
    const overlay=get('.bk-overlay');
    overlay.className='bk-overlay '+kind;
    overlay.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="bk-heading">'+(kind==='welcome'||firstChoice&&kind==='wardrobe'?button('exit','|Çiftlik kartına dön','home','bk-exit'):button('close','|Kapat','close','bk-x'))+'<h2 id="bk-heading">'+escapeText(title)+'</h2>'+body+'</section>';
    overlay.hidden=false;get('.bk-deck').inert=true;view.control('blur');
    const h=get('#bk-heading');h.tabIndex=-1;h.focus({preventScroll:true})
  }
  function dismiss() {
    table=null;stopRound();
    get('.bk-overlay').hidden=true;get('.bk-overlay').replaceChildren();get('.bk-deck').inert=false;
    get('canvas').focus({preventScroll:true})
  }
  function wardrobe(first=false) {
    firstChoice=first;draft=costume;
    const portraits=view.gallery();
    const cards=selectableAvatars.map(i=>'<button type="button" data-do="try-'+i+'" aria-pressed="'+(draft===i)+'"><img width="100" height="100" alt="" src="'+portraits[i]+'"><span>'+avatarNames[i]+'</span></button>').join('');
    chosen=savedStyle(draft);spin=0;
    panel('Karakterini seç','<div class="bk-looks">'+cards+'</div><div class="bk-fitting"><div class="bk-display"><canvas width="480" height="480" aria-label="Kombini döndür" tabindex="0"></canvas><div>'+button('spin-left','‹|Sola döndür')+'<b></b>'+button('spin-right','›|Sağa döndür')+'</div></div><div class="bk-options"></div></div>'+button('dress',first?'Adaya başla':'Seçimi kaydet',null,'primary'),'wardrobe');
    const c=get('.bk-display canvas');
    let grab,frame;
    c.onpointerdown=e=>{grab={x:e.clientX,angle:spin};c.setPointerCapture(e.pointerId)};
    c.onpointermove=e=>{
      if(!grab)return;
      spin=grab.angle+(e.clientX-grab.x)*.021;
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(c.isConnected)showLook()})
    };
    c.onlostpointercapture=()=>{grab=null};
    c.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();spin+=e.key==='ArrowLeft'?-.44:.44;showLook()}};
    refreshLook()
  }
  function showLook(){
    const target=get('.bk-display canvas');
    if(target)view.portrait(target,draft,chosen,spin)
  }
  function refreshLook(){
    root.querySelectorAll('.bk-looks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.do==='try-'+draft));
    get('.bk-display b').textContent=avatarNames[draft];
    const keeper=document.activeElement?.dataset.do,options=get('.bk-options');
    options.innerHTML=[['İlk hâli'],...wardrobeSets[draft]].map(([label],i)=>button('style-'+i,label,null,'','aria-pressed="'+(i===chosen)+'"')).join('');
    if(keeper?.startsWith('style-'))get('[data-do="'+keeper+'"]')?.focus({preventScroll:true});
    showLook()
  }
  function nameForm(type='rename'){
    const intro=type==='welcome',fresh=newcomers[type],adding=!!fresh||type==='cat'||type==='seal';
    const title=fresh?fresh[0]+' ile tanış':intro?'Minik fokun seni bekliyor':adding?(type==='cat'?'Bir pati sesi duydun!':'Kıyıda bir yavru var!'):'Yeni adı ne olsun?';
    const explanation=fresh?'Yeni dostuna ad ver. Sonra en sevdiği yemeği kalp işaretinden bulabilirsin.':intro?'Ona bir isim ver. İlk yemeğini birlikte seçelim.':adding?(type==='cat'?'Sepete saklanan yavru kedi, topunu görünce yanına sokuldu. Ona bir yuva ver.':'Kıyıya gelen minik foku ailene kat.'):'Adını daha sonra da değiştirebilirsin.';
    const value=fresh?fresh[1]:adding?(type==='cat'?'Tarçın':state.animals.length===2?'Köpük':'Misket'):active().name;
    panel(title,'<p>'+explanation+'</p><form data-kind="'+type+'"><label for="bk-name">Dostunun adı</label><div class="bk-input"><input id="bk-name" value="'+escapeText(value)+'" maxlength="18" required autocomplete="off" spellcheck="false"><button class="primary">'+(intro?'Tanışalım':adding?'Sahiplen':'Kaydet')+'</button></div></form>',intro?'welcome':'')
  }
  function choose(id) {
    selected=id;dismiss();drawHUD();view.focus(id)
  }
  const miniNames={rings:'Fok Halkası',wool:'Yün Çekme',light:'Saklambaç Feneri'};
  function clubhouse(){
    const progress=state.tasks.progress,completed=state.tasks.completed;
    const badges=[progress.totalCareActions&&'İlk Bağ',progress.cleans>=3&&'Köpük Ustası',state.decorations.length>=5&&'Ada Ustası',completed.best_light&&'Fener Bekçisi'].filter(Boolean);
    const next=state.animals.map((a,i)=>{
      const mood=feeling(statusOf(a))||'Keyfi yerinde';
      return button('pick-'+i,a.name+' · '+mood+' · Bağ '+a.trust,speciesIcon(a))
    }).join('');
    panel('Ada kulübü','<p>Çiftlik seviyesi '+Pati.level(state)+' / 15 · '+state.coins+' Pati Puanı</p><div class="bk-stack">'+
      button('kitchen',newcomers[active().species]?'Yemek seç':'İkram hazırla','feed')+button('games','Bir oyun seç','play')+button('album','Anı albümü','camera')+'</div><b>Dostlarım</b><div class="bk-stack">'+next+'</div>'+
      (badges.length?'<p>'+badges.join(' · ')+'</p>':'')+'<small>Temel bakım her zaman ücretsiz. Aynı bakımı art arda yaparsan sarılmaya ve oynamaya devam edebilirsin. Yeni puan için 10 saniye geçmesi yeterli.</small>')
  }
  function kitchen(){
    if(newcomers[active().species])return showTable(active());
    const items=state.inventory.items;
    panel('Ada mutfağı','<p>'+escapeText(active().name)+' için bir ikram seç. Balığı besleyerek, yosunu yıkayarak, mama tanesini oyun oynayarak bulabilirsin.</p><div class="bk-stack">'+
      Object.entries(Pati.recipes).map(([key,[title,item]])=>button('stir-'+key,title+' · '+item+' × '+(items[key]||0),'feed','',items[key]?'':'disabled')).join('')+
      button('care-feed','Ücretsiz besle','seal')+'</div>')
  }
  let mixing=null;
  function mix(key){
    if(statusOf(active()).sleeping){dismiss();notify('Şimdi uyuyor. Uyandığında ona ikram hazırlayabilirsin.');return}
    if(newcomers[active().species])return kitchen();
    if(!Object.hasOwn(Pati.recipes,key)||!state.inventory.items[key])return kitchen();
    mixing={key,count:0,id:selected};
    panel(Pati.recipes[key][0],'<p>Kaşığı üç kez çevir. İkram hazır olunca dostuna ver.</p><div class="bk-bowl">'+icon('feed')+'<i></i></div>'+button('mix','Karıştır · 0/3',null,'primary'))
  }
  function stir(){
    if(!mixing||!get('.bk-bowl'))return;
    const bowl=get('.bk-bowl'),b=get('[data-do=mix]');
    if(mixing.count<3){
      mixing.count++;bowl.querySelector('i').style.transform='rotate('+mixing.count*320+'deg)';
      b.textContent=mixing.count===3?'İkramı ver':'Karıştır · '+mixing.count+'/3';b.setAttribute('aria-label',b.textContent);return
    }
    const {key,id}=mixing;
    commit(copy=>Pati.treat(copy,id,key,clock()),before=>{
      const xp=state.animals.find(a=>a.id===id).careXp-before.animals.find(a=>a.id===id).careXp;
      mixing=null;dismiss();view.act(id,'feed',key==='fish'?'fish':'treat');notify('Afiyet olsun!'+(xp?' +'+xp+' bağ deneyimi':''))
    })
  }
  function games(){
    panel('Bir oyun seç','<p>Tek başına ya da aynı ekranda sırayla oynayın. Her oyunda altı tur var. Sonuç ne olursa olsun dostun seninle vakit geçirdiğine sevinecek.</p><div class="bk-stack">'+
      Object.entries(miniNames).map(([key,title])=>button('round-'+key,title+' · En iyi '+(state.tasks.completed['best_'+key]||0)+'/6',key==='light'?'camera':key==='rings'?'seal':'friends')).join('')+'</div>'+button('club','Kulübe dön','home'))
  }
  let round=null,miniFrame=0;
  function stopRound(){cancelAnimationFrame(miniFrame);round=null}
  function beginRound(key){
    if(statusOf(active()).sleeping){dismiss();notify('Dostun uyuyor. Başka bir dost seçebilir ya da onu uyandırabilirsin.');return}
    if(!Object.hasOwn(miniNames,key))return;
    const light=key==='light',rings=key==='rings';
    const help=light?'Parlayan feneri hatırla. Işık sönünce dostunun saklandığı yeri seç.':rings?'Fok turuncu halkaya gelince halkayı bırak.':'Yumak yeşil bölgeye geldiğinde usulca çek.';
    const board=light?'<div class="bk-lights">'+Array.from({length:6},(_,i)=>button('find-'+i,'|Fener '+(i+1),'home')).join('')+'</div>':
      '<div class="bk-playfield '+key+'"><div class="bk-aim"></div><div class="bk-runner">'+icon(rings?'seal':'play')+'</div></div>'+button('hit',rings?'Halkayı bırak':'Yumuşakça çek',null,'primary');
    panel(miniNames[key],'<p>'+help+'</p><strong class="bk-round" aria-live="polite"></strong>'+board+'<p class="bk-mark" role="status"></p>'+button('games','Başka oyun','turn'));
    round={key,light,score:0,step:0,id:selected};
    nextRound()
  }
  function nextRound(){
    const r=round;if(!r||!get('.bk-round'))return;
    r.pause=false;r.start=performance.now();r.target=Math.floor(Math.random()*6);
    get('.bk-round').textContent='Tur '+(r.step+1)+' / 6 · '+r.score+' isabet';
    if(r.light){
      const cells=[...root.querySelectorAll('.bk-lights button')];
      cells.forEach((cell,i)=>{cell.disabled=true;cell.classList.toggle('glow',i===r.target)});
      get('.bk-mark').textContent='Fener '+(r.target+1)+' parladı!';
      setTimeout(()=>{
        if(r!==round)return;
        cells.forEach(cell=>{cell.classList.remove('glow');cell.disabled=false});
        get('.bk-mark').textContent='Nerede saklanıyor?';cells[0].focus({preventScroll:true})
      },1150);
    }else{
      r.goal=.21+Math.random()*.58;
      get('.bk-aim').style.left=100*r.goal+'%';
      const runner=get('.bk-runner'),field=get('.bk-playfield');
      function slide(now){
        if(r!==round||r.pause||!runner.isConnected)return;
        const angle=(now-r.start)*(reduced.matches?.0012:.0021)*(1+r.step*.05);
        r.x=.5-.405*cos(angle);
        runner.style.left=(r.x*100)+'%';
        if(!reduced.matches&&r.key==='rings')runner.style.transform='translate(-50%,'+(-50+10*sin(3*angle))+'%)';
        if(reduced.matches)field.classList.toggle('inside',abs(r.x-r.goal)<=.119);
        miniFrame=requestAnimationFrame(slide)
      }
      slide(r.start);get('[data-do=hit]').focus({preventScroll:true})
    }
  }
  function hit(index){
    const r=round;if(!r||r.pause||!get('.bk-mark'))return;
    r.pause=true;cancelAnimationFrame(miniFrame);
    const ok=r.light?Number(index)===r.target:abs(r.x-r.goal)<=.119;
    if(ok)r.score++;
    if(r.light)get('[data-do="find-'+r.target+'"]').classList.add('glow');
    get('.bk-mark').textContent=ok?'Tam isabet!':r.light?'İşte buradaydı!':'Az kaldı!';
    setTimeout(()=>{
      if(r!==round)return;
      if(++r.step<6){nextRound();return}
      const {score,key,id}=r;
      commit(copy=>Pati.game(copy,id,key,score,clock()),before=>{
        panel('Birlikte başardınız','<p>'+miniNames[key]+' · '+score+'/6 isabet</p><p>+'+(state.coins-before.coins)+' Pati Puanı</p>'+button('round-'+key,'Tekrar oyna','play','primary')+button('games','Başka oyun','turn'));
      })
    },650)
  }
  // Album pictures are rendered from this game's canvas and never uploaded.
  const albumKey='bakicilik.album.v1.'+code;
  function pictures(){
    const photos=JSON.parse(localStorage.getItem(albumKey)||'[]');
    if(!Array.isArray(photos))throw Error();
    return photos.filter(p=>typeof p?.src==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.src)).slice(0,6)
  }
  function album(){
    try{
      const photos=pictures();
      panel('Anı albümü','<p>Bu tarayıcıda saklanan özel kareler. En çok altı fotoğraf ekleyebilirsin.</p>'+
        (photos.length<6?button('snap','Adanın fotoğrafını çek','camera','primary'):'')+
        photos.map((p,i)=>'<figure class="bk-photo"><img src="'+p.src+'" alt="Adadan bir an"><figcaption>'+escapeText(p.caption)+'</figcaption>'+button('forget-'+i,'Fotoğrafı sil',null)+'</figure>').join(''))
    }catch{notify('Albüm açılamadı. Mevcut fotoğrafların korunuyor.')}
  }
  function snap(){
    try{
      const list=pictures();if(list.length>=6)return;
      const canvas=get('canvas'),picture=document.createElement('canvas');
      const scale=Math.min(1,720/Math.max(canvas.width,canvas.height));
      picture.width=canvas.width*scale;picture.height=canvas.height*scale;
      view.frame(0);picture.getContext('2d').drawImage(canvas,0,0,picture.width,picture.height);
      list.unshift({src:picture.toDataURL('image/jpeg',.8),caption:active().name+' · '+new Date().toLocaleDateString('tr-TR')});
      localStorage.setItem(albumKey,JSON.stringify(list));album()
    }catch{notify('Fotoğraf kaydedilemedi. Tarayıcıda yer açıp tekrar dene.')}
  }
  function forget(index){
    try{
      const list=pictures();if(!list[index]||!confirm('Bu fotoğraf albümünden silinsin mi?'))return;
      list.splice(index,1);localStorage.setItem(albumKey,JSON.stringify(list));album()
    }catch{notify('Fotoğraf silinemedi.')}
  }
  function available(){
    if((session&&!session.fauna)||state.animals.length>=(session&&!session.raccoon?14:15))return [];
    return Object.keys(newcomers).filter(k=>(k!=='raccoon'||!session||session.raccoon)&&!state.animals.some(a=>a.species===k))
  }
  function nursery(){
    if(!owner)return list();
    const choices=available();
    if(!choices.length)return list();
    panel('Yeni bir dost seç','<p>Her birine ücretsiz yuva açabilirsin. Kartına dokunup adını seç.</p><div class="islanders">'+choices.map(k=>{
      const i=Object.keys(newcomers).indexOf(k)+2;
      if(k==='raccoon')return '<button data-do="invitepet-raccoon"><i class="raccoon-card" aria-hidden="true"></i>Rakun</button>';
      return '<button data-do="invitepet-'+k+'"><i aria-hidden="true" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*50+'%"></i>'+newcomers[k][0]+'</button>'
    }).join('')+'</div>','islandbook')
  }
  const invitePets=()=>owner&&available().length?button('nursery','Yeni dostlar · '+available().length,'friends','primary'):'';
  function tasks() {
    const q=mission(state);
    const steps=q.steps.map(([iconKey,done,label])=>button('care-'+iconKey,label,done?'check':iconKey,done?'done':'')).join('');
    panel(q.title,invitePets()+'<p>'+(q.ready?'Bir dostun daha adaya gelmek istiyor.':q.species==='cat'?'Fokuna bakarken bir yavru kedinin güvenini kazan.':'Dostlarına baktıkça yeni foklara da yuva açabilirsin.')+'</p><div class="bk-stack">'+steps+'</div>'+(q.ready?button('adopt',q.species==='cat'?'Yavru kediyi sahiplen':'Foku sahiplen',q.species==='cat'?'friends':'seal','primary'):''))
  }
  function profile() {
    const a=active(),stage=age(a);
    const type=({curious:'Meraklı',playful:'Oyuncu',gentle:'Nazik',calm:'Sakin',shy:'Utangaç',friendly:'Cana yakın',cheerful:'Neşeli',sleepy:'Uykucu',brave:'Cesur',energetic:'Enerjik',affectionate:'Sevecen'})[a.personality]||a.personality;
    const r=statusOf(a),g=growth(a);
    const tip=stage===4?'Ömür boyu dostsunuz. Oyun ve bakım her zaman devam eder.':
      ages[stage+1]+' evresine '+g.remaining+' bakım günü kaldı. Her 24 saatte en az 3 farklı bakım yap. Ara verirsen kazandığın günler korunur.';
    const count=g.actions.length;
    const done=g.actions.map(k=>({feed:'Besle',clean:'Yıka',play:'Top',pet:'Sev',rest:'Uyku'})[k]).join(' · ');
    const progress=(done?done+'<br>':'')+(count>=3?'Bugünün bakımı tamam':count+' / 3 farklı bakım')+
      (g.readyAt?' · '+Math.floor(max(0,g.readyAt-clock())/3600000)+' sa '+Math.floor(max(0,g.readyAt-clock())/60000)%60+' dk kaldı':' · İlk bakımla başla');
    panel(a.name,'<p>'+(feeling(r)||'Keyfi yerinde')+' · Uyku süresi '+r.minutes+' dk</p><p>'+animalIntro(a)+' · '+escapeText(type)+' · '+(days(a)+1)+'. gün</p><div class="bk-facts"><b>Güven '+a.trust+'/100</b><b>'+a.careXp+' bakım puanı</b></div><p>'+tip+'</p><p>'+progress+'. Her bakım türü günde bir kez deneyim verir.</p><div class="bk-stack">'+button('focus','Yanına git','pet')+(owner?button('rename','Adını değiştir',speciesIcon(a))+button('wear','Aksesuarlar','hat'):'')+'</div>')
  }
  function list(){
    panel('Ada dostları',invitePets()+'<p>Yanına gitmek istediğin dostunu seç.</p><div class="bk-stack">'+state.animals.map((a,i)=>button('pick-'+i,a.name+' · '+(feeling(statusOf(a))||animalIntro(a)),speciesIcon(a),selected===a.id?'done':'')).join('')+'</div>'+(owner&&mission(state).species?button('tasks','Yeni bir dost edin','tasks','primary'):''))
  }
  function shop(accessories=false){
    const inventory=state.inventory.accessories;
    const items=(accessories?wear:plans).map(type=>{
      const [label,cost]=goods[type],owned=inventory.includes(type);
      return button((accessories?'wear-':'buy-')+type,label+' · '+(active().accessory===type?'Çıkar':owned?'Tak':cost+' PP'),type,'',!owned&&state.coins<cost?'disabled':'')
    }).join('');
    panel(accessories?'Aksesuarlar':'Ada kulübesi','<p>'+state.coins+' Pati Puanın var. Bakım ve oyunlarla puan kazanabilirsin.</p><div class="bk-stack">'+items+'</div>'+
      (!accessories&&state.decorations.length?button('arrange','Yerleştirdiklerimi taşı','turn'):'')+button(accessories?'shop':'wear',accessories?'Ada süsleri':'Aksesuarlar',accessories?'tree':'hat','primary'))
  }
  function beginPlace(type,existing) {
    dismiss();
    placing={type,x:2.5,z:4.5,rotation:0,...existing};
    get('.bk-deck').classList.add('design');
    get('.bk-placement').innerHTML='<b></b><div>'+button('cancel','Vazgeç','close')+button('rotate','Döndür','turn')+button('confirm','Yerleştir','check','primary')+'</div>';
    mark()
  }
  function mark(){
    const ok=view.place(placing);
    get('.bk-placement b').textContent=ok?'Çime dokun · '+goods[placing.type][0]:'Burada yer yok. Boş bir alana dokun.';
    get('[data-do="confirm"]').disabled=!ok
  }
  function cancelPlace(){
    placing=null;view.place(null);get('.bk-deck').classList.remove('design');get('.bk-placement').replaceChildren()
  }
  function help(){
    panel('Adada ilk adımlar','<p><b>Yürü</b> · Çime dokun ya da ok tuşlarını kullan. Dostuna dokunursan yanına gidersin.</p><p><b>Gardırop</b> · Üstteki karakter simgesinden kombin seç. Önizlemeyi parmağınla döndürebilirsin.</p><p><b>Manzarayı değiştir</b> · Sürükle, iki parmakla yakınlaştır veya fare tekerleğini çevir. Q ve E ile de döndürebilirsin. Kamera simgesi başlangıç açısına döndürür.</p>'+(owner?'<p><b>Bakım yap</b> · Kıyıdaki topa ya da Top oyna düğmesine dokun. Topu alıp seçtiğin dostuna atarsın. İhtiyaçlarına göre bir yemek seç. Aynı gün üç farklı bakım yaparak büyümesine yardım et. Bakım yaptıkça Pati Puanı kazanırsın. Görevler bölümünde yeni dostlar edin. Adına dokunarak bir dostun kartını aç.</p>':'')+'<p><b>Çiftlik kartı</b> · Sol üstteki ev düğmesinden koduna ve paylaşım bağlantısına ulaş.</p><p>'+(cloud?'Ziyaret koduyla güncel çiftliği görebilirsin. Başka cihazda bakım yapmak için çiftlik kartına özel sahiplik anahtarını gir.':'Oyun ilerlemesi yalnızca bu tarayıcıda tutulur.')+'</p>'+button('close','Adaya dön',null,'primary'))
  }
  // Poll only while the farm is visible. A poll that overlapped a save may
  // never advance the revision behind an older on-screen state.
  let checking=false,offline=false;
  function label(){
    const node=get('.bk-top button:first-child small');if(!node)return;
    const roleText=cloud
      ?(offline?'Bağlantı yok':owner?'Ortak çiftlik':session?.canCare?'Onaylı bakım':session?.memberStatus==='pending'?'Onay bekleniyor':'Ziyaretçi')
      :(owner?'Yerel oyun':'Misafir');
    node.textContent=roleText+' · '+(session?.pending?(session.pending<0?'Sıra okunamadı':session.pending+' sırada'):cloud&&code.length>6?code.slice(0,5)+'…':code)
  }
  async function refresh(){
    if(!session||checking||signal.aborted||!playing||busy||document.hidden||!view)return;
    checking=true;
    try{
      const prevCanCare=session.canCare,prevStatus=session.memberStatus;
      const snapshot=await session.poll();
      if(signal.aborted||busy||!playing||!view)return;
      if(snapshot){
        state=session.receive(snapshot);
        if(!active())selected=state.animals[0].id;
        if(placing)cancelPlace();
        if(!mayCare()){inbox=0;draftMail=null;company()}
        if(!get('.bk-overlay').hidden&&!get('.wardrobe,.welcome')&&!round&&!get('.atlas')&&!(mayCare()&&get('.post')))dismiss();
        drawHUD();
        const lc=snapshot.lastCare;
        if(lc&&lc.revision>lastSeenCareRev){
          lastSeenCareRev=lc.revision;
          if(lc.actor&&lc.actor!==session.selfActor&&state.animals.some(a=>a.id===lc.animal)){
            view.act(lc.animal,lc.action==='clean'?'wash':lc.action,lc.food);
            notify(lc.duo?'Birlikte bakım! +20 PP':'Arkadaşın bir bakım yaptı!',3400);
          }else{
            notify('Çiftlik güncellendi.');
          }
        }else{
          notify('Çiftlik güncellendi.');
        }
      }else{
        if(session.canCare!==prevCanCare||session.memberStatus!==prevStatus){
          drawHUD();
          if(session.canCare&&!prevCanCare)notify('Bakım iznin onaylandı! Artık birlikte bakım yapabilirsin.',4200);
          else if(!session.canCare&&prevCanCare)notify('Bakım izni kapatıldı. Salt okunur ziyaret modundasın.',4200);
        }
        if(offline)notify('Bağlantı geri geldi.');
      }
      offline=false;
      if(session.pending>0){
        busy=true;
        try{
          const replay=await session.replay();
          if(signal.aborted||!view)return;
          if(replay?.ok){
            state=replay.state;
            if(replay.lastCare?.revision>lastSeenCareRev)lastSeenCareRev=replay.lastCare.revision;
            drawHUD();
            notify('Bekleyen bakım kayda geçti.')
          }else if(replay?.skipped)notify(replay.sleeping?'Bekleyen bakım uykuyu bölmedi.':'Bir bakım uygulanamadı. Süre veya oda izni değişti.');
          if(session.pending>0)setTimeout(refresh,200)
        }finally{busy=false}
      }
    }catch{
      if(!signal.aborted&&!offline&&playing)notify('Bağlantı kesildi. Son kaydı görüyorsun. Yeniden bağlanmayı deniyoruz.',6200);
      offline=true
    }finally{checking=false;if(!signal.aborted)label()}
  }
  if(session){
    const poll=setInterval(refresh,4000),ticker=setInterval(()=>pulse(false),190);
    unsubRt=session.subscribeRealtime((event,payload)=>{
      if(signal.aborted||!playing||!view)return;
      if(event==='presence_update')mergePeerSample(payload);
      else if(event==='presence_leave'&&payload?.id){others=others.filter(p=>p.id!==payload.id);view.peers(others);company()}
      else if(event==='farm_updated'||event==='member_updated')refresh();
    });
    signal.addEventListener('abort',()=>clearInterval(ticker),{once:true});
    on(document,'visibilitychange',()=>document.hidden?leave():pulse(true));
    signal.addEventListener('abort',()=>clearInterval(poll),{once:true});
    on(window,'online',()=>{refresh();pulse(true)});on(document,'visibilitychange',refresh);
    on(window,'offline',()=>{offline=true;label();notify('Bağlantı kesildi. Son kaydı görüyorsun.')})
  }
  async function commit(edit,after,request=null){
    if(busy||!(request?mayCare():owner)||!playing)return;
    busy=true;
    const before=state;
    try {
      const copy=structuredClone(before);
      const result=edit(copy);
      if(result?.ok===false)throw Error('rule');
      const next=result?.state||copy;
      const saved=session?(request?await session.care(request.id,request.action,request.wake,request.food):await session.save(next)):await api.save(code,next);
      if(signal.aborted)return;
      if(saved?.queued||saved?.skipped){
        if(saved.queued){
          if(request.action!=='rest'&&!statusOf(active()).sleeping)view.act(request.id,request.action==='clean'?'wash':request.action,request.food);
          offline=!navigator.onLine;
          notify('Bakım sırada. Bağlantı gelince kayda geçecek.',4600)
        }else notify(saved.sleeping?'Uyku saati değişti. Dostunu kontrol et.':'Bakım kaydedilmedi. Oda iznini kontrol et.');
        label();setTimeout(refresh,900);return
      }
      if(request&&session){
        request.duo=saved.duo;request.earned=saved.earned;
        if(saved.lastCare?.revision>lastSeenCareRev)lastSeenCareRev=saved.lastCare.revision;
      }
      if(signal.aborted)return;
      if(!saved?.ok||!saved.state)throw Error('save');
      state=saved.state;
      if(!session)try{Pati.checkpoint(code,state)}catch{notify('Oyun kaydedildi. Yedek için cihazda yer kalmamış olabilir.')}
      if(session){offline=false;label();pulse(true)}
    }catch(error){
      if(session&&error.message!=='rule'){
        if(signal.aborted)return;
        if(error.kind==='queue'){label();notify('Bekleyen bakımlar korunuyor. Tarayıcıda yer ve bağlantı durumunu kontrol et.');return}
        const conflict=error.kind==='conflict';
        notify(conflict?'Çiftlik başka bir cihazda değişti. Güncellenince işlemi yeniden yap.':error.kind==='denied'?'Bakım için sahip onayı veya ayrı davet gerekiyor.':'İşlem doğrulanamadı. Devam etmeden önce son kaydı kontrol et.',6500);
        if(error.kind==='network'){offline=true;label()}
        setTimeout(refresh,0);return
      }
      notify(error.message==='rule'?'Bu işlem tamamlanamadı. Başka bir seçim dene.':'Kaydedilemedi. Tarayıcıda yer ve depolama izni olduğunu kontrol et. Değişiklik uygulanmadı.',6300);
      return
    }finally{busy=false}
    if(!signal.aborted){after?.(before);drawHUD()}
  }
  let table=null;
  function showTable(a){
    const dishes=Pati.offers(a);
    table={id:a.id,dishes,pick:dishes.find(d=>d.favourite)||dishes[0]};
    const cards=dishes.map(d=>{
      const pos=(d.slot%4)*100/3+'% '+Math.floor(d.slot/4)*100/35+'%';
      return '<button class="meal" type="button" data-do="dish-'+d.key+'" aria-label="'+
        escapeText(d.label+(d.favourite?', favori':'')+', yüzde '+d.amount+' tokluk, '+d.joy+' neşe')+'">'+
        '<i aria-hidden="true" style="background-position:'+pos+'"></i><b>'+escapeText(d.label)+'</b><small>+%'+d.amount+'</small>'+
        (d.favourite?'<em aria-hidden="true">♥</em>':'')+'</button>'
    }).join('');
    panel((newcomers[a.species]?.[0]||(a.species==='cat'?'Kedi':'Fok'))+' sofrası',
      '<div class="meal-meter"><div><strong>'+escapeText(a.name)+'</strong><b></b></div>'+
      '<div class="total" aria-hidden="true"><i></i><i></i></div></div>'+
      '<div class="meal-tray" role="group" aria-label="Yemek seç">'+cards+'</div>'+
      '<div class="meal-foot"><output aria-live="polite"></output>'+
      button('serve','Besle',null,'primary')+'<small>Yalnızca oyun içindir. Beslenme önerisi değildir.</small></div>',
      'dining');
    updateTable(statusOf(a).needs.hunger)
  }
  function updateTable(now){
    const tray=get('.meal-tray');
    if(!tray||!table)return;
    if(!mayCare()||selected!==table.id){dismiss();return}
    const d=table.pick,after=min(100,now+d.amount);
    if(table.current===now&&table.key===d.key)return;
    table.current=now;table.key=d.key;
    for(const cell of tray.children)cell.setAttribute('aria-pressed',cell.dataset.do==='dish-'+d.key);
    get('.meal-meter b').textContent='Tokluk  %'+now+' → %'+after;
    get('.total i').style.width=now+'%';
    get('.total i+i').style.width=(after-now)+'%';
    get('.meal-foot output').textContent=(now===100?'Tokluk dolu':'Tokluk +%'+(after-now))+
      ' · Neşe +'+d.joy+(d.favourite?' · ♥ Favori':'');
    const send=get('[data-do=serve]'),label=d.label+' ver';
    send.firstChild.textContent=label;send.title=label;
    send.setAttribute('aria-label',label+', tokluk yüzde '+now+' iken yüzde '+after+' olur')
  }
  function care(type,wake=null,food=null) {
    dismiss();
    const id=selected,r=statusOf(active());
    if(type==='feed'&&!food){showTable(active());return}
    if(session&&!session.timedCare&&type==='rest'){notify('Uyku için sunucu güncellemesi gerekiyor.');return}
    if(type==='rest'&&r.end>clock()){
      notify(r.sleeping?'Mışıl mışıl uyuyor. Kalan süre '+remaining(r.end):'Sonraki uykuya '+remaining(r.end)+' kaldı.');return
    }
    if(r.sleeping&&wake!==r.end){
      wakePrompt={id,type,end:r.end,food};
      panel('Uyandıralım mı?', '<p>'+escapeText(active().name)+' uyuyor. Uyanmasına '+remaining(r.end)+' kaldı. Erken kalkarsa yalnızca dinlendiği kadar enerji kazanır.</p><div class="bk-stack">'+
        button('close','Uyumaya devam etsin','rest')+button('wake','Uyandır ve devam et',type,'primary')+'</div>');
      return
    }
    const request={id,action:type==='wash'?'clean':type,wake,food};
    let item;
    const apply=()=>commit(copy=>{
      const result=Pati.care(copy,id,request.action,clock(),wake,food||'fish');
      item=result.item;return result
    },before=>{
      view.act(id,type,food);
      const a=state.animals.find(a=>a.id===id);
      const dish=type==='feed'?Pati.offers(a).find(d=>d.key===food):null;
      const text={feed:dish?.label+' · Tokluk %'+a.needs.hunger,play:a.species==='flamingo'?'Kanadınla yakala!':a.species!=='seal'?'Hadi, patinle yakala!':'Hadi, topu sektir!',pet:'Sana iyice sokuldu.',rest:'Tatlı rüyalar! '+r.minutes+' dakikalık uyku başladı.',wash:'Tertemiz oldu!'}[type];
      const grew=age(a)>age(before.animals.find(animal=>animal.id===id));
      const gain=request.earned??(state.coins-before.coins),unlocked=owner&&mission(state).ready&&!mission(before).ready;
      if(request.duo){notify((dish?text+' · ':'')+'Birlikte bakım! Çiftliğe +20 PP',4600);return}
      if(session&&!gain)item=null;
      notify((dish&&unlocked?text+' · ':'')+(unlocked?'Yeni bir dost seni bekliyor! Sahiplen’e dokun.':grew?a.name+' büyüdü! '+animalIntro(a)+' oldu.':text)+(gain>0?'  +'+gain+' PP':'')+(item?' · Mutfağa +1 '+item:''),unlocked?5200:2400)
    },request);
    if(type==='play')view.fetchBall(id,apply,()=>notify('Topun yanında biraz yer açıp tekrar dene.'));
    else apply()
  }
  function submit(e) {
    e.preventDefault();
    const kind=e.target.dataset.kind;
    if(kind==='visit-code'){
      const target=get('#bk-visit-code')?.value.trim();
      if(!target||!onNavigate)return;
      if(!onNavigate(target))notify('Geçerli bir paylaşım kodu gir.');
      return;
    }
    if(!owner||busy)return;
    const value=get('#bk-name').value.trim();
    if(!value){notify('Önce bir isim yaz.');return}
    const fresh=Object.hasOwn(newcomers,kind),adding=fresh||['cat','seal'].includes(kind);
    if(fresh&&!available().includes(kind))return list();
    if(adding&&!fresh&&(!mission(state).ready||mission(state).species!==kind))return;
    commit(copy=>{
      if(adding)return api.adoptAnimal(copy,{name:value,species:kind,cost:0},clock());
      copy.animals.find(a=>a.id===selected).name=value;
      if(kind==='welcome')copy.tasks.completed.welcome=true
    },()=>{
      if(adding){choose(state.animals.at(-1).id);notify('Adaya hoş geldin, '+value+'!')}
      else{
        dismiss();
        if(kind==='welcome'){view.control('home');showTutorial=false;notify('İlk balık hazır! Alttaki Besle düğmesine dokun.',4000)}
        else notify('Yeni adı '+value+'.')
      }
    })
  }
  function handle(e) {
    const command=e.target.closest('button[data-do]')?.dataset.do;
    if(!command||busy)return;
    const [kind,arg]=command.split('-');
    switch(kind){
      case 'dish':{
        const d=table?.dishes.find(d=>d.key===arg);
        if(d&&get('.meal-tray')){table.pick=d;updateTable(statusOf(active()).needs.hunger)}
        return
      }
      case 'serve':{
        if(table&&get('.meal-tray')&&selected===table.id&&mayCare())care('feed',null,table.pick.key);
        else dismiss();
        return
      }
      case 'wake':{
        const prompt=wakePrompt;wakePrompt=null;
        if(prompt&&prompt.id===selected&&mayCare())care(prompt.type,prompt.end,prompt.food);
        else dismiss();
        return
      }
      case 'retry':close();open();return;
      case 'exit':close();return;
      case 'gohome':if(homeCode&&onNavigate)onNavigate(homeCode);return;
      case 'close':dismiss();return;
      case 'profile':profile();return;
      case 'nursery':nursery();return;
      case 'invitepet':if(owner&&available().includes(arg))nameForm(arg);return;
      case 'list':list();return;
      case 'pick':choose(state.animals[+arg].id);return;
      case 'focus':choose(selected);return;
      case 'avatar':wardrobe();return;
      case 'try':
        if(!validOutfit(arg))return;
        draft=Number(arg);
        chosen=savedStyle(draft);spin=0;refreshLook();return;
      case 'style':chosen=styleOf(Number(arg));refreshLook();return;
      case 'spin':spin+=(arg==='left'?-1:1)*Math.PI/5;showLook();return;
      case 'dress':{
        if(!selectableAvatars.includes(draft))return;
        costume=draft;worn=chosen;needsAvatarChoice=false;view.outfit(costume,worn);dismiss();
        try{
          localStorage.setItem(closetKey(costume),String(worn));
          localStorage.setItem(outfitKey,String(costume));
          localStorage.setItem(outfitIdKey,avatarIds[costume]);
          localStorage.setItem(selfOutfitKey,String(costume));
          localStorage.setItem(selfOutfitIdKey,avatarIds[costume]);
        }catch{if(!firstChoice){notify('Karakterin bu oyun boyunca seninle. Tarayıcın seçimi kaydedemedi.');return}}
        if(session)pulse(true);
        if(firstChoice){enter();return}
        notify(state.tasks.progress.totalCareActions?'Karakterin hazır!':'İlk balık hazır! Alttaki Besle düğmesine dokun.',3400);
        return
      }
      case 'reqcare':{
        if(!session||owner)return;
        session.requestCare(costume,avatarIds[costume]).then(()=>{
          if(signal.aborted)return;
          drawHUD();label();if(get('.atlas'))island();
          notify('Bakım izni isteği çiftlik sahibine gönderildi!',4000);
        }).catch(()=>notify('İstek gönderilemedi. Bağlantını kontrol et.'));
        return;
      }
      case 'approve':{
        if(!session||!owner||!arg)return;
        session.approveGuest(arg).then(()=>{
          if(signal.aborted)return;
          company();if(get('.atlas'))island();
          notify('Ziyaretçiye bakım izni verildi!',3400);
        }).catch(()=>notify('Onay tamamlanamadı. Yeniden dene.'));
        return;
      }
      case 'revoke':{
        if(!session||!owner||!arg)return;
        session.revokeGuest(arg).then(()=>{
          if(signal.aborted)return;
          company();if(get('.atlas'))island();
          notify('Ziyaretçinin bakım izni kaldırıldı.',3400);
        }).catch(()=>notify('İşlem tamamlanamadı. Yeniden dene.'));
        return;
      }
      case 'skip':if(entering)finishEntry();return;
      case 'island':island();return;
      case 'trail':
        dismiss();
        if(view.trail(+arg))destination=+arg;
        else notify('Bu yol kapalı. Başka bir durak seçebilirsin.');
        return;
      case 'letters':letters();return;
      case 'unwrap':letters('open',command.slice(7));return;
      case 'send':letters('send');return;
      case 'help':help();return;
      case 'home':view.control('home');return;
      case 'plus':view.control('zoom',1.2);return;
      case 'minus':view.control('zoom',1/1.2);return
    }
    if(!owner){if(kind==='care'&&mayCare()&&Object.hasOwn(careTitles,arg))care(arg);return}
    switch(kind) {
      case 'tasks':tasks();break;
      case 'adopt':if(mission(state).ready)nameForm(mission(state).species);break;
      case 'club':clubhouse();break;
      case 'kitchen':kitchen();break;
      case 'stir':mix(arg);break;
      case 'mix':stir();break;
      case 'games':games();break;
      case 'round':beginRound(arg);break;
      case 'hit':hit();break;
      case 'find':hit(arg);break;
      case 'album':album();break;
      case 'snap':snap();break;
      case 'forget':forget(+arg);break;
      case 'care':care(arg);break;
      case 'rename':nameForm();break;
      case 'shop':shop();break;
      case 'wear':
        if(!arg){shop(true);break}
        commit(copy=>{
          const owned=copy.inventory.accessories.includes(arg);
          if(!owned){copy.coins-=goods[arg][1];copy.inventory.accessories.push(arg)}
          return api.equipAccessory(copy,selected,active().accessory===arg?null:arg)
        },()=>{dismiss();view.focus(selected);notify('Yeni görünümü hazır!')});break;
      case 'arrange':panel('Hangisini taşıyalım?','<div class="bk-stack">'+state.decorations.map((d,i)=>button('edit-'+i,(i+1)+' · '+goods[d.type]?.[0]||"Süs",d.type)).join('')+'</div>');break;
      case 'edit':{const d=state.decorations[+arg];if(plans.includes(d.type))beginPlace(d.type,d);break}
      case 'buy':beginPlace(arg);break;
      case 'cancel':cancelPlace();shop();break;
      case 'rotate':placing.rotation=(placing.rotation+Math.PI/4)%TAU;mark();break;
      case 'confirm':
        if(!placing||!view.place(placing))return;
        commit(copy=>{
          if(placing.id)Object.assign(copy.decorations.find(d=>d.id===placing.id),placing);
          else{copy.coins-=goods[placing.type][1];return api.placeDecoration(copy,placing)}
        },()=>{cancelPlace();notify('Adanda yerini aldı!')});break
    }
  }

  function controls(canvas) {
    const pointers=new Map();let tap,spread=0;
    const distance=()=>{const [a,b]=[...pointers.values()];return hypot(a.x-b.x,a.y-b.y)};
    on(canvas,'pointerdown',e=>{
      if(e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);
      let point={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,point);
      tap=pointers.size===1?point:null;
      if(pointers.size===2)spread=distance()
    });
    on(canvas,'pointermove',e=>{
      const prev=pointers.get(e.pointerId);
      if(!prev)return;
      const x=e.clientX,y=e.clientY;
      if(tap&&hypot(x-tap.x,y-tap.y)<6)return;
      tap=null;pointers.set(e.pointerId,{x,y});
      if(placing)return;
      if(pointers.size===1)view.control('orbit',(x-prev.x)*.008,(y-prev.y)*.006);
      if(pointers.size===2){const d=distance();if(d>1&&spread>1)view.control('zoom',d/spread);spread=d}
    });
    on(canvas,'pointerup',e=>{
      pointers.delete(e.pointerId);
      if(!tap||busy)return;
      const {point,id,hitBall,player}=view.pick(e.clientX,e.clientY);tap=null;
      if(placing){placing.x=Math.round(point.x*4)/4;placing.z=Math.round(point.z*4)/4;mark()}
      else if(hitBall&&mayCare())care('play');
      else if(player)wardrobe();
      else if(id)choose(id);
      else if(!view.move(point))notify('Yürümek için çimenlere dokun.')
    });
    on(canvas,'lostpointercapture',e=>{pointers.delete(e.pointerId);tap=null});
    on(canvas,'wheel',e=>{e.preventDefault();if(!placing)view.control('zoom',Math.exp(-clamp(e.deltaY,-240,240)*.0013))},{passive:false});
    on(canvas,'webglcontextlost',e=>{e.preventDefault();failure('Görüntü kesildi. Son kaydını açmak için yeniden dene.')});
    on(root,'keydown',e=>{
      if(entering||!view||!get('.bk-overlay').hidden||e.metaKey||e.altKey||e.ctrlKey)return;
      const key=e.key.toLowerCase(),dirs={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0],w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]};
      if(dirs[key]){
        e.preventDefault();
        if(placing){placing.x+=dirs[key][0]*.25;placing.z+=dirs[key][1]*.25;mark()}
        else view.control('down',key)
      } else if(!placing){
        if(key==='q'||key==='e')view.control('orbit',key==='q'?.12:-.12,0);
        if(key==='+'||key==='-')view.control('zoom',key==='+'?1.12:.89)
      }
    });
    on(window,'keyup',e=>view?.control('up',e.key.toLowerCase()));
    on(window,'blur',()=>view?.control('blur'));
    on(window,'resize',()=>{if(playing)view?.resize()})
  }
  function animate(now) {
    if(!playing)return;
    raf=requestAnimationFrame(animate);
    const dt=(now-last)/1000;
    if(dt<1/61)return;
    last=now;
    const second=Math.floor(clock()/1000);
    if(second!==lastSecond){lastSecond=second;updateNeeds()}
    const pos=view.frame(min(dt,.12)),tag=get('.bk-tag');
    if(entering){if(view.greeted())finishEntry();return}
    if(destination>=0)explore();
    const playButton=get('.bk-care [data-do="care-play"]');
    if(playButton){
      const label=view.nearBall()?'Topu at':'Top oyna';
      if(playButton.lastChild.textContent!==label){
        playButton.lastChild.textContent=playButton.title=label;playButton.setAttribute('aria-label',label)
      }
    }
    tag.hidden=!pos||pos.y<122||pos.x<68||pos.x>root.clientWidth-68||pos.y>root.clientHeight-168||!get('.bk-overlay').hidden;
    if(!tag.hidden)tag.style.transform='translate('+pos.x+'px,'+pos.y+'px) translate(-50%,-100%)'
  }
  async function open(){
    if(root.open)return;
    root.showModal();document.documentElement.classList.add('bk-active');
    if(view){playing=true;view.resize();if(session){refresh();pulse(true)}last=performance.now();raf=requestAnimationFrame(animate);return}
    root.innerHTML='<div class="bk-fail" role="status">Ada hazırlanıyor…</div>';
    try{
      if(!api)throw Error();
      state=session?snapshot:await api.load(code);
      if(!session)try{Pati.checkpoint(code,state)}catch{}
      if(!state||state.farmCode!==code||!state.animals?.length)throw Error()
    } catch {
      failure('Ada kaydı okunamadı. Kaydının üzerine yazmadık. Sayfayı yenileyip tekrar deneyebilirsin.');return
    }
    if(!root.open||signal.aborted)return;
    selected=state.animals[0].id;
    root.innerHTML='<div class="bk-deck"><canvas tabindex="0" aria-label="Ada. Ok tuşlarıyla yürü. Q ve E ile döndür."></canvas>'+
      '<div class="bk-top"><button data-do="exit" aria-label="Çiftlik kartına dön">'+icon('home')+'<span><b></b><small></small></span></button>'+
      '<span class="bk-balance"></span>'+button('avatar','|Karakterini seç','avatar')+button('help','|Nasıl oynanır?','help')+'</div>'+
      '<div class="bk-side"></div><div class="bk-camera">'+button('island','|Ada haritası','map','bk-mapbtn')+button('plus','|Yakınlaştır','plus')+button('home','|Kamerayı sıfırla','camera')+button('minus','|Uzaklaştır','minus')+'</div>'+
      '<button data-do="profile" class="bk-tag"></button><div class="bk-dock"></div><div class="bk-placement"></div></div>'+
      '<div class="bk-skip" hidden><b>Adaya hoş geldin!</b>'+button('skip','Atla',null)+'</div>'+
      '<div class="bk-overlay" hidden></div><div class="bk-toast" hidden role="status" aria-live="polite"></div>';
    get('.bk-top b').textContent=name;label();
    try{view=world(get('canvas'),clock)}catch{failure('Bu cihaz 3B görüntüyü açamadı. WebGL 2 destekleyen güncel bir tarayıcıda tekrar dene.');return}
    const style=document.createElement('style');
    style.textContent=`
      .bk-top button[data-do=avatar]{padding:6px;border-radius:50%}
      .bk .wardrobe section{width:min(100%,540px);padding:clamp(14px,4vw,23px)}
      .bk-looks{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:4px 0}
      .bk .bk-looks button{flex-direction:column;gap:0;padding:0 0 7px;width:calc(20% - 6.4px);font-size:clamp(10px,2.65vw,14px);overflow:hidden;border-radius:16px;background:#dff4ff}
      .bk .bk-looks button[aria-pressed=true]{box-shadow:0 0 0 3px #1681cf;background:#1467ad;color:white}
      @media(max-width:405px){
        .bk .bk-looks button{width:calc(25% - 6px);font-size:clamp(10px,2.85vw,12px)}
        .bk .bk-looks button:nth-child(9){margin-right:0;margin-left:11%}
        .bk .bk-looks button:nth-child(11){margin-right:11%}
      }
      .bk-looks img{width:100%;height:auto;margin-bottom:5px}
      @media(max-width:380px){.bk .bk-top{gap:3px}.bk .bk-balance{padding:5px;gap:1px}.bk .bk-balance svg{width:23px}}
      @media(max-height:500px){.bk .wardrobe section{gap:7px;padding:12px}.bk-looks img{width:60px}.bk .bk-looks button{padding-bottom:3px}}
    `;
    root.append(style);
    worn=savedStyle(costume);view.outfit(costume,worn);view.resize();controls(get('canvas'));drawHUD();
    showTutorial=owner&&!state.tasks.completed.welcome&&!state.tasks.progress.totalCareActions;
    if(showTutorial){view.control('intro');wardrobe(true)}else {view.control('home');if(needsAvatarChoice)wardrobe(false);else get('canvas').focus()}
    last=performance.now();playing=true;if(session){pulse(true);if(session.pending)setTimeout(refresh,0)}raf=requestAnimationFrame(animate)
  }
  on(window,'storage',event=>{
    // A different tab modified this farm. Do not let an older view overwrite it.
    if(!session&&api&&event.key===api.storageKey(code)&&view){
      failure('Bu çiftlik başka bir sekmede değişti. Güncel hâlini açmak için yeniden dene.')
    }
  });
  on(root,'cancel',e=>{
    e.preventDefault();if(busy)return;
    if(entering)finishEntry();else if(!view||firstChoice||get('.welcome'))close();
    else if(placing)cancelPlace();
    else if(!get('.bk-overlay').hidden)dismiss();else close()
  });
  on(root,'submit',submit);on(root,'click',handle);
  on(root,'focusin',e=>{if(e.target.id==='bk-name')e.target.select()});
  on(openButton,'click',open);
  open()
}
window.BakicilikGame=Object.freeze({mount,rename:next=>renameFarm(next),unmount:()=>teardown()});
})();
