"use strict";
// Illustrative content only. This module has no access to birth data or identity.
const AstralArea=(()=>{
 const topics=[
  ['Economía','Money','venus','Ordenar mis finanzas','Review my finances','¿Qué prioridad refleja tu presupuesto actual?','Which priority does your current budget reflect?'],
  ['Amor','Love','moon','Hablar de la relación','Talk about a relationship','¿Qué te gustaría expresar y qué quieres escuchar?','What would you like to express and to hear?'],
  ['Trabajo','Career','sun','Preparar una conversación laboral','Prepare a work conversation','¿Qué logros ilustran mejor lo que quieres comunicar?','Which achievements best illustrate your point?'],
  ['Proyectos','Projects','mars','Presentar una idea','Present an idea','¿Cómo explicarías tu idea en una frase?','How would you explain your idea in one sentence?'],
  ['Hogar','Home','saturn','Planificar una mudanza','Plan a move','¿Qué necesitas para sentirte en casa?','What makes you feel at home?'],
  ['Aprendizaje','Learning','jupiter','Empezar a estudiar','Start studying','¿Qué tema despierta tu curiosidad?','What sparks your curiosity?'],
  ['Viajes','Travel','rising','Preparar un viaje','Plan a trip','¿Qué te gustaría aprender del lugar?','What would you like to learn about this place?'],
  ['Comunicación','Dialogue','mercury','Retomar una conversación','Restart a conversation','¿Qué pregunta abriría un buen diálogo?','Which question might start a good conversation?']
 ];
 let selected=0;
 const axis=()=>'<svg viewBox="0 0 360 128" class="year-art" aria-hidden="true"><defs><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f8c892" stop-opacity=".24"/><stop offset="1" stop-color="#c5a1ff" stop-opacity="0"/></linearGradient></defs>'+[25,61,97].map(y=>'<path d="M5 '+y+'h350" stroke="#cfb8fb33" stroke-dasharray="2 6"/>').join('')+'<path d="M5 95Q25 88 37 92T69 44Q84 7 103 68T144 87Q158 77 176 50T211 74Q222 105 245 88T284 39Q301 -3 318 58T355 72V120H5Z" fill="url(#mist)"/><path d="M5 95Q25 88 37 92T69 44Q84 7 103 68T144 87Q158 77 176 50T211 74Q222 105 245 88T284 39Q301 -3 318 58T355 72" fill="none" stroke="#e9c691" stroke-width="1.7"/>'+[[81,28,'#efca91'],[190,39,'#87d9d3'],[298,21,'#c4abf5']].map(([x,y,c])=>'<g transform="translate('+x+' '+y+')" stroke="'+c+'"><path d="M0 10V'+(107-y)+'" opacity=".58" stroke-dasharray="3 4"/><circle r="11" fill="#252036"/><circle r="5" fill="'+c+'"/></g>').join('')+'</svg>';
 function feature(){
  return '<a class="year-strip" href="#moment"><div><div class="eyebrow">'+tr('Próximamente · Con cuenta','Coming soon · Members')+'</div><h2>'+label('moment')+'</h2><p>'+tr('Elige un tema y descubre cómo se verán los tres momentos de tu año.','Choose a topic and preview three moments in your year.')+'</p></div>'+axis()+'<span class="secondary">'+astralIcon('lock')+tr('Ver ejemplo','View example')+'</span></a>'
 }
 function shell(title,subtitle,content){
  $('#main').innerHTML='<div class="container astral-area"><div class="intro"><div class="eyebrow">'+tr('Próximamente','Coming soon')+'</div><h1>'+title+'</h1><p>'+subtitle+'</p></div>'+content+'</div>'
 }
 function account(){
  const link=(key,icon,caption)=>'<a href="#'+key+'">'+astralIcon(icon)+'<span>'+label(key)+'<small>'+caption+'</small></span></a>';
  shell(label('account'),tr('Aquí podrás acceder a tus herramientas personales. El registro aún no está disponible.','Your personal tools will be here. Registration is not open yet.'),
   '<div class="account-grid"><section class="panel"><div class="eyebrow">'+tr('Disponible ahora','Available now')+'</div><h2>'+label('natal')+'</h2><p>'+
   tr('Calcula tu carta natal gratis y compara las interpretaciones de las casas. Puedes hacerlo sin crear una cuenta.','Get your free birth chart and compare house interpretations. No account needed.')+
   '</p><div class="actions"><a class="primary" href="#natal">'+astralIcon('sun')+tr('Ver mi carta natal','View my birth chart')+'</a></div></section>'+
   '<section class="panel access-list"><h2>'+tr('Herramientas','Tools')+'</h2>'+
   link('natal','sun',tr('Gratis · Sin registro','Free · No account'))+
   link('moment','lock',tr('Vista previa · Futuro acceso con cuenta','Preview · Future member access'))+
   '</section></div>')
 }
 function example(){
  const t=topics[selected];
  return '<div class="eyebrow">'+astralIcon('lock')+tr('Ejemplo · 12 meses','Example · 12 months')+'</div><h2>'+tr(t[3],t[4])+'</h2>'+axis()+
    '<p class="art-label">'+tr('Gráfico ilustrativo sin fechas personales','Illustration without personal dates')+'</p>'+
    '<p class="reflection">'+tr(t[5],t[6])+'</p><p>'+tr('Cuando se abra el registro, podrás consultar tres periodos según los tránsitos de tu carta natal.','Once registration opens, you’ll be able to explore three periods based on your birth chart transits.')+'</p>'+
    '<div class="actions"><a class="secondary" href="#natal">'+tr('Carta natal gratis','Free birth chart')+'</a></div>'
 }
 function moment(){
  const choices=topics.map(([es,en,icon],i)=>'<button class="topic" type="button" id="topic-'+i+'" aria-pressed="'+(i===selected)+'" aria-controls="year-output">'+astralIcon(icon)+tr(es,en)+'</button>').join('');
  shell(label('moment'),tr('Elige el tipo de decisión para ver un ejemplo de la futura lectura para usuarios registrados.','Choose a decision type to preview the upcoming reading for members.'),
   '<div class="timing-grid"><section class="panel"><h2>'+tr('¿Qué tienes en mente?','What is on your mind?')+'</h2><div class="topics">'+choices+'</div></section>'+
   '<section id="year-output" class="panel year-output" aria-live="polite">'+example()+'</section></div>'+
   '<p class="notice">'+tr('Esta muestra no usa tu carta natal. La lectura será simbólica y no sustituye el asesoramiento profesional o financiero.','This example does not use your chart. Readings will be symbolic and cannot replace professional or financial advice.')+'</p>');
  topics.forEach((_,i)=>$('#topic-'+i).onclick=()=>{
   $('#topic-'+selected).setAttribute('aria-pressed','false');
   selected=i;
   $('#topic-'+selected).setAttribute('aria-pressed','true');
   $('#year-output').innerHTML=example()
  })
 }
 return {account,moment,feature}
})();
