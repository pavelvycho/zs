// AUTOBUS (jako v učebnici): řádky vystoupili / nastoupili / jeli; „jeli“ je mezi zastávkami
function GEN(L){
  const st=['A','B','C','D','E'],cap=L;
  const out=[0],inn=[],jeli=[];
  inn[0]=rint(2,Math.round(cap*.6));jeli[0]=inn[0];           // A→B
  for(let i=1;i<=3;i++){
    out[i]=rint(jeli[i-1]>0?1:0,jeli[i-1]);
    inn[i]=rint(0,cap-(jeli[i-1]-out[i]));
    jeli[i]=jeli[i-1]-out[i]+inn[i];                           // B→C, C→D, D→E
  }
  if(jeli[3]<1) return null;
  out[4]=jeli[3];inn[4]=0;                                     // konečná: všichni vystoupí
  const V={},vals=[];const add=(k,x)=>{V[k]=vals.length;vals.push(x)};
  for(let i=0;i<5;i++){add('o'+i,out[i]);add('n'+i,inn[i])}
  for(let i=0;i<4;i++)add('j'+i,jeli[i]);
  const eqs=[{t:[[V.o0,1]]},{t:[[V.n4,1]]},{t:[[V.j0,1],[V.n0,-1],[V.o0,1]]}];
  for(let i=1;i<=3;i++)eqs.push({t:[[V['j'+i],1],[V['j'+(i-1)],-1],[V['o'+i],1],[V['n'+i],-1]]});
  eqs.push({t:[[V.o4,1],[V.j3,-1],[V.n4,-1]]});
  const hid=pickHidden(vals.length,eqs,L===20?4:L===50?5:6);
  if(!hid) return null;
  const c=k=>cell(vals[V[k]],hid.has(V[k]));
  return `<p class="zadani">Autobus jede ze zastávky <b>A</b> na konečnou <b>E</b>. Na konečné vystoupí všichni. Doplň <b>tabulku</b>.</p>
  <div class="tw"><div class="bus">
    <div class="h l"></div>${st.map((x,i)=>`<div class="h" style="grid-column:${2+2*i}/span 2">${x}</div>`).join('')}
    <div class="l">vystoupili</div>${st.map((_,i)=>`<div style="grid-column:${2+2*i}/span 2">${c('o'+i)}</div>`).join('')}
    <div class="l">nastoupili</div>${st.map((_,i)=>`<div style="grid-column:${2+2*i}/span 2">${c('n'+i)}</div>`).join('')}
    <div class="l j">jeli</div>${[0,1,2,3].map(i=>`<div class="jc" style="grid-column:${3+2*i}/span 2">${c('j'+i)}</div>`).join('')}
  </div></div>`;
}
