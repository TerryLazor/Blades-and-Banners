require('./run.js');
(async()=>{const P=[['base',['warrior','theron','anthony','sidd','zenera']],['astrid>sidd',['warrior','theron','anthony','astrid','zenera']],['sara>sidd',['warrior','theron','anthony','sara','zenera']]];
for(const [zi,d,dl,g] of [[3,2,2,1],[5,2,2,1],[7,3,2,3]]){const row=[];for(const [n,p] of P){const lv=[1,4,8,13,18,22,27,32,37][zi]+dl;const [w]=await simParty(p,zi,d,lv,30,g);row.push(n+' '+Math.round(w*100)+'%')}console.log('zone',zi,'diff',d,' | '+row.join(' | '))}})();
