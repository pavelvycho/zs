// RODINA (jako v učebnici): rodokmen se jmény a věky; vztahy a dopočítávání věku
const M_JMENA=["Oskar","Leon","Noel","Igor","Jonáš","Adam","Tomáš","Filip","Matěj","Šimon","Jakub","Petr","Karel","Vojta","David","Lukáš"];
const F_JMENA=["Ola","Lea","Mia","Helga","Ema","Eliška","Tereza","Anna","Ivana","Jana","Zuzana","Marie","Lucie","Sára","Nela","Dora"];
const AKUZ={otec:"otce",matka:"matku",syn:"syna",dcera:"dceru",bratr:"bratra",sestra:"sestru","dědeček":"dědečka","babička":"babičku",
  vnuk:"vnuka","vnučka":"vnučku","strýc":"strýce",teta:"tetu",synovec:"synovce","neteř":"neteř","manžel":"manžela","manželka":"manželku"};
const VZTAHY_M=["otec","syn","bratr","dědeček","vnuk","strýc","synovec","manžel"],VZTAHY_F=["matka","dcera","sestra","babička","vnučka","teta","neteř","manželka"];

function pickVal(btn){const box=btn.closest('.pickbox'),inp=box.querySelector('input');inp.value=btn.dataset.e;inp.classList.remove('ok','bad');
  box.querySelectorAll('.pick').forEach(b=>b.classList.toggle('on',b===btn))}

function rodina(){
  const mj=shuffle(M_JMENA),fj=shuffle(F_JMENA);let mi=0,fi=0;
  const P=[];const add=(sex,gen)=>{const p={id:P.length,sex,gen,name:sex==='m'?mj[mi++]:fj[fi++],parents:[],spouse:null};P.push(p);return p};
  const g1=add('m',0),g2=add('f',0);g1.spouse=g2.id;g2.spouse=g1.id;
  const ch=[0,1,2].map(()=>add(Math.random()<.5?'m':'f',1));ch.forEach(c=>c.parents=[g1.id,g2.id]);
  const m=ch[2],sp=add(m.sex==='m'?'f':'m',1);m.spouse=sp.id;sp.spouse=m.id;
  const vn=[0,1,2].map(()=>add(Math.random()<.5?'m':'f',2));vn.forEach(c=>c.parents=[m.id,sp.id]);
  // věky
  const kidAges=shuffle([...Array(12).keys()].map(x=>x+1)).slice(0,3).sort((a,b)=>b-a);vn.forEach((c,i)=>c.age=kidAges[i]);
  m.age=rint(Math.max(24,kidAges[0]+20),40);sp.age=m.age+rint(-4,5);
  const sib=shuffle([...Array(17).keys()].map(x=>x-8).filter(x=>x!==0)).slice(0,2);ch[0].age=Math.max(16,m.age+sib[0]);ch[1].age=Math.max(16,m.age+sib[1]);
  if(new Set(ch.map(c=>c.age)).size<3)ch[1].age=ch[0].age+1;
  const oldest=Math.max(...ch.map(c=>c.age));g2.age=oldest+rint(20,30);g1.age=g2.age+rint(0,5);
  return {P,g1,g2,ch,m,sp,vn};
}
function vztah(F,a,b){ // čím je a pro b
  const A=F.P[a],B=F.P[b],w=(m,f)=>A.sex==='m'?m:f;
  if(A.spouse===b)return w("manžel","manželka");
  if(B.parents.includes(a))return w("otec","matka");
  if(A.parents.includes(b))return w("syn","dcera");
  if(A.parents.length&&A.parents.join()===B.parents.join())return w("bratr","sestra");
  if(B.parents.some(p=>F.P[p].parents.includes(a)))return w("dědeček","babička");
  if(A.parents.some(p=>F.P[p].parents.includes(b)))return w("vnuk","vnučka");
  if(B.parents.some(p=>F.P[p].parents.length&&F.P[p].parents.join()===A.parents.join()&&p!==a))return w("strýc","teta");
  if(A.parents.some(p=>F.P[p].parents.length&&F.P[p].parents.join()===B.parents.join()&&p!==b))return w("synovec","neteř");
  return null;
}
function strom(F,showAge,hiddenAge){
  const pos={};const W=700,H=300,bw=118,bh=52;
  pos[F.g1.id]=[240,10];pos[F.g2.id]=[400,10];
  [F.ch[0],F.ch[1],F.ch[2]].forEach((c,i)=>pos[c.id]=[[20,180,360][i],115]);pos[F.sp.id]=[520,115];
  F.vn.forEach((c,i)=>pos[c.id]=[[300,440,580][i],225]);
  const cx=id=>pos[id][0]+bw/2,top=id=>pos[id][1],bot=id=>pos[id][1]+bh;
  let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" stroke="#7b8399" stroke-width="2" fill="none">`;
  const coupleLine=(a,b,y)=>{s+=`<line x1="${pos[a][0]+bw}" y1="${y}" x2="${pos[b][0]}" y2="${y}"/>`};
  coupleLine(F.g1.id,F.g2.id,10+bh/2);const gx=(pos[F.g1.id][0]+bw+pos[F.g2.id][0])/2;
  s+=`<line x1="${gx}" y1="${10+bh/2}" x2="${gx}" y2="95"/><line x1="${cx(F.ch[0].id)}" y1="95" x2="${cx(F.ch[2].id)}" y2="95"/>`;
  F.ch.forEach(c=>s+=`<line x1="${cx(c.id)}" y1="95" x2="${cx(c.id)}" y2="${top(c.id)}"/>`);
  coupleLine(F.m.id,F.sp.id,115+bh/2);const mx=(pos[F.m.id][0]+bw+pos[F.sp.id][0])/2;
  s+=`<line x1="${mx}" y1="${115+bh/2}" x2="${mx}" y2="205"/><line x1="${cx(F.vn[0].id)}" y1="205" x2="${cx(F.vn[2].id)}" y2="205"/>`;
  F.vn.forEach(c=>s+=`<line x1="${cx(c.id)}" y1="205" x2="${cx(c.id)}" y2="${top(c.id)}"/>`);
  s+='</svg>';
  const boxes=F.P.map(p=>`<div class="osoba ${p.sex}" style="left:${pos[p.id][0]}px;top:${pos[p.id][1]}px"><b>${p.name}</b>${showAge?(hiddenAge&&hiddenAge.has(p.id)?cell(p.age,true,'small'):`<span class="vek">${p.age}</span>`):''}</div>`).join('');
  return `<div class="stromw"><div class="strom">${s}${boxes}</div></div>`;
}
const roky=k=>k===1?"1 rok":k<5?`${k} roky`:`${k} let`;
function GEN(L){
  const F=rodina();const type=L===20?rint(0,1):rint(0,2);
  if(type===0){ // Kdo to je?
    for(let t=0;t<100;t++){const x=rint(0,F.P.length-1),y=rint(0,F.P.length-1);if(x===y)continue;
      const r=vztah(F,y,x);if(!r)continue;
      if(F.P.filter(p=>p.id!==x&&vztah(F,p.id,x)===r).length!==1)continue;
      return `<p class="zadani">${F.P[x].name} má ${AKUZ[r]}. Jak se jmenuje?</p>${strom(F,false)}
      <div class="pickbox"><div class="picks">${shuffle(F.P).map(p=>`<button type="button" class="pick" data-e="${p.name}" onclick="pickVal(this)">${p.name}</button>`).join('')}</div>
      <input class="num wide" readonly data-ans="${F.P[y].name}"></div>`}
    return null}
  if(type===1){ // Jaký je vztah?
    for(let t=0;t<100;t++){const a=rint(0,F.P.length-1),b=rint(0,F.P.length-1);if(a===b)continue;const r=vztah(F,a,b);if(!r)continue;
      const pool=(F.P[a].sex==='m'?VZTAHY_M:VZTAHY_F).filter(x=>x!==r);const opts=shuffle([r,...shuffle(pool).slice(0,2)]);
      return `<p class="zadani">V rodokmenu najdi jména <b>${F.P[a].name}</b> a <b>${F.P[b].name}</b>. Doplň větu:</p>${strom(F,false)}
      <div class="pickbox"><span class="veta">${F.P[a].name} je pro ${F.P[b].sex==='m'?'něj':'ni'} …</span><div class="picks">${opts.map(o=>`<button type="button" class="pick" data-e="${o}" onclick="pickVal(this)">${o}</button>`).join('')}</div>
      <input class="num wide" readonly data-ans="${r}"></div>`}
    return null}
  // Věky: skryj 2–3 věky a ke každému dej nápovědu
  const nh=L===50?2:3, cand=L===50?[F.m,F.sp,...F.vn,...F.ch.slice(0,2)]:F.P;
  const hid=shuffle(cand).slice(0,nh),H=new Set(hid.map(p=>p.id)),known=new Set(F.P.filter(p=>!H.has(p.id)).map(p=>p.id));
  const clues=[];
  for(const p of hid){let ok=false;
    const refs=shuffle(F.P.filter(q=>q.id!==p.id&&known.has(q.id)));
    for(const q of refs){
      const isPar=p.id===q.parents[0]||p.id===q.parents[1], isChild=q.id===p.parents[0]||q.id===p.parents[1];
      if(isPar&&Math.random()<.6){clues.push(`${p.name} ${p.sex==='m'?'měl':'měla'} ${roky(p.age-q.age)}, když se ${q.sex==='m'?'narodil':'narodila'} ${q.name}.`);ok=true}
      else if(isChild&&Math.random()<.6){clues.push(`${q.name} ${q.sex==='m'?'měl':'měla'} ${roky(q.age-p.age)}, když se ${p.sex==='m'?'narodil':'narodila'} ${p.name}.`);ok=true}
      else if(L===100&&q.age>0&&(p.age===2*q.age||p.age===3*q.age)){clues.push(`${p.name} je ${p.age===2*q.age?'dvakrát':'třikrát'} starší než ${q.name}.`);ok=true}
      else if(p.age!==q.age&&Math.abs(p.age-q.age)<=30){const k=Math.abs(p.age-q.age);clues.push(`${p.name} je o ${roky(k)} ${p.age>q.age?'starší':'mladší'} než ${q.name}.`);ok=true}
      if(ok){known.add(p.id);break}}
    if(!ok) return null}
  return `<p class="zadani">Doplň chybějící věky. Pomohou ti tyto věty:</p><ul class="clues">${shuffle(clues).map(c=>`<li>${c}</li>`).join('')}</ul>${strom(F,true,H)}`;
}
