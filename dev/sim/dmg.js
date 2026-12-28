const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join('\n');
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
const _td=takeDmg;let curA=null;const _hit=hit;
hit=function(a,t,m,o){curA=a;return _hit(a,t,m,o)};
takeDmg=function(t,d,q){const before=t.hp;const r=_td(t,d,q);if(curA&&t.side!==curA.side&&curA.side===0&&curA.key===CK){DMG[curA.key||curA.cls]=(DMG[curA.key||curA.cls]||0)+(before-t.hp)}return r};
const DMG={},RD={};let CK=null;
(async()=>{const heroes=['voltaria','trutheenah','zenera','anthony','theron','sidd','sara','azariah','violet','zuree','jonathan','paul','mortikah','bjorn'];
 for(const k of heroes){CK=k;for(let i=0;i<10;i++){S=fresh();S.mode='normal';const keys=[k,...['theron','anthony','zenera','sara','sidd'].filter(x=>x!==k)].slice(0,5);const ids=[];
   for(const kk of keys){const h=newHero({key:kk,cls:HEROES[kk].cls,g:HEROES[kk].g,lvl:18});autoSpend(h);S.heroes.push(h);ids.push(h.id)}S.party=ids;S.me=ids[0];fitRows();
   const run=newRun(4,1);for(run.stage=1;run.stage<=3;run.stage++){curA=null;const r=await playStage(run,{ai:heroSmart});RD[k]=(RD[k]||0)+B.round;if(r!=='win')break}}}
 const out=heroes.map(k=>[k,Math.round(DMG[k]/RD[k])]).sort((a,b)=>b[1]-a[1]);console.log(out.map(x=>x.join(' ')).join('\\n'))})();
`);
