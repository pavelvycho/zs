// ===== DATABÁZE: STROMY A DOMÁCÍ ZVÍŘATA =====
const STROMY={listnate:["dub","buk","lípa","javor","bříza","jasan","jírovec (kaštan)","topol","vrba"],jehlicnate:["smrk","borovice","jedle","modřín","tis"]};
const PLOD=[["dub","žalud"],["buk","bukvice"],["jírovec (kaštan)","kaštan"],["javor","nažky s křidélky (vrtulky)"],["smrk","šiška"],["líska","lískový oříšek"],["jeřáb","jeřabiny"]];
const MLADE=[["kráva","tele"],["kůň","hříbě"],["prase","sele"],["ovce","jehně"],["koza","kůzle"],["slepice","kuře"],["kachna","káčátko"],["husa","house"],
  ["pes","štěně"],["kočka","kotě"],["králík","králíče"]];
const SAMEC=[["kráva","býk"],["slepice","kohout"],["kachna","kačer"],["husa","houser"],["ovce","beran"],["koza","kozel"],["klisna","hřebec"],["kočka","kocour"],["fena","pes"]];
const UZITEK=[["kráva","dává mléko"],["slepice","snáší vejce"],["ovce","dává vlnu"],["včela","dává med"],["husa","dává peří"],["pes","hlídá dům"]];

const TEST=[
 {title:"Listnaté, nebo jehličnaté?",hint:"Přetáhni stromy do správného košíku.",
  explain:`<p><b>Listnaté stromy</b> mají listy a na podzim je shazují. <b>Jehličnaté stromy</b> mají jehlice a většinou jsou zelené celý rok. Pozor: jeden náš jehličnan jehlice na zimu shazuje a jiný nemá šišky.</p>`,
  gen:()=>({type:"baskets",baskets:[["listnate","🍁 Listnaté"],["jehlicnate","🌲 Jehličnaté"]],items:items(STROMY,5)})},

 {title:"Strom a jeho plod",hint:"Vyber, jaký plod strom má.",
  explain:`<p>Plody stromů obsahují semena, ze kterých může vyrůst nový strom. Každý strom má svůj typický plod – vzpomeň si, co sbíráš na podzim v lese nebo v parku.</p>`,
  gen:()=>({type:"choice",rows:pick(PLOD,6).map(([s,a])=>choice(`Jaký plod má <b>${s}</b>?`,a,PLOD.map(x=>x[1])))})},

 {title:"Zvířecí mláďata",hint:"Vyber, jak se jmenuje mládě.",
  explain:`<p>Mláďata hospodářských a domácích zvířat mají vlastní jména. Vzpomeň si, jak se jim říká na statku nebo v pohádkách.</p>`,
  gen:()=>({type:"choice",rows:pick(MLADE,8).map(([z,a])=>choice(`Mládě zvířete <b>${z}</b> je…`,a,MLADE.map(x=>x[1])))})},

 {title:"Samička a sameček",hint:"Vyber, jak se jmenuje sameček.",
  explain:`<p>Sameček a samička se u mnoha zvířat jmenují úplně jinak. Vzpomeň si na statek nebo na pohádky.</p>`,
  gen:()=>({type:"choice",rows:pick(SAMEC,8).map(([z,a])=>choice(`Samička je <b>${z}</b>. Sameček je…`,a,SAMEC.map(x=>x[1])))})},

 {title:"Co nám zvířata dávají?",hint:"Vyber, k čemu nám zvíře slouží.",
  explain:`<p>Hospodářská zvířata chováme pro užitek – dávají nám potraviny nebo materiál na oblečení. Některá zvířata nám pomáhají nebo nás hlídají.</p>`,
  gen:()=>({type:"choice",rows:pick(UZITEK,6).map(([z,a])=>choice(`K čemu nám je <b>${z}</b>?`,a,UZITEK.map(x=>x[1])))})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Smrk je jehličnatý strom.",true],["Dub je listnatý strom.",true],["Modřín na zimu shazuje jehlice.",true],["Mládě kozy je kůzle.",true],
    ["Sameček slepice je kohout.",true],["Plodem buku je bukvice.",true],["Ovce nám dává vlnu.",true],["Mládě koně je hříbě.",true],
    ["Bříza je jehličnatý strom.",false],["Borovice na podzim shazuje listy.",false],["Mládě krávy je sele.",false],["Sameček kachny je houser.",false],
    ["Plodem dubu je šiška.",false],["Slepice nám dává vlnu.",false],["Mládě ovce je kůzle.",false],["Lípa je jehličnatý strom.",false]])})},

 {title:"Najdi vetřelce",hint:"Tři slova patří k sobě, jedno ne. Škrtni vetřelce.",
  explain:`<p>Zeptej se: Jsou to všechno listnaté stromy? Jehličnaté? Mláďata? Dospělá zvířata?</p>`,
  gen:()=>({type:"odd",rows:pick([...odds(STROMY,2),...odds({mlad:MLADE.map(x=>x[1]),dosp:MLADE.map(x=>x[0])},2)],4)})}
];
