// ===== battle engine =====
const EK={hp0:500,hp1:205,a0:50,a1:18,d0:45,d1:12,dm:[.7,2.15,1.8,1.7]};
const ROWS=['F','M','B'];
let UID=1;
const nm=u=>`<b class="${u.side?'e':'h'}">${esc(u.name)}</b>`;
const live=a=>a.filter(u=>u.hp>0);
function log(t){if(!B)return;B.log.push(t);if(B.log.length>60)B.log.shift()}

function mkHU(h,carry){const s=stats(h),c=carry||{};
  const u={side:0,uid:UID++,h,id:h.id,name:nameOf(h),cls:h.cls,key:h.key||null,main:!!h.main,lvl:h.lvl,s,max:s.hp,hp:c.hp!=null?Math.min(c.hp,s.hp):s.hp,
    bmax:{sta:s.sta,ene:s.ene},bar:{sta:c.sta!=null?c.sta:s.sta,ene:c.ene!=null?c.ene:s.ene},row:rowOf(h),fx:[],st:null,bl:0,blT:0,fes:0,shield:0,
    cd:{},last:null,pas:pasOf(h),imm:h.key?HEROES[h.key].imm:null,bleeder:h.key?!!HEROES[h.key].bleeder:false,moves:kitOf(h),
    basic:h.key?BASICS[h.key]:h.cls==='paladin'?BASICS.paladin:BASICS.cls,ess:new Set(essOf(h).map(e=>e.k)),essLvl:Math.max(1,...essOf(h).map(e=>e.lvl),1),first:1,parryCd:0,prio:0};
  u.cd.ult=h.key&&HEROES[h.key].ultcd||5;u.mainBar=u.bmax.sta>=u.bmax.ene?'sta':'ene';
  const ob=h.key&&HEROES[h.key].bars;if(ob==='sta'||ob==='ene'){const tot=s.sta+s.ene,o=ob==='sta'?'ene':'sta';u.oneBar=ob;u.mainBar=ob;u.bmax[ob]=tot;u.bmax[o]=0;
    u.bar[ob]=c[ob]!=null?Math.min(tot,c[ob]):tot;u.bar[o]=0}
  u.shots=0;return u}
function eRowOf(role,boss){return boss?'F':role==='A'?'M':role==='C'||role==='H'?'B':'F'}
function mkEU(f,L,boss,d){const el=EK.dm[d]||1,a=(EK.a0+EK.a1*(L-1))*f[4]*(boss?1:f[2]==='A'?.85:1)*el;
  const s={hp:Math.round((EK.hp0+EK.hp1*(L-1))*f[3]*(boss?1.6+.3*d:1)*el),atk:Math.round(a),sat:Math.round(a),def:Math.round((EK.d0+EK.d1*(L-1))*f[5]*el),sdf:Math.round((EK.d0+EK.d1*(L-1))*f[6]*el),spd:Math.round(f[7]*(1+.125*(L-1))),crit:5,cd:50,ls:0,dr:0,heal:0};
  let mvk=['atk',...f.slice(9)];if(d===0)mvk=mvk.slice(0,2);
  return{side:1,uid:UID++,name:f[0],fam:f[1],role:f[2],boss:!!boss,dt:f[8],lvl:L,s,max:s.hp,hp:s.hp,bar:{sta:999,ene:999},bmax:{sta:999,ene:999},row:eRowOf(f[2],boss),fx:[],st:null,bl:0,blT:0,fes:0,shield:0,
    cd:{},emv:mvk,ecd:{},last:null,pas:null,imm:null,ess:new Set(),first:1,prio:0,elite:d===3,diff:d}}

// ---- effective stats ----
const MULK={atk:1,def:1,sat:1,sdf:1,spd:1};
function S_(u,k,ign){let v=u.s[k]||0;let add=0;for(const f of u.fx)if(f.k===k&&!(ign==='neg'&&f.v<0)&&!(ign==='pos'&&f.v>0))add+=f.v;
  if(MULK[k]){v*=Math.max(.2,1+add);
    if(k==='def'||k==='sdf')v*=1+(u.sf||0)/100;if(k==='sat'&&u.af)v*=1+u.af/100;
    if(u.pas==='resolve'&&k==='atk')v*=1+.04*(u.res||0);
    if(u.pas==='laststand'&&k==='atk')v*=1+.1*(u.bl||0);if(u.dance){if(k==='atk'||k==='spd')v*=1.25;if(k==='def'||k==='sdf')v*=.75}
    if(u.pas==='stolenlight'&&(k==='atk'||k==='sat'))v*=1+Math.min(.3,.1*live(foesOf(u)).filter(t=>isSt(t,'burn')).length);
    if(k==='sat'&&isSt(u,'burn'))v*=.5;if(k==='atk'&&isSt(u,'freeze'))v*=.5;if(k==='spd'&&isSt(u,'para'))v*=.5}
  else{v+=add;if(k==='crit'&&u.de)v+=u.de;if(k==='ls'){if(u.dance)v+=10;if(u.pas==='bloodlust'){const r=u.hp/u.max;v+=r<.25?10:r<.5?6:r<.7?3:0}v+=u.tmpLs||0;v=Math.min(100,v)}if(k==='crit')v=Math.min(100,v)}
  return v}
const isSt=(u,k)=>u.st&&u.st.k===k;
const foesOf=u=>u.side?B.H:B.E,alliesOf=u=>u.side?B.E:B.H;

// ---- reach and targeting ----
function rowsAlive(list){return ROWS.filter(r=>list.some(x=>x.hp>0&&x.row===r))}
function reachN(u){return u.side?(u.role==='A'?3:u.role==='C'||u.role==='H'?2:1):CLASSES[u.cls].reach}
function reachable(u,any){const foes=live(foesOf(u)),rs=rowsAlive(foes),n=any?3:reachN(u),ok=rs.slice(0,n);return foes.filter(t=>ok.includes(t.row))}
function tauntOf(side){const t=B.tnt[side];return t&&t.t>0&&t.u.hp>0?t.u:null}
function frontRow(u){const foes=live(foesOf(u)),r=rowsAlive(foes)[0];return foes.filter(t=>t.row===r)}

// ---- damage ----
function scType(a,sc){if(a.main&&['atk','sat','grit','mix'].includes(sc))sc='adapt';
  if(sc==='auto')sc='adapt';
  if(sc==='adapt'){const x=S_(a,'atk'),y=S_(a,'sat');sc=Math.abs(x-y)<=.1*Math.max(x,y)?'mix':x>y?'atk':'sat'}return sc}
function rawDmg(a,t,m,sc,o){const K=40*a.lvl+40,A_=k=>S_(a,k,o.crit?'neg':null),pen=k=>{let p=0;if(k==='def'){if(a.ess.has('ashred'))p+=.1;if(a.ess.has('twin'))p+=.05}else{if(a.ess.has('sshred'))p+=.1;if(a.ess.has('twin'))p+=.05}
    p=Math.min(.4,p);if(k==='def'&&a.dance)p+=.1;if(k==='sdf'&&o.ignSdf)p+=o.ignSdf;if(o.penAdd)p+=o.penAdd;if(k==='sdf'&&o.penMod)p+=o.penMod;if(p>0&&t.ess.has('fortify'))p*=.85;let d=S_(t,k,o.crit?'pos':null)*(1-p);
    const flat=(k==='def'&&a.ess.has('abreak'))||(k==='sdf'&&a.ess.has('sbreak'))?3*a.essLvl:0;d=Math.max(0,d-flat*(t.ess.has('fortify')?.85:1));if(o.noDef)d=0;return d},
    f=(A,D)=>2.2*A*m*K/(K+D);
  if(sc==='atk')return{d:f(A_('atk'),pen('def')),phys:1};if(sc==='sat')return{d:f(A_('sat'),pen('sdf')),phys:0};
  if(sc==='def')return{d:f(A_('def'),pen('def')),phys:1};
  if(sc==='sdf')return{d:f(A_('sdf'),pen('sdf')),phys:0};
  if(sc==='grit'){const A=(A_('atk')+A_('sat'))/2,dd=pen('def'),ds=pen('sdf');return{d:f(A,Math.min(dd,ds)),phys:dd<=ds?1:0}}
  if(sc==='weak'){const x=A_('atk'),y=A_('sat'),dd=pen('def'),ds=pen('sdf');return{d:f(Math.max(x,y),Math.min(dd,ds)),phys:dd<=ds?1:0}}
  return{d:f(A_('atk'),pen('def'))/2+f(A_('sat'),pen('sdf'))/2,phys:.5}}

// returns damage dealt (0 = blocked/missed)
function hit(a,t,m,o={}){
  if(!t||t.hp<=0||a.hp<=0)return 0;
  if(o.single&&!o.counter&&a.side!==t.side&&B.nz){const z=B.nz[t.side];if(z&&z.t>0&&z.u.hp>0&&z.u!==t){const s0=scType(a,o.sc||'atk');if(s0==='sat'||s0==='sdf'){log(`${nm(z.u)} pulls the spell onto himself`);t=z.u}}}
  if(t.nzT>0)o={...o,penMod:-.1};
  if(t.block>0){log(`${nm(t)} blocks the attack`);return 0}
  if(t.smoke>0&&o.single&&!o.counter&&Math.random()<.4){log(`${nm(a)} misses ${nm(t)} in the smoke`);return 0}
  if(t.dodge&&!o.sure&&!o.dot){const ok=Math.random()*100<t.dodge;t.dodge=0;if(ok){log(`${nm(t)} dodges`);return 0}}
  const sc=scType(a,o.sc||'atk');const rv=B.raven&&B.raven[a.side]===t.uid;let crit=false;
  if(o.forceCrit)crit=true;else if(o.canCrit&&((a.sureCrit&&o.basic)||Math.random()*100<S_(a,'crit')+(a.spot>0&&rv?10:0))){crit=true;if(o.basic)a.sureCrit=0}
  let{d,phys}=rawDmg(a,t,m,sc,{ignSdf:o.ignSdf,noDef:o.noDef,crit,penAdd:o.penAdd,penMod:o.penMod});
  d*=R(.92,1.08);
  if(a.side===0&&ROWPEN[a.cls])d*=ROWPEN[a.cls][a.row]||1;if(o.aoe)d*=AOEROW[t.row]||1;
  if(o.ability&&a.ess.has('mastery'))d*=1.12;if(o.basic&&a.ess.has('edge'))d*=1.15;
  if(a.ess.has('execute')&&t.hp<t.max*.4)d*=1.3;if(a.first&&a.ess.has('opening'))d*=1.6;a.first=0;
  if(a.pas==='static'&&isSt(t,'para'))d*=1.1;
  if(a.pas==='requiem'&&isSt(t,'sleep'))d*=1.25;if(rv&&a.pas!=='omen')d*=1.1;if(t.bounty&&t.bounty.t>0&&t.bounty.side===a.side&&t.bounty.by!==a.uid)d*=1.1;
  if(t.pas==='nullbrand'&&phys<1)d*=1-.15*(1-phys);
  if(crit)d*=1+(S_(a,'cd')+(o.cdAdd||0))/100;
  let dr=(crit?0:S_(t,'dr')+(t.pas==='resolve'?4*(t.res||0):0))+(t.s.dr||0)+(alliesOf(t).some(x=>x.hp>0&&x.ess.has('radaura'))?5:0);dr=Math.min(25,dr);d*=1-dr/100;
  if(t.mirror>0&&phys&&!crit)d*=1-.25*phys;
  // Sara's parry
  if(t.pas==='comeatme'&&o.single&&!o.counter&&t.parryCd<=0&&d>=t.max*.05){t.parryCd=t.furyT>0?1:2;log(`${nm(t)} parries`);counter(t,a,.35);return 0}
  if(t.pas==='bedrock')d=Math.min(d,t.max*(t.bedrock15>0?.15:.25));
  d=Math.max(1,Math.round(d));
  if(t.thornT>0&&!o.counter&&a.hp>0&&t.bl>0){const r=Math.round(d*Math.min(.25,.05*t.bl));if(r>0){d-=r;takeDmg(a,r);log(`${nm(a)} is pricked by thorns for ${r}`)}}
  if(t.sshield>0&&phys<1){const ab=Math.min(t.sshield,Math.round(d*(1-phys)));t.sshield-=ab;d-=ab;if(ab)log(`${nm(t)}'s spellward absorbs ${ab}`)}
  // Papa Bear
  if(t.side===0&&t.pas!=='papabear'&&t.hp<t.max*.4){const ab=B.H.find(x=>x.hp>0&&x.pas==='papabear');if(ab){const part=Math.round(d*.3);d-=part;takeDmg(ab,Math.round(part*.8),true);log(`${nm(ab)} takes ${Math.round(part*.8)} for ${nm(t)}`)}}
  const dealt=takeDmg(t,d);a.lastHit=d;
  log(`${nm(a)} hits ${nm(t)} for <b>${d}</b>${crit?' (critical)':''}`);
  B.fl.push({uid:t.uid,t:'-'+d,c:crit?'#ffd166':'#ff8a65'});
  if(isSt(a,'freeze')&&a.hp>0&&!B.czDone.has(a.uid)&&live(foesOf(a)).some(x=>x.pas==='crystal')){B.czDone.add(a.uid);const x=Math.round(a.max*.05);takeDmg(a,x);log(`Crystal thorns pierce ${nm(a)} for ${x}`)}
  if(t.pas==='deadeye')t.de=0;
  if(t.veil&&a.side!==t.side&&a.hp>0){t.veil=0;bleed(t,a)}
  if(t.pas==='resolve'&&t.hp>0)t.res=Math.min(5,(t.res||0)+1);
  if(t.pas==='nullbrand'&&phys<1&&a.hp>0){if(!a.dance){a.fx=a.fx.filter(f=>!f.brand);a.fx.push({k:'sat',v:-.15,n:2,brand:1})}}
  if(a.pas==='omen'&&o.single&&t.hp>0){B.raven=B.raven||{};B.raven[a.side]=t.uid}
  const ls=S_(a,'ls');if(ls>0&&a.hp>0)healRaw(a,d*ls/100,true);
  // reflect
  let rf=(t.ess.has('thorns')?.25:0)+(t.reflectT>0?t.reflect:0)+(t.molten>0?.15:0);if(rf>0&&!o.counter&&a.hp>0){const r=Math.round(d*Math.min(.5,rf));takeDmg(a,r);log(`${nm(a)} takes ${r} reflected`)}
  if(a.ess.has('fester'))t.fes=2;if(t.ess.has('fester'))a.fes=2;
  if(a.pas==='venomblood'&&isSt(t,'poison')&&t.hp>0){const x=Math.round(t.max*Math.min(.1,t.st.n/100));takeDmg(t,x);log(`Venom burns ${nm(t)} for ${x}`)}
  if(a.pas==='static'&&t.hp>0)addStatic(t);
  if(crit&&a.pas==='huntersmark'&&!B.bledThis.has(t.uid))bleed(a,t);
  if(t.rod>0){if(t.pas==='static')addStatic(a);else addFx(a,'spd',-.1,2)}
  if(t.pas==='headbutt'&&phys===1&&!o.counter&&t.hp>0&&a.hp>0&&isMelee(a)&&!B.hbDone.has(a.uid)){B.hbDone.add(a.uid);log(`${nm(t)} headbutts ${nm(a)}`);hit(t,a,.15,{sc:'atk',canCrit:1,counter:1});if(a.hp>0)setStatus(a,'sleep',.1)}
  // counters (Bring It On, Fury, Soft Spot)
  if(o.single&&!o.counter&&a.hp>0){if(t.ctrT>0&&t.hp>0)counter(t,a,t.ctr);
    const sp=alliesOf(t).find(x=>x.hp>0&&x.soft&&x.soft.t>0&&x.soft.id===t.uid&&x!==t);if(sp)counter(sp,a,.35)}
  B.dmgDone=(B.dmgDone||0)+(a.side?0:d);
  return Math.max(1,dealt||d)}
const isMelee=a=>a.side?['F','T','A'].includes(a.role):['warrior','paladin','berserker','rogue'].includes(a.cls);
function counter(u,t,m){if(u.hp<=0||t.hp<=0)return;log(`${nm(u)} counters`);hit(u,t,m,{sc:'atk',canCrit:1,counter:1})}
function takeDmg(t,d,quiet){let x=d;if(t.shield>0){const a=Math.min(t.shield,x);t.shield-=a;x-=a;if(t.shield<=0)t.oathOn=0}
  if(x<=0)return d;
  if(t.pas==='unyielding'&&!t.uny&&t.hp-x<t.max*.2&&t.hp>t.max*.2){t.uny=1;t.shield+=Math.round(t.max*.15);log(`${nm(t)} is <b>Unyielding</b>`);const a=Math.min(t.shield,x);t.shield-=a;x-=a}
  if(t.undying>0&&t.hp-x<1){x=Math.max(0,t.hp-1)}
  t.hp=Math.max(0,t.hp-x);if(t.hp<=0){log(`${nm(t)} falls`);t.st=null;t.bl=0}return d}
function healRaw(u,amt,quiet){if(u.hp<=0)return 0;if(u.fes>0)amt*=.5;if(u.ess.has('vigor'))amt*=1.25;amt=Math.round(Math.min(amt,u.max-u.hp));if(amt<=0)return 0;u.hp+=amt;if(!quiet){log(`${nm(u)} recovers ${amt}`);B.fl.push({uid:u.uid,t:'+'+amt,c:'#7ee08a'})}return amt}
function heal(src,u,amt){if(u.hp<=0)return 0;amt*=1+(src.s.heal||0)/100;if(src.side===0&&ROWPEN[src.cls])amt*=ROWPEN[src.cls][src.row]||1;if(src.pas==='harmony'&&u.hp<u.max*.3)amt*=1.25;
  if(src.side===0&&Math.random()*100<S_(src,'crit'))amt*=1+S_(src,'cd')/200;const got=healRaw(u,amt);if(src.ess.has('wardlight')&&got>0)u.shield+=Math.round(got*.15);return got}
function addFx(u,k,v,n){if(v<0&&u.dance)return;u.fx.push({k,v,n})}
function setStatus(t,k,ch,o={}){if(!t||t.hp<=0)return false;if(t.block>0)return false;  if(Math.random()>ch)return false;if(t.imm===k){log(`${nm(t)} is immune to ${STS[k].n.toLowerCase().replace('ed','')}`);return false}
  if(t.pas==='laststand'&&(t.bl||0)<5){t.bl=(t.bl||0)+1;t.blT=3;log(`${nm(t)} turns ${STS[k].n.toLowerCase()} into Bleed (${t.bl})`);return false}
  if(t.st){if(ch>=1)log(`${nm(t)} is already ${STS[t.st.k].n.toLowerCase()}`);return false}
  t.st={k,n:1,t:0};t.stat=0;log(`${nm(t)} is <b style="color:${STS[k].c}">${STS[k].n}</b>`);return true}
function blockTurn(u){u.block=99;u.blockTurn=1;log(`${nm(u)} braces to block everything`)}
function vInc(u,t){return (u.lockT>0?2:1)*(t&&t.bounty&&t.bounty.t>0&&t.bounty.by===u.uid?2:1)}
function vOpts(u,inc){if(u.reload)return{lethal:false,o:{penAdd:.3}};const lethal=!!u.lethalC||(u.shots||0)+inc>=7;return{lethal,o:lethal?{penAdd:.3,forceCrit:1,cdAdd:70}:{penAdd:Math.min(.3,.05*(u.shots||0))}}}
function vAfter(u,inc,lethal,landed){if(u.reload)return;
  if(lethal){if(!u.lethalC)u.carry=Math.max(0,(u.shots||0)+inc-7);u.shots=7;
    if(landed){u.lethalC=0;u.reload=1;log(`${nm(u)} fires the <b>Last Round</b>`)}else{u.lethalC=1;log(`The Last Round is still loaded`)}}
  else u.shots=(u.shots||0)+inc}
function vFire(u,t,m,o={}){const inc=vInc(u,t),v=vOpts(u,inc);const d=hit(u,t,m,{sc:'atk',...o,...v.o});vAfter(u,inc,v.lethal,d>0);return d}
function vRow(u,t0){const inc=vInc(u,t0),v=vOpts(u,inc);let any=0;B.bledThis=new Set();
  for(const x of live(foesOf(u)).filter(x=>x.row===t0.row)){const d=hit(u,x,.3,{sc:'atk',ability:1,aoe:1,...v.o});if(d>0){any=1;if(Math.random()<.5)silence(x)}}
  vAfter(u,inc,v.lethal,any)}
function addStatic(t){if(t.hp<=0||t.st)return;t.stc=(t.stc||0)+1;if(t.stc>=3){t.stc=0;setStatus(t,'para',1)}}
function bleed(a,t){if(t.hp<=0)return;B.bledThis.add(t.uid);t.bl=Math.min(t.pas==='laststand'?5:3,(t.bl||0)+1);t.blT=3;log(`${nm(t)} bleeds (${t.bl})`)}
function cleanse(u,all){if(u.st){if(u.st.k==='poison'){u.st.fade=2}else u.st=null}if(u.pas!=='laststand'){u.bl=0;u.blT=0}u.fx=u.fx.filter(f=>f.v>=0||f.k==='dr');if(all)u.fes=0;log(`${nm(u)} is cleansed`)}
function silence(t){if(t.silImm>0||t.hp<=0)return;t.sil=1;log(`${nm(t)} is Silenced`)}

// ---- move context ----
function ctx(u,mvd,t){const c={u,t,m:mvd,
  hit:(x,m,o={})=>hit(u,x,m,{sc:mvd.sc,ability:1,aoe:o.aoe!=null?o.aoe:mvd.tgt==='foes'||mvd.tgt==='frontrow',single:o.single!=null?o.single:mvd.tgt==='foe'||mvd.tgt==='auto',sure:mvd.sure,canCrit:mvd.crit||o.crit,ignSdf:o.ignSdf,noDef:u.pas==='ambush'&&!u.ambushed}),
  foes:()=>live(foesOf(u)),allies:()=>live(alliesOf(u)),frontRow:()=>frontRow(u),lowest:()=>{const r=reachable(u);return r.sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]},
  each:(list,fn)=>{for(const x of [...list])if(x.hp>0)fn(x)},
  buff:(x,k,v,n)=>addFx(x,k,v,n),debuff:(x,k,v,n)=>{if(x.block>0)return;addFx(x,k,v,n)},
  heal:(x,a)=>heal(u,x,a),healPow:m=>S_(u,'sat')*m*4+S_(u,'sdf')*m*2,shield:(x,a)=>{let s=a*(u.side===0&&ROWPEN[u.cls]?ROWPEN[u.cls][u.row]||1:1);if(u.pas==='harmony'&&x.hp<x.max*.3)s*=1.25;x.shield+=Math.round(s);log(`${nm(x)} gains a ${Math.round(s)} shield`)},
  taunt:(x,n)=>{B.tnt[x.side]={u:x,t:n};log(`${nm(x)} taunts the enemy`)},cleanse:(x,all)=>cleanse(x,all),selfDmg:(x,a)=>takeDmg(x,Math.round(a)),
  status:(x,k,ch)=>setStatus(x,k,ch),isSt:(x,k)=>isSt(x,k),has:p=>u.pas===p,static:x=>addStatic(x),bleed:x=>bleed(u,x),fester:x=>{if(x.hp>0&&!(x.block>0))x.fes=2},
  silence:x=>silence(x),stat:(x,k)=>S_(x,k),log:t=>log(t),nm:x=>nm(x),
  pull:x=>{if(x.pas==='bedrock'){log(`${nm(x)} can't be moved`);return}x.row='F';log(`${nm(x)} is dragged to the front`)},
  swap:x=>{const next={F:'M',M:'B',B:'B'}[x.row];const o=live(alliesOf(x)).find(y=>y!==x&&y.row===next);if(x.pas==='bedrock')return;const r0=x.row;
    if(o&&next!==r0){o.row=r0;o.swapBack={row:next,t:2}}x.swapBack={row:r0,t:2};x.row=next;log(`${nm(x)} is pushed back`)},
  freeBasic:()=>{const ts=reachable(u);if(ts.length)doBasic(u,pick(ts))}};return c}

// ---- costs ----
function barOf(u,mvd){if(u.side)return null;if(u.oneBar)return u.oneBar;const borrowed=u.main&&!CLASS_KIT[u.cls].includes(mvd.id);if(borrowed||!mvd.sc)return u.mainBar;
  const sc=scType(u,mvd.sc);return sc==='atk'||sc==='def'?'sta':sc==='sat'||sc==='sdf'?'ene':'mix'}
function costOf(mvd){return TIERC[mvd.tier]}
function canUse(u,id){const m=MOVES[id];if(!m)return false;if(u.last===id)return'Used last turn';if(m.tier==='U'&&(u.cd.ult||0)>0)return`Ready in ${u.cd.ult}`;
  if(m.once&&u.usedOnce)return'Used this stage';if(u.sil)return'Silenced';if(m.tgt==='ally'&&m.af&&!live(alliesOf(u)).some(x=>m.af(u,x)))return'No target';const c=costOf(m),b=barOf(u,m);if(b==='mix'){if(u.bar.sta<c/2||u.bar.ene<c/2)return'Not enough';}else if(u.bar[b]<c)return'Not enough';return true}
function pay(u,m){const c=costOf(m),b=barOf(u,m);if(b==='mix'){u.bar.sta-=c/2;u.bar.ene-=c/2}else u.bar[b]-=c}
function needTarget(m){return m.tgt==='foe'?'foe':m.tgt==='ally'?'ally':null}
function targets(u,m){if(m.tgt==='foe'){const tn=u.duskT>0?null:tauntOf(1-u.side);if(tn&&!m.any)return[tn];return reachable(u,m.any)}if(m.tgt==='ally'){const l=live(alliesOf(u));return m.af?l.filter(x=>m.af(u,x)):l}return[]}

function doMove(u,id,t){const m=MOVES[id];
  if(m.tgt==='ally'){const ok=targets(u,m);if(!ok.includes(t))t=ok[0];if(!t){const f=pick(reachable(u));if(f)doBasic(u,f);return}}
  if(m.tgt==='foe'&&(!t||t.hp<=0)){t=pick(targets(u,m));if(!t)return}
  pay(u,m);u.last=id;if(m.tier==='U')u.cd.ult=m.cd||5;u.lastSp=!!(m.sc&&['sat','sdf'].includes(scType(u,m.sc)));
  log(`${nm(u)} uses <b>${m.n}</b>`);B.bledThis=new Set();B.czDone=new Set();B.hbDone=new Set();m.run(ctx(u,m,t));if(u.pas==='ambush')u.ambushed=1;
  if(u.pas==='arcane'&&m.sc&&scType(u,m.sc)!=='atk')u.af=Math.min(15,(u.af||0)+3);afterAct(u)}
function doBasic(u,t){const b=u.basic,hits=b.hits||1;B.bledThis=new Set();B.czDone=new Set();B.hbDone=new Set();
  if(!u.side&&u.bar){u.bar.sta=Math.min(u.bmax.sta,u.bar.sta+20);u.bar.ene=Math.min(u.bmax.ene,u.bar.ene+20)}
  u.lastSp=!!(b.sc&&['sat','sdf'].includes(scType(u,b.sc)));
  if(b.twin){if(u.reload){u.reload=0;u.shots=u.carry||0;u.carry=0;log(`${nm(u)} reloads`);u.last=null;return}
    log(`${nm(u)} fires a <b>Twin Shot</b>`);vFire(u,t,b.m,{basic:1,single:1,canCrit:1});
    const fo=live(foesOf(u)),pool=fo.filter(x=>x!==t&&x.row===t.row);let t2=pick(pool.length?pool:reachable(u).filter(x=>x!==t));if(!t2)t2=t.hp>0?t:pick(reachable(u));
    if(t2)vFire(u,t2,b.m,{basic:1,single:1,canCrit:1});u.last=null;return}
  let landed=0;for(let i=0;i<hits;i++)if(t.hp>0&&hit(u,t,b.m,{sc:b.sc,basic:1,single:1,canCrit:1}))landed=1;
  if(b.gentle&&landed&&t.hp>0){bleed(u,t);const got=u.lastHit||0;if(got)healRaw(u,got*.05*(t.bl||0))}
  if(b.rcleave&&landed){const fo=live(foesOf(u)).filter(x=>x!==t),nx={F:'M',M:'B'}[t.row];const a1=pick(fo.filter(x=>x.row===t.row));if(a1)hit(u,a1,b.rcleave,{sc:b.sc,basic:1});
    const a2=nx&&pick(fo.filter(x=>x.row===nx));if(a2)hit(u,a2,b.rcleave,{sc:b.sc,basic:1})}
  if(b.cleave){const o=live(foesOf(u)).find(x=>x!==t&&x.row===t.row);if(o&&hit(u,o,b.cleave,{sc:b.sc,basic:1,canCrit:1}))setStatus(o,'poison',.05)}
  if(u.pas==='venomblood'&&landed&&t.hp>0)setStatus(t,'poison',.15);
  u.last=null;afterAct(u)}
function afterAct(u){}

// ---- enemy AI ----
function enemyAct(u){const tn=tauntOf(0),reach=reachable(u),H=live(B.H);if(!H.length)return;
  const smart=u.diff>=2,pickT=list=>{if(!list.length)return null;if(smart){const heal=list.find(x=>x.cls==='bard');if(heal&&Math.random()<.4)return heal;return list.sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]}return pick(list)};
  const ready=u.emv.slice(1).filter(k=>!(u.ecd[k]>0));const useMove=ready.length&&Math.random()<.55;const k=useMove?pick(ready):u.emv[0];const m=EMV[k];
  if(useMove)u.ecd[k]=2;const stOK=u.diff>0;
  log(`${nm(u)} uses <b>${m.n}</b>`);B.bledThis=new Set();B.czDone=new Set();B.hbDone=new Set();
  const sc=m.basic?(u.dt==='S'?'sat':'atk'):m.sp?'sat':'atk',ally=live(B.E);u.lastSp=sc==='sat'&&!!(m.m||m.st);
  if(m.selfBuff){for(const[k2,v]of m.selfBuff)addFx(u,k2,v,2);if(m.taunt)B.tnt[1]={u,t:m.taunt};if(m.reflect){u.molten=2}return}
  if(m.aoeDeb){for(const h of H)if(!(h.block>0))for(const[k2,v]of m.aoeDeb)addFx(h,k2,v,2);return}
  if(m.heal){const w=ally.sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];healRaw(w,S_(u,'sat')*2.5);if(stOK&&w.st&&Math.random()<.5)cleanse(w);return}
  let ts;if(m.aoe)ts=H;else if(m.front)ts=frontRow(u);else{let pool=tn?[tn]:m.back&&H.some(x=>x.row!=='F')?H.filter(x=>x.row!=='F'):reach;if(m.low)pool=[...pool].sort((a,b)=>a.hp-b.hp).slice(0,1);ts=[pickT([...pool])].filter(Boolean)}
  for(const t of ts){let ok=true;if(m.m){ok=hit(u,t,m.m,{sc,single:!m.aoe&&!m.front,aoe:m.aoe||m.front,canCrit:0})>0;if(ok&&m.ls)healRaw(u,u.max*.04)}
    if(!ok)continue;if(m.deb)addFx(t,m.deb[0],m.deb[1],2);if(stOK){if(m.st)setStatus(t,m.st,m.ch);if(m.bleed&&!(t.block>0))bleed(u,t);if(m.fester)t.fes=2;if(m.silence)silence(t)}}}

// ---- hero auto AI (deliberately simple) ----
function heroAuto(u){const ts=reachable(u),tn=u.duskT>0?null:tauntOf(1);const pickT=()=>tn||pick(ts);if(!ts.length)return null;
  if(u.reload)return{basic:1,t:pickT()};
  const ult=u.moves[4];if(canUse(u,ult)===true){const m=MOVES[ult];return{id:ult,t:m.tgt==='foe'?pickT():m.tgt==='ally'?pick(targets(u,m)):null}}
  const dmg=u.moves.slice(0,4).filter(id=>MOVES[id].sc&&(MOVES[id].tgt==='foe'||MOVES[id].tgt==='foes'||MOVES[id].tgt==='frontrow'||MOVES[id].tgt==='auto')&&canUse(u,id)===true);
  if(dmg.length&&Math.random()<.7){const id=pick(dmg);return{id,t:MOVES[id].tgt==='foe'?pickT():null}}
  return{basic:1,t:pickT()}}
// smarter AI used only for balance simulations
function heroSmart(u){const H=live(B.H),ts=reachable(u),tn=u.duskT>0?null:tauntOf(1);if(!ts.length)return null;const lowT=()=>tn||[...ts].sort((a,b)=>a.hp-b.hp)[0];
  if(u.reload)return{basic:1,t:lowT()};
  const ok=id=>canUse(u,id)===true;const ms=u.moves;const hurt=H.filter(x=>x.hp<x.max*.5),sts=H.filter(x=>x.st||x.bl);
  if(ok(ms[4])){const m=MOVES[ms[4]];return{id:ms[4],t:m.tgt==='foe'?lowT():m.tgt==='ally'?targets(u,m)[0]:null}}
  for(const id of ms.slice(0,4)){const m=MOVES[id];if(!ok(id))continue;
    if(/heal|Heals/.test(m.d)&&m.tgt==='allies'&&hurt.length>=2)return{id};
    if(/[Cc]leanses/.test(m.d)&&m.tgt==='ally'&&sts.length)return{id,t:sts[0]};
    if(/[Tt]aunts/.test(m.d)&&!tauntOf(0)&&u.hp>u.max*.5&&u.row==='F')return{id};
    if(id==='slumber'){const x=targets(u,m).filter(x=>x.hp<x.max*.35)[0];if(x)return{id,t:x}}
    if(id==='unbind'){const x=targets(u,m).filter(x=>x.st||x.bl)[0];if(x)return{id,t:x}}
    if(id==='spellward'){const x=targets(u,m).filter(x=>x.hp<x.max*.7&&!(x.sshield>0))[0];if(x)return{id,t:x}}
    if(id==='ironoath'&&u.hp<u.max*.85&&!(u.shield>0))return{id};
    if((id==='bloodrage'||id==='spotlight'||id==='smoke'||id==='duskstep'||id==='royalchallenge')&&Math.random()<.25)return{id,t:m.tgt==='ally'?pick(targets(u,m)):m.tgt==='foe'?lowT():null};}
  const dmg=ms.slice(0,4).filter(id=>ok(id)&&MOVES[id].sc);if(dmg.length&&Math.random()<.8){const id=pick(dmg);return{id,t:MOVES[id].tgt==='foe'?lowT():null}}
  return{basic:1,t:lowT()}}

// ---- one round ----
function order(){const all=live([...B.H,...B.E]);return all.map(u=>[u,u.prio||0,S_(u,'spd'),Math.random()]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]||b[3]-a[3]).map(x=>x[0])}
async function takeTurn(u){if(u.hp<=0||!live(B.H).length||!live(B.E).length)return;B.cur=u;u.prio=0;
  if(u.blockTurn){u.block=0;u.blockTurn=0}u.tc=(u.tc||0)+1;
  if(u.pas==='steadfast')u.sf=Math.min(7,(u.sf||0)+1);
  if(isSt(u,'sleep')){u.st.t++;const w=u.st.fixed?(u.st.t>u.st.fixed?1:0):u.st.t===1?0:u.st.t===2?.5:u.st.t===3?.8:1;if(Math.random()<w){u.st=null;log(`${nm(u)} wakes up`)}else{log(`${nm(u)} is fast asleep`);await B.draw();return}}
  u.acted=0;
  if(u.side===1){enemyAct(u)}else{let c;const silenced=!!u.sil;
    if(B.choose&&!B.auto)c=await B.choose(u);else c=(B.ai||heroAuto)(u);
    if(c&&c.quit){B.quit=1;return}
    if(!c)return;
    if(c.basic||silenced||!c.id||canUse(u,c.id)!==true){const t=c.t&&c.t.hp>0?c.t:pick(reachable(u));if(t)doBasic(u,t)}
    else doMove(u,c.id,c.t);
    if(silenced){u.sil=0;u.silImm=2}}
  u.acted=1;
  if(u.pas==='deadeye')u.de=Math.min(10,(u.de||0)+2);
  await B.draw()}
function endRound(){const all=[...B.H,...B.E];
  for(const u of all){if(u.hp<=0)continue;
    if(u.st&&u.st.k==='poison'){const n=u.st.fade?Math.max(0,u.st.n-1):u.st.n;if(n>0){const d=Math.round(u.max*n/32);takeDmg(u,d);log(`${nm(u)} takes ${d} poison`);B.fl.push({uid:u.uid,t:'-'+d,c:'#9ccc65'})}
      if(u.st){if(u.st.fade){u.st.n=n;u.st.fade--;if(u.st.fade<=0||n<=0)u.st=null}else u.st.n=Math.min(16,u.st.n+1)}}
    if(u.hp>0&&u.bl>0){const d=Math.round(u.max*(u.pas==='laststand'?.03:.05)*u.bl);takeDmg(u,d);log(`${nm(u)} bleeds for ${d}`);u.blT--;if(u.blT<=0)u.bl=0}
    if(u.hp>0&&u.ess.has('regen'))healRaw(u,u.max*.05,true);
    for(const f of u.fx)f.n--;u.fx=u.fx.filter(f=>f.n>0);
    for(const k of['fes','block','mirror','reflectT','rod','bedrock15','ctrT','furyT','molten','silImm','parryCd','smoke','lockT','undying','duskT','spot','nzT','thornT'])if(u[k]>0)u[k]--;
    if(u.bounty&&u.bounty.t>0)u.bounty.t--;
    if(u.soft&&u.soft.t>0)u.soft.t--;if(u.swapBack){u.swapBack.t--;if(u.swapBack.t<=0){u.row=u.swapBack.row;u.swapBack=null}}
    if(u.cd.ult>0)u.cd.ult--;for(const k in u.ecd||{})if(u.ecd[k]>0)u.ecd[k]--;
    if(!u.side){const r=10+(u.ess.has('clarity')?5:0);u.bar.sta=Math.min(u.bmax.sta,u.bar.sta+r);u.bar.ene=Math.min(u.bmax.ene,u.bar.ene+r)}}
  for(const s of[0,1])if(B.tnt[s]){B.tnt[s].t--;if(B.tnt[s].t<=0)B.tnt[s]=null}
  for(const s of[0,1])if(B.nz&&B.nz[s]){B.nz[s].t--;if(B.nz[s].t<=0)B.nz[s]=null}}
function autoPrio(u,pm){if(pm.includes('lastdance')&&(u.hp<u.max*.75||Math.random()<.4))return{id:'lastdance'};if(pm.includes('lockdown'))return{id:'lockdown'};if(pm.includes('bounty')&&(u.hp<u.max*.6||Math.random()<.3)){const ts=reachable(u,true);return{id:'bounty',t:[...ts].sort((a,b)=>b.hp-a.hp)[0]}}return null}
async function prioWindow(ord){const done=new Set();for(const u of ord){if(u.side||u.hp<=0)continue;const i=ord.indexOf(u);if(!ord.slice(0,i).some(x=>x.side))continue;
    const pm=u.moves.filter(id=>MOVES[id].prio&&canUse(u,id)===true);if(!pm.length||isSt(u,'sleep')||u.sil)continue;
    let c=B.choose&&!B.auto?await B.choose(u,{prio:pm}):autoPrio(u,pm);if(c&&c.quit){B.quit=1;return done}
    if(c&&c.id&&pm.includes(c.id)){B.cur=u;doMove(u,c.id,c.t);u.prio=0;if(u.blockTurn)u.blockPre=1;done.add(u);await B.draw()}}return done}
async function fight(){B.round=0;B.tnt={0:null,1:null};B.nz={0:null,1:null};B.raven={};B.fl=[];B.bledThis=new Set();B.czDone=new Set();B.hbDone=new Set();
  while(live(B.H).length&&live(B.E).length&&B.round<60){B.round++;
    const ord=order(),pre=await prioWindow(ord);if(B.quit)return'quit';
    for(const u of ord){if(pre.has(u)){u.tc=(u.tc||0)+1;continue}await takeTurn(u);if(B.quit)return'quit';if(!live(B.H).length||!live(B.E).length)break}
    endRound();await B.draw()}
  return live(B.H).length&&!live(B.E).length?'win':'loss'}
