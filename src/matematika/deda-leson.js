// DĚDA LESOŇ (jako v učebnici): zvířátka jsou symboly, děti pracují bez čísel.
// Síly (jen pro výpočet, dětem se neukazují): myš 1, kočka 2, husa 3, pes 4, koza 5
// Symboly z učebnice: myš = klínek s ouškem, kočka = kolečko s oušky, husa = pařátko, pes = obdélník s oušky, koza = roh
// Dětem ukazujeme jen žebříček (od nejsilnějšího nahoře), každé zvířátko je o jednu myš silnější než to pod ním.
const SVG=(inner)=>`<svg viewBox="0 0 44 36" width="44" height="36" fill="none" stroke="#2b2a35" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const ZV=[
 ["myš",1,SVG('<path d="M5 30 L36 30 L36 13 Z"/><circle cx="31" cy="13" r="6.5" fill="#fff"/>')],
 ["kočka",2,SVG('<circle cx="22" cy="21" r="11" fill="#fff"/><path d="M14 13 L16 5 L20 11 M24 11 L28 5 L30 13"/>')],
 ["husa",3,SVG('<path d="M32 3 L32 24 M5 24 L32 24 M21 14 L32 24 L21 34"/>')],
 ["pes",4,SVG('<rect x="6" y="13" width="31" height="18" fill="#fff"/><path d="M25 13 L28 6 L31 13 L34 6 L37 13"/>')],
 ["koza",5,SVG('<path d="M5 33 C7 18 18 7 36 5 C24 12 17 21 15 33"/>')]
];
const zvire=(i)=>`<span class="zv" title="${ZV[i][0]}">${ZV[i][2]}<small>${ZV[i][0]}</small></span>`;
const team=(t,extra='')=>`<span class="team">${t.map(i=>zvire(i)).join('')}${extra}</span>`;
const sila=t=>t.reduce((s,i)=>s+ZV[i][1],0);
function randTeam(a,b){return Array.from({length:rint(a,b)},()=>rint(0,4)).sort((x,y)=>x-y)}
function pickAnimal(btn){const box=btn.closest('.lesC'),inp=box.querySelector('input');inp.value=btn.dataset.e;inp.classList.remove('ok','bad');
  box.querySelectorAll('.pick').forEach(b=>b.classList.toggle('on',b===btn))}
const picks=(ans,label)=>`<div class="lesC"><div class="picks">${ZV.map((z,i)=>`<button type="button" class="pick" data-e="${z[0]}" onclick="pickAnimal(this)">${zvire(i)}</button>`).join('')}</div>
  <span class="u">${label}</span><input class="num wide" readonly data-ans="${ans}"></div>`;
const LADDER=`<div class="ladder"><span class="lup">silnější ↑</span>${[4,3,2,1,0].map(i=>`<span class="lrow">${zvire(i)}</span>`).join('')}<span class="ldown">slabší ↓</span></div>`;
const LEGEND=LADDER;
if(typeof document!=='undefined'){const fill=()=>document.querySelectorAll('.ladder-slot').forEach(el=>{if(!el.innerHTML)el.innerHTML=LADDER});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fill);else fill();}
function GEN(L){
  const [a,b]=L===20?[1,3]:L===50?[2,4]:[3,5];
  const legend=L===20?LEGEND:'';
  const type=rint(0,1);           // 0 = kdo přijde na pomoc slabšímu, 1 = kdo odejde ze silnějšího
  let L1,R1,d,t=0;
  do{L1=randTeam(a,b);R1=randTeam(a,b);d=sila(L1)-sila(R1);t++}
  while(t<3000&&(d===0||Math.abs(d)>5||(type===1&&!(d>0?L1:R1).includes(Math.abs(d)-1))||L1.some(i=>R1.includes(i))));
  if(t>=3000) return null;   // družstva bez společného druhu zvířátka – jinak se úloha vyřeší jen „škrtáním“
  const ans=ZV[Math.abs(d)-1][0], q='<span class="zv add">?</span>';
  const k=Math.abs(d)-1, add=`<span class="zv new">${ZV[k][2]}<small>${ZV[k][0]}</small></span>`;
  const po=(l,r)=>`<div class="po"><p>Teď jsou obě družstva stejně silná:</p><div class="eqb">${l}<span class="eq">=</span>${r}</div></div>`;
  if(type===0)
    return `<p class="zadani">Které zvířátko má přijít <b>slabšímu družstvu</b> na pomoc, aby byla obě družstva stejně silná?</p>${legend}
    <div class="eqb">${d<0?team(L1,q):team(L1)}<span class="eq">=</span>${d>0?team(R1,q):team(R1)}</div>${picks(ans,'Na pomoc přijde:')}
    ${po(d<0?team(L1,add):team(L1),d>0?team(R1,add):team(R1))}`;
  const strong=d>0?L1:R1, j=strong.indexOf(k), rest=strong.filter((_,x)=>x!==j);
  const gone=`<span class="zv gone">${ZV[k][2]}<small>${ZV[k][0]}</small></span>`;
  const tS=`<span class="team">${rest.map(i=>zvire(i)).join('')}${gone}</span>`;
  return `<p class="zadani">Které zvířátko má ze <b>silnějšího družstva odejít</b>, aby byla obě družstva stejně silná?</p>${legend}
  <div class="eqb">${team(L1)}<span class="eq">=</span>${team(R1)}</div>${picks(ans,'Odejít má:')}
  ${po(d>0?tS:team(L1),d>0?team(R1):tS)}`;
}
