// DĚDA LESOŇ: zvířátka se přetahují; síla se měří v myškách
// myš 1, kočka 2 (= 2 myši), husa 3 (= kočka + myš), pes 4 (= 2 kočky), koza 5 (= husa + kočka)
const ZV=[["🐭","myš",1],["🐱","kočka",2],["🪿","husa",3],["🐶","pes",4],["🐐","koza",5]];
const zvire=(z,cls='')=>`<span class="zv ${cls}"><span class="em">${z[0]}</span><small>${z[1]}</small></span>`;
const team=t=>`<span class="team">${t.map(i=>zvire(ZV[i])).join('')}</span>`;
const sila=t=>t.reduce((s,i)=>s+ZV[i][2],0);
function randTeam(a,b){return Array.from({length:rint(a,b)},()=>rint(0,4)).sort((x,y)=>x-y)}
function pickAnimal(btn){const box=btn.closest('.lesC'),inp=box.querySelector('input');inp.value=btn.dataset.e;inp.classList.remove('ok','bad');
  box.querySelectorAll('.pick').forEach(b=>b.classList.toggle('on',b===btn))}
function GEN(L){
  const [a,b]=L===20?[2,3]:L===50?[3,4]:[4,6];
  const legend=L===20?`<div class="leg">${ZV.map(z=>`${z[0]} ${z[1]} = <b>${z[2]}</b>`).join(' · ')} <span class="u">(síla v myškách)</span></div>`
    :L===50?`<div class="leg">🐱 = 🐭🐭 · 🪿 = 🐱🐭 · 🐶 = 🐱🐱 · 🐐 = 🪿🐱</div>`:'';
  const type=rint(0,3);
  if(type===0){const t=randTeam(a,b);
    return `<p class="zadani">Jak silné je družstvo? Kolik myšek by ho přetáhlo nastejno?</p>${legend}
    <div class="lesA">${team(t)}<span class="eq">=</span>${cell(sila(t),true)}<span class="u">myšek</span></div>`}
  let L1,R1,d;
  let t=0;
  do{L1=randTeam(a,b);R1=randTeam(a,b);d=sila(L1)-sila(R1);t++}
  while(t<200&&(d===0||(type>=2&&Math.abs(d)>5)||(type===3&&!(d>0?L1:R1).includes(Math.abs(d)-1))));
  if(t>=200) return null;
  if(type===3){const silnejsi=d>0?'levého':'pravého',ans=ZV[Math.abs(d)-1];
    return `<p class="zadani">Které zvířátko má ze <b>silnějšího</b> (${silnejsi}) družstva odejít, aby byla síla stejná?</p>${legend}
    <div class="lesB">${team(L1)}<span class="rope">🪢</span>${team(R1)}</div>
    <div class="lesC"><div class="picks">${ZV.map(z=>`<button type="button" class="pick" data-e="${z[1]}" onclick="pickAnimal(this)">${zvire(z)}</button>`).join('')}</div>
    <span class="u">Má odejít:</span><input class="num wide" readonly data-ans="${ans[1]}" placeholder="?"></div>`}
  const slabsi=d>0?'pravé':'levé';
  if(type===1)
    return `<p class="zadani">Které družstvo je slabší? Kolik myšek musí přiběhnout na pomoc slabšímu družstvu, aby byla síla stejná?</p>${legend}
    <div class="lesB">${team(L1)}<span class="rope">🪢</span>${team(R1)}</div>
    <div class="lesA"><span class="u">Slabšímu družstvu musí pomoct</span>${cell(Math.abs(d),true)}<span class="u">myšek</span></div>`;
  const ans=ZV[Math.abs(d)-1];
  return `<p class="zadani">Které zvířátko musí přiběhnout na pomoc <b>${slabsi}mu</b> družstvu, aby byla síla stejná?</p>${legend}
  <div class="lesB">${d<0?`<span class="team">${L1.map(i=>zvire(ZV[i])).join('')}<span class="zv add">?</span></span>`:team(L1)}<span class="rope">🪢</span>${d>0?`<span class="team">${R1.map(i=>zvire(ZV[i])).join('')}<span class="zv add">?</span></span>`:team(R1)}</div>
  <div class="lesC"><div class="picks">${ZV.map(z=>`<button type="button" class="pick" data-e="${z[1]}" onclick="pickAnimal(this)">${zvire(z)}</button>`).join('')}</div>
  <span class="u">Tvoje volba:</span><input class="num wide" readonly data-ans="${ans[1]}" placeholder="?"></div>`;
}
