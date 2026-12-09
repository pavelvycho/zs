// ===== DATABÁZE: ZVÍŘATA V ZIMĚ =====
const ZIMA={
  spanek:["ježek","netopýr","plch","sysel","svišť"],
  aktivni:["zajíc","srna","liška","veverka","jelen","divoké prase","kuna"],
  strnulost:["žába","ještěrka","slepýš","užovka","mlok"]
};
const PTACI={stali:["sýkora","vrabec","kos","strakapoud","straka","brhlík","hýl"],tazni:["čáp","vlaštovka","jiřička","kukačka","rorýs","slavík","žluva"]};
// [zvíře, správně, možnosti, které by mohly být taky pravda (do nabídky je nedávat)]
const POTRAVA=[["veverka","ořechy ze svých zásob",["semínka a lojové koule"]],["srna","seno z krmelce",[]],["jelen","seno z krmelce",[]],["liška","myši",[]],
  ["sýkora","semínka a lojové koule",["ořechy ze svých zásob"]],["ježek","nic – spí",[]],["netopýr","nic – spí",[]],["plch","nic – spí",[]]];
const UKRYT=[["ježek","v hromadě listí",[]],["netopýr","v jeskyni nebo na půdě",["v dutině stromu"]],["žába","v bahně na dně rybníka",["v hromadě listí","pod kameny"]],
  ["jezevec","v noře",[]],["sysel","v noře",[]],["svišť","v noře",[]],["plch","v dutině stromu",["v jeskyni nebo na půdě","v noře"]],
  ["ještěrka","pod kameny",["v noře","v hromadě listí"]],["slepýš","pod kameny",["v noře","v hromadě listí"]]];

const TEST=[
 {title:"Jak zvířata přečkají zimu?",hint:"Přetáhni zvířata do správného košíku.",
  explain:`<ul><li><b>Zimní spánek</b> – zvíře spí celou zimu, srdce mu bije pomalu a žije z tuku, který si nastřádalo.</li><li><b>Zimní strnulost</b> – studenokrevní živočichové (obojživelníci a plazi) ztuhnou a nehýbou se, dokud se neoteplí.</li><li><b>Aktivní celou zimu</b> – zvířata mají hustší srst a hledají potravu i ve sněhu. Některá si na podzim dělají zásoby.</li></ul>`,
  gen:()=>({type:"baskets",baskets:[["spanek","😴 Zimní spánek"],["strnulost","🧊 Zimní strnulost"],["aktivni","🐾 Aktivní celou zimu"]],items:items(ZIMA,4)})},

 {title:"Ptáci stálí a tažní",hint:"Kteří ptáci u nás zůstávají přes zimu a kteří odlétají?",
  explain:`<p><b>Stálí ptáci</b> zůstávají u nás celý rok a v zimě jim pomáhá krmítko. <b>Tažní ptáci</b> se živí hlavně létajícím hmyzem. V zimě hmyz není, a proto na podzim odlétají do teplých krajin a na jaře se vracejí.</p>`,
  gen:()=>({type:"baskets",baskets:[["stali","🏠 Stálí – zůstávají"],["tazni","✈️ Tažní – odlétají"]],items:items(PTACI,5)})},

 {title:"Čím se zvířata v zimě živí?",hint:"Vyber, co zvíře v zimě jí.",
  explain:`<p>Kdo spí zimním spánkem, ten v zimě nejí. Někdo jí ze zásob, které si schoval na podzim. Býložravce přikrmují myslivci. Šelmy loví i pod sněhem.</p>`,
  gen:()=>({type:"choice",rows:pick(POTRAVA,8).map(([z,a,ex])=>choice(`Co jí v zimě <b>${z}</b>?`,a,POTRAVA.map(x=>x[1]).filter(x=>!ex.includes(x))))})},

 {title:"Kde zvíře přezimuje?",hint:"Vyber, kde se zvíře na zimu schová.",
  explain:`<p>Zvířata hledají místo, kde nemrzne a kde je nikdo neruší: pod zemí, pod vodou, v listí, v dutinách, pod kameny nebo v jeskyních a na půdách.</p>`,
  gen:()=>({type:"choice",rows:pick(UKRYT,8).map(([z,a,ex])=>choice(`Kde přezimuje <b>${z}</b>?`,a,UKRYT.map(x=>x[1]).filter(x=>!ex.includes(x))))})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Ježek spí zimním spánkem.",true],["Čáp na zimu odlétá do teplých krajin.",true],["Krmelec je pro srnky a jeleny.",true],
    ["Žába přezimuje zahrabaná v bahně.",true],["Veverka si na zimu dělá zásoby.",true],["Sýkora zůstává u nás i v zimě.",true],
    ["Ve sněhu najdeme stopy zvířat.",true],["Ptákům do krmítka dáváme semínka.",true],
    ["Sýkora je tažný pták.",false],["Zajíc spí celou zimu zimním spánkem.",false],["Do krmítka dáváme ptákům chleba a rohlíky.",false],
    ["Netopýr v zimě loví hmyz.",false],["Vlaštovka u nás zůstává celou zimu.",false],["Ještěrka je v zimě čilá a běhá po sněhu.",false],
    ["Liška spí zimním spánkem.",false],["Kos odlétá na zimu do Afriky.",false]])})},

 {title:"Najdi vetřelce",hint:"Tři zvířata patří k sobě, jedno ne. Škrtni vetřelce.",
  explain:`<p>Zeptej se: Spí všechna zimním spánkem? Odlétají všechna? Zůstávají všechna u nás?</p>`,
  gen:()=>({type:"odd",rows:[...odds(ZIMA,2),...odds(PTACI,2)]})}
];
