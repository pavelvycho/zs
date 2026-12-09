// ===== DATABÁZE: OVOCE A ZELENINA =====
const PLODY={
  malvice:["jablko","hruška"],
  peckovice:["třešeň","višeň","švestka","meruňka","broskev"],
  bobule:["rybíz","angrešt","borůvka","hroznové víno","brusinka"],
  souplodi:["malina","ostružina","jahoda"],
  skorapkove:["vlašský ořech","lískový oříšek"]
};
const PLODY_NAZEV={malvice:"malvice",peckovice:"peckovice",bobule:"bobule",souplodi:"souplodí",skorapkove:"skořápkový plod"};
const UVNITR={malvice:"jádřinec s jadérky",peckovice:"jedna pecka",bobule:"hodně drobných semínek"};
const ZELENINA={
  korenova:["mrkev","petržel","celer","ředkvička"],
  cibulova:["cibule","česnek","pórek"],
  listova:["hlávkový salát","špenát"],
  plodova:["rajče","okurka","paprika","dýně"],
  kostalova:["zelí","kapusta","květák","brokolice","kedluben"],
  lusteniny:["hrách","fazole","čočka"]
};
const ZEL_NAZEV={korenova:"kořenová",cibulova:"cibulová",listova:"listová",plodova:"plodová",kostalova:"košťálová",lusteniny:"luštěnina"};
const KDE={strom:["jablko","hruška","třešeň","višeň","švestka","meruňka","broskev","vlašský ořech"],
  ker:["rybíz","angrešt","malina","ostružina","borůvka","lískový oříšek"],bylina:["jahoda"]};
const KDE_NAZEV={strom:"na stromě",ker:"na keři",bylina:"na nízké bylině"};

const TEST=[
 {title:"Druhy ovoce",hint:"Přetáhni každé ovoce do košíku podle toho, jaký je to plod.",
  explain:`<p>Představ si, že ovoce rozkrojíš. Co je uvnitř?</p><ul><li><b>Malvice</b> – uprostřed jádřinec s několika jadérky.</li><li><b>Peckovice</b> – uvnitř jedna velká tvrdá pecka.</li><li><b>Bobule</b> – dužnatý plod, v dužině hodně drobných semínek.</li><li><b>Souplodí</b> – plod složený z mnoha malých kuliček nebo plodů.</li><li><b>Skořápkové plody</b> – jádro schované v tvrdé skořápce.</li></ul>`,
  gen:()=>({type:"baskets",baskets:[["malvice","🍎 Malvice<small>uvnitř jádřinec</small>"],["peckovice","🍒 Peckovice<small>uvnitř pecka</small>"],["bobule","🍇 Bobule<small>hodně drobných semínek</small>"],["souplodi","🍓 Souplodí<small>složené z malých plodů</small>"],["skorapkove","🌰 Skořápkové plody<small>tvrdá skořápka</small>"]],items:items(PLODY,2)})},

 {title:"Co je uvnitř?",hint:"Vyber, co najdeš uvnitř ovoce.",
  explain:`<p>Představ si ovoce rozkrojené napůl. <b>Jádřinec</b> je uprostřed a má několik jadérek. <b>Pecka</b> je jedna, velká a tvrdá. <b>Drobná semínka</b> jsou rozptýlená v celé dužině.</p>`,
  gen:()=>{const all=["malvice","peckovice","bobule"].flatMap(k=>PLODY[k].map(f=>[f,k]));
    return {type:"choice",rows:pick(all,6).map(([f,k])=>choice(`Uvnitř ovoce <b>${f}</b> je…`,UVNITR[k],Object.values(UVNITR)))}}},

 {title:"Druhy zeleniny",hint:"Přetáhni zeleninu do košíku podle toho, kterou část rostliny jíme.",
  explain:`<p>Rozhoduje, <b>kterou část rostliny jíme</b>:</p><ul><li><b>Kořenová</b> – kořen, který roste pod zemí.</li><li><b>Cibulová</b> – cibuli složenou z vrstev.</li><li><b>Listová</b> – listy.</li><li><b>Plodová</b> – plody, které rostou nad zemí.</li><li><b>Košťálová</b> – hlávku, růžice nebo ztlustlý stonek (bulvu).</li><li><b>Luštěniny</b> – semena, která rostou v luscích.</li></ul>`,
  gen:()=>({type:"baskets",baskets:[["korenova","🥕 Kořenová<small>jíme kořen</small>"],["cibulova","🧅 Cibulová<small>jíme cibuli</small>"],["listova","🥬 Listová<small>jíme listy</small>"],["plodova","🍅 Plodová<small>jíme plody</small>"],["kostalova","🥦 Košťálová<small>hlávka, růžice, bulva</small>"],["lusteniny","🫘 Luštěniny<small>semena z lusků</small>"]],items:items(ZELENINA,2)})},

 {title:"Kde roste?",hint:"Vyber, kde ovoce roste.",
  explain:`<p><b>Strom</b> je vysoký a má jeden silný kmen. <b>Keř</b> je nižší a od země se větví do více stonků. <b>Bylina</b> je nízká rostlina s měkkým zeleným stonkem.</p>`,
  gen:()=>{const all=Object.entries(KDE).flatMap(([k,a])=>a.map(f=>[f,k]));
    const rows=[["jahoda","bylina"],...pick(all.filter(x=>x[0]!=="jahoda"),7)];
    return {type:"choice",rows:shuffle(rows).map(([f,k])=>({q:`<b>${f}</b> roste…`,a:KDE_NAZEV[k],opts:Object.values(KDE_NAZEV)}))}}},

 {title:"Najdi vetřelce",hint:"Tři slova patří k sobě, jedno ne. Klikni na vetřelce a škrtni ho.",
  explain:`<p>Hledej, co mají tři slova společného – třeba všechno jsou peckovice, nebo všechno kořenová zelenina. Vetřelec do skupiny nepatří.</p>`,
  gen:()=>({type:"odd",rows:[...odds(PLODY,3),...odds(ZELENINA,3)]})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>{const L=[];
    for(const [k,a] of Object.entries(PLODY)) for(const f of a){L.push([`<i>${f[0].toUpperCase()+f.slice(1)}</i> je ${PLODY_NAZEV[k]}.`,true]);
      const o=one(Object.keys(PLODY).filter(x=>x!==k));L.push([`<i>${f[0].toUpperCase()+f.slice(1)}</i> je ${PLODY_NAZEV[o]}.`,false])}
    for(const [k,a] of Object.entries(ZELENINA)) for(const z of a){
      const t=k==="lusteniny"?"luštěnina":`${ZEL_NAZEV[k]} zelenina`;L.push([`<i>${z[0].toUpperCase()+z.slice(1)}</i> je ${t}.`,true]);
      const o=one(Object.keys(ZELENINA).filter(x=>x!==k&&x!=="lusteniny"));L.push([`<i>${z[0].toUpperCase()+z.slice(1)}</i> je ${ZEL_NAZEV[o]} zelenina.`,false])}
    L.push(["Uvnitř švestky je pecka.",true],["Uvnitř jablka je pecka.",false],["Jahody rostou na stromě.",false],["Malina je složená z mnoha malých plodů.",true],["U kořenové zeleniny jíme listy.",false],["Vlašský ořech má tvrdou skořápku.",true]);
    return {type:"yn",rows:yesNo(L)}}}
];
