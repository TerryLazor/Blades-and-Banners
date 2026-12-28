// ===== state, heroes, stats, items =====
let S,B=null;
const UI={tab:'co',sub:{},sel:null,pa:null};
RAR.forEach((r,i)=>r.m=[1,1.25,1.55,1.9,2.4][i]);
const fresh=()=>({v:6,mode:null,me:null,clan:'',nid:1,gold:300,mirror:0,heroes:[],items:[],ess:{},party:[],form:{},
 clears:{},easyClears:0,cd:{},manual:{},battles:0,tower:0,abyss:0,fallen:[],disp:[],dact:[],est:0,unlocked:{},tierDone:0,stats:{wins:0,losses:0}});
const hero=id=>S.heroes.find(h=>h.id===id);
const item=id=>id&&S.items.find(i=>i.id===id);
const need=l=>100+60*(l-1);
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2600)}
const topLvl=()=>Math.max(1,...S.heroes.filter(h=>!h.dead).map(h=>h.lvl));

// blueprint of a hero (500 spread)
const bp=h=>h.key?HEROES[h.key].b:CLASSES[h.cls].b;
const gv=(h,k)=>bp(h)[k]/125;
const pasOf=h=>h.key?HEROES[h.key].pas:CLASSES[h.cls].pas;
const kitOf=h=>{if(h.key)return HEROES[h.key].kit;const d=CLASS_KIT[h.cls];return d.map((m,i)=>{const pk=(h.mv||[])[i];return pk&&canBorrow(h,i,pk)?pk:m})};
const nameOf=h=>h.key?HEROES[h.key].n:h.name;
const artOf=h=>h.key?HEROES[h.key].art:null;
const tpTot=h=>Object.values(h.tp||{}).reduce((a,b)=>a+b,0);
const spent=h=>CORE.reduce((a,k)=>a+(h.pts[k]||0),0);
const ptsFree=h=>h.lvl*PTS_PER_LVL-spent(h);

function gearOf(h){return Object.values(h.gear||{}).map(item).filter(Boolean)}
function essOf(h){const out=[];for(const it of gearOf(h))for(const e of it.es||[])if(e)out.push({k:e,lvl:it.lvl});return out}
function gpasOf(h){const g={};for(const it of gearOf(h))if(it.gp)for(const k of it.gp){const d=GPAS[k];g[k]=(g[k]||0)+(it.rar>=4?d[3]:d[2])}return g}

function stats(h){
  const s={},L=h.lvl,es=essOf(h),eh=k=>es.some(e=>e.k===k),gp=gpasOf(h);
  for(const k of CORE){let v=BASE[k]*gv(h,k)+(L-1)*1.25*PER[k]*gv(h,k)+(h.pts[k]||0)*PER[k]*gv(h,k);
    v*=1+.002*((h.tp||{})[k]||0);if(h.asp&&ASP[h.asp].s.includes(k))v*=1.1;if(h.tr===k)v*=1.05;s[k]=v}
  s.sta=bp(h).sta;s.ene=bp(h).ene;s.crit=10;s.cd=50;s.ls=0;s.dr=0;s.heal=0;
  for(const it of gearOf(h))for(const[k,v]of Object.entries(it.s))s[k]=(s[k]||0)+v;
  if(eh('might'))s.atk*=1.1;if(eh('sorcery'))s.sat*=1.1;if(eh('vitality'))s.hp*=1.1;if(eh('bastion'))s.def*=1.2;if(eh('warding'))s.sdf*=1.2;
  if(eh('fortress')){s.def*=1.1;s.sdf*=1.1}if(eh('swiftness'))s.spd*=1.15;if(eh('endurance'))s.sta*=1.15;if(eh('focus'))s.ene*=1.15;
  if(eh('precision'))s.crit+=15;if(eh('ferocity'))s.cd+=40;if(eh('bloodthirst'))s.ls+=10;if(eh('guard'))s.dr+=8;if(eh('mending'))s.heal+=15;
  if(gp.ls)s.ls+=gp.ls;if(gp.crit)s.crit+=gp.crit;if(gp.cd)s.cd+=gp.cd;if(gp.hpPct)s.hp*=1+gp.hpPct/100;if(gp.heal)s.heal+=gp.heal;if(gp.dr)s.dr+=gp.dr;if(gp.spdPct)s.spd*=1+gp.spdPct/100;
  for(const k of ST)s[k]=Math.round(s[k]);s.crit=Math.min(100,s.crit);s.ls=Math.min(100,s.ls);return s}
const power=s=>Math.round(s.hp/10+s.atk+s.sat+s.def*.8+s.sdf*.8+s.spd*2+(s.crit||0)*3+(s.ls||0)*4);
const fmt=s=>Object.entries(s).map(([k,v])=>`${STN[k]||k} +${v}${['crit','cd','ls'].includes(k)?'%':''}`).join(' · ');

function newHero(o){const h={id:'h'+(S.nid++),lvl:1,xp:0,pts:{},tp:{},gear:{},mv:[],rr:0,asp:null,tr:null,...o};if(!h.asp)h.asp=bestAspect(h);if(!h.tr)h.tr=bestTrait(h);return h}
function bestAspect(h){const b=bp(h);return ASPK.reduce((x,y)=>{const sc=a=>ASP[a].s.reduce((t,k)=>t+b[k]*(k==='hp'?.9:1),0);return sc(y)>sc(x)?y:x})}
function bestTrait(h){const b=bp(h);return CORE.reduce((x,y)=>b[y]>b[x]?y:x)}
function autoSpend(h){let n=ptsFree(h);if(n<=0)return;const b=bp(h);let ks=CORE.filter(k=>k!=='spd').sort((x,y)=>b[y]-b[x]);if(Math.abs(b.atk-b.sat)<=10&&b.atk>=60)ks=ks.filter(k=>k!=='sat');if(!ks.slice(0,3).includes('hp'))ks=['hp',...ks.filter(k=>k!=='hp')];ks=ks.slice(0,3);const tot=ks.reduce((a,k)=>a+b[k],0);
  for(const k of ks){const add=Math.floor(n*b[k]/tot);h.pts[k]=(h.pts[k]||0)+add}const left=ptsFree(h);if(left>0)h.pts[ks[0]]=(h.pts[ks[0]]||0)+left}
function addXP(h,x,rep){if(h.lvl>=60||h.dead)return;h.xp+=Math.round(x);while(h.lvl<60&&h.xp>=need(h.lvl)){h.xp-=need(h.lvl);h.lvl++;if(!h.main)autoSpend(h);rep&&rep.push(`${nameOf(h)} reached level ${h.lvl}`)}}

// main hero ability borrowing: slot i can take that slot from an owned living hero; at most 2 from one hero
function canBorrow(h,i,mk){if(!h.main)return false;const src=S.heroes.find(x=>x.key&&HEROES[x.key].kit[i]===mk);if(!src)return false;
  return true}
function borrowCount(h,key,except){return (h.mv||[]).filter((m,i)=>m&&i!==except&&HEROES[key].kit[i]===m).length}

// ---- items ----
const WSTAT={sword:'atk',hammer:'atk',axe:'atk',dagger:'atk',bow:'mix',staff:'sat',drum:'sat'};
function makeItem(lvl,rar,slot,wt,variant){
  const m=RAR[rar].m,s={},add=(k,v)=>{v=Math.round(v);if(v>0)s[k]=(s[k]||0)+v},G=.45;
  if(slot==='weapon'){const v=(6+lvl*3.5)*m*G,vt=variant||WSTAT[wt];if(vt==='mix'){add('atk',v*.6/G*G);add('sat',v*.6)}else add(vt,v)}
  if(slot==='head'){add('def',(3+lvl*1.5)*m*G);add('sdf',(3+lvl*1.5)*m*G);add('hp',(20+lvl*15)*m*G)}
  if(slot==='chest'){add('def',(5+lvl*2.5)*m*G);add('sdf',(2+lvl)*m*G);add('hp',(30+lvl*25)*m*G)}
  if(slot==='legs'){add('sdf',(5+lvl*2.5)*m*G);add('def',(2+lvl)*m*G);add('hp',(20+lvl*15)*m*G)}
  if(slot==='hands'){add('atk',(2+lvl)*m);add('sat',(2+lvl)*m)}
  if(slot==='feet'){add(Math.random()<.5?'def':'sdf',(3+lvl*1.5)*m*G);add('spd',1+(rar>=2?1:0))}
  for(let i=0;i<Math.min(rar,2);i++){const k=pick(['hp','atk','sat','def','sdf','crit']);add(k,{crit:RI(2,4),atk:2+lvl,sat:2+lvl,hp:15+lvl*10,def:2+lvl,sdf:2+lvl}[k])}
  const base=slot==='weapon'?WEAPON[wt]+(variant==='mix'?' (mixed)':variant==='sat'&&WSTAT[wt]!=='sat'?' (special)':variant==='atk'&&WSTAT[wt]!=='atk'?' (physical)':''):SLN[slot];
  const gp=rar===3?[pick(GPK)]:rar===4?[pick(GPK)]:[];
  return{id:'i'+(S.nid++),slot,wt:wt||null,rar,lvl,s,gp,es:Array(ESLOTS[rar]).fill(null),name:['Worn','Sturdy','Gleaming','Runed','Dragonforged'][rar]+' '+base,on:null}}
const weaponOf=h=>CLASSES[h.cls].w;
const fits=(it,h)=>it.lvl<=h.lvl;
const sellv=it=>Math.round((6+it.lvl*3)*(1+it.rar*1.5));
function rollTab(t,boss,allowLeg){const w=[...DTAB[clamp(t,0,3)]];if(boss){w[2]*=2;w[3]*=2}w[0]=Math.max(0,100-w[1]-w[2]-w[3]);let r=Math.random()*100;for(let i=0;i<4;i++){if(r<w[i])return i;r-=w[i]}return 0}
function drop(lvl,t,boss,classes){const slot=pick(SLOTS);let rar=rollTab(t,boss,false);
  if(boss&&t===3&&lvl>=20&&Math.random()<.15)rar=4;
  const wt=slot==='weapon'?pick(Object.keys(WEAPON)):null;return makeItem(lvl,rar,slot,wt,wt&&Math.random()<.25?pick(['atk','sat','mix']):null)}
function equip(h,it){const cur=item(h.gear[it.slot]);if(cur)cur.on=null;if(it.on){const o=hero(it.on);if(o)delete o.gear[it.slot]}it.on=h.id;h.gear[it.slot]=it.id}
function unequip(h,slot){const cur=item(h.gear[slot]);if(cur)cur.on=null;delete h.gear[slot]}
function autoEquip(h){let n=0;for(const sl of SLOTS){const cur=power(stats(h));let best=null,bv=cur;for(const it of S.items.filter(i=>!i.on&&i.slot===sl&&fits(i,h))){const was=h.gear[sl];h.gear[sl]=it.id;const v=power(stats(h));if(was)h.gear[sl]=was;else delete h.gear[sl];if(v>bv){bv=v;best=it}}if(best){equip(h,best);n++}}return n}
const SHP=[15,30,60];
const shopPrice=(L,r)=>Math.round(SHP[r]*(1+L*.6)+L*L*.8*(r+1));

// ---- party and formation ----
const alive=()=>S.heroes.filter(h=>!h.dead);
const available=h=>!h.dead&&!(h.inj>S.battles)&&!(h.away>S.battles);
const partyHeroes=()=>S.party.map(hero).filter(h=>h&&available(h));
const rowOf=h=>S.form[h.id]||(h.key?HEROES[h.key].row:CLASSES[h.cls].row);
const ROWMAX={F:3,M:3,B:2},ROWNM={F:'Front',M:'Middle',B:'Back'};
const rowCount=(r,except)=>S.party.map(hero).filter(h=>h&&h.id!==except&&rowOf(h)===r).length;
const penOf=h=>ROWPEN[h.cls]?ROWPEN[h.cls][rowOf(h)]:1;
function fitRows(){const seen={F:0,M:0,B:0};for(const id of S.party){const h=hero(id);if(!h)continue;let r=rowOf(h);if(seen[r]>=ROWMAX[r]){const pen=x=>ROWPEN[h.cls]?ROWPEN[h.cls][x]||1:1;const ix={F:0,M:1,B:2},o=r,pref=['F','M','B'].sort((a,b)=>pen(b)-pen(a)||Math.abs(ix[a]-ix[o])-Math.abs(ix[b]-ix[o]));r=pref.find(x=>seen[x]<ROWMAX[x])||r;S.form[id]=r}seen[r]++}}
function ensureParty(){S.party=S.party.filter(id=>{const h=hero(id);return h&&!h.dead});if(!S.party.includes(S.me))S.party.unshift(S.me);S.party=S.party.slice(0,5);fitRows()}

// ---- unlocks ----
const TIER_NEED=5;
// clears counted from S.clears: key 'region_difficulty'
const clearsAt=(minZ,minD)=>Object.entries(S.clears||{}).reduce((a,[k,v])=>{const[z,d]=k.split('_').map(Number);return a+(z>=minZ&&d>=minD?v:0)},0);
const TIERS=[null,
 {need:()=>Math.max(clearsAt(0,0),S.easyClears||0),title:'Raise your banner',rule:()=>`Clear any region on any difficulty ${TIER_NEED} times`,prog:'clears',msg:'Seven heroes answered your banner! Voltaria, Trutheenah, Zenera, Anthony, Theron, Sidd and Sara have joined you.'},
 {need:()=>clearsAt(1,1),title:'The second banner',rule:()=>`Clear the ${Z[1].n} or any later region on Medium or harder ${TIER_NEED} times`,prog:'Medium-or-harder clears from the '+'Bandit Hideout on',msg:'Seven more heroes answered your banner! Azariah, Violet, Zuree, Jonathan, Paul, Mortikah and Bjorn have joined you.'},
 {need:()=>clearsAt(2,2),title:'The third banner',rule:()=>`Clear the ${Z[2].n} or any later region on Hard or harder ${TIER_NEED} times`,prog:'Hard-or-harder clears from the '+'Sunken Crypt on',msg:'Astrid, the Last Dancer, has joined you. Statuses that land on her turn into Bleed, and Bleed makes her stronger.'}];
function tierNames(t){return HK.filter(k=>HEROES[k].tier===t).map(k=>HEROES[k].n)}
function checkUnlocks(rep){let any=false;
  for(let t=1;t<TIERS.length;t++){if(S.tierDone>=t)continue;if(S.tierDone<t-1||TIERS[t].need()<TIER_NEED)break;S.tierDone=t;const L=topLvl();
    for(const k of HK){if(HEROES[k].tier!==t||S.heroes.some(h=>h.key===k))continue;const h=newHero({key:k,cls:HEROES[k].cls,g:HEROES[k].g,lvl:L});autoSpend(h);if(t>1)autoEquip(h);S.heroes.push(h)}
    rep&&rep.push(TIERS[t].msg);any=true}
  return any}

// ---- save migration from 0.17 ----
function migrate(o){const s=fresh();s.mode='normal';s.gold=o.gold||300;s.clan=o.clan||'';s.mirror=o.mirror||0;
  const m=(o.heroes||[]).find(h=>h.id===o.me);if(!m)return null;
  const cls={archer:'ranger',cleric:'bard',necromancer:'mage'}[m.cls]||m.cls;
  S=s;const me=newHero({main:1,name:m.name,g:m.g,cls,lvl:m.lvl||1,xp:m.xp||0});autoSpend(me);me.tp=m.tp||{};s.heroes.push(me);s.me=me.id;s.party=[me.id];
  for(const it of o.items||[]){if(!SLOTS.includes(it.slot))continue;const wt=it.slot==='weapon'?({longbow:'bow',mace:'staff',tome:'staff'}[it.wt]||it.wt):null;
    if(it.slot==='weapon'&&!WEAPON[wt])continue;const n=makeItem(Math.min(it.lvl||1,60),clamp(it.rar||0,0,4),it.slot,wt,null);n.s=Object.fromEntries(Object.entries(it.s||{}).filter(([k])=>ST.includes(k)||['crit','cd','ls'].includes(k)).map(([k,v])=>[k,k==='cd'?Math.round(v/2):v]));n.name=it.name||n.name;n.lock=it.lock;s.items.push(n);if(it.on===o.me&&fits(n,me))equip(me,n)}
  for(const k in o.cleared||{})if(o.cleared[k])s.cd[k]=Math.max(s.cd[k]||0,(o.cd||{})[k]||0);
  s.easyClears=TIER_NEED;s.mig=1;checkUnlocks(null);s.party=[me.id,...s.heroes.filter(h=>!h.main).slice(0,4).map(h=>h.id)];
  s.heroes.forEach(h=>{if(!h.main)autoEquip(h)});return s}
