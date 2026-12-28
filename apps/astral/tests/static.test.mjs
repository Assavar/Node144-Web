import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';
import {join} from 'node:path';

const root=process.env.ASTRAL_PUBLIC_DIR||'public';
const read=file=>readFileSync(join(root,file),'utf8');
const html=read('index.html');
const js=[...html.matchAll(/script defer src="([^"]+)"/g)].map(m=>m[1]);
const css=[...html.matchAll(/rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1]);
test('Only portable public assets, no account, payment or storage integration',()=>{
 const files=['index.html',...js,...css].sort();
 assert.deepEqual(readdirSync(root).sort(),files);
 for(const file of files)assert.doesNotMatch(read(file),/chatgpt|openai|appgprj_|\/api\/|fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|indexedDB|stripe|paypal|checkout|new WebSocket/i);
 assert.doesNotMatch(read('area.js'),/previousBirth|birthCharts|previousChart|ephemeris|forecast|birthDraft/);
});
test('Public navigation and eight illustrative topics in both languages',()=>{
 const nodes=new Map();
 function find(k){
  if(!nodes.has(k))nodes.set(k,{innerHTML:'',value:'',classList:{add(){},remove(){}},addEventListener(){},setAttribute(n,v){this[n]=v},focus(){}});
  return nodes.get(k)
 }
 const ctx=vm.createContext({document:{querySelector:find,querySelectorAll:()=>[],documentElement:{}},location:{hash:'#account'},window:{addEventListener(){}}});
 for(const file of js)vm.runInContext(read(file),ctx,{filename:file});
 const run=s=>vm.runInContext(s,ctx);
 const body=()=>find('#main').innerHTML;
 for(const lang of ['es','en']){
  run("lang='"+lang+"';location.hash='#account';show()");
  assert.match(body(),lang==='es'?/Próximamente/:/Coming soon/);
  assert.match(body(),/href="#natal"/);
  assert.match(body(),/href="#moment"/);
  assert.doesNotMatch(body(),/<form|<input/);
  run("location.hash='#moment';show()");
  assert.match(body(),lang==='es'?/sin fechas personales/:/without personal dates/);
  const variants=new Set();
  for(let n=0;n<8;n++){
   find('#topic-'+n).onclick();
   assert.equal(find('#topic-'+n)['aria-pressed'],'true');
   const example=find('#year-output').innerHTML;
   assert.doesNotMatch(example,/undefined|<input|<form/);
   variants.add(example.match(/<h2>(.*?)<\/h2>/)[1])
  }
  assert.equal(variants.size,8);
  assert.match(run('AstralArea.feature()'),/href="#moment"/);
  run("location.hash='#natal';show()");
  assert.match(body(),/id="birth-form"/);
  assert.match(body(),lang==='es'?/Gratis y sin cuenta/:/Free, no account needed/);
 }
});
