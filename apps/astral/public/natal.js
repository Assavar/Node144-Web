"use strict";
function time24(raw){
 const m=/^([0-9]{1,2}):?([0-9]{2})$/.exec(raw.trim());
 return m&&Number(m[1])<24&&Number(m[2])<60?m[1].padStart(2,'0')+':'+m[2]:''
}
function captureBirth(){if(!$('#birth-date'))return;birthDraft.date=readDate('birth-date');for(let [x,id] of [['time','birth-time'],['city','city'],['lat','latitude'],['lon','longitude'],['zone','zone'],['name','person-name']])birthDraft[x]=$('#'+id)?.value||'';birthDraft.unknown=$('#unknown').checked;}
function natal(){let b=birthDraft;$('#main').innerHTML='<div class="container">'+intro('natal',tr('Gratis y sin cuenta. Introduce tus datos para descubrir el cielo en el momento en que naciste.', 'Free, no account needed. Enter your details to explore the sky at birth.'))+'<div class="workspace"><form class="panel" id="birth-form"><h2>'+tr('Datos de nacimiento','Birth details')+'</h2><p class="muted">'+tr('La hora de nacimiento permite comparar las casas. Si la desconoces, podrás consultar los astros sin casas.','Birth time lets you compare house systems. If it is unknown, you can still explore planetary positions without houses.')+'</p><div class="form-grid">'+field('person-name',tr('Nombre (opcional)','Name (optional)'),'<input id="person-name" maxlength="60" autocomplete="off" placeholder="'+tr('Tu nombre','Your name')+'" value="'+esc(b.name)+'">',true)+field('birth-date',tr('Fecha de nacimiento','Birth date'),dateInput('birth-date',b.date))+field('birth-time',tr('Hora local (24 h)','Local time (24 h)'),'<input type="text" inputmode="numeric" id="birth-time" placeholder="HH:MM" autocomplete="off" aria-describedby="birth-time-format" value="'+esc(b.time)+'" '+(b.unknown?'disabled':'required')+'><span class="help" id="birth-time-format">'+tr('De 00:00 a 23:59','From 00:00 to 23:59')+'</span>')+'</div><label class="check"><input id="unknown" type="checkbox" '+(b.unknown?'checked':'')+'>'+tr('No conozco mi hora de nacimiento','I do not know my birth time')+'</label><div class="form-grid">'+field('city',tr('Lugar de nacimiento','Birthplace'),'<input id="city" list="cities" autocomplete="off" value="'+esc(b.city)+'" placeholder="'+tr('Ej. Madrid, España','e.g. London, UK')+'" required><datalist id="cities">'+optionCity+'</datalist>',true,tr('Selecciona una ciudad sugerida o introduce coordenadas.','Choose a suggested city or enter coordinates.'))+'</div><details id="manual"><summary class="text-btn">'+tr('Introducir coordenadas y zona horaria','Enter coordinates and time zone')+'</summary><div class="form-grid">'+field('latitude',tr('Latitud','Latitude'),'<input id="latitude" type="number" step="any" min="-89.9" max="89.9" placeholder="40.4168" value="'+esc(b.lat)+'">')+field('longitude',tr('Longitud','Longitude'),'<input id="longitude" type="number" step="any" min="-180" max="180" placeholder="-3.7038" value="'+esc(b.lon)+'">')+field('zone',tr('Zona horaria IANA','IANA time zone'),'<input id="zone" placeholder="Europe/Madrid" value="'+esc(b.zone)+'" list="zones"><datalist id="zones">'+(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone').map(z=>'<option value="'+z+'"></option>').join(''):'')+'</datalist>',true,tr('Ejemplos: Europe/Madrid, America/Bogota, UTC.','Examples: Europe/London, America/New_York, UTC.'))+'</div></details><div class="status" id="birth-status" role="status" aria-live="polite"></div><button class="primary form-submit" type="submit">'+astralIcon('star')+tr('Calcular mis lecturas','Calculate my readings')+'</button><button type="button" class="text-btn" id="example">'+tr('Probar con un ejemplo','Try an example')+'</button><p class="notice icon-notice">'+astralIcon('lock')+tr('Tus datos se calculan aquí y no se envían ni guardan.','Your data is processed here and is not sent or stored.')+'</p></form><div id="chart-area">'+empty('Tu cielo te espera','Your sky awaits','Con tu fecha, hora y lugar podrás comparar cuatro lecturas y descubrir cómo se relacionan.','Enter your date, time and place to compare four readings and see how they connect.')+'</div></div></div>';
 if(b.lat||b.lon||b.zone)$('#manual').open=true;
 const clock=$('#birth-time');
 clock.oninput=()=>{
  if(/^\d{4}$/.test(clock.value))clock.value=clock.value.slice(0,2)+':'+clock.value.slice(2);
  clock.removeAttribute?.('aria-invalid')
 };
 clock.onblur=()=>{clock.value=time24(clock.value)||clock.value;captureBirth()};
 $('#unknown').onchange=()=>{$('#birth-time').disabled=$('#unknown').checked;$('#birth-time').required=!$('#unknown').checked;captureBirth()};
 $('#city').oninput=()=>{let found=findCity($('#city').value);if(found){$('#latitude').value='';$('#longitude').value='';$('#zone').value=''}};
 $('#example').onclick=()=>{$('#person-name').value=tr('Alex','Alex');writeDate('birth-date','1995-08-15');$('#birth-time').value='14:30';$('#unknown').checked=false;$('#unknown').dispatchEvent(new Event('change'));$('#city').value='Madrid, España';$('#city').dispatchEvent(new Event('input'));$('#birth-form').requestSubmit()};
 $('#birth-form').addEventListener('input',captureBirth);
 $('#birth-form').onsubmit=e=>{e.preventDefault();captureBirth();let b=birthDraft,found=findCity(b.city),lat,lon,zone;message('#birth-status','');
 if(!b.unknown){
  const valid=time24(clock.value);
  if(!valid){clock.setAttribute('aria-invalid','true');message('#birth-status',tr('Escribe una hora entre 00:00 y 23:59, por ejemplo 14:30.','Enter a time from 00:00 to 23:59, such as 14:30.'));clock.focus();return}
  b.time=clock.value=valid;
 }
 if(found){[,lat,lon,zone]=found;}else{if(!b.lat||!b.lon||!b.zone){$('#manual').open=true;message('#birth-status',tr('No encontramos esa ciudad en el catálogo. Añade latitud, longitud y zona horaria para continuar.','That city is not in our catalogue. Enter latitude, longitude and time zone to continue.'));return;}lat=Number(b.lat);lon=Number(b.lon);zone=b.zone.trim();}
 if(!b.date||!validDate(b.date)||(!b.unknown&&!b.time)){message('#birth-status',tr('Revisa la fecha y la hora.','Check your date and time.'));return;}
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>=90||Math.abs(lon)>180){message('#birth-status',tr('Introduce coordenadas válidas.','Enter valid coordinates.'));return;}
 try{let {date,ambiguous}=localToUTC(b.date,b.unknown?'12:00':b.time,zone);birthCharts=chartOptions(date,lat,lon,b.unknown);previousBirth={...b,zone,ambiguous};previousChart=b.unknown?birthCharts[0]:null;startBirth();message('#birth-status',ambiguous?tr('Carta calculada. La hora coincide con un cambio de horario; verifica la hora exacta en UTC.','Chart calculated. The time overlaps a clock change; verify the exact UTC time.'):tr('¡Tu carta está lista!','Your chart is ready!'),ambiguous?'warn':'success');$('#chart-area').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
 catch(err){message('#birth-status',err.message==='time'?tr('Esa hora local no existe debido al cambio horario. Comprueba la hora de nacimiento.','That local time does not exist due to a clock change. Check your birth time.'):tr('No se pudo interpretar la zona horaria. Comprueba el formato (por ejemplo, Europe/Madrid).','Could not interpret the time zone. Check its format (e.g. Europe/London).'));}};
 if(showingForm)return;
 if(inIntro)renderIntro();else if(previousChart)renderChart(false);else if(previousBirth&&birthCharts.length)renderChoices();
}
function findCity(s){let clean=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();return cityData.find(c=>clean(c[0])===clean(s)||clean(c[0].split(',')[0])===clean(s))}
function validDate(s){let d=new Date(s+'T00:00Z');return !isNaN(d)&&s>='1900-01-01'&&s<='2099-12-31'&&d.toISOString().slice(0,10)===s}
function degrees(x,absolute=false){
 const within=norm(x)%30;
 const m=(absolute?Math.floor(norm(x)/30)*1800:0)+Math.min(1799,Math.round(within*60));
 return Math.floor(m/60)+'° '+String(m%60).padStart(2,'0')+'′'}
function positionText(lon){
 return degrees(lon)+tr(' de ',' in ')+sign(Math.floor(lon/30))
}
let birthCharts=[];
function compareTable(charts){
 const rows=charts[0].points.map((p,i)=>{
  const varied=distinctHouses(charts,i).length>1;
  return '<tr class="'+(varied?'varied':'same')+'"><th scope="row">'+pName(i)+' <small>'+sign(p.sign)+'</small></th>'+charts.map(c=>'<td>'+c.points[i].house+'</td>').join('')+'</tr>'
 }).join('');
 return '<details class="house-details comparison"><summary>'+tr('Comparar las casas de los diez astros','Compare houses for all ten bodies')+'</summary><p>'+tr('Las filas en dorado indican cambios de casa.','Gold rows show where houses change.')+'</p><div class="matrix"><table class="table"><thead><tr><th>'+tr('Astro','Body')+'</th>'+charts.map(c=>'<th scope="col">'+methodName(c.system)+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div></details>'
}
function miniWheel(c){
 const a=x=>(180+c.asc-x)*Math.PI/180;
 const pt=(x,r)=>[42+r*Math.cos(a(x)),42+r*Math.sin(a(x))].map(n=>n.toFixed(2)).join(' ');
 const sun=c.points[0],i=sun.house-1;
 return '<svg class="mini-wheel" viewBox="0 0 84 84" fill="none" aria-hidden="true"><circle cx="42" cy="42" r="39" stroke="currentColor" opacity=".35"/><circle cx="42" cy="42" r="34" stroke="currentColor" opacity=".7"/><path d="M42 42L'+pt(c.cusps[i],34)+'A34 34 0 0 0 '+pt(c.cusps[(i+1)%12],34)+'Z" fill="currentColor" opacity=".32"/>'+c.cusps.map(x=>'<path d="M'+pt(x,15)+'L'+pt(x,34)+'" stroke="currentColor" opacity=".58"/>').join('')+'<circle cx="42" cy="42" r="15" fill="#1c1b33" stroke="currentColor"/><circle transform="translate('+pt(sun.degree,29)+')" r="4" fill="#ffda98" stroke="#1b1830"/><text x="42" y="47" fill="currentColor" font-size="15" text-anchor="middle">'+sun.house+'</text></svg>'
}
function focusResult(){
 const area=$('#chart-area');
 area.tabIndex=-1;area.focus({preventScroll:true});area.scrollIntoView({block:'start',behavior:'instant'})
}
let lastWheel=null,entryKey=Date.now(),showingForm=false,inIntro=false;
// Only the view and method go into history. Birth details stay in memory.
function entry(){
 try{return window.history?.state?.astralView}catch{return null}
}
function recordView(page,replace=false){
 try{
  const h=window.history;
  if(!h)return;
  const state={id:entryKey,page,system:previousChart?.system,combined:!!previousChart?.combined};
  h[replace?'replaceState':'pushState']({...h.state,astralView:state},'')
 }catch{/* Embedded views may restrict history. The in-page controls still work. */}
}
function startBirth(){
 entryKey++;lastWheel=null;showingForm=false;inIntro=false;
 recordView('form',true);
 if(previousBirth.unknown){recordView('reading');renderChart();return}
 recordView('choices');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)renderChoices();
 else renderIntro()
}
function renderIntro(explicit=false){
 const first=birthCharts[0];
 previousChart=null;inIntro=true;
 $('#chart-area').innerHTML='<section class="result chart-result birth-intro"><h2>'+tr('Tu cielo al nacer','Your sky at birth')+'</h2><button type="button" class="text-btn edit-birth" id="edit-birth">'+tr('Editar datos','Edit birth details')+'</button>'+AstralMotion.markup()+'</section>';
 bindBirthActions();
 const onReady=()=>{
  if(!inIntro)return;
  lastWheel=AstralMotion.snapshot();renderChoices();focusResult()
 };
 AstralMotion.mount(first,true,{onReady,explicit});
 if(explicit)focusResult()
}
function rememberWheel(){
 const frame=AstralMotion.snapshot();
 if(frame?.edges)lastWheel=frame
}
function backToChoices(){
 rememberWheel();
 const e=entry();
 if(e?.id===entryKey&&e.page==='reading'&&window.history.length>1){
  try{window.history.back();return}catch{}
 }
 renderChoices();recordView('choices',true);focusResult()
}
function openReading(c,replace=false){
 rememberWheel();previousChart=c;inIntro=false;showingForm=false;
 recordView('reading',replace);
 renderChart(false,replace&&lastWheel?lastWheel:{edges:lastWheel?.edges,selected:0});
 if(replace){
  const button=$('#wheel-'+c.system);
  button?.focus({preventScroll:true});
  const box=$('#wheel').getBoundingClientRect();
  if(box.top>window.innerHeight*.65||box.top<0)$('#wheel').scrollIntoView({block:'start',behavior:'instant'})
 }else focusResult()
}
window.addEventListener('popstate',()=>{
 if(location.hash!=='#natal'||!previousBirth||!birthCharts.length)return;
 const e=entry();
 if(!e||e.id!==entryKey)return;
 rememberWheel();inIntro=false;showingForm=e.page==='form';
 if(view!=='natal'){view='natal';nav();if(!showingForm){natal();wireDateInputs()}}
 if(showingForm){
  previousChart=null;AstralMotion.stop();natal();wireDateInputs();$('#birth-form').scrollIntoView({block:'start'});return
 }
 if(e.page==='choices')renderChoices();
 else{
  const c=birthCharts.find(x=>x.system===e.system)||birthCharts[0];
  previousChart=e.combined?{...c,combined:birthCharts}:c;
  renderChart(false,c.unknown?null:lastWheel||{selected:0})
 }
 focusResult()
});

function bindBirthActions(){
 const form=$('#birth-form'),area=$('#chart-area');
 form.hidden=true;area.parentElement.classList.add('with-chart');
 $('#edit-birth').onclick=()=>{
  AstralMotion.stop();inIntro=false;lastWheel=null;showingForm=true;previousChart=null;previousBirth=null;birthCharts=[];recordView('form',true);form.hidden=false;area.parentElement.classList.remove('with-chart');
  area.innerHTML=empty('Tu cielo te espera','Your sky awaits','Ajusta los datos para volver a calcular la carta.','Edit your details to recalculate the chart.');
  message('#birth-status','');form.scrollIntoView({block:'start'});$('#birth-date').focus({preventScroll:true})
 }
}
function renderChoices(){
 AstralMotion.stop();previousChart=null;inIntro=false;showingForm=false;
 const charts=birthCharts,b=previousBirth,first=charts[0],sun=first.points[0];
 // Prefer a third body that distinguishes readings with the same Sun and Moon.
 const variants=first.points.map((_,i)=>new Set(charts.map(c=>[c.points[0].house,c.points[1].house,c.points[i].house].join('/'))).size);
 const extra=variants.indexOf(Math.max(...variants));
 const cards=charts.map(c=>{
  const h=c.points[0].house,m=c.points[1].house;
  return '<article class="method-card '+c.system+'">'+miniWheel(c)+'<h3>'+methodName(c.system)+'</h3><div class="method-pair">'+tr('Sol · Casa ','Sun · House ')+h+'<br>'+tr('Luna · Casa ','Moon · House ')+m+(extra>1?'<br>'+pName(extra)+tr(' · Casa ',' · House ')+c.points[extra].house:'')+'</div><p>'+tr('El Sol pone el foco en ','The Sun puts the focus on ')+housePhrase([h])+tr('. La Luna señala la importancia de ','. The Moon highlights the importance of ')+housePhrase([m])+'.</p><p class="method-hint">'+methodInfo(c.system)+'</p><button class="secondary" type="button" id="read-'+c.system+'" aria-label="'+tr('Ver carta de ','View chart for ')+methodName(c.system)+'">'+tr('Ver carta','View chart')+'</button></article>'
 }).join('');
 const ready=charts.length===4;
 const intro=tr('Sol en ','Sun in ')+sign(sun.sign)+tr(' · Luna en ',' · Moon in ')+sign(first.points[1].sign)+tr(' · Ascendente en ',' · Rising sign in ')+sign(Math.floor(first.asc/30));
 $('#chart-area').innerHTML='<section class="result chart-result reading-options"><h2>'+tr('Elige tu lectura','Choose your reading')+'</h2><p class="muted">'+esc(formatDateText(b.date))+' · '+esc(b.time)+' · '+esc(b.city)+'</p><button type="button" class="text-btn edit-birth" id="edit-birth">'+tr('Editar datos','Edit birth details')+'</button><button type="button" class="text-btn replay-intro" id="replay-intro">'+tr('Repetir animación','Replay animation')+'</button><p class="common-signs">'+intro+'</p><p class="muted">'+tr('Los astros conservan su posición. Cada sistema divide la rueda de manera distinta.','The planets stay in place. Each system divides the wheel differently.')+'</p>'+(b.ambiguous?'<p class="info-box">'+tr('La hora se repite por el cambio horario. Se ha utilizado ','This local time occurs twice. The calculation uses ')+first.date.toISOString().slice(11,16)+' UTC.</p>':'')+(ready?'':'<p class="info-box">'+tr('En esta latitud solo se muestran los sistemas que pueden calcularse.','Only the systems available at this latitude are shown.')+'</p>')+'<a href="#moment" class="use-chart">'+tr('Vista previa de Tu momento','Preview Your timing')+'</a><div class="method-grid">'+cards+'</div><section class="blend-card"><div><div class="eyebrow">'+tr('Sol · ','Sun · ')+houseLabel(distinctHouses(charts,0))+'</div><h3>'+methodName('combined')+'</h3><p>'+combinedText(charts,0)+'</p></div><button class="primary" type="button" id="read-combined">'+tr('Combinar lecturas','Combine readings')+'</button></section>'+compareTable(charts)+'</section>';
 bindBirthActions();
 $('#replay-intro').onclick=()=>renderIntro(true);
 for(const c of charts)$('#read-'+c.system).onclick=()=>openReading(c);
 $('#read-combined').onclick=()=>openReading({...first,combined:charts})
}
function readingBar(c){
 if(c.unknown||!birthCharts.length)return '';
 const title=methodName(c.combined?'combined':c.system);
 const back='<button class="secondary back-choices" type="button" id="other-readings"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M17 10H3m6-6-6 6 6 6"/></svg>'+tr('Volver a las lecturas','Back to readings')+'</button>';
 const switches=birthCharts.map(other=>'<button type="button" class="secondary" aria-pressed="'+(c.system===other.system)+'" id="wheel-'+other.system+'">'+methodName(other.system)+'</button>').join('');
 const hint=c.combined?tr('La lectura sigue siendo combinada. Cambia las casas de la rueda para compararlas.','The reading stays combined. Switch the house boundaries on the wheel to compare them.'):tr('Cambia de sistema para ver cómo se mueven las casas.','Switch systems to see how the houses move.');
 return '<div class="reading-bar">'+back+'<strong>'+title+'</strong></div><p class="caption method-hint">'+hint+'</p><div class="wheel-methods" role="group" aria-label="'+tr('Sistema de casas','House system')+'">'+switches+'</div>'
}
function blendPanel(c){
 if(!c.combined)return '';
 return '<div class="blend-summary"><h3>'+tr('Sol en ','Sun in ')+sign(c.points[0].sign)+' · '+houseLabel(distinctHouses(c.combined,0))+'</h3><p>'+combinedText(c.combined,0)+'</p><p class="muted">'+attribution(c.combined,0)+'</p></div>'
}
function houseReading(c,i){
 const p=c.points[i];
 if(!p.house)return '';
 if(c.combined)return combinedText(c.combined,i)+'<small class="origins">'+attribution(c.combined,i)+'</small>';
 return houseLabel([p.house])+' · '+houseThemes[p.house-1][lang==='es'?0:1]+'. '+combinedText([c],i)
}

function houseDetails(c){
 if(!c.cusps)return '';
 const method=methodName(c.system);
 const rows=c.cusps.map((x,i)=>'<li><b>'+(i+1)+(i===0&&c.system!=='whole'?' · ASC':i===9&&['placidus','porphyry'].includes(c.system)?' · MC':'')+'</b><span>'+positionText(x)+'</span></li>').join('');
 return '<details class="house-details"><summary>'+tr('Inicio de cada casa','House cusps')+' · '+method+'</summary><p>'+methodInfo(c.system)+tr(' El Medio Cielo está en ',' The Midheaven lies at ')+positionText(c.mc)+'.</p><ol>'+rows+'</ol></details>'
}
function renderChart(autoplay=true,from=null){let c=previousChart,b=previousBirth,idx=lang==='es'?0:1,ascSign=c.asc===null?null:Math.floor(c.asc/30);
 let cards=[{title:tr('Sol','Sun'),glyph:'sun',sign:c.points[0].sign,desc:tr('Tu identidad','Your identity')},{title:tr('Luna','Moon'),glyph:'moon',sign:c.points[1].sign,desc:tr('Tu mundo emocional','Your emotional world')},{title:tr('Ascendente','Rising sign'),glyph:'rising',sign:ascSign,desc:tr('Cómo te presentas','How you present yourself')}];
 let big=cards.map(x=>'<article class="reading"><span class="glyph">'+astralIcon(x.glyph)+'</span><h3>'+x.title+'</h3><strong>'+ (x.sign===null?tr('Hora necesaria','Time required'):astralIcon(zodiacIcons[x.sign],'inline-icon')+' '+sign(x.sign))+'</strong><p>'+x.desc+'</p></article>').join('');
 $('#chart-area').innerHTML='<section class="result chart-result"><h2>'+tr('Tu carta natal','Your birth chart')+(b.name?' · '+esc(b.name):'')+'</h2><p class="muted">'+esc(formatDateText(b.date))+' · '+(b.unknown?tr('Hora desconocida','Unknown time'):esc(b.time))+' · '+esc(b.city)+'</p>'+ (b.unknown?'<div class="info-box">'+tr('Se usa mediodía local como referencia. La Luna y los planetas cercanos a un límite pueden cambiar de signo; no se calculan ascendente ni casas.','Local noon is used as a reference. The Moon and planets near sign boundaries may change sign; rising sign and houses are not calculated.')+'</div>':'')+ (b.ambiguous?'<div class="info-box">'+tr('Hora ambigua por cambio horario: el resultado corresponde a ','Ambiguous time due to clock change: result corresponds to ')+new Intl.DateTimeFormat(lang==='es'?'es-ES':'en-US',{dateStyle:'short',timeStyle:'short',hourCycle:'h23',timeZone:'UTC'}).format(c.date)+' UTC</div>':'')+'<button type="button" class="text-btn edit-birth" id="edit-birth">'+tr('Editar datos','Edit birth details')+'</button>'+readingBar(c)+AstralMotion.markup()+'<div class="legend"><span>'+tr('Posiciones','Positions')+'</span><span>'+tr('Tensión','Tension')+'</span><span>'+tr('Armonía','Harmony')+'</span></div><p class="caption">'+(c.unknown?tr('Zodiaco tropical · hora desconocida · efemérides aproximadas','Tropical zodiac · unknown birth time · approximate ephemerides'):tr('Zodiaco tropical · ','Tropical zodiac · ')+methodName(c.system)+tr(' · efemérides aproximadas',' · approximate ephemerides'))+'</p>'+blendPanel(c)+houseDetails(c)+(c.combined?compareTable(c.combined):'')+'<div class="big-three">'+big+'</div><div class="actions"><a href="#moment" class="secondary">'+tr('Tu momento · Vista previa','Your timing · Preview')+'</a><button type="button" class="secondary" id="print">'+tr('Imprimir / guardar PDF','Print / save PDF')+'</button></div><div class="divider"></div><h2>'+tr('Posiciones planetarias','Planetary positions')+'</h2><div class="matrix"><table class="table"><thead><tr><th>'+tr('Planeta','Planet')+'</th><th>'+tr('Signo','Sign')+'</th><th>'+tr('Grado','Degree')+'</th>'+(c.unknown?'':'<th>'+tr('Casa','House')+'</th>')+'</tr></thead><tbody>'+c.points.map((p,i)=>'<tr><td><span class="planet-symbol">'+astralIcon(planetIcons[i],'inline-icon')+'</span>'+pName(i)+(p.retro?' ℞':'')+'</td><td>'+astralIcon(zodiacIcons[p.sign],'inline-icon')+' '+sign(p.sign)+'</td><td>'+degrees(p.degree)+'</td>'+(c.unknown?'':'<td>'+(c.combined?listWords(distinctHouses(c.combined,i)):p.house)+'</td>')+'</tr>').join('')+'</tbody></table></div><p class="caption">'+tr('℞ = movimiento retrógrado aparente.','℞ = apparent retrograde motion.')+'</p></section><section class="result"><h2>'+tr('Lectura de tu carta','Your chart reading')+'</h2><div class="interpretations">'+c.points.map((p,i)=>'<article><h3>'+pName(i)+' '+tr('en','in')+' '+sign(p.sign)+'</h3><p>'+tr('En la interpretación astrológica, '+planets[i][3]+' se asocian aquí con '+theme(p.sign)+'.','In astrological interpretation, '+planets[i][4]+' are associated here with '+theme(p.sign)+'.')+' '+houseReading(c,i)+'</p></article>').join('')+(ascSign===null?'':'<article><h3>'+tr('Ascendente en ','Rising sign in ')+sign(ascSign)+'</h3><p>'+tr('La forma de iniciar experiencias se asocia simbólicamente con ','The way you begin experiences is symbolically associated with ')+theme(ascSign)+'.</p></article>')+'</div><div class="divider"></div>'+AstralMotion.aspectList(c)+'<p class="notice">'+tr('Los aspectos muestran relaciones angulares entre planetas. La lectura es simbólica, no determina tu personalidad ni futuro.','Aspects show angular relationships between planets. This reading is symbolic and does not determine your personality or future.')+'</p></section>';
 bindBirthActions();
 if(!c.unknown&&birthCharts.length){
  $('#other-readings').onclick=backToChoices;
  for(const other of birthCharts)$('#wheel-'+other.system).onclick=()=>{
   if(other.system!==c.system)openReading(c.combined?{...other,combined:birthCharts}:other,true)
  }
 }
 AstralMotion.mount(c,autoplay,{from});$('#print').onclick=()=>window.print();
}
