import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {boot} from '../web/engine.js';
const bytes=file=>readFileSync(new URL(file,import.meta.url));
const v=boot(new WebAssembly.Module(bytes('../web/bongsynth.wasm')));
assert.equal(v.gs_presets(),240,'full current firmware catalog');
assert.equal(v.gs_legacy_preset_count(),129,'old browser sound indexes can still be identified');
assert.equal(v.gs_param_count(),64,'saved parameter IDs preserved');
const legacy=process.env.PARITY_WASM?boot(new WebAssembly.Module(readFileSync(process.env.PARITY_WASM))):null;
const str=(x,p)=>{const a=new Uint8Array(x.memory.buffer,p);return new TextDecoder().decode(a.subarray(0,a.indexOf(0)));};
const names=Array.from({length:240},(_,i)=>str(v,v.gs_preset_name(i)));
const oldNames=Array.from({length:129},(_,i)=>str(v,v.gs_legacy_preset_name(i)));
if(legacy)assert.deepEqual(Array.from({length:129},(_,i)=>str(legacy,legacy.gs_preset_name(i))),oldNames);
assert.equal(new Set(names).size,240,'new preset names are unique');
const {BANKS,resolveBase,CATALOG}=await import('../web/catalog.mjs');
assert.deepEqual(BANKS.flatMap(([a,b])=>Array.from({length:b-a},(_,i)=>i+a)),Array.from({length:240},(_,i)=>i));
assert.deepEqual(resolveBase(239,CATALOG,'',oldNames,names),{preset:239,presetLabel:''});
for(let i=0;i<129;i++){
 if(legacy){legacy.gs_preset(i);
 for(let p=0;p<64;p++){const original=legacy.gs_get(p);assert.ok(original>=v.gs_param_min(p)&&original<=v.gs_param_max(p),`old patch ${i} parameter ${p}`);}}
 const base=resolveBase(i,'','',oldNames,names);
 assert.equal(base.presetLabel||names[base.preset],oldNames[i]);
}
const enginePath=process.env.GC_WASM;
if(enginePath){
 const gc=new WebAssembly.Instance(new WebAssembly.Module(readFileSync(enginePath))).exports;
 for(let i=0;i<240;i++){
  assert.equal(names[i],str(gc,gc.gm_factory_name(i)));
  assert.equal(v.gs_preset(i),gc.gm_factory_mode(i));
  const params=new Int8Array(gc.memory.buffer,gc.gm_factory_params(i),64);
  assert.deepEqual(Array.from({length:64},(_,k)=>v.gs_get(k)),Array.from(params));
  v.gs_kill();v.gs_note_on(48,100);v.gs_render(128);
  const l=new Float32Array(v.memory.buffer,v.gs_left(),128);
  assert.ok(l.every(Number.isFinite));
 }
 console.log('PASS: 240 factory names, modes and 15,360 values match GhettoComputer; all 129 old presets editable.');
}
