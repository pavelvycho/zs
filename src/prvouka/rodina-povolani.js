// ===== DATABÁZE: RODINA A POVOLÁNÍ =====
const PRIBUZNI=[["Maminka mé maminky je moje…","babička"],["Maminka mého tatínka je moje…","babička"],["Tatínek mé maminky je můj…","dědeček"],
  ["Tatínek mého tatínka je můj…","dědeček"],["Sestra mé maminky je moje…","teta"],["Sestra mého tatínka je moje…","teta"],
  ["Bratr mé maminky je můj…","strýc"],["Bratr mého tatínka je můj…","strýc"],["Syn mé tety je můj…","bratranec"],["Syn mého strýce je můj…","bratranec"],
  ["Dcera mé tety je moje…","sestřenice"],["Dcera mého strýce je moje…","sestřenice"],["Syn mých rodičů (kromě mě) je můj…","bratr"],["Dcera mých rodičů (kromě mě) je moje…","sestra"]];
const ZENY=["babička","teta","sestřenice","sestra"],MUZI=["dědeček","strýc","bratranec","bratr"];
const NASTROJ=[["kuchař","vařečka"],["lékař","fonendoskop"],["zedník","zednická lžíce"],["kadeřnice","fén a hřeben"],["hasič","hasičská hadice"],
  ["malíř pokojů","váleček na barvu"],["pekař","pekařská pec"],["truhlář","hoblík"],["zahradník","konev"],["řidič","volant"],["listonoš","brašna s dopisy"],
  ["švadlena","šicí stroj"],["programátor","počítač"]];
const CINNOST=[["Hasí požáry a zachraňuje lidi.","hasič"],["Léčí nemocné lidi.","lékař"],["Léčí nemocná zvířata.","veterinář"],["Peče chleba a rohlíky.","pekař"],
  ["Prodává zboží v obchodě.","prodavač"],["Učí děti ve škole.","učitel"],["Staví domy.","zedník"],["Stříhá vlasy.","kadeřník"],["Roznáší dopisy a balíky.","listonoš"],
  ["Dohlíží na pořádek a chrání lidi.","policista"],["Řídí autobus.","řidič"],["Vaří jídlo v restauraci.","kuchař"],["Pěstuje obilí a chová hospodářská zvířata.","zemědělec"],
  ["Opravuje auta.","automechanik"]];
const KONTEJNER={modry:["noviny","časopis","starý sešit","papírová krabice","leták"],zluty:["PET lahev","kelímek od jogurtu","igelitová taška","plastová lahev od šamponu"],
  zeleny:["sklenice od okurek","skleněná lahev od džusu","sklenička od přesnídávky","skleněná lahev od sirupu"]};

const TEST=[
 {title:"Kdo je kdo v rodině?",hint:"Vyber, jak se příbuzný jmenuje.",
  explain:`<table><tr><th>Babička, dědeček</th><td>rodiče maminky nebo tatínka</td></tr><tr><th>Teta, strýc</th><td>sestra nebo bratr maminky či tatínka</td></tr>
  <tr><th>Bratranec, sestřenice</th><td>děti tety nebo strýce</td></tr><tr><th>Bratr, sestra</th><td>další děti mých rodičů</td></tr></table>`,
  gen:()=>({type:"choice",rows:pick(PRIBUZNI,10).map(([q,a])=>choice(q,a,ZENY.includes(a)?ZENY:MUZI))})},

 {title:"Co kdo potřebuje k práci?",hint:"Vyber, co dané povolání potřebuje.",
  explain:`<p>Každé povolání má své nástroje: kuchař vaří <b>vařečkou</b>, lékař poslouchá srdce <b>fonendoskopem</b>, zedník roztírá maltu <b>zednickou lžící</b>, truhlář hobluje dřevo <b>hoblíkem</b>.</p>`,
  gen:()=>({type:"choice",rows:pick(NASTROJ,10).map(([p,a])=>choice(`Co potřebuje <b>${p}</b>?`,a,NASTROJ.map(x=>x[1])))})},

 {title:"Kdo to dělá?",hint:"Vyber povolání.",
  explain:`<p>Povolání (profese) je práce, kterou lidé dělají a za kterou dostávají peníze. Zeptej se doma, jaké povolání mají rodiče.</p>`,
  gen:()=>({type:"choice",rows:pick(CINNOST,10).map(([q,a])=>choice(q,a,CINNOST.map(x=>x[1])))})},

 {title:"Do kterého kontejneru?",hint:"Odpad třídíme. Přetáhni věci do správného kontejneru.",
  explain:`<ul><li><b>Modrý</b> kontejner – papír (noviny, sešity, krabice)</li><li><b>Žlutý</b> kontejner – plasty (PET lahve, kelímky, igelit)</li><li><b>Zelený</b> kontejner – sklo (sklenice, skleněné lahve)</li></ul><p>Tříděním odpadu chráníme přírodu – z papíru, plastu i skla se vyrábějí nové věci.</p>`,
  gen:()=>({type:"baskets",baskets:[["modry","🟦 Modrý – papír"],["zluty","🟨 Žlutý – plast"],["zeleny","🟩 Zelený – sklo"]],items:items(KONTEJNER,4)})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Maminka mé maminky je moje babička.",true],["Bratr mého tatínka je můj strýc.",true],["Dcera mé tety je moje sestřenice.",true],["Veterinář léčí zvířata.",true],
    ["Noviny patří do modrého kontejneru.",true],["PET lahev patří do žlutého kontejneru.",true],["Sklenice od okurek patří do zeleného kontejneru.",true],["Pekař peče chleba.",true],
    ["Bratr mého tatínka je můj dědeček.",false],["Syn mé tety je můj strýc.",false],["Listonoš opravuje auta.",false],["Kadeřník staví domy.",false],
    ["Noviny patří do žlutého kontejneru.",false],["Skleněná lahev patří do modrého kontejneru.",false],["Sestra mé maminky je moje sestřenice.",false],["Hasič léčí nemocné lidi.",false]])})}
];
