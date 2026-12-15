// PAVUČINY: šipka vede od menšího čísla k většímu; každá barva šipky znamená stejné +číslo
function GEN(L){
  const n=L===20?5:6, kmax=L===20?5:L===50?10:20, nc=L===20?2:3;
  const ks=[];while(ks.length<nc){const k=rint(1,kmax);if(!ks.includes(k))ks.push(k)}
  const v=[rint(0,L)], E=[];
  for(let i=1;i<n;i++){let ok=false;
    for(let t=0;t<60&&!ok;t++){const j=rint(0,i-1),c=rint(0,nc-1),sg=Math.random()<.5?1:-1,x=v[j]+sg*ks[c];
      if(x>=0&&x<=L&&!v.includes(x)){v.push(x);E.push(sg>0?[j,i,c]:[i,j,c]);ok=true}}
    if(!ok) return null}
  // pár šipek navíc, kde rozdíl náhodou sedí na některou barvu
  const has=(a,b)=>E.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));let extra=0;
  for(let a=0;a<n&&extra<1;a++)for(let b=0;b<n&&extra<1;b++){if(a===b||has(a,b))continue;const c=ks.indexOf(v[b]-v[a]);if(c>=0&&Math.random()<.6){E.push([a,b,c]);extra++}}
  const used=[...new Set(E.map(e=>e[2]))].sort();
  const given=new Set(shuffle([...Array(n).keys()]).slice(0,L===20?rint(1,2):1));
  // rozmístění na kruhu
  const W=340,H=300,cx=170,cy=150,R=116;
  // vyber rozmístění s nejmenším křížením šipek a bez šipek těsně kolem cizích kroužků
  const cross=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
  const segDist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
  let P=null,best=1e9;
  for(let t=0;t<120;t++){const order=shuffle([...Array(n).keys()]),Q=[];
    order.forEach((node,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;Q[node]=[cx+R*Math.cos(a),cy+R*Math.sin(a)]});
    let sc=0;
    for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const [a,b]=E[i],[c,d]=E[j];if(a===c||a===d||b===c||b===d)continue;if(cross(Q[a],Q[b],Q[c],Q[d]))sc+=10}
    E.forEach(([a,b])=>{for(let k=0;k<n;k++)if(k!==a&&k!==b&&segDist(Q[k],Q[a],Q[b])<36)sc+=25});
    if(sc<best){best=sc;P=Q}if(best===0)break}
  const COL=['#e5484d','#2d9cdb','#21a366'];
  let svg=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${COL.map((c,i)=>`<marker id="ah${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('')}</defs>`;
  E.forEach(([a,b,c])=>{const [x1,y1]=P[a],[x2,y2]=P[b],dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy),r=32;
    const sx=x1+dx/d*r,sy=y1+dy/d*r,ex=x2-dx/d*r,ey=y2-dy/d*r,mx=(sx+ex)/2-dy/d*15,my=(sy+ey)/2+dx/d*15;
    svg+=`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${COL[c]}" stroke-width="4" marker-end="url(#ah${c})"/>`;
    svg+=`<text x="${mx}" y="${my+5}" text-anchor="middle" font-size="15" font-weight="900" fill="${COL[c]}" stroke="#fff" stroke-width="4" paint-order="stroke" font-family="Nunito,sans-serif">+${ks[c]}</text>`});
  svg+='</svg>';
  const nodes=v.map((x,i)=>`<div class="node" style="left:${P[i][0]}px;top:${P[i][1]}px">${cell(x,!given.has(i))}</div>`).join('');
  const legend=used.map(c=>`<span class="lg"><b style="background:${COL[c]}"></b>+${ks[c]}</span>`).join('');
  return `<p class="zadani">Doplň čísla do kroužků. Šipka vede od menšího čísla k většímu.</p>
  <div class="web">${svg}${nodes}</div><div class="legend">${legend}</div>`;
}
