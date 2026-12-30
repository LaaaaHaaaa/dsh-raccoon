// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var oa=Object.create;var _n=Object.defineProperty;var sa=Object.getOwnPropertyDescriptor;var da=Object.getOwnPropertyNames;var la=Object.getPrototypeOf,ua=Object.prototype.hasOwnProperty;var ee=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},ca=(e,n)=>{for(var t in n)_n(e,t,{get:n[t],enumerable:!0})},lr=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of da(n))!ua.call(e,i)&&i!==t&&_n(e,i,{get:()=>n[i],enumerable:!(r=sa(n,i))||r.enumerable});return e};var ur=(e,n,t)=>(t=e!=null?oa(la(e)):{},lr(n||!e||!e.__esModule?_n(t,"default",{value:e,enumerable:!0}):t,e)),pa=e=>lr(_n({},"__esModule",{value:!0}),e);var pr=ee((Wo,cr)=>{cr.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var $e=ee(Ye=>{var lt,fa=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];Ye.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};Ye.getSymbolTotalCodewords=function(n){return fa[n]};Ye.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n};Ye.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');lt=n};Ye.isKanjiModeEnabled=function(){return typeof lt<"u"};Ye.toSJIS=function(n){return lt(n)}});var Pn=ee(Ne=>{Ne.L={bit:1};Ne.M={bit:0};Ne.Q={bit:3};Ne.H={bit:2};function ma(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return Ne.L;case"m":case"medium":return Ne.M;case"q":case"quartile":return Ne.Q;case"h":case"high":return Ne.H;default:throw new Error("Unknown EC Level: "+e)}}Ne.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4};Ne.from=function(n,t){if(Ne.isValid(n))return n;try{return ma(n)}catch{return t}}});var gr=ee((es,mr)=>{function fr(){this.buffer=[],this.length=0}fr.prototype={get:function(e){let n=Math.floor(e/8);return(this.buffer[n]>>>7-e%8&1)===1},put:function(e,n){for(let t=0;t<n;t++)this.putBit((e>>>n-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){let n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),e&&(this.buffer[n]|=128>>>this.length%8),this.length++}};mr.exports=fr});var vr=ee((ns,hr)=>{function gn(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}gn.prototype.set=function(e,n,t,r){let i=e*this.size+n;this.data[i]=t,r&&(this.reservedBit[i]=!0)};gn.prototype.get=function(e,n){return this.data[e*this.size+n]};gn.prototype.xor=function(e,n,t){this.data[e*this.size+n]^=t};gn.prototype.isReserved=function(e,n){return this.reservedBit[e*this.size+n]};hr.exports=gn});var br=ee(An=>{var ga=$e().getSymbolSize;An.getRowColCoords=function(n){if(n===1)return[];let t=Math.floor(n/7)+2,r=ga(n),i=r===145?26:Math.ceil((r-13)/(2*t-2))*2,a=[r-7];for(let o=1;o<t-1;o++)a[o]=a[o-1]-i;return a.push(6),a.reverse()};An.getPositions=function(n){let t=[],r=An.getRowColCoords(n),i=r.length;for(let a=0;a<i;a++)for(let o=0;o<i;o++)a===0&&o===0||a===0&&o===i-1||a===i-1&&o===0||t.push([r[a],r[o]]);return t}});var yr=ee(wr=>{var ha=$e().getSymbolSize,xr=7;wr.getPositions=function(n){let t=ha(n);return[[0,0],[t-xr,0],[0,t-xr]]}});var kr=ee(te=>{te.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var Qe={N1:3,N2:3,N3:40,N4:10};te.isValid=function(n){return n!=null&&n!==""&&!isNaN(n)&&n>=0&&n<=7};te.from=function(n){return te.isValid(n)?parseInt(n,10):void 0};te.getPenaltyN1=function(n){let t=n.size,r=0,i=0,a=0,o=null,l=null;for(let d=0;d<t;d++){i=a=0,o=l=null;for(let c=0;c<t;c++){let u=n.get(d,c);u===o?i++:(i>=5&&(r+=Qe.N1+(i-5)),o=u,i=1),u=n.get(c,d),u===l?a++:(a>=5&&(r+=Qe.N1+(a-5)),l=u,a=1)}i>=5&&(r+=Qe.N1+(i-5)),a>=5&&(r+=Qe.N1+(a-5))}return r};te.getPenaltyN2=function(n){let t=n.size,r=0;for(let i=0;i<t-1;i++)for(let a=0;a<t-1;a++){let o=n.get(i,a)+n.get(i,a+1)+n.get(i+1,a)+n.get(i+1,a+1);(o===4||o===0)&&r++}return r*Qe.N2};te.getPenaltyN3=function(n){let t=n.size,r=0,i=0,a=0;for(let o=0;o<t;o++){i=a=0;for(let l=0;l<t;l++)i=i<<1&2047|n.get(o,l),l>=10&&(i===1488||i===93)&&r++,a=a<<1&2047|n.get(l,o),l>=10&&(a===1488||a===93)&&r++}return r*Qe.N3};te.getPenaltyN4=function(n){let t=0,r=n.data.length;for(let a=0;a<r;a++)t+=n.data[a];return Math.abs(Math.ceil(t*100/r/5)-10)*Qe.N4};function va(e,n,t){switch(e){case te.Patterns.PATTERN000:return(n+t)%2===0;case te.Patterns.PATTERN001:return n%2===0;case te.Patterns.PATTERN010:return t%3===0;case te.Patterns.PATTERN011:return(n+t)%3===0;case te.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(t/3))%2===0;case te.Patterns.PATTERN101:return n*t%2+n*t%3===0;case te.Patterns.PATTERN110:return(n*t%2+n*t%3)%2===0;case te.Patterns.PATTERN111:return(n*t%3+(n+t)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}te.applyMask=function(n,t){let r=t.size;for(let i=0;i<r;i++)for(let a=0;a<r;a++)t.isReserved(a,i)||t.xor(a,i,va(n,a,i))};te.getBestMask=function(n,t){let r=Object.keys(te.Patterns).length,i=0,a=1/0;for(let o=0;o<r;o++){t(o),te.applyMask(o,n);let l=te.getPenaltyN1(n)+te.getPenaltyN2(n)+te.getPenaltyN3(n)+te.getPenaltyN4(n);te.applyMask(o,n),l<a&&(a=l,i=o)}return i}});var ct=ee(ut=>{var qe=Pn(),On=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Bn=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];ut.getBlocksCount=function(n,t){switch(t){case qe.L:return On[(n-1)*4+0];case qe.M:return On[(n-1)*4+1];case qe.Q:return On[(n-1)*4+2];case qe.H:return On[(n-1)*4+3];default:return}};ut.getTotalCodewordsCount=function(n,t){switch(t){case qe.L:return Bn[(n-1)*4+0];case qe.M:return Bn[(n-1)*4+1];case qe.Q:return Bn[(n-1)*4+2];case qe.H:return Bn[(n-1)*4+3];default:return}}});var Sr=ee(Dn=>{var hn=new Uint8Array(512),Ln=new Uint8Array(256);(function(){let n=1;for(let t=0;t<255;t++)hn[t]=n,Ln[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)hn[t]=hn[t-255]})();Dn.log=function(n){if(n<1)throw new Error("log("+n+")");return Ln[n]};Dn.exp=function(n){return hn[n]};Dn.mul=function(n,t){return n===0||t===0?0:hn[Ln[n]+Ln[t]]}});var Cr=ee(vn=>{var pt=Sr();vn.mul=function(n,t){let r=new Uint8Array(n.length+t.length-1);for(let i=0;i<n.length;i++)for(let a=0;a<t.length;a++)r[i+a]^=pt.mul(n[i],t[a]);return r};vn.mod=function(n,t){let r=new Uint8Array(n);for(;r.length-t.length>=0;){let i=r[0];for(let o=0;o<t.length;o++)r[o]^=pt.mul(t[o],i);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r};vn.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let r=0;r<n;r++)t=vn.mul(t,new Uint8Array([1,pt.exp(r)]));return t}});var Er=ee((ds,Tr)=>{var Nr=Cr();function ft(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}ft.prototype.initialize=function(n){this.degree=n,this.genPoly=Nr.generateECPolynomial(this.degree)};ft.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(n.length+this.degree);t.set(n);let r=Nr.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let a=new Uint8Array(this.degree);return a.set(r,i),a}return r};Tr.exports=ft});var mt=ee(Ir=>{Ir.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40}});var gt=ee(De=>{var Mr="[0-9]+",ba="[A-Z $%*+\\-./:]+",bn="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";bn=bn.replace(/u/g,"\\u");var xa="(?:(?![A-Z0-9 $%*+\\-./:]|"+bn+`)(?:.|[\r
    ]))+`;De.KANJI=new RegExp(bn,"g");De.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");De.BYTE=new RegExp(xa,"g");De.NUMERIC=new RegExp(Mr,"g");De.ALPHANUMERIC=new RegExp(ba,"g");var wa=new RegExp("^"+bn+"$"),ya=new RegExp("^"+Mr+"$"),ka=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");De.testKanji=function(n){return wa.test(n)};De.testNumeric=function(n){return ya.test(n)};De.testAlphanumeric=function(n){return ka.test(n)}});var Ue=ee(le=>{var Sa=mt(),ht=gt();le.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};le.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};le.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};le.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};le.MIXED={bit:-1};le.getCharCountIndicator=function(n,t){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!Sa.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?n.ccBits[0]:t<27?n.ccBits[1]:n.ccBits[2]};le.getBestModeForData=function(n){return ht.testNumeric(n)?le.NUMERIC:ht.testAlphanumeric(n)?le.ALPHANUMERIC:ht.testKanji(n)?le.KANJI:le.BYTE};le.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")};le.isValid=function(n){return n&&n.bit&&n.ccBits};function Ca(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return le.NUMERIC;case"alphanumeric":return le.ALPHANUMERIC;case"kanji":return le.KANJI;case"byte":return le.BYTE;default:throw new Error("Unknown mode: "+e)}}le.from=function(n,t){if(le.isValid(n))return n;try{return Ca(n)}catch{return t}}});var Or=ee(Je=>{var zn=$e(),Na=ct(),Rr=Pn(),Fe=Ue(),vt=mt(),Pr=7973,_r=zn.getBCHDigit(Pr);function Ta(e,n,t){for(let r=1;r<=40;r++)if(n<=Je.getCapacity(r,t,e))return r}function Ar(e,n){return Fe.getCharCountIndicator(e,n)+4}function Ea(e,n){let t=0;return e.forEach(function(r){let i=Ar(r.mode,n);t+=i+r.getBitsLength()}),t}function Ia(e,n){for(let t=1;t<=40;t++)if(Ea(e,t)<=Je.getCapacity(t,n,Fe.MIXED))return t}Je.from=function(n,t){return vt.isValid(n)?parseInt(n,10):t};Je.getCapacity=function(n,t,r){if(!vt.isValid(n))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=Fe.BYTE);let i=zn.getSymbolTotalCodewords(n),a=Na.getTotalCodewordsCount(n,t),o=(i-a)*8;if(r===Fe.MIXED)return o;let l=o-Ar(r,n);switch(r){case Fe.NUMERIC:return Math.floor(l/10*3);case Fe.ALPHANUMERIC:return Math.floor(l/11*2);case Fe.KANJI:return Math.floor(l/13);case Fe.BYTE:default:return Math.floor(l/8)}};Je.getBestVersionForData=function(n,t){let r,i=Rr.from(t,Rr.M);if(Array.isArray(n)){if(n.length>1)return Ia(n,i);if(n.length===0)return 1;r=n[0]}else r=n;return Ta(r.mode,r.getLength(),i)};Je.getEncodedBits=function(n){if(!vt.isValid(n)||n<7)throw new Error("Invalid QR Code version");let t=n<<12;for(;zn.getBCHDigit(t)-_r>=0;)t^=Pr<<zn.getBCHDigit(t)-_r;return n<<12|t}});var zr=ee(Dr=>{var bt=$e(),Lr=1335,Ma=21522,Br=bt.getBCHDigit(Lr);Dr.getEncodedBits=function(n,t){let r=n.bit<<3|t,i=r<<10;for(;bt.getBCHDigit(i)-Br>=0;)i^=Lr<<bt.getBCHDigit(i)-Br;return(r<<10|i)^Ma}});var qr=ee((ms,$r)=>{var Ra=Ue();function on(e){this.mode=Ra.NUMERIC,this.data=e.toString()}on.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};on.prototype.getLength=function(){return this.data.length};on.prototype.getBitsLength=function(){return on.getBitsLength(this.data.length)};on.prototype.write=function(n){let t,r,i;for(t=0;t+3<=this.data.length;t+=3)r=this.data.substr(t,3),i=parseInt(r,10),n.put(i,10);let a=this.data.length-t;a>0&&(r=this.data.substr(t),i=parseInt(r,10),n.put(i,a*3+1))};$r.exports=on});var Fr=ee((gs,Ur)=>{var _a=Ue(),xt=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function sn(e){this.mode=_a.ALPHANUMERIC,this.data=e}sn.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};sn.prototype.getLength=function(){return this.data.length};sn.prototype.getBitsLength=function(){return sn.getBitsLength(this.data.length)};sn.prototype.write=function(n){let t;for(t=0;t+2<=this.data.length;t+=2){let r=xt.indexOf(this.data[t])*45;r+=xt.indexOf(this.data[t+1]),n.put(r,11)}this.data.length%2&&n.put(xt.indexOf(this.data[t]),6)};Ur.exports=sn});var Vr=ee((hs,jr)=>{var Pa=Ue();function dn(e){this.mode=Pa.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}dn.getBitsLength=function(n){return n*8};dn.prototype.getLength=function(){return this.data.length};dn.prototype.getBitsLength=function(){return dn.getBitsLength(this.data.length)};dn.prototype.write=function(e){for(let n=0,t=this.data.length;n<t;n++)e.put(this.data[n],8)};jr.exports=dn});var Gr=ee((vs,Kr)=>{var Aa=Ue(),Oa=$e();function ln(e){this.mode=Aa.KANJI,this.data=e}ln.getBitsLength=function(n){return n*13};ln.prototype.getLength=function(){return this.data.length};ln.prototype.getBitsLength=function(){return ln.getBitsLength(this.data.length)};ln.prototype.write=function(e){let n;for(n=0;n<this.data.length;n++){let t=Oa.toSJIS(this.data[n]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
    Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),e.put(t,13)}};Kr.exports=ln});var Hr=ee((bs,wt)=>{"use strict";var xn={single_source_shortest_paths:function(e,n,t){var r={},i={};i[n]=0;var a=xn.PriorityQueue.make();a.push(n,0);for(var o,l,d,c,u,f,p,h,v;!a.empty();){o=a.pop(),l=o.value,c=o.cost,u=e[l]||{};for(d in u)u.hasOwnProperty(d)&&(f=u[d],p=c+f,h=i[d],v=typeof i[d]>"u",(v||h>p)&&(i[d]=p,a.push(d,p),r[d]=l))}if(typeof t<"u"&&typeof i[t]>"u"){var g=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(g)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var t=[],r=n,i;r;)t.push(r),i=e[r],r=e[r];return t.reverse(),t},find_path:function(e,n,t){var r=xn.single_source_shortest_paths(e,n,t);return xn.extract_shortest_path_from_predecessor_list(r,t)},PriorityQueue:{make:function(e){var n=xn.PriorityQueue,t={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(t[r]=n[r]);return t.queue=[],t.sorter=e.sorter||n.default_sorter,t},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var t={value:e,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof wt<"u"&&(wt.exports=xn)});var ni=ee(un=>{var W=Ue(),Jr=qr(),Wr=Fr(),Xr=Vr(),Zr=Gr(),wn=gt(),$n=$e(),Ba=Hr();function Yr(e){return unescape(encodeURIComponent(e)).length}function yn(e,n,t){let r=[],i;for(;(i=e.exec(t))!==null;)r.push({data:i[0],index:i.index,mode:n,length:i[0].length});return r}function ei(e){let n=yn(wn.NUMERIC,W.NUMERIC,e),t=yn(wn.ALPHANUMERIC,W.ALPHANUMERIC,e),r,i;return $n.isKanjiModeEnabled()?(r=yn(wn.BYTE,W.BYTE,e),i=yn(wn.KANJI,W.KANJI,e)):(r=yn(wn.BYTE_KANJI,W.BYTE,e),i=[]),n.concat(t,r,i).sort(function(o,l){return o.index-l.index}).map(function(o){return{data:o.data,mode:o.mode,length:o.length}})}function yt(e,n){switch(n){case W.NUMERIC:return Jr.getBitsLength(e);case W.ALPHANUMERIC:return Wr.getBitsLength(e);case W.KANJI:return Zr.getBitsLength(e);case W.BYTE:return Xr.getBitsLength(e)}}function La(e){return e.reduce(function(n,t){let r=n.length-1>=0?n[n.length-1]:null;return r&&r.mode===t.mode?(n[n.length-1].data+=t.data,n):(n.push(t),n)},[])}function Da(e){let n=[];for(let t=0;t<e.length;t++){let r=e[t];switch(r.mode){case W.NUMERIC:n.push([r,{data:r.data,mode:W.ALPHANUMERIC,length:r.length},{data:r.data,mode:W.BYTE,length:r.length}]);break;case W.ALPHANUMERIC:n.push([r,{data:r.data,mode:W.BYTE,length:r.length}]);break;case W.KANJI:n.push([r,{data:r.data,mode:W.BYTE,length:Yr(r.data)}]);break;case W.BYTE:n.push([{data:r.data,mode:W.BYTE,length:Yr(r.data)}])}}return n}function za(e,n){let t={},r={start:{}},i=["start"];for(let a=0;a<e.length;a++){let o=e[a],l=[];for(let d=0;d<o.length;d++){let c=o[d],u=""+a+d;l.push(u),t[u]={node:c,lastCount:0},r[u]={};for(let f=0;f<i.length;f++){let p=i[f];t[p]&&t[p].node.mode===c.mode?(r[p][u]=yt(t[p].lastCount+c.length,c.mode)-yt(t[p].lastCount,c.mode),t[p].lastCount+=c.length):(t[p]&&(t[p].lastCount=c.length),r[p][u]=yt(c.length,c.mode)+4+W.getCharCountIndicator(c.mode,n))}}i=l}for(let a=0;a<i.length;a++)r[i[a]].end=0;return{map:r,table:t}}function Qr(e,n){let t,r=W.getBestModeForData(e);if(t=W.from(n,r),t!==W.BYTE&&t.bit<r.bit)throw new Error('"'+e+'" cannot be encoded with mode '+W.toString(t)+`.
     Suggested mode is: `+W.toString(r));switch(t===W.KANJI&&!$n.isKanjiModeEnabled()&&(t=W.BYTE),t){case W.NUMERIC:return new Jr(e);case W.ALPHANUMERIC:return new Wr(e);case W.KANJI:return new Zr(e);case W.BYTE:return new Xr(e)}}un.fromArray=function(n){return n.reduce(function(t,r){return typeof r=="string"?t.push(Qr(r,null)):r.data&&t.push(Qr(r.data,r.mode)),t},[])};un.fromString=function(n,t){let r=ei(n,$n.isKanjiModeEnabled()),i=Da(r),a=za(i,t),o=Ba.find_path(a.map,"start","end"),l=[];for(let d=1;d<o.length-1;d++)l.push(a.table[o[d]].node);return un.fromArray(La(l))};un.rawSplit=function(n){return un.fromArray(ei(n,$n.isKanjiModeEnabled()))}});var ri=ee(ti=>{var Un=$e(),kt=Pn(),$a=gr(),qa=vr(),Ua=br(),Fa=yr(),Nt=kr(),Tt=ct(),ja=Er(),qn=Or(),Va=zr(),Ka=Ue(),St=ni();function Ga(e,n){let t=e.size,r=Fa.getPositions(n);for(let i=0;i<r.length;i++){let a=r[i][0],o=r[i][1];for(let l=-1;l<=7;l++)if(!(a+l<=-1||t<=a+l))for(let d=-1;d<=7;d++)o+d<=-1||t<=o+d||(l>=0&&l<=6&&(d===0||d===6)||d>=0&&d<=6&&(l===0||l===6)||l>=2&&l<=4&&d>=2&&d<=4?e.set(a+l,o+d,!0,!0):e.set(a+l,o+d,!1,!0))}}function Ha(e){let n=e.size;for(let t=8;t<n-8;t++){let r=t%2===0;e.set(t,6,r,!0),e.set(6,t,r,!0)}}function Ya(e,n){let t=Ua.getPositions(n);for(let r=0;r<t.length;r++){let i=t[r][0],a=t[r][1];for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o===-2||o===2||l===-2||l===2||o===0&&l===0?e.set(i+o,a+l,!0,!0):e.set(i+o,a+l,!1,!0)}}function Qa(e,n){let t=e.size,r=qn.getEncodedBits(n),i,a,o;for(let l=0;l<18;l++)i=Math.floor(l/3),a=l%3+t-8-3,o=(r>>l&1)===1,e.set(i,a,o,!0),e.set(a,i,o,!0)}function Ct(e,n,t){let r=e.size,i=Va.getEncodedBits(n,t),a,o;for(a=0;a<15;a++)o=(i>>a&1)===1,a<6?e.set(a,8,o,!0):a<8?e.set(a+1,8,o,!0):e.set(r-15+a,8,o,!0),a<8?e.set(8,r-a-1,o,!0):a<9?e.set(8,15-a-1+1,o,!0):e.set(8,15-a-1,o,!0);e.set(r-8,8,1,!0)}function Ja(e,n){let t=e.size,r=-1,i=t-1,a=7,o=0;for(let l=t-1;l>0;l-=2)for(l===6&&l--;;){for(let d=0;d<2;d++)if(!e.isReserved(i,l-d)){let c=!1;o<n.length&&(c=(n[o]>>>a&1)===1),e.set(i,l-d,c),a--,a===-1&&(o++,a=7)}if(i+=r,i<0||t<=i){i-=r,r=-r;break}}}function Wa(e,n,t){let r=new $a;t.forEach(function(d){r.put(d.mode.bit,4),r.put(d.getLength(),Ka.getCharCountIndicator(d.mode,e)),d.write(r)});let i=Un.getSymbolTotalCodewords(e),a=Tt.getTotalCodewordsCount(e,n),o=(i-a)*8;for(r.getLengthInBits()+4<=o&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let l=(o-r.getLengthInBits())/8;for(let d=0;d<l;d++)r.put(d%2?17:236,8);return Xa(r,e,n)}function Xa(e,n,t){let r=Un.getSymbolTotalCodewords(n),i=Tt.getTotalCodewordsCount(n,t),a=r-i,o=Tt.getBlocksCount(n,t),l=r%o,d=o-l,c=Math.floor(r/o),u=Math.floor(a/o),f=u+1,p=c-u,h=new ja(p),v=0,g=new Array(o),N=new Array(o),y=0,m=new Uint8Array(e.buffer);for(let b=0;b<o;b++){let C=b<d?u:f;g[b]=m.slice(v,v+C),N[b]=h.encode(g[b]),v+=C,y=Math.max(y,C)}let k=new Uint8Array(r),S=0,P,A;for(P=0;P<y;P++)for(A=0;A<o;A++)P<g[A].length&&(k[S++]=g[A][P]);for(P=0;P<p;P++)for(A=0;A<o;A++)k[S++]=N[A][P];return k}function Za(e,n,t,r){let i;if(Array.isArray(e))i=St.fromArray(e);else if(typeof e=="string"){let c=n;if(!c){let u=St.rawSplit(e);c=qn.getBestVersionForData(u,t)}i=St.fromString(e,c||40)}else throw new Error("Invalid data");let a=qn.getBestVersionForData(i,t);if(!a)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=a;else if(n<a)throw new Error(`
    The chosen QR Code version cannot contain this amount of data.
    Minimum version required to store current data is: `+a+`.
    `);let o=Wa(n,t,i),l=Un.getSymbolSize(n),d=new qa(l);return Ga(d,n),Ha(d),Ya(d,n),Ct(d,t,0),n>=7&&Qa(d,n),Ja(d,o),isNaN(r)&&(r=Nt.getBestMask(d,Ct.bind(null,d,t))),Nt.applyMask(r,d),Ct(d,t,r),{modules:d,version:n,errorCorrectionLevel:t,maskPattern:r,segments:i}}ti.create=function(n,t){if(typeof n>"u"||n==="")throw new Error("No input text");let r=kt.M,i,a;return typeof t<"u"&&(r=kt.from(t.errorCorrectionLevel,kt.M),i=qn.from(t.version),a=Nt.from(t.maskPattern),t.toSJISFunc&&Un.setToSJISFunction(t.toSJISFunc)),Za(n,i,r,a)}});var Et=ee(We=>{function ii(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");let t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}We.getOptions=function(n){n||(n={}),n.color||(n.color={});let t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,i=n.scale||4;return{width:r,scale:r?4:i,margin:t,color:{dark:ii(n.color.dark||"#000000ff"),light:ii(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}};We.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale};We.getImageWidth=function(n,t){let r=We.getScale(n,t);return Math.floor((n+t.margin*2)*r)};We.qrToImageData=function(n,t,r){let i=t.modules.size,a=t.modules.data,o=We.getScale(i,r),l=Math.floor((i+r.margin*2)*o),d=r.margin*o,c=[r.color.light,r.color.dark];for(let u=0;u<l;u++)for(let f=0;f<l;f++){let p=(u*l+f)*4,h=r.color.light;if(u>=d&&f>=d&&u<l-d&&f<l-d){let v=Math.floor((u-d)/o),g=Math.floor((f-d)/o);h=c[a[v*i+g]?1:0]}n[p++]=h.r,n[p++]=h.g,n[p++]=h.b,n[p]=h.a}}});var ai=ee(Fn=>{var It=Et();function eo(e,n,t){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=t,n.width=t,n.style.height=t+"px",n.style.width=t+"px"}function no(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}Fn.render=function(n,t,r){let i=r,a=t;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),t||(a=no()),i=It.getOptions(i);let o=It.getImageWidth(n.modules.size,i),l=a.getContext("2d"),d=l.createImageData(o,o);return It.qrToImageData(d.data,n,i),eo(l,a,o),l.putImageData(d,0,0),a};Fn.renderToDataURL=function(n,t,r){let i=r;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),i||(i={});let a=Fn.render(n,t,i),o=i.type||"image/png",l=i.rendererOpts||{};return a.toDataURL(o,l.quality)}});var di=ee(si=>{var to=Et();function oi(e,n){let t=e.a/255,r=n+'="'+e.hex+'"';return t<1?r+" "+n+'-opacity="'+t.toFixed(2).slice(1)+'"':r}function Mt(e,n,t){let r=e+n;return typeof t<"u"&&(r+=" "+t),r}function ro(e,n,t){let r="",i=0,a=!1,o=0;for(let l=0;l<e.length;l++){let d=Math.floor(l%n),c=Math.floor(l/n);!d&&!a&&(a=!0),e[l]?(o++,l>0&&d>0&&e[l-1]||(r+=a?Mt("M",d+t,.5+c+t):Mt("m",i,0),i=0,a=!1),d+1<n&&e[l+1]||(r+=Mt("h",o),o=0)):i++}return r}si.render=function(n,t,r){let i=to.getOptions(t),a=n.modules.size,o=n.modules.data,l=a+i.margin*2,d=i.color.light.a?"<path "+oi(i.color.light,"fill")+' d="M0 0h'+l+"v"+l+'H0z"/>':"",c="<path "+oi(i.color.dark,"stroke")+' d="'+ro(o,a,i.margin)+'"/>',u='viewBox="0 0 '+l+" "+l+'"',p='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+u+' shape-rendering="crispEdges">'+d+c+`</svg>
    `;return typeof r=="function"&&r(null,p),p}});var ui=ee(kn=>{var io=pr(),Rt=ri(),li=ai(),ao=di();function _t(e,n,t,r,i){let a=[].slice.call(arguments,1),o=a.length,l=typeof a[o-1]=="function";if(!l&&!io())throw new Error("Callback required as last argument");if(l){if(o<2)throw new Error("Too few arguments provided");o===2?(i=t,t=n,n=r=void 0):o===3&&(n.getContext&&typeof i>"u"?(i=r,r=void 0):(i=r,r=t,t=n,n=void 0))}else{if(o<1)throw new Error("Too few arguments provided");return o===1?(t=n,n=r=void 0):o===2&&!n.getContext&&(r=t,t=n,n=void 0),new Promise(function(d,c){try{let u=Rt.create(t,r);d(e(u,n,r))}catch(u){c(u)}})}try{let d=Rt.create(t,r);i(null,e(d,n,r))}catch(d){i(d)}}kn.create=Rt.create;kn.toCanvas=_t.bind(null,li.render);kn.toDataURL=_t.bind(null,li.renderToDataURL);kn.toString=_t.bind(null,function(e,n,t){return ao.render(e,t)})});var Qo={};ca(Qo,{apply:()=>Yo,inject:()=>Ho,name:()=>Go,resolveRequestUrl:()=>Wi});module.exports=pa(Qo);var w=require("react"),Ji=ur(ui(),1);var jn={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},ci={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function Vn(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?ci:jn}function Kn(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Gn=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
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
    `;var Sn="2026-12-26.1";var pi={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},fi={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var mi="data-dpui-style",Pt="data-dpui-rev",At=Symbol.for("dsh-provider-ui.style-refcount.v2"),Ot=globalThis;function oo(){return Ot[At]||(Ot[At]={counts:new WeakMap}),Ot[At].counts}function so(e,n){return e.localeCompare(n,"en",{numeric:!0})}function Hn(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=oo(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${mi}="${"v2"}"]`,i=e.head.querySelector(r);if(!i)i=e.createElement("style"),i.setAttribute(mi,"v2"),i.setAttribute(Pt,Sn),i.textContent=Gn,e.head.appendChild(i);else{let o=i.getAttribute(Pt)??"";so(Sn,o)>0&&(i.setAttribute(Pt,Sn),i.textContent=Gn)}let a=!1;return()=>{if(a)return;a=!0;let o=n.get(e)??0;o<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,o-1)}}function lo(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function uo(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function gi(e,n){if(uo(e))return 0;let t=pi[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let i=r.getComputedStyle(e).getPropertyValue(fi[n]);return lo(i)??t}catch{return t}}var vi=require("react"),hi="data-dpui-gutter",Bt=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),Lt=globalThis;function co(){return Lt[Bt]||(Lt[Bt]=new WeakMap),Lt[Bt]}function po(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function bi(e,n=!0){(0,vi.useEffect)(()=>{if(!n)return;let t=po(e.current);if(!t)return;let r=co(),i=r.get(t)??0;return r.set(t,i+1),i===0&&t.setAttribute(hi,"stable"),()=>{let a=r.get(t)??0;a<=1?(r.delete(t),t.removeAttribute(hi)):r.set(t,a-1)}},[n,e])}var xi="data-dpui-page-zoom";function wi(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function Nn(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(xi)??e.documentElement?.getAttribute(xi);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?wi(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let i=e.documentElement?wi(t.getComputedStyle(e.documentElement).zoom):null;if(i!==null&&i!==1)return i}return 1}function Si(e,n=Nn()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function Dt(e,n=Nn()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function Ci(e=typeof window>"u"?void 0:window,n=Nn(e?.document)){return Dt({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function Xe(e,n){return Number.isFinite(e)?e:n}function Ni(e,n,t,r={}){let i=Math.max(0,Xe(r.margin??12,12)),a=Math.max(0,Xe(r.gap??8,8)),o=r.side??"above",l=r.align??"end",d=Math.max(0,Xe(n.width,0)),c=Math.max(0,Xe(n.height,0)),u=Math.max(0,Xe(t.width,0)),f=Math.max(0,Xe(t.height,0)),p={above:Math.max(0,e.top-a-i),below:Math.max(0,f-e.bottom-a-i),left:Math.max(0,e.left-a-i),right:Math.max(0,u-e.right-a-i)},h={above:"below",below:"above",left:"right",right:"left"},v=o==="left"||o==="right"?d:c,g=h[o],N=p[o]>=v||p[o]>=p[g]?o:g,y=Math.max(0,Xe(r.minHeight??120,120)),m=N==="above"||N==="below"?p[N]:Math.max(0,f-i*2),k=Math.min(r.maxHeight??520,Math.max(y,m)),S=Math.max(0,Math.min(k,Math.max(y,f-i*2))),P=Math.min(c,S),A=l==="end"?e.right-d:e.left,b=l==="end"?"right":"left",C=A,U=e.bottom+a,z=`${b} top`;N==="above"?(C=A,U=e.top-P-a,z=`${b} bottom`):N==="below"?(C=A,U=e.bottom+a,z=`${b} top`):N==="left"?(C=e.left-d-a,U=e.bottom-P,z="right bottom"):(C=e.right+a,U=e.bottom-P,z="left bottom");let V=Math.max(i,u-d-i),ne=Math.max(i,f-P-i);return C=Math.min(Math.max(i,C),V),U=Math.min(Math.max(i,U),ne),{left:C,top:U,maxHeight:S,side:N,transformOrigin:z}}var yi=Symbol.for("dsh-provider-ui.overlay-registry.v2"),ki=globalThis;function zt(){let e=ki[yi];if(e)return e;let n={popovers:new Map,modals:[]};return ki[yi]=n,n}function Ti(e,n){let t=zt();for(let[i,a]of Array.from(t.popovers.entries()))i!==e&&a.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}function Ei(e,n){let t=zt();t.modals=t.modals.filter(i=>i.id!==e),t.modals.push({id:e,close:n});let r=!1;return()=>{if(r)return;r=!0;let i=t.modals.findIndex(a=>a.id===e&&a.close===n);i>=0&&t.modals.splice(i,1)}}function $t(e){let n=zt().modals;return n.length>0&&n[n.length-1]?.id===e}var ae=require("react");function Yn({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[i,a]=(0,ae.useState)(e),[o,l]=(0,ae.useState)(!1),d=(0,ae.useRef)(!1),c=(0,ae.useRef)(!1),u=(0,ae.useRef)(e),f=(0,ae.useRef)(e),p=(0,ae.useRef)(null),h=(0,ae.useCallback)(()=>{p.current!==null&&(clearTimeout(p.current),p.current=null)},[]);(0,ae.useEffect)(()=>h,[h]),(0,ae.useEffect)(()=>{!d.current&&!c.current&&(f.current=e,u.current=e,a(e))},[e]);let v=(0,ae.useCallback)(b=>{h(),c.current=!1;let C=r?b.trim():b;f.current=C,u.current=C,C!==b&&a(C),C!==e&&n(C)},[h,n,r,e]),g=(0,ae.useCallback)(b=>{t<=0||(h(),p.current=setTimeout(()=>{p.current=null,d.current||v(b)},t))},[h,t,v]),N=(0,ae.useCallback)(()=>{d.current||v(f.current)},[v]),y=(0,ae.useCallback)(()=>{h(),c.current=!1;let b=u.current;f.current=b,a(b)},[h]),m=(0,ae.useCallback)(b=>{let C=b.target.value;c.current||(u.current=e,c.current=!0),f.current=C,a(C),d.current||g(C)},[g,e]),k=(0,ae.useCallback)(()=>{d.current=!0,l(!0),h()},[h]),S=(0,ae.useCallback)(b=>{d.current=!1,l(!1);let C=b.currentTarget.value;f.current=C,a(C),g(C)},[g]),P=(0,ae.useCallback)(()=>{!d.current&&c.current&&v(f.current)},[v]),A=(0,ae.useCallback)(b=>{d.current||b.nativeEvent.isComposing||(b.key==="Escape"?(b.preventDefault(),y()):b.key==="Enter"&&b.currentTarget.tagName==="INPUT"&&v(f.current))},[v,y]);return{value:i,dirty:i!==e,composing:o,commitNow:N,revert:y,inputProps:{value:i,onChange:m,onCompositionStart:k,onCompositionEnd:S,onBlur:P,onKeyDown:A}}}var G=require("react");function fo(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function Ii(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function qt(e,n){if(n.size===0)return e;let t={...e};for(let[r,i]of n)t[r]=i.value;return t}function mo(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let i of r.keys)t.add(i);return t}function Ut({source:e,revision:n,onCommit:t,isFieldEqual:r=fo,rejectedMessage:i="Settings update was rejected"}){let a=(0,G.useRef)(e),o=(0,G.useRef)(n),l=(0,G.useRef)(t),d=(0,G.useRef)(r),c=(0,G.useRef)(i),u=(0,G.useRef)(!0),f=(0,G.useRef)(0),p=(0,G.useRef)(!1),h=(0,G.useRef)(null),v=(0,G.useRef)([]),g=(0,G.useRef)(new Map),N=(0,G.useRef)({}),y=(0,G.useRef)(new Map),[m,k]=(0,G.useState)(()=>new Map),[S,P]=(0,G.useState)(()=>new Set),[A,b]=(0,G.useState)(()=>({})),C=(0,G.useCallback)(()=>{for(let[R,j]of g.current)Ii(j,a.current[R],o.current,d.current)&&g.current.delete(R)},[]),U=(0,G.useCallback)(()=>{u.current&&(C(),k(new Map(g.current)),P(mo(h.current,v.current)),b({...N.current}))},[C]);(0,G.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,G.useEffect)(()=>{a.current=e,o.current=n,l.current=t,d.current=r,c.current=i,C()},[r,t,C,i,n,e]);let z=(0,G.useCallback)(async()=>{if(!p.current){p.current=!0;try{for(;v.current.length>0;){let R=v.current.shift();h.current=R,U();let j=qt(a.current,g.current),H=!1,se;try{H=await l.current(R.patch,j)!==!1,H||(se=new Error(c.current))}catch(T){H=!1,se=T}h.current=null;for(let T of R.keys){let B=g.current.get(T);!B||B.generation!==R.generation||(H?d.current(a.current[T],B.value)?g.current.delete(T):g.current.set(T,{...B,settled:!0,settledRevision:o.current}):(g.current.delete(T),N.current={...N.current,[T]:se},y.current.set(T,R.patch)))}U();for(let T of R.resolvers)T(H)}}finally{p.current=!1,h.current=null}}},[U]),V=(0,G.useCallback)(R=>{let j=Object.keys(R);if(j.length===0)return Promise.resolve(!0);C();let H=qt(a.current,g.current);if(!j.some(I=>!d.current(H[I],R[I])||N.current[I]!==void 0))return Promise.resolve(!0);let T=++f.current,B={...N.current};for(let I of j){delete B[I],y.current.delete(I);let K=g.current.get(I);g.current.set(I,{value:R[I],generation:T,settled:!1,baseValue:K?K.baseValue:a.current[I],settledRevision:void 0})}N.current=B;let ce=j.map(String).toSorted().join("\0");return new Promise(I=>{let K=v.current[v.current.length-1];K&&K.keySig===ce?(K.patch={...K.patch,...R},K.generation=T,K.resolvers.push(I)):v.current.push({keys:j,keySig:ce,patch:{...R},generation:T,resolvers:[I]}),U(),z()})},[z,C,U]),ne=(0,G.useCallback)((R,j)=>{let H={[R]:j};return V(H)},[V]),F=(0,G.useCallback)(async R=>{if(R!==void 0){let se=y.current.get(R);return se?V(se):!0}let j=Array.from(new Set(y.current.values()));if(j.length===0)return!0;let H=!0;for(let se of j)await V(se)||(H=!1);return H},[V]),fe=(0,G.useCallback)(R=>{if(R!==void 0){if(N.current[R]===void 0&&!y.current.has(R))return;let j={...N.current};delete j[R],N.current=j,y.current.delete(R)}else{if(Object.keys(N.current).length===0&&y.current.size===0)return;N.current={},y.current.clear()}U()},[U]),X;for(let[R,j]of m)Ii(j,e[R],n,r)&&(X??=new Map(m),X.delete(R));X&&k(X);let _=(0,G.useMemo)(()=>qt(e,m),[e,m]),M=(0,G.useCallback)(R=>S.has(R),[S]),$=(0,G.useCallback)(R=>A[R],[A]);return{value:_,pending:S.size>0,pendingKeys:S,errors:A,isPending:M,errorOf:$,update:V,setField:ne,retry:F,clearError:fe}}var Qn=require("react/jsx-runtime"),pe=require("react");var Jn={isMobile:!1,embedded:!1,messages:jn},Wn=(0,pe.createContext)(Jn);function Ri(e){let[n,t]=(0,pe.useState)(()=>e&&typeof document<"u"?Kn(document):void 0);return(0,pe.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(Kn(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let i=new window.MutationObserver(r);return i.observe(document.documentElement,{attributeFilter:["lang"]}),()=>i.disconnect()},[e]),e?n:void 0}function he(){return(0,pe.useContext)(Wn)}function _i({portal:e,viewport:n,theme:t,locale:r,isMobile:i,embedded:a,close:o,messages:l,children:d}){(0,pe.useInsertionEffect)(()=>Hn(),[]);let c=(0,pe.useContext)(Wn),u=c===Jn,f=r===void 0&&c.locale===void 0,p=Ri(f),h=r??c.locale??p,v=(0,pe.useMemo)(()=>{let N=u||r!==void 0&&r!==c.locale?Vn(h):c.messages;return l?{...N,...l}:N},[u,r,l,c.locale,c.messages,h]),g=(0,pe.useMemo)(()=>({portal:e??c.portal,viewport:n??c.viewport,theme:t??c.theme,locale:h,isMobile:i??c.isMobile,embedded:a??c.embedded,close:o??c.close,messages:v}),[o,a,i,v,c,e,h,t,n]);return(0,Qn.jsx)(Wn.Provider,{value:g,children:d})}function Mi(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function Ze({theme:e,contents:n=!1,className:t,style:r,ref:i,children:a,...o}){let l=he(),d=l===Jn,c=Ri(d),[u,f]=(0,pe.useState)(()=>typeof document>"u"?void 0:Mi(document));(0,pe.useInsertionEffect)(()=>Hn(),[]),(0,pe.useEffect)(()=>{let k=()=>f(Mi(document));k();let S=new window.MutationObserver(k);for(let P of[document.documentElement,document.body])S.observe(P,{attributeFilter:["class","data-ds-dark-theme"]});return()=>S.disconnect()},[]);let p=u??"light",h=e??l.theme,v=h??u,g=h&&h!==p?h:void 0,N=n?{display:"contents",...r}:r,y=(0,pe.useMemo)(()=>d&&c?{...Jn,locale:c,messages:Vn(c)}:null,[c,d]),m=y?(0,Qn.jsx)(Wn.Provider,{value:y,children:a}):a;return(0,Qn.jsx)("div",{...o,ref:i,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":v,"data-dpui-theme-force":g,style:N,children:m})}var je=require("react/jsx-runtime"),_e=require("react");var ue=(...e)=>e.filter(Boolean).join(" ");function Ft(e,n){return typeof e=="string"&&e.length>0?e:n}function O({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:i,className:a,type:o="button",children:l,ref:d,...c}){return(0,je.jsxs)("button",{...c,ref:d,type:o,className:ue("dp2-button",a),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:i||t,"aria-busy":t||void 0,children:[t?(0,je.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,je.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:l})]})}function jt({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:i=3e3,onKeyDown:a,variant:o="danger",...l}){let{messages:d}=he(),[c,u]=(0,_e.useState)(!1),f=(0,_e.useRef)(null);r&&c&&u(!1);let p=(0,_e.useCallback)(()=>{f.current!==null&&clearTimeout(f.current),f.current=null},[]);return(0,_e.useEffect)(()=>p,[p]),(0,_e.useEffect)(()=>{r&&p()},[p,r]),(0,je.jsx)(O,{...l,variant:o,disabled:r,onClick:()=>{if(!r){if(c){p(),u(!1),t();return}u(!0),p(),f.current=setTimeout(()=>{f.current=null,u(!1)},i)}},onKeyDown:g=>{c&&g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),p(),u(!1)),a?.(g)},"aria-live":"polite","data-confirming":c?"true":void 0,children:c?n??d.confirm:e})}function Te({checked:e,onChange:n,disabled:t,className:r,ref:i,...a}){let[o,l]=(0,_e.useState)(!1);return(0,je.jsx)("button",{...a,ref:i,type:"button",role:"switch",className:ue("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":o?"true":void 0,onClick:()=>{t||(l(!0),n(!e))},children:(0,je.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var cn=require("react/jsx-runtime"),go=require("react");function ze({className:e,ref:n,...t}){return(0,cn.jsx)("input",{...t,ref:n,className:ue("dp2-input",e)})}function Xn({className:e,ref:n,...t}){return(0,cn.jsx)("textarea",{...t,ref:n,className:ue("dp2-textarea",e)})}function Vt({className:e,ref:n,...t}){return(0,cn.jsx)("select",{...t,ref:n,className:ue("dp2-select",e)})}var we=require("react/jsx-runtime"),Zn=require("react");function Tn({tone:e="default",className:n,...t}){return(0,we.jsx)("span",{...t,className:ue("dp2-tag",n),"data-tone":e})}function Kt({active:e=!1,className:n,ref:t,type:r="button",...i}){return(0,we.jsx)("button",{...i,ref:t,type:r,className:ue("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Gt({tone:e="idle",className:n,...t}){return(0,we.jsx)("span",{...t,"aria-hidden":"true",className:ue("dp2-status-dot",n),"data-tone":e})}function pn({kind:e="info",icon:n,title:t,action:r,dismissible:i=!1,onDismiss:a,dismissLabel:o,role:l,className:d,children:c,...u}){let{messages:f}=he(),[p,h]=(0,Zn.useState)(!1);if(p)return null;let v=o??f.dismiss,g=Ft(o,f.dismiss),N=r!==void 0||i;return(0,we.jsxs)("div",{...u,className:ue("dp2-notice",d),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":i?"true":void 0,role:l??(e==="error"?"alert":"status"),children:[n!==void 0?(0,we.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,we.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,we.jsx)("div",{className:"dp2-notice-title",children:t}):null,c!==void 0?(0,we.jsx)("div",{className:"dp2-notice-content",children:c}):null]}),N?(0,we.jsxs)("div",{className:"dp2-notice-actions",children:[r,i?(0,we.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":g,onClick:()=>{a||h(!0),a?.()},children:(0,we.jsx)("span",{"aria-hidden":"true",children:v})}):null]}):null]})}function Ee({label:e,value:n,className:t,...r}){return(0,we.jsxs)("div",{...r,className:ue("dp2-key-value",t),children:[(0,we.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,we.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var Ve=require("react/jsx-runtime");function ve({as:e="span",size:n="sm",tone:t="default",weight:r,mono:i=!1,truncate:a=!1,wrap:o,htmlFor:l,className:d,...c}){return(0,Ve.jsx)(e,{...c,htmlFor:e==="label"?l:void 0,className:ue("dp2-text",d),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":i?"true":void 0,"data-truncate":a?"true":void 0,"data-wrap":o})}function et({icon:e,title:n,description:t,action:r,surface:i="card",align:a="center",compact:o=!1,className:l,...d}){return(0,Ve.jsxs)("div",{...d,className:ue("dp2-empty-state",l),"data-surface":i,"data-align":a,"data-compact":o?"true":void 0,children:[e!==void 0?(0,Ve.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,Ve.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,Ve.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,Ve.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var Ht=require("react/jsx-runtime");function be({gap:e,className:n,style:t,...r}){return(0,Ht.jsx)("div",{...r,className:ue("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function oe({gap:e,between:n=!1,wrap:t=!0,align:r,className:i,style:a,...o}){return(0,Ht.jsx)("div",{...o,className:ue("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",i),"data-align":r&&r!=="center"?r:void 0,style:{...a,...e?{"--dp2-row-gap":e}:void 0}})}var nt=require("react/jsx-runtime"),ke=require("react");function tt({className:e,children:n,ref:t,...r}){return(0,nt.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function ho(e){return e.querySelector('[data-active="true"]')}function rt(e){let n=(0,ke.useRef)(null),t=(0,ke.useRef)(null),r=(0,ke.useRef)(null),i=(0,ke.useRef)(null),a=(0,ke.useRef)(!1),o=(0,ke.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),l=(0,ke.useCallback)(()=>{let u=n.current;if(!u)return;let f=ho(u);if(!f){i.current=null,a.current=!1,u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated");return}let p=u.getBoundingClientRect(),h=f.getBoundingClientRect();if(p.width<=0||h.width<=0||h.height<=0)return;let v=u.offsetWidth>0?p.width/u.offsetWidth:1,g=Number.isFinite(v)&&v>0?v:1,N=Math.round(((h.left-p.left)/g-u.clientLeft)*100)/100,y=Math.round(((h.top-p.top)/g-u.clientTop)*100)/100,m=Math.round(h.width/g*100)/100,k=Math.round(h.height/g*100)/100,S=i.current;S&&S.x===N&&S.y===y&&S.w===m&&S.h===k||(i.current={x:N,y,w:m,h:k},u.style.setProperty("--dp2-highlight-x",`${N}px`),u.style.setProperty("--dp2-highlight-y",`${y}px`),u.style.setProperty("--dp2-highlight-w",`${m}px`),u.style.setProperty("--dp2-highlight-h",`${k}px`),u.setAttribute("data-has-highlight","true"),a.current||(a.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),d=(0,ke.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){l();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,l()})},[l]),c=(0,ke.useCallback)(()=>{o(),i.current=null,a.current=!1;let u=n.current;u&&(u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated"),u.style.removeProperty("--dp2-highlight-x"),u.style.removeProperty("--dp2-highlight-y"),u.style.removeProperty("--dp2-highlight-w"),u.style.removeProperty("--dp2-highlight-h"))},[o]);return(0,ke.useLayoutEffect)(l,[e,l]),(0,ke.useLayoutEffect)(()=>{let u=n.current;if(!u)return c;let f=typeof ResizeObserver=="function"?new ResizeObserver(d):null,p=new Set,h=()=>{if(!f)return;let N=new Set(Array.from(u.children));for(let y of p)N.has(y)||(f.unobserve(y),p.delete(y));for(let y of N)p.has(y)||(f.observe(y),p.add(y))};f?.observe(u),h();let v=typeof MutationObserver=="function"?new MutationObserver(()=>{h(),d()}):null;v?.observe(u,{childList:!0});let g=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{g||d()}),()=>{g=!0,v?.disconnect(),f?.disconnect(),p.clear(),c()}},[d,c]),{ref:n,handle:{reflow:d,release:c}}}function Pi(e,n,t){for(let r=1;r<=e.length;r+=1){let i=(n+t*r+e.length)%e.length;if(!e[i]?.disabled)return i}return-1}function Yt(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function it({options:e,value:n,onChange:t,ariaLabel:r,disabled:i=!1,className:a}){let{ref:o}=rt(n),l=(0,ke.useRef)([]),d=e.findIndex(f=>f.value===n&&!f.disabled),c=d>=0?d:Yt(e,!1),u=(f,p)=>{if(i)return;let h=-1;if(f.key==="ArrowRight"||f.key==="ArrowDown"?h=Pi(e,p,1):f.key==="ArrowLeft"||f.key==="ArrowUp"?h=Pi(e,p,-1):f.key==="Home"?h=Yt(e,!1):f.key==="End"&&(h=Yt(e,!0)),h<0)return;f.preventDefault(),l.current[h]?.focus();let v=e[h];v&&!v.disabled&&v.value!==n&&t(v.value)};return(0,nt.jsx)(tt,{ref:o,className:a,role:"radiogroup","aria-label":r,"aria-disabled":i||void 0,children:e.map((f,p)=>{let h=f.value===n,v=i||f.disabled;return(0,nt.jsx)("button",{ref:g=>{l.current[p]=g},type:"button",className:"dp2-segment",role:"radio","aria-checked":h,"data-active":h?"true":void 0,tabIndex:p===c?0:-1,disabled:v,onClick:()=>{!v&&f.value!==n&&t(f.value)},onKeyDown:g=>u(g,p),children:f.label},f.value)})})}var Z=require("react/jsx-runtime"),D=ur(require("react"),1);function Ai(e){return e?Array.from(e.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(n=>!n.closest("[inert]")&&!n.hidden):[]}var vo=280,bo=160;function xo(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function Qt(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Oi(e,n){let[t,r]=(0,D.useState)(e),[i,a]=(0,D.useState)(e),o=(0,D.useRef)(void 0);return e&&!t&&r(!0),!e&&i&&a(!1),(0,D.useEffect)(()=>()=>{o.current!==void 0&&clearTimeout(o.current)},[]),(0,D.useEffect)(()=>{if(e){o.current!==void 0&&(clearTimeout(o.current),o.current=void 0);let c=!1;return queueMicrotask(()=>{c||a(!0)}),()=>{c=!0}}if(!t)return;let l=n.current,d=l?gi(l,"exit"):0;if(d<=0){let c=!1;return queueMicrotask(()=>{c||r(!1)}),()=>{c=!0}}return o.current=setTimeout(()=>{o.current=void 0,r(!1)},d),()=>{o.current!==void 0&&(clearTimeout(o.current),o.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&i}}function wo(e){return e!==null&&!e.closest("[inert]")}function yo(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function Bi({trigger:e,title:n,children:t,open:r,defaultOpen:i=!1,onOpenChange:a,closeLabel:o,showClose:l=!0,headerAction:d,className:c,side:u="above",align:f="end"}){let p=he(),h=o??p.messages.close,v=(0,D.useRef)(null),g=(0,D.useRef)(null),N=(0,D.useRef)(null),[y,m]=(0,D.useState)(i),k=r!==void 0,S=k?r:y,[P,A]=(0,D.useState)(null),{present:b,visible:C}=Oi(S,g),U=(0,D.useRef)(S);(0,D.useEffect)(()=>{U.current=S},[S]);let V=`dp2-popover-${(0,D.useId)()}`,ne=`${V}-title`,F=typeof n=="string"&&n.trim().length>0,fe=(0,D.useRef)(null),X=(0,D.useCallback)(I=>{I&&!wo(v.current)||(I&&(N.current=v.current),U.current=I,k||m(I),a?.(I))},[k,a]),_=(0,D.useCallback)(()=>{let I=v.current,K=g.current;if(!I||!K||typeof window>"u")return;let ie=Nn(I.ownerDocument),E=Si(I.getBoundingClientRect(),ie),Y=p.viewport?Dt(p.viewport,ie):Ci(window,ie);A(Ni(E,{width:K.offsetWidth||vo,height:K.offsetHeight||bo},Y,{side:u,align:f}))},[f,u,p.viewport]);(0,D.useLayoutEffect)(()=>{if(!b)return;_();let I=g.current,K=v.current,ie=typeof ResizeObserver>"u"?null:new ResizeObserver(_);ie&&(I&&ie.observe(I),K&&ie.observe(K));let E=()=>_();return window.addEventListener("resize",E),window.addEventListener("scroll",E,!0),()=>{ie?.disconnect(),window.removeEventListener("resize",E),window.removeEventListener("scroll",E,!0)}},[_,b]),(0,D.useEffect)(()=>{if(!(!b||!S))return fe.current?.(),fe.current=Ti(V,()=>X(!1)),()=>{fe.current?.(),fe.current=null}},[V,S,b,X]);let M=(0,D.useCallback)(I=>{I.key==="Escape"&&(I.preventDefault(),X(!1),Qt(N,U))},[X]);(0,D.useEffect)(()=>{if(!b||!S||!C||typeof document>"u")return;let I=g.current;I&&!I.contains(document.activeElement)&&I.focus({preventScroll:!0})},[S,b,C]),(0,D.useEffect)(()=>{if(!b||!S||typeof document>"u")return;let I=K=>{let ie=K.target;!ie||v.current?.contains(ie)||g.current?.contains(ie)||X(!1)};return document.addEventListener("pointerdown",I,!0),p.portal||document.addEventListener("keydown",M,!0),()=>{document.removeEventListener("pointerdown",I,!0),p.portal||document.removeEventListener("keydown",M,!0)}},[M,S,b,X,p.portal]);let $=(0,D.useCallback)(I=>{let K=I.key;if(K!=="ArrowDown"&&K!=="ArrowUp"&&K!=="Home"&&K!=="End")return;let ie=g.current;if(!ie)return;let E=ie.ownerDocument.activeElement;if(E&&(E.tagName==="INPUT"||E.tagName==="TEXTAREA"||E.tagName==="SELECT"))return;let Y=Array.from(ie.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(me=>!me.closest("[inert]")&&!me.hidden);if(Y.length===0)return;I.preventDefault();let Q=E?Y.indexOf(E):-1,J=0;K==="Home"?J=0:K==="End"?J=Y.length-1:K==="ArrowDown"?J=Q<0?0:(Q+1)%Y.length:K==="ArrowUp"&&(J=Q<0?Y.length-1:(Q-1+Y.length)%Y.length),Y[J]?.focus()},[]),R=e.props.ref,j=e.props.onClick,H=(0,D.useCallback)(I=>{v.current=I,xo(R,I)},[R]),se=D.default.cloneElement(e,{ref:H,"aria-haspopup":"dialog","aria-expanded":S,onClick:I=>{j?.(I),I.defaultPrevented||X(!S)}}),T=b?(0,Z.jsxs)("div",{ref:g,className:c?`dp2-popover ${c}`:"dp2-popover","data-open":C?"true":"false","data-placement":P?.side??u,role:"dialog","aria-label":F?n:void 0,"aria-labelledby":F?void 0:ne,style:yo(P,C),tabIndex:-1,onKeyDown:$,children:[(0,Z.jsxs)("div",{className:"dp2-overlay-head",children:[(0,Z.jsx)("strong",{id:ne,className:"dp2-overlay-title",title:F?n:void 0,children:n}),d!==void 0||l?(0,Z.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,Z.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":h,onClick:()=>{X(!1),Qt(N,U)},children:h}):null]}):null]}),(0,Z.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,B=p.portal,ce=T?B?(0,Z.jsx)(B,{onKeyDownCapture:M,children:(0,Z.jsx)(Ze,{contents:!0,children:T})}):T:null;return(0,Z.jsxs)(Z.Fragment,{children:[se,ce]})}function Li({icon:e,description:n,className:t,children:r,type:i="button",...a}){return(0,Z.jsxs)("button",{...a,type:i,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,Z.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,Z.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,Z.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,Z.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function Di({className:e}){return(0,Z.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}function at({open:e,onOpenChange:n,title:t,children:r,footer:i,size:a="md",closeLabel:o,showClose:l=!0,headerAction:d,className:c}){let u=he(),f=o??u.messages.close,p=(0,D.useRef)(null),h=(0,D.useRef)(null),{present:v,visible:g}=Oi(e,p),N=(0,D.useRef)(e);(0,D.useEffect)(()=>{N.current=e},[e]);let m=`dp2-modal-${(0,D.useId)()}`,k=`${m}-title`,S=typeof t=="string"&&t.trim().length>0,P=(0,D.useRef)(null),A=(0,D.useCallback)(()=>{N.current=!1,n?.(!1),Qt(h,N)},[n]);(0,D.useEffect)(()=>{if(!(!v||!e))return P.current?.(),P.current=Ei(m,A),()=>{P.current?.(),P.current=null}},[m,e,v,A]);let b=(0,D.useCallback)(z=>{if(!$t(m))return;if(z.key==="Escape"){z.preventDefault(),A();return}if(z.key!=="Tab"||!p.current)return;let V=Ai(p.current);if(V.length===0){z.preventDefault(),p.current.focus();return}let ne=V[0],F=V[V.length-1];!ne||!F||(z.shiftKey&&document.activeElement===ne?(z.preventDefault(),F.focus()):!z.shiftKey&&document.activeElement===F&&(z.preventDefault(),ne.focus()))},[m,A]);(0,D.useEffect)(()=>{if(!v||!e||!g||typeof document>"u")return;let z=p.current;if(!z||z.contains(document.activeElement))return;let V=Ai(z)[0],ne=!1;return queueMicrotask(()=>{if(ne)return;let F=V??z;F.isConnected&&F.focus()}),()=>{ne=!0}},[e,v,g]),(0,D.useEffect)(()=>{if(!(!v||!e||typeof document>"u"))return u.portal||document.addEventListener("keydown",b,!0),()=>{u.portal||document.removeEventListener("keydown",b,!0)}},[b,e,v,u.portal]),(0,D.useLayoutEffect)(()=>{e&&typeof document<"u"&&document.activeElement&&document.activeElement!==document.body&&(h.current=document.activeElement)},[e]);let C=v?(0,Z.jsx)("div",{className:"dp2-modal-scrim","data-open":g?"true":"false",onPointerDown:z=>{z.target===z.currentTarget&&$t(m)&&A()},children:(0,Z.jsxs)("div",{ref:p,className:c?`dp2-modal ${c}`:"dp2-modal","data-size":a,role:"dialog","aria-modal":"true","aria-label":S?t:void 0,"aria-labelledby":S?void 0:k,tabIndex:-1,children:[(0,Z.jsxs)("div",{className:"dp2-overlay-head",children:[(0,Z.jsx)("strong",{id:k,className:"dp2-overlay-title",children:t}),d!==void 0||l?(0,Z.jsxs)("div",{className:"dp2-overlay-actions",children:[d,l?(0,Z.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":f,onClick:A,children:f}):null]}):null]}),(0,Z.jsx)("div",{className:"dp2-overlay-body",children:r}),i!==void 0?(0,Z.jsx)("div",{className:"dp2-overlay-foot",children:i}):null]})}):null,U=u.portal;return C?U?(0,Z.jsx)(U,{onKeyDownCapture:b,children:(0,Z.jsx)(Ze,{contents:!0,children:C})}):C:null}var En=require("react/jsx-runtime");function Pe({title:e,children:n,className:t,...r}){return(0,En.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,En.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,En.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var Ie=require("react/jsx-runtime"),zi=require("react");function ko({title:e,description:n,actions:t,children:r,readOnly:i=!1,variant:a,className:o}){let l=he(),d=(0,zi.useRef)(null);bi(d,!0);let c=a??(l.embedded?"embedded":"section"),u=e!==void 0||n!==void 0||t!==void 0;return(0,Ie.jsxs)("div",{ref:d,className:o?`dp2-settings-page ${o}`:"dp2-settings-page","data-variant":c,"data-embedded":l.embedded?"true":"false","data-readonly":i?"true":void 0,children:[u?(0,Ie.jsxs)("header",{className:"dp2-settings-header",children:[(0,Ie.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,Ie.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,Ie.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,Ie.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,Ie.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:i,children:(0,Ie.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function Jt(e){return(0,Ie.jsx)(Ze,{className:"dp2-settings-root",children:(0,Ie.jsx)(ko,{...e})})}var Se=require("react/jsx-runtime");function Me({title:e,description:n,control:t,aside:r,lead:i,children:a,note:o,noteTone:l="muted",busy:d=!1,error:c,onRetry:u,retryLabel:f,sub:p=!1,nested:h=!1,disabled:v=!1,layout:g="inline",controlWidth:N="compact",className:y,...m}){let{messages:k}=he(),S=t??a,P=c!=null&&c!==!1,A=["dp2-settings-row",y].filter(Boolean).join(" ");return(0,Se.jsxs)("div",{className:A,"data-layout":g,"data-control-width":N,"data-sub":p?"true":void 0,"data-nested":h?"true":void 0,"data-disabled":v?"true":void 0,"data-busy":d?"true":void 0,"data-error":P?"true":void 0,...m,children:[(0,Se.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,Se.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,Se.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[i!==void 0?(0,Se.jsx)("div",{className:"dp2-settings-row-lead",children:i}):null,(0,Se.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,Se.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,Se.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,o!==void 0?(0,Se.jsx)("div",{className:"dp2-settings-row-note","data-tone":l,children:o}):null,P?(0,Se.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,Se.jsx)("span",{className:"dp2-settings-row-error-text",children:c}),u?(0,Se.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:v||d,onClick:u,children:f??k.retry}):null]}):null]}),S!==void 0?(0,Se.jsx)("div",{className:"dp2-settings-row-control","aria-busy":d?"true":void 0,children:S}):null]})}var Ae=require("react/jsx-runtime"),en=require("react");function $i(e){return e.find(n=>!n.disabled)?.id}function Wt({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:i="Settings sections",className:a}){let[o,l]=(0,en.useState)(()=>{let m=n??t;return m!==void 0&&e.some(k=>k.id===m&&!k.disabled)?m:$i(e)}),d=n??o??$i(e),c=e.findIndex(m=>m.id===d),[u,f]=(0,en.useState)(()=>({index:c,direction:"none"})),p=(0,en.useId)(),{ref:h}=rt(d),v=(0,en.useRef)([]),g=u.direction;if(c>=0&&c!==u.index){let m=u.index>=0?c>u.index?"forward":"back":"none";g=m,f({index:c,direction:m})}let N=m=>{let k=e.findIndex(S=>S.id===m);k<0||e[k]?.disabled||(k!==c&&f({index:k,direction:c>=0?k>=c?"forward":"back":"none"}),n===void 0&&l(m),r?.(m))},y=(m,k)=>{let S=-1,P=m.key==="ArrowRight"||m.key==="ArrowDown"?1:m.key==="ArrowLeft"||m.key==="ArrowUp"?-1:0;if(P)for(let b=1;b<=e.length;b+=1){let C=(k+P*b+e.length)%e.length;if(!e[C]?.disabled){S=C;break}}else if(m.key==="Home")S=e.findIndex(b=>!b.disabled);else if(m.key==="End"){for(let b=e.length-1;b>=0;b-=1)if(!e[b]?.disabled){S=b;break}}if(S<0)return;m.preventDefault(),v.current[S]?.focus();let A=e[S];A&&N(A.id)};return(0,Ae.jsxs)("div",{className:a?`dp2-settings-tabs ${a}`:"dp2-settings-tabs",children:[(0,Ae.jsx)(tt,{ref:h,role:"tablist","aria-label":i,className:"dp2-settings-tab-list",children:e.map((m,k)=>{let S=m.id===d;return(0,Ae.jsxs)("button",{ref:P=>{v.current[k]=P},type:"button",role:"tab",id:`${p}-${m.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":S,"aria-controls":`${p}-${m.id}-panel`,"data-active":S?"true":void 0,tabIndex:S?0:-1,disabled:m.disabled,onClick:()=>N(m.id),onKeyDown:P=>y(P,k),children:[m.icon?(0,Ae.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:m.icon}):null,(0,Ae.jsx)("span",{className:"dp2-settings-tab-label",children:m.label}),m.badge!==void 0?(0,Ae.jsx)("span",{className:"dp2-settings-tab-badge",children:m.badge}):null]},m.id)})}),(0,Ae.jsx)("div",{className:"dp2-settings-panels",children:e.map(m=>{let k=m.id===d;return!k&&!m.keepMounted?null:(0,Ae.jsx)("section",{id:`${p}-${m.id}-panel`,"aria-labelledby":`${p}-${m.id}-tab`,className:"dp2-settings-panel","data-active":k?"true":void 0,"data-direction":k&&g!=="none"?g:void 0,role:"tabpanel","aria-hidden":!k,hidden:!k,tabIndex:0,children:m.content},m.id)})})]})}var L=require("react/jsx-runtime"),Oe=require("react");function So(e){return e instanceof Set?e:new Set(e)}function Co(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function Xt({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:i,onSearchChange:a,searchable:o=!0,searchPlaceholder:l,collapsibleGroups:d=!0,defaultCollapsedGroups:c=[],loading:u=!1,showEnabledFilter:f=!1,enabledOnlyLabel:p,onRefresh:h,refreshing:v=!1,refreshLabel:g,refreshingLabel:N,enableAllLabel:y,disableAllLabel:m,clearLabel:k,emptyState:S,noMatchesState:P,renderActions:A,className:b}){let{messages:C}=he(),[U,z]=(0,Oe.useState)(""),[V,ne]=(0,Oe.useState)(!1),[F,fe]=(0,Oe.useState)(()=>new Set(c)),X=i??U,_=E=>{i===void 0&&z(E),a?.(E)},M=(0,Oe.useMemo)(()=>So(n),[n]),R=X.trim().length>0||V,j=e.length===0&&(u||v),H=(0,Oe.useMemo)(()=>e.filter(E=>(!V||M.has(E.id))&&Co(E,X)),[V,M,e,X]),se=(0,Oe.useMemo)(()=>{let E=new Map;for(let Y of H){let Q=Y.group?.trim()||"",J=Q||"__ungrouped__",me=E.get(J);me?me.items.push(Y):E.set(J,{key:J,label:Q||void 0,items:[Y]})}return Array.from(E.values())},[H]),T=(0,Oe.useMemo)(()=>e.reduce((E,Y)=>E+(M.has(Y.id)?1:0),0),[M,e]),B=(0,Oe.useMemo)(()=>H.filter(E=>!E.disabled),[H]),ce=B.some(E=>!M.has(E.id)),I=B.some(E=>M.has(E.id)),K=E=>{fe(Y=>{let Q=new Set(Y);return Q.has(E)?Q.delete(E):Q.add(E),Q})},ie=o||h||r||e.length>0;return(0,L.jsxs)("div",{className:b?`dp2-model-list ${b}`:"dp2-model-list",children:[ie?(0,L.jsxs)("div",{className:"dp2-model-toolbar",children:[o?(0,L.jsxs)("div",{className:"dp2-model-search",children:[(0,L.jsx)(ze,{type:"search",value:X,onChange:E=>_(E.target.value),onKeyDown:E=>{E.key==="Escape"&&X.length>0&&(E.preventDefault(),_(""))},placeholder:l??C.searchModels,"aria-label":l??C.searchModels}),X.length>0?(0,L.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":k??C.clear,onClick:()=>_(""),children:k??C.clear}):null]}):null,(0,L.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,L.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:R?`${C.matched} ${H.length}/${e.length} \xB7 ${C.enabled} ${T}/${e.length}`:`${C.enabled} ${T}/${e.length}`}),f&&e.length>0?(0,L.jsx)(Kt,{className:"dp2-model-enabled-filter",active:V,onClick:()=>ne(E=>!E),children:p??C.enabledOnly}):null,r&&B.length>0?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(O,{size:"sm",variant:"subtle",disabled:!ce,onClick:()=>r(B.filter(E=>!M.has(E.id)).map(E=>E.id),!0),children:y??C.enableAll}),(0,L.jsx)(O,{size:"sm",variant:"subtle",disabled:!I,onClick:()=>r(B.filter(E=>M.has(E.id)).map(E=>E.id),!1),children:m??C.disableAll})]}):null,h?(0,L.jsx)(O,{size:"sm",variant:"default",loading:v,onClick:h,children:v?N??C.refreshing:g??C.refresh}):null]})]}):null,j?(0,L.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":C.refreshing,children:[0,1,2,3].map(E=>(0,L.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,L.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,L.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,L.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,L.jsx)("span",{className:"dp2-model-skeleton-switch"})]},E))}):e.length===0?(0,L.jsx)("div",{className:"dp2-model-empty",children:S??C.noModels}):H.length===0?(0,L.jsx)("div",{className:"dp2-model-empty",children:P??C.noMatches}):(0,L.jsx)("div",{className:"dp2-model-groups",children:se.map(E=>{let Y=!R&&E.label!==void 0&&d&&F.has(E.key),Q=E.items.reduce((J,me)=>J+(M.has(me.id)?1:0),0);return(0,L.jsxs)("section",{className:"dp2-model-group","data-collapsed":Y?"true":void 0,children:[E.label!==void 0?d?(0,L.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!Y,onClick:()=>K(E.key),children:[(0,L.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:Y?"\u25B8":"\u25BE"}),(0,L.jsx)("span",{className:"dp2-model-group-label",children:E.label}),(0,L.jsxs)("span",{className:"dp2-model-group-count",children:[Q,"/",E.items.length]})]}):(0,L.jsxs)("div",{className:"dp2-model-group-head",children:[(0,L.jsx)("span",{className:"dp2-model-group-label",children:E.label}),(0,L.jsxs)("span",{className:"dp2-model-group-count",children:[Q,"/",E.items.length]})]}):null,Y?null:(0,L.jsx)("div",{className:"dp2-model-items",role:"list",children:E.items.map(J=>{let me=M.has(J.id);return(0,L.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":me?"true":"false","data-disabled":J.disabled?"true":void 0,children:[(0,L.jsxs)("div",{className:"dp2-model-row-info",children:[(0,L.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,L.jsx)("span",{className:"dp2-model-row-name",title:J.name,children:J.name}),J.tags?.map((Re,fn)=>{let mn=typeof Re=="string"?{label:Re}:Re;return(0,L.jsx)(Tn,{tone:mn.tone,children:mn.label},`${mn.label}-${fn}`)})]}),J.description!==void 0?(0,L.jsx)("div",{className:"dp2-model-row-desc",children:J.description}):null,J.meta!==void 0?(0,L.jsx)("div",{className:"dp2-model-row-meta",children:J.meta}):null]}),(0,L.jsxs)("div",{className:"dp2-model-row-trailing",children:[A?(0,L.jsx)("div",{className:"dp2-model-row-actions",children:A(J,me)}):null,(0,L.jsx)(Te,{checked:me,disabled:J.disabled,"aria-label":J.name,onChange:Re=>t(J.id,Re)})]})]},J.id)})})]},E.key)})})]})}var re=require("react/jsx-runtime"),qi=require("react");function ot(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function Zt(e){return Math.max(0,Math.min(100,e))}function er({label:e,valueText:n,subtitle:t,percent:r,tone:i,stale:a=!1,disabled:o=!1,size:l="md",className:d}){let{messages:c}=he(),u=r!=null&&Number.isFinite(r),f=u?Zt(r):0,p=i??ot(r,{stale:a,disabled:o}),h=o?c.disabled:a?c.stale:u?void 0:c.unavailable;return(0,re.jsxs)("div",{className:d?`dp2-quota-bar ${d}`:"dp2-quota-bar","data-size":l,"data-tone":p,"data-known":u?"true":"false","data-stale":a?"true":void 0,"data-disabled":o?"true":void 0,children:[e!==void 0||n!==void 0||h!==void 0?(0,re.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,re.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,re.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(u?`${Math.round(f)}%`:h),a&&n!==void 0?(0,re.jsx)(Tn,{tone:"warn",className:"dp2-quota-bar-badge",children:c.stale}):null]})]}):null,(0,re.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":u?Math.round(f):void 0,"aria-valuetext":typeof n=="string"?n:h,"aria-label":typeof e=="string"?e:void 0,children:(0,re.jsx)("div",{className:"dp2-quota-fill","data-tone":p,style:{width:u?`${f}%`:"0%"}})}),t!==void 0?(0,re.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function nr({label:e,title:n,percent:t,miniBars:r,tone:i,stale:a=!1,unavailable:o=!1,disabled:l=!1,compact:d=!1,open:c,defaultOpen:u=!1,onOpenChange:f,onRefresh:p,refreshing:h=!1,refreshLabel:v,refreshPlacement:g="footer",onOpenSettings:N,settingsLabel:y,showClose:m=!0,headerAction:k,closeLabel:S,side:P="above",align:A="end",ariaLabel:b,className:C,popoverClassName:U,children:z}){let V=he(),{messages:ne}=V,[F,fe]=(0,qi.useState)(u),X=c!==void 0,_=X?c:F,M=Q=>{X||fe(Q),f?.(Q)},$=!o&&t!==null&&t!==void 0&&Number.isFinite(t)?Zt(t):void 0,R=i??ot($??null,{stale:a,disabled:l}),j=r!==void 0?r.slice(0,5):$!==void 0?[{percent:$,tone:R}]:[],H=d===!0||d==="auto"&&V.isMobile&&j.length>0,se=H&&j.length>0,T=typeof e=="string"?e:typeof n=="string"?n:void 0,B=b??(se?T:void 0),ce=(0,re.jsxs)("button",{type:"button",className:C?`dp2-quota-pill ${C}`:"dp2-quota-pill","data-tone":R,"data-stale":a?"true":void 0,"data-unavailable":o?"true":void 0,"data-compact":H?"true":void 0,disabled:l,"aria-label":B,title:H?T:void 0,children:[(0,re.jsx)(Gt,{tone:R}),se?null:(0,re.jsx)("span",{className:"dp2-quota-pill-label",children:e}),j.length>0?(0,re.jsx)("span",{className:"dp2-quota-pill-bars","data-count":j.length,"data-sparse":j.length<=2?"true":void 0,"aria-hidden":"true",children:j.map((Q,J)=>{let me=Q.percent!==null&&Q.percent!==void 0&&Number.isFinite(Q.percent)?Zt(Q.percent):null,Re=Q.tone??ot(me,{disabled:Q.disabled});return(0,re.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":Re,"data-disabled":Q.disabled?"true":void 0,children:(0,re.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:me===null?"0%":`${me}%`}})},`${Q.label??"bar"}-${J}`)})}):null,a&&!H?(0,re.jsx)("span",{className:"dp2-quota-pill-flag",children:ne.stale}):null]}),I=p?(0,re.jsx)(O,{size:"sm",variant:g==="header"&&m?"ghost":"subtle",loading:h,onClick:p,children:h?ne.refreshing:v??ne.refresh}):null,K=N?(0,re.jsx)(O,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{M(!1),N()},children:y??ne.settings}):null,ie=g==="footer"&&I!==null,E=ie||K!==null,Y=g==="header"&&I?k!==void 0?(0,re.jsxs)(re.Fragment,{children:[k,I]}):I:k;return(0,re.jsx)(Ze,{contents:!0,children:(0,re.jsx)(Bi,{trigger:ce,title:n,open:_,onOpenChange:M,closeLabel:S,showClose:m,headerAction:Y,side:P,align:A,className:U?`dp2-quota-popover ${U}`:"dp2-quota-popover",children:(0,re.jsxs)("div",{className:"dp2-quota-popover-body",children:[z,E?(0,re.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":K&&ie?"true":void 0,children:[K,ie?I:null]}):null]})})})}function Ui(e,n={}){let t=n.prefix??[],r=[];for(let[i,a]of Object.entries(e)){let o=[...t,i];a===void 0?r.push({op:"unset",path:o}):r.push({op:"set",path:o,value:a})}return r}async function tr(e,n,t){if(!e||!e.state.writable)return!1;let r=Ui(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ke=require("react/jsx-runtime"),Fi=require("react");var ji="settings.section",Vi="settings.section.icon",Ki="plugins.bundle.config";var Gi="plugins.row.config";var Hi="conversation.input.right";function Yi(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let i=[],a=()=>{for(let o of i.splice(0).toReversed())o()};try{n((o,l)=>{let d=o.name;i.push(r.inject(d,()=>r.register(o,l)))})}catch(o){throw a(),o}return a});return()=>t.dispose()}function No(e){return typeof e=="function"?e():e}function To(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let i of t)if(!Object.is(e[i],n[i]))return!1;return!0}function st(e,n,t){function r(i){let a=i.useDocumentPortal(),o=i.useDocumentViewport(),l=i.useTheme(v=>v.active.colorScheme),d=i.useMobile(),c=No(n.messages),[u,f]=(0,Fi.useState)(c),p=u;To(u,c)||(p=c,f(c));let h=!t&&"close"in i&&typeof i.close=="function"?i.close:void 0;return(0,Ke.jsx)(_i,{portal:a,viewport:o,theme:n.theme??l,locale:n.uiLocale,isMobile:d,embedded:t,close:h,messages:p,children:(0,Ke.jsx)(e,{...i})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function Eo(e,n,t,r,i){let{id:a,order:o,label:l,priority:d,locale:c,inject:u}=t,f=st(r,t,i);return Yi(e,p=>p({name:n,id:a,order:o,label:l,priority:d,locale:c,inject:u},f))}function rr(e,n,t){let{id:r,order:i,label:a,priority:o,locale:l,inject:d,icon:c}=n,u={priority:o,locale:l,inject:d},f=st(v=>(0,Ke.jsx)(t,{...v}),n,!1),p=st(t,n,!0),h=n.rowKey&&n.summary?st(n.summary,n,!0):void 0;return Yi(e,v=>{v({name:ji,id:r,order:i,label:a,...u},f),c&&v({name:Vi,id:r,priority:o},g=>(0,Ke.jsx)(c,{...g})),n.bundleKey&&v({name:Ki,key:n.bundleKey,...u},g=>g.view==="page"?(0,Ke.jsx)(p,{...g,view:"page"}):null),n.rowKey&&v({name:Gi,key:n.rowKey,...u},g=>g.view==="page"?(0,Ke.jsx)(p,{...g,view:"page"}):h?(0,Ke.jsx)(h,{...g,view:"summary"}):null)})}function ir(e,n,t){return Eo(e,Hi,n,t,!1)}var s=require("react/jsx-runtime"),nn="dsh-raccoon",Io="/plugins/dsh-raccoon",Ge={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"rule",autoKeepAlive:!0,keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0,autoWinterCheckin:!1,autoCheckinIntervalMinutes:360,autoDailyCheckin:!0,autoDailyCheckinIntervalMinutes:180,autoDesktopSwitchCheckin:!0,headlessConcurrency:2},generation:{temperature:null},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[]},debug:{logRequests:!1,logStreamErrors:!0}},ar=`
    .rc-wrap, .rc-scope { --rc-line: var(--dsw-alias-border-l2, rgba(128,128,128,.2)); --rc-line-soft: var(--dsw-alias-border-l1, rgba(128,128,128,.12));
      --rc-text: var(--dsw-alias-label-primary); --rc-muted: var(--dsw-alias-label-secondary); --rc-faint: var(--dsw-alias-label-tertiary);
      --rc-surface: var(--dsw-alias-bg-layer-1, transparent); --rc-subtle: var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,.08));
      --rc-ok: var(--dsw-alias-state-success-primary, #16a34a); --rc-warn: var(--dsw-alias-state-warn-primary, #d97706); --rc-err: var(--dsw-alias-state-error-primary, #dc2626); }
    .rc-card { border: 0.5px solid var(--rc-line); border-radius: 8px; background: var(--rc-surface); padding: 12px 14px; }
    .rc-card-tint { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 24%, var(--rc-line)); }
    .rc-list-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 8px; margin-top: 4px; }
    .rc-title { font-size: 14px; font-weight: 600; color: var(--rc-text); line-height: 20px; }
    .rc-sub { font-size: 12px; color: var(--rc-faint); line-height: 18px; }
    .rc-table { border: 0.5px solid var(--rc-line); border-radius: 8px; overflow: hidden; background: var(--rc-surface); }
    .rc-row { display: flex; flex-direction: column; gap: 4px; padding: 9px 12px; border-top: 0.5px solid var(--rc-line-soft); font-size: 13px; line-height: 20px; color: var(--rc-muted); }
    .rc-row:first-child { border-top: 0; }
    .rc-row-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
    .rc-row-id { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1 1 auto; overflow: hidden; }
    .rc-row-meta { display: flex; align-items: center; flex: none; gap: 8px; flex-wrap: wrap; justify-content: flex-end; margin-left: auto; }
    .rc-row-sub { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 6px; font-size: 12px; line-height: 18px; padding-left: 24px; color: var(--rc-muted); }
    .rc-row-selected { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 5%, transparent); }
    .rc-row-disabled { opacity: .62; }
    .rc-cell { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    .rc-id-line { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: wrap; }
    .rc-name { font-weight: 600; color: var(--rc-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; max-width: 100%; flex: 0 1 auto; }
    .rc-phone { font-family: var(--ds-font-family-code, ui-monospace, monospace); font-size: 11px; color: var(--rc-faint); font-variant-numeric: tabular-nums; white-space: nowrap; flex: none; }
    .rc-faint { font-size: 12px; color: var(--rc-faint); }
    .rc-muted { font-size: 12px; color: var(--rc-muted); }
    .rc-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; display: inline-block; background: var(--rc-faint); }
    .rc-dot-ok { background: var(--rc-ok); }
    .rc-dot-warn { background: var(--rc-warn); }
    .rc-dot-err { background: var(--rc-err); }
    .rc-pencil { appearance: none; border: 0.5px solid transparent; background: transparent; color: var(--rc-faint); width: 20px; height: 20px;
      border-radius: 4px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none; }
    .rc-pencil:hover { background: var(--rc-subtle); color: var(--rc-text); }
    .rc-pts { font-size: 13px; font-weight: 600; color: var(--rc-text); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .rc-row-actions { display: inline-flex; flex-wrap: nowrap; justify-content: flex-end; align-items: center; gap: 2px; flex: none; }
    .rc-row-actions .dp2-button { padding: 4px 8px; }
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
    .rc-modal-actions { display: flex; flex-wrap: wrap; gap: 6px; }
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
      .rc-stage-row { grid-template-columns: 1fr; gap: 4px; }
    }
    `;function Mo(){return(0,w.useEffect)(()=>{if(typeof document>"u")return;let e="dsh-raccoon-panel-styles",n=document.getElementById(e);n||(n=document.createElement("style"),n.id=e,document.head.appendChild(n)),n.textContent!==ar&&(n.textContent=ar)},[]),(0,s.jsx)("style",{children:ar})}function Wi(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function q(e,{method:n="GET",body:t}={}){let r=await fetch(Wi(`${Io}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),i=await r.text(),a=null;try{a=i===""?null:JSON.parse(i)}catch{a={error:"bad-json",message:i.slice(0,200)}}if(!r.ok)throw new Error(a?.message??a?.error??`HTTP ${r.status}`);return a}function Ro(e){let[n,t]=(0,w.useState)(""),[r,i]=(0,w.useState)(null),a=(0,w.useRef)(null),o=(0,w.useRef)(null);o.current=e;let l=(0,w.useCallback)(()=>{a.current!==null&&(clearInterval(a.current),a.current=null)},[]),d=(0,w.useCallback)(u=>{if(!u)return;t(u),l();let f=async()=>{try{let h=(await q(`/checkin/batch-status?taskId=${encodeURIComponent(u)}`))?.task||null;i(h),h&&h.status!=="running"&&(l(),await o.current?.(h))}catch{}};f(),a.current=setInterval(()=>{f()},2e3)},[l]);(0,w.useEffect)(()=>()=>l(),[l]);let c=(0,w.useCallback)(u=>i(u),[]);return{taskId:n,task:r,watch:d,setTask:c,clear:l,setTaskId:t}}function _o({task:e,onTaskUpdate:n,onRefreshAfter:t}){let[r,i]=(0,w.useState)("");if(!e)return null;let a=Array.isArray(e.items)?e.items:[],o=Number(e.total||a.length||0),l=Number(e.completedCount??a.filter(m=>m.done).length),d=e.status==="running",c=o>0?Math.round(l/o*100):0,u=a.filter(m=>m.done&&m.ok).length,f=a.filter(m=>m.done&&!m.ok&&(m.skipped||m.stage==="skipped")).length,p=a.filter(m=>m.done&&!m.ok&&!(m.skipped||m.stage==="skipped")).length,h=async m=>{i(m.accountId);try{let k=await q("/checkin/batch-skip",{method:"POST",body:{taskId:e.taskId,accountId:m.accountId}});k.task&&n?.(k.task)}finally{i("")}},v=async m=>{i(m.accountId);try{let k=await q("/checkin/batch-dismiss",{method:"POST",body:{taskId:e.taskId,accountId:m.accountId}});n?.(k.task||null),(!k.task||k.task.items.length===0)&&await t?.()}finally{i("")}},g=async()=>{i("__all");try{let m=await q("/checkin/batch-cancel",{method:"POST",body:{taskId:e.taskId}});m.task&&n?.(m.task)}finally{i("")}},N=async()=>{i("__close");try{await q("/checkin/batch-dismiss",{method:"POST",body:{taskId:e.taskId}}),n?.(null),await t?.()}finally{i("")}},y=d?`\u540E\u53F0\u6253\u5361\u8FDB\u884C\u4E2D\uFF08${l}/${o}\uFF09`:(()=>{let m=[`\u6210\u529F ${u}`];return f&&m.push(`\u8DF3\u8FC7 ${f}`),p&&m.push(`\u5931\u8D25 ${p}`),p===0&&f>0?`\u6253\u5361\u5904\u7406\u5B8C\u6BD5\uFF08${m.join(" \xB7 ")}\uFF09`:`\u6253\u5361\u5B8C\u6210\uFF08${m.join(" \xB7 ")}\uFF09`})();return(0,s.jsx)("div",{className:d?"rc-progress-card":"rc-card",children:(0,s.jsxs)(be,{gap:"0.5rem",children:[(0,s.jsxs)(oe,{between:!0,wrap:!0,align:"center",gap:"0.5rem",children:[(0,s.jsx)("span",{className:"rc-title",children:y}),(0,s.jsxs)(oe,{gap:"0.35rem",wrap:!0,align:"center",children:[d?(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:r==="__all",onClick:()=>{g()},children:"\u5168\u90E8\u8DF3\u8FC7"}):null,(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:r==="__close",onClick:()=>{N()},children:d?"\u505C\u6B62\u5E76\u5173\u95ED":"\u5173\u95ED"})]})]}),(0,s.jsx)("div",{className:"rc-bar-track",children:(0,s.jsx)("div",{className:"rc-bar-fill",style:{width:`${d?Math.max(6,c):100}%`}})}),a.length>0?(0,s.jsx)("div",{className:"rc-stage-list",children:a.map(m=>{let k=!m.ok&&(m.skipped||m.stage==="skipped"),S="fail",P="\u5931\u8D25";return m.done?m.ok?(S="ok",P="\u6210\u529F"):k&&(S="skip",P=(m.message==="\u5DF2\u624B\u52A8\u8DF3\u8FC7"||m.message.includes("\u5DF2\u8DF3\u8FC7"),"\u5DF2\u8DF3\u8FC7")):(S="running",P="\u8FDB\u884C\u4E2D\u2026"),(0,s.jsxs)("div",{className:"rc-stage-row",children:[(0,s.jsx)("span",{style:{fontWeight:600,color:"var(--rc-text)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:m.label,children:m.label}),(0,s.jsx)("span",{style:{color:m.done?m.ok?"var(--rc-ok)":k?"var(--rc-warn)":"var(--rc-err)":"var(--rc-muted)",wordBreak:"break-word"},title:m.message,children:m.message?.includes("200114")||m.message?.includes("\u6A21\u578B\u8C03\u7528\u88AB\u4E0A\u6E38\u62D2\u7EDD")?"\u5DF2\u8DF3\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55":m.message||(m.done?"":"\u5904\u7406\u4E2D\u2026")}),(0,s.jsxs)("span",{className:`rc-status-badge ${S}`,children:[S==="running"&&(0,s.jsx)("span",{className:"rc-dot rc-dot-ok rc-dot-pulse",style:{marginRight:5}}),P]}),(0,s.jsx)("span",{style:{minWidth:58,textAlign:"right"},children:m.done?m.ok?null:(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:r===m.accountId,onClick:()=>{v(m)},children:"\u5FFD\u7565"}):(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:r===m.accountId,onClick:()=>{h(m)},children:"\u8DF3\u8FC7"})})]},m.accountId)})}):null]})})}function de(e){return e?e instanceof Error?e.message:String(e):""}function tn(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":new Intl.NumberFormat("zh-CN",{maximumFractionDigits:0}).format(Math.round(e))}function Xi(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<864e5?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:`${Math.floor(n/864e5)} \u5929\u524D`}function Zi(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E\u5230\u671F`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E\u5230\u671F`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E\u5230\u671F`}function ea(e){if(!e||!e.expiresAt)return null;let n=e.expiresAt-Date.now();if(n<=0)return null;let t=new Date(e.expiresAt),r=`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,i=Math.max(1,Math.floor(n/36e5)),a=n<864e5?n<36e5?"\u79EF\u5206\u4E0D\u8DB3 1 \u5C0F\u65F6\u5230\u671F":`\u79EF\u5206\u7EA6 ${i} \u5C0F\u65F6\u540E\u5230\u671F`:`\u79EF\u5206 ${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F`;return{shortLabel:n<864e5?"\u4ECA\u5929\u5230\u671F":`${Math.floor(n/864e5)} \u5929\u540E\u5230\u671F`,label:`${a}\uFF08${r}\uFF09`,expiringSoon:e.expiringSoon===!0}}function In(e){return!e||e.disabled?!1:e.expiresInSec<=0||e.modelForbidden||/模型权限受限|模型调用被拒|200114/.test(String(e.lastError||""))?!0:/重新登录|登录已失效|令牌已过期|token.*invalid|sign.?in/i.test(String(e.lastError||e.lastAliveMessage||""))}function or(e,n){return!(!e||e.disabled||In(e)||e.expiresInSec<=0||n&&n.activityStatus&&n.activityStatus!=="active")}function sr(e){return e.disabled?{tone:"default",label:"\u5DF2\u505C\u7528",dot:"idle"}:In(e)?{tone:"error",label:"\u9700\u91CD\u65B0\u767B\u5F55",dot:"err"}:e.lastError?{tone:"error",label:"\u5F02\u5E38",dot:"err"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528",dot:"ok"}:{tone:"ok",label:"\u53EF\u7528",dot:"ok"}}function Po(e){return e.hasRefreshToken?{renewable:!0,label:"\u53EF\u7EED\u671F\u4FDD\u6D3B",hint:"\u5E26 refresh_token\uFF1A\u652F\u6301\u81EA\u52A8\u5237\u65B0\u4EE4\u724C"}:{renewable:!1,label:"\u56FA\u5B9A\u6709\u6548\u671F",hint:"\u65E0 refresh_token\uFF1A\u7EA6 30 \u5929\u5230\u671F\u540E\u9700\u91CD\u65B0\u767B\u5F55"}}function Ao(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>=86400?`${Math.floor(e/86400)} \u5929`:e>=3600?`${Math.floor(e/3600)} \u5C0F\u65F6`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F`}function Mn(e){if(!e)return"\u672A\u77E5\u8D26\u53F7";let n=e.name||e.uid||e.id;return e.remark&&e.phone?`${e.remark} \xB7 ${e.phone}`:e.remark?`${e.remark}\uFF08${n}\uFF09`:e.phone?`${n} \xB7 ${e.phone}`:n}function na({auto:e=!0}={}){let[n,t]=(0,w.useState)(null),[r,i]=(0,w.useState)(""),[a,o]=(0,w.useState)(e),l=(0,w.useRef)(!1),d=(0,w.useCallback)(async({force:c=!1}={})=>{if(l.current)return null;l.current=!0,o(!0);try{let u=c?await q("/refresh",{method:"POST"}):await q("/state");return t(u),i(""),u}catch(u){return i(de(u)),null}finally{l.current=!1,o(!1)}},[]);return(0,w.useEffect)(()=>{if(!e)return;d();let c=setInterval(()=>{d()},5*6e4);return c.unref?.(),()=>clearInterval(c)},[e,d]),{state:n,error:r,loading:a,reload:d}}function Oo({open:e,onClose:n,onDone:t,initialTab:r="browser"}){let[i,a]=(0,w.useState)(r),[o,l]=(0,w.useState)(!1),[d,c]=(0,w.useState)(null),[u,f]=(0,w.useState)(null),[p,h]=(0,w.useState)(""),[v,g]=(0,w.useState)(""),N=(0,w.useRef)(null),[y,m]=(0,w.useState)(null),[k,S]=(0,w.useState)(""),[P,A]=(0,w.useState)(""),b=(0,w.useRef)(null),[C,U]=(0,w.useState)(""),[z,V]=(0,w.useState)(!1),ne=(0,w.useCallback)(async()=>{V(!0),c(null);try{let T=await q("/accounts/adopt-desktop",{method:"POST"});await q("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await t?.(),c({kind:"ok",text:`\u5DF2\u5BFC\u5165\uFF1A${T.account?.name||""}`})}catch(T){c({kind:"error",text:de(T)})}finally{V(!1)}},[t]),F=(0,w.useCallback)(()=>{N.current!==null&&(clearInterval(N.current),N.current=null),b.current!==null&&(clearInterval(b.current),b.current=null)},[]),[fe,X]=(0,w.useState)(()=>Date.now());(0,w.useEffect)(()=>{if(!y)return;let T=setInterval(()=>X(Date.now()),5e3);return T.unref?.(),()=>clearInterval(T)},[y]);let _=(0,w.useCallback)(()=>{c(null),f(null),h(""),m(null),S(""),A("")},[]);(0,w.useEffect)(()=>(e?(a(r),_()):(F(),u!==null&&q("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null)),F),[e,r,F,_]);let M=(0,w.useCallback)(()=>{F(),u!==null&&q("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null),_(),n()},[n,u,F,_]),$=(0,w.useCallback)(async(T,B="\u767B\u5F55\u6210\u529F")=>{let ce=T?`${T.name||""}${T.phone?`\uFF08${T.phone}\uFF09`:""}`:"";c({kind:"ok",text:`${B}\uFF1A${ce}\uFF0C\u5DF2\u52A0\u5165/\u66F4\u65B0\u5230\u8D26\u53F7\u5217\u8868`}),await t?.()},[t]),R=(0,w.useCallback)(async()=>{l(!0),c(null),h("\u6B63\u5728\u83B7\u53D6\u5B98\u65B9\u6388\u6743\u94FE\u63A5\u2026");try{let T=await q("/login/start",{method:"POST"});f(T),h("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u5B8C\u6210\u2026"),F(),N.current=setInterval(async()=>{try{let B=await q(`/login/poll?sessionId=${encodeURIComponent(T.sessionId)}`);B.status==="success"?(F(),f(null),h(""),await $(B.account,"\u6388\u6743\u767B\u5F55\u6210\u529F")):["error","expired","unknown"].includes(B.status)&&(F(),f(null),h(""),c({kind:"error",text:`\u6388\u6743\u767B\u5F55\u5931\u8D25\uFF1A${B.message||B.status}`}))}catch(B){F(),f(null),c({kind:"error",text:`\u67E5\u8BE2\u767B\u5F55\u7ED3\u679C\u5931\u8D25\uFF1A${de(B)}`})}},2e3),N.current.unref?.()}catch(T){c({kind:"error",text:`\u53D1\u8D77\u6388\u6743\u5931\u8D25\uFF1A${de(T)}`})}finally{l(!1)}},[$,F]),j=(0,w.useCallback)(async()=>{if(v.trim()){l(!0),c(null);try{let T=await q("/login/code",{method:"POST",body:{code:v.trim()}});if(T.status!=="success")throw new Error(T.message||"\u6388\u6743\u7801\u6821\u9A8C\u672A\u901A\u8FC7");g(""),await $(T.account,"\u6388\u6743\u7801\u767B\u5F55\u6210\u529F")}catch(T){c({kind:"error",text:`\u6388\u6743\u7801\u767B\u5F55\u5931\u8D25\uFF1A${de(T)}`})}finally{l(!1)}}},[v,$]),H=(0,w.useCallback)(async()=>{l(!0),c(null);try{let T=await q("/login/qr/start",{method:"POST"});m(T),S(await Ji.default.toDataURL(T.content,{margin:1,width:200,errorCorrectionLevel:"M"})),A("\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\u767B\u5F55"),F(),b.current=setInterval(async()=>{try{let B=await q(`/login/qr/poll?sessionId=${encodeURIComponent(T.sessionId)}`);B.status==="success"?(F(),m(null),A(""),await $(B.account,"\u626B\u7801\u767B\u5F55\u6210\u529F")):B.status==="expired"||B.status==="error"||B.status==="unknown"?(F(),m(null),A(""),c({kind:"error",text:`\u626B\u7801\u672A\u5B8C\u6210\uFF1A${B.message||B.status}`})):B.message&&A(B.message)}catch(B){F(),A(""),c({kind:"error",text:`\u626B\u7801\u8F6E\u8BE2\u5931\u8D25\uFF1A${de(B)}`})}},T.pollIntervalMs??2e3),b.current.unref?.()}catch(T){c({kind:"error",text:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${de(T)}`})}finally{l(!1)}},[$,F]),se=(0,w.useCallback)(async()=>{l(!0),c(null);try{let T=await q("/accounts/import",{method:"POST",body:{text:C}}),B=T.imported?.length??0,ce=T.failed??[];await q("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await t?.(),B>0?(U(""),c({kind:ce.length>0?"warn":"ok",text:`\u6210\u529F\u5BFC\u5165 ${B} \u4E2A\u8D26\u53F7${ce.length?`\uFF1B\u5931\u8D25 ${ce.length} \u4E2A\uFF1A${ce.map(I=>I.message).join("\uFF1B")}`:""}`})):c({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${ce.map(I=>I.message).join("\uFF1B")||"\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u8D26\u53F7"}`})}catch(T){c({kind:"error",text:`\u5BFC\u5165\u5931\u8D25\uFF1A${de(T)}`})}finally{l(!1)}},[C,t]);return(0,s.jsx)(at,{open:e,onOpenChange:T=>{T||M()},title:"\u6DFB\u52A0\u8D26\u53F7",size:"md",footer:(0,s.jsx)(oe,{gap:"0.5rem",style:{justifyContent:"flex-end"},children:(0,s.jsx)(O,{size:"sm",variant:"subtle",onClick:M,children:"\u5173\u95ED"})}),children:(0,s.jsxs)(be,{gap:"0.7rem",className:"rc-scope",children:[(0,s.jsx)(it,{ariaLabel:"\u6DFB\u52A0\u8D26\u53F7\u65B9\u5F0F",value:i,options:[{value:"browser",label:"\u6D4F\u89C8\u5668\u6388\u6743"},{value:"qr",label:"\u5FAE\u4FE1\u626B\u7801"},{value:"import",label:"\u5BFC\u5165 JSON"},{value:"adopt",label:"\u684C\u9762\u7AEF"}],onChange:T=>{F(),f(null),m(null),c(null),a(T)}}),i==="browser"?(0,s.jsxs)(be,{gap:"0.6rem",children:[(0,s.jsxs)(oe,{gap:"0.5rem",wrap:!0,children:[(0,s.jsx)(O,{size:"sm",variant:"primary",loading:o,onClick:()=>{R()},children:u?"\u91CD\u65B0\u53D1\u8D77\u6388\u6743":"\u5F00\u59CB\u6D4F\u89C8\u5668\u6388\u6743"}),u?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(u.authorizeUrl,"_blank","noopener"),children:"\u6253\u5F00\u6388\u6743\u9875"}),(0,s.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>{q("/login/cancel",{method:"POST",body:{sessionId:u.sessionId}}).catch(()=>null),F(),f(null),h("\u5DF2\u53D6\u6D88")},children:"\u53D6\u6D88"})]}):null]}),p!==""?(0,s.jsx)(ve,{size:"xs",tone:"muted",children:p}):null,u?(0,s.jsx)(ve,{mono:!0,size:"xs",wrap:"anywhere",children:u.authorizeUrl}):null,(0,s.jsxs)("details",{className:"rc-details",children:[(0,s.jsx)("summary",{children:"\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801"}),(0,s.jsxs)(be,{gap:"0.4rem",style:{marginTop:6},children:[(0,s.jsx)(Xn,{rows:2,value:v,spellCheck:!1,placeholder:"\u7C98\u8D34\u56DE\u8C03 URL \u6216 code",onChange:T=>g(T.target.value)}),(0,s.jsx)(oe,{children:(0,s.jsx)(O,{size:"sm",variant:"subtle",disabled:!v.trim(),loading:o,onClick:()=>{j()},children:"\u63D0\u4EA4"})})]})]})]}):null,i==="qr"?(0,s.jsxs)(be,{gap:"0.6rem",align:"start",children:[(0,s.jsx)(O,{size:"sm",variant:"primary",loading:o,onClick:()=>{H()},children:y?"\u5237\u65B0\u4E8C\u7EF4\u7801":"\u83B7\u53D6\u4E8C\u7EF4\u7801"}),y?(0,s.jsxs)(oe,{gap:"0.8rem",align:"center",wrap:!0,children:[k?(0,s.jsx)("img",{src:k,width:180,height:180,alt:"\u5FAE\u4FE1\u767B\u5F55\u4E8C\u7EF4\u7801"}):null,(0,s.jsxs)(be,{gap:"0.3rem",children:[(0,s.jsx)(ve,{size:"sm",children:P}),(0,s.jsxs)(ve,{size:"xs",tone:"muted",children:[Math.max(0,Math.round((y.expiresAt-fe)/1e3)),"s"]})]})]}):null]}):null,i==="import"?(0,s.jsxs)(be,{gap:"0.5rem",children:[(0,s.jsx)(Xn,{rows:6,value:C,spellCheck:!1,placeholder:'\u7C98\u8D34\u51ED\u636E JSON\uFF0C\u5982 [{"access_token":"..."}]',onChange:T=>U(T.target.value)}),(0,s.jsx)(oe,{children:(0,s.jsx)(O,{size:"sm",variant:"primary",loading:o,disabled:C.trim()==="",onClick:()=>{se()},children:"\u5BFC\u5165"})})]}):null,i==="adopt"?(0,s.jsx)(oe,{children:(0,s.jsx)(O,{size:"sm",variant:"primary",loading:z,onClick:()=>{ne()},children:"\u5BFC\u5165\u5F53\u524D\u684C\u9762\u7AEF\u8D26\u53F7"})}):null,d?(0,s.jsx)(pn,{kind:d.kind,title:d.text}):null]})})}function Bo({account:e,onClose:n,onSaved:t}){let[r,i]=(0,w.useState)(e?.remark||""),[a,o]=(0,w.useState)(!1),[l,d]=(0,w.useState)("");if((0,w.useEffect)(()=>{i(e?.remark||""),d("")},[e]),!e)return null;let c=async u=>{o(!0),d("");try{let f=String(u??"").trim();await q(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"remark",remark:f}}),await t?.(),n()}catch(f){d(de(f))}finally{o(!1)}};return(0,s.jsx)(at,{open:!!e,onOpenChange:u=>{u||n()},title:`\u5907\u6CE8 \xB7 ${e.name||e.uid}`,size:"sm",footer:(0,s.jsxs)(oe,{between:!0,gap:"0.5rem",children:[(0,s.jsx)(O,{size:"sm",variant:"ghost",disabled:a||!e.remark,onClick:()=>{c("")},children:"\u6E05\u9664\u5907\u6CE8"}),(0,s.jsxs)(oe,{gap:"0.5rem",children:[(0,s.jsx)(O,{size:"sm",variant:"subtle",disabled:a,onClick:n,children:"\u53D6\u6D88"}),(0,s.jsx)(O,{size:"sm",variant:"primary",loading:a,onClick:()=>{c(r.trim())},children:"\u4FDD\u5B58"})]})]}),children:(0,s.jsxs)(be,{gap:"0.5rem",children:[(0,s.jsx)(ve,{size:"xs",tone:"muted",children:e.phone||e.uid||e.name||""}),(0,s.jsx)(ze,{value:r,maxLength:60,placeholder:"\u5907\u6CE8\u540D\u79F0",onChange:u=>i(u.target.value),onKeyDown:u=>{u.key==="Enter"&&!a&&(u.preventDefault(),c(r.trim()))}}),l?(0,s.jsx)(ve,{size:"sm",tone:"error",children:l}):null]})})}function Lo({account:e,state:n,onClose:t,onAction:r,busyAction:i,onRefreshPhone:a,phoneBusy:o,onClaimCaptcha:l}){let[d,c]=(0,w.useState)(null),[u,f]=(0,w.useState)(""),[p,h]=(0,w.useState)(""),[v,g]=(0,w.useState)(""),[N,y]=(0,w.useState)(!1);if(!e)return null;let m=sr(e),k=Po(e),S=e.quota?.packages??[],P=async()=>{f("");try{let b=await q(`/account/${encodeURIComponent(e.id)}`,{method:"POST",body:{action:"bills"}});c(b.bills??[])}catch(b){f(de(b))}},A=async()=>{f(""),h("");try{let b=await q("/accounts/export",{method:"POST",body:{ids:[e.id]}});h(b.path||"\u5DF2\u5BFC\u51FA")}catch(b){f(`\u5BFC\u51FA\u5931\u8D25\uFF1A${de(b)}`)}};return(0,s.jsx)(at,{open:!!e,onOpenChange:b=>{b||t()},title:e.remark||e.name||e.uid||e.id,size:"md",footer:(0,s.jsxs)(oe,{between:!0,wrap:!0,gap:"0.5rem",children:[(0,s.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>{P()},children:"\u8D26\u5355"}),(0,s.jsx)(O,{size:"sm",variant:"primary",onClick:t,children:"\u5173\u95ED"})]}),children:(0,s.jsxs)(be,{gap:"0.7rem",className:"rc-scope",children:[(0,s.jsxs)(be,{gap:"0.15rem",children:[(0,s.jsx)(Ee,{label:"\u72B6\u6001",value:m.label}),(0,s.jsx)(Ee,{label:"\u624B\u673A\u53F7",value:e.phone||"\u2014"}),(0,s.jsx)(Ee,{label:"\u6635\u79F0 / UID",value:`${e.name||"\u2014"} / ${e.uid||e.id}`}),e.remark?(0,s.jsx)(Ee,{label:"\u5907\u6CE8",value:e.remark}):null,(0,s.jsx)(Ee,{label:"\u4EE4\u724C\u6709\u6548\u671F",value:`${Zi(e.expiresInSec)}\uFF08${k.label}\uFF09`}),e.orgCode?(0,s.jsx)(Ee,{label:"\u4F01\u4E1A\u7F16\u7801",value:e.orgCode}):null,e.lastError?(0,s.jsx)(pn,{kind:"error",title:e.lastError}):null]}),(0,s.jsxs)(be,{gap:"0.15rem",children:[(0,s.jsx)(Ee,{label:"\u53EF\u7528\u79EF\u5206",value:tn(e.quota?.balance)}),(()=>{let b=ea(e.nearestPointsExpiry);return b?(0,s.jsx)(Ee,{label:"\u6700\u65E9\u79EF\u5206\u5230\u671F",value:b.label}):null})(),S.map(b=>(0,s.jsx)(Ee,{label:b.name,value:tn(b.total)},b.name)),d!==null?d.length>0?(0,s.jsx)(be,{gap:"0.1rem",children:d.slice(0,6).map((b,C)=>(0,s.jsx)(Ee,{label:b.event||b.type||"\u79EF\u5206\u53D8\u52A8",value:`${b.points>0?"+":""}${b.points}`},`${b.id}-${C}`))}):(0,s.jsx)(ve,{size:"xs",tone:"muted",children:"\u6682\u65E0\u8D26\u5355"}):null,u?(0,s.jsx)(ve,{size:"xs",tone:"error",children:u}):null,p?(0,s.jsx)(ve,{size:"xs",tone:"muted",children:p}):null]}),(0,s.jsxs)("div",{className:"rc-modal-actions",children:[(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:i==="quota",onClick:()=>r(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:i==="test",onClick:()=>r(e,"test"),children:"\u6D4B\u8BD5"}),(0,s.jsx)(O,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:i==="keepalive",onClick:()=>r(e,"keepalive"),children:"\u7ACB\u5373\u4FDD\u6D3B"}),e.hasRefreshToken?(0,s.jsx)(O,{size:"sm",variant:"subtle",disabled:n?.keepAlive?.autoKeepAlive===!1,loading:i==="refresh",onClick:()=>r(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}):null,e.grantedDesktop?null:(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:i==="mobile-grant",onClick:()=>r(e,"mobile-grant"),children:"\u9886\u767B\u5F55\u5956\u52B1"}),(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:o,onClick:()=>{a(e)},children:"\u540C\u6B65\u8D44\u6599"}),(0,s.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>{A()},children:"\u5BFC\u51FA\u51ED\u636E"})]}),(0,s.jsxs)("details",{className:"rc-details",children:[(0,s.jsx)("summary",{children:"\u624B\u52A8\u586B\u7801\u8865\u9886"}),(0,s.jsxs)(oe,{gap:"0.3rem",wrap:!0,style:{marginTop:6},children:[(0,s.jsx)(ze,{value:v,placeholder:"captcha_param",style:{flex:1,minWidth:160},onChange:b=>g(b.target.value)}),(0,s.jsx)(O,{size:"sm",variant:"subtle",disabled:N||!v.trim(),loading:N,onClick:()=>{y(!0),Promise.resolve(l?.(e,v)).then(()=>{g(""),t()}).finally(()=>y(!1))},children:"\u9886\u53D6"})]})]}),(0,s.jsxs)(oe,{between:!0,wrap:!0,gap:"0.5rem",style:{borderTop:"0.5px solid var(--rc-line-soft)",paddingTop:10},children:[(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:i==="select",onClick:()=>{Promise.resolve(r(e,"select")).then(()=>t())},children:"\u56FA\u5B9A\u4F7F\u7528\u6B64\u53F7"}),(0,s.jsxs)(oe,{gap:"0.5rem",children:[(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:i==="toggle",onClick:()=>r(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528":"\u505C\u7528"}),(0,s.jsx)(jt,{size:"sm",variant:"danger",label:"\u5220\u9664",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:i==="remove",onConfirm:()=>{Promise.resolve(r(e,"remove")).then(()=>t())}})]})]})]})})}function Do(){return(0,s.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:(0,s.jsx)("path",{d:"M10.8 2.6l2.6 2.6-7.6 7.6-3.2.6.6-3.2 7.6-7.6zM9.6 3.8l2.6 2.6",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function zo({account:e,onTogglePool:n,onEditRemark:t}){let r=sr(e),i=e.inPool!==!1,a=e.remark||e.name||e.uid||e.id;return(0,s.jsxs)("div",{className:"rc-row-id",children:[(0,s.jsx)("input",{type:"checkbox",checked:i,"aria-label":`\u52FE\u9009 ${Mn(e)} \u53C2\u4E0E\u8D26\u53F7\u6C60`,onChange:o=>n(e,o.target.checked),style:{flex:"none"}}),(0,s.jsx)("span",{className:`rc-dot ${r.dot==="ok"?"rc-dot-ok":r.dot==="warn"?"rc-dot-warn":r.dot==="err"?"rc-dot-err":""}`,title:r.label}),(0,s.jsx)("span",{className:"rc-name",title:e.name,children:a}),(0,s.jsx)("button",{type:"button",className:"rc-pencil",title:"\u7F16\u8F91\u5907\u6CE8","aria-label":`\u7F16\u8F91\u5907\u6CE8 ${a}`,onClick:()=>t(e),children:(0,s.jsx)(Do,{})})]})}function $o({settings:e,state:n,error:t,loading:r,reload:i,busyMap:a,onAccountAction:o,onTogglePool:l,onPool:d,onKeepAlive:c,setNotice:u,overviewMap:f,onRefreshOverview:p,overviewLoading:h,accountsBatchTask:v,batchTaskRunning:g,setAccountsBatch:N,startBatchCommunity:y}){let m=n?.accounts??[],k=n?.totals??{points:0,accounts:0,usable:0},S=Be(e,"accounts"),P=e.value.accounts?.autoKeepAlive!==!1,A=n?.pool?.poolEnabled!==!1,[b,C]=(0,w.useState)(!1),[U,z]=(0,w.useState)("browser"),[V,ne]=(0,w.useState)(""),[F,fe]=(0,w.useState)(""),[X,_]=(0,w.useState)(""),[M,$]=(0,w.useState)(""),[R,j]=(0,w.useState)(""),H=m.filter(x=>x.inPool!==!1).map(x=>x.id),se=m.length>0&&H.length===m.length,[T,B]=(0,w.useState)(!1),ce=async x=>{let xe=m.filter(ge=>x?ge.inPool===!1:ge.inPool!==!1).map(ge=>ge.id);if(xe.length!==0){B(!0);try{await q("/accounts/batch",{method:"POST",body:{ids:xe,action:x?"in-pool":"out-pool"}}),await i()}catch(ge){u({kind:"error",text:de(ge)})}finally{B(!1)}}},I=m.find(x=>x.id===V)||null,K=m.find(x=>x.id===F)||null,ie=(0,w.useCallback)(async x=>{_(x.id);try{let xe=await q(`/account/${encodeURIComponent(x.id)}`,{method:"POST",body:{action:"sync-info"}});xe.account?.phone?u({kind:"ok",text:`\u5DF2\u83B7\u53D6\u624B\u673A\u53F7\uFF1A${xe.account.phone}`}):u({kind:"warn",text:"\u4E0A\u6E38\u672A\u8FD4\u56DE\u624B\u673A\u53F7\uFF0C\u53EF\u5728\u5907\u6CE8\u4E2D\u6807\u8BB0"}),await i({force:!0})}catch(xe){u({kind:"error",text:de(xe)})}finally{_("")}},[i,u]),E=async()=>{try{let x=await q("/accounts/export",{method:"POST",body:{}});u({kind:"ok",text:`\u5DF2\u5BFC\u51FA ${x.count} \u4E2A\u8D26\u53F7`})}catch(x){u({kind:"error",text:de(x)})}},Y=(0,w.useCallback)(async()=>{await i({force:!0}),await p()},[i,p]),Q=async x=>{let xe=x?.length===1?x[0]:"__all";if(!(M||g)){$(xe),u(null);try{let rn=(await q("/checkin/desktop-auto",{method:"POST",body:{accountIds:x||null,includeDaily:!0,includeCommunity:!1,force:!0}})).results||[],Le=rn.filter(Ce=>Ce.daily?.status==="claimed").length,He=rn.filter(Ce=>Ce.daily?.status==="need-captcha"||Ce.daily&&!Ce.daily.ok).length;u({kind:He?"warn":"ok",text:rn.length===0?"\u6CA1\u6709\u5F85\u9886\u79EF\u5206":`\u5DF2\u9886 ${Le} \u4E2A${He?`\uFF0C${He} \u4E2A\u9700\u8FC7\u9A8C\u8BC1\u7801`:""}`}),await Y()}catch(ge){u({kind:"error",text:de(ge)})}finally{$("")}}},J=async x=>{j(x.id),u(null);try{await y([x.id])}finally{j("")}},me=async(x,xe)=>{let ge=await q(`/account/${encodeURIComponent(x.id)}`,{method:"POST",body:{action:"claim-daily",captchaParam:xe||""}});u({kind:ge.status==="claimed"?"ok":"warn",text:`${Mn(x)}\uFF1A${ge.message||(ge.status==="claimed"?"\u5DF2\u9886\u53D6":"\u672A\u9886\u53D6")}`}),await Y()},Re=m.filter(x=>!x.disabled),fn=Re.length,mn=m.filter(x=>f[x.id]?.calendar?.done).length,ta=m.filter(x=>f[x.id]?.daily?.status==="claimed").length,dt=Re.filter(x=>or(x,f[x.id]?.calendar)&&f[x.id]?.calendar?.done===!1).map(x=>x.id),ra=(0,w.useMemo)(()=>{let x={};if(v)for(let xe of v.items||[])x[xe.accountId]=xe;return x},[v]);return(0,s.jsxs)(be,{gap:"0.8rem",className:"rc-wrap",children:[t!==""?(0,s.jsx)(pn,{kind:"error",title:t}):null,(0,s.jsx)("div",{className:"rc-card",children:(0,s.jsxs)(oe,{gap:"1rem",wrap:!0,align:"center",children:[(0,s.jsxs)(oe,{gap:"0.4rem",align:"center",children:[(0,s.jsx)(Te,{checked:A,"aria-label":"\u81EA\u52A8\u9009\u53F7",onChange:x=>d({enabled:x})}),(0,s.jsx)(ve,{size:"sm",children:"\u81EA\u52A8\u9009\u53F7"})]}),(0,s.jsxs)(oe,{gap:"0.4rem",align:"center",children:[(0,s.jsx)(Te,{checked:P,"aria-label":"\u81EA\u52A8\u4FDD\u6D3B",onChange:async x=>{await e.setField("accounts",{...e.value.accounts??Ge.accounts,autoKeepAlive:x}),await i()}}),(0,s.jsx)(ve,{size:"sm",children:"\u81EA\u52A8\u4FDD\u6D3B"})]}),(0,s.jsxs)(oe,{gap:"0.4rem",align:"center",children:[(0,s.jsx)(Te,{checked:S.autoWinterCheckin===!0,"aria-label":"\u81EA\u52A8\u6253\u5361",onChange:x=>{e.setField("accounts",{...S,autoWinterCheckin:x})}}),(0,s.jsx)(ve,{size:"sm",children:"\u81EA\u52A8\u6253\u5361"})]}),(0,s.jsxs)(oe,{gap:"0.4rem",align:"center",children:[(0,s.jsx)(Te,{checked:S.autoDailyCheckin!==!1,"aria-label":"\u81EA\u52A8\u7B7E\u5230",onChange:x=>{e.setField("accounts",{...S,autoDailyCheckin:x})}}),(0,s.jsx)(ve,{size:"sm",children:"\u81EA\u52A8\u7B7E\u5230"})]})]})}),(0,s.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[(0,s.jsxs)(ve,{size:"xs",tone:"muted",children:[tn(k.points)," \u5206 \xB7 \u53EF\u7528 ",k.usable,"/",k.accounts," \xB7 \u6253\u5361 ",mn,"/",fn," \xB7 \u5DF2\u9886 ",ta,"/",fn]}),(0,s.jsxs)(oe,{gap:"0.3rem",wrap:!0,align:"center",children:[(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:T,onClick:()=>{ce(!se)},children:se?"\u5168\u4E0D\u9009":"\u5168\u9009"}),(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:r||h,onClick:()=>{Y()},children:"\u5237\u65B0"}),(0,s.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>{E()},children:"\u5BFC\u51FA"}),(0,s.jsx)(O,{size:"sm",variant:"ghost",loading:M==="__all",disabled:M!==""||g||fn===0,onClick:()=>{Q(H.length?H:null)},children:"\u9886\u79EF\u5206"}),dt.length>0?(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:g,disabled:g,onClick:()=>{y(dt)},children:g?"\u6253\u5361\u4E2D\u2026":`\u6253\u5361\u672A\u6253\u5361 (${dt.length})`}):null,(0,s.jsx)(O,{size:"sm",variant:"primary",style:{marginLeft:"auto"},onClick:()=>{z("browser"),C(!0)},children:"\u6DFB\u52A0\u8D26\u53F7"})]})]}),v?(0,s.jsx)(_o,{task:v,onTaskUpdate:x=>N(x),onRefreshAfter:Y}):null,m.length===0?(0,s.jsx)(et,{title:"\u8FD8\u6CA1\u6709\u8D26\u53F7",action:(0,s.jsx)(O,{size:"sm",variant:"primary",onClick:()=>{z("browser"),C(!0)},children:"\u6DFB\u52A0\u8D26\u53F7"})}):(0,s.jsx)("div",{className:"rc-table",children:m.map(x=>{let xe=x.quota?.balance,ge=ea(x.nearestPointsExpiry),rn=f[x.id],Le=rn?.calendar,He=rn?.daily,Ce=ra[x.id],Rn=!!(Ce&&!Ce.done),ia=or(x,Le)&&!Le?.done,dr=!!(He?.claimable&&!x.disabled),aa=()=>{let an=x.lastError||(x.lastAliveAt?`\u4E0A\u6B21\u9A8C\u6D3B\uFF1A${Xi(x.lastAliveAt*1e3)}`:"");return x.disabled?(0,s.jsx)("span",{className:"rc-faint",title:an,children:"\u5DF2\u505C\u7528"}):In(x)?(0,s.jsx)("span",{className:"rc-err-text",title:an,children:"\u9700\u91CD\u65B0\u767B\u5F55"}):x.lastError?(0,s.jsx)("span",{className:"rc-warn-text",title:an,children:"\u5F02\u5E38"}):(0,s.jsx)("span",{className:"rc-ok-text",title:an,children:"\u53EF\u7528"})};return(0,s.jsxs)("div",{className:`rc-row${n?.pool?.selectedId===x.id?" rc-row-selected":""}${x.disabled?" rc-row-disabled":""}`,children:[(0,s.jsxs)("div",{className:"rc-row-top",children:[(0,s.jsx)(zo,{account:x,onTogglePool:l,onEditRemark:an=>fe(an.id)}),(0,s.jsxs)("div",{className:"rc-row-meta",children:[(0,s.jsxs)("span",{style:{whiteSpace:"nowrap"},children:[(0,s.jsx)("span",{className:"rc-pts",children:tn(xe)})," ",(0,s.jsx)("span",{className:"rc-faint",children:"\u5206"})]}),(0,s.jsxs)("span",{className:x.expiresInSec<=0?"rc-err-text":"rc-faint",style:{fontSize:12,whiteSpace:"nowrap"},title:`\u4EE4\u724C\uFF1A${Zi(x.expiresInSec)}${ge?`\uFF1B${ge.label}`:""}`,children:[x.expiresInSec<=0?"\u5DF2\u8FC7\u671F":Ao(x.expiresInSec),ge?.expiringSoon?(0,s.jsx)("span",{className:"rc-warn-text",children:" \xB7"}):null]}),(0,s.jsxs)("div",{className:"rc-row-actions",children:[In(x)?(0,s.jsx)(O,{size:"sm",variant:"subtle",onClick:()=>{z("browser"),C(!0)},children:"\u91CD\u767B"}):null,ia?(0,s.jsx)(O,{size:"sm",variant:"subtle",disabled:Rn||g||R!=="",loading:Rn||R===x.id,onClick:()=>{J(x)},children:"\u6253\u5361"}):null,dr?(0,s.jsx)(O,{size:"sm",variant:"subtle",loading:M===x.id,disabled:M!==""||g,onClick:()=>{Q([x.id])},children:"\u9886\u79EF\u5206"}):null,!x.disabled&&!In(x)?(0,s.jsx)(O,{size:"sm",variant:"ghost",disabled:Rn,loading:a[`${x.id}:test`]===!0,onClick:()=>o(x,"test"),children:"\u6D4B\u8BD5"}):null,(0,s.jsx)(O,{size:"sm",variant:"ghost",onClick:()=>ne(x.id),children:"\u8BE6\u60C5"})]})]})]}),(0,s.jsxs)("div",{className:"rc-row-sub",children:[x.phone?(0,s.jsx)("span",{className:"rc-phone",children:x.phone}):null,x.remark&&x.name?(0,s.jsx)("span",{className:"rc-faint",children:x.name}):null,x.phone||x.remark&&x.name?(0,s.jsx)("span",{className:"rc-faint",children:"\xB7"}):null,aa(),(0,s.jsx)("span",{className:"rc-faint",children:"\xB7"}),(0,s.jsx)("span",{children:Le===void 0?(0,s.jsx)("span",{className:"rc-faint",children:"\u6253\u5361 \u2026"}):Le.done?(0,s.jsxs)("span",{className:"rc-ok-text",children:["\u5DF2\u6253\u5361",Le.consecutiveDays?` ${Le.consecutiveDays}\u5929`:""]}):(0,s.jsx)("span",{className:"rc-muted",children:Le.activityStatus==="active"?"\u672A\u6253\u5361":"\u672A\u5F00\u653E"})}),(0,s.jsx)("span",{className:"rc-faint",children:"\xB7"}),(0,s.jsx)("span",{children:He===void 0?(0,s.jsx)("span",{className:"rc-faint",children:"\u7B7E\u5230 \u2026"}):He.status==="claimed"?(0,s.jsx)("span",{className:"rc-ok-text",children:"\u5DF2\u7B7E\u5230"}):dr?(0,s.jsx)("span",{className:"rc-warn-text",children:"\u53EF\u9886"}):(0,s.jsx)("span",{className:"rc-faint",children:"\u672A\u9886"})}),Ce&&(!Ce.done||!Ce.ok)?(0,s.jsxs)("span",{className:Ce.done?"rc-warn-text":"rc-faint",title:Ce.message,children:["\xB7 ",Rn?"\u6267\u884C\u4E2D\u2026":Ce.message||"\u672A\u5B8C\u6210"]}):null]})]},x.id)})}),(0,s.jsx)(Oo,{open:b,initialTab:U,onClose:()=>C(!1),onDone:async()=>{await q("/accounts/sync-info",{method:"POST",body:{onlyMissing:!0}}).catch(()=>null),await Y()}}),(0,s.jsx)(Bo,{account:K,onClose:()=>fe(""),onSaved:async()=>{await i()}}),(0,s.jsx)(Lo,{account:I,state:n,busyMap:a,busyAction:I&&Object.keys(a).find(x=>x.startsWith(`${I.id}:`)&&a[x])?.split(":")[1]||"",onClose:()=>ne(""),onAction:o,onRefreshPhone:ie,phoneBusy:!!(I&&X===I.id),onClaimCaptcha:me})]})}function Qi(e){return e?e>=1048576?`${+(e/1048576).toFixed(2)}M`:e>=1e6&&e%1e6===0?`${e/1e6}M`:`${Math.round(e/1e3)}k`:"\u2014"}function qo({settings:e,state:n,reload:t,loading:r,setNotice:i}){let[a,o]=(0,w.useState)(""),[l,d]=(0,w.useState)(null),[c,u]=(0,w.useState)(!1),f=n?.models??[],p=(0,w.useMemo)(()=>e.value.catalog?.disabledModels??[],[e.value.catalog?.disabledModels]);(0,w.useEffect)(()=>{d({disabledModels:[...p]})},[p]);let h=l??{disabledModels:[...p]},v=JSON.stringify([...h.disabledModels].sort())!==JSON.stringify([...p].sort()),g=y=>h.disabledModels.includes(y),N=async()=>{u(!0);try{let y={...e.value.catalog??Ge.catalog,disabledModels:h.disabledModels};if(await e.update({catalog:y})===!1)throw new Error("\u4FDD\u5B58\u5931\u8D25");d(null),await t({force:!0}),i?.({kind:"ok",text:"\u5DF2\u4FDD\u5B58"})}catch(y){i?.({kind:"error",text:`\u4FDD\u5B58\u5931\u8D25\uFF1A${de(y)}`})}finally{u(!1)}};return(0,s.jsxs)(be,{gap:"0.6rem",children:[(0,s.jsx)("div",{className:"rc-wrap",children:(0,s.jsxs)(Pe,{title:"\u6A21\u578B",children:[(0,s.jsx)(Me,{title:"\u56FE\u7247\u8F93\u5165",busy:e.isPending("images"),control:(0,s.jsx)(it,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F00"},{value:"off",label:"\u5173"}],onChange:y=>{e.update({images:{...e.value.images??Ge.images,mode:y}})}})}),(0,s.jsx)(Me,{title:"\u663E\u793A\u5185\u90E8\u6A21\u578B",control:(0,s.jsx)(Te,{checked:e.value.catalog?.includeHidden!==!1,onChange:y=>{e.setField("catalog",{...e.value.catalog??Ge.catalog,includeHidden:y})}})})]})}),(0,s.jsx)(Xt,{models:f.map(y=>({id:y.id,name:y.name||y.id,group:"",description:void 0,tags:[...y.supportsImages?[{label:"\u56FE"}]:[],...y.visible===!1?[{label:"\u5185\u90E8",tone:"warn"}]:[]],meta:`${y.id} \xB7 \u4E0A\u4E0B\u6587 ${Qi(y.upstreamContextWindow||y.contextWindow)} \xB7 \u8F93\u51FA ${Qi(y.maxOutputTokens)}`})),enabledIds:f.filter(y=>!g(y.id)).map(y=>y.id),onToggle:(y,m)=>{let k=new Set(h.disabledModels);m?k.delete(y):k.add(y),d({disabledModels:[...k]})},onBatchToggle:(y,m)=>{let k=new Set(h.disabledModels);for(let S of y)m?k.delete(S):k.add(S);d({disabledModels:[...k]})},onRefresh:()=>{t({force:!0})},search:a,onSearchChange:o,searchable:!0,searchPlaceholder:"\u641C\u7D22\u6A21\u578B\u2026",collapsibleGroups:!1,showEnabledFilter:!0,enabledOnlyLabel:"\u53EA\u770B\u542F\u7528",enableAllLabel:"\u5168\u542F",disableAllLabel:"\u5168\u505C",clearLabel:"\u6E05\u9664",refreshLabel:"\u5237\u65B0",refreshingLabel:"\u5237\u65B0\u4E2D",loading:r&&f.length===0,refreshing:r,emptyState:(0,s.jsx)(et,{title:"\u6CA1\u6709\u6A21\u578B",compact:!0})}),v?(0,s.jsxs)("div",{style:{position:"sticky",bottom:8,zIndex:5,display:"flex",justifyContent:"flex-end",gap:8,padding:8,borderRadius:8,background:"var(--rc-surface)",border:"0.5px solid var(--rc-line)",boxShadow:"0 4px 16px rgba(0,0,0,.12)"},children:[(0,s.jsx)(O,{size:"sm",variant:"ghost",disabled:c,onClick:()=>d(null),children:"\u53D6\u6D88"}),(0,s.jsx)(O,{size:"sm",variant:"primary",loading:c,onClick:()=>{N()},children:"\u4FDD\u5B58"})]}):null]})}function ye({title:e,description:n,value:t,onCommit:r,min:i,max:a,step:o,busy:l,unit:d}){let[c,u]=(0,w.useState)(String(t??""));return(0,w.useEffect)(()=>{u(String(t??""))},[t]),(0,s.jsx)(Me,{title:d?`${e}\uFF08${d}\uFF09`:e,description:n,busy:l,controlWidth:"compact",control:(0,s.jsx)(ze,{type:"number",value:c,min:i,max:a,step:o,onChange:f=>u(f.target.value),onBlur:()=>{let f=Number(c);if(!Number.isFinite(f)||f<(i??-1/0)||f>(a??1/0)){u(String(t??""));return}r(Math.round(f))},onKeyDown:f=>{f.key==="Enter"&&f.currentTarget.blur()}})})}function Be(e,n){return{...Ge[n]??{},...e.value[n]??{}}}function Uo({settings:e}){let n=Yn({value:e.value.baseUrl??Ge.baseUrl,trim:!0,onCommit:p=>{e.setField("baseUrl",p)}}),t=Yn({value:e.value.proxy?.url??"",trim:!0,onCommit:p=>{e.update({proxy:{url:p}})}}),r=Be(e,"images"),i=Be(e,"retry"),a=Be(e,"pacing"),o=Be(e,"timeouts"),l=Be(e,"catalog"),d=Be(e,"panel"),c=Be(e,"debug"),u=Be(e,"accounts"),f=Be(e,"login");return(0,s.jsxs)(be,{gap:"0.6rem",className:"rc-wrap",children:[(0,s.jsxs)(Pe,{title:"\u8D26\u53F7\u4E0E\u9009\u53F7",children:[(0,s.jsx)(Me,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",control:(0,s.jsxs)(Vt,{value:u.autoSelect??"rule",onChange:p=>{e.setField("accounts",{...u,autoSelect:p.target.value})},children:[(0,s.jsx)("option",{value:"rule",children:"\u89C4\u5219\u4F18\u5148"}),(0,s.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,s.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,s.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,s.jsx)(ye,{title:"\u4FDD\u6D3B\u95F4\u9694",unit:"\u5206\u949F\uFF0C0 \u4E3A\u5173",value:u.keepAliveMinutes,min:0,max:1440,onCommit:p=>{e.setField("accounts",{...u,keepAliveMinutes:p})}}),(0,s.jsx)(Me,{title:"\u9996\u6B21\u767B\u5F55\u9886\u5956\u52B1",control:(0,s.jsx)(Te,{checked:u.grantDesktopPoints!==!1,onChange:p=>{e.setField("accounts",{...u,grantDesktopPoints:p})}})}),(0,s.jsxs)("details",{className:"rc-details",children:[(0,s.jsx)("summary",{children:"\u66F4\u591A\u8D26\u53F7\u53C2\u6570"}),(0,s.jsxs)(Pe,{title:"\u9AD8\u7EA7\u8D26\u53F7",children:[(0,s.jsx)(ye,{title:"\u540E\u53F0\u6253\u5361\u5E76\u53D1\u6570",value:u.headlessConcurrency??2,min:1,max:4,onCommit:p=>{e.setField("accounts",{...u,headlessConcurrency:p})}}),(0,s.jsx)(ye,{title:"\u5230\u671F\u524D\u5237\u65B0\uFF08\u4EC5\u53EF\u7EED\u671F\u53F7\uFF09",unit:"\u5206\u949F",value:u.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:p=>{e.setField("accounts",{...u,refreshBeforeExpiryMinutes:p})}}),(0,s.jsx)(ye,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",value:f.callbackPort,min:0,max:65535,onCommit:p=>{e.setField("login",{...f,callbackPort:p})}})]})]})]}),(0,s.jsxs)(Pe,{title:"\u7F51\u7EDC\u4E0E\u91CD\u8BD5",children:[(0,s.jsx)(Me,{title:"\u5B98\u65B9\u7AD9\u70B9",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,s.jsx)(ze,{...n.inputProps,spellCheck:!1})}),(0,s.jsx)(Me,{title:"\u51FA\u7AD9\u4EE3\u7406",controlWidth:"wide",control:(0,s.jsx)(ze,{...t.inputProps,placeholder:"socks5:// \u6216 http://\uFF0C\u7559\u7A7A\u76F4\u8FDE",spellCheck:!1})}),(0,s.jsx)(ye,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:i.maxAttempts,min:0,max:8,onCommit:p=>{e.setField("retry",{...i,maxAttempts:p})}})]}),(0,s.jsxs)(Pe,{title:"\u79EF\u5206\u80F6\u56CA",children:[(0,s.jsx)(Me,{title:"\u663E\u793A\u8F93\u5165\u6846\u79EF\u5206",control:(0,s.jsx)(Te,{checked:d.showQuotaPill!==!1,onChange:p=>{e.setField("panel",{...d,showQuotaPill:p})}})}),(0,s.jsx)(ye,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:d.lowPointsThreshold,min:0,max:1e6,onCommit:p=>{e.setField("panel",{...d,lowPointsThreshold:p})}})]}),(0,s.jsxs)("details",{className:"rc-details",children:[(0,s.jsx)("summary",{children:"\u66F4\u591A\u9AD8\u7EA7\u53C2\u6570\uFF08\u56FE\u7247\u9884\u7B97 / \u8D85\u65F6 / \u8282\u6D41 / \u8C03\u8BD5\uFF09"}),(0,s.jsxs)(Pe,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,s.jsx)(ye,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:r.maxImages,min:0,max:32,onCommit:p=>{e.setField("images",{...r,maxImages:p})}}),(0,s.jsx)(ye,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",unit:"\u5B57\u8282",value:r.maxPerImageBytes,min:1024,max:67108864,onCommit:p=>{e.setField("images",{...r,maxPerImageBytes:p})}}),(0,s.jsx)(ye,{title:"\u5355\u6B21\u603B\u5B57\u8282\u4E0A\u9650",unit:"\u5B57\u8282",value:r.maxTotalBytes,min:1024,max:268435456,onCommit:p=>{e.setField("images",{...r,maxTotalBytes:p})}})]}),(0,s.jsxs)(Pe,{title:"\u91CD\u8BD5\u4E0E\u8D85\u65F6",children:[(0,s.jsx)(ye,{title:"\u9000\u907F\u57FA\u6570",unit:"\u6BEB\u79D2",value:i.baseMs,min:0,max:6e4,onCommit:p=>{e.setField("retry",{...i,baseMs:p})}}),(0,s.jsx)(ye,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF080 \u5173\u95ED\uFF09",unit:"\u6BEB\u79D2",value:a.minIntervalMs,min:0,max:6e5,onCommit:p=>{e.setField("pacing",{...a,minIntervalMs:p,enabled:p>0})}}),(0,s.jsx)(ye,{title:"\u7B49\u5F85\u54CD\u5E94\u5934",unit:"\u6BEB\u79D2",value:o.headerMs,min:1e3,max:6e5,onCommit:p=>{e.setField("timeouts",{...o,headerMs:p})}}),(0,s.jsx)(ye,{title:"\u6D41\u7A7A\u95F2\u4E0A\u9650",unit:"\u6BEB\u79D2",value:o.idleMs,min:1e3,max:18e5,onCommit:p=>{e.setField("timeouts",{...o,idleMs:p})}}),(0,s.jsx)(ye,{title:"\u5355\u6B21\u603B\u8D85\u65F6",unit:"\u6BEB\u79D2",value:o.totalMs,min:1e3,max:72e5,onCommit:p=>{e.setField("timeouts",{...o,totalMs:p})}}),(0,s.jsx)(ye,{title:"\u76EE\u5F55\u7F13\u5B58",unit:"\u6BEB\u79D2",value:l.ttlMs,min:0,max:864e5,onCommit:p=>{e.setField("catalog",{...l,ttlMs:p})}}),(0,s.jsx)(ye,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694",unit:"\u5206\u949F",value:d.quotaRefreshMinutes,min:0,max:1440,onCommit:p=>{e.setField("panel",{...d,quotaRefreshMinutes:p})}})]}),(0,s.jsx)(Pe,{title:"\u8C03\u8BD5",children:(0,s.jsx)(Me,{title:"\u6253\u5370\u8BF7\u6C42\u65E5\u5FD7",control:(0,s.jsx)(Te,{checked:c.logRequests===!0,onChange:p=>{e.setField("debug",{...c,logRequests:p})}})})})]})]})}function Fo(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,[r,i]=(0,w.useState)(null),a=(0,w.useCallback)(async()=>{try{let _=await q("/config");_?.value&&typeof _.value=="object"&&i(_.value)}catch{}},[]);(0,w.useEffect)(()=>{a()},[a]);let o=(0,w.useMemo)(()=>({...Ge,...n?.state.value??{},...r??{},catalog:{...Ge.catalog,...n?.state.value?.catalog??{},...r?.catalog??{}}}),[n?.state.value,r]),l=Ut({source:o,revision:r?JSON.stringify(r.catalog??{}):n?.state.revision,onCommit:async _=>{try{let M=await q("/config",{method:"POST",body:{patch:_}});return M?.ok===!1?!1:(M?.value&&typeof M.value=="object"&&i(M.value),!0)}catch(M){if(n)return tr(n,_);throw M}}}),{state:d,error:c,loading:u,reload:f}=na(),[p,h]=(0,w.useState)({}),[v,g]=(0,w.useState)(null),[N,y]=(0,w.useState)("accounts"),[m,k]=(0,w.useState)({}),[S,P]=(0,w.useState)(!1),A=(0,w.useCallback)((_,M,$)=>{h(R=>({...R,[_]:M,...$||{}}))},[]),b=(0,w.useCallback)(async()=>{P(!0);try{let _=await q("/checkin/overview?activityCode=2026-winter"),M={};for(let $ of _.accounts||[])M[$.id]=$;k(M)}catch{}finally{P(!1)}},[]);(0,w.useEffect)(()=>{d&&b()},[!!d,b]);let C=(0,w.useCallback)(async(_,M)=>{if(M==="__noop")return null;let $=M==="enable"||M==="disable"?"toggle":M;A(`${_.id}:${$}`,!0),g(null);try{if(M==="select")return await q("/pool",{method:"POST",body:{selectedId:_.id,enabled:!1}}),g({kind:"ok",text:`\u5DF2\u56FA\u5B9A\u4F7F\u7528\u300C${Mn(_)}\u300D`}),await f(),null;let R=await q(`/account/${encodeURIComponent(_.id)}`,{method:"POST",body:{action:M}});return g(M==="remove"?{kind:"ok",text:`\u5DF2\u5220\u9664 ${Mn(_)}`}:M==="test"?{kind:R.ok?"ok":"warn",text:`${_.remark||_.name||_.id}\uFF1A${R.probe?.outcome==="ok"?`\u6B63\u5E38 (${R.probe.latencyMs??0}ms)`:R.probe?.message||R.message||"\u5931\u8D25"}`}:{kind:"ok",text:"\u5DF2\u5B8C\u6210"}),await f({force:!0}),R}catch(R){return g({kind:"error",text:`${Mn(_)} \u64CD\u4F5C\u5931\u8D25\uFF1A${de(R)}`}),null}finally{A(`${_.id}:${$}`,!1)}},[f,A]),{task:U,watch:z,setTask:V}=Ro(async()=>{await f({force:!0}),await b()});(0,w.useEffect)(()=>{let _=!1;return q("/checkin/batch-status").then(M=>{!_&&M?.task&&M.task.status==="running"&&z(M.task.taskId)}).catch(()=>null),()=>{_=!0}},[z]);let ne=(0,w.useCallback)(async _=>{if(!Array.isArray(_)||_.length===0||U?.status==="running")return;let M=_.filter($=>{let R=d?.accounts?.find(j=>j.id===$);return or(R,m?.[$]?.calendar)});if(M.length===0){g({kind:"info",text:"\u6CA1\u6709\u53EF\u6253\u5361\u7684\u8D26\u53F7"});return}try{let $=await q("/checkin/batch",{method:"POST",body:{accountIds:M,activityCode:"2026-winter",includeDaily:!1}});$.taskId?(V($.task||null),z($.taskId)):(g({kind:$.ok?"info":"warn",text:$.message||"\u672A\u542F\u52A8\u6253\u5361"}),await b())}catch($){g({kind:"error",text:de($)})}},[U,d,m,z,V,b,g]),F=(0,w.useCallback)(async(_,M)=>{try{await q(`/account/${encodeURIComponent(_.id)}`,{method:"POST",body:{action:M?"in-pool":"out-pool"}}),await f()}catch($){g({kind:"error",text:`\u66F4\u65B0\u53C2\u4E0E\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${de($)}`})}},[f]),fe=(0,w.useCallback)(async _=>{try{await q("/pool",{method:"POST",body:_}),await f()}catch(M){g({kind:"error",text:`\u5207\u6362\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${de(M)}`})}},[f]),X=(0,w.useCallback)(async()=>{A("__keepalive",!0);try{let _=await q("/keepalive/run",{method:"POST"});g({kind:_.failed>0?"warn":"ok",text:`\u4FDD\u6D3B ${_.ok}/${_.total} \u6210\u529F`}),await f()}catch(_){g({kind:"error",text:`\u4FDD\u6D3B\u5931\u8D25\uFF1A${de(_)}`})}finally{A("__keepalive",!1)}},[f,A]);return(0,s.jsxs)(Jt,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",readOnly:t,className:"rc-wrap",children:[(0,s.jsx)(Mo,{}),v?(0,s.jsx)("div",{style:{marginBottom:"0.6rem"},children:(0,s.jsx)(pn,{kind:v.kind,title:(0,s.jsx)("span",{style:{whiteSpace:"pre-line"},children:v.text}),dismissible:!0,onDismiss:()=>g(null)})}):null,(0,s.jsx)(Wt,{value:N,onChange:y,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:d?.accounts?.length?`\u8D26\u53F7 (${d.accounts.length})`:"\u8D26\u53F7",content:(0,s.jsx)($o,{settings:l,state:d,error:c,loading:u,reload:f,busyMap:p,onAccountAction:C,onTogglePool:F,onPool:fe,onKeepAlive:X,setNotice:g,overviewMap:m,onRefreshOverview:b,overviewLoading:S,accountsBatchTask:U,batchTaskRunning:U?.status==="running",setAccountsBatch:V,startBatchCommunity:ne})},{id:"models",label:d?.models?.length?`\u6A21\u578B (${d.models.length})`:"\u6A21\u578B",content:(0,s.jsx)(qo,{settings:l,state:d,reload:f,loading:u,setNotice:g})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,s.jsx)(Uo,{settings:l})}]})]})}function jo({state:e,loading:n,model:t,onRefresh:r}){let i=e?.accounts??[],a=e?.totals??{points:0,accounts:0,usable:0},o=i.length>0?a.points/i.length:0,l=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,d=(e?.models??[]).find(c=>c.id===t);return(0,s.jsxs)(nr,{label:e?`${tn(a.points)} \u5206`:"\u5C0F\u6D63\u718A",title:d?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${d.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:i.length===0?"default":o<l?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,s.jsx)(er,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:tn(a.points),percent:null,subtitle:`${a.usable??0}/${a.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${Xi(e?.lastSyncAt)}`}),(0,s.jsx)(Di,{}),i.length===0?(0,s.jsx)(ve,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,i.slice(0,8).map(c=>(0,s.jsxs)(Li,{description:`${c.phone?`${c.phone} \xB7 `:""}${sr(c).label}`,onClick:()=>{(async()=>{try{await q("/pool",{method:"POST",body:{selectedId:c.id,enabled:!1}}),await r()}catch{}})()},children:[(c.remark?`${c.remark} \xB7 `:"")+(c.name||c.phone||c.uid),"\uFF1A",tn(c.quota?.balance)]},c.id))]})}var Vo=()=>null;function Ko(e){let t=(typeof e.useProjection=="function"?e.useProjection:Vo)("modelSelection"),r=t?.next??t?.lastUsed??null,i=r?.provider==="raccoon",{state:a,loading:o,reload:l}=na({auto:i});return!i||a&&a.quotaPill===!1?null:(0,s.jsx)(jo,{model:r.model,state:a,loading:o,onRefresh:()=>{l({force:!0})}})}var Go=nn,Ho=["slots","locale"];function Yo(e){let n=[];try{n.push(rr(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:nn,rowKey:`${nn}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},Fo))}catch(t){console.error(`[${nn}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(ir(e,{id:`${nn}-quota`,order:26},Ko))}catch(t){console.error(`[${nn}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${nn}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
