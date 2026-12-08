// SOUČTOVÉ TROJÚHELNÍKY: každé číslo je součtem dvou čísel nad ním
function GEN(L){
  const size=L===20?3:(L===50?rint(3,4):4);
  let top,bottom,t=0;
  do{top=[...Array(size)].map(()=>rint(0,Math.ceil(L/(size===3?3:6))));
     const w=size===3?[1,2,1]:[1,3,3,1];bottom=top.reduce((s,x,i)=>s+w[i]*x,0);t++}
  while((bottom>L||bottom<L/3)&&t<500);
  if(bottom>L) return null;
  const rows=[top];for(let r=1;r<size;r++){const p=rows[r-1];rows.push(p.slice(0,-1).map((x,i)=>x+p[i+1]))}
  const id=[];let c=0;rows.forEach((row,r)=>{id[r]=row.map(()=>c++)});
  const eqs=[];for(let r=1;r<size;r++)rows[r].forEach((_,i)=>eqs.push({t:[[id[r][i],1],[id[r-1][i],-1],[id[r-1][i+1],-1]]}));
  const hid=pickHidden(c,eqs,size===3?3:rint(5,6));
  if(!hid) return null;
  return `<p class="zadani">Každé číslo je <b>součtem dvou čísel nad ním</b>.</p>
  <div class="tri">${rows.map((row,r)=>`<div class="trow">${row.map((x,i)=>cell(x,hid.has(id[r][i]))).join('')}</div>`).join('')}</div>`;
}
