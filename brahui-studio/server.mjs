/*
  The studio's own little server: node brahui-studio/server.mjs
  It exists for two reasons a double-clicked page cannot cover: the browser only
  remembers microphone permission for a real address, and saving into this folder
  needs something that can write files. It listens on this computer only.
*/
import http from 'node:http';
import {readFile,writeFile,mkdir,rename,stat} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.dirname(HERE);
const PORT=Number(process.env.PORT||4310),REC=process.env.STUDIO_REC||path.join(HERE,'recordings'),DEC=process.env.STUDIO_DEC||path.join(HERE,'data','decisions.json');
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.wasm':'application/wasm','.m4a':'audio/mp4','.wav':'audio/wav'};
const MOUNT=[['/audio/',path.join(ROOT,'public/brahui/audio')],['/ffmpeg/',path.join(ROOT,'node_modules/@ffmpeg/ffmpeg/dist/esm')],['/ffcore/',path.join(ROOT,'node_modules/@ffmpeg/core/dist/esm')],['/recordings/',REC],['/',HERE]];
const readJson=async(f,d)=>{let t;try{t=await readFile(f,'utf8')}catch(e){if(e.code==='ENOENT')return d;throw e}return JSON.parse(t)};
const save=async(f,s)=>{await mkdir(path.dirname(f),{recursive:true});await writeFile(f+'.tmp',s);await rename(f+'.tmp',f)};
const body=async(q,max)=>{const p=[];let n=0;for await(const c of q){if((n+=c.length)>max)throw Object.assign(new Error('Too large'),{status:413});p.push(c)}return Buffer.concat(p)};
/* One write at a time, or two quick saves could each read the old index and drop the other's word. */
let chain=Promise.resolve();const queue=f=>{const r=chain.then(f);chain=r.catch(()=>{});return r};
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ŧ/g,'tt').replace(/đ/g,'dd').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,48);
http.createServer(async(q,s)=>{
  const send=(c,o)=>{s.writeHead(c,{'content-type':'application/json'});s.end(JSON.stringify(o))};
  try{
    const host=q.headers.host;if(host!==`localhost:${PORT}`&&host!==`127.0.0.1:${PORT}`)return send(403,{error:'This server only answers this computer.'});
    if(q.headers.origin&&q.headers.origin!==`http://${host}`)return send(403,{error:'Blocked: another site asked.'});
    const u=new URL(q.url,`http://${host}`),p=decodeURIComponent(u.pathname);
    if(p==='/api/state')return send(200,{decisions:await readJson(DEC,{}),recordings:await readJson(path.join(REC,'index.json'),{})});
    if(p==='/api/translate'&&q.method==='POST'){const{text,direction}=JSON.parse(await body(q,1e4));if(typeof text!=='string'||text.length>400||!['en','ur','brh'].includes(direction))return send(400,{error:'Up to 400 letters of English, Urdu or Brahui.'});
      return send(200,(await import('./translator.mjs')).say(text,direction))}
    if(p==='/api/decisions'&&q.method==='POST'){const add=JSON.parse(await body(q,2e7));
      return send(200,await queue(async()=>{const cur=await readJson(DEC,{});for(const[k,v]of Object.entries(add))if(!cur[k]||(v.t||0)>=(cur[k].t||0))cur[k]=v;await save(DEC,JSON.stringify(cur,null,1));return{saved:Object.keys(cur).length}}))}
    if(p==='/api/recording'&&q.method==='POST'){const d=JSON.parse(await body(q,6e7));
      if(!d.english?.trim()||!d.brahui?.trim()||!d.raw||!d.clean)return send(400,{error:'English word, Brahui word and sound are all needed.'});
      return send(200,await queue(async()=>{const at=new Date().toISOString(),h=[...(d.english+'|'+d.brahui)].reduce((a,c)=>(Math.imul(a^c.codePointAt(0),16777619)>>>0),2166136261).toString(16).padStart(8,'0');
        const name=`${slug(d.english)||'word'}__${slug(d.brahui)||'brahui'}__${h}`,f={raw:`raw/${name}__${at.replace(/\D/g,'').slice(0,14)}.wav`,clean:`clean/${name}.wav`};
        for(const k of['raw','clean'])await save(path.join(REC,f[k]),Buffer.from(d[k],'base64'));
        if(d.clip){f.clip=`clip/${name}.m4a`;await save(path.join(REC,f.clip),Buffer.from(d.clip,'base64'))}
        const ix=await readJson(path.join(REC,'index.json'),{}),{raw,clean,clip,...meta}=d;ix[`${d.english}|${d.brahui}`]={...meta,files:f,at};
        await save(path.join(REC,'index.json'),JSON.stringify(ix,null,1));
        await save(path.join(REC,'dataset.jsonl'),Object.values(ix).map(r=>JSON.stringify({audio:r.files.clean,brahui_latin:r.brahui,brahui_script:r.script,english:r.english,seconds:r.seconds})).join('\n')+'\n');
        return{key:`${d.english}|${d.brahui}`,entry:ix[`${d.english}|${d.brahui}`]}}))}
    if(q.method!=='GET')return send(405,{error:'Not supported'});
    const[m,dir]=MOUNT.find(([m])=>p.startsWith(m)),file=path.resolve(dir,p==='/'?'record.html':p.slice(m.length));
    if(file!==dir&&!file.startsWith(dir+path.sep))return send(403,{error:'Outside the studio folder'});
    const st=await stat(file).catch(()=>null);if(!st?.isFile())return send(404,{error:'Not found: '+p});
    const head={'content-type':TYPE[path.extname(file)]||'application/octet-stream','accept-ranges':'bytes','cache-control':/vendor|models|ffcore/.test(p)?'max-age=86400':'no-store','cross-origin-opener-policy':'same-origin','cross-origin-embedder-policy':'require-corp','cross-origin-resource-policy':'same-origin'};
    const r=/^bytes=(\d+)-(\d*)$/.exec(q.headers.range||'');
    if(r&&+r[1]<st.size){const end=Math.min(r[2]?+r[2]:st.size-1,st.size-1);s.writeHead(206,{...head,'content-length':end-r[1]+1,'content-range':`bytes ${r[1]}-${end}/${st.size}`});return createReadStream(file,{start:+r[1],end}).pipe(s)}
    s.writeHead(200,{...head,'content-length':st.size});createReadStream(file).pipe(s);
  }catch(e){if(!s.headersSent)send(e.status||500,{error:e.message});else s.destroy()}
}).on('error',e=>{console.log(e.code==='EADDRINUSE'?'The studio is already running. Use the page that just opened; you can close this window.':e.message);process.exitCode=1}).listen(PORT,'127.0.0.1',()=>{console.log(`Brahui studio\n  Record voices:  http://localhost:${PORT}/record.html\n  Mark words:     http://localhost:${PORT}/review.html\n  Translator:     http://localhost:${PORT}/translator.html`);import('./translator.mjs').catch(e=>console.log('The translator did not load: '+e.message))});
