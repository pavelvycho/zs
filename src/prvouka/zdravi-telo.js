// ===== DATABÁZE: ZDRAVÍ A TĚLO =====
const SMYSLY=[["Čím vidíme?","očima"],["Čím slyšíme?","ušima"],["Čím cítíme vůni a zápach?","nosem"],["Čím poznáme, jestli je jídlo sladké nebo slané?","jazykem"],
  ["Čím cítíme teplo, chlad a dotek?","kůží"]];
const SMYSL_NAZEV=[["Očima vnímáme…","zrak"],["Ušima vnímáme…","sluch"],["Nosem vnímáme…","čich"],["Jazykem vnímáme…","chuť"],["Kůží vnímáme…","hmat"]];
const JIDLO={zdrave:["jablko","mrkev","celozrnný chléb","jogurt","voda","ryba","banán","paprika","tvaroh","ovesné vločky"],
  nezdrave:["chipsy","bonbony","sladká limonáda","hranolky","lízátko","sladká tyčinka","kola","dort"]};
const HYGIENA=[["Zuby si čistíme…","ráno a večer",["jednou za týden","jen když bolí"]],["Ruce si myjeme…","před jídlem a po použití záchodu",["jen v sobotu","jen když jsou vidět špinavé"]],
  ["Nejlepší na pití je…","voda",["sladká limonáda","kola"]],["Když kýcháme, dáme si před pusu…","kapesník nebo loket",["nic","dlaň a pak podáme ruku kamarádovi"]],
  ["Školák by měl spát asi…","10 hodin",["4 hodiny","15 minut"]],["Ovoce před jídlem…","omyjeme",["olízneme","nemusíme mýt nikdy"]],
  ["Když jsem nemocný, …","zůstanu doma a odpočívám",["jdu na trénink","jdu do školy s horečkou"]],["Během dne bychom měli jíst asi…","5krát",["jednou","15krát"]],
  ["Po hraní venku si…","umyju ruce",["hned sním svačinu","lehnu do postele"]],["Když se řízneme, rána se musí…","umýt a zalepit náplastí",["natřít blátem","nechat špinavá"]]];
const TELO={hlava:["čelo","brada","tvář","obočí","ucho"],ruka:["loket","dlaň","zápěstí","palec"],noha:["koleno","lýtko","kotník","pata","stehno"]};

const TEST=[
 {title:"Smysly",hint:"Vyber správnou odpověď.",
  explain:`<table><tr><th>Zrak</th><td>oči</td></tr><tr><th>Sluch</th><td>uši</td></tr><tr><th>Čich</th><td>nos</td></tr><tr><th>Chuť</th><td>jazyk</td></tr><tr><th>Hmat</th><td>kůže (hlavně konečky prstů)</td></tr></table>`,
  gen:()=>({type:"choice",rows:shuffle([...pick(SMYSLY,4).map(([q,a])=>choice(q,a,SMYSLY.map(x=>x[1]))),...pick(SMYSL_NAZEV,4).map(([q,a])=>choice(q,a,SMYSL_NAZEV.map(x=>x[1])))])})},

 {title:"Zdravé, nebo nezdravé?",hint:"Co můžeme jíst často a co jen občas?",
  explain:`<p><b>Zdravé</b> jídlo nám dává sílu a energii: ovoce, zelenina, celozrnné pečivo, mléčné výrobky, ryby. Nejlepší pití je <b>voda</b>. <b>Sladkosti, chipsy a slazené limonády</b> nejsou zakázané, ale měli bychom je jíst jen občas.</p>`,
  gen:()=>({type:"baskets",baskets:[["zdrave","🥦 Zdravé – můžu často"],["nezdrave","🍬 Nezdravé – jen občas"]],items:items(JIDLO,5)})},

 {title:"Hygiena a zdraví",hint:"Vyber správnou odpověď.",
  explain:`<p>Zuby čistíme <b>ráno a večer</b>, ruce myjeme <b>před jídlem, po záchodě a po hraní venku</b>. Pijeme hlavně <b>vodu</b>, jíme asi <b>5krát denně</b> a školák by měl spát kolem <b>10 hodin</b>. Když jsme nemocní, zůstaneme doma, ať nenakazíme ostatní.</p>`,
  gen:()=>({type:"choice",rows:pick(HYGIENA,8).map(([q,a,w])=>({q,a,opts:shuffle([a,...w])}))})},

 {title:"Části těla",hint:"Kam patří? Přetáhni části těla k hlavě, ruce nebo noze.",
  explain:`<p><b>Hlava:</b> čelo, oči, obočí, uši, nos, tváře, brada. <b>Ruka:</b> rameno, loket, předloktí, zápěstí, dlaň, prsty (palec). <b>Noha:</b> stehno, koleno, lýtko, kotník, chodidlo, pata.</p>`,
  gen:()=>({type:"baskets",baskets:[["hlava","🙂 Hlava"],["ruka","✋ Ruka"],["noha","🦶 Noha"]],items:items(TELO,4)})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Ušima slyšíme.",true],["Zuby si čistíme ráno a večer.",true],["Před jídlem si myjeme ruce.",true],["Nejlepší na žízeň je voda.",true],
    ["Koleno je na noze.",true],["Jazykem poznáme chuť jídla.",true],["Ovoce a zelenina jsou zdravé.",true],["Když jsem nemocný, mám odpočívat.",true],
    ["Nosem vidíme.",false],["Zuby stačí čistit jednou za týden.",false],["Chipsy můžeme jíst každý den místo oběda.",false],["Loket je na noze.",false],
    ["Hmat máme jen v uších.",false],["Sladká limonáda je zdravější než voda.",false],["S horečkou je dobré jít do školy.",false],["Školákovi stačí spát 4 hodiny.",false]])})},

 {title:"Najdi vetřelce",hint:"Tři slova patří k sobě, jedno ne. Škrtni vetřelce.",
  explain:`<p>Zeptej se: Je to všechno na hlavě? Na ruce? Na noze? Je to všechno zdravé jídlo?</p>`,
  gen:()=>({type:"odd",rows:[...odds(TELO,2),...odds(JIDLO,2)]})}
];
