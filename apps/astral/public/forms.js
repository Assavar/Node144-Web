"use strict";
const datePlaceholder=(language=lang)=>language==='es'?'DD/MM/AAAA':'MM/DD/YYYY';
function formatDateText(iso,language=lang){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(iso||''))return '';
 const [y,m,d]=iso.split('-');return language==='es'?[d,m,y].join('/'):[m,d,y].join('/');
}
function parseDateText(text,language=lang){
 const value=String(text||'').trim();
 if(/^\d{4}-\d{2}-\d{2}$/.test(value))return value;
 const m=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(!m)return '';
 const day=language==='es'?m[1]:m[2],month=language==='es'?m[2]:m[1];
 return [m[3],month.padStart(2,'0'),day.padStart(2,'0')].join('-');
}
function normalizeDateTyping(raw,language=lang){
 const value=String(raw||'');const complete=parseDateText(value,language);if(complete)return formatDateText(complete,language);
 const digits=value.replace(/[^0-9]/g,'').slice(0,8);
 return [digits.slice(0,2),digits.slice(2,4),digits.slice(4,8)].filter(Boolean).join('/');
}
function readDate(id){return parseDateText($('#'+id)?.value||'')}
function writeDate(id,iso){const input=$('#'+id),picker=$('#'+id+'-native');input.value=formatDateText(iso);if(picker)picker.value=iso;if(input.setCustomValidity)input.setCustomValidity('')}
function dateInput(id,value='',required=true){return '<div class="locale-date"><input type="text" inputmode="numeric" autocomplete="off" data-astral-date id="'+id+'" placeholder="'+datePlaceholder()+'" maxlength="10" value="'+esc(formatDateText(value))+'" aria-describedby="'+id+'-format" '+(required?'required':'')+'><input type="date" class="native-date-picker" id="'+id+'-native" min="1900-01-01" max="2099-12-31" value="'+esc(value)+'" aria-hidden="true" tabindex="-1"><button type="button" class="date-icon" id="'+id+'-picker" aria-label="'+tr('Abrir calendario','Open calendar')+'" title="'+tr('Abrir calendario','Open calendar')+'">'+astralIcon('calendar')+'</button></div><span class="help" id="'+id+'-format">'+datePlaceholder()+' · 1900–2099</span>'}
function wireDateInputs(){
 document.querySelectorAll('[data-astral-date]').forEach(input=>{
  const picker=$('#'+input.id+'-native'),button=$('#'+input.id+'-picker');
  const validate=()=>{const value=input.value,inputDate=parseDateText(value),isValid=validDate(inputDate);input.setCustomValidity(value&&!isValid?tr('Introduce una fecha válida en formato DD/MM/AAAA (1900–2099).','Enter a valid date in MM/DD/YYYY format (1900–2099).'):'');if(picker)picker.value=isValid?inputDate:''};
  if(picker&&button){if(typeof picker.showPicker==='function'){button.onclick=()=>{try{picker.showPicker()}catch(e){input.focus()}};picker.onchange=()=>{input.value=formatDateText(picker.value);input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}))}}else{button.hidden=true;input.classList.add('no-calendar')}};
  input.addEventListener('input',()=>{const raw=input.value,position=input.selectionStart??raw.length,atEnd=position===raw.length,digitIndex=raw.slice(0,position).replace(/[^0-9]/g,'').length;
   const formatted=normalizeDateTyping(raw);if(formatted!==raw){input.value=formatted;let caret=0,seen=0;while(caret<formatted.length&&seen<digitIndex){if(/\d/.test(formatted[caret]))seen++;caret++;}const next=atEnd?formatted.length:caret;input.setSelectionRange(next,next)}validate();
  },true);
  input.addEventListener('blur',validate);validate();
 });
}
function field(id,lab,control,full=false,help=''){return '<div class="field '+(full?'full':'')+'"><label for="'+id+'">'+lab+'</label>'+control+(help?'<span class="help">'+help+'</span>':'')+'</div>'}
function message(id,text,type='error'){const e=$(id);e.textContent=text;e.className='status '+type}
