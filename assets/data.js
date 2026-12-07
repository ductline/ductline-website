window.DL=(()=>{
const CLIENTS=[['ctrls','CtrlS Datacenters',3.6],['bharatbiotech','Bharat Biotech',2.1],['campa','Campa · Reliance Consumer Products',1.2],['sobha','Sobha',3.4],['prestige','Prestige Group',.9],['myscape','Myscape',3.4],['jayabheri','Jayabheri',4.4],['honer','Honer Homes',2.8],['ashirvad','Ashirvad Pipes',2.4]];
const S={l:'#eef2f6',m:'#cfd8e1',d:'#9fb0c0',k:'#6b7a8a',b:'#0a6cff',a:'#8fc0ff'};
const sv=x=>`<svg viewBox="0 0 200 150" aria-hidden="true">${x}</svg>`;
const box=(x,y,w,h,dx,dy,f)=>`<polygon points="${x},${y} ${x+w},${y} ${x+w+dx},${y-dy} ${x+dx},${y-dy}" fill="${f?.[0]||S.l}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f?.[1]||S.m}"/><polygon points="${x+w},${y} ${x+w+dx},${y-dy} ${x+w+dx},${y+h-dy} ${x+w},${y+h}" fill="${f?.[2]||S.d}"/>`;
const cyl=(x,y,w,r,f,seams)=>`<rect x="${x}" y="${y-r}" width="${w}" height="${2*r}" fill="${f||S.m}"/><ellipse cx="${x}" cy="${y}" rx="${r*.38}" ry="${r}" fill="${S.d}"/><ellipse cx="${x+w}" cy="${y}" rx="${r*.38}" ry="${r}" fill="${S.l}"/><ellipse cx="${x+w}" cy="${y}" rx="${r*.28}" ry="${r*.8}" fill="${S.k}"/>${seams?Array.from({length:seams},(_,i)=>`<line x1="${x+12+i*(w/seams)}" y1="${y-r}" x2="${x+28+i*(w/seams)}" y2="${y+r}" stroke="${S.d}" stroke-width="1.4"/>`).join(''):''}`;
const frame=(inner)=>`<rect x="40" y="25" width="120" height="100" rx="5" fill="${S.l}"/><rect x="50" y="35" width="100" height="80" rx="2" fill="#ffffff" stroke="${S.d}"/>${inner}`;
const bars=(n,y0,gap,h,x0=54,w=92,f=S.d)=>Array.from({length:n},(_,i)=>`<rect x="${x0}" y="${y0+i*gap}" width="${w}" height="${h}" rx="1.5" fill="${f}"/>`).join('');
const flame=(x,y)=>`<path d="M${x} ${y}c6-8 2-14 0-20c8 4 14 12 10 20c-2 4-8 6-10 0z" fill="#e4572e"/>`;
const ART={
 rect:sv(box(30,62,110,54,32,24)+`<g stroke="${S.k}" stroke-width="1.2"><line x1="85" y1="62" x2="85" y2="116"/></g><path d="M42 92h80" stroke="${S.b}" stroke-width="2"/>`),
 rectbig:sv(box(36,48,96,86,30,24)+`<g stroke="${S.k}" stroke-width="2.2"><rect x="36" y="48" width="96" height="86" fill="none"/></g><g stroke="${S.d}">${[60,72,84,96,108,120].map(y=>`<line x1="36" y1="${y}" x2="132" y2="${y}"/>`).join('')}</g>`),
 flround:sv(cyl(30,78,130,34,S.m,0)+`<rect x="28" y="42" width="6" height="72" rx="2" fill="${S.k}"/><rect x="156" y="42" width="6" height="72" rx="2" fill="${S.k}"/>`),
 elbow:sv(`<path d="M30 100h60a30 30 0 0 0 30-30V20h34v50a64 64 0 0 1-64 64H30z" fill="${S.m}"/><path d="M120 20h34l14-10h-34z" fill="${S.l}"/><path d="M30 100v34" stroke="${S.k}" stroke-width="3"/><path d="M120 20h34" stroke="${S.k}" stroke-width="3"/><path d="M40 117h50a45 45 0 0 0 45-45V30" fill="none" stroke="${S.b}" stroke-width="2"/>`),
 ss:sv(box(30,62,110,54,32,24,['#f6f8fa','#dfe5ea','#b9c4ce'])+`<path d="M44 72l30 30M60 70l36 36" stroke="#fff" stroke-width="5" opacity=".8"/><g stroke="${S.k}"><line x1="30" y1="62" x2="140" y2="62"/></g><text x="100" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">SS 304 / 316</text>`),
 al:sv(box(30,62,110,54,32,24,['#f4f5f7','#e3e6ea','#c7ccd3'])+`<text x="100" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">AA1100 aluminium</text>`),
 ins:sv(box(26,58,116,62,32,24,['#3b4652','#2b3440','#1f262e'])+box(40,70,88,38,24,18)+`<text x="100" y="142" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">GI + factory insulation</text>`),
 dwall:sv(`<rect x="30" y="40" width="120" height="76" fill="${S.m}"/><ellipse cx="150" cy="78" rx="16" ry="38" fill="${S.l}"/><ellipse cx="150" cy="78" rx="12" ry="29" fill="#e7b04a"/><ellipse cx="150" cy="78" rx="9" ry="22" fill="${S.d}"/><ellipse cx="150" cy="78" rx="6" ry="15" fill="${S.k}"/><ellipse cx="30" cy="78" rx="14" ry="38" fill="${S.d}"/>`),
 pir:sv(box(30,60,110,56,32,24,['#e9edf1','#d9dee4','#b8c1ca'])+`<rect x="140" y="38" width="10" height="76" fill="#f3d57a" transform="skewY(-37) translate(0 106)" opacity="0"/><polygon points="140,60 172,36 172,92 140,116" fill="#f3d57a"/><polygon points="146,64 166,49 166,88 146,103" fill="${S.k}"/><text x="94" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">PIR / phenolic core</text>`),
 acl:sv(box(30,62,110,54,32,24)+`<polygon points="140,62 172,38 172,92 140,116" fill="#3b4652"/><polygon points="146,66 166,51 166,88 146,104" fill="${S.k}"/><g fill="${S.a}">${[0,1,2].map(i=>`<circle cx="${153+i*5}" cy="${70+i*8}" r="1.4"/>`).join('')}</g>`),
 fireA:sv(box(30,62,110,54,32,24,['#e9e4dc','#d5cdc1','#b2a898'])+flame(176,128)+`<text x="92" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">Type A · fire outside</text>`),
 fireB:sv(box(30,62,110,54,32,24,['#e9e4dc','#d5cdc1','#b2a898'])+`<polygon points="140,62 172,38 172,92 140,116" fill="#3b2b25"/>`+flame(152,94)+`<text x="92" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">Type B · fire inside</text>`),
 frpround:sv(cyl(30,74,130,34,'#d8d2c4',0)+`<g stroke="#bfb6a3" stroke-width="1" fill="none">${[50,70,90,110,130].map(x=>`<path d="M${x} 40q6 34 0 68"/>`).join('')}</g><text x="96" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">FRP round</text>`),
 frprect:sv(box(30,62,110,54,32,24,['#ebe6da','#d8d2c4','#bfb6a3'])+`<text x="92" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">FRP rectangular</text>`),
 dual:sv(`<rect x="30" y="40" width="120" height="70" fill="#d8d2c4"/><ellipse cx="30" cy="75" rx="13" ry="35" fill="#bfb6a3"/><ellipse cx="150" cy="75" rx="13" ry="35" fill="#ebe6da"/><ellipse cx="150" cy="75" rx="10" ry="28" fill="#f2f2ee"/><ellipse cx="150" cy="75" rx="7" ry="21" fill="${S.k}"/><text x="92" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">PP or PVC liner + FRP</text>`),
 frpfr:sv(cyl(30,74,130,34,'#d6cfc0',0)+flame(150,128)+`<text x="86" y="140" font-size="12" fill="${S.k}" text-anchor="middle" font-family="Archivo,system-ui,sans-serif">Fire-retardant FRP</text>`),
 hood:sv(`<polygon points="40,110 160,110 130,60 70,60" fill="#d8d2c4"/><rect x="88" y="16" width="24" height="44" fill="#ebe6da"/><rect x="34" y="110" width="132" height="10" fill="#bfb6a3"/><g stroke="${S.b}" stroke-width="1.6" fill="none"><path d="M80 104q20-20 20-40"/><path d="M120 104q-20-20-20-40"/></g>`),
 sqdiff:sv(frame([0,1,2,3].map(i=>`<rect x="${58+i*9}" y="${43+i*8}" width="${84-i*18}" height="${64-i*16}" rx="2" fill="none" stroke="${S.d}" stroke-width="3"/>`).join(''))),
 rounddiff:sv(`<circle cx="100" cy="75" r="56" fill="${S.l}"/>`+[46,36,26,16].map(r=>`<circle cx="100" cy="75" r="${r}" fill="none" stroke="${S.d}" stroke-width="4"/>`).join('')+`<circle cx="100" cy="75" r="7" fill="${S.k}"/>`),
 linear:sv(`<rect x="14" y="55" width="172" height="40" rx="4" fill="${S.l}"/>`+[0,1,2].map(i=>`<rect x="22" y="${63+i*9}" width="156" height="5" rx="2" fill="${S.k}"/>`).join('')),
 plaque:sv(frame(`<rect x="66" y="49" width="68" height="52" rx="3" fill="${S.m}"/>`)),
 swirl:sv(`<rect x="40" y="15" width="120" height="120" rx="6" fill="${S.l}"/><circle cx="100" cy="75" r="50" fill="#fff" stroke="${S.d}"/>`+Array.from({length:12},(_,i)=>`<path d="M100 75 m0 -14 q18 -14 34 -22" transform="rotate(${i*30} 100 75)" stroke="${S.k}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')),
 fourway:sv(frame(`<polygon points="54,39 146,39 118,63 82,63" fill="${S.m}"/><polygon points="54,111 146,111 118,87 82,87" fill="${S.m}"/><polygon points="54,39 54,111 82,87 82,63" fill="${S.d}"/><polygon points="146,39 146,111 118,87 118,63" fill="${S.d}"/>`)),
 eyeball:sv(`<circle cx="100" cy="75" r="54" fill="${S.l}"/><circle cx="100" cy="75" r="38" fill="${S.d}"/><circle cx="106" cy="70" r="24" fill="${S.m}"/><circle cx="110" cy="67" r="12" fill="${S.k}"/>`),
 jet:sv(`<rect x="20" y="40" width="40" height="70" rx="4" fill="${S.l}"/><polygon points="60,52 130,62 130,88 60,98" fill="${S.m}"/><ellipse cx="130" cy="75" rx="6" ry="13" fill="${S.k}"/><g stroke="${S.b}" stroke-width="1.6" stroke-dasharray="6 5"><line x1="140" y1="68" x2="190" y2="64"/><line x1="140" y1="75" x2="194" y2="75"/><line x1="140" y1="82" x2="190" y2="86"/></g>`),
 bargrille:sv(`<rect x="20" y="45" width="160" height="60" rx="4" fill="${S.l}"/>`+Array.from({length:16},(_,i)=>`<rect x="${30+i*9.4}" y="53" width="4" height="44" fill="${S.k}"/>`).join('')),
 dlgrille:sv(frame(bars(7,40,10.5,4)+Array.from({length:9},(_,i)=>`<rect x="${56+i*11}" y="37" width="3" height="76" fill="${S.k}" opacity=".7"/>`).join(''))),
 returng:sv(frame(Array.from({length:8},(_,i)=>`<line x1="${56+i*12.5}" y1="35" x2="${56+i*12.5}" y2="115" stroke="${S.d}" stroke-width="2"/>`).join('')+Array.from({length:6},(_,i)=>`<line x1="50" y1="${43+i*13}" x2="150" y2="${43+i*13}" stroke="${S.d}" stroke-width="2"/>`).join(''))),
 louverg:sv(frame(Array.from({length:6},(_,i)=>`<polygon points="52,${40+i*13} 148,${40+i*13} 148,${47+i*13} 52,${51+i*13}" fill="${S.k}"/>`).join(''))),
 mfire:sv(frame(`<rect x="50" y="35" width="100" height="22" fill="${S.d}"/>`+bars(4,37,5,3,50,100,S.k)+`<line x1="100" y1="57" x2="100" y2="72" stroke="${S.k}" stroke-width="2"/><circle cx="100" cy="74" r="3" fill="#e4572e"/>`)+`<rect x="160" y="56" width="26" height="38" rx="3" fill="${S.k}"/><circle cx="173" cy="68" r="4" fill="${S.b}"/>`),
 vcd:null,
 mdamper:sv(frame(bars(5,42,15,8,50,100,S.m))+`<rect x="160" y="56" width="26" height="38" rx="3" fill="${S.k}"/><circle cx="173" cy="68" r="4" fill="${S.b}"/><line x1="150" y1="75" x2="160" y2="75" stroke="${S.k}" stroke-width="3"/>`),
 backdraft:sv(frame(Array.from({length:5},(_,i)=>`<polygon points="50,${38+i*16} 150,${38+i*16} 146,${50+i*16} 54,${52+i*16}" fill="${S.m}" stroke="${S.d}"/>`).join(''))),
 louvdamper:sv(frame(Array.from({length:6},(_,i)=>`<rect x="50" y="${38+i*13}" width="100" height="6" fill="${S.d}" transform="rotate(-8 100 ${41+i*13})"/>`).join(''))),
 multileaf:sv(`<rect x="15" y="18" width="170" height="114" rx="4" fill="${S.l}"/><rect x="24" y="27" width="152" height="96" fill="#fff" stroke="${S.d}"/>`+bars(8,31,11.5,7,24,152,S.m)+`<line x1="100" y1="27" x2="100" y2="123" stroke="${S.k}" stroke-width="3"/>`),
 roundd:sv(cyl(30,75,120,36,S.m,0)+`<ellipse cx="90" cy="75" rx="8" ry="34" fill="${S.k}" opacity=".6"/><line x1="90" y1="30" x2="90" y2="18" stroke="${S.k}" stroke-width="3"/><rect x="78" y="10" width="26" height="9" rx="3" fill="${S.b}"/>`),
 inline:sv(box(30,64,110,50,30,22)+`<g stroke="${S.k}" stroke-width="1.5">${[74,84,94,104].map(y=>`<line x1="40" y1="${y}" x2="130" y2="${y}"/>`).join('')}</g><path d="M86 42v-10" stroke="${S.k}" stroke-width="3"/><path d="M76 30a14 14 0 0 1 22 0" fill="none" stroke="${S.k}" stroke-width="2"/><rect x="84" y="20" width="22" height="7" rx="3" fill="${S.b}"/>`),
 curtain:sv(frame(`<rect x="50" y="35" width="100" height="26" fill="${S.d}"/>`+Array.from({length:5},(_,i)=>`<path d="M52 ${38+i*5}h96" stroke="${S.k}" stroke-width="2"/>`).join('')+`<path d="M60 61l-4 10M140 61l4 10" stroke="${S.k}" stroke-width="2"/><circle cx="100" cy="66" r="3.5" fill="#e4572e"/>`)),
 relief:sv(frame(Array.from({length:4},(_,i)=>`<polygon points="50,${38+i*20} 150,${38+i*20} 146,${54+i*20} 54,${56+i*20}" fill="${S.m}" stroke="${S.d}"/>`).join(''))+`<path d="M170 75h20M180 65v20" stroke="${S.b}" stroke-width="3"/>`),
 atten:sv(box(26,56,120,64,30,22)+`<polygon points="146,56 176,34 176,98 146,120" fill="#3b4652"/>`+[0,1,2].map(i=>`<polygon points="${151+i*8},${57-i*6} ${155+i*8},${54-i*6} ${155+i*8},${110-i*6} ${151+i*8},${113-i*6}" fill="${S.l}"/>`).join('')),
 aclouvre:sv(`<rect x="30" y="20" width="140" height="110" rx="4" fill="${S.l}"/>`+Array.from({length:7},(_,i)=>`<path d="M38 ${30+i*14} h124 l-10 10 h-104z" fill="${S.d}"/>`).join('')),
 access:sv(`<rect x="30" y="20" width="140" height="110" fill="${S.m}"/><rect x="58" y="40" width="84" height="70" rx="4" fill="${S.l}" stroke="${S.k}" stroke-width="2"/>`+[[66,48],[134,48],[66,102],[134,102]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${S.k}"/>`).join('')+`<rect x="90" y="70" width="20" height="8" rx="3" fill="${S.b}"/>`),
 vav:sv(box(56,60,96,52,26,20)+`<ellipse cx="56" cy="86" rx="10" ry="22" fill="${S.d}"/><rect x="16" y="64" width="40" height="44" fill="${S.m}"/><ellipse cx="16" cy="86" rx="10" ry="22" fill="${S.l}"/><rect x="92" y="22" width="30" height="20" rx="3" fill="${S.k}"/><circle cx="107" cy="32" r="4" fill="${S.b}"/>`),
 plenum:sv(box(40,56,110,54,30,22)+[60,95,130].map(x=>`<ellipse cx="${x}" cy="118" rx="12" ry="5" fill="${S.k}"/><rect x="${x-12}" y="110" width="24" height="8" fill="${S.d}"/>`).join('')),
 adp:`<svg viewBox="0 0 200 150" aria-hidden="true"><rect x="40" y="25" width="120" height="100" rx="6" fill="#e9eef3"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="52" y="${37+i*12}" width="96" height="6" rx="3" fill="#9fb0c0"/>`).join('')}<circle cx="150" cy="35" r="7" fill="#0a6cff"/></svg>`,
 skid:`<svg viewBox="0 0 200 150" aria-hidden="true"><rect x="20" y="112" width="160" height="10" fill="#7b8794"/><g fill="#0a6cff">${[0,1,2,3].map(i=>`<rect x="${30+i*38}" y="78" width="28" height="34" rx="4"/>`).join('')}</g><rect x="22" y="50" width="156" height="9" rx="4" fill="#c5cfd9"/><g fill="#c5cfd9">${[0,1,2,3].map(i=>`<rect x="${41+i*38}" y="58" width="6" height="22"/>`).join('')}</g><g fill="#ffcf6e">${[0,1,2,3].map(i=>`<circle cx="${44+i*38}" cy="70" r="3"/>`).join('')}</g></svg>`,
 pipe:`<svg viewBox="0 0 200 150" aria-hidden="true"><rect x="10" y="55" width="150" height="44" fill="#2b3440"/><ellipse cx="160" cy="77" rx="16" ry="22" fill="#3b4652"/><ellipse cx="160" cy="77" rx="12" ry="17" fill="#e7b04a"/><ellipse cx="160" cy="77" rx="6" ry="9" fill="#c5cfd9"/><ellipse cx="160" cy="77" rx="3.5" ry="6" fill="#1a1f26"/><line x1="10" y1="68" x2="150" y2="68" stroke="#ff6b6b" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="10" y1="86" x2="150" y2="86" stroke="#8fc0ff" stroke-width="1.2"/></svg>`
};


const CATS={duct:'Ductwork',ins:'Insulated & fire-rated',frp:'FRP ducts',term:'Air terminals',damp:'Dampers',acc:'Acoustics & accessories',skid:'Skids & pipes'};
const BASE={
 duct:['GI, aluminium, stainless steel or black steel','TDF, slip-on, angle-flange and C & S cleat joints','Pressure classes ½″ to 10″ w.g. (125–2,500 Pa) to SMACNA','Gauge picked from SMACNA and IS tables; factory insulation on request'],
 ins:['Built on our GI, SS or aluminium duct','Factory-applied insulation or fire protection, ready to hang','Thermal, acoustic and condensation control','Tested build-ups and data sheets with each submittal'],
 frp:['Glass-fibre reinforced polyester or vinyl ester resin','Hand lay-up or filament wound, round or rectangular','For acid, alkali and solvent fume exhaust','Flanged joints with chemical-resistant gaskets'],
 term:['Extruded aluminium; stainless steel for hygienic areas','White powder coat, custom RAL or anodised finish','Opposed-blade volume control damper behind the face','Concealed, screw or spring-clip fixing'],
 damp:['GI or extruded aluminium frame','Opposed, parallel or single blade','Hand quadrant, gear drive or actuator (on/off or modulating)','Blade-edge and jamb seals for low-leakage duty'],
 acc:['GI, stainless steel or aluminium casings','Made to suit our ductwork sizes and joints','Performance data on request','Ships with matching flanges'],
 skid:['Designed, fabricated and tested in-house','Fabricated, coated and pressure tested before dispatch','Sensor-ready for SkidIQ and PipeGuard monitoring','Installation and commissioning support']
};
const P=[
 ['duct','Rectangular GI duct','Factory-made GI duct off our auto duct line, with TDF or angle-flange joints.',{img:'p-rect.jpg'},['Up to 1,550 mm wide from coil, 0.5–1.2 mm','Beaded every 300 mm against drumming']],
 ['duct','Spiral round duct','Lock-seam spiral duct for exposed and high-velocity runs.',{img:'p-spiral-set.jpg'},['Ø150 to 1,000 mm, lengths to 3.1 m','Single or double wall']],
 ['duct','Flat oval duct','Spiral duct pressed flat-oval where ceiling depth is tight.',{img:'p-flatoval.jpg'},['Moulds from 150 to 500 mm in stock']],
 ['duct','Flanged round duct','Round duct with flanged ends for fast, bolt-up site joints.',{a:'flround'},[]],
 ['duct','Duct elbows and fittings','Pressed and gored elbows, shoes, take-offs and reducers in matching gauges.',{a:'elbow'},['Made to your DWG or BOQ']],
 ['duct','Large rectangular duct','Heavy-gauge duct for AHU mains, risers and plant rooms.',{a:'rectbig'},['Up to 1.25 mm, angle-iron framed where needed']],
 ['duct','Square-to-round transition','Transitions and adaptors made to drawing for clean airflow.',{img:'p-r2s.jpg'},[]],
 ['duct','Stainless steel duct','Grade 304 or 316 duct with fully welded seams for pharma, labs and kitchens.',{a:'ss'},['Fully welded longitudinal and transverse joints','Polished or 2B finish']],
 ['duct','Aluminium duct','Light, corrosion-resistant AA1100 duct for humid and coastal sites.',{a:'al'},['Hemmed S and drive C cleats, or flanged']],
 ['duct','Black steel and MS flange duct','Welded mild-steel duct for kitchen exhaust, smoke and industrial extract.',{img:'p-msflange.jpg'},['Air- and water-tight welded construction','Angle-flanged joints']],
 ['ins','Factory-insulated duct','Duct supplied with XLPE, nitrile rubber or glass wool already fixed, cutting site work.',{a:'ins'},['XLPE, NBR or glass wool, 9–50 mm','Aluminium foil or cladding finish']],
 ['ins','Double-wall insulated spiral duct','Spiral duct with an inner skin, insulation and outer skin in one piece.',{a:'dwall'},['Solid or perforated inner skin','25 or 50 mm insulation']],
 ['ins','Pre-insulated panel duct','Lightweight PIR or phenolic panel duct with aluminium facings.',{a:'pir'},['20–30 mm panels','Low leakage, low weight']],
 ['ins','Acoustic-lined duct','Duct lined inside with acoustic insulation to quieten fan and air noise.',{a:'acl'},['Perforated facing or film-faced liner']],
 ['ins','Fire-rated duct, Type A','Smoke-control and pressurisation duct protected against a fire outside the duct.',{a:'fireA'},['Up to 4 hours stability, integrity and insulation','Intumescent coating, gaskets and sealant','Tested to BS 476 Part 24 (ISO 6944)','Escape lobbies and staircase pressurisation']],
 ['ins','Fire-rated duct, Type B','Kitchen and smoke-extract duct that contains a fire inside it.',{a:'fireB'},['Up to 3 hours stability and integrity, 2 hours insulation','Intumescent-coated single skin, any section','Kitchen extract and smoke extract']],
 ['frp','FRP round duct','Corrosion-proof round duct for chemical fume and scrubber lines.',{a:'frpround'},['Ø100 to 2,000 mm','Filament wound or hand lay-up']],
 ['frp','FRP rectangular duct','Rectangular FRP duct with stiffeners for large fume-exhaust mains.',{a:'frprect'},['Ribbed or sandwich construction']],
 ['frp','Dual-laminate PP/FRP and PVC/FRP duct','A PP or PVC liner for chemical resistance, wrapped in FRP for strength.',{a:'dual'},['For strong acids and chlorinated fumes']],
 ['frp','Fire-retardant FRP duct','FRP with fire-retardant resin for labs and semiconductor exhaust.',{a:'frpfr'},['Low flame spread resin systems']],
 ['frp','FRP fittings, hoods and stacks','Elbows, tees, reducers, fume hoods and exhaust stacks in matching FRP.',{a:'hood'},[]],
 ['term','Linear slot diffuser','Continuous linear slots for offices and retail ceilings.',{a:'linear'},['1 to 4 slots, continuous runs']],
 ['term','Square ceiling diffuser','Multi-cone square diffuser for false ceilings.',{a:'sqdiff'},[]],
 ['term','4-way diffuser','Four-way throw for even room coverage.',{a:'fourway'},[]],
 ['term','Round diffuser','Round multi-cone diffuser for exposed and spiral duct.',{a:'rounddiff'},[]],
 ['term','Plaque diffuser','Architectural plaque face for clean ceilings.',{a:'plaque'},[]],
 ['term','Swirl diffuser','High-induction swirl diffuser for tall spaces and atria.',{a:'swirl'},[]],
 ['term','Jet nozzle and cone diffuser','Long-throw nozzles for halls, metro stations and atria.',{a:'jet'},['Adjustable throw angle']],
 ['term','Eyeball diffuser','Adjustable eyeball for spot cooling.',{a:'eyeball'},[]],
 ['term','Linear bar grille','Linear bar grille for supply or return.',{a:'bargrille'},[]],
 ['term','Double louver grille','Adjustable double-deflection supply grille.',{a:'dlgrille'},[]],
 ['term','Return grille','Return air grille with a filter frame option.',{a:'returng'},[]],
 ['term','Louver grille','Fixed-blade louver for exhaust and return.',{a:'louverg'},[]],
 ['damp','Motorised fire damper','Fire damper with a motorised actuator for life-safety systems.',{a:'mfire'},['Spring-return actuator with end switches']],
 ['damp','Curtain-type fire damper','Folding-curtain damper that closes on a fusible link, blades clear of the airstream.',{a:'curtain'},['UL 555 tested, 1½ hour, static systems','100% free area','Single or multi-section; round option']],
 ['damp','Volume control damper','Opposed-blade VCD for balancing.',{img:'p-vcd.jpg'},['Round, oval and rectangular']],
 ['damp','Motorised damper','Actuated damper for BMS control.',{a:'mdamper'},['Belimo or Siemens actuators']],
 ['damp','Backdraft damper','Gravity backdraft damper that stops reverse flow.',{a:'backdraft'},[]],
 ['damp','Louvered damper','Multi-blade louvered damper.',{a:'louvdamper'},[]],
 ['damp','Multi-leaf damper','Multi-leaf damper for large openings.',{a:'multileaf'},[]],
 ['damp','Round damper','Butterfly damper for round duct.',{a:'roundd'},[]],
 ['damp','Inline damper','Rectangular inline damper with hand quadrant.',{a:'inline'},[]],
 ['damp','Pressure relief damper','Counter-balanced blades that relieve over-pressure in rooms and shafts.',{a:'relief'},['Adjustable opening pressure']],
 ['acc','Sound attenuators','Rectangular and circular silencers, including bends and crosstalk units.',{a:'atten'},['Class A, B and C splitter layouts','Film-lined option for kitchens and cleanrooms','Fire-rated casings available']],
 ['acc','Acoustic louvres','Single and double-bank acoustic louvres for plant-room openings.',{a:'aclouvre'},['150 and 300 mm deep banks']],
 ['acc','Duct access doors','Double-skin insulated access doors, standard or fire-rated.',{a:'access'},['Camlock or hinged','25 or 50 mm insulation','Built to SMACNA']],
 ['acc','VAV boxes','Pressure-independent and bypass VAV terminals for zoned comfort.',{a:'vav'},['75 to 3,000 CFM','Lined casing for low noise']],
 ['acc','Plenum boxes','Diffuser and grille plenums with spigots and balancing dampers.',{a:'plenum'},[]],
 ['acc','Air distribution package','Grilles, diffusers and dampers supplied with our duct on one order.',{a:'adp',dark:1},['SmartFlow sensing option']],
 ['skid','MEP and utility skids','Pump, MEP and utility skids for data centres and pharma plants.',{a:'skid',dark:1},['MEP skids, then SFN skids','SkidIQ vibration and flow monitoring']],
 ['skid','Pump and chilled-water skids','Pre-piped pump sets on a common base, ready to connect on site.',{a:'skid',dark:1},['Duty and standby pumps, VFD ready']],
 ['skid','Pre-insulated pipes','PUF-insulated chilled-water and district-cooling pipes with leak detection.',{a:'pipe',dark:1,soon:1},['Coming with our Bharat Future City plant','PipeGuard leak detection']]
];

const SLUG={duct:'hvac-ductwork',ins:'insulated-fire-rated-ducts',frp:'frp-ducts',term:'grilles-diffusers',damp:'dampers',acc:'acoustics-accessories',skid:'skids-pipes'};
const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
return {CLIENTS,ART,CATS,BASE,P,SLUG,slug};})();
