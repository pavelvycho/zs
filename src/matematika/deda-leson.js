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
/* ---------- sekce ---------- */
const SEKCE=[["jedno","➕ přidej jedno"],["uber","➖ uber jedno"],["porovnej","⚖️ porovnej"],["vic","➕➕ přidej víc"],["mix","🎲 vše"]];
let SEK='mix';
try{const v=localStorage.getItem('leson-sekce');if(SEKCE.some(x=>x[0]===v))SEK=v}catch(e){}
if(typeof document!=='undefined'){
  const bar=()=>{const lv=document.getElementById('levels');if(!lv||document.getElementById('tasks')||document.getElementById('sekce'))return;
    const d=document.createElement('div');d.id='sekce';d.className='sekce';
    d.innerHTML=SEKCE.map(([k,t])=>`<button type="button" data-s="${k}" class="${k===SEK?'on':''}">${t}</button>`).join('');
    const card=document.querySelector('.card');card.parentNode.insertBefore(d,card);
    d.onclick=e=>{const b=e.target.closest('button');if(!b)return;SEK=b.dataset.s;try{localStorage.setItem('leson-sekce',SEK)}catch(e){}
      d.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(typeof newTask==='function')newTask()}};
  bar();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);
}
/* ---------- přidej víc: klikací výběr, uzná se každá správná kombinace ---------- */
function lesUpdate(box){
  const ch=[...box.querySelectorAll('.slot .zv')].map(e=>+e.dataset.i),N=+box.dataset.n,D=+box.dataset.d,inp=box.querySelector('input');
  inp.value=ch.length===0?'':(ch.length===N&&ch.reduce((s,i)=>s+ZV[i][1],0)===D?'1':'0');inp.classList.remove('ok','bad','shown');
  box.querySelector('.cnt').textContent=`Vybráno ${ch.length} z ${N}`;
  const po=box.closest('.lesTask').querySelector('.po .add-here');if(po)po.innerHTML=ch.map(i=>`<span class="zv new">${ZV[i][2]}<small>${ZV[i][0]}</small></span>`).join('');
}
function lesAdd(btn){const box=btn.closest('.lesM'),sl=box.querySelector('.slot');if(sl.children.length>=+box.dataset.n)return;
  const i=+btn.dataset.i;sl.insertAdjacentHTML('beforeend',`<button type="button" class="zv" data-i="${i}" onclick="lesDel(this)" title="odebrat">${ZV[i][2]}<small>${ZV[i][0]}</small></button>`);lesUpdate(box)}
function lesDel(el){const box=el.closest('.lesM');el.remove();lesUpdate(box)}
function lesAll(btn){const t=btn.closest('.lesTask'),m=t.querySelector('.lesM'),N=+m.dataset.n,D=+m.dataset.d;
  const mine=[...m.querySelectorAll('.slot .zv')].map(e=>+e.dataset.i).sort((a,b)=>b-a).join(',');
  const all=[];const rec=(max,left,sum,arr)=>{if(left===0){if(sum===D)all.push(arr);return}for(let k=max;k>=0;k--)rec(k,left-1,sum+ZV[k][1],[...arr,k])};rec(4,N,0,[]);
  const box=t.querySelector('.vsechna');box.innerHTML=`<p>Všechna řešení (${all.length}):</p>`+all.map(a=>`<div class="res${a.join(',')===mine?' mine':''}">${a.map(i=>zvire(i)).join('<b>+</b>')}${a.join(',')===mine?'<span class="tv">✔ tvoje</span>':''}</div>`).join('');
  box.hidden=false;btn.hidden=true}
function lesReveal(box){box.querySelector('.slot').innerHTML=box.dataset.sol.split(',').map(i=>`<span class="zv" data-i="${i}">${ZV[i][2]}<small>${ZV[i][0]}</small></span>`).join('');lesUpdate(box)}

function GEN(L){
  const [a,b]=L===20?[1,3]:L===50?[2,4]:[3,5];
  const legend=L===20?LEGEND:'';
  const sek=SEK==='mix'?["jedno","uber","porovnej","vic"][rint(0,3)]:SEK;
  const disj=(A,B)=>!A.some(i=>B.includes(i));   // bez společného druhu – jinak by stačilo škrtat
  const q='<span class="zv add">?</span>';
  const po=(l,r,t='Teď jsou obě družstva stejně silná:',z='=')=>`<div class="po"><p>${t}</p><div class="eqb">${l}<span class="eq">${z}</span>${r}</div></div>`;
  let L1,R1,d,t=0;
  if(sek==='porovnej'){
    const eq=rint(0,2)===0;
    do{L1=randTeam(a,b);R1=randTeam(a,b);d=sila(L1)-sila(R1);t++}while(t<4000&&(!disj(L1,R1)||(eq?d!==0:(d===0||Math.abs(d)>4))));
    if(t>=4000) return null;
    const z=d>0?'>':d<0?'<':'=', ans=d>0?'vlevo':d<0?'vpravo':'stejně';
    const opts=[['vlevo','◀ vlevo je silnější'],['stejně','= stejně silná'],['vpravo','vpravo je silnější ▶']];
    return `<div class="lesTask"><p class="zadani">Které družstvo je <b>silnější</b>?</p>${legend}
    <div class="eqb">${team(L1)}<span class="eq">?</span>${team(R1)}</div>
    <div class="lesC"><div class="picks">${opts.map(([v,tx])=>`<button type="button" class="pick txt" data-e="${v}" onclick="pickAnimal(this)">${tx}</button>`).join('')}</div>
    <input class="num wide" readonly data-ans="${ans}"></div>
    ${po(team(L1),team(R1),d===0?'Obě družstva jsou stejně silná:':(d>0?'Levé':'Pravé')+' družstvo je silnější:',z)}</div>`;
  }
  if(sek==='vic'){
    const N=L===100?rint(2,3):2, lo=Math.max(N+1,3), hi=5*N-1;
    do{L1=randTeam(a,b);R1=randTeam(a,b);d=sila(L1)-sila(R1);t++}while(t<4000&&(!disj(L1,R1)||Math.abs(d)<lo||Math.abs(d)>hi));
    if(t>=4000) return null;
    const D=Math.abs(d);let sol=[];{let r=D;for(let k=N;k>0;k--){const v=Math.min(5,r-(k-1));sol.push(v-1);r-=v}}
    const slot='<span class="zv add">?</span>', here='<span class="add-here"></span>';
    const tm=(T,x)=>`<span class="team">${T.map(i=>zvire(i)).join('')}${x}</span>`;
    return `<div class="lesTask"><p class="zadani">Pošli slabšímu družstvu na pomoc <b>přesně ${N===2?'dvě':'tři'} zvířátka</b>, aby byla obě družstva stejně silná.</p>${legend}
    <div class="eqb">${d<0?tm(L1,slot+(N===3?slot:'')+slot):team(L1)}<span class="eq">=</span>${d>0?tm(R1,slot+(N===3?slot:'')+slot):team(R1)}</div>
    <div class="lesC lesM" data-n="${N}" data-d="${D}" data-sol="${sol.join(',')}">
      <div class="picks">${ZV.map((z,i)=>`<button type="button" class="pick" data-i="${i}" onclick="lesAdd(this)">${zvire(i)}</button>`).join('')}</div>
      <span class="u">Na pomoc přijdou: <span class="cnt">Vybráno 0 z ${N}</span></span>
      <input class="num hid" readonly data-ans="1"><div class="slot"></div>
      <span class="u small">Zvířátko z pomocníků odebereš kliknutím.</span></div>
    ${po(d<0?tm(L1,here):team(L1),d>0?tm(R1,here):team(R1)).replace(/<\/div><\/div>$/,'</div><button type="button" class="vse" onclick="lesAll(this)">👁 Ukázat všechna řešení</button><div class="vsechna" hidden></div></div>')}</div>`;
  }
  const type=sek==='uber'?1:0;
  do{L1=randTeam(a,b);R1=randTeam(a,b);d=sila(L1)-sila(R1);t++}
  while(t<3000&&(d===0||Math.abs(d)>5||(type===1&&!(d>0?L1:R1).includes(Math.abs(d)-1))||!disj(L1,R1)));
  if(t>=3000) return null;
  const ans=ZV[Math.abs(d)-1][0];
  const k=Math.abs(d)-1, add=`<span class="zv new">${ZV[k][2]}<small>${ZV[k][0]}</small></span>`;
  if(type===0)
    return `<div class="lesTask"><p class="zadani">Které zvířátko má přijít <b>slabšímu družstvu</b> na pomoc, aby byla obě družstva stejně silná?</p>${legend}
    <div class="eqb">${d<0?team(L1,q):team(L1)}<span class="eq">=</span>${d>0?team(R1,q):team(R1)}</div>${picks(ans,'Na pomoc přijde:')}
    ${po(d<0?team(L1,add):team(L1),d>0?team(R1,add):team(R1))}</div>`;
  const strong=d>0?L1:R1, j=strong.indexOf(k), rest=strong.filter((_,x)=>x!==j);
  const gone=`<span class="zv gone">${ZV[k][2]}<small>${ZV[k][0]}</small></span>`;
  const tS=`<span class="team">${rest.map(i=>zvire(i)).join('')}${gone}</span>`;
  return `<div class="lesTask"><p class="zadani">Které zvířátko má ze <b>silnějšího družstva odejít</b>, aby byla obě družstva stejně silná?</p>${legend}
  <div class="eqb">${team(L1)}<span class="eq">=</span>${team(R1)}</div>${picks(ans,'Odejít má:')}
  ${po(d>0?tS:team(L1),d>0?team(R1):tS)}</div>`;
}
