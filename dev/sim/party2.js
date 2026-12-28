require('./run.js');
(async()=>{const P=[['warrior','theron','trutheenah','zenera','anthony'],['mage','sara','voltaria','sidd','anthony'],['warrior','jonathan','violet','zuree','mortikah'],['mage','bjorn','paul','azariah','mortikah'],['bard','jonathan','bjorn','violet','zuree']];
console.log('teams: old1 old2 new1 new2 new3');
for(const [zi,d,dl,g] of [[1,1,0,0],[3,1,0,1],[3,2,2,1],[5,2,2,1],[5,3,2,3],[7,3,2,3],[8,2,2,1]]){const row=[];for(const p of P){const lv=[1,4,8,13,18,22,27,32,37][zi]+dl;const [w,s]=await simParty(p,zi,d,lv,24,g);row.push(Math.round(w*100)+'%')}console.log('zone',zi,'diff',d,'lvl+'+dl,'gear',g,row.join(' '))}})().catch(e=>console.log(e.stack));
