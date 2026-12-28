// ===== events, patches, start =====
const PATCHES=[
 {v:'0.20.0',d:'28 Dec 2026',n:['The third banner: Astrid, the Last Dancer (Warrior). Statuses that land on her turn into Bleed, and every Bleed stack makes her stronger. Her ultimate, Last Dance, has priority, works once per stage and trades armour for power; her card changes to show her without armour.','Faster unlocks: the starting seven join after any 5 cleared runs. The second batch joins after 5 clears on Medium or harder in the Bandit Hideout or any later region. Astrid joins after 5 clears on Hard or harder in the Sunken Crypt or any later region. Past clears count.','Battle cards now show more effects at a glance: Violet\'s shot count, Jonathan\'s Resolve, Paul\'s Spellward, Lockdown, Thorns and more.']},
 {v:'0.19.0',d:'28 Dec 2026',n:['The second banner: seven new heroes join after 10 Medium clears in the Bandit Hideout. Azariah, the Dusk Lantern (Rogue, Burn); Violet, Last Round (Ranger, a 7-shot ramp); Zuree, the Hollow Bell (Mage, Sleep); Jonathan, the Crownless (Warrior, tank with an execute); Paul, the Unbound (Paladin, anti-mage); Mortikah, the Raven Diva (Bard, Freeze and her raven Alchemy); Bjorn, the Iron Skull (Berserker, Headbutt).','Priority moves: when a foe is faster this round, Violet can use Bounty or Lockdown before anyone acts.','Weapons for everyone: any hero can equip any weapon. Weapons drop in every type, and Equip best considers them all.','One bar per hero: heroes whose moves only use Stamina or only Energy now have a single, bigger bar. Sidd, Azariah and your own hero keep both.','Penetration: the 40% cap now applies only to essences; penetration from abilities stacks on top.','Sidd: Sandstorm Step\'s guaranteed crit now waits for his next basic attack only. He no longer gains damage from bleeding himself.']},
 {v:'0.18.9',d:'23 Dec 2026',n:['Critical hits now work like in Pokémon: a crit ignores the attacker\'s lowered ATK or SP.ATK, the target\'s raised DEF or SP.DEF, and temporary damage reduction from abilities (such as Lightning Rod, Hold the Pass or Mirror Crystal). Statuses like Burn and Freeze still apply, and so do shields, Block, Bedrock and damage reduction from gear and essences.']},
 {v:'0.18.8',d:'23 Dec 2026',n:['Formation limits: at most 3 heroes in the front row, 3 in the middle and 2 in the back. A row can hold just one hero. Full rows are greyed out in the row picker.','Warnings: picking a row where a hero is weaker tells you how much, party cards show a warning, and before a battle you get a reminder with Fight anyway or Fix formation.']},
 {v:'0.18.7',d:'23 Dec 2026',n:['Fixed: on a computer, hovering over moves in battle was unreliable and the details box pushed the moves down, so it kept showing the wrong move. The box now floats above the moves without moving anything, and it follows whichever move your mouse is on.']},
 {v:'0.18.6',d:'23 Dec 2026',n:['Auto battle on Easy and Medium now covers the boss as well, once you have cleared that region and difficulty by hand. Hard and Extreme bosses are still fought by hand.']},
 {v:'0.18.5',d:'23 Dec 2026',n:['Medium is a little harder.','Company: new buttons to equip the best gear for the whole party, or the whole bench, in one tap.','Battle: tapping a difficulty now shows what you can win there first: gold, item odds by rarity, Epic and Legendary chances, essences and Mirror Mirror, plus first and perfect clear bonuses.','Fixed: Epic gear could never drop in battle. It now drops on Hard and Extreme as intended.']},
 {v:'0.18.4',d:'23 Dec 2026',n:['Row placement matters again for your heroes. Warriors and Paladins deal 85% from the middle row and 60% from the back; Berserkers deal 60% from the back; Rogues 75% from the back. Rangers, Mages and Bards have no penalty. The penalty also applies to their heals and shields.','Area attacks hit rows further back for less: 100% front, 85% middle, 70% back.','Hero pages now explain every basic attack in full, including its scaling (for example, Sara\'s Twin Slash hits twice for 50% ATK each).','Your hero\'s ability slots now list every choice with its full description, so you can read each move before you pick it.']},
 {v:'0.18.3',d:'23 Dec 2026',n:['In battle, hold a move on your phone (or hover over it on a computer) to see exactly what it does: damage and what it scales with, targets, cost, cooldown and extra effects.','Tapping a move you can\'t use right now shows why instead of doing nothing.']},
 {v:'0.18.2',d:'23 Dec 2026',n:['Stat points: every stat now shows how many points are in it and how many you are adding, plus a preview of the new value.','Every stat has its own − and + buttons. Nothing is saved until you press Confirm, and Undo all clears what you added.','Auto-assign now only suggests points: you see where they go and still need to press Confirm (or Undo).']},
 {v:'0.18.1',d:'23 Dec 2026',n:['Injuries are gone. A hero who falls is back on their feet after the battle, so you can never get stuck with nobody able to fight.','Your own hero is never out of action, in either mode. In Hardcore only your other heroes can be lost for good.','Anyone who was injured has recovered.']},
 {v:'0.18.0',d:'23 Dec 2026',n:['The big rework. Banners and Blades is now built around unique heroes instead of random recruits.',
  'Seven heroes: Voltaria (Warrior), Trutheenah (Rogue), Zenera (Mage), Anthony (Bard), Theron (Paladin), Sidd (Ranger) and Sara (Berserker), each with their own art, stats, passive, 4 abilities and an ultimate. They join you once you clear any region on Easy 10 times. More heroes are coming.',
  'New start: choose Normal or Hardcore. In Hardcore a fallen hero is gone for good and battles can\'t be quit. You can drop to Normal at any time, never back.',
  'Combat rework: League-style damage, stats built from 500-point blueprints, reach by class, taunts, a priority and speed turn order, Stamina and Energy costs (Light 15, Medium 25, Heavy 35), ultimates on cooldowns, and no ability twice in a row.',
  'Statuses: Burn, Freeze and Paralysis halve a stat until cleansed; Poison grows each round and fades after a cleanse; Sleep lasts 1–3 turns; Bleed stacks; Fester halves healing. Plus Block, Silence, counters and parries. Dodge as a stat is gone.',
  'Your hero: every class has a reworked kit. Clerics are now Bards and Archers are now Rangers. Your hero can take abilities from the heroes you own (up to 2 from each).',
  'Aspects: the 10 builds are now called Aspects and are open to everyone. Every hero gets one free rebuild; after that it costs a Mirror Mirror. Crit no longer depends on gender: everyone starts with 10% crit and +50% crit damage.',
  'Gear: Epic and Legendary gear has a fixed passive and essence slots (1 and 2). 31 essences drop from Extreme bosses. Smelting and Infuse are gone for now; buy gear at any level from the shop instead.',
  'No more days: no End day button, lodging or upkeep. Benched heroes train after every battle, and missions last 2–3 battles.',
  'Battles show portrait cards in formation, with bars, statuses and the ultimate counter. Auto unlocks per region and difficulty after you clear it by hand; bosses are always manual. In Normal you can quit a battle; you get no rewards for it.',
  'Recruits, the Tavern, Legends, bonds and life events have been removed. If you had a save, your hero, gold and gear carry over, and the seven heroes join you straight away.',
  'Still to tune: gear passive values, a replacement for the Evasion essence, and boss mechanics. Balance will keep changing.']}];
function openPatches(){modal(`<h3>Patch notes</h3>${PATCHES.map(p=>`<h4>Version ${p.v} · ${p.d}</h4><ul class="sm">${p.n.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}<div class="row"><button class="btn" data-a="close">Close</button></div>`)}
function openGuide(){modal(`<h3>How to play</h3>${GUIDE.map(([t,x])=>`<h4>${t}</h4><p class="sm" style="margin:0">${x}</p>`).join('')}<div class="row"><button class="btn" data-a="close">Close</button></div>`)}
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const dec=t=>JSON.parse(decodeURIComponent(escape(atob(t.trim()))));
function keepName(){const n=$('#cn');if(n&&UI.cr)UI.cr.name=n.value}

function showTip(el){if(!B||!B.wait)return;const u=B.wait.u,k=el.dataset.tip,t=$('#tip');if(!t)return;t.innerHTML=moveInfo(u,k==='basic'?'basic':u.moves[+k]);t.hidden=false}
function hideTip(){const t=$('#tip');if(t)t.hidden=true}
document.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-tip]');if(!el)return;clearTimeout(UI.lpT);UI.lp=0;if(e.pointerType==='mouse')return;UI.lpT=setTimeout(()=>{UI.lp=1;showTip(el)},450)});
document.addEventListener('pointerup',()=>clearTimeout(UI.lpT));document.addEventListener('pointercancel',()=>clearTimeout(UI.lpT));
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-tip]'))e.preventDefault()});
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const el=e.target.closest&&e.target.closest('[data-tip]');if(el){if(UI.tipOn!==el.dataset.tip||$('#tip')?.hidden){UI.tipOn=el.dataset.tip;showTip(el)}}else if(UI.tipOn!=null){UI.tipOn=null;hideTip()}});
document.addEventListener('click',async e=>{if(UI.lp){UI.lp=0;if(e.target.closest('[data-tip]')){e.preventDefault();return}}const el=e.target.closest('[data-a]');if(!el){hideTip();return}const d=el.dataset,a=d.a;if(el.getAttribute('aria-disabled')==='true'){const tp=el.closest('[data-tip]');if(tp)showTip(tp);return}
  if(el.tagName==='SELECT'||el.type==='range')return;
  switch(a){
    case'tab':UI.tab=d.t;render();scrollTo(0,0);break;
    case'sub':UI.sub[d.g]=d.v;render();break;
    case'close':close();break;
    case'ans':answer(d.v);break;
    case'crg':keepName();UI.cr.g=d.v;render();break;
    case'crc':keepName();UI.cr.cls=d.v;render();break;
    case'crm':keepName();UI.cr.mode=d.v;render();break;
    case'create':{keepName();const c=UI.cr,n=(c.name||'').trim();if(!n)return toast('Give your hero a name');S=fresh();S.mode=c.mode;
      const h=newHero({main:1,name:n,g:c.g,cls:c.cls});autoSpend(h);S.heroes.push(h);S.me=h.id;S.party=[h.id];const w=makeItem(1,0,'weapon',weaponOf(h));S.items.push(w);equip(h,w);
      for(let i=0;i<3;i++)S.disp.push(mkDisp());UI.tab='bat';save();render();setTimeout(openGuide,200);break}
    case'hero':openHero(d.id);break;
    case'mvopen':{const k=d.id+':'+d.i;UI.mvOpen=UI.mvOpen===k?null:k;openHero(d.id,1);break}
    case'mvset':{const h=hero(d.id),i=+d.i,v=d.v;h.mv=h.mv||[];if(v===CLASS_KIT[h.cls][i]){h.mv[i]=null}else{const src=S.heroes.find(x=>x.key&&HEROES[x.key].kit[i]===v);
      if(src&&borrowCount(h,src.key,i)>=2){toast('At most 2 abilities from the same hero');break}}
      const cur=h.mv[i],curSrc=cur&&S.heroes.find(x=>x.key&&HEROES[x.key].kit[i]===cur);
      if(curSrc&&curSrc.dead){const ok=await ask(`<h3>Swap out ${MOVES[cur].n}?</h3><p>${HEROES[curSrc.key].n} has fallen. You won't be able to equip this ability again.</p><div class="row"><button class="btn red" data-a="ans" data-v="1">Swap it out</button><button class="btn ghost" data-a="ans" data-v="">Keep it</button></div>`);if(!ok){openHero(h.id,1);break}}
      h.mv[i]=v===CLASS_KIT[h.cls][i]?null:v;UI.mvOpen=null;save();openHero(h.id,1);break}
    case'pt':{const h=hero(d.id),pa=UI.pa&&UI.pa.id===h.id?UI.pa.a:(UI.pa={id:h.id,a:{}}).a;if(ptsFree(h)-Object.values(pa).reduce((x,y)=>x+y,0)>0)pa[d.k]=(pa[d.k]||0)+1;openHero(d.id,1);break}
    case'ptm':{const pa=UI.pa&&UI.pa.a;if(pa&&pa[d.k]>0)pa[d.k]--;openHero(d.id,1);break}
    case'ptr':UI.pa=null;openHero(d.id,1);break;
    case'ptok':{const h=hero(d.id);if(UI.pa&&UI.pa.id===h.id)for(const[k,v]of Object.entries(UI.pa.a))h.pts[k]=(h.pts[k]||0)+v;UI.pa=null;save();openHero(d.id,1);render();break}
    case'ptauto':{const h=hero(d.id),pa=UI.pa&&UI.pa.id===h.id?UI.pa.a:(UI.pa={id:h.id,a:{}}).a,o=h.pts;h.pts={...o};for(const[k,v]of Object.entries(pa))h.pts[k]=(h.pts[k]||0)+v;const before={...h.pts};autoSpend(h);for(const k of CORE){const x=(h.pts[k]||0)-(before[k]||0);if(x>0)pa[k]=(pa[k]||0)+x}h.pts=o;openHero(d.id,1);break}
    case'reroll':UI.rr=null;openReroll(d.id);break;
    case'rra':UI.rr.asp=d.v;openReroll(UI.rr.id);break;
    case'rrt':UI.rr.tr=d.v;openReroll(UI.rr.id);break;
    case'rrok':{const h=hero(UI.rr.id);if(h.rr){if(S.mirror<1)return toast('You need a Mirror Mirror');S.mirror--}h.rr=(h.rr||0)+1;h.asp=UI.rr.asp;h.tr=UI.rr.tr;h.pts={};UI.pa=null;save();toast('Rebuilt. Spend your points again.');openHero(h.id);render();break}
    case'ptog':{const id=d.id;if(S.party.includes(id))S.party=S.party.filter(x=>x!==id);else{if(S.party.length>=5)return toast('The party is full (5)');S.party.push(id);fitRows()}save();openHero(id,1);render();break}
    case'slot':openSlot(d.id,d.sl);break;
    case'eq':{const h=hero(d.id),it=item(d.i);equip(h,it);save();openHero(h.id);render();break}
    case'uneq':{const h=hero(d.id);unequip(h,d.sl);save();openHero(h.id);render();break}
    case'autoeq':{const h=hero(d.id);const n=autoEquip(h);save();toast(n?`Equipped ${n} item${n>1?'s':''}`:'Already wearing the best you have');openHero(h.id,1);render();break}
    case'item':openItem(d.id);break;
    case'lock':{const it=item(d.id);it.lock=!it.lock;save();openItem(d.id);render();break}
    case'sell':{const it=item(d.id);if(it.on||it.lock)break;S.gold+=sellv(it);for(const e of it.es||[])if(e)S.ess[e]=(S.ess[e]||0)+1;S.items=S.items.filter(x=>x!==it);save();close();render();break}
    case'esrm':{const it=item(d.id),c=100*it.rar;if(S.gold<c)return toast(`Removing costs ${c} g`);S.gold-=c;const k=it.es[+d.i];it.es[+d.i]=null;S.ess[k]=(S.ess[k]||0)+1;save();openItem(d.id);render();break}
    case'af':UI.af=d.v;render();break;
    case'shs':UI.sh.sl=d.v;render();break;
    case'shw':UI.sh.w=d.v;render();break;
    case'shr':UI.sh.r=+d.v;render();break;
    case'buy':{const c=UI.sh,p=shopPrice(c.l,c.r);if(S.gold<p)break;S.gold-=p;const it=makeItem(c.l,c.r,c.sl,c.sl==='weapon'?c.w:null,null);S.items.push(it);save();toast(`Bought ${it.name}`);render();break}
    case'send':{const m=S.disp.find(x=>x.id===d.m),h=hero(d.id);if(!m||!h)break;h.away=S.battles+m.len;S.dact.push({h:h.id,n:m.n,until:S.battles+m.len,gold:m.gold,xp:m.xp});S.disp=S.disp.filter(x=>x!==m);save();render();break}
    case'estup':{const n=EST[S.est+1];if(n&&S.gold>=n.c){S.gold-=n.c;S.est++;save();render()}break}
    case'pick':modal(rewardsInfo(+d.z,+d.d));break;
    case'go':close();runLoop(+d.z,+d.d);break;
    case'eqall':{const list=d.v==='party'?S.party.map(hero).filter(h=>h&&!h.dead):S.heroes.filter(h=>!h.dead&&!S.party.includes(h.id));let n=0;for(const h of list)n+=autoEquip(h);save();render();toast(n?`Equipped ${n} item${n>1?'s':''}`:'Everyone already has the best gear you own');break}
    case'bmv':{if(!B||!B.wait)break;const u=B.wait.u,id=u.moves[+d.i],m=MOVES[id];if(canUse(u,id)!==true)break;const nt=needTarget(m);
      if(!nt){if(m.tgt==='auto'||m.tgt==='self'||m.tgt==='allies'||m.tgt==='foes'||m.tgt==='frontrow')resolveChoice({id});break}
      const pool=targets(u,m);if(pool.length===1)resolveChoice({id,t:pool[0]});else{UI.sel={id,label:m.n,pool};drawB()}break}
    case'bbasic':{if(!B||!B.wait)break;const u=B.wait.u,tn=tauntOf(1),pool=tn?[tn]:reachable(u);if(pool.length===1)resolveChoice({basic:1,t:pool[0]});else{UI.sel={basic:1,label:u.basic.n,pool};drawB()}break}
    case'tgt':{if(!B||!UI.sel)break;const t=[...B.H,...B.E].find(x=>x.uid===+d.u);const s=UI.sel;if(s.basic)resolveChoice({basic:1,t});else resolveChoice({id:s.id,t});break}
    case'bcancel':UI.sel=null;drawB();break;
    case'bskip':resolveChoice({skip:1});break;
    case'bauto':if(B){B.auto=!B.auto;if(B.auto&&B.wait)resolveChoice(heroAuto(B.wait.u));drawB()}break;
    case'bquit':if(B&&S.mode==='normal'){if(B.wait)resolveChoice({quit:1});else B.quit=1}break;
    case'theme':document.documentElement.className=d.v;try{localStorage.setItem('bnb_theme',d.v)}catch(x){}render();break;
    case'tonormal':{const ok=await ask(`<h3>Drop to Normal?</h3><p>Your heroes will no longer die for good, and you lose the Hardcore tag. <b>You can never return to Hardcore.</b></p><div class="row"><button class="btn red" data-a="ans" data-v="1">Drop to Normal</button><button class="btn ghost" data-a="ans" data-v="">Stay Hardcore</button></div>`);if(ok){S.mode='normal';save();render()}break}
    case'guide':openGuide();break;
    case'patches':openPatches();break;
    case'export':modal(`<h3>Export save</h3><p class="sm">Copy this text somewhere safe.</p><textarea class="inp" rows="6" readonly style="width:100%">${enc(S)}</textarea><div class="row"><button class="btn" data-a="close">Done</button></div>`);break;
    case'import':modal(`<h3>Import save</h3><textarea id="imp" class="inp" rows="6" style="width:100%" aria-label="Save text"></textarea><div class="row"><button class="btn" data-a="doimp">Load</button><button class="btn ghost" data-a="close">Cancel</button></div>`);break;
    case'doimp':{try{let o=dec($('#imp').value);if(o.v===5)o=migrate(o);if(!o||o.v!==6)throw 0;S=o;save();close();render();toast('Save loaded')}catch(x){toast('That save could not be read')}break}
    case'reset':{const ok=await ask(`<h3>Start over?</h3><p>This deletes your current save.</p><div class="row"><button class="btn red" data-a="ans" data-v="1">Delete and start over</button><button class="btn ghost" data-a="ans" data-v="">Cancel</button></div>`);if(ok){S=fresh();UI.cr=null;save();render()}break}
  }});
document.addEventListener('change',async e=>{const el=e.target.closest('[data-a]');if(!el)return;const d=el.dataset;
  if(d.a==='row'){const h=hero(d.id),r=el.value;if(rowCount(r,h.id)>=ROWMAX[r]){toast(`The ${ROWNM[r].toLowerCase()} row is full (${ROWMAX[r]} at most)`);openHero(d.id,1);return}
    S.form[d.id]=r;save();const p=penOf(h);if(p<1)toast(`${nameOf(h)} deals ${Math.round(p*100)}% damage from the ${ROWNM[r].toLowerCase()} row`);openHero(d.id,1);render()}
  if(d.a==='tf'){hero(d.id).tf=el.value;save()}
  if(d.a==='mvpick'){const h=hero(d.id),i=+d.i,v=el.value;h.mv=h.mv||[];if(v===CLASS_KIT[h.cls][i]){h.mv[i]=null}else{const src=S.heroes.find(x=>x.key&&HEROES[x.key].kit[i]===v);
      if(src&&borrowCount(h,src.key,i)>=2){toast('At most 2 abilities from the same hero');openHero(h.id,1);return}
      const cur=h.mv[i],curSrc=cur&&S.heroes.find(x=>x.key&&HEROES[x.key].kit[i]===cur);
      if(curSrc&&curSrc.dead){const ok=await ask(`<h3>Swap out ${MOVES[cur].n}?</h3><p>${HEROES[curSrc.key].n} has fallen. You won't be able to equip this ability again.</p><div class="row"><button class="btn red" data-a="ans" data-v="1">Swap it out</button><button class="btn ghost" data-a="ans" data-v="">Keep it</button></div>`);if(!ok){openHero(h.id,1);return}}
      h.mv[i]=v}save();openHero(h.id,1)}
  if(d.a==='esin'&&el.value){const it=item(d.id),k=el.value;if(it.es.includes(k))return toast('One of each essence per item');
    const h=hero(it.on);if(h&&ESS[k].u&&essOf(h).some(e=>e.k===k))return toast('That essence is Unique: one per hero');
    if(k==='radaura'&&h&&S.party.includes(h.id)&&partyHeroes().some(o=>o!==h&&essOf(o).some(e=>e.k==='radaura')))return toast('Radiant Aura works once per party');
    it.es[+d.i]=k;S.ess[k]--;save();openItem(it.id);render()}
});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.a==='shl'){UI.sh.l=+el.value;render()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!UI.modalRes)close()});

function start(dd){let s=dd&&dd.S;if(!s){try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}}
  if(!s){try{const o=JSON.parse(localStorage.getItem(OLDKEY));if(o&&o.me){s=migrate(o);if(s){S=s;save()}}}catch(e){}}
  S=s&&s.v===6?s:fresh();if(S.me){ensureParty();for(const h of S.heroes)h.inj=0}
  try{const lv=localStorage.getItem('bnb_ver');if(lv!==VER){localStorage.setItem('bnb_ver',VER);if(S.me)setTimeout(openPatches,300)}}catch(e){}
  if(S.me&&!S.tab)UI.tab='bat';render()}
window.claude?.hot?.snapshot?.(()=>({S}));
try{if('serviceWorker'in navigator&&(location.hostname.endsWith('github.io')||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js')}catch(e){}
const hot=window.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data??{});
