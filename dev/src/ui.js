// ===== UI =====
const PORMAP={ranger:'archer',bard:'cleric'};
const heroImg=h=>h.key?`por/h/${h.key}.webp`:`por/${PORMAP[h.cls]||h.cls}${h.g}_f.webp`;
const famSvg=(fam,sz=26)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="#f5efe2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${FAMP[fam]||FAMP.Humanoid}"/></svg>`;
const ava=(h,sz)=>`<img class="av" src="${heroImg(h)}" width="${sz}" height="${sz}" alt="" loading="lazy" style="border-radius:${sz>40?14:10}px;object-fit:cover;object-position:center 20%;background:${CLASSES[h.cls].col}">`;
const bar=(v,m,c)=>`<div class="bar"><i style="width:${clamp(100*v/Math.max(1,m),0,100)}%;background:${c}"></i></div>`;
const statusTxt=h=>h.dead?'<span style="color:var(--red)">Fallen</span>':h.away>S.battles?'<span class="mut">Away on a mission</span>':'';
const clsName=h=>CLASSES[h.cls].n;
function modal(h,keep){const m=$('#modal'),y=keep&&!m.hidden?m.querySelector('.sheet')?.scrollTop:0;m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${h}</div>`;m.hidden=false;if(keep)m.querySelector('.sheet').scrollTop=y}
function close(){$('#modal').hidden=true;if(UI.modalRes){const r=UI.modalRes;UI.modalRes=null;r(null)}}
function ask(h){return new Promise(res=>{UI.modalRes=res;modal(h)})}
function answer(v){const r=UI.modalRes;UI.modalRes=null;$('#modal').hidden=true;r&&r(v)}

function header(){const me=hero(S.me);$('#gold').textContent=`${S.gold} g`;$('#clan').innerHTML=me?`${esc(me.name)} · ${S.mode==='hard'?'<b style="color:#ef8a80">Hardcore</b>':'Normal'}`:'';
  $('#nav').hidden=!S.me||!!(B&&B.live);for(const b of document.querySelectorAll('#nav button'))b.classList.toggle('on',b.dataset.t===UI.tab)}
function render(){header();if(B&&B.live)return drawB();const v=$('#view');
  if(!S.me){v.innerHTML=vCreate();return}
  v.innerHTML=UI.tab==='bat'?vBattle():UI.tab==='arm'?vArmory():UI.tab==='more'?vMore():vCompany()}

// ---------- create ----------
function vCreate(){const c=UI.cr||(UI.cr={name:'',g:'M',cls:'warrior',mode:'normal'}),x=CLASSES[c.cls],b=x.b;
  return `<div class="top" style="--mc:${x.col}"><img src="por/${PORMAP[c.cls]||c.cls}${c.g}.webp" width="98" height="214" alt="" style="border-radius:14px;object-fit:cover;flex:none;background:${x.col}"><div><h3>Create your hero</h3><p class="mut sm">Your hero never dies and leads your banner. Clear Easy regions to unlock seven unique heroes.</p></div></div>
  <h2>Name</h2><input id="cn" class="inp" maxlength="18" placeholder="e.g. Peter" value="${esc(c.name)}" aria-label="Hero name">
  <h2>Gender</h2><div class="chips">${[['M','Male'],['F','Female']].map(([k,n])=>`<button class="chip ${c.g===k?'on':''}" data-a="crg" data-v="${k}">${n}</button>`).join('')}</div>
  <h2>Class</h2><div class="grid">${CLS.map(k=>{const y=CLASSES[k];return `<button class="hc ${c.cls===k?'inp':''}" data-a="crc" data-v="${k}" style="border-left:4px solid ${y.col}"><span class="hn">${y.n}</span><span class="hs">${y.role}</span></button>`}).join('')}</div>
  <div class="card" style="margin-top:12px"><b>${x.n}</b> · ${x.role}<p class="sm mut" style="margin:6px 0">${PASSIVES[x.pas].n}: ${PASSIVES[x.pas].d}</p>
  <div class="stats">${ST.map(k=>`<div><b>${b[k]}</b><span>${STN[k]}</span></div>`).join('')}</div>
  <p class="sm mut">Blueprint out of 500. Moves: ${CLASS_KIT[c.cls].map(m=>MOVES[m].n).join(', ')}.</p></div>
  <h2>Mode</h2><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
  <button class="hc ${c.mode==='normal'?'inp':''}" data-a="crm" data-v="normal"><span class="hn">Normal</span><span class="hs">No permadeath. A hero who falls is back on their feet after the battle. You can quit any battle if it goes badly.</span></button>
  <button class="hc ${c.mode==='hard'?'inp':''}" data-a="crm" data-v="hard" style="border-color:${c.mode==='hard'?'#ef8a80':''}"><span class="hn" style="color:#ef8a80">Hardcore</span><span class="hs">Permadeath. You have a limited number of heroes, and a hero who falls is gone for good (your own hero can't die). Battles can't be quit once they start. You earn the Hardcore tag. You can drop to Normal at any time, but never come back.</span></button></div>
  <div class="row"><button class="btn" data-a="create">Raise your banner</button><button class="btn ghost" data-a="import">Import a save</button></div>`}

// ---------- company ----------
function vCompany(){const c=curSub('co','team');
  return `<h2>Company</h2>${subT('co',[['team','Heroes'],['jobs','Missions'],['est','Estate'],['mem','Memorial']])}${c==='jobs'?vJobs():c==='est'?vEstate():c==='mem'?vMemorial():vTeam()}`}
const subT=(g,list)=>`<div class="stabs">${list.map(([k,n])=>`<button class="${curSub(g,list[0][0])===k?'on':''}" data-a="sub" data-g="${g}" data-v="${k}">${n}</button>`).join('')}</div>`;
const curSub=(g,d)=>UI.sub[g]||d;
function unlockCard(){const t=(S.tierDone||0)+1,T=TIERS[t];if(!T)return '';const n=Math.min(TIER_NEED,T.need());
  return `<div class="card" style="border-color:var(--gold)"><b>${T.title}</b><p class="sm" style="margin:6px 0">${T.rule()} and ${tierNames(t).length>1?tierNames(t).length+' heroes':'a new hero'} will join you: ${tierNames(t).join(', ')}.</p>${bar(n,TIER_NEED,'var(--gold)')}<p class="sm mut">${n} of ${TIER_NEED} ${T.prog}</p></div>`}
function vTeam(){ensureParty();const p=S.party.map(hero).filter(Boolean),rest=S.heroes.filter(h=>!S.party.includes(h.id)&&!h.dead);
  return `${unlockCard()}<h2>Party <span class="mut sm">${p.length} of 5</span></h2><div class="row"><button class="btn sm ghost" data-a="eqall" data-v="party">Equip best for the party</button></div><div class="grid">${p.map(h=>hcard(h,true)).join('')}</div>
  <p class="sm mut">Rows: Front ${rowCount('F')}/3 · Middle ${rowCount('M')}/3 · Back ${rowCount('B')}/2. Tap a hero to change their row. Every enemy can reach the front row; the back row is safest. Benched heroes train after every battle.</p>
  ${rest.length?`<h2>Bench</h2><div class="row"><button class="btn sm ghost" data-a="eqall" data-v="bench">Equip best for the bench</button></div><div class="grid">${rest.map(h=>hcard(h)).join('')}</div>`:''}
  <h2>Coming soon</h2><div class="grid">${COMING.map(([n,d])=>`<div class="hc" style="opacity:.6"><span class="hn">${n}</span><span class="hs">${d}</span><span class="hs">Arrives in a later update</span></div>`).join('')}</div>`}
function hcard(h,inP){const s=stats(h);return `<button class="hc ${inP?'inp':''}" data-a="hero" data-id="${h.id}"><div style="display:flex;gap:10px;align-items:center">${ava(h,48)}<div><span class="hn">${esc(nameOf(h))}${h.main?'<i class="you">You</i>':''}</span><br><span class="hs">Lv ${h.lvl} ${clsName(h)}${inP?' · '+{F:'Front',M:'Middle',B:'Back'}[rowOf(h)]:''}</span></div></div>${bar(h.xp,need(h.lvl),'var(--gold)')}<span class="hs">Power ${power(s)}${ptsFree(h)>0?` · <b style="color:var(--gold)">${ptsFree(h)} points</b>`:''}</span><span class="hs">${statusTxt(h)}</span>${inP&&penOf(h)<1?`<span class="hs" style="color:#f0b46a;font-weight:700">⚠ Weaker here: ${Math.round(penOf(h)*100)}% damage in the ${ROWNM[rowOf(h)].toLowerCase()} row</span>`:''}</button>`}
function vJobs(){const free=S.heroes.filter(h=>!h.dead&&!S.party.includes(h.id)&&!(h.away>S.battles)&&!(h.inj>S.battles));
  return `<p class="sm mut">Send a benched hero on a mission. They're away for 2–3 battles and come back with gold and experience.</p>
  ${S.dact.map(a=>`<div class="card"><b>${esc(nameOf(hero(a.h)||{n:'?'}))}</b> is on <b>${a.n}</b>, back after ${a.until-S.battles} more battle${a.until-S.battles>1?'s':''}.</div>`).join('')}
  ${S.disp.map(m=>`<div class="card"><b>${m.n}</b> <span class="mut sm">${m.len} battles · ${m.gold} g · ${m.xp} XP</span><p class="sm" style="margin:4px 0">${m.d}</p>${free.length?`<div class="chips">${free.map(h=>`<button class="chip" data-a="send" data-m="${m.id}" data-id="${h.id}">Send ${esc(nameOf(h))}</button>`).join('')}</div>`:'<p class="sm mut">No benched heroes are free.</p>'}</div>`).join('')}`}
function vEstate(){const e=EST[S.est],n=EST[S.est+1];return `<div class="card"><b>${e.n}</b><p class="sm">Benched heroes gain ${4+2*S.est} training points after each battle, and battles give +${5*S.est}% gold.</p>${n?`<button class="btn" data-a="estup" ${S.gold<n.c?'disabled':''}>Upgrade to ${n.n} (${n.c} g)</button>`:'<p class="sm mut">Fully upgraded.</p>'}</div>`}
function vMemorial(){return S.fallen.length?S.fallen.map(f=>`<div class="card"><b>${esc(f.n)}</b> <span class="mut sm">Level ${f.lvl} · fell in ${esc(f.where)} after ${f.when} battles</span></div>`).join(''):'<p class="mut">No one has fallen. Long may it last.</p>'}

// ---------- hero sheet ----------
function heroSheet(h){const s=stats(h),x=CLASSES[h.cls],pk=pasOf(h),pa=UI.pa&&UI.pa.id===h.id?UI.pa.a:{},pn=Object.values(pa).reduce((a,b)=>a+b,0),free=ptsFree(h)-pn;
  const kit=kitOf(h);const inP=S.party.includes(h.id);const ps=pn?statsWith(h,pa):s;
  return `<div style="display:flex;gap:14px;align-items:center">${h.key?`<img src="${heroImg(h)}" width="96" height="128" alt="" style="border-radius:14px;object-fit:cover;flex:none">`:ava(h,72)}<div><h3>${esc(nameOf(h))}</h3><div class="mut sm">${h.key?HEROES[h.key].title+' · ':''}Level ${h.lvl} ${x.n}${h.main?' · your hero':''}</div>${bar(h.xp,need(h.lvl),'var(--gold)')}<div class="sm">${statusTxt(h)}</div></div></div>
  <h4>Passive: ${PASSIVES[pk].n}</h4><p class="sm" style="margin:0">${PASSIVES[pk].d}</p>
  <h4>Stats <span class="mut sm">Aspect ${ASP[h.asp].n} (+10% ${ASP[h.asp].s.map(k=>STN[k]).join(', ')}) · Trait +5% ${STN[h.tr]}</span></h4>
  <div class="ptg">${CORE.map(k=>{const v=s[k],pv=pn?ps[k]:v,have=(h.pts||{})[k]||0,p=pa[k]||0;return `<div class="ptc"><span class="sm mut">${STN[k]}</span><b>${v}${pn&&pv!==v?` <span style="color:var(--gold)">→ ${pv}</span>`:''}</b><span class="sm">Points: ${have}${p?` <b style="color:var(--gold)">+${p}</b>`:''}</span>${ptsFree(h)>0||p?`<span class="pbt"><button class="pb" data-a="ptm" data-id="${h.id}" data-k="${k}" ${p?'':'disabled'} aria-label="Remove a point from ${STN[k]}">−</button><button class="pb" data-a="pt" data-id="${h.id}" data-k="${k}" ${free>0?'':'disabled'} aria-label="Add a point to ${STN[k]}">+</button></span>`:''}</div>`}).join('')}</div>
  <div class="stats" style="margin-top:6px">${['sta','ene'].map(k=>`<div><b>${s[k]}</b><span>${STN[k]}</span></div>`).join('')}${['crit','cd','ls'].map(k=>`<div><b>${s[k]}%</b><span>${STN[k]}</span></div>`).join('')}</div>
  ${ptsFree(h)>0?`<div class="note sm"><b>${free}</b> point${free===1?'':'s'} left to spend${pn?` · <b>${pn}</b> waiting for Confirm`:''}<div class="row" style="margin-top:8px"><button class="btn sm" data-a="ptok" data-id="${h.id}" ${pn?'':'disabled'}>Confirm</button><button class="btn sm ghost" data-a="ptr" data-id="${h.id}" ${pn?'':'disabled'}>Undo all</button><button class="btn sm ghost" data-a="ptauto" data-id="${h.id}" ${free>0?'':'disabled'}>Auto-assign</button></div><span class="mut">Nothing is saved until you press Confirm. Confirmed points can only be reset with Rebuild.</span></div>`:`<p class="sm mut">All points spent. Rebuild to reset them.</p>`}
  <div class="row"><button class="btn sm ghost" data-a="reroll" data-id="${h.id}">Rebuild (${h.rr?'Mirror Mirror':'free'})</button>${!h.main&&!h.dead?`<button class="btn sm ${inP?'ghost':''}" data-a="ptog" data-id="${h.id}">${inP?'Move to bench':'Add to party'}</button>`:''}
  ${inP?`<label class="sm">Row <select data-a="row" data-id="${h.id}">${['F','M','B'].map(r=>{const full=rowOf(h)!==r&&rowCount(r,h.id)>=ROWMAX[r];return `<option value="${r}" ${rowOf(h)===r?'selected':''} ${full?'disabled':''}>${ROWNM[r]}${ROWPEN[h.cls]&&ROWPEN[h.cls][r]<1?` (${Math.round(ROWPEN[h.cls][r]*100)}% damage)`:''}${full?' (full)':''}</option>`}).join('')}</select></label>`:''}
  ${!inP&&!h.dead?`<label class="sm">Trains <select data-a="tf" data-id="${h.id}">${CORE.map(k=>`<option value="${k}" ${(h.tf||bestTrait(h))===k?'selected':''}>${STN[k]}</option>`).join('')}</select></label>`:''}</div>
  <h4>Abilities</h4>${moveList(h,kit)}
  <h4>Gear</h4><div class="grid">${SLOTS.map(sl=>{const it=item(h.gear[sl]);return `<button class="hc" data-a="slot" data-id="${h.id}" data-sl="${sl}"><span class="hs">${SLN[sl]}${sl==='weapon'?' · '+WEAPON[weaponOf(h)]:''}</span>${it?`<span style="color:${RAR[it.rar].c};font-weight:700">${esc(it.name)}</span><span class="hs">Lv ${it.lvl}</span>`:'<span class="hs">Empty</span>'}</button>`}).join('')}</div>
  <div class="row"><button class="btn ghost" data-a="autoeq" data-id="${h.id}">Equip best</button><button class="btn ghost" data-a="close">Close</button></div>`}
function moveCard(m,extra,isMain,cls){const desc=isMain&&m.dm&&!CLASS_KIT[cls].includes(m.id)?m.dm:m.d;return `<b>${m.n}</b>${isMain&&m.sc&&m.sc!=='def'?'':''} <span class="mut">${m.tier==='U'?'Ultimate · 35 · 5-turn cooldown':({L:'Light · 15',M:'Medium · 25',H:'Heavy · 35'})[m.tier]}</span>${extra||''}<br>${esc(desc)}${isMain&&m.sc&&m.sc!=='def'?'<br><span class="mut">For your hero, damage uses your higher attack stat.</span>':''}`}
function mvOptions(h,i){const opts=[[CLASS_KIT[h.cls][i],'Class move']];for(const o of S.heroes)if(o.key){const k=HEROES[o.key].kit[i];const cnt=borrowCount(h,o.key,i);if((!o.dead||(h.mv||[])[i]===k)&&cnt<2)opts.push([k,`From ${HEROES[o.key].n}${o.dead?' (fallen)':''}`])}return opts}
function moveList(h,kit){const b=h.key?BASICS[h.key]:h.cls==='paladin'?BASICS.paladin:BASICS.cls;
  return `<div class="note sm"><b>Basic: ${b.n}</b><br>${esc(b.d)}<br><span class="mut">Can crit. ${u.oneBar?`Refills 20 ${u.oneBar==='sta'?'Stamina':'Energy'}.`:'Refills 20 Stamina and 20 Energy.'} Can be used every turn.</span></div>`+kit.map((id,i)=>{const m=MOVES[id],slot=i<4?`Ability ${i+1}`:'Ultimate';
    if(!h.main)return `<div class="note sm"><span class="mut">${slot}</span><br>${moveCard(m)}</div>`;
    const opts=mvOptions(h,i),open=UI.mvOpen===h.id+':'+i;
    return `<div class="note sm"><span class="mut">${slot}</span><br>${moveCard(m,'',true,h.cls)}${opts.length>1?`<div class="row" style="margin-top:6px"><button class="btn sm ghost" data-a="mvopen" data-id="${h.id}" data-i="${i}">${open?'Hide choices':`Change (${opts.length} choices)`}</button></div>`:''}
      ${open?opts.map(([k,src])=>`<div class="mvopt ${k===id?'on':''}"><span class="mut">${src}</span><br>${moveCard(MOVES[k],'',true,h.cls)}<div class="row" style="margin-top:6px">${k===id?'<span class="sm" style="color:var(--gold);font-weight:700">Equipped</span>':`<button class="btn sm" data-a="mvset" data-id="${h.id}" data-i="${i}" data-v="${k}">Use this</button>`}</div></div>`).join(''):''}</div>`}).join('')}
function statsWith(h,pa){const o=h.pts;h.pts={...o};for(const[k,v]of Object.entries(pa))h.pts[k]=(h.pts[k]||0)+v;const r=stats(h);h.pts=o;return r}
function openHero(id,keep){const h=hero(id);if(h)modal(heroSheet(h),keep)}
function openReroll(id){const h=hero(id),r=UI.rr||(UI.rr={id,asp:h.asp,tr:h.tr});if(r.id!==id){UI.rr={id,asp:h.asp,tr:h.tr};return openReroll(id)}
  const cost=h.rr?'1 Mirror Mirror':'free (first rebuild)',can=!h.rr||S.mirror>0;
  modal(`<h3>Rebuild ${esc(nameOf(h))}</h3><p class="sm">Choose an Aspect and a trait. Every stat point is refunded so you can spend them again. Cost: <b>${cost}</b>${h.rr?` (you have ${S.mirror})`:''}.</p>
  <h4>Aspect</h4><div class="chips" style="flex-wrap:wrap">${ASPK.map(k=>`<button class="chip ${r.asp===k?'on':''}" data-a="rra" data-v="${k}">${ASP[k].n}: ${ASP[k].s.map(s=>STN[s]).join(' + ')}</button>`).join('')}</div>
  <h4>Trait (+5%)</h4><div class="chips" style="flex-wrap:wrap">${CORE.map(k=>`<button class="chip ${r.tr===k?'on':''}" data-a="rrt" data-v="${k}">${STN[k]}</button>`).join('')}</div>
  <div class="row"><button class="btn" data-a="rrok" ${can?'':'disabled'}>Confirm rebuild</button><button class="btn ghost" data-a="hero" data-id="${id}">Back</button></div>`)}

// ---------- gear ----------
function itemLine(it){const o=hero(it.on);return `<button class="hc" data-a="item" data-id="${it.id}" style="border-left:4px solid ${RAR[it.rar].c}"><span style="color:${RAR[it.rar].c};font-weight:700">${esc(it.name)}${it.lock?' 🔒':''}</span><span class="hs">Lv ${it.lvl} ${RAR[it.rar].n} ${SLN[it.slot]}${o?' · on '+esc(nameOf(o)):''}</span><span class="hs">${fmt(it.s)}</span></button>`}
function openSlot(hid,sl){const h=hero(hid),cur=item(h.gear[sl]),list=S.items.filter(i=>i.slot===sl&&fits(i,h)&&i.id!==h.gear[sl]).sort((a,b)=>b.rar-a.rar||b.lvl-a.lvl);
  modal(`<h3>${SLN[sl]} for ${esc(nameOf(h))}</h3>${cur?`<h4>Equipped</h4>${itemLine(cur)}<div class="row"><button class="btn ghost sm" data-a="uneq" data-id="${hid}" data-sl="${sl}">Unequip</button></div>`:''}
  <h4>Available</h4>${list.length?list.map(it=>`<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><div style="flex:1">${itemLine(it)}</div><button class="btn sm" data-a="eq" data-id="${hid}" data-i="${it.id}">Equip</button></div>`).join(''):'<p class="mut sm">Nothing that fits. Gear can\'t be above the hero\'s level.</p>'}
  <div class="row"><button class="btn ghost" data-a="hero" data-id="${hid}">Back</button></div>`)}
function openItem(id){const it=item(id);if(!it)return close();const o=hero(it.on);
  modal(`<h3 style="color:${RAR[it.rar].c}">${esc(it.name)}</h3><p class="mut sm">Level ${it.lvl} ${RAR[it.rar].n} ${SLN[it.slot]}${it.wt?' · '+WEAPON[it.wt]:''}${o?' · equipped on '+esc(nameOf(o)):''}</p>
  <p>${fmt(it.s)}</p>${(it.gp||[]).map(k=>`<p class="sm" style="color:${RAR[it.rar].c}">★ ${GPAS[k][0]} ${GPAS[k][1].replace('%','')}${it.rar>=4?GPAS[k][3]:GPAS[k][2]}%</p>`).join('')}
  ${it.es&&it.es.length?`<h4>Essence slots</h4>${it.es.map((e,i)=>e?`<div class="note sm"><b>${ESS[e].n}</b> · ${ESS[e].d} <button class="btn sm ghost" data-a="esrm" data-id="${id}" data-i="${i}">Remove (${100*it.rar} g)</button></div>`:`<div class="note sm">Empty slot ${essPick(it,i)}</div>`).join('')}`:''}
  <div class="row"><button class="btn ghost sm" data-a="lock" data-id="${id}">${it.lock?'Unlock':'Lock'}</button>${!it.on&&!it.lock?`<button class="btn red sm" data-a="sell" data-id="${id}">Sell for ${sellv(it)} g</button>`:''}<button class="btn ghost sm" data-a="close">Close</button></div>`)}
function essPick(it,i){const have=ESK.filter(k=>S.ess[k]>0&&!it.es.includes(k));if(!have.length)return '<span class="mut">No essences to insert. They drop from Extreme bosses.</span>';
  return `<select data-a="esin" data-id="${it.id}" data-i="${i}" aria-label="Insert an essence"><option value="">Insert an essence…</option>${have.map(k=>`<option value="${k}">${ESS[k].n} (${S.ess[k]}) · ${ESS[k].d}</option>`).join('')}</select>`}
function vArmory(){const c=curSub('arm','own');return `<h2>Armoury</h2>${subT('arm',[['own','Your gear'],['shop','Shop'],['ess','Essences']])}${c==='shop'?vShop():c==='ess'?vEss():vOwn()}`}
function vOwn(){const f=UI.af||'all',list=S.items.filter(i=>f==='all'||i.slot===f).sort((a,b)=>b.rar-a.rar||b.lvl-a.lvl);
  return `<div class="chips">${['all',...SLOTS].map(k=>`<button class="chip ${f===k?'on':''}" data-a="af" data-v="${k}">${k==='all'?'All':SLN[k]}</button>`).join('')}</div><p class="sm mut">${S.items.length} items. Mirror Mirror: ${S.mirror}.</p><div class="grid">${list.map(itemLine).join('')||'<p class="mut">No gear yet.</p>'}</div>`}
function vShop(){const c=UI.sh||(UI.sh={sl:'weapon',r:0,l:topLvl(),w:weaponOf(hero(S.me))}),p=shopPrice(c.l,c.r);c.l=Math.min(c.l,topLvl());
  return `<p class="sm mut">Made to order: pick the slot, rarity and level (up to your highest hero's level). Epic and Legendary gear only drops in battle.</p>
  <h4>Slot</h4><div class="chips">${SLOTS.map(k=>`<button class="chip ${c.sl===k?'on':''}" data-a="shs" data-v="${k}">${SLN[k]}</button>`).join('')}</div>
  ${c.sl==='weapon'?`<h4>Weapon</h4><div class="chips">${Object.keys(WEAPON).map(k=>`<button class="chip ${c.w===k?'on':''}" data-a="shw" data-v="${k}">${WEAPON[k]}</button>`).join('')}</div>`:''}
  <h4>Rarity</h4><div class="chips">${[0,1,2].map(r=>`<button class="chip ${c.r===r?'on':''}" data-a="shr" data-v="${r}">${RAR[r].n}</button>`).join('')}</div>
  <h4>Level ${c.l}</h4><input type="range" min="1" max="${topLvl()}" value="${c.l}" data-a="shl" aria-label="Item level" style="width:100%">
  <div class="row"><button class="btn" data-a="buy" ${S.gold<p?'disabled':''}>Buy for ${p} g</button></div>`}
function vEss(){return `<p class="sm mut">Essences go into the empty slots of Epic (1 slot) and Legendary (2 slots) gear. One of each kind per item; Unique ones work once per hero. Removing one costs 100 g per rarity step of the item and returns the essence. They drop from Extreme and endless bosses (1 in 4).</p>
  ${ESK.map(k=>`<div class="note sm"><b>${ESS[k].n}</b>${ESS[k].u?' <span class="mut">(Unique)</span>':''} · ${ESS[k].d} <span style="float:right" class="mut">${S.ess[k]||0} owned</span></div>`).join('')}`}

// ---------- battle tab ----------
function vBattle(){ensureParty();const p=partyHeroes();
  return `${unlockCard()}<h2>Battle</h2><div class="card"><b>Your party</b><div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${S.party.map(hero).filter(Boolean).map(h=>`<div style="text-align:center;width:60px">${ava(h,48)}<span class="sm">${esc(nameOf(h))}</span>${available(h)?'':'<br><span class="sm" style="color:#f0b46a">out</span>'}</div>`).join('')}</div>${p.length?'':'<p class="sm" style="color:#f0b46a">Nobody in your party can fight right now.</p>'}</div>
  ${Z.map((z,i)=>regionCard(z,i)).join('')}`}
function regionCard(z,i){if(!regionOpen(i))return `<div class="card" style="opacity:.55"><b>${z.n}</b> <span class="mut sm">Locked</span></div>`;
  if(z.tower||z.endless){const t=z.tower;return `<div class="card" style="border-left:4px solid ${z.col}"><b>${z.n}</b> <span class="mut sm">${t?`Checkpoint: floor ${S.tower}`:`Deepest floor: ${S.abyss}`}</span><p class="sm" style="margin:4px 0">${z.hint}</p><button class="btn sm" data-a="go" data-z="${i}" data-d="1">${t?`Climb from floor ${S.tower+1}`:'Descend'}</button></div>`}
  return `<div class="card" style="border-left:4px solid ${z.col}"><b>${z.n}</b> <span class="mut sm">Level ${z.lvl}+ · ${z.st} stages</span><p class="sm" style="margin:4px 0">${z.hint}</p><div class="chips" style="flex-wrap:wrap">${DIFF.map((df,d)=>{const open=diffOpen(i,d),n=S.clears[ckey(i,d)]||0;
    return `<button class="chip" ${open?`data-a="pick" data-z="${i}" data-d="${d}"`:'disabled'} style="border-color:${df.c}">${df.n}${n?` ✓${n}`:''}${autoOK(i,d)?' · auto':''}${open?'':' 🔒'}</button>`}).join('')}</div></div>`}

function rewardsInfo(i,d){const z=Z[i],L0=z.lvl+DIFF[d].lv,L1=z.lvl+Math.floor((z.st-1)/2)+DIFF[d].lv,[a,b]=DIFF[d].cnt,dm=1+.3*d,eg=1+.05*S.est;
  let g=0;for(let st=1;st<=z.st;st++){const L=z.lvl+Math.floor((st-1)/2)+DIFF[d].lv,last=st===z.st,n=last?Math.max(1,(a+b)/2):(a+b)/2;g+=(12+L*4)*n*dm*eg*(last?2:1)}
  const w=[...DTAB[d]],wb=[...DTAB[d]];wb[2]*=2;wb[3]*=2;wb[0]=Math.max(0,100-wb[1]-wb[2]-wb[3]);
  const odds=x=>RAR.slice(0,4).map((r,k)=>x[k]?`<span style="color:${r.c}">${r.n} ${Math.round(x[k])}%</span>`:'').filter(Boolean).join(' · ');
  const k=ckey(i,d),first=!S.clears[k];
  return `<h3>${z.n} · <span style="color:${DIFF[d].c}">${DIFF[d].n}</span></h3><p class="sm mut">Enemy level ${L0}–${L1} · ${z.st} stages · ${a===b?a:`${a}–${b}`} enemies per stage, a boss at the end${d===3?' · elite enemies':''}${d>=2?' · enemies target smartly':''}</p>
  <h4>Rewards</h4><ul class="sm">
  <li>About <b>${Math.round(g)} gold</b> for a full clear${first?`, plus a <b>first clear bonus</b> of +50%`:''} and a <b>perfect clear bonus</b> of +25% if nobody falls (both only when you play by hand).</li>
  <li>Experience for every hero in the party, ${['a little','a fair amount','a lot','the most'][d]}.</li>
  <li>Gear: each enemy has a 22% chance to drop an item; the boss always drops one. Item odds: ${odds(w)}. Boss item odds: ${odds(wb)}.</li>
  ${d>=2?'':'<li class="mut">Epic gear drops on Hard and Extreme only.</li>'}
  ${d===3?`<li><b style="color:${RAR[4].c}">Legendary gear</b>: 15% from the boss when the boss is level 20 or higher.</li><li><b>Essence</b>: 25% chance from the boss.</li>`:'<li class="mut">Legendary gear and essences only drop on Extreme.</li>'}
  ${d>=2?`<li><b>Mirror Mirror</b>: ${d===3?20:10}% chance from the boss.</li>`:''}
  ${(()=>{const t=(S.tierDone||0)+1,T=TIERS[t];if(!T)return '';const ok=t===1||(t===2&&i>=1&&d>=1)||(t===3&&i>=2&&d>=2);return ok?`<li>Counts towards ${T.title.toLowerCase()}: ${Math.min(TIER_NEED,T.need())} of ${TIER_NEED} so far.</li>`:''})()}
  ${autoOK(i,d)?`<li>Auto battle is available here${d<=1?', boss included':' (the boss is always fought by hand)'}.</li>`:`<li class="mut">Clear it once by hand to unlock auto battle here${d<=1?', boss included':''}.</li>`}</ul>
  <div class="row"><button class="btn" data-a="go" data-z="${i}" data-d="${d}">Fight</button><button class="btn ghost" data-a="close">Back</button></div>`}
// ---------- battle screen ----------
function ucard(u){const foe=u.side===1,act=B.cur===u,sel=UI.sel&&UI.sel.pool&&UI.sel.pool.includes(u),f=B.fl.filter(x=>x.uid===u.uid).pop();
  const tags=[];if(u.hp>0){if(u.st)tags.push([u.st.k==='poison'?`Poison ${u.st.n}`:STS[u.st.k].n,STS[u.st.k].c]);if(u.bl)tags.push([`Bleed ×${u.bl}`,'#ef8a80']);if(u.fes)tags.push(['Fester','#c9a0dc']);if(u.shield>0)tags.push([`Shield ${u.shield}`,'#e9d8a6']);
  if(B.tnt&&B.tnt[u.side]&&B.tnt[u.side].u===u)tags.push(['Taunt','#f0b46a']);if(u.block>0)tags.push(['Blocking','#9ec2f2']);if(u.sil)tags.push(['Silenced','#bbb']);if(u.stc)tags.push([`Static ${u.stc}`,'#f5e06b']);if(u.dance)tags.push(['Last Dance','#ef8a80']);if(u.thornT>0)tags.push(['Thorns','#c98a9a']);if(u.sshield>0)tags.push([`Spellward ${u.sshield}`,'#b9b0f0']);if(u.lockT>0)tags.push(['Lockdown','#9ec2f2']);if(u.undying>0)tags.push(['Deathless','#ef8a80']);if(u.res>0)tags.push([`Resolve ${u.res}`,'#e9d8a6']);if(u.shots>0&&u.pas==='lethal')tags.push([u.reload?'Reload':`Shots ${u.shots}`,'#e0a43a'])}
  const inner=`<div class="bimg" style="background:${foe?Z[B.z].col:'#2a2533'}">${foe?famSvg(u.fam,foe&&u.boss?30:24):`<img src="${u.dance&&u.h.key&&HEROES[u.h.key].alt?`por/h/${HEROES[u.h.key].alt}.webp`:heroImg(u.h)}" alt="">`}${!foe?`<span class="ult ${u.cd.ult>0||u.usedOnce?'':'rdy'}">${u.usedOnce?'—':u.cd.ult>0?u.cd.ult:'ULT'}</span>`:''}${u.boss?'<span class="ult rdy">BOSS</span>':''}${f?`<span class="fl" style="color:${f.c}">${f.t}</span>`:''}</div>
   <span class="bn"><i class="rw">${u.row}</i>${esc(u.name)}</span>${bar(u.hp,u.max,foe?'#d9534f':'#5cb85c')}${!foe?`<div class="b2">${bar(u.bar.sta,u.bmax.sta,'#e0a43a')}${bar(u.bar.ene,u.bmax.ene,'#4f8fe0')}</div>`:''}<div class="tg">${tags.map(([t,c])=>`<span style="background:${c}">${t}</span>`).join('')}</div>`;
  const cl=`bc ${u.hp<=0?'ko':''} ${act?'act':''} ${sel?'sel':''}`;
  return sel?`<button class="${cl}" data-a="tgt" data-s="${u.side}" data-u="${u.uid}" aria-label="Target ${esc(u.name)}">${inner}</button>`:`<div class="${cl}">${inner}</div>`}
function rowsHTML(list,foe){const o={F:0,M:1,B:2},us=[...list].sort((a,b)=>o[a.row]-o[b.row]);return `<div class="bu">${us.map(ucard).join('')}</div>`}
function drawB(){if(!B)return;header();const z=Z[B.z],w=B.wait,u=w&&w.u;B.fl=B.fl||[];
  const canAuto=B.boss?bossAutoOK(B.z,B.d):(Z[B.z].tower||Z[B.z].endless||autoOK(B.z,B.d));
  let panel='';if(u){if(UI.sel&&UI.sel.pool)panel=`<div class="bpan"><span><b>${esc(UI.sel.label)}</b>: choose a target</span><button class="btn sm ghost" data-a="bcancel">Cancel</button></div>`;
    else if(w.prio){const ms=u.moves.map((id,i)=>w.prio.includes(id)?`<button class="mvb" data-a="bmv" data-i="${i}" data-tip="${i}"><b>${MOVES[id].n}</b><span>Priority · acts first</span></button>`:'').join('');
      panel=`<div class="bpan"><div id="tip" class="tip" hidden></div><b>${esc(u.name)}: act first this round?</b><p class="sm mut" style="margin:0">A foe is faster this round. A priority move goes before everyone and uses her turn.</p><div class="mvg">${ms}<button class="mvb" data-a="bskip"><b>Not now</b><span>Wait for her normal turn</span></button></div></div>`}
    else{const ms=u.moves.map((id,i)=>{const m=MOVES[id],ok=canUse(u,id),c=costOf(m),b=barOf(u,m);return `<button class="mvb" data-a="bmv" data-i="${i}" data-tip="${i}" ${ok===true?'':'aria-disabled="true"'}><b>${m.n}</b><span>${ok===true?(m.tier==='U'?'Ultimate':`${{L:'Light',M:'Medium',H:'Heavy'}[m.tier]} · ${c} ${b==='mix'?'split':b==='sta'?'Stamina':'Energy'}`):ok}</span></button>`}).join('');
      panel=`<div class="bpan"><div id="tip" class="tip" hidden></div><div style="display:flex;justify-content:space-between"><b>${esc(u.name)}</b><span class="sm">${u.bmax.sta>0?`<span style="color:#e0a43a">${Math.round(u.bar.sta)} Stamina</span>`:''}${u.bmax.sta>0&&u.bmax.ene>0?' · ':''}${u.bmax.ene>0?`<span style="color:#7fb0f0">${Math.round(u.bar.ene)} Energy</span>`:''}</span></div><div class="mvg"><button class="mvb" data-a="bbasic" data-tip="basic"><b>${u.basic.n}</b><span>Basic · +20 to ${u.oneBar?'its bar':'both bars'}</span></button>${ms}</div><p class="sm mut" style="margin:0">Hold a move (or hover on a computer) to see what it does.</p>${u.sil?'<p class="sm" style="color:#f0b46a">Silenced: only a basic attack this turn.</p>':''}</div>`}}
  $('#view').innerHTML=`<div class="bwrap"><div class="bhd"><div><b>${z.n}</b><br><span class="sm mut">${z.tower||z.endless?'':DIFF[B.d].n+' · '}${B.label} · Round ${B.round}</span></div><div style="display:flex;gap:6px">${canAuto?`<button class="btn sm ${B.auto?'':'ghost'}" data-a="bauto">${B.auto?'Auto on':'Auto'}</button>`:''}${S.mode==='normal'?`<button class="btn sm ghost" data-a="bquit">Quit</button>`:''}</div></div>
  <div class="bside foe">${rowsHTML(B.E,true)}</div><div class="blog">${B.log.slice(-3).map(x=>`<div>${x}</div>`).join('')}</div><div class="bside">${rowsHTML(B.H,false)}</div>${panel}</div>`;
  B.fl=[]}
const B_DRAW=async()=>{drawB();await sleep(B&&B.auto?260:420)};
const SCN={atk:'physical: your ATK against the target\'s DEF',sat:'special: your SP.ATK against the target\'s SP.DEF',def:'your DEF against the target\'s DEF (physical)',sdf:'your SP.DEF against the target\'s SP.DEF (special)',weak:'your higher attack stat against the target\'s weaker defence',grit:'grit: the average of your ATK and SP.ATK against the target\'s weaker defence',mix:'mixed: half from ATK against DEF, half from SP.ATK against SP.DEF'};
const TGN={foe:'One foe',auto:'The foe with the lowest HP',foes:'Every foe',frontrow:'Every foe in the first row',ally:'One ally',allies:'Your whole party',self:'Itself'};
function moveInfo(u,id){if(id==='basic'){const b=u.basic,sc=scType(u,b.sc==='def'?'def':b.sc);const hits=b.hits||1;
    return `<b>${esc(b.n)}</b> · Basic attack<br>${hits>1?`${hits} hits of ${Math.round(b.m*100)}%`:`${Math.round(b.m*100)}%`} damage, ${SCN[sc]}.${b.cleave?` Also hits one other foe in the same row for ${Math.round(b.cleave*100)}%.`:''}<br>Can crit (${Math.round(S_(u,'crit'))}% chance, +${Math.round(S_(u,'cd'))}% damage). Refills 20 Stamina and 20 Energy. Can be used every turn.`}
  const m=MOVES[id],ok=canUse(u,id),b=barOf(u,m),c=costOf(m),borrowed=u.main&&!CLASS_KIT[u.cls].includes(id);
  const sc=m.sc?(['def','sdf','weak'].includes(m.sc)?m.sc:scType(u,m.sc)):null;
  return `<b>${esc(m.n)}</b> · ${m.tier==='U'?'Ultimate':{L:'Light',M:'Medium',H:'Heavy'}[m.tier]}<br>${esc(borrowed&&m.dm?m.dm:m.d)}<br><span class="mut">Target: ${TGN[m.tgt]}${m.any?', in any row':''}.${sc?` Damage is ${SCN[sc]}.`:' Deals no damage.'}${m.sure?' Always lands (cannot be dodged).':''}${m.crit?' Can crit.':''}</span><br><span class="mut">Cost: ${c} ${b==='mix'?'(half Stamina, half Energy)':b==='sta'?'Stamina':'Energy'}.${m.tier==='U'?` Cooldown: ${m.cd||5} turns after use.`:''}${m.prio?' Priority: when a foe is faster, you can use it before anyone acts.':''} Can't be used twice in a row.</span>${ok===true?'':`<br><b style="color:#f0b46a">${ok}</b>`}`}
function chooseUI(u,o){return new Promise(res=>{B.wait={u,res,prio:o&&o.prio};UI.sel=null;drawB()})}
function resolveChoice(c){if(!B||!B.wait)return;const r=B.wait.res;B.wait=null;UI.sel=null;r(c)}

async function runLoop(zi,d){const z=Z[zi];ensureParty();if(!partyHeroes().length)return toast('Nobody in your party can fight');
  const weak=partyHeroes().filter(h=>penOf(h)<1);
  if(weak.length){const ok=await ask(`<h3>Check your formation</h3><p class="sm">These heroes are in a row where they're weaker:</p><ul class="sm">${weak.map(h=>`<li><b>${esc(nameOf(h))}</b> (${clsName(h)}) deals ${Math.round(penOf(h)*100)}% damage in the ${ROWNM[rowOf(h)].toLowerCase()} row.</li>`).join('')}</ul><div class="row"><button class="btn" data-a="ans" data-v="1">Fight anyway</button><button class="btn ghost" data-a="ans" data-v="">Fix formation</button></div>`);if(!ok){UI.tab='co';UI.sub.co='team';render();return}}
  if(S.mode==='hard'){const ok=await ask(`<h3>Hardcore battle</h3><p>Battles can't be quit once they start. A hero who falls is <b>lost forever</b>.</p><div class="row"><button class="btn red" data-a="ans" data-v="1">Fight</button><button class="btn ghost" data-a="ans" data-v="">Not now</button></div>`);if(!ok)return}
  const run=newRun(zi,d),rep=[];let how='clear',auto=false;B=null;
  for(run.stage=1;;run.stage++){if(!z.tower&&!z.endless&&run.stage>z.st)break;
    const res=await playStage(run,{draw:B_DRAW,choose:chooseUI,auto});if(B){B.live=false;auto=B.auto}
    if(res==='quit'){how='quit';break}if(res!=='win'){how='loss';break}
    if(z.endless)run.floors=run.stage;if(z.tower){const f=S.tower+run.stage;if(f%10===0){S.tower=f;run.stage=0;rep.push(`Checkpoint: floor ${f}`);save()}if(S.tower>=100)break}
    const more=z.tower||z.endless||run.stage<z.st;if(!more)break;
    const cont=await ask(`<h3>${B.label} cleared</h3><p class="sm">So far: ${run.gold} gold, ${run.items.length} items. Your party recovers 25% HP and refills its bars.</p><div class="row"><button class="btn" data-a="ans" data-v="1">Continue</button><button class="btn ghost" data-a="ans" data-v="">Leave and keep the loot</button></div>`);
    if(!cont){how=z.tower||z.endless?'clear':'left';break}}
  if(B&&B.auto&&!z.tower&&!z.endless)run.usedAuto=true;
  const msg={clear:'Victory!',loss:'Defeat',quit:'You withdrew',left:'You headed home'}[how];
  if(how==='left')how='quit';finishRun(run,how==='quit'&&z.tower?'clear':how,rep);B=null;
  const lost=S.mode==='hard'?Object.keys(run.ko).map(hero).filter(h=>h&&h.dead):[];
  render();modal(`<h3>${msg}</h3>${lost.length?`<p style="color:#ef8a80">Fallen forever: ${lost.map(h=>esc(nameOf(h))).join(', ')}</p>`:''}<ul class="sm">${rep.map(r=>`<li>${r}</li>`).join('')||'<li>No rewards</li>'}</ul><div class="row"><button class="btn" data-a="close">Continue</button></div>`)}

// ---------- more ----------
const THEMES=[['light','Light'],['dark','Dark'],['blue','Blue'],['red','Red']];
function vMore(){return `<h2>Settings</h2><h4>Theme</h4><div class="chips">${THEMES.map(([k,n])=>`<button class="chip ${(document.documentElement.className||'light')===k?'on':''}" data-a="theme" data-v="${k}">${n}</button>`).join('')}</div>
  <h4>Mode</h4><p class="sm">${S.mode==='hard'?'You are playing <b style="color:#ef8a80">Hardcore</b>. You can drop to Normal at any time, but you can never return to Hardcore.':'You are playing Normal.'}</p>${S.mode==='hard'?'<button class="btn ghost" data-a="tonormal">Drop to Normal</button>':''}
  <h4>Help</h4><div class="row"><button class="btn ghost" data-a="guide">How to play</button><button class="btn ghost" data-a="patches">Patch notes</button></div>
  <h4>Save</h4><div class="row"><button class="btn ghost" data-a="export">Export save</button><button class="btn ghost" data-a="import">Import save</button><button class="btn red" data-a="reset">Start over</button></div><p class="sm mut">Version ${VER}</p>`}
const GUIDE=[['Goal','Lead your banner through the regions. Clear any region on Easy 10 times and seven unique heroes join you. Each region has Easy, Medium, Hard and Extreme.'],
 ['Turns','Each round, everyone acts in order of SPD. On your turn, pick a basic attack (refills 20 Stamina and Energy) or an ability. Abilities cost Light 15, Medium 25 or Heavy 35. Each bar refills 10 every round. You can\'t use the same ability twice in a row. Ultimates start on cooldown.'],
 ['Reach','Warriors, Paladins and Berserkers hit the first row that still has enemies. Rangers, Mages and Bards reach the first two rows. Rogues reach any row. A taunt forces single-target attacks onto the taunter; area attacks still hit everyone.'],
 ['Statuses','Burn halves SP.ATK, Freeze halves ATK, Paralysis halves SPD, all until cleansed. Poison grows by 1/32 of max HP each round, and fades over 2 rounds after a cleanse. Sleep lasts 1–3 turns. Only one of these at a time. Bleed (5% per stack, up to 3) and Fester (healing halved for 2 rounds) stack on top. Heroes are immune to the status they apply.'],
 ['Damage','Damage depends on the attack stat against the matching defence. Physical moves use ATK against DEF, special moves SP.ATK against SP.DEF. Adaptive moves use the higher stat. Only basic attacks, heals, counters and a few marked moves can crit (10% base). A crit ignores the attacker\'s stat drops, the target\'s defence boosts and temporary damage reduction from abilities, but not statuses, shields or Block.'],
 ['Your hero','Your hero never dies. Each ability slot can take the same slot\'s ability from any hero you own, up to 2 from the same hero.'],
 ['Gear','Six slots. Gear can\'t be above the hero\'s level. Epic and Legendary gear has a passive and essence slots. Essences drop from Extreme bosses.'],
 ['Auto','Auto unlocks for a region and difficulty after you clear it yourself. On Easy and Medium it covers the boss too; on Hard and Extreme bosses are always fought by hand. First and perfect clears give bonus gold only when played by hand.'],
 ['Modes','Normal: fallen heroes are back after the battle, and you can quit battles. Hardcore: fallen heroes are lost forever (except your own hero) and battles can\'t be quit.']];
