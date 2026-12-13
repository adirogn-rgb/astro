(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,L=35841,R=35842,ee=35843,te=36196,ne=37492,re=37496,ie=37488,z=37489,ae=37490,oe=37491,se=37808,ce=37809,le=37810,ue=37811,de=37812,fe=37813,pe=37814,me=37815,he=37816,ge=37817,_e=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,De=36286,Oe=2300,ke=2301,B=2302,Ae=2303,je=2400,Me=2401,V=2402,Ne=3200,Pe=`srgb`,H=`srgb-linear`,Fe=`linear`,Ie=`srgb`,Le=7680,Re=35044,ze=35048,Be=2e3;function Ve(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function He(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ue(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function We(){let e=Ue(`canvas`);return e.style.display=`block`,e}var Ge={};function Ke(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Je(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in Ge||(Ge[t]=!0,U(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=1234567,tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function st(e,t,n){return e===t?0:(n-e)/(t-e)}function ct(e,t,n){return(1-n)*e+n*t}function lt(e,t,n,r){return ct(e,t,1-Math.exp(-n*r))}function ut(e,t=1){return t-Math.abs(at(e,t*2)-t)}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function pt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function mt(e,t){return e+Math.random()*(t-e)}function ht(e){return e*(.5-Math.random())}function gt(e){e!==void 0&&(et=e);let t=et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _t(e){return e*tt}function vt(e){return e*nt}function yt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function bt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function xt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function St(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ct(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wt(e,t){if(t.constructor===Float32Array)return e;let n=Ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=Ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Et={DEG2RAD:tt,RAD2DEG:nt,generateUUID:rt,clamp:it,euclideanModulo:at,mapLinear:ot,inverseLerp:st,lerp:ct,damp:lt,pingpong:ut,smoothstep:dt,smootherstep:ft,randInt:pt,randFloat:mt,randFloatSpread:ht,seededRandom:gt,degToRad:_t,radToDeg:vt,isPowerOfTwo:yt,ceilPowerOfTwo:bt,floorPowerOfTwo:xt,setQuaternionFromProperEuler:St,normalize:Tt,denormalize:wt},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ot.copy(this).projectOnVector(e),this.sub(Ot)}reflect(e){return this.sub(Ot.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ot=new G,kt=new Dt,At=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ye(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(jt.makeScale(e,t)),this}rotate(e){return Ye(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(jt.makeRotation(-e)),this}translate(e,t){return Ye(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jt=new At,Mt=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nt=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pt(){let e={enabled:!0,workingColorSpace:H,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Fe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[H]:{primaries:t,whitePoint:r,transfer:Fe,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),e}var Ft=Pt();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=Ue(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ue(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new G,Gt=class r extends Qe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=rt(),this.name=``,this.source=new Vt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new G,$t=new Zt,en=new G(0,0,0),tn=new G(1,1,1),nn=new G,rn=new G,an=new G,on=new Zt,sn=new Dt,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new G,fn=new Dt,pn=new Zt,mn=new G,hn=new G,gn=new G,_n=new Dt,vn=new G(1,0,0),yn=new G(0,1,0),bn=new G(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new cn,r=new Dt,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new At}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Je(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):Je(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new G(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=at(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Pe){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pe){let n=kn[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pe){return Ft.workingToColorSpace(Nn.copy(this),e),Math.round(it(Nn.r*255,0,255))*65536+Math.round(it(Nn.g*255,0,255))*256+Math.round(it(Nn.b*255,0,255))}getHexString(e=Pe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Pe){Ft.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ct(An.h,jn.h,t),r=ct(An.s,jn.s,t),i=ct(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new K;K.NAMES=kn;var Pn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Fn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new G,Ln=new G,Rn=new G,zn=new G,Bn=new G,Vn=new G,Hn=new G,Un=new G,Wn=new G,Gn=new G,Kn=new Kt,qn=new Kt,Jn=new Kt,Yn=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new G,new G,new G,new G,new G,new G,new G,new G],Qn=new G,$n=new Xn,er=new G,tr=new G,nr=new G,rr=new G,ir=new G,ar=new G,or=new G,sr=new G,cr=new G,lr=new G;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new G,fr=new W,pr=0,mr=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Re,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},_r=new Xn,vr=new G,yr=new G,br=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(yr)),this.expandByPoint(vr.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=0,Sr=new Zt,Cr=new Tn,wr=new G,Tr=new Xn,Er=new Xn,Dr=new G,Or=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ve(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new At().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Je(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Dr),Dr.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Je(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(Tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(Tr.min,Er.min),Tr.expandByPoint(Dr),Dr.addVectors(Tr.max,Er.max),Tr.expandByPoint(Dr)):(Tr.expandByPoint(Er.min),Tr.expandByPoint(Er.max))}Tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Dr.fromBufferAttribute(a,t),o&&(wr.fromBufferAttribute(e,t),Dr.add(wr)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Re,this.updateRanges=[],this.version=0,this.uuid=rt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ar(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ar(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var jr=new G,Mr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ct(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ke(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ke(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.data.array):Math.round(e*t)}},Nr=new G,Pr=new G,Fr=new At,Ir=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nr.subVectors(n,t).cross(Pr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Nr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fr.getNormalMatrix(e),r=this.coplanarPoint(Nr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lr=0,Rr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Le,this.stencilZFail=Le,this.stencilZPass=Le,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ir().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends Rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,Vr=new G,Hr=new G,Ur=new G,Wr=new W,Gr=new W,Kr=new Zt,qr=new G,Jr=new G,Yr=new G,Xr=new W,Zr=new W,Qr=new W,$r=class extends Tn{constructor(e=new zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Br===void 0){Br=new Or;let e=new kr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute(`position`,new Mr(e,3,0,!1)),Br.setAttribute(`uv`,new Mr(e,2,3,!1))}this.geometry=Br,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Hr.setFromMatrixScale(this.matrixWorld),Kr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Ur.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ei(qr.set(-.5,-.5,0),Ur,a,Hr,r,i),ei(Jr.set(.5,-.5,0),Ur,a,Hr,r,i),ei(Yr.set(.5,.5,0),Ur,a,Hr,r,i),Xr.set(0,0),Zr.set(1,0),Qr.set(1,1);let o=e.ray.intersectTriangle(qr,Jr,Yr,!1,Vr);if(o===null&&(ei(Jr.set(-.5,.5,0),Ur,a,Hr,r,i),Zr.set(0,1),o=e.ray.intersectTriangle(qr,Yr,Jr,!1,Vr),o===null))return;let s=e.ray.origin.distanceTo(Vr);s<e.near||s>e.far||t.push({distance:s,point:Vr.clone(),uv:Yn.getInterpolation(Vr,qr,Jr,Yr,Xr,Zr,Qr,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ei(e,t,n,r,i,a){Wr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Gr.copy(Wr):(Gr.x=a*Wr.x-i*Wr.y,Gr.y=i*Wr.x+a*Wr.y),e.copy(t),e.x+=Gr.x,e.y+=Gr.y,e.applyMatrix4(Kr)}var ti=new G,ni=new G,ri=new G,ii=new G,ai=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ni.copy(e).add(t).multiplyScalar(.5),ri.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(ni);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ri),o=ii.dot(this.direction),s=-ii.dot(ri),c=ii.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ni).addScaledVector(ri,d),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),r=ti.dot(ti)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*ee,z=L*re-R*ne,ae=ee*R-te*L;if(r){if(ie<0||z<0||ae<0)return null}else if((ie<0||z<0||ae<0)&&(ie>0||z>0||ae>0))return null;let oe=ie+z+ae;if(oe===0)return null;let se=I*(ie*D+z*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},si=new Zt,ci=new ai,li=new br,ui=new G,di=new G,fi=new G,pi=new G,mi=new G,hi=new G,gi=new G,_i=new G,vi=class extends Tn{constructor(e=new Or,t=new oi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){hi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(mi.fromBufferAttribute(s,e),a?hi.addScaledVector(mi,r):hi.addScaledVector(mi.sub(t),r))}t.add(hi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),li.copy(n.boundingSphere),li.applyMatrix4(i),ci.copy(e.ray).recast(e.near),li.containsPoint(ci.origin)===!1&&(ci.intersectSphere(li,ui)===null||ci.origin.distanceToSquared(ui)>(e.far-e.near)**2)||(si.copy(i).invert(),ci.copy(e.ray).applyMatrix4(si),(n.boundingBox===null||ci.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;_i.copy(s),_i.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(_i);return l<n.near||l>n.far?null:{distance:l,point:_i.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,di),e.getVertexPosition(c,fi),e.getVertexPosition(l,pi);let u=yi(e,t,n,r,di,fi,pi,gi);if(u){let e=new G;Yn.getBarycoord(gi,di,fi,pi,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};Yn.getNormal(di,fi,pi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends Gt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new Zt,wi=new Zt,Ti=[],Ei=new Xn,Di=new Zt,Oi=new vi,ki=new br,Ai=class extends vi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new br,Mi=new W(.5,.5),Ni=new G,Pi=class{constructor(e=new Ir,t=new Ir,n=new Ir,r=new Ir,i=new Ir,a=new Ir){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Be,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476+Mi.distanceTo(e.center),ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ni.x=r.normal.x>0?e.max.x:e.min.x,Ni.y=r.normal.y>0?e.max.y:e.min.y,Ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fi=new Zt,Ii=class e{constructor(){this.coordinateSystem=Be,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Fi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Pi),n[e].setFromProjectionMatrix(Fi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function Li(e,t){return e-t}function Ri(e,t){return e.z-t.z}function zi(e,t){return t.z-e.z}var Bi=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Vi=new Zt,Hi=new K(1,1,1),Ui=new Pi,Wi=new Ii,Gi=new Xn,Ki=new br,qi=new G,Ji=new G,Yi=new G,Xi=new G,Zi=new Bi,Qi=new vi,$i=[];function ea(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function ta(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var na=class extends vi{constructor(e,t,n=t*2,r){super(new Or,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new xi(new Float32Array(e*e*4),e,e,w,h);this._matricesTexture=t}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new xi(new Uint32Array(e*e),e,e,O,m);this._indirectTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new xi(new Float32Array(e*e*4).fill(1),e,e,w,h);t.colorSpace=Ft.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new mr(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new mr(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Vi),this.getBoundingBoxAt(r,Gi).applyMatrix4(Vi),e.union(Gi)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Vi),this.getBoundingSphereAt(r,Ki).applyMatrix4(Vi),e.union(Ki)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Li),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;Vi.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(Hi.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex();if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Li),o=this._availableGeometryIds.shift(),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);ea(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new Xn,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(qi.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new br;this.getBoundingBoxAt(e,Gi),Gi.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),qi.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(qi))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Li);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);ta(this._multiDrawCounts,r),ta(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);ta(this._mergedDrawCounts,a),ta(this._mergedDrawStarts,o),ta(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),ta(c.image.data,this._indirectTexture.image.data),l.dispose(),this._initMatricesTexture(),ta(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ta(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Or,this._initializeGeometry(r));let i=this.geometry;r.index&&ta(r.index.array,i.index.array);for(let e in r.attributes)ta(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;Qi.material=this.material,Qi.geometry.index=a.index,Qi.geometry.attributes=a.attributes,Qi.geometry.boundingBox===null&&(Qi.geometry.boundingBox=new Xn),Qi.geometry.boundingSphere===null&&(Qi.geometry.boundingSphere=new br);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];Qi.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,Qi.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,Qi.geometry.boundingBox),this.getBoundingSphereAt(o,Qi.geometry.boundingSphere),Qi.raycast(e,$i);for(let e=0,n=$i.length;e<n;e++){let n=$i[e];n.object=this,n.batchId=a,t.push(n)}$i.length=0}Qi.material=null,Qi.geometry.index=null,Qi.geometry.attributes={},Qi.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,r=`multiDraw`){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let i=t.getIndex(),a=i===null?1:i.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let s=this._instanceInfo,c=this._multiDrawStarts,l=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,m=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,_=e.isArrayCamera?Wi:Ui;m&&(e.isArrayCamera?_.setFromArrayCamera(e):(Vi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Vi,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){Vi.copy(this.matrixWorld).invert(),Ji.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Vi),Yi.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Vi);for(let e=0,t=s.length;e<t;e++)if(s[e].visible&&s[e].active){let t=s[e].geometryIndex;this.getMatrixAt(e,Vi),this.getBoundingSphereAt(t,Ki).applyMatrix4(Vi);let n=!1;if(m&&(n=!_.intersectsSphere(Ki)),!n){let n=p[t],r=Xi.subVectors(Ki.center,Ji).dot(Yi);Zi.push(n.start,n.count,r,e)}}let t=Zi.list,i=this.customSort;i===null?t.sort(n.transparent?zi:Ri):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*a*o,s=n.count*o;r===`merged`?y>0&&u[y-1]===i&&d[y-1]===s?f[y-1]++:(u[y]=i,d[y]=s,f[y]=1,y++):(c[v]=i,l[v]=s),g[v]=n.index,v++}Zi.reset()}else for(let e=0,t=s.length;e<t;e++)if(s[e].visible&&s[e].active){let t=s[e].geometryIndex,n=!1;if(m&&(this.getMatrixAt(e,Vi),this.getBoundingSphereAt(t,Ki).applyMatrix4(Vi),n=!_.intersectsSphere(Ki)),!n){let n=p[t],i=n.start*a*o,s=n.count*o;r===`merged`?y>0&&u[y-1]===i&&d[y-1]===s?f[y-1]++:(u[y]=i,d[y]=s,f[y]=1,y++):(c[v]=i,l[v]=s),g[v]=e,v++}}h.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},ra=class extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new G,aa=new G,oa=new Zt,sa=new ai,ca=new br,la=new G,ua=new G,da=class extends Tn{constructor(e=new Or,t=new ra){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ia.fromBufferAttribute(t,e-1),aa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ia.distanceTo(aa);e.setAttribute(`lineDistance`,new q(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ca.radius+=i,e.ray.intersectsSphere(ca)===!1)return;oa.copy(r).invert(),sa.copy(e.ray).applyMatrix4(oa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fa(this,e,sa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fa(this,e,sa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fa(this,e,sa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fa(this,e,sa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fa(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ia.fromBufferAttribute(s,i),aa.fromBufferAttribute(s,a),n.distanceSqToSegment(ia,aa,la,ua)>r)return;la.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(la);if(!(c<t.near||c>t.far))return{distance:c,point:ua.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pa=class extends Rr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma=new Zt,ha=new ai,ga=new br,_a=new G,va=class extends Tn{constructor(e=new Or,t=new pa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ga.radius+=i,e.ray.intersectsSphere(ga)===!1)return;ma.copy(r).invert(),ha.copy(e.ray).applyMatrix4(ma);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);_a.fromBufferAttribute(l,n),ya(_a,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)_a.fromBufferAttribute(l,a),ya(_a,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ya(e,t,n,r,i,a,o){let s=ha.distanceSqToPoint(e);if(s<n){let n=new G;ha.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ba=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xa=class extends Gt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends xa{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wa=class e extends Or{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ta=class e extends Or{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class e extends Ta{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class e extends Or{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Oa=class e extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ka=class e extends Or{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Aa=class e extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ja=class e extends Or{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ma=class e extends Or{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Na(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Fa(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Fa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Pa(e){let t={};for(let n=0;n<e.length;n++){let r=Na(e[n]);for(let e in r)t[e]=r[e]}return t}function Fa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ia(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function La(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ft.workingColorSpace}var Ra={clone:Na,merge:Pa},za=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ba=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Va=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=za,this.fragmentShader=Ba,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=Ia(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new At().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends Va{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ua=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ne,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function qa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ja=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ya=class extends Ja{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:je,endingEnd:je}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Me:i=e,o=2*t-n;break;case V:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Me:a=e,s=2*n-t;break;case V:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Xa=class extends Ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Za=class extends Ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends Ja{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=to(n,t,g,y,r);i[p]=$a(x,o,_,b,m)}return i}};function $a(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function to(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=$a(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var no=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),qa(e.settings)&&(n.settings={inTangents:Ka(e.settings.inTangents,Array),outTangents:Ka(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oe:t=this.InterpolantFactoryMethodDiscrete;break;case ke:t=this.InterpolantFactoryMethodLinear;break;case B:t=this.InterpolantFactoryMethodSmooth;break;case Ae:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oe;case this.InterpolantFactoryMethodLinear:return ke;case this.InterpolantFactoryMethodSmooth:return B;case this.InterpolantFactoryMethodBezier:return Ae}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qa(this.settings)&&(ro(this.settings.inTangents,e),ro(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qa(this.settings)&&(io(this.settings.inTangents,e),io(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Je(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Je(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Je(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&He(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Je(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===B,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,qa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ro(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}no.prototype.ValueTypeName=``,no.prototype.TimeBufferType=Float32Array,no.prototype.ValueBufferType=Float32Array,no.prototype.DefaultInterpolation=ke;var ao=class extends no{constructor(e,t,n){super(e,t,n)}};ao.prototype.ValueTypeName=`bool`,ao.prototype.ValueBufferType=Array,ao.prototype.DefaultInterpolation=Oe,ao.prototype.InterpolantFactoryMethodLinear=void 0,ao.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends no{constructor(e,t,n,r){super(e,t,n,r)}};oo.prototype.ValueTypeName=`color`;var so=class extends no{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName=`number`;var co=class extends Ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},lo=class extends no{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName=`quaternion`,lo.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends no{constructor(e,t,n){super(e,t,n)}};uo.prototype.ValueTypeName=`string`,uo.prototype.ValueBufferType=Array,uo.prototype.DefaultInterpolation=Oe,uo.prototype.InterpolantFactoryMethodLinear=void 0,uo.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends no{constructor(e,t,n,r){super(e,t,n,r)}};fo.prototype.ValueTypeName=`vector`;var po=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mo=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ho=new Zt,go=new G,_o=new G,vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;go.setFromMatrixPosition(e.matrixWorld),t.position.copy(go),_o.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_o),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ho,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yo=new G,bo=new Dt,xo=new G,So=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Be,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yo,bo,xo),xo.x===1&&xo.y===1&&xo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,bo,xo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yo,bo,xo),xo.x===1&&xo.y===1&&xo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,bo,xo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Co=new G,wo=new W,To=new W,Eo=class extends So{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Co.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Co.x,Co.y).multiplyScalar(-e/Co.z),Co.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Co.x,Co.y).multiplyScalar(-e/Co.z)}getViewSize(e,t){return this.getViewBounds(e,wo,To),t.subVectors(To,wo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Do=class extends So{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oo=class extends vo{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Oo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ao=-90,jo=1,Mo=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Eo(Ao,jo,e,t);r.layers=this.layers,this.add(r);let i=new Eo(Ao,jo,e,t);i.layers=this.layers,this.add(i);let a=new Eo(Ao,jo,e,t);a.layers=this.layers,this.add(a);let o=new Eo(Ao,jo,e,t);o.layers=this.layers,this.add(o);let s=new Eo(Ao,jo,e,t);s.layers=this.layers,this.add(s);let c=new Eo(Ao,jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},No=class extends Eo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Po=`\\[\\]\\.:\\/`,Fo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Io=`[^\\[\\]\\.:\\/]`,Lo=`[^`+Po.replace(`\\.`,``)+`]`,Ro=`((?:WC+[\\/:])*)`.replace(`WC`,Io),zo=`(WCOD+)?`.replace(`WCOD`,Lo),Bo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Io),Vo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Io),Ho=RegExp(`^`+Ro+zo+Bo+Vo+`$`),Uo=[`material`,`materials`,`bones`,`map`],Wo=class{constructor(e,t,n){let r=n||Go.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Go=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Fo,``)}static parseTrackName(e){let t=Ho.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Uo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Je(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Je(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Je(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Je(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Je(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Je(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Je(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Je(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Je(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Je(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Go.Composite=Wo,Go.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Go.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Go.prototype.GetterByBindingType=[Go.prototype._getValue_direct,Go.prototype._getValue_array,Go.prototype._getValue_arrayElement,Go.prototype._getValue_toArray],Go.prototype.SetterByBindingTypeAndVersioning=[[Go.prototype._setValue_direct,Go.prototype._setValue_direct_setNeedsUpdate,Go.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_array,Go.prototype._setValue_array_setNeedsUpdate,Go.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_arrayElement,Go.prototype._setValue_arrayElement_setNeedsUpdate,Go.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_fromArray,Go.prototype._setValue_fromArray_setNeedsUpdate,Go.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ko=new Zt,qo=class{constructor(e,t,n=0,r=1/0){this.ray=new ai(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ln,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ko.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ko),this}intersectObject(e,t=!0,n=[]){return Yo(e,this,n,t),n.sort(Jo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Yo(e[r],this,n,t);return n.sort(Jo),n}};function Jo(e,t){return e.distance-t.distance}function Yo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Yo(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Xo(e,t,n,r){let i=Zo(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ee:return Math.max(e,16)*Math.max(t,8)/4;case I:case R:return Math.max(e,8)*Math.max(t,8)/2;case te:case ne:case ie:case z:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ae:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Zo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Qo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function $o(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var es={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ts={basic:{uniforms:Pa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:es.meshbasic_vert,fragmentShader:es.meshbasic_frag},lambert:{uniforms:Pa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:es.meshlambert_vert,fragmentShader:es.meshlambert_frag},phong:{uniforms:Pa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:es.meshphong_vert,fragmentShader:es.meshphong_frag},standard:{uniforms:Pa([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:es.meshphysical_vert,fragmentShader:es.meshphysical_frag},toon:{uniforms:Pa([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:es.meshtoon_vert,fragmentShader:es.meshtoon_frag},matcap:{uniforms:Pa([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:es.meshmatcap_vert,fragmentShader:es.meshmatcap_frag},points:{uniforms:Pa([J.points,J.fog]),vertexShader:es.points_vert,fragmentShader:es.points_frag},dashed:{uniforms:Pa([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:es.linedashed_vert,fragmentShader:es.linedashed_frag},depth:{uniforms:Pa([J.common,J.displacementmap]),vertexShader:es.depth_vert,fragmentShader:es.depth_frag},normal:{uniforms:Pa([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:es.meshnormal_vert,fragmentShader:es.meshnormal_frag},sprite:{uniforms:Pa([J.sprite,J.fog]),vertexShader:es.sprite_vert,fragmentShader:es.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:es.background_vert,fragmentShader:es.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:es.backgroundCube_vert,fragmentShader:es.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:es.cube_vert,fragmentShader:es.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:es.equirect_vert,fragmentShader:es.equirect_frag},distance:{uniforms:Pa([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:es.distance_vert,fragmentShader:es.distance_frag},shadow:{uniforms:Pa([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:es.shadow_vert,fragmentShader:es.shadow_frag}};ts.physical={uniforms:Pa([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:es.meshphysical_vert,fragmentShader:es.meshphysical_frag};var ns={r:0,b:0,g:0},rs=new Zt,is=new At;is.set(-1,0,0,0,1,0,0,0,1);function as(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new vi(new wa(1,1,1),new Va({name:`BackgroundCubeMaterial`,uniforms:Na(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(is),l.material.toneMapped=Ft.getTransfer(i.colorSpace)!==Ie,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vi(new Aa(2,2),new Va({name:`BackgroundMaterial`,uniforms:Na(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(i.colorSpace)!==Ie,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ns,La(e)),n.buffers.color.setClear(ns.r,ns.g,ns.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function os(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ss(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ls(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ir,s=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var us=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wa(5,5,5),i=new Va({name:`CubemapFromEquirect`,uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vi(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Mo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ds=256,fs=3,ps=20,ms=256,hs=16,gs=3,_s=new G,vs=new K,ys=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new vi(new wa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_s}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vs));let h=new Mo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Es(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ts(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ds,xt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ds:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bs(e,!1,!1),n=Math.log2(e)-fs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Es()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ts()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ss(),this._integrationMaterial=Cs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ms*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ws());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bs(e,t,n){return new us(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:H,depthBuffer:n})}function xs(e,t,n){return new Va({name:e,uniforms:t,vertexShader:es.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ss(){return xs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ms}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cs(){return xs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ws(){return xs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ps}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ts(){return xs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Es(){return xs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ds(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new us(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Os(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ks(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function As(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function js(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Je(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ms(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Yt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new W(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ns(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ps={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Fs(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Or;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vi(u,d),p=new Do(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xa(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ft.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ps[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Is=new Gt,Ls=new xa(1,1),Rs=new Sa(1),zs=new Yt,Bs=new Xt,Vs=new ba,Hs=[],Us=[],Ws=new Float32Array(16),Gs=new Float32Array(9),Ks=new Float32Array(4);function qs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Hs[i];if(a===void 0&&(a=new Float32Array(i),Hs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Js(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ys(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xs(e,t){let n=Us[t];n===void 0&&(n=new Int32Array(t),Us[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2fv(this.addr,t),Ys(n,t)}}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Js(n,t))return;e.uniform3fv(this.addr,t),Ys(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4fv(this.addr,t),Ys(n,t)}}function tc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Ks.set(r),e.uniformMatrix2fv(this.addr,!1,Ks),Ys(n,r)}}function nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Gs.set(r),e.uniformMatrix3fv(this.addr,!1,Gs),Ys(n,r)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Ws.set(r),e.uniformMatrix4fv(this.addr,!1,Ws),Ys(n,r)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2iv(this.addr,t),Ys(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Js(n,t))return;e.uniform3iv(this.addr,t),Ys(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4iv(this.addr,t),Ys(n,t)}}function cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2uiv(this.addr,t),Ys(n,t)}}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Js(n,t))return;e.uniform3uiv(this.addr,t),Ys(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4uiv(this.addr,t),Ys(n,t)}}function fc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fc(Ls):Is,n.setTexture2D(t||a,i)}function mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bs,i)}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fc(Rs):Vs,n.setTextureCube(t||a,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zs,i)}function _c(e){switch(e){case 5126:return Zs;case 35664:return Qs;case 35665:return $s;case 35666:return ec;case 35674:return tc;case 35675:return nc;case 35676:return rc;case 5124:case 35670:return ic;case 35667:case 35671:return ac;case 35668:case 35672:return oc;case 35669:case 35673:return sc;case 5125:return cc;case 36294:return lc;case 36295:return uc;case 36296:return dc;case 35678:case 36198:case 36298:case 36306:case 35682:return pc;case 35679:case 36299:case 36307:return mc;case 35680:case 36300:case 36308:case 36293:return hc;case 36289:case 36303:case 36311:case 36292:return gc}}function vc(e,t){e.uniform1fv(this.addr,t)}function yc(e,t){let n=qs(t,this.size,2);e.uniform2fv(this.addr,n)}function bc(e,t){let n=qs(t,this.size,3);e.uniform3fv(this.addr,n)}function xc(e,t){let n=qs(t,this.size,4);e.uniform4fv(this.addr,n)}function Sc(e,t){let n=qs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cc(e,t){let n=qs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wc(e,t){let n=qs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tc(e,t){e.uniform1iv(this.addr,t)}function Ec(e,t){e.uniform2iv(this.addr,t)}function Dc(e,t){e.uniform3iv(this.addr,t)}function Oc(e,t){e.uniform4iv(this.addr,t)}function kc(e,t){e.uniform1uiv(this.addr,t)}function Ac(e,t){e.uniform2uiv(this.addr,t)}function jc(e,t){e.uniform3uiv(this.addr,t)}function Mc(e,t){e.uniform4uiv(this.addr,t)}function Nc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fc(Ls):Is;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Pc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bs,a[e])}function Fc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fc(Rs):Vs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ic(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zs,a[e])}function Lc(e){switch(e){case 5126:return vc;case 35664:return yc;case 35665:return bc;case 35666:return xc;case 35674:return Sc;case 35675:return Cc;case 35676:return wc;case 5124:case 35670:return Tc;case 35667:case 35671:return Ec;case 35668:case 35672:return Dc;case 35669:case 35673:return Oc;case 5125:return kc;case 36294:return Ac;case 36295:return jc;case 36296:return Mc;case 35678:case 36198:case 36298:case 36306:case 35682:return Nc;case 35679:case 36299:case 36307:return Pc;case 35680:case 36300:case 36308:case 36293:return Fc;case 36289:case 36303:case 36311:case 36292:return Ic}}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_c(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lc(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Hc(e,t){e.seq.push(t),e.map[t.id]=t}function Uc(e,t,n){let r=e.name,i=r.length;for(Vc.lastIndex=0;;){let a=Vc.exec(r),o=Vc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Hc(n,l===void 0?new Rc(s,e,t):new zc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bc(s),Hc(n,e)),n=e}}}var Wc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Uc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Gc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Kc=37297,qc=0;function Jc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Yc=new At;function Xc(e){Ft._getMatrix(Yc,Ft.workingColorSpace,e);let t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(Ft.getTransfer(e)){case Fe:return[t,`LinearTransferOETF`];case Ie:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Jc(e.getShaderSource(t),r)}return i}function Qc(e,t){let n=Xc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var $c={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function el(e,t){let n=$c[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var tl=new G;function nl(){return Ft.getLuminanceCoefficients(tl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tl.x.toFixed(4)}, ${tl.y.toFixed(4)}, ${tl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function rl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ol).join(`
`)}function il(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function al(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ol(e){return e!==``}function sl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ll=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(e){return e.replace(ll,dl)}function dl(e,t){let n=es[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ul(n)}var fl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pl(e){return e.replace(fl,ml)}function ml(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _l(e){return gl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vl={302:`ENVMAP_MODE_REFRACTION`};function yl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var bl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:bl[e.combine]||`ENVMAP_BLENDING_NONE`}function Sl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_l(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=yl(n),d=xl(n),f=rl(n),p=il(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ol).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ol).join(`
`),g.length>0&&(g+=`
`)):(h=[hl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ol).join(`
`),g=[hl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:es.tonemapping_pars_fragment,n.toneMapping===0?``:el(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,es.colorspace_pars_fragment,Qc(`linearToOutputTexel`,n.outputColorSpace),nl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ol).join(`
`)),o=ul(o),o=sl(o,n),o=cl(o,n),s=ul(s),s=sl(s,n),s=cl(s,n),o=pl(o),s=pl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Gc(i,i.VERTEX_SHADER,v),x=Gc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Zc(i,b,`vertex`),n=Zc(i,x,`fragment`);Je(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Wc(i,m),w=al(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Kc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cl=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tl(e),t.set(e,n)),n}},Tl=class{constructor(e){this.id=Cl++,this.code=e,this.usedTimes=0}};function El(e){return e===1030||e===37490||e===36285}function Dl(e,t,n,r,i,a){let o=new ln,s=new wl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ts[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,z=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?V.length-1:null,envMapSize:L?V[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&El(i.normalMap.format),metalnessMap:z,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Ft.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ts[t];n=Ra.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Sl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ol(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function kl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Al(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||kl),r.length>1&&r.sort(t||Al),i.length>1&&i.sort(t||Al)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ml(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new jl,e.set(t,[i])):n>=r.length?(i=new jl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Pl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Fl=0;function Il(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ll(e){let t=new Nl,n=Pl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Il);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Fl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Rl(e){let t=new Ll(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function zl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Rl(e),t.set(n,[a])):r>=i.length?(a=new Rl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hl=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Ul=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Wl=new Zt,Gl=new G,Kl=new G;function ql(e,t,n){let i=new Pi,a=new W,s=new W,c=new Kt,l=new Wa,u=new Ga,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Va({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Bl,fragmentShader:Vl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Or;y.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vi(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new xa(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new us(a.x),p.map.depthTexture=new Sa(a.x,m)):(p.map=new Jt(a.x,a.y),p.map.depthTexture=new xa(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Gl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Gl),Kl.copy(e.position),Kl.add(Hl[t]),e.up.copy(Ul[t]),e.lookAt(Kl),e.updateMatrixWorld(),n.makeTranslation(-Gl.x,-Gl.y,-Gl.z),Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Wl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Jl(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new Kt().fromArray(R),ne=new Kt().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),z(e.CULL_FACE),de(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ae(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Je(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Je(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Je(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?ae(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?ae(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function _e(t){t?z(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ye(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function V(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function H(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:B,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:V,reset:H}}function Yl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ue(`canvas`)}function O(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Fe:Ft.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),ne(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),ie(e)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function re(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ie(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ee(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let z=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(e,t){let n=f.get(e);if(e.isVideoTexture&&we(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function se(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ge(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ce={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},le={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ue={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function de(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ce[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ce[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ce[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,le[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,le[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ue[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function fe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,L),F(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ae(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&re(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=pe(r.start,t.width,4),c=pe(n.start,t.width,4);r.start<=o+1&&s===c&&pe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function he(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=fe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ft.getPrimaries(Ft.workingColorSpace),n=t.colorSpace===``?null:Ft.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Te(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);de(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&me(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Xo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Xo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ee(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ee(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n){if(t.image.length!==6)return;let r=fe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Ft.getPrimaries(Ft.workingColorSpace),o=t.colorSpace===``?null:Ft.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Te(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);de(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ee(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Se(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ve(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ce(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Se(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Se(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Ce(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Se(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Se(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ye(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?se(t.depthTexture,0):oe(t.depthTexture,0);let o=i.__webglTexture,s=Se(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)ye(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?ye(t.__webglFramebuffer[0],e,0):ye(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ve(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ve(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ft.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Je(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=z;return e>=p.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=oe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?he(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?he(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=se,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&_e(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&be(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,R),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ce(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Se(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ve(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),de(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)_e(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else _e(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),de(o,r),_e(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),de(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)_e(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else _e(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&be(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ce(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(xe.length=0,xe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&xe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,xe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}}function Xl(e,t){function n(n,r=``){let i,a=Ft.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Zl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ql=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Va({vertexShader:Zl,fragmentShader:Ql,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vi(new Aa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new $l,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new W,k=null,A=null,j=new Eo;j.viewport=new Kt;let M=new Eo;M.viewport=new Kt;let N=[j,M],P=new No,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new xa(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null;function ie(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Eo,o.layers.enable(n),o.viewport=new Kt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ca,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let z=new Qo;z.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},tu=new Zt,nu=new At;nu.set(-1,0,0,0,1,0,0,0,1);function ru(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,La(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function iu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var au=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ou=null;function su(){return ou===null&&(ou=new xi(au,16,16,k,g),ou.name=`DFG_LUT`,ou.minFilter=o,ou.magFilter=o,ou.wrapS=t,ou.wrapT=t,ou.generateMipmaps=!1,ou.needsUpdate=!0),ou}var cu=class{constructor(e={}){let{canvas:t=We(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=Pe;let re=0,ie=0,z=null,ae=-1,oe=null,se=new Kt,ce=new Kt,le=null,ue=new K(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Kt(0,0,fe,pe),ve=new Kt(0,0,fe,pe),ye=!1,be=new Pi,xe=new Ii,Se=!1,Ce=!1,we=new Zt,Te=new G,Ee=new Kt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return z===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,Fe,Ie,Le,Re,ze,Ve,He,Ue,Ge,qe,Ye,Ze,Qe,$e,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Je(`WebGLRenderer: `+e.message),e}function it(){je=new Os(B),je.init(),tt=new Xl(B,je),Me=new cs(B,je,e,tt),V=new Jl(B,je),Me.reversedDepthBuffer&&h&&V.buffers.depth.setReversed(!0),ee=B.createFramebuffer(),te=B.createFramebuffer(),ne=B.createFramebuffer(),Ne=new js(B),H=new Ol,Fe=new Yl(B,je,V,H,Me,tt,Ne),Ie=new Ds(I),Le=new $o(B),nt=new os(B,Le),Re=new ks(B,Le,Ne,nt),ze=new Ns(B,Re,Le,nt,Ne),Qe=new Ms(B,Me,Fe),qe=new ls(H),Ve=new Dl(I,Ie,je,Me,nt,qe),He=new ru(I,H),Ue=new Ml,Ge=new zl(je),Ze=new as(I,Ie,V,ze,x,s),Ye=new ql(I,ze,Me),rt=new iu(B,Ne,Me,V),$e=new ss(B,je,Ne),et=new As(B,je,Ne),Ne.programs=Ve.programs,I.capabilities=Me,I.extensions=je,I.properties=H,I.renderLists=Ue,I.shadowMap=Ye,I.state=V,I.info=Ne}S!==1009&&(F=new Fs(S,t.width,t.height,o,r,i));let at=new eu(I,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){at.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Je(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=C.has(t)}if(e){let e=z.texture.type,t=w.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Ze.dispose(),Ue.dispose(),Ge.dispose(),Fe.dispose(),H.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),nt.dispose(),rt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),Ke(`WebGLRenderer: Context Lost.`),L=!0}function st(){Ke(`WebGLRenderer: Context Restored.`),L=!1;let e=Ne.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),Ne.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){Je(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),H.remove(e)}function dt(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Le.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),Se===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),M=Ge.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Ce=this.localClippingEnabled,Se=qe.init(this.clippingPlanes,Ce),Se===!0&&qe.setGlobalState(this.clippingPlanes,t),R!==null&&Ye.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),M=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Qo;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Je(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=F!==null&&(z===null||n)&&F.begin(I,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,z),M=Ge.get(e,P.length),M.init(t),M.state.textureUnits=Fe.getTextureUnits(),P.push(M),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,Be,t.reversedDepth),Ce=this.localClippingEnabled,Se=qe.init(this.clippingPlanes,Ce),k=Ue.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,I.sortObjects)}vt(e,t,0,I.sortObjects),k.finish(),R!==null&&R.updateLights(M.state.lightsArray),I.sortObjects===!0&&k.sort(he,ge),Oe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Oe&&Ze.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&qe.beginShadows();let i=M.state.shadowsArray;if(Ye.render(i,e,t),Se===!0&&qe.endShadows(),(r&&F.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Oe&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Oe&&Ze.render(e),yt(k,e,t)}z!==null&&ie===0&&(Fe.updateMultisampleRenderTarget(z),Fe.updateRenderTargetMipmap(z)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),nt.resetDefaultState(),ae=-1,oe=null,P.pop(),P.length>0?(M=P[P.length-1],Fe.setTextureUnits(M.state.textureUnits),Se===!0&&qe.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,R!==null&&R.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ze.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Se===!0&&qe.setGlobalState(I.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(ue),de=I.getClearAlpha(),de<1&&I.setClearColor(0xffffff,.5),I.clear(),Oe&&Ze.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Se===!0&&qe.setGlobalState(I.clippingPlanes,r),xt(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(ue,de),p!==void 0&&(r.viewport=p),I.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return W(e,s),d}else s.uniforms=Ve.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),W(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Wc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function W(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=De),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ft.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=M.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===ae;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ae&&(ae=r.id,w=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Fe),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Fe),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Fe),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Fe)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,Fe),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,Fe),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,Fe));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=su()),w){if(E.setValue(B,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Ot(O,T),a&&r.fog===!0&&He.refreshFogUniforms(O,a),He.refreshMaterialUniforms(O,r,me,pe,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Wc.upload(B,Et(v),O,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Wc.upload(B,Et(v),O,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=ee),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function At(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=z===null?null:H.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=z===null?null:H.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,te),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ie=0,z=null,V.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}},lu=e=>e;function uu(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var du=e=>typeof e==`string`?uu(e):e>>>0,fu=class{nextFloat(){return this.nextUint32()/4294967296}nextInt(e,t){if(t<e)throw RangeError(`nextInt: max (${t}) < min (${e})`);return e+Math.floor(this.nextFloat()*(t-e+1))}nextRange(e,t){return e+this.nextFloat()*(t-e)}chance(e){return this.nextFloat()<e}},pu=(e,t)=>(e<<t|e>>>32-t)>>>0,mu=class e extends fu{s0;s1;s2;s3;constructor(e){super();let t=du(e),n=()=>{t=t+0x9e3779b9>>>0;let e=t;return e=Math.imul(e^e>>>16,569420461),e=Math.imul(e^e>>>15,0x735a2d97),(e^e>>>15)>>>0};this.s0=n(),this.s1=n(),this.s2=n(),this.s3=n()}nextUint32(){let e=Math.imul(pu(Math.imul(this.s1,5)>>>0,7),9)>>>0,t=this.s1<<9>>>0;return this.s2=(this.s2^this.s0)>>>0,this.s3=(this.s3^this.s1)>>>0,this.s1=(this.s1^this.s2)>>>0,this.s0=(this.s0^this.s3)>>>0,this.s2=(this.s2^t)>>>0,this.s3=pu(this.s3,11),e}fork(t){return new e((this.nextUint32()^Math.imul(t,0x9e3779b1))>>>0)}};function hu(e){return new mu(e)}var gu=class{simHz;tickSeconds;maxFrameSeconds;maxTicksPerFrame;accumulator=0;ticks=0;lastTicksThisFrame=0;constructor(e={}){if(this.simHz=e.simHz??20,!(this.simHz>0))throw RangeError(`simHz must be > 0`);this.tickSeconds=1/this.simHz,this.maxFrameSeconds=e.maxFrameSeconds??.25,this.maxTicksPerFrame=e.maxTicksPerFrame??8}get tick(){return this.ticks}get alpha(){return Math.min(1,this.accumulator/this.tickSeconds)}get stats(){return{totalTicks:this.ticks,ticksThisFrame:this.lastTicksThisFrame}}advance(e,t){let n=Math.max(0,Math.min(e,this.maxFrameSeconds));this.accumulator+=n;let r=0;for(;this.accumulator+1e-9>=this.tickSeconds&&r<this.maxTicksPerFrame;)t(this.tickSeconds,this.ticks),this.ticks++,r++,this.accumulator-=this.tickSeconds,this.accumulator<0&&(this.accumulator=0);return r===this.maxTicksPerFrame&&this.accumulator>=this.tickSeconds&&(this.accumulator%=this.tickSeconds),this.lastTicksThisFrame=r,r}reset(){this.accumulator=0,this.ticks=0,this.lastTicksThisFrame=0}},Y=function(e){return e[e.DeepOcean=0]=`DeepOcean`,e[e.Ocean=1]=`Ocean`,e[e.ShallowWater=2]=`ShallowWater`,e[e.Beach=3]=`Beach`,e[e.Grassland=4]=`Grassland`,e[e.Forest=5]=`Forest`,e[e.Rainforest=6]=`Rainforest`,e[e.Savanna=7]=`Savanna`,e[e.Desert=8]=`Desert`,e[e.Steppe=9]=`Steppe`,e[e.Taiga=10]=`Taiga`,e[e.Tundra=11]=`Tundra`,e[e.Snow=12]=`Snow`,e[e.Rock=13]=`Rock`,e[e.Mountain=14]=`Mountain`,e[e.Wetland=15]=`Wetland`,e[e.Farmland=16]=`Farmland`,e[e.LunarRegolith=32]=`LunarRegolith`,e[e.LunarHighland=33]=`LunarHighland`,e[e.MarsDust=34]=`MarsDust`,e[e.MarsRock=35]=`MarsRock`,e[e.MarsPolarIce=36]=`MarsPolarIce`,e}({});function _u(e,t,n=1,r=0){let i=e*t;return{width:e,depth:t,tileSize:n,seaLevel:r,heights:new Float32Array(i),biomeIds:new Uint8Array(i),moisture:new Float32Array(i),slope:new Float32Array(i),waterBodyId:new Uint16Array(i)}}var vu=.5*(Math.sqrt(3)-1),yu=(3-Math.sqrt(3))/6,bu=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]),xu=class{perm=new Uint8Array(512);constructor(e){let t=typeof e==`object`?e:hu(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=t.nextInt(0,e),i=n[e];n[e]=n[r],n[r]=i}for(let e=0;e<512;e++)this.perm[e]=n[e&255]}noise(e,t){let n=this.perm,r=(e+t)*vu,i=Math.floor(e+r),a=Math.floor(t+r),o=(i+a)*yu,s=e-(i-o),c=t-(a-o),l=+(s>c),u=s>c?0:1,d=s-l+yu,f=c-u+yu,p=s-1+2*yu,m=c-1+2*yu,h=i&255,g=a&255,_=0,v=.5-s*s-c*c;if(v>0){let e=(n[h+n[g]]&7)*2;v*=v,_+=v*v*(bu[e]*s+bu[e+1]*c)}let y=.5-d*d-f*f;if(y>0){let e=(n[h+l+n[g+u]]&7)*2;y*=y,_+=y*y*(bu[e]*d+bu[e+1]*f)}let b=.5-p*p-m*m;if(b>0){let e=(n[h+1+n[g+1]]&7)*2;b*=b,_+=b*b*(bu[e]*p+bu[e+1]*m)}return 70*_}fbm(e,t,n=5,r=2,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise(e*o+l*17.3,t*o-l*9.1),c+=a,a*=i,o*=r;return s/c}ridged(e,t,n=5){let r=.5,i=1,a=0,o=0,s=1;for(let c=0;c<n;c++){let n=1-Math.abs(this.noise(e*i+c*31.7,t*i+c*5.3));n*=n*s,s=Math.min(1,Math.max(0,n*2)),a+=n*r,o+=r,r*=.5,i*=2}return a/o}},Su=1,Cu=2,wu=4,Tu=8,Eu=e=>(e.heights?Su:0)|(e.biomes?Cu:0)|(e.water?wu:0)|(e.occupancy?Tu:0),Du=class{chunksX;chunksZ;bits;ring;head=0;count=0;constructor(e,t){this.chunksX=e,this.chunksZ=t,this.bits=new Uint8Array(e*t),this.ring=new Int32Array(e*t)}get size(){return this.count}markDirty(e,t){let{cx:n,cz:r}=e;if(n<0||r<0||n>=this.chunksX||r>=this.chunksZ)return;let i=Eu(t);i===0&&(i=Su);let a=r*this.chunksX+n;this.bits[a]===0&&(this.ring[(this.head+this.count)%this.ring.length]=a,this.count++),this.bits[a]=this.bits[a]|i}markTileDirty(e,t,n){this.markDirty({cx:Math.floor(e/32),cz:Math.floor(t/32)},n)}markRadiusDirty(e,t,n,r){let i=n+1,a=Math.max(0,Math.floor((e-i)/32)),o=Math.min(this.chunksX-1,Math.floor((e+i)/32)),s=Math.max(0,Math.floor((t-i)/32)),c=Math.min(this.chunksZ-1,Math.floor((t+i)/32));for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)this.markDirty({cx:t,cz:e},r)}isDirty(e,t){return e>=0&&t>=0&&e<this.chunksX&&t<this.chunksZ&&this.bits[t*this.chunksX+e]!==0}pop(){if(this.count===0)return;let e=this.ring[this.head];this.head=(this.head+1)%this.ring.length,this.count--;let t=this.bits[e];return this.bits[e]=0,{coord:{cx:e%this.chunksX,cz:Math.floor(e/this.chunksX)},flags:{heights:(t&Su)!==0,biomes:(t&Cu)!==0,water:(t&wu)!==0,occupancy:(t&Tu)!==0}}}drain(){let e=[];for(let t=this.pop();t;t=this.pop())e.push(t);return e}drainBudget(e,t){let n=[],r=t();for(;this.count>0&&(n.push(this.pop()),!(t()-r>=e)););return n}clear(){this.bits.fill(0),this.head=0,this.count=0}},Ou=class{body;data;chunksX;chunksZ;minSeaTiles;waterSurface;waterClass;waterDepth;shoreWetness;waterDistance;dirty;bodies=new Map;events=[];tick=0;queue;constructor(e){this.body=e.body??`earth`,this.chunksX=e.chunksX,this.chunksZ=e.chunksZ,this.minSeaTiles=e.minSeaTiles??200;let t=e.chunksX*32,n=e.chunksZ*32,r=t*n;this.data=_u(t,n,e.tileSize??1,e.seaLevel??0),this.waterSurface=new Float32Array(r),this.waterClass=new Uint8Array(r),this.waterDepth=new Float32Array(r),this.shoreWetness=new Float32Array(r),this.waterDistance=new Uint8Array(r),this.dirty=new Du(e.chunksX,e.chunksZ),this.queue=new Int32Array(r)}get width(){return this.data.width}get depth(){return this.data.depth}get waterBodies(){return this.bodies}tileIndex(e,t){return e<0||t<0||e>=this.data.width||t>=this.data.depth?-1:(t|0)*this.data.width+(e|0)}chunkOf(e,t){return{cx:Math.floor(e/32),cz:Math.floor(t/32)}}heightAt(e,t){let n=this.data.width,r=this.data.depth,i=e<0?0:e>=n?n-1:e|0,a=t<0?0:t>=r?r-1:t|0;return this.data.heights[a*n+i]}sampleHeight(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=this.heightAt(n,r),s=this.heightAt(n+1,r),c=this.heightAt(n,r+1),l=this.heightAt(n+1,r+1);return(o+(s-o)*i)*(1-a)+(c+(l-c)*i)*a}recomputeSlope(){let{width:e,depth:t,heights:n,slope:r,tileSize:i}=this.data,a=1/(2*i);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=(this.heightAt(t+1,n)-this.heightAt(t-1,n))*a,o=(this.heightAt(t,n+1)-this.heightAt(t,n-1))*a;r[n*e+t]=Math.sqrt(i*i+o*o)}}rebuildWaterBodies(){let{width:e,depth:t,heights:n,seaLevel:r,waterBodyId:i}=this.data,a=e*t,o=this.waterClass,s=this.waterSurface;for(let e=0;e<a;e++){let t=n[e],i=o[e];(i===2||i===3)&&t<s[e]-.01||(t<r?(o[e]=1,s[e]=r):(o[e]=0,s[e]=t))}i.fill(0),this.bodies.clear();let c=this.queue,l=1;for(let n=0;n<a;n++){let r=o[n];if(r===0||i[n]!==0)continue;let a=l<65535?l++:65535,u=0,d=0,f=0,p=!1,m=0;for(c[d++]=n,i[n]=a;u<d;){let n=c[u++];f++,m+=s[n];let l=n%e,h=(n-l)/e;(l===0||h===0||l===e-1||h===t-1)&&(p=!0),l>0&&o[n-1]===r&&i[n-1]===0&&(i[n-1]=a,c[d++]=n-1),l<e-1&&o[n+1]===r&&i[n+1]===0&&(i[n+1]=a,c[d++]=n+1),h>0&&o[n-e]===r&&i[n-e]===0&&(i[n-e]=a,c[d++]=n-e),h<t-1&&o[n+e]===r&&i[n+e]===0&&(i[n+e]=a,c[d++]=n+e)}let h;h=r===3?`river`:r===1&&p?f>=this.minSeaTiles*4?`ocean`:`sea`:f>=30?`lake`:`pond`;let g=this.bodies.get(a);g?g.areaTiles+=f:this.bodies.set(a,{id:a,kind:h,areaTiles:f,surfaceLevel:m/f,connectsToOcean:r===1&&p,navigable:h!==`river`&&h!==`pond`&&f>=this.minSeaTiles})}this.recomputeWaterDerived()}recomputeWaterDerived(){let{width:e,depth:t,heights:n}=this.data,r=e*t,i=this.waterDistance,a=this.queue,o=0,s=0;for(let e=0;e<r;e++){let t=this.waterClass[e]!==0;this.waterDepth[e]=t?Math.max(0,this.waterSurface[e]-n[e]):0,t?(i[e]=0,a[o++]=e):i[e]=255}for(;s<o;){let n=a[s++],r=i[n]+1;if(r>=255)continue;let c=n%e,l=(n-c)/e;c>0&&i[n-1]>r&&(i[n-1]=r,a[o++]=n-1),c<e-1&&i[n+1]>r&&(i[n+1]=r,a[o++]=n+1),l>0&&i[n-e]>r&&(i[n-e]=r,a[o++]=n-e),l<t-1&&i[n+e]>r&&(i[n+e]=r,a[o++]=n+e)}for(let e=0;e<r;e++){let t=i[e];if(t===0){this.shoreWetness[e]=1;continue}let r=Math.max(0,n[e]-this.data.seaLevel);this.shoreWetness[e]=Math.exp(-(t-1)/2.2)*Math.max(0,1-r*.12)}}applyBrush(e,t,n,r){let{width:i,depth:a,heights:o}=this.data,s=Math.max(0,Math.floor(e-n)),c=Math.min(i-1,Math.ceil(e+n)),l=Math.max(0,Math.floor(t-n)),u=Math.min(a-1,Math.ceil(t+n));for(let a=l;a<=u;a++)for(let l=s;l<=c;l++){let s=Math.hypot(l-e,a-t)/n;if(s>=1)continue;let c=.5+.5*Math.cos(Math.PI*s);o[a*i+l]=o[a*i+l]+r*c}this.recomputeSlope(),this.rebuildWaterBodies(),this.dirty.markRadiusDirty(e,t,n,{heights:!0,water:!0,biomes:!0});let d=[],f=n+1;for(let n=Math.floor((t-f)/32);n<=Math.floor((t+f)/32);n++)for(let t=Math.floor((e-f)/32);t<=Math.floor((e+f)/32);t++)t>=0&&n>=0&&t<this.chunksX&&n<this.chunksZ&&d.push({cx:t,cz:n});let p={chunks:d};this.events.push({type:`terrain:chunk-dirty`,tick:this.tick++,payload:p})}drainEvents(){let e=this.events;return this.events=[],e}},ku=e=>e<0?0:e>1?1:e,Au=(e,t,n)=>{let r=ku((n-e)/(t-e));return r*r*(3-2*r)};function ju(e){let t=typeof e.seed==`string`?uu(e.seed):e.seed>>>0,n=e.chunksX??8,r=e.chunksZ??8,i=e.heightScale??28,a=e.oceanDepth??14,o=new Ou({body:e.body??`earth`,chunksX:n,chunksZ:r,tileSize:e.tileSize??1,seaLevel:e.seaLevel??0,...e.minSeaTiles===void 0?{}:{minSeaTiles:e.minSeaTiles}}),s=o.data,{width:c,depth:l,heights:u}=s,d=s.seaLevel,f=c*l,p=hu(t),m=new xu(p.fork(1)),h=new xu(p.fork(2)),g=new xu(p.fork(3)),_=new xu(p.fork(4)),v=[],y=p.nextInt(2,4);for(let e=0;e<y;e++)v.push({x:p.nextRange(.22,.78),z:p.nextRange(.22,.78),r:p.nextRange(.2,.34),s:p.nextRange(.8,1.1)});let b=p.nextInt(3,7);for(let e=0;e<b;e++)v.push({x:p.nextRange(.1,.9),z:p.nextRange(.1,.9),r:p.nextRange(.05,.1),s:p.nextRange(.6,.9)});let x=.0125;for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=t/c,r=e/l,o=h.fbm(t*x*.7,e*x*.7,3)*.08,s=h.fbm(t*x*.7+50,e*x*.7+50,3)*.08,f=0;for(let e of v){let t=Math.hypot(n+o-e.x,r+s-e.z)/e.r;f=Math.max(f,e.s*(1-Au(.35,1.15,t)))}let p=Au(0,.1,Math.min(n,1-n,r,1-r)),_=m.fbm((t+o*300)*x,(e+s*300)*x,6),y=(f*.95-.42+_*.42)*p-(1-p)*.5;if(y>0){let n=g.ridged(t*x*1.3,e*x*1.3,5),r=Au(.05,.45,g.fbm(t*x*.5+99,e*x*.5-37,3)*.5+.5);y=y**1.25*.75+n*r*Au(0,.25,y)*.85,u[e*c+t]=d+y*i}else u[e*c+t]=d+Math.max(-1,y/.5)*a}let S=1.1*s.tileSize;for(let e=0;e<5;e++)for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++){let n=e*c+t,r=u[n],i=0,a=-1,o=[n-1,n+1,n-c,n+c];for(let e of o){let t=r-u[e];t>i&&(i=t,a=e)}if(a>=0&&i>S){let e=(i-S)*.4;u[n]=r-e,u[a]=u[a]+e}}let C=e.erosionDroplets??Math.floor(f*.5),w=p.fork(5),T=.05;for(let e=0;e<C;e++){let e=w.nextRange(1,c-2),t=w.nextRange(1,l-2),n=0,r=0,i=1,a=1,s=0;for(let f=0;f<36;f++){let f=e|0,p=t|0;if(f<1||p<1||f>=c-2||p>=l-2)break;let m=e-f,h=t-p,g=p*c+f,_=u[g],v=u[g+1],y=u[g+c],b=u[g+c+1];if(_<d-1)break;let x=(v-_)*(1-h)+(b-y)*h,S=(y-_)*(1-m)+(b-v)*m,C=_*(1-m)*(1-h)+v*m*(1-h)+y*(1-m)*h+b*m*h;n=n*T-x*.95,r=r*T-S*.95;let w=Math.hypot(n,r);if(w<1e-6)break;n/=w,r/=w,e+=n,t+=r;let E=e|0,D=t|0;if(E<1||D<1||E>=c-2||D>=l-2)break;let O=o.sampleHeight(e,t)-C,k=Math.max(-O*i*a*4,.01),A=(1-m)*(1-h),j=m*(1-h),M=(1-m)*h,N=m*h;if(s>k||O>0){let e=O>0?Math.min(O,s):(s-k)*.3;s-=e,u[g]=_+e*A,u[g+1]=v+e*j,u[g+c]=y+e*M,u[g+c+1]=b+e*N}else{let e=Math.min((k-s)*.3,-O);s+=e,u[g]=_-e*A,u[g+1]=v-e*j,u[g+c]=y-e*M,u[g+c+1]=b-e*N}i=Math.sqrt(Math.max(0,i*i-O*4)),a*=.98}}let E=new Float32Array(f);for(let e=0;e<2;e++){for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)n+=o.heightAt(t+i,e+r)*(i===0&&r===0?4:i===0||r===0?2:1);E[e*c+t]=n/16}let t=e===0?.35:.6;for(let e=0;e<f;e++)u[e]=u[e]*t+E[e]*(1-t)}let D=new Float32Array(f),O=new Int32Array(f).fill(-1),k=new Int32Array(f),A=new Uint8Array(f),j=new Mu(f,D);for(let e=0;e<f;e++){let t=e%c,n=(e-t)/c;(u[e]<d||t===0||n===0||t===c-1||n===l-1)&&(D[e]=u[e],A[e]=1,j.push(e))}let M=0;for(;j.size>0;){let e=j.pop();k[M++]=e;let t=e%c,n=(e-t)/c;for(let r=0;r<4;r++){let i=t+(r===0?-1:+(r===1)),a=n+(r===2?-1:+(r===3));if(i<0||a<0||i>=c||a>=l)continue;let o=a*c+i;A[o]||(A[o]=1,D[o]=Math.max(u[o],D[e]+.001),O[o]=e,j.push(o))}}let N=new Float32Array(f).fill(1);for(let e=M-1;e>=0;e--){let t=k[e],n=O[t];n>=0&&(N[n]=N[n]+N[t])}let P=o.waterClass,F=o.waterSurface;for(let e=0;e<f;e++)u[e]<d?(P[e]=1,F[e]=d):(P[e]=0,F[e]=u[e]);let I=new Int32Array(f).fill(-1),L=new Int32Array(f);for(let e=0;e<f;e++){if(I[e]!==-1||P[e]!==0||D[e]-u[e]<.05)continue;let t=0,n=0,r=0,i=0;for(L[n++]=e,I[e]=e;t<n;){let a=L[t++];r=Math.max(r,D[a]-u[a]),i=Math.max(i,D[a]);let o=a%c,s=(a-o)/c,d=[o>0?a-1:-1,o<c-1?a+1:-1,s>0?a-c:-1,s<l-1?a+c:-1];for(let t of d)t<0||I[t]!==-1||P[t]!==0||D[t]-u[t]<.05||(I[t]=e,L[n++]=t)}let a=n>=12&&r>.6;for(let e=0;e<n;e++){let t=L[e];a?(P[t]=2,F[t]=i):(u[t]=D[t],F[t]=u[t])}}let R=new Uint8Array(f),ee=e.riverThreshold??Math.max(40,Math.floor(f/360));for(let e=0;e<M;e++){let t=k[e];if(P[t]!==0||N[t]<ee)continue;let n=Math.min(2.2,.35+.3*Math.log2(N[t]/ee+1)),r=Math.max(D[t],u[t]),i=Math.min(u[t],r-n);u[t]=Math.max(i,d-.5),F[t]=Math.max(u[t]+.15,r-n*.35);let a=O[t];if(a>=0&&P[a]!==0&&(F[t]=Math.max(F[t],F[a])),P[t]=3,R[t]=1,N[t]>ee*6){let e=t%c,n=(t-e)/c,r=[e>0?t-1:-1,e<c-1?t+1:-1,n>0?t-c:-1,n<l-1?t+c:-1];for(let e of r)e>=0&&P[e]===0&&(u[e]=Math.min(u[e],F[t]+.25))}}for(let e=0;e<f;e++)P[e]===3&&F[e]<=d+.05&&(P[e]=1,F[e]=d);o.recomputeSlope(),o.rebuildWaterBodies();let te=new Uint8Array(f).fill(255);{let e=0,t=0;for(let e=0;e<f;e++)P[e]===1&&(te[e]=0,L[t++]=e);for(;e<t;){let n=L[e++],r=te[n]+1;if(r>20)continue;let i=n%c,a=(n-i)/c,o=[i>0?n-1:-1,i<c-1?n+1:-1,a>0?n-c:-1,a<l-1?n+c:-1];for(let e of o)e>=0&&te[e]>r&&(te[e]=r,L[t++]=e)}}let ne=new Float32Array(f),{moisture:re,slope:ie,biomeIds:z}=s,ae=o.waterDistance;for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*c+t,r=Math.max(0,u[n]-d),a=ku(1.02-Math.abs(e/l-.5)*2*.85-r/i*.65+_.fbm(t*.012,e*.012,3)*.12);ne[n]=a;let s=ku(.42+_.fbm(t*.009+200,e*.009-70,4)*.38+.38*Math.exp(-ae[n]/9)+(R[n]?.2:0)-r/i*.15);re[n]=s;let f=P[n],p;if(f!==0){let e=o.waterDepth[n];p=f===3?Y.ShallowWater:e>8?Y.DeepOcean:e>2.5?Y.Ocean:Y.ShallowWater}else p=r>i*.85||a<.1&&r>2?Y.Snow:ie[n]>1.75?Y.Rock:r>i*.55?Y.Mountain:r<1.1&&te[n]<=3&&ie[n]<.6?Y.Beach:a<.2?Y.Tundra:a<.36?s>.45?Y.Taiga:Y.Tundra:s>.86&&ie[n]<.12?Y.Wetland:a>.74?s<.28?Y.Desert:s<.5?Y.Savanna:s>.7?Y.Rainforest:Y.Forest:s<.3?Y.Steppe:s<.55?Y.Grassland:Y.Forest;z[n]=p}return{seed:t,terrain:o,riverMask:R,flow:N,temperature:ne,heightScale:i}}var Mu=class{key;items;size=0;constructor(e,t){this.key=t,this.items=new Int32Array(e)}push(e){let t=this.items,n=this.key,r=this.size++;t[r]=e;let i=n[e];for(;r>0;){let e=r-1>>1,a=t[e];if(n[a]<=i)break;t[r]=a,r=e}t[r]=e}pop(){let e=this.items,t=this.key,n=e[0],r=e[--this.size];if(this.size>0){let n=0,i=t[r];for(;;){let r=n*2+1;if(r>=this.size)break;let a=r+1,o=a<this.size&&t[e[a]]<t[e[r]]?a:r;if(t[e[o]]>=i)break;e[n]=e[o],n=o}e[n]=r}return n}},X={NONE:0,BUILDING:1,ROAD:2,BRIDGE:4,DOCK:8,FARM:16,WATER:32,STEEP:64},Nu=X.BUILDING|X.ROAD|X.BRIDGE|X.DOCK|X.FARM,Pu=[[0,-1],[1,0],[0,1],[-1,0]];function Fu(e){return!Array.isArray(e)}function Iu(e){if(!Fu(e))return e.slice();let t=[];for(let n=e.z;n<e.z+e.depth;n++)for(let r=e.x;r<e.x+e.width;r++)t.push({x:r,z:n});return t}var Lu=class{width;depth;tileSize;seaLevel;minSeaTiles;minDockSpacingTiles;steepSlope;occupancyMask;ownerId;slope;waterBodyId;waterBodyAreas;waterBodyKinds;heights;waterSurface;constructor(e,t={}){let n=e.data,r=n.width,i=n.depth,a=r*i;this.width=r,this.depth=i,this.tileSize=n.tileSize,this.seaLevel=n.seaLevel,this.minSeaTiles=t.minSeaTiles??200,this.minDockSpacingTiles=t.minDockSpacingTiles??6,this.steepSlope=t.steepSlope??1.6,this.occupancyMask=new Uint16Array(a),this.ownerId=new Int32Array(a).fill(-1),this.slope=new Float32Array(a),this.waterBodyId=new Int32Array(a).fill(-1),this.heights=new Float32Array(n.heights),this.waterSurface=new Float32Array(a);let o=!1;for(let e=0;e<a;e++)if(n.slope[e]!==0){o=!0;break}o?this.slope.set(n.slope):this.computeSlope();let s=new Map,c=new Map,l=!1;for(let e=0;e<a;e++)if(n.waterBodyId[e]!==0){l=!0;break}if(l){for(let e=0;e<a;e++){let t=n.waterBodyId[e];t!==0&&(this.waterBodyId[e]=t,s.set(t,(s.get(t)??0)+1))}if(e.waterBodies)for(let[t,n]of e.waterBodies)s.has(t)&&c.set(t,n.kind)}else this.floodFillWater(s);this.waterBodyAreas=s,this.waterBodyKinds=c;for(let t=0;t<a;t++){let n=this.waterBodyId[t]!==-1,r=this.heights[t];this.waterSurface[t]=n?Math.max(r,e.waterSurface?e.waterSurface[t]:this.seaLevel):r;let i=X.NONE;n&&(i|=X.WATER),this.slope[t]>this.steepSlope&&(i|=X.STEEP),this.occupancyMask[t]=i}}computeSlope(){let e=this.width,t=this.depth,n=1/(2*this.tileSize);for(let r=0;r<t;r++)for(let t=0;t<e;t++){let i=(this.heightAt(t+1,r)-this.heightAt(t-1,r))*n,a=(this.heightAt(t,r+1)-this.heightAt(t,r-1))*n;this.slope[r*e+t]=Math.sqrt(i*i+a*a)}}floodFillWater(e){let t=this.width,n=this.depth,r=t*n,i=new Int32Array(r),a=1;for(let o=0;o<r;o++){if(this.waterBodyId[o]!==-1||!(this.heights[o]<this.seaLevel))continue;let r=a++,s=0,c=0,l=0;for(i[c++]=o,this.waterBodyId[o]=r;s<c;){let e=i[s++];l++;let a=e%t,o=(e-a)/t;for(let[e,s]of Pu){let l=a+e,u=o+s;if(l<0||u<0||l>=t||u>=n)continue;let d=u*t+l;this.waterBodyId[d]===-1&&this.heights[d]<this.seaLevel&&(this.waterBodyId[d]=r,i[c++]=d)}}e.set(r,l)}}inBounds(e,t){return Number.isInteger(e)&&Number.isInteger(t)&&e>=0&&t>=0&&e<this.width&&t<this.depth}index(e,t){return this.inBounds(e,t)?t*this.width+e:-1}getMask(e,t){let n=this.index(e,t);return n<0?0:this.occupancyMask[n]}hasFlag(e,t,n){return(this.getMask(e,t)&n)!==0}getOwner(e,t){let n=this.index(e,t);return n<0?-1:this.ownerId[n]}getSlope(e,t){let n=this.index(e,t);return n<0?1/0:this.slope[n]}getWaterBodyId(e,t){let n=this.index(e,t);return n<0?-1:this.waterBodyId[n]}getWaterBodyArea(e){return this.waterBodyAreas.get(e)??0}isWater(e,t){return this.hasFlag(e,t,X.WATER)}isNavigableBody(e,t=this.minSeaTiles){if(e===-1)return!1;let n=this.waterBodyKinds.get(e);return n===`river`||n===`pond`?!1:this.getWaterBodyArea(e)>=t}heightAt(e,t){let n=e<0?0:e>=this.width?this.width-1:e|0,r=t<0?0:t>=this.depth?this.depth-1:t|0;return this.heights[r*this.width+n]}sampleHeight(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=this.heightAt(n,r),s=this.heightAt(n+1,r),c=this.heightAt(n,r+1),l=this.heightAt(n+1,r+1);return(o+(s-o)*i)*(1-a)+(c+(l-c)*i)*a}tileToWorld(e,t){return{x:e*this.tileSize,y:this.sampleHeight(e,t),z:t*this.tileSize}}worldToTile(e,t){return{x:Math.round(e/this.tileSize),z:Math.round(t/this.tileSize)}}canReserveFootprint(e,t,n={}){if(!Ru(t))return!1;let r=Iu(e);if(r.length===0)return!1;let i=t===X.BRIDGE,a=(t===X.ROAD||i)&&(n.allowSameFlag??!0),o=i||(n.allowWater??!1),s=i||(n.ignoreSteep??!1),c=new Set;for(let e of r){let n=this.index(e.x,e.z);if(n<0||c.has(n))return!1;c.add(n);let r=this.occupancyMask[n];if((r&(Nu&~(a?t:0)))!==0||!o&&(r&X.WATER)!==0||!s&&(r&X.STEEP)!==0)return!1}return!0}reserveFootprint(e,t,n,r={}){if(!this.canReserveFootprint(e,t,r))return!1;for(let r of Iu(e)){let e=r.z*this.width+r.x,i=this.occupancyMask[e];(i&t)===0&&(this.occupancyMask[e]=i|t,this.ownerId[e]=n)}return!0}releaseFootprint(e,t,n){let r=t&Nu,i=0;for(let t of Iu(e)){let e=this.index(t.x,t.z);if(e<0)continue;let a=this.occupancyMask[e];if((a&r)===0||n!==void 0&&this.ownerId[e]!==n)continue;let o=a&~r;this.occupancyMask[e]=o,(o&Nu)===0&&(this.ownerId[e]=-1),i++}return i}seaDirection(e,t,n=this.minSeaTiles){let r=null;for(let[i,a]of Pu){let o=this.getWaterBodyId(e+i,t+a);if(!this.isNavigableBody(o,n))continue;let s=this.getWaterBodyArea(o);(!r||s>r.areaTiles)&&(r={dx:i,dz:a,angle:Math.atan2(i,a),waterBodyId:o,areaTiles:s})}return r}canPlaceDock(e,t,n={}){let r=this.index(e,t);if(r<0||(this.occupancyMask[r]&(Nu|X.WATER|X.STEEP))!==0||!this.seaDirection(e,t,n.minSeaTiles??this.minSeaTiles))return!1;let i=n.minDockSpacingTiles??this.minDockSpacingTiles,a=Math.ceil(i);for(let n=t-a;n<=t+a;n++)for(let r=e-a;r<=e+a;r++)if(this.hasFlag(r,n,X.DOCK)&&Math.hypot(r-e,n-t)<i)return!1;return!0}tilesWithFlag(e){let t=[];for(let n=0;n<this.occupancyMask.length;n++)(this.occupancyMask[n]&e)!==0&&t.push({x:n%this.width,z:Math.floor(n/this.width)});return t}};function Ru(e){return e!==0&&(e&Nu)===e&&!(e&e-1)}var zu={dirt:0,cobble:1,asphalt:2},Bu=[`dirt`,`cobble`,`asphalt`];function Vu(e){return e>=7?`asphalt`:e>=4?`cobble`:`dirt`}var Hu={dirt:.7,cobble:.8,asphalt:.9};function Uu(e){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].z-e[n-1].z);return t}var Wu=class e{nodes=new Map;edges=new Map;anchors=new Set;tileSize;adj=new Map;nextEdge=0;constructor(e=1){this.tileSize=e}addNode(e,t=!1){return this.nodes.has(e.id)||(this.nodes.set(e.id,e),this.adj.set(e.id,new Set)),t&&this.anchors.add(e.id),this.nodes.get(e.id)}addEdge(e){if(!this.nodes.has(e.fromNode)||!this.nodes.has(e.toNode))throw Error(`RoadGraph.addEdge: unknown node`);let t=e.id??``;if(!t)do t=`e`+this.nextEdge++;while(this.edges.has(t));let n={...e,id:t};return this.edges.set(t,n),this.adj.get(n.fromNode).add(t),this.adj.get(n.toNode).add(t),n}removeEdge(e){let t=this.edges.get(e);return t?(this.edges.delete(e),this.adj.get(t.fromNode)?.delete(e),this.adj.get(t.toNode)?.delete(e),!0):!1}removeNode(e){if(!this.nodes.has(e))return!1;for(let t of[...this.adj.get(e)??[]])this.removeEdge(t);return this.nodes.delete(e),this.adj.delete(e),this.anchors.delete(e),!0}nodeEdges(e){return[...this.adj.get(e)??[]]}degree(e){let t=0;for(let n of this.adj.get(e)??[]){let e=this.edges.get(n);t+=e.fromNode===e.toNode?2:1}return t}edgeLength(e){let t=this.edges.get(e);return t?Uu(t.points):0}connectedComponents(){let e=new Set,t=[];for(let n of this.nodes.keys()){if(e.has(n))continue;let r=[],i=[n];for(e.add(n);i.length;){let t=i.pop();r.push(t);for(let n of this.adj.get(t)??[]){let r=this.edges.get(n),a=r.fromNode===t?r.toNode:r.fromNode;e.has(a)||(e.add(a),i.push(a))}}t.push(r.sort())}return t}isConnected(){return this.connectedComponents().length<=1}pruneDeadStubs(e=2){let t=e*this.tileSize+1e-6,n=0;for(let e=!0;e;){e=!1;for(let[r]of[...this.nodes]){if(!this.nodes.has(r)||this.anchors.has(r)||this.degree(r)!==1)continue;let i=this.nodeEdges(r)[0];this.edgeLength(i)>t||(this.removeEdge(i),this.removeNode(r),n++,e=!0)}}for(let[e]of[...this.nodes])!this.anchors.has(e)&&this.degree(e)===0&&this.removeNode(e);return n}findDeadStubs(e=2){let t=e*this.tileSize+1e-6,n=[];for(let[e]of this.nodes){if(this.anchors.has(e)||this.degree(e)!==1)continue;let r=this.nodeEdges(e)[0];this.edgeLength(r)<=t&&n.push(r)}return n}toData(){return{nodes:[...this.nodes.values()].map(e=>({...e})),edges:[...this.edges.values()].map(e=>{let t={...e,points:e.points.map(e=>({...e}))};return e.bridgeSpan&&(t.bridgeSpan={...e.bridgeSpan}),t})}}static fromData(t,n=1,r=[]){let i=new e(n);for(let e of t.nodes)i.addNode({...e});for(let e of t.edges){let t={...e,points:e.points.map(e=>({...e}))};e.bridgeSpan&&(t.bridgeSpan={...e.bridgeSpan}),i.addEdge(t)}for(let e of r)i.nodes.has(e)&&i.anchors.add(e);return i}},Gu=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],Ku=X.BUILDING|X.FARM|X.DOCK,qu=class{ids=[];keys=[];get size(){return this.ids.length}push(e,t){let n=this.ids,r=this.keys,i=n.length;for(n.push(e),r.push(t);i>0;){let a=i-1>>1;if(r[a]<t||r[a]===t&&n[a]<=e)break;n[i]=n[a],r[i]=r[a],i=a}n[i]=e,r[i]=t}pop(){let e=this.ids,t=this.keys,n=e[0],r=e.pop(),i=t.pop(),a=e.length;if(a>0){let n=0;for(;;){let o=2*n+1,s=o+1,c=n,l=i,u=r;if(o<a&&(t[o]<l||t[o]===l&&e[o]<u)&&(c=o,l=t[o],u=e[o]),s<a&&(t[s]<l||t[s]===l&&e[s]<u)&&(c=s,l=t[s],u=e[s]),c===n)break;e[n]=e[c],t[n]=t[c],n=c}e[n]=r,t[n]=i}return n}},Ju=class{grid;options;links=new Map;tileEra=new Map;tileWidth=new Map;anchors=new Map;shoulders=new Map;constructor(e,t={}){this.grid=e,this.options={maxSlope:t.maxSlope??1.1,maxGrade:t.maxGrade??1,slopeWeight:t.slopeWeight??4,turnPenalty:t.turnPenalty??.6,roadReuseFactor:t.roadReuseFactor??.45,maxBridgeTiles:t.maxBridgeTiles??6,bridgeCostFactor:t.bridgeCostFactor??2.5,bridgeFixedCost:t.bridgeFixedCost??6,minBridgeSpacingTiles:t.minBridgeSpacingTiles??10,bridgeReuseFactor:t.bridgeReuseFactor??.45,searchMargin:t.searchMargin??24,roadOwnerId:t.roadOwnerId??0,bridgeClearance:t.bridgeClearance??.8}}networkTiles(){let e=this.grid.width;return[...this.links.keys()].sort((e,t)=>e-t).map(t=>({x:t%e,z:Math.floor(t/e)}))}markAnchor(e,t=`endpoint`){let n=this.grid.index(e.x,e.z);n>=0&&this.anchors.set(n,t)}unmarkAnchor(e){this.anchors.delete(this.grid.index(e.x,e.z))}isRoadPassable(e,t,n=this.options.maxSlope){let r=this.grid.index(e,t);return r<0||(this.grid.occupancyMask[r]&(X.WATER|Ku))!==0?!1:this.grid.slope[r]<=n}findPath(e,t,n={}){let r={...this.options,...Xu(n)},i=this.grid;if(!this.isRoadPassable(e.x,e.z,r.maxSlope)||!this.isRoadPassable(t.x,t.z,r.maxSlope))return null;let a=Math.max(0,Math.min(e.x,t.x)-r.searchMargin),o=Math.min(i.width-1,Math.max(e.x,t.x)+r.searchMargin),s=Math.max(0,Math.min(e.z,t.z)-r.searchMargin),c=Math.min(i.depth-1,Math.max(e.z,t.z)+r.searchMargin),l=o-a+1,u=l*(c-s+1)*9,d=new Float64Array(u).fill(1/0),f=new Int32Array(u).fill(-1),p=new Uint8Array(u),m=(e,t)=>(t-s)*l+(e-a),h=(e,t)=>e>=a&&e<=o&&t>=s&&t<=c,g=i.tileSize,_=r.roadReuseFactor,v=(e,n)=>{let r=Math.abs(e-t.x),i=Math.abs(n-t.z);return(Math.max(r,i)+(Math.SQRT2-1)*Math.min(r,i))*_},y=new qu,b=m(e.x,e.z)*9+8;d[b]=0,y.push(b,v(e.x,e.z));let x=m(t.x,t.z),S=-1,C=(e,t)=>i.hasFlag(e,t,X.ROAD)?r.roadReuseFactor:1,w=(e,t,n,r,i)=>{if(p[t])return;let a=d[e]+n;a<d[t]-1e-9&&(d[t]=a,f[t]=e,y.push(t,a+v(r,i)))};for(;y.size;){let e=y.pop();if(p[e])continue;p[e]=1;let t=e/9|0,n=e%9;if(t===x){S=e;break}let o=t%l+a,c=(t/l|0)+s,u=i.heightAt(o,c);for(let t=0;t<8;t++){let a=0;if(n!==8){let e=Math.min(Math.abs(t-n),8-Math.abs(t-n));if(e>2)continue;a=e*r.turnPenalty}let[s,l]=Gu[t],d=o+s,f=c+l;if(!h(d,f))continue;let p=s!==0&&l!==0,_=p?Math.SQRT2:1;if(this.isRoadPassable(d,f,r.maxSlope)){if(p&&((i.getMask(o+s,c)|i.getMask(o,c+l))&(X.WATER|Ku))!==0)continue;let n=Math.abs(i.heightAt(d,f)-u)/(_*g);if(n>r.maxGrade)continue;let h=i.slope[i.index(d,f)],v=_*(1+r.slopeWeight*(n+.25*h))*C(d,f)+a;w(e,m(d,f)*9+t,v,d,f)}else if(!p&&r.maxBridgeTiles>0&&i.isWater(d,f)){let n=!0,u=!1;for(let d=1;d<=r.maxBridgeTiles+1;d++){let f=o+s*d,p=c+l*d;if(!h(f,p))break;if(i.isWater(f,p)){if(i.hasFlag(f,p,Ku)){u=!0;break}i.hasFlag(f,p,X.BRIDGE)||(n=!1)}else{if(u)break;if(d>=2&&this.isRoadPassable(f,p,r.maxSlope)){let i;if(n)i=d*r.bridgeReuseFactor+a;else{if(r.minBridgeSpacingTiles>0&&this.nearForeignBridge(o,c,s,l,d,r.minBridgeSpacingTiles))break;i=d*r.bridgeCostFactor+r.bridgeFixedCost+a}w(e,m(f,p)*9+t,i,f,p)}break}}}}}if(S<0)return null;let T=[];for(let e=S;e>=0;e=f[e])T.push(e/9|0);T.reverse();let E=[],D=0;for(let e=0;e<T.length;e++){let t=T[e],n=t%l+a,r=(t/l|0)+s;if(e>0){let e=E[E.length-1],t=Math.max(Math.abs(n-e.x),Math.abs(r-e.z));if(t>1){D++;let i=Math.sign(n-e.x),a=Math.sign(r-e.z);for(let n=1;n<t;n++)E.push({x:e.x+i*n,z:e.z+a*n})}}E.push({x:n,z:r})}return{tiles:E,cost:d[S],bridges:D}}addRoute(e,t={}){let n=this.grid,r=this.options.roadOwnerId,i=e.tiles;if(i.length===0)return!1;let a=t.era??`dirt`,o=t.width??Hu[a]*n.tileSize,s=[],c=[],l=[];for(let e=0;e<i.length;e++){let t=i[e];if((n.isWater(t.x,t.z)?c:s).push(t),e>0){let r=i[e-1],a=t.x-r.x,o=t.z-r.z;if(Math.abs(a)>1||Math.abs(o)>1)return!1;if(a!==0&&o!==0)for(let e of[{x:r.x+a,z:r.z},{x:r.x,z:r.z+o}])!n.hasFlag(e.x,e.z,X.ROAD)&&!l.some(t=>t.x===e.x&&t.z===e.z)&&l.push(e)}}let u=Yu(s),d=l.filter(e=>!u.some(t=>t.x===e.x&&t.z===e.z));if(u.length&&!n.canReserveFootprint(u,X.ROAD)||c.length&&!n.canReserveFootprint(Yu(c),X.BRIDGE)||d.length&&!n.canReserveFootprint(d,X.ROAD,{ignoreSteep:!0}))return!1;u.length&&n.reserveFootprint(u,X.ROAD,r),c.length&&n.reserveFootprint(Yu(c),X.BRIDGE,r),d.length&&n.reserveFootprint(d,X.ROAD,r,{ignoreSteep:!0});for(let e of d){let t=n.index(e.x,e.z);this.shoulders.set(t,(this.shoulders.get(t)??0)+1)}let f=zu[a];for(let e=0;e<i.length;e++){let t=n.index(i[e].x,i[e].z);if(this.links.has(t)||this.links.set(t,new Set),this.tileEra.set(t,Math.max(this.tileEra.get(t)??0,f)),this.tileWidth.set(t,Math.max(this.tileWidth.get(t)??0,o)),e>0){let r=n.index(i[e-1].x,i[e-1].z);t!==r&&(this.links.get(t).add(r),this.links.get(r).add(t))}}return!0}connect(e,t,n={}){if(e.x===t.x&&e.z===t.z){let t={tiles:[{x:e.x,z:e.z}],cost:0,bridges:0};return this.addRoute(t,n)?t:null}let r=this.findPath(e,t,n);return r&&this.addRoute(r,n)?r:null}nearForeignBridge(e,t,n,r,i,a){let o=this.grid,s=Math.ceil(a),c=Math.min(e+n,e+n*(i-1)),l=Math.max(e+n,e+n*(i-1)),u=Math.min(t+r,t+r*(i-1)),d=Math.max(t+r,t+r*(i-1));for(let f=1;f<i;f++){let i=e+n*f,p=t+r*f;for(let e=p-s;e<=p+s;e++)for(let t=i-s;t<=i+s;t++)if(o.hasFlag(t,e,X.BRIDGE)&&!(n===0?t===i&&e>=u&&e<=d:e===p&&t>=c&&t<=l)&&Math.hypot(t-i,e-p)<a)return!0}return!1}nearestNetworkTile(e,t=12,n={}){let r={...this.options,...Xu(n)},i=this.grid,a=i.index(e.x,e.z);if(a<0)return null;if(this.links.has(a))return{tile:{x:e.x,z:e.z},cost:0};if(!this.isRoadPassable(e.x,e.z,r.maxSlope))return null;let o=new Map,s=new qu;o.set(a,0),s.push(a,0);let c=t*2.2;for(;s.size;){let e=s.pop(),t=o.get(e);if(this.links.has(e))return{tile:{x:e%i.width,z:Math.floor(e/i.width)},cost:t};if(t>c)return null;let n=e%i.width,a=Math.floor(e/i.width);for(let[e,c]of Gu){let l=n+e,u=a+c;if(!this.isRoadPassable(l,u,r.maxSlope))continue;let d=e!==0&&c!==0;if(d&&((i.getMask(n+e,a)|i.getMask(n,a+c))&(X.WATER|Ku))!==0)continue;let f=d?Math.SQRT2:1,p=Math.abs(i.heightAt(l,u)-i.heightAt(n,a))/(f*i.tileSize);if(p>r.maxGrade)continue;let m=t+f*(1+r.slopeWeight*p)*(i.hasFlag(l,u,X.ROAD)?r.roadReuseFactor:1),h=i.index(l,u);m<(o.get(h)??1/0)-1e-9&&(o.set(h,m),s.push(h,m))}}return null}removeNetworkTile(e){let t=this.grid;for(let t of this.links.get(e)??[])this.links.get(t)?.delete(e);this.links.delete(e),this.tileEra.delete(e),this.tileWidth.delete(e);let n=e%t.width,r=Math.floor(e/t.width);this.shoulders.has(e)||t.releaseFootprint([{x:n,z:r}],X.ROAD|X.BRIDGE,this.options.roadOwnerId)}pruneDeadStubs(e=2){let t=0;for(let n=!0;n;){n=!1;for(let r of[...this.links.keys()].sort((e,t)=>e-t)){let i=this.links.get(r);if(!i||this.anchors.has(r))continue;if(i.size===0){this.removeNetworkTile(r),t++,n=!0;continue}if(i.size!==1)continue;let a=[r],o=r,s=[...i][0];for(;!this.anchors.has(s)&&this.links.get(s).size===2&&a.length<=e;){a.push(s);let e=[...this.links.get(s)].find(e=>e!==o);o=s,s=e}let c=this.links.get(s).size,l=!this.anchors.has(s)&&c===1;if(l&&a.push(s),(l?a.length-1:a.length)<=e){for(let e of a)this.removeNetworkTile(e);t+=a.length,n=!0}}}let n=new Set;for(let e of[...this.links.keys()].sort((e,t)=>e-t)){if(n.has(e))continue;let r=[],i=[e];n.add(e);let a=!1;for(;i.length;){let e=i.pop();r.push(e),this.anchors.has(e)&&(a=!0);for(let t of this.links.get(e)??[])n.has(t)||(n.add(t),i.push(t))}if(!a){for(let e of r)this.removeNetworkTile(e);t+=r.length}}return t}build(e=2){this.pruneDeadStubs(e);let t=this.grid,n=t.width,r=new Wu(t.tileSize),i=e=>this.anchors.has(e)||this.links.get(e).size!==2,a=[...this.links.keys()].sort((e,t)=>e-t),o=new Set,s=n*t.depth,c=(e,t)=>e<t?e*s+t:t*s+e,l=[],u=(e,t)=>{let n=[e],r=e,a=t;for(o.add(c(r,a));!i(a)&&a!==e;){n.push(a);let e=[...this.links.get(a)].find(e=>e!==r&&!o.has(c(a,e)));if(e===void 0)break;o.add(c(a,e)),r=a,a=e}return n.push(a),n},d=new Set;for(let e of a)i(e)&&d.add(e);for(let e of a)if(d.has(e))for(let t of[...this.links.get(e)].sort((e,t)=>e-t))o.has(c(e,t))||l.push(u(e,t));for(let e of a)for(let t of[...this.links.get(e)].sort((e,t)=>e-t))o.has(c(e,t))||(d.add(e),l.push(u(e,t)));let f=[];for(let e of l){let n=0,r=0,i=!1,a=-1;for(let o=0;o<e.length;o++){let s=(t.occupancyMask[e[o]]&X.WATER)!==0;s&&!i&&(r++,r===2&&a>n&&(f.push(e.slice(n,a+1)),d.add(e[a]),n=a,r=1)),!s&&i&&(a=o),i=s}f.push(e.slice(n))}let p=new Map;for(let e of f){let t=e[0],n=e[e.length-1];p.set(t,(p.get(t)??0)+1),p.set(n,(p.get(n)??0)+1)}let m=e=>`n`+e;for(let e of[...d].sort((e,t)=>e-t)){let i=p.get(e)??0,a=this.anchors.get(e),o;o=a===`harbor`?`harbor`:i>=3?`junction`:a||(i<=1?`endpoint`:`junction`);let s=e%n,c=Math.floor(e/n);r.addNode({id:m(e),x:s*t.tileSize,y:this.tileY(e),z:c*t.tileSize,kind:o},a!==void 0)}let h=0;for(let e of f)e.length<2||r.addEdge({id:`e`+h++,fromNode:m(e[0]),toNode:m(e[e.length-1]),...this.chainGeometry(e)});return r}tileY(e){let t=this.grid;return(t.occupancyMask[e]&X.WATER)===0?t.heights[e]:t.waterSurface[e]+this.options.bridgeClearance}chainGeometry(e){let t=this.grid,n=t.width,r=t.tileSize,i=e.length,a=e.map(e=>(t.occupancyMask[e]&X.WATER)!==0),o=e.map(e=>e%n),s=e.map(e=>Math.floor(e/n)),c=e.map(e=>t.heights[e]),l=-1,u=-1;for(let e=0;e<i;e++)a[e]&&(l<0&&(l=e),u=e);let d=Array(i).fill(!1);d[0]=!0,d[i-1]=!0;let f=-1,p=-1;if(l>=0){f=l-1,p=u+1;let n=-1/0;for(let r=l;r<=u;r++)n=Math.max(n,t.waterSurface[e[r]]);let r=n+this.options.bridgeClearance,a=f>=0?c[f]:r,o=p<i?c[p]:r;for(let e=l;e<=u;e++){let t=(e-f)/(p-f);c[e]=Math.max(r,a+(o-a)*t)}f>=0&&(d[f]=!0),p<i&&(d[p]=!0),d[l]=!0,d[u]=!0}let m=[0],h=.12*r+.05;for(let e=1;e<i-1;e++){let t=m[m.length-1],n=o[e]-o[e-1]===o[e+1]-o[e]&&s[e]-s[e-1]===s[e+1]-s[e];if(!d[e]&&n&&e-t<4){let n=(e-t)/(e+1-t);if(Math.abs(c[t]+(c[e+1]-c[t])*n-c[e])<=h)continue}m.push(e)}i>1&&m.push(i-1);let g=[],_=[];for(let e=0;e<m.length;e++){let n=m[e],i=o[n]*r,l=s[n]*r;if(e>0&&e<m.length-1&&!d[n]&&!a[n]){let i=m[e-1],a=m[e+1],c=o[n]-o[i],l=s[n]-s[i],u=o[a]-o[n],d=s[a]-s[n],f=Math.hypot(c,l),p=Math.hypot(u,d);if(f>0&&p>0&&Math.abs(c*d-l*u)>1e-9){let e=c/f,i=l/f,a=u/p,m=d/p,h=o[n]-.5*e,v=s[n]-.5*i,y=o[n]+.5*a,b=s[n]+.5*m;g.push({x:h*r,y:t.sampleHeight(h,v),z:v*r}),_.push(-1),g.push({x:y*r,y:t.sampleHeight(y,b),z:b*r}),_.push(-1);continue}}g.push({x:i,y:c[n],z:l}),_.push(n)}let v=0,y=0;for(let t of e)v=Math.max(v,this.tileEra.get(t)??0),y=Math.max(y,this.tileWidth.get(t)??0);let b={points:g,width:y||Hu.dirt*r,era:Bu[v],isBridge:l>=0};if(l>=0){let e=Uu(g),t=e=>{let t=0;for(let n=0;n<g.length;n++)if(n>0&&(t+=Math.hypot(g[n].x-g[n-1].x,g[n].z-g[n-1].z)),_[n]===e)return t;return-1},n=f>=0?t(f):0,r=p<i?t(p):e,a=e>0?Math.max(0,n/e):0,o=e>0?Math.min(1,r/e):1;b.bridgeSpan={startT:a,endT:o>a?o:1}}return b}};function Yu(e){let t=new Set,n=[];for(let r of e){let e=r.x+`,`+r.z;t.has(e)||(t.add(e),n.push(r))}return n}function Xu(e){let t={};for(let n of Object.keys(e))e[n]!==void 0&&(t[n]=e[n]);return t}var Zu=1,Qu=50,$u=100,ed={house:[2,2],longhouse:[2,4],workshop:[2,3],granary:[2,2],hall:[3,4],farm:[4,5]};function td(e,t,n={}){let r=typeof t==`string`?uu(t):t>>>0,i=hu(r).fork(6190878),a=n.era??1,o=Vu(a),s=n.radius??16,c=n.lotCount??16,l=n.maxBuildSlope??.9,u=n.maxLotHeightRange??1.6,d=Math.max(2,Math.floor(n.minBuildingGapTiles??2)),f=new Lu(e,n.grid??{}),p=new Float32Array(f.heights),m=new Ju(f,n.roads??{}),h=f.tileSize,g=f.width,_=f.depth,v=od(f,ad(f),s,l);if(v.length===0)throw Error(`generateDemoSettlement: no buildable site`);let y=v.slice(0,Math.min(6,v.length)),b=[i.nextInt(0,y.length-1),...y.map((e,t)=>t)],x=null,S=null,C=`valley`;for(let e of b){let t=y[e],n={x:t.x-1,z:t.z-1,width:3,depth:3};if(id(m,n)){f.reserveFootprint(n,X.ROAD,Zu),x={x:t.x,z:t.z},S=n,C=t.coast?`coast`:`valley`;break}}if(!x||!S)for(let e of v){let t={x:e.x-1,z:e.z-1,width:3,depth:3};if(id(m,t)){f.reserveFootprint(t,X.ROAD,Zu),x={x:e.x,z:e.z},S=t,C=e.coast?`coast`:`valley`;break}}if(!x||!S)throw Error(`generateDemoSettlement: no plaza site`);let w=x;m.markAnchor(w,`junction`);let T=[],E=s+8,D=[];for(let e=w.z-E;e<=w.z+E;e++)for(let t=w.x-E;t<=w.x+E;t++){let n=Math.hypot(t-w.x,e-w.z);n<=E&&f.canPlaceDock(t,e)&&D.push({x:t,z:e,d:n})}D.sort((e,t)=>e.d-t.d||e.z-t.z||e.x-t.x);for(let e of D.slice(0,40)){let t=f.seaDirection(e.x,e.z),n={x:e.x-t.dx,z:e.z-t.dz};if(!m.isRoadPassable(n.x,n.z)&&!f.hasFlag(n.x,n.z,X.ROAD))continue;let r=Qu+T.length;if(!f.reserveFootprint([{x:e.x,z:e.z}],X.DOCK,r))continue;if(m.markAnchor(n,`harbor`),!m.connect(n,w,{era:o})){m.unmarkAnchor(n),f.releaseFootprint([{x:e.x,z:e.z}],X.DOCK,r);continue}let i=f.index(e.x+t.dx,e.z+t.dz);T.push({id:`dock`+T.length,ownerId:r,tile:{x:e.x,z:e.z},position:{x:(e.x+.5*t.dx)*h,y:f.waterSurface[i],z:(e.z+.5*t.dz)*h},facingAngle:t.angle,waterBodyId:t.waterBodyId,waterBodyArea:t.areaTiles,accessTile:n});break}let O=[],k=new Uint8Array(g*_),A=Math.max(1,Math.round(c*.18)),j=[`hall`],M=a<=3;for(;j.length<c-A;)j.push(rd(i,M));for(let e=0;e<A;e++)j.push(`farm`);for(let e of j){let[t,n]=ed[e],r=e===`farm`,c=e===`hall`?3.5:r?s*.6:4,p=e===`hall`?5.5:r?s+8:s+3;for(let s=0;s<90;s++){let s=i.nextFloat()*Math.PI*2,_=c+i.nextFloat()*(p-c),v=i.chance(.5),y=v?n:t,b=v?t:n,x=w.x+Math.cos(s)*_,S=w.z+Math.sin(s)*_,C={x:Math.round(x-(y-1)/2),z:Math.round(S-(b-1)/2),width:y,depth:b},T=sd(f,m,C,e,w,O.length,l,u,o,d);if(!T)continue;let{door:E,dir:D}=T,A=0,j=1/0;for(let e=C.z;e<C.z+C.depth;e++)for(let t=C.x;t<C.x+C.width;t++)A+=f.heights[e*g+t];if(A/=C.width*C.depth,!r){let e=-1/0;for(let t=C.z-1;t<=C.z+C.depth;t++)for(let n=C.x-1;n<=C.x+C.width;n++){let r=f.index(n,t);r>=0&&f.waterBodyId[r]!==-1&&(e=Math.max(e,f.waterSurface[r]))}A=Math.max(A,e+.2,f.seaLevel+.2);for(let e=C.z;e<C.z+C.depth;e++)for(let t=C.x;t<C.x+C.width;t++)f.heights[e*g+t]=A;for(let e=C.z-1;e<=C.z+C.depth;e++)for(let t=C.x-1;t<=C.x+C.width;t++){let n=t>=C.x&&t<C.x+C.width&&e>=C.z&&e<C.z+C.depth,r=f.index(t,e);n||r<0||k[r]||(f.occupancyMask[r]&(X.WATER|X.BUILDING|X.FARM|X.DOCK|X.BRIDGE))===0&&(f.heights[r]=f.heights[r]+.5*(A-f.heights[r]),k[r]=1)}}let M=[f.sampleHeight(C.x-.5,C.z-.5),f.sampleHeight(C.x+C.width-.5,C.z-.5),f.sampleHeight(C.x-.5,C.z+C.depth-.5),f.sampleHeight(C.x+C.width-.5,C.z+C.depth-.5)];for(let e=C.z;e<C.z+C.depth;e++)for(let t=C.x;t<C.x+C.width;t++)j=Math.min(j,f.heights[e*g+t]);let N=Math.min(j,...M),P=r?f.sampleHeight(C.x+(C.width-1)/2,C.z+(C.depth-1)/2):A,F=O.length;O.push({id:`lot`+F,ownerId:$u+F,buildingType:e,footprint:C,center:{x:(C.x+(C.width-1)/2)*h,y:P,z:(C.z+(C.depth-1)/2)*h},doorPos:{x:(E.x-.5*D.dx)*h,y:r?f.sampleHeight(E.x-.5*D.dx,E.z-.5*D.dz):A,z:(E.z-.5*D.dz)*h},doorTile:E,facingAngle:Math.atan2(D.dx,D.dz),padY:A,minCornerY:N,era:a});break}}cd(f,m,w,s+10,o);let N=m.build(2),P=new Float32Array(g*_);for(let e=0;e<g*_;e++)P[e]=f.heights[e]-p[e];return{seed:r,era:a,siteKind:C,center:{x:w.x*h,y:f.heights[w.z*g+w.x],z:w.z*h},centerTile:w,plaza:S,grid:f,lots:O,docks:T,roads:N.toData(),roadGraph:N,heightDeltas:P}}function nd(e,t){let{width:n,heights:r}=e.data,i=0;for(let a=0;a<t.heightDeltas.length&&a<r.length;a++){let o=t.heightDeltas[a];if(o===0)continue;r[a]=r[a]+o;let s=a%n,c=(a-s)/n;e.dirty.markTileDirty(s,c,{heights:!0,occupancy:!0}),i++}return i>0&&(e.recomputeSlope(),e.rebuildWaterBodies()),i}function rd(e,t){let n=t?[[`house`,4],[`longhouse`,3],[`workshop`,1.5],[`granary`,1.5]]:[[`house`,6],[`longhouse`,1],[`workshop`,2.5],[`granary`,1]],r=0;for(let[,e]of n)r+=e;let i=e.nextFloat()*r;for(let[e,t]of n)if(i-=t,i<0)return e;return`house`}function id(e,t){if(!e.grid.canReserveFootprint(t,X.ROAD,{allowSameFlag:!1}))return!1;for(let n=t.z;n<t.z+t.depth;n++)for(let r=t.x;r<t.x+t.width;r++)if(!e.isRoadPassable(r,n))return!1;return!0}function ad(e){let t=e.width,n=t*e.depth,r=new Int32Array(n).fill(9999),i=new Int32Array(n),a=0,o=0;for(let t=0;t<n;t++)e.isNavigableBody(e.waterBodyId[t])&&(r[t]=0,i[o++]=t);for(;a<o;){let n=i[a++],s=n%t,c=(n-s)/t,l=r[n]+1,u=[s>0?n-1:-1,s<t-1?n+1:-1,c>0?n-t:-1,c<e.depth-1?n+t:-1];for(let e of u)e>=0&&r[e]>l&&(r[e]=l,i[o++]=e)}return r}function od(e,t,n,r){let i=e.width,a=e.depth,o=Math.min(n+4,Math.floor(Math.min(i,a)/2)-2),s=[];for(let n=o;n<a-o;n+=3)for(let a=o;a<i-o;a+=3){let o=n*i+a;if((e.occupancyMask[o]&(X.WATER|X.STEEP))!==0||e.slope[o]>r)continue;let c=0,l=0,u=0,d=0;for(let t=-7;t<=7;t++)for(let i=-7;i<=7;i++){if(i*i+t*t>49)continue;let o=e.index(a+i,n+t);o<0||(l++,e.waterBodyId[o]===-1&&e.slope[o]<=r&&c++,i*i+t*t>25&&(u+=e.heights[o],d++))}let f=c/Math.max(1,l);if(f<.45)continue;let p=t[o],m=p>=2&&p<=12,h=m?1-Math.abs(p-5)*.05:0,g=d?Math.max(-1,Math.min(1,(u/d-e.heights[o])*.15)):0,_=Math.max(0,e.heights[o]-e.seaLevel),v=f*2+h+g*.4-_*.02-e.slope[o]*.3;s.push({x:a,z:n,score:v,coast:m})}return s.sort((e,t)=>t.score-e.score||e.z-t.z||e.x-t.x),s}function sd(e,t,n,r,i,a,o,s,c,l){let u=r===`farm`?X.FARM:X.BUILDING,d=r===`farm`;if(!e.canReserveFootprint(n,u))return null;let f=1/0,p=-1/0;for(let t=n.z;t<n.z+n.depth;t++)for(let r=n.x;r<n.x+n.width;r++){if(e.getSlope(r,t)>o)return null;let n=e.heightAt(r,t);f=Math.min(f,n),p=Math.max(p,n)}if(p-f>s)return null;let m=d?1:l;for(let t=n.z-m;t<=n.z+n.depth-1+m;t++)for(let r=n.x-m;r<=n.x+n.width-1+m;r++)if(e.hasFlag(r,t,X.BUILDING))return null;for(let t=n.z-1;t<=n.z+n.depth;t++)for(let r=n.x-1;r<=n.x+n.width;r++)if(e.hasFlag(r,t,X.FARM|X.DOCK))return null;let h=n.x+(n.width-1)/2,g=n.z+(n.depth-1)/2,_=i.x-h,v=i.z-g,y=Math.abs(_)>=Math.abs(v)?[{dx:Math.sign(_)||1,dz:0},{dx:0,dz:Math.sign(v)||1}]:[{dx:0,dz:Math.sign(v)||1},{dx:Math.sign(_)||1,dz:0}],b=100+a;for(let r of y){let a=r.dx===0?{x:n.x+Math.floor((n.width-1)/2),z:r.dz>0?n.z+n.depth:n.z-1}:{x:r.dx>0?n.x+n.width:n.x-1,z:n.z+Math.floor((n.depth-1)/2)};if(!t.isRoadPassable(a.x,a.z))continue;if(!e.reserveFootprint(n,u,b))return null;let o=t.nearestNetworkTile(a,10),s=o&&o.cost<=8?o.tile:i;if(t.markAnchor(a,`endpoint`),t.connect(a,s,{era:c})||s!==i&&t.connect(a,i,{era:c}))return{door:a,dir:r};t.unmarkAnchor(a),e.releaseFootprint(n,u,b)}return null}function cd(e,t,n,r,i){let a=t.options.maxBridgeTiles;if(a<=0)return!1;let o=[[1,0],[0,1],[-1,0],[0,-1]],s=[];for(let i=n.z-r;i<=n.z+r;i++)for(let c=n.x-r;c<=n.x+r;c++){let l=Math.hypot(c-n.x,i-n.z);if(!(l>r||!t.isRoadPassable(c,i)))for(let[n,r]of o){let o=1;for(;o<=a&&e.isWater(c+n*o,i+r*o)&&!e.hasFlag(c+n*o,i+r*o,Nu);)o++;let u=o-1;if(u<2||o>a)continue;let d=c+n*o,f=i+r*o;t.isRoadPassable(d,f)&&s.push({x:d,z:f,d:l,dx:n,dz:r,len:u})}}s.sort((e,t)=>e.d-t.d||e.len-t.len||e.z-t.z||e.x-t.x);for(let e of s.slice(0,8)){let r={x:e.x,z:e.z};for(let n=3;n>=1;n--){let i={x:e.x+e.dx*n,z:e.z+e.dz*n},a=!0;for(let r=0;r<=n;r++)t.isRoadPassable(e.x+e.dx*r,e.z+e.dz*r)||(a=!1);if(a){r=i;break}}let a=t.findPath(n,r);if(!(!a||a.bridges<1)&&t.addRoute(a,{era:i}))return t.markAnchor(r,`endpoint`),!0}return!1}var ld={tier:`mobile`,maxDrawCalls:60,maxVisibleTriangles:15e4,dprRange:[1,1.5],shadowMapSize:1024,shadowCascades:1,maxFullDetailInstances:1200,chunkRebuildBudgetMs:2},ud={tier:`desktop`,maxDrawCalls:300,maxVisibleTriangles:15e5,dprRange:[1,2],shadowMapSize:2048,shadowCascades:3,maxFullDetailInstances:4e3,chunkRebuildBudgetMs:4};function dd(e){let t=Math.min(1,Math.max(0,e));return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function fd(e){let t=typeof e==`number`?e:Number.parseInt(e.replace(/^#/,``),16);if(!Number.isFinite(t)||t<0||t>0xffffff)throw RangeError(`srgbHexToLinear: invalid colour `+String(e));let n=(t>>16&255)/255,r=(t>>8&255)/255,i=(t&255)/255;return[gd(dd(n)),gd(dd(r)),gd(dd(i))]}function pd(e,t){return[hd(e[0]*t),hd(e[1]*t),hd(e[2]*t)]}function md(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function hd(e){return e<0?0:e>1?1:e}function gd(e){return Math.round(e*1e5)/1e5}var _d={grass:0,forestFloor:1,sand:2,rock:3,snow:4};function Z(e,t,n=0){return{albedo:fd(e),roughness:t,metalness:n}}function vd(e,t,n,r){return{albedo:fd(e),roughness:t,metalness:0,emissive:fd(n),emissiveIntensity:r}}function yd(e,t,n){return n?{ground:e,steep:n,textureLayer:t}:{ground:e,textureLayer:t}}var bd=Z(`#8f8479`,.82),xd=Z(`#756c64`,.8),Sd=Z(`#c38a5c`,.86),Cd=Z(`#8a6d52`,.9),wd={id:`earth-vibrant`,body:`earth`,biomes:{[Y.DeepOcean]:yd(Z(`#7c7458`,.9),_d.sand,Cd),[Y.Ocean]:yd(Z(`#9c8c62`,.88),_d.sand,Cd),[Y.ShallowWater]:yd(Z(`#cdb27a`,.85),_d.sand,Cd),[Y.Beach]:yd(Z(`#ecca86`,.86),_d.sand,Sd),[Y.Grassland]:yd(Z(`#5fae3c`,.9),_d.grass,bd),[Y.Forest]:yd(Z(`#4b7a2e`,.93),_d.forestFloor,bd),[Y.Rainforest]:yd(Z(`#2f8236`,.88),_d.forestFloor,Cd),[Y.Savanna]:yd(Z(`#bfae4e`,.9),_d.grass,Sd),[Y.Desert]:yd(Z(`#e6b56c`,.88),_d.sand,Sd),[Y.Steppe]:yd(Z(`#a6ad58`,.9),_d.grass,bd),[Y.Taiga]:yd(Z(`#466f3a`,.92),_d.forestFloor,xd),[Y.Tundra]:yd(Z(`#94a074`,.92),_d.grass,xd),[Y.Snow]:yd(Z(`#f2f6fb`,.62),_d.snow,xd),[Y.Rock]:yd(Z(`#938779`,.82),_d.rock,bd),[Y.Mountain]:yd(Z(`#81786f`,.8),_d.rock,xd),[Y.Wetland]:yd(Z(`#55803f`,.72),_d.forestFloor,Cd),[Y.Farmland]:yd(Z(`#a3843f`,.9),_d.forestFloor,Cd)},water:{shallow:fd(`#3fd6c8`),deep:fd(`#0a3f86`),foam:fd(`#f7fcfd`),absorption:[.42,.1,.055],roughness:.06},roads:{dirt:Z(`#a07c52`,.95),gravel:Z(`#ab9b82`,.92),cobble:Z(`#a08f7c`,.8),flagstone:Z(`#b1a493`,.78),curb:Z(`#bdb4a6`,.75),asphalt:Z(`#3f4146`,.72),sidewalk:Z(`#c2baad`,.82),marking:Z(`#ece6d6`,.6)},buildings:{thatch:Z(`#cda65c`,.95),timber:Z(`#8e5c37`,.82),plaster:Z(`#f0e4cc`,.9),stone:Z(`#ada394`,.85),brick:Z(`#ad5a3c`,.86),roofTile:Z(`#bb5538`,.7),slate:Z(`#55606b`,.55),concrete:Z(`#b8b4ac`,.88),glass:Z(`#93bccb`,.06),metal:Z(`#aab0b7`,.35,1),gold:Z(`#e7b65a`,.3,1),dome:Z(`#e8ebef`,.3),window:vd(`#2d3b48`,.15,`#ffc477`,2.2)},toneMapping:{exposure:1}},Td={broadleaf:{leaf:Z(`#4f9e34`,.78),trunk:Z(`#6e4a2e`,.9),sunTint:fd(`#fff0c8`),shadowTint:fd(`#c8dcf0`)},conifer:{leaf:Z(`#2f6b3a`,.82),trunk:Z(`#5e3f29`,.9),sunTint:fd(`#f8f0cc`),shadowTint:fd(`#bfd4ea`)},palm:{leaf:Z(`#5fae3e`,.72),trunk:Z(`#9a7a52`,.9),sunTint:fd(`#fff2c4`),shadowTint:fd(`#cadff0`)},autumn:{leaf:Z(`#d98a2e`,.78),trunk:Z(`#64432b`,.9),sunTint:fd(`#fff0d0`),shadowTint:fd(`#d0d6ea`)},shrub:{leaf:Z(`#5a9a3a`,.85),trunk:Z(`#6a4a30`,.9),sunTint:fd(`#fff0c8`),shadowTint:fd(`#c8dcf0`)}};function Ed(e,t){let n=e.biomes[t];if(n)return n;let r=e.biomes[Y.Grassland];if(r)return r;for(let t of Object.keys(e.biomes)){let n=e.biomes[Number(t)];if(n)return n}throw Error(`Palette `+e.id+` has no biome entries`)}function Dd(e,t,n){for(let n of t){let t=e.biomes[n];if(t)return t.ground}return n}function Od(e,t,n){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,0x9e3779b1);return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),r^=r>>>16,r>>>0}function kd(e,t,n){return Od(e,t,n)/4294967296}function Ad(e,t){let n=e%t;return n<0?n+t:n}var jd=16,Md=new Float32Array(jd),Nd=new Float32Array(jd);for(let e=0;e<jd;e++){let t=e/jd*Math.PI*2;Md[e]=Math.cos(t),Nd[e]=Math.sin(t)}function Pd(e){return e*e*e*(e*(e*6-15)+10)}function Fd(e,t,n,r,i,a){let o=Od(Ad(e,n),Ad(t,n),r)&15;return(Md[o]??1)*i+(Nd[o]??0)*a}function Id(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=Fd(i,a,n,r,o,s),l=Fd(i+1,a,n,r,o-1,s),u=Fd(i,a+1,n,r,o,s-1),d=Fd(i+1,a+1,n,r,o-1,s-1),f=Pd(o),p=Pd(s),m=c+(l-c)*f;return m+(u+(d-u)*f-m)*p}function Ld(e,t,n,r,i,a=.5){let o=0,s=1,c=0,l=Math.max(1,Math.round(n));for(let n=0;n<r;n++)o+=Id(e*l,t*l,l,i+n*1013)*s,c+=s,s*=a,l*=2;return o/c*1.41}function Rd(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let u=o+t,d=s+e,f=Ad(u,n),p=Ad(d,n),m=u+.15+.7*kd(f,p,r),h=d+.15+.7*kd(f,p,r^0x5bd1e995),g=Math.hypot(m-i,h-a);g<c?(l=c,c=g):g<l&&(l=g)}return{f1:c,f2:l}}function zd(e){return e<0?0:e>1?1:e}function Bd(e,t,n){let r=zd((n-e)/(t-e));return r*r*(3-2*r)}function Vd(e){let t=e|0;return{[_d.grass]:{normalStrength:3.2,fn:(e,n)=>{let r=Ld(e,n,6,4,t+11),i=Ld(e,n,48,2,t+12),a=.5+.3*r+.35*i,o=Bd(.45,.95,a),s=.92+.22*r+.1*i;return{h:a,r:s*(.92+.3*o),g:s*(.98+.1*o),b:s*(1.02-.25*o),rough:.84+.1*(1-o)}}},[_d.forestFloor]:{normalStrength:3.6,fn:(e,n)=>{let r=Rd(e,n,14,t+21),i=Bd(0,.55,r.f2-r.f1),a=Bd(-.2,.45,Ld(e,n,5,4,t+22)),o=Ld(e,n,40,2,t+23),s=.35+.4*i+.15*o+.1*a,c=.78+.3*i+.08*o;return{h:s,r:c*(1.14-.28*a),g:c*(.88+.26*a),b:c*(.72+.08*a),rough:.86+.1*(1-a)*.8}}},[_d.sand]:{normalStrength:2.4,fn:(e,n)=>{let r=Ld(e,n,3,3,t+31),i=n*14+e*2+r*1.4,a=(.5+.5*Math.cos(i*Math.PI*2))**1.6,o=Ld(e,n,64,2,t+32),s=.6*a+.25*o+.15*r,c=.94+.1*(a-.5)+.08*o;return{h:s,r:c*1.02,g:c,b:c*(.96+.05*o),rough:.88-.08*a+.04*o}}},[_d.rock]:{normalStrength:5,fn:(e,n)=>{let r=Rd(e,n,6,t+41),i=1-Bd(0,.12,r.f2-r.f1),a=Ld(e,n,4,5,t+42),o=.5+.5*Math.cos((n*6+a*.6)*Math.PI*2),s=Ld(e,n,32,2,t+43),c=.55+.35*a+.1*s+.12*o-.35*i,l=(.88+.2*a+.08*o+.06*s)*(1-.35*i),u=.5+.5*Ld(e,n,3,2,t+44);return{h:c,r:l*(.96+.1*u),g:l,b:l*(1.04-.1*u),rough:.74+.12*s+.1*i}}},[_d.snow]:{normalStrength:1.6,fn:(e,n)=>{let r=Ld(e,n,4,4,t+51),i=Ld(e,n,32,2,t+52),a=+(kd(Math.floor(e*256),Math.floor(n*256),t+53)>.985),o=.5+.4*r+.1*i,s=.95+.05*r;return{h:o,r:s*(.97+.03*o),g:s*(.985+.015*o),b:s,rough:.62-.08*r-.3*a}}}}}function Hd(e={}){let t=Math.max(4,Math.round(e.size??256)),n=e.seed??1337,r=t*t,i=new Uint8Array(r*4*5),a=new Uint8Array(r*4*5),o=new Uint8Array(r*5),s=Vd(n),c=new Float32Array(r);for(let e=0;e<5;e++){let n=s[e];if(!n)throw Error(`Missing procedural layer `+String(e));let l=1/0,u=-1/0;for(let a=0;a<t;a++){let s=a/t;for(let d=0;d<t;d++){let f=d/t,p=n.fn(f,s),m=a*t+d;c[m]=p.h,p.h<l&&(l=p.h),p.h>u&&(u=p.h);let h=(e*r+m)*4;i[h]=Math.round(zd(p.r*.5)*255),i[h+1]=Math.round(zd(p.g*.5)*255),i[h+2]=Math.round(zd(p.b*.5)*255),o[e*r+m]=Math.round(zd(p.rough)*255)}}let d=u-l>1e-6?u-l:1;for(let e=0;e<r;e++)c[e]=((c[e]??0)-l)/d;let f=n.normalStrength*(t/256)*.5;for(let n=0;n<t;n++){let o=(n-1+t)%t*t,s=(n+1)%t*t,l=n*t;for(let n=0;n<t;n++){let u=(n-1+t)%t,d=-((c[l+(n+1)%t]??0)-(c[l+u]??0))*f,p=-((c[s+n]??0)-(c[o+n]??0))*f,m=Math.hypot(d,p);m>1.45&&(d*=1.45/m,p*=1.45/m);let h=1/Math.hypot(d,p,1),g=l+n,_=(e*r+g)*4;a[_]=Math.round((d*h*.5+.5)*255),a[_+1]=Math.round((p*h*.5+.5)*255),a[_+2]=Math.round((h*.5+.5)*255),a[_+3]=255,i[_+3]=Math.round(zd(c[g]??0)*255)}}}return{size:t,layers:5,albedo:i,normal:a,roughness:o}}function Ud(e={}){let t=Math.max(4,Math.round(e.size??128)),n=e.seed??7,r=t*t,i=new Float32Array(r),a=new Float32Array(r),o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e=0;e<t;e++)for(let r=0;r<t;r++){let u=r/t,d=e/t,f=e*t+r,p=Ld(u,d,4,5,n+101),m=Ld(u,d,16,3,n+202);i[f]=p,a[f]=m,p<o&&(o=p),p>s&&(s=p),m<c&&(c=m),m>l&&(l=m)}let u=s-o>1e-6?s-o:1,d=l-c>1e-6?l-c:1;for(let e=0;e<r;e++)i[e]=((i[e]??0)-o)/u,a[e]=((a[e]??0)-c)/d;let f=new Float32Array(r),p=new Float32Array(r),m=1e-6;for(let e=0;e<t;e++){let n=(e-1+t)%t*t,r=(e+1)%t*t;for(let a=0;a<t;a++){let o=(a-1+t)%t,s=(a+1)%t,c=e*t+a,l=(i[e*t+s]??0)-(i[e*t+o]??0),u=(i[r+a]??0)-(i[n+a]??0);f[c]=l,p[c]=u,m=Math.max(m,Math.abs(l),Math.abs(u))}}let h=new Uint8Array(r*4);for(let e=0;e<r;e++)h[e*4]=Math.round(zd(i[e]??0)*255),h[e*4+1]=Math.round(zd(a[e]??0)*255),h[e*4+2]=Math.round(zd(.5+.5*(f[e]??0)/m)*255),h[e*4+3]=Math.round(zd(.5+.5*(p[e]??0)/m)*255);return h}function Wd(t,n,r){t.wrapS=e,t.wrapT=e,t.magFilter=o,t.minFilter=c,t.generateMipmaps=!0,t.anisotropy=n,t.colorSpace=r,t.flipY=!1,t.unpackAlignment=1,t.needsUpdate=!0}function Gd(e={}){let t=Math.max(1,Math.round(e.anisotropy??4)),n=e.seed??1337,r=Hd({size:e.layerSize??256,seed:n}),i=Math.max(4,Math.round(e.noiseSize??128)),a=Ud({size:i,seed:n+7}),o=new Yt(r.albedo,r.size,r.size,r.layers);o.format=w,o.type=l,o.name=`astro.terrain.albedoArray`,Wd(o,t,H);let s=new Yt(r.normal,r.size,r.size,r.layers);s.format=w,s.type=l,s.name=`astro.terrain.normalArray`,Wd(s,t,``);let c=new Yt(r.roughness,r.size,r.size,r.layers);c.format=D,c.type=l,c.name=`astro.terrain.roughnessArray`,Wd(c,t,``);let u=new xi(a,i,i,w,l);u.name=`astro.noise128`,Wd(u,t,``);let d=!1;return{albedoArray:o,normalArray:s,roughnessArray:c,noise:u,layerSize:r.size,noiseSize:i,layerCount:r.layers,get disposed(){return d},dispose(){d||(d=!0,o.dispose(),s.dispose(),c.dispose(),u.dispose())}}}var Kd=null;function qd(){return(!Kd||Kd.disposed)&&(Kd=Gd()),Kd}var Jd=class extends Error{constructor(e,t){super(`Astro materials: shader anchor '`+e+`' not found in `+t+` (Three.js version mismatch?)`),this.name=`ShaderInjectionError`}};function Yd(e,t,n,r,i=`shader`){let a=`#include <`+t+`>`,o=e.indexOf(a);if(o<0)throw new Jd(a,i);let s=r===`before`?n+`
`+a:r===`after`?a+`
`+n:n;return e.slice(0,o)+s+e.slice(o+a.length)}function Xd(e){return new K().setRGB(e[0],e[1],e[2],H)}function Zd(e){return new G(e[0],e[1],e[2])}var Qd=Object.freeze({snowCoverage:0,autumnWarmth:0,springTint:0}),$d=e=>e===void 0?void 0:Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;function ef(e){return{snowCoverage:$d(e.snowCoverage)??0,autumnWarmth:$d(e.autumnWarmth)??0,springTint:$d(e.springTint)??0}}function tf(){return{uSeasonSnow:{value:0},uAutumnWarmth:{value:0},uSpringTint:{value:0}}}function nf(e,t){let n=$d(t.snowCoverage),r=$d(t.autumnWarmth),i=$d(t.springTint);n!==void 0&&(e.uSeasonSnow.value=n),r!==void 0&&(e.uAutumnWarmth.value=r),i!==void 0&&(e.uSpringTint.value=i)}function rf(e){return{snowCoverage:e.uSeasonSnow.value,autumnWarmth:e.uAutumnWarmth.value,springTint:e.uSpringTint.value}}function af(e){return typeof e==`object`&&!!e&&typeof e.setSeasonUniforms==`function`}function of(e,t){for(let n of e)Array.isArray(n)?of(n,t):af(n)&&n.setSeasonUniforms(t)}var sf=`
vec3 astroAutumnHue( float n ) {
  n = fract( n );
  vec3 gold   = vec3( 0.62, 0.42, 0.06 );
  vec3 ochre  = vec3( 0.50, 0.28, 0.06 );
  vec3 copper = vec3( 0.52, 0.19, 0.05 );
  vec3 rust   = vec3( 0.42, 0.09, 0.04 );
  vec3 olive  = vec3( 0.30, 0.30, 0.09 );
  float k = n * 5.0;
  vec3 c = mix( gold, ochre, smoothstep( 0.0, 1.0, k ) );
  c = mix( c, copper, smoothstep( 1.0, 2.0, k ) );
  c = mix( c, rust, smoothstep( 2.0, 3.0, k ) );
  c = mix( c, olive, smoothstep( 3.0, 4.0, k ) );
  c = mix( c, gold, smoothstep( 4.0, 5.0, k ) );
  return c;
}
float astroLuma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
float astroHash12( vec2 p ) {
  vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}
`,cf=`
#if defined( ASTRO_BIOME_ATTRIBUTES )
attribute vec4 aGround;
attribute vec4 aSteep;
attribute vec4 aLayers;
#elif defined( ASTRO_BIOME_ID )
attribute float aBiome;
uniform highp sampler2D uBiomeLut;
#else
uniform vec3 uGrassColor;
uniform float uGrassRoughness;
uniform vec3 uRockColor;
uniform float uRockRoughness;
#endif
attribute float aWaterDepth;
attribute float aShoreWetness;
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying vec4 vAstroGround;
varying vec4 vAstroSteep;
varying vec4 vAstroLayers;
varying vec2 vAstroWater;
`,lf=`
{
  vec4 astroWp = vec4( transformed, 1.0 );
  mat3 astroNm = mat3( modelMatrix );
  #ifdef USE_BATCHING
    astroWp = batchingMatrix * astroWp;
    astroNm = astroNm * mat3( batchingMatrix );
  #endif
  #ifdef USE_INSTANCING
    astroWp = instanceMatrix * astroWp;
    astroNm = astroNm * mat3( instanceMatrix );
  #endif
  astroWp = modelMatrix * astroWp;
  vAstroWorldPos = astroWp.xyz;
  vAstroWorldNormal = normalize( astroNm * objectNormal );
  #if defined( ASTRO_BIOME_ATTRIBUTES )
    vAstroGround = aGround;
    vAstroSteep = aSteep;
    vAstroLayers = aLayers;
  #elif defined( ASTRO_BIOME_ID )
    int astroBid = clamp( int( aBiome + 0.5 ), 0, 63 );
    vAstroGround = texelFetch( uBiomeLut, ivec2( astroBid, 0 ), 0 );
    vAstroSteep = texelFetch( uBiomeLut, ivec2( astroBid, 1 ), 0 );
    vAstroLayers = texelFetch( uBiomeLut, ivec2( astroBid, 2 ), 0 );
  #else
    vAstroGround = vec4( uGrassColor, uGrassRoughness );
    vAstroSteep = vec4( uRockColor, uRockRoughness );
    vAstroLayers = vec4( 1.0, 0.0, 0.0, 0.0 );
  #endif
  vAstroWater = vec2( max( aWaterDepth, 0.0 ), clamp( aShoreWetness, 0.0, 1.0 ) );
}
`,uf=`
uniform highp sampler2DArray uAlbedoArray;
uniform highp sampler2DArray uNormalArray;
uniform highp sampler2DArray uRoughArray;
uniform sampler2D uNoiseTex;
uniform float uTexScale;
uniform float uNoiseScale;
uniform float uWaterLevel;
uniform float uWetBand;
uniform float uSnowLine;
uniform float uSnowCover;
uniform float uSurfaceWetness;
uniform vec2 uRockSlope;
uniform vec2 uDetailFade;
uniform float uNormalStrength;
uniform vec3 uSeabedColor;
uniform vec3 uDeepSeabedColor;
uniform vec3 uWetSandColor;
uniform vec3 uRockColor;
uniform float uRockRoughness;
uniform vec3 uSnowColor;
uniform float uSnowRoughness;
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying vec4 vAstroGround;
varying vec4 vAstroSteep;
varying vec4 vAstroLayers;
varying vec2 vAstroWater;

struct AstroLayerSample {
  vec3 albedo;
  vec2 slope;
  float rough;
};

// Explicit-gradient sampling: valid inside the weight branches below.
AstroLayerSample astroSampleLayer( float layer, vec2 uv, vec2 gx, vec2 gy ) {
  AstroLayerSample s;
  vec3 c = vec3( uv, layer );
  s.albedo = textureGrad( uAlbedoArray, c, gx, gy ).rgb * 2.0;
  s.slope = textureGrad( uNormalArray, c, gx, gy ).xy * 2.0 - 1.0;
  s.rough = textureGrad( uRoughArray, c, gx, gy ).r;
  return s;
}

float astroLayerRoughness( float base, float tex ) {
  return clamp( base + ( tex - 0.8 ) * 0.6, 0.04, 1.0 );
}
`,df=`
uniform float uSeasonSnow;
uniform float uAutumnWarmth;
uniform float uSpringTint;
`+sf,ff=`
vec3 astroP = vAstroWorldPos;
vec3 astroN = normalize( vAstroWorldNormal );
float astroDist = length( cameraPosition - astroP );
float astroDetail = 1.0 - smoothstep( uDetailFade.x, uDetailFade.y, astroDist );
vec4 astroNz = texture2D( uNoiseTex, astroP.xz * uNoiseScale );
vec4 astroNzFar = texture2D( uNoiseTex, astroP.xz * uNoiseScale * 0.173 + vec2( 0.31, 0.67 ) );

// --- Water depth & shore wetness (explicit attributes OR derived from water level)
float astroDepth = max( vAstroWater.x, uWaterLevel - astroP.y );
float astroSub = smoothstep( 0.0, 0.12, astroDepth );
float astroAbove = astroP.y - uWaterLevel + ( astroNz.g - 0.5 ) * uWetBand * 0.5;
float astroWet = max( vAstroWater.y, 1.0 - smoothstep( 0.0, uWetBand, astroAbove ) );
astroWet = clamp( max( astroWet, astroSub ), 0.0, 1.0 );
// Shore + bed are forced to sand/silt: grass can never bleed into lake edges.
float astroShore = smoothstep( 0.2, 0.65, astroWet );

// --- Slope / rock / snow weights
float astroSlope = 1.0 - clamp( astroN.y, 0.0, 1.0 );
float astroSteep = smoothstep( uRockSlope.x, uRockSlope.y, astroSlope + ( astroNz.r - 0.5 ) * 0.08 );
vec4 astroLw = clamp( vAstroLayers, 0.0, 1.0 );
float astroRockW = clamp( 1.0 - dot( astroLw, vec4( 1.0 ) ), 0.0, 1.0 );
astroLw = mix( astroLw, vec4( 0.0, 0.0, 1.0, 0.0 ), astroShore );
astroRockW *= 1.0 - astroShore;
astroLw *= 1.0 - astroSteep;
astroRockW = astroRockW * ( 1.0 - astroSteep ) + astroSteep;
// Winter: the snow line creeps down from the peaks to the shore as uSeasonSnow -> 1.
float astroSeasonS = uSeasonSnow * uSeasonSnow * ( 3.0 - 2.0 * uSeasonSnow );
float astroSeasonLine = mix( uSnowLine, uWaterLevel - 2.0, astroSeasonS );
float astroSnowH = smoothstep( astroSeasonLine - 3.0, astroSeasonLine + 3.0, astroP.y + ( astroNzFar.r - 0.5 ) * 8.0 );
// Snow clings to slightly steeper slopes in deep winter; true cliffs stay dark rock.
float astroFlat = 1.0 - smoothstep( 0.22 + 0.1 * uSeasonSnow, 0.5 + 0.08 * uSeasonSnow, astroSlope + ( astroNz.g - 0.5 ) * 0.1 );
float astroSnow = clamp( max( astroSnowH, uSnowCover ) * astroFlat * ( 1.0 - astroShore ), 0.0, 1.0 );
astroLw *= 1.0 - astroSnow;
astroRockW *= 1.0 - astroSnow;
astroLw.w += astroSnow;
float astroWsum = max( dot( astroLw, vec4( 1.0 ) ) + astroRockW, 1e-4 );
astroLw /= astroWsum;
astroRockW /= astroWsum;

// --- Seasons: spring freshness / autumn turn on green ground (all 0 = summer)
vec3 astroSeasonGround = vAstroGround.rgb;
{
  vec3 astroG0 = vAstroGround.rgb;
  float astroGreen = clamp( ( astroG0.g - max( astroG0.r, astroG0.b ) ) / max( astroG0.g, 1e-3 ) * 2.5, 0.0, 1.0 );
  // Spring: fresh light yellow-green meadows.
  vec3 astroSpring = astroG0 * vec3( 1.18, 1.22, 0.78 ) + vec3( 0.012, 0.02, 0.0 );
  astroSeasonGround = mix( astroSeasonGround, astroSpring, uSpringTint * astroGreen );
  // Autumn: varied gold / ochre / copper / rust / olive patches, luminance-matched.
  float astroVar = astroNzFar.g * 0.7 + astroNz.b * 0.3;
  vec3 astroAut = astroAutumnHue( astroVar );
  astroAut *= astroLuma( astroG0 ) / max( astroLuma( astroAut ), 1e-3 ) * 1.05;
  float astroTurn = uAutumnWarmth * astroGreen * smoothstep( 0.0, 0.6, uAutumnWarmth * 1.3 - astroNzFar.r * 0.3 + 0.15 );
  // Meadows turn more muted than trees: keep a quarter of the green.
  astroSeasonGround = mix( astroSeasonGround, mix( astroAut, astroG0, 0.25 ), astroTurn );
}
// Snow albedo: ACES-safe (~0.84-0.9 linear in winter) with cool blue-grey on slopes.
vec3 astroSnowTint = uSnowColor * mix( 1.0, 0.94, uSeasonSnow );
astroSnowTint *= mix( vec3( 1.0 ), vec3( 0.8, 0.87, 0.98 ), clamp( astroSlope * 3.0 + ( 0.5 - astroNz.r ) * 0.3, 0.0, 1.0 ) * 0.7 * uSeasonSnow );

// --- Base colours (palette, linear)
vec3 astroGroundCol = mix( astroSeasonGround, uWetSandColor, astroShore );
vec3 astroBedCol = mix( uSeabedColor, uDeepSeabedColor, smoothstep( 1.0, 10.0, astroDepth ) );
astroGroundCol = mix( astroGroundCol, astroBedCol, astroSub );
float astroGroundRough = mix( vAstroGround.a, 0.85, astroShore );
vec3 astroCliffCol = dot( vAstroSteep.rgb, vec3( 1.0 ) ) > 0.0001 ? vAstroSteep.rgb : uRockColor;
float astroCliffRough = vAstroSteep.a > 0.0 && vAstroSteep.a <= 1.0 ? vAstroSteep.a : uRockRoughness;
// Layered rock strata from the noise tile (sampled along height).
float astroStrata = texture2D( uNoiseTex, vec2( astroP.y * 0.045 + astroNz.r * 0.12, 0.37 ) ).g;
astroCliffCol *= mix( 0.82, 1.14, astroStrata );

// --- Detail layers (top projection; triplanar for rock)
vec2 astroUv = astroP.xz * uTexScale;
vec2 astroGx = dFdx( astroUv );
vec2 astroGy = dFdy( astroUv );
vec3 astroAlb = vec3( 0.0 );
vec3 astroPert = vec3( 0.0 );
float astroRough = 0.0;
AstroLayerSample astroS;
if ( astroLw.x > 0.003 ) {
  astroS = astroSampleLayer( 0.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.x * astroGroundCol * astroS.albedo;
  astroPert += astroLw.x * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.x * astroLayerRoughness( astroGroundRough, astroS.rough );
}
if ( astroLw.y > 0.003 ) {
  astroS = astroSampleLayer( 1.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.y * astroGroundCol * astroS.albedo;
  astroPert += astroLw.y * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.y * astroLayerRoughness( astroGroundRough, astroS.rough );
}
if ( astroLw.z > 0.003 ) {
  astroS = astroSampleLayer( 2.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.z * astroGroundCol * astroS.albedo;
  astroPert += astroLw.z * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.z * astroLayerRoughness( astroGroundRough, astroS.rough );
}
if ( astroLw.w > 0.003 ) {
  astroS = astroSampleLayer( 4.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.w * astroSnowTint * astroS.albedo;
  astroPert += astroLw.w * 0.6 * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.w * astroLayerRoughness( uSnowRoughness, astroS.rough );
}
if ( astroRockW > 0.003 ) {
  vec3 astroBw = pow( abs( astroN ), vec3( 4.0 ) );
  astroBw /= max( astroBw.x + astroBw.y + astroBw.z, 1e-4 );
  vec3 astroRockAlb = vec3( 0.0 );
  vec3 astroRockPert = vec3( 0.0 );
  float astroRockTex = 0.0;
  if ( astroBw.y > 0.02 ) {
    astroS = astroSampleLayer( 3.0, astroUv, astroGx, astroGy );
    astroRockAlb += astroBw.y * astroS.albedo;
    astroRockPert += astroBw.y * vec3( astroS.slope.x, 0.0, astroS.slope.y );
    astroRockTex += astroBw.y * astroS.rough;
  }
  if ( astroBw.x > 0.02 ) {
    vec2 uvx = astroP.zy * uTexScale;
    astroS = astroSampleLayer( 3.0, uvx, dFdx( uvx ), dFdy( uvx ) );
    astroRockAlb += astroBw.x * astroS.albedo;
    astroRockPert += astroBw.x * vec3( 0.0, astroS.slope.y, astroS.slope.x );
    astroRockTex += astroBw.x * astroS.rough;
  }
  if ( astroBw.z > 0.02 ) {
    vec2 uvz = astroP.xy * uTexScale;
    astroS = astroSampleLayer( 3.0, uvz, dFdx( uvz ), dFdy( uvz ) );
    astroRockAlb += astroBw.z * astroS.albedo;
    astroRockPert += astroBw.z * vec3( astroS.slope.x, astroS.slope.y, 0.0 );
    astroRockTex += astroBw.z * astroS.rough;
  }
  astroAlb += astroRockW * astroCliffCol * astroRockAlb;
  astroPert += astroRockW * 1.3 * astroRockPert;
  astroRough += astroRockW * astroLayerRoughness( astroCliffRough, astroRockTex );
}

// Macro variation hides tiling at distance.
astroAlb *= mix( 0.9, 1.1, astroNzFar.r );
// Wet shore: crisp darkening + glossier surface just above the waterline; rain wets everything a bit.
float astroWetDry = max( astroWet * ( 1.0 - astroSub ), uSurfaceWetness * 0.6 * ( 1.0 - astroSnow ) );
astroAlb *= mix( 1.0, 0.58, astroWetDry );
astroRough = mix( astroRough, 0.28, astroWetDry );
astroPert *= astroDetail * uNormalStrength * ( 1.0 - 0.6 * astroWetDry );

diffuseColor.rgb *= max( astroAlb, vec3( 0.0 ) );
`,pf=`
float roughnessFactor = clamp( roughness * astroRough, 0.04, 1.0 );
`,mf=`
{
  vec3 astroWn = normalize( astroN + astroPert );
  normal = normalize( ( viewMatrix * vec4( astroWn, 0.0 ) ).xyz );
  #ifdef DOUBLE_SIDED
    normal *= faceDirection;
  #endif
}
`;function hf(e,t){let n=Yd(e,`common`,cf,`after`,`terrain vertex`);n=Yd(n,`worldpos_vertex`,lf,`after`,`terrain vertex`);let r=Yd(t,`common`,uf+df,`after`,`terrain fragment`);return r=Yd(r,`map_fragment`,ff,`replace`,`terrain fragment`),r=Yd(r,`roughnessmap_fragment`,pf,`replace`,`terrain fragment`),r=Yd(r,`normal_fragment_maps`,mf,`replace`,`terrain fragment`),{vertexShader:n,fragmentShader:r}}var gf=[Y.ShallowWater,Y.Beach],_f=[Y.DeepOcean,Y.Ocean],vf=[Y.Rock,Y.Mountain],yf=class e extends Ua{isAstroTerrainMaterial=!0;astroUniforms;palette;options;lastCompiled=null;constructor(e=wd,t={}){super({color:0xffffff,roughness:1,metalness:0,flatShading:t.flatShading??!1}),this.name=`AstroTerrainMaterial`,this.palette=e,this.options=t;let n=t.textures??qd();this.biomeLut=Tf(e);let r=Ed(e,Y.Grassland).ground,i=Dd(e,gf,r),a=Dd(e,_f,i),o=Dd(e,vf,r),s=Dd(e,[Y.Snow],{albedo:[.9,.92,.95],roughness:.6,metalness:0}),c=Ed(e,Y.Grassland).ground,l=pd(Dd(e,[Y.Beach],i).albedo,.78),u=t.rockSlope??[.22,.42],d=t.detailFade??[80,450];this.astroUniforms={uAlbedoArray:{value:n.albedoArray},uNormalArray:{value:n.normalArray},uRoughArray:{value:n.roughnessArray},uNoiseTex:{value:n.noise},uTexScale:{value:t.textureScale??1/6},uNoiseScale:{value:t.noiseScale??1/48},uWaterLevel:{value:t.waterLevel??0},uWetBand:{value:t.wetBand??.6},uSnowLine:{value:t.snowLine??38},uSnowCover:{value:0},uSurfaceWetness:{value:0},uRockSlope:{value:new W(u[0],u[1])},uDetailFade:{value:new W(d[0],d[1])},uNormalStrength:{value:t.normalStrength??.65},uSeabedColor:{value:Zd(md(i.albedo,l,.4))},uDeepSeabedColor:{value:Zd(a.albedo)},uWetSandColor:{value:Zd(l)},uRockColor:{value:Zd(o.albedo)},uRockRoughness:{value:o.roughness},uSnowColor:{value:Zd(s.albedo)},uSnowRoughness:{value:s.roughness},uGrassColor:{value:Zd(c.albedo)},uGrassRoughness:{value:c.roughness},uBiomeLut:{value:this.biomeLut},...tf()},this.biomeSource=t.biomeSource??`biomeId`;let f={...this.defines??{},ASTRO_TERRAIN:``};this.biomeSource===`attributes`&&(f.ASTRO_BIOME_ATTRIBUTES=``),this.biomeSource===`biomeId`&&(f.ASTRO_BIOME_ID=``),this.defines=f}biomeLut;biomeSource;setSeasonUniforms(e){nf(this.astroUniforms,e)}getSeasonUniforms(){return rf(this.astroUniforms)}dispose(){this.biomeLut.dispose(),super.dispose()}onBeforeCompile(e){Object.assign(e.uniforms,this.astroUniforms);let t=hf(e.vertexShader,e.fragmentShader);e.vertexShader=t.vertexShader,e.fragmentShader=t.fragmentShader,this.lastCompiled=t}customProgramCacheKey(){return`astro-terrain-v2-`+this.biomeSource}clone(){return new e(this.palette,this.options)}};function bf(e=wd,t={}){return new yf(e,t)}function xf(e,t){e.astroUniforms.uWaterLevel.value=t}function Sf(e,t){e.astroUniforms.uSurfaceWetness.value=Cf(t.surfaceWetness),e.astroUniforms.uSnowCover.value=Cf(t.snowCover)}function Cf(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}function wf(e,t,n){let r=Ed(e,t),i=r.steep??n,a=[0,0,0,0];switch(r.textureLayer??_d.grass){case _d.grass:a[0]=1;break;case _d.forestFloor:a[1]=1;break;case _d.sand:a[2]=1;break;case _d.snow:a[3]=1}return[[r.ground.albedo[0],r.ground.albedo[1],r.ground.albedo[2],r.ground.roughness],[i.albedo[0],i.albedo[1],i.albedo[2],i.roughness],a]}function Tf(e){let t=new Float32Array(768),n=Dd(e,vf,Ed(e,Y.Grassland).ground);for(let r=0;r<64;r++){let i=wf(e,r,n);for(let e=0;e<3;e++)t.set(i[e]??[0,0,0,0],(e*64+r)*4)}let i=new xi(t,64,3,w,h);return i.name=`astro.terrain.biomeLut.`+e.id,i.magFilter=r,i.minFilter=r,i.generateMipmaps=!1,i.colorSpace=``,i.needsUpdate=!0,i}function Ef(e,t){let n=t.length,r=new Float32Array(n*4),i=new Float32Array(n*4),a=new Float32Array(n*4),o=new Map,s=Dd(e,vf,Ed(e,Y.Grassland).ground);for(let c=0;c<n;c++){let n=t[c]??Y.Grassland,l=o.get(n);if(!l){let t=wf(e,n,s);l={g:Float32Array.from(t[0]),s:Float32Array.from(t[1]),l:Float32Array.from(t[2])},o.set(n,l)}r.set(l.g,c*4),i.set(l.s,c*4),a.set(l.l,c*4)}return{aGround:new mr(r,4),aSteep:new mr(i,4),aLayers:new mr(a,4)}}var Df=`
#ifdef ASTRO_WATER_DEPTH_ATTRIBUTE
attribute float aWaterDepth;
#else
uniform float uDefaultDepth;
#endif
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying float vAstroDepth;
`,Of=`
{
  vec4 astroWp = vec4( transformed, 1.0 );
  mat3 astroNm = mat3( modelMatrix );
  #ifdef USE_BATCHING
    astroWp = batchingMatrix * astroWp;
    astroNm = astroNm * mat3( batchingMatrix );
  #endif
  #ifdef USE_INSTANCING
    astroWp = instanceMatrix * astroWp;
    astroNm = astroNm * mat3( instanceMatrix );
  #endif
  astroWp = modelMatrix * astroWp;
  vAstroWorldPos = astroWp.xyz;
  vAstroWorldNormal = normalize( astroNm * objectNormal );
  #ifdef ASTRO_WATER_DEPTH_ATTRIBUTE
    vAstroDepth = max( aWaterDepth, 0.0 );
  #else
    vAstroDepth = uDefaultDepth;
  #endif
}
`,kf=`
uniform sampler2D uNoiseTex;
uniform float uTime;
uniform vec3 uShallowColor;
uniform vec3 uDeepColor;
uniform vec3 uFoamColor;
uniform vec3 uAbsorption;
uniform float uClarity;
uniform float uMinOpacity;
uniform vec2 uWaveScale;
uniform vec4 uWaveDir;
uniform vec2 uWaveDir3;
uniform float uWaveStrength;
uniform float uFoamWidth;
uniform float uFoamSpeed;
uniform float uFoamAmount;
uniform vec3 uSkyColor;
uniform float uSkyReflection;
uniform float uHighlightClamp;
uniform vec2 uDetailFade;
uniform float uSeasonSnow;
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying float vAstroDepth;

// Soft knee: linear below k, asymptotically approaches 2k above it.
vec3 astroSoftClamp( vec3 x, float k ) {
  vec3 e = max( x - vec3( k ), vec3( 0.0 ) );
  return min( x, vec3( k ) ) + e / ( vec3( 1.0 ) + e / k );
}
`,Af=`
vec3 astroP = vAstroWorldPos;
vec3 astroView = normalize( cameraPosition - astroP );
float astroDist = length( cameraPosition - astroP );
float astroDepth = max( vAstroDepth, 0.0 );
float astroDetail = 1.0 - smoothstep( uDetailFade.x, uDetailFade.y, astroDist );

// --- Distance/footprint-filtered wave normals (slope field in noise B/A)
// Rotations (uv = R * p): 21 deg, 68 deg, 131 deg. Columns: (c, s), (-s, c).
const mat2 astroRot1 = mat2( 0.933580, 0.358368, -0.358368, 0.933580 );
const mat2 astroRot2 = mat2( 0.374607, 0.927184, -0.927184, 0.374607 );
const mat2 astroRot3 = mat2( -0.656059, 0.754710, -0.754710, -0.656059 );
// 35 deg rotation for the broad domain-warp lookup.
const mat2 astroRotW = mat2( 0.819152, 0.573576, -0.573576, 0.819152 );

vec2 astroFw = fwidth( astroP.xz );
float astroFoot = max( astroFw.x, astroFw.y );
float astroS1 = uWaveScale.x;
float astroS2 = uWaveScale.x * 1.618034; // golden ratio: non-harmonic
float astroS3 = uWaveScale.x * 0.373000; // broad swell, non-harmonic

// Gentle low-frequency domain warp breaks macro periodicity across open ocean.
vec2 astroWarpN = texture2D( uNoiseTex, astroRotW * ( astroP.xz * astroS3 * 0.31 ) + vec2( 0.37, 0.61 ) ).rg - 0.5;
vec2 astroPw = astroP.xz + astroWarpN * ( 0.42 / max( astroS1, 1e-4 ) );

float astroDeep = smoothstep( 1.5, 9.0, astroDepth );
// Distance fade: starts earlier over deep open ocean and for finer layers.
float astroFadeStart = mix( uDetailFade.x, uDetailFade.x * 0.55, astroDeep );
float astroFadeEnd = mix( uDetailFade.y, uDetailFade.y * 0.7, astroDeep );
float astroFar = smoothstep( astroFadeStart, astroFadeEnd, astroDist );
float astroA1 = ( 1.0 - smoothstep( 0.012, 0.07, astroFoot * astroS1 ) ) * ( 1.0 - astroFar * 0.85 );
float astroA2 = ( 1.0 - smoothstep( 0.012, 0.07, astroFoot * astroS2 ) ) * ( 1.0 - astroFar );
float astroA3 = ( 1.0 - smoothstep( 0.012, 0.07, astroFoot * astroS3 ) ) * ( 1.0 - astroFar * 0.45 );

// Sample slopes in texture space and rotate them back to world space (R^T * s).
vec2 astroT1 = texture2D( uNoiseTex, astroRot1 * ( astroPw * astroS1 ) + uWaveDir.xy * uTime ).ba * 2.0 - 1.0;
vec2 astroT2 = texture2D( uNoiseTex, astroRot2 * ( astroPw * astroS2 ) + uWaveDir.zw * uTime ).ba * 2.0 - 1.0;
vec2 astroT3 = texture2D( uNoiseTex, astroRot3 * ( astroPw * astroS3 ) + uWaveDir3 * uTime ).ba * 2.0 - 1.0;
vec2 astroD1 = vec2( dot( astroRot1[ 0 ], astroT1 ), dot( astroRot1[ 1 ], astroT1 ) );
vec2 astroD2 = vec2( dot( astroRot2[ 0 ], astroT2 ), dot( astroRot2[ 1 ], astroT2 ) );
vec2 astroD3 = vec2( dot( astroRot3[ 0 ], astroT3 ), dot( astroRot3[ 1 ], astroT3 ) );

float astroCalm = 0.35 + 0.65 * smoothstep( 0.0, 1.2, astroDepth );
// Open sea stays calmer and silkier than coastal water.
float astroOpenCalm = mix( 1.0, 0.7, astroDeep );
vec2 astroSlope = ( astroD1 * astroA1 * 0.8 + astroD2 * astroA2 * 0.45 + astroD3 * astroA3 * 0.55 )
  * uWaveStrength * astroCalm * astroOpenCalm;
vec3 astroWn = normalize( normalize( vAstroWorldNormal ) + vec3( -astroSlope.x, 0.0, -astroSlope.y ) );
float astroRetained = ( astroA1 * 0.8 + astroA2 * 0.45 + astroA3 * 0.55 ) / 1.8;
float astroFilterLoss = clamp( 1.0 - astroRetained * astroOpenCalm, 0.0, 1.0 );
float astroFres = pow( 1.0 - clamp( dot( astroWn, astroView ), 0.0, 1.0 ), 5.0 );

// --- Beer-Lambert absorption: turquoise shallows -> deep azure
vec3 astroT = exp( -uAbsorption * astroDepth );
vec3 astroBody = mix( uDeepColor, uShallowColor, astroT );
// Winter: cooler, deeper Nordic blue (less turquoise), transparency/glints untouched.
{
  float astroWl = dot( astroBody, vec3( 0.2126, 0.7152, 0.0722 ) );
  vec3 astroWinter = mix( vec3( astroWl ), astroBody, 0.55 ) * vec3( 0.72, 0.86, 1.12 ) * 0.9;
  astroBody = mix( astroBody, astroWinter, uSeasonSnow * 0.7 );
}
float astroTavg = dot( astroT, vec3( 1.0 / 3.0 ) );
float astroAlpha = mix( 1.0, uMinOpacity, clamp( astroTavg * uClarity, 0.0, 1.0 ) );
astroAlpha = mix( astroAlpha, 1.0, astroFres * 0.75 );

// --- Shoreline foam: crisp edge + bands washing towards the coast
float astroNzA = texture2D( uNoiseTex, astroP.xz * 0.11 + vec2( uTime * 0.013, -uTime * 0.009 ) ).g;
float astroNzB = texture2D( uNoiseTex, astroP.xz * 0.037 - vec2( uTime * 0.007, uTime * 0.004 ) ).r;
float astroBand = 1.0 - smoothstep( 0.0, uFoamWidth, astroDepth + ( astroNzB - 0.5 ) * uFoamWidth * 0.6 );
float astroPhase = fract( astroDepth / max( uFoamWidth, 1e-3 ) * 1.6 - uTime * uFoamSpeed + astroNzB * 1.7 );
float astroAaw = clamp( fwidth( astroPhase ) * 1.5, 0.01, 0.2 );
float astroWash = smoothstep( 0.55, 0.55 + astroAaw + 0.04, astroPhase ) * ( 1.0 - smoothstep( 0.7, 0.9, astroPhase ) );
float astroEdge = 1.0 - smoothstep( 0.02, 0.1 + 0.1 * astroNzA, astroDepth );
float astroFoam = astroEdge * ( 0.75 + 0.25 * astroNzA )
  + astroWash * astroBand * smoothstep( 0.3, 0.55, astroNzA ) * ( 0.4 + 0.6 * astroDetail );
astroFoam = clamp( astroFoam * uFoamAmount, 0.0, 1.0 );

vec3 astroFoamCol = mix( uFoamColor, uFoamColor * vec3( 0.86, 0.92, 1.0 ), uSeasonSnow );
astroFoam *= mix( 1.0, 0.8, uSeasonSnow );
diffuseColor.rgb *= mix( astroBody, astroFoamCol, astroFoam );
diffuseColor.a *= max( astroAlpha, astroFoam );
`,jf=`
float roughnessFactor = clamp( roughness + astroFilterLoss * 0.16 + astroFoam * 0.55, 0.02, 1.0 );
`,Mf=`
normal = normalize( ( viewMatrix * vec4( astroWn, 0.0 ) ).xyz );
`,Nf=`
totalEmissiveRadiance += uSkyColor * ( uSkyReflection * astroFres * ( 1.0 - astroFoam ) );
`,Pf=`
outgoingLight = astroSoftClamp( outgoingLight, uHighlightClamp );
`;function Ff(e,t){let n=Yd(e,`common`,Df,`after`,`water vertex`);n=Yd(n,`worldpos_vertex`,Of,`after`,`water vertex`);let r=Yd(t,`common`,kf,`after`,`water fragment`);return r=Yd(r,`map_fragment`,Af,`replace`,`water fragment`),r=Yd(r,`roughnessmap_fragment`,jf,`replace`,`water fragment`),r=Yd(r,`normal_fragment_maps`,Mf,`replace`,`water fragment`),r=Yd(r,`emissivemap_fragment`,Nf,`after`,`water fragment`),r=Yd(r,`opaque_fragment`,Pf,`before`,`water fragment`),{vertexShader:n,fragmentShader:r}}var If=class e extends Ua{isAstroWaterMaterial=!0;astroUniforms;palette;options;lastCompiled=null;waveSpeed;windDir;constructor(e=wd,t={}){super({color:0xffffff,roughness:e.water.roughness,metalness:0,transparent:!0,depthWrite:!0}),this.name=`AstroWaterMaterial`,this.palette=e,this.options=t;let n=t.textures??qd(),r=t.waveScale??[1/14,1/5.5],i=t.windDirection??[.8,.6];this.windDir=new W(i[0],i[1]),this.windDir.lengthSq()<1e-8&&this.windDir.set(1,0),this.windDir.normalize(),this.waveSpeed=t.waveSpeed??.035;let a=t.detailFade??[120,700],o=e.water;this.astroUniforms={uNoiseTex:{value:n.noise},uTime:{value:0},uShallowColor:{value:Zd(o.shallow)},uDeepColor:{value:Zd(o.deep)},uFoamColor:{value:Zd(o.foam)},uAbsorption:{value:Zd(o.absorption)},uClarity:{value:t.clarity??.85},uMinOpacity:{value:t.minOpacity??.18},uDefaultDepth:{value:t.defaultDepth??6},uWaveScale:{value:new W(r[0],r[1])},uWaveDir:{value:new Kt},uWaveDir3:{value:new W},uWaveStrength:{value:t.waveStrength??.32},uFoamWidth:{value:t.foamWidth??.9},uFoamSpeed:{value:t.foamSpeed??.18},uFoamAmount:{value:t.foamAmount??1},uSkyColor:{value:Zd(t.skyColor??md(o.shallow,[.55,.75,1],.7))},uSkyReflection:{value:t.skyReflection??.35},uHighlightClamp:{value:t.highlightClamp??2.5},uDetailFade:{value:new W(a[0],a[1])},...tf()},this.updateWaveDirections(),this.defines={...this.defines??{},ASTRO_WATER:``},(t.depthAttribute??!0)&&(this.defines.ASTRO_WATER_DEPTH_ATTRIBUTE=``)}updateWaveDirections(){let e=this.windDir,t=this.waveSpeed,n=(n,r)=>{let i=n*Math.PI/180,a=Math.cos(i),o=Math.sin(i);return[(e.x*a-e.y*o)*t*r,(e.x*o+e.y*a)*t*r]},r=1.6180339887,[i,a]=n(19,1),[o,s]=n(-41,r),[c,l]=n(73,1/r);this.astroUniforms.uWaveDir.value.set(i,a,o,s),this.astroUniforms.uWaveDir3.value.set(c,l)}setSeasonUniforms(e){nf(this.astroUniforms,e)}getSeasonUniforms(){return rf(this.astroUniforms)}setWind(e,t){e*e+t*t<1e-8||(this.windDir.set(e,t).normalize(),this.updateWaveDirections())}onBeforeCompile(e){Object.assign(e.uniforms,this.astroUniforms);let t=Ff(e.vertexShader,e.fragmentShader);e.vertexShader=t.vertexShader,e.fragmentShader=t.fragmentShader,this.lastCompiled=t}customProgramCacheKey(){return`astro-water-v3`+(this.options.depthAttribute??!0?`-a`:`-u`)}clone(){return new e(this.palette,this.options)}};function Lf(e=wd,t={}){return new If(e,t)}function Rf(e,t){Number.isFinite(t)&&(e.astroUniforms.uTime.value=t%3600)}function zf(e,t){let n=md(t.horizonColor,t.zenithColor,.35);e.astroUniforms.uSkyColor.value.set(n[0],n[1],n[2]),e.setWind(t.wind.x,t.wind.z);let r=Math.min(1,Math.max(0,t.wind.speed/12));e.astroUniforms.uWaveStrength.value=(e.options.waveStrength??.32)*(.7+.6*r)}var Bf=`
uniform sampler2D uNoiseTex;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindSpeed;
uniform float uSwayAmount;
uniform float uSwayHeight;
attribute float aTreeKind;
varying vec3 vAstroWorldNormal;
varying float vAstroTint;
varying vec3 vAstroBase;
varying float vAstroKind;
varying vec2 vAstroSeasonN;
`,Vf=`
{
  vec3 astroBase = vec3( 0.0 );
  mat3 astroRot = mat3( modelMatrix );
  vec4 astroBase4 = vec4( 0.0, 0.0, 0.0, 1.0 );
  #ifdef USE_INSTANCING
    astroBase4 = instanceMatrix * astroBase4;
    astroRot = astroRot * mat3( instanceMatrix );
  #endif
  #ifdef USE_BATCHING
    astroBase4 = batchingMatrix * astroBase4;
    astroRot = astroRot * mat3( batchingMatrix );
  #endif
  astroBase = ( modelMatrix * astroBase4 ).xyz;
  vAstroWorldNormal = normalize( astroRot * objectNormal );
  vAstroTint = textureLod( uNoiseTex, astroBase.xz * 0.0173 + vec2( 0.21, 0.83 ), 0.0 ).g;
  vAstroBase = astroBase;
  vAstroKind = aTreeKind;
  vAstroSeasonN = textureLod( uNoiseTex, astroBase.xz * 0.0731 + vec2( 0.57, 0.13 ), 0.0 ).rb;
  #ifdef ASTRO_FOLIAGE_WIND
    vec4 astroGust = textureLod( uNoiseTex, astroBase.xz * 0.011 - uWindDir * ( uTime * uWindSpeed * 0.02 ), 0.0 );
    float astroH = clamp( position.y / max( uSwayHeight, 1e-3 ), 0.0, 1.5 );
    vec2 astroSway = ( astroGust.ba * 2.0 - 1.0 ) * 0.6 + uWindDir * ( 0.25 + 0.75 * astroGust.r );
    transformed.xz += astroSway * ( astroH * astroH * uSwayAmount );
  #endif
}
`,Hf=`
uniform vec3 uSunTint;
uniform vec3 uShadowTint;
uniform float uHueVariation;
uniform float uSeasonSnow;
uniform float uAutumnWarmth;
uniform float uSpringTint;
varying vec3 vAstroWorldNormal;
varying float vAstroTint;
varying vec3 vAstroBase;
varying float vAstroKind;
varying vec2 vAstroSeasonN;
`+sf,Uf=`
{
  float astroUp = clamp( normalize( vAstroWorldNormal ).y * 0.5 + 0.5, 0.0, 1.0 );
  diffuseColor.rgb *= mix( uShadowTint, uSunTint, astroUp );
  vec3 astroHue = mix( vec3( 1.08, 1.0, 0.84 ), vec3( 0.9, 1.03, 1.02 ), vAstroTint );
  diffuseColor.rgb *= mix( vec3( 1.0 ), astroHue, uHueVariation );
}
`,Wf=`
{
  vec3 astroC = diffuseColor.rgb;
  float astroKind = clamp( vAstroKind, 0.0, 1.0 );
  float astroBroad = 1.0 - astroKind;
  float astroTreeRnd = astroHash12( floor( vAstroBase.xz * 3.0 ) + 0.5 );
  #ifdef ASTRO_FOLIAGE_LEAF
    float astroL = astroLuma( astroC );
    // Spring: young light yellow-green leaves (conifers only get fresh tips).
    vec3 astroSpring = astroC * vec3( 1.16, 1.26, 0.8 ) + vec3( 0.015, 0.025, 0.0 );
    astroC = mix( astroC, astroSpring, uSpringTint * ( 0.35 + 0.65 * astroBroad ) );
    // Autumn: every broadleaf tree picks its own gold/ochre/copper/rust/olive hue; some turn earlier.
    float astroVar = fract( vAstroSeasonN.x * 0.8 + astroTreeRnd * 0.6 );
    vec3 astroAut = astroAutumnHue( astroVar );
    astroAut *= clamp( astroL / max( astroLuma( astroAut ), 1e-3 ) * 1.25, 0.6, 1.6 );
    float astroEarly = vAstroSeasonN.y * 0.5 + astroTreeRnd * 0.5;
    float astroTurn = smoothstep( 0.0, 0.55, uAutumnWarmth * 1.35 - astroEarly * 0.45 ) * astroBroad;
    astroC = mix( astroC, astroAut, astroTurn );
    // Conifers stay dark green, deepening slightly in autumn/winter.
    astroC *= mix( 1.0, 0.9, max( uAutumnWarmth, uSeasonSnow ) * astroKind );
    // Winter broadleaf: bare, muted brown-grey crowns under the snow.
    astroC = mix( astroC, vec3( 0.11, 0.095, 0.085 ) * ( 0.8 + 0.4 * astroTreeRnd ), uSeasonSnow * astroBroad * 0.65 );
  #endif
  // Snow on upward-facing surfaces (ACES-safe ~0.86 albedo, cool blue-grey sides).
  float astroUpN = normalize( vAstroWorldNormal ).y;
  float astroHold = mix( 0.75, 1.0, astroKind );
  float astroSnowAmt = uSeasonSnow * astroHold * smoothstep( 0.05 - 0.35 * uSeasonSnow, 0.55, astroUpN + ( vAstroSeasonN.x - 0.5 ) * 0.3 );
  vec3 astroSnowCol = mix( vec3( 0.68, 0.75, 0.86 ), vec3( 0.86, 0.88, 0.91 ), clamp( astroUpN, 0.0, 1.0 ) );
  diffuseColor.rgb = mix( astroC, astroSnowCol, clamp( astroSnowAmt, 0.0, 1.0 ) );
}
`;function Gf(e,t){let n=Yd(e,`common`,Bf,`after`,`foliage vertex`);n=Yd(n,`begin_vertex`,Vf,`after`,`foliage vertex`);let r=Yd(t,`common`,Hf,`after`,`foliage fragment`);return r=Yd(r,`color_fragment`,Uf+Wf,`after`,`foliage fragment`),{vertexShader:n,fragmentShader:r}}var Kf=class e extends Ua{isAstroFoliageMaterial=!0;astroUniforms;palette;options;lastCompiled=null;constructor(e=wd,t={}){let n=t.style??Td[t.variant??`broadleaf`],r=t.part??`leaf`,i=r===`leaf`?n.leaf:n.trunk,a=Ed(e,Y.Grassland).ground.albedo,o=r===`leaf`?Math.min(1,Math.max(0,t.paletteHarmony??.2)):0,s=md(i.albedo,a,o);super({color:Xd(s),roughness:i.roughness,metalness:i.metalness,vertexColors:t.vertexColors??!1,flatShading:t.flatShading??!1}),this.name=`AstroFoliageMaterial`,this.palette=e,this.options=t;let c=t.textures??qd();this.astroUniforms={uNoiseTex:{value:c.noise},uTime:{value:0},uWindDir:{value:new W(.8,.6)},uWindSpeed:{value:1},uSwayAmount:{value:t.swayAmount??.12},uSwayHeight:{value:t.swayHeight??3},uSunTint:{value:Zd(n.sunTint)},uShadowTint:{value:Zd(n.shadowTint)},uHueVariation:{value:r===`leaf`?t.hueVariation??.6:.2},...tf()},this.defines={...this.defines??{},ASTRO_FOLIAGE:``},(t.wind??r===`leaf`)&&(this.defines.ASTRO_FOLIAGE_WIND=``),r===`leaf`&&(this.defines.ASTRO_FOLIAGE_LEAF=``)}setSeasonUniforms(e){nf(this.astroUniforms,e)}getSeasonUniforms(){return rf(this.astroUniforms)}onBeforeCompile(e){Object.assign(e.uniforms,this.astroUniforms);let t=Gf(e.vertexShader,e.fragmentShader);e.vertexShader=t.vertexShader,e.fragmentShader=t.fragmentShader,this.lastCompiled=t}customProgramCacheKey(){return`astro-foliage-v2`+(this.defines?.ASTRO_FOLIAGE_WIND===void 0?``:`-w`)+(this.defines?.ASTRO_FOLIAGE_LEAF===void 0?`-trunk`:`-leaf`)}clone(){return new e(this.palette,this.options)}};function qf(e=wd,t={}){return new Kf(e,t)}function Jf(e,t,n){Number.isFinite(t)&&(e.astroUniforms.uTime.value=t%3600),n&&n.x*n.x+n.z*n.z>1e-8&&(e.astroUniforms.uWindDir.value.set(n.x,n.z).normalize(),e.astroUniforms.uWindSpeed.value=Math.max(0,n.speed))}var Yf=new Map([[wd.id,wd]]),Xf=.32,Zf=38*Math.PI/180,Qf=11*Math.PI/180,$f=.35,ep=1.1,tp=Math.PI*2,np=e=>e<0?0:e>1?1:e,rp=(e,t,n)=>{let r=np((n-e)/(t-e));return r*r*(3-2*r)},ip=(e,t,n)=>e+(t-e)*n,ap=(e,t,n)=>[ip(e[0],t[0],n),ip(e[1],t[1],n),ip(e[2],t[2],n)],op=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],sp=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],cp=(e,t)=>{let n=sp(e);return ap(e,[n,n,n],t)},lp=(e,t,n)=>{let r=Math.hypot(e,t,n)||1;return{x:e/r,y:t/r,z:n/r}};function up(e){if(!Number.isFinite(e))return Xf;let t=(e%1+1)%1;return t>=1?0:t}function dp(e,t){let n=Math.abs(up(e)-up(t));return n>.5?1-n:n}function fp(e,t,n,r=0){let i=Math.cos(e),a=Math.sin(e),o=Math.cos(r),s=Math.sin(r),c=i*o,l=Math.sin(t)*s+Math.cos(t)*o*a,u=Math.sin(t)*o*a-Math.cos(t)*s,d=Math.cos(n),f=Math.sin(n);return lp(c*d+u*f,l,-c*f+u*d)}function pp(e,t=0){return fp(tp*(up(e)-.25),Zf,Qf,t)}function mp(e,t=0){return fp(tp*(up(e)-.25)+Math.PI,Zf+.12,Qf+.35,-t*.6)}var hp=[`spring`,`summer`,`autumn`,`winter`],gp=18*Math.PI/180,_p=26*Math.PI/180;function vp(e){let t=Math.sin(tp*(up(e)-.0625));return t>=0?t*gp:t*_p}function yp(e,t,n,r,i){let a=0;for(let o of[-1,0,1]){let s=e+o,c=rp(t,n,s)*(1-rp(r,i,s));c>a&&(a=c)}return a}function bp(e){let t=up(e);return{snowCoverage:yp(t,.7,.79,.94,1.04),autumnWarmth:yp(t,.47,.58,.68,.8),springTint:yp(t,-.02,.08,.17,.3)}}function xp(e,t,n){let r=Math.max(0,hp.indexOf(e)),i=Number.isFinite(t)?np(t):.5,a=(r+i)/4,o=a;n!==void 0&&Number.isFinite(n)&&dp(n,a)<=.2&&(o=up(n)),o=up(o);let s=hp.map((e,t)=>Math.max(0,Math.cos(tp*dp(o,.125+t*.25)))),c=s.reduce((e,t)=>e+t,0)||1;return{season:hp[r],seasonProgress:i,yearProgress:o,declination:vp(o),weights:{spring:s[0]/c,summer:s[1]/c,autumn:s[2]/c,winter:s[3]/c},visuals:bp(o)}}function Sp(e){let t=Math.min(Math.max(e,1e3),4e4)/100,n,r,i;t<=66?(n=255,r=99.4708025861*Math.log(t)-161.1195681661,i=t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307):(n=329.698727446*(t-60)**-.1332047592,r=288.1221695283*(t-60)**-.0755148492,i=255);let a=e=>{let t=np(e/255);return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},o=[a(n),a(r),a(i)];return op(o,1/(Math.max(o[0],o[1],o[2])||1))}function Cp(e){return 1-rp(.05,.26,e)}function wp(e){let t=1900+3900*rp(-.02,.55,e);return t+(2750-t)*.6*Cp(e)*rp(-.05,0,e)}var Tp=(e,t,n)=>Math.exp(-((e-t)*(e-t))/(2*n*n)),Ep={clear:{cloudCover:.12,precipitation:0,sunDimming:1,overcast:0,fogMultiplier:1,surfaceWetness:0,snowCover:0,windSpeed:2.5},cloudy:{cloudCover:.5,precipitation:0,sunDimming:.8,overcast:.2,fogMultiplier:1.1,surfaceWetness:0,snowCover:0,windSpeed:4},overcast:{cloudCover:.9,precipitation:0,sunDimming:.42,overcast:.6,fogMultiplier:1.3,surfaceWetness:.05,snowCover:0,windSpeed:4.5},rain:{cloudCover:.95,precipitation:.6,sunDimming:.32,overcast:.7,fogMultiplier:1.6,surfaceWetness:.8,snowCover:0,windSpeed:6},storm:{cloudCover:1,precipitation:1,sunDimming:.2,overcast:.82,fogMultiplier:2,surfaceWetness:1,snowCover:0,windSpeed:14},snow:{cloudCover:.9,precipitation:.55,sunDimming:.45,overcast:.65,fogMultiplier:1.7,surfaceWetness:.15,snowCover:.85,windSpeed:3.5},fog:{cloudCover:.6,precipitation:0,sunDimming:.55,overcast:.55,fogMultiplier:3.2,surfaceWetness:.2,snowCover:0,windSpeed:.8},"dust-storm":{cloudCover:.4,precipitation:0,sunDimming:.4,overcast:.3,fogMultiplier:3.6,surfaceWetness:0,snowCover:0,windSpeed:16}},Dp=[.075,.24,.68],Op=[.5,.68,.9],kp=[.26,.23,.19],Ap=[.12,.14,.4],jp=[.045,.075,.24],Mp=[1,.5,.2],Np=[.98,.42,.24],Pp=[.3,.17,.27],Fp=[.24,.15,.09],Ip=[.004,.007,.024],Lp=[.018,.026,.065],Rp=[.008,.01,.018],zp=[1,.46,.14],Bp=[1,.34,.2],Vp=[.62,.74,1],Hp=[.56,.7,.88],Up=[.95,.64,.4],Wp=[.72,.44,.38],Gp=[.025,.03,.075],Kp=[.42,.45,.5];function qp(e,t=`clear`,n=null){let r=up(e),i=Ep[t],a=n?.declination??0,o=n?.weights??{spring:0,summer:0,autumn:0,winter:0},s=pp(r,a),c=mp(r,a),l=s.y,u=rp(-.25,.07,l),d=Cp(l),f=Tp(l,.03,.12),p=rp(-.17,-.06,l)*(1-rp(-.025,.02,l)),m=rp(-.215,-.13,l)*(1-rp(-.07,-.015,l)),h=1-rp(-.27,-.13,l),g=Math.max(1800,wp(l)+(-420*o.autumn+120*o.summer)*rp(-.05,.05,l)+480*o.winter*rp(0,.3,l)),_=Sp(g),v=rp(-.03,.004,l),y=.66+.34*rp(0,.5,l),b=1+.04*o.summer-.1*o.winter,x=Math.min(3,2.75*v*y*i.sunDimming*b),S=rp(-.02,.12,c.y),C=Math.min($f,.26*S*h*(.55+.45*i.sunDimming)),w=Math.max(f,p),T=f*(1-.25*u),E=ap(ap(Ip,Dp,u),Ap,T*.6);E=ap(E,jp,m*.45*(1-h*.5));let D=ap(ap(Lp,Op,u),Mp,T*.85);D=ap(D,Np,p*.8),D=ap(D,Pp,m*(1-p)*.45);let O=ap(ap(Rp,kp,u),Fp,w*.6),k=ap(ap(Gp,Hp,u),Up,T*.8);k=ap(k,Wp,p*.7);let A=op(ap(zp,Bp,p),1-.5*i.overcast);if(n&&(E=ap(E,[.06,.22,.72],o.summer*u*.35),D=ap(D,[.56,.75,.95],o.spring*u*(1-f)*.25),A=ap(A,[1,.56,.12],o.autumn*.45),D=ap(D,[1,.62,.25],o.autumn*T*.3),k=ap(k,[.92,.7,.45],o.autumn*(u*.12+f*.2)),E=ap(E,[.13,.27,.6],o.winter*u*.4),D=ap(D,[.6,.72,.88],o.winter*u*(1-f)*.35),A=ap(A,[1,.45,.42],o.winter*.35),E=ap(E,[.06,.06,.26],o.winter*m*.45),D=ap(D,[.26,.17,.38],o.winter*m*(1-p)*.5),k=ap(k,[.5,.58,.72],o.winter*u*.25),k=ap(k,[.16,.13,.26],o.winter*m*(1-p)*.4)),i.overcast>0){let e=op(Kp,.15+.85*u);E=ap(cp(E,i.overcast),e,i.overcast*.6),D=ap(cp(D,i.overcast),e,i.overcast*.5),O=cp(O,i.overcast*.5),k=ap(cp(k,i.overcast),e,i.overcast*.5)}let j=Math.max(d*u,p),M=ap(ap(E,D,.45),ap(D,Up,.4),.35*j),N=ap(O,op(_,.18*u),.3+.25*j),P=Math.min(ep,.3+.64*u+.1*f+.08*p),F=Math.min(1,.2+.62*u+.1*f+.06*p),I=(.85+.15*u+.4*f)*i.fogMultiplier,L=h*(1-m*.6)*(1-i.cloudCover);return{timeOfDay:r,sunDirection:s,moonDirection:c,sunElevation:Math.asin(Math.max(-1,Math.min(1,l))),daylight:u,twilight:f,goldenHour:d,afterglow:p,blueHour:m,night:h,sunKelvin:g,sunColor:_,sunIntensity:x,moonColor:Vp,moonIntensity:C,zenithColor:E,horizonColor:D,groundColor:O,glowColor:A,ambientSkyColor:M,ambientGroundColor:N,hemiIntensity:P,envIntensity:F,fogColor:k,fogFactor:I,starVisibility:L,weather:t,preset:i,season:n}}var Jp=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  // Pin to just inside the far plane: never clipped, never occludes the world.
  gl_Position.z = gl_Position.w * 0.99995;
}
`,Yp=`
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSunColor;
uniform vec3 uMoonColor;
uniform vec3 uGlowColor;
uniform float uTwilight;
uniform float uAfterglow;
uniform float uBlueHour;
uniform float uNight;
uniform float uStars;
uniform float uCloudCover;
uniform float uTime;
uniform float uEnvMode;
varying vec3 vDir;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float up = clamp(h, 0.0, 1.0);

  // Rayleigh-like gradient with a soft haze band at the horizon.
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.5));
  col = mix(col, uHorizon, exp(-up * 16.0) * 0.3);
  col = mix(col, uGround, smoothstep(0.0, -0.2, h));

  // Warm sunrise/sunset glow hugging the horizon on the sun side, continuing
  // as a rich amber afterglow while the sun is just below the horizon.
  vec2 dxz = normalize(dir.xz + vec2(1e-5));
  vec2 sxz = normalize(uSunDir.xz + vec2(1e-5));
  float az = dot(dxz, sxz) * 0.5 + 0.5;
  float glowAmt = max(uTwilight, uAfterglow * 1.05);
  float band = exp(-abs(h - 0.015) * 5.0);
  col += uGlowColor * (glowAmt * band * pow(az, 2.4) * 1.1);
  // Softer, wider amber wash along the whole sun-side horizon.
  float wide = exp(-max(h, 0.0) * 3.2) * step(-0.05, h);
  col += uGlowColor * vec3(1.0, 0.9, 0.8) * (glowAmt * wide * az * az * 0.22);

  // Peach / rose transition above the glow, fading into the blue-hour sky.
  float peachBand = exp(-pow((h - 0.16) * 5.5, 2.0));
  vec3 peach = vec3(1.0, 0.52, 0.5);
  col = mix(col, peach * (0.35 + 0.65 * max(col.r, 0.25)), peachBand * glowAmt * (0.25 + 0.35 * az) * 0.55);
  // Blue hour: upper sky deepens to saturated blue-violet (Earth's shadow rising opposite the sun).
  float upper = smoothstep(0.12, 0.6, h);
  vec3 blueViolet = vec3(0.045, 0.07, 0.26);
  col = mix(col, blueViolet, upper * uBlueHour * 0.45);
  // Opposite the sun: dusky rose "belt of Venus" just above the horizon during afterglow.
  float anti = 1.0 - az;
  float venus = exp(-pow((h - 0.07) * 9.0, 2.0)) * anti * anti;
  col = mix(col, vec3(0.62, 0.36, 0.5), venus * uAfterglow * 0.35);

  // Mie forward-scattering halo (Henyey-Greenstein, g = 0.76).
  float cosA = dot(dir, uSunDir);
  float g = 0.76;
  float mie = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * cosA, 1e-4), 1.5) * 0.011;
  float sunVis = smoothstep(-0.12, 0.02, uSunDir.y);
  col += uSunColor * mie * sunVis * (0.55 + 0.6 * uTwilight) * (1.0 - 0.6 * uCloudCover);

  if (uEnvMode < 0.5) {
    float aboveHorizon = smoothstep(-0.02, 0.01, h);
    float disc = smoothstep(0.99955, 0.99988, cosA);
    col += uSunColor * disc * 5.0 * sunVis * aboveHorizon * (1.0 - 0.75 * uCloudCover);

    float cosM = dot(dir, uMoonDir);
    float mdisc = smoothstep(0.99935, 0.99968, cosM);
    float mhalo = pow(max(cosM, 0.0), 260.0) * 0.07;
    col += uMoonColor * (mdisc * 1.4 + mhalo) * uNight * aboveHorizon;

    vec3 cell = floor(dir * 260.0);
    float s = hash13(cell);
    float star = smoothstep(0.9968, 1.0, s);
    float twinkle = 0.65 + 0.35 * sin(uTime * 2.3 + s * 400.0);
    col += vec3(0.85, 0.9, 1.0) * star * twinkle * uStars * smoothstep(0.02, 0.25, h) * 1.3;
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Xp(e=!1){return new Va({name:e?`AstroSkyEnv`:`AstroSky`,vertexShader:Jp,fragmentShader:Yp,side:1,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uSunDir:{value:new G(0,1,0)},uMoonDir:{value:new G(0,-1,0)},uZenith:{value:new K},uHorizon:{value:new K},uGround:{value:new K},uSunColor:{value:new K},uMoonColor:{value:new K},uGlowColor:{value:new K},uTwilight:{value:0},uAfterglow:{value:0},uBlueHour:{value:0},uNight:{value:0},uStars:{value:0},uCloudCover:{value:0},uTime:{value:0},uEnvMode:{value:+!!e}}})}var Zp=(e,t)=>{e.setRGB(t[0],t[1],t[2],H)};function Qp(e,t,n){let r=e.uniforms;r.uSunDir.value.set(t.sunDirection.x,t.sunDirection.y,t.sunDirection.z),r.uMoonDir.value.set(t.moonDirection.x,t.moonDirection.y,t.moonDirection.z),Zp(r.uZenith.value,t.zenithColor),Zp(r.uHorizon.value,t.horizonColor),Zp(r.uGround.value,t.groundColor),Zp(r.uSunColor.value,t.sunColor),Zp(r.uMoonColor.value,t.moonColor),Zp(r.uGlowColor.value,t.glowColor),r.uTwilight.value=t.twilight,r.uAfterglow.value=t.afterglow,r.uBlueHour.value=t.blueHour,r.uNight.value=t.night,r.uStars.value=t.starVisibility,r.uCloudCover.value=t.preset.cloudCover,r.uTime.value=n}function $p(e,t=!1,n=48,r=24){let i=new Ma(e,n,r),a=Xp(t),o=new vi(i,a);return o.name=t?`AstroSkyDomeEnv`:`AstroSkyDome`,o.frustumCulled=!1,o.renderOrder=-1e3,o.castShadow=!1,o.receiveShadow=!1,t||(o.matrixAutoUpdate=!1,o.onBeforeRender=(e,t,n)=>{n.getWorldPosition(o.position),o.updateMatrix(),o.updateMatrixWorld(!0)}),{mesh:o,material:a,geometry:i,dispose(){o.removeFromParent(),i.dispose(),a.dispose()}}}function em(e){let t=e;if(!t||typeof t.getContext!=`function`||!t.capabilities||!t.extensions)return null;try{return new ys(e)}catch{return null}}var tm=(e,t)=>e.setRGB(t[0],t[1],t[2],H);function nm(e,t,n){e.shadow.mapSize.set(t,t);let r=e.shadow.camera;r.left=-n,r.right=n,r.top=n,r.bottom=-n,r.near=.5,r.far=n*5,r.updateProjectionMatrix();let i=2*n/t;e.shadow.bias=-25e-5,e.shadow.normalBias=i*1.1,e.shadow.radius=2}var rm=new G,im=new G,am=new G,om=new G(0,1,0),sm=new G(1,0,0),cm=new G;function lm(e,t,n,r=new G){if(am.set(t.x,t.y,t.z).normalize(),rm.crossVectors(Math.abs(am.y)>.98?sm:om,am).normalize(),im.crossVectors(am,rm).normalize(),r.set(e.x,e.y,e.z),!(n>0))return r;let i=r.dot(rm),a=r.dot(im);return r.addScaledVector(rm,Math.round(i/n)*n-i),r.addScaledVector(im,Math.round(a/n)*n-a),r}function um(e,t,n,r={}){let i=r.body??`earth`,a=Math.max(0,r.dayLengthSeconds??720),o=r.weather??`clear`,s=Math.max(4,r.shadowExtent??60),c=Math.max(1,r.viewDistance??120),l=Math.max(.001,r.envUpdateThreshold??.015),u=Math.max(256,Math.min(n.shadowMapSize,n.tier===`mobile`?1024:4096)),d=2*s/u,f=s*2.2,p=up(r.timeOfDay??.32),m=0,h=!1,g=t.fog,_=t.environment,v=t.environmentIntensity,y=e.shadowMap;r.enableRendererShadows!==!1&&y&&(y.enabled=!0);let b=new ko(0xffffff,0);b.name=`AstroSun`,nm(b,u,s);let x=new ko(0xffffff,0);x.name=`AstroMoon`,nm(x,u,s);let S=new mo(0xffffff,4473924,.5);S.name=`AstroHemi`,t.add(b,b.target,x,x.target,S);let C=new Pn(0xffffff,.002);t.fog=C;let w=$p(Math.max(10,r.skyRadius??500),!1);t.add(w.mesh);let T=em(e),E=new Fn,D=$p(50,!0,32,16);E.add(D.mesh);let O=null,k=NaN,A=null,j=null,M=NaN,N=null,P=Math.max(.001,r.seasonEnvThreshold??.01),F=new G,I=qp(p,o),L=ee();function R(e){return 1.2/Math.max(60,c*3.2)*e.fogFactor}function ee(){let e=I,t=e.preset,n=.6+Math.sin(m*.01)*.25;return{body:i,timeOfDay:e.timeOfDay,sunDirection:{...e.sunDirection},sunColor:e.sunColor,sunIntensity:e.sunIntensity,moonDirection:{...e.moonDirection},ambientSkyColor:e.ambientSkyColor,ambientGroundColor:e.ambientGroundColor,horizonColor:e.horizonColor,zenithColor:e.zenithColor,weather:e.weather,cloudCover:t.cloudCover,precipitation:t.precipitation,wind:{x:Math.cos(n),z:Math.sin(n),speed:t.windSpeed},fog:{color:e.fogColor,density:R(e)},surfaceWetness:t.surfaceWetness,snowCover:t.snowCover}}function te(e,t){lm(F,t,d,cm),e.target.position.copy(cm),e.position.set(cm.x+t.x*f,cm.y+t.y*f,cm.z+t.z*f),e.target.updateMatrixWorld(),e.updateMatrixWorld()}function ne(){let e=I;tm(b.color,e.sunColor),b.intensity=e.sunIntensity,te(b,e.sunDirection),tm(x.color,e.moonColor),x.intensity=e.moonIntensity,te(x,e.moonDirection);let n=e.sunDirection.y>-.02||e.moonDirection.y<.05;b.castShadow=n,x.castShadow=!n,tm(S.color,e.ambientSkyColor),tm(S.groundColor,e.ambientGroundColor),S.intensity=e.hemiIntensity,tm(C.color,e.fogColor),C.density=L.fog.density,Qp(w.material,e,m),Qp(D.material,e,m),t.environmentIntensity=e.envIntensity}function re(e){if(!T)return;let n=(j?.season??null)!==N||j!==null&&(Number.isNaN(M)||dp(M,j.yearProgress)>=P);if(e||n||Number.isNaN(k)||A!==o||dp(k,p)>=l)try{let e=T.fromScene(E,.04,.1,200);O?.dispose(),O=e,t.environment=e.texture,k=p,A=o,N=j?.season??null,M=j?.yearProgress??NaN}catch{T.dispose(),T=null}}function ie(e){I=qp(p,o,j),L=ee(),ne(),re(e)}ie(!0);let z=e=>typeof e==`object`&&!!e&&typeof e.x==`number`&&typeof e.z==`number`;return{sunLight:b,moonLight:x,hemiLight:S,skyDome:w.mesh,fog:C,get environmentAvailable(){return T!==null},get state(){return L},getState(){return L},getEvaluation(){return I},getTimeOfDay(){return p},setTimeOfDay(e){h||(p=up(e),ie(!0))},setDayLength(e){a=Number.isFinite(e)?Math.max(0,e):0},setWeather(e){h||e===o||(o=e,ie(!0))},setSeason(e,t,n){h||(j=xp(hp.includes(e)?e:`summer`,t,n),ie(!1))},getSeason(){return j},getSeasonUniforms(){return j?{...j.visuals}:{snowCoverage:0,autumnWarmth:0,springTint:0}},setViewDistance(e){!h&&e>0&&(c=e,ie(!1))},update(e,t,n){if(h)return;let r=Number.isFinite(e)?Math.max(0,Math.min(e,1)):0;m+=r,a>0&&(p=up(p+r/a));let i=z(t)?t:n;i&&F.set(i.x,i.y,i.z),ie(!1)},dispose(){h||(h=!0,t.remove(b,b.target,x,x.target,S),b.shadow.map?.dispose(),x.shadow.map?.dispose(),b.dispose(),x.dispose(),S.dispose(),w.dispose(),D.dispose(),t.fog===C&&(t.fog=g),O&&t.environment===O.texture&&(t.environment=_),t.environmentIntensity=v,O?.dispose(),O=null,T?.dispose(),T=null)}}}var dm=.35,fm=`
uniform float uTime;
uniform vec3 uCenter;
uniform float uArea;
uniform float uHeight;
uniform float uBase;
uniform vec2 uWind;
uniform float uMode;
uniform float uSize;
uniform float uPixelScale;
uniform float uOpacity;
attribute vec4 aRand;
varying float vAlpha;
varying vec3 vTint;
varying float vRot;
varying float vMode;

void main() {
  float leaf = step( 0.5, uMode );
  float fall = mix( 1.1, 1.6, leaf ) * ( 0.65 + 0.7 * aRand.x );
  float y01 = fract( position.y - uTime * fall / uHeight );

  // Wind drift (leaves are pushed harder sideways) + organic swirl.
  vec2 drift = uWind * uTime * mix( 0.45, 1.1, leaf ) * ( 0.6 + 0.8 * aRand.y );
  float ph = aRand.w * 6.2831853;
  float sw = uTime * ( 0.6 + aRand.z * 1.1 ) + ph;
  vec2 swirl = vec2( sin( sw ), cos( sw * 0.83 + ph ) ) * mix( 0.6, 1.6, leaf ) * ( 0.5 + aRand.z );

  // Wrap in a box that stays centred on uCenter (world-stable particles).
  vec2 rel = fract( position.xz + ( drift + swirl ) / uArea - uCenter.xz / uArea + 0.5 ) - 0.5;
  vec3 world = vec3( uCenter.x + rel.x * uArea, uCenter.y + uBase + y01 * uHeight, uCenter.z + rel.y * uArea );

  vec4 mv = viewMatrix * vec4( world, 1.0 );
  gl_Position = projectionMatrix * mv;
  float size = uSize * mix( 1.0, 2.2, leaf ) * ( 0.55 + 0.9 * aRand.x );
  gl_PointSize = clamp( size * uPixelScale / max( -mv.z, 0.1 ), 1.0, 48.0 );

  // Soft fades: top/bottom of the box, box edges and very close to the camera.
  float edge = 1.0 - smoothstep( 0.38, 0.5, max( abs( rel.x ), abs( rel.y ) ) );
  float vfade = smoothstep( 0.0, 0.08, y01 ) * ( 1.0 - smoothstep( 0.88, 1.0, y01 ) );
  float near = smoothstep( 0.6, 2.5, -mv.z );
  vAlpha = uOpacity * edge * vfade * near * mix( 0.55 + 0.45 * aRand.y, 1.0, leaf );

  // Leaf colours: gold, ochre, copper, rust-red.
  float k = aRand.z * 4.0;
  vec3 c = mix( vec3( 0.78, 0.52, 0.08 ), vec3( 0.66, 0.36, 0.07 ), smoothstep( 0.0, 1.0, k ) );
  c = mix( c, vec3( 0.66, 0.24, 0.06 ), smoothstep( 1.0, 2.0, k ) );
  c = mix( c, vec3( 0.52, 0.11, 0.05 ), smoothstep( 2.0, 3.0, k ) );
  c = mix( c, vec3( 0.80, 0.56, 0.12 ), smoothstep( 3.0, 4.0, k ) );
  vTint = mix( vec3( 0.88, 0.91, 0.96 ), c, leaf );
  vRot = uTime * ( 1.5 + 2.5 * aRand.y ) * ( aRand.w > 0.5 ? 1.0 : -1.0 ) + ph;
  vMode = leaf;
}
`,pm=`
varying float vAlpha;
varying vec3 vTint;
varying float vRot;
varying float vMode;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  float a;
  vec3 col = vTint;
  if ( vMode < 0.5 ) {
    // Soft round snowflake with a gentle glow falloff.
    float d = length( q );
    a = smoothstep( 0.5, 0.0, d );
    a *= a;
  } else {
    // Tumbling leaf: rotate, then a pointed ellipse that flips (cos scale) as it flutters.
    float c = cos( vRot ), s = sin( vRot );
    vec2 r = vec2( c * q.x - s * q.y, s * q.x + c * q.y );
    float flip = 0.35 + 0.65 * abs( cos( vRot * 0.7 ) );
    r.x /= flip;
    float shape = length( vec2( r.x * 2.1, r.y * 1.05 ) ) + abs( r.x ) * 0.9 * ( 0.5 - abs( r.y ) );
    a = 1.0 - smoothstep( 0.4, 0.47, shape );
    float vein = 1.0 - smoothstep( 0.0, 0.035, abs( r.x ) );
    col *= ( 1.0 - 0.25 * vein ) * ( 0.8 + 0.4 * flip );
  }
  a *= vAlpha;
  if ( a < 0.02 ) discard;
  gl_FragColor = vec4( col, a );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function mm(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var hm=e=>e!==void 0&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,gm=class{points;geometry;material;count;leafCount;modeValue=`none`;opacityValue=0;season={snowCoverage:0,autumnWarmth:0,springTint:0};time=0;disposed=!1;constructor(e={}){this.count=Math.max(1,Math.floor(e.count??1e3)),this.leafCount=Math.max(1,Math.round(this.count*.4));let t=mm(e.seed??1337),n=new Float32Array(this.count*3),r=new Float32Array(this.count*4);for(let e=0;e<this.count;e++){n[e*3]=t(),n[e*3+1]=t(),n[e*3+2]=t();for(let n=0;n<4;n++)r[e*4+n]=t()}this.geometry=new Or,this.geometry.setAttribute(`position`,new mr(n,3)),this.geometry.setAttribute(`aRand`,new mr(r,4));let i=Math.max(1,e.areaSize??90),a=Math.max(1,e.height??40);this.geometry.boundingSphere=new br(new G,Math.hypot(i,a)),this.material=new Va({name:`AstroSeasonalWeather`,vertexShader:fm,fragmentShader:pm,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:1,uniforms:{uTime:{value:0},uCenter:{value:new G},uArea:{value:i},uHeight:{value:a},uBase:{value:e.baseOffset??-6},uWind:{value:new W(.8,.6)},uMode:{value:0},uSize:{value:e.size??.32},uPixelScale:{value:800},uOpacity:{value:0}}}),this.points=new va(this.geometry,this.material),this.points.name=`AstroSeasonalWeather`,this.points.frustumCulled=!1,this.points.renderOrder=10,this.points.visible=!1}get object(){return this.points}get mode(){return this.modeValue}get opacity(){return this.opacityValue}attach(e){this.disposed||e.add(this.points)}detach(){this.points.removeFromParent()}setSeasonUniforms(e){this.season={snowCoverage:e.snowCoverage===void 0?this.season.snowCoverage:hm(e.snowCoverage),autumnWarmth:e.autumnWarmth===void 0?this.season.autumnWarmth:hm(e.autumnWarmth),springTint:e.springTint===void 0?this.season.springTint:hm(e.springTint)};let t=dm,n=e=>{let n=Math.min(1,Math.max(0,(e-t)/.65));return n*n*(3-2*n)},{snowCoverage:r,autumnWarmth:i}=this.season;r>t?(this.modeValue=`snow`,this.opacityValue=n(r),this.material.uniforms.uMode.value=0,this.geometry.setDrawRange(0,this.count)):i>t?(this.modeValue=`leaves`,this.opacityValue=n(i),this.material.uniforms.uMode.value=1,this.geometry.setDrawRange(0,this.leafCount)):(this.modeValue=`none`,this.opacityValue=0),this.material.uniforms.uOpacity.value=this.opacityValue,this.points.visible=this.modeValue!==`none`&&this.opacityValue>.001&&!this.disposed}setWind(e,t,n=2.5){let r=Math.hypot(e,t);if(!(r>1e-6)||!Number.isFinite(n))return;let i=Math.min(Math.max(n,0),16)*.35;this.material.uniforms.uWind.value.set(e/r*i,t/r*i)}setWeatherState(e){this.setWind(e.wind.x,e.wind.z,e.wind.speed)}setCenter(e){this.material.uniforms.uCenter.value.set(e.x,e.y,e.z)}setViewport(e,t=50){e>0&&t>0&&(this.material.uniforms.uPixelScale.value=e/(2*Math.tan(t*Math.PI/360)))}update(e,t){this.disposed||(Number.isFinite(e)&&e>0&&(this.time=(this.time+Math.min(e,.25))%3600),this.material.uniforms.uTime.value=this.time,t&&this.setCenter(t))}dispose(){this.disposed||(this.disposed=!0,this.points.visible=!1,this.points.removeFromParent(),this.geometry.dispose(),this.material.dispose())}},_m={height:`aHeight`,slope:`aSlope`,biome:`aBiome`,waterDepth:`aWaterDepth`,shoreWetness:`aShoreWetness`,moisture:`aMoisture`},vm=e=>(32>>e)+1,ym=e=>{let t=vm(e);return t*t+4*t},bm=e=>{let t=vm(e)-1;return t*t*6+4*t*12},xm=new Map;function Sm(e){let t=xm.get(e);if(t)return t;let n=vm(e),r=n-1,i=new Uint16Array(bm(e)),a=0;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let r=e*n+t,o=r+1,s=r+n,c=s+1;i[a++]=r,i[a++]=s,i[a++]=o,i[a++]=o,i[a++]=s,i[a++]=c}let o=(e,t)=>e===0?t:e===1?(n-1)*n+t:e===2?t*n:t*n+n-1;for(let e=0;e<4;e++){let t=n*n+e*n;for(let n=0;n<r;n++){let r=o(e,n),s=o(e,n+1),c=t+n,l=t+n+1;i[a++]=r,i[a++]=c,i[a++]=s,i[a++]=s,i[a++]=c,i[a++]=l,i[a++]=r,i[a++]=s,i[a++]=c,i[a++]=s,i[a++]=l,i[a++]=c}}return xm.set(e,i),i}var Cm={[Y.DeepOcean]:[.05,.08,.12],[Y.Ocean]:[.12,.16,.18],[Y.ShallowWater]:[.42,.4,.28],[Y.Beach]:[.76,.66,.42],[Y.Grassland]:[.24,.42,.1],[Y.Forest]:[.12,.3,.07],[Y.Rainforest]:[.07,.26,.06],[Y.Savanna]:[.52,.48,.2],[Y.Desert]:[.8,.62,.36],[Y.Steppe]:[.46,.44,.22],[Y.Taiga]:[.14,.24,.12],[Y.Tundra]:[.42,.42,.32],[Y.Snow]:[.9,.92,.95],[Y.Rock]:[.36,.33,.3],[Y.Mountain]:[.42,.39,.35],[Y.Wetland]:[.18,.28,.12],[Y.Farmland]:[.46,.4,.18]},wm=[.33,.31,.29];function Tm(e,t){return t?.biomes[e]?.ground.albedo??Cm[e]??[.5,.5,.5]}function Em(e,t,n,r,i){let{width:a,depth:o,tileSize:s,heights:c,slope:l,biomeIds:u,moisture:d}=e.data,f=e.waterDepth,p=e.shoreWetness,m=vm(r),h=1<<r,g=m*m+4*m,_=new Float32Array(g*3),v=new Float32Array(g*3),y=new Float32Array(g*3),b=new Float32Array(g),x=new Float32Array(g),S=new Float32Array(g),C=new Float32Array(g),w=new Float32Array(g),T=new Float32Array(g),E=(e,t)=>(t<0?0:t>=o?o-1:t)*a+(e<0?0:e>=a?a-1:e),D=(e,t,n)=>(e[E(t-1,n-1)]+e[E(t,n-1)]+e[E(t-1,n)]+e[E(t,n)])*.25,O=t*32,k=n*32,A=1/0,j=-1/0;for(let e=0;e<m;e++)for(let t=0;t<m;t++){let n=e*m+t,r=O+t*h,a=k+e*h,o=D(c,r,a);A=Math.min(A,o),j=Math.max(j,o),_[n*3]=r*s,_[n*3+1]=o,_[n*3+2]=a*s;let g=D(c,r-h,a),M=D(c,r+h,a),N=D(c,r,a-h),P=D(c,r,a+h),F=g-M,I=2*h*s,L=N-P,R=1/Math.hypot(F,I,L);F*=R,I*=R,L*=R,v[n*3]=F,v[n*3+1]=I,v[n*3+2]=L;let ee=E(r,a),te=D(l,r,a),ne=D(f,r,a),re=D(p,r,a),ie=u[ee];b[n]=o,x[n]=te,S[n]=ie,C[n]=ne,w[n]=re,T[n]=D(d,r,a);let z=Tm(ie,i),ae=i?.biomes[ie]?.steep?.albedo??wm,oe=Math.min(1,Math.max(0,(te-.6)/.8)),se=1-.35*Math.min(1,re)*(ne>0?.6:1);y[n*3]=(z[0]+(ae[0]-z[0])*oe)*se,y[n*3+1]=(z[1]+(ae[1]-z[1])*oe)*se,y[n*3+2]=(z[2]+(ae[2]-z[2])*oe)*se}let M=Math.max(1.5,h*1.5)*s,N=(e,t)=>e===0?t:e===1?(m-1)*m+t:e===2?t*m:t*m+m-1;for(let e=0;e<4;e++)for(let t=0;t<m;t++){let n=N(e,t),r=m*m+e*m+t;for(let e=0;e<3;e++)_[r*3+e]=_[n*3+e],v[r*3+e]=v[n*3+e],y[r*3+e]=y[n*3+e];_[r*3+1]=_[n*3+1]-M,b[r]=b[n],x[r]=x[n],S[r]=S[n],C[r]=C[n],w[r]=w[n],T[r]=T[n]}return{positions:_,normals:v,colors:y,height:b,slope:x,biome:S,waterDepth:C,shoreWetness:w,moisture:T,minY:A-M,maxY:j}}function Dm(e,t,n=wd){let r=new Or,i=Ef(n,e.biome);return r.setAttribute(`aGround`,i.aGround),r.setAttribute(`aSteep`,i.aSteep),r.setAttribute(`aLayers`,i.aLayers),r.setAttribute(`position`,new mr(e.positions,3)),r.setAttribute(`normal`,new mr(e.normals,3)),r.setAttribute(`color`,new mr(e.colors,3)),r.setAttribute(_m.height,new mr(e.height,1)),r.setAttribute(_m.slope,new mr(e.slope,1)),r.setAttribute(_m.biome,new mr(e.biome,1)),r.setAttribute(_m.waterDepth,new mr(e.waterDepth,1)),r.setAttribute(_m.shoreWetness,new mr(e.shoreWetness,1)),r.setAttribute(_m.moisture,new mr(e.moisture,1)),r.setIndex(new mr(Sm(t),1)),r.computeBoundingBox(),r.computeBoundingSphere(),r}var Om=[0,1,2],km=class{terrain;mesh;chunkCount;geomIds;instanceIds;currentLod;stale;minY;maxY;visible;box=new Xn;lodScale;palette;visibleChunks=0;lodCounts=[0,0,0];constructor(e,t,n={}){this.terrain=e,this.chunkCount=e.chunksX*e.chunksZ,this.lodScale=n.lodDistanceScale??1,this.palette=n.palette;let r=0,i=0;for(let e of Om)r+=ym(e),i+=bm(e);this.mesh=new na(this.chunkCount,r*this.chunkCount,i*this.chunkCount,t),this.mesh.name=`terrain`,this.mesh.frustumCulled=!1,this.mesh.perObjectFrustumCulled=!1,this.mesh.sortObjects=!1,this.geomIds=new Int32Array(this.chunkCount*3),this.instanceIds=new Int32Array(this.chunkCount),this.currentLod=new Int8Array(this.chunkCount),this.stale=new Uint8Array(this.chunkCount*3),this.minY=new Float32Array(this.chunkCount),this.maxY=new Float32Array(this.chunkCount),this.visible=new Uint8Array(this.chunkCount);for(let t=0;t<this.chunkCount;t++){let n=t%e.chunksX,r=Math.floor(t/e.chunksX);for(let i of Om){let a=Em(e,n,r,i,this.palette),o=Dm(a,i,this.palette);this.geomIds[t*3+i]=this.mesh.addGeometry(o,ym(i),bm(i)),o.dispose(),i===0&&(this.minY[t]=a.minY,this.maxY[t]=a.maxY)}this.instanceIds[t]=this.mesh.addInstance(this.geomIds[t*3+2]),this.currentLod[t]=2,this.visible[t]=1}}rebuildGeometry(e,t){let n=e%this.terrain.chunksX,r=Math.floor(e/this.terrain.chunksX),i=Em(this.terrain,n,r,t,this.palette),a=Dm(i,t,this.palette);this.mesh.setGeometryAt(this.geomIds[e*3+t],a),a.dispose(),t===0&&(this.minY[e]=i.minY,this.maxY[e]=i.maxY),this.stale[e*3+t]=0}rebuildChunk(e,t){if(e<0||t<0||e>=this.terrain.chunksX||t>=this.terrain.chunksZ)return;let n=t*this.terrain.chunksX+e,r=this.currentLod[n];for(let e of Om)this.stale[n*3+e]=1;this.rebuildGeometry(n,0),r!==0&&this.rebuildGeometry(n,r)}update(e,t){let n=32*this.terrain.data.tileSize,r=n*2.2*this.lodScale,i=n*4.6*this.lodScale,a=e.position;this.lodCounts[0]=this.lodCounts[1]=this.lodCounts[2]=0;let o=0;for(let e=0;e<this.chunkCount;e++){let s=e%this.terrain.chunksX,c=Math.floor(e/this.terrain.chunksX);this.box.min.set(s*n,this.minY[e],c*n),this.box.max.set((s+1)*n,this.maxY[e]+1,(c+1)*n);let l=t.intersectsBox(this.box);if(this.visible[e]===1!==l&&(this.visible[e]=+!!l,this.mesh.setVisibleAt(this.instanceIds[e],l)),!l)continue;o++;let u=this.box.distanceToPoint(a),d=u<r?0:u<i?1:2;d!==this.currentLod[e]&&(this.stale[e*3+d]&&this.rebuildGeometry(e,d),this.mesh.setGeometryIdAt(this.instanceIds[e],this.geomIds[e*3+d]),this.currentLod[e]=d),this.lodCounts[d]++}this.visibleChunks=o}visibleTriangles(){return(this.lodCounts[0]*bm(0)+this.lodCounts[1]*bm(1)+this.lodCounts[2]*bm(2))/3}dispose(){this.mesh.removeFromParent(),this.mesh.dispose()}},Am=class{terrain;material;group=new En;ocean;inland;constructor(e,t){this.terrain=e,this.material=t,this.group.name=`water`;let{width:n,depth:r,tileSize:i,seaLevel:a}=e.data,o=Math.max(n,r)*i*8,s=new Aa(o,o,1,1);s.rotateX(-Math.PI/2),s.setAttribute(`aWaterDepth`,new mr(new Float32Array(4).fill(12),1)),this.ocean=new vi(s,t),this.ocean.name=`ocean`,this.ocean.position.set(n*i/2,a,r*i/2),this.ocean.renderOrder=1,this.inland=new vi(this.buildInlandGeometry(),t),this.inland.name=`inland-water`,this.inland.renderOrder=1,this.group.add(this.ocean,this.inland)}rebuild(){let e=this.inland.geometry;this.inland.geometry=this.buildInlandGeometry(),e.dispose(),this.ocean.position.y=this.terrain.data.seaLevel}get triangles(){let e=this.inland.geometry.index;return 2+(e?e.count/3:0)}buildInlandGeometry(){let e=this.terrain,{width:t,depth:n,tileSize:r}=e.data,i=e.waterClass,a=e.waterSurface,o=e.waterDepth,s=0;for(let e=0;e<t*n;e++)(i[e]===2||i[e]===3)&&s++;let c=new Float32Array(s*12),l=new Float32Array(s*12),u=new Float32Array(s*4),d=s*4>65535?new Uint32Array(s*6):new Uint16Array(s*6),f=(e,r)=>{if(e<0||r<0||e>=t||r>=n)return!1;let a=i[r*t+e];return a===2||a===3},p=(e,n)=>{let r=0,i=0;for(let o=-1;o<=0;o++)for(let s=-1;s<=0;s++)f(e+s,n+o)&&(r+=a[(n+o)*t+e+s],i++);return i?r/i:0},m=0;for(let e=0;e<n;e++)for(let n=0;n<t;n++){if(!f(n,e))continue;let i=e*t+n,a=[[n,e],[n+1,e],[n,e+1],[n+1,e+1]];for(let e=0;e<4;e++){let[t,n]=a[e],s=m*4+e;c[s*3]=t*r,c[s*3+1]=p(t,n)+.02,c[s*3+2]=n*r,l[s*3+1]=1,u[s]=Math.max(.3,o[i])}let s=m*4;d.set([s,s+2,s+1,s+1,s+2,s+3],m*6),m++}let h=new Or;return h.setAttribute(`position`,new mr(c,3)),h.setAttribute(`normal`,new mr(l,3)),h.setAttribute(`aWaterDepth`,new mr(u,1)),h.setIndex(new mr(d,1)),h.computeBoundingSphere(),h}dispose(){this.group.removeFromParent(),this.ocean.geometry.dispose(),this.inland.geometry.dispose()}};function jm(e,t,n,r=1,i=Nu){let a=new Uint8Array(t*n);for(let o=0;o<n;o++)for(let s=0;s<t;s++)if((e.getMask(s,o)&i)!==0)for(let e=-r;e<=r;e++){let i=o+e;if(!(i<0||i>=n))for(let e=-r;e<=r;e++){let n=s+e;n>=0&&n<t&&(a[i*t+n]=1)}}return a}var Mm={[Y.Forest]:[.55,.15],[Y.Rainforest]:[.75,0],[Y.Taiga]:[.5,1],[Y.Savanna]:[.05,0],[Y.Grassland]:[.035,.2],[Y.Wetland]:[.12,.3],[Y.Steppe]:[.015,.5],[Y.Tundra]:[.01,1],[Y.Mountain]:[.02,1]};function Nm(){let e=new Oa(.42,0);e.translate(0,.95,0);let t=new Ea(.34,.6,6);t.translate(0,1.35,0);let n=Pm([e,t]);return e.dispose(),t.dispose(),n}function Pm(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=0;for(let e of t)n+=e.getAttribute(`position`).count;let r=new Float32Array(n*3),i=new Float32Array(n*3),a=0;for(let e of t){let t=e.getAttribute(`position`).array;r.set(t,a),e.computeVertexNormals(),i.set(e.getAttribute(`normal`).array,a),a+=t.length}let o=new Or;o.setAttribute(`position`,new mr(r,3)),o.setAttribute(`normal`,new mr(i,3));for(let n of t)e.includes(n)||n.dispose();return o}var Fm=class{terrain;seed;group=new En;trunks;crowns;maxTrees;trunkGeo;crownGeo;occupancy;treeKind;blockedCandidates=0;coniferCount=0;season={snowCoverage:0,autumnWarmth:0,springTint:0};constructor(e,t,n,r,i,a=null){this.terrain=e,this.seed=t,this.maxTrees=i,this.occupancy=a,this.group.name=`vegetation`,this.trunkGeo=new Ta(.05,.09,.8,5),this.trunkGeo.translate(0,.4,0),this.crownGeo=Nm(),this.treeKind=new Si(new Float32Array(Math.max(1,i)),1),this.crownGeo.setAttribute(`aTreeKind`,this.treeKind),this.trunks=new Ai(this.trunkGeo,n,i),this.crowns=new Ai(this.crownGeo,r,i);for(let e of[this.trunks,this.crowns])e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!0;this.trunks.name=`tree-trunks`,this.crowns.name=`tree-crowns`,this.group.add(this.trunks,this.crowns),this.rebuild()}get count(){return this.crowns.count}setSeasonUniforms(e){this.season=ef({...this.season,...e}),of([this.trunks.material,this.crowns.material],this.season)}getSeasonUniforms(){return{...this.season}}rebuild(e){e!==void 0&&(this.occupancy=e);let t=this.terrain,{width:n,depth:r,tileSize:i,biomeIds:a,slope:o}=t.data,s=this.occupancy?jm(this.occupancy,n,r,1):null,c=0,l=hu(this.seed^32485),u=[],d=[];for(let e=0;e<n*r;e++){let n=Mm[a[e]],r=l.nextFloat(),i=l.nextFloat(),f=l.nextFloat();!n||o[e]>.9||t.waterDepth[e]>0||r>=n[0]||(s&&s[e]===1?c++:(u.push(e),d.push(i,f,+(l.nextFloat()<n[1]))))}this.blockedCandidates=c;let f=Math.max(1,u.length/this.maxTrees),p=new Zt,m=new Dt,h=new G,g=new G,_=new G(0,1,0),v=new K,y=0,b=0,x=this.treeKind.array;for(let e=0;e<u.length&&y<this.maxTrees;e+=f){let r=Math.floor(e),a=u[r],o=a%n+.15+d[r*3]*.7,s=Math.floor(a/n)+.15+d[r*3+1]*.7,c=d[r*3+2]===1,f=.8+l.nextFloat()*.7;g.set(o*i,t.sampleHeight(o,s)-.05,s*i),m.setFromAxisAngle(_,l.nextFloat()*Math.PI*2),c?h.set(.7*f,1.5*f,.7*f):h.set(f*(.9+l.nextFloat()*.4),f,f*(.9+l.nextFloat()*.4)),p.compose(g,m,h),this.trunks.setMatrixAt(y,p),this.crowns.setMatrixAt(y,p);let S=.85+l.nextFloat()*.3;c?v.setRGB(.75*S,.9*S,.8*S):v.setRGB(S*(.9+l.nextFloat()*.2),S,S*.85),this.crowns.setColorAt(y,v),x[y]=+!!c,c&&b++,v.setRGB(S,S*.95,S*.9),this.trunks.setColorAt(y,v),y++}this.trunks.count=this.crowns.count=y,this.coniferCount=b,this.treeKind.needsUpdate=!0,this.trunks.instanceMatrix.needsUpdate=this.crowns.instanceMatrix.needsUpdate=!0,this.trunks.instanceColor&&(this.trunks.instanceColor.needsUpdate=!0),this.crowns.instanceColor&&(this.crowns.instanceColor.needsUpdate=!0),this.trunks.computeBoundingSphere(),this.crowns.computeBoundingSphere()}get triangles(){let e=e=>(e.index?e.index.count:e.getAttribute(`position`).count)/3;return this.count*(e(this.trunkGeo)+e(this.crownGeo))}dispose(){this.group.removeFromParent(),this.trunks.dispose(),this.crowns.dispose(),this.trunkGeo.dispose(),this.crownGeo.dispose()}},Im=class{state;goal;opts;pointers=new Map;keys=new Set;velX=0;velZ=0;lastMoveTime=0;pinchDist=0;pinchAngle=0;pinchMidY=0;el=null;tmp=new G;zoomInputEnabled=!0;framed=!1;pitchOffset=0;constructor(e){this.opts={bounds:e.bounds,heightAt:e.heightAt,minDistance:e.minDistance??6,maxDistance:e.maxDistance??340,clearance:e.clearance??1.5,damping:e.damping??10};let t=e.bounds,n=e.initial??{},r=n.target?.x??(t.minX+t.maxX)/2,i=n.target?.z??(t.minZ+t.maxZ)/2;this.goal={x:r,z:i,distance:n.distance??160,yaw:n.yaw??Math.PI*.25,pitch:n.pitch??.9},this.state={mode:`surface`,target:{x:r,y:this.groundAt(r,i),z:i},distance:this.goal.distance,yaw:this.goal.yaw,pitch:this.goal.pitch,fovDegrees:50,near:.5,far:2e3}}groundAt(e,t){return Math.max(0,this.opts.heightAt(e,t))}reset(e,t=160){this.goal.x=this.state.target.x=e.x,this.goal.z=this.state.target.z=e.z,this.goal.distance=this.state.distance=t,this.velX=this.velZ=0}flyTo(e,t=!1){let n=this.goal,r=this.state,i=this.opts;if(n.x=Math.min(i.bounds.maxX,Math.max(i.bounds.minX,e.target.x)),n.z=Math.min(i.bounds.maxZ,Math.max(i.bounds.minZ,e.target.z)),e.distance!==void 0&&(n.distance=Math.min(i.maxDistance,Math.max(i.minDistance,e.distance))),e.yaw!==void 0){let t=(e.yaw-n.yaw)%(Math.PI*2);t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),n.yaw+=t}e.pitch!==void 0&&(n.pitch=e.pitch),this.velX=this.velZ=0,t&&(r.target.x=n.x,r.target.z=n.z,r.target.y=this.groundAt(n.x,n.z),r.distance=n.distance,r.yaw=n.yaw,r.pitch=n.pitch)}get goalState(){return this.goal}attach(e){this.detach(),this.el=e,e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`pointermove`,this.onMove),e.addEventListener(`pointerup`,this.onUp),e.addEventListener(`pointercancel`,this.onUp),e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`contextmenu`,this.onContext),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur)}detach(){let e=this.el;e&&(e.removeEventListener(`pointerdown`,this.onDown),e.removeEventListener(`pointermove`,this.onMove),e.removeEventListener(`pointerup`,this.onUp),e.removeEventListener(`pointercancel`,this.onUp),e.removeEventListener(`wheel`,this.onWheel),e.removeEventListener(`contextmenu`,this.onContext),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.onBlur),this.el=null,this.pointers.clear(),this.keys.clear())}panPixels(e,t){let n=this.goal.distance*.0018,r=Math.sin(this.goal.yaw),i=Math.cos(this.goal.yaw),a=-e*n*i+t*n*-r,o=e*n*r+t*n*-i;this.goal.x+=a,this.goal.z+=o;let s=performance.now(),c=Math.max(1,s-this.lastMoveTime)/1e3;this.lastMoveTime=s,this.velX=this.velX*.6+a/c*.4,this.velZ=this.velZ*.6+o/c*.4}zoomBy(e){this.goal.distance=Math.min(this.opts.maxDistance,Math.max(this.opts.minDistance,this.goal.distance*e))}rotateBy(e,t){this.goal.yaw+=e,this.framed?this.pitchOffset=Math.min(.25,Math.max(-.3,this.pitchOffset+t)):this.goal.pitch+=t}setFraming(e,t,n=!0){this.framed=!0;let r=this.goal,i=this.state;r.distance=Math.max(this.opts.minDistance,e);let[a,o]=this.pitchLimits(r.distance);r.pitch=Math.min(o,Math.max(a,t+this.pitchOffset)),n&&(i.distance=r.distance,i.pitch=r.pitch)}clearFraming(){this.framed=!1,this.pitchOffset=0}get isFramed(){return this.framed}onContext=e=>e.preventDefault();onBlur=()=>this.keys.clear();onKeyDown=e=>{let t=e.target?.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&this.keys.add(e.key.toLowerCase())};onKeyUp=e=>{this.keys.delete(e.key.toLowerCase())};onWheel=e=>{if(e.preventDefault(),!this.zoomInputEnabled)return;let t=e.deltaMode===1?e.deltaY*16:e.deltaY;this.zoomBy(Math.exp(Math.max(-200,Math.min(200,t))*.0015))};onDown=e=>{this.el?.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.velX=this.velZ=0,this.lastMoveTime=performance.now(),this.pointers.size===2&&this.initPinch()};initPinch(){let[e,t]=[...this.pointers.values()];e&&t&&(this.pinchDist=Math.hypot(t.x-e.x,t.y-e.y),this.pinchAngle=Math.atan2(t.y-e.y,t.x-e.x),this.pinchMidY=(e.y+t.y)/2)}onMove=e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size===1)e.pointerType===`mouse`&&(t.button===2||t.button===1)?this.rotateBy(-n*.005,r*.004):this.panPixels(n,r);else if(this.pointers.size===2){let[e,t]=[...this.pointers.values()];if(!e||!t)return;let n=Math.hypot(t.x-e.x,t.y-e.y),r=Math.atan2(t.y-e.y,t.x-e.x),i=(e.y+t.y)/2;this.zoomInputEnabled&&this.pinchDist>0&&n>0&&this.zoomBy(this.pinchDist/n);let a=r-this.pinchAngle;a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),this.rotateBy(a,(i-this.pinchMidY)*.005),this.pinchDist=n,this.pinchAngle=r,this.pinchMidY=i}};onUp=e=>{this.pointers.delete(e.pointerId),this.el?.hasPointerCapture(e.pointerId)&&this.el.releasePointerCapture(e.pointerId),this.pointers.size===2&&this.initPinch(),performance.now()-this.lastMoveTime>80&&(this.velX=this.velZ=0)};pitchLimits(e){let t=(e-this.opts.minDistance)/(this.opts.maxDistance-this.opts.minDistance);return[.18+.6*Math.min(1,Math.max(0,t)),1.45]}update(e,t){let n=this.goal,r=this.opts,i=this.state,a=this.keys,o=420*e,s=0,c=0;if((a.has(`a`)||a.has(`arrowleft`))&&(s+=o),(a.has(`d`)||a.has(`arrowright`))&&(s-=o),(a.has(`w`)||a.has(`arrowup`))&&(c+=o),(a.has(`s`)||a.has(`arrowdown`))&&(c-=o),(s||c)&&(this.panPixels(s,c),this.velX=this.velZ=0),a.has(`q`)&&(n.yaw+=1.6*e),a.has(`e`)&&(n.yaw-=1.6*e),a.has(`r`)&&this.rotateBy(0,.9*e),a.has(`f`)&&this.rotateBy(0,-.9*e),this.pointers.size===0){n.x+=this.velX*e,n.z+=this.velZ*e;let t=Math.exp(-e*4);this.velX*=t,this.velZ*=t}n.x=Math.min(r.bounds.maxX,Math.max(r.bounds.minX,n.x)),n.z=Math.min(r.bounds.maxZ,Math.max(r.bounds.minZ,n.z));let[l,u]=this.pitchLimits(n.distance);n.pitch=Math.min(u,Math.max(l,n.pitch));let d=1-Math.exp(-e*r.damping);i.target.x+=(n.x-i.target.x)*d,i.target.z+=(n.z-i.target.z)*d,i.target.y+=(this.groundAt(i.target.x,i.target.z)-i.target.y)*d,i.distance+=(n.distance-i.distance)*d,i.yaw+=(n.yaw-i.yaw)*d,i.pitch+=(n.pitch-i.pitch)*d;let f=Math.cos(i.pitch),p=this.tmp.set(i.target.x+i.distance*f*Math.sin(i.yaw),i.target.y+i.distance*Math.sin(i.pitch),i.target.z+i.distance*f*Math.cos(i.yaw)),m=this.groundAt(p.x,p.z)+r.clearance;p.y<m&&(p.y=m),t.position.copy(p),t.lookAt(i.target.x,i.target.y,i.target.z),i.near=Math.max(.2,i.distance*.01),i.far=Math.max(1200,i.distance*8),(t.near!==i.near||t.far!==i.far)&&(t.near=i.near,t.far=i.far,t.updateProjectionMatrix())}},Lm={dirt:0,cobble:1,asphalt:2};function Rm(e,t){return Math.hypot(t.x-e.x,t.z-e.z)}function zm(e,t,n,r,i){let a=0+Math.max(1e-4,Math.sqrt(Rm(e,t))),o=a+Math.max(1e-4,Math.sqrt(Rm(t,n))),s=o+Math.max(1e-4,Math.sqrt(Rm(n,r))),c=a+(o-a)*i,l=(e,t,n,r)=>{let i=(c-n)/(r-n);return{x:e.x+(t.x-e.x)*i,z:e.z+(t.z-e.z)*i}},u=l(e,t,0,a),d=l(t,n,a,o),f=l(n,r,o,s);return l(l(u,d,0,o),l(d,f,a,s),a,o)}function Bm(e,t,n,r=.2){let i=e.length;if(i<2)return e.slice();let a=t=>e[Math.min(i-1,Math.max(0,t))],o=[a(0)];for(let e=0;e<i-1;e++){let s=a(e),c=a(e+1),l=e===0?t??{x:2*s.x-c.x,z:2*s.z-c.z}:a(e-1),u=e===i-2?n??{x:2*c.x-s.x,z:2*c.z-s.z}:a(e+2),d=Math.max(4,Math.ceil(Rm(s,c)/r));for(let e=1;e<=d;e++)o.push(e===d?c:zm(l,s,c,u,e/d))}return o}var Vm=class{pts;cum;length;constructor(e){let t=[];for(let n of e){if(!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;let e=t[t.length-1];(!e||Rm(e,n)>1e-6)&&t.push(n)}t.length===1&&t.push({x:t[0].x+.001,z:t[0].z}),this.pts=t,this.cum=new Float64Array(t.length);for(let e=1;e<t.length;e++)this.cum[e]=this.cum[e-1]+Rm(t[e-1],t[e]);this.length=this.cum[t.length-1]??0}pointAt(e){let t=this.pts.length;if(t===0)return{x:0,z:0};let n=Math.min(this.length,Math.max(0,e)),r=0,i=t-1;for(;i-r>1;){let e=r+i>>1;this.cum[e]<=n?r=e:i=e}let a=this.pts[r],o=this.pts[i],s=this.cum[i]-this.cum[r],c=s>1e-9?(n-this.cum[r])/s:0;return{x:a.x+(o.x-a.x)*c,z:a.z+(o.z-a.z)*c}}tangentAt(e,t=.3){let n=this.pointAt(e-t),r=this.pointAt(e+t),i=Rm(n,r);return i<1e-6&&(n=this.pts[0]??{x:0,z:0},r=this.pts[this.pts.length-1]??{x:1,z:0},i=Rm(n,r),i<1e-9)?{x:1,z:0}:{x:(r.x-n.x)/i,z:(r.z-n.z)/i}}};function Hm(e,t,n){let r=e(t,n);return Number.isFinite(r)?r:0}var Um=`
attribute float aRoadEra;
attribute vec4 aRoadFlags;
varying vec2 vAstroRoadUv;
varying float vAstroRoadEra;
varying vec4 vAstroRoadFlags;
varying vec3 vAstroRoadWorld;
`,Wm=`
{
  vAstroRoadUv = uv;
  vAstroRoadEra = aRoadEra;
  vAstroRoadFlags = aRoadFlags;
  vec4 astroRoadW = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    astroRoadW = instanceMatrix * astroRoadW;
  #endif
  vAstroRoadWorld = ( modelMatrix * astroRoadW ).xyz;
}
`,Gm=`
uniform sampler2D uNoiseTex;
uniform vec3 uRoadDirt;
uniform vec3 uRoadDirtDark;
uniform vec3 uRoadGravel;
uniform vec3 uRoadCobble;
uniform vec3 uRoadFlagstone;
uniform vec3 uRoadCurb;
uniform vec3 uRoadAsphalt;
uniform vec3 uRoadSidewalk;
uniform vec3 uRoadMarking;
uniform vec3 uRoadShoulder;
uniform vec4 uRoadRough;
uniform vec2 uRoadDetailFade;
uniform vec2 uRoadDash;
uniform float uRoadMarkingStrength;
uniform float uRoadEdgeNoise;
varying vec2 vAstroRoadUv;
varying float vAstroRoadEra;
varying vec4 vAstroRoadFlags;
varying vec3 vAstroRoadWorld;
float astroRoadRoughness = 0.9;
float astroAaStep( float edge, float x, float w ) { return smoothstep( edge - w, edge + w, x ); }
float astroBand( float x, float a, float b, float w ) { return astroAaStep( a, x, w ) * ( 1.0 - astroAaStep( b, x, w ) ); }
`,Km=`
{
  float jm = vAstroRoadFlags.x;
  float shoulder = clamp( vAstroRoadFlags.y, 0.0, 1.0 );
  float hw = max( vAstroRoadFlags.z, 0.05 );
  float sw = max( vAstroRoadFlags.w, 0.0 );
  float lat = abs( vAstroRoadUv.x );
  float along = vAstroRoadUv.y;
  vec2 wxz = vAstroRoadWorld.xz;
  float plaza = step( 0.975, jm );
  vec2 pc = mix( vec2( vAstroRoadUv.x, along ), wxz, plaza );
  // All derivatives before any branching (uniform control flow).
  float fpx = max( length( fwidth( pc ) ), 1e-4 );
  float latAa = max( fwidth( lat ), 1e-4 );
  float alongAa = max( fwidth( along ), 1e-4 );
  float jmAa = max( fwidth( jm ), 1e-4 );
  float uAa = max( fwidth( vAstroRoadUv.x ), 1e-4 );
  float viewDist = length( vViewPosition );
  float detail = ( 1.0 - smoothstep( uRoadDetailFade.x, uRoadDetailFade.y, viewDist ) ) * ( 1.0 - smoothstep( 0.06, 0.25, fpx ) );
  vec4 nLo = texture( uNoiseTex, wxz * 0.071 + vec2( 0.13, 0.57 ) );
  vec4 nHi = texture( uNoiseTex, wxz * 0.43 + vec2( 0.71, 0.29 ) );
  float era = vAstroRoadEra;
  vec3 col;
  float rough;
  if ( era < 0.5 ) {
    // Dirt / gravel track: warm, organic, two worn wheel ruts and a grassy crown.
    // ruts/crown follow the ribbon only; they fade out before plazas/caps (no fan-shaped rings)
    float trackW = 1.0 - smoothstep( 0.5, 0.97, jm );
    float rut = exp( -pow( ( lat - hw * 0.42 ) / ( hw * 0.14 ), 2.0 ) ) * trackW;
    float crown = ( 1.0 - smoothstep( 0.0, hw * 0.2, lat ) ) * trackW;
    col = mix( uRoadDirt, uRoadDirtDark, clamp( nLo.r * 0.8 + rut * 0.35 - 0.2, 0.0, 1.0 ) );
    col = mix( col, uRoadGravel, smoothstep( 0.55, 0.8, nHi.g ) * 0.5 * detail );
    col = mix( col, uRoadShoulder, crown * smoothstep( 0.45, 0.75, nLo.g ) * 0.35 );
    col *= mix( 1.0, 0.86 + 0.28 * nHi.b, detail );
    rough = uRoadRough.x - rut * 0.06;
  } else if ( era < 1.5 ) {
    // Cobble setts in running bond, mortar joints, per-stone tint, warm stone curb.
    vec2 sz = vec2( 0.26, 0.18 );
    vec2 sc = pc / sz;
    float row = floor( sc.y );
    sc.x += 0.5 * mod( row, 2.0 );
    vec2 cell = floor( sc );
    vec2 f = fract( sc );
    vec2 dj = min( f, 1.0 - f ) * sz;
    float joint = min( dj.x, dj.y );
    float stone = astroAaStep( 0.012 + 0.006 * nHi.r, joint, fpx );
    vec4 sId = textureLod( uNoiseTex, cell * vec2( 0.1373, 0.0917 ) + vec2( 0.31, 0.77 ), 0.0 );
    vec3 sCol = mix( uRoadCobble, uRoadFlagstone, sId.g ) * ( 0.84 + 0.32 * sId.r );
    float dome = smoothstep( 0.0, 0.06, joint );
    vec3 pat = mix( uRoadCobble * 0.55, sCol * ( 0.8 + 0.2 * dome ), stone );
    vec3 avg = mix( uRoadCobble, uRoadFlagstone, 0.5 ) * 0.9;
    col = mix( avg, pat, detail );
    rough = mix( uRoadRough.y + 0.08, uRoadRough.y - 0.06 * sId.b, stone * detail );
    float curb = astroAaStep( hw - 0.24, lat, latAa ) * ( 1.0 - astroAaStep( hw + 0.02, lat, latAa ) );
    float curbJ = textureLod( uNoiseTex, vec2( floor( pc.y / 0.7 ) * 0.173, 0.5 ), 0.0 ).g;
    col = mix( col, uRoadCurb * ( 0.9 + 0.2 * curbJ ), curb );
    rough = mix( rough, uRoadRough.w, curb );
  } else {
    // Asphalt: charcoal with aggregate, muted dashed centre line, edge lines or sidewalks, crosswalks.
    float roadw = hw - sw;
    col = uRoadAsphalt * ( 0.86 + 0.28 * nLo.r ) * mix( 1.0, 0.9 + 0.2 * nHi.g, detail );
    rough = uRoadRough.z + ( nLo.g - 0.5 ) * 0.08;
    // centre/edge lines are fully gone before the crosswalk band (jm 0.3..0.85) and the plaza
    float noJunction = 1.0 - smoothstep( 0.1, 0.22, jm );
    float ratio = uRoadDash.x / max( uRoadDash.y, 1e-3 );
    float fa = fract( along / max( uRoadDash.y, 1e-3 ) );
    float dw = alongAa / max( uRoadDash.y, 1e-3 );
    float dash = smoothstep( 0.0, dw, fa ) * ( 1.0 - smoothstep( ratio - dw, ratio + dw, fa ) );
    float center = ( 1.0 - astroAaStep( 0.06, lat, latAa ) ) * dash * noJunction * step( 2.4, roadw );
    float edgeLine = astroBand( lat, roadw - 0.38, roadw - 0.26, latAa ) * ( 1.0 - step( 0.01, sw ) ) * noJunction;
    float cwStripe = astroBand( fract( vAstroRoadUv.x / 0.9 + 0.25 ), 0.1, 0.55, uAa / 0.9 );
    float crosswalk = astroBand( jm, 0.3, 0.85, jmAa ) * ( 1.0 - astroAaStep( roadw - 0.3, lat, latAa ) ) * cwStripe * ( 1.0 - plaza );
    float markAmt = max( max( center, edgeLine ), crosswalk ) * uRoadMarkingStrength * mix( 0.6, 1.0, detail ) * ( 0.8 + 0.2 * nHi.r );
    col = mix( col, uRoadMarking, markAmt );
    rough = mix( rough, uRoadRough.w * 0.8, markAmt );
    if ( sw > 0.0 ) {
      float side = astroAaStep( roadw, lat, latAa ) * ( 1.0 - astroAaStep( hw + 0.02, lat, latAa ) );
      float curbBand = astroBand( lat, roadw, roadw + 0.16, latAa );
      float sj = min( fract( pc.y / 1.2 ), 1.0 - fract( pc.y / 1.2 ) ) * 1.2;
      float slabJ = 1.0 - astroAaStep( 0.012, sj, alongAa + fpx * 0.5 );
      vec3 swCol = uRoadSidewalk * ( 0.92 + 0.16 * nHi.g ) * ( 1.0 - 0.25 * slabJ * detail );
      swCol = mix( swCol, uRoadCurb, curbBand );
      col = mix( col, swCol, side );
      rough = mix( rough, uRoadRough.w, side );
    }
  }
  // Soft shoulder: the skirt beyond the paved edge is always warm earth (never curb/sidewalk
  // white), feathered with noise that is pinned to 0 at both ends so alpha is exactly 1 at the
  // paved edge and exactly 0 at the outer (terrain-tucked) edge: no hard rim, no floating lip.
  float skirt = max( smoothstep( 0.0, 0.2, shoulder ), astroAaStep( hw + 0.03, lat, latAa ) );
  vec3 earth = uRoadShoulder * ( 0.86 + 0.28 * nLo.b ) * mix( 1.0, 0.9 + 0.2 * nHi.g, detail );
  col = mix( col, earth, skirt * 0.85 );
  float jitter = ( nHi.r - 0.5 ) * uRoadEdgeNoise * ( era < 0.5 ? 1.6 : 0.8 );
  float e = clamp( shoulder + jitter * 4.0 * shoulder * ( 1.0 - shoulder ), 0.0, 1.0 );
  diffuseColor.rgb *= col;
  diffuseColor.a *= 1.0 - smoothstep( 0.04, 0.96, e );
  rough = mix( rough, uRoadRough.x, skirt );
  astroRoadRoughness = clamp( rough, 0.04, 1.0 );
}
`,qm=`
float roughnessFactor = astroRoadRoughness;
`;function Jm(e,t){let n=Yd(e,`common`,Um,`after`,`road vertex`);n=Yd(n,`begin_vertex`,Wm,`after`,`road vertex`);let r=Yd(t,`common`,Gm,`after`,`road fragment`);return r=Yd(r,`color_fragment`,Km,`after`,`road fragment`),r=Yd(r,`roughnessmap_fragment`,qm,`replace`,`road fragment`),{vertexShader:n,fragmentShader:r}}function Ym(e,t,n){let r=e.roads[t];return r?{albedo:r.albedo,roughness:r.roughness}:{albedo:n,roughness:.85}}var Xm=class e extends Ua{isAstroRoadMaterial=!0;astroUniforms;palette;options;lastCompiled=null;constructor(e=wd,t={}){let n=t.transparent??!0;super({color:0xffffff,roughness:.85,metalness:0,transparent:n,depthWrite:!0,polygonOffset:t.polygonOffset??!0,polygonOffsetFactor:t.polygonOffsetFactor??-1,polygonOffsetUnits:t.polygonOffsetUnits??-2}),this.name=`AstroRoadMaterial`,this.palette=e,this.options=t;let r=t.textures??qd(),i=Ym(e,`dirt`,[.35,.2,.09]),a=Ym(e,`gravel`,[.4,.33,.23]),o=Ym(e,`cobble`,[.35,.28,.2]),s=Ym(e,`flagstone`,[.43,.37,.29]),c=Ym(e,`curb`,[.5,.45,.38]),l=Ym(e,`asphalt`,[.05,.05,.06]),u=Ym(e,`sidewalk`,[.54,.49,.42]),d=Ym(e,`marking`,[.83,.79,.68]),f=Ed(e,Y.Grassland).ground.albedo,[p,m]=t.detailFade??[60,420],[h,g]=t.centerLineDash??[3,7];this.astroUniforms={uNoiseTex:{value:r.noise},uRoadDirt:{value:Zd(i.albedo)},uRoadDirtDark:{value:Zd(pd(i.albedo,.72))},uRoadGravel:{value:Zd(a.albedo)},uRoadCobble:{value:Zd(o.albedo)},uRoadFlagstone:{value:Zd(s.albedo)},uRoadCurb:{value:Zd(md(pd(c.albedo,.72),i.albedo,.12))},uRoadAsphalt:{value:Zd(l.albedo)},uRoadSidewalk:{value:Zd(md(pd(u.albedo,.74),i.albedo,.1))},uRoadMarking:{value:Zd(md(pd(d.albedo,.68),i.albedo,.06))},uRoadShoulder:{value:Zd(md(i.albedo,f,.45))},uRoadRough:{value:new Kt(i.roughness,o.roughness,l.roughness,u.roughness)},uRoadDetailFade:{value:new W(p,Math.max(p+1,m))},uRoadDash:{value:new W(h,Math.max(h+.1,g))},uRoadMarkingStrength:{value:Math.min(1,Math.max(0,t.markingStrength??.6))},uRoadEdgeNoise:{value:t.edgeNoise??.35}},this.defines={...this.defines??{},ASTRO_ROAD:``}}onBeforeCompile(e){Object.assign(e.uniforms,this.astroUniforms);let t=Jm(e.vertexShader,e.fragmentShader);e.vertexShader=t.vertexShader,e.fragmentShader=t.fragmentShader,this.lastCompiled=t}customProgramCacheKey(){return`astro-road-v2`}clone(){return new e(this.palette,this.options)}};function Zm(e=wd,t={}){return new Xm(e,t)}var Qm=`
attribute vec3 aAstroStruct;
varying vec3 vAstroStruct;
varying vec3 vAstroStructWorld;
varying vec3 vAstroStructNormal;
`,$m=`
{
  vAstroStruct = aAstroStruct;
  vec4 astroSW = vec4( transformed, 1.0 );
  mat3 astroSR = mat3( modelMatrix );
  #ifdef USE_INSTANCING
    astroSW = instanceMatrix * astroSW;
    astroSR = astroSR * mat3( instanceMatrix );
  #endif
  vAstroStructWorld = ( modelMatrix * astroSW ).xyz;
  vAstroStructNormal = normalize( astroSR * objectNormal );
}
`,eh=`
uniform sampler2D uNoiseTex;
uniform vec2 uStructDetailFade;
varying vec3 vAstroStruct;
varying vec3 vAstroStructWorld;
varying vec3 vAstroStructNormal;
float astroStructRough = 0.85;
`,th=`
{
  vec3 n = normalize( vAstroStructNormal );
  vec3 w = vAstroStructWorld;
  vec3 an = abs( n );
  vec2 pc = an.y > 0.7 ? w.xz : ( an.x > an.z ? w.zy : w.xy );
  float fpx = max( length( fwidth( pc ) ), 1e-4 );
  float detail = ( 1.0 - smoothstep( uStructDetailFade.x, uStructDetailFade.y, length( vViewPosition ) ) ) * ( 1.0 - smoothstep( 0.05, 0.2, fpx ) );
  vec4 nA = texture( uNoiseTex, pc * 0.21 + vec2( 0.17, 0.43 ) );
  vec4 nS = texture( uNoiseTex, vec2( ( w.x + w.z ) * 0.37, w.y * 0.06 ) );
  vec4 nG = texture( uNoiseTex, vec2( pc.x * 0.05, pc.y * 1.7 ) );
  float pattern = vAstroStruct.z;
  float tone = 0.88 + 0.24 * nA.r;
  // stone blocks (running bond, 0.55 x 0.3 m)
  vec2 bs = vec2( 0.55, 0.3 );
  vec2 bc = pc / bs;
  bc.x += 0.5 * mod( floor( bc.y ), 2.0 );
  vec2 bf = min( fract( bc ), 1.0 - fract( bc ) ) * bs;
  float mortar = 1.0 - astroStructStep( 0.015, min( bf.x, bf.y ), fpx );
  float isStone = 1.0 - step( 0.5, abs( pattern - 1.0 ) );
  float isWood = 1.0 - step( 0.5, abs( pattern - 2.0 ) );
  tone *= 1.0 - 0.35 * mortar * isStone * detail;
  tone *= mix( 1.0, 0.82 + 0.36 * nG.g, isWood * detail );
  float grime = smoothstep( 0.35, 0.8, nS.r ) * 0.18 + ( n.y < -0.5 ? 0.12 : 0.0 );
  diffuseColor.rgb *= tone * ( 1.0 - grime * mix( 0.5, 1.0, detail ) );
  astroStructRough = clamp( vAstroStruct.x + ( nA.g - 0.5 ) * 0.1 + mortar * isStone * 0.08, 0.04, 1.0 );
}
`,nh=`
float astroStructStep( float edge, float x, float w ) { return smoothstep( edge - w, edge + w, x ); }
`;function rh(e,t){let n=Yd(e,`common`,Qm,`after`,`bridge vertex`);n=Yd(n,`begin_vertex`,$m,`after`,`bridge vertex`);let r=Yd(t,`common`,eh+nh,`after`,`bridge fragment`);return r=Yd(r,`color_fragment`,th,`after`,`bridge fragment`),r=Yd(r,`roughnessmap_fragment`,`float roughnessFactor = astroStructRough;`,`replace`,`bridge fragment`),r=Yd(r,`metalnessmap_fragment`,`float metalnessFactor = vAstroStruct.y;`,`replace`,`bridge fragment`),{vertexShader:n,fragmentShader:r}}var ih=class e extends Ua{isAstroBridgeStructureMaterial=!0;astroUniforms;palette;options;lastCompiled=null;constructor(e=wd,t={}){super({color:0xffffff,roughness:.85,metalness:0,vertexColors:!0}),this.name=`AstroBridgeStructureMaterial`,this.palette=e,this.options=t;let n=t.textures??qd(),[r,i]=t.detailFade??[50,360];this.astroUniforms={uNoiseTex:{value:n.noise},uStructDetailFade:{value:new W(r,Math.max(r+1,i))}},this.defines={...this.defines??{},ASTRO_BRIDGE:``}}onBeforeCompile(e){Object.assign(e.uniforms,this.astroUniforms);let t=rh(e.vertexShader,e.fragmentShader);e.vertexShader=t.vertexShader,e.fragmentShader=t.fragmentShader,this.lastCompiled=t}customProgramCacheKey(){return`astro-bridge-structure-v1`}clone(){return new e(this.palette,this.options)}};function ah(e=wd,t={}){return new ih(e,t)}var oh={dirt:3.2,cobble:5.2,asphalt:9.6},sh={dirt:.75,cobble:.4,asphalt:.35},ch=class{pos=[];nor=[];uv=[];era=[];flags=[];idx=[];addVertex(e,t,n,r,i,a,o,s,c,l,u){let d=this.pos.length/3;return this.pos.push(e,t,n),this.nor.push(r.x,r.y,r.z),this.uv.push(i,a),this.era.push(o),this.flags.push(s,c,l,u),d}tri(e,t,n,r){let i=this.pos,a=i[e*3],o=i[e*3+1],s=i[e*3+2],c=i[t*3]-a,l=i[t*3+1]-o,u=i[t*3+2]-s,d=i[n*3]-a,f=i[n*3+1]-o,p=i[n*3+2]-s,m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;m*m+h*h+g*g>1e-14&&((r?m*r.x+h*r.y+g*r.z:h)>=0?this.idx.push(e,t,n):this.idx.push(e,n,t))}get vertexCount(){return this.pos.length/3}build(){let e=new Or;e.setAttribute(`position`,new q(this.pos,3)),e.setAttribute(`normal`,new q(this.nor,3)),e.setAttribute(`uv`,new q(this.uv,2)),e.setAttribute(`aRoadEra`,new q(this.era,1)),e.setAttribute(`aRoadFlags`,new q(this.flags,4));let t=this.vertexCount;return e.setIndex(t>65535?new gr(this.idx,1):new hr(this.idx,1)),e.computeBoundingBox(),e.computeBoundingSphere(),e}};function lh(e,t,n,r=.5){let i=Hm(e,t+r,n)-Hm(e,t-r,n),a=Hm(e,t,n+r)-Hm(e,t,n-r),o=new G(-i,2*r,-a),s=o.length();return s>1e-9?o.multiplyScalar(1/s):new G(0,1,0)}function uh(e,t,n){let r=e===`asphalt`&&n>0?n+.3:e===`cobble`?.5:.4;return Math.max(.05,Math.min(r,t*.45))}function dh(e,t,n,r){let i=n.get(t);if(!i||i.length!==2)return null;let a=i[0]===e?i[1]:i[0];if(a===e)return null;let o=r(e),s=r(a),c=.4,l=a.to===t?s.pointAt(s.length-c):s.pointAt(c),u=e.from===t?o.pointAt(c):o.pointAt(o.length-c),d=u.x-l.x,f=u.z-l.z,p=Math.hypot(d,f);return p<1e-9?null:(d/=p,f/=p,e.from===t?{x:d,z:f}:{x:-d,z:-f})}function fh(e,t={}){let n=e.width??t.defaultWidth?.[e.era]??oh[e.era],r=Math.max(.5,(Number.isFinite(n)?n:oh[e.era])/2),i=e.era===`asphalt`&&(e.hasSidewalks??!0)?t.sidewalkWidth??1.6:0;return{hw:r,sw:Math.min(Math.max(0,i),r*.35),shoulder:Math.max(.05,t.shoulderWidth?.[e.era]??sh[e.era])}}function ph(e){let t=new Map;for(let n of e.nodes)Number.isFinite(n.x)&&Number.isFinite(n.z)&&t.set(n.id,n);let n=[],r=[],i=new Map,a=new Set;for(let o of e.edges){let e=t.get(o.from),s=t.get(o.to);if(!e||!s||o.from===o.to||a.has(o.id)||Math.hypot(e.x-s.x,e.z-s.z)<.05&&!o.controlPoints?.length)r.push(o.id);else{a.add(o.id),n.push(o);for(let e of[o.from,o.to]){let t=i.get(e)??[];t.push(o),i.set(e,t)}}}return{nodes:t,edges:n,adjacency:i,skipped:r}}function mh(e,t,n){let r=e.controlPoints??[];if(e.from===t){let t=r[0]??n.get(e.to);return t?{x:t.x,z:t.z}:null}let i=r[r.length-1]??n.get(e.from);return i?{x:i.x,z:i.z}:null}function hh(e,t,n){let r=t.get(e.from),i=t.get(e.to),a=[{x:r.x,z:r.z}];for(let t of e.controlPoints??[])Number.isFinite(t.x)&&Number.isFinite(t.z)&&a.push({x:t.x,z:t.z});a.push({x:i.x,z:i.z});let o=r=>{if(!n)return null;let i=n.get(r)??[];if(i.length!==2)return null;let a=i[0]===e?i[1]:i[0];return a?mh(a,r,t):null};return new Vm(Bm(a,o(e.from),o(e.to)))}function gh(e){return{x:-e.z,z:e.x}}function _h(e,t){return e.x*t.z-e.z*t.x}function vh(e,t,n={}){let r=Math.max(.2,n.step??.6),i=n.lift??.035,a=n.shoulderLift??-.03,o=Math.max(.1,n.junctionRamp??4),s=Math.max(4,Math.round(n.capSegments??12)),c=n.normalSampleDistance??.5,l=(e,n)=>Hm(t,e,n),u=(e,n)=>lh(t,e,n,c),{nodes:d,edges:f,adjacency:p,skipped:m}=ph(e),h=new Map;for(let e of f){let t=fh(e,n);h.set(e.id,{edge:e,a:d.get(e.from),b:d.get(e.to),hw:t.hw,sw:t.sw,shoulder:t.shoulder,band:uh(e.era,t.hw,t.sw),era:Lm[e.era]??0,path:hh(e,d,p),trimStart:0,trimEnd:0})}let g=e=>h.get(e.id).path;for(let e of h.values()){let t=dh(e.edge,e.edge.from,p,g),n=dh(e.edge,e.edge.to,p,g);t&&(e.startTan=t),n&&(e.endTan=n)}let _=new Map;for(let[e,t]of p){if(t.length<3)continue;let r=d.get(e),i=[];for(let n of t){let t=h.get(n.id),a=n.from===e,o=t.path.length,s=Math.min(Math.max(t.hw,1),o*.33),c=t.path.pointAt(a?s:o-s),l=c.x-r.x,u=c.z-r.z,d=Math.hypot(l,u)||1;l/=d,u/=d,i.push({info:t,atStart:a,dir:{x:l,z:u},angle:Math.atan2(u,l),setback:0})}i.sort((e,t)=>e.angle-t.angle);let a=i.reduce((e,t)=>e+t.info.hw,0)/i.length,o=n.filletRadius??Math.min(4,Math.max(1.2,.45*a)),s=i.map(e=>e.info.hw*.75+.5);for(let e=0;e<i.length;e++){let t=(e+1)%i.length,n=i[e],r=i[t],a=r.angle-n.angle;if(a<=0&&(a+=Math.PI*2),a<Math.PI-.2){let i=Math.max(Math.sin(a),.12),c=Math.cos(a),l=n.info.hw+n.info.shoulder,u=r.info.hw+r.info.shoulder,d=o/Math.tan(Math.max(a,.12)/2);s[e]=Math.max(s[e],(u+l*c)/i+d),s[t]=Math.max(s[t],(l+u*c)/i+d)}}i.forEach((e,t)=>{e.setback=Math.min(s[t]+.1,e.info.path.length*.45),e.atStart?e.info.trimStart=e.setback:e.info.trimEnd=e.setback}),_.set(e,i)}let v=new ch,y=0,b=0,x=[],S=[],C=(e,t)=>{let n=e.path.pointAt(t),r=t<=1e-9&&e.startTan?e.startTan:t>=e.path.length-1e-9&&e.endTan?e.endTan:e.path.tangentAt(t);return{c:n,t:r,s:gh(r)}},w=(e,t)=>{let n=p.get(e);if(!n||n.length!==2||!(n[0]===t?n[1]:n[0]).isBridge)return null;let r=d.get(e);return(r.y!==void 0&&Number.isFinite(r.y)?r.y:l(r.x,r.z))+i},T=(e,t)=>{let n=.3,r=e.tangentAt(t-n),i=e.tangentAt(t+n);return Math.atan2(_h(r,i),r.x*i.x+r.z*i.z)/(2*n)},E=(e,t,n)=>{let r=e.path.length,i=.6,a=0,o=e=>{Math.abs(e)>Math.abs(a)+1e-12&&(a=e)},s=t=>{let n=p.get(t);if(!n||n.length!==2)return null;let r=n[0]===e.edge?n[1]:n[0];if(r.isBridge)return null;let i=r.from===t,a=e.edge.to===t;return{path:h.get(r.id).path,fromNode:i,flip:a!==i}},c=t=>{let n=s(t?e.edge.to:e.edge.from);if(!n)return null;let a=e.path.tangentAt(t?Math.max(0,r-i):Math.min(r,i)),o=n.path.tangentAt(n.fromNode?Math.min(n.path.length,i):Math.max(0,n.path.length-i)),c=n.flip?{x:-o.x,z:-o.z}:o,[l,u]=t?[a,c]:[c,a];return Math.atan2(_h(l,u),l.x*u.x+l.z*u.z)/(2*i)},l=.3,u=Math.ceil(n/l);for(let n=-u;n<=u;n++){let a=t+n*l;if(a>=i&&a<=r-i)o(T(e.path,a));else if(a>-.6&&a<i){let e=c(!1);e!==null&&o(e)}else if(a>r-i&&a<r+i){let e=c(!0);e!==null&&o(e)}else{let t=a>r,n=t?a-r:-a,c=s(t?e.edge.to:e.edge.from);if(!c)continue;let l=c.fromNode?n:c.path.length-n;if(l<i||l>c.path.length-i)continue;let u=T(c.path,l);o(c.flip?-u:u)}}return a};for(let e of h.values()){if(e.edge.isBridge){b++;continue}let t=e.path.length,n=e.trimStart,s=t-e.trimEnd,c=s-n;if(c<.05)continue;y++;let d=Math.max(1,Math.ceil(c/r)),f=e.hw,m=e.shoulder,h=f-e.band,g=[-(f+m),-f,-h,0,h,f,f+m],x=[1,0,0,0,0,0,1],S=_.has(e.edge.from),T=_.has(e.edge.to),D=n<=1e-9?w(e.edge.from,e.edge):null,O=e.trimEnd<=1e-9?w(e.edge.to,e.edge):null,k=(p.get(e.edge.from)?.length??0)===1,A=(p.get(e.edge.to)?.length??0)===1,j=2.5,M=null;for(let t=0;t<=d;t++){let r=t===d?s:n+c*t/d,{c:p,s:h}=C(e,r),_=0;S&&(_=Math.max(_,.95*(1-Math.min(1,(r-n)/o)))),T&&(_=Math.max(_,.95*(1-Math.min(1,(s-r)/o))));let y,b=f+m;y=t===0&&(S||k||D!==null)||t===d&&(T||A||O!==null)?0:E(e,r,b);let w=Math.abs(y)>1e-6?1/Math.abs(y):1/0,N=Math.min(1,.8*w/b),P=0,F=0;if(D!==null&&r-n<j){let e=1-(r-n)/j;P=e*e*(3-2*e),F=t===0?D:l(p.x,p.z)+i}if(O!==null&&s-r<j){let e=1-(s-r)/j,n=e*e*(3-2*e);n>P&&(P=n,F=t===d?O:l(p.x,p.z)+i)}let I=[];for(let t=0;t<g.length;t++){let n=g[t],o=n*y>0?n*N:n,s=p.x+h.x*o,c=p.z+h.z*o,d=l(s,c)+(x[t]?a:i);P>0&&!x[t]&&(d+=(F-d)*P),I.push(v.addVertex(s,d,c,u(s,c),n,r,e.era,_,x[t],f,e.sw))}if(M)for(let e=0;e<g.length-1;e++)v.tri(M[e],M[e+1],I[e]),v.tri(M[e+1],I[e+1],I[e]);M=I}}for(let[e,t]of p){if(t.length!==1)continue;let n=t[0];if(n.isBridge)continue;let r=h.get(n.id),o=n.from===e,c=o?0:r.path.length,{c:d,t:f,s:p}=C(r,c),m=o?{x:-f.x,z:-f.z}:f,g=c,_=v.addVertex(d.x,l(d.x,d.z)+i,d.z,u(d.x,d.z),0,g,r.era,1,0,r.hw,r.sw),y=r.hw-r.band,b=[Math.min(r.hw*.5,y*.6),y,r.hw,r.hw+r.shoulder],S=b.map(()=>[]);for(let e=0;e<=s;e++){let t=Math.PI*e/s,n=e===s?-1:Math.cos(t),c=e===s?0:Math.sin(t),f={x:p.x*n+m.x*c,z:p.z*n+m.z*c};for(let e=0;e<b.length;e++){let t=b[e],n=d.x+f.x*t,s=d.z+f.z*t,p=e===b.length-1,m=g+(o?-1:1)*c*t;S[e].push(v.addVertex(n,l(n,s)+(p?a:i),s,u(n,s),t,m,r.era,1,+!!p,r.hw,r.sw))}}for(let e=0;e<s;e++){v.tri(_,S[0][e],S[0][e+1]);for(let t=0;t+1<b.length;t++){let n=S[t],r=S[t+1];v.tri(n[e],r[e],n[e+1]),v.tri(n[e+1],r[e],r[e+1])}}x.push({nodeId:e,edgeId:n.id,x:d.x,z:d.z,radius:r.hw})}for(let[e,t]of _){let n=d.get(e),r={x:n.x,z:n.z},o=t.map(e=>{let t=e.info.path.length,n=e.atStart?e.info.trimStart:t-e.info.trimEnd,{c:r,t:a}=C(e.info,n),o=e.atStart?a:{x:-a.x,z:-a.z},s=gh(o),c=e.info.hw;return{arm:e,away:o,side:s,hw:c,band:e.info.band,sw:e.info.sw,shoulder:e.info.shoulder,flatY:e.info.edge.isBridge?l(r.x,r.z)+i:null,mid:r,cw:{x:r.x-s.x*c,z:r.z-s.z*c},ccw:{x:r.x+s.x*c,z:r.z+s.z*c}}}),s=Math.max(...o.map(e=>e.hw)),c=Math.max(...o.map(e=>e.sw)),f=Math.max(...o.map(e=>e.arm.info.era)),p=(e,t)=>{let n=e.length;for(let i=0;i<(t?n:n-1);i++){let t=e[i],a=e[(i+1)%n];if(_h({x:t.x-r.x,z:t.z-r.z},{x:a.x-r.x,z:a.z-r.z})<=1e-6)return!1}return!0},m=[],h=[];for(let e=0;e<o.length;e++){let t=o[e],n=o[(e+1)%o.length],i=t.ccw,a=n.cw,s=Math.hypot(a.x-i.x,a.z-i.z),c=Math.max(4,Math.ceil(s*1.3/.5)),l=_h(t.away,n.away),u={x:a.x-i.x,z:a.z-i.z},d=[],f=!1;if(Math.abs(l)>.001){let e=_h(u,n.away)/l,r=_h(u,t.away)/l;if(e<-.05&&r<-.05){let n={x:i.x+t.away.x*e,z:i.z+t.away.z*e};for(let e=0;e<=c;e++){let t=e/c,r=(1-t)*(1-t),o=2*t*(1-t),s=t*t;d.push({x:r*i.x+o*n.x+s*a.x,z:r*i.z+o*n.z+s*a.z})}f=p(d,!1)}}if(!f){let e=.4*s,r={x:i.x-t.away.x*e,z:i.z-t.away.z*e},o={x:a.x-n.away.x*e,z:a.z-n.away.z*e};d=[];for(let e=0;e<=c;e++){let t=e/c,n=1-t,s=n*n*n,l=3*n*n*t,u=3*n*t*t,f=t*t*t;d.push({x:s*i.x+l*r.x+u*o.x+f*a.x,z:s*i.z+l*r.z+u*o.z+f*a.z})}f=p(d,!1)}if(!f){let e=Math.hypot(i.x-r.x,i.z-r.z),t=Math.hypot(a.x-r.x,a.z-r.z),n=Math.atan2(i.z-r.z,i.x-r.x),o=Math.atan2(a.z-r.z,a.x-r.x);for(;o<=n;)o+=Math.PI*2;d=[];for(let s=0;s<=c;s++){let l=s/c,u=n+(o-n)*l,f=e+(t-e)*l;d.push(s===0?i:s===c?a:{x:r.x+Math.cos(u)*f,z:r.z+Math.sin(u)*f})}}let h=[];for(let e=0;e<d.length;e++){let r=d[e],i;if(e===0)i=t.side;else if(e===d.length-1)i={x:-n.side.x,z:-n.side.z};else{let t=d[e-1],n=d[e+1],r=n.x-t.x,a=n.z-t.z,o=Math.hypot(r,a)||1;i={x:a/o,z:-r/o}}let a=d.length>1?e/(d.length-1):0,o=(e,t)=>e+(t-e)*a,s=o(t.shoulder,n.shoulder);if(e>0&&e<d.length-1){let t=d[e-1],n=d[e+1],i=Math.hypot(n.x-t.x,n.z-t.z),a=Math.hypot(r.x-t.x,r.z-t.z),o=Math.hypot(n.x-r.x,n.z-r.z),c=Math.abs(_h({x:r.x-t.x,z:r.z-t.z},{x:n.x-t.x,z:n.z-t.z})),l=c>1e-9?i*a*o/(2*c):1/0;s=Math.min(s,.8*l)}h.push({p:r,out:i,sh:s,hw:o(t.hw,n.hw),sw:o(t.sw,n.sw),band:o(t.band,n.band),flatY:e===0?t.flatY:e===d.length-1?n.flatY:null})}m.push(h)}let g=e=>{let t=[];for(let n=0;n<o.length;n++){let i=o[n];t.push({p:i.mid,u:0,hw:i.hw,sw:i.sw,flatY:i.flatY});let a=m[n];a.forEach((n,i)=>{let o,s=i===0||i===a.length-1;if(!e||s)o={x:n.p.x-n.out.x*n.band,z:n.p.z-n.out.z*n.band};else{let e=n.p.x-r.x,t=n.p.z-r.z,i=Math.hypot(e,t)||1,a=Math.max(.2,1-n.band/i);o={x:r.x+e*a,z:r.z+t*a}}t.push({p:o,u:n.hw-n.band,hw:n.hw,sw:n.sw,flatY:n.flatY})})}return t},_=g(!1);p(_.map(e=>e.p),!0)||(_=g(!0)),h.push(..._);let y=l(r.x,r.z)+i,b=v.addVertex(r.x,y,r.z,u(r.x,r.z),0,0,f,1,0,s,c),x=[1/3,2/3,1],w=x.map(()=>[]);for(let e of h)x.forEach((t,n)=>{let a=r.x+(e.p.x-r.x)*t,o=r.z+(e.p.z-r.z)*t,s=t===1&&e.flatY!==null?e.flatY:l(a,o)+i;w[n].push(v.addVertex(a,s,o,u(a,o),e.u*t,0,f,1,0,e.hw,e.sw))});let T=h.length;for(let e=0;e<T;e++){let t=(e+1)%T;v.tri(b,w[0][e],w[0][t]);for(let n=0;n<2;n++){let r=w[n],i=w[n+1];v.tri(r[e],i[e],r[t]),v.tri(r[t],i[e],i[t])}}let E=0;m.forEach(e=>{let t=null;e.forEach(e=>{let n=e.p.x-e.out.x*e.band,o=e.p.z-e.out.z*e.band,s=e.p.x+e.out.x*e.sh,c=e.p.z+e.out.z*e.sh;E=Math.max(E,Math.hypot(s-r.x,c-r.z));let d=e.flatY??l(n,o)+i,p=e.flatY??l(e.p.x,e.p.z)+i,m=[v.addVertex(n,d,o,u(n,o),e.hw-e.band,0,f,1,0,e.hw,e.sw),v.addVertex(e.p.x,p,e.p.z,u(e.p.x,e.p.z),e.hw,0,f,1,0,e.hw,e.sw),v.addVertex(s,l(s,c)+a,c,u(s,c),e.hw+e.sh,0,f,1,1,e.hw,e.sw)];if(t)for(let e=0;e<2;e++)v.tri(t[e],t[e+1],m[e]),v.tri(t[e+1],m[e+1],m[e]);t=m})}),S.push({nodeId:e,x:r.x,y,z:r.z,degree:t.length,setbacks:t.map(e=>({edgeId:e.info.edge.id,setback:e.setback})),radius:E})}let D=v.build(),O=!n.material,k=n.material??Zm(n.palette),A=new vi(D,k);A.name=`AstroRoads`,A.receiveShadow=!0,A.renderOrder=1;let j=new Map;for(let e of h.values())j.set(e.edge.id,{start:e.trimStart,end:e.trimEnd});let M=!1;return{geometry:D,mesh:A,material:k,ownsMaterial:O,stats:{vertexCount:v.vertexCount,triangleCount:v.idx.length/3,ribbonCount:y,junctionCount:S.length,deadEndCount:x.length,bridgeEdgesSkipped:b,skippedEdges:m},junctions:S,deadEnds:x,trims:j,get disposed(){return M},dispose(){M||(M=!0,D.dispose(),O&&k.dispose())}}}var yh=new G(0,1,0);function bh(e,t,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a];a>0&&(i+=o.distanceTo(e[a-1]));let s=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],l=new G().subVectors(c,s);l.lengthSq()<1e-12&&l.set(1,0,0),l.normalize();let u=a===0?t:a===e.length-1?n:null;if(u){let e=Math.hypot(l.x,l.z),t=Math.hypot(u.x,u.z);t>1e-9&&e>1e-6&&l.set(u.x/t*e,l.y,u.z/t*e).normalize()}let d=new G().crossVectors(l,yh);d.lengthSq()<1e-8&&d.set(0,0,1),d.normalize();let f=new G().crossVectors(d,l).normalize();r.push({s:i,p:o.clone(),t:l,r:d,u:f})}return r}var xh=class{pos=[];nor=[];col=[];pbr=[];idx=[];v(e,t,n){let r=this.pos.length/3;return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(n.color[0],n.color[1],n.color[2]),this.pbr.push(n.roughness,n.metalness,n.pattern),r}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}tri(e,t,n,r){let i=this.pos,a=new G(i[t*3]-i[e*3],i[t*3+1]-i[e*3+1],i[t*3+2]-i[e*3+2]),o=new G(i[n*3]-i[e*3],i[n*3+1]-i[e*3+1],i[n*3+2]-i[e*3+2]),s=a.cross(o);s.lengthSq()<1e-14||(s.dot(r)>=0?this.idx.push(e,t,n):this.idx.push(e,n,t))}sweepRect(e,t,n,r,i,a,o=!0){if(e.length<2||n-t<1e-4||i-r<1e-4)return;let s=(e,t,n)=>e.p.clone().addScaledVector(e.r,t).addScaledVector(e.u,n),c=[[t,i,n,i,0,1],[t,r,n,r,0,-1],[n,r,n,i,1,0],[t,r,t,i,-1,0]];for(let[t,n,r,i,o,l]of c){let c=null,u=null;for(let d of e){let e=new G().addScaledVector(d.r,o).addScaledVector(d.u,l).normalize(),f=this.v(s(d,t,n),e,a),p=this.v(s(d,r,i),e,a);c&&u&&this.quad(c[0],c[1],p,f,e.clone().add(u)),c=[f,p],u=e}}if(o)for(let[o,c]of[[e[0],-1],[e[e.length-1],1]]){let e=o.t.clone().multiplyScalar(c),l=this.v(s(o,t,r),e,a),u=this.v(s(o,n,r),e,a),d=this.v(s(o,n,i),e,a),f=this.v(s(o,t,i),e,a);this.quad(l,u,d,f,e)}}get vertexCount(){return this.pos.length/3}build(){let e=new Or;return e.setAttribute(`position`,new q(this.pos,3)),e.setAttribute(`normal`,new q(this.nor,3)),e.setAttribute(`color`,new q(this.col,3)),e.setAttribute(`aAstroStruct`,new q(this.pbr,3)),e.setIndex(this.vertexCount>65535?new gr(this.idx,1):new hr(this.idx,1)),e.computeBoundingBox(),e.computeBoundingSphere(),e}};function Sh(e,t,n,r=1){let i=e?.albedo??t;return{color:[Math.min(1,i[0]*r),Math.min(1,i[1]*r),Math.min(1,i[2]*r)],roughness:e?.roughness??.85,metalness:e?.metalness??0,pattern:n}}function Ch(e,t){let n=e.buildings,r=e.roads,i=Sh(n.timber,[.27,.11,.04],2),a=Sh(n.stone,[.42,.37,.3],1),o=Sh(n.concrete,[.48,.45,.41],0),s=Sh(n.metal,[.4,.43,.47],0);return t===`dirt`?{deck:i,beam:Sh(n.timber,[.27,.11,.04],2,.78),rail:Sh(n.timber,[.27,.11,.04],2,1.1),cap:i,post:Sh(n.timber,[.27,.11,.04],2,.9),pier:Sh(n.timber,[.27,.11,.04],2,.7),abutment:Sh(r.gravel,[.4,.33,.24],1,.85)}:t===`cobble`?{deck:a,beam:Sh(n.stone,[.42,.37,.3],1,.9),rail:a,cap:Sh(r.flagstone,[.45,.4,.33],0,1.08),post:Sh(n.stone,[.42,.37,.3],1,.95),pier:Sh(n.stone,[.42,.37,.3],1,.88),abutment:Sh(n.stone,[.42,.37,.3],1,.85)}:{deck:o,beam:Sh(n.concrete,[.48,.45,.41],0,.88),rail:s,cap:o,post:s,pier:o,abutment:Sh(n.concrete,[.48,.45,.41],0,.9)}}var wh=new wa(1,1,1);function Th(e,t,n){if(e.length===0)return null;let r=wh.clone(),i=r.getAttribute(`position`).count,a=e[0].style,o=new Float32Array(i*3).fill(1),s=new Float32Array(i*3);for(let e=0;e<i;e++)s[e*3]=a.roughness,s[e*3+1]=a.metalness,s[e*3+2]=a.pattern;r.setAttribute(`color`,new mr(o,3)),r.setAttribute(`aAstroStruct`,new mr(s,3));let c=new Ai(r,t,e.length);c.name=n,c.castShadow=!0,c.receiveShadow=!0;let l=new Zt,u=new Dt,d=new Zt,f=new K;return e.forEach((e,t)=>{let n=new G(e.yaw.x,0,e.yaw.z).normalize(),r=new G().crossVectors(n,yh).normalize();d.makeBasis(r,yh,n.clone().negate()),u.setFromRotationMatrix(d);let i=Math.max(.001,e.top-e.bottom);l.compose(new G(e.x,(e.top+e.bottom)/2,e.z),u,new G(e.width,i,e.depth)),c.setMatrixAt(t,l),f.setRGB(e.style.color[0],e.style.color[1],e.style.color[2],H),c.setColorAt(t,f)}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.computeBoundingSphere(),c}function Eh(e,t,n,r,i={}){let a=(e,t)=>Hm(r,e,t),o=i.palette??wd,s=Math.max(.25,i.step??.75),c=i.lift??.035,l=Math.max(.1,i.deckThickness??.4),u=Math.max(.2,i.maxAbutmentHeight??.75),d=i.pierEmbed??.3,f=Math.max(2,i.pierSpacing??9),[p,m]=i.archRange??[.03,.22],h=i.waterLevel??-1/0,g=Math.max(0,e.bridgeClearance??i.clearance??1.8),_=e.era,v=fh(e,{...i.defaultWidth?{defaultWidth:i.defaultWidth}:{},...i.sidewalkWidth===void 0?{}:{sidewalkWidth:i.sidewalkWidth}}),y=v.hw,b=Ch(o,_),x,S=null,C=null,w=i.network?ph(i.network):null;if(w&&w.nodes.has(e.from)&&w.nodes.has(e.to)&&w.edges.some(t=>t.id===e.id)){let t=w.edges.find(t=>t.id===e.id);x=hh(t,w.nodes,w.adjacency);let n=new Map([[t.id,x]]),r=e=>{let t=n.get(e.id);return t||n.set(e.id,t=hh(e,w.nodes,w.adjacency)),t};S=dh(t,t.from,w.adjacency,r),C=dh(t,t.to,w.adjacency,r)}else{let r=[{x:t.x,z:t.z}];for(let t of e.controlPoints??[])Number.isFinite(t.x)&&Number.isFinite(t.z)&&r.push({x:t.x,z:t.z});r.push({x:n.x,z:n.z}),x=new Vm(Bm(r,null,null))}let T=i.trims?.get(e.id),E=Math.min(T?.start??0,x.length*.3),D=Math.max(x.length-(T?.end??0),x.length*.7),O=Math.max(.5,D-E),k=x.pointAt(E),A=x.pointAt(D);S||=x.tangentAt(E),C||=x.tangentAt(D);let j=(E===0&&t.y!==void 0&&Number.isFinite(t.y)?t.y:a(k.x,k.z))+c,M=(D>=x.length-1e-9&&n.y!==void 0&&Number.isFinite(n.y)?n.y:a(A.x,A.z))+c,N=Math.max(4,Math.ceil(O/s)),P=e=>j+(M-j)*e,F=p*O;for(let e=1;e<N;e++){let t=e/N;if(t<.12||t>.88)continue;let n=x.pointAt(E+O*t),r=Math.max(a(n.x,n.z),h);F=Math.max(F,(r+g+l-P(t))/(4*t*(1-t)))}let I=Math.max(0,(.3-Math.abs(M-j)/O)*O/4);F=Math.max(0,Math.min(F,m*O,Math.max(I,p*O*.5)));let L=e=>P(e)+F*4*e*(1-e),R=e=>L(Math.min(1,Math.max(0,e/O))),ee=[],te=[];for(let e=0;e<=N;e++){let t=e/N,n=x.pointAt(E+O*t),r=L(t);ee.push(new G(n.x,r,n.z)),te.push({s:O*t,x:n.x,y:r,z:n.z})}let ne=bh(ee,S,C),re=new ch,ie=Lm[_],z=y-uh(_,y,v.sw),ae=[-y,-z,0,z,y],oe=null;for(let e of ne){let t=ae.map(t=>{let n=e.p.clone().addScaledVector(e.r,t);return re.addVertex(n.x,n.y,n.z,e.u,t,e.s,ie,0,0,y,v.sw)});if(oe)for(let n=0;n<4;n++)re.tri(oe[n],oe[n+1],t[n],e.u),re.tri(oe[n+1],t[n+1],t[n],e.u);oe=t}let se=re.build(),ce=new xh,le=y+(_===`dirt`?.18:_===`cobble`?.38:.32);ce.sweepRect(ne,-le,le,-l,-.006,b.deck);for(let e of[1,-1]){let t=(t,n)=>e>0?[t,n]:[-n,-t],[n,r]=t(le-.02,le+.08);if(ce.sweepRect(ne,n,r,-l-.18,-.02,b.beam),_===`dirt`){let[e,n]=t(y*.6-.15,y*.6+.15);ce.sweepRect(ne,e,n,-l-.35,-l+.001,b.beam);let[r,i]=t(y+.03,y+.13);ce.sweepRect(ne,r,i,.85,.95,b.rail),ce.sweepRect(ne,r,i,.42,.5,b.rail)}else if(_===`cobble`){let[e,n]=t(y+.03,y+.35);ce.sweepRect(ne,e,n,-.006,.72,b.rail);let[r,i]=t(y,y+.38);ce.sweepRect(ne,r,i,.72,.82,b.cap)}else{let[e,n]=t(y,y+.3);ce.sweepRect(ne,e,n,-.006,.18,b.cap);let[r,i]=t(y+.12,y+.2);ce.sweepRect(ne,r,i,.92,1,b.rail),ce.sweepRect(ne,r,i,.55,.61,b.rail)}}let ue=[],de=e=>{let t=Math.min(1,Math.max(0,e/O)),n=Math.min(ne.length-1,Math.round(t*N));return ne[n]},fe=e=>({x:e.t.x,z:e.t.z}),pe=_===`dirt`?1.6:_===`cobble`?6:2,me=_===`dirt`?y+.08:_===`cobble`?y+.19:y+.16,he=_===`dirt`?.12:_===`cobble`?.46:.07,ge=_===`asphalt`?.18:0,_e=_===`dirt`?.98:_===`cobble`?.9:1,ve=Math.max(1,Math.round(O/pe));for(let e=0;e<=ve;e++){let t=de(O*e/ve);for(let e of[1,-1]){let n=t.p.clone().addScaledVector(t.r,e*me);ue.push({kind:`post`,x:n.x,z:n.z,bottom:n.y+ge,top:n.y+_e,width:he,depth:he,groundY:a(n.x,n.z),yaw:fe(t),style:b.post})}}let ye=(e,t)=>e.p.clone().addScaledVector(e.r,t).addScaledVector(e.u,-l),be=_===`dirt`?.28:_===`cobble`?.7:.55,xe=_===`dirt`?.28:_===`cobble`?1:.55,Se=Math.max(.3,y*.55),Ce=(e,t,n,r)=>{for(let i of[1,-1]){let o=ye(e,i*Se),s=a(o.x,o.z),c=o.y-n;c-s<.05||ue.push({kind:t,x:o.x,z:o.z,top:c,bottom:s-d,width:be,depth:xe,groundY:s,yaw:fe(e),style:r})}},we=!1,Te=i.archRibMinSpan??16;if(_!==`dirt`&&O>=Te){let e=.05,t=x.pointAt(E+O*e),n=x.pointAt(E+O*.95),r=Math.max(a(t.x,t.z),h)-d,i=Math.max(a(n.x,n.z),h)-d,c=L(.5)-l-.12-(r+i)/2;if(c>1.2){we=!0;let t=_===`cobble`?b.pier:Sh(o.buildings.metal,[.4,.43,.47],0,.8),n=Math.max(8,Math.ceil(O*.8999999999999999/s));for(let o of[1,-1]){let s=[];for(let t=0;t<=n;t++){let a=t/n,u=e+.8999999999999999*a,d=de(O*u),f=x.pointAt(E+O*u),p=Math.min(r+(i-r)*a+c*4*a*(1-a),L(u)-l-.1);s.push(new G(f.x+d.r.x*o*Se,p,f.z+d.r.z*o*Se))}let u=bh(s);ce.sweepRect(u,-.2,.2,-.5,0,t);let d=Math.max(2,Math.round(O*.8999999999999999/2.5));for(let r=1;r<d;r++){let i=r/d,c=s[Math.round(i*n)],l=de(O*(e+.8999999999999999*i)),u=ye(l,o*Se);u.y-c.y<.3||ue.push({kind:`spandrel`,x:c.x,z:c.z,top:u.y,bottom:c.y-.1,width:.22,depth:.22,groundY:a(c.x,c.z),yaw:fe(l),style:t})}}}}if(!we){let e=Math.floor(O/f);for(let t=1;t<=e;t++){let n=O*t/(e+1);n<1.5||n>O-1.5||Ce(de(n),`pier`,0,b.pier)}}for(let e of[Math.min(.6,O/4),Math.max(O-.6,O*3/4)]){let t=de(e),n=ye(t,0),r=a(n.x,n.z),i=n.y;i-(r-.25)<=u?ue.push({kind:`abutment`,x:n.x,z:n.z,top:i,bottom:Math.min(r-.25,i-.1),width:2*le,depth:1.2,groundY:r,yaw:fe(t),style:b.abutment}):(ue.push({kind:`abutment`,x:n.x,z:n.z,top:i,bottom:i-u,width:2*le,depth:1.2,groundY:r,yaw:fe(t),style:b.abutment}),Ce(t,`abutmentPier`,u,b.pier))}let Ee=ce.build(),De=!i.roadMaterial,Oe=!i.structureMaterial,ke=i.roadMaterial??Zm(o,{transparent:!1}),B=i.structureMaterial??ah(o),Ae=new vi(se,ke);Ae.name=`AstroBridgeDeck:`+e.id,Ae.receiveShadow=!0;let je=new vi(Ee,B);je.name=`AstroBridgeStructure:`+e.id,je.castShadow=!0,je.receiveShadow=!0;let Me=new En;Me.name=`AstroBridge:`+e.id,Me.add(Ae,je);let V=[],Ne=[[`posts`,e=>e.kind===`post`],[`piers`,e=>e.kind===`pier`||e.kind===`abutmentPier`||e.kind===`spandrel`],[`abutments`,e=>e.kind===`abutment`]];for(let[t,n]of Ne){let r=ue.filter(n),i=new Map;for(let e of r)i.set(e.style,[...i.get(e.style)??[],e]);for(let n of i.values()){let r=Th(n,B,`AstroBridge`+t+`:`+e.id);r&&(V.push(r),Me.add(r))}}let Pe=ue.map(e=>({kind:e.kind,x:e.x,z:e.z,top:e.top,bottom:e.bottom,width:e.width,depth:e.depth,groundY:e.groundY})),H=!1;return{edgeId:e.id,era:_,group:Me,deckGeometry:se,structureGeometry:Ee,deckMesh:Ae,structureMesh:je,instanced:V,verticals:Pe,profile:te,length:O,archHeight:F,deckThickness:l,hasArchRib:we,deckHeightAt:R,get disposed(){return H},dispose(){if(!H){H=!0,se.dispose(),Ee.dispose();for(let e of V)e.geometry.dispose(),e.dispose();De&&ke.dispose(),Oe&&B.dispose(),Me.clear()}}}}function Dh(e,t,n={}){let{nodes:r,edges:i,skipped:a}=ph(e),o=n.palette??wd,s=!n.roadMaterial,c=!n.structureMaterial,l=n.roadMaterial??Zm(o,{transparent:!1}),u=n.structureMaterial??ah(o),d=new En;d.name=`AstroBridges`;let f=[];for(let a of i){if(!a.isBridge)continue;let i=Eh(a,r.get(a.from),r.get(a.to),t,{...n,network:e,roadMaterial:l,structureMaterial:u});f.push(i),d.add(i.group)}let p=!1;return{group:d,bridges:f,skippedEdges:a,get disposed(){return p},dispose(){if(!p){p=!0;for(let e of f)e.dispose();s&&l.dispose(),c&&u.dispose(),d.clear()}}}}function Oh(e,t,n={}){let r=vh(e,t,n),i=Dh(e,t,{...n.palette?{palette:n.palette}:{},...n.lift===void 0?{}:{lift:n.lift},...n.defaultWidth?{defaultWidth:n.defaultWidth}:{},...n.sidewalkWidth===void 0?{}:{sidewalkWidth:n.sidewalkWidth},...n.bridge??{},trims:r.trims}),a=new En;a.name=`AstroRoadNetwork`,a.add(r.mesh,i.group);let o=!1;return{group:a,roads:r,bridges:i,get disposed(){return o},dispose(){o||(o=!0,r.dispose(),i.dispose(),a.clear())}}}var kh={stone:0,medieval:5,modern:8},Ah={stone:`dirt`,medieval:`cobble`,modern:`asphalt`},jh=new WeakMap;function Mh(e,t){let n=e.terrain;if(jh.has(n))return jh.get(n)??null;let r=null;try{r=td(n,e.seed,{era:kh[t]}),nd(n,r),n.dirty.clear()}catch(e){console.warn(`[astro] no settlement for this world`,e),r=null}return jh.set(n,r),r}function Nh(e,t={}){let n=t.tileSize??1,r=new Set;for(let t of e.edges)t.isBridge&&(r.add(t.fromNode),r.add(t.toNode));let i=new Set,a=[];for(let t of e.nodes){i.add(t.id);let e=r.has(t.id);a.push({id:t.id,x:t.x,z:t.z,kind:e?`bridgeHead`:t.kind===`junction`?`junction`:`endpoint`,...e?{y:t.y}:{}})}let o=[];for(let r of e.edges){if(!i.has(r.fromNode)||!i.has(r.toNode)||r.fromNode===r.toNode)continue;let e=t.eraOverride??r.era,a=t.eraOverride?Hu[e]*n:r.width;o.push({id:r.id,from:r.fromNode,to:r.toNode,era:e,width:a,controlPoints:r.points.slice(1,-1).map(e=>({x:e.x,z:e.z})),isBridge:r.isBridge,hasSidewalks:e===`asphalt`&&!r.isBridge})}return{nodes:a,edges:o}}function Ph(e){switch(e){case`house`:case`longhouse`:case`granary`:return`house`;case`hall`:return`hall`;case`workshop`:return`workshop`;case`docks`:case`dock`:case`dockhouse`:return`dockhouse`;case`farm`:return null;default:return`house`}}var Fh=(e,t)=>{let n=(e^Math.imul(t+0x9e3779b9,0x85ebca6b))>>>0;return n=Math.imul(n^n>>>16,0x7feb352d)>>>0,(n^n>>>15)>>>0};function Ih(e,t,n,r){let i=t.data.tileSize,a=[];return e.lots.forEach((t,o)=>{let s=Ph(t.buildingType);if(!s)return;let c=Math.abs(Math.sin(t.facingAngle))>.5,l=(c?t.footprint.depth:t.footprint.width)*i,u=(c?t.footprint.width:t.footprint.depth)*i;a.push({id:t.id,x:t.center.x,z:t.center.z,rotationY:t.facingAngle,spec:{footprintWidth:l,footprintDepth:u,doorSide:`south`,groundY:t.padY,minCornerY:Math.min(t.minCornerY,t.padY),era:n,seed:Fh(e.seed,o),detailTier:r,buildingType:s}})}),e.docks.forEach((o,s)=>{let c=o.tile.x,l=o.tile.z,u=[t.sampleHeight(c-.5,l-.5),t.sampleHeight(c+.5,l-.5),t.sampleHeight(c-.5,l+.5),t.sampleHeight(c+.5,l+.5)],d=Math.max(t.sampleHeight(c,l),o.position.y+.15);a.push({id:o.id,x:c*i,z:l*i,rotationY:o.facingAngle,spec:{footprintWidth:1.2*i,footprintDepth:1.2*i,doorSide:`south`,groundY:d,minCornerY:Math.min(d,...u),era:n,seed:Fh(e.seed^53445,s),detailTier:r,buildingType:`dockhouse`}})}),a}var Lh={house:0xb59a7a,hall:0x9c6b4a,workshop:9076848,dockhouse:8022616},Rh=(e,t)=>{let n=new wa(1,1,1);n.translate(0,.5,0);let r=new Ua({roughness:.9,emissive:new K(0xffb060),emissiveIntensity:0}),i=new Ai(n,r,Math.max(1,e.length));i.name=`AstroBuildingsFallback`;let a=new Zt,o=new Dt,s=new G,c=new G,l=new G(0,1,0),u=new K;return e.forEach((e,t)=>{let n=e.spec,r=Math.min(n.minCornerY,n.groundY),d=n.groundY-r+Math.max(n.footprintWidth,n.footprintDepth)*.75;s.set(e.x,r,e.z),o.setFromAxisAngle(l,e.rotationY),c.set(n.footprintWidth*.9,d,n.footprintDepth*.9),i.setMatrixAt(t,a.compose(s,o,c)),i.setColorAt(t,u.setHex(Lh[n.buildingType]))}),i.count=e.length,i.castShadow=t.castShadow,i.receiveShadow=!0,i.computeBoundingSphere(),{group:i,stats:{buildings:e.length,drawCalls:+(e.length>0),triangles:e.length*12},setNightGlow:e=>{r.emissiveIntensity=.35*Math.min(1,Math.max(0,e))},dispose:()=>{i.removeFromParent(),i.dispose(),n.dispose(),r.dispose()}}},zh=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Bh(e,t=0){let n=zh(.28,-.08,e),r=.2*Math.min(1,Math.max(0,t))*zh(.55,.15,e);return Math.min(1,.95*n+r*(1-n))}function Vh(e){return Bh(e.sunDirection.y,e.cloudCover)}function Hh(e){return Bh(Math.sin((e-6)/12*Math.PI))}function Uh(e,t,n=!1){let r=t.data.tileSize,{width:i,depth:a}=t.data,o=0,s=0,c=0,l=[];for(let t of e.lots)t.buildingType!==`farm`&&l.push(t.center);for(let t of e.docks)l.push(t.position);l.length===0&&l.push(e.center);for(let e of l)o+=e.x,s+=e.z,c++;let u=o/c*.7+e.center.x*.3,d=s/c*.7+e.center.z*.3,f=6*r;for(let e of l)f=Math.max(f,Math.hypot(e.x-u,e.z-d));let p=0,m=0,h=u/r,g=d/r;for(let e=0;e<32;e++){let n=e/32*Math.PI*2,r=Math.sin(n),o=Math.cos(n);for(let e=3;e<=30;e++){let n=Math.round(h+r*e),s=Math.round(g+o*e);if(n<0||s<0||n>=i||s>=a)break;if(t.waterDepth[s*i+n]>0){p+=r/e,m+=o/e;break}}}let _=Math.hypot(p,m),v=Math.PI*.25;if(_>1e-6){let e=p/_,t=m/_;v=Math.atan2(-e,-t);let i=(n?1:3)*r;u+=e*i,d+=t*i}u=Math.min((i-1)*r,Math.max(0,u)),d=Math.min((a-1)*r,Math.max(0,d));let y=n?Math.max(12*r,f*.9):Math.min(140*r,Math.max(40*r,f*2.6));return{target:{x:u,z:d},distance:y,yaw:v,pitch:n?.5:.78}}var Wh=class{group=new En;layout;roads=null;buildings=null;placements=[];era;glow=0;o;constructor(e){this.o=e,this.layout=e.layout,this.era=e.era,this.group.name=`settlement`,this.build()}get currentEra(){return this.era}setEra(e){(e!==this.era||!this.roads&&!this.buildings)&&(this.era=e,this.disposeParts(),this.build())}setNightGlow(e){this.glow=e,this.buildings?.setNightGlow(e)}get drawCallEstimate(){let e=0;return this.group.traverse(t=>{t.isMesh&&e++}),e}get buildingCount(){return this.placements.length}get bridgeCount(){return this.roads?.bridges.bridges.length??0}build(){let e=this.o.terrain,t=e.data.tileSize,n=this.o.castShadow??!0;try{let r=Nh(this.layout.roads,{eraOverride:Ah[this.era],tileSize:t});this.roads=Oh(r,(n,r)=>e.sampleHeight(n/t,r/t),{...this.o.palette?{palette:this.o.palette}:{},bridge:{waterLevel:e.data.seaLevel}}),this.roads.roads.mesh.receiveShadow=!0,this.roads.bridges.group.traverse(e=>{e.isMesh&&(e.castShadow=n,e.receiveShadow=!0)}),this.group.add(this.roads.group)}catch(e){console.warn(`[astro] road network failed`,e),this.roads=null}if(this.placements=Ih(this.layout,e,this.era,this.o.detailTier),this.placements.length>0){let e=this.o.buildings??Rh;try{this.buildings=e(this.placements,{detailTier:this.o.detailTier,castShadow:n})}catch(e){console.warn(`[astro] building factory failed, using fallback`,e),this.buildings=Rh(this.placements,{detailTier:this.o.detailTier,castShadow:n})}this.buildings.setNightGlow(this.glow),this.group.add(this.buildings.group)}}disposeParts(){this.roads&&=(this.roads.group.removeFromParent(),this.roads.dispose(),null),this.buildings&&=(this.buildings.group.removeFromParent(),this.buildings.dispose(),null)}dispose(){this.disposeParts(),this.group.removeFromParent()}},Gh={bless:{duration:1.7,rings:3,ringStagger:.22,ringLife:1.2,color:[1,.7,.22],intensity:1,direction:1,defaultRadius:6},spawn_humans:{duration:1.3,rings:2,ringStagger:.25,ringLife:1,color:[1,.86,.55],intensity:.9,direction:1,defaultRadius:3},rain:{duration:4.5,rings:1,ringStagger:0,ringLife:1.2,color:[.35,.5,.7],intensity:.35,direction:1,defaultRadius:8},raise_land:{duration:1,rings:2,ringStagger:.18,ringLife:.8,color:[.62,.44,.22],intensity:.5,direction:1,defaultRadius:5},lower_land:{duration:1,rings:2,ringStagger:.18,ringLife:.8,color:[.4,.28,.16],intensity:.5,direction:-1,defaultRadius:5}},Kh=2,qh=9,Jh=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Yh=class{group;maxRings;maxRaindrops;rings;drops;reticle;effects=[];dropData;heightAt;serial=0;seed=0x9e3779b9;reticleTime=0;reticleRadius=1;m=new Zt;p=new G;q=new Dt;s=new G;c=new K;disposed=!1;constructor(e={}){this.maxRings=Math.max(1,Math.floor(e.maxRings??32)),this.maxRaindrops=Math.max(1,Math.floor(e.maxRaindrops??384)),this.heightAt=e.heightAt,this.group=new En,this.group.name=`AstroGodPowerVfx`;let t=new ja(.86,1,40,1);t.rotateX(-Math.PI/2);let n=new oi({transparent:!0,depthWrite:!1,blending:2,side:2});this.rings=new Ai(t,n,this.maxRings),this.rings.name=`AstroGodPowerRings`,this.rings.instanceMatrix.setUsage(ze),this.rings.instanceColor=new Si(new Float32Array(this.maxRings*3),3),this.rings.instanceColor.setUsage(ze);let r=new wa(.03,.55,.03),i=new oi({color:new K().setRGB(.32,.42,.55,H),transparent:!0,depthWrite:!1,blending:2});this.drops=new Ai(r,i,this.maxRaindrops),this.drops.name=`AstroGodPowerRain`,this.drops.instanceMatrix.setUsage(ze),this.dropData=new Float32Array(this.maxRaindrops*5);for(let e=0;e<this.maxRaindrops;e++)this.dropData[e*5+4]=-1;let a=new ja(.9,1,48,1);a.rotateX(-Math.PI/2);let o=new oi({color:new K().setRGB(1,.78,.32,H),transparent:!0,opacity:.85,depthWrite:!1,side:2});this.reticle=new vi(a,o),this.reticle.name=`AstroGodPowerReticle`;for(let e of[this.rings,this.drops,this.reticle])e.frustumCulled=!1,e.renderOrder=10,e.visible=!1,this.group.add(e);this.rings.count=0,this.drops.count=0;for(let e=0;e<16;e++)this.effects.push({active:!1,kind:`bless`,x:0,z:0,y:0,radius:1,age:0,serial:0})}get activeEffectCount(){let e=0;for(let t of this.effects)t.active&&e++;return e}get drawCallCount(){return+!!this.rings.visible+ +!!this.drops.visible+ +!!this.reticle.visible}get ringCount(){return this.rings.count}get raindropCount(){return this.drops.count}get reticleMesh(){return this.reticle}rand(){let e=this.seed=this.seed+0x6d2b79f5|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}ground(e,t,n){let r=n??this.heightAt;if(!r)return 0;let i=r(e,t);return Number.isFinite(i)?i:0}trigger(e,t,n,r){if(this.disposed)return;let i=Gh[e],a=-1,o=-1;for(let e=0;e<this.effects.length;e++){let t=this.effects[e];if(!t.active){a=e;break}(o<0||t.serial<this.effects[o].serial)&&(o=e)}a<0&&(a=o,this.releaseDrops(a));let s=this.effects[a];s.active=!0,s.kind=e,s.x=t,s.z=n,s.y=this.ground(t,n),s.radius=Math.max(.1,r??i.defaultRadius),s.age=0,s.serial=++this.serial,e===`rain`&&this.spawnDrops(a,s)}spawnDrops(e,t){let n=Math.min(this.maxRaindrops,Math.max(24,Math.round(t.radius*t.radius*2.5))),r=0;for(let i=0;i<this.maxRaindrops&&r<n;i++){let n=i*5;this.dropData[n+4]>=0||(this.resetDrop(n,t,!0),this.dropData[n+4]=e,r++)}}resetDrop(e,t,n){let r=this.rand()*Math.PI*2,i=Math.sqrt(this.rand())*t.radius,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i,s=this.dropData;s[e]=a,s[e+2]=o,s[e+1]=t.y+qh*(n?.4+this.rand()*.9:.9+this.rand()*.3),s[e+3]=9+this.rand()*4}releaseDrops(e){for(let t=0;t<this.maxRaindrops;t++)this.dropData[t*5+4]===e&&(this.dropData[t*5+4]=-1)}setReticle(e,t,n,r,i){this.disposed||(this.reticle.visible=r,r&&(this.reticleRadius=Math.max(.05,n),this.reticle.position.set(e,this.ground(e,t)+.15,t),this.reticle.scale.set(this.reticleRadius,1,this.reticleRadius),i!==void 0&&(typeof i==`number`?this.reticle.material.color.setHex(i):this.reticle.material.color.copy(i))))}update(e,t){if(this.disposed)return;let n=Number.isFinite(e)&&e>0?Math.min(e,.25):0;t&&(this.heightAt=t);for(let e=0;e<this.effects.length;e++){let t=this.effects[e];if(!t.active)continue;t.age+=n;let r=Gh[t.kind].duration+(t.kind===`rain`?Kh:0);t.age>=r&&(t.active=!1,t.kind===`rain`&&this.releaseDrops(e))}let r=0;this.q.identity();for(let e=0;e<this.effects.length&&r<this.maxRings;e++){let t=this.effects[e];if(!t.active)continue;let n=Gh[t.kind];for(let e=0;e<n.rings&&r<this.maxRings;e++){let i=(t.age-e*n.ringStagger)/n.ringLife;if(i<=0||i>=1)continue;let a=1-(1-i)*(1-i),o=t.radius*(n.direction>0?.12+.95*a:1.05-.85*a),s=n.intensity*Jh(i/.15)*(1-i)**1.5;this.p.set(t.x,t.y+.08+e*.01,t.z),this.s.set(o,1,o),this.rings.setMatrixAt(r,this.m.compose(this.p,this.q,this.s)),this.c.setRGB(n.color[0]*s,n.color[1]*s,n.color[2]*s),this.rings.setColorAt(r,this.c),r++}}this.rings.count=r,this.rings.visible=r>0,r>0&&(this.rings.instanceMatrix.needsUpdate=!0,this.rings.instanceColor&&(this.rings.instanceColor.needsUpdate=!0));let i=0,a=this.dropData;for(let e=0;e<this.maxRaindrops;e++){let t=e*5,r=a[t+4];if(r<0)continue;let o=this.effects[r];if(!o.active){a[t+4]=-1;continue}a[t+1]=a[t+1]-a[t+3]*n;let s=this.ground(a[t],a[t+2]);if(a[t+1]<=s){if(o.age<Gh.rain.duration)this.resetDrop(t,o,!1);else{a[t+4]=-1;continue}}let c=Jh(o.age/.4);this.p.set(a[t],a[t+1],a[t+2]),this.s.set(1,Math.max(.05,c),1),this.drops.setMatrixAt(i,this.m.compose(this.p,this.q,this.s)),i++}if(this.drops.count=i,this.drops.visible=i>0,i>0&&(this.drops.instanceMatrix.needsUpdate=!0),this.reticle.visible){this.reticleTime+=n;let e=this.reticleRadius*(1+.04*Math.sin(this.reticleTime*4));this.reticle.scale.set(e,1,e)}}clear(){for(let e of this.effects)e.active=!1;for(let e=0;e<this.maxRaindrops;e++)this.dropData[e*5+4]=-1;this.rings.count=0,this.drops.count=0,this.rings.visible=!1,this.drops.visible=!1,this.reticle.visible=!1}dispose(){this.disposed||(this.clear(),this.disposed=!0,this.group.removeFromParent(),this.group.clear(),this.rings.dispose(),this.drops.dispose(),this.rings.geometry.dispose(),this.rings.material.dispose(),this.drops.geometry.dispose(),this.drops.material.dispose(),this.reticle.geometry.dispose(),this.reticle.material.dispose())}},Xh=new Set([`idle`,`walking`,`working`,`carrying`,`resting`]),Zh=new Set([`sheep`,`deer`,`bird`]),Qh=new Set([`bless`,`spawn_humans`,`rain`,`raise_land`,`lower_land`]);function $h(e,t,n=!1){let r=Uh(e,t,n);if(!n)return r;let i=Uh(e,t,!1),a=t.data.tileSize,o=Math.min(i.distance*.72,Math.max(22*a,r.distance*1.9)),s=Math.max(.62,Math.min(i.pitch-.1,r.pitch+.12));return{...r,distance:o,pitch:s}}var eg=class{id=`surface`;zone=lu(`earth-surface`);scene=new Fn;camera=new Eo(50,1,.5,2e3);rig;world;budget;renderer=null;terrainR=null;water=null;veg=null;atmo=null;fallbackLights=null;terrainMat=null;waterMat=null;trunkMat=null;crownMat=null;materialsActive=!1;hours;frustum=new Pi;projView=new Zt;inputElement;stats={drawCalls:0,triangles:0,activeChunks:0,visibleChunks:0,lodCounts:[0,0,0],visibleInstances:0,pendingDirtyChunks:0,materialsActive:!1,atmosphereActive:!1,buildings:0,bridges:0,settlementMeshes:0,nightGlow:0,era:`medieval`,humans:0,vfxEffects:0,animals:0};humanR;animalR;animalStates=[];animalYs=[];vfx=new Yh;seenEffects=new Set;humanStates=[];humanYs=[];raycaster=new qo;ndc=new W;era;settlementEnabled;buildingsFactory;layout=null;settlementR=null;seasonalWeather=new gm;seasonUniforms={...Qd};inputEnabled=!0;weatherCenter=new G;constructor(e){this.world=e.world,this.budget=e.budget,this.hours=e.timeOfDayHours??10,this.inputElement=e.inputElement,this.era=e.era??`medieval`,this.stats.era=this.era,this.settlementEnabled=e.settlement??!0,this.buildingsFactory=e.buildings,this.humanR=e.humanRenderer??null,this.animalR=e.animalRenderer??null,this.humanR&&this.scene.add(this.humanR.mesh),this.animalR&&this.scene.add(this.animalR.group),this.scene.add(this.vfx.group),this.seasonalWeather.attach(this.scene)}mount(e,t){this.renderer=e,this.createMaterials(),this.createLighting(e),this.buildWorld(),this.inputEnabled&&this.rig.attach(this.inputElement??e.domElement),this.resize(t)}createMaterials(){let e=Yf.get(wd.id)??wd;try{this.terrainMat=bf(e,{waterLevel:this.world.terrain.data.seaLevel,snowLine:this.world.heightScale*.8,textureScale:1/3}),this.waterMat=Lf(e),this.trunkMat=qf(e,{part:`trunk`,variant:`broadleaf`}),this.crownMat=qf(e,{part:`leaf`,variant:`broadleaf`}),this.materialsActive=!0}catch(e){console.warn(`[astro] materials unavailable, using fallback`,e),this.terrainMat=new Ua({vertexColors:!0,roughness:.95}),this.waterMat=new Ua({color:2781086,transparent:!0,opacity:.82,roughness:.15,metalness:.05}),this.trunkMat=new Ua({color:5913890,roughness:1}),this.crownMat=new Ua({color:3107626,roughness:.9,flatShading:!0}),this.materialsActive=!1}}createLighting(e){let t=Math.max(this.world.terrain.width,this.world.terrain.depth)*this.world.terrain.data.tileSize;try{this.atmo=um(e,this.scene,this.budget,{body:this.world.terrain.body,timeOfDay:this.hours/24,dayLengthSeconds:0,viewDistance:160,shadowExtent:Math.min(160,t*.4),skyRadius:1500})}catch(e){console.warn(`[astro] atmosphere unavailable, using fallback lighting`,e),this.atmo=null;let t=new En;t.add(new mo(0xbfd4ff,3813926,.9));let n=new ko(0xfff1dd,2.4);n.position.set(200,300,120),t.add(n),this.scene.add(t),this.scene.background=new K(8890840),this.scene.fog=new Pn(0x9fb8d8,.0018),this.fallbackLights=t}}buildWorld(){let e=this.world.terrain,t=Yf.get(wd.id),n=this.budget.tier===`mobile`;this.layout=this.settlementEnabled?Mh(this.world,this.era):null,this.terrainR=new km(e,this.terrainMat,{lodDistanceScale:n?.75:1.15,...t?{palette:t}:{}}),this.terrainR.mesh.receiveShadow=!0,this.terrainR.mesh.castShadow=!n,this.water=new Am(e,this.waterMat),this.veg=new Fm(e,this.world.seed,this.trunkMat,this.crownMat,n?2500:9e3,this.layout?.grid??null),this.scene.add(this.terrainR.mesh,this.water.group,this.veg.group),this.layout&&(this.settlementR=new Wh({terrain:e,layout:this.layout,era:this.era,detailTier:n?1:2,castShadow:!n,...this.buildingsFactory?{buildings:this.buildingsFactory}:{},...t?{palette:t}:{}}),this.scene.add(this.settlementR.group));let r=e.data.tileSize,i={minX:0,maxX:e.width*r,minZ:0,maxZ:e.depth*r},a={x:i.maxX/2,z:i.maxZ/2},o=this.focusFor(!1),s=o?{target:o.target,distance:o.distance,yaw:o.yaw,pitch:o.pitch}:{target:a,distance:e.width*r*.65};if(!this.rig)this.rig=new Im({bounds:i,heightAt:(t,n)=>e.sampleHeight(t/r,n/r),maxDistance:e.width*r*1.4,initial:s});else{let t=new Im({bounds:i,heightAt:(t,n)=>e.sampleHeight(t/r,n/r),maxDistance:e.width*r*1.4,initial:s}),n=this.inputElement??this.renderer?.domElement;this.rig.detach(),this.rig=t,n&&this.inputEnabled&&this.rig.attach(n)}this.applySeasonToMaterials(),this.stats.activeChunks=this.terrainR.chunkCount,this.updateSettlementStats()}focusFor(e){return this.layout?$h(this.layout,this.world.terrain,e):null}updateSettlementStats(){let e=this.stats;e.buildings=this.settlementR?.buildingCount??0,e.bridges=this.settlementR?.bridgeCount??0,e.settlementMeshes=this.settlementR?.drawCallEstimate??0,e.era=this.era}disposeWorld(){this.terrainR?.dispose(),this.water?.dispose(),this.veg?.dispose(),this.settlementR?.dispose(),this.terrainR=null,this.water=null,this.veg=null,this.settlementR=null}setEra(e){e!==this.era&&(this.era=e,this.settlementR?.setEra(e),this.updateSettlementStats())}getEra(){return this.era}get settlement(){return this.layout}focusSettlement(e=!1){if(!this.rig)return;let t=this.focusFor(e);if(t){this.rig.flyTo(t);return}let n=this.world.terrain,r=n.data.tileSize;this.rig.flyTo({target:{x:n.width*r/2,z:n.depth*r/2},distance:n.width*r*.65})}getSettlementFocus(e=!1){let t=this.focusFor(e);if(t)return{target:{x:t.target.x,z:t.target.z},distance:t.distance,yaw:t.yaw,pitch:t.pitch};let n=this.world.terrain,r=n.data.tileSize;return{target:{x:n.width*r/2,z:n.depth*r/2},distance:n.width*r*(e?.3:.65),yaw:Math.PI*.25,pitch:.9}}setWorld(e){this.world=e,this.resetLiveLayers(),this.renderer&&(this.disposeWorld(),this.materialsActive&&this.terrainMat instanceof yf&&xf(this.terrainMat,e.terrain.data.seaLevel),this.buildWorld())}rebuildWorld(e){this.setWorld(e)}get currentWorld(){return this.world}getSettlementLayout(){return this.layout}getTerrainHeightAt(e,t){let n=this.world.terrain,r=n.data.tileSize,i=n.sampleHeight(e/r,t/r);return Number.isFinite(i)?i:0}heightQuery=(e,t)=>this.getTerrainHeightAt(e,t);updateHumans(e,t,n=0){if(!this.humanR)return;let r=Math.min(e.length,this.humanR.maxHumans),i=this.humanStates,a=this.humanYs;for(;i.length<r;)i.push({x:0,z:0,yaw:0,walkPhase:0});i.length=r,a.length=r;for(let n=0;n<r;n++){let r=e[n],o=i[n];o.x=r.x,o.z=r.z,o.yaw=r.yaw,o.walkPhase=r.walkPhase,o.era=t,r.role===void 0?delete o.role:o.role=r.role,r.activity!==void 0&&Xh.has(r.activity)?o.activity=r.activity:delete o.activity,r.variant===void 0?delete o.variant:o.variant=r.variant,a[n]=r.y!==void 0&&Number.isFinite(r.y)?r.y:this.getTerrainHeightAt(r.x,r.z)}let o=0;this.humanR.update(i,(e,t)=>o<a.length?a[o++]:this.getTerrainHeightAt(e,t),n>0?n:0),this.stats.humans=this.humanR.activeCount}updateAnimals(e,t=0){if(!this.animalR)return;let n=this.animalStates,r=0;for(let t of e){if(!Zh.has(t.species)||!Number.isFinite(t.x)||!Number.isFinite(t.z))continue;let e=n[r];e||(e={species:`sheep`,x:0,y:0,z:0,yaw:0,phase:0},n[r]=e),e.species=t.species,e.x=t.x,e.z=t.z,e.y=t.y!==void 0&&Number.isFinite(t.y)?t.y:this.getTerrainHeightAt(t.x,t.z)+12,e.yaw=t.yaw,e.phase=t.phase,t.state===void 0?delete e.state:e.state=t.state,t.scale===void 0?delete e.scale:e.scale=t.scale,r++}n.length=r,this.animalR.update(n,this.heightQuery),this.stats.animals=this.animalR.totalCount}syncGodPowerEffects(e,t){let n=new Set;for(let r of e)n.add(r.id),this.seenEffects.has(r.id)||(this.seenEffects.add(r.id),Qh.has(r.type)&&(Number.isFinite(t)&&r.startedAt+r.duration<t||Number.isFinite(r.x)&&Number.isFinite(r.z)&&this.vfx.trigger(r.type,r.x,r.z,r.radius)));for(let e of this.seenEffects)n.has(e)||this.seenEffects.delete(e)}setGodPowerReticle(e,t,n,r,i){!r||Number.isFinite(e)&&Number.isFinite(t)||(r=!1),this.vfx.setReticle(e,t,n,r,i)}clearGodPowerEffects(){this.vfx.clear(),this.vfx.setReticle(0,0,1,!1),this.seenEffects.clear()}resetLiveLayers(){this.clearGodPowerEffects(),this.humanR?.update([],this.heightQuery),this.animalR?.update([],this.heightQuery),this.animalStates.length=0,this.stats.humans=0,this.stats.animals=0,this.stats.vfxEffects=0}pickTerrainPoint(e,t){let n=this.renderer?.domElement;if(!n||!this.rig)return null;let r=n.getBoundingClientRect();if(r.width<=0||r.height<=0)return null;this.ndc.set((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1),this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.ndc,this.camera);let i=this.raycaster.ray;return this.marchHeightfield(i.origin,i.direction)}marchHeightfield(e,t){let n=this.world.terrain,r=n.data.tileSize,i=n.width*r,a=n.depth*r,o=n.data.seaLevel,s=(e,t)=>Math.max(this.getTerrainHeightAt(e,t),o),c=(e,t)=>e>=0&&t>=0&&e<=i&&t<=a,l=r*.5,u=Math.hypot(i,a)*2+Math.abs(e.y)*2,d=0,f=e.y-s(e.x,e.z)>0;for(let n=l;n<=u;n+=l){let r=e.x+t.x*n,i=e.y+t.y*n,a=e.z+t.z*n,l=i-s(r,a)>0;if(f&&!l&&c(r,a)){let r=d,i=n;for(let n=0;n<14;n++){let n=(r+i)/2,a=e.x+t.x*n;e.y+t.y*n-s(a,e.z+t.z*n)>0?r=n:i=n}let a=e.x+t.x*i,o=e.z+t.z*i;return{x:a,y:s(a,o),z:o}}if(f=l,d=n,t.y>=0&&i>this.world.heightScale*2+o+50)break}return null}applyTerrainDeltas(e){let t=this.world.terrain,{width:n,depth:r,heights:i}=t.data,a=1/0,o=1/0,s=-1/0,c=-1/0,l=0;for(let t of e){let e=`tx`in t?t.tx:t.tileX,u=`tx`in t?t.tz:t.tileZ;if(!Number.isInteger(e)||!Number.isInteger(u)||e<0||u<0||e>=n||u>=r||!Number.isFinite(t.delta)||t.delta===0)continue;let d=Math.max(-6,Math.min(6,t.delta)),f=u*n+e,p=i[f]+d;Number.isFinite(p)&&(i[f]=p,l++,e<a&&(a=e),e>s&&(s=e),u<o&&(o=u),u>c&&(c=u))}if(l===0)return 0;try{t.recomputeSlope(),t.rebuildWaterBodies()}catch(e){console.warn(`[astro] water/slope refresh failed after terrain edit`,e)}let u=(a+s)/2,d=(o+c)/2,f=Math.hypot(s-a,c-o)/2+1;return t.dirty.markRadiusDirty(u,d,f,{heights:!0,water:!0,biomes:!0}),l}setSeasonState(e){this.atmo?.setSeason(e.season,e.seasonProgress,e.yearProgress),this.seasonUniforms=ef({snowCoverage:e.snowCoverage,autumnWarmth:e.autumnWarmth,springTint:e.springTint}),this.applySeasonToMaterials(),this.atmo&&this.seasonalWeather.setWeatherState(this.atmo.getState())}getSeasonUniforms(){return{...this.seasonUniforms}}applySeasonToMaterials(){let e=this.seasonUniforms;this.materialsActive&&of([this.terrainMat,this.waterMat,this.trunkMat,this.crownMat],e),this.veg?.setSeasonUniforms(e),this.seasonalWeather.setSeasonUniforms(e)}setInputEnabled(e){if(e!==this.inputEnabled&&(this.inputEnabled=e,this.rig)){if(e){let e=this.inputElement??this.renderer?.domElement;e&&this.rig.attach(e)}else this.rig.detach()}}get isInputEnabled(){return this.inputEnabled}setTimeOfDay(e){this.hours=(e%24+24)%24,this.atmo?.setTimeOfDay(this.hours/24)}getTimeOfDay(){return this.hours}getStats(){return this.stats}update(e){let t=Math.min(e.deltaSeconds,.1);this.rig.update(t,this.camera),this.camera.updateMatrixWorld();let n=this.world.terrain;if(n.dirty.size>0&&this.terrainR){let t=!1,r=!1;for(let i of n.dirty.drainBudget(e.budget.chunkRebuildBudgetMs,()=>performance.now()))this.terrainR.rebuildChunk(i.coord.cx,i.coord.cz),t||=i.flags.water||i.flags.heights,r||=i.flags.biomes||i.flags.heights;t&&this.water?.rebuild(),r&&this.veg?.rebuild(this.layout?.grid??null)}this.projView.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView),this.terrainR?.update(this.camera,this.frustum);let r=this.rig.state.target,i=Hh(this.hours);if(this.atmo){this.atmo.setViewDistance(this.rig.state.distance),this.atmo.update(t,r);let n=this.atmo.getState();i=Vh(n),this.materialsActive&&(this.terrainMat instanceof yf&&Sf(this.terrainMat,n),this.waterMat instanceof If&&zf(this.waterMat,n),this.crownMat instanceof Kf&&Jf(this.crownMat,e.elapsedSeconds,n.wind))}this.materialsActive&&this.waterMat instanceof If&&Rf(this.waterMat,e.elapsedSeconds),this.vfx.update(t,this.heightQuery),this.seasonalWeather.points.visible&&(this.atmo&&this.seasonalWeather.setWeatherState(this.atmo.getState()),this.weatherCenter.set(r.x,this.getTerrainHeightAt(r.x,r.z),r.z),this.seasonalWeather.update(t,this.weatherCenter)),this.stats.vfxEffects=this.vfx.activeEffectCount,this.settlementR?.setNightGlow(i),this.stats.nightGlow=i}render(e,t){e.render(this.scene,this.camera);let n=e.info.render,r=this.stats;r.drawCalls=n.calls,r.triangles=n.triangles,r.visibleChunks=this.terrainR?.visibleChunks??0,r.lodCounts=this.terrainR?[this.terrainR.lodCounts[0],this.terrainR.lodCounts[1],this.terrainR.lodCounts[2]]:[0,0,0],r.visibleInstances=this.veg?.count??0,r.pendingDirtyChunks=this.world.terrain.dirty.size,r.materialsActive=this.materialsActive,r.atmosphereActive=this.atmo!==null}resize(e){this.camera.aspect=e.width/Math.max(1,e.height),this.camera.updateProjectionMatrix(),this.seasonalWeather.setViewport(e.height*e.dpr,this.camera.fov)}dispose(){this.rig?.detach(),this.seasonalWeather.dispose(),this.disposeWorld(),this.vfx.dispose(),this.humanR?.dispose(),this.animalR?.dispose(),this.atmo?.dispose(),this.fallbackLights?.removeFromParent();for(let e of[this.terrainMat,this.waterMat,this.trunkMat,this.crownMat])e?.dispose();this.renderer=null}},tg=`aTintMask`,ng=`aPartId`,rg=`aAnim`,ig={body:0,head:1,legL:2,legR:3,armL:4,armR:5},ag=.8,og=.94,sg=1.38,cg=1.42,lg=1.75,ug={legSwing:.65,armSwing:.55,bounce:.06,workBase:-1.05,workSwing:.85,workSupport:-.35,carryLift:-.85,workLean:.16,carryLean:.05},dg=e=>Number.isInteger(e)?e.toFixed(1):String(e),fg=`
attribute float aTintMask;
attribute float aPartId;
attribute vec4 aAnim;
uniform float uHumanRigScale;
vec3 astroHumanRotX( vec3 p, float pivotY, float a ) {
	float c = cos( a );
	float s = sin( a );
	float y = p.y - pivotY;
	return vec3( p.x, pivotY + y * c - p.z * s, y * s + p.z * c );
}
vec3 astroHumanRotXDir( vec3 n, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( n.x, n.y * c - n.z * s, n.y * s + n.z * c );
}
// x = limb angle about its own pivot, y = upper-body lean about the waist (radians).
vec2 astroHumanAngles( float part, vec4 anim ) {
	float swing = sin( anim.x ) * anim.y;
	float work = anim.z;
	float carry = anim.w;
	float freeArm = clamp( 1.0 - work - carry, 0.0, 1.0 );
	float limb = 0.0;
	if ( part > 1.5 && part < 2.5 ) {
		limb = -swing * ${dg(ug.legSwing)};
	} else if ( part > 2.5 && part < 3.5 ) {
		limb = swing * ${dg(ug.legSwing)};
	} else if ( part > 3.5 && part < 4.5 ) {
		limb = swing * ${dg(ug.armSwing)} * freeArm + ${dg(ug.workSupport)} * work + ${dg(ug.carryLift)} * carry;
	} else if ( part > 4.5 ) {
		limb = -swing * ${dg(ug.armSwing)} * freeArm + ( ${dg(ug.workBase)} + sin( anim.x * 2.0 ) * ${dg(ug.workSwing)} ) * work + ${dg(ug.carryLift)} * carry;
	}
	float lean = ( part < 1.5 || part > 3.5 ) ? ${dg(ug.workLean)} * work + ${dg(ug.carryLean)} * carry : 0.0;
	return vec2( limb, lean );
}
`,pg=`
vec2 astroHumanA = astroHumanAngles( aPartId, aAnim );
objectNormal = astroHumanRotXDir( objectNormal, astroHumanA.x + astroHumanA.y );
`,mg=`
{
	float astroRigS = uHumanRigScale;
	if ( aPartId > 1.5 ) {
		float astroPivotY = ( aPartId < 3.5 ? ${dg(ag)} : ${dg(sg)} ) * astroRigS;
		transformed = astroHumanRotX( transformed, astroPivotY, astroHumanA.x );
	}
	transformed = astroHumanRotX( transformed, ${dg(og)} * astroRigS, astroHumanA.y );
	transformed.y += abs( sin( aAnim.x ) ) * ${dg(ug.bounce)} * astroRigS * aAnim.y;
}
`,hg=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= mix( vec3( 1.0 ), instanceColor.rgb, aTintMask );
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif
`;function gg(e){let t=e.vertexShader;t=Yd(t,`common`,fg,`after`,`human vertex`),t=Yd(t,`color_vertex`,hg,`replace`,`human vertex`),t=Yd(t,`beginnormal_vertex`,pg,`after`,`human vertex`),t=Yd(t,`begin_vertex`,mg,`after`,`human vertex`),e.vertexShader=t}var _g=class extends Ua{isHumanMaterial=!0;rigScale;constructor(e={}){super({vertexColors:!0,roughness:e.roughness??.82,metalness:e.metalness??0,flatShading:e.flatShading??!0}),this.name=`AstroHumanMaterial`,this.rigScale={value:e.rigScale??1}}onBeforeCompile(e){e.uniforms.uHumanRigScale=this.rigScale,gg(e)}customProgramCacheKey(){return`astro-human-v2`}};function vg(){let e=ig,t=ag,n=[{w:.12,h:t,d:.14,x:-.095,y:t/2,c:.3,t:0,id:e.legL},{w:.12,h:t,d:.14,x:.095,y:t/2,c:.3,t:0,id:e.legR},{w:.42,h:.78,d:.28,x:0,y:1.03,c:1,t:1,id:e.body},{w:.1,h:.58,d:.1,x:-.27,y:1.1099999999999999,c:1,t:1,id:e.armL},{w:.1,h:.58,d:.1,x:.27,y:1.1099999999999999,c:1,t:1,id:e.armR},{w:.22,h:.33,d:.22,x:0,y:1.585,c:.65,t:0,id:e.head}],r=[],i=[],a=[],o=[],s=[];for(let e of n){let t=new wa(e.w,e.h,e.d);t.translate(e.x,e.y,0);let n=r.length/3,c=t.getAttribute(`position`);for(let t=0;t<c.count;t++)r.push(c.getX(t),c.getY(t),c.getZ(t)),i.push(e.c,e.c*(e.t?1:.8),e.c*(e.t?1:.65)),a.push(e.t),o.push(e.id);let l=t.getIndex();if(l)for(let e=0;e<l.count;e++)s.push(n+l.getX(e));t.dispose()}let c=new Or;return c.setAttribute(`position`,new q(r,3)),c.setAttribute(`color`,new q(i,3)),c.setAttribute(tg,new q(a,1)),c.setAttribute(ng,new q(o,1)),c.setIndex(s),c.computeVertexNormals(),c.computeBoundingBox(),c.computeBoundingSphere(),c}var yg=.05,bg=.035,xg=[`villager`,`farmer`,`builder`,`guard`,`leader`],Sg=e=>{let t=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[t(e>>16&255),t(e>>8&255),t(e&255)]},Cg={stone:[0xd08a2e,0xa8643a,0xc0573a,7309882,9065010,0xd9a040,0xb04a2a,0xc8945a].map(Sg),medieval:[0xb8322a,3104688,4160052,0xd09a30,9054788,3111544,6961802,0xc0642c].map(Sg),modern:[2310254,0xc8643e,0xe0a82e,3115614,9087096,0xe0705a,9056062,5933768].map(Sg)};function wg(e){if(!e)return`medieval`;let t=e.toLowerCase();return t.includes(`stone`)||t.includes(`stein`)||t.includes(`bronze`)||t.includes(`tribal`)?`stone`:t.includes(`modern`)||t.includes(`industri`)||t.includes(`space`)||t.includes(`info`)||t.includes(`future`)||t.includes(`mars`)?`modern`:`medieval`}function Tg(e){if(!e)return 0;let t=xg.indexOf(e);if(t>=0)return t;let n=0x811c9dc5;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619);return(n>>>0)%8}function Eg(e,t,n=new K,r){let i=Cg[wg(e)],a=Tg(t),o=1;if(r!==void 0&&Number.isFinite(r)){let e=Math.abs(Math.floor(r));a+=e*3%i.length,o=.88+e*7%5*.06}let s=i[a%i.length]??i[0]??[1,1,1];return n.r=Math.min(1,s[0]*o),n.g=Math.min(1,s[1]*o),n.b=Math.min(1,s[2]*o),n}function Dg(e,t,n,r,i=0){let a=Number.isFinite(e.walkPhase)?e.walkPhase:0,o=n*.917+(e.variant??0)*.37,s=a,c=0,l=0,u=0;switch(e.activity??(a===0?`idle`:`walking`)){case`walking`:c=1;break;case`working`:s=a+t*3.2+o,l=1;break;case`carrying`:c=a===0?0:.85,u=1;break;case`resting`:s=t*1.1+o,c=bg*.6,u=.22;break;default:s=t*1.6+o,c=bg}r[i]=s,r[i+1]=c,r[i+2]=l,r[i+3]=u}var Og=class{mesh;maxHumans;modelHeight;animAttribute;disposeModel;color=new K;euler=new cn(0,0,0,`YXZ`);quat=new Dt;pos=new G;scale=new G(1,1,1);matrix=new Zt;clock=0;disposed=!1;constructor(e={}){this.maxHumans=Math.max(1,Math.floor(e.maxHumans??256));let t=e.model?.geometry??vg(),n=e.model?.material??new _g;this.modelHeight=e.model?.height??1.75,this.disposeModel=e.disposeModel??!0,this.animAttribute=new Si(new Float32Array(this.maxHumans*4),4),this.animAttribute.setUsage(ze),t.setAttribute(rg,this.animAttribute);let r=new Ai(t,n,this.maxHumans);r.name=`AstroHumans`,r.instanceMatrix.setUsage(ze),r.instanceColor=new Si(new Float32Array(this.maxHumans*3).fill(1),3),r.instanceColor.setUsage(ze),r.castShadow=e.castShadow??!0,r.receiveShadow=e.receiveShadow??!1,r.count=0,r.visible=!1,t.boundingSphere||t.computeBoundingSphere(),this.mesh=r}get activeCount(){return this.mesh.count}get drawCallCount(){return+(this.mesh.count>0)}update(e,t,n=1/60){if(this.disposed)return;Number.isFinite(n)&&n>0&&(this.clock=(this.clock+Math.min(n,.25))%3600);let r=this.mesh,i=this.animAttribute.array,a=Math.min(e.length,this.maxHumans);for(let n=0;n<a;n++){let a=e[n];Dg(a,this.clock,n,i,n*4);let o=i[n*4+1],s=t(a.x,a.z);this.pos.set(a.x,Number.isFinite(s)?s:0,a.z),this.euler.set(0,a.yaw,Math.sin(i[n*4])*yg*o),this.quat.setFromEuler(this.euler),this.matrix.compose(this.pos,this.quat,this.scale),r.setMatrixAt(n,this.matrix),r.setColorAt(n,Eg(a.era,a.role,this.color,a.variant))}r.count=a,r.visible=a>0,a>0&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),this.animAttribute.needsUpdate=!0,r.computeBoundingSphere())}dispose(){this.disposed||(this.disposed=!0,this.mesh.removeFromParent(),this.mesh.dispose(),this.disposeModel&&(this.mesh.geometry.dispose(),this.mesh.material.dispose()))}},kg=[`sheep`,`deer`,`bird`],Ag=`aPartId`,jg=`aAnim`,Mg={body:0,head:1,legFL:2,legFR:3,legBL:4,legBR:5,wingL:2,wingR:3},Ng={sheep:{legPivotY:.42,frontLegZ:.24,backLegZ:-.26,neckPivotY:.66,neckPivotZ:.28,legSwing:.55,grazeAngle:1.05,bob:.03,flap:0},deer:{legPivotY:.78,frontLegZ:.3,backLegZ:-.3,neckPivotY:1,neckPivotZ:.3,legSwing:.62,grazeAngle:1.2,bob:.05,flap:0},bird:{legPivotY:0,frontLegZ:0,backLegZ:0,neckPivotY:0,neckPivotZ:0,legSwing:0,grazeAngle:0,bob:.045,flap:.72}},Pg=e=>Number.isInteger(e)?e.toFixed(1):String(e),Fg=`
attribute float aPartId;
attribute vec4 aAnim;
vec3 astroAnimRotX( vec3 p, float pivotY, float pivotZ, float a ) {
	float c = cos( a );
	float s = sin( a );
	float y = p.y - pivotY;
	float z = p.z - pivotZ;
	return vec3( p.x, pivotY + y * c - z * s, pivotZ + y * s + z * c );
}
vec3 astroAnimRotXDir( vec3 n, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( n.x, n.y * c - n.z * s, n.y * s + n.z * c );
}
vec3 astroAnimRotZ( vec3 p, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( p.x * c - p.y * s, p.x * s + p.y * c, p.z );
}
`;function Ig(e){let t=Ng[e];return e===`bird`?{normal:`
float astroWingA = 0.0;
if ( aPartId > 1.5 ) astroWingA = ( aPartId < 2.5 ? -1.0 : 1.0 ) * sin( aAnim.x ) * ${Pg(t.flap)} * aAnim.w;
objectNormal = astroAnimRotZ( objectNormal, astroWingA );
`,position:`
if ( aPartId > 1.5 ) transformed = astroAnimRotZ( transformed, astroWingA );
transformed.y += cos( aAnim.x ) * ${Pg(t.bob)} * aAnim.w;
`}:{normal:`
float astroLegA = 0.0;
float astroHeadA = 0.0;
if ( aPartId > 1.5 ) {
	float astroPair = ( aPartId < 2.5 || aPartId > 4.5 ) ? 1.0 : -1.0;
	astroLegA = sin( aAnim.x ) * astroPair * ${Pg(t.legSwing)} * aAnim.y;
} else if ( aPartId > 0.5 ) {
	astroHeadA = aAnim.z * ( ${Pg(t.grazeAngle)} + sin( aAnim.x * 3.0 ) * 0.08 ) + sin( aAnim.x * 2.0 ) * 0.07 * aAnim.y;
}
objectNormal = astroAnimRotXDir( objectNormal, astroLegA + astroHeadA );
`,position:`
if ( aPartId > 1.5 ) {
	float astroLegZ = aPartId < 3.5 ? ${Pg(t.frontLegZ)} : ${Pg(t.backLegZ)};
	transformed = astroAnimRotX( transformed, ${Pg(t.legPivotY)}, astroLegZ, astroLegA );
} else if ( aPartId > 0.5 ) {
	transformed = astroAnimRotX( transformed, ${Pg(t.neckPivotY)}, ${Pg(t.neckPivotZ)}, astroHeadA );
}
transformed.y += abs( sin( aAnim.x ) ) * ${Pg(t.bob)} * aAnim.y;
`}}function Lg(e,t){let n=Ig(t),r=e.vertexShader;r=Yd(r,`common`,Fg,`after`,`animal vertex`),r=Yd(r,`beginnormal_vertex`,n.normal,`after`,`animal vertex`),r=Yd(r,`begin_vertex`,n.position,`after`,`animal vertex`),e.vertexShader=r}var Rg=class extends Ua{isAnimalMaterial=!0;species;constructor(e,t={}){super({vertexColors:!0,roughness:t.roughness??(e===`sheep`?.95:.8),metalness:t.metalness??0,flatShading:t.flatShading??!0}),this.species=e,this.name=`AstroAnimalMaterial_`+e}onBeforeCompile(e){Lg(e,this.species)}customProgramCacheKey(){return`astro-animal-v1-`+this.species}};function zg(e){let t=Ng[e],n=[];if(e===`bird`)n.push({w:.12,h:.1,d:.42,x:0,y:0,z:0,c:[.85,.86,.88],id:0}),n.push({w:.48,h:.02,d:.12,x:-.3,y:0,z:0,c:[.5,.53,.56],id:2}),n.push({w:.48,h:.02,d:.12,x:.3,y:0,z:0,c:[.5,.53,.56],id:3});else{let r=e===`sheep`?[.82,.78,.68]:[.42,.17,.07],i=e===`sheep`?[.12,.07,.045]:[.22,.1,.05],a=t.legPivotY,o=e===`sheep`?.5:.4;n.push({w:o,h:e===`sheep`?.4:.36,d:Math.abs(t.frontLegZ-t.backLegZ)+.3,x:0,y:a+.12,z:(t.frontLegZ+t.backLegZ)/2,c:r,id:0}),n.push({w:.16,h:.18,d:.26,x:0,y:t.neckPivotY+.12,z:t.neckPivotZ+.18,c:i,id:1});let s=[2,3,4,5];for(let e=0;e<4;e++){let r=(e%2==0?-1:1)*o*.28,c=e<2?t.frontLegZ:t.backLegZ;n.push({w:.08,h:a,d:.08,x:r,y:a/2,z:c,c:i,id:s[e]})}}let r=[],i=[],a=[],o=[];for(let e of n){let t=new wa(e.w,e.h,e.d);t.translate(e.x,e.y,e.z);let n=r.length/3,s=t.getAttribute(`position`);for(let t=0;t<s.count;t++)r.push(s.getX(t),s.getY(t),s.getZ(t)),i.push(e.c[0],e.c[1],e.c[2]),a.push(e.id);let c=t.getIndex();if(c)for(let e=0;e<c.count;e++)o.push(n+c.getX(e));t.dispose()}let s=new Or;return s.setAttribute(`position`,new q(r,3)),s.setAttribute(`color`,new q(i,3)),s.setAttribute(Ag,new q(a,1)),s.setIndex(o),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s.name=`AstroAnimalFallback_`+e,s}function Bg(e,t,n,r,i=0){let a=Number.isFinite(n)?n:0,o=0,s=0,c=0;if(e===`bird`)switch(t){case`gliding`:case`soaring`:c=.22;break;case`idle`:case`perched`:case`landed`:case`resting`:c=0;break;case`fleeing`:c=1.3;break;default:c=1}else switch(t){case`grazing`:case`eating`:s=1;break;case`walking`:o=.7;break;case`trotting`:case`running`:o=1;break;case`fleeing`:o=1.25;break;case`idle`:case`resting`:case`standing`:break;default:o=a===0?0:.7}r[i]=a,r[i+1]=o,r[i+2]=s,r[i+3]=c}var Vg=class{group=new En;maxPerSpecies;slots;disposeModels;euler=new cn(0,0,0,`YXZ`);quat=new Dt;pos=new G;scl=new G(1,1,1);matrix=new Zt;disposed=!1;constructor(e={}){this.maxPerSpecies=Math.max(1,Math.floor(e.maxPerSpecies??128)),this.disposeModels=e.disposeModels??!0,this.group.name=`AstroAnimals`;let t=t=>{let n=e.models?.[t],r=n?.geometry??zg(t),i=n?.material??new Rg(t),a=new Si(new Float32Array(this.maxPerSpecies*4),4);a.setUsage(ze),r.setAttribute(jg,a),r.boundingSphere||r.computeBoundingSphere();let o=new Ai(r,i,this.maxPerSpecies);return o.name=`AstroAnimals_`+t,o.instanceMatrix.setUsage(ze),o.castShadow=e.castShadow??!0,o.receiveShadow=e.receiveShadow??!1,o.count=0,o.visible=!1,this.group.add(o),{mesh:o,anim:a,count:0}};this.slots={sheep:t(`sheep`),deer:t(`deer`),bird:t(`bird`)}}getMesh(e){return this.slots[e].mesh}getCount(e){return this.slots[e].count}get totalCount(){return this.slots.sheep.count+this.slots.deer.count+this.slots.bird.count}get drawCallCount(){return+(this.slots.sheep.count>0)+ +(this.slots.deer.count>0)+ +(this.slots.bird.count>0)}update(e,t){if(this.disposed)return;let n=this.slots;n.sheep.count=0,n.deer.count=0,n.bird.count=0;for(let r=0;r<e.length;r++){let i=e[r],a=n[i.species];if(!a||a.count>=this.maxPerSpecies)continue;let o=a.count++,s;s=i.species===`bird`?i.y:t(i.x,i.z),this.pos.set(i.x,Number.isFinite(s)?s:0,i.z),this.euler.set(0,Number.isFinite(i.yaw)?i.yaw:0,0),this.quat.setFromEuler(this.euler);let c=i.scale!==void 0&&Number.isFinite(i.scale)&&i.scale>0?i.scale:1;this.scl.set(c,c,c),this.matrix.compose(this.pos,this.quat,this.scl),a.mesh.setMatrixAt(o,this.matrix),Bg(i.species,i.state,i.phase,a.anim.array,o*4)}for(let e of kg){let t=n[e];t.mesh.count=t.count,t.mesh.visible=t.count>0,t.count>0&&(t.mesh.instanceMatrix.needsUpdate=!0,t.anim.needsUpdate=!0,t.mesh.computeBoundingSphere())}}dispose(){if(!this.disposed){this.disposed=!0;for(let e of kg){let t=this.slots[e];t.count=0,t.mesh.removeFromParent(),t.mesh.dispose(),this.disposeModels&&(t.mesh.geometry.dispose(),t.mesh.material.dispose())}this.group.removeFromParent()}}},Hg=[{id:`nordfjord`,nameNb:`Nordfjord`,lat:62.5,lon:7.1,isHome:!0,unlocked:!0},{id:`roma`,nameNb:`Roma og Middelhavet`,lat:41.9,lon:12.5,unlocked:!1},{id:`kairo`,nameNb:`Kairo og Nilen`,lat:30,lon:31.2,unlocked:!1},{id:`cusco`,nameNb:`Cusco i Andes`,lat:-13.5,lon:-72,unlocked:!1},{id:`kyoto`,nameNb:`Kyoto`,lat:35,lon:135.8,unlocked:!1}],Ug=23.44*Math.PI/180,Wg=Math.PI/180;function Gg(e,t,n=1,r){let i=e*Wg,a=t*Wg,o=Math.cos(i);return(r??new G).set(n*o*Math.cos(a),n*Math.sin(i),-n*o*Math.sin(a))}function Kg(e){let t=((e+180)%360+360)%360-180;return t===-180&&e>0&&(t=180),t}function qg(e,t){return((t-e+540)%360+360)%360-180}function Jg(e){return Ug*Math.sin(2*Math.PI*(e-.2219))}function Yg(e,t,n){let r=Math.abs(e-t);return r=Math.min(r,1-r),Math.exp(-((r/n)**2))}function Xg(e,t=.85){let n=(e%1+1)%1,r=[`winter`,`spring`,`summer`,`autumn`][Math.floor((n+1/12)%1*4)]??`winter`;return{yearProgress:n,snowCoverage:t,autumnWarmth:Yg(n,.79,.09),springTint:Yg(n,.36,.09),cityGlow:1,season:r}}function Zg(e,t,n,r){let i=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,0x9e3779b1)^Math.imul(r|0,0x85ebca6b);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),i^=i>>>15,(i>>>0)/4294967296}function Qg(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=Zg(i,a,o,r),m=Zg(i+1,a,o,r),h=Zg(i,a+1,o,r),g=Zg(i+1,a+1,o,r),_=Zg(i,a,o+1,r),v=Zg(i+1,a,o+1,r),y=Zg(i,a+1,o+1,r),b=Zg(i+1,a+1,o+1,r),x=p+(m-p)*u,S=h+(g-h)*u,C=_+(v-_)*u,w=y+(b-y)*u,T=x+(S-x)*d;return T+(C+(w-C)*d-T)*f}function $g(e,t,n,r,i){let a=0,o=.5,s=0,c=1;for(let l=0;l<r;l++)a+=o*Qg(e*c+l*17.31,t*c-l*9.17,n*c+l*5.73,i+l*101),s+=o,o*=.5,c*=2.03;return a/s}function e_(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=e-(n+o*l),d=t-(r+s*l);return Math.sqrt(u*u+d*d)}function t_(e){let t=999,n=-999,r=999,i=-999;for(let[a,o]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,o),i=Math.max(i,o);let a=e.length,o=new Float64Array(a),s=new Float64Array(a);return e.forEach(([e,t],n)=>{o[n]=e,s[n]=t}),{minLon:t,maxLon:n,minLat:r,maxLat:i,sd(e,t,n){let r=!1,i=1e9;for(let c=0,l=a-1;c<a;l=c++){let a=o[c],u=s[c],d=o[l],f=s[l];u>t!=f>t&&e<(d-a)*(t-u)/(f-u)+a&&(r=!r);let p=e_(e*n,t,a*n,u,d*n,f);p<i&&(i=p)}return r?i:-i}}}function n_(e,t){let n=999,r=-999,i=999,a=-999;for(let[o,s]of e)n=Math.min(n,o-t*3),r=Math.max(r,o+t*3),i=Math.min(i,s-t),a=Math.max(a,s+t);return{minLon:n,maxLon:r,minLat:i,maxLat:a,sd(n,r,i){let a=1e9;for(let t=0;t+1<e.length;t++){let o=e[t],s=e[t+1];a=Math.min(a,e_(n*i,r,o[0]*i,o[1],s[0]*i,s[1]))}if(e.length===1){let t=e[0];a=Math.hypot((n-t[0])*i,r-t[1])}return t-a}}}function r_(e,t,n,r){return{minLon:e-n*3,maxLon:e+n*3,minLat:t-r,maxLat:t+r,sd(i,a,o){let s=Math.max(Math.cos(t*Math.PI/180),.2),c=(i-e)*o/(n*s),l=(a-t)/r;return(1-Math.sqrt(c*c+l*l))*Math.min(n*s,r)}}}var i_=[t_([[-168,66],[-162,70],[-156,71.3],[-140,69.6],[-128,70],[-115,68.5],[-95,72],[-85,69.5],[-80,63],[-94,61],[-92,57],[-82,55.2],[-79.5,51.5],[-77,60],[-70,59],[-64,60.5],[-61,56],[-56,52],[-60,47],[-66,45],[-70,43.5],[-70,41.7],[-74,40.5],[-76,37],[-75.5,35],[-81,31.5],[-80,27],[-80.5,25.2],[-82,26.5],[-83,29.8],[-89,30.2],[-94,29.6],[-97.4,27.5],[-97.8,22],[-96,19],[-91,18.5],[-90.4,21],[-87,21.5],[-88,16],[-84,15.5],[-83.5,11],[-79.5,9.2],[-77.5,8.5],[-80,7.4],[-82,8.3],[-86,11.5],[-88,13.3],[-92,14.5],[-96,15.7],[-105,19.6],[-106,23],[-109.5,26],[-112.5,29.5],[-114.7,31.5],[-112,27],[-110,23],[-112,24.5],[-114.5,28],[-117,32.5],[-120.6,34.5],[-122.5,37.8],[-124.2,41],[-124,46.2],[-124.7,48.4],[-127,50.5],[-130.5,54.5],[-135,58],[-140,59.8],[-147,60.8],[-152,59],[-158,57],[-164,55],[-158,58.5],[-162,60],[-165,62.5],[-164.5,64.5]]),t_([[-73,78],[-60,82],[-35,83.5],[-20,82],[-18,77],[-22,70],[-32,68],[-40,65],[-43,60],[-49,61.5],[-53,66],[-55,70.5],[-58,75.5],[-66,77]]),t_([[-24,65.5],[-22,66.4],[-16,66.5],[-13.6,65.2],[-15,64.3],[-18.7,63.4],[-22.5,63.8]]),t_([[-77.5,8.5],[-75,11],[-71.5,12.4],[-64,10.7],[-61,10.5],[-57,6],[-52,5],[-50,1],[-48,-1],[-44,-2.5],[-38,-4],[-35,-7],[-35,-9],[-38.8,-13],[-39,-17.5],[-41,-22],[-44,-23],[-48.5,-26],[-48.7,-28.5],[-52,-32],[-54,-34.7],[-57.5,-35],[-57,-38],[-62,-39],[-65,-42],[-63.5,-43],[-67.5,-46],[-66,-48],[-69,-51],[-68.5,-53],[-65.5,-55],[-70,-55.3],[-74,-52.5],[-75.5,-48],[-74,-44],[-73.5,-39],[-71.5,-32],[-71.4,-27],[-70.3,-18.5],[-75.5,-15],[-77,-12],[-79.5,-7.5],[-81.2,-4.5],[-80,-1],[-80,1],[-78.8,2],[-77.5,4],[-77.2,7]]),t_([[-17,21],[-16.8,24],[-13,27.6],[-9.7,30],[-9.5,32.5],[-6,35.8],[-2,35.1],[3,36.8],[10,37.2],[11,35.2],[10.2,33.5],[15,32.3],[20,30.5],[20,32.5],[25,31.7],[29,30.9],[32,31.2],[34.3,31.2],[34.9,29.5],[32.6,29.9],[34,26.5],[37.2,21],[38.5,18],[43,12.6],[44.5,10.5],[51.2,11.8],[51,10.4],[48,4.5],[43,-1],[40,-3],[39.2,-8],[40.5,-11],[40.6,-15.5],[37,-17.5],[35.5,-21.5],[35.5,-24],[32.8,-26],[32.5,-28.8],[30,-31.5],[27,-33.7],[22,-34.1],[18.5,-34.3],[18,-32],[16.5,-28.6],[15,-26.5],[14.4,-22.5],[11.8,-17.2],[13.5,-12],[13.2,-8.8],[12,-5.5],[9,-1],[9.7,3.8],[8.5,4.5],[6,4.3],[4,6.4],[1,6],[-2,4.8],[-4.5,5.2],[-7.5,4.4],[-11.5,6.9],[-13.5,9.5],[-15,11],[-16.7,12.5],[-17.4,14.7],[-16.2,19.5]]),t_([[49.3,-12],[50.5,-15.5],[49.5,-17],[47.1,-24.9],[45.2,-25.5],[43.7,-23],[44,-20],[44.4,-16.3],[47,-15]]),t_([[-9.3,43.2],[-8.9,38.7],[-8.8,37],[-6,36.2],[-5.6,36],[-2,36.7],[0,38.6],[0,39.8],[3.2,41.9],[3.2,43.3],[6,43.1],[8.7,44.4],[10.5,43.2],[12.3,41.7],[15.6,40.1],[15.7,38],[16.1,38],[17.1,39],[16.5,40.5],[18.5,40.2],[16,41.5],[14,42.6],[12.4,44.4],[12.3,45.4],[13.7,45.6],[15.3,44.3],[17.5,43],[19.4,41.8],[19.3,40.4],[21,38.3],[22.4,36.5],[23,38.2],[24,38.2],[22.9,40.5],[24,40.8],[26,40.8],[26.5,40.2],[26.2,39],[27.3,37],[28.5,36.6],[30.6,36.7],[32.5,36.1],[36,36.8],[35.9,35],[35,33],[34.5,31.5],[34.9,29.5],[35,28],[36.6,25.8],[39,21.7],[42.7,16.5],[43.4,12.7],[45,12.8],[49,14.1],[52.2,15.6],[55,17.5],[57.8,19],[59.8,22.5],[58.6,23.7],[56.4,24.9],[56,26.2],[54,24.2],[51.6,24.3],[51.3,26.1],[50,26.8],[48.4,28.6],[47.7,30.1],[48.7,30.4],[50.2,30],[51.4,27.9],[54.7,26.5],[57.3,25.8],[61.6,25.2],[66.6,25.4],[67.5,24],[68.7,23.3],[70,22.5],[72.6,21.4],[72.9,19],[73.5,16],[74.7,12.8],[76.3,9.5],[77.5,8.1],[78.2,8.9],[79.9,10.3],[80.3,13.4],[80.2,15.8],[82.3,17],[84.9,19.3],[86.9,21.3],[88.9,21.6],[90.6,22.5],[92.3,21],[94.3,18.2],[94.5,16],[97.6,16.6],[98.3,13.4],[98.6,8.4],[100.3,6],[101.3,2.9],[103.4,1.3],[104.2,1.5],[103.4,4.6],[102.3,6.2],[100.5,7.4],[99.2,10],[100.1,13.4],[102.6,12.2],[105,8.7],[106.7,10.4],[109.3,11.6],[108.7,15.5],[106.5,18.3],[106.7,20.7],[108.5,21.6],[110.4,20.4],[113.6,22.3],[117,23.3],[119.4,25.4],[121.6,28.2],[121.9,31],[120.7,32.5],[119.2,34.5],[120.4,36.1],[122.5,37.3],[121.1,37.8],[118.9,37.4],[118,38.9],[121.4,39.6],[121.6,40.9],[124.4,39.9],[126.1,37.7],[126.6,34.5],[129.3,35.3],[129.4,37],[128.4,38.6],[129.7,41],[131.3,42.6],[135.5,43.8],[138.6,47],[140.5,50.5],[140.4,53],[137.2,54],[135.2,54.7],[141.3,58.7],[145,59.3],[148.5,59.3],[152,59],[155,59.5],[156,57.5],[156.5,51.2],[158.5,52.8],[160,54],[162.5,56.2],[162,58],[164,60],[170,60],[177,62.5],[179.9,65],[179.9,68.9],[175,69.8],[170,70.1],[161,69.6],[152,70.9],[143,72.7],[140,72.5],[130,71],[128,72.8],[118,73.6],[113,73.8],[110,76.7],[105,77.6],[100,76.3],[95,76],[88,75.2],[86.8,73.9],[80.5,73.6],[80.7,72],[78,72.4],[75,72.8],[72.5,72.8],[72.6,71],[71.5,69.4],[73.6,68.4],[72.5,66.5],[70,66.7],[69,68.6],[67,69.5],[66.8,70.6],[61,69.8],[58.8,70.4],[54.6,68.4],[50,68],[44,68.4],[43.4,66.4],[40,66.3],[41,67.6],[36,69.1],[33,69.4],[31,70],[28.5,71],[25.7,71.1],[21,70],[18,69.5],[15,68.3],[13,67],[12.5,65.5],[10.5,64.4],[8.6,63.5],[6.2,62.7],[5,62.1],[4.9,61],[5.1,59.3],[5.6,58.6],[7,58],[8.4,58.2],[10.5,59.3],[11.1,58.9],[11.8,58],[12.7,56.4],[12.8,55.5],[14.3,55.6],[16.4,56.6],[16.6,57.9],[18.5,59.4],[17.3,60.6],[17.4,62.4],[19.5,63.6],[21.5,64.7],[22.4,65.9],[25.3,65.2],[25.3,64.1],[21.6,62.9],[21.4,60.8],[23,59.9],[25.6,60.4],[28.6,60.5],[30.1,59.9],[28,59.5],[23.5,59.2],[24,58.3],[21.6,57.4],[21.1,56.2],[21,55.3],[19.6,54.4],[18,54.8],[14.2,53.9],[11.8,54.2],[10.8,53.9],[9.9,54.8],[10.8,56.4],[10.5,57.6],[8.5,57.1],[8.1,55.5],[8.8,54],[7,53.5],[5,53.2],[4.2,52],[3.3,51.3],[1.6,50.9],[1.4,50.1],[.1,49.5],[-1.2,49.4],[-1.6,48.6],[-4.7,48.4],[-4.3,47.8],[-2.2,47.1],[-1.2,46],[-1.5,43.5],[-1.8,43.4],[-4.5,43.4],[-7.7,43.8]]),t_([[-5.7,50.1],[-3,50.6],[1.4,51.2],[1.7,52.7],[.2,53.5],[-.5,54.5],[-1.6,55.6],[-2.1,57.6],[-1.8,57.6],[-3.5,58.6],[-5,58.6],[-6.2,56.8],[-5.6,55.3],[-4.9,54.8],[-3.2,54.9],[-3,53.4],[-4.7,52.8],[-4,51.6],[-5.3,51.8]]),t_([[-6,52.2],[-6.3,54.1],[-5.6,55.2],[-7.3,55.4],[-8.5,54.4],[-10,53.9],[-9.5,52.3],[-10.3,51.7],[-8.3,51.6]]),t_([[113.5,-22],[114,-26.5],[115,-30],[115,-33.6],[117.8,-35],[123,-33.9],[126,-32.3],[131,-31.5],[134,-32.8],[135.8,-34.8],[137.8,-32.6],[137.5,-35.5],[139.5,-35.8],[140.5,-38],[143.5,-38.8],[146.3,-39.1],[148,-37.8],[150,-37.4],[151.3,-33.6],[153.1,-30.5],[153.4,-27.5],[153,-25],[150.8,-22.5],[149,-20.4],[146.3,-19],[145.4,-16],[145.3,-14.8],[143.5,-14],[142.6,-10.7],[141.6,-13],[141.5,-16.5],[140.5,-17.5],[139.2,-17.3],[136.7,-15.7],[136.8,-12.2],[132.6,-11.4],[130.2,-12.6],[129.4,-15],[126.8,-13.8],[124.4,-16.3],[122.2,-18],[121,-19.6],[117,-20.6]]),t_([[-80,73.5],[-72,71],[-64,67],[-62,66],[-66,62],[-75,64.5],[-78,67],[-90,72]]),r_(-100,75,16,3.5),r_(-112,72,6,2.2),r_(-56,48.8,3,2),n_([[-85,21.8],[-80,22.6],[-74.5,20.1]],.8),n_([[-74.3,19],[-68.5,18.7]],.9),r_(7.5,62.2,1.8,1),r_(16,78.5,4,1.5),n_([[52,71],[58,74.5],[68,76.5]],1.3),r_(14,37.5,1.6,.8),r_(9,40,.8,1.3),r_(9.1,42.1,.5,.7),r_(24.9,35.2,1.4,.4),r_(33.2,35.1,1.2,.5),r_(80.7,7.8,1,1.8),n_([[130.8,31.5],[131.2,33.6]],1.1),n_([[132.5,33.6],[134.5,33.8]],.6),n_([[131.5,34.3],[135,35],[138,35.5],[140,37.5],[141,40.5]],1),r_(142.8,43.4,2.4,1.5),n_([[142.5,46.2],[143,53.5]],.8),n_([[121,22],[121.8,25.2]],.7),r_(109.7,19.2,1,.8),n_([[120.5,18.5],[122,13.5]],1),n_([[122.5,12],[126,6.5]],1.3),n_([[95.5,5.5],[105.8,-5.8]],1.6),n_([[105.5,-6.5],[114.5,-8]],.7),n_([[116,-8.6],[124,-9.5]],.45),r_(114,.5,4.6,4.2),n_([[120,-5],[121,1],[124.5,1.3]],.9),n_([[131,-1.5],[138,-3.5],[144,-6],[150,-8.5]],2.4),r_(146.6,-42,1.4,1),n_([[172.7,-34.5],[175.3,-37.5],[176.5,-39.5],[175.2,-41.3]],1),n_([[166.5,-46],[170.5,-44],[174,-40.8]],1.4),n_([[-57,-63.2],[-62,-65],[-66,-68],[-70,-72]],1.7),n_([[-125,49.3],[-128,50.6]],.5)],a_=[t_([[28,41.5],[28.6,43.5],[29.6,45.3],[31,46.6],[33.5,46],[32.6,45.4],[33.5,44.5],[35.5,45.1],[36.6,45.3],[38.2,46.8],[39.2,47.2],[38,45.5],[37.5,44.7],[40,43.5],[41.6,41.6],[39,41],[36,41.7],[33,42],[31,41.2]]),t_([[47,44.5],[47.5,45.6],[49,46.5],[51,47],[53,46.9],[53,45],[51,44.5],[52.7,42],[53,40.6],[54,37.5],[51.5,36.8],[49,37.6],[49.5,40.2],[48.5,41.8]]),r_(-87,46.5,4.5,1.2),r_(-81.5,43.5,2.2,1.1)];function o_(e,t){let n=(e,t,n)=>{let r=Math.abs((e-t+540)%360-180);return Math.exp(-((r/n)**2))};return-68.5-9*n(e,-175,22)-7*n(e,-45,16)+2*n(e,100,30)-t}var s_=[{pts:[[73,35],[80,31],[88,28],[95,28]],h:.95,w:2.6},{pts:[[80,34],[96,33]],h:.55,w:5},{pts:[[70,40],[80,42],[90,43]],h:.5,w:2},{pts:[[-78,8],[-77,-2],[-75,-15],[-69,-20],[-70,-33],[-72,-45],[-73,-52]],h:.8,w:2.2},{pts:[[-150,62],[-135,60],[-125,55],[-115,47],[-108,40],[-106,33],[-104,25],[-98,18]],h:.55,w:3.6},{pts:[[6,45],[10,46.5],[15,47]],h:.6,w:1.2},{pts:[[5.8,59.5],[7.5,61.8],[9,62.6],[13,65],[17,68],[21,69.5]],h:.36,w:1.5},{pts:[[40,43.5],[48,41]],h:.5,w:1},{pts:[[-8,31],[0,33.5],[9,35]],h:.38,w:1.4},{pts:[[37,7],[40,11]],h:.42,w:3},{pts:[[30,-2],[36,-4],[35,-10]],h:.35,w:2},{pts:[[59,50],[60,67]],h:.25,w:1.4},{pts:[[44,37],[50,33],[57,28]],h:.38,w:2},{pts:[[-85,34],[-78,39],[-70,46]],h:.22,w:2},{pts:[[146,-38],[151,-31],[146,-17]],h:.25,w:1.6},{pts:[[29,-31],[31,-26]],h:.3,w:1.3},{pts:[[168,-45],[173,-42]],h:.5,w:1},{pts:[[137,36],[139,37]],h:.38,w:.8},{pts:[[-2,43],[3,42.6]],h:.4,w:.9},{pts:[[87,49],[98,50]],h:.35,w:2},{pts:[[-41,73]],h:.48,w:9},{pts:[[-18,64.8]],h:.25,w:1.5}],c_=[{lon:12,lat:23,rx:27,ry:8,v:.75},{lon:46,lat:23,rx:10,ry:7,v:.7},{lon:103,lat:43,rx:14,ry:5,v:.55},{lon:83,lat:39,rx:8,ry:3,v:.55},{lon:133,lat:-25,rx:14,ry:8,v:.6},{lon:20,lat:-23,rx:7,ry:6,v:.45},{lon:-70.5,lat:-23,rx:2.5,ry:6,v:.6},{lon:-113,lat:35,rx:7,ry:6,v:.45},{lon:71,lat:27,rx:4,ry:3,v:.45},{lon:58,lat:32,rx:9,ry:4,v:.5},{lon:60,lat:43,rx:10,ry:4,v:.4},{lon:-68,lat:-44,rx:4,ry:6,v:.3}],l_=[{lon:-62,lat:-5,rx:15,ry:9,v:.45},{lon:20,lat:0,rx:11,ry:6,v:.45},{lon:105,lat:12,rx:13,ry:11,v:.35},{lon:115,lat:-2,rx:18,ry:7,v:.45},{lon:15,lat:56,rx:22,ry:10,v:.3},{lon:-82,lat:39,rx:12,ry:8,v:.3},{lon:-124,lat:52,rx:6,ry:9,v:.35},{lon:85,lat:23,rx:7,ry:5,v:.3},{lon:-73,lat:-43,rx:2,ry:8,v:.35},{lon:120,lat:30,rx:10,ry:8,v:.3},{lon:7,lat:62,rx:3,ry:2,v:.3},{lon:95,lat:58,rx:40,ry:7,v:.2}],u_=[[7.1,62.5,.95,.8],[5.3,60.4,.9,.6],[10.75,59.9,1,.7],[10.4,63.4,.7,.5],[6.15,62.47,.7,.4],[5.7,58.97,.7,.5],[18,59.3,.9,.7],[12.5,55.7,.9,.6],[24.9,60.2,.75,.6],[-.1,51.5,1,1.2],[-2.2,53.5,.8,1],[2.35,48.85,1,1.1],[4.5,51.5,1,1.3],[7,51.3,1,1.2],[13.4,52.5,.85,.8],[8.7,50.1,.8,.8],[11.6,48.1,.75,.7],[16.4,48.2,.7,.6],[21,52.2,.7,.7],[12.5,41.9,.95,.8],[9.2,45.5,.95,1],[14.3,40.85,.7,.6],[-3.7,40.4,.9,.8],[2.2,41.4,.85,.6],[23.7,38,.8,.6],[29,41,.95,.8],[37.6,55.75,1,1.1],[30.3,59.9,.8,.7],[-9.1,38.7,.7,.5],[31.2,30,1,.9],[31.5,27,.7,.6],[32.6,25.7,.6,.5],[32.9,24,.5,.5],[3.4,6.5,.8,.7],[28,-26.2,.85,.8],[18.4,-33.9,.6,.5],[36.8,-1.3,.5,.5],[46.7,24.7,.6,.6],[55.3,25.2,.8,.6],[51.4,35.7,.8,.7],[77.2,28.6,1,1.2],[72.9,19,1,.9],[88.4,22.6,1,1],[80.3,13,.8,.7],[77.6,12.97,.8,.7],[82,26,.75,2.2],[116.4,39.9,1,1.1],[121.5,31.2,1,1.3],[113.3,23.1,1,1.2],[104,30.6,.85,.9],[114.3,30.6,.85,.9],[117,36,.8,1.5],[127,37.5,1,.9],[139.7,35.7,1,1.1],[135.6,34.8,1,.9],[130.4,33.6,.7,.6],[121.5,25,.8,.6],[106.8,-6.2,.9,.9],[110.4,-7.2,.6,1],[100.5,13.75,.9,.8],[106.7,10.8,.75,.6],[103.8,1.35,.8,.5],[121,14.6,.85,.7],[-74,40.7,1,1.2],[-71,42.4,.85,.8],[-77,38.9,.85,.9],[-75.2,40,.8,.7],[-87.6,41.9,1,1],[-79.4,43.7,.85,.8],[-83,42.3,.7,.7],[-118.2,34,1,1.1],[-122.4,37.8,.9,.8],[-122.3,47.6,.8,.7],[-95.4,29.8,.85,.8],[-96.8,32.8,.85,.8],[-84.4,33.7,.8,.8],[-80.2,25.8,.85,.7],[-99.1,19.4,1,1],[-46.6,-23.5,1,1.1],[-43.2,-22.9,.9,.8],[-58.4,-34.6,.9,.8],[-77,-12,.75,.6],[-74,4.6,.75,.6],[-70.6,-33.4,.8,.6],[-72,-13.5,.4,.4],[151.2,-33.9,.9,.8],[145,-37.8,.85,.7],[153,-27.5,.6,.6],[115.9,-32,.6,.5],[174.8,-36.9,.6,.5],[135.8,35,.8,.5]],d_=Math.PI/180,f_=10;function p_(e){return e<0?0:e>1?1:e}function m_(e,t,n){let r=p_((n-e)/(t-e));return r*r*(3-2*r)}function h_(e,t,n,r){let i=-10,a=f_/Math.max(r,.1);for(let o of e){if(t<o.minLon-a||t>o.maxLon+a||n<o.minLat-f_||n>o.maxLat+f_)continue;let e=o.sd(t,n,r);e>i&&(i=e)}return i}function g_(e,t,n){let r=0;for(let i of e){let e=(t-i.lon)/i.rx,a=(n-i.lat)/i.ry;r+=i.v*Math.exp(-(e*e+a*a)*1.4)}return r}function __(e={}){let t=Math.max(16,Math.floor(e.width??512)),n=Math.max(8,Math.floor(e.height??256)),r=e.seed??1337,i=new Uint8Array(t*n*4);for(let e=0;e<n;e++){let a=-90+(e+.5)/n*180,o=Math.cos(a*d_),s=Math.sin(a*d_);for(let n=0;n<t;n++){let c=-180+(n+.5)/t*360,l=o*Math.cos(c*d_),u=s,d=-o*Math.sin(c*d_),f=$g(l*3.1,u*3.1,d*3.1,4,r),p=$g(l*11,u*11,d*11,3,r+7),m=h_(i_,c,a,o);m=Math.max(m,o_(c,a)),m=Math.min(m,-h_(a_,c,a,o)),m+=(f-.5)*1.9+(p-.5)*.9;let h=$g(l*4.2+11.3,u*4.2,d*4.2,5,r+31),g,_=m_(0,1.2,m);if(m>0){let e=.07+.1*m_(0,9,m)+(h-.5)*.08;for(let t of s_){let n=1e9,i=t.pts;if(i.length===1){let e=i[0];n=Math.hypot((c-e[0])*o,a-e[1])}else for(let e=0;e+1<i.length;e++){let t=i[e],r=i[e+1];n=Math.min(n,e_(c*o,a,t[0]*o,t[1],r[0]*o,r[1]))}if(n<t.w*3){let i=1-Math.abs($g(l*22,u*22,d*22,2,r+3)*2-1);e+=t.h*Math.exp(-((n/t.w)**2))*(.65+.5*i)}}a<-64&&(e+=.42*m_(-64,-78,a)),g=.5+.5*p_(e)*_+.004}else{let e=1-Math.exp(m/3.2);g=.5-.5*p_(e+(h-.5)*.08*e)}let v=Math.abs(a),y=.22+.62*Math.exp(-((v/11)**2))+.5*Math.exp(-(((v-52)/13)**2))-.28*Math.exp(-(((v-25)/7)**2));y+=g_(l_,c,a)-g_(c_,c,a),y+=.14*Math.exp(-Math.max(m,0)/5)+(h-.5)*.25,v>66&&(y=y*.6+.2);let b=0;for(let e of u_){let t=(c-e[0])*o,n=a-e[1];if(Math.abs(n)>e[3]*3.5)continue;let r=(t*t+n*n)/(e[3]*e[3]);r<12&&(b+=e[2]*Math.exp(-r))}let x=$g(l*60,u*60,d*60,2,r+77);b*=.7+.6*x,b*=m_(-.4,.8,m);let S=(e*t+n)*4;i[S]=Math.round(p_(g)*255),i[S+1]=Math.round(p_(y)*255),i[S+2]=Math.round(p_(b)*255),i[S+3]=Math.round(p_((h-.25)*2)*255)}}return{width:t,height:n,data:i}}function v_(n={}){let{width:r,height:i,data:a}=__(n),s=new xi(a,r,i,w,l);return s.name=`astro-globe-continents`,s.wrapS=e,s.wrapT=t,s.magFilter=o,s.minFilter=c,s.generateMipmaps=!0,s.anisotropy=4,s.colorSpace=``,s.flipY=!1,s.needsUpdate=!0,{texture:s,width:r,height:i,data:a,sample(e,t){let n=((t+180)%360+360)%360,o=Math.min(r-1,Math.max(0,Math.floor(n/360*r))),s=(Math.min(i-1,Math.max(0,Math.floor((e+90)/180*i)))*r+o)*4,c=(a[s]??0)/255;return{elevation:c,moisture:(a[s+1]??0)/255,city:(a[s+2]??0)/255,detail:(a[s+3]??0)/255,isLand:c>.5}},dispose(){s.dispose()}}}var y_=`
float gHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float gNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = gHash13(i);
  float n100 = gHash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = gHash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = gHash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = gHash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = gHash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = gHash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = gHash13(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float gFbm3(vec3 p, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  float norm = 0.0;
  for (int o = 0; o < 6; o++) {
    if (o >= octaves) break;
    sum += amp * gNoise3(p);
    norm += amp;
    p = p * 2.03 + vec3(1.7, -3.1, 2.3);
    amp *= 0.5;
  }
  return sum / norm;
}
`,b_=`
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vObjNormal;
void main() {
  vUv = uv;
  vObjNormal = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,x_=`
uniform sampler2D uWorldMap;
uniform vec2 uTexel;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uYearProgress;
uniform float uSnowCoverage;
uniform float uAutumnWarmth;
uniform float uSpringTint;
uniform float uCityGlow;
uniform float uAuroraStrength;
uniform float uBumpStrength;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vObjNormal;
${y_}
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 P = normalize(vObjNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec4 m = texture2D(uWorldMap, vUv);
  float h = m.r;
  float moist = m.g;
  float det = m.a;
  float aa = max(fwidth(h) * 0.75, 0.002);
  float land = smoothstep(0.5 - aa, 0.5 + aa, h);
  float elev = clamp((h - 0.5) * 2.0, 0.0, 1.0);
  float depth = clamp((0.5 - h) * 2.0, 0.0, 1.0);
  float latDeg = degrees(asin(clamp(P.y, -1.0, 1.0)));
  float absLat = abs(latDeg);

  // --- micro relief from height derivatives (land only) ---
  vec3 east = vec3(N.z, 0.0, -N.x);
  float el = length(east);
  east = el > 1e-4 ? east / el : vec3(1.0, 0.0, 0.0);
  vec3 north = cross(N, east);
  float hE = texture2D(uWorldMap, vUv + vec2(uTexel.x, 0.0)).r - texture2D(uWorldMap, vUv - vec2(uTexel.x, 0.0)).r;
  float hN = texture2D(uWorldMap, vUv + vec2(0.0, uTexel.y)).r - texture2D(uWorldMap, vUv - vec2(0.0, uTexel.y)).r;
  vec3 Nl = normalize(N - (east * hE + north * hN) * uBumpStrength * land);

  // --- seasons (opposite hemispheres) ---
  float hemi = smoothstep(-4.0, 4.0, latDeg);
  float winterN = 0.5 + 0.5 * cos(6.2831853 * uYearProgress);
  float winterS = 1.0 - winterN;
  float winter = mix(winterS, winterN, hemi);
  float autumn = mix(uSpringTint, uAutumnWarmth, hemi);
  float spring = mix(uAutumnWarmth, uSpringTint, hemi);

  // --- land biomes ---
  float n1 = gNoise3(P * 38.0);
  vec3 cDesert = vec3(0.50, 0.31, 0.12);
  vec3 cSand = vec3(0.62, 0.45, 0.22);
  vec3 cSavanna = vec3(0.30, 0.25, 0.08);
  vec3 cMeadow = vec3(0.10, 0.27, 0.05);
  vec3 cForest = vec3(0.025, 0.12, 0.03);
  vec3 cRain = vec3(0.012, 0.10, 0.025);
  vec3 cBoreal = vec3(0.02, 0.075, 0.035);
  vec3 cTundra = vec3(0.20, 0.18, 0.12);
  vec3 cRock = vec3(0.30, 0.27, 0.24);
  vec3 col = mix(cSand, cDesert, det);
  col = mix(col, cSavanna, smoothstep(0.16, 0.32, moist));
  col = mix(col, cMeadow, smoothstep(0.32, 0.5, moist));
  vec3 forest = mix(cForest, cRain, 1.0 - smoothstep(8.0, 22.0, absLat));
  forest = mix(forest, cBoreal, smoothstep(50.0, 60.0, absLat));
  float forestAmt = smoothstep(0.55, 0.75, moist + (det - 0.5) * 0.2);
  float temperate = smoothstep(32.0, 40.0, absLat) * (1.0 - smoothstep(58.0, 64.0, absLat));
  float springBelt = smoothstep(25.0, 40.0, absLat) * (1.0 - smoothstep(65.0, 70.0, absLat));
  col = mix(col, vec3(0.16, 0.40, 0.06), spring * 0.45 * smoothstep(0.3, 0.6, moist) * springBelt);
  forest = mix(forest, vec3(0.07, 0.24, 0.04), spring * 0.5 * temperate);
  float an = gNoise3(P * 55.0);
  vec3 autumnCol = mix(mix(vec3(0.55, 0.32, 0.03), vec3(0.42, 0.14, 0.03), smoothstep(0.3, 0.6, an)), vec3(0.26, 0.06, 0.02), smoothstep(0.65, 0.9, an));
  forest = mix(forest, autumnCol, autumn * temperate * 0.85);
  forest = mix(forest, vec3(0.30, 0.22, 0.04), autumn * smoothstep(55.0, 64.0, absLat) * (1.0 - smoothstep(68.0, 72.0, absLat)) * 0.35);
  col = mix(col, col * vec3(1.25, 1.0, 0.65), autumn * smoothstep(40.0, 65.0, absLat) * 0.45);
  col = mix(col, forest, forestAmt);
  col = mix(col, cTundra, smoothstep(62.0, 70.0, absLat) * (1.0 - forestAmt * 0.5));
  float rock = smoothstep(0.30, 0.52, elev + (det - 0.5) * 0.12);
  col = mix(col, cRock * (0.8 + 0.4 * det), rock);
  col *= 0.85 + 0.3 * n1;

  // --- snow: advances equatorward in each hemisphere's winter ---
  float snowLat = mix(78.5, 40.0, winter * uSnowCoverage);
  float snowMetric = absLat + elev * 40.0 + (det - 0.5) * 8.0;
  float snow = smoothstep(snowLat - 2.5, snowLat + 2.5, snowMetric);
  snow = max(snow, smoothstep(0.62, 0.76, elev + (det - 0.5) * 0.08));
  snow = max(snow, 1.0 - smoothstep(-70.0, -66.0, latDeg));
  snow *= land;
  col = mix(col, vec3(0.85, 0.89, 0.95), snow);

  // --- ocean: turquoise shallows → cerulean → deep cobalt, seasonal sea ice ---
  vec3 ocean = mix(vec3(0.04, 0.42, 0.46), vec3(0.012, 0.13, 0.33), smoothstep(0.0, 0.12, depth));
  ocean = mix(ocean, vec3(0.004, 0.03, 0.11), smoothstep(0.12, 0.7, depth));
  float iceLat = mix(82.0, 64.0, winter * uSnowCoverage);
  float seaIce = smoothstep(iceLat - 2.0, iceLat + 2.0, absLat + (det - 0.5) * 6.0) * (1.0 - land);
  ocean = mix(ocean, vec3(0.62, 0.72, 0.80), seaIce * 0.9);

  // animated wave normal, faded with distance to avoid shimmer
  float camDist = length(cameraPosition - vWorldPos);
  float waveFade = 1.0 - smoothstep(0.6, 3.5, camDist);
  vec3 wp = P * 140.0;
  float t = uTime * 0.25;
  vec3 wn = vec3(gNoise3(wp + vec3(t, 0.0, t * 0.7)), gNoise3(wp * 1.37 + vec3(-t * 0.8, t * 0.5, 4.1)), gNoise3(wp * 0.71 + vec3(2.3, -t * 0.6, t))) - 0.5;
  vec3 No = normalize(N + (wn - N * dot(wn, N)) * (0.04 + 0.12 * waveFade));

  // --- lighting ---
  vec3 albedo = mix(ocean, col, land);
  vec3 Ns = normalize(mix(No, Nl, land));
  float ndl = dot(N, L);
  float dayGeo = smoothstep(-0.10, 0.18, ndl);
  float diff = max(dot(Ns, L), 0.0) * smoothstep(-0.05, 0.1, ndl);
  float twi = exp(-pow((ndl - 0.02) / 0.12, 2.0));
  vec3 sunCol = vec3(1.0, 0.96, 0.90) * 3.0 * mix(vec3(1.0), vec3(1.35, 0.62, 0.30), twi);
  vec3 lit = albedo * (sunCol * diff + vec3(0.020, 0.028, 0.045));
  vec3 H = normalize(L + V);
  float nh = max(dot(Ns, H), 0.0);
  float spec = pow(nh, 220.0) * 3.5 + pow(nh, 24.0) * 0.08;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 5.0);
  float water = (1.0 - land) * (1.0 - seaIce);
  lit += water * (sunCol * spec * dayGeo + vec3(0.25, 0.45, 0.9) * fres * 0.35 * dayGeo);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  lit += vec3(0.10, 0.24, 0.60) * rim * dayGeo * 0.8 + vec3(0.6, 0.25, 0.08) * rim * twi * 0.6;

  // --- night side: city lights + moonlit snow ---
  float night = 1.0 - smoothstep(-0.18, 0.04, ndl);
  float twinkle = 0.85 + 0.3 * gNoise3(P * 160.0 + vec3(uTime * 0.6));
  lit += vec3(1.0, 0.58, 0.20) * pow(m.b, 1.6) * 2.4 * uCityGlow * night * twinkle * land * (1.0 - snow * 0.3);
  lit += albedo * vec3(0.010, 0.014, 0.024) * night;

  // --- aurora borealis (Arctic oval ~65-78N, night side) ---
  float ao = smoothstep(60.0, 66.0, latDeg) * (1.0 - smoothstep(74.0, 80.0, latDeg));
  float c1 = gNoise3(vec3(P.x * 7.0 + uTime * 0.15, P.z * 7.0, uTime * 0.3));
  float c2 = gNoise3(vec3(P.x * 19.0, P.z * 19.0 - uTime * 0.2, uTime * 0.5));
  float band = smoothstep(0.45, 0.85, c1 * 0.7 + c2 * 0.45);
  vec3 aurCol = mix(vec3(0.05, 1.0, 0.42), vec3(0.08, 0.65, 0.95), c2);
  lit += aurCol * ao * band * uAuroraStrength * night * 0.9;

  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function S_(e={}){let t=e.textureWidth??512,n=e.textureHeight??256;return new Va({name:`AstroGlobeEarth`,uniforms:{uWorldMap:{value:e.worldMap??null},uTexel:{value:new W(1/t,1/n)},uSunDir:{value:new G(1,0,0)},uTime:{value:0},uYearProgress:{value:.5},uSnowCoverage:{value:.85},uAutumnWarmth:{value:0},uSpringTint:{value:0},uCityGlow:{value:1},uAuroraStrength:{value:.5},uBumpStrength:{value:e.bumpStrength??7}},vertexShader:b_,fragmentShader:x_})}var C_=`
varying vec2 vUv;
varying vec3 vObjPos;
varying vec3 vWorldNormal;
void main() {
  vUv = uv;
  vObjPos = position;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,w_=`
uniform sampler2D uWorldMap;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCoverage;
uniform float uOpacity;
varying vec2 vUv;
varying vec3 vObjPos;
varying vec3 vWorldNormal;
${y_}
void main() {
  vec3 P = normalize(vObjPos);
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  float latDeg = degrees(asin(clamp(P.y, -1.0, 1.0)));
  float absLat = abs(latDeg);
  float t = uTime * 0.012;
  vec3 warp = vec3(gNoise3(P * 2.1 + vec3(t, 0.0, 0.0)), gNoise3(P * 2.1 + vec3(5.2, t, 1.3)), gNoise3(P * 2.1 + vec3(9.1, 2.7, t))) - 0.5;
  vec3 q = P * 3.2 + warp * 1.6;
  float n = gFbm3(q + vec3(0.0, 0.0, t * 2.0), 5);
  float seed = texture2D(uWorldMap, vUv).a;
  float bands = 0.22 * exp(-pow(latDeg / 8.0, 2.0)) + 0.26 * exp(-pow((absLat - 55.0) / 12.0, 2.0)) - 0.14 * exp(-pow((absLat - 24.0) / 8.0, 2.0));
  float d = n * 0.8 + seed * 0.3 + bands + (uCoverage - 0.5) * 0.4;
  float cloud = smoothstep(0.58, 0.86, d);
  float ndl = dot(N, L);
  float day = smoothstep(-0.15, 0.25, ndl);
  float twi = exp(-pow((ndl - 0.03) / 0.14, 2.0));
  vec3 col = mix(vec3(0.012, 0.016, 0.03), vec3(2.2) * (0.55 + 0.45 * max(ndl, 0.0)), day);
  col = mix(col, vec3(2.0, 0.95, 0.45), twi * 0.6);
  float alpha = cloud * uOpacity * mix(0.25, 0.95, day);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function T_(e){return new Va({name:`AstroGlobeClouds`,uniforms:{uWorldMap:{value:e},uSunDir:{value:new G(1,0,0)},uTime:{value:0},uCoverage:{value:.5},uOpacity:{value:.9}},vertexShader:C_,fragmentShader:w_,transparent:!0,depthWrite:!1})}var E_=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,D_=`
uniform vec3 uSunDir;
uniform vec3 uCenter;
uniform float uPlanetRadius;
uniform float uAtmoRadius;
uniform float uIntensity;
varying vec3 vWorldPos;
void main() {
  vec3 ro = cameraPosition - uCenter;
  vec3 rd = normalize(vWorldPos - cameraPosition);
  float tca = max(-dot(ro, rd), 0.0);
  vec3 cp = ro + rd * tca;
  float b = length(cp);
  float g = clamp((uAtmoRadius - b) / (uAtmoRadius - uPlanetRadius), 0.0, 1.0);
  g = pow(g, 1.7);
  vec3 L = normalize(uSunDir);
  float s = dot(cp / max(b, 1e-4), L);
  float lit = smoothstep(-0.25, 0.45, s);
  float sunset = exp(-pow(s / 0.22, 2.0));
  vec3 col = vec3(0.22, 0.5, 1.0) * lit * 1.6 + vec3(1.0, 0.42, 0.10) * sunset * 1.3;
  float mie = pow(max(dot(rd, L), 0.0), 8.0) * 0.6;
  col += vec3(1.0, 0.7, 0.4) * mie * lit;
  gl_FragColor = vec4(col * g * uIntensity, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function O_(e=1,t=1.055){return new Va({name:`AstroGlobeAtmosphere`,uniforms:{uSunDir:{value:new G(1,0,0)},uCenter:{value:new G},uPlanetRadius:{value:e},uAtmoRadius:{value:t},uIntensity:{value:1}},vertexShader:E_,fragmentShader:D_,side:1,blending:2,transparent:!0,depthWrite:!1})}var k_=`
varying vec3 vObjPos;
void main() {
  vObjPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,A_=`
uniform vec3 uSunDirLocal;
varying vec3 vObjPos;
${y_}
float moonHeight(vec3 p) {
  float c = gNoise3(p * 7.0);
  float crater = smoothstep(0.62, 0.78, c) - smoothstep(0.78, 0.86, c) * 1.4;
  return gFbm3(p * 9.0, 3) * 0.6 + crater * 0.25;
}
void main() {
  vec3 P = normalize(vObjPos);
  float mare = smoothstep(0.50, 0.60, gFbm3(P * 1.6 + vec3(3.1, 1.7, 0.4), 4));
  float eps = 0.012;
  float h0 = moonHeight(P);
  vec3 grad = vec3(moonHeight(P + vec3(eps, 0.0, 0.0)) - h0, moonHeight(P + vec3(0.0, eps, 0.0)) - h0, moonHeight(P + vec3(0.0, 0.0, eps)) - h0) / eps;
  grad -= P * dot(grad, P);
  vec3 Np = normalize(P - grad * 0.06);
  vec3 L = normalize(uSunDirLocal);
  vec3 albedo = mix(vec3(0.36, 0.35, 0.33), vec3(0.09, 0.09, 0.10), mare) * (0.8 + 0.4 * h0);
  float diff = max(dot(Np, L), 0.0) * smoothstep(-0.03, 0.12, dot(P, L));
  vec3 col = albedo * (diff * 2.6 + 0.012);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function j_(){return new Va({name:`AstroGlobeMoon`,uniforms:{uSunDirLocal:{value:new G(1,0,0)}},vertexShader:k_,fragmentShader:A_})}var M_=`
attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;
uniform float uTime;
uniform float uPixelRatio;
varying vec3 vColor;
void main() {
  float tri = abs(fract(uTime * 0.35 + aPhase) * 2.0 - 1.0);
  vColor = aColor * (0.7 + 0.3 * tri);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPixelRatio;
}
`,N_=`
varying vec3 vColor;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  if (d > 1.0) discard;
  gl_FragColor = vec4(vColor * exp(-d * 4.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function P_(e=1){return new Va({name:`AstroGlobeStars`,uniforms:{uTime:{value:0},uPixelRatio:{value:e}},vertexShader:M_,fragmentShader:N_,transparent:!0,blending:2,depthWrite:!1})}var F_=1.016,I_=1.055,L_=4.2,R_=.22,z_=new G(0,1,0),B_=new G(0,0,1);function V_(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function H_(){return new ka([[0,0],[.0045,0],[.0045,.05],[.011,.054],[.0155,.063],[.016,.072],[.0125,.082],[.006,.0875],[0,.089]].map(([e,t])=>new W(e,t)),10)}var U_=class{scene;camera;group;earth;clouds;atmosphere;stars;moon;pinMesh;homeHalo;worldMap;pins;lat;lon;distance;targetDistance;minDistance;maxDistance;zoomToSurfaceThreshold;onZoomToSurface;zoomInputEnabled=!0;onSelectPin;velLat=0;velLon=0;focusTarget=null;zoomFired=!1;sunLon;sunDecl;dayLengthSec;moonPeriodSec;moonAngle=.9;time=0;season;sunDir=new G(1,0,0);raycaster=new qo;homePin;pinScale=-1;disposed=!1;dom=null;pointers=new Map;pinchDist=0;downAt=0;downPos={x:0,y:0};moved=0;constructor(e={}){this.pins=e.pins??Hg,this.homePin=this.pins.find(e=>e.isHome)??this.pins.find(e=>e.id===`nordfjord`),this.lat=e.initialLat??this.homePin?.lat??62.5,this.lon=e.initialLon??this.homePin?.lon??7.1,this.minDistance=e.minDistance??1.1,this.maxDistance=e.maxDistance??8,this.distance=Et.clamp(e.initialDistance??3.2,this.minDistance,this.maxDistance),this.targetDistance=this.distance,this.zoomToSurfaceThreshold=e.zoomToSurfaceThreshold??1.2,this.onZoomToSurface=e.onZoomToSurface,this.onSelectPin=e.onSelectPin,this.dayLengthSec=e.dayLengthSec??180,this.moonPeriodSec=e.moonPeriodSec??120,this.sunLon=e.initialSunLon??this.lon+35,this.sunDecl=0,this.scene=new Fn,this.scene.name=`AstroGlobeScene`,this.scene.background=new K(0,.002,.008),this.camera=new Eo(40,1,.01,400),this.group=new En,this.group.name=`AstroGlobe`,this.scene.add(this.group);let t=e.textureWidth??512,n=e.textureHeight??256;this.worldMap=v_({width:t,height:n}),this.earth=new vi(new Ma(1,128,64),S_({worldMap:this.worldMap.texture,textureWidth:t,textureHeight:n})),this.earth.name=`GlobeEarth`,this.earth.renderOrder=0,this.clouds=new vi(new Ma(F_,96,48),T_(this.worldMap.texture)),this.clouds.name=`GlobeClouds`,this.clouds.renderOrder=2,this.atmosphere=new vi(new Ma(I_,64,32),O_(1,I_)),this.atmosphere.name=`GlobeAtmosphere`,this.atmosphere.renderOrder=3,this.stars=this.createStars(e.starCount??2600,e.pixelRatio??1),this.moon=new vi(new Ma(R_,48,24),j_()),this.moon.name=`GlobeMoon`;let r=new oi({name:`AstroGlobePins`,color:0xffffff});this.pinMesh=new Ai(H_(),r,Math.max(1,this.pins.length)),this.pinMesh.name=`GlobePins`,this.pinMesh.count=this.pins.length,this.pinMesh.visible=this.pins.length>0,this.pinMesh.renderOrder=1;let i=new K;if(this.pins.forEach((e,t)=>{e.isHome?i.setRGB(1,.62,.12):e.unlocked?i.setRGB(.55,.95,1):i.setRGB(.42,.44,.5),this.pinMesh.setColorAt(t,i)}),this.homeHalo=new vi(new ja(.018,.026,48),new oi({name:`AstroGlobeHomeHalo`,color:new K(1,.65,.15),transparent:!0,opacity:.8,blending:2,depthWrite:!1,side:2})),this.homeHalo.name=`GlobeHomeHalo`,this.homeHalo.renderOrder=1,this.homeHalo.visible=this.homePin!==void 0,this.homePin){let e=Gg(this.homePin.lat,this.homePin.lon,1);this.homeHalo.position.copy(e).multiplyScalar(1.002),this.homeHalo.quaternion.setFromUnitVectors(B_,e)}this.group.add(this.earth,this.pinMesh,this.homeHalo,this.clouds,this.atmosphere,this.moon),this.scene.add(this.stars),this.season=Xg(.5),this.setSeasonState(this.season),this.updatePinMatrices(!0),this.update(0)}createStars(e,t){let n=V_(0xa57120),r=new Float32Array(e*3),i=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e*3),s=new G;for(let t=0;t<e;t++){let e=n()*2-1,c=n()*Math.PI*2,l=Math.sqrt(1-e*e);s.set(l*Math.cos(c),e,l*Math.sin(c)).multiplyScalar(120),r.set([s.x,s.y,s.z],t*3);let u=n()**3.2;i[t]=1.2+u*3.4,a[t]=n();let d=n(),f=.25+u*2.2;o.set(d<.2?[f*.75,f*.85,f*1.2]:d>.85?[f*1.2,f*.95,f*.7]:[f,f,f],t*3)}let c=new Or;c.setAttribute(`position`,new mr(r,3)),c.setAttribute(`aSize`,new mr(i,1)),c.setAttribute(`aPhase`,new mr(a,1)),c.setAttribute(`aColor`,new mr(o,3)),c.boundingSphere=new br(new G,121);let l=new va(c,P_(t));return l.name=`GlobeStars`,l.frustumCulled=!1,l.renderOrder=-1,l}setSeasonState(e){this.season={...e};let t=this.earth.material.uniforms,n=(e.yearProgress%1+1)%1;t.uYearProgress.value=n,t.uSnowCoverage.value=Et.clamp(e.snowCoverage,0,1),t.uAutumnWarmth.value=Et.clamp(e.autumnWarmth,0,1),t.uSpringTint.value=Et.clamp(e.springTint,0,1),t.uCityGlow.value=Math.max(0,e.cityGlow??1);let r=.5+.5*Math.cos(2*Math.PI*n);t.uAuroraStrength.value=.25+.75*Math.max(r,t.uAutumnWarmth.value),this.sunDecl=e.sunTiltRad??Jg(n),this.updateSun()}getSeasonState(){return{...this.season}}setSunLongitude(e){this.sunLon=Kg(e),this.updateSun()}getSunDirection(e=new G){return e.copy(this.sunDir)}updateSun(){Gg(this.sunDecl*180/Math.PI,this.sunLon,1,this.sunDir).normalize(),this.earth.material.uniforms.uSunDir.value.copy(this.sunDir),this.clouds.material.uniforms.uSunDir.value.copy(this.sunDir),this.atmosphere.material.uniforms.uSunDir.value.copy(this.sunDir)}focusLatLon(e,t,n=!1){let r=Et.clamp(e,-85,85);n?(this.lat=r,this.lon=Kg(t),this.focusTarget=null,this.velLat=this.velLon=0,this.applyCamera()):this.focusTarget={lat:r,lon:Kg(t)}}setDistance(e,t=!1){this.targetDistance=Et.clamp(e,this.minDistance,this.maxDistance),t&&(this.distance=this.targetDistance,this.applyCamera())}setView(e,t,n){this.lat=Et.clamp(e,-85,85),this.lon=Kg(t),this.focusTarget=null,this.velLat=this.velLon=0,this.targetDistance=this.distance=Et.clamp(n,this.minDistance,this.maxDistance),this.applyCamera()}get controlsAttached(){return this.dom!==null}zoomBy(e){this.setDistance(this.targetDistance*e)}applyCamera(){Gg(this.lat,this.lon,this.distance,this.camera.position),this.camera.up.copy(z_),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0)}resize(e,t){this.camera.aspect=Math.max(.001,e/Math.max(1,t)),this.camera.updateProjectionMatrix()}update(e){if(this.disposed)return;let t=Math.min(Math.max(e,0),.1);if(this.time+=t,this.focusTarget){let e=1-Math.exp(-t*3.2),n=qg(this.lon,this.focusTarget.lon),r=this.focusTarget.lat-this.lat;this.lon=Kg(this.lon+n*e),this.lat+=r*e,Math.abs(n)<.02&&Math.abs(r)<.02&&(this.lat=this.focusTarget.lat,this.lon=this.focusTarget.lon,this.focusTarget=null)}else if(this.pointers.size===0){this.lon=Kg(this.lon+this.velLon*t),this.lat=Et.clamp(this.lat+this.velLat*t,-85,85);let e=Math.exp(-t*3.5);this.velLon*=e,this.velLat*=e}this.distance+=(this.targetDistance-this.distance)*(1-Math.exp(-t*8)),Math.abs(this.targetDistance-this.distance)<1e-4&&(this.distance=this.targetDistance),this.applyCamera(),this.dayLengthSec>0&&(this.sunLon=Kg(this.sunLon-360/this.dayLengthSec*t),this.updateSun()),this.earth.material.uniforms.uTime.value=this.time,this.clouds.material.uniforms.uTime.value=this.time,this.stars.material.uniforms.uTime.value=this.time,this.clouds.rotation.y=this.time*.006,this.moonAngle+=this.moonPeriodSec>0?Math.PI*2/this.moonPeriodSec*t:0;let n=this.moonAngle;this.moon.position.set(Math.cos(n)*L_,Math.sin(n)*L_*.09,-Math.sin(n)*L_),this.moon.rotation.y=n+Math.PI,this.moon.updateMatrixWorld(!0);let r=new Dt().copy(this.moon.quaternion).invert();if(this.moon.material.uniforms.uSunDirLocal.value.copy(this.sunDir).applyQuaternion(r),this.updatePinMatrices(!1),this.homePin){let e=this.time*.8%1,t=this.pinScale*(1+e*1.6);this.homeHalo.scale.setScalar(t),this.homeHalo.material.opacity=.85*(1-e)*(1-e)}this.checkZoomToSurface()}updatePinMatrices(e){let t=Et.clamp((this.distance-.95)/2.25,.18,1.4);if(!e&&Math.abs(t-this.pinScale)<.004)return;this.pinScale=t;let n=new Zt,r=new Dt,i=new G,a=new G(t,t,t);this.pins.forEach((e,t)=>{Gg(e.lat,e.lon,1,i),r.setFromUnitVectors(z_,i),n.compose(i.clone().multiplyScalar(1),r,a),this.pinMesh.setMatrixAt(t,n)}),this.pinMesh.instanceMatrix.needsUpdate=!0,this.pinMesh.computeBoundingSphere()}closestUnlockedPin(){let e=Gg(this.lat,this.lon,1),t,n=-2,r=new G;for(let i of this.pins){if(!i.unlocked&&!i.isHome)continue;let a=Gg(i.lat,i.lon,1,r).dot(e);a>n&&(n=a,t=i)}return t}checkZoomToSurface(){let e=this.zoomToSurfaceThreshold;if(!this.zoomFired&&this.targetDistance<=e&&this.distance<=e+.01){this.zoomFired=!0;let e=this.closestUnlockedPin();this.onZoomToSurface?.(e?.id??this.homePin?.id??`nordfjord`)}else this.zoomFired&&this.distance>e*1.12&&(this.zoomFired=!1)}pickPin(e,t){this.camera.updateMatrixWorld(!0),this.pinMesh.updateMatrixWorld(!0),this.raycaster.setFromCamera(new W(e,t),this.camera);let n=this.raycaster.ray,r=n.intersectSphere(new br(new G,1),new G),i=r?r.distanceTo(n.origin):1/0,a=this.raycaster.intersectObject(this.pinMesh,!1);for(let e of a){if(e.instanceId===void 0||e.distance>i+.02)continue;let t=this.pins[e.instanceId];if(t)return t}let o=this.camera.position.clone().normalize(),s=this.camera.aspect,c=null,l=.075,u=new G;for(let n of this.pins){if(Gg(n.lat,n.lon,1,u),u.dot(o)<.2)continue;u.multiplyScalar(1+.06*this.pinScale).project(this.camera);let r=Math.hypot((u.x-e)*s,u.y-t);r<l&&(l=r,c=n)}return c}selectAt(e,t){let n=this.pickPin(e,t);return n?(this.onSelectPin?.(n),n.unlocked&&(this.focusLatLon(n.lat,n.lon),this.onZoomToSurface?.(n.id)),n):null}attachControls(e){this.detachControls(),this.dom=e,e.style.touchAction=`none`,e.addEventListener(`pointerdown`,this.onPointerDown),e.addEventListener(`pointermove`,this.onPointerMove),e.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`pointercancel`,this.onPointerUp),e.addEventListener(`pointerleave`,this.onPointerUp),e.addEventListener(`wheel`,this.onWheel,{passive:!1})}detachControls(){let e=this.dom;e&&(e.removeEventListener(`pointerdown`,this.onPointerDown),e.removeEventListener(`pointermove`,this.onPointerMove),e.removeEventListener(`pointerup`,this.onPointerUp),e.removeEventListener(`pointercancel`,this.onPointerUp),e.removeEventListener(`pointerleave`,this.onPointerUp),e.removeEventListener(`wheel`,this.onWheel),this.dom=null,this.pointers.clear())}degPerPixel(){let e=this.dom?.clientHeight||800,t=this.camera.fov*Math.PI/180;return(this.distance-.92)*t/e*(180/Math.PI)*1.1}onPointerDown=e=>{this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{this.dom?.setPointerCapture?.(e.pointerId)}catch{}this.focusTarget=null,this.velLat=this.velLon=0,this.pointers.size===1&&(this.downAt=performance.now(),this.downPos={x:e.clientX,y:e.clientY},this.moved=0),this.pointers.size===2&&(this.pinchDist=this.currentPinchDist())};onPointerMove=e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size>=2){let e=this.currentPinchDist();if(this.zoomInputEnabled&&this.pinchDist>0&&e>0){let t=this.pinchDist/e;this.targetDistance=Et.clamp(1+(this.targetDistance-1)*t,this.minDistance,this.maxDistance)}this.pinchDist=e,this.moved+=100;return}this.moved+=Math.abs(n)+Math.abs(r);let i=this.degPerPixel();this.lon=Kg(this.lon-n*i),this.lat=Et.clamp(this.lat+r*i,-85,85),this.velLon=-n*i*60,this.velLat=r*i*60};onPointerUp=e=>{if(this.pointers.has(e.pointerId)){if(this.pointers.delete(e.pointerId),this.pointers.size===1)this.pinchDist=0;else if(this.pointers.size===0&&e.type===`pointerup`&&this.moved<8&&performance.now()-this.downAt<400&&this.dom){let e=this.dom.getBoundingClientRect(),t=(this.downPos.x-e.left)/Math.max(1,e.width)*2-1,n=-((this.downPos.y-e.top)/Math.max(1,e.height)*2-1);this.selectAt(t,n)}}};onWheel=e=>{if(e.preventDefault(),!this.zoomInputEnabled)return;let t=e.deltaMode===1?e.deltaY*16:e.deltaY,n=Math.exp(Et.clamp(t,-200,200)*.0015);this.targetDistance=Et.clamp(1+(this.targetDistance-1)*n,this.minDistance,this.maxDistance)};currentPinchDist(){let e=[...this.pointers.values()],t=e[0],n=e[1];return t&&n?Math.hypot(t.x-n.x,t.y-n.y):0}render(e){e.render(this.scene,this.camera)}getDrawCallCount(){let e=0;return this.scene.traverseVisible(t=>{t instanceof Ai?t.count>0&&e++:(t instanceof vi||t instanceof va||t instanceof da||t instanceof $r)&&e++}),e}get isDisposed(){return this.disposed}dispose(){this.disposed||(this.disposed=!0,this.detachControls(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n?.dispose()}),this.pinMesh.dispose(),this.worldMap.dispose(),this.scene.clear())}},W_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,G_=`
uniform sampler2D tSurface;
uniform sampler2D tGlobe;
uniform float uBlend;
uniform float uVeil;
uniform float uZoom;
uniform float uTime;
uniform float uAspect;
uniform vec3 uTint;
varying vec2 vUv;

float veilHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float veilNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = veilHash(i);
  float b = veilHash(i + vec2(1.0, 0.0));
  float c = veilHash(i + vec2(0.0, 1.0));
  float d = veilHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float veilFbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    sum += amp * veilNoise(p);
    p = rot * p;
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec3 surf = texture2D(tSurface, vUv).rgb;
  vec3 glob = texture2D(tGlobe, vUv).rgb;
  vec3 col = mix(surf, glob, clamp(uBlend, 0.0, 1.0));

  float veil = clamp(uVeil, 0.0, 1.0);
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float r = length(p);

  // Atmospheric scatter: soft sky-blue haze with a warm sunlit glow towards the sun side.
  vec2 sunDir = normalize(vec2(0.55, 0.8));
  float sunSide = clamp(dot(normalize(p + vec2(1e-4)), sunDir) * 0.5 + 0.5, 0.0, 1.0);
  vec3 sky = mix(vec3(0.42, 0.62, 0.98), vec3(1.0, 0.82, 0.55) * uTint, sunSide * sunSide * 0.55);
  float haze = veil * (0.18 + 0.2 * r);
  col = mix(col, sky * 1.1, clamp(haze, 0.0, 0.6));

  // Three cumulus layers that expand radially through the lens as zoomT changes.
  float phase = uZoom * 7.0;
  vec3 cloud = vec3(0.0);
  float cover = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float lp = phase + fi / 3.0;
    float s = fract(lp);
    float life = smoothstep(0.0, 0.22, s) * smoothstep(1.0, 0.72, s);
    float scale = mix(3.4, 0.42, s);
    vec2 q = p * scale + vec2(fi * 17.3 + floor(lp) * 5.17, fi * 9.71 - floor(lp) * 3.3) + vec2(uTime * 0.018, uTime * 0.007);
    float d = veilFbm(q * 2.1);
    float thr = mix(0.84, 0.5, veil);
    float dens = smoothstep(thr, thr + 0.26, d) * life;
    float dl = veilFbm(q * 2.1 + sunDir * 0.14);
    float lit = clamp(0.6 + (d - dl) * 4.0, 0.2, 1.2);
    vec3 c = uTint * (0.85 + 0.5 * lit);
    c = mix(c * vec3(0.6, 0.68, 0.84), c, smoothstep(0.2, 0.9, lit));
    c += vec3(1.0, 0.8, 0.5) * uTint * pow(clamp(lit - 0.85, 0.0, 1.0), 1.4) * 0.8;
    float a = dens * (1.0 - cover);
    cloud += c * a;
    cover += a;
  }
  // The veil never goes fully opaque, and vanishes exactly at the zone edges.
  float k = veil * 0.82;
  col = col * (1.0 - cover * k) + cloud * 1.35 * k;
  // Gentle bright core where the clouds part ("flying through").
  col += sky * 0.08 * veil * (1.0 - smoothstep(0.0, 0.7, r));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,K_=[1,.99,.96],q_=[.78,.89,1.1],J_=[1.08,.86,.64],Y_=[.94,1,.9],X_=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0));function Z_(e){let t=X_(e.snowCoverage),n=X_(e.autumnWarmth),r=X_(e.springTint),i=t+n+r,a=i>1?1/i:1,o=t*a,s=n*a,c=r*a,l=Math.max(0,1-o-s-c),u=[0,0,0];for(let e=0;e<3;e++)u[e]=K_[e]*l+q_[e]*o+J_[e]*s+Y_[e]*c;return u}function Q_(){return new Va({name:`AstroCloudVeil`,uniforms:{tSurface:{value:null},tGlobe:{value:null},uBlend:{value:0},uVeil:{value:0},uZoom:{value:0},uTime:{value:0},uAspect:{value:1},uTint:{value:new K(1,1,1)}},vertexShader:W_,fragmentShader:G_,depthTest:!1,depthWrite:!1,toneMapped:!0})}var $_=.45,e1=.68,t1=.48,n1=.62,r1=.22,i1=.86,a1=32*Math.PI/180,o1=68*Math.PI/180,s1=82*Math.PI/180,c1=3.1,l1=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0));function u1(e,t,n){if(e===t)return n<e?0:1;let r=l1((n-e)/(t-e));return r*r*(3-2*r)}function d1(e){let t=l1(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2}function f1(e){return e<=.45?`surface`:e>=.68?`orbit`:`transition`}function p1(e){return l1((e-$_)/.23000000000000004)}function m1(e){return u1($_,e1,e)}function h1(e){if(e<=.45||e>=.68)return 0;let t=Math.sin(Math.PI*p1(e));return t*t}function g1(e){return e>=.56?`globe`:`surface`}var _1=e=>e<t1,v1=e=>e>n1;function y1(e){if(e<=.45){let t=l1(e/$_),n=t*t*(3-2*t)*.65+t*.35;return a1+(o1-a1)*n}let t=p1(e),n=1-(1-t)*(1-t);return o1+(s1-o1)*n}function b1(e,t,n){let r=Math.max(.001,t),i=Math.max(r,n);if(e<=.45)return r*(i/r)**+l1(e/$_);let a=p1(e);return i*(1+1.2*a*a*(3-2*a))}function x1(e,t=c1){let n=.07000000000000006,r=.48,i=Math.max(r,t-1);if(e<=.45)return 1.07;if(e<.68)return 1+n*(r/n)**p1(e);let a=l1((e-e1)/.31999999999999995),o=1-(1-a)*(1-a);return 1+r*(i/r)**o}function S1(e,t=0){let n=t===1?e*16:t===2?e*400:e;return Math.max(-200,Math.min(200,Number.isFinite(n)?n:0))*33e-5}function C1(e,t){return!(e>0)||!(t>0)?0:Math.log(e/t)*.42}var w1=class{zoomT;target;flight=null;idle=0;hold=!1;damping;settleDelay;flightSeconds;constructor(e={}){this.zoomT=this.target=l1(e.initialT??.86),this.damping=e.damping??9,this.settleDelay=e.settleDelay??.5,this.flightSeconds=e.flightSeconds??1.35}get zone(){return f1(this.zoomT)}get isFlying(){return this.flight!==null}get destination(){return this.flight?this.flight.to:this.target}zoomBy(e){Number.isFinite(e)&&e!==0&&(this.flight&&=(this.target=this.zoomT,null),this.target=l1(this.target+e),this.idle=0,this.hold=!1)}flyTo(e,t=this.flightSeconds){let n=l1(e);this.flight={from:this.zoomT,to:n,elapsed:0,duration:Math.max(.01,t)},this.target=n,this.idle=0,this.hold=!1}flyToSurface(){this.flyTo(r1)}flyToGlobe(){this.flyTo(i1)}setZoomT(e){this.zoomT=this.target=l1(e),this.flight=null,this.hold=!0,this.idle=0}update(e){let t=Math.min(Math.max(Number.isFinite(e)?e:0,0),.1),n=this.flight;if(n){n.elapsed+=t;let e=Math.min(1,n.elapsed/n.duration);this.zoomT=n.from+(n.to-n.from)*d1(e),e>=1&&(this.zoomT=this.target=n.to,this.flight=null)}else this.zoomT+=(this.target-this.zoomT)*(1-Math.exp(-t*this.damping)),Math.abs(this.target-this.zoomT)<1e-4&&(this.zoomT=this.target),this.idle+=t,!this.hold&&this.idle>=this.settleDelay&&f1(this.target)===`transition`&&this.flyTo(this.target<.5650000000000001?.4:.74,.9);return this.zoomT}},T1=class{onZoom;el=null;pointers=new Map;pinchDist=0;constructor(e){this.onZoom=e}attach(e){this.detach(),this.el=e,e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`pointermove`,this.onMove),e.addEventListener(`pointerup`,this.onUp),e.addEventListener(`pointercancel`,this.onUp)}detach(){let e=this.el;e&&(e.removeEventListener(`wheel`,this.onWheel),e.removeEventListener(`pointerdown`,this.onDown),e.removeEventListener(`pointermove`,this.onMove),e.removeEventListener(`pointerup`,this.onUp),e.removeEventListener(`pointercancel`,this.onUp),this.el=null,this.pointers.clear())}get pointerCount(){return this.pointers.size}dist(){let[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}onWheel=e=>{e.preventDefault(),this.onZoom(S1(e.deltaY,e.deltaMode))};onDown=e=>{this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===2&&(this.pinchDist=this.dist())};onMove=e=>{let t=this.pointers.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY,this.pointers.size===2)){let e=this.dist(),t=C1(this.pinchDist,e);t&&this.onZoom(t),this.pinchDist=e}};onUp=e=>{this.pointers.delete(e.pointerId),this.pinchDist=this.pointers.size===2?this.dist():0}},E1=class{material;scene=new Fn;camera=new Do(-1,1,1,-1,0,1);quad;rtSurface=null;rtGlobe=null;w=0;h=0;idle=0;samples;scale;releaseAfter;size=new W;constructor(e={}){this.samples=Math.max(0,Math.floor(e.samples??0)),this.scale=Math.min(1,Math.max(.25,e.resolutionScale??1)),this.releaseAfter=e.releaseAfterSeconds??3,this.material=Q_(),this.quad=new vi(new Aa(2,2),this.material),this.quad.frustumCulled=!1,this.quad.name=`AstroZoomCompositeQuad`,this.scene.add(this.quad)}get allocated(){return this.rtSurface!==null}get targetSize(){return{width:this.w,height:this.h}}makeTarget(e,t,n){let r=new Jt(e,t,{type:g,format:w,depthBuffer:!0,stencilBuffer:!1,samples:this.samples,minFilter:o,magFilter:o,generateMipmaps:!1});return r.texture.name=n,r}setSize(e,t){let n=Math.max(1,Math.round(e*this.scale)),r=Math.max(1,Math.round(t*this.scale));this.rtSurface&&n===this.w&&r===this.h||(this.releaseTargets(),this.w=n,this.h=r,this.rtSurface=this.makeTarget(n,r,`AstroZoomSurfaceRT`),this.rtGlobe=this.makeTarget(n,r,`AstroZoomGlobeRT`),this.material.uniforms.tSurface.value=this.rtSurface.texture,this.material.uniforms.tGlobe.value=this.rtGlobe.texture)}render(e,t,n,r){e.getDrawingBufferSize(this.size),this.setSize(this.size.x,this.size.y);let i=e.getRenderTarget();try{e.setRenderTarget(this.rtSurface),t(),e.setRenderTarget(this.rtGlobe),n()}finally{e.setRenderTarget(i)}let a=this.material.uniforms;a.uBlend.value=l1(r.blend),a.uVeil.value=l1(r.veil),a.uZoom.value=r.zoomT,a.uTime.value=r.time,a.uAspect.value=this.size.x/Math.max(1,this.size.y),r.tint&&a.uTint.value.setRGB(r.tint[0],r.tint[1],r.tint[2]),e.render(this.scene,this.camera),this.idle=0}tick(e){this.rtSurface&&(this.idle+=Math.max(0,e),this.idle>=this.releaseAfter&&this.releaseTargets())}releaseTargets(){this.rtSurface?.dispose(),this.rtGlobe?.dispose(),this.rtSurface=this.rtGlobe=null,this.material.uniforms.tSurface.value=null,this.material.uniforms.tGlobe.value=null,this.w=this.h=0}dispose(){this.releaseTargets(),this.quad.geometry.dispose(),this.material.dispose(),this.scene.clear()}},D1=.05,O1={slit:{width:.3,height:.4,spacing:1.7},small:{width:.42,height:.55,spacing:1.35},standard:{width:.52,height:.78,spacing:1.15},tall:{width:.56,height:1.02,spacing:1.05},panoramic:{width:1.35,height:1,spacing:1.75}},Q=e=>fd(e),k1=wd.buildings,A1=(e,t)=>k1[e]?.albedo??Q(t),j1=k1.window?.emissive??Q(`#ffc477`),M1=k1.window?.emissiveIntensity??2.2,N1={house:{bodyFill:.76,heightScale:1,doorWidth:.62,entrance:`simple`,annexFraction:0,ridgeTurret:!1,forgeChimney:!1,dockDeck:!1},hall:{bodyFill:.9,heightScale:1.22,doorWidth:.95,entrance:`portico`,annexFraction:0,ridgeTurret:!0,forgeChimney:!1,dockDeck:!1},workshop:{bodyFill:.86,heightScale:1.08,doorWidth:1.15,entrance:`loading`,annexFraction:.3,ridgeTurret:!1,forgeChimney:!0,dockDeck:!1},dockhouse:{bodyFill:.84,heightScale:1.05,doorWidth:1.25,entrance:`loading`,annexFraction:0,ridgeTurret:!1,forgeChimney:!1,dockDeck:!0}};function P1(e){return{house:{...N1.house,...e.house},hall:{...N1.hall,...e.hall},workshop:{...N1.workshop,...e.workshop},dockhouse:{...N1.dockhouse,...e.dockhouse}}}function F1(e){return{...e,roofPitchDegrees:e.roof.pitch,eavesOverhang:e.roof.overhang}}var I1={stone:F1({id:`stone`,label:`Steinalder – hytter og langhus`,palette:{walls:[Q(`#c39463`),Q(`#b5875a`),Q(`#cfa271`)],roofs:[A1(`thatch`,`#cda65c`),Q(`#c49b52`),Q(`#d6b26c`)],plinth:Q(`#9c917f`),plinthRim:Q(`#b6a993`),trim:Q(`#8a6040`),timber:A1(`timber`,`#8e5c37`),bargeboard:Q(`#8a6040`),chimney:Q(`#a99c88`),door:Q(`#7a5434`),shutter:Q(`#8a6040`),glass:Q(`#8a6a44`),nightGlow:Q(`#ffb060`),nightGlowIntensity:1.8,propWood:Q(`#9a6a40`),propMetal:Q(`#8f8a82`),propAccent:Q(`#ff9a3c`),propGreen:Q(`#6fa64a`),propStone:Q(`#a39886`),solar:Q(`#4a6a96`)},roof:{style:`gable`,styleByType:{house:`conical`},pitch:48,overhang:.45,thickness:.24,ridgeHeight:.16,hasBargeboards:!0,bargeboardHorns:.32,hasChimney:!1,hasParapet:!1,hasDormers:!1,coneSegments:10},plinth:{rimHeight:.26,rimOutset:.12,minDepth:.45,stairColor:Q(`#ab9d86`),stairSteps:2,stepRise:.2},facade:{storiesByType:{house:1,hall:1,workshop:1,dockhouse:1},storyHeight:1.55,windowStyle:`slit`,windowScale:1,hasTimberFraming:!0,hasBalconies:!1,hasShutters:!1,hasArchLintels:!1,cornerPilasters:!1,windowSills:!1},props:{hasFence:!0,hasCrates:!1,hasBarrels:!1,hasFirepit:!0,hasPlanters:!1,hasSolarPanels:!1,hasWoodpile:!0},ao:{groundStrength:.36,groundHeight:.9,eaveStrength:.28,eaveBand:.6,soffitShade:.74},buildingTypes:P1({hall:{entrance:`porch`,heightScale:1.25},workshop:{annexFraction:.28}})}),medieval:F1({id:`medieval`,label:`Middelalder – bindingsverk og steinhus`,palette:{walls:[A1(`plaster`,`#f0e4cc`),Q(`#ecd4a8`),Q(`#e6d9c2`),Q(`#dcc29c`)],roofs:[A1(`roofTile`,`#bb5538`),Q(`#ad5b3c`),Q(`#6b7682`),Q(`#c46a42`)],plinth:Q(`#a3988a`),plinthRim:A1(`stone`,`#ada394`),trim:Q(`#f3ead9`),timber:Q(`#7f5232`),bargeboard:Q(`#7f5232`),chimney:Q(`#b4664a`),door:Q(`#8f4f2e`),shutter:Q(`#4f7d5c`),glass:Q(`#5d7d93`),nightGlow:j1,nightGlowIntensity:M1,propWood:Q(`#a0703f`),propMetal:Q(`#8a8f96`),propAccent:Q(`#e0566a`),propGreen:Q(`#5f9e3e`),propStone:Q(`#a69b8b`),solar:Q(`#4a6a96`)},roof:{style:`gable`,styleByType:{dockhouse:`hip`},pitch:50,overhang:.34,thickness:.14,ridgeHeight:.12,hasBargeboards:!0,bargeboardHorns:0,hasChimney:!0,hasParapet:!1,hasDormers:!0,coneSegments:10},plinth:{rimHeight:.34,rimOutset:.1,minDepth:.5,stairColor:Q(`#a79c89`),stairSteps:3,stepRise:.18},facade:{storiesByType:{house:2,hall:2,workshop:1,dockhouse:2},storyHeight:1.45,windowStyle:`standard`,windowScale:.9,hasTimberFraming:!0,hasBalconies:!1,hasShutters:!0,hasArchLintels:!1,cornerPilasters:!1,windowSills:!0},props:{hasFence:!0,hasCrates:!0,hasBarrels:!0,hasFirepit:!1,hasPlanters:!0,hasSolarPanels:!1,hasWoodpile:!1},ao:{groundStrength:.34,groundHeight:1,eaveStrength:.26,eaveBand:.55,soffitShade:.74},buildingTypes:P1({hall:{heightScale:1.3}})}),modern:F1({id:`modern`,label:`Moderne – rekkehus og leilighetsbygg`,palette:{walls:[Q(`#f2efe8`),Q(`#e7e2d7`),Q(`#dad3c6`),A1(`brick`,`#ad5a3c`)],roofs:[Q(`#7a8088`),Q(`#868b91`),Q(`#6f767e`)],plinth:A1(`concrete`,`#b8b4ac`),plinthRim:Q(`#d6d2ca`),trim:Q(`#565c65`),timber:Q(`#a87a52`),bargeboard:Q(`#565c65`),chimney:Q(`#9aa0a7`),door:Q(`#3f7194`),shutter:Q(`#565c65`),glass:Q(`#82a9c0`),nightGlow:Q(`#ffd08a`),nightGlowIntensity:2,propWood:Q(`#b08458`),propMetal:A1(`metal`,`#aab0b7`),propAccent:Q(`#f2b440`),propGreen:Q(`#5aa246`),propStone:Q(`#c2bdb4`),solar:Q(`#4a6a9c`)},roof:{style:`flat`,pitch:4,overhang:.24,thickness:.18,ridgeHeight:.1,hasBargeboards:!1,bargeboardHorns:0,hasChimney:!1,hasParapet:!0,hasDormers:!1,coneSegments:10},plinth:{rimHeight:.22,rimOutset:.06,minDepth:.4,stairColor:Q(`#cbc7bf`),stairSteps:2,stepRise:.16},facade:{storiesByType:{house:2,hall:4,workshop:1,dockhouse:2},storyHeight:1.3,windowStyle:`panoramic`,windowScale:.82,hasTimberFraming:!1,hasBalconies:!0,hasShutters:!1,hasArchLintels:!1,cornerPilasters:!0,windowSills:!1},props:{hasFence:!0,hasCrates:!1,hasBarrels:!1,hasFirepit:!1,hasPlanters:!0,hasSolarPanels:!0,hasWoodpile:!1},ao:{groundStrength:.3,groundHeight:1,eaveStrength:.18,eaveBand:.45,soffitShade:.78},buildingTypes:P1({hall:{heightScale:1,entrance:`glazed`,doorWidth:1.4}})})},L1=e=>e<0?0:e>1?1:e,R1=(e,t)=>[L1(e[0]*t[0]),L1(e[1]*t[1]),L1(e[2]*t[2])];function z1(e,t){if(!t)return e;let n={...e.palette,...t.palette},r=t.wallTint,i=t.roofTint,a=t.trimTint,o={...n,walls:r?n.walls.map(e=>R1(e,r)):n.walls,roofs:i?n.roofs.map(e=>R1(e,i)):n.roofs,trim:a?R1(n.trim,a):n.trim},s=Math.min(65,Math.max(0,e.roof.pitch*(t.roofPitchScale??1))),c=Math.max(0,e.roof.overhang*(t.overhangScale??1)),l={...e.roof,pitch:s,overhang:c,styleByType:{...e.roof.styleByType,...t.roofStyleByType}};return{...e,id:e.id+`+`+t.id,label:e.label+` (`+(t.label??t.id)+`)`,palette:o,roof:l,props:{...e.props,...t.props},roofPitchDegrees:s,eavesOverhang:c}}var B1={south:0,east:Math.PI/2,north:Math.PI,west:-Math.PI/2},V1=.25,H1=[[`px`,[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[`nx`,[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[`py`,[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[`ny`,[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[`pz`,[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[`nz`,[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]],U1=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},W1=(e,t)=>[Math.min(1,e[0]*t),Math.min(1,e[1]*t),Math.min(1,e[2]*t)],G1=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],K1=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function q1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function J1(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function Y1(e,t,n){return e[Math.floor(t*e.length)%Math.max(1,e.length)]??n}var X1=class{ao;floor;pos=[];nor=[];col=[];emi=[];idx=[];eaveY=1/0;minLum=1/0;transform=null;constructor(e,t){this.ao=e,this.floor=t}shade(e,t){let n=this.ao,r=1-n.groundStrength*(1-U1(0,n.groundHeight,e));t.eave&&(r*=1-n.eaveStrength*U1(this.eaveY-n.eaveBand,this.eaveY,e)),r*=t.shade??1;let i=Math.min(1,t.color[0]*r),a=Math.min(1,t.color[1]*r),o=Math.min(1,t.color[2]*r),s=.2126*i+.7152*a+.0722*o;if(s<this.floor){if(s<1e-4)i=a=o=this.floor;else{let e=this.floor/s;if(i=Math.min(1,i*e),a=Math.min(1,a*e),o=Math.min(1,o*e),s=.2126*i+.7152*a+.0722*o,s<this.floor){let e=(this.floor-s)/Math.max(1e-4,1-s);i+=(1-i)*e,a+=(1-a)*e,o+=(1-o)*e}}s=.2126*i+.7152*a+.0722*o}return s<this.minLum&&(this.minLum=s),[i,a,o]}poly(e,t){let n=this.transform,r=n?e.map(n):e,i=r.length,a=0,o=0,s=0;for(let e=0;e<i;e++){let t=r[e],n=r[(e+1)%i];a+=(t[1]-n[1])*(t[2]+n[2]),o+=(t[2]-n[2])*(t[0]+n[0]),s+=(t[0]-n[0])*(t[1]+n[1])}let c=Math.hypot(a,o,s);if(c<1e-9)return;a/=c,o/=c,s/=c;let l=this.pos.length/3,u=[],d=r[0];for(let e=1;e+1<i;e++){let t=r[e],n=r[e+1],i=G1([t[0]-d[0],t[1]-d[1],t[2]-d[2]],[n[0]-d[0],n[1]-d[1],n[2]-d[2]]);i[0]*a+i[1]*o+i[2]*s>1e-7&&u.push(l,l+e,l+e+1)}if(u.length===0)return;let f=t.emissive??0;for(let e of r){this.pos.push(e[0],e[1],e[2]),this.nor.push(a,o,s);let n=this.shade(e[1],t);this.col.push(n[0],n[1],n[2]),this.emi.push(f)}for(let e of u)this.idx.push(e)}obox(e,t,n,r,i,a,o,s,c={}){if(i<=0||a<=0||o<=0)return;let l=s=>[e[0]+s[0]*i*t[0]+s[1]*a*n[0]+s[2]*o*r[0],e[1]+s[0]*i*t[1]+s[1]*a*n[1]+s[2]*o*r[1],e[2]+s[0]*i*t[2]+s[1]*a*n[2]+s[2]*o*r[2]];for(let[e,t]of H1)c[e]!==!1&&this.poly(t.map(l),s)}box(e,t,n,r,i,a,o,s={}){this.obox([(e+r)/2,(t+i)/2,(n+a)/2],[1,0,0],[0,1,0],[0,0,1],(r-e)/2,(i-t)/2,(a-n)/2,o,s)}beam(e,t,n,r,i,a){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(o[0],o[1],o[2]);if(s<1e-6)return;let c=K1(o),l=K1(G1(c,n)),u=G1(l,c);this.obox([(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],c,u,l,s/2,i,r,a)}prism(e,t,n,r,i,a,o,s=!0,c=!1){let l=-Math.PI/a,u=(r,i)=>{let o=l+r*2*Math.PI/a;return[e+n*Math.sin(o),i,t+n*Math.cos(o)]};for(let e=0;e<a;e++)this.poly([u(e,r),u(e+1,r),u(e+1,i),u(e,i)],o);s&&this.poly(Array.from({length:a},(e,t)=>u(t,i)),o),c&&this.poly(Array.from({length:a},(e,t)=>u(a-1-t,r)),o)}cone(e,t,n,r,i,a,o){let s=-Math.PI/a,c=i=>{let o=s+i*2*Math.PI/a;return[e+n*Math.sin(o),r,t+n*Math.cos(o)]},l=[e,i,t];for(let e=0;e<a;e++)this.poly([c(e),c(e+1),l],o)}pyramid(e,t,n,r,i,a){let o=[e,i,t],s=(i,a)=>[e+i*n,r,t+a*n];this.poly([s(-1,1),s(1,1),o],a),this.poly([s(1,1),s(1,-1),o],a),this.poly([s(1,-1),s(-1,-1),o],a),this.poly([s(-1,-1),s(-1,1),o],a)}gablePrism(e,t,n,r,i,a,o,s){let c=(e+t)/2;this.poly([[t,i,r],[t,i,n],[c,a,n],[c,a,r]],o),this.poly([[e,i,n],[e,i,r],[c,a,r],[c,a,n]],o),s&&this.poly([[e,i,r],[t,i,r],[c,a,r]],s)}fp(e,t,n,r){return[e.cx+e.ux*t+e.nx*r,n,e.cz+e.uz*t+e.nz*r]}rect(e,t,n,r,i,a,o){n-t<1e-4||i-r<1e-4||this.poly([this.fp(e,t,r,a),this.fp(e,n,r,a),this.fp(e,n,i,a),this.fp(e,t,i,a)],o)}fbox(e,t,n,r,i,a,o,s,c={nz:!1}){let l=this.fp(e,(t+n)/2,(r+i)/2,(a+o)/2);this.obox(l,[e.ux,0,e.uz],[0,1,0],[e.nx,0,e.nz],(n-t)/2,(i-r)/2,(o-a)/2,s,c)}toGeometry(){let e=new Or;return e.setAttribute(`position`,new q(this.pos,3)),e.setAttribute(`normal`,new q(this.nor,3)),e.setAttribute(`color`,new q(this.col,3)),e.setAttribute(`aEmissive`,new q(this.emi,1)),e.setIndex(this.idx),e}},Z1=class{spec;pack;acc;rng;tp;tier;roofStyle;round;fw;fd;bw;bd;bx;bz;annexW;deckD;fl;stories;storyH;wallTop;plinthDepth;ridgeAlongX;wall;roofCol;facades;windows=[];roofTop;yRidge=0;tanP;constructor(e,t){this.spec=e,this.pack=t,this.acc=new X1(t.ao,D1),this.rng=q1((Math.floor(e.seed)^J1(t.id+`:`+e.buildingType))>>>0),this.tp=t.buildingTypes[e.buildingType],this.tier=e.detailTier,this.roofStyle=t.roof.styleByType?.[e.buildingType]??t.roof.style,this.round=this.roofStyle===`conical`;let n=e.doorSide===`east`||e.doorSide===`west`;this.fw=n?e.footprintDepth:e.footprintWidth,this.fd=n?e.footprintWidth:e.footprintDepth;let r=this.tp.bodyFill;if(this.annexW=this.round?0:this.fw*r*this.tp.annexFraction,this.deckD=this.tp.dockDeck?Math.min(1.5,this.fd*.24):0,this.bw=Math.max(1.2,this.fw*r-this.annexW),this.bd=Math.max(1.2,this.fd*r-this.deckD),this.round){let e=Math.min(this.bw,this.bd);this.bw=e,this.bd=e}this.bx=-this.annexW/2,this.bz=-this.deckD/2,this.fl=t.plinth.rimHeight,this.stories=Math.max(1,Math.round(t.facade.storiesByType[e.buildingType])),this.storyH=t.facade.storyHeight*this.tp.heightScale,this.wallTop=this.fl+this.stories*this.storyH,this.plinthDepth=Math.max(t.plinth.minDepth,e.groundY-e.minCornerY+V1),this.ridgeAlongX=this.bw>=this.bd,this.tanP=Math.tan(t.roof.pitch*Math.PI/180),this.wall=Y1(t.palette.walls,this.rng(),[.8,.75,.65]),this.roofCol=Y1(t.palette.roofs,this.rng(),[.5,.3,.2]),this.roofTop=this.wallTop,this.acc.eaveY=this.wallTop,this.facades=this.makeFacades()}makeFacades(){let{bx:e,bz:t,bw:n,bd:r}=this;if(this.round){let r=this.pack.roof.coneSegments,i=n/2,a=i*Math.cos(Math.PI/r),o=2*i*Math.sin(Math.PI/r),s=[];for(let n=0;n<r;n++){let i=n*2*Math.PI/r,c=Math.sin(i),l=Math.cos(i);s.push({cx:e+a*c,cz:t+a*l,ux:l,uz:-c,nx:c,nz:l,length:o,front:n===0})}return s}return[{cx:e,cz:t+r/2,ux:1,uz:0,nx:0,nz:1,length:n,front:!0},{cx:e+n/2,cz:t,ux:0,uz:-1,nx:1,nz:0,length:r,front:!1},{cx:e,cz:t-r/2,ux:-1,uz:0,nx:0,nz:-1,length:n,front:!1},{cx:e-n/2,cz:t,ux:0,uz:1,nx:-1,nz:0,length:r,front:!1}]}build(){this.buildPlinth(),this.buildWalls(),this.buildRoof(),this.buildOpenings(),this.annexW>0&&this.buildAnnex(),this.deckD>0&&this.buildDeck(),this.buildTypeFeatures(),this.tier>=1&&this.buildTier1(),this.tier>=2&&this.buildProps();let e=this.acc.toGeometry(),t=B1[this.spec.doorSide];t!==0&&e.rotateY(t),e.computeBoundingBox(),e.computeBoundingSphere();let n=e.boundingBox,r={triangles:this.acc.idx.length/3,vertices:this.acc.pos.length/3,windows:this.windows.length,minY:n.min.y,maxY:n.max.y,plinthDepth:this.plinthDepth,wallTop:this.wallTop,roofTop:this.roofTop,minLuminance:this.acc.minLum,roofStyle:this.roofStyle,detailTier:this.tier,era:this.pack.id,buildingType:this.spec.buildingType};return e.userData.astroHouse=r,{geometry:e,stats:r,pack:this.pack}}buildPlinth(){let e=this.acc,t=this.pack.plinth,n=this.pack.palette,r={color:n.plinth},i={color:n.plinthRim};if(this.round){let n=this.pack.roof.coneSegments,a=this.bw/2/Math.cos(Math.PI/n);e.prism(this.bx,this.bz,a+t.rimOutset*.5,-this.plinthDepth,0,n,r,!1),e.prism(this.bx,this.bz,a+t.rimOutset,-.06,this.fl,n,i,!0);return}let a=this.bx-this.bw/2,o=this.bx+this.bw/2+this.annexW,s=this.bz-this.bd/2,c=this.bz+this.bd/2,l=t.rimOutset*.5,u=t.rimOutset;e.box(a-l,-this.plinthDepth,s-l,o+l,0,c+l,r,{py:!1,ny:!1}),e.box(a-u,-.06,s-u,o+u,this.fl,c+u,i,{ny:!1})}buildWalls(){let e=this.pack.ao,t=[this.fl,Math.min(this.fl+e.groundHeight*.6,this.wallTop),Math.max(this.wallTop-e.eaveBand,this.fl),this.wallTop].sort((e,t)=>e-t).filter((e,t,n)=>t===0||e-n[t-1]>.05);this.facades.forEach((e,n)=>{let r={color:W1(this.wall,.97+.06*(n*37%5)/4),eave:!0};for(let n=0;n+1<t.length;n++)this.acc.rect(e,-e.length/2,e.length/2,t[n],t[n+1],0,r)})}inRoofFrame(e){let{bx:t,bz:n}=this;this.acc.transform=this.ridgeAlongX?e=>[t+e[0],e[1],n+e[2]]:e=>[t+e[2],e[1],n-e[0]],e(),this.acc.transform=null}buildRoof(){let e=this.acc,t=this.pack.roof,n=this.pack.ao,r={color:this.roofCol},i={color:W1(this.roofCol,.92),shade:n.soffitShade},a=t.overhang,o=t.thickness,s=this.tanP,c=this.ridgeAlongX?this.bw:this.bd,l=this.ridgeAlongX?this.bd:this.bw;switch(this.roofStyle){case`conical`:{let n=t.coneSegments,i=this.bw/2/Math.cos(Math.PI/n),c=this.wallTop-a*s,l=this.wallTop+i*s;e.cone(this.bx,this.bz,i+a,c,l,n,r),e.prism(this.bx,this.bz,i+a,c-o,c,n,r,!1,!0),this.acc.eaveY=c,this.yRidge=l,this.roofTop=l;break}case`gable`:{let t=c/2+a*.8,n=l/2+a,u=this.wallTop-a*s,d=this.wallTop+l/2*s;this.yRidge=d,this.roofTop=d;let f={color:this.wall,eave:!1};for(let t of this.facades)(this.ridgeAlongX?t.nx!==0:t.nz!==0)&&e.poly([e.fp(t,-t.length/2,this.wallTop,0),e.fp(t,t.length/2,this.wallTop,0),e.fp(t,0,this.wallTop+t.length/2*s,0)],f);this.inRoofFrame(()=>{e.poly([[-t,u,n],[t,u,n],[t,d,0],[-t,d,0]],r),e.poly([[t,u,-n],[-t,u,-n],[-t,d,0],[t,d,0]],r),e.poly([[-t,d-o,0],[t,d-o,0],[t,u-o,n],[-t,u-o,n]],i),e.poly([[t,d-o,0],[-t,d-o,0],[-t,u-o,-n],[t,u-o,-n]],i),e.poly([[-t,u-o,n],[t,u-o,n],[t,u,n],[-t,u,n]],r),e.poly([[t,u-o,-n],[-t,u-o,-n],[-t,u,-n],[t,u,-n]],r);for(let i of[1,-1]){let a=i*t,s=[[a,u-o,n],[a,d-o,0],[a,d,0],[a,u,n]],c=[[a,d-o,0],[a,u-o,-n],[a,u,-n],[a,d,0]];e.poly(i>0?s:s.slice().reverse(),r),e.poly(i>0?c:c.slice().reverse(),r)}});break}case`hip`:{let t=c/2+a,n=l/2+a,u=Math.max(0,t-n),d=this.wallTop-a*s,f=d+n*s;this.yRidge=f,this.roofTop=f,this.inRoofFrame(()=>{e.poly([[-t,d,n],[t,d,n],[u,f,0],[-u,f,0]],r),e.poly([[t,d,-n],[-t,d,-n],[-u,f,0],[u,f,0]],r),e.poly([[t,d,n],[t,d,-n],[u,f,0]],r),e.poly([[-t,d,-n],[-t,d,n],[-u,f,0]],r),e.box(-t,d-o,-n,t,d,n,r,{py:!1,ny:!1}),e.poly([[-t,d-o,-n],[t,d-o,-n],[t,d-o,n],[-t,d-o,n]],i)});break}case`flat`:{let n=a*.6,s=this.bx-this.bw/2-n,c=this.bx+this.bw/2+n,l=this.bz-this.bd/2-n,u=this.bz+this.bd/2+n,d=this.wallTop+o;if(e.box(s,this.wallTop,l,c,d,u,r,{ny:!1}),e.poly([[s,this.wallTop,l],[c,this.wallTop,l],[c,this.wallTop,u],[s,this.wallTop,u]],i),this.yRidge=d,this.roofTop=d,t.hasParapet){let t=.32,n=.12,r={color:W1(this.wall,.96)};e.box(s,d,u-n,c,d+t,u,r,{ny:!1}),e.box(s,d,l,c,d+t,l+n,r,{ny:!1}),e.box(s,d,l+n,s+n,d+t,u-n,r,{ny:!1,pz:!1,nz:!1}),e.box(c-n,d,l+n,c,d+t,u-n,r,{ny:!1,pz:!1,nz:!1}),this.roofTop=d+t}break}}}windowSize(){let e=O1[this.pack.facade.windowStyle],t=this.pack.facade.windowScale;return{w:e.width*t,h:Math.min(e.height*t,this.storyH*.72),spacing:e.spacing*t}}buildOpenings(){let e=this.acc,t=this.pack.palette,{w:n,h:r,spacing:i}=this.windowSize(),a=Math.min(this.tp.doorWidth,this.bw*.5),o=Math.min(this.storyH*.86,this.tp.entrance===`loading`?1.35:1.15)*Math.max(1,this.tp.heightScale*.9),s=this.tp.entrance===`glazed`,c=this.facades.find(e=>e.front);e.rect(c,-a/2,a/2,this.fl,this.fl+Math.min(o,this.storyH*.9),.016,s?{color:t.glass,emissive:.7}:{color:t.door});let l=(this.storyH-r)*.55;this.facades.forEach((o,s)=>{if(this.round&&(s===0||s%2==0))return;let c=Math.min(4,Math.floor((o.length-.5)/i));c<=0&&o.length>n+.3&&(c=1);for(let s=0;s<this.stories;s++){let u=this.fl+s*this.storyH+l;for(let l=0;l<c;l++){let d=(l-(c-1)/2)*i;if(o.front&&s===0&&Math.abs(d)<a/2+n/2+.12)continue;let f=this.rng()<.78?.55+.45*this.rng():.12;e.rect(o,d-n/2,d+n/2,u,u+r,.014,{color:t.glass,emissive:f}),this.windows.push({f:o,s0:d-n/2,s1:d+n/2,y0:u,y1:u+r,story:s})}}})}buildAnnex(){let e=this.acc,t=this.pack.roof,n=this.bx+this.bw/2,r=n+this.annexW,i=this.bz+this.bd*.42,a=this.bz-this.bd*.42,o=this.fl+this.storyH*.78,s=Math.min(this.wallTop-.1,o+this.annexW*.4),c={color:W1(this.wall,.94),eave:!1};e.poly([[n,this.fl,i],[r,this.fl,i],[r,o,i],[n,s,i]],c),e.poly([[r,this.fl,a],[n,this.fl,a],[n,s,a],[r,o,a]],c),e.poly([[r,this.fl,i],[r,this.fl,a],[r,o,a],[r,o,i]],c);let l=Math.max(.08,t.thickness*.7),u=t.overhang*.6,d=r+u,f=i+u,p=a-u,m=(s-o)/this.annexW,h=s+l,g=o+l-u*m,_={color:this.roofCol},v={color:this.roofCol,shade:this.pack.ao.soffitShade};e.poly([[n,h,f],[d,g,f],[d,g,p],[n,h,p]],_),e.poly([[n,h-l,p],[d,g-l,p],[d,g-l,f],[n,h-l,f]],v),e.poly([[d,g-l,f],[d,g-l,p],[d,g,p],[d,g,f]],_),e.poly([[n,h-l,f],[d,g-l,f],[d,g,f],[n,h,f]],_),e.poly([[d,g-l,p],[n,h-l,p],[n,h,p],[d,g,p]],_);let y=this.annexW*.62;e.poly([[n+(this.annexW-y)/2,this.fl,i+.016],[n+(this.annexW+y)/2,this.fl,i+.016],[n+(this.annexW+y)/2,this.fl+(o-this.fl)*.8,i+.016],[n+(this.annexW-y)/2,this.fl+(o-this.fl)*.8,i+.016]],{color:this.pack.palette.door})}deckBounds(){let e=this.bz+this.bd/2+this.pack.plinth.rimOutset;return{x0:this.bx-this.bw/2-.1,x1:this.bx+this.bw/2+.1,z0:e,z1:e+this.deckD,y:this.fl-.02}}buildDeck(){let e=this.deckBounds();this.acc.box(e.x0,e.y-.12,e.z0,e.x1,e.y,e.z1,{color:this.pack.palette.propWood})}buildTypeFeatures(){let e=this.acc,t=this.pack.palette;if(this.tp.ridgeTurret&&!this.round){if(this.roofStyle===`flat`){let t=this.bx+this.bw/2-.4,n=this.bz-this.bd/2+.4,r=Math.min(1.4,this.bw*.3),i=Math.min(1.1,this.bd*.3);e.box(t-r,this.roofTop-.3,n,t,this.roofTop+1,n+i,{color:W1(this.wall,.95)},{ny:!1}),this.roofTop+=1}else{let n=Math.min(.42,Math.min(this.bw,this.bd)*.1),r=this.yRidge-.3,i=this.yRidge+.75;e.box(this.bx-n,r,this.bz-n,this.bx+n,i,this.bz+n,{color:t.timber},{ny:!1,py:!1}),e.pyramid(this.bx,this.bz,n*1.35,i,i+n*2.6,{color:this.roofCol}),this.roofTop=Math.max(this.roofTop,i+n*2.6)}}if(this.tp.forgeChimney){let n=this.bx-this.bw/2+.45,r=this.bz-this.bd/2+.45,i=this.roofTop+.9;e.box(n-.26,this.fl,r-.26,n+.26,i,r+.26,{color:t.chimney},{ny:!1}),this.roofTop=Math.max(this.roofTop,i)}}buildTier1(){let e=this.acc,t=this.pack.palette,n=this.pack.facade,r=this.pack.roof,i=.06,a={color:t.trim};for(let r of this.windows){let{f:o,s0:s,s1:c,y0:l,y1:u}=r;if(e.rect(o,s-i,c+i,u,u+i,.022,a),e.rect(o,s-i,c+i,l-i,l,.022,a),e.rect(o,s-i,s,l,u,.022,a),e.rect(o,c,c+i,l,u,.022,a),c-s>.9&&e.rect(o,(s+c)/2-.03,(s+c)/2+.03,l,u,.024,a),n.windowSills&&e.fbox(o,s-.08,c+.08,l-i-.07,l-i,0,.11,{color:t.plinthRim}),n.hasArchLintels&&e.fbox(o,s-.1,c+.1,u+i,u+i+.12,0,.06,{color:t.plinthRim}),n.hasShutters){let n=(c-s)*.5;e.rect(o,s-i-n,s-i,l,u,.03,{color:t.shutter}),e.rect(o,c+i,c+i+n,l,u,.03,{color:t.shutter})}}if(n.hasTimberFraming&&!this.round){let n={color:t.timber};for(let t of this.facades){let r=t.length/2;for(let i of[-r,r-.12])e.rect(t,i,i+.12,this.fl,this.wallTop,.01,n);for(let i=1;i<this.stories;i++){let a=this.fl+i*this.storyH;e.rect(t,-r,r,a-.06,a+.06,.012,n)}if(e.rect(t,-r,r,this.wallTop-.12,this.wallTop,.012,n),t.length>3)for(let i of[-r*.5,r*.5])e.rect(t,i-.05,i+.05,this.fl,this.wallTop-.12,.011,n)}}else if(n.hasTimberFraming&&this.round){let n={color:t.timber};for(let t of this.facades)e.rect(t,-t.length/2,t.length/2,this.fl+.05,this.fl+.17,.012,n)}if(n.cornerPilasters&&!this.round){let t=this.bx-this.bw/2,n=this.bx+this.bw/2,r=this.bz-this.bd/2,i=this.bz+this.bd/2,a={color:W1(this.wall,.9)};for(let[o,s]of[[t,r],[n,r],[n,i],[t,i]])e.box(o-.1,this.fl,s-.1,o+.1,this.wallTop,s+.1,a,{ny:!1,py:!1})}if(n.hasBalconies&&this.stories>=2&&!this.round)for(let n of this.facades.filter(e=>e.nz!==0)){let r=Math.min(n.length*.55,3.2);for(let i=1;i<this.stories;i++){let o=this.fl+i*this.storyH;e.fbox(n,-r/2,r/2,o-.1,o,0,.75,{color:t.plinthRim}),e.rect(n,-r/2,r/2,o,o+.5,.75,{color:t.glass}),e.fbox(n,-r/2,r/2,o+.5,o+.56,.71,.77,a,{nz:!1,ny:!1})}}let o=r.overhang,s=r.thickness,c=this.tanP,l=this.ridgeAlongX?this.bw:this.bd,u=this.ridgeAlongX?this.bd:this.bw;if(this.roofStyle===`gable`||this.roofStyle===`hip`){let n=this.yRidge,i=this.roofStyle===`gable`?l/2+o*.8:Math.max(.2,l/2-u/2);this.inRoofFrame(()=>{if(e.box(-i,n-r.ridgeHeight*.4,-r.ridgeHeight*.8,i,n+r.ridgeHeight*.6,r.ridgeHeight*.8,{color:W1(this.roofCol,.82)},{ny:!1}),this.roofStyle===`gable`&&r.hasBargeboards){let a=u/2+o,s=this.wallTop-o*c,l=r.bargeboardHorns,d={color:t.bargeboard};for(let t of[1,-1]){let r=t*(i+.035);for(let t of[1,-1]){let i=-t*a,o=n-s,c=Math.hypot(i,o),u=[r,n+o/c*l,i/c*l];e.beam([r,s,t*a],u,[0,1,0],.035,.07,d)}}}if(r.hasChimney){let r=(this.rng()<.5?-1:1)*l*.26,i=-u*.2,a=n+.5;e.box(r-.2,this.wallTop-.3,i-.2,r+.2,a,i+.2,{color:t.chimney},{ny:!1}),e.box(r-.25,a,i-.25,r+.25,a+.1,i+.25,{color:t.plinthRim},{}),this.roofTop=Math.max(this.roofTop,a+.1)}if(r.hasDormers&&this.ridgeAlongX&&this.roofStyle===`gable`){let r=.8,i=this.bw>5?[-this.bw*.24,this.bw*.24]:[0],a=u/2-.25,o=n-a*c-.05,s=o+.82,l=Math.max(0,(n-s)/c),d={color:this.wall};for(let n of i){e.box(n-r/2,o,l,n+r/2,s,a,d,{ny:!1,py:!1,nz:!1}),e.gablePrism(n-r/2-.08,n+r/2+.08,l,a+.12,s,s+r*.5,{color:this.roofCol},d);let i=this.rng()<.75?.6+.4*this.rng():.12;e.poly([[n-.22,o+.15,a+.014],[n+.22,o+.15,a+.014],[n+.22,s-.12,a+.014],[n-.22,s-.12,a+.014]],{color:t.glass,emissive:i})}}})}else if(this.roofStyle===`conical`)e.prism(this.bx,this.bz,.16,this.yRidge-.15,this.yRidge+r.ridgeHeight*2,6,{color:W1(this.roofCol,.8)});else if(this.roofStyle===`flat`&&r.hasParapet){let n=o*.6,r=this.bx-this.bw/2-n,i=this.bx+this.bw/2+n,a=this.bz-this.bd/2-n,c=this.bz+this.bd/2+n,l=this.wallTop+s+.32,u={color:t.plinthRim};e.box(r-.03,l,c-.15,i+.03,l+.05,c+.03,u,{ny:!1}),e.box(r-.03,l,a-.03,i+.03,l+.05,a+.15,u,{ny:!1})}if(this.tp.forgeChimney){let n=this.bx-this.bw/2+.45,r=this.bz-this.bd/2+.45;e.box(n-.32,this.roofTop-.12,r-.32,n+.32,this.roofTop,r+.32,{color:t.plinthRim})}if(this.buildEntrance(),this.deckD>0){let n=this.deckBounds(),r={color:W1(t.propWood,.85)},i=-this.plinthDepth-.6;for(let t of[n.x0+.1,(n.x0+n.x1)/2,n.x1-.1])e.box(t-.09,i,n.z1-.2,t+.09,n.y-.12,n.z1-.02,r,{py:!1,ny:!1})}else this.buildStairs()}buildEntrance(){let e=this.acc,t=this.pack.palette,n=this.facades.find(e=>e.front),r=Math.min(this.tp.doorWidth,this.bw*.5),i=this.fl+Math.min(this.storyH*.9,1.3*Math.max(1,this.tp.heightScale*.9)),a=this.pack.plinth.rimOutset;switch(this.tp.entrance){case`porch`:{let a=r+.5;e.fbox(n,-a/2,a/2,i+.12,i+.22,0,.9,{color:this.roofCol});for(let r of[-a/2+.08,a/2-.08])e.fbox(n,r-.06,r+.06,this.fl,i+.12,.76,.88,{color:t.timber},{py:!1,ny:!1});break}case`portico`:{let o=Math.min(this.bw*.6,r+1.6),s=1+a,c=i+.25,l=o>2.4?4:2;for(let r=0;r<l;r++){let i=-o/2+.12+r*(o-.24)/(l-1);e.fbox(n,i-.08,i+.08,this.fl,c,s-.2,s-.04,{color:t.trim},{py:!1,ny:!1})}e.fbox(n,-o/2,o/2,c,c+.16,0,s,{color:t.plinthRim}),e.fp(n,-o/2,0,0),e.fp(n,o/2,0,s);let u=e.transform,d=n;e.transform=e=>[d.cx+d.ux*e[0]+d.nx*e[2],e[1],d.cz+d.uz*e[0]+d.nz*e[2]],e.gablePrism(-o/2,o/2,0,s,c+.16,c+.16+o/2*.45,{color:this.roofCol},{color:t.trim}),e.transform=u;break}case`loading`:e.fbox(n,-r/2-.12,r/2+.12,i-.02,i+.12,0,.1,{color:t.timber});break;case`glazed`:e.fbox(n,-r/2-.4,r/2+.4,i,i+.1,0,1,{color:t.plinthRim});break;case`simple`:e.fbox(n,-r/2-.08,r/2+.08,i-.02,i+.08,0,.08,{color:t.trim})}}buildStairs(){let e=this.acc,t=this.pack.plinth,n=this.facades.find(e=>e.front),r=Math.min(this.tp.doorWidth,this.bw*.5)+.3,i=Math.max(1,t.stairSteps),a=Math.max(.12,this.fl/i),o=Math.max(0,this.spec.groundY-this.spec.minCornerY),s=Math.min(4,Math.ceil(o/Math.max(.3,t.stepRise*2))),c={color:t.stairColor},l=t.rimOutset,u=i+s;for(let t=0;t<u;t++){let i=this.fl-(t+1)*a+a*.5,o=l+.3;e.fbox(n,-r/2,r/2,-this.plinthDepth,i,l,o,c,{nz:!1,ny:!1}),l=o}}buildProps(){let e=this.acc,t=this.pack.palette,n=this.pack.props,r={color:t.propWood},i=this.facades.find(e=>e.front),a=this.bz+this.bd/2+this.pack.plinth.rimOutset,o=this.bx-this.bw/2,s=this.bx+this.bw/2;if(n.hasFence){let t=.12,n=this.fw/2-t,i=this.fd/2-t,o=[[[-n,0,-i],[n,0,-i]],[[n,0,-i],[n,0,Math.min(i,a)]],[[-n,0,Math.min(i,a)],[-n,0,-i]]];for(let[t,n]of o){let i=Math.hypot(n[0]-t[0],n[2]-t[2]),a=Math.max(1,Math.round(i/1.2));for(let i=0;i<=a;i++){let o=i/a,s=t[0]+(n[0]-t[0])*o,c=t[2]+(n[2]-t[2])*o;e.box(s-.05,-this.plinthDepth,c-.05,s+.05,.72,c+.05,r,{ny:!1})}for(let i of[.32,.6])e.beam([t[0],i,t[2]],[n[0],i,n[2]],[0,1,0],.025,.04,r)}}if(n.hasCrates){let n=s-.35,i=a+.32;e.box(n-.22,-.3,i-.22,n+.22,.44,i+.22,r,{ny:!1}),e.box(n-.5,-.3,i-.15,n-.22,.28,i+.15,{color:W1(t.propWood,1.1)},{ny:!1}),e.box(n-.15,.44,i-.15,n+.15,.72,i+.15,{color:W1(t.propWood,.92)},{ny:!1})}if(n.hasBarrels)for(let[n,r]of[[.3,.3],[.72,.36]])e.prism(o+n,a+r,.2,-.3,.55,6,{color:W1(t.propWood,.95)});if(n.hasFirepit){let n=this.bx-this.bw*.22,i=Math.min(this.fd/2-.5,a+.9),o={color:t.propStone};for(let t=0;t<6;t++){let r=t/6*Math.PI*2,a=n+Math.sin(r)*.36,s=i+Math.cos(r)*.36;e.box(a-.09,-.2,s-.09,a+.09,.14,s+.09,o,{ny:!1})}e.beam([n-.3,.1,i-.1],[n+.3,.1,i+.1],[0,1,0],.05,.05,r),e.beam([n-.1,.16,i+.3],[n+.1,.16,i-.3],[0,1,0],.05,.05,r),e.poly(Array.from({length:6},(e,t)=>{let r=-Math.PI/6+t*Math.PI*2/6;return[n+Math.sin(r)*.24,.05,i+Math.cos(r)*.24]}),{color:t.propAccent,emissive:.9})}if(n.hasPlanters){let n=this.windows.filter(e=>e.f.front&&e.story===0).slice(0,2),a=n.length>0?n:this.windows.filter(e=>e.f.front).slice(0,2);for(let n of a){let i=n.y0-.14;e.fbox(n.f,n.s0-.04,n.s1+.04,i-.22,i,0,.24,r),e.fbox(n.f,n.s0,n.s1,i,i+.12,.03,.21,{color:t.propGreen},{nz:!1,ny:!1}),e.fbox(n.f,(n.s0+n.s1)/2-.12,(n.s0+n.s1)/2+.12,i+.12,i+.2,.06,.18,{color:t.propAccent},{nz:!1,ny:!1})}a.length===0&&e.fbox(i,i.length/2-.5,i.length/2-.1,-.2,.35,this.pack.plinth.rimOutset,this.pack.plinth.rimOutset+.4,r)}if(n.hasSolarPanels){let n={color:t.solar};if(this.roofStyle===`flat`){let t=this.wallTop+this.pack.roof.thickness,r=25*Math.PI/180,i=[0,Math.cos(r),Math.sin(r)],a=G1([1,0,0],i),o=Math.min(3,Math.max(1,Math.floor(this.bw/1.6)));for(let r=0;r<o;r++){let s=this.bx+(r-(o-1)/2)*1.3;e.obox([s,t+.35,this.bz+.2],[1,0,0],i,a,.55,.03,.42,n)}}else if(this.roofStyle===`gable`||this.roofStyle===`hip`){let t=this.ridgeAlongX?this.bd:this.bw,r=Math.atan(this.tanP),i=[0,Math.cos(r),Math.sin(r)],a=G1([1,0,0],i),o=t/4;this.inRoofFrame(()=>{for(let t of[-.6,.6])e.obox([t,this.yRidge-o*this.tanP+.06,o],[1,0,0],i,a,.5,.03,.4,n)})}}if(n.hasWoodpile){let t=this.facades.reduce((e,t)=>t.nx<e.nx?t:e,this.facades[0]);e.fbox(t,-Math.min(.8,t.length*.4),Math.min(.4,t.length*.3),-.2,.7,this.pack.plinth.rimOutset,this.pack.plinth.rimOutset+.38,r),e.fbox(t,-Math.min(.8,t.length*.4)-.05,Math.min(.4,t.length*.3)+.05,.7,.8,this.pack.plinth.rimOutset-.02,this.pack.plinth.rimOutset+.44,{color:this.roofCol})}if(this.deckD>0){let n=this.deckBounds();for(let r of[n.x0+.25,n.x1-.25])e.prism(r,n.z1-.18,.09,n.y,n.y+.3,6,{color:t.propMetal})}}};function Q1(e,t){if(!Number.isFinite(t))throw RangeError(`buildHouseGeometry: `+e+` must be finite`)}function $1(e,t=I1){for(let t of[`footprintWidth`,`footprintDepth`,`groundY`,`minCornerY`,`seed`])Q1(t,e[t]);if(e.footprintWidth<1||e.footprintDepth<1)throw RangeError(`buildHouseGeometry: footprint must be at least 1 x 1`);if(!(e.doorSide in B1))throw RangeError(`buildHouseGeometry: invalid doorSide `+String(e.doorSide));let n=e.stylePack??t[e.era];if(!n)throw Error(`buildHouseGeometry: no style pack for era '`+e.era+`'`);if(!n.buildingTypes[e.buildingType])throw Error(`buildHouseGeometry: unknown buildingType '`+e.buildingType+`'`);return new Z1(e,z1(n,e.culture)).build()}function e0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Or;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=t0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=t0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function t0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new mr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function n0(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,r0(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>r0(e,c,l));return h.setIndex(u),h}function r0(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var i0=`
attribute float aEmissive;
varying float vAstroEmissive;
`,a0=`
vAstroEmissive = aEmissive;
`,o0=`
uniform float uNightGlow;
uniform vec3 uGlowColor;
uniform float uGlowIntensity;
varying float vAstroEmissive;
`,s0=`
totalEmissiveRadiance += uGlowColor * ( uGlowIntensity * uNightGlow * vAstroEmissive );
`;function c0(e){let t=e.vertexShader;t=Yd(t,`common`,i0,`after`,`building vertex`),t=Yd(t,`begin_vertex`,a0,`after`,`building vertex`);let n=e.fragmentShader;n=Yd(n,`common`,o0,`after`,`building fragment`),n=Yd(n,`emissivemap_fragment`,s0,`after`,`building fragment`),e.vertexShader=t,e.fragmentShader=n}var l0=e=>e<0?0:e>1?1:e,u0=class extends Ua{isBatchedBuildingMaterial=!0;uniforms;constructor(e={}){super({vertexColors:!0,roughness:e.roughness??.8,metalness:e.metalness??0,flatShading:e.flatShading??!1});let t=e.glowColor??wd.buildings.window?.emissive??fd(`#ffc477`);this.uniforms={uNightGlow:{value:l0(e.nightGlow??0)},uGlowColor:{value:Xd(t)},uGlowIntensity:{value:e.glowIntensity??wd.buildings.window?.emissiveIntensity??2.2}},this.name=`AstroBatchedBuildingMaterial`}setNightGlow(e){this.uniforms.uNightGlow.value=l0(e)}get nightGlow(){return this.uniforms.uNightGlow.value}onBeforeCompile(e){Object.assign(e.uniforms,this.uniforms),c0(e)}customProgramCacheKey(){return`astro-building-v1`}};function d0(e={}){return new u0(e)}function f0(e,t=I1,n={}){let r=n.chunkSize??64;if(!(r>0))throw RangeError(`buildBatchedBuildingsMesh: chunkSize must be > 0`);let i=!n.material,a=n.material??d0({nightGlow:n.nightGlow??0});n.nightGlow!==void 0&&a.setNightGlow(n.nightGlow);let o=new Map;for(let t of e){if(!Number.isFinite(t.x)||!Number.isFinite(t.z))throw RangeError(`buildBatchedBuildingsMesh: placement position must be finite`);let e=Math.floor(t.x/r),n=Math.floor(t.z/r),i=e+`,`+n,a=o.get(i);a||o.set(i,a={cx:e,cz:n,items:[]}),a.items.push(t)}let s=new En;s.name=`AstroBuildings`;let c=[],l=0,u=0,d=new Zt;for(let[e,i]of[...o.entries()].sort((e,t)=>e[0]<t[0]?-1:1)){let o=(i.cx+.5)*r,f=(i.cz+.5)*r,p=[];for(let e of i.items){let{geometry:r}=$1(n.detailTier===void 0?e.spec:{...e.spec,detailTier:n.detailTier},t);d.makeRotationY(e.rotationY??0).setPosition(e.x-o,e.spec.groundY,e.z-f),r.applyMatrix4(d),p.push(r)}let m=e0(p,!1);for(let e of p)e.dispose();if(!m)throw Error(`buildBatchedBuildingsMesh: mergeGeometries failed for chunk `+e);m.computeBoundingBox(),m.computeBoundingSphere();let h=new vi(m,a);h.name=`AstroBuildingsChunk_`+e,h.position.set(o,0,f),h.castShadow=n.castShadow??!0,h.receiveShadow=n.receiveShadow??!0,h.matrixAutoUpdate=!1,h.updateMatrix(),s.add(h);let g=m.index?m.index.count/3:m.getAttribute(`position`).count/3;l+=g,u+=m.getAttribute(`position`).count,c.push({key:e,cx:i.cx,cz:i.cz,mesh:h,buildingCount:i.items.length,triangles:g,drawCalls:Math.max(1,m.groups.length)})}return{group:s,chunks:c,material:a,stats:{buildings:e.length,chunks:c.length,drawCalls:c.reduce((e,t)=>e+t.drawCalls,0),triangles:l,vertices:u},setNightGlow:e=>a.setNightGlow(e),dispose:()=>{for(let e of c)e.mesh.geometry.dispose();s.clear(),i&&a.dispose()}}}var p0=1.75,m0={skin:fd(`#eab38a`),hair:fd(`#8a5530`),trousers:fd(`#6f5a46`),boots:fd(`#634635`),belt:fd(`#6b4426`),pack:fd(`#a8743e`)},h0=class{pos=[];col=[];tint=[];part=[];parts=[];partId=0;get triangles(){return this.pos.length/9}tri(e,t,n,r){for(let i of[e,t,n])this.pos.push(i.x,i.y,i.z),this.col.push(r.color[0],r.color[1],r.color[2]),this.tint.push(r.tint),this.part.push(this.partId)}loft(e,t,n,r,i,a={}){let o=this.triangles;this.partId=t;let s=a.cx??0,c=a.cz??0,l=a.roll??0,u=a.phase??0,d=a.pivotX??s,f=a.pivotY??0,p=Math.cos(l),m=Math.sin(l),h=n.map(e=>{let t=[];for(let n=0;n<i;n++){let r=u+n/i*Math.PI*2,a=Math.cos(r),o=Math.sin(r),l=s+a*e.rx,h=e.y+(e.tilt??0)*o,g=c+(e.dz??0)+o*e.rz,_=l-d,v=h-f;t.push(new G(d+_*p-v*m,f+_*m+v*p,g))}return t});for(let e=0;e<n.length-1;e++){let t=r[Math.min(e,r.length-1)],n=h[e],a=h[e+1];for(let e=0;e<i;e++){let r=(e+1)%i;this.tri(n[e],a[r],n[r],t),this.tri(n[e],a[e],a[r],t)}}let g=h[0],_=h[h.length-1],v=r[0],y=r[r.length-1];for(let e=1;e<i-1;e++)this.tri(g[0],g[e],g[e+1],v),this.tri(_[0],_[e+1],_[e],y);this.parts.push({name:e,partId:t,firstTriangle:o,triangleCount:this.triangles-o,tinted:r.some(e=>e.tint>0)})}},g0=e=>[e,e,e];function _0(e={}){let t={color:e.skin??m0.skin,tint:0},n={color:e.hair??m0.hair,tint:0},r={color:e.trousers??m0.trousers,tint:0},i={color:e.boots??m0.boots,tint:0},a={color:e.belt??m0.belt,tint:0},o={color:e.pack??m0.pack,tint:0},s={color:e.belt??m0.belt,tint:0},c={color:g0(1),tint:1},l={color:g0(.93),tint:1},u={color:g0(.8),tint:1},d=ig,f=new h0;for(let e of[-1,1])f.loft(e<0?`legL`:`legR`,e<0?d.legL:d.legR,[{y:0,rx:.072,rz:.1,dz:.032},{y:.16,rx:.068,rz:.074,dz:.01},{y:ag,rx:.09,rz:.09}],[i,r],6,{cx:e*.095,phase:0});f.loft(`tunic`,d.body,[{y:.62,rx:.25,rz:.19},{y:og-.045,rx:.205,rz:.156},{y:og+.045,rx:.207,rz:.157},{y:sg-.03,rx:.218,rz:.148},{y:cg,rx:.095,rz:.085}],[c,a,c,u],8,{phase:Math.PI/8});for(let e of[-1,1]){let n=e*.272;f.loft(e<0?`armL`:`armR`,e<0?d.armL:d.armR,[{y:.8,rx:.042,rz:.046},{y:.95,rx:.05,rz:.052},{y:sg+.02,rx:.07,rz:.07}],[t,l],5,{cx:n,pivotX:n,pivotY:sg,roll:e*.08,phase:Math.PI/2})}f.loft(`head`,d.head,[{y:cg-.02,rx:.052,rz:.052},{y:1.5,rx:.11,rz:.114,dz:.01},{y:1.63,rx:.12,rz:.124,dz:.005},{y:1.71,rx:.08,rz:.084}],[t],6,{phase:0}),f.loft(`hair`,d.head,[{y:1.565,rx:.136,rz:.142,dz:-.016,tilt:.05},{y:1.675,rx:.13,rz:.135,dz:-.01},{y:p0,rx:.068,rz:.072,dz:-.008}],[n],6,{phase:0}),f.loft(`backpack`,d.body,[{y:1,rx:.15,rz:.08},{y:1.27,rx:.16,rz:.086},{y:1.33,rx:.12,rz:.065}],[o,s],4,{cz:-.2,phase:Math.PI/4});let p=new Or;p.setAttribute(`position`,new q(f.pos,3)),p.setAttribute(`color`,new q(f.col,3)),p.setAttribute(tg,new q(f.tint,1)),p.setAttribute(ng,new q(f.part,1)),p.computeVertexNormals();let m=e.height??1.75,h=m/p0;m!==1.75&&p.scale(h,h,h);let g=n0(p,1e-5);p.dispose(),g.name=`AstroHuman`,g.computeBoundingBox(),g.computeBoundingSphere();let _=f.triangles;g.userData.triangleCount=_,g.userData.parts=f.parts,g.userData.partsSource={positions:Float32Array.from(f.pos).map(e=>e*h)};let v=e.material??new _g({...e.materialOptions??{},rigScale:m/1.75});return e.material&&(e.material.rigScale.value=m/lg),{geometry:g,material:v,height:m,triangleCount:_,parts:f.parts}}function v0(e={}){let{model:t,...n}=e;return new Og({...n,model:_0(t??{})})}var y0=fd,b0={sheep:{wool:y0(`#f2e8d2`),woolShade:y0(`#e4d6b8`),face:y0(`#5c504a`),ear:y0(`#6a5a52`),leg:y0(`#5c4636`),hoof:y0(`#5a463c`)},deer:{coat:y0(`#a8582c`),belly:y0(`#d9b48a`),leg:y0(`#8a4c2a`),hoof:y0(`#5e4232`),muzzle:y0(`#6e4a36`),tail:y0(`#f4eee2`),antler:y0(`#dcc6a0`)},bird:{body:y0(`#f4f4f2`),wing:y0(`#c4ccd4`),tip:y0(`#4a5662`),beak:y0(`#f0b828`),tail:y0(`#dfe3e8`)}},x0=new G(0,1,0),S0=new G(0,0,1),C0=class{pos=[];col=[];part=[];parts=[];get triangles(){return this.pos.length/9}loft(e,t,n,r,i,a={}){let o=n[0].c,s=n[n.length-1].c,c=new G(s[0]-o[0],s[1]-o[1],s[2]-o[2]).normalize(),l=Math.abs(c.y)>.9?S0:x0,u=new G().crossVectors(l,c).normalize(),d=new G().crossVectors(c,u).normalize(),f=a.phase??0,p=n.map(e=>{let t=[];for(let n=0;n<i;n++){let r=f+n/i*Math.PI*2;t.push(new G(e.c[0],e.c[1],e.c[2]).addScaledVector(u,Math.cos(r)*e.r1).addScaledVector(d,Math.sin(r)*e.r2))}return t}),m=[];for(let e=0;e<n.length-1;e++){let t=r[Math.min(e,r.length-1)],o=p[e],s=p[e+1],c=(n[e].c[1]+n[e+1].c[1])/2,l=(n[e].r2+n[e+1].r2)/2;for(let e=0;e<i;e++){let n=(e+1)%i,r=(o[e].y+o[n].y+s[e].y+s[n].y)/4,u=a.belly&&r<c-l*.45?a.belly:t;m.push({a:o[e],b:s[n],c:o[n],col:u}),m.push({a:o[e],b:s[e],c:s[n],col:u})}}let h=p[0],g=p[p.length-1];for(let e=1;e<i-1;e++)m.push({a:h[0],b:h[e],c:h[e+1],col:r[0]}),m.push({a:g[0],b:g[e+1],c:g[e],col:r[r.length-1]});let _=0;for(let e of m)_+=e.a.dot(new G().crossVectors(e.b,e.c));let v=_<0,y=this.triangles;for(let e of m){let n=v?[e.a,e.c,e.b]:[e.a,e.b,e.c];for(let r of n)this.pos.push(r.x,r.y,r.z),this.col.push(e.col[0],e.col[1],e.col[2]),this.part.push(t)}this.parts.push({name:e,partId:t,firstTriangle:y,triangleCount:this.triangles-y})}},w0=(e,t)=>[t[0]*e,t[1],t[2]];function T0(e){let t=b0.sheep,n=Ng.sheep,r=Mg,i=[[`legFL`,r.legFL,-1,n.frontLegZ],[`legFR`,r.legFR,1,n.frontLegZ],[`legBL`,r.legBL,-1,n.backLegZ],[`legBR`,r.legBR,1,n.backLegZ]];for(let[r,a,o,s]of i){let i=o*.13;e.loft(r,a,[{c:[i,0,s],r1:.046,r2:.05},{c:[i,.07,s],r1:.042,r2:.045},{c:[i,n.legPivotY,s],r1:.052,r2:.056}],[t.hoof,t.leg],5,{phase:Math.PI/2})}e.loft(`wool`,r.body,[{c:[0,.57,-.43],r1:.13,r2:.12},{c:[0,.58,-.34],r1:.25,r2:.23},{c:[0,.6,-.08],r1:.3,r2:.27},{c:[0,.6,.16],r1:.28,r2:.26},{c:[0,.62,.32],r1:.21,r2:.2},{c:[0,.64,.39],r1:.11,r2:.11}],[t.wool],8,{phase:Math.PI/8,belly:t.woolShade}),e.loft(`tail`,r.body,[{c:[0,.66,-.4],r1:.06,r2:.06},{c:[0,.6,-.5],r1:.035,r2:.04}],[t.wool],4,{phase:Math.PI/4}),e.loft(`head`,r.head,[{c:[0,.68,.33],r1:.085,r2:.09},{c:[0,.74,.45],r1:.1,r2:.11},{c:[0,.72,.57],r1:.075,r2:.08},{c:[0,.69,.64],r1:.042,r2:.045}],[t.wool,t.face,t.face],6,{phase:Math.PI/2});for(let n of[-1,1])e.loft(n<0?`earL`:`earR`,r.head,[{c:w0(n,[.085,.77,.47]),r1:.026,r2:.04},{c:w0(n,[.17,.71,.44]),r1:.014,r2:.022}],[t.ear],4,{phase:Math.PI/4})}function E0(e){let t=b0.deer,n=Ng.deer,r=Mg,i=[[`legFL`,r.legFL,-1,n.frontLegZ],[`legFR`,r.legFR,1,n.frontLegZ],[`legBL`,r.legBL,-1,n.backLegZ],[`legBR`,r.legBR,1,n.backLegZ]];for(let[r,a,o,s]of i){let i=o*.1;e.loft(r,a,[{c:[i,0,s],r1:.03,r2:.034},{c:[i,.08,s],r1:.028,r2:.03},{c:[i,.36,s],r1:.034,r2:.04},{c:[i,n.legPivotY,s],r1:.058,r2:.07}],[t.hoof,t.leg,t.coat],5,{phase:Math.PI/2})}e.loft(`body`,r.body,[{c:[0,.94,-.45],r1:.1,r2:.1},{c:[0,.95,-.37],r1:.17,r2:.2},{c:[0,.96,-.06],r1:.2,r2:.23},{c:[0,.99,.24],r1:.19,r2:.22},{c:[0,1.02,.4],r1:.12,r2:.15}],[t.coat],8,{phase:Math.PI/8,belly:t.belly}),e.loft(`tail`,r.body,[{c:[0,1.02,-.42],r1:.045,r2:.04},{c:[0,.94,-.52],r1:.03,r2:.025}],[t.tail],4,{phase:Math.PI/4}),e.loft(`neck`,r.head,[{c:[0,1,n.neckPivotZ],r1:.085,r2:.1},{c:[0,1.3,.5],r1:.06,r2:.07}],[t.coat],6,{phase:Math.PI/2}),e.loft(`head`,r.head,[{c:[0,1.33,.45],r1:.07,r2:.08},{c:[0,1.35,.54],r1:.078,r2:.085},{c:[0,1.29,.72],r1:.035,r2:.04}],[t.coat,t.muzzle],6,{phase:Math.PI/2});for(let n of[-1,1])e.loft(n<0?`earL`:`earR`,r.head,[{c:w0(n,[.05,1.4,.48]),r1:.02,r2:.03},{c:w0(n,[.15,1.44,.45]),r1:.01,r2:.018}],[t.coat],4,{phase:Math.PI/4}),[[[.035,1.39,.5],[.13,1.56,.44]],[[.13,1.56,.44],[.2,1.63,.36]],[[.085,1.47,.47],[.1,1.58,.56]],[[.12,1.53,.45],[.08,1.64,.43]]].forEach(([i,a],o)=>{e.loft((n<0?`antlerL`:`antlerR`)+o,r.head,[{c:w0(n,i),r1:.017,r2:.017},{c:w0(n,a),r1:.009,r2:.009}],[t.antler],3)})}function D0(e){let t=b0.bird,n=Mg;e.loft(`body`,n.body,[{c:[0,-.005,-.2],r1:.035,r2:.03},{c:[0,0,-.06],r1:.085,r2:.078},{c:[0,.01,.08],r1:.078,r2:.075},{c:[0,.03,.17],r1:.055,r2:.058},{c:[0,.035,.24],r1:.05,r2:.05},{c:[0,.03,.28],r1:.025,r2:.025}],[t.body],6,{phase:Math.PI/2}),e.loft(`beak`,n.body,[{c:[0,.028,.275],r1:.016,r2:.014},{c:[0,.018,.36],r1:.004,r2:.005}],[t.beak],4,{phase:Math.PI/4}),e.loft(`tail`,n.body,[{c:[0,0,-.17],r1:.05,r2:.012},{c:[0,.005,-.31],r1:.07,r2:.008}],[t.tail],4);for(let r of[-1,1])e.loft(r<0?`wingL`:`wingR`,r<0?n.wingL:n.wingR,[{c:w0(r,[.05,.01,.02]),r1:.11,r2:.022},{c:w0(r,[.3,.02,0]),r1:.095,r2:.016},{c:w0(r,[.46,.015,-.03]),r1:.07,r2:.011},{c:w0(r,[.55,.01,-.06]),r1:.025,r2:.006}],[t.wing,t.wing,t.tip],4)}var O0={sheep:T0,deer:E0,bird:D0};function k0(e,t={}){let n=new C0;O0[e](n);let r=new Or;r.setAttribute(`position`,new q(n.pos,3)),r.setAttribute(`color`,new q(n.col,3)),r.setAttribute(Ag,new q(n.part,1)),r.computeVertexNormals();let i=n0(r,1e-5);return r.dispose(),i.name=`AstroAnimal_`+e,i.computeBoundingBox(),i.computeBoundingSphere(),i.userData.triangleCount=n.triangles,i.userData.parts=n.parts,i.userData.partsSource={positions:Float32Array.from(n.pos)},{species:e,geometry:i,material:t.material??new Rg(e,t.materialOptions??{}),triangleCount:n.triangles,parts:n.parts}}function A0(e={}){let t=e.materialOptions?{materialOptions:e.materialOptions}:{},n={};for(let e of kg)n[e]=k0(e,t);return n}function j0(e={}){let{materialOptions:t,...n}=e;return new Vg({...n,models:A0(t?{materialOptions:t}:{})})}var M0=[`spring`,`summer`,`autumn`,`winter`],N0={spring:`Vår`,summer:`Sommer`,autumn:`Høst`,winter:`Vinter`},P0=23.4*Math.PI/180,F0={spring:{foodMult:1.15,woodMult:1,extraLambs:1,restMoodBonus:0,descriptionNb:`+15 % mat og ekstra lam ved velsignelse.`},summer:{foodMult:1.25,woodMult:1,extraLambs:0,restMoodBonus:0,descriptionNb:`+25 % mat.`},autumn:{foodMult:1.2,woodMult:1.2,extraLambs:0,restMoodBonus:0,descriptionNb:`+20 % mat og tre.`},winter:{foodMult:.75,woodMult:1,extraLambs:0,restMoodBonus:.08,descriptionNb:`-25 % mat, men lun stemning rundt husene.`}};function I0(e){return F0[e]}function L0(e,t,n){let r=n<=e?0:n>=t?1:(n-e)/(t-e);return r*r*(3-2*r)}var R0=e=>{let t=e-Math.floor(e);return t>=1?0:t};function z0(e){return Math.min(3,Math.floor((Math.max(1,Math.floor(e))-1)/10))}function B0(e){let t=R0(e),n=Math.min(3,Math.floor(t*4)),r=M0[n],i=t<.5?t+1:t,a=i<=.875?L0(.62,.875,i):1-L0(.875,1.25,i);return{season:r,labelNb:N0[r],seasonProgress:Math.min(.999999,t*4-n),yearProgress:t,snowCoverage:a,autumnWarmth:1-L0(0,.125,Math.abs(t-.625)),springTint:1-L0(0,.125,Math.abs(t-.125)),axialTiltRad:Math.sin(2*Math.PI*(t-.125))*P0}}var V0=.05,H0=40,U0={medieval:{population:26,food:70,wood:90,stone:45,minDays:150},modern:{population:40,food:120,wood:220,stone:160,minDays:480}},W0={stone:1,medieval:1.5,modern:2.2},G0={stone:1,medieval:1.35,modern:1.8},K0={stone:4,medieval:3,modern:2},q0={bonde:{food:1.1,wood:.04,stone:0,faith:0},samler:{food:.7,wood:.35,stone:0,faith:0},bygger:{food:.1,wood:.15,stone:.3,faith:0},utforsker:{food:.25,wood:.05,stone:.05,faith:.12}},J0=.45,Y0=.6,X0={food:60,wood:25,stone:10,faith:70},Z0={spawn_humans:{name:`Skap mennesker`,description:`Sender 3–4 nye bosettere til verden.`,cost:12,radiusTiles:2,duration:2.5},bless:{name:`Velsignelse`,description:`Gir glede, krefter og mat til folk i nærheten.`,cost:10,radiusTiles:8,duration:4},rain:{name:`Regn`,description:`Vanner åkrene og gir rikere avlinger i mange dager.`,cost:8,radiusTiles:12,duration:6},raise_land:{name:`Hev land`,description:`Løfter terrenget mykt rundt et punkt.`,cost:10,radiusTiles:4,duration:2},lower_land:{name:`Senk land`,description:`Senker terrenget mykt rundt et punkt.`,cost:10,radiusTiles:4,duration:2}},Q0={spawn_humans:Z0.spawn_humans.cost,bless:Z0.bless.cost,rain:Z0.rain.cost,raise_land:Z0.raise_land.cost,lower_land:Z0.lower_land.cost},$0=1.5,ev=1.6;function tv(e,t,n,r,i,a,o){let s=e/i,c=t/i,l=[],u=Math.max(0,Math.floor(s-n)),d=Math.min(a-1,Math.ceil(s+n)),f=Math.max(0,Math.floor(c-n)),p=Math.min(o-1,Math.ceil(c+n));for(let e=f;e<=p;e++)for(let t=u;t<=d;t++){let i=Math.hypot(t-s,e-c)/n;if(i>=1)continue;let a=Math.cos(i*Math.PI*.5),o=r*a*a;Math.abs(o)<1e-4||l.push({tileX:t,tileZ:e,delta:o})}return{centerX:e,centerZ:t,radius:n*i,deltaHeight:r,tileDeltas:l}}var nv=class{items=[];nextId=1;add(e,t,n,r){let i={id:this.nextId++,year:e,day:t,category:n,text:r};for(this.items.push(i);this.items.length>40;)this.items.shift();return i}get entries(){return this.items}get totalWritten(){return this.nextId-1}copy(){return this.items.map(e=>({...e}))}};function rv(e,t){return t[e.nextInt(0,t.length-1)]}var iv={founding:[`De første bosetterne tenner bål ved torget og grunnlegger landsbyen.`,`En liten flokk mennesker slår seg ned ved torget. Røyken fra det første bålet stiger mot himmelen.`],population:e=>[`Landsbyen teller nå `+e+` innbyggere. Det summer av liv mellom husene.`,`Barnelatter fyller tunene – landsbyen har vokst til `+e+` sjeler.`,e+` mennesker kaller nå landsbyen sitt hjem.`],harvestGood:[`God høst! Låvene fylles med korn, og ingen skal gå sultne i vinter.`,`Åkrene bugner. Bøndene bærer kornet hjem i lange rekker.`,`En rik høst gir glede ved bålene, og folk synger langt utover kvelden.`],fishing:[`Rikt fiske! Båtene kommer tunglastet inn til bryggen.`,`Havet er gavmildt i år – fiskehjellene henger fulle.`],forestry:[`Skogsdriften går godt. Nye tømmerstokker stables opp ved husene.`,`Øksehugg runger i skogkanten mens vedstablene vokser.`],quarry:[`Byggerne bryter ny stein og legger grunnmurer for framtiden.`],leanSeason:[`En mager sesong. Folk strammer beltet og ser bekymret mot himmelen.`],newYear:e=>`Et nytt år begynner – år `+e+` i landsbyens historie.`,era:{medieval:`Landsbyen trer inn i Middelalderen! Steinhus, kirker og brosteinsgater tar form.`,modern:`Landsbyen trer inn i Moderne tid! Lyset fra lyktene sprer seg langs nye, brede gater.`,stone:`Landsbyen vender tilbake til Steinalderens enkle liv.`},seasons:{spring:[`Våren har kommet — snøen smelter i fjordene.`,`Bekkene bruser av smeltevann, og de første grønne skuddene titter fram på enga.`,`Lerka synger over åkrene. Våren vekker landsbyen til live.`],summer:[`Sommeren varmer øya og åkrene står i full vekst.`,`Lyse netter og lange dager – folk arbeider og ler ute til langt på kveld.`,`Solen står høyt over fjorden, og eng og åker duver i varmen.`],autumn:[`Høsten farger liene i gull og kobber.`,`Kornet høstes, og røyken fra bålene blander seg med duften av modne epler.`,`Vinden bærer gule blader over torget – tid for å samle inn før vinteren.`],winter:[`Vinteren legger et hvitt teppe over øya.`,`Frosten biter i kinnene, men ilden i husene gløder lunt.`,`Snøen knirker under føttene, og landsbyen samles tett rundt varmen.`]},wildlife:{sheep:[`En flokk med sauer beiter fredelig på enga ved landsbyen.`,`Sauene vandrer sakte over de grønne engene, og bjellene klinger mellom åsene.`],deer:[`Hjortene viser seg i skogkanten i morgentåka og forsvinner stille mellom trærne.`,`En liten hjorteflokk streifer langs skogkanten og ser nysgjerrig mot landsbyen.`],birds:[`Sjøfugler seiler høyt over fjorden og skriker over kysten.`,`Måkene svever i store sirkler over bryggene og landsbyen.`],lambs:e=>[e===1?`Et nytt lam kommer til verden på enga – gudenes velsignelse er over flokken.`:(e===2?`To`:`Tre`)+` nye lam kommer til verden på enga – gudenes velsignelse er over flokken.`,e===1?`Et lite lam hopper rundt mellom sauene, velsignet av gudene.`:`Små lam hopper rundt mellom sauene, velsignet av gudene.`]},god:{spawn_humans:e=>[`Gudene sender `+e+` nye mennesker til verden. De ser seg undrende rundt.`,`Et lysskjær fra himmelen – `+e+` nye bosettere står plutselig på bakken.`],bless:[`Gudene velsigner folket. Et varmt lys senker seg over landsbyen.`,`En guddommelig velsignelse fyller hjertene med mot og glede.`],rain:[`Gudene sender regn. Jorda drikker, og åkrene grønnes på nytt.`,`Mørke skyer samler seg, og et velsignet regn faller over markene.`],raise_land:[`Jorden skjelver, og landet hever seg mot himmelen.`,`Med en guddommelig hånd løftes bakken til en ny høyde.`],lower_land:[`Bakken synker sakte, som om jorden selv puster ut.`,`Gudene trykker landet ned, og en ny senkning tar form.`]}},av=X.BUILDING|X.ROAD|X.BRIDGE|X.DOCK|X.FARM,ov=Math.PI*2;function sv(e,t,n,r,i){let a=[];if(!e.length)return a;for(let o=0;o<t*60&&a.length<t;o++){let t=e[i.nextInt(0,e.length-1)],o=t%r,s=Math.floor(t/r);a.every(e=>Math.hypot(e%r-o,Math.floor(e/r)-s)>=n)&&a.push(t)}return a.length||a.push(e[0]),a}function cv(e,t,n){let r=t.grid,i=e.width,a=e.depth,o=e.tileSize,s=t.centerTile.x,c=t.centerTile.z,l=[],u=[],d=[],f=[],p=[],m=(e,t)=>{for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++)if(r.getMask(e+i,t+n)&av)return!0;return!1};for(let t=Math.max(2,c-40);t<=Math.min(a-3,c+40);t++)for(let n=Math.max(2,s-40);n<=Math.min(i-3,s+40);n++){let a=t*i+n,h=Math.hypot(n-s,t-c);if(r.isWater(n,t)){h<=40&&(n+t)%5==0&&r.isNavigableBody(r.getWaterBodyId(n,t))&&f.push({x:n*o,z:t*o});continue}if(!e.isDry(n,t)||(h<=36&&(r.isWater(n+1,t)||r.isWater(n-1,t)||r.isWater(n,t+1)||r.isWater(n,t-1))&&(n+t)%3==0&&p.push({x:n*o,z:t*o}),r.occupancyMask[a]&av)||e.heights[a]<r.seaLevel+.5||m(n,t))continue;let g=r.slope[a];h>=5&&h<=26&&g<.45&&l.push(a),h>=10&&h<=34?u.push(a):h>=6&&h<=40&&d.push(a)}let h=u.length?u:d.length?d:l,g=l.length?l:h;return{meadows:g,meadowSites:sv(g,4,7,i,n),woods:h,woodSites:sv(h,8,7,i,n),seaPoints:f,shorePoints:p,center:{x:s*o,z:c*o}}}var lv=class{map;sites;rng;animals=[];flocks=[];nextId=1;ts;width;constructor(e,t,n,r){this.map=e,this.sites=t,this.rng=n,this.ts=e.tileSize,this.width=e.width;let i=10+r%7,a=6+(r>>>3)%5,o=8+(r>>>5)%5;this.initSheep(i),this.initDeer(a),this.initBirds(o)}count(e){return e?this.animals.filter(t=>t.species===e).length:this.animals.length}render(){return this.animals.map(e=>({id:e.id,species:e.species,x:e.x,y:e.y,z:e.z,yaw:e.yaw,phase:e.phase,state:e.state,scale:e.scale}))}bless(e,t,n,r=0){for(let r of this.animals)r.species===`bird`||Math.hypot(r.x-e,r.z-t)>n||r.state===`resting`&&(r.state=`grazing`,r.timer=this.rng.nextRange(2,5));return this.spawnSheepNear(e,t,1+ +!!this.rng.chance(.5)+r,!0)}spawnSheepNear(e,t,n,r){let i=this.count(`sheep`),a=Math.max(0,Math.min(n,24-i)),o=[];if(!a||!this.flocks.length)return o;let s=this.map.tileOf(e,t);for(let n=0;n<a;n++){let n=this.map.nearestDry(s.x+this.rng.nextInt(-2,2),s.z+this.rng.nextInt(-2,2),12);if(!n)break;let i=0,a=1/0;this.flocks.forEach((n,r)=>{let o=Math.hypot(n.gx-e,n.gz-t);o<a&&(a=o,i=r)});let c=this.makeAnimal(`sheep`,n.x*this.ts,n.z*this.ts,i);r&&(c.scale=.6,c.targetScale=this.rng.nextRange(.95,1.1)),o.push(c.id)}return o}resettle(){for(let e of this.animals){if(e.species===`bird`||this.map.isDryWorld(e.x,e.z))continue;let t=this.map.tileOf(e.x,e.z),n=this.map.nearestDry(t.x,t.z,32);n&&(e.x=n.x*this.ts,e.z=n.z*this.ts,e.y=this.map.surfaceY(e.x,e.z),e.state=`grazing`,e.timer=2,e.fleeT=0)}}update(e,t,n){let r=this.flockCentroids();for(let t of this.flocks)t.timer-=e,t.timer<=0&&(t.timer=this.rng.nextRange(25,50),this.moveFlockGoal(t));for(let i of this.animals)i.species===`sheep`?this.updateSheep(i,e,r):i.species===`deer`?this.updateDeer(i,e,t,n):this.updateBird(i,e),i.scale<i.targetScale&&(i.scale=Math.min(i.targetScale,i.scale+e*.012))}makeAnimal(e,t,n,r){let i=this.rng,a=e===`sheep`?i.nextRange(.92,1.1):e===`deer`?i.nextRange(.95,1.15):i.nextRange(.8,1.1),o={id:this.nextId++,species:e,x:t,y:0,z:n,yaw:i.nextRange(-Math.PI,Math.PI),phase:i.nextRange(0,ov),state:e===`bird`?`flying`:`grazing`,scale:a,targetScale:a,group:r,timer:i.nextRange(1,6),tx:t,tz:n,speed:(e===`sheep`?i.nextRange(.3,.45):i.nextRange(.7,1))*this.ts,fleeT:0,fx:0,fz:0,bcx:0,bcz:0,brx:0,brz:0,brot:0,ang:0,angSpeed:0,fig8:!1,alt:0,flap:0,bobPhase:0};return o.y=this.map.surfaceY(t,n),this.animals.push(o),o}siteWorld(e){return{x:e%this.width*this.ts,z:Math.floor(e/this.width)*this.ts}}dryNear(e,t){let n=this.map.tileOf(e.x,e.z),r=Math.max(1,Math.round(t)),i=this.map.nearestDry(n.x+this.rng.nextInt(-r,r),n.z+this.rng.nextInt(-r,r),12);return i?{x:i.x*this.ts,z:i.z*this.ts}:null}initSheep(e){let t=this.sites,n=e>=13?3:2,r=t.meadowSites.length?t.meadowSites:t.woodSites;for(let e=0;e<n;e++){let n=r.length?this.siteWorld(r[e%r.length]):t.center;this.flocks.push({gx:n.x,gz:n.z,timer:this.rng.nextRange(10,30)})}for(let r=0;r<e;r++){let e=r%n,i=this.flocks[e],a=this.dryNear({x:i.gx,z:i.gz},2)??this.dryNear(t.center,10);a&&this.makeAnimal(`sheep`,a.x,a.z,e)}}initDeer(e){let t=this.sites,n=t.woodSites.length?t.woodSites:t.meadowSites;for(let r=0;r<e;r++){let e=n.length?this.siteWorld(n[r%n.length]):t.center,i=this.dryNear(e,3)??this.dryNear(t.center,12);if(!i)continue;let a=this.makeAnimal(`deer`,i.x,i.z,r%Math.max(1,n.length));a.state=this.rng.chance(.3)?`resting`:`grazing`}}initBirds(e){let t=this.sites,n=this.map,r=this.rng,i=n.width*this.ts,a=n.depth*this.ts;for(let n=0;n<e;n++){let e=this.makeAnimal(`bird`,t.center.x,t.center.z,0),n=r.nextFloat(),o=t.center;n<.35&&t.shorePoints.length?o=t.shorePoints[r.nextInt(0,t.shorePoints.length-1)]:n<.8&&t.seaPoints.length&&(o=t.seaPoints[r.nextInt(0,t.seaPoints.length-1)]);let s=Math.min(o.x,o.z,i-o.x,a-o.z)-2*this.ts,c=Math.max(2,Math.min(r.nextRange(6,18)*this.ts,s));e.bcx=o.x,e.bcz=o.z,e.brx=c,e.brz=c*r.nextRange(.55,1),e.brot=r.nextRange(0,ov),e.fig8=r.chance(.4),e.angSpeed=(r.chance(.5)?1:-1)*r.nextRange(.14,.32)*(10/Math.max(6,c/this.ts)),e.ang=r.nextRange(0,ov),e.alt=r.nextRange(8,18),e.flap=r.nextRange(7,11),e.bobPhase=r.nextRange(0,ov);let l=this.orbitPos(e,e.ang),u=this.orbitPos(e,e.ang+.01*Math.sign(e.angSpeed));e.x=l.x,e.z=l.z,e.yaw=Math.atan2(u.x-l.x,u.z-l.z),e.y=this.birdTargetY(e)}}tryMove(e,t,n,r){let i=e.id%2==0?1:-1;for(let a of[0,.6,-.6,1.2,-1.2,2,-2]){let o=Math.cos(a*i),s=Math.sin(a*i),c=t*o-n*s,l=t*s+n*o,u=e.x+c*r,d=e.z+l*r;if(this.map.isDryWorld(u,d))return e.x=u,e.z=d,e.y=this.map.surfaceY(u,d),e.yaw=Math.atan2(c,l),!0}return!1}flockCentroids(){let e=this.flocks.map(()=>({x:0,z:0,n:0}));for(let t of this.animals)if(t.species===`sheep`){let n=e[t.group];n.x+=t.x,n.z+=t.z,n.n++}return e.map((e,t)=>e.n?{x:e.x/e.n,z:e.z/e.n}:{x:this.flocks[t].gx,z:this.flocks[t].gz})}moveFlockGoal(e){let t=this.sites.meadows;if(t.length)for(let n=0;n<14;n++){let n=this.siteWorld(t[this.rng.nextInt(0,t.length-1)]),r=Math.hypot(n.x-e.gx,n.z-e.gz)/this.ts;if(r>=3&&r<=9){e.gx=n.x,e.gz=n.z;return}}}updateSheep(e,t,n){let r=this.ts,i=this.flocks[e.group],a=n[e.group];if(e.timer-=t,e.state===`walking`){let n=e.tx-e.x,i=e.tz-e.z,a=Math.hypot(n,i);if(a<.5*r||e.timer<=0){e.state=`grazing`,e.timer=this.rng.nextRange(4,10);return}let o=0,s=0;for(let t of this.animals){if(t===e||t.species!==`sheep`)continue;let n=e.x-t.x,i=e.z-t.z,a=Math.hypot(n,i);a<.8*r&&a>1e-6&&(o+=n/a*(.8*r-a),s+=i/a*(.8*r-a))}let c=n/a+o*1.5,l=i/a+s*1.5,u=Math.hypot(c,l)||1;c/=u,l/=u;let d=e.speed*t;this.tryMove(e,c,l,d)?e.phase+=d/r*4*2:(e.state=`grazing`,e.timer=this.rng.nextRange(2,4));return}if(e.phase+=t*(e.state===`grazing`?1.4:.35),e.state===`grazing`)for(let n of this.animals){if(n===e||n.species!==`sheep`)continue;let i=e.x-n.x,a=e.z-n.z,o=Math.hypot(i,a);o<.45*r&&o>1e-6&&(this.tryMove(e,i/o,a/o,.3*r*t),e.yaw=Math.atan2(-i,-a))}if(e.timer>0)return;let o=this.rng.nextFloat();if(o<.5){let t=Math.hypot(e.x-a.x,e.z-a.z)>5*r,n=t?a:{x:i.gx,z:i.gz},o=(t?2:3)*r,s=n.x+this.rng.nextRange(-o,o),c=n.z+this.rng.nextRange(-o,o);this.map.isDryWorld(s,c)||(s=n.x,c=n.z),e.tx=s,e.tz=c,e.state=`walking`,e.timer=this.rng.nextRange(8,14)}else o<.65?(e.state=`resting`,e.timer=this.rng.nextRange(8,16)):(e.state=`grazing`,e.timer=this.rng.nextRange(4,10))}updateDeer(e,t,n,r){let i=this.ts,a=0,o=0,s=1/0,c=!1;for(let t of n){let n=Math.hypot(t.x-e.x,t.z-e.z);n<4.5*i&&n<s&&(s=n,a=t.x,o=t.z,c=!0)}for(let t of r){let n=Math.hypot(t.x-e.x,t.z-e.z);n<6*i&&n<s&&(s=n,a=t.x,o=t.z,c=!0)}if(c){let t=e.x-a,n=e.z-o,r=Math.hypot(t,n);if(r<.001){let i=e.id*2.399963;t=Math.cos(i),n=Math.sin(i),r=1}e.fx=t/r,e.fz=n/r,e.fleeT=5}if(e.fleeT>0){e.fleeT-=t,e.state=`walking`;let n=e.speed*2.8*t;this.tryMove(e,e.fx,e.fz,n)?e.phase+=n/i*3:e.fleeT=0,e.fleeT<=0&&(e.state=`grazing`,e.timer=this.rng.nextRange(2,5));return}if(e.timer-=t,e.state===`walking`){let n=e.tx-e.x,r=e.tz-e.z,a=Math.hypot(n,r);if(a<.6*i||e.timer<=0){e.state=`grazing`,e.timer=this.rng.nextRange(4,9);return}let o=e.speed*t;this.tryMove(e,n/a,r/a,o)?e.phase+=o/i*3.2:(e.state=`grazing`,e.timer=this.rng.nextRange(2,4));return}if(e.phase+=t*(e.state===`grazing`?1.1:.3),e.timer>0)return;let l=this.rng.nextFloat();if(l<.4){let t=this.sites.woodSites.length?this.sites.woodSites:this.sites.meadowSites,n=t.length?this.siteWorld(t[e.group%t.length]):this.sites.center,r=6*i,a=n.x+this.rng.nextRange(-r,r),o=n.z+this.rng.nextRange(-r,r);this.map.isDryWorld(a,o)||(a=n.x,o=n.z),e.tx=a,e.tz=o,e.state=`walking`,e.timer=this.rng.nextRange(8,14)}else l<.65?(e.state=`resting`,e.timer=this.rng.nextRange(6,14)):(e.state=`grazing`,e.timer=this.rng.nextRange(4,9))}orbitPos(e,t){let n=e.fig8?e.brx*Math.sin(t):e.brx*Math.cos(t),r=e.fig8?e.brz*.6*Math.sin(2*t):e.brz*Math.sin(t),i=Math.cos(e.brot),a=Math.sin(e.brot);return{x:e.bcx+n*i-r*a,z:e.bcz+n*a+r*i}}birdTargetY(e){let t=this.map.surfaceY(e.x,e.z),n=this.map.grid.seaLevel;return Math.max(n,t+4)+e.alt+Math.sin(e.ang*3+e.bobPhase)*.8}updateBird(e,t){e.ang+=e.angSpeed*t;let n=this.orbitPos(e,e.ang),r=n.x-e.x,i=n.z-e.z;r*r+i*i>1e-10&&(e.yaw=Math.atan2(r,i)),e.x=n.x,e.z=n.z;let a=this.birdTargetY(e);e.y+=(a-e.y)*.1;let o=Math.max(this.map.grid.seaLevel,this.map.surfaceY(e.x,e.z)+4)+4;e.y<o&&(e.y=o),e.phase+=t*e.flap,e.state=`flying`}},uv=[`bonde`,`samler`,`bonde`,`bygger`,`samler`,`bonde`,`utforsker`,`bygger`];function dv(e){return uv[(e-1)%uv.length]}function fv(e){return e===`walking`||e===`carrying`?`walking`:e===`working`?`working`:`resting`}function pv(e,t,n,r,i,a,o){let s=a.tileSize,c=(n+o.nextRange(-.25,.25))*s,l=(r+o.nextRange(-.25,.25))*s;return a.isWalkableWorld(c,l)||(c=n*s,l=r*s),{id:e,role:t,x:c,z:l,y:a.surfaceY(c,l),yaw:o.nextRange(-Math.PI,Math.PI),walkPhase:o.nextRange(0,Math.PI*2),energy:o.nextRange(.75,1),food:o.nextRange(.7,1),mood:o.nextRange(.6,.85),activity:`idle`,variant:o.nextInt(0,7),intent:`idle`,carrying:!1,speed:o.nextRange(1.1,1.6)*s,path:[],pathPos:0,goal:-1,timer:o.nextRange(.2,2.5),home:i,safeX:c,safeZ:l,blessed:0}}function mv(e){return{id:e.id,x:e.x,y:e.y,z:e.z,yaw:e.yaw,walkPhase:e.walkPhase,role:e.role,energy:e.energy,food:e.food,mood:e.mood,state:fv(e.activity),activity:e.activity,variant:e.variant}}var hv=e=>e<0?0:e>1?1:e;function gv(e,t,n){let r=e=>e.length?e[n.nextInt(0,e.length-1)]:-1,i=(...e)=>{for(let t of e){let e=r(t);if(e>=0)return e}return-1};if(e.energy<.28)return{goal:e.home,intent:`rest`};if(e.carrying)return{goal:i(t.storage,t.plaza),intent:`deliver`};let a=n.nextFloat();if(a<.1)return{goal:e.home,intent:`rest`};if(a<.18)return{goal:-1,intent:`idle`};switch(e.role){case`bonde`:return{goal:i(t.farms,t.meadows,t.doors),intent:`work`};case`samler`:return{goal:i(t.groves,t.meadows,t.roads),intent:`work`};case`bygger`:return{goal:a<.65?i(t.doors,t.roads):i(t.roads,t.doors),intent:`visit`};case`utforsker`:{let e=n.nextFloat();return{goal:e<.3?i(t.bridges,t.far):e<.55?i(t.shore,t.far):e<.7?i(t.docks,t.shore,t.far):i(t.far,t.roads),intent:`explore`}}}}function _v(e,t,n){let r=t.tileSize,i=e.path[e.pathPos];if(i===void 0)return!0;let a=i%t.width*r,o=Math.floor(i/t.width)*r,s=a-e.x,c=o-e.z,l=Math.hypot(s,c),u=e.speed*n*(.6+.4*e.energy)*(e.carrying?.85:1),d,f;return l<=u?(d=a,f=o,e.pathPos++):(d=e.x+s/l*u,f=e.z+c/l*u),t.isWalkableWorld(d,f)?(l>1e-6&&(e.yaw=Math.atan2(s,c)),e.walkPhase+=Math.min(u,l)/r*Math.PI*1.6,e.walkPhase>1e6&&(e.walkPhase-=1e6),e.x=d,e.z=f,e.y=t.surfaceY(d,f),e.safeX=d,e.safeZ=f,e.energy=hv(e.energy-(e.carrying?.016:.012)*n),e.pathPos>=e.path.length):(e.x=e.safeX,e.z=e.safeZ,e.y=t.surfaceY(e.x,e.z),e.path=[],e.pathPos=0,!0)}var vv=class{head=new Int32Array;next=new Int32Array;px=new Float32Array;pz=new Float32Array;cols=0;used=[];run(e,t,n,r){let i=e.length;if(i<2)return;let a=t.tileSize,o=Math.ceil((t.width*a+4*a)/n)+2,s=Math.ceil((t.depth*a+4*a)/n)+2;this.head.length!==o*s&&(this.head=new Int32Array(o*s).fill(-1),this.cols=o),this.next.length<i&&(this.next=new Int32Array(i*2),this.px=new Float32Array(i*2),this.pz=new Float32Array(i*2));let c=this.head,l=this.next,u=this.px,d=this.pz;for(let e of this.used)c[e]=-1;this.used.length=0;let f=e=>Math.max(0,Math.floor((e+2*a)/n));for(let t=0;t<i;t++){let n=e[t],r=f(n.z)*o+f(n.x);c[r]===-1&&this.used.push(r),l[t]=c[r],c[r]=t,u[t]=0,d[t]=0}let p=n*n;for(let t=0;t<i;t++){let i=e[t],a=f(i.x),s=f(i.z);for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){let h=a+m,g=s+f;if(!(h<0||g<0||h>=o))for(let a=c[g*o+h]??-1;a!==-1;a=l[a]){if(a<=t)continue;let o=e[a],s=i.x-o.x,c=i.z-o.z,l=s*s+c*c;if(l>=p)continue;let f=Math.sqrt(l);if(f<1e-4){let e=(i.id*2.399963+o.id)%(Math.PI*2);s=Math.cos(e),c=Math.sin(e),f=1}let m=Math.min(r,(n-Math.min(f,n))*.5+.002),h=s/f,g=c/f;u[t]=u[t]+h*m,d[t]=d[t]+g*m,u[a]=u[a]-h*m,d[a]=d[a]-g*m}}}for(let n=0;n<i;n++){let i=e[n],a=u[n],o=d[n];if(a===0&&o===0)continue;let s=Math.hypot(a,o);s>r&&(a=a/s*r,o=o/s*r);let c=!1;t.isWalkableWorld(i.x+a,i.z+o)?(i.x+=a,i.z+=o,c=!0):a!==0&&t.isWalkableWorld(i.x+a,i.z)?(i.x+=a,c=!0):o!==0&&t.isWalkableWorld(i.x,i.z+o)&&(i.z+=o,c=!0),c&&(i.safeX=i.x,i.safeZ=i.z,i.y=t.surfaceY(i.x,i.z))}}},yv=Math.SQRT2,bv=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],xv=class{grid;width;depth;tileSize;heights;water;deck;cost;waterLevel;constructor(e){let t=e.grid;this.grid=t,this.width=t.width,this.depth=t.depth,this.tileSize=t.tileSize;let n=t.width*t.depth;this.heights=new Float32Array(t.heights),this.water=new Uint8Array(n),this.deck=new Float32Array(n).fill(NaN),this.cost=new Float32Array(n),this.waterLevel=new Float32Array(n);for(let e=0;e<n;e++){let n=t.occupancyMask[e],r=(n&X.WATER)!==0;this.water[e]=+!!r,this.waterLevel[e]=r?t.waterSurface[e]:t.seaLevel,n&X.BRIDGE&&(this.deck[e]=Math.max(t.heights[e],t.waterSurface[e])+.4),this.cost[e]=n&(X.ROAD|X.BRIDGE)?1:n&X.STEEP?4:1.6}let r=t.tileSize;for(let t of e.roads.edges)if(t.isBridge)for(let e=1;e<t.points.length;e++){let n=t.points[e-1],i=t.points[e],a=Math.max(1,Math.ceil(Math.hypot(i.x-n.x,i.z-n.z)/r*4));for(let e=0;e<=a;e++){let t=e/a,o=Math.round((n.x+(i.x-n.x)*t)/r),s=Math.round((n.z+(i.z-n.z)*t)/r),c=this.index(o,s);c<0||Number.isNaN(this.deck[c])||(this.deck[c]=n.y+(i.y-n.y)*t)}}}inBounds(e,t){return e>=0&&t>=0&&e<this.width&&t<this.depth}index(e,t){return this.inBounds(e,t)?t*this.width+e:-1}isWater(e,t){let n=this.index(e,t);return n<0||this.water[n]===1}isBridge(e,t){let n=this.index(e,t);return n>=0&&!Number.isNaN(this.deck[n])}isBuilding(e,t){return this.grid.hasFlag(e,t,X.BUILDING)}isWalkable(e,t){let n=this.index(e,t);return n<0||this.grid.hasFlag(e,t,X.BUILDING)?!1:this.water[n]===0||!Number.isNaN(this.deck[n])}isDry(e,t){let n=this.index(e,t);return n<0?!1:this.water[n]===0&&!this.grid.hasFlag(e,t,X.BUILDING)}isDryWorld(e,t){let n=this.tileOf(e,t);return this.isDry(n.x,n.z)}nearestDry(e,t,n=24){let r=Math.round(e),i=Math.round(t);for(let e=0;e<=n;e++){let t=null,n=1/0;for(let a=-e;a<=e;a++)for(let o=-e;o<=e;o++){if(Math.max(Math.abs(o),Math.abs(a))!==e)continue;let s=r+o,c=i+a;if(!this.isDry(s,c))continue;let l=o*o+a*a;l<n&&(n=l,t={x:s,z:c})}if(t)return t}return null}reachableFrom(e,t,n=40){let r=new Uint8Array(this.width*this.depth);if(!this.isWalkable(e,t))return r;let i=[t*this.width+e];for(r[i[0]]=1;i.length;){let a=i.pop(),o=a%this.width,s=(a-o)/this.width;for(let[a,c]of bv){let l=o+a,u=s+c;if(Math.abs(l-e)>n||Math.abs(u-t)>n||!this.isWalkable(l,u)||a!==0&&c!==0&&(!this.isWalkable(o+a,s)||!this.isWalkable(o,s+c)))continue;let d=u*this.width+l;r[d]||(r[d]=1,i.push(d))}}return r}tileOf(e,t){return{x:Math.round(e/this.tileSize),z:Math.round(t/this.tileSize)}}isWalkableWorld(e,t){let n=this.tileOf(e,t);return this.isWalkable(n.x,n.z)}h(e,t){let n=e<0?0:e>=this.width?this.width-1:e,r=t<0?0:t>=this.depth?this.depth-1:t;return this.heights[r*this.width+n]}surfaceY(e,t){let n=this.tileOf(e,t),r=this.index(n.x,n.z);if(r>=0&&!Number.isNaN(this.deck[r]))return this.deck[r];let i=e/this.tileSize,a=t/this.tileSize,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=this.h(o,s),d=this.h(o+1,s),f=this.h(o,s+1),p=this.h(o+1,s+1),m=(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l;return r>=0?Math.max(m,this.heights[r]-.25):m}nearestWalkable(e,t,n=24){let r=Math.round(e),i=Math.round(t);for(let e=0;e<=n;e++){let t=null,n=1/0;for(let a=-e;a<=e;a++)for(let o=-e;o<=e;o++){if(Math.max(Math.abs(o),Math.abs(a))!==e)continue;let s=r+o,c=i+a;if(!this.isWalkable(s,c))continue;let l=o*o+a*a;l<n&&(n=l,t={x:s,z:c})}if(t)return t}return null}applyHeightDeltas(e){let t=!1;for(let n of e){let e=this.index(n.tileX,n.tileZ);if(e<0)continue;let r=this.heights[e]+n.delta;this.heights[e]=r;let i=+(r<this.waterLevel[e]);i!==this.water[e]&&(this.water[e]=i,t=!0)}return t}findPath(e,t,n,r,i=10,a=12e3){if(!this.isWalkable(n,r)||!this.isWalkable(e,t))return null;if(e===n&&t===r)return[];let o=Math.max(0,Math.min(e,n)-i),s=Math.min(this.width-1,Math.max(e,n)+i),c=Math.max(0,Math.min(t,r)-i),l=Math.min(this.depth-1,Math.max(t,r)+i),u=s-o+1,d=u*(l-c+1),f=new Float32Array(d).fill(1/0),p=new Int32Array(d).fill(-1),m=new Uint8Array(d),h=(e,t)=>(t-c)*u+(e-o),g=(e,t)=>{let i=Math.abs(e-n),a=Math.abs(t-r);return Math.max(i,a)+(yv-1)*Math.min(i,a)},_=[],v=[],y=(e,t)=>{let n=_.length;for(_.push(e),v.push(t);n>0;){let r=n-1>>1;if(_[r]<e||_[r]===e&&v[r]<=t)break;_[n]=_[r],v[n]=v[r],n=r}_[n]=e,v[n]=t},b=()=>{let e=v[0],t=_.pop(),n=v.pop();if(_.length){let e=0,r=_.length;for(;;){let i=2*e+1,a=i+1,o=e,s=t,c=n;if(i<r&&(_[i]<s||_[i]===s&&v[i]<c)&&(o=i,s=_[i],c=v[i]),a<r&&(_[a]<s||_[a]===s&&v[a]<c)&&(o=a,s=_[a],c=v[a]),o===e)break;_[e]=_[o],v[e]=v[o],e=o}_[e]=t,v[e]=n}return e},x=h(e,t),S=h(n,r);f[x]=0,y(g(e,t),x);let C=0;for(;_.length;){let e=b();if(m[e])continue;if(e===S)break;if(m[e]=1,++C>a)return null;let t=e%u+o,n=Math.floor(e/u)+c;for(let[r,i]of bv){let a=t+r,u=n+i;if(a<o||u<c||a>s||u>l||!this.isWalkable(a,u))continue;let d=r!==0&&i!==0;if(d&&(!this.isWalkable(t+r,n)||!this.isWalkable(t,n+i)))continue;let _=h(a,u);if(m[_])continue;let v=this.cost[u*this.width+a]*(d?yv:1),b=f[e]+v;b<f[_]&&(f[_]=b,p[_]=e,y(b+g(a,u),_))}}if(p[S]===-1)return null;let w=[];for(let e=S;e!==x;e=p[e]){let t=e%u+o,n=Math.floor(e/u)+c;w.push(n*this.width+t)}return w.reverse()}},Sv=[25,35,50,75,100,150,200],Cv=.95,wv=e=>e<0?0:e>1?1:e,Tv={house:4,longhouse:6,workshop:2,granary:1,hall:6,farm:1},Ev=class{layout;map;seed;rng;aiRng;chronicle=new nv;humans=[];pois;sites;animals;separator=new vv;reach=new Uint8Array;centerTileX;centerTileZ;baseCap;autoEra;effects=[];nextHumanId=1;nextEffectId=1;accTicks=0;_tick=0;_timeScale;_era;_year=1;_day=1;totalDays=0;res;rainBoost=0;daysSinceBirth=0;milestoneIdx=0;yearTotals={food:0,wood:0,stone:0};seasonIdx=0;constructor(e){this.layout=e.layout,this.seed=e.seed===void 0?e.layout.seed>>>0:typeof e.seed==`string`?uu(e.seed):e.seed>>>0;let t=hu(this.seed);this.rng=t.fork(20903),this.aiRng=t.fork(41377),this.map=new xv(e.layout),this._timeScale=e.timeScale??1,this._era=e.era??`stone`,this.autoEra=e.autoEra??!0,e.initialSeason&&(this.seasonIdx=M0.indexOf(e.initialSeason),this._day=this.seasonIdx*10+4),this.res={...X0,...e.resources??{}},this.centerTileX=e.layout.centerTile.x,this.centerTileZ=e.layout.centerTile.z,this.sites=cv(this.map,e.layout,t.fork(20862)),this.pois=this.collectPois();let n=0;for(let t of e.layout.lots)n+=Tv[t.buildingType]??2;this.baseCap=Math.max(28,Math.min(36,n));let r=Math.min(4,Math.floor(e.layout.lots.length/6)),i=e.initialPopulation??16+this.seed%5+r,a=Math.max(16,Math.min(24,Math.round(i)));for(let e=0;e<a;e++)this.spawnHumanAtIndex(-1,this.rng);this.animals=new lv(this.map,this.sites,t.fork(41338),this.seed),this.log(`founding`,rv(this.rng,iv.founding))}get tick(){return this._tick}get simTime(){return this._tick*V0}get timeScale(){return this._timeScale}get era(){return this._era}get year(){return this._year}get day(){return this._day}get population(){return this.humans.length}get populationCap(){return Math.round(this.baseCap*W0[this._era])}get resources(){return this.res}setTimeScale(e){this._timeScale=e,e===0&&(this.accTicks=0)}step(e){if(!(e>0)||this._timeScale===0)return 0;this.accTicks+=e*this._timeScale*20;let t=Math.floor(this.accTicks+1e-7);t>40?(t=40,this.accTicks=0):this.accTicks=Math.max(0,this.accTicks-t);for(let e=0;e<t;e++)this.stepTick();return t}stepTicks(e){for(let t=0;t<e;t++)this.stepTick()}stepTick(){this._tick++;let e=V0;for(let t of this.humans)this.updateHuman(t,e);this.separator.run(this.humans,this.map,Cv*this.map.tileSize,.03*this.map.tileSize),this.animals.update(e,this.humans,this.effects),this._tick%10==0&&this.dailyUpdate();let t=this.simTime;this.effects.length&&(this.effects=this.effects.filter(e=>t<e.startedAt+e.duration-1e-9))}yearProgress(){return(this._day-1+this._tick%10/10)/H0}getSeason(){return B0(this.yearProgress())}setSeason(e){let t=M0.indexOf(e),n=t!==this.seasonIdx;return this.seasonIdx=t,this._day=t*10+4,n&&this.logSeason(e),this.getSeason()}cycleSeason(){return this.setSeason(M0[(M0.indexOf(this.getSeason().season)+1)%4])}logSeason(e){this.log(`settlement`,rv(this.rng,iv.seasons[e]))}setEra(e){e!==this._era&&(this._era=e,this.log(`era`,iv.era[e]))}checkEraProgress(){if(!this.autoEra||this._era===`modern`)return;let e=this._era===`stone`?`medieval`:`modern`,t=U0[e];this.population>=t.population&&this.res.food>=t.food&&this.res.wood>=t.wood&&this.res.stone>=t.stone&&this.totalDays>=t.minDays&&(this.res.wood-=t.wood*.5,this.res.stone-=t.stone*.5,this.setEra(e))}applyGodPower(e,t,n){let r=Z0[e],i=this.map,a=i.tileSize,o=i.tileOf(t,n);if(!Number.isFinite(t)||!Number.isFinite(n)||!i.inBounds(o.x,o.z))return{ok:!1,reason:`invalid_location`,power:e,cost:0};if(this.res.faith<r.cost)return{ok:!1,reason:`insufficient_faith`,power:e,cost:0};let s=r.radiusTiles*a,c={ok:!0,power:e,cost:r.cost};switch(e){case`spawn_humans`:{let t=i.nearestWalkable(o.x,o.z,16);if(!t)return{ok:!1,reason:`invalid_location`,power:e,cost:0};let n=3+ +!!this.rng.chance(.5),r=Math.max(0,Math.min(n,240-this.population)),a=[];for(let e=0;e<r;e++){let e=t.x+this.rng.nextInt(-1,1),n=t.z+this.rng.nextInt(-1,1),r=i.nearestWalkable(e,n,4)??t;a.push(this.spawnHumanAtIndex(r.z*i.width+r.x,this.rng).id)}c.spawnedHumanIds=a,this.log(`god_power`,rv(this.rng,iv.god.spawn_humans(r)));break}case`bless`:{for(let e of this.humans)Math.hypot(e.x-t,e.z-n)>s||(e.mood=wv(e.mood+.35),e.energy=wv(e.energy+.4),e.food=wv(e.food+.3),e.blessed=1);this.res.food+=15,this.res.wood+=8,this.res.stone+=5;let e=this.animals.bless(t,n,s,I0(this.getSeason().season).extraLambs);e.length&&(c.spawnedAnimalIds=e,this.log(`settlement`,rv(this.rng,iv.wildlife.lambs(e.length)))),this.log(`god_power`,rv(this.rng,iv.god.bless));break}case`rain`:this.rainBoost=Math.max(this.rainBoost,30),this.res.food+=10,this.log(`god_power`,rv(this.rng,iv.god.rain));break;case`raise_land`:case`lower_land`:{let o=e===`raise_land`?$0:-$0,s=tv(t,n,r.radiusTiles,o,a,i.width,i.depth),l=i.applyHeightDeltas(s.tileDeltas);this.resettleHumans(l),this.animals.resettle(),c.terrainDelta=s,this.log(`god_power`,rv(this.rng,iv.god[e]));break}}this.res.faith-=r.cost;let l={id:this.nextEffectId++,type:e,x:t,y:i.surfaceY(t,n),z:n,radius:s,startedAt:this.simTime,duration:r.duration};return this.effects.push(l),c.effect={...l},c}resettleHumans(e){let t=this.map;for(let n of this.humans){if(!t.isWalkableWorld(n.x,n.z)){let e=t.tileOf(n.x,n.z),r=t.nearestWalkable(e.x,e.z,32)??t.nearestWalkable(this.centerTileX,this.centerTileZ,64);r&&(n.x=r.x*t.tileSize,n.z=r.z*t.tileSize)}n.safeX=n.x,n.safeZ=n.z,n.y=t.surfaceY(n.x,n.z),e&&(n.activity===`walking`||n.activity===`carrying`)&&(n.path=[],n.pathPos=0,n.activity=`idle`,n.intent=`idle`,n.timer=.2)}}getHumans(){return this.humans.map(mv)}getAnimals(){return this.animals.render()}getChronicle(){return this.chronicle.copy()}getActiveEffects(){return this.effects.map(e=>({...e}))}isWalkableTile(e,t){return this.map.isWalkable(e,t)}isWaterTile(e,t){return this.map.isWater(e,t)}isBridgeTile(e,t){return this.map.isBridge(e,t)}getSnapshot(){return{tick:this._tick,simTime:this.simTime,year:this._year,day:this._day,totalDays:this.totalDays,timeScale:this._timeScale,era:this._era,resources:{...this.res},population:this.population,populationCap:this.populationCap,humans:this.humans.map(mv),animals:this.animals.render(),animalCount:this.animals.count(),chronicle:this.chronicle.copy(),effects:this.effects.map(e=>({...e})),rainBoostRemaining:this.rainBoost,season:this.getSeason()}}log(e,t){this.chronicle.add(this._year,this._day,e,t)}collectPois(){let e=this.map,t=this.layout,n=e.width,r=(e,t)=>t*n+e,i=t.centerTile.x,a=t.centerTile.z,o=e.nearestWalkable(i,a,48);if(!o)throw Error(`AstroSimulation: settlement has no walkable plaza or land`);this.reach=e.reachableFrom(o.x,o.z,44);let s=e=>this.reach[e]===1,c=[],l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=[];for(let n=t.plaza.z;n<t.plaza.z+t.plaza.depth;n++)for(let i=t.plaza.x;i<t.plaza.x+t.plaza.width;i++)e.isWalkable(i,n)&&s(r(i,n))&&c.push(r(i,n));c.length||c.push(r(o.x,o.z));for(let n of t.lots)if(n.buildingType===`farm`){let t=n.footprint;for(let n=t.z;n<t.z+t.depth;n++)for(let i=t.x;i<t.x+t.width;i++)e.isWalkable(i,n)&&s(r(i,n))&&u.push(r(i,n))}else if(e.isWalkable(n.doorTile.x,n.doorTile.z)&&s(r(n.doorTile.x,n.doorTile.z))){let e=r(n.doorTile.x,n.doorTile.z);l.push(e),(n.buildingType===`granary`||n.buildingType===`hall`)&&g.push(e)}for(let n of t.docks)e.isWalkable(n.accessTile.x,n.accessTile.z)&&s(r(n.accessTile.x,n.accessTile.z))&&d.push(r(n.accessTile.x,n.accessTile.z));let _=t.grid;for(let t=0;t<_.occupancyMask.length;t++){let r=_.occupancyMask[t];if(!(r&(X.ROAD|X.BRIDGE))||!s(t))continue;let i=t%n,a=(t-i)/n;e.isWalkable(i,a)&&(f.push(t),r&X.BRIDGE&&e.isBridge(i,a)&&p.push(t))}for(let t=Math.max(1,a-36);t<=Math.min(e.depth-2,a+36);t++)for(let o=Math.max(1,i-36);o<=Math.min(n-2,i+36);o++){let n=r(o,t);if(!s(n)||!e.isDry(o,t))continue;let c=Math.hypot(o-i,t-a);e.isWater(o+1,t)||e.isWater(o-1,t)||e.isWater(o,t+1)||e.isWater(o,t-1)?(o+t)%2==0&&m.push(n):c>=13&&(o+2*t)%3==0&&h.push(n)}let v=e=>e.filter(s),y=[];for(let t of this.sites.woodSites){let i=t%n,a=Math.floor(t/n);for(let t=-3;t<=3;t++)for(let n=-3;n<=3;n++){let o=i+n,c=a+t,l=r(o,c);e.isWalkable(o,c)&&s(l)&&y.push(l)}}return{plaza:c,doors:l,farms:u,docks:d,roads:f,groves:y,meadows:v(this.sites.meadows).filter((e,t)=>t%3==0),bridges:p,shore:m,far:h,storage:g.length?g:c}}startTileFor(e,t){let n=this.pois,r=e=>e.length?e[t.nextInt(0,e.length-1)]:-1,i=t.nextFloat(),a=-1;switch(e){case`bonde`:a=r(i<.7?n.farms:n.doors);break;case`samler`:a=r(i<.4?n.meadows:i<.7?n.roads:n.doors);break;case`bygger`:a=r(i<.6?n.doors:n.roads);break;case`utforsker`:a=r(i<.35?n.bridges:i<.65?n.shore:n.roads)}return a<0&&(a=r(n.doors)),a<0&&(a=r(n.roads)),a<0?n.plaza[0]:a}spawnHumanAtIndex(e,t){let n=this.map.width,r=this.nextHumanId,i=dv(r),a=e<0?this.startTileFor(i,t):e,o=a%n,s=Math.floor(a/n);if(!this.map.isWalkable(o,s)){let e=this.map.nearestWalkable(o,s,48)??this.map.nearestWalkable(this.centerTileX,this.centerTileZ,64);o=e.x,s=e.z,a=s*n+o}let c=this.pois.doors.length?this.pois.doors:this.pois.plaza,l=c[(r-1)%c.length];this.nextHumanId++;let u=pv(r,i,o,s,l,this.map,t);return i===`bonde`&&this.pois.farms.includes(a)&&(u.activity=`working`,u.intent=`work`,u.timer=t.nextRange(1,6)),this.humans.push(u),u}planNext(e){let t=this.map,n=t.width,r=t.tileOf(e.x,e.z);for(let i=0;i<3;i++){let i=gv(e,this.pois,this.aiRng);if(i.goal<0){e.intent=i.intent,e.goal=-1,this.arrive(e);return}let a=t.findPath(r.x,r.z,i.goal%n,Math.floor(i.goal/n));if(a){if(e.goal=i.goal,e.intent=i.intent,e.path=a,e.pathPos=0,!a.length){this.arrive(e);return}e.activity=e.carrying?`carrying`:`walking`;return}}e.intent=`idle`,e.activity=`idle`,e.timer=1+this.aiRng.nextFloat()}arrive(e){let t=this.aiRng;switch(e.path=[],e.pathPos=0,e.intent){case`work`:e.activity=`working`,e.timer=t.nextRange(8,16);break;case`visit`:e.activity=`working`,e.timer=t.nextRange(6,12);break;case`deliver`:e.carrying=!1,e.activity=`idle`,e.timer=t.nextRange(.6,1.4),e.mood=wv(e.mood+.02);break;case`rest`:e.activity=`resting`,e.timer=t.nextRange(5,11);break;case`explore`:e.activity=`idle`,e.timer=t.nextRange(1.5,3.5);break;case`idle`:e.activity=`idle`,e.timer=t.nextRange(1,2.5)}}updateHuman(e,t){if(e.blessed>0&&(e.blessed=Math.max(0,e.blessed-t/20)),e.activity===`walking`||e.activity===`carrying`){if(_v(e,this.map,t)){let t=this.map.tileOf(e.x,e.z);t.z*this.map.width+t.x===e.goal?this.arrive(e):(e.activity=`idle`,e.intent=`idle`,e.timer=.3)}}else e.timer-=t,e.energy=e.activity===`resting`?wv(e.energy+.12*t):e.activity===`working`?wv(e.energy-.006*t):wv(e.energy+.01*t),e.timer<=0&&(e.activity===`working`&&e.intent===`work`&&(e.carrying=!0),this.planNext(e))}dailyUpdate(){this.totalDays++,this._day++,this._day>H0&&(this._day=1,this._year++);let e=z0(this._day);e!==this.seasonIdx&&(this.seasonIdx=e,this.logSeason(M0[e]));let t=I0(M0[this.seasonIdx]),n=G0[this._era],r=this.rainBoost>0?ev:1,i=0,a=0,o=0,s=Y0;for(let e of this.humans){let c=(.55+.45*(e.energy+e.mood)*.5)*n,l=q0[e.role];i+=l.food*c*r*t.foodMult,a+=l.wood*c*t.woodMult,o+=l.stone*c,s+=l.faith*c}let c=this.population*J0,l=this.res.food+i,u=c>0?Math.min(1,l/c):1;this.res.food=Math.max(0,l-c),this.res.wood+=a,this.res.stone+=o,this.res.faith=Math.min(250,this.res.faith+s),this.yearTotals.food+=i-c,this.yearTotals.wood+=a,this.yearTotals.stone+=o,this.rainBoost>0&&this.rainBoost--;let d=wv(this.res.food/Math.max(1,c*10));for(let e of this.humans){e.food=wv(e.food-.2+.3*u);let n=.25+.35*e.food+.2*e.energy+.15*d+.25*e.blessed+(e.activity===`resting`?t.restMoodBonus:0);e.mood=wv(e.mood+(n-e.mood)*.1)}if(this.daysSinceBirth++,this.daysSinceBirth>=K0[this._era]&&this.population<this.populationCap&&this.res.food>=this.population*.6+12){this.daysSinceBirth=0,this.res.food-=6;let e=[...this.pois.plaza,...this.pois.doors];this.spawnHumanAtIndex(e[this.rng.nextInt(0,e.length-1)],this.rng)}this.checkMilestones(),this.wildlifeChronicle(),this._day===30&&this.seasonReport(),this.checkEraProgress()}wildlifeChronicle(){let e=this.totalDays,t=iv.wildlife;if(e===3&&this.animals.count(`sheep`))this.log(`settlement`,rv(this.rng,t.sheep));else if(e===7&&this.animals.count(`deer`))this.log(`settlement`,rv(this.rng,t.deer));else if(e===12&&this.animals.count(`bird`))this.log(`settlement`,rv(this.rng,t.birds));else if(e>12&&e%75==0){let e=[...t.sheep,...t.deer,...t.birds];this.log(`settlement`,rv(this.rng,e))}}checkMilestones(){for(;this.milestoneIdx<Sv.length&&this.population>=Sv[this.milestoneIdx];)this.log(`population`,rv(this.rng,iv.population(Sv[this.milestoneIdx]))),this.milestoneIdx++}seasonReport(){let e=this.yearTotals,t=Math.max(1,this.population);e.food>t*3?this.log(`harvest`,rv(this.rng,this.layout.docks.length&&this.rng.chance(.4)?iv.fishing:iv.harvestGood)):e.wood>t*4?this.log(`harvest`,rv(this.rng,iv.forestry)):e.stone>t*3?this.log(`harvest`,rv(this.rng,iv.quarry)):e.food<0&&this.log(`harvest`,rv(this.rng,iv.leanSeason)),this.yearTotals={food:0,wood:0,stone:0}}};function Dv(e){return new Ev(e)}var Ov=[{id:`nordfjord`,nameNb:`Nordfjord`,regionNb:`Norge`,lat:62.5,lon:7.1,biome:`nordic_fjord`,unlocked:!0,isHome:!0,descriptionNb:`Hjemmeøya vår: dype fjorder, grønne enger og bratte fjell. Her tenner de første bosetterne bålet.`},{id:`alps`,nameNb:`Alpene`,regionNb:`Sentral-Europa`,lat:46.5,lon:8,biome:`alpine_peaks`,unlocked:!1,isHome:!1,descriptionNb:`Høye tinder, brede daler og klare innsjøer. Et landskap for fjellfolk og seterliv.`},{id:`sahara`,nameNb:`Sahara-oasen`,regionNb:`Nord-Afrika`,lat:23.8,lon:11.2,biome:`desert_oasis`,unlocked:!1,isHome:!1,descriptionNb:`Gylne sanddyner rundt en grønn oase med palmer og kildevann, der hvert dråpe teller.`},{id:`kyoto`,nameNb:`Kyoto-bukta`,regionNb:`Øst-Asia`,lat:35,lon:135.7,biome:`temperate_bay`,unlocked:!1,isHome:!1,descriptionNb:`En mild bukt med skogkledde åser, risterrasser og rolige fiskevær.`},{id:`patagonia`,nameNb:`Patagonia`,regionNb:`Sør-Amerika`,lat:-50.9,lon:-73,biome:`subpolar_steppe`,unlocked:!1,isHome:!1,descriptionNb:`Vindfull steppe under store himler, med isbreer i vest og lange horisonter.`}],kv=[`stone`,`medieval`,`modern`],Av={stone:`Steinalder`,medieval:`Middelalder`,modern:`Moderne`},jv=[0,1,2,4],Mv=[`pointer`,`spawn_humans`,`bless`,`rain`,`raise_land`,`lower_land`],Nv={pointer:`Peiker`,spawn_humans:`Skap mennesker`,bless:`Velsignelse`,rain:`Regnskur`,raise_land:`Hev land`,lower_land:`Senk land`},Pv={pointer:`Panorer og se deg rundt`,spawn_humans:`Sett ut nye mennesker`,bless:`Gi folket ditt fremgang`,rain:`La det regne over landet`,raise_land:`Løft terrenget`,lower_land:`Senk terrenget`},Fv={pointer:0,spawn_humans:10,bless:15,rain:20,raise_land:5,lower_land:5},Iv=`\xA0`,Lv=e=>Number.isFinite(e)?Math.trunc(e):0;function Rv(e,t){return`År `+Lv(e)+` · Dag `+Lv(t)}function zv(e){if(!Number.isFinite(e))return`–`;let t=Math.round(e),n=String(Math.abs(t)).replace(/\B(?=(\d{3})+(?!\d))/g,Iv);return(t<0?`−`:``)+n}function Bv(e){let t=Math.round(e*10)/10;return(Number.isInteger(t)?String(t):t.toFixed(1)).replace(`.`,`,`)}function Vv(e){if(!Number.isFinite(e))return`–`;let t=Math.abs(e),n=e<0?`−`:``;return t<1e4?zv(e):t<999950?n+Bv(t/1e3)+`k`:t<99995e4?n+Bv(t/1e6)+`\xA0mill.`:n+Bv(t/1e9)+`\xA0mrd.`}function Hv(e){let t=Number.isFinite(e)?(e%24+24)%24:0,n=Math.round(t*60);n>=1440&&(n=0);let r=Math.floor(n/60),i=n%60;return String(r).padStart(2,`0`)+`:`+String(i).padStart(2,`0`)}function Uv(e){return!Number.isFinite(e)||e<=0?`Gratis`:zv(e)+` tro`}function Wv(e){return e===0?`Pause`:e+`×`}function Gv(e,t){return!(t>0)||e>=t}function Kv(e,t=40){let n=e.map((e,t)=>({e,i:t}));return n.sort((e,t)=>Lv(t.e.year)-Lv(e.e.year)||Lv(t.e.day)-Lv(e.e.day)||t.i-e.i),n.slice(0,Math.max(0,t)).map(e=>e.e)}function qv(e){let t=e[0];return e.length+`|`+(t?String(t.id??``)+`|`+t.year+`|`+t.day+`|`+t.text:``)}var Jv=e=>String(Math.round(e*10)/10);function Yv(){let e=(e,t,n)=>{let r=e*Math.PI/180,i=12+t*Math.sin(r)+n*Math.cos(r),a=12-t*Math.cos(r)+n*Math.sin(r);return Jv(i)+` `+Jv(a)},t=``;for(let n=0;n<6;n++){let r=n*60;t+=`<path d="M12 12L`+e(r,9,0)+`"/>`,t+=`<path d="M`+e(r,7.4,-2.3)+`L`+e(r,5.4,0)+`L`+e(r,7.4,2.3)+`"/>`}return t}var Xv={population:`<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.3 2.8-5.2 5.5-5.2s4.9 1.9 5.5 5.2"/><path d="M15.5 5.2a3 3 0 0 1 0 5.6"/><path d="M17.3 14.5c1.8.7 2.8 2.3 3.2 5"/>`,food:`<path d="M12 21V7.5"/><path d="M12 8c-2.1-.3-3.4-1.8-3.4-4 2.1.3 3.4 1.8 3.4 4z"/><path d="M12 8c2.1-.3 3.4-1.8 3.4-4-2.1.3-3.4 1.8-3.4 4z"/><path d="M12 13c-2.3-.2-3.9-1.7-4.1-4 2.3.2 3.9 1.7 4.1 4z"/><path d="M12 13c2.3-.2 3.9-1.7 4.1-4-2.3.2-3.9 1.7-4.1 4z"/><path d="M12 18c-2.3-.2-3.9-1.7-4.1-4 2.3.2 3.9 1.7 4.1 4z"/><path d="M12 18c2.3-.2 3.9-1.7 4.1-4-2.3.2-3.9 1.7-4.1 4z"/>`,wood:`<path d="M12 3 7.2 9.6h2.9L6 15.6h12l-4.1-6h2.9z"/><path d="M12 15.6V21"/><path d="M9.5 21h5"/>`,stone:`<path d="M4.5 18 6.6 11l4.1-4.6 5.1 1.1 3.6 4.6.4 5.6-2.9 1.8H7.2z"/><path d="m10.7 6.4 1 4.6 3.6 1.5"/><path d="M11.7 11 9.4 15"/>`,faith:`<path d="M11 3.5c.6 4 2.3 5.8 6.3 6.4-4 .6-5.7 2.3-6.3 6.3-.6-4-2.3-5.7-6.3-6.3 4-.6 5.7-2.4 6.3-6.4z"/><path d="M18.2 15.2v5"/><path d="M15.7 17.7h5"/>`,era_stone:`<path d="M8 20.5V8.6C8 5.5 9.8 3 12 3s4 2.5 4 5.6v11.9"/><path d="M5 20.5h14"/><path d="M12 7.5v8.5"/><path d="m12 10.3 2-2"/><path d="m12 13.2-2 2"/>`,era_medieval:`<path d="M5 20.5V9h2.5v2h3V9h3v2h3V9H19v11.5"/><path d="M10 20.5v-3.8a2 2 0 0 1 4 0v3.8"/><path d="M3.5 20.5h17"/><path d="M12 9V4.5l2.6 1.1L12 6.7"/>`,era_modern:`<path d="M3.5 20.5h17"/><path d="M5 20.5v-9h5v9"/><path d="M10 20.5V4.5h6v16"/><path d="M16 20.5v-7.5h3.5v7.5"/><path d="M12.2 8h1.6"/><path d="M12.2 11h1.6"/><path d="M12.2 14h1.6"/><path d="M7 14.5h1"/><path d="M7 17h1"/>`,era_auto:`<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v3.8h-3.8"/><path d="M12 8.5v3.5l2.3 1.6"/>`,pause:`<rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/>`,play:`<path d="M8 5.6v12.8a.8.8 0 0 0 1.2.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4A.8.8 0 0 0 8 5.6z"/>`,fast:`<path d="M3.8 6.6v10.8a.6.6 0 0 0 .95.5L12 12.5a.6.6 0 0 0 0-1L4.75 6.1a.6.6 0 0 0-.95.5z"/><path d="M12.3 6.6v10.8a.6.6 0 0 0 .95.5L20.5 12.5a.6.6 0 0 0 0-1l-7.25-5.4a.6.6 0 0 0-.95.5z"/>`,fastest:`<path d="m3.5 7 5 5-5 5"/><path d="m10 7 5 5-5 5"/><path d="m16.5 7 4.5 5-4.5 5"/>`,pointer:`<path d="M5.5 4.2 19 9.9l-5.7 1.9-2.4 6.2z"/><path d="m13.3 11.8 5.4 5.4"/>`,spawn_humans:`<circle cx="10" cy="7.5" r="3.4"/><path d="M3.5 20c.7-3.8 3.3-6 6.5-6 1.5 0 2.9.5 4 1.4"/><path d="M18 14v6"/><path d="M15 17h6"/>`,bless:`<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2.3"/><path d="M12 18.7V21"/><path d="M3 12h2.3"/><path d="M18.7 12H21"/><path d="m5.6 5.6 1.6 1.6"/><path d="m16.8 16.8 1.6 1.6"/><path d="m5.6 18.4 1.6-1.6"/><path d="m16.8 7.2 1.6-1.6"/>`,rain:`<path d="M7.4 14.5h9.4a3.4 3.4 0 0 0 .5-6.8 5.4 5.4 0 0 0-10.4 1.1 2.9 2.9 0 0 0 .5 5.7z"/><path d="m8.5 17.5-1 2.5"/><path d="m12.5 17.5-1 2.5"/><path d="m16.5 17.5-1 2.5"/>`,raise_land:`<path d="M2.5 20.5h19l-6.6-8.2-2.8 3.3-4.2-6.1z"/><path d="M17.5 9V3.2"/><path d="m15 5.6 2.5-2.4L20 5.6"/>`,lower_land:`<path d="M2.5 13.5h4l3 5h5l3-5h4"/><path d="M12 3v8"/><path d="M9.5 8.6 12 11l2.5-2.4"/>`,chronicle:`<path d="M12 6.6C10.5 5.4 8.3 4.6 4 4.6v13c4.3 0 6.5.8 8 2 1.5-1.2 3.7-2 8-2v-13c-4.3 0-6.5.8-8 2z"/><path d="M12 6.6v13"/>`,sound_on:`<path d="M4 9.5h3l4.5-4v13L7 14.5H4z"/><path d="M15 9.2a4 4 0 0 1 0 5.6"/><path d="M17.6 6.6a7.6 7.6 0 0 1 0 10.8"/>`,sound_off:`<path d="M4 9.5h3l4.5-4v13L7 14.5H4z"/><path d="m15.5 9.5 5 5"/><path d="m20.5 9.5-5 5"/>`,menu:`<path d="M4.5 7h15"/><path d="M4.5 12h15"/><path d="M4.5 17h15"/>`,close:`<path d="M6.5 6.5 17.5 17.5"/><path d="M17.5 6.5 6.5 17.5"/>`,chevron_up:`<path d="m6 14.5 6-6 6 6"/>`,chevron_down:`<path d="m6 9.5 6 6 6-6"/>`,new_world:`<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5S9.7 5.8 12 3.5z"/>`,focus:`<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2.5v3"/><path d="M12 18.5v3"/><path d="M2.5 12h3"/><path d="M18.5 12h3"/>`,time:`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`,stats:`<path d="M3 20.5h18"/><path d="M6 17v-5"/><path d="M10.5 17V7"/><path d="M15 17v-7.5"/><path d="M19.5 17V4.5"/>`,era:`<path d="M12 3.5 20 8l-8 4.5L4 8z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16 8 4.5 8-4.5"/>`,lock:`<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.4v2"/>`,globe:`<circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2"/><path d="M12 3.4c2.4 2.4 3.6 5.3 3.6 8.6s-1.2 6.2-3.6 8.6c-2.4-2.4-3.6-5.3-3.6-8.6S9.6 5.8 12 3.4z"/><path d="M5.1 7.6c4.2 1.5 9.6 1.5 13.8 0"/><path d="M5.1 16.4c4.2-1.5 9.6-1.5 13.8 0"/>`,island:`<path d="M3.5 16.6 9 8.2l3.3 4.7 2.2-2.9 6 6.6z"/><circle cx="17.6" cy="5.8" r="1.6"/><path d="M3 19.9c1.5 0 1.5-1.1 3-1.1s1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1"/>`,seasonSpring:`<circle cx="12" cy="9.5" r="1.5"/><circle cx="12" cy="5.1" r="2.3"/><circle cx="16.2" cy="8.1" r="2.3"/><circle cx="14.6" cy="13.1" r="2.3"/><circle cx="9.4" cy="13.1" r="2.3"/><circle cx="7.8" cy="8.1" r="2.3"/><path d="M12 15.6V21.5"/><path d="M12 19.2c2.4 0 3.8-1 4.2-3-2.4 0-3.8 1-4.2 3z"/>`,seasonSummer:`<circle cx="12" cy="12" r="3.9"/><path d="M12 2.6v2.3"/><path d="M12 19.1v2.3"/><path d="M2.6 12h2.3"/><path d="M19.1 12h2.3"/><path d="m5.4 5.4 1.6 1.6"/><path d="m17 17 1.6 1.6"/><path d="m5.4 18.6 1.6-1.6"/><path d="m17 7 1.6-1.6"/>`,seasonAutumn:`<path d="M4.5 19.5C4 11 8.5 5 19.5 4.5c.4 10-4.6 15.4-15 15z"/><path d="M4.5 19.5 16 8"/><path d="M4.5 19.5 3 21"/><path d="M9 15h2.8"/><path d="M9 15v-2.8"/><path d="M12.4 11.6h2.2"/><path d="M12.4 11.6V9.4"/>`,seasonWinter:Yv()};Object.keys(Xv);var Zv={population:`population`,food:`food`,wood:`wood`,stone:`stone`,faith:`faith`},Qv={stone:`era_stone`,medieval:`era_medieval`,modern:`era_modern`},$v={pointer:`pointer`,spawn_humans:`spawn_humans`,bless:`bless`,rain:`rain`,raise_land:`raise_land`,lower_land:`lower_land`},ey={spring:`seasonSpring`,summer:`seasonSummer`,autumn:`seasonAutumn`,winter:`seasonWinter`},ty={surface:`globe`,globe:`island`},ny={0:`pause`,1:`play`,2:`fast`,4:`fastest`};function ry(e,t={}){let n=`astro-ui-svg`+(t.className?` `+t.className:``),r=t.size!==void 0&&Number.isFinite(t.size)?` width="`+t.size+`" height="`+t.size+`"`:``;return`<svg class="`+n+`" data-icon="`+e+`" viewBox="0 0 24 24"`+r+` fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">`+Xv[e]+`</svg>`}var iy=[`spring`,`summer`,`autumn`,`winter`],ay={spring:`Vår`,summer:`Sommer`,autumn:`Høst`,winter:`Vinter`};function oy(e){return typeof e==`string`&&iy.includes(e)}function sy(e){return oy(e)?ay[e]:ay.summer}function cy(e){return iy[((oy(e)?iy.indexOf(e):1)+1)%iy.length]}function ly(){return{year:1,day:1,era:`stone`,eraOverride:null,resources:{population:0,food:0,wood:0,stone:0,faith:0},speed:1,activePower:`pointer`,powerCosts:{...Fv},chronicle:[],timeOfDayHours:10,muted:!1,showStats:!1,stats:null,newWorldBusy:!1,viewMode:`surface`,season:`summer`,seasonLabel:`Sommer`,selectedSite:null}}function uy(e,t){let{resources:n,powerCosts:r,...i}=t,a={...e,...i,resources:n?{...e.resources,...n}:e.resources,powerCosts:r?{...e.powerCosts,...r}:e.powerCosts};return t.season!==void 0&&!t.seasonLabel?{...a,seasonLabel:sy(t.season)}:a}var dy=`astro-ui-styles`,fy=`
.astro-ui {
  /* ---- Designsystem: varm nordisk skiferglass + rav ---- */
  --aui-glass: rgba(16, 20, 28, 0.74);
  --aui-glass-strong: rgba(14, 18, 25, 0.84);
  --aui-glass-solid: rgb(24, 28, 37);
  --aui-glass-solid-strong: rgb(19, 23, 31);
  --aui-blur: blur(18px) saturate(150%);
  --aui-edge: rgba(255, 245, 224, 0.14);
  --aui-edge-strong: rgba(255, 245, 224, 0.24);
  --aui-spec: inset 0 1px 0 rgba(255, 248, 232, 0.12);
  --aui-shadow: 0 10px 30px -12px rgba(4, 6, 10, 0.65), 0 2px 6px rgba(4, 6, 10, 0.28);
  --aui-fg: #f7f1e6;
  --aui-dim: #c9c0b0;
  --aui-mute: #9a9385;
  --aui-gold: #e5b567;
  --aui-gold-hi: #f3ce88;
  --aui-gold-ink: #2a1d08;
  --aui-gold-bg: rgba(229, 181, 103, 0.16);
  --aui-gold-bg-strong: rgba(229, 181, 103, 0.26);
  --aui-glow: 0 0 0 1px rgba(243, 206, 136, 0.55), 0 0 18px -2px rgba(229, 181, 103, 0.55), inset 0 1px 0 rgba(255, 236, 196, 0.28);
  --aui-good: #a6dcae;
  --aui-bad: #f2a083;
  --aui-warn: #f0aa5c;
  --aui-text-shadow: 0 1px 2px rgba(5, 7, 12, 0.55), 0 0 10px rgba(5, 7, 12, 0.25);
  --aui-radius: 16px;
  --aui-radius-sm: 11px;
  --aui-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --aui-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
  --aui-dur: 260ms;
  /* Bakoverkompatible aliaser */
  --aui-bg: var(--aui-glass);
  --aui-bg-strong: var(--aui-glass-strong);
  --aui-line: var(--aui-edge);
  --aui-accent: var(--aui-gold);
  --aui-accent-bg: var(--aui-gold-bg);
  --aui-safe-t: max(8px, env(safe-area-inset-top, 0px));
  --aui-safe-r: max(10px, env(safe-area-inset-right, 0px));
  --aui-safe-b: max(8px, env(safe-area-inset-bottom, 0px));
  --aui-safe-l: max(10px, env(safe-area-inset-left, 0px));
  position: absolute;
  inset: 0;
  z-index: 10;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  padding: var(--aui-safe-t) var(--aui-safe-r) var(--aui-safe-b) var(--aui-safe-l);
  pointer-events: none !important; /* 3D-verdenen får alle trykk i mellomrommene */
  color: var(--aui-fg);
  font: 500 13px/1.3 system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  letter-spacing: 0.005em;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.astro-ui *, .astro-ui *::before, .astro-ui *::after { box-sizing: border-box; }
.astro-ui [hidden] { display: none !important; }

/* ---------- Ikoner ---------- */
.astro-ui-icon { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; width: 1.15em; height: 1.15em; line-height: 0; }
.astro-ui-svg { display: block; width: 100%; height: 100%; overflow: visible; }

/* Kun faktiske kontroller/paneler tar imot pekerhendelser. */
.astro-ui-top, .astro-ui-bottom, .astro-ui-top-right, .astro-ui-top-right-row, .astro-ui-tools { pointer-events: none; }
.astro-ui-ctl, .astro-ui-panel, .astro-ui-scroll {
  pointer-events: auto;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}

/* ---------- Glassflater ---------- */
.astro-ui-panel, .astro-ui-pill {
  background: var(--aui-glass);
  background-image: linear-gradient(180deg, rgba(255, 246, 228, 0.06), rgba(255, 246, 228, 0) 42%);
  border: 1px solid var(--aui-edge);
  border-radius: var(--aui-radius);
  -webkit-backdrop-filter: var(--aui-blur);
  backdrop-filter: var(--aui-blur);
  box-shadow: var(--aui-spec), var(--aui-shadow);
}
@supports not ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
  .astro-ui-panel, .astro-ui-pill, .astro-ui-stats, .astro-ui-chronicle-list { background-color: var(--aui-glass-solid); }
  .astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn { background-color: var(--aui-glass-solid); }
  .astro-ui-globe { background-color: var(--aui-glass-solid-strong); }
  .astro-ui-menu { background-color: var(--aui-glass-solid-strong); }
}

.astro-ui button {
  appearance: none;
  -webkit-appearance: none;
  margin: 0;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
  min-width: 44px;
  min-height: 44px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--aui-dur) var(--aui-ease), color var(--aui-dur) var(--aui-ease),
    border-color var(--aui-dur) var(--aui-ease), box-shadow var(--aui-dur) var(--aui-ease),
    transform 320ms var(--aui-spring), opacity var(--aui-dur) var(--aui-ease);
}
.astro-ui button:active:not(:disabled) { transform: scale(0.95); transition-duration: 90ms; }
.astro-ui button:focus { outline: none; }
.astro-ui button:focus-visible, .astro-ui input:focus-visible {
  outline: 2px solid var(--aui-gold-hi);
  outline-offset: 2px;
  box-shadow: 0 0 0 5px rgba(229, 181, 103, 0.22);
}
.astro-ui button:disabled { opacity: 0.55; cursor: progress; }

/* ---------- Topplinje ---------- */
.astro-ui-top {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  grid-template-areas: "date res tools right";
  align-items: start;
  gap: 8px;
}
.astro-ui-date {
  grid-area: date;
  justify-self: start;
  max-width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 5px 6px 5px 14px;
  border-radius: 999px;
  white-space: nowrap;
  pointer-events: none;
}
.astro-ui-date-text {
  font-variant-numeric: tabular-nums;
  font-weight: 650;
  font-size: 14px;
  letter-spacing: 0.01em;
  text-shadow: var(--aui-text-shadow);
}
.astro-ui-era {
  --era: var(--aui-gold);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px 0 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--era);
  background: rgba(229, 181, 103, 0.14);
  border: 1px solid rgba(255, 245, 224, 0.2);
  background: color-mix(in srgb, var(--era) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--era) 42%, transparent);
  transition: color 600ms var(--aui-ease), background-color 600ms var(--aui-ease), border-color 600ms var(--aui-ease);
}
.astro-ui-era .astro-ui-icon { width: 15px; height: 15px; }
.astro-ui-era[data-era="stone"] { --era: #e2c497; }
.astro-ui-era[data-era="medieval"] { --era: #b4d4a2; }
.astro-ui-era[data-era="modern"] { --era: #a9cdf0; }

.astro-ui-res {
  grid-area: res;
  display: flex;
  gap: 6px;
  align-items: center;
  min-height: 44px;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  pointer-events: none;
}
.astro-ui-res::-webkit-scrollbar { display: none; }
.astro-ui-res-pill {
  --tone: var(--aui-gold);
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px 0 9px;
  border-radius: 999px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  font-weight: 650;
  pointer-events: auto;
}
.astro-ui-res-pill:first-child { margin-left: auto; }
.astro-ui-res-pill:last-child { margin-right: auto; }
.astro-ui-res-pill[data-resource="population"] { --tone: #f0d9b0; }
.astro-ui-res-pill[data-resource="food"] { --tone: #ecc26a; }
.astro-ui-res-pill[data-resource="wood"] { --tone: #a9cf94; }
.astro-ui-res-pill[data-resource="stone"] { --tone: #c3c8d2; }
.astro-ui-res-pill[data-resource="faith"] { --tone: #f3ce88; }
.astro-ui-res-icon { width: 17px; height: 17px; color: var(--tone); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--tone) 35%, transparent)); }
.astro-ui-res-label { display: none; color: var(--aui-dim); font-weight: 500; font-size: 12px; }
.astro-ui-res-value { min-width: 2ch; text-align: right; font-size: 13.5px; text-shadow: var(--aui-text-shadow); }

.astro-ui-top-right { grid-area: right; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; position: relative; }
.astro-ui-top-right-row { display: flex; gap: 6px; }
.astro-ui-speed { display: flex; align-items: center; gap: 2px; padding: 0 3px; border-radius: 999px; }
.astro-ui-speed button {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 44px;
  padding: 0 9px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  color: var(--aui-dim);
}
/* Myk «perle» bak valgt hastighet som spretter inn. */
.astro-ui-speed button::before {
  content: "";
  position: absolute;
  inset: 5px 1px;
  z-index: -1;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold));
  box-shadow: var(--aui-glow);
  opacity: 0;
  transform: scale(0.7);
  transition: opacity var(--aui-dur) var(--aui-ease), transform 380ms var(--aui-spring);
}
.astro-ui-speed-icon { width: 14px; height: 14px; }
.astro-ui-speed button.is-pause .astro-ui-speed-icon { width: 16px; height: 16px; }
.astro-ui-speed button.is-active { color: var(--aui-gold-ink); }
.astro-ui-speed button.is-active::before { opacity: 1; transform: none; }
.astro-ui-speed[data-current-speed="0"] button.is-active { animation: aui-pause-breathe 2.4s var(--aui-ease) infinite; }
.astro-ui-menu-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; color: var(--aui-fg); }
.astro-ui-menu-btn .astro-ui-icon { width: 20px; height: 20px; transition: transform 360ms var(--aui-spring), opacity 200ms var(--aui-ease); }
.astro-ui-menu-icon-close { position: absolute; opacity: 0; transform: rotate(-90deg) scale(0.6); }
.astro-ui-menu-btn[aria-expanded="true"] { color: var(--aui-gold-ink); background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold)); border-color: transparent; box-shadow: var(--aui-glow); }
.astro-ui-menu-btn[aria-expanded="true"] .astro-ui-menu-icon-open { opacity: 0; transform: rotate(90deg) scale(0.6); }
.astro-ui-menu-btn[aria-expanded="true"] .astro-ui-menu-icon-close { opacity: 1; transform: none; }

.astro-ui-stats {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--aui-dim);
  background: var(--aui-glass);
  border: 1px solid var(--aui-edge);
  -webkit-backdrop-filter: var(--aui-blur);
  backdrop-filter: var(--aui-blur);
  pointer-events: none;
}
.astro-ui-stats .is-warn { color: var(--aui-warn); }

/* ---------- Meny / popover ---------- */
.astro-ui-menu {
  position: absolute;
  top: 52px;
  right: 0;
  width: min(340px, calc(100vw - 20px));
  max-height: calc(100vh - 130px);
  max-height: calc(100dvh - 130px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 245, 224, 0.2) transparent;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background-color: var(--aui-glass-strong);
  border-radius: 20px;
  transform-origin: top right;
  animation: aui-pop-in 300ms var(--aui-ease) both;
  z-index: 3;
}
.astro-ui-menu-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: -4px -6px -4px 0; }
.astro-ui-menu-title { font-size: 11.5px; font-weight: 700; color: var(--aui-gold-hi); text-transform: uppercase; letter-spacing: 0.12em; }
.astro-ui-menu-close { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; color: var(--aui-dim); }
.astro-ui-menu-close .astro-ui-icon { width: 18px; height: 18px; }
.astro-ui-field { display: flex; flex-direction: column; gap: 6px; }
.astro-ui-field-head { display: flex; justify-content: space-between; align-items: center; color: var(--aui-dim); font-size: 12.5px; font-weight: 600; }
.astro-ui-field-title { display: inline-flex; align-items: center; gap: 7px; }
.astro-ui-field-title .astro-ui-icon { width: 16px; height: 16px; color: var(--aui-gold); }
.astro-ui-time-value {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 15px;
  color: var(--aui-fg);
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(255, 245, 224, 0.07);
}
.astro-ui-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  min-height: 44px;
  margin: 0;
  background: transparent;
  accent-color: var(--aui-gold);
  touch-action: pan-y;
  pointer-events: auto;
  cursor: pointer;
}
/* Sporet viser døgnet: natt – morgengry – dag – skumring – natt. */
.astro-ui-slider::-webkit-slider-runnable-track {
  height: 8px;
  border-radius: 999px;
  border: 1px solid var(--aui-edge);
  background: linear-gradient(90deg, #1c2440 0%, #3a3f6b 18%, #e59a6b 27%, #f3ce88 36%, #fbe8bd 50%, #f3ce88 64%, #e08b5d 74%, #3a3f6b 84%, #1c2440 100%);
}
.astro-ui-slider::-moz-range-track {
  height: 8px;
  border-radius: 999px;
  border: 1px solid var(--aui-edge);
  background: linear-gradient(90deg, #1c2440 0%, #3a3f6b 18%, #e59a6b 27%, #f3ce88 36%, #fbe8bd 50%, #f3ce88 64%, #e08b5d 74%, #3a3f6b 84%, #1c2440 100%);
}
.astro-ui-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  margin-top: -9px;
  border-radius: 50%;
  background: #fff8ea;
  border: 3px solid var(--aui-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 12px rgba(229, 181, 103, 0.5);
  transition: transform 220ms var(--aui-spring);
}
.astro-ui-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff8ea;
  border: 3px solid var(--aui-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 12px rgba(229, 181, 103, 0.5);
}
.astro-ui-slider:active::-webkit-slider-thumb { transform: scale(1.15); }
.astro-ui-seg { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.astro-ui-seg button, .astro-ui-menu-action, .astro-ui-switch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 12px;
  border-radius: var(--aui-radius-sm);
  border: 1px solid var(--aui-edge);
  background: rgba(255, 245, 224, 0.05);
  box-shadow: var(--aui-spec);
  font-weight: 600;
  text-align: center;
}
.astro-ui-seg button .astro-ui-icon, .astro-ui-menu-action .astro-ui-icon { width: 17px; height: 17px; color: var(--aui-dim); transition: color var(--aui-dur) var(--aui-ease); }
.astro-ui-seg button.is-active {
  color: var(--aui-gold-hi);
  background: var(--aui-gold-bg);
  border-color: rgba(243, 206, 136, 0.6);
  box-shadow: var(--aui-glow);
  font-weight: 700;
}
.astro-ui-seg button.is-active .astro-ui-icon { color: var(--aui-gold-hi); }
.astro-ui-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.astro-ui-menu-action { font-weight: 650; }
.astro-ui-menu-action.is-busy .astro-ui-icon { animation: aui-spin 1.6s linear infinite; }
.astro-ui-switch { justify-content: space-between; gap: 10px; width: 100%; text-align: left; }
.astro-ui-switch-label { display: inline-flex; align-items: center; gap: 9px; min-width: 0; }
.astro-ui-switch-icon { width: 17px; height: 17px; color: var(--aui-dim); }
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-icon { color: var(--aui-gold-hi); }
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-icon-off,
.astro-ui-switch[aria-checked="false"] .astro-ui-switch-icon-on { display: none; }
.astro-ui-switch-track {
  flex: 0 0 auto;
  position: relative;
  width: 42px;
  height: 26px;
  border-radius: 999px;
  background: rgba(255, 245, 224, 0.16);
  border: 1px solid var(--aui-edge);
  transition: background-color var(--aui-dur) var(--aui-ease), box-shadow var(--aui-dur) var(--aui-ease);
}
.astro-ui-switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff8ea;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  transition: transform 340ms var(--aui-spring);
}
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-track { background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold)); box-shadow: 0 0 12px -2px rgba(229, 181, 103, 0.6); }
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-track::after { transform: translateX(16px); }

/* ---------- Bunn: krønike + gudekrefter ---------- */
.astro-ui-bottom { display: flex; flex-direction: column; align-items: stretch; gap: 8px; }
.astro-ui-chronicle {
  width: 100%;
  max-width: 560px;
  align-self: center;
  display: flex;
  flex-direction: column-reverse; /* Skuffen vokser oppover fra linjen */
  overflow: hidden;
  border-radius: 18px;
  transition: box-shadow 400ms var(--aui-ease), border-color 400ms var(--aui-ease), background-color 400ms var(--aui-ease);
}
.astro-ui-chronicle.is-open { background-color: var(--aui-glass-strong); }
.astro-ui-chronicle-bar {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 0 8px 0 14px;
  text-align: left;
  border-radius: 17px;
}
.astro-ui-chronicle.is-fresh { border-color: rgba(243, 206, 136, 0.55); animation: aui-fresh 1.8s var(--aui-ease) 2; }
.astro-ui-chronicle.is-fresh .astro-ui-chronicle-bar { background: var(--aui-gold-bg); }
.astro-ui-chronicle-icon { width: 18px; height: 18px; color: var(--aui-gold); }
.astro-ui-chronicle-title {
  flex: 0 0 auto;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--aui-gold-hi);
}
.astro-ui-chronicle-latest {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--aui-fg);
  padding-left: 10px;
  border-left: 1px solid var(--aui-edge);
}
.astro-ui-chronicle[data-latest-kind="era"] .astro-ui-chronicle-latest { color: var(--aui-gold-hi); }
.astro-ui-chronicle[data-latest-kind="good"] .astro-ui-chronicle-latest { color: var(--aui-good); }
.astro-ui-chronicle[data-latest-kind="bad"] .astro-ui-chronicle-latest { color: var(--aui-bad); }
.astro-ui-chronicle-chevron {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  color: var(--aui-dim);
  background: rgba(255, 245, 224, 0.06);
  transition: transform 420ms var(--aui-spring), background-color var(--aui-dur) var(--aui-ease);
}
.astro-ui-chronicle-chevron .astro-ui-svg { width: 18px; height: 18px; }
.astro-ui-chronicle.is-open .astro-ui-chronicle-chevron { transform: rotate(180deg); background: var(--aui-gold-bg); color: var(--aui-gold-hi); }
.astro-ui-chronicle-list {
  list-style: none;
  margin: 0;
  padding: 6px 14px 4px;
  max-height: min(46vh, 380px);
  max-height: min(46dvh, 380px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 245, 224, 0.2) transparent;
  -webkit-user-select: text;
  user-select: text;
  opacity: 1;
  visibility: visible;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14px, #000 calc(100% - 10px), transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, #000 14px, #000 calc(100% - 10px), transparent 100%);
  transition: max-height 420ms var(--aui-ease), opacity 280ms var(--aui-ease), padding 420ms var(--aui-ease), visibility 0s linear 0s;
}
/* Lukket skuff: kollapser mykt i stedet for å forsvinne brått (fortsatt skjult for skjermlesere). */
.astro-ui .astro-ui-chronicle-list[hidden] {
  display: block !important;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;
  transition: max-height 340ms var(--aui-ease), opacity 200ms var(--aui-ease), padding 340ms var(--aui-ease), visibility 0s linear 340ms;
}
.astro-ui-chronicle-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 0 9px 20px;
  line-height: 1.45;
}
.astro-ui-chronicle-item + .astro-ui-chronicle-item { border-top: 1px solid rgba(255, 245, 224, 0.07); }
.astro-ui-chronicle-item::before {
  content: "";
  position: absolute;
  left: 3px;
  top: 15px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--aui-mute);
  box-shadow: 0 0 0 3px rgba(255, 245, 224, 0.05);
}
.astro-ui-chronicle-item[data-kind="era"]::before { background: var(--aui-gold-hi); box-shadow: 0 0 10px rgba(243, 206, 136, 0.7); width: 9px; height: 9px; left: 2px; top: 14px; transform: rotate(45deg); border-radius: 2px; }
.astro-ui-chronicle-item[data-kind="good"]::before { background: var(--aui-good); }
.astro-ui-chronicle-item[data-kind="bad"]::before { background: var(--aui-bad); }
.astro-ui-chronicle-item time, .astro-ui-chronicle-date {
  align-self: flex-start;
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  color: var(--aui-dim);
  font-variant-numeric: tabular-nums;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 245, 224, 0.07);
}
.astro-ui-chronicle-text { color: var(--aui-fg); font-size: 13px; }
.astro-ui-chronicle-item[data-kind="era"] .astro-ui-chronicle-text { color: var(--aui-gold-hi); font-weight: 700; }
.astro-ui-chronicle-item[data-kind="good"] .astro-ui-chronicle-text { color: var(--aui-good); }
.astro-ui-chronicle-item[data-kind="bad"] .astro-ui-chronicle-text { color: var(--aui-bad); }
.astro-ui-chronicle-empty { padding: 12px 0; color: var(--aui-dim); font-style: italic; text-align: center; }

.astro-ui-powers {
  display: flex;
  gap: 4px;
  padding: 5px;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  border-radius: 22px;
  align-self: stretch;
}
.astro-ui-powers::-webkit-scrollbar { display: none; }
/* Auto-marger: sentrert når det er plass, scrollbar fra venstre når det ikke er det. */
.astro-ui-power:first-child { margin-left: auto; }
.astro-ui-power:last-child { margin-right: auto; }
.astro-ui-power {
  position: relative;
  flex: 1 1 0;
  scroll-snap-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 54px;
  max-width: 96px;
  min-height: 64px;
  padding: 6px 4px 5px;
  border-radius: 17px;
  border: 1px solid transparent;
  color: var(--aui-fg);
}
.astro-ui-power-icon {
  width: 24px;
  height: 24px;
  margin-bottom: 1px;
  color: var(--aui-fg);
  transition: color var(--aui-dur) var(--aui-ease), transform 380ms var(--aui-spring), filter var(--aui-dur) var(--aui-ease);
}
.astro-ui-power-label {
  font-size: 11px;
  font-weight: 650;
  line-height: 1.12;
  text-align: center;
  /* Aldri orddeling: etikettene står alltid på én linje. */
  white-space: nowrap;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: manual;
  max-width: 100%;
}
/* Kort mobil-etikett under 480 px, fullt navn fra 480 px. */
.astro-ui-power-label-short { display: none; }
@media (max-width: 479px) {
  .astro-ui-power-label-full { display: none; }
  .astro-ui-power-label-short { display: inline; }
}
.astro-ui-power-cost {
  font-size: 10px;
  font-weight: 600;
  color: var(--aui-mute);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.astro-ui-power.is-free .astro-ui-power-cost { color: var(--aui-good); opacity: 0.85; }
.astro-ui-power.is-active {
  background: linear-gradient(180deg, var(--aui-gold-bg-strong), rgba(229, 181, 103, 0.08));
  border-color: rgba(243, 206, 136, 0.62);
  box-shadow: var(--aui-glow);
}
.astro-ui-power.is-active .astro-ui-power-icon { color: var(--aui-gold-hi); transform: translateY(-1px) scale(1.08); filter: drop-shadow(0 0 7px rgba(243, 206, 136, 0.65)); }
.astro-ui-power.is-active .astro-ui-power-label { color: var(--aui-gold-hi); }
.astro-ui-power.is-active::after {
  content: "";
  position: absolute;
  bottom: 2px;
  left: 50%;
  width: 16px;
  height: 2px;
  margin-left: -8px;
  border-radius: 2px;
  background: var(--aui-gold-hi);
  box-shadow: 0 0 8px var(--aui-gold);
}
.astro-ui-power.is-unaffordable .astro-ui-power-icon, .astro-ui-power.is-unaffordable .astro-ui-power-label { opacity: 0.55; }
.astro-ui-power.is-unaffordable .astro-ui-power-cost { color: var(--aui-warn); font-weight: 700; }

/* ---------- Animasjoner ---------- */
@keyframes aui-pop-in { from { opacity: 0; transform: translateY(-6px) scale(0.97); } to { opacity: 1; transform: none; } }
@keyframes aui-fresh { 0%, 100% { box-shadow: var(--aui-spec), var(--aui-shadow); } 45% { box-shadow: var(--aui-spec), var(--aui-shadow), 0 0 0 1px rgba(243, 206, 136, 0.5), 0 0 26px -4px rgba(229, 181, 103, 0.7); } }
@keyframes aui-pause-breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.72; } }
@keyframes aui-drawer-up { from { opacity: 0; transform: translateY(8px) scale(0.98); } to { opacity: 1; transform: none; } }
@keyframes aui-spin { to { transform: rotate(360deg); } }


/* ---------- Årstid-pille + Klode/Overflate-knapp (topplinje) ---------- */
.astro-ui [data-season="spring"] { --season: #7cd493; }
.astro-ui [data-season="summer"] { --season: #f0be67; }
.astro-ui [data-season="autumn"] { --season: #e68a52; }
.astro-ui [data-season="winter"] { --season: #8fd0f8; }
.astro-ui-tools { grid-area: tools; display: flex; align-items: center; justify-content: center; gap: 6px; min-width: 0; pointer-events: none; }
.astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px 0 11px;
  border-radius: 999px;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.01em;
  text-shadow: var(--aui-text-shadow);
  background-color: var(--aui-glass);
  background-image: linear-gradient(180deg, rgba(255, 246, 228, 0.06), rgba(255, 246, 228, 0) 42%);
  border: 1px solid var(--aui-edge);
  -webkit-backdrop-filter: var(--aui-blur);
  backdrop-filter: var(--aui-blur);
  box-shadow: var(--aui-spec), var(--aui-shadow);
}
.astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-season-opt { --season: #f0be67; }
.astro-ui .astro-ui-season-btn {
  color: var(--season);
  background-color: rgba(16, 20, 28, 0.78);
  background-color: color-mix(in srgb, var(--season) 13%, rgba(16, 20, 28, 0.78));
  border-color: rgba(243, 206, 136, 0.4);
  border-color: color-mix(in srgb, var(--season) 46%, transparent);
  transition: color 500ms var(--aui-ease), background-color 500ms var(--aui-ease), border-color 500ms var(--aui-ease), box-shadow var(--aui-dur) var(--aui-ease), transform 320ms var(--aui-spring);
}
.astro-ui-season-btn .astro-ui-icon, .astro-ui-view-btn .astro-ui-icon { width: 19px; height: 19px; transition: transform 480ms var(--aui-spring), color 500ms var(--aui-ease); }
.astro-ui .astro-ui-view-btn { color: var(--aui-fg); }
.astro-ui-view-btn .astro-ui-icon { color: var(--aui-gold); }
.astro-ui .astro-ui-view-btn[data-view="globe"] {
  color: var(--aui-gold-hi);
  background-color: rgba(60, 46, 22, 0.8);
  background-color: color-mix(in srgb, var(--aui-gold) 16%, rgba(16, 20, 28, 0.78));
  border-color: rgba(243, 206, 136, 0.6);
  box-shadow: var(--aui-glow);
}
.astro-ui-season-btn:active .astro-ui-icon { transform: rotate(40deg) scale(1.1); }
.astro-ui-season-btn, .astro-ui-view-btn, .astro-ui-season-opt, .astro-ui-land-btn { font-variant-numeric: tabular-nums; }

/* ---------- Klode-modus: bunnbar med regionkort + årstidsvelger ---------- */
.astro-ui-globe {
  align-self: center;
  width: min(100%, 560px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 22px;
  background-color: var(--aui-glass-strong);
  animation: aui-drawer-up 420ms var(--aui-ease) both;
}
.astro-ui-site { display: flex; flex-direction: column; min-width: 0; }
.astro-ui-site-info { display: flex; flex-direction: column; gap: 6px; padding: 2px 4px 0; min-width: 0; }
.astro-ui-site-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 7px; }
.astro-ui-site-name { font-size: 19px; font-weight: 700; line-height: 1.2; color: var(--aui-fg); text-shadow: var(--aui-text-shadow); }
.astro-ui-site-sep { color: var(--aui-mute); font-weight: 700; }
.astro-ui-site-region { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--aui-gold-hi); }
.astro-ui-site-desc { margin: 0; font-size: 13px; line-height: 1.45; color: var(--aui-dim); }
.astro-ui-site-empty { margin: 0; padding: 10px 4px; text-align: center; font-style: italic; color: var(--aui-dim); }
.astro-ui .astro-ui-land-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 48px;
  margin-top: 4px;
  padding: 0 16px;
  border-radius: 14px;
  white-space: nowrap;
  font-size: 15px;
  font-weight: 750;
  letter-spacing: 0.01em;
  color: var(--aui-gold-ink);
  background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold));
  border: 1px solid rgba(255, 236, 196, 0.55);
  box-shadow: var(--aui-glow);
}
.astro-ui-land-btn .astro-ui-icon { width: 20px; height: 20px; }
.astro-ui .astro-ui-land-btn:disabled, .astro-ui .astro-ui-land-btn.is-locked {
  color: var(--aui-dim);
  background: rgba(255, 245, 224, 0.06);
  border: 1px dashed var(--aui-edge-strong);
  box-shadow: none;
  opacity: 1;
  cursor: not-allowed;
  font-weight: 650;
}
.astro-ui-season-seg { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.astro-ui .astro-ui-season-opt {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 44px;
  min-height: 54px;
  padding: 6px 4px;
  border-radius: 14px;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 650;
  color: var(--aui-dim);
  background: rgba(255, 245, 224, 0.05);
  border: 1px solid var(--aui-edge);
  box-shadow: var(--aui-spec);
}
.astro-ui-season-opt-icon { width: 22px; height: 22px; color: var(--season); transition: transform 380ms var(--aui-spring), filter var(--aui-dur) var(--aui-ease); }
.astro-ui .astro-ui-season-opt.is-active {
  color: var(--season);
  font-weight: 750;
  background: rgba(255, 245, 224, 0.08);
  background: color-mix(in srgb, var(--season) 16%, transparent);
  border-color: var(--season);
  border-color: color-mix(in srgb, var(--season) 70%, transparent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--season) 35%, transparent), 0 0 18px -3px color-mix(in srgb, var(--season) 60%, transparent), inset 0 1px 0 rgba(255, 248, 232, 0.16);
}
.astro-ui-season-opt.is-active .astro-ui-season-opt-icon { transform: translateY(-1px) scale(1.1); filter: drop-shadow(0 0 7px color-mix(in srgb, var(--season) 60%, transparent)); }
@media (min-width: 760px), (max-height: 480px) and (min-width: 560px) {
  .astro-ui-globe { width: min(100%, 760px); display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 14px; padding: 14px; }
  .astro-ui-season-seg { grid-template-columns: repeat(2, 86px); }
}
@media (max-height: 480px) {
  .astro-ui-site-desc { font-size: 12.5px; line-height: 1.35; }
  .astro-ui .astro-ui-land-btn { min-height: 44px; }
  .astro-ui .astro-ui-season-opt { min-height: 46px; }
}

/* ---------- To rader øverst: telefoner, iPhone Duo utbrettet, nettbrett og smal desktop (< 1280 px) ----------
   Rad 1: dato · årstid/klode · hastighet/meny. Rad 2: ressurser (egen sentrert rad, kolliderer aldri med kontrollene). */
@media (max-width: 1279px) {
  .astro-ui-top {
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas: "date tools right" "res res res";
    row-gap: 6px;
  }
  .astro-ui[data-view-mode="globe"] .astro-ui-top { grid-template-areas: "date tools right"; }
  .astro-ui-res { min-height: 34px; gap: 5px; }
  .astro-ui-res-pill { padding: 0 10px 0 8px; gap: 5px; }
  .astro-ui-date { min-width: 0; padding-left: 12px; gap: 6px; }
  .astro-ui-date-text { overflow: hidden; text-overflow: ellipsis; font-size: 13px; }
}
/* Smale telefoner (< 600 px): dato + hastighet/meny øverst, årstid + klode på egen rad, deretter ressurser. */
@media (max-width: 599px) {
  .astro-ui-date-text { font-size: 13px; }
  .astro-ui-top { grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "date right" "tools tools" "res res"; }
  .astro-ui[data-view-mode="globe"] .astro-ui-top { grid-template-areas: "date right" "tools tools"; }
}
@media (max-width: 429px) {
  .astro-ui-speed button:not(.is-pause) .astro-ui-speed-icon { display: none; }
  .astro-ui-speed button { padding: 0 6px; }
  .astro-ui-era { padding: 0 8px 0 7px; font-size: 10.5px; letter-spacing: 0.03em; }
  .astro-ui-res-pill { height: 32px; padding: 0 8px 0 7px; gap: 4px; }
  .astro-ui-res-icon { width: 15px; height: 15px; }
  .astro-ui-res-value { font-size: 12.5px; }
  .astro-ui-chronicle-title { display: none; }
  .astro-ui-chronicle-latest { padding-left: 0; border-left: 0; }
}
@media (max-width: 359px) {
  .astro-ui-era-text { display: none; }
  .astro-ui-era { padding: 0 7px; }
  .astro-ui-speed button { padding: 0 3px; font-size: 11.5px; }
  .astro-ui-power { min-width: 48px; }
  .astro-ui-power-label { font-size: 10px; }
}

/* ---------- Bredere skjermer: iPhone Duo utbrettet, nettbrett, desktop ---------- */
@media (min-width: 600px) {
  .astro-ui { font-size: 13.5px; }
  .astro-ui-powers { align-self: center; max-width: 100%; gap: 6px; padding: 6px; }
  .astro-ui-power { flex: 0 0 auto; min-width: 84px; padding: 7px 8px 6px; }
  .astro-ui-power-label { white-space: nowrap; font-size: 11.5px; }
  .astro-ui-power-cost { font-size: 10.5px; }
}
/* Ressursnavn vises når det er plass: to-rads oppsett (600–1279 px) og romslig desktop (>= 1480 px). */
@media (min-width: 600px) and (max-width: 1279px), (min-width: 1480px) {
  .astro-ui-res-label { display: inline; }
}
/* Én felles topprad først på bred desktop (>= 1280 px); ressurssporet kan alltid krympe og rulle. */
.astro-ui-res { min-width: 0; }
@media (min-width: 1100px) {
  .astro-ui { --aui-safe-r: max(16px, env(safe-area-inset-right, 0px)); --aui-safe-l: max(16px, env(safe-area-inset-left, 0px)); --aui-safe-t: max(14px, env(safe-area-inset-top, 0px)); --aui-safe-b: max(14px, env(safe-area-inset-bottom, 0px)); }
  /* Bunn-raden har fast høyde = dokken/krønikelinjen. Krønikelisten åpnes oppover
     som et absolutt lag over linjen, så gudekraft-dokken aldri flytter seg. */
  .astro-ui-bottom {
    position: relative;
    display: grid;
    grid-template-columns: minmax(260px, 1fr) auto minmax(0, 1fr);
    grid-template-areas: "chron powers .";
    align-items: end;
    gap: 14px;
  }
  .astro-ui-chronicle { position: relative; grid-area: chron; justify-self: start; align-self: end; align-items: stretch; width: min(360px, 100%); max-width: none; overflow: visible; }
  .astro-ui-chronicle-list {
    position: absolute;
    left: -1px;
    right: -1px;
    bottom: calc(100% + 1px);
    z-index: 1;
    border: 1px solid var(--aui-edge);
    border-radius: 18px;
    background-color: var(--aui-glass-strong);
    background-image: linear-gradient(180deg, rgba(255, 246, 228, 0.06), rgba(255, 246, 228, 0) 42%);
    -webkit-backdrop-filter: var(--aui-blur);
    backdrop-filter: var(--aui-blur);
    box-shadow: var(--aui-spec), var(--aui-shadow);
    padding: 8px 14px 6px;
    transform-origin: bottom left;
    transition: max-height 420ms var(--aui-ease), opacity 280ms var(--aui-ease), padding 420ms var(--aui-ease), transform 420ms var(--aui-ease), visibility 0s linear 0s;
  }
  .astro-ui-chronicle.is-open .astro-ui-chronicle-list { animation: aui-drawer-up 420ms var(--aui-ease) both; }
  .astro-ui .astro-ui-chronicle-list[hidden] { transform: translateY(8px) scale(0.98); }
  .astro-ui-powers { align-self: end; }
  .astro-ui-chronicle-list { max-height: min(56vh, 460px); max-height: min(56dvh, 460px); }
  .astro-ui-powers { grid-area: powers; }
  .astro-ui-power-icon { width: 26px; height: 26px; }
}
@media (min-width: 1280px) {
  .astro-ui-power { min-width: 92px; min-height: 70px; }
  .astro-ui-chronicle { width: min(380px, 100%); }
}
/* Liggende telefon: lite høyde. */
@media (max-height: 480px) {
  .astro-ui { gap: 4px; }
  .astro-ui-chronicle-list { max-height: 38vh; max-height: 38dvh; }
  .astro-ui-power { min-height: 48px; flex-direction: row; gap: 6px; padding: 4px 10px; }
  .astro-ui-power-label { white-space: nowrap; }
  .astro-ui-power-icon { width: 20px; height: 20px; margin: 0; }
  .astro-ui-power-cost::before { content: "· "; }
  .astro-ui-power.is-active::after { display: none; }
}

@media (hover: hover) and (pointer: fine) {
  .astro-ui .astro-ui-season-btn:hover, .astro-ui .astro-ui-view-btn:hover { border-color: var(--aui-edge-strong); transform: translateY(-1px); }
  .astro-ui .astro-ui-season-opt:not(.is-active):hover { background: rgba(255, 245, 224, 0.1); color: var(--aui-fg); }
  .astro-ui .astro-ui-land-btn:not(:disabled):hover { filter: brightness(1.06); transform: translateY(-1px); }
  .astro-ui-power:hover, .astro-ui-seg button:hover, .astro-ui-menu-action:hover, .astro-ui-switch:hover,
  .astro-ui-menu-close:hover, .astro-ui-chronicle-bar:hover { background-color: rgba(255, 245, 224, 0.08); }
  .astro-ui-power:hover .astro-ui-power-icon { transform: translateY(-2px); }
  .astro-ui-power.is-active:hover { background-color: transparent; }
  .astro-ui-speed button:not(.is-active):hover { color: var(--aui-fg); }
  .astro-ui-menu-btn:not([aria-expanded="true"]):hover { background-color: rgba(30, 36, 48, 0.86); border-color: var(--aui-edge-strong); }
  .astro-ui-chronicle-bar:hover .astro-ui-chronicle-chevron { background: var(--aui-gold-bg); color: var(--aui-gold-hi); }
}

/* ---------- Tilgjengelighet ---------- */
@media (prefers-contrast: more) {
  .astro-ui {
    --aui-glass: rgba(8, 10, 14, 0.96);
    --aui-glass-strong: rgb(6, 8, 11);
    --aui-edge: rgba(255, 245, 224, 0.55);
    --aui-dim: #ece5d7;
    --aui-mute: #d6cfc0;
    --aui-gold: #ffcf7a;
    --aui-gold-hi: #ffe2a8;
  }
  .astro-ui-panel, .astro-ui-pill { background-image: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .astro-ui-power.is-active, .astro-ui-seg button.is-active, .astro-ui .astro-ui-season-opt.is-active { border-width: 2px; }
  .astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn { background-image: none; -webkit-backdrop-filter: none; backdrop-filter: none; border-color: var(--aui-edge); }
  .astro-ui .astro-ui-season-opt { border-color: var(--aui-edge); }
  .astro-ui button:focus-visible, .astro-ui input:focus-visible { outline-width: 3px; }
  .astro-ui-chronicle-list { -webkit-mask-image: none; mask-image: none; }
}
@media (forced-colors: active) {
  .astro-ui-panel, .astro-ui-pill, .astro-ui-stats, .astro-ui-chronicle-list,
  .astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn, .astro-ui .astro-ui-season-opt, .astro-ui .astro-ui-land-btn { border: 1px solid CanvasText; background: Canvas; color: CanvasText; }
  .astro-ui-power.is-active, .astro-ui-speed button.is-active, .astro-ui-seg button.is-active, .astro-ui-menu-btn[aria-expanded="true"],
  .astro-ui .astro-ui-season-opt.is-active, .astro-ui .astro-ui-view-btn[data-view="globe"] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
    border-color: Highlight;
  }
  .astro-ui-svg { stroke: currentColor; }
}
@media (prefers-reduced-motion: reduce) {
  .astro-ui *, .astro-ui *::before, .astro-ui *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
  .astro-ui button:active:not(:disabled) { transform: none; }
}
`;function py(e=typeof document<`u`?document:void 0){if(!e||!e.head||e.getElementById(`astro-ui-styles`))return;let t=e.createElement(`style`);t.id=dy,t.textContent=fy,e.head.appendChild(t)}var my=[{key:`population`,label:`Befolkning`},{key:`food`,label:`Mat`},{key:`wood`,label:`Tre`},{key:`stone`,label:`Stein`},{key:`faith`,label:`Tro`}],hy={0:`Pause`,1:`Normal fart (1×)`,2:`Dobbel fart (2×)`,4:`Firedobbel fart (4×)`},gy={pointer:`Peiker`,spawn_humans:`Folk`,bless:`Velsign`,rain:`Regn`,raise_land:`Hev`,lower_land:`Senk`};function $(e,t,n,r){let i=document.createElement(e);return t&&(i.className=t),r!==void 0&&(i.textContent=r),n&&n.appendChild(i),i}function _y(e,t,n){let r=$(`button`,e,t,n);return r.type=`button`,r}function vy(e,t,n){let r=$(`span`,`astro-ui-icon`+(t?` `+t:``),n);return r.setAttribute(`aria-hidden`,`true`),r.innerHTML=ry(e),r}function yy(e,t,n){t.get(e)!==n&&(t.set(e,n),e.textContent=n)}function by(e,t){e.classList.toggle(`is-active`,t),e.setAttribute(`aria-pressed`,t?`true`:`false`)}function xy(e,t={},n={}){py(document);let r=n.audio,i=n.freshMs??4e3,a=n.initialState?uy(ly(),n.initialState):ly();r&&r.setMuted(a.muted);let o=new Map,s=!1,c=!1,l=!1,u=``,d=``,f=``,p=[],m,h=!0,g=()=>{r?.playUiClick()},_=$(`div`,`astro-ui`,e);_.setAttribute(`data-astro-ui`,``);let v=$(`div`,`astro-ui-top`,_),y=$(`div`,`astro-ui-date astro-ui-pill`,v);y.setAttribute(`role`,`status`),y.setAttribute(`aria-live`,`off`);let b=$(`span`,`astro-ui-date-text`,y),x=$(`span`,`astro-ui-era`,y),S=$(`span`,`astro-ui-icon astro-ui-era-icon`,x);S.setAttribute(`aria-hidden`,`true`);let C=$(`span`,`astro-ui-era-text`,x),w=$(`div`,`astro-ui-res astro-ui-scroll`,v);w.setAttribute(`role`,`group`),w.setAttribute(`aria-label`,`Ressurser`);let T=new Map;for(let e of my){let t=$(`span`,`astro-ui-res-pill astro-ui-pill`,w);t.setAttribute(`data-resource`,e.key),t.setAttribute(`role`,`img`),vy(Zv[e.key],`astro-ui-res-icon`,t),$(`span`,`astro-ui-res-label`,t,e.label);let n=$(`span`,`astro-ui-res-value`,t);T.set(e.key,{pill:t,value:n})}let E=$(`div`,`astro-ui-tools`,v);E.setAttribute(`role`,`group`),E.setAttribute(`aria-label`,`Årstid og visning`);let D=_y(`astro-ui-season-btn astro-ui-ctl`,E),O=$(`span`,`astro-ui-icon astro-ui-season-icon`,D);O.setAttribute(`aria-hidden`,`true`);let k=$(`span`,`astro-ui-season-text`,D);D.addEventListener(`click`,()=>{g(),a=uy(a,{season:cy(a.season)}),Xe(),t.onCycleSeason?.()});let A=_y(`astro-ui-view-btn astro-ui-ctl`,E),j=$(`span`,`astro-ui-icon astro-ui-view-icon`,A);j.setAttribute(`aria-hidden`,`true`);let M=$(`span`,`astro-ui-view-text`,A);A.addEventListener(`click`,()=>{g();let e=a.viewMode===`globe`?`surface`:`globe`;a=uy(a,{viewMode:e}),Xe(),t.onToggleViewMode?.(e)});let N=$(`div`,`astro-ui-top-right`,v),P=$(`div`,`astro-ui-top-right-row`,N),F=$(`div`,`astro-ui-speed astro-ui-pill astro-ui-ctl`,P);F.setAttribute(`role`,`group`),F.setAttribute(`aria-label`,`Hastighet`);let I=new Map;for(let e of jv){let n=_y(`astro-ui-speed-btn`,F);vy(ny[e],`astro-ui-speed-icon`,n),e===0?n.classList.add(`is-pause`):$(`span`,`astro-ui-speed-text`,n,Wv(e)),n.setAttribute(`aria-label`,hy[e]),n.title=hy[e],n.setAttribute(`data-speed`,String(e)),n.addEventListener(`click`,()=>{g(),a=uy(a,{speed:e}),Xe(),t.onSpeedChange?.(e)}),I.set(e,n)}let L=_y(`astro-ui-menu-btn astro-ui-pill astro-ui-ctl`,P);vy(`menu`,`astro-ui-menu-icon-open`,L),vy(`close`,`astro-ui-menu-icon-close`,L),L.setAttribute(`aria-label`,`Meny og innstillinger`),L.setAttribute(`aria-haspopup`,`dialog`),L.setAttribute(`aria-expanded`,`false`),L.title=`Meny og innstillinger`;let R=$(`div`,`astro-ui-stats`,N);R.setAttribute(`aria-hidden`,`true`);let ee=$(`span`,``,R);$(`span`,``,R,` · `);let te=$(`span`,``,R);R.hidden=!0;let ne=$(`div`,`astro-ui-menu astro-ui-panel`,N);ne.id=`astro-ui-menu-`+Math.floor(Math.random()*1e9).toString(36),L.setAttribute(`aria-controls`,ne.id),ne.setAttribute(`role`,`dialog`),ne.setAttribute(`aria-label`,`Innstillinger`),ne.hidden=!0;let re=$(`div`,`astro-ui-menu-head`,ne);$(`div`,`astro-ui-menu-title`,re,`Innstillinger`);let ie=_y(`astro-ui-menu-close astro-ui-ctl`,re);vy(`close`,``,ie),ie.setAttribute(`aria-label`,`Lukk innstillinger`),ie.title=`Lukk`;let z=$(`label`,`astro-ui-field`,ne),ae=$(`span`,`astro-ui-field-head`,z),oe=$(`span`,`astro-ui-field-title`,ae);vy(`time`,``,oe),$(`span`,``,oe,`Tid på døgnet`);let se=$(`span`,`astro-ui-time-value`,ae),ce=$(`input`,`astro-ui-slider`,z);ce.type=`range`,ce.min=`0`,ce.max=`24`,ce.step=`0.25`,ce.setAttribute(`aria-label`,`Tid på døgnet`);let le=()=>{l=!1};ce.addEventListener(`pointerdown`,()=>{l=!0}),ce.addEventListener(`pointerup`,le),ce.addEventListener(`pointercancel`,le),ce.addEventListener(`change`,le),ce.addEventListener(`input`,()=>{let e=Math.min(24,Math.max(0,Number(ce.value)||0));a=uy(a,{timeOfDayHours:e}),yy(se,o,Hv(e)),ce.setAttribute(`aria-valuetext`,Hv(e)),t.onTimeOfDayChange?.(e)});let ue=$(`div`,`astro-ui-field`,ne),de=$(`span`,`astro-ui-field-title`,$(`span`,`astro-ui-field-head`,ue));vy(`era`,``,de),$(`span`,``,de,`Epoke`);let fe=$(`div`,`astro-ui-seg`,ue);fe.setAttribute(`role`,`group`),fe.setAttribute(`aria-label`,`Epoke`);let pe=new Map,me=[`auto`,...kv];for(let e of me){let n=_y(`astro-ui-ctl`,fe);vy(e===`auto`?`era_auto`:Qv[e],``,n),$(`span`,``,n,e===`auto`?`Automatisk`:Av[e]),n.setAttribute(`data-era`,e),n.addEventListener(`click`,()=>{g();let n=e===`auto`?null:e;a=uy(a,n?{eraOverride:n,era:n}:{eraOverride:null}),Xe(),t.onEraOverride?.(n)}),pe.set(e,n)}let he=$(`div`,`astro-ui-actions`,ne),ge=_y(`astro-ui-menu-action astro-ui-ctl`,he);vy(`new_world`,``,ge);let _e=$(`span`,``,ge,`Ny verden`);ge.addEventListener(`click`,()=>{a.newWorldBusy||(g(),t.onNewWorld?.())});let ve=_y(`astro-ui-menu-action astro-ui-ctl`,he);vy(`focus`,``,ve),$(`span`,``,ve,`Fokuser landsby`),ve.addEventListener(`click`,()=>{g(),t.onFocusVillage?.()});let ye=(e,t)=>{let n=_y(`astro-ui-switch astro-ui-ctl`,ne);n.setAttribute(`role`,`switch`);let r=$(`span`,`astro-ui-switch-label`,n);return t.forEach((e,n)=>vy(e,`astro-ui-switch-icon`+(t.length>1?` astro-ui-switch-icon-`+(n===0?`on`:`off`):``),r)),$(`span`,``,r,e),$(`span`,`astro-ui-switch-track`,n).setAttribute(`aria-hidden`,`true`),n},be=ye(`Lyd`,[`sound_on`,`sound_off`]);be.addEventListener(`click`,()=>{let e=!a.muted;a=uy(a,{muted:e}),r&&r.setMuted(e),e||g(),Xe(),t.onMuteChange?.(e)});let xe=ye(`Vis FPS og tegnekall`,[`stats`]);xe.addEventListener(`click`,()=>{g();let e=!a.showStats;a=uy(a,{showStats:e}),Xe(),t.onStatsToggle?.(e)});let Se=(e,n=!0)=>{e!==s&&(s=e,ne.hidden=!e,L.setAttribute(`aria-expanded`,e?`true`:`false`),L.classList.toggle(`is-active`,e),e&&Ge(!0),n&&t.onMenuToggle?.(e))};L.addEventListener(`click`,()=>{g(),Se(!s)}),ie.addEventListener(`click`,()=>{g(),Se(!1),L.focus?.()});let Ce=$(`div`,`astro-ui-bottom`,_),we=$(`section`,`astro-ui-chronicle astro-ui-panel`,Ce);we.setAttribute(`aria-label`,`Krønike`);let Te=_y(`astro-ui-chronicle-bar astro-ui-ctl`,we);Te.setAttribute(`aria-expanded`,`false`),vy(`chronicle`,`astro-ui-chronicle-icon`,Te),$(`span`,`astro-ui-chronicle-title`,Te,`Krønike`);let Ee=$(`span`,`astro-ui-chronicle-latest`,Te);Ee.setAttribute(`aria-live`,`polite`);let De=$(`span`,`astro-ui-chronicle-chevron`,Te);De.setAttribute(`aria-hidden`,`true`),De.innerHTML=ry(`chevron_up`);let Oe=$(`ol`,`astro-ui-chronicle-list astro-ui-scroll`,we);Oe.id=ne.id+`-kronike`,Oe.setAttribute(`aria-label`,`Hendelser i krøniken, nyeste først`),Te.setAttribute(`aria-controls`,Oe.id),Oe.hidden=!0;let ke=(e,n=!0)=>{e!==c&&(c=e,Oe.hidden=!e,we.classList.toggle(`is-open`,e),Te.setAttribute(`aria-expanded`,e?`true`:`false`),Te.setAttribute(`aria-label`,e?`Lukk krønike`:`Åpne krønike`),e&&(we.classList.remove(`is-fresh`),Ke()),n&&t.onChronicleToggle?.(e))};Te.setAttribute(`aria-label`,`Åpne krønike`),Te.addEventListener(`click`,()=>{g(),ke(!c)});let B=$(`div`,`astro-ui-powers astro-ui-panel astro-ui-scroll`,Ce);B.setAttribute(`role`,`toolbar`),B.setAttribute(`aria-label`,`Gudekrefter`),B.setAttribute(`aria-orientation`,`horizontal`);let Ae=new Map;for(let e of Mv){let n=_y(`astro-ui-power astro-ui-ctl`,B);n.setAttribute(`data-power`,e),vy($v[e],`astro-ui-power-icon`,n);let i=$(`span`,`astro-ui-power-label`,n);$(`span`,`astro-ui-power-label-full`,i,Nv[e]),$(`span`,`astro-ui-power-label-short`,i,gy[e]).setAttribute(`aria-hidden`,`true`);let o=$(`span`,`astro-ui-power-cost`,n);n.addEventListener(`click`,()=>{r&&r.playPower(e),a=uy(a,{activePower:e}),Xe(),t.onPowerSelect?.(e)}),Ae.set(e,{b:n,cost:o})}let je=e=>{let t=e.key;if(t!==`ArrowLeft`&&t!==`ArrowRight`&&t!==`Home`&&t!==`End`)return;let n=[...Ae.values()].map(e=>e.b),r=typeof document<`u`?document.activeElement:null,i=Math.max(0,n.findIndex(e=>e===r));n[t===`Home`?0:t===`End`?n.length-1:(i+(t===`ArrowRight`?1:-1)+n.length)%n.length]?.focus?.(),e.preventDefault?.()};B.addEventListener(`keydown`,je);let Me=$(`section`,`astro-ui-globe astro-ui-panel`,_);Me.setAttribute(`aria-label`,`Jordkloden`),Me.hidden=!0;let V=$(`div`,`astro-ui-site`,Me);V.setAttribute(`role`,`group`),V.setAttribute(`aria-label`,`Valgt region`);let Ne=$(`p`,`astro-ui-site-empty`,V,`Velg en region på kloden`),Pe=$(`div`,`astro-ui-site-info`,V),H=$(`div`,`astro-ui-site-head`,Pe),Fe=$(`span`,`astro-ui-site-name`,H);$(`span`,`astro-ui-site-sep`,H,` · `).setAttribute(`aria-hidden`,`true`);let Ie=$(`span`,`astro-ui-site-region`,H),Le=$(`p`,`astro-ui-site-desc`,Pe),Re=_y(`astro-ui-land-btn astro-ui-ctl`,Pe),ze=$(`span`,`astro-ui-icon astro-ui-land-icon`,Re);ze.setAttribute(`aria-hidden`,`true`);let Be=$(`span`,`astro-ui-land-text`,Re);Re.addEventListener(`click`,()=>{let e=a.selectedSite;e&&e.unlocked&&(g(),t.onLandOnSite?.(e.id))});let Ve=$(`div`,`astro-ui-season-seg`,Me);Ve.setAttribute(`role`,`group`),Ve.setAttribute(`aria-label`,`Årstid`);let He=new Map;for(let e of iy){let n=_y(`astro-ui-season-opt astro-ui-ctl`,Ve);n.setAttribute(`data-season`,e),vy(ey[e],`astro-ui-season-opt-icon`,n),$(`span`,`astro-ui-season-opt-text`,n,ay[e]),n.addEventListener(`click`,()=>{g(),a=uy(a,{season:e}),Xe(),t.onSelectSeason?.(e)}),He.set(e,n)}let Ue=e=>{if(!s)return;let t=e.target;t&&(ne.contains(t)||L.contains(t))||Se(!1)},We=e=>{e.key===`Escape`&&(s?(Se(!1),L.focus?.()):c&&(ke(!1),Te.focus?.()))};document.addEventListener(`pointerdown`,Ue,!0),document.addEventListener(`keydown`,We);function Ge(e){let t=a.timeOfDayHours,n=Hv(t);if(yy(se,o,n),l&&!e)return;let r=String(Math.min(24,Math.max(0,Number.isFinite(t)?t:0)));ce.value!==r&&(ce.value=r),ce.setAttribute(`aria-valuetext`,n)}function Ke(){let e=qv(p);if(e===d)return;d=e;let t=[];p.length===0&&t.push($(`li`,`astro-ui-chronicle-empty`,null,`Ingen hendelser ennå.`));for(let e of p){let n=$(`li`,`astro-ui-chronicle-item`);n.setAttribute(`data-kind`,e.kind??`info`),$(`time`,`astro-ui-chronicle-date`,n,Rv(e.year,e.day)),$(`span`,`astro-ui-chronicle-text`,n,e.text),t.push(n)}Oe.replaceChildren(...t)}let qe=``,U=``,Je=``;function Ye(){let e=a,t=e.viewMode===`globe`?`globe`:`surface`,n=oy(e.season)?e.season:`summer`,r=e.seasonLabel&&e.seasonLabel.trim()?e.seasonLabel:sy(n),i=t===`globe`;_.setAttribute(`data-view-mode`,t),_.setAttribute(`data-season`,n),w.hidden=i,Ce.hidden=i,we.hidden=i,B.hidden=i,Me.hidden=!i,D.setAttribute(`data-season`,n),yy(k,o,r);let s=`Årstid: `+r+`. Trykk for å bytte årstid`;D.getAttribute(`aria-label`)!==s&&(D.setAttribute(`aria-label`,s),D.title=s),qe!==n&&(qe=n,O.innerHTML=ry(ey[n])),A.setAttribute(`data-view`,t),yy(M,o,i?`Overflate`:`Klode`);let c=i?`Overflate: tilbake til landskapet`:`Klode: vis hele jordkloden`;A.getAttribute(`aria-label`)!==c&&(A.setAttribute(`aria-label`,c),A.title=c),U!==t&&(U=t,j.innerHTML=ry(ty[t]));for(let[e,t]of He)by(t,e===n);let l=e.selectedSite??null;if(Ne.hidden=l!==null,Pe.hidden=l===null,l){yy(Fe,o,l.nameNb),yy(Ie,o,l.regionNb),yy(Le,o,l.descriptionNb),Le.hidden=!l.descriptionNb;let e=l.unlocked===!0;V.setAttribute(`data-unlocked`,e?`true`:`false`),Re.disabled=!e,Re.setAttribute(`aria-disabled`,e?`false`:`true`),Re.classList.toggle(`is-locked`,!e),yy(Be,o,e?`Land i `+l.nameNb:`Låst region · Kommer snart`);let t=e?`island`:`lock`;Je!==t&&(Je=t,ze.innerHTML=ry(t))}else V.setAttribute(`data-unlocked`,`false`)}function Xe(){if(!h)return;let e=a;if(Ye(),yy(b,o,Rv(e.year,e.day)),yy(C,o,Av[e.era]??``),f!==e.era){f=e.era,x.setAttribute(`data-era`,e.era);let t=Qv[e.era];S.innerHTML=t?ry(t):``}for(let t of my){let n=T.get(t.key);if(!n)continue;let r=e.resources[t.key],i=Vv(r);if(o.get(n.value)!==i){yy(n.value,o,i);let e=t.label+`: `+zv(r);n.pill.setAttribute(`aria-label`,e),n.pill.title=e}}for(let[t,n]of I)by(n,t===e.speed);F.setAttribute(`data-current-speed`,String(e.speed));let t=e.eraOverride??`auto`;for(let[e,n]of pe)by(n,e===t);ge.disabled=e.newWorldBusy,ge.setAttribute(`aria-busy`,e.newWorldBusy?`true`:`false`),ge.classList.toggle(`is-busy`,e.newWorldBusy),yy(_e,o,e.newWorldBusy?`Genererer …`:`Ny verden`),be.setAttribute(`aria-checked`,e.muted?`false`:`true`),xe.setAttribute(`aria-checked`,e.showStats?`true`:`false`);let n=e.showStats&&e.stats!==null;if(R.hidden=!n,n&&e.stats){let t=e.stats;yy(ee,o,t.fps===void 0?`– FPS`:Math.round(t.fps)+` FPS`),yy(te,o,t.drawCalls===void 0?`Tegnekall –`:`Tegnekall `+zv(t.drawCalls)),te.classList.toggle(`is-warn`,t.drawCalls!==void 0&&t.maxDrawCalls!==void 0&&t.drawCalls>=t.maxDrawCalls)}s&&Ge(!1);for(let[t,n]of Ae){let r=e.powerCosts[t]??0,i=Gv(e.resources.faith,r);by(n.b,t===e.activePower),n.b.classList.toggle(`is-unaffordable`,!i),n.b.classList.toggle(`is-free`,!(r>0)),yy(n.cost,o,Uv(r));let a=Nv[t]+` – `+Pv[t]+` (`+Uv(r)+`)`+(i?``:` · Ikke nok tro`);n.b.title!==a&&(n.b.title=a,n.b.setAttribute(`aria-label`,a))}let r=qv(e.chronicle);if(r!==u){let t=u!==``;u=r,p=Kv(e.chronicle,40);let n=p[0];yy(Ee,o,n?n.text:`Ingen hendelser ennå`),we.setAttribute(`data-latest-kind`,n?.kind??`info`),n&&t&&!c&&(we.classList.add(`is-fresh`),m!==void 0&&clearTimeout(m),m=setTimeout(()=>{we.classList.remove(`is-fresh`),m=void 0},i)),c&&Ke()}}return Xe(),{element:_,update(e){h&&(a=uy(a,e),r&&e.muted!==void 0&&r.setMuted(e.muted),Xe())},getState:()=>a,isMenuOpen:()=>s,setMenuOpen:e=>Se(e,!1),isChronicleOpen:()=>c,setChronicleOpen:e=>ke(e,!1),unmount(){h&&(h=!1,m!==void 0&&clearTimeout(m),document.removeEventListener(`pointerdown`,Ue,!0),document.removeEventListener(`keydown`,We),B.removeEventListener(`keydown`,je),_.remove())}}}function Sy(){try{let e=globalThis;return e.AudioContext??e.webkitAudioContext??null}catch{return null}}var Cy=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,wy={stone:293.66,medieval:329.63,modern:369.99},Ty=[`pointerdown`,`touchstart`,`touchend`,`mousedown`,`keydown`];function Ey(e={}){let t=e.createContext??(()=>{let e=Sy();if(!e)throw Error(`no audio`);return new e}),n=e.createContext!==void 0||Sy()!==null,r=e.muted??!1,i=Cy(e.volume??.6),a=null,o=null,s=null,c=!1,l=!1,u=-1/0,d=new Map,f=typeof window<`u`&&typeof window.addEventListener==`function`?window:null,p=()=>typeof performance<`u`?performance.now():Date.now();function m(){if(a||c||l||!n||!t)return a;try{a=t();let e=a.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=12,e.ratio.value=4,o=a.createGain(),o.gain.value=r?0:i,o.connect(e),e.connect(a.destination)}catch{l=!0,a=null,o=null}return a}function h(e){if(s)return s;let t=Math.max(1,Math.floor(e.sampleRate*1.5)),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=795548221;for(let e=0;e<t;e++)i=i*1664525+0x3c6ef35f>>>0,r[e]=i/0x80000000-1;return s=n,n}function g(e,t){if(r||c)return null;let n=p(),i=d.get(e);if(i!==void 0&&n-i<t)return null;let a=m();if(!a||!o)return null;if(a.state===`suspended`){if(n-u>600)return S(),null}else if(a.state===`closed`)return null;return d.set(e,n),a}function _(e,t,n,r,i){let a=e.gain;a.cancelScheduledValues(t),a.setValueAtTime(1e-4,t),a.linearRampToValueAtTime(n,t+r),a.exponentialRampToValueAtTime(1e-4,t+r+i)}function v(e,t,n,r,i,a,o,s,c=0){let l=e.createOscillator(),u=e.createGain();l.type=n,l.frequency.setValueAtTime(r,i),c&&l.detune.setValueAtTime(c,i),_(u,i,a,o,s),l.connect(u),u.connect(t),l.start(i),l.stop(i+o+s+.05),l.onended=()=>{try{l.disconnect(),u.disconnect()}catch{}}}function y(e,t,n,r){let i=e.createBufferSource();i.buffer=h(e),i.loop=r>1.4;let a=e.createGain();return i.connect(a),a.connect(t),i.start(n),i.stop(n+r+.05),i.onended=()=>{try{i.disconnect(),a.disconnect()}catch{}},{src:i,g:a}}function b(e,t,n=.7){let r=e.createBiquadFilter();return r.type=`lowpass`,r.frequency.value=t,r.Q.value=n,r.connect(o),r}let x=e=>{try{e()}catch{}};function S(){if(c)return Promise.resolve(!1);try{let e=m();if(!e)return Promise.resolve(!1);if(e.state===`running`)return Promise.resolve(!0);u=p(),x(()=>{let t=e.createBuffer(1,1,e.sampleRate),n=e.createBufferSource();n.buffer=t,n.connect(e.destination),n.start(0)});let t=e.resume();return Promise.resolve(t).then(()=>e.state===`running`,()=>!1)}catch{return Promise.resolve(!1)}}let C=()=>{S().then(e=>{e&&T()})},w=!1;function T(){if(w&&f){w=!1;for(let e of Ty)f.removeEventListener(e,C,!0)}}if((e.autoUnlock??!0)&&f&&n){w=!0;for(let e of Ty)f.addEventListener(e,C,{capture:!0,passive:!0})}let E={isAvailable:()=>n&&!l,unlock:S,setMuted(e){r=!!e,x(()=>{a&&o&&o.gain.setTargetAtTime(r?0:i,a.currentTime,.03)})},isMuted:()=>r,setVolume(e){i=Cy(e),x(()=>{a&&o&&!r&&o.gain.setTargetAtTime(i,a.currentTime,.03)})},getVolume:()=>i,playUiClick(){x(()=>{let e=g(`click`,35);if(!e)return;let t=e.currentTime+.005,n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=1900,n.Q.value=5,n.connect(o),_(y(e,n,t,.05).g,t,.22,.002,.04);let r=e.createOscillator(),i=e.createGain();r.type=`sine`,r.frequency.setValueAtTime(820,t),r.frequency.exponentialRampToValueAtTime(430,t+.06),_(i,t,.18,.002,.07),r.connect(i),i.connect(o),r.start(t),r.stop(t+.1),r.onended=()=>{try{r.disconnect(),i.disconnect(),n.disconnect()}catch{}}})},playBless(){x(()=>{let e=g(`bless`,250);if(!e)return;let t=e.currentTime+.01,n=b(e,2400);[196,246.94,293.66,392,440].forEach((r,i)=>{v(e,n,`sine`,r,t+i*.015,.09,.12,1.6),v(e,n,`triangle`,r*2,t+i*.015,.025,.2,1.2,i%2?4:-4)})})},playSpawnHumans(){x(()=>{let e=g(`spawn`,200);if(!e)return;let t=e.currentTime+.01,n=b(e,2200);v(e,n,`sine`,110,t,.07,.08,1.1),[220,277.18,329.63,440,554.37].forEach((r,i)=>{v(e,n,`triangle`,r,t+i*.06,.07,.02,.6),v(e,n,`sine`,r,t+i*.06,.05,.03,.9)})})},playRain(){x(()=>{let e=g(`rain`,600);if(!e)return;let t=e.currentTime+.01,n=2.2,r=b(e,1300,.5),i=e.createBiquadFilter();i.type=`highpass`,i.frequency.value=280,i.connect(r);let a=y(e,i,t,n).g.gain;a.setValueAtTime(1e-4,t),a.linearRampToValueAtTime(.16,t+.45),a.setValueAtTime(.16,t+n-.9),a.exponentialRampToValueAtTime(1e-4,t+n),r.frequency.setValueAtTime(900,t),r.frequency.linearRampToValueAtTime(1500,t+n*.5),r.frequency.linearRampToValueAtTime(800,t+n),[.25,.7,1.15,1.5].forEach((n,i)=>v(e,r,`sine`,1400+i*230,t+n,.025,.003,.08))})},playEarth(e){x(()=>{let t=g(`earth`,120);if(!t)return;let n=t.currentTime+.005,r=e===`raise`,i=b(t,420,.9),a=t.createOscillator(),o=t.createGain();a.type=`sine`,a.frequency.setValueAtTime(r?52:78,n),a.frequency.exponentialRampToValueAtTime(r?84:44,n+.35),_(o,n,.42,.01,.45),a.connect(o),o.connect(i),a.start(n),a.stop(n+.55),a.onended=()=>{try{a.disconnect(),o.disconnect()}catch{}},_(y(t,i,n,.3).g,n,.2,.005,.25)})},playEraFanfare(e){x(()=>{let t=g(`fanfare`,800);if(!t)return;let n=t.currentTime+.02,r=wy[e??`medieval`]??329.63,i=b(t,4200),a=[[r,0,.32],[r*1.5,.2,.32],[r*2,.4,1.4]];for(let[e,r,o]of a)v(t,i,`triangle`,e,n+r,.12,.02,o),v(t,i,`sine`,e*2,n+r,.035,.03,o*.8,3),v(t,i,`sawtooth`,e,n+r,.012,.04,o*.6,-6);v(t,i,`sine`,r/2,n+.4,.06,.15,1.5)})},playPower(e){switch(e){case`pointer`:E.playUiClick();break;case`spawn_humans`:E.playSpawnHumans();break;case`bless`:E.playBless();break;case`rain`:E.playRain();break;case`raise_land`:E.playEarth(`raise`);break;case`lower_land`:E.playEarth(`lower`)}},dispose(){if(c)return;c=!0,T();let e=a;a=null,o=null,s=null,e&&x(()=>{Promise.resolve(e.close()).catch(()=>void 0)})}};return E}var Dy=(e,t)=>f0(e,I1,{detailTier:t.detailTier,castShadow:t.castShadow,receiveShadow:!0,chunkSize:64}),Oy=()=>Math.random()*0xffffffff>>>0,ky=8,Ay=.15,jy={spawn_humans:0xffd27a,bless:0xffe08a,rain:9226495,raise_land:0xc9a46a,lower_land:0x9c7a52},My={founding:`info`,population:`good`,harvest:`good`,era:`era`,god_power:`good`,settlement:`info`},Ny=e=>e.map(e=>({id:e.id,year:e.year,day:e.day,text:e.text,kind:My[e.category]??`info`})),Py=`summer`,Fy=3.1,Iy=79/365,Ly=.002,Ry=e=>Fy*Math.max(1,.7/Math.max(.3,e.width/Math.max(1,e.height))),zy=e=>({id:e.id,nameNb:e.nameNb,lat:e.lat,lon:e.lon,isHome:e.isHome,unlocked:e.unlocked}),By=e=>({id:e.id,nameNb:e.nameNb,regionNb:e.regionNb,descriptionNb:e.descriptionNb,unlocked:e.unlocked}),Vy=e=>Ov.find(t=>t.id===e),Hy=Ov.find(e=>e.isHome)??Ov[0],Uy=e=>({yearProgress:((e.yearProgress+Iy)%1+1)%1,snowCoverage:e.snowCoverage,autumnWarmth:e.autumnWarmth,springTint:e.springTint,season:e.season,cityGlow:1});function Wy(){let e=document.querySelector(`#astro-canvas`),t=document.querySelector(`#hud`),n=document.querySelector(`#fallback`);if(!e||!t)throw Error(`Astro: mangler #astro-canvas eller #hud`);let r=e,i=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<600,a=i?ld:ud,o=e.getContext(`webgl2`,{antialias:!i,alpha:!1,powerPreference:`high-performance`});if(!o){e.style.display=`none`,n&&(n.style.display=`grid`);return}let s=new cu({canvas:e,context:o,antialias:!i});s.outputColorSpace=Pe,s.toneMapping=4,s.info.autoReset=!1;let c=()=>Math.min(2,a.dprRange[1],Math.max(a.dprRange[0],devicePixelRatio||1)),l=()=>({width:e.clientWidth||innerWidth,height:e.clientHeight||innerHeight,dpr:c()}),u=Oy(),d=`stone`,f=null,p=`globe`,m=new eg({world:ju({seed:u}),budget:a,timeOfDayHours:10,era:d,buildings:Dy,humanRenderer:v0({castShadow:!i}),animalRenderer:j0({castShadow:!i})});m.setInputEnabled(!1);let h=new w1({initialT:i1});m.mount(s,l());let g=B0(([`spring`,`summer`,`autumn`,`winter`].indexOf(Py)*10+4)/40),_=()=>{let e=m.getSettlementLayout();return e?Dv({layout:e,seed:u,era:d,initialPopulation:20,autoEra:!0,initialSeason:g.season}):null},v=_(),y=()=>v?.getSeason()??g,b=By(Hy),x=new U_({pins:Ov.map(zy),initialLat:Hy.lat-6,initialLon:Hy.lon+2,initialDistance:x1(i1,Ry(l())),minDistance:1.03,zoomToSurfaceThreshold:0,pixelRatio:c(),onSelectPin(e){let t=Vy(e.id);t&&(b=By(t),x.focusLatLon(t.lat,t.lon),D.playUiClick(),F.update({selectedSite:b}))},onZoomToSurface(e){let t=Vy(e);t?.unlocked?(b=By(t),I(`surface`)):(t&&(b=By(t)),h.flyTo(Math.max(h.zoomT,.9)),F.update({selectedSite:b}))}});x.zoomInputEnabled=!1,x.attachControls(e),new T1(e=>h.zoomBy(e)).attach(e);let S=new E1({samples:i?0:4}),C=null,w=(e=!1)=>{let t=y();!e&&C&&C.season===t.season&&Math.abs(t.yearProgress-C.yearProgress)<Ly||(C={season:t.season,yearProgress:t.yearProgress},x.setSeasonState(Uy(t)),m.setSeasonState(t))},T=e=>{v?v.setSeason(e):g=B0(([`spring`,`summer`,`autumn`,`winter`].indexOf(e)*10+4)/40),w(!0);let t=y();return F.update({season:t.season,seasonLabel:t.labelNb}),t},E=()=>{let e=l();s.setPixelRatio(e.dpr),s.setSize(e.width,e.height,!1),m.resize(e),x.resize(e.width,e.height)};addEventListener(`resize`,E),addEventListener(`orientationchange`,E),E();let D=Ey(),O=`pointer`,k=1,A=!1,j=60,M={drawCalls:0,triangles:0},N=()=>{let e=y(),t={era:d,eraOverride:f,speed:k,activePower:O,timeOfDayHours:m.getTimeOfDay(),stats:{fps:Math.round(j),drawCalls:M.drawCalls,triangles:M.triangles,maxDrawCalls:a.maxDrawCalls},viewMode:p,season:e.season,seasonLabel:e.labelNb,selectedSite:b};if(!v)return t;let n=v.resources;return{...t,year:v.year,day:v.day,resources:{population:v.population,food:n.food,wood:n.wood,stone:n.stone,faith:n.faith},chronicle:Ny(v.getChronicle())}},P=(e,t)=>{d=e,m.setEra(e),t&&D.playEraFanfare(e)},F=xy(t,{onSpeedChange(e){k=e,v?.setTimeScale(e),F.update({speed:k})},onPowerSelect(e){O=e,e===`pointer`&&m.setGodPowerReticle(0,0,1,!1),F.update({activePower:O})},onTimeOfDayChange(e){m.setTimeOfDay(e)},onEraOverride(e){f=e,e&&(v?.setEra(e),P(e,!0)),F.update(N())},onToggleViewMode(e){I(e)},onCycleSeason(){if(v)v.cycleSeason();else{let e=[`spring`,`summer`,`autumn`,`winter`];T(e[(e.indexOf(g.season)+1)%4]);return}w(!0),F.update(N())},onSelectSeason(e){T(e)},onLandOnSite(e){let t=Vy(e);t?.unlocked&&(b=By(t),I(`surface`))},onFocusVillage(){let e=m.getSettlementFocus(A);m.rig.flyTo({target:e.target,yaw:e.yaw}),h.flyTo(A?.1:r1),A=!A},onNewWorld(){F.update({newWorldBusy:!0}),setTimeout(()=>{u=Oy(),m.setWorld(ju({seed:u})),f===null&&(d=`stone`),m.setEra(d),v=_(),v?.setTimeScale(k),re(),w(!0),m.clearGodPowerEffects(),A=!1,F.update({...N(),newWorldBusy:!1}),console.info(`[astro] ny verden — seed `+u)},30)}},{audio:D,initialState:{era:d,eraOverride:f,speed:k,activePower:O,timeOfDayHours:10,powerCosts:{pointer:0,...Q0},showStats:!0,viewMode:p,season:y().season,seasonLabel:y().labelNb,selectedSite:b}});function I(e){e===`globe`?h.flyToGlobe():h.flyToSurface(),D.playUiClick()}let L=e=>{let t=u1(e1,.95,e);return{lat:Hy.lat-6*t,lon:Hy.lon+2*t}},R=L(i1),ee=h.zoomT,te=!1,ne={near:20,far:400},re=()=>{let e=m.currentWorld.terrain,t=e.width*e.data.tileSize,n=m.getSettlementFocus(!0);ne={near:Math.max(8,n.distance*.55),far:Math.max(n.distance*2,t*1.05)}};re();let ie=e=>{if(e<.68&&ee>=.68){let e=m.getSettlementFocus(!1);m.rig.flyTo({target:e.target,yaw:e.yaw},!0)}ee=e;let n=_1(e);n!==te&&(te=n,m.setInputEnabled(n),n||(oe.clear(),se=!1,m.setGodPowerReticle(0,0,1,!1))),m.rig.zoomInputEnabled=!1;let i=v1(e);if(i!==x.controlsAttached&&(i?x.attachControls(r):x.detachControls()),r.style.touchAction=`none`,e<.68&&m.rig.setFraming(b1(e,ne.near,ne.far),y1(e)),e>.45){let t=1-u1(.66,.8,e),n=x1(e,Ry(l()));if(t>0){let r=L(e);x.setView(R.lat+(r.lat-R.lat)*t,R.lon+qg(R.lon,r.lon)*t,n),t>=.999&&(R=L(i1))}else R={lat:x.lat,lon:x.lon},x.setDistance(n,!0)}let a=g1(e);a!==p&&(p=a,F.update(N())),t.classList.toggle(`is-zoom-flight`,f1(e)===`transition`)},z=document.createElement(`style`);z.textContent=`@keyframes astroHudGlide { from { opacity: 0; } to { opacity: 1; } }
#hud .astro-ui-globe:not([hidden]), #hud .astro-ui-bottom:not([hidden]), #hud .astro-ui-res:not([hidden]) { animation: astroHudGlide .55s cubic-bezier(.2,.7,.2,1) backwards; transition: opacity .35s ease; }
#hud.is-zoom-flight .astro-ui-globe, #hud.is-zoom-flight .astro-ui-bottom, #hud.is-zoom-flight .astro-ui-res { opacity: .6; }`,document.head.appendChild(z),w(!0),F.update(N());let ae=e=>{let t=m.currentWorld.terrain.data.tileSize;return{spawn_humans:2,bless:8,rain:12,raise_land:4,lower_land:4}[e]*t},oe=new Map,se=!1,ce=(e,t)=>{if(O===`pointer`||!_1(h.zoomT))return;let n=m.pickTerrainPoint(e,t);n?m.setGodPowerReticle(n.x,n.z,ae(O),!0,jy[O]):m.setGodPowerReticle(0,0,1,!1)},le=(e,t,n)=>{if(!v||!_1(h.zoomT))return;let r=m.pickTerrainPoint(t,n);if(!r)return;let i=v.applyGodPower(e,r.x,r.z);i.ok?(D.playPower(e),i.terrainDelta?.tileDeltas.length&&m.applyTerrainDeltas(i.terrainDelta.tileDeltas),m.syncGodPowerEffects(v.getActiveEffects(),v.simTime),m.updateHumans(v.getHumans(),v.era,0),F.update(N())):(D.playUiClick(),F.update(N()))};e.addEventListener(`pointerdown`,e=>{_1(h.zoomT)&&(oe.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:0}),oe.size>1&&(se=!0))}),e.addEventListener(`pointermove`,e=>{let t=oe.get(e.pointerId);t&&(t.moved=Math.max(t.moved,Math.hypot(e.clientX-t.x,e.clientY-t.y))),t&&e.pointerType!==`mouse`||ce(e.clientX,e.clientY)});let ue=(e,t)=>{let n=oe.get(e.pointerId);oe.delete(e.pointerId);let r=se;oe.size===0&&(se=!1),!n||t||r||n.moved>=ky||O===`pointer`||(e.pointerType!==`mouse`||e.button===0)&&(ce(e.clientX,e.clientY),le(O,e.clientX,e.clientY))};e.addEventListener(`pointerup`,e=>ue(e,!1)),e.addEventListener(`pointercancel`,e=>ue(e,!0)),e.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&m.setGodPowerReticle(0,0,1,!1)});let de=new gu({simHz:20}),fe=performance.now(),pe=0,me=0,he={deltaSeconds:0,elapsedSeconds:0,alpha:0,tick:0,budget:a};s.setAnimationLoop(e=>{let t=Math.min((e-fe)/1e3,.25);fe=e,pe+=t,t>0&&(j+=(1/t-j)*.08),de.advance(t,()=>{});let n=h.update(t),r=f1(n);ie(n),v&&(v.step(t),v.era!==d&&P(v.era,!0),r!==`orbit`&&(m.updateHumans(v.getHumans(),v.era,t),m.updateAnimals(v.getAnimals(),t),m.syncGodPowerEffects(v.getActiveEffects(),v.simTime))),w(),he.deltaSeconds=t,he.elapsedSeconds=pe,he.alpha=de.alpha,he.tick=de.tick;let i=he;s.info.reset(),r===`orbit`?(x.update(t),x.render(s)):r===`surface`?(m.update(i),m.render(s,i)):(m.update(i),x.update(t),S.render(s,()=>m.render(s,i),()=>x.render(s),{blend:m1(n),veil:h1(n),zoomT:n,time:pe,tint:Z_(y())})),S.tick(t),M.drawCalls=s.info.render.calls,M.triangles=s.info.render.triangles,me+=t,me>=Ay&&(me=0,F.update(N()))});let ge=m.getStats();console.info(`[astro] SurfaceView klar — seed `+u+`, `+a.tier+`-budsjett, `+ge.buildings+` bygg, `+ge.bridges+` bruer, `+(v?.population??0)+` mennesker`),globalThis.__astro={get seed(){return u},get stats(){return m.getStats()},get sim(){return v},get animals(){return m.getStats().animals},get humans(){return m.getStats().humans},get viewMode(){return p},view:m,globe:x},globalThis.__ASTRO_DEBUG__={setZoomT:e=>h.setZoomT(e),flyToSurface:()=>h.flyToSurface(),flyToGlobe:()=>h.flyToGlobe(),setViewMode:I,setSeason:T,getStats:()=>({viewMode:p,zoomT:h.zoomT,zone:f1(h.zoomT),flying:h.isFlying,veil:h1(h.zoomT),blend:m1(h.zoomT),compositorAllocated:S.allocated,surfaceInput:m.isInputEnabled,globeInput:x.controlsAttached,globeDistance:x.distance,surfaceDistance:m.rig.state.distance,season:y().season,seasonLabel:y().labelNb,yearProgress:y().yearProgress,snowCoverage:y().snowCoverage,autumnWarmth:y().autumnWarmth,drawCalls:M.drawCalls,triangles:M.triangles,fps:Math.round(j),selectedSite:b?.id??null,weatherMode:m.seasonalWeather.mode,weatherVisible:m.seasonalWeather.points.visible,surface:{...m.getStats()}})}}Wy();
//# sourceMappingURL=index-CGWeO_9c.js.map