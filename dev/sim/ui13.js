const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/claude/rpg4/index.html');
const old={v:5,me:'h1',gold:1234,clan:'X',heroes:[{id:'h1',main:1,name:'Loel',g:'M',cls:'archer',lvl:12,xp:5,pts:{},gear:{weapon:'i1'}}],items:[{id:'i1',slot:'weapon',wt:'bow',rar:2,lvl:10,s:{atk:40,crit:3},on:'h1',name:'Runed Longbow'}],cleared:{0:1,1:1},cd:{0:2,1:1}};
await p.evaluate(o=>{localStorage.clear();localStorage.setItem('bnb_save_v5',JSON.stringify(o));localStorage.setItem('bnb_ver','0.18.9')},old);await p.reload();await p.waitForTimeout(800);
await p.screenshot({path:'/tmp/sim/n0.png'});
await p.evaluate(()=>document.querySelector('#modal [data-a=close]')?.click());
await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('bnb_save_v6'));o.clears['1_1']=9;o.cd[1]=2;localStorage.setItem('bnb_save_v6',JSON.stringify(o))});await p.reload();await p.waitForTimeout(700);
async function play(tag){let shot=0,prio=0,end='';for(let i=0;i<600;i++){const r=await p.evaluate(()=>{const q=s=>document.querySelector(s);const h=q('#modal:not([hidden]) h3');if(h&&/Victory|Defeat|withdrew|headed|Run/.test(h.textContent)&&!q('#modal:not([hidden]) [data-a=ans]'))return 'END:'+q('#modal').textContent;
  const a=q('#modal:not([hidden]) [data-a=ans][data-v="1"]');if(a){a.click();return 'ans'}const t=q('[data-a=tgt]');if(t){t.click();return 'tgt'}
  if(q('[data-a=bskip]')){const pm=q('.mvb[data-a=bmv]');if(pm&&Math.random()<.5){pm.click();return 'prio'}q('[data-a=bskip]').click();return 'skip'}
  const ms=[...document.querySelectorAll('.mvb[data-a=bmv]:not([aria-disabled])')];const m=ms.length&&Math.random()<.6?ms[Math.floor(Math.random()*ms.length)]:q('[data-a=bbasic]');if(m){m.click();return 'mv'}return ''});
  if(r==='prio'||r==='skip'){prio++;if(prio===1)await p.screenshot({path:'/tmp/sim/'+tag+'_prio.png'})}
  if(r.startsWith('END')){end=r;break}if(i===6&&!shot){shot=1;await p.screenshot({path:'/tmp/sim/'+tag+'_battle.png'})}await p.waitForTimeout(110)}
  console.log(tag,end.slice(0,300).replace(/\s+/g,' '));console.log(tag,'prio prompts',prio)}
await p.evaluate(()=>{document.querySelector('[data-a=pick][data-z="1"][data-d="1"]').click();document.querySelector('#modal [data-a=go]').click()});await p.waitForTimeout(1200);
await play('first');
const info=await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('bnb_save_v6'));const ks=['violet','paul','mortikah','zuree'];const nh=o.heroes.filter(h=>h.key&&ks.includes(h.key));o.party=[o.me,...nh.map(h=>h.id)];o.form={};localStorage.setItem('bnb_save_v6',JSON.stringify(o));return 'tier '+o.tierDone+' heroes '+o.heroes.length+' keys '+o.heroes.map(h=>h.key||'me').join(',')});
console.log(info);await p.reload();await p.waitForTimeout(700);
await p.evaluate(()=>{const b=[...document.querySelectorAll('nav button')].find(x=>/Company/.test(x.textContent));b&&b.click()});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/sim/n1.png',fullPage:true});
await p.evaluate(()=>{const b=[...document.querySelectorAll('nav button')].find(x=>/Battle/.test(x.textContent));b&&b.click()});await p.waitForTimeout(400);
await p.evaluate(()=>{document.querySelector('[data-a=pick][data-z="1"][data-d="1"]').click();document.querySelector('#modal [data-a=go]').click()});await p.waitForTimeout(1200);
await play('second');if(0)for(let i=0;i<0;i++){const r=await p.evaluate(()=>{const q=s=>document.querySelector(s);const h=q('#modal:not([hidden]) h3');if(h&&/Victory|Defeat|withdrew|headed/.test(h.textContent))return 'END:'+q('#modal').textContent;
  const a=q('#modal:not([hidden]) [data-a=ans][data-v="1"]');if(a){a.click();return 'ans'}const t=q('[data-a=tgt]');if(t){t.click();return 'tgt'}
  if(q('[data-a=bskip]')){const pm=q('.mvb[data-a=bmv]');if(pm&&Math.random()<.5){pm.click();return 'prio'}q('[data-a=bskip]').click();return 'skip'}
  const ms=[...document.querySelectorAll('.mvb[data-a=bmv]:not([aria-disabled])')];const m=ms.length&&Math.random()<.6?ms[Math.floor(Math.random()*ms.length)]:q('[data-a=bbasic]');if(m){m.click();return 'mv'}return ''});
  if(r==='prio'||r==='skip'){prio++;if(prio===1)await p.screenshot({path:'/tmp/sim/n3.png'})}
  if(r.startsWith('END')){end=r;break}if(i===6&&!shot){shot=1;await p.screenshot({path:'/tmp/sim/n2.png'})}await p.waitForTimeout(120)}
console.log('errors',errs.slice(0,5));await b.close()})();
