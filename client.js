// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Oi=Object.create;var yn=Object.defineProperty;var Li=Object.getOwnPropertyDescriptor;var Bi=Object.getOwnPropertyNames;var Di=Object.getPrototypeOf,zi=Object.prototype.hasOwnProperty;var U=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},qi=(e,n)=>{for(var t in n)yn(e,t,{get:n[t],enumerable:!0})},Vt=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of Bi(n))!zi.call(e,i)&&i!==t&&yn(e,i,{get:()=>n[i],enumerable:!(r=Li(n,i))||r.enumerable});return e};var Kt=(e,n,t)=>(t=e!=null?Oi(Di(e)):{},Vt(n||!e||!e.__esModule?yn(t,"default",{value:e,enumerable:!0}):t,e)),$i=e=>Vt(yn({},"__esModule",{value:!0}),e);var Yt=U((ka,Ht)=>{Ht.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var Pe=U(je=>{var Zn,Ui=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];je.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};je.getSymbolTotalCodewords=function(n){return Ui[n]};je.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n};je.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');Zn=n};je.isKanjiModeEnabled=function(){return typeof Zn<"u"};je.toSJIS=function(n){return Zn(n)}});var kn=U(we=>{we.L={bit:1};we.M={bit:0};we.Q={bit:3};we.H={bit:2};function Fi(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return we.L;case"m":case"medium":return we.M;case"q":case"quartile":return we.Q;case"h":case"high":return we.H;default:throw new Error("Unknown EC Level: "+e)}}we.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4};we.from=function(n,t){if(we.isValid(n))return n;try{return Fi(n)}catch{return t}}});var Wt=U((Ca,Jt)=>{function Qt(){this.buffer=[],this.length=0}Qt.prototype={get:function(e){let n=Math.floor(e/8);return(this.buffer[n]>>>7-e%8&1)===1},put:function(e,n){for(let t=0;t<n;t++)this.putBit((e>>>n-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){let n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),e&&(this.buffer[n]|=128>>>this.length%8),this.length++}};Jt.exports=Qt});var Zt=U((Na,Xt)=>{function an(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}an.prototype.set=function(e,n,t,r){let i=e*this.size+n;this.data[i]=t,r&&(this.reservedBit[i]=!0)};an.prototype.get=function(e,n){return this.data[e*this.size+n]};an.prototype.xor=function(e,n,t){this.data[e*this.size+n]^=t};an.prototype.isReserved=function(e,n){return this.reservedBit[e*this.size+n]};Xt.exports=an});var er=U(Sn=>{var ji=Pe().getSymbolSize;Sn.getRowColCoords=function(n){if(n===1)return[];let t=Math.floor(n/7)+2,r=ji(n),i=r===145?26:Math.ceil((r-13)/(2*t-2))*2,o=[r-7];for(let a=1;a<t-1;a++)o[a]=o[a-1]-i;return o.push(6),o.reverse()};Sn.getPositions=function(n){let t=[],r=Sn.getRowColCoords(n),i=r.length;for(let o=0;o<i;o++)for(let a=0;a<i;a++)o===0&&a===0||o===0&&a===i-1||o===i-1&&a===0||t.push([r[o],r[a]]);return t}});var rr=U(tr=>{var Gi=Pe().getSymbolSize,nr=7;tr.getPositions=function(n){let t=Gi(n);return[[0,0],[t-nr,0],[0,t-nr]]}});var ir=U(V=>{V.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var Ge={N1:3,N2:3,N3:40,N4:10};V.isValid=function(n){return n!=null&&n!==""&&!isNaN(n)&&n>=0&&n<=7};V.from=function(n){return V.isValid(n)?parseInt(n,10):void 0};V.getPenaltyN1=function(n){let t=n.size,r=0,i=0,o=0,a=null,d=null;for(let s=0;s<t;s++){i=o=0,a=d=null;for(let c=0;c<t;c++){let u=n.get(s,c);u===a?i++:(i>=5&&(r+=Ge.N1+(i-5)),a=u,i=1),u=n.get(c,s),u===d?o++:(o>=5&&(r+=Ge.N1+(o-5)),d=u,o=1)}i>=5&&(r+=Ge.N1+(i-5)),o>=5&&(r+=Ge.N1+(o-5))}return r};V.getPenaltyN2=function(n){let t=n.size,r=0;for(let i=0;i<t-1;i++)for(let o=0;o<t-1;o++){let a=n.get(i,o)+n.get(i,o+1)+n.get(i+1,o)+n.get(i+1,o+1);(a===4||a===0)&&r++}return r*Ge.N2};V.getPenaltyN3=function(n){let t=n.size,r=0,i=0,o=0;for(let a=0;a<t;a++){i=o=0;for(let d=0;d<t;d++)i=i<<1&2047|n.get(a,d),d>=10&&(i===1488||i===93)&&r++,o=o<<1&2047|n.get(d,a),d>=10&&(o===1488||o===93)&&r++}return r*Ge.N3};V.getPenaltyN4=function(n){let t=0,r=n.data.length;for(let o=0;o<r;o++)t+=n.data[o];return Math.abs(Math.ceil(t*100/r/5)-10)*Ge.N4};function Vi(e,n,t){switch(e){case V.Patterns.PATTERN000:return(n+t)%2===0;case V.Patterns.PATTERN001:return n%2===0;case V.Patterns.PATTERN010:return t%3===0;case V.Patterns.PATTERN011:return(n+t)%3===0;case V.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(t/3))%2===0;case V.Patterns.PATTERN101:return n*t%2+n*t%3===0;case V.Patterns.PATTERN110:return(n*t%2+n*t%3)%2===0;case V.Patterns.PATTERN111:return(n*t%3+(n+t)%2)%2===0;default:throw new Error("bad maskPattern:"+e)}}V.applyMask=function(n,t){let r=t.size;for(let i=0;i<r;i++)for(let o=0;o<r;o++)t.isReserved(o,i)||t.xor(o,i,Vi(n,o,i))};V.getBestMask=function(n,t){let r=Object.keys(V.Patterns).length,i=0,o=1/0;for(let a=0;a<r;a++){t(a),V.applyMask(a,n);let d=V.getPenaltyN1(n)+V.getPenaltyN2(n)+V.getPenaltyN3(n)+V.getPenaltyN4(n);V.applyMask(a,n),d<o&&(o=d,i=a)}return i}});var nt=U(et=>{var Oe=kn(),Tn=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Cn=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];et.getBlocksCount=function(n,t){switch(t){case Oe.L:return Tn[(n-1)*4+0];case Oe.M:return Tn[(n-1)*4+1];case Oe.Q:return Tn[(n-1)*4+2];case Oe.H:return Tn[(n-1)*4+3];default:return}};et.getTotalCodewordsCount=function(n,t){switch(t){case Oe.L:return Cn[(n-1)*4+0];case Oe.M:return Cn[(n-1)*4+1];case Oe.Q:return Cn[(n-1)*4+2];case Oe.H:return Cn[(n-1)*4+3];default:return}}});var or=U(En=>{var sn=new Uint8Array(512),Nn=new Uint8Array(256);(function(){let n=1;for(let t=0;t<255;t++)sn[t]=n,Nn[n]=t,n<<=1,n&256&&(n^=285);for(let t=255;t<512;t++)sn[t]=sn[t-255]})();En.log=function(n){if(n<1)throw new Error("log("+n+")");return Nn[n]};En.exp=function(n){return sn[n]};En.mul=function(n,t){return n===0||t===0?0:sn[Nn[n]+Nn[t]]}});var ar=U(dn=>{var tt=or();dn.mul=function(n,t){let r=new Uint8Array(n.length+t.length-1);for(let i=0;i<n.length;i++)for(let o=0;o<t.length;o++)r[i+o]^=tt.mul(n[i],t[o]);return r};dn.mod=function(n,t){let r=new Uint8Array(n);for(;r.length-t.length>=0;){let i=r[0];for(let a=0;a<t.length;a++)r[a]^=tt.mul(t[a],i);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r};dn.generateECPolynomial=function(n){let t=new Uint8Array([1]);for(let r=0;r<n;r++)t=dn.mul(t,new Uint8Array([1,tt.exp(r)]));return t}});var lr=U((Pa,dr)=>{var sr=ar();function rt(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}rt.prototype.initialize=function(n){this.degree=n,this.genPoly=sr.generateECPolynomial(this.degree)};rt.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(n.length+this.degree);t.set(n);let r=sr.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let o=new Uint8Array(this.degree);return o.set(r,i),o}return r};dr.exports=rt});var it=U(ur=>{ur.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40}});var ot=U(_e=>{var cr="[0-9]+",Ki="[A-Z $%*+\\-./:]+",ln="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";ln=ln.replace(/u/g,"\\u");var Hi="(?:(?![A-Z0-9 $%*+\\-./:]|"+ln+`)(?:.|[\r
    ]))+`;_e.KANJI=new RegExp(ln,"g");_e.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");_e.BYTE=new RegExp(Hi,"g");_e.NUMERIC=new RegExp(cr,"g");_e.ALPHANUMERIC=new RegExp(Ki,"g");var Yi=new RegExp("^"+ln+"$"),Qi=new RegExp("^"+cr+"$"),Ji=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");_e.testKanji=function(n){return Yi.test(n)};_e.testNumeric=function(n){return Qi.test(n)};_e.testAlphanumeric=function(n){return Ji.test(n)}});var Le=U(ne=>{var Wi=it(),at=ot();ne.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};ne.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};ne.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};ne.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};ne.MIXED={bit:-1};ne.getCharCountIndicator=function(n,t){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!Wi.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?n.ccBits[0]:t<27?n.ccBits[1]:n.ccBits[2]};ne.getBestModeForData=function(n){return at.testNumeric(n)?ne.NUMERIC:at.testAlphanumeric(n)?ne.ALPHANUMERIC:at.testKanji(n)?ne.KANJI:ne.BYTE};ne.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")};ne.isValid=function(n){return n&&n.bit&&n.ccBits};function Xi(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return ne.NUMERIC;case"alphanumeric":return ne.ALPHANUMERIC;case"kanji":return ne.KANJI;case"byte":return ne.BYTE;default:throw new Error("Unknown mode: "+e)}}ne.from=function(n,t){if(ne.isValid(n))return n;try{return Xi(n)}catch{return t}}});var hr=U(Ve=>{var In=Pe(),Zi=nt(),pr=kn(),Be=Le(),st=it(),mr=7973,fr=In.getBCHDigit(mr);function eo(e,n,t){for(let r=1;r<=40;r++)if(n<=Ve.getCapacity(r,t,e))return r}function gr(e,n){return Be.getCharCountIndicator(e,n)+4}function no(e,n){let t=0;return e.forEach(function(r){let i=gr(r.mode,n);t+=i+r.getBitsLength()}),t}function to(e,n){for(let t=1;t<=40;t++)if(no(e,t)<=Ve.getCapacity(t,n,Be.MIXED))return t}Ve.from=function(n,t){return st.isValid(n)?parseInt(n,10):t};Ve.getCapacity=function(n,t,r){if(!st.isValid(n))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=Be.BYTE);let i=In.getSymbolTotalCodewords(n),o=Zi.getTotalCodewordsCount(n,t),a=(i-o)*8;if(r===Be.MIXED)return a;let d=a-gr(r,n);switch(r){case Be.NUMERIC:return Math.floor(d/10*3);case Be.ALPHANUMERIC:return Math.floor(d/11*2);case Be.KANJI:return Math.floor(d/13);case Be.BYTE:default:return Math.floor(d/8)}};Ve.getBestVersionForData=function(n,t){let r,i=pr.from(t,pr.M);if(Array.isArray(n)){if(n.length>1)return to(n,i);if(n.length===0)return 1;r=n[0]}else r=n;return eo(r.mode,r.getLength(),i)};Ve.getEncodedBits=function(n){if(!st.isValid(n)||n<7)throw new Error("Invalid QR Code version");let t=n<<12;for(;In.getBCHDigit(t)-fr>=0;)t^=mr<<In.getBCHDigit(t)-fr;return n<<12|t}});var wr=U(xr=>{var dt=Pe(),br=1335,ro=21522,vr=dt.getBCHDigit(br);xr.getEncodedBits=function(n,t){let r=n.bit<<3|t,i=r<<10;for(;dt.getBCHDigit(i)-vr>=0;)i^=br<<dt.getBCHDigit(i)-vr;return(r<<10|i)^ro}});var kr=U((qa,yr)=>{var io=Le();function Je(e){this.mode=io.NUMERIC,this.data=e.toString()}Je.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};Je.prototype.getLength=function(){return this.data.length};Je.prototype.getBitsLength=function(){return Je.getBitsLength(this.data.length)};Je.prototype.write=function(n){let t,r,i;for(t=0;t+3<=this.data.length;t+=3)r=this.data.substr(t,3),i=parseInt(r,10),n.put(i,10);let o=this.data.length-t;o>0&&(r=this.data.substr(t),i=parseInt(r,10),n.put(i,o*3+1))};yr.exports=Je});var Tr=U(($a,Sr)=>{var oo=Le(),lt=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function We(e){this.mode=oo.ALPHANUMERIC,this.data=e}We.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};We.prototype.getLength=function(){return this.data.length};We.prototype.getBitsLength=function(){return We.getBitsLength(this.data.length)};We.prototype.write=function(n){let t;for(t=0;t+2<=this.data.length;t+=2){let r=lt.indexOf(this.data[t])*45;r+=lt.indexOf(this.data[t+1]),n.put(r,11)}this.data.length%2&&n.put(lt.indexOf(this.data[t]),6)};Sr.exports=We});var Nr=U((Ua,Cr)=>{var ao=Le();function Xe(e){this.mode=ao.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}Xe.getBitsLength=function(n){return n*8};Xe.prototype.getLength=function(){return this.data.length};Xe.prototype.getBitsLength=function(){return Xe.getBitsLength(this.data.length)};Xe.prototype.write=function(e){for(let n=0,t=this.data.length;n<t;n++)e.put(this.data[n],8)};Cr.exports=Xe});var Ir=U((Fa,Er)=>{var so=Le(),lo=Pe();function Ze(e){this.mode=so.KANJI,this.data=e}Ze.getBitsLength=function(n){return n*13};Ze.prototype.getLength=function(){return this.data.length};Ze.prototype.getBitsLength=function(){return Ze.getBitsLength(this.data.length)};Ze.prototype.write=function(e){let n;for(n=0;n<this.data.length;n++){let t=lo.toSJIS(this.data[n]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
    Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),e.put(t,13)}};Er.exports=Ze});var _r=U((ja,ut)=>{"use strict";var un={single_source_shortest_paths:function(e,n,t){var r={},i={};i[n]=0;var o=un.PriorityQueue.make();o.push(n,0);for(var a,d,s,c,u,g,f,m,p;!o.empty();){a=o.pop(),d=a.value,c=a.cost,u=e[d]||{};for(s in u)u.hasOwnProperty(s)&&(g=u[s],f=c+g,m=i[s],p=typeof i[s]>"u",(p||m>f)&&(i[s]=f,o.push(s,f),r[s]=d))}if(typeof t<"u"&&typeof i[t]>"u"){var h=["Could not find a path from ",n," to ",t,"."].join("");throw new Error(h)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var t=[],r=n,i;r;)t.push(r),i=e[r],r=e[r];return t.reverse(),t},find_path:function(e,n,t){var r=un.single_source_shortest_paths(e,n,t);return un.extract_shortest_path_from_predecessor_list(r,t)},PriorityQueue:{make:function(e){var n=un.PriorityQueue,t={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(t[r]=n[r]);return t.queue=[],t.sorter=e.sorter||n.default_sorter,t},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var t={value:e,cost:n};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof ut<"u"&&(ut.exports=un)});var Dr=U(en=>{var q=Le(),Ar=kr(),Pr=Tr(),Or=Nr(),Lr=Ir(),cn=ot(),_n=Pe(),uo=_r();function Mr(e){return unescape(encodeURIComponent(e)).length}function pn(e,n,t){let r=[],i;for(;(i=e.exec(t))!==null;)r.push({data:i[0],index:i.index,mode:n,length:i[0].length});return r}function Br(e){let n=pn(cn.NUMERIC,q.NUMERIC,e),t=pn(cn.ALPHANUMERIC,q.ALPHANUMERIC,e),r,i;return _n.isKanjiModeEnabled()?(r=pn(cn.BYTE,q.BYTE,e),i=pn(cn.KANJI,q.KANJI,e)):(r=pn(cn.BYTE_KANJI,q.BYTE,e),i=[]),n.concat(t,r,i).sort(function(a,d){return a.index-d.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function ct(e,n){switch(n){case q.NUMERIC:return Ar.getBitsLength(e);case q.ALPHANUMERIC:return Pr.getBitsLength(e);case q.KANJI:return Lr.getBitsLength(e);case q.BYTE:return Or.getBitsLength(e)}}function co(e){return e.reduce(function(n,t){let r=n.length-1>=0?n[n.length-1]:null;return r&&r.mode===t.mode?(n[n.length-1].data+=t.data,n):(n.push(t),n)},[])}function po(e){let n=[];for(let t=0;t<e.length;t++){let r=e[t];switch(r.mode){case q.NUMERIC:n.push([r,{data:r.data,mode:q.ALPHANUMERIC,length:r.length},{data:r.data,mode:q.BYTE,length:r.length}]);break;case q.ALPHANUMERIC:n.push([r,{data:r.data,mode:q.BYTE,length:r.length}]);break;case q.KANJI:n.push([r,{data:r.data,mode:q.BYTE,length:Mr(r.data)}]);break;case q.BYTE:n.push([{data:r.data,mode:q.BYTE,length:Mr(r.data)}])}}return n}function fo(e,n){let t={},r={start:{}},i=["start"];for(let o=0;o<e.length;o++){let a=e[o],d=[];for(let s=0;s<a.length;s++){let c=a[s],u=""+o+s;d.push(u),t[u]={node:c,lastCount:0},r[u]={};for(let g=0;g<i.length;g++){let f=i[g];t[f]&&t[f].node.mode===c.mode?(r[f][u]=ct(t[f].lastCount+c.length,c.mode)-ct(t[f].lastCount,c.mode),t[f].lastCount+=c.length):(t[f]&&(t[f].lastCount=c.length),r[f][u]=ct(c.length,c.mode)+4+q.getCharCountIndicator(c.mode,n))}}i=d}for(let o=0;o<i.length;o++)r[i[o]].end=0;return{map:r,table:t}}function Rr(e,n){let t,r=q.getBestModeForData(e);if(t=q.from(n,r),t!==q.BYTE&&t.bit<r.bit)throw new Error('"'+e+'" cannot be encoded with mode '+q.toString(t)+`.
     Suggested mode is: `+q.toString(r));switch(t===q.KANJI&&!_n.isKanjiModeEnabled()&&(t=q.BYTE),t){case q.NUMERIC:return new Ar(e);case q.ALPHANUMERIC:return new Pr(e);case q.KANJI:return new Lr(e);case q.BYTE:return new Or(e)}}en.fromArray=function(n){return n.reduce(function(t,r){return typeof r=="string"?t.push(Rr(r,null)):r.data&&t.push(Rr(r.data,r.mode)),t},[])};en.fromString=function(n,t){let r=Br(n,_n.isKanjiModeEnabled()),i=po(r),o=fo(i,t),a=uo.find_path(o.map,"start","end"),d=[];for(let s=1;s<a.length-1;s++)d.push(o.table[a[s]].node);return en.fromArray(co(d))};en.rawSplit=function(n){return en.fromArray(Br(n,_n.isKanjiModeEnabled()))}});var qr=U(zr=>{var Rn=Pe(),pt=kn(),mo=Wt(),go=Zt(),ho=er(),vo=rr(),gt=ir(),ht=nt(),bo=lr(),Mn=hr(),xo=wr(),wo=Le(),ft=Dr();function yo(e,n){let t=e.size,r=vo.getPositions(n);for(let i=0;i<r.length;i++){let o=r[i][0],a=r[i][1];for(let d=-1;d<=7;d++)if(!(o+d<=-1||t<=o+d))for(let s=-1;s<=7;s++)a+s<=-1||t<=a+s||(d>=0&&d<=6&&(s===0||s===6)||s>=0&&s<=6&&(d===0||d===6)||d>=2&&d<=4&&s>=2&&s<=4?e.set(o+d,a+s,!0,!0):e.set(o+d,a+s,!1,!0))}}function ko(e){let n=e.size;for(let t=8;t<n-8;t++){let r=t%2===0;e.set(t,6,r,!0),e.set(6,t,r,!0)}}function So(e,n){let t=ho.getPositions(n);for(let r=0;r<t.length;r++){let i=t[r][0],o=t[r][1];for(let a=-2;a<=2;a++)for(let d=-2;d<=2;d++)a===-2||a===2||d===-2||d===2||a===0&&d===0?e.set(i+a,o+d,!0,!0):e.set(i+a,o+d,!1,!0)}}function To(e,n){let t=e.size,r=Mn.getEncodedBits(n),i,o,a;for(let d=0;d<18;d++)i=Math.floor(d/3),o=d%3+t-8-3,a=(r>>d&1)===1,e.set(i,o,a,!0),e.set(o,i,a,!0)}function mt(e,n,t){let r=e.size,i=xo.getEncodedBits(n,t),o,a;for(o=0;o<15;o++)a=(i>>o&1)===1,o<6?e.set(o,8,a,!0):o<8?e.set(o+1,8,a,!0):e.set(r-15+o,8,a,!0),o<8?e.set(8,r-o-1,a,!0):o<9?e.set(8,15-o-1+1,a,!0):e.set(8,15-o-1,a,!0);e.set(r-8,8,1,!0)}function Co(e,n){let t=e.size,r=-1,i=t-1,o=7,a=0;for(let d=t-1;d>0;d-=2)for(d===6&&d--;;){for(let s=0;s<2;s++)if(!e.isReserved(i,d-s)){let c=!1;a<n.length&&(c=(n[a]>>>o&1)===1),e.set(i,d-s,c),o--,o===-1&&(a++,o=7)}if(i+=r,i<0||t<=i){i-=r,r=-r;break}}}function No(e,n,t){let r=new mo;t.forEach(function(s){r.put(s.mode.bit,4),r.put(s.getLength(),wo.getCharCountIndicator(s.mode,e)),s.write(r)});let i=Rn.getSymbolTotalCodewords(e),o=ht.getTotalCodewordsCount(e,n),a=(i-o)*8;for(r.getLengthInBits()+4<=a&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let d=(a-r.getLengthInBits())/8;for(let s=0;s<d;s++)r.put(s%2?17:236,8);return Eo(r,e,n)}function Eo(e,n,t){let r=Rn.getSymbolTotalCodewords(n),i=ht.getTotalCodewordsCount(n,t),o=r-i,a=ht.getBlocksCount(n,t),d=r%a,s=a-d,c=Math.floor(r/a),u=Math.floor(o/a),g=u+1,f=c-u,m=new bo(f),p=0,h=new Array(a),y=new Array(a),w=0,x=new Uint8Array(e.buffer);for(let v=0;v<a;v++){let b=v<s?u:g;h[v]=x.slice(p,p+b),y[v]=m.encode(h[v]),p+=b,w=Math.max(w,b)}let N=new Uint8Array(r),C=0,_,P;for(_=0;_<w;_++)for(P=0;P<a;P++)_<h[P].length&&(N[C++]=h[P][_]);for(_=0;_<f;_++)for(P=0;P<a;P++)N[C++]=y[P][_];return N}function Io(e,n,t,r){let i;if(Array.isArray(e))i=ft.fromArray(e);else if(typeof e=="string"){let c=n;if(!c){let u=ft.rawSplit(e);c=Mn.getBestVersionForData(u,t)}i=ft.fromString(e,c||40)}else throw new Error("Invalid data");let o=Mn.getBestVersionForData(i,t);if(!o)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=o;else if(n<o)throw new Error(`
    The chosen QR Code version cannot contain this amount of data.
    Minimum version required to store current data is: `+o+`.
    `);let a=No(n,t,i),d=Rn.getSymbolSize(n),s=new go(d);return yo(s,n),ko(s),So(s,n),mt(s,t,0),n>=7&&To(s,n),Co(s,a),isNaN(r)&&(r=gt.getBestMask(s,mt.bind(null,s,t))),gt.applyMask(r,s),mt(s,t,r),{modules:s,version:n,errorCorrectionLevel:t,maskPattern:r,segments:i}}zr.create=function(n,t){if(typeof n>"u"||n==="")throw new Error("No input text");let r=pt.M,i,o;return typeof t<"u"&&(r=pt.from(t.errorCorrectionLevel,pt.M),i=Mn.from(t.version),o=gt.from(t.maskPattern),t.toSJISFunc&&Rn.setToSJISFunction(t.toSJISFunc)),Io(n,i,r,o)}});var vt=U(Ke=>{function $r(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");let t=parseInt(n.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+n.slice(0,6).join("")}}Ke.getOptions=function(n){n||(n={}),n.color||(n.color={});let t=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,i=n.scale||4;return{width:r,scale:r?4:i,margin:t,color:{dark:$r(n.color.dark||"#000000ff"),light:$r(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}};Ke.getScale=function(n,t){return t.width&&t.width>=n+t.margin*2?t.width/(n+t.margin*2):t.scale};Ke.getImageWidth=function(n,t){let r=Ke.getScale(n,t);return Math.floor((n+t.margin*2)*r)};Ke.qrToImageData=function(n,t,r){let i=t.modules.size,o=t.modules.data,a=Ke.getScale(i,r),d=Math.floor((i+r.margin*2)*a),s=r.margin*a,c=[r.color.light,r.color.dark];for(let u=0;u<d;u++)for(let g=0;g<d;g++){let f=(u*d+g)*4,m=r.color.light;if(u>=s&&g>=s&&u<d-s&&g<d-s){let p=Math.floor((u-s)/a),h=Math.floor((g-s)/a);m=c[o[p*i+h]?1:0]}n[f++]=m.r,n[f++]=m.g,n[f++]=m.b,n[f]=m.a}}});var Ur=U(An=>{var bt=vt();function _o(e,n,t){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=t,n.width=t,n.style.height=t+"px",n.style.width=t+"px"}function Mo(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}An.render=function(n,t,r){let i=r,o=t;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),t||(o=Mo()),i=bt.getOptions(i);let a=bt.getImageWidth(n.modules.size,i),d=o.getContext("2d"),s=d.createImageData(a,a);return bt.qrToImageData(s.data,n,i),_o(d,o,a),d.putImageData(s,0,0),o};An.renderToDataURL=function(n,t,r){let i=r;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),i||(i={});let o=An.render(n,t,i),a=i.type||"image/png",d=i.rendererOpts||{};return o.toDataURL(a,d.quality)}});var Gr=U(jr=>{var Ro=vt();function Fr(e,n){let t=e.a/255,r=n+'="'+e.hex+'"';return t<1?r+" "+n+'-opacity="'+t.toFixed(2).slice(1)+'"':r}function xt(e,n,t){let r=e+n;return typeof t<"u"&&(r+=" "+t),r}function Ao(e,n,t){let r="",i=0,o=!1,a=0;for(let d=0;d<e.length;d++){let s=Math.floor(d%n),c=Math.floor(d/n);!s&&!o&&(o=!0),e[d]?(a++,d>0&&s>0&&e[d-1]||(r+=o?xt("M",s+t,.5+c+t):xt("m",i,0),i=0,o=!1),s+1<n&&e[d+1]||(r+=xt("h",a),a=0)):i++}return r}jr.render=function(n,t,r){let i=Ro.getOptions(t),o=n.modules.size,a=n.modules.data,d=o+i.margin*2,s=i.color.light.a?"<path "+Fr(i.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",c="<path "+Fr(i.color.dark,"stroke")+' d="'+Ao(a,o,i.margin)+'"/>',u='viewBox="0 0 '+d+" "+d+'"',f='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+u+' shape-rendering="crispEdges">'+s+c+`</svg>
    `;return typeof r=="function"&&r(null,f),f}});var Kr=U(fn=>{var Po=Yt(),wt=qr(),Vr=Ur(),Oo=Gr();function yt(e,n,t,r,i){let o=[].slice.call(arguments,1),a=o.length,d=typeof o[a-1]=="function";if(!d&&!Po())throw new Error("Callback required as last argument");if(d){if(a<2)throw new Error("Too few arguments provided");a===2?(i=t,t=n,n=r=void 0):a===3&&(n.getContext&&typeof i>"u"?(i=r,r=void 0):(i=r,r=t,t=n,n=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(t=n,n=r=void 0):a===2&&!n.getContext&&(r=t,t=n,n=void 0),new Promise(function(s,c){try{let u=wt.create(t,r);s(e(u,n,r))}catch(u){c(u)}})}try{let s=wt.create(t,r);i(null,e(s,n,r))}catch(s){i(s)}}fn.create=wt.create;fn.toCanvas=yt.bind(null,Vr.render);fn.toDataURL=yt.bind(null,Vr.renderToDataURL);fn.toString=yt.bind(null,function(e,n,t){return Oo.render(e,t)})});var wa={};qi(wa,{apply:()=>xa,inject:()=>ba,name:()=>va,resolveRequestUrl:()=>Mi});module.exports=$i(wa);var T=require("react"),_i=Kt(Kr(),1);var Pn={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},Hr={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function On(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?Hr:Pn}function Ln(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Bn=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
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
    `;var mn="2026-12-26.1";var Yr={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},Qr={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var Jr="data-dpui-style",kt="data-dpui-rev",St=Symbol.for("dsh-provider-ui.style-refcount.v2"),Tt=globalThis;function Lo(){return Tt[St]||(Tt[St]={counts:new WeakMap}),Tt[St].counts}function Bo(e,n){return e.localeCompare(n,"en",{numeric:!0})}function Dn(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Lo(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${Jr}="${"v2"}"]`,i=e.head.querySelector(r);if(!i)i=e.createElement("style"),i.setAttribute(Jr,"v2"),i.setAttribute(kt,mn),i.textContent=Bn,e.head.appendChild(i);else{let a=i.getAttribute(kt)??"";Bo(mn,a)>0&&(i.setAttribute(kt,mn),i.textContent=Bn)}let o=!1;return()=>{if(o)return;o=!0;let a=n.get(e)??0;a<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,a-1)}}function Do(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function zo(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function Wr(e,n){if(zo(e))return 0;let t=Yr[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let i=r.getComputedStyle(e).getPropertyValue(Qr[n]);return Do(i)??t}catch{return t}}var Zr=require("react"),Xr="data-dpui-gutter",Ct=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),Nt=globalThis;function qo(){return Nt[Ct]||(Nt[Ct]=new WeakMap),Nt[Ct]}function $o(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function ei(e,n=!0){(0,Zr.useEffect)(()=>{if(!n)return;let t=$o(e.current);if(!t)return;let r=qo(),i=r.get(t)??0;return r.set(t,i+1),i===0&&t.setAttribute(Xr,"stable"),()=>{let o=r.get(t)??0;o<=1?(r.delete(t),t.removeAttribute(Xr)):r.set(t,o-1)}},[n,e])}var ni="data-dpui-page-zoom";function ti(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function hn(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(ni)??e.documentElement?.getAttribute(ni);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?ti(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let i=e.documentElement?ti(t.getComputedStyle(e.documentElement).zoom):null;if(i!==null&&i!==1)return i}return 1}function oi(e,n=hn()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function Et(e,n=hn()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function ai(e=typeof window>"u"?void 0:window,n=hn(e?.document)){return Et({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function He(e,n){return Number.isFinite(e)?e:n}function si(e,n,t,r={}){let i=Math.max(0,He(r.margin??12,12)),o=Math.max(0,He(r.gap??8,8)),a=r.side??"above",d=r.align??"end",s=Math.max(0,He(n.width,0)),c=Math.max(0,He(n.height,0)),u=Math.max(0,He(t.width,0)),g=Math.max(0,He(t.height,0)),f={above:Math.max(0,e.top-o-i),below:Math.max(0,g-e.bottom-o-i),left:Math.max(0,e.left-o-i),right:Math.max(0,u-e.right-o-i)},m={above:"below",below:"above",left:"right",right:"left"},p=a==="left"||a==="right"?s:c,h=m[a],y=f[a]>=p||f[a]>=f[h]?a:h,w=Math.max(0,He(r.minHeight??120,120)),x=y==="above"||y==="below"?f[y]:Math.max(0,g-i*2),N=Math.min(r.maxHeight??520,Math.max(w,x)),C=Math.max(0,Math.min(N,Math.max(w,g-i*2))),_=Math.min(c,C),P=d==="end"?e.right-s:e.left,v=d==="end"?"right":"left",b=P,k=e.bottom+o,J=`${v} top`;y==="above"?(b=P,k=e.top-_-o,J=`${v} bottom`):y==="below"?(b=P,k=e.bottom+o,J=`${v} top`):y==="left"?(b=e.left-s-o,k=e.bottom-_,J="right bottom"):(b=e.right+o,k=e.bottom-_,J="left bottom");let A=Math.max(i,u-s-i),te=Math.max(i,g-_-i);return b=Math.min(Math.max(i,b),A),k=Math.min(Math.max(i,k),te),{left:b,top:k,maxHeight:C,side:y,transformOrigin:J}}var ri=Symbol.for("dsh-provider-ui.overlay-registry.v2"),ii=globalThis;function Uo(){let e=ii[ri];if(e)return e;let n={popovers:new Map,modals:[]};return ii[ri]=n,n}function di(e,n){let t=Uo();for(let[i,o]of Array.from(t.popovers.entries()))i!==e&&o.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}var Q=require("react");function zn({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[i,o]=(0,Q.useState)(e),[a,d]=(0,Q.useState)(!1),s=(0,Q.useRef)(!1),c=(0,Q.useRef)(!1),u=(0,Q.useRef)(e),g=(0,Q.useRef)(e),f=(0,Q.useRef)(null),m=(0,Q.useCallback)(()=>{f.current!==null&&(clearTimeout(f.current),f.current=null)},[]);(0,Q.useEffect)(()=>m,[m]),(0,Q.useEffect)(()=>{!s.current&&!c.current&&(g.current=e,u.current=e,o(e))},[e]);let p=(0,Q.useCallback)(v=>{m(),c.current=!1;let b=r?v.trim():v;g.current=b,u.current=b,b!==v&&o(b),b!==e&&n(b)},[m,n,r,e]),h=(0,Q.useCallback)(v=>{t<=0||(m(),f.current=setTimeout(()=>{f.current=null,s.current||p(v)},t))},[m,t,p]),y=(0,Q.useCallback)(()=>{s.current||p(g.current)},[p]),w=(0,Q.useCallback)(()=>{m(),c.current=!1;let v=u.current;g.current=v,o(v)},[m]),x=(0,Q.useCallback)(v=>{let b=v.target.value;c.current||(u.current=e,c.current=!0),g.current=b,o(b),s.current||h(b)},[h,e]),N=(0,Q.useCallback)(()=>{s.current=!0,d(!0),m()},[m]),C=(0,Q.useCallback)(v=>{s.current=!1,d(!1);let b=v.currentTarget.value;g.current=b,o(b),h(b)},[h]),_=(0,Q.useCallback)(()=>{!s.current&&c.current&&p(g.current)},[p]),P=(0,Q.useCallback)(v=>{s.current||v.nativeEvent.isComposing||(v.key==="Escape"?(v.preventDefault(),w()):v.key==="Enter"&&v.currentTarget.tagName==="INPUT"&&p(g.current))},[p,w]);return{value:i,dirty:i!==e,composing:a,commitNow:y,revert:w,inputProps:{value:i,onChange:x,onCompositionStart:N,onCompositionEnd:C,onBlur:_,onKeyDown:P}}}var B=require("react");function Fo(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function li(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function It(e,n){if(n.size===0)return e;let t={...e};for(let[r,i]of n)t[r]=i.value;return t}function jo(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let i of r.keys)t.add(i);return t}function _t({source:e,revision:n,onCommit:t,isFieldEqual:r=Fo,rejectedMessage:i="Settings update was rejected"}){let o=(0,B.useRef)(e),a=(0,B.useRef)(n),d=(0,B.useRef)(t),s=(0,B.useRef)(r),c=(0,B.useRef)(i),u=(0,B.useRef)(!0),g=(0,B.useRef)(0),f=(0,B.useRef)(!1),m=(0,B.useRef)(null),p=(0,B.useRef)([]),h=(0,B.useRef)(new Map),y=(0,B.useRef)({}),w=(0,B.useRef)(new Map),[x,N]=(0,B.useState)(()=>new Map),[C,_]=(0,B.useState)(()=>new Set),[P,v]=(0,B.useState)(()=>({})),b=(0,B.useCallback)(()=>{for(let[M,z]of h.current)li(z,o.current[M],a.current,s.current)&&h.current.delete(M)},[]),k=(0,B.useCallback)(()=>{u.current&&(b(),N(new Map(h.current)),_(jo(m.current,p.current)),v({...y.current}))},[b]);(0,B.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,B.useEffect)(()=>{o.current=e,a.current=n,d.current=t,s.current=r,c.current=i,b()},[r,t,b,i,n,e]);let J=(0,B.useCallback)(async()=>{if(!f.current){f.current=!0;try{for(;p.current.length>0;){let M=p.current.shift();m.current=M,k();let z=It(o.current,h.current),G=!1,ue;try{G=await d.current(M.patch,z)!==!1,G||(ue=new Error(c.current))}catch(F){G=!1,ue=F}m.current=null;for(let F of M.keys){let ie=h.current.get(F);!ie||ie.generation!==M.generation||(G?s.current(o.current[F],ie.value)?h.current.delete(F):h.current.set(F,{...ie,settled:!0,settledRevision:a.current}):(h.current.delete(F),y.current={...y.current,[F]:ue},w.current.set(F,M.patch)))}k();for(let F of M.resolvers)F(G)}}finally{f.current=!1,m.current=null}}},[k]),A=(0,B.useCallback)(M=>{let z=Object.keys(M);if(z.length===0)return Promise.resolve(!0);b();let G=It(o.current,h.current);if(!z.some(E=>!s.current(G[E],M[E])||y.current[E]!==void 0))return Promise.resolve(!0);let F=++g.current,ie={...y.current};for(let E of z){delete ie[E],w.current.delete(E);let L=h.current.get(E);h.current.set(E,{value:M[E],generation:F,settled:!1,baseValue:L?L.baseValue:o.current[E],settledRevision:void 0})}y.current=ie;let Ae=z.map(String).toSorted().join("\0");return new Promise(E=>{let L=p.current[p.current.length-1];L&&L.keySig===Ae?(L.patch={...L.patch,...M},L.generation=F,L.resolvers.push(E)):p.current.push({keys:z,keySig:Ae,patch:{...M},generation:F,resolvers:[E]}),k(),J()})},[J,b,k]),te=(0,B.useCallback)((M,z)=>{let G={[M]:z};return A(G)},[A]),he=(0,B.useCallback)(async M=>{if(M!==void 0){let ue=w.current.get(M);return ue?A(ue):!0}let z=Array.from(new Set(w.current.values()));if(z.length===0)return!0;let G=!0;for(let ue of z)await A(ue)||(G=!1);return G},[A]),be=(0,B.useCallback)(M=>{if(M!==void 0){if(y.current[M]===void 0&&!w.current.has(M))return;let z={...y.current};delete z[M],y.current=z,w.current.delete(M)}else{if(Object.keys(y.current).length===0&&w.current.size===0)return;y.current={},w.current.clear()}k()},[k]),Y;for(let[M,z]of x)li(z,e[M],n,r)&&(Y??=new Map(x),Y.delete(M));Y&&N(Y);let xe=(0,B.useMemo)(()=>It(e,x),[e,x]),ee=(0,B.useCallback)(M=>C.has(M),[C]),Re=(0,B.useCallback)(M=>P[M],[P]);return{value:xe,pending:C.size>0,pendingKeys:C,errors:P,isPending:ee,errorOf:Re,update:A,setField:te,retry:he,clearError:be}}var qn=require("react/jsx-runtime"),oe=require("react");var $n={isMobile:!1,embedded:!1,messages:Pn},Un=(0,oe.createContext)($n);function ci(e){let[n,t]=(0,oe.useState)(()=>e&&typeof document<"u"?Ln(document):void 0);return(0,oe.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(Ln(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let i=new window.MutationObserver(r);return i.observe(document.documentElement,{attributeFilter:["lang"]}),()=>i.disconnect()},[e]),e?n:void 0}function ce(){return(0,oe.useContext)(Un)}function pi({portal:e,viewport:n,theme:t,locale:r,isMobile:i,embedded:o,close:a,messages:d,children:s}){(0,oe.useInsertionEffect)(()=>Dn(),[]);let c=(0,oe.useContext)(Un),u=c===$n,g=r===void 0&&c.locale===void 0,f=ci(g),m=r??c.locale??f,p=(0,oe.useMemo)(()=>{let y=u||r!==void 0&&r!==c.locale?On(m):c.messages;return d?{...y,...d}:y},[u,r,d,c.locale,c.messages,m]),h=(0,oe.useMemo)(()=>({portal:e??c.portal,viewport:n??c.viewport,theme:t??c.theme,locale:m,isMobile:i??c.isMobile,embedded:o??c.embedded,close:a??c.close,messages:p}),[a,o,i,p,c,e,m,t,n]);return(0,qn.jsx)(Un.Provider,{value:h,children:s})}function ui(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function nn({theme:e,contents:n=!1,className:t,style:r,ref:i,children:o,...a}){let d=ce(),s=d===$n,c=ci(s),[u,g]=(0,oe.useState)(()=>typeof document>"u"?void 0:ui(document));(0,oe.useInsertionEffect)(()=>Dn(),[]),(0,oe.useEffect)(()=>{let N=()=>g(ui(document));N();let C=new window.MutationObserver(N);for(let _ of[document.documentElement,document.body])C.observe(_,{attributeFilter:["class","data-ds-dark-theme"]});return()=>C.disconnect()},[]);let f=u??"light",m=e??d.theme,p=m??u,h=m&&m!==f?m:void 0,y=n?{display:"contents",...r}:r,w=(0,oe.useMemo)(()=>s&&c?{...$n,locale:c,messages:On(c)}:null,[c,s]),x=w?(0,qn.jsx)(Un.Provider,{value:w,children:o}):o;return(0,qn.jsx)("div",{...a,ref:i,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":p,"data-dpui-theme-force":h,style:y,children:x})}var De=require("react/jsx-runtime"),Ne=require("react");var Z=(...e)=>e.filter(Boolean).join(" ");function Mt(e,n){return typeof e=="string"&&e.length>0?e:n}function R({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:i,className:o,type:a="button",children:d,ref:s,...c}){return(0,De.jsxs)("button",{...c,ref:s,type:a,className:Z("dp2-button",o),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:i||t,"aria-busy":t||void 0,children:[t?(0,De.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,De.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:d})]})}function Rt({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:i=3e3,onKeyDown:o,variant:a="danger",...d}){let{messages:s}=ce(),[c,u]=(0,Ne.useState)(!1),g=(0,Ne.useRef)(null);r&&c&&u(!1);let f=(0,Ne.useCallback)(()=>{g.current!==null&&clearTimeout(g.current),g.current=null},[]);return(0,Ne.useEffect)(()=>f,[f]),(0,Ne.useEffect)(()=>{r&&f()},[f,r]),(0,De.jsx)(R,{...d,variant:a,disabled:r,onClick:()=>{if(!r){if(c){f(),u(!1),t();return}u(!0),f(),g.current=setTimeout(()=>{g.current=null,u(!1)},i)}},onKeyDown:h=>{c&&h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),f(),u(!1)),o?.(h)},"aria-live":"polite","data-confirming":c?"true":void 0,children:c?n??s.confirm:e})}function ye({checked:e,onChange:n,disabled:t,className:r,ref:i,...o}){let[a,d]=(0,Ne.useState)(!1);return(0,De.jsx)("button",{...o,ref:i,type:"button",role:"switch",className:Z("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":a?"true":void 0,onClick:()=>{t||(d(!0),n(!e))},children:(0,De.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var tn=require("react/jsx-runtime"),Go=require("react");function ze({className:e,ref:n,...t}){return(0,tn.jsx)("input",{...t,ref:n,className:Z("dp2-input",e)})}function Fn({className:e,ref:n,...t}){return(0,tn.jsx)("textarea",{...t,ref:n,className:Z("dp2-textarea",e)})}function jn({className:e,ref:n,...t}){return(0,tn.jsx)("select",{...t,ref:n,className:Z("dp2-select",e)})}var pe=require("react/jsx-runtime"),Gn=require("react");function Te({tone:e="default",className:n,...t}){return(0,pe.jsx)("span",{...t,className:Z("dp2-tag",n),"data-tone":e})}function At({active:e=!1,className:n,ref:t,type:r="button",...i}){return(0,pe.jsx)("button",{...i,ref:t,type:r,className:Z("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Pt({tone:e="idle",className:n,...t}){return(0,pe.jsx)("span",{...t,"aria-hidden":"true",className:Z("dp2-status-dot",n),"data-tone":e})}function Me({kind:e="info",icon:n,title:t,action:r,dismissible:i=!1,onDismiss:o,dismissLabel:a,role:d,className:s,children:c,...u}){let{messages:g}=ce(),[f,m]=(0,Gn.useState)(!1);if(f)return null;let p=a??g.dismiss,h=Mt(a,g.dismiss),y=r!==void 0||i;return(0,pe.jsxs)("div",{...u,className:Z("dp2-notice",s),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":i?"true":void 0,role:d??(e==="error"?"alert":"status"),children:[n!==void 0?(0,pe.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,pe.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,pe.jsx)("div",{className:"dp2-notice-title",children:t}):null,c!==void 0?(0,pe.jsx)("div",{className:"dp2-notice-content",children:c}):null]}),y?(0,pe.jsxs)("div",{className:"dp2-notice-actions",children:[r,i?(0,pe.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":h,onClick:()=>{o||m(!0),o?.()},children:(0,pe.jsx)("span",{"aria-hidden":"true",children:p})}):null]}):null]})}function vn({label:e,value:n,className:t,...r}){return(0,pe.jsxs)("div",{...r,className:Z("dp2-key-value",t),children:[(0,pe.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,pe.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var qe=require("react/jsx-runtime");function se({as:e="span",size:n="sm",tone:t="default",weight:r,mono:i=!1,truncate:o=!1,wrap:a,htmlFor:d,className:s,...c}){return(0,qe.jsx)(e,{...c,htmlFor:e==="label"?d:void 0,className:Z("dp2-text",s),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":i?"true":void 0,"data-truncate":o?"true":void 0,"data-wrap":a})}function Vn({icon:e,title:n,description:t,action:r,surface:i="card",align:o="center",compact:a=!1,className:d,...s}){return(0,qe.jsxs)("div",{...s,className:Z("dp2-empty-state",d),"data-surface":i,"data-align":o,"data-compact":a?"true":void 0,children:[e!==void 0?(0,qe.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,qe.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,qe.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,qe.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var bn=require("react/jsx-runtime");function ke({gap:e,className:n,style:t,...r}){return(0,bn.jsx)("div",{...r,className:Z("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function ve({gap:e,between:n=!1,wrap:t=!0,align:r,className:i,style:o,...a}){return(0,bn.jsx)("div",{...a,className:Z("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",i),"data-align":r&&r!=="center"?r:void 0,style:{...o,...e?{"--dp2-row-gap":e}:void 0}})}function xn({gap:e,minColumn:n,className:t,style:r,...i}){return(0,bn.jsx)("div",{...i,className:Z("dp2-grid",t),style:{...r,...e?{"--dp2-grid-gap":e}:void 0,...n?{"--dp2-grid-min":n}:void 0}})}function Ot({as:e="section",active:n=!1,className:t,...r}){return(0,bn.jsx)(e,{...r,className:Z("dp2-card",t),"data-active":n?"true":void 0})}var Kn=require("react/jsx-runtime"),me=require("react");function Hn({className:e,children:n,ref:t,...r}){return(0,Kn.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function Vo(e){return e.querySelector('[data-active="true"]')}function Yn(e){let n=(0,me.useRef)(null),t=(0,me.useRef)(null),r=(0,me.useRef)(null),i=(0,me.useRef)(null),o=(0,me.useRef)(!1),a=(0,me.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),d=(0,me.useCallback)(()=>{let u=n.current;if(!u)return;let g=Vo(u);if(!g){i.current=null,o.current=!1,u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated");return}let f=u.getBoundingClientRect(),m=g.getBoundingClientRect();if(f.width<=0||m.width<=0||m.height<=0)return;let p=u.offsetWidth>0?f.width/u.offsetWidth:1,h=Number.isFinite(p)&&p>0?p:1,y=Math.round(((m.left-f.left)/h-u.clientLeft)*100)/100,w=Math.round(((m.top-f.top)/h-u.clientTop)*100)/100,x=Math.round(m.width/h*100)/100,N=Math.round(m.height/h*100)/100,C=i.current;C&&C.x===y&&C.y===w&&C.w===x&&C.h===N||(i.current={x:y,y:w,w:x,h:N},u.style.setProperty("--dp2-highlight-x",`${y}px`),u.style.setProperty("--dp2-highlight-y",`${w}px`),u.style.setProperty("--dp2-highlight-w",`${x}px`),u.style.setProperty("--dp2-highlight-h",`${N}px`),u.setAttribute("data-has-highlight","true"),o.current||(o.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),s=(0,me.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){d();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,d()})},[d]),c=(0,me.useCallback)(()=>{a(),i.current=null,o.current=!1;let u=n.current;u&&(u.removeAttribute("data-has-highlight"),u.removeAttribute("data-pill-animated"),u.style.removeProperty("--dp2-highlight-x"),u.style.removeProperty("--dp2-highlight-y"),u.style.removeProperty("--dp2-highlight-w"),u.style.removeProperty("--dp2-highlight-h"))},[a]);return(0,me.useLayoutEffect)(d,[e,d]),(0,me.useLayoutEffect)(()=>{let u=n.current;if(!u)return c;let g=typeof ResizeObserver=="function"?new ResizeObserver(s):null,f=new Set,m=()=>{if(!g)return;let y=new Set(Array.from(u.children));for(let w of f)y.has(w)||(g.unobserve(w),f.delete(w));for(let w of y)f.has(w)||(g.observe(w),f.add(w))};g?.observe(u),m();let p=typeof MutationObserver=="function"?new MutationObserver(()=>{m(),s()}):null;p?.observe(u,{childList:!0});let h=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{h||s()}),()=>{h=!0,p?.disconnect(),g?.disconnect(),f.clear(),c()}},[s,c]),{ref:n,handle:{reflow:s,release:c}}}function fi(e,n,t){for(let r=1;r<=e.length;r+=1){let i=(n+t*r+e.length)%e.length;if(!e[i]?.disabled)return i}return-1}function Lt(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function Bt({options:e,value:n,onChange:t,ariaLabel:r,disabled:i=!1,className:o}){let{ref:a}=Yn(n),d=(0,me.useRef)([]),s=e.findIndex(g=>g.value===n&&!g.disabled),c=s>=0?s:Lt(e,!1),u=(g,f)=>{if(i)return;let m=-1;if(g.key==="ArrowRight"||g.key==="ArrowDown"?m=fi(e,f,1):g.key==="ArrowLeft"||g.key==="ArrowUp"?m=fi(e,f,-1):g.key==="Home"?m=Lt(e,!1):g.key==="End"&&(m=Lt(e,!0)),m<0)return;g.preventDefault(),d.current[m]?.focus();let p=e[m];p&&!p.disabled&&p.value!==n&&t(p.value)};return(0,Kn.jsx)(Hn,{ref:a,className:o,role:"radiogroup","aria-label":r,"aria-disabled":i||void 0,children:e.map((g,f)=>{let m=g.value===n,p=i||g.disabled;return(0,Kn.jsx)("button",{ref:h=>{d.current[f]=h},type:"button",className:"dp2-segment",role:"radio","aria-checked":m,"data-active":m?"true":void 0,tabIndex:f===c?0:-1,disabled:p,onClick:()=>{!p&&g.value!==n&&t(g.value)},onKeyDown:h=>u(h,f),children:g.label},g.value)})})}var re=require("react/jsx-runtime"),D=Kt(require("react"),1);var Ko=280,Ho=160;function Yo(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function mi(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Qo(e,n){let[t,r]=(0,D.useState)(e),[i,o]=(0,D.useState)(e),a=(0,D.useRef)(void 0);return e&&!t&&r(!0),!e&&i&&o(!1),(0,D.useEffect)(()=>()=>{a.current!==void 0&&clearTimeout(a.current)},[]),(0,D.useEffect)(()=>{if(e){a.current!==void 0&&(clearTimeout(a.current),a.current=void 0);let c=!1;return queueMicrotask(()=>{c||o(!0)}),()=>{c=!0}}if(!t)return;let d=n.current,s=d?Wr(d,"exit"):0;if(s<=0){let c=!1;return queueMicrotask(()=>{c||r(!1)}),()=>{c=!0}}return a.current=setTimeout(()=>{a.current=void 0,r(!1)},s),()=>{a.current!==void 0&&(clearTimeout(a.current),a.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&i}}function Jo(e){return e!==null&&!e.closest("[inert]")}function Wo(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function gi({trigger:e,title:n,children:t,open:r,defaultOpen:i=!1,onOpenChange:o,closeLabel:a,showClose:d=!0,headerAction:s,className:c,side:u="above",align:g="end"}){let f=ce(),m=a??f.messages.close,p=(0,D.useRef)(null),h=(0,D.useRef)(null),y=(0,D.useRef)(null),[w,x]=(0,D.useState)(i),N=r!==void 0,C=N?r:w,[_,P]=(0,D.useState)(null),{present:v,visible:b}=Qo(C,h),k=(0,D.useRef)(C);(0,D.useEffect)(()=>{k.current=C},[C]);let A=`dp2-popover-${(0,D.useId)()}`,te=`${A}-title`,he=typeof n=="string"&&n.trim().length>0,be=(0,D.useRef)(null),Y=(0,D.useCallback)(E=>{E&&!Jo(p.current)||(E&&(y.current=p.current),k.current=E,N||x(E),o?.(E))},[N,o]),xe=(0,D.useCallback)(()=>{let E=p.current,L=h.current;if(!E||!L||typeof window>"u")return;let W=hn(E.ownerDocument),S=oi(E.getBoundingClientRect(),W),H=f.viewport?Et(f.viewport,W):ai(window,W);P(si(S,{width:L.offsetWidth||Ko,height:L.offsetHeight||Ho},H,{side:u,align:g}))},[g,u,f.viewport]);(0,D.useLayoutEffect)(()=>{if(!v)return;xe();let E=h.current,L=p.current,W=typeof ResizeObserver>"u"?null:new ResizeObserver(xe);W&&(E&&W.observe(E),L&&W.observe(L));let S=()=>xe();return window.addEventListener("resize",S),window.addEventListener("scroll",S,!0),()=>{W?.disconnect(),window.removeEventListener("resize",S),window.removeEventListener("scroll",S,!0)}},[xe,v]),(0,D.useEffect)(()=>{if(!(!v||!C))return be.current?.(),be.current=di(A,()=>Y(!1)),()=>{be.current?.(),be.current=null}},[A,C,v,Y]);let ee=(0,D.useCallback)(E=>{E.key==="Escape"&&(E.preventDefault(),Y(!1),mi(y,k))},[Y]);(0,D.useEffect)(()=>{if(!v||!C||!b||typeof document>"u")return;let E=h.current;E&&!E.contains(document.activeElement)&&E.focus({preventScroll:!0})},[C,v,b]),(0,D.useEffect)(()=>{if(!v||!C||typeof document>"u")return;let E=L=>{let W=L.target;!W||p.current?.contains(W)||h.current?.contains(W)||Y(!1)};return document.addEventListener("pointerdown",E,!0),f.portal||document.addEventListener("keydown",ee,!0),()=>{document.removeEventListener("pointerdown",E,!0),f.portal||document.removeEventListener("keydown",ee,!0)}},[ee,C,v,Y,f.portal]);let Re=(0,D.useCallback)(E=>{let L=E.key;if(L!=="ArrowDown"&&L!=="ArrowUp"&&L!=="Home"&&L!=="End")return;let W=h.current;if(!W)return;let S=W.ownerDocument.activeElement;if(S&&(S.tagName==="INPUT"||S.tagName==="TEXTAREA"||S.tagName==="SELECT"))return;let H=Array.from(W.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(fe=>!fe.closest("[inert]")&&!fe.hidden);if(H.length===0)return;E.preventDefault();let j=S?H.indexOf(S):-1,$=0;L==="Home"?$=0:L==="End"?$=H.length-1:L==="ArrowDown"?$=j<0?0:(j+1)%H.length:L==="ArrowUp"&&($=j<0?H.length-1:(j-1+H.length)%H.length),H[$]?.focus()},[]),M=e.props.ref,z=e.props.onClick,G=(0,D.useCallback)(E=>{p.current=E,Yo(M,E)},[M]),ue=D.default.cloneElement(e,{ref:G,"aria-haspopup":"dialog","aria-expanded":C,onClick:E=>{z?.(E),E.defaultPrevented||Y(!C)}}),F=v?(0,re.jsxs)("div",{ref:h,className:c?`dp2-popover ${c}`:"dp2-popover","data-open":b?"true":"false","data-placement":_?.side??u,role:"dialog","aria-label":he?n:void 0,"aria-labelledby":he?void 0:te,style:Wo(_,b),tabIndex:-1,onKeyDown:Re,children:[(0,re.jsxs)("div",{className:"dp2-overlay-head",children:[(0,re.jsx)("strong",{id:te,className:"dp2-overlay-title",title:he?n:void 0,children:n}),s!==void 0||d?(0,re.jsxs)("div",{className:"dp2-overlay-actions",children:[s,d?(0,re.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":m,onClick:()=>{Y(!1),mi(y,k)},children:m}):null]}):null]}),(0,re.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,ie=f.portal,Ae=F?ie?(0,re.jsx)(ie,{onKeyDownCapture:ee,children:(0,re.jsx)(nn,{contents:!0,children:F})}):F:null;return(0,re.jsxs)(re.Fragment,{children:[ue,Ae]})}function hi({icon:e,description:n,className:t,children:r,type:i="button",...o}){return(0,re.jsxs)("button",{...o,type:i,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,re.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,re.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,re.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,re.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function vi({className:e}){return(0,re.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}var wn=require("react/jsx-runtime");function de({title:e,children:n,className:t,...r}){return(0,wn.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,wn.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,wn.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var Se=require("react/jsx-runtime"),bi=require("react");function Xo({title:e,description:n,actions:t,children:r,readOnly:i=!1,variant:o,className:a}){let d=ce(),s=(0,bi.useRef)(null);ei(s,!0);let c=o??(d.embedded?"embedded":"section"),u=e!==void 0||n!==void 0||t!==void 0;return(0,Se.jsxs)("div",{ref:s,className:a?`dp2-settings-page ${a}`:"dp2-settings-page","data-variant":c,"data-embedded":d.embedded?"true":"false","data-readonly":i?"true":void 0,children:[u?(0,Se.jsxs)("header",{className:"dp2-settings-header",children:[(0,Se.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,Se.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,Se.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,Se.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,Se.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:i,children:(0,Se.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function Dt(e){return(0,Se.jsx)(nn,{className:"dp2-settings-root",children:(0,Se.jsx)(Xo,{...e})})}var ge=require("react/jsx-runtime");function O({title:e,description:n,control:t,aside:r,lead:i,children:o,note:a,noteTone:d="muted",busy:s=!1,error:c,onRetry:u,retryLabel:g,sub:f=!1,nested:m=!1,disabled:p=!1,layout:h="inline",controlWidth:y="compact",className:w,...x}){let{messages:N}=ce(),C=t??o,_=c!=null&&c!==!1,P=["dp2-settings-row",w].filter(Boolean).join(" ");return(0,ge.jsxs)("div",{className:P,"data-layout":h,"data-control-width":y,"data-sub":f?"true":void 0,"data-nested":m?"true":void 0,"data-disabled":p?"true":void 0,"data-busy":s?"true":void 0,"data-error":_?"true":void 0,...x,children:[(0,ge.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ge.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ge.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[i!==void 0?(0,ge.jsx)("div",{className:"dp2-settings-row-lead",children:i}):null,(0,ge.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ge.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ge.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,a!==void 0?(0,ge.jsx)("div",{className:"dp2-settings-row-note","data-tone":d,children:a}):null,_?(0,ge.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ge.jsx)("span",{className:"dp2-settings-row-error-text",children:c}),u?(0,ge.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:p||s,onClick:u,children:g??N.retry}):null]}):null]}),C!==void 0?(0,ge.jsx)("div",{className:"dp2-settings-row-control","aria-busy":s?"true":void 0,children:C}):null]})}var Ee=require("react/jsx-runtime"),Ye=require("react");function xi(e){return e.find(n=>!n.disabled)?.id}function zt({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:i="Settings sections",className:o}){let[a,d]=(0,Ye.useState)(()=>{let x=n??t;return x!==void 0&&e.some(N=>N.id===x&&!N.disabled)?x:xi(e)}),s=n??a??xi(e),c=e.findIndex(x=>x.id===s),[u,g]=(0,Ye.useState)(()=>({index:c,direction:"none"})),f=(0,Ye.useId)(),{ref:m}=Yn(s),p=(0,Ye.useRef)([]),h=u.direction;if(c>=0&&c!==u.index){let x=u.index>=0?c>u.index?"forward":"back":"none";h=x,g({index:c,direction:x})}let y=x=>{let N=e.findIndex(C=>C.id===x);N<0||e[N]?.disabled||(N!==c&&g({index:N,direction:c>=0?N>=c?"forward":"back":"none"}),n===void 0&&d(x),r?.(x))},w=(x,N)=>{let C=-1,_=x.key==="ArrowRight"||x.key==="ArrowDown"?1:x.key==="ArrowLeft"||x.key==="ArrowUp"?-1:0;if(_)for(let v=1;v<=e.length;v+=1){let b=(N+_*v+e.length)%e.length;if(!e[b]?.disabled){C=b;break}}else if(x.key==="Home")C=e.findIndex(v=>!v.disabled);else if(x.key==="End"){for(let v=e.length-1;v>=0;v-=1)if(!e[v]?.disabled){C=v;break}}if(C<0)return;x.preventDefault(),p.current[C]?.focus();let P=e[C];P&&y(P.id)};return(0,Ee.jsxs)("div",{className:o?`dp2-settings-tabs ${o}`:"dp2-settings-tabs",children:[(0,Ee.jsx)(Hn,{ref:m,role:"tablist","aria-label":i,className:"dp2-settings-tab-list",children:e.map((x,N)=>{let C=x.id===s;return(0,Ee.jsxs)("button",{ref:_=>{p.current[N]=_},type:"button",role:"tab",id:`${f}-${x.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":C,"aria-controls":`${f}-${x.id}-panel`,"data-active":C?"true":void 0,tabIndex:C?0:-1,disabled:x.disabled,onClick:()=>y(x.id),onKeyDown:_=>w(_,N),children:[x.icon?(0,Ee.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:x.icon}):null,(0,Ee.jsx)("span",{className:"dp2-settings-tab-label",children:x.label}),x.badge!==void 0?(0,Ee.jsx)("span",{className:"dp2-settings-tab-badge",children:x.badge}):null]},x.id)})}),(0,Ee.jsx)("div",{className:"dp2-settings-panels",children:e.map(x=>{let N=x.id===s;return!N&&!x.keepMounted?null:(0,Ee.jsx)("section",{id:`${f}-${x.id}-panel`,"aria-labelledby":`${f}-${x.id}-tab`,className:"dp2-settings-panel","data-active":N?"true":void 0,"data-direction":N&&h!=="none"?h:void 0,role:"tabpanel","aria-hidden":!N,hidden:!N,tabIndex:0,children:x.content},x.id)})})]})}var I=require("react/jsx-runtime"),Ie=require("react");function Zo(e){return e instanceof Set?e:new Set(e)}function ea(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function qt({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:i,onSearchChange:o,searchable:a=!0,searchPlaceholder:d,collapsibleGroups:s=!0,defaultCollapsedGroups:c=[],loading:u=!1,showEnabledFilter:g=!1,enabledOnlyLabel:f,onRefresh:m,refreshing:p=!1,refreshLabel:h,refreshingLabel:y,enableAllLabel:w,disableAllLabel:x,clearLabel:N,emptyState:C,noMatchesState:_,renderActions:P,className:v}){let{messages:b}=ce(),[k,J]=(0,Ie.useState)(""),[A,te]=(0,Ie.useState)(!1),[he,be]=(0,Ie.useState)(()=>new Set(c)),Y=i??k,xe=S=>{i===void 0&&J(S),o?.(S)},ee=(0,Ie.useMemo)(()=>Zo(n),[n]),M=Y.trim().length>0||A,z=e.length===0&&(u||p),G=(0,Ie.useMemo)(()=>e.filter(S=>(!A||ee.has(S.id))&&ea(S,Y)),[A,ee,e,Y]),ue=(0,Ie.useMemo)(()=>{let S=new Map;for(let H of G){let j=H.group?.trim()||"",$=j||"__ungrouped__",fe=S.get($);fe?fe.items.push(H):S.set($,{key:$,label:j||void 0,items:[H]})}return Array.from(S.values())},[G]),F=(0,Ie.useMemo)(()=>e.reduce((S,H)=>S+(ee.has(H.id)?1:0),0),[ee,e]),ie=(0,Ie.useMemo)(()=>G.filter(S=>!S.disabled),[G]),Ae=ie.some(S=>!ee.has(S.id)),E=ie.some(S=>ee.has(S.id)),L=S=>{be(H=>{let j=new Set(H);return j.has(S)?j.delete(S):j.add(S),j})},W=a||m||r||e.length>0;return(0,I.jsxs)("div",{className:v?`dp2-model-list ${v}`:"dp2-model-list",children:[W?(0,I.jsxs)("div",{className:"dp2-model-toolbar",children:[a?(0,I.jsxs)("div",{className:"dp2-model-search",children:[(0,I.jsx)(ze,{type:"search",value:Y,onChange:S=>xe(S.target.value),onKeyDown:S=>{S.key==="Escape"&&Y.length>0&&(S.preventDefault(),xe(""))},placeholder:d??b.searchModels,"aria-label":d??b.searchModels}),Y.length>0?(0,I.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":N??b.clear,onClick:()=>xe(""),children:N??b.clear}):null]}):null,(0,I.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,I.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:M?`${b.matched} ${G.length}/${e.length} \xB7 ${b.enabled} ${F}/${e.length}`:`${b.enabled} ${F}/${e.length}`}),g&&e.length>0?(0,I.jsx)(At,{className:"dp2-model-enabled-filter",active:A,onClick:()=>te(S=>!S),children:f??b.enabledOnly}):null,r&&ie.length>0?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(R,{size:"sm",variant:"subtle",disabled:!Ae,onClick:()=>r(ie.filter(S=>!ee.has(S.id)).map(S=>S.id),!0),children:w??b.enableAll}),(0,I.jsx)(R,{size:"sm",variant:"subtle",disabled:!E,onClick:()=>r(ie.filter(S=>ee.has(S.id)).map(S=>S.id),!1),children:x??b.disableAll})]}):null,m?(0,I.jsx)(R,{size:"sm",variant:"default",loading:p,onClick:m,children:p?y??b.refreshing:h??b.refresh}):null]})]}):null,z?(0,I.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":b.refreshing,children:[0,1,2,3].map(S=>(0,I.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,I.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,I.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,I.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,I.jsx)("span",{className:"dp2-model-skeleton-switch"})]},S))}):e.length===0?(0,I.jsx)("div",{className:"dp2-model-empty",children:C??b.noModels}):G.length===0?(0,I.jsx)("div",{className:"dp2-model-empty",children:_??b.noMatches}):(0,I.jsx)("div",{className:"dp2-model-groups",children:ue.map(S=>{let H=!M&&S.label!==void 0&&s&&he.has(S.key),j=S.items.reduce(($,fe)=>$+(ee.has(fe.id)?1:0),0);return(0,I.jsxs)("section",{className:"dp2-model-group","data-collapsed":H?"true":void 0,children:[S.label!==void 0?s?(0,I.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!H,onClick:()=>L(S.key),children:[(0,I.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:H?"\u25B8":"\u25BE"}),(0,I.jsx)("span",{className:"dp2-model-group-label",children:S.label}),(0,I.jsxs)("span",{className:"dp2-model-group-count",children:[j,"/",S.items.length]})]}):(0,I.jsxs)("div",{className:"dp2-model-group-head",children:[(0,I.jsx)("span",{className:"dp2-model-group-label",children:S.label}),(0,I.jsxs)("span",{className:"dp2-model-group-count",children:[j,"/",S.items.length]})]}):null,H?null:(0,I.jsx)("div",{className:"dp2-model-items",role:"list",children:S.items.map($=>{let fe=ee.has($.id);return(0,I.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":fe?"true":"false","data-disabled":$.disabled?"true":void 0,children:[(0,I.jsxs)("div",{className:"dp2-model-row-info",children:[(0,I.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,I.jsx)("span",{className:"dp2-model-row-name",title:$.name,children:$.name}),$.tags?.map((Fe,Pi)=>{let Xn=typeof Fe=="string"?{label:Fe}:Fe;return(0,I.jsx)(Te,{tone:Xn.tone,children:Xn.label},`${Xn.label}-${Pi}`)})]}),$.description!==void 0?(0,I.jsx)("div",{className:"dp2-model-row-desc",children:$.description}):null,$.meta!==void 0?(0,I.jsx)("div",{className:"dp2-model-row-meta",children:$.meta}):null]}),(0,I.jsxs)("div",{className:"dp2-model-row-trailing",children:[P?(0,I.jsx)("div",{className:"dp2-model-row-actions",children:P($,fe)}):null,(0,I.jsx)(ye,{checked:fe,disabled:$.disabled,"aria-label":$.name,onChange:Fe=>t($.id,Fe)})]})]},$.id)})})]},S.key)})})]})}var K=require("react/jsx-runtime"),wi=require("react");function Qn(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function $t(e){return Math.max(0,Math.min(100,e))}function Jn({label:e,valueText:n,subtitle:t,percent:r,tone:i,stale:o=!1,disabled:a=!1,size:d="md",className:s}){let{messages:c}=ce(),u=r!=null&&Number.isFinite(r),g=u?$t(r):0,f=i??Qn(r,{stale:o,disabled:a}),m=a?c.disabled:o?c.stale:u?void 0:c.unavailable;return(0,K.jsxs)("div",{className:s?`dp2-quota-bar ${s}`:"dp2-quota-bar","data-size":d,"data-tone":f,"data-known":u?"true":"false","data-stale":o?"true":void 0,"data-disabled":a?"true":void 0,children:[e!==void 0||n!==void 0||m!==void 0?(0,K.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,K.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,K.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(u?`${Math.round(g)}%`:m),o&&n!==void 0?(0,K.jsx)(Te,{tone:"warn",className:"dp2-quota-bar-badge",children:c.stale}):null]})]}):null,(0,K.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":u?Math.round(g):void 0,"aria-valuetext":typeof n=="string"?n:m,"aria-label":typeof e=="string"?e:void 0,children:(0,K.jsx)("div",{className:"dp2-quota-fill","data-tone":f,style:{width:u?`${g}%`:"0%"}})}),t!==void 0?(0,K.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function Ut({label:e,title:n,percent:t,miniBars:r,tone:i,stale:o=!1,unavailable:a=!1,disabled:d=!1,compact:s=!1,open:c,defaultOpen:u=!1,onOpenChange:g,onRefresh:f,refreshing:m=!1,refreshLabel:p,refreshPlacement:h="footer",onOpenSettings:y,settingsLabel:w,showClose:x=!0,headerAction:N,closeLabel:C,side:_="above",align:P="end",ariaLabel:v,className:b,popoverClassName:k,children:J}){let A=ce(),{messages:te}=A,[he,be]=(0,wi.useState)(u),Y=c!==void 0,xe=Y?c:he,ee=j=>{Y||be(j),g?.(j)},Re=!a&&t!==null&&t!==void 0&&Number.isFinite(t)?$t(t):void 0,M=i??Qn(Re??null,{stale:o,disabled:d}),z=r!==void 0?r.slice(0,5):Re!==void 0?[{percent:Re,tone:M}]:[],G=s===!0||s==="auto"&&A.isMobile&&z.length>0,ue=G&&z.length>0,F=typeof e=="string"?e:typeof n=="string"?n:void 0,ie=v??(ue?F:void 0),Ae=(0,K.jsxs)("button",{type:"button",className:b?`dp2-quota-pill ${b}`:"dp2-quota-pill","data-tone":M,"data-stale":o?"true":void 0,"data-unavailable":a?"true":void 0,"data-compact":G?"true":void 0,disabled:d,"aria-label":ie,title:G?F:void 0,children:[(0,K.jsx)(Pt,{tone:M}),ue?null:(0,K.jsx)("span",{className:"dp2-quota-pill-label",children:e}),z.length>0?(0,K.jsx)("span",{className:"dp2-quota-pill-bars","data-count":z.length,"data-sparse":z.length<=2?"true":void 0,"aria-hidden":"true",children:z.map((j,$)=>{let fe=j.percent!==null&&j.percent!==void 0&&Number.isFinite(j.percent)?$t(j.percent):null,Fe=j.tone??Qn(fe,{disabled:j.disabled});return(0,K.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":Fe,"data-disabled":j.disabled?"true":void 0,children:(0,K.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:fe===null?"0%":`${fe}%`}})},`${j.label??"bar"}-${$}`)})}):null,o&&!G?(0,K.jsx)("span",{className:"dp2-quota-pill-flag",children:te.stale}):null]}),E=f?(0,K.jsx)(R,{size:"sm",variant:h==="header"&&x?"ghost":"subtle",loading:m,onClick:f,children:m?te.refreshing:p??te.refresh}):null,L=y?(0,K.jsx)(R,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{ee(!1),y()},children:w??te.settings}):null,W=h==="footer"&&E!==null,S=W||L!==null,H=h==="header"&&E?N!==void 0?(0,K.jsxs)(K.Fragment,{children:[N,E]}):E:N;return(0,K.jsx)(nn,{contents:!0,children:(0,K.jsx)(gi,{trigger:Ae,title:n,open:xe,onOpenChange:ee,closeLabel:C,showClose:x,headerAction:H,side:_,align:P,className:k?`dp2-quota-popover ${k}`:"dp2-quota-popover",children:(0,K.jsxs)("div",{className:"dp2-quota-popover-body",children:[J,S?(0,K.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":L&&W?"true":void 0,children:[L,W?E:null]}):null]})})})}function yi(e,n={}){let t=n.prefix??[],r=[];for(let[i,o]of Object.entries(e)){let a=[...t,i];o===void 0?r.push({op:"unset",path:a}):r.push({op:"set",path:a,value:o})}return r}async function Ft(e,n,t){if(!e||!e.state.writable)return!1;let r=yi(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var $e=require("react/jsx-runtime"),ki=require("react");var Si="settings.section",Ti="settings.section.icon",Ci="plugins.bundle.config";var Ni="plugins.row.config";var Ei="conversation.input.right";function Ii(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let i=[],o=()=>{for(let a of i.splice(0).toReversed())a()};try{n((a,d)=>{let s=a.name;i.push(r.inject(s,()=>r.register(a,d)))})}catch(a){throw o(),a}return o});return()=>t.dispose()}function na(e){return typeof e=="function"?e():e}function ta(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let i of t)if(!Object.is(e[i],n[i]))return!1;return!0}function Wn(e,n,t){function r(i){let o=i.useDocumentPortal(),a=i.useDocumentViewport(),d=i.useTheme(p=>p.active.colorScheme),s=i.useMobile(),c=na(n.messages),[u,g]=(0,ki.useState)(c),f=u;ta(u,c)||(f=c,g(c));let m=!t&&"close"in i&&typeof i.close=="function"?i.close:void 0;return(0,$e.jsx)(pi,{portal:o,viewport:a,theme:n.theme??d,locale:n.uiLocale,isMobile:s,embedded:t,close:m,messages:f,children:(0,$e.jsx)(e,{...i})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function ra(e,n,t,r,i){let{id:o,order:a,label:d,priority:s,locale:c,inject:u}=t,g=Wn(r,t,i);return Ii(e,f=>f({name:n,id:o,order:a,label:d,priority:s,locale:c,inject:u},g))}function jt(e,n,t){let{id:r,order:i,label:o,priority:a,locale:d,inject:s,icon:c}=n,u={priority:a,locale:d,inject:s},g=Wn(p=>(0,$e.jsx)(t,{...p}),n,!1),f=Wn(t,n,!0),m=n.rowKey&&n.summary?Wn(n.summary,n,!0):void 0;return Ii(e,p=>{p({name:Si,id:r,order:i,label:o,...u},g),c&&p({name:Ti,id:r,priority:a},h=>(0,$e.jsx)(c,{...h})),n.bundleKey&&p({name:Ci,key:n.bundleKey,...u},h=>h.view==="page"?(0,$e.jsx)(f,{...h,view:"page"}):null),n.rowKey&&p({name:Ni,key:n.rowKey,...u},h=>h.view==="page"?(0,$e.jsx)(f,{...h,view:"page"}):m?(0,$e.jsx)(m,{...h,view:"summary"}):null)})}function Gt(e,n,t){return ra(e,Ei,n,t,!1)}var l=require("react/jsx-runtime"),Qe="dsh-raccoon",ia="/plugins/dsh-raccoon",Ue={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"round-robin",autoKeepAlive:!0,keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0},generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,effortMap:{}},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[]},debug:{logRequests:!1,logStreamErrors:!0}};function Mi(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function X(e,{method:n="GET",body:t}={}){let r=await fetch(Mi(`${ia}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),i=await r.text(),o=null;try{o=i===""?null:JSON.parse(i)}catch{o={error:"bad-json",message:i.slice(0,200)}}if(!r.ok)throw new Error(o?.message??o?.error??`HTTP ${r.status}`);return o}function ae(e){return e?e instanceof Error?e.message:String(e):""}function rn(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":Math.abs(e)>=1e4?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function on(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`}function oa(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E`}function Ri(e){return e.disabled?{tone:"idle",label:"\u5DF2\u505C\u7528"}:e.lastError?{tone:"error",label:"\u5F02\u5E38"}:e.expiresInSec<=0?{tone:"warn",label:"\u9700\u91CD\u65B0\u767B\u5F55"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528"}:{tone:"warn",label:"\u65E0\u6CD5\u81EA\u52A8\u7EED\u671F"}}function Ai({auto:e=!0}={}){let[n,t]=(0,T.useState)(null),[r,i]=(0,T.useState)(""),[o,a]=(0,T.useState)(e),d=(0,T.useRef)(!1),s=(0,T.useCallback)(async({force:c=!1}={})=>{if(d.current)return null;d.current=!0,a(!0);try{let u=c?await X("/refresh",{method:"POST"}):await X(`/state${c?"?quota=1":""}`);return t(u),i(""),u}catch(u){return i(ae(u)),null}finally{d.current=!1,a(!1)}},[]);return(0,T.useEffect)(()=>{if(!e)return;s();let c=setInterval(()=>{s()},5*6e4);return c.unref?.(),()=>clearInterval(c)},[e,s]),{state:n,error:r,loading:o,reload:s}}function aa({onLoggedIn:e}){let[n,t]=(0,T.useState)(null),[r,i]=(0,T.useState)(""),[o,a]=(0,T.useState)(""),[d,s]=(0,T.useState)(!1),c=(0,T.useRef)(null),u=()=>{c.current!==null&&(clearInterval(c.current),c.current=null)};(0,T.useEffect)(()=>u,[]);let g=(0,T.useCallback)(async m=>{try{let p=await _i.default.toDataURL(m,{margin:1,width:220,errorCorrectionLevel:"M"});i(p)}catch(p){a(`\u751F\u6210\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${ae(p)}`)}},[]),f=(0,T.useCallback)(async()=>{s(!0),a("");try{let m=await X("/login/qr/start",{method:"POST"});t(m),await g(m.content),a("\u7528\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\u767B\u5F55"),u(),c.current=setInterval(async()=>{try{let p=await X(`/login/qr/poll?sessionId=${encodeURIComponent(m.sessionId)}`);p.status==="success"?(u(),a("\u767B\u5F55\u6210\u529F"),t(null),await e?.()):p.status==="expired"||p.status==="error"||p.status==="unknown"?(u(),a(`\u626B\u7801\u5931\u8D25\uFF1A${p.message||p.status}`),t(null)):p.message&&a(p.message)}catch(p){u(),a(`\u626B\u7801\u5931\u8D25\uFF1A${ae(p)}`)}},m.pollIntervalMs??2e3),c.current.unref?.()}catch(m){a(`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25\uFF1A${ae(m)}`)}finally{s(!1)}},[e,g]);return(0,l.jsxs)(de,{title:"\u5FAE\u4FE1\u626B\u7801\u767B\u5F55",children:[(0,l.jsx)(O,{title:"\u626B\u7801\u767B\u5F55",sub:!0,description:"\u5411\u5B98\u65B9\u8981\u4E00\u5F20\u670D\u52A1\u7AEF\u7B7E\u53D1\u7684\u4E8C\u7EF4\u7801\uFF0C\u7528\u5FAE\u4FE1\u626B\u5E76\u5728\u5C0F\u7A0B\u5E8F\u91CC\u786E\u8BA4\uFF1B\u5927\u6982\u7387\u62FF\u4E0D\u5230 refresh token\uFF0C\u8FC7\u671F\u9700\u91CD\u626B\u3002",control:(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:d,onClick:()=>{f()},children:n?"\u6362\u4E2A\u4E8C\u7EF4\u7801":"\u83B7\u53D6\u4E8C\u7EF4\u7801"})}),n?(0,l.jsx)(O,{title:"\u4E8C\u7EF4\u7801",layout:"block",sub:!0,description:`${Math.max(0,Math.round((n.expiresAt-Date.now())/1e3))} \u79D2\u5185\u6709\u6548`,control:r===""?(0,l.jsx)(se,{size:"sm",tone:"muted",children:"\u6B63\u5728\u751F\u6210\u2026"}):(0,l.jsx)("img",{src:r,width:220,height:220,alt:"\u5FAE\u4FE1\u626B\u7801"})}):null,o!==""?(0,l.jsx)(Me,{kind:o.includes("\u6210\u529F")?"ok":o.includes("\u5931\u8D25")?"error":"info",title:o}):null]})}function sa({state:e,onLoggedIn:n}){let[t,r]=(0,T.useState)(null),[i,o]=(0,T.useState)(""),[a,d]=(0,T.useState)(!1),[s,c]=(0,T.useState)(""),[u,g]=(0,T.useState)(""),f=(0,T.useRef)(null),m=()=>{f.current!==null&&(clearInterval(f.current),f.current=null)};(0,T.useEffect)(()=>m,[]);let p=(0,T.useCallback)(async()=>{d(!0),o(""),g("");try{let w=await X("/login/start",{method:"POST"});r(w),o("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u2026"),m(),f.current=setInterval(async()=>{try{let x=await X(`/login/poll?sessionId=${encodeURIComponent(w.sessionId)}`);x.status==="success"?(m(),o("\u767B\u5F55\u6210\u529F"),r(null),await n?.()):(x.status==="error"||x.status==="expired"||x.status==="unknown")&&(m(),o(`\u767B\u5F55\u5931\u8D25\uFF1A${x.message||x.status}`),r(null))}catch(x){m(),o(`\u767B\u5F55\u5931\u8D25\uFF1A${ae(x)}`)}},2e3),f.current.unref?.()}catch(w){o(`\u53D1\u8D77\u767B\u5F55\u5931\u8D25\uFF1A${ae(w)}`)}finally{d(!1)}},[n]),h=(0,T.useCallback)(async()=>{g(""),d(!0);try{await X("/login/code",{method:"POST",body:{code:s}}),o("\u767B\u5F55\u6210\u529F"),c(""),await n?.()}catch(w){g(ae(w))}finally{d(!1)}},[s,n]),y=(0,T.useCallback)(async()=>{t!==null&&await X("/login/cancel",{method:"POST",body:{sessionId:t.sessionId}}).catch(()=>null),m(),r(null),o("\u5DF2\u53D6\u6D88")},[t]);return(0,l.jsxs)(de,{title:"\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7",children:[(0,l.jsx)(O,{title:"\u6D4F\u89C8\u5668\u6388\u6743\u767B\u5F55",sub:!0,description:"\u70B9\u5F00\u59CB\u767B\u5F55\u540E\u4F1A\u6253\u5F00\u5B98\u65B9\u6388\u6743\u9875\uFF1B\u767B\u5F55\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u4F1A\u8DF3\u56DE\u672C\u673A\u7AEF\u53E3\uFF0C\u63D2\u4EF6\u81EA\u52A8\u4FDD\u5B58\u8D26\u53F7\u3002",control:(0,l.jsx)(R,{size:"sm",variant:"primary",loading:a,onClick:()=>{p()},children:e?.hasAccounts?"\u6DFB\u52A0\u53E6\u4E00\u4E2A\u8D26\u53F7":"\u5F00\u59CB\u767B\u5F55"})}),t!==null?(0,l.jsx)(O,{title:"\u6388\u6743\u5730\u5740",sub:!0,layout:"block",description:`\u56DE\u8C03\uFF1A${t.redirect}\uFF08\u672C\u673A\u7AEF\u53E3 ${t.port}\uFF0C${Math.round((t.expiresAt-Date.now())/6e4)} \u5206\u949F\u5185\u6709\u6548\uFF09`,control:(0,l.jsxs)(ke,{gap:"0.4rem",children:[(0,l.jsx)(se,{mono:!0,size:"sm",wrap:"anywhere",children:t.authorizeUrl}),(0,l.jsxs)(ve,{gap:"0.4rem",wrap:!0,children:[(0,l.jsx)(R,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(t.authorizeUrl,"_blank","noopener"),children:"\u6253\u5F00\u6388\u6743\u9875"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",onClick:()=>{navigator.clipboard?.writeText(t.authorizeUrl).catch(()=>null)},children:"\u590D\u5236\u94FE\u63A5"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",onClick:()=>{y()},children:"\u53D6\u6D88"})]})]})}):null,i!==""?(0,l.jsx)(Me,{kind:i.includes("\u6210\u529F")?"ok":i.includes("\u5931\u8D25")?"error":"info",title:i}):null,(0,l.jsx)(O,{title:"\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801",sub:!0,layout:"block",description:"DSH \u8DD1\u5728\u670D\u52A1\u5668\u3001\u6D4F\u89C8\u5668\u5728\u53E6\u4E00\u53F0\u673A\u5668\u65F6\u7528\u8FD9\u6761\uFF1A\u6388\u6743\u540E\u4ECE\u8DF3\u8F6C\u5730\u5740\u91CC\u590D\u5236 code\uFF08\u6216\u6574\u6BB5 URL\uFF09\u8D34\u8FDB\u6765\u3002",control:(0,l.jsxs)(ke,{gap:"0.4rem",children:[(0,l.jsx)(Fn,{rows:2,value:s,spellCheck:!1,placeholder:"\u7C98\u8D34 code \u6216\u5B8C\u6574\u56DE\u8C03\u5730\u5740",onChange:w=>c(w.target.value)}),(0,l.jsx)(ve,{gap:"0.4rem",children:(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:a,disabled:s.trim()==="",onClick:()=>{h()},children:"\u63D0\u4EA4\u6388\u6743\u7801"})}),u!==""?(0,l.jsx)(se,{size:"sm",tone:"error",children:u}):null]})})]})}function da({account:e,busy:n,onAction:t,state:r}){let i=Ri(e),o=e.quota?.balance,a=e.quota?.packages??[];return(0,l.jsx)(Ot,{as:"section",children:(0,l.jsxs)(ke,{gap:"0.55rem",children:[(0,l.jsxs)(ve,{between:!0,wrap:!0,align:"center",children:[(0,l.jsxs)(ve,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,l.jsx)(se,{weight:"semibold",truncate:!0,children:e.name||e.uid||e.id}),(0,l.jsx)(Te,{tone:i.tone,children:i.label}),e.orgCode?(0,l.jsxs)(Te,{children:["\u4F01\u4E1A ",e.orgCode]}):null,r?.pool?.selectedId===e.id?(0,l.jsx)(Te,{tone:"brand",children:"\u5F53\u524D\u9009\u7528"}):null,e.iam?(0,l.jsx)(Te,{tone:"warn",children:"IAM"}):null]}),(0,l.jsx)(se,{size:"xs",mono:!0,truncate:!0,children:e.uid||e.id})]}),(0,l.jsx)(Jn,{label:"\u53EF\u7528\u79EF\u5206",valueText:o==null?"\u672A\u67E5\u8BE2":rn(o),percent:null,tone:typeof o=="number"&&o<=100?"warn":"ok",subtitle:`\u5355\u4F4D points \xB7 \u4EE4\u724C${oa(e.expiresInSec)}\u5230\u671F${e.lastError?` \xB7 ${e.lastError}`:""}`}),a.length>0?(0,l.jsx)(xn,{gap:"0.4rem",minColumn:"7rem",children:a.map(d=>(0,l.jsx)(vn,{label:d.name,value:rn(d.total)},d.name))}):null,(0,l.jsxs)(ve,{gap:"0.5rem",wrap:!0,align:"center",children:[(0,l.jsx)(ye,{checked:e.inPool!==!1,onChange:d=>t(e,d?"in-pool":"out-pool"),"aria-label":"\u53C2\u4E0E\u8D26\u53F7\u6C60"}),(0,l.jsx)(se,{size:"sm",tone:"muted",children:"\u53C2\u4E0E\u8D26\u53F7\u6C60"}),e.source?(0,l.jsx)(Te,{tone:"default",children:e.source}):null]}),e.lastProbe?(0,l.jsxs)(se,{size:"xs",tone:e.lastProbe.outcome==="ok"?"muted":"warn",children:["\u6D4B\u8BD5\uFF1A",e.lastProbe.outcome==="ok"?`\u53EF\u7528\uFF08${e.lastProbe.latencyMs??0}ms\uFF09`:`${e.lastProbe.outcome} \xB7 ${e.lastProbe.message}`]}):null,(0,l.jsxs)(se,{size:"xs",tone:e.lastAliveOk?"muted":"warn",children:["\u4FDD\u6D3B\uFF1A",e.lastAliveAt?`${on(e.lastAliveAt*1e3)}${e.lastAliveOk?"\uFF08\u6210\u529F\uFF09":`\uFF08\u5931\u8D25\uFF1A${e.lastAliveMessage||"\u672A\u77E5"}\uFF09`}`:"\u5C1A\u672A\u4FDD\u6D3B"]}),(0,l.jsxs)(ve,{gap:"0.4rem",wrap:!0,children:[(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="test",onClick:()=>t(e,"test"),children:"\u6D4B\u8BD5"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="select",onClick:()=>t(e,"select"),children:"\u8BBE\u4E3A\u5F53\u524D\u9009\u7528"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="quota",onClick:()=>t(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",disabled:r?.keepAlive?.autoKeepAlive===!1,loading:n==="keepalive",onClick:()=>t(e,"keepalive"),children:"\u7ACB\u5373\u4FDD\u6D3B"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="checkin",onClick:()=>t(e,"checkin"),children:"\u7B7E\u5230\u72B6\u6001"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="bills",onClick:()=>t(e,"bills"),children:"\u8D26\u5355"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",disabled:r?.keepAlive?.autoKeepAlive===!1,loading:n==="refresh",onClick:()=>t(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",disabled:r?.keepAlive?.autoKeepAlive===!1,loading:n==="heartbeat",onClick:()=>t(e,"heartbeat"),children:"\u8BBE\u5907\u5FC3\u8DF3"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="models",onClick:()=>t(e,"models"),children:"\u5237\u65B0\u6A21\u578B"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="mobile-grant",onClick:()=>t(e,"mobile-grant"),children:"\u9886\u79FB\u52A8\u7AEF\u5956\u52B1"}),(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:n==="toggle",onClick:()=>t(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528":"\u505C\u7528"}),(0,l.jsx)(Rt,{size:"sm",variant:"danger",label:"\u5220\u9664",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:n==="remove",onConfirm:()=>t(e,"remove")})]})]})})}function la({settings:e,state:n,error:t,loading:r,reload:i,busyAction:o,onAction:a,notice:d,onLoggedIn:s,onPool:c,onKeepAlive:u,onBatchCheckin:g,onAdoptDesktop:f,onExport:m,onImport:p}){let h=n?.accounts??[],y=n?.totals??{points:0,accounts:0,usable:0},w=e.value.accounts?.autoKeepAlive!==!1,[x,N]=(0,T.useState)(!1),[C,_]=(0,T.useState)(""),[P,v]=(0,T.useState)("");return(0,l.jsxs)(ke,{gap:"0.9rem",children:[(0,l.jsxs)(de,{title:"\u8D26\u53F7\u6C60",children:[(0,l.jsx)(O,{title:"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7",sub:!0,description:"\u5173\u6389\u5C31\u6C38\u8FDC\u7528\u300C\u5F53\u524D\u9009\u7528\u300D\u90A3\u4E2A\u8D26\u53F7\uFF1B\u5F00\u7740\u53EA\u5728\u52FE\u9009\u4E86\u300C\u53C2\u4E0E\u8D26\u53F7\u6C60\u300D\u7684\u8D26\u53F7\u91CC\u6309 \u53EF\u7528 \u2192 \u5FEB\u8FC7\u671F\u5148\u82B1 \u2192 \u79EF\u5206\u9AD8 \u2192 \u51ED\u636E\u65B0 \u6311\u3002",control:(0,l.jsx)(ye,{checked:n?.pool?.poolEnabled!==!1,onChange:b=>c({enabled:b}),"aria-label":"\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u9009\u53F7"})}),(0,l.jsx)(O,{title:"\u4EE4\u724C\u4FDD\u6D3B",sub:!0,description:w?n?.keepAlive===void 0?"\u5C1A\u672A\u8FD0\u884C":`${n.keepAlive.enabled?`\u6BCF ${n.keepAlive.intervalMinutes} \u5206\u949F`:"\u5468\u671F\u4FDD\u6D3B\u5DF2\u6682\u505C\uFF08\u95F4\u9694\u4E3A 0\uFF09"} \xB7 \u4E0A\u6B21 ${on((n.keepAlive.lastRunAt??0)*1e3)} \xB7 \u6210\u529F ${n.keepAlive.lastOk} / \u5931\u8D25 ${n.keepAlive.lastFailed}`:"\u5DF2\u5173\u95ED\uFF1A\u672C\u673A\u4E0D\u505A\u4EFB\u4F55\u81EA\u52A8\u4FDD\u6D3B\uFF0C\u9047\u5230 401/\u4EE4\u724C\u8FC7\u671F\u4E5F\u7EDD\u4E0D\u5237\u65B0\u51ED\u8BC1\uFF08\u9002\u5408\u53EA\u4F7F\u7528\u3001\u7531\u53E6\u4E00\u53F0\u7535\u8111\u4FDD\u6D3B\u7684\u573A\u666F\uFF09\u3002",note:n?.keepAlive?.lastFailed>0?"\u6709\u8D26\u53F7\u4FDD\u6D3B\u5931\u8D25\uFF0C\u89C1\u8D26\u53F7\u5361\u7247\u4E0A\u7684\u539F\u56E0\u6216\u65E5\u5FD7":void 0,noteTone:"warn",control:(0,l.jsxs)(ve,{gap:"0.5rem",align:"center",children:[(0,l.jsx)(ye,{checked:w,"aria-label":"\u81EA\u52A8\u4FDD\u6D3B",onChange:async b=>{await e.setField("accounts",{...e.value.accounts??Ue.accounts,autoKeepAlive:b}),await i()}}),(0,l.jsx)(R,{size:"sm",variant:"subtle",disabled:!w,loading:o==="__keepalive",onClick:()=>u(),children:"\u7ACB\u5373\u4FDD\u6D3B"})]})}),(0,l.jsx)(O,{title:"\u6C60\u5185\u8D26\u53F7",sub:!0,description:`${h.filter(b=>b.inPool!==!1&&b.usable!==!1).length} \u4E2A\u53EF\u8DEF\u7531 / \u5171 ${h.length} \u4E2A`,control:(0,l.jsxs)(ve,{gap:"0.4rem",wrap:!0,children:[(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:o==="__adopt",onClick:()=>f(),children:"\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165"}),(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:o==="__export",onClick:()=>m(),children:"\u5BFC\u51FA"}),(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:o==="__checkin",onClick:()=>g(),children:"\u6279\u91CF\u7B7E\u5230"}),(0,l.jsx)(R,{size:"sm",variant:"subtle",onClick:()=>N(b=>!b),children:x?"\u6536\u8D77\u5BFC\u5165":"\u5BFC\u5165\u8D26\u53F7"})]})}),x?(0,l.jsx)(O,{title:"\u7C98\u8D34\u8D26\u53F7 JSON",sub:!0,layout:"block",description:"\u652F\u6301\u672C\u63D2\u4EF6\u5BFC\u51FA\u3001workbuddy2api \u7684 platform-accounts\uFF08\u542B IAM \u4EE4\u724C\uFF09\uFF0C\u6216\u5355\u4E2A { access_token }\u3002",control:(0,l.jsxs)(ke,{gap:"0.4rem",children:[(0,l.jsx)(Fn,{rows:5,value:C,spellCheck:!1,placeholder:'[{"credential":{"access_token":"..."}}]',onChange:b=>_(b.target.value)}),(0,l.jsxs)(ve,{gap:"0.4rem",children:[(0,l.jsx)(R,{size:"sm",variant:"primary",loading:o==="__import",disabled:C.trim()==="",onClick:()=>p(),children:"\u5BFC\u5165"}),P!==""?(0,l.jsx)(se,{size:"sm",tone:"muted",children:P}):null]})]})}):null]}),(0,l.jsx)(de,{title:"\u8D26\u53F7\u6C60\u603B\u89C8",children:(0,l.jsx)(O,{title:"\u53EF\u7528\u79EF\u5206\u5408\u8BA1",sub:!0,description:`${rn(y.points)} \u5206 \xB7 ${y.usable}/${y.accounts} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${on(n?.lastSyncAt)}${y.expiringSoon?` \xB7 ${y.expiringSoon} \u4E2A\u8D26\u53F7 24 \u5C0F\u65F6\u5185\u5230\u671F`:""}`,control:(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:r,onClick:()=>{i({force:!0})},children:"\u91CD\u65B0\u540C\u6B65"})})}),t!==""?(0,l.jsx)(Me,{kind:"error",title:`\u8BFB\u53D6\u8D26\u53F7\u5931\u8D25\uFF1A${t}`}):null,d?(0,l.jsx)(Me,{kind:d.kind,title:d.text,dismissible:!0}):null,n?.catalogError?(0,l.jsx)(Me,{kind:"warn",title:`\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25\uFF1A${n.catalogError}`}):null,h.length===0&&!r?(0,l.jsx)(Vn,{title:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u70B9\u4E0A\u9762\u7684\u300C\u5F00\u59CB\u767B\u5F55\u300D\uFF0C\u7528\u5FAE\u4FE1\u6216\u624B\u673A\u53F7\u5728\u5B98\u65B9\u6388\u6743\u9875\u767B\u5F55\u4E00\u6B21\uFF0C\u63D2\u4EF6\u4F1A\u81EA\u52A8\u4FDD\u5B58\u8D26\u53F7\u5E76\u9886\u684C\u9762\u7AEF\u767B\u5F55\u79EF\u5206\u3002"}):null,h.length>0?(0,l.jsx)(xn,{gap:"0.75rem",minColumn:"22rem",children:h.map(b=>(0,l.jsx)(da,{account:b,busy:o,onAction:a,state:n},b.id))}):null]})}function ua({settings:e,state:n,reload:t,loading:r}){let[i,o]=(0,T.useState)(""),a=n?.models??[],d=e.value.catalog?.disabledModels??[],s=m=>d.includes(m.id),c=a.filter(m=>!s(m)).map(m=>m.id),u=(0,T.useMemo)(()=>new Map(a.map(m=>[m.id,m])),[a]),g=(0,T.useMemo)(()=>a.map(m=>{let p=[];return m.supportsImages&&p.push({label:"\u56FE\u7247",tone:"ok"}),(m.efforts??[]).length>0&&p.push({label:"\u601D\u8003",tone:"brand"}),m.supportsToolCall&&p.push({label:"\u5DE5\u5177",tone:"default"}),m.visible===!1&&p.push({label:"\u5185\u90E8",tone:"warn"}),m.promotionNote?p.push({label:m.promotionNote,tone:"ok"}):m.billingStatus==="limited_free"&&p.push({label:"\u9650\u514D",tone:"ok"}),typeof m.multiplier=="number"&&p.push({label:`x${m.multiplier}`,tone:"default"}),{id:m.id,name:m.name||m.id,group:"\u5C0F\u6D63\u718A",description:m.description||void 0,tags:p,meta:`${Math.round((m.contextWindow??0)/1e3)}k${(m.efforts??[]).length?` \xB7 ${m.efforts.join("/")}`:""}${typeof m.effectiveMultiplier=="number"&&m.effectiveMultiplier===0?" \xB7 \u5F53\u524D\u514D\u8D39":""}`}}),[a]),f=(m,p)=>{let h=new Set(d);p?h.delete(m):h.add(m),e.setField("catalog",{...e.value.catalog??Ue.catalog,disabledModels:[...h]})};return(0,l.jsxs)(ke,{gap:"0.6rem",children:[(0,l.jsxs)(de,{title:"\u76EE\u5F55",children:[(0,l.jsx)(O,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:"\u8BFB\u5B98\u65B9 model_catalog\uFF08categories[type=chat]\uFF09\uFF1B\u300C\u505C\u7528\u300D\u53EA\u5F71\u54CD DSH \u9009\u62E9\u5668\uFF0C\u4E0D\u6539\u53D8\u4E0A\u6E38\u3002",note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,l.jsx)(O,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u76EE\u5F55\uFF08tags \u542B vision \u7684\u6A21\u578B\u624D\u53D1\u56FE\uFF09\uFF1B\u5173\u95ED\u540E DSH \u4F1A\u81EA\u5DF1\u628A\u56FE\u8F6C\u6210\u5360\u4F4D\u6587\u672C\u3002",busy:e.isPending("images"),control:(0,l.jsx)(Bt,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:m=>{e.update({images:{...e.value.images??Ue.images,mode:m}})}})}),(0,l.jsx)(O,{title:"\u5217\u51FA\u5185\u90E8\u6A21\u578B",sub:!0,description:"\u4E0A\u6E38 visible:false \u7684\u9ED8\u8BA4 / \u5185\u90E8\u6A21\u578B\uFF08\u5982 raccoon-xxxx\uFF09\u4E5F\u663E\u793A\u51FA\u6765\u3002",control:(0,l.jsx)(ye,{checked:e.value.catalog?.includeHidden!==!1,onChange:m=>{e.setField("catalog",{...e.value.catalog??Ue.catalog,includeHidden:m})}})})]}),(0,l.jsx)(qt,{models:g,enabledIds:c,onToggle:f,onBatchToggle:(m,p)=>{let h=new Set(d);for(let y of m)p?h.delete(y):u.has(y)&&h.add(y);e.setField("catalog",{...e.value.catalog??Ue.catalog,disabledModels:[...h]})},search:i,onSearchChange:o,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u2026",collapsibleGroups:!0,showEnabledFilter:!0,loading:r&&a.length===0,refreshing:r,emptyState:(0,l.jsx)(Vn,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u5148\u767B\u5F55\u8D26\u53F7\uFF0C\u518D\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"})})]})}function le({title:e,description:n,value:t,onCommit:r,min:i,max:o,step:a,busy:d}){let[s,c]=(0,T.useState)(String(t??""));return(0,T.useEffect)(()=>{c(String(t??""))},[t]),(0,l.jsx)(O,{title:e,sub:!0,description:n,busy:d,controlWidth:"compact",control:(0,l.jsx)(ze,{type:"number",value:s,min:i,max:o,step:a,onChange:u=>c(u.target.value),onBlur:()=>{let u=Number(s);if(!Number.isFinite(u)||u<(i??-1/0)||u>(o??1/0)){c(String(t??""));return}r(Math.round(u))},onKeyDown:u=>{u.key==="Enter"&&u.currentTarget.blur()}})})}function Ce(e,n){return{...Ue[n]??{},...e.value[n]??{}}}function ca({settings:e}){let n=zn({value:e.value.baseUrl??Ue.baseUrl,trim:!0,onCommit:p=>{e.setField("baseUrl",p)}}),t=zn({value:e.value.proxy?.url??"",trim:!0,onCommit:p=>{e.update({proxy:{url:p}})}}),r=Ce(e,"generation"),i=Ce(e,"images"),o=Ce(e,"reasoning"),a=Ce(e,"retry"),d=Ce(e,"pacing"),s=Ce(e,"timeouts"),c=Ce(e,"catalog"),u=Ce(e,"panel"),g=Ce(e,"debug"),f=Ce(e,"accounts"),m=Ce(e,"login");return(0,l.jsxs)(ke,{gap:"0.9rem",children:[(0,l.jsxs)(de,{title:"\u8D26\u53F7\u4E0E\u767B\u5F55",children:[(0,l.jsx)(O,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",sub:!0,description:"\u591A\u4E2A\u8D26\u53F7\u65F6\u6309\u54EA\u79CD\u987A\u5E8F\u6311\u53F7\u53D1\u8BF7\u6C42\u3002",control:(0,l.jsxs)(jn,{value:f.autoSelect??"round-robin",onChange:p=>{e.setField("accounts",{...f,autoSelect:p.target.value})},children:[(0,l.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,l.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,l.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,l.jsx)(le,{title:"\u4EE4\u724C\u5230\u671F\u524D\u5237\u65B0\uFF08\u5206\u949F\uFF09",description:"0 = \u53EA\u5728\u6536\u5230 401 \u65F6\u5237\u65B0\uFF1B\u300C\u81EA\u52A8\u4FDD\u6D3B\u300D\u5173\u95ED\u65F6\u5B8C\u5168\u4E0D\u5237\u65B0",value:f.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:p=>{e.setField("accounts",{...f,refreshBeforeExpiryMinutes:p})}}),(0,l.jsx)(le,{title:"\u4FDD\u6D3B\u95F4\u9694\uFF08\u5206\u949F\uFF09",description:"\u5237\u4EE4\u724C + \u8BBE\u5907\u5FC3\u8DF3\uFF1B0 = \u5173\u95ED\u5468\u671F\u4EFB\u52A1\uFF1B\u53D7\u300C\u81EA\u52A8\u4FDD\u6D3B\u300D\u603B\u5F00\u5173\u63A7\u5236",value:f.keepAliveMinutes,min:0,max:1440,onCommit:p=>{e.setField("accounts",{...f,keepAliveMinutes:p})}}),(0,l.jsx)(O,{title:"\u767B\u5F55\u540E\u81EA\u52A8\u9886\u684C\u9762\u7AEF\u79EF\u5206",sub:!0,description:"\u5B98\u65B9\u5E42\u7B49\u63A5\u53E3\uFF0C\u9996\u6B21\u767B\u5F55\u901A\u5E38 +3000\u3002",control:(0,l.jsx)(ye,{checked:f.grantDesktopPoints!==!1,onChange:p=>{e.setField("accounts",{...f,grantDesktopPoints:p})}})}),(0,l.jsx)(le,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",description:"\u672C\u673A\u56DE\u73AF\u7AEF\u53E3\uFF1B\u88AB\u5360\u7528\u65F6\u81EA\u52A8\u6362\u968F\u673A\u7AEF\u53E3",value:m.callbackPort,min:0,max:65535,onCommit:p=>{e.setField("login",{...m,callbackPort:p})}})]}),(0,l.jsxs)(de,{title:"\u8FDE\u63A5",children:[(0,l.jsx)(O,{title:"\u5B98\u65B9\u7AD9\u70B9",sub:!0,description:"\u9ED8\u8BA4 https://xiaohuanxiong.com\uFF0C\u4E00\u822C\u4E0D\u7528\u6539",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,l.jsx)(ze,{...n.inputProps,spellCheck:!1})}),(0,l.jsx)(O,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"http:// \u6216 socks5://\uFF0C\u7559\u7A7A\u76F4\u8FDE",controlWidth:"wide",control:(0,l.jsx)(ze,{...t.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})})]}),(0,l.jsxs)(de,{title:"\u751F\u6210\u53C2\u6570",children:[(0,l.jsx)(le,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",description:"\u4E0A\u6E38\u672A\u4E0B\u53D1 context_window \u65F6\u4F7F\u7528",value:r.contextWindow,min:1e3,max:4e6,step:1e3,onCommit:p=>{e.setField("generation",{...r,contextWindow:p})}}),(0,l.jsx)(le,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",description:"0 \u8868\u793A\u4E0D\u5E26 max_tokens",value:r.maxOutputTokens,min:0,max:1e6,step:512,onCommit:p=>{e.setField("generation",{...r,maxOutputTokens:p})}}),(0,l.jsx)(O,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,description:"\u8C03\u7528\u65B9\u6CA1\u6307\u5B9A\u65F6\u7528\uFF1B\u7559\u7A7A\u6CBF\u7528\u4E0A\u6E38\u9ED8\u8BA4",control:(0,l.jsxs)(jn,{value:r.defaultEffort??"",onChange:p=>{e.setField("generation",{...r,defaultEffort:p.target.value})},children:[(0,l.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,l.jsx)("option",{value:"minimal",children:"\u6781\u8F7B"}),(0,l.jsx)("option",{value:"low",children:"\u8F7B"}),(0,l.jsx)("option",{value:"medium",children:"\u4E2D"}),(0,l.jsx)("option",{value:"high",children:"\u9AD8"}),(0,l.jsx)("option",{value:"xhigh",children:"\u8D85\u9AD8"})]})}),(0,l.jsx)(O,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,description:"\u6309\u6A21\u578B params.raccoon_thinking \u51B3\u5B9A\uFF0C\u6863\u4F4D\u4EE5 raccoon_thinking_level \u4E0B\u53D1",control:(0,l.jsx)(ye,{checked:o.enabled!==!1,onChange:p=>{e.setField("reasoning",{...o,enabled:p})}})})]}),(0,l.jsxs)(de,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,l.jsx)(le,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:i.maxImages,min:0,max:32,onCommit:p=>{e.setField("images",{...i,maxImages:p})}}),(0,l.jsx)(le,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:i.maxPerImageBytes,min:1024,max:67108864,step:1024,onCommit:p=>{e.setField("images",{...i,maxPerImageBytes:p})}}),(0,l.jsx)(le,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:i.maxTotalBytes,min:1024,max:268435456,step:1024,onCommit:p=>{e.setField("images",{...i,maxTotalBytes:p})}})]}),(0,l.jsxs)(de,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,l.jsx)(le,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:a.maxAttempts,min:0,max:8,onCommit:p=>{e.setField("retry",{...a,maxAttempts:p})}}),(0,l.jsx)(le,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:a.baseMs,min:0,max:6e4,step:100,onCommit:p=>{e.setField("retry",{...a,baseMs:p})}}),(0,l.jsx)(le,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED",value:d.minIntervalMs,min:0,max:6e5,step:500,onCommit:p=>{e.setField("pacing",{...d,minIntervalMs:p,enabled:p>0})}})]}),(0,l.jsxs)(de,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,l.jsx)(le,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:s.headerMs,min:1e3,max:6e5,step:500,onCommit:p=>{e.setField("timeouts",{...s,headerMs:p})}}),(0,l.jsx)(le,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:s.idleMs,min:1e3,max:18e5,step:1e3,onCommit:p=>{e.setField("timeouts",{...s,idleMs:p})}}),(0,l.jsx)(le,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:s.totalMs,min:1e3,max:72e5,step:1e3,onCommit:p=>{e.setField("timeouts",{...s,totalMs:p})}}),(0,l.jsx)(le,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:c.ttlMs,min:0,max:864e5,step:1e4,onCommit:p=>{e.setField("catalog",{...c,ttlMs:p})}})]}),(0,l.jsxs)(de,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,l.jsx)(O,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,description:"\u53EA\u5728\u9009\u4E2D \u5C0F\u6D63\u718A \u6A21\u578B\u7684\u4F1A\u8BDD\u91CC\u663E\u793A",control:(0,l.jsx)(ye,{checked:u.showQuotaPill!==!1,onChange:p=>{e.setField("panel",{...u,showQuotaPill:p})}})}),(0,l.jsx)(le,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:u.quotaRefreshMinutes,min:0,max:1440,onCommit:p=>{e.setField("panel",{...u,quotaRefreshMinutes:p})}}),(0,l.jsx)(le,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:u.lowPointsThreshold,min:0,max:1e6,step:10,onCommit:p=>{e.setField("panel",{...u,lowPointsThreshold:p})}}),(0,l.jsx)(O,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,control:(0,l.jsx)(ye,{checked:g.logRequests===!0,onChange:p=>{e.setField("debug",{...g,logRequests:p})}})})]})]})}function pa({state:e,reload:n}){let[t,r]=(0,T.useState)(null),[i,o]=(0,T.useState)(""),[a,d]=(0,T.useState)(!1),[s,c]=(0,T.useState)([]),[u,g]=(0,T.useState)(""),[f,m]=(0,T.useState)(null),[p,h]=(0,T.useState)(""),y=(t?.tasks?.newUserTasks??[]).every(k=>k.status==="completed"),w=(0,T.useCallback)(async()=>{d(!0);try{r(await X("/activities")),o("")}catch(k){o(ae(k))}finally{d(!1)}},[]),x=(0,T.useCallback)(async()=>{try{m(await X("/checkin/calendar"))}catch{}},[]);(0,T.useEffect)(()=>{w(),x()},[w,x]);let N=(0,T.useCallback)(async()=>{d(!0),h("");try{let k=await X("/checkin/run",{method:"POST",body:{}});h(k.status==="success"?`\u6253\u5361\u6210\u529F${k.message?` \xB7 ${k.message}`:""}`:`\u672A\u8BA1\u5165\uFF1A${k.status} \xB7 ${k.message??""}`),m(k.calendar??null),await w()}catch(k){h(`\u6253\u5361\u5931\u8D25\uFF1A${ae(k)}`)}finally{d(!1)}},[w]),C=(0,T.useCallback)(async()=>{d(!0);try{let J=((await X("/tasks/claim-daily",{method:"POST",body:{captchaParam:u}})).results??[]).map(A=>{let te=(e?.accounts??[]).find(he=>he.id===A.id);return{id:A.id,name:te?.name,text:`${A.status}${A.points?` \xB7 ${A.points} \u5206`:""}${A.message?` \xB7 ${A.message}`:""}`}});c(J),await w(),await n()}catch(k){o(ae(k))}finally{d(!1)}},[u,e,w,n]),_=(0,T.useCallback)(async()=>{d(!0);try{let J=((await X("/tasks/run",{method:"POST",body:{}})).results??[]).map(A=>{let te=(e?.accounts??[]).find(be=>be.id===A.id),he=A.daily?.status==="claimed"?"\u7B7E\u5230\u5DF2\u9886":A.daily?.status==="need-captcha"?"\u7B7E\u5230\u9700\u9A8C\u8BC1\u7801":A.daily?.status??"";return{id:A.id,name:te?.name,text:`${(A.steps??[]).join(" \xB7 ")}${he?` \xB7 ${he}`:""}`}});c(J),await w(),await n()}catch(k){o(ae(k))}finally{d(!1)}},[e,w,n]),P={register_pack:"\u6CE8\u518C\u793C\u5305",desktop_login:"\u684C\u9762\u7AEF\u767B\u5F55",mobile_login:"\u79FB\u52A8\u7AEF\u767B\u5F55"},v=t?.checkin,b=t?.tasks?.invite;return(0,l.jsxs)(ke,{gap:"0.9rem",children:[(0,l.jsxs)(de,{title:"\u51AC\u65E5\u6253\u5361\uFF08\u793E\u533A\u6D3B\u52A8\uFF09",children:[(0,l.jsx)(O,{title:"\u4ECA\u65E5\u6253\u5361",sub:!0,description:f===null?"\u8FD8\u6CA1\u8BFB\u53D6\u6253\u5361\u72B6\u6001":f.done?`\u4ECA\u5929\u5DF2\u6253\u5361 \xB7 \u8FDE\u7EED ${f.consecutiveDays} \u5929`:`${f.date} \u53EF\u6253\u5361 \xB7 \u8FDE\u7EED ${f.consecutiveDays} \u5929 \xB7 \u8865\u7B7E ${f.makeupUsed}/${f.makeupLimit}`,control:(0,l.jsxs)(ve,{gap:"0.4rem",wrap:!0,children:[(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:a,onClick:()=>{w()},children:"\u5237\u65B0"}),(0,l.jsx)(R,{size:"sm",variant:"primary",loading:a,onClick:()=>{N()},children:f?.done?"\u518D\u8DD1\u4E00\u6B21":"\u4E00\u952E\u6253\u5361"})]})}),p!==""?(0,l.jsx)(Me,{kind:p.startsWith("\u6253\u5361\u6210\u529F")?"ok":"warn",title:p}):null,(0,l.jsx)(O,{title:"\u5B83\u662F\u600E\u4E48\u6253\u7684",sub:!0,description:"\u5B98\u65B9\u300C2026-winter \u51AC\u65E5\u6253\u5361\u300D\u8981\u6C42\u7528\u684C\u9762\u7AEF\u8DD1\u4E00\u6B21\u5F53\u5929\u6D3B\u52A8\u6848\u4F8B\u5E76\u767B\u8BB0\u672C\u5730 turn\u3002\u63D2\u4EF6\u4F1A\u7528\u6D3B\u52A8\u539F\u59CB\u63D0\u793A\u8BCD\u8DD1\u4E00\u6B21\u771F\u5B9E\u5BF9\u8BDD\u3001\u767B\u8BB0 turn\uFF0C\u518D\u7ED3\u7B97\uFF1B\u4E0A\u6E38\u82E5\u5224\u5B9A\u9700\u8981\u684C\u9762\u7AEF\u771F\u5B9E\u4F1A\u8BDD\uFF0C\u4F1A\u5982\u5B9E\u62A5 ineligible\u3002",control:(0,l.jsxs)(se,{size:"sm",mono:!0,children:[f?.cycleStart??"","~",f?.cycleEnd??""]})})]}),(0,l.jsxs)(de,{title:"\u79EF\u5206\u6BCF\u65E5\u7B7E\u5230",children:[(0,l.jsx)(O,{title:"\u6BCF\u65E5\u7B7E\u5230",sub:!0,description:v==null?"\u672A\u53D6\u5230\u7B7E\u5230\u72B6\u6001":`${v.claimable?"\u4ECA\u5929\u8FD8\u6CA1\u9886\uFF08"+v.points+" \u5206\uFF09":"\u4ECA\u5929\u5DF2\u9886 / \u4E0D\u53EF\u9886"}${v.businessDate?" \xB7 "+v.businessDate:""}`,note:"\u5B98\u65B9\u7B7E\u5230\u8981\u8FC7\u963F\u91CC\u4E91\u9A8C\u8BC1\u7801\uFF0C\u63D2\u4EF6\u4E0D\u4EE3\u70B9\uFF1B\u70B9\u53F3\u8FB9\u53BB\u5B98\u7F51\u7B7E\u5230\u3002",noteTone:"muted",control:(0,l.jsx)(R,{size:"sm",variant:"ghost",onClick:()=>globalThis.open?.("https://xiaohuanxiong.com/points","_blank","noopener"),children:"\u53BB\u5B98\u7F51\u7B7E\u5230"})}),(0,l.jsx)(O,{title:"\u4E00\u952E\u5B8C\u6210\u4EFB\u52A1",sub:!0,description:"\u5E42\u7B49\u8DD1\u4E00\u904D\uFF1A\u684C\u9762\u7AEF\u767B\u5F55\u5956\u52B1\u3001\u79FB\u52A8\u7AEF\u767B\u5F55\u5956\u52B1\u3001\u5237\u65B0\u7B7E\u5230\u8D44\u683C\uFF0C\u5E76\u5C1D\u8BD5\u9886\u6BCF\u65E5\u7B7E\u5230\uFF08\u8981\u8FC7\u963F\u91CC\u4E91\u9A8C\u8BC1\u7801\uFF0C\u63A5\u53E3\u9886\u4E0D\u4E86\u4F1A\u6807\u51FA\u6765\uFF09\u3002",control:(0,l.jsx)(R,{size:"sm",variant:"primary",loading:a,onClick:()=>{_()},children:"\u4E00\u952E\u5B8C\u6210"})}),(0,l.jsx)(O,{title:"\u7528\u9A8C\u8BC1\u7801\u53C2\u6570\u9886\u53D6\u7B7E\u5230",sub:!0,layout:"block",description:"\u5B98\u65B9\u8981\u963F\u91CC\u4E91\u6ED1\u5757\u9A8C\u8BC1\u7801\u3002\u82E5\u4F60\u5728\u522B\u5904\u62FF\u5230\u4E86 captcha_param\uFF08\u4F8B\u5982\u81EA\u5DF1\u8FC7\u7801\uFF09\uFF0C\u8D34\u8FDB\u6765\u53EF\u4EE5\u5BF9\u5F53\u524D\u8D26\u53F7\u8865\u9886\u4E00\u6B21\u3002",control:(0,l.jsxs)(ve,{gap:"0.4rem",wrap:!0,children:[(0,l.jsx)(ze,{value:u,placeholder:"captcha_param",spellCheck:!1,onChange:k=>g(k.target.value),style:{minWidth:"16rem"}}),(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:a,disabled:u.trim()==="",onClick:()=>{C()},children:"\u63D0\u4EA4\u9886\u53D6"})]})}),s.length>0?(0,l.jsx)(O,{title:"\u4EFB\u52A1\u7ED3\u679C",sub:!0,layout:"block",control:(0,l.jsx)(ke,{gap:"0.3rem",children:s.map(k=>(0,l.jsx)(vn,{label:k.name||k.id,value:k.text},k.id))})}):null,(0,l.jsx)(O,{title:"\u65B0\u624B\u4EFB\u52A1",sub:!0,description:y?"\u5168\u90E8\u5DF2\u5B8C\u6210\uFF08\u6CE8\u518C\u793C\u5305 / \u684C\u9762\u7AEF\u767B\u5F55 / \u79FB\u52A8\u7AEF\u767B\u5F55\u5956\u52B1\u90FD\u5DF2\u9886\u8FC7\uFF09":"\u6709\u672A\u5B8C\u6210\u4EFB\u52A1\uFF0C\u53EF\u5728\u5B98\u7F51\u6216\u5BA2\u6237\u7AEF\u91CC\u5B8C\u6210",control:(0,l.jsx)(R,{size:"sm",variant:"subtle",loading:a,onClick:()=>{w()},children:"\u5237\u65B0"})}),(t?.tasks?.newUserTasks??[]).length>0?(0,l.jsx)(O,{title:"\u4EFB\u52A1\u660E\u7EC6",sub:!0,layout:"block",control:(0,l.jsx)(xn,{gap:"0.4rem",minColumn:"9rem",children:t.tasks.newUserTasks.map(k=>(0,l.jsx)(vn,{label:P[k.key]??k.key,value:k.status==="completed"?"\u5DF2\u5B8C\u6210":k.status},k.key))})}):null,b?(0,l.jsx)(O,{title:"\u9080\u8BF7\u597D\u53CB",sub:!0,description:`\u6BCF\u9080 1 \u4EBA +${b.rewardPerInvite} \u5206 \xB7 \u5DF2\u9080\u8BF7 ${b.invitedCount} \u4EBA \xB7 \u8FD8\u5269 ${b.remainingSlots} \u4E2A\u540D\u989D`,note:b.code?`\u9080\u8BF7\u7801\uFF1A${b.code}`:void 0,control:(0,l.jsx)(R,{size:"sm",variant:"ghost",disabled:!b.code,onClick:()=>{navigator.clipboard?.writeText(b.code).catch(()=>null)},children:"\u590D\u5236\u9080\u8BF7\u7801"})}):null]}),(0,l.jsxs)(de,{title:"\u8BCA\u65AD",children:[(0,l.jsx)(O,{title:"\u8D26\u53F7\u6C60",sub:!0,description:e?.pool?.poolEnabled===!1?"\u5DF2\u5173\u95ED\u81EA\u52A8\u9009\u53F7\uFF08\u56FA\u5B9A\u7528\u5F53\u524D\u9009\u7528\uFF09":"\u81EA\u52A8\u9009\u53F7\u5DF2\u5F00\u542F",control:(0,l.jsxs)(se,{size:"sm",mono:!0,children:[e?.accounts?.length??0," \u4E2A\u8D26\u53F7 / ",e?.models?.length??0," \u4E2A\u6A21\u578B"]})}),(0,l.jsx)(O,{title:"\u672C\u6B21\u4F1A\u7528\u7684\u8D26\u53F7",sub:!0,description:e?.effective?.reason??"\u2014",control:(0,l.jsx)(se,{size:"sm",mono:!0,children:e?.effective?.id??"\u65E0"})}),(0,l.jsx)(O,{title:"\u6700\u8FD1\u4E00\u6B21\u81EA\u52A8\u6362\u53F7",sub:!0,description:e?.lastFailover?`${e.lastFailover.reason}\uFF08${on((e.lastFailover.at??0)*1e3)}\uFF09`:"\u8FD8\u6CA1\u6709\u53D1\u751F\u8FC7\u6362\u53F7",control:(0,l.jsx)(se,{size:"sm",mono:!0,children:e?.lastFailover?`${e.lastFailover.fromId} \u2192 ${e.lastFailover.toId}`:"\u2014"})}),(0,l.jsx)(O,{title:"\u684C\u9762\u7AEF\u51ED\u636E",sub:!0,description:e?.desktop?.detected?`\u5DF2\u63A2\u6D4B\u5230 ${e.desktop.path}`:e?.desktop?.reason??"\u672A\u63A2\u6D4B\u5230",control:(0,l.jsx)(se,{size:"sm",mono:!0,children:e?.version?`v${e.version}`:"\u2014"})}),(0,l.jsx)(O,{title:"\u6700\u8FD1\u540C\u6B65",sub:!0,description:on(e?.lastSyncAt),control:(0,l.jsx)(R,{size:"sm",variant:"ghost",loading:a,onClick:()=>{n({force:!0}),w()},children:"\u91CD\u65B0\u62C9\u53D6"})}),i!==""?(0,l.jsx)(Me,{kind:"error",title:`\u6D3B\u52A8\u4FE1\u606F\u8BFB\u53D6\u5931\u8D25\uFF1A${i}`}):null]})]})}function fa(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,r=(0,T.useMemo)(()=>({...Ue,...n?.state.value??{}}),[n?.state.value]),i=_t({source:r,revision:n?.state.revision,onCommit:v=>n?Ft(n,v):Promise.resolve(!0)}),{state:o,error:a,loading:d,reload:s}=Ai(),[c,u]=(0,T.useState)(""),[g,f]=(0,T.useState)(null),[m,p]=(0,T.useState)("accounts"),h=(0,T.useCallback)(async(v,b)=>{u(b==="enable"||b==="disable"?"toggle":b),f(null);try{if(b==="select"){await X("/pool",{method:"POST",body:{selectedId:v.id,enabled:!1}}),f({kind:"ok",text:`\u5DF2\u628A ${v.name||v.uid} \u8BBE\u4E3A\u5F53\u524D\u9009\u7528\uFF08\u8D26\u53F7\u6C60\u5DF2\u5173\u95ED\uFF09`}),await s(),u("");return}await X(`/account/${encodeURIComponent(v.id)}`,{method:"POST",body:{action:b}});let k={quota:"\u67E5\u79EF\u5206",refresh:"\u5237\u65B0\u4EE4\u724C",heartbeat:"\u8BBE\u5907\u5FC3\u8DF3",models:"\u5237\u65B0\u6A21\u578B",test:"\u6D4B\u8BD5","mobile-grant":"\u9886\u79FB\u52A8\u7AEF\u5956\u52B1",enable:"\u542F\u7528",disable:"\u505C\u7528",remove:"\u5220\u9664"}[b]??b;f({kind:"ok",text:`${v.name||v.uid} ${k}\u5B8C\u6210`}),await s({force:!0})}catch(k){f({kind:"error",text:`\u64CD\u4F5C\u5931\u8D25\uFF1A${ae(k)}`})}finally{u("")}},[s]),y=(0,T.useCallback)(async()=>{f({kind:"ok",text:"\u8D26\u53F7\u5DF2\u4FDD\u5B58"}),await s({force:!0})},[s]),w=(0,T.useCallback)(async()=>{u("__checkin");try{let v=(o?.accounts??[]).map(A=>A.id),k=(await X("/accounts/batch",{method:"POST",body:{ids:v,action:"checkin"}})).results??[],J=k.filter(A=>A.claimable===!0).length;f({kind:J>0?"warn":"ok",text:`\u7B7E\u5230\u72B6\u6001\uFF1A${k.length} \u4E2A\u8D26\u53F7\uFF0C${J} \u4E2A\u4ECA\u5929\u53EF\u9886\uFF08\u5B98\u65B9\u9700\u9A8C\u8BC1\u7801\uFF0C\u53BB\u5B98\u7F51\u9886\u53D6\uFF09`}),await s()}catch(v){f({kind:"error",text:`\u6279\u91CF\u7B7E\u5230\u5931\u8D25\uFF1A${ae(v)}`})}finally{u("")}},[o,s]),x=(0,T.useCallback)(async()=>{u("__keepalive");try{let v=await X("/keepalive/run",{method:"POST"});f({kind:v.failed>0?"warn":"ok",text:`\u4FDD\u6D3B\u5B8C\u6210\uFF1A\u6210\u529F ${v.ok}/${v.total}${v.failed>0?`\uFF0C\u5931\u8D25 ${v.failed}`:""}`}),await s()}catch(v){f({kind:"error",text:`\u4FDD\u6D3B\u5931\u8D25\uFF1A${ae(v)}`})}finally{u("")}},[s]),N=(0,T.useCallback)(async v=>{try{await X("/pool",{method:"POST",body:v}),await s()}catch(b){f({kind:"error",text:`\u5207\u6362\u8D26\u53F7\u6C60\u5931\u8D25\uFF1A${ae(b)}`})}},[s]),C=(0,T.useCallback)(async()=>{u("__adopt");try{let v=await X("/accounts/adopt-desktop",{method:"POST"});f({kind:"ok",text:`\u5DF2\u4ECE\u684C\u9762\u7AEF\u5BFC\u5165 ${v.account?.name??""}`}),await s({force:!0})}catch(v){f({kind:"error",text:`\u684C\u9762\u7AEF\u5BFC\u5165\u5931\u8D25\uFF1A${ae(v)}`})}finally{u("")}},[s]),_=(0,T.useCallback)(async()=>{u("__export");try{let v=await X("/accounts/export",{method:"POST",body:{}});f({kind:"ok",text:`\u5DF2\u5BFC\u51FA ${v.count} \u4E2A\u8D26\u53F7\u5230 ${v.path}`})}catch(v){f({kind:"error",text:`\u5BFC\u51FA\u5931\u8D25\uFF1A${ae(v)}`})}finally{u("")}},[]),P=(0,T.useCallback)(async(v,b)=>{u("__import");try{let k=await X("/accounts/import",{method:"POST",body:{text:v}}),J=k.imported?.length??0,A=k.failed?.length??0;b(`\u5BFC\u5165\u6210\u529F ${J} \u4E2A${A>0?`\uFF0C\u5931\u8D25 ${A} \u4E2A\uFF1A${k.failed.map(te=>te.message).join("\uFF1B")}`:""}`),await s({force:!0})}catch(k){b(`\u5BFC\u5165\u5931\u8D25\uFF1A${ae(k)}`)}finally{u("")}},[s]);return(0,l.jsx)(Dt,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u76F4\u8FDE\u5C0F\u6D63\u718A\u5B98\u65B9\u63A5\u53E3\uFF0C\u767B\u5F55\u4E0E\u8D26\u53F7\u90FD\u5728\u63D2\u4EF6\u91CC",readOnly:t,children:(0,l.jsx)(zt,{value:m,onChange:p,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:o?.accounts?.length?`\u8D26\u53F7\u4E0E\u989D\u5EA6 (${o.accounts.length})`:"\u8D26\u53F7\u4E0E\u989D\u5EA6",content:(0,l.jsx)(la,{state:o,error:a,loading:d,reload:s,busyAction:c,onAction:h,settings:i,notice:g,onLoggedIn:y,onPool:N,onKeepAlive:x,onBatchCheckin:w,onAdoptDesktop:C,onExport:_,onImport:P})},{id:"login",label:"\u767B\u5F55",content:(0,l.jsxs)(ke,{gap:"0.9rem",children:[(0,l.jsx)(sa,{state:o,onLoggedIn:y}),(0,l.jsx)(aa,{onLoggedIn:y})]})},{id:"models",label:o?.models?.length?`\u6A21\u578B (${o.models.length})`:"\u6A21\u578B",content:(0,l.jsx)(ua,{settings:i,state:o,reload:s,loading:d})},{id:"activities",label:"\u6D3B\u52A8\u4E0E\u8BCA\u65AD",content:(0,l.jsx)(pa,{state:o,reload:s})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,l.jsx)(ca,{settings:i})}]})})}function ma({state:e,loading:n,model:t,onRefresh:r}){let i=e?.accounts??[],o=e?.totals??{points:0,accounts:0,usable:0},a=i.length>0?o.points/i.length:0,d=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,s=(e?.models??[]).find(c=>c.id===t);return(0,l.jsxs)(Ut,{label:e?`${rn(o.points)} \u5206`:"\u5C0F\u6D63\u718A",title:s?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${s.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:i.length===0?"idle":a<d?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,l.jsx)(Jn,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:rn(o.points),percent:null,subtitle:`${o.usable??0}/${o.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${on(e?.lastSyncAt)}`}),(0,l.jsx)(vi,{}),i.length===0?(0,l.jsx)(se,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,i.slice(0,8).map(c=>(0,l.jsxs)(hi,{description:`${Ri(c).label}${e?.pool?.selectedId===c.id?" \xB7 \u5F53\u524D\u9009\u7528":""}`,onClick:()=>{(async()=>{try{await X("/pool",{method:"POST",body:{selectedId:c.id,enabled:!1}}),await r()}catch{}})()},children:[c.name||c.uid,"\uFF1A",rn(c.quota?.balance)]},c.id))]})}var ga=()=>null;function ha(e){let t=(typeof e.useProjection=="function"?e.useProjection:ga)("modelSelection"),r=t?.next??t?.lastUsed??null,i=r?.provider==="raccoon",{state:o,loading:a,reload:d}=Ai({auto:i});return!i||o&&o.quotaPill===!1?null:(0,l.jsx)(ma,{model:r.model,state:o,loading:a,onRefresh:()=>{d({force:!0})}})}var va=Qe,ba=["slots","locale"];function xa(e){let n=[];try{n.push(jt(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:Qe,rowKey:`${Qe}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},fa))}catch(t){console.error(`[${Qe}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(Gt(e,{id:`${Qe}-quota`,order:26},ha))}catch(t){console.error(`[${Qe}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${Qe}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
