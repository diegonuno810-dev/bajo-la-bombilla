// Escenas propias de «El hostal · Parte 1». Usan los componentes del motor (motor/plantilla.html).
const S={
 ext_hostal(p,t){const f=flick(t,3);return `<rect width="${W}" height="${H}" fill="url(#sky)"/>${snow(t,60,1,60,3,.5,30)}
  <path d="M-50 1100 L220 760 L380 900 L560 680 L760 920 L900 800 L1130 1100Z" fill="#0f131a"/><path d="M220 760 L270 820 L240 815 L200 790Z M560 680 L610 740 L570 735 L530 720Z" fill="#c8ccd4" opacity=".35"/>
  <path d="M-50 1180 L300 980 L620 1120 L860 1000 L1130 1160 L1130 1300 L-50 1300Z" fill="#141820"/>
  <rect x="-20" y="1330" width="${W+40}" height="620" fill="url(#snowG)"/>
  <g transform="translate(540 1360)">
   <path d="M-360 0 L-360 -430 L360 -430 L360 0Z" fill="#3b2a1e"/><path d="M0 -430 L360 -430 L360 0 L0 0Z" fill="#000" opacity=".2"/>
   <path d="M-420 -420 L0 -720 L420 -420Z" fill="#1a120c"/><path d="M-420 -420 L0 -720 L420 -420 L390 -405 L0 -690 L-390 -405Z" fill="#cfd4dc" opacity=".85"/>
   <circle cx="0" cy="-560" r="44" fill="#120c08" stroke="#5b4632" stroke-width="10"/><circle cx="0" cy="-560" r="34" fill="${C.redD}" opacity="${.35+.25*Math.sin(t*1.5)}"/>
   ${[-240,0,240].map(x=>`<rect x="${x-60}" y="-380" width="120" height="140" fill="#0c0a09" stroke="#5b4632" stroke-width="10"/>`).join('')}
   ${[-240,240].map(x=>`<rect x="${x-60}" y="-190" width="120" height="140" fill="${x<0?'#0c0a09':C.amber}" opacity="${x<0?1:.85*f}" stroke="#5b4632" stroke-width="10"/>`).join('')}
   <circle cx="240" cy="-120" r="${260*f}" fill="url(#gA2)"/>
   <rect x="-70" y="-200" width="140" height="200" fill="#1a120c" stroke="#5b4632" stroke-width="10"/><rect x="-50" y="-180" width="100" height="70" fill="${C.amber}" opacity="${.6*f}"/>
   <rect x="-170" y="-290" width="340" height="70" rx="8" fill="#120c08"/><text x="0" y="-238" text-anchor="middle" font-family="Bebas Neue" font-size="62" letter-spacing="12" fill="${C.amberH}" opacity="${f}">HOSTAL</text>
   <circle cx="0" cy="-255" r="${200*f}" fill="url(#gA2)" opacity=".7"/>
   <rect x="-380" y="-8" width="760" height="30" fill="#cfd4dc" opacity=".7"/></g>
  <path d="M540 1380 L380 1960 L700 1960Z" fill="#d6dbe3" opacity=".08"/>
  ${snow(t,90,7,220,6,.85,90)}`},
 owner_keys(p,t){const k=easeOut((p-.25)/.5);return `${lobbyWall()}${bulb(540,520,t,600)}
  <rect x="120" y="700" width="260" height="320" fill="#3d2a1c" stroke="#5b4632" stroke-width="8"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${170+c*80}" cy="${760+r*100}" r="8" fill="${C.amber}"/>`).join('')).join('')}
  ${owner(560,1000,1.35,{blink:(t%3.7)<.12})}${counter(1420)}
  <g transform="translate(${lerp(660,520,k)} ${lerp(1430,1470,k)})"><circle r="38" fill="none" stroke="#c9ccd2" stroke-width="9"/>
   <path d="M20 30 l60 120 l20 -8 l-8 -20 l18 -8 l-8 -18 l16 -8 l-30 -70z" fill="url(#brass)"/><rect x="-80" y="20" width="60" height="90" rx="10" fill="${C.amber}" transform="rotate(14)"/><text x="-62" y="88" font-family="Bebas Neue" font-size="48" fill="${C.ink}" transform="rotate(14)">R</text></g>`},
 owner_close(p,t,sh){return `${lobbyWall()}<circle cx="540" cy="600" r="800" fill="url(#gA2)" opacity=".6"/>
  ${owner(540,1080,2.15,{mouth:speakingAt(sh,t)?.5+.5*Math.abs(Math.sin(t*17)):0,blink:(t%4.1)<.12})}`},
 key_rack(p,t){let s=`${lobbyWall()}<circle cx="540" cy="1000" r="700" fill="url(#gA2)" opacity=".6"/>
  <rect x="140" y="560" width="800" height="1000" rx="20" fill="#4a3322" stroke="#7a5a3c" stroke-width="14"/><rect x="170" y="590" width="740" height="940" fill="#3a271a"/>`;
  for(let i=0;i<9;i++){const r=Math.floor(i/3),c=i%3,x=290+c*250,y=700+r*290,sw=Math.sin(t*1.6+i)*4;
   s+=`<circle cx="${x}" cy="${y}" r="13" fill="url(#brass)"/>`;
   if(i<8) s+=`<g transform="translate(${x} ${y}) rotate(${sw})"><circle cy="36" r="24" fill="none" stroke="#c9ccd2" stroke-width="7"/><path d="M-10 58 h20 v80 h18 v16 h-18 v12 h12 v14 h-32z" fill="url(#brass)"/>
    <rect x="-46" y="110" width="92" height="120" rx="12" fill="${C.amber}" transform="rotate(8)"/><text x="6" y="200" text-anchor="middle" font-family="Bebas Neue" font-size="78" fill="${C.ink}" transform="rotate(8)">${i+1}</text></g>`;
   else s+=`<text x="${x}" y="${y+170}" text-anchor="middle" font-family="Bebas Neue" font-size="120" fill="#2a1c13">9</text><g stroke="#6e5034" stroke-width="7" stroke-linecap="round"><path d="M${x-60} ${y+80} l120 120"/><path d="M${x-40} ${y+70} l110 110"/><path d="M${x+60} ${y+80} l-120 120"/></g>`;}
  return s},
 snow_road(p,t){const b=Math.floor(t*2.5)%2;return `<rect width="${W}" height="${H}" fill="url(#sky)"/>${snow(t,70,2,80,3,.5,120)}
  <path d="M-50 1020 L300 840 L560 930 L820 820 L1130 1020Z" fill="#0f131a"/>
  <rect x="-20" y="1000" width="${W+40}" height="960" fill="url(#snowG)"/>
  <path d="M470 1000 L610 1000 L1100 1960 L-20 1960Z" fill="#1d2027"/><path d="M535 1010 L545 1010 L570 1100 L510 1100Z M500 1200 L580 1200 L610 1340 L470 1340Z M440 1480 L640 1480 L690 1700 L390 1700Z" fill="#c9ccd2" opacity=".35"/>
  <circle cx="540" cy="1300" r="420" fill="url(#gA2)" opacity="${b?.6:.25}"/>
  <g transform="translate(540 1320)"><rect x="-380" y="-30" width="760" height="70" fill="${C.bone}"/>${[...Array(8)].map((_,i)=>`<path d="M${-380+i*95} -30 h48 l-40 70 h-48z" fill="${C.red}"/>`).join('')}
   <rect x="-330" y="40" width="22" height="200" fill="#5a5f68"/><rect x="308" y="40" width="22" height="200" fill="#5a5f68"/>
   <rect x="-260" y="-250" width="520" height="160" rx="10" fill="${C.amber}"/><rect x="-245" y="-235" width="490" height="130" rx="6" fill="none" stroke="${C.ink}" stroke-width="6"/>
   <text x="0" y="-150" text-anchor="middle" font-family="Bebas Neue" font-size="84" fill="${C.ink}">CARRETERA CORTADA</text><rect x="-12" y="-90" width="24" height="60" fill="#5a5f68"/>
   <circle cx="-340" cy="-60" r="26" fill="${b?C.amberH:'#6b4513'}"/>${b?`<circle cx="-340" cy="-60" r="110" fill="url(#gA)"/>`:''}
   <path d="M-380 -30 h760 l-20 -14 h-720z" fill="#eef2f7" opacity=".85"/></g>
  ${snow(t,110,9,300,7,.9,260)}`},
 phone_nosignal(p,t){return `<rect width="${W}" height="${H}" fill="#120d0a"/><circle cx="540" cy="1100" r="650" fill="url(#gB)"/>
  <g transform="translate(540 1150) rotate(-4)"><path d="M-330 520 L-260 160 Q-250 100 -200 110 L-200 640Z" fill="${C.skin}"/>
   <rect x="-260" y="-470" width="520" height="1000" rx="70" fill="#0a0807" stroke="#3a2a1d" stroke-width="10"/><rect x="-235" y="-445" width="470" height="950" rx="54" fill="#141a24"/>
   <rect x="-60" y="-430" width="120" height="30" rx="15" fill="#000"/>
   <g transform="translate(-200 -370)" fill="#5a6475"><rect y="30" width="14" height="14" rx="3"/><rect x="22" y="20" width="14" height="24" rx="3" opacity=".5"/><rect x="44" y="10" width="14" height="34" rx="3" opacity=".5"/><rect x="66" width="14" height="44" rx="3" opacity=".5"/></g>
   <path d="M-100 -370 l26 26 M-74 -370 l-26 26" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>
   <text x="0" y="-180" text-anchor="middle" font-family="Inter" font-weight="800" font-size="150" fill="${C.bone}">23:41</text>
   <text x="0" y="-120" text-anchor="middle" font-family="Inter" font-weight="600" font-size="34" fill="#8a94a6">martes, 17 de noviembre</text>
   <rect x="-190" y="-40" width="380" height="110" rx="24" fill="#e9dcc4" opacity=".92"/><text x="0" y="28" text-anchor="middle" font-family="Inter" font-weight="800" font-size="44" fill="${C.redD}">Sin servicio</text>
   <path d="M-330 520 L-330 380 Q-300 330 -250 350 L-240 640Z" fill="${C.skinD}"/>
   <path d="M330 300 q-60 -40 -100 0 l0 60 q40 20 100 10z M330 420 q-60 -30 -100 0 l0 50 q40 20 100 10z" fill="${C.skin}"/></g>`},
 landline(p,t){return landline(t,0)},
 rules(p,t){const it=i=>clamp((p-.45-i*.12)/.08);return `<rect width="${W}" height="${H}" fill="#3d2a1c"/><rect width="${W}" height="${H}" fill="url(#woodTop)" opacity=".5"/>
  <circle cx="540" cy="900" r="800" fill="url(#gA2)" opacity=".7"/>
  <g transform="rotate(2.5 540 1150)"><rect x="150" y="620" width="780" height="1060" fill="#000" opacity=".35" transform="translate(14 18)"/><rect x="150" y="620" width="780" height="1060" fill="url(#paper)"/>
  <rect x="440" y="580" width="200" height="80" fill="#e8dcc0" opacity=".75"/>
  <text x="540" y="790" text-anchor="middle" font-family="Bebas Neue" font-size="150" fill="#1a120c">NORMAS</text><line x1="260" y1="830" x2="820" y2="830" stroke="#1a120c" stroke-width="6"/>
  <g font-family="Bebas Neue" font-size="72" fill="#1a120c">
   <text x="220" y="980" opacity="${it(0)}">1. A LAS 3:00, APAGA LA LUZ</text>
   <text x="220" y="1160" opacity="${it(1)}">2. NO ABRAS A NADIE</text><text x="270" y="1235" opacity="${it(1)}">SIN LLAVE</text>
   <text x="220" y="1415" opacity="${it(2)}">3. SI SUENA EL TIMBRE</text><text x="270" y="1490" opacity="${it(2)}" fill="${C.redD}">NO CONTESTES</text></g>
  <path d="M800 1560 l-60 -10 l30 40 z" fill="${C.redD}" opacity=".0"/></g>`},
 lobby_lamp(p,t){const off=p>.8?1:0, f=off?0:flick(t,4);return `${lobbyWall()}
  <g transform="translate(540 760)"><circle r="150" fill="${C.bone}" stroke="#4a3322" stroke-width="16"/>${[...Array(12)].map((_,i)=>`<rect x="-4" y="-136" width="8" height="${i%3?14:28}" fill="#1a120c" transform="rotate(${i*30})"/>`).join('')}
   <rect x="-6" y="-110" width="12" height="110" fill="#1a120c"/><rect x="-5" y="-5" width="10" height="80" fill="#1a120c" transform="rotate(90)"/><circle r="12" fill="${C.redD}"/></g>
  <circle cx="300" cy="1140" r="${520*f}" fill="url(#gA2)" opacity="${f}"/>
  <path d="M220 1000 L380 1000 L420 1140 L180 1140Z" fill="${off?'#3a2a1d':C.amber}" opacity="${off?1:.95}"/><rect x="292" y="1140" width="16" height="250" fill="#2a1c13"/>
  <rect x="140" y="1390" width="320" height="30" fill="#5b4632"/><rect x="160" y="1420" width="20" height="200" fill="#3d2a1c"/><rect x="420" y="1420" width="20" height="200" fill="#3d2a1c"/>
  <path d="M560 1300 q0 -80 80 -80 h300 q80 0 80 80 v240 h-460z" fill="#4a1712"/><rect x="520" y="1380" width="540" height="160" rx="30" fill="#5e2018"/>
  <rect x="-20" y="1600" width="${W+40}" height="400" fill="url(#carpet)"/><rect x="-20" y="1600" width="${W+40}" height="400" fill="#000" opacity=".4"/>
  <rect width="${W}" height="${H}" fill="#000" opacity="${off*.72}"/>`},
 front_door(p,t){return `${lobbyWall()}<rect x="160" y="520" width="760" height="1300" fill="#2a1c13"/>
  <g><rect x="200" y="560" width="680" height="1260" fill="#5b4632"/><line x1="540" y1="560" x2="540" y2="1820" stroke="#2a1c13" stroke-width="10"/>
   <rect x="250" y="620" width="240" height="560" fill="#0e1520"/><rect x="590" y="620" width="240" height="560" fill="#0e1520"/>
   <g clip-path="url(#none)">${snow(t,40,5,200,5,.8,120).replace(/cx="([\d.]+)"/g,(m,x)=>`cx="${250+(+x%580)}"`).replace(/cy="([\d.-]+)"/g,(m,y)=>`cy="${620+(((+y%560)+560)%560)}"`)}</g>
   <rect x="250" y="620" width="240" height="560" fill="none" stroke="#3d2a1c" stroke-width="14"/><rect x="590" y="620" width="240" height="560" fill="none" stroke="#3d2a1c" stroke-width="14"/>
   <rect x="250" y="1260" width="240" height="480" fill="none" stroke="#4a3322" stroke-width="10"/><rect x="590" y="1260" width="240" height="480" fill="none" stroke="#4a3322" stroke-width="10"/>
   <circle cx="610" cy="1260" r="160" fill="url(#gA)" opacity=".55"/><rect x="580" y="1200" width="60" height="140" rx="12" fill="url(#brass)"/><circle cx="610" cy="1250" r="13" fill="#140c06"/><path d="M604 1256 h12 l6 40 h-24z" fill="#140c06"/>
   <rect x="440" y="1240" width="80" height="22" rx="8" fill="url(#brass)"/></g>
  <rect x="-20" y="1820" width="${W+40}" height="140" fill="url(#carpet)"/>`},
 bell(p,t){return `<rect width="${W}" height="${H}" fill="#2a1c13"/>${lobbyWall().replace(/<rect y="1180"[\s\S]*$/,'')}<rect width="${W}" height="1000" fill="#000" opacity=".35"/>
  <rect y="1000" width="${W}" height="920" fill="url(#woodTop)"/><rect y="985" width="${W}" height="20" fill="#7a5a3c"/>${bulb(540,560,t,560)}
  ${brassBell(540,1400,2.1)}`},
 bell_dark(p,t){return S.bell(p,t)+`<rect width="${W}" height="${H}" fill="#000" opacity=".45"/><rect width="${W}" height="${H}" fill="url(#gR)" opacity=".25"/>`},
 bell_ding(p,t,sh,lt){return `<rect width="${W}" height="${H}" fill="#2a1c13"/>${lobbyWall().replace(/<rect y="1180"[\s\S]*$/,'')}<rect width="${W}" height="1000" fill="#000" opacity=".35"/>
  <rect y="1000" width="${W}" height="920" fill="url(#woodTop)"/><rect y="985" width="${W}" height="20" fill="#7a5a3c"/>${bulb(540,560,t,560)}
  ${brassBell(540,1400,2.1,lt<.25?1:0)}${rings(540,1060,lt/1.1)}`},
 ledger(p,t){return ledger({},t)},
 ledger_line9(p,t){return ledger({line9:(p-.15)/.4},t)},
 ledger_name(p,t){return ledger({line9:1,circle:(p-.35)/.35},t)},
 clock(p,t){const sec=Math.floor(t)%60;return `${lobbyWall()}<circle cx="540" cy="1000" r="700" fill="url(#gA2)" opacity=".5"/>
  <g transform="translate(540 1000)"><circle r="380" fill="#3d2a1c"/><circle r="350" fill="${C.bone}"/><circle r="350" fill="url(#gA2)" opacity=".4"/>
   ${[...Array(12)].map((_,i)=>{const a=(i+1)/12*Math.PI*2-Math.PI/2;return `<text x="${Math.cos(a)*280}" y="${Math.sin(a)*280+30}" text-anchor="middle" font-family="Bebas Neue" font-size="88" fill="#1a120c">${i+1}</text>`}).join('')}
   <rect x="-12" y="-30" width="24" height="200" rx="10" fill="#1a120c" transform="rotate(${90+7*0.5+180})"/>
   <rect x="-9" y="-30" width="18" height="290" rx="8" fill="#1a120c" transform="rotate(${7*6+180})"/>
   <rect x="-3" y="-40" width="6" height="300" fill="${C.red}" transform="rotate(${(sec*6)+180})"/><circle r="20" fill="${C.red}"/></g>`},
 elev_down(p,t){const n=6-Math.min(4,Math.floor(p*5));return elevator({disp:'▼ '+n},t)},
 elev_9(p,t){const g=p<.35&&rnd(Math.floor(t*20))<.5;return elevator({disp:g?'▼ '+Math.floor(rnd(t)*8+1):'▼ 9',flick:p<.35},t)},
 elev_open(p,t){return elevator({disp:'9',open:ease(clamp((p-.05)/.6))},t)},
 elev_empty(p,t){return elevator({disp:'9',open:1,flick:true},t)},
 footsteps(p,t,sh,lt){let s=`<rect width="${W}" height="${H}" fill="#120c08"/>${elevator({disp:'9',open:1,flick:true},t).replace(/<rect x="-20" y="1560"[\s\S]*$/,'')}
  <path d="M270 1560 L810 1560 L1300 1960 L-220 1960Z" fill="url(#carpet)"/><path d="M270 1560 L810 1560 L1300 1960 L-220 1960Z" fill="#000" opacity=".35"/>`;
  for(let i=0;i<6;i++){const st=.6+i*.55;if(lt<st)continue;const k=i/5,yy=lerp(1590,1880,k),xx=540+(i%2?1:-1)*lerp(40,110,k),sc=lerp(.35,1.1,k);
   s+=`<g transform="translate(${xx} ${yy}) scale(${sc})" opacity="${.85*clamp((lt-st)/.15)}"><ellipse rx="40" ry="62" fill="#120302"/><ellipse cy="90" rx="30" ry="32" fill="#120302"/><ellipse cx="-8" cy="-10" rx="14" ry="24" fill="#2a0a06"/></g>`;}
  return s},
 pov_drawer(p,t){const o=ease(clamp((p-.45)/.4));return `<rect width="${W}" height="${H}" fill="#120c08"/>
  <rect y="0" width="${W}" height="760" fill="#050403"/><rect y="740" width="${W}" height="40" fill="#7a5a3c"/><rect y="780" width="${W}" height="1200" fill="url(#wood)"/>
  <circle cx="540" cy="760" r="700" fill="url(#gA2)" opacity=".45"/>
  <rect x="190" y="${1060+o*80}" width="700" height="${o*360}" fill="#0a0605"/>
  <rect x="170" y="${1000+o*420}" width="740" height="200" rx="12" fill="#6e5034" stroke="#3d2a1c" stroke-width="10"/>
  <rect x="440" y="${1080+o*420}" width="200" height="34" rx="14" fill="url(#brass)"/>
  ${hands(1240+o*360)}`},
 badges(p,t){const names=[['LUCÍA','02/03'],['MARCOS','14/05'],['IRENE','21/09'],['PABLO','30/09'],['ANA','11/10'],['JAVIER','29/10'],['SARA','09/11']];
  return `<rect width="${W}" height="${H}" fill="url(#felt)"/><rect x="0" y="0" width="${W}" height="${H}" fill="#000" opacity=".2"/><circle cx="540" cy="900" r="800" fill="url(#gA2)" opacity=".45"/>
  <rect x="30" y="520" width="1020" height="1320" fill="none" stroke="#3d2a1c" stroke-width="30"/>
  ${names.map(([n,d],i)=>badge(i%2?740:330,700+Math.floor(i/2)*290+(i%2?110:0),(rnd(i)-.5)*20,n,d,.95)).join('')}`},
 badge_close(p,t){return `<rect width="${W}" height="${H}" fill="url(#felt)"/><circle cx="540" cy="1000" r="700" fill="url(#gA2)" opacity=".45"/>
  ${badge(250,700,-12,'JAVIER','29/10',1)}${badge(820,1500,10,'LUCÍA','02/03',1)}${badge(540,1080,-4,'SARA','09/11',2.2)}`},
 badge_tomorrow(p,t){const c=clamp((p-.45)/.35);return `<rect width="${W}" height="${H}" fill="url(#felt)"/><circle cx="540" cy="1000" r="700" fill="url(#gA2)" opacity=".45"/>
  ${badge(540,1000,-3,'','18/11',2.3,true)}
  <ellipse cx="${540+70*2.3}" cy="${1000+90*2.3}" rx="230" ry="110" fill="none" stroke="${C.red}" stroke-width="10" stroke-dasharray="${c*1100} 1200" transform="rotate(-8 700 1200)"/>`},
 phone_ring(p,t){return landline(t,1)},
 owner_phone(p,t,sh){return `<rect width="${W}" height="${H}" fill="#07080b"/><rect x="620" y="420" width="360" height="520" fill="#0e1520" stroke="#1d1a17" stroke-width="20"/>
  ${snow(t,30,4,160,4,.7,80).replace(/cx="([\d.]+)"/g,(m,x)=>`cx="${630+(+x%340)}"`).replace(/cy="([\d.-]+)"/g,(m,y)=>`cy="${430+(((+y%500)+500)%500)}"`)}
  <circle cx="380" cy="1700" r="700" fill="url(#gA2)" opacity=".8"/>
  ${owner(480,1100,1.75,{phone:1,mouth:speakingAt(sh,t)&&t>sh.words[5].s?.5+.5*Math.abs(Math.sin(t*16)):0,worried:1,look:-.5,blink:(t%3.3)<.12})}
  <rect width="${W}" height="${H}" fill="#000" opacity=".2"/>`},
 owner_phone2(p,t,sh){return `<rect width="${W}" height="${H}" fill="#07080b"/><circle cx="420" cy="1700" r="800" fill="url(#gA2)" opacity=".85"/>
  ${owner(470,1180,2.6,{phone:1,mouth:speakingAt(sh,t)?.5+.5*Math.abs(Math.sin(t*16)):0,worried:1,blink:(t%3.1)<.12})}`},
 elev_9_close(p,t){const red=p>.45;const g=rnd(Math.floor(t*24))<.12;return `<rect width="${W}" height="${H}" fill="#0a0706"/>
  <circle cx="540" cy="1000" r="${g?500:700}" fill="${red?'url(#gR)':'url(#gA2)'}" opacity=".7"/>
  <rect x="140" y="640" width="800" height="720" rx="40" fill="#050403" stroke="#4a3322" stroke-width="16"/>
  <text x="${540+(g?14:0)}" y="1240" text-anchor="middle" font-family="Bebas Neue" font-size="640" fill="${red?'#ff6a55':C.amberH}">9</text>
  ${g?`<rect x="140" y="${900+rnd(t)*200}" width="800" height="30" fill="#fff" opacity=".2"/>`:''}`},
 pov_breath(p,t,sh,lt,o={}){const press=o.press||0;const hx=lerp(250,560,o.reach||ease(clamp((p-.5)/.5)*.6));
  return `<rect width="${W}" height="${H}" fill="#120c09"/><circle cx="540" cy="420" r="760" fill="url(#gA2)" opacity=".55"/><rect x="380" y="0" width="320" height="980" fill="#2a1d15" opacity=".5"/>${silhouette(540,-80,2.6,t,false)}
  <rect y="980" width="${W}" height="30" fill="#7a5a3c"/><rect y="1010" width="${W}" height="1000" fill="url(#wood)"/>
  <circle cx="540" cy="1500" r="700" fill="url(#gA2)" opacity=".35"/>
  <rect y="985" width="${W}" height="16" fill="#9a7a52" opacity=".5"/>
  ${brassBell(760,1150,.9,press)}
  <g transform="translate(${hx} 1012)">
   <path d="M-260 -30 L-80 -46 Q-40 -50 -10 -40 L10 -10 Q-60 6 -260 6Z" fill="#06040a"/>
   <path d="M-90 -44 Q-40 -62 20 -48 L40 -20 Q-20 0 -90 -6Z" fill="#cfc8bb"/>
   ${[0,1,2,3].map(i=>`<path d="M${10+i*2} ${-46+i*10} q${70-i*8} ${-6+i*3} ${120-i*14} ${14+i*4}" stroke="#cfc8bb" stroke-width="${17-i*2}" stroke-linecap="round" fill="none"/>
     <ellipse cx="${128-i*12}" cy="${-36+i*17}" rx="7" ry="5" fill="#8a7f72"/>`).join('')}
   <path d="M-40 -10 q30 20 70 18" stroke="#cfc8bb" stroke-width="16" stroke-linecap="round" fill="none"/>
   <path d="M-80 -42 Q-30 -56 20 -46" stroke="#fff" stroke-width="4" opacity=".35" fill="none"/></g>
  ${hands(1560)}`},
 bell_ding2(p,t,sh,lt){return S.pov_breath(p,t,sh,lt,{press:lt<.3?1:0,reach:1}).replace('translate(560 1012)','translate(640 1012)')+rings(760,1000,lt/1.1)},
 choice(p,t,sh,lt){return choiceScene(lt,0)},
 choiceA(p,t,sh,lt){return choiceScene(9,1)},
 choiceB(p,t,sh,lt){return choiceScene(9,2)},
 endcard(p,t,sh,lt){const a=easeOut(lt/.6);return `<rect width="${W}" height="${H}" fill="#0E0B09"/>${bulb(540,860,t,700,1.1)}
  <text x="540" y="${1230+(1-a)*60}" text-anchor="middle" font-family="Bebas Neue" font-size="230" fill="#fff" opacity="${a}">SÍGUEME</text>
  <text x="540" y="1330" text-anchor="middle" font-family="Playfair Display" font-style="italic" font-size="64" fill="${C.muted}" opacity="${a}">para ver cómo sigue</text>
  <g opacity="${easeOut((lt-.4)/.5)}"><rect x="290" y="1430" width="500" height="96" rx="16" fill="${C.red}"/><text x="540" y="1495" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">PARTE 2 · MAÑANA</text>
  <rect x="260" y="1560" width="560" height="96" rx="16" fill="none" stroke="${C.amber}" stroke-width="5"/><text x="540" y="1625" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.amber}">COMENTA: ¿A o B?</text></g>`},
};
function choiceScene(lt,hl){
  const thA=`<g>${silhouette(150,40,.36,lt*0+1)}</g>`;
  const thB=`<g><rect width="300" height="238" fill="#1a120c"/>${[...Array(6)].map((_,i)=>`<rect x="${20+i*40}" y="${200-i*32}" width="${300-20-i*40}" height="32" fill="${i%2?'#5b4632':'#4a3322'}"/>`).join('')}
   <rect x="200" y="20" width="70" height="110" fill="#0a0706" stroke="${C.amber}" stroke-width="4"/><text x="235" y="100" text-anchor="middle" font-family="Bebas Neue" font-size="70" fill="${C.amberH}">9</text></g>`;
  return `<rect width="${W}" height="${H}" fill="#0E0B09"/><circle cx="540" cy="1150" r="800" fill="url(#gA2)" opacity=".35"/>
  ${card(820,'A',['Levantas la vista','y le atiendes'],hl===1,thA,clamp(lt/.5))}
  ${card(1180,'B',['Corres escaleras arriba','a buscar la 9'],hl===2,thB,clamp((lt-.2)/.5))}`;
}
// cámara por escena: [zoom inicial, zoom final, foco x, foco y]
const CAM={ext_hostal:[1,1.16,540,1150],owner_keys:[1.02,1.1,540,1100],owner_close:[1.05,1.15,540,1000],key_rack:[1,1.6,790,1400],snow_road:[1.05,1.15,540,1300],
 phone_nosignal:[1,1.1,540,1100],landline:[1,1.08,540,1250],rules:[1,1.08,540,1100],lobby_lamp:[1,1.06,400,1100],front_door:[1,1.35,610,1260],bell:[1,1.12,540,1300],bell_dark:[1.12,1.3,540,1300],
 ledger:[1,1.08,540,1000],ledger_line9:[1.05,1.3,540,1560],ledger_name:[1.3,1.5,560,1560],clock:[1,1.12,540,1000],elev_down:[1,1.04,540,700],elev_9:[1.1,1.3,540,680],elev_open:[1,1.05,540,1100],elev_empty:[1.1,1.4,540,1150],
 footsteps:[1,1.1,540,1500],bell_ding:[1.1,1.15,540,1300],pov_drawer:[1,1.08,540,1300],badges:[1,1.1,540,1100],badge_close:[1,1.1,540,1080],badge_tomorrow:[1,1.12,640,1150],phone_ring:[1.02,1.08,540,1250],
 owner_phone:[1,1.1,480,1000],owner_phone2:[1,1.1,470,1000],elev_9_close:[1,1.25,540,1000],pov_breath:[1,1.12,540,900],bell_ding2:[1.1,1.14,700,1050],choice:[1,1,540,960],choiceA:[1,1,540,960],choiceB:[1,1,540,960],endcard:[1,1.04,540,1000]};
const SHAKE={bell_ding:[0,.6,18],bell_ding2:[0,.6,20],phone_ring:[0,9,6],badge_tomorrow:[.8,1.2,10],ledger_name:[.9,1.3,8],key_rack:[1.2,1.6,8],bell_dark:[0,.4,10],elev_9_close:[1.2,1.6,12],endcard:[0,.3,8]};

