// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Wi=Object.create;var Sn=Object.defineProperty;var Yi=Object.getOwnPropertyDescriptor;var Qi=Object.getOwnPropertyNames;var Ji=Object.getPrototypeOf,Xi=Object.prototype.hasOwnProperty;var te=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Zi=(e,n)=>{for(var t in n)Sn(e,t,{get:n[t],enumerable:!0})},Zt=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of Qi(n))!Xi.call(e,a)&&a!==t&&Sn(e,a,{get:()=>n[a],enumerable:!(r=Yi(n,a))||r.enumerable});return e};var er=(e,n,t)=>(t=e!=null?Wi(Ji(e)):{},Zt(n||!e||!e.__esModule?Sn(t,"default",{value:e,enumerable:!0}):t,e)),ea=e=>Zt(Sn({},"__esModule",{value:!0}),e);var tr=te((Do,nr)=>{nr.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var De=te(We=>{var nt,na=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];We.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};We.getSymbolTotalCodewords=function(n){return na[n]};We.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n};We.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');nt=n};We.isKanjiModeEnabled=function(){return typeof nt<"u"};We.toSJIS=function(n){return nt(n)}});var Cn=te(Ce=>{Ce.L={bit:1};Ce.M={bit:0};Ce.Q={bit:3};Ce.H={bit:2};function ta(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return Ce.L;case"m":case"medium":return Ce.M;case"q":case"quartile":return Ce.Q;case"h":case"high":return Ce.H;default:throw new Error("Unknown EC Level: "+e)}}Ce.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4};Ce.from=function(n,t){if(Ce.isValid(n))return n;try{return ta(n)}catch{return t}}});var ar=te((Uo,ir)=>{function rr(){this.buffer=[],this.length=0}rr.prototype={get:function(e){let n=Math.floor(e/8);return(this.buffer[n]>>>7-e%8&1)===1},put:function(e,n){for(let t=0;t<n;t++)this.putBit((e>>>n-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){let n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),e&&(this.buffer[n]|=128>>>this.length%8),this.length++}};ir.exports=rr});var sr=te((Fo,or)=>{function cn(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}cn.prototype.set=function(e,n,t,r){let a=e*this.size+n;this.data[a]=t,r&&(this.reservedBit[a]=!0)};cn.prototype.get=function(e,n){return this.data[e*this.size+n]};cn.prototype.xor=function(e,n,t){this.data[e*this.size+n]^=t};cn.prototype.isReserved=function(e,n){return this.reservedBit[e*this.size+n]};or.exports=cn});var dr=te(Nn=>{var ra=De().getSymbolSize;Nn.getRowColCoords=function(n){if(n===1)return[];let t=Math.floor(n/7)+2,r=ra(n),a=r===145?26:Math.ceil((r-13)/(2*t-2))*2,o=[r-7];for(let s=1;s<t-1;s++)o[s]=o[s-1]-a;return o.push(6),o.reverse()};Nn.getPositions=function(n){let t=[],r=Nn.getRowColCoords(n),a=r.length;for(let o=0;o<a;o++)for(let s=0;s<a;s++)o===0&&s===0||o===0&&s===a-1||o===a-1&&s===0||t.push([r[o],r[s]]);return t}});var ur=te(cr=>{var ia=De().getSymbolSize,lr=7;cr.getPositions=function(n){let t=ia(n);return[[0,0],[t-lr,0],[0,t-lr]]}});var pr=te(ie=>{ie.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var Ye={N1:3,N2:3,N3:40,N4:10};ie.isValid=function(n){return n!=null&&n!==""&&!isNaN(n)&&n>=0&&n<=7};ie.from=function(n){return ie.isValid(n)?parseInt(n,10):void 0};ie.getPenaltyN1=function(n){let t=n.size,r=0,a=0,o=0,s=null,l=null;for(let d=0;d<t;d++){a=o=0,s=l=null;for(let c=0;c<t;c++){let u=n.get(d,c);u===s?a++:(a>=5&&(r+=Ye.N1+(a-5)),s=u,a=1),u=n.get(c,d),u===l?o++:(o>=5&&(r+=Ye.N1+(o-5)),l=u,o=1)}a>=5&&(r+=Ye.N1+(a-5)),o>=5&&(r+=Ye.N1+(o-5))}return r};ie.getPenaltyN2=function(n){let t=n.size,r=0;for(let a=0;a<t-1;a++)for(let o=0;o<t-1;o++){let s=n.get(a,o)+n.get(a,o+1)+n.get(a+1,o)+n.get(a+1,o+1);(s===4||s===0)&&r++}return r*Ye.N2};ie.getPenaltyN3=function(n){let t=n.size,r=0,a=0,o=0;for(let s=0;s<t;s++){a=o=0;for(let l=0;l<t;l++)a=a<<1&2047|n.get(s,l),l>=10&&(a===1488||a===93)&&r++,o=o<<1&2047|n.get(l,s),l>=10&&(o===1488||o===93)&&r++}return r*Ye.N3};ie.getPenaltyN4=function(n){let t=0,r=n.data.length;for(let o=0;o<r;o++)t+=n.data[o];return Math.abs(Math.ceil(t*100/r/5)-10)*Ye.N4};function aa(e,n,t){switch(e){case ie.Patterns.PATTERN000:return(n+t)%2===0;case ie.Patterns.PATTERN001:return n%2===0;case ie.Patterns.PATTERN010:return t%3===0;case ie.Patterns.PATTERN011:return(n+t)%3===0;case ie.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(t/3))%2===0;case ie.Patterns.PATTERN101:return n*t%2+n*t%3===0;case ie.Patterns.PATTERN110:return(n*t%2+n*t%3)%2===0;case ie.Patterns.PATTERN111:return(n*t%3+(n+t)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}ie.applyMask=function(n,t){let r=t.size;for(let a=0;a<r;a++)for(let o=0;o<r;o++)t.isReserved(o,a)||t.xor(o,a,aa(n,o,a))};ie.getBestMask=function(n,t){let r=Object.keys(ie.Patterns).length,a=0,o=1/0;for(let s=0;s<r;s++){t(s),ie.applyMask(s,n);let l=ie.getPenaltyN1(n)+ie.getPenaltyN2(n)+ie.getPenaltyN3(n)+ie.getPenaltyN4(n);ie.applyMask(s,n),l<o&&(o=l,a=s)}return a}});var rt=te(tt=>{var $e=Cn(),Tn=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],En=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];tt.getBlocksCount=function(n,t){switch(t){case $e.L:return Tn[(n-1)*4+0];case $e.M:return Tn[(n-1)*4+1];case $e.Q:return Tn[(n-1)*4+2];case $e.H:return Tn[(n-1)*4+3];default:return}};tt.getTotalCodewordsCount=function(n,t){switch(t){case $e.L:return En[(n-1)*4+0];case $e.M:return En[(n-1)*4+1];case $e.Q:return En[(n-1)*4+2];case $e.H:return En[(n-1)*4+3];default:return}}});var fr=te(_n=>{var un=new Uint8Array(512),In=new Uint8Array(256);(function(){let n=1;for(let t=0;t<255;t++)un[t]=n,In[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)un[t]=un[t-255]})();_n.log=function(n){if(n<1)throw new Error("log("+n+")");return In[n]};_n.exp=function(n){return un[n]};_n.mul=function(n,t){return n===0||t===0?0:un[In[n]+In[t]]}});var mr=te(pn=>{var it=fr();pn.mul=function(n,t){let r=new Uint8Array(n.length+t.length-1);for(let a=0;a<n.length;a++)for(let o=0;o<t.length;o++)r[a+o]^=it.mul(n[a],t[o]);return r};pn.mod=function(n,t){let r=new Uint8Array(n);for(;r.length-t.length>=0;){let a=r[0];for(let s=0;s<t.length;s++)r[s]^=it.mul(t[s],a);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r};pn.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let r=0;r<n;r++)t=pn.mul(t,new Uint8Array([1,it.exp(r)]));return t}});var vr=te((Yo,hr)=>{var gr=mr();function at(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}at.prototype.initialize=function(n){this.degree=n,this.genPoly=gr.generateECPolynomial(this.degree)};at.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(n.length+this.degree);t.set(n);let r=gr.mod(t,this.genPoly),a=this.degree-r.length;if(a>0){let o=new Uint8Array(this.degree);return o.set(r,a),o}return r};hr.exports=at});var ot=te(br=>{br.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40}});var st=te(Be=>{var xr="[0-9]+",oa="[A-Z $%*+\\-./:]+",fn="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";fn=fn.replace(/u/g,"\\u");var sa="(?:(?![A-Z0-9 $%*+\\-./:]|"+fn+`)(?:.|[\r
    ]))+`;Be.KANJI=new RegExp(fn,"g");Be.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Be.BYTE=new RegExp(sa,"g");Be.NUMERIC=new RegExp(xr,"g");Be.ALPHANUMERIC=new RegExp(oa,"g");var da=new RegExp("^"+fn+"$"),la=new RegExp("^"+xr+"$"),ca=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Be.testKanji=function(n){return da.test(n)};Be.testNumeric=function(n){return la.test(n)};Be.testAlphanumeric=function(n){return ca.test(n)}});var qe=te(pe=>{var ua=ot(),dt=st();pe.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};pe.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};pe.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};pe.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};pe.MIXED={bit:-1};pe.getCharCountIndicator=function(n,t){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!ua.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?n.ccBits[0]:t<27?n.ccBits[1]:n.ccBits[2]};pe.getBestModeForData=function(n){return dt.testNumeric(n)?pe.NUMERIC:dt.testAlphanumeric(n)?pe.ALPHANUMERIC:dt.testKanji(n)?pe.KANJI:pe.BYTE};pe.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")};pe.isValid=function(n){return n&&n.bit&&n.ccBits};function pa(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return pe.NUMERIC;case"alphanumeric":return pe.ALPHANUMERIC;case"kanji":return pe.KANJI;case"byte":return pe.BYTE;default:throw new Error("Unknown mode: "+e)}}pe.from=function(n,t){if(pe.isValid(n))return n;try{return pa(n)}catch{return t}}});var Cr=te(Qe=>{var Mn=De(),fa=rt(),wr=Cn(),Ue=qe(),lt=ot(),kr=7973,yr=Mn.getBCHDigit(kr);function ma(e,n,t){for(let r=1;r<=40;r++)if(n<=Qe.getCapacity(r,t,e))return r}function Sr(e,n){return Ue.getCharCountIndicator(e,n)+4}function ga(e,n){let t=0;return e.forEach(function(r){let a=Sr(r.mode,n);t+=a+r.getBitsLength()}),t}function ha(e,n){for(let t=1;t<=40;t++)if(ga(e,t)<=Qe.getCapacity(t,n,Ue.MIXED))return t}Qe.from=function(n,t){return lt.isValid(n)?parseInt(n,10):t};Qe.getCapacity=function(n,t,r){if(!lt.isValid(n))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=Ue.BYTE);let a=Mn.getSymbolTotalCodewords(n),o=fa.getTotalCodewordsCount(n,t),s=(a-o)*8;if(r===Ue.MIXED)return s;let l=s-Sr(r,n);switch(r){case Ue.NUMERIC:return Math.floor(l/10*3);case Ue.ALPHANUMERIC:return Math.floor(l/11*2);case Ue.KANJI:return Math.floor(l/13);case Ue.BYTE:default:return Math.floor(l/8)}};Qe.getBestVersionForData=function(n,t){let r,a=wr.from(t,wr.M);if(Array.isArray(n)){if(n.length>1)return ha(n,a);if(n.length===0)return 1;r=n[0]}else r=n;return ma(r.mode,r.getLength(),a)};Qe.getEncodedBits=function(n){if(!lt.isValid(n)||n<7)throw new Error("Invalid QR Code version");let t=n<<12;for(;Mn.getBCHDigit(t)-yr>=0;)t^=kr<<Mn.getBCHDigit(t)-yr;return n<<12|t}});var Ir=te(Er=>{var ct=De(),Tr=1335,va=21522,Nr=ct.getBCHDigit(Tr);Er.getEncodedBits=function(n,t){let r=n.bit<<3|t,a=r<<10;for(;ct.getBCHDigit(a)-Nr>=0;)a^=Tr<<ct.getBCHDigit(a)-Nr;return(r<<10|a)^va}});var Mr=te((ns,_r)=>{var ba=qe();function tn(e){this.mode=ba.NUMERIC,this.data=e.toString()}tn.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};tn.prototype.getLength=function(){return this.data.length};tn.prototype.getBitsLength=function(){return tn.getBitsLength(this.data.length)};tn.prototype.write=function(n){let t,r,a;for(t=0;t+3<=this.data.length;t+=3)r=this.data.substr(t,3),a=parseInt(r,10),n.put(a,10);let o=this.data.length-t;o>0&&(r=this.data.substr(t),a=parseInt(r,10),n.put(a,o*3+1))};_r.exports=tn});var Ar=te((ts,Rr)=>{var xa=qe(),ut=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function rn(e){this.mode=xa.ALPHANUMERIC,this.data=e}rn.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};rn.prototype.getLength=function(){return this.data.length};rn.prototype.getBitsLength=function(){return rn.getBitsLength(this.data.length)};rn.prototype.write=function(n){let t;for(t=0;t+2<=this.data.length;t+=2){let r=ut.indexOf(this.data[t])*45;r+=ut.indexOf(this.data[t+1]),n.put(r,11)}this.data.length%2&&n.put(ut.indexOf(this.data[t]),6)};Rr.exports=rn});var Or=te((rs,Pr)=>{var wa=qe();function an(e){this.mode=wa.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}an.getBitsLength=function(n){return n*8};an.prototype.getLength=function(){return this.data.length};an.prototype.getBitsLength=function(){return an.getBitsLength(this.data.length)};an.prototype.write=function(e){for(let n=0,t=this.data.length;n<t;n++)e.put(this.data[n],8)};Pr.exports=an});var zr=te((is,Br)=>{var ya=qe(),ka=De();function on(e){this.mode=ya.KANJI,this.data=e}on.getBitsLength=function(n){return n*13};on.prototype.getLength=function(){return this.data.length};on.prototype.getBitsLength=function(){return on.getBitsLength(this.data.length)};on.prototype.write=function(e){let n;for(n=0;n<this.data.length;n++){let t=ka.toSJIS(this.data[n]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
    Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),e.put(t,13)}};Br.exports=on});var Lr=te((as,pt)=>{"use strict";var mn={single_source_shortest_paths:function(e,n,t){var r={},a={};a[n]=0;var o=mn.PriorityQueue.make();o.push(n,0);for(var s,l,d,c,u,g,f,b,p;!o.empty();){s=o.pop(),l=s.value,c=s.cost,u=e[l]||{};for(d in u)u.hasOwnProperty(d)&&(g=u[d],f=c+g,b=a[d],p=typeof a[d]>"u",(p||b>f)&&(a[d]=f,o.push(d,f),r[d]=l))}if(typeof t<"u"&&typeof a[t]>"u"){var v=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(v)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var t=[],r=n,a;r;)t.push(r),a=e[r],r=e[r];return t.reverse(),t},find_path:function(e,n,t){var r=mn.single_source_shortest_paths(e,n,t);return mn.extract_shortest_path_from_predecessor_list(r,t)},PriorityQueue:{make:function(e){var n=mn.PriorityQueue,t={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(t[r]=n[r]);return t.queue=[],t.sorter=e.sorter||n.default_sorter,t},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var t={value:e,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof pt<"u"&&(pt.exports=mn)});var Kr=te(sn=>{var ee=qe(),qr=Mr(),Ur=Ar(),Fr=Or(),jr=zr(),gn=st(),Rn=De(),Sa=Lr();function Dr(e){return unescape(encodeURIComponent(e)).length}function hn(e,n,t){let r=[],a;for(;(a=e.exec(t))!==null;)r.push({data:a[0],index:a.index,mode:n,length:a[0].length});return r}function Vr(e){let n=hn(gn.NUMERIC,ee.NUMERIC,e),t=hn(gn.ALPHANUMERIC,ee.ALPHANUMERIC,e),r,a;return Rn.isKanjiModeEnabled()?(r=hn(gn.BYTE,ee.BYTE,e),a=hn(gn.KANJI,ee.KANJI,e)):(r=hn(gn.BYTE_KANJI,ee.BYTE,e),a=[]),n.concat(t,r,a).sort(function(s,l){return s.index-l.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function ft(e,n){switch(n){case ee.NUMERIC:return qr.getBitsLength(e);case ee.ALPHANUMERIC:return Ur.getBitsLength(e);case ee.KANJI:return jr.getBitsLength(e);case ee.BYTE:return Fr.getBitsLength(e)}}function Ca(e){return e.reduce(function(n,t){let r=n.length-1>=0?n[n.length-1]:null;return r&&r.mode===t.mode?(n[n.length-1].data+=t.data,n):(n.push(t),n)},[])}function Na(e){let n=[];for(let t=0;t<e.length;t++){let r=e[t];switch(r.mode){case ee.NUMERIC:n.push([r,{data:r.data,mode:ee.ALPHANUMERIC,length:r.length},{data:r.data,mode:ee.BYTE,length:r.length}]);break;case ee.ALPHANUMERIC:n.push([r,{data:r.data,mode:ee.BYTE,length:r.length}]);break;case ee.KANJI:n.push([r,{data:r.data,mode:ee.BYTE,length:Dr(r.data)}]);break;case ee.BYTE:n.push([{data:r.data,mode:ee.BYTE,length:Dr(r.data)}])}}return n}function Ta(e,n){let t={},r={start:{}},a=["start"];for(let o=0;o<e.length;o++){let s=e[o],l=[];for(let d=0;d<s.length;d++){let c=s[d],u=""+o+d;l.push(u),t[u]={node:c,lastCount:0},r[u]={};for(let g=0;g<a.length;g++){let f=a[g];t[f]&&t[f].node.mode===c.mode?(r[f][u]=ft(t[f].lastCount+c.length,c.mode)-ft(t[f].lastCount,c.mode),t[f].lastCount+=c.length):(t[f]&&(t[f].lastCount=c.length),r[f][u]=ft(c.length,c.mode)+4+ee.getCharCountIndicator(c.mode,n))}}a=l}for(let o=0;o<a.length;o++)r[a[o]].end=0;return{map:r,table:t}}function $r(e,n){let t,r=ee.getBestModeForData(e);if(t=ee.from(n,r),t!==ee.BYTE&&t.bit<r.bit)throw new Error('"'+e+'" cannot be encoded with mode '+ee.toString(t)+`.
     Suggested mode is: `+ee.toString(r));switch(t===ee.KANJI&&!Rn.isKanjiModeEnabled()&&(t=ee.BYTE),t){case ee.NUMERIC:return new qr(e);case ee.ALPHANUMERIC:return new Ur(e);case ee.KANJI:return new jr(e);case ee.BYTE:return new Fr(e)}}sn.fromArray=function(n){return n.reduce(function(t,r){return typeof r=="string"?t.push($r(r,null)):r.data&&t.push($r(r.data,r.mode)),t},[])};sn.fromString=function(n,t){let r=Vr(n,Rn.isKanjiModeEnabled()),a=Na(r),o=Ta(a,t),s=Sa.find_path(o.map,"start","end"),l=[];for(let d=1;d<s.length-1;d++)l.push(o.table[s[d]].node);return sn.fromArray(Ca(l))};sn.rawSplit=function(n){return sn.fromArray(Vr(n,Rn.isKanjiModeEnabled()))}});var Hr=te(Gr=>{var Pn=De(),mt=Cn(),Ea=ar(),Ia=sr(),_a=dr(),Ma=ur(),vt=pr(),bt=rt(),Ra=vr(),An=Cr(),Aa=Ir(),Pa=qe(),gt=Kr();function Oa(e,n){let t=e.size,r=Ma.getPositions(n);for(let a=0;a<r.length;a++){let o=r[a][0],s=r[a][1];for(let l=-1;l<=7;l++)if(!(o+l<=-1||t<=o+l))for(let d=-1;d<=7;d++)s+d<=-1||t<=s+d||(l>=0&&l<=6&&(d===0||d===6)||d>=0&&d<=6&&(l===0||l===6)||l>=2&&l<=4&&d>=2&&d<=4?e.set(o+l,s+d,!0,!0):e.set(o+l,s+d,!1,!0))}}function Ba(e){let n=e.size;for(let t=8;t<n-8;t++){let r=t%2===0;e.set(t,6,r,!0),e.set(6,t,r,!0)}}function za(e,n){let t=_a.getPositions(n);for(let r=0;r<t.length;r++){let a=t[r][0],o=t[r][1];for(let s=-2;s<=2;s++)for(let l=-2;l<=2;l++)s===-2||s===2||l===-2||l===2||s===0&&l===0?e.set(a+s,o+l,!0,!0):e.set(a+s,o+l,!1,!0)}}function La(e,n){let t=e.size,r=An.getEncodedBits(n),a,o,s;for(let l=0;l<18;l++)a=Math.floor(l/3),o=l%3+t-8-3,s=(r>>l&1)===1,e.set(a,o,s,!0),e.set(o,a,s,!0)}function ht(e,n,t){let r=e.size,a=Aa.getEncodedBits(n,t),o,s;for(o=0;o<15;o++)s=(a>>o&1)===1,o<6?e.set(o,8,s,!0):o<8?e.set(o+1,8,s,!0):e.set(r-15+o,8,s,!0),o<8?e.set(8,r-o-1,s,!0):o<9?e.set(8,15-o-1+1,s,!0):e.set(8,15-o-1,s,!0);e.set(r-8,8,1,!0)}function Da(e,n){let t=e.size,r=-1,a=t-1,o=7,s=0;for(let l=t-1;l>0;l-=2)for(l===6&&l--;;){for(let d=0;d<2;d++)if(!e.isReserved(a,l-d)){let c=!1;s<n.length&&(c=(n[s]>>>o&1)===1),e.set(a,l-d,c),o--,o===-1&&(s++,o=7)}if(a+=r,a<0||t<=a){a-=r,r=-r;break}}}function $a(e,n,t){let r=new Ea;t.forEach(function(d){r.put(d.mode.bit,4),r.put(d.getLength(),Pa.getCharCountIndicator(d.mode,e)),d.write(r)});let a=Pn.getSymbolTotalCodewords(e),o=bt.getTotalCodewordsCount(e,n),s=(a-o)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let l=(s-r.getLengthInBits())/8;for(let d=0;d<l;d++)r.put(d%2?17:236,8);return qa(r,e,n)}function qa(e,n,t){let r=Pn.getSymbolTotalCodewords(n),a=bt.getTotalCodewordsCount(n,t),o=r-a,s=bt.getBlocksCount(n,t),l=r%s,d=s-l,c=Math.floor(r/s),u=Math.floor(o/s),g=u+1,f=c-u,b=new Ra(f),p=0,v=new Array(s),E=new Array(s),S=0,h=new Uint8Array(e.buffer);for(let w=0;w<s;w++){let y=w<d?u:g;v[w]=h.slice(p,p+y),E[w]=b.encode(v[w]),p+=y,S=Math.max(S,y)}let C=new Uint8Array(r),I=0,O,x;for(O=0;O<S;O++)for(x=0;x<s;x++)O<v[x].length&&(C[I++]=v[x][O]);for(O=0;O<f;O++)for(x=0;x<s;x++)C[I++]=E[x][O];return C}function Ua(e,n,t,r){let a;if(Array.isArray(e))a=gt.fromArray(e);else if(typeof e=="string"){let c=n;if(!c){let u=gt.rawSplit(e);c=An.getBestVersionForData(u,t)}a=gt.fromString(e,c||40)}else throw new Error("Invalid data");let o=An.getBestVersionForData(a,t);if(!o)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=o;else if(n<o)throw new Error(`
    The chosen QR Code version cannot contain this amount of data.
    Minimum version required to store current data is: `+o+`.
    `);let s=$a(n,t,a),l=Pn.getSymbolSize(n),d=new Ia(l);return Oa(d,n),Ba(d),za(d,n),ht(d,t,0),n>=7&&La(d,n),Da(d,s),isNaN(r)&&(r=vt.getBestMask(d,ht.bind(null,d,t))),vt.applyMask(r,d),ht(d,t,r),{modules:d,version:n,errorCorrectionLevel:t,maskPattern:r,segments:a}}Gr.create=function(n,t){if(typeof n>"u"||n==="")throw new Error("No input text");let r=mt.M,a,o;return typeof t<"u"&&(r=mt.from(t.errorCorrectionLevel,mt.M),a=An.from(t.version),o=vt.from(t.maskPattern),t.toSJISFunc&&Pn.setToSJISFunction(t.toSJISFunc)),Ua(n,a,r,o)}});var xt=te(Je=>{function Wr(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");let t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}Je.getOptions=function(n){n||(n={}),n.color||(n.color={});let t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,a=n.scale||4;return{width:r,scale:r?4:a,margin:t,color:{dark:Wr(n.color.dark||"#000000ff"),light:Wr(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}};Je.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale};Je.getImageWidth=function(n,t){let r=Je.getScale(n,t);return Math.floor((n+t.margin*2)*r)};Je.qrToImageData=function(n,t,r){let a=t.modules.size,o=t.modules.data,s=Je.getScale(a,r),l=Math.floor((a+r.margin*2)*s),d=r.margin*s,c=[r.color.light,r.color.dark];for(let u=0;u<l;u++)for(let g=0;g<l;g++){let f=(u*l+g)*4,b=r.color.light;if(u>=d&&g>=d&&u<l-d&&g<l-d){let p=Math.floor((u-d)/s),v=Math.floor((g-d)/s);b=c[o[p*a+v]?1:0]}n[f++]=b.r,n[f++]=b.g,n[f++]=b.b,n[f]=b.a}}});var Yr=te(On=>{var wt=xt();function Fa(e,n,t){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=t,n.width=t,n.style.height=t+"px",n.style.width=t+"px"}function ja(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}On.render=function(n,t,r){let a=r,o=t;typeof a>"u"&&(!t||!t.getContext)&&(a=t,t=void 0),t||(o=ja()),a=wt.getOptions(a);let s=wt.getImageWidth(n.modules.size,a),l=o.getContext("2d"),d=l.createImageData(s,s);return wt.qrToImageData(d.data,n,a),Fa(l,o,s),l.putImageData(d,0,0),o};On.renderToDataURL=function(n,t,r){let a=r;typeof a>"u"&&(!t||!t.getContext)&&(a=t,t=void 0),a||(a={});let o=On.render(n,t,a),s=a.type||"image/png",l=a.rendererOpts||{};return o.toDataURL(s,l.quality)}});var Xr=te(Jr=>{var Va=xt();function Qr(e,n){let t=e.a/255,r=n+'="'+e.hex+'"';return t<1?r+" "+n+'-opacity="'+t.toFixed(2).slice(1)+'"':r}function yt(e,n,t){let r=e+n;return typeof t<"u"&&(r+=" "+t),r}function Ka(e,n,t){let r="",a=0,o=!1,s=0;for(let l=0;l<e.length;l++){let d=Math.floor(l%n),c=Math.floor(l/n);!d&&!o&&(o=!0),e[l]?(s++,l>0&&d>0&&e[l-1]||(r+=o?yt("M",d+t,.5+c+t):yt("m",a,0),a=0,o=!1),d+1<n&&e[l+1]||(r+=yt("h",s),s=0)):a++}return r}Jr.render=function(n,t,r){let a=Va.getOptions(t),o=n.modules.size,s=n.modules.data,l=o+a.margin*2,d=a.color.light.a?"<path "+Qr(a.color.light,"fill")+' d="M0 0h'+l+"v"+l+'H0z"/>':"",c="<path "+Qr(a.color.dark,"stroke")+' d="'+Ka(s,o,a.margin)+'"/>',u='viewBox="0 0 '+l+" "+l+'"',f='<svg xmlns="http://www.w3.org/2000/svg" '+(a.width?'width="'+a.width+'" height="'+a.width+'" ':"")+u+' shape-rendering="crispEdges">'+d+c+`</svg>
    `;return typeof r=="function"&&r(null,f),f}});var ei=te(vn=>{var Ga=tr(),kt=Hr(),Zr=Yr(),Ha=Xr();function St(e,n,t,r,a){let o=[].slice.call(arguments,1),s=o.length,l=typeof o[s-1]=="function";if(!l&&!Ga())throw new Error("Callback required as last argument");if(l){if(s<2)throw new Error("Too few arguments provided");s===2?(a=t,t=n,n=r=void 0):s===3&&(n.getContext&&typeof a>"u"?(a=r,r=void 0):(a=r,r=t,t=n,n=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(t=n,n=r=void 0):s===2&&!n.getContext&&(r=t,t=n,n=void 0),new Promise(function(d,c){try{let u=kt.create(t,r);d(e(u,n,r))}catch(u){c(u)}})}try{let d=kt.create(t,r);a(null,e(d,n,r))}catch(d){a(d)}}vn.create=kt.create;vn.toCanvas=St.bind(null,Zr.render);vn.toDataURL=St.bind(null,Zr.renderToDataURL);vn.toString=St.bind(null,function(e,n,t){return Ha.render(e,t)})});var zo={};Zi(zo,{apply:()=>Bo,inject:()=>Oo,name:()=>Po,resolveRequestUrl:()=>Ui});module.exports=ea(zo);var k=require("react"),qi=er(ei(),1);var Bn={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},ni={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function zn(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?ni:Bn}function Ln(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Dn=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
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
    `;var bn="2026-12-26.1";var ti={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},ri={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var ii="data-dpui-style",Ct="data-dpui-rev",Nt=Symbol.for("dsh-provider-ui.style-refcount.v2"),Tt=globalThis;function Wa(){return Tt[Nt]||(Tt[Nt]={counts:new WeakMap}),Tt[Nt].counts}function Ya(e,n){return e.localeCompare(n,"en",{numeric:!0})}function $n(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Wa(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${ii}="${"v2"}"]`,a=e.head.querySelector(r);if(!a)a=e.createElement("style"),a.setAttribute(ii,"v2"),a.setAttribute(Ct,bn),a.textContent=Dn,e.head.appendChild(a);else{let s=a.getAttribute(Ct)??"";Ya(bn,s)>0&&(a.setAttribute(Ct,bn),a.textContent=Dn)}let o=!1;return()=>{if(o)return;o=!0;let s=n.get(e)??0;s<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,s-1)}}function Qa(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function Ja(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function ai(e,n){if(Ja(e))return 0;let t=ti[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let a=r.getComputedStyle(e).getPropertyValue(ri[n]);return Qa(a)??t}catch{return t}}var si=require("react"),oi="data-dpui-gutter",Et=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),It=globalThis;function Xa(){return It[Et]||(It[Et]=new WeakMap),It[Et]}function Za(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function di(e,n=!0){(0,si.useEffect)(()=>{if(!n)return;let t=Za(e.current);if(!t)return;let r=Xa(),a=r.get(t)??0;return r.set(t,a+1),a===0&&t.setAttribute(oi,"stable"),()=>{let o=r.get(t)??0;o<=1?(r.delete(t),t.removeAttribute(oi)):r.set(t,o-1)}},[n,e])}var li="data-dpui-page-zoom";function ci(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function wn(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(li)??e.documentElement?.getAttribute(li);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?ci(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let a=e.documentElement?ci(t.getComputedStyle(e.documentElement).zoom):null;if(a!==null&&a!==1)return a}return 1}function fi(e,n=wn()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function _t(e,n=wn()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function mi(e=typeof window>"u"?void 0:window,n=wn(e?.document)){return _t({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function Xe(e,n){return Number.isFinite(e)?e:n}function gi(e,n,t,r={}){let a=Math.max(0,Xe(r.margin??12,12)),o=Math.max(0,Xe(r.gap??8,8)),s=r.side??"above",l=r.align??"end",d=Math.max(0,Xe(n.width,0)),c=Math.max(0,Xe(n.height,0)),u=Math.max(0,Xe(t.width,0)),g=Math.max(0,Xe(t.height,0)),f={above:Math.max(0,e.top-o-a),below:Math.max(0,g-e.bottom-o-a),left:Math.max(0,e.left-o-a),right:Math.max(0,u-e.right-o-a)},b={above:"below",below:"above",left:"right",right:"left"},p=s==="left"||s==="right"?d:c,v=b[s],E=f[s]>=p||f[s]>=f[v]?s:v,S=Math.max(0,Xe(r.minHeight??120,120)),h=E==="above"||E==="below"?f[E]:Math.max(0,g-a*2),C=Math.min(r.maxHeight??520,Math.max(S,h)),I=Math.max(0,Math.min(C,Math.max(S,g-a*2))),O=Math.min(c,I),x=l==="end"?e.right-d:e.left,w=l==="end"?"right":"left",y=x,D=e.bottom+o,B=`${w} top`;E==="above"?(y=x,D=e.top-O-o,B=`${w} bottom`):E==="below"?(y=x,D=e.bottom+o,B=`${w} top`):E==="left"?(y=e.left-d-o,D=e.bottom-O,B="right bottom"):(y=e.right+o,D=e.bottom-O,B="left bottom");let H=Math.max(a,u-d-a),G=Math.max(a,g-O-a);return y=Math.min(Math.max(a,y),H),D=Math.min(Math.max(a,D),G),{left:y,top:D,maxHeight:I,side:E,transformOrigin:B}}var ui=Symbol.for("dsh-provider-ui.overlay-registry.v2"),pi=globalThis;function Mt(){let e=pi[ui];if(e)return e;let n={popovers:new Map,modals:[]};return pi[ui]=n,n}function hi(e,n){let t=Mt();for(let[a,o]of Array.from(t.popovers.entries()))a!==e&&o.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}function vi(e,n){let t=Mt();t.modals=t.modals.filter(a=>a.id!==e),t.modals.push({id:e,close:n});let r=!1;return()=>{if(r)return;r=!0;let a=t.modals.findIndex(o=>o.id===e&&o.close===n);a>=0&&t.modals.splice(a,1)}}function Rt(e){let n=Mt().modals;return n.length>0&&n[n.length-1]?.id===e}var ce=require("react");function qn({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[a,o]=(0,ce.useState)(e),[s,l]=(0,ce.useState)(!1),d=(0,ce.useRef)(!1),c=(0,ce.useRef)(!1),u=(0,ce.useRef)(e),g=(0,ce.useRef)(e),f=(0,ce.useRef)(null),b=(0,ce.useCallback)(()=>{f.current!==null&&(clearTimeout(f.current),f.current=null)},[]);(0,ce.useEffect)(()=>b,[b]),(0,ce.useEffect)(()=>{!d.current&&!c.current&&(g.current=e,u.current=e,o(e))},[e]);let p=(0,ce.useCallback)(w=>{b(),c.current=!1;let y=r?w.trim():w;g.current=y,u.current=y,y!==w&&o(y),y!==e&&n(y)},[b,n,r,e]),v=(0,ce.useCallback)(w=>{t<=0||(b(),f.current=setTimeout(()=>{f.current=null,d.current||p(w)},t))},[b,t,p]),E=(0,ce.useCallback)(()=>{d.current||p(g.current)},[p]),S=(0,ce.useCallback)(()=>{b(),c.current=!1;let w=u.current;g.current=w,o(w)},[b]),h=(0,ce.useCallback)(w=>{let y=w.target.value;c.current||(u.current=e,c.current=!0),g.current=y,o(y),d.current||v(y)},[v,e]),C=(0,ce.useCallback)(()=>{d.current=!0,l(!0),b()},[b]),I=(0,ce.useCallback)(w=>{d.current=!1,l(!1);let y=w.currentTarget.value;g.current=y,o(y),v(y)},[v]),O=(0,ce.useCallback)(()=>{!d.current&&c.current&&p(g.current)},[p]),x=(0,ce.useCallback)(w=>{d.current||w.nativeEvent.isComposing||(w.key==="Escape"?(w.preventDefault(),S()):w.key==="Enter"&&w.currentTarget.tagName==="INPUT"&&p(g.current))},[p,S]);return{value:a,dirty:a!==e,composing:s,commitNow:E,revert:S,inputProps:{value:a,onChange:h,onCompositionStart:C,onCompositionEnd:I,onBlur:O,onKeyDown:x}}}var X=require("react");function eo(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function bi(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function At(e,n){if(n.size===0)return e;let t={...e};for(let[r,a]of n)t[r]=a.value;return t}function no(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let a of r.keys)t.add(a);return t}function Pt({source:e,revision:n,onCommit:t,isFieldEqual:r=eo,rejectedMessage:a="Settings update was rejected"}){let o=(0,X.useRef)(e),s=(0,X.useRef)(n),l=(0,X.useRef)(t),d=(0,X.useRef)(r),c=(0,X.useRef)(a),u=(0,X.useRef)(!0),g=(0,X.useRef)(0),f=(0,X.useRef)(!1),b=(0,X.useRef)(null),p=(0,X.useRef)([]),v=(0,X.useRef)(new Map),E=(0,X.useRef)({}),S=(0,X.useRef)(new Map),[h,C]=(0,X.useState)(()=>new Map),[I,O]=(0,X.useState)(()=>new Set),[x,w]=(0,X.useState)(()=>({})),y=(0,X.useCallback)(()=>{for(let[M,T]of v.current)bi(T,o.current[M],s.current,d.current)&&v.current.delete(M)},[]),D=(0,X.useCallback)(()=>{u.current&&(y(),C(new Map(v.current)),O(no(b.current,p.current)),w({...E.current}))},[y]);(0,X.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,X.useEffect)(()=>{o.current=e,s.current=n,l.current=t,d.current=r,c.current=a,y()},[r,t,y,a,n,e]);let B=(0,X.useCallback)(async()=>{if(!f.current){f.current=!0;try{for(;p.current.length>0;){let M=p.current.shift();b.current=M,D();let T=At(o.current,v.current),A=!1,Q;try{A=await l.current(M.patch,T)!==!1,A||(Q=new Error(c.current))}catch(V){A=!1,Q=V}b.current=null;for(let V of M.keys){let de=v.current.get(V);!de||de.generation!==M.generation||(A?d.current(o.current[V],de.value)?v.current.delete(V):v.current.set(V,{...de,settled:!0,settledRevision:s.current}):(v.current.delete(V),E.current={...E.current,[V]:Q},S.current.set(V,M.patch)))}D();for(let V of M.resolvers)V(A)}}finally{f.current=!1,b.current=null}}},[D]),H=(0,X.useCallback)(M=>{let T=Object.keys(M);if(T.length===0)return Promise.resolve(!0);y();let A=At(o.current,v.current);if(!T.some(L=>!d.current(A[L],M[L])||E.current[L]!==void 0))return Promise.resolve(!0);let V=++g.current,de={...E.current};for(let L of T){delete de[L],S.current.delete(L);let W=v.current.get(L);v.current.set(L,{value:M[L],generation:V,settled:!1,baseValue:W?W.baseValue:o.current[L],settledRevision:void 0})}E.current=de;let Me=T.map(String).toSorted().join("\0");return new Promise(L=>{let W=p.current[p.current.length-1];W&&W.keySig===Me?(W.patch={...W.patch,...M},W.generation=V,W.resolvers.push(L)):p.current.push({keys:T,keySig:Me,patch:{...M},generation:V,resolvers:[L]}),D(),B()})},[B,y,D]),G=(0,X.useCallback)((M,T)=>{let A={[M]:T};return H(A)},[H]),J=(0,X.useCallback)(async M=>{if(M!==void 0){let Q=S.current.get(M);return Q?H(Q):!0}let T=Array.from(new Set(S.current.values()));if(T.length===0)return!0;let A=!0;for(let Q of T)await H(Q)||(A=!1);return A},[H]),N=(0,X.useCallback)(M=>{if(M!==void 0){if(E.current[M]===void 0&&!S.current.has(M))return;let T={...E.current};delete T[M],E.current=T,S.current.delete(M)}else{if(Object.keys(E.current).length===0&&S.current.size===0)return;E.current={},S.current.clear()}D()},[D]),z;for(let[M,T]of h)bi(T,e[M],n,r)&&(z??=new Map(h),z.delete(M));z&&C(z);let _=(0,X.useMemo)(()=>At(e,h),[e,h]),R=(0,X.useCallback)(M=>I.has(M),[I]),j=(0,X.useCallback)(M=>x[M],[x]);return{value:_,pending:I.size>0,pendingKeys:I,errors:x,isPending:R,errorOf:j,update:H,setField:G,retry:J,clearError:N}}var Un=require("react/jsx-runtime"),me=require("react");var Fn={isMobile:!1,embedded:!1,messages:Bn},jn=(0,me.createContext)(Fn);function wi(e){let[n,t]=(0,me.useState)(()=>e&&typeof document<"u"?Ln(document):void 0);return(0,me.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(Ln(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let a=new window.MutationObserver(r);return a.observe(document.documentElement,{attributeFilter:["lang"]}),()=>a.disconnect()},[e]),e?n:void 0}function ve(){return(0,me.useContext)(jn)}function yi({portal:e,viewport:n,theme:t,locale:r,isMobile:a,embedded:o,close:s,messages:l,children:d}){(0,me.useInsertionEffect)(()=>$n(),[]);let c=(0,me.useContext)(jn),u=c===Fn,g=r===void 0&&c.locale===void 0,f=wi(g),b=r??c.locale??f,p=(0,me.useMemo)(()=>{let E=u||r!==void 0&&r!==c.locale?zn(b):c.messages;return l?{...E,...l}:E},[u,r,l,c.locale,c.messages,b]),v=(0,me.useMemo)(()=>({portal:e??c.portal,viewport:n??c.viewport,theme:t??c.theme,locale:b,isMobile:a??c.isMobile,embedded:o??c.embedded,close:s??c.close,messages:p}),[s,o,a,p,c,e,b,t,n]);return(0,Un.jsx)(jn.Provider,{value:v,children:d})}function xi(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function Ze({theme:e,contents:n=!1,className:t,style:r,ref:a,children:o,...s}){let l=ve(),d=l===Fn,c=wi(d),[u,g]=(0,me.useState)(()=>typeof document>"u"?void 0:xi(document));(0,me.useInsertionEffect)(()=>$n(),[]),(0,me.useEffect)(()=>{let C=()=>g(xi(document));C();let I=new window.MutationObserver(C);for(let O of[document.documentElement,document.body])I.observe(O,{attributeFilter:["class","data-ds-dark-theme"]});return()=>I.disconnect()},[]);let f=u??"light",b=e??l.theme,p=b??u,v=b&&b!==f?b:void 0,E=n?{display:"contents",...r}:r,S=(0,me.useMemo)(()=>d&&c?{...Fn,locale:c,messages:zn(c)}:null,[c,d]),h=S?(0,Un.jsx)(jn.Provider,{value:S,children:o}):o;return(0,Un.jsx)("div",{...s,ref:a,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":p,"data-dpui-theme-force":v,style:E,children:h})}var Fe=require("react/jsx-runtime"),Re=require("react");var fe=(...e)=>e.filter(Boolean).join(" ");function Ot(e,n){return typeof e=="string"&&e.length>0?e:n}function P({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:a,className:o,type:s="button",children:l,ref:d,...c}){return(0,Fe.jsxs)("button",{...c,ref:d,type:s,className:fe("dp2-button",o),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:a||t,"aria-busy":t||void 0,children:[t?(0,Fe.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,Fe.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:l})]})}function Bt({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:a=3e3,onKeyDown:o,variant:s="danger",...l}){let{messages:d}=ve(),[c,u]=(0,Re.useState)(!1),g=(0,Re.useRef)(null);r&&c&&u(!1);let f=(0,Re.useCallback)(()=>{g.current!==null&&clearTimeout(g.current),g.current=null},[]);return(0,Re.useEffect)(()=>f,[f]),(0,Re.useEffect)(()=>{r&&f()},[f,r]),(0,Fe.jsx)(P,{...l,variant:s,disabled:r,onClick:()=>{if(!r){if(c){f(),u(!1),t();return}u(!0),f(),g.current=setTimeout(()=>{g.current=null,u(!1)},a)}},onKeyDown:v=>{c&&v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),f(),u(!1)),o?.(v)},"aria-live":"polite","data-confirming":c?"true":void 0,children:c?n??d.confirm:e})}function ke({checked:e,onChange:n,disabled:t,className:r,ref:a,...o}){let[s,l]=(0,Re.useState)(!1);return(0,Fe.jsx)("button",{...o,ref:a,type:"button",role:"switch",className:fe("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":s?"true":void 0,onClick:()=>{t||(l(!0),n(!e))},children:(0,Fe.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var dn=require("react/jsx-runtime"),to=require("react");function ze({className:e,ref:n,...t}){return(0,dn.jsx)("input",{...t,ref:n,className:fe("dp2-input",e)})}function Vn({className:e,ref:n,...t}){return(0,dn.jsx)("textarea",{...t,ref:n,className:fe("dp2-textarea",e)})}function je({className:e,ref:n,...t}){return(0,dn.jsx)("select",{...t,ref:n,className:fe("dp2-select",e)})}var xe=require("react/jsx-runtime"),Kn=require("react");function ge({tone:e="default",className:n,...t}){return(0,xe.jsx)("span",{...t,className:fe("dp2-tag",n),"data-tone":e})}function zt({active:e=!1,className:n,ref:t,type:r="button",...a}){return(0,xe.jsx)("button",{...a,ref:t,type:r,className:fe("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Lt({tone:e="idle",className:n,...t}){return(0,xe.jsx)("span",{...t,"aria-hidden":"true",className:fe("dp2-status-dot",n),"data-tone":e})}function Le({kind:e="info",icon:n,title:t,action:r,dismissible:a=!1,onDismiss:o,dismissLabel:s,role:l,className:d,children:c,...u}){let{messages:g}=ve(),[f,b]=(0,Kn.useState)(!1);if(f)return null;let p=s??g.dismiss,v=Ot(s,g.dismiss),E=r!==void 0||a;return(0,xe.jsxs)("div",{...u,className:fe("dp2-notice",d),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":a?"true":void 0,role:l??(e==="error"?"alert":"status"),children:[n!==void 0?(0,xe.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,xe.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,xe.jsx)("div",{className:"dp2-notice-title",children:t}):null,c!==void 0?(0,xe.jsx)("div",{className:"dp2-notice-content",children:c}):null]}),E?(0,xe.jsxs)("div",{className:"dp2-notice-actions",children:[r,a?(0,xe.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":v,onClick:()=>{o||b(!0),o?.()},children:(0,xe.jsx)("span",{"aria-hidden":"true",children:p})}):null]}):null]})}function Ie({label:e,value:n,className:t,...r}){return(0,xe.jsxs)("div",{...r,className:fe("dp2-key-value",t),children:[(0,xe.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,xe.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var Ve=require("react/jsx-runtime");function ae({as:e="span",size:n="sm",tone:t="default",weight:r,mono:a=!1,truncate:o=!1,wrap:s,htmlFor:l,className:d,...c}){return(0,Ve.jsx)(e,{...c,htmlFor:e==="label"?l:void 0,className:fe("dp2-text",d),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":a?"true":void 0,"data-truncate":o?"true":void 0,"data-wrap":s})}function yn({icon:e,title:n,description:t,action:r,surface:a="card",align:o="center",compact:s=!1,className:l,...d}){return(0,Ve.jsxs)("div",{...d,className:fe("dp2-empty-state",l),"data-surface":a,"data-align":o,"data-compact":s?"true":void 0,children:[e!==void 0?(0,Ve.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,Ve.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,Ve.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,Ve.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var Dt=require("react/jsx-runtime");function ue({gap:e,className:n,style:t,...r}){return(0,Dt.jsx)("div",{...r,className:fe("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function Z({gap:e,between:n=!1,wrap:t=!0,align:r,className:a,style:o,...s}){return(0,Dt.jsx)("div",{...s,className:fe("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",a),"data-align":r&&r!=="center"?r:void 0,style:{...o,...e?{"--dp2-row-gap":e}:void 0}})}var Gn=require("react/jsx-runtime"),we=require("react");function Hn({className:e,children:n,ref:t,...r}){return(0,Gn.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function ro(e){return e.querySelector('[data-active="true"]')}function Wn(e){let n=(0,we.useRef)(null),t=(0,we.useRef)(null),r=(0,we.useRef)(null),a=(0,we.useRef)(null),o=(0,we.useRef)(!1),s=(0,we.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),l=(0,we.useCallback)(()=>{let u=n.current;if(!u)return;let g=ro(u);if(!g){a.current=null,o.current=!1,u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated");return}let f=u.getBoundingClientRect(),b=g.getBoundingClientRect();if(f.width<=0||b.width<=0||b.height<=0)return;let p=u.offsetWidth>0?f.width/u.offsetWidth:1,v=Number.isFinite(p)&&p>0?p:1,E=Math.round(((b.left-f.left)/v-u.clientLeft)*100)/100,S=Math.round(((b.top-f.top)/v-u.clientTop)*100)/100,h=Math.round(b.width/v*100)/100,C=Math.round(b.height/v*100)/100,I=a.current;I&&I.x===E&&I.y===S&&I.w===h&&I.h===C||(a.current={x:E,y:S,w:h,h:C},u.style.setProperty("--dp2-highlight-x",`${E}px`),u.style.setProperty("--dp2-highlight-y",`${S}px`),u.style.setProperty("--dp2-highlight-w",`${h}px`),u.style.setProperty("--dp2-highlight-h",`${C}px`),u.setAttribute("data-has-highlight","true"),o.current||(o.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),d=(0,we.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){l();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,l()})},[l]),c=(0,we.useCallback)(()=>{s(),a.current=null,o.current=!1;let u=n.current;u&&(u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated"),u.style.removeProperty("--dp2-highlight-x"),u.style.removeProperty("--dp2-highlight-y"),u.style.removeProperty("--dp2-highlight-w"),u.style.removeProperty("--dp2-highlight-h"))},[s]);return(0,we.useLayoutEffect)(l,[e,l]),(0,we.useLayoutEffect)(()=>{let u=n.current;if(!u)return c;let g=typeof ResizeObserver=="function"?new ResizeObserver(d):null,f=new Set,b=()=>{if(!g)return;let E=new Set(Array.from(u.children));for(let S of f)E.has(S)||(g.unobserve(S),f.delete(S));for(let S of E)f.has(S)||(g.observe(S),f.add(S))};g?.observe(u),b();let p=typeof MutationObserver=="function"?new MutationObserver(()=>{b(),d()}):null;p?.observe(u,{childList:!0});let v=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{v||d()}),()=>{v=!0,p?.disconnect(),g?.disconnect(),f.clear(),c()}},[d,c]),{ref:n,handle:{reflow:d,release:c}}}function ki(e,n,t){for(let r=1;r<=e.length;r+=1){let a=(n+t*r+e.length)%e.length;if(!e[a]?.disabled)return a}return-1}function $t(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function Yn({options:e,value:n,onChange:t,ariaLabel:r,disabled:a=!1,className:o}){let{ref:s}=Wn(n),l=(0,we.useRef)([]),d=e.findIndex(g=>g.value===n&&!g.disabled),c=d>=0?d:$t(e,!1),u=(g,f)=>{if(a)return;let b=-1;if(g.key==="ArrowRight"||g.key==="ArrowDown"?b=ki(e,f,1):g.key==="ArrowLeft"||g.key==="ArrowUp"?b=ki(e,f,-1):g.key==="Home"?b=$t(e,!1):g.key==="End"&&(b=$t(e,!0)),b<0)return;g.preventDefault(),l.current[b]?.focus();let p=e[b];p&&!p.disabled&&p.value!==n&&t(p.value)};return(0,Gn.jsx)(Hn,{ref:s,className:o,role:"radiogroup","aria-label":r,"aria-disabled":a||void 0,children:e.map((g,f)=>{let b=g.value===n,p=a||g.disabled;return(0,Gn.jsx)("button",{ref:v=>{l.current[f]=v},type:"button",className:"dp2-segment",role:"radio","aria-checked":b,"data-active":b?"true":void 0,tabIndex:f===c?0:-1,disabled:p,onClick:()=>{!p&&g.value!==n&&t(g.value)},onKeyDown:v=>u(v,f),children:g.label},g.value)})})}var ne=require("react/jsx-runtime"),F=er(require("react"),1);function Si(e){return e?Array.from(e.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(n=>!n.closest("[inert]")&&!n.hidden):[]}var io=280,ao=160;function oo(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function qt(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Ci(e,n){let[t,r]=(0,F.useState)(e),[a,o]=(0,F.useState)(e),s=(0,F.useRef)(void 0);return e&&!t&&r(!0),!e&&a&&o(!1),(0,F.useEffect)(()=>()=>{s.current!==void 0&&clearTimeout(s.current)},[]),(0,F.useEffect)(()=>{if(e){s.current!==void 0&&(clearTimeout(s.current),s.current=void 0);let c=!1;return queueMicrotask(()=>{c||o(!0)}),()=>{c=!0}}if(!t)return;let l=n.current,d=l?ai(l,"exit"):0;if(d<=0){let c=!1;return queueMicrotask(()=>{c||r(!1)}),()=>{c=!0}}return s.current=setTimeout(()=>{s.current=void 0,r(!1)},d),()=>{s.current!==void 0&&(clearTimeout(s.current),s.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&a}}function so(e){return e!==null&&!e.closest("[inert]")}function lo(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function Ni({trigger:e,title:n,children:t,open:r,defaultOpen:a=!1,onOpenChange:o,closeLabel:s,showClose:l=!0,headerAction:d,className:c,side:u="above",align:g="end"}){let f=ve(),b=s??f.messages.close,p=(0,F.useRef)(null),v=(0,F.useRef)(null),E=(0,F.useRef)(null),[S,h]=(0,F.useState)(a),C=r!==void 0,I=C?r:S,[O,x]=(0,F.useState)(null),{present:w,visible:y}=Ci(I,v),D=(0,F.useRef)(I);(0,F.useEffect)(()=>{D.current=I},[I]);let H=`dp2-popover-${(0,F.useId)()}`,G=`${H}-title`,J=typeof n=="string"&&n.trim().length>0,N=(0,F.useRef)(null),z=(0,F.useCallback)(L=>{L&&!so(p.current)||(L&&(E.current=p.current),D.current=L,C||h(L),o?.(L))},[C,o]),_=(0,F.useCallback)(()=>{let L=p.current,W=v.current;if(!L||!W||typeof window>"u")return;let le=wn(L.ownerDocument),m=fi(L.getBoundingClientRect(),le),$=f.viewport?_t(f.viewport,le):mi(window,le);x(gi(m,{width:W.offsetWidth||io,height:W.offsetHeight||ao},$,{side:u,align:g}))},[g,u,f.viewport]);(0,F.useLayoutEffect)(()=>{if(!w)return;_();let L=v.current,W=p.current,le=typeof ResizeObserver>"u"?null:new ResizeObserver(_);le&&(L&&le.observe(L),W&&le.observe(W));let m=()=>_();return window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),()=>{le?.disconnect(),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}},[_,w]),(0,F.useEffect)(()=>{if(!(!w||!I))return N.current?.(),N.current=hi(H,()=>z(!1)),()=>{N.current?.(),N.current=null}},[H,I,w,z]);let R=(0,F.useCallback)(L=>{L.key==="Escape"&&(L.preventDefault(),z(!1),qt(E,D))},[z]);(0,F.useEffect)(()=>{if(!w||!I||!y||typeof document>"u")return;let L=v.current;L&&!L.contains(document.activeElement)&&L.focus({preventScroll:!0})},[I,w,y]),(0,F.useEffect)(()=>{if(!w||!I||typeof document>"u")return;let L=W=>{let le=W.target;!le||p.current?.contains(le)||v.current?.contains(le)||z(!1)};return document.addEventListener("pointerdown",L,!0),f.portal||document.addEventListener("keydown",R,!0),()=>{document.removeEventListener("pointerdown",L,!0),f.portal||document.removeEventListener("keydown",R,!0)}},[R,I,w,z,f.portal]);let j=(0,F.useCallback)(L=>{let W=L.key;if(W!=="ArrowDown"&&W!=="ArrowUp"&&W!=="Home"&&W!=="End")return;let le=v.current;if(!le)return;let m=le.ownerDocument.activeElement;if(m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA"||m.tagName==="SELECT"))return;let $=Array.from(le.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(re=>!re.closest("[inert]")&&!re.hidden);if($.length===0)return;L.preventDefault();let q=m?$.indexOf(m):-1,Y=0;W==="Home"?Y=0:W==="End"?Y=$.length-1:W==="ArrowDown"?Y=q<0?0:(q+1)%$.length:W==="ArrowUp"&&(Y=q<0?$.length-1:(q-1+$.length)%$.length),$[Y]?.focus()},[]),M=e.props.ref,T=e.props.onClick,A=(0,F.useCallback)(L=>{p.current=L,oo(M,L)},[M]),Q=F.default.cloneElement(e,{ref:A,"aria-haspopup":"dialog","aria-expanded":I,onClick:L=>{T?.(L),L.defaultPrevented||z(!I)}}),V=w?(0,ne.jsxs)("div",{ref:v,className:c?`dp2-popover ${c}`:"dp2-popover","data-open":y?"true":"false","data-placement":O?.side??u,role:"dialog","aria-label":J?n:void 0,"aria-labelledby":J?void 0:G,style:lo(O,y),tabIndex:-1,onKeyDown:j,children:[(0,ne.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ne.jsx)("strong",{id:G,className:"dp2-overlay-title",title:J?n:void 0,children:n}),d!==void 0||l?(0,ne.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,ne.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":b,onClick:()=>{z(!1),qt(E,D)},children:b}):null]}):null]}),(0,ne.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,de=f.portal,Me=V?de?(0,ne.jsx)(de,{onKeyDownCapture:R,children:(0,ne.jsx)(Ze,{contents:!0,children:V})}):V:null;return(0,ne.jsxs)(ne.Fragment,{children:[Q,Me]})}function Ti({icon:e,description:n,className:t,children:r,type:a="button",...o}){return(0,ne.jsxs)("button",{...o,type:a,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,ne.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,ne.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,ne.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,ne.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function Ei({className:e}){return(0,ne.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}function Qn({open:e,onOpenChange:n,title:t,children:r,footer:a,size:o="md",closeLabel:s,showClose:l=!0,headerAction:d,className:c}){let u=ve(),g=s??u.messages.close,f=(0,F.useRef)(null),b=(0,F.useRef)(null),{present:p,visible:v}=Ci(e,f),E=(0,F.useRef)(e);(0,F.useEffect)(()=>{E.current=e},[e]);let h=`dp2-modal-${(0,F.useId)()}`,C=`${h}-title`,I=typeof t=="string"&&t.trim().length>0,O=(0,F.useRef)(null),x=(0,F.useCallback)(()=>{E.current=!1,n?.(!1),qt(b,E)},[n]);(0,F.useEffect)(()=>{if(!(!p||!e))return O.current?.(),O.current=vi(h,x),()=>{O.current?.(),O.current=null}},[h,e,p,x]);let w=(0,F.useCallback)(B=>{if(!Rt(h))return;if(B.key==="Escape"){B.preventDefault(),x();return}if(B.key!=="Tab"||!f.current)return;let H=Si(f.current);if(H.length===0){B.preventDefault(),f.current.focus();return}let G=H[0],J=H[H.length-1];!G||!J||(B.shiftKey&&document.activeElement===G?(B.preventDefault(),J.focus()):!B.shiftKey&&document.activeElement===J&&(B.preventDefault(),G.focus()))},[h,x]);(0,F.useEffect)(()=>{if(!p||!e||!v||typeof document>"u")return;let B=f.current;if(!B||B.contains(document.activeElement))return;let H=Si(B)[0],G=!1;return queueMicrotask(()=>{if(G)return;let J=H??B;J.isConnected&&J.focus()}),()=>{G=!0}},[e,p,v]),(0,F.useEffect)(()=>{if(!(!p||!e||typeof document>"u"))return u.portal||document.addEventListener("keydown",w,!0),()=>{u.portal||document.removeEventListener("keydown",w,!0)}},[w,e,p,u.portal]),(0,F.useLayoutEffect)(()=>{e&&typeof document<"u"&&document.activeElement&&document.activeElement!==document.body&&(b.current=document.activeElement)},[e]);let y=p?(0,ne.jsx)("div",{className:"dp2-modal-scrim","data-open":v?"true":"false",onPointerDown:B=>{B.target===B.currentTarget&&Rt(h)&&x()},children:(0,ne.jsxs)("div",{ref:f,className:c?`dp2-modal ${c}`:"dp2-modal","data-size":o,role:"dialog","aria-modal":"true","aria-label":I?t:void 0,"aria-labelledby":I?void 0:C,tabIndex:-1,children:[(0,ne.jsxs)("div",{className:"dp2-overlay-head",children:[(0,ne.jsx)("strong",{id:C,className:"dp2-overlay-title",children:t}),d!==void 0||l?(0,ne.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,ne.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":g,onClick:x,children:g}):null]}):null]}),(0,ne.jsx)("div",{className:"dp2-overlay-body",children:r}),a!==void 0?(0,ne.jsx)("div",{className:"dp2-overlay-foot",children:a}):null]})}):null,D=u.portal;return y?D?(0,ne.jsx)(D,{onKeyDownCapture:w,children:(0,ne.jsx)(Ze,{contents:!0,children:y})}):y:null}var kn=require("react/jsx-runtime");function _e({title:e,children:n,className:t,...r}){return(0,kn.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,kn.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,kn.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var Ne=require("react/jsx-runtime"),Ii=require("react");function co({title:e,description:n,actions:t,children:r,readOnly:a=!1,variant:o,className:s}){let l=ve(),d=(0,Ii.useRef)(null);di(d,!0);let c=o??(l.embedded?"embedded":"section"),u=e!==void 0||n!==void 0||t!==void 0;return(0,Ne.jsxs)("div",{ref:d,className:s?`dp2-settings-page ${s}`:"dp2-settings-page","data-variant":c,"data-embedded":l.embedded?"true":"false","data-readonly":a?"true":void 0,children:[u?(0,Ne.jsxs)("header",{className:"dp2-settings-header",children:[(0,Ne.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,Ne.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,Ne.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,Ne.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,Ne.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:a,children:(0,Ne.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function Ut(e){return(0,Ne.jsx)(Ze,{className:"dp2-settings-root",children:(0,Ne.jsx)(co,{...e})})}var ye=require("react/jsx-runtime");function be({title:e,description:n,control:t,aside:r,lead:a,children:o,note:s,noteTone:l="muted",busy:d=!1,error:c,onRetry:u,retryLabel:g,sub:f=!1,nested:b=!1,disabled:p=!1,layout:v="inline",controlWidth:E="compact",className:S,...h}){let{messages:C}=ve(),I=t??o,O=c!=null&&c!==!1,x=["dp2-settings-row",S].filter(Boolean).join(" ");return(0,ye.jsxs)("div",{className:x,"data-layout":v,"data-control-width":E,"data-sub":f?"true":void 0,"data-nested":b?"true":void 0,"data-disabled":p?"true":void 0,"data-busy":d?"true":void 0,"data-error":O?"true":void 0,...h,children:[(0,ye.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ye.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ye.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[a!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-lead",children:a}):null,(0,ye.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,s!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-note","data-tone":l,children:s}):null,O?(0,ye.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ye.jsx)("span",{className:"dp2-settings-row-error-text",children:c}),u?(0,ye.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:p||d,onClick:u,children:g??C.retry}):null]}):null]}),I!==void 0?(0,ye.jsx)("div",{className:"dp2-settings-row-control","aria-busy":d?"true":void 0,children:I}):null]})}var Ae=require("react/jsx-runtime"),en=require("react");function _i(e){return e.find(n=>!n.disabled)?.id}function Ft({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:a="Settings sections",className:o}){let[s,l]=(0,en.useState)(()=>{let h=n??t;return h!==void 0&&e.some(C=>C.id===h&&!C.disabled)?h:_i(e)}),d=n??s??_i(e),c=e.findIndex(h=>h.id===d),[u,g]=(0,en.useState)(()=>({index:c,direction:"none"})),f=(0,en.useId)(),{ref:b}=Wn(d),p=(0,en.useRef)([]),v=u.direction;if(c>=0&&c!==u.index){let h=u.index>=0?c>u.index?"forward":"back":"none";v=h,g({index:c,direction:h})}let E=h=>{let C=e.findIndex(I=>I.id===h);C<0||e[C]?.disabled||(C!==c&&g({index:C,direction:c>=0?C>=c?"forward":"back":"none"}),n===void 0&&l(h),r?.(h))},S=(h,C)=>{let I=-1,O=h.key==="ArrowRight"||h.key==="ArrowDown"?1:h.key==="ArrowLeft"||h.key==="ArrowUp"?-1:0;if(O)for(let w=1;w<=e.length;w+=1){let y=(C+O*w+e.length)%e.length;if(!e[y]?.disabled){I=y;break}}else if(h.key==="Home")I=e.findIndex(w=>!w.disabled);else if(h.key==="End"){for(let w=e.length-1;w>=0;w-=1)if(!e[w]?.disabled){I=w;break}}if(I<0)return;h.preventDefault(),p.current[I]?.focus();let x=e[I];x&&E(x.id)};return(0,Ae.jsxs)("div",{className:o?`dp2-settings-tabs ${o}`:"dp2-settings-tabs",children:[(0,Ae.jsx)(Hn,{ref:b,role:"tablist","aria-label":a,className:"dp2-settings-tab-list",children:e.map((h,C)=>{let I=h.id===d;return(0,Ae.jsxs)("button",{ref:O=>{p.current[C]=O},type:"button",role:"tab",id:`${f}-${h.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":I,"aria-controls":`${f}-${h.id}-panel`,"data-active":I?"true":void 0,tabIndex:I?0:-1,disabled:h.disabled,onClick:()=>E(h.id),onKeyDown:O=>S(O,C),children:[h.icon?(0,Ae.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:h.icon}):null,(0,Ae.jsx)("span",{className:"dp2-settings-tab-label",children:h.label}),h.badge!==void 0?(0,Ae.jsx)("span",{className:"dp2-settings-tab-badge",children:h.badge}):null]},h.id)})}),(0,Ae.jsx)("div",{className:"dp2-settings-panels",children:e.map(h=>{let C=h.id===d;return!C&&!h.keepMounted?null:(0,Ae.jsx)("section",{id:`${f}-${h.id}-panel`,"aria-labelledby":`${f}-${h.id}-tab`,className:"dp2-settings-panel","data-active":C?"true":void 0,"data-direction":C&&v!=="none"?v:void 0,role:"tabpanel","aria-hidden":!C,hidden:!C,tabIndex:0,children:h.content},h.id)})})]})}var U=require("react/jsx-runtime"),Pe=require("react");function uo(e){return e instanceof Set?e:new Set(e)}function po(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function jt({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:a,onSearchChange:o,searchable:s=!0,searchPlaceholder:l,collapsibleGroups:d=!0,defaultCollapsedGroups:c=[],loading:u=!1,showEnabledFilter:g=!1,enabledOnlyLabel:f,onRefresh:b,refreshing:p=!1,refreshLabel:v,refreshingLabel:E,enableAllLabel:S,disableAllLabel:h,clearLabel:C,emptyState:I,noMatchesState:O,renderActions:x,className:w}){let{messages:y}=ve(),[D,B]=(0,Pe.useState)(""),[H,G]=(0,Pe.useState)(!1),[J,N]=(0,Pe.useState)(()=>new Set(c)),z=a??D,_=m=>{a===void 0&&B(m),o?.(m)},R=(0,Pe.useMemo)(()=>uo(n),[n]),M=z.trim().length>0||H,T=e.length===0&&(u||p),A=(0,Pe.useMemo)(()=>e.filter(m=>(!H||R.has(m.id))&&po(m,z)),[H,R,e,z]),Q=(0,Pe.useMemo)(()=>{let m=new Map;for(let $ of A){let q=$.group?.trim()||"",Y=q||"__ungrouped__",re=m.get(Y);re?re.items.push($):m.set(Y,{key:Y,label:q||void 0,items:[$]})}return Array.from(m.values())},[A]),V=(0,Pe.useMemo)(()=>e.reduce((m,$)=>m+(R.has($.id)?1:0),0),[R,e]),de=(0,Pe.useMemo)(()=>A.filter(m=>!m.disabled),[A]),Me=de.some(m=>!R.has(m.id)),L=de.some(m=>R.has(m.id)),W=m=>{N($=>{let q=new Set($);return q.has(m)?q.delete(m):q.add(m),q})},le=s||b||r||e.length>0;return(0,U.jsxs)("div",{className:w?`dp2-model-list ${w}`:"dp2-model-list",children:[le?(0,U.jsxs)("div",{className:"dp2-model-toolbar",children:[s?(0,U.jsxs)("div",{className:"dp2-model-search",children:[(0,U.jsx)(ze,{type:"search",value:z,onChange:m=>_(m.target.value),onKeyDown:m=>{m.key==="Escape"&&z.length>0&&(m.preventDefault(),_(""))},placeholder:l??y.searchModels,"aria-label":l??y.searchModels}),z.length>0?(0,U.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":C??y.clear,onClick:()=>_(""),children:C??y.clear}):null]}):null,(0,U.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,U.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:M?`${y.matched} ${A.length}/${e.length} \xB7 ${y.enabled} ${V}/${e.length}`:`${y.enabled} ${V}/${e.length}`}),g&&e.length>0?(0,U.jsx)(zt,{className:"dp2-model-enabled-filter",active:H,onClick:()=>G(m=>!m),children:f??y.enabledOnly}):null,r&&de.length>0?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(P,{size:"sm",variant:"subtle",disabled:!Me,onClick:()=>r(de.filter(m=>!R.has(m.id)).map(m=>m.id),!0),children:S??y.enableAll}),(0,U.jsx)(P,{size:"sm",variant:"subtle",disabled:!L,onClick:()=>r(de.filter(m=>R.has(m.id)).map(m=>m.id),!1),children:h??y.disableAll})]}):null,b?(0,U.jsx)(P,{size:"sm",variant:"default",loading:p,onClick:b,children:p?E??y.refreshing:v??y.refresh}):null]})]}):null,T?(0,U.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":y.refreshing,children:[0,1,2,3].map(m=>(0,U.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,U.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,U.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,U.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,U.jsx)("span",{className:"dp2-model-skeleton-switch"})]},m))}):e.length===0?(0,U.jsx)("div",{className:"dp2-model-empty",children:I??y.noModels}):A.length===0?(0,U.jsx)("div",{className:"dp2-model-empty",children:O??y.noMatches}):(0,U.jsx)("div",{className:"dp2-model-groups",children:Q.map(m=>{let $=!M&&m.label!==void 0&&d&&J.has(m.key),q=m.items.reduce((Y,re)=>Y+(R.has(re.id)?1:0),0);return(0,U.jsxs)("section",{className:"dp2-model-group","data-collapsed":$?"true":void 0,children:[m.label!==void 0?d?(0,U.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!$,onClick:()=>W(m.key),children:[(0,U.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:$?"\u25B8":"\u25BE"}),(0,U.jsx)("span",{className:"dp2-model-group-label",children:m.label}),(0,U.jsxs)("span",{className:"dp2-model-group-count",children:[q,"/",m.items.length]})]}):(0,U.jsxs)("div",{className:"dp2-model-group-head",children:[(0,U.jsx)("span",{className:"dp2-model-group-label",children:m.label}),(0,U.jsxs)("span",{className:"dp2-model-group-count",children:[q,"/",m.items.length]})]}):null,$?null:(0,U.jsx)("div",{className:"dp2-model-items",role:"list",children:m.items.map(Y=>{let re=R.has(Y.id);return(0,U.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":re?"true":"false","data-disabled":Y.disabled?"true":void 0,children:[(0,U.jsxs)("div",{className:"dp2-model-row-info",children:[(0,U.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,U.jsx)("span",{className:"dp2-model-row-name",title:Y.name,children:Y.name}),Y.tags?.map((He,Hi)=>{let et=typeof He=="string"?{label:He}:He;return(0,U.jsx)(ge,{tone:et.tone,children:et.label},`${et.label}-${Hi}`)})]}),Y.description!==void 0?(0,U.jsx)("div",{className:"dp2-model-row-desc",children:Y.description}):null,Y.meta!==void 0?(0,U.jsx)("div",{className:"dp2-model-row-meta",children:Y.meta}):null]}),(0,U.jsxs)("div",{className:"dp2-model-row-trailing",children:[x?(0,U.jsx)("div",{className:"dp2-model-row-actions",children:x(Y,re)}):null,(0,U.jsx)(ke,{checked:re,disabled:Y.disabled,"aria-label":Y.name,onChange:He=>t(Y.id,He)})]})]},Y.id)})})]},m.key)})})]})}var oe=require("react/jsx-runtime"),Mi=require("react");function Jn(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function Vt(e){return Math.max(0,Math.min(100,e))}function Kt({label:e,valueText:n,subtitle:t,percent:r,tone:a,stale:o=!1,disabled:s=!1,size:l="md",className:d}){let{messages:c}=ve(),u=r!=null&&Number.isFinite(r),g=u?Vt(r):0,f=a??Jn(r,{stale:o,disabled:s}),b=s?c.disabled:o?c.stale:u?void 0:c.unavailable;return(0,oe.jsxs)("div",{className:d?`dp2-quota-bar ${d}`:"dp2-quota-bar","data-size":l,"data-tone":f,"data-known":u?"true":"false","data-stale":o?"true":void 0,"data-disabled":s?"true":void 0,children:[e!==void 0||n!==void 0||b!==void 0?(0,oe.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,oe.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,oe.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(u?`${Math.round(g)}%`:b),o&&n!==void 0?(0,oe.jsx)(ge,{tone:"warn",className:"dp2-quota-bar-badge",children:c.stale}):null]})]}):null,(0,oe.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":u?Math.round(g):void 0,"aria-valuetext":typeof n=="string"?n:b,"aria-label":typeof e=="string"?e:void 0,children:(0,oe.jsx)("div",{className:"dp2-quota-fill","data-tone":f,style:{width:u?`${g}%`:"0%"}})}),t!==void 0?(0,oe.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function Gt({label:e,title:n,percent:t,miniBars:r,tone:a,stale:o=!1,unavailable:s=!1,disabled:l=!1,compact:d=!1,open:c,defaultOpen:u=!1,onOpenChange:g,onRefresh:f,refreshing:b=!1,refreshLabel:p,refreshPlacement:v="footer",onOpenSettings:E,settingsLabel:S,showClose:h=!0,headerAction:C,closeLabel:I,side:O="above",align:x="end",ariaLabel:w,className:y,popoverClassName:D,children:B}){let H=ve(),{messages:G}=H,[J,N]=(0,Mi.useState)(u),z=c!==void 0,_=z?c:J,R=q=>{z||N(q),g?.(q)},j=!s&&t!==null&&t!==void 0&&Number.isFinite(t)?Vt(t):void 0,M=a??Jn(j??null,{stale:o,disabled:l}),T=r!==void 0?r.slice(0,5):j!==void 0?[{percent:j,tone:M}]:[],A=d===!0||d==="auto"&&H.isMobile&&T.length>0,Q=A&&T.length>0,V=typeof e=="string"?e:typeof n=="string"?n:void 0,de=w??(Q?V:void 0),Me=(0,oe.jsxs)("button",{type:"button",className:y?`dp2-quota-pill ${y}`:"dp2-quota-pill","data-tone":M,"data-stale":o?"true":void 0,"data-unavailable":s?"true":void 0,"data-compact":A?"true":void 0,disabled:l,"aria-label":de,title:A?V:void 0,children:[(0,oe.jsx)(Lt,{tone:M}),Q?null:(0,oe.jsx)("span",{className:"dp2-quota-pill-label",children:e}),T.length>0?(0,oe.jsx)("span",{className:"dp2-quota-pill-bars","data-count":T.length,"data-sparse":T.length<=2?"true":void 0,"aria-hidden":"true",children:T.map((q,Y)=>{let re=q.percent!==null&&q.percent!==void 0&&Number.isFinite(q.percent)?Vt(q.percent):null,He=q.tone??Jn(re,{disabled:q.disabled});return(0,oe.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":He,"data-disabled":q.disabled?"true":void 0,children:(0,oe.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:re===null?"0%":`${re}%`}})},`${q.label??"bar"}-${Y}`)})}):null,o&&!A?(0,oe.jsx)("span",{className:"dp2-quota-pill-flag",children:G.stale}):null]}),L=f?(0,oe.jsx)(P,{size:"sm",variant:v==="header"&&h?"ghost":"subtle",loading:b,onClick:f,children:b?G.refreshing:p??G.refresh}):null,W=E?(0,oe.jsx)(P,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{R(!1),E()},children:S??G.settings}):null,le=v==="footer"&&L!==null,m=le||W!==null,$=v==="header"&&L?C!==void 0?(0,oe.jsxs)(oe.Fragment,{children:[C,L]}):L:C;return(0,oe.jsx)(Ze,{contents:!0,children:(0,oe.jsx)(Ni,{trigger:Me,title:n,open:_,onOpenChange:R,closeLabel:I,showClose:h,headerAction:$,side:O,align:x,className:D?`dp2-quota-popover ${D}`:"dp2-quota-popover",children:(0,oe.jsxs)("div",{className:"dp2-quota-popover-body",children:[B,m?(0,oe.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":W&&le?"true":void 0,children:[W,le?L:null]}):null]})})})}function Ri(e,n={}){let t=n.prefix??[],r=[];for(let[a,o]of Object.entries(e)){let s=[...t,a];o===void 0?r.push({op:"unset",path:s}):r.push({op:"set",path:s,value:o})}return r}async function Ht(e,n,t){if(!e||!e.state.writable)return!1;let r=Ri(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ke=require("react/jsx-runtime"),Ai=require("react");var Pi="settings.section",Oi="settings.section.icon",Bi="plugins.bundle.config";var zi="plugins.row.config";var Li="conversation.input.right";function Di(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let a=[],o=()=>{for(let s of a.splice(0).toReversed())s()};try{n((s,l)=>{let d=s.name;a.push(r.inject(d,()=>r.register(s,l)))})}catch(s){throw o(),s}return o});return()=>t.dispose()}function fo(e){return typeof e=="function"?e():e}function mo(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let a of t)if(!Object.is(e[a],n[a]))return!1;return!0}function Xn(e,n,t){function r(a){let o=a.useDocumentPortal(),s=a.useDocumentViewport(),l=a.useTheme(p=>p.active.colorScheme),d=a.useMobile(),c=fo(n.messages),[u,g]=(0,Ai.useState)(c),f=u;mo(u,c)||(f=c,g(c));let b=!t&&"close"in a&&typeof a.close=="function"?a.close:void 0;return(0,Ke.jsx)(yi,{portal:o,viewport:s,theme:n.theme??l,locale:n.uiLocale,isMobile:d,embedded:t,close:b,messages:f,children:(0,Ke.jsx)(e,{...a})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function go(e,n,t,r,a){let{id:o,order:s,label:l,priority:d,locale:c,inject:u}=t,g=Xn(r,t,a);return Di(e,f=>f({name:n,id:o,order:s,label:l,priority:d,locale:c,inject:u},g))}function Wt(e,n,t){let{id:r,order:a,label:o,priority:s,locale:l,inject:d,icon:c}=n,u={priority:s,locale:l,inject:d},g=Xn(p=>(0,Ke.jsx)(t,{...p}),n,!1),f=Xn(t,n,!0),b=n.rowKey&&n.summary?Xn(n.summary,n,!0):void 0;return Di(e,p=>{p({name:Pi,id:r,order:a,label:o,...u},g),c&&p({name:Oi,id:r,priority:s},v=>(0,Ke.jsx)(c,{...v})),n.bundleKey&&p({name:Bi,key:n.bundleKey,...u},v=>v.view==="page"?(0,Ke.jsx)(f,{...v,view:"page"}):null),n.rowKey&&p({name:zi,key:n.rowKey,...u},v=>v.view==="page"?(0,Ke.jsx)(f,{...v,view:"page"}):b?(0,Ke.jsx)(b,{...v,view:"summary"}):null)})}function Yt(e,n,t){return go(e,Li,n,t,!1)}var i=require("react/jsx-runtime"),nn="dsh-raccoon",ho="/plugins/dsh-raccoon",Oe={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"rule",autoKeepAlive:!0,keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0,autoWinterCheckin:!1,autoCheckinIntervalMinutes:360,autoDailyCheckin:!0,autoDailyCheckinIntervalMinutes:180,autoDesktopSwitchCheckin:!0,headlessConcurrency:2},generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,effortMap:{}},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[],contextWindowOverride:0,modelContextWindows:{}},debug:{logRequests:!1,logStreamErrors:!0}},Qt=`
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
    .rc-stage-row { display: grid; grid-template-columns: minmax(130px, .8fr) minmax(0, 2.2fr) auto auto; gap: 12px; align-items: center; padding: 8px 0; border-bottom: 0.5px dashed var(--rc-line-soft); font-size: 12px; }
    .rc-status-badge { font-size: 12px; line-height: 20px; font-weight: 500; color: var(--rc-muted); }
    .rc-status-badge.ok { color: var(--rc-ok); }
    .rc-status-badge.skip { color: var(--rc-warn); }
    .rc-status-badge.fail { color: var(--rc-err); }
    .rc-status-badge.running { color: var(--dsw-alias-brand-primary, #2563eb); }
    .rc-stage-row:last-child { border-bottom: 0; }
    .rc-dot-pulse { animation: rcPulse 1.2s ease-in-out infinite; }
    @keyframes rcPulse { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
    .rc-tag-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; line-height: 20px; }
    @media (max-width: 720px) {
      .rc-checkin-head { display: none; }
      .rc-checkin-row { grid-template-columns: 1fr; row-gap: 8px; }
      .rc-checkin-row .rc-row-actions { justify-content: flex-start; max-width: none; }
      .rc-stage-row { grid-template-columns: 1fr; gap: 4px; }
      .rc-kpi-sep { display: none; }
    }
    `;function vo(){return(0,k.useEffect)(()=>{if(typeof document>"u")return;let e="dsh-raccoon-panel-styles",n=document.getElementById(e);n||(n=document.createElement("style"),n.id=e,document.head.appendChild(n)),n.textContent!==Qt&&(n.textContent=Qt)},[]),(0,i.jsx)("style",{children:Qt})}function Ui(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function K(e,{method:n="GET",body:t}={}){let r=await fetch(Ui(`${ho}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),a=await r.text(),o=null;try{o=a===""?null:JSON.parse(a)}catch{o={error:"bad-json",message:a.slice(0,200)}}if(!r.ok)throw new Error(o?.message??o?.error??`HTTP ${r.status}`);return o}function Fi(e){let[n,t]=(0,k.useState)(""),[r,a]=(0,k.useState)(null),o=(0,k.useRef)(null),s=(0,k.useRef)(null);s.current=e;let l=(0,k.useCallback)(()=>{o.current!==null&&(clearInterval(o.current),o.current=null)},[]),d=(0,k.useCallback)(u=>{if(!u)return;t(u),l();let g=async()=>{try{let b=(await K(`/checkin/batch-status?taskId=${encodeURIComponent(u)}`))?.task||null;a(b),b&&b.status!=="running"&&(l(),await s.current?.(b))}catch{}};g(),o.current=setInterval(()=>{g()},2e3)},[l]);(0,k.useEffect)(()=>()=>l(),[l]);let c=(0,k.useCallback)(u=>a(u),[]);return{taskId:n,task:r,watch:d,setTask:c,clear:l,setTaskId:t}}function ji({task:e,onTaskUpdate:n,onRefreshAfter:t}){let[r,a]=(0,k.useState)("");if(!e)return null;let o=Array.isArray(e.items)?e.items:[],s=Number(e.total||o.length||0),l=Number(e.completedCount??o.filter(h=>h.done).length),d=e.status==="running",c=s>0?Math.round(l/s*100):0,u=o.filter(h=>h.done&&h.ok).length,g=o.filter(h=>h.done&&!h.ok&&(h.skipped||h.stage==="skipped")).length,f=o.filter(h=>h.done&&!h.ok&&!(h.skipped||h.stage==="skipped")).length,b=async h=>{a(h.accountId);try{let C=await K("/checkin/batch-skip",{method:"POST",body:{taskId:e.taskId,accountId:h.accountId}});C.task&&n?.(C.task)}finally{a("")}},p=async h=>{a(h.accountId);try{let C=await K("/checkin/batch-dismiss",{method:"POST",body:{taskId:e.taskId,accountId:h.accountId}});n?.(C.task||null),(!C.task||C.task.items.length===0)&&await t?.()}finally{a("")}},v=async()=>{a("__all");try{let h=await K("/checkin/batch-cancel",{method:"POST",body:{taskId:e.taskId}});h.task&&n?.(h.task)}finally{a("")}},E=async()=>{a("__close");try{await K("/checkin/batch-dismiss",{method:"POST",body:{taskId:e.taskId}}),n?.(null),await t?.()}finally{a("")}},S=d?`\u540E\u53F0\u6253\u5361\u8FDB\u884C\u4E2D\uFF08${l}/${s}\uFF09`:(()=>{let h=[`\u6210\u529F ${u}`];return g&&h.push(`\u8DF3\u8FC7 ${g}`),f&&h.push(`\u5931\u8D25 ${f}`),f===0&&g>0?`\u6253\u5361\u5904\u7406\u5B8C\u6BD5\uFF08${h.join(" \xB7 ")}\uFF09`:`\u6253\u5361\u5B8C\u6210\uFF08${h.join(" \xB7 ")}\uFF09`})();return(0,i.jsx)("div",{className:d?"rc-progress-card":"rc-card",children:(0,i.jsxs)(ue,{gap:"0.5rem",children:[(0,i.jsxs)(Z,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsx)("span",{className:"rc-title",children:S}),(0,i.jsxs)(Z,{gap:"0.35rem",wrap:!0,align:"center",children:[d?(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r==="__all",onClick:()=>{v()},children:"\u5168\u90E8\u8DF3\u8FC7"}):null,(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:r==="__close",onClick:()=>{E()},children:d?"\u505C\u6B62\u5E76\u5173\u95ED":"\u5173\u95ED"})]})]}),(0,i.jsx)("div",{className:"rc-bar-track",children:(0,i.jsx)("div",{className:"rc-bar-fill",style:{width:`${d?Math.max(6,c):100}%`}})}),o.length>0?(0,i.jsx)("div",{className:"rc-stage-list",children:o.map(h=>{let C=!h.ok&&(h.skipped||h.stage==="skipped"),I="fail",O="\u5931\u8D25";return h.done?h.ok?(I="ok",O="\u6210\u529F"):C&&(I="skip",O=(h.message==="\u5DF2\u624B\u52A8\u8DF3\u8FC7"||h.message.includes("\u5DF2\u8DF3\u8FC7"),"\u5DF2\u8DF3\u8FC7")):(I="running",O="\u8FDB\u884C\u4E2D\u2026"),(0,i.jsxs)("div",{className:"rc-stage-row",children:[(0,i.jsx)("span",{style:{fontWeight:600,color:"var(--rc-text)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:h.label,children:h.label}),(0,i.jsx)("span",{style:{color:h.done?h.ok?"var(--rc-ok)":C?"var(--rc-warn)":"var(--rc-err)":"var(--rc-muted)",wordBreak:"break-word"},title:h.message,children:h.message?.includes("200114")||h.message?.includes("\u6A21\u578B\u8C03\u7528\u88AB\u4E0A\u6E38\u62D2\u7EDD")?"\u5DF2\u8DF3\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55":h.message||(h.done?"":"\u5904\u7406\u4E2D\u2026")}),(0,i.jsxs)("span",{className:`rc-status-badge ${I}`,children:[I==="running"&&(0,i.jsx)("span",{className:"rc-dot rc-dot-ok rc-dot-pulse",style:{marginRight:5}}),O]}),(0,i.jsx)("span",{style:{minWidth:58,textAlign:"right"},children:h.done?h.ok?null:(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r===h.accountId,onClick:()=>{p(h)},children:"\u5FFD\u7565"}):(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r===h.accountId,onClick:()=>{b(h)},children:"\u8DF3\u8FC7"})})]},h.accountId)})}):null]})})}function se(e){return e?e instanceof Error?e.message:String(e):""}function Ge(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":new Intl.NumberFormat("zh-CN",{maximumFractionDigits:0}).format(Math.round(e))}function Jt(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<864e5?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:`${Math.floor(n/864e5)} \u5929\u524D`}function Vi(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E\u5230\u671F`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E\u5230\u671F`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E\u5230\u671F`}function Ki(e){if(!e||!e.expiresAt)return null;let n=e.expiresAt-Date.now();if(n<=0)return null;let t=new Date(e.expiresAt),r=`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,a=Math.max(1,Math.floor(n/36e5)),o=n<864e5?n<36e5?`\u79EF\u5206\u4E0D\u8DB3 1 \u5C0F\u65F6\u5230\u671F\uFF08${r}\uFF09`:`\u79EF\u5206\u7EA6 ${a} \u5C0F\u65F6\u540E\u5230\u671F\uFF08\u4ECA\u5929\uFF09`:`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F\uFF08${r}\uFF09`;return{shortLabel:n<864e5?"\u79EF\u5206\u4ECA\u5929\u5230\u671F":`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F`,label:`${o}\uFF08${r}\uFF09`,expiringSoon:e.expiringSoon===!0}}function ln(e){return!e||e.disabled?!1:e.expiresInSec<=0||e.modelForbidden||/模型权限受限|模型调用被拒|200114/.test(String(e.lastError||""))?!0:/重新登录|登录已失效|令牌已过期|token.*invalid|sign.?in/i.test(String(e.lastError||e.lastAliveMessage||""))}function Zn(e,n){return!(!e||e.disabled||ln(e)||e.expiresInSec<=0||n&&n.activityStatus&&n.activityStatus!=="active")}function Xt(e){return e.disabled?{tone:"default",label:"\u5DF2\u505C\u7528",dot:"idle"}:ln(e)?{tone:"error",label:"\u9700\u91CD\u65B0\u767B\u5F55",dot:"err"}:e.lastError?{tone:"error",label:"\u5F02\u5E38",dot:"err"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528",dot:"ok"}:{tone:"ok",label:"\u53EF\u7528",dot:"ok"}}function Se(e){return e.hasRefreshToken?{renewable:!0,label:"\u53EF\u6301\u4E45\u4FDD\u6D3B",tone:"ok",hint:"\u5E26 refresh_token\uFF1A\u63D2\u4EF6\u8FDB\u7A0B\u5E38\u9A7B\u671F\u95F4\u53EF\u81EA\u52A8\u5237\u65B0\u4EE4\u724C\u3001\u957F\u671F\u4FDD\u6D3B\uFF0C\u4E0D\u53D7 30 \u5929\u786C\u8FC7\u671F\u9650\u5236"}:{renewable:!1,label:"\u4EC5 30 \u5929\u6709\u6548",tone:"warn",hint:"\u65E0 refresh_token\uFF08IAM/\u626B\u7801\u4EE4\u724C\uFF09\uFF1A\u4FDD\u6D3B\u53EA\u80FD\u9A8C\u6D3B\u4E0D\u80FD\u7EED\u671F\uFF0C\u7EA6 30 \u5929\u5230\u671F\u540E\u5FC5\u987B\u91CD\u65B0\u767B\u5F55"}}function Ee(e){if(!e)return"\u672A\u77E5\u8D26\u53F7";let n=e.name||e.uid||e.id;return e.remark&&e.phone?`${e.remark} \xB7 ${e.phone}`:e.remark?`${e.remark}\uFF08${n}\uFF09`:e.phone?`${n} \xB7 ${e.phone}`:n}function Gi({auto:e=!0}={}){let[n,t]=(0,k.useState)(null),[r,a]=(0,k.useState)(""),[o,s]=(0,k.useState)(e),l=(0,k.useRef)(!1),d=(0,k.useCallback)(async({force:c=!1}={})=>{if(l.current)return null;l.current=!0,s(!0);try{let u=c?await K("/refresh",{method:"POST"}):await K("/state");return t(u),a(""),u}catch(u){return a(se(u)),null}finally{l.current=!1,s(!1)}},[]);return(0,k.useEffect)(()=>{if(!e)return;d();let c=setInterval(()=>{d()},5*6e4);return c.unref?.(),()=>clearInterval(c)},[e,d]),{state:n,error:r,loading:o,reload:d}}function bo({open:e,onClose:n,onDone:t,initialTab:r="browser"}){let[a,o]=(0,k.useState)(r),[s,l]=(0,k.useState)(!1),[d,c]=(0,k.useState)(null),[u,g]=(0,k.useState)(null),[f,b]=(0,k.useState)(""),[p,v]=(0,k.useState)(""),E=(0,k.useRef)(null),[S,h]=(0,k.useState)(null),[C,I]=(0,k.useState)(""),[O,x]=(0,k.useState)(""),w=(0,k.useRef)(null),[y,D]=(0,k.useState)(""),B=(0,k.useCallback)(()=>{E.current!==null&&(clearInterval(E.current),E.current=null),w.current!==null&&(clearInterval(w.current),w.current=null)},[]),[H,G]=(0,k.useState)(()=>Date.now());(0,k.useEffect)(()=>{if(!S)return;let T=setInterval(()=>G(Date.now()),5e3);return T.unref?.(),()=>clearInterval(T)},[S]);let J=(0,k.useCallback)(()=>{c(null),g(null),b(""),h(null),I(""),x("")},[]);(0,k.useEffect)(()=>(e?(o(r),J()):(B(),u!==null&&K("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null)),B),[e,r,B,J]);let N=(0,k.useCallback)(()=>{B(),u!==null&&K("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null),J(),n()},[n,u,B,J]),z=(0,k.useCallback)(async(T,A="\u767B\u5F55\u6210\u529F")=>{let Q=T?`${T.name||""}${T.phone?`\uFF08${T.phone}\uFF09`:""}`:"";c({kind:"ok",text:`${A}\uFF1A${Q}\uFF0C\u5DF2\u52A0\u5165/\u66F4\u65B0\u5230\u8D26\u53F7\u5217\u8868`}),await t?.()},[t]),_=(0,k.useCallback)(async()=>{l(!0),c(null),b("\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u6388\u6743\u94FE\u63A5\u2026");try{let T=await K("/login/start",{method:"POST"});g(T),b("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u5B8C\u6210\u2026"),B(),E.current=setInterval(async()=>{try{let A=await K(`/login/poll?sessionId=${encodeURIComponent(T.sessionId)}`);A.status==="success"?(B(),g(null),b(""),await z(A.account,"\u6388\u6743\u767B\u5F55\u6210\u529F")):["error","expired","unknown"].includes(A.status)&&(B(),g(null),b(""),c({kind:"error",text:`\u6388\u6743\u767B\u5F55\u5931\u8D25\uFF1A${A.message||A.status}`}))}catch(A){B(),g(null),c({kind:"error",text:`\u67E5\u8BE2\u767B\u5F55\u7ED3\u679C\u5931\u8D25\uFF1A${se(A)}`})}},2e3),E.current.unref?.()}catch(T){c({kind:"error",text:`\u53D1\u8D77\u6388\u6743\u5931\u8D25\uFF1A${se(T)}`})}finally{l(!1)}},[z,B]),R=(0,k.useCallback)(async()=>{if(p.trim()){l(!0),c(null);try{let T=await K("/login/code",{method:"POST",body:{code:p.trim()}});if(T.status!=="success")throw new Error(T.message||"\u6388\u6743\u7801\u6821\u9A8C\u672A\u901A\u8FC7");v(""),await z(T.account,"\u6388\u6743\u7801\u767B\u5F55\u6210\u529F")}catch(T){c({kind:"error",text:`\u6388\u6743\u7801\u767B\u5F55\u5931\u8D25\uFF1A${se(T)}`})}finally{l(!1)}}},[p,z]),j=(0,k.useCallback)(async()=>{l(!0),c(null);try{let T=await K("/login/qr/start",{method:"POST"});h(T),I(await qi.default.toDataURL(T.content,{margin:1,width:200,errorCorrectionLevel:"M"})),x("\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\u767B\u5F55"),B(),w.current=setInterval(async()=>{try{let A=await K(`/login/qr/poll?sessionId=${encodeURIComponent(T.sessionId)}`);A.status==="success"?(B(),h(null),x(""),await z(A.account,"\u626B\u7801\u767B\u5F55\u6210\u529F")):A.status==="expired"||A.status==="error"||A.status==="unknown"?(B(),h(null),x(""),c({kind:"error",text:`\u626B\u7801\u672A\u5B8C\u6210\uFF1A${A.message||A.status}`})):A.message&&x(A.message)}catch(A){B(),x(""),c({kind:"error",text:`\u626B\u7801\u8F6E\u8BE2\u5931\u8D25\uFF1A${se(A)}`})}},T.pollIntervalMs??2e3),w.current.unref?.()}catch(T){c({kind:"error",text:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${se(T)}`})}finally{l(!1)}},[z,B]),M=(0,k.useCallback)(async()=>{l(!0),c(null);try{let T=await K("/accounts/import",{method:"POST",body:{text:y}}),A=T.imported?.length??0,Q=T.failed??[];await K("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await t?.(),A>0?(D(""),c({kind:Q.length>0?"warn":"ok",text:`\u6210\u529F\u5BFC\u5165 ${A} \u4E2A\u8D26\u53F7${Q.length?`\uFF1B\u5931\u8D25 ${Q.length} \u4E2A\uFF1A${Q.map(V=>V.message).join("\uFF1B")}`:""}`})):c({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${Q.map(V=>V.message).join("\uFF1B")||"\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u8D26\u53F7"}`})}catch(T){c({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${se(T)}`})}finally{l(!1)}},[y,t]);return(0,i.jsx)(Qn,{open:e,onOpenChange:T=>{T||N()},title:"\u6DFB\u52A0\u8D26\u53F7",size:"md",footer:(0,i.jsxs)(Z,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(ae,{size:"xs",tone:"muted",children:"\u540C\u4E00\u4E2A\u624B\u673A\u53F7/UID \u91CD\u590D\u767B\u5F55\u4F1A\u81EA\u52A8\u8986\u76D6\u65E7\u51ED\u636E\uFF0C\u4E0D\u4F1A\u91CD\u590D\u5EFA\u53F7"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:N,children:"\u5173\u95ED"})]}),children:(0,i.jsxs)(ue,{gap:"0.8rem",className:"rc-scope",children:[(0,i.jsx)(Yn,{ariaLabel:"\u6DFB\u52A0\u8D26\u53F7\u65B9\u5F0F",value:a,options:[{value:"browser",label:"\u6D4F\u89C8\u5668\u6388\u6743"},{value:"qr",label:"\u5FAE\u4FE1\u626B\u7801"},{value:"import",label:"\u5BFC\u5165\u51ED\u636E JSON"}],onChange:T=>{B(),g(null),h(null),c(null),o(T)}}),a==="browser"?(0,i.jsxs)(ue,{gap:"0.7rem",children:[(0,i.jsx)(ae,{size:"sm",tone:"muted",children:"\u6253\u5F00\u5B98\u65B9\u6388\u6743\u9875\uFF0C\u7528\u624B\u673A\u53F7\u6216\u5FAE\u4FE1\u767B\u5F55\uFF1B\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u8DF3\u56DE\u63D2\u4EF6\uFF0C\u81EA\u52A8\u56DE\u663E\u624B\u673A\u53F7\u3002"}),(0,i.jsxs)(Z,{gap:"0.5rem",wrap:!0,children:[(0,i.jsx)(P,{size:"sm",variant:"primary",loading:s,onClick:()=>{_()},children:u?"\u91CD\u65B0\u53D1\u8D77\u6388\u6743":"\u5F00\u59CB\u6D4F\u89C8\u5668\u6388\u6743"}),u?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(u.authorizeUrl,"_blank","noopener"),children:"\u624B\u52A8\u6253\u5F00\u6388\u6743\u9875"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:()=>{K("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null),B(),g(null),b("\u5DF2\u53D6\u6D88\u672C\u6B21\u6388\u6743")},children:"\u53D6\u6D88"})]}):null]}),f!==""?(0,i.jsx)(Le,{kind:"info",title:f}):null,u?(0,i.jsx)(ae,{mono:!0,size:"xs",wrap:"anywhere",children:u.authorizeUrl}):null,(0,i.jsx)(_e,{title:"\u6388\u6743\u9875\u6253\u4E0D\u5F00\u65F6\uFF1A\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801",children:(0,i.jsxs)(ue,{gap:"0.4rem",children:[(0,i.jsx)(Vn,{rows:2,value:p,spellCheck:!1,placeholder:"\u7C98\u8D34\u56DE\u8C03 URL \u6216\u5176\u4E2D\u7684 code",onChange:T=>v(T.target.value)}),(0,i.jsx)(Z,{children:(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:!p.trim(),loading:s,onClick:()=>{R()},children:"\u63D0\u4EA4\u6388\u6743\u7801"})})]})})]}):null,a==="qr"?(0,i.jsxs)(ue,{gap:"0.6rem",align:"start",children:[(0,i.jsx)(ae,{size:"sm",tone:"muted",children:"\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u901A\u5E38\u53EA\u7B7E\u53D1\u77ED\u671F\u4EE4\u724C\uFF08\u65E0 refresh token\uFF09\uFF0C\u8FC7\u671F\u540E\u9700\u8981\u91CD\u65B0\u626B\u7801\uFF0C\u754C\u9762\u4F1A\u660E\u786E\u6807\u51FA\u300C\u9700\u91CD\u65B0\u767B\u5F55\u300D\u3002"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:s,onClick:()=>{j()},children:S?"\u6362\u4E2A\u4E8C\u7EF4\u7801":"\u83B7\u53D6\u5FAE\u4FE1\u4E8C\u7EF4\u7801"}),S?(0,i.jsxs)(Z,{gap:"0.8rem",align:"center",wrap:!0,children:[C?(0,i.jsx)("img",{src:C,width:180,height:180,alt:"\u5FAE\u4FE1\u767B\u5F55\u4E8C\u7EF4\u7801"}):null,(0,i.jsxs)(ue,{gap:"0.3rem",children:[(0,i.jsx)(ae,{size:"sm",children:O}),(0,i.jsxs)(ae,{size:"xs",tone:"muted",children:[Math.max(0,Math.round((S.expiresAt-H)/1e3))," \u79D2\u5185\u6709\u6548"]})]})]}):null]}):null,a==="import"?(0,i.jsxs)(ue,{gap:"0.5rem",children:[(0,i.jsxs)(ae,{size:"sm",tone:"muted",children:["\u652F\u6301\u672C\u63D2\u4EF6\u5BFC\u51FA\u683C\u5F0F\u3001platform-accounts\uFF08\u542B IAM \u4EE4\u724C\uFF09\u6216\u5355\u4E2A ",'{ "access_token": "..." }',"\u3002\u5BFC\u5165\u540E\u81EA\u52A8\u8865\u53D6\u624B\u673A\u53F7\u3002"]}),(0,i.jsx)(Vn,{rows:6,value:y,spellCheck:!1,placeholder:'[{"credential":{"access_token":"..."}}]',onChange:T=>D(T.target.value)}),(0,i.jsx)(Z,{children:(0,i.jsx)(P,{size:"sm",variant:"primary",loading:s,disabled:y.trim()==="",onClick:()=>{M()},children:"\u5BFC\u5165\u8D26\u53F7"})})]}):null,d?(0,i.jsx)(Le,{kind:d.kind,title:d.text}):null]})})}function xo({account:e,onClose:n,onSaved:t}){let[r,a]=(0,k.useState)(e?.remark||""),[o,s]=(0,k.useState)(!1),[l,d]=(0,k.useState)("");if((0,k.useEffect)(()=>{a(e?.remark||""),d("")},[e]),!e)return null;let c=async u=>{s(!0),d("");try{let g=String(u??"").trim();await K(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"remark",remark:g}}),await t?.(),n()}catch(g){d(se(g))}finally{s(!1)}};return(0,i.jsx)(Qn,{open:!!e,onOpenChange:u=>{u||n()},title:`\u5907\u6CE8 \xB7 ${e.name||e.uid}`,size:"sm",footer:(0,i.jsxs)(Z,{between:!0,gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:o||!e.remark,onClick:()=>{c("")},children:"\u6E05\u9664\u5907\u6CE8"}),(0,i.jsxs)(Z,{gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:o,onClick:n,children:"\u53D6\u6D88"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:o,onClick:()=>{c(r.trim())},children:"\u4FDD\u5B58"})]})]}),children:(0,i.jsxs)(ue,{gap:"0.5rem",children:[(0,i.jsxs)(ae,{size:"sm",tone:"muted",children:["\u624B\u673A\u53F7\uFF1A",e.phone||"\u672A\u83B7\u53D6\u5230","\uFF08\u5907\u6CE8\u7528\u6765\u6807\u8BB0\u662F\u8C01\u7684\u53F7\uFF0C\u6BD4\u5982\u300C\u6211\u7684\u5927\u53F7\u300D\u300C\u540C\u4E8BB\u300D\uFF09"]}),(0,i.jsx)(ze,{value:r,maxLength:60,placeholder:"\u586B\u5199\u4FBF\u4E8E\u8BC6\u522B\u7684\u5907\u6CE8\uFF0C\u6700\u591A 60 \u5B57",onChange:u=>a(u.target.value),onKeyDown:u=>{u.key==="Enter"&&!o&&(u.preventDefault(),c(r.trim()))}}),l?(0,i.jsx)(ae,{size:"sm",tone:"error",children:l}):null]})})}function wo({account:e,state:n,onClose:t,onAction:r,busyAction:a,onRefreshPhone:o,phoneBusy:s}){let[l,d]=(0,k.useState)(null),[c,u]=(0,k.useState)(""),[g,f]=(0,k.useState)("");if(!e)return null;let b=Xt(e),p=e.quota?.packages??[],v=async()=>{u("");try{let S=await K(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"bills"}});d(S.bills??[])}catch(S){u(se(S))}},E=async()=>{u(""),f("");try{let S=await K("/accounts/export",{method:"POST",body:{ids:[e.id]}});f(S.path||"\u5DF2\u5BFC\u51FA")}catch(S){u(`\u5BFC\u51FA\u5931\u8D25\uFF1A${se(S)}`)}};return(0,i.jsx)(Qn,{open:!!e,onOpenChange:S=>{S||t()},title:Ee(e),size:"md",footer:(0,i.jsxs)(Z,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{v()},children:"\u67E5\u770B\u6700\u8FD1\u8D26\u5355"}),(0,i.jsxs)(Z,{gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:s,onClick:()=>{o(e)},children:"\u540C\u6B65\u624B\u673A\u53F7/\u6635\u79F0"}),(0,i.jsx)(P,{size:"sm",variant:"primary",onClick:t,children:"\u5B8C\u6210"})]})]}),children:(0,i.jsxs)(ue,{gap:"0.8rem",className:"rc-scope",children:[(0,i.jsxs)(ue,{gap:"0.35rem",children:[(0,i.jsxs)(Z,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsx)(ge,{tone:b.tone,children:b.label}),(0,i.jsx)(ge,{tone:Se(e).tone,children:Se(e).label}),(0,i.jsx)(ge,{children:e.source}),e.orgCode?(0,i.jsxs)(ge,{tone:"brand",children:["\u4F01\u4E1A ",e.orgCode]}):null]}),(0,i.jsx)(Ie,{label:"\u624B\u673A\u53F7",value:e.phone||"\u4E0A\u6E38\u672A\u8FD4\u56DE\uFF08\u53EF\u586B\u5907\u6CE8\u8BC6\u522B\uFF09"}),(0,i.jsx)(Ie,{label:"\u6635\u79F0 / UID",value:`${e.name||"\u2014"} / ${e.uid||e.id}`}),e.remark?(0,i.jsx)(Ie,{label:"\u5907\u6CE8",value:e.remark}):null,(0,i.jsx)(Ie,{label:"\u4EE4\u724C\u6709\u6548\u671F",value:`${Vi(e.expiresInSec)}\uFF08${Se(e).label}\uFF09`}),(0,i.jsx)(ae,{size:"xs",tone:Se(e).renewable?"muted":"warn",children:Se(e).hint}),e.lastError?(0,i.jsx)(Le,{kind:"error",title:e.lastError}):null]}),(0,i.jsxs)(ue,{gap:"0.4rem",children:[(0,i.jsx)(ae,{size:"sm",weight:"semibold",children:"\u79EF\u5206\u4E0E\u6743\u76CA"}),(0,i.jsx)(Ie,{label:"\u5F53\u524D\u53EF\u7528\u79EF\u5206",value:Ge(e.quota?.balance)}),(()=>{let S=Ki(e.nearestPointsExpiry);return S?(0,i.jsx)(Ie,{label:"\u6700\u65E9\u5230\u671F\u7684\u4E00\u6279\u79EF\u5206",value:S.label}):null})(),e.expiringPoints?(0,i.jsx)(Ie,{label:"3 \u5929\u5185\u4E34\u671F\u79EF\u5206\uFF08\u4F18\u5148\u6D88\u8017\uFF09",value:`${Ge(e.expiringPoints.points)} \u5206`}):null,p.map(S=>(0,i.jsx)(Ie,{label:S.name,value:Ge(S.total)},S.name)),l!==null?l.length>0?(0,i.jsx)(ue,{gap:"0.2rem",children:l.slice(0,6).map((S,h)=>(0,i.jsx)(Ie,{label:S.event||S.type||"\u79EF\u5206\u53D8\u52A8",value:`${S.points>0?"+":""}${S.points}`},`${S.id}-${h}`))}):(0,i.jsx)(ae,{size:"xs",tone:"muted",children:"\u8FD1\u671F\u6682\u65E0\u8D26\u5355\u8BB0\u5F55"}):null,c?(0,i.jsx)(ae,{size:"xs",tone:"error",children:c}):null,g?(0,i.jsx)(Le,{kind:"ok",title:`\u5DF2\u5BFC\u51FA\u5230\u672C\u673A\u6587\u4EF6\uFF1A${g}`}):null]}),(0,i.jsxs)(ue,{gap:"0.4rem",children:[(0,i.jsx)(ae,{size:"sm",weight:"semibold",children:"\u8BE5\u8D26\u53F7\u7EF4\u62A4\u64CD\u4F5C"}),(0,i.jsxs)("div",{className:"rc-modal-actions",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="quota",onClick:()=>r(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="test",onClick:()=>r(e,"test"),children:"\u6D4B\u8BD5\u5BF9\u8BDD"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:a==="keepalive",onClick:()=>r(e,"keepalive"),children:"\u7ACB\u5373\u4FDD\u6D3B"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:a==="refresh",onClick:()=>r(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:a==="mobile-grant",onClick:()=>r(e,"mobile-grant"),children:"\u9886\u79FB\u52A8\u7AEF\u767B\u5F55\u5956\u52B1"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:a==="models",onClick:()=>r(e,"models"),children:"\u5237\u65B0\u6A21\u578B\u76EE\u5F55"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:()=>{E()},children:"\u5BFC\u51FA\u51ED\u636E"})]})]}),(0,i.jsxs)(Z,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="select",onClick:()=>{Promise.resolve(r(e,"select")).then(()=>t())},children:"\u56FA\u5B9A\u7528\u6B64\u8D26\u53F7\uFF08\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF09"}),(0,i.jsxs)(Z,{gap:"0.5rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:a==="toggle",onClick:()=>r(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528\u6B64\u8D26\u53F7":"\u505C\u7528\u6B64\u8D26\u53F7"}),(0,i.jsx)(Bt,{size:"sm",variant:"danger",label:"\u5220\u9664\u8D26\u53F7",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:a==="remove",onConfirm:()=>{Promise.resolve(r(e,"remove")).then(()=>t())}})]})]})]})})}function yo(){return(0,i.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M10.8 2.6l2.6 2.6-7.6 7.6-3.2.6.6-3.2 7.6-7.6zM9.6 3.8l2.6 2.6",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function ko({account:e,overview:n,onTogglePool:t,onEditRemark:r}){let a=Xt(e),o=e.inPool!==!1,s=e.remark||e.name||e.uid||e.id,l=n?.calendar;return(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{className:"rc-id-line",children:[(0,i.jsx)("input",{type:"checkbox",checked:o,"aria-label":`\u52FE\u9009 ${Ee(e)} \u53C2\u4E0E\u8D26\u53F7\u6C60`,onChange:d=>t(e,d.target.checked)}),(0,i.jsx)("span",{className:`rc-dot ${a.dot==="ok"?"rc-dot-ok":a.dot==="warn"?"rc-dot-warn":a.dot==="err"?"rc-dot-err":""}`,title:a.label}),(0,i.jsx)("span",{className:"rc-name",title:e.name,children:s}),(0,i.jsx)("button",{type:"button",className:"rc-pencil",title:"\u7F16\u8F91\u5907\u6CE8","aria-label":`\u7F16\u8F91\u5907\u6CE8 ${s}`,onClick:()=>r(e),children:(0,i.jsx)(yo,{})})]}),(0,i.jsxs)("div",{className:"rc-id-line",children:[e.phone?(0,i.jsx)("span",{className:"rc-phone",children:e.phone}):(0,i.jsx)("span",{className:"rc-faint",children:"\u672A\u83B7\u53D6\u624B\u673A\u53F7"}),e.remark&&e.name?(0,i.jsxs)("span",{className:"rc-faint",children:["\xB7 ",e.name]}):null,ln(e)?(0,i.jsx)(ge,{tone:"error",children:"\u9700\u91CD\u65B0\u767B\u5F55"}):e.disabled?(0,i.jsx)(ge,{tone:"default",children:"\u5DF2\u505C\u7528"}):null]})]})}function So({settings:e,state:n,error:t,loading:r,reload:a,busyMap:o,onAccountAction:s,onBatchRun:l,onTogglePool:d,onPool:c,onKeepAlive:u,notice:g,setNotice:f,setBusyMap:b,overviewMap:p,onRefreshOverview:v,overviewLoading:E,accountsBatchTask:S,setAccountsBatch:h}){let C=n?.accounts??[],I=n?.totals??{points:0,accounts:0,usable:0},O=e.value.accounts?.autoKeepAlive!==!1,x=n?.pool?.poolEnabled!==!1,[w,y]=(0,k.useState)(!1),[D,B]=(0,k.useState)("browser"),[H,G]=(0,k.useState)(""),[J,N]=(0,k.useState)(""),[z,_]=(0,k.useState)(""),j=C.filter(m=>m.inPool!==!1).map(m=>m.id),M=C.length>0&&j.length===C.length,[T,A]=(0,k.useState)(!1),Q=async m=>{let $=C.filter(q=>m?q.inPool===!1:q.inPool!==!1).map(q=>q.id);if($.length!==0){A(!0);try{await K("/accounts/batch",{method:"POST",body:{ids:$,action:m?"in-pool":"out-pool"}}),await a()}catch(q){f({kind:"error",text:`\u6279\u91CF\u52FE\u9009\u5931\u8D25\uFF1A${se(q)}`})}finally{A(!1)}}},V=C.find(m=>m.id===H)||null,de=C.find(m=>m.id===J)||null,Me=(0,k.useCallback)(async m=>{_(m.id);try{let $=await K(`/account/${encodeURIComponent(m.id)}`,{method:"POST",body:{action:"sync-info"}});$.account?.phone?f({kind:"ok",text:`\u5DF2\u83B7\u53D6\u624B\u673A\u53F7\uFF1A${$.account.phone}`}):f({kind:"warn",text:"\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u624B\u673A\u53F7\uFF0C\u8BF7\u7528\u300C\u5907\u6CE8\u300D\u6807\u8BB0\u8BE5\u8D26\u53F7"}),await a({force:!0})}catch($){f({kind:"error",text:`\u540C\u6B65\u5931\u8D25\uFF08\u53EF\u80FD\u9700\u91CD\u65B0\u767B\u5F55\uFF09\uFF1A${se($)}`})}finally{_("")}},[a,f]),L=async m=>{await l([m.id],`\u6B63\u5728\u7ED9\u300C${Ee(m)}\u300D\u6267\u884C\u793E\u533A\u6253\u5361\u2026`)},W=m=>m.disabled?(0,i.jsxs)(Z,{gap:"0.4rem",align:"center",wrap:!0,children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u5DF2\u505C\u7528\uFF0C\u4E0D\u53C2\u4E0E\u8BF7\u6C42"}),(0,i.jsxs)(ge,{tone:Se(m).tone,title:Se(m).hint,children:[Se(m).label,Se(m).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}):m.modelForbidden||/模型权限受限|模型调用被拒|200114/.test(String(m.lastError||""))?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u6A21\u578B\u6743\u9650\u53D7\u9650\uFF0C\u9700\u91CD\u65B0\u767B\u5F55"}):ln(m)?(0,i.jsx)("span",{className:"rc-err-text",title:m.lastError||"",children:m.expiresInSec<=0?"\u4EE4\u724C\u5DF2\u8FC7\u671F \xB7 \u9700\u91CD\u65B0\u767B\u5F55":(m.lastError||"\u9700\u91CD\u65B0\u767B\u5F55").slice(0,34)}):m.lastError?(0,i.jsx)("span",{className:"rc-warn-text",title:m.lastError,children:m.lastError.slice(0,34)}):(0,i.jsxs)(Z,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u2713 \u53EF\u7528",m.lastAliveAt?` \xB7 \u4FDD\u6D3B\u4E8E ${Jt(m.lastAliveAt*1e3)}`:""]}),(0,i.jsxs)(ge,{tone:Se(m).tone,title:Se(m).hint,children:[Se(m).label,Se(m).renewable?"":"\xB7\u5230\u671F\u9700\u91CD\u767B"]})]}),le=m=>{let $=p[m.id],q=$?.daily,Y=$?.calendar;return(0,i.jsxs)("div",{className:"rc-stamps",children:[(0,i.jsxs)("span",{children:["\u6253\u5361\uFF1A",Y===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):Y.done?(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",Y.consecutiveDays?` ${Y.consecutiveDays}\u5929`:""]}):Y.activityStatus==="active"?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,i.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u59CB/\u5DF2\u7ED3\u675F"})]}),(0,i.jsxs)("span",{children:["\u7B7E\u5230\uFF1A",q===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):q.status==="claimed"?(0,i.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886"}):q.claimable?(0,i.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886",q.points||300]}):(0,i.jsx)("span",{className:"rc-faint",children:"\u4E0D\u53EF\u9886"})]})]})};return(0,i.jsxs)(ue,{gap:"0.9rem",className:"rc-wrap",children:[t!==""?(0,i.jsx)(Le,{kind:"error",title:`\u8BFB\u53D6\u8D26\u53F7\u5931\u8D25\uFF1A${t}`}):null,(0,i.jsx)("div",{className:"rc-card rc-card-tint",children:(0,i.jsxs)(ue,{gap:"0.6rem",children:[(0,i.jsxs)(Z,{between:!0,wrap:!0,align:"center",gap:"0.6rem",children:[(0,i.jsxs)(Z,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,i.jsx)(ke,{checked:x,"aria-label":"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7",onChange:m=>c({enabled:m})}),(0,i.jsx)("span",{className:"rc-title",children:"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7"}),(0,i.jsx)(ge,{tone:x?"brand":"default",children:x?"\u81EA\u52A8\u6311\u53F7":"\u56FA\u5B9A\u5F53\u524D\u9009\u7528"}),n?.effective?.id?(()=>{let m=C.find($=>$.id===n.effective.id);return(0,i.jsxs)("span",{className:"rc-faint",title:n.effective.reason||"",children:["\u4E0B\u6B21\u9009\u4E2D\uFF1A",m?.remark||m?.name||n.effective.id]})})():null]}),(0,i.jsxs)(Z,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsxs)(ge,{tone:"ok",children:["\u53EF\u6301\u4E45\u4FDD\u6D3B ",C.filter(m=>m.hasRefreshToken).length]}),(0,i.jsxs)(ge,{tone:"warn",children:["\u4EC5 30 \u5929\u6709\u6548 ",C.filter(m=>!m.hasRefreshToken).length]}),(0,i.jsxs)(ae,{size:"xs",tone:"muted",children:[Ge(I.points)," \u5206 \xB7 ",I.usable,"/",I.accounts," \u53EF\u7528"]})]})]}),(0,i.jsx)(ae,{size:"sm",tone:"muted",children:x?"\u5F00\u542F\u540E\u6BCF\u6B21\u8BF7\u6C42\u5728\u52FE\u9009\u4E86\u300C\u53C2\u4E0E\u8D26\u53F7\u6C60\u300D\u7684\u53EF\u7528\u8D26\u53F7\u91CC\u81EA\u52A8\u8F6E\u6362\uFF1B\u5173\u95ED\u540E\u56FA\u5B9A\u7528\u4F60\u9009\u4E2D\u7684\u90A3\u4E2A\u8D26\u53F7\u3002":"\u5DF2\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF1A\u56FA\u5B9A\u4F7F\u7528\u300C\u5F53\u524D\u9009\u7528\u300D\u8D26\u53F7\u3002"}),(0,i.jsxs)(Z,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsxs)(Z,{gap:"0.5rem",align:"center",children:[(0,i.jsx)(ke,{checked:O,"aria-label":"\u81EA\u52A8\u4FDD\u6D3B",onChange:async m=>{await e.setField("accounts",{...e.value.accounts??Oe.accounts,autoKeepAlive:m}),await a()}}),(0,i.jsx)(ae,{size:"sm",children:"\u4EE4\u724C\u81EA\u52A8\u4FDD\u6D3B"}),(0,i.jsxs)("span",{className:"rc-faint",children:["\u6BCF ",e.value.accounts?.keepAliveMinutes??30," \u5206\u949F \xB7 \u4EC5\u5BF9\u53EF\u6301\u4E45\u4FDD\u6D3B\u8D26\u53F7\u751F\u6548"]})]}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:!O,loading:o.__keepalive,onClick:u,children:"\u7ACB\u5373\u4FDD\u6D3B\u5168\u90E8"})]})]})}),(0,i.jsxs)("div",{children:[(0,i.jsxs)("div",{className:"rc-list-head",children:[(0,i.jsxs)("div",{children:[(0,i.jsxs)("div",{className:"rc-title",children:["\u672C\u6C60\u8D26\u53F7\uFF08",C.length,"\uFF09"]}),(0,i.jsx)("div",{className:"rc-sub",children:"\u52FE\u9009\u6846\u540C\u65F6\u51B3\u5B9A\u300C\u53C2\u4E0E\u8F6E\u6362\u300D\u548C\u300C\u4E0B\u65B9\u6279\u91CF\u64CD\u4F5C\u300D\u7684\u8D26\u53F7\u96C6\u5408"})]}),(0,i.jsxs)(Z,{gap:"0.4rem",wrap:!0,align:"center",children:[(0,i.jsx)(P,{size:"sm",variant:"primary",onClick:()=>{B("browser"),y(!0)},children:"\u6DFB\u52A0\u8D26\u53F7"}),(0,i.jsxs)(ae,{size:"sm",tone:"muted",children:["\u5DF2\u52FE ",j.length," / ",C.length]}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:T,onClick:()=>{Q(!M)},children:M?"\u5168\u4E0D\u9009":"\u5168\u9009"})]})]}),(0,i.jsxs)("div",{className:"rc-batch-bar",children:[(0,i.jsxs)("div",{className:"rc-batch-left",children:[(0,i.jsx)(P,{size:"sm",variant:"primary",disabled:C.length===0||j.length===0||!!o.__batchTest,loading:!!o.__batchCheckin,onClick:()=>l(j,"\u6B63\u5728\u6309\u8D26\u53F7\u9010\u4E2A\u6267\u884C\u7B7E\u5230\u4E0E\u793E\u533A\u6253\u5361\u2026"),children:"\u7B7E\u5230\u52FE\u9009\u7684\u8D26\u53F7"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:C.length===0||j.length===0||!!o.__batchCheckin,loading:!!o.__batchTest,onClick:()=>l(j,null,"test"),children:"\u6D4B\u8BD5\u52FE\u9009\u7684\u8D26\u53F7"})]}),(0,i.jsxs)("div",{className:"rc-batch-right",children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:E,onClick:v,children:"\u5237\u65B0\u72B6\u6001"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r,onClick:()=>{a({force:!0})},children:"\u540C\u6B65\u79EF\u5206"})]})]}),o.__batchCheckin&&o.__progressText?(0,i.jsx)(Le,{kind:"info",title:o.__progressText}):null,S?(0,i.jsx)(ji,{task:S,onTaskUpdate:m=>h(m),onRefreshAfter:async()=>{await a({force:!0}),await v()}}):null,C.length===0?(0,i.jsx)(yn,{title:"\u8FD8\u6CA1\u6709\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u70B9\u4E0B\u65B9\u300C\u6DFB\u52A0\u8D26\u53F7\u300D\u7528\u6D4F\u89C8\u5668\u6388\u6743\u6216\u5FAE\u4FE1\u626B\u7801\u767B\u5F55\u4E00\u6B21\uFF0C\u624B\u673A\u53F7\u4F1A\u81EA\u52A8\u663E\u793A\u5728\u8D26\u53F7\u884C\u91CC\u3002"}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"rc-legend",children:[(0,i.jsx)("span",{children:"\u8D26\u53F7\uFF08\u52FE\u9009\u53C2\u4E0E\u8F6E\u6362\u4E0E\u6279\u91CF\u7B7E\u5230\uFF09"}),(0,i.jsx)("span",{children:"\u72B6\u6001 \xB7 \u4ECA\u65E5\u6253\u5361/\u7B7E\u5230 \xB7 \u64CD\u4F5C"})]}),(0,i.jsx)("div",{className:"rc-table rc-table-attached",children:C.map(m=>{let $=m.quota?.balance,q=p[m.id]?.calendar,Y=!1;return(0,i.jsxs)("div",{className:`rc-row${n?.pool?.selectedId===m.id?" rc-row-selected":""}${m.disabled?" rc-row-disabled":""}`,children:[(0,i.jsx)(ko,{account:m,overview:p[m.id],onTogglePool:d,onEditRemark:re=>N(re.id)}),(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("span",{className:"rc-pts",children:Ge($)})," ",(0,i.jsx)("span",{className:"rc-faint",children:"\u5206"})]}),(0,i.jsxs)("div",{className:m.expiresInSec<=0?"rc-err-text":m.hasRefreshToken?"rc-faint":"rc-warn-text",title:Se(m).hint,children:["\u4EE4\u724C ",Vi(m.expiresInSec)]}),(()=>{let re=Ki(m.nearestPointsExpiry);return re?(0,i.jsxs)("div",{className:re.expiringSoon?"rc-warn-text":"rc-faint",title:re.label,children:[re.shortLabel,re.expiringSoon?" \xB7 \u4F18\u5148\u82B1":""]}):null})()]}),(0,i.jsxs)("div",{className:"rc-cell",children:[W(m),le(m)]}),(0,i.jsxs)("div",{className:"rc-row-actions",children:[ln(m)?(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{B("browser"),y(!0)},children:"\u91CD\u65B0\u767B\u5F55"}):null,Zn(m,q)?(0,i.jsx)(P,{size:"sm",variant:q?.done?"ghost":"subtle",disabled:m.disabled||q?.done||!!o.__batchCheckin||S?.status==="running",loading:o.__rowCheckinId===m.id||S?.status==="running"&&(S.items||[]).some(re=>re.accountId===m.id&&!re.done),title:`\u7ED9 ${Ee(m)} \u6267\u884C\u793E\u533A\u6253\u5361`,onClick:()=>{L(m)},children:q?.done?"\u5DF2\u6253\u5361":"\u6253\u5361"}):null,(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:m.disabled||!!o.__batchTest,loading:o[`${m.id}:test`]===!0,onClick:()=>s(m,"test"),children:"\u6D4B\u8BD5"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:()=>G(m.id),children:"\u8BE6\u60C5"})]})]},m.id)})})]}),(0,i.jsxs)("div",{className:"rc-bottom-bar",children:[(0,i.jsxs)(Z,{gap:"0.4rem",wrap:!0,children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{B("qr"),y(!0)},children:"\u5FAE\u4FE1\u626B\u7801"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{B("import"),y(!0)},children:"\u5BFC\u5165\u8D26\u53F7"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:o.__adopt,onClick:async()=>{b(m=>({...m,__adopt:!0}));try{let $=(await K("/accounts/adopt-desktop",{method:"POST"})).account;await K("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),f({kind:"ok",text:`\u5DF2\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\uFF1A${$?.name||""}${$?.phone?`\uFF08${$.phone}\uFF09`:""}`}),await a({force:!0})}catch(m){f({kind:"error",text:`\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165\u5931\u8D25\uFF1A${se(m)}`})}finally{b(m=>({...m,__adopt:!1}))}},children:"\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165"}),(0,i.jsx)(P,{size:"sm",variant:"subtle",onClick:()=>{(async()=>{try{let m=await K("/accounts/export",{method:"POST",body:{}});f({kind:"ok",text:`\u5DF2\u5BFC\u51FA ${m.count} \u4E2A\u8D26\u53F7\u5230\u672C\u673A\uFF1A${m.path}`})}catch(m){f({kind:"error",text:`\u5BFC\u51FA\u5931\u8D25\uFF1A${se(m)}`})}})()},children:"\u5BFC\u51FA\u8D26\u53F7"})]}),(0,i.jsx)(ae,{size:"xs",tone:"muted",children:r?"\u540C\u6B65\u4E2D\u2026":Jt(n?.lastSyncAt)})]})]}),(0,i.jsx)(bo,{open:w,initialTab:D,onClose:()=>y(!1),onDone:async()=>{await K("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await a({force:!0}),await v()}}),(0,i.jsx)(xo,{account:de,onClose:()=>N(""),onSaved:async()=>{await a()}}),(0,i.jsx)(wo,{account:V,state:n,busyMap:o,busyAction:V&&Object.keys(o).find(m=>m.startsWith(`${V.id}:`)&&o[m])?.split(":")[1]||"",onClose:()=>G(""),onAction:s,onRefreshPhone:Me,phoneBusy:!!(V&&z===V.id)})]})}function Co({state:e,reload:n,settings:t,setNotice:r}){let a=e?.accounts??[],[o,s]=(0,k.useState)({accounts:[],auto:null}),[l,d]=(0,k.useState)(!1),[c,u]=(0,k.useState)(""),[g,f]=(0,k.useState)(""),b=Te(t,"accounts"),p="2026-winter",v=(0,k.useCallback)(async({silent:N=!1}={})=>{N||d(!0);try{s(await K(`/checkin/overview?activityCode=${encodeURIComponent(p)}`))}catch(z){N||r?.({kind:"error",text:`\u8BFB\u53D6\u72B6\u6001\u5931\u8D25\uFF1A${se(z)}`})}finally{N||d(!1)}},[r]),{task:E,watch:S,setTask:h}=Fi(async N=>{await v({silent:!0}),await n({force:!0});let z=Number(N?.skippedCount||0);r?.(null)});(0,k.useEffect)(()=>{v()},[v]),(0,k.useEffect)(()=>{let N=!1;return K("/checkin/batch-status").then(z=>{!N&&z?.task&&z.task.status==="running"&&S(z.task.taskId)}).catch(()=>null),()=>{N=!0}},[S]);let C=(0,k.useCallback)(async(N=null,z="community")=>{let _=N&&N.length===1?`${N[0]}:${z}`:`__all:${z}`;u(_),r?.(null);try{let R=await K("/checkin/batch",{method:"POST",body:{accountIds:N||null,activityCode:p,includeDaily:!1}});R.ok?R.taskId&&(h(R.task||null),S(R.taskId)):(r?.({kind:"info",text:R.message||"\u5DF2\u8DF3\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"}),await v({silent:!0}),await n({force:!0}))}catch(R){r?.({kind:"error",text:`\u542F\u52A8\u5931\u8D25\uFF1A${se(R)}`})}finally{u("")}},[r,h,S,v,n]),I=(0,k.useCallback)(async(N=null)=>{let z=N&&N.length===1?`${N[0]}:daily`:"__all:daily";u(z),r?.(null);try{let R=(await K("/checkin/desktop-auto",{method:"POST",body:{accountIds:N||null,includeDaily:!0,includeCommunity:!1,force:!0}})).results||[],j=R.filter(T=>T.daily?.status==="claimed").length,M=R.filter(T=>T.daily?.status==="need-captcha"||T.daily&&!T.daily.ok).length;r?.({kind:M?"warn":"ok",text:R.length===0?"\u5F53\u524D\u6CA1\u6709\u9700\u8981\u9886\u53D6\u79EF\u5206\u7684\u8D26\u53F7":`\u79EF\u5206\u7B7E\u5230\uFF1A${j} \u4E2A\u5DF2\u9886${M?`\uFF0C${M} \u4E2A\u9700\u624B\u52A8\u8FC7\u9A8C\u8BC1\u7801\u9886\u53D6`:""}`}),await v({silent:!0}),await n()}catch(_){r?.({kind:"error",text:`\u79EF\u5206\u7B7E\u5230\u5931\u8D25\uFF1A${se(_)}`})}finally{u("")}},[n,v,r]),O=async(N,z)=>{u(`${N.id}:captcha`);try{let _=await K(`/account/${encodeURIComponent(N.id)}`,{method:"POST",body:{action:"claim-daily",captchaParam:z||""}});r?.({kind:_.status==="claimed"?"ok":"warn",text:`${Ee(N)}\uFF1A${_.message}`}),await v({silent:!0}),await n({force:!0})}catch(_){r?.({kind:"error",text:`${Ee(N)} \u9886\u53D6\u5931\u8D25\uFF1A${se(_)}`})}finally{u("")}},x=(0,k.useMemo)(()=>{let N={};for(let z of o.accounts||[])N[z.id]=z;return N},[o]),w=(0,k.useMemo)(()=>{let N={};if(E)for(let z of E.items||[])N[z.accountId]=z;return N},[E]),y=a.filter(N=>!N.disabled),D=y.length,B=a.filter(N=>x[N.id]?.calendar?.done).length,H=a.filter(N=>x[N.id]?.daily?.status==="claimed").length,G=y.filter(N=>Zn(N,x[N.id]?.calendar)&&x[N.id]?.calendar?.done===!1).map(N=>N.id),J=E?.status==="running";return(0,i.jsxs)(ue,{gap:"0.9rem",className:"rc-wrap",children:[(0,i.jsx)("div",{className:"rc-card rc-card-tint",children:(0,i.jsxs)(ue,{gap:"0.8rem",children:[(0,i.jsxs)(Z,{between:!0,wrap:!0,align:"center",gap:"0.6rem",children:[(0,i.jsxs)("div",{className:"rc-kpi-row",children:[(0,i.jsxs)("div",{className:"rc-kpi",children:[(0,i.jsxs)("span",{className:"rc-kpi-num",children:[B,(0,i.jsxs)("span",{style:{fontSize:13,fontWeight:400,color:"var(--rc-muted)"},children:[" / ",D]})]}),(0,i.jsx)("span",{className:"rc-kpi-label",children:"\u793E\u533A\u6253\u5361\u5DF2\u5B8C\u6210"})]}),(0,i.jsx)("div",{className:"rc-kpi-sep"}),(0,i.jsxs)("div",{className:"rc-kpi",children:[(0,i.jsxs)("span",{className:"rc-kpi-num",children:[H,(0,i.jsxs)("span",{style:{fontSize:13,fontWeight:400,color:"var(--rc-muted)"},children:[" / ",D]})]}),(0,i.jsx)("span",{className:"rc-kpi-label",children:"\u6BCF\u65E5\u79EF\u5206\u5DF2\u9886"})]})]}),(0,i.jsxs)(Z,{gap:"0.4rem",wrap:!0,children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:l,onClick:()=>{v()},children:"\u5237\u65B0\u72B6\u6001"}),G.length>0?(0,i.jsx)(P,{size:"sm",variant:"primary",loading:J||c==="__all:community",onClick:()=>{C(G,"community")},children:J?"\u6253\u5361\u4E2D\u2026":`\u4E00\u952E\u6253\u5361\uFF08${G.length} \u4E2A\u672A\u6253\u5361\uFF09`}):null]})]}),(0,i.jsxs)(Z,{gap:"0.8rem",wrap:!0,align:"center",children:[(0,i.jsxs)(Z,{gap:"0.4rem",align:"center",children:[(0,i.jsx)(ke,{checked:b.autoWinterCheckin===!0,"aria-label":"\u81EA\u52A8\u793E\u533A\u6253\u5361",onChange:N=>{t.setField("accounts",{...b,autoWinterCheckin:N})}}),(0,i.jsx)(ae,{size:"xs",tone:"muted",children:"\u81EA\u52A8\u793E\u533A\u6253\u5361"})]}),(0,i.jsxs)(Z,{gap:"0.4rem",align:"center",children:[(0,i.jsx)(ke,{checked:b.autoDailyCheckin!==!1,"aria-label":"\u81EA\u52A8\u79EF\u5206\u7B7E\u5230",onChange:N=>{t.setField("accounts",{...b,autoDailyCheckin:N})}}),(0,i.jsx)(ae,{size:"xs",tone:"muted",children:"\u81EA\u52A8\u79EF\u5206\u7B7E\u5230"})]}),(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:c==="__all:daily",disabled:D===0||c!=="",onClick:()=>{I(null)},children:"\u9886\u53D6\u5168\u90E8\u79EF\u5206"})]})]})}),(0,i.jsx)(ji,{task:E,onTaskUpdate:N=>h(N),onRefreshAfter:async()=>{await v({silent:!0}),await n({force:!0})}}),a.length===0?(0,i.jsx)(yn,{title:"\u8FD8\u6CA1\u6709\u8D26\u53F7",description:"\u5148\u5230\u300C\u8D26\u53F7\u300D\u6807\u7B7E\u6DFB\u52A0\u8D26\u53F7\uFF0C\u8FD9\u91CC\u4F1A\u5217\u51FA\u6BCF\u4E2A\u8D26\u53F7\u7684\u4ECA\u65E5\u6253\u5361\u4E0E\u79EF\u5206\u72B6\u6001\u3002"}):(0,i.jsxs)("div",{className:"rc-checkin-grid",children:[(0,i.jsxs)("div",{className:"rc-checkin-head",children:[(0,i.jsx)("span",{children:"\u8D26\u53F7"}),(0,i.jsx)("span",{children:"\u4ECA\u65E5\u6253\u5361\u4E0E\u79EF\u5206"}),(0,i.jsx)("span",{style:{textAlign:"right"},children:"\u64CD\u4F5C"})]}),a.map(N=>{let z=x[N.id],_=z?.calendar,R=z?.daily,j=w[N.id],M=!!(j&&!j.done),T=!N.disabled&&ln(N)&&!N.expiresAtExpired&&!(N.expiresInSec<=0)&&(N.modelForbidden||/模型权限受限|模型调用被拒|200114/.test(String(N.lastError||""))),A=Zn(N,_)&&!_?.done;return(0,i.jsxs)("div",{className:"rc-checkin-row",children:[(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{className:"rc-id-line",children:[(0,i.jsx)("span",{className:"rc-name",title:N.name,children:N.remark||N.name||N.id}),N.disabled?(0,i.jsx)(ge,{tone:"default",children:"\u5DF2\u505C\u7528"}):null]}),(0,i.jsx)("span",{className:"rc-phone",children:N.phone||"\u672A\u83B7\u53D6\u624B\u673A\u53F7"})]}),(0,i.jsxs)("div",{className:"rc-cell",children:[(0,i.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"4px 14px",alignItems:"center"},children:[(0,i.jsxs)("span",{children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u793E\u533A "}),_===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u8BFB\u53D6\u4E2D\u2026"}):_.done?(0,i.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",_.consecutiveDays?`\uFF08\u8FDE ${_.consecutiveDays} \u5929\uFF09`:""]}):_.activityStatus==="active"?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u672A\u6253\u5361"}):(0,i.jsx)("span",{className:"rc-faint",children:"\u6D3B\u52A8\u672A\u5F00\u653E"})]}),(0,i.jsxs)("span",{children:[(0,i.jsx)("span",{className:"rc-faint",children:"\u79EF\u5206 "}),R===void 0?(0,i.jsx)("span",{className:"rc-faint",children:"\u2026"}):R.status==="claimed"?(0,i.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u9886 300"}):R.claimable?(0,i.jsxs)("span",{className:"rc-warn-text",children:["\u53EF\u9886 ",R.points||300]}):(0,i.jsx)("span",{className:"rc-faint",children:"\u4E0D\u53EF\u9886"})]})]}),j?(0,i.jsxs)("span",{style:{color:j.done?j.ok?"var(--rc-ok)":"var(--rc-warn)":"var(--rc-muted)"},title:j.message,children:[M&&(0,i.jsx)("span",{className:"rc-dot rc-dot-ok rc-dot-pulse",style:{marginRight:5}}),j.ok&&j.message?.includes("\u4ECA\u5929\u5DF2\u6253\u5361")?"\u5DF2\u6253\u5361":j.message]}):T?(0,i.jsx)("span",{className:"rc-warn-text",children:"\u5DF2\u8DF3\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"}):null]}),(0,i.jsxs)("div",{className:"rc-row-actions",children:[A?(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:M,loading:M,onClick:()=>{C([N.id],"community")},children:M?"\u6253\u5361\u4E2D\u2026":"\u540E\u53F0\u6253\u5361"}):null,R?.claimable&&!N.disabled?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",loading:c===`${N.id}:daily`,disabled:c!==""||J,onClick:()=>{I([N.id])},children:"\u9886\u79EF\u5206"}),g!==N.id?(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:c!=="",onClick:()=>f(N.id),children:"\u624B\u52A8\u586B\u7801"}):(0,i.jsx)(No,{onSubmit:Q=>{f(""),O(N,Q)},onCancel:()=>f(""),disabled:c!==""})]}):null]})]},N.id)})]})]})}function No({onSubmit:e,onCancel:n,disabled:t}){let[r,a]=(0,k.useState)("");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ze,{value:r,placeholder:"captcha_param",onChange:o=>a(o.target.value)}),(0,i.jsxs)(Z,{gap:"0.25rem",children:[(0,i.jsx)(P,{size:"sm",variant:"subtle",disabled:t||!r.trim(),onClick:()=>e(r),children:"\u63D0\u4EA4"}),(0,i.jsx)(P,{size:"sm",variant:"ghost",onClick:n,children:"\u53D6\u6D88"})]})]})}function $i(e){return e?e>=1048576?`${+(e/1048576).toFixed(2)}M`:e>=1e6&&e%1e6===0?`${e/1e6}M`:`${Math.round(e/1e3)}k`:"\u2014"}var To={none:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\uFF09",minimal:"\u6781\u7B80 Minimal",low:"\u4F4E Low",medium:"\u4E2D Medium",high:"\u9AD8 High",xhigh:"\u6700\u9AD8 Max"};function Eo({settings:e,state:n,reload:t,loading:r,setNotice:a}){let[o,s]=(0,k.useState)(""),[l,d]=(0,k.useState)(null),[c,u]=(0,k.useState)(!1),g=n?.models??[],f=(0,k.useMemo)(()=>({...e.value.catalog??Oe.catalog,...n?.catalogConfig??{}}),[e.value.catalog,n?.catalogConfig]),b=e.value.generation?.defaultEffort??"";(0,k.useEffect)(()=>{d({disabledModels:[...f.disabledModels??[]],contextWindowOverride:Number(f.contextWindowOverride??0)||0,modelContextWindows:{...f.modelContextWindows??{}},modelEfforts:{...f.modelEfforts??{}},globalEffort:b})},[f.disabledModels,f.contextWindowOverride,f.modelContextWindows,f.modelEfforts,b]);let p=l??{disabledModels:[...f.disabledModels??[]],contextWindowOverride:Number(f.contextWindowOverride??0)||0,modelContextWindows:{...f.modelContextWindows??{}},modelEfforts:{...f.modelEfforts??{}},globalEffort:b},v=(0,k.useMemo)(()=>JSON.stringify({d:[...p.disabledModels??[]].sort(),c:p.contextWindowOverride||0,m:p.modelContextWindows||{},e:p.modelEfforts||{},g:p.globalEffort||""})!==JSON.stringify({d:[...f.disabledModels??[]].sort(),c:Number(f.contextWindowOverride??0)||0,m:f.modelContextWindows||{},e:f.modelEfforts||{},g:b||""}),[p,f]),E=x=>d(w=>({...w??p,...x})),S=x=>p.disabledModels.includes(x),h=x=>{let w=Number(p.modelContextWindows?.[x.id]);return w>0?w:p.contextWindowOverride>0?p.contextWindowOverride:x.upstreamContextWindow??x.contextWindow??0},C=async()=>{u(!0);try{let x={...e.value.catalog??Oe.catalog,disabledModels:p.disabledModels,contextWindowOverride:Number(p.contextWindowOverride||0),modelContextWindows:p.modelContextWindows||{},modelEfforts:p.modelEfforts||{}},w={...e.value.generation??Oe.generation,defaultEffort:p.globalEffort||""};if(await e.update({catalog:x,generation:w})===!1)throw new Error("\u4FDD\u5B58\u88AB\u5BBF\u4E3B\u62D2\u7EDD\uFF08\u8BF7\u67E5\u770B\u9519\u8BEF\u63D0\u793A\uFF09");d(null),await t({force:!0}),a?.({kind:"ok",text:"\u6A21\u578B\u52FE\u9009\u3001\u4E0A\u4E0B\u6587\u4E0E\u63A8\u7406\u5F3A\u5EA6\u5DF2\u4FDD\u5B58\u5E76\u7ACB\u5373\u751F\u6548\uFF08DSH \u6A21\u578B\u9009\u62E9\u5668\u5DF2\u540C\u6B65\uFF09"})}catch(x){a?.({kind:"error",text:`\u4FDD\u5B58\u5931\u8D25\uFF1A${se(x)}`})}finally{u(!1)}},I=x=>{if(x===0){E({contextWindowOverride:0,modelContextWindows:{}});return}let w={};for(let y of g)w[y.id]=x;E({contextWindowOverride:x,modelContextWindows:w})},O=(0,k.useMemo)(()=>new Map(g.map(x=>[x.id,x])),[g]);return(0,i.jsxs)(ue,{gap:"0.6rem",children:[v?(0,i.jsxs)("div",{className:"rc-bottom-bar",style:{position:"sticky",top:0,zIndex:5,background:"var(--rc-surface)"},children:[(0,i.jsx)(ae,{size:"sm",children:"\u6709\u672A\u4FDD\u5B58\u7684\u6A21\u578B\u914D\u7F6E\u66F4\u6539"}),(0,i.jsxs)(Z,{gap:"0.4rem",children:[(0,i.jsx)(P,{size:"sm",variant:"ghost",disabled:c,onClick:()=>d(null),children:"\u653E\u5F03\u66F4\u6539"}),(0,i.jsx)(P,{size:"sm",variant:"primary",loading:c,onClick:()=>{C()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,(0,i.jsxs)(_e,{title:"\u76EE\u5F55",children:[(0,i.jsx)(be,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:"\u8BFB\u5B98\u65B9 model_catalog\uFF1B\u53D6\u6D88\u52FE\u9009\u53EA\u628A\u8BE5\u6A21\u578B\u4ECE DSH \u6A21\u578B\u9009\u62E9\u5668\u9690\u85CF\uFF0C\u4E0D\u4F1A\u4ECE\u672C\u5217\u8868\u6D88\u5931\u3002",note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,i.jsx)(P,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,i.jsx)(be,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u76EE\u5F55\uFF1B\u5173\u95ED\u540E DSH \u4F1A\u81EA\u5DF1\u628A\u56FE\u8F6C\u6210\u5360\u4F4D\u6587\u672C\u3002",busy:e.isPending("images"),control:(0,i.jsx)(Yn,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:x=>{e.update({images:{...e.value.images??Oe.images,mode:x}})}})}),(0,i.jsx)(be,{title:"\u5217\u51FA\u5185\u90E8\u6A21\u578B",sub:!0,description:"\u4E0A\u6E38 visible:false \u7684\u9ED8\u8BA4 / \u5185\u90E8\u6A21\u578B\u4E5F\u663E\u793A\u51FA\u6765\u3002",control:(0,i.jsx)(ke,{checked:e.value.catalog?.includeHidden!==!1,onChange:x=>{e.setField("catalog",{...e.value.catalog??Oe.catalog,includeHidden:x})}})}),(0,i.jsx)(be,{title:"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",sub:!0,description:"\u4E0A\u6E38 model_catalog \u76EE\u524D\u628A\u6A21\u578B\u4E0A\u4E0B\u6587\u7EDF\u4E00\u62A5\u6210 512K\u3002\u53EF\u5728\u8FD9\u91CC\u6279\u91CF\u8BBE\u4E3A 1M\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u5355\u72EC\u6539\u3002",controlWidth:"compact",control:(0,i.jsxs)(je,{"aria-label":"\u7EDF\u4E00\u4E0A\u4E0B\u6587\u4E0A\u9650",value:String(p.contextWindowOverride||0),onChange:x=>{let w=Number(x.target.value);I(w)},children:[(0,i.jsx)("option",{value:"0",children:"\u8DDF\u968F\u4E0A\u6E38"}),(0,i.jsx)("option",{value:"524288",children:"512K"}),(0,i.jsx)("option",{value:"1048576",children:"1M\uFF081024K\uFF09"}),(0,i.jsx)("option",{value:"1000000",children:"1M\uFF08100\u4E07\uFF09"})]})}),(0,i.jsx)(be,{title:"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",sub:!0,description:"\u8BBE\u7F6E\u6240\u6709\u6A21\u578B\u9ED8\u8BA4\u7684\u601D\u8003\u6863\u4F4D\uFF08\u4F1A\u4F5C\u4E3A\u9ED8\u8BA4\u9009\u9879\u540C\u6B65\u7ED9 DSH \u6A21\u578B\u9009\u62E9\u5668\uFF0C\u4E5F\u53EF\u5728\u4E0B\u65B9\u9010\u6A21\u578B\u8986\u76D6\uFF09\u3002",control:(0,i.jsxs)(je,{"aria-label":"\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",value:p.globalEffort||"",onChange:x=>E({globalEffort:x.target.value}),children:[(0,i.jsx)("option",{value:"",children:"\u8DDF\u968F\u4E0A\u6E38\u9ED8\u8BA4"}),(0,i.jsx)("option",{value:"none",children:"\u4E0D\u601D\u8003\uFF08\u5173\u95ED\u63A8\u7406\uFF09"}),(0,i.jsx)("option",{value:"minimal",children:"\u6781\u7B80 Minimal"}),(0,i.jsx)("option",{value:"low",children:"\u4F4E Low"}),(0,i.jsx)("option",{value:"medium",children:"\u4E2D Medium"}),(0,i.jsx)("option",{value:"high",children:"\u9AD8 High"}),(0,i.jsx)("option",{value:"xhigh",children:"\u6700\u9AD8 Max"})]})})]}),(0,i.jsx)(jt,{models:g.map(x=>({id:x.id,name:x.name||x.id,group:"\u5C0F\u6D63\u718A",description:x.description&&x.description!==x.name?x.description:void 0,tags:[...x.supportsImages?[{label:"\u56FE\u7247",tone:"ok"}]:[],...x.visible===!1?[{label:"\u5185\u90E8",tone:"warn"}]:[]],meta:`ID: ${x.id} \xB7 \u4E0A\u6E38\u4E0A\u4E0B\u6587 ${$i(x.upstreamContextWindow)}`})),enabledIds:g.filter(x=>!S(x.id)).map(x=>x.id),onToggle:(x,w)=>{let y=new Set(p.disabledModels);w?y.delete(x):y.add(x),E({disabledModels:[...y]})},onBatchToggle:(x,w)=>{let y=new Set(p.disabledModels);for(let D of x)w?y.delete(D):y.add(D);E({disabledModels:[...y]})},search:o,onSearchChange:s,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u540D\u79F0 / ID\u2026",collapsibleGroups:!1,showEnabledFilter:!0,enabledOnlyLabel:"\u53EA\u770B\u5DF2\u542F\u7528",enableAllLabel:"\u5168\u90E8\u542F\u7528",disableAllLabel:"\u5168\u90E8\u505C\u7528",clearLabel:"\u6E05\u9664",loading:r&&g.length===0,refreshing:r,emptyState:(0,i.jsx)(yn,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u5148\u767B\u5F55\u8D26\u53F7\uFF0C\u518D\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"}),renderActions:x=>{let w=O.get(x.id);if(!w)return null;let y=h(w),D=Array.isArray(w.efforts)?w.efforts:[],H=(p.modelEfforts?.[w.id]??"")||w.defaultEffort||"";return(0,i.jsxs)(i.Fragment,{children:[D.length>0?(0,i.jsx)(je,{className:"rc-model-select","aria-label":`${w.id} \u63A8\u7406\u5F3A\u5EA6`,title:"\u63A8\u7406\u5F3A\u5EA6\uFF08\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D\uFF09",value:H,onChange:G=>{let J={...p.modelEfforts,[w.id]:G.target.value};E({modelEfforts:J})},children:D.map(G=>(0,i.jsx)("option",{value:G,children:To[G]??G},G))}):null,(0,i.jsxs)(je,{className:"rc-model-select rc-model-select--ctx","aria-label":`${w.id} \u4E0A\u4E0B\u6587\u4E0A\u9650`,title:"\u4E0A\u4E0B\u6587\u4E0A\u9650\uFF08token\uFF09",value:String(y),onChange:G=>{let J={...p.modelContextWindows,[w.id]:Number(G.target.value)};E({modelContextWindows:J})},children:[(0,i.jsx)("option",{value:"262144",children:"256K"}),(0,i.jsx)("option",{value:"512000",children:"512K"}),(0,i.jsx)("option",{value:"524288",children:"512K(\u4E8C\u8FDB\u5236)"}),(0,i.jsx)("option",{value:"1000000",children:"1M(\u767E\u4E07)"}),(0,i.jsx)("option",{value:"1048576",children:"1M(1024K)"}),[262144,512e3,524288,1e6,1048576].includes(y)?null:(0,i.jsx)("option",{value:String(y),children:$i(y)})]})]})}}),(0,i.jsxs)(Z,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,i.jsx)(ae,{size:"xs",tone:"muted",children:"\u63D0\u793A\uFF1A\u6BCF\u884C\u5F00\u5173\u5207\u6362\u542F\u7528\u72B6\u6001\uFF1B\u53F3\u4FA7\u4E0B\u62C9\u6846\u4ECE\u5DE6\u5230\u53F3\u4F9D\u6B21\u4E3A\u300C\u63A8\u7406\u5F3A\u5EA6\u300D\u548C\u300C\u4E0A\u4E0B\u6587\u4E0A\u9650\u300D\u3002\u6539\u5B8C\u70B9\u4E0B\u65B9\u4FDD\u5B58\u4E00\u6B21\u6027\u751F\u6548\u3002"}),(0,i.jsx)(P,{size:"sm",variant:"primary",disabled:!v,loading:c,onClick:()=>{C()},children:"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]})}function he({title:e,description:n,value:t,onCommit:r,min:a,max:o,step:s,busy:l}){let[d,c]=(0,k.useState)(String(t??""));return(0,k.useEffect)(()=>{c(String(t??""))},[t]),(0,i.jsx)(be,{title:e,sub:!0,description:n,busy:l,controlWidth:"compact",control:(0,i.jsx)(ze,{type:"number",value:d,min:a,max:o,step:s,onChange:u=>c(u.target.value),onBlur:()=>{let u=Number(d);if(!Number.isFinite(u)||u<(a??-1/0)||u>(o??1/0)){c(String(t??""));return}r(Math.round(u))},onKeyDown:u=>{u.key==="Enter"&&u.currentTarget.blur()}})})}function Te(e,n){return{...Oe[n]??{},...e.value[n]??{}}}function Io({settings:e}){let n=qn({value:e.value.baseUrl??Oe.baseUrl,trim:!0,onCommit:p=>{e.setField("baseUrl",p)}}),t=qn({value:e.value.proxy?.url??"",trim:!0,onCommit:p=>{e.update({proxy:{url:p}})}}),r=Te(e,"generation"),a=Te(e,"images"),o=Te(e,"reasoning"),s=Te(e,"retry"),l=Te(e,"pacing"),d=Te(e,"timeouts"),c=Te(e,"catalog"),u=Te(e,"panel"),g=Te(e,"debug"),f=Te(e,"accounts"),b=Te(e,"login");return(0,i.jsxs)(ue,{gap:"0.9rem",children:[(0,i.jsxs)(_e,{title:"\u8D26\u53F7\u4E0E\u767B\u5F55",children:[(0,i.jsx)(be,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",sub:!0,description:"\u591A\u4E2A\u8D26\u53F7\u65F6\u6309\u54EA\u79CD\u987A\u5E8F\u6311\u53F7\u53D1\u8BF7\u6C42\u3002",control:(0,i.jsxs)(je,{value:f.autoSelect??"rule",onChange:p=>{e.setField("accounts",{...f,autoSelect:p.target.value})},children:[(0,i.jsx)("option",{value:"rule",children:"\u89C4\u5219\u4F18\u5148\uFF08\u53EF\u7528/\u4E34\u671F/\u79EF\u5206/\u51ED\u636E\uFF09"}),(0,i.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,i.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,i.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,i.jsx)(he,{title:"\u540E\u53F0\u6253\u5361\u5E76\u53D1\u6570",description:"\u793E\u533A\u6253\u5361\u5728\u540E\u53F0\u9694\u79BB\u73AF\u5883\u9759\u9ED8\u6267\u884C\uFF08\u4E0D\u6253\u5F00\u6216\u5207\u6362\u684C\u9762\u5BA2\u6237\u7AEF\uFF09\uFF0C\u8FD9\u91CC\u63A7\u5236\u540C\u65F6\u8DD1\u51E0\u4E2A\u8D26\u53F7\uFF081~4\uFF09",value:f.headlessConcurrency??2,min:1,max:4,onCommit:p=>{e.setField("accounts",{...f,headlessConcurrency:p})}}),(0,i.jsx)(be,{title:"\u81EA\u52A8\u5C1D\u8BD5\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230",sub:!0,description:"\u5B9A\u65F6\u68C0\u67E5\u672A\u9886\u79EF\u5206\u7684\u8D26\u53F7\uFF0C\u5728\u684C\u9762\u5BA2\u6237\u7AEF\u70B9\u300C\u9886\u53D6\u79EF\u5206\u300D\u5F39\u7A97\u5E76\u81EA\u52A8\u62D6\u6ED1\u5757\uFF08\u624B\u52A8\u6267\u884C\u8D70\u6279\u91CF\u6309\u94AE\uFF0C\u6B64\u5F00\u5173\u7BA1\u5B9A\u65F6\u8F6E\uFF09\u3002",control:(0,i.jsx)(ke,{checked:f.autoDailyCheckin!==!1,onChange:p=>{e.setField("accounts",{...f,autoDailyCheckin:p})}})}),(0,i.jsx)(he,{title:"\u4EE4\u724C\u5230\u671F\u524D\u5237\u65B0\uFF08\u5206\u949F\uFF09",description:"\u4EC5\u5BF9\u5E26 refresh_token\uFF08\u53EF\u6301\u4E45\u4FDD\u6D3B\uFF09\u7684\u8D26\u53F7\u751F\u6548\uFF1B\u4EC5 30 \u5929 IAM/\u626B\u7801\u4EE4\u724C\u5230\u671F\u4ECD\u9700\u91CD\u65B0\u767B\u5F55",value:f.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:p=>{e.setField("accounts",{...f,refreshBeforeExpiryMinutes:p})}}),(0,i.jsx)(he,{title:"\u4FDD\u6D3B\u95F4\u9694\uFF08\u5206\u949F\uFF09",description:"\u7EAF\u63A5\u53E3\u5237\u4EE4\u724C + \u8BBE\u5907\u5FC3\u8DF3 + \u9A8C\u6D3B\uFF0C\u7EDD\u4E0D\u6253\u5F00\u5BA2\u6237\u7AEF\u6216\u53D1\u6D88\u606F\uFF1B0 = \u5173\u95ED\u5468\u671F\u4EFB\u52A1",value:f.keepAliveMinutes,min:0,max:1440,onCommit:p=>{e.setField("accounts",{...f,keepAliveMinutes:p})}}),(0,i.jsx)(be,{title:"\u767B\u5F55\u540E\u81EA\u52A8\u9886\u684C\u9762\u7AEF\u79EF\u5206",sub:!0,description:"\u5B98\u65B9\u5E42\u7B49\u63A5\u53E3\uFF0C\u9996\u6B21\u767B\u5F55\u901A\u5E38 +3000\u3002",control:(0,i.jsx)(ke,{checked:f.grantDesktopPoints!==!1,onChange:p=>{e.setField("accounts",{...f,grantDesktopPoints:p})}})}),(0,i.jsx)(he,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",description:"\u672C\u673A\u56DE\u73AF\u7AEF\u53E3\uFF1B\u88AB\u5360\u7528\u65F6\u81EA\u52A8\u6362\u968F\u673A\u7AEF\u53E3",value:b.callbackPort,min:0,max:65535,onCommit:p=>{e.setField("login",{...b,callbackPort:p})}})]}),(0,i.jsxs)(_e,{title:"\u8FDE\u63A5",children:[(0,i.jsx)(be,{title:"\u5B98\u65B9\u7AD9\u70B9",sub:!0,description:"\u9ED8\u8BA4 https://xiaohuanxiong.com\uFF0C\u4E00\u822C\u4E0D\u7528\u6539",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,i.jsx)(ze,{...n.inputProps,spellCheck:!1})}),(0,i.jsx)(be,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"http:// \u6216 socks5://\uFF0C\u7559\u7A7A\u76F4\u8FDE",controlWidth:"wide",control:(0,i.jsx)(ze,{...t.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})})]}),(0,i.jsxs)(_e,{title:"\u751F\u6210\u53C2\u6570",children:[(0,i.jsx)(he,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",value:r.contextWindow,min:1e3,max:4e6,step:1e3,onCommit:p=>{e.setField("generation",{...r,contextWindow:p})}}),(0,i.jsx)(he,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",value:r.maxOutputTokens,min:0,max:1e6,step:512,onCommit:p=>{e.setField("generation",{...r,maxOutputTokens:p})}}),(0,i.jsx)(be,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,i.jsxs)(je,{value:r.defaultEffort??"",onChange:p=>{e.setField("generation",{...r,defaultEffort:p.target.value})},children:[(0,i.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,i.jsx)("option",{value:"low",children:"\u8F7B"}),(0,i.jsx)("option",{value:"medium",children:"\u4E2D"}),(0,i.jsx)("option",{value:"high",children:"\u9AD8"})]})}),(0,i.jsx)(be,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,i.jsx)(ke,{checked:o.enabled!==!1,onChange:p=>{e.setField("reasoning",{...o,enabled:p})}})})]}),(0,i.jsxs)(_e,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,i.jsx)(he,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:a.maxImages,min:0,max:32,onCommit:p=>{e.setField("images",{...a,maxImages:p})}}),(0,i.jsx)(he,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:a.maxPerImageBytes,min:1024,max:67108864,onCommit:p=>{e.setField("images",{...a,maxPerImageBytes:p})}}),(0,i.jsx)(he,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:a.maxTotalBytes,min:1024,max:268435456,onCommit:p=>{e.setField("images",{...a,maxTotalBytes:p})}})]}),(0,i.jsxs)(_e,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,i.jsx)(he,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:s.maxAttempts,min:0,max:8,onCommit:p=>{e.setField("retry",{...s,maxAttempts:p})}}),(0,i.jsx)(he,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:s.baseMs,min:0,max:6e4,onCommit:p=>{e.setField("retry",{...s,baseMs:p})}}),(0,i.jsx)(he,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED",value:l.minIntervalMs,min:0,max:6e5,onCommit:p=>{e.setField("pacing",{...l,minIntervalMs:p,enabled:p>0})}})]}),(0,i.jsxs)(_e,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,i.jsx)(he,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:d.headerMs,min:1e3,max:6e5,onCommit:p=>{e.setField("timeouts",{...d,headerMs:p})}}),(0,i.jsx)(he,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:d.idleMs,min:1e3,max:18e5,onCommit:p=>{e.setField("timeouts",{...d,idleMs:p})}}),(0,i.jsx)(he,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:d.totalMs,min:1e3,max:72e5,onCommit:p=>{e.setField("timeouts",{...d,totalMs:p})}}),(0,i.jsx)(he,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:c.ttlMs,min:0,max:864e5,onCommit:p=>{e.setField("catalog",{...c,ttlMs:p})}})]}),(0,i.jsxs)(_e,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,i.jsx)(be,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,control:(0,i.jsx)(ke,{checked:u.showQuotaPill!==!1,onChange:p=>{e.setField("panel",{...u,showQuotaPill:p})}})}),(0,i.jsx)(he,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:u.quotaRefreshMinutes,min:0,max:1440,onCommit:p=>{e.setField("panel",{...u,quotaRefreshMinutes:p})}}),(0,i.jsx)(he,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:u.lowPointsThreshold,min:0,max:1e6,onCommit:p=>{e.setField("panel",{...u,lowPointsThreshold:p})}}),(0,i.jsx)(be,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,control:(0,i.jsx)(ke,{checked:g.logRequests===!0,onChange:p=>{e.setField("debug",{...g,logRequests:p})}})})]})]})}function _o(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,[r,a]=(0,k.useState)(null),o=(0,k.useCallback)(async()=>{try{let _=await K("/config");_?.value&&typeof _.value=="object"&&a(_.value)}catch{}},[]);(0,k.useEffect)(()=>{o()},[o]);let s=(0,k.useMemo)(()=>({...Oe,...n?.state.value??{},...r??{},catalog:{...Oe.catalog,...n?.state.value?.catalog??{},...r?.catalog??{}}}),[n?.state.value,r]),l=Pt({source:s,revision:r?JSON.stringify(r.catalog??{}):n?.state.revision,onCommit:async _=>{try{let R=await K("/config",{method:"POST",body:{patch:_}});return R?.ok===!1?!1:(R?.value&&typeof R.value=="object"&&a(R.value),!0)}catch(R){if(n)return Ht(n,_);throw R}}}),{state:d,error:c,loading:u,reload:g}=Gi(),[f,b]=(0,k.useState)({}),[p,v]=(0,k.useState)(null),[E,S]=(0,k.useState)("accounts"),[h,C]=(0,k.useState)({}),[I,O]=(0,k.useState)(!1),x=(0,k.useCallback)((_,R,j)=>{b(M=>({...M,[_]:R,...j||{}}))},[]),w=(0,k.useCallback)(async()=>{O(!0);try{let _=await K("/checkin/overview?activityCode=2026-winter"),R={};for(let j of _.accounts||[])R[j.id]=j;C(R)}catch{}finally{O(!1)}},[]);(0,k.useEffect)(()=>{d&&w()},[!!d,w]);let y=(0,k.useCallback)(async(_,R)=>{if(R==="__noop")return null;let j=R==="enable"||R==="disable"?"toggle":R;x(`${_.id}:${j}`,!0),v(null);try{if(R==="select")return await K("/pool",{method:"POST",body:{selectedId:_.id,enabled:!1}}),v({kind:"ok",text:`\u5DF2\u56FA\u5B9A\u4F7F\u7528\u300C${Ee(_)}\u300D`}),await g(),null;let M=await K(`/account/${encodeURIComponent(_.id)}`,{method:"POST",body:{action:R}});return v(R==="remove"?{kind:"ok",text:`\u5DF2\u5220\u9664\u8D26\u53F7 ${Ee(_)}`}:R==="test"?{kind:M.ok?"ok":"warn",text:`${Ee(_)} \u6D4B\u8BD5\uFF1A${M.probe?.outcome==="ok"?`\u53EF\u7528\uFF08${M.probe.latencyMs??0}ms\uFF09`:M.probe?.message||M.message||"\u672A\u901A\u8FC7"}`}:{kind:"ok",text:`${Ee(_)} \u64CD\u4F5C\u5B8C\u6210`}),await g({force:!0}),M}catch(M){return v({kind:"error",text:`${Ee(_)} \u64CD\u4F5C\u5931\u8D25\uFF1A${se(M)}`}),null}finally{x(`${_.id}:${j}`,!1)}},[g,x]),{task:D,watch:B,setTask:H}=Fi(async()=>{await g({force:!0}),await w()}),G=(0,k.useCallback)(async(_,R,j="checkin")=>{if(!Array.isArray(_)||_.length===0)return;let M=j==="test"?"__batchTest":"__batchCheckin";if(!f[M]){if(j==="test"){x(M,!0),v(null);try{let T=[];for(let A of _){let Q=d?.accounts?.find(de=>de.id===A),V=await K(`/account/${encodeURIComponent(A)}`,{method:"POST",body:{action:"test"}});T.push(`${Q?Ee(Q):A}\uFF1A${V.probe?.outcome==="ok"?"\u53EF\u7528":V.probe?.message||"\u5931\u8D25"}`)}v({kind:"ok",text:T.join(`
    `)})}catch(T){v({kind:"error",text:`\u6D4B\u8BD5\u5931\u8D25\uFF1A${se(T)}`})}finally{x(M,!1)}return}x(M,!0,{__progressText:""}),v(null);try{let T=_.filter(Q=>{let V=d?.accounts?.find(de=>de.id===Q);return Zn(V,h?.[Q]?.calendar)});if(T.length===0){v({kind:"info",text:"\u5DF2\u8DF3\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"});return}let A=await K("/checkin/batch",{method:"POST",body:{accountIds:T,activityCode:"2026-winter",includeDaily:!1}});A.taskId?(H(A.task||null),B(A.taskId),v({kind:"info",text:`\u5DF2\u5728\u540E\u53F0\u542F\u52A8 ${_.length} \u4E2A\u8D26\u53F7\u7684\u793E\u533A\u6253\u5361\uFF08\u4E0D\u5207\u6362\u684C\u9762\u5BA2\u6237\u7AEF\uFF0C\u8FDB\u5EA6\u89C1\u4E0B\u65B9\u5217\u8868\uFF09`})):v({kind:"warn",text:A.message||"\u6CA1\u6709\u9700\u8981\u6253\u5361\u7684\u8D26\u53F7"})}catch(T){v({kind:"error",text:`\u542F\u52A8\u6253\u5361\u5931\u8D25\uFF1A${se(T)}`})}finally{x(M,!1,{__progressText:""})}}},[f,d,g,w,x,H,B]),J=(0,k.useCallback)(async(_,R)=>{try{await K(`/account/${encodeURIComponent(_.id)}`,{method:"POST",body:{action:R?"in-pool":"out-pool"}}),await g()}catch(j){v({kind:"error",text:`\u66F4\u65B0\u53C2\u4E0E\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${se(j)}`})}},[g]),N=(0,k.useCallback)(async _=>{try{await K("/pool",{method:"POST",body:_}),await g()}catch(R){v({kind:"error",text:`\u5207\u6362\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${se(R)}`})}},[g]),z=(0,k.useCallback)(async()=>{x("__keepalive",!0);try{let _=await K("/keepalive/run",{method:"POST"});v({kind:_.failed>0?"warn":"ok",text:`\u4FDD\u6D3B\u5B8C\u6210\uFF1A\u6210\u529F ${_.ok}/${_.total}${_.failed>0?`\uFF0C\u5931\u8D25 ${_.failed}`:""}`}),await g()}catch(_){v({kind:"error",text:`\u4FDD\u6D3B\u5931\u8D25\uFF1A${se(_)}`})}finally{x("__keepalive",!1)}},[g,x]);return(0,i.jsxs)(Ut,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u76F4\u8FDE\u5C0F\u6D63\u718A\u5B98\u65B9\u63A5\u53E3\uFF1B\u8D26\u53F7\u3001\u7B7E\u5230\u4E0E\u6253\u5361\u5747\u6309\u624B\u673A\u53F7/\u5907\u6CE8\u9010\u8D26\u53F7\u7BA1\u7406",readOnly:t,className:"rc-wrap",children:[(0,i.jsx)(vo,{}),p?(0,i.jsx)("div",{style:{marginBottom:"0.6rem"},children:(0,i.jsx)(Le,{kind:p.kind,title:(0,i.jsx)("span",{style:{whiteSpace:"pre-line"},children:p.text}),dismissible:!0,onDismiss:()=>v(null)})}):null,(0,i.jsx)(Ft,{value:E,onChange:S,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:d?.accounts?.length?`\u8D26\u53F7 (${d.accounts.length})`:"\u8D26\u53F7",content:(0,i.jsx)(So,{settings:l,state:d,error:c,loading:u,reload:g,busyMap:f,onAccountAction:y,onBatchRun:G,onTogglePool:J,onPool:N,onKeepAlive:z,notice:p,setNotice:v,setBusyMap:b,overviewMap:h,onRefreshOverview:w,overviewLoading:I,accountsBatchTask:D,setAccountsBatch:H})},{id:"checkin",label:"\u7B7E\u5230\u6253\u5361",content:(0,i.jsx)(Co,{state:d,reload:g,settings:l,setNotice:v})},{id:"models",label:d?.models?.length?`\u6A21\u578B (${d.models.length})`:"\u6A21\u578B",content:(0,i.jsx)(Eo,{settings:l,state:d,reload:g,loading:u,setNotice:v})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,i.jsx)(Io,{settings:l})}]})]})}function Mo({state:e,loading:n,model:t,onRefresh:r}){let a=e?.accounts??[],o=e?.totals??{points:0,accounts:0,usable:0},s=a.length>0?o.points/a.length:0,l=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,d=(e?.models??[]).find(c=>c.id===t);return(0,i.jsxs)(Gt,{label:e?`${Ge(o.points)} \u5206`:"\u5C0F\u6D63\u718A",title:d?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${d.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:a.length===0?"default":s<l?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,i.jsx)(Kt,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:Ge(o.points),percent:null,subtitle:`${o.usable??0}/${o.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${Jt(e?.lastSyncAt)}`}),(0,i.jsx)(Ei,{}),a.length===0?(0,i.jsx)(ae,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,a.slice(0,8).map(c=>(0,i.jsxs)(Ti,{description:`${c.phone?`${c.phone} \xB7 `:""}${Xt(c).label}`,onClick:()=>{(async()=>{try{await K("/pool",{method:"POST",body:{selectedId:c.id,enabled:!1}}),await r()}catch{}})()},children:[(c.remark?`${c.remark} \xB7 `:"")+(c.name||c.phone||c.uid),"\uFF1A",Ge(c.quota?.balance)]},c.id))]})}var Ro=()=>null;function Ao(e){let t=(typeof e.useProjection=="function"?e.useProjection:Ro)("modelSelection"),r=t?.next??t?.lastUsed??null,a=r?.provider==="raccoon",{state:o,loading:s,reload:l}=Gi({auto:a});return!a||o&&o.quotaPill===!1?null:(0,i.jsx)(Mo,{model:r.model,state:o,loading:s,onRefresh:()=>{l({force:!0})}})}var Po=nn,Oo=["slots","locale"];function Bo(e){let n=[];try{n.push(Wt(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:nn,rowKey:`${nn}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},_o))}catch(t){console.error(`[${nn}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(Yt(e,{id:`${nn}-quota`,order:26},Ao))}catch(t){console.error(`[${nn}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${nn}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
