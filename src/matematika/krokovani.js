// KROKOVÁNÍ: panáček chodí po číselné ose; → krok vpřed (o 1 víc), ← krok vzad (o 1 míň)
function GEN(L){
  const gmax=L===20?6:9, ng=rint(2,3), groups=[];
  let dir=Math.random()<.5?1:-1;
  for(let i=0;i<ng;i++){groups.push([dir,rint(1,gmax)]);dir=-dir}
  const total=groups.reduce((s,[d,c])=>s+d*c,0);
  // start tak, aby celá cesta zůstala v 0..L
  let pos=0,mn=0,mx=0;groups.forEach(([d,c])=>{pos+=d*c;mn=Math.min(mn,pos);mx=Math.max(mx,pos)});
  if(mx-mn>L) return null;
  const start=rint(-mn,L-mx), end=start+total;
  const type=rint(0,2), hideG=rint(0,ng-1);
  const arrows=(d,c)=>`<span class="arr ${d>0?'f':'b'}">${(d>0?'→':'←').repeat(c)}</span>`;
  const povel=groups.map(([d,c],i)=>type===2&&i===hideG?`<span class="arr ${d>0?'f':'b'}">${d>0?'→':'←'} × ${cell(c,true,'small')}</span>`:arrows(d,c)).join('<span class="sep">│</span>');
  let q,a,b;
  if(type===0){q=`Stojíš na čísle <span class="hl">${start}</span>. Kde skončíš?`;a=`<span class="lab">Začátek</span> <span class="num">${start}</span>`;b=`<span class="lab">Konec</span> ${cell(end,true)}`}
  else if(type===1){q=`Skončil jsi na čísle <span class="hl">${end}</span>. Kde jsi začal?`;a=`<span class="lab">Začátek</span> ${cell(start,true)}`;b=`<span class="lab">Konec</span> <span class="num">${end}</span>`}
  else{q=`Začal jsi na <span class="hl">${start}</span> a skončil na <span class="hl">${end}</span>. Kolik šipek chybí?`;a=`<span class="lab">Začátek</span> <span class="num">${start}</span>`;b=`<span class="lab">Konec</span> <span class="num">${end}</span>`}
  // číselná osa jen na nejnižší úrovni
  let osa='';
  if(L===20){const lo=Math.max(0,Math.min(start,start+mn)-1),hi=Math.min(L,Math.max(start+mx,end)+1);
    osa=`<div class="osa">${Array.from({length:hi-lo+1},(_,i)=>lo+i).map(n=>`<span class="tick${n===start&&type!==1?' st':''}"><i>${n===start&&type!==1?'🧒':''}</i><b>${n}</b></span>`).join('')}</div>`}
  return `<p class="zadani">${q}</p>${osa}<div class="krok">${a}<span class="povel">${povel}</span>${b}</div>`;
}
