// ===== DATABÁZE: ČAS A KALENDÁŘ =====
const MESICE=["leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"];
const DNY=["pondělí","úterý","středa","čtvrtek","pátek","sobota","neděle"];
// jen měsíce, které patří celé do jednoho ročního období (hraniční měsíce vynecháváme)
const OBDOBI_MES={jaro:["duben","květen"],leto:["červenec","srpen"],podzim:["říjen","listopad"],zima:["leden","únor"]};
const ZACATEK=[["jaro","březen"],["léto","červen"],["podzim","září"],["zima","prosinec"]];
const DNY_2P=["v pondělí","v úterý","ve středu","ve čtvrtek","v pátek","v sobotu","v neděli"];
const CAS_VETY=[["Včera jsme byli v kině.","minulost"],["Loni jsme jeli k moři.","minulost"],["Ráno jsem snědl rohlík.","minulost"],["Minulý týden jsem byl nemocný.","minulost"],
  ["Když byla babička malá, chodila do školy pěšky.","minulost"],["Právě teď píšu test.","přítomnost"],["Venku teď prší.","přítomnost"],["Maminka zrovna vaří oběd.","přítomnost"],
  ["Teď sedím v lavici.","přítomnost"],["Zítra pojedeme k dědovi.","budoucnost"],["Příští týden budu mít narozeniny.","budoucnost"],["Až vyrostu, budu hasičem.","budoucnost"],
  ["O prázdninách pojedeme stanovat.","budoucnost"],["Večer si budu číst.","budoucnost"]];
const cap=s=>s[0].toUpperCase()+s.slice(1);

const TEST=[
 {title:"Seřaď za sebou",hint:"Přetáhni měsíce nebo dny do okének ve správném pořadí.",
  explain:`<p>Rok začíná <b>lednem</b> a končí <b>prosincem</b>. Týden začíná <b>pondělím</b> a končí <b>nedělí</b>. Zkus si měsíce nebo dny potichu říct od začátku.</p>`,
  gen:()=>{const rows=[];const used=new Set();
    // bez přechodu přes konec roku / týdne (prosinec → leden, neděle → pondělí), aby pořadí bylo jednoznačné
    while(rows.length<3){const s=Math.floor(rnd()*9);if(used.has(s))continue;used.add(s);rows.push({label:"Měsíce:",items:[0,1,2,3].map(i=>MESICE[s+i])})}
    pick([0,1,2,3],1).forEach(s=>rows.push({label:"Dny:",items:[0,1,2,3].map(i=>DNY[s+i])}));
    return {type:"order",rows}}},

 {title:"Měsíce a roční období",hint:"Do kterého ročního období měsíc patří?",
  explain:`<p>Každé roční období trvá asi tři měsíce a začíná kolem 21. dne v měsíci. Měsíce, ve kterých se období střídají, tu proto nejsou.</p>`,
  gen:()=>({type:"baskets",baskets:[["jaro","🌷 Jaro"],["leto","☀️ Léto"],["podzim","🍂 Podzim"],["zima","❄️ Zima"]],items:items(OBDOBI_MES,2)})},

 {title:"Kalendář",hint:"Vyber správnou odpověď.",
  explain:`<p>Pomůže ti kalendář – podívej se, jak jdou měsíce a dny po sobě. Víkend jsou dny, kdy se nechodí do školy ani do práce.</p>`,
  gen:()=>{const rows=[];
    pick(ZACATEK,2).forEach(([o,m])=>rows.push(choice(`Ve kterém měsíci začíná ${o}?`,m,ZACATEK.map(x=>x[1]))));
    const mi=Math.floor(rnd()*11);rows.push(choice(`Který měsíc je po měsíci <b>${MESICE[mi]}</b>?`,MESICE[mi+1],MESICE.filter(x=>x!==MESICE[mi])));
    const mj=1+Math.floor(rnd()*11);rows.push(choice(`Který měsíc je před měsícem <b>${MESICE[mj]}</b>?`,MESICE[mj-1],MESICE.filter(x=>x!==MESICE[mj])));
    const di=Math.floor(rnd()*6);rows.push(choice(`Který den je po dni <b>${DNY[di]}</b>?`,DNY[di+1],DNY.filter(x=>x!==DNY[di])));
    rows.push(...pick([choice("Kolik měsíců má rok?","12",["7","10","12","24"]),choice("Kolik dní má týden?","7",["5","7","10","12"]),
      choice("Který měsíc je první v roce?","leden",["leden","září","prosinec","březen"]),choice("Který měsíc je poslední v roce?","prosinec",["prosinec","srpen","leden","listopad"]),
      choice("Kterým měsícem začíná školní rok?","září",["září","leden","červen","březen"]),choice("Které dny jsou víkend?","sobota a neděle",["sobota a neděle","pondělí a úterý","pátek a sobota"])],1));
    return {type:"choice",rows:shuffle(rows)}}},

 {title:"Kolik je hodin?",hint:"Podívej se na hodiny a vyber, kolik je hodin. <b>Malá ručička</b> ukazuje hodiny, <b>velká ručička</b> minuty.",
  explain:`<ul><li>Velká ručička nahoře na 12 – <b>celá hodina</b>.</li><li>Velká ručička vpravo na 3 – <b>čtvrt na</b> příští hodinu.</li><li>Velká ručička dole na 6 – <b>půl</b> příští hodiny.</li><li>Velká ručička vlevo na 9 – <b>tři čtvrtě na</b> příští hodinu.</li></ul><p>Pozor: při čtvrt, půl a tři čtvrtě je malá ručička <b>mezi čísly</b> a počítáme s tou hodinou, <b>která přijde</b>.</p>`,
  gen:()=>{const rows=[],used=new Set();
    while(rows.length<6){const h=1+Math.floor(rnd()*12),m=one([0,15,30,45]);if(used.has(h+':'+m))continue;used.add(h+':'+m);
      const a=casSlovy(h,m),d1=casSlovy(h%12+1,m),d2=casSlovy((h+10)%12+1,m),d3=casSlovy(h,one([0,15,30,45].filter(x=>x!==m)));
      rows.push({q:clockSVG(h,m,false),a,opts:shuffle([a,...pick([d1,d2,d3].filter(x=>x!==a),2)])})}
    return {type:"choice",rows}}},

 {title:"Nastav hodiny",hint:"Nastav ručičky na správný čas. Ručičku chyť a posuň, nebo použij tlačítka ◀ ▶.",
  explain:`<p>Nejdřív nastav <b>velkou ručičku</b> (minuty): celá = nahoru, čtvrt = doprava, půl = dolů, tři čtvrtě = doleva. Potom <b>malou ručičku</b> (hodiny) – při čtvrt, půl a tři čtvrtě ukazuje mezi čísla, blíž k hodině, která přijde.</p>`,
  gen:()=>{const rows=[],used=new Set();
    while(rows.length<6){const h=1+Math.floor(rnd()*12),m=one([0,15,30,45]);if((h===12&&m===30)||used.has(h+':'+m))continue;used.add(h+':'+m);rows.push({h,m})}
    return {type:"clockset",rows}}},
 {title:"Včera, dnes, zítra",hint:"Vyber správný den.",
  explain:`<p><b>Včera</b> je den před dneškem, <b>zítra</b> den po dnešku. Vezmi den, který je dnes, a posuň se o jeden zpátky nebo dopředu.</p>`,
  gen:()=>{const rows=[];const used=new Set();
    while(rows.length<4){const d=Math.floor(rnd()*7),z=rnd()<.5;const key=d+'-'+z;if(used.has(key))continue;used.add(key);
      const a=z?DNY[(d+1)%7]:DNY[(d+6)%7];
      rows.push(choice(`Dnes je <b>${DNY[d]}</b>. ${z?"Zítra bude…":"Včera bylo…"}`,a,DNY.filter(x=>x!==DNY[d])))}
    return {type:"choice",rows}}},

 {title:"Minulost, přítomnost, budoucnost",hint:"Kdy se to děje? Už se to stalo, děje se to teď, nebo se to teprve stane?",
  explain:`<p><b>Minulost</b> – už se to stalo. <b>Přítomnost</b> – děje se to právě teď. <b>Budoucnost</b> – teprve se to stane. Hledej ve větě slovo, které říká, <b>kdy</b> se to děje.</p>`,
  gen:()=>({type:"choice",rows:pick(CAS_VETY,6).map(([v,a])=>({q:v,a,opts:["minulost","přítomnost","budoucnost"]}))})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Rok má 12 měsíců.",true],["Únor je nejkratší měsíc v roce.",true],["Školní rok začíná v září.",true],["Vánoce slavíme v prosinci.",true],
    ["Po neděli je pondělí.",true],["Sobota a neděle jsou víkend.",true],["Hlavní prázdniny jsou v červenci a srpnu.",true],["Velikonoce slavíme na jaře.",true],
    ["Týden má 5 dní.",false],["Hlavní prázdniny jsou v zimě.",false],["Velikonoce slavíme na podzim.",false],["Kalendářní rok začíná 1. září.",false],
    ["Po úterý je čtvrtek.",false],["Leden je poslední měsíc v roce.",false],["Léto začíná v prosinci.",false],["Rok má 7 měsíců.",false]])})},

 {title:"Najdi vetřelce",hint:"Tři slova patří k sobě, jedno ne. Škrtni vetřelce.",
  explain:`<p>Zeptej se: Jsou to všechno měsíce? Dny v týdnu? Roční období? Pracovní dny (pondělí až pátek), nebo víkend?</p>`,
  gen:()=>{const w=shuffle([...pick(DNY.slice(0,5),3),one(["sobota","neděle"])]);
    return {type:"odd",rows:[...odds({mesice:MESICE,dny:DNY,obdobi:["jaro","léto","podzim","zima"]},1),{words:w,odd:w.find(x=>x==="sobota"||x==="neděle")}]}}}
];
