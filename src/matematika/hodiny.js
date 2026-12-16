/* ---------- Hodiny: ručičkové i digitální ----------
   ⭐ celé a půl (ráno/dopoledne), ⭐⭐ i čtvrt a tři čtvrtě, ⭐⭐⭐ i odpoledne a večer (15:00 …) */
const H_CELE=["","jedna hodina","dvě hodiny","tři hodiny","čtyři hodiny","pět hodin","šest hodin","sedm hodin","osm hodin","devět hodin","deset hodin","jedenáct hodin","dvanáct hodin"];
const H_PUL=["","jedné","druhé","třetí","čtvrté","páté","šesté","sedmé","osmé","deváté","desáté","jedenácté","dvanácté"];
const H_NA=["","jednu","dvě","tři","čtyři","pět","šest","sedm","osm","devět","deset","jedenáct","dvanáct"];
const h12=h=>((h-1)%12+12)%12+1;
// h = hodina, kterou malá ručička už minula (1–12), m = 0/15/30/45
function casSlovy(h,m){h=h12(h);const n=h%12+1;
  if(m===0)return H_CELE[h];if(m===30)return "půl "+H_PUL[n];if(m===15)return "čtvrt na "+H_NA[n];return "tři čtvrtě na "+H_NA[n];}
const dig=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
function clockSVG(h,m,inter){
  let s=`<svg class="clock${inter?' inter':''}" viewBox="0 0 200 200" width="190" height="190" aria-label="hodiny">`;
  s+=`<circle cx="100" cy="100" r="93" fill="#fff" stroke="#2b2a35" stroke-width="5"/>`;
  for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?84:78;s+=`<line x1="${(100+r1*Math.sin(a)).toFixed(1)}" y1="${(100-r1*Math.cos(a)).toFixed(1)}" x2="${(100+88*Math.sin(a)).toFixed(1)}" y2="${(100-88*Math.cos(a)).toFixed(1)}" stroke="#2b2a35" stroke-width="${i%5?1.5:3}"/>`}
  for(let n=1;n<=12;n++){const a=n*Math.PI/6;s+=`<text x="${(100+64*Math.sin(a)).toFixed(1)}" y="${(100-64*Math.cos(a)+7).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="800" font-family="Nunito,sans-serif" fill="#2b2a35">${n}</text>`}
  const hh=((h%12)+m/60)*30, mm=m*6;
  s+=`<g class="ghosth" style="display:none"><line class="gh" x1="100" y1="100" x2="100" y2="52" stroke="#21a366" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 5"/><line class="gm" x1="100" y1="100" x2="100" y2="22" stroke="#21a366" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 5"/></g>`;
  s+=`<line class="hh" x1="100" y1="110" x2="100" y2="52" stroke="#2b2a35" stroke-width="8" stroke-linecap="round" transform="rotate(${hh} 100 100)"/>`;
  s+=`<line class="mh" x1="100" y1="112" x2="100" y2="22" stroke="#4f7cff" stroke-width="5" stroke-linecap="round" transform="rotate(${mm} 100 100)"/>`;
  return s+`<circle cx="100" cy="100" r="7" fill="#2b2a35"/></svg>`;
}
function setHands(svg,h,m){svg.querySelector('.hh').setAttribute('transform',`rotate(${((h%12)+m/60)*30} 100 100)`);svg.querySelector('.mh').setAttribute('transform',`rotate(${m*6} 100 100)`)}

/* ---------- výběr odpovědi ---------- */
function pickCas(btn){const box=btn.closest('.hpick'),inp=box.querySelector('input');inp.value=btn.dataset.e;inp.classList.remove('ok','bad');
  box.querySelectorAll('.pick').forEach(b=>b.classList.toggle('on',b===btn))}
const picks=(opts,ans)=>`<div class="hpick"><div class="picks">${shuffle(opts).map(o=>`<button type="button" class="pick" data-e="${o}" onclick="pickCas(this)">${o}</button>`).join('')}</div><input class="num hid" readonly data-ans="${ans}"></div>`;
function nabidka(h,m,M){ // správná + 3 typické záměny (o hodinu vedle, jiná čtvrt)
  const ok=casSlovy(h,m),c=new Set();
  [casSlovy(h-1,m),casSlovy(h+1,m),...M.filter(x=>x!==m).map(x=>casSlovy(h,x)),...M.filter(x=>x!==m).map(x=>casSlovy(h+1,x))].forEach(x=>{if(x!==ok)c.add(x)});
  return [ok,...shuffle([...c]).slice(0,3)];
}

/* ---------- nastavování ručiček ---------- */
let cdrag=null;
function hbSet(hb,h,m){hb.dataset.ch=h;hb.dataset.cm=m;setHands(hb.querySelector('svg'),h,m);const i=hb.querySelector('input');i.value=dig(h,m);i.classList.remove('ok','bad')}
document.addEventListener('pointerdown',e=>{const svg=e.target.closest('svg.clock.inter');if(!svg)return;e.preventDefault();
  const hb=svg.closest('.hb'),rc=svg.getBoundingClientRect(),cx=rc.left+rc.width/2,cy=rc.top+rc.height/2,dist=Math.hypot(e.clientX-cx,e.clientY-cy)/(rc.width/2);
  const deg=(Math.atan2(e.clientX-cx,-(e.clientY-cy))*180/Math.PI+360)%360,ang=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
  const mA=(+hb.dataset.cm)*6,hA=((+hb.dataset.ch%12)+(+hb.dataset.cm)/60)*30;
  const hand=dist>0.5?'m':(ang(deg,mA)<=ang(deg,hA)&&dist>0.2?'m':'h');
  cdrag={svg,hb,hand,cx,cy};svg.querySelector(hand==='m'?'.mh':'.hh').classList.add('grab');clockMove(e)});
function clockMove(e){if(!cdrag)return;const deg=(Math.atan2(e.clientX-cdrag.cx,-(e.clientY-cdrag.cy))*180/Math.PI+360)%360,hb=cdrag.hb;
  let h=+hb.dataset.ch,m=+hb.dataset.cm;
  if(cdrag.hand==='m')m=(Math.round(deg/90)*15)%60;else{h=Math.round(deg/30-m/60);h=((h%12)+12)%12||12}
  hbSet(hb,h,m)}
document.addEventListener('pointermove',e=>{if(cdrag){e.preventDefault();clockMove(e)}});
document.addEventListener('pointerup',()=>{if(cdrag){cdrag.svg.querySelectorAll('.grab').forEach(x=>x.classList.remove('grab'));cdrag=null}});
function hbBtn(b){const hb=b.closest('.hb');let h=+hb.dataset.ch,m=+hb.dataset.cm;const a=b.dataset.act;
  if(a==='h+')h=h%12+1;if(a==='h-')h=(h+10)%12+1;if(a==='m+')m=(m+15)%60;if(a==='m-')m=(m+45)%60;hbSet(hb,h,m)}
const nastav=(h,m)=>`<div class="hb" data-ch="12" data-cm="0"><input class="num hid" readonly data-ans="${dig(h12(h),m)}">
  <div class="clockw">${clockSVG(12,0,true)}</div>
  <div class="cbtns"><span>Malá ručička <button type="button" data-act="h-" onclick="hbBtn(this)">◀</button><button type="button" data-act="h+" onclick="hbBtn(this)">▶</button></span>
  <span>Velká ručička <button type="button" data-act="m-" onclick="hbBtn(this)">◀</button><button type="button" data-act="m+" onclick="hbBtn(this)">▶</button></span></div></div>
  <p class="tip">Ručičky můžeš táhnout prstem nebo myší, nebo použij šipky.</p>`;

/* ---------- úlohy ---------- */
const DOBA=h=>h<=8?'ráno':h<=11?'dopoledne':h<=17?'odpoledne':'večer';
const digBox=(h,m)=>`<span class="digi">${dig(h,m)}</span>`;
function GEN(L){
  const M=L===20?[0,30]:[0,15,30,45];
  const m=M[rint(0,M.length-1)];
  // hodina na ciferníku (minulá) a „opravdová“ hodina během dne
  const odp=L===100&&rint(0,1)===1;
  let H=odp?rint(13,20):rint(6,11);  // bez poledne a noci – ať je jasné, jestli je ráno, nebo odpoledne
  let h=h12(H);
  const types=L===20?[0,1,2,3,4]:[0,1,2,3,4,5];
  const t=types[rint(0,types.length-1)];
  if(t===0||t===2) h=rint(1,12);   // jen ručičkové hodiny – jakákoli hodina na ciferníku
  const kdy=`<span class="kdy">${DOBA(H)}</span>`;
  if(t===0) return `<p class="zadani">Kolik je hodin? Vyber, jak se to řekne.</p><div class="clockw">${clockSVG(h,m)}</div>${picks(nabidka(h,m,M),casSlovy(h,m))}`;
  if(t===1) return `<p class="zadani">Je ${kdy}. Kolik je hodin? Napiš to, jak by to ukázaly <b>digitální hodiny</b>.</p><div class="clockw">${clockSVG(h,m)}</div>
    <div class="digin"><input class="num" inputmode="numeric" maxlength="2" data-ans="${H}"><b>:</b><input class="num" inputmode="numeric" maxlength="2" data-ans="${String(m).padStart(2,'0')}"></div>`;
  if(t===2){ if(h===12&&m===0) return null;
    return `<p class="zadani">Nastav na hodinách: <b class="slovy">${casSlovy(h,m)}</b></p>${nastav(h,m)}`;}
  if(t===3){ if(h===12&&m===0) return null;
    return `<p class="zadani">Digitální hodiny ukazují ${digBox(H,m)}. Nastav stejný čas na ručičkových hodinách.</p>${nastav(h,m)}`;}
  if(t===4) return `<p class="zadani">Digitální hodiny ukazují ${digBox(H,m)}. Jak se to řekne?</p>${picks(nabidka(h,m,M),casSlovy(h,m))}`;
  return `<p class="zadani">Je ${kdy}, <b class="slovy">${casSlovy(h,m)}</b>. Napiš to, jak by to ukázaly <b>digitální hodiny</b>.</p>
    <div class="digin"><input class="num" inputmode="numeric" maxlength="2" data-ans="${H}"><b>:</b><input class="num" inputmode="numeric" maxlength="2" data-ans="${String(m).padStart(2,'0')}"></div>`;
}
