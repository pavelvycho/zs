// AUTOBUS: tabulka jízdy – kolik lidí vystoupilo, nastoupilo a jede dál
function GEN(L){
  const st=['A','B','C','D','E'],cap=L;
  const out=[0],inn=[],cnt=[];
  inn[0]=rint(2,Math.round(cap*.6));cnt[0]=inn[0];
  for(let i=1;i<=3;i++){
    out[i]=rint(cnt[i-1]>0?1:0,cnt[i-1]);
    inn[i]=rint(0,cap-(cnt[i-1]-out[i]));
    cnt[i]=cnt[i-1]-out[i]+inn[i];
  }
  if(cnt[3]<1) return null;
  out[4]=cnt[3];
  // proměnné
  const V={},vals=[];const add=(k,x)=>{V[k]=vals.length;vals.push(x)};
  add('in0',inn[0]);add('cnt0',cnt[0]);
  for(let i=1;i<=3;i++){add('out'+i,out[i]);add('in'+i,inn[i]);add('cnt'+i,cnt[i])}
  add('out4',out[4]);
  const eqs=[{t:[[V.cnt0,1],[V.in0,-1]]}];
  for(let i=1;i<=3;i++)eqs.push({t:[[V['cnt'+i],1],[V['cnt'+(i-1)],-1],[V['out'+i],1],[V['in'+i],-1]]});
  eqs.push({t:[[V.out4,1],[V.cnt3,-1]]});
  const hid=pickHidden(vals.length,eqs,L===20?3:L===50?4:5);
  if(!hid) return null;
  const c=k=>k in V?cell(vals[V[k]],hid.has(V[k])):'<span class="dash">–</span>';
  const row=(lab,p)=>`<tr><th>${lab}</th>${st.map((_,i)=>`<td>${c(p+i)}</td>`).join('')}</tr>`;
  return `<p class="zadani">Autobus jede ze zastávky <b>A</b> na konečnou <b>E</b>. Na konečné vystoupí všichni.<br>Doplň <b>tabulku jízdy</b>.</p>
  <div class="road">🚌 ${st.map(x=>`<span class="stop">${x}</span>`).join('<span class="dots">· · ·</span>')}</div>
  <div class="tw"><table><thead><tr><th></th>${st.map((x,i)=>`<th>🚏 ${x}${i===4?'<br><small>konečná</small>':''}</th>`).join('')}</tr></thead>
  <tbody>${row('⬅️ Vystoupilo','out')}${row('➡️ Nastoupilo','in')}${row('🚌 Jede dál','cnt')}</tbody></table></div>`;
}
