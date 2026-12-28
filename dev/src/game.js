// ===== runs, rewards, progression =====
const ZI={tower:Z.findIndex(z=>z.tower),abyss:Z.findIndex(z=>z.endless)};
const regionOpen=i=>{const z=Z[i];if(z.tower)return(S.cd[0]||0)>=1;if(z.endless)return(S.cd[5]||0)>=1;return i===0||(S.cd[i-1]||0)>=1};
const diffOpen=(i,d)=>Z[i].tower||Z[i].endless?d===1:d===0||(S.cd[i]||0)>=d;
const ckey=(i,d)=>i+'_'+d;
const autoOK=(i,d)=>!!S.manual[ckey(i,d)];
const bossAutoOK=(i,d)=>!Z[i].tower&&!Z[i].endless&&d<=1&&autoOK(i,d);
const runLen=(i)=>{const z=Z[i];return z.tower?1e9:z.endless?1e9:z.st};

function stageFoes(run){const z=Z[run.z],d=run.d,st=run.stage;
  if(z.tower){const f=S.tower+run.stage,L=Math.round(2+f*.56),g=f%10===0;if(g)return{L,list:[[TGU[f/10-1],true]],boss:true,label:`Floor ${f}`};
    const n=clamp(2+Math.floor(f/25),2,5);return{L,list:Array.from({length:n},()=>[pick(TOWERPOOL),false]),label:`Floor ${f}`}}
  if(z.endless){const L=z.lvl+st-1,b=st%5===0,n=clamp(2+Math.floor(st/6),2,5);const list=Array.from({length:b?n-1:n},()=>[pick(z.foes),false]);if(b)list.unshift([z.boss,true]);return{L,list,boss:b,label:`Floor ${st}`}}
  const L=z.lvl+Math.floor((st-1)/2)+DIFF[d].lv,last=st===z.st,[a,b]=DIFF[d].cnt,n=RI(a,b);
  const list=Array.from({length:last?Math.max(0,n-1):n},()=>[pick(z.foes),false]);if(last)list.unshift([z.boss,true]);
  return{L,list,boss:last,label:`Stage ${st} of ${z.st}`}}

function newRun(z,d){return{z,d,stage:1,carry:{},ko:{},usedAuto:false,gold:0,xp:0,items:[],ess:[],mirror:0,fellAny:false,floors:0}}
function runHeroes(run){return partyHeroes().filter(h=>!run.ko[h.id])}

async function playStage(run,opts={}){const sf=stageFoes(run),z=Z[run.z];
  const hs=runHeroes(run);if(!hs.length)return'loss';
  B={z:run.z,d:run.d,run,label:sf.label,boss:!!sf.boss,log:[],fl:[],round:0,auto:opts.auto&&(!sf.boss||bossAutoOK(run.z,run.d)),H:hs.map(h=>mkHU(h,run.carry[h.id])),
    E:sf.list.map(([f,boss])=>mkEU(f,sf.L,boss,z.tower||z.endless?2:run.d)),draw:opts.draw||(async()=>{}),choose:opts.choose||null,ai:opts.ai||null,live:!!opts.choose};
  if(B.auto)run.usedAuto=true;
  const res=await fight();const L=sf.L;
  // knocked out heroes
  for(const u of B.H){if(u.hp<=0){run.ko[u.id]=1;run.fellAny=true;const h=u.h;
      if(res==='quit'&&S.mode==='normal'){h.inj=0;delete run.ko[u.id];run.carry[u.id]={hp:1,sta:u.bar.sta,ene:u.bar.ene};continue}
      if(S.mode==='hard'&&!h.main){h.dead=1;S.fallen.push({n:nameOf(h),key:h.key,lvl:h.lvl,where:z.n,when:S.battles})}}
    else run.carry[u.id]={hp:u.hp,sta:u.bar.sta,ene:u.bar.ene}}
  if(res==='win'){const cnt=sf.list.length,dm=1+.3*(z.tower||z.endless?2:run.d);
    run.gold+=Math.round((12+L*4)*cnt*dm*(1+.05*S.est)*(sf.boss?2:1));run.xp+=Math.round((20+L*8)*cnt*dm*(sf.boss?1.5:1));
    const t=z.tower||z.endless?2:run.d,cls=[...new Set(partyHeroes().map(h=>h.cls))];
    for(let i=0;i<cnt;i++)if(Math.random()<(sf.boss&&i===0?1:.22))run.items.push(drop(Math.max(1,Math.min(L,topLvl())),t,sf.boss&&i===0,cls));
    if(sf.boss&&(t===3||z.endless||z.tower)&&Math.random()<.25)run.ess.push(pick(ESK));
    if(sf.boss&&t>=2&&Math.random()<(t===3?.2:.1))run.mirror++;
    for(const u of B.H)if(u.hp>0){const c=run.carry[u.id];c.hp=Math.min(u.max,c.hp+Math.round(u.max*.25));c.sta=u.bmax.sta;c.ene=u.bmax.ene}}
  return res}

function finishRun(run,how,rep){const z=Z[run.z];S.battles++;
  S.gold+=run.gold;for(const it of run.items)S.items.push(it);for(const e of run.ess)S.ess[e]=(S.ess[e]||0)+1;S.mirror+=run.mirror;
  const team=partyHeroes().filter(h=>!h.dead),share=team.length?run.xp/Math.max(1,team.length)*1.6:0;for(const h of team)addXP(h,run.ko[h.id]?share*.5:share,rep);
  if(run.gold)rep.push(`+${run.gold} gold`);if(run.items.length)rep.push(`${run.items.length} item${run.items.length>1?'s':''} found`);
  if(run.ess.length)rep.push(`Essence found: ${run.ess.map(e=>ESS[e].n).join(', ')}`);if(run.mirror)rep.push(`A Mirror Mirror! (${S.mirror} owned)`);
  if(how==='clear'&&!z.tower&&!z.endless){const k=ckey(run.z,run.d),first=!S.clears[k];S.clears[k]=(S.clears[k]||0)+1;S.cd[run.z]=Math.max(S.cd[run.z]||0,run.d+1);
    if(run.d===0){S.easyClears++}
    if(!run.usedAuto){if(!S.manual[k])rep.push('Auto battle is now available for this region and difficulty.');S.manual[k]=1;
      if(first){const b=Math.round(run.gold*.5);S.gold+=b;rep.push(`First clear bonus: +${b} gold`)}if(!run.fellAny){const b=Math.round(run.gold*.25);S.gold+=b;rep.push(`Perfect clear (nobody fell): +${b} gold`)}}
    S.stats.wins++}
  if(how==='loss')S.stats.losses++;
  if(z.endless&&run.floors>S.abyss){S.abyss=run.floors;rep.push(`New deepest floor: ${run.floors}`)}
  checkUnlocks(rep);
  // bench training and dispatch
  const inParty=new Set(S.party);for(const h of S.heroes)if(!h.dead&&!inParty.has(h.id)&&!(h.away>S.battles)){const k=h.tf||bestTrait(h);addTP(h,k,4+2*S.est)}
  for(const a of S.dact)if(a.until<=S.battles){const h=hero(a.h);if(h&&!h.dead){S.gold+=a.gold;addXP(h,a.xp,rep);rep.push(`${nameOf(h)} returned from ${a.n}: +${a.gold} gold`)}}
  S.dact=S.dact.filter(a=>a.until>S.battles);while(S.disp.length<3)S.disp.push(mkDisp());
  for(const h of S.heroes)if(h.inj&&h.inj<=S.battles)h.inj=0;
  ensureParty();save()}
function addTP(h,k,n){h.tp=h.tp||{};const room=Math.min(88-(h.tp[k]||0),200-tpTot(h));const x=Math.max(0,Math.min(n,room));h.tp[k]=(h.tp[k]||0)+x;return x}
const DM=[['Caravan escort','Guard a merchant caravan along the coast road.'],['Granary watch','Keep rats and thieves out of the town granary.'],['Border patrol','Ride the border and report what you see.'],['Herb gathering','Gather rare herbs in the hills.'],['Bounty hunt','Track down a petty outlaw.']];
function mkDisp(){const d=pick(DM),n=RI(2,3),L=Math.max(1,topLvl()-2);return{id:'d'+(S.nid++),n:d[0],d:d[1],len:n,gold:Math.round((30+L*12)*n),xp:Math.round((40+L*15)*n)}}
const EST=[{n:'Camp',c:0},{n:'Lodge',c:600},{n:'Hall',c:2000},{n:'Keep',c:6000}];
