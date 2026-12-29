// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Ki=Object.create;var Sn=Object.defineProperty;var Gi=Object.getOwnPropertyDescriptor;var Hi=Object.getOwnPropertyNames;var Wi=Object.getPrototypeOf,Yi=Object.prototype.hasOwnProperty;var te=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Qi=(e,n)=>{for(var t in n)Sn(e,t,{get:n[t],enumerable:!0})},Xt=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of Hi(n))!Yi.call(e,a)&&a!==t&&Sn(e,a,{get:()=>n[a],enumerable:!(r=Gi(n,a))||r.enumerable});return e};var Zt=(e,n,t)=>(t=e!=null?Ki(Wi(e)):{},Xt(n||!e||!e.__esModule?Sn(t,"default",{value:e,enumerable:!0}):t,e)),Ji=e=>Xt(Sn({},"__esModule",{value:!0}),e);var nr=te((Bo,er)=>{er.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var De=te(We=>{var et,Xi=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];We.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};We.getSymbolTotalCodewords=function(n){return Xi[n]};We.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n};We.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');et=n};We.isKanjiModeEnabled=function(){return typeof et<"u"};We.toSJIS=function(n){return et(n)}});var Cn=te(Te=>{Te.L={bit:1};Te.M={bit:0};Te.Q={bit:3};Te.H={bit:2};function Zi(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return Te.L;case"m":case"medium":return Te.M;case"q":case"quartile":return Te.Q;case"h":case"high":return Te.H;default:throw new Error("Unknown EC Level: "+e)}}Te.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4};Te.from=function(n,t){if(Te.isValid(n))return n;try{return Zi(n)}catch{return t}}});var ir=te((Do,rr)=>{function tr(){this.buffer=[],this.length=0}tr.prototype={get:function(e){let n=Math.floor(e/8);return(this.buffer[n]>>>7-e%8&1)===1},put:function(e,n){for(let t=0;t<n;t++)this.putBit((e>>>n-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){let n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),e&&(this.buffer[n]|=128>>>this.length%8),this.length++}};rr.exports=tr});var or=te(($o,ar)=>{function un(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}un.prototype.set=function(e,n,t,r){let a=e*this.size+n;this.data[a]=t,r&&(this.reservedBit[a]=!0)};un.prototype.get=function(e,n){return this.data[e*this.size+n]};un.prototype.xor=function(e,n,t){this.data[e*this.size+n]^=t};un.prototype.isReserved=function(e,n){return this.reservedBit[e*this.size+n]};ar.exports=un});var sr=te(Nn=>{var ea=De().getSymbolSize;Nn.getRowColCoords=function(n){if(n===1)return[];let t=Math.floor(n/7)+2,r=ea(n),a=r===145?26:Math.ceil((r-13)/(2*t-2))*2,o=[r-7];for(let s=1;s<t-1;s++)o[s]=o[s-1]-a;return o.push(6),o.reverse()};Nn.getPositions=function(n){let t=[],r=Nn.getRowColCoords(n),a=r.length;for(let o=0;o<a;o++)for(let s=0;s<a;s++)o===0&&s===0||o===0&&s===a-1||o===a-1&&s===0||t.push([r[o],r[s]]);return t}});var ur=te(lr=>{var na=De().getSymbolSize,dr=7;lr.getPositions=function(n){let t=na(n);return[[0,0],[t-dr,0],[0,t-dr]]}});var cr=te(ie=>{ie.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var Ye={N1:3,N2:3,N3:40,N4:10};ie.isValid=function(n){return n!=null&&n!==""&&!isNaN(n)&&n>=0&&n<=7};ie.from=function(n){return ie.isValid(n)?parseInt(n,10):void 0};ie.getPenaltyN1=function(n){let t=n.size,r=0,a=0,o=0,s=null,l=null;for(let d=0;d<t;d++){a=o=0,s=l=null;for(let f=0;f<t;f++){let c=n.get(d,f);c===s?a++:(a>=5&&(r+=Ye.N1+(a-5)),s=c,a=1),c=n.get(f,d),c===l?o++:(o>=5&&(r+=Ye.N1+(o-5)),l=c,o=1)}a>=5&&(r+=Ye.N1+(a-5)),o>=5&&(r+=Ye.N1+(o-5))}return r};ie.getPenaltyN2=function(n){let t=n.size,r=0;for(let a=0;a<t-1;a++)for(let o=0;o<t-1;o++){let s=n.get(a,o)+n.get(a,o+1)+n.get(a+1,o)+n.get(a+1,o+1);(s===4||s===0)&&r++}return r*Ye.N2};ie.getPenaltyN3=function(n){let t=n.size,r=0,a=0,o=0;for(let s=0;s<t;s++){a=o=0;for(let l=0;l<t;l++)a=a<<1&2047|n.get(s,l),l>=10&&(a===1488||a===93)&&r++,o=o<<1&2047|n.get(l,s),l>=10&&(o===1488||o===93)&&r++}return r*Ye.N3};ie.getPenaltyN4=function(n){let t=0,r=n.data.length;for(let o=0;o<r;o++)t+=n.data[o];return Math.abs(Math.ceil(t*100/r/5)-10)*Ye.N4};function ta(e,n,t){switch(e){case ie.Patterns.PATTERN000:return(n+t)%2===0;case ie.Patterns.PATTERN001:return n%2===0;case ie.Patterns.PATTERN010:return t%3===0;case ie.Patterns.PATTERN011:return(n+t)%3===0;case ie.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(t/3))%2===0;case ie.Patterns.PATTERN101:return n*t%2+n*t%3===0;case ie.Patterns.PATTERN110:return(n*t%2+n*t%3)%2===0;case ie.Patterns.PATTERN111:return(n*t%3+(n+t)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}ie.applyMask=function(n,t){let r=t.size;for(let a=0;a<r;a++)for(let o=0;o<r;o++)t.isReserved(o,a)||t.xor(o,a,ta(n,o,a))};ie.getBestMask=function(n,t){let r=Object.keys(ie.Patterns).length,a=0,o=1/0;for(let s=0;s<r;s++){t(s),ie.applyMask(s,n);let l=ie.getPenaltyN1(n)+ie.getPenaltyN2(n)+ie.getPenaltyN3(n)+ie.getPenaltyN4(n);ie.applyMask(s,n),l<o&&(o=l,a=s)}return a}});var tt=te(nt=>{var $e=Cn(),Tn=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],En=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];nt.getBlocksCount=function(n,t){switch(t){case $e.L:return Tn[(n-1)*4+0];case $e.M:return Tn[(n-1)*4+1];case $e.Q:return Tn[(n-1)*4+2];case $e.H:return Tn[(n-1)*4+3];default:return}};nt.getTotalCodewordsCount=function(n,t){switch(t){case $e.L:return En[(n-1)*4+0];case $e.M:return En[(n-1)*4+1];case $e.Q:return En[(n-1)*4+2];case $e.H:return En[(n-1)*4+3];default:return}}});var pr=te(In=>{var cn=new Uint8Array(512),_n=new Uint8Array(256);(function(){let n=1;for(let t=0;t<255;t++)cn[t]=n,_n[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)cn[t]=cn[t-255]})();In.log=function(n){if(n<1)throw new Error("log("+n+")");return _n[n]};In.exp=function(n){return cn[n]};In.mul=function(n,t){return n===0||t===0?0:cn[_n[n]+_n[t]]}});var fr=te(pn=>{var rt=pr();pn.mul=function(n,t){let r=new Uint8Array(n.length+t.length-1);for(let a=0;a<n.length;a++)for(let o=0;o<t.length;o++)r[a+o]^=rt.mul(n[a],t[o]);return r};pn.mod=function(n,t){let r=new Uint8Array(n);for(;r.length-t.length>=0;){let a=r[0];for(let s=0;s<t.length;s++)r[s]^=rt.mul(t[s],a);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r};pn.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let r=0;r<n;r++)t=pn.mul(t,new Uint8Array([1,rt.exp(r)]));return t}});var hr=te((Go,gr)=>{var mr=fr();function it(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}it.prototype.initialize=function(n){this.degree=n,this.genPoly=mr.generateECPolynomial(this.degree)};it.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(n.length+this.degree);t.set(n);let r=mr.mod(t,this.genPoly),a=this.degree-r.length;if(a>0){let o=new Uint8Array(this.degree);return o.set(r,a),o}return r};gr.exports=it});var at=te(vr=>{vr.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40}});var ot=te(ze=>{var br="[0-9]+",ra="[A-Z $%*+\\-./:]+",fn="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";fn=fn.replace(/u/g,"\\u");var ia="(?:(?![A-Z0-9 $%*+\\-./:]|"+fn+`)(?:.|[\r
    ]))+`;ze.KANJI=new RegExp(fn,"g");ze.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");ze.BYTE=new RegExp(ia,"g");ze.NUMERIC=new RegExp(br,"g");ze.ALPHANUMERIC=new RegExp(ra,"g");var aa=new RegExp("^"+fn+"$"),oa=new RegExp("^"+br+"$"),sa=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");ze.testKanji=function(n){return aa.test(n)};ze.testNumeric=function(n){return oa.test(n)};ze.testAlphanumeric=function(n){return sa.test(n)}});var qe=te(fe=>{var da=at(),st=ot();fe.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};fe.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};fe.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};fe.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};fe.MIXED={bit:-1};fe.getCharCountIndicator=function(n,t){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!da.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?n.ccBits[0]:t<27?n.ccBits[1]:n.ccBits[2]};fe.getBestModeForData=function(n){return st.testNumeric(n)?fe.NUMERIC:st.testAlphanumeric(n)?fe.ALPHANUMERIC:st.testKanji(n)?fe.KANJI:fe.BYTE};fe.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")};fe.isValid=function(n){return n&&n.bit&&n.ccBits};function la(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return fe.NUMERIC;case"alphanumeric":return fe.ALPHANUMERIC;case"kanji":return fe.KANJI;case"byte":return fe.BYTE;default:throw new Error("Unknown mode: "+e)}}fe.from=function(n,t){if(fe.isValid(n))return n;try{return la(n)}catch{return t}}});var Sr=te(Qe=>{var Mn=De(),ua=tt(),xr=Cn(),Ue=qe(),dt=at(),yr=7973,wr=Mn.getBCHDigit(yr);function ca(e,n,t){for(let r=1;r<=40;r++)if(n<=Qe.getCapacity(r,t,e))return r}function kr(e,n){return Ue.getCharCountIndicator(e,n)+4}function pa(e,n){let t=0;return e.forEach(function(r){let a=kr(r.mode,n);t+=a+r.getBitsLength()}),t}function fa(e,n){for(let t=1;t<=40;t++)if(pa(e,t)<=Qe.getCapacity(t,n,Ue.MIXED))return t}Qe.from=function(n,t){return dt.isValid(n)?parseInt(n,10):t};Qe.getCapacity=function(n,t,r){if(!dt.isValid(n))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=Ue.BYTE);let a=Mn.getSymbolTotalCodewords(n),o=ua.getTotalCodewordsCount(n,t),s=(a-o)*8;if(r===Ue.MIXED)return s;let l=s-kr(r,n);switch(r){case Ue.NUMERIC:return Math.floor(l/10*3);case Ue.ALPHANUMERIC:return Math.floor(l/11*2);case Ue.KANJI:return Math.floor(l/13);case Ue.BYTE:default:return Math.floor(l/8)}};Qe.getBestVersionForData=function(n,t){let r,a=xr.from(t,xr.M);if(Array.isArray(n)){if(n.length>1)return fa(n,a);if(n.length===0)return 1;r=n[0]}else r=n;return ca(r.mode,r.getLength(),a)};Qe.getEncodedBits=function(n){if(!dt.isValid(n)||n<7)throw new Error("Invalid QR Code version");let t=n<<12;for(;Mn.getBCHDigit(t)-wr>=0;)t^=yr<<Mn.getBCHDigit(t)-wr;return n<<12|t}});var Er=te(Tr=>{var lt=De(),Nr=1335,ma=21522,Cr=lt.getBCHDigit(Nr);Tr.getEncodedBits=function(n,t){let r=n.bit<<3|t,a=r<<10;for(;lt.getBCHDigit(a)-Cr>=0;)a^=Nr<<lt.getBCHDigit(a)-Cr;return(r<<10|a)^ma}});var Ir=te((Xo,_r)=>{var ga=qe();function rn(e){this.mode=ga.NUMERIC,this.data=e.toString()}rn.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};rn.prototype.getLength=function(){return this.data.length};rn.prototype.getBitsLength=function(){return rn.getBitsLength(this.data.length)};rn.prototype.write=function(n){let t,r,a;for(t=0;t+3<=this.data.length;t+=3)r=this.data.substr(t,3),a=parseInt(r,10),n.put(a,10);let o=this.data.length-t;o>0&&(r=this.data.substr(t),a=parseInt(r,10),n.put(a,o*3+1))};_r.exports=rn});var Rr=te((Zo,Mr)=>{var ha=qe(),ut=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function an(e){this.mode=ha.ALPHANUMERIC,this.data=e}an.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};an.prototype.getLength=function(){return this.data.length};an.prototype.getBitsLength=function(){return an.getBitsLength(this.data.length)};an.prototype.write=function(n){let t;for(t=0;t+2<=this.data.length;t+=2){let r=ut.indexOf(this.data[t])*45;r+=ut.indexOf(this.data[t+1]),n.put(r,11)}this.data.length%2&&n.put(ut.indexOf(this.data[t]),6)};Mr.exports=an});var Ar=te((es,Pr)=>{var va=qe();function on(e){this.mode=va.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}on.getBitsLength=function(n){return n*8};on.prototype.getLength=function(){return this.data.length};on.prototype.getBitsLength=function(){return on.getBitsLength(this.data.length)};on.prototype.write=function(e){for(let n=0,t=this.data.length;n<t;n++)e.put(this.data[n],8)};Pr.exports=on});var Br=te((ns,Or)=>{var ba=qe(),xa=De();function sn(e){this.mode=ba.KANJI,this.data=e}sn.getBitsLength=function(n){return n*13};sn.prototype.getLength=function(){return this.data.length};sn.prototype.getBitsLength=function(){return sn.getBitsLength(this.data.length)};sn.prototype.write=function(e){let n;for(n=0;n<this.data.length;n++){let t=xa.toSJIS(this.data[n]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
    Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),e.put(t,13)}};Or.exports=sn});var Lr=te((ts,ct)=>{"use strict";var mn={single_source_shortest_paths:function(e,n,t){var r={},a={};a[n]=0;var o=mn.PriorityQueue.make();o.push(n,0);for(var s,l,d,f,c,h,g,b,p;!o.empty();){s=o.pop(),l=s.value,f=s.cost,c=e[l]||{};for(d in c)c.hasOwnProperty(d)&&(h=c[d],g=f+h,b=a[d],p=typeof a[d]>"u",(p||b>g)&&(a[d]=g,o.push(d,g),r[d]=l))}if(typeof t<"u"&&typeof a[t]>"u"){var v=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(v)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var t=[],r=n,a;r;)t.push(r),a=e[r],r=e[r];return t.reverse(),t},find_path:function(e,n,t){var r=mn.single_source_shortest_paths(e,n,t);return mn.extract_shortest_path_from_predecessor_list(r,t)},PriorityQueue:{make:function(e){var n=mn.PriorityQueue,t={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(t[r]=n[r]);return t.queue=[],t.sorter=e.sorter||n.default_sorter,t},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var t={value:e,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof ct<"u"&&(ct.exports=mn)});var Vr=te(dn=>{var ee=qe(),$r=Ir(),qr=Rr(),Ur=Ar(),Fr=Br(),gn=ot(),Rn=De(),wa=Lr();function zr(e){return unescape(encodeURIComponent(e)).length}function hn(e,n,t){let r=[],a;for(;(a=e.exec(t))!==null;)r.push({data:a[0],index:a.index,mode:n,length:a[0].length});return r}function jr(e){let n=hn(gn.NUMERIC,ee.NUMERIC,e),t=hn(gn.ALPHANUMERIC,ee.ALPHANUMERIC,e),r,a;return Rn.isKanjiModeEnabled()?(r=hn(gn.BYTE,ee.BYTE,e),a=hn(gn.KANJI,ee.KANJI,e)):(r=hn(gn.BYTE_KANJI,ee.BYTE,e),a=[]),n.concat(t,r,a).sort(function(s,l){return s.index-l.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function pt(e,n){switch(n){case ee.NUMERIC:return $r.getBitsLength(e);case ee.ALPHANUMERIC:return qr.getBitsLength(e);case ee.KANJI:return Fr.getBitsLength(e);case ee.BYTE:return Ur.getBitsLength(e)}}function ya(e){return e.reduce(function(n,t){let r=n.length-1>=0?n[n.length-1]:null;return r&&r.mode===t.mode?(n[n.length-1].data+=t.data,n):(n.push(t),n)},[])}function ka(e){let n=[];for(let t=0;t<e.length;t++){let r=e[t];switch(r.mode){case ee.NUMERIC:n.push([r,{data:r.data,mode:ee.ALPHANUMERIC,length:r.length},{data:r.data,mode:ee.BYTE,length:r.length}]);break;case ee.ALPHANUMERIC:n.push([r,{data:r.data,mode:ee.BYTE,length:r.length}]);break;case ee.KANJI:n.push([r,{data:r.data,mode:ee.BYTE,length:zr(r.data)}]);break;case ee.BYTE:n.push([{data:r.data,mode:ee.BYTE,length:zr(r.data)}])}}return n}function Sa(e,n){let t={},r={start:{}},a=["start"];for(let o=0;o<e.length;o++){let s=e[o],l=[];for(let d=0;d<s.length;d++){let f=s[d],c=""+o+d;l.push(c),t[c]={node:f,lastCount:0},r[c]={};for(let h=0;h<a.length;h++){let g=a[h];t[g]&&t[g].node.mode===f.mode?(r[g][c]=pt(t[g].lastCount+f.length,f.mode)-pt(t[g].lastCount,f.mode),t[g].lastCount+=f.length):(t[g]&&(t[g].lastCount=f.length),r[g][c]=pt(f.length,f.mode)+4+ee.getCharCountIndicator(f.mode,n))}}a=l}for(let o=0;o<a.length;o++)r[a[o]].end=0;return{map:r,table:t}}function Dr(e,n){let t,r=ee.getBestModeForData(e);if(t=ee.from(n,r),t!==ee.BYTE&&t.bit<r.bit)throw new Error('"'+e+'" cannot be encoded with mode '+ee.toString(t)+`.
     Suggested mode is: `+ee.toString(r));switch(t===ee.KANJI&&!Rn.isKanjiModeEnabled()&&(t=ee.BYTE),t){case ee.NUMERIC:return new $r(e);case ee.ALPHANUMERIC:return new qr(e);case ee.KANJI:return new Fr(e);case ee.BYTE:return new Ur(e)}}dn.fromArray=function(n){return n.reduce(function(t,r){return typeof r=="string"?t.push(Dr(r,null)):r.data&&t.push(Dr(r.data,r.mode)),t},[])};dn.fromString=function(n,t){let r=jr(n,Rn.isKanjiModeEnabled()),a=ka(r),o=Sa(a,t),s=wa.find_path(o.map,"start","end"),l=[];for(let d=1;d<s.length-1;d++)l.push(o.table[s[d]].node);return dn.fromArray(ya(l))};dn.rawSplit=function(n){return dn.fromArray(jr(n,Rn.isKanjiModeEnabled()))}});var Gr=te(Kr=>{var An=De(),ft=Cn(),Ca=ir(),Na=or(),Ta=sr(),Ea=ur(),ht=cr(),vt=tt(),_a=hr(),Pn=Sr(),Ia=Er(),Ma=qe(),mt=Vr();function Ra(e,n){let t=e.size,r=Ea.getPositions(n);for(let a=0;a<r.length;a++){let o=r[a][0],s=r[a][1];for(let l=-1;l<=7;l++)if(!(o+l<=-1||t<=o+l))for(let d=-1;d<=7;d++)s+d<=-1||t<=s+d||(l>=0&&l<=6&&(d===0||d===6)||d>=0&&d<=6&&(l===0||l===6)||l>=2&&l<=4&&d>=2&&d<=4?e.set(o+l,s+d,!0,!0):e.set(o+l,s+d,!1,!0))}}function Pa(e){let n=e.size;for(let t=8;t<n-8;t++){let r=t%2===0;e.set(t,6,r,!0),e.set(6,t,r,!0)}}function Aa(e,n){let t=Ta.getPositions(n);for(let r=0;r<t.length;r++){let a=t[r][0],o=t[r][1];for(let s=-2;s<=2;s++)for(let l=-2;l<=2;l++)s===-2||s===2||l===-2||l===2||s===0&&l===0?e.set(a+s,o+l,!0,!0):e.set(a+s,o+l,!1,!0)}}function Oa(e,n){let t=e.size,r=Pn.getEncodedBits(n),a,o,s;for(let l=0;l<18;l++)a=Math.floor(l/3),o=l%3+t-8-3,s=(r>>l&1)===1,e.set(a,o,s,!0),e.set(o,a,s,!0)}function gt(e,n,t){let r=e.size,a=Ia.getEncodedBits(n,t),o,s;for(o=0;o<15;o++)s=(a>>o&1)===1,o<6?e.set(o,8,s,!0):o<8?e.set(o+1,8,s,!0):e.set(r-15+o,8,s,!0),o<8?e.set(8,r-o-1,s,!0):o<9?e.set(8,15-o-1+1,s,!0):e.set(8,15-o-1,s,!0);e.set(r-8,8,1,!0)}function Ba(e,n){let t=e.size,r=-1,a=t-1,o=7,s=0;for(let l=t-1;l>0;l-=2)for(l===6&&l--;;){for(let d=0;d<2;d++)if(!e.isReserved(a,l-d)){let f=!1;s<n.length&&(f=(n[s]>>>o&1)===1),e.set(a,l-d,f),o--,o===-1&&(s++,o=7)}if(a+=r,a<0||t<=a){a-=r,r=-r;break}}}function La(e,n,t){let r=new Ca;t.forEach(function(d){r.put(d.mode.bit,4),r.put(d.getLength(),Ma.getCharCountIndicator(d.mode,e)),d.write(r)});let a=An.getSymbolTotalCodewords(e),o=vt.getTotalCodewordsCount(e,n),s=(a-o)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let l=(s-r.getLengthInBits())/8;for(let d=0;d<l;d++)r.put(d%2?17:236,8);return za(r,e,n)}function za(e,n,t){let r=An.getSymbolTotalCodewords(n),a=vt.getTotalCodewordsCount(n,t),o=r-a,s=vt.getBlocksCount(n,t),l=r%s,d=s-l,f=Math.floor(r/s),c=Math.floor(o/s),h=c+1,g=f-c,b=new _a(g),p=0,v=new Array(s),C=new Array(s),k=0,y=new Uint8Array(e.buffer);for(let x=0;x<s;x++){let w=x<d?c:h;v[x]=y.slice(p,p+w),C[x]=b.encode(v[x]),p+=w,k=Math.max(k,w)}let T=new Uint8Array(r),_=0,P,m;for(P=0;P<k;P++)for(m=0;m<s;m++)P<v[m].length&&(T[_++]=v[m][P]);for(P=0;P<g;P++)for(m=0;m<s;m++)T[_++]=C[m][P];return T}function Da(e,n,t,r){let a;if(Array.isArray(e))a=mt.fromArray(e);else if(typeof e=="string"){let f=n;if(!f){let c=mt.rawSplit(e);f=Pn.getBestVersionForData(c,t)}a=mt.fromString(e,f||40)}else throw new Error("Invalid data");let o=Pn.getBestVersionForData(a,t);if(!o)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=o;else if(n<o)throw new Error(`
    The chosen QR Code version cannot contain this amount of data.
    Minimum version required to store current data is: `+o+`.
    `);let s=La(n,t,a),l=An.getSymbolSize(n),d=new Na(l);return Ra(d,n),Pa(d),Aa(d,n),gt(d,t,0),n>=7&&Oa(d,n),Ba(d,s),isNaN(r)&&(r=ht.getBestMask(d,gt.bind(null,d,t))),ht.applyMask(r,d),gt(d,t,r),{modules:d,version:n,errorCorrectionLevel:t,maskPattern:r,segments:a}}Kr.create=function(n,t){if(typeof n>"u"||n==="")throw new Error("No input text");let r=ft.M,a,o;return typeof t<"u"&&(r=ft.from(t.errorCorrectionLevel,ft.M),a=Pn.from(t.version),o=ht.from(t.maskPattern),t.toSJISFunc&&An.setToSJISFunction(t.toSJISFunc)),Da(n,a,r,o)}});var bt=te(Je=>{function Hr(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");let t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}Je.getOptions=function(n){n||(n={}),n.color||(n.color={});let t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,a=n.scale||4;return{width:r,scale:r?4:a,margin:t,color:{dark:Hr(n.color.dark||"#000000ff"),light:Hr(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}};Je.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale};Je.getImageWidth=function(n,t){let r=Je.getScale(n,t);return Math.floor((n+t.margin*2)*r)};Je.qrToImageData=function(n,t,r){let a=t.modules.size,o=t.modules.data,s=Je.getScale(a,r),l=Math.floor((a+r.margin*2)*s),d=r.margin*s,f=[r.color.light,r.color.dark];for(let c=0;c<l;c++)for(let h=0;h<l;h++){let g=(c*l+h)*4,b=r.color.light;if(c>=d&&h>=d&&c<l-d&&h<l-d){let p=Math.floor((c-d)/s),v=Math.floor((h-d)/s);b=f[o[p*a+v]?1:0]}n[g++]=b.r,n[g++]=b.g,n[g++]=b.b,n[g]=b.a}}});var Wr=te(On=>{var xt=bt();function $a(e,n,t){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=t,n.width=t,n.style.height=t+"px",n.style.width=t+"px"}function qa(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}On.render=function(n,t,r){let a=r,o=t;typeof a>"u"&&(!t||!t.getContext)&&(a=t,t=void 0),t||(o=qa()),a=xt.getOptions(a);let s=xt.getImageWidth(n.modules.size,a),l=o.getContext("2d"),d=l.createImageData(s,s);return xt.qrToImageData(d.data,n,a),$a(l,o,s),l.putImageData(d,0,0),o};On.renderToDataURL=function(n,t,r){let a=r;typeof a>"u"&&(!t||!t.getContext)&&(a=t,t=void 0),a||(a={});let o=On.render(n,t,a),s=a.type||"image/png",l=a.rendererOpts||{};return o.toDataURL(s,l.quality)}});var Jr=te(Qr=>{var Ua=bt();function Yr(e,n){let t=e.a/255,r=n+'="'+e.hex+'"';return t<1?r+" "+n+'-opacity="'+t.toFixed(2).slice(1)+'"':r}function wt(e,n,t){let r=e+n;return typeof t<"u"&&(r+=" "+t),r}function Fa(e,n,t){let r="",a=0,o=!1,s=0;for(let l=0;l<e.length;l++){let d=Math.floor(l%n),f=Math.floor(l/n);!d&&!o&&(o=!0),e[l]?(s++,l>0&&d>0&&e[l-1]||(r+=o?wt("M",d+t,.5+f+t):wt("m",a,0),a=0,o=!1),d+1<n&&e[l+1]||(r+=wt("h",s),s=0)):a++}return r}Qr.render=function(n,t,r){let a=Ua.getOptions(t),o=n.modules.size,s=n.modules.data,l=o+a.margin*2,d=a.color.light.a?"<path "+Yr(a.color.light,"fill")+' d="M0 0h'+l+"v"+l+'H0z"/>':"",f="<path "+Yr(a.color.dark,"stroke")+' d="'+Fa(s,o,a.margin)+'"/>',c='viewBox="0 0 '+l+" "+l+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(a.width?'width="'+a.width+'" height="'+a.width+'" ':"")+c+' shape-rendering="crispEdges">'+d+f+`</svg>
    `;return typeof r=="function"&&r(null,g),g}});var Zr=te(vn=>{var ja=nr(),yt=Gr(),Xr=Wr(),Va=Jr();function kt(e,n,t,r,a){let o=[].slice.call(arguments,1),s=o.length,l=typeof o[s-1]=="function";if(!l&&!ja())throw new Error("Callback required as last argument");if(l){if(s<2)throw new Error("Too few arguments provided");s===2?(a=t,t=n,n=r=void 0):s===3&&(n.getContext&&typeof a>"u"?(a=r,r=void 0):(a=r,r=t,t=n,n=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(t=n,n=r=void 0):s===2&&!n.getContext&&(r=t,t=n,n=void 0),new Promise(function(d,f){try{let c=yt.create(t,r);d(e(c,n,r))}catch(c){f(c)}})}try{let d=yt.create(t,r);a(null,e(d,n,r))}catch(d){a(d)}}vn.create=yt.create;vn.toCanvas=kt.bind(null,Xr.render);vn.toDataURL=kt.bind(null,Xr.renderToDataURL);vn.toString=kt.bind(null,function(e,n,t){return Va.render(e,t)})});var Ao={};Qi(Ao,{apply:()=>Po,inject:()=>Ro,name:()=>Mo,resolveRequestUrl:()=>qi});module.exports=Ji(Ao);var S=require("react"),$i=Zt(Zr(),1);var Bn={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},ei={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function Ln(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?ei:Bn}function zn(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Dn=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
    @layer dpui.tokens, dpui.base, dpui.components;
    
    @layer dpui.tokens {
      /* --- src/tokens/generated/tokens.css --- */
      /* AUTO-GENERATED FROM src/tokens/tokens.json \u2014 DO NOT EDIT DIRECTLY */
      :where(:root, :host) {
        --dpui-dur-none: 0ms;
        --dpui-dur-instant: 80ms;
        --dpui-dur-feedback: 120ms;
        --dpui-dur-exit: 120ms;
        --dpui-dur-open: 250ms;
        --dpui-dur-slide: 220ms;
        --dpui-dur-bounce: 280ms;
        --dpui-ease: cubic-bezier(0.2, 0, 0, 1);
        --dpui-ease-settle: cubic-bezier(0.22, 1, 0.36, 1);
        --dpui-ease-glide: cubic-bezier(0.4, 0, 0.2, 1);
        --dpui-ease-spring: cubic-bezier(0.32, 0.72, 0, 1);
        --dpui-spring: cubic-bezier(0.32, 0.72, 0, 1);
        --dpui-dist-nudge: 4px;
        --dpui-dist-travel: 8px;
        --dpui-dist-switch-overshoot: 1px;
        --dpui-scale-dropdown: 0.97;
        --dpui-scale-dropdown-exit: 0.99;
        --dpui-scale-dialog: 0.96;
        --dpui-blur-enter: 3px;
        --dpui-layer-sticky: 10;
        --dpui-layer-popover: 10000;
        --dpui-layer-modal: 10100;
        --dpui-layer-tooltip: 10200;
        --dpui-control-h: 32px;
        --dpui-control-h-sm: 28px;
        --dpui-menu-row-h: 34px;
      }
    
      @media (pointer: coarse) {
        :where(:root, :host) {
          --dpui-control-h: 44px;
          --dpui-control-h-sm: 36px;
        }
      }
    
      :where(body, :host) {
        --dpui-font-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
        --dpui-text: var(--dsw-alias-label-primary, #1f2328);
        --dpui-muted: var(--dsw-alias-label-secondary, #59636e);
        --dpui-subtle: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary, #76808c));
        --dpui-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, #8c959f));
        --dpui-accent: var(--dsw-alias-brand-primary, #2563eb);
        --dpui-success: var(--dsw-alias-state-success-primary, #16a34a);
        --dpui-warning: var(--dsw-alias-state-warn-primary, #d97706);
        --dpui-error: var(--dsw-alias-state-error-primary, #dc2626);
        --dpui-idle: var(--dsw-alias-state-idle-primary, #6b7280);
        --dpui-base: var(--dsw-alias-bg-base, #ffffff);
        --dpui-surface: var(--dsw-alias-bg-layer-1, #f6f8fa);
        --dpui-overlay: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-overlay, #ffffff));
        --dpui-sidebar: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-layer-1, #f6f8fa));
        --dpui-line: var(--dsw-alias-border-l1, rgba(31, 35, 40, 0.06));
        --dpui-on-accent: var(--dsw-alias-label-primary-foreground, #ffffff);
        --dpui-on-color: var(--dsw-alias-label-on-color, #ffffff);
        --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);
        --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));
        --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));
        --dpui-selected: var(--dsw-alias-bg-base, #ffffff);
        --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);
        --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));
        --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);
        --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);
        --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);
        --dpui-r-xs: var(--dsw-radius-xs, 4px);
        --dpui-r-sm: var(--dsw-radius-sm, 8px);
        --dpui-r-md: var(--dsw-radius-md, 12px);
        --dpui-r-lg: var(--dsw-radius-lg, 16px);
        --dpui-r-pill: 999px;
        --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));
        --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));
        --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));
        --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));
      }
    
      /* Re-evaluate --dpui-font-scale at [data-dpui="v2"] so subtree scaling works on :root, body, or UiRoot */
      :where([data-dpui="v2"]) {
        --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));
        --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));
        --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));
        --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));
      }
    
      :where(body[data-ds-dark-theme], html[data-ds-dark-theme] body, html.dark body, body.dark) {
        --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));
        --dpui-card: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
        --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
        --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-pill-shadow: none;
        --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));
        --dpui-switch-thumb: #ffffff;
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);
        --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);
        --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);
      }
    
      /* Explicit subtree theme override only when UiRoot forces a mode differing from document */
      :where([data-dpui="v2"][data-dpui-theme-force="light"]) {
        --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);
        --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));
        --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));
        --dpui-selected: var(--dsw-alias-bg-base, #ffffff);
        --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);
        --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));
        --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);
        --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);
        --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);
      }
    
      :where([data-dpui="v2"][data-dpui-theme-force="dark"]) {
        --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));
        --dpui-card: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
        --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
        --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-pill-shadow: none;
        --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));
        --dpui-switch-thumb: #ffffff;
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);
        --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);
        --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);
      }
    }
    
    @layer dpui.base {
      /* --- src/primitives/styles/base.css --- */
      [data-dpui="v2"],
      [data-dpui="v2"] *,
      [data-dpui="v2"] *::before,
      [data-dpui="v2"] *::after {
        box-sizing: border-box;
      }
    
      [data-dpui="v2"] {
        color: var(--dpui-text);
        font-family: var(--dsw-font-family, inherit);
        font-size: var(--dpui-fs-md);
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
      }
    
      [data-dpui="v2"] [hidden] {
        display: none !important;
      }
    
      [data-dpui="v2"] :is(button, input, select, textarea, a, [tabindex]):focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dpui-accent));
        outline-offset: 2px;
      }
    
      [data-dpui-gutter="stable"] {
        scrollbar-gutter: stable;
      }
    
      @keyframes dp2-spin {
        to {
          transform: rotate(360deg);
        }
      }
    
      @media (prefers-reduced-motion: reduce) {
        [data-dpui="v2"],
        [data-dpui="v2"] *,
        [data-dpui="v2"] *::before,
        [data-dpui="v2"] *::after,
        [class^="dp2-"],
        [class*=" dp2-"],
        [class^="dp2-"] *,
        [class*=" dp2-"] *,
        [class^="dp2-"]::before,
        [class*=" dp2-"]::before,
        [class^="dp2-"]::after,
        [class*=" dp2-"]::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }
    
      body[data-dpui-motion="reduced"] [data-dpui="v2"],
      body[data-dpui-motion="reduced"] [data-dpui="v2"] *,
      body[data-dpui-motion="reduced"] [data-dpui="v2"] *::before,
      body[data-dpui-motion="reduced"] [data-dpui="v2"] *::after,
      body[data-dpui-motion="reduced"] [class^="dp2-"],
      body[data-dpui-motion="reduced"] [class*=" dp2-"],
      body[data-dpui-motion="reduced"] [class^="dp2-"] *,
      body[data-dpui-motion="reduced"] [class*=" dp2-"] *,
      body[data-dpui-motion="reduced"] [class^="dp2-"]::before,
      body[data-dpui-motion="reduced"] [class*=" dp2-"]::before,
      body[data-dpui-motion="reduced"] [class^="dp2-"]::after,
      body[data-dpui-motion="reduced"] [class*=" dp2-"]::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
    }
    
    @layer dpui.components {
      /* --- src/primitives/basic/basic.css --- */
      /* Shared material plate for interactive controls */
      .dp2-button,
      .dp2-input,
      .dp2-textarea,
      .dp2-select,
      .dp2-secret-input {
        color: var(--dpui-text);
        background: var(--dpui-plate);
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-sm);
        font: inherit;
        font-size: var(--dpui-fs-sm);
        line-height: 1.4;
        transition:
          background-color var(--dpui-dur-feedback) var(--dpui-ease),
          border-color var(--dpui-dur-feedback) var(--dpui-ease),
          color var(--dpui-dur-feedback) var(--dpui-ease),
          box-shadow var(--dpui-dur-feedback) var(--dpui-ease),
          opacity var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      /* Button */
      .dp2-button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: var(--dpui-control-h);
        padding: 6px 11px;
        line-height: 18px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
      }
    
      .dp2-button[data-size="sm"] {
        min-height: var(--dpui-control-h-sm);
        padding: 4px 10px;
        font-size: var(--dpui-fs-xs);
        border-radius: var(--dpui-r-sm);
      }
    
      .dp2-button[data-icon-only="true"] {
        width: var(--dpui-control-h);
        padding: 0;
      }
    
      .dp2-button[data-icon-only="true"][data-size="sm"] {
        width: var(--dpui-control-h-sm);
      }
    
      @media (hover: hover) {
        .dp2-button:hover:not(:disabled) {
          border-color: var(--dpui-border-hover);
          background: var(--dpui-plate-hover);
        }
      }
    
      .dp2-button:active:not(:disabled) {
        background: var(--dpui-active);
      }
    
      .dp2-button[data-variant="primary"] {
        background: var(--dpui-accent);
        border-color: transparent;
        color: var(--dpui-on-accent);
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="primary"]:hover:not(:disabled) {
          filter: brightness(1.06);
        }
      }
    
      .dp2-button[data-variant="subtle"] {
        background: transparent;
        border-color: var(--dpui-border);
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="subtle"]:hover:not(:disabled) {
          background: var(--dpui-hover);
        }
      }
    
      .dp2-button[data-variant="ghost"] {
        background: transparent;
        border-color: transparent;
        box-shadow: none;
        color: var(--dpui-muted);
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="ghost"]:hover:not(:disabled) {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-button[data-variant="danger"] {
        color: var(--dpui-error);
        border-color: color-mix(in srgb, var(--dpui-error) 35%, transparent);
        background: color-mix(in srgb, var(--dpui-error) 7%, transparent);
        box-shadow: none;
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="danger"]:hover:not(:disabled) {
          background: color-mix(in srgb, var(--dpui-error) 14%, transparent);
          border-color: color-mix(in srgb, var(--dpui-error) 55%, transparent);
        }
      }
    
      .dp2-button[data-confirming="true"] {
        background: var(--dpui-error);
        border-color: var(--dpui-error);
        color: var(--dpui-on-color);
      }
    
      @media (hover: hover) {
        .dp2-button[data-confirming="true"]:hover:not(:disabled) {
          background: var(--dpui-error);
          filter: brightness(1.06);
        }
      }
    
      .dp2-button:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      .dp2-button-content {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
    
      .dp2-button-content-loading {
        opacity: 0.72;
      }
    
      .dp2-button-spinner {
        width: 12px;
        height: 12px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        animation: dp2-spin var(--dpui-dur-bounce) linear infinite;
      }
    
      /* Switch with armed-motion guard (completely still on first paint) */
      .dp2-switch {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex: none;
        width: 36px;
        height: 20px;
        padding: 2px;
        border: 0;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-track);
        cursor: pointer;
      }
    
      .dp2-switch[data-moved="true"] {
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-switch[data-checked="true"] {
        background: var(--dpui-accent);
      }
    
      .dp2-switch:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-switch-thumb {
        width: 16px;
        height: 16px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-thumb);
        box-shadow: var(--dpui-shadow-sm);
        transform: translateX(0);
      }
    
      .dp2-switch[data-checked="true"] .dp2-switch-thumb {
        background: var(--dpui-on-accent);
        transform: translateX(16px);
      }
    
      .dp2-switch[data-moved="true"][data-checked="true"] .dp2-switch-thumb {
        animation: dp2-switch-on var(--dpui-dur-bounce) var(--dpui-spring) both;
      }
    
      .dp2-switch[data-moved="true"][data-checked="false"] .dp2-switch-thumb {
        animation: dp2-switch-off var(--dpui-dur-bounce) var(--dpui-spring) both;
      }
    
      @keyframes dp2-switch-on {
        0% {
          transform: translateX(0);
        }
        55% {
          transform: translateX(calc(16px + var(--dpui-dist-switch-overshoot)));
        }
        80%,
        100% {
          transform: translateX(16px);
        }
      }
    
      @keyframes dp2-switch-off {
        0% {
          transform: translateX(16px);
        }
        55% {
          transform: translateX(calc(-1 * var(--dpui-dist-switch-overshoot)));
        }
        80%,
        100% {
          transform: translateX(0);
        }
      }
    
      /* Form Inputs */
      .dp2-input,
      .dp2-textarea,
      .dp2-select {
        width: 100%;
        min-width: 0;
        min-height: var(--dpui-control-h);
        padding: 6px 10px;
        line-height: 18px;
      }
    
      .dp2-input::placeholder,
      .dp2-textarea::placeholder,
      .dp2-secret-input-field::placeholder {
        color: var(--dpui-caption);
        opacity: 1;
      }
    
      .dp2-input:focus-visible,
      .dp2-textarea:focus-visible,
      .dp2-select:focus-visible,
      .dp2-secret-input:has(> .dp2-secret-input-field:focus-visible) {
        border-color: var(--dpui-accent);
        box-shadow: 0 0 0 2px var(--dpui-focus-ring);
        outline: none;
      }
    
      .dp2-input:disabled,
      .dp2-textarea:disabled,
      .dp2-select:disabled,
      .dp2-secret-input[data-disabled="true"] {
        cursor: not-allowed;
        opacity: 0.55;
      }
    
      .dp2-textarea {
        min-height: 76px;
        padding: 8px 10px;
        resize: vertical;
      }
    
      .dp2-select {
        height: var(--dpui-control-h);
        padding: 0 26px 0 10px;
        cursor: pointer;
      }
    
      .dp2-secret-input {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        min-width: 0;
        min-height: var(--dpui-control-h);
        padding: 0 4px 0 10px;
      }
    
      .dp2-secret-input-field {
        flex: 1 1 0;
        min-width: 0;
        width: 100%;
        border: 0;
        padding: 6px 0;
        background: transparent;
        color: inherit;
        font: inherit;
        line-height: 18px;
        outline: none;
      }
    
      .dp2-secret-input-field:focus-visible {
        outline: none;
      }
    
      .dp2-secret-input-field:disabled {
        cursor: not-allowed;
      }
    
      .dp2-secret-input-toggle {
        flex: none;
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 3px 7px;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        line-height: 1.4;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-secret-input-toggle:hover:not(:disabled) {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-secret-input-toggle:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      /* Field */
      .dp2-field {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }
    
      .dp2-field-label {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        font-weight: 550;
      }
    
      .dp2-field-required {
        color: var(--dpui-error);
      }
    
      .dp2-field-description {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-field-error {
        color: var(--dpui-error);
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-field[data-invalid="true"] :where(.dp2-input, .dp2-textarea, .dp2-select, .dp2-secret-input) {
        border-color: var(--dpui-error);
      }
    
      /* Feedback: Tag, Chip, StatusDot, Notice */
      .dp2-tag {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 1px 6px;
        border-radius: var(--dpui-r-xs);
        border: 0;
        background: var(--dpui-hover);
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        font-weight: 500;
        line-height: 1.45;
        white-space: nowrap;
      }
    
      .dp2-tag[data-tone="brand"] {
        color: var(--dpui-accent);
        background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);
      }
    
      .dp2-tag[data-tone="ok"] {
        color: var(--dpui-success);
        background: color-mix(in srgb, var(--dpui-success) 12%, transparent);
      }
    
      .dp2-tag[data-tone="warn"] {
        color: var(--dpui-warning);
        background: color-mix(in srgb, var(--dpui-warning) 12%, transparent);
      }
    
      .dp2-tag[data-tone="error"] {
        color: var(--dpui-error);
        background: color-mix(in srgb, var(--dpui-error) 12%, transparent);
      }
    
      .dp2-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-height: var(--dpui-control-h-sm);
        padding: 3px 10px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-sm);
        background: var(--dpui-surface);
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        font-weight: 500;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), border-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-chip:hover:not(:disabled) {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-chip[data-active="true"] {
        border-color: color-mix(in srgb, var(--dpui-accent) 42%, transparent);
        background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);
        color: var(--dpui-accent);
      }
    
      .dp2-chip:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      .dp2-status-dot {
        display: inline-block;
        flex: none;
        width: 7px;
        height: 7px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-idle);
      }
    
      .dp2-status-dot[data-tone="brand"] { background: var(--dpui-accent); }
      .dp2-status-dot[data-tone="ok"] { background: var(--dpui-success); }
      .dp2-status-dot[data-tone="warn"] { background: var(--dpui-warning); }
      .dp2-status-dot[data-tone="error"] { background: var(--dpui-error); }
      .dp2-status-dot[data-tone="default"] { background: var(--dpui-muted); }
    
      .dp2-notice {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px 12px;
        padding: 10px 12px;
        border-radius: var(--dpui-r-sm);
        border: 1px solid var(--dpui-border);
        background: var(--dpui-surface);
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        line-height: 1.48;
      }
    
      .dp2-notice[data-has-title="true"] {
        align-items: flex-start;
      }
    
      .dp2-notice[data-kind="ok"] {
        border-color: color-mix(in srgb, var(--dpui-success) 32%, transparent);
        background: color-mix(in srgb, var(--dpui-success) 8%, transparent);
      }
    
      .dp2-notice[data-kind="warn"] {
        border-color: color-mix(in srgb, var(--dpui-warning) 34%, transparent);
        background: color-mix(in srgb, var(--dpui-warning) 9%, transparent);
      }
    
      .dp2-notice[data-kind="error"] {
        border-color: color-mix(in srgb, var(--dpui-error) 34%, transparent);
        background: color-mix(in srgb, var(--dpui-error) 9%, transparent);
      }
    
      .dp2-notice[data-kind="busy"] {
        border-color: color-mix(in srgb, var(--dpui-accent) 30%, transparent);
        background: color-mix(in srgb, var(--dpui-accent) 8%, transparent);
      }
    
      .dp2-notice-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        color: var(--dpui-muted);
      }
    
      .dp2-notice[data-kind="ok"] .dp2-notice-icon { color: var(--dpui-success); }
      .dp2-notice[data-kind="warn"] .dp2-notice-icon { color: var(--dpui-warning); }
      .dp2-notice[data-kind="error"] .dp2-notice-icon { color: var(--dpui-error); }
      .dp2-notice[data-kind="busy"] .dp2-notice-icon { color: var(--dpui-accent); }
    
      .dp2-notice-body {
        flex: 1 1 180px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
    
      .dp2-notice-title {
        color: var(--dpui-text);
        font-weight: 600;
        line-height: 1.4;
      }
    
      .dp2-notice-content {
        min-width: 0;
        overflow-wrap: anywhere;
      }
    
      .dp2-notice-actions {
        display: inline-flex;
        align-items: center;
        flex: none;
        gap: 6px;
        margin-left: auto;
      }
    
      .dp2-notice-dismiss {
        flex: none;
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 2px 6px;
        background: transparent;
        color: var(--dpui-subtle);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        line-height: 1.4;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-notice-dismiss:hover {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      /* CodeBlock & KeyValueRow */
      .dp2-code-block-wrap {
        position: relative;
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
    
      .dp2-code-block {
        margin: 0;
        padding: 10px 72px 10px 12px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-sm);
        background: var(--dpui-surface);
        color: var(--dpui-text);
        font-family: var(--dpui-font-mono);
        font-size: var(--dpui-fs-xs);
        line-height: 1.5;
        overflow-x: auto;
      }
    
      .dp2-code-block-copy {
        position: absolute;
        top: 6px;
        right: 6px;
      }
    
      .dp2-key-value {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        padding: 7px 0;
        border-top: 0.5px solid var(--dpui-line);
        font-size: var(--dpui-fs-sm);
      }
    
      .dp2-key-value:first-child {
        border-top: 0;
      }
    
      .dp2-key-value-label {
        color: var(--dpui-subtle);
        flex: none;
      }
    
      .dp2-key-value-value {
        color: var(--dpui-text);
        text-align: right;
        min-width: 0;
        overflow-wrap: anywhere;
        word-break: break-word;
      }
    
      /* Typography & EmptyState */
      .dp2-text {
        margin: 0;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        line-height: 1.48;
      }
    
      .dp2-text[data-size="xs"] {
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-text[data-size="md"] {
        font-size: var(--dpui-fs-md);
        line-height: 1.5;
      }
    
      .dp2-text[data-size="lg"] {
        font-size: var(--dpui-fs-lg);
        line-height: 1.45;
      }
    
      .dp2-text[data-tone="muted"] { color: var(--dpui-muted); }
      .dp2-text[data-tone="subtle"] { color: var(--dpui-subtle); }
      .dp2-text[data-tone="caption"] { color: var(--dpui-caption); }
      .dp2-text[data-tone="brand"] { color: var(--dpui-accent); }
      .dp2-text[data-tone="ok"] { color: var(--dpui-success); }
      .dp2-text[data-tone="warn"] { color: var(--dpui-warning); }
      .dp2-text[data-tone="error"] { color: var(--dpui-error); }
    
      .dp2-text[data-weight="normal"] { font-weight: 400; }
      .dp2-text[data-weight="medium"] { font-weight: 500; }
      .dp2-text[data-weight="semibold"] { font-weight: 600; }
    
      .dp2-text[data-mono="true"] {
        font-family: var(--dpui-font-mono);
      }
    
      .dp2-text[data-truncate="true"] {
        display: block;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-text[data-wrap="anywhere"] {
        overflow-wrap: anywhere;
      }
    
      .dp2-empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 8px;
        min-width: 0;
        padding: 24px 16px;
      }
    
      .dp2-empty-state[data-surface="card"] {
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-card);
      }
    
      .dp2-empty-state[data-align="start"] {
        align-items: flex-start;
        text-align: left;
      }
    
      .dp2-empty-state[data-compact="true"] {
        padding: 16px 14px;
        gap: 6px;
      }
    
      .dp2-empty-state-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--dpui-subtle);
      }
    
      .dp2-empty-state-title {
        margin: 0;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 600;
        line-height: 1.4;
      }
    
      .dp2-empty-state-desc {
        margin: 0;
        max-width: 44ch;
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        line-height: 1.5;
      }
    
      .dp2-empty-state-action {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 4px;
      }
    
      /* Layout helpers */
      .dp2-stack {
        display: flex;
        flex-direction: column;
        gap: var(--dp2-stack-gap, 12px);
        min-width: 0;
      }
    
      .dp2-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--dp2-row-gap, 8px);
        min-width: 0;
      }
    
      .dp2-row[data-align="start"] { align-items: flex-start; }
      .dp2-row[data-align="end"] { align-items: flex-end; }
      .dp2-row[data-align="stretch"] { align-items: stretch; }
      .dp2-row[data-align="baseline"] { align-items: baseline; }
    
      .dp2-row-between {
        justify-content: space-between;
      }
    
      .dp2-row-nowrap {
        flex-wrap: nowrap;
      }
    
      .dp2-row > :where(.dp2-input, .dp2-select, .dp2-secret-input, .dp2-field) {
        flex: 1 1 var(--dp2-row-field-min, 180px);
        width: auto;
        min-width: 0;
      }
    
      .dp2-row.dp2-row-nowrap > :where(.dp2-input, .dp2-select, .dp2-secret-input, .dp2-field) {
        flex-basis: 0;
      }
    
      .dp2-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(var(--dp2-grid-min, 200px), 1fr));
        gap: var(--dp2-grid-gap, 12px);
        min-width: 0;
      }
    
      .dp2-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        padding: 14px 16px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-card);
      }
    
      .dp2-card[data-active="true"] {
        border-color: var(--dpui-accent);
        box-shadow: 0 0 0 1px var(--dpui-accent);
      }
    
      @media (pointer: coarse) {
        .dp2-input,
        .dp2-textarea,
        .dp2-select,
        .dp2-secret-input-field {
          font-size: 16px;
        }
      }
    
      /* --- src/primitives/menu/menu.css --- */
      /* Composable menu primitives aligned with DSH ModelSelect, Menu, and MenuGroup contracts */
      .dp2-menu-group {
        box-sizing: border-box;
        position: relative;
        display: flex;
        flex-direction: column;
        min-width: 0;
        font-family: inherit;
      }
    
      .dp2-menu-group + .dp2-menu-group {
        margin-top: 3px;
      }
    
      .dp2-menu-group-start {
        position: absolute;
        top: 0;
        left: 0;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
      }
    
      .dp2-menu-group-label {
        box-sizing: border-box;
        padding: 4px 8px 2px;
        border-radius: var(--dpui-r-md);
        color: var(--dpui-subtle);
        font-size: calc(11px * var(--dpui-font-scale, 1));
        font-weight: 500;
        line-height: 16px;
        user-select: none;
      }
    
      .dp2-menu-group[data-sticky="true"] > .dp2-menu-group-label {
        position: sticky;
        top: 0;
        z-index: 1;
        background: var(--dsw-alias-menu-group-header-fill, var(--dpui-overlay));
      }
    
      .dp2-menu-group-label[data-stuck] {
        background: var(--dsw-alias-menu-group-header-fill, var(--dpui-overlay));
      }
    
      .dp2-menu-item {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
        min-height: var(--dpui-menu-row-h);
        padding: 6px 8px;
        border: 0;
        border-radius: var(--dpui-r-md);
        background: transparent;
        color: var(--dpui-text);
        font-family: inherit;
        font-size: var(--dpui-fs-sm);
        font-weight: 400;
        line-height: 20px;
        text-align: left;
        cursor: pointer;
        outline: none;
        transition:
          background-color var(--dpui-dur-feedback) var(--dpui-ease),
          color var(--dpui-dur-feedback) var(--dpui-ease),
          opacity var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-menu-item:hover:not(:disabled):not([aria-disabled="true"]) {
          background: var(--dpui-hover);
        }
      }
    
      .dp2-menu-item:focus-visible:not(:disabled):not([aria-disabled="true"]) {
        background: var(--dpui-hover);
        outline: none;
      }
    
      .dp2-menu-item:active:not(:disabled):not([aria-disabled="true"]) {
        background: var(--dpui-active);
      }
    
      .dp2-menu-item:disabled,
      .dp2-menu-item[aria-disabled="true"] {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-menu-item[data-tone="danger"] {
        color: var(--dpui-error);
      }
    
      @media (hover: hover) {
        .dp2-menu-item[data-tone="danger"]:hover:not(:disabled):not([aria-disabled="true"]) {
          background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--dpui-error) 10%, transparent));
        }
      }
    
      .dp2-menu-item[data-tone="danger"]:focus-visible:not(:disabled):not([aria-disabled="true"]) {
        background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--dpui-error) 10%, transparent));
        outline: none;
      }
    
      .dp2-menu-item-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 14px;
        height: 14px;
        color: var(--dsw-alias-menu-icon, var(--dpui-muted));
      }
    
      .dp2-menu-item[data-tone="danger"] .dp2-menu-item-icon {
        color: currentColor;
      }
    
      .dp2-menu-item-copy {
        display: flex;
        flex-direction: column;
        gap: 1px;
        flex: 1 1 auto;
        min-width: 0;
      }
    
      .dp2-menu-item-label {
        color: inherit;
        font-weight: 400;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-menu-item-desc {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 16px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-menu-item-value {
        flex: 0 1 auto;
        max-width: 60%;
        min-width: 0;
        margin-left: auto;
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-sm);
        text-align: right;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-menu-item-trailing {
        display: inline-flex;
        align-items: center;
        flex: none;
        gap: 6px;
        color: var(--dpui-subtle);
      }
    
      .dp2-menu-item-chevron {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 12px;
        height: 12px;
        color: var(--dpui-subtle);
      }
    
      .dp2-menu-item-check {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 14px;
        height: 14px;
        color: var(--dpui-text);
      }
    
      .dp2-menu-item-spinner {
        box-sizing: border-box;
        width: 12px;
        height: 12px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        border: 1.5px solid var(--dpui-subtle);
        border-right-color: transparent;
        animation: dp2-spin var(--dpui-dur-bounce) linear infinite;
      }
    
      /* Compact menu switch indicator (single accessible button[role="switch"]) */
      .dp2-menu-switch-track {
        box-sizing: border-box;
        position: relative;
        display: inline-flex;
        align-items: center;
        flex: none;
        width: 30px;
        height: 17px;
        padding: 2px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-track);
      }
    
      .dp2-menu-switch-item[data-moved="true"] .dp2-menu-switch-track {
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-menu-switch-item[data-checked="true"] .dp2-menu-switch-track {
        background: var(--dpui-accent);
      }
    
      .dp2-menu-switch-thumb {
        box-sizing: border-box;
        width: 13px;
        height: 13px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-thumb);
        box-shadow: var(--dpui-shadow-sm);
        transform: translateX(0);
      }
    
      .dp2-menu-switch-item[data-moved="true"] .dp2-menu-switch-thumb {
        transition: transform var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-menu-switch-item[data-checked="true"] .dp2-menu-switch-thumb {
        background: var(--dpui-on-accent);
        transform: translateX(13px);
      }
    
      /* Separator aligns with row content and uses l2 stroke visible on translucent MenuSurface */
      .dp2-menu-divider {
        box-sizing: border-box;
        margin: 3px 8px;
        border: 0;
        border-top: 0.5px solid var(--dsw-alias-border-l2, var(--dpui-border));
      }
    
      /* --- src/primitives/navigation/navigation.css --- */
      .dp2-segment-group {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-width: 0;
        padding: 2px;
        border: 0;
        border-radius: var(--dpui-r-sm);
        background: var(--dpui-track);
      }
    
      .dp2-segment-group[data-has-highlight="true"]::before {
        content: '';
        position: absolute;
        z-index: 0;
        inset: 0 auto auto 0;
        width: var(--dp2-highlight-w);
        height: var(--dp2-highlight-h);
        border-radius: var(--dpui-r-xs);
        background: var(--dpui-selected);
        box-shadow: var(--dpui-pill-shadow);
        pointer-events: none;
        transform: translate(var(--dp2-highlight-x), var(--dp2-highlight-y));
      }
    
      .dp2-segment-group[data-has-highlight="true"][data-pill-animated="true"]::before {
        transition:
          transform var(--dpui-dur-slide) var(--dpui-ease-glide),
          width var(--dpui-dur-slide) var(--dpui-ease-glide),
          height var(--dpui-dur-slide) var(--dpui-ease-glide);
      }
    
      .dp2-segment {
        position: relative;
        z-index: 1;
        min-width: 0;
        min-height: 26px;
        padding: 4px 10px;
        border: 0;
        border-radius: var(--dpui-r-xs);
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-sm);
        font-weight: 500;
        line-height: 1.35;
        cursor: pointer;
        user-select: none;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-segment-group:not([data-has-highlight="true"]) > .dp2-segment[data-active="true"] {
        background: var(--dpui-selected);
        box-shadow: var(--dpui-pill-shadow);
      }
    
      .dp2-segment[data-active="true"] {
        color: var(--dpui-text);
      }
    
      @media (hover: hover) {
        .dp2-segment:hover:not(:disabled) {
          color: var(--dpui-text);
        }
      }
    
      .dp2-segment:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      /* --- src/primitives/overlay/overlay.css --- */
      .dp2-popover,
      .dp2-modal {
        --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
        --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
        color: var(--dpui-text);
        background: var(--dpui-card);
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        box-shadow: var(--dpui-shadow);
        font-size: var(--dpui-fs-sm);
      }
    
      .dp2-popover {
        position: fixed;
        z-index: var(--dpui-layer-popover);
        min-width: 240px;
        max-width: min(380px, calc(100vw - 24px));
        overflow: auto;
        opacity: 0;
        pointer-events: none;
        transform: translateY(var(--dpui-dist-nudge)) scale(var(--dpui-scale-dropdown-exit));
        scale: calc(var(--dpui-scale-dropdown) / var(--dpui-scale-dropdown-exit));
        transition:
          opacity var(--dpui-dur-exit) var(--dpui-ease-settle),
          transform var(--dpui-dur-exit) var(--dpui-ease-settle),
          scale var(--dpui-dur-none) linear var(--dpui-dur-exit),
          visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);
        visibility: hidden;
      }
    
      .dp2-popover[data-placement="below"] {
        transform: translateY(calc(-1 * var(--dpui-dist-nudge))) scale(var(--dpui-scale-dropdown-exit));
      }
    
      .dp2-popover[data-open="true"] {
        opacity: 1;
        pointer-events: auto;
        transform: none;
        scale: 1;
        visibility: visible;
        transition:
          opacity var(--dpui-dur-open) var(--dpui-ease-settle),
          transform var(--dpui-dur-open) var(--dpui-ease-settle),
          scale var(--dpui-dur-open) var(--dpui-ease-settle),
          visibility var(--dpui-dur-none) linear;
      }
    
      .dp2-modal-scrim {
        position: fixed;
        inset: 0;
        z-index: var(--dpui-layer-modal);
        display: grid;
        place-items: center;
        padding: 16px;
        background: var(--dpui-scrim);
        opacity: 0;
        transition:
          opacity var(--dpui-dur-exit) var(--dpui-ease),
          visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);
        visibility: hidden;
      }
    
      .dp2-modal-scrim[data-open="true"] {
        opacity: 1;
        visibility: visible;
        transition:
          opacity var(--dpui-dur-open) var(--dpui-ease),
          visibility var(--dpui-dur-none) linear;
      }
    
      .dp2-modal {
        display: flex;
        flex-direction: column;
        width: min(560px, 100%);
        max-height: min(720px, calc(100vh - 32px));
        border-radius: var(--dpui-r-lg);
        background: var(--dpui-overlay);
        box-shadow: var(--dpui-modal-shadow);
        overflow: hidden;
        transform: scale(var(--dpui-scale-dialog));
        transition: transform var(--dpui-dur-exit) var(--dpui-ease-settle);
      }
    
      .dp2-modal[data-size="sm"] {
        width: min(400px, 100%);
      }
    
      .dp2-modal[data-size="lg"] {
        width: min(720px, 100%);
      }
    
      .dp2-modal-scrim[data-open="true"] .dp2-modal {
        transform: none;
        transition: transform var(--dpui-dur-open) var(--dpui-ease-settle);
      }
    
      .dp2-overlay-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        border-bottom: 0.5px solid var(--dpui-line);
      }
    
      .dp2-overlay-title {
        min-width: 0;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 600;
      }
    
      .dp2-popover .dp2-overlay-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-overlay-actions {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex: none;
      }
    
      .dp2-overlay-body {
        padding: 14px;
        overflow: auto;
      }
    
      .dp2-overlay-foot {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding: 10px 14px;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-overlay-close {
        flex: none;
        border: 0;
        border-radius: var(--dpui-r-sm);
        padding: 4px 8px;
        color: var(--dpui-subtle);
        background: transparent;
        font: inherit;
        font-size: var(--dpui-fs-xs);
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-overlay-close:hover {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-popover-item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: var(--dpui-menu-row-h);
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 2px 7px;
        color: var(--dpui-text);
        background: transparent;
        font: inherit;
        font-size: var(--dpui-fs-sm);
        text-align: left;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-popover-item:hover:not(:disabled) {
          background: var(--dpui-hover);
        }
      }
    
      @media (pointer: coarse) {
        .dp2-popover-item {
          min-height: var(--dpui-control-h);
        }
      }
    
      .dp2-popover-item:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      .dp2-popover-item-icon {
        display: inline-flex;
        align-items: center;
        color: var(--dpui-muted);
        margin-top: 2px;
      }
    
      .dp2-popover-item-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
    
      .dp2-popover-item-label {
        color: var(--dpui-text);
        font-weight: 500;
      }
    
      .dp2-popover-item-desc {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-popover-divider {
        margin: 6px 0;
        border: 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      /* --- src/patterns/settings/settings.css --- */
      .dp2-settings-root,
      .dp2-settings-page,
      .dp2-settings-page * {
        min-width: 0;
      }
    
      .dp2-settings-page {
        display: flex;
        flex-direction: column;
        gap: 16px;
        width: 100%;
        color: var(--dpui-text);
        font-family: var(--dsw-font-family, inherit);
        font-size: var(--dpui-fs-md);
      }
    
      .dp2-settings-page[data-variant="section"] {
        padding-top: 16px;
      }
    
      .dp2-settings-page[data-variant="card"] {
        padding: 18px 20px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-surface);
      }
    
      .dp2-settings-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px 16px;
      }
    
      .dp2-settings-header-text {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
    
      .dp2-settings-header-actions {
        display: flex;
        align-items: center;
        flex: none;
        gap: 8px;
      }
    
      .dp2-settings-title {
        margin: 0;
        color: var(--dpui-text);
        font-family: var(--dsw-font-family, inherit);
        font-size: var(--dpui-fs-lg);
        font-weight: 600;
        line-height: 1.35;
      }
    
      .dp2-settings-description {
        margin: 0;
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 1.5;
      }
    
      .dp2-settings-fieldset {
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
      }
    
      .dp2-settings-content,
      .dp2-settings-group-content,
      .dp2-settings-panels {
        display: flex;
        flex-direction: column;
      }
    
      .dp2-settings-group {
        padding: 24px 0 4px;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-settings-group:first-child {
        padding-top: 16px;
        border-top: 0;
      }
    
      .dp2-settings-group-title {
        margin: 0 0 4px;
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        font-weight: 600;
        letter-spacing: 0.04em;
        line-height: 18px;
      }
    
      .dp2-settings-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px 8px;
        padding: 16px 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-settings-row:first-child,
      .dp2-notice + .dp2-settings-row {
        border-top: 0;
      }
    
      .dp2-settings-row[data-layout="block"] {
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
      }
    
      .dp2-settings-row[data-sub="true"] {
        border-top: 0;
        padding-top: 0;
      }
    
      .dp2-settings-row[data-sub="true"]:not([data-layout="block"]) {
        margin-left: 8px;
        padding: 6px 0 10px 14px;
        border-left: 1.5px solid var(--dpui-border);
      }
    
      .dp2-settings-row[data-sub="true"][data-nested="true"]:not([data-layout="block"]) {
        margin-left: 22px;
      }
    
      /* When disabled, dim primary text & controls while keeping explanatory note readable */
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-head,
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-description,
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-control {
        opacity: 0.5;
      }
    
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-control {
        pointer-events: none;
      }
    
      .dp2-settings-row-text {
        flex: 1 1 140px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding-right: 40px;
      }
    
      .dp2-settings-row[data-control-width="wide"] .dp2-settings-row-text {
        flex: 1 1 220px;
      }
    
      .dp2-settings-row[data-layout="block"] .dp2-settings-row-text {
        flex: none;
        padding-right: 0;
      }
    
      .dp2-settings-row-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
    
      .dp2-settings-row-title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
    
      .dp2-settings-row-lead,
      .dp2-settings-row-aside {
        display: inline-flex;
        align-items: center;
        flex: none;
        gap: 6px;
      }
    
      .dp2-settings-row-title {
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 400;
        line-height: 22px;
      }
    
      .dp2-settings-row-description {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
      }
    
      .dp2-settings-row-note {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
      }
    
      .dp2-settings-row-note[data-tone="accent"] {
        color: var(--dpui-accent);
      }
    
      .dp2-settings-row-note[data-tone="warn"] {
        color: var(--dpui-warning);
      }
    
      .dp2-settings-row-note[data-tone="error"] {
        color: var(--dpui-error);
      }
    
      .dp2-settings-row-error {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 4px 8px;
        color: var(--dpui-error);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
      }
    
      .dp2-settings-row-error-text {
        min-width: 0;
      }
    
      .dp2-settings-row-retry {
        flex: none;
        border: 0;
        padding: 0;
        background: transparent;
        color: var(--dpui-accent);
        font: inherit;
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 2px;
        cursor: pointer;
        transition: opacity var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-settings-row-retry:hover:not(:disabled) {
          opacity: 0.8;
        }
      }
    
      .dp2-settings-row-retry:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-settings-row[data-busy="true"] .dp2-settings-row-control {
        cursor: progress;
      }
    
      .dp2-settings-row-control {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
      }
    
      .dp2-settings-row[data-layout="block"] .dp2-settings-row-control {
        width: 100%;
        display: block;
      }
    
      .dp2-settings-tabs {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    
      .dp2-settings-tab-list {
        display: flex;
        width: 100%;
      }
    
      .dp2-settings-tab {
        flex: 1 1 0;
        min-width: max-content;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
      }
    
      .dp2-settings-tab-icon {
        display: inline-flex;
        align-items: center;
      }
    
      .dp2-settings-tab-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-settings-tab-badge {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-settings-panels {
        position: relative;
      }
    
      .dp2-settings-panel {
        display: flex;
        flex-direction: column;
        outline: none;
      }
    
      .dp2-settings-panel[data-active="true"][data-direction="forward"] {
        --dp2-panel-shift: var(--dpui-dist-travel);
        animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;
      }
    
      .dp2-settings-panel[data-active="true"][data-direction="back"] {
        --dp2-panel-shift: calc(-1 * var(--dpui-dist-travel));
        animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;
      }
    
      .dp2-preview-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 8px;
        width: 100%;
      }
    
      .dp2-preview-card {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        padding: 12px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-card);
        color: var(--dpui-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition:
          border-color var(--dpui-dur-feedback) var(--dpui-ease),
          box-shadow var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-preview-card:hover:not(:disabled):not([data-active="true"]) {
          border-color: var(--dpui-border-hover);
        }
      }
    
      .dp2-preview-card[data-active="true"] {
        border-color: var(--dsw-alias-appearance-selected-border, var(--dpui-accent));
        background: var(--dsw-alias-appearance-selected-fill, var(--dpui-card));
        box-shadow: 0 0 0 1px var(--dsw-alias-appearance-selected-border, var(--dpui-accent));
      }
    
      .dp2-preview-card:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-preview-card-label {
        font-size: var(--dpui-fs-sm);
        font-weight: 600;
      }
    
      .dp2-preview-card-content {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-dirty-bar {
        position: sticky;
        bottom: 0;
        z-index: var(--dpui-layer-sticky);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 14px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-overlay);
        box-shadow: var(--dpui-shadow);
        animation: dp2-dirty-in var(--dpui-dur-open) var(--dpui-spring) both;
      }
    
      .dp2-dirty-message {
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        font-weight: 500;
      }
    
      .dp2-dirty-actions {
        display: flex;
        flex: none;
        gap: 8px;
      }
    
      [data-readonly="true"] .dp2-dirty-bar {
        display: none;
      }
    
      @container (max-width: 39em) {
        .dp2-settings-tab-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
        }
    
        .dp2-settings-tab {
          min-width: 0;
        }
      }
    
      @keyframes dp2-settings-panel-in {
        from {
          opacity: 0;
          filter: blur(var(--dpui-blur-enter));
          transform: translateX(var(--dp2-panel-shift, var(--dpui-dist-travel)));
        }
        to {
          opacity: 1;
          filter: none;
          transform: none;
        }
      }
    
      @keyframes dp2-dirty-in {
        from {
          opacity: 0;
          transform: translateY(var(--dpui-dist-nudge));
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
    
      /* --- src/patterns/models/models.css --- */
      .dp2-model-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        min-width: 0;
      }
    
      .dp2-model-toolbar {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px 12px;
      }
    
      .dp2-model-search {
        position: relative;
        flex: 1 1 200px;
        min-width: 0;
      }
    
      .dp2-model-search .dp2-input {
        padding-right: 54px;
      }
    
      .dp2-model-search-clear {
        position: absolute;
        top: 50%;
        right: 4px;
        transform: translateY(-50%);
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 2px 6px;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        cursor: pointer;
      }
    
      @media (hover: hover) {
        .dp2-model-search-clear:hover {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-model-toolbar-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
    
      .dp2-model-toolbar-actions .dp2-button {
        min-height: var(--dpui-control-h);
        border-radius: var(--dpui-r-sm);
      }
    
      .dp2-model-count {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        font-variant-numeric: tabular-nums;
        margin-right: 4px;
      }
    
      .dp2-model-empty {
        padding: 20px 12px;
        border-top: 0.5px solid var(--dpui-line);
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-sm);
        text-align: center;
      }
    
      .dp2-model-groups {
        display: flex;
        flex-direction: column;
      }
    
      .dp2-model-group {
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-group-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        padding: 10px 0 6px;
        border: 0;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        font-weight: 650;
        letter-spacing: 0.03em;
        text-align: left;
      }
    
      .dp2-model-group-toggle {
        cursor: pointer;
        transition: color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-model-group-toggle:hover {
          color: var(--dpui-text);
        }
      }
    
      .dp2-model-group-chevron {
        width: 12px;
        text-align: center;
      }
    
      .dp2-model-group-label {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-model-group-count {
        flex: none;
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
    
      .dp2-model-items {
        display: flex;
        flex-direction: column;
      }
    
      .dp2-model-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-row:first-child {
        border-top: 0;
      }
    
      .dp2-model-row[data-disabled="true"] {
        opacity: 0.52;
      }
    
      .dp2-model-row-info {
        display: flex;
        flex-direction: column;
        gap: 3px;
        flex: 1 1 auto;
        min-width: 0;
      }
    
      .dp2-model-row-title-line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
    
      .dp2-model-row-name {
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 500;
        line-height: 20px;
        overflow-wrap: anywhere;
      }
    
      .dp2-model-row-desc,
      .dp2-model-row-meta {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
        overflow-wrap: anywhere;
      }
    
      .dp2-model-row-trailing {
        display: flex;
        align-items: center;
        flex: none;
        gap: 8px;
      }
    
      .dp2-model-row-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
    
      .dp2-model-skeleton {
        display: flex;
        flex-direction: column;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-skeleton-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-skeleton-row:first-child {
        border-top: 0;
      }
    
      .dp2-model-skeleton-lines {
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
      }
    
      .dp2-model-skeleton-title,
      .dp2-model-skeleton-desc,
      .dp2-model-skeleton-switch {
        display: block;
        background: var(--dpui-track);
        opacity: 0.72;
      }
    
      .dp2-model-skeleton-title {
        width: 38%;
        min-width: 110px;
        height: 14px;
        border-radius: var(--dpui-r-xs);
      }
    
      .dp2-model-skeleton-desc {
        width: 62%;
        min-width: 160px;
        height: 11px;
        border-radius: var(--dpui-r-xs);
      }
    
      .dp2-model-skeleton-switch {
        flex: none;
        width: 36px;
        height: 20px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
      }
    
      /* --- src/patterns/quota/quota.css --- */
      /* Progress bars */
      .dp2-quota-bar,
      .dp2-segmented-quota {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }
    
      .dp2-quota-bar[data-disabled="true"] {
        opacity: 0.52;
      }
    
      .dp2-quota-bar-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-quota-bar-label {
        color: var(--dpui-text);
        font-weight: 500;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-quota-bar-value {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex: none;
        color: var(--dpui-muted);
        font-variant-numeric: tabular-nums;
      }
    
      .dp2-quota-bar-badge {
        padding: 0 5px;
      }
    
      .dp2-quota-track,
      .dp2-segmented-quota-track {
        position: relative;
        display: flex;
        width: 100%;
        height: 6px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-track);
        overflow: hidden;
      }
    
      .dp2-quota-bar[data-size="sm"] .dp2-quota-track {
        height: 4px;
      }
    
      .dp2-quota-fill,
      .dp2-segmented-quota-slice {
        height: 100%;
        background: var(--dpui-accent);
        transition: width var(--dpui-dur-slide) var(--dpui-ease);
      }
    
      .dp2-quota-fill {
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
      }
    
      .dp2-quota-fill[data-tone="ok"],
      .dp2-segmented-quota-slice[data-tone="ok"] {
        background: var(--dpui-success);
      }
    
      .dp2-quota-fill[data-tone="warn"],
      .dp2-segmented-quota-slice[data-tone="warn"] {
        background: var(--dpui-warning);
      }
    
      .dp2-quota-fill[data-tone="error"],
      .dp2-segmented-quota-slice[data-tone="error"] {
        background: var(--dpui-error);
      }
    
      .dp2-quota-fill[data-tone="idle"],
      .dp2-quota-fill[data-tone="default"],
      .dp2-segmented-quota-slice[data-tone="idle"],
      .dp2-segmented-quota-slice[data-tone="default"] {
        background: var(--dpui-idle);
      }
    
      .dp2-quota-bar-subtitle {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-segmented-quota-legend {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px 12px;
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-segmented-quota-legend-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: var(--dpui-subtle);
      }
    
      .dp2-segmented-quota-legend-label {
        color: var(--dpui-text);
      }
    
      .dp2-segmented-quota-legend-value {
        font-variant-numeric: tabular-nums;
      }
    
      /* Composer pill trigger \u2014 compact and restrained for DSH composer bars */
      .dp2-quota-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 26px;
        padding: 0 9px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        transition:
          background-color var(--dpui-dur-feedback) var(--dpui-ease),
          border-color var(--dpui-dur-feedback) var(--dpui-ease),
          color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-quota-pill[aria-expanded="true"] {
        background: var(--dpui-hover);
        border-color: var(--dpui-border);
        color: var(--dpui-text);
      }
    
      @media (hover: hover) {
        .dp2-quota-pill:hover:not(:disabled) {
          background: var(--dpui-hover);
          border-color: var(--dpui-border);
          color: var(--dpui-text);
        }
      }
    
      .dp2-quota-pill:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-quota-pill-label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
    
      .dp2-quota-pill-bars {
        display: inline-flex;
        flex-direction: column;
        justify-content: center;
        flex: none;
        width: 28px;
        gap: 2px;
      }
    
      .dp2-quota-pill-bars[data-sparse="true"] {
        gap: 3px;
      }
    
      .dp2-quota-mini-bar {
        display: block;
        width: 100%;
        height: 3px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-track);
        overflow: hidden;
      }
    
      .dp2-quota-pill-bars[data-count="3"] .dp2-quota-mini-bar {
        height: 4px;
      }
    
      .dp2-quota-pill-bars[data-count="2"] .dp2-quota-mini-bar {
        height: 5px;
      }
    
      .dp2-quota-pill-bars[data-count="1"] .dp2-quota-mini-bar {
        height: 6px;
      }
    
      .dp2-quota-mini-fill {
        display: block;
        height: 100%;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-accent);
        transition: width var(--dpui-dur-slide) var(--dpui-ease);
      }
    
      .dp2-quota-mini-bar[data-tone="ok"] .dp2-quota-mini-fill {
        background: var(--dpui-success);
      }
    
      .dp2-quota-mini-bar[data-tone="warn"] .dp2-quota-mini-fill {
        background: var(--dpui-warning);
      }
    
      .dp2-quota-mini-bar[data-tone="error"] .dp2-quota-mini-fill {
        background: var(--dpui-error);
      }
    
      .dp2-quota-mini-bar[data-tone="idle"] .dp2-quota-mini-fill,
      .dp2-quota-mini-bar[data-tone="default"] .dp2-quota-mini-fill {
        background: var(--dpui-idle);
      }
    
      .dp2-quota-pill[data-compact="true"] {
        padding: 0 7px;
        gap: 5px;
      }
    
      .dp2-quota-pill-flag {
        color: var(--dpui-warning);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-quota-popover {
        min-width: 280px;
      }
    
      .dp2-quota-popover-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    
      .dp2-quota-popover-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-quota-popover-footer[data-split="true"] {
        justify-content: space-between;
      }
    
      /* TurnUsageLine \u2014 compact, pure-presentational single-line usage summary */
      .dp2-turn-usage {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        max-width: 100%;
        min-width: 0;
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 1.4;
        font-variant-numeric: tabular-nums;
        -webkit-user-select: text;
        user-select: text;
      }
    
      .dp2-turn-usage[data-loading="true"] {
        opacity: 0.64;
      }
    
      .dp2-turn-usage-leading {
        display: inline-flex;
        align-items: center;
        flex: none;
        color: var(--dpui-caption);
      }
    
      .dp2-turn-usage-items {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 8px;
        min-width: 0;
      }
    
      .dp2-turn-usage-item {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
        max-width: 100%;
      }
    
      .dp2-turn-usage-item + .dp2-turn-usage-item::before {
        content: "\xB7";
        margin-right: 4px;
        color: var(--dpui-caption);
      }
    
      .dp2-turn-usage-item[data-tone="ok"] .dp2-turn-usage-value {
        color: var(--dpui-success);
      }
    
      .dp2-turn-usage-item[data-tone="warn"] .dp2-turn-usage-value {
        color: var(--dpui-warning);
      }
    
      .dp2-turn-usage-item[data-tone="error"] .dp2-turn-usage-value {
        color: var(--dpui-error);
      }
    
      .dp2-turn-usage-item[data-tone="brand"] .dp2-turn-usage-value {
        color: var(--dpui-accent);
      }
    
      .dp2-turn-usage-item[data-tone="idle"] .dp2-turn-usage-value {
        color: var(--dpui-idle);
      }
    
      .dp2-turn-usage-label {
        color: var(--dpui-caption);
        white-space: nowrap;
      }
    
      .dp2-turn-usage-value {
        color: var(--dpui-muted);
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-turn-usage-approx {
        color: var(--dpui-caption);
        flex: none;
      }
    
      .dp2-turn-usage-loading {
        color: var(--dpui-caption);
      }
    
      .dp2-turn-usage-refresh {
        flex: none;
        padding: 2px 6px;
        min-height: 22px;
        font-size: var(--dpui-fs-xs);
        color: var(--dpui-subtle);
      }
    
      @media (hover: hover) {
        .dp2-turn-usage-refresh:hover:not(:disabled) {
          color: var(--dpui-text);
          background: var(--dpui-hover);
        }
      }
    }
    `;var bn="2026-12-26.1";var ni={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},ti={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var ri="data-dpui-style",St="data-dpui-rev",Ct=Symbol.for("dsh-provider-ui.style-refcount.v2"),Nt=globalThis;function Ka(){return Nt[Ct]||(Nt[Ct]={counts:new WeakMap}),Nt[Ct].counts}function Ga(e,n){return e.localeCompare(n,"en",{numeric:!0})}function $n(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Ka(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${ri}="${"v2"}"]`,a=e.head.querySelector(r);if(!a)a=e.createElement("style"),a.setAttribute(ri,"v2"),a.setAttribute(St,bn),a.textContent=Dn,e.head.appendChild(a);else{let s=a.getAttribute(St)??"";Ga(bn,s)>0&&(a.setAttribute(St,bn),a.textContent=Dn)}let o=!1;return()=>{if(o)return;o=!0;let s=n.get(e)??0;s<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,s-1)}}function Ha(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function Wa(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function ii(e,n){if(Wa(e))return 0;let t=ni[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let a=r.getComputedStyle(e).getPropertyValue(ti[n]);return Ha(a)??t}catch{return t}}var oi=require("react"),ai="data-dpui-gutter",Tt=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),Et=globalThis;function Ya(){return Et[Tt]||(Et[Tt]=new WeakMap),Et[Tt]}function Qa(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function si(e,n=!0){(0,oi.useEffect)(()=>{if(!n)return;let t=Qa(e.current);if(!t)return;let r=Ya(),a=r.get(t)??0;return r.set(t,a+1),a===0&&t.setAttribute(ai,"stable"),()=>{let o=r.get(t)??0;o<=1?(r.delete(t),t.removeAttribute(ai)):r.set(t,o-1)}},[n,e])}var di="data-dpui-page-zoom";function li(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function wn(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(di)??e.documentElement?.getAttribute(di);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?li(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let a=e.documentElement?li(t.getComputedStyle(e.documentElement).zoom):null;if(a!==null&&a!==1)return a}return 1}function pi(e,n=wn()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function _t(e,n=wn()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function fi(e=typeof window>"u"?void 0:window,n=wn(e?.document)){return _t({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function Xe(e,n){return Number.isFinite(e)?e:n}function mi(e,n,t,r={}){let a=Math.max(0,Xe(r.margin??12,12)),o=Math.max(0,Xe(r.gap??8,8)),s=r.side??"above",l=r.align??"end",d=Math.max(0,Xe(n.width,0)),f=Math.max(0,Xe(n.height,0)),c=Math.max(0,Xe(t.width,0)),h=Math.max(0,Xe(t.height,0)),g={above:Math.max(0,e.top-o-a),below:Math.max(0,h-e.bottom-o-a),left:Math.max(0,e.left-o-a),right:Math.max(0,c-e.right-o-a)},b={above:"below",below:"above",left:"right",right:"left"},p=s==="left"||s==="right"?d:f,v=b[s],C=g[s]>=p||g[s]>=g[v]?s:v,k=Math.max(0,Xe(r.minHeight??120,120)),y=C==="above"||C==="below"?g[C]:Math.max(0,h-a*2),T=Math.min(r.maxHeight??520,Math.max(k,y)),_=Math.max(0,Math.min(T,Math.max(k,h-a*2))),P=Math.min(f,_),m=l==="end"?e.right-d:e.left,x=l==="end"?"right":"left",w=m,O=e.bottom+o,D=`${x} top`;C==="above"?(w=m,O=e.top-P-o,D=`${x} bottom`):C==="below"?(w=m,O=e.bottom+o,D=`${x} top`):C==="left"?(w=e.left-d-o,O=e.bottom-P,D="right bottom"):(w=e.right+o,O=e.bottom-P,D="left bottom");let $=Math.max(a,c-d-a),V=Math.max(a,h-P-a);return w=Math.min(Math.max(a,w),$),O=Math.min(Math.max(a,O),V),{left:w,top:O,maxHeight:_,side:C,transformOrigin:D}}var ui=Symbol.for("dsh-provider-ui.overlay-registry.v2"),ci=globalThis;function It(){let e=ci[ui];if(e)return e;let n={popovers:new Map,modals:[]};return ci[ui]=n,n}function gi(e,n){let t=It();for(let[a,o]of Array.from(t.popovers.entries()))a!==e&&o.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}function hi(e,n){let t=It();t.modals=t.modals.filter(a=>a.id!==e),t.modals.push({id:e,close:n});let r=!1;return()=>{if(r)return;r=!0;let a=t.modals.findIndex(o=>o.id===e&&o.close===n);a>=0&&t.modals.splice(a,1)}}function Mt(e){let n=It().modals;return n.length>0&&n[n.length-1]?.id===e}var ue=require("react");function qn({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[a,o]=(0,ue.useState)(e),[s,l]=(0,ue.useState)(!1),d=(0,ue.useRef)(!1),f=(0,ue.useRef)(!1),c=(0,ue.useRef)(e),h=(0,ue.useRef)(e),g=(0,ue.useRef)(null),b=(0,ue.useCallback)(()=>{g.current!==null&&(clearTimeout(g.current),g.current=null)},[]);(0,ue.useEffect)(()=>b,[b]),(0,ue.useEffect)(()=>{!d.current&&!f.current&&(h.current=e,c.current=e,o(e))},[e]);let p=(0,ue.useCallback)(x=>{b(),f.current=!1;let w=r?x.trim():x;h.current=w,c.current=w,w!==x&&o(w),w!==e&&n(w)},[b,n,r,e]),v=(0,ue.useCallback)(x=>{t<=0||(b(),g.current=setTimeout(()=>{g.current=null,d.current||p(x)},t))},[b,t,p]),C=(0,ue.useCallback)(()=>{d.current||p(h.current)},[p]),k=(0,ue.useCallback)(()=>{b(),f.current=!1;let x=c.current;h.current=x,o(x)},[b]),y=(0,ue.useCallback)(x=>{let w=x.target.value;f.current||(c.current=e,f.current=!0),h.current=w,o(w),d.current||v(w)},[v,e]),T=(0,ue.useCallback)(()=>{d.current=!0,l(!0),b()},[b]),_=(0,ue.useCallback)(x=>{d.current=!1,l(!1);let w=x.currentTarget.value;h.current=w,o(w),v(w)},[v]),P=(0,ue.useCallback)(()=>{!d.current&&f.current&&p(h.current)},[p]),m=(0,ue.useCallback)(x=>{d.current||x.nativeEvent.isComposing||(x.key==="Escape"?(x.preventDefault(),k()):x.key==="Enter"&&x.currentTarget.tagName==="INPUT"&&p(h.current))},[p,k]);return{value:a,dirty:a!==e,composing:s,commitNow:C,revert:k,inputProps:{value:a,onChange:y,onCompositionStart:T,onCompositionEnd:_,onBlur:P,onKeyDown:m}}}var X=require("react");function Ja(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function vi(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function Rt(e,n){if(n.size===0)return e;let t={...e};for(let[r,a]of n)t[r]=a.value;return t}function Xa(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let a of r.keys)t.add(a);return t}function Pt({source:e,revision:n,onCommit:t,isFieldEqual:r=Ja,rejectedMessage:a="Settings update was rejected"}){let o=(0,X.useRef)(e),s=(0,X.useRef)(n),l=(0,X.useRef)(t),d=(0,X.useRef)(r),f=(0,X.useRef)(a),c=(0,X.useRef)(!0),h=(0,X.useRef)(0),g=(0,X.useRef)(!1),b=(0,X.useRef)(null),p=(0,X.useRef)([]),v=(0,X.useRef)(new Map),C=(0,X.useRef)({}),k=(0,X.useRef)(new Map),[y,T]=(0,X.useState)(()=>new Map),[_,P]=(0,X.useState)(()=>new Set),[m,x]=(0,X.useState)(()=>({})),w=(0,X.useCallback)(()=>{for(let[A,z]of v.current)vi(z,o.current[A],s.current,d.current)&&v.current.delete(A)},[]),O=(0,X.useCallback)(()=>{c.current&&(w(),T(new Map(v.current)),P(Xa(b.current,p.current)),x({...C.current}))},[w]);(0,X.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,X.useEffect)(()=>{o.current=e,s.current=n,l.current=t,d.current=r,f.current=a,w()},[r,t,w,a,n,e]);let D=(0,X.useCallback)(async()=>{if(!g.current){g.current=!0;try{for(;p.current.length>0;){let A=p.current.shift();b.current=A,O();let z=Rt(o.current,v.current),j=!1,de;try{j=await l.current(A.patch,z)!==!1,j||(de=new Error(f.current))}catch(F){j=!1,de=F}b.current=null;for(let F of A.keys){let ce=v.current.get(F);!ce||ce.generation!==A.generation||(j?d.current(o.current[F],ce.value)?v.current.delete(F):v.current.set(F,{...ce,settled:!0,settledRevision:s.current}):(v.current.delete(F),C.current={...C.current,[F]:de},k.current.set(F,A.patch)))}O();for(let F of A.resolvers)F(j)}}finally{g.current=!1,b.current=null}}},[O]),$=(0,X.useCallback)(A=>{let z=Object.keys(A);if(z.length===0)return Promise.resolve(!0);w();let j=Rt(o.current,v.current);if(!z.some(B=>!d.current(j[B],A[B])||C.current[B]!==void 0))return Promise.resolve(!0);let F=++h.current,ce={...C.current};for(let B of z){delete ce[B],k.current.delete(B);let Y=v.current.get(B);v.current.set(B,{value:A[B],generation:F,settled:!1,baseValue:Y?Y.baseValue:o.current[B],settledRevision:void 0})}C.current=ce;let Ne=z.map(String).toSorted().join("\0");return new Promise(B=>{let Y=p.current[p.current.length-1];Y&&Y.keySig===Ne?(Y.patch={...Y.patch,...A},Y.generation=F,Y.resolvers.push(B)):p.current.push({keys:z,keySig:Ne,patch:{...A},generation:F,resolvers:[B]}),O(),D()})},[D,w,O]),V=(0,X.useCallback)((A,z)=>{let j={[A]:z};return $(j)},[$]),W=(0,X.useCallback)(async A=>{if(A!==void 0){let de=k.current.get(A);return de?$(de):!0}let z=Array.from(new Set(k.current.values()));if(z.length===0)return!0;let j=!0;for(let de of z)await $(de)||(j=!1);return j},[$]),E=(0,X.useCallback)(A=>{if(A!==void 0){if(C.current[A]===void 0&&!k.current.has(A))return;let z={...C.current};delete z[A],C.current=z,k.current.delete(A)}else{if(Object.keys(C.current).length===0&&k.current.size===0)return;C.current={},k.current.clear()}O()},[O]),M;for(let[A,z]of y)vi(z,e[A],n,r)&&(M??=new Map(y),M.delete(A));M&&T(M);let Q=(0,X.useMemo)(()=>Rt(e,y),[e,y]),K=(0,X.useCallback)(A=>_.has(A),[_]),L=(0,X.useCallback)(A=>m[A],[m]);return{value:Q,pending:_.size>0,pendingKeys:_,errors:m,isPending:K,errorOf:L,update:$,setField:V,retry:W,clearError:E}}var Un=require("react/jsx-runtime"),ge=require("react");var Fn={isMobile:!1,embedded:!1,messages:Bn},jn=(0,ge.createContext)(Fn);function xi(e){let[n,t]=(0,ge.useState)(()=>e&&typeof document<"u"?zn(document):void 0);return(0,ge.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(zn(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let a=new window.MutationObserver(r);return a.observe(document.documentElement,{attributeFilter:["lang"]}),()=>a.disconnect()},[e]),e?n:void 0}function ve(){return(0,ge.useContext)(jn)}function wi({portal:e,viewport:n,theme:t,locale:r,isMobile:a,embedded:o,close:s,messages:l,children:d}){(0,ge.useInsertionEffect)(()=>$n(),[]);let f=(0,ge.useContext)(jn),c=f===Fn,h=r===void 0&&f.locale===void 0,g=xi(h),b=r??f.locale??g,p=(0,ge.useMemo)(()=>{let C=c||r!==void 0&&r!==f.locale?Ln(b):f.messages;return l?{...C,...l}:C},[c,r,l,f.locale,f.messages,b]),v=(0,ge.useMemo)(()=>({portal:e??f.portal,viewport:n??f.viewport,theme:t??f.theme,locale:b,isMobile:a??f.isMobile,embedded:o??f.embedded,close:s??f.close,messages:p}),[s,o,a,p,f,e,b,t,n]);return(0,Un.jsx)(jn.Provider,{value:v,children:d})}function bi(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function Ze({theme:e,contents:n=!1,className:t,style:r,ref:a,children:o,...s}){let l=ve(),d=l===Fn,f=xi(d),[c,h]=(0,ge.useState)(()=>typeof document>"u"?void 0:bi(document));(0,ge.useInsertionEffect)(()=>$n(),[]),(0,ge.useEffect)(()=>{let T=()=>h(bi(document));T();let _=new window.MutationObserver(T);for(let P of[document.documentElement,document.body])_.observe(P,{attributeFilter:["class","data-ds-dark-theme"]});return()=>_.disconnect()},[]);let g=c??"light",b=e??l.theme,p=b??c,v=b&&b!==g?b:void 0,C=n?{display:"contents",...r}:r,k=(0,ge.useMemo)(()=>d&&f?{...Fn,locale:f,messages:Ln(f)}:null,[f,d]),y=k?(0,Un.jsx)(jn.Provider,{value:k,children:o}):o;return(0,Un.jsx)("div",{...s,ref:a,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":p,"data-dpui-theme-force":v,style:C,children:y})}var Fe=require("react/jsx-runtime"),Re=require("react");var me=(...e)=>e.filter(Boolean).join(" ");function At(e,n){return typeof e=="string"&&e.length>0?e:n}function I({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:a,className:o,type:s="button",children:l,ref:d,...f}){return(0,Fe.jsxs)("button",{...f,ref:d,type:s,className:me("dp2-button",o),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:a||t,"aria-busy":t||void 0,children:[t?(0,Fe.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,Fe.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:l})]})}function Ot({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:a=3e3,onKeyDown:o,variant:s="danger",...l}){let{messages:d}=ve(),[f,c]=(0,Re.useState)(!1),h=(0,Re.useRef)(null);r&&f&&c(!1);let g=(0,Re.useCallback)(()=>{h.current!==null&&clearTimeout(h.current),h.current=null},[]);return(0,Re.useEffect)(()=>g,[g]),(0,Re.useEffect)(()=>{r&&g()},[g,r]),(0,Fe.jsx)(I,{...l,variant:s,disabled:r,onClick:()=>{if(!r){if(f){g(),c(!1),t();return}c(!0),g(),h.current=setTimeout(()=>{h.current=null,c(!1)},a)}},onKeyDown:v=>{f&&v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),g(),c(!1)),o?.(v)},"aria-live":"polite","data-confirming":f?"true":void 0,children:f?n??d.confirm:e})}function we({checked:e,onChange:n,disabled:t,className:r,ref:a,...o}){let[s,l]=(0,Re.useState)(!1);return(0,Fe.jsx)("button",{...o,ref:a,type:"button",role:"switch",className:me("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":s?"true":void 0,onClick:()=>{t||(l(!0),n(!e))},children:(0,Fe.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var ln=require("react/jsx-runtime"),Za=require("react");function Pe({className:e,ref:n,...t}){return(0,ln.jsx)("input",{...t,ref:n,className:me("dp2-input",e)})}function Vn({className:e,ref:n,...t}){return(0,ln.jsx)("textarea",{...t,ref:n,className:me("dp2-textarea",e)})}function je({className:e,ref:n,...t}){return(0,ln.jsx)("select",{...t,ref:n,className:me("dp2-select",e)})}var xe=require("react/jsx-runtime"),Kn=require("react");function pe({tone:e="default",className:n,...t}){return(0,xe.jsx)("span",{...t,className:me("dp2-tag",n),"data-tone":e})}function Bt({active:e=!1,className:n,ref:t,type:r="button",...a}){return(0,xe.jsx)("button",{...a,ref:t,type:r,className:me("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Lt({tone:e="idle",className:n,...t}){return(0,xe.jsx)("span",{...t,"aria-hidden":"true",className:me("dp2-status-dot",n),"data-tone":e})}function Ae({kind:e="info",icon:n,title:t,action:r,dismissible:a=!1,onDismiss:o,dismissLabel:s,role:l,className:d,children:f,...c}){let{messages:h}=ve(),[g,b]=(0,Kn.useState)(!1);if(g)return null;let p=s??h.dismiss,v=At(s,h.dismiss),C=r!==void 0||a;return(0,xe.jsxs)("div",{...c,className:me("dp2-notice",d),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":a?"true":void 0,role:l??(e==="error"?"alert":"status"),children:[n!==void 0?(0,xe.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,xe.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,xe.jsx)("div",{className:"dp2-notice-title",children:t}):null,f!==void 0?(0,xe.jsx)("div",{className:"dp2-notice-content",children:f}):null]}),C?(0,xe.jsxs)("div",{className:"dp2-notice-actions",children:[r,a?(0,xe.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":v,onClick:()=>{o||b(!0),o?.()},children:(0,xe.jsx)("span",{"aria-hidden":"true",children:p})}):null]}):null]})}function Ie({label:e,value:n,className:t,...r}){return(0,xe.jsxs)("div",{...r,className:me("dp2-key-value",t),children:[(0,xe.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,xe.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var Ve=require("react/jsx-runtime");function Z({as:e="span",size:n="sm",tone:t="default",weight:r,mono:a=!1,truncate:o=!1,wrap:s,htmlFor:l,className:d,...f}){return(0,Ve.jsx)(e,{...f,htmlFor:e==="label"?l:void 0,className:me("dp2-text",d),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":a?"true":void 0,"data-truncate":o?"true":void 0,"data-wrap":s})}function yn({icon:e,title:n,description:t,action:r,surface:a="card",align:o="center",compact:s=!1,className:l,...d}){return(0,Ve.jsxs)("div",{...d,className:me("dp2-empty-state",l),"data-surface":a,"data-align":o,"data-compact":s?"true":void 0,children:[e!==void 0?(0,Ve.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,Ve.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,Ve.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,Ve.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var zt=require("react/jsx-runtime");function se({gap:e,className:n,style:t,...r}){return(0,zt.jsx)("div",{...r,className:me("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function J({gap:e,between:n=!1,wrap:t=!0,align:r,className:a,style:o,...s}){return(0,zt.jsx)("div",{...s,className:me("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",a),"data-align":r&&r!=="center"?r:void 0,style:{...o,...e?{"--dp2-row-gap":e}:void 0}})}var Gn=require("react/jsx-runtime"),ye=require("react");function Hn({className:e,children:n,ref:t,...r}){return(0,Gn.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function eo(e){return e.querySelector('[data-active="true"]')}function Wn(e){let n=(0,ye.useRef)(null),t=(0,ye.useRef)(null),r=(0,ye.useRef)(null),a=(0,ye.useRef)(null),o=(0,ye.useRef)(!1),s=(0,ye.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),l=(0,ye.useCallback)(()=>{let c=n.current;if(!c)return;let h=eo(c);if(!h){a.current=null,o.current=!1,c.removeAttribute("data-has-highlight"),c.removeAttribute("data-pill-animated");return}let g=c.getBoundingClientRect(),b=h.getBoundingClientRect();if(g.width<=0||b.width<=0||b.height<=0)return;let p=c.offsetWidth>0?g.width/c.offsetWidth:1,v=Number.isFinite(p)&&p>0?p:1,C=Math.round(((b.left-g.left)/v-c.clientLeft)*100)/100,k=Math.round(((b.top-g.top)/v-c.clientTop)*100)/100,y=Math.round(b.width/v*100)/100,T=Math.round(b.height/v*100)/100,_=a.current;_&&_.x===C&&_.y===k&&_.w===y&&_.h===T||(a.current={x:C,y:k,w:y,h:T},c.style.setProperty("--dp2-highlight-x",`${C}px`),c.style.setProperty("--dp2-highlight-y",`${k}px`),c.style.setProperty("--dp2-highlight-w",`${y}px`),c.style.setProperty("--dp2-highlight-h",`${T}px`),c.setAttribute("data-has-highlight","true"),o.current||(o.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),d=(0,ye.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){l();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,l()})},[l]),f=(0,ye.useCallback)(()=>{s(),a.current=null,o.current=!1;let c=n.current;c&&(c.removeAttribute("data-has-highlight"),c.removeAttribute("data-pill-animated"),c.style.removeProperty("--dp2-highlight-x"),c.style.removeProperty("--dp2-highlight-y"),c.style.removeProperty("--dp2-highlight-w"),c.style.removeProperty("--dp2-highlight-h"))},[s]);return(0,ye.useLayoutEffect)(l,[e,l]),(0,ye.useLayoutEffect)(()=>{let c=n.current;if(!c)return f;let h=typeof ResizeObserver=="function"?new ResizeObserver(d):null,g=new Set,b=()=>{if(!h)return;let C=new Set(Array.from(c.children));for(let k of g)C.has(k)||(h.unobserve(k),g.delete(k));for(let k of C)g.has(k)||(h.observe(k),g.add(k))};h?.observe(c),b();let p=typeof MutationObserver=="function"?new MutationObserver(()=>{b(),d()}):null;p?.observe(c,{childList:!0});let v=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{v||d()}),()=>{v=!0,p?.disconnect(),h?.disconnect(),g.clear(),f()}},[d,f]),{ref:n,handle:{reflow:d,release:f}}}function yi(e,n,t){for(let r=1;r<=e.length;r+=1){let a=(n+t*r+e.length)%e.length;if(!e[a]?.disabled)return a}return-1}function Dt(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function Yn({options:e,value:n,onChange:t,ariaLabel:r,disabled:a=!1,className:o}){let{ref:s}=Wn(n),l=(0,ye.useRef)([]),d=e.findIndex(h=>h.value===n&&!h.disabled),f=d>=0?d:Dt(e,!1),c=(h,g)=>{if(a)return;let b=-1;if(h.key==="ArrowRight"||h.key==="ArrowDown"?b=yi(e,g,1):h.key==="ArrowLeft"||h.key==="ArrowUp"?b=yi(e,g,-1):h.key==="Home"?b=Dt(e,!1):h.key==="End"&&(b=Dt(e,!0)),b<0)return;h.preventDefault(),l.current[b]?.focus();let p=e[b];p&&!p.disabled&&p.value!==n&&t(p.value)};return(0,Gn.jsx)(Hn,{ref:s,className:o,role:"radiogroup","aria-label":r,"aria-disabled":a||void 0,children:e.map((h,g)=>{let b=h.value===n,p=a||h.disabled;return(0,Gn.jsx)("button",{ref:v=>{l.current[g]=v},type:"button",className:"dp2-segment",role:"radio","aria-checked":b,"data-active":b?"true":void 0,tabIndex:g===f?0:-1,disabled:p,onClick:()=>{!p&&h.value!==n&&t(h.value)},onKeyDown:v=>c(v,g),children:h.label},h.value)})})}var ne=require("react/jsx-runtime"),U=Zt(require("react"),1);function ki(e){return e?Array.from(e.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(n=>!n.closest("[inert]")&&!n.hidden):[]}var no=280,to=160;function ro(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function $t(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Si(e,n){let[t,r]=(0,U.useState)(e),[a,o]=(0,U.useState)(e),s=(0,U.useRef)(void 0);return e&&!t&&r(!0),!e&&a&&o(!1),(0,U.useEffect)(()=>()=>{s.current!==void 0&&clearTimeout(s.current)},[]),(0,U.useEffect)(()=>{if(e){s.current!==void 0&&(clearTimeout(s.current),s.current=void 0);let f=!1;return queueMicrotask(()=>{f||o(!0)}),()=>{f=!0}}if(!t)return;let l=n.current,d=l?ii(l,"exit"):0;if(d<=0){let f=!1;return queueMicrotask(()=>{f||r(!1)}),()=>{f=!0}}return s.current=setTimeout(()=>{s.current=void 0,r(!1)},d),()=>{s.current!==void 0&&(clearTimeout(s.current),s.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&a}}function io(e){return e!==null&&!e.closest("[inert]")}function ao(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function Ci({trigger:e,title:n,children:t,open:r,defaultOpen:a=!1,onOpenChange:o,closeLabel:s,showClose:l=!0,headerAction:d,className:f,side:c="above",align:h="end"}){let g=ve(),b=s??g.messages.close,p=(0,U.useRef)(null),v=(0,U.useRef)(null),C=(0,U.useRef)(null),[k,y]=(0,U.useState)(a),T=r!==void 0,_=T?r:k,[P,m]=(0,U.useState)(null),{present:x,visible:w}=Si(_,v),O=(0,U.useRef)(_);(0,U.useEffect)(()=>{O.current=_},[_]);let $=`dp2-popover-${(0,U.useId)()}`,V=`${$}-title`,W=typeof n=="string"&&n.trim().length>0,E=(0,U.useRef)(null),M=(0,U.useCallback)(B=>{B&&!io(p.current)||(B&&(C.current=p.current),O.current=B,T||y(B),o?.(B))},[T,o]),Q=(0,U.useCallback)(()=>{let B=p.current,Y=v.current;if(!B||!Y||typeof window>"u")return;let re=wn(B.ownerDocument),u=pi(B.getBoundingClientRect(),re),N=g.viewport?_t(g.viewport,re):fi(window,re);m(mi(u,{width:Y.offsetWidth||no,height:Y.offsetHeight||to},N,{side:c,align:h}))},[h,c,g.viewport]);(0,U.useLayoutEffect)(()=>{if(!x)return;Q();let B=v.current,Y=p.current,re=typeof ResizeObserver>"u"?null:new ResizeObserver(Q);re&&(B&&re.observe(B),Y&&re.observe(Y));let u=()=>Q();return window.addEventListener("resize",u),window.addEventListener("scroll",u,!0),()=>{re?.disconnect(),window.removeEventListener("resize",u),window.removeEventListener("scroll",u,!0)}},[Q,x]),(0,U.useEffect)(()=>{if(!(!x||!_))return E.current?.(),E.current=gi($,()=>M(!1)),()=>{E.current?.(),E.current=null}},[$,_,x,M]);let K=(0,U.useCallback)(B=>{B.key==="Escape"&&(B.preventDefault(),M(!1),$t(C,O))},[M]);(0,U.useEffect)(()=>{if(!x||!_||!w||typeof document>"u")return;let B=v.current;B&&!B.contains(document.activeElement)&&B.focus({preventScroll:!0})},[_,x,w]),(0,U.useEffect)(()=>{if(!x||!_||typeof document>"u")return;let B=Y=>{let re=Y.target;!re||p.current?.contains(re)||v.current?.contains(re)||M(!1)};return document.addEventListener("pointerdown",B,!0),g.portal||document.addEventListener("keydown",K,!0),()=>{document.removeEventListener("pointerdown",B,!0),g.portal||document.removeEventListener("keydown",K,!0)}},[K,_,x,M,g.portal]);let L=(0,U.useCallback)(B=>{let Y=B.key;if(Y!=="ArrowDown"&&Y!=="ArrowUp"&&Y!=="Home"&&Y!=="End")return;let re=v.current;if(!re)return;let u=re.ownerDocument.activeElement;if(u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"||u.tagName==="SELECT"))return;let N=Array.from(re.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(le=>!le.closest("[inert]")&&!le.hidden);if(N.length===0)return;B.preventDefault();let R=u?N.indexOf(u):-1,G=0;Y==="Home"?G=0:Y==="End"?G=N.length-1:Y==="ArrowDown"?G=R<0?0:(R+1)%N.length:Y==="ArrowUp"&&(G=R<0?N.length-1:(R-1+N.length)%N.length),N[G]?.focus()},[]),A=e.props.ref,z=e.props.onClick,j=(0,U.useCallback)(B=>{p.current=B,ro(A,B)},[A]),de=U.default.cloneElement(e,{ref:j,"aria-haspopup":"dialog","aria-expanded":_,onClick:B=>{z?.(B),B.defaultPrevented||M(!_)}}),F=x?(0,ne.jsxs)("div",{ref:v,className:f?`dp2-popover ${f}`:"dp2-popover","data-open":w?"true":"false","data-placement":P?.side??c,role:"dialog","aria-label":W?n:void 0,"aria-labelledby":W?void 0:V,style:ao(P,w),tabIndex:-1,onKeyDown:L,children:[(0,ne.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ne.jsx)("strong",{id:V,className:"dp2-overlay-title",title:W?n:void 0,children:n}),d!==void 0||l?(0,ne.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,ne.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":b,onClick:()=>{M(!1),$t(C,O)},children:b}):null]}):null]}),(0,ne.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,ce=g.portal,Ne=F?ce?(0,ne.jsx)(ce,{onKeyDownCapture:K,children:(0,ne.jsx)(Ze,{contents:!0,children:F})}):F:null;return(0,ne.jsxs)(ne.Fragment,{children:[de,Ne]})}function Ni({icon:e,description:n,className:t,children:r,type:a="button",...o}){return(0,ne.jsxs)("button",{...o,type:a,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,ne.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,ne.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,ne.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,ne.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function Ti({className:e}){return(0,ne.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}function Qn({open:e,onOpenChange:n,title:t,children:r,footer:a,size:o="md",closeLabel:s,showClose:l=!0,headerAction:d,className:f}){let c=ve(),h=s??c.messages.close,g=(0,U.useRef)(null),b=(0,U.useRef)(null),{present:p,visible:v}=Si(e,g),C=(0,U.useRef)(e);(0,U.useEffect)(()=>{C.current=e},[e]);let y=`dp2-modal-${(0,U.useId)()}`,T=`${y}-title`,_=typeof t=="string"&&t.trim().length>0,P=(0,U.useRef)(null),m=(0,U.useCallback)(()=>{C.current=!1,n?.(!1),$t(b,C)},[n]);(0,U.useEffect)(()=>{if(!(!p||!e))return P.current?.(),P.current=hi(y,m),()=>{P.current?.(),P.current=null}},[y,e,p,m]);let x=(0,U.useCallback)(D=>{if(!Mt(y))return;if(D.key==="Escape"){D.preventDefault(),m();return}if(D.key!=="Tab"||!g.current)return;let $=ki(g.current);if($.length===0){D.preventDefault(),g.current.focus();return}let V=$[0],W=$[$.length-1];!V||!W||(D.shiftKey&&document.activeElement===V?(D.preventDefault(),W.focus()):!D.shiftKey&&document.activeElement===W&&(D.preventDefault(),V.focus()))},[y,m]);(0,U.useEffect)(()=>{if(!p||!e||!v||typeof document>"u")return;let D=g.current;if(!D||D.contains(document.activeElement))return;let $=ki(D)[0],V=!1;return queueMicrotask(()=>{if(V)return;let W=$??D;W.isConnected&&W.focus()}),()=>{V=!0}},[e,p,v]),(0,U.useEffect)(()=>{if(!(!p||!e||typeof document>"u"))return c.portal||document.addEventListener("keydown",x,!0),()=>{c.portal||document.removeEventListener("keydown",x,!0)}},[x,e,p,c.portal]),(0,U.useLayoutEffect)(()=>{e&&typeof document<"u"&&document.activeElement&&document.activeElement!==document.body&&(b.current=document.activeElement)},[e]);let w=p?(0,ne.jsx)("div",{className:"dp2-modal-scrim","data-open":v?"true":"false",onPointerDown:D=>{D.target===D.currentTarget&&Mt(y)&&m()},children:(0,ne.jsxs)("div",{ref:g,className:f?`dp2-modal ${f}`:"dp2-modal","data-size":o,role:"dialog","aria-modal":"true","aria-label":_?t:void 0,"aria-labelledby":_?void 0:T,tabIndex:-1,children:[(0,ne.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ne.jsx)("strong",{id:T,className:"dp2-overlay-title",children:t}),d!==void 0||l?(0,ne.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,ne.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":h,onClick:m,children:h}):null]}):null]}),(0,ne.jsx)("div",{className:"dp2-overlay-body",children:r}),a!==void 0?(0,ne.jsx)("div",{className:"dp2-overlay-foot",children:a}):null]})}):null,O=c.portal;return w?O?(0,ne.jsx)(O,{onKeyDownCapture:x,children:(0,ne.jsx)(Ze,{contents:!0,children:w})}):w:null}var kn=require("react/jsx-runtime");function Me({title:e,children:n,className:t,...r}){return(0,kn.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,kn.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,kn.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var Ee=require("react/jsx-runtime"),Ei=require("react");function oo({title:e,description:n,actions:t,children:r,readOnly:a=!1,variant:o,className:s}){let l=ve(),d=(0,Ei.useRef)(null);si(d,!0);let f=o??(l.embedded?"embedded":"section"),c=e!==void 0||n!==void 0||t!==void 0;return(0,Ee.jsxs)("div",{ref:d,className:s?`dp2-settings-page ${s}`:"dp2-settings-page","data-variant":f,"data-embedded":l.embedded?"true":"false","data-readonly":a?"true":void 0,children:[c?(0,Ee.jsxs)("header",{className:"dp2-settings-header",children:[(0,Ee.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,Ee.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,Ee.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,Ee.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,Ee.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:a,children:(0,Ee.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function qt(e){return(0,Ee.jsx)(Ze,{className:"dp2-settings-root",children:(0,Ee.jsx)(oo,{...e})})}var ke=require("react/jsx-runtime");function he({title:e,description:n,control:t,aside:r,lead:a,children:o,note:s,noteTone:l="muted",busy:d=!1,error:f,onRetry:c,retryLabel:h,sub:g=!1,nested:b=!1,disabled:p=!1,layout:v="inline",controlWidth:C="compact",className:k,...y}){let{messages:T}=ve(),_=t??o,P=f!=null&&f!==!1,m=["dp2-settings-row",k].filter(Boolean).join(" ");return(0,ke.jsxs)("div",{className:m,"data-layout":v,"data-control-width":C,"data-sub":g?"true":void 0,"data-nested":b?"true":void 0,"data-disabled":p?"true":void 0,"data-busy":d?"true":void 0,"data-error":P?"true":void 0,...y,children:[(0,ke.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ke.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ke.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[a!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-lead",children:a}):null,(0,ke.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,s!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-note","data-tone":l,children:s}):null,P?(0,ke.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ke.jsx)("span",{className:"dp2-settings-row-error-text",children:f}),c?(0,ke.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:p||d,onClick:c,children:h??T.retry}):null]}):null]}),_!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-control","aria-busy":d?"true":void 0,children:_}):null]})}var Oe=require("react/jsx-runtime"),en=require("react");function _i(e){return e.find(n=>!n.disabled)?.id}function Ut({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:a="Settings sections",className:o}){let[s,l]=(0,en.useState)(()=>{let y=n??t;return y!==void 0&&e.some(T=>T.id===y&&!T.disabled)?y:_i(e)}),d=n??s??_i(e),f=e.findIndex(y=>y.id===d),[c,h]=(0,en.useState)(()=>({index:f,direction:"none"})),g=(0,en.useId)(),{ref:b}=Wn(d),p=(0,en.useRef)([]),v=c.direction;if(f>=0&&f!==c.index){let y=c.index>=0?f>c.index?"forward":"back":"none";v=y,h({index:f,direction:y})}let C=y=>{let T=e.findIndex(_=>_.id===y);T<0||e[T]?.disabled||(T!==f&&h({index:T,direction:f>=0?T>=f?"forward":"back":"none"}),n===void 0&&l(y),r?.(y))},k=(y,T)=>{let _=-1,P=y.key==="ArrowRight"||y.key==="ArrowDown"?1:y.key==="ArrowLeft"||y.key==="ArrowUp"?-1:0;if(P)for(let x=1;x<=e.length;x+=1){let w=(T+P*x+e.length)%e.length;if(!e[w]?.disabled){_=w;break}}else if(y.key==="Home")_=e.findIndex(x=>!x.disabled);else if(y.key==="End"){for(let x=e.length-1;x>=0;x-=1)if(!e[x]?.disabled){_=x;break}}if(_<0)return;y.preventDefault(),p.current[_]?.focus();let m=e[_];m&&C(m.id)};return(0,Oe.jsxs)("div",{className:o?`dp2-settings-tabs ${o}`:"dp2-settings-tabs",children:[(0,Oe.jsx)(Hn,{ref:b,role:"tablist","aria-label":a,className:"dp2-settings-tab-list",children:e.map((y,T)=>{let _=y.id===d;return(0,Oe.jsxs)("button",{ref:P=>{p.current[T]=P},type:"button",role:"tab",id:`${g}-${y.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":_,"aria-controls":`${g}-${y.id}-panel`,"data-active":_?"true":void 0,tabIndex:_?0:-1,disabled:y.disabled,onClick:()=>C(y.id),onKeyDown:P=>k(P,T),children:[y.icon?(0,Oe.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:y.icon}):null,(0,Oe.jsx)("span",{className:"dp2-settings-tab-label",children:y.label}),y.badge!==void 0?(0,Oe.jsx)("span",{className:"dp2-settings-tab-badge",children:y.badge}):null]},y.id)})}),(0,Oe.jsx)("div",{className:"dp2-settings-panels",children:e.map(y=>{let T=y.id===d;return!T&&!y.keepMounted?null:(0,Oe.jsx)("section",{id:`${g}-${y.id}-panel`,"aria-labelledby":`${g}-${y.id}-tab`,className:"dp2-settings-panel","data-active":T?"true":void 0,"data-direction":T&&v!=="none"?v:void 0,role:"tabpanel","aria-hidden":!T,hidden:!T,tabIndex:0,children:y.content},y.id)})})]})}var q=require("react/jsx-runtime"),Be=require("react");function so(e){return e instanceof Set?e:new Set(e)}function lo(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function Ft({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:a,onSearchChange:o,searchable:s=!0,searchPlaceholder:l,collapsibleGroups:d=!0,defaultCollapsedGroups:f=[],loading:c=!1,showEnabledFilter:h=!1,enabledOnlyLabel:g,onRefresh:b,refreshing:p=!1,refreshLabel:v,refreshingLabel:C,enableAllLabel:k,disableAllLabel:y,clearLabel:T,emptyState:_,noMatchesState:P,renderActions:m,className:x}){let{messages:w}=ve(),[O,D]=(0,Be.useState)(""),[$,V]=(0,Be.useState)(!1),[W,E]=(0,Be.useState)(()=>new Set(f)),M=a??O,Q=u=>{a===void 0&&D(u),o?.(u)},K=(0,Be.useMemo)(()=>so(n),[n]),A=M.trim().length>0||$,z=e.length===0&&(c||p),j=(0,Be.useMemo)(()=>e.filter(u=>(!$||K.has(u.id))&&lo(u,M)),[$,K,e,M]),de=(0,Be.useMemo)(()=>{let u=new Map;for(let N of j){let R=N.group?.trim()||"",G=R||"__ungrouped__",le=u.get(G);le?le.items.push(N):u.set(G,{key:G,label:R||void 0,items:[N]})}return Array.from(u.values())},[j]),F=(0,Be.useMemo)(()=>e.reduce((u,N)=>u+(K.has(N.id)?1:0),0),[K,e]),ce=(0,Be.useMemo)(()=>j.filter(u=>!u.disabled),[j]),Ne=ce.some(u=>!K.has(u.id)),B=ce.some(u=>K.has(u.id)),Y=u=>{E(N=>{let R=new Set(N);return R.has(u)?R.delete(u):R.add(u),R})},re=s||b||r||e.length>0;return(0,q.jsxs)("div",{className:x?`dp2-model-list ${x}`:"dp2-model-list",children:[re?(0,q.jsxs)("div",{className:"dp2-model-toolbar",children:[s?(0,q.jsxs)("div",{className:"dp2-model-search",children:[(0,q.jsx)(Pe,{type:"search",value:M,onChange:u=>Q(u.target.value),onKeyDown:u=>{u.key==="Escape"&&M.length>0&&(u.preventDefault(),Q(""))},placeholder:l??w.searchModels,"aria-label":l??w.searchModels}),M.length>0?(0,q.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":T??w.clear,onClick:()=>Q(""),children:T??w.clear}):null]}):null,(0,q.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,q.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:A?`${w.matched} ${j.length}/${e.length} \xB7 ${w.enabled} ${F}/${e.length}`:`${w.enabled} ${F}/${e.length}`}),h&&e.length>0?(0,q.jsx)(Bt,{className:"dp2-model-enabled-filter",active:$,onClick:()=>V(u=>!u),children:g??w.enabledOnly}):null,r&&ce.length>0?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(I,{size:"sm",variant:"subtle",disabled:!Ne,onClick:()=>r(ce.filter(u=>!K.has(u.id)).map(u=>u.id),!0),children:k??w.enableAll}),(0,q.jsx)(I,{size:"sm",variant:"subtle",disabled:!B,onClick:()=>r(ce.filter(u=>K.has(u.id)).map(u=>u.id),!1),children:y??w.disableAll})]}):null,b?(0,q.jsx)(I,{size:"sm",variant:"default",loading:p,onClick:b,children:p?C??w.refreshing:v??w.refresh}):null]})]}):null,z?(0,q.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":w.refreshing,children:[0,1,2,3].map(u=>(0,q.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,q.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,q.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,q.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,q.jsx)("span",{className:"dp2-model-skeleton-switch"})]},u))}):e.length===0?(0,q.jsx)("div",{className:"dp2-model-empty",children:_??w.noModels}):j.length===0?(0,q.jsx)("div",{className:"dp2-model-empty",children:P??w.noMatches}):(0,q.jsx)("div",{className:"dp2-model-groups",children:de.map(u=>{let N=!A&&u.label!==void 0&&d&&W.has(u.key),R=u.items.reduce((G,le)=>G+(K.has(le.id)?1:0),0);return(0,q.jsxs)("section",{className:"dp2-model-group","data-collapsed":N?"true":void 0,children:[u.label!==void 0?d?(0,q.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!N,onClick:()=>Y(u.key),children:[(0,q.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:N?"\u25B8":"\u25BE"}),(0,q.jsx)("span",{className:"dp2-model-group-label",children:u.label}),(0,q.jsxs)("span",{className:"dp2-model-group-count",children:[R,"/",u.items.length]})]}):(0,q.jsxs)("div",{className:"dp2-model-group-head",children:[(0,q.jsx)("span",{className:"dp2-model-group-label",children:u.label}),(0,q.jsxs)("span",{className:"dp2-model-group-count",children:[R,"/",u.items.length]})]}):null,N?null:(0,q.jsx)("div",{className:"dp2-model-items",role:"list",children:u.items.map(G=>{let le=K.has(G.id);return(0,q.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":le?"true":"false","data-disabled":G.disabled?"true":void 0,children:[(0,q.jsxs)("div",{className:"dp2-model-row-info",children:[(0,q.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,q.jsx)("span",{className:"dp2-model-row-name",title:G.name,children:G.name}),G.tags?.map((He,Vi)=>{let Zn=typeof He=="string"?{label:He}:He;return(0,q.jsx)(pe,{tone:Zn.tone,children:Zn.label},`${Zn.label}-${Vi}`)})]}),G.description!==void 0?(0,q.jsx)("div",{className:"dp2-model-row-desc",children:G.description}):null,G.meta!==void 0?(0,q.jsx)("div",{className:"dp2-model-row-meta",children:G.meta}):null]}),(0,q.jsxs)("div",{className:"dp2-model-row-trailing",children:[m?(0,q.jsx)("div",{className:"dp2-model-row-actions",children:m(G,le)}):null,(0,q.jsx)(we,{checked:le,disabled:G.disabled,"aria-label":G.name,onChange:He=>t(G.id,He)})]})]},G.id)})})]},u.key)})})]})}var ae=require("react/jsx-runtime"),Ii=require("react");function Jn(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function jt(e){return Math.max(0,Math.min(100,e))}function Vt({label:e,valueText:n,subtitle:t,percent:r,tone:a,stale:o=!1,disabled:s=!1,size:l="md",className:d}){let{messages:f}=ve(),c=r!=null&&Number.isFinite(r),h=c?jt(r):0,g=a??Jn(r,{stale:o,disabled:s}),b=s?f.disabled:o?f.stale:c?void 0:f.unavailable;return(0,ae.jsxs)("div",{className:d?`dp2-quota-bar ${d}`:"dp2-quota-bar","data-size":l,"data-tone":g,"data-known":c?"true":"false","data-stale":o?"true":void 0,"data-disabled":s?"true":void 0,children:[e!==void 0||n!==void 0||b!==void 0?(0,ae.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,ae.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,ae.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(c?`${Math.round(h)}%`:b),o&&n!==void 0?(0,ae.jsx)(pe,{tone:"warn",className:"dp2-quota-bar-badge",children:f.stale}):null]})]}):null,(0,ae.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":c?Math.round(h):void 0,"aria-valuetext":typeof n=="string"?n:b,"aria-label":typeof e=="string"?e:void 0,children:(0,ae.jsx)("div",{className:"dp2-quota-fill","data-tone":g,style:{width:c?`${h}%`:"0%"}})}),t!==void 0?(0,ae.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function Kt({label:e,title:n,percent:t,miniBars:r,tone:a,stale:o=!1,unavailable:s=!1,disabled:l=!1,compact:d=!1,open:f,defaultOpen:c=!1,onOpenChange:h,onRefresh:g,refreshing:b=!1,refreshLabel:p,refreshPlacement:v="footer",onOpenSettings:C,settingsLabel:k,showClose:y=!0,headerAction:T,closeLabel:_,side:P="above",align:m="end",ariaLabel:x,className:w,popoverClassName:O,children:D}){let $=ve(),{messages:V}=$,[W,E]=(0,Ii.useState)(c),M=f!==void 0,Q=M?f:W,K=R=>{M||E(R),h?.(R)},L=!s&&t!==null&&t!==void 0&&Number.isFinite(t)?jt(t):void 0,A=a??Jn(L??null,{stale:o,disabled:l}),z=r!==void 0?r.slice(0,5):L!==void 0?[{percent:L,tone:A}]:[],j=d===!0||d==="auto"&&$.isMobile&&z.length>0,de=j&&z.length>0,F=typeof e=="string"?e:typeof n=="string"?n:void 0,ce=x??(de?F:void 0),Ne=(0,ae.jsxs)("button",{type:"button",className:w?`dp2-quota-pill ${w}`:"dp2-quota-pill","data-tone":A,"data-stale":o?"true":void 0,"data-unavailable":s?"true":void 0,"data-compact":j?"true":void 0,disabled:l,"aria-label":ce,title:j?F:void 0,children:[(0,ae.jsx)(Lt,{tone:A}),de?null:(0,ae.jsx)("span",{className:"dp2-quota-pill-label",children:e}),z.length>0?(0,ae.jsx)("span",{className:"dp2-quota-pill-bars","data-count":z.length,"data-sparse":z.length<=2?"true":void 0,"aria-hidden":"true",children:z.map((R,G)=>{let le=R.percent!==null&&R.percent!==void 0&&Number.isFinite(R.percent)?jt(R.percent):null,He=R.tone??Jn(le,{disabled:R.disabled});return(0,ae.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":He,"data-disabled":R.disabled?"true":void 0,children:(0,ae.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:le===null?"0%":`${le}%`}})},`${R.label??"bar"}-${G}`)})}):null,o&&!j?(0,ae.jsx)("span",{className:"dp2-quota-pill-flag",children:V.stale}):null]}),B=g?(0,ae.jsx)(I,{size:"sm",variant:v==="header"&&y?"ghost":"subtle",loading:b,onClick:g,children:b?V.refreshing:p??V.refresh}):null,Y=C?(0,ae.jsx)(I,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{K(!1),C()},children:k??V.settings}):null,re=v==="footer"&&B!==null,u=re||Y!==null,N=v==="header"&&B?T!==void 0?(0,ae.jsxs)(ae.Fragment,{children:[T,B]}):B:T;return(0,ae.jsx)(Ze,{contents:!0,children:(0,ae.jsx)(Ci,{trigger:Ne,title:n,open:Q,onOpenChange:K,closeLabel:_,showClose:y,headerAction:N,side:P,align:m,className:O?`dp2-quota-popover ${O}`:"dp2-quota-popover",children:(0,ae.jsxs)("div",{className:"dp2-quota-popover-body",children:[D,u?(0,ae.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":Y&&re?"true":void 0,children:[Y,re?B:null]}):null]})})})}function Mi(e,n={}){let t=n.prefix??[],r=[];for(let[a,o]of Object.entries(e)){let s=[...t,a];o===void 0?r.push({op:"unset",path:s}):r.push({op:"set",path:s,value:o})}return r}async function Gt(e,n,t){if(!e||!e.state.writable)return!1;let r=Mi(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ke=require("react/jsx-runtime"),Ri=require("react");var Pi="settings.section",Ai="settings.section.icon",Oi="plugins.bundle.config";var Bi="plugins.row.config";var Li="conversation.input.right";function zi(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let a=[],o=()=>{for(let s of a.splice(0).toReversed())s()};try{n((s,l)=>{let d=s.name;a.push(r.inject(d,()=>r.register(s,l)))})}catch(s){throw o(),s}return o});return()=>t.dispose()}function uo(e){return typeof e=="function"?e():e}function co(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let a of t)if(!Object.is(e[a],n[a]))return!1;return!0}function Xn(e,n,t){function r(a){let o=a.useDocumentPortal(),s=a.useDocumentViewport(),l=a.useTheme(p=>p.active.colorScheme),d=a.useMobile(),f=uo(n.messages),[c,h]=(0,Ri.useState)(f),g=c;co(c,f)||(g=f,h(f));let b=!t&&"close"in a&&typeof a.close=="function"?a.close:void 0;return(0,Ke.jsx)(wi,{portal:o,viewport:s,theme:n.theme??l,locale:n.uiLocale,isMobile:d,embedded:t,close:b,messages:g,children:(0,Ke.jsx)(e,{...a})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function po(e,n,t,r,a){let{id:o,order:s,label:l,priority:d,locale:f,inject:c}=t,h=Xn(r,t,a);return zi(e,g=>g({name:n,id:o,order:s,label:l,priority:d,locale:f,inject:c},h))}function Ht(e,n,t){let{id:r,order:a,label:o,priority:s,locale:l,inject:d,icon:f}=n,c={priority:s,locale:l,inject:d},h=Xn(p=>(0,Ke.jsx)(t,{...p}),n,!1),g=Xn(t,n,!0),b=n.rowKey&&n.summary?Xn(n.summary,n,!0):void 0;return zi(e,p=>{p({name:Pi,id:r,order:a,label:o,...c},h),f&&p({name:Ai,id:r,priority:s},v=>(0,Ke.jsx)(f,{...v})),n.bundleKey&&p({name:Oi,key:n.bundleKey,...c},v=>v.view==="page"?(0,Ke.jsx)(g,{...v,view:"page"}):null),n.rowKey&&p({name:Bi,key:n.rowKey,...c},v=>v.view==="page"?(0,Ke.jsx)(g,{...v,view:"page"}):b?(0,Ke.jsx)(b,{...v,view:"summary"}):null)})}function Wt(e,n,t){return po(e,Li,n,t,!1)}var i=require("react/jsx-runtime"),nn="dsh-raccoon",fo="/plugins/dsh-raccoon",Le={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"rule",autoKeepAlive:!0,keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0,autoWinterCheckin:!1,autoCheckinIntervalMinutes:360,autoDailyCheckin:!0,autoDailyCheckinIntervalMinutes:180,autoDesktopSwitchCheckin:!0},generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,effortMap:{}},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[],contextWindowOverride:0,modelContextWindows:{}},debug:{logRequests:!1,logStreamErrors:!0}},Yt=`
    .rc-wrap, .rc-scope { --rc-line: var(--dsw-alias-border-l2, rgba(128,128,128,.2)); --rc-line-soft: var(--dsw-alias-border-l1, rgba(128,128,128,.12));
      --rc-text: var(--dsw-alias-label-primary); --rc-muted: var(--dsw-alias-label-secondary); --rc-faint: var(--dsw-alias-label-tertiary);
      --rc-surface: var(--dsw-alias-bg-layer-1, transparent); --rc-subtle: var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,.08));
      --rc-ok: var(--dsw-alias-state-success-primary, #16a34a); --rc-warn: var(--dsw-alias-state-warn-primary, #d97706); --rc-err: var(--dsw-alias-state-error-primary, #dc2626); }
    .rc-card { border: 0.5px solid var(--rc-line); border-radius: 8px; background: var(--rc-surface); padding: 12px 14px; }
    .rc-card-tint { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 24%, var(--rc-line)); }
    .rc-list-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 8px; margin-top: 4px; }
    .rc-title { font-size: 14px; font-weight: 600; color: var(--rc-text); line-height: 20px; }
    .rc-sub { font-size: 12px; color: var(--rc-faint); line-height: 18px; }
    .rc-batch-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin: 8px 0; }
    .rc-batch-left, .rc-batch-right { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .rc-table { border: 0.5px solid var(--rc-line); border-radius: 8px; overflow: hidden; background: var(--rc-surface); }
    .rc-row { display: grid; grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas: "id pts" "state actions";
      column-gap: 12px; row-gap: 3px; align-items: center; padding: 9px 12px; border-top: 0.5px solid var(--rc-line-soft); font-size: 13px; line-height: 20px; color: var(--rc-muted); }
    .rc-row:first-child { border-top: 0; }
    .rc-row > .rc-cell:nth-child(1) { grid-area: id; }
    .rc-row > .rc-cell:nth-child(2) { grid-area: pts; text-align: right; align-items: flex-end; flex-direction: row; gap: 8px; align-items: baseline; }
    .rc-row > .rc-cell:nth-child(3) { grid-area: state; }
    .rc-row > .rc-row-actions { grid-area: actions; }
    .rc-row-selected { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 5%, transparent); }
    .rc-row-disabled { opacity: .62; }
    .rc-cell { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .rc-id-line { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: wrap; }
    .rc-name { font-weight: 600; color: var(--rc-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 220px; }
    .rc-phone { font-family: var(--ds-font-family-code, ui-monospace, monospace); font-size: 12px; color: var(--rc-muted); font-variant-numeric: tabular-nums; }
    .rc-faint { font-size: 12px; color: var(--rc-faint); }
    .rc-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; display: inline-block; background: var(--rc-faint); }
    .rc-dot-ok { background: var(--rc-ok); }
    .rc-dot-warn { background: var(--rc-warn); }
    .rc-dot-err { background: var(--rc-err); }
    .rc-pencil { appearance: none; border: 0.5px solid transparent; background: transparent; color: var(--rc-faint); width: 20px; height: 20px;
      border-radius: 4px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none; }
    .rc-pencil:hover { background: var(--rc-subtle); color: var(--rc-text); }
    .rc-pts { font-size: 14px; font-weight: 600; color: var(--rc-text); font-variant-numeric: tabular-nums; }
    .rc-stamps { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; font-size: 12px; line-height: 18px; }
    .rc-ok-text { color: var(--rc-ok); }
    .rc-warn-text { color: var(--rc-warn); }
    .rc-err-text { color: var(--rc-err); }
    .rc-row-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 3px; max-width: 200px; }
    .rc-model-select { width: auto; min-width: 136px; max-width: 152px; flex: 0 0 auto; }
    .rc-model-select--ctx { min-width: 108px; max-width: 128px; }
    .dp2-model-row-actions { flex-wrap: wrap; justify-content: flex-end; }
    @media (max-width: 640px) {
      .rc-model-select, .rc-model-select--ctx { flex: 1 1 auto; max-width: none; min-width: 130px; }
      .dp2-model-row { flex-wrap: wrap; }
    }
    .rc-wrap input[type="checkbox"] { accent-color: var(--dsw-alias-brand-primary, #2563eb); cursor: pointer; margin: 0; }
    .rc-legend { display: flex; justify-content: space-between; font-size: 11px; color: var(--rc-faint); padding: 4px 12px; border: 0.5px solid var(--rc-line); border-bottom: 0; border-radius: 8px 8px 0 0; background: var(--rc-subtle); }
    .rc-table.rc-table-attached { border-top-left-radius: 0; border-top-right-radius: 0; }
    .rc-bottom-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px;
      padding: 10px 12px; border: 0.5px dashed var(--rc-line); border-radius: 8px; }
    .rc-checkin-grid { border: 0.5px solid var(--rc-line); border-radius: 8px; overflow: hidden; background: var(--rc-surface); }
    .rc-checkin-head, .rc-checkin-row { display: grid; grid-template-columns: minmax(145px, 1fr) minmax(200px, 1.5fr) auto; column-gap: 10px; align-items: center; padding: 9px 12px; }
    .rc-checkin-head { background: var(--rc-subtle); font-weight: 600; color: var(--rc-muted); font-size: 12px; }
    .rc-checkin-row { border-top: 0.5px solid var(--rc-line-soft); font-size: 12px; line-height: 18px; }
    .rc-modal-actions { display: flex; flex-wrap: wrap; gap: 6px; }
    `;function mo(){return(0,S.useEffect)(()=>{if(typeof document>"u")return;let e="dsh-raccoon-panel-styles",n=document.getElementById(e);n||(n=document.createElement("style"),n.id=e,document.head.appendChild(n)),n.textContent!==Yt&&(n.textContent=Yt)},[]),(0,i.jsx)("style",{children:Yt})}function qi(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function H(e,{method:n="GET",body:t}={}){let r=await fetch(qi(`${fo}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),a=await r.text(),o=null;try{o=a===""?null:JSON.parse(a)}catch{o={error:"bad-json",message:a.slice(0,200)}}if(!r.ok)throw new Error(o?.message??o?.error??`HTTP ${r.status}`);return o}function oe(e){return e?e instanceof Error?e.message:String(e):""}function Ge(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":new Intl.NumberFormat("zh-CN",{maximumFractionDigits:0}).format(Math.round(e))}function Qt(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<864e5?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:`${Math.floor(n/864e5)} \u5929\u524D`}function Ui(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E\u5230\u671F`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E\u5230\u671F`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E\u5230\u671F`}function Fi(e){if(!e||!e.expiresAt)return null;let n=e.expiresAt-Date.now();if(n<=0)return null;let t=new Date(e.expiresAt),r=`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,a=Math.max(1,Math.floor(n/36e5)),o=n<864e5?n<36e5?`\u79EF\u5206\u4E0D\u8DB3 1 \u5C0F\u65F6\u5230\u671F\uFF08${r}\uFF09`:`\u79EF\u5206\u7EA6 ${a} \u5C0F\u65F6\u540E\u5230\u671F\uFF08\u4ECA\u5929\uFF09`:`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F\uFF08${r}\uFF09`;return{shortLabel:n<864e5?"\u79EF\u5206\u4ECA\u5929\u5230\u671F":`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F`,label:`${o}\uFF08${r}\uFF09`,expiringSoon:e.expiringSoon===!0}}function tn(e){return!e||e.disabled?!1:e.expiresInSec<=0||e.modelForbidden||/模型调用被拒/.test(String(e.lastError||""))?!0:/重新登录|登录已失效|令牌已过期|token.*invalid|sign.?in/i.test(String(e.lastError||e.lastAliveMessage||""))}function Jt(e){return e.disabled?{tone:"default",label:"\u5DF2\u505C\u7528",dot:"idle"}:tn(e)?{tone:"error",label:"\u9700\u91CD\u65B0\u767B\u5F55",dot:"err"}:e.lastError?{tone:"error",label:"\u5F02\u5E38",dot:"err"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528",dot:"ok"}:{tone:"ok",label:"\u53EF\u7528",dot:"ok"}}function Se(e){return e.hasRefreshToken?{renewable:!0,label:"\u53EF\u6301\u4E45\u4FDD\u6D3B",tone:"ok",hint:"\u5E26 refresh_token\uFF1A\u63D2\u4EF6\u8FDB\u7A0B\u5E38\u9A7B\u671F\u95F4\u53EF\u81EA\u52A8\u5237\u65B0\u4EE4\u724C\u3001\u957F\u671F\u4FDD\u6D3B\uFF0C\u4E0D\u53D7 30 \u5929\u786C\u8FC7\u671F\u9650\u5236"}:{renewable:!1,label:"\u4EC5 30 \u5929\u6709\u6548",tone:"warn",hint:"\u65E0 refresh_token\uFF08IAM/\u626B\u7801\u4EE4\u724C\uFF09\uFF1A\u4FDD\u6D3B\u53EA\u80FD\u9A8C\u6D3B\u4E0D\u80FD\u7EED\u671F\uFF0C\u7EA6 30 \u5929\u5230\u671F\u540E\u5FC5\u987B\u91CD\u65B0\u767B\u5F55"}}function Ce(e){if(!e)return"\u672A\u77E5\u8D26\u53F7";let n=e.name||e.uid||e.id;return e.remark&&e.phone?`${e.remark} \xB7 ${e.phone}`:e.remark?`${e.remark}\uFF08${n}\uFF09`:e.phone?`${n} \xB7 ${e.phone}`:n}function ji({auto:e=!0}={}){let[n,t]=(0,S.useState)(null),[r,a]=(0,S.useState)(""),[o,s]=(0,S.useState)(e),l=(0,S.useRef)(!1),d=(0,S.useCallback)(async({force:f=!1}={})=>{if(l.current)return null;l.current=!0,s(!0);try{let c=f?await H("/refresh",{method:"POST"}):await H("/state");return t(c),a(""),c}catch(c){return a(oe(c)),null}finally{l.current=!1,s(!1)}},[]);return(0,S.useEffect)(()=>{if(!e)return;d();let f=setInterval(()=>{d()},5*6e4);return f.unref?.(),()=>clearInterval(f)},[e,d]),{state:n,error:r,loading:o,reload:d}}function go({open:e,onClose:n,onDone:t,initialTab:r="browser",initialPhone:a=""}){let[o,s]=(0,S.useState)(r),[l,d]=(0,S.useState)(!1),[f,c]=(0,S.useState)(null),[h,g]=(0,S.useState)(""),[b,p]=(0,S.useState)(""),[v,C]=(0,S.useState)(null),k=(0,S.useRef)(null),[y,T]=(0,S.useState)(null),[_,P]=(0,S.useState)(""),[m,x]=(0,S.useState)(""),w=(0,S.useRef)(null),[O,D]=(0,S.useState)(null),[$,V]=(0,S.useState)(""),[W,E]=(0,S.useState)(""),M=(0,S.useRef)(null),[Q,K]=(0,S.useState)(""),L=(0,S.useCallback)(()=>{w.current!==null&&(clearInterval(w.current),w.current=null),M.current!==null&&(clearInterval(M.current),M.current=null),k.current!==null&&(clearInterval(k.current),k.current=null)},[]),[A,z]=(0,S.useState)(()=>Date.now());(0,S.useEffect)(()=>{if(!O)return;let u=setInterval(()=>z(Date.now()),5e3);return u.unref?.(),()=>clearInterval(u)},[O]);let j=(0,S.useCallback)(()=>{c(null),T(null),P(""),D(null),V(""),E("")},[]);(0,S.useEffect)(()=>(e?(s(r),j(),g(a||""),p(""),C(null)):(L(),y!==null&&H("/login/cancel",{method:"POST",body:{sessionId:y.sessionId}}).catch(()=>null)),L),[e,r,a,L,j]);let de=(0,S.useCallback)(()=>{L(),y!==null&&H("/login/cancel",{method:"POST",body:{sessionId:y.sessionId}}).catch(()=>null),j(),n()},[n,y,L,j]),F=(0,S.useCallback)(async(u,N="\u767B\u5F55\u6210\u529F")=>{let R=u?`${u.name||""}${u.phone?`\uFF08${u.phone}\uFF09`:""}`:"";c({kind:"ok",text:`${N}\uFF1A${R}\uFF0C\u5DF2\u52A0\u5165/\u66F4\u65B0\u5230\u8D26\u53F7\u5217\u8868`}),await t?.()},[t]),ce=(0,S.useCallback)(async()=>{d(!0),c(null),P("\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u6388\u6743\u94FE\u63A5\u2026");try{let u=await H("/login/start",{method:"POST"});T(u),P("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u5B8C\u6210\u2026"),L(),w.current=setInterval(async()=>{try{let N=await H(`/login/poll?sessionId=${encodeURIComponent(u.sessionId)}`);N.status==="success"?(L(),T(null),P(""),await F(N.account,"\u6388\u6743\u767B\u5F55\u6210\u529F")):["error","expired","unknown"].includes(N.status)&&(L(),T(null),P(""),c({kind:"error",text:`\u6388\u6743\u767B\u5F55\u5931\u8D25\uFF1A${N.message||N.status}`}))}catch(N){L(),T(null),c({kind:"error",text:`\u67E5\u8BE2\u767B\u5F55\u7ED3\u679C\u5931\u8D25\uFF1A${oe(N)}`})}},2e3),w.current.unref?.()}catch(u){c({kind:"error",text:`\u53D1\u8D77\u6388\u6743\u5931\u8D25\uFF1A${oe(u)}`})}finally{d(!1)}},[F,L]),Ne=(0,S.useCallback)(async()=>{if(m.trim()){d(!0),c(null);try{let u=await H("/login/code",{method:"POST",body:{code:m.trim()}});if(u.status!=="success")throw new Error(u.message||"\u6388\u6743\u7801\u6821\u9A8C\u672A\u901A\u8FC7");x(""),await F(u.account,"\u6388\u6743\u7801\u767B\u5F55\u6210\u529F")}catch(u){c({kind:"error",text:`\u6388\u6743\u7801\u767B\u5F55\u5931\u8D25\uFF1A${oe(u)}`})}finally{d(!1)}}},[m,F]),B=(0,S.useCallback)(async()=>{d(!0),c(null);try{let u=await H("/login/qr/start",{method:"POST"});D(u),V(await $i.default.toDataURL(u.content,{margin:1,width:200,errorCorrectionLevel:"M"})),E("\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\u767B\u5F55"),L(),M.current=setInterval(async()=>{try{let N=await H(`/login/qr/poll?sessionId=${encodeURIComponent(u.sessionId)}`);N.status==="success"?(L(),D(null),E(""),await F(N.account,"\u626B\u7801\u767B\u5F55\u6210\u529F")):N.status==="expired"||N.status==="error"||N.status==="unknown"?(L(),D(null),E(""),c({kind:"error",text:`\u626B\u7801\u672A\u5B8C\u6210\uFF1A${N.message||N.status}`})):N.message&&E(N.message)}catch(N){L(),E(""),c({kind:"error",text:`\u626B\u7801\u8F6E\u8BE2\u5931\u8D25\uFF1A${oe(N)}`})}},u.pollIntervalMs??2e3),M.current.unref?.()}catch(u){c({kind:"error",text:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${oe(u)}`})}finally{d(!1)}},[F,L]),Y=(0,S.useCallback)(async()=>{let u=h.trim();if(u.length<11){c({kind:"warn",text:"\u8BF7\u5148\u586B\u5199\u8981\u767B\u5F55\u7684 11 \u4F4D\u624B\u673A\u53F7"});return}d(!0),c(null),p("\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u6388\u6743\u94FE\u63A5\u2026");try{let N=await H("/login/sms/authorize",{method:"POST",body:{phone:u}});C(N),p(`\u8BF7\u5728\u6253\u5F00\u7684\u5B98\u65B9\u9875\u9762\u4E2D\u9009\u62E9\u300C\u624B\u673A\u53F7\u9A8C\u8BC1\u7801\u767B\u5F55\u300D\u5E76\u767B\u5F55 ${u}\uFF08\u4E0D\u8981\u7528\u5FAE\u4FE1\u626B\u7801\uFF09`),globalThis.open?.(N.authorizeUrl,"_blank","noopener"),L(),k.current=setInterval(async()=>{try{let R=await H(`/login/poll?sessionId=${encodeURIComponent(N.sessionId)}`);R.status==="success"?(L(),C(null),p(""),await F(R.account,"\u91CD\u65B0\u767B\u5F55\u6210\u529F"),n()):["error","expired","unknown"].includes(R.status)?(L(),C(null),p(""),c({kind:"error",text:`\u767B\u5F55\u672A\u5B8C\u6210\uFF1A${R.message||R.status}`})):p(`\u7B49\u5F85\u5B8C\u6210\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u76EE\u6807\u624B\u673A\u53F7 ${u}\uFF09\u2026`)}catch(R){p(`\u67E5\u8BE2\u767B\u5F55\u72B6\u6001\u5931\u8D25\uFF1A${oe(R)}`)}},2e3)}catch(N){p(""),c({kind:"error",text:`\u53D1\u8D77\u624B\u673A\u53F7\u767B\u5F55\u5931\u8D25\uFF1A${oe(N)}`})}finally{d(!1)}},[h,F,n,L]),re=(0,S.useCallback)(async()=>{d(!0),c(null);try{let u=await H("/accounts/import",{method:"POST",body:{text:Q}}),N=u.imported?.length??0,R=u.failed??[];await H("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await t?.(),N>0?(K(""),c({kind:R.length>0?"warn":"ok",text:`\u6210\u529F\u5BFC\u5165 ${N} \u4E2A\u8D26\u53F7${R.length?`\uFF1B\u5931\u8D25 ${R.length} \u4E2A\uFF1A${R.map(G=>G.message).join("\uFF1B")}`:""}`})):c({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${R.map(G=>G.message).join("\uFF1B")||"\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u8D26\u53F7"}`})}catch(u){c({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${oe(u)}`})}finally{d(!1)}},[Q,t]);return(0,i.jsx)(Qn,{open:e,onOpenChange:u=>{u||de()},title:"\u6DFB\u52A0\u8D26\u53F7",size:"md",footer:(0,i.jsxs)(J,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(Z,{size:"xs",tone:"muted",children:"\u540C\u4E00\u4E2A\u624B\u673A\u53F7/UID \u91CD\u590D\u767B\u5F55\u4F1A\u81EA\u52A8\u8986\u76D6\u65E7\u51ED\u636E\uFF0C\u4E0D\u4F1A\u91CD\u590D\u5EFA\u53F7"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:de,children:"\u5173\u95ED"})]}),children:(0,i.jsxs)(se,{gap:"0.8rem",className:"rc-scope",children:[(0,i.jsx)(Yn,{ariaLabel:"\u6DFB\u52A0\u8D26\u53F7\u65B9\u5F0F",value:o,options:[{value:"sms",label:"\u624B\u673A\u53F7\u767B\u5F55"},{value:"browser",label:"\u6D4F\u89C8\u5668\u6388\u6743"},{value:"qr",label:"\u5FAE\u4FE1\u626B\u7801"},{value:"import",label:"\u5BFC\u5165\u51ED\u636E JSON"}],onChange:u=>{L(),T(null),D(null),c(null),s(u)}}),o==="browser"?(0,i.jsxs)(se,{gap:"0.7rem",children:[(0,i.jsx)(Z,{size:"sm",tone:"muted",children:"\u6253\u5F00\u5B98\u65B9\u6388\u6743\u9875\uFF0C\u7528\u624B\u673A\u53F7\u6216\u5FAE\u4FE1\u767B\u5F55\uFF1B\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u8DF3\u56DE\u63D2\u4EF6\uFF0C\u81EA\u52A8\u56DE\u663E\u624B\u673A\u53F7\u3002"}),(0,i.jsxs)(J,{gap:"0.5rem",wrap:!0,children:[(0,i.jsx)(I,{size:"sm",variant:"primary",loading:l,onClick:()=>{ce()},children:y?"\u91CD\u65B0\u53D1\u8D77\u6388\u6743":"\u5F00\u59CB\u6D4F\u89C8\u5668\u6388\u6743"}),y?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(y.authorizeUrl,"_blank","noopener"),children:"\u624B\u52A8\u6253\u5F00\u6388\u6743\u9875"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",onClick:()=>{H("/login/cancel",{method:"POST",body:{sessionId:y.sessionId}}).catch(()=>null),L(),T(null),P("\u5DF2\u53D6\u6D88\u672C\u6B21\u6388\u6743")},children:"\u53D6\u6D88"})]}):null]}),_!==""?(0,i.jsx)(Ae,{kind:"info",title:_}):null,y?(0,i.jsx)(Z,{mono:!0,size:"xs",wrap:"anywhere",children:y.authorizeUrl}):null,(0,i.jsx)(Me,{title:"\u6388\u6743\u9875\u6253\u4E0D\u5F00\u65F6\uFF1A\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801",children:(0,i.jsxs)(se,{gap:"0.4rem",children:[(0,i.jsx)(Vn,{rows:2,value:m,spellCheck:!1,placeholder:"\u7C98\u8D34\u56DE\u8C03 URL \u6216\u5176\u4E2D\u7684 code",onChange:u=>x(u.target.value)}),(0,i.jsx)(J,{children:(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:!m.trim(),loading:l,onClick:()=>{Ne()},children:"\u63D0\u4EA4\u6388\u6743\u7801"})})]})})]}):null,o==="qr"?(0,i.jsxs)(se,{gap:"0.6rem",align:"start",children:[(0,i.jsx)(Z,{size:"sm",tone:"muted",children:"\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u901A\u5E38\u53EA\u7B7E\u53D1\u77ED\u671F\u4EE4\u724C\uFF08\u65E0 refresh token\uFF09\uFF0C\u8FC7\u671F\u540E\u9700\u8981\u91CD\u65B0\u626B\u7801\uFF0C\u754C\u9762\u4F1A\u660E\u786E\u6807\u51FA\u300C\u9700\u91CD\u65B0\u767B\u5F55\u300D\u3002"}),(0,i.jsx)(I,{size:"sm",variant:"primary",loading:l,onClick:()=>{B()},children:O?"\u6362\u4E2A\u4E8C\u7EF4\u7801":"\u83B7\u53D6\u5FAE\u4FE1\u4E8C\u7EF4\u7801"}),O?(0,i.jsxs)(J,{gap:"0.8rem",align:"center",wrap:!0,children:[$?(0,i.jsx)("img",{src:$,width:180,height:180,alt:"\u5FAE\u4FE1\u767B\u5F55\u4E8C\u7EF4\u7801"}):null,(0,i.jsxs)(se,{gap:"0.3rem",children:[(0,i.jsx)(Z,{size:"sm",children:W}),(0,i.jsxs)(Z,{size:"xs",tone:"muted",children:[Math.max(0,Math.round((O.expiresAt-A)/1e3))," \u79D2\u5185\u6709\u6548"]})]})]}):null]}):null,o==="sms"?(0,i.jsxs)(se,{gap:"0.7rem",children:[(0,i.jsx)(Z,{size:"sm",tone:"muted",children:"\u901A\u8FC7\u5B98\u65B9\u6388\u6743\u9875\u7528\u624B\u673A\u53F7\u9A8C\u8BC1\u7801\u91CD\u65B0\u767B\u5F55\uFF0C\u7B7E\u53D1\u7ED9\u672C\u673A\u7ED1\u5B9A\u7684\u65B0\u4F1A\u8BDD\u51ED\u8BC1\uFF0C\u53EF\u89E3\u51B3\u5BFC\u5165\u4EE4\u724C\u300C\u6A21\u578B\u8C03\u7528\u88AB\u62D2\uFF08403 code=200114\uFF09\u300D\u5BFC\u81F4\u7684\u793E\u533A\u6253\u5361\u5931\u8D25\u3002"}),(0,i.jsxs)(se,{gap:"0.4rem",children:[(0,i.jsx)(Z,{size:"xs",tone:"muted",children:"\u76EE\u6807\u624B\u673A\u53F7\uFF08\u767B\u5F55\u540E\u6821\u9A8C\u4E00\u81F4\u624D\u8986\u76D6\u539F\u8D26\u53F7\uFF09"}),(0,i.jsx)(Pe,{value:h,placeholder:"\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7",maxLength:11,onChange:u=>g(String(u.target.value||"").replace(/\D/g,""))})]}),(0,i.jsxs)(J,{gap:"0.5rem",wrap:!0,children:[(0,i.jsx)(I,{size:"sm",variant:"primary",loading:l,disabled:h.trim().length<11,onClick:()=>{Y()},children:v?"\u91CD\u65B0\u53D1\u8D77\u624B\u673A\u53F7\u767B\u5F55":"\u5F00\u59CB\u624B\u673A\u53F7\u767B\u5F55"}),v?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(v.authorizeUrl,"_blank","noopener"),children:"\u624B\u52A8\u6253\u5F00\u6388\u6743\u9875"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",onClick:()=>{H("/login/cancel",{method:"POST",body:{sessionId:v.sessionId}}).catch(()=>null),L(),C(null),p("\u5DF2\u53D6\u6D88\u672C\u6B21\u767B\u5F55")},children:"\u53D6\u6D88"})]}):null]}),b?(0,i.jsx)(Ae,{kind:"info",title:b}):null,(0,i.jsx)(Z,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u6253\u5F00\u5B98\u65B9\u9875\u9762\u540E\u8BF7\u9009\u62E9\u300C\u624B\u673A\u53F7\u9A8C\u8BC1\u7801\u767B\u5F55\u300D\uFF0C\u4E0D\u8981\u70B9\u300C\u5FAE\u4FE1\u626B\u7801\u300D\uFF1B\u5982\u679C\u9875\u9762\u76F4\u63A5\u663E\u793A\u5DF2\u767B\u5F55\u5176\u4ED6\u8D26\u53F7\uFF0C\u8BF7\u5148\u9000\u51FA\u8BE5\u8D26\u53F7\u518D\u8F93\u5165\u624B\u673A\u53F7\u3002"})]}):null,o==="import"?(0,i.jsxs)(se,{gap:"0.5rem",children:[(0,i.jsxs)(Z,{size:"sm",tone:"muted",children:["\u652F\u6301\u672C\u63D2\u4EF6\u5BFC\u51FA\u683C\u5F0F\u3001platform-accounts\uFF08\u542B IAM \u4EE4\u724C\uFF09\u6216\u5355\u4E2A ",'{ "access_token": "..." }',"\u3002\u5BFC\u5165\u540E\u81EA\u52A8\u8865\u53D6\u624B\u673A\u53F7\u3002"]}),(0,i.jsx)(Vn,{rows:6,value:Q,spellCheck:!1,placeholder:'[{"credential":{"access_token":"..."}}]',onChange:u=>K(u.target.value)}),(0,i.jsx)(J,{children:(0,i.jsx)(I,{size:"sm",variant:"primary",loading:l,disabled:Q.trim()==="",onClick:()=>{re()},children:"\u5BFC\u5165\u8D26\u53F7"})})]}):null,f?(0,i.jsx)(Ae,{kind:f.kind,title:f.text}):null]})})}function ho({account:e,onClose:n,onSaved:t}){let[r,a]=(0,S.useState)(e?.remark||""),[o,s]=(0,S.useState)(!1),[l,d]=(0,S.useState)("");if((0,S.useEffect)(()=>{a(e?.remark||""),d("")},[e]),!e)return null;let f=async c=>{s(!0),d("");try{let h=String(c??"").trim();await H(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"remark",remark:h}}),await t?.(),n()}catch(h){d(oe(h))}finally{s(!1)}};return(0,i.jsx)(Qn,{open:!!e,onOpenChange:c=>{c||n()},title:`\u5907\u6CE8 \xB7 ${e.name||e.uid}`,size:"sm",footer:(0,i.jsxs)(J,{between:!0,gap:"0.5rem",children:[(0,i.jsx)(I,{size:"sm",variant:"ghost",disabled:o||!e.remark,onClick:()=>{f("")},children:"\u6E05\u9664\u5907\u6CE8"}),(0,i.jsxs)(J,{gap:"0.5rem",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:o,onClick:n,children:"\u53D6\u6D88"}),(0,i.jsx)(I,{size:"sm",variant:"primary",loading:o,onClick:()=>{f(r.trim())},children:"\u4FDD\u5B58"})]})]}),children:(0,i.jsxs)(se,{gap:"0.5rem",children:[(0,i.jsxs)(Z,{size:"sm",tone:"muted",children:["\u624B\u673A\u53F7\uFF1A",e.phone||"\u672A\u83B7\u53D6\u5230","\uFF08\u5907\u6CE8\u7528\u6765\u6807\u8BB0\u662F\u8C01\u7684\u53F7\uFF0C\u6BD4\u5982\u300C\u6211\u7684\u5927\u53F7\u300D\u300C\u540C\u4E8BB\u300D\uFF09"]}),(0,i.jsx)(Pe,{value:r,maxLength:60,placeholder:"\u586B\u5199\u4FBF\u4E8E\u8BC6\u522B\u7684\u5907\u6CE8\uFF0C\u6700\u591A 60 \u5B57",onChange:c=>a(c.target.value),onKeyDown:c=>{c.key==="Enter"&&!o&&(c.preventDefault(),f(r.trim()))}}),l?(0,i.jsx)(Z,{size:"sm",tone:"error",children:l}):null]})})}function vo({account:e,state:n,onClose:t,onAction:r,busyAction:a,onRefreshPhone:o,phoneBusy:s}){let[l,d]=(0,S.useState)(null),[f,c]=(0,S.useState)(""),[h,g]=(0,S.useState)("");if(!e)return null;let b=Jt(e),p=e.quota?.packages??[],v=async()=>{c("");try{let k=await H(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"bills"}});d(k.bills??[])}catch(k){c(oe(k))}},C=async()=>{c(""),g("");try{let k=await H("/accounts/export",{method:"POST",body:{ids:[e.id]}});g(k.path||"\u5DF2\u5BFC\u51FA")}catch(k){c(`\u5BFC\u51FA\u5931\u8D25\uFF1A${oe(k)}`)}};return(0,i.jsx)(Qn,{open:!!e,onOpenChange:k=>{k||t()},title:Ce(e),size:"md",footer:(0,i.jsxs)(J,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>{v()},children:"\u67E5\u770B\u6700\u8FD1\u8D26\u5355"}),(0,i.jsxs)(J,{gap:"0.5rem",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:s,onClick:()=>{o(e)},children:"\u540C\u6B65\u624B\u673A\u53F7/\u6635\u79F0"}),(0,i.jsx)(I,{size:"sm",variant:"primary",onClick:t,children:"\u5B8C\u6210"})]})]}),children:(0,i.jsxs)(se,{gap:"0.8rem",className:"rc-scope",children:[(0,i.jsxs)(se,{gap:"0.35rem",children:[(0,i.jsxs)(J,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsx)(pe,{tone:b.tone,children:b.label}),(0,i.jsx)(pe,{tone:Se(e).tone,children:Se(e).label}),(0,i.jsx)(pe,{children:e.source}),e.orgCode?(0,i.jsxs)(pe,{tone:"brand",children:["\u4F01\u4E1A ",e.orgCode]}):null]}),(0,i.jsx)(Ie,{label:"\u624B\u673A\u53F7",value:e.phone||"\u4E0A\u6E38\u672A\u8FD4\u56DE\uFF08\u53EF\u586B\u5907\u6CE8\u8BC6\u522B\uFF09"}),(0,i.jsx)(Ie,{label:"\u6635\u79F0 / UID",value:`${e.name||"\u2014"} / ${e.uid||e.id}`}),e.remark?(0,i.jsx)(Ie,{label:"\u5907\u6CE8",value:e.remark}):null,(0,i.jsx)(Ie,{label:"\u4EE4\u724C\u6709\u6548\u671F",value:`${Ui(e.expiresInSec)}\uFF08${Se(e).label}\uFF09`}),(0,i.jsx)(Z,{size:"xs",tone:Se(e).renewable?"muted":"warn",children:Se(e).hint}),e.lastError?(0,i.jsx)(Ae,{kind:"error",title:e.lastError}):null]}),(0,i.jsxs)(se,{gap:"0.4rem",children:[(0,i.jsx)(Z,{size:"sm",weight:"semibold",children:"\u79EF\u5206\u4E0E\u6743\u76CA"}),(0,i.jsx)(Ie,{label:"\u5F53\u524D\u53EF\u7528\u79EF\u5206",value:Ge(e.quota?.balance)}),(()=>{let k=Fi(e.nearestPointsExpiry);return k?(0,i.jsx)(Ie,{label:"\u6700\u65E9\u5230\u671F\u7684\u4E00\u6279\u79EF\u5206",value:k.label}):null})(),e.expiringPoints?(0,i.jsx)(Ie,{label:"3 \u5929\u5185\u4E34\u671F\u79EF\u5206\uFF08\u4F18\u5148\u6D88\u8017\uFF09",value:`${Ge(e.expiringPoints.points)} \u5206`}):null,p.map(k=>(0,i.jsx)(Ie,{label:k.name,value:Ge(k.total)},k.name)),l!==null?l.length>0?(0,i.jsx)(se,{gap:"0.2rem",children:l.slice(0,6).map((k,y)=>(0,i.jsx)(Ie,{label:k.event||k.type||"\u79EF\u5206\u53D8\u52A8",value:`${k.points>0?"+":""}${k.points}`},`${k.id}-${y}`))}):(0,i.jsx)(Z,{size:"xs",tone:"muted",children:"\u8FD1\u671F\u6682\u65E0\u8D26\u5355\u8BB0\u5F55"}):null,f?(0,i.jsx)(Z,{size:"xs",tone:"error",children:f}):null,h?(0,i.jsx)(Ae,{kind:"ok",title:`\u5DF2\u5BFC\u51FA\u5230\u672C\u673A\u6587\u4EF6\uFF1A${h}`}):null]}),(0,i.jsxs)(se,{gap:"0.4rem",children:[(0,i.jsx)(Z,{size:"sm",weight:"semibold",children:"\u8BE5\u8D26\u53F7\u7EF4\u62A4\u64CD\u4F5C"}),(0,i.jsxs)("div",{className:"rc-modal-actions",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:a==="quota",onClick:()=>r(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:a==="test",onClick:()=>r(e,"test"),children:"\u6D4B\u8BD5\u5BF9\u8BDD"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:a==="keepalive",onClick:()=>r(e,"keepalive"),children:"\u7ACB\u5373\u4FDD\u6D3B"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:a==="refresh",onClick:()=>r(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:a==="mobile-grant",onClick:()=>r(e,"mobile-grant"),children:"\u9886\u79FB\u52A8\u7AEF\u767B\u5F55\u5956\u52B1"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:a==="models",onClick:()=>r(e,"models"),children:"\u5237\u65B0\u6A21\u578B\u76EE\u5F55"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",onClick:()=>{C()},children:"\u5BFC\u51FA\u51ED\u636E"})]})]}),(0,i.jsxs)(J,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:a==="select",onClick:()=>{Promise.resolve(r(e,"select")).then(()=>t())},children:"\u56FA\u5B9A\u7528\u6B64\u8D26\u53F7\uFF08\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF09"}),(0,i.jsxs)(J,{gap:"0.5rem",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:a==="toggle",onClick:()=>r(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528\u6B64\u8D26\u53F7":"\u505C\u7528\u6B64\u8D26\u53F7"}),(0,i.jsx)(Ot,{size:"sm",variant:"danger",label:"\u5220\u9664\u8D26\u53F7",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:a==="remove",onConfirm:()=>{Promise.resolve(r(e,"remove")).then(()=>t())}})]})]})]})})}function bo(){return(0,i.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M10.8 2.6l2.6 2.6-7.6 7.6-3.2.6.6-3.2 7.6-7.6zM9.6 3.8l2.6 2.6",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function xo({account:e,overview:n,onTogglePool:t,onEditRemark:r}){let a=Jt(e),o=e.inPool!==!1,s=e.remark||e.name||e.uid||e.id,l=n?.calendar;return(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{className:"rc-id-line",children:[(0,i.jsx)("input",{type:"checkbox",checked:o,"aria-label":`\u52FE\u9009 ${Ce(e)} \u53C2\u4E0E\u8D26\u53F7\u6C60`,onChange:d=>t(e,d.target.checked)}),(0,i.jsx)("span",{className:`rc-dot ${a.dot==="ok"?"rc-dot-ok":a.dot==="warn"?"rc-dot-warn":a.dot==="err"?"rc-dot-err":""}`,title:a.label}),(0,i.jsx)("span",{className:"rc-name",title:e.name,children:s}),(0,i.jsx)("button",{type:"button",className:"rc-pencil",title:"\u7F16\u8F91\u5907\u6CE8","aria-label":`\u7F16\u8F91\u5907\u6CE8 ${s}`,onClick:()=>r(e),children:(0,i.jsx)(bo,{})})]}),(0,i.jsxs)("div",{className:"rc-id-line",children:[e.phone?(0,i.jsx)("span",{className:"rc-phone",children:e.phone}):(0,i.jsx)("span",{className:"rc-faint",children:"\u672A\u83B7\u53D6\u624B\u673A\u53F7"}),e.remark&&e.name?(0,i.jsxs)("span",{className:"rc-faint",children:["\xB7 ",e.name]}):null,tn(e)?(0,i.jsx)(pe,{tone:"error",children:"\u9700\u91CD\u65B0\u767B\u5F55"}):e.disabled?(0,i.jsx)(pe,{tone:"default",children:"\u5DF2\u505C\u7528"}):null]})]})}function wo({settings:e,state:n,error:t,loading:r,reload:a,busyMap:o,onAccountAction:s,onBatchRun:l,onTogglePool:d,onPool:f,onKeepAlive:c,notice:h,setNotice:g,setBusyMap:b,overviewMap:p,onRefreshOverview:v,overviewLoading:C}){let k=n?.accounts??[],y=n?.totals??{points:0,accounts:0,usable:0},T=e.value.accounts?.autoKeepAlive!==!1,_=n?.pool?.poolEnabled!==!1,[P,m]=(0,S.useState)(!1),[x,w]=(0,S.useState)("browser"),[O,D]=(0,S.useState)(""),[$,V]=(0,S.useState)(""),[W,E]=(0,S.useState)(""),[M,Q]=(0,S.useState)(""),L=k.filter(u=>u.inPool!==!1).map(u=>u.id),A=k.length>0&&L.length===k.length,[z,j]=(0,S.useState)(!1),de=async u=>{let N=k.filter(R=>u?R.inPool===!1:R.inPool!==!1).map(R=>R.id);if(N.length!==0){j(!0);try{await H("/accounts/batch",{method:"POST",body:{ids:N,action:u?"in-pool":"out-pool"}}),await a()}catch(R){g({kind:"error",text:`\u6279\u91CF\u52FE\u9009\u5931\u8D25\uFF1A${oe(R)}`})}finally{j(!1)}}},F=k.find(u=>u.id===$)||null,ce=k.find(u=>u.id===W)||null,Ne=(0,S.useCallback)(async u=>{Q(u.id);try{let N=await H(`/account/${encodeURIComponent(u.id)}`,{method:"POST",body:{action:"sync-info"}});N.account?.phone?g({kind:"ok",text:`\u5DF2\u83B7\u53D6\u624B\u673A\u53F7\uFF1A${N.account.phone}`}):g({kind:"warn",text:"\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u624B\u673A\u53F7\uFF0C\u8BF7\u7528\u300C\u5907\u6CE8\u300D\u6807\u8BB0\u8BE5\u8D26\u53F7"}),await a({force:!0})}catch(N){g({kind:"error",text:`\u540C\u6B65\u5931\u8D25\uFF08\u53EF\u80FD\u9700\u91CD\u65B0\u767B\u5F55\uFF09\uFF1A${oe(N)}`})}finally{Q("")}},[a,g]),B=async u=>{await l([u.id],`\u6B63\u5728\u7ED9\u300C${Ce(u)}\u300D\u6267\u884C\u793E\u533A\u6253\u5361\u2026`)},Y=u=>u.disabled?(0,i.jsxs)(J,{gap:"0.4rem",align:"center",wrap:!0,children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u5DF2\u505C\u7528\uFF0C\u4E0D\u53C2\u4E0E\u8BF7\u6C42"}),(0,i.jsxs)(pe,{tone:Se(u).tone,title:Se(u).hint,children:[Se(u).label,Se(u).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}):u.modelForbidden||/模型调用被拒/.test(String(u.lastError||""))?(0,i.jsx)("span",{className:"rc-warn-text",title:"\u6A21\u578B\u63A5\u53E3\u8FD4\u56DE 403 code=200114\uFF08\u4EE4\u724C\u4F1A\u8BDD\u4E0E\u8BBE\u5907\u7ED1\u5B9A\u5F02\u5E38\uFF09\uFF0C\u79EF\u5206\u548C\u67E5\u8BE2\u6B63\u5E38\uFF0C\u4F46\u793E\u533A\u6253\u5361\u9700\u91CD\u65B0\u767B\u5F55\u8BE5\u624B\u673A\u53F7\u540E\u6062\u590D\u6A21\u578B\u6743\u9650",children:"\u6A21\u578B\u6743\u9650\u53D7\u9650 \xB7 \u70B9\u300C\u91CD\u65B0\u767B\u5F55\u300D"}):tn(u)?(0,i.jsx)("span",{className:"rc-err-text",title:u.lastError||"",children:u.expiresInSec<=0?"\u4EE4\u724C\u5DF2\u8FC7\u671F \xB7 \u9700\u91CD\u65B0\u767B\u5F55":(u.lastError||"\u9700\u91CD\u65B0\u767B\u5F55").slice(0,34)}):u.lastError?(0,i.jsx)("span",{className:"rc-warn-text",title:u.lastError,children:u.lastError.slice(0,34)}):(0,i.jsxs)(J,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u2713 \u53EF\u7528",u.lastAliveAt?` \xB7 \u4FDD\u6D3B\u4E8E ${Qt(u.lastAliveAt*1e3)}`:""]}),(0,i.jsxs)(pe,{tone:Se(u).tone,title:Se(u).hint,children:[Se(u).label,Se(u).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}),re=u=>{let N=p[u.id],R=N?.daily,G=N?.calendar;return(0,i.jsxs)("div",{className:"rc-stamps",children:[(0,i.jsxs)("span",{children:["\u6253\u5361\uFF1A",G===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):G.done?(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",G.consecutiveDays?` ${G.consecutiveDays}\u5929`:""]}):G.activityStatus==="active"?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,i.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u59CB/\u5DF2\u7ED3\u675F"})]}),(0,i.jsxs)("span",{children:["\u7B7E\u5230\uFF1A",R===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):R.status==="claimed"?(0,i.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886"}):R.claimable?(0,i.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886",R.points||300]}):(0,i.jsx)("span",{className:"rc-faint",children:"\u4E0D\u53EF\u9886"})]})]})};return(0,i.jsxs)(se,{gap:"0.9rem",className:"rc-wrap",children:[t!==""?(0,i.jsx)(Ae,{kind:"error",title:`\u8BFB\u53D6\u8D26\u53F7\u5931\u8D25\uFF1A${t}`}):null,(0,i.jsx)("div",{className:"rc-card rc-card-tint",children:(0,i.jsxs)(se,{gap:"0.6rem",children:[(0,i.jsxs)(J,{between:!0,wrap:!0,align:"center",gap:"0.6rem",children:[(0,i.jsxs)(J,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,i.jsx)(we,{checked:_,"aria-label":"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7",onChange:u=>f({enabled:u})}),(0,i.jsx)("span",{className:"rc-title",children:"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7"}),(0,i.jsx)(pe,{tone:_?"brand":"default",children:_?"\u81EA\u52A8\u6311\u53F7":"\u56FA\u5B9A\u5F53\u524D\u9009\u7528"}),n?.effective?.id?(()=>{let u=k.find(N=>N.id===n.effective.id);return(0,i.jsxs)("span",{className:"rc-faint",title:n.effective.reason||"",children:["\u4E0B\u6B21\u9009\u4E2D\uFF1A",u?.remark||u?.name||n.effective.id]})})():null]}),(0,i.jsxs)(J,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsxs)(pe,{tone:"ok",children:["\u53EF\u6301\u4E45\u4FDD\u6D3B ",k.filter(u=>u.hasRefreshToken).length]}),(0,i.jsxs)(pe,{tone:"warn",children:["\u4EC5 30 \u5929\u6709\u6548 ",k.filter(u=>!u.hasRefreshToken).length]}),(0,i.jsxs)(Z,{size:"xs",tone:"muted",children:[Ge(y.points)," \u5206 \xB7 ",y.usable,"/",y.accounts," \u53EF\u7528"]})]})]}),(0,i.jsx)(Z,{size:"sm",tone:"muted",children:_?"\u5F00\u542F\u540E\u6BCF\u6B21\u8BF7\u6C42\u5728\u52FE\u9009\u4E86\u300C\u53C2\u4E0E\u8D26\u53F7\u6C60\u300D\u7684\u53EF\u7528\u8D26\u53F7\u91CC\u81EA\u52A8\u8F6E\u6362\uFF1B\u5173\u95ED\u540E\u56FA\u5B9A\u7528\u4F60\u9009\u4E2D\u7684\u90A3\u4E2A\u8D26\u53F7\u3002":"\u5DF2\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF1A\u56FA\u5B9A\u4F7F\u7528\u300C\u5F53\u524D\u9009\u7528\u300D\u8D26\u53F7\u3002"}),(0,i.jsxs)(J,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsxs)(J,{gap:"0.5rem",align:"center",children:[(0,i.jsx)(we,{checked:T,"aria-label":"\u81EA\u52A8\u4FDD\u6D3B",onChange:async u=>{await e.setField("accounts",{...e.value.accounts??Le.accounts,autoKeepAlive:u}),await a()}}),(0,i.jsx)(Z,{size:"sm",children:"\u4EE4\u724C\u81EA\u52A8\u4FDD\u6D3B"}),(0,i.jsxs)("span",{className:"rc-faint",children:["\u6BCF ",e.value.accounts?.keepAliveMinutes??30," \u5206\u949F \xB7 \u4EC5\u5BF9\u53EF\u6301\u4E45\u4FDD\u6D3B\u8D26\u53F7\u751F\u6548"]})]}),(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:!T,loading:o.__keepalive,onClick:c,children:"\u7ACB\u5373\u4FDD\u6D3B\u5168\u90E8"})]})]})}),(0,i.jsxs)("div",{children:[(0,i.jsxs)("div",{className:"rc-list-head",children:[(0,i.jsxs)("div",{children:[(0,i.jsxs)("div",{className:"rc-title",children:["\u672C\u6C60\u8D26\u53F7\uFF08",k.length,"\uFF09"]}),(0,i.jsx)("div",{className:"rc-sub",children:"\u52FE\u9009\u6846\u540C\u65F6\u51B3\u5B9A\u300C\u53C2\u4E0E\u8F6E\u6362\u300D\u548C\u300C\u4E0B\u65B9\u6279\u91CF\u64CD\u4F5C\u300D\u7684\u8D26\u53F7\u96C6\u5408"})]}),(0,i.jsxs)(J,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsx)(I,{size:"sm",variant:"primary",onClick:()=>{D(""),w("browser"),m(!0)},children:"\u6DFB\u52A0\u8D26\u53F7"}),(0,i.jsxs)(Z,{size:"sm",tone:"muted",children:["\u5DF2\u52FE ",L.length," / ",k.length]}),(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:z,onClick:()=>{de(!A)},children:A?"\u5168\u4E0D\u9009":"\u5168\u9009"})]})]}),(0,i.jsxs)("div",{className:"rc-batch-bar",children:[(0,i.jsxs)("div",{className:"rc-batch-left",children:[(0,i.jsx)(I,{size:"sm",variant:"primary",disabled:k.length===0||L.length===0||!!o.__batchTest,loading:!!o.__batchCheckin,onClick:()=>l(L,"\u6B63\u5728\u6309\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u7B7E\u5230\u4E0E\u793E\u533A\u6253\u5361\u2026"),children:"\u7B7E\u5230\u52FE\u9009\u7684\u8D26\u53F7"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:k.length===0||L.length===0||!!o.__batchCheckin,loading:!!o.__batchTest,onClick:()=>l(L,null,"test"),children:"\u6D4B\u8BD5\u52FE\u9009\u7684\u8D26\u53F7"})]}),(0,i.jsxs)("div",{className:"rc-batch-right",children:[(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:C,onClick:v,children:"\u5237\u65B0\u72B6\u6001"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:r,onClick:()=>{a({force:!0})},children:"\u540C\u6B65\u79EF\u5206"})]})]}),o.__batchCheckin&&o.__progressText?(0,i.jsx)(Ae,{kind:"info",title:o.__progressText}):null,k.length===0?(0,i.jsx)(yn,{title:"\u8FD8\u6CA1\u6709\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u70B9\u4E0B\u65B9\u300C\u6DFB\u52A0\u8D26\u53F7\u300D\u7528\u6D4F\u89C8\u5668\u6388\u6743\u6216\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u4E00\u6B21\uFF0C\u624B\u673A\u53F7\u4F1A\u81EA\u52A8\u663E\u793A\u5728\u8D26\u53F7\u884C\u91CC\u3002"}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"rc-legend",children:[(0,i.jsx)("span",{children:"\u8D26\u53F7\uFF08\u52FE\u9009\u53C2\u4E0E\u8F6E\u6362\u4E0E\u6279\u91CF\u7B7E\u5230\uFF09"}),(0,i.jsx)("span",{children:"\u72B6\u6001 \xB7 \u4ECA\u65E5\u6253\u5361/\u7B7E\u5230 \xB7 \u64CD\u4F5C"})]}),(0,i.jsx)("div",{className:"rc-table rc-table-attached",children:k.map(u=>{let N=u.quota?.balance,R=p[u.id]?.calendar;return(0,i.jsxs)("div",{className:`rc-row${n?.pool?.selectedId===u.id?" rc-row-selected":""}${u.disabled?" rc-row-disabled":""}`,children:[(0,i.jsx)(xo,{account:u,overview:p[u.id],onTogglePool:d,onEditRemark:le=>E(le.id)}),(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("span",{className:"rc-pts",children:Ge(N)})," ",(0,i.jsx)("span",{className:"rc-faint",children:"\u5206"})]}),(0,i.jsxs)("div",{className:u.expiresInSec<=0?"rc-err-text":u.hasRefreshToken?"rc-faint":"rc-warn-text",title:Se(u).hint,children:["\u4EE4\u724C ",Ui(u.expiresInSec)]}),(()=>{let le=Fi(u.nearestPointsExpiry);return le?(0,i.jsxs)("div",{className:le.expiringSoon?"rc-warn-text":"rc-faint",title:le.label,children:[le.shortLabel,le.expiringSoon?" \xB7 \u4F18\u5148\u82B1":""]}):null})()]}),(0,i.jsxs)("div",{className:"rc-cell",children:[Y(u),re(u)]}),(0,i.jsxs)("div",{className:"rc-row-actions",children:[tn(u)?(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>{D(u.phone||""),w("sms"),m(!0)},children:"\u91CD\u65B0\u767B\u5F55"}):null,tn(u)?null:(0,i.jsx)(I,{size:"sm",variant:R?.done?"ghost":"subtle",disabled:u.disabled||R?.done||!!o.__batchCheckin,loading:o.__rowCheckinId===u.id||!1,title:`\u7ED9 ${Ce(u)} \u6267\u884C\u793E\u533A\u6253\u5361`,onClick:()=>{B(u)},children:R?.done?"\u5DF2\u6253\u5361":"\u6253\u5361"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",disabled:u.disabled||!!o.__batchTest,loading:o[`${u.id}:test`]===!0,onClick:()=>s(u,"test"),children:"\u6D4B\u8BD5"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",onClick:()=>V(u.id),children:"\u8BE6\u60C5"})]})]},u.id)})})]}),(0,i.jsxs)("div",{className:"rc-bottom-bar",children:[(0,i.jsxs)(J,{gap:"0.4rem",wrap:!0,children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>{w("qr"),m(!0)},children:"\u5FAE\u4FE1\u626B\u7801"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>{w("import"),m(!0)},children:"\u5BFC\u5165\u8D26\u53F7"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:o.__adopt,onClick:async()=>{b(u=>({...u,__adopt:!0}));try{let N=(await H("/accounts/adopt-desktop",{method:"POST"})).account;await H("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),g({kind:"ok",text:`\u5DF2\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\uFF1A${N?.name||""}${N?.phone?`\uFF08${N.phone}\uFF09`:""}`}),await a({force:!0})}catch(u){g({kind:"error",text:`\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\u5931\u8D25\uFF1A${oe(u)}`})}finally{b(u=>({...u,__adopt:!1}))}},children:"\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165"}),(0,i.jsx)(I,{size:"sm",variant:"subtle",onClick:()=>{(async()=>{try{let u=await H("/accounts/export",{method:"POST",body:{}});g({kind:"ok",text:`\u5DF2\u5BFC\u51FA ${u.count} \u4E2A\u8D26\u53F7\u5230\u672C\u673A\uFF1A${u.path}`})}catch(u){g({kind:"error",text:`\u5BFC\u51FA\u5931\u8D25\uFF1A${oe(u)}`})}})()},children:"\u5BFC\u51FA\u8D26\u53F7"})]}),(0,i.jsx)(Z,{size:"xs",tone:"muted",children:r?"\u540C\u6B65\u4E2D\u2026":Qt(n?.lastSyncAt)})]})]}),(0,i.jsx)(go,{open:P,initialTab:x,initialPhone:O,onClose:()=>m(!1),onDone:async()=>{await H("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await a({force:!0}),await v()}}),(0,i.jsx)(ho,{account:ce,onClose:()=>E(""),onSaved:async()=>{await a()}}),(0,i.jsx)(vo,{account:F,state:n,busyMap:o,busyAction:F&&Object.keys(o).find(u=>u.startsWith(`${F.id}:`)&&o[u])?.split(":")[1]||"",onClose:()=>V(""),onAction:s,onRefreshPhone:Ne,phoneBusy:!!(F&&M===F.id)})]})}function yo({state:e,reload:n,settings:t,setNotice:r}){let a=e?.accounts??[],[o,s]=(0,S.useState)({accounts:[],auto:null}),[l,d]=(0,S.useState)(!1),[f,c]=(0,S.useState)(""),[h,g]=(0,S.useState)({}),b=_e(t,"accounts"),p="2026-winter",v=(0,S.useCallback)(async()=>{d(!0);try{s(await H(`/checkin/overview?activityCode=${encodeURIComponent(p)}`))}catch(m){r?.({kind:"error",text:`\u8BFB\u53D6\u7B7E\u5230\u72B6\u6001\u5931\u8D25\uFF1A${oe(m)}`})}finally{d(!1)}},[p,r]);(0,S.useEffect)(()=>{v()},[v]);let C=(0,S.useCallback)(async(m,{includeCommunity:x=!0,includeDaily:w=!1,kind:O="community"}={})=>{let D=m.length===1?`${m[0]}:${O}`:`__all:${O}`;c(D);try{let $=await H("/checkin/desktop-auto",{method:"POST",body:{accountIds:m,activityCode:p,includeDaily:w,includeCommunity:x,force:!0}}),V=($.results??[]).map(W=>{let E=[];return W.community&&E.push(W.community.ok?W.community.already?"\u793E\u533A\u5DF2\u6253\u8FC7\u5361":"\u793E\u533A\u6253\u5361\u6210\u529F":`\u793E\u533A\u672A\u6210\u529F\uFF1A${W.community.message}`),W.daily&&E.push(W.daily.status==="claimed"?"\u79EF\u5206\u5DF2\u9886":W.daily.message),`${W.label}\uFF1A${E.join("\uFF1B")}`});g(W=>{let E={...W};for(let M of $.results??[])E[M.id]=x?M.community?.message||"":M.daily?.message||"";return E}),V.length===0?r?.({kind:"info",text:$.reason||"\u672C\u6B21\u6CA1\u6709\u9700\u8981\u6267\u884C\u7684\u8D26\u53F7"}):r?.({kind:$.ok?"ok":"warn",text:V.join(`
    `)}),await v(),await n()}catch($){r?.({kind:"error",text:`\u6267\u884C\u5931\u8D25\uFF1A${oe($)}`})}finally{c("")}},[p,v,n,r]),k=async(m,x)=>{c(x?`${m.id}:captcha`:`${m.id}:popup`);try{let w=await H(`/account/${encodeURIComponent(m.id)}`,{method:"POST",body:{action:"claim-daily",captchaParam:x||""}});r?.({kind:w.status==="claimed"?"ok":"warn",text:`${Ce(m)}\uFF1A${w.message}`}),await v(),await n({force:!0})}catch(w){r?.({kind:"error",text:`${Ce(m)} \u9886\u53D6\u5931\u8D25\uFF1A${oe(w)}`})}finally{c("")}},y=(0,S.useMemo)(()=>{let m={};for(let x of o.accounts||[])m[x.id]=x;return m},[o]),T=a.filter(m=>!m.disabled).length,_=a.filter(m=>y[m.id]?.calendar?.done).length,P=a.filter(m=>y[m.id]?.daily?.status==="claimed").length;return(0,i.jsxs)(se,{gap:"0.9rem",className:"rc-wrap",children:[(0,i.jsx)("div",{className:"rc-card rc-card-tint",children:(0,i.jsxs)(se,{gap:"0.6rem",children:[(0,i.jsxs)(J,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsxs)(J,{gap:"0.5rem",align:"center",children:[(0,i.jsx)(we,{checked:b.autoDailyCheckin!==!1,"aria-label":"\u81EA\u52A8\u79EF\u5206\u7B7E\u5230",onChange:m=>{t.setField("accounts",{...b,autoDailyCheckin:m})}}),(0,i.jsx)("span",{className:"rc-title",children:"\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230\uFF08300 \u5206\uFF09"})]}),(0,i.jsxs)(J,{gap:"0.4rem",wrap:!0,children:[(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:l,onClick:()=>{v()},children:"\u5237\u65B0\u72B6\u6001"}),(0,i.jsx)(I,{size:"sm",variant:"primary",loading:f==="__all:daily",disabled:T===0,onClick:()=>{C(a.filter(m=>!m.disabled).map(m=>m.id),{includeDaily:!0,includeCommunity:!1,kind:"daily"})},children:"\u5168\u90E8\u9886\u53D6\u79EF\u5206"})]})]}),(0,i.jsx)(Z,{size:"sm",tone:"muted",children:"\u53EA\u9886\u53D6\u6BCF\u65E5 300 \u79EF\u5206\uFF1A\u5207\u5230\u8BE5\u8D26\u53F7\u5728\u5BA2\u6237\u7AEF\u70B9\u300C\u9886\u53D6\u79EF\u5206\u300D\u5F39\u7A97\u5E76\u81EA\u52A8\u8FC7\u6ED1\u5757\uFF0C\u4E0D\u53D1\u9001\u4EFB\u4F55\u6848\u4F8B\u6D88\u606F\u3001\u4E0D\u65B0\u5EFA\u5BF9\u8BDD\u8349\u7A3F\uFF0C\u5B8C\u6210\u540E\u6062\u590D\u539F\u684C\u9762\u8D26\u53F7\u3002"}),(0,i.jsxs)(J,{gap:"0.8rem",wrap:!0,children:[(0,i.jsxs)(pe,{children:["\u79EF\u5206\u7B7E\u5230\uFF1A",P,"/",T," \u5DF2\u9886"]}),(0,i.jsx)(Z,{size:"xs",tone:"muted",children:b.autoDailyCheckin!==!1?`\u81EA\u52A8\u79EF\u5206\u7B7E\u5230\u5DF2\u5F00\u542F\uFF08\u95F4\u9694 ${o.auto?.dailyIntervalMinutes||180} \u5206\u949F\uFF0C\u4EC5\u5904\u7406\u53EF\u9886\u8D26\u53F7\uFF09`:"\u79EF\u5206\u81EA\u52A8\u7B7E\u5230\u5DF2\u5173\u95ED"})]})]})}),(0,i.jsx)("div",{className:"rc-card",children:(0,i.jsxs)(se,{gap:"0.6rem",children:[(0,i.jsxs)(J,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsxs)(J,{gap:"0.5rem",align:"center",children:[(0,i.jsx)(we,{checked:b.autoWinterCheckin===!0,"aria-label":"\u81EA\u52A8\u793E\u533A\u6253\u5361",onChange:m=>{t.setField("accounts",{...b,autoWinterCheckin:m})}}),(0,i.jsx)("span",{className:"rc-title",children:"\u793E\u533A\u6D3B\u52A8\u6253\u5361\uFF08\u51AC\u65E5\u6253\u5361\uFF09"})]}),(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:f==="__all:community",disabled:T===0,onClick:()=>{C(a.filter(m=>!m.disabled).map(m=>m.id),{includeDaily:!1,includeCommunity:!0,kind:"community"})},children:"\u5168\u90E8\u6267\u884C\u793E\u533A\u6253\u5361"})]}),(0,i.jsx)(Z,{size:"sm",tone:"muted",children:"\u72EC\u7ACB\u4E8E\u79EF\u5206\u7B7E\u5230\uFF1A\u670D\u52A1\u7AEF\u8981\u6C42\u684C\u9762\u5BA2\u6237\u7AEF\u771F\u5B9E\u8DD1\u5B8C\u6848\u4F8B\u4F1A\u8BDD\u624D\u7B97\u6570\uFF0C\u6240\u4EE5\u4F1A\u81EA\u52A8\u5207\u6362\u684C\u9762\u8D26\u53F7\u3001\u5728\u5BA2\u6237\u7AEF\u5524\u8D77\u6848\u4F8B\u8349\u7A3F\u5E76\u53D1\u9001\uFF0C\u5B8C\u6210\u540E\u6062\u590D\u539F\u8D26\u53F7\u3002\u9ED8\u8BA4\u4E0D\u5F00\u542F\u5B9A\u65F6\u81EA\u52A8\u8DD1\uFF0C\u907F\u514D\u9891\u7E41\u5F39\u7A97\uFF1B\u5F00\u542F\u540E\u6309\u8BBE\u5B9A\u95F4\u9694\u53EA\u5904\u7406\u672A\u6253\u5361\u7684\u8D26\u53F7\u3002"}),(0,i.jsxs)(J,{gap:"0.8rem",wrap:!0,children:[(0,i.jsxs)(pe,{tone:"brand",children:["\u793E\u533A\u6253\u5361\uFF1A",_,"/",T," \u5DF2\u5B8C\u6210"]}),(0,i.jsx)(Z,{size:"xs",tone:"muted",children:b.autoWinterCheckin===!0?`\u793E\u533A\u81EA\u52A8\u6253\u5361\u5DF2\u5F00\u542F\uFF08\u6BCF ${o.auto?.intervalMinutes||360} \u5206\u949F\u68C0\u67E5\u672A\u6253\u5361\u8D26\u53F7\uFF09`:"\u793E\u533A\u81EA\u52A8\u6253\u5361\u5DF2\u5173\u95ED\uFF08\u4E0D\u4F1A\u5B9A\u65F6\u5F39\u7A97\u53D1\u6D88\u606F\uFF0C\u53EF\u624B\u52A8\u70B9\u51FB\u53F3\u4FA7\u6253\u5361\uFF09"})]})]})}),a.length===0?(0,i.jsx)(yn,{title:"\u8FD8\u6CA1\u6709\u8D26\u53F7",description:"\u5148\u5230\u300C\u8D26\u53F7\u300D\u6807\u7B7E\u6DFB\u52A0\u8D26\u53F7\uFF0C\u8FD9\u91CC\u624D\u4F1A\u6309\u8D26\u53F7\u5217\u51FA\u6253\u5361\u4E0E\u7B7E\u5230\u72B6\u6001\u3002"}):(0,i.jsxs)("div",{className:"rc-checkin-grid",children:[(0,i.jsxs)("div",{className:"rc-checkin-head",children:[(0,i.jsx)("span",{children:"\u8D26\u53F7\uFF08\u624B\u673A\u53F7 / \u5907\u6CE8\uFF09"}),(0,i.jsx)("span",{children:"\u6253\u5361\u4E0E\u7B7E\u5230\u4ECA\u65E5\u72B6\u6001"}),(0,i.jsx)("span",{style:{textAlign:"right"},children:"\u64CD\u4F5C"})]}),a.map(m=>{let x=y[m.id],w=x?.calendar,O=x?.daily,D=f.startsWith(`${m.id}:`);return(0,i.jsxs)("div",{className:"rc-checkin-row",children:[(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{className:"rc-id-line",children:[(0,i.jsx)("span",{className:"rc-name",children:m.remark||m.name||m.id}),m.disabled?(0,i.jsx)(pe,{tone:"default",children:"\u5DF2\u505C\u7528"}):null,tn(m)?(0,i.jsx)(pe,{tone:"error",children:"\u9700\u91CD\u65B0\u767B\u5F55"}):null]}),(0,i.jsx)("div",{className:"rc-id-line",children:m.phone?(0,i.jsx)("span",{className:"rc-phone",children:m.phone}):(0,i.jsx)("span",{className:"rc-faint",children:"\u65E0\u624B\u673A\u53F7"})})]}),(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u6253\u5361 "}),w===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u8BFB\u53D6\u4E2D\u2026"}):w.done?(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361\uFF08\u8FDE\u7EED ",w.consecutiveDays," \u5929\uFF09"]}):w.activityStatus==="active"?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,i.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u59CB/\u5DF2\u7ED3\u675F"})]}),(0,i.jsxs)("div",{children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u7B7E\u5230 "}),O===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u8BFB\u53D6\u4E2D\u2026"}):O.status==="claimed"?(0,i.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886 300 \u5206"}):O.claimable?(0,i.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886 ",O.points||300," \u5206\uFF08\u9700\u8FC7\u6ED1\u5757\uFF09"]}):(0,i.jsx)("span",{className:"rc-faint",children:O.status==="error"?"\u67E5\u8BE2\u5931\u8D25":"\u4ECA\u65E5\u4E0D\u53EF\u9886"})]}),h[m.id]?(0,i.jsx)("span",{className:"rc-faint",title:h[m.id],children:String(h[m.id]).slice(0,40)}):null]}),(0,i.jsxs)("div",{className:"rc-row-actions",children:[(0,i.jsx)(I,{size:"sm",variant:w?.done?"ghost":"subtle",disabled:m.disabled||tn(m)||w?.done,loading:f===`${m.id}:community`,onClick:()=>{C([m.id],{includeDaily:!1,includeCommunity:!0,kind:"community"})},children:w?.done?"\u5DF2\u6253\u5361":"\u6253\u5361"}),O?.claimable?(0,i.jsx)(I,{size:"sm",variant:"subtle",loading:f===`${m.id}:popup`,disabled:m.disabled||D,onClick:()=>{k(m,"")},children:"\u9886\u53D6\u79EF\u5206"}):null,(0,i.jsx)(ko,{disabled:D||m.disabled,onSubmit:$=>k(m,$)})]})]},m.id)})]}),(0,i.jsx)(Z,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u7C98\u8D34\u6ED1\u5757\u9A8C\u8BC1\u7801\u53C2\u6570\u4EC5\u5BF9\u8BE5\u884C\u8D26\u53F7\u751F\u6548\uFF08\u5728\u5B98\u7F51\u8FC7\u4E86\u6ED1\u5757\u3001\u6216\u81EA\u5DF1\u62FF\u5230 captcha_param \u65F6\u4F7F\u7528\uFF09\uFF0C\u4E0D\u4F1A\u53D1\u7ED9\u5176\u4ED6\u8D26\u53F7\u3002"})]})}function ko({onSubmit:e,disabled:n}){let[t,r]=(0,S.useState)(!1),[a,o]=(0,S.useState)("");return t?(0,i.jsxs)(se,{gap:"0.25rem",style:{minWidth:"10rem"},children:[(0,i.jsx)(Pe,{value:a,placeholder:"captcha_param",onChange:s=>o(s.target.value)}),(0,i.jsxs)(J,{gap:"0.25rem",children:[(0,i.jsx)(I,{size:"sm",variant:"subtle",disabled:n||!a.trim(),onClick:()=>{e(a),r(!1),o("")},children:"\u63D0\u4EA4"}),(0,i.jsx)(I,{size:"sm",variant:"ghost",onClick:()=>r(!1),children:"\u53D6\u6D88"})]})]}):(0,i.jsx)(I,{size:"sm",variant:"ghost",disabled:n,title:"\u6709 captcha_param \u65F6\u7C98\u8D34\u9886\u53D6",onClick:()=>r(!0),children:"\u9A8C\u8BC1\u7801\u8865\u9886"})}function Di(e){return e?e>=1048576?`${+(e/1048576).toFixed(2)}M`:e>=1e6&&e%1e6===0?`${e/1e6}M`:`${Math.round(e/1e3)}k`:"\u2014"}var So={none:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\uFF09",minimal:"\u6781\u7B80 Minimal",low:"\u4F4E Low",medium:"\u4E2D Medium",high:"\u9AD8 High",xhigh:"\u6700\u9AD8 Max"};function Co({settings:e,state:n,reload:t,loading:r,setNotice:a}){let[o,s]=(0,S.useState)(""),[l,d]=(0,S.useState)(null),[f,c]=(0,S.useState)(!1),h=n?.models??[],g=(0,S.useMemo)(()=>({...e.value.catalog??Le.catalog,...n?.catalogConfig??{}}),[e.value.catalog,n?.catalogConfig]),b=e.value.generation?.defaultEffort??"";(0,S.useEffect)(()=>{d({disabledModels:[...g.disabledModels??[]],contextWindowOverride:Number(g.contextWindowOverride??0)||0,modelContextWindows:{...g.modelContextWindows??{}},modelEfforts:{...g.modelEfforts??{}},globalEffort:b})},[g.disabledModels,g.contextWindowOverride,g.modelContextWindows,g.modelEfforts,b]);let p=l??{disabledModels:[...g.disabledModels??[]],contextWindowOverride:Number(g.contextWindowOverride??0)||0,modelContextWindows:{...g.modelContextWindows??{}},modelEfforts:{...g.modelEfforts??{}},globalEffort:b},v=(0,S.useMemo)(()=>JSON.stringify({d:[...p.disabledModels??[]].sort(),c:p.contextWindowOverride||0,m:p.modelContextWindows||{},e:p.modelEfforts||{},g:p.globalEffort||""})!==JSON.stringify({d:[...g.disabledModels??[]].sort(),c:Number(g.contextWindowOverride??0)||0,m:g.modelContextWindows||{},e:g.modelEfforts||{},g:b||""}),[p,g]),C=m=>d(x=>({...x??p,...m})),k=m=>p.disabledModels.includes(m),y=m=>{let x=Number(p.modelContextWindows?.[m.id]);return x>0?x:p.contextWindowOverride>0?p.contextWindowOverride:m.upstreamContextWindow??m.contextWindow??0},T=async()=>{c(!0);try{let m={...e.value.catalog??Le.catalog,disabledModels:p.disabledModels,contextWindowOverride:Number(p.contextWindowOverride||0),modelContextWindows:p.modelContextWindows||{},modelEfforts:p.modelEfforts||{}},x={...e.value.generation??Le.generation,defaultEffort:p.globalEffort||""};if(await e.update({catalog:m,generation:x})===!1)throw new Error("\u4FDD\u5B58\u88AB\u5BBF\u4E3B\u62D2\u7EDD\uFF08\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\uFF09");d(null),await t({force:!0}),a?.({kind:"ok",text:"\u6A21\u578B\u52FE\u9009\u3001\u4E0A\u4E0B\u6587\u4E0E\u63A8\u7406\u5F3A\u5EA6\u5DF2\u4FDD\u5B58\u5E76\u7ACB\u5373\u751F\u6548\uFF08DSH \u6A21\u578B\u9009\u62E9\u5668\u5DF2\u540C\u6B65\uFF09"})}catch(m){a?.({kind:"error",text:`\u4FDD\u5B58\u5931\u8D25\uFF1A${oe(m)}`})}finally{c(!1)}},_=m=>{if(m===0){C({contextWindowOverride:0,modelContextWindows:{}});return}let x={};for(let w of h)x[w.id]=m;C({contextWindowOverride:m,modelContextWindows:x})},P=(0,S.useMemo)(()=>new Map(h.map(m=>[m.id,m])),[h]);return(0,i.jsxs)(se,{gap:"0.6rem",children:[v?(0,i.jsxs)("div",{className:"rc-bottom-bar",style:{position:"sticky",top:0,zIndex:5,background:"var(--rc-surface)"},children:[(0,i.jsx)(Z,{size:"sm",children:"\u6709\u672A\u4FDD\u5B58\u7684\u6A21\u578B\u914D\u7F6E\u66F4\u6539"}),(0,i.jsxs)(J,{gap:"0.4rem",children:[(0,i.jsx)(I,{size:"sm",variant:"ghost",disabled:f,onClick:()=>d(null),children:"\u653E\u5F03\u66F4\u6539"}),(0,i.jsx)(I,{size:"sm",variant:"primary",loading:f,onClick:()=>{T()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,(0,i.jsxs)(Me,{title:"\u76EE\u5F55",children:[(0,i.jsx)(he,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:"\u8BFB\u5B98\u65B9 model_catalog\uFF1B\u53D6\u6D88\u52FE\u9009\u53EA\u628A\u8BE5\u6A21\u578B\u4ECE DSH \u6A21\u578B\u9009\u62E9\u5668\u9690\u85CF\uFF0C\u4E0D\u4F1A\u4ECE\u672C\u5217\u8868\u6D88\u5931\u3002",note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,i.jsx)(I,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,i.jsx)(he,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u76EE\u5F55\uFF1B\u5173\u95ED\u540E DSH \u4F1A\u81EA\u5DF1\u628A\u56FE\u8F6C\u6210\u5360\u4F4D\u6587\u672C\u3002",busy:e.isPending("images"),control:(0,i.jsx)(Yn,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:m=>{e.update({images:{...e.value.images??Le.images,mode:m}})}})}),(0,i.jsx)(he,{title:"\u5217\u51FA\u5185\u90E8\u6A21\u578B",sub:!0,description:"\u4E0A\u6E38 visible:false \u7684\u9ED8\u8BA4 / \u5185\u90E8\u6A21\u578B\u4E5F\u663E\u793A\u51FA\u6765\u3002",control:(0,i.jsx)(we,{checked:e.value.catalog?.includeHidden!==!1,onChange:m=>{e.setField("catalog",{...e.value.catalog??Le.catalog,includeHidden:m})}})}),(0,i.jsx)(he,{title:"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",sub:!0,description:"\u4E0A\u6E38 model_catalog \u76EE\u524D\u628A\u6A21\u578B\u4E0A\u4E0B\u6587\u7EDF\u4E00\u62A5\u6210 512K\u3002\u53EF\u5728\u8FD9\u91CC\u6279\u91CF\u8BBE\u4E3A 1M\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u5355\u72EC\u6539\u3002",controlWidth:"compact",control:(0,i.jsxs)(je,{"aria-label":"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",value:String(p.contextWindowOverride||0),onChange:m=>{let x=Number(m.target.value);_(x)},children:[(0,i.jsx)("option",{value:"0",children:"\u8DDF\u968F\u4E0A\u6E38"}),(0,i.jsx)("option",{value:"524288",children:"512K"}),(0,i.jsx)("option",{value:"1048576",children:"1M\uFF081024K\uFF09"}),(0,i.jsx)("option",{value:"1000000",children:"1M\uFF08100\u4E07\uFF09"})]})}),(0,i.jsx)(he,{title:"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",sub:!0,description:"\u8BBE\u7F6E\u6240\u6709\u6A21\u578B\u9ED8\u8BA4\u7684\u601D\u8003\u6863\u4F4D\uFF08\u4F1A\u4F5C\u4E3A\u9ED8\u8BA4\u9009\u9879\u540C\u6B65\u7ED9 DSH \u6A21\u578B\u9009\u62E9\u5668\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u8986\u76D6\uFF09\u3002",control:(0,i.jsxs)(je,{"aria-label":"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",value:p.globalEffort||"",onChange:m=>C({globalEffort:m.target.value}),children:[(0,i.jsx)("option",{value:"",children:"\u8DDF\u968F\u4E0A\u6E38\u9ED8\u8BA4"}),(0,i.jsx)("option",{value:"none",children:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\u63A8\u7406\uFF09"}),(0,i.jsx)("option",{value:"minimal",children:"\u6781\u7B80 Minimal"}),(0,i.jsx)("option",{value:"low",children:"\u4F4E Low"}),(0,i.jsx)("option",{value:"medium",children:"\u4E2D Medium"}),(0,i.jsx)("option",{value:"high",children:"\u9AD8 High"}),(0,i.jsx)("option",{value:"xhigh",children:"\u6700\u9AD8 Max"})]})})]}),(0,i.jsx)(Ft,{models:h.map(m=>({id:m.id,name:m.name||m.id,group:"\u5C0F\u6D63\u718A",description:m.description&&m.description!==m.name?m.description:void 0,tags:[...m.supportsImages?[{label:"\u56FE\u7247",tone:"ok"}]:[],...m.visible===!1?[{label:"\u5185\u90E8",tone:"warn"}]:[]],meta:`ID: ${m.id} \xB7 \u4E0A\u6E38\u4E0A\u4E0B\u6587 ${Di(m.upstreamContextWindow)}`})),enabledIds:h.filter(m=>!k(m.id)).map(m=>m.id),onToggle:(m,x)=>{let w=new Set(p.disabledModels);x?w.delete(m):w.add(m),C({disabledModels:[...w]})},onBatchToggle:(m,x)=>{let w=new Set(p.disabledModels);for(let O of m)x?w.delete(O):w.add(O);C({disabledModels:[...w]})},search:o,onSearchChange:s,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u540D\u79F0 / ID\u2026",collapsibleGroups:!1,showEnabledFilter:!0,enabledOnlyLabel:"\u53EA\u770B\u5DF2\u542F\u7528",enableAllLabel:"\u5168\u90E8\u542F\u7528",disableAllLabel:"\u5168\u90E8\u505C\u7528",clearLabel:"\u6E05\u9664",loading:r&&h.length===0,refreshing:r,emptyState:(0,i.jsx)(yn,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u5148\u767B\u5F55\u8D26\u53F7\uFF0C\u518D\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"}),renderActions:m=>{let x=P.get(m.id);if(!x)return null;let w=y(x),O=Array.isArray(x.efforts)?x.efforts:[],$=(p.modelEfforts?.[x.id]??"")||x.defaultEffort||"";return(0,i.jsxs)(i.Fragment,{children:[O.length>0?(0,i.jsx)(je,{className:"rc-model-select","aria-label":`${x.id} \u63A8\u7406\u5F3A\u5EA6`,title:"\u63A8\u7406\u5F3A\u5EA6\uFF08\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D\uFF09",value:$,onChange:V=>{let W={...p.modelEfforts,[x.id]:V.target.value};C({modelEfforts:W})},children:O.map(V=>(0,i.jsx)("option",{value:V,children:So[V]??V},V))}):null,(0,i.jsxs)(je,{className:"rc-model-select rc-model-select--ctx","aria-label":`${x.id} \u4E0A\u4E0B\u6587\u4E0A\u9650`,title:"\u4E0A\u4E0B\u6587\u4E0A\u9650\uFF08token\uFF09",value:String(w),onChange:V=>{let W={...p.modelContextWindows,[x.id]:Number(V.target.value)};C({modelContextWindows:W})},children:[(0,i.jsx)("option",{value:"262144",children:"256K"}),(0,i.jsx)("option",{value:"512000",children:"512K"}),(0,i.jsx)("option",{value:"524288",children:"512K(\u4E8C\u8FDB\u5236)"}),(0,i.jsx)("option",{value:"1000000",children:"1M(\u767E\u4E07)"}),(0,i.jsx)("option",{value:"1048576",children:"1M(1024K)"}),[262144,512e3,524288,1e6,1048576].includes(w)?null:(0,i.jsx)("option",{value:String(w),children:Di(w)})]})]})}}),(0,i.jsxs)(J,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsx)(Z,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u6BCF\u884C\u5F00\u5173\u5207\u6362\u542F\u7528\u72B6\u6001\uFF1B\u53F3\u4FA7\u4E0B\u62C9\u6846\u4ECE\u5DE6\u5230\u53F3\u4F9D\u6B21\u4E3A\u300C\u63A8\u7406\u5F3A\u5EA6\u300D\u548C\u300C\u4E0A\u4E0B\u6587\u4E0A\u9650\u300D\u3002\u6539\u5B8C\u70B9\u4E0B\u65B9\u4FDD\u5B58\u4E00\u6B21\u6027\u751F\u6548\u3002"}),(0,i.jsx)(I,{size:"sm",variant:"primary",disabled:!v,loading:f,onClick:()=>{T()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]})}function be({title:e,description:n,value:t,onCommit:r,min:a,max:o,step:s,busy:l}){let[d,f]=(0,S.useState)(String(t??""));return(0,S.useEffect)(()=>{f(String(t??""))},[t]),(0,i.jsx)(he,{title:e,sub:!0,description:n,busy:l,controlWidth:"compact",control:(0,i.jsx)(Pe,{type:"number",value:d,min:a,max:o,step:s,onChange:c=>f(c.target.value),onBlur:()=>{let c=Number(d);if(!Number.isFinite(c)||c<(a??-1/0)||c>(o??1/0)){f(String(t??""));return}r(Math.round(c))},onKeyDown:c=>{c.key==="Enter"&&c.currentTarget.blur()}})})}function _e(e,n){return{...Le[n]??{},...e.value[n]??{}}}function No({settings:e}){let n=qn({value:e.value.baseUrl??Le.baseUrl,trim:!0,onCommit:p=>{e.setField("baseUrl",p)}}),t=qn({value:e.value.proxy?.url??"",trim:!0,onCommit:p=>{e.update({proxy:{url:p}})}}),r=_e(e,"generation"),a=_e(e,"images"),o=_e(e,"reasoning"),s=_e(e,"retry"),l=_e(e,"pacing"),d=_e(e,"timeouts"),f=_e(e,"catalog"),c=_e(e,"panel"),h=_e(e,"debug"),g=_e(e,"accounts"),b=_e(e,"login");return(0,i.jsxs)(se,{gap:"0.9rem",children:[(0,i.jsxs)(Me,{title:"\u8D26\u53F7\u4E0E\u767B\u5F55",children:[(0,i.jsx)(he,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",sub:!0,description:"\u591A\u4E2A\u8D26\u53F7\u65F6\u6309\u54EA\u79CD\u987A\u5E8F\u6311\u53F7\u53D1\u8BF7\u6C42\u3002",control:(0,i.jsxs)(je,{value:g.autoSelect??"rule",onChange:p=>{e.setField("accounts",{...g,autoSelect:p.target.value})},children:[(0,i.jsx)("option",{value:"rule",children:"\u89C4\u5219\u4F18\u5148\uFF08\u53EF\u7528/\u4E34\u671F/\u79EF\u5206/\u51ED\u636E\uFF09"}),(0,i.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,i.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,i.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,i.jsx)(he,{title:"\u81EA\u52A8\u5207\u684C\u9762\u5BA2\u6237\u7AEF\u8D26\u53F7\u6253\u5361",sub:!0,description:"\u793E\u533A\u6253\u5361\u65F6\u82E5\u684C\u9762\u767B\u5F55\u7684\u662F\u522B\u7684\u8D26\u53F7\uFF0C\u81EA\u52A8\u4E34\u65F6\u5207\u6362\u5E76\u5728\u5B8C\u6210\u540E\u6062\u590D\uFF1B\u5173\u95ED\u5219\u53EA\u7ED9\u5F53\u524D\u684C\u9762\u8D26\u53F7\u6253\u5361\u3002",control:(0,i.jsx)(we,{checked:g.autoDesktopSwitchCheckin!==!1,onChange:p=>{e.setField("accounts",{...g,autoDesktopSwitchCheckin:p})}})}),(0,i.jsx)(he,{title:"\u81EA\u52A8\u5C1D\u8BD5\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230",sub:!0,description:"\u5B9A\u65F6\u68C0\u67E5\u672A\u9886\u79EF\u5206\u7684\u8D26\u53F7\uFF0C\u5728\u684C\u9762\u5BA2\u6237\u7AEF\u70B9\u300C\u9886\u53D6\u79EF\u5206\u300D\u5F39\u7A97\u5E76\u81EA\u52A8\u62D6\u6ED1\u5757\uFF08\u624B\u52A8\u6267\u884C\u8D70\u6279\u91CF\u6309\u94AE\uFF0C\u6B64\u5F00\u5173\u7BA1\u5B9A\u65F6\u8F6E\uFF09\u3002",control:(0,i.jsx)(we,{checked:g.autoDailyCheckin!==!1,onChange:p=>{e.setField("accounts",{...g,autoDailyCheckin:p})}})}),(0,i.jsx)(be,{title:"\u4EE4\u724C\u5230\u671F\u524D\u5237\u65B0\uFF08\u5206\u949F\uFF09",description:"\u4EC5\u5BF9\u5E26 refresh_token\uFF08\u53EF\u6301\u4E45\u4FDD\u6D3B\uFF09\u7684\u8D26\u53F7\u751F\u6548\uFF1B\u4EC5 30 \u5929 IAM/\u626B\u7801\u4EE4\u724C\u5230\u671F\u4ECD\u9700\u91CD\u65B0\u767B\u5F55",value:g.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:p=>{e.setField("accounts",{...g,refreshBeforeExpiryMinutes:p})}}),(0,i.jsx)(be,{title:"\u4FDD\u6D3B\u95F4\u9694\uFF08\u5206\u949F\uFF09",description:"\u7EAF\u63A5\u53E3\u5237\u4EE4\u724C + \u8BBE\u5907\u5FC3\u8DF3 + \u9A8C\u6D3B\uFF0C\u7EDD\u4E0D\u6253\u5F00\u5BA2\u6237\u7AEF\u6216\u53D1\u6D88\u606F\uFF1B0 = \u5173\u95ED\u5468\u671F\u4EFB\u52A1",value:g.keepAliveMinutes,min:0,max:1440,onCommit:p=>{e.setField("accounts",{...g,keepAliveMinutes:p})}}),(0,i.jsx)(he,{title:"\u767B\u5F55\u540E\u81EA\u52A8\u9886\u684C\u9762\u7AEF\u79EF\u5206",sub:!0,description:"\u5B98\u65B9\u5E42\u7B49\u63A5\u53E3\uFF0C\u9996\u6B21\u767B\u5F55\u901A\u5E38 +3000\u3002",control:(0,i.jsx)(we,{checked:g.grantDesktopPoints!==!1,onChange:p=>{e.setField("accounts",{...g,grantDesktopPoints:p})}})}),(0,i.jsx)(be,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",description:"\u672C\u673A\u56DE\u73AF\u7AEF\u53E3\uFF1B\u88AB\u5360\u7528\u65F6\u81EA\u52A8\u6362\u968F\u673A\u7AEF\u53E3",value:b.callbackPort,min:0,max:65535,onCommit:p=>{e.setField("login",{...b,callbackPort:p})}})]}),(0,i.jsxs)(Me,{title:"\u8FDE\u63A5",children:[(0,i.jsx)(he,{title:"\u5B98\u65B9\u7AD9\u70B9",sub:!0,description:"\u9ED8\u8BA4 https://xiaohuanxiong.com\uFF0C\u4E00\u822C\u4E0D\u7528\u6539",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,i.jsx)(Pe,{...n.inputProps,spellCheck:!1})}),(0,i.jsx)(he,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"http:// \u6216 socks5://\uFF0C\u7559\u7A7A\u76F4\u8FDE",controlWidth:"wide",control:(0,i.jsx)(Pe,{...t.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})})]}),(0,i.jsxs)(Me,{title:"\u751F\u6210\u53C2\u6570",children:[(0,i.jsx)(be,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",value:r.contextWindow,min:1e3,max:4e6,step:1e3,onCommit:p=>{e.setField("generation",{...r,contextWindow:p})}}),(0,i.jsx)(be,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",value:r.maxOutputTokens,min:0,max:1e6,step:512,onCommit:p=>{e.setField("generation",{...r,maxOutputTokens:p})}}),(0,i.jsx)(he,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,i.jsxs)(je,{value:r.defaultEffort??"",onChange:p=>{e.setField("generation",{...r,defaultEffort:p.target.value})},children:[(0,i.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,i.jsx)("option",{value:"low",children:"\u8F7B"}),(0,i.jsx)("option",{value:"medium",children:"\u4E2D"}),(0,i.jsx)("option",{value:"high",children:"\u9AD8"})]})}),(0,i.jsx)(he,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,i.jsx)(we,{checked:o.enabled!==!1,onChange:p=>{e.setField("reasoning",{...o,enabled:p})}})})]}),(0,i.jsxs)(Me,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,i.jsx)(be,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:a.maxImages,min:0,max:32,onCommit:p=>{e.setField("images",{...a,maxImages:p})}}),(0,i.jsx)(be,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:a.maxPerImageBytes,min:1024,max:67108864,onCommit:p=>{e.setField("images",{...a,maxPerImageBytes:p})}}),(0,i.jsx)(be,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:a.maxTotalBytes,min:1024,max:268435456,onCommit:p=>{e.setField("images",{...a,maxTotalBytes:p})}})]}),(0,i.jsxs)(Me,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,i.jsx)(be,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:s.maxAttempts,min:0,max:8,onCommit:p=>{e.setField("retry",{...s,maxAttempts:p})}}),(0,i.jsx)(be,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:s.baseMs,min:0,max:6e4,onCommit:p=>{e.setField("retry",{...s,baseMs:p})}}),(0,i.jsx)(be,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED",value:l.minIntervalMs,min:0,max:6e5,onCommit:p=>{e.setField("pacing",{...l,minIntervalMs:p,enabled:p>0})}})]}),(0,i.jsxs)(Me,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,i.jsx)(be,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:d.headerMs,min:1e3,max:6e5,onCommit:p=>{e.setField("timeouts",{...d,headerMs:p})}}),(0,i.jsx)(be,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:d.idleMs,min:1e3,max:18e5,onCommit:p=>{e.setField("timeouts",{...d,idleMs:p})}}),(0,i.jsx)(be,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:d.totalMs,min:1e3,max:72e5,onCommit:p=>{e.setField("timeouts",{...d,totalMs:p})}}),(0,i.jsx)(be,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:f.ttlMs,min:0,max:864e5,onCommit:p=>{e.setField("catalog",{...f,ttlMs:p})}})]}),(0,i.jsxs)(Me,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,i.jsx)(he,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,control:(0,i.jsx)(we,{checked:c.showQuotaPill!==!1,onChange:p=>{e.setField("panel",{...c,showQuotaPill:p})}})}),(0,i.jsx)(be,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:c.quotaRefreshMinutes,min:0,max:1440,onCommit:p=>{e.setField("panel",{...c,quotaRefreshMinutes:p})}}),(0,i.jsx)(be,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:c.lowPointsThreshold,min:0,max:1e6,onCommit:p=>{e.setField("panel",{...c,lowPointsThreshold:p})}}),(0,i.jsx)(he,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,control:(0,i.jsx)(we,{checked:h.logRequests===!0,onChange:p=>{e.setField("debug",{...h,logRequests:p})}})})]})]})}function To(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,[r,a]=(0,S.useState)(null),o=(0,S.useCallback)(async()=>{try{let E=await H("/config");E?.value&&typeof E.value=="object"&&a(E.value)}catch{}},[]);(0,S.useEffect)(()=>{o()},[o]);let s=(0,S.useMemo)(()=>({...Le,...n?.state.value??{},...r??{},catalog:{...Le.catalog,...n?.state.value?.catalog??{},...r?.catalog??{}}}),[n?.state.value,r]),l=Pt({source:s,revision:r?JSON.stringify(r.catalog??{}):n?.state.revision,onCommit:async E=>{try{let M=await H("/config",{method:"POST",body:{patch:E}});return M?.ok===!1?!1:(M?.value&&typeof M.value=="object"&&a(M.value),!0)}catch(M){if(n)return Gt(n,E);throw M}}}),{state:d,error:f,loading:c,reload:h}=ji(),[g,b]=(0,S.useState)({}),[p,v]=(0,S.useState)(null),[C,k]=(0,S.useState)("accounts"),[y,T]=(0,S.useState)({}),[_,P]=(0,S.useState)(!1),m=(0,S.useCallback)((E,M,Q)=>{b(K=>({...K,[E]:M,...Q||{}}))},[]),x=(0,S.useCallback)(async()=>{P(!0);try{let E=await H("/checkin/overview?activityCode=2026-winter"),M={};for(let Q of E.accounts||[])M[Q.id]=Q;T(M)}catch{}finally{P(!1)}},[]);(0,S.useEffect)(()=>{d&&x()},[!!d,x]);let w=(0,S.useCallback)(async(E,M)=>{if(M==="__noop")return null;let Q=M==="enable"||M==="disable"?"toggle":M;m(`${E.id}:${Q}`,!0),v(null);try{if(M==="select")return await H("/pool",{method:"POST",body:{selectedId:E.id,enabled:!1}}),v({kind:"ok",text:`\u5DF2\u56FA\u5B9A\u4F7F\u7528\u300C${Ce(E)}\u300D`}),await h(),null;let K=await H(`/account/${encodeURIComponent(E.id)}`,{method:"POST",body:{action:M}});return v(M==="remove"?{kind:"ok",text:`\u5DF2\u5220\u9664\u8D26\u53F7 ${Ce(E)}`}:M==="test"?{kind:K.ok?"ok":"warn",text:`${Ce(E)} \u6D4B\u8BD5\uFF1A${K.probe?.outcome==="ok"?`\u53EF\u7528\uFF08${K.probe.latencyMs??0}ms\uFF09`:K.probe?.message||K.message||"\u672A\u901A\u8FC7"}`}:{kind:"ok",text:`${Ce(E)} \u64CD\u4F5C\u5B8C\u6210`}),await h({force:!0}),K}catch(K){return v({kind:"error",text:`${Ce(E)} \u64CD\u4F5C\u5931\u8D25\uFF1A${oe(K)}`}),null}finally{m(`${E.id}:${Q}`,!1)}},[h,m]),O=(0,S.useRef)(!1),D=(0,S.useCallback)(async(E,M,Q="checkin")=>{if(!Array.isArray(E)||E.length===0)return;let K=Q==="test"?"__batchTest":"__batchCheckin";if(!O.current){O.current=!0,m(K,!0,{...Q!=="test"&&E.length===1?{__rowCheckinId:E[0]}:{},__progressText:`\u6B63\u5728\u5904\u7406 ${E.length} \u4E2A\u8D26\u53F7\uFF08${E.map(L=>{let A=d?.accounts?.find(z=>z.id===L);return A?Ce(A):L}).join("\u3001")}\uFF09\u2026`}),v(null);try{if(Q==="test"){let L=[];for(let A of E){let z=d?.accounts?.find(de=>de.id===A),j=await H(`/account/${encodeURIComponent(A)}`,{method:"POST",body:{action:"test"}});L.push(`${z?Ce(z):A}\uFF1A${j.probe?.outcome==="ok"?"\u53EF\u7528":j.probe?.message||"\u5931\u8D25"}`)}v({kind:"ok",text:L.join(`
    `)})}else{if(E.length>1&&typeof globalThis.confirm=="function"&&!globalThis.confirm(`\u5373\u5C06\u4E3A ${E.length} \u4E2A\u52FE\u9009\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u793E\u533A\u6253\u5361\u3002
    
    \u6253\u5361\u671F\u95F4\u63D2\u4EF6\u4F1A\u81EA\u52A8\u628A\u684C\u9762\u5BA2\u6237\u7AEF\u4E34\u65F6\u5207\u5230\u5BF9\u5E94\u8D26\u53F7\uFF08\u6BCF\u4E2A\u7EA6 1~2 \u5206\u949F\uFF09\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u6062\u590D\u4F60\u539F\u6765\u7684\u684C\u9762\u8D26\u53F7\u3002\u73B0\u5728\u5F00\u59CB\u5417\uFF1F`)){O.current=!1,m(K,!1,{__progressText:""});return}m(K,!0,{...E.length===1?{__rowCheckinId:E[0]}:{},__progressText:`\u6B63\u5728\u5BF9 ${E.length} \u4E2A\u52FE\u9009\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u7B7E\u5230/\u6253\u5361\uFF08\u6BCF\u4E2A\u8D26\u53F7\u7EA6\u9700 1~3 \u5206\u949F\uFF0C\u671F\u95F4\u684C\u9762\u5BA2\u6237\u7AEF\u4F1A\u77ED\u6682\u5207\u6362\u767B\u5F55\u8D26\u53F7\uFF09\u2026`});let L=await H("/checkin/desktop-auto",{method:"POST",body:{accountIds:E,includeDaily:!0,force:!0}}),A=(L.results??[]).map(z=>{let j=[];return z.community&&j.push(z.community.ok?z.community.already?"\u793E\u533A\u5DF2\u6253\u5361":"\u793E\u533A\u6253\u5361\u6210\u529F":`\u793E\u533A\u672A\u6210\u529F\uFF1A${z.community.message}`),z.daily&&j.push(z.daily.status==="claimed"?"\u79EF\u5206\u5DF2\u9886":z.daily.message),`${z.label}\uFF1A${j.join("\uFF1B")}`});v({kind:L.ok?"ok":"warn",text:A.length?A.join(`
    `):L.reason||"\u6CA1\u6709\u9700\u8981\u6267\u884C\u7684\u8D26\u53F7"})}await h({force:!0}),await x()}catch(L){v({kind:"error",text:`\u6279\u91CF\u64CD\u4F5C\u5931\u8D25\uFF1A${oe(L)}`})}finally{O.current=!1,m(K,!1,{__progressText:"",__rowCheckinId:""})}}},[h,x,m,d]),$=(0,S.useCallback)(async(E,M)=>{try{await H(`/account/${encodeURIComponent(E.id)}`,{method:"POST",body:{action:M?"in-pool":"out-pool"}}),await h()}catch(Q){v({kind:"error",text:`\u66F4\u65B0\u53C2\u4E0E\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${oe(Q)}`})}},[h]),V=(0,S.useCallback)(async E=>{try{await H("/pool",{method:"POST",body:E}),await h()}catch(M){v({kind:"error",text:`\u5207\u6362\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${oe(M)}`})}},[h]),W=(0,S.useCallback)(async()=>{m("__keepalive",!0);try{let E=await H("/keepalive/run",{method:"POST"});v({kind:E.failed>0?"warn":"ok",text:`\u4FDD\u6D3B\u5B8C\u6210\uFF1A\u6210\u529F ${E.ok}/${E.total}${E.failed>0?`\uFF0C\u5931\u8D25 ${E.failed}`:""}`}),await h()}catch(E){v({kind:"error",text:`\u4FDD\u6D3B\u5931\u8D25\uFF1A${oe(E)}`})}finally{m("__keepalive",!1)}},[h,m]);return(0,i.jsxs)(qt,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u76F4\u8FDE\u5C0F\u6D63\u718A\u5B98\u65B9\u63A5\u53E3\uFF1B\u8D26\u53F7\u3001\u7B7E\u5230\u4E0E\u6253\u5361\u5747\u6309\u624B\u673A\u53F7/\u5907\u6CE8\u9010\u8D26\u53F7\u7BA1\u7406",readOnly:t,className:"rc-wrap",children:[(0,i.jsx)(mo,{}),p?(0,i.jsx)("div",{style:{marginBottom:"0.6rem"},children:(0,i.jsx)(Ae,{kind:p.kind,title:(0,i.jsx)("span",{style:{whiteSpace:"pre-line"},children:p.text}),dismissible:!0,onDismiss:()=>v(null)})}):null,(0,i.jsx)(Ut,{value:C,onChange:k,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:d?.accounts?.length?`\u8D26\u53F7 (${d.accounts.length})`:"\u8D26\u53F7",content:(0,i.jsx)(wo,{settings:l,state:d,error:f,loading:c,reload:h,busyMap:g,onAccountAction:w,onBatchRun:D,onTogglePool:$,onPool:V,onKeepAlive:W,notice:p,setNotice:v,setBusyMap:b,overviewMap:y,onRefreshOverview:x,overviewLoading:_})},{id:"checkin",label:"\u7B7E\u5230\u6253\u5361",content:(0,i.jsx)(yo,{state:d,reload:h,settings:l,setNotice:v})},{id:"models",label:d?.models?.length?`\u6A21\u578B (${d.models.length})`:"\u6A21\u578B",content:(0,i.jsx)(Co,{settings:l,state:d,reload:h,loading:c,setNotice:v})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,i.jsx)(No,{settings:l})}]})]})}function Eo({state:e,loading:n,model:t,onRefresh:r}){let a=e?.accounts??[],o=e?.totals??{points:0,accounts:0,usable:0},s=a.length>0?o.points/a.length:0,l=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,d=(e?.models??[]).find(f=>f.id===t);return(0,i.jsxs)(Kt,{label:e?`${Ge(o.points)} \u5206`:"\u5C0F\u6D63\u718A",title:d?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${d.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:a.length===0?"default":s<l?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,i.jsx)(Vt,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:Ge(o.points),percent:null,subtitle:`${o.usable??0}/${o.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${Qt(e?.lastSyncAt)}`}),(0,i.jsx)(Ti,{}),a.length===0?(0,i.jsx)(Z,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,a.slice(0,8).map(f=>(0,i.jsxs)(Ni,{description:`${f.phone?`${f.phone} \xB7 `:""}${Jt(f).label}`,onClick:()=>{(async()=>{try{await H("/pool",{method:"POST",body:{selectedId:f.id,enabled:!1}}),await r()}catch{}})()},children:[(f.remark?`${f.remark} \xB7 `:"")+(f.name||f.phone||f.uid),"\uFF1A",Ge(f.quota?.balance)]},f.id))]})}var _o=()=>null;function Io(e){let t=(typeof e.useProjection=="function"?e.useProjection:_o)("modelSelection"),r=t?.next??t?.lastUsed??null,a=r?.provider==="raccoon",{state:o,loading:s,reload:l}=ji({auto:a});return!a||o&&o.quotaPill===!1?null:(0,i.jsx)(Eo,{model:r.model,state:o,loading:s,onRefresh:()=>{l({force:!0})}})}var Mo=nn,Ro=["slots","locale"];function Po(e){let n=[];try{n.push(Ht(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:nn,rowKey:`${nn}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},To))}catch(t){console.error(`[${nn}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(Wt(e,{id:`${nn}-quota`,order:26},Io))}catch(t){console.error(`[${nn}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${nn}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
