/*
  Turns a raw microphone take into a dictionary clip. Pure functions on
  Float32Array, so the same code runs in the page and in test-dsp.mjs.
  Noise is learned from the half second of silence recorded before the word.
*/
export function highpass(x,rate,fc=80){
  const w=2*Math.PI*fc/rate,a=Math.sin(w)/Math.SQRT2,c=Math.cos(w),n=1+a;
  const b0=(1+c)/2/n,b1=-(1+c)/n,a1=-2*c/n,a2=(1-a)/n,y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;
  for(let i=0;i<x.length;i++){const v=b0*x[i]+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v}return y}
function fft(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let l=2;l<=n;l<<=1){const h=l>>1,g=(inv?2:-2)*Math.PI/l;for(let k=0;k<h;k++){const wr=Math.cos(g*k),wi=Math.sin(g*k);for(let i=k;i<n;i+=l){const j=i+h,tr=re[j]*wr-im[j]*wi,ti=re[j]*wi+im[j]*wr;re[j]=re[i]-tr;im[j]=im[i]-ti;re[i]+=tr;im[i]+=ti}}}
  if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
export function denoise(x,noiseLen,{N=1024,floor=0.06,over=2.2}={}){
  const H=N/4,bins=N/2+1,win=new Float32Array(N).map((_,i)=>Math.sqrt(.5-.5*Math.cos(2*Math.PI*i/N)));
  const noise=new Float64Array(bins);let m=0;const re=new Float64Array(N),im=new Float64Array(N);
  const load=p=>{for(let i=0;i<N;i++){const k=p+i;re[i]=(k>=0&&k<x.length?x[k]:0)*win[i];im[i]=0}fft(re,im)};
  for(let p=0;p+N<=noiseLen;p+=H){load(p);for(let k=0;k<bins;k++)noise[k]+=re[k]**2+im[k]**2;m++}
  if(!m)return Float32Array.from(x);for(let k=0;k<bins;k++)noise[k]/=m;
  const y=new Float32Array(x.length),g=new Float64Array(bins).fill(floor),raw=new Float64Array(bins);
  for(let p=-N+H;p<x.length;p+=H){load(p);
    for(let k=0;k<bins;k++)raw[k]=Math.sqrt(Math.max(0,1-over*noise[k]/(re[k]**2+im[k]**2+1e-20)));
    for(let k=0;k<bins;k++){let s=0,c=0;for(let q=Math.max(0,k-2);q<=Math.min(bins-1,k+2);q++){s+=raw[q];c++}
      /* open fast so consonant onsets survive, close slowly so tails do not chatter */
      const t=Math.max(floor,s/c);g[k]=t>g[k]?.8*t+.2*g[k]:.35*t+.65*g[k];
      re[k]*=g[k];im[k]*=g[k];if(k&&k<N/2){re[N-k]=re[k];im[N-k]=-im[k]}}
    fft(re,im,true);for(let i=0;i<N;i++){const k=p+i;if(k>=0&&k<x.length)y[k]+=re[i]*win[i]/2}}
  return y}
export const rms=(x,a=0,b=x.length)=>{let s=0;for(let i=a;i<b;i++)s+=x[i]*x[i];return Math.sqrt(s/Math.max(1,b-a))};
export const db=v=>20*Math.log10(Math.max(v,1e-7));
export function speechSpan(x,rate,noiseLen){
  const F=Math.round(rate*.01),n=Math.floor(x.length/F),e=Array.from({length:n},(_,i)=>rms(x,i*F,i*F+F)),from=Math.ceil(noiseLen/F);
  const peak=Math.max(...e.slice(from),0),bg=rms(x,0,noiseLen),th=Math.max(bg*2.5,peak*.03);let a=-1,b=-1;
  for(let i=from;i<n;i++)if(e[i]>th&&(e[i+1]??0)>th){if(a<0)a=i;b=i+2}
  return a<0?null:[a*F,Math.min(x.length,b*F)]}
export function resample(x,from,to){if(from===to)return x;
  const r=from/to,cut=Math.min(1,to/from)*.94,W=16,span=Math.ceil(W/cut),y=new Float32Array(Math.floor(x.length/r));
  for(let i=0;i<y.length;i++){const c=i*r;let s=0,w=0;for(let k=Math.ceil(c-span);k<=c+span;k++){const d=(k-c)*cut,h=Math.abs(d)>=W?0:(d?Math.sin(Math.PI*d)/(Math.PI*d):1)*(.5+.5*Math.cos(Math.PI*d/W));w+=h;if(k>=0&&k<x.length)s+=x[k]*h}y[i]=s/w}return y}
export function clean(x,rate,noiseLen){
  const hp=highpass(x,rate),quiet=denoise(hp,noiseLen),span=speechSpan(quiet,rate,noiseLen);
  let peak=0,clipped=0;for(const v of x){const a=Math.abs(v);if(a>peak)peak=a;if(a>=.985)clipped++}
  if(!span)return{ok:false,problem:'No speech heard. Check the microphone and try again.'};
  const pad=Math.round(rate*.09),a=Math.max(noiseLen,span[0]-pad),b=Math.min(quiet.length,span[1]+pad*2),y=quiet.slice(a,b);
  const level=rms(quiet,span[0],span[1]);let top=0;for(const v of y)top=Math.max(top,Math.abs(v));
  const gain=Math.min(.1/level,.84/top),fi=Math.round(rate*.012),fo=Math.round(rate*.05);
  for(let i=0;i<y.length;i++)y[i]*=gain*Math.min(1,i/fi,(y.length-1-i)/fo);
  const before=db(rms(hp,span[0],span[1]))-db(rms(hp,0,noiseLen)),after=db(level)-db(rms(quiet,0,noiseLen)),warn=[];
  if(clipped>3)warn.push('Too loud: the sound is distorted. Move back a little and record again.');
  if(db(level)<-45)warn.push('Very quiet: move closer to the microphone.');
  if(before<15)warn.push('Noisy room: the word may sound thin after cleaning.');
  return{ok:true,audio:y,seconds:y.length/rate,snrBefore:before,snrAfter:after,warn}}
export function wav(x,rate){const b=new DataView(new ArrayBuffer(44+x.length*2)),t=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));
  t(0,'RIFF');b.setUint32(4,36+x.length*2,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,rate,true);b.setUint32(28,rate*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,x.length*2,true);
  for(let i=0;i<x.length;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);return new Uint8Array(b.buffer)}
