require('./run.js');
(async()=>{const p=['warrior','theron','anthony','violet','zenera'];for(const cd of [5,6]){setLockCd(cd);const r=[];for(const [zi,d,dl,g] of [[5,2,2,1],[7,3,2,3],[8,2,2,1]]){const lv=[1,4,8,13,18,22,27,32,37][zi]+dl;const [w]=await simParty(p,zi,d,lv,40,g);r.push(Math.round(w*100)+'%')}console.log('Lockdown cd',cd,r.join(' '))}})();
