// ===== DATABÁZE: NAJDI CHYBU (pravopis 2. třída) =====
// Pozor při doplňování: chybný tvar nesmí být jiné správné slovo (byl/bil, plot/plod, led/let…).

// Věty: [správná věta, slovo, chybný tvar slova]
const VETY=[
 ["Na stole leží kniha.","kniha","knyha"],["Pes běží na louku.","běží","běži"],["Máma peče buchty.","buchty","buchti"],
 ["V zahradě roste jabloň.","zahradě","zahrade"],["Děti si hrají na hřišti.","Děti","Ďeti"],["Na stole je dort.","dort","dord"],
 ["Na poli běhá zajíc.","zajíc","zajic"],["Tatínek jede do Přerova.","Přerova","přerova"],["Jirka má nové kolo.","Jirka","jirka"],
 ["V lese roste hřib.","hřib","hřip"],["Babička upekla chléb.","chléb","chlép"],["Ryba plave v rybníku.","Ryba","Riba"],
 ["Kočka pije mléko.","mléko","mleko"],["Na stromě sedí sýkorka.","sedí","sedi"],["Za domem je velký dvůr.","dvůr","dvur"],
 ["Na dvoře stojí kůň.","kůň","kůn"],["Ráno jsme jeli vlakem.","Ráno","Rano"],["Petr si koupil nový míč.","míč","mič"],
 ["Na zahradě kvete růže.","růže","ruže"],["Ema čte pohádku.","čte","cte"],["Žába skáče do vody.","Žába","Žaba"],
 ["Zítra pojedeme k babičce.","babičce","babicce"],["V kleci je malá myš.","myš","myž"],["Ve škole máme tělocvik.","škole","skole"],
 ["Dědeček jde na procházku.","Dědeček","Ďedeček"],["Venku padá sníh.","sníh","sních"],["Lukáš má pejska Alíka.","Alíka","alíka"],
 ["Tomáš jí rohlík.","rohlík","rohlik"],["Na louce se pase kráva.","kráva","krava"],["Kluci hrají fotbal.","hrají","hrajý"],
 ["Na stole je talíř.","talíř","taliř"],["Chobotnice žije v moři.","žije","žyje"],["Na kopci stojí hrad.","hrad","hrat"]
];
// Vynechané a přehozené písmeno: [správná věta, slovo, chybný tvar] – v každém testu 1–2 z nich
const VETY_PISMENA=[
 ["U plotu roste vysoký strom.","strom","stom"],["Kamarád mi půjčil pastelky.","Kamarád","Kamrád"],["V létě jíme zmrzlinu.","zmrzlinu","zmzlinu"],
 ["Tatínek opravuje kolo.","opravuje","opavuje"],["Jdeme do knihovny.","knihovny","knihony"],["Pod stromem sedí veverka.","veverka","veveka"],
 ["Na podzim padá listí.","podzim","podim"],["Ve škole píšeme diktát.","diktát","dikát"],
 ["Na stromě visí hruška.","hruška","hurška"],["Máma koupila mrkev.","mrkev","mkrev"],["V zahradě žije krtek.","krtek","ktrek"],
 ["Na stole stojí hrnek.","hrnek","hnrek"],["Ve vodě plave kapr.","kapr","karp"]
];
// Zapomenutá diakritika: správný tvar (bez diakritiky ho test vytvoří sám)
const DIAK_SLOVA=["kočka","dům","růže","žába","čepice","řeka","míč","kůň","hřiště","šňůra","čáp","tužka","učitelka","slepička",
 "houpačka","dárek","sníh","stůl","švestka","žirafa","čokoláda","třída","kuře","židle","škola","sešit","písnička"];
// Tvrdé a měkké souhlásky: [slovo s _, správně]
const IY=[["r_ba","y"],["k_tka","y"],["ch_ba","y"],["kr_sa","y"],["ch_trý","y"],["r_bník","y"],["k_tara","y"],["k_selý","y"],["r_tíř","y"],["h_ena","y"],
 ["ž_rafa","i"],["š_pka","i"],["č_stý","i"],["c_bule","i"],["ř_dič","i"],["c_hla","i"],["j_skra","i"],["ž_dle","i"],["c_tron","i"],["š_mpanz","i"]];
// Párové souhlásky na konci slova: [slovo s _, správně, možnosti, prodloužený tvar do nápovědy]
const PAROVE=[["hra_","d",["d","t"],"hrady"],["chlé_","b",["b","p"],"chleba"],["du_","b",["b","p"],"duby"],["zu_","b",["b","p"],"zuby"],
 ["ha_","d",["d","t"],"hadi"],["mrá_","z",["z","s"],"mrazy"],["no_","s",["s","z"],"nosy"],["vů_","z",["z","s"],"vozy"],["nů_","ž",["ž","š"],"nože"],
 ["my_","š",["š","ž"],"myši"],["sní_","h",["h","ch"],"sněhu"],["me_","d",["d","t"],"medu"],["sa_","d",["d","t"],"sady"],["kabá_","t",["t","d"],"kabáty"],
 ["hři_","b",["b","p"],"hřiby"],["pe_","s",["s","z"],"psi"],["holu_","b",["b","p"],"holubi"],["obcho_","d",["d","t"],"obchody"],["mrke_","v",["v","f"],"mrkve"]];
// Velká písmena: věty ve správném tvaru (test je ukáže malými písmeny)
const VELKA=["Eva a Petr jdou do školy.","Náš pes Alík rád běhá.","V Přerově teče řeka Bečva.","Babička bydlí v Olomouci.",
 "Kočka Micka spí na gauči.","Tomáš jede s tátou do Prahy.","Ve čtvrtek přijede strýc Pavel.","Pejsek Rex a kočka Mourek jsou kamarádi.",
 "Moje kamarádka se jmenuje Lucie.","O Vánocích pojedeme na hory.","Jana a Ondra staví sněhuláka."];
// Znaménko na konci věty
const ZNAM={".":["Venku prší","Máma vaří oběd","Pes spí v boudě","Zítra půjdeme do kina","Na stole leží jablko"],
 "?":["Kolik je hodin","Půjdeš se mnou ven","Kde bydlíš","Máš rád zmrzlinu","Kdy přijde babička"],
 "!":["Pozor, jede vlak","Hurá, jsou prázdniny","Ať se ti daří","Pomoc, hoří"]};

const bezDiak=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'');
const gap=w=>`<span class="gapw">${w.replace('_','<b>_</b>')}</span>`;

const TEST=[
 {title:"Najdi chybu",hint:"Klikni na slovo, ve kterém je chyba. Když je věta celá správně, klikni na <b>✔ Věta je správně</b>. V každé větě je nejvýš jedna chyba.",
  explain:`<p>Čti větu pomalu, slovo po slově, a zkontroluj:</p><ul><li>velké písmeno na začátku věty a u jmen,</li><li>čárky, háčky a kroužky,</li><li>i/y po tvrdých a měkkých souhláskách,</li><li>písmeno na konci slova,</li><li>dě, tě, ně,</li><li>jestli ve slově <b>nechybí písmeno</b> a jestli nejsou dvě písmena <b>přehozená</b>.</li></ul>`,
  gen:()=>{const np=1+Math.floor(rnd()*2), v=shuffle(VETY);
    const chyby=[...pick(VETY_PISMENA,np),...v.slice(0,7-np)], spravne=v.slice(7-np,12-np);
    const row=([s,w,x],err)=>{const t=s.split(' ');const idx=t.findIndex(k=>k.replace(/[.,!?]$/,'')===w);
      if(err){t[idx]=x+t[idx].slice(w.length);return {tokens:t,err:idx,fix:w}}return {tokens:t,err:-1}};
    return {type:"find",rows:shuffle([...chyby.map(c=>row(c,true)),...spravne.map(c=>row(c,false))])}}},

 {title:"Zapomenutá diakritika",hint:"Ve slovech chybí čárky, háčky a kroužky. <b>Klepni na písmeno</b> a přidáš je. Dalším klepnutím písmeno změníš zpátky.",
  explain:`<p>Řekni si slovo nahlas. Kde slyšíš <b>dlouhou samohlásku</b>, patří nad ni čárka (u <b>ů</b> kroužek). Kde slyšíš <b>č, š, ž, ř, ň, ě</b>, patří tam háček.</p>`,
  gen:()=>({type:"diak",rows:pick(DIAK_SLOVA,10).map(t=>({target:t,plain:bezDiak(t)}))})},

 {title:"Tvrdé a měkké souhlásky",hint:"Doplň i, nebo y.",
  explain:`<p>Po <b>tvrdých</b> souhláskách <b>h, ch, k, r</b> píšeme <b>y</b>. Po <b>měkkých</b> souhláskách <b>ž, š, č, ř, c, j</b> píšeme <b>i</b>.</p>`,
  gen:()=>({type:"choice",rows:shuffle([...pick(IY.filter(x=>x[1]==="y"),4),...pick(IY.filter(x=>x[1]==="i"),4)]).map(([w,a])=>({q:gap(w),a,opts:["i","y"]}))})},

 {title:"Písmeno na konci slova",hint:"Které písmeno patří na konec slova? Když si nejsi jistá, klikni na 💡.",
  explain:`<p>Na konci slova často <b>slyšíme jinou hlásku, než píšeme</b>. Slovo prodluž nebo změň – třeba když je těch věcí víc – a poslouchej. V delším slově hlásku uslyšíš správně.</p>`,
  gen:()=>({type:"choice",rows:pick(PAROVE,8).map(([w,a,o,h])=>({q:gap(w),a,opts:shuffle(o),hint:"Prodluž slovo: "+h}))})},

 {title:"Velká písmena",hint:"Klepni na slova, která mají začínat <b>velkým písmenem</b>.",
  explain:`<p>Velkým písmenem začíná <b>každá věta</b>, <b>jména lidí a zvířat</b>, <b>názvy měst, vesnic a řek</b> a <b>svátky</b>.</p>`,
  gen:()=>({type:"caps",rows:pick(VELKA,6).map(text=>({text}))})},

 {title:"Znaménko na konci věty",hint:"Vyber, jaké znaménko patří na konec věty.",
  explain:`<ul><li>Věta, ve které něco <b>sdělujeme</b>, končí <b>tečkou</b>.</li><li>Věta, ve které se <b>ptáme</b>, končí <b>otazníkem</b>.</li><li>Věta, ve které něco <b>voláme nebo přejeme</b>, končí <b>vykřičníkem</b>.</li></ul>`,
  gen:()=>({type:"choice",rows:shuffle([...pick(ZNAM["."],2).map(t=>[t,"."]),...pick(ZNAM["?"],2).map(t=>[t,"?"]),...pick(ZNAM["!"],2).map(t=>[t,"!"])]).map(([t,a])=>({q:`${t} <span class="gapw"><b>_</b></span>`,a,opts:[".","?","!"]}))})}
];
