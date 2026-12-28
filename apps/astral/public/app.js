"use strict";
// Public modules and design previews. This catalog describes navigation only.
const catalog=[
 {key:'home',titles:['Inicio','Home'],render:home},
 {key:'natal',titles:['Carta natal','Birth chart'],render:natal},
 {key:'moment',titles:['Tu momento','Your timing'],render:AstralArea.moment},
 {key:'horoscopes',titles:['Horóscopos','Horoscopes'],render:horoscopes},
 {key:'match',titles:['Compatibilidad','Compatibility'],render:match},
 {key:'numbers',titles:['Numerología','Numerology'],render:numbers},
 {key:'account',titles:['Mi cuenta','My account'],render:AstralArea.account,secondary:true},
 {key:'about',titles:['Método y fuentes','Method & sources'],render:about,secondary:true}
];
const routes=Object.fromEntries(catalog.map(m=>[m.key,m.render]));
const navItems=catalog.filter(m=>!m.secondary).map(m=>[m.key,...m.titles]);
const label=k=>catalog.find(m=>m.key===k)?.titles[lang==='es'?0:1]||k;
const sign=i=>signNames[i][lang==='es'?0:1], theme=i=>signThemes[i][lang==='es'?0:1], pName=i=>planets[i][lang==='es'?0:1];
function nav(){
 $('#account-label').textContent=label('account');
 const accessibleTitle=k=>label(k)+(featureAccess[k] === "preview" ?tr(' · Próximamente',' · Coming soon'):'');
 $('#account-link').setAttribute('aria-label',accessibleTitle('account'));
 $('#account-link').setAttribute('aria-current',view==='account'?'page':'false');
 document.documentElement.lang=lang;$('#nav').innerHTML=navItems.map(([k,a,b])=>'<a href="#'+k+'" aria-label="'+accessibleTitle(k)+'" class="'+(view===k?'active':'')+'" '+(view===k?'aria-current="page"':'')+'>'+tr(a,b)+'</a>').join('');$('#es').setAttribute('aria-pressed',String(lang==='es'));$('#en').setAttribute('aria-pressed',String(lang==='en'));$('#disclaimer').textContent=tr('Astrología y numerología como herramientas simbólicas de reflexión y entretenimiento, no como ciencia ni predicción fiable. La carta natal se calcula en tu dispositivo.','Astrology and numerology are symbolic tools for reflection and entertainment, not science or reliable prediction. Your birth chart stays on your device.');$('#about').textContent=tr('Método y fuentes','Method & sources');}
function intro(k,sub){return '<div class="intro"><h1>'+label(k)+'</h1><p>'+sub+'</p></div>'}
function empty(es,en,descEs,descEn,glyph='star'){return '<div class="result empty"><div class="wheel-placeholder" aria-hidden="true"><b>'+astralIcon(glyph)+'</b></div><h2>'+tr(es,en)+'</h2><p>'+tr(descEs,descEn)+'</p></div>'}
function show(){
 AstralMotion.stop();
 view=location.hash.slice(1)||'home';
 if(!Object.hasOwn(routes,view))view='home';
 nav();routes[view]();wireDateInputs()
}
function home(){let cards=[
 ['natal','sun','Tu mapa del cielo al nacer: Sol, Luna, ascendente y planetas.','Your map of the sky at birth: Sun, Moon, rising sign and planets.'],
 ['horoscopes','moon','Explora las tradiciones occidental, china, egipcia, maya y védica.','Explore Western, Chinese, Egyptian, Maya and Vedic traditions.'],
 ['match','heart','Compara los signos de dos personas y descubre sus patrones simbólicos.','Compare two people’s signs and discover their symbolic patterns.'],
 ['numbers','star','Calcula tu camino de vida a partir de tu fecha de nacimiento.','Calculate your life path from your date of birth.']
 ];$('#main').innerHTML='<div class="container"><section class="hero"><div class="hero-copy"><div class="eyebrow">'+tr('Tu universo personal','Your personal universe')+'</div><h1>'+tr('El cielo, en<br><em>tu interior.</em>','The sky,<br><em>within you.</em>')+'</h1><p>'+tr('Descubre qué cuenta la posición de los astros en el momento de tu nacimiento. Explora tu carta, tus números y tus conexiones.','Discover the symbolism of the stars at the moment of your birth. Explore your chart, your numbers and your connections.')+'</p><div class="actions"><a class="primary" href="#natal">'+astralIcon('star')+tr('Carta natal gratis','Free birth chart')+'</a><a class="secondary" href="#horoscopes">'+tr('Ver horóscopos','View horoscopes')+'</a></div></div>'+$('#heroArt').innerHTML+'</section>'+AstralArea.feature()+'<div class="section-title"><h2>'+tr('Explora el universo astral','Explore the astral universe')+'</h2></div><section class="cards">'+cards.map(([k,i,es,en])=>'<a class="feature" href="#'+k+'"><span class="feature-icon">'+astralIcon(i)+'</span><h3>'+label(k)+'</h3><p>'+tr(es,en)+'</p><span class="link">'+(k==='natal'?tr('Gratis · Sin cuenta','Free · No account'):tr('Explorar','Explore'))+'</span></a>').join('')+'</section></div>';$('#solar-system').setAttribute('aria-label',tr('El Sol, los ocho planetas, la Luna y Plutón, planeta enano. Órbitas ilustrativas, sin escala.','The Sun, eight planets, the Moon and dwarf planet Pluto. Illustrative orbits, not to scale.'));AstralMotion.mount()}
// Use a locale-controlled date field instead of relying on the browser's locale.
$('#es').onclick=()=>{if(lang!=='es'){captureBirth();lang='es';show()}};$('#en').onclick=()=>{if(lang!=='en'){captureBirth();lang='en';show()}};$('#about').onclick=()=>location.hash='about';window.addEventListener('hashchange',()=>{show();window.scrollTo(0,0)});show();
