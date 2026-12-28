"use strict";
// Both canvases use a 640-unit drawing surface. Only the opening orbits are illustrative.
const AstralMotion=(()=>{
 const pi=Math.PI,tau=2*pi,rad=pi/180,{sin,cos}=Math;
 const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,u)=>a+(b-a)*u;
 const smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const point=(a,r)=>[r*cos(a),r*sin(a)],blend=(p,q,u)=>[mix(p[0],q[0],u),mix(p[1],q[1],u)];
 const orbits=[76,104,134,164,193,221,247,272,296],bodies=[2,3,10,4,5,6,7,8,9];
 const starts=[-2.22,-1.15,-.34,2,3.16,.27,4.45,.87,2.58],speeds=[.31,.217,.153,.12,.083,.061,.045,.033,.024];
 const sizes=[42,3.3,6.6,6.6,6.6,6.6,6.6,6.6,6.6,6.6,10];
 const palette=['#f5cd8c','#f6f1ff','#c5b4eb','#eeb581','#f28f86','#e5a1c9','#f4ce90','#80d7c4','#99adfa','#c6a1e5','#70e7ee'];
 const flatten=.895;
 const name=i=>i===10?tr('Tierra','Earth'):pName(i);
 let seed=144,dispose=()=>{},solarTime=0;
 function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const stars=Array.from({length:145},()=>[random()*640-320,random()*640-320,random()**3*1.12+.17,.13+random()*.48]);
 // A schematic view. Each marker follows its own coloured ellipse.
 function systemPoints(time){
  const src=[[0,0]];
  bodies.forEach((id,j)=>{
   const a=starts[j]+speeds[j]*time;
   src[id]=[orbits[j]*cos(a),flatten*orbits[j]*sin(a)]
  });
  const a=time*.53-2.55;
  src[1]=[src[10][0]+15.5*cos(a),src[10][1]+15.5*sin(a)];
  return src
 }
 // Keep the true longitude for all ticks and aspect endpoints. Separate only the medallions.
 function arrange(points){
  const placed=[];
  return points.map(p=>{
   for(let n=0;n<40;n++){
    const step=n===0?0:Math.ceil(n/2)*(n%2?1:-1)*3;
    for(const r of [209,175,141]){
     const pos=point((p.degree+step)*rad,r);
     if(placed.every(q=>Math.hypot(pos[0]-q[0],pos[1]-q[1])>=33)){
      placed.push(pos);return {r,offset:step}
     }
    }
   }
   return {r:175,offset:0}
  })
 }
 // The automatic preview always takes 14 seconds. A single aspect can
 // also be inspected or replayed without extending the preview.
 const start=17.1,span=9,preview=14;
 const sceneAt=t=>t<8?t*start/8:start+(t-8)*span/6;
 const secondsAt=x=>x<start?x*8/start:8+(x-start)*6/span;
 const format=n=>n.toFixed(1).replace('.',tr(',','.'))+'°';
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
 function ordered({aspects,points}){
  const rank=x=>x.angle===0?3:x.a!==points[0]?2:x.b===points[1]?0:1;
  return aspects.slice().sort((x,y)=>rank(x)-rank(y)||x.orb-y.orb)
 }
 function reading(data,line){
  const {a,b,angle,orb}=line,i=data.points.indexOf(a),j=data.points.indexOf(b);
  const difference=Math.abs(a.degree-b.degree),delta=Math.min(difference,360-difference);
  const pair=name(i)+tr(' y ',' and ')+name(j),kind=asNames[angle][lang==='es'?0:1];
  const topics=tr(['lo que quieres ser','lo que necesitas para sentirte a salvo','cómo expresas tus ideas','cómo muestras afecto','cómo pasas a la acción','tu deseo de crecer','tu sentido del deber','tu búsqueda de libertad','tu imaginación','tu capacidad de cambiar'],
                  ['your sense of identity','your emotional needs','how you communicate','how you show affection','how you take action','your drive to grow','your sense of duty','your need for freedom','your imagination','your capacity for change']);
  const x=topics[i],y=topics[j];
  const note={
   0:tr('En esta lectura, '+x+' y '+y+' se mezclan. ¿Cuándo te cuesta distinguir una cosa de la otra?',
        'In this reading, '+x+' and '+y+' blend together. When is it hard to tell them apart?'),
   60:tr('El sextil sugiere una oportunidad. ¿Cómo podrías usar '+x+' para apoyar '+y+'?',
         'A sextile suggests an opportunity. How could you use '+x+' to support '+y+'?'),
   90:tr('La cuadratura señala una posible tensión entre '+x+' y '+y+'. ¿En qué situaciones entran en conflicto?',
         'A square suggests tension between '+x+' and '+y+'. When might they clash?'),
   120:tr('El trígono sugiere que '+x+' y '+y+' se refuerzan con facilidad. ¿Dónde lo notas en tu día a día?',
          'A trine suggests that '+x+' and '+y+' reinforce each other naturally. Where do you notice that in daily life?'),
   180:tr('La oposición invita a equilibrar '+x+' y '+y+'. ¿Qué cambiaría si dieras espacio a ambas partes?',
          'An opposition invites you to balance '+x+' and '+y+'. What would it look like to make room for both?')
  }[angle];
  const desc=tr('Desde la Tierra se observa una separación de ','Seen from Earth, they are ')+format(delta)+tr('. El ángulo exacto de este aspecto es de ',' apart. The exact angle for this aspect is ')+angle+tr('°. La diferencia, u orbe, es de ','°. The difference, or orb, is ')+format(orb)+'.';
  return {i,j,delta,pair,kind,desc,note}
 }
 function aspectList(data){
  const lines=ordered(data);
  if(!lines.length)return '<p>'+tr('No se han encontrado aspectos dentro de los márgenes de la carta.','No aspects fall within the chart’s thresholds.')+'</p>';
  return '<h2>'+tr('Aspectos de tu carta','Your aspects')+'</h2><div class="aspect-list">'+lines.map((line,k)=>{
   const {pair,kind,delta,desc,note}=reading(data,line);
   return '<details><summary>'+pair+' · '+kind+' <span>'+format(delta)+'</span></summary><p>'+desc+'</p><p>'+note+'</p><button type="button" class="text-btn" id="aspect-jump-'+k+'">'+tr('Ver en la carta','Show on chart')+'</button></details>'
  }).join('')+'</div>'
 }
 function guide(data){
  const {points,asc}=data,sun=points[0],idx=lang==='es'?0:1;
  const lines=ordered(data),end=start+span,duration=preview;
  const steps=lines.map((line,k)=>{
   const {i,j,delta,pair,kind,desc,note}=reading(data,line);
   const kicker=tr('Aspecto ','Aspect ')+(k+1)+tr(' de ',' of ')+lines.length+' · '+kind;
   return {i,j,delta,copy:[kicker,pair,desc,note]}
  });
  const mark=x=>tr('casa ','house ')+x;
  const phases=[
   [0,0,tr('Inicio','Start'),tr('El sistema solar','The Solar System'),tr('Del Sol a la Tierra','From the Sun to Earth'),tr('Seguimos la Tierra hasta situarla en el centro de la rueda.','Follow Earth to the centre of the wheel.'),tr('Estas órbitas son ilustrativas. Los tamaños, las distancias y las velocidades se han adaptado al dibujo.','The orbits are illustrative. Sizes, distances and speeds are adjusted for the drawing.')],
   [1.4,6.45,tr('Tierra','Earth'),tr('Punto de observación','Viewpoint'),tr('El cielo desde la Tierra','The sky from Earth'),tr('La línea dorada sigue al Sol. Proyectamos las direcciones de los astros sobre un círculo de 360°.','The golden line follows the Sun. We project the directions of the celestial bodies onto a 360° circle.'),tr('Al terminar el cambio de perspectiva, cada dirección corresponde al momento calculado. La distancia al centro solo ayuda a separar los astros.','Once the perspective changes, each direction matches the calculated moment. Radial distances are adjusted for clarity.')],
   [6.6,11.9,tr('Signos','Signs'),tr('La dirección del Sol','The Sun’s direction'),tr('El Sol en ','The Sun in ')+sign(sun.sign),tr('Los doce signos del zodiaco tropical ocupan 30° cada uno. El Sol se encuentra a ','The twelve tropical zodiac signs span 30° each. The Sun lies ')+degrees(sun.degree,true)+tr(' del inicio de Aries.',' from the start of Aries.'),sign(sun.sign)+tr(' comienza en ',' begins at ')+sun.sign*30+tr('°. Al restar ese ángulo, obtenemos ','°. Subtracting that angle gives ')+degrees(sun.degree)+tr(' de ',' in ')+sign(sun.sign)+'.'],
   [12,17,tr('Casas','Houses'),tr('El horizonte local','Local horizon'),asc===null?tr('Sin hora de nacimiento','Birth time unknown'):tr('El horizonte orienta la rueda','The horizon sets the wheel'),asc===null?tr('Tomamos el mediodía local como referencia. Sin la hora de nacimiento no podemos situar el ascendente ni las casas.','We use local noon as a reference. Without the birth time we cannot place the ascendant or houses.'):tr('La hora y el lugar sitúan el ascendente en ','Time and place put the ascendant at ')+degrees(asc)+tr(' de ',' in ')+sign(Math.floor(asc/30))+'. '+methodName(data.system)+' · '+methodInfo(data.system),asc===null?tr('La Luna y los astros próximos a un cambio de signo pueden variar a lo largo del día.','The Moon and bodies close to a sign boundary may change signs during the day.'):tr('El Sol está en ','The Sun is at ')+positionText(sun.degree)+tr(', entre ', ', between ')+positionText(data.cusps[sun.house-1])+tr(' y ',' and ')+positionText(data.cusps[sun.house%12])+tr('. Por eso cae en la ','. That places it in ')+mark(sun.house)+'.'],
   [start,start+2.6,tr('Aspectos','Aspects'),tr('Aspectos','Aspects'),tr('Sin aspectos','No aspects'),tr('Ninguna pareja está lo bastante cerca de los ángulos de referencia.','No pair falls within range of the reference angles.'),tr('La rueda conserva las posiciones sin añadir líneas.','The chart keeps the positions without adding lines.')],
   [end,duration,tr('Carta','Chart'),tr('Lectura de tu carta','Read your chart'),tr('Explora cada astro','Explore each body'),tr('Selecciona un símbolo en la rueda o elige un astro para ver su posición y significado.','Select a symbol on the wheel or choose a body to see its position and meaning.'),'']
  ];
  if(steps.length)phases[4].splice(3,4,tr('Aspectos','Aspects'),steps.length+tr(' conexiones',' connections'),steps[0].copy[1]+' · '+asNames[lines[0].angle][idx]+' · '+format(steps[0].delta),tr('Cada línea une dos astros. Pulsa «Aspectos» para explorar uno por uno sus ángulos y significados.','Each line links two bodies. Choose Aspects to explore their angles and meanings one at a time.'));
  if(data.combined)phases[3][6]=tr('En esta rueda se muestra ','This wheel shows ')+methodName(data.system)+'. '+attribution(data.combined,0)+'.';
  return {phases,lines,steps,end,duration}
 }
 function markup(){
  return '<div class="assembly"><div class="assembly-grid"><div class="assembly-sky"><canvas id="wheel" width="1280" height="1280" role="img" aria-label="'+tr('Montaje de la carta natal. Las posiciones también se muestran en la tabla.','Birth chart assembly. The positions are also shown in the table.')+'"></canvas></div><div class="assembly-copy"><div id="motion-story" aria-live="polite"><div class="eyebrow" id="motion-kicker"></div><h3 id="motion-title"></h3><p id="motion-desc"></p></div><div id="motion-pieces" class="motion-pieces" hidden></div><p id="motion-note" aria-live="polite"></p><div id="motion-nav" hidden><button type="button" class="secondary" id="motion-prev">'+tr('Anterior','Previous')+'</button><button type="button" class="text-btn" id="motion-repeat">'+tr('Repetir aspecto','Replay aspect')+'</button><button type="button" class="secondary" id="motion-next">'+tr('Siguiente','Next')+'</button></div></div></div><div class="transport"><button type="button" class="primary" id="motion-play"></button><button type="button" class="secondary" id="motion-reset">'+tr('Reiniciar','Restart')+'</button><button type="button" class="secondary" id="motion-end">'+tr('Ver carta final','Show full chart')+'</button><div class="motion-track"><input type="range" min="0" step=".1" value="0" id="motion-seek" aria-label="'+tr('Tiempo del montaje','Animation time')+'"><time id="motion-clock"></time></div></div><div id="motion-phases" aria-label="'+tr('Fases del montaje','Assembly stages')+'" role="group"></div></div>'
 }
 // Unwrap from the first cusp, so a change across Aries cannot spin a
 // sector through the other eleven. Interpolating ordered edges preserves order.
 function houseEdges(cusps,asc){
  if(!cusps)return null;
  const first=norm(cusps[0]-asc+180)-180;
  return [...cusps.map(x=>first+norm(x-cusps[0])),first+360]
 }
 let snapshot=()=>null;
 function stop(){dispose();dispose=()=>{};snapshot=()=>null}
 function mount(data=null,autoplay=true,options={}){
  stop();
  const home=!data,cv=$(home?'#solar-system':'#wheel'),ctx=cv.getContext('2d');
  if(!ctx)return;

  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),g=home?null:guide(data),slots=home?[]:arrange(data.points);
  const intro=options.onReady, duration=intro?8:g?.duration??0;
  const goal=data?.cusps?houseEdges(data.cusps,data.asc):null;
  const origin=options.from?.edges;
  const same=goal&&origin&&goal.every((v,i)=>Math.abs(origin[i]-v)<.001);
  let progress=goal&&options.from&&!reduce.matches?0:1;
  const reference=goal&&goal.map((_,i)=>30*i-(data.system==='whole'?0:data.asc%30));
  const base=goal&&(origin&&!same?origin:reference);
  const edgesAt=()=>progress===1||printMode?goal:goal.map((x,i)=>mix(base[i],x,smooth(progress)));
  snapshot=()=>({edges:edgesAt(),selected});
  let inspecting=-1,repeating=false,aspect=-1,t=home?0:(!autoplay||(reduce.matches&&!options.explicit)?duration:0),playing=home?!reduce.matches:t===0;
  let phase=-1,selected=options.from?.selected??0,hover=-1,targets=[],raf=0,prev=0,visible=true,printMode=false,disposed=false;
  const timeAtStart=solarTime,control=$(home?'#solar-toggle':'#motion-play');
  const el=id=>$('#motion-'+id);
  function circle(x,y,r,fill,stroke,w=1){if(r<=0)return;ctx.beginPath();ctx.arc(x,y,r,0,tau);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke()}}
  function line(a,b,col,w=1){ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
  function label(str,x,y,size=16,color='#e7d8f3'){ctx.font=size+'px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(str,x,y)}
  function layer(a,fn){if(a<=0)return;ctx.save();ctx.globalAlpha*=clamp(a);fn();ctx.restore()}
  function glow(x,y,r,col){const grad=ctx.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,col);grad.addColorStop(1,'#00000000');circle(x,y,r,grad)}
  function ring(r,col,w=1){circle(0,0,r,null,col,w)}
  function sector(a,b,r,R,fill,stroke){ctx.beginPath();ctx.arc(0,0,R,a,b,true);ctx.arc(0,0,r,b,a);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
  function marker(i,pos,r){
   const [x,y]=pos;
   if(i===0){
    glow(x,y,r*2.35,'#ffc47854');
    circle(x,y,r+5,null,'#f9d29680',1.25)
   }
   if(i===10){
    circle(x,y,r+5,'#18273d');
    circle(x,y,r+10,'#72e9f01a','#97f5f6',1.7)
   }
   circle(x,y,r,palette[i])
  }
  function paintSystem(src,drift,earth,positions){
   layer(1-drift,()=>{
    bodies.forEach((id,j)=>{
     ctx.beginPath();ctx.ellipse(0,0,orbits[j],orbits[j]*flatten,0,0,tau);
     ctx.lineWidth=id===10?2:1.28;
     ctx.strokeStyle=palette[id]+(id===10?'b0':'69');ctx.stroke()
    })
   });
   for(const i of [0,...bodies,1]){
    const p=positions?(i===10?earth:positions[i]):src[i];
    const r=mix(sizes[i],chartSizes[i],drift);
    marker(i,p,r);
    if(home)targets.push([p,i,Math.max(10,r)])
   }
   if(!home)return;
   const i=hover<0?10:hover,[x,y]=src[i],r=i===10?20:sizes[i];
   const lx=Math.max(-259,Math.min(259,x));
   const candidates=[[lx,y+r+20],[lx,y-r-20],[x+61+r,y],[x-61-r,y]];
   const clear=([a,b])=>Math.abs(a)<269&&Math.abs(b)<296&&src.every(([px,py],j)=>j===i||Math.hypot(Math.max(0,Math.abs(px-a)-36),Math.max(0,Math.abs(py-b)-12))>(j===10?20:sizes[j])+3);
   const [tx,ty]=candidates.find(clear)||[lx,y<-220?y+r+20:y-r-20];
   ctx.save();ctx.lineWidth=5;ctx.lineJoin='round';
   const str=name(i);ctx.font='20px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeStyle='#241f39dc';ctx.strokeText(str,tx,ty);
   ctx.fillStyle=i===10?'#bcfbff':'#ffe6c3';ctx.fillText(str,tx,ty);ctx.restore()
  }
  const chartSizes=[18,8,8,8,8,8,8,8,8,8,13];
  function draw(){
   const time=sceneAt(printMode?preview:intro?Math.min(t,7.99):t),ease=(a,b)=>smooth((time-a)/(b-a)),drift=ease(1.4,5.5),z=ease(6.6,9),h=ease(12,14.4),done=home?0:ease(16.3,17.1);
   const src=systemPoints(home?solarTime:timeAtStart+Math.min(time,1.4)*.68);
   const earth=blend(src[10],[0,0],drift);
   ctx.setTransform(2,0,0,2,640,640);ctx.clearRect(-320,-320,640,640);targets=[];if(printMode&&!home)circle(0,0,320,'#18172c');
   layer(1-z*.78,()=>{
    for(const [x,y,r,a] of stars){ctx.globalAlpha=a*(1-z*.78);circle(x,y,r,'#e1dbff')}
    ctx.globalAlpha=.72*(1-z);
    for(const [x,y,s] of [[-215,-218,26],[228,201,22],[-273,150,12],[186,-229,16],[280,-100,9]])drawAstralIcon(ctx,'star',[x,y],s,'#e3ceff')
   });
   if(home||time<=1.4){paintSystem(src,0,earth);return}
   const {points,asc}=data,current=inspecting<0?0:inspecting,step=g.steps[current];
   const focus=step?.i,other=step?.j;
   let edges=edgesAt();
   // During assembly, let the house boundaries settle into place.
   if(edges&&time<start&&!printMode){
    const u=ease(13.45,16.9);
    edges=edges.map((x,i)=>mix(reference[i],x,u))
   }
   const shifting=progress<1&&!printMode,pulse=shifting?sin(pi*progress):0;
   const liveHouse=edges?1+edges.slice(1,12).filter(x=>x<=edges[0]+norm(points[selected].degree-asc-edges[0])).length:0;
   const rotation=asc===null?0:((asc+180)%360-180)*h;
   const angle=l=>(180+rotation-l)*rad,A=i=>angle(points[i].degree);
   const snap=ease(8.1,11.6);
   const positions=points.map((p,i)=>blend(src[i],point(A(i)-slots[i].offset*rad*snap,mix([198,118,225,148,185,208,166,229,170,136][i],slots[i].r,snap)),drift));
   layer(drift*(1-z),()=>{ring(259,'#c4b5e283');for(let i=0;i<360;i+=2)line(point(i*rad,259),point(i*rad,i%30===0?244:i%10===0?249:254),'#d0bada73');for(let i=0;i<12;i++)label(30*i+'°',...point(angle(i*30),280),16,'#cac0de')});
   layer(z,()=>{
    for(let i=0;i<12;i++){
     let start=angle(i*30),end=start-pi/6,enter=ease(6.6+i*.12,7.7+i*.12),off=(1-enter)*20;
     layer(enter,()=>{sector(start,end,247+off,298+off,['#432f45','#29384a','#2c2947','#28394f'][i%4],'#847395');
      if(i===points[0].sign)layer((1-done)*.8,()=>sector(start,end,247,298,'#9b613e80','#efc08e'));
      drawAstralIcon(ctx,zodiacIcons[i],point(start-pi/12,272+off),32,['#f2afa2','#efd09b','#b6a6e9','#91d4ce'][i%4])});
    }
    for(let i=0;i<360;i++){let a=angle(i);line(point(a,246),point(a,i%10===0?234:i%5===0?238:242),i%5===0?'#ada0c3aa':'#9388a969',.9)}
    ring(230,'#8879a5',1.1)
   });
   if(asc!==null)layer(ease(13.4,14.6),()=>{
    for(let i=0;i<12;i++){
     const a=pi-edges[i]*rad,b=pi-edges[i+1]*rad,k=ease(13.4+i*.13,14.2+i*.13);
     if(i+1===points[0].house)layer(k*(1-done),()=>sector(a,b,130,229,'#da9f4f28','#ebc08388'));
     if(shifting&&i+1===liveHouse)layer(pulse,()=>sector(a,b,130,229,'#ebbd682d','#f3c887'));
     const moving=shifting&&Math.abs(goal[i]-base[i])>.05;
     const midheaven=i===9&&['placidus','porphyry'].includes(data.system)&&Math.abs(edges[9]-goal[9])<.01;
     line(point(a,230),point(a,230-100*k),midheaven?'#edc99b':moving?'#a7d8ec':'#9388a9b5',midheaven||moving?1.8:1);
     if(midheaven)layer(k,()=>{
      line(point(a,230),point(a,299),'#edc99b',1.45);
      label('MC',...point(a,306),14,'#f6d79e')
     });

    }
    ring(130,'#9c8db6');line([-310,0],[-130,0],'#edc99b',1.7);
    ctx.fillStyle='#18172c';ctx.fillRect(-319,-13,42,26);label('ASC',-298,0,15,'#f6d79e')
   });
   layer(ease(4.7,6.2)*(1-ease(10.7,12)),()=>{ctx.setLineDash([3,5]);for(let i=1;i<10;i++)line([0,0],point(A(i),244),'#b2abc766',1.1)});
   layer(ease(3.2,5.3)*(1-ease(16.3,17.2)),()=>{line(earth,blend(positions[0],point(A(0),246),drift),'#ffce87',2);circle(...point(A(0),246),3,'#ffdfaa')});
   const final=time>=g.end&&!printMode,show=time>=start&&time<g.end&&!!step&&!printMode;
   const local=time-start;
   const part=(a,b)=>smooth((local-a)/(b-a));
   g.lines.forEach(({a,b,angle:n},k)=>{
    if(time<start)return;
    const i=points.indexOf(a),j=points.indexOf(b),p=point(A(i),96),q=point(A(j),96);
    const live=show&&k===current,enter=4.8+3.1*k/g.lines.length;
    const u=live?part(3.55,4.85):show&&inspecting<0?part(enter,enter+.85):1;
    const active=final&&(i===selected||j===selected),strong=active||live;
    layer(u*(strong?1:printMode ? .86 : final ? .42 : .27),()=>{
     const color=n===90||n===180?'#ed93ad':n===0?'#e6b57d':'#c6b3f2';
     line(p,blend(p,q,u),color,strong?2.7:1.4);
     if(n===0||live){circle(...p,3,color);circle(...blend(p,q,u),3,color)}
     if(strong){line(p,positions[i],'#b59dd480');line(q,positions[j],'#b59dd480')}
    })
   });
   if(show){
    const arc=part(.05,1.65),diff=Math.atan2(sin(A(other)-A(focus)),cos(A(other)-A(focus)));
    layer((1-part(3.15,3.8))*part(0,.35),()=>{
     line([0,0],point(A(focus),225),'#ecc694',1.5);line([0,0],point(A(other),225),'#e0bddd',1.5);
     ctx.beginPath();ctx.arc(0,0,56,A(focus),A(focus)+diff*arc,diff<0);ctx.strokeStyle='#e8ca9a';ctx.lineWidth=2;ctx.stroke();
     layer(part(.95,1.7),()=>{
      const mid=A(focus)+diff/2,offset=step.delta<55?(diff<0?-1:1)*.92:0;
      const [x,y]=point(mid+offset,80);
      if(offset)line(point(mid,56),[x,y],'#efcc9a9c');
      ctx.fillStyle='#18172cf5';ctx.fillRect(x-35,y-13,70,26);label(format(step.delta),x,y,18,'#ffddaa')
     })
    })
   }
   if(final){
    const aa=A(selected),start=angle(points[selected].sign*30);
    sector(start,start-pi/6,247,298,'#dfb07026','#eac389');
    line(point(aa,96),point(aa,246),'#efc892b0',1.5);circle(...point(aa,246),3,'#ffe1ac')
   }
   // Paint numbers over the rays, keeping narrow houses legible.
   if(asc!==null)layer(ease(13.4,14.6),()=>{
    for(let i=0;i<12;i++){
     const width=edges[i+1]-edges[i];
     const mid=pi-(edges[i]+width/2)*rad;
     const [x,y]=point(mid,width<10?(i%2?122:104):113);
     const active=final&&liveHouse===i+1;
     layer(ease(13.4+i*.13,14.2+i*.13),()=>{
      circle(x,y,i>=9?12:9,'#211d37');
      label(i+1,x,y,16,active?'#ffda9d':'#dfd2ef')
     })
    }
   });
   if(drift<1){paintSystem(src,drift,earth,positions);return}
   const earthOpacity=show?1-part(3.15,3.9):1-ease(g.end-.8,g.end);
   layer(earthOpacity,()=>marker(10,earth,chartSizes[10]));
   layer(ease(4.6,5.3)*(1-ease(6.3,6.6)),()=>label(name(10),0,44,18,'#c9e6ed'));
   layer(ease(9.4,10.3)*(1-ease(11.9,12.7)),()=>label(sign(points[0].sign)+' · '+degrees(points[0].degree),0,57,20,'#ffdfad'));
   if(asc!==null){
    if(intro)layer(ease(14.5,15.2),()=>label(methodName(data.system),0,56,19,'#f8d7a4'));
    else layer(ease(15.1,15.9)*(1-ease(16.7,17.2)),()=>label(tr('Casa ','House ')+houseAt(points[0].degree,edges.slice(0,12).map(x=>norm(x+asc))),0,56,22,'#f8d7a4'))
   }
   for(let i=0;i<10;i++){
    const p=positions[i],u=ease(8.5+i*.23,9.5+i*.23),highlight=!printMode&&((final?i===selected:time>=17.1?(i===focus||i===other):i===0)||hover===i);
    const r=chartSizes[i];
    layer(1-u,()=>marker(i,p,r*(1-.46*u)));
    layer(u,()=>{let rr=15+3*sin(pi*u);if(highlight)glow(...p,37,'#f5bd7577');line(point(A(i),230),p,highlight?'#e7c08f':'#a48bb570',1.1);circle(...p,rr,highlight?'#3e2e38':'#1c1b33',highlight?'#ffe1aa':'#b09ac7',highlight?2:1.3);drawAstralIcon(ctx,planetIcons[i],p,22,highlight?'#ffe2a6':'#ebcfa9')});
    targets.push([p,i,20])
   }
  }
  function choose(i){
   selected=i;
   const p=data.points[i],idx=lang==='es'?0:1;
   [...el('pieces').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   el('title').textContent=name(i)+tr(' en ',' in ')+sign(p.sign);
   el('desc').textContent=degrees(p.degree)+(p.house?' · '+houseLabel(data.combined?distinctHouses(data.combined,i):[p.house]):'')+(p.retro?tr(' · Retrógrado aparente',' · Apparent retrograde'):'');
   el('note').textContent=data.combined?combinedText(data.combined,i)+' '+attribution(data.combined,i):tr('En esta lectura, ','In this reading, ')+planets[i][idx+3]+tr(' se asocian con ',' are associated with ')+theme(p.sign)+'.'+(p.house?' '+combinedText([data],i):'');
  }
  function updateButton(){
   if(home){
    control.title=playing?tr('Pausar órbitas','Pause orbits'):tr('Animar órbitas','Play orbits');
    control.setAttribute('aria-label',control.title);
    control.innerHTML='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="'+(playing?'M5 3h3v14H5zm7 0h3v14h-3z':'M5 3.5 16 10 5 16.5Z')+'"/></svg>';
   }else control.textContent=playing?tr('Pausar','Pause'):t>=duration?tr('Ver el montaje','Play assembly'):t===0?tr('Reproducir','Play'):tr('Continuar','Resume');
  }
  function sync(){
   if(home)return;
   const k=Math.min(intro?3:5,g.phases.filter(p=>sceneAt(t)+1e-8>=p[0]).length-1);
   const n=k===4?inspecting:-1;
   if(phase!==k||n!==aspect){
    aspect=n;
    el('nav').hidden=n<0;
    el('prev').disabled=n<=0;
    el('next').textContent=n===g.steps.length-1?tr('Ver carta','View chart'):tr('Siguiente','Next');
    phase=k;hover=-1;
    const s=n>=0?g.steps[n].copy:g.phases[k].slice(3);
    if(intro){
     const introText=[
      [tr('Tu instante de nacimiento','Your moment of birth'),tr('Del Sol a la Tierra','From the Sun to Earth'),tr('Situamos la Tierra en el centro.','We place Earth at the centre.')],
      [tr('Punto de observación','Viewpoint'),tr('El cielo desde la Tierra','The sky from Earth'),tr('Cada astro ocupa la dirección que tenía al nacer.','Each body takes its direction at birth.')],
      [tr('Los signos','The signs'),tr('Sol en ','Sun in ')+sign(data.points[0].sign),tr('Dividimos el zodiaco en doce signos de 30°.','We divide the zodiac into twelve signs of 30°.')],
      [tr('Las casas','Houses'),tr('Un cielo, varias lecturas','One sky, different readings'),tr('Aquí ves un ejemplo con ','This example uses ')+methodName(data.system)+tr('. Al cambiar de sistema se mueven las casas y los astros se quedan en su sitio.','. When you switch systems the houses move and the planets stay in place.')]
     ][k];
     s.splice(0,4,...introText,'')
    }
    ['kicker','title','desc','note'].forEach((id,j)=>el(id).textContent=s[j]);
    [...el('phases').children].forEach((b,i)=>b.setAttribute('aria-current',String(i===k)));
    el('pieces').hidden=k!==5;
    if(k===5)choose(selected)
   }
   el('seek').value=t;el('clock').textContent=clock(t)+' / '+clock(duration)
  }
  function schedule(){if(!disposed&&visible&&(playing||progress<1)&&!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
  function frame(now){
   raf=0;if(!visible||(!playing&&progress>=1)||disposed||document.hidden)return;
   if(prev&&now-prev<1000/40){schedule();return}
   const dt=prev?Math.min(.1,(now-prev)/1000):0;prev=now;
   if(progress<1){
    progress=Math.min(1,progress+dt/1.65);
    draw();schedule();return
   }
   if(home)solarTime+=dt;
   else{
    t=Math.min(duration,t+dt);
    if(repeating&&t>=12){t=12;repeating=false;playing=false;updateButton()}
    if(t>=duration){playing=false;inspecting=-1;updateButton();if(intro){intro();return}}
    sync()
   }
   draw();schedule()
  }
  function seek(value,detail=-1){progress=1;inspecting=detail;repeating=false;t=Math.max(0,Math.min(duration,value));playing=false;phase=-1;prev=0;updateButton();sync();draw()}
  control.onclick=()=>{progress=1;if(!home&&!playing&&!repeating&&inspecting>=0){inspecting=-1;phase=-1}if(!home&&t>=duration){t=0;selected=0}playing=!playing;prev=0;updateButton();sync();draw();schedule()};
  if(!home){
   el('seek').max=duration;
   el('prev').onclick=()=>seek(12,Math.max(0,aspect-1));
   el('repeat').onclick=()=>{seek(8,aspect);repeating=true;control.onclick()};
   el('next').onclick=()=>aspect+1<g.steps.length?seek(12,aspect+1):seek(duration);
   g.steps.forEach((step,i)=>{
    const link=$('#aspect-jump-'+i);
    if(link)link.onclick=()=>{
     seek(12,i);
     el('play').focus({preventScroll:true});
     cv.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
    }
   });
   g.phases.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s[2];b.onclick=()=>i===4&&g.steps.length?seek(12,0):seek(i===5?duration:secondsAt(s[1]));el('phases').append(b)});
   data.points.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=astralIcon(planetIcons[i])+name(i);b.onclick=()=>{choose(i);draw()};el('pieces').append(b)});
   el('reset').onclick=()=>{selected=0;seek(0)};
   if(intro){el('end').textContent=tr('Elegir lectura','Choose reading');cv.setAttribute('aria-label',tr('Del sistema solar a las casas de tu carta.','From the solar system to the houses of your chart.'))}
   el('end').onclick=intro||(()=>seek(duration));el('seek').oninput=e=>seek(+e.target.value)
  }
  function target(e){
   const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*640-320,y=(e.clientY-b.top)/b.height*640-320;
   if(home){const front=targets.find(([p,i])=>Math.hypot(p[0]-x,p[1]-y)<=sizes[i]*1.05);if(front)return front[1]}
   const q=targets.map(([p,i,r])=>[Math.hypot(p[0]-x,p[1]-y),i,r]).filter(v=>v[0]<v[2]+4).sort((a,b)=>a[0]-b[0]);return q.length?q[0][1]:-1
  }
  cv.onpointermove=e=>{const n=home||phase===5?target(e):-1;if(n!==hover){hover=n;cv.style.cursor=hover>=0&&!home?'pointer':'default';draw()}};
  cv.onpointerleave=()=>{hover=-1;draw()};
  cv.onclick=e=>{const n=target(e);if(n>=0){if(home)hover=n;else if(phase===5)choose(n);draw()}};
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;prev=0;schedule()}):null;
  observer?.observe(cv);
  const wake=()=>{prev=0;schedule()},before=()=>{if(!home){printMode=true;draw()}},after=()=>{printMode=false;draw();wake()};
  const motionChange=()=>{if(reduce.matches){if(intro)intro();else seek(home?0:duration)}};
  document.addEventListener('visibilitychange',wake);window.addEventListener('beforeprint',before);window.addEventListener('afterprint',after);reduce.addEventListener?.('change',motionChange);
  dispose=()=>{disposed=true;observer?.disconnect();cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',wake);window.removeEventListener('beforeprint',before);window.removeEventListener('afterprint',after);reduce.removeEventListener?.('change',motionChange)};
  updateButton();sync();draw();schedule()
 }
 return {mount,stop,markup,aspectList,snapshot:()=>snapshot()}
})();
