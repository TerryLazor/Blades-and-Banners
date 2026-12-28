const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join('\n');
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
S=fresh();const h=newHero({key:'astrid',cls:'warrior',g:'F',lvl:14});autoSpend(h);S.heroes.push(h);S.party=[h.id];
B={log:[],fl:[],H:[],E:[],tnt:{0:null,1:null},nz:{},raven:{},bledThis:new Set(),czDone:new Set(),hbDone:new Set()};
const a=mkHU(h);a.row='F';B.H=[a];const e=mkEU(['Dummy','Humanoid','F',50,1,1,1,5,'P','club'],14,false,1);e.row='F';B.E=[e];
const L=()=>B.log.slice(-3).map(x=>x.replace(/<[^>]+>/g,'')).join(' / ');
const atk0=S_(a,'atk');setStatus(a,'burn',1);console.log('burn ->',a.st,a.bl,L());
for(let i=0;i<5;i++)setStatus(a,'freeze',1);console.log('after 6 statuses: st',a.st&&a.st.k,'bl',a.bl,'atk x',(S_(a,'atk')/atk0).toFixed(2));
a.st=null;cleanse(a);console.log('ally cleanse keeps bleed',a.bl);
endRound();console.log('bleed tick pct',((a.max-a.hp)/a.max).toFixed(3),'(expect 0.150)');
a.hp=a.max;doMove(a,'rosethorn',e);const hp0=a.hp;hit(e,a,1,{sc:'atk',single:1});console.log('thorns',L());
a.last=null;doMove(a,'scarletveil',a);hit(e,a,1,{sc:'atk',single:1});console.log('veil: dummy bleed',e.bl);
a.cd.ult=0;a.last=null;addFx(a,'atk',-.3,3);const pre=S_(a,'atk');doMove(a,'lastdance');console.log('dance: atk before',Math.round(pre),'after',Math.round(S_(a,'atk')),'block',a.block,'fx neg',a.fx.filter(f=>f.v<0).length);
addFx(a,'atk',-.5,2);console.log('debuff immune', a.fx.filter(f=>f.v<0).length===0, 'canUse again:',canUse(a,'lastdance'));
const hpE=e.hp;a.hp=Math.round(a.max*.5);const hpA=a.hp;doBasic(a,e);console.log('gentle: dmg',hpE-e.hp,'healed',a.hp-hpA,'target bl',e.bl);
`);
