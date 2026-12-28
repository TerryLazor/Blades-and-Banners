const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join(String.fromCharCode(10));
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
global.simSolo=async function(cls,zi,d,lvl,n,gearRar){let w=0,stg=0;for(let i=0;i<n;i++){S=fresh();S.mode='normal';const h=newHero({main:1,name:'T',g:'M',cls,lvl});autoSpend(h);S.heroes.push(h);S.me=h.id;S.party=[h.id];
  if(gearRar!=null)for(const sl of SLOTS){const it=makeItem(lvl,gearRar,sl,sl==='weapon'?weaponOf(h):null);S.items.push(it);equip(h,it)}
  const run=newRun(zi,d);let ok=true;for(run.stage=1;run.stage<=Z[zi].st;run.stage++){const r=await playStage(run,{ai:heroSmart});if(r!=='win'){ok=false;break}stg++}if(ok)w++}return [w/n,stg/n]}
global.simParty=async function(keys,zi,d,lvl,n,gearRar){let w=0,stg=0;for(let i=0;i<n;i++){S=fresh();S.mode='normal';const ids=[];for(const k of keys){const h=k in HEROES?newHero({key:k,cls:HEROES[k].cls,g:HEROES[k].g,lvl}):newHero({main:1,name:'T',g:'M',cls:k,lvl});autoSpend(h);S.heroes.push(h);ids.push(h.id);
  if(gearRar!=null)for(const sl of SLOTS){const it=makeItem(lvl,gearRar,sl,sl==='weapon'?weaponOf(h):null);S.items.push(it);equip(h,it)}}S.me=ids[0];S.party=ids;
  const run=newRun(zi,d);let ok=true;for(run.stage=1;run.stage<=Z[zi].st;run.stage++){const r=await playStage(run,{ai:heroSmart});if(r!=='win'){ok=false;break}stg++}if(ok)w++}return [w/n,stg/n]}
global.setDM=a=>{EK.dm=a};global.setLockCd=n=>{MOVES.lockdown.cd=n};global.dbgRun=async function(cls,lvl,zi,d){S=fresh();S.mode='normal';const h=newHero({main:1,name:'T',g:'M',cls,lvl});autoSpend(h);S.heroes.push(h);S.me=h.id;S.party=[h.id];
console.log(JSON.stringify(stats(h)));const run=newRun(zi,d);for(run.stage=1;run.stage<=Z[zi].st;run.stage++){const r=await playStage(run,{ai:heroSmart});
console.log('E',B.E.map(e=>e.name+' hp'+e.max+' atk'+e.s.atk+' def'+e.s.def).join('|'));console.log(B.log.slice(-16).map(x=>x.replace(/<[^>]+>/g,'')).join(String.fromCharCode(10)));console.log('RESULT',r,'round',B.round);if(r!=='win')break}}
`);
module.exports={};
