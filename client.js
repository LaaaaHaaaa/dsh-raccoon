// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Hi=Object.create;var Sn=Object.defineProperty;var Wi=Object.getOwnPropertyDescriptor;var Yi=Object.getOwnPropertyNames;var Qi=Object.getPrototypeOf,Ji=Object.prototype.hasOwnProperty;var te=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Xi=(e,n)=>{for(var t in n)Sn(e,t,{get:n[t],enumerable:!0})},Xt=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of Yi(n))!Ji.call(e,a)&&a!==t&&Sn(e,a,{get:()=>n[a],enumerable:!(r=Wi(n,a))||r.enumerable});return e};var Zt=(e,n,t)=>(t=e!=null?Hi(Qi(e)):{},Xt(n||!e||!e.__esModule?Sn(t,"default",{value:e,enumerable:!0}):t,e)),Zi=e=>Xt(Sn({},"__esModule",{value:!0}),e);var nr=te((zo,er)=>{er.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var De=te(We=>{var et,ea=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];We.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};We.getSymbolTotalCodewords=function(n){return ea[n]};We.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n};We.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');et=n};We.isKanjiModeEnabled=function(){return typeof et<"u"};We.toSJIS=function(n){return et(n)}});var Cn=te(Ce=>{Ce.L={bit:1};Ce.M={bit:0};Ce.Q={bit:3};Ce.H={bit:2};function na(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return Ce.L;case"m":case"medium":return Ce.M;case"q":case"quartile":return Ce.Q;case"h":case"high":return Ce.H;default:throw new Error("Unknown EC Level: "+e)}}Ce.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4};Ce.from=function(n,t){if(Ce.isValid(n))return n;try{return na(n)}catch{return t}}});var ir=te((qo,rr)=>{function tr(){this.buffer=[],this.length=0}tr.prototype={get:function(e){let n=Math.floor(e/8);return(this.buffer[n]>>>7-e%8&1)===1},put:function(e,n){for(let t=0;t<n;t++)this.putBit((e>>>n-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){let n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),e&&(this.buffer[n]|=128>>>this.length%8),this.length++}};rr.exports=tr});var or=te((Uo,ar)=>{function ln(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}ln.prototype.set=function(e,n,t,r){let a=e*this.size+n;this.data[a]=t,r&&(this.reservedBit[a]=!0)};ln.prototype.get=function(e,n){return this.data[e*this.size+n]};ln.prototype.xor=function(e,n,t){this.data[e*this.size+n]^=t};ln.prototype.isReserved=function(e,n){return this.reservedBit[e*this.size+n]};ar.exports=ln});var sr=te(Nn=>{var ta=De().getSymbolSize;Nn.getRowColCoords=function(n){if(n===1)return[];let t=Math.floor(n/7)+2,r=ta(n),a=r===145?26:Math.ceil((r-13)/(2*t-2))*2,o=[r-7];for(let s=1;s<t-1;s++)o[s]=o[s-1]-a;return o.push(6),o.reverse()};Nn.getPositions=function(n){let t=[],r=Nn.getRowColCoords(n),a=r.length;for(let o=0;o<a;o++)for(let s=0;s<a;s++)o===0&&s===0||o===0&&s===a-1||o===a-1&&s===0||t.push([r[o],r[s]]);return t}});var cr=te(lr=>{var ra=De().getSymbolSize,dr=7;lr.getPositions=function(n){let t=ra(n);return[[0,0],[t-dr,0],[0,t-dr]]}});var ur=te(ae=>{ae.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var Ye={N1:3,N2:3,N3:40,N4:10};ae.isValid=function(n){return n!=null&&n!==""&&!isNaN(n)&&n>=0&&n<=7};ae.from=function(n){return ae.isValid(n)?parseInt(n,10):void 0};ae.getPenaltyN1=function(n){let t=n.size,r=0,a=0,o=0,s=null,c=null;for(let l=0;l<t;l++){a=o=0,s=c=null;for(let d=0;d<t;d++){let u=n.get(l,d);u===s?a++:(a>=5&&(r+=Ye.N1+(a-5)),s=u,a=1),u=n.get(d,l),u===c?o++:(o>=5&&(r+=Ye.N1+(o-5)),c=u,o=1)}a>=5&&(r+=Ye.N1+(a-5)),o>=5&&(r+=Ye.N1+(o-5))}return r};ae.getPenaltyN2=function(n){let t=n.size,r=0;for(let a=0;a<t-1;a++)for(let o=0;o<t-1;o++){let s=n.get(a,o)+n.get(a,o+1)+n.get(a+1,o)+n.get(a+1,o+1);(s===4||s===0)&&r++}return r*Ye.N2};ae.getPenaltyN3=function(n){let t=n.size,r=0,a=0,o=0;for(let s=0;s<t;s++){a=o=0;for(let c=0;c<t;c++)a=a<<1&2047|n.get(s,c),c>=10&&(a===1488||a===93)&&r++,o=o<<1&2047|n.get(c,s),c>=10&&(o===1488||o===93)&&r++}return r*Ye.N3};ae.getPenaltyN4=function(n){let t=0,r=n.data.length;for(let o=0;o<r;o++)t+=n.data[o];return Math.abs(Math.ceil(t*100/r/5)-10)*Ye.N4};function ia(e,n,t){switch(e){case ae.Patterns.PATTERN000:return(n+t)%2===0;case ae.Patterns.PATTERN001:return n%2===0;case ae.Patterns.PATTERN010:return t%3===0;case ae.Patterns.PATTERN011:return(n+t)%3===0;case ae.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(t/3))%2===0;case ae.Patterns.PATTERN101:return n*t%2+n*t%3===0;case ae.Patterns.PATTERN110:return(n*t%2+n*t%3)%2===0;case ae.Patterns.PATTERN111:return(n*t%3+(n+t)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}ae.applyMask=function(n,t){let r=t.size;for(let a=0;a<r;a++)for(let o=0;o<r;o++)t.isReserved(o,a)||t.xor(o,a,ia(n,o,a))};ae.getBestMask=function(n,t){let r=Object.keys(ae.Patterns).length,a=0,o=1/0;for(let s=0;s<r;s++){t(s),ae.applyMask(s,n);let c=ae.getPenaltyN1(n)+ae.getPenaltyN2(n)+ae.getPenaltyN3(n)+ae.getPenaltyN4(n);ae.applyMask(s,n),c<o&&(o=c,a=s)}return a}});var tt=te(nt=>{var $e=Cn(),Tn=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],En=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];nt.getBlocksCount=function(n,t){switch(t){case $e.L:return Tn[(n-1)*4+0];case $e.M:return Tn[(n-1)*4+1];case $e.Q:return Tn[(n-1)*4+2];case $e.H:return Tn[(n-1)*4+3];default:return}};nt.getTotalCodewordsCount=function(n,t){switch(t){case $e.L:return En[(n-1)*4+0];case $e.M:return En[(n-1)*4+1];case $e.Q:return En[(n-1)*4+2];case $e.H:return En[(n-1)*4+3];default:return}}});var pr=te(_n=>{var cn=new Uint8Array(512),In=new Uint8Array(256);(function(){let n=1;for(let t=0;t<255;t++)cn[t]=n,In[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)cn[t]=cn[t-255]})();_n.log=function(n){if(n<1)throw new Error("log("+n+")");return In[n]};_n.exp=function(n){return cn[n]};_n.mul=function(n,t){return n===0||t===0?0:cn[In[n]+In[t]]}});var fr=te(un=>{var rt=pr();un.mul=function(n,t){let r=new Uint8Array(n.length+t.length-1);for(let a=0;a<n.length;a++)for(let o=0;o<t.length;o++)r[a+o]^=rt.mul(n[a],t[o]);return r};un.mod=function(n,t){let r=new Uint8Array(n);for(;r.length-t.length>=0;){let a=r[0];for(let s=0;s<t.length;s++)r[s]^=rt.mul(t[s],a);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r};un.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let r=0;r<n;r++)t=un.mul(t,new Uint8Array([1,rt.exp(r)]));return t}});var hr=te((Wo,gr)=>{var mr=fr();function it(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}it.prototype.initialize=function(n){this.degree=n,this.genPoly=mr.generateECPolynomial(this.degree)};it.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(n.length+this.degree);t.set(n);let r=mr.mod(t,this.genPoly),a=this.degree-r.length;if(a>0){let o=new Uint8Array(this.degree);return o.set(r,a),o}return r};gr.exports=it});var at=te(vr=>{vr.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40}});var ot=te(Be=>{var br="[0-9]+",aa="[A-Z $%*+\\-./:]+",pn="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";pn=pn.replace(/u/g,"\\u");var oa="(?:(?![A-Z0-9 $%*+\\-./:]|"+pn+`)(?:.|[\r
    ]))+`;Be.KANJI=new RegExp(pn,"g");Be.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Be.BYTE=new RegExp(oa,"g");Be.NUMERIC=new RegExp(br,"g");Be.ALPHANUMERIC=new RegExp(aa,"g");var sa=new RegExp("^"+pn+"$"),da=new RegExp("^"+br+"$"),la=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Be.testKanji=function(n){return sa.test(n)};Be.testNumeric=function(n){return da.test(n)};Be.testAlphanumeric=function(n){return la.test(n)}});var qe=te(fe=>{var ca=at(),st=ot();fe.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};fe.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};fe.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};fe.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};fe.MIXED={bit:-1};fe.getCharCountIndicator=function(n,t){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!ca.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?n.ccBits[0]:t<27?n.ccBits[1]:n.ccBits[2]};fe.getBestModeForData=function(n){return st.testNumeric(n)?fe.NUMERIC:st.testAlphanumeric(n)?fe.ALPHANUMERIC:st.testKanji(n)?fe.KANJI:fe.BYTE};fe.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")};fe.isValid=function(n){return n&&n.bit&&n.ccBits};function ua(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return fe.NUMERIC;case"alphanumeric":return fe.ALPHANUMERIC;case"kanji":return fe.KANJI;case"byte":return fe.BYTE;default:throw new Error("Unknown mode: "+e)}}fe.from=function(n,t){if(fe.isValid(n))return n;try{return ua(n)}catch{return t}}});var Sr=te(Qe=>{var Mn=De(),pa=tt(),xr=Cn(),Ue=qe(),dt=at(),yr=7973,wr=Mn.getBCHDigit(yr);function fa(e,n,t){for(let r=1;r<=40;r++)if(n<=Qe.getCapacity(r,t,e))return r}function kr(e,n){return Ue.getCharCountIndicator(e,n)+4}function ma(e,n){let t=0;return e.forEach(function(r){let a=kr(r.mode,n);t+=a+r.getBitsLength()}),t}function ga(e,n){for(let t=1;t<=40;t++)if(ma(e,t)<=Qe.getCapacity(t,n,Ue.MIXED))return t}Qe.from=function(n,t){return dt.isValid(n)?parseInt(n,10):t};Qe.getCapacity=function(n,t,r){if(!dt.isValid(n))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=Ue.BYTE);let a=Mn.getSymbolTotalCodewords(n),o=pa.getTotalCodewordsCount(n,t),s=(a-o)*8;if(r===Ue.MIXED)return s;let c=s-kr(r,n);switch(r){case Ue.NUMERIC:return Math.floor(c/10*3);case Ue.ALPHANUMERIC:return Math.floor(c/11*2);case Ue.KANJI:return Math.floor(c/13);case Ue.BYTE:default:return Math.floor(c/8)}};Qe.getBestVersionForData=function(n,t){let r,a=xr.from(t,xr.M);if(Array.isArray(n)){if(n.length>1)return ga(n,a);if(n.length===0)return 1;r=n[0]}else r=n;return fa(r.mode,r.getLength(),a)};Qe.getEncodedBits=function(n){if(!dt.isValid(n)||n<7)throw new Error("Invalid QR Code version");let t=n<<12;for(;Mn.getBCHDigit(t)-wr>=0;)t^=yr<<Mn.getBCHDigit(t)-wr;return n<<12|t}});var Er=te(Tr=>{var lt=De(),Nr=1335,ha=21522,Cr=lt.getBCHDigit(Nr);Tr.getEncodedBits=function(n,t){let r=n.bit<<3|t,a=r<<10;for(;lt.getBCHDigit(a)-Cr>=0;)a^=Nr<<lt.getBCHDigit(a)-Cr;return(r<<10|a)^ha}});var _r=te((es,Ir)=>{var va=qe();function tn(e){this.mode=va.NUMERIC,this.data=e.toString()}tn.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};tn.prototype.getLength=function(){return this.data.length};tn.prototype.getBitsLength=function(){return tn.getBitsLength(this.data.length)};tn.prototype.write=function(n){let t,r,a;for(t=0;t+3<=this.data.length;t+=3)r=this.data.substr(t,3),a=parseInt(r,10),n.put(a,10);let o=this.data.length-t;o>0&&(r=this.data.substr(t),a=parseInt(r,10),n.put(a,o*3+1))};Ir.exports=tn});var Rr=te((ns,Mr)=>{var ba=qe(),ct=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function rn(e){this.mode=ba.ALPHANUMERIC,this.data=e}rn.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};rn.prototype.getLength=function(){return this.data.length};rn.prototype.getBitsLength=function(){return rn.getBitsLength(this.data.length)};rn.prototype.write=function(n){let t;for(t=0;t+2<=this.data.length;t+=2){let r=ct.indexOf(this.data[t])*45;r+=ct.indexOf(this.data[t+1]),n.put(r,11)}this.data.length%2&&n.put(ct.indexOf(this.data[t]),6)};Mr.exports=rn});var Pr=te((ts,Ar)=>{var xa=qe();function an(e){this.mode=xa.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}an.getBitsLength=function(n){return n*8};an.prototype.getLength=function(){return this.data.length};an.prototype.getBitsLength=function(){return an.getBitsLength(this.data.length)};an.prototype.write=function(e){for(let n=0,t=this.data.length;n<t;n++)e.put(this.data[n],8)};Ar.exports=an});var Br=te((rs,Or)=>{var wa=qe(),ya=De();function on(e){this.mode=wa.KANJI,this.data=e}on.getBitsLength=function(n){return n*13};on.prototype.getLength=function(){return this.data.length};on.prototype.getBitsLength=function(){return on.getBitsLength(this.data.length)};on.prototype.write=function(e){let n;for(n=0;n<this.data.length;n++){let t=ya.toSJIS(this.data[n]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
    Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),e.put(t,13)}};Or.exports=on});var Lr=te((is,ut)=>{"use strict";var fn={single_source_shortest_paths:function(e,n,t){var r={},a={};a[n]=0;var o=fn.PriorityQueue.make();o.push(n,0);for(var s,c,l,d,u,g,f,v,p;!o.empty();){s=o.pop(),c=s.value,d=s.cost,u=e[c]||{};for(l in u)u.hasOwnProperty(l)&&(g=u[l],f=d+g,v=a[l],p=typeof a[l]>"u",(p||v>f)&&(a[l]=f,o.push(l,f),r[l]=c))}if(typeof t<"u"&&typeof a[t]>"u"){var h=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(h)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var t=[],r=n,a;r;)t.push(r),a=e[r],r=e[r];return t.reverse(),t},find_path:function(e,n,t){var r=fn.single_source_shortest_paths(e,n,t);return fn.extract_shortest_path_from_predecessor_list(r,t)},PriorityQueue:{make:function(e){var n=fn.PriorityQueue,t={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(t[r]=n[r]);return t.queue=[],t.sorter=e.sorter||n.default_sorter,t},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var t={value:e,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof ut<"u"&&(ut.exports=fn)});var Vr=te(sn=>{var ee=qe(),$r=_r(),qr=Rr(),Ur=Pr(),Fr=Br(),mn=ot(),Rn=De(),ka=Lr();function zr(e){return unescape(encodeURIComponent(e)).length}function gn(e,n,t){let r=[],a;for(;(a=e.exec(t))!==null;)r.push({data:a[0],index:a.index,mode:n,length:a[0].length});return r}function jr(e){let n=gn(mn.NUMERIC,ee.NUMERIC,e),t=gn(mn.ALPHANUMERIC,ee.ALPHANUMERIC,e),r,a;return Rn.isKanjiModeEnabled()?(r=gn(mn.BYTE,ee.BYTE,e),a=gn(mn.KANJI,ee.KANJI,e)):(r=gn(mn.BYTE_KANJI,ee.BYTE,e),a=[]),n.concat(t,r,a).sort(function(s,c){return s.index-c.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function pt(e,n){switch(n){case ee.NUMERIC:return $r.getBitsLength(e);case ee.ALPHANUMERIC:return qr.getBitsLength(e);case ee.KANJI:return Fr.getBitsLength(e);case ee.BYTE:return Ur.getBitsLength(e)}}function Sa(e){return e.reduce(function(n,t){let r=n.length-1>=0?n[n.length-1]:null;return r&&r.mode===t.mode?(n[n.length-1].data+=t.data,n):(n.push(t),n)},[])}function Ca(e){let n=[];for(let t=0;t<e.length;t++){let r=e[t];switch(r.mode){case ee.NUMERIC:n.push([r,{data:r.data,mode:ee.ALPHANUMERIC,length:r.length},{data:r.data,mode:ee.BYTE,length:r.length}]);break;case ee.ALPHANUMERIC:n.push([r,{data:r.data,mode:ee.BYTE,length:r.length}]);break;case ee.KANJI:n.push([r,{data:r.data,mode:ee.BYTE,length:zr(r.data)}]);break;case ee.BYTE:n.push([{data:r.data,mode:ee.BYTE,length:zr(r.data)}])}}return n}function Na(e,n){let t={},r={start:{}},a=["start"];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let l=0;l<s.length;l++){let d=s[l],u=""+o+l;c.push(u),t[u]={node:d,lastCount:0},r[u]={};for(let g=0;g<a.length;g++){let f=a[g];t[f]&&t[f].node.mode===d.mode?(r[f][u]=pt(t[f].lastCount+d.length,d.mode)-pt(t[f].lastCount,d.mode),t[f].lastCount+=d.length):(t[f]&&(t[f].lastCount=d.length),r[f][u]=pt(d.length,d.mode)+4+ee.getCharCountIndicator(d.mode,n))}}a=c}for(let o=0;o<a.length;o++)r[a[o]].end=0;return{map:r,table:t}}function Dr(e,n){let t,r=ee.getBestModeForData(e);if(t=ee.from(n,r),t!==ee.BYTE&&t.bit<r.bit)throw new Error('"'+e+'" cannot be encoded with mode '+ee.toString(t)+`.
     Suggested mode is: `+ee.toString(r));switch(t===ee.KANJI&&!Rn.isKanjiModeEnabled()&&(t=ee.BYTE),t){case ee.NUMERIC:return new $r(e);case ee.ALPHANUMERIC:return new qr(e);case ee.KANJI:return new Fr(e);case ee.BYTE:return new Ur(e)}}sn.fromArray=function(n){return n.reduce(function(t,r){return typeof r=="string"?t.push(Dr(r,null)):r.data&&t.push(Dr(r.data,r.mode)),t},[])};sn.fromString=function(n,t){let r=jr(n,Rn.isKanjiModeEnabled()),a=Ca(r),o=Na(a,t),s=ka.find_path(o.map,"start","end"),c=[];for(let l=1;l<s.length-1;l++)c.push(o.table[s[l]].node);return sn.fromArray(Sa(c))};sn.rawSplit=function(n){return sn.fromArray(jr(n,Rn.isKanjiModeEnabled()))}});var Gr=te(Kr=>{var Pn=De(),ft=Cn(),Ta=ir(),Ea=or(),Ia=sr(),_a=cr(),ht=ur(),vt=tt(),Ma=hr(),An=Sr(),Ra=Er(),Aa=qe(),mt=Vr();function Pa(e,n){let t=e.size,r=_a.getPositions(n);for(let a=0;a<r.length;a++){let o=r[a][0],s=r[a][1];for(let c=-1;c<=7;c++)if(!(o+c<=-1||t<=o+c))for(let l=-1;l<=7;l++)s+l<=-1||t<=s+l||(c>=0&&c<=6&&(l===0||l===6)||l>=0&&l<=6&&(c===0||c===6)||c>=2&&c<=4&&l>=2&&l<=4?e.set(o+c,s+l,!0,!0):e.set(o+c,s+l,!1,!0))}}function Oa(e){let n=e.size;for(let t=8;t<n-8;t++){let r=t%2===0;e.set(t,6,r,!0),e.set(6,t,r,!0)}}function Ba(e,n){let t=Ia.getPositions(n);for(let r=0;r<t.length;r++){let a=t[r][0],o=t[r][1];for(let s=-2;s<=2;s++)for(let c=-2;c<=2;c++)s===-2||s===2||c===-2||c===2||s===0&&c===0?e.set(a+s,o+c,!0,!0):e.set(a+s,o+c,!1,!0)}}function La(e,n){let t=e.size,r=An.getEncodedBits(n),a,o,s;for(let c=0;c<18;c++)a=Math.floor(c/3),o=c%3+t-8-3,s=(r>>c&1)===1,e.set(a,o,s,!0),e.set(o,a,s,!0)}function gt(e,n,t){let r=e.size,a=Ra.getEncodedBits(n,t),o,s;for(o=0;o<15;o++)s=(a>>o&1)===1,o<6?e.set(o,8,s,!0):o<8?e.set(o+1,8,s,!0):e.set(r-15+o,8,s,!0),o<8?e.set(8,r-o-1,s,!0):o<9?e.set(8,15-o-1+1,s,!0):e.set(8,15-o-1,s,!0);e.set(r-8,8,1,!0)}function za(e,n){let t=e.size,r=-1,a=t-1,o=7,s=0;for(let c=t-1;c>0;c-=2)for(c===6&&c--;;){for(let l=0;l<2;l++)if(!e.isReserved(a,c-l)){let d=!1;s<n.length&&(d=(n[s]>>>o&1)===1),e.set(a,c-l,d),o--,o===-1&&(s++,o=7)}if(a+=r,a<0||t<=a){a-=r,r=-r;break}}}function Da(e,n,t){let r=new Ta;t.forEach(function(l){r.put(l.mode.bit,4),r.put(l.getLength(),Aa.getCharCountIndicator(l.mode,e)),l.write(r)});let a=Pn.getSymbolTotalCodewords(e),o=vt.getTotalCodewordsCount(e,n),s=(a-o)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let c=(s-r.getLengthInBits())/8;for(let l=0;l<c;l++)r.put(l%2?17:236,8);return $a(r,e,n)}function $a(e,n,t){let r=Pn.getSymbolTotalCodewords(n),a=vt.getTotalCodewordsCount(n,t),o=r-a,s=vt.getBlocksCount(n,t),c=r%s,l=s-c,d=Math.floor(r/s),u=Math.floor(o/s),g=u+1,f=d-u,v=new Ma(f),p=0,h=new Array(s),T=new Array(s),S=0,C=new Uint8Array(e.buffer);for(let x=0;x<s;x++){let w=x<l?u:g;h[x]=C.slice(p,p+w),T[x]=v.encode(h[x]),p+=w,S=Math.max(S,w)}let E=new Uint8Array(r),R=0,z,b;for(z=0;z<S;z++)for(b=0;b<s;b++)z<h[b].length&&(E[R++]=h[b][z]);for(z=0;z<f;z++)for(b=0;b<s;b++)E[R++]=T[b][z];return E}function qa(e,n,t,r){let a;if(Array.isArray(e))a=mt.fromArray(e);else if(typeof e=="string"){let d=n;if(!d){let u=mt.rawSplit(e);d=An.getBestVersionForData(u,t)}a=mt.fromString(e,d||40)}else throw new Error("Invalid data");let o=An.getBestVersionForData(a,t);if(!o)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=o;else if(n<o)throw new Error(`
    The chosen QR Code version cannot contain this amount of data.
    Minimum version required to store current data is: `+o+`.
    `);let s=Da(n,t,a),c=Pn.getSymbolSize(n),l=new Ea(c);return Pa(l,n),Oa(l),Ba(l,n),gt(l,t,0),n>=7&&La(l,n),za(l,s),isNaN(r)&&(r=ht.getBestMask(l,gt.bind(null,l,t))),ht.applyMask(r,l),gt(l,t,r),{modules:l,version:n,errorCorrectionLevel:t,maskPattern:r,segments:a}}Kr.create=function(n,t){if(typeof n>"u"||n==="")throw new Error("No input text");let r=ft.M,a,o;return typeof t<"u"&&(r=ft.from(t.errorCorrectionLevel,ft.M),a=An.from(t.version),o=ht.from(t.maskPattern),t.toSJISFunc&&Pn.setToSJISFunction(t.toSJISFunc)),qa(n,a,r,o)}});var bt=te(Je=>{function Hr(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");let t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}Je.getOptions=function(n){n||(n={}),n.color||(n.color={});let t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,a=n.scale||4;return{width:r,scale:r?4:a,margin:t,color:{dark:Hr(n.color.dark||"#000000ff"),light:Hr(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}};Je.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale};Je.getImageWidth=function(n,t){let r=Je.getScale(n,t);return Math.floor((n+t.margin*2)*r)};Je.qrToImageData=function(n,t,r){let a=t.modules.size,o=t.modules.data,s=Je.getScale(a,r),c=Math.floor((a+r.margin*2)*s),l=r.margin*s,d=[r.color.light,r.color.dark];for(let u=0;u<c;u++)for(let g=0;g<c;g++){let f=(u*c+g)*4,v=r.color.light;if(u>=l&&g>=l&&u<c-l&&g<c-l){let p=Math.floor((u-l)/s),h=Math.floor((g-l)/s);v=d[o[p*a+h]?1:0]}n[f++]=v.r,n[f++]=v.g,n[f++]=v.b,n[f]=v.a}}});var Wr=te(On=>{var xt=bt();function Ua(e,n,t){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=t,n.width=t,n.style.height=t+"px",n.style.width=t+"px"}function Fa(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}On.render=function(n,t,r){let a=r,o=t;typeof a>"u"&&(!t||!t.getContext)&&(a=t,t=void 0),t||(o=Fa()),a=xt.getOptions(a);let s=xt.getImageWidth(n.modules.size,a),c=o.getContext("2d"),l=c.createImageData(s,s);return xt.qrToImageData(l.data,n,a),Ua(c,o,s),c.putImageData(l,0,0),o};On.renderToDataURL=function(n,t,r){let a=r;typeof a>"u"&&(!t||!t.getContext)&&(a=t,t=void 0),a||(a={});let o=On.render(n,t,a),s=a.type||"image/png",c=a.rendererOpts||{};return o.toDataURL(s,c.quality)}});var Jr=te(Qr=>{var ja=bt();function Yr(e,n){let t=e.a/255,r=n+'="'+e.hex+'"';return t<1?r+" "+n+'-opacity="'+t.toFixed(2).slice(1)+'"':r}function wt(e,n,t){let r=e+n;return typeof t<"u"&&(r+=" "+t),r}function Va(e,n,t){let r="",a=0,o=!1,s=0;for(let c=0;c<e.length;c++){let l=Math.floor(c%n),d=Math.floor(c/n);!l&&!o&&(o=!0),e[c]?(s++,c>0&&l>0&&e[c-1]||(r+=o?wt("M",l+t,.5+d+t):wt("m",a,0),a=0,o=!1),l+1<n&&e[c+1]||(r+=wt("h",s),s=0)):a++}return r}Qr.render=function(n,t,r){let a=ja.getOptions(t),o=n.modules.size,s=n.modules.data,c=o+a.margin*2,l=a.color.light.a?"<path "+Yr(a.color.light,"fill")+' d="M0 0h'+c+"v"+c+'H0z"/>':"",d="<path "+Yr(a.color.dark,"stroke")+' d="'+Va(s,o,a.margin)+'"/>',u='viewBox="0 0 '+c+" "+c+'"',f='<svg xmlns="http://www.w3.org/2000/svg" '+(a.width?'width="'+a.width+'" height="'+a.width+'" ':"")+u+' shape-rendering="crispEdges">'+l+d+`</svg>
    `;return typeof r=="function"&&r(null,f),f}});var Zr=te(hn=>{var Ka=nr(),yt=Gr(),Xr=Wr(),Ga=Jr();function kt(e,n,t,r,a){let o=[].slice.call(arguments,1),s=o.length,c=typeof o[s-1]=="function";if(!c&&!Ka())throw new Error("Callback required as last argument");if(c){if(s<2)throw new Error("Too few arguments provided");s===2?(a=t,t=n,n=r=void 0):s===3&&(n.getContext&&typeof a>"u"?(a=r,r=void 0):(a=r,r=t,t=n,n=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(t=n,n=r=void 0):s===2&&!n.getContext&&(r=t,t=n,n=void 0),new Promise(function(l,d){try{let u=yt.create(t,r);l(e(u,n,r))}catch(u){d(u)}})}try{let l=yt.create(t,r);a(null,e(l,n,r))}catch(l){a(l)}}hn.create=yt.create;hn.toCanvas=kt.bind(null,Xr.render);hn.toDataURL=kt.bind(null,Xr.renderToDataURL);hn.toString=kt.bind(null,function(e,n,t){return Ga.render(e,t)})});var Bo={};Xi(Bo,{apply:()=>Oo,inject:()=>Po,name:()=>Ao,resolveRequestUrl:()=>qi});module.exports=Zi(Bo);var y=require("react"),$i=Zt(Zr(),1);var Bn={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},ei={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function Ln(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?ei:Bn}function zn(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Dn=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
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
    `;var vn="2026-12-26.1";var ni={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},ti={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var ri="data-dpui-style",St="data-dpui-rev",Ct=Symbol.for("dsh-provider-ui.style-refcount.v2"),Nt=globalThis;function Ha(){return Nt[Ct]||(Nt[Ct]={counts:new WeakMap}),Nt[Ct].counts}function Wa(e,n){return e.localeCompare(n,"en",{numeric:!0})}function $n(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Ha(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${ri}="${"v2"}"]`,a=e.head.querySelector(r);if(!a)a=e.createElement("style"),a.setAttribute(ri,"v2"),a.setAttribute(St,vn),a.textContent=Dn,e.head.appendChild(a);else{let s=a.getAttribute(St)??"";Wa(vn,s)>0&&(a.setAttribute(St,vn),a.textContent=Dn)}let o=!1;return()=>{if(o)return;o=!0;let s=n.get(e)??0;s<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,s-1)}}function Ya(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function Qa(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function ii(e,n){if(Qa(e))return 0;let t=ni[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let a=r.getComputedStyle(e).getPropertyValue(ti[n]);return Ya(a)??t}catch{return t}}var oi=require("react"),ai="data-dpui-gutter",Tt=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),Et=globalThis;function Ja(){return Et[Tt]||(Et[Tt]=new WeakMap),Et[Tt]}function Xa(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function si(e,n=!0){(0,oi.useEffect)(()=>{if(!n)return;let t=Xa(e.current);if(!t)return;let r=Ja(),a=r.get(t)??0;return r.set(t,a+1),a===0&&t.setAttribute(ai,"stable"),()=>{let o=r.get(t)??0;o<=1?(r.delete(t),t.removeAttribute(ai)):r.set(t,o-1)}},[n,e])}var di="data-dpui-page-zoom";function li(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function xn(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(di)??e.documentElement?.getAttribute(di);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?li(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let a=e.documentElement?li(t.getComputedStyle(e.documentElement).zoom):null;if(a!==null&&a!==1)return a}return 1}function pi(e,n=xn()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function It(e,n=xn()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function fi(e=typeof window>"u"?void 0:window,n=xn(e?.document)){return It({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function Xe(e,n){return Number.isFinite(e)?e:n}function mi(e,n,t,r={}){let a=Math.max(0,Xe(r.margin??12,12)),o=Math.max(0,Xe(r.gap??8,8)),s=r.side??"above",c=r.align??"end",l=Math.max(0,Xe(n.width,0)),d=Math.max(0,Xe(n.height,0)),u=Math.max(0,Xe(t.width,0)),g=Math.max(0,Xe(t.height,0)),f={above:Math.max(0,e.top-o-a),below:Math.max(0,g-e.bottom-o-a),left:Math.max(0,e.left-o-a),right:Math.max(0,u-e.right-o-a)},v={above:"below",below:"above",left:"right",right:"left"},p=s==="left"||s==="right"?l:d,h=v[s],T=f[s]>=p||f[s]>=f[h]?s:h,S=Math.max(0,Xe(r.minHeight??120,120)),C=T==="above"||T==="below"?f[T]:Math.max(0,g-a*2),E=Math.min(r.maxHeight??520,Math.max(S,C)),R=Math.max(0,Math.min(E,Math.max(S,g-a*2))),z=Math.min(d,R),b=c==="end"?e.right-l:e.left,x=c==="end"?"right":"left",w=b,D=e.bottom+o,O=`${x} top`;T==="above"?(w=b,D=e.top-z-o,O=`${x} bottom`):T==="below"?(w=b,D=e.bottom+o,O=`${x} top`):T==="left"?(w=e.left-l-o,D=e.bottom-z,O="right bottom"):(w=e.right+o,D=e.bottom-z,O="left bottom");let G=Math.max(a,u-l-a),V=Math.max(a,g-z-a);return w=Math.min(Math.max(a,w),G),D=Math.min(Math.max(a,D),V),{left:w,top:D,maxHeight:R,side:T,transformOrigin:O}}var ci=Symbol.for("dsh-provider-ui.overlay-registry.v2"),ui=globalThis;function _t(){let e=ui[ci];if(e)return e;let n={popovers:new Map,modals:[]};return ui[ci]=n,n}function gi(e,n){let t=_t();for(let[a,o]of Array.from(t.popovers.entries()))a!==e&&o.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}function hi(e,n){let t=_t();t.modals=t.modals.filter(a=>a.id!==e),t.modals.push({id:e,close:n});let r=!1;return()=>{if(r)return;r=!0;let a=t.modals.findIndex(o=>o.id===e&&o.close===n);a>=0&&t.modals.splice(a,1)}}function Mt(e){let n=_t().modals;return n.length>0&&n[n.length-1]?.id===e}var le=require("react");function qn({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[a,o]=(0,le.useState)(e),[s,c]=(0,le.useState)(!1),l=(0,le.useRef)(!1),d=(0,le.useRef)(!1),u=(0,le.useRef)(e),g=(0,le.useRef)(e),f=(0,le.useRef)(null),v=(0,le.useCallback)(()=>{f.current!==null&&(clearTimeout(f.current),f.current=null)},[]);(0,le.useEffect)(()=>v,[v]),(0,le.useEffect)(()=>{!l.current&&!d.current&&(g.current=e,u.current=e,o(e))},[e]);let p=(0,le.useCallback)(x=>{v(),d.current=!1;let w=r?x.trim():x;g.current=w,u.current=w,w!==x&&o(w),w!==e&&n(w)},[v,n,r,e]),h=(0,le.useCallback)(x=>{t<=0||(v(),f.current=setTimeout(()=>{f.current=null,l.current||p(x)},t))},[v,t,p]),T=(0,le.useCallback)(()=>{l.current||p(g.current)},[p]),S=(0,le.useCallback)(()=>{v(),d.current=!1;let x=u.current;g.current=x,o(x)},[v]),C=(0,le.useCallback)(x=>{let w=x.target.value;d.current||(u.current=e,d.current=!0),g.current=w,o(w),l.current||h(w)},[h,e]),E=(0,le.useCallback)(()=>{l.current=!0,c(!0),v()},[v]),R=(0,le.useCallback)(x=>{l.current=!1,c(!1);let w=x.currentTarget.value;g.current=w,o(w),h(w)},[h]),z=(0,le.useCallback)(()=>{!l.current&&d.current&&p(g.current)},[p]),b=(0,le.useCallback)(x=>{l.current||x.nativeEvent.isComposing||(x.key==="Escape"?(x.preventDefault(),S()):x.key==="Enter"&&x.currentTarget.tagName==="INPUT"&&p(g.current))},[p,S]);return{value:a,dirty:a!==e,composing:s,commitNow:T,revert:S,inputProps:{value:a,onChange:C,onCompositionStart:E,onCompositionEnd:R,onBlur:z,onKeyDown:b}}}var J=require("react");function Za(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function vi(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function Rt(e,n){if(n.size===0)return e;let t={...e};for(let[r,a]of n)t[r]=a.value;return t}function eo(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let a of r.keys)t.add(a);return t}function At({source:e,revision:n,onCommit:t,isFieldEqual:r=Za,rejectedMessage:a="Settings update was rejected"}){let o=(0,J.useRef)(e),s=(0,J.useRef)(n),c=(0,J.useRef)(t),l=(0,J.useRef)(r),d=(0,J.useRef)(a),u=(0,J.useRef)(!0),g=(0,J.useRef)(0),f=(0,J.useRef)(!1),v=(0,J.useRef)(null),p=(0,J.useRef)([]),h=(0,J.useRef)(new Map),T=(0,J.useRef)({}),S=(0,J.useRef)(new Map),[C,E]=(0,J.useState)(()=>new Map),[R,z]=(0,J.useState)(()=>new Set),[b,x]=(0,J.useState)(()=>({})),w=(0,J.useCallback)(()=>{for(let[_,k]of h.current)vi(k,o.current[_],s.current,l.current)&&h.current.delete(_)},[]),D=(0,J.useCallback)(()=>{u.current&&(w(),E(new Map(h.current)),z(eo(v.current,p.current)),x({...T.current}))},[w]);(0,J.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,J.useEffect)(()=>{o.current=e,s.current=n,c.current=t,l.current=r,d.current=a,w()},[r,t,w,a,n,e]);let O=(0,J.useCallback)(async()=>{if(!f.current){f.current=!0;try{for(;p.current.length>0;){let _=p.current.shift();v.current=_,D();let k=Rt(o.current,h.current),A=!1,Z;try{A=await c.current(_.patch,k)!==!1,A||(Z=new Error(d.current))}catch(K){A=!1,Z=K}v.current=null;for(let K of _.keys){let ce=h.current.get(K);!ce||ce.generation!==_.generation||(A?l.current(o.current[K],ce.value)?h.current.delete(K):h.current.set(K,{...ce,settled:!0,settledRevision:s.current}):(h.current.delete(K),T.current={...T.current,[K]:Z},S.current.set(K,_.patch)))}D();for(let K of _.resolvers)K(A)}}finally{f.current=!1,v.current=null}}},[D]),G=(0,J.useCallback)(_=>{let k=Object.keys(_);if(k.length===0)return Promise.resolve(!0);w();let A=Rt(o.current,h.current);if(!k.some(L=>!l.current(A[L],_[L])||T.current[L]!==void 0))return Promise.resolve(!0);let K=++g.current,ce={...T.current};for(let L of k){delete ce[L],S.current.delete(L);let W=h.current.get(L);h.current.set(L,{value:_[L],generation:K,settled:!1,baseValue:W?W.baseValue:o.current[L],settledRevision:void 0})}T.current=ce;let Me=k.map(String).toSorted().join("\0");return new Promise(L=>{let W=p.current[p.current.length-1];W&&W.keySig===Me?(W.patch={...W.patch,..._},W.generation=K,W.resolvers.push(L)):p.current.push({keys:k,keySig:Me,patch:{..._},generation:K,resolvers:[L]}),D(),O()})},[O,w,D]),V=(0,J.useCallback)((_,k)=>{let A={[_]:k};return G(A)},[G]),Q=(0,J.useCallback)(async _=>{if(_!==void 0){let Z=S.current.get(_);return Z?G(Z):!0}let k=Array.from(new Set(S.current.values()));if(k.length===0)return!0;let A=!0;for(let Z of k)await G(Z)||(A=!1);return A},[G]),N=(0,J.useCallback)(_=>{if(_!==void 0){if(T.current[_]===void 0&&!S.current.has(_))return;let k={...T.current};delete k[_],T.current=k,S.current.delete(_)}else{if(Object.keys(T.current).length===0&&S.current.size===0)return;T.current={},S.current.clear()}D()},[D]),B;for(let[_,k]of C)vi(k,e[_],n,r)&&(B??=new Map(C),B.delete(_));B&&E(B);let I=(0,J.useMemo)(()=>Rt(e,C),[e,C]),M=(0,J.useCallback)(_=>R.has(_),[R]),$=(0,J.useCallback)(_=>b[_],[b]);return{value:I,pending:R.size>0,pendingKeys:R,errors:b,isPending:M,errorOf:$,update:G,setField:V,retry:Q,clearError:N}}var Un=require("react/jsx-runtime"),ge=require("react");var Fn={isMobile:!1,embedded:!1,messages:Bn},jn=(0,ge.createContext)(Fn);function xi(e){let[n,t]=(0,ge.useState)(()=>e&&typeof document<"u"?zn(document):void 0);return(0,ge.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(zn(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let a=new window.MutationObserver(r);return a.observe(document.documentElement,{attributeFilter:["lang"]}),()=>a.disconnect()},[e]),e?n:void 0}function ve(){return(0,ge.useContext)(jn)}function wi({portal:e,viewport:n,theme:t,locale:r,isMobile:a,embedded:o,close:s,messages:c,children:l}){(0,ge.useInsertionEffect)(()=>$n(),[]);let d=(0,ge.useContext)(jn),u=d===Fn,g=r===void 0&&d.locale===void 0,f=xi(g),v=r??d.locale??f,p=(0,ge.useMemo)(()=>{let T=u||r!==void 0&&r!==d.locale?Ln(v):d.messages;return c?{...T,...c}:T},[u,r,c,d.locale,d.messages,v]),h=(0,ge.useMemo)(()=>({portal:e??d.portal,viewport:n??d.viewport,theme:t??d.theme,locale:v,isMobile:a??d.isMobile,embedded:o??d.embedded,close:s??d.close,messages:p}),[s,o,a,p,d,e,v,t,n]);return(0,Un.jsx)(jn.Provider,{value:h,children:l})}function bi(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function Ze({theme:e,contents:n=!1,className:t,style:r,ref:a,children:o,...s}){let c=ve(),l=c===Fn,d=xi(l),[u,g]=(0,ge.useState)(()=>typeof document>"u"?void 0:bi(document));(0,ge.useInsertionEffect)(()=>$n(),[]),(0,ge.useEffect)(()=>{let E=()=>g(bi(document));E();let R=new window.MutationObserver(E);for(let z of[document.documentElement,document.body])R.observe(z,{attributeFilter:["class","data-ds-dark-theme"]});return()=>R.disconnect()},[]);let f=u??"light",v=e??c.theme,p=v??u,h=v&&v!==f?v:void 0,T=n?{display:"contents",...r}:r,S=(0,ge.useMemo)(()=>l&&d?{...Fn,locale:d,messages:Ln(d)}:null,[d,l]),C=S?(0,Un.jsx)(jn.Provider,{value:S,children:o}):o;return(0,Un.jsx)("div",{...s,ref:a,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":p,"data-dpui-theme-force":h,style:T,children:C})}var Fe=require("react/jsx-runtime"),Re=require("react");var me=(...e)=>e.filter(Boolean).join(" ");function Pt(e,n){return typeof e=="string"&&e.length>0?e:n}function P({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:a,className:o,type:s="button",children:c,ref:l,...d}){return(0,Fe.jsxs)("button",{...d,ref:l,type:s,className:me("dp2-button",o),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:a||t,"aria-busy":t||void 0,children:[t?(0,Fe.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,Fe.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:c})]})}function Ot({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:a=3e3,onKeyDown:o,variant:s="danger",...c}){let{messages:l}=ve(),[d,u]=(0,Re.useState)(!1),g=(0,Re.useRef)(null);r&&d&&u(!1);let f=(0,Re.useCallback)(()=>{g.current!==null&&clearTimeout(g.current),g.current=null},[]);return(0,Re.useEffect)(()=>f,[f]),(0,Re.useEffect)(()=>{r&&f()},[f,r]),(0,Fe.jsx)(P,{...c,variant:s,disabled:r,onClick:()=>{if(!r){if(d){f(),u(!1),t();return}u(!0),f(),g.current=setTimeout(()=>{g.current=null,u(!1)},a)}},onKeyDown:h=>{d&&h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),f(),u(!1)),o?.(h)},"aria-live":"polite","data-confirming":d?"true":void 0,children:d?n??l.confirm:e})}function ke({checked:e,onChange:n,disabled:t,className:r,ref:a,...o}){let[s,c]=(0,Re.useState)(!1);return(0,Fe.jsx)("button",{...o,ref:a,type:"button",role:"switch",className:me("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":s?"true":void 0,onClick:()=>{t||(c(!0),n(!e))},children:(0,Fe.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var dn=require("react/jsx-runtime"),no=require("react");function Le({className:e,ref:n,...t}){return(0,dn.jsx)("input",{...t,ref:n,className:me("dp2-input",e)})}function Vn({className:e,ref:n,...t}){return(0,dn.jsx)("textarea",{...t,ref:n,className:me("dp2-textarea",e)})}function je({className:e,ref:n,...t}){return(0,dn.jsx)("select",{...t,ref:n,className:me("dp2-select",e)})}var xe=require("react/jsx-runtime"),Kn=require("react");function pe({tone:e="default",className:n,...t}){return(0,xe.jsx)("span",{...t,className:me("dp2-tag",n),"data-tone":e})}function Bt({active:e=!1,className:n,ref:t,type:r="button",...a}){return(0,xe.jsx)("button",{...a,ref:t,type:r,className:me("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Lt({tone:e="idle",className:n,...t}){return(0,xe.jsx)("span",{...t,"aria-hidden":"true",className:me("dp2-status-dot",n),"data-tone":e})}function ze({kind:e="info",icon:n,title:t,action:r,dismissible:a=!1,onDismiss:o,dismissLabel:s,role:c,className:l,children:d,...u}){let{messages:g}=ve(),[f,v]=(0,Kn.useState)(!1);if(f)return null;let p=s??g.dismiss,h=Pt(s,g.dismiss),T=r!==void 0||a;return(0,xe.jsxs)("div",{...u,className:me("dp2-notice",l),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":a?"true":void 0,role:c??(e==="error"?"alert":"status"),children:[n!==void 0?(0,xe.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,xe.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,xe.jsx)("div",{className:"dp2-notice-title",children:t}):null,d!==void 0?(0,xe.jsx)("div",{className:"dp2-notice-content",children:d}):null]}),T?(0,xe.jsxs)("div",{className:"dp2-notice-actions",children:[r,a?(0,xe.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":h,onClick:()=>{o||v(!0),o?.()},children:(0,xe.jsx)("span",{"aria-hidden":"true",children:p})}):null]}):null]})}function Ie({label:e,value:n,className:t,...r}){return(0,xe.jsxs)("div",{...r,className:me("dp2-key-value",t),children:[(0,xe.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,xe.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var Ve=require("react/jsx-runtime");function re({as:e="span",size:n="sm",tone:t="default",weight:r,mono:a=!1,truncate:o=!1,wrap:s,htmlFor:c,className:l,...d}){return(0,Ve.jsx)(e,{...d,htmlFor:e==="label"?c:void 0,className:me("dp2-text",l),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":a?"true":void 0,"data-truncate":o?"true":void 0,"data-wrap":s})}function wn({icon:e,title:n,description:t,action:r,surface:a="card",align:o="center",compact:s=!1,className:c,...l}){return(0,Ve.jsxs)("div",{...l,className:me("dp2-empty-state",c),"data-surface":a,"data-align":o,"data-compact":s?"true":void 0,children:[e!==void 0?(0,Ve.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,Ve.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,Ve.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,Ve.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var zt=require("react/jsx-runtime");function ue({gap:e,className:n,style:t,...r}){return(0,zt.jsx)("div",{...r,className:me("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function X({gap:e,between:n=!1,wrap:t=!0,align:r,className:a,style:o,...s}){return(0,zt.jsx)("div",{...s,className:me("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",a),"data-align":r&&r!=="center"?r:void 0,style:{...o,...e?{"--dp2-row-gap":e}:void 0}})}var Gn=require("react/jsx-runtime"),we=require("react");function Hn({className:e,children:n,ref:t,...r}){return(0,Gn.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function to(e){return e.querySelector('[data-active="true"]')}function Wn(e){let n=(0,we.useRef)(null),t=(0,we.useRef)(null),r=(0,we.useRef)(null),a=(0,we.useRef)(null),o=(0,we.useRef)(!1),s=(0,we.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),c=(0,we.useCallback)(()=>{let u=n.current;if(!u)return;let g=to(u);if(!g){a.current=null,o.current=!1,u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated");return}let f=u.getBoundingClientRect(),v=g.getBoundingClientRect();if(f.width<=0||v.width<=0||v.height<=0)return;let p=u.offsetWidth>0?f.width/u.offsetWidth:1,h=Number.isFinite(p)&&p>0?p:1,T=Math.round(((v.left-f.left)/h-u.clientLeft)*100)/100,S=Math.round(((v.top-f.top)/h-u.clientTop)*100)/100,C=Math.round(v.width/h*100)/100,E=Math.round(v.height/h*100)/100,R=a.current;R&&R.x===T&&R.y===S&&R.w===C&&R.h===E||(a.current={x:T,y:S,w:C,h:E},u.style.setProperty("--dp2-highlight-x",`${T}px`),u.style.setProperty("--dp2-highlight-y",`${S}px`),u.style.setProperty("--dp2-highlight-w",`${C}px`),u.style.setProperty("--dp2-highlight-h",`${E}px`),u.setAttribute("data-has-highlight","true"),o.current||(o.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),l=(0,we.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){c();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,c()})},[c]),d=(0,we.useCallback)(()=>{s(),a.current=null,o.current=!1;let u=n.current;u&&(u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated"),u.style.removeProperty("--dp2-highlight-x"),u.style.removeProperty("--dp2-highlight-y"),u.style.removeProperty("--dp2-highlight-w"),u.style.removeProperty("--dp2-highlight-h"))},[s]);return(0,we.useLayoutEffect)(c,[e,c]),(0,we.useLayoutEffect)(()=>{let u=n.current;if(!u)return d;let g=typeof ResizeObserver=="function"?new ResizeObserver(l):null,f=new Set,v=()=>{if(!g)return;let T=new Set(Array.from(u.children));for(let S of f)T.has(S)||(g.unobserve(S),f.delete(S));for(let S of T)f.has(S)||(g.observe(S),f.add(S))};g?.observe(u),v();let p=typeof MutationObserver=="function"?new MutationObserver(()=>{v(),l()}):null;p?.observe(u,{childList:!0});let h=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{h||l()}),()=>{h=!0,p?.disconnect(),g?.disconnect(),f.clear(),d()}},[l,d]),{ref:n,handle:{reflow:l,release:d}}}function yi(e,n,t){for(let r=1;r<=e.length;r+=1){let a=(n+t*r+e.length)%e.length;if(!e[a]?.disabled)return a}return-1}function Dt(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function Yn({options:e,value:n,onChange:t,ariaLabel:r,disabled:a=!1,className:o}){let{ref:s}=Wn(n),c=(0,we.useRef)([]),l=e.findIndex(g=>g.value===n&&!g.disabled),d=l>=0?l:Dt(e,!1),u=(g,f)=>{if(a)return;let v=-1;if(g.key==="ArrowRight"||g.key==="ArrowDown"?v=yi(e,f,1):g.key==="ArrowLeft"||g.key==="ArrowUp"?v=yi(e,f,-1):g.key==="Home"?v=Dt(e,!1):g.key==="End"&&(v=Dt(e,!0)),v<0)return;g.preventDefault(),c.current[v]?.focus();let p=e[v];p&&!p.disabled&&p.value!==n&&t(p.value)};return(0,Gn.jsx)(Hn,{ref:s,className:o,role:"radiogroup","aria-label":r,"aria-disabled":a||void 0,children:e.map((g,f)=>{let v=g.value===n,p=a||g.disabled;return(0,Gn.jsx)("button",{ref:h=>{c.current[f]=h},type:"button",className:"dp2-segment",role:"radio","aria-checked":v,"data-active":v?"true":void 0,tabIndex:f===d?0:-1,disabled:p,onClick:()=>{!p&&g.value!==n&&t(g.value)},onKeyDown:h=>u(h,f),children:g.label},g.value)})})}var ne=require("react/jsx-runtime"),j=Zt(require("react"),1);function ki(e){return e?Array.from(e.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(n=>!n.closest("[inert]")&&!n.hidden):[]}var ro=280,io=160;function ao(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function $t(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Si(e,n){let[t,r]=(0,j.useState)(e),[a,o]=(0,j.useState)(e),s=(0,j.useRef)(void 0);return e&&!t&&r(!0),!e&&a&&o(!1),(0,j.useEffect)(()=>()=>{s.current!==void 0&&clearTimeout(s.current)},[]),(0,j.useEffect)(()=>{if(e){s.current!==void 0&&(clearTimeout(s.current),s.current=void 0);let d=!1;return queueMicrotask(()=>{d||o(!0)}),()=>{d=!0}}if(!t)return;let c=n.current,l=c?ii(c,"exit"):0;if(l<=0){let d=!1;return queueMicrotask(()=>{d||r(!1)}),()=>{d=!0}}return s.current=setTimeout(()=>{s.current=void 0,r(!1)},l),()=>{s.current!==void 0&&(clearTimeout(s.current),s.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&a}}function oo(e){return e!==null&&!e.closest("[inert]")}function so(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function Ci({trigger:e,title:n,children:t,open:r,defaultOpen:a=!1,onOpenChange:o,closeLabel:s,showClose:c=!0,headerAction:l,className:d,side:u="above",align:g="end"}){let f=ve(),v=s??f.messages.close,p=(0,j.useRef)(null),h=(0,j.useRef)(null),T=(0,j.useRef)(null),[S,C]=(0,j.useState)(a),E=r!==void 0,R=E?r:S,[z,b]=(0,j.useState)(null),{present:x,visible:w}=Si(R,h),D=(0,j.useRef)(R);(0,j.useEffect)(()=>{D.current=R},[R]);let G=`dp2-popover-${(0,j.useId)()}`,V=`${G}-title`,Q=typeof n=="string"&&n.trim().length>0,N=(0,j.useRef)(null),B=(0,j.useCallback)(L=>{L&&!oo(p.current)||(L&&(T.current=p.current),D.current=L,E||C(L),o?.(L))},[E,o]),I=(0,j.useCallback)(()=>{let L=p.current,W=h.current;if(!L||!W||typeof window>"u")return;let de=xn(L.ownerDocument),m=pi(L.getBoundingClientRect(),de),q=f.viewport?It(f.viewport,de):fi(window,de);b(mi(m,{width:W.offsetWidth||ro,height:W.offsetHeight||io},q,{side:u,align:g}))},[g,u,f.viewport]);(0,j.useLayoutEffect)(()=>{if(!x)return;I();let L=h.current,W=p.current,de=typeof ResizeObserver>"u"?null:new ResizeObserver(I);de&&(L&&de.observe(L),W&&de.observe(W));let m=()=>I();return window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),()=>{de?.disconnect(),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}},[I,x]),(0,j.useEffect)(()=>{if(!(!x||!R))return N.current?.(),N.current=gi(G,()=>B(!1)),()=>{N.current?.(),N.current=null}},[G,R,x,B]);let M=(0,j.useCallback)(L=>{L.key==="Escape"&&(L.preventDefault(),B(!1),$t(T,D))},[B]);(0,j.useEffect)(()=>{if(!x||!R||!w||typeof document>"u")return;let L=h.current;L&&!L.contains(document.activeElement)&&L.focus({preventScroll:!0})},[R,x,w]),(0,j.useEffect)(()=>{if(!x||!R||typeof document>"u")return;let L=W=>{let de=W.target;!de||p.current?.contains(de)||h.current?.contains(de)||B(!1)};return document.addEventListener("pointerdown",L,!0),f.portal||document.addEventListener("keydown",M,!0),()=>{document.removeEventListener("pointerdown",L,!0),f.portal||document.removeEventListener("keydown",M,!0)}},[M,R,x,B,f.portal]);let $=(0,j.useCallback)(L=>{let W=L.key;if(W!=="ArrowDown"&&W!=="ArrowUp"&&W!=="Home"&&W!=="End")return;let de=h.current;if(!de)return;let m=de.ownerDocument.activeElement;if(m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA"||m.tagName==="SELECT"))return;let q=Array.from(de.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(ie=>!ie.closest("[inert]")&&!ie.hidden);if(q.length===0)return;L.preventDefault();let F=m?q.indexOf(m):-1,Y=0;W==="Home"?Y=0:W==="End"?Y=q.length-1:W==="ArrowDown"?Y=F<0?0:(F+1)%q.length:W==="ArrowUp"&&(Y=F<0?q.length-1:(F-1+q.length)%q.length),q[Y]?.focus()},[]),_=e.props.ref,k=e.props.onClick,A=(0,j.useCallback)(L=>{p.current=L,ao(_,L)},[_]),Z=j.default.cloneElement(e,{ref:A,"aria-haspopup":"dialog","aria-expanded":R,onClick:L=>{k?.(L),L.defaultPrevented||B(!R)}}),K=x?(0,ne.jsxs)("div",{ref:h,className:d?`dp2-popover ${d}`:"dp2-popover","data-open":w?"true":"false","data-placement":z?.side??u,role:"dialog","aria-label":Q?n:void 0,"aria-labelledby":Q?void 0:V,style:so(z,w),tabIndex:-1,onKeyDown:$,children:[(0,ne.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ne.jsx)("strong",{id:V,className:"dp2-overlay-title",title:Q?n:void 0,children:n}),l!==void 0||c?(0,ne.jsxs)("div",{className:"dp2-overlay-actions",children:[l,c?(0,ne.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":v,onClick:()=>{B(!1),$t(T,D)},children:v}):null]}):null]}),(0,ne.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,ce=f.portal,Me=K?ce?(0,ne.jsx)(ce,{onKeyDownCapture:M,children:(0,ne.jsx)(Ze,{contents:!0,children:K})}):K:null;return(0,ne.jsxs)(ne.Fragment,{children:[Z,Me]})}function Ni({icon:e,description:n,className:t,children:r,type:a="button",...o}){return(0,ne.jsxs)("button",{...o,type:a,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,ne.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,ne.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,ne.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,ne.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function Ti({className:e}){return(0,ne.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}function Qn({open:e,onOpenChange:n,title:t,children:r,footer:a,size:o="md",closeLabel:s,showClose:c=!0,headerAction:l,className:d}){let u=ve(),g=s??u.messages.close,f=(0,j.useRef)(null),v=(0,j.useRef)(null),{present:p,visible:h}=Si(e,f),T=(0,j.useRef)(e);(0,j.useEffect)(()=>{T.current=e},[e]);let C=`dp2-modal-${(0,j.useId)()}`,E=`${C}-title`,R=typeof t=="string"&&t.trim().length>0,z=(0,j.useRef)(null),b=(0,j.useCallback)(()=>{T.current=!1,n?.(!1),$t(v,T)},[n]);(0,j.useEffect)(()=>{if(!(!p||!e))return z.current?.(),z.current=hi(C,b),()=>{z.current?.(),z.current=null}},[C,e,p,b]);let x=(0,j.useCallback)(O=>{if(!Mt(C))return;if(O.key==="Escape"){O.preventDefault(),b();return}if(O.key!=="Tab"||!f.current)return;let G=ki(f.current);if(G.length===0){O.preventDefault(),f.current.focus();return}let V=G[0],Q=G[G.length-1];!V||!Q||(O.shiftKey&&document.activeElement===V?(O.preventDefault(),Q.focus()):!O.shiftKey&&document.activeElement===Q&&(O.preventDefault(),V.focus()))},[C,b]);(0,j.useEffect)(()=>{if(!p||!e||!h||typeof document>"u")return;let O=f.current;if(!O||O.contains(document.activeElement))return;let G=ki(O)[0],V=!1;return queueMicrotask(()=>{if(V)return;let Q=G??O;Q.isConnected&&Q.focus()}),()=>{V=!0}},[e,p,h]),(0,j.useEffect)(()=>{if(!(!p||!e||typeof document>"u"))return u.portal||document.addEventListener("keydown",x,!0),()=>{u.portal||document.removeEventListener("keydown",x,!0)}},[x,e,p,u.portal]),(0,j.useLayoutEffect)(()=>{e&&typeof document<"u"&&document.activeElement&&document.activeElement!==document.body&&(v.current=document.activeElement)},[e]);let w=p?(0,ne.jsx)("div",{className:"dp2-modal-scrim","data-open":h?"true":"false",onPointerDown:O=>{O.target===O.currentTarget&&Mt(C)&&b()},children:(0,ne.jsxs)("div",{ref:f,className:d?`dp2-modal ${d}`:"dp2-modal","data-size":o,role:"dialog","aria-modal":"true","aria-label":R?t:void 0,"aria-labelledby":R?void 0:E,tabIndex:-1,children:[(0,ne.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ne.jsx)("strong",{id:E,className:"dp2-overlay-title",children:t}),l!==void 0||c?(0,ne.jsxs)("div",{className:"dp2-overlay-actions",children:[l,c?(0,ne.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":g,onClick:b,children:g}):null]}):null]}),(0,ne.jsx)("div",{className:"dp2-overlay-body",children:r}),a!==void 0?(0,ne.jsx)("div",{className:"dp2-overlay-foot",children:a}):null]})}):null,D=u.portal;return w?D?(0,ne.jsx)(D,{onKeyDownCapture:x,children:(0,ne.jsx)(Ze,{contents:!0,children:w})}):w:null}var yn=require("react/jsx-runtime");function _e({title:e,children:n,className:t,...r}){return(0,yn.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,yn.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,yn.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var Ne=require("react/jsx-runtime"),Ei=require("react");function lo({title:e,description:n,actions:t,children:r,readOnly:a=!1,variant:o,className:s}){let c=ve(),l=(0,Ei.useRef)(null);si(l,!0);let d=o??(c.embedded?"embedded":"section"),u=e!==void 0||n!==void 0||t!==void 0;return(0,Ne.jsxs)("div",{ref:l,className:s?`dp2-settings-page ${s}`:"dp2-settings-page","data-variant":d,"data-embedded":c.embedded?"true":"false","data-readonly":a?"true":void 0,children:[u?(0,Ne.jsxs)("header",{className:"dp2-settings-header",children:[(0,Ne.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,Ne.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,Ne.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,Ne.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,Ne.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:a,children:(0,Ne.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function qt(e){return(0,Ne.jsx)(Ze,{className:"dp2-settings-root",children:(0,Ne.jsx)(lo,{...e})})}var ye=require("react/jsx-runtime");function be({title:e,description:n,control:t,aside:r,lead:a,children:o,note:s,noteTone:c="muted",busy:l=!1,error:d,onRetry:u,retryLabel:g,sub:f=!1,nested:v=!1,disabled:p=!1,layout:h="inline",controlWidth:T="compact",className:S,...C}){let{messages:E}=ve(),R=t??o,z=d!=null&&d!==!1,b=["dp2-settings-row",S].filter(Boolean).join(" ");return(0,ye.jsxs)("div",{className:b,"data-layout":h,"data-control-width":T,"data-sub":f?"true":void 0,"data-nested":v?"true":void 0,"data-disabled":p?"true":void 0,"data-busy":l?"true":void 0,"data-error":z?"true":void 0,...C,children:[(0,ye.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ye.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ye.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[a!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-lead",children:a}):null,(0,ye.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,s!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-note","data-tone":c,children:s}):null,z?(0,ye.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ye.jsx)("span",{className:"dp2-settings-row-error-text",children:d}),u?(0,ye.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:p||l,onClick:u,children:g??E.retry}):null]}):null]}),R!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-control","aria-busy":l?"true":void 0,children:R}):null]})}var Ae=require("react/jsx-runtime"),en=require("react");function Ii(e){return e.find(n=>!n.disabled)?.id}function Ut({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:a="Settings sections",className:o}){let[s,c]=(0,en.useState)(()=>{let C=n??t;return C!==void 0&&e.some(E=>E.id===C&&!E.disabled)?C:Ii(e)}),l=n??s??Ii(e),d=e.findIndex(C=>C.id===l),[u,g]=(0,en.useState)(()=>({index:d,direction:"none"})),f=(0,en.useId)(),{ref:v}=Wn(l),p=(0,en.useRef)([]),h=u.direction;if(d>=0&&d!==u.index){let C=u.index>=0?d>u.index?"forward":"back":"none";h=C,g({index:d,direction:C})}let T=C=>{let E=e.findIndex(R=>R.id===C);E<0||e[E]?.disabled||(E!==d&&g({index:E,direction:d>=0?E>=d?"forward":"back":"none"}),n===void 0&&c(C),r?.(C))},S=(C,E)=>{let R=-1,z=C.key==="ArrowRight"||C.key==="ArrowDown"?1:C.key==="ArrowLeft"||C.key==="ArrowUp"?-1:0;if(z)for(let x=1;x<=e.length;x+=1){let w=(E+z*x+e.length)%e.length;if(!e[w]?.disabled){R=w;break}}else if(C.key==="Home")R=e.findIndex(x=>!x.disabled);else if(C.key==="End"){for(let x=e.length-1;x>=0;x-=1)if(!e[x]?.disabled){R=x;break}}if(R<0)return;C.preventDefault(),p.current[R]?.focus();let b=e[R];b&&T(b.id)};return(0,Ae.jsxs)("div",{className:o?`dp2-settings-tabs ${o}`:"dp2-settings-tabs",children:[(0,Ae.jsx)(Hn,{ref:v,role:"tablist","aria-label":a,className:"dp2-settings-tab-list",children:e.map((C,E)=>{let R=C.id===l;return(0,Ae.jsxs)("button",{ref:z=>{p.current[E]=z},type:"button",role:"tab",id:`${f}-${C.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":R,"aria-controls":`${f}-${C.id}-panel`,"data-active":R?"true":void 0,tabIndex:R?0:-1,disabled:C.disabled,onClick:()=>T(C.id),onKeyDown:z=>S(z,E),children:[C.icon?(0,Ae.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:C.icon}):null,(0,Ae.jsx)("span",{className:"dp2-settings-tab-label",children:C.label}),C.badge!==void 0?(0,Ae.jsx)("span",{className:"dp2-settings-tab-badge",children:C.badge}):null]},C.id)})}),(0,Ae.jsx)("div",{className:"dp2-settings-panels",children:e.map(C=>{let E=C.id===l;return!E&&!C.keepMounted?null:(0,Ae.jsx)("section",{id:`${f}-${C.id}-panel`,"aria-labelledby":`${f}-${C.id}-tab`,className:"dp2-settings-panel","data-active":E?"true":void 0,"data-direction":E&&h!=="none"?h:void 0,role:"tabpanel","aria-hidden":!E,hidden:!E,tabIndex:0,children:C.content},C.id)})})]})}var U=require("react/jsx-runtime"),Pe=require("react");function co(e){return e instanceof Set?e:new Set(e)}function uo(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function Ft({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:a,onSearchChange:o,searchable:s=!0,searchPlaceholder:c,collapsibleGroups:l=!0,defaultCollapsedGroups:d=[],loading:u=!1,showEnabledFilter:g=!1,enabledOnlyLabel:f,onRefresh:v,refreshing:p=!1,refreshLabel:h,refreshingLabel:T,enableAllLabel:S,disableAllLabel:C,clearLabel:E,emptyState:R,noMatchesState:z,renderActions:b,className:x}){let{messages:w}=ve(),[D,O]=(0,Pe.useState)(""),[G,V]=(0,Pe.useState)(!1),[Q,N]=(0,Pe.useState)(()=>new Set(d)),B=a??D,I=m=>{a===void 0&&O(m),o?.(m)},M=(0,Pe.useMemo)(()=>co(n),[n]),_=B.trim().length>0||G,k=e.length===0&&(u||p),A=(0,Pe.useMemo)(()=>e.filter(m=>(!G||M.has(m.id))&&uo(m,B)),[G,M,e,B]),Z=(0,Pe.useMemo)(()=>{let m=new Map;for(let q of A){let F=q.group?.trim()||"",Y=F||"__ungrouped__",ie=m.get(Y);ie?ie.items.push(q):m.set(Y,{key:Y,label:F||void 0,items:[q]})}return Array.from(m.values())},[A]),K=(0,Pe.useMemo)(()=>e.reduce((m,q)=>m+(M.has(q.id)?1:0),0),[M,e]),ce=(0,Pe.useMemo)(()=>A.filter(m=>!m.disabled),[A]),Me=ce.some(m=>!M.has(m.id)),L=ce.some(m=>M.has(m.id)),W=m=>{N(q=>{let F=new Set(q);return F.has(m)?F.delete(m):F.add(m),F})},de=s||v||r||e.length>0;return(0,U.jsxs)("div",{className:x?`dp2-model-list ${x}`:"dp2-model-list",children:[de?(0,U.jsxs)("div",{className:"dp2-model-toolbar",children:[s?(0,U.jsxs)("div",{className:"dp2-model-search",children:[(0,U.jsx)(Le,{type:"search",value:B,onChange:m=>I(m.target.value),onKeyDown:m=>{m.key==="Escape"&&B.length>0&&(m.preventDefault(),I(""))},placeholder:c??w.searchModels,"aria-label":c??w.searchModels}),B.length>0?(0,U.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":E??w.clear,onClick:()=>I(""),children:E??w.clear}):null]}):null,(0,U.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,U.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:_?`${w.matched} ${A.length}/${e.length} \xB7 ${w.enabled} ${K}/${e.length}`:`${w.enabled} ${K}/${e.length}`}),g&&e.length>0?(0,U.jsx)(Bt,{className:"dp2-model-enabled-filter",active:G,onClick:()=>V(m=>!m),children:f??w.enabledOnly}):null,r&&ce.length>0?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(P,{size:"sm",variant:"subtle",disabled:!Me,onClick:()=>r(ce.filter(m=>!M.has(m.id)).map(m=>m.id),!0),children:S??w.enableAll}),(0,U.jsx)(P,{size:"sm",variant:"subtle",disabled:!L,onClick:()=>r(ce.filter(m=>M.has(m.id)).map(m=>m.id),!1),children:C??w.disableAll})]}):null,v?(0,U.jsx)(P,{size:"sm",variant:"default",loading:p,onClick:v,children:p?T??w.refreshing:h??w.refresh}):null]})]}):null,k?(0,U.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":w.refreshing,children:[0,1,2,3].map(m=>(0,U.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,U.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,U.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,U.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,U.jsx)("span",{className:"dp2-model-skeleton-switch"})]},m))}):e.length===0?(0,U.jsx)("div",{className:"dp2-model-empty",children:R??w.noModels}):A.length===0?(0,U.jsx)("div",{className:"dp2-model-empty",children:z??w.noMatches}):(0,U.jsx)("div",{className:"dp2-model-groups",children:Z.map(m=>{let q=!_&&m.label!==void 0&&l&&Q.has(m.key),F=m.items.reduce((Y,ie)=>Y+(M.has(ie.id)?1:0),0);return(0,U.jsxs)("section",{className:"dp2-model-group","data-collapsed":q?"true":void 0,children:[m.label!==void 0?l?(0,U.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!q,onClick:()=>W(m.key),children:[(0,U.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:q?"\u25B8":"\u25BE"}),(0,U.jsx)("span",{className:"dp2-model-group-label",children:m.label}),(0,U.jsxs)("span",{className:"dp2-model-group-count",children:[F,"/",m.items.length]})]}):(0,U.jsxs)("div",{className:"dp2-model-group-head",children:[(0,U.jsx)("span",{className:"dp2-model-group-label",children:m.label}),(0,U.jsxs)("span",{className:"dp2-model-group-count",children:[F,"/",m.items.length]})]}):null,q?null:(0,U.jsx)("div",{className:"dp2-model-items",role:"list",children:m.items.map(Y=>{let ie=M.has(Y.id);return(0,U.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":ie?"true":"false","data-disabled":Y.disabled?"true":void 0,children:[(0,U.jsxs)("div",{className:"dp2-model-row-info",children:[(0,U.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,U.jsx)("span",{className:"dp2-model-row-name",title:Y.name,children:Y.name}),Y.tags?.map((He,Gi)=>{let Zn=typeof He=="string"?{label:He}:He;return(0,U.jsx)(pe,{tone:Zn.tone,children:Zn.label},`${Zn.label}-${Gi}`)})]}),Y.description!==void 0?(0,U.jsx)("div",{className:"dp2-model-row-desc",children:Y.description}):null,Y.meta!==void 0?(0,U.jsx)("div",{className:"dp2-model-row-meta",children:Y.meta}):null]}),(0,U.jsxs)("div",{className:"dp2-model-row-trailing",children:[b?(0,U.jsx)("div",{className:"dp2-model-row-actions",children:b(Y,ie)}):null,(0,U.jsx)(ke,{checked:ie,disabled:Y.disabled,"aria-label":Y.name,onChange:He=>t(Y.id,He)})]})]},Y.id)})})]},m.key)})})]})}var oe=require("react/jsx-runtime"),_i=require("react");function Jn(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function jt(e){return Math.max(0,Math.min(100,e))}function Vt({label:e,valueText:n,subtitle:t,percent:r,tone:a,stale:o=!1,disabled:s=!1,size:c="md",className:l}){let{messages:d}=ve(),u=r!=null&&Number.isFinite(r),g=u?jt(r):0,f=a??Jn(r,{stale:o,disabled:s}),v=s?d.disabled:o?d.stale:u?void 0:d.unavailable;return(0,oe.jsxs)("div",{className:l?`dp2-quota-bar ${l}`:"dp2-quota-bar","data-size":c,"data-tone":f,"data-known":u?"true":"false","data-stale":o?"true":void 0,"data-disabled":s?"true":void 0,children:[e!==void 0||n!==void 0||v!==void 0?(0,oe.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,oe.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,oe.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(u?`${Math.round(g)}%`:v),o&&n!==void 0?(0,oe.jsx)(pe,{tone:"warn",className:"dp2-quota-bar-badge",children:d.stale}):null]})]}):null,(0,oe.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":u?Math.round(g):void 0,"aria-valuetext":typeof n=="string"?n:v,"aria-label":typeof e=="string"?e:void 0,children:(0,oe.jsx)("div",{className:"dp2-quota-fill","data-tone":f,style:{width:u?`${g}%`:"0%"}})}),t!==void 0?(0,oe.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function Kt({label:e,title:n,percent:t,miniBars:r,tone:a,stale:o=!1,unavailable:s=!1,disabled:c=!1,compact:l=!1,open:d,defaultOpen:u=!1,onOpenChange:g,onRefresh:f,refreshing:v=!1,refreshLabel:p,refreshPlacement:h="footer",onOpenSettings:T,settingsLabel:S,showClose:C=!0,headerAction:E,closeLabel:R,side:z="above",align:b="end",ariaLabel:x,className:w,popoverClassName:D,children:O}){let G=ve(),{messages:V}=G,[Q,N]=(0,_i.useState)(u),B=d!==void 0,I=B?d:Q,M=F=>{B||N(F),g?.(F)},$=!s&&t!==null&&t!==void 0&&Number.isFinite(t)?jt(t):void 0,_=a??Jn($??null,{stale:o,disabled:c}),k=r!==void 0?r.slice(0,5):$!==void 0?[{percent:$,tone:_}]:[],A=l===!0||l==="auto"&&G.isMobile&&k.length>0,Z=A&&k.length>0,K=typeof e=="string"?e:typeof n=="string"?n:void 0,ce=x??(Z?K:void 0),Me=(0,oe.jsxs)("button",{type:"button",className:w?`dp2-quota-pill ${w}`:"dp2-quota-pill","data-tone":_,"data-stale":o?"true":void 0,"data-unavailable":s?"true":void 0,"data-compact":A?"true":void 0,disabled:c,"aria-label":ce,title:A?K:void 0,children:[(0,oe.jsx)(Lt,{tone:_}),Z?null:(0,oe.jsx)("span",{className:"dp2-quota-pill-label",children:e}),k.length>0?(0,oe.jsx)("span",{className:"dp2-quota-pill-bars","data-count":k.length,"data-sparse":k.length<=2?"true":void 0,"aria-hidden":"true",children:k.map((F,Y)=>{let ie=F.percent!==null&&F.percent!==void 0&&Number.isFinite(F.percent)?jt(F.percent):null,He=F.tone??Jn(ie,{disabled:F.disabled});return(0,oe.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":He,"data-disabled":F.disabled?"true":void 0,children:(0,oe.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:ie===null?"0%":`${ie}%`}})},`${F.label??"bar"}-${Y}`)})}):null,o&&!A?(0,oe.jsx)("span",{className:"dp2-quota-pill-flag",children:V.stale}):null]}),L=f?(0,oe.jsx)(P,{size:"sm",variant:h==="header"&&C?"ghost":"subtle",loading:v,onClick:f,children:v?V.refreshing:p??V.refresh}):null,W=T?(0,oe.jsx)(P,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{M(!1),T()},children:S??V.settings}):null,de=h==="footer"&&L!==null,m=de||W!==null,q=h==="header"&&L?E!==void 0?(0,oe.jsxs)(oe.Fragment,{children:[E,L]}):L:E;return(0,oe.jsx)(Ze,{contents:!0,children:(0,oe.jsx)(Ci,{trigger:Me,title:n,open:I,onOpenChange:M,closeLabel:R,showClose:C,headerAction:q,side:z,align:b,className:D?`dp2-quota-popover ${D}`:"dp2-quota-popover",children:(0,oe.jsxs)("div",{className:"dp2-quota-popover-body",children:[O,m?(0,oe.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":W&&de?"true":void 0,children:[W,de?L:null]}):null]})})})}function Mi(e,n={}){let t=n.prefix??[],r=[];for(let[a,o]of Object.entries(e)){let s=[...t,a];o===void 0?r.push({op:"unset",path:s}):r.push({op:"set",path:s,value:o})}return r}async function Gt(e,n,t){if(!e||!e.state.writable)return!1;let r=Mi(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ke=require("react/jsx-runtime"),Ri=require("react");var Ai="settings.section",Pi="settings.section.icon",Oi="plugins.bundle.config";var Bi="plugins.row.config";var Li="conversation.input.right";function zi(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let a=[],o=()=>{for(let s of a.splice(0).toReversed())s()};try{n((s,c)=>{let l=s.name;a.push(r.inject(l,()=>r.register(s,c)))})}catch(s){throw o(),s}return o});return()=>t.dispose()}function po(e){return typeof e=="function"?e():e}function fo(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let a of t)if(!Object.is(e[a],n[a]))return!1;return!0}function Xn(e,n,t){function r(a){let o=a.useDocumentPortal(),s=a.useDocumentViewport(),c=a.useTheme(p=>p.active.colorScheme),l=a.useMobile(),d=po(n.messages),[u,g]=(0,Ri.useState)(d),f=u;fo(u,d)||(f=d,g(d));let v=!t&&"close"in a&&typeof a.close=="function"?a.close:void 0;return(0,Ke.jsx)(wi,{portal:o,viewport:s,theme:n.theme??c,locale:n.uiLocale,isMobile:l,embedded:t,close:v,messages:f,children:(0,Ke.jsx)(e,{...a})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function mo(e,n,t,r,a){let{id:o,order:s,label:c,priority:l,locale:d,inject:u}=t,g=Xn(r,t,a);return zi(e,f=>f({name:n,id:o,order:s,label:c,priority:l,locale:d,inject:u},g))}function Ht(e,n,t){let{id:r,order:a,label:o,priority:s,locale:c,inject:l,icon:d}=n,u={priority:s,locale:c,inject:l},g=Xn(p=>(0,Ke.jsx)(t,{...p}),n,!1),f=Xn(t,n,!0),v=n.rowKey&&n.summary?Xn(n.summary,n,!0):void 0;return zi(e,p=>{p({name:Ai,id:r,order:a,label:o,...u},g),d&&p({name:Pi,id:r,priority:s},h=>(0,Ke.jsx)(d,{...h})),n.bundleKey&&p({name:Oi,key:n.bundleKey,...u},h=>h.view==="page"?(0,Ke.jsx)(f,{...h,view:"page"}):null),n.rowKey&&p({name:Bi,key:n.rowKey,...u},h=>h.view==="page"?(0,Ke.jsx)(f,{...h,view:"page"}):v?(0,Ke.jsx)(v,{...h,view:"summary"}):null)})}function Wt(e,n,t){return mo(e,Li,n,t,!1)}var i=require("react/jsx-runtime"),nn="dsh-raccoon",go="/plugins/dsh-raccoon",Oe={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"rule",autoKeepAlive:!0,keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0,autoWinterCheckin:!1,autoCheckinIntervalMinutes:360,autoDailyCheckin:!0,autoDailyCheckinIntervalMinutes:180,autoDesktopSwitchCheckin:!0,headlessConcurrency:2},generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,effortMap:{}},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[],contextWindowOverride:0,modelContextWindows:{}},debug:{logRequests:!1,logStreamErrors:!0}},Yt=`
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
    .rc-kpi-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; }
    .rc-kpi { display: flex; flex-direction: column; gap: 2px; min-width: 96px; }
    .rc-kpi-num { font-size: 20px; font-weight: 650; line-height: 26px; color: var(--rc-text); font-variant-numeric: tabular-nums; }
    .rc-kpi-label { font-size: 12px; color: var(--rc-muted); line-height: 18px; }
    .rc-kpi-sep { width: 1px; height: 30px; background: var(--rc-line); }
    .rc-progress-card { border: 0.5px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 28%, var(--rc-line)); border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 4%, var(--rc-surface)); padding: 12px 14px; }
    .rc-bar-track { height: 5px; border-radius: 999px; background: var(--rc-subtle); overflow: hidden; margin-top: 6px; }
    .rc-bar-fill { height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary, #2563eb); transition: width .35s ease; }
    .rc-stage-list { display: flex; flex-direction: column; margin-top: 8px; border-top: 0.5px solid var(--rc-line-soft); }
    .rc-stage-row { display: grid; grid-template-columns: minmax(120px, .8fr) minmax(0, 2fr) auto; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 0.5px dashed var(--rc-line-soft); font-size: 12px; }
    .rc-stage-row:last-child { border-bottom: 0; }
    .rc-dot-pulse { animation: rcPulse 1.2s ease-in-out infinite; }
    @keyframes rcPulse { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
    .rc-tag-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; line-height: 20px; }
    @media (max-width: 720px) {
      .rc-checkin-head { display: none; }
      .rc-checkin-row { grid-template-columns: 1fr; row-gap: 8px; }
      .rc-checkin-row .rc-row-actions { justify-content: flex-start; max-width: none; }
      .rc-stage-row { grid-template-columns: 1fr; gap: 2px; }
      .rc-kpi-sep { display: none; }
    }
    `;function ho(){return(0,y.useEffect)(()=>{if(typeof document>"u")return;let e="dsh-raccoon-panel-styles",n=document.getElementById(e);n||(n=document.createElement("style"),n.id=e,document.head.appendChild(n)),n.textContent!==Yt&&(n.textContent=Yt)},[]),(0,i.jsx)("style",{children:Yt})}function qi(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function H(e,{method:n="GET",body:t}={}){let r=await fetch(qi(`${go}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),a=await r.text(),o=null;try{o=a===""?null:JSON.parse(a)}catch{o={error:"bad-json",message:a.slice(0,200)}}if(!r.ok)throw new Error(o?.message??o?.error??`HTTP ${r.status}`);return o}function Ui(e){let[n,t]=(0,y.useState)(""),[r,a]=(0,y.useState)(null),o=(0,y.useRef)(null),s=(0,y.useRef)(null);s.current=e;let c=(0,y.useCallback)(()=>{o.current!==null&&(clearInterval(o.current),o.current=null)},[]),l=(0,y.useCallback)(d=>{if(!d)return;t(d),c();let u=async()=>{try{let f=(await H(`/checkin/batch-status?taskId=${encodeURIComponent(d)}`))?.task||null;a(f),f&&f.status!=="running"&&(c(),await s.current?.(f))}catch{}};u(),o.current=setInterval(()=>{u()},2e3)},[c]);return(0,y.useEffect)(()=>()=>c(),[c]),{taskId:n,task:r,watch:l,setTask:a,clear:c}}function Fi({task:e,onDismiss:n}){if(!e)return null;let t=Number(e.total||e.items?.length||0),r=Number(e.completedCount??(e.items||[]).filter(d=>d.done).length),a=e.status==="running",o=t>0?Math.round(r/t*100):0,s=(e.items||[]).filter(d=>d.ok).length,c=(e.items||[]).filter(d=>d.done&&!d.ok).length,l=d=>d.done?d.ok?(0,i.jsx)(pe,{tone:"ok",children:"\u6210\u529F"}):(0,i.jsx)(pe,{tone:d.stage==="skipped"?"warn":"error",children:d.stage==="skipped"?"\u8DF3\u8FC7":"\u672A\u6210\u529F"}):(0,i.jsxs)(pe,{tone:"brand",children:[(0,i.jsx)("span",{className:"rc-dot rc-dot-ok rc-dot-pulse"}),"\u8FDB\u884C\u4E2D"]});return(0,i.jsx)("div",{className:a?"rc-progress-card":"rc-card",children:(0,i.jsxs)(ue,{gap:"0.45rem",children:[(0,i.jsxs)(X,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsxs)(X,{gap:"0.45rem",align:"center",wrap:!0,children:[(0,i.jsx)("span",{className:"rc-title",children:a?`\u540E\u53F0\u6B63\u5728\u6253\u5361\uFF08${r}/${t}\uFF09`:`\u672C\u6B21\u6253\u5361\u5B8C\u6210\uFF08\u6210\u529F ${s}${c?`\uFF0C\u672A\u6210\u529F ${c}`:""}\uFF09`}),!a&&n?(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:n,children:"\u6536\u8D77"}):null]}),(0,i.jsx)(re,{size:"xs",tone:"muted",children:"\u540E\u53F0\u9759\u9ED8\u6267\u884C \xB7 \u4E0D\u5207\u6362\u684C\u9762\u5BA2\u6237\u7AEF"})]}),(0,i.jsx)("div",{className:"rc-bar-track",children:(0,i.jsx)("div",{className:"rc-bar-fill",style:{width:`${a?Math.max(6,o):100}%`}})}),Array.isArray(e.items)&&e.items.length>0?(0,i.jsx)("div",{className:"rc-stage-list",children:e.items.map(d=>(0,i.jsxs)("div",{className:"rc-stage-row",children:[(0,i.jsxs)("span",{style:{fontWeight:600,color:"var(--rc-text)"},children:[d.label,d.phone&&!String(d.label).includes(d.phone)?`\uFF08${d.phone}\uFF09`:""]}),(0,i.jsx)("span",{style:{color:d.done&&!d.ok?"var(--rc-err)":d.done?"var(--rc-ok)":"var(--rc-muted)"},title:d.message,children:d.message||(d.done?"":"\u5904\u7406\u4E2D\u2026")}),(0,i.jsx)("span",{children:l(d)})]},d.accountId))}):null]})})}function se(e){return e?e instanceof Error?e.message:String(e):""}function Ge(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":new Intl.NumberFormat("zh-CN",{maximumFractionDigits:0}).format(Math.round(e))}function Qt(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<864e5?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:`${Math.floor(n/864e5)} \u5929\u524D`}function ji(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E\u5230\u671F`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E\u5230\u671F`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E\u5230\u671F`}function Vi(e){if(!e||!e.expiresAt)return null;let n=e.expiresAt-Date.now();if(n<=0)return null;let t=new Date(e.expiresAt),r=`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,a=Math.max(1,Math.floor(n/36e5)),o=n<864e5?n<36e5?`\u79EF\u5206\u4E0D\u8DB3 1 \u5C0F\u65F6\u5230\u671F\uFF08${r}\uFF09`:`\u79EF\u5206\u7EA6 ${a} \u5C0F\u65F6\u540E\u5230\u671F\uFF08\u4ECA\u5929\uFF09`:`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F\uFF08${r}\uFF09`;return{shortLabel:n<864e5?"\u79EF\u5206\u4ECA\u5929\u5230\u671F":`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F`,label:`${o}\uFF08${r}\uFF09`,expiringSoon:e.expiringSoon===!0}}function kn(e){return!e||e.disabled?!1:e.expiresInSec<=0?!0:/重新登录|登录已失效|令牌已过期|token.*invalid|sign.?in/i.test(String(e.lastError||e.lastAliveMessage||""))}function Jt(e){return e.disabled?{tone:"default",label:"\u5DF2\u505C\u7528",dot:"idle"}:kn(e)?{tone:"error",label:"\u9700\u91CD\u65B0\u767B\u5F55",dot:"err"}:e.lastError?{tone:"error",label:"\u5F02\u5E38",dot:"err"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528",dot:"ok"}:{tone:"ok",label:"\u53EF\u7528",dot:"ok"}}function Se(e){return e.hasRefreshToken?{renewable:!0,label:"\u53EF\u6301\u4E45\u4FDD\u6D3B",tone:"ok",hint:"\u5E26 refresh_token\uFF1A\u63D2\u4EF6\u8FDB\u7A0B\u5E38\u9A7B\u671F\u95F4\u53EF\u81EA\u52A8\u5237\u65B0\u4EE4\u724C\u3001\u957F\u671F\u4FDD\u6D3B\uFF0C\u4E0D\u53D7 30 \u5929\u786C\u8FC7\u671F\u9650\u5236"}:{renewable:!1,label:"\u4EC5 30 \u5929\u6709\u6548",tone:"warn",hint:"\u65E0 refresh_token\uFF08IAM/\u626B\u7801\u4EE4\u724C\uFF09\uFF1A\u4FDD\u6D3B\u53EA\u80FD\u9A8C\u6D3B\u4E0D\u80FD\u7EED\u671F\uFF0C\u7EA6 30 \u5929\u5230\u671F\u540E\u5FC5\u987B\u91CD\u65B0\u767B\u5F55"}}function Ee(e){if(!e)return"\u672A\u77E5\u8D26\u53F7";let n=e.name||e.uid||e.id;return e.remark&&e.phone?`${e.remark} \xB7 ${e.phone}`:e.remark?`${e.remark}\uFF08${n}\uFF09`:e.phone?`${n} \xB7 ${e.phone}`:n}function Ki({auto:e=!0}={}){let[n,t]=(0,y.useState)(null),[r,a]=(0,y.useState)(""),[o,s]=(0,y.useState)(e),c=(0,y.useRef)(!1),l=(0,y.useCallback)(async({force:d=!1}={})=>{if(c.current)return null;c.current=!0,s(!0);try{let u=d?await H("/refresh",{method:"POST"}):await H("/state");return t(u),a(""),u}catch(u){return a(se(u)),null}finally{c.current=!1,s(!1)}},[]);return(0,y.useEffect)(()=>{if(!e)return;l();let d=setInterval(()=>{l()},5*6e4);return d.unref?.(),()=>clearInterval(d)},[e,l]),{state:n,error:r,loading:o,reload:l}}function vo({open:e,onClose:n,onDone:t,initialTab:r="browser"}){let[a,o]=(0,y.useState)(r),[s,c]=(0,y.useState)(!1),[l,d]=(0,y.useState)(null),[u,g]=(0,y.useState)(null),[f,v]=(0,y.useState)(""),[p,h]=(0,y.useState)(""),T=(0,y.useRef)(null),[S,C]=(0,y.useState)(null),[E,R]=(0,y.useState)(""),[z,b]=(0,y.useState)(""),x=(0,y.useRef)(null),[w,D]=(0,y.useState)(""),O=(0,y.useCallback)(()=>{T.current!==null&&(clearInterval(T.current),T.current=null),x.current!==null&&(clearInterval(x.current),x.current=null)},[]),[G,V]=(0,y.useState)(()=>Date.now());(0,y.useEffect)(()=>{if(!S)return;let k=setInterval(()=>V(Date.now()),5e3);return k.unref?.(),()=>clearInterval(k)},[S]);let Q=(0,y.useCallback)(()=>{d(null),g(null),v(""),C(null),R(""),b("")},[]);(0,y.useEffect)(()=>(e?(o(r),Q()):(O(),u!==null&&H("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null)),O),[e,r,O,Q]);let N=(0,y.useCallback)(()=>{O(),u!==null&&H("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null),Q(),n()},[n,u,O,Q]),B=(0,y.useCallback)(async(k,A="\u767B\u5F55\u6210\u529F")=>{let Z=k?`${k.name||""}${k.phone?`\uFF08${k.phone}\uFF09`:""}`:"";d({kind:"ok",text:`${A}\uFF1A${Z}\uFF0C\u5DF2\u52A0\u5165/\u66F4\u65B0\u5230\u8D26\u53F7\u5217\u8868`}),await t?.()},[t]),I=(0,y.useCallback)(async()=>{c(!0),d(null),v("\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u6388\u6743\u94FE\u63A5\u2026");try{let k=await H("/login/start",{method:"POST"});g(k),v("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u5B8C\u6210\u2026"),O(),T.current=setInterval(async()=>{try{let A=await H(`/login/poll?sessionId=${encodeURIComponent(k.sessionId)}`);A.status==="success"?(O(),g(null),v(""),await B(A.account,"\u6388\u6743\u767B\u5F55\u6210\u529F")):["error","expired","unknown"].includes(A.status)&&(O(),g(null),v(""),d({kind:"error",text:`\u6388\u6743\u767B\u5F55\u5931\u8D25\uFF1A${A.message||A.status}`}))}catch(A){O(),g(null),d({kind:"error",text:`\u67E5\u8BE2\u767B\u5F55\u7ED3\u679C\u5931\u8D25\uFF1A${se(A)}`})}},2e3),T.current.unref?.()}catch(k){d({kind:"error",text:`\u53D1\u8D77\u6388\u6743\u5931\u8D25\uFF1A${se(k)}`})}finally{c(!1)}},[B,O]),M=(0,y.useCallback)(async()=>{if(p.trim()){c(!0),d(null);try{let k=await H("/login/code",{method:"POST",body:{code:p.trim()}});if(k.status!=="success")throw new Error(k.message||"\u6388\u6743\u7801\u6821\u9A8C\u672A\u901A\u8FC7");h(""),await B(k.account,"\u6388\u6743\u7801\u767B\u5F55\u6210\u529F")}catch(k){d({kind:"error",text:`\u6388\u6743\u7801\u767B\u5F55\u5931\u8D25\uFF1A${se(k)}`})}finally{c(!1)}}},[p,B]),$=(0,y.useCallback)(async()=>{c(!0),d(null);try{let k=await H("/login/qr/start",{method:"POST"});C(k),R(await $i.default.toDataURL(k.content,{margin:1,width:200,errorCorrectionLevel:"M"})),b("\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\u767B\u5F55"),O(),x.current=setInterval(async()=>{try{let A=await H(`/login/qr/poll?sessionId=${encodeURIComponent(k.sessionId)}`);A.status==="success"?(O(),C(null),b(""),await B(A.account,"\u626B\u7801\u767B\u5F55\u6210\u529F")):A.status==="expired"||A.status==="error"||A.status==="unknown"?(O(),C(null),b(""),d({kind:"error",text:`\u626B\u7801\u672A\u5B8C\u6210\uFF1A${A.message||A.status}`})):A.message&&b(A.message)}catch(A){O(),b(""),d({kind:"error",text:`\u626B\u7801\u8F6E\u8BE2\u5931\u8D25\uFF1A${se(A)}`})}},k.pollIntervalMs??2e3),x.current.unref?.()}catch(k){d({kind:"error",text:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${se(k)}`})}finally{c(!1)}},[B,O]),_=(0,y.useCallback)(async()=>{c(!0),d(null);try{let k=await H("/accounts/import",{method:"POST",body:{text:w}}),A=k.imported?.length??0,Z=k.failed??[];await H("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await t?.(),A>0?(D(""),d({kind:Z.length>0?"warn":"ok",text:`\u6210\u529F\u5BFC\u5165 ${A} \u4E2A\u8D26\u53F7${Z.length?`\uFF1B\u5931\u8D25 ${Z.length} \u4E2A\uFF1A${Z.map(K=>K.message).join("\uFF1B")}`:""}`})):d({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${Z.map(K=>K.message).join("\uFF1B")||"\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u8D26\u53F7"}`})}catch(k){d({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${se(k)}`})}finally{c(!1)}},[w,t]);return(0,i.jsx)(Qn,{open:e,onOpenChange:k=>{k||N()},title:"\u6DFB\u52A0\u8D26\u53F7",size:"md",footer:(0,i.jsxs)(X,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(re,{size:"xs",tone:"muted",children:"\u540C\u4E00\u4E2A\u624B\u673A\u53F7/UID \u91CD\u590D\u767B\u5F55\u4F1A\u81EA\u52A8\u8986\u76D6\u65E7\u51ED\u636E\uFF0C\u4E0D\u4F1A\u91CD\u590D\u5EFA\u53F7"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:N,children:"\u5173\u95ED"})]}),children:(0,i.jsxs)(ue,{gap:"0.8rem",className:"rc-scope",children:[(0,i.jsx)(Yn,{ariaLabel:"\u6DFB\u52A0\u8D26\u53F7\u65B9\u5F0F",value:a,options:[{value:"browser",label:"\u6D4F\u89C8\u5668\u6388\u6743"},{value:"qr",label:"\u5FAE\u4FE1\u626B\u7801"},{value:"import",label:"\u5BFC\u5165\u51ED\u636E JSON"}],onChange:k=>{O(),g(null),C(null),d(null),o(k)}}),a==="browser"?(0,i.jsxs)(ue,{gap:"0.7rem",children:[(0,i.jsx)(re,{size:"sm",tone:"muted",children:"\u6253\u5F00\u5B98\u65B9\u6388\u6743\u9875\uFF0C\u7528\u624B\u673A\u53F7\u6216\u5FAE\u4FE1\u767B\u5F55\uFF1B\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u8DF3\u56DE\u63D2\u4EF6\uFF0C\u81EA\u52A8\u56DE\u663E\u624B\u673A\u53F7\u3002"}),(0,i.jsxs)(X,{gap:"0.5rem",wrap:!0,children:[(0,i.jsx)(P,{size:"sm",variant:"primary",loading:s,onClick:()=>{I()},children:u?"\u91CD\u65B0\u53D1\u8D77\u6388\u6743":"\u5F00\u59CB\u6D4F\u89C8\u5668\u6388\u6743"}),u?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(u.authorizeUrl,"_blank","noopener"),children:"\u624B\u52A8\u6253\u5F00\u6388\u6743\u9875"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:()=>{H("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null),O(),g(null),v("\u5DF2\u53D6\u6D88\u672C\u6B21\u6388\u6743")},children:"\u53D6\u6D88"})]}):null]}),f!==""?(0,i.jsx)(ze,{kind:"info",title:f}):null,u?(0,i.jsx)(re,{mono:!0,size:"xs",wrap:"anywhere",children:u.authorizeUrl}):null,(0,i.jsx)(_e,{title:"\u6388\u6743\u9875\u6253\u4E0D\u5F00\u65F6\uFF1A\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801",children:(0,i.jsxs)(ue,{gap:"0.4rem",children:[(0,i.jsx)(Vn,{rows:2,value:p,spellCheck:!1,placeholder:"\u7C98\u8D34\u56DE\u8C03 URL \u6216\u5176\u4E2D\u7684 code",onChange:k=>h(k.target.value)}),(0,i.jsx)(X,{children:(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:!p.trim(),loading:s,onClick:()=>{M()},children:"\u63D0\u4EA4\u6388\u6743\u7801"})})]})})]}):null,a==="qr"?(0,i.jsxs)(ue,{gap:"0.6rem",align:"start",children:[(0,i.jsx)(re,{size:"sm",tone:"muted",children:"\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u901A\u5E38\u53EA\u7B7E\u53D1\u77ED\u671F\u4EE4\u724C\uFF08\u65E0 refresh token\uFF09\uFF0C\u8FC7\u671F\u540E\u9700\u8981\u91CD\u65B0\u626B\u7801\uFF0C\u754C\u9762\u4F1A\u660E\u786E\u6807\u51FA\u300C\u9700\u91CD\u65B0\u767B\u5F55\u300D\u3002"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:s,onClick:()=>{$()},children:S?"\u6362\u4E2A\u4E8C\u7EF4\u7801":"\u83B7\u53D6\u5FAE\u4FE1\u4E8C\u7EF4\u7801"}),S?(0,i.jsxs)(X,{gap:"0.8rem",align:"center",wrap:!0,children:[E?(0,i.jsx)("img",{src:E,width:180,height:180,alt:"\u5FAE\u4FE1\u767B\u5F55\u4E8C\u7EF4\u7801"}):null,(0,i.jsxs)(ue,{gap:"0.3rem",children:[(0,i.jsx)(re,{size:"sm",children:z}),(0,i.jsxs)(re,{size:"xs",tone:"muted",children:[Math.max(0,Math.round((S.expiresAt-G)/1e3))," \u79D2\u5185\u6709\u6548"]})]})]}):null]}):null,a==="import"?(0,i.jsxs)(ue,{gap:"0.5rem",children:[(0,i.jsxs)(re,{size:"sm",tone:"muted",children:["\u652F\u6301\u672C\u63D2\u4EF6\u5BFC\u51FA\u683C\u5F0F\u3001platform-accounts\uFF08\u542B IAM \u4EE4\u724C\uFF09\u6216\u5355\u4E2A ",'{ "access_token": "..." }',"\u3002\u5BFC\u5165\u540E\u81EA\u52A8\u8865\u53D6\u624B\u673A\u53F7\u3002"]}),(0,i.jsx)(Vn,{rows:6,value:w,spellCheck:!1,placeholder:'[{"credential":{"access_token":"..."}}]',onChange:k=>D(k.target.value)}),(0,i.jsx)(X,{children:(0,i.jsx)(P,{size:"sm",variant:"primary",loading:s,disabled:w.trim()==="",onClick:()=>{_()},children:"\u5BFC\u5165\u8D26\u53F7"})})]}):null,l?(0,i.jsx)(ze,{kind:l.kind,title:l.text}):null]})})}function bo({account:e,onClose:n,onSaved:t}){let[r,a]=(0,y.useState)(e?.remark||""),[o,s]=(0,y.useState)(!1),[c,l]=(0,y.useState)("");if((0,y.useEffect)(()=>{a(e?.remark||""),l("")},[e]),!e)return null;let d=async u=>{s(!0),l("");try{let g=String(u??"").trim();await H(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"remark",remark:g}}),await t?.(),n()}catch(g){l(se(g))}finally{s(!1)}};return(0,i.jsx)(Qn,{open:!!e,onOpenChange:u=>{u||n()},title:`\u5907\u6CE8 \xB7 ${e.name||e.uid}`,size:"sm",footer:(0,i.jsxs)(X,{between:!0,gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:o||!e.remark,onClick:()=>{d("")},children:"\u6E05\u9664\u5907\u6CE8"}),(0,i.jsxs)(X,{gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:o,onClick:n,children:"\u53D6\u6D88"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:o,onClick:()=>{d(r.trim())},children:"\u4FDD\u5B58"})]})]}),children:(0,i.jsxs)(ue,{gap:"0.5rem",children:[(0,i.jsxs)(re,{size:"sm",tone:"muted",children:["\u624B\u673A\u53F7\uFF1A",e.phone||"\u672A\u83B7\u53D6\u5230","\uFF08\u5907\u6CE8\u7528\u6765\u6807\u8BB0\u662F\u8C01\u7684\u53F7\uFF0C\u6BD4\u5982\u300C\u6211\u7684\u5927\u53F7\u300D\u300C\u540C\u4E8BB\u300D\uFF09"]}),(0,i.jsx)(Le,{value:r,maxLength:60,placeholder:"\u586B\u5199\u4FBF\u4E8E\u8BC6\u522B\u7684\u5907\u6CE8\uFF0C\u6700\u591A 60 \u5B57",onChange:u=>a(u.target.value),onKeyDown:u=>{u.key==="Enter"&&!o&&(u.preventDefault(),d(r.trim()))}}),c?(0,i.jsx)(re,{size:"sm",tone:"error",children:c}):null]})})}function xo({account:e,state:n,onClose:t,onAction:r,busyAction:a,onRefreshPhone:o,phoneBusy:s}){let[c,l]=(0,y.useState)(null),[d,u]=(0,y.useState)(""),[g,f]=(0,y.useState)("");if(!e)return null;let v=Jt(e),p=e.quota?.packages??[],h=async()=>{u("");try{let S=await H(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"bills"}});l(S.bills??[])}catch(S){u(se(S))}},T=async()=>{u(""),f("");try{let S=await H("/accounts/export",{method:"POST",body:{ids:[e.id]}});f(S.path||"\u5DF2\u5BFC\u51FA")}catch(S){u(`\u5BFC\u51FA\u5931\u8D25\uFF1A${se(S)}`)}};return(0,i.jsx)(Qn,{open:!!e,onOpenChange:S=>{S||t()},title:Ee(e),size:"md",footer:(0,i.jsxs)(X,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{h()},children:"\u67E5\u770B\u6700\u8FD1\u8D26\u5355"}),(0,i.jsxs)(X,{gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:s,onClick:()=>{o(e)},children:"\u540C\u6B65\u624B\u673A\u53F7/\u6635\u79F0"}),(0,i.jsx)(P,{size:"sm",variant:"primary",onClick:t,children:"\u5B8C\u6210"})]})]}),children:(0,i.jsxs)(ue,{gap:"0.8rem",className:"rc-scope",children:[(0,i.jsxs)(ue,{gap:"0.35rem",children:[(0,i.jsxs)(X,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsx)(pe,{tone:v.tone,children:v.label}),(0,i.jsx)(pe,{tone:Se(e).tone,children:Se(e).label}),(0,i.jsx)(pe,{children:e.source}),e.orgCode?(0,i.jsxs)(pe,{tone:"brand",children:["\u4F01\u4E1A ",e.orgCode]}):null]}),(0,i.jsx)(Ie,{label:"\u624B\u673A\u53F7",value:e.phone||"\u4E0A\u6E38\u672A\u8FD4\u56DE\uFF08\u53EF\u586B\u5907\u6CE8\u8BC6\u522B\uFF09"}),(0,i.jsx)(Ie,{label:"\u6635\u79F0 / UID",value:`${e.name||"\u2014"} / ${e.uid||e.id}`}),e.remark?(0,i.jsx)(Ie,{label:"\u5907\u6CE8",value:e.remark}):null,(0,i.jsx)(Ie,{label:"\u4EE4\u724C\u6709\u6548\u671F",value:`${ji(e.expiresInSec)}\uFF08${Se(e).label}\uFF09`}),(0,i.jsx)(re,{size:"xs",tone:Se(e).renewable?"muted":"warn",children:Se(e).hint}),e.lastError?(0,i.jsx)(ze,{kind:"error",title:e.lastError}):null]}),(0,i.jsxs)(ue,{gap:"0.4rem",children:[(0,i.jsx)(re,{size:"sm",weight:"semibold",children:"\u79EF\u5206\u4E0E\u6743\u76CA"}),(0,i.jsx)(Ie,{label:"\u5F53\u524D\u53EF\u7528\u79EF\u5206",value:Ge(e.quota?.balance)}),(()=>{let S=Vi(e.nearestPointsExpiry);return S?(0,i.jsx)(Ie,{label:"\u6700\u65E9\u5230\u671F\u7684\u4E00\u6279\u79EF\u5206",value:S.label}):null})(),e.expiringPoints?(0,i.jsx)(Ie,{label:"3 \u5929\u5185\u4E34\u671F\u79EF\u5206\uFF08\u4F18\u5148\u6D88\u8017\uFF09",value:`${Ge(e.expiringPoints.points)} \u5206`}):null,p.map(S=>(0,i.jsx)(Ie,{label:S.name,value:Ge(S.total)},S.name)),c!==null?c.length>0?(0,i.jsx)(ue,{gap:"0.2rem",children:c.slice(0,6).map((S,C)=>(0,i.jsx)(Ie,{label:S.event||S.type||"\u79EF\u5206\u53D8\u52A8",value:`${S.points>0?"+":""}${S.points}`},`${S.id}-${C}`))}):(0,i.jsx)(re,{size:"xs",tone:"muted",children:"\u8FD1\u671F\u6682\u65E0\u8D26\u5355\u8BB0\u5F55"}):null,d?(0,i.jsx)(re,{size:"xs",tone:"error",children:d}):null,g?(0,i.jsx)(ze,{kind:"ok",title:`\u5DF2\u5BFC\u51FA\u5230\u672C\u673A\u6587\u4EF6\uFF1A${g}`}):null]}),(0,i.jsxs)(ue,{gap:"0.4rem",children:[(0,i.jsx)(re,{size:"sm",weight:"semibold",children:"\u8BE5\u8D26\u53F7\u7EF4\u62A4\u64CD\u4F5C"}),(0,i.jsxs)("div",{className:"rc-modal-actions",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="quota",onClick:()=>r(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="test",onClick:()=>r(e,"test"),children:"\u6D4B\u8BD5\u5BF9\u8BDD"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:a==="keepalive",onClick:()=>r(e,"keepalive"),children:"\u7ACB\u5373\u4FDD\u6D3B"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:a==="refresh",onClick:()=>r(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:a==="mobile-grant",onClick:()=>r(e,"mobile-grant"),children:"\u9886\u79FB\u52A8\u7AEF\u767B\u5F55\u5956\u52B1"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:a==="models",onClick:()=>r(e,"models"),children:"\u5237\u65B0\u6A21\u578B\u76EE\u5F55"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:()=>{T()},children:"\u5BFC\u51FA\u51ED\u636E"})]})]}),(0,i.jsxs)(X,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="select",onClick:()=>{Promise.resolve(r(e,"select")).then(()=>t())},children:"\u56FA\u5B9A\u7528\u6B64\u8D26\u53F7\uFF08\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF09"}),(0,i.jsxs)(X,{gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="toggle",onClick:()=>r(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528\u6B64\u8D26\u53F7":"\u505C\u7528\u6B64\u8D26\u53F7"}),(0,i.jsx)(Ot,{size:"sm",variant:"danger",label:"\u5220\u9664\u8D26\u53F7",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:a==="remove",onConfirm:()=>{Promise.resolve(r(e,"remove")).then(()=>t())}})]})]})]})})}function wo(){return(0,i.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M10.8 2.6l2.6 2.6-7.6 7.6-3.2.6.6-3.2 7.6-7.6zM9.6 3.8l2.6 2.6",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function yo({account:e,overview:n,onTogglePool:t,onEditRemark:r}){let a=Jt(e),o=e.inPool!==!1,s=e.remark||e.name||e.uid||e.id,c=n?.calendar;return(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{className:"rc-id-line",children:[(0,i.jsx)("input",{type:"checkbox",checked:o,"aria-label":`\u52FE\u9009 ${Ee(e)} \u53C2\u4E0E\u8D26\u53F7\u6C60`,onChange:l=>t(e,l.target.checked)}),(0,i.jsx)("span",{className:`rc-dot ${a.dot==="ok"?"rc-dot-ok":a.dot==="warn"?"rc-dot-warn":a.dot==="err"?"rc-dot-err":""}`,title:a.label}),(0,i.jsx)("span",{className:"rc-name",title:e.name,children:s}),(0,i.jsx)("button",{type:"button",className:"rc-pencil",title:"\u7F16\u8F91\u5907\u6CE8","aria-label":`\u7F16\u8F91\u5907\u6CE8 ${s}`,onClick:()=>r(e),children:(0,i.jsx)(wo,{})})]}),(0,i.jsxs)("div",{className:"rc-id-line",children:[e.phone?(0,i.jsx)("span",{className:"rc-phone",children:e.phone}):(0,i.jsx)("span",{className:"rc-faint",children:"\u672A\u83B7\u53D6\u624B\u673A\u53F7"}),e.remark&&e.name?(0,i.jsxs)("span",{className:"rc-faint",children:["\xB7 ",e.name]}):null,kn(e)?(0,i.jsx)(pe,{tone:"error",children:"\u9700\u91CD\u65B0\u767B\u5F55"}):e.disabled?(0,i.jsx)(pe,{tone:"default",children:"\u5DF2\u505C\u7528"}):null]})]})}function ko({settings:e,state:n,error:t,loading:r,reload:a,busyMap:o,onAccountAction:s,onBatchRun:c,onTogglePool:l,onPool:d,onKeepAlive:u,notice:g,setNotice:f,setBusyMap:v,overviewMap:p,onRefreshOverview:h,overviewLoading:T,accountsBatchTask:S,setAccountsBatch:C}){let E=n?.accounts??[],R=n?.totals??{points:0,accounts:0,usable:0},z=e.value.accounts?.autoKeepAlive!==!1,b=n?.pool?.poolEnabled!==!1,[x,w]=(0,y.useState)(!1),[D,O]=(0,y.useState)("browser"),[G,V]=(0,y.useState)(""),[Q,N]=(0,y.useState)(""),[B,I]=(0,y.useState)(""),$=E.filter(m=>m.inPool!==!1).map(m=>m.id),_=E.length>0&&$.length===E.length,[k,A]=(0,y.useState)(!1),Z=async m=>{let q=E.filter(F=>m?F.inPool===!1:F.inPool!==!1).map(F=>F.id);if(q.length!==0){A(!0);try{await H("/accounts/batch",{method:"POST",body:{ids:q,action:m?"in-pool":"out-pool"}}),await a()}catch(F){f({kind:"error",text:`\u6279\u91CF\u52FE\u9009\u5931\u8D25\uFF1A${se(F)}`})}finally{A(!1)}}},K=E.find(m=>m.id===G)||null,ce=E.find(m=>m.id===Q)||null,Me=(0,y.useCallback)(async m=>{I(m.id);try{let q=await H(`/account/${encodeURIComponent(m.id)}`,{method:"POST",body:{action:"sync-info"}});q.account?.phone?f({kind:"ok",text:`\u5DF2\u83B7\u53D6\u624B\u673A\u53F7\uFF1A${q.account.phone}`}):f({kind:"warn",text:"\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u624B\u673A\u53F7\uFF0C\u8BF7\u7528\u300C\u5907\u6CE8\u300D\u6807\u8BB0\u8BE5\u8D26\u53F7"}),await a({force:!0})}catch(q){f({kind:"error",text:`\u540C\u6B65\u5931\u8D25\uFF08\u53EF\u80FD\u9700\u91CD\u65B0\u767B\u5F55\uFF09\uFF1A${se(q)}`})}finally{I("")}},[a,f]),L=async m=>{await c([m.id],`\u6B63\u5728\u7ED9\u300C${Ee(m)}\u300D\u6267\u884C\u793E\u533A\u6253\u5361\u2026`)},W=m=>m.disabled?(0,i.jsxs)(X,{gap:"0.4rem",align:"center",wrap:!0,children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u5DF2\u505C\u7528\uFF0C\u4E0D\u53C2\u4E0E\u8BF7\u6C42"}),(0,i.jsxs)(pe,{tone:Se(m).tone,title:Se(m).hint,children:[Se(m).label,Se(m).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}):m.modelForbidden||/模型调用被拒/.test(String(m.lastError||""))?(0,i.jsx)("span",{className:"rc-warn-text",title:"\u6A21\u578B\u63A5\u53E3\u8FD4\u56DE 403 code=200114\uFF08\u4EE4\u724C\u4F1A\u8BDD\u4E0E\u8BBE\u5907\u7ED1\u5B9A\u5F02\u5E38\uFF09\uFF0C\u79EF\u5206\u548C\u67E5\u8BE2\u6B63\u5E38\uFF0C\u4F46\u793E\u533A\u6253\u5361\u9700\u91CD\u65B0\u767B\u5F55\u8BE5\u624B\u673A\u53F7\u540E\u6062\u590D\u6A21\u578B\u6743\u9650",children:"\u6A21\u578B\u6743\u9650\u53D7\u9650 \xB7 \u70B9\u300C\u91CD\u65B0\u767B\u5F55\u300D"}):kn(m)?(0,i.jsx)("span",{className:"rc-err-text",title:m.lastError||"",children:m.expiresInSec<=0?"\u4EE4\u724C\u5DF2\u8FC7\u671F \xB7 \u9700\u91CD\u65B0\u767B\u5F55":(m.lastError||"\u9700\u91CD\u65B0\u767B\u5F55").slice(0,34)}):m.lastError?(0,i.jsx)("span",{className:"rc-warn-text",title:m.lastError,children:m.lastError.slice(0,34)}):(0,i.jsxs)(X,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u2713 \u53EF\u7528",m.lastAliveAt?` \xB7 \u4FDD\u6D3B\u4E8E ${Qt(m.lastAliveAt*1e3)}`:""]}),(0,i.jsxs)(pe,{tone:Se(m).tone,title:Se(m).hint,children:[Se(m).label,Se(m).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}),de=m=>{let q=p[m.id],F=q?.daily,Y=q?.calendar;return(0,i.jsxs)("div",{className:"rc-stamps",children:[(0,i.jsxs)("span",{children:["\u6253\u5361\uFF1A",Y===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):Y.done?(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",Y.consecutiveDays?` ${Y.consecutiveDays}\u5929`:""]}):Y.activityStatus==="active"?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,i.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u59CB/\u5DF2\u7ED3\u675F"})]}),(0,i.jsxs)("span",{children:["\u7B7E\u5230\uFF1A",F===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):F.status==="claimed"?(0,i.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886"}):F.claimable?(0,i.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886",F.points||300]}):(0,i.jsx)("span",{className:"rc-faint",children:"\u4E0D\u53EF\u9886"})]})]})};return(0,i.jsxs)(ue,{gap:"0.9rem",className:"rc-wrap",children:[t!==""?(0,i.jsx)(ze,{kind:"error",title:`\u8BFB\u53D6\u8D26\u53F7\u5931\u8D25\uFF1A${t}`}):null,(0,i.jsx)("div",{className:"rc-card rc-card-tint",children:(0,i.jsxs)(ue,{gap:"0.6rem",children:[(0,i.jsxs)(X,{between:!0,wrap:!0,align:"center",gap:"0.6rem",children:[(0,i.jsxs)(X,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,i.jsx)(ke,{checked:b,"aria-label":"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7",onChange:m=>d({enabled:m})}),(0,i.jsx)("span",{className:"rc-title",children:"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7"}),(0,i.jsx)(pe,{tone:b?"brand":"default",children:b?"\u81EA\u52A8\u6311\u53F7":"\u56FA\u5B9A\u5F53\u524D\u9009\u7528"}),n?.effective?.id?(()=>{let m=E.find(q=>q.id===n.effective.id);return(0,i.jsxs)("span",{className:"rc-faint",title:n.effective.reason||"",children:["\u4E0B\u6B21\u9009\u4E2D\uFF1A",m?.remark||m?.name||n.effective.id]})})():null]}),(0,i.jsxs)(X,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsxs)(pe,{tone:"ok",children:["\u53EF\u6301\u4E45\u4FDD\u6D3B ",E.filter(m=>m.hasRefreshToken).length]}),(0,i.jsxs)(pe,{tone:"warn",children:["\u4EC5 30 \u5929\u6709\u6548 ",E.filter(m=>!m.hasRefreshToken).length]}),(0,i.jsxs)(re,{size:"xs",tone:"muted",children:[Ge(R.points)," \u5206 \xB7 ",R.usable,"/",R.accounts," \u53EF\u7528"]})]})]}),(0,i.jsx)(re,{size:"sm",tone:"muted",children:b?"\u5F00\u542F\u540E\u6BCF\u6B21\u8BF7\u6C42\u5728\u52FE\u9009\u4E86\u300C\u53C2\u4E0E\u8D26\u53F7\u6C60\u300D\u7684\u53EF\u7528\u8D26\u53F7\u91CC\u81EA\u52A8\u8F6E\u6362\uFF1B\u5173\u95ED\u540E\u56FA\u5B9A\u7528\u4F60\u9009\u4E2D\u7684\u90A3\u4E2A\u8D26\u53F7\u3002":"\u5DF2\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF1A\u56FA\u5B9A\u4F7F\u7528\u300C\u5F53\u524D\u9009\u7528\u300D\u8D26\u53F7\u3002"}),(0,i.jsxs)(X,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsxs)(X,{gap:"0.5rem",align:"center",children:[(0,i.jsx)(ke,{checked:z,"aria-label":"\u81EA\u52A8\u4FDD\u6D3B",onChange:async m=>{await e.setField("accounts",{...e.value.accounts??Oe.accounts,autoKeepAlive:m}),await a()}}),(0,i.jsx)(re,{size:"sm",children:"\u4EE4\u724C\u81EA\u52A8\u4FDD\u6D3B"}),(0,i.jsxs)("span",{className:"rc-faint",children:["\u6BCF ",e.value.accounts?.keepAliveMinutes??30," \u5206\u949F \xB7 \u4EC5\u5BF9\u53EF\u6301\u4E45\u4FDD\u6D3B\u8D26\u53F7\u751F\u6548"]})]}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:!z,loading:o.__keepalive,onClick:u,children:"\u7ACB\u5373\u4FDD\u6D3B\u5168\u90E8"})]})]})}),(0,i.jsxs)("div",{children:[(0,i.jsxs)("div",{className:"rc-list-head",children:[(0,i.jsxs)("div",{children:[(0,i.jsxs)("div",{className:"rc-title",children:["\u672C\u6C60\u8D26\u53F7\uFF08",E.length,"\uFF09"]}),(0,i.jsx)("div",{className:"rc-sub",children:"\u52FE\u9009\u6846\u540C\u65F6\u51B3\u5B9A\u300C\u53C2\u4E0E\u8F6E\u6362\u300D\u548C\u300C\u4E0B\u65B9\u6279\u91CF\u64CD\u4F5C\u300D\u7684\u8D26\u53F7\u96C6\u5408"})]}),(0,i.jsxs)(X,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsx)(P,{size:"sm",variant:"primary",onClick:()=>{O("browser"),w(!0)},children:"\u6DFB\u52A0\u8D26\u53F7"}),(0,i.jsxs)(re,{size:"sm",tone:"muted",children:["\u5DF2\u52FE ",$.length," / ",E.length]}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:k,onClick:()=>{Z(!_)},children:_?"\u5168\u4E0D\u9009":"\u5168\u9009"})]})]}),(0,i.jsxs)("div",{className:"rc-batch-bar",children:[(0,i.jsxs)("div",{className:"rc-batch-left",children:[(0,i.jsx)(P,{size:"sm",variant:"primary",disabled:E.length===0||$.length===0||!!o.__batchTest,loading:!!o.__batchCheckin,onClick:()=>c($,"\u6B63\u5728\u6309\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u7B7E\u5230\u4E0E\u793E\u533A\u6253\u5361\u2026"),children:"\u7B7E\u5230\u52FE\u9009\u7684\u8D26\u53F7"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:E.length===0||$.length===0||!!o.__batchCheckin,loading:!!o.__batchTest,onClick:()=>c($,null,"test"),children:"\u6D4B\u8BD5\u52FE\u9009\u7684\u8D26\u53F7"})]}),(0,i.jsxs)("div",{className:"rc-batch-right",children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:T,onClick:h,children:"\u5237\u65B0\u72B6\u6001"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r,onClick:()=>{a({force:!0})},children:"\u540C\u6B65\u79EF\u5206"})]})]}),o.__batchCheckin&&o.__progressText?(0,i.jsx)(ze,{kind:"info",title:o.__progressText}):null,S?(0,i.jsx)(Fi,{task:S,onDismiss:S.status!=="running"?()=>C(null):void 0}):null,E.length===0?(0,i.jsx)(wn,{title:"\u8FD8\u6CA1\u6709\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u70B9\u4E0B\u65B9\u300C\u6DFB\u52A0\u8D26\u53F7\u300D\u7528\u6D4F\u89C8\u5668\u6388\u6743\u6216\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u4E00\u6B21\uFF0C\u624B\u673A\u53F7\u4F1A\u81EA\u52A8\u663E\u793A\u5728\u8D26\u53F7\u884C\u91CC\u3002"}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"rc-legend",children:[(0,i.jsx)("span",{children:"\u8D26\u53F7\uFF08\u52FE\u9009\u53C2\u4E0E\u8F6E\u6362\u4E0E\u6279\u91CF\u7B7E\u5230\uFF09"}),(0,i.jsx)("span",{children:"\u72B6\u6001 \xB7 \u4ECA\u65E5\u6253\u5361/\u7B7E\u5230 \xB7 \u64CD\u4F5C"})]}),(0,i.jsx)("div",{className:"rc-table rc-table-attached",children:E.map(m=>{let q=m.quota?.balance,F=p[m.id]?.calendar,Y=!1;return(0,i.jsxs)("div",{className:`rc-row${n?.pool?.selectedId===m.id?" rc-row-selected":""}${m.disabled?" rc-row-disabled":""}`,children:[(0,i.jsx)(yo,{account:m,overview:p[m.id],onTogglePool:l,onEditRemark:ie=>N(ie.id)}),(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("span",{className:"rc-pts",children:Ge(q)})," ",(0,i.jsx)("span",{className:"rc-faint",children:"\u5206"})]}),(0,i.jsxs)("div",{className:m.expiresInSec<=0?"rc-err-text":m.hasRefreshToken?"rc-faint":"rc-warn-text",title:Se(m).hint,children:["\u4EE4\u724C ",ji(m.expiresInSec)]}),(()=>{let ie=Vi(m.nearestPointsExpiry);return ie?(0,i.jsxs)("div",{className:ie.expiringSoon?"rc-warn-text":"rc-faint",title:ie.label,children:[ie.shortLabel,ie.expiringSoon?" \xB7 \u4F18\u5148\u82B1":""]}):null})()]}),(0,i.jsxs)("div",{className:"rc-cell",children:[W(m),de(m)]}),(0,i.jsxs)("div",{className:"rc-row-actions",children:[kn(m)?(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{O("browser"),w(!0)},children:"\u91CD\u65B0\u767B\u5F55"}):null,kn(m)?null:(0,i.jsx)(P,{size:"sm",variant:F?.done?"ghost":"subtle",disabled:m.disabled||F?.done||!!o.__batchCheckin||S?.status==="running",loading:o.__rowCheckinId===m.id||S?.status==="running"&&(S.items||[]).some(ie=>ie.accountId===m.id&&!ie.done),title:`\u7ED9 ${Ee(m)} \u6267\u884C\u793E\u533A\u6253\u5361`,onClick:()=>{L(m)},children:F?.done?"\u5DF2\u6253\u5361":"\u6253\u5361"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:m.disabled||!!o.__batchTest,loading:o[`${m.id}:test`]===!0,onClick:()=>s(m,"test"),children:"\u6D4B\u8BD5"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:()=>V(m.id),children:"\u8BE6\u60C5"})]})]},m.id)})})]}),(0,i.jsxs)("div",{className:"rc-bottom-bar",children:[(0,i.jsxs)(X,{gap:"0.4rem",wrap:!0,children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{O("qr"),w(!0)},children:"\u5FAE\u4FE1\u626B\u7801"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{O("import"),w(!0)},children:"\u5BFC\u5165\u8D26\u53F7"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:o.__adopt,onClick:async()=>{v(m=>({...m,__adopt:!0}));try{let q=(await H("/accounts/adopt-desktop",{method:"POST"})).account;await H("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),f({kind:"ok",text:`\u5DF2\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\uFF1A${q?.name||""}${q?.phone?`\uFF08${q.phone}\uFF09`:""}`}),await a({force:!0})}catch(m){f({kind:"error",text:`\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\u5931\u8D25\uFF1A${se(m)}`})}finally{v(m=>({...m,__adopt:!1}))}},children:"\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{(async()=>{try{let m=await H("/accounts/export",{method:"POST",body:{}});f({kind:"ok",text:`\u5DF2\u5BFC\u51FA ${m.count} \u4E2A\u8D26\u53F7\u5230\u672C\u673A\uFF1A${m.path}`})}catch(m){f({kind:"error",text:`\u5BFC\u51FA\u5931\u8D25\uFF1A${se(m)}`})}})()},children:"\u5BFC\u51FA\u8D26\u53F7"})]}),(0,i.jsx)(re,{size:"xs",tone:"muted",children:r?"\u540C\u6B65\u4E2D\u2026":Qt(n?.lastSyncAt)})]})]}),(0,i.jsx)(vo,{open:x,initialTab:D,onClose:()=>w(!1),onDone:async()=>{await H("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await a({force:!0}),await h()}}),(0,i.jsx)(bo,{account:ce,onClose:()=>N(""),onSaved:async()=>{await a()}}),(0,i.jsx)(xo,{account:K,state:n,busyMap:o,busyAction:K&&Object.keys(o).find(m=>m.startsWith(`${K.id}:`)&&o[m])?.split(":")[1]||"",onClose:()=>V(""),onAction:s,onRefreshPhone:Me,phoneBusy:!!(K&&B===K.id)})]})}function So({state:e,reload:n,settings:t,setNotice:r}){let a=e?.accounts??[],[o,s]=(0,y.useState)({accounts:[],auto:null}),[c,l]=(0,y.useState)(!1),[d,u]=(0,y.useState)(""),[g,f]=(0,y.useState)(""),v=Te(t,"accounts"),p="2026-winter",h=(0,y.useCallback)(async({silent:N=!1}={})=>{N||l(!0);try{s(await H(`/checkin/overview?activityCode=${encodeURIComponent(p)}`))}catch(B){N||r?.({kind:"error",text:`\u8BFB\u53D6\u72B6\u6001\u5931\u8D25\uFF1A${se(B)}`})}finally{N||l(!1)}},[r]),{task:T,watch:S,setTask:C}=Ui(async N=>{await h({silent:!0}),await n({force:!0});let B=N?.items||[],I=B.filter($=>$.ok).length,M=B.filter($=>$.done&&!$.ok).length;r?.({kind:M===0?"ok":I>0?"warn":"error",text:M===0?`\u540E\u53F0\u6253\u5361\u5B8C\u6210\uFF1A${I} \u4E2A\u8D26\u53F7\u5DF2\u6253\u5361`:`\u6253\u5361\u5B8C\u6210\uFF1A\u6210\u529F ${I} \u4E2A\uFF0C\u672A\u6210\u529F ${M} \u4E2A\uFF08\u8BE6\u60C5\u89C1\u8FDB\u5EA6\u5217\u8868\uFF09`})});(0,y.useEffect)(()=>{h()},[h]),(0,y.useEffect)(()=>{let N=!1;return H("/checkin/batch-status").then(B=>{!N&&B?.task&&B.task.status==="running"&&S(B.task.taskId)}).catch(()=>null),()=>{N=!0}},[S]);let E=(0,y.useCallback)(async(N=null,B="community")=>{let I=N&&N.length===1?`${N[0]}:${B}`:`__all:${B}`;u(I),r?.(null);try{let M=await H("/checkin/batch",{method:"POST",body:{accountIds:N||null,activityCode:p,includeDaily:!1}});!M.ok&&M.message?r?.({kind:"warn",text:M.message}):M.taskId&&(C(M.task||null),S(M.taskId))}catch(M){r?.({kind:"error",text:`\u542F\u52A8\u5931\u8D25\uFF1A${se(M)}`})}finally{u("")}},[r,C,S]),R=(0,y.useCallback)(async(N=null)=>{let B=N&&N.length===1?`${N[0]}:daily`:"__all:daily";u(B),r?.(null);try{let M=(await H("/checkin/desktop-auto",{method:"POST",body:{accountIds:N||null,includeDaily:!0,includeCommunity:!1,force:!0}})).results||[],$=M.filter(k=>k.daily?.status==="claimed").length,_=M.filter(k=>k.daily?.status==="need-captcha"||k.daily&&!k.daily.ok).length;r?.({kind:_?"warn":"ok",text:M.length===0?"\u5F53\u524D\u6CA1\u6709\u9700\u8981\u9886\u53D6\u79EF\u5206\u7684\u8D26\u53F7":`\u79EF\u5206\u7B7E\u5230\uFF1A${$} \u4E2A\u5DF2\u9886${_?`\uFF0C${_} \u4E2A\u9700\u624B\u52A8\u8FC7\u9A8C\u8BC1\u7801\u9886\u53D6`:""}`}),await h({silent:!0}),await n()}catch(I){r?.({kind:"error",text:`\u79EF\u5206\u7B7E\u5230\u5931\u8D25\uFF1A${se(I)}`})}finally{u("")}},[n,h,r]),z=async(N,B)=>{u(`${N.id}:captcha`);try{let I=await H(`/account/${encodeURIComponent(N.id)}`,{method:"POST",body:{action:"claim-daily",captchaParam:B||""}});r?.({kind:I.status==="claimed"?"ok":"warn",text:`${Ee(N)}\uFF1A${I.message}`}),await h({silent:!0}),await n({force:!0})}catch(I){r?.({kind:"error",text:`${Ee(N)} \u9886\u53D6\u5931\u8D25\uFF1A${se(I)}`})}finally{u("")}},b=(0,y.useMemo)(()=>{let N={};for(let B of o.accounts||[])N[B.id]=B;return N},[o]),x=(0,y.useMemo)(()=>{let N={};if(T)for(let B of T.items||[])N[B.accountId]=B;return N},[T]),w=a.filter(N=>!N.disabled),D=w.length,O=a.filter(N=>b[N.id]?.calendar?.done).length,G=a.filter(N=>b[N.id]?.daily?.status==="claimed").length,V=w.filter(N=>b[N.id]?.calendar?.done===!1&&b[N.id]?.calendar?.activityStatus==="active").map(N=>N.id),Q=T?.status==="running";return(0,i.jsxs)(ue,{gap:"0.9rem",className:"rc-wrap",children:[(0,i.jsx)("div",{className:"rc-card rc-card-tint",children:(0,i.jsxs)(ue,{gap:"0.8rem",children:[(0,i.jsxs)(X,{between:!0,wrap:!0,align:"center",gap:"0.6rem",children:[(0,i.jsxs)("div",{className:"rc-kpi-row",children:[(0,i.jsxs)("div",{className:"rc-kpi",children:[(0,i.jsxs)("span",{className:"rc-kpi-num",children:[O,(0,i.jsxs)("span",{style:{fontSize:13,fontWeight:400,color:"var(--rc-muted)"},children:[" / ",D]})]}),(0,i.jsx)("span",{className:"rc-kpi-label",children:"\u793E\u533A\u6253\u5361\u5DF2\u5B8C\u6210"})]}),(0,i.jsx)("div",{className:"rc-kpi-sep"}),(0,i.jsxs)("div",{className:"rc-kpi",children:[(0,i.jsxs)("span",{className:"rc-kpi-num",children:[G,(0,i.jsxs)("span",{style:{fontSize:13,fontWeight:400,color:"var(--rc-muted)"},children:[" / ",D]})]}),(0,i.jsx)("span",{className:"rc-kpi-label",children:"\u6BCF\u65E5\u79EF\u5206\u5DF2\u9886"})]})]}),(0,i.jsxs)(X,{gap:"0.4rem",wrap:!0,children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:c,onClick:()=>{h()},children:"\u5237\u65B0\u72B6\u6001"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:Q||d==="__all:community",disabled:D===0,onClick:()=>{E(V.length>0?V:w.map(N=>N.id),"community")},children:Q?"\u540E\u53F0\u6253\u5361\u4E2D\u2026":V.length>0?`\u4E00\u952E\u6253\u5361\uFF08${V.length} \u4E2A\u672A\u6253\u5361\uFF09`:"\u4E00\u952E\u6253\u5361"})]})]}),(0,i.jsxs)(X,{gap:"0.8rem",wrap:!0,align:"center",children:[(0,i.jsxs)(X,{gap:"0.4rem",align:"center",children:[(0,i.jsx)(ke,{checked:v.autoWinterCheckin===!0,"aria-label":"\u81EA\u52A8\u793E\u533A\u6253\u5361",onChange:N=>{t.setField("accounts",{...v,autoWinterCheckin:N})}}),(0,i.jsxs)(re,{size:"xs",tone:"muted",children:["\u81EA\u52A8\u793E\u533A\u6253\u5361",v.autoWinterCheckin===!0?`\uFF08\u6BCF ${o.auto?.intervalMinutes||360} \u5206\u949F\u68C0\u67E5\uFF09`:""]})]}),(0,i.jsxs)(X,{gap:"0.4rem",align:"center",children:[(0,i.jsx)(ke,{checked:v.autoDailyCheckin!==!1,"aria-label":"\u81EA\u52A8\u79EF\u5206\u7B7E\u5230",onChange:N=>{t.setField("accounts",{...v,autoDailyCheckin:N})}}),(0,i.jsxs)(re,{size:"xs",tone:"muted",children:["\u81EA\u52A8\u79EF\u5206\u7B7E\u5230",v.autoDailyCheckin!==!1?`\uFF08\u6BCF ${o.auto?.dailyIntervalMinutes||180} \u5206\u949F\uFF09`:""]})]}),(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:d==="__all:daily",disabled:D===0||d!=="",onClick:()=>{R(null)},children:"\u9886\u53D6\u5168\u90E8\u79EF\u5206"})]})]})}),(0,i.jsx)(Fi,{task:T,onDismiss:T&&T.status!=="running"?()=>C(null):void 0}),a.length===0?(0,i.jsx)(wn,{title:"\u8FD8\u6CA1\u6709\u8D26\u53F7",description:"\u5148\u5230\u300C\u8D26\u53F7\u300D\u6807\u7B7E\u6DFB\u52A0\u8D26\u53F7\uFF0C\u8FD9\u91CC\u4F1A\u5217\u51FA\u6BCF\u4E2A\u8D26\u53F7\u7684\u4ECA\u65E5\u6253\u5361\u4E0E\u79EF\u5206\u72B6\u6001\u3002"}):(0,i.jsxs)("div",{className:"rc-checkin-grid",children:[(0,i.jsxs)("div",{className:"rc-checkin-head",children:[(0,i.jsx)("span",{children:"\u8D26\u53F7"}),(0,i.jsx)("span",{children:"\u4ECA\u65E5\u6253\u5361\u4E0E\u79EF\u5206"}),(0,i.jsx)("span",{style:{textAlign:"right"},children:"\u64CD\u4F5C"})]}),a.map(N=>{let B=b[N.id],I=B?.calendar,M=B?.daily,$=x[N.id],_=!!($&&!$.done),k=Q&&!$,A=!!N.modelForbidden||/模型调用被拒/.test(String(N.lastError||""));return(0,i.jsxs)("div",{className:"rc-checkin-row",children:[(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{className:"rc-id-line",children:[(0,i.jsx)("span",{className:"rc-name",title:N.name,children:N.remark||N.name||N.id}),N.disabled?(0,i.jsx)(pe,{tone:"default",children:"\u5DF2\u505C\u7528"}):null]}),(0,i.jsx)("span",{className:"rc-phone",children:N.phone||"\u672A\u83B7\u53D6\u624B\u673A\u53F7"})]}),(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"4px 14px",alignItems:"center"},children:[(0,i.jsxs)("span",{children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u793E\u533A "}),I===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u8BFB\u53D6\u4E2D\u2026"}):I.done?(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",I.consecutiveDays?`\uFF08\u8FDE ${I.consecutiveDays} \u5929\uFF09`:""]}):I.activityStatus==="active"?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,i.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u653E"})]}),(0,i.jsxs)("span",{children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u79EF\u5206 "}),M===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):M.status==="claimed"?(0,i.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886 300"}):M.claimable?(0,i.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886 ",M.points||300]}):(0,i.jsx)("span",{className:"rc-faint",children:"\u4E0D\u53EF\u9886"})]})]}),$?(0,i.jsxs)("span",{style:{color:$.done?$.ok?"var(--rc-ok)":"var(--rc-err)":"var(--rc-muted)"},title:$.message,children:[_&&(0,i.jsx)("span",{className:"rc-dot rc-dot-ok rc-dot-pulse",style:{marginRight:5}}),$.message]}):A?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u6A21\u578B\u6743\u9650\u53D7\u9650\uFF08403\uFF09\uFF0C\u8BE5\u53F7\u6682\u65F6\u65E0\u6CD5\u8DD1\u6A21\u578B"}):null]}),(0,i.jsxs)("div",{className:"rc-row-actions",children:[(0,i.jsx)(P,{size:"sm",variant:I?.done?"ghost":"subtle",disabled:N.disabled||I?.done||_||k,loading:_||d===`${N.id}:community`,onClick:()=>{E([N.id],"community")},children:_?"\u6253\u5361\u4E2D\u2026":I?.done?"\u5DF2\u6253\u5361":"\u540E\u53F0\u6253\u5361"}),M?.claimable?(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:d===`${N.id}:daily`,disabled:N.disabled||d!==""||Q,onClick:()=>{R([N.id])},children:"\u9886\u79EF\u5206"}):null,g===N.id?null:M?.claimable?(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:N.disabled||d!=="",onClick:()=>f(N.id),children:"\u624B\u52A8\u586B\u7801"}):null,g===N.id?(0,i.jsx)(ue,{gap:"0.25rem",style:{minWidth:"10rem"},children:(0,i.jsx)(Co,{onSubmit:Z=>{f(""),z(N,Z)},onCancel:()=>f(""),disabled:d!==""})}):null]})]},N.id)})]})]})}function Co({onSubmit:e,onCancel:n,disabled:t}){let[r,a]=(0,y.useState)("");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(Le,{value:r,placeholder:"captcha_param",onChange:o=>a(o.target.value)}),(0,i.jsxs)(X,{gap:"0.25rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:t||!r.trim(),onClick:()=>e(r),children:"\u63D0\u4EA4"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:n,children:"\u53D6\u6D88"})]})]})}function Di(e){return e?e>=1048576?`${+(e/1048576).toFixed(2)}M`:e>=1e6&&e%1e6===0?`${e/1e6}M`:`${Math.round(e/1e3)}k`:"\u2014"}var No={none:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\uFF09",minimal:"\u6781\u7B80 Minimal",low:"\u4F4E Low",medium:"\u4E2D Medium",high:"\u9AD8 High",xhigh:"\u6700\u9AD8 Max"};function To({settings:e,state:n,reload:t,loading:r,setNotice:a}){let[o,s]=(0,y.useState)(""),[c,l]=(0,y.useState)(null),[d,u]=(0,y.useState)(!1),g=n?.models??[],f=(0,y.useMemo)(()=>({...e.value.catalog??Oe.catalog,...n?.catalogConfig??{}}),[e.value.catalog,n?.catalogConfig]),v=e.value.generation?.defaultEffort??"";(0,y.useEffect)(()=>{l({disabledModels:[...f.disabledModels??[]],contextWindowOverride:Number(f.contextWindowOverride??0)||0,modelContextWindows:{...f.modelContextWindows??{}},modelEfforts:{...f.modelEfforts??{}},globalEffort:v})},[f.disabledModels,f.contextWindowOverride,f.modelContextWindows,f.modelEfforts,v]);let p=c??{disabledModels:[...f.disabledModels??[]],contextWindowOverride:Number(f.contextWindowOverride??0)||0,modelContextWindows:{...f.modelContextWindows??{}},modelEfforts:{...f.modelEfforts??{}},globalEffort:v},h=(0,y.useMemo)(()=>JSON.stringify({d:[...p.disabledModels??[]].sort(),c:p.contextWindowOverride||0,m:p.modelContextWindows||{},e:p.modelEfforts||{},g:p.globalEffort||""})!==JSON.stringify({d:[...f.disabledModels??[]].sort(),c:Number(f.contextWindowOverride??0)||0,m:f.modelContextWindows||{},e:f.modelEfforts||{},g:v||""}),[p,f]),T=b=>l(x=>({...x??p,...b})),S=b=>p.disabledModels.includes(b),C=b=>{let x=Number(p.modelContextWindows?.[b.id]);return x>0?x:p.contextWindowOverride>0?p.contextWindowOverride:b.upstreamContextWindow??b.contextWindow??0},E=async()=>{u(!0);try{let b={...e.value.catalog??Oe.catalog,disabledModels:p.disabledModels,contextWindowOverride:Number(p.contextWindowOverride||0),modelContextWindows:p.modelContextWindows||{},modelEfforts:p.modelEfforts||{}},x={...e.value.generation??Oe.generation,defaultEffort:p.globalEffort||""};if(await e.update({catalog:b,generation:x})===!1)throw new Error("\u4FDD\u5B58\u88AB\u5BBF\u4E3B\u62D2\u7EDD\uFF08\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\uFF09");l(null),await t({force:!0}),a?.({kind:"ok",text:"\u6A21\u578B\u52FE\u9009\u3001\u4E0A\u4E0B\u6587\u4E0E\u63A8\u7406\u5F3A\u5EA6\u5DF2\u4FDD\u5B58\u5E76\u7ACB\u5373\u751F\u6548\uFF08DSH \u6A21\u578B\u9009\u62E9\u5668\u5DF2\u540C\u6B65\uFF09"})}catch(b){a?.({kind:"error",text:`\u4FDD\u5B58\u5931\u8D25\uFF1A${se(b)}`})}finally{u(!1)}},R=b=>{if(b===0){T({contextWindowOverride:0,modelContextWindows:{}});return}let x={};for(let w of g)x[w.id]=b;T({contextWindowOverride:b,modelContextWindows:x})},z=(0,y.useMemo)(()=>new Map(g.map(b=>[b.id,b])),[g]);return(0,i.jsxs)(ue,{gap:"0.6rem",children:[h?(0,i.jsxs)("div",{className:"rc-bottom-bar",style:{position:"sticky",top:0,zIndex:5,background:"var(--rc-surface)"},children:[(0,i.jsx)(re,{size:"sm",children:"\u6709\u672A\u4FDD\u5B58\u7684\u6A21\u578B\u914D\u7F6E\u66F4\u6539"}),(0,i.jsxs)(X,{gap:"0.4rem",children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:d,onClick:()=>l(null),children:"\u653E\u5F03\u66F4\u6539"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:d,onClick:()=>{E()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,(0,i.jsxs)(_e,{title:"\u76EE\u5F55",children:[(0,i.jsx)(be,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:"\u8BFB\u5B98\u65B9 model_catalog\uFF1B\u53D6\u6D88\u52FE\u9009\u53EA\u628A\u8BE5\u6A21\u578B\u4ECE DSH \u6A21\u578B\u9009\u62E9\u5668\u9690\u85CF\uFF0C\u4E0D\u4F1A\u4ECE\u672C\u5217\u8868\u6D88\u5931\u3002",note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,i.jsx)(be,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u76EE\u5F55\uFF1B\u5173\u95ED\u540E DSH \u4F1A\u81EA\u5DF1\u628A\u56FE\u8F6C\u6210\u5360\u4F4D\u6587\u672C\u3002",busy:e.isPending("images"),control:(0,i.jsx)(Yn,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:b=>{e.update({images:{...e.value.images??Oe.images,mode:b}})}})}),(0,i.jsx)(be,{title:"\u5217\u51FA\u5185\u90E8\u6A21\u578B",sub:!0,description:"\u4E0A\u6E38 visible:false \u7684\u9ED8\u8BA4 / \u5185\u90E8\u6A21\u578B\u4E5F\u663E\u793A\u51FA\u6765\u3002",control:(0,i.jsx)(ke,{checked:e.value.catalog?.includeHidden!==!1,onChange:b=>{e.setField("catalog",{...e.value.catalog??Oe.catalog,includeHidden:b})}})}),(0,i.jsx)(be,{title:"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",sub:!0,description:"\u4E0A\u6E38 model_catalog \u76EE\u524D\u628A\u6A21\u578B\u4E0A\u4E0B\u6587\u7EDF\u4E00\u62A5\u6210 512K\u3002\u53EF\u5728\u8FD9\u91CC\u6279\u91CF\u8BBE\u4E3A 1M\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u5355\u72EC\u6539\u3002",controlWidth:"compact",control:(0,i.jsxs)(je,{"aria-label":"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",value:String(p.contextWindowOverride||0),onChange:b=>{let x=Number(b.target.value);R(x)},children:[(0,i.jsx)("option",{value:"0",children:"\u8DDF\u968F\u4E0A\u6E38"}),(0,i.jsx)("option",{value:"524288",children:"512K"}),(0,i.jsx)("option",{value:"1048576",children:"1M\uFF081024K\uFF09"}),(0,i.jsx)("option",{value:"1000000",children:"1M\uFF08100\u4E07\uFF09"})]})}),(0,i.jsx)(be,{title:"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",sub:!0,description:"\u8BBE\u7F6E\u6240\u6709\u6A21\u578B\u9ED8\u8BA4\u7684\u601D\u8003\u6863\u4F4D\uFF08\u4F1A\u4F5C\u4E3A\u9ED8\u8BA4\u9009\u9879\u540C\u6B65\u7ED9 DSH \u6A21\u578B\u9009\u62E9\u5668\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u8986\u76D6\uFF09\u3002",control:(0,i.jsxs)(je,{"aria-label":"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",value:p.globalEffort||"",onChange:b=>T({globalEffort:b.target.value}),children:[(0,i.jsx)("option",{value:"",children:"\u8DDF\u968F\u4E0A\u6E38\u9ED8\u8BA4"}),(0,i.jsx)("option",{value:"none",children:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\u63A8\u7406\uFF09"}),(0,i.jsx)("option",{value:"minimal",children:"\u6781\u7B80 Minimal"}),(0,i.jsx)("option",{value:"low",children:"\u4F4E Low"}),(0,i.jsx)("option",{value:"medium",children:"\u4E2D Medium"}),(0,i.jsx)("option",{value:"high",children:"\u9AD8 High"}),(0,i.jsx)("option",{value:"xhigh",children:"\u6700\u9AD8 Max"})]})})]}),(0,i.jsx)(Ft,{models:g.map(b=>({id:b.id,name:b.name||b.id,group:"\u5C0F\u6D63\u718A",description:b.description&&b.description!==b.name?b.description:void 0,tags:[...b.supportsImages?[{label:"\u56FE\u7247",tone:"ok"}]:[],...b.visible===!1?[{label:"\u5185\u90E8",tone:"warn"}]:[]],meta:`ID: ${b.id} \xB7 \u4E0A\u6E38\u4E0A\u4E0B\u6587 ${Di(b.upstreamContextWindow)}`})),enabledIds:g.filter(b=>!S(b.id)).map(b=>b.id),onToggle:(b,x)=>{let w=new Set(p.disabledModels);x?w.delete(b):w.add(b),T({disabledModels:[...w]})},onBatchToggle:(b,x)=>{let w=new Set(p.disabledModels);for(let D of b)x?w.delete(D):w.add(D);T({disabledModels:[...w]})},search:o,onSearchChange:s,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u540D\u79F0 / ID\u2026",collapsibleGroups:!1,showEnabledFilter:!0,enabledOnlyLabel:"\u53EA\u770B\u5DF2\u542F\u7528",enableAllLabel:"\u5168\u90E8\u542F\u7528",disableAllLabel:"\u5168\u90E8\u505C\u7528",clearLabel:"\u6E05\u9664",loading:r&&g.length===0,refreshing:r,emptyState:(0,i.jsx)(wn,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u5148\u767B\u5F55\u8D26\u53F7\uFF0C\u518D\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"}),renderActions:b=>{let x=z.get(b.id);if(!x)return null;let w=C(x),D=Array.isArray(x.efforts)?x.efforts:[],G=(p.modelEfforts?.[x.id]??"")||x.defaultEffort||"";return(0,i.jsxs)(i.Fragment,{children:[D.length>0?(0,i.jsx)(je,{className:"rc-model-select","aria-label":`${x.id} \u63A8\u7406\u5F3A\u5EA6`,title:"\u63A8\u7406\u5F3A\u5EA6\uFF08\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D\uFF09",value:G,onChange:V=>{let Q={...p.modelEfforts,[x.id]:V.target.value};T({modelEfforts:Q})},children:D.map(V=>(0,i.jsx)("option",{value:V,children:No[V]??V},V))}):null,(0,i.jsxs)(je,{className:"rc-model-select rc-model-select--ctx","aria-label":`${x.id} \u4E0A\u4E0B\u6587\u4E0A\u9650`,title:"\u4E0A\u4E0B\u6587\u4E0A\u9650\uFF08token\uFF09",value:String(w),onChange:V=>{let Q={...p.modelContextWindows,[x.id]:Number(V.target.value)};T({modelContextWindows:Q})},children:[(0,i.jsx)("option",{value:"262144",children:"256K"}),(0,i.jsx)("option",{value:"512000",children:"512K"}),(0,i.jsx)("option",{value:"524288",children:"512K(\u4E8C\u8FDB\u5236)"}),(0,i.jsx)("option",{value:"1000000",children:"1M(\u767E\u4E07)"}),(0,i.jsx)("option",{value:"1048576",children:"1M(1024K)"}),[262144,512e3,524288,1e6,1048576].includes(w)?null:(0,i.jsx)("option",{value:String(w),children:Di(w)})]})]})}}),(0,i.jsxs)(X,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsx)(re,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u6BCF\u884C\u5F00\u5173\u5207\u6362\u542F\u7528\u72B6\u6001\uFF1B\u53F3\u4FA7\u4E0B\u62C9\u6846\u4ECE\u5DE6\u5230\u53F3\u4F9D\u6B21\u4E3A\u300C\u63A8\u7406\u5F3A\u5EA6\u300D\u548C\u300C\u4E0A\u4E0B\u6587\u4E0A\u9650\u300D\u3002\u6539\u5B8C\u70B9\u4E0B\u65B9\u4FDD\u5B58\u4E00\u6B21\u6027\u751F\u6548\u3002"}),(0,i.jsx)(P,{size:"sm",variant:"primary",disabled:!h,loading:d,onClick:()=>{E()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]})}function he({title:e,description:n,value:t,onCommit:r,min:a,max:o,step:s,busy:c}){let[l,d]=(0,y.useState)(String(t??""));return(0,y.useEffect)(()=>{d(String(t??""))},[t]),(0,i.jsx)(be,{title:e,sub:!0,description:n,busy:c,controlWidth:"compact",control:(0,i.jsx)(Le,{type:"number",value:l,min:a,max:o,step:s,onChange:u=>d(u.target.value),onBlur:()=>{let u=Number(l);if(!Number.isFinite(u)||u<(a??-1/0)||u>(o??1/0)){d(String(t??""));return}r(Math.round(u))},onKeyDown:u=>{u.key==="Enter"&&u.currentTarget.blur()}})})}function Te(e,n){return{...Oe[n]??{},...e.value[n]??{}}}function Eo({settings:e}){let n=qn({value:e.value.baseUrl??Oe.baseUrl,trim:!0,onCommit:p=>{e.setField("baseUrl",p)}}),t=qn({value:e.value.proxy?.url??"",trim:!0,onCommit:p=>{e.update({proxy:{url:p}})}}),r=Te(e,"generation"),a=Te(e,"images"),o=Te(e,"reasoning"),s=Te(e,"retry"),c=Te(e,"pacing"),l=Te(e,"timeouts"),d=Te(e,"catalog"),u=Te(e,"panel"),g=Te(e,"debug"),f=Te(e,"accounts"),v=Te(e,"login");return(0,i.jsxs)(ue,{gap:"0.9rem",children:[(0,i.jsxs)(_e,{title:"\u8D26\u53F7\u4E0E\u767B\u5F55",children:[(0,i.jsx)(be,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",sub:!0,description:"\u591A\u4E2A\u8D26\u53F7\u65F6\u6309\u54EA\u79CD\u987A\u5E8F\u6311\u53F7\u53D1\u8BF7\u6C42\u3002",control:(0,i.jsxs)(je,{value:f.autoSelect??"rule",onChange:p=>{e.setField("accounts",{...f,autoSelect:p.target.value})},children:[(0,i.jsx)("option",{value:"rule",children:"\u89C4\u5219\u4F18\u5148\uFF08\u53EF\u7528/\u4E34\u671F/\u79EF\u5206/\u51ED\u636E\uFF09"}),(0,i.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,i.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,i.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,i.jsx)(he,{title:"\u540E\u53F0\u6253\u5361\u5E76\u53D1\u6570",description:"\u793E\u533A\u6253\u5361\u5728\u540E\u53F0\u9694\u79BB\u73AF\u5883\u9759\u9ED8\u6267\u884C\uFF08\u4E0D\u6253\u5F00\u6216\u5207\u6362\u684C\u9762\u5BA2\u6237\u7AEF\uFF09\uFF0C\u8FD9\u91CC\u63A7\u5236\u540C\u65F6\u8DD1\u51E0\u4E2A\u8D26\u53F7\uFF081~4\uFF09",value:f.headlessConcurrency??2,min:1,max:4,onCommit:p=>{e.setField("accounts",{...f,headlessConcurrency:p})}}),(0,i.jsx)(be,{title:"\u81EA\u52A8\u5C1D\u8BD5\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230",sub:!0,description:"\u5B9A\u65F6\u68C0\u67E5\u672A\u9886\u79EF\u5206\u7684\u8D26\u53F7\uFF0C\u5728\u684C\u9762\u5BA2\u6237\u7AEF\u70B9\u300C\u9886\u53D6\u79EF\u5206\u300D\u5F39\u7A97\u5E76\u81EA\u52A8\u62D6\u6ED1\u5757\uFF08\u624B\u52A8\u6267\u884C\u8D70\u6279\u91CF\u6309\u94AE\uFF0C\u6B64\u5F00\u5173\u7BA1\u5B9A\u65F6\u8F6E\uFF09\u3002",control:(0,i.jsx)(ke,{checked:f.autoDailyCheckin!==!1,onChange:p=>{e.setField("accounts",{...f,autoDailyCheckin:p})}})}),(0,i.jsx)(he,{title:"\u4EE4\u724C\u5230\u671F\u524D\u5237\u65B0\uFF08\u5206\u949F\uFF09",description:"\u4EC5\u5BF9\u5E26 refresh_token\uFF08\u53EF\u6301\u4E45\u4FDD\u6D3B\uFF09\u7684\u8D26\u53F7\u751F\u6548\uFF1B\u4EC5 30 \u5929 IAM/\u626B\u7801\u4EE4\u724C\u5230\u671F\u4ECD\u9700\u91CD\u65B0\u767B\u5F55",value:f.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:p=>{e.setField("accounts",{...f,refreshBeforeExpiryMinutes:p})}}),(0,i.jsx)(he,{title:"\u4FDD\u6D3B\u95F4\u9694\uFF08\u5206\u949F\uFF09",description:"\u7EAF\u63A5\u53E3\u5237\u4EE4\u724C + \u8BBE\u5907\u5FC3\u8DF3 + \u9A8C\u6D3B\uFF0C\u7EDD\u4E0D\u6253\u5F00\u5BA2\u6237\u7AEF\u6216\u53D1\u6D88\u606F\uFF1B0 = \u5173\u95ED\u5468\u671F\u4EFB\u52A1",value:f.keepAliveMinutes,min:0,max:1440,onCommit:p=>{e.setField("accounts",{...f,keepAliveMinutes:p})}}),(0,i.jsx)(be,{title:"\u767B\u5F55\u540E\u81EA\u52A8\u9886\u684C\u9762\u7AEF\u79EF\u5206",sub:!0,description:"\u5B98\u65B9\u5E42\u7B49\u63A5\u53E3\uFF0C\u9996\u6B21\u767B\u5F55\u901A\u5E38 +3000\u3002",control:(0,i.jsx)(ke,{checked:f.grantDesktopPoints!==!1,onChange:p=>{e.setField("accounts",{...f,grantDesktopPoints:p})}})}),(0,i.jsx)(he,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",description:"\u672C\u673A\u56DE\u73AF\u7AEF\u53E3\uFF1B\u88AB\u5360\u7528\u65F6\u81EA\u52A8\u6362\u968F\u673A\u7AEF\u53E3",value:v.callbackPort,min:0,max:65535,onCommit:p=>{e.setField("login",{...v,callbackPort:p})}})]}),(0,i.jsxs)(_e,{title:"\u8FDE\u63A5",children:[(0,i.jsx)(be,{title:"\u5B98\u65B9\u7AD9\u70B9",sub:!0,description:"\u9ED8\u8BA4 https://xiaohuanxiong.com\uFF0C\u4E00\u822C\u4E0D\u7528\u6539",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,i.jsx)(Le,{...n.inputProps,spellCheck:!1})}),(0,i.jsx)(be,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"http:// \u6216 socks5://\uFF0C\u7559\u7A7A\u76F4\u8FDE",controlWidth:"wide",control:(0,i.jsx)(Le,{...t.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})})]}),(0,i.jsxs)(_e,{title:"\u751F\u6210\u53C2\u6570",children:[(0,i.jsx)(he,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",value:r.contextWindow,min:1e3,max:4e6,step:1e3,onCommit:p=>{e.setField("generation",{...r,contextWindow:p})}}),(0,i.jsx)(he,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",value:r.maxOutputTokens,min:0,max:1e6,step:512,onCommit:p=>{e.setField("generation",{...r,maxOutputTokens:p})}}),(0,i.jsx)(be,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,i.jsxs)(je,{value:r.defaultEffort??"",onChange:p=>{e.setField("generation",{...r,defaultEffort:p.target.value})},children:[(0,i.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,i.jsx)("option",{value:"low",children:"\u8F7B"}),(0,i.jsx)("option",{value:"medium",children:"\u4E2D"}),(0,i.jsx)("option",{value:"high",children:"\u9AD8"})]})}),(0,i.jsx)(be,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,i.jsx)(ke,{checked:o.enabled!==!1,onChange:p=>{e.setField("reasoning",{...o,enabled:p})}})})]}),(0,i.jsxs)(_e,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,i.jsx)(he,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:a.maxImages,min:0,max:32,onCommit:p=>{e.setField("images",{...a,maxImages:p})}}),(0,i.jsx)(he,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:a.maxPerImageBytes,min:1024,max:67108864,onCommit:p=>{e.setField("images",{...a,maxPerImageBytes:p})}}),(0,i.jsx)(he,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:a.maxTotalBytes,min:1024,max:268435456,onCommit:p=>{e.setField("images",{...a,maxTotalBytes:p})}})]}),(0,i.jsxs)(_e,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,i.jsx)(he,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:s.maxAttempts,min:0,max:8,onCommit:p=>{e.setField("retry",{...s,maxAttempts:p})}}),(0,i.jsx)(he,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:s.baseMs,min:0,max:6e4,onCommit:p=>{e.setField("retry",{...s,baseMs:p})}}),(0,i.jsx)(he,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED",value:c.minIntervalMs,min:0,max:6e5,onCommit:p=>{e.setField("pacing",{...c,minIntervalMs:p,enabled:p>0})}})]}),(0,i.jsxs)(_e,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,i.jsx)(he,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:l.headerMs,min:1e3,max:6e5,onCommit:p=>{e.setField("timeouts",{...l,headerMs:p})}}),(0,i.jsx)(he,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:l.idleMs,min:1e3,max:18e5,onCommit:p=>{e.setField("timeouts",{...l,idleMs:p})}}),(0,i.jsx)(he,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:l.totalMs,min:1e3,max:72e5,onCommit:p=>{e.setField("timeouts",{...l,totalMs:p})}}),(0,i.jsx)(he,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:d.ttlMs,min:0,max:864e5,onCommit:p=>{e.setField("catalog",{...d,ttlMs:p})}})]}),(0,i.jsxs)(_e,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,i.jsx)(be,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,control:(0,i.jsx)(ke,{checked:u.showQuotaPill!==!1,onChange:p=>{e.setField("panel",{...u,showQuotaPill:p})}})}),(0,i.jsx)(he,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:u.quotaRefreshMinutes,min:0,max:1440,onCommit:p=>{e.setField("panel",{...u,quotaRefreshMinutes:p})}}),(0,i.jsx)(he,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:u.lowPointsThreshold,min:0,max:1e6,onCommit:p=>{e.setField("panel",{...u,lowPointsThreshold:p})}}),(0,i.jsx)(be,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,control:(0,i.jsx)(ke,{checked:g.logRequests===!0,onChange:p=>{e.setField("debug",{...g,logRequests:p})}})})]})]})}function Io(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,[r,a]=(0,y.useState)(null),o=(0,y.useCallback)(async()=>{try{let I=await H("/config");I?.value&&typeof I.value=="object"&&a(I.value)}catch{}},[]);(0,y.useEffect)(()=>{o()},[o]);let s=(0,y.useMemo)(()=>({...Oe,...n?.state.value??{},...r??{},catalog:{...Oe.catalog,...n?.state.value?.catalog??{},...r?.catalog??{}}}),[n?.state.value,r]),c=At({source:s,revision:r?JSON.stringify(r.catalog??{}):n?.state.revision,onCommit:async I=>{try{let M=await H("/config",{method:"POST",body:{patch:I}});return M?.ok===!1?!1:(M?.value&&typeof M.value=="object"&&a(M.value),!0)}catch(M){if(n)return Gt(n,I);throw M}}}),{state:l,error:d,loading:u,reload:g}=Ki(),[f,v]=(0,y.useState)({}),[p,h]=(0,y.useState)(null),[T,S]=(0,y.useState)("accounts"),[C,E]=(0,y.useState)({}),[R,z]=(0,y.useState)(!1),b=(0,y.useCallback)((I,M,$)=>{v(_=>({..._,[I]:M,...$||{}}))},[]),x=(0,y.useCallback)(async()=>{z(!0);try{let I=await H("/checkin/overview?activityCode=2026-winter"),M={};for(let $ of I.accounts||[])M[$.id]=$;E(M)}catch{}finally{z(!1)}},[]);(0,y.useEffect)(()=>{l&&x()},[!!l,x]);let w=(0,y.useCallback)(async(I,M)=>{if(M==="__noop")return null;let $=M==="enable"||M==="disable"?"toggle":M;b(`${I.id}:${$}`,!0),h(null);try{if(M==="select")return await H("/pool",{method:"POST",body:{selectedId:I.id,enabled:!1}}),h({kind:"ok",text:`\u5DF2\u56FA\u5B9A\u4F7F\u7528\u300C${Ee(I)}\u300D`}),await g(),null;let _=await H(`/account/${encodeURIComponent(I.id)}`,{method:"POST",body:{action:M}});return h(M==="remove"?{kind:"ok",text:`\u5DF2\u5220\u9664\u8D26\u53F7 ${Ee(I)}`}:M==="test"?{kind:_.ok?"ok":"warn",text:`${Ee(I)} \u6D4B\u8BD5\uFF1A${_.probe?.outcome==="ok"?`\u53EF\u7528\uFF08${_.probe.latencyMs??0}ms\uFF09`:_.probe?.message||_.message||"\u672A\u901A\u8FC7"}`}:{kind:"ok",text:`${Ee(I)} \u64CD\u4F5C\u5B8C\u6210`}),await g({force:!0}),_}catch(_){return h({kind:"error",text:`${Ee(I)} \u64CD\u4F5C\u5931\u8D25\uFF1A${se(_)}`}),null}finally{b(`${I.id}:${$}`,!1)}},[g,b]),{task:D,watch:O,setTask:G}=Ui(async()=>{await g({force:!0}),await x()}),V=(0,y.useCallback)(async(I,M,$="checkin")=>{if(!Array.isArray(I)||I.length===0)return;let _=$==="test"?"__batchTest":"__batchCheckin";if(!f[_]){if($==="test"){b(_,!0),h(null);try{let k=[];for(let A of I){let Z=l?.accounts?.find(ce=>ce.id===A),K=await H(`/account/${encodeURIComponent(A)}`,{method:"POST",body:{action:"test"}});k.push(`${Z?Ee(Z):A}\uFF1A${K.probe?.outcome==="ok"?"\u53EF\u7528":K.probe?.message||"\u5931\u8D25"}`)}h({kind:"ok",text:k.join(`
    `)})}catch(k){h({kind:"error",text:`\u6D4B\u8BD5\u5931\u8D25\uFF1A${se(k)}`})}finally{b(_,!1)}return}b(_,!0,{__progressText:""}),h(null);try{let k=await H("/checkin/batch",{method:"POST",body:{accountIds:I,activityCode:"2026-winter",includeDaily:!1}});k.taskId?(G(k.task||null),O(k.taskId),h({kind:"info",text:`\u5DF2\u5728\u540E\u53F0\u542F\u52A8 ${I.length} \u4E2A\u8D26\u53F7\u7684\u793E\u533A\u6253\u5361\uFF08\u4E0D\u5207\u6362\u684C\u9762\u5BA2\u6237\u7AEF\uFF0C\u8FDB\u5EA6\u89C1\u4E0B\u65B9\u5217\u8868\uFF09`})):h({kind:"warn",text:k.message||"\u6CA1\u6709\u9700\u8981\u6253\u5361\u7684\u8D26\u53F7"})}catch(k){h({kind:"error",text:`\u542F\u52A8\u6253\u5361\u5931\u8D25\uFF1A${se(k)}`})}finally{b(_,!1,{__progressText:""})}}},[f,l,g,x,b,G,O]),Q=(0,y.useCallback)(async(I,M)=>{try{await H(`/account/${encodeURIComponent(I.id)}`,{method:"POST",body:{action:M?"in-pool":"out-pool"}}),await g()}catch($){h({kind:"error",text:`\u66F4\u65B0\u53C2\u4E0E\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${se($)}`})}},[g]),N=(0,y.useCallback)(async I=>{try{await H("/pool",{method:"POST",body:I}),await g()}catch(M){h({kind:"error",text:`\u5207\u6362\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${se(M)}`})}},[g]),B=(0,y.useCallback)(async()=>{b("__keepalive",!0);try{let I=await H("/keepalive/run",{method:"POST"});h({kind:I.failed>0?"warn":"ok",text:`\u4FDD\u6D3B\u5B8C\u6210\uFF1A\u6210\u529F ${I.ok}/${I.total}${I.failed>0?`\uFF0C\u5931\u8D25 ${I.failed}`:""}`}),await g()}catch(I){h({kind:"error",text:`\u4FDD\u6D3B\u5931\u8D25\uFF1A${se(I)}`})}finally{b("__keepalive",!1)}},[g,b]);return(0,i.jsxs)(qt,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u76F4\u8FDE\u5C0F\u6D63\u718A\u5B98\u65B9\u63A5\u53E3\uFF1B\u8D26\u53F7\u3001\u7B7E\u5230\u4E0E\u6253\u5361\u5747\u6309\u624B\u673A\u53F7/\u5907\u6CE8\u9010\u8D26\u53F7\u7BA1\u7406",readOnly:t,className:"rc-wrap",children:[(0,i.jsx)(ho,{}),p?(0,i.jsx)("div",{style:{marginBottom:"0.6rem"},children:(0,i.jsx)(ze,{kind:p.kind,title:(0,i.jsx)("span",{style:{whiteSpace:"pre-line"},children:p.text}),dismissible:!0,onDismiss:()=>h(null)})}):null,(0,i.jsx)(Ut,{value:T,onChange:S,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:l?.accounts?.length?`\u8D26\u53F7 (${l.accounts.length})`:"\u8D26\u53F7",content:(0,i.jsx)(ko,{settings:c,state:l,error:d,loading:u,reload:g,busyMap:f,onAccountAction:w,onBatchRun:V,onTogglePool:Q,onPool:N,onKeepAlive:B,notice:p,setNotice:h,setBusyMap:v,overviewMap:C,onRefreshOverview:x,overviewLoading:R,accountsBatchTask:D,setAccountsBatch:G})},{id:"checkin",label:"\u7B7E\u5230\u6253\u5361",content:(0,i.jsx)(So,{state:l,reload:g,settings:c,setNotice:h})},{id:"models",label:l?.models?.length?`\u6A21\u578B (${l.models.length})`:"\u6A21\u578B",content:(0,i.jsx)(To,{settings:c,state:l,reload:g,loading:u,setNotice:h})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,i.jsx)(Eo,{settings:c})}]})]})}function _o({state:e,loading:n,model:t,onRefresh:r}){let a=e?.accounts??[],o=e?.totals??{points:0,accounts:0,usable:0},s=a.length>0?o.points/a.length:0,c=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,l=(e?.models??[]).find(d=>d.id===t);return(0,i.jsxs)(Kt,{label:e?`${Ge(o.points)} \u5206`:"\u5C0F\u6D63\u718A",title:l?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${l.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:a.length===0?"default":s<c?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,i.jsx)(Vt,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:Ge(o.points),percent:null,subtitle:`${o.usable??0}/${o.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${Qt(e?.lastSyncAt)}`}),(0,i.jsx)(Ti,{}),a.length===0?(0,i.jsx)(re,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,a.slice(0,8).map(d=>(0,i.jsxs)(Ni,{description:`${d.phone?`${d.phone} \xB7 `:""}${Jt(d).label}`,onClick:()=>{(async()=>{try{await H("/pool",{method:"POST",body:{selectedId:d.id,enabled:!1}}),await r()}catch{}})()},children:[(d.remark?`${d.remark} \xB7 `:"")+(d.name||d.phone||d.uid),"\uFF1A",Ge(d.quota?.balance)]},d.id))]})}var Mo=()=>null;function Ro(e){let t=(typeof e.useProjection=="function"?e.useProjection:Mo)("modelSelection"),r=t?.next??t?.lastUsed??null,a=r?.provider==="raccoon",{state:o,loading:s,reload:c}=Ki({auto:a});return!a||o&&o.quotaPill===!1?null:(0,i.jsx)(_o,{model:r.model,state:o,loading:s,onRefresh:()=>{c({force:!0})}})}var Ao=nn,Po=["slots","locale"];function Oo(e){let n=[];try{n.push(Ht(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:nn,rowKey:`${nn}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},Io))}catch(t){console.error(`[${nn}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(Wt(e,{id:`${nn}-quota`,order:26},Ro))}catch(t){console.error(`[${nn}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${nn}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
