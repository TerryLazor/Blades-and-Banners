const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join('\n');
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
(async()=>{const tests=[['jonathan','ironoath','Iron Oath'],['mortikah','spotlight','Spotlight'],['paul','unbind','is cleansed'],['zuree','slumber','healing slumber'],['azariah','lanternflash','Burned'],
 ['violet','bounty','bounty on'],['violet','smoke','Smoke and Mirrors'],['jonathan','royalchallenge','Royal Challenge'],['paul','spellward','spellwarded'],['azariah','duskstep','Dusk Step'],['bjorn','bloodrage','Blood Rage'],['violet','quietdown','Quiet Down'],['zuree','mourningmist','Mourning Mist'],['mortikah','wintersaria',"Winter's Aria"],['bjorn','deathcanwait','refuses to die']];
 for(const [k,mv,word] of tests){let seen=0,err=null;try{for(let i=0;i<4;i++){
   S=fresh();S.mode='normal';const keys=[k,'theron','anthony','sidd','sara'].filter((x,j,a)=>a.indexOf(x)===j).slice(0,5);const ids=[];for(const kk of keys){const h=newHero({key:kk,cls:HEROES[kk].cls,g:HEROES[kk].g,lvl:14});autoSpend(h);S.heroes.push(h);ids.push(h.id)}S.me=ids[0];S.party=ids;fitRows();
   const ai=u=>{if(u.key===k&&canUse(u,mv)===true){const m=MOVES[mv];return{id:mv,t:m.tgt==='foe'?pick(targets(u,m)):m.tgt==='ally'?pick(targets(u,m)):null}}return heroSmart(u)};
   const run=newRun(3,2);for(run.stage=1;run.stage<=2;run.stage++){const r=await playStage(run,{ai});if(B.log.join(' ').includes(word))seen++;if(r!=='win')break}}}catch(e){err=e.stack.split('\\n').slice(0,3).join(' | ')}
   console.log((seen?'OK  ':'MISS'),k,mv,err||'')}
})();
`);
