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
  explain:`<table><tr><th>Malvice</th><td>uvnitř je <b>jádřinec</b> s jadérky – jablko, hruška</td></tr>
  <tr><th>Peckovice</th><td>uvnitř je jedna tvrdá <b>pecka</b> – třešeň, višeň, švestka, meruňka, broskev</td></tr>
  <tr><th>Bobule</th><td>dužnaté, uvnitř <b>hodně drobných semínek</b> – rybíz, angrešt, borůvka, hroznové víno, brusinka</td></tr>
  <tr><th>Souplodí</th><td>plod <b>složený z mnoha malých plodů</b> – malina, ostružina, jahoda (semínka má jahoda na povrchu)</td></tr>
  <tr><th>Skořápkové plody</th><td>jádro schované v <b>tvrdé skořápce</b> – vlašský ořech, lískový oříšek</td></tr></table>`,
  gen:()=>({type:"baskets",baskets:[["malvice","🍎 Malvice<small>uvnitř jádřinec</small>"],["peckovice","🍒 Peckovice<small>uvnitř pecka</small>"],["bobule","🍇 Bobule<small>hodně drobných semínek</small>"],["souplodi","🍓 Souplodí<small>složené z malých plodů</small>"],["skorapkove","🌰 Skořápkové plody<small>tvrdá skořápka</small>"]],items:items(PLODY,2)})},

 {title:"Co je uvnitř?",hint:"Vyber, co najdeš uvnitř ovoce.",
  explain:`<p>Rozkroj si ovoce v duchu: <b>jablko</b> má uprostřed jádřinec, <b>švestka</b> jednu pecku, <b>rybíz</b> nebo <b>hroznové víno</b> hodně malých semínek.</p>`,
  gen:()=>{const all=["malvice","peckovice","bobule"].flatMap(k=>PLODY[k].map(f=>[f,k]));
    return {type:"choice",rows:pick(all,6).map(([f,k])=>choice(`Uvnitř ovoce <b>${f}</b> je…`,UVNITR[k],Object.values(UVNITR)))}}},

 {title:"Druhy zeleniny",hint:"Přetáhni zeleninu do košíku podle toho, kterou část rostliny jíme.",
  explain:`<table><tr><th>Kořenová</th><td>jíme <b>kořen</b> – mrkev, petržel, celer, ředkvička</td></tr>
  <tr><th>Cibulová</th><td>jíme <b>cibuli</b> – cibule, česnek, pórek</td></tr>
  <tr><th>Listová</th><td>jíme <b>listy</b> – hlávkový salát, špenát</td></tr>
  <tr><th>Plodová</th><td>jíme <b>plody</b> – rajče, okurka, paprika, dýně</td></tr>
  <tr><th>Košťálová</th><td>jíme <b>hlávku, růžice nebo bulvu</b> – zelí, kapusta, květák, brokolice, kedluben</td></tr>
  <tr><th>Luštěniny</th><td>jíme <b>semena z lusků</b> – hrách, fazole, čočka</td></tr></table>`,
  gen:()=>({type:"baskets",baskets:[["korenova","🥕 Kořenová<small>jíme kořen</small>"],["cibulova","🧅 Cibulová<small>jíme cibuli</small>"],["listova","🥬 Listová<small>jíme listy</small>"],["plodova","🍅 Plodová<small>jíme plody</small>"],["kostalova","🥦 Košťálová<small>hlávka, růžice, bulva</small>"],["lusteniny","🫘 Luštěniny<small>semena z lusků</small>"]],items:items(ZELENINA,2)})},

 {title:"Kde roste?",hint:"Vyber, kde ovoce roste.",
  explain:`<p>Na <b>stromech</b> rostou jablka, hrušky, třešně, švestky, meruňky i vlašské ořechy. Na <b>keřích</b> rybíz, angrešt, maliny, ostružiny, lískové oříšky (na lísce) a borůvky (na nízkém keříku). <b>Jahody</b> rostou na nízké bylině při zemi.</p>`,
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
