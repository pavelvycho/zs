// HADI (jako v učebnici): na šipce je vždy +číslo; šipka míří k většímu číslu (proti šipce se odčítá)
function GEN(L){
  const n=L===20?4:5, kmax=L===20?9:L===50?15:30;
  const v=[rint(0,L)],k=[],s=[];
  for(let i=0;i<n;i++){
    let ok=false;
    for(let t=0;t<50&&!ok;t++){const kk=rint(1,kmax),ss=Math.random()<.5?1:-1,nx=v[i]+ss*kk;
      if(nx>=0&&nx<=L){k.push(kk);s.push(ss);v.push(nx);ok=true}}
    if(!ok) return null;
  }
  // proměnné: kroužky 0..n, šipky n+1..2n+1
  const N=2*n+1,eqs=[];for(let i=0;i<n;i++)eqs.push({t:[[i+1,1],[i,-1],[n+1+i,-s[i]]]});
  const hc=L===20?2:rint(2,3), hk=L===20?0:L===50?rint(0,1):1;
  let hid=null;
  for(let t=0;t<300&&!hid;t++){
    const h=new Set([...shuffle([...Array(n+1).keys()]).slice(0,hc),...shuffle([...Array(n).keys()].map(i=>n+1+i)).slice(0,hk)]);
    if(solvable(N,eqs,[...Array(N).keys()].filter(i=>!h.has(i)))) hid=h;
  }
  if(!hid) return null;
  let h='';
  for(let i=0;i<=n;i++){
    h+=`<span class="circ">${cell(v[i],hid.has(i))}</span>`;
    if(i<n) h+=`<span class="arr"><span class="lbl">+${hid.has(n+1+i)?cell(k[i],true,'small'):k[i]}</span><span class="line">${s[i]>0?'⟶':'⟵'}</span></span>`;
  }
  return `<p class="zadani">Doplň čísla do <b>kroužků</b>${hk?' i <b>na šipku</b>':''}.</p><div class="snake">${h}</div>`;
}
