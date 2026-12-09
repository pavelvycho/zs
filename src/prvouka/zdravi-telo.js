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
  explain:`<p>Máme pět smyslů: <b>zrak, sluch, čich, chuť a hmat</b>. Ke každému patří jiná část těla.</p>`,
  gen:()=>({type:"choice",rows:shuffle([...pick(SMYSLY,4).map(([q,a])=>choice(q,a,SMYSLY.map(x=>x[1]))),...pick(SMYSL_NAZEV,4).map(([q,a])=>choice(q,a,SMYSL_NAZEV.map(x=>x[1])))])})},

 {title:"Zdravé, nebo nezdravé?",hint:"Co můžeme jíst často a co jen občas?",
  explain:`<p><b>Zdravé</b> jídlo nám dává sílu a nemá v sobě moc cukru, soli ani tuku. <b>Nezdravé</b> jídlo je hodně sladké, slané nebo smažené – není zakázané, ale dáme si ho jen občas.</p>`,
  gen:()=>({type:"baskets",baskets:[["zdrave","🥦 Zdravé – můžu často"],["nezdrave","🍬 Nezdravé – jen občas"]],items:items(JIDLO,5)})},

 {title:"Hygiena a zdraví",hint:"Vyber správnou odpověď.",
  explain:`<p>O zdraví se staráme čistotou, pravidelným jídlem a pitím, dostatkem spánku a odpočinkem, když jsme nemocní.</p>`,
  gen:()=>({type:"choice",rows:pick(HYGIENA,8).map(([q,a,w])=>({q,a,opts:shuffle([a,...w])}))})},

 {title:"Části těla",hint:"Kam patří? Přetáhni části těla k hlavě, ruce nebo noze.",
  explain:`<p>Ukaž si tu část těla na sobě – je na hlavě, na ruce, nebo na noze?</p>`,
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
