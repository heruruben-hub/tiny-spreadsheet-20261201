import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const e1='#VALUE!',e2='#DIV/0!',e3='#REF!',e4='#NAME?',e5='#N/A',e6='#NUM!';
const E=x=>({e:x}),K=v=>v&&v.e,G=x=>Number.isFinite(x)?x:E(e6);
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(X)];let i=0;
const o=v=>t[i]?.[5]===v;
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const cc=m=>{let a=p();while(Q[t[i]?.[5]]>=m){const o=t[i++][5];a=['b',o,a,cc(Q[o]+1)]}return a};
const r=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,c=a]=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return c===a?['r',a[0],a[1]]:['R',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}
if(x[4]){const w=x[4].toUpperCase(),A=[];if(!o('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['N',w];for(i++;!o(')');i+=o(',')?1:0)A.push(cc(1));i++;return['f',w,A]}
const e=cc(1);i++;return e};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:r();
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
return cc(1)}
const EM=Date.UTC(1899,11,30);
const DS=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-EM)/864e5);
const DC=s=>new Date(EM+s*864e5);
function S(s){
const M=new Map(),Y=[];
for(const l of s.split('\n')){if(!l)continue;const[f,x]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),v={c,r,f};
if(x[0]==='='){v.a=P(x.slice(1));Y.push(v)}else v.v=x[0]==="'"?x.slice(1):x==='TRUE'?true:x==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
M.set(r*32+c,v)}
const N=(n,a)=>{const q=[n];while(q.length){const x=q.pop(),k=x[0];if(k==='r')a.push([x[1],x[2],x[1],x[2]]);else if(k==='R')a.push([x[1],x[2],x[3],x[4]]);else if(k==='b')q.push(x[2],x[3]);else if(k==='u')q.push(x[2]);else if(k==='p')q.push(x[1]);else if(k==='f')q.push(...x[2])}};
const F=[...M.values()].filter(x=>x.a);
const dp=f=>{const a=[];N(f.a,a);const o=[];for(const q of a)for(const g of F)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.push(g);return o};
const H=new Set();
for(const f of F){const a=new Set([f]),t=dp(f);while(t.length){const w=t.pop();if(w===f){H.add(f);break}if(!a.has(w)){a.add(w);t.push(...dp(w))}}}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(K(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);return m===null?E(e1):m[2]?+m[1]/100:+m[1]};
const tt=v=>typeof v==='string'?v:v===null?'':K(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const tb=v=>{if(typeof v!=='string')return typeof v==='boolean'?v:K(v)?v:v===null?false:v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(e1)};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const od=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const gv=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(H.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]==='R'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cf=g=>{const o=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)o.push(gv(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const g=rc(n);if(g){for(const v of cf(g)){if(K(v))return v;typeof v==='number'&&o.push(v)}}else{const v=tn(ev(n));if(K(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;const w=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||rk(x)!==w)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>{const v=tn(ev(x));return K(v)?v:Math.trunc(v)};
const pt=(a,k)=>{let n=tn(ev(a[0]));if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(e6);const d=DC(n);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sd=(a,l)=>{const t=tt(ev(a[0]));if(K(t))return t;const n=a.length===2?wn(a[1]):1;if(K(n))return n;if(n<0)return E(e1);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const ag=f=>a=>{const x=nm(a);return K(x)?x:f(x)};
const FN={
SUM:ag(x=>G(x.reduce((s,n)=>s+n,0))),
AVERAGE:ag(x=>x.length?G(x.reduce((s,n)=>s+n,0)/x.length):E(e2)),
MIN:ag(x=>x.length?x.reduce((m,n)=>n<m?n:m):0),
MAX:ag(x=>x.length?x.reduce((m,n)=>n>m?n:m):0),
COUNT:a=>{let n=0;for(const x of a){const g=rc(x);if(g){for(const v of cf(g))n+=typeof v==='number'}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!K(tn(v)))}}return n},
IF:a=>{const c=tb(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return E(e5);const g=rc(a[1]);if(!g)return E(e1);const c=wn(a[2]);if(K(c))return c;const p=a.length===4?tb(ev(a[3])):true;if(K(p))return p;if(c<1)return E(e1);if(c>g[2]-g[0]+1)return E(e3);const k=lk(v,cf([g[0],g[1],g[0],g[3]]),p?1:0);if(k<0)return E(e5);return gv(g[0]+c-1,g[1]+k)},
INDEX:a=>{const g=rc(a[0]);if(!g)return E(e1);let r=wn(a[1]);if(K(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(K(c))return c}else if(g[1]===g[3]&&g[2]>g[0]){c=r;r=1}if(r<1||c<1)return E(e1);if(r>g[3]-g[1]+1||c>g[2]-g[0]+1)return E(e3);return gv(g[0]+c-1,g[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return E(e5);const g=rc(a[1]);if(!g)return E(e1);let t=1;if(a.length===3){t=wn(a[2]);if(K(t))return t;t=Math.sign(t)}if(g[1]!==g[3]&&g[0]!==g[2])return E(e5);const k=lk(v,cf(g),t);return k<0?E(e5):k+1},
CONCAT:a=>{let s='';for(const x of a){const g=rc(x),q=g?cf(g):[ev(x)];for(const v of q){const t=tt(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{const p=a.map(wn),e=p.find(K);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return E(e6);const o=y*12+m-1,z=Math.floor(o/12),s=DS(z,o-z*12+1,1)+d-1;return!(s>=61&&s<=2958465)?E(e6):s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function bn(o,a,b){if(o==='&'){const s=tt(a);if(K(s))return s;const t=tt(b);return K(t)?t:s+t}
if('=<><=>='.includes(o)){if(K(a))return a;if(K(b))return b;const r=od(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=tn(a);if(K(x))return x;const y=tn(b);if(K(y))return y;
if(o==='/')return y===0?E(e2):G(x/y);
if(o==='^'){if(x===0)return y===0?E(e6):y<0?E(e2):0;const p=Math.pow(x,y);return Number.isNaN(p)?E(e6):G(p)}
return G(o==='+'?x+y:o==='-'?x-y:x*y)}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return gv(n[1],n[2]);
case'R':return E(e1);
case'N':return E(e4);
case'u':{if(n[1]==='+')return ev(n[2]);const x=tn(ev(n[2]));return K(x)?x:x===0?0:-x}
case'p':{const x=tn(ev(n[1]));return K(x)?x:x/100}
case'f':{const f=FN[n[1]];if(!f)return E(e4);const r=AR[n[1]];if(r&&(n[2].length<~~(r/10)||n[2].length>r%10))return E(e1);return f(n[2])}
default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>K(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v===0?0:v);
return Y.map(x=>`${x.f}\t${fm(gv(x.c,x.r))}\n`).join('')}
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',S(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
