const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join('\n');
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
(async()=>{const kw={'Last Round':0,'reloads':0,'still loaded':0,'headbutts':0,'pulls the spell':0,'healing slumber':0,'refuses to die':0,'true damage':0,'spellward absorbs':0,'bounty on':0,'locks down':0,'Iron Oath':0,'dispelled':0,'Silenced':0,'misses':0,'Null Zone':0,'braces':0,'Twin Shot':0,'Asleep':0,'Burned':0,'Frozen':0,'Paralysed':0,'bleeds':0,'Lantern Flash':0,'Encore':0,'Spotlight':0,'Unbind':0,'Royal Challenge':0};
 let err=0,wins=0,n=0;
 const teams=[['violet','jonathan','paul','mortikah','zuree'],['bjorn','azariah','violet','paul','mortikah'],['jonathan','bjorn','zuree','azariah','mortikah']];
 for(const team of teams)for(const [zi,d,L] of [[1,1,6],[3,2,12],[4,1,19],[5,2,24]]){for(let i=0;i<8;i++){n++;try{
   S=fresh();S.mode='normal';const ids=[];for(const k of team){const h=newHero({key:k,cls:HEROES[k].cls,g:HEROES[k].g,lvl:L});autoSpend(h);S.heroes.push(h);ids.push(h.id)}S.me=ids[0];S.party=ids;fitRows();
   const run=newRun(zi,d);let ok=1;for(run.stage=1;run.stage<=Z[zi].st;run.stage++){const r=await playStage(run,{ai:i%2?heroSmart:heroAuto});const txt=B.log.join(' ');
     for(const k in kw)if(txt.includes(k))kw[k]++;if(r!=='win'){ok=0;break}}wins+=ok}catch(e){err++;if(err<4)console.log('ERR',e.stack.split('\\n').slice(0,4).join(' | '))}}}
 console.log('runs',n,'wins',wins,'errors',err);console.log(JSON.stringify(kw))})();
`);
