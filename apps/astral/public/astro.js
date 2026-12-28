// Low-precision geocentric tropical ephemeris: Paul Schlyter, https://stjarnhimlen.se/comp/ppcomp.html.
// Date range restricted to 1900–2099. Mean positions, not a Swiss Ephemeris replacement.
const R=Math.PI/180, sin=x=>Math.sin(x*R), cos=x=>Math.cos(x*R), atan=(y,x)=>Math.atan2(y,x)/R, norm=x=>((x%360)+360)%360;
const keys=['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
function ephemeris(date){
 const d=date.getTime()/86400000+2440587.5-2451543.5;
 const el=[
 [0,0,282.9404+4.70935e-5*d,1,.016709-1.151e-9*d,356.047+.9856002585*d],
 [125.1228-.0529538083*d,5.1454,318.0634+.1643573223*d,60.2666,.0549,115.3654+13.0649929509*d],
 [48.3313+3.24587e-5*d,7.0047+5e-8*d,29.1241+1.01444e-5*d,.387098,.205635+5.59e-10*d,168.6562+4.0923344368*d],
 [76.6799+2.4659e-5*d,3.3946+2.75e-8*d,54.891+1.38374e-5*d,.72333,.006773-1.302e-9*d,48.0052+1.6021302244*d],
 [49.5574+2.11081e-5*d,1.8497-1.78e-8*d,286.5016+2.92961e-5*d,1.523688,.093405+2.516e-9*d,18.6021+.5240207766*d],
 [100.4542+2.76854e-5*d,1.303-1.557e-7*d,273.8777+1.64505e-5*d,5.20256,.048498+4.469e-9*d,19.895+.0830853001*d],
 [113.6634+2.3898e-5*d,2.4886-1.081e-7*d,339.3939+2.97661e-5*d,9.55475,.055546-9.499e-9*d,316.967+.0334442282*d],
 [74.0005+1.3978e-5*d,.7733+1.9e-8*d,96.6612+3.0565e-5*d,19.18171-1.55e-8*d,.047318+7.45e-9*d,142.5905+.011725806*d],
 [131.7806+3.0173e-5*d,1.77-2.55e-7*d,272.8461-6.027e-6*d,30.05826+3.313e-8*d,.008606+2.15e-9*d,260.2471+.005995147*d]
 ];
 function orbit([N,i,w,a,e,M]){M=norm(M);let E=M*R;for(let j=0;j<12;j++)E-=(E-e*Math.sin(E)-M*R)/(1-e*Math.cos(E));let x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),v=atan(y,x),r=Math.hypot(x,y);return [r*(cos(N)*cos(v+w)-sin(N)*sin(v+w)*cos(i)),r*(sin(N)*cos(v+w)+cos(N)*sin(v+w)*cos(i)),r*sin(v+w)*sin(i)];}
 const sun=orbit(el[0]), moon=orbit(el[1]), sl=norm(atan(sun[1],sun[0]));
 let [Nm,,wm,,,Mm]=el[1], Ms=el[0][5], D=Mm+wm+Nm-(Ms+el[0][2]),F=Mm+wm;
 let ml=atan(moon[1],moon[0])-1.274*sin(Mm-2*D)+.658*sin(2*D)-.186*sin(Ms)-.059*sin(2*Mm-2*D)-.057*sin(Mm-2*D+Ms)+.053*sin(Mm+2*D)+.046*sin(2*D-Ms)+.041*sin(Mm-Ms)-.035*sin(D)-.031*sin(Mm+Ms)-.015*sin(2*F-2*D)+.011*sin(Mm-4*D);
 let out=[sl,norm(ml)],j=el[5][5],s=el[6][5],u=el[7][5];
 for(let k=2;k<9;k++){let [x,y,z]=orbit(el[k]),lo=atan(y,x),la=atan(z,Math.hypot(x,y)),r=Math.hypot(x,y,z);
 if(k===5)lo+=-.332*sin(2*j-5*s-67.6)-.056*sin(2*j-2*s+21)+.042*sin(3*j-5*s+21)-.036*sin(j-2*s)+.022*cos(j-s)+.023*sin(2*j-3*s+52)-.016*sin(j-5*s-69);
 if(k===6){lo+=.812*sin(2*j-5*s-67.6)-.229*cos(2*j-4*s-2)+.119*sin(j-2*s-3)+.046*sin(2*j-6*s-69)+.014*sin(j-3*s+32);la+=-.02*cos(2*j-4*s-2)+.018*sin(2*j-6*s-49);}
 if(k===7)lo+=.04*sin(s-2*u+6)+.035*sin(s-3*u+33)-.015*sin(j-u+20);
 out.push(norm(atan(r*cos(la)*sin(lo)+sun[1],r*cos(la)*cos(lo)+sun[0])));
 }
 let S=50.03+.033459652*d,P=238.95+.003968789*d;
 let lo=238.9508+.00400703*d-19.799*sin(P)+19.848*cos(P)+.897*sin(2*P)-4.956*cos(2*P)+.610*sin(3*P)+1.211*cos(3*P)-.341*sin(4*P)-.190*cos(4*P)+.128*sin(5*P)-.034*cos(5*P)-.038*sin(6*P)+.031*cos(6*P)+.020*sin(S-P)-.010*cos(S-P);
 let la=-3.9082-5.453*sin(P)-14.975*cos(P)+3.527*sin(2*P)+1.673*cos(2*P)-1.051*sin(3*P)+.328*cos(3*P)+.179*sin(4*P)-.292*cos(4*P)+.019*sin(5*P)+.100*cos(5*P)-.031*sin(6*P)-.026*cos(6*P)+.011*cos(S-P);
 let r=40.72+6.68*sin(P)+6.90*cos(P)-1.18*sin(2*P)-.03*cos(2*P)+.15*sin(3*P)-.14*cos(3*P);
 out.push(norm(atan(r*cos(la)*sin(lo)+sun[1],r*cos(la)*cos(lo)+sun[0])));
 return out;
}
// Tropical horizon and upper meridian. Approximate apparent sidereal time
// with the main nutation terms. Longitude is positive towards the east.
function horizon(date,lat,lon){
 const d=date.getTime()/86400000-10957.5,t=d/36525;
 const node=125.04452-1934.136261*t,solar=280.4665+36000.7698*t,lunar=218.3165+481267.8813*t;
 const psi=(-17.20*sin(node)-1.32*sin(2*solar)-.23*sin(2*lunar)+.21*sin(2*node))/3600;
 const eps=23.439291-.0130042*t+(9.2*cos(node)+.57*cos(2*solar)+.1*cos(2*lunar)-.09*cos(2*node))/3600;
 const sid=norm(280.46061837+360.98564736629*d+.000387933*t*t-t*t*t/38710000+lon+psi*cos(eps));
 const asc=norm(atan(cos(sid),-sin(sid)*cos(eps)-Math.tan(lat*R)*sin(eps)));
 const mc=norm(atan(sin(sid),cos(sid)*cos(eps)));
 return {asc,mc,sid,eps}
}
function ascendant(date,lat,lon){return horizon(date,lat,lon).asc}
function houseGrid(date,lat,lon,system){
 const {asc,mc,sid,eps}=horizon(date,lat,lon);
 if(system==='equal'||system==='whole'){
  const first=system==='whole'?Math.floor(asc/30)*30:asc;
  return {asc,mc,cusps:Array.from({length:12},(_,i)=>norm(first+i*30))}
 }
 if(system==='porphyry'){
  const axes=[asc,norm(mc+180),norm(asc+180),mc];
  const arcs=axes.map((x,i)=>norm(axes[(i+1)%4]-x));
  if(arcs.some(n=>n<1e-7||n>=180))throw Error('houses');
  return {asc,mc,cusps:Array.from({length:12},(_,i)=>{
   const q=Math.floor(i/3);
   return norm(axes[q]+arcs[q]*(i%3)/3)
  })}
 }
 if(system!=='placidus'||Math.abs(lat)>=90-eps)throw Error('houses');
 // Solve in right ascension. At each intermediate cusp the distance
 // from the meridian is 1/3 or 2/3 of that degree's diurnal semiarc.
 function intermediate(k){
  let low=0,high=180*Math.abs(k)/3;
  const dir=Math.sign(k);
  for(let n=0;n<46;n++){
   const h=(low+high)/2,ra=sid+dir*h;
   const cosH=-Math.tan(lat*R)*Math.tan(eps*R)*sin(ra);
   const arc=Math.acos(Math.max(-1,Math.min(1,cosH)))/R;
   if(h<Math.abs(k)*arc/3)low=h;else high=h
  }
  const ra=sid+dir*(low+high)/2;
  return norm(atan(sin(ra),cos(ra)*cos(eps)))
 }
 const cusps=[];
 for(const [i,l] of [[0,asc],[7,intermediate(-2)],[8,intermediate(-1)],[9,mc],[10,intermediate(1)],[11,intermediate(2)]]){
  cusps[i]=l;cusps[(i+6)%12]=norm(l+180)
 }
 return {asc,mc,cusps}
}
function houseAt(degree,cusps){
 const delta=norm(degree-cusps[0]);
 for(let i=11;i>0;i--)if(delta>=norm(cusps[i]-cusps[0]))return i+1;
 return 1
}
function localToUTC(day,time,zone){
 const parts=day.split('-').map(Number),tp=time.split(':').map(Number);
 const target=Date.UTC(parts[0],parts[1]-1,parts[2],tp[0],tp[1]);let guess=target;
 const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const convert=ms=>{let p=Object.fromEntries(fmt.formatToParts(new Date(ms)).map(x=>[x.type,x.value]));return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute)};
 for(let i=0;i<5;i++){let diff=target-convert(guess);if(!diff)break;guess+=diff;}
 if(convert(guess)!==target)throw Error('time');
 const alt=[guess-3600000,guess+3600000,guess-1800000,guess+1800000].some(x=>convert(x)===target);
 return {date:new Date(guess),ambiguous:alt};
}
function chart(date,lat,lon,unknown=false,system='placidus'){
 const values=ephemeris(date);
 const {asc,mc,cusps}=unknown?{asc:null,mc:null,cusps:null}:houseGrid(date,lat,lon,system);
 let next=ephemeris(new Date(date.getTime()+86400000));
 const points=values.map((degree,i)=>({key:keys[i],degree,sign:Math.floor(degree/30),house:asc===null?null:houseAt(degree,cusps),retro:i>1&&norm(next[i]-degree)>180}));
 const asp=[];for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){let delta=Math.abs(points[i].degree-points[j].degree);delta=Math.min(delta,360-delta);for(let a of [0,60,90,120,180])if(Math.abs(delta-a)<(a===0||a===180?7:5)){asp.push({a:points[i],b:points[j],angle:a,orb:Math.abs(delta-a)});break;}}
 return {points,asc,mc,cusps,system:unknown?null:system,aspects:asp,date,unknown};
}
// A missing time does not identify a horizon. Never invent house placements.
function chartOptions(date,lat,lon,unknown){
 if(unknown)return [chart(date,lat,lon,true)];
 const charts=[];
 for(const system of ['placidus','equal','whole','porphyry']){
  try{charts.push(chart(date,lat,lon,false,system))}
  catch(err){if(err.message!=='houses')throw err}
 }
 return charts
}
function lifeNumber(date){let n=[...date.replaceAll('-','')].reduce((a,b)=>a+Number(b),0);let path=[n];while(n>9&&![11,22,33].includes(n)){n=[...String(n)].reduce((a,b)=>a+Number(b),0);path.push(n);}return {n,path};}
function chinese(date){let p=new Intl.DateTimeFormat('en-u-ca-chinese',{year:'numeric',timeZone:'UTC'}).formatToParts(new Date(date+'T12:00Z'));let y=Number(p.find(x=>x.type==='relatedYear')?.value);if(!y)throw Error('calendar');return {index:((y-4)%12+12)%12,element:Math.floor(((y-4)%10+10)%10/2),year:y};}
function maya(date){let days=Math.round((Date.parse(date+'T00:00Z')-Date.UTC(2012,11,21))/86400000);return {number:((days+3)%13+13)%13+1,index:((days+19)%20+20)%20};}
const egypt=[
 ['Nilo','Nile',[[101,107],[619,628],[901,907],[1118,1126]]],['Amón-Ra','Amun-Ra',[[108,121],[201,211]]],['Mut','Mut',[[122,131],[908,922]]],['Geb','Geb',[[212,229],[820,831]]],['Osiris','Osiris',[[301,310],[1127,1218]]],['Isis','Isis',[[311,331],[1018,1029],[1219,1231]]],['Thot','Thoth',[[401,419],[1108,1117]]],['Horus','Horus',[[420,507],[812,819]]],['Anubis','Anubis',[[508,527],[629,713]]],['Seth','Seth',[[528,618],[928,1002]]],['Bastet','Bastet',[[714,728],[923,927],[1003,1017]]],['Sekhmet','Sekhmet',[[729,811],[1030,1107]]]];
function egyptian(date){let [,m,d]=date.split('-').map(Number);return egypt.findIndex(x=>x[2].some(([a,b])=>m*100+d>=a&&m*100+d<=b));}
function solarSign(date){return Math.floor(ephemeris(new Date(date+'T12:00Z'))[0]/30)}
// Ordered per person; the element key is independent of which date is entered first.
function compatibilityProfile(first,second){
 const people=[first,second].map(date=>{const sign=solarSign(date);return {date,sign,element:sign%4,modality:sign%3};});
 const [a,b]=people,elementKey=[a.element,b.element].sort((x,y)=>x-y).join('-');
 const modalityKey=[a.modality,b.modality].sort((x,y)=>x-y).join('-');
 const relation=a.sign===b.sign?'same-sign':a.element===b.element?'same-element':(a.element+b.element)%2===0?'complementary':'different';
 return {people,elementKey,modalityKey,relation};
}
if(typeof module!=='undefined')module.exports={ephemeris,ascendant,chart,localToUTC,lifeNumber,chinese,maya,egyptian,solarSign,compatibilityProfile};
