{
const B=document.documentElement.dataset.base||'';
const $=id=>document.getElementById(id);
const {CLIENTS,ART,CATS,BASE,P,SLUG,slug}=window.DL;
const PAGES={products:'products/',cleanline:'cleanrooms/',connect:'ductline-connect/',estimate:'duct-weight-calculator/',facility:'about/#facility',tour:'about/#tour',industries:'industries/',contact:'contact/',social:'about/#social'};
const goPage=k=>{if($(k)){location.hash=k;return}location.href=B+(PAGES[k]||'')};
const goQuote=(interest,msg)=>{if($('qForm')){if(interest)$('qI').value=interest;if(msg)$('qM').value=msg;location.hash='contact';$('qN').focus();return}try{sessionStorage.setItem('dlq',JSON.stringify({i:interest,m:msg}))}catch(e){}location.href=B+'contact/'};
window.goQuote=goQuote;
const SOCIAL=[
  {n:'Instagram',u:'https://www.instagram.com/ductline.manufacturing/',p:'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.8a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.2-9.6a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z'},
  {n:'WhatsApp',u:'https://wa.me/919671522222',p:'M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.5-.3z'},
  {n:'LinkedIn',u:'',p:'M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9z'},
  {n:'YouTube',u:'',p:'M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15.1V8.9l5.8 3.1z'},
  {n:'Facebook',u:'',p:'M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z'}
].filter(s=>s.u);
const ico=s=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s.p}"/></svg>`;
const sm=SOCIAL.map(s=>`<a href="${s.u}" target="_blank" rel="noopener" aria-label="${s.n}" title="${s.n}">${ico(s)}</a>`).join('');
for(const id of ['socTop','socFoot']){const el=document.getElementById(id);if(el)el.innerHTML=sm}
const sbig=document.getElementById('socBig');if(sbig)sbig.innerHTML=SOCIAL.map(s=>`<a href="${s.u}" target="_blank" rel="noopener">${ico(s)}${s.n==='Instagram'?'@ductline.manufacturing':s.n==='WhatsApp'?'WhatsApp us':s.n}</a>`).join('');
document.getElementById('yr').textContent=new Date().getFullYear();

const nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});

if(document.getElementById('slides')){
const sl=document.getElementById('slides'),dots=[...document.querySelectorAll('#dots i')];
const go=d=>{const i=Math.round(sl.scrollLeft/sl.clientWidth);const n=(i+d+3)%3;sl.scrollTo({left:n*sl.clientWidth,behavior:'smooth'})};
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);
sl.addEventListener('scroll',()=>{const i=Math.round(sl.scrollLeft/sl.clientWidth);dots.forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true});
let auto=setInterval(()=>go(1),7000);sl.addEventListener('pointerdown',()=>clearInterval(auto));
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let fp='';for(let i=0;i<16;i++){const y=420+i*14;fp+=`<path d="M-40 ${y} C 360 ${y-120-i*4}, 760 ${y+90}, 1480 ${y-200+i*6}" style="animation-delay:${-i*0.37}s"/>`}
document.getElementById('flowSvg').innerHTML=fp;


}
if(document.getElementById('logoTrack')){
const lgHTML=CLIENTS.map(c=>`<span class="lg" role="img" aria-label="${c[1]}" title="${c[1]}" style="width:${Math.round(c[2]*38)}px;-webkit-mask-image:url(${B}img/clients/${c[0]}.png);mask-image:url(${B}img/clients/${c[0]}.png)"></span>`).join('');
document.getElementById('logoTrack').innerHTML=lgHTML+lgHTML.replace(/role="img"/g,'aria-hidden="true"');


}
if(document.getElementById('prodGrid')){
const pg=document.getElementById('prodGrid'),filt=document.getElementById('filt'),ps=document.getElementById('psearch'),sa=document.getElementById('showAll');
let fc='all',expanded=false;
const pic=p=>p[3].img?`<img src="${B}img/${p[3].img}" alt="${p[1]}" loading="lazy">`:ART[p[3].a];
filt.innerHTML=[['all','All',P.length],...Object.entries(CATS).map(([k,v])=>[k,v,P.filter(p=>p[0]===k).length])].map(c=>`<button type="button" aria-pressed="${c[0]==='all'}" data-f="${c[0]}">${c[1]}<b>${c[2]}</b></button>`).join('');
const drawP=()=>{const q=ps.value.trim().toLowerCase();let list=P.map((p,i)=>[p,i]).filter(([p])=>(fc==='all'||p[0]===fc)&&(!q||(p[1]+' '+p[2]+' '+CATS[p[0]]).toLowerCase().includes(q)));
 const lim=(fc==='all'&&!q&&!expanded)?12:999; const n=list.length; list=list.slice(0,lim);
 pg.innerHTML=list.length?list.map(([p,i])=>`<button type="button" class="tile" data-i="${i}"><div class="ph${p[3].dark?' dark':''}">${pic(p)}</div><div class="bd"><span class="cat">${CATS[p[0]]}${p[3].soon?' · coming soon':''}</span><h3>${p[1]}</h3><p>${p[2]}</p><span class="more">View details →</span></div></button>`).join(''):`<div class="empty">No products match "${q.replace(/[<>&"]/g,'')}". Ask Ductline AI or send us your BOQ.</div>`;
 sa.style.display=n>lim?'':'none';sa.textContent=`Show all ${n} products`;};
drawP();
filt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fc=b.dataset.f;filt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawP()});
ps.addEventListener('input',drawP);sa.addEventListener('click',()=>{expanded=true;drawP()});
const pd=document.getElementById('pd');let curP=null,lastFocus=null;
const openP=i=>{const p=P[i];curP=p;lastFocus=document.activeElement;const ph=document.getElementById('pdPh');ph.className='ph'+(p[3].dark?' dark':'');ph.innerHTML=pic(p);
 document.getElementById('pdC').textContent=CATS[p[0]]+(p[3].soon?' · coming soon':'');document.getElementById('pdT').textContent=p[1];document.getElementById('pdD').textContent=p[2];
 document.getElementById('pdL').href=B+'products/'+SLUG[p[0]]+'/#'+slug(p[1]);document.getElementById('pdS').innerHTML=[...p[4],...BASE[p[0]]].map(s=>`<li>${s}</li>`).join('');pd.classList.add('open');document.getElementById('pdX').focus()};
const closeP=()=>{pd.classList.remove('open');lastFocus&&lastFocus.focus()};
pg.addEventListener('click',e=>{const t=e.target.closest('.tile');if(t)openP(+t.dataset.i)});
document.getElementById('pdX').onclick=closeP;pd.addEventListener('click',e=>{if(e.target===pd)closeP()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(pd.classList.contains('open'))closeP();const vmm=document.getElementById('vm');if(vmm&&vmm.classList.contains('open'))document.getElementById('vX').click()}});
document.getElementById('pdQ').onclick=()=>{const p=curP;closeP();const map={duct:'HVAC ductwork',ins:'HVAC ductwork',frp:'FRP ducts',term:'Air distribution products',damp:'Air distribution products',acc:'Air distribution products',skid:p[1]==='Pre-insulated pipes'?'Pre-insulated pipes':'Skid assembly'};goQuote(map[p[0]],'Product: '+p[1]+'\nSizes / quantity: ')};
document.getElementById('pdA').onclick=()=>{const p=curP;closeP();window.__askAI&&window.__askAI('Tell me about '+p[1])};


}
if(document.getElementById('vm')){
const vm=document.getElementById('vm'),vEl=document.getElementById('vEl');
const closeV=()=>{vm.classList.remove('open');try{vEl.pause()}catch(e){}document.getElementById('vOpen').focus()};
document.getElementById('vOpen').onclick=()=>{vm.classList.add('open');document.getElementById('vX').focus();try{const p=vEl.play();p&&p.catch(()=>{})}catch(e){}};
document.getElementById('vX').onclick=closeV;vm.addEventListener('click',e=>{if(e.target===vm)closeV()});


}
if(document.getElementById('clGrid')){
const CL=[
 {t:'Wall and ceiling panels',d:'PUF or rockwool sandwich panels with flush joints, coved corners and walkable ceilings.',a:'<rect x="40" y="20" width="36" height="110" fill="#e9eef3"/><rect x="82" y="20" width="36" height="110" fill="#dfe6ee"/><rect x="124" y="20" width="36" height="110" fill="#e9eef3"/><circle cx="100" cy="60" r="5" fill="#0a6cff"/>'},
 {t:'Doors and view windows',d:'Hinged, sliding and interlocked doors; double-glazed flush view panels.',a:'<rect x="55" y="20" width="90" height="112" rx="4" fill="#e9eef3"/><rect x="70" y="32" width="60" height="34" rx="3" fill="#bfe0ff"/><rect x="124" y="80" width="6" height="22" rx="3" fill="#7b8794"/>'},
 {t:'Pass boxes and air showers',d:'Static and dynamic pass boxes, interlocked; air showers for personnel entry.',a:'<rect x="50" y="35" width="100" height="80" rx="6" fill="#dfe6ee"/><rect x="62" y="47" width="76" height="56" rx="4" fill="#0f1419"/><g stroke="#8fc0ff" stroke-width="1.5">'+[0,1,2,3,4].map(i=>`<line x1="${70+i*15}" y1="50" x2="${70+i*15}" y2="98"/>`).join('')+'</g>'},
 {t:'HVAC and AHU ducting',d:'Leak-tight SS and GI ducts, HEPA boxes and returns, made in our own plant.',a:'<rect x="30" y="55" width="140" height="40" fill="#c5cfd9"/><rect x="30" y="55" width="140" height="8" fill="#e9eef3"/><rect x="140" y="95" width="30" height="30" fill="#dfe6ee"/><g stroke="#8fc0ff" stroke-width="1.5" fill="none"><path d="M40 75h90"/><path d="M155 100v24"/></g>'}
];
document.getElementById('clGrid').innerHTML=CL.map(c=>`<article class="tile"><div class="ph dark"><svg viewBox="0 0 200 150" aria-hidden="true">${c.a}</svg></div><div class="bd"><h3>${c.t}</h3><p>${c.d}</p></div></article>`).join('');


}
if(document.getElementById('tabs')){
const DEV=[
 {k:'DuctSense',n:'DuctSense · smart ductwork',site:'Data centre, Hall B, AHU-03',u:'Pa',base:118,amp:6,trend:.35,kp:[['Static pressure','Pa'],['Airflow','m³/h',14200],['Leakage','%',2.1],['Filter ΔP','Pa',212,1]],al:'<b>Filter ΔP rising.</b> AI predicts the AHU-03 pre-filter reaches its limit in 6 days. Maintenance ticket drafted.'},
 {k:'Cleanline Sense',n:'Cleanline Sense · cleanroom',site:'Pharma fill-finish, Grade B corridor',u:'Pa',base:15,amp:1.2,trend:-.06,kp:[['Room pressure','Pa'],['Particles ≥0.5µm','/m³',2840],['RH','%',44],['Door open','min',3.2,1]],al:'<b>Pressure cascade at risk.</b> Door 4 held open; AI predicts a breach of the 10 Pa limit in 4 minutes. Alert sent to shift supervisor.'},
 {k:'SmartFlow',n:'SmartFlow · air distribution',site:'Office tower, Level 7, Zone C',u:'ppm',base:640,amp:40,trend:2.2,kp:[['CO₂','ppm'],['Occupancy','people',86],['Damper','% open',62],['Fire dampers','tested',24]],al:'<b>Zone C filling up.</b> Diffusers opening to 78% to hold CO₂ under 800 ppm; fan energy saved today 14%.'},
 {k:'SkidIQ',n:'SkidIQ · pump skid',site:'Chilled-water skid CWP-2',u:'mm/s',base:2.4,amp:.25,trend:.03,kp:[['Vibration','mm/s'],['Flow','m³/h',410],['Motor current','A',38.6],['Bearing wear','risk',0.7,1]],al:'<b>Bearing wear pattern on pump 3.</b> AI estimates 19 days to failure. Spare bearing and a service visit suggested.'},
 {k:'PipeGuard',n:'PipeGuard · pre-insulated pipe',site:'District cooling loop, Sector 2',u:'°C',base:6.8,amp:.15,trend:.01,kp:[['Supply temp','°C'],['Return temp','°C',12.4],['Network','km',4.6],['Leak alarm','m',2846,1]],al:'<b>Moisture detected at 2,846 m.</b> Alarm wires pinpoint the joint between chambers 14 and 15. Crew dispatched.'}
];
let cur=0,series=[];
const tabs=document.getElementById('tabs');
tabs.innerHTML=DEV.map((d,i)=>`<button role="tab" aria-selected="${i===0}" data-i="${i}">${d.k}</button>`).join('');
const seed=()=>{const d=DEV[cur];series=[];let v=d.base;for(let i=0;i<60;i++){v+=d.trend+(Math.random()-.5)*d.amp*.6;series.push(v)}};
const fmt=v=>Math.abs(v)>=1000?Math.round(v).toLocaleString('en-IN'):Math.abs(v)>=100?Math.round(v):(+v).toFixed(1);
const svg=document.getElementById('chartSvg');
const drawC=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const d=DEV[cur];const mn=Math.min(...series),mx=Math.max(...series),pad=(mx-mn)*.2||1;const lo=mn-pad,hi=mx+pad;
 const x=i=>36+i*(W-50)/(series.length-1),y=v=>H-24-(v-lo)/(hi-lo)*(H-44);
 const pts=series.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
 const fc=[];for(let i=0;i<12;i++)fc.push(series[59]+d.trend*1.8*(i+1));
 const fpts=fc.map((v,i)=>`${(x(59)+(i+1)*(W-50)/59).toFixed(1)},${y(v).toFixed(1)}`);
 let g='';for(let k=0;k<4;k++){const v=lo+(hi-lo)*k/3;g+=`<line x1="36" x2="${W-8}" y1="${y(v)}" y2="${y(v)}" stroke="#222a33"/>`+(W>420?`<text x="30" y="${y(v)+4}" fill="#6f7c8b" font-size="11" text-anchor="end">${fmt(v)}</text>`:'')}
 svg.innerHTML=`<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a6cff" stop-opacity=".35"/><stop offset="1" stop-color="#0a6cff" stop-opacity="0"/></linearGradient></defs>${g}<polygon points="36,${H-24} ${pts} ${x(59)},${H-24}" fill="url(#ga)"/><polyline points="${pts}" fill="none" stroke="#4c9bff" stroke-width="2"/><polyline points="${x(59)},${y(series[59])} ${fpts.join(' ')}" fill="none" stroke="#ffcf6e" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${x(59)}" cy="${y(series[59])}" r="4" fill="#fff"/><text x="40" y="18" fill="#8b97a5" font-size="12">${d.kp[0][0]} (${d.u}) · last 60 min</text><text x="${W-10}" y="18" fill="#ffcf6e" font-size="12" text-anchor="end">AI forecast</text>`};
const drawK=()=>{const d=DEV[cur];document.getElementById('kpis').innerHTML=d.kp.map((k,i)=>{const v=i===0?series[59]:k[2]*(1+(Math.random()-.5)*.01);return `<div class="kpi${k[3]?' warn':''}"><small>${k[0]}</small><b>${fmt(v)} <span style="font-size:13px;color:#8b97a5">${k[1]}</span></b></div>`}).join('')};
const show=i=>{cur=i;tabs.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-selected',k===i));const d=DEV[i];document.getElementById('dName').textContent=d.n;document.getElementById('dSite').textContent=d.site;document.getElementById('alert').innerHTML=d.al;seed();drawK();drawC()};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
const roC=new ResizeObserver(drawC);roC.observe(svg);
show(0);
setInterval(()=>{const d=DEV[cur];series.shift();series.push(series[series.length-1]+d.trend*.3+(Math.random()-.5)*d.amp*.6);drawK();drawC()},1500);


}
if(document.getElementById('estForm')){
const DENS={gi:7.85,al:2.7,ss:7.93};
const est=()=>{const W=+$('eW').value||0,H=+$('eH').value||0,L=+$('eL').value||0,M=$('eM').value,S=$('eS').value;
 const big=S==='round'?W:Math.max(W,H);
 const per=S==='round'?Math.PI*W/1000:2*(W+H)/1000;
 const area=per*L;
 let t,g;if(S==='round'){[t,g]=big<=450?[0.5,'26 G']:big<=750?[0.63,'24 G']:big<=1000?[0.8,'22 G']:[1.0,'20 G']}
 else{[t,g]=big<=750?[0.63,'24 G']:big<=1500?[0.8,'22 G']:big<=2250?[1.0,'20 G']:[1.25,'18 G']}
 if(M==='al')t=+(t*1.3).toFixed(2);
 const kg=area*t*DENS[M]*(M==='gi'?1.035:1)*1.15;
 $('oArea').textContent=Math.round(area).toLocaleString('en-IN')+' m²';
 $('oG').textContent=`${t} mm${M==='gi'?' ('+g+')':''}`;
 $('oKg').textContent=Math.round(kg).toLocaleString('en-IN')+' kg';
 $('oP').textContent=per.toFixed(2)+' m';
 const r=S==='round';$('oSvg').innerHTML=r?`<rect x="40" y="35" width="300" height="50" fill="#c5cfd9"/><ellipse cx="340" cy="60" rx="14" ry="25" fill="#9fb0c0"/><ellipse cx="40" cy="60" rx="14" ry="25" fill="#e9eef3"/>${[0,1,2,3,4,5].map(i=>`<line x1="${70+i*45}" y1="35" x2="${90+i*45}" y2="85" stroke="#9fb0c0"/>`).join('')}`:`<polygon points="40,40 320,40 350,22 70,22" fill="#e9eef3"/><rect x="40" y="40" width="280" height="52" fill="#c5cfd9"/><polygon points="320,40 350,22 350,74 320,92" fill="#9fb0c0"/>${[0,1,2,3].map(i=>`<line x1="${110+i*70}" y1="40" x2="${110+i*70}" y2="92" stroke="#9fb0c0"/>`).join('')}`;
 $('oSvg').innerHTML+=`<g stroke="#0a6cff" stroke-width="1.4" fill="none" opacity=".8"><path d="M60 62h240"/><path d="M80 70h200"/></g>`;
 return {W,H,L,M,S,area,t,kg};};
$('estForm').addEventListener('input',est);est();
$('estQuote').addEventListener('click',()=>{const e=est();goQuote('HVAC ductwork',`Estimate request: ${e.S==='round'?'spiral round Ø'+e.W:e.W+' x '+e.H} mm, ${e.L} m run, ${$('eM').selectedOptions[0].text}. Approx. ${Math.round(e.area)} m², ${e.t} mm, ~${Math.round(e.kg)} kg.`)});

}
if(document.getElementById('mach')){
const MACH=[['m-autoline.jpg','Auto Duct Line III','Servo folding, PLC, 18 m/min, up to 1500 m²/day'],['m-spiral.jpg','Spiral tubeformer SBTF-1500','0.4 to 1.2 mm sheet, lengths to 3.1 m'],['m-oval.jpg','Oval duct machine SBHF-3100','Spiral to flat oval, 150 to 500 mm moulds'],['m-plasma.jpg','CNC plasma cutter','Custom patterns and fittings from sheet'],['m-tdf.jpg','Twin TDF flange former','1.2 mm, 1250 mm wide flanges'],['m-anglebar.jpg','Angle punching and cutting','2 to 5 mm bars for frames and stiffeners'],['m-lockformer.jpg','Pittsburgh lockformer','7 stations, Pittsburgh and flange seams'],['m-folder.jpg','Pneumatic folder','1.2 mm × 2000 mm edge folding'],['m-rotary.jpg','Rotary machine','Collars, reducers and round fittings']];
const mc=$('mach');mc.innerHTML=MACH.map(m=>`<article class="mc"><div class="ph"><img src="${B}img/${m[0]}" alt="${m[1]}" loading="lazy"></div><div class="t"><h3 style="font-size:16px">${m[1]}</h3><p>${m[2]}</p></div></article>`).join('');
$('mPrev').onclick=()=>mc.scrollBy({left:-280,behavior:'smooth'});$('mNext').onclick=()=>mc.scrollBy({left:280,behavior:'smooth'});


}
if(document.getElementById('igrid')){
const IND=[['Data centres','Hot and cold aisle ducting, CRAH plenums and utility skids.','<rect x="6" y="4" width="28" height="32" rx="2"/><path d="M11 11h18M11 18h18M11 25h18"/><circle cx="29" cy="31" r="1"/>'],['Pharmaceuticals','GMP cleanrooms, SS ducting and pressure cascades.','<path d="M14 6h12M16 6v10l-8 16a3 3 0 003 4h18a3 3 0 003-4l-8-16V6"/><path d="M11 26h18"/>'],['Biotechnology','Containment suites, BSL labs and air-tight envelopes.','<path d="M12 4c0 10 16 10 16 20s-16 6-16 12M28 4c0 10-16 10-16 20"/><path d="M14 10h12M14 30h12"/>'],['Electronics and semiconductors','ISO 5 to 7 fabs, assembly and dry rooms.','<rect x="10" y="10" width="20" height="20" rx="2"/><path d="M14 4v6M20 4v6M26 4v6M14 30v6M20 30v6M26 30v6M4 14h6M4 20h6M4 26h6M30 14h6M30 20h6M30 26h6"/>'],['Healthcare','Operating theatres, ICUs and isolation rooms.','<path d="M20 34s-13-8-13-18a7 7 0 0113-4 7 7 0 0113 4c0 10-13 18-13 18z"/><path d="M20 15v9M15.5 19.5h9"/>'],['Food and beverage','Hygienic processing halls and cold rooms.','<path d="M10 4v12a4 4 0 008 0V4M14 4v32M28 4c-4 4-4 12 0 14v18"/>'],['Aerospace and defence','Clean assembly halls and controlled test bays.','<path d="M20 4l3 12 13 6-13 2-3 12-3-12-13-2 13-6z"/>'],['Commercial and hospitality','Offices, malls, hotels and airports.','<path d="M6 36V12l14-8 14 8v24M14 36v-8h12v8M13 17h4M23 17h4M13 23h4M23 23h4"/>']];
$('igrid').innerHTML=IND.map(i=>`<div class="ic"><svg viewBox="0 0 40 40" aria-hidden="true">${i[2]}</svg><h3 style="margin-top:10px">${i[0]}</h3><p>${i[1]}</p></div>`).join('');


}
if(document.getElementById('qForm')){
const msg=()=>`New enquiry from ductline.in\nName: ${$('qN').value}\nCompany: ${$('qC').value}\nPhone: ${$('qP').value}\nEmail: ${$('qE').value}\nInterested in: ${$('qI').value}\nDetails: ${$('qM').value}`;
const sent=t=>{const s=$('qSent');s.textContent=t;s.classList.add('on')};
$('qForm').addEventListener('submit',e=>{e.preventDefault();const u='https://wa.me/919671522222?text='+encodeURIComponent(msg());const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();sent('WhatsApp should open with your enquiry filled in. If it does not, message +91 96715 22222 or email info@ductline.in.')});
$('qMail').addEventListener('click',()=>{if(!$('qN').value||!$('qP').value){$('qForm').reportValidity();return}location.href='mailto:info@ductline.in?subject='+encodeURIComponent('Enquiry: '+$('qI').value)+'&body='+encodeURIComponent(msg());sent('Your email app should open with the enquiry filled in. If not, write to info@ductline.in.')});


try{const q=JSON.parse(sessionStorage.getItem('dlq')||'null');if(q){sessionStorage.removeItem('dlq');if(q.i)$('qI').value=q.i;if(q.m)$('qM').value=q.m}}catch(e){}

}
const KB=[
 {k:['product','make','manufacture','range','offer','what do'],a:'We make rectangular, spiral and flat-oval ducts in GI, aluminium, stainless and black steel; insulated, fire-rated and FRP ducts; fittings and transitions; grilles, diffusers and jet nozzles; volume, motorised, fire and backdraft dampers; attenuators, access doors and VAV boxes; and MEP and pump skids. Cleanline cleanrooms launch in 2027.',go:'products'},
 {k:['frp','fibre','fiber','fume','chemical','acid','scrubber','pp','pvc'],a:'Our FRP range covers round and rectangular FRP duct, dual-laminate PP/FRP and PVC/FRP for strong acids, fire-retardant FRP for labs and semiconductor exhaust, plus matching fittings, hoods and stacks.',go:'products'},
 {k:['insulat','xlpe','nitrile','glass wool','double wall','pir','phenolic','acoustic lin'],a:'We supply duct with XLPE, nitrile or glass wool fixed at the factory, double-wall insulated spiral duct, PIR or phenolic pre-insulated panel duct, and acoustic-lined duct.',go:'products'},
 {k:['fire','smoke','kitchen','intumescent','staircase','pressuris'],a:'Fire-rated duct comes as Type A (fire outside, up to 4 hours) for escape lobbies and stair pressurisation, and Type B (fire inside, up to 3 hours) for kitchen and smoke extract, using intumescent coatings tested to BS 476 Part 24. We also make curtain-type and motorised fire dampers.',go:'products'},
 {k:['diffuser','grille','nozzle','louver','louvre','slot','swirl','terminal','adp'],a:'Our air terminals include linear slot, square, 4-way, round, plaque, swirl and eyeball diffusers, jet nozzles, and linear bar, double louver, return and louver grilles, in aluminium or stainless steel with any RAL finish.',go:'products'},
 {k:['damper','vcd','backdraft','vav','attenuator','silencer','access door'],a:'We make volume control, motorised, backdraft, louvered, multi-leaf, round, inline, pressure relief and fire dampers, plus sound attenuators, acoustic louvres, access doors, VAV boxes and plenums.',go:'products'},
 {k:['skid','pump','sfn','mep skid','chilled water'],a:'We build MEP, utility, pump and chilled-water skids, fabricated and pressure tested in our plant, with SkidIQ monitoring as an option.',go:'products'},
 {k:['video','tour','watch'],a:'Watch our factory tour to see the auto duct line, spiral forming and flanging at our Shamshabad plant.',go:'tour'},
 {k:['thick','gauge','sheet','mm'],a:'Typical low-pressure practice: largest side up to 750 mm → 0.63 mm (24 G); 751–1500 → 0.8 mm (22 G); 1501–2250 → 1.0 mm (20 G); above 2250 → 1.25 mm (18 G). Our lines handle 0.4 to 1.2 mm. Try the estimator for your size.',go:'estimate'},
 {k:['spiral','round','oval','diameter'],a:'Spiral round duct runs from Ø150 to 1000 mm, single or double wall, in lengths up to 3.1 m. Flat oval is pressed from spiral with moulds from 150 to 500 mm in stock.'},
 {k:['cleanroom','clean room','cleanline','panel','pharma','gmp','iso'],a:'Cleanline is our cleanroom line: PUF and rockwool wall and ceiling panels, doors, view windows, pass boxes and HVAC ducting, built for ISO 14644 classes and GMP practice, with sensors built into the panels. It launches in 2027; we are taking project discussions now.',go:'cleanline'},
 {k:['ai','sensor','iot','monitor','connect','smart','dashboard'],a:'Ductline Connect puts sensors in our products and streams them to one dashboard. The AI predicts filter clogging, cleanroom pressure breaches, pump failures and pipe leaks before they happen. Inside our plant, Factory OS already uses AI to auto-tag DWG drawings and plan production.',go:'connect'},
 {k:['price','cost','rate','quote','quotation','estimate','boq'],a:'Prices depend on gauge, material, fittings and quantity. Share your drawing or BOQ and we reply within a working day. For a quick weight and area, use the estimator.',go:'contact'},
 {k:['where','location','address','plant','factory','visit'],a:'Our plant is at Sy. No. 34, Nagaram, Shamshabad, near Bahadurguda village on the Srisailam highway, Hyderabad 501218. Visits by appointment: +91 96715 22222.',go:'facility'},
 {k:['contact','phone','call','email','whatsapp','number'],a:'Sales +91 63090 98310 · Enquiries and WhatsApp +91 96715 22222 · info@ductline.in.',go:'contact'},
 {k:['lead','delivery','time','fast','dispatch'],a:'Lead time depends on quantity and finish. Standard GI ductwork usually moves within days of drawing approval; share your schedule and we will confirm dates with the quote.'},
 {k:['machine','capacity','equipment'],a:'Our floor runs an Auto Duct Line III, spiral tubeformer, oval duct machine, CNC plasma, twin TDF flange former, lockformer, folders and more. The auto line alone can produce up to 1,500 m² a day.',go:'facility'},
 {k:['instagram','social','follow','linkedin','youtube'],a:'Follow us on Instagram at @ductline.manufacturing for the shop floor and site installs.',go:'social'},
 {k:['hello','hi','hey','namaste'],a:'Hello! I can help with duct sizes and gauges, cleanrooms, Ductline Connect, our plant or a quote. What are you working on?'}
];
const chat=$('chat'),fab=$('fab'),msgs=$('msgs');
const add=(t,who)=>{const d=document.createElement('div');d.className='m '+who;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};
const sizeQ=q=>{const m=q.match(/(\d{3,4})\s*[x×*]\s*(\d{3,4})/);if(!m)return null;const W=+m[1],H=+m[2],big=Math.max(W,H);const t=big<=750?'0.63 mm (24 G)':big<=1500?'0.8 mm (22 G)':big<=2250?'1.0 mm (20 G)':'1.25 mm (18 G)';const per=2*(W+H)/1000;return `A ${W} × ${H} mm duct has a ${per.toFixed(2)} m perimeter, so ${per.toFixed(2)} m² of sheet per metre run. Recommended GI thickness: ${t}. Open the estimator for full weight.`};
const answer=q=>{const s=q.toLowerCase();const z=sizeQ(s);if(z)return {a:z,go:'estimate'};let best=null,sc=0;for(const e of KB){const n=e.k.filter(k=>s.includes(k)).length;if(n>sc){sc=n;best=e}}return best||{a:'I am not sure about that one. Our planning team can help: WhatsApp +91 96715 22222 or email info@ductline.in, or use our contact page.',go:'contact'}};
const ask=q=>{if(!q.trim())return;add(q,'u');const t=add('…','b');setTimeout(()=>{const r=answer(q);t.textContent=r.a;if(r.go){const b=document.createElement('button');b.className='btn ghost';b.style.cssText='min-height:36px;margin-top:8px;font-size:13px';b.textContent='Show me';b.onclick=()=>goPage(r.go);t.appendChild(document.createElement('br'));t.appendChild(b)}msgs.scrollTop=msgs.scrollHeight},450)};
window.__askAI=q=>{openC(true);ask(q)};
$('chips').innerHTML=['What do you make?','Gauge for 1200x600?','Cleanrooms','How does the AI work?','Get a quote'].map(c=>`<button type="button">${c}</button>`).join('');
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.textContent)});
const openC=o=>{chat.classList.toggle('open',o);fab.setAttribute('aria-expanded',o);if(o){if(!msgs.children.length)add('Hi, I am Ductline AI. Ask me about duct sizes and gauges, cleanrooms, our AI monitoring or a quote.','b');$('cq').focus()}};
fab.onclick=()=>openC(!chat.classList.contains('open'));$('chatX').onclick=()=>openC(false);
$('cin').addEventListener('submit',e=>{e.preventDefault();const q=$('cq').value;$('cq').value='';ask(q)});

document.querySelectorAll('[data-quote]').forEach(b=>b.addEventListener('click',()=>goQuote(b.dataset.interest||'HVAC ductwork','Product: '+b.dataset.quote+'\nSizes / quantity: ')));
}
