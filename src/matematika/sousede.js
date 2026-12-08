// SOUSEDÉ: součet každých tří sousedních čísel je stejný → čísla se opakují po třech
function GEN(L){
  const n=8;
  const Sum=rint(L===20?5:L===50?12:25, L);
  const a=rint(0,Sum), b=rint(0,Sum-a), p=shuffle([a,b,Sum-a-b]);
  if(p.filter(x=>x===0).length>1) return null;          // max. jedna nula
  const off=rint(0,2), v=[...Array(n)].map((_,i)=>p[(i+off)%3]);
  const eqs=[];for(let i=0;i+2<n;i++)eqs.push({t:[[i,1],[i+1,1],[i+2,1]]});
  const hid=pickHidden(n,eqs,L===20?n-3:rint(n-3,n-2));
  if(!hid) return null;
  return `<p class="zadani">Součet každých <b>tří sousedů</b> je <span class="hl">${Sum}</span>.</p>
  <div class="row">${v.map((x,i)=>cell(x,hid.has(i))).join('')}</div>`;
}
