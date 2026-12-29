// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Vi=Object.create;var Sn=Object.defineProperty;var Ki=Object.getOwnPropertyDescriptor;var Gi=Object.getOwnPropertyNames;var Hi=Object.getPrototypeOf,Wi=Object.prototype.hasOwnProperty;var re=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Yi=(e,n)=>{for(var t in n)Sn(e,t,{get:n[t],enumerable:!0})},Xt=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of Gi(n))!Wi.call(e,i)&&i!==t&&Sn(e,i,{get:()=>n[i],enumerable:!(r=Ki(n,i))||r.enumerable});return e};var Zt=(e,n,t)=>(t=e!=null?Vi(Hi(e)):{},Xt(n||!e||!e.__esModule?Sn(t,"default",{value:e,enumerable:!0}):t,e)),Qi=e=>Xt(Sn({},"__esModule",{value:!0}),e);var nr=re((Po,er)=>{er.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var De=re(He=>{var et,Ji=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];He.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};He.getSymbolTotalCodewords=function(n){return Ji[n]};He.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n};He.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');et=n};He.isKanjiModeEnabled=function(){return typeof et<"u"};He.toSJIS=function(n){return et(n)}});var Cn=re(Ne=>{Ne.L={bit:1};Ne.M={bit:0};Ne.Q={bit:3};Ne.H={bit:2};function Xi(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return Ne.L;case"m":case"medium":return Ne.M;case"q":case"quartile":return Ne.Q;case"h":case"high":return Ne.H;default:throw new Error("Unknown EC Level: "+e)}}Ne.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4};Ne.from=function(n,t){if(Ne.isValid(n))return n;try{return Xi(n)}catch{return t}}});var ir=re((zo,rr)=>{function tr(){this.buffer=[],this.length=0}tr.prototype={get:function(e){let n=Math.floor(e/8);return(this.buffer[n]>>>7-e%8&1)===1},put:function(e,n){for(let t=0;t<n;t++)this.putBit((e>>>n-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){let n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),e&&(this.buffer[n]|=128>>>this.length%8),this.length++}};rr.exports=tr});var or=re((Do,ar)=>{function un(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}un.prototype.set=function(e,n,t,r){let i=e*this.size+n;this.data[i]=t,r&&(this.reservedBit[i]=!0)};un.prototype.get=function(e,n){return this.data[e*this.size+n]};un.prototype.xor=function(e,n,t){this.data[e*this.size+n]^=t};un.prototype.isReserved=function(e,n){return this.reservedBit[e*this.size+n]};ar.exports=un});var sr=re(Nn=>{var Zi=De().getSymbolSize;Nn.getRowColCoords=function(n){if(n===1)return[];let t=Math.floor(n/7)+2,r=Zi(n),i=r===145?26:Math.ceil((r-13)/(2*t-2))*2,o=[r-7];for(let s=1;s<t-1;s++)o[s]=o[s-1]-i;return o.push(6),o.reverse()};Nn.getPositions=function(n){let t=[],r=Nn.getRowColCoords(n),i=r.length;for(let o=0;o<i;o++)for(let s=0;s<i;s++)o===0&&s===0||o===0&&s===i-1||o===i-1&&s===0||t.push([r[o],r[s]]);return t}});var ur=re(lr=>{var ea=De().getSymbolSize,dr=7;lr.getPositions=function(n){let t=ea(n);return[[0,0],[t-dr,0],[0,t-dr]]}});var cr=re(ie=>{ie.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var We={N1:3,N2:3,N3:40,N4:10};ie.isValid=function(n){return n!=null&&n!==""&&!isNaN(n)&&n>=0&&n<=7};ie.from=function(n){return ie.isValid(n)?parseInt(n,10):void 0};ie.getPenaltyN1=function(n){let t=n.size,r=0,i=0,o=0,s=null,l=null;for(let d=0;d<t;d++){i=o=0,s=l=null;for(let u=0;u<t;u++){let c=n.get(d,u);c===s?i++:(i>=5&&(r+=We.N1+(i-5)),s=c,i=1),c=n.get(u,d),c===l?o++:(o>=5&&(r+=We.N1+(o-5)),l=c,o=1)}i>=5&&(r+=We.N1+(i-5)),o>=5&&(r+=We.N1+(o-5))}return r};ie.getPenaltyN2=function(n){let t=n.size,r=0;for(let i=0;i<t-1;i++)for(let o=0;o<t-1;o++){let s=n.get(i,o)+n.get(i,o+1)+n.get(i+1,o)+n.get(i+1,o+1);(s===4||s===0)&&r++}return r*We.N2};ie.getPenaltyN3=function(n){let t=n.size,r=0,i=0,o=0;for(let s=0;s<t;s++){i=o=0;for(let l=0;l<t;l++)i=i<<1&2047|n.get(s,l),l>=10&&(i===1488||i===93)&&r++,o=o<<1&2047|n.get(l,s),l>=10&&(o===1488||o===93)&&r++}return r*We.N3};ie.getPenaltyN4=function(n){let t=0,r=n.data.length;for(let o=0;o<r;o++)t+=n.data[o];return Math.abs(Math.ceil(t*100/r/5)-10)*We.N4};function na(e,n,t){switch(e){case ie.Patterns.PATTERN000:return(n+t)%2===0;case ie.Patterns.PATTERN001:return n%2===0;case ie.Patterns.PATTERN010:return t%3===0;case ie.Patterns.PATTERN011:return(n+t)%3===0;case ie.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(t/3))%2===0;case ie.Patterns.PATTERN101:return n*t%2+n*t%3===0;case ie.Patterns.PATTERN110:return(n*t%2+n*t%3)%2===0;case ie.Patterns.PATTERN111:return(n*t%3+(n+t)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}ie.applyMask=function(n,t){let r=t.size;for(let i=0;i<r;i++)for(let o=0;o<r;o++)t.isReserved(o,i)||t.xor(o,i,na(n,o,i))};ie.getBestMask=function(n,t){let r=Object.keys(ie.Patterns).length,i=0,o=1/0;for(let s=0;s<r;s++){t(s),ie.applyMask(s,n);let l=ie.getPenaltyN1(n)+ie.getPenaltyN2(n)+ie.getPenaltyN3(n)+ie.getPenaltyN4(n);ie.applyMask(s,n),l<o&&(o=l,i=s)}return i}});var tt=re(nt=>{var $e=Cn(),Tn=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],En=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];nt.getBlocksCount=function(n,t){switch(t){case $e.L:return Tn[(n-1)*4+0];case $e.M:return Tn[(n-1)*4+1];case $e.Q:return Tn[(n-1)*4+2];case $e.H:return Tn[(n-1)*4+3];default:return}};nt.getTotalCodewordsCount=function(n,t){switch(t){case $e.L:return En[(n-1)*4+0];case $e.M:return En[(n-1)*4+1];case $e.Q:return En[(n-1)*4+2];case $e.H:return En[(n-1)*4+3];default:return}}});var pr=re(_n=>{var cn=new Uint8Array(512),In=new Uint8Array(256);(function(){let n=1;for(let t=0;t<255;t++)cn[t]=n,In[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)cn[t]=cn[t-255]})();_n.log=function(n){if(n<1)throw new Error("log("+n+")");return In[n]};_n.exp=function(n){return cn[n]};_n.mul=function(n,t){return n===0||t===0?0:cn[In[n]+In[t]]}});var fr=re(pn=>{var rt=pr();pn.mul=function(n,t){let r=new Uint8Array(n.length+t.length-1);for(let i=0;i<n.length;i++)for(let o=0;o<t.length;o++)r[i+o]^=rt.mul(n[i],t[o]);return r};pn.mod=function(n,t){let r=new Uint8Array(n);for(;r.length-t.length>=0;){let i=r[0];for(let s=0;s<t.length;s++)r[s]^=rt.mul(t[s],i);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r};pn.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let r=0;r<n;r++)t=pn.mul(t,new Uint8Array([1,rt.exp(r)]));return t}});var hr=re((Ko,gr)=>{var mr=fr();function it(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}it.prototype.initialize=function(n){this.degree=n,this.genPoly=mr.generateECPolynomial(this.degree)};it.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(n.length+this.degree);t.set(n);let r=mr.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let o=new Uint8Array(this.degree);return o.set(r,i),o}return r};gr.exports=it});var at=re(vr=>{vr.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40}});var ot=re(Pe=>{var br="[0-9]+",ta="[A-Z $%*+\\-./:]+",fn="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";fn=fn.replace(/u/g,"\\u");var ra="(?:(?![A-Z0-9 $%*+\\-./:]|"+fn+`)(?:.|[\r
    ]))+`;Pe.KANJI=new RegExp(fn,"g");Pe.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Pe.BYTE=new RegExp(ra,"g");Pe.NUMERIC=new RegExp(br,"g");Pe.ALPHANUMERIC=new RegExp(ta,"g");var ia=new RegExp("^"+fn+"$"),aa=new RegExp("^"+br+"$"),oa=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Pe.testKanji=function(n){return ia.test(n)};Pe.testNumeric=function(n){return aa.test(n)};Pe.testAlphanumeric=function(n){return oa.test(n)}});var qe=re(pe=>{var sa=at(),st=ot();pe.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};pe.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};pe.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};pe.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};pe.MIXED={bit:-1};pe.getCharCountIndicator=function(n,t){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!sa.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?n.ccBits[0]:t<27?n.ccBits[1]:n.ccBits[2]};pe.getBestModeForData=function(n){return st.testNumeric(n)?pe.NUMERIC:st.testAlphanumeric(n)?pe.ALPHANUMERIC:st.testKanji(n)?pe.KANJI:pe.BYTE};pe.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")};pe.isValid=function(n){return n&&n.bit&&n.ccBits};function da(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return pe.NUMERIC;case"alphanumeric":return pe.ALPHANUMERIC;case"kanji":return pe.KANJI;case"byte":return pe.BYTE;default:throw new Error("Unknown mode: "+e)}}pe.from=function(n,t){if(pe.isValid(n))return n;try{return da(n)}catch{return t}}});var Sr=re(Ye=>{var Mn=De(),la=tt(),xr=Cn(),Ue=qe(),dt=at(),yr=7973,wr=Mn.getBCHDigit(yr);function ua(e,n,t){for(let r=1;r<=40;r++)if(n<=Ye.getCapacity(r,t,e))return r}function kr(e,n){return Ue.getCharCountIndicator(e,n)+4}function ca(e,n){let t=0;return e.forEach(function(r){let i=kr(r.mode,n);t+=i+r.getBitsLength()}),t}function pa(e,n){for(let t=1;t<=40;t++)if(ca(e,t)<=Ye.getCapacity(t,n,Ue.MIXED))return t}Ye.from=function(n,t){return dt.isValid(n)?parseInt(n,10):t};Ye.getCapacity=function(n,t,r){if(!dt.isValid(n))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=Ue.BYTE);let i=Mn.getSymbolTotalCodewords(n),o=la.getTotalCodewordsCount(n,t),s=(i-o)*8;if(r===Ue.MIXED)return s;let l=s-kr(r,n);switch(r){case Ue.NUMERIC:return Math.floor(l/10*3);case Ue.ALPHANUMERIC:return Math.floor(l/11*2);case Ue.KANJI:return Math.floor(l/13);case Ue.BYTE:default:return Math.floor(l/8)}};Ye.getBestVersionForData=function(n,t){let r,i=xr.from(t,xr.M);if(Array.isArray(n)){if(n.length>1)return pa(n,i);if(n.length===0)return 1;r=n[0]}else r=n;return ua(r.mode,r.getLength(),i)};Ye.getEncodedBits=function(n){if(!dt.isValid(n)||n<7)throw new Error("Invalid QR Code version");let t=n<<12;for(;Mn.getBCHDigit(t)-wr>=0;)t^=yr<<Mn.getBCHDigit(t)-wr;return n<<12|t}});var Er=re(Tr=>{var lt=De(),Nr=1335,fa=21522,Cr=lt.getBCHDigit(Nr);Tr.getEncodedBits=function(n,t){let r=n.bit<<3|t,i=r<<10;for(;lt.getBCHDigit(i)-Cr>=0;)i^=Nr<<lt.getBCHDigit(i)-Cr;return(r<<10|i)^fa}});var _r=re((Jo,Ir)=>{var ma=qe();function rn(e){this.mode=ma.NUMERIC,this.data=e.toString()}rn.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};rn.prototype.getLength=function(){return this.data.length};rn.prototype.getBitsLength=function(){return rn.getBitsLength(this.data.length)};rn.prototype.write=function(n){let t,r,i;for(t=0;t+3<=this.data.length;t+=3)r=this.data.substr(t,3),i=parseInt(r,10),n.put(i,10);let o=this.data.length-t;o>0&&(r=this.data.substr(t),i=parseInt(r,10),n.put(i,o*3+1))};Ir.exports=rn});var Rr=re((Xo,Mr)=>{var ga=qe(),ut=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function an(e){this.mode=ga.ALPHANUMERIC,this.data=e}an.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};an.prototype.getLength=function(){return this.data.length};an.prototype.getBitsLength=function(){return an.getBitsLength(this.data.length)};an.prototype.write=function(n){let t;for(t=0;t+2<=this.data.length;t+=2){let r=ut.indexOf(this.data[t])*45;r+=ut.indexOf(this.data[t+1]),n.put(r,11)}this.data.length%2&&n.put(ut.indexOf(this.data[t]),6)};Mr.exports=an});var Or=re((Zo,Ar)=>{var ha=qe();function on(e){this.mode=ha.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}on.getBitsLength=function(n){return n*8};on.prototype.getLength=function(){return this.data.length};on.prototype.getBitsLength=function(){return on.getBitsLength(this.data.length)};on.prototype.write=function(e){for(let n=0,t=this.data.length;n<t;n++)e.put(this.data[n],8)};Ar.exports=on});var Br=re((es,Pr)=>{var va=qe(),ba=De();function sn(e){this.mode=va.KANJI,this.data=e}sn.getBitsLength=function(n){return n*13};sn.prototype.getLength=function(){return this.data.length};sn.prototype.getBitsLength=function(){return sn.getBitsLength(this.data.length)};sn.prototype.write=function(e){let n;for(n=0;n<this.data.length;n++){let t=ba.toSJIS(this.data[n]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
    Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),e.put(t,13)}};Pr.exports=sn});var Lr=re((ns,ct)=>{"use strict";var mn={single_source_shortest_paths:function(e,n,t){var r={},i={};i[n]=0;var o=mn.PriorityQueue.make();o.push(n,0);for(var s,l,d,u,c,g,m,v,p;!o.empty();){s=o.pop(),l=s.value,u=s.cost,c=e[l]||{};for(d in c)c.hasOwnProperty(d)&&(g=c[d],m=u+g,v=i[d],p=typeof i[d]>"u",(p||v>m)&&(i[d]=m,o.push(d,m),r[d]=l))}if(typeof t<"u"&&typeof i[t]>"u"){var h=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(h)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var t=[],r=n,i;r;)t.push(r),i=e[r],r=e[r];return t.reverse(),t},find_path:function(e,n,t){var r=mn.single_source_shortest_paths(e,n,t);return mn.extract_shortest_path_from_predecessor_list(r,t)},PriorityQueue:{make:function(e){var n=mn.PriorityQueue,t={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(t[r]=n[r]);return t.queue=[],t.sorter=e.sorter||n.default_sorter,t},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var t={value:e,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof ct<"u"&&(ct.exports=mn)});var Vr=re(dn=>{var J=qe(),$r=_r(),qr=Rr(),Ur=Or(),Fr=Br(),gn=ot(),Rn=De(),xa=Lr();function zr(e){return unescape(encodeURIComponent(e)).length}function hn(e,n,t){let r=[],i;for(;(i=e.exec(t))!==null;)r.push({data:i[0],index:i.index,mode:n,length:i[0].length});return r}function jr(e){let n=hn(gn.NUMERIC,J.NUMERIC,e),t=hn(gn.ALPHANUMERIC,J.ALPHANUMERIC,e),r,i;return Rn.isKanjiModeEnabled()?(r=hn(gn.BYTE,J.BYTE,e),i=hn(gn.KANJI,J.KANJI,e)):(r=hn(gn.BYTE_KANJI,J.BYTE,e),i=[]),n.concat(t,r,i).sort(function(s,l){return s.index-l.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function pt(e,n){switch(n){case J.NUMERIC:return $r.getBitsLength(e);case J.ALPHANUMERIC:return qr.getBitsLength(e);case J.KANJI:return Fr.getBitsLength(e);case J.BYTE:return Ur.getBitsLength(e)}}function wa(e){return e.reduce(function(n,t){let r=n.length-1>=0?n[n.length-1]:null;return r&&r.mode===t.mode?(n[n.length-1].data+=t.data,n):(n.push(t),n)},[])}function ya(e){let n=[];for(let t=0;t<e.length;t++){let r=e[t];switch(r.mode){case J.NUMERIC:n.push([r,{data:r.data,mode:J.ALPHANUMERIC,length:r.length},{data:r.data,mode:J.BYTE,length:r.length}]);break;case J.ALPHANUMERIC:n.push([r,{data:r.data,mode:J.BYTE,length:r.length}]);break;case J.KANJI:n.push([r,{data:r.data,mode:J.BYTE,length:zr(r.data)}]);break;case J.BYTE:n.push([{data:r.data,mode:J.BYTE,length:zr(r.data)}])}}return n}function ka(e,n){let t={},r={start:{}},i=["start"];for(let o=0;o<e.length;o++){let s=e[o],l=[];for(let d=0;d<s.length;d++){let u=s[d],c=""+o+d;l.push(c),t[c]={node:u,lastCount:0},r[c]={};for(let g=0;g<i.length;g++){let m=i[g];t[m]&&t[m].node.mode===u.mode?(r[m][c]=pt(t[m].lastCount+u.length,u.mode)-pt(t[m].lastCount,u.mode),t[m].lastCount+=u.length):(t[m]&&(t[m].lastCount=u.length),r[m][c]=pt(u.length,u.mode)+4+J.getCharCountIndicator(u.mode,n))}}i=l}for(let o=0;o<i.length;o++)r[i[o]].end=0;return{map:r,table:t}}function Dr(e,n){let t,r=J.getBestModeForData(e);if(t=J.from(n,r),t!==J.BYTE&&t.bit<r.bit)throw new Error('"'+e+'" cannot be encoded with mode '+J.toString(t)+`.
     Suggested mode is: `+J.toString(r));switch(t===J.KANJI&&!Rn.isKanjiModeEnabled()&&(t=J.BYTE),t){case J.NUMERIC:return new $r(e);case J.ALPHANUMERIC:return new qr(e);case J.KANJI:return new Fr(e);case J.BYTE:return new Ur(e)}}dn.fromArray=function(n){return n.reduce(function(t,r){return typeof r=="string"?t.push(Dr(r,null)):r.data&&t.push(Dr(r.data,r.mode)),t},[])};dn.fromString=function(n,t){let r=jr(n,Rn.isKanjiModeEnabled()),i=ya(r),o=ka(i,t),s=xa.find_path(o.map,"start","end"),l=[];for(let d=1;d<s.length-1;d++)l.push(o.table[s[d]].node);return dn.fromArray(wa(l))};dn.rawSplit=function(n){return dn.fromArray(jr(n,Rn.isKanjiModeEnabled()))}});var Gr=re(Kr=>{var On=De(),ft=Cn(),Sa=ir(),Ca=or(),Na=sr(),Ta=ur(),ht=cr(),vt=tt(),Ea=hr(),An=Sr(),Ia=Er(),_a=qe(),mt=Vr();function Ma(e,n){let t=e.size,r=Ta.getPositions(n);for(let i=0;i<r.length;i++){let o=r[i][0],s=r[i][1];for(let l=-1;l<=7;l++)if(!(o+l<=-1||t<=o+l))for(let d=-1;d<=7;d++)s+d<=-1||t<=s+d||(l>=0&&l<=6&&(d===0||d===6)||d>=0&&d<=6&&(l===0||l===6)||l>=2&&l<=4&&d>=2&&d<=4?e.set(o+l,s+d,!0,!0):e.set(o+l,s+d,!1,!0))}}function Ra(e){let n=e.size;for(let t=8;t<n-8;t++){let r=t%2===0;e.set(t,6,r,!0),e.set(6,t,r,!0)}}function Aa(e,n){let t=Na.getPositions(n);for(let r=0;r<t.length;r++){let i=t[r][0],o=t[r][1];for(let s=-2;s<=2;s++)for(let l=-2;l<=2;l++)s===-2||s===2||l===-2||l===2||s===0&&l===0?e.set(i+s,o+l,!0,!0):e.set(i+s,o+l,!1,!0)}}function Oa(e,n){let t=e.size,r=An.getEncodedBits(n),i,o,s;for(let l=0;l<18;l++)i=Math.floor(l/3),o=l%3+t-8-3,s=(r>>l&1)===1,e.set(i,o,s,!0),e.set(o,i,s,!0)}function gt(e,n,t){let r=e.size,i=Ia.getEncodedBits(n,t),o,s;for(o=0;o<15;o++)s=(i>>o&1)===1,o<6?e.set(o,8,s,!0):o<8?e.set(o+1,8,s,!0):e.set(r-15+o,8,s,!0),o<8?e.set(8,r-o-1,s,!0):o<9?e.set(8,15-o-1+1,s,!0):e.set(8,15-o-1,s,!0);e.set(r-8,8,1,!0)}function Pa(e,n){let t=e.size,r=-1,i=t-1,o=7,s=0;for(let l=t-1;l>0;l-=2)for(l===6&&l--;;){for(let d=0;d<2;d++)if(!e.isReserved(i,l-d)){let u=!1;s<n.length&&(u=(n[s]>>>o&1)===1),e.set(i,l-d,u),o--,o===-1&&(s++,o=7)}if(i+=r,i<0||t<=i){i-=r,r=-r;break}}}function Ba(e,n,t){let r=new Sa;t.forEach(function(d){r.put(d.mode.bit,4),r.put(d.getLength(),_a.getCharCountIndicator(d.mode,e)),d.write(r)});let i=On.getSymbolTotalCodewords(e),o=vt.getTotalCodewordsCount(e,n),s=(i-o)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let l=(s-r.getLengthInBits())/8;for(let d=0;d<l;d++)r.put(d%2?17:236,8);return La(r,e,n)}function La(e,n,t){let r=On.getSymbolTotalCodewords(n),i=vt.getTotalCodewordsCount(n,t),o=r-i,s=vt.getBlocksCount(n,t),l=r%s,d=s-l,u=Math.floor(r/s),c=Math.floor(o/s),g=c+1,m=u-c,v=new Ea(m),p=0,h=new Array(s),T=new Array(s),y=0,k=new Uint8Array(e.buffer);for(let x=0;x<s;x++){let w=x<d?c:g;h[x]=k.slice(p,p+w),T[x]=v.encode(h[x]),p+=w,y=Math.max(y,w)}let _=new Uint8Array(r),E=0,z,f;for(z=0;z<y;z++)for(f=0;f<s;f++)z<h[f].length&&(_[E++]=h[f][z]);for(z=0;z<m;z++)for(f=0;f<s;f++)_[E++]=T[f][z];return _}function za(e,n,t,r){let i;if(Array.isArray(e))i=mt.fromArray(e);else if(typeof e=="string"){let u=n;if(!u){let c=mt.rawSplit(e);u=An.getBestVersionForData(c,t)}i=mt.fromString(e,u||40)}else throw new Error("Invalid data");let o=An.getBestVersionForData(i,t);if(!o)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=o;else if(n<o)throw new Error(`
    The chosen QR Code version cannot contain this amount of data.
    Minimum version required to store current data is: `+o+`.
    `);let s=Ba(n,t,i),l=On.getSymbolSize(n),d=new Ca(l);return Ma(d,n),Ra(d),Aa(d,n),gt(d,t,0),n>=7&&Oa(d,n),Pa(d,s),isNaN(r)&&(r=ht.getBestMask(d,gt.bind(null,d,t))),ht.applyMask(r,d),gt(d,t,r),{modules:d,version:n,errorCorrectionLevel:t,maskPattern:r,segments:i}}Kr.create=function(n,t){if(typeof n>"u"||n==="")throw new Error("No input text");let r=ft.M,i,o;return typeof t<"u"&&(r=ft.from(t.errorCorrectionLevel,ft.M),i=An.from(t.version),o=ht.from(t.maskPattern),t.toSJISFunc&&On.setToSJISFunction(t.toSJISFunc)),za(n,i,r,o)}});var bt=re(Qe=>{function Hr(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");let t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}Qe.getOptions=function(n){n||(n={}),n.color||(n.color={});let t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,i=n.scale||4;return{width:r,scale:r?4:i,margin:t,color:{dark:Hr(n.color.dark||"#000000ff"),light:Hr(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}};Qe.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale};Qe.getImageWidth=function(n,t){let r=Qe.getScale(n,t);return Math.floor((n+t.margin*2)*r)};Qe.qrToImageData=function(n,t,r){let i=t.modules.size,o=t.modules.data,s=Qe.getScale(i,r),l=Math.floor((i+r.margin*2)*s),d=r.margin*s,u=[r.color.light,r.color.dark];for(let c=0;c<l;c++)for(let g=0;g<l;g++){let m=(c*l+g)*4,v=r.color.light;if(c>=d&&g>=d&&c<l-d&&g<l-d){let p=Math.floor((c-d)/s),h=Math.floor((g-d)/s);v=u[o[p*i+h]?1:0]}n[m++]=v.r,n[m++]=v.g,n[m++]=v.b,n[m]=v.a}}});var Wr=re(Pn=>{var xt=bt();function Da(e,n,t){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=t,n.width=t,n.style.height=t+"px",n.style.width=t+"px"}function $a(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}Pn.render=function(n,t,r){let i=r,o=t;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),t||(o=$a()),i=xt.getOptions(i);let s=xt.getImageWidth(n.modules.size,i),l=o.getContext("2d"),d=l.createImageData(s,s);return xt.qrToImageData(d.data,n,i),Da(l,o,s),l.putImageData(d,0,0),o};Pn.renderToDataURL=function(n,t,r){let i=r;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),i||(i={});let o=Pn.render(n,t,i),s=i.type||"image/png",l=i.rendererOpts||{};return o.toDataURL(s,l.quality)}});var Jr=re(Qr=>{var qa=bt();function Yr(e,n){let t=e.a/255,r=n+'="'+e.hex+'"';return t<1?r+" "+n+'-opacity="'+t.toFixed(2).slice(1)+'"':r}function wt(e,n,t){let r=e+n;return typeof t<"u"&&(r+=" "+t),r}function Ua(e,n,t){let r="",i=0,o=!1,s=0;for(let l=0;l<e.length;l++){let d=Math.floor(l%n),u=Math.floor(l/n);!d&&!o&&(o=!0),e[l]?(s++,l>0&&d>0&&e[l-1]||(r+=o?wt("M",d+t,.5+u+t):wt("m",i,0),i=0,o=!1),d+1<n&&e[l+1]||(r+=wt("h",s),s=0)):i++}return r}Qr.render=function(n,t,r){let i=qa.getOptions(t),o=n.modules.size,s=n.modules.data,l=o+i.margin*2,d=i.color.light.a?"<path "+Yr(i.color.light,"fill")+' d="M0 0h'+l+"v"+l+'H0z"/>':"",u="<path "+Yr(i.color.dark,"stroke")+' d="'+Ua(s,o,i.margin)+'"/>',c='viewBox="0 0 '+l+" "+l+'"',m='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+c+' shape-rendering="crispEdges">'+d+u+`</svg>
    `;return typeof r=="function"&&r(null,m),m}});var Zr=re(vn=>{var Fa=nr(),yt=Gr(),Xr=Wr(),ja=Jr();function kt(e,n,t,r,i){let o=[].slice.call(arguments,1),s=o.length,l=typeof o[s-1]=="function";if(!l&&!Fa())throw new Error("Callback required as last argument");if(l){if(s<2)throw new Error("Too few arguments provided");s===2?(i=t,t=n,n=r=void 0):s===3&&(n.getContext&&typeof i>"u"?(i=r,r=void 0):(i=r,r=t,t=n,n=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(t=n,n=r=void 0):s===2&&!n.getContext&&(r=t,t=n,n=void 0),new Promise(function(d,u){try{let c=yt.create(t,r);d(e(c,n,r))}catch(c){u(c)}})}try{let d=yt.create(t,r);i(null,e(d,n,r))}catch(d){i(d)}}vn.create=yt.create;vn.toCanvas=kt.bind(null,Xr.render);vn.toDataURL=kt.bind(null,Xr.renderToDataURL);vn.toString=kt.bind(null,function(e,n,t){return ja.render(e,t)})});var Ao={};Yi(Ao,{apply:()=>Ro,inject:()=>Mo,name:()=>_o,resolveRequestUrl:()=>qi});module.exports=Qi(Ao);var C=require("react"),$i=Zt(Zr(),1);var Bn={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},ei={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function Ln(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?ei:Bn}function zn(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Dn=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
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
    `;var bn="2026-12-26.1";var ni={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},ti={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var ri="data-dpui-style",St="data-dpui-rev",Ct=Symbol.for("dsh-provider-ui.style-refcount.v2"),Nt=globalThis;function Va(){return Nt[Ct]||(Nt[Ct]={counts:new WeakMap}),Nt[Ct].counts}function Ka(e,n){return e.localeCompare(n,"en",{numeric:!0})}function $n(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Va(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${ri}="${"v2"}"]`,i=e.head.querySelector(r);if(!i)i=e.createElement("style"),i.setAttribute(ri,"v2"),i.setAttribute(St,bn),i.textContent=Dn,e.head.appendChild(i);else{let s=i.getAttribute(St)??"";Ka(bn,s)>0&&(i.setAttribute(St,bn),i.textContent=Dn)}let o=!1;return()=>{if(o)return;o=!0;let s=n.get(e)??0;s<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,s-1)}}function Ga(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function Ha(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function ii(e,n){if(Ha(e))return 0;let t=ni[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let i=r.getComputedStyle(e).getPropertyValue(ti[n]);return Ga(i)??t}catch{return t}}var oi=require("react"),ai="data-dpui-gutter",Tt=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),Et=globalThis;function Wa(){return Et[Tt]||(Et[Tt]=new WeakMap),Et[Tt]}function Ya(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function si(e,n=!0){(0,oi.useEffect)(()=>{if(!n)return;let t=Ya(e.current);if(!t)return;let r=Wa(),i=r.get(t)??0;return r.set(t,i+1),i===0&&t.setAttribute(ai,"stable"),()=>{let o=r.get(t)??0;o<=1?(r.delete(t),t.removeAttribute(ai)):r.set(t,o-1)}},[n,e])}var di="data-dpui-page-zoom";function li(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function wn(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(di)??e.documentElement?.getAttribute(di);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?li(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let i=e.documentElement?li(t.getComputedStyle(e.documentElement).zoom):null;if(i!==null&&i!==1)return i}return 1}function pi(e,n=wn()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function It(e,n=wn()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function fi(e=typeof window>"u"?void 0:window,n=wn(e?.document)){return It({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function Je(e,n){return Number.isFinite(e)?e:n}function mi(e,n,t,r={}){let i=Math.max(0,Je(r.margin??12,12)),o=Math.max(0,Je(r.gap??8,8)),s=r.side??"above",l=r.align??"end",d=Math.max(0,Je(n.width,0)),u=Math.max(0,Je(n.height,0)),c=Math.max(0,Je(t.width,0)),g=Math.max(0,Je(t.height,0)),m={above:Math.max(0,e.top-o-i),below:Math.max(0,g-e.bottom-o-i),left:Math.max(0,e.left-o-i),right:Math.max(0,c-e.right-o-i)},v={above:"below",below:"above",left:"right",right:"left"},p=s==="left"||s==="right"?d:u,h=v[s],T=m[s]>=p||m[s]>=m[h]?s:h,y=Math.max(0,Je(r.minHeight??120,120)),k=T==="above"||T==="below"?m[T]:Math.max(0,g-i*2),_=Math.min(r.maxHeight??520,Math.max(y,k)),E=Math.max(0,Math.min(_,Math.max(y,g-i*2))),z=Math.min(u,E),f=l==="end"?e.right-d:e.left,x=l==="end"?"right":"left",w=f,L=e.bottom+o,A=`${x} top`;T==="above"?(w=f,L=e.top-z-o,A=`${x} bottom`):T==="below"?(w=f,L=e.bottom+o,A=`${x} top`):T==="left"?(w=e.left-d-o,L=e.bottom-z,A="right bottom"):(w=e.right+o,L=e.bottom-z,A="left bottom");let D=Math.max(i,c-d-i),j=Math.max(i,g-z-i);return w=Math.min(Math.max(i,w),D),L=Math.min(Math.max(i,L),j),{left:w,top:L,maxHeight:E,side:T,transformOrigin:A}}var ui=Symbol.for("dsh-provider-ui.overlay-registry.v2"),ci=globalThis;function _t(){let e=ci[ui];if(e)return e;let n={popovers:new Map,modals:[]};return ci[ui]=n,n}function gi(e,n){let t=_t();for(let[i,o]of Array.from(t.popovers.entries()))i!==e&&o.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}function hi(e,n){let t=_t();t.modals=t.modals.filter(i=>i.id!==e),t.modals.push({id:e,close:n});let r=!1;return()=>{if(r)return;r=!0;let i=t.modals.findIndex(o=>o.id===e&&o.close===n);i>=0&&t.modals.splice(i,1)}}function Mt(e){let n=_t().modals;return n.length>0&&n[n.length-1]?.id===e}var se=require("react");function qn({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[i,o]=(0,se.useState)(e),[s,l]=(0,se.useState)(!1),d=(0,se.useRef)(!1),u=(0,se.useRef)(!1),c=(0,se.useRef)(e),g=(0,se.useRef)(e),m=(0,se.useRef)(null),v=(0,se.useCallback)(()=>{m.current!==null&&(clearTimeout(m.current),m.current=null)},[]);(0,se.useEffect)(()=>v,[v]),(0,se.useEffect)(()=>{!d.current&&!u.current&&(g.current=e,c.current=e,o(e))},[e]);let p=(0,se.useCallback)(x=>{v(),u.current=!1;let w=r?x.trim():x;g.current=w,c.current=w,w!==x&&o(w),w!==e&&n(w)},[v,n,r,e]),h=(0,se.useCallback)(x=>{t<=0||(v(),m.current=setTimeout(()=>{m.current=null,d.current||p(x)},t))},[v,t,p]),T=(0,se.useCallback)(()=>{d.current||p(g.current)},[p]),y=(0,se.useCallback)(()=>{v(),u.current=!1;let x=c.current;g.current=x,o(x)},[v]),k=(0,se.useCallback)(x=>{let w=x.target.value;u.current||(c.current=e,u.current=!0),g.current=w,o(w),d.current||h(w)},[h,e]),_=(0,se.useCallback)(()=>{d.current=!0,l(!0),v()},[v]),E=(0,se.useCallback)(x=>{d.current=!1,l(!1);let w=x.currentTarget.value;g.current=w,o(w),h(w)},[h]),z=(0,se.useCallback)(()=>{!d.current&&u.current&&p(g.current)},[p]),f=(0,se.useCallback)(x=>{d.current||x.nativeEvent.isComposing||(x.key==="Escape"?(x.preventDefault(),y()):x.key==="Enter"&&x.currentTarget.tagName==="INPUT"&&p(g.current))},[p,y]);return{value:i,dirty:i!==e,composing:s,commitNow:T,revert:y,inputProps:{value:i,onChange:k,onCompositionStart:_,onCompositionEnd:E,onBlur:z,onKeyDown:f}}}var W=require("react");function Qa(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function vi(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function Rt(e,n){if(n.size===0)return e;let t={...e};for(let[r,i]of n)t[r]=i.value;return t}function Ja(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let i of r.keys)t.add(i);return t}function At({source:e,revision:n,onCommit:t,isFieldEqual:r=Qa,rejectedMessage:i="Settings update was rejected"}){let o=(0,W.useRef)(e),s=(0,W.useRef)(n),l=(0,W.useRef)(t),d=(0,W.useRef)(r),u=(0,W.useRef)(i),c=(0,W.useRef)(!0),g=(0,W.useRef)(0),m=(0,W.useRef)(!1),v=(0,W.useRef)(null),p=(0,W.useRef)([]),h=(0,W.useRef)(new Map),T=(0,W.useRef)({}),y=(0,W.useRef)(new Map),[k,_]=(0,W.useState)(()=>new Map),[E,z]=(0,W.useState)(()=>new Set),[f,x]=(0,W.useState)(()=>({})),w=(0,W.useCallback)(()=>{for(let[P,S]of h.current)vi(S,o.current[P],s.current,d.current)&&h.current.delete(P)},[]),L=(0,W.useCallback)(()=>{c.current&&(w(),_(new Map(h.current)),z(Ja(v.current,p.current)),x({...T.current}))},[w]);(0,W.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,W.useEffect)(()=>{o.current=e,s.current=n,l.current=t,d.current=r,u.current=i,w()},[r,t,w,i,n,e]);let A=(0,W.useCallback)(async()=>{if(!m.current){m.current=!0;try{for(;p.current.length>0;){let P=p.current.shift();v.current=P,L();let S=Rt(o.current,h.current),M=!1,ne;try{M=await l.current(P.patch,S)!==!1,M||(ne=new Error(u.current))}catch(H){M=!1,ne=H}v.current=null;for(let H of P.keys){let ce=h.current.get(H);!ce||ce.generation!==P.generation||(M?d.current(o.current[H],ce.value)?h.current.delete(H):h.current.set(H,{...ce,settled:!0,settledRevision:s.current}):(h.current.delete(H),T.current={...T.current,[H]:ne},y.current.set(H,P.patch)))}L();for(let H of P.resolvers)H(M)}}finally{m.current=!1,v.current=null}}},[L]),D=(0,W.useCallback)(P=>{let S=Object.keys(P);if(S.length===0)return Promise.resolve(!0);w();let M=Rt(o.current,h.current);if(!S.some(B=>!d.current(M[B],P[B])||T.current[B]!==void 0))return Promise.resolve(!0);let H=++g.current,ce={...T.current};for(let B of S){delete ce[B],y.current.delete(B);let b=h.current.get(B);h.current.set(B,{value:P[B],generation:H,settled:!1,baseValue:b?b.baseValue:o.current[B],settledRevision:void 0})}T.current=ce;let _e=S.map(String).toSorted().join("\0");return new Promise(B=>{let b=p.current[p.current.length-1];b&&b.keySig===_e?(b.patch={...b.patch,...P},b.generation=H,b.resolvers.push(B)):p.current.push({keys:S,keySig:_e,patch:{...P},generation:H,resolvers:[B]}),L(),A()})},[A,w,L]),j=(0,W.useCallback)((P,S)=>{let M={[P]:S};return D(M)},[D]),F=(0,W.useCallback)(async P=>{if(P!==void 0){let ne=y.current.get(P);return ne?D(ne):!0}let S=Array.from(new Set(y.current.values()));if(S.length===0)return!0;let M=!0;for(let ne of S)await D(ne)||(M=!1);return M},[D]),I=(0,W.useCallback)(P=>{if(P!==void 0){if(T.current[P]===void 0&&!y.current.has(P))return;let S={...T.current};delete S[P],T.current=S,y.current.delete(P)}else{if(Object.keys(T.current).length===0&&y.current.size===0)return;T.current={},y.current.clear()}L()},[L]),R;for(let[P,S]of k)vi(S,e[P],n,r)&&(R??=new Map(k),R.delete(P));R&&_(R);let K=(0,W.useMemo)(()=>Rt(e,k),[e,k]),U=(0,W.useCallback)(P=>E.has(P),[E]),oe=(0,W.useCallback)(P=>f[P],[f]);return{value:K,pending:E.size>0,pendingKeys:E,errors:f,isPending:U,errorOf:oe,update:D,setField:j,retry:F,clearError:I}}var Un=require("react/jsx-runtime"),me=require("react");var Fn={isMobile:!1,embedded:!1,messages:Bn},jn=(0,me.createContext)(Fn);function xi(e){let[n,t]=(0,me.useState)(()=>e&&typeof document<"u"?zn(document):void 0);return(0,me.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(zn(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let i=new window.MutationObserver(r);return i.observe(document.documentElement,{attributeFilter:["lang"]}),()=>i.disconnect()},[e]),e?n:void 0}function he(){return(0,me.useContext)(jn)}function wi({portal:e,viewport:n,theme:t,locale:r,isMobile:i,embedded:o,close:s,messages:l,children:d}){(0,me.useInsertionEffect)(()=>$n(),[]);let u=(0,me.useContext)(jn),c=u===Fn,g=r===void 0&&u.locale===void 0,m=xi(g),v=r??u.locale??m,p=(0,me.useMemo)(()=>{let T=c||r!==void 0&&r!==u.locale?Ln(v):u.messages;return l?{...T,...l}:T},[c,r,l,u.locale,u.messages,v]),h=(0,me.useMemo)(()=>({portal:e??u.portal,viewport:n??u.viewport,theme:t??u.theme,locale:v,isMobile:i??u.isMobile,embedded:o??u.embedded,close:s??u.close,messages:p}),[s,o,i,p,u,e,v,t,n]);return(0,Un.jsx)(jn.Provider,{value:h,children:d})}function bi(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function Xe({theme:e,contents:n=!1,className:t,style:r,ref:i,children:o,...s}){let l=he(),d=l===Fn,u=xi(d),[c,g]=(0,me.useState)(()=>typeof document>"u"?void 0:bi(document));(0,me.useInsertionEffect)(()=>$n(),[]),(0,me.useEffect)(()=>{let _=()=>g(bi(document));_();let E=new window.MutationObserver(_);for(let z of[document.documentElement,document.body])E.observe(z,{attributeFilter:["class","data-ds-dark-theme"]});return()=>E.disconnect()},[]);let m=c??"light",v=e??l.theme,p=v??c,h=v&&v!==m?v:void 0,T=n?{display:"contents",...r}:r,y=(0,me.useMemo)(()=>d&&u?{...Fn,locale:u,messages:Ln(u)}:null,[u,d]),k=y?(0,Un.jsx)(jn.Provider,{value:y,children:o}):o;return(0,Un.jsx)("div",{...s,ref:i,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":p,"data-dpui-theme-force":h,style:T,children:k})}var Fe=require("react/jsx-runtime"),Me=require("react");var fe=(...e)=>e.filter(Boolean).join(" ");function Ot(e,n){return typeof e=="string"&&e.length>0?e:n}function O({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:i,className:o,type:s="button",children:l,ref:d,...u}){return(0,Fe.jsxs)("button",{...u,ref:d,type:s,className:fe("dp2-button",o),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:i||t,"aria-busy":t||void 0,children:[t?(0,Fe.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,Fe.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:l})]})}function Pt({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:i=3e3,onKeyDown:o,variant:s="danger",...l}){let{messages:d}=he(),[u,c]=(0,Me.useState)(!1),g=(0,Me.useRef)(null);r&&u&&c(!1);let m=(0,Me.useCallback)(()=>{g.current!==null&&clearTimeout(g.current),g.current=null},[]);return(0,Me.useEffect)(()=>m,[m]),(0,Me.useEffect)(()=>{r&&m()},[m,r]),(0,Fe.jsx)(O,{...l,variant:s,disabled:r,onClick:()=>{if(!r){if(u){m(),c(!1),t();return}c(!0),m(),g.current=setTimeout(()=>{g.current=null,c(!1)},i)}},onKeyDown:h=>{u&&h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),m(),c(!1)),o?.(h)},"aria-live":"polite","data-confirming":u?"true":void 0,children:u?n??d.confirm:e})}function we({checked:e,onChange:n,disabled:t,className:r,ref:i,...o}){let[s,l]=(0,Me.useState)(!1);return(0,Fe.jsx)("button",{...o,ref:i,type:"button",role:"switch",className:fe("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":s?"true":void 0,onClick:()=>{t||(l(!0),n(!e))},children:(0,Fe.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var ln=require("react/jsx-runtime"),Xa=require("react");function Be({className:e,ref:n,...t}){return(0,ln.jsx)("input",{...t,ref:n,className:fe("dp2-input",e)})}function Vn({className:e,ref:n,...t}){return(0,ln.jsx)("textarea",{...t,ref:n,className:fe("dp2-textarea",e)})}function je({className:e,ref:n,...t}){return(0,ln.jsx)("select",{...t,ref:n,className:fe("dp2-select",e)})}var be=require("react/jsx-runtime"),Kn=require("react");function ue({tone:e="default",className:n,...t}){return(0,be.jsx)("span",{...t,className:fe("dp2-tag",n),"data-tone":e})}function Bt({active:e=!1,className:n,ref:t,type:r="button",...i}){return(0,be.jsx)("button",{...i,ref:t,type:r,className:fe("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Lt({tone:e="idle",className:n,...t}){return(0,be.jsx)("span",{...t,"aria-hidden":"true",className:fe("dp2-status-dot",n),"data-tone":e})}function Le({kind:e="info",icon:n,title:t,action:r,dismissible:i=!1,onDismiss:o,dismissLabel:s,role:l,className:d,children:u,...c}){let{messages:g}=he(),[m,v]=(0,Kn.useState)(!1);if(m)return null;let p=s??g.dismiss,h=Ot(s,g.dismiss),T=r!==void 0||i;return(0,be.jsxs)("div",{...c,className:fe("dp2-notice",d),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":i?"true":void 0,role:l??(e==="error"?"alert":"status"),children:[n!==void 0?(0,be.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,be.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,be.jsx)("div",{className:"dp2-notice-title",children:t}):null,u!==void 0?(0,be.jsx)("div",{className:"dp2-notice-content",children:u}):null]}),T?(0,be.jsxs)("div",{className:"dp2-notice-actions",children:[r,i?(0,be.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":h,onClick:()=>{o||v(!0),o?.()},children:(0,be.jsx)("span",{"aria-hidden":"true",children:p})}):null]}):null]})}function ze({label:e,value:n,className:t,...r}){return(0,be.jsxs)("div",{...r,className:fe("dp2-key-value",t),children:[(0,be.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,be.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var Ve=require("react/jsx-runtime");function Z({as:e="span",size:n="sm",tone:t="default",weight:r,mono:i=!1,truncate:o=!1,wrap:s,htmlFor:l,className:d,...u}){return(0,Ve.jsx)(e,{...u,htmlFor:e==="label"?l:void 0,className:fe("dp2-text",d),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":i?"true":void 0,"data-truncate":o?"true":void 0,"data-wrap":s})}function yn({icon:e,title:n,description:t,action:r,surface:i="card",align:o="center",compact:s=!1,className:l,...d}){return(0,Ve.jsxs)("div",{...d,className:fe("dp2-empty-state",l),"data-surface":i,"data-align":o,"data-compact":s?"true":void 0,children:[e!==void 0?(0,Ve.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,Ve.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,Ve.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,Ve.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var zt=require("react/jsx-runtime");function le({gap:e,className:n,style:t,...r}){return(0,zt.jsx)("div",{...r,className:fe("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function Y({gap:e,between:n=!1,wrap:t=!0,align:r,className:i,style:o,...s}){return(0,zt.jsx)("div",{...s,className:fe("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",i),"data-align":r&&r!=="center"?r:void 0,style:{...o,...e?{"--dp2-row-gap":e}:void 0}})}var Gn=require("react/jsx-runtime"),ye=require("react");function Hn({className:e,children:n,ref:t,...r}){return(0,Gn.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function Za(e){return e.querySelector('[data-active="true"]')}function Wn(e){let n=(0,ye.useRef)(null),t=(0,ye.useRef)(null),r=(0,ye.useRef)(null),i=(0,ye.useRef)(null),o=(0,ye.useRef)(!1),s=(0,ye.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),l=(0,ye.useCallback)(()=>{let c=n.current;if(!c)return;let g=Za(c);if(!g){i.current=null,o.current=!1,c.removeAttribute("data-has-highlight"),c.removeAttribute("data-pill-animated");return}let m=c.getBoundingClientRect(),v=g.getBoundingClientRect();if(m.width<=0||v.width<=0||v.height<=0)return;let p=c.offsetWidth>0?m.width/c.offsetWidth:1,h=Number.isFinite(p)&&p>0?p:1,T=Math.round(((v.left-m.left)/h-c.clientLeft)*100)/100,y=Math.round(((v.top-m.top)/h-c.clientTop)*100)/100,k=Math.round(v.width/h*100)/100,_=Math.round(v.height/h*100)/100,E=i.current;E&&E.x===T&&E.y===y&&E.w===k&&E.h===_||(i.current={x:T,y,w:k,h:_},c.style.setProperty("--dp2-highlight-x",`${T}px`),c.style.setProperty("--dp2-highlight-y",`${y}px`),c.style.setProperty("--dp2-highlight-w",`${k}px`),c.style.setProperty("--dp2-highlight-h",`${_}px`),c.setAttribute("data-has-highlight","true"),o.current||(o.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),d=(0,ye.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){l();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,l()})},[l]),u=(0,ye.useCallback)(()=>{s(),i.current=null,o.current=!1;let c=n.current;c&&(c.removeAttribute("data-has-highlight"),c.removeAttribute("data-pill-animated"),c.style.removeProperty("--dp2-highlight-x"),c.style.removeProperty("--dp2-highlight-y"),c.style.removeProperty("--dp2-highlight-w"),c.style.removeProperty("--dp2-highlight-h"))},[s]);return(0,ye.useLayoutEffect)(l,[e,l]),(0,ye.useLayoutEffect)(()=>{let c=n.current;if(!c)return u;let g=typeof ResizeObserver=="function"?new ResizeObserver(d):null,m=new Set,v=()=>{if(!g)return;let T=new Set(Array.from(c.children));for(let y of m)T.has(y)||(g.unobserve(y),m.delete(y));for(let y of T)m.has(y)||(g.observe(y),m.add(y))};g?.observe(c),v();let p=typeof MutationObserver=="function"?new MutationObserver(()=>{v(),d()}):null;p?.observe(c,{childList:!0});let h=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{h||d()}),()=>{h=!0,p?.disconnect(),g?.disconnect(),m.clear(),u()}},[d,u]),{ref:n,handle:{reflow:d,release:u}}}function yi(e,n,t){for(let r=1;r<=e.length;r+=1){let i=(n+t*r+e.length)%e.length;if(!e[i]?.disabled)return i}return-1}function Dt(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function Yn({options:e,value:n,onChange:t,ariaLabel:r,disabled:i=!1,className:o}){let{ref:s}=Wn(n),l=(0,ye.useRef)([]),d=e.findIndex(g=>g.value===n&&!g.disabled),u=d>=0?d:Dt(e,!1),c=(g,m)=>{if(i)return;let v=-1;if(g.key==="ArrowRight"||g.key==="ArrowDown"?v=yi(e,m,1):g.key==="ArrowLeft"||g.key==="ArrowUp"?v=yi(e,m,-1):g.key==="Home"?v=Dt(e,!1):g.key==="End"&&(v=Dt(e,!0)),v<0)return;g.preventDefault(),l.current[v]?.focus();let p=e[v];p&&!p.disabled&&p.value!==n&&t(p.value)};return(0,Gn.jsx)(Hn,{ref:s,className:o,role:"radiogroup","aria-label":r,"aria-disabled":i||void 0,children:e.map((g,m)=>{let v=g.value===n,p=i||g.disabled;return(0,Gn.jsx)("button",{ref:h=>{l.current[m]=h},type:"button",className:"dp2-segment",role:"radio","aria-checked":v,"data-active":v?"true":void 0,tabIndex:m===u?0:-1,disabled:p,onClick:()=>{!p&&g.value!==n&&t(g.value)},onKeyDown:h=>c(h,m),children:g.label},g.value)})})}var ee=require("react/jsx-runtime"),q=Zt(require("react"),1);function ki(e){return e?Array.from(e.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(n=>!n.closest("[inert]")&&!n.hidden):[]}var eo=280,no=160;function to(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function $t(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Si(e,n){let[t,r]=(0,q.useState)(e),[i,o]=(0,q.useState)(e),s=(0,q.useRef)(void 0);return e&&!t&&r(!0),!e&&i&&o(!1),(0,q.useEffect)(()=>()=>{s.current!==void 0&&clearTimeout(s.current)},[]),(0,q.useEffect)(()=>{if(e){s.current!==void 0&&(clearTimeout(s.current),s.current=void 0);let u=!1;return queueMicrotask(()=>{u||o(!0)}),()=>{u=!0}}if(!t)return;let l=n.current,d=l?ii(l,"exit"):0;if(d<=0){let u=!1;return queueMicrotask(()=>{u||r(!1)}),()=>{u=!0}}return s.current=setTimeout(()=>{s.current=void 0,r(!1)},d),()=>{s.current!==void 0&&(clearTimeout(s.current),s.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&i}}function ro(e){return e!==null&&!e.closest("[inert]")}function io(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function Ci({trigger:e,title:n,children:t,open:r,defaultOpen:i=!1,onOpenChange:o,closeLabel:s,showClose:l=!0,headerAction:d,className:u,side:c="above",align:g="end"}){let m=he(),v=s??m.messages.close,p=(0,q.useRef)(null),h=(0,q.useRef)(null),T=(0,q.useRef)(null),[y,k]=(0,q.useState)(i),_=r!==void 0,E=_?r:y,[z,f]=(0,q.useState)(null),{present:x,visible:w}=Si(E,h),L=(0,q.useRef)(E);(0,q.useEffect)(()=>{L.current=E},[E]);let D=`dp2-popover-${(0,q.useId)()}`,j=`${D}-title`,F=typeof n=="string"&&n.trim().length>0,I=(0,q.useRef)(null),R=(0,q.useCallback)(B=>{B&&!ro(p.current)||(B&&(T.current=p.current),L.current=B,_||k(B),o?.(B))},[_,o]),K=(0,q.useCallback)(()=>{let B=p.current,b=h.current;if(!B||!b||typeof window>"u")return;let V=wn(B.ownerDocument),N=pi(B.getBoundingClientRect(),V),Q=m.viewport?It(m.viewport,V):fi(window,V);f(mi(N,{width:b.offsetWidth||eo,height:b.offsetHeight||no},Q,{side:c,align:g}))},[g,c,m.viewport]);(0,q.useLayoutEffect)(()=>{if(!x)return;K();let B=h.current,b=p.current,V=typeof ResizeObserver>"u"?null:new ResizeObserver(K);V&&(B&&V.observe(B),b&&V.observe(b));let N=()=>K();return window.addEventListener("resize",N),window.addEventListener("scroll",N,!0),()=>{V?.disconnect(),window.removeEventListener("resize",N),window.removeEventListener("scroll",N,!0)}},[K,x]),(0,q.useEffect)(()=>{if(!(!x||!E))return I.current?.(),I.current=gi(D,()=>R(!1)),()=>{I.current?.(),I.current=null}},[D,E,x,R]);let U=(0,q.useCallback)(B=>{B.key==="Escape"&&(B.preventDefault(),R(!1),$t(T,L))},[R]);(0,q.useEffect)(()=>{if(!x||!E||!w||typeof document>"u")return;let B=h.current;B&&!B.contains(document.activeElement)&&B.focus({preventScroll:!0})},[E,x,w]),(0,q.useEffect)(()=>{if(!x||!E||typeof document>"u")return;let B=b=>{let V=b.target;!V||p.current?.contains(V)||h.current?.contains(V)||R(!1)};return document.addEventListener("pointerdown",B,!0),m.portal||document.addEventListener("keydown",U,!0),()=>{document.removeEventListener("pointerdown",B,!0),m.portal||document.removeEventListener("keydown",U,!0)}},[U,E,x,R,m.portal]);let oe=(0,q.useCallback)(B=>{let b=B.key;if(b!=="ArrowDown"&&b!=="ArrowUp"&&b!=="Home"&&b!=="End")return;let V=h.current;if(!V)return;let N=V.ownerDocument.activeElement;if(N&&(N.tagName==="INPUT"||N.tagName==="TEXTAREA"||N.tagName==="SELECT"))return;let Q=Array.from(V.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(xe=>!xe.closest("[inert]")&&!xe.hidden);if(Q.length===0)return;B.preventDefault();let X=N?Q.indexOf(N):-1,te=0;b==="Home"?te=0:b==="End"?te=Q.length-1:b==="ArrowDown"?te=X<0?0:(X+1)%Q.length:b==="ArrowUp"&&(te=X<0?Q.length-1:(X-1+Q.length)%Q.length),Q[te]?.focus()},[]),P=e.props.ref,S=e.props.onClick,M=(0,q.useCallback)(B=>{p.current=B,to(P,B)},[P]),ne=q.default.cloneElement(e,{ref:M,"aria-haspopup":"dialog","aria-expanded":E,onClick:B=>{S?.(B),B.defaultPrevented||R(!E)}}),H=x?(0,ee.jsxs)("div",{ref:h,className:u?`dp2-popover ${u}`:"dp2-popover","data-open":w?"true":"false","data-placement":z?.side??c,role:"dialog","aria-label":F?n:void 0,"aria-labelledby":F?void 0:j,style:io(z,w),tabIndex:-1,onKeyDown:oe,children:[(0,ee.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ee.jsx)("strong",{id:j,className:"dp2-overlay-title",title:F?n:void 0,children:n}),d!==void 0||l?(0,ee.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,ee.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":v,onClick:()=>{R(!1),$t(T,L)},children:v}):null]}):null]}),(0,ee.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,ce=m.portal,_e=H?ce?(0,ee.jsx)(ce,{onKeyDownCapture:U,children:(0,ee.jsx)(Xe,{contents:!0,children:H})}):H:null;return(0,ee.jsxs)(ee.Fragment,{children:[ne,_e]})}function Ni({icon:e,description:n,className:t,children:r,type:i="button",...o}){return(0,ee.jsxs)("button",{...o,type:i,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,ee.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,ee.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,ee.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,ee.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function Ti({className:e}){return(0,ee.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}function Qn({open:e,onOpenChange:n,title:t,children:r,footer:i,size:o="md",closeLabel:s,showClose:l=!0,headerAction:d,className:u}){let c=he(),g=s??c.messages.close,m=(0,q.useRef)(null),v=(0,q.useRef)(null),{present:p,visible:h}=Si(e,m),T=(0,q.useRef)(e);(0,q.useEffect)(()=>{T.current=e},[e]);let k=`dp2-modal-${(0,q.useId)()}`,_=`${k}-title`,E=typeof t=="string"&&t.trim().length>0,z=(0,q.useRef)(null),f=(0,q.useCallback)(()=>{T.current=!1,n?.(!1),$t(v,T)},[n]);(0,q.useEffect)(()=>{if(!(!p||!e))return z.current?.(),z.current=hi(k,f),()=>{z.current?.(),z.current=null}},[k,e,p,f]);let x=(0,q.useCallback)(A=>{if(!Mt(k))return;if(A.key==="Escape"){A.preventDefault(),f();return}if(A.key!=="Tab"||!m.current)return;let D=ki(m.current);if(D.length===0){A.preventDefault(),m.current.focus();return}let j=D[0],F=D[D.length-1];!j||!F||(A.shiftKey&&document.activeElement===j?(A.preventDefault(),F.focus()):!A.shiftKey&&document.activeElement===F&&(A.preventDefault(),j.focus()))},[k,f]);(0,q.useEffect)(()=>{if(!p||!e||!h||typeof document>"u")return;let A=m.current;if(!A||A.contains(document.activeElement))return;let D=ki(A)[0],j=!1;return queueMicrotask(()=>{if(j)return;let F=D??A;F.isConnected&&F.focus()}),()=>{j=!0}},[e,p,h]),(0,q.useEffect)(()=>{if(!(!p||!e||typeof document>"u"))return c.portal||document.addEventListener("keydown",x,!0),()=>{c.portal||document.removeEventListener("keydown",x,!0)}},[x,e,p,c.portal]),(0,q.useLayoutEffect)(()=>{e&&typeof document<"u"&&document.activeElement&&document.activeElement!==document.body&&(v.current=document.activeElement)},[e]);let w=p?(0,ee.jsx)("div",{className:"dp2-modal-scrim","data-open":h?"true":"false",onPointerDown:A=>{A.target===A.currentTarget&&Mt(k)&&f()},children:(0,ee.jsxs)("div",{ref:m,className:u?`dp2-modal ${u}`:"dp2-modal","data-size":o,role:"dialog","aria-modal":"true","aria-label":E?t:void 0,"aria-labelledby":E?void 0:_,tabIndex:-1,children:[(0,ee.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ee.jsx)("strong",{id:_,className:"dp2-overlay-title",children:t}),d!==void 0||l?(0,ee.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,ee.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":g,onClick:f,children:g}):null]}):null]}),(0,ee.jsx)("div",{className:"dp2-overlay-body",children:r}),i!==void 0?(0,ee.jsx)("div",{className:"dp2-overlay-foot",children:i}):null]})}):null,L=c.portal;return w?L?(0,ee.jsx)(L,{onKeyDownCapture:x,children:(0,ee.jsx)(Xe,{contents:!0,children:w})}):w:null}var kn=require("react/jsx-runtime");function Ie({title:e,children:n,className:t,...r}){return(0,kn.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,kn.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,kn.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var Te=require("react/jsx-runtime"),Ei=require("react");function ao({title:e,description:n,actions:t,children:r,readOnly:i=!1,variant:o,className:s}){let l=he(),d=(0,Ei.useRef)(null);si(d,!0);let u=o??(l.embedded?"embedded":"section"),c=e!==void 0||n!==void 0||t!==void 0;return(0,Te.jsxs)("div",{ref:d,className:s?`dp2-settings-page ${s}`:"dp2-settings-page","data-variant":u,"data-embedded":l.embedded?"true":"false","data-readonly":i?"true":void 0,children:[c?(0,Te.jsxs)("header",{className:"dp2-settings-header",children:[(0,Te.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,Te.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,Te.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,Te.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,Te.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:i,children:(0,Te.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function qt(e){return(0,Te.jsx)(Xe,{className:"dp2-settings-root",children:(0,Te.jsx)(ao,{...e})})}var ke=require("react/jsx-runtime");function ge({title:e,description:n,control:t,aside:r,lead:i,children:o,note:s,noteTone:l="muted",busy:d=!1,error:u,onRetry:c,retryLabel:g,sub:m=!1,nested:v=!1,disabled:p=!1,layout:h="inline",controlWidth:T="compact",className:y,...k}){let{messages:_}=he(),E=t??o,z=u!=null&&u!==!1,f=["dp2-settings-row",y].filter(Boolean).join(" ");return(0,ke.jsxs)("div",{className:f,"data-layout":h,"data-control-width":T,"data-sub":m?"true":void 0,"data-nested":v?"true":void 0,"data-disabled":p?"true":void 0,"data-busy":d?"true":void 0,"data-error":z?"true":void 0,...k,children:[(0,ke.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ke.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ke.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[i!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-lead",children:i}):null,(0,ke.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,s!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-note","data-tone":l,children:s}):null,z?(0,ke.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ke.jsx)("span",{className:"dp2-settings-row-error-text",children:u}),c?(0,ke.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:p||d,onClick:c,children:g??_.retry}):null]}):null]}),E!==void 0?(0,ke.jsx)("div",{className:"dp2-settings-row-control","aria-busy":d?"true":void 0,children:E}):null]})}var Re=require("react/jsx-runtime"),Ze=require("react");function Ii(e){return e.find(n=>!n.disabled)?.id}function Ut({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:i="Settings sections",className:o}){let[s,l]=(0,Ze.useState)(()=>{let k=n??t;return k!==void 0&&e.some(_=>_.id===k&&!_.disabled)?k:Ii(e)}),d=n??s??Ii(e),u=e.findIndex(k=>k.id===d),[c,g]=(0,Ze.useState)(()=>({index:u,direction:"none"})),m=(0,Ze.useId)(),{ref:v}=Wn(d),p=(0,Ze.useRef)([]),h=c.direction;if(u>=0&&u!==c.index){let k=c.index>=0?u>c.index?"forward":"back":"none";h=k,g({index:u,direction:k})}let T=k=>{let _=e.findIndex(E=>E.id===k);_<0||e[_]?.disabled||(_!==u&&g({index:_,direction:u>=0?_>=u?"forward":"back":"none"}),n===void 0&&l(k),r?.(k))},y=(k,_)=>{let E=-1,z=k.key==="ArrowRight"||k.key==="ArrowDown"?1:k.key==="ArrowLeft"||k.key==="ArrowUp"?-1:0;if(z)for(let x=1;x<=e.length;x+=1){let w=(_+z*x+e.length)%e.length;if(!e[w]?.disabled){E=w;break}}else if(k.key==="Home")E=e.findIndex(x=>!x.disabled);else if(k.key==="End"){for(let x=e.length-1;x>=0;x-=1)if(!e[x]?.disabled){E=x;break}}if(E<0)return;k.preventDefault(),p.current[E]?.focus();let f=e[E];f&&T(f.id)};return(0,Re.jsxs)("div",{className:o?`dp2-settings-tabs ${o}`:"dp2-settings-tabs",children:[(0,Re.jsx)(Hn,{ref:v,role:"tablist","aria-label":i,className:"dp2-settings-tab-list",children:e.map((k,_)=>{let E=k.id===d;return(0,Re.jsxs)("button",{ref:z=>{p.current[_]=z},type:"button",role:"tab",id:`${m}-${k.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":E,"aria-controls":`${m}-${k.id}-panel`,"data-active":E?"true":void 0,tabIndex:E?0:-1,disabled:k.disabled,onClick:()=>T(k.id),onKeyDown:z=>y(z,_),children:[k.icon?(0,Re.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:k.icon}):null,(0,Re.jsx)("span",{className:"dp2-settings-tab-label",children:k.label}),k.badge!==void 0?(0,Re.jsx)("span",{className:"dp2-settings-tab-badge",children:k.badge}):null]},k.id)})}),(0,Re.jsx)("div",{className:"dp2-settings-panels",children:e.map(k=>{let _=k.id===d;return!_&&!k.keepMounted?null:(0,Re.jsx)("section",{id:`${m}-${k.id}-panel`,"aria-labelledby":`${m}-${k.id}-tab`,className:"dp2-settings-panel","data-active":_?"true":void 0,"data-direction":_&&h!=="none"?h:void 0,role:"tabpanel","aria-hidden":!_,hidden:!_,tabIndex:0,children:k.content},k.id)})})]})}var $=require("react/jsx-runtime"),Ae=require("react");function oo(e){return e instanceof Set?e:new Set(e)}function so(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function Ft({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:i,onSearchChange:o,searchable:s=!0,searchPlaceholder:l,collapsibleGroups:d=!0,defaultCollapsedGroups:u=[],loading:c=!1,showEnabledFilter:g=!1,enabledOnlyLabel:m,onRefresh:v,refreshing:p=!1,refreshLabel:h,refreshingLabel:T,enableAllLabel:y,disableAllLabel:k,clearLabel:_,emptyState:E,noMatchesState:z,renderActions:f,className:x}){let{messages:w}=he(),[L,A]=(0,Ae.useState)(""),[D,j]=(0,Ae.useState)(!1),[F,I]=(0,Ae.useState)(()=>new Set(u)),R=i??L,K=N=>{i===void 0&&A(N),o?.(N)},U=(0,Ae.useMemo)(()=>oo(n),[n]),P=R.trim().length>0||D,S=e.length===0&&(c||p),M=(0,Ae.useMemo)(()=>e.filter(N=>(!D||U.has(N.id))&&so(N,R)),[D,U,e,R]),ne=(0,Ae.useMemo)(()=>{let N=new Map;for(let Q of M){let X=Q.group?.trim()||"",te=X||"__ungrouped__",xe=N.get(te);xe?xe.items.push(Q):N.set(te,{key:te,label:X||void 0,items:[Q]})}return Array.from(N.values())},[M]),H=(0,Ae.useMemo)(()=>e.reduce((N,Q)=>N+(U.has(Q.id)?1:0),0),[U,e]),ce=(0,Ae.useMemo)(()=>M.filter(N=>!N.disabled),[M]),_e=ce.some(N=>!U.has(N.id)),B=ce.some(N=>U.has(N.id)),b=N=>{I(Q=>{let X=new Set(Q);return X.has(N)?X.delete(N):X.add(N),X})},V=s||v||r||e.length>0;return(0,$.jsxs)("div",{className:x?`dp2-model-list ${x}`:"dp2-model-list",children:[V?(0,$.jsxs)("div",{className:"dp2-model-toolbar",children:[s?(0,$.jsxs)("div",{className:"dp2-model-search",children:[(0,$.jsx)(Be,{type:"search",value:R,onChange:N=>K(N.target.value),onKeyDown:N=>{N.key==="Escape"&&R.length>0&&(N.preventDefault(),K(""))},placeholder:l??w.searchModels,"aria-label":l??w.searchModels}),R.length>0?(0,$.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":_??w.clear,onClick:()=>K(""),children:_??w.clear}):null]}):null,(0,$.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,$.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:P?`${w.matched} ${M.length}/${e.length} \xB7 ${w.enabled} ${H}/${e.length}`:`${w.enabled} ${H}/${e.length}`}),g&&e.length>0?(0,$.jsx)(Bt,{className:"dp2-model-enabled-filter",active:D,onClick:()=>j(N=>!N),children:m??w.enabledOnly}):null,r&&ce.length>0?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(O,{size:"sm",variant:"subtle",disabled:!_e,onClick:()=>r(ce.filter(N=>!U.has(N.id)).map(N=>N.id),!0),children:y??w.enableAll}),(0,$.jsx)(O,{size:"sm",variant:"subtle",disabled:!B,onClick:()=>r(ce.filter(N=>U.has(N.id)).map(N=>N.id),!1),children:k??w.disableAll})]}):null,v?(0,$.jsx)(O,{size:"sm",variant:"default",loading:p,onClick:v,children:p?T??w.refreshing:h??w.refresh}):null]})]}):null,S?(0,$.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":w.refreshing,children:[0,1,2,3].map(N=>(0,$.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,$.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,$.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,$.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,$.jsx)("span",{className:"dp2-model-skeleton-switch"})]},N))}):e.length===0?(0,$.jsx)("div",{className:"dp2-model-empty",children:E??w.noModels}):M.length===0?(0,$.jsx)("div",{className:"dp2-model-empty",children:z??w.noMatches}):(0,$.jsx)("div",{className:"dp2-model-groups",children:ne.map(N=>{let Q=!P&&N.label!==void 0&&d&&F.has(N.key),X=N.items.reduce((te,xe)=>te+(U.has(xe.id)?1:0),0);return(0,$.jsxs)("section",{className:"dp2-model-group","data-collapsed":Q?"true":void 0,children:[N.label!==void 0?d?(0,$.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!Q,onClick:()=>b(N.key),children:[(0,$.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:Q?"\u25B8":"\u25BE"}),(0,$.jsx)("span",{className:"dp2-model-group-label",children:N.label}),(0,$.jsxs)("span",{className:"dp2-model-group-count",children:[X,"/",N.items.length]})]}):(0,$.jsxs)("div",{className:"dp2-model-group-head",children:[(0,$.jsx)("span",{className:"dp2-model-group-label",children:N.label}),(0,$.jsxs)("span",{className:"dp2-model-group-count",children:[X,"/",N.items.length]})]}):null,Q?null:(0,$.jsx)("div",{className:"dp2-model-items",role:"list",children:N.items.map(te=>{let xe=U.has(te.id);return(0,$.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":xe?"true":"false","data-disabled":te.disabled?"true":void 0,children:[(0,$.jsxs)("div",{className:"dp2-model-row-info",children:[(0,$.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,$.jsx)("span",{className:"dp2-model-row-name",title:te.name,children:te.name}),te.tags?.map((Ge,ji)=>{let Zn=typeof Ge=="string"?{label:Ge}:Ge;return(0,$.jsx)(ue,{tone:Zn.tone,children:Zn.label},`${Zn.label}-${ji}`)})]}),te.description!==void 0?(0,$.jsx)("div",{className:"dp2-model-row-desc",children:te.description}):null,te.meta!==void 0?(0,$.jsx)("div",{className:"dp2-model-row-meta",children:te.meta}):null]}),(0,$.jsxs)("div",{className:"dp2-model-row-trailing",children:[f?(0,$.jsx)("div",{className:"dp2-model-row-actions",children:f(te,xe)}):null,(0,$.jsx)(we,{checked:xe,disabled:te.disabled,"aria-label":te.name,onChange:Ge=>t(te.id,Ge)})]})]},te.id)})})]},N.key)})})]})}var ae=require("react/jsx-runtime"),_i=require("react");function Jn(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function jt(e){return Math.max(0,Math.min(100,e))}function Vt({label:e,valueText:n,subtitle:t,percent:r,tone:i,stale:o=!1,disabled:s=!1,size:l="md",className:d}){let{messages:u}=he(),c=r!=null&&Number.isFinite(r),g=c?jt(r):0,m=i??Jn(r,{stale:o,disabled:s}),v=s?u.disabled:o?u.stale:c?void 0:u.unavailable;return(0,ae.jsxs)("div",{className:d?`dp2-quota-bar ${d}`:"dp2-quota-bar","data-size":l,"data-tone":m,"data-known":c?"true":"false","data-stale":o?"true":void 0,"data-disabled":s?"true":void 0,children:[e!==void 0||n!==void 0||v!==void 0?(0,ae.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,ae.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,ae.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(c?`${Math.round(g)}%`:v),o&&n!==void 0?(0,ae.jsx)(ue,{tone:"warn",className:"dp2-quota-bar-badge",children:u.stale}):null]})]}):null,(0,ae.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":c?Math.round(g):void 0,"aria-valuetext":typeof n=="string"?n:v,"aria-label":typeof e=="string"?e:void 0,children:(0,ae.jsx)("div",{className:"dp2-quota-fill","data-tone":m,style:{width:c?`${g}%`:"0%"}})}),t!==void 0?(0,ae.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function Kt({label:e,title:n,percent:t,miniBars:r,tone:i,stale:o=!1,unavailable:s=!1,disabled:l=!1,compact:d=!1,open:u,defaultOpen:c=!1,onOpenChange:g,onRefresh:m,refreshing:v=!1,refreshLabel:p,refreshPlacement:h="footer",onOpenSettings:T,settingsLabel:y,showClose:k=!0,headerAction:_,closeLabel:E,side:z="above",align:f="end",ariaLabel:x,className:w,popoverClassName:L,children:A}){let D=he(),{messages:j}=D,[F,I]=(0,_i.useState)(c),R=u!==void 0,K=R?u:F,U=X=>{R||I(X),g?.(X)},oe=!s&&t!==null&&t!==void 0&&Number.isFinite(t)?jt(t):void 0,P=i??Jn(oe??null,{stale:o,disabled:l}),S=r!==void 0?r.slice(0,5):oe!==void 0?[{percent:oe,tone:P}]:[],M=d===!0||d==="auto"&&D.isMobile&&S.length>0,ne=M&&S.length>0,H=typeof e=="string"?e:typeof n=="string"?n:void 0,ce=x??(ne?H:void 0),_e=(0,ae.jsxs)("button",{type:"button",className:w?`dp2-quota-pill ${w}`:"dp2-quota-pill","data-tone":P,"data-stale":o?"true":void 0,"data-unavailable":s?"true":void 0,"data-compact":M?"true":void 0,disabled:l,"aria-label":ce,title:M?H:void 0,children:[(0,ae.jsx)(Lt,{tone:P}),ne?null:(0,ae.jsx)("span",{className:"dp2-quota-pill-label",children:e}),S.length>0?(0,ae.jsx)("span",{className:"dp2-quota-pill-bars","data-count":S.length,"data-sparse":S.length<=2?"true":void 0,"aria-hidden":"true",children:S.map((X,te)=>{let xe=X.percent!==null&&X.percent!==void 0&&Number.isFinite(X.percent)?jt(X.percent):null,Ge=X.tone??Jn(xe,{disabled:X.disabled});return(0,ae.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":Ge,"data-disabled":X.disabled?"true":void 0,children:(0,ae.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:xe===null?"0%":`${xe}%`}})},`${X.label??"bar"}-${te}`)})}):null,o&&!M?(0,ae.jsx)("span",{className:"dp2-quota-pill-flag",children:j.stale}):null]}),B=m?(0,ae.jsx)(O,{size:"sm",variant:h==="header"&&k?"ghost":"subtle",loading:v,onClick:m,children:v?j.refreshing:p??j.refresh}):null,b=T?(0,ae.jsx)(O,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{U(!1),T()},children:y??j.settings}):null,V=h==="footer"&&B!==null,N=V||b!==null,Q=h==="header"&&B?_!==void 0?(0,ae.jsxs)(ae.Fragment,{children:[_,B]}):B:_;return(0,ae.jsx)(Xe,{contents:!0,children:(0,ae.jsx)(Ci,{trigger:_e,title:n,open:K,onOpenChange:U,closeLabel:E,showClose:k,headerAction:Q,side:z,align:f,className:L?`dp2-quota-popover ${L}`:"dp2-quota-popover",children:(0,ae.jsxs)("div",{className:"dp2-quota-popover-body",children:[A,N?(0,ae.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":b&&V?"true":void 0,children:[b,V?B:null]}):null]})})})}function Mi(e,n={}){let t=n.prefix??[],r=[];for(let[i,o]of Object.entries(e)){let s=[...t,i];o===void 0?r.push({op:"unset",path:s}):r.push({op:"set",path:s,value:o})}return r}async function Gt(e,n,t){if(!e||!e.state.writable)return!1;let r=Mi(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ke=require("react/jsx-runtime"),Ri=require("react");var Ai="settings.section",Oi="settings.section.icon",Pi="plugins.bundle.config";var Bi="plugins.row.config";var Li="conversation.input.right";function zi(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let i=[],o=()=>{for(let s of i.splice(0).toReversed())s()};try{n((s,l)=>{let d=s.name;i.push(r.inject(d,()=>r.register(s,l)))})}catch(s){throw o(),s}return o});return()=>t.dispose()}function lo(e){return typeof e=="function"?e():e}function uo(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let i of t)if(!Object.is(e[i],n[i]))return!1;return!0}function Xn(e,n,t){function r(i){let o=i.useDocumentPortal(),s=i.useDocumentViewport(),l=i.useTheme(p=>p.active.colorScheme),d=i.useMobile(),u=lo(n.messages),[c,g]=(0,Ri.useState)(u),m=c;uo(c,u)||(m=u,g(u));let v=!t&&"close"in i&&typeof i.close=="function"?i.close:void 0;return(0,Ke.jsx)(wi,{portal:o,viewport:s,theme:n.theme??l,locale:n.uiLocale,isMobile:d,embedded:t,close:v,messages:m,children:(0,Ke.jsx)(e,{...i})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function co(e,n,t,r,i){let{id:o,order:s,label:l,priority:d,locale:u,inject:c}=t,g=Xn(r,t,i);return zi(e,m=>m({name:n,id:o,order:s,label:l,priority:d,locale:u,inject:c},g))}function Ht(e,n,t){let{id:r,order:i,label:o,priority:s,locale:l,inject:d,icon:u}=n,c={priority:s,locale:l,inject:d},g=Xn(p=>(0,Ke.jsx)(t,{...p}),n,!1),m=Xn(t,n,!0),v=n.rowKey&&n.summary?Xn(n.summary,n,!0):void 0;return zi(e,p=>{p({name:Ai,id:r,order:i,label:o,...c},g),u&&p({name:Oi,id:r,priority:s},h=>(0,Ke.jsx)(u,{...h})),n.bundleKey&&p({name:Pi,key:n.bundleKey,...c},h=>h.view==="page"?(0,Ke.jsx)(m,{...h,view:"page"}):null),n.rowKey&&p({name:Bi,key:n.rowKey,...c},h=>h.view==="page"?(0,Ke.jsx)(m,{...h,view:"page"}):v?(0,Ke.jsx)(v,{...h,view:"summary"}):null)})}function Wt(e,n,t){return co(e,Li,n,t,!1)}var a=require("react/jsx-runtime"),en="dsh-raccoon",po="/plugins/dsh-raccoon",Oe={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"rule",autoKeepAlive:!0,keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0,autoWinterCheckin:!1,autoCheckinIntervalMinutes:360,autoDailyCheckin:!0,autoDailyCheckinIntervalMinutes:180,autoDesktopSwitchCheckin:!0},generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,effortMap:{}},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[],contextWindowOverride:0,modelContextWindows:{}},debug:{logRequests:!1,logStreamErrors:!0}},Yt=`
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
    `;function fo(){return(0,C.useEffect)(()=>{if(typeof document>"u")return;let e="dsh-raccoon-panel-styles",n=document.getElementById(e);n||(n=document.createElement("style"),n.id=e,document.head.appendChild(n)),n.textContent!==Yt&&(n.textContent=Yt)},[]),(0,a.jsx)("style",{children:Yt})}function qi(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function G(e,{method:n="GET",body:t}={}){let r=await fetch(qi(`${po}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),i=await r.text(),o=null;try{o=i===""?null:JSON.parse(i)}catch{o={error:"bad-json",message:i.slice(0,200)}}if(!r.ok)throw new Error(o?.message??o?.error??`HTTP ${r.status}`);return o}function de(e){return e?e instanceof Error?e.message:String(e):""}function nn(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":new Intl.NumberFormat("zh-CN",{maximumFractionDigits:0}).format(Math.round(e))}function Qt(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<864e5?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:`${Math.floor(n/864e5)} \u5929\u524D`}function Ui(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E\u5230\u671F`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E\u5230\u671F`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E\u5230\u671F`}function tn(e){return!e||e.disabled?!1:e.expiresInSec<=0?!0:/重新登录|登录已失效|令牌已过期|token.*invalid|sign.?in/i.test(String(e.lastError||e.lastAliveMessage||""))}function Jt(e){return e.disabled?{tone:"default",label:"\u5DF2\u505C\u7528",dot:"idle"}:tn(e)?{tone:"error",label:"\u9700\u91CD\u65B0\u767B\u5F55",dot:"err"}:e.lastError?{tone:"error",label:"\u5F02\u5E38",dot:"err"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528",dot:"ok"}:{tone:"ok",label:"\u53EF\u7528",dot:"ok"}}function Se(e){return e.hasRefreshToken?{renewable:!0,label:"\u53EF\u6301\u4E45\u4FDD\u6D3B",tone:"ok",hint:"\u5E26 refresh_token\uFF1A\u63D2\u4EF6\u8FDB\u7A0B\u5E38\u9A7B\u671F\u95F4\u53EF\u81EA\u52A8\u5237\u65B0\u4EE4\u724C\u3001\u957F\u671F\u4FDD\u6D3B\uFF0C\u4E0D\u53D7 30 \u5929\u786C\u8FC7\u671F\u9650\u5236"}:{renewable:!1,label:"\u4EC5 30 \u5929\u6709\u6548",tone:"warn",hint:"\u65E0 refresh_token\uFF08IAM/\u626B\u7801\u4EE4\u724C\uFF09\uFF1A\u4FDD\u6D3B\u53EA\u80FD\u9A8C\u6D3B\u4E0D\u80FD\u7EED\u671F\uFF0C\u7EA6 30 \u5929\u5230\u671F\u540E\u5FC5\u987B\u91CD\u65B0\u767B\u5F55"}}function Ce(e){if(!e)return"\u672A\u77E5\u8D26\u53F7";let n=e.name||e.uid||e.id;return e.remark&&e.phone?`${e.remark} \xB7 ${e.phone}`:e.remark?`${e.remark}\uFF08${n}\uFF09`:e.phone?`${n} \xB7 ${e.phone}`:n}function Fi({auto:e=!0}={}){let[n,t]=(0,C.useState)(null),[r,i]=(0,C.useState)(""),[o,s]=(0,C.useState)(e),l=(0,C.useRef)(!1),d=(0,C.useCallback)(async({force:u=!1}={})=>{if(l.current)return null;l.current=!0,s(!0);try{let c=u?await G("/refresh",{method:"POST"}):await G("/state");return t(c),i(""),c}catch(c){return i(de(c)),null}finally{l.current=!1,s(!1)}},[]);return(0,C.useEffect)(()=>{if(!e)return;d();let u=setInterval(()=>{d()},5*6e4);return u.unref?.(),()=>clearInterval(u)},[e,d]),{state:n,error:r,loading:o,reload:d}}function mo({open:e,onClose:n,onDone:t,initialTab:r="browser"}){let[i,o]=(0,C.useState)(r),[s,l]=(0,C.useState)(!1),[d,u]=(0,C.useState)(null),[c,g]=(0,C.useState)(null),[m,v]=(0,C.useState)(""),[p,h]=(0,C.useState)(""),T=(0,C.useRef)(null),[y,k]=(0,C.useState)(null),[_,E]=(0,C.useState)(""),[z,f]=(0,C.useState)(""),x=(0,C.useRef)(null),[w,L]=(0,C.useState)(""),A=(0,C.useCallback)(()=>{T.current!==null&&(clearInterval(T.current),T.current=null),x.current!==null&&(clearInterval(x.current),x.current=null)},[]),[D,j]=(0,C.useState)(()=>Date.now());(0,C.useEffect)(()=>{if(!y)return;let S=setInterval(()=>j(Date.now()),5e3);return S.unref?.(),()=>clearInterval(S)},[y]);let F=(0,C.useCallback)(()=>{u(null),g(null),v(""),k(null),E(""),f("")},[]);(0,C.useEffect)(()=>(e?(o(r),F()):(A(),c!==null&&G("/login/cancel",{method:"POST",body:{sessionId:c.sessionId}}).catch(()=>null)),A),[e,r,A,F]);let I=(0,C.useCallback)(()=>{A(),c!==null&&G("/login/cancel",{method:"POST",body:{sessionId:c.sessionId}}).catch(()=>null),F(),n()},[n,c,A,F]),R=(0,C.useCallback)(async(S,M="\u767B\u5F55\u6210\u529F")=>{let ne=S?`${S.name||""}${S.phone?`\uFF08${S.phone}\uFF09`:""}`:"";u({kind:"ok",text:`${M}\uFF1A${ne}\uFF0C\u5DF2\u52A0\u5165/\u66F4\u65B0\u5230\u8D26\u53F7\u5217\u8868`}),await t?.()},[t]),K=(0,C.useCallback)(async()=>{l(!0),u(null),v("\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u6388\u6743\u94FE\u63A5\u2026");try{let S=await G("/login/start",{method:"POST"});g(S),v("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u5B8C\u6210\u2026"),A(),T.current=setInterval(async()=>{try{let M=await G(`/login/poll?sessionId=${encodeURIComponent(S.sessionId)}`);M.status==="success"?(A(),g(null),v(""),await R(M.account,"\u6388\u6743\u767B\u5F55\u6210\u529F")):["error","expired","unknown"].includes(M.status)&&(A(),g(null),v(""),u({kind:"error",text:`\u6388\u6743\u767B\u5F55\u5931\u8D25\uFF1A${M.message||M.status}`}))}catch(M){A(),g(null),u({kind:"error",text:`\u67E5\u8BE2\u767B\u5F55\u7ED3\u679C\u5931\u8D25\uFF1A${de(M)}`})}},2e3),T.current.unref?.()}catch(S){u({kind:"error",text:`\u53D1\u8D77\u6388\u6743\u5931\u8D25\uFF1A${de(S)}`})}finally{l(!1)}},[R,A]),U=(0,C.useCallback)(async()=>{if(p.trim()){l(!0),u(null);try{let S=await G("/login/code",{method:"POST",body:{code:p.trim()}});if(S.status!=="success")throw new Error(S.message||"\u6388\u6743\u7801\u6821\u9A8C\u672A\u901A\u8FC7");h(""),await R(S.account,"\u6388\u6743\u7801\u767B\u5F55\u6210\u529F")}catch(S){u({kind:"error",text:`\u6388\u6743\u7801\u767B\u5F55\u5931\u8D25\uFF1A${de(S)}`})}finally{l(!1)}}},[p,R]),oe=(0,C.useCallback)(async()=>{l(!0),u(null);try{let S=await G("/login/qr/start",{method:"POST"});k(S),E(await $i.default.toDataURL(S.content,{margin:1,width:200,errorCorrectionLevel:"M"})),f("\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\u767B\u5F55"),A(),x.current=setInterval(async()=>{try{let M=await G(`/login/qr/poll?sessionId=${encodeURIComponent(S.sessionId)}`);M.status==="success"?(A(),k(null),f(""),await R(M.account,"\u626B\u7801\u767B\u5F55\u6210\u529F")):M.status==="expired"||M.status==="error"||M.status==="unknown"?(A(),k(null),f(""),u({kind:"error",text:`\u626B\u7801\u672A\u5B8C\u6210\uFF1A${M.message||M.status}`})):M.message&&f(M.message)}catch(M){A(),f(""),u({kind:"error",text:`\u626B\u7801\u8F6E\u8BE2\u5931\u8D25\uFF1A${de(M)}`})}},S.pollIntervalMs??2e3),x.current.unref?.()}catch(S){u({kind:"error",text:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${de(S)}`})}finally{l(!1)}},[R,A]),P=(0,C.useCallback)(async()=>{l(!0),u(null);try{let S=await G("/accounts/import",{method:"POST",body:{text:w}}),M=S.imported?.length??0,ne=S.failed??[];await G("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await t?.(),M>0?(L(""),u({kind:ne.length>0?"warn":"ok",text:`\u6210\u529F\u5BFC\u5165 ${M} \u4E2A\u8D26\u53F7${ne.length?`\uFF1B\u5931\u8D25 ${ne.length} \u4E2A\uFF1A${ne.map(H=>H.message).join("\uFF1B")}`:""}`})):u({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${ne.map(H=>H.message).join("\uFF1B")||"\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u8D26\u53F7"}`})}catch(S){u({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${de(S)}`})}finally{l(!1)}},[w,t]);return(0,a.jsx)(Qn,{open:e,onOpenChange:S=>{S||I()},title:"\u6DFB\u52A0\u8D26\u53F7",size:"md",footer:(0,a.jsxs)(Y,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,a.jsx)(Z,{size:"xs",tone:"muted",children:"\u540C\u4E00\u4E2A\u624B\u673A\u53F7/UID \u91CD\u590D\u767B\u5F55\u4F1A\u81EA\u52A8\u8986\u76D6\u65E7\u51ED\u636E\uFF0C\u4E0D\u4F1A\u91CD\u590D\u5EFA\u53F7"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:I,children:"\u5173\u95ED"})]}),children:(0,a.jsxs)(le,{gap:"0.8rem",className:"rc-scope",children:[(0,a.jsx)(Yn,{ariaLabel:"\u6DFB\u52A0\u8D26\u53F7\u65B9\u5F0F",value:i,options:[{value:"browser",label:"\u6D4F\u89C8\u5668\u6388\u6743"},{value:"qr",label:"\u5FAE\u4FE1\u626B\u7801"},{value:"import",label:"\u5BFC\u5165\u51ED\u636E JSON"}],onChange:S=>{A(),g(null),k(null),u(null),o(S)}}),i==="browser"?(0,a.jsxs)(le,{gap:"0.7rem",children:[(0,a.jsx)(Z,{size:"sm",tone:"muted",children:"\u6253\u5F00\u5B98\u65B9\u6388\u6743\u9875\uFF0C\u7528\u624B\u673A\u53F7\u6216\u5FAE\u4FE1\u767B\u5F55\uFF1B\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u8DF3\u56DE\u63D2\u4EF6\uFF0C\u81EA\u52A8\u56DE\u663E\u624B\u673A\u53F7\u3002"}),(0,a.jsxs)(Y,{gap:"0.5rem",wrap:!0,children:[(0,a.jsx)(O,{size:"sm",variant:"primary",loading:s,onClick:()=>{K()},children:c?"\u91CD\u65B0\u53D1\u8D77\u6388\u6743":"\u5F00\u59CB\u6D4F\u89C8\u5668\u6388\u6743"}),c?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(c.authorizeUrl,"_blank","noopener"),children:"\u624B\u52A8\u6253\u5F00\u6388\u6743\u9875"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>{G("/login/cancel",{method:"POST",body:{sessionId:c.sessionId}}).catch(()=>null),A(),g(null),v("\u5DF2\u53D6\u6D88\u672C\u6B21\u6388\u6743")},children:"\u53D6\u6D88"})]}):null]}),m!==""?(0,a.jsx)(Le,{kind:"info",title:m}):null,c?(0,a.jsx)(Z,{mono:!0,size:"xs",wrap:"anywhere",children:c.authorizeUrl}):null,(0,a.jsx)(Ie,{title:"\u6388\u6743\u9875\u6253\u4E0D\u5F00\u65F6\uFF1A\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801",children:(0,a.jsxs)(le,{gap:"0.4rem",children:[(0,a.jsx)(Vn,{rows:2,value:p,spellCheck:!1,placeholder:"\u7C98\u8D34\u56DE\u8C03 URL \u6216\u5176\u4E2D\u7684 code",onChange:S=>h(S.target.value)}),(0,a.jsx)(Y,{children:(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:!p.trim(),loading:s,onClick:()=>{U()},children:"\u63D0\u4EA4\u6388\u6743\u7801"})})]})})]}):null,i==="qr"?(0,a.jsxs)(le,{gap:"0.6rem",align:"start",children:[(0,a.jsx)(Z,{size:"sm",tone:"muted",children:"\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u901A\u5E38\u53EA\u7B7E\u53D1\u77ED\u671F\u4EE4\u724C\uFF08\u65E0 refresh token\uFF09\uFF0C\u8FC7\u671F\u540E\u9700\u8981\u91CD\u65B0\u626B\u7801\uFF0C\u754C\u9762\u4F1A\u660E\u786E\u6807\u51FA\u300C\u9700\u91CD\u65B0\u767B\u5F55\u300D\u3002"}),(0,a.jsx)(O,{size:"sm",variant:"primary",loading:s,onClick:()=>{oe()},children:y?"\u6362\u4E2A\u4E8C\u7EF4\u7801":"\u83B7\u53D6\u5FAE\u4FE1\u4E8C\u7EF4\u7801"}),y?(0,a.jsxs)(Y,{gap:"0.8rem",align:"center",wrap:!0,children:[_?(0,a.jsx)("img",{src:_,width:180,height:180,alt:"\u5FAE\u4FE1\u767B\u5F55\u4E8C\u7EF4\u7801"}):null,(0,a.jsxs)(le,{gap:"0.3rem",children:[(0,a.jsx)(Z,{size:"sm",children:z}),(0,a.jsxs)(Z,{size:"xs",tone:"muted",children:[Math.max(0,Math.round((y.expiresAt-D)/1e3))," \u79D2\u5185\u6709\u6548"]})]})]}):null]}):null,i==="import"?(0,a.jsxs)(le,{gap:"0.5rem",children:[(0,a.jsxs)(Z,{size:"sm",tone:"muted",children:["\u652F\u6301\u672C\u63D2\u4EF6\u5BFC\u51FA\u683C\u5F0F\u3001platform-accounts\uFF08\u542B IAM \u4EE4\u724C\uFF09\u6216\u5355\u4E2A ",'{ "access_token": "..." }',"\u3002\u5BFC\u5165\u540E\u81EA\u52A8\u8865\u53D6\u624B\u673A\u53F7\u3002"]}),(0,a.jsx)(Vn,{rows:6,value:w,spellCheck:!1,placeholder:'[{"credential":{"access_token":"..."}}]',onChange:S=>L(S.target.value)}),(0,a.jsx)(Y,{children:(0,a.jsx)(O,{size:"sm",variant:"primary",loading:s,disabled:w.trim()==="",onClick:()=>{P()},children:"\u5BFC\u5165\u8D26\u53F7"})})]}):null,d?(0,a.jsx)(Le,{kind:d.kind,title:d.text}):null]})})}function go({account:e,onClose:n,onSaved:t}){let[r,i]=(0,C.useState)(e?.remark||""),[o,s]=(0,C.useState)(!1),[l,d]=(0,C.useState)("");if((0,C.useEffect)(()=>{i(e?.remark||""),d("")},[e]),!e)return null;let u=async c=>{s(!0),d("");try{let g=String(c??"").trim();await G(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"remark",remark:g}}),await t?.(),n()}catch(g){d(de(g))}finally{s(!1)}};return(0,a.jsx)(Qn,{open:!!e,onOpenChange:c=>{c||n()},title:`\u5907\u6CE8 \xB7 ${e.name||e.uid}`,size:"sm",footer:(0,a.jsxs)(Y,{between:!0,gap:"0.5rem",children:[(0,a.jsx)(O,{size:"sm",variant:"ghost",disabled:o||!e.remark,onClick:()=>{u("")},children:"\u6E05\u9664\u5907\u6CE8"}),(0,a.jsxs)(Y,{gap:"0.5rem",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:o,onClick:n,children:"\u53D6\u6D88"}),(0,a.jsx)(O,{size:"sm",variant:"primary",loading:o,onClick:()=>{u(r.trim())},children:"\u4FDD\u5B58"})]})]}),children:(0,a.jsxs)(le,{gap:"0.5rem",children:[(0,a.jsxs)(Z,{size:"sm",tone:"muted",children:["\u624B\u673A\u53F7\uFF1A",e.phone||"\u672A\u83B7\u53D6\u5230","\uFF08\u5907\u6CE8\u7528\u6765\u6807\u8BB0\u662F\u8C01\u7684\u53F7\uFF0C\u6BD4\u5982\u300C\u6211\u7684\u5927\u53F7\u300D\u300C\u540C\u4E8BB\u300D\uFF09"]}),(0,a.jsx)(Be,{value:r,maxLength:60,placeholder:"\u586B\u5199\u4FBF\u4E8E\u8BC6\u522B\u7684\u5907\u6CE8\uFF0C\u6700\u591A 60 \u5B57",onChange:c=>i(c.target.value),onKeyDown:c=>{c.key==="Enter"&&!o&&(c.preventDefault(),u(r.trim()))}}),l?(0,a.jsx)(Z,{size:"sm",tone:"error",children:l}):null]})})}function ho({account:e,state:n,onClose:t,onAction:r,busyAction:i,onRefreshPhone:o,phoneBusy:s}){let[l,d]=(0,C.useState)(null),[u,c]=(0,C.useState)(""),[g,m]=(0,C.useState)("");if(!e)return null;let v=Jt(e),p=e.quota?.packages??[],h=async()=>{c("");try{let y=await G(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"bills"}});d(y.bills??[])}catch(y){c(de(y))}},T=async()=>{c(""),m("");try{let y=await G("/accounts/export",{method:"POST",body:{ids:[e.id]}});m(y.path||"\u5DF2\u5BFC\u51FA")}catch(y){c(`\u5BFC\u51FA\u5931\u8D25\uFF1A${de(y)}`)}};return(0,a.jsx)(Qn,{open:!!e,onOpenChange:y=>{y||t()},title:Ce(e),size:"md",footer:(0,a.jsxs)(Y,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>{h()},children:"\u67E5\u770B\u6700\u8FD1\u8D26\u5355"}),(0,a.jsxs)(Y,{gap:"0.5rem",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:s,onClick:()=>{o(e)},children:"\u540C\u6B65\u624B\u673A\u53F7/\u6635\u79F0"}),(0,a.jsx)(O,{size:"sm",variant:"primary",onClick:t,children:"\u5B8C\u6210"})]})]}),children:(0,a.jsxs)(le,{gap:"0.8rem",className:"rc-scope",children:[(0,a.jsxs)(le,{gap:"0.35rem",children:[(0,a.jsxs)(Y,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,a.jsx)(ue,{tone:v.tone,children:v.label}),(0,a.jsx)(ue,{tone:Se(e).tone,children:Se(e).label}),(0,a.jsx)(ue,{children:e.source}),e.orgCode?(0,a.jsxs)(ue,{tone:"brand",children:["\u4F01\u4E1A ",e.orgCode]}):null]}),(0,a.jsx)(ze,{label:"\u624B\u673A\u53F7",value:e.phone||"\u4E0A\u6E38\u672A\u8FD4\u56DE\uFF08\u53EF\u586B\u5907\u6CE8\u8BC6\u522B\uFF09"}),(0,a.jsx)(ze,{label:"\u6635\u79F0 / UID",value:`${e.name||"\u2014"} / ${e.uid||e.id}`}),e.remark?(0,a.jsx)(ze,{label:"\u5907\u6CE8",value:e.remark}):null,(0,a.jsx)(ze,{label:"\u4EE4\u724C\u6709\u6548\u671F",value:`${Ui(e.expiresInSec)}\uFF08${Se(e).label}\uFF09`}),(0,a.jsx)(Z,{size:"xs",tone:Se(e).renewable?"muted":"warn",children:Se(e).hint}),e.lastError?(0,a.jsx)(Le,{kind:"error",title:e.lastError}):null]}),(0,a.jsxs)(le,{gap:"0.4rem",children:[(0,a.jsx)(Z,{size:"sm",weight:"semibold",children:"\u79EF\u5206\u4E0E\u6743\u76CA"}),(0,a.jsx)(ze,{label:"\u5F53\u524D\u53EF\u7528\u79EF\u5206",value:nn(e.quota?.balance)}),p.map(y=>(0,a.jsx)(ze,{label:y.name,value:nn(y.total)},y.name)),l!==null?l.length>0?(0,a.jsx)(le,{gap:"0.2rem",children:l.slice(0,6).map((y,k)=>(0,a.jsx)(ze,{label:y.event||y.type||"\u79EF\u5206\u53D8\u52A8",value:`${y.points>0?"+":""}${y.points}`},`${y.id}-${k}`))}):(0,a.jsx)(Z,{size:"xs",tone:"muted",children:"\u8FD1\u671F\u6682\u65E0\u8D26\u5355\u8BB0\u5F55"}):null,u?(0,a.jsx)(Z,{size:"xs",tone:"error",children:u}):null,g?(0,a.jsx)(Le,{kind:"ok",title:`\u5DF2\u5BFC\u51FA\u5230\u672C\u673A\u6587\u4EF6\uFF1A${g}`}):null]}),(0,a.jsxs)(le,{gap:"0.4rem",children:[(0,a.jsx)(Z,{size:"sm",weight:"semibold",children:"\u8BE5\u8D26\u53F7\u7EF4\u62A4\u64CD\u4F5C"}),(0,a.jsxs)("div",{className:"rc-modal-actions",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:i==="quota",onClick:()=>r(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:i==="test",onClick:()=>r(e,"test"),children:"\u6D4B\u8BD5\u5BF9\u8BDD"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:i==="keepalive",onClick:()=>r(e,"keepalive"),children:"\u7ACB\u5373\u4FDD\u6D3B"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:i==="refresh",onClick:()=>r(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:i==="mobile-grant",onClick:()=>r(e,"mobile-grant"),children:"\u9886\u79FB\u52A8\u7AEF\u767B\u5F55\u5956\u52B1"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:i==="models",onClick:()=>r(e,"models"),children:"\u5237\u65B0\u6A21\u578B\u76EE\u5F55"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>{T()},children:"\u5BFC\u51FA\u51ED\u636E"})]})]}),(0,a.jsxs)(Y,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:i==="select",onClick:()=>{Promise.resolve(r(e,"select")).then(()=>t())},children:"\u56FA\u5B9A\u7528\u6B64\u8D26\u53F7\uFF08\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF09"}),(0,a.jsxs)(Y,{gap:"0.5rem",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:i==="toggle",onClick:()=>r(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528\u6B64\u8D26\u53F7":"\u505C\u7528\u6B64\u8D26\u53F7"}),(0,a.jsx)(Pt,{size:"sm",variant:"danger",label:"\u5220\u9664\u8D26\u53F7",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:i==="remove",onConfirm:()=>{Promise.resolve(r(e,"remove")).then(()=>t())}})]})]})]})})}function vo(){return(0,a.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:(0,a.jsx)("path",{d:"M10.8 2.6l2.6 2.6-7.6 7.6-3.2.6.6-3.2 7.6-7.6zM9.6 3.8l2.6 2.6",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function bo({account:e,overview:n,onTogglePool:t,onEditRemark:r}){let i=Jt(e),o=e.inPool!==!1,s=e.remark||e.name||e.uid||e.id,l=n?.calendar;return(0,a.jsxs)("div",{className:"rc-cell",children:[(0,a.jsxs)("div",{className:"rc-id-line",children:[(0,a.jsx)("input",{type:"checkbox",checked:o,"aria-label":`\u52FE\u9009 ${Ce(e)} \u53C2\u4E0E\u8D26\u53F7\u6C60`,onChange:d=>t(e,d.target.checked)}),(0,a.jsx)("span",{className:`rc-dot ${i.dot==="ok"?"rc-dot-ok":i.dot==="warn"?"rc-dot-warn":i.dot==="err"?"rc-dot-err":""}`,title:i.label}),(0,a.jsx)("span",{className:"rc-name",title:e.name,children:s}),(0,a.jsx)("button",{type:"button",className:"rc-pencil",title:"\u7F16\u8F91\u5907\u6CE8","aria-label":`\u7F16\u8F91\u5907\u6CE8 ${s}`,onClick:()=>r(e),children:(0,a.jsx)(vo,{})})]}),(0,a.jsxs)("div",{className:"rc-id-line",children:[e.phone?(0,a.jsx)("span",{className:"rc-phone",children:e.phone}):(0,a.jsx)("span",{className:"rc-faint",children:"\u672A\u83B7\u53D6\u624B\u673A\u53F7"}),e.remark&&e.name?(0,a.jsxs)("span",{className:"rc-faint",children:["\xB7 ",e.name]}):null,tn(e)?(0,a.jsx)(ue,{tone:"error",children:"\u9700\u91CD\u65B0\u767B\u5F55"}):e.disabled?(0,a.jsx)(ue,{tone:"default",children:"\u5DF2\u505C\u7528"}):null]})]})}function xo({settings:e,state:n,error:t,loading:r,reload:i,busyMap:o,onAccountAction:s,onBatchRun:l,onTogglePool:d,onPool:u,onKeepAlive:c,notice:g,setNotice:m,setBusyMap:v,overviewMap:p,onRefreshOverview:h,overviewLoading:T}){let y=n?.accounts??[],k=n?.totals??{points:0,accounts:0,usable:0},_=e.value.accounts?.autoKeepAlive!==!1,E=n?.pool?.poolEnabled!==!1,[z,f]=(0,C.useState)(!1),[x,w]=(0,C.useState)("browser"),[L,A]=(0,C.useState)(""),[D,j]=(0,C.useState)(""),[F,I]=(0,C.useState)(""),K=y.filter(b=>b.inPool!==!1).map(b=>b.id),U=y.length>0&&K.length===y.length,[oe,P]=(0,C.useState)(!1),S=async b=>{let V=y.filter(N=>b?N.inPool===!1:N.inPool!==!1).map(N=>N.id);if(V.length!==0){P(!0);try{await G("/accounts/batch",{method:"POST",body:{ids:V,action:b?"in-pool":"out-pool"}}),await i()}catch(N){m({kind:"error",text:`\u6279\u91CF\u52FE\u9009\u5931\u8D25\uFF1A${de(N)}`})}finally{P(!1)}}},M=y.find(b=>b.id===L)||null,ne=y.find(b=>b.id===D)||null,H=(0,C.useCallback)(async b=>{I(b.id);try{let V=await G(`/account/${encodeURIComponent(b.id)}`,{method:"POST",body:{action:"sync-info"}});V.account?.phone?m({kind:"ok",text:`\u5DF2\u83B7\u53D6\u624B\u673A\u53F7\uFF1A${V.account.phone}`}):m({kind:"warn",text:"\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u624B\u673A\u53F7\uFF0C\u8BF7\u7528\u300C\u5907\u6CE8\u300D\u6807\u8BB0\u8BE5\u8D26\u53F7"}),await i({force:!0})}catch(V){m({kind:"error",text:`\u540C\u6B65\u5931\u8D25\uFF08\u53EF\u80FD\u9700\u91CD\u65B0\u767B\u5F55\uFF09\uFF1A${de(V)}`})}finally{I("")}},[i,m]),ce=async b=>{await l([b.id],`\u6B63\u5728\u7ED9\u300C${Ce(b)}\u300D\u6267\u884C\u793E\u533A\u6253\u5361\u2026`)},_e=b=>b.disabled?(0,a.jsxs)(Y,{gap:"0.4rem",align:"center",wrap:!0,children:[(0,a.jsx)("span",{className:"rc-faint",children:"\u5DF2\u505C\u7528\uFF0C\u4E0D\u53C2\u4E0E\u8BF7\u6C42"}),(0,a.jsxs)(ue,{tone:Se(b).tone,title:Se(b).hint,children:[Se(b).label,Se(b).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}):tn(b)?(0,a.jsx)("span",{className:"rc-err-text",title:b.lastError||"",children:b.expiresInSec<=0?"\u4EE4\u724C\u5DF2\u8FC7\u671F \xB7 \u9700\u91CD\u65B0\u767B\u5F55":(b.lastError||"\u9700\u91CD\u65B0\u767B\u5F55").slice(0,34)}):b.lastError?(0,a.jsx)("span",{className:"rc-warn-text",title:b.lastError,children:b.lastError.slice(0,34)}):(0,a.jsxs)(Y,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,a.jsxs)("span",{className:"rc-ok-text",children:["\u2713 \u53EF\u7528",b.lastAliveAt?` \xB7 \u4FDD\u6D3B\u4E8E ${Qt(b.lastAliveAt*1e3)}`:""]}),(0,a.jsxs)(ue,{tone:Se(b).tone,title:Se(b).hint,children:[Se(b).label,Se(b).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}),B=b=>{let V=p[b.id],N=V?.daily,Q=V?.calendar;return(0,a.jsxs)("div",{className:"rc-stamps",children:[(0,a.jsxs)("span",{children:["\u6253\u5361\uFF1A",Q===void 0?(0,a.jsx)("span",{className:"rc-faint",children:"\u2026"}):Q.done?(0,a.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",Q.consecutiveDays?` ${Q.consecutiveDays}\u5929`:""]}):Q.activityStatus==="active"?(0,a.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,a.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u59CB/\u5DF2\u7ED3\u675F"})]}),(0,a.jsxs)("span",{children:["\u7B7E\u5230\uFF1A",N===void 0?(0,a.jsx)("span",{className:"rc-faint",children:"\u2026"}):N.status==="claimed"?(0,a.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886"}):N.claimable?(0,a.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886",N.points||300]}):(0,a.jsx)("span",{className:"rc-faint",children:"\u4E0D\u53EF\u9886"})]})]})};return(0,a.jsxs)(le,{gap:"0.9rem",className:"rc-wrap",children:[t!==""?(0,a.jsx)(Le,{kind:"error",title:`\u8BFB\u53D6\u8D26\u53F7\u5931\u8D25\uFF1A${t}`}):null,(0,a.jsx)("div",{className:"rc-card rc-card-tint",children:(0,a.jsxs)(le,{gap:"0.6rem",children:[(0,a.jsxs)(Y,{between:!0,wrap:!0,align:"center",gap:"0.6rem",children:[(0,a.jsxs)(Y,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,a.jsx)(we,{checked:E,"aria-label":"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7",onChange:b=>u({enabled:b})}),(0,a.jsx)("span",{className:"rc-title",children:"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7"}),(0,a.jsx)(ue,{tone:E?"brand":"default",children:E?"\u81EA\u52A8\u6311\u53F7":"\u56FA\u5B9A\u5F53\u524D\u9009\u7528"})]}),(0,a.jsxs)(Y,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,a.jsxs)(ue,{tone:"ok",children:["\u53EF\u6301\u4E45\u4FDD\u6D3B ",y.filter(b=>b.hasRefreshToken).length]}),(0,a.jsxs)(ue,{tone:"warn",children:["\u4EC5 30 \u5929\u6709\u6548 ",y.filter(b=>!b.hasRefreshToken).length]}),(0,a.jsxs)(Z,{size:"xs",tone:"muted",children:[nn(k.points)," \u5206 \xB7 ",k.usable,"/",k.accounts," \u53EF\u7528"]})]})]}),(0,a.jsx)(Z,{size:"sm",tone:"muted",children:E?"\u5F00\u542F\u540E\u6BCF\u6B21\u8BF7\u6C42\u5728\u52FE\u9009\u4E86\u300C\u53C2\u4E0E\u8D26\u53F7\u6C60\u300D\u7684\u53EF\u7528\u8D26\u53F7\u91CC\u81EA\u52A8\u8F6E\u6362\uFF1B\u5173\u95ED\u540E\u56FA\u5B9A\u7528\u4F60\u9009\u4E2D\u7684\u90A3\u4E2A\u8D26\u53F7\u3002":"\u5DF2\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF1A\u56FA\u5B9A\u4F7F\u7528\u300C\u5F53\u524D\u9009\u7528\u300D\u8D26\u53F7\u3002"}),(0,a.jsxs)(Y,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,a.jsxs)(Y,{gap:"0.5rem",align:"center",children:[(0,a.jsx)(we,{checked:_,"aria-label":"\u81EA\u52A8\u4FDD\u6D3B",onChange:async b=>{await e.setField("accounts",{...e.value.accounts??Oe.accounts,autoKeepAlive:b}),await i()}}),(0,a.jsx)(Z,{size:"sm",children:"\u4EE4\u724C\u81EA\u52A8\u4FDD\u6D3B"}),(0,a.jsxs)("span",{className:"rc-faint",children:["\u6BCF ",e.value.accounts?.keepAliveMinutes??30," \u5206\u949F \xB7 \u4EC5\u5BF9\u53EF\u6301\u4E45\u4FDD\u6D3B\u8D26\u53F7\u751F\u6548"]})]}),(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:!_,loading:o.__keepalive,onClick:c,children:"\u7ACB\u5373\u4FDD\u6D3B\u5168\u90E8"})]})]})}),(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"rc-list-head",children:[(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"rc-title",children:["\u672C\u6C60\u8D26\u53F7\uFF08",y.length,"\uFF09"]}),(0,a.jsx)("div",{className:"rc-sub",children:"\u52FE\u9009\u6846\u540C\u65F6\u51B3\u5B9A\u300C\u53C2\u4E0E\u8F6E\u6362\u300D\u548C\u300C\u4E0B\u65B9\u6279\u91CF\u64CD\u4F5C\u300D\u7684\u8D26\u53F7\u96C6\u5408"})]}),(0,a.jsxs)(Y,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,a.jsx)(O,{size:"sm",variant:"primary",onClick:()=>{w("browser"),f(!0)},children:"\u6DFB\u52A0\u8D26\u53F7"}),(0,a.jsxs)(Z,{size:"sm",tone:"muted",children:["\u5DF2\u52FE ",K.length," / ",y.length]}),(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:oe,onClick:()=>{S(!U)},children:U?"\u5168\u4E0D\u9009":"\u5168\u9009"})]})]}),(0,a.jsxs)("div",{className:"rc-batch-bar",children:[(0,a.jsxs)("div",{className:"rc-batch-left",children:[(0,a.jsx)(O,{size:"sm",variant:"primary",disabled:y.length===0||K.length===0||!!o.__batchTest,loading:!!o.__batchCheckin,onClick:()=>l(K,"\u6B63\u5728\u6309\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u7B7E\u5230\u4E0E\u793E\u533A\u6253\u5361\u2026"),children:"\u7B7E\u5230\u52FE\u9009\u7684\u8D26\u53F7"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:y.length===0||K.length===0||!!o.__batchCheckin,loading:!!o.__batchTest,onClick:()=>l(K,null,"test"),children:"\u6D4B\u8BD5\u52FE\u9009\u7684\u8D26\u53F7"})]}),(0,a.jsxs)("div",{className:"rc-batch-right",children:[(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:T,onClick:h,children:"\u5237\u65B0\u72B6\u6001"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:r,onClick:()=>{i({force:!0})},children:"\u540C\u6B65\u79EF\u5206"})]})]}),o.__batchCheckin&&o.__progressText?(0,a.jsx)(Le,{kind:"info",title:o.__progressText}):null,y.length===0?(0,a.jsx)(yn,{title:"\u8FD8\u6CA1\u6709\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u70B9\u4E0B\u65B9\u300C\u6DFB\u52A0\u8D26\u53F7\u300D\u7528\u6D4F\u89C8\u5668\u6388\u6743\u6216\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u4E00\u6B21\uFF0C\u624B\u673A\u53F7\u4F1A\u81EA\u52A8\u663E\u793A\u5728\u8D26\u53F7\u884C\u91CC\u3002"}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"rc-legend",children:[(0,a.jsx)("span",{children:"\u8D26\u53F7\uFF08\u52FE\u9009\u53C2\u4E0E\u8F6E\u6362\u4E0E\u6279\u91CF\u7B7E\u5230\uFF09"}),(0,a.jsx)("span",{children:"\u72B6\u6001 \xB7 \u4ECA\u65E5\u6253\u5361/\u7B7E\u5230 \xB7 \u64CD\u4F5C"})]}),(0,a.jsx)("div",{className:"rc-table rc-table-attached",children:y.map(b=>{let V=b.quota?.balance,N=p[b.id]?.calendar;return(0,a.jsxs)("div",{className:`rc-row${n?.pool?.selectedId===b.id?" rc-row-selected":""}${b.disabled?" rc-row-disabled":""}`,children:[(0,a.jsx)(bo,{account:b,overview:p[b.id],onTogglePool:d,onEditRemark:X=>j(X.id)}),(0,a.jsxs)("div",{className:"rc-cell",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{className:"rc-pts",children:nn(V)})," ",(0,a.jsx)("span",{className:"rc-faint",children:"\u5206"})]}),(0,a.jsx)("div",{className:b.expiresInSec<=0?"rc-err-text":b.hasRefreshToken?"rc-faint":"rc-warn-text",title:Se(b).hint,children:Ui(b.expiresInSec)})]}),(0,a.jsxs)("div",{className:"rc-cell",children:[_e(b),B(b)]}),(0,a.jsxs)("div",{className:"rc-row-actions",children:[tn(b)?(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>{w("browser"),f(!0)},children:"\u91CD\u65B0\u767B\u5F55"}):null,tn(b)?null:(0,a.jsx)(O,{size:"sm",variant:N?.done?"ghost":"subtle",disabled:b.disabled||N?.done||!!o.__batchCheckin,loading:o.__rowCheckinId===b.id||!1,title:`\u7ED9 ${Ce(b)} \u6267\u884C\u793E\u533A\u6253\u5361`,onClick:()=>{ce(b)},children:N?.done?"\u5DF2\u6253\u5361":"\u6253\u5361"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",disabled:b.disabled||!!o.__batchTest,loading:o[`${b.id}:test`]===!0,onClick:()=>s(b,"test"),children:"\u6D4B\u8BD5"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>A(b.id),children:"\u8BE6\u60C5"})]})]},b.id)})})]}),(0,a.jsxs)("div",{className:"rc-bottom-bar",children:[(0,a.jsxs)(Y,{gap:"0.4rem",wrap:!0,children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>{w("qr"),f(!0)},children:"\u5FAE\u4FE1\u626B\u7801"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>{w("import"),f(!0)},children:"\u5BFC\u5165\u8D26\u53F7"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:o.__adopt,onClick:async()=>{v(b=>({...b,__adopt:!0}));try{let V=(await G("/accounts/adopt-desktop",{method:"POST"})).account;await G("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),m({kind:"ok",text:`\u5DF2\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\uFF1A${V?.name||""}${V?.phone?`\uFF08${V.phone}\uFF09`:""}`}),await i({force:!0})}catch(b){m({kind:"error",text:`\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\u5931\u8D25\uFF1A${de(b)}`})}finally{v(b=>({...b,__adopt:!1}))}},children:"\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165"}),(0,a.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>{(async()=>{try{let b=await G("/accounts/export",{method:"POST",body:{}});m({kind:"ok",text:`\u5DF2\u5BFC\u51FA ${b.count} \u4E2A\u8D26\u53F7\u5230\u672C\u673A\uFF1A${b.path}`})}catch(b){m({kind:"error",text:`\u5BFC\u51FA\u5931\u8D25\uFF1A${de(b)}`})}})()},children:"\u5BFC\u51FA\u8D26\u53F7"})]}),(0,a.jsx)(Z,{size:"xs",tone:"muted",children:r?"\u540C\u6B65\u4E2D\u2026":Qt(n?.lastSyncAt)})]})]}),(0,a.jsx)(mo,{open:z,initialTab:x,onClose:()=>f(!1),onDone:async()=>{await G("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await i({force:!0}),await h()}}),(0,a.jsx)(go,{account:ne,onClose:()=>j(""),onSaved:async()=>{await i()}}),(0,a.jsx)(ho,{account:M,state:n,busyMap:o,busyAction:M&&Object.keys(o).find(b=>b.startsWith(`${M.id}:`)&&o[b])?.split(":")[1]||"",onClose:()=>A(""),onAction:s,onRefreshPhone:H,phoneBusy:!!(M&&F===M.id)})]})}function wo({state:e,reload:n,settings:t,setNotice:r}){let i=e?.accounts??[],[o,s]=(0,C.useState)({accounts:[],auto:null}),[l,d]=(0,C.useState)(!1),[u,c]=(0,C.useState)(""),[g,m]=(0,C.useState)({}),v=Ee(t,"accounts"),p="2026-winter",h=(0,C.useCallback)(async()=>{d(!0);try{s(await G(`/checkin/overview?activityCode=${encodeURIComponent(p)}`))}catch(f){r?.({kind:"error",text:`\u8BFB\u53D6\u7B7E\u5230\u72B6\u6001\u5931\u8D25\uFF1A${de(f)}`})}finally{d(!1)}},[p,r]);(0,C.useEffect)(()=>{h()},[h]);let T=(0,C.useCallback)(async(f,{includeCommunity:x=!0,includeDaily:w=!1,kind:L="community"}={})=>{let A=f.length===1?`${f[0]}:${L}`:`__all:${L}`;c(A);try{let D=await G("/checkin/desktop-auto",{method:"POST",body:{accountIds:f,activityCode:p,includeDaily:w,includeCommunity:x,force:!0}}),j=(D.results??[]).map(F=>{let I=[];return F.community&&I.push(F.community.ok?F.community.already?"\u793E\u533A\u5DF2\u6253\u8FC7\u5361":"\u793E\u533A\u6253\u5361\u6210\u529F":`\u793E\u533A\u672A\u6210\u529F\uFF1A${F.community.message}`),F.daily&&I.push(F.daily.status==="claimed"?"\u79EF\u5206\u5DF2\u9886":F.daily.message),`${F.label}\uFF1A${I.join("\uFF1B")}`});m(F=>{let I={...F};for(let R of D.results??[])I[R.id]=x?R.community?.message||"":R.daily?.message||"";return I}),j.length===0?r?.({kind:"info",text:D.reason||"\u672C\u6B21\u6CA1\u6709\u9700\u8981\u6267\u884C\u7684\u8D26\u53F7"}):r?.({kind:D.ok?"ok":"warn",text:j.join(`
    `)}),await h(),await n()}catch(D){r?.({kind:"error",text:`\u6267\u884C\u5931\u8D25\uFF1A${de(D)}`})}finally{c("")}},[p,h,n,r]),y=async(f,x)=>{c(x?`${f.id}:captcha`:`${f.id}:popup`);try{let w=await G(`/account/${encodeURIComponent(f.id)}`,{method:"POST",body:{action:"claim-daily",captchaParam:x||""}});r?.({kind:w.status==="claimed"?"ok":"warn",text:`${Ce(f)}\uFF1A${w.message}`}),await h(),await n({force:!0})}catch(w){r?.({kind:"error",text:`${Ce(f)} \u9886\u53D6\u5931\u8D25\uFF1A${de(w)}`})}finally{c("")}},k=(0,C.useMemo)(()=>{let f={};for(let x of o.accounts||[])f[x.id]=x;return f},[o]),_=i.filter(f=>!f.disabled).length,E=i.filter(f=>k[f.id]?.calendar?.done).length,z=i.filter(f=>k[f.id]?.daily?.status==="claimed").length;return(0,a.jsxs)(le,{gap:"0.9rem",className:"rc-wrap",children:[(0,a.jsx)("div",{className:"rc-card rc-card-tint",children:(0,a.jsxs)(le,{gap:"0.6rem",children:[(0,a.jsxs)(Y,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,a.jsxs)(Y,{gap:"0.5rem",align:"center",children:[(0,a.jsx)(we,{checked:v.autoDailyCheckin!==!1,"aria-label":"\u81EA\u52A8\u79EF\u5206\u7B7E\u5230",onChange:f=>{t.setField("accounts",{...v,autoDailyCheckin:f})}}),(0,a.jsx)("span",{className:"rc-title",children:"\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230\uFF08300 \u5206\uFF09"})]}),(0,a.jsxs)(Y,{gap:"0.4rem",wrap:!0,children:[(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:l,onClick:()=>{h()},children:"\u5237\u65B0\u72B6\u6001"}),(0,a.jsx)(O,{size:"sm",variant:"primary",loading:u==="__all:daily",disabled:_===0,onClick:()=>{T(i.filter(f=>!f.disabled).map(f=>f.id),{includeDaily:!0,includeCommunity:!1,kind:"daily"})},children:"\u5168\u90E8\u9886\u53D6\u79EF\u5206"})]})]}),(0,a.jsx)(Z,{size:"sm",tone:"muted",children:"\u53EA\u9886\u53D6\u6BCF\u65E5 300 \u79EF\u5206\uFF1A\u5207\u5230\u8BE5\u8D26\u53F7\u5728\u5BA2\u6237\u7AEF\u70B9\u300C\u9886\u53D6\u79EF\u5206\u300D\u5F39\u7A97\u5E76\u81EA\u52A8\u8FC7\u6ED1\u5757\uFF0C\u4E0D\u53D1\u9001\u4EFB\u4F55\u6848\u4F8B\u6D88\u606F\u3001\u4E0D\u65B0\u5EFA\u5BF9\u8BDD\u8349\u7A3F\uFF0C\u5B8C\u6210\u540E\u6062\u590D\u539F\u684C\u9762\u8D26\u53F7\u3002"}),(0,a.jsxs)(Y,{gap:"0.8rem",wrap:!0,children:[(0,a.jsxs)(ue,{children:["\u79EF\u5206\u7B7E\u5230\uFF1A",z,"/",_," \u5DF2\u9886"]}),(0,a.jsx)(Z,{size:"xs",tone:"muted",children:v.autoDailyCheckin!==!1?`\u81EA\u52A8\u79EF\u5206\u7B7E\u5230\u5DF2\u5F00\u542F\uFF08\u95F4\u9694 ${o.auto?.dailyIntervalMinutes||180} \u5206\u949F\uFF0C\u4EC5\u5904\u7406\u53EF\u9886\u8D26\u53F7\uFF09`:"\u79EF\u5206\u81EA\u52A8\u7B7E\u5230\u5DF2\u5173\u95ED"})]})]})}),(0,a.jsx)("div",{className:"rc-card",children:(0,a.jsxs)(le,{gap:"0.6rem",children:[(0,a.jsxs)(Y,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,a.jsxs)(Y,{gap:"0.5rem",align:"center",children:[(0,a.jsx)(we,{checked:v.autoWinterCheckin===!0,"aria-label":"\u81EA\u52A8\u793E\u533A\u6253\u5361",onChange:f=>{t.setField("accounts",{...v,autoWinterCheckin:f})}}),(0,a.jsx)("span",{className:"rc-title",children:"\u793E\u533A\u6D3B\u52A8\u6253\u5361\uFF08\u51AC\u65E5\u6253\u5361\uFF09"})]}),(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:u==="__all:community",disabled:_===0,onClick:()=>{T(i.filter(f=>!f.disabled).map(f=>f.id),{includeDaily:!1,includeCommunity:!0,kind:"community"})},children:"\u5168\u90E8\u6267\u884C\u793E\u533A\u6253\u5361"})]}),(0,a.jsx)(Z,{size:"sm",tone:"muted",children:"\u72EC\u7ACB\u4E8E\u79EF\u5206\u7B7E\u5230\uFF1A\u670D\u52A1\u7AEF\u8981\u6C42\u684C\u9762\u5BA2\u6237\u7AEF\u771F\u5B9E\u8DD1\u5B8C\u6848\u4F8B\u4F1A\u8BDD\u624D\u7B97\u6570\uFF0C\u6240\u4EE5\u4F1A\u81EA\u52A8\u5207\u6362\u684C\u9762\u8D26\u53F7\u3001\u5728\u5BA2\u6237\u7AEF\u5524\u8D77\u6848\u4F8B\u8349\u7A3F\u5E76\u53D1\u9001\uFF0C\u5B8C\u6210\u540E\u6062\u590D\u539F\u8D26\u53F7\u3002\u9ED8\u8BA4\u4E0D\u5F00\u542F\u5B9A\u65F6\u81EA\u52A8\u8DD1\uFF0C\u907F\u514D\u9891\u7E41\u5F39\u7A97\uFF1B\u5F00\u542F\u540E\u6309\u8BBE\u5B9A\u95F4\u9694\u53EA\u5904\u7406\u672A\u6253\u5361\u7684\u8D26\u53F7\u3002"}),(0,a.jsxs)(Y,{gap:"0.8rem",wrap:!0,children:[(0,a.jsxs)(ue,{tone:"brand",children:["\u793E\u533A\u6253\u5361\uFF1A",E,"/",_," \u5DF2\u5B8C\u6210"]}),(0,a.jsx)(Z,{size:"xs",tone:"muted",children:v.autoWinterCheckin===!0?`\u793E\u533A\u81EA\u52A8\u6253\u5361\u5DF2\u5F00\u542F\uFF08\u6BCF ${o.auto?.intervalMinutes||360} \u5206\u949F\u68C0\u67E5\u672A\u6253\u5361\u8D26\u53F7\uFF09`:"\u793E\u533A\u81EA\u52A8\u6253\u5361\u5DF2\u5173\u95ED\uFF08\u4E0D\u4F1A\u5B9A\u65F6\u5F39\u7A97\u53D1\u6D88\u606F\uFF0C\u53EF\u624B\u52A8\u70B9\u51FB\u53F3\u4FA7\u6253\u5361\uFF09"})]})]})}),i.length===0?(0,a.jsx)(yn,{title:"\u8FD8\u6CA1\u6709\u8D26\u53F7",description:"\u5148\u5230\u300C\u8D26\u53F7\u300D\u6807\u7B7E\u6DFB\u52A0\u8D26\u53F7\uFF0C\u8FD9\u91CC\u624D\u4F1A\u6309\u8D26\u53F7\u5217\u51FA\u6253\u5361\u4E0E\u7B7E\u5230\u72B6\u6001\u3002"}):(0,a.jsxs)("div",{className:"rc-checkin-grid",children:[(0,a.jsxs)("div",{className:"rc-checkin-head",children:[(0,a.jsx)("span",{children:"\u8D26\u53F7\uFF08\u624B\u673A\u53F7 / \u5907\u6CE8\uFF09"}),(0,a.jsx)("span",{children:"\u6253\u5361\u4E0E\u7B7E\u5230\u4ECA\u65E5\u72B6\u6001"}),(0,a.jsx)("span",{style:{textAlign:"right"},children:"\u64CD\u4F5C"})]}),i.map(f=>{let x=k[f.id],w=x?.calendar,L=x?.daily,A=u.startsWith(`${f.id}:`);return(0,a.jsxs)("div",{className:"rc-checkin-row",children:[(0,a.jsxs)("div",{className:"rc-cell",children:[(0,a.jsxs)("div",{className:"rc-id-line",children:[(0,a.jsx)("span",{className:"rc-name",children:f.remark||f.name||f.id}),f.disabled?(0,a.jsx)(ue,{tone:"default",children:"\u5DF2\u505C\u7528"}):null,tn(f)?(0,a.jsx)(ue,{tone:"error",children:"\u9700\u91CD\u65B0\u767B\u5F55"}):null]}),(0,a.jsx)("div",{className:"rc-id-line",children:f.phone?(0,a.jsx)("span",{className:"rc-phone",children:f.phone}):(0,a.jsx)("span",{className:"rc-faint",children:"\u65E0\u624B\u673A\u53F7"})})]}),(0,a.jsxs)("div",{className:"rc-cell",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{className:"rc-faint",children:"\u6253\u5361 "}),w===void 0?(0,a.jsx)("span",{className:"rc-faint",children:"\u8BFB\u53D6\u4E2D\u2026"}):w.done?(0,a.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361\uFF08\u8FDE\u7EED ",w.consecutiveDays," \u5929\uFF09"]}):w.activityStatus==="active"?(0,a.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,a.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u59CB/\u5DF2\u7ED3\u675F"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{className:"rc-faint",children:"\u7B7E\u5230 "}),L===void 0?(0,a.jsx)("span",{className:"rc-faint",children:"\u8BFB\u53D6\u4E2D\u2026"}):L.status==="claimed"?(0,a.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886 300 \u5206"}):L.claimable?(0,a.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886 ",L.points||300," \u5206\uFF08\u9700\u8FC7\u6ED1\u5757\uFF09"]}):(0,a.jsx)("span",{className:"rc-faint",children:L.status==="error"?"\u67E5\u8BE2\u5931\u8D25":"\u4ECA\u65E5\u4E0D\u53EF\u9886"})]}),g[f.id]?(0,a.jsx)("span",{className:"rc-faint",title:g[f.id],children:String(g[f.id]).slice(0,40)}):null]}),(0,a.jsxs)("div",{className:"rc-row-actions",children:[(0,a.jsx)(O,{size:"sm",variant:w?.done?"ghost":"subtle",disabled:f.disabled||tn(f)||w?.done,loading:u===`${f.id}:community`,onClick:()=>{T([f.id],{includeDaily:!1,includeCommunity:!0,kind:"community"})},children:w?.done?"\u5DF2\u6253\u5361":"\u6253\u5361"}),L?.claimable?(0,a.jsx)(O,{size:"sm",variant:"subtle",loading:u===`${f.id}:popup`,disabled:f.disabled||A,onClick:()=>{y(f,"")},children:"\u9886\u53D6\u79EF\u5206"}):null,(0,a.jsx)(yo,{disabled:A||f.disabled,onSubmit:D=>y(f,D)})]})]},f.id)})]}),(0,a.jsx)(Z,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u7C98\u8D34\u6ED1\u5757\u9A8C\u8BC1\u7801\u53C2\u6570\u4EC5\u5BF9\u8BE5\u884C\u8D26\u53F7\u751F\u6548\uFF08\u5728\u5B98\u7F51\u8FC7\u4E86\u6ED1\u5757\u3001\u6216\u81EA\u5DF1\u62FF\u5230 captcha_param \u65F6\u4F7F\u7528\uFF09\uFF0C\u4E0D\u4F1A\u53D1\u7ED9\u5176\u4ED6\u8D26\u53F7\u3002"})]})}function yo({onSubmit:e,disabled:n}){let[t,r]=(0,C.useState)(!1),[i,o]=(0,C.useState)("");return t?(0,a.jsxs)(le,{gap:"0.25rem",style:{minWidth:"10rem"},children:[(0,a.jsx)(Be,{value:i,placeholder:"captcha_param",onChange:s=>o(s.target.value)}),(0,a.jsxs)(Y,{gap:"0.25rem",children:[(0,a.jsx)(O,{size:"sm",variant:"subtle",disabled:n||!i.trim(),onClick:()=>{e(i),r(!1),o("")},children:"\u63D0\u4EA4"}),(0,a.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>r(!1),children:"\u53D6\u6D88"})]})]}):(0,a.jsx)(O,{size:"sm",variant:"ghost",disabled:n,title:"\u6709 captcha_param \u65F6\u7C98\u8D34\u9886\u53D6",onClick:()=>r(!0),children:"\u9A8C\u8BC1\u7801\u8865\u9886"})}function Di(e){return e?e>=1048576?`${+(e/1048576).toFixed(2)}M`:e>=1e6&&e%1e6===0?`${e/1e6}M`:`${Math.round(e/1e3)}k`:"\u2014"}var ko={none:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\uFF09",minimal:"\u6781\u7B80 Minimal",low:"\u4F4E Low",medium:"\u4E2D Medium",high:"\u9AD8 High",xhigh:"\u6700\u9AD8 Max"};function So({settings:e,state:n,reload:t,loading:r,setNotice:i}){let[o,s]=(0,C.useState)(""),[l,d]=(0,C.useState)(null),[u,c]=(0,C.useState)(!1),g=n?.models??[],m=(0,C.useMemo)(()=>({...e.value.catalog??Oe.catalog,...n?.catalogConfig??{}}),[e.value.catalog,n?.catalogConfig]),v=e.value.generation?.defaultEffort??"";(0,C.useEffect)(()=>{d({disabledModels:[...m.disabledModels??[]],contextWindowOverride:Number(m.contextWindowOverride??0)||0,modelContextWindows:{...m.modelContextWindows??{}},modelEfforts:{...m.modelEfforts??{}},globalEffort:v})},[m.disabledModels,m.contextWindowOverride,m.modelContextWindows,m.modelEfforts,v]);let p=l??{disabledModels:[...m.disabledModels??[]],contextWindowOverride:Number(m.contextWindowOverride??0)||0,modelContextWindows:{...m.modelContextWindows??{}},modelEfforts:{...m.modelEfforts??{}},globalEffort:v},h=(0,C.useMemo)(()=>JSON.stringify({d:[...p.disabledModels??[]].sort(),c:p.contextWindowOverride||0,m:p.modelContextWindows||{},e:p.modelEfforts||{},g:p.globalEffort||""})!==JSON.stringify({d:[...m.disabledModels??[]].sort(),c:Number(m.contextWindowOverride??0)||0,m:m.modelContextWindows||{},e:m.modelEfforts||{},g:v||""}),[p,m]),T=f=>d(x=>({...x??p,...f})),y=f=>p.disabledModels.includes(f),k=f=>{let x=Number(p.modelContextWindows?.[f.id]);return x>0?x:p.contextWindowOverride>0?p.contextWindowOverride:f.upstreamContextWindow??f.contextWindow??0},_=async()=>{c(!0);try{let f={...e.value.catalog??Oe.catalog,disabledModels:p.disabledModels,contextWindowOverride:Number(p.contextWindowOverride||0),modelContextWindows:p.modelContextWindows||{},modelEfforts:p.modelEfforts||{}},x={...e.value.generation??Oe.generation,defaultEffort:p.globalEffort||""};if(await e.update({catalog:f,generation:x})===!1)throw new Error("\u4FDD\u5B58\u88AB\u5BBF\u4E3B\u62D2\u7EDD\uFF08\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\uFF09");d(null),await t({force:!0}),i?.({kind:"ok",text:"\u6A21\u578B\u52FE\u9009\u3001\u4E0A\u4E0B\u6587\u4E0E\u63A8\u7406\u5F3A\u5EA6\u5DF2\u4FDD\u5B58\u5E76\u7ACB\u5373\u751F\u6548\uFF08DSH \u6A21\u578B\u9009\u62E9\u5668\u5DF2\u540C\u6B65\uFF09"})}catch(f){i?.({kind:"error",text:`\u4FDD\u5B58\u5931\u8D25\uFF1A${de(f)}`})}finally{c(!1)}},E=f=>{if(f===0){T({contextWindowOverride:0,modelContextWindows:{}});return}let x={};for(let w of g)x[w.id]=f;T({contextWindowOverride:f,modelContextWindows:x})},z=(0,C.useMemo)(()=>new Map(g.map(f=>[f.id,f])),[g]);return(0,a.jsxs)(le,{gap:"0.6rem",children:[h?(0,a.jsxs)("div",{className:"rc-bottom-bar",style:{position:"sticky",top:0,zIndex:5,background:"var(--rc-surface)"},children:[(0,a.jsx)(Z,{size:"sm",children:"\u6709\u672A\u4FDD\u5B58\u7684\u6A21\u578B\u914D\u7F6E\u66F4\u6539"}),(0,a.jsxs)(Y,{gap:"0.4rem",children:[(0,a.jsx)(O,{size:"sm",variant:"ghost",disabled:u,onClick:()=>d(null),children:"\u653E\u5F03\u66F4\u6539"}),(0,a.jsx)(O,{size:"sm",variant:"primary",loading:u,onClick:()=>{_()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,(0,a.jsxs)(Ie,{title:"\u76EE\u5F55",children:[(0,a.jsx)(ge,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:"\u8BFB\u5B98\u65B9 model_catalog\uFF1B\u53D6\u6D88\u52FE\u9009\u53EA\u628A\u8BE5\u6A21\u578B\u4ECE DSH \u6A21\u578B\u9009\u62E9\u5668\u9690\u85CF\uFF0C\u4E0D\u4F1A\u4ECE\u672C\u5217\u8868\u6D88\u5931\u3002",note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,a.jsx)(O,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,a.jsx)(ge,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u76EE\u5F55\uFF1B\u5173\u95ED\u540E DSH \u4F1A\u81EA\u5DF1\u628A\u56FE\u8F6C\u6210\u5360\u4F4D\u6587\u672C\u3002",busy:e.isPending("images"),control:(0,a.jsx)(Yn,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:f=>{e.update({images:{...e.value.images??Oe.images,mode:f}})}})}),(0,a.jsx)(ge,{title:"\u5217\u51FA\u5185\u90E8\u6A21\u578B",sub:!0,description:"\u4E0A\u6E38 visible:false \u7684\u9ED8\u8BA4 / \u5185\u90E8\u6A21\u578B\u4E5F\u663E\u793A\u51FA\u6765\u3002",control:(0,a.jsx)(we,{checked:e.value.catalog?.includeHidden!==!1,onChange:f=>{e.setField("catalog",{...e.value.catalog??Oe.catalog,includeHidden:f})}})}),(0,a.jsx)(ge,{title:"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",sub:!0,description:"\u4E0A\u6E38 model_catalog \u76EE\u524D\u628A\u6A21\u578B\u4E0A\u4E0B\u6587\u7EDF\u4E00\u62A5\u6210 512K\u3002\u53EF\u5728\u8FD9\u91CC\u6279\u91CF\u8BBE\u4E3A 1M\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u5355\u72EC\u6539\u3002",controlWidth:"compact",control:(0,a.jsxs)(je,{"aria-label":"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",value:String(p.contextWindowOverride||0),onChange:f=>{let x=Number(f.target.value);E(x)},children:[(0,a.jsx)("option",{value:"0",children:"\u8DDF\u968F\u4E0A\u6E38"}),(0,a.jsx)("option",{value:"524288",children:"512K"}),(0,a.jsx)("option",{value:"1048576",children:"1M\uFF081024K\uFF09"}),(0,a.jsx)("option",{value:"1000000",children:"1M\uFF08100\u4E07\uFF09"})]})}),(0,a.jsx)(ge,{title:"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",sub:!0,description:"\u8BBE\u7F6E\u6240\u6709\u6A21\u578B\u9ED8\u8BA4\u7684\u601D\u8003\u6863\u4F4D\uFF08\u4F1A\u4F5C\u4E3A\u9ED8\u8BA4\u9009\u9879\u540C\u6B65\u7ED9 DSH \u6A21\u578B\u9009\u62E9\u5668\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u8986\u76D6\uFF09\u3002",control:(0,a.jsxs)(je,{"aria-label":"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",value:p.globalEffort||"",onChange:f=>T({globalEffort:f.target.value}),children:[(0,a.jsx)("option",{value:"",children:"\u8DDF\u968F\u4E0A\u6E38\u9ED8\u8BA4"}),(0,a.jsx)("option",{value:"none",children:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\u63A8\u7406\uFF09"}),(0,a.jsx)("option",{value:"minimal",children:"\u6781\u7B80 Minimal"}),(0,a.jsx)("option",{value:"low",children:"\u4F4E Low"}),(0,a.jsx)("option",{value:"medium",children:"\u4E2D Medium"}),(0,a.jsx)("option",{value:"high",children:"\u9AD8 High"}),(0,a.jsx)("option",{value:"xhigh",children:"\u6700\u9AD8 Max"})]})})]}),(0,a.jsx)(Ft,{models:g.map(f=>({id:f.id,name:f.name||f.id,group:"\u5C0F\u6D63\u718A",description:f.description&&f.description!==f.name?f.description:void 0,tags:[...f.supportsImages?[{label:"\u56FE\u7247",tone:"ok"}]:[],...f.visible===!1?[{label:"\u5185\u90E8",tone:"warn"}]:[]],meta:`ID: ${f.id} \xB7 \u4E0A\u6E38\u4E0A\u4E0B\u6587 ${Di(f.upstreamContextWindow)}`})),enabledIds:g.filter(f=>!y(f.id)).map(f=>f.id),onToggle:(f,x)=>{let w=new Set(p.disabledModels);x?w.delete(f):w.add(f),T({disabledModels:[...w]})},onBatchToggle:(f,x)=>{let w=new Set(p.disabledModels);for(let L of f)x?w.delete(L):w.add(L);T({disabledModels:[...w]})},search:o,onSearchChange:s,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u540D\u79F0 / ID\u2026",collapsibleGroups:!1,showEnabledFilter:!0,enabledOnlyLabel:"\u53EA\u770B\u5DF2\u542F\u7528",enableAllLabel:"\u5168\u90E8\u542F\u7528",disableAllLabel:"\u5168\u90E8\u505C\u7528",clearLabel:"\u6E05\u9664",loading:r&&g.length===0,refreshing:r,emptyState:(0,a.jsx)(yn,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u5148\u767B\u5F55\u8D26\u53F7\uFF0C\u518D\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"}),renderActions:f=>{let x=z.get(f.id);if(!x)return null;let w=k(x),L=Array.isArray(x.efforts)?x.efforts:[],D=(p.modelEfforts?.[x.id]??"")||x.defaultEffort||"";return(0,a.jsxs)(a.Fragment,{children:[L.length>0?(0,a.jsx)(je,{className:"rc-model-select","aria-label":`${x.id} \u63A8\u7406\u5F3A\u5EA6`,title:"\u63A8\u7406\u5F3A\u5EA6\uFF08\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D\uFF09",value:D,onChange:j=>{let F={...p.modelEfforts,[x.id]:j.target.value};T({modelEfforts:F})},children:L.map(j=>(0,a.jsx)("option",{value:j,children:ko[j]??j},j))}):null,(0,a.jsxs)(je,{className:"rc-model-select rc-model-select--ctx","aria-label":`${x.id} \u4E0A\u4E0B\u6587\u4E0A\u9650`,title:"\u4E0A\u4E0B\u6587\u4E0A\u9650\uFF08token\uFF09",value:String(w),onChange:j=>{let F={...p.modelContextWindows,[x.id]:Number(j.target.value)};T({modelContextWindows:F})},children:[(0,a.jsx)("option",{value:"262144",children:"256K"}),(0,a.jsx)("option",{value:"512000",children:"512K"}),(0,a.jsx)("option",{value:"524288",children:"512K(\u4E8C\u8FDB\u5236)"}),(0,a.jsx)("option",{value:"1000000",children:"1M(\u767E\u4E07)"}),(0,a.jsx)("option",{value:"1048576",children:"1M(1024K)"}),[262144,512e3,524288,1e6,1048576].includes(w)?null:(0,a.jsx)("option",{value:String(w),children:Di(w)})]})]})}}),(0,a.jsxs)(Y,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,a.jsx)(Z,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u6BCF\u884C\u5F00\u5173\u5207\u6362\u542F\u7528\u72B6\u6001\uFF1B\u53F3\u4FA7\u4E0B\u62C9\u6846\u4ECE\u5DE6\u5230\u53F3\u4F9D\u6B21\u4E3A\u300C\u63A8\u7406\u5F3A\u5EA6\u300D\u548C\u300C\u4E0A\u4E0B\u6587\u4E0A\u9650\u300D\u3002\u6539\u5B8C\u70B9\u4E0B\u65B9\u4FDD\u5B58\u4E00\u6B21\u6027\u751F\u6548\u3002"}),(0,a.jsx)(O,{size:"sm",variant:"primary",disabled:!h,loading:u,onClick:()=>{_()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]})}function ve({title:e,description:n,value:t,onCommit:r,min:i,max:o,step:s,busy:l}){let[d,u]=(0,C.useState)(String(t??""));return(0,C.useEffect)(()=>{u(String(t??""))},[t]),(0,a.jsx)(ge,{title:e,sub:!0,description:n,busy:l,controlWidth:"compact",control:(0,a.jsx)(Be,{type:"number",value:d,min:i,max:o,step:s,onChange:c=>u(c.target.value),onBlur:()=>{let c=Number(d);if(!Number.isFinite(c)||c<(i??-1/0)||c>(o??1/0)){u(String(t??""));return}r(Math.round(c))},onKeyDown:c=>{c.key==="Enter"&&c.currentTarget.blur()}})})}function Ee(e,n){return{...Oe[n]??{},...e.value[n]??{}}}function Co({settings:e}){let n=qn({value:e.value.baseUrl??Oe.baseUrl,trim:!0,onCommit:p=>{e.setField("baseUrl",p)}}),t=qn({value:e.value.proxy?.url??"",trim:!0,onCommit:p=>{e.update({proxy:{url:p}})}}),r=Ee(e,"generation"),i=Ee(e,"images"),o=Ee(e,"reasoning"),s=Ee(e,"retry"),l=Ee(e,"pacing"),d=Ee(e,"timeouts"),u=Ee(e,"catalog"),c=Ee(e,"panel"),g=Ee(e,"debug"),m=Ee(e,"accounts"),v=Ee(e,"login");return(0,a.jsxs)(le,{gap:"0.9rem",children:[(0,a.jsxs)(Ie,{title:"\u8D26\u53F7\u4E0E\u767B\u5F55",children:[(0,a.jsx)(ge,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",sub:!0,description:"\u591A\u4E2A\u8D26\u53F7\u65F6\u6309\u54EA\u79CD\u987A\u5E8F\u6311\u53F7\u53D1\u8BF7\u6C42\u3002",control:(0,a.jsxs)(je,{value:m.autoSelect??"rule",onChange:p=>{e.setField("accounts",{...m,autoSelect:p.target.value})},children:[(0,a.jsx)("option",{value:"rule",children:"\u89C4\u5219\u4F18\u5148\uFF08\u53EF\u7528/\u4E34\u671F/\u79EF\u5206/\u51ED\u636E\uFF09"}),(0,a.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,a.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,a.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,a.jsx)(ge,{title:"\u81EA\u52A8\u5207\u684C\u9762\u5BA2\u6237\u7AEF\u8D26\u53F7\u6253\u5361",sub:!0,description:"\u793E\u533A\u6253\u5361\u65F6\u82E5\u684C\u9762\u767B\u5F55\u7684\u662F\u522B\u7684\u8D26\u53F7\uFF0C\u81EA\u52A8\u4E34\u65F6\u5207\u6362\u5E76\u5728\u5B8C\u6210\u540E\u6062\u590D\uFF1B\u5173\u95ED\u5219\u53EA\u7ED9\u5F53\u524D\u684C\u9762\u8D26\u53F7\u6253\u5361\u3002",control:(0,a.jsx)(we,{checked:m.autoDesktopSwitchCheckin!==!1,onChange:p=>{e.setField("accounts",{...m,autoDesktopSwitchCheckin:p})}})}),(0,a.jsx)(ge,{title:"\u81EA\u52A8\u5C1D\u8BD5\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230",sub:!0,description:"\u5B9A\u65F6\u68C0\u67E5\u672A\u9886\u79EF\u5206\u7684\u8D26\u53F7\uFF0C\u5728\u684C\u9762\u5BA2\u6237\u7AEF\u70B9\u300C\u9886\u53D6\u79EF\u5206\u300D\u5F39\u7A97\u5E76\u81EA\u52A8\u62D6\u6ED1\u5757\uFF08\u624B\u52A8\u6267\u884C\u8D70\u6279\u91CF\u6309\u94AE\uFF0C\u6B64\u5F00\u5173\u7BA1\u5B9A\u65F6\u8F6E\uFF09\u3002",control:(0,a.jsx)(we,{checked:m.autoDailyCheckin!==!1,onChange:p=>{e.setField("accounts",{...m,autoDailyCheckin:p})}})}),(0,a.jsx)(ve,{title:"\u4EE4\u724C\u5230\u671F\u524D\u5237\u65B0\uFF08\u5206\u949F\uFF09",description:"\u4EC5\u5BF9\u5E26 refresh_token\uFF08\u53EF\u6301\u4E45\u4FDD\u6D3B\uFF09\u7684\u8D26\u53F7\u751F\u6548\uFF1B\u4EC5 30 \u5929 IAM/\u626B\u7801\u4EE4\u724C\u5230\u671F\u4ECD\u9700\u91CD\u65B0\u767B\u5F55",value:m.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:p=>{e.setField("accounts",{...m,refreshBeforeExpiryMinutes:p})}}),(0,a.jsx)(ve,{title:"\u4FDD\u6D3B\u95F4\u9694\uFF08\u5206\u949F\uFF09",description:"\u7EAF\u63A5\u53E3\u5237\u4EE4\u724C + \u8BBE\u5907\u5FC3\u8DF3 + \u9A8C\u6D3B\uFF0C\u7EDD\u4E0D\u6253\u5F00\u5BA2\u6237\u7AEF\u6216\u53D1\u6D88\u606F\uFF1B0 = \u5173\u95ED\u5468\u671F\u4EFB\u52A1",value:m.keepAliveMinutes,min:0,max:1440,onCommit:p=>{e.setField("accounts",{...m,keepAliveMinutes:p})}}),(0,a.jsx)(ge,{title:"\u767B\u5F55\u540E\u81EA\u52A8\u9886\u684C\u9762\u7AEF\u79EF\u5206",sub:!0,description:"\u5B98\u65B9\u5E42\u7B49\u63A5\u53E3\uFF0C\u9996\u6B21\u767B\u5F55\u901A\u5E38 +3000\u3002",control:(0,a.jsx)(we,{checked:m.grantDesktopPoints!==!1,onChange:p=>{e.setField("accounts",{...m,grantDesktopPoints:p})}})}),(0,a.jsx)(ve,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",description:"\u672C\u673A\u56DE\u73AF\u7AEF\u53E3\uFF1B\u88AB\u5360\u7528\u65F6\u81EA\u52A8\u6362\u968F\u673A\u7AEF\u53E3",value:v.callbackPort,min:0,max:65535,onCommit:p=>{e.setField("login",{...v,callbackPort:p})}})]}),(0,a.jsxs)(Ie,{title:"\u8FDE\u63A5",children:[(0,a.jsx)(ge,{title:"\u5B98\u65B9\u7AD9\u70B9",sub:!0,description:"\u9ED8\u8BA4 https://xiaohuanxiong.com\uFF0C\u4E00\u822C\u4E0D\u7528\u6539",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,a.jsx)(Be,{...n.inputProps,spellCheck:!1})}),(0,a.jsx)(ge,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"http:// \u6216 socks5://\uFF0C\u7559\u7A7A\u76F4\u8FDE",controlWidth:"wide",control:(0,a.jsx)(Be,{...t.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})})]}),(0,a.jsxs)(Ie,{title:"\u751F\u6210\u53C2\u6570",children:[(0,a.jsx)(ve,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",value:r.contextWindow,min:1e3,max:4e6,step:1e3,onCommit:p=>{e.setField("generation",{...r,contextWindow:p})}}),(0,a.jsx)(ve,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",value:r.maxOutputTokens,min:0,max:1e6,step:512,onCommit:p=>{e.setField("generation",{...r,maxOutputTokens:p})}}),(0,a.jsx)(ge,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,a.jsxs)(je,{value:r.defaultEffort??"",onChange:p=>{e.setField("generation",{...r,defaultEffort:p.target.value})},children:[(0,a.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,a.jsx)("option",{value:"low",children:"\u8F7B"}),(0,a.jsx)("option",{value:"medium",children:"\u4E2D"}),(0,a.jsx)("option",{value:"high",children:"\u9AD8"})]})}),(0,a.jsx)(ge,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,a.jsx)(we,{checked:o.enabled!==!1,onChange:p=>{e.setField("reasoning",{...o,enabled:p})}})})]}),(0,a.jsxs)(Ie,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,a.jsx)(ve,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:i.maxImages,min:0,max:32,onCommit:p=>{e.setField("images",{...i,maxImages:p})}}),(0,a.jsx)(ve,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:i.maxPerImageBytes,min:1024,max:67108864,onCommit:p=>{e.setField("images",{...i,maxPerImageBytes:p})}}),(0,a.jsx)(ve,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:i.maxTotalBytes,min:1024,max:268435456,onCommit:p=>{e.setField("images",{...i,maxTotalBytes:p})}})]}),(0,a.jsxs)(Ie,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,a.jsx)(ve,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:s.maxAttempts,min:0,max:8,onCommit:p=>{e.setField("retry",{...s,maxAttempts:p})}}),(0,a.jsx)(ve,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:s.baseMs,min:0,max:6e4,onCommit:p=>{e.setField("retry",{...s,baseMs:p})}}),(0,a.jsx)(ve,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED",value:l.minIntervalMs,min:0,max:6e5,onCommit:p=>{e.setField("pacing",{...l,minIntervalMs:p,enabled:p>0})}})]}),(0,a.jsxs)(Ie,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,a.jsx)(ve,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:d.headerMs,min:1e3,max:6e5,onCommit:p=>{e.setField("timeouts",{...d,headerMs:p})}}),(0,a.jsx)(ve,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:d.idleMs,min:1e3,max:18e5,onCommit:p=>{e.setField("timeouts",{...d,idleMs:p})}}),(0,a.jsx)(ve,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:d.totalMs,min:1e3,max:72e5,onCommit:p=>{e.setField("timeouts",{...d,totalMs:p})}}),(0,a.jsx)(ve,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:u.ttlMs,min:0,max:864e5,onCommit:p=>{e.setField("catalog",{...u,ttlMs:p})}})]}),(0,a.jsxs)(Ie,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,a.jsx)(ge,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,control:(0,a.jsx)(we,{checked:c.showQuotaPill!==!1,onChange:p=>{e.setField("panel",{...c,showQuotaPill:p})}})}),(0,a.jsx)(ve,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:c.quotaRefreshMinutes,min:0,max:1440,onCommit:p=>{e.setField("panel",{...c,quotaRefreshMinutes:p})}}),(0,a.jsx)(ve,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:c.lowPointsThreshold,min:0,max:1e6,onCommit:p=>{e.setField("panel",{...c,lowPointsThreshold:p})}}),(0,a.jsx)(ge,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,control:(0,a.jsx)(we,{checked:g.logRequests===!0,onChange:p=>{e.setField("debug",{...g,logRequests:p})}})})]})]})}function No(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,[r,i]=(0,C.useState)(null),o=(0,C.useCallback)(async()=>{try{let I=await G("/config");I?.value&&typeof I.value=="object"&&i(I.value)}catch{}},[]);(0,C.useEffect)(()=>{o()},[o]);let s=(0,C.useMemo)(()=>({...Oe,...n?.state.value??{},...r??{},catalog:{...Oe.catalog,...n?.state.value?.catalog??{},...r?.catalog??{}}}),[n?.state.value,r]),l=At({source:s,revision:r?JSON.stringify(r.catalog??{}):n?.state.revision,onCommit:async I=>{try{let R=await G("/config",{method:"POST",body:{patch:I}});return R?.ok===!1?!1:(R?.value&&typeof R.value=="object"&&i(R.value),!0)}catch(R){if(n)return Gt(n,I);throw R}}}),{state:d,error:u,loading:c,reload:g}=Fi(),[m,v]=(0,C.useState)({}),[p,h]=(0,C.useState)(null),[T,y]=(0,C.useState)("accounts"),[k,_]=(0,C.useState)({}),[E,z]=(0,C.useState)(!1),f=(0,C.useCallback)((I,R,K)=>{v(U=>({...U,[I]:R,...K||{}}))},[]),x=(0,C.useCallback)(async()=>{z(!0);try{let I=await G("/checkin/overview?activityCode=2026-winter"),R={};for(let K of I.accounts||[])R[K.id]=K;_(R)}catch{}finally{z(!1)}},[]);(0,C.useEffect)(()=>{d&&x()},[!!d,x]);let w=(0,C.useCallback)(async(I,R)=>{if(R==="__noop")return null;let K=R==="enable"||R==="disable"?"toggle":R;f(`${I.id}:${K}`,!0),h(null);try{if(R==="select")return await G("/pool",{method:"POST",body:{selectedId:I.id,enabled:!1}}),h({kind:"ok",text:`\u5DF2\u56FA\u5B9A\u4F7F\u7528\u300C${Ce(I)}\u300D`}),await g(),null;let U=await G(`/account/${encodeURIComponent(I.id)}`,{method:"POST",body:{action:R}});return h(R==="remove"?{kind:"ok",text:`\u5DF2\u5220\u9664\u8D26\u53F7 ${Ce(I)}`}:R==="test"?{kind:U.ok?"ok":"warn",text:`${Ce(I)} \u6D4B\u8BD5\uFF1A${U.probe?.outcome==="ok"?`\u53EF\u7528\uFF08${U.probe.latencyMs??0}ms\uFF09`:U.probe?.message||U.message||"\u672A\u901A\u8FC7"}`}:{kind:"ok",text:`${Ce(I)} \u64CD\u4F5C\u5B8C\u6210`}),await g({force:!0}),U}catch(U){return h({kind:"error",text:`${Ce(I)} \u64CD\u4F5C\u5931\u8D25\uFF1A${de(U)}`}),null}finally{f(`${I.id}:${K}`,!1)}},[g,f]),L=(0,C.useRef)(!1),A=(0,C.useCallback)(async(I,R,K="checkin")=>{if(!Array.isArray(I)||I.length===0)return;let U=K==="test"?"__batchTest":"__batchCheckin";if(!L.current){L.current=!0,f(U,!0,{...K!=="test"&&I.length===1?{__rowCheckinId:I[0]}:{},__progressText:`\u6B63\u5728\u5904\u7406 ${I.length} \u4E2A\u8D26\u53F7\uFF08${I.map(oe=>{let P=d?.accounts?.find(S=>S.id===oe);return P?Ce(P):oe}).join("\u3001")}\uFF09\u2026`}),h(null);try{if(K==="test"){let oe=[];for(let P of I){let S=d?.accounts?.find(ne=>ne.id===P),M=await G(`/account/${encodeURIComponent(P)}`,{method:"POST",body:{action:"test"}});oe.push(`${S?Ce(S):P}\uFF1A${M.probe?.outcome==="ok"?"\u53EF\u7528":M.probe?.message||"\u5931\u8D25"}`)}h({kind:"ok",text:oe.join(`
    `)})}else{if(I.length>1&&typeof globalThis.confirm=="function"&&!globalThis.confirm(`\u5373\u5C06\u4E3A ${I.length} \u4E2A\u52FE\u9009\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u793E\u533A\u6253\u5361\u3002
    
    \u6253\u5361\u671F\u95F4\u63D2\u4EF6\u4F1A\u81EA\u52A8\u628A\u684C\u9762\u5BA2\u6237\u7AEF\u4E34\u65F6\u5207\u5230\u5BF9\u5E94\u8D26\u53F7\uFF08\u6BCF\u4E2A\u7EA6 1~2 \u5206\u949F\uFF09\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u6062\u590D\u4F60\u539F\u6765\u7684\u684C\u9762\u8D26\u53F7\u3002\u73B0\u5728\u5F00\u59CB\u5417\uFF1F`)){L.current=!1,f(U,!1,{__progressText:""});return}f(U,!0,{...I.length===1?{__rowCheckinId:I[0]}:{},__progressText:`\u6B63\u5728\u5BF9 ${I.length} \u4E2A\u52FE\u9009\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u7B7E\u5230/\u6253\u5361\uFF08\u6BCF\u4E2A\u8D26\u53F7\u7EA6\u9700 1~3 \u5206\u949F\uFF0C\u671F\u95F4\u684C\u9762\u5BA2\u6237\u7AEF\u4F1A\u77ED\u6682\u5207\u6362\u767B\u5F55\u8D26\u53F7\uFF09\u2026`});let oe=await G("/checkin/desktop-auto",{method:"POST",body:{accountIds:I,includeDaily:!0,force:!0}}),P=(oe.results??[]).map(S=>{let M=[];return S.community&&M.push(S.community.ok?S.community.already?"\u793E\u533A\u5DF2\u6253\u5361":"\u793E\u533A\u6253\u5361\u6210\u529F":`\u793E\u533A\u672A\u6210\u529F\uFF1A${S.community.message}`),S.daily&&M.push(S.daily.status==="claimed"?"\u79EF\u5206\u5DF2\u9886":S.daily.message),`${S.label}\uFF1A${M.join("\uFF1B")}`});h({kind:oe.ok?"ok":"warn",text:P.length?P.join(`
    `):oe.reason||"\u6CA1\u6709\u9700\u8981\u6267\u884C\u7684\u8D26\u53F7"})}await g({force:!0}),await x()}catch(oe){h({kind:"error",text:`\u6279\u91CF\u64CD\u4F5C\u5931\u8D25\uFF1A${de(oe)}`})}finally{L.current=!1,f(U,!1,{__progressText:"",__rowCheckinId:""})}}},[g,x,f,d]),D=(0,C.useCallback)(async(I,R)=>{try{await G(`/account/${encodeURIComponent(I.id)}`,{method:"POST",body:{action:R?"in-pool":"out-pool"}}),await g()}catch(K){h({kind:"error",text:`\u66F4\u65B0\u53C2\u4E0E\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${de(K)}`})}},[g]),j=(0,C.useCallback)(async I=>{try{await G("/pool",{method:"POST",body:I}),await g()}catch(R){h({kind:"error",text:`\u5207\u6362\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${de(R)}`})}},[g]),F=(0,C.useCallback)(async()=>{f("__keepalive",!0);try{let I=await G("/keepalive/run",{method:"POST"});h({kind:I.failed>0?"warn":"ok",text:`\u4FDD\u6D3B\u5B8C\u6210\uFF1A\u6210\u529F ${I.ok}/${I.total}${I.failed>0?`\uFF0C\u5931\u8D25 ${I.failed}`:""}`}),await g()}catch(I){h({kind:"error",text:`\u4FDD\u6D3B\u5931\u8D25\uFF1A${de(I)}`})}finally{f("__keepalive",!1)}},[g,f]);return(0,a.jsxs)(qt,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u76F4\u8FDE\u5C0F\u6D63\u718A\u5B98\u65B9\u63A5\u53E3\uFF1B\u8D26\u53F7\u3001\u7B7E\u5230\u4E0E\u6253\u5361\u5747\u6309\u624B\u673A\u53F7/\u5907\u6CE8\u9010\u8D26\u53F7\u7BA1\u7406",readOnly:t,className:"rc-wrap",children:[(0,a.jsx)(fo,{}),p?(0,a.jsx)("div",{style:{marginBottom:"0.6rem"},children:(0,a.jsx)(Le,{kind:p.kind,title:(0,a.jsx)("span",{style:{whiteSpace:"pre-line"},children:p.text}),dismissible:!0,onDismiss:()=>h(null)})}):null,(0,a.jsx)(Ut,{value:T,onChange:y,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:d?.accounts?.length?`\u8D26\u53F7 (${d.accounts.length})`:"\u8D26\u53F7",content:(0,a.jsx)(xo,{settings:l,state:d,error:u,loading:c,reload:g,busyMap:m,onAccountAction:w,onBatchRun:A,onTogglePool:D,onPool:j,onKeepAlive:F,notice:p,setNotice:h,setBusyMap:v,overviewMap:k,onRefreshOverview:x,overviewLoading:E})},{id:"checkin",label:"\u7B7E\u5230\u6253\u5361",content:(0,a.jsx)(wo,{state:d,reload:g,settings:l,setNotice:h})},{id:"models",label:d?.models?.length?`\u6A21\u578B (${d.models.length})`:"\u6A21\u578B",content:(0,a.jsx)(So,{settings:l,state:d,reload:g,loading:c,setNotice:h})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,a.jsx)(Co,{settings:l})}]})]})}function To({state:e,loading:n,model:t,onRefresh:r}){let i=e?.accounts??[],o=e?.totals??{points:0,accounts:0,usable:0},s=i.length>0?o.points/i.length:0,l=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,d=(e?.models??[]).find(u=>u.id===t);return(0,a.jsxs)(Kt,{label:e?`${nn(o.points)} \u5206`:"\u5C0F\u6D63\u718A",title:d?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${d.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:i.length===0?"default":s<l?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,a.jsx)(Vt,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:nn(o.points),percent:null,subtitle:`${o.usable??0}/${o.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${Qt(e?.lastSyncAt)}`}),(0,a.jsx)(Ti,{}),i.length===0?(0,a.jsx)(Z,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,i.slice(0,8).map(u=>(0,a.jsxs)(Ni,{description:`${u.phone?`${u.phone} \xB7 `:""}${Jt(u).label}`,onClick:()=>{(async()=>{try{await G("/pool",{method:"POST",body:{selectedId:u.id,enabled:!1}}),await r()}catch{}})()},children:[(u.remark?`${u.remark} \xB7 `:"")+(u.name||u.phone||u.uid),"\uFF1A",nn(u.quota?.balance)]},u.id))]})}var Eo=()=>null;function Io(e){let t=(typeof e.useProjection=="function"?e.useProjection:Eo)("modelSelection"),r=t?.next??t?.lastUsed??null,i=r?.provider==="raccoon",{state:o,loading:s,reload:l}=Fi({auto:i});return!i||o&&o.quotaPill===!1?null:(0,a.jsx)(To,{model:r.model,state:o,loading:s,onRefresh:()=>{l({force:!0})}})}var _o=en,Mo=["slots","locale"];function Ro(e){let n=[];try{n.push(Ht(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:en,rowKey:`${en}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},No))}catch(t){console.error(`[${en}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(Wt(e,{id:`${en}-quota`,order:26},Io))}catch(t){console.error(`[${en}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${en}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
