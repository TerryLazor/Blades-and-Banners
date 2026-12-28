const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join('\n');
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
S=fresh();const h=newHero({key:'violet',cls:'ranger',g:'F',lvl:10});autoSpend(h);S.heroes.push(h);S.party=[h.id];
B={log:[],fl:[],H:[],E:[],tnt:{0:null,1:null},nz:{},raven:{},bledThis:new Set(),czDone:new Set(),hbDone:new Set()};
const v=mkHU(h);v.row='B';B.H=[v];const dummy=()=>{const e=mkEU(['Dummy','Humanoid','T',50,1,1,1,5,'P','club'],10,false,1);e.row='F';return e};B.E=[dummy(),dummy()];
const st=()=>'shots='+v.shots+' reload='+(v.reload||0)+' carry='+(v.carry||0)+' lethalC='+(v.lethalC||0);
for(let i=0;i<4;i++){doBasic(v,B.E[0]);console.log('basic',i+1,st())}
doBasic(v,B.E[0]);console.log('reload?',st());
console.log(B.log.filter(x=>/Last Round|reload|critical/.test(x)).slice(-4).map(x=>x.replace(/<[^>]+>/g,'')).join(' / '));
// lockdown overflow: set shots 6, lockdown on
v.shots=6;v.lockT=4;doMove(v,'handcannon',B.E[0]);console.log('after hand cannon in lockdown',st());
doBasic(v,B.E[0]);console.log('after reload',st());
// missed 7th: block target
v.lockT=0;v.shots=6;B.E[0].block=5;doMove(v,'handcannon',B.E[0]);console.log('missed 7th',st());B.E[0].block=0;
v.last=null;doMove(v,'quietdown',B.E[0]);console.log('quietdown after carry',st());
console.log('bar',JSON.stringify(v.bmax),'oneBar',v.oneBar);
`);
