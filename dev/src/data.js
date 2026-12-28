// ===== Banners and Blades 0.18 — data =====
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const KEY='bnb_save_v6',OLDKEY='bnb_save_v5';
const VER='0.20.0';

// stats: core six take level points; sta/ene are bar sizes
const CORE=['hp','atk','def','sat','sdf','spd'];
const ST=['hp','atk','def','sat','sdf','spd','sta','ene'];
const STN={hp:'HP',atk:'ATK',def:'DEF',sat:'SP.ATK',sdf:'SP.DEF',spd:'SPD',sta:'Stamina',ene:'Energy',crit:'Crit',cd:'Crit damage',ls:'Life steal'};
const BASE={hp:800,atk:60,def:60,sat:60,sdf:60,spd:20};
const PER={hp:100,atk:10,def:10,sat:10,sdf:10,spd:2};
const PTS_PER_LVL=10;
// stat groups for the 500 blueprints
const GROUPS={def:['hp','def','sdf'],off:['atk','sat','spd'],bar:['sta','ene']};

// Aspects (the 10 builds), open to every hero
const ASP={
 vanguard:{n:'Vanguard',s:['hp','atk']},invoker:{n:'Invoker',s:['hp','sat']},striker:{n:'Striker',s:['atk','sat']},
 duelist:{n:'Duelist',s:['atk','spd']},tempest:{n:'Tempest',s:['sat','spd']},bulwark:{n:'Bulwark',s:['hp','def']},
 warden:{n:'Warden',s:['hp','sdf']},guardian:{n:'Guardian',s:['def','sdf']},sentinel:{n:'Sentinel',s:['def','spd']},
 mistwalker:{n:'Mistwalker',s:['sdf','spd']}};
const ASPK=Object.keys(ASP);

// Classes: blueprint (500), reach, passive, default kit for the main hero
const CLASSES={
 warrior:{n:'Warrior',role:'Frontline fighter',col:'#b8433a',w:'sword',reach:1,b:{hp:100,atk:100,def:80,sat:15,sdf:65,spd:50,sta:75,ene:15},pas:'unyielding',row:'F'},
 paladin:{n:'Paladin',role:'Guardian tank',col:'#b8902a',w:'hammer',reach:1,b:{hp:120,atk:20,def:120,sat:20,sdf:120,spd:20,sta:40,ene:40},pas:'steadfast',row:'F'},
 berserker:{n:'Berserker',role:'Bruiser',col:'#a3402a',w:'axe',reach:1,b:{hp:90,atk:130,def:40,sat:10,sdf:30,spd:70,sta:110,ene:20},pas:'bloodlust',row:'F'},
 rogue:{n:'Rogue',role:'Assassin',col:'#7550b3',w:'dagger',reach:3,b:{hp:45,atk:125,def:35,sat:15,sdf:30,spd:130,sta:100,ene:20},pas:'ambush',row:'M'},
 ranger:{n:'Ranger',role:'Marksman',col:'#3d8a4b',w:'bow',reach:2,b:{hp:55,atk:90,def:35,sat:90,sdf:35,spd:95,sta:60,ene:40},pas:'deadeye',row:'B'},
 mage:{n:'Mage',role:'Spellcaster',col:'#3d68c4',w:'staff',reach:2,b:{hp:50,atk:10,def:30,sat:135,sdf:90,spd:65,sta:15,ene:105},pas:'arcane',row:'B'},
 bard:{n:'Bard',role:'Support',col:'#3f8f7a',w:'drum',reach:2,b:{hp:65,atk:15,def:55,sat:95,sdf:80,spd:70,sta:20,ene:100},pas:'harmony',row:'B'}};
const CLS=Object.keys(CLASSES);
const WEAPON={sword:'Sword',hammer:'Warhammer',axe:'Axe',dagger:'Dagger',bow:'Bow',staff:'Staff',drum:'War drum'};

const PASSIVES={
 unyielding:{n:'Unyielding',d:'Once per battle, a hit that would drop it below 20% HP first gives it a shield worth 15% of its max HP.'},
 steadfast:{n:'Steadfast',d:'+1% DEF and SP.DEF at the start of each of its turns, up to +7%.'},
 bloodlust:{n:'Bloodlust',d:'More life steal as its HP drops: +3% below 70%, +6% below 50%, +10% below 25%.'},
 ambush:{n:'Ambush',d:'Its first ability each battle ignores the target\'s defences.'},
 deadeye:{n:'Deadeye',d:'+2% crit chance each turn it isn\'t hit, up to +10%. Resets when it is hit.'},
 arcane:{n:'Arcane Flow',d:'Each special move gives +3% SP.ATK for the rest of the battle, up to +15%.'},
 harmony:{n:'Harmony',d:'Heals and shields on allies below 30% HP are 25% stronger.'},
 static:{n:'Static Charge',d:'Immune to Paralysis. Her damaging hits add 1 Static; at 3 Static a target with no other status is Paralysed. +10% damage to Paralysed foes.'},
 venomblood:{n:'Venomblood',d:'Immune to Poison. Her damaging hits on a Poisoned foe add 1% of its max HP per Poison step (up to 10%), ignoring defences.'},
 crystal:{n:'Crystal Thorns',d:'Immune to Freeze. Whenever a Frozen foe deals damage, it takes 5% of its own max HP.'},
 papabear:{n:'Papa Bear',d:'When an ally below 40% HP takes damage, Anthony takes 30% of it for them.'},
 bedrock:{n:'Bedrock',d:'Can\'t be moved. No single hit deals more than 25% of his max HP.'},
 huntersmark:{n:'Hunter\'s Mark',d:'His critical hits add 1 Bleed stack.'},
 comeatme:{n:'Come At Me',d:'Every 2 rounds, she parries the first single-target hit of at least 5% of her max HP and counters for 35% ATK.'},
 stolenlight:{n:'Stolen Light',d:'Immune to Burn. +10% ATK and SP.ATK per Burned foe, up to +30%.'},
 lethal:{n:'Lethal Rounds',d:'Each shot gives +5% armour penetration, up to 30%. The 7th shot always crits with +70% crit damage, then her basic becomes a free Reload that resets the count. A missed 7th shot carries to her next damaging move; shots past 7 carry over.'},
 requiem:{n:'Requiem',d:'Immune to Sleep. +25% damage to sleeping foes.'},
 resolve:{n:'Resolve',d:'Each time he is hit, +1 Resolve (max 5): +4% damage reduction and +4% ATK per stack. Crits ignore the damage reduction.'},
 nullbrand:{n:'Nullbrand',d:'Takes 15% less special damage. Anyone who hits him with a special attack gets −15% SP.ATK for 2 turns.'},
 omen:{n:'Omen',d:'Immune to Freeze. Her single-target hits move her raven, Alchemy, onto that foe; her allies deal +10% damage to it.'},
 laststand:{n:'Last Stand',d:'Bleed on her is 3% per stack, up to 5 stacks. +10% ATK per Bleed stack on her. A main status that lands on her becomes 1 Bleed stack instead, until she has 5. Allies\' cleanses don\'t remove her Bleed.'},
 headbutt:{n:'Headbutt',d:'When a melee attacker hits him with a physical move, he headbutts back for 15% ATK with a 10% chance to Sleep. Once per move.'}};

// ---- moves ----
// tier: B basic, L light 15, M medium 25, H heavy 35, U ultimate (35 + cooldown)
// sc: atk | sat | grit | mix | adapt | def ; bar: sta | ene | mix | main
const TIERC={B:0,L:15,M:25,H:35,U:35};
const mv=(id,n,tier,tgt,o)=>({id,n,tier,tgt,cd:tier==='U'?5:0,...o});

const MOVES={
 // ===== class defaults (main hero) =====
 heavyswing:mv('heavyswing','Heavy Swing','M','foe',{sc:'atk',d:'130% ATK to one foe.',run:c=>c.hit(c.t,1.3)}),
 sundering:mv('sundering','Sundering Blow','M','foe',{sc:'atk',d:'100% ATK; the foe\'s DEF −20% for 2 turns.',run:c=>{if(c.hit(c.t,1))c.debuff(c.t,'def',-.2,2)}}),
 shieldwall:mv('shieldwall','Shield Wall','M','self',{d:'+40% DEF and taunts all foes for 2 turns.',run:c=>{c.buff(c.u,'def',.4,2);c.taunt(c.u,2)}}),
 secondwind:mv('secondwind','Second Wind','L','self',{d:'Heals 20% of its max HP.',run:c=>c.heal(c.u,c.u.max*.2)}),
 warlord:mv('warlord','Warlord\'s Cleave','U','foes',{sc:'atk',d:'100% ATK to every foe; allies +15% ATK for 3 turns.',run:c=>{c.each(c.foes(),t=>c.hit(t,1));c.each(c.allies(),a=>c.buff(a,'atk',.15,3))}}),

 radiant:mv('radiant','Radiant Strike','M','foe',{sc:'def',d:'100% DEF to one foe.',run:c=>c.hit(c.t,1)}),
 reckoning:mv('reckoning','Reckoning','M','foe',{sc:'def',d:'70% DEF; the foe\'s ATK and SP.ATK −15% for 2 turns.',run:c=>{if(c.hit(c.t,.7)){c.debuff(c.t,'atk',-.15,2);c.debuff(c.t,'sat',-.15,2)}}}),
 rampart:mv('rampart','Iron Rampart','M','self',{d:'+35% DEF and SP.DEF, taunts all foes and reflects 20% of damage taken, for 2 turns.',run:c=>{c.buff(c.u,'def',.35,2);c.buff(c.u,'sdf',.35,2);c.taunt(c.u,2);c.u.reflect=Math.max(c.u.reflect||0,.2);c.u.reflectT=2}}),
 guardshield:mv('guardshield','Guardian Shield','M','allies',{d:'Shields every ally for 10% of its max HP.',run:c=>c.each(c.allies(),a=>c.shield(a,c.u.max*.1))}),
 aegis:mv('aegis','Radiant Aegis','U','allies',{d:'Party DEF and SP.DEF +20% for 3 turns and a heal of 15% of its max HP.',run:c=>c.each(c.allies(),a=>{c.buff(a,'def',.2,3);c.buff(a,'sdf',.2,3);c.heal(a,c.u.max*.15)})}),

 reckless:mv('reckless','Reckless Strike','M','foe',{sc:'atk',d:'150% ATK; it takes 5% of its max HP in recoil.',run:c=>{c.hit(c.t,1.5);c.selfDmg(c.u,c.u.max*.05)}}),
 roar:mv('roar','Intimidating Roar','M','foes',{d:'Every foe\'s ATK −15% for 2 turns.',run:c=>c.each(c.foes(),t=>c.debuff(t,'atk',-.15,2))}),
 trance:mv('trance','Battle Trance','L','self',{d:'+25% SPD and +10% life steal for 3 turns.',run:c=>{c.buff(c.u,'spd',.25,3);c.buff(c.u,'ls',10,3)}}),
 frenzy:mv('frenzy','Blood Frenzy','L','self',{d:'+30% ATK and −15% DEF for 3 turns.',run:c=>{c.buff(c.u,'atk',.3,3);c.debuff(c.u,'def',-.15,3)}}),
 rampage:mv('rampage','Rampage','U','foes',{sc:'atk',d:'110% ATK to every foe with +25% life steal.',run:c=>{c.u.tmpLs=25;c.each(c.foes(),t=>c.hit(t,1.1));c.u.tmpLs=0}}),

 backstab:mv('backstab','Backstab','M','auto',{sc:'atk',d:'140% ATK to the foe with the lowest HP.',run:c=>c.hit(c.lowest(),1.4)}),
 cripple:mv('cripple','Crippling Strike','M','foe',{sc:'atk',d:'80% ATK; the foe\'s SPD −25% for 2 turns.',run:c=>{if(c.hit(c.t,.8))c.debuff(c.t,'spd',-.25,2)}}),
 shadowstep:mv('shadowstep','Shadowstep','L','self',{d:'+40% SPD for 2 turns.',run:c=>c.buff(c.u,'spd',.4,2)}),
 fanknives:mv('fanknives','Fan of Knives','H','foes',{sc:'atk',d:'55% ATK to every foe.',run:c=>c.each(c.foes(),t=>c.hit(t,.55))}),
 deathmark:mv('deathmark','Death Mark','U','foe',{sc:'atk',d:'200% ATK to one foe, +50% if it is below 40% HP.',run:c=>c.hit(c.t,c.t.hp<c.t.max*.4?3:2)}),

 aimed:mv('aimed','Aimed Shot','M','foe',{sc:'adapt',d:'130% adaptive to one foe.',run:c=>c.hit(c.t,1.3)}),
 pinning:mv('pinning','Pinning Shot','M','foe',{sc:'adapt',d:'90% adaptive; the foe\'s SPD −25% for 2 turns.',run:c=>{if(c.hit(c.t,.9))c.debuff(c.t,'spd',-.25,2)}}),
 windstep:mv('windstep','Wind Step','L','self',{d:'+25% SPD and +15% DEF and SP.DEF for 2 turns.',run:c=>{c.buff(c.u,'spd',.25,2);c.buff(c.u,'def',.15,2);c.buff(c.u,'sdf',.15,2)}}),
 hunterfocus:mv('hunterfocus','Hunter\'s Focus','L','self',{d:'+25% crit chance and +30% crit damage for 3 turns.',run:c=>{c.buff(c.u,'crit',25,3);c.buff(c.u,'cd',30,3)}}),
 stormvolley:mv('stormvolley','Storm Volley','U','foes',{sc:'grit',d:'100% grit to every foe, then a basic attack.',run:c=>{c.each(c.foes(),t=>c.hit(t,1));c.freeBasic()}}),

 arcanebolt:mv('arcanebolt','Arcane Bolt','M','foe',{sc:'sat',d:'130% SP.ATK to one foe.',run:c=>c.hit(c.t,1.3)}),
 mindrain:mv('mindrain','Mind Drain','M','foe',{sc:'sat',d:'90% SP.ATK; the foe\'s SP.ATK −20% for 2 turns.',run:c=>{if(c.hit(c.t,.9))c.debuff(c.t,'sat',-.2,2)}}),
 manashield:mv('manashield','Mana Shield','L','self',{d:'A shield worth 60% of its SP.DEF ×10.',run:c=>c.shield(c.u,c.stat(c.u,'sdf')*6)}),
 barrier:mv('barrier','Barrier','M','allies',{d:'Party SP.DEF +25% for 2 turns.',run:c=>c.each(c.allies(),a=>c.buff(a,'sdf',.25,2))}),
 meteor:mv('meteor','Meteor','U','foes',{sc:'sat',d:'120% SP.ATK to every foe.',run:c=>c.each(c.foes(),t=>c.hit(t,1.2))}),

 dissonance:mv('dissonance','Dissonance','M','foe',{sc:'sat',d:'120% SP.ATK; the foe\'s DEF and SP.DEF −15% for 2 turns.',run:c=>{if(c.hit(c.t,1.2)){c.debuff(c.t,'def',-.15,2);c.debuff(c.t,'sdf',-.15,2)}}}),
 soothing:mv('soothing','Soothing Melody','M','ally',{d:'Cleanses one ally and heals it a little.',run:c=>{c.cleanse(c.t);c.heal(c.t,c.healPow(.35))}}),
 ballad:mv('ballad','Ballad of Mending','H','allies',{d:'Heals the whole party.',run:c=>c.each(c.allies(),a=>c.heal(a,c.healPow(.45)))}),
 anthem:mv('anthem','Anthem of Valor','M','allies',{d:'Party ATK and SP.ATK +20% for 3 turns.',run:c=>c.each(c.allies(),a=>{c.buff(a,'atk',.2,3);c.buff(a,'sat',.2,3)})}),
 crescendo:mv('crescendo','Crescendo','U','allies',{d:'Heals the party, cleanses everyone (Fester too) and adds a small shield.',run:c=>c.each(c.allies(),a=>{c.cleanse(a,true);c.heal(a,c.healPow(.5));c.shield(a,a.max*.06)})}),

 // ===== Voltaria =====
 trample:mv('trample','Trample Charge','M','frontrow',{sc:'sat',d:'90% SP.ATK to the front row, +1 Static each.',dm:'90% to the front row; their SPD −15% for 2 turns.',run:c=>c.each(c.frontRow(),t=>{if(c.hit(t,.9)&&!c.has('static'))c.debuff(t,'spd',-.15,2)})}),
 magpull:mv('magpull','Magnetic Pull','L','foe',{any:1,d:'Drags one foe from the back into the front row, +1 Static.',dm:'Drags one foe from the back into the front row.',run:c=>{c.pull(c.t);if(c.has('static'))c.static(c.t)}}),
 lightrod:mv('lightrod','Lightning Rod','M','self',{d:'Taunts all foes for 2 turns and takes 15% less damage; attackers get 1 Static.',dm:'Taunts all foes for 2 turns and takes 15% less damage; attackers lose 10% SPD.',run:c=>{c.taunt(c.u,2);c.buff(c.u,'dr',15,2);c.u.rod=2}}),
 rubble:mv('rubble','Rubble Ward','L','ally',{d:'Shields her or an ally for 15% of her max HP.',run:c=>c.shield(c.t,c.u.max*.15)}),
 stampede:mv('stampede','Thunder Stampede','U','foes',{sc:'sat',d:'100% SP.ATK to every foe; Paralysed foes take +60% and 25% of their SP.DEF is ignored.',dm:'100% to every foe; their SPD −25% for 2 turns.',run:c=>c.each(c.foes(),t=>{const p=c.isSt(t,'para');if(c.hit(t,p?1.6:1,{ignSdf:p?.25:0})&&!c.has('static'))c.debuff(t,'spd',-.25,2)})}),

 // ===== Trutheenah =====
 thornlash:mv('thornlash','Thornlash','M','foe',{sc:'atk',any:1,d:'130% ATK to a foe in any row; applies Fester.',run:c=>{if(c.hit(c.t,1.3))c.fester(c.t)}}),
 bloodbind:mv('bloodbind','Bloodbind','M','foe',{sc:'atk',d:'100% ATK; SPD −25% for 2 turns and a 30% chance to Poison.',run:c=>{if(c.hit(c.t,1)){c.debuff(c.t,'spd',-.25,2);c.status(c.t,'poison',.3)}}}),
 rainstep:mv('rainstep','Rainstep','L','self',{d:'+30% SPD for 2 turns and a 30% chance to dodge the next damaging hit.',run:c=>{c.buff(c.u,'spd',.3,2);c.u.dodge=30}}),
 knifefan:mv('knifefan','Knife Fan','H','foes',{sc:'atk',d:'50% ATK to every foe; Poisoned foes lose 15% DEF for 2 turns.',run:c=>c.each(c.foes(),t=>{if(c.hit(t,.5)&&c.isSt(t,'poison'))c.debuff(t,'def',-.15,2)})}),
 downpour:mv('downpour','Crimson Downpour','U','foes',{sc:'atk',d:'90% ATK to every foe; Poisoned foes take +40% and their Poison jumps 2 steps; others have a 20% Poison chance.',run:c=>c.each(c.foes(),t=>{const p=c.isSt(t,'poison');if(c.hit(t,p?1.26:.9)){if(p&&t.st)t.st.n=Math.min(16,t.st.n+2);else if(!p)c.status(t,'poison',.2)}})}),

 // ===== Zenera =====
 crystallance:mv('crystallance','Crystal Lance','M','foe',{sc:'sat',d:'140% SP.ATK; 15% chance to Freeze.',run:c=>{if(c.hit(c.t,1.4))c.status(c.t,'freeze',.15)}}),
 glacialgaze:mv('glacialgaze','Glacial Gaze','M','foe',{any:1,sure:1,d:'Freezes one foe and gives Zenera +20% DEF for 2 turns. Always lands (cannot be dodged).',run:c=>{c.status(c.t,'freeze',1);c.buff(c.u,'def',.2,2)}}),
 mirrorcrystal:mv('mirrorcrystal','Mirror Crystal','L','ally',{d:'One ally takes 25% less physical damage for 2 turns.',run:c=>{c.t.mirror=2}}),
 frostnova:mv('frostnova','Frost Nova','H','foes',{sc:'sat',d:'50% SP.ATK to every foe; Frozen foes take +50%.',run:c=>c.each(c.foes(),t=>c.hit(t,c.isSt(t,'freeze')?.75:.5))}),
 moonglacier:mv('moonglacier','Moonlit Glacier','U','foes',{sc:'sat',d:'100% SP.ATK to every foe and every foe\'s ATK −20% for 3 turns.',run:c=>c.each(c.foes(),t=>{if(c.hit(t,1))c.debuff(t,'atk',-.2,3)})}),

 // ===== Anthony =====
 drumshock:mv('drumshock','Drum Shockwave','M','frontrow',{sc:'sat',d:'60% SP.ATK to the front row; their ATK and SP.ATK −10% for 2 turns.',run:c=>c.each(c.frontRow(),t=>{if(c.hit(t,.6)){c.debuff(t,'atk',-.1,2);c.debuff(t,'sat',-.1,2)}})}),
 therethere:mv('therethere','There, There','M','ally',{d:'Cleanses one ally, heals it for 5% of Anthony\'s max HP and gives +15% SPD for 2 turns.',run:c=>{c.cleanse(c.t);c.heal(c.t,c.u.max*.05);c.buff(c.t,'spd',.15,2)}}),
 guardianbeat:mv('guardianbeat','Guardian Beat','M','self',{d:'Taunts all foes for 2 turns; +25% DEF and SP.DEF.',run:c=>{c.taunt(c.u,2);c.buff(c.u,'def',.25,2);c.buff(c.u,'sdf',.25,2)}}),
 campfire:mv('campfire','Campfire Song','H','allies',{d:'Heals every ally for 8% of Anthony\'s max HP.',run:c=>c.each(c.allies(),a=>c.heal(a,c.u.max*.08))}),
 hearthsong:mv('hearthsong','Hearthsong','U','allies',{d:'Shields every ally for 10% of Anthony\'s max HP, +15% ATK and SP.ATK for 3 turns, removes Fester.',run:c=>c.each(c.allies(),a=>{c.shield(a,c.u.max*.1);c.buff(a,'atk',.15,3);c.buff(a,'sat',.15,3);a.fes=0})}),

 // ===== Theron =====
 seismic:mv('seismic','Seismic Slam','M','frontrow',{sc:'def',d:'70% DEF to the front row; their SPD −15% for 2 turns.',run:c=>c.each(c.frontRow(),t=>{if(c.hit(t,.7))c.debuff(t,'spd',-.15,2)})}),
 shieldbash:mv('shieldbash','Shield Bash','H','foe',{sc:'def',d:'80% DEF and Silences the foe for 1 turn.',run:c=>{if(c.hit(c.t,.8))c.silence(c.t)}}),
 shelter:mv('shelter','Mountain\'s Shelter','H','ally',{d:'Blocks everything aimed at him or one ally until the end of next round.',run:c=>{c.t.block=2;c.log(`${c.nm(c.t)} is sheltered`)}}),
 holdpass:mv('holdpass','Hold the Pass','M','self',{d:'Taunts all foes for 2 turns; takes 15% less damage while taunting.',run:c=>{c.taunt(c.u,2);c.buff(c.u,'dr',15,2)}}),
 embrace:mv('embrace','Mountain\'s Embrace','U','allies',{d:'Shields every ally for 12% of his max HP and taunts all foes for 2 turns; Bedrock\'s cap drops to 15%.',run:c=>{c.each(c.allies(),a=>c.shield(a,c.u.max*.12));c.taunt(c.u,2);c.u.bedrock15=2}}),

 // ===== Sidd =====
 barbed:mv('barbed','Barbed Volley','M','foe',{sc:'adapt',d:'3 arrows of 40% to one foe; 1 Bleed stack.',run:c=>{let any=0;for(let i=0;i<3;i++)if(c.t.hp>0&&c.hit(c.t,.4))any=1;if(any)c.bleed(c.t)}}),
 talondive:mv('talondive','Talon Dive','L','foe',{sc:'adapt',any:1,d:'50% and destroys the target\'s shield; 100% if it has none.',run:c=>{const s=c.t.shield>0;c.t.shield=0;c.hit(c.t,s?.5:1)}}),
 sandstep:mv('sandstep','Sandstorm Step','L','self',{d:'+25% SPD for 2 turns; his next basic attack is a guaranteed crit.',run:c=>{c.buff(c.u,'spd',.25,2);c.u.sureCrit=1}}),
 galeshot:mv('galeshot','Gale Shot','M','foe',{sc:'adapt',d:'70%; swaps the target with the unit behind it for 2 turns.',run:c=>{if(c.hit(c.t,.7))c.swap(c.t)}}),
 skyfall:mv('skyfall','Skyfall Volley','U','foes',{sc:'adapt',crit:1,d:'80% to every foe, +1 Bleed stack each (+40% to foes at 3 stacks). Can crit.',run:c=>c.each(c.foes(),t=>{const f=(t.bl||0)>=3;if(c.hit(t,f?1.2:.8,{crit:1})&&!f)c.bleed(t)})}),

 // ===== Sara =====
 bladestorm:mv('bladestorm','Blade Storm','M','frontrow',{sc:'atk',d:'2 hits of 45% ATK to every foe in the first row.',run:c=>c.each(c.frontRow(),t=>{c.hit(t,.45);if(t.hp>0)c.hit(t,.45)})}),
 bringiton:mv('bringiton','Bring It On','M','self',{d:'Taunts all foes for 2 turns; counters every single-target hit for 40% ATK; +20% life steal for 2 turns.',run:c=>{c.taunt(c.u,2);c.u.ctr=Math.max(c.u.ctr||0,.4);c.u.ctrT=2;c.buff(c.u,'ls',20,2)}}),
 stubborn:mv('stubborn','Stubborn Streak','M','self',{d:'Cleanses herself; +30% DEF and SP.DEF for 2 turns.',run:c=>{c.cleanse(c.u);c.buff(c.u,'def',.3,2);c.buff(c.u,'sdf',.3,2)}}),
 softspot:mv('softspot','Soft Spot','L','ally',{d:'For 3 turns, counters anyone who damages the chosen ally (35% ATK); +15% ATK while protecting them.',run:c=>{c.u.soft={id:c.t.uid,t:3};c.buff(c.u,'atk',.15,3)}}),
 fury:mv('fury','Fury Unleashed','U','self',{d:'For 3 turns: +35% ATK and +25% life steal, counters every single-target hit (50% ATK), one parry every round.',run:c=>{c.buff(c.u,'atk',.35,3);c.buff(c.u,'ls',25,3);c.u.ctr=Math.max(c.u.ctr||0,.5);c.u.ctrT=3;c.u.furyT=3}}),

 // ===== Azariah =====
 sunflare:mv('sunflare','Sunflare Strike','M','foe',{sc:'adapt',d:'105% adaptive; on a Burned target, 2 more flickers of 35%.',run:c=>{const b=c.isSt(c.t,'burn');if(c.hit(c.t,1.05)&&b)for(let i=0;i<2;i++)if(c.t.hp>0)c.hit(c.t,.35)}}),
 lanternflash:mv('lanternflash','Lantern Flash','L','foe',{any:1,sure:1,d:'Burns one foe (always lands); she gets priority next round.',run:c=>{c.status(c.t,'burn',1);c.u.prio=1}}),
 duskstep:mv('duskstep','Dusk Step','L','self',{d:'+30% SPD and her attacks ignore taunts for 2 turns.',run:c=>{c.buff(c.u,'spd',.3,2);c.u.duskT=2}}),
 embertrail:mv('embertrail','Ember Trail','H','foes',{sc:'adapt',d:'40% adaptive to every foe, 20% chance to Burn each.',run:c=>c.each(c.foes(),t=>{if(c.hit(t,.4))c.status(t,'burn',.2)})}),
 finalsunset:mv('finalsunset','Final Sunset','U','foe',{sc:'weak',d:'240% adaptive against the weaker defence; consumes a Burn for +60%.',run:c=>{const b=c.isSt(c.t,'burn');if(c.hit(c.t,b?3.84:2.4)&&b&&c.t.st&&c.t.st.k==='burn')c.t.st=null}}),

 // ===== Violet =====
 handcannon:mv('handcannon','Hand Cannon','M','foe',{sc:'atk',any:1,shot:1,d:'130% ATK to one foe in any row. A shot.',run:c=>vFire(c.u,c.t,1.3,{ability:1,single:1})}),
 quietdown:mv('quietdown','Quiet Down','H','foe',{sc:'atk',shot:1,d:'30% ATK to every foe in the chosen foe\'s row; 50% chance each to Silence for 1 turn. Counts as one shot.',run:c=>vRow(c.u,c.t)}),
 smoke:mv('smoke','Smoke and Mirrors','L','self',{d:'For 2 turns, single-target attacks on her have a 40% chance to miss; +20% SPD.',run:c=>{c.u.smoke=2;c.buff(c.u,'spd',.2,2)}}),
 bounty:mv('bounty','Bounty','M','foe',{any:1,prio:1,d:'Priority. Blocks everything aimed at her until her next turn and marks one foe for 3 turns: her shots at it count twice, her allies deal +10% damage to it.',run:c=>{blockTurn(c.u);c.t.bounty={by:c.u.uid,side:c.u.side,t:3};c.log(`${c.nm(c.t)} has a bounty on its head`)}}),
 lockdown:mv('lockdown','Lockdown','U','self',{prio:1,d:'Priority. Blocks everything aimed at her until her next turn; for 4 turns every shot counts double.',run:c=>{blockTurn(c.u);c.u.lockT=4;c.log(`${c.nm(c.u)} locks down`)}}),

 // ===== Zuree =====
 lull:mv('lull','Lull','L','foe',{sc:'sat',d:'60% SP.ATK; 30% chance to Sleep.',run:c=>{if(c.hit(c.t,.6))c.status(c.t,'sleep',.3)}}),
 mourningmist:mv('mourningmist','Mourning Mist','M','foe',{sc:'sat',d:'35% SP.ATK to every foe in the chosen foe\'s row; 20% chance to Sleep each.',run:c=>{const r=c.t.row;c.each(c.foes().filter(x=>x.row===r),t=>{if(c.hit(t,.35,{aoe:1,single:0}))c.status(t,'sleep',.2)})}}),
 nightmare:mv('nightmare','Nightmare','H','foe',{sc:'sat',d:'100% SP.ATK; against a sleeping foe +50% damage and she heals for 20% of the damage.',run:c=>{const sl=c.isSt(c.t,'sleep'),d=c.hit(c.t,sl?1.5:1);if(sl&&d>0)healRaw(c.u,d*.2)}}),
 slumber:mv('slumber','Slumber','H','ally',{af:(u,x)=>x!==u&&!isSt(x,'sleep'),d:'One ally (not herself, not one already asleep) is healed to full HP and cleansed of all statuses including Bleed (not Fester), then sleeps for exactly 2 turns.',run:c=>{const x=c.t;x.st=null;if(x.pas!=='laststand'){x.bl=0;x.blT=0}x.fx=x.fx.filter(f=>f.v>=0||f.k==='dr');healRaw(x,x.max-x.hp);x.st={k:'sleep',n:1,t:0,fixed:2};c.log(`${c.nm(x)} falls into a healing slumber`)}}),
 lullaby:mv('lullaby','Lullaby','U','foes',{sc:'sat',d:'80% SP.ATK to every foe; 15% chance to Sleep each.',run:c=>c.each(c.foes(),t=>{if(c.hit(t,.8))c.status(t,'sleep',.15)})}),

 // ===== Jonathan =====
 ironoath:mv('ironoath','Iron Oath','L','self',{d:'Shield worth 12% of his max HP and +20% DEF and SP.DEF for 2 turns. Recast while the shield is active adds 9%.',run:c=>{const u=c.u,act=u.shield>0&&u.oathOn;u.shield+=Math.round(u.max*(act?.09:.12));u.oathOn=1;c.buff(u,'def',.2,2);c.buff(u,'sdf',.2,2);c.log(`${c.nm(u)} swears an Iron Oath`)}}),
 royalchallenge:mv('royalchallenge','Royal Challenge','L','foe',{d:'One foe gets −15% ATK and −15% SP.ATK for 2 turns; he gains 1 Resolve.',run:c=>{c.debuff(c.t,'atk',-.15,2);c.debuff(c.t,'sat',-.15,2);c.u.res=Math.min(5,(c.u.res||0)+1)}}),
 sweeping:mv('sweeping','Sweeping Judgment','M','frontrow',{sc:'atk',d:'70% ATK to every foe in the front row; heals 10% of the damage dealt.',run:c=>{let tot=0;c.each(c.frontRow(),t=>{tot+=c.hit(t,.7)||0});if(tot)healRaw(c.u,tot*.1)}}),
 kneel:mv('kneel','Kneel','H','foe',{sc:'atk',d:'110% ATK; +30% if the foe is below 50% HP.',run:c=>c.hit(c.t,c.t.hp<c.t.max*.5?1.43:1.1)}),
 crownless:mv('crownless','Crownless Verdict','U','foe',{sc:'atk',d:'100% ATK plus 25% of the foe\'s missing HP as true damage (capped at 150% ATK against bosses). On a kill the cooldown drops to 2 and he gains max Resolve.',run:c=>{const u=c.u,t=c.t;c.hit(t,1);if(t.hp>0){let x=.25*(t.max-t.hp);if(t.boss)x=Math.min(x,2.2*1.5*S_(u,'atk'));x=Math.round(x);if(x>0){takeDmg(t,x);c.log(`${c.nm(t)} takes ${x} true damage`)}}if(t.hp<=0){u.cd.ult=2;u.res=5}}}),

 // ===== Paul =====
 spellward:mv('spellward','Spellward','L','ally',{d:'One ally or himself: a shield worth 10% of his max HP that only absorbs special damage (+7.5% on recast while active), and their SP.DEF raised by 30% of his SP.DEF for 2 turns.',run:c=>{const x=c.t,u=c.u;x.sshield=(x.sshield>0?x.sshield+u.max*.075:u.max*.1);x.sshield=Math.round(x.sshield);addFx(x,'sdf',.3*S_(u,'sdf')/Math.max(1,x.s.sdf),2);c.log(`${c.nm(x)} is spellwarded`)}}),
 unbind:mv('unbind','Unbind','L','ally',{af:(u,x)=>!(u.unb&&u.unb.id===x.uid&&(u.tc||0)<u.unb.until),d:'Removes one hero\'s main status and Bleed (not Fester). He can\'t Unbind the same hero again for his next 2 turns.',run:c=>{c.cleanse(c.t);c.u.unb={id:c.t.uid,until:(c.u.tc||0)+3}}}),
 dispel:mv('dispel','Dispel','M','foe',{sc:'sdf',d:'55% SP.DEF to one foe and removes all their buffs; +30% if a buff was removed.',run:c=>{const had=c.t.fx.some(f=>f.v>0);c.t.fx=c.t.fx.filter(f=>!(f.v>0));if(had)c.log(`${c.nm(c.t)}'s buffs are dispelled`);c.hit(c.t,had?.715:.55)}}),
 hushblade:mv('hushblade','Hush Blade','H','foe',{sc:'sdf',d:'75% SP.DEF; Silences the foe if it used a special move on its last turn.',run:c=>{if(c.hit(c.t,.75)&&c.t.lastSp)c.silence(c.t)}}),
 nullzone:mv('nullzone','Null Zone','U','allies',{d:'Cleanses every ally and himself, Fester included. For 2 turns, single-target special attacks on his allies are redirected to him, and special attacks hitting him lose 10 points of penetration (can go negative).',run:c=>{c.each(c.allies(),a=>c.cleanse(a,true));B.nz[c.u.side]={u:c.u,t:2};c.u.nzT=2;c.log(`${c.nm(c.u)} opens a Null Zone`)}}),

 // ===== Mortikah =====
 chillingverse:mv('chillingverse','Chilling Verse','L','foe',{sc:'sat',d:'60% SP.ATK; 30% chance to Freeze.',run:c=>{if(c.hit(c.t,.6))c.status(c.t,'freeze',.3)}}),
 spotlight:mv('spotlight','Spotlight','L','ally',{d:'One ally gets +20% ATK and SP.ATK for 2 turns, and +10% crit chance against the raven\'s target.',run:c=>{c.buff(c.t,'atk',.2,2);c.buff(c.t,'sat',.2,2);c.t.spot=2}}),
 encore:mv('encore','Encore','M','allies',{d:'Heals every ally for 100% of her SP.ATK + 50% of her SP.DEF; allies below 50% HP are healed 50% more.',run:c=>c.each(c.allies(),a=>{let x=S_(c.u,'sat')+.5*S_(c.u,'sdf');if(a.hp<a.max*.5)x*=1.5;c.heal(a,x)})}),
 murder:mv('murder','Murder of Crows','H','foes',{sc:'sat',d:'30% SP.ATK to every foe; the raven\'s target takes 3 extra hits of 20%.',run:c=>{c.each(c.foes(),t=>c.hit(t,.3));const r=c.foes().find(t=>B.raven&&B.raven[c.u.side]===t.uid);if(r)for(let i=0;i<3;i++)if(r.hp>0)c.hit(r,.2,{aoe:0})}}),
 wintersaria:mv('wintersaria','Winter\'s Aria','U','foes',{d:'Every foe gets −25% ATK and SPD for 3 turns, and a 20% chance to Freeze.',run:c=>c.each(c.foes(),t=>{c.debuff(t,'atk',-.25,3);c.debuff(t,'spd',-.25,3);c.status(t,'freeze',.2)})}),

 // ===== Bjorn =====
 hookingaxe:mv('hookingaxe','Hooking Axe','L','foe',{sc:'atk',d:'60% ATK; adds 1 Bleed stack.',run:c=>{if(c.hit(c.t,.6))c.bleed(c.t)}}),
 thunderstomp:mv('thunderstomp','Thunder Stomp','M','frontrow',{sc:'atk',d:'50% ATK to every foe in the front row; 25% chance to Paralyse each.',run:c=>c.each(c.frontRow(),t=>{if(c.hit(t,.5))c.status(t,'para',.25)})}),
 bloodrage:mv('bloodrage','Blood Rage','H','self',{d:'+25% ATK for 2 turns.',run:c=>c.buff(c.u,'atk',.25,2)}),
 raidercleave:mv('raidercleave','Raider\'s Cleave','H','foe',{sc:'atk',d:'120% ATK; +10% per Bleed stack on the foe, and refreshes its Bleed.',run:c=>{const b=c.t.bl||0;if(c.hit(c.t,1.2*(1+.1*b))&&c.t.bl>0)c.t.blT=3}}),
// ===== Astrid =====
 scarletveil:mv('scarletveil','Scarlet Veil','L','ally',{d:'Shields one ally or herself for 10% of her max HP; the next foe to hit them gets 1 Bleed stack.',run:c=>{c.shield(c.t,c.u.max*.1);c.t.veil=1}}),
 rosethorn:mv('rosethorn','Rose Thorn','M','foe',{sc:'atk',d:'75% ATK and 1 Bleed stack. For 3 turns, 5% of each hit she takes per Bleed stack on herself (up to 25%) is reflected back at the attacker instead.',run:c=>{if(c.hit(c.t,.75))c.bleed(c.t);c.u.thornT=3}}),
 crimsonarc:mv('crimsonarc','Crimson Arc','M','frontrow',{sc:'atk',d:'60% ATK to every foe in the front row, 1 Bleed stack each.',run:c=>c.each(c.frontRow(),t=>{if(c.hit(t,.6))c.bleed(t)})}),
 redwaltz:mv('redwaltz','Red Waltz','H','foe',{sc:'atk',d:'3 strikes of 40% ATK; the last adds 1 Bleed stack. +10% damage per Bleed stack on herself.',run:c=>{const m=.4*(1+.1*(c.u.bl||0));for(let i=0;i<3;i++){if(c.t.hp<=0)break;const d=c.hit(c.t,m);if(i===2&&d)c.bleed(c.t)}}}),
 lastdance:mv('lastdance','Last Dance','U','self',{prio:1,once:1,d:'Priority, once per stage. Blocks everything until her next turn. For the rest of the stage: −25% DEF and SP.DEF, +25% ATK and SPD, +10% armour penetration and 10% life steal. Clears her stat debuffs and makes her immune to new ones.',run:c=>{const u=c.u;blockTurn(u);u.fx=u.fx.filter(f=>f.v>=0);u.dance=1;u.usedOnce=1;c.log(`${c.nm(u)} sheds her armour for the <b>Last Dance</b>`)}}),
 deathcanwait:mv('deathcanwait','Death Can Wait','U','self',{cd:6,d:'For 3 turns he can\'t drop below 1 HP and has 25% life steal. 6-turn cooldown.',run:c=>{c.u.undying=3;c.buff(c.u,'ls',25,3);c.log(`${c.nm(c.u)} refuses to die`)}})
};

// basic attacks
const BASICS={
 cls:{n:'Strike',sc:'auto',m:1,d:'100% adaptive: uses your higher attack stat (ATK against DEF, or SP.ATK against SP.DEF; half of each when they are within 10%).'},paladin:{n:'Hammer Blow',sc:'def',m:.6,d:'60% DEF: your DEF against the target\'s DEF (physical).'},
 voltaria:{n:'Debris Volley',sc:'sat',m:1,d:'100% SP.ATK against SP.DEF. Adds 1 Static.'},trutheenah:{n:'Fang Slash',sc:'atk',m:1,cleave:.4,d:'100% ATK against DEF with a 15% chance to Poison. The whip also hits one other foe in the same row for 40% ATK (5% Poison chance).'},zenera:{n:'Starlight Bolt',sc:'sat',m:1,d:'100% SP.ATK against SP.DEF.'},
 anthony:{n:'Drumbeat',sc:'sat',m:1,d:'100% SP.ATK against SP.DEF.'},theron:{n:'Hammerfall',sc:'def',m:.6,d:'60% DEF: his DEF against the target\'s DEF (physical).'},sidd:{n:'Desert Arrow',sc:'adapt',m:1,d:'100% adaptive: half ATK against DEF and half SP.ATK against SP.DEF while the two stay within 10%, otherwise his higher one. His crits add 1 Bleed stack.'},sara:{n:'Twin Slash',sc:'atk',m:.5,hits:2,d:'Hits twice, 50% ATK against DEF each time. Each hit can crit separately.'},
 azariah:{n:'Sunlit Slash',sc:'adapt',m:1,d:'100% adaptive.'},
 violet:{n:'Twin Shot',sc:'atk',m:.4,twin:1,d:'2 shots of 40% ATK; each can crit. The second bullet hits another foe in the same row, else a random reachable foe. After the 7th shot it becomes Reload.'},
 zuree:{n:'Toll',sc:'sat',m:.5,d:'50% SP.ATK against SP.DEF.'},
 jonathan:{n:'Royal Cleave',sc:'atk',m:.6,rcleave:.2,d:'60% ATK to the target, plus 20% ATK to one other foe in the same row and one in the next row back.'},
 paul:{n:'Warden\'s Strike',sc:'sdf',m:.45,d:'45% SP.DEF: his SP.DEF against the target\'s SP.DEF (special).'},
 mortikah:{n:'Raven\'s Peck',sc:'sat',m:.5,d:'50% SP.ATK against SP.DEF. Moves her raven onto the target.'},
 bjorn:{n:'Axe Chop',sc:'atk',m:.7,d:'70% ATK against DEF.'},
 astrid:{n:'Gentle Blade',sc:'atk',m:.8,gentle:1,d:'80% ATK and 1 Bleed stack. Heals her for 5% of the damage per Bleed stack on the target.'}};
const ROWPEN={warrior:{F:1,M:.85,B:.6},paladin:{F:1,M:.85,B:.6},berserker:{F:1,M:1,B:.6},rogue:{F:1,M:1,B:.75}};
const AOEROW={F:1,M:.85,B:.7};

const CLASS_KIT={
 warrior:['heavyswing','sundering','shieldwall','secondwind','warlord'],
 paladin:['radiant','reckoning','rampart','guardshield','aegis'],
 berserker:['reckless','roar','trance','frenzy','rampage'],
 rogue:['backstab','cripple','shadowstep','fanknives','deathmark'],
 ranger:['aimed','pinning','windstep','hunterfocus','stormvolley'],
 mage:['arcanebolt','mindrain','manashield','barrier','meteor'],
 bard:['dissonance','soothing','ballad','anthem','crescendo']};

// ---- unique heroes ----
const HEROES={
 voltaria:{n:'Voltaria',title:'the Thunder Rider',cls:'warrior',g:'F',tier:1,art:'voltaria',b:{hp:95,def:65,sdf:65,atk:15,sat:105,spd:65,sta:15,ene:75},pas:'static',imm:'para',bars:'ene',kit:['trample','magpull','lightrod','rubble','stampede'],row:'F'},
 trutheenah:{n:'Trutheenah',title:'the Venom Whip',cls:'rogue',g:'F',tier:1,art:'trutheenah',b:{hp:55,def:40,sdf:30,atk:120,sat:15,spd:120,sta:100,ene:20},pas:'venomblood',imm:'poison',bars:'sta',kit:['thornlash','bloodbind','rainstep','knifefan','downpour'],row:'M'},
 zenera:{n:'Zenera',title:'the Moonlit Scholar',cls:'mage',g:'F',tier:1,art:'zenera',b:{hp:55,def:45,sdf:85,atk:10,sat:125,spd:60,sta:15,ene:105},pas:'crystal',imm:'freeze',bars:'ene',kit:['crystallance','glacialgaze','mirrorcrystal','frostnova','moonglacier'],row:'B'},
 anthony:{n:'Anthony',title:'the Hearth Drummer',cls:'bard',g:'M',tier:1,art:'anthony',b:{hp:90,def:65,sdf:65,atk:15,sat:65,spd:80,sta:20,ene:100},pas:'papabear',bars:'ene',kit:['drumshock','therethere','guardianbeat','campfire','hearthsong'],row:'B'},
 theron:{n:'Theron',title:'the Unmoving Mountain',cls:'paladin',g:'M',tier:1,art:'theron',b:{hp:135,def:125,sdf:100,atk:20,sat:15,spd:25,sta:60,ene:20},pas:'bedrock',bars:'sta',kit:['seismic','shieldbash','shelter','holdpass','embrace'],row:'F'},
 sidd:{n:'Sidd',title:'the Desert Falcon',cls:'ranger',g:'M',tier:1,art:'sidd',b:{hp:55,def:35,sdf:35,atk:90,sat:90,spd:95,sta:50,ene:50},pas:'huntersmark',kit:['barbed','talondive','sandstep','galeshot','skyfall'],row:'B'},
 sara:{n:'Sara',title:'the Fiery Heart',cls:'berserker',g:'F',tier:1,art:'sara',b:{hp:105,def:45,sdf:30,atk:125,sat:10,spd:55,sta:110,ene:20},pas:'comeatme',bars:'sta',kit:['bladestorm','bringiton','stubborn','softspot','fury'],row:'F'},
 azariah:{n:'Azariah',title:'the Dusk Lantern',cls:'rogue',g:'F',tier:2,art:'azariah',b:{hp:45,def:35,sdf:30,atk:80,sat:75,spd:115,sta:60,ene:60},pas:'stolenlight',imm:'burn',kit:['sunflare','lanternflash','duskstep','embertrail','finalsunset'],row:'M'},
 violet:{n:'Violet',title:'Last Round',cls:'ranger',g:'F',tier:2,art:'violet',b:{hp:60,def:35,sdf:30,atk:140,sat:15,spd:120,sta:85,ene:15},pas:'lethal',bars:'sta',kit:['handcannon','quietdown','smoke','bounty','lockdown'],row:'B'},
 zuree:{n:'Zuree',title:'the Hollow Bell',cls:'mage',g:'F',tier:2,art:'zuree',b:{hp:55,def:30,sdf:85,atk:10,sat:120,spd:80,sta:15,ene:105},pas:'requiem',imm:'sleep',bars:'ene',kit:['lull','mourningmist','nightmare','slumber','lullaby'],row:'B'},
 jonathan:{n:'Jonathan',title:'the Crownless',cls:'warrior',g:'M',tier:2,art:'jonathan',b:{hp:110,def:85,sdf:70,atk:95,sat:15,spd:35,sta:75,ene:15},pas:'resolve',bars:'sta',kit:['ironoath','royalchallenge','sweeping','kneel','crownless'],row:'F'},
 paul:{n:'Paul',title:'the Unbound',cls:'paladin',g:'M',tier:2,art:'paul',b:{hp:110,def:50,sdf:200,atk:20,sat:20,spd:20,sta:40,ene:40},pas:'nullbrand',bars:'ene',kit:['spellward','unbind','dispel','hushblade','nullzone'],row:'F'},
 mortikah:{n:'Mortikah',title:'the Raven Diva',cls:'bard',g:'F',tier:2,art:'mortikah',b:{hp:60,def:45,sdf:80,atk:15,sat:105,spd:75,sta:20,ene:100},pas:'omen',imm:'freeze',bars:'ene',kit:['chillingverse','spotlight','encore','murder','wintersaria'],row:'B'},
 bjorn:{n:'Bjorn',title:'the Iron Skull',cls:'berserker',g:'M',tier:2,art:'bjorn',b:{hp:105,def:45,sdf:30,atk:125,sat:10,spd:55,sta:110,ene:20},pas:'headbutt',bars:'sta',ultcd:6,kit:['hookingaxe','thunderstomp','bloodrage','raidercleave','deathcanwait'],row:'F'},
 astrid:{n:'Astrid',title:'the Last Dancer',cls:'warrior',g:'F',tier:3,art:'astrid',alt:'astrid_dance',b:{hp:85,def:70,sdf:70,atk:85,sat:15,spd:85,sta:75,ene:15},pas:'laststand',bars:'sta',kit:['scarletveil','rosethorn','crimsonarc','redwaltz','lastdance'],row:'F'}};
const HK=Object.keys(HEROES);
const COMING=[['More heroes','Designed to be worth unlocking']];

// ---- statuses ----
const STS={burn:{n:'Burned',c:'#ffb07a'},freeze:{n:'Frozen',c:'#9fd3f5'},para:{n:'Paralysed',c:'#f5e06b'},poison:{n:'Poisoned',c:'#9ccc65'},sleep:{n:'Asleep',c:'#c5b8f0'}};

// ---- essences ----
const ESS={
 might:{n:'Might',d:'+10% ATK',g:'Damage'},sorcery:{n:'Sorcery',d:'+10% SP.ATK',g:'Damage'},precision:{n:'Precision',d:'+15% crit chance',g:'Damage'},
 ferocity:{n:'Ferocity',d:'+40% crit damage',g:'Damage'},bloodthirst:{n:'Bloodthirst',d:'+10% life steal',g:'Damage'},mastery:{n:'Mastery',d:'+12% ability damage',g:'Damage'},
 edge:{n:'Edge',d:'+15% basic attack damage',g:'Damage'},execute:{n:'Execute',d:'+30% damage to foes below 40% HP',g:'Damage',u:1},opening:{n:'Opening Strike',d:'+60% damage on its first attack',g:'Damage',u:1},
 abreak:{n:'Armour Break',d:'Ignores DEF equal to 3× item level',g:'Penetration'},sbreak:{n:'Special Break',d:'Ignores SP.DEF equal to 3× item level',g:'Penetration'},
 ashred:{n:'Armour Shred',d:'Ignores 10% of DEF',g:'Penetration'},sshred:{n:'Special Shred',d:'Ignores 10% of SP.DEF',g:'Penetration'},twin:{n:'Twin Shred',d:'Ignores 5% of DEF and SP.DEF',g:'Penetration'},
 vitality:{n:'Vitality',d:'+10% HP',g:'Defence'},bastion:{n:'Bastion',d:'+20% DEF',g:'Defence'},warding:{n:'Warding',d:'+20% SP.DEF',g:'Defence'},fortress:{n:'Fortress',d:'+10% DEF and SP.DEF',g:'Defence'},
 guard:{n:'Guard',d:'−8% damage taken',g:'Defence'},thorns:{n:'Thorns',d:'Reflects 25% of damage taken',g:'Defence',u:1},fortify:{n:'Fortify',d:'−15% enemy penetration',g:'Defence'},
 regen:{n:'Regeneration',d:'Heals 5% of max HP each turn',g:'Sustain',u:1},vigor:{n:'Vigor',d:'+25% healing received',g:'Sustain'},swiftness:{n:'Swiftness',d:'+15% SPD',g:'Sustain'},
 endurance:{n:'Endurance',d:'+15% max Stamina',g:'Sustain'},focus:{n:'Focus',d:'+15% max Energy',g:'Sustain'},clarity:{n:'Clarity',d:'+5 Stamina and Energy refill each turn',g:'Sustain',u:1},
 mending:{n:'Mending',d:'+15% healing done',g:'Support'},wardlight:{n:'Warding Light',d:'Its heals also shield for 15% of the heal',g:'Support',u:1},radaura:{n:'Radiant Aura',d:'Allies take 5% less damage (one per party)',g:'Support',u:1},
 fester:{n:'Fester',d:'Dealing or taking damage applies Fester (healing −50% for 2 turns)',g:'Control',u:1}};
const ESK=Object.keys(ESS);

// ---- gear ----
const SLOTS=['weapon','head','chest','legs','hands','feet'];
const SLN={weapon:'Weapon',head:'Helm',chest:'Chest',legs:'Leggings',hands:'Gloves',feet:'Boots'};
const RAR=[{n:'Common',c:'#c9c3d4'},{n:'Uncommon',c:'#6fd08c'},{n:'Rare',c:'#6fa8ff'},{n:'Epic',c:'#c08bff'},{n:'Legendary',c:'#ffb347'}];
const ESLOTS=[0,0,0,1,2];
const GPAS={ // gear passives, fixed: [key, text, epic value, legendary value]
 ls:['Life steal','%',3,6],crit:['Crit chance','%',4,8],cd:['Crit damage','%',10,20],hpPct:['Max HP','%',4,8],heal:['Healing done','%',5,10],dr:['Damage taken','−%',3,5],spdPct:['SPD','%',4,8]};
const GPK=Object.keys(GPAS);
const DTAB=[[90,10,0,0],[75,20,5,0],[66,20,10,4],[45,25,20,10]];

// ---- regions and enemies ----
// foe: [name, family, role (F fighter, T tank, A assassin, C caster, H healer), hpM, atkM, defM, sdfM, spd, type P|S, moves...]
const DIFF=[{n:'Easy',c:'#8fd19e',lv:0,cnt:[1,1]},{n:'Medium',c:'#9ec2f2',lv:0,cnt:[2,3]},{n:'Hard',c:'#f0b46a',lv:1,cnt:[3,4]},{n:'Extreme',c:'#ef8a80',lv:2,cnt:[4,5]}];
const FAMP={
 Humanoid:'M5 11a7 7 0 0 1 14 0v6H5zM9 17v3M15 17v3M8 12h8',Beast:'M4 4l4 5h8l4-5v9a8 8 0 0 1-16 0zM9 13h.01M15 13h.01M11 17h2',
 Caster:'M12 2l3 7H9zM6 21l6-12 6 12zM12 14v3',Undead:'M6 10a6 6 0 0 1 12 0v4l-2 2v3H8v-3l-2-2zM9.5 11h.01M14.5 11h.01M11 19v-2M13 19v-2',
 Ooze:'M4 18c0-6 3-11 8-11s8 5 8 11zM9 13h.01M15 13h.01',Spirit:'M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11zM10 14h.01M14 14h.01',
 Construct:'M5 5h14v14H5zM9 9h6v6H9zM12 2v3M12 19v3M2 12h3M19 12h3',Giant:'M7 21v-6l-3-4 3-7h10l3 7-3 4v6zM9 10h.01M15 10h.01',
 Dragon:'M3 18c3-1 5-4 6-8l3 3 3-9 6 4-4 2 1 5c-3 0-5 1-7 3z',Demon:'M6 3l2 5M18 3l-2 5M5 12a7 7 0 0 0 14 0c0-2-1-4-3-4H8c-2 0-3 2-3 4zM9.5 12h.01M14.5 12h.01',
 Abyssal:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'};
// enemy moves: {n, k (kind), m, st (status), ch (chance), aoe, ...}
const EMV={
 atk:{n:'Attack',m:1,basic:1},
 club:{n:'Club',m:1},trick:{n:'Dirty Trick',m:.7,deb:['spd',-.15]},bite:{n:'Bite',m:1},savage:{n:'Savage Bite',m:1.2,bleed:1},
 slam:{n:'Slam',m:.9},ooze:{n:'Toxic Ooze',m:.6,sp:1,st:'poison',ch:.2},slash:{n:'Slash',m:1},rend:{n:'Rend',m:1.4},
 backstab:{n:'Backstab',m:1.3,low:1},curse:{n:'Curse',aoeDeb:[['atk',-.15],['sat',-.15]]},hexflame:{n:'Hex Flame',m:.8,sp:1,st:'burn',ch:.2},
 bone:{n:'Bone Strike',m:.9},harden:{n:'Harden',selfBuff:[['def',.4]],taunt:2},drain:{n:'Drain',m:1.1,ls:50,fester:1},
 wail:{n:'Wail',m:.7,sp:1,front:1,st:'sleep',ch:.15},frostbite:{n:'Frost Bite',m:1.1,st:'freeze',ch:.15},regen:{n:'Club',m:1},
 chill:{n:'Chill',m:.5,sp:1,aoe:1,st:'freeze',ch:.1},drag:{n:'Drag',m:1,st:'poison',ch:.2},lure:{n:'Lure',sp:1,st:'sleep',ch:1,sure:1},
 rot:{n:'Rot Curse',sp:1,fester:1,st:'poison',ch:.3},firebolt:{n:'Fire Bolt',m:1,sp:1,st:'burn',ch:.2},molten:{n:'Molten Skin',selfBuff:[['def',.3]],taunt:2,reflect:.15},
 breath:{n:'Flame Breath',m:.7,sp:1,aoe:1,st:'burn',ch:.15},ambush:{n:'Ambush',m:1.5,back:1},mend:{n:'Mend',heal:1},
 protocol:{n:'Guard Protocol',selfBuff:[['def',.4],['sdf',.4]],taunt:2},shock:{n:'Shock',m:.8,sp:1,st:'para',ch:.25},
 chain:{n:'Chain Lightning',m:.6,sp:1,aoe:1,st:'para',ch:.15},oath:{n:'Oathbreaker',m:1,silence:1},shade:{n:'Shadow Cut',m:1.4,bleed:1},
 voidgaze:{n:'Void Gaze',sp:1,st:'sleep',ch:1,sure:1},maul:{n:'Maul',m:1.2,bleed:1},spark:{n:'Void Spark',m:.9,sp:1,st:'burn',ch:.15},
 dread:{n:'Dread Call',aoeDeb:[['atk',-.15],['sat',-.15]]},warcry:{n:'War Cry',selfBuff:[['atk',.3],['sat',.3]]},sweep:{n:'Sweep',m:.75,aoe:1},
 bossbreath:{n:'Breath',m:.85,sp:1,aoe:1}};
const Z=[
 {n:'Whispering Woods',st:3,lvl:1,col:'#2f6b3f',hint:'Mostly physical beasts. A gentle start.',foes:[['Goblin','Humanoid','F',1,1,1,.9,9,'P','club','trick'],['Dire Wolf','Beast','F',.8,1.1,.7,.7,14,'P','bite','savage'],['Moss Slime','Ooze','T',1.3,.8,.6,1.4,6,'S','slam','ooze']],boss:['Goblin Chief','Humanoid','F',1,1.1,1.1,.8,10,'P','club','warcry','sweep']},
 {n:'Bandit Hideout',st:4,lvl:4,col:'#7a5a33',hint:'Fast cutthroats and a witch who saps your strength.',foes:[['Bandit','Humanoid','F',1,1,1,.8,10,'P','slash','rend'],['Cutthroat','Humanoid','A',.8,1.2,.7,.7,15,'P','slash','backstab'],['Hedge Witch','Caster','C',.8,1.15,.6,1.3,11,'S','hexflame','curse']],boss:['Bandit King','Humanoid','F',1.1,1.15,1.2,.8,12,'P','rend','warcry','sweep']},
 {n:'Sunken Crypt',st:5,lvl:8,col:'#3b4f6b',hint:'Armoured undead. Special damage cuts through them.',foes:[['Skeleton','Undead','T',.9,1,1.5,.6,9,'P','bone','harden'],['Ghoul','Undead','F',1.2,1,.9,.9,8,'P','bone','drain'],['Wraith','Spirit','C',.8,1.25,1.6,.5,14,'S','hexflame','wail']],boss:['Lich Acolyte','Undead','C',1,1.25,.8,1.5,11,'S','chill','curse','bossbreath']},
 {n:'Frostfang Summit',st:5,lvl:13,col:'#3a7a8c',hint:'Trolls shrug off blades, wisps chill the whole party.',foes:[['Frost Wolf','Beast','F',.9,1.1,.8,.8,14,'P','bite','frostbite'],['Ice Troll','Giant','T',1.5,1,1.4,.6,6,'P','club','harden'],['Ice Wisp','Spirit','C',.8,1.15,.6,1.5,12,'S','chill','frostbite']],boss:['Frost Wyrm','Dragon','C',1.2,1.2,1.2,1.2,10,'S','frostbite','bossbreath','chill']},
 {n:'Mirelight Marsh',st:4,lvl:18,col:'#4b5d2a',hint:'Spirits that put you to sleep and poison you. Bring a cleanse.',foes:[['Bog Lurker','Beast','T',1.3,1.1,1,.8,8,'P','slam','drag'],['Will-o\'-wisp','Spirit','C',.7,1.2,.5,1.4,16,'S','hexflame','lure'],['Marsh Hag','Caster','C',.9,1.2,.7,1.2,11,'S','hexflame','rot']],boss:['Mire Queen','Spirit','C',1.2,1.25,1,1.3,11,'S','rot','lure','bossbreath']},
 {n:'Ember Peak',st:5,lvl:22,col:'#8c3322',hint:'Burns everywhere. Physical heroes suffer less from it.',foes:[['Fire Imp','Demon','C',.7,1.2,.6,1.3,15,'S','firebolt','firebolt'],['Magma Golem','Construct','T',1.6,1,1.8,.5,5,'P','slam','molten'],['Drake','Dragon','C',1.2,1.2,1,1,11,'S','firebolt','breath']],boss:['Elder Dragon','Dragon','C',1.3,1.3,1.3,1.3,12,'S','firebolt','bossbreath','warcry']},
 {n:'Sunscar Desert',st:5,lvl:27,col:'#a8742c',hint:'Raider bands with a healer and stalkers who hit your back line.',foes:[['Sand Raider','Humanoid','F',1,1.1,1,.8,12,'P','slash','rend'],['Dune Stalker','Humanoid','A',.8,1.25,.7,.7,17,'P','slash','ambush'],['Sun Priest','Caster','H',.9,1.2,.7,1.3,10,'S','hexflame','mend']],boss:['Raider Warlord','Humanoid','F',1.2,1.2,1.2,.9,12,'P','rend','warcry','sweep']},
 {n:'Stormspire Ruins',st:6,lvl:32,col:'#4b5a7a',hint:'Armoured constructs and lightning that paralyses.',foes:[['Iron Sentinel','Construct','T',1.6,1,1.8,.6,6,'P','slam','protocol'],['Spark Wisp','Spirit','C',.7,1.25,.5,1.5,16,'S','shock','shock'],['Storm Golem','Construct','C',1.3,1.15,1.2,1,8,'S','shock','chain']],boss:['Thunder Colossus','Construct','C',1.4,1.3,1.5,1.1,9,'S','chain','bossbreath','protocol']},
 {n:'The Hollow Throne',st:7,lvl:37,col:'#3a2a4a',hint:'The last stronghold of the Hollow King.',foes:[['Fallen Knight','Undead','T',1.3,1.15,1.4,1,9,'P','slash','oath'],['Shade Blade','Spirit','A',.8,1.3,.7,.8,18,'P','slash','shade'],['Void Seer','Caster','C',.9,1.3,.7,1.4,11,'S','hexflame','voidgaze']],boss:['The Hollow King','Undead','F',1.5,1.35,1.4,1.4,12,'S','sweep','voidgaze','warcry']},
 {n:'The Endless Abyss',st:999,lvl:30,endless:1,col:'#221a33',hint:'No bottom. Each floor is a level deeper; a warden guards every fifth. Leave whenever you like and keep what you found.',foes:[['Abyssal Horror','Abyssal','F',1.2,1.15,1.1,1,10,'P','slash','maul'],['Abyssal Wisp','Abyssal','C',.8,1.2,.6,1.4,15,'S','spark','spark'],['Abyssal Brute','Abyssal','T',1.5,1.1,1.5,.7,7,'P','slam','protocol'],['Abyssal Caller','Abyssal','C',.9,1.25,.7,1.3,11,'S','spark','dread']],boss:['Abyss Warden','Abyssal','C',1.3,1.3,1.3,1.3,12,'S','bossbreath','dread','maul']},
 {n:'The Tower',st:100,lvl:2,tower:1,col:'#2a3550',hint:'A hundred floors, each harder than the last. A guardian waits on every tenth floor and saves your progress.',foes:[],boss:null}];
const TGU=[['Gatekeeper of Stone','Construct','T',1.3,1.15,1.3,1,10,'P','slam','protocol','sweep'],['The Ashen Duelist','Humanoid','A',1.1,1.3,1,1,16,'P','rend','shade','backstab'],['Mother of Spiders','Beast','C',1.2,1.2,1,1.2,13,'S','ooze','rot','chill'],['The Iron Abbot','Construct','T',1.5,1.1,1.6,1.1,8,'P','slam','protocol','warcry'],['Stormcaller Veyra','Caster','C',1.1,1.35,.9,1.3,14,'S','chain','shock','bossbreath'],['The Bone Regent','Undead','C',1.3,1.3,1.2,1.4,11,'S','drain','wail','curse'],['Twin-Blade Kassar','Humanoid','A',1.2,1.4,1.1,1,18,'P','shade','rend','sweep'],['The Drowned Choir','Spirit','C',1.4,1.35,1.1,1.5,11,'S','lure','wail','bossbreath'],['Warlord Thane Grim','Humanoid','F',1.6,1.4,1.5,1.2,12,'P','rend','warcry','sweep'],['The Crowned Hollow','Undead','F',1.8,1.45,1.5,1.5,13,'S','voidgaze','bossbreath','warcry']];
const TOWERPOOL=[].concat(...Z.filter(z=>!z.tower&&!z.endless).map(z=>z.foes));
