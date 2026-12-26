/* The page of translator.html. The answers come from /api/translate; a mark is kept in this browser and in
   data/decisions.json as g:t:<from>:<text> = {v: right or wrong, a: the owner's words, q: what was shown, t: when}. */
const KEY='brahuiTranslator',FROM='brahuiTranslatorFrom';
const NAME={ur:'Urdu',en:'English',brh:'Brahui'},TO={ur:'Brahui',en:'Brahui',brh:'Urdu and English'},HINT={ur:'اردو جملہ لکھیں',en:'Type a sentence',brh:'Brahui, in Latin or Urdu letters'};
const TRY={ur:['تم کیسے ہو بھائی','میں گھر جا رہا ہوں','میرے دو بھائی ہیں'],en:['Where is your home?','Go and bring water','I have two brothers'],brh:['نی انت کیسہ','نا ارا اراڑیک اے','kaná pin ant e']};
const arabic=s=>/[\u0600-\u06ff]/.test(s),icon=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
let from='ur',marks={},dirty={},now=null,turn=0,wait,saving,show='all',sound=null;
try{marks=JSON.parse(localStorage[KEY]||'{}')}catch{}
const box=$('#in'),key=()=>`g:t:${from}:${box.value.trim().replace(/\s+/g,' ')}`,isBack=r=>from==='brh'||r.read==='brh';

/* Text box */
function shape(){const text=box.value,ar=text?arabic(text):from==='ur';box.dir=text?(ar?'rtl':'ltr'):from==='ur'?'rtl':'ltr';box.dataset.script=ar?'ar':'la';box.lang=from;
  $('#count').textContent=`${text.length} of 400 letters`;$('#clear').hidden=!text}
function setFrom(d){from=d;for(const b of $('#dir').children)b.setAttribute('aria-pressed',b.dataset.d===d);
  $('#lb').textContent=NAME[d]+' text';$('#to').textContent=TO[d];box.placeholder=HINT[d];shape();try{localStorage[FROM]=d}catch{}}
function write(text,d=from){setFrom(d);box.value=text;shape();go();box.focus()}

/* Answer */
const line=(text,lang,ar)=>text?`<div class="line"><p class="big${ar?' nast':''}" lang="${lang}"${ar?' dir="rtl"':''}>${esc(text)}</p><button class="icon bare" data-copy="${esc(text)}" aria-label="Copy" title="Copy">${icon('copy')}</button></div>`:'';
function sentence(s,back){
  if(!s.latin)return`<div class="sent"><p>No whole translation: ${s.known} of ${s.words} words are known.</p></div>`;
  const top=line(s.script,back?'ur':'brh',true),low=line(s.latin,back?'en':'brh',false);
  return`<div class="sent">${top}${low}${back&&s.byWord?`<p class="tag">${icon('info')}Word by word, not a whole sentence yet</p>`:''}${s.other?`<div class="also"><p class="soft">${esc(s.other.note)}</p>${line(s.other.script,'brh',true)}${line(s.other.latin+s.mark,'brh',false)}</div>`:''}</div>`}
function choice(o){return`<p class="mean">${esc(o.english)}${o.urdu?` · <span class="nast" lang="ur" dir="rtl">${esc(o.urdu)}</span>`:''}</p>${o.note?`<p class="note">${esc(o.note)}</p>`:''}`}
function word(w){const[o,...rest]=w.options,name=x=>x.latin===x.script?'':`<b lang="brh">${esc(x.latin)}</b>`;
  return`<li class="card word">${isBack(now)?'':`<p class="from${arabic(w.source)?' nast':''}" dir="auto">${esc(w.source)}</p>`}
<div class="pick">${o.audio?`<button class="icon bare" data-play="${esc(o.audio)}" aria-label="Listen to ${esc(o.latin)}" title="Listen">${icon('play')}</button>`:''}${name(o)}<span class="nast" lang="brh" dir="rtl">${esc(o.script)}</span></div>${choice(o)}
${rest.length?`<details><summary>${rest.length} other ${rest.length>1?'meanings or words':'meaning or word'}</summary><ul>${rest.map(x=>`<li><div class="pick">${name(x)}<span class="nast" lang="brh" dir="rtl">${esc(x.script)}</span></div>${choice(x)}</li>`).join('')}</ul></details>`:''}</li>`}
function draw(){
  const r=now,has=Boolean(r&&r.sentences.length),words=has?r.words.filter(w=>w.options.length):[];
  $('#fix').hidden=!has;$('#det').hidden=!words.length;$('#near').hidden=!(has&&r.published.length);$('#swap').disabled=!(has&&turned());
  if(!has){$('#out').innerHTML=`<p class="soft">The translation appears here as you type. Or try one:</p><div class="tries">${TRY[from].map(t=>`<button data-try="${esc(t)}" dir="auto"${arabic(t)?' class="nast"':''}>${esc(t)}</button>`).join('')}</div>`;return}
  const back=isBack(r);$('#to').textContent=back?TO.brh:TO[from];
  $('#out').innerHTML=(r.read==='brh'&&from!=='brh'?`<p class="tag info">${icon('info')}This is Brahui, so here it is in Urdu and English</p>`:'')
    +r.sentences.map(s=>sentence(s,back)).join('')
    +(r.missing.length?`<p class="gone"><span class="soft">Not in the dictionary:</span>${r.missing.map(m=>`<b dir="auto">${esc(m)}</b>`).join('')}</p>`:'');
  $('#words').innerHTML=words.map(word).join('');
  $('#books').innerHTML=r.published.map(([en,latin,script])=>`<li><p class="nast" lang="brh" dir="rtl">${esc(script)}</p><p><b lang="brh">${esc(latin)}</b></p><p class="soft">${esc(en)}</p></li>`).join('');
  judged()}
async function go(){
  const mine=++turn,text=box.value;clearTimeout(wait);
  if(!text.trim()){now=null;$('#to').textContent=TO[from];$('#out').classList.remove('wait');draw();return}
  $('#out').classList.add('wait');
  try{const r=await fetch('/api/translate',{method:'POST',body:JSON.stringify({text,direction:from})});if(!r.ok)throw 0;const answer=await r.json();if(mine!==turn)return;now=answer;draw()}
  catch{if(mine!==turn)return;now=null;draw();$('#out').innerHTML='<p>No answer from the studio. Check that it is still running, then try again.</p><button class="again" data-again>Try again</button>'}
  $('#out').classList.remove('wait')}
/** What the box would hold the other way round: the Brahui that was made, or the Urdu it was read as. */
function turned(){const s=now?.sentences||[];if(!s.length||s.some(x=>!x.script||(isBack(now)&&x.byWord&&x.words>1)))return'';const text=s.map(x=>x.script).join(' ');return text.length<=400?text:''}

/* Right or wrong */
function judged(){const m=marks[key()]||{};$('#yes').setAttribute('aria-pressed',m.v==='right');$('#no').setAttribute('aria-pressed',m.v==='wrong');
  $('#yes').disabled=!now?.sentences.every(s=>s.latin);$('#lab').hidden=m.v!=='wrong';$('#ans').value=m.a||''}
function put(v,a=''){if(!now)return;const k=key();marks[k]={v,a,q:now.sentences.map(s=>s.latin||'?').join(' '),t:Date.now()};dirty[k]=marks[k];
  try{localStorage[KEY]=JSON.stringify(marks)}catch{}clearTimeout(saving);saving=setTimeout(push,300);judged();past()}
const say=(text,bad=false)=>{$('#st').textContent=text;$('#st').classList.toggle('bad',bad)};
async function push(){const d=dirty;dirty={};if(!Object.keys(d).length)return;
  try{const r=await fetch('/api/decisions',{method:'POST',body:JSON.stringify(d)});if(!r.ok)throw 0;say('Saved')}
  catch{dirty={...d,...dirty};say('Not saved yet. Is the studio still running? It will try again.',true);saving=setTimeout(push,4000)}}
function past(){
  const all=Object.entries(marks).filter(([k,m])=>k.startsWith('g:t:')&&m.v).sort((a,b)=>b[1].t-a[1].t),count=v=>all.filter(([,m])=>m.v===v).length;
  $('#none').hidden=all.length>0;$('#which').hidden=!all.length;
  $('#which').innerHTML=[['all','All',all.length],['right','Right',count('right')],['wrong','Wrong',count('wrong')]].map(([v,name,n])=>`<button data-w="${v}" aria-pressed="${show===v}">${name} ${n}</button>`).join('');
  $('#done').innerHTML=all.filter(([,m])=>show==='all'||m.v===show).map(([k,m])=>{const text=k.slice(k.indexOf(':',4)+1),said=m.a||m.q;
    return`<li><button data-k="${esc(k)}"><span class="${m.v}">${icon(m.v==='right'?'yes':'no')}<span class="sr">${m.v==='right'?'Right':'Wrong'}</span></span><span><span dir="auto"${arabic(text)?' class="ar"':''}>${esc(text)}</span><span dir="auto" class="ans${arabic(said)?' ar':''}">${m.v==='wrong'&&m.a?'You say: ':''}${esc(said)}</span></span></button></li>`}).join('')}

/* What is pressed */
/* English in the Urdu box can only be English, and the reverse. Brahui is written in both. */
box.oninput=()=>{const ar=arabic(box.value);if(from==='en'&&ar)setFrom('ur');else if(from==='ur'&&!ar&&/[a-z]/i.test(box.value))setFrom('en');shape();
  turn++;$('#fix').hidden=true;clearTimeout(wait);if(!box.value.trim())go();else{$('#out').classList.add('wait');wait=setTimeout(go,200)}};
$('#dir').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.d!==from)write('',b.dataset.d)};
$('#clear').onclick=()=>write('');
$('#swap').onclick=()=>{const text=turned();if(text)write(text,isBack(now)?'ur':'brh')};
$('#yes').onclick=()=>put(marks[key()]?.v==='right'?'':'right');
$('#no').onclick=()=>{const m=marks[key()];if(m?.v==='wrong')put('');else{put('wrong',m?.a||'');$('#ans').focus()}};
const answer=()=>{if(now&&marks[key()]?.v==='wrong')put('wrong',$('#ans').value.trim())};
$('#ans').onchange=answer;$('#keep').onclick=answer;$('#ans').onkeydown=e=>{if(e.key==='Enter')answer()};
$('#which').onclick=e=>{const b=e.target.closest('button');if(b){show=b.dataset.w;past();$(`#which [data-w=${show}]`).focus()}};
$('#done').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,cut=k.indexOf(':',4);write(k.slice(cut+1),k.slice(4,cut));scrollTo({top:0})};
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-try],[data-copy],[data-play],[data-again]');if(!b)return;
  if(b.dataset.try)write(b.dataset.try);
  else if('again'in b.dataset)go();
  else if(b.dataset.copy){try{await navigator.clipboard.writeText(b.dataset.copy);b.innerHTML=icon('yes');b.setAttribute('aria-label','Copied');setTimeout(()=>{b.innerHTML=icon('copy');b.setAttribute('aria-label','Copy')},1500)}catch{say('This browser did not allow copying.',true)}}
  else{sound?.pause();document.querySelectorAll('.icon.on').forEach(x=>x.classList.remove('on'));sound=new Audio(`/audio/${b.dataset.play}.m4a`);b.classList.add('on');sound.onended=()=>b.classList.remove('on');sound.play().catch(()=>{b.classList.remove('on');say('That recording did not play.',true)})}});

let first='ur';try{first=localStorage[FROM]||'ur'}catch{}
setFrom(NAME[first]?first:'ur');draw();past();
(async()=>{try{const{decisions}=await(await fetch('/api/state')).json();
  for(const[k,m]of Object.entries(decisions))if(k.startsWith('g:t:')&&(!marks[k]||m.t>marks[k].t))marks[k]=m;
  for(const k in marks)if(!decisions[k]||marks[k].t>decisions[k].t)dirty[k]=marks[k];push()}catch{}past();if(now)judged()})();
