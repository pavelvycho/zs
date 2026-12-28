/* ---------- Výstaviště ----------
   Mřížka místností. Čísla 1, 2, 3 … tvoří jednu cestu: každé další číslo je v sousední místnosti (přes stěnu, ne přes roh),
   každá místnost jen jednou. Uzná se KAŽDÉ vyplnění, které pravidla splňuje (ne jen jedno „moje“). */
function vyCesta(R,C){ // náhodná cesta přes všechna políčka (Warnsdorff + náhoda, s opakováním)
  const N=R*C,nb=i=>{const r=Math.floor(i/C),c=i%C,o=[];if(r>0)o.push(i-C);if(r<R-1)o.push(i+C);if(c>0)o.push(i-1);if(c<C-1)o.push(i+1);return o};
  for(let t=0;t<200;t++){
    const used=new Array(N).fill(false),p=[rint(0,N-1)];used[p[0]]=true;
    while(p.length<N){const cur=p[p.length-1];
      const cand=shuffle(nb(cur).filter(j=>!used[j]));if(!cand.length)break;
      cand.sort((a,b)=>nb(a).filter(j=>!used[j]).length-nb(b).filter(j=>!used[j]).length);
      const nx=rint(0,3)===0&&cand.length>1?cand[1]:cand[0];used[nx]=true;p.push(nx)}
    if(p.length===N)return p;
  }
  return null;
}
function vyCheck(box){
  const R=+box.dataset.r,C=+box.dataset.c,N=R*C,cells=[...box.querySelectorAll('.vc')];
  const v=cells.map(e=>{const i=e.querySelector('input');return i?(i.value===''?null:+i.value):+e.dataset.v});
  const out=box.querySelector('input.hid'),sum=box.querySelector('input.sum');
  cells.forEach(e=>e.classList.remove('vbad','vok'));
  if(v.some(x=>x===null)||(sum&&sum.value==='')){out.value='';return}
  const pos={},bad=new Set();
  v.forEach((x,i)=>{if(x<1||x>N)bad.add(i);else if(pos[x]!==undefined){bad.add(i);bad.add(pos[x])}else pos[x]=i});
  const adj=(a,b)=>Math.abs(Math.floor(a/C)-Math.floor(b/C))+Math.abs(a%C-b%C)===1;
  for(let k=1;k<N;k++){const a=pos[k],b=pos[k+1];if(a!==undefined&&b!==undefined&&!adj(a,b)){bad.add(a);bad.add(b)}}
  let sOk=true;if(sum){const r=+sum.dataset.row,s=v.slice(r*C,r*C+C).reduce((x,y)=>x+y,0);sOk=+sum.value===s;box.dataset.sumok=sOk?'1':'0'}
  box._bad=bad;out.value=bad.size===0&&sOk?'1':'0';
  if(bad.size===0)vyKresli(box,pos);
}
function vyKresli(box,pos){ // čára cesty pro zobrazení po vyřešení
  const R=+box.dataset.r,C=+box.dataset.c,N=R*C,S=56,pts=[];
  for(let k=1;k<=N;k++){const i=pos[k];pts.push(`${(i%C)*S+S/2},${Math.floor(i/C)*S+S/2}`)}
  const po=box.parentNode.querySelector('.po .cestaw');if(po)po.innerHTML=`<svg viewBox="0 0 ${C*S} ${R*S}" width="${C*S}" height="${R*S}"><g>${[...Array(N).keys()].map(i=>`<rect x="${(i%C)*S+1}" y="${Math.floor(i/C)*S+1}" width="${S-2}" height="${S-2}" rx="6" fill="#fff" stroke="#c9d3e6"/>`).join('')}</g>
    <polyline points="${pts.join(' ')}" fill="none" stroke="var(--c)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <circle cx="${pts[0].split(',')[0]}" cy="${pts[0].split(',')[1]}" r="9" fill="var(--c)"/>
    ${[...Array(N).keys()].map(k=>{const i=pos[k+1];return `<text x="${(i%C)*S+S/2}" y="${Math.floor(i/C)*S+S/2+7}" text-anchor="middle" font-size="20" font-weight="900" fill="#23283a" font-family="Nunito,sans-serif">${k+1}</text>`}).join('')}</svg>`;
}
function vyReveal(box){const sol=box.dataset.sol.split(',').map(Number),C=+box.dataset.c;
  [...box.querySelectorAll('.vc')].forEach((c,i)=>{const x=c.querySelector('input');if(x){x.value=sol[i];x.classList.add('shown')}});
  const s=box.querySelector('input.sum');if(s){const r=+s.dataset.row;s.value=sol.slice(r*C,r*C+C).reduce((a,b)=>a+b,0);s.classList.add('shown')}
  vyCheck(box)}
if(typeof document!=='undefined'){
  document.addEventListener('input',e=>{const b=e.target.closest('.vyst');if(b)vyCheck(b)});
  // po kontrole (třída ok/bad na skrytém políčku) obarvi místnosti, které pravidla porušují
  new MutationObserver(ms=>ms.forEach(m=>{const i=m.target;if(!i.matches||!i.matches('.vyst input.hid'))return;const box=i.closest('.vyst');
    const cells=[...box.querySelectorAll('.vc')];cells.forEach(c=>c.classList.remove('vbad','vok'));
    if(i.classList.contains('bad')){(box._bad||new Set()).forEach(k=>cells[k].classList.add('vbad'));const s=box.querySelector('input.sum');if(s)s.classList.toggle('sbad',box.dataset.sumok==='0');
      const nb=(box._bad||new Set()).size;if(typeof msg==='function'&&!document.getElementById('tasks'))setTimeout(()=>msg(nb?'Některé místnosti nesedí – oprav ty červené.':'Cesta je dobře, ale nesedí součet – oprav ho.','bad'),0)}
    if(i.classList.contains('ok'))cells.forEach(c=>c.classList.add('vok'));
  })).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});
}
function GEN(L){
  const [R,C]=L===20?[3,3]:L===50?shuffle([[3,4],[4,3],[4,4]])[0]:shuffle([[4,4],[4,5],[5,4]])[0];
  const N=R*C,p=vyCesta(R,C);if(!p)return null;
  const num=new Array(N);p.forEach((cell,k)=>num[cell]=k+1);
  // kolik čísel prozradit: ⭐ víc, ⭐⭐⭐ méně; vždy 1 a poslední
  const keep=L===20?rint(4,5):L===50?Math.round(N*0.4):Math.round(N*0.3);
  const shown=new Set([1,N]);const mid=shuffle([...Array(N-2).keys()].map(k=>k+2));
  for(const k of mid){if(shown.size>=keep)break;
    // ať nejsou prozrazená dvě čísla hned po sobě – jinak je úloha moc snadná
    if(L!==20&&(shown.has(k-1)||shown.has(k+1)))continue;shown.add(k)}
  if(shown.size<keep)for(const k of mid){if(shown.size>=keep)break;shown.add(k)}
  const sumRow=L===100?rint(0,R-1):-1;
  const grid=num.map((x,i)=>shown.has(x)?`<div class="vc given" data-v="${x}">${x}</div>`:`<div class="vc"><input class="num" inputmode="numeric" maxlength="2"></div>`).join('');
  const rowN=['v prvním','ve druhém','ve třetím','ve čtvrtém','v pátém'];
  return `<p class="zadani">Doplň čísla do prázdných místností. Návštěvník jde od <b>1</b> do <b>${N}</b>, vždy jen do <b>sousední</b> místnosti přes stěnu (ne přes roh) a v každé místnosti je jen jednou.</p>
  <div class="vyst" data-r="${R}" data-c="${C}" data-sol="${num.join(',')}" style="--cols:${C}"><div class="vgrid">${grid}</div><input class="num hid" readonly data-ans="1">
  ${sumRow>=0?`<p class="sumq">Kolik je součet čísel ${rowN[sumRow]} řádku? <input class="num sum" inputmode="numeric" maxlength="3" data-row="${sumRow}"></p>`:''}</div>
  <div class="po"><p>Cesta výstavištěm:</p><div class="cestaw"></div></div>
  <p class="tip">Správných řešení může být víc – platí každé, které dodrží pravidla.</p>`;
}
