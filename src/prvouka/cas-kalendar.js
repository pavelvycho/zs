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
  explain:`<p><b>Měsíce:</b> leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec.<br><b>Dny:</b> pondělí, úterý, středa, čtvrtek, pátek, sobota, neděle.</p>`,
  gen:()=>{const rows=[];const used=new Set();
    // bez přechodu přes konec roku / týdne (prosinec → leden, neděle → pondělí), aby pořadí bylo jednoznačné
    while(rows.length<4){const s=Math.floor(rnd()*9);if(used.has(s))continue;used.add(s);rows.push({label:"Měsíce:",items:[0,1,2,3].map(i=>MESICE[s+i])})}
    pick([0,1,2,3],2).forEach(s=>rows.push({label:"Dny:",items:[0,1,2,3].map(i=>DNY[s+i])}));
    return {type:"order",rows}}},

 {title:"Měsíce a roční období",hint:"Do kterého ročního období měsíc patří?",
  explain:`<p>Jaro začíná v <b>březnu</b>, léto v <b>červnu</b>, podzim v <b>září</b> a zima v <b>prosinci</b> (vždy kolem 21. dne v měsíci). Měsíce, kdy se roční období střídají, tady proto nejsou.</p>`,
  gen:()=>({type:"baskets",baskets:[["jaro","🌷 Jaro"],["leto","☀️ Léto"],["podzim","🍂 Podzim"],["zima","❄️ Zima"]],items:items(OBDOBI_MES,2)})},

 {title:"Kalendář",hint:"Vyber správnou odpověď.",
  explain:`<p>Rok má <b>12 měsíců</b>, týden <b>7 dní</b>. Sobota a neděle jsou <b>víkend</b>. Kalendářní rok začíná <b>1. ledna</b>, školní rok <b>1. září</b>.</p>`,
  gen:()=>{const rows=[];
    pick(ZACATEK,2).forEach(([o,m])=>rows.push(choice(`Ve kterém měsíci začíná ${o}?`,m,ZACATEK.map(x=>x[1]))));
    const mi=Math.floor(rnd()*11);rows.push(choice(`Který měsíc je po měsíci <b>${MESICE[mi]}</b>?`,MESICE[mi+1],MESICE.filter(x=>x!==MESICE[mi])));
    const mj=1+Math.floor(rnd()*11);rows.push(choice(`Který měsíc je před měsícem <b>${MESICE[mj]}</b>?`,MESICE[mj-1],MESICE.filter(x=>x!==MESICE[mj])));
    const di=Math.floor(rnd()*6);rows.push(choice(`Který den je po dni <b>${DNY[di]}</b>?`,DNY[di+1],DNY.filter(x=>x!==DNY[di])));
    rows.push(...pick([choice("Kolik měsíců má rok?","12",["7","10","12","24"]),choice("Kolik dní má týden?","7",["5","7","10","12"]),
      choice("Který měsíc je první v roce?","leden",["leden","září","prosinec","březen"]),choice("Který měsíc je poslední v roce?","prosinec",["prosinec","srpen","leden","listopad"]),
      choice("Kterým měsícem začíná školní rok?","září",["září","leden","červen","březen"]),choice("Které dny jsou víkend?","sobota a neděle",["sobota a neděle","pondělí a úterý","pátek a sobota"])],3));
    return {type:"choice",rows:shuffle(rows)}}},

 {title:"Včera, dnes, zítra",hint:"Vyber správný den.",
  explain:`<p><b>Včera</b> byl den před dneškem, <b>zítra</b> bude den po dnešku. Když je dnes středa, včera bylo úterý a zítra bude čtvrtek.</p>`,
  gen:()=>{const rows=[];const used=new Set();
    while(rows.length<8){const d=Math.floor(rnd()*7),z=rnd()<.5;const key=d+'-'+z;if(used.has(key))continue;used.add(key);
      const a=z?DNY[(d+1)%7]:DNY[(d+6)%7];
      rows.push(choice(`Dnes je <b>${DNY[d]}</b>. ${z?"Zítra bude…":"Včera bylo…"}`,a,DNY.filter(x=>x!==DNY[d])))}
    return {type:"choice",rows}}},

 {title:"Minulost, přítomnost, budoucnost",hint:"Kdy se to děje? Už se to stalo, děje se to teď, nebo se to teprve stane?",
  explain:`<p><b>Minulost</b> – už se to stalo (včera, loni, ráno). <b>Přítomnost</b> – děje se to právě teď. <b>Budoucnost</b> – teprve se to stane (zítra, příští týden, až vyrostu).</p>`,
  gen:()=>({type:"choice",rows:pick(CAS_VETY,8).map(([v,a])=>({q:v,a,opts:["minulost","přítomnost","budoucnost"]}))})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Rok má 12 měsíců.",true],["Únor je nejkratší měsíc v roce.",true],["Školní rok začíná v září.",true],["Vánoce slavíme v prosinci.",true],
    ["Po neděli je pondělí.",true],["Sobota a neděle jsou víkend.",true],["Hlavní prázdniny jsou v červenci a srpnu.",true],["Velikonoce slavíme na jaře.",true],
    ["Týden má 5 dní.",false],["Hlavní prázdniny jsou v zimě.",false],["Velikonoce slavíme na podzim.",false],["Kalendářní rok začíná 1. září.",false],
    ["Po úterý je čtvrtek.",false],["Leden je poslední měsíc v roce.",false],["Léto začíná v prosinci.",false],["Rok má 7 měsíců.",false]])})},

 {title:"Najdi vetřelce",hint:"Tři slova patří k sobě, jedno ne. Škrtni vetřelce.",
  explain:`<p>Zeptej se: Jsou to všechno měsíce? Dny v týdnu? Roční období? Pracovní dny (pondělí až pátek), nebo víkend?</p>`,
  gen:()=>{const w=shuffle([...pick(DNY.slice(0,5),3),one(["sobota","neděle"])]);
    return {type:"odd",rows:[...odds({mesice:MESICE,dny:DNY,obdobi:["jaro","léto","podzim","zima"]},3),{words:w,odd:w.find(x=>x==="sobota"||x==="neděle")}]}}}
];
