const fs=require('fs');const src=['data','core','battle','game'].map(f=>fs.readFileSync('../src/'+f+'.js','utf8')).join('\n');
global.document={querySelector:()=>null};global.localStorage={getItem:()=>null,setItem:()=>{}};
eval(src+`
function t(label,clears){S=fresh();S.mode='normal';const me=newHero({main:1,name:'T',g:'M',cls:'warrior',lvl:5});S.heroes.push(me);S.me=me.id;S.party=[me.id];S.clears=clears;const rep=[];checkUnlocks(rep);console.log(label.padEnd(46),'tier',S.tierDone,'heroes',S.heroes.length)}
t('4 easy clears',{'0_0':4});
t('5 clears mixed (easy+medium)',{'0_0':3,'1_1':2});
t('5 clears + 4 medium in region 2+',{'0_0':1,'1_1':2,'3_1':2});
t('5 medium+ clears (hard, crypt count)',{'1_1':2,'1_3':1,'2_1':2});
t('medium in Whispering Woods do not count',{'0_1':9});
t('5 hard+ in Crypt or later',{'1_1':5,'2_2':2,'4_3':3});
t('hard in Bandit Hideout does not count for 3rd',{'1_2':9});
t('everything at once (old save)',{'0_0':10,'1_1':6,'5_2':5});
`);
