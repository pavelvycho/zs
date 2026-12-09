// ===== DATABÁZE: BEZPEČNĚ =====
const TISNOVE=[["Hoří dům.","150 – hasiči"],["Z lesa se valí hustý kouř.","150 – hasiči"],["Ve sklepě teče voda z prasklé trubky a zaplavuje dům.","150 – hasiči"],
  ["Kamarád spadl z prolézačky, nehýbe se a nemluví.","155 – záchranka"],["Babička omdlela a nereaguje.","155 – záchranka"],["Dědu najednou silně bolí na hrudi a nemůže dýchat.","155 – záchranka"],
  ["Někdo se vloupal do sousedova domu.","158 – policie"],["Někdo mi ukradl kolo.","158 – policie"],["Jsem s rodiči v cizině a potřebujeme pomoc.","112 – tísňová linka"]];
const TIS_OPTS=["150 – hasiči","155 – záchranka","158 – policie","112 – tísňová linka"];
const CHODEC=[["Kde přejdu silnici nejbezpečněji?","na přechodu pro chodce",["mezi zaparkovanými auty","v zatáčce"]],
  ["Na semaforu svítí červený panáček.","stojím a čekám",["rychle přeběhnu","přejdu, když nic nejede"]],
  ["Než vstoupím na přechod, podívám se…","vlevo, vpravo a znovu vlevo",["jen do mobilu","jen dopředu"]],
  ["Když jdu po silnici, kde není chodník, jdu…","po levé straně, proti jedoucím autům",["prostředkem silnice","po pravé straně zády k autům"]],
  ["Když jdu večer ven, vezmu si…","reflexní pásku nebo vestu",["černé oblečení","sluneční brýle"]],
  ["Na kole a na koloběžce vždycky nosím…","přilbu",["sluchátka","kšiltovku"]],
  ["Míč se mi skutálí na silnici.","zastavím se a zavolám dospělého",["hned za ním vběhnu","skočím pro něj mezi auta"]],
  ["V autě sedím…","v autosedačce a připoutaný",["nepřipoutaný vzadu","na klíně u maminky"]]];
const CIZI=[["Cizí člověk mi nabízí bonbony.","Poděkuju, nevezmu si je a odejdu.",["Vezmu si je, je to přece dárek.","Půjdu s ním pro další."]],
  ["Cizí člověk mě zve do auta, že mě sveze domů.","Nenastoupím, odejdu a řeknu to rodičům.",["Nastoupím, aspoň budu doma dřív.","Nastoupím, když vypadá mile."]],
  ["Jsem sám doma a zvoní někdo cizí.","Neotevřu a zavolám rodičům.",["Otevřu a pustím ho dovnitř.","Otevřu, ale jen trochu."]],
  ["Na internetu mi píše neznámý člověk a chce moji fotku.","Neodpovím a řeknu to rodičům.",["Pošlu mu fotku.","Pošlu mu adresu, ať mi napíše dopis."]],
  ["Cizí člověk říká, že ho pro mě poslala maminka.","Nikam nejdu a ověřím si to u paní učitelky nebo rodičů.",["Půjdu s ním, když zná moje jméno.","Půjdu s ním, maminka ho přece poslala."]]];
const PRIRODA=[["Za bouřky v přírodě…","neschovávám se pod osamělý strom",["schovám se pod nejvyšší strom","vylezu na kopec"]],
  ["Koupat se chodím…","jen s dospělým a na hlídané místo",["sám do neznámého rybníka","do řeky, kde je to zakázané"]],
  ["Na zamrzlý rybník…","nevstupuju, led může prasknout",["vběhnu, když je led bílý","jdu na prostředek"]],
  ["Neznámé houby a bobule v lese…","nejím",["ochutnám, když jsou hezké","sním, když jsou červené"]],
  ["Najdu na zemi injekční stříkačku.","Nesahám na ni a řeknu to dospělému.",["Seberu ji a vyhodím.","Vezmu si ji na hraní."]],
  ["Ztratím se v lese.","Zůstanu na místě a volám o pomoc.",["Utíkám, kam mě nohy nesou.","Schovám se, aby mě nikdo nenašel."]],
  ["Na hřišti najdu podivný balíček.","Nesahám na něj a řeknu to dospělému.",["Otevřu ho.","Kopnu do něj."]]];
const MISTA={bezpecne:["dětské hřiště","naše zahrada","park","tělocvična","sportoviště"],nebezpecne:["silnice","staveniště","železniční trať","zamrzlý rybník","opuštěný dům","parkoviště"]};
const POMOC=[["Nevidomý člověk chce přejít ulici.","Zeptám se, jestli potřebuje pomoct.",["Chytím ho a táhnu na druhou stranu.","Nevšímám si ho."]],
  ["Paní na vozíku nedosáhne v obchodě na poličku.","Nabídnu jí, že věc podám.",["Smějí se jí.","Odejdu, není to moje věc."]],
  ["Spolužák špatně slyší.","Mluvím zřetelně a dívám se na něj.",["Křičím mu do ucha.","Nemluvím s ním."]],
  ["Nevidomý pán má vodicího psa.","Psa nehladím, protože pracuje.",["Pohladím a nakrmím psa.","Zavolám na psa, ať přijde ke mně."]],
  ["V autobuse stojí paní o berlích.","Pustím ji sednout.",["Sedím dál a dívám se z okna.","Položím si na sedadlo tašku."]]];
const rowsOf=L=>L.map(([q,a,w])=>({q,a,opts:shuffle([a,...w])}));

const TEST=[
 {title:"Tísňová čísla",hint:"Komu zavoláš?",
  explain:`<table><tr><th>150</th><td>hasiči – požár, voda, nehoda</td></tr><tr><th>155</th><td>záchranka – zranění, bezvědomí, nemoc</td></tr><tr><th>158</th><td>policie – krádež, vloupání, nebezpečný člověk</td></tr><tr><th>112</th><td>tísňová linka – funguje v celé Evropě, zavolá hasiče, záchranku i policii</td></tr></table>
  <p>Číslo 112 funguje i u nás, ale v úloze vybírej konkrétní složku (hasiče, záchranku, policii). 112 vyber, když jsi v cizině.</p><p>Do telefonu řeknu: <b>kdo volám, co se stalo a kde jsem</b>. Nezavěšuju první.</p>`,
  gen:()=>({type:"choice",rows:pick(TISNOVE,8).map(([q,a])=>({q,a,opts:a.startsWith("112")?TIS_OPTS:TIS_OPTS.slice(0,3)}))})},

 {title:"Chodec na silnici",hint:"Vyber správnou odpověď.",
  explain:`<p>Silnici přecházím <b>na přechodu</b>, na zelenou. Rozhlédnu se <b>vlevo, vpravo a znovu vlevo</b>. Kde není chodník, jdu <b>vlevo proti autům</b>. Večer nosím <b>reflexní prvky</b>, na kole <b>přilbu</b>, v autě jsem <b>připoutaný</b>.</p>`,
  gen:()=>({type:"choice",rows:rowsOf(pick(CHODEC,8))})},

 {title:"Cizí lidé",hint:"Co uděláš?",
  explain:`<p>S cizími lidmi nikam nechodím, nic si od nich neberu, neotevírám jim a na internetu jim neposílám fotky ani adresu. Když se mi něco nelíbí, <b>řeknu to rodičům nebo paní učitelce</b>.</p>`,
  gen:()=>({type:"choice",rows:rowsOf(shuffle(CIZI))})},

 {title:"Bezpečně v přírodě",hint:"Co uděláš?",
  explain:`<p>Za bouřky se neschovávám pod osamělý strom. Koupu se jen s dospělým. Na zamrzlý rybník nevstupuju. Neznámé houby a bobule nejím. Na podivné věci (stříkačky, balíčky) nesahám a řeknu to dospělému.</p>`,
  gen:()=>({type:"choice",rows:rowsOf(pick(PRIRODA,6))})},

 {title:"Kde si můžu hrát?",hint:"Přetáhni místa do správného košíku.",
  explain:`<p>Hrajeme si na místech k tomu určených – na hřišti, na zahradě, v parku. Silnice, parkoviště, staveniště, koleje a zamrzlý rybník jsou nebezpečné.</p>`,
  gen:()=>({type:"baskets",baskets:[["bezpecne","✅ Tady si hrát můžu"],["nebezpecne","⛔ Tady je to nebezpečné"]],items:items(MISTA,5)})},

 {title:"Pomoc druhým",hint:"Jak se zachováš?",
  explain:`<p>Lidem s handicapem pomůžeme, ale nejdřív se <b>zeptáme</b>, jestli pomoc chtějí. Vodicího psa nehladíme – pracuje.</p>`,
  gen:()=>({type:"choice",rows:rowsOf(shuffle(POMOC))})},

 {title:"ANO, nebo NE?",hint:"Klikni na správnou odpověď.",
  gen:()=>({type:"yn",rows:yesNo([
    ["Záchranná služba má číslo 155.",true],["Hasiči mají číslo 150.",true],["Policie má číslo 158.",true],["Číslo 112 funguje i v cizině.",true],
    ["Na kole nosím přilbu.",true],["Silnici přecházím na přechodu.",true],["Od cizích lidí si nic neberu.",true],["Za bouřky se neschovávám pod osamělý strom.",true],
    ["Hasiči mají číslo 158.",false],["Na červenou můžu přejít, když nic nejede.",false],["Neznámé houby můžu ochutnat.",false],["Na zamrzlý rybník můžu vždycky.",false],
    ["Když zvoní cizí člověk, otevřu mu.",false],["Večer je nejbezpečnější černé oblečení.",false],["Vodicího psa můžu pohladit a nakrmit.",false],["Na tísňovou linku volám z legrace.",false]])})}
];
