/* Shared by both pages. Plain script, so review.html also opens by double-click. */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SERVED=location.protocol.startsWith('http');
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ŧ/g,'t').replace(/đ/g,'d').replace(/ʰ/g,'h');
/* Spelling an English reader can say aloud without learning the alphabet. */
const EASY={'á':'aa','í':'ee','ú':'oo','ş':'sh','ź':'zh','c':'ch','x':'kh','ģ':'gh','ŧ':'t','đ':'d','ŕ':'r','ń':'n','ļ':'lh','ʰ':'h','-':'','=':'','.':' '};
const easy=s=>[...String(s||'').normalize('NFC').toLowerCase()].map(c=>EASY[c]??c).join('');
/* Urdu script to a spelling-proof key: letters that sound alike in Brahui collapse. */
const KEYMAP={'ق':'ک','ك':'ک','ص':'س','ث':'س','ذ':'ز','ض':'ز','ظ':'ز','ط':'ت','ح':'ہ','ه':'ہ','ھ':'ہ','ۃ':'ہ','ة':'ہ','ڷ':'ل','ں':'ن','آ':'ا','أ':'ا','إ':'ا','ي':'ی','ى':'ی','ے':'ی','ئ':'ی','ؤ':'و','ع':'','ء':'','ۓ':'ی'};
const scriptKey=s=>[...String(s||'').normalize('NFC')].filter(c=>/[\u0621-\u064a\u0671-\u06d3]/.test(c)).map(c=>KEYMAP[c]??c).join('');
const ROUGH={'ب':'b','پ':'p','ت':'t','ٹ':'ŧ','د':'d','ڈ':'đ','ک':'k','گ':'g','ف':'f','س':'s','ص':'s','ث':'s','ز':'z','ذ':'z','ض':'z','ظ':'z','ش':'ş','ژ':'ź','خ':'x','غ':'ģ','ہ':'h','ح':'h','ھ':'h','چ':'c','ج':'j','م':'m','ن':'n','ں':'ń','ل':'l','ڷ':'ļ','ر':'r','ڑ':'ŕ','ط':'t','ق':'k','ا':'á','آ':'á','ی':'í','ے':'e','و':'o','ئ':'','ؤ':'o','ع':'','ء':''};
/* Short vowels are not written in the script, so this is only ever a starting point. */
function rough(s){return s.split(/\s+/).map(w=>{const t=[...w].map((c,i)=>i===0&&c==='ا'?'a':(ROUGH[c]??''));let o='';for(const c of t){if(o&&/[^aeiouáíú]$/.test(o)&&/^[^aeiouáíúh]/.test(c))o+='a';o+=c}return o}).join(' ')}
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
