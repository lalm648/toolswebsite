/* Brahui speech to Urdu-style script, entirely on this computer. Nothing is uploaded. */
import {pipeline,env} from './vendor/tf/package/dist/transformers.min.js';
env.allowRemoteModels=false;env.allowLocalModels=true;env.localModelPath='/models/'/* a full http address here is silently not looked up */;env.useBrowserCache=false;
env.backends.onnx.wasm.wasmPaths=new URL('./vendor/ort/package/dist/',import.meta.url).href;
let asr;
onmessage=async({data})=>{try{
  asr??=pipeline('automatic-speech-recognition','brahui-asr',{dtype:'q8',device:'wasm'});
  const p=await asr;if(data.warm)return postMessage({ready:true});
  postMessage({id:data.id,text:(await p(data.audio)).text})}
  catch(e){asr=undefined;postMessage({id:data.id,error:String(e?.message||e)})}};
