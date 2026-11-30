import{U as Xn,W as po,d as Zr,A as Sm,L as sd,b as qo,E as bm,a as Bc,S as Em,e as Tm,P as Hc,H as $o,K as Gc,F as od}from"./content-cO5BYa4v.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hu="170",Am=0,rd=1,Cm=2,Pp=1,Lp=2,Ii=3,yi=0,fn=1,ge=2,vi=0,Cs=1,ii=2,ad=3,cd=4,Ip=5,ws=100,Rm=101,Pm=102,Lm=103,Im=104,Dp=200,Mc=201,Dm=202,Um=203,th=204,eh=205,Nm=206,Fm=207,km=208,Om=209,zm=210,Bm=211,Hm=212,Gm=213,Vm=214,nh=0,ih=1,sh=2,Ro=3,oh=4,rh=5,ah=6,ch=7,Up=0,Wm=1,Xm=2,os=0,Np=1,Fp=2,kp=3,uu=4,qm=5,Op=6,zp=7,Bp=300,Po=301,Lo=302,lh=303,hh=304,wc=306,Oi=1e3,Ts=1001,uh=1002,Ln=1003,$m=1004,Kr=1005,pi=1006,Vc=1007,As=1008,zi=1009,Hp=1010,Gp=1011,Pr=1012,du=1013,Ps=1014,mi=1015,xi=1016,fu=1017,pu=1018,Io=1020,Vp=35902,Wp=1021,Xp=1022,ei=1023,qp=1024,$p=1025,So=1026,Do=1027,mu=1028,gu=1029,Yp=1030,vu=1031,xu=1033,qa=33776,$a=33777,Ya=33778,ja=33779,dh=35840,fh=35841,ph=35842,mh=35843,gh=36196,vh=37492,xh=37496,_h=37808,yh=37809,Mh=37810,wh=37811,Sh=37812,bh=37813,Eh=37814,Th=37815,Ah=37816,Ch=37817,Rh=37818,Ph=37819,Lh=37820,Ih=37821,Za=36492,Dh=36494,Uh=36495,jp=36283,Nh=36284,Fh=36285,kh=36286,Ym=3200,jm=3201,Zp=0,Zm=1,es="",se="srgb",Bo="srgb-linear",Sc="linear",ye="srgb",Hs=7680,ld=519,Km=512,Jm=513,Qm=514,Kp=515,tg=516,eg=517,ng=518,ig=519,Oh=35044,hd="300 es",Di=2e3,oc=2001;class Ho{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ud=1234567;const Mr=Math.PI/180,Lr=180/Math.PI;function _i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function _u(i,t){return(i%t+t)%t}function sg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function og(i,t,e){return i!==t?(e-i)/(t-i):0}function wr(i,t,e){return(1-e)*i+e*t}function rg(i,t,e,n){return wr(i,t,1-Math.exp(-e*n))}function ag(i,t=1){return t-Math.abs(_u(i,t*2)-t)}function cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ug(i,t){return i+Math.random()*(t-i)}function dg(i){return i*(.5-Math.random())}function fg(i){i!==void 0&&(ud=i);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pg(i){return i*Mr}function mg(i){return i*Lr}function gg(i){return(i&i-1)===0&&i!==0}function vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _g(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),p=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const In={DEG2RAD:Mr,RAD2DEG:Lr,generateUUID:_i,clamp:je,euclideanModulo:_u,mapLinear:sg,inverseLerp:og,lerp:wr,damp:rg,pingpong:ag,smoothstep:cg,smootherstep:lg,randInt:hg,randFloat:ug,randFloatSpread:dg,seededRandom:fg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:vg,floorPowerOfTwo:xg,setQuaternionFromProperEuler:_g,normalize:Me,denormalize:Qn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,o,r,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],x=s[1],_=s[4],y=s[7],b=s[2],M=s[5],C=s[8];return o[0]=r*v+a*x+c*b,o[3]=r*m+a*_+c*M,o[6]=r*f+a*y+c*C,o[1]=l*v+h*x+u*b,o[4]=l*m+h*_+u*M,o[7]=l*f+h*y+u*C,o[2]=d*v+p*x+g*b,o[5]=d*m+p*_+g*M,o[8]=d*f+p*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,p=l*o-r*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wc=new ee;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yg(){const i=Ir("canvas");return i.style.display="block",i}const dd={};function pr(i){i in dd||(dd[i]=!0,console.warn(i))}function Mg(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function wg(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=bo(i.r),i.g=bo(i.g),i.b=bo(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Sc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const fd=[.64,.33,.3,.6,.15,.06],pd=[.2126,.7152,.0722],md=[.3127,.329],gd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Bo]:{primaries:fd,whitePoint:md,transfer:Sc,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:pd,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:fd,whitePoint:md,transfer:ye,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:pd,outputColorSpaceConfig:{drawingBufferColorSpace:se}}});let Gs;class bg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gs===void 0&&(Gs=Ir("canvas")),Gs.width=t.width,Gs.height=t.height;const n=Gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Fi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eg=0;class Qp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Xc(s[r].image)):o.push(Xc(s[r]))}else o=Xc(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tg=0;class an extends Ho{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Ts,s=Ts,o=pi,r=As,a=ei,c=zi,l=an.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=_i(),this.name="",this.source=new Qp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Bp;an.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,y=(p+1)/2,b=(f+1)/2,M=(h+d)/4,C=(u+v)/4,A=(g+m)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=M/n,o=C/n):y>b?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=M/s,o=A/s):b<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),n=C/o,s=A/o),this.set(n,s,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ag extends Ho{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Ag{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class t0 extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cg extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],p=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==p||h!==g){let m=1-a;const f=c*d+l*p+h*g+u*v,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const b=Math.sqrt(_),M=Math.atan2(b,f*x);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}const y=a*x;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+v*y,m===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],d=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),d=c(n/2),p=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qc=new E,xd=new ls;class hs{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,qn):qn.fromBufferAttribute(o,r),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),Qr.subVectors(this.max,Yo),Vs.subVectors(t.a,Yo),Ws.subVectors(t.b,Yo),Xs.subVectors(t.c,Yo),qi.subVectors(Ws,Vs),$i.subVectors(Xs,Ws),fs.subVectors(Vs,Xs);let e=[0,-qi.z,qi.y,0,-$i.z,$i.y,0,-fs.z,fs.y,qi.z,0,-qi.x,$i.z,0,-$i.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-$i.y,$i.x,0,-fs.y,fs.x,0];return!$c(e,Vs,Ws,Xs,Qr)||(e=[1,0,0,0,1,0,0,0,1],!$c(e,Vs,Ws,Xs,Qr))?!1:(ta.crossVectors(qi,$i),e=[ta.x,ta.y,ta.z],$c(e,Vs,Ws,Xs,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new E,new E,new E,new E,new E,new E,new E,new E],qn=new E,Jr=new hs,Vs=new E,Ws=new E,Xs=new E,qi=new E,$i=new E,fs=new E,Yo=new E,Qr=new E,ta=new E,ps=new E;function $c(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ps.fromArray(i,o);const a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Rg=new hs,jo=new E,Yc=new E;class Fs{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rg.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);const e=jo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(jo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add(Yc)),this.expandByPoint(jo.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new E,jc=new E,ea=new E,Yi=new E,Zc=new E,na=new E,Kc=new E;class bc{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(jc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ea),a=Yi.dot(this.direction),c=-Yi.dot(ea),l=Yi.lengthSq(),h=Math.abs(1-r*r);let u,d,p,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),p=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jc).addScaledVector(ea,d),p}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);const n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,o){Zc.subVectors(e,t),na.subVectors(n,t),Kc.crossVectors(Zc,na);let r=this.direction.dot(Kc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Yi.subVectors(this.origin,t);const c=a*this.direction.dot(na.crossVectors(Yi,na));if(c<0)return null;const l=a*this.direction.dot(Zc.cross(Yi));if(l<0||c+l>r)return null;const h=-a*Yi.dot(Kc);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,o,r,a,c,l,h,u,d,p,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,d,p,g,v,m)}set(t,e,n,s,o,r,a,c,l,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),o=1/qs.setFromMatrixColumn(t,1).length(),r=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,p=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+p*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,p=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,p=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,p=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pg,t,Lg)}lookAt(t,e,n){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),ji.crossVectors(n,En),ji.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ji.crossVectors(n,En)),ji.normalize(),ia.crossVectors(En,ji),s[0]=ji.x,s[4]=ia.x,s[8]=En.x,s[1]=ji.y,s[5]=ia.y,s[9]=En.y,s[2]=ji.z,s[6]=ia.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],x=n[3],_=n[7],y=n[11],b=n[15],M=s[0],C=s[4],A=s[8],S=s[12],w=s[1],P=s[5],F=s[9],k=s[13],W=s[2],$=s[6],D=s[10],O=s[14],N=s[3],B=s[7],V=s[11],J=s[15];return o[0]=r*M+a*w+c*W+l*N,o[4]=r*C+a*P+c*$+l*B,o[8]=r*A+a*F+c*D+l*V,o[12]=r*S+a*k+c*O+l*J,o[1]=h*M+u*w+d*W+p*N,o[5]=h*C+u*P+d*$+p*B,o[9]=h*A+u*F+d*D+p*V,o[13]=h*S+u*k+d*O+p*J,o[2]=g*M+v*w+m*W+f*N,o[6]=g*C+v*P+m*$+f*B,o[10]=g*A+v*F+m*D+f*V,o[14]=g*S+v*k+m*O+f*J,o[3]=x*M+_*w+y*W+b*N,o[7]=x*C+_*P+y*$+b*B,o[11]=x*A+_*F+y*D+b*V,o[15]=x*S+_*k+y*O+b*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+o*c*u-s*l*u-o*a*d+n*l*d+s*a*p-n*c*p)+v*(+e*c*p-e*l*d+o*r*d-s*r*p+s*l*h-o*c*h)+m*(+e*l*u-e*a*p-o*r*u+n*r*p+o*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=u*m*l-v*d*l+v*c*p-a*m*p-u*c*f+a*d*f,_=g*d*l-h*m*l-g*c*p+r*m*p+h*c*f-r*d*f,y=h*v*l-g*u*l+g*a*p-r*v*p-h*a*f+r*u*f,b=g*u*c-h*v*c-g*a*d+r*v*d+h*a*m-r*u*m,M=e*x+n*_+s*y+o*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/M;return t[0]=x*C,t[1]=(v*d*o-u*m*o-v*s*p+n*m*p+u*s*f-n*d*f)*C,t[2]=(a*m*o-v*c*o+v*s*l-n*m*l-a*s*f+n*c*f)*C,t[3]=(u*c*o-a*d*o-u*s*l+n*d*l+a*s*p-n*c*p)*C,t[4]=_*C,t[5]=(h*m*o-g*d*o+g*s*p-e*m*p-h*s*f+e*d*f)*C,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*f-e*c*f)*C,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*p+e*c*p)*C,t[8]=y*C,t[9]=(g*u*o-h*v*o-g*n*p+e*v*p+h*n*f-e*u*f)*C,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*f+e*a*f)*C,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*p-e*a*p)*C,t[12]=b*C,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*m-e*a*m)*C,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,p=o*h,g=o*u,v=r*h,m=r*u,f=a*u,x=c*l,_=c*h,y=c*u,b=n.x,M=n.y,C=n.z;return s[0]=(1-(v+f))*b,s[1]=(p+y)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(p-y)*M,s[5]=(1-(d+f))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(g+_)*C,s[9]=(m-x)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=qs.set(s[0],s[1],s[2]).length();const r=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const l=1/o,h=1/r,u=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Di){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(a===Di)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===oc)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Di){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*l,p=(n+s)*h;let g,v;if(a===Di)g=(r+o)*u,v=-2*u;else if(a===oc)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qs=new E,$n=new oe,Pg=new E(0,0,0),Lg=new E(1,1,1),ji=new E,ia=new E,En=new E,_d=new oe,yd=new ls;class Mi{constructor(t=0,e=0,n=0,s=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class yu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ig=0;const Md=new E,$s=new ls,Ri=new oe,sa=new E,Zo=new E,Dg=new E,Ug=new ls,wd=new E(1,0,0),Sd=new E(0,1,0),bd=new E(0,0,1),Ed={type:"added"},Ng={type:"removed"},Ys={type:"childadded",child:null},Jc={type:"childremoved",child:null};class we extends Ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new E,e=new Mi,n=new ls,s=new E(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ee}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Zo,sa,this.up):Ri.lookAt(sa,Zo,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ri),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ng),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,Dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new E(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new E,Pi=new E,Qc=new E,Li=new E,js=new E,Zs=new E,Td=new E,tl=new E,el=new E,nl=new E,il=new me,sl=new me,ol=new me;class Hn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Yn.subVectors(s,e),Pi.subVectors(n,e),Qc.subVectors(t,e);const r=Yn.dot(Yn),a=Yn.dot(Pi),c=Yn.dot(Qc),l=Pi.dot(Pi),h=Pi.dot(Qc),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Li.x),c.addScaledVector(r,Li.y),c.addScaledVector(a,Li.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return il.setScalar(0),sl.setScalar(0),ol.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(il,o.x),r.addScaledVector(sl,o.y),r.addScaledVector(ol,o.z),r}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Pi.subVectors(t,e),Yn.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Yn.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;js.subVectors(s,n),Zs.subVectors(o,n),tl.subVectors(t,n);const c=js.dot(tl),l=Zs.dot(tl);if(c<=0&&l<=0)return e.copy(n);el.subVectors(t,s);const h=js.dot(el),u=Zs.dot(el);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(js,r);nl.subVectors(t,o);const p=js.dot(nl),g=Zs.dot(nl);if(g>=0&&p<=g)return e.copy(o);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Zs,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Td.subVectors(o,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Td,a);const f=1/(m+v+d);return r=v*f,a=d*f,e.copy(n).addScaledVector(js,r).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=_u(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=rl(r,o,t+1/3),this.g=rl(r,o,t),this.b=rl(r,o,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=se){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=se){const n=e0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=se){return le.fromWorkingColorSpace(hn.copy(this),t),Math.round(je(hn.r*255,0,255))*65536+Math.round(je(hn.g*255,0,255))*256+Math.round(je(hn.b*255,0,255))}getHexString(t=se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,s=hn.g,o=hn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=se){le.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,s=hn.b;return t!==se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(oa);const n=wr(Zi.h,oa.h,e),s=wr(Zi.s,oa.s,e),o=wr(Zi.l,oa.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new gt;gt.NAMES=e0;let Fg=0;class Vi extends Ho{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=_i(),this.name="",this.blending=Cs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==th&&(n.blendSrc=this.blendSrc),this.blendDst!==eh&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ro&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ld&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xe extends Vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new E,ra=new st;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oh,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),o=Me(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}}class n0 extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class i0 extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bt extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kg=0;const kn=new oe,al=new we,Ks=new E,Tn=new hs,Ko=new hs,tn=new E;class xe extends Ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?i0:n0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ee().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Tn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Tn.min,Ko.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,Ko.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(Ko.min),Tn.expandByPoint(Ko.max))}Tn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)tn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(t,l),tn.add(Ks)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new E,c[A]=new E;const l=new E,h=new E,u=new E,d=new st,p=new st,g=new st,v=new E,m=new E;function f(A,S,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(o,A),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,w),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(v),a[S].add(v),a[w].add(v),c[A].add(m),c[S].add(m),c[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,S=x.length;A<S;++A){const w=x[A],P=w.start,F=w.count;for(let k=P,W=P+F;k<W;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const _=new E,y=new E,b=new E,M=new E;function C(A){b.fromBufferAttribute(s,A),M.copy(b);const S=a[A];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(M,S);const P=y.dot(c[A])<0?-1:1;r.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,S=x.length;A<S;++A){const w=x[A],P=w.start,F=w.count;for(let k=P,W=P+F;k<W;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new E,o=new E,r=new E,a=new E,c=new E,l=new E,h=new E,u=new E;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ad=new oe,ms=new bc,aa=new Fs,Cd=new E,ca=new E,la=new E,ha=new E,cl=new E,ua=new E,Rd=new E,da=new E;class I extends we{constructor(t=new xe,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ua.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(cl.fromBufferAttribute(u,t),r?ua.addScaledVector(cl,h):ua.addScaledVector(cl.sub(e),h))}e.add(ua)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(o),ms.copy(t.ray).recast(t.near),!(aa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(aa,Cd)===null||ms.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Ad.copy(o).invert(),ms.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,b=_;y<b;y+=3){const M=a.getX(y),C=a.getX(y+1),A=a.getX(y+2);s=fa(this,f,t,n,l,h,u,M,C,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=fa(this,r,t,n,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,b=_;y<b;y+=3){const M=y,C=y+1,A=y+2;s=fa(this,f,t,n,l,h,u,M,C,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=m,_=m+1,y=m+2;s=fa(this,r,t,n,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Og(i,t,e,n,s,o,r,a){let c;if(t.side===fn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===yi,a),c===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:i}}function fa(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,ca),i.getVertexPosition(c,la),i.getVertexPosition(l,ha);const h=Og(i,t,e,n,ca,la,ha,Rd);if(h){const u=new E;Hn.getBarycoord(Rd,ca,la,ha,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,a,c,l,u,new st)),o&&(h.uv1=Hn.getInterpolatedAttribute(o,a,c,l,u,new st)),r&&(h.normal=Hn.getInterpolatedAttribute(r,a,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new E,materialIndex:0};Hn.getNormal(ca,la,ha,d.normal),h.face=d,h.barycoord=u}return h}class Xt extends xe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(v,m,f,x,_,y,b,M,C,A,S){const w=y/C,P=b/A,F=y/2,k=b/2,W=M/2,$=C+1,D=A+1;let O=0,N=0;const B=new E;for(let V=0;V<D;V++){const J=V*P-k;for(let et=0;et<$;et++){const ht=et*w-F;B[v]=ht*x,B[m]=J*_,B[f]=W,l.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[f]=M>0?1:-1,h.push(B.x,B.y,B.z),u.push(et/C),u.push(1-V/A),O+=1}}for(let V=0;V<A;V++)for(let J=0;J<C;J++){const et=d+J+$*V,ht=d+J+$*(V+1),Y=d+(J+1)+$*(V+1),q=d+(J+1)+$*V;c.push(et,ht,q),c.push(ht,Y,q),N+=6}a.addGroup(p,N,S),p+=N,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Uo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){const t={};for(let e=0;e<i.length;e++){const n=Uo(i[e]);for(const s in n)t[s]=n[s]}return t}function zg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function s0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Ls={clone:Uo,merge:xn};var Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends Vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Uo(t.uniforms),this.uniformsGroups=zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class o0 extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new E,Pd=new st,Ld=new st;class Sn extends o0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Ld),e.subVectors(Ld,Pd)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Js=-90,Qs=1;class Gg extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(Js,Qs,t,e);s.layers=this.layers,this.add(s);const o=new Sn(Js,Qs,t,e);o.layers=this.layers,this.add(o);const r=new Sn(Js,Qs,t,e);r.layers=this.layers,this.add(r);const a=new Sn(Js,Qs,t,e);a.layers=this.layers,this.add(a);const c=new Sn(Js,Qs,t,e);c.layers=this.layers,this.add(c);const l=new Sn(Js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class r0 extends an{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Po,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vg extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new r0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),o=new Ze({name:"CubemapFromEquirect",uniforms:Uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:vi});o.uniforms.tEquirect.value=e;const r=new I(s,o),a=e.minFilter;return e.minFilter===As&&(e.minFilter=pi),new Gg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ll=new E,Wg=new E,Xg=new ee;class ts{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ll.subVectors(n,e).cross(Wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xg.getNormalMatrix(t),s=this.coplanarPoint(ll).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Fs,pa=new E;class Mu{constructor(t=new ts,e=new ts,n=new ts,s=new ts,o=new ts,r=new ts){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-o,d-l,m-p,y-f).normalize(),n[1].setComponents(c+o,d+l,m+p,y+f).normalize(),n[2].setComponents(c+r,d+h,m+g,y+x).normalize(),n[3].setComponents(c-r,d-h,m-g,y-x).normalize(),n[4].setComponents(c-a,d-u,m-v,y-_).normalize(),e===Di)n[5].setComponents(c+a,d+u,m+v,y+_).normalize();else if(e===oc)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function a0(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function qg(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Re extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const x=f*d-r;for(let _=0;_<l;_++){const y=_*u-o;g.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<a;x++){const _=x+l*f,y=x+l*(f+1),b=x+1+l*(f+1),M=x+1+l*f;p.push(_,y,M),p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ev=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,zv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Xv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Lx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,t1=`#define DISTANCE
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
}`,e1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,c1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,f1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,x1=`#define TOON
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
}`,_1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,y1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,S1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:$g,alphahash_pars_fragment:Yg,alphamap_fragment:jg,alphamap_pars_fragment:Zg,alphatest_fragment:Kg,alphatest_pars_fragment:Jg,aomap_fragment:Qg,aomap_pars_fragment:tv,batching_pars_vertex:ev,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:ov,iridescence_fragment:rv,bumpmap_pars_fragment:av,clipping_planes_fragment:cv,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:uv,color_fragment:dv,color_pars_fragment:fv,color_pars_vertex:pv,color_vertex:mv,common:gv,cube_uv_reflection_fragment:vv,defaultnormal_vertex:xv,displacementmap_pars_vertex:_v,displacementmap_vertex:yv,emissivemap_fragment:Mv,emissivemap_pars_fragment:wv,colorspace_fragment:Sv,colorspace_pars_fragment:bv,envmap_fragment:Ev,envmap_common_pars_fragment:Tv,envmap_pars_fragment:Av,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:zv,envmap_vertex:Rv,fog_vertex:Pv,fog_pars_vertex:Lv,fog_fragment:Iv,fog_pars_fragment:Dv,gradientmap_pars_fragment:Uv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:kv,lights_pars_begin:Ov,lights_toon_fragment:Bv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:$v,lights_fragment_end:Yv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Jv,map_fragment:Qv,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:ox,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:cx,morphtarget_vertex:lx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:_x,opaque_fragment:yx,packing:Mx,premultiplied_alpha_fragment:wx,project_vertex:Sx,dithering_fragment:bx,dithering_pars_fragment:Ex,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Rx,shadowmap_vertex:Px,shadowmask_pars_fragment:Lx,skinbase_vertex:Ix,skinning_pars_vertex:Dx,skinning_vertex:Ux,skinnormal_vertex:Nx,specularmap_fragment:Fx,specularmap_pars_fragment:kx,tonemapping_fragment:Ox,tonemapping_pars_fragment:zx,transmission_fragment:Bx,transmission_pars_fragment:Hx,uv_pars_fragment:Gx,uv_pars_vertex:Vx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:$x,backgroundCube_vert:Yx,backgroundCube_frag:jx,cube_vert:Zx,cube_frag:Kx,depth_vert:Jx,depth_frag:Qx,distanceRGBA_vert:t1,distanceRGBA_frag:e1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:s1,linedashed_frag:o1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:c1,meshlambert_frag:l1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:d1,meshnormal_frag:f1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:v1,meshtoon_vert:x1,meshtoon_frag:_1,points_vert:y1,points_frag:M1,shadow_vert:w1,shadow_frag:S1,sprite_vert:b1,sprite_frag:E1},xt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},fi={basic:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new gt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:xn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:xn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new gt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:xn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:xn([xt.points,xt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:xn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:xn([xt.common,xt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:xn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:xn([xt.sprite,xt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:xn([xt.common,xt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:xn([xt.lights,xt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};fi.physical={uniforms:xn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ma={r:0,b:0,g:0},vs=new Mi,T1=new oe;function A1(i,t,e,n,s,o,r){const a=new gt(0);let c=o===!0?0:1,l,h,u=null,d=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const y=g(x);y===null?f(a,c):y&&y.isColor&&(f(y,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===wc)?(h===void 0&&(h=new I(new Xt(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Uo(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(_.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(vs)),h.material.toneMapped=le.getTransfer(y.colorSpace)!==ye,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new I(new Re(2,2),new Ze({name:"BackgroundMaterial",uniforms:Uo(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,_){x.getRGB(ma,s0(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:v,addToRenderList:m}}function C1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(w,P,F,k,W){let $=!1;const D=u(k,F,P);o!==D&&(o=D,l(o.object)),$=p(w,k,F,W),$&&g(w,k,F,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,y(w,P,F,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,P,F){const k=F.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let $=W[P.id];$===void 0&&($={},W[P.id]=$);let D=$[k];return D===void 0&&(D=d(c()),$[k]=D),D}function d(w){const P=[],F=[],k=[];for(let W=0;W<e;W++)P[W]=0,F[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:k,object:w,attributes:{},index:null}}function p(w,P,F,k){const W=o.attributes,$=P.attributes;let D=0;const O=F.getAttributes();for(const N in O)if(O[N].location>=0){const V=W[N];let J=$[N];if(J===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;D++}return o.attributesNum!==D||o.index!==k}function g(w,P,F,k){const W={},$=P.attributes;let D=0;const O=F.getAttributes();for(const N in O)if(O[N].location>=0){let V=$[N];V===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));const J={};J.attribute=V,V&&V.data&&(J.data=V.data),W[N]=J,D++}o.attributes=W,o.attributesNum=D,o.index=k}function v(){const w=o.newAttributes;for(let P=0,F=w.length;P<F;P++)w[P]=0}function m(w){f(w,0)}function f(w,P){const F=o.newAttributes,k=o.enabledAttributes,W=o.attributeDivisors;F[w]=1,k[w]===0&&(i.enableVertexAttribArray(w),k[w]=1),W[w]!==P&&(i.vertexAttribDivisor(w,P),W[w]=P)}function x(){const w=o.newAttributes,P=o.enabledAttributes;for(let F=0,k=P.length;F<k;F++)P[F]!==w[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function _(w,P,F,k,W,$,D){D===!0?i.vertexAttribIPointer(w,P,F,W,$):i.vertexAttribPointer(w,P,F,k,W,$)}function y(w,P,F,k){v();const W=k.attributes,$=F.getAttributes(),D=P.defaultAttributeValues;for(const O in $){const N=$[O];if(N.location>=0){let B=W[O];if(B===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){const V=B.normalized,J=B.itemSize,et=t.get(B);if(et===void 0)continue;const ht=et.buffer,Y=et.type,q=et.bytesPerElement,at=Y===i.INT||Y===i.UNSIGNED_INT||B.gpuType===du;if(B.isInterleavedBufferAttribute){const tt=B.data,vt=tt.stride,Ct=B.offset;if(tt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<N.locationSize;Ut++)f(N.location+Ut,tt.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ut=0;Ut<N.locationSize;Ut++)m(N.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Ut=0;Ut<N.locationSize;Ut++)_(N.location+Ut,J/N.locationSize,Y,V,vt*q,(Ct+J/N.locationSize*Ut)*q,at)}else{if(B.isInstancedBufferAttribute){for(let tt=0;tt<N.locationSize;tt++)f(N.location+tt,B.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let tt=0;tt<N.locationSize;tt++)m(N.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let tt=0;tt<N.locationSize;tt++)_(N.location+tt,J/N.locationSize,Y,V,J*q,J/N.locationSize*tt*q,at)}}else if(D!==void 0){const V=D[O];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(N.location,V);break;case 3:i.vertexAttrib3fv(N.location,V);break;case 4:i.vertexAttrib4fv(N.location,V);break;default:i.vertexAttrib1fv(N.location,V)}}}}x()}function b(){A();for(const w in n){const P=n[w];for(const F in P){const k=P[F];for(const W in k)h(k[W].object),delete k[W];delete P[F]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;const P=n[w.id];for(const F in P){const k=P[F];for(const W in k)h(k[W].object),delete k[W];delete P[F]}delete n[w.id]}function C(w){for(const P in n){const F=n[P];if(F[w.id]===void 0)continue;const k=F[w.id];for(const W in k)h(k[W].object),delete k[W];delete F[w.id]}}function A(){S(),r=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function R1(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function P1(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const A=C===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==mi&&!A)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function L1(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ts,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const x=o?0:n,_=x*4;let y=f.clippingState||null;c.value=y,y=h(g,d,_,p);for(let b=0;b!==_;++b)y[b]=e[b];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const f=p+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==v;++_,y+=4)r.copy(u[_]).applyMatrix4(x,a),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function I1(i){let t=new WeakMap;function e(r,a){return a===lh?r.mapping=Po:a===hh&&(r.mapping=Lo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===lh||a===hh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Vg(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class wu extends o0{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xo=4,Id=[.125,.215,.35,.446,.526,.582],Ss=20,hl=new wu,Dd=new gt;let ul=null,dl=0,fl=0,pl=!1;const ys=(1+Math.sqrt(5))/2,to=1/ys,Ud=[new E(-ys,to,0),new E(ys,to,0),new E(-to,0,ys),new E(to,0,ys),new E(0,ys,-to),new E(0,ys,to),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class zh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Po||t.mapping===Lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:xi,format:ei,colorSpace:Bo,depthBuffer:!1},s=Nd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D1(o)),this._blurMaterial=U1(o,t,e)}return s}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,n,s){const a=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Dd),h.toneMapping=os,h.autoClear=!1;const p=new Xe({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new I(new Xt,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Dd),v=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):x===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const _=this._cubeSize;ga(s,x*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Po||t.mapping===Lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new I(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,hl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Ud[(s-o-1)%Ud.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Ss-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):Ss;m>Ss&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ss}`);const f=[];let x=0;for(let C=0;C<Ss;++C){const A=C/v,S=Math.exp(-A*A/2);f.push(S),C===0?x+=S:C<m&&(x+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const y=this._sizeLods[s],b=3*y*(s>_-xo?s-_+xo:0),M=4*(this._cubeSize-y);ga(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,hl)}}function D1(i){const t=[],e=[],n=[];let s=i;const o=i-xo+1+Id.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-xo?c=Id[r-i+xo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),_=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let M=0;M<p;M++){const C=M%3*2/3-1,A=M>2?0:-1,S=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];x.set(S,v*g*M),_.set(d,m*g*M);const w=[M,M,M,M,M,M];y.set(w,f*g*M)}const b=new xe;b.setAttribute("position",new Be(x,v)),b.setAttribute("uv",new Be(_,m)),b.setAttribute("faceIndex",new Be(y,f)),t.push(b),s>xo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nd(i,t,e){const n=new Dn(i,t,e);return n.texture.mapping=wc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function U1(i,t,e){const n=new Float32Array(Ss),s=new E(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Fd(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function kd(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function N1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===lh||c===hh,h=c===Po||c===Lo;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new zh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function F1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k1(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",r),delete s[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let _=0,y=x.length;_<y;_+=3){const b=x[_+0],M=x[_+1],C=x[_+2];d.push(b,M,M,C,C,b)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const b=_+0,M=_+1,C=_+2;d.push(b,M,M,C,C,b)}}else return;const m=new(Jp(d)?i0:n0)(d,1);m.version=v;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function O1(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,p){i.drawElements(n,p,o,d*r),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,o,d*r,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B1(i,t,e){const n=new WeakMap,s=new me;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const M=new Float32Array(y*b*4*u),C=new t0(M,y,b,u);C.type=mi,C.needsUpdate=!0;const A=_*4;for(let w=0;w<u;w++){const P=m[w],F=f[w],k=x[w],W=y*b*4*w;for(let $=0;$<P.count;$++){const D=$*A;p===!0&&(s.fromBufferAttribute(P,$),M[W+D+0]=s.x,M[W+D+1]=s.y,M[W+D+2]=s.z,M[W+D+3]=0),g===!0&&(s.fromBufferAttribute(F,$),M[W+D+4]=s.x,M[W+D+5]=s.y,M[W+D+6]=s.z,M[W+D+7]=0),v===!0&&(s.fromBufferAttribute(k,$),M[W+D+8]=s.x,M[W+D+9]=s.y,M[W+D+10]=s.z,M[W+D+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new st(y,b)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function H1(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class c0 extends an{constructor(t,e,n,s,o,r,a,c,l,h=So){if(h!==So&&h!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===So&&(n=Ps),n===void 0&&h===Do&&(n=Io),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const l0=new an,Od=new c0(1,1),h0=new t0,u0=new Cg,d0=new r0,zd=[],Bd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function Go(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=zd[s];if(o===void 0&&(o=new Float32Array(s),zd[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function q1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),Je(e,n)}}function $1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),Je(e,n)}}function Y1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),Je(e,n)}}function j1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function J1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Q1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function i_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Od.compareFunction=Kp,o=Od):o=l0,e.setTexture2D(t||o,s)}function s_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||u0,s)}function o_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||d0,s)}function r_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||h0,s)}function a_(i){switch(i){case 5126:return G1;case 35664:return V1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return $1;case 35676:return Y1;case 5124:case 35670:return j1;case 35667:case 35671:return Z1;case 35668:case 35672:return K1;case 35669:case 35673:return J1;case 5125:return Q1;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return r_}}function c_(i,t){i.uniform1fv(this.addr,t)}function l_(i,t){const e=Go(t,this.size,2);i.uniform2fv(this.addr,e)}function h_(i,t){const e=Go(t,this.size,3);i.uniform3fv(this.addr,e)}function u_(i,t){const e=Go(t,this.size,4);i.uniform4fv(this.addr,e)}function d_(i,t){const e=Go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f_(i,t){const e=Go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p_(i,t){const e=Go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m_(i,t){i.uniform1iv(this.addr,t)}function g_(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function x_(i,t){i.uniform4iv(this.addr,t)}function __(i,t){i.uniform1uiv(this.addr,t)}function y_(i,t){i.uniform2uiv(this.addr,t)}function M_(i,t){i.uniform3uiv(this.addr,t)}function w_(i,t){i.uniform4uiv(this.addr,t)}function S_(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Je(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||l0,o[r])}function b_(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Je(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||u0,o[r])}function E_(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Je(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||d0,o[r])}function T_(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Je(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||h0,o[r])}function A_(i){switch(i){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return v_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return y_;case 36295:return M_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}class C_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}}class R_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}}class P_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ml=/(\w+)(\])?(\[|\.)?/g;function Wd(i,t){i.seq.push(t),i.map[t.id]=t}function L_(i,t,e){const n=i.name,s=n.length;for(ml.lastIndex=0;;){const o=ml.exec(n),r=ml.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Wd(e,l===void 0?new C_(a,i,t):new R_(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new P_(a),Wd(e,u)),e=u}}}class Ka{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);L_(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Xd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const I_=37297;let D_=0;function U_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const qd=new ee;function N_(i){le._getMatrix(qd,le.workingColorSpace,i);const t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Sc:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $d(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+U_(i.getShaderSource(t),r)}else return s}function F_(i,t){const e=N_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k_(i,t){let e;switch(t){case Np:e="Linear";break;case Fp:e="Reinhard";break;case kp:e="Cineon";break;case uu:e="ACESFilmic";break;case Op:e="AgX";break;case zp:e="Neutral";break;case qm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const va=new E;function O_(){le.getLuminanceCoefficients(va);const i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function B_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function mr(i){return i!==""}function Yd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(G_,W_)}const V_=new Map;function W_(i,t){let e=ie[t];if(e===void 0){const n=V_.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bh(e)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Kd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Y_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Po:case Lo:t="ENVMAP_TYPE_CUBE";break;case wc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Lo:t="ENVMAP_MODE_REFRACTION";break}return t}function Z_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Up:t="ENVMAP_BLENDING_MULTIPLY";break;case Wm:t="ENVMAP_BLENDING_MIX";break;case Xm:t="ENVMAP_BLENDING_ADD";break}return t}function K_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J_(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=$_(e),l=Y_(e),h=j_(e),u=Z_(e),d=K_(e),p=z_(e),g=B_(o),v=s.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),f.length>0&&(f+=`
`)):(m=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),f=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?ie.tonemapping_pars_fragment:"",e.toneMapping!==os?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),r=Bh(r),r=Yd(r,e),r=jd(r,e),a=Bh(a),a=Yd(a,e),a=jd(a,e),r=Zd(r),a=Zd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=x+m+r,y=x+f+a,b=Xd(s,s.VERTEX_SHADER,_),M=Xd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(b).trim(),W=s.getShaderInfoLog(M).trim();let $=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,M);else{const O=$d(s,b,"vertex"),N=$d(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+O+`
`+N)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||W==="")&&(D=!1);D&&(P.diagnostics={runnable:$,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(b),s.deleteShader(M),A=new Ka(s,v),S=H_(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,I_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}let Q_=0;class ty{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ey(t),e.set(t,n)),n}}class ey{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}}function ny(i,t,e,n,s,o,r){const a=new yu,c=new ty,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,P,F,k){const W=F.fog,$=k.geometry,D=S.isMeshStandardMaterial?F.environment:null,O=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),N=O&&O.mapping===wc?O.image.height:null,B=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const V=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,J=V!==void 0?V.length:0;let et=0;$.morphAttributes.position!==void 0&&(et=1),$.morphAttributes.normal!==void 0&&(et=2),$.morphAttributes.color!==void 0&&(et=3);let ht,Y,q,at;if(B){const _e=fi[B];ht=_e.vertexShader,Y=_e.fragmentShader}else ht=S.vertexShader,Y=S.fragmentShader,c.update(S),q=c.getVertexShaderID(S),at=c.getFragmentShaderID(S);const tt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ct=k.isInstancedMesh===!0,Ut=k.isBatchedMesh===!0,Zt=!!S.map,ot=!!S.matcap,K=!!O,U=!!S.aoMap,Lt=!!S.lightMap,lt=!!S.bumpMap,bt=!!S.normalMap,ut=!!S.displacementMap,Gt=!!S.emissiveMap,Et=!!S.metalnessMap,L=!!S.roughnessMap,T=S.anisotropy>0,X=S.clearcoat>0,nt=S.dispersion>0,ct=S.iridescence>0,it=S.sheen>0,Dt=S.transmission>0,_t=T&&!!S.anisotropyMap,Tt=X&&!!S.clearcoatMap,re=X&&!!S.clearcoatNormalMap,dt=X&&!!S.clearcoatRoughnessMap,Rt=ct&&!!S.iridescenceMap,Vt=ct&&!!S.iridescenceThicknessMap,$t=it&&!!S.sheenColorMap,Pt=it&&!!S.sheenRoughnessMap,ce=!!S.specularMap,ne=!!S.specularColorMap,Ee=!!S.specularIntensityMap,z=Dt&&!!S.transmissionMap,yt=Dt&&!!S.thicknessMap,Q=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,Kt=!!S.extensions;let Ie=os;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ie=i.toneMapping);const cn={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Y,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&k._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&k.instanceColor!==null,instancingMorph:Ct&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Bo,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:ot,envMap:K,envMapMode:K&&O.mapping,envMapCubeUVHeight:N,aoMap:U,lightMap:Lt,bumpMap:lt,normalMap:bt,displacementMap:d&&ut,emissiveMap:Gt,normalMapObjectSpace:bt&&S.normalMapType===Zm,normalMapTangentSpace:bt&&S.normalMapType===Zp,metalnessMap:Et,roughnessMap:L,anisotropy:T,anisotropyMap:_t,clearcoat:X,clearcoatMap:Tt,clearcoatNormalMap:re,clearcoatRoughnessMap:dt,dispersion:nt,iridescence:ct,iridescenceMap:Rt,iridescenceThicknessMap:Vt,sheen:it,sheenColorMap:$t,sheenRoughnessMap:Pt,specularMap:ce,specularColorMap:ne,specularIntensityMap:Ee,transmission:Dt,transmissionMap:z,thicknessMap:yt,gradientMap:Q,opaque:S.transparent===!1&&S.blending===Cs&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:Zt&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:Lt&&v(S.lightMap.channel),bumpMapUv:lt&&v(S.bumpMap.channel),normalMapUv:bt&&v(S.normalMap.channel),displacementMapUv:ut&&v(S.displacementMap.channel),emissiveMapUv:Gt&&v(S.emissiveMap.channel),metalnessMapUv:Et&&v(S.metalnessMap.channel),roughnessMapUv:L&&v(S.roughnessMap.channel),anisotropyMapUv:_t&&v(S.anisotropyMap.channel),clearcoatMapUv:Tt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(S.sheenRoughnessMap.channel),specularMapUv:ce&&v(S.specularMap.channel),specularColorMapUv:ne&&v(S.specularColorMap.channel),specularIntensityMapUv:Ee&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:yt&&v(S.thicknessMap.channel),alphaMapUv:rt&&v(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(bt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Zt||rt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ge,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&S.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function f(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)w.push(P),w.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(w,S),_(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const w=g[S.type];let P;if(w){const F=fi[w];P=Ls.clone(F.uniforms)}else P=S.uniforms;return P}function b(S,w){let P;for(let F=0,k=h.length;F<k;F++){const W=h[F];if(W.cacheKey===w){P=W,++P.usedTimes;break}}return P===void 0&&(P=new J_(i,w,S,o),h.push(P)),P}function M(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:C,programs:h,dispose:A}}function iy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qd(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,g,v,m){const f=r(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,v,m){const f=r(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||sy),n.length>1&&n.sort(d||Jd),s.length>1&&s.sort(d||Jd)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function oy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Qd,i.set(n,[r])):s>=o.length?(r=new Qd,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ry(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new gt};break;case"SpotLight":e={position:new E,direction:new E,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new E,halfWidth:new E,halfHeight:new E};break}return i[t.id]=e,e}}}function ay(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let cy=0;function ly(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hy(i){const t=new ry,e=ay(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const s=new E,o=new oe,r=new oe;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,_=0,y=0,b=0,M=0,C=0;l.sort(ly);for(let S=0,w=l.length;S<w;S++){const P=l[S],F=P.color,k=P.intensity,W=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],k);C++}else if(P.isDirectionalLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,N=e.get(P);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,x++}n.directional[p]=D,p++}else if(P.isSpotLight){const D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(F).multiplyScalar(k),D.distance=W,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[v]=D;const O=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,O.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[v]=O.matrix,P.castShadow){const N=e.get(P);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=$,y++}v++}else if(P.isRectAreaLight){const D=t.get(P);D.color.copy(F).multiplyScalar(k),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=D,m++}else if(P.isPointLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const O=P.shadow,N=e.get(P);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=D,g++}else if(P.isHemisphereLight){const D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(k),D.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[f]=D,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=C,n.version=cy++)}function c(l,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){const _=l[f];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function tf(i){const t=new hy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function uy(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new tf(i),t.set(s,[a])):o>=r.length?(a=new tf(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class dy extends Vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fy extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gy(i,t,e){let n=new Mu;const s=new st,o=new st,r=new me,a=new dy({depthPacking:jm}),c=new fy,l={},h=e.maxTextureSize,u={[yi]:fn,[fn]:yi,[ge]:ge},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:py,fragmentShader:my}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new I(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let f=this.type;this.render=function(M,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(vi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=f!==Ii&&this.type===Ii,W=f===Ii&&this.type!==Ii;for(let $=0,D=M.length;$<D;$++){const O=M[$],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const B=N.getFrameExtents();if(s.multiply(B),o.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/B.x),s.x=o.x*B.x,N.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/B.y),s.y=o.y*B.y,N.mapSize.y=o.y)),N.map===null||k===!0||W===!0){const J=this.type!==Ii?{minFilter:Ln,magFilter:Ln}:{};N.map!==null&&N.map.dispose(),N.map=new Dn(s.x,s.y,J),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const V=N.getViewportCount();for(let J=0;J<V;J++){const et=N.getViewport(J);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),F.viewport(r),N.updateMatrices(O,J),n=N.getFrustum(),y(C,A,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===Ii&&x(N,A),N.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,P)};function x(M,C){const A=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Dn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,A,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,A,p,v,null)}function _(M,C,A,S){let w=null;const P=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)w=P;else if(w=A.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=w.uuid,k=C.uuid;let W=l[F];W===void 0&&(W={},l[F]=W);let $=W[k];$===void 0&&($=w.clone(),W[k]=$,C.addEventListener("dispose",b)),w=$}if(w.visible=C.visible,w.wireframe=C.wireframe,S===Ii?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=i.properties.get(w);F.light=A}return w}function y(M,C,A,S,w){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Ii)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const k=t.update(M),W=M.material;if(Array.isArray(W)){const $=k.groups;for(let D=0,O=$.length;D<O;D++){const N=$[D],B=W[N.materialIndex];if(B&&B.visible){const V=_(M,B,S,w);M.onBeforeShadow(i,M,C,A,k,V,N),i.renderBufferDirect(A,null,k,V,M,N),M.onAfterShadow(i,M,C,A,k,V,N)}}}else if(W.visible){const $=_(M,W,S,w);M.onBeforeShadow(i,M,C,A,k,$,null),i.renderBufferDirect(A,null,k,$,M,null),M.onAfterShadow(i,M,C,A,k,$,null)}}const F=M.children;for(let k=0,W=F.length;k<W;k++)y(F[k],C,A,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(const A in l){const S=l[A],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const vy={[nh]:ih,[sh]:ah,[oh]:ch,[Ro]:rh,[ih]:nh,[ah]:sh,[ch]:oh,[rh]:Ro};function xy(i,t){function e(){let z=!1;const yt=new me;let Q=null;const rt=new me(0,0,0,0);return{setMask:function(St){Q!==St&&!z&&(i.colorMask(St,St,St,St),Q=St)},setLocked:function(St){z=St},setClear:function(St,Mt,Kt,Ie,cn){cn===!0&&(St*=Ie,Mt*=Ie,Kt*=Ie),yt.set(St,Mt,Kt,Ie),rt.equals(yt)===!1&&(i.clearColor(St,Mt,Kt,Ie),rt.copy(yt))},reset:function(){z=!1,Q=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,yt=!1,Q=null,rt=null,St=null;return{setReversed:function(Mt){if(yt!==Mt){const Kt=t.get("EXT_clip_control");yt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const Ie=St;St=null,this.setClear(Ie)}yt=Mt},getReversed:function(){return yt},setTest:function(Mt){Mt?tt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!z&&(i.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(yt&&(Mt=vy[Mt]),rt!==Mt){switch(Mt){case nh:i.depthFunc(i.NEVER);break;case ih:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case Ro:i.depthFunc(i.LEQUAL);break;case oh:i.depthFunc(i.EQUAL);break;case rh:i.depthFunc(i.GEQUAL);break;case ah:i.depthFunc(i.GREATER);break;case ch:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Mt}},setLocked:function(Mt){z=Mt},setClear:function(Mt){St!==Mt&&(yt&&(Mt=1-Mt),i.clearDepth(Mt),St=Mt)},reset:function(){z=!1,Q=null,rt=null,St=null,yt=!1}}}function s(){let z=!1,yt=null,Q=null,rt=null,St=null,Mt=null,Kt=null,Ie=null,cn=null;return{setTest:function(_e){z||(_e?tt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(_e){yt!==_e&&!z&&(i.stencilMask(_e),yt=_e)},setFunc:function(_e,Vn,Ei){(Q!==_e||rt!==Vn||St!==Ei)&&(i.stencilFunc(_e,Vn,Ei),Q=_e,rt=Vn,St=Ei)},setOp:function(_e,Vn,Ei){(Mt!==_e||Kt!==Vn||Ie!==Ei)&&(i.stencilOp(_e,Vn,Ei),Mt=_e,Kt=Vn,Ie=Ei)},setLocked:function(_e){z=_e},setClear:function(_e){cn!==_e&&(i.clearStencil(_e),cn=_e)},reset:function(){z=!1,yt=null,Q=null,rt=null,St=null,Mt=null,Kt=null,Ie=null,cn=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,y=null,b=null,M=null,C=new gt(0,0,0),A=0,S=!1,w=null,P=null,F=null,k=null,W=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,O=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=O>=2);let B=null,V={};const J=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),ht=new me().fromArray(J),Y=new me().fromArray(et);function q(z,yt,Q,rt){const St=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(z,Mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<Q;Kt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(yt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Mt}const at={};at[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),r.setFunc(Ro),lt(!1),bt(rd),tt(i.CULL_FACE),U(vi);function tt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function vt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ct(z,yt){return u[z]!==yt?(i.bindFramebuffer(z,yt),u[z]=yt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Ut(z,yt){let Q=p,rt=!1;if(z){Q=d.get(yt),Q===void 0&&(Q=[],d.set(yt,Q));const St=z.textures;if(Q.length!==St.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Kt=St.length;Mt<Kt;Mt++)Q[Mt]=i.COLOR_ATTACHMENT0+Mt;Q.length=St.length,rt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,rt=!0);rt&&i.drawBuffers(Q)}function Zt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ot={[ws]:i.FUNC_ADD,[Rm]:i.FUNC_SUBTRACT,[Pm]:i.FUNC_REVERSE_SUBTRACT};ot[Lm]=i.MIN,ot[Im]=i.MAX;const K={[Dp]:i.ZERO,[Mc]:i.ONE,[Dm]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[zm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[Nm]:i.DST_ALPHA,[Um]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[Om]:i.ONE_MINUS_DST_COLOR,[Fm]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Gm]:i.CONSTANT_ALPHA,[Vm]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,yt,Q,rt,St,Mt,Kt,Ie,cn,_e){if(z===vi){v===!0&&(vt(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),z!==Ip){if(z!==m||_e!==S){if((f!==ws||y!==ws)&&(i.blendEquation(i.FUNC_ADD),f=ws,y=ws),_e)switch(z){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,_=null,b=null,M=null,C.set(0,0,0),A=0,m=z,S=_e}return}St=St||yt,Mt=Mt||Q,Kt=Kt||rt,(yt!==f||St!==y)&&(i.blendEquationSeparate(ot[yt],ot[St]),f=yt,y=St),(Q!==x||rt!==_||Mt!==b||Kt!==M)&&(i.blendFuncSeparate(K[Q],K[rt],K[Mt],K[Kt]),x=Q,_=rt,b=Mt,M=Kt),(Ie.equals(C)===!1||cn!==A)&&(i.blendColor(Ie.r,Ie.g,Ie.b,cn),C.copy(Ie),A=cn),m=z,S=!1}function Lt(z,yt){z.side===ge?vt(i.CULL_FACE):tt(i.CULL_FACE);let Q=z.side===fn;yt&&(Q=!Q),lt(Q),z.blending===Cs&&z.transparent===!1?U(vi):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const rt=z.stencilWrite;a.setTest(rt),rt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function bt(z){z!==Am?(tt(i.CULL_FACE),z!==P&&(z===rd?i.cullFace(i.BACK):z===Cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),P=z}function ut(z){z!==F&&(D&&i.lineWidth(z),F=z)}function Gt(z,yt,Q){z?(tt(i.POLYGON_OFFSET_FILL),(k!==yt||W!==Q)&&(i.polygonOffset(yt,Q),k=yt,W=Q)):vt(i.POLYGON_OFFSET_FILL)}function Et(z){z?tt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+$-1),B!==z&&(i.activeTexture(z),B=z)}function T(z,yt,Q){Q===void 0&&(B===null?Q=i.TEXTURE0+$-1:Q=B);let rt=V[Q];rt===void 0&&(rt={type:void 0,texture:void 0},V[Q]=rt),(rt.type!==z||rt.texture!==yt)&&(B!==Q&&(i.activeTexture(Q),B=Q),i.bindTexture(z,yt||at[z]),rt.type=z,rt.texture=yt)}function X(){const z=V[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(z){ht.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ht.copy(z))}function Pt(z){Y.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Y.copy(z))}function ce(z,yt){let Q=l.get(yt);Q===void 0&&(Q=new WeakMap,l.set(yt,Q));let rt=Q.get(z);rt===void 0&&(rt=i.getUniformBlockIndex(yt,z.name),Q.set(z,rt))}function ne(z,yt){const rt=l.get(yt).get(z);c.get(yt)!==rt&&(i.uniformBlockBinding(yt,rt,z.__bindingPointIndex),c.set(yt,rt))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,V={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,y=null,b=null,M=null,C=new gt(0,0,0),A=0,S=!1,w=null,P=null,F=null,k=null,W=null,ht.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:vt,bindFramebuffer:Ct,drawBuffers:Ut,useProgram:Zt,setBlending:U,setMaterial:Lt,setFlipSided:lt,setCullFace:bt,setLineWidth:ut,setPolygonOffset:Gt,setScissorTest:Et,activeTexture:L,bindTexture:T,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:ct,texImage2D:Rt,texImage3D:Vt,updateUBOMapping:ce,uniformBlockBinding:ne,texStorage2D:re,texStorage3D:dt,texSubImage2D:it,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Tt,scissor:$t,viewport:Pt,reset:Ee}}function ef(i,t,e,n){const s=_y(n);switch(e){case Wp:return i*t;case qp:return i*t;case $p:return i*t*2;case mu:return i*t/s.components*s.byteLength;case gu:return i*t/s.components*s.byteLength;case Yp:return i*t*2/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case Xp:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case xu:return i*t*4/s.components*s.byteLength;case qa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:case mh:return Math.max(i,16)*Math.max(t,8)/4;case dh:case ph:return Math.max(i,8)*Math.max(t,8)/2;case gh:case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Za:case Dh:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jp:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fh:case kh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _y(i){switch(i){case zi:case Hp:return{byteLength:1,components:1};case Pr:case Gp:case xi:return{byteLength:2,components:1};case fu:case pu:return{byteLength:2,components:4};case Ps:case du:case mi:return{byteLength:4,components:1};case Vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function yy(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):Ir("canvas")}function v(L,T,X){let nt=1;const ct=Et(L);if((ct.width>X||ct.height>X)&&(nt=X/Math.max(ct.width,ct.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const it=Math.floor(nt*ct.width),Dt=Math.floor(nt*ct.height);u===void 0&&(u=g(it,Dt));const _t=T?g(it,Dt):u;return _t.width=it,_t.height=Dt,_t.getContext("2d").drawImage(L,0,0,it,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+it+"x"+Dt+")."),_t}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,T,X,nt,ct=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let it=T;if(T===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),T===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),T===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),T===i.RGBA){const Dt=ct?Sc:le.getTransfer(nt);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=Dt===ye?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(L,T){let X;return L?T===null||T===Ps||T===Io?X=i.DEPTH24_STENCIL8:T===mi?X=i.DEPTH32F_STENCIL8:T===Pr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ps||T===Io?X=i.DEPTH_COMPONENT24:T===mi?X=i.DEPTH_COMPONENT32F:T===Pr&&(X=i.DEPTH_COMPONENT16),X}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ln&&L.minFilter!==pi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){const T=L.target;T.removeEventListener("dispose",M),A(T),T.isVideoTexture&&h.delete(T)}function C(L){const T=L.target;T.removeEventListener("dispose",C),w(T)}function A(L){const T=n.get(L);if(T.__webglInit===void 0)return;const X=L.source,nt=d.get(X);if(nt){const ct=nt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(L),Object.keys(nt).length===0&&d.delete(X)}n.remove(L)}function S(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const X=L.source,nt=d.get(X);delete nt[T.__cacheKey],r.memory.textures--}function w(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ct=0;ct<T.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=L.textures;for(let nt=0,ct=X.length;nt<ct;nt++){const it=n.get(X[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(X[nt])}n.remove(L)}let P=0;function F(){P=0}function k(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function W(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function $(L,T){const X=n.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,L,T);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function D(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){Y(X,L,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function O(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){Y(X,L,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function N(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){q(X,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}const B={[Oi]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[uh]:i.MIRRORED_REPEAT},V={[Ln]:i.NEAREST,[$m]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[pi]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},J={[Km]:i.NEVER,[ig]:i.ALWAYS,[Jm]:i.LESS,[Kp]:i.LEQUAL,[Qm]:i.EQUAL,[ng]:i.GEQUAL,[tg]:i.GREATER,[eg]:i.NOTEQUAL};function et(L,T){if(T.type===mi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===pi||T.magFilter===Vc||T.magFilter===Kr||T.magFilter===As||T.minFilter===pi||T.minFilter===Vc||T.minFilter===Kr||T.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,B[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,B[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,B[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ln||T.minFilter!==Kr&&T.minFilter!==As||T.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ht(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",M));const nt=T.source;let ct=d.get(nt);ct===void 0&&(ct={},d.set(nt,ct));const it=W(T);if(it!==L.__cacheKey){ct[it]===void 0&&(ct[it]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),ct[it].usedTimes++;const Dt=ct[L.__cacheKey];Dt!==void 0&&(ct[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(T)),L.__cacheKey=it,L.__webglTexture=ct[it].texture}return X}function Y(L,T,X){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);const ct=ht(L,T),it=T.source;e.bindTexture(nt,L.__webglTexture,i.TEXTURE0+X);const Dt=n.get(it);if(it.version!==Dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);const _t=le.getPrimaries(le.workingColorSpace),Tt=T.colorSpace===es?null:le.getPrimaries(T.colorSpace),re=T.colorSpace===es||_t===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let dt=v(T.image,!1,s.maxTextureSize);dt=Gt(T,dt);const Rt=o.convert(T.format,T.colorSpace),Vt=o.convert(T.type);let $t=_(T.internalFormat,Rt,Vt,T.colorSpace,T.isVideoTexture);et(nt,T);let Pt;const ce=T.mipmaps,ne=T.isVideoTexture!==!0,Ee=Dt.__version===void 0||ct===!0,z=it.dataReady,yt=b(T,dt);if(T.isDepthTexture)$t=y(T.format===Do,T.type),Ee&&(ne?e.texStorage2D(i.TEXTURE_2D,1,$t,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,$t,dt.width,dt.height,0,Rt,Vt,null));else if(T.isDataTexture)if(ce.length>0){ne&&Ee&&e.texStorage2D(i.TEXTURE_2D,yt,$t,ce[0].width,ce[0].height);for(let Q=0,rt=ce.length;Q<rt;Q++)Pt=ce[Q],ne?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Rt,Vt,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,$t,Pt.width,Pt.height,0,Rt,Vt,Pt.data);T.generateMipmaps=!1}else ne?(Ee&&e.texStorage2D(i.TEXTURE_2D,yt,$t,dt.width,dt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Rt,Vt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,$t,dt.width,dt.height,0,Rt,Vt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,$t,ce[0].width,ce[0].height,dt.depth);for(let Q=0,rt=ce.length;Q<rt;Q++)if(Pt=ce[Q],T.format!==ei)if(Rt!==null)if(ne){if(z)if(T.layerUpdates.size>0){const St=ef(Pt.width,Pt.height,T.format,T.type);for(const Mt of T.layerUpdates){const Kt=Pt.data.subarray(Mt*St/Pt.data.BYTES_PER_ELEMENT,(Mt+1)*St/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Mt,Pt.width,Pt.height,1,Rt,Kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,dt.depth,Rt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,$t,Pt.width,Pt.height,dt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,dt.depth,Rt,Vt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,$t,Pt.width,Pt.height,dt.depth,0,Rt,Vt,Pt.data)}else{ne&&Ee&&e.texStorage2D(i.TEXTURE_2D,yt,$t,ce[0].width,ce[0].height);for(let Q=0,rt=ce.length;Q<rt;Q++)Pt=ce[Q],T.format!==ei?Rt!==null?ne?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Rt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,$t,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Rt,Vt,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,$t,Pt.width,Pt.height,0,Rt,Vt,Pt.data)}else if(T.isDataArrayTexture)if(ne){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,$t,dt.width,dt.height,dt.depth),z)if(T.layerUpdates.size>0){const Q=ef(dt.width,dt.height,T.format,T.type);for(const rt of T.layerUpdates){const St=dt.data.subarray(rt*Q/dt.data.BYTES_PER_ELEMENT,(rt+1)*Q/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,Rt,Vt,St)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Vt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,dt.width,dt.height,dt.depth,0,Rt,Vt,dt.data);else if(T.isData3DTexture)ne?(Ee&&e.texStorage3D(i.TEXTURE_3D,yt,$t,dt.width,dt.height,dt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Vt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,dt.width,dt.height,dt.depth,0,Rt,Vt,dt.data);else if(T.isFramebufferTexture){if(Ee)if(ne)e.texStorage2D(i.TEXTURE_2D,yt,$t,dt.width,dt.height);else{let Q=dt.width,rt=dt.height;for(let St=0;St<yt;St++)e.texImage2D(i.TEXTURE_2D,St,$t,Q,rt,0,Rt,Vt,null),Q>>=1,rt>>=1}}else if(ce.length>0){if(ne&&Ee){const Q=Et(ce[0]);e.texStorage2D(i.TEXTURE_2D,yt,$t,Q.width,Q.height)}for(let Q=0,rt=ce.length;Q<rt;Q++)Pt=ce[Q],ne?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Rt,Vt,Pt):e.texImage2D(i.TEXTURE_2D,Q,$t,Rt,Vt,Pt);T.generateMipmaps=!1}else if(ne){if(Ee){const Q=Et(dt);e.texStorage2D(i.TEXTURE_2D,yt,$t,Q.width,Q.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Vt,dt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Rt,Vt,dt);m(T)&&f(nt),Dt.__version=it.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function q(L,T,X){if(T.image.length!==6)return;const nt=ht(L,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);const it=n.get(ct);if(ct.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);const Dt=le.getPrimaries(le.workingColorSpace),_t=T.colorSpace===es?null:le.getPrimaries(T.colorSpace),Tt=T.colorSpace===es||Dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const re=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!re&&!dt?Rt[rt]=v(T.image[rt],!0,s.maxCubemapSize):Rt[rt]=dt?T.image[rt].image:T.image[rt],Rt[rt]=Gt(T,Rt[rt]);const Vt=Rt[0],$t=o.convert(T.format,T.colorSpace),Pt=o.convert(T.type),ce=_(T.internalFormat,$t,Pt,T.colorSpace),ne=T.isVideoTexture!==!0,Ee=it.__version===void 0||nt===!0,z=ct.dataReady;let yt=b(T,Vt);et(i.TEXTURE_CUBE_MAP,T);let Q;if(re){ne&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ce,Vt.width,Vt.height);for(let rt=0;rt<6;rt++){Q=Rt[rt].mipmaps;for(let St=0;St<Q.length;St++){const Mt=Q[St];T.format!==ei?$t!==null?ne?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,Mt.width,Mt.height,$t,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,ce,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,Mt.width,Mt.height,$t,Pt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,ce,Mt.width,Mt.height,0,$t,Pt,Mt.data)}}}else{if(Q=T.mipmaps,ne&&Ee){Q.length>0&&yt++;const rt=Et(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ce,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,$t,Pt,Rt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ce,Rt[rt].width,Rt[rt].height,0,$t,Pt,Rt[rt].data);for(let St=0;St<Q.length;St++){const Kt=Q[St].image[rt].image;ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Kt.width,Kt.height,$t,Pt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,ce,Kt.width,Kt.height,0,$t,Pt,Kt.data)}}else{ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,$t,Pt,Rt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ce,$t,Pt,Rt[rt]);for(let St=0;St<Q.length;St++){const Mt=Q[St];ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,$t,Pt,Mt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,ce,$t,Pt,Mt.image[rt])}}}m(T)&&f(i.TEXTURE_CUBE_MAP),it.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function at(L,T,X,nt,ct,it){const Dt=o.convert(X.format,X.colorSpace),_t=o.convert(X.type),Tt=_(X.internalFormat,Dt,_t,X.colorSpace),re=n.get(T),dt=n.get(X);if(dt.__renderTarget=T,!re.__hasExternalTextures){const Rt=Math.max(1,T.width>>it),Vt=Math.max(1,T.height>>it);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,it,Tt,Rt,Vt,T.depth,0,Dt,_t,null):e.texImage2D(ct,it,Tt,Rt,Vt,0,Dt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ct,dt.__webglTexture,0,lt(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ct,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(L,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const nt=T.depthTexture,ct=nt&&nt.isDepthTexture?nt.type:null,it=y(T.stencilBuffer,ct),Dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=lt(T);bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,it,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,it,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,it,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{const nt=T.textures;for(let ct=0;ct<nt.length;ct++){const it=nt[ct],Dt=o.convert(it.format,it.colorSpace),_t=o.convert(it.type),Tt=_(it.internalFormat,Dt,_t,it.colorSpace),re=lt(T);X&&bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Tt,T.width,T.height):bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);const ct=nt.__webglTexture,it=lt(T);if(T.depthTexture.format===So)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(T.depthTexture.format===Do)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Ct(L){const T=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){const ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",ct)};nt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=nt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");vt(T.__webglFramebuffer,L)}else if(X){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),tt(T.__webglDepthbuffer[nt],L,!1);else{const ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),tt(T.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(L,T,X){const nt=n.get(L);T!==void 0&&at(nt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ct(L)}function Zt(L){const T=L.texture,X=n.get(L),nt=n.get(T);L.addEventListener("dispose",C);const ct=L.textures,it=L.isWebGLCubeRenderTarget===!0,Dt=ct.length>1;if(Dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,r.memory.textures++),it){X.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[_t]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)X.__webglFramebuffer[_t][Tt]=i.createFramebuffer()}else X.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)X.__webglFramebuffer[_t]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let _t=0,Tt=ct.length;_t<Tt;_t++){const re=n.get(ct[_t]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&bt(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){const Tt=ct[_t];X.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[_t]);const re=o.convert(Tt.format,Tt.colorSpace),dt=o.convert(Tt.type),Rt=_(Tt.internalFormat,re,dt,Tt.colorSpace,L.isXRRenderTarget===!0),Vt=lt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,X.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),et(i.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)at(X.__webglFramebuffer[_t][Tt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt);else at(X.__webglFramebuffer[_t],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(T)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,Tt=ct.length;_t<Tt;_t++){const re=ct[_t],dt=n.get(re);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),et(i.TEXTURE_2D,re),at(X.__webglFramebuffer,L,re,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),m(re)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_t=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,nt.__webglTexture),et(_t,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)at(X.__webglFramebuffer[Tt],L,T,i.COLOR_ATTACHMENT0,_t,Tt);else at(X.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,_t,0);m(T)&&f(_t),e.unbindTexture()}L.depthBuffer&&Ct(L)}function ot(L){const T=L.textures;for(let X=0,nt=T.length;X<nt;X++){const ct=T[X];if(m(ct)){const it=x(L),Dt=n.get(ct).__webglTexture;e.bindTexture(it,Dt),f(it),e.unbindTexture()}}}const K=[],U=[];function Lt(L){if(L.samples>0){if(bt(L)===!1){const T=L.textures,X=L.width,nt=L.height;let ct=i.COLOR_BUFFER_BIT;const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),_t=T.length>1;if(_t)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const re=n.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,X,nt,0,0,X,nt,ct,i.NEAREST),c===!0&&(K.length=0,U.length=0,K.push(i.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(it),U.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const re=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function lt(L){return Math.min(s.maxSamples,L.samples)}function bt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(L){const T=r.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Gt(L,T){const X=L.colorSpace,nt=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Bo&&X!==es&&(le.getTransfer(X)===ye?(nt!==ei||ct!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Et(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=Ut,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=at,this.useMultisampledRTT=bt}function My(i,t){function e(n,s=es){let o;const r=le.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return i.BYTE;if(n===Gp)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===du)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Wp)return i.ALPHA;if(n===Xp)return i.RGB;if(n===ei)return i.RGBA;if(n===qp)return i.LUMINANCE;if(n===$p)return i.LUMINANCE_ALPHA;if(n===So)return i.DEPTH_COMPONENT;if(n===Do)return i.DEPTH_STENCIL;if(n===mu)return i.RED;if(n===gu)return i.RED_INTEGER;if(n===Yp)return i.RG;if(n===vu)return i.RG_INTEGER;if(n===xu)return i.RGBA_INTEGER;if(n===qa||n===$a||n===Ya||n===ja)if(r===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===qa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===qa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===fh||n===ph||n===mh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===dh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ph)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gh||n===vh||n===xh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===gh||n===vh)return r===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===xh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_h||n===yh||n===Mh||n===wh||n===Sh||n===bh||n===Eh||n===Th||n===Ah||n===Ch||n===Rh||n===Ph||n===Lh||n===Ih)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===_h)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lh)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ih)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Dh||n===Uh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Za)return r===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jp||n===Nh||n===Fh||n===kh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Za)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class wy extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ft extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sy={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`;class Ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new an,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:by,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ay extends Ho{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const v=new Ty,m=e.getContextAttributes();let f=null,x=null;const _=[],y=[],b=new st;let M=null;const C=new Sn;C.viewport=new me;const A=new Sn;A.viewport=new me;const S=[C,A],w=new wy;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let q=_[Y];return q===void 0&&(q=new gl,_[Y]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Y){let q=_[Y];return q===void 0&&(q=new gl,_[Y]=q),q.getGripSpace()},this.getHand=function(Y){let q=_[Y];return q===void 0&&(q=new gl,_[Y]=q),q.getHandSpace()};function k(Y){const q=y.indexOf(Y.inputSource);if(q===-1)return;const at=_[q];at!==void 0&&(at.update(Y.inputSource,Y.frame,l||r),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<_.length;Y++){const q=y[Y];q!==null&&(y[Y]=null,_[Y].disconnect(q))}P=null,F=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,x=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){const q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Dn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,at=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?Do:So,at=m.stencil?Io:Ps);const vt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Dn(d.textureWidth,d.textureHeight,{format:ei,type:zi,depthTexture:new c0(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Y){for(let q=0;q<Y.removed.length;q++){const at=Y.removed[q],tt=y.indexOf(at);tt>=0&&(y[tt]=null,_[tt].disconnect(at))}for(let q=0;q<Y.added.length;q++){const at=Y.added[q];let tt=y.indexOf(at);if(tt===-1){for(let Ct=0;Ct<_.length;Ct++)if(Ct>=y.length){y.push(at),tt=Ct;break}else if(y[Ct]===null){y[Ct]=at,tt=Ct;break}if(tt===-1)break}const vt=_[tt];vt&&vt.connect(at)}}const D=new E,O=new E;function N(Y,q,at){D.setFromMatrixPosition(q.matrixWorld),O.setFromMatrixPosition(at.matrixWorld);const tt=D.distanceTo(O),vt=q.projectionMatrix.elements,Ct=at.projectionMatrix.elements,Ut=vt[14]/(vt[10]-1),Zt=vt[14]/(vt[10]+1),ot=(vt[9]+1)/vt[5],K=(vt[9]-1)/vt[5],U=(vt[8]-1)/vt[0],Lt=(Ct[8]+1)/Ct[0],lt=Ut*U,bt=Ut*Lt,ut=tt/(-U+Lt),Gt=ut*-U;if(q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Gt),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Et=Ut+ut,L=Zt+ut,T=lt-Gt,X=bt+(tt-Gt),nt=ot*Zt/L*Et,ct=K*Zt/L*Et;Y.projectionMatrix.makePerspective(T,X,nt,ct,Et,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function B(Y,q){q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let q=Y.near,at=Y.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(at=v.depthFar)),w.near=A.near=C.near=q,w.far=A.far=C.far=at,(P!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,F=w.far),C.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,w.layers.mask=C.layers.mask|A.layers.mask;const tt=Y.parent,vt=w.cameras;B(w,tt);for(let Ct=0;Ct<vt.length;Ct++)B(vt[Ct],tt);vt.length===2?N(w,C,A):w.projectionMatrix.copy(C.projectionMatrix),V(Y,w,tt)};function V(Y,q,at){at===null?Y.matrix.copy(q.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Lr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let J=null;function et(Y,q){if(h=q.getViewerPose(l||r),g=q,h!==null){const at=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let tt=!1;at.length!==w.cameras.length&&(w.cameras.length=0,tt=!0);for(let Ct=0;Ct<at.length;Ct++){const Ut=at[Ct];let Zt=null;if(p!==null)Zt=p.getViewport(Ut);else{const K=u.getViewSubImage(d,Ut);Zt=K.viewport,Ct===0&&(t.setRenderTargetTextures(x,K.colorTexture,d.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(x))}let ot=S[Ct];ot===void 0&&(ot=new Sn,ot.layers.enable(Ct),ot.viewport=new me,S[Ct]=ot),ot.matrix.fromArray(Ut.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ut.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ct===0&&(w.matrix.copy(ot.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),tt===!0&&w.cameras.push(ot)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){const Ct=u.getDepthInformation(at[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,s.renderState)}}for(let at=0;at<_.length;at++){const tt=y[at],vt=_[at];tt!==null&&vt!==void 0&&vt.update(tt,q,l||r)}J&&J(Y,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}const ht=new a0;ht.setAnimationLoop(et),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}}const xs=new Mi,Cy=new oe;function Ry(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,s0(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),v(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,x,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,xs.copy(y),xs.x*=-1,xs.y*=-1,xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(xs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,x,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Py(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));const b=_.program;n.updateUBOMapping(x,b);const M=t.render.frame;o[x.id]!==M&&(d(x),o[x.id]=M)}function h(x){const _=u();x.__bindingPointIndex=_;const y=i.createBuffer(),b=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,C=y.length;M<C;M++){const A=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,w=A.length;S<w;S++){const P=A[S];if(p(P,M,S,b)===!0){const F=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let $=0;$<k.length;$++){const D=k[$],O=v(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+W,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,W),W+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,_,y,b){const M=x.value,C=_+"_"+y;if(b[C]===void 0)return typeof M=="number"||typeof M=="boolean"?b[C]=M:b[C]=M.clone(),!0;{const A=b[C];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[C]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(x){const _=x.uniforms;let y=0;const b=16;for(let C=0,A=_.length;C<A;C++){const S=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,P=S.length;w<P;w++){const F=S[w],k=Array.isArray(F.value)?F.value:[F.value];for(let W=0,$=k.length;W<$;W++){const D=k[W],O=v(D),N=y%b,B=N%O.boundary,V=N+B;y+=B,V!==0&&b-V<O.storage&&(y+=b-V),F.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=O.storage}}}const M=y%b;return M>0&&(y+=b-M),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function f(){for(const x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:c,update:l,dispose:f}}class Ly{constructor(t={}){const{canvas:e=yg(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=se,this.toneMapping=os,this.toneMappingExposure=1;const y=this;let b=!1,M=0,C=0,A=null,S=-1,w=null;const P=new me,F=new me;let k=null;const W=new gt(0);let $=0,D=e.width,O=e.height,N=1,B=null,V=null;const J=new me(0,0,D,O),et=new me(0,0,D,O);let ht=!1;const Y=new Mu;let q=!1,at=!1;const tt=new oe,vt=new oe,Ct=new E,Ut=new me,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function K(){return A===null?N:1}let U=n;function Lt(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hu}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){const H="webgl2";if(U=Lt(H,R),U===null)throw Lt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let lt,bt,ut,Gt,Et,L,T,X,nt,ct,it,Dt,_t,Tt,re,dt,Rt,Vt,$t,Pt,ce,ne,Ee,z;function yt(){lt=new F1(U),lt.init(),ne=new My(U,lt),bt=new P1(U,lt,t,ne),ut=new xy(U,lt),bt.reverseDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Gt=new z1(U),Et=new iy,L=new yy(U,lt,ut,Et,bt,ne,Gt),T=new I1(y),X=new N1(y),nt=new qg(U),Ee=new C1(U,nt),ct=new k1(U,nt,Gt,Ee),it=new H1(U,ct,nt,Gt),$t=new B1(U,bt,L),dt=new L1(Et),Dt=new ny(y,T,X,lt,bt,Ee,dt),_t=new Ry(y,Et),Tt=new oy,re=new uy(lt),Vt=new A1(y,T,X,ut,it,p,c),Rt=new gy(y,it,bt),z=new Py(U,Gt,bt,ut),Pt=new R1(U,lt,Gt),ce=new O1(U,lt,Gt),Gt.programs=Dt.programs,y.capabilities=bt,y.extensions=lt,y.properties=Et,y.renderLists=Tt,y.shadowMap=Rt,y.state=ut,y.info=Gt}yt();const Q=new Ay(y,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(D,O,!1))},this.getSize=function(R){return R.set(D,O)},this.setSize=function(R,H,j=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,O=H,e.width=Math.floor(R*N),e.height=Math.floor(H*N),j===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(D*N,O*N).floor()},this.setDrawingBufferSize=function(R,H,j){D=R,O=H,N=j,e.width=Math.floor(R*j),e.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,H,j,Z){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,H,j,Z),ut.viewport(P.copy(J).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(et)},this.setScissor=function(R,H,j,Z){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,H,j,Z),ut.scissor(F.copy(et).multiplyScalar(N).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(R){ut.setScissorTest(ht=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,H=!0,j=!0){let Z=0;if(R){let G=!1;if(A!==null){const pt=A.texture.format;G=pt===xu||pt===vu||pt===gu}if(G){const pt=A.texture.type,wt=pt===zi||pt===Ps||pt===Pr||pt===Io||pt===fu||pt===pu,Nt=Vt.getClearColor(),Ft=Vt.getClearAlpha(),Yt=Nt.r,Jt=Nt.g,kt=Nt.b;wt?(g[0]=Yt,g[1]=Jt,g[2]=kt,g[3]=Ft,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Yt,v[1]=Jt,v[2]=kt,v[3]=Ft,U.clearBufferiv(U.COLOR,0,v))}else Z|=U.COLOR_BUFFER_BIT}H&&(Z|=U.DEPTH_BUFFER_BIT),j&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Tt.dispose(),re.dispose(),Et.dispose(),T.dispose(),X.dispose(),it.dispose(),Ee.dispose(),z.dispose(),Dt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Zu),Q.removeEventListener("sessionend",Ku),ds.stop()};function rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=Gt.autoReset,H=Rt.enabled,j=Rt.autoUpdate,Z=Rt.needsUpdate,G=Rt.type;yt(),Gt.autoReset=R,Rt.enabled=H,Rt.autoUpdate=j,Rt.needsUpdate=Z,Rt.type=G}function Mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Kt(R){const H=R.target;H.removeEventListener("dispose",Kt),Ie(H)}function Ie(R){cn(R),Et.remove(R)}function cn(R){const H=Et.get(R).programs;H!==void 0&&(H.forEach(function(j){Dt.releaseProgram(j)}),R.isShaderMaterial&&Dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,Z,G,pt){H===null&&(H=Zt);const wt=G.isMesh&&G.matrixWorld.determinant()<0,Nt=ym(R,H,j,Z,G);ut.setMaterial(Z,wt);let Ft=j.index,Yt=1;if(Z.wireframe===!0){if(Ft=ct.getWireframeAttribute(j),Ft===void 0)return;Yt=2}const Jt=j.drawRange,kt=j.attributes.position;let he=Jt.start*Yt,Te=(Jt.start+Jt.count)*Yt;pt!==null&&(he=Math.max(he,pt.start*Yt),Te=Math.min(Te,(pt.start+pt.count)*Yt)),Ft!==null?(he=Math.max(he,0),Te=Math.min(Te,Ft.count)):kt!=null&&(he=Math.max(he,0),Te=Math.min(Te,kt.count));const Ae=Te-he;if(Ae<0||Ae===1/0)return;Ee.setup(G,Z,Nt,j,Ft);let Mn,de=Pt;if(Ft!==null&&(Mn=nt.get(Ft),de=ce,de.setIndex(Mn)),G.isMesh)Z.wireframe===!0?(ut.setLineWidth(Z.wireframeLinewidth*K()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(G.isLine){let Ot=Z.linewidth;Ot===void 0&&(Ot=1),ut.setLineWidth(Ot*K()),G.isLineSegments?de.setMode(U.LINES):G.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else G.isPoints?de.setMode(U.POINTS):G.isSprite&&de.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)de.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))de.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ot=G._multiDrawStarts,Ti=G._multiDrawCounts,fe=G._multiDrawCount,Wn=Ft?nt.get(Ft).bytesPerElement:1,Bs=Et.get(Z).currentProgram.getUniforms();for(let bn=0;bn<fe;bn++)Bs.setValue(U,"_gl_DrawID",bn),de.render(Ot[bn]/Wn,Ti[bn])}else if(G.isInstancedMesh)de.renderInstances(he,Ae,G.count);else if(j.isInstancedBufferGeometry){const Ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ti=Math.min(j.instanceCount,Ot);de.renderInstances(he,Ae,Ti)}else de.render(he,Ae)};function _e(R,H,j){R.transparent===!0&&R.side===ge&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,jr(R,H,j),R.side=yi,R.needsUpdate=!0,jr(R,H,j),R.side=ge):jr(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),f=re.get(j),f.init(H),_.push(f),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),R!==j&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const Z=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pt=G.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){const Nt=pt[wt];_e(Nt,j,G),Z.add(Nt)}else _e(pt,j,G),Z.add(pt)}),_.pop(),f=null,Z},this.compileAsync=function(R,H,j=null){const Z=this.compile(R,H,j);return new Promise(G=>{function pt(){if(Z.forEach(function(wt){Et.get(wt).currentProgram.isReady()&&Z.delete(wt)}),Z.size===0){G(R);return}setTimeout(pt,10)}lt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Vn=null;function Ei(R){Vn&&Vn(R)}function Zu(){ds.stop()}function Ku(){ds.start()}const ds=new a0;ds.setAnimationLoop(Ei),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(R){Vn=R,Q.setAnimationLoop(R),R===null?ds.stop():ds.start()},Q.addEventListener("sessionstart",Zu),Q.addEventListener("sessionend",Ku),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,A),f=re.get(R,_.length),f.init(H),_.push(f),vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(vt),at=this.localClippingEnabled,q=dt.init(this.clippingPlanes,at),m=Tt.get(R,x.length),m.init(),x.push(m),Q.enabled===!0&&Q.isPresenting===!0){const pt=y.xr.getDepthSensingMesh();pt!==null&&zc(pt,H,-1/0,y.sortObjects)}zc(R,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,V),ot=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ot&&Vt.addToRenderList(m,R),this.info.render.frame++,q===!0&&dt.beginShadows();const j=f.state.shadowsArray;Rt.render(j,R,H),q===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,G=m.transmissive;if(f.setupLights(),H.isArrayCamera){const pt=H.cameras;if(G.length>0)for(let wt=0,Nt=pt.length;wt<Nt;wt++){const Ft=pt[wt];Qu(Z,G,R,Ft)}ot&&Vt.render(R);for(let wt=0,Nt=pt.length;wt<Nt;wt++){const Ft=pt[wt];Ju(m,R,Ft,Ft.viewport)}}else G.length>0&&Qu(Z,G,R,H),ot&&Vt.render(R),Ju(m,R,H);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,H),Ee.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(f=_[_.length-1],q===!0&&dt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function zc(R,H,j,Z){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){Z&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);const wt=it.update(R),Nt=R.material;Nt.visible&&m.push(R,wt,Nt,j,Ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const wt=it.update(R),Nt=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ut.copy(wt.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Nt)){const Ft=wt.groups;for(let Yt=0,Jt=Ft.length;Yt<Jt;Yt++){const kt=Ft[Yt],he=Nt[kt.materialIndex];he&&he.visible&&m.push(R,wt,he,j,Ut.z,kt)}}else Nt.visible&&m.push(R,wt,Nt,j,Ut.z,null)}}const pt=R.children;for(let wt=0,Nt=pt.length;wt<Nt;wt++)zc(pt[wt],H,j,Z)}function Ju(R,H,j,Z){const G=R.opaque,pt=R.transmissive,wt=R.transparent;f.setupLightsView(j),q===!0&&dt.setGlobalState(y.clippingPlanes,j),Z&&ut.viewport(P.copy(Z)),G.length>0&&Yr(G,H,j),pt.length>0&&Yr(pt,H,j),wt.length>0&&Yr(wt,H,j),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Qu(R,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Dn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?xi:zi,minFilter:As,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const pt=f.state.transmissionRenderTarget[Z.id],wt=Z.viewport||P;pt.setSize(wt.z,wt.w);const Nt=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(W),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),ot&&Vt.render(j);const Ft=y.toneMapping;y.toneMapping=os;const Yt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),q===!0&&dt.setGlobalState(y.clippingPlanes,Z),Yr(R,j,Z),L.updateMultisampleRenderTarget(pt),L.updateRenderTargetMipmap(pt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,he=H.length;kt<he;kt++){const Te=H[kt],Ae=Te.object,Mn=Te.geometry,de=Te.material,Ot=Te.group;if(de.side===ge&&Ae.layers.test(Z.layers)){const Ti=de.side;de.side=fn,de.needsUpdate=!0,td(Ae,j,Z,Mn,de,Ot),de.side=Ti,de.needsUpdate=!0,Jt=!0}}Jt===!0&&(L.updateMultisampleRenderTarget(pt),L.updateRenderTargetMipmap(pt))}y.setRenderTarget(Nt),y.setClearColor(W,$),Yt!==void 0&&(Z.viewport=Yt),y.toneMapping=Ft}function Yr(R,H,j){const Z=H.isScene===!0?H.overrideMaterial:null;for(let G=0,pt=R.length;G<pt;G++){const wt=R[G],Nt=wt.object,Ft=wt.geometry,Yt=Z===null?wt.material:Z,Jt=wt.group;Nt.layers.test(j.layers)&&td(Nt,H,j,Ft,Yt,Jt)}}function td(R,H,j,Z,G,pt){R.onBeforeRender(y,H,j,Z,G,pt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,H,j,Z,R,pt),G.transparent===!0&&G.side===ge&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,y.renderBufferDirect(j,H,Z,G,R,pt),G.side=yi,G.needsUpdate=!0,y.renderBufferDirect(j,H,Z,G,R,pt),G.side=ge):y.renderBufferDirect(j,H,Z,G,R,pt),R.onAfterRender(y,H,j,Z,G,pt)}function jr(R,H,j){H.isScene!==!0&&(H=Zt);const Z=Et.get(R),G=f.state.lights,pt=f.state.shadowsArray,wt=G.state.version,Nt=Dt.getParameters(R,G.state,pt,H,j),Ft=Dt.getProgramCacheKey(Nt);let Yt=Z.programs;Z.environment=R.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(R.isMeshStandardMaterial?X:T).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",Kt),Yt=new Map,Z.programs=Yt);let Jt=Yt.get(Ft);if(Jt!==void 0){if(Z.currentProgram===Jt&&Z.lightsStateVersion===wt)return nd(R,Nt),Jt}else Nt.uniforms=Dt.getUniforms(R),R.onBeforeCompile(Nt,y),Jt=Dt.acquireProgram(Nt,Ft),Yt.set(Ft,Jt),Z.uniforms=Nt.uniforms;const kt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=dt.uniform),nd(R,Nt),Z.needsLights=wm(R),Z.lightsStateVersion=wt,Z.needsLights&&(kt.ambientLightColor.value=G.state.ambient,kt.lightProbe.value=G.state.probe,kt.directionalLights.value=G.state.directional,kt.directionalLightShadows.value=G.state.directionalShadow,kt.spotLights.value=G.state.spot,kt.spotLightShadows.value=G.state.spotShadow,kt.rectAreaLights.value=G.state.rectArea,kt.ltc_1.value=G.state.rectAreaLTC1,kt.ltc_2.value=G.state.rectAreaLTC2,kt.pointLights.value=G.state.point,kt.pointLightShadows.value=G.state.pointShadow,kt.hemisphereLights.value=G.state.hemi,kt.directionalShadowMap.value=G.state.directionalShadowMap,kt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,kt.spotShadowMap.value=G.state.spotShadowMap,kt.spotLightMatrix.value=G.state.spotLightMatrix,kt.spotLightMap.value=G.state.spotLightMap,kt.pointShadowMap.value=G.state.pointShadowMap,kt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Jt,Z.uniformsList=null,Jt}function ed(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Ka.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function nd(R,H){const j=Et.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function ym(R,H,j,Z,G){H.isScene!==!0&&(H=Zt),L.resetTextureUnits();const pt=H.fog,wt=Z.isMeshStandardMaterial?H.environment:null,Nt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bo,Ft=(Z.isMeshStandardMaterial?X:T).get(Z.envMap||wt),Yt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Jt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!j.morphAttributes.position,he=!!j.morphAttributes.normal,Te=!!j.morphAttributes.color;let Ae=os;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=y.toneMapping);const Mn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=Mn!==void 0?Mn.length:0,Ot=Et.get(Z),Ti=f.state.lights;if(q===!0&&(at===!0||R!==w)){const Fn=R===w&&Z.id===S;dt.setState(Z,R,Fn)}let fe=!1;Z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ti.state.version||Ot.outputColorSpace!==Nt||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==Ft||Z.fog===!0&&Ot.fog!==pt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==Jt||Ot.morphTargets!==kt||Ot.morphNormals!==he||Ot.morphColors!==Te||Ot.toneMapping!==Ae||Ot.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Ot.__version=Z.version);let Wn=Ot.currentProgram;fe===!0&&(Wn=jr(Z,H,G));let Bs=!1,bn=!1,Wo=!1;const Ce=Wn.getUniforms(),ai=Ot.uniforms;if(ut.useProgram(Wn.program)&&(Bs=!0,bn=!0,Wo=!0),Z.id!==S&&(S=Z.id,bn=!0),Bs||w!==R){ut.buffers.depth.getReversed()?(tt.copy(R.projectionMatrix),wg(tt),Sg(tt),Ce.setValue(U,"projectionMatrix",tt)):Ce.setValue(U,"projectionMatrix",R.projectionMatrix),Ce.setValue(U,"viewMatrix",R.matrixWorldInverse);const Wi=Ce.map.cameraPosition;Wi!==void 0&&Wi.setValue(U,Ct.setFromMatrixPosition(R.matrixWorld)),bt.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,bn=!0,Wo=!0)}if(G.isSkinnedMesh){Ce.setOptional(U,G,"bindMatrix"),Ce.setOptional(U,G,"bindMatrixInverse");const Fn=G.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Ce.setValue(U,"boneTexture",Fn.boneTexture,L))}G.isBatchedMesh&&(Ce.setOptional(U,G,"batchingTexture"),Ce.setValue(U,"batchingTexture",G._matricesTexture,L),Ce.setOptional(U,G,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",G._indirectTexture,L),Ce.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",G._colorsTexture,L));const Xo=j.morphAttributes;if((Xo.position!==void 0||Xo.normal!==void 0||Xo.color!==void 0)&&$t.update(G,j,Wn),(bn||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,Ce.setValue(U,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ai.envMap.value=Ft,ai.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(ai.envMapIntensity.value=H.environmentIntensity),bn&&(Ce.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&Mm(ai,Wo),pt&&Z.fog===!0&&_t.refreshFogUniforms(ai,pt),_t.refreshMaterialUniforms(ai,Z,N,O,f.state.transmissionRenderTarget[R.id]),Ka.upload(U,ed(Ot),ai,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ka.upload(U,ed(Ot),ai,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ce.setValue(U,"center",G.center),Ce.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ce.setValue(U,"normalMatrix",G.normalMatrix),Ce.setValue(U,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Fn=Z.uniformsGroups;for(let Wi=0,Xi=Fn.length;Wi<Xi;Wi++){const id=Fn[Wi];z.update(id,Wn),z.bind(id,Wn)}}return Wn}function Mm(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function wm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,H,j){Et.get(R.texture).__webglTexture=H,Et.get(R.depthTexture).__webglTexture=j;const Z=Et.get(R);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const j=Et.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,j=0){A=R,M=H,C=j;let Z=!0,G=null,pt=!1,wt=!1;if(R){const Ft=Et.get(R);if(Ft.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Ft.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Ft.__hasExternalTextures)L.rebindTextures(R,Et.get(R.texture).__webglTexture,Et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&Et.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(wt=!0);const Jt=Et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?G=Jt[H][j]:G=Jt[H],pt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?G=Et.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?G=Jt[j]:G=Jt,P.copy(R.viewport),F.copy(R.scissor),k=R.scissorTest}else P.copy(J).multiplyScalar(N).floor(),F.copy(et).multiplyScalar(N).floor(),k=ht;if(ut.bindFramebuffer(U.FRAMEBUFFER,G)&&Z&&ut.drawBuffers(R,G),ut.viewport(P),ut.scissor(F),ut.setScissorTest(k),pt){const Ft=Et.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,j)}else if(wt){const Ft=Et.get(R.texture),Yt=H||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,j||0,Yt)}S=-1},this.readRenderTargetPixels=function(R,H,j,Z,G,pt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Nt=Nt[wt]),Nt){ut.bindFramebuffer(U.FRAMEBUFFER,Nt);try{const Ft=R.texture,Yt=Ft.format,Jt=Ft.type;if(!bt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Z&&j>=0&&j<=R.height-G&&U.readPixels(H,j,Z,G,ne.convert(Yt),ne.convert(Jt),pt)}finally{const Ft=A!==null?Et.get(A).__webglFramebuffer:null;ut.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,Z,G,pt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Nt=Nt[wt]),Nt){const Ft=R.texture,Yt=Ft.format,Jt=Ft.type;if(!bt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-Z&&j>=0&&j<=R.height-G){ut.bindFramebuffer(U.FRAMEBUFFER,Nt);const kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(H,j,Z,G,ne.convert(Yt),ne.convert(Jt),0);const he=A!==null?Et.get(A).__webglFramebuffer:null;ut.bindFramebuffer(U.FRAMEBUFFER,he);const Te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mg(U,Te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(kt),U.deleteSync(Te),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,j=0){R.isTexture!==!0&&(pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const Z=Math.pow(2,-j),G=Math.floor(R.image.width*Z),pt=Math.floor(R.image.height*Z),wt=H!==null?H.x:0,Nt=H!==null?H.y:0;L.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,wt,Nt,G,pt),ut.unbindTexture()},this.copyTextureToTexture=function(R,H,j=null,Z=null,G=0){R.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1],H=arguments[2],G=arguments[3]||0,j=null);let pt,wt,Nt,Ft,Yt,Jt,kt,he,Te;const Ae=R.isCompressedTexture?R.mipmaps[G]:R.image;j!==null?(pt=j.max.x-j.min.x,wt=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,Yt=j.min.y,Jt=j.isBox3?j.min.z:0):(pt=Ae.width,wt=Ae.height,Nt=Ae.depth||1,Ft=0,Yt=0,Jt=0),Z!==null?(kt=Z.x,he=Z.y,Te=Z.z):(kt=0,he=0,Te=0);const Mn=ne.convert(H.format),de=ne.convert(H.type);let Ot;H.isData3DTexture?(L.setTexture3D(H,0),Ot=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Ot=U.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Ot=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const Ti=U.getParameter(U.UNPACK_ROW_LENGTH),fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Wn=U.getParameter(U.UNPACK_SKIP_PIXELS),Bs=U.getParameter(U.UNPACK_SKIP_ROWS),bn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);const Wo=R.isDataArrayTexture||R.isData3DTexture,Ce=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ai=Et.get(R),Xo=Et.get(H),Fn=Et.get(ai.__renderTarget),Wi=Et.get(Xo.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let Xi=0;Xi<Nt;Xi++)Wo&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(R).__webglTexture,G,Jt+Xi),R.isDepthTexture?(Ce&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(H).__webglTexture,G,Te+Xi),U.blitFramebuffer(Ft,Yt,pt,wt,kt,he,pt,wt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ce?U.copyTexSubImage3D(Ot,G,kt,he,Te+Xi,Ft,Yt,pt,wt):U.copyTexSubImage2D(Ot,G,kt,he,Te+Xi,Ft,Yt,pt,wt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ce?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ot,G,kt,he,Te,pt,wt,Nt,Mn,de,Ae.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,G,kt,he,Te,pt,wt,Nt,Mn,Ae.data):U.texSubImage3D(Ot,G,kt,he,Te,pt,wt,Nt,Mn,de,Ae):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,kt,he,pt,wt,Mn,de,Ae.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,kt,he,Ae.width,Ae.height,Mn,Ae.data):U.texSubImage2D(U.TEXTURE_2D,G,kt,he,pt,wt,Mn,de,Ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ti),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Bs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,bn),G===0&&H.generateMipmaps&&U.generateMipmap(Ot),ut.unbindTexture()},this.copyTextureToTexture3D=function(R,H,j=null,Z=null,G=0){return R.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,j,Z,G)},this.initRenderTarget=function(R){Et.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){M=0,C=0,A=null,ut.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class bu{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new bu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class f0 extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Iy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new E;class rc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),o=Me(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new rc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hr extends Vi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let eo;const Jo=new E,no=new E,io=new E,so=new st,Qo=new st,p0=new oe,xa=new E,tr=new E,_a=new E,nf=new st,vl=new st,sf=new st;class Tc extends we{constructor(t=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Iy(e,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new rc(n,3,0,!1)),eo.setAttribute("uv",new rc(n,2,3,!1))}this.geometry=eo,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),p0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ya(xa.set(-.5,-.5,0),io,r,no,s,o),ya(tr.set(.5,-.5,0),io,r,no,s,o),ya(_a.set(.5,.5,0),io,r,no,s,o),nf.set(0,0),vl.set(1,0),sf.set(1,1);let a=t.ray.intersectTriangle(xa,tr,_a,!1,Jo);if(a===null&&(ya(tr.set(-.5,.5,0),io,r,no,s,o),vl.set(0,1),a=t.ray.intersectTriangle(xa,_a,tr,!1,Jo),a===null))return;const c=t.ray.origin.distanceTo(Jo);c<t.near||c>t.far||e.push({distance:c,point:Jo.clone(),uv:Hn.getInterpolation(Jo,xa,tr,_a,nf,vl,sf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ya(i,t,e,n,s,o){so.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qo.x=o*so.x-s*so.y,Qo.y=s*so.x+o*so.y):Qo.copy(so),i.copy(t),i.x+=Qo.x,i.y+=Qo.y,i.applyMatrix4(p0)}class Dy extends an{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Ln,h=Ln,u,d){super(null,r,a,c,l,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ac extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const oo=new oe,of=new oe,Ma=[],rf=new hs,Uy=new oe,er=new I,nr=new Fs;class cs extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),rf.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(rf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),nr.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,oo),of.multiplyMatrices(n,oo),er.matrixWorld=of,er.raycast(t,Ma);for(let r=0,a=Ma.length;r<a;r++){const c=Ma[r];c.instanceId=o,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dy(new Float32Array(s*this.count),s,this.count,mu,mi));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class m0 extends Vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const cc=new E,lc=new E,af=new oe,ir=new bc,wa=new Fs,xl=new E,cf=new E;class Ny extends we{constructor(t=new xe,e=new m0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)cc.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cc.distanceTo(lc);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=o,t.ray.intersectsSphere(wa)===!1)return;af.copy(s).invert(),ir.copy(t.ray).applyMatrix4(af);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=l){const f=h.getX(v),x=h.getX(v+1),_=Sa(this,t,ir,c,f,x);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Sa(this,t,ir,c,v,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=l){const f=Sa(this,t,ir,c,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Sa(this,t,ir,c,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Sa(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(cc.fromBufferAttribute(r,s),lc.fromBufferAttribute(r,o),e.distanceSqToSegment(cc,lc,xl,cf)>n)return;xl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:cf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const lf=new E,hf=new E;class Fy extends Ny{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)lf.fromBufferAttribute(e,s),hf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lf.distanceTo(hf);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hh extends Vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uf=new oe,Gh=new bc,ba=new Fs,Ea=new E;class Vh extends we{constructor(t=new xe,e=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=o,t.ray.intersectsSphere(ba)===!1)return;uf.copy(s).invert(),Gh.copy(t.ray).applyMatrix4(uf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=d,v=p;g<v;g++){const m=l.getX(g);Ea.fromBufferAttribute(u,m),df(Ea,m,c,s,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,v=p;g<v;g++)Ea.fromBufferAttribute(u,g),df(Ea,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function df(i,t,e,n,s,o,r){const a=Gh.distanceSqToPoint(i);if(a<e){const c=new E;Gh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class be extends an{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,p=(r-h)/d;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new st:new E);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,s=[],o=[],r=[],a=new E,c=new oe;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new E)}o[0]=new E,r[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(je(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(je(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Eu extends Si{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new st){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ky extends Eu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,p=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,p*=h,s(r,a,d,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Ta=new E,_l=new Tu,yl=new Tu,Ml=new Tu;class wi extends Si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Ta.subVectors(s[0],s[1]).add(s[0]),l=Ta);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Ta.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),_l.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),yl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Ml.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),yl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ml.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(_l.calc(c),yl.calc(c),Ml.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ff(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Oy(i,t){const e=1-i;return e*e*t}function zy(i,t){return 2*(1-i)*i*t}function By(i,t){return i*i*t}function Sr(i,t,e,n){return Oy(i,t)+zy(i,e)+By(i,n)}function Hy(i,t){const e=1-i;return e*e*e*t}function Gy(i,t){const e=1-i;return 3*e*e*i*t}function Vy(i,t){return 3*(1-i)*i*i*t}function Wy(i,t){return i*i*i*t}function br(i,t,e,n,s){return Hy(i,t)+Gy(i,e)+Vy(i,n)+Wy(i,s)}class g0 extends Si{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(br(t,s.x,o.x,r.x,a.x),br(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xy extends Si{constructor(t=new E,e=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new E){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(br(t,s.x,o.x,r.x,a.x),br(t,s.y,o.y,r.y,a.y),br(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class v0 extends Si{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qy extends Si{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class x0 extends Si{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Sr(t,s.x,o.x,r.x),Sr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ac extends Si{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Sr(t,s.x,o.x,r.x),Sr(t,s.y,o.y,r.y),Sr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _0 extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(ff(a,c.x,l.x,h.x,u.x),ff(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var hc=Object.freeze({__proto__:null,ArcCurve:ky,CatmullRomCurve3:wi,CubicBezierCurve:g0,CubicBezierCurve3:Xy,EllipseCurve:Eu,LineCurve:v0,LineCurve3:qy,QuadraticBezierCurve:x0,QuadraticBezierCurve3:Ac,SplineCurve:_0});class $y extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new hc[s.type]().fromJSON(s))}return this}}class Wh extends $y{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new v0(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new x0(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new g0(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Eu(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class us extends xe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=je(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new E,d=new st,p=new E,g=new E,v=new E;let m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=e;x++){const _=n+x*h*s,y=Math.sin(_),b=Math.cos(_);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*b,r.push(u.x,u.y,u.z),d.x=x/e,d.y=M/(t.length-1),a.push(d.x,d.y);const C=c[3*M+0]*y,A=c[3*M+1],S=c[3*M+0]*b;l.push(C,A,S)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const y=_+x*t.length,b=y,M=y+t.length,C=y+t.length+1,A=y+1;o.push(b,M,A),o.push(C,A,M)}this.setIndex(o),this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.points,t.segments,t.phiStart,t.phiLength)}}class Au extends us{constructor(t=1,e=1,n=4,s=8){const o=new Wh;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Au(t.radius,t.length,t.capSegments,t.radialSegments)}}class Nn extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new E,h=new st;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zt extends xe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;x(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function x(){const y=new E,b=new E;let M=0;const C=(e-t)/n;for(let A=0;A<=o;A++){const S=[],w=A/o,P=w*(e-t)+t;for(let F=0;F<=s;F++){const k=F/s,W=k*c+a,$=Math.sin(W),D=Math.cos(W);b.x=P*$,b.y=-w*n+m,b.z=P*D,u.push(b.x,b.y,b.z),y.set($,C,D).normalize(),d.push(y.x,y.y,y.z),p.push(k,1-w),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<o;S++){const w=v[S][A],P=v[S+1][A],F=v[S+1][A+1],k=v[S][A+1];(t>0||S!==0)&&(h.push(w,P,k),M+=3),(e>0||S!==o-1)&&(h.push(P,F,k),M+=3)}l.addGroup(f,M,0),f+=M}function _(y){const b=g,M=new st,C=new E;let A=0;const S=y===!0?t:e,w=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*w,0),d.push(0,w,0),p.push(.5,.5),g++;const P=g;for(let F=0;F<=s;F++){const W=F/s*c+a,$=Math.cos(W),D=Math.sin(W);C.x=S*D,C.y=m*w,C.z=S*$,u.push(C.x,C.y,C.z),d.push(0,w,0),M.x=$*.5+.5,M.y=D*.5*w+.5,p.push(M.x,M.y),g++}for(let F=0;F<s;F++){const k=b+F,W=P+F;y===!0?h.push(W,W+1,k):h.push(W+1,W,k),A+=3}l.addGroup(f,A,y===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends zt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cu extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(o.slice(),3)),this.setAttribute("uv",new Bt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new E,y=new E,b=new E;for(let M=0;M<e.length;M+=3)p(e[M+0],_),p(e[M+1],y),p(e[M+2],b),c(_,y,b,x)}function c(x,_,y,b){const M=b+1,C=[];for(let A=0;A<=M;A++){C[A]=[];const S=x.clone().lerp(y,A/M),w=_.clone().lerp(y,A/M),P=M-A;for(let F=0;F<=P;F++)F===0&&A===M?C[A][F]=S:C[A][F]=S.clone().lerp(w,F/P)}for(let A=0;A<M;A++)for(let S=0;S<2*(M-A)-1;S++){const w=Math.floor(S/2);S%2===0?(d(C[A][w+1]),d(C[A+1][w]),d(C[A][w])):(d(C[A][w+1]),d(C[A+1][w+1]),d(C[A+1][w]))}}function l(x){const _=new E;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(x),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function h(){const x=new E;for(let _=0;_<o.length;_+=3){x.x=o[_+0],x.y=o[_+1],x.z=o[_+2];const y=m(x)/2/Math.PI+.5,b=f(x)/Math.PI+.5;r.push(y,1-b)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const _=r[x+0],y=r[x+2],b=r[x+4],M=Math.max(_,y,b),C=Math.min(_,y,b);M>.9&&C<.1&&(_<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),b<.2&&(r[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function p(x,_){const y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const x=new E,_=new E,y=new E,b=new E,M=new st,C=new st,A=new st;for(let S=0,w=0;S<o.length;S+=9,w+=6){x.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),y.set(o[S+6],o[S+7],o[S+8]),M.set(r[w+0],r[w+1]),C.set(r[w+2],r[w+3]),A.set(r[w+4],r[w+5]),b.copy(x).add(_).add(y).divideScalar(3);const P=m(b);v(M,w+0,x,P),v(C,w+2,_,P),v(A,w+4,y,P)}}function v(x,_,y,b){b<0&&x.x===1&&(r[_]=x.x-1),y.x===0&&y.z===0&&(r[_]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cu(t.vertices,t.indices,t.radius,t.details)}}class Gr extends Wh{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Wh().fromJSON(s))}return this}}const Yy={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=y0(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,p;if(n&&(o=Qy(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Dr(o,r,e,a,c,p,0),r}};function y0(i,t,e,n,s){let o,r;if(s===hM(i,t,e,n)>0)for(o=t;o<e;o+=n)r=pf(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=pf(o,i[o],i[o+1],r);return r&&Cc(r,r.next)&&(Nr(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cc(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&sM(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Zy(i,n,s,o):jy(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Nr(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Ky(Is(i),t,e),Dr(i,t,e,n,s,o,2)):r===2&&Jy(i,t,e,n,s,o):Dr(Is(i),t,e,n,s,o,1);break}}}function jy(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&_o(s,a,o,c,r,l,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zy(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Pe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,d=r.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Xh(p,g,t,e,n),x=Xh(v,m,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=f&&y&&y.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&_o(a,h,c,u,l,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&_o(a,h,c,u,l,d,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&_o(a,h,c,u,l,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&_o(a,h,c,u,l,d,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ky(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Cc(s,o)&&M0(s,n,n.next,o)&&Ur(s,o)&&Ur(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Nr(n),Nr(n.next),n=i=o),n=n.next}while(n!==i);return Is(n)}function Jy(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&aM(r,a)){let c=w0(r,a);r=Is(r,r.next),c=Is(c,c.next),Dr(r,t,e,n,s,o,0),Dr(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Qy(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=y0(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(rM(l));for(s.sort(tM),o=0;o<s.length;o++)e=eM(s[o],e);return e}function tM(i,t){return i.x-t.x}function eM(i,t){const e=nM(i,t);if(!e)return t;const n=w0(e,i);return Is(n,n.next),Is(e,e.next)}function nM(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&_o(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Ur(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&iM(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function iM(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function sM(i,t,e,n){let s=i;do s.z===0&&(s.z=Xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,oM(s)}function oM(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _o(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function aM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cM(i,t)&&(Ur(i,t)&&Ur(t,i)&&lM(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Cc(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cc(i,t){return i.x===t.x&&i.y===t.y}function M0(i,t,e,n){const s=Ca(Pe(i,t,e)),o=Ca(Pe(i,t,n)),r=Ca(Pe(e,n,i)),a=Ca(Pe(e,n,t));return!!(s!==o&&r!==a||s===0&&Aa(i,e,t)||o===0&&Aa(i,n,t)||r===0&&Aa(e,i,n)||a===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ca(i){return i>0?1:i<0?-1:0}function cM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&M0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function lM(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function w0(i,t){const e=new qh(i.i,i.x,i.y),n=new qh(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function pf(i,t,e,n){const s=new qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hM(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class rs{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];mf(t),gf(n,t);let r=t.length;e.forEach(mf);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,gf(n,e[c]);const a=Yy.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function mf(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Rc extends xe{constructor(t=new Gr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:uM;let _,y=!1,b,M,C,A;f&&(_=f.getSpacedPoints(h),y=!0,d=!1,b=f.computeFrenetFrames(h,!1),M=new E,C=new E,A=new E),d||(m=0,p=0,g=0,v=0);const S=a.extractPoints(l);let w=S.shape;const P=S.holes;if(!rs.isClockWise(w)){w=w.reverse();for(let ot=0,K=P.length;ot<K;ot++){const U=P[ot];rs.isClockWise(U)&&(P[ot]=U.reverse())}}const k=rs.triangulateShape(w,P),W=w;for(let ot=0,K=P.length;ot<K;ot++){const U=P[ot];w=w.concat(U)}function $(ot,K,U){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(K,U)}const D=w.length,O=k.length;function N(ot,K,U){let Lt,lt,bt;const ut=ot.x-K.x,Gt=ot.y-K.y,Et=U.x-ot.x,L=U.y-ot.y,T=ut*ut+Gt*Gt,X=ut*L-Gt*Et;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(T),ct=Math.sqrt(Et*Et+L*L),it=K.x-Gt/nt,Dt=K.y+ut/nt,_t=U.x-L/ct,Tt=U.y+Et/ct,re=((_t-it)*L-(Tt-Dt)*Et)/(ut*L-Gt*Et);Lt=it+ut*re-ot.x,lt=Dt+Gt*re-ot.y;const dt=Lt*Lt+lt*lt;if(dt<=2)return new st(Lt,lt);bt=Math.sqrt(dt/2)}else{let nt=!1;ut>Number.EPSILON?Et>Number.EPSILON&&(nt=!0):ut<-Number.EPSILON?Et<-Number.EPSILON&&(nt=!0):Math.sign(Gt)===Math.sign(L)&&(nt=!0),nt?(Lt=-Gt,lt=ut,bt=Math.sqrt(T)):(Lt=ut,lt=Gt,bt=Math.sqrt(T/2))}return new st(Lt/bt,lt/bt)}const B=[];for(let ot=0,K=W.length,U=K-1,Lt=ot+1;ot<K;ot++,U++,Lt++)U===K&&(U=0),Lt===K&&(Lt=0),B[ot]=N(W[ot],W[U],W[Lt]);const V=[];let J,et=B.concat();for(let ot=0,K=P.length;ot<K;ot++){const U=P[ot];J=[];for(let Lt=0,lt=U.length,bt=lt-1,ut=Lt+1;Lt<lt;Lt++,bt++,ut++)bt===lt&&(bt=0),ut===lt&&(ut=0),J[Lt]=N(U[Lt],U[bt],U[ut]);V.push(J),et=et.concat(J)}for(let ot=0;ot<m;ot++){const K=ot/m,U=p*Math.cos(K*Math.PI/2),Lt=g*Math.sin(K*Math.PI/2)+v;for(let lt=0,bt=W.length;lt<bt;lt++){const ut=$(W[lt],B[lt],Lt);tt(ut.x,ut.y,-U)}for(let lt=0,bt=P.length;lt<bt;lt++){const ut=P[lt];J=V[lt];for(let Gt=0,Et=ut.length;Gt<Et;Gt++){const L=$(ut[Gt],J[Gt],Lt);tt(L.x,L.y,-U)}}}const ht=g+v;for(let ot=0;ot<D;ot++){const K=d?$(w[ot],et[ot],ht):w[ot];y?(C.copy(b.normals[0]).multiplyScalar(K.x),M.copy(b.binormals[0]).multiplyScalar(K.y),A.copy(_[0]).add(C).add(M),tt(A.x,A.y,A.z)):tt(K.x,K.y,0)}for(let ot=1;ot<=h;ot++)for(let K=0;K<D;K++){const U=d?$(w[K],et[K],ht):w[K];y?(C.copy(b.normals[ot]).multiplyScalar(U.x),M.copy(b.binormals[ot]).multiplyScalar(U.y),A.copy(_[ot]).add(C).add(M),tt(A.x,A.y,A.z)):tt(U.x,U.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const K=ot/m,U=p*Math.cos(K*Math.PI/2),Lt=g*Math.sin(K*Math.PI/2)+v;for(let lt=0,bt=W.length;lt<bt;lt++){const ut=$(W[lt],B[lt],Lt);tt(ut.x,ut.y,u+U)}for(let lt=0,bt=P.length;lt<bt;lt++){const ut=P[lt];J=V[lt];for(let Gt=0,Et=ut.length;Gt<Et;Gt++){const L=$(ut[Gt],J[Gt],Lt);y?tt(L.x,L.y+_[h-1].y,_[h-1].x+U):tt(L.x,L.y,u+U)}}}Y(),q();function Y(){const ot=s.length/3;if(d){let K=0,U=D*K;for(let Lt=0;Lt<O;Lt++){const lt=k[Lt];vt(lt[2]+U,lt[1]+U,lt[0]+U)}K=h+m*2,U=D*K;for(let Lt=0;Lt<O;Lt++){const lt=k[Lt];vt(lt[0]+U,lt[1]+U,lt[2]+U)}}else{for(let K=0;K<O;K++){const U=k[K];vt(U[2],U[1],U[0])}for(let K=0;K<O;K++){const U=k[K];vt(U[0]+D*h,U[1]+D*h,U[2]+D*h)}}n.addGroup(ot,s.length/3-ot,0)}function q(){const ot=s.length/3;let K=0;at(W,K),K+=W.length;for(let U=0,Lt=P.length;U<Lt;U++){const lt=P[U];at(lt,K),K+=lt.length}n.addGroup(ot,s.length/3-ot,1)}function at(ot,K){let U=ot.length;for(;--U>=0;){const Lt=U;let lt=U-1;lt<0&&(lt=ot.length-1);for(let bt=0,ut=h+m*2;bt<ut;bt++){const Gt=D*bt,Et=D*(bt+1),L=K+Lt+Gt,T=K+lt+Gt,X=K+lt+Et,nt=K+Lt+Et;Ct(L,T,X,nt)}}}function tt(ot,K,U){c.push(ot),c.push(K),c.push(U)}function vt(ot,K,U){Ut(ot),Ut(K),Ut(U);const Lt=s.length/3,lt=x.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);Zt(lt[0]),Zt(lt[1]),Zt(lt[2])}function Ct(ot,K,U,Lt){Ut(ot),Ut(K),Ut(Lt),Ut(K),Ut(U),Ut(Lt);const lt=s.length/3,bt=x.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Zt(bt[0]),Zt(bt[1]),Zt(bt[3]),Zt(bt[1]),Zt(bt[2]),Zt(bt[3])}function Ut(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function Zt(ot){o.push(ot.x),o.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dM(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hc[s.type]().fromJSON(s)),new Rc(n,t.options)}}const uM={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new st(o,r),new st(a,c),new st(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new st(r,1-c),new st(l,1-u),new st(d,1-g),new st(v,1-f)]:[new st(a,1-c),new st(h,1-u),new st(p,1-g),new st(m,1-f)]}};function dM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Pc extends Cu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pc(t.radius,t.detail)}}class Ru extends xe{constructor(t=new Gr([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(r,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let p=d.shape;const g=d.holes;rs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){const x=g[m];rs.isClockWise(x)===!0&&(g[m]=x.reverse())}const v=rs.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){const x=g[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){const x=p[m];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let m=0,f=v.length;m<f;m++){const x=v[m],_=x[0]+u,y=x[1]+u,b=x[2]+u;n.push(_,y,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return fM(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Ru(n,t.curveSegments)}}function fM(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class qt extends xe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new E,d=new E,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const x=[],_=f/n;let y=0;f===0&&r===0?y=.5/e:f===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const M=b/e;u.x=-t*Math.cos(s+M*o)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(s+M*o)*Math.sin(r+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+y,1-_),x.push(l++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const _=h[f][x+1],y=h[f][x],b=h[f+1][x],M=h[f+1][x+1];(f!==0||r>0)&&p.push(_,y,M),(f!==n-1||c<Math.PI)&&p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Le extends xe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new E,u=new E,d=new E;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;r.push(v,m,x),r.push(m,f,x)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bi extends xe{constructor(t=new Ac(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new E,c=new E,l=new st;let h=new E;const u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function v(){for(let _=0;_<e;_++)m(_);m(o===!1?e:0),x(),f()}function m(_){h=t.getPointAt(_/e,h);const y=r.normals[_],b=r.binormals[_];for(let M=0;M<=s;M++){const C=M/s*Math.PI*2,A=Math.sin(C),S=-Math.cos(C);c.x=S*y.x+A*b.x,c.y=S*y.y+A*b.y,c.z=S*y.z+A*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const b=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),C=(s+1)*_+y,A=(s+1)*(_-1)+y;g.push(b,M,A),g.push(M,C,A)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bi(new hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class pM extends Ze{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class mt extends Vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zp,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ht extends mt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const vf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class mM{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const gM=new mM;class Pu{constructor(t){this.manager=t!==void 0?t:gM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Pu.DEFAULT_MATERIAL_NAME="__DEFAULT";class vM extends Pu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=vf.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ir("img");function c(){h(),vf.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){h(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class xM extends Pu{constructor(t){super(t)}load(t,e,n,s){const o=new an,r=new vM(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Lu extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _M extends Lu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wl=new oe,xf=new E,_f=new E;class S0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mu,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yf=new oe,sr=new E,Sl=new E;class yM extends S0{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),sr.setFromMatrixPosition(t.matrixWorld),n.position.copy(sr),Sl.copy(n.position),Sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-sr.x,-sr.y,-sr.z),yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf)}}class Iu extends Lu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class MM extends S0{constructor(){super(new wu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mf extends Lu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new MM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wM extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class b0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wf(){return performance.now()}const Sf=new oe;class SM{constructor(t,e,n=0,s=1/0){this.ray=new bc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(bf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)$h(t[s],this,n,e);return n.sort(bf),n}}function bf(i,t){return i.distance-t.distance}function $h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)$h(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hu);const Ef=new E,bM=new ls,Tf=new E;class EM extends we{constructor(t=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this}}const ci=new oe,TM=new oe;class AM{constructor(t={}){const e=this;let n,s,o,r;const a={camera:{style:""},objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;const l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);const h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:n,height:s}},this.render=function(m,f){const x=f.projectionMatrix.elements[5]*r;f.view&&f.view.enabled?(l.style.transform=`translate( ${-f.view.offsetX*(n/f.view.width)}px, ${-f.view.offsetY*(s/f.view.height)}px )`,l.style.transform+=`scale( ${f.view.fullWidth/f.view.width}, ${f.view.fullHeight/f.view.height} )`):l.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),f.parent===null&&f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld();let _,y;f.isOrthographicCamera&&(_=-(f.right+f.left)/2,y=(f.top+f.bottom)/2);const b=f.view&&f.view.enabled?f.view.height/f.view.fullHeight:1,M=f.isOrthographicCamera?`scale( ${b} )scale(`+x+")translate("+u(_)+"px,"+u(y)+"px)"+d(f.matrixWorldInverse):`scale( ${b} )translateZ(`+x+"px)"+d(f.matrixWorldInverse),A=(f.isPerspectiveCamera?"perspective("+x+"px) ":"")+M+"translate("+o+"px,"+r+"px)";a.camera.style!==A&&(h.style.transform=A,a.camera.style=A),v(m,m,f)},this.setSize=function(m,f){n=m,s=f,o=n/2,r=s/2,c.style.width=m+"px",c.style.height=f+"px",l.style.width=m+"px",l.style.height=f+"px",h.style.width=m+"px",h.style.height=f+"px"};function u(m){return Math.abs(m)<1e-10?0:m}function d(m){const f=m.elements;return"matrix3d("+u(f[0])+","+u(-f[1])+","+u(f[2])+","+u(f[3])+","+u(f[4])+","+u(-f[5])+","+u(f[6])+","+u(f[7])+","+u(f[8])+","+u(-f[9])+","+u(f[10])+","+u(f[11])+","+u(f[12])+","+u(-f[13])+","+u(f[14])+","+u(f[15])+")"}function p(m){const f=m.elements;return"translate(-50%,-50%)"+("matrix3d("+u(f[0])+","+u(f[1])+","+u(f[2])+","+u(f[3])+","+u(-f[4])+","+u(-f[5])+","+u(-f[6])+","+u(-f[7])+","+u(f[8])+","+u(f[9])+","+u(f[10])+","+u(f[11])+","+u(f[12])+","+u(f[13])+","+u(f[14])+","+u(f[15])+")")}function g(m){m.isCSS3DObject&&(m.element.style.display="none");for(let f=0,x=m.children.length;f<x;f++)g(m.children[f])}function v(m,f,x,_){if(m.visible===!1){g(m);return}if(m.isCSS3DObject){const y=m.layers.test(x.layers)===!0,b=m.element;if(b.style.display=y===!0?"":"none",y===!0){m.onBeforeRender(e,f,x);let M;m.isCSS3DSprite?(ci.copy(x.matrixWorldInverse),ci.transpose(),m.rotation2D!==0&&ci.multiply(TM.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(Ef,bM,Tf),ci.setPosition(Ef),ci.scale(Tf),ci.elements[3]=0,ci.elements[7]=0,ci.elements[11]=0,ci.elements[15]=1,M=p(ci)):M=p(m.matrixWorld);const C=a.objects.get(m);if(C===void 0||C.style!==M){b.style.transform=M;const A={style:M};a.objects.set(m,A)}b.parentNode!==h&&h.appendChild(b),m.onAfterRender(e,f,x)}}for(let y=0,b=m.children.length;y<b;y++)v(m.children[y],f,x)}}}const E0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const CM=new wu(-1,1,1,-1,0,1);class RM extends xe{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}}const PM=new RM;class Du{constructor(t){this._mesh=new I(PM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,CM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class T0 extends Vo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ls.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Du(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Af extends Vo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class LM extends Vo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class IM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new T0(E0),this.copyPass.material.blending=vi,this.clock=new b0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Af!==void 0&&(r instanceof Af?n=!0:r instanceof LM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class DM extends Vo{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const UM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class No extends Vo{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(o,r,{type:xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Dn(o,r,{type:xi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Dn(o,r,{type:xi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}const a=UM;this.highPassUniforms=Ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=E0;this.copyUniforms=Ls.clone(h.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ii,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new Du(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=No.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=No.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}No.BlurDirectionX=new st(1,0);No.BlurDirectionY=new st(0,1);const NM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class FM extends Vo{constructor(){super();const t=NM;this.uniforms=Ls.clone(t.uniforms),this.material=new pM({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Du(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Np?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Op?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Uu="0xsurgeon:theme";function kM(){try{const i=new URLSearchParams(location.search).get("theme");if(i==="day"||i==="night")return i;const t=localStorage.getItem(Uu);if(t==="day"||t==="night")return t}catch{}return window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"night":"day"}const Ja=kM(),ae={name:Ja,k:Ja==="night"?1:0,target:Ja==="night"?1:0,chosen:(()=>{try{return!!localStorage.getItem(Uu)}catch{return!1}})()},uc=new Set;function Vr(i){return uc.add(i),i(ae.k,!0),()=>uc.delete(i)}function Cf(i,t=!1){ae.name=i,ae.target=i==="night"?1:0,ae.chosen=!0;try{localStorage.setItem(Uu,i)}catch{}if(document.documentElement.classList.toggle("night",i==="night"),t){ae.k=ae.target;for(const e of uc)e(ae.k,!0)}}function OM(i){if(ae.k===ae.target)return;const t=i/3;ae.k=ae.target>ae.k?Math.min(ae.target,ae.k+t):Math.max(ae.target,ae.k-t);for(const e of uc)e(ae.k,!1)}document.documentElement.classList.toggle("night",Ja==="night");function jn(i,t,e,n){return n.set(i).lerp(zM.set(t),e)}const zM=new gt;function Qi(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}function He(i,t){const e=1.4*Math.sin(i*.11)*Math.cos(t*.09)+.7*Math.sin(i*.29+t*.21)+.35*Math.sin(t*.47+i*.08)+2.2*Math.sin(i*.045-1.2)*Math.sin(t*.05+.4),n=.09*Math.sin(i*1.7+t*.9)*Math.cos(t*1.3-i*.4)+.05*Math.sin(i*3.1)*Math.sin(t*2.7),s=Math.hypot(i,t);let o=(e+n)*Qi(4,11,s);const r=Math.hypot(i-19,t-9),a=-1.05;if(r<22){const u=o+Math.max(0,a+.3-o)*Qi(22,16,r),d=Math.min(o,a-.5-2.4*Qi(12,4,r));o=r<=12?d:r>=13?u:d+(u-d)*Qi(12,13,r)}const c=Qi(44,56,s)*Qi(78,62,s);o+=9*c*(.75+.25*Math.sin(i*.13)*Math.cos(t*.11));const l=Math.hypot(i*.8,t+95),h=Qi(52,34,l);return o=o*(1-h)+-1.5*h,o}function Fr(i,t,e=0){return Math.hypot(i-19,t-9)<14+e}function A0(i,t){return Math.abs(t-2)<1.25&&i>7.1&&i<30.9}function ue(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function BM(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d"),e=ue(77);t.fillStyle="#5ac648",t.fillRect(0,0,512,512);for(let s=0;s<9e4;s++){const o=120+e()*90,r=40+e()*60;t.fillStyle=`rgba(${r|0},${o|0},${30+e()*40|0},${.25+e()*.5})`;const a=e()*512,c=e()*512;t.fillRect(a,c,1+e()*2,2+e()*5)}const n=new be(i);return n.colorSpace=se,n.wrapS=n.wrapT=Oi,n.repeat.set(60,60),n.anisotropy=8,n}function HM(){const e=new Re(220,220,300,300);e.rotateX(-Math.PI/2);const n=e.attributes.position,s=new Float32Array(n.count*3),o=ue(3),r=new gt("#3fb238"),a=new gt("#a6ea58"),c=new gt;for(let d=0;d<n.count;d++){const p=n.getX(d),g=n.getZ(d),v=He(p,g);n.setY(d,v);const m=In.clamp((v+2.5)/7,0,1);c.copy(r).lerp(a,m*m);const f=Math.hypot(p-19,g-9);f<14.5&&c.lerp(new gt("#d6c48e"),Qi(14.5,10.5,f));const x=(o()-.5)*.05;s[d*3]=c.r+x,s[d*3+1]=c.g+x,s[d*3+2]=c.b+x*.5}e.setAttribute("color",new Be(s,3)),e.computeVertexNormals();const l=new mt({map:BM(),vertexColors:!0,roughness:.95,metalness:0}),h=new gt("#1f3a4a");Vr(d=>{l.color.set("#ffffff").lerp(h,d*.85)});const u=new I(e,l);return u.receiveShadow=!0,u.name="terrain",u}function GM(i=7e4,t=42){const s=[],o=[],r=[];for(let m=0;m<=3;m++){const f=m/3,x=.06*(1-f)*.5;s.push(-x,f*1,0,x,f*1,0),o.push(0,f,1,f)}for(let m=0;m<3;m++){const f=m*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}const c=new wM;c.setAttribute("position",new Bt(s,3)),c.setAttribute("uv",new Bt(o,2)),c.setIndex(r);const l=new Float32Array(i*3),h=new Float32Array(i*3),u=ue(99);let d=0;for(let m=0;m<i;m++){const f=u()*Math.PI*2,x=Math.sqrt(u())*t,_=Math.cos(f)*x,y=Math.sin(f)*x;Math.hypot(_,y)<3.1||Fr(_,y,-.7)||A0(_,y)||(l[d*3]=_,l[d*3+1]=He(_,y),l[d*3+2]=y,h[d*3]=.18+u()*.3,h[d*3+1]=u()*Math.PI,h[d*3+2]=u()*Math.PI*2,d++)}c.instanceCount=d,c.setAttribute("offset",new ac(l.subarray(0,d*3),3)),c.setAttribute("params",new ac(h.subarray(0,d*3),3));const p={time:{value:0},player:{value:new E(0,0,99)},night:{value:0}},g=new Ze({uniforms:p,side:ge,vertexShader:`
      attribute vec3 offset; attribute vec3 params;
      uniform float time; uniform vec3 player;
      varying float vT; varying float vShade;
      void main() {
        float s = params.x, rot = params.y, ph = params.z;
        float t = uv.y;
        vec3 p = position * s;
        float c = cos(rot), sn = sin(rot);
        p = vec3(p.x * c - p.z * sn, p.y, p.x * sn + p.z * c);
        // wind
        float wind = sin(time * 1.6 + offset.x * 0.35 + offset.z * 0.2 + ph) * 0.12 + sin(time * 3.1 + ph * 2.0) * 0.04;
        p.x += wind * t * t * s * 2.0;
        p.z += wind * 0.4 * t * t * s * 2.0;
        // bend away from the player
        vec2 away = offset.xz - player.xz;
        float dist = length(away);
        float push = smoothstep(1.1, 0.0, dist) * t * t * 0.5;
        p.xz += normalize(away + 0.001) * push;
        p.y -= push * 0.35 * t;
        vec3 world = p + offset;
        vT = t;
        vShade = 0.85 + 0.15 * sin(ph);
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
      }`,fragmentShader:`
      varying float vT; varying float vShade; uniform float night;
      void main() {
        vec3 low = vec3(0.16, 0.42, 0.14);
        vec3 high = vec3(0.47, 0.80, 0.30);
        // at night: deep teal blades with a faint moonlit cyan on the tips
        vec3 nlow = vec3(0.02, 0.07, 0.08);
        vec3 nhigh = vec3(0.10, 0.30, 0.34);
        vec3 c = mix(mix(low, nlow, night), mix(high, nhigh, night), vT) * vShade;
        gl_FragColor = vec4(c, 1.0);
      }`}),v=new I(c,g);return v.frustumCulled=!1,v.name="grass",v.userData.uniforms=p,v}function VM(i=900,t=40){const e=new Nn(.05,6),n=new mt({color:"#ffffff",roughness:.9,side:ge}),s=new mt({color:"#ffd84a",roughness:.9,side:ge}),o=new ft,r=ue(123),a=new we,c=new cs(e,n,i),l=new cs(e,s,i);let h=0,u=0;for(let d=0;d<i*2;d++){const p=r()*Math.PI*2,g=3.5+Math.sqrt(r())*t,v=Math.cos(p)*g,m=Math.sin(p)*g;Fr(v,m,-.7)||A0(v,m)||(a.position.set(v,He(v,m)+.12+r()*.1,m),a.rotation.set(-Math.PI/2+(r()-.5)*.6,0,r()*Math.PI),a.scale.setScalar(.7+r()*.8),a.updateMatrix(),d%2?h<i&&c.setMatrixAt(h++,a.matrix):u<i&&l.setMatrixAt(u++,a.matrix))}return o.add(c,l),o}function C0(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new xe;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Rf(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let v=0;v<r[h].length;++v)p.push(r[h][v][d]);const g=Rf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Rf(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Be(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function WM(i){const t=new Set;return i.traverse(e=>{const n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(const s of n){if(t.has(s)||!(s.transmission>0))continue;if(t.add(s),s.iridescence>0){XM(s);continue}const o=s.userData.solidity??(s.opacity<1?s.opacity:Math.max(.22,1-s.transmission*.8));s.transmission=0,s.transparent=!0,s.opacity=o,o<.5&&(s.depthWrite=!1),s.envMapIntensity=Math.max(s.envMapIntensity??1,1.3),s.needsUpdate=!0}}),t.size}function XM(i){i.transmission=0,i.transparent=!0,i.opacity=1,i.depthWrite=!1,i.roughness=0,i.color.set("#eaf6ff"),i.envMapIntensity=2.2,i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
      float bubbleFres = pow(clamp(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.2); // clamped: a negative base made NaN (black) on D3D
      gl_FragColor.a *= mix(0.05, 0.95, bubbleFres);`)},i.customProgramCacheKey=()=>"bubble",i.needsUpdate=!0}function bi(i,t=()=>!0){i.updateMatrixWorld(!0);const e=new Set;i.traverse(a=>{if(a!==i&&a.name){a.traverse(l=>e.add(l));let c=a.parent;for(;c&&c!==i;)e.add(c),c=c.parent}});const n=new Map,s=[];i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||e.has(a)||Array.isArray(a.material)||!t(a))return;let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();const l=!!a.material.vertexColors;for(const d of Object.keys(c.attributes))["position","normal","uv",...l?["color"]:[]].includes(d)||c.deleteAttribute(d);l&&!c.attributes.color&&c.setAttribute("color",new Bt(new Float32Array(c.attributes.position.count*3).fill(1),3)),l&&c.attributes.color.itemSize!==3&&(c.deleteAttribute("color"),c.setAttribute("color",new Bt(new Float32Array(c.attributes.position.count*3).fill(1),3))),c.attributes.uv||c.setAttribute("uv",new Bt(new Float32Array(c.attributes.position.count*2),2)),c.attributes.normal||c.computeVertexNormals(),c.applyMatrix4(a.matrixWorld);const h=a.material;if(h.map&&(h.map.repeat.x!==1||h.map.repeat.y!==1)){const d=c.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,d.getX(p)*h.map.repeat.x,d.getY(p)*h.map.repeat.y)}const u=[h.type,h.map?h.map.source.uuid:"-",h.emissiveMap?h.emissiveMap.uuid:"-",h.color.getHex(),h.emissive?h.emissive.getHex():0,h.emissiveIntensity,h.roughness,h.metalness,h.opacity,h.transparent,h.side,h.clearcoat??0,h.userData.keep?h.uuid:"",l,a.castShadow,a.receiveShadow,h.onBeforeCompile&&h.onBeforeCompile.toString()!==Vi.prototype.onBeforeCompile.toString()?h.uuid:""].join("|");if(!n.has(u)){let d=h;h.map&&(h.map.repeat.x!==1||h.map.repeat.y!==1)&&(d=h.clone(),d.map=h.map.clone(),d.map.repeat.set(1,1),d.map.needsUpdate=!0,h.emissiveMap&&(d.emissiveMap=h.emissiveMap.clone(),d.emissiveMap.repeat.set(1,1),d.emissiveMap.needsUpdate=!0)),n.set(u,{mat:d,geos:[],cast:a.castShadow,receive:a.receiveShadow})}n.get(u).geos.push(c),s.push(a)});for(const a of s)a.parent.remove(a);const o=new oe().copy(i.matrixWorld).invert();let r=0;for(const{mat:a,geos:c,cast:l,receive:h}of n.values()){const u=C0(c,!1);if(!u){console.warn("mergeStatic: could not merge a bucket");continue}u.applyMatrix4(o);const d=new I(u,a);d.matrixAutoUpdate=!1,d.castShadow=l,d.receiveShadow=h,i.add(d),r++}return{merged:s.length,calls:r}}function R0(i){const t=new Set;i.traverse(n=>{if(n!==i&&n.name){n.traverse(o=>t.add(o));let s=n.parent;for(;s;)t.add(s),s=s.parent}});let e=0;return i.traverse(n=>{t.has(n)||!n.matrixAutoUpdate||(n.updateMatrix(),n.matrixAutoUpdate=!1,e++)}),i.updateMatrixWorld(!0),e}function P0(i){const t=new Map;i.traverse(n=>{if(n.isMesh)for(const s of[].concat(n.material))t.has(s)||t.set(s,[]),t.get(s).push(n)});let e=0;for(const n of t.keys())n.transparent&&n.side===ge&&!n.forceSinglePass&&(n.forceSinglePass=!0,e++);for(const[n,s]of t){if(s.length<2)continue;if(s.some(r=>r.receiveShadow)&&s.some(r=>!r.receiveShadow)){for(const r of s)r.receiveShadow=!0;e++}const o=s.filter(r=>r.isInstancedMesh);if(o.length&&o.length<s.length&&!Array.isArray(o[0].material)){const r=n.clone();for(const a of o)a.material=r;e++}}return e}function qM(i){const t=i.prototype.getObjectByName,e=new WeakMap;i.prototype.getObjectByName=function(n){let s=e.get(this);s||(s=new Map,e.set(this,s));const o=s.get(n);if(o&&o.name===n){let a=o;for(;a&&a!==this;)a=a.parent;if(a===this)return o}const r=t.call(this,n);return r&&s.set(n,r),r}}const L0=[],I0=new gt("#5a7aa0"),D0=new gt("#ffffff");Vr(i=>{for(const t of L0)t.color.copy(D0).lerp(I0,i*.75)});function $M(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d"),e=ue(13);t.fillStyle="#7a5a40",t.fillRect(0,0,128,256);for(let s=0;s<260;s++)t.fillStyle=e()>.5?"rgba(40,24,12,0.32)":"rgba(255,230,200,0.12)",t.fillRect(e()*128,e()*256,1.5+e()*3,14+e()*50);const n=new be(i);return n.colorSpace=se,n.wrapS=n.wrapT=Oi,n}const YM=new mt({map:$M(),roughness:.9,color:"#c9b8a6"});function bl(i,t){const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d"),o=ue(i);for(let a=0;a<34;a++){const c=o()*Math.PI*2,l=Math.sqrt(o())*86,h=128+Math.cos(c)*l,u=128+Math.sin(c)*l,d=c+(o()-.5)*1.2,p=34+o()*22,g=p*.42,v=(128-u)/128*.5+(128-h)/256+o()*.35,m=Math.round(30+t*10+v*14);s.save(),s.translate(h,u),s.rotate(d),s.fillStyle=`hsl(${100+o()*22}, ${58+o()*14}%, ${m}%)`,s.beginPath(),s.moveTo(-p/2,0),s.quadraticCurveTo(0,-g,p/2,0),s.quadraticCurveTo(0,g,-p/2,0),s.fill(),s.strokeStyle=`hsla(95, 50%, ${m+14}%, 0.55)`,s.lineWidth=1.5,s.beginPath(),s.moveTo(-p/2+3,0),s.lineTo(p/2-3,0),s.stroke(),s.restore()}const r=new be(n);return r.colorSpace=se,r.anisotropy=4,r}const jM=[bl(5,0),bl(6,1),bl(7,2)];function ZM(i,t){const e=new mt({map:i,alphaTest:.45,side:ge,roughness:.8});return e.onBeforeCompile=n=>{n.uniforms.uCentre={value:t},n.vertexShader=`uniform vec3 uCentre;
`+n.vertexShader.replace("#include <defaultnormal_vertex>",`
      vec3 instPos = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vec3 outward = normalize(instPos - uCentre + vec3(0.0, 0.25, 0.0));
      vec3 transformedNormal = normalMatrix * outward;
      #ifdef FLIP_SIDED
        transformedNormal = - transformedNormal;
      #endif
    `)},e.customProgramCacheKey=()=>"foliage",L0.push(e),e.color.copy(D0).lerp(I0,ae.k*.75),e}function U0(i,t,e,n,s){const o=ue(n),r=new cs(new Re(1,1),ZM(jM[n%3],s),t),a=new we,c=new E,l=new gt;let h=-1/0,u=1/0;for(const d of i)h=Math.max(h,d.c.y+d.r*d.sy),u=Math.min(u,d.c.y-d.r*d.sy);for(let d=0;d<t;d++){const p=i[Math.floor(o()*i.length)];do c.set(o()*2-1,o()*2-1,o()*2-1);while(c.lengthSq()>1||c.lengthSq()<.01);c.normalize().multiplyScalar(p.r*(.55+.45*Math.pow(o(),.5))),c.y*=p.sy,a.position.copy(p.c).add(c),a.rotation.set(o()*Math.PI,o()*Math.PI,o()*Math.PI),a.scale.setScalar(e*(.75+o()*.5)),a.updateMatrix(),r.setMatrixAt(d,a.matrix);const g=(a.position.y-u)/Math.max(.01,h-u);l.setHSL(.28-g*.03,.35,.62+g*.3),r.setColorAt(d,l)}return r.castShadow=!0,r.receiveShadow=!0,r}function El(i,t,e,n){const s=t.clone().sub(i),o=s.length(),r=new zt(n,e,o,8,3);return r.translate(0,o/2,0),r.applyQuaternion(new ls().setFromUnitVectors(new E(0,1,0),s.normalize())),r.translate(i.x,i.y,i.z),r}function KM(i,t=1){const e=ue(i),n=new ft,s=(2.4+e()*1.2)*t,o=new E((e()-.5)*.25,0,(e()-.5)*.25).multiplyScalar(t),r=new E(o.x,s,o.z),a=[El(new E(0,-.1,0),r,.2*t,.11*t)];for(let p=0;p<4;p++){const g=p/4*Math.PI*2+e();a.push(El(new E(0,.25*t,0),new E(Math.cos(g)*.45*t,-.05,Math.sin(g)*.45*t),.1*t,.03*t))}const c=[],l=s+.6*t,h=(1.25+e()*.35)*t;c.push({c:new E(o.x,l,o.z),r:h,sy:.85});for(let p=0;p<3;p++){const g=p/3*Math.PI*2+e()*.8,v=new E(o.x+Math.cos(g)*h*.75,s+(.2+e()*.6)*t,o.z+Math.sin(g)*h*.75);a.push(El(new E(o.x*.8,s*.72,o.z*.8),v,.08*t,.03*t)),c.push({c:v.clone().add(new E(0,.25*t,0)),r:h*(.62+e()*.2),sy:.8})}const u=new I(C0(a),YM);u.castShadow=!0,n.add(u);const d=new I(new Pc(h*.72,2),new mt({color:"#2f6e2a",roughness:1}));return d.position.copy(c[0].c),d.scale.set(1,.8,1),n.add(d),n.add(U0(c,Math.round(260*t),.95*t,i,c[0].c.clone())),n}function JM(i,t=1){const e=ue(i),n=new ft,s=[],o=2+Math.floor(e()*3);for(let a=0;a<o;a++){const c=e()*Math.PI*2,l=(a?.3:0)*t,h=(.42+e()*.2)*t;s.push({c:new E(Math.cos(c)*l,h*.62,Math.sin(c)*l),r:h,sy:.75})}const r=new I(new Pc(s[0].r*.7,2),new mt({color:"#2f6e2a",roughness:1}));return r.position.copy(s[0].c),r.scale.set(1.1,.7,1.1),n.add(r),n.add(U0(s,Math.round(70*t),.55*t,i+1,new E(0,s[0].r*.3,0))),n}function QM(i){const t=ue(45),e=new ft,n=[],s=(o,r,a)=>{for(let c=0;c<20;c++){const l=t()*Math.PI*2,h=o+t()*(r-o),u=Math.cos(l)*h,d=Math.sin(l)*h;if(!(Math.abs(u)<2.2&&d>0&&d<12)&&!Fr(u,d,2)&&!(Math.hypot(u+22,d+8)<10)&&!(Math.hypot(u+12,d-17)<4.5)){{const p=u-19,g=d-2;if(g<0&&Math.abs(Math.atan2(p,-g))<.75)continue}if(n.every(p=>Math.hypot(p[0]-u,p[1]-d)>a))return n.push([u,d]),[u,d]}}return null};for(let o=0;o<12;o++){const r=s(9,38,7);if(!r)continue;const a=KM(100+o,.8+t()*.7);a.position.set(r[0],He(r[0],r[1])-.05,r[1]),a.rotation.y=t()*Math.PI*2,e.add(a)}for(let o=0;o<18;o++){const r=s(4,36,2.5);if(!r)continue;const a=JM(300+o,.8+t()*.8);a.position.set(r[0],He(r[0],r[1])-.05,r[1]),a.rotation.y=t()*Math.PI*2,e.add(a)}return bi(e),i.add(e),e}const or=new E;function On(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;or.copy(t),or[n]=0,or.normalize();const l=.5*r/(r+a),h=1-or.angleTo(i)/c;return Math.sign(or[e])===1?h*l:a/(r+a)+l+l*(1-h)}class ve extends Xt{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new E,c=new E,l=new E(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new E,v=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=On(g,c,"z","y",o,n),d[f+1]=1-On(g,c,"y","z",o,e);break;case 1:g.set(-1,0,0),d[f+0]=1-On(g,c,"z","y",o,n),d[f+1]=1-On(g,c,"y","z",o,e);break;case 2:g.set(0,1,0),d[f+0]=1-On(g,c,"x","z",o,t),d[f+1]=On(g,c,"z","x",o,n);break;case 3:g.set(0,-1,0),d[f+0]=1-On(g,c,"x","z",o,t),d[f+1]=1-On(g,c,"z","x",o,n);break;case 4:g.set(0,0,1),d[f+0]=1-On(g,c,"x","y",o,t),d[f+1]=1-On(g,c,"y","x",o,e);break;case 5:g.set(0,0,-1),d[f+0]=On(g,c,"x","y",o,t),d[f+1]=1-On(g,c,"y","x",o,e);break}}}const _n=.74,Ui=.4,ro=.25,as=[1280,800],en={};function Qe(){return en.white||(en.white=new Ht({color:"#f6f7f9",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.06}),en.whiteMatte=new mt({color:"#eceef1",roughness:.55}),en.chrome=new mt({color:"#e8ecf2",roughness:.08,metalness:1}),en.chromeDark=new mt({color:"#9aa3b0",roughness:.2,metalness:1}),en.glass=new Ht({color:"#d8f0ff",roughness:.03,metalness:0,transmission:.92,thickness:.4,ior:1.45,transparent:!0,clearcoat:1,attenuationColor:new gt("#9fe0d0"),attenuationDistance:1.2}),en.glassThin=new Ht({color:"#ffffff",roughness:.02,metalness:0,transmission:.95,thickness:.05,ior:1.4,transparent:!0}),en.aeroBlue=new Ht({color:"#1f7fe8",roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.02,emissive:"#0a3a8a",emissiveIntensity:.3}),en.dark=new mt({color:"#1a1f2b",roughness:.5}),en.leaf=new mt({color:"#3fbf3a",roughness:.6,side:ge}),en.leafDark=new mt({color:"#2a8f2a",roughness:.6,side:ge}),en.soil=new mt({color:"#3a2a1c",roughness:1}),en.ceramic=new Ht({color:"#ffffff",roughness:.25,clearcoat:.6}),en.coffee=new mt({color:"#2b170a",roughness:.1}),en.paper=new mt({color:"#f4f1ea",roughness:.95}),en.stone=new Ht({color:"#f4f6f8",roughness:.25,clearcoat:.8})),en}function kr(i,t,e,n,s=.006,o=4){const r=s>0?new ve(i,t,e,o,s):new Xt(i,t,e),a=new I(r,n);return a.castShadow=!0,a.receiveShadow=!0,a}function tw(){const i=Qe(),t=new ft,e=new I(new zt(2.6,2.85,.18,96),i.white);e.position.y=.09,e.receiveShadow=!0,e.castShadow=!0,t.add(e);const n=new I(new Le(2.6,.02,12,128),i.chrome);n.rotation.x=Math.PI/2,n.position.y=.18,t.add(n);const s=new I(new zt(2.45,2.45,.05,96),i.glass);s.position.y=.205,t.add(s);const o=new I(new Le(2.47,.018,12,128),new mt({color:"#5fb6ff",emissive:"#4aa8ff",emissiveIntensity:2.2}));return o.rotation.x=Math.PI/2,o.position.y=.185,t.add(o),t}function ew(){const i=Qe(),t=new ft,e=new I(new ve(1.75,.075,.85,6,.035),i.white);e.position.y=_n-.0375,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new Ht({color:"#7fd0ff",emissive:"#3aa8ff",emissiveIntensity:1.6,roughness:.2,transmission:.3,transparent:!0,opacity:.9}),s=new I(new ve(1.76,.012,.86,3,.006),n);s.position.y=_n-.072,t.add(s);const o=new I(new ve(.62,.02,.26,3,.01),i.glass);o.position.set(0,_n-.004,.16),t.add(o);const r=[[0,0],[.42,0],[.44,.03],[.36,.08],[.22,.2],[.16,.36],[.17,.5],[.26,.62],[.42,.68],[.42,.7],[0,.7]].map(([u,d])=>new st(u,d)),a=new I(new us(r,64),i.white);a.scale.set(1,(_n-.075)/.7,.75),a.castShadow=!0,a.receiveShadow=!0,t.add(a);const c=new I(new Le(.43,.012,12,96),n);c.rotation.x=Math.PI/2,c.position.y=.03,c.scale.z=.75,t.add(c);const l=new I(new ve(.42,.14,.5,4,.03),new Ht({color:"#5fb8ff",roughness:.05,transmission:.7,thickness:.3,ior:1.4,transparent:!0,clearcoat:1,emissive:"#1f6fd0",emissiveIntensity:.15}));l.position.set(.55,_n-.15,-.05),l.castShadow=!0,t.add(l);const h=new I(new ve(.14,.016,.02,2,.006),i.white);return h.position.set(.55,_n-.12,.21),t.add(h),t}function nw(){const i=Qe(),t=new ft,e=new Ht({color:"#59c6ea",roughness:.08,metalness:0,transmission:.55,thickness:.25,ior:1.45,transparent:!0,clearcoat:1,clearcoatRoughness:.04,attenuationColor:new gt("#2a9cc8"),attenuationDistance:.5}),n=new Ht({color:"#f3f8fb",roughness:.15,transmission:.25,thickness:.1,transparent:!0,clearcoat:1,clearcoatRoughness:.06});e.userData.solidity=.8,n.userData.solidity=.95,n.userData.bezel=!0;const s=new mt({color:"#8fa9b8",roughness:.7}),o=0,r=.27,a=0,c=new I(new qt(.22,48,32),e);c.scale.set(1.1,.92,1),c.position.set(o,r,a-.1),c.castShadow=!0,t.add(c);const l=new I(new zt(.07,.15,.2,24),s);l.rotation.x=Math.PI/2,l.position.set(o,r,a-.09),t.add(l);const h=new I(new ve(Ui+.1,ro+.15,.06,6,.03),n);h.position.set(o,r,a+.13),h.castShadow=!0,t.add(h);const u=new I(new ve(Ui+.012,ro+.012,.01,3,.004),i.dark);u.position.set(o,r+.02,a+.158),t.add(u);const d=new I(new Re(Ui,ro),new Xe({color:0,opacity:0,blending:vi,side:ge}));d.position.set(o,r+.02,a+.164),d.name="screen",t.add(d);const p=new I(new Re(Ui,ro),new Ht({color:16777215,transparent:!0,opacity:.045,roughness:.02,clearcoat:1,depthWrite:!1}));p.position.set(o,r+.02,a+.1645),t.add(p);for(const x of[-.15,.15]){const _=new I(new Nn(.03,32),new mt({color:"#b9d7e6",roughness:.9}));_.position.set(o+x,r-ro/2-.03,a+.161),t.add(_)}const g=kr(.1,.005,.006,i.dark,.001);g.position.set(o,r-ro/2-.03,a+.161),t.add(g);const v=new I(new Le(.075,.016,12,32,Math.PI),e);v.position.set(o,r+.22,a-.06),v.rotation.y=Math.PI/2,v.rotation.z=0,v.castShadow=!0,t.add(v);const m=new I(new ve(.3,.03,.1,3,.012),e);m.position.set(o,.015,a+.08),t.add(m);const f=new I(new ve(.34,.03,.2,3,.012),e);return f.position.set(o,.015,a-.1),t.add(f),t}function iw(){const i=Qe(),t=new ft,e=new Ht({color:"#59c6ea",roughness:.08,transmission:.5,thickness:.1,ior:1.45,transparent:!0,clearcoat:1}),n=new I(new ve(.46,.014,.15,3,.006),e);n.position.set(0,.007,0),n.castShadow=!0,t.add(n);const s=kr(.43,.01,.125,i.white,.004);s.position.set(0,.011,0),t.add(s);const o=new ve(.019,.007,.019,2,.0025),r=[16,16,15,14,9],a=r.reduce((v,m)=>v+m,0),c=new cs(o,i.whiteMatte,a),l=new we;let h=0;r.forEach((v,m)=>{const f=(v-1)*.0235;for(let x=0;x<v;x++)l.position.set(-f/2+x*.0235+(m===4?.04:0),.02,-.048+m*.024),l.updateMatrix(),c.setMatrixAt(h++,l.matrix)}),c.castShadow=!0,t.add(c);const u=kr(.14,.007,.019,i.whiteMatte,.0025);u.position.set(-.08,.02,.048),t.add(u);const d=new ft,p=new I(new qt(.03,32,16),i.white);p.scale.set(.98,.5,.98),p.position.y=.012,p.castShadow=!0,d.add(p);const g=new I(new qt(.034,32,16,0,Math.PI*2,0,Math.PI/2),e);return g.scale.set(1,.55,1),g.position.y=.004,d.add(g),d.position.set(.36,0,.02),d.rotation.y=-.25,t.add(d),t}function sw(){const i=Qe(),t=new ft,e=new Ht({color:"#f6f7f9",roughness:.62,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:.35,side:ge}),n=new qt(.3,48,32,Math.PI*.15,Math.PI*.7,Math.PI*.22,Math.PI*.5),s=new I(n,e);s.scale.set(1,1.35,1),s.position.set(0,.55,0),s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=new I(new zt(.235,.21,.05,48),e);o.position.set(0,.49,-.03),o.castShadow=!0,t.add(o);const r=new I(new zt(.02,.024,.34,16),i.chrome);r.position.y=.3,t.add(r);const a=new I(new zt(.05,.05,.03,24),i.chrome);a.position.y=.13,t.add(a);for(let c=0;c<5;c++){const l=c/5*Math.PI*2,h=new I(new zt(.012,.012,.3,10),i.chrome);h.position.set(Math.cos(l)*.15,.08,Math.sin(l)*.15),h.rotation.z=Math.cos(l)*1.2,h.rotation.x=-Math.sin(l)*1.2,t.add(h);const u=new I(new qt(.028,16,12),i.whiteMatte);u.position.set(Math.cos(l)*.29,.028,Math.sin(l)*.29),t.add(u)}return t}function ow(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#3fbf3a",t.beginPath(),t.moveTo(64,0),t.bezierCurveTo(128,60,120,200,64,256),t.bezierCurveTo(8,200,0,60,64,0),t.fill(),t.strokeStyle="rgba(20,90,20,0.5)",t.lineWidth=3,t.beginPath(),t.moveTo(64,10),t.lineTo(64,246),t.stroke();const e=new be(i);return e.colorSpace=se,e}function rw(){const i=Qe(),t=new ft,e=new I(new zt(.07,.05,.12,48),i.white);e.position.y=.06,e.castShadow=!0,t.add(e);const n=new I(new Nn(.065,32),i.soil);n.rotation.x=-Math.PI/2,n.position.y=.115,t.add(n);const s=new mt({map:ow(),transparent:!0,alphaTest:.5,side:ge,roughness:.6}),o=ue(23);for(let r=0;r<14;r++){const a=r/14*Math.PI*2+o()*.4,c=.14+o()*.12,l=new I(new zt(.003,.004,c,6),i.leafDark),h=.5+o()*.6;l.position.set(Math.cos(a)*Math.sin(h)*c/2,.115+Math.cos(h)*c/2,Math.sin(a)*Math.sin(h)*c/2),l.rotation.z=-Math.cos(a)*h,l.rotation.x=Math.sin(a)*h,t.add(l);const u=new I(new Re(.07+o()*.03,.13+o()*.05),s);u.position.set(Math.cos(a)*Math.sin(h)*c,.115+Math.cos(h)*c+.05,Math.sin(a)*Math.sin(h)*c),u.rotation.y=-a+Math.PI/2,u.rotation.x=-.4-o()*.5,u.castShadow=!0,t.add(u)}return t}function aw(){const i=Qe(),t=new ft,e=new I(new zt(.04,.035,.095,48,1,!0),i.ceramic.clone());e.material.side=ge,e.position.y=.0475,e.castShadow=!0,t.add(e);const n=new I(new Nn(.035,48),i.ceramic);n.rotation.x=-Math.PI/2,n.position.y=.001,t.add(n);const s=new I(new Nn(.038,48),i.coffee);s.rotation.x=-Math.PI/2,s.position.y=.078,t.add(s);const o=new I(new Le(.022,.006,12,32,Math.PI),i.ceramic);return o.position.set(.04,.05,0),o.rotation.z=-Math.PI/2,o.rotation.y=Math.PI/2,t.add(o),t}function cw(){const i=Qe(),t=new ft,e=kr(.16,.012,.21,new mt({color:"#2b5fb8",roughness:.7}),.003);e.position.y=.006,t.add(e);const n=kr(.155,.009,.2,i.paper,.001);n.position.set(.004,.0065,0),t.add(n);const s=new I(new zt(.004,.004,.14,12),i.chrome);return s.rotation.z=Math.PI/2,s.rotation.y=.4,s.position.set(0,.016,.06),t.add(s),t}function lw(i=.07){const t=Qe(),e=new ft,n=new I(new zt(i*.5,i*.75,.016,32),t.chrome);n.position.y=.008,e.add(n);const s=new I(new qt(i,48,32),t.aeroBlue);s.position.y=i+.012,s.castShadow=!0,e.add(s);const o=new Iu("#5fb3ff",.5,1.2,2);return o.position.y=i+.012,e.add(o),e}function hw(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,96);e.addColorStop(0,"#fff4cf"),e.addColorStop(1,"#d9a93f"),t.fillStyle=e,t.fillRect(0,0,256,96),t.fillStyle="#5a3a08",t.textAlign="center",t.textBaseline="middle",t.font="bold 34px Arial, sans-serif",t.fillText("1ST PLACE",128,34),t.font="22px Arial, sans-serif",t.fillText("SPLUNK BOTS v10",128,70);const n=new be(i);return n.colorSpace=se,n.anisotropy=4,n}function uw(){const i=Qe(),t=new ft,e=new Ht({color:"#ffc63d",metalness:.7,roughness:.2,clearcoat:1,clearcoatRoughness:.05,emissive:"#a86a00",emissiveIntensity:.35,envMapIntensity:.6}),n=new I(new ve(.11,.05,.11,4,.012),i.white);n.position.y=.025,n.castShadow=!0,n.receiveShadow=!0,t.add(n);const s=new I(new Re(.085,.032),new mt({map:hw(),metalness:.6,roughness:.25}));s.position.set(0,.025,.0555),t.add(s);const o=[[0,.05],[.032,.05],[.03,.056],[.012,.064],[.008,.1],[.012,.11],[.03,.116],[.05,.135],[.058,.165],[.056,.19],[.052,.19],[.053,.166],[.045,.138],[0,.124]].map(([a,c])=>new st(a,c)),r=new I(new us(o,64),e);r.material.side=ge,r.castShadow=!0,t.add(r);for(const a of[-1,1]){const c=new I(new Le(.02,.004,12,32,Math.PI),e);c.position.set(a*.052,.16,0),c.rotation.z=-a*Math.PI/2,t.add(c)}return t.scale.setScalar(1.3),t}function dw(i){const t=Qe(),e=new ft,n=.2,s=.15,o=.014,r=new ft;r.rotation.x=-.18,r.position.y=.006,e.add(r);const a=new I(new ve(n+.03,s+.03,o,4,.006),t.white);a.position.y=(s+.03)/2,a.castShadow=!0,r.add(a);const c=new xM().load(i);c.colorSpace=se,c.anisotropy=8;const l=new I(new Re(n,s),new Xe({map:c,toneMapped:!1,color:"#e8e8e8"}));l.position.set(0,(s+.03)/2,o/2+8e-4),r.add(l);const h=new I(new Re(n,s),new Ht({color:"#ffffff",roughness:.02,transparent:!0,opacity:.08,clearcoat:1}));h.position.set(0,(s+.03)/2,o/2+.002),r.add(h);const u=new I(new ve(.03,.15,.008,2,.003),t.white);return u.position.set(0,.075,-.045),u.rotation.x=.42,u.castShadow=!0,e.add(u),e}const fw={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_SITE_URL:"https://stongeren.github.io/"};let rr=null;function N0(){return rr||(rr=new(window.AudioContext||window.webkitAudioContext)),rr.state==="suspended"&&rr.resume(),rr}const De=i=>440*Math.pow(2,(i-69)/12),pw=fw&&"/"||"/",mw={startup:"startup",logoff:"logoff",open:"ding",error:"chord",notify:"balloon",click:"start",minimize:"minimize",restore:"restore"},Yh={};for(const[i,t]of Object.entries(mw)){const e=new Audio(`${pw}sounds/${t}.wav`);e.preload="auto",e.addEventListener("canplaythrough",()=>{Yh[i]=e},{once:!0}),e.addEventListener("error",()=>{delete Yh[i]},{once:!0})}function li(i,t=.7){const e=Yh[i];if(!e)return!1;const n=e.cloneNode();return n.volume=t,n.play().catch(()=>{}),!0}function nn(i,t,e="sine",n=.08,s=0,o=.01){const r=N0(),a=r.createOscillator(),c=r.createGain();a.type=e,a.frequency.value=i;const l=r.currentTime+s;c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+o),c.gain.exponentialRampToValueAtTime(1e-4,l+t),a.connect(c).connect(r.destination),a.start(l),a.stop(l+t+.02)}function mn(i,t,e=.07,n=0){nn(i,t,"sine",e,n),nn(i*2,t*.6,"sine",e*.35,n),nn(i*3.01,t*.35,"sine",e*.18,n)}function Ra(i,t,e=.05,n=0){const s=N0(),o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=1400;const r=s.createGain(),a=s.currentTime+n;r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e,a+t*.4),r.gain.linearRampToValueAtTime(0,a+t),o.connect(r).connect(s.destination);for(const c of[-6,5]){const l=s.createOscillator();l.type="triangle",l.frequency.value=i,l.detune.value=c,l.connect(o),l.start(a),l.stop(a+t+.05)}}const te={click(){li("click",.5)||nn(1800,.03,"square",.025)},key(){nn(2400+Math.random()*400,.02,"square",.02)},open(){li("open")||mn(De(88),.7,.06)},close(){li("open",.5)||mn(De(81),.5,.045)},minimize(){li("minimize")||mn(De(76),.3,.04)},restore(){li("restore")||mn(De(83),.3,.04)},error(){li("error")||(nn(De(66),.22,"triangle",.07),nn(De(60),.3,"triangle",.06,.02))},notify(){li("notify")||(nn(520,.05,"triangle",.05),mn(De(93),.5,.045,.06))},startup(){li("startup",.8)||(Ra(De(52),3.2,.045),Ra(De(59),3.2,.04,.1),Ra(De(64),3,.035,.2),[[64,.3],[71,.75],[76,1.2],[80,1.65],[83,2.1]].forEach(([i,t])=>mn(De(i),1.4,.05,t)))},logoff(){li("logoff",.8)||([[76,0],[71,.28],[64,.56]].forEach(([i,t])=>mn(De(i),.9,.05,t)),Ra(De(52),1.8,.03,.3))},sit(){nn(300,.2,"triangle",.04)},found(){[74,78,81,86].forEach((i,t)=>mn(De(i),.9-t*.1,.06,t*.09)),mn(De(93),1.2,.035,.38)},checkpoint(){mn(De(81),.6,.06),mn(De(86),.8,.06,.11),mn(De(93),1,.035,.22)},alchemy(){for(let i=0;i<18;i++)nn(900+Math.random()*2400,.03,"square",.018,i*.045);mn(De(74),1.2,.05,.5),mn(De(81),1.2,.045,.56),mn(De(86),1.4,.04,.62)},thump(){nn(70,.35,"sine",.12),nn(110,.2,"triangle",.05,.02)},tick(){nn(De(98),.025,"sine",.018)},pop(){li("notify",.5)||(nn(900+Math.random()*500,.06,"sine",.07),nn(420,.05,"triangle",.03,.01))},jump(){nn(380,.08,"triangle",.04),nn(520,.1,"triangle",.03,.06)},land(){nn(160,.07,"triangle",.05)}};class gw extends I{constructor(t,e={}){super(t),this.isWater=!0;const n=this,s=e.textureWidth!==void 0?e.textureWidth:512,o=e.textureHeight!==void 0?e.textureHeight:512,r=e.clipBias!==void 0?e.clipBias:0,a=e.alpha!==void 0?e.alpha:1,c=e.time!==void 0?e.time:0,l=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new E(.70707,.70707,0),u=new gt(e.sunColor!==void 0?e.sunColor:16777215),d=new gt(e.waterColor!==void 0?e.waterColor:8355711),p=e.eye!==void 0?e.eye:new E(0,0,0),g=e.distortionScale!==void 0?e.distortionScale:20,v=e.side!==void 0?e.side:yi,m=e.fog!==void 0?e.fog:!1,f=new ts,x=new E,_=new E,y=new E,b=new oe,M=new E(0,0,-1),C=new me,A=new E,S=new E,w=new me,P=new oe,F=new Sn,k=new Dn(s,o),W={name:"MirrorShader",uniforms:Ls.merge([xt.fog,xt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new oe},sunColor:{value:new gt(8355711)},sunDirection:{value:new E(.70707,.70707,0)},eye:{value:new E},waterColor:{value:new gt(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},$=new Ze({name:W.name,uniforms:Ls.clone(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,lights:!0,side:v,fog:m});$.uniforms.mirrorSampler.value=k.texture,$.uniforms.textureMatrix.value=P,$.uniforms.alpha.value=a,$.uniforms.time.value=c,$.uniforms.normalSampler.value=l,$.uniforms.sunColor.value=u,$.uniforms.waterColor.value=d,$.uniforms.sunDirection.value=h,$.uniforms.distortionScale.value=g,$.uniforms.eye.value=p,n.material=$,n.onBeforeRender=function(D,O,N){if(_.setFromMatrixPosition(n.matrixWorld),y.setFromMatrixPosition(N.matrixWorld),b.extractRotation(n.matrixWorld),x.set(0,0,1),x.applyMatrix4(b),A.subVectors(_,y),A.dot(x)>0)return;A.reflect(x).negate(),A.add(_),b.extractRotation(N.matrixWorld),M.set(0,0,-1),M.applyMatrix4(b),M.add(y),S.subVectors(_,M),S.reflect(x).negate(),S.add(_),F.position.copy(A),F.up.set(0,1,0),F.up.applyMatrix4(b),F.up.reflect(x),F.lookAt(S),F.far=N.far,F.updateMatrixWorld(),F.projectionMatrix.copy(N.projectionMatrix),P.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P.multiply(F.projectionMatrix),P.multiply(F.matrixWorldInverse),f.setFromNormalAndCoplanarPoint(x,_),f.applyMatrix4(F.matrixWorldInverse),C.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const B=F.projectionMatrix;w.x=(Math.sign(C.x)+B.elements[8])/B.elements[0],w.y=(Math.sign(C.y)+B.elements[9])/B.elements[5],w.z=-1,w.w=(1+B.elements[10])/B.elements[14],C.multiplyScalar(2/C.dot(w)),B.elements[2]=C.x,B.elements[6]=C.y,B.elements[10]=C.z+1-r,B.elements[14]=C.w,p.setFromMatrixPosition(N.matrixWorld);const V=D.getRenderTarget(),J=D.xr.enabled,et=D.shadowMap.autoUpdate;n.visible=!1,D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(k),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(O,F),n.visible=!0,D.xr.enabled=J,D.shadowMap.autoUpdate=et,D.setRenderTarget(V);const ht=N.viewport;ht!==void 0&&D.state.viewport(ht)}}}const un={x:19,z:9,y:-1.05};function vw(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),n=ue(5),s=new Float32Array(512*512);for(let a=0;a<512;a++)for(let c=0;c<512;c++){const l=c/512*Math.PI*2,h=a/512*Math.PI*2;s[a*512+c]=Math.sin(l*3+Math.cos(h*2)*1.5)*.5+Math.sin(h*5+l*2)*.3+Math.sin(l*9-h*7)*.15+(n()-.5)*.08}const o=e.createImageData(512,512);for(let a=0;a<512;a++)for(let c=0;c<512;c++){const l=s[a*512+(c-1+512)%512],h=s[a*512+(c+1)%512],u=s[(a-1+512)%512*512+c],d=s[(a+1)%512*512+c],p=(l-h)*2,g=(u-d)*2,v=Math.hypot(p,g,1),m=(a*512+c)*4;o.data[m]=(p/v*.5+.5)*255,o.data[m+1]=(g/v*.5+.5)*255,o.data[m+2]=(1/v*.5+.5)*255,o.data[m+3]=255}e.putImageData(o,0,0);const r=new be(t);return r.wrapS=r.wrapT=Oi,r}function xw(i){const t=new Nn(13,128),e=new gw(t,{textureWidth:512,textureHeight:512,waterNormals:vw(),sunDirection:i.clone().normalize(),sunColor:16773840,waterColor:2854384,distortionScale:2.2,fog:!0,alpha:1});e.rotation.x=-Math.PI/2,e.position.set(un.x,un.y,un.z),e.material.uniforms.size.value=6,e.material.fragmentShader=e.material.fragmentShader.replace("float rf0 = 0.3;","float rf0 = 0.10;").replace("pow( ( 1.0 - theta ), 5.0 )","pow( max( 1.0 - theta, 0.0 ), 3.0 ) * 0.7"),e.material.needsUpdate=!0,e.name="lake";const n=e.onBeforeRender;let s=0;e.onBeforeRender=function(a,c,l){s++%(e.userData.every||2)===0&&n.call(this,a,c,l)};const o=new I(new Nn(12.6,128),new mt({color:"#1a6fd6",roughness:.4,metalness:.1,emissive:"#0b3f8a",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(un.x,un.y-.03,un.z),e.userData.bed=o;const r=new I(new zt(12.6,8,3,96,1,!1),new Ht({color:"#2f8ae8",roughness:.3,transmission:.45,thickness:2,ior:1.33,transparent:!0,opacity:.85,side:ge,depthWrite:!1}));return r.position.set(un.x,un.y-1.62,un.z),e.userData.volume=r,e}let dc=null;function _w(){return dc}function yw(i,t){if(!dc)return null;const e=dc;if(Math.abs(t-e.z)>1||i<e.x0-.8||i>e.x1+.8)return null;const n=Math.min(1,Math.max(0,(i-e.x0)/(e.x1-e.x0)));return e.curve.getPoint(n).y+.06}function Mw(i,t){const e=t(),n=new ft,s=un.z-7,o=v=>{let m=un.x;for(;i(m,s)<un.y+.15&&Math.abs(m-un.x)<20;)m+=v*.25;return m+v*.6},r=o(-1),a=o(1),c=i(r,s),l=i(a,s),h=Math.max(c,l)+1.6,u=new Ac(new E(r,c,s),new E((r+a)/2,h+(h-Math.min(c,l)),s),new E(a,l,s)),d=36,p=u.getPoints(d);for(let v=0;v<d;v++){const m=p[v],f=p[v+1],x=m.distanceTo(f)+.02,_=new I(new ve(x,.12,2.2,2,.04),e.white);_.position.copy(m).lerp(f,.5),_.rotation.z=Math.atan2(f.y-m.y,f.x-m.x),_.castShadow=!0,_.receiveShadow=!0,n.add(_)}for(const v of[-1,1]){const m=p.map(x=>new E(x.x,x.y+1,x.z+v*1)),f=new I(new Bi(new wi(m),72,.04,10),e.chrome);f.castShadow=!0,n.add(f);for(let x=0;x<=d;x+=4){const _=p[x],y=new I(new zt(.03,.03,1,10),e.chrome);y.position.set(_.x,_.y+.55,_.z+v*1),n.add(y)}for(let x=0;x<d;x++){const _=p[x],y=p[x+1],b=_.distanceTo(y),M=new I(new Xt(b,.8,.02),e.glassThin);M.position.copy(_).lerp(y,.5),M.position.y+=.5,M.position.z+=v*1,M.rotation.z=Math.atan2(y.y-_.y,y.x-_.x),n.add(M)}}for(const[v,m,f]of[[r,c,-1],[a,l,1]]){const x=new ve(1.4,2.2,2.3,2,.06),_=new I(x,e.white);_.position.set(v+f*.25,m-1.13,s);const y=_;y.castShadow=!0,y.receiveShadow=!0,n.add(y)}const g=new Iu("#5fb3ff",.8,10,2);return g.position.set((r+a)/2,h-.5,s),n.add(g),bi(n),n.name="lakeBridge",n.userData.top=new E((r+a)/2,u.getPoint(.5).y,s),dc={x0:r,x1:a,z:s,curve:u},n}function ww(i,t){i.material.uniforms.time.value+=t*.35}function F0(i,t=28){const e=i.length,n=[],s=[],o=[];for(let a=0;a<e;a++){const c=i[a];for(let l=0;l<=t;l++){const h=l/t*Math.PI*2,u=Math.cos(h);n.push(c.x,(c.y||0)+u*(u>=0?c.h:c.hb||c.h),Math.sin(h)*c.w),s.push(a/(e-1),l/t)}}for(let a=0;a<e-1;a++)for(let c=0;c<t;c++){const l=a*(t+1)+c,h=l+t+1;o.push(l,l+1,h,h,l+1,h+1)}for(const[a,c]of[[0,!0],[e-1,!1]]){const l=i[a],h=n.length/3,u=((l.h||0)-(l.hb||l.h||0))/2;n.push(l.x+(c?-.004:.004),(l.y||0)+u,0),s.push(a/(e-1),.5);const d=a*(t+1);for(let p=0;p<t;p++)c?o.push(h,d+p,d+p+1):o.push(h,d+p+1,d+p)}const r=new xe;return r.setAttribute("position",new Bt(n,3)),r.setAttribute("uv",new Bt(s,2)),r.setIndex(o),r.computeVertexNormals(),r}function Pa(i){const t=new Gr;t.moveTo(i[0][0],i[0][1]);for(let e=1;e<i.length;e++){const n=i[e];n.length===4?t.quadraticCurveTo(n[0],n[1],n[2],n[3]):t.lineTo(n[0],n[1])}return t.closePath(),new Ru(t,12)}function k0(){const i=document.createElement("canvas");i.width=512,i.height=128;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#ff7a14"),e.addColorStop(.35,"#ff9a2e"),e.addColorStop(.5,"#ffd9a0"),e.addColorStop(.65,"#ff9a2e"),e.addColorStop(1,"#ff7a14"),t.fillStyle=e,t.fillRect(0,0,512,128);for(const[s,o]of[[150,22],[290,34],[410,26]])t.fillStyle="#1a1a1a",t.beginPath(),t.moveTo(s-o-6,0),t.quadraticCurveTo(s-o-18,64,s-o-6,128),t.lineTo(s+o+6,128),t.quadraticCurveTo(s+o+18,64,s+o+6,0),t.closePath(),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(s-o,0),t.quadraticCurveTo(s-o-12,64,s-o,128),t.lineTo(s+o,128),t.quadraticCurveTo(s+o+12,64,s+o,0),t.closePath(),t.fill();const n=new be(i);return n.colorSpace=se,n.anisotropy=8,n}function Tl(i){let t=.21*Math.pow(Math.sin(Math.PI*Math.pow(i,.85)),.8);i<.12&&(t=Math.max(t,.035+i*.3)),t=Math.max(t,.03);const e=t*(.48+.12*Math.sin(Math.PI*i));return{h:t,w:e}}function O0(i,t,e){const n=new ft,s=[],o=30;for(let f=0;f<=o;f++){const x=f/o,{h:_,w:y}=Tl(x);s.push({x:-.5+x,h:_,w:y,y:0})}s[s.length-1].h=.01,s[s.length-1].w=.01;const r=new I(F0(s),i);r.castShadow=!0,r.name="body",r.userData.base=r.geometry.attributes.position.array.slice(),n.add(r);const a=new ft;a.position.x=-.47,a.name="tail";const c=new I(Pa([[0,-.035],[-.16,-.19,-.26,-.17],[-.19,0,-.16,0],[-.26,.17,-.16,.19],[0,.035]]),t);a.add(c),n.add(a);const l=new I(Pa([[-.24,.15],[-.05,.4,.16,.18],[.16,.18]]),t);n.add(l);const h=new I(Pa([[-.24,-.13],[-.1,-.33,.02,-.15],[.02,-.15]]),t);n.add(h);const u=.62,d=Tl(u);for(const f of[-1,1]){const x=new I(Pa([[.02,0],[-.1,-.08,-.15,-.02],[-.02,.025]]),t);x.position.set(-.5+u,-.25*d.h,f*d.w*.8),x.rotation.y=f*.9,x.rotation.x=f*.3,x.name=f<0?"pecL":"pecR",n.add(x)}const p=.84,g=Tl(p),v=.3*g.h,m=new mt({color:"#fff7e8",roughness:.5});for(const f of[-1,1]){const x=f*(v/g.h)*0+f*Math.sqrt(1-Math.pow(v/g.h,2)),_=new E(0,v/g.h*(g.w/g.h),x).normalize(),y=new E(-.5+p,v,f*g.w*Math.sqrt(1-Math.pow(v/g.h,2))),b=new I(new qt(.03,16,12),m);b.scale.set(1,1,.35),b.position.copy(y).addScaledVector(_,.004),b.lookAt(b.position.clone().add(_)),n.add(b);const M=new I(new qt(.017,16,12),e);M.position.copy(y).addScaledVector(_,.012),n.add(M);const C=new I(new qt(.006,8,6),new Xe({color:"#fff"}));C.position.copy(y).addScaledVector(_,.027).add(new E(.006,.006,0)),n.add(C)}return n}function Sw(){const i=new Ht({map:k0(),roughness:.3,clearcoat:.9,clearcoatRoughness:.15,emissive:"#ff6a10",emissiveIntensity:.18}),t=new Ht({color:"#ff9a3c",roughness:.4,side:ge,emissive:"#ff5a00",emissiveIntensity:.15}),e=new mt({color:"#111",roughness:.2});return O0(i,t,e)}function bw(i=9){const t=new ft,e=new Ht({map:k0(),roughness:.3,clearcoat:.9,clearcoatRoughness:.15,emissive:"#ff6a10",emissiveIntensity:.18}),n=new Ht({color:"#ff9a3c",roughness:.4,side:ge,emissive:"#ff5a00",emissiveIntensity:.15}),s=new mt({color:"#111",roughness:.2}),o=new Ht({color:16777215,roughness:.02,transmission:.96,thickness:.15,ior:1.12,iridescence:.8,transparent:!0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.3}),r=ue(88);for(let a=0;a<i;a++){const c=O0(e,n,s);bi(c);const l=1.2+r()*1;if(c.scale.setScalar(l),c.userData={cx:(r()-.5)*36,cz:(r()-.5)*36+6,rx:4+r()*10,rz:3+r()*8,h:2.5+r()*5,speed:.12+r()*.18,phase:r()*Math.PI*2,bob:r()*5,dir:r()>.5?1:-1},a%3===0){const h=new I(new qt(.86,32,24),o);c.add(h)}t.add(c)}return t.name="fishes",t}const Er=[],ar=new E;function Ew(i){Er.length=0,Er.push(...i)}let Pf=0;const Tw=new E,Aw=new E;function Cw(i,t){Pf++;let e=0;for(const n of i.children){e++;const s=n.userData;if(s.frozen){n.position.set(s.cx,s.h,s.cz),n.rotation.set(0,0,0),n.getObjectByName("tail").rotation.y=Math.sin(t*7)*.45,jh(n.getObjectByName("body"),t*7,"z",.035,5.5);continue}const o=t*s.speed*s.dir+s.phase,r=s.cx+Math.cos(o)*s.rx,a=s.cz+Math.sin(o)*s.rz,c=Math.max(He(r,a)+1.4,s.h+Math.sin(t*.7+s.bob)*.6),l=Tw.copy(n.position);n.position.set(r,c,a),s.off||(s.off=new E);const h=1.05*n.scale.x+.7;n.position.add(s.off);let u=!1;for(const m of Er){ar.subVectors(n.position,m);const f=ar.length();f<h&&(ar.multiplyScalar(f>1e-4?(h-f)/f:0),ar.y+=(h-f)*.3,s.off.add(ar.multiplyScalar(.25)),f<h*.55&&(u=!0))}if(s.off.multiplyScalar(.985),n.visible=!u,l.lengthSq()>0){const m=Aw.subVectors(n.position,l);if(m.lengthSq()>1e-6){const f=Math.atan2(-m.z,m.x);n.rotation.set(s.dir*.25,f,Math.atan2(m.y,Math.hypot(m.x,m.z))*.6)}}const d=Math.sin(t*7+s.phase);n.getObjectByName("tail").rotation.y=d*.45,(!(Er.length&&n.position.distanceToSquared(Er[0])>625)||(Pf+e)%3===0)&&jh(n.getObjectByName("body"),t*7+s.phase,"z",.035,5.5);const g=n.getObjectByName("pecL"),v=n.getObjectByName("pecR");g.rotation.y=-.9+Math.sin(t*4+s.phase)*.3,v.rotation.y=.9-Math.sin(t*4+s.phase)*.3}}function jh(i,t,e,n,s){const o=i.geometry.attributes.position,r=i.userData.base,a=e==="z"?2:1;for(let c=0;c<o.count;c++){const l=r[c*3],h=Math.max(0,.3-l)/.8;o.array[c*3+a]=r[c*3+a]+Math.sin(l*s-t)*n*h}o.needsUpdate=!0}function Rw(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){const[n,s]=i[e-1],[o,r]=i[e],a=(t-n)/(o-n),c=a*a*(3-2*a);return s+(r-s)*c}return i[i.length-1][1]}}const ao=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},cr=new gt("#1b1f29"),Lf=new gt("#f5f7fb"),Pw=new gt("#ffc861");new gt("#ff8a1e");let La=null;function Lw(){return La||(La={skin:new Ht({vertexColors:!0,roughness:.38,clearcoat:.7,clearcoatRoughness:.25}),beak:new Ht({color:"#ff8a1e",roughness:.35,clearcoat:.6,emissive:"#7a3000",emissiveIntensity:.15}),eyeWhite:new mt({color:"#ffffff",roughness:.25}),pupil:new mt({color:"#0a0a0e",roughness:.15}),glint:new Xe({color:"#ffffff"})},La)}function Iw(){const i=Lw(),t=new ft,e=Rw([[-.54,0],[-.47,.09],[-.32,.19],[-.1,.24],[.08,.23],[.22,.185],[.3,.165],[.38,.17],[.47,.13],[.53,.06],[.555,0]]),n=48,s=48,o=[],r=[],a=[],c=new gt,l=(g,v)=>{const m=Math.max(.004,e(g)),f=Math.cos(v),x=Math.sin(v);return[g,f*m*(f<0?1.08:.95),x*m*.92]};for(let g=0;g<=n;g++){const v=-.54+1.095*g/n;for(let m=0;m<=s;m++){const f=m/s*Math.PI*2-Math.PI,x=Math.abs(f);o.push(...l(v,f));const _=1.95-ao(.24,.5,v)*.85;c.copy(cr).lerp(Lf,ao(_-.22,_+.22,x)),c.lerp(Pw,ao(.12,.24,v)*(1-ao(.3,.36,v))*ao(1.7,2.3,x)*.75),r.push(c.r,c.g,c.b)}}for(let g=0;g<n;g++)for(let v=0;v<s;v++){const m=g*(s+1)+v,f=m+s+1;a.push(m,m+1,f,f,m+1,f+1)}const h=new xe;h.setAttribute("position",new Bt(o,3)),h.setAttribute("color",new Bt(r,3)),h.setIndex(a),h.computeVertexNormals();const u=new I(h,i.skin);u.castShadow=!0,t.add(u);const d=new I(new Rn(.045,.17,14),i.beak);d.scale.set(1,1,.8),d.rotation.z=-Math.PI/2-.12,d.position.set(.6,.035,0),t.add(d);const p=new I(new Rn(.03,.12,12),i.beak);p.scale.set(1,1,.8),p.rotation.z=-Math.PI/2+.05,p.position.set(.58,0,0),t.add(p);for(const g of[-1,1]){const[v,m,f]=l(.44,g*1.05),x=new I(new qt(.036,16,12),i.eyeWhite);x.position.set(v-.005,m,f*.97),x.scale.set(.8,1,.55),t.add(x);const _=new I(new qt(.024,14,10),i.pupil);_.position.set(v+.006,m-.002,f*.97+g*.012),_.scale.set(.8,1,.5),t.add(_);const y=new I(new qt(.007,8,6),i.glint);y.position.set(v+.014,m+.01,f*.97+g*.022),t.add(y)}for(const g of[-1,1]){const v=new ft;v.position.set(.1,.02,g*.19);const m=new qt(1,20,10),f=[],x=m.attributes.position,_=m.attributes.normal;for(let b=0;b<x.count;b++){const M=ao(-.3,.3,_.getY(b));c.copy(Lf).lerp(cr,M),f.push(c.r,c.g,c.b)}m.setAttribute("color",new Bt(f,3)),m.scale(.085,.02,.21),m.translate(-.03,0,g*.19);const y=new I(m,i.skin);y.rotation.y=g*.45,y.castShadow=!0,v.add(y),v.name=g<0?"flL":"flR",t.add(v)}for(const g of[-1,1]){const v=new ft;v.position.set(-.43,-.13,g*.07),v.rotation.z=.5;const m=new I(new qt(1,12,8),i.beak);m.scale.set(.07,.015,.05),v.add(m);for(let f=-1;f<=1;f++){const x=new I(new Rn(.014,.07,6),i.beak);x.rotation.z=Math.PI/2,x.position.set(-.09,0,f*.03),v.add(x)}t.add(v)}for(let g=-1;g<=1;g++){const v=new I(new Rn(.03,.12,6),i.skin),m=v.geometry,f=m.attributes.position.count;m.setAttribute("color",new Bt(new Array(f*3).fill(0).map((x,_)=>[cr.r,cr.g,cr.b][_%3]),3)),v.rotation.z=Math.PI/2,v.rotation.y=g*.35,v.position.set(-.56,.02,g*.04),t.add(v)}return t}function Dw(i=5){const t=new ft;for(let e=0;e<i;e++){const n=Iw();bi(n),n.scale.setScalar(1.6);const s=Math.ceil(e/2),o=e===0?0:e%2?-1:1;n.userData={back:s*2.4,side:o*s*1.8,flap:e*.7},t.add(n)}return t.userData={radius:30,height:10,speed:.07},t.name="penguins",t}const lr=new E,If=new E,Df=new E,Uf=new E;function Uw(i,t){const e=i.userData,n=t*e.speed;lr.set(-Math.sin(n),0,Math.cos(n)),If.set(lr.z,0,-lr.x),Df.set(Math.cos(n)*e.radius,e.height+Math.sin(t*.5)*1.2,Math.sin(n)*e.radius);for(const s of i.children){const o=s.userData;if(e.frozen){s.position.set(o.side,e.height,-o.back),s.rotation.set(0,0,-.15);const a=Math.sin(t*5+o.flap)*.45;s.getObjectByName("flL").rotation.x=a,s.getObjectByName("flR").rotation.x=-a;continue}s.position.copy(Df).addScaledVector(lr,-o.back).addScaledVector(If,o.side),s.position.y+=Math.sin(t*1.3+o.flap)*.3,Uf.copy(s.position).add(lr),s.lookAt(Uf),s.rotateY(-Math.PI/2),s.rotateZ(-.15);const r=Math.sin(t*5+o.flap)*.45;s.getObjectByName("flL").rotation.x=r,s.getObjectByName("flR").rotation.x=-r}}function Nw(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(230,255,220,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.95)",t.beginPath(),t.moveTo(32,2),t.lineTo(36,28),t.lineTo(62,32),t.lineTo(36,36),t.lineTo(32,62),t.lineTo(28,36),t.lineTo(2,32),t.lineTo(28,28),t.closePath(),t.fill();const n=new be(i);return n.colorSpace=se,n}function Fw(i=220){const t=new ft,e=ue(31),n=new Float32Array(i*3),s=new Float32Array(i*4);for(let c=0;c<i;c++){const l=e()*Math.PI*2,h=2+Math.sqrt(e())*34,u=Math.cos(l)*h,d=Math.sin(l)*h,p=e()>.5?1:0;n.set([u,He(u,d)+.2+e()*2.2,d],c*3);const g=.05+e()*.1;s.set([e()*Math.PI*2,1.5+e()*3,g,p],c*4)}const o=new xe;o.setAttribute("position",new Be(n,3)),o.setAttribute("info",new Be(s,4));const r=new Ze({uniforms:{map:{value:Nw()},time:{value:0},scale:{value:400}},transparent:!0,depthWrite:!1,blending:ii,vertexShader:`attribute vec4 info; uniform float time; uniform float scale; varying float vA; varying float vRot; varying vec3 vCol;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float v = max(0.0, sin(time * info.y + info.x));
        vA = v * v * 0.8; vRot = time * 0.5 + info.x;
        vCol = mix(vec3(1.0), vec3(0.918, 1.0, 0.918), info.w);
        gl_PointSize = info.z * scale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform sampler2D map; varying float vA; varying float vRot; varying vec3 vCol;
      void main() {
        vec2 c = gl_PointCoord - 0.5; float cs = cos(vRot), sn = sin(vRot);
        vec2 uv = vec2(c.x * cs - c.y * sn, c.x * sn + c.y * cs) + 0.5;
        vec4 t = texture2D(map, uv);
        gl_FragColor = vec4(t.rgb * vCol, t.a * vA);
      }`}),a=new Vh(o,r);return a.frustumCulled=!1,t.add(a),t.userData.mat=r,t.name="sparkles",t}function kw(i,t,e){const n=i.userData.mat;n.uniforms.time.value=t,n.uniforms.scale.value=window.innerHeight*(i.userData.pixelRatio||1)*.5/Math.tan(50*Math.PI/360)}const Zh=1.8,Nf=1.2,Ia=4.6;function Ow(){const i=document.createElement("canvas");i.width=300,i.height=200;const t=i.getContext("2d");t.fillStyle="#ae1c28",t.fillRect(0,0,300,67),t.fillStyle="#ffffff",t.fillRect(0,67,300,66),t.fillStyle="#21468b",t.fillRect(0,133,300,67);const e=new be(i);return e.colorSpace=se,e}function zw(){const i=Qe(),t=new ft;t.name="flag";const e=new I(new zt(.22,.28,.12,32),i.white);e.position.y=.06,e.castShadow=!0,t.add(e);const n=new I(new zt(.035,.05,Ia,16),i.chrome);n.position.y=Ia/2,n.castShadow=!0,t.add(n);const s=new I(new qt(.08,20,14),i.chrome);s.position.y=Ia+.06,t.add(s);const o=new Re(Zh,Nf,24,12);o.translate(Zh/2,0,0);const r=new I(o,(()=>{const a=Ow();return new mt({map:a,emissiveMap:a,emissive:"#ffffff",emissiveIntensity:.28,side:ge,roughness:.75})})());return r.position.set(.04,Ia-Nf/2-.08,0),r.castShadow=!0,t.add(r),t.userData={cloth:r,rest:Float32Array.from(o.attributes.position.array)},t}function Bw(i,t){const{cloth:e,rest:n}=i.userData,s=e.geometry.attributes.position;for(let o=0;o<s.count;o++){const r=n[o*3],a=n[o*3+1],c=r/Zh;s.setZ(o,Math.sin(r*3.2-t*4.2+a*.6)*.16*c+Math.sin(r*1.3-t*1.7)*.08*c),s.setY(o,a-c*c*.12)}s.needsUpdate=!0,e.geometry.computeVertexNormals(),e.rotation.y=.5+Math.sin(t*.25)*.25}const Al=-95;function Hw(i){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=ue(i);e.fillStyle="#9fcff2",e.fillRect(0,0,256,256);for(let o=0;o<256;o+=32){for(let r=0;r<256;r+=32){const a=n();e.fillStyle=a>.93?"#eaf6ff":a>.08?"#b7dcf7":"#8dc2ec",e.fillRect(r+2,o+2,28,22),e.fillStyle="rgba(255,255,255,0.35)",e.fillRect(r+2,o+2,28,5)}e.fillStyle="#eef6fc",e.fillRect(0,o+24,256,8),e.fillStyle="rgba(70,120,170,0.35)",e.fillRect(0,o+31,256,1)}for(let o=0;o<256;o+=32)e.fillStyle="#eef6fc",e.fillRect(o,0,2,256);const s=new be(t);return s.colorSpace=se,s.wrapS=s.wrapT=Oi,s.anisotropy=8,s}function Gw(i){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=ue(i);e.fillStyle="#0a0d1c",e.fillRect(0,0,256,256);for(let o=0;o<256;o+=32)for(let r=0;r<256;r+=32){const a=n();e.fillStyle=a<.15?"#ffc98a":a<.185?"#5fe8ff":a<.21?"#ff6fd8":a<.34?"#1c2450":"#0b0f22",e.fillRect(r+2,o+2,28,22)}const s=new be(t);return s.colorSpace=se,s.wrapS=s.wrapT=Oi,s}const Vw=Gw(11),Tr=[],Eo=["#ff3fbf","#28e0ff","#ffb347"].map(i=>{const t=new mt({color:"#8fd0ff",emissive:"#8fd0ff",emissiveIntensity:1.4});return t.userData.night=i,t.userData.keep=!0,t}),z0=new gt("#8fd0ff"),Fo=new gt;function Nu(i,t){i.emissive.set("#3b8fe0").lerp(Fo.set("#ffffff"),t),i.emissiveIntensity=.3*(1-t)+t*.7,i.color.set("#f4faff").lerp(Fo.set("#2e3860"),t)}Vr(i=>{for(const t of Tr)Nu(t,i);for(const t of Eo)Fo.set(t.userData.night),t.color.copy(z0).lerp(Fo,i),t.emissive.copy(t.color),t.emissiveIntensity=1.4+i*1.2});function Ww(i){const t=new Set,e=new Set;i.traverse(n=>{if(!n.isMesh)return;const s=n.material;s.userData.nightGlass?t.add(s):s.userData.night&&e.add(s)}),Tr.length=0,Tr.push(...t),Eo.length=0,Eo.push(...e);for(const n of Tr)Nu(n,ae.k);for(const n of Eo)Fo.set(n.userData.night),n.color.copy(z0).lerp(Fo,ae.k),n.emissive.copy(n.color),n.emissiveIntensity=1.4+ae.k*1.2}function co(i,t="#ffffff",e="#1f7fe8",n=512,s=128){const o=document.createElement("canvas");o.width=n,o.height=s;const r=o.getContext("2d");r.fillStyle=e,r.fillRect(0,0,n,s);const a=r.createLinearGradient(0,0,0,s);a.addColorStop(0,"rgba(255,255,255,0.28)"),a.addColorStop(.5,"rgba(255,255,255,0.06)"),a.addColorStop(.51,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,n,s),r.strokeStyle="rgba(255,255,255,0.7)",r.lineWidth=4,r.strokeRect(2,2,n-4,s-4);let c=Math.round(s*.42);for(r.textAlign="center",r.textBaseline="middle";c>10&&(r.font=`bold ${c}px "Silkscreen", monospace`,!(r.measureText(i).width<=n-48));c-=2);r.fillStyle="rgba(0,20,60,0.35)",r.fillText(i,n/2+2,s/2+3),r.fillStyle=t,r.fillText(i,n/2,s/2);const l=new be(o);return l.colorSpace=se,l.anisotropy=8,l}const Cl=new Map;function wn(i,t,e){const n=Math.max(.25,Math.round(t/20*4)/4),s=Math.max(.25,Math.round(e/28*4)/4),o=i.uuid+":"+n+":"+s;if(Cl.has(o))return Cl.get(o);const r=new Ht({map:i.clone(),color:"#f4faff",roughness:.1,metalness:.25,clearcoat:1,clearcoatRoughness:.04,emissive:"#3b8fe0",emissiveIntensity:.12,envMapIntensity:1.3,emissiveMap:Vw.clone()});return r.map.needsUpdate=!0,r.map.repeat.set(n,s),r.emissiveMap.needsUpdate=!0,r.emissiveMap.repeat.set(n,s),r.userData.nightGlass=!0,Tr.push(r),Nu(r,ae.k),Cl.set(o,r),r}function Xw(){const i=new ft,t=new Ht({color:"#1d2b44",roughness:.25,clearcoat:1,clearcoatRoughness:.08}),e=new Ht({color:"#fbfcff",roughness:.3,clearcoat:.8,envMapIntensity:.4,emissive:"#ffffff",emissiveIntensity:.28}),n=new Ht({color:"#ff9a1f",roughness:.3,clearcoat:.8,emissive:"#7a3a00",emissiveIntensity:.15}),s=new Ht({color:"#0b1020",roughness:.1,clearcoat:1}),o=new mt({color:"#ff9fb0",roughness:.6,transparent:!0,opacity:.75}),r=new Ht({color:"#f3f6fa",roughness:.25,clearcoat:1}),a=(u,d,p,g,v,m,f,x)=>{const _=new I(new qt(u,40,28),v);return _.scale.set(d,p,g),_.position.set(m,f,x),_.castShadow=!0,i.add(_),_},c=new I(new zt(.62,.68,.16,48),r);c.position.y=.08,i.add(c);const l=.16;a(.5,.86,1,.78,t,0,l+.5,0),a(.5,.64,.78,.42,e,0,l+.44,.2),a(.33,1,.95,.95,t,0,l+1.06,.02),a(.33,.78,.66,.5,e,0,l+1.02,.16);for(const u of[-1,1])a(.075,1,1.1,.7,e,u*.105,l+1.08,.305),a(.05,1,1.15,.7,s,u*.105,l+1.075,.345),a(.016,1,1,.6,e,u*.105+.018,l+1.1,.375),a(.05,1.3,.7,.3,o,u*.19,l+.98,.26);const h=new I(new Rn(.055,.12,24),n);h.rotation.x=Math.PI/2,h.position.set(0,l+.99,.36),i.add(h);for(const u of[-1,1]){const d=a(.3,.22,1,.42,t,u*.43,l+.58,0);d.rotation.z=u*.42}for(const u of[-1,1])a(.13,1,.38,1.35,n,u*.15,l+.04,.16);return i}function qw(){const i=new ft,t=ue(202),e=Hw(7),n=new Ht({color:"#f2f6fa",roughness:.32,metalness:.75,clearcoat:1,clearcoatRoughness:.15}),s=[],o=(u,d,p=30)=>{for(let g=0;g<p;g++){const v=(t()-.5)*200,m=Al-26+t()*36;if(!(m>Al+2&&Math.abs(v)<125)&&!s.some(f=>Math.abs(f.x-v)<(f.w+u)/2+2&&Math.abs(f.z-m)<(f.d+d)/2+2))return s.push({x:v,z:m,w:u,d}),[v,m]}return null},r=(u,d)=>He(u,d)-.5;let a=0;const c=(u,d)=>{const p=-112+a*25,g=Al+12+a%2*12;return a++,s.push({x:p,z:g,w:u,d}),[p,g]};{const u=c(10,10),[d,p]=u,g=62,v=new ft,m=new I(new zt(3.2,5,g*.75,8),wn(e,8,g));m.position.y=g*.375,v.add(m);const f=new I(new qt(5.5,24,16),wn(e,6,6));f.position.y=g*.78,f.scale.y=.55,v.add(f);const x=new I(new zt(.15,.8,16,8),n);x.position.y=g*.78+10,v.add(x);const _=new I(new Re(7,1.8),new mt({map:co("0x","#ffffff","#0b3f9c"),emissive:"#5fb3ff",emissiveIntensity:.6,emissiveMap:co("0x","#ffffff","#0b3f9c")}));_.position.set(0,g*.78,5.6),v.add(_),v.position.set(d,r(d,p),p),v.userData.secret="the needle: 0x at the top",i.add(v)}{const u=c(26,10),[d,p]=u,g=42,v=new ft;for(const _ of[-8,8]){const y=new I(new Xt(9,g,9),wn(e,9,g));y.position.set(_,g/2,0),v.add(y);const b=new I(new Xt(9.6,.6,9.6),n);b.position.set(_,g+.3,0),v.add(b)}const m=new I(new Xt(8,3,4),wn(e,8,3));m.position.set(0,g*.7,0),v.add(m);const f=zw();f.scale.setScalar(3.2),f.position.set(-8,g+.6,0),v.add(f);const x=Xw();x.scale.setScalar(6),x.position.set(8,g+.6,0),v.add(x),v.position.set(d,r(d,p),p),v.userData.secret="a penguin on the roof of the twins",i.add(v)}{const u=c(24,24),[d,p]=u,g=new ft,v=new I(new qt(11,32,16,0,Math.PI*2,0,Math.PI/2),wn(e,12,8));v.scale.y=.7,g.add(v);const m=new I(new Le(11,.5,10,48),n);m.rotation.x=Math.PI/2,m.position.y=.3,g.add(m);const f=new I(new zt(.05,.05,18,6),n);f.position.y=7.7+9,g.add(f);const x=Sw();x.scale.setScalar(9),x.position.y=7.7+18+2,x.name="balloon",g.add(x),g.position.set(d,r(d,p),p),g.userData.secret="a clownfish balloon over the dome",i.add(g)}{const u=c(12,8),[d,p]=u,g=36,v=new ft,m=new I(new Xt(12,g,8),wn(e,12,g));m.position.y=g/2,v.add(m);const f=new I(new Re(11,2.75),new mt({map:co("HIRE 0xSURGEON","#0b2a4f","#ffffff")}));f.position.set(0,g-3,4.05),v.add(f);const x=new I(new Re(11,2.75),new mt({map:co("DETECT. RESPOND.","#ffffff","#1f7fe8")}));x.position.set(0,g-6.2,4.05),v.add(x),v.position.set(d,r(d,p),p),v.userData.secret="the billboard",i.add(v)}{const u=c(16,8),[d,p]=u,g=40,v=new ft,m=new I(new Le(7,3.2,12,40),wn(e,10,20));m.position.y=g-10,v.add(m);const f=new I(new Xt(14,g-10,6),wn(e,14,g-10));f.position.y=(g-10)/2-3,v.add(f);const x=new I(new qt(2.4,24,16),new Ht({color:16777215,roughness:.02,transmission:.95,thickness:.3,ior:1.12,iridescence:1,transparent:!0,clearcoat:1}));x.position.y=g-10,x.name="ringBubble",v.add(x),v.position.set(d,r(d,p),p),v.userData.secret="a bubble caught in the ring",i.add(v)}const l=new Ht({color:"#f2f6fa",roughness:.32,metalness:.75,clearcoat:1,clearcoatRoughness:.15}),h=(()=>{const u=document.createElement("canvas");u.width=256,u.height=1024;const d=u.getContext("2d");d.fillStyle="#4f93d8",d.fillRect(0,0,256,1024);for(let v=0;v<1024;v+=32)d.fillStyle="rgba(255,255,255,0.08)",d.fillRect(0,v,256,24),d.fillStyle="rgba(20,60,110,0.3)",d.fillRect(0,v+30,256,2);const p=["0x1337",":)","SOC","KQL","443"];d.fillStyle="#ffffff",d.textAlign="center",d.textBaseline="middle",p.forEach((v,m)=>{let f=72;for(;f>12&&(d.font=`bold ${f}px "Silkscreen", monospace`,!(d.measureText(v).width<=216));f-=2);d.fillText(v,128,120+m*190)});const g=new be(u);return g.colorSpace=se,g.anisotropy=8,g})();{const u=c(14,12),[d,p]=u,g=new ft,v=22,m=new I(new Xt(14,v,10),wn(e,14,v));m.position.y=v/2,g.add(m);const f=new I(new zt(3,3,1.2,32),l);f.rotation.x=Math.PI/2,f.position.set(0,v*.55,5.4),g.add(f);const x=new I(new Nn(2.6,32),new mt({color:"#ffffff",roughness:.4}));x.position.set(0,v*.55,6.02),g.add(x);for(let b=0;b<12;b++){const M=new I(new Xt(.15,.6,.05),new mt({color:"#0b2a4f"})),C=b/12*Math.PI*2;M.position.set(Math.sin(C)*2.1,v*.55+Math.cos(C)*2.1,6.05),M.rotation.z=-C,g.add(M)}const _=new I(new zt(.5,.5,.3,24),new mt({color:"#0b2a4f"}));_.rotation.x=Math.PI/2,_.position.set(0,v*.55,6.1),g.add(_);const y=new I(new Le(4.2,1.1,16,48,Math.PI),l);y.position.y=v,g.add(y);for(const b of[-4.2,4.2]){const M=new I(new zt(1.1,1.1,5,16),l);M.position.set(b,v-2.5,0),g.add(M)}g.position.set(d,r(d,p),p),g.userData.secret="the vault: a padlock tower",i.add(g)}{const u=c(12,12),[d,p]=u,g=new ft,v=34,m=new I(new zt(5,5.6,v,28),wn(e,10,v));m.position.y=v/2,g.add(m);const f=new I(new zt(5.8,5.8,.8,28),l);f.position.y=v+.4,g.add(f);const x=new I(new zt(0,9,.2,3,1,!1,0,Math.PI/5),new Xe({color:"#5fb3ff",transparent:!0,opacity:.35,side:ge}));x.position.y=v+1,x.name="radar",g.add(x);const _=new I(new qt(2.4,24,12,0,Math.PI*2,0,Math.PI/3),l);_.rotation.x=-Math.PI/2+.9,_.position.set(0,v+3,-2),_.name="dish",g.add(_);const y=co("NIGHTWATCH SOC","#ffffff","#1f7fe8"),b=new I(new Re(9,2.25),new mt({map:y,emissive:"#5fb3ff",emissiveIntensity:.5,emissiveMap:y}));b.position.set(0,v-4,5.7),g.add(b),g.position.set(d,r(d,p),p),g.userData.secret="the SOC with its radar",i.add(g)}{const u=c(30,10),[d,p]=u,g=new ft,v=38;for(const b of[-10,10]){const M=new I(new Xt(8,v,8),wn(e,8,v));M.position.set(b,v/2,0),g.add(M)}const m=new I(new Xt(12,3,4),wn(e,12,3));m.position.set(0,v*.6,0),g.add(m);const f=(()=>{const b=document.createElement("canvas");b.width=256,b.height=128;const M=b.getContext("2d");M.fillStyle="#ffd7a8",M.fillRect(0,0,256,128);for(let A=0;A<4;A++)for(let S=-1;S<5;S++){const w=S*64+(A%2?32:0),P=A*32,F=M.createLinearGradient(0,P,0,P+28);F.addColorStop(0,"#ffb04a"),F.addColorStop(1,"#ff6a00"),M.fillStyle=F,M.fillRect(w+3,P+3,58,26),M.fillStyle="rgba(255,255,255,0.35)",M.fillRect(w+3,P+3,58,6)}const C=new be(b);return C.colorSpace=se,C})(),x=new I(new Xt(11,3.6,.5),new mt({map:f,emissive:"#ff7a10",emissiveMap:f,emissiveIntensity:1.2,roughness:.4}));x.position.set(0,v*.6,2.3),x.name="firewall",g.add(x);const _=co("FIREWALL","#ffffff","#ff6a00"),y=new I(new Re(9,2.25),new mt({map:_,emissive:"#ff9a3c",emissiveIntensity:.4,emissiveMap:_}));y.position.set(0,v*.6+3.4,2.6),g.add(y),g.position.set(d,r(d,p),p),g.userData.secret="the firewall on the sky bridge",i.add(g)}{const u=c(10,10),[d,p]=u,g=new ft,v=46,m=new Ht({map:h,color:"#ffffff",roughness:.1,metalness:.1,clearcoat:1,emissive:"#ffffff",emissiveIntensity:.35,emissiveMap:h}),f=new I(new Xt(10,v,10),m);f.position.y=v/2,g.add(f);const x=new I(new Xt(11,.6,11),l);x.position.y=v+.3,g.add(x),g.position.set(d,r(d,p),p),g.userData.secret="the hex tower",i.add(g)}{const u=c(12,12),[d,p]=u,g=new ft,v=28,m=new I(new Xt(12,v,12),wn(e,12,v));m.position.y=v/2,g.add(m);const f=new I(new Xt(3,9,1.6),new Ht({color:"#59c6ea",roughness:.1,transmission:.4,thickness:.5,transparent:!0,clearcoat:1}));f.position.set(0,v+7.5,0),g.add(f);const x=new I(new Xt(1.8,3,.9),l);x.position.set(0,v+1.5,0),g.add(x);const _=new I(new qt(.35,12,8),new mt({color:"#5fff8a",emissive:"#39ff5a",emissiveIntensity:2}));_.position.set(.9,v+11,.9),_.name="usbLed",g.add(_),g.position.set(d,r(d,p),p),g.userData.secret="a USB stick plugged into a roof",i.add(g)}for(let u=0;u<80;u++){const d=4+t()*6,p=4+t()*6,g=o(d,p,12);if(!g)continue;const[v,m]=g,f=14+t()*34,x=t(),_=new ft,y=wn(e,d,f);if(x<.5){let b=f,M=d,C=p,A=0;for(let w=0;w<2+Math.floor(t()*2);w++){const P=new I(new Xt(M,b,C),y);P.position.y=A+b/2,_.add(P),A+=b,b*=.55,M*=.75,C*=.75}const S=new I(new Xt(M*1.1,.6,C*1.1),n);S.position.y=A+.3,_.add(S)}else if(x<.72){const b=new zt(Math.min(d,p)*.45,Math.max(d,p)*.5,f,4,1);b.rotateY(Math.PI/4);const M=new I(b,y);M.position.y=f/2,_.add(M);const C=new I(new zt(.08,.35,6+t()*6,8),n);C.position.y=f+3,_.add(C)}else if(x<.88){const b=new I(new zt(d*.45,d*.5,f,28),y);b.position.y=f/2,_.add(b);const M=new I(new zt(d*.3,d*.5,1.2,28),n);M.position.y=f+.6,_.add(M)}else{const b=new Xt(d,f,p),M=b.attributes.position;for(let A=0;A<M.count;A++){const S=M.getY(A);M.setX(A,M.getX(A)*(1-(S+f/2)/f*.5)+(S+f/2)/f*d*.4)}b.computeVertexNormals();const C=new I(b,y);C.position.y=f/2,_.add(C)}for(const b of[-1,1]){const M=new I(new Xt(.25,f,.25),Eo[u%3]);M.position.set(b*d/2,f/2,p/2),_.add(M)}if(x<.5){const b=new I(new Xt(d,.22,.22),Eo[u%3]);b.position.set(0,f-.2,p/2+.02),_.add(b)}_.position.set(v,r(v,m),m),_.rotation.y=(t()-.5)*.2,i.add(_)}return i.traverse(u=>{u.isMesh&&(u.castShadow=!1,u.receiveShadow=!1)}),i.name="city",i}function $w(i,t){const e=i.getObjectByName("balloon");e&&(e.position.y=27.7+Math.sin(t*.5)*.8);const n=i.getObjectByName("ringBubble");n&&(n.position.x=Math.sin(t*.3)*3,n.position.y=30+Math.cos(t*.4)*2);const s=i.getObjectByName("radar");s&&(s.rotation.y=t*.9);const o=i.getObjectByName("dish");o&&(o.rotation.y=Math.sin(t*.3)*.8);const r=i.getObjectByName("firewall");r&&(r.material.emissiveIntensity=1+Math.sin(t*3)*.4);const a=i.getObjectByName("usbLed");a&&(a.material.emissiveIntensity=Math.sin(t*6)>.6?2.5:.4)}function Kh(i,t,e=48){const n=new I(new us(i.map(([s,o])=>new st(s,o)),e),t);return n.castShadow=!0,n}function Rl(i,t){const e=Kh(i,t),n=new ft;return e.rotation.x=-Math.PI/2,n.add(e),n}function Yw(){const i=Qe(),t=new ft,e=new Ht({color:"#1f6fd0",roughness:.12,clearcoat:1,clearcoatRoughness:.05,metalness:.1,side:ge}),n=i.white.clone();n.side=ge;const s=new mt({color:"#7fd0ff",emissive:"#3aa8ff",emissiveIntensity:1.6}),o=new Ht({color:"#7fb8ff",roughness:.02,metalness:.2,clearcoat:1,emissive:"#1a3f80",emissiveIntensity:.35,envMapIntensity:1.4});t.add(Kh([[0,0],[.34,0],[.36,.03],[.3,.07],[.16,.16],[.1,.3],[0,.3]],i.white,64));const r=new I(new Le(.33,.012,8,64),s);r.rotation.x=Math.PI/2,r.position.y=.045,t.add(r);const a=new I(new zt(.045,.06,.78,24),new mt({color:"#dfe4ec",metalness:.55,roughness:.32,envMapIntensity:.45}));a.position.y=.68,a.castShadow=!0,t.add(a),t.add(Kh([[0,1.04],[.1,1.04],[.11,1.07],[.08,1.1],[0,1.1]],i.white));const c=new ft;c.position.y=1.2,c.name="head";const l=new I(new zt(.11,.11,.05,32),i.chromeDark);l.position.y=-.08,c.add(l);for(const _ of[-1,1]){const y=new I(new ve(.035,.18,.09,2,.015),i.white);y.position.set(_*.12,0,0),y.castShadow=!0,c.add(y);const b=new I(new zt(.035,.035,.03,20),i.chrome);b.rotation.z=Math.PI/2,b.position.set(_*.15,.05,0),c.add(b)}const h=new ft;h.name="tilt",h.position.y=.05,c.add(h);const u=Rl([[0,-.36],[.06,-.36],[.075,-.3],[.085,.1],[.095,.5],[0,.5]],n);u.position.y=0,h.add(u);for(const[_,y]of[[-.18,.081],[.1,.089],[.42,.098]]){const b=new I(new Le(y,.009,8,40),i.chrome);b.position.set(0,0,-_),h.add(b)}const d=Rl([[.1,.5],[.113,.5],[.119,.74],[.108,.74],[.102,.52]],e);d.position.y=0,h.add(d);const p=new I(new Le(.114,.01,8,48),s);p.position.set(0,0,-.74),h.add(p);const g=new I(new Nn(.1,40),o);g.position.set(0,0,-.56),g.rotation.y=Math.PI,h.add(g);const v=new I(new zt(.04,.045,.1,20),i.chromeDark);v.rotation.x=Math.PI/2,v.position.set(0,0,.41),h.add(v);for(const _ of[-1,1]){const y=new I(new zt(.022,.022,.03,16),i.chrome);y.rotation.z=Math.PI/2,y.position.set(_*.06,-.02,.41),h.add(y)}const m=new I(new ve(.06,.06,.06,2,.015),i.chromeDark);m.position.set(0,0,.48),h.add(m);const f=new I(new zt(.022,.028,.09,16),i.dark);f.position.set(0,.07,.49),f.rotation.x=-.35,h.add(f);const x=Rl([[0,-.12],[.022,-.12],[.026,.14],[0,.14]],n);x.position.set(.045,.12,-.1),h.add(x);for(const _ of[-.06,.06]){const y=new I(new ve(.02,.04,.03,1,.005),i.chromeDark);y.position.set(.045,.085,-.1+_),h.add(y)}return t.add(c),t.name="telescope",t}function jw(i,t,e){const n=i.getObjectByName("head");if(i.userData.inUse)return;const s=t*.16,o=Math.sin(s),a=Math.sign(o)*Math.pow(Math.abs(o),.55)*.38,c=.08+Math.sin(t*.23)*.05,l=Math.min(1,e*2.5);n.rotation.y+=(a-n.rotation.y)*l;const h=i.getObjectByName("tilt");h.rotation.x+=(c-h.rotation.x)*l}function _s(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}function Zw(){const i=document.createElement("canvas");i.width=1024,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#355f93"),e.addColorStop(.3,"#4a7db5"),e.addColorStop(.4,"#c7d9ea"),e.addColorStop(.5,"#f6f9fc"),e.addColorStop(.6,"#c7d9ea"),e.addColorStop(.7,"#4a7db5"),e.addColorStop(1,"#355f93"),t.fillStyle=e,t.fillRect(0,0,1024,256),t.strokeStyle="rgba(110,140,170,0.55)",t.lineWidth=2;for(let s=104;s<=152;s+=4)t.beginPath(),t.moveTo(470,s),t.lineTo(985,s),t.stroke();t.strokeStyle="rgba(20,40,70,0.75)",t.lineWidth=3;for(const s of[96,160])t.beginPath(),t.moveTo(1010,128+(s-128)*.15),t.quadraticCurveTo(880,s,700,s+(s<128?6:-6)),t.stroke();for(let s=0;s<2600;s++){const o=Math.random()*1024,r=Math.random()*256;t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.06)":"rgba(0,20,60,0.07)",t.fillRect(o,r,2+Math.random()*6,1+Math.random()*3)}for(let s=0;s<40;s++){t.fillStyle="rgba(230,235,240,0.7)";const o=760+Math.random()*240,r=Math.random()*256;t.beginPath(),t.arc(o,r,1.5+Math.random()*2,0,7),t.fill()}const n=new be(i);return n.colorSpace=se,n.anisotropy=8,n}function Pl(i,t,e=null){const n=new Gr;n.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r++){const a=i[r];a.length===4?n.quadraticCurveTo(a[0],a[1],a[2],a[3]):n.lineTo(a[0],a[1])}n.closePath();const s=new Rc(n,{depth:.01,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:5,curveSegments:20});if(s.translate(0,0,-.006),e){const r=s.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,r.getZ(a)*e(r.getX(a),r.getY(a)));s.computeVertexNormals()}const o=new I(s,t);return o.castShadow=!0,o}function Kw(){const i=new ft,t=new Ht({map:Zw(),roughness:.45,clearcoat:.7,clearcoatRoughness:.25,emissive:"#5d86b8",emissiveIntensity:.3,envMapIntensity:1.4}),e=new Ht({color:"#7aa3cf",roughness:.45,clearcoat:.7,clearcoatRoughness:.25,emissive:"#5d86b8",emissiveIntensity:.3,envMapIntensity:1.2}),n=[],s=56;for(let g=0;g<=s;g++){const v=g/s,m=-.5+v,f=.02+.11*_s(.02,.5,v)*(1-.45*_s(.7,.98,v)),x=.03+.14*_s(.02,.45,v)*(1-.3*_s(.55,.98,v));let _=.02+.105*_s(.03,.55,v)*(1-.25*_s(.8,1,v)),y=f,b=x;if(v>.95){const M=Math.sqrt(Math.max(0,1-Math.pow((v-.95)/.05,2)));y*=.3+.7*M,b*=.3+.7*M,_*=.3+.7*M}{const M=1-_s(0,.12,v);_=Math.max(_,.02+.055*M),y*=1-.45*M,b*=1-.55*M}n.push({x:m,h:y,hb:b,w:_,y:0})}n[s].h=.008,n[s].hb=.012,n[s].w=.02;const o=new I(F0(n,48),t);o.castShadow=!0,o.name="body",o.userData.base=o.geometry.attributes.position.array.slice(),i.add(o);const r=g=>n[Math.round(g*s)],a=new ft;a.position.x=-.5,a.name="tail";const c=Pl([[.07,0],[-.02,.1,-.12,.185],[-.16,.215,-.165,.18],[-.12,.13,-.115,.08],[-.125,.03,-.085,0],[-.125,-.03,-.115,-.08],[-.12,-.13,-.165,-.18],[-.16,-.215,-.12,-.185],[-.02,-.1,.07,0]],e,(g,v)=>1-.7*Math.min(1,Math.abs(v)/.2)-.3*Math.min(1,Math.max(0,-g-.02)/.12));c.rotation.x=-Math.PI/2,a.add(c),i.add(a);for(const g of[-1,1]){const v=r(.62),m=new ft;m.position.set(.12,-v.hb*.38,g*(v.w*.92-.028));const f=-g,x=[[0,0],[.02,f*.1,0,f*.2],[.02,f*.26,0,f*.32],[.01,f*.37,-.03,f*.4],[-.09,f*.34,-.07,f*.1],[-.08,0]],_=Pl(x,e);_.rotation.x=-Math.PI/2,m.add(_),m.rotation.x=g*.12,m.rotation.y=-g*.28,m.name=g<0?"flL":"flR",i.add(m)}const l=r(.3),h=new Ht({color:"#4f79a8",roughness:.45,clearcoat:.7,clearcoatRoughness:.25,emissive:"#5d86b8",emissiveIntensity:.25}),u=Pl([[-.06,-.02],[-.045,0,-.01,.022],[.018,.03,.03,.02],[.045,0,.055,-.02]],h,(g,v)=>1-.6*Math.min(1,Math.max(0,v)/.03));u.position.set(l.x,l.h-.004,0),i.add(u);const d=r(.8);for(const g of[-1,1]){const v=new I(new qt(.009,12,8),new mt({color:"#0a0a0a",roughness:.3}));v.position.set(d.x,-d.hb*.45,g*d.w*.97),i.add(v)}const p=r(.85);for(const g of[-1,1]){const v=new I(new qt(.006,8,6),new mt({color:"#1a2a40"}));v.position.set(p.x,p.h*.98,g*.012),i.add(v)}return i.scale.setScalar(44),i.userData={radius:60,height:31,speed:.022,phase:1.2},i.name="whale",i}const Ff=new E;function Jw(i,t){const e=i.userData,n=()=>{jh(i.getObjectByName("body"),t*.9,"y",.03,4);const c=h=>Math.sin(h*4-t*.9)*.03*Math.max(0,.3-h)/.8,l=i.getObjectByName("tail");l.position.y=c(-.5),l.rotation.z=Math.atan2(c(-.5)-c(-.47),-.03)+Math.PI,i.getObjectByName("flL").rotation.x=-.12+Math.sin(t*.6)*.08,i.getObjectByName("flR").rotation.x=.12-Math.sin(t*.6)*.08};if(e.frozen){i.position.set(0,e.height,0),i.rotation.set(0,0,0),n();return}const s=t*e.speed+e.phase,o=Math.cos(s)*e.radius,r=Math.sin(s)*e.radius,a=e.height+Math.sin(t*.18)*4;i.position.set(o,a,r),Ff.set(o-Math.sin(s),a+Math.cos(t*.18)*.7,r+Math.cos(s)),i.lookAt(Ff),i.rotateY(-Math.PI/2),i.rotateX(.25),n()}const ns={x:-4,y:23,z:-20,swing:14,period:140};function Ll(i){if(i<.22)return Math.sqrt(1-Math.pow((.22-i)/.22,2));if(i>.985)return .24*Math.sqrt(Math.max(0,1-Math.pow((i-.985)/.015,2)));const t=(i-.22)/.765;return 1-.76*Math.pow(t,1.8)}function kf(i=!1){const n=document.createElement("canvas");n.width=2048,n.height=560;const s=n.getContext("2d"),o=s.createLinearGradient(0,0,0,560);if(i)o.addColorStop(0,"#141238"),o.addColorStop(1,"#07081c"),s.fillStyle=o,s.fillRect(0,0,2048,560),s.shadowColor="#ff3fbf",s.shadowBlur=28,s.strokeStyle="#ff5fcf",s.lineWidth=14,s.strokeRect(16,16,2016,528),s.shadowBlur=0;else{o.addColorStop(0,"#2a78d6"),o.addColorStop(.55,"#0f4fae"),o.addColorStop(1,"#0a3a86"),s.fillStyle=o,s.fillRect(0,0,2048,560);const c=s.createLinearGradient(0,0,0,560*.48);c.addColorStop(0,"rgba(255,255,255,0.22)"),c.addColorStop(1,"rgba(255,255,255,0.02)"),s.fillStyle=c,s.fillRect(0,0,2048,560*.48),s.strokeStyle="#ffffff",s.lineWidth=18,s.strokeRect(9,9,2030,542)}s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i?(s.shadowColor="rgba(40,224,255,0.9)",s.shadowBlur=22,s.shadowOffsetY=0):(s.shadowColor="rgba(0,30,90,0.55)",s.shadowBlur=14,s.shadowOffsetY=6);const r=(c,l,h,u)=>{let d=l;do s.font=`${u} ${d}px "Segoe UI", Arial, sans-serif`,d-=4;while(s.measureText(c).width>h&&d>20)};r("LOOKING FOR AN INTERNSHIP",190,1888,800),s.fillText("LOOKING FOR AN INTERNSHIP",2048/2,560*.4),r("CYBER SECURITY  |  SOC  |  FEB - JUL 2027",96,1788,600),i&&(s.fillStyle="#9ff0ff",s.shadowBlur=12),s.fillText("CYBER SECURITY  |  SOC  |  FEB - JUL 2027",2048/2,560*.76);const a=new be(n);return a.colorSpace=se,a.anisotropy=8,a}function Qw(){const i=Qe(),t=new ft;t.name="zeppelin";const e=new ft;t.add(e);const n=26,s=4.2,o=[];for(let C=0;C<=40;C++){const A=C/40,S=Ll(A);o.push(new st(Math.max(S*s,.001),A*n-n/2))}const r=new Ht({color:"#f6f9ff",roughness:.32,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:.15,emissive:"#e8f0fb",emissiveIntensity:.55}),a=new I(new us(o,64),r);a.rotation.z=Math.PI/2,a.castShadow=!0,e.add(a);const c=new mt({color:"#7fd0ff",emissive:"#3aa8ff",emissiveIntensity:1.4});for(const[C,A]of[[n/2-6.5,.99],[-2,.93]]){const S=(n/2-C)/n,w=Ll(S)*s*A+.02,P=new I(new Le(w,.09,10,64),c);P.rotation.y=Math.PI/2,P.position.x=C,e.add(P)}for(let C=0;C<4;C++){const A=new I(new ve(4.6,3.4,.32,3,.14),i.aeroBlue),S=C/4*Math.PI*2;A.position.set(-n/2+2.6,Math.cos(S)*2.4,Math.sin(S)*2.4),A.rotation.x=S,A.castShadow=!0,e.add(A)}const l=new I(new ve(5.5,1.3,1.7,4,.5),i.white);l.position.set(2.5,-s-.35,0),e.add(l);const h=new I(new ve(4.4,.45,1.76,2,.15),new mt({color:"#bfe8ff",emissive:"#5fc0ff",emissiveIntensity:.9,roughness:.1}));h.position.copy(l.position).y+=.12,e.add(h);const u=[],d=new Ht({color:"#ffffff",roughness:.2,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.3,emissive:"#e8f0fb",emissiveIntensity:.3}),p=(()=>{const C=new Gr;C.moveTo(-.09,0),C.quadraticCurveTo(-.2,.55,-.08,1.05),C.quadraticCurveTo(0,1.15,.08,1.05),C.quadraticCurveTo(.16,.5,.09,0);const A=new Rc(C,{depth:.04,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2});return A.translate(0,.18,-.02),A.rotateY(Math.PI/2),A})();for(const C of[-1,1]){const A=new E(-1.2,-s*.74,C*s*.98),S=new E(0,A.y,A.z).normalize(),w=Ll((n/2-A.x)/n)*s,P=new E(A.x,S.y*(w-.2),S.z*(w-.2)),F=A.clone().sub(P),k=new I(new zt(.11,.15,F.length(),12),i.chrome);k.position.copy(P).addScaledVector(F,.5),k.quaternion.setFromUnitVectors(new E(0,1,0),F.clone().normalize()),e.add(k);const W=new I(new Au(.48,1.5,8,24),d);W.rotation.z=Math.PI/2,W.position.copy(A),W.castShadow=!0,e.add(W);const $=new I(new Le(.5,.05,8,32),c);$.rotation.y=Math.PI/2,$.position.copy(A),$.position.x+=.35,e.add($);const D=new ft;D.position.set(A.x-1.3,A.y,A.z);const O=new I(new Rn(.2,.42,20),i.chrome);O.rotation.z=Math.PI/2,O.position.x=-.1,D.add(O);for(let N=0;N<3;N++){const B=new ft;B.rotation.x=N/3*Math.PI*2;const V=new I(p,i.aeroBlue);V.rotation.y=.35,B.add(V),D.add(B)}e.add(D),u.push(D)}const g=20,v=5.5,m=new ft;m.position.set(0,-s-3.6-v/2,0);const f=kf(),x=kf(!0),_=new mt({map:f,emissiveMap:f,emissive:"#ffffff",emissiveIntensity:0,roughness:.85,envMapIntensity:.3,side:yi}),y=new I(new Re(g,v),_);y.position.z=.03;const b=new I(new Re(g,v),_);b.rotation.y=Math.PI,b.position.z=-.03,m.add(y,b);const M=new I(new zt(.12,.12,g+.6,12),i.chrome);M.rotation.z=Math.PI/2,M.position.y=v/2+.05,m.add(M);for(const C of[-1,1]){const A=new I(new zt(.04,.04,3.9,6),i.chrome);A.position.set(C*(g/2-1.5),v/2+2,0),m.add(A)}return e.add(m),t.userData={ship:e,banner:m,props:u,faceMat:_,skin:r,podMat:d,tex:f,texNight:x,heading:0,highlight:0},t.position.set(ns.x,ns.y,ns.z),t}const bs={r:25,y:58,period:170,rise:9,blend:26},Of=new E,zf=new E;function t2(i,t){const e=i/ns.period*Math.PI*2;return t.set(ns.x+Math.sin(e)*ns.swing,ns.y+Math.sin(i*.35)*.6,ns.z)}function e2(i,t){const e=(i-bs.rise)/bs.period*Math.PI*2;return t.set(Math.sin(e)*bs.r,bs.y+Math.sin(i*.3)*.8,-Math.cos(e)*bs.r)}function n2(i){return i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)}function Bf(i,t,e){const n=Math.atan2(Math.sin(t-i),Math.cos(t-i));return i+n*e}const i2=new E;function s2(i,t,e){const n=i.userData,s=n2((t-bs.rise)/bs.blend);t2(t,Of),e2(t,zf);const o=i2.copy(i.position);i.position.lerpVectors(Of,zf,s);const r=i.position.x-o.x,a=i.position.z-o.z;if(r*r+a*a>1e-8){const p=Math.atan2(-a,r);n.heading=Bf(n.heading,p,Math.min(1,e*.6))}n.ship.rotation.y=n.heading;const c=0,l=Math.atan2(-i.position.x,-i.position.z),h=Bf(c,l,s);n.banner.rotation.y=h-n.heading,n.banner.rotation.x=Math.sin(t*.8)*.04;for(const p of n.props)p.rotation.x+=e*6;n.highlight=Math.max(0,n.highlight-e*.5);const u=ae.k,d=u>.5?n.texNight:n.tex;n.faceMat.map!==d&&(n.faceMat.map=d,n.faceMat.emissiveMap=d,n.faceMat.needsUpdate=!0),n.faceMat.emissiveIntensity=(u>.5?.45:0)+n.highlight*(u>.5?.12+.06*Math.sin(t*6):.05),n.skin.emissiveIntensity=.55-u*.43,n.podMat.emissiveIntensity=.3-u*.22}function o2(i,t=new E){return t.set(i.position.x,i.position.y-4.2-3.6-2.75+1.5,i.position.z)}const Ar=8,Da=3,lo={x0:-24,x1:20,z:-28,y:80,sag:2};function r2(i,t){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#bff0ff"),s.addColorStop(.5,"#4fb6f0"),s.addColorStop(1,"#1a6fd0"),n.fillStyle=s,n.fillRect(0,0,256,256);const o=n.createLinearGradient(0,0,0,120);o.addColorStop(0,"rgba(255,255,255,0.65)"),o.addColorStop(1,"rgba(255,255,255,0.05)"),n.fillStyle=o,n.fillRect(0,0,256,120),n.strokeStyle="rgba(255,255,255,0.9)",n.lineWidth=8,n.strokeRect(10,10,236,236),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,30,90,0.6)",n.shadowBlur=6,n.font='bold 44px "Segoe UI", Arial, sans-serif',n.fillText(`BLOCK ${i+1}`,128,92),n.font="26px Consolas, monospace",n.fillText(t.slice(0,8),128,150),n.fillText(t.slice(8,16),128,184);const r=new be(e);return r.colorSpace=se,r.anisotropy=4,r}function a2(){const i=Qe(),t=new ft;t.name="blockchain";const e=ue(77),n=[],s=r=>{const a=r/(Ar-1);return new E(lo.x0+(lo.x1-lo.x0)*a,lo.y-Math.sin(a*Math.PI)*lo.sag,lo.z+Math.sin(a*Math.PI)*6)};for(let r=0;r<Ar;r++){let a="0x";for(let d=0;d<14;d++)a+="0123456789abcdef"[Math.floor(e()*16)];const c=r2(r,a),l=new Ht({map:c,emissiveMap:c,emissive:"#ffffff",emissiveIntensity:.3,roughness:.15,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.4}),h=new I(new ve(Da,Da,Da,4,.35),l),u=s(r);h.position.copy(u),h.rotation.set(e()*.3,e()*Math.PI,e()*.2),t.add(h),n.push({mesh:h,mat:l,base:u.clone(),spin:(e()-.5)*.12,bob:e()*6})}const o=[];for(let r=0;r<Ar-1;r++){const a=n[r].base,c=n[r+1].base,l=a.clone().lerp(c,.5),h=c.clone().sub(a),u=h.length()-Da,d=new ft;for(const[p,g]of[[-u*.22,0],[u*.22,Math.PI/2]]){const v=new I(new Le(u*.3,.18,10,32),i.chrome);v.scale.set(1,.55,1),v.position.x=p,v.rotation.x=g,d.add(v)}d.position.copy(l),d.rotation.y=-Math.atan2(h.z,h.x),d.rotation.z=Math.atan2(h.y,Math.hypot(h.x,h.z)),t.add(d),o.push({link:d,i:r})}return t.userData={blocks:n,links:o},t}function c2(i,t){const{blocks:e,links:n}=i.userData,s=7,o=t%s/s*(Ar+2)-1;e.forEach((r,a)=>{const c=Math.sin(t*.5+r.bob)*.4;r.mesh.position.set(r.base.x,r.base.y+c,r.base.z),r.mesh.rotation.y+=r.spin*.016;const l=Math.max(0,1-Math.abs(o-a)),h=a===Ar-1?Math.max(0,1-Math.abs(o-a)*.5):0;r.mat.emissiveIntensity=.3+ae.k*.55+l*.9+h*.6});for(const r of n){const a=e[r.i].mesh.position,c=e[r.i+1].mesh.position;r.link.position.set((a.x+c.x)/2,(a.y+c.y)/2,(a.z+c.z)/2)}}const Hf=330;function Wr(i){const t=document.createElement("canvas");return t.width=t.height=i,[t,t.getContext("2d")]}function Xr(i){const t=new be(i);return t.colorSpace=se,t}function l2(){const[i,t]=Wr(512),e=t.createRadialGradient(256,256,0,256,256,256);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.24,"rgba(255,252,236,1)"),e.addColorStop(.3,"rgba(255,236,170,1)"),e.addColorStop(.335,"rgba(255,214,120,0.55)"),e.addColorStop(.5,"rgba(255,200,110,0.2)"),e.addColorStop(.72,"rgba(255,190,110,0.06)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,512,512),Xr(i)}function h2(){const[i,t]=Wr(1024),e=ue(31);t.translate(512,512),t.globalCompositeOperation="lighter";for(let n=0;n<28;n++){const s=n/28*Math.PI*2+(e()-.5)*.08,o=(n%2?300:470)*(.8+e()*.3),r=(n%2?.035:.055)*(.8+e()*.4),a=t.createLinearGradient(0,0,Math.cos(s)*o,Math.sin(s)*o);a.addColorStop(0,"rgba(255,244,210,0.55)"),a.addColorStop(.5,"rgba(255,230,170,0.16)"),a.addColorStop(1,"rgba(255,220,160,0)"),t.fillStyle=a,t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(s-r)*o*.3,Math.sin(s-r)*o*.3),t.lineTo(Math.cos(s)*o,Math.sin(s)*o),t.lineTo(Math.cos(s+r)*o*.3,Math.sin(s+r)*o*.3),t.closePath(),t.fill()}return Xr(i)}function u2(){const[i,t]=Wr(1024);["rgba(255,80,80,","rgba(255,180,60,","rgba(255,240,90,","rgba(90,230,120,","rgba(70,170,255,","rgba(150,90,255,"].forEach((s,o)=>{t.strokeStyle=s+"0.16)",t.lineWidth=7,t.beginPath(),t.arc(512,512,420+o*7,0,Math.PI*2),t.stroke()});const n=t.createRadialGradient(512,512,300,512,512,512);return n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.75,"rgba(255,255,255,0.05)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,1024,1024),Xr(i)}function d2(){const[e,n]=Wr(1024),s=ue(77);n.save(),n.beginPath(),n.arc(1024/2,1024/2,470,0,Math.PI*2),n.clip();const o=n.createRadialGradient(1024/2-40,1024/2-50,20,1024/2,1024/2,470);o.addColorStop(0,"#fbfcff"),o.addColorStop(.7,"#e3e8f8"),o.addColorStop(1,"#b8c2e2"),n.fillStyle=o,n.fillRect(0,0,1024,1024);const r=[[.36,.34,.2],[.55,.3,.15],[.62,.46,.12],[.42,.52,.13],[.3,.55,.09],[.7,.62,.08],[.5,.66,.07]];for(const[h,u,d]of r)for(let p=0;p<5;p++){const g=(h+(s()-.5)*.06)*1024,v=(u+(s()-.5)*.06)*1024,m=d*1024*(.6+s()*.5),f=n.createRadialGradient(g,v,0,g,v,m);f.addColorStop(0,"rgba(120,132,170,0.32)"),f.addColorStop(.7,"rgba(130,142,180,0.16)"),f.addColorStop(1,"rgba(140,150,190,0)"),n.fillStyle=f,n.beginPath(),n.arc(g,v,m,0,Math.PI*2),n.fill()}for(let h=0;h<70;h++){const u=s()*Math.PI*2,d=Math.sqrt(s())*470*.92,p=1024/2+Math.cos(u)*d,g=1024/2+Math.sin(u)*d,v=6+Math.pow(s(),3)*46;n.fillStyle="rgba(110,120,160,0.22)",n.beginPath(),n.arc(p+v*.12,g+v*.12,v,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255,255,255,0.45)",n.lineWidth=Math.max(1.5,v*.16),n.beginPath(),n.arc(p,g,v,Math.PI*.75,Math.PI*1.75),n.stroke()}const a=1024*.47,c=1024*.8;for(let h=0;h<22;h++){const u=s()*Math.PI*2,d=80+s()*260,p=n.createLinearGradient(a,c,a+Math.cos(u)*d,c+Math.sin(u)*d);p.addColorStop(0,"rgba(255,255,255,0.35)"),p.addColorStop(1,"rgba(255,255,255,0)"),n.strokeStyle=p,n.lineWidth=3+s()*4,n.beginPath(),n.moveTo(a,c),n.lineTo(a+Math.cos(u)*d,c+Math.sin(u)*d),n.stroke()}n.fillStyle="#ffffff",n.beginPath(),n.arc(a,c,13,0,Math.PI*2),n.fill();const l=n.createRadialGradient(1024/2-470*.35,1024/2-470*.3,470*.3,1024/2,1024/2,470*1.05);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(.8,"rgba(20,30,70,0.12)"),l.addColorStop(1,"rgba(20,30,70,0.4)"),n.fillStyle=l,n.fillRect(0,0,1024,1024),n.restore(),Xr(e)}function Gf(i,t){const[e,n]=Wr(512),s=n.createRadialGradient(256,256,0,256,256,256);return s.addColorStop(0,i),s.addColorStop(.25,i.replace(/[\d.]+\)$/,"0.35)")),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,512,512),Xr(e)}function ho(i,t,e={}){const n=new Hr({map:i,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,...e}),s=new Tc(n);return s.scale.setScalar(t),s}function f2(){const i=new ft;i.name="sun";const t=ho(h2(),190,{opacity:.55,blending:ii}),e=ho(u2(),150,{opacity:.85}),n=ho(Gf("rgba(255,236,190,0.75)","rgba(255,220,170,0)"),120,{blending:ii}),s=ho(l2(),58);i.add(e,t,n,s);const o=new ft;o.name="moon";const r=ho(Gf("rgba(190,205,255,0.7)","rgba(120,140,255,0)"),170,{blending:ii}),a=ho(d2(),46);o.add(r,a);for(const l of[...i.children,...o.children])l.renderOrder=-1;const c=new ft;return c.name="celestial",c.add(i,o),c.userData={sun:i,moon:o,rays:t,halo:e,corona:n,core:s,mGlow:r,mFace:a},c}const p2=new gt("#ff9a5a"),m2=new gt("#ffffff"),Il=new gt;function g2(i,t,e,n,s){const o=i.userData;o.sun.position.copy(t).multiplyScalar(Hf),o.moon.position.copy(e).multiplyScalar(Hf);const r=In.smoothstep(t.y,-.06,.08);Il.copy(m2).lerp(p2,Math.min(1,s*1.2)),o.core.material.color.copy(Il),o.corona.material.color.copy(Il),o.core.material.opacity=r,o.corona.material.opacity=r,o.rays.material.opacity=.55*r*(1-s*.7),o.halo.material.opacity=.85*r*(1-s),o.core.scale.setScalar(58*(1+s*.25)),o.corona.scale.setScalar(120*(1+s*.35)),o.sun.visible=r>.001;const a=In.smoothstep(e.y,-.04,.1)*In.smoothstep(n,.35,.8);o.mFace.material.opacity=a,o.mGlow.material.opacity=a,o.moon.visible=a>.001}function v2(i,t){i.userData.rays.material.rotation=t*.012,i.userData.halo.material.rotation=-t*.004}function Lc(i,t){try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}}function Ic(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}let hi=null,Vf=0;function Or(i,t){hi||(hi=document.createElement("div"),hi.className="balloon hidden",document.body.appendChild(hi)),hi.innerHTML="<b></b><span></span>",hi.querySelector("b").textContent=i,hi.querySelector("span").textContent=t,hi.offsetWidth,hi.classList.remove("hidden"),te.notify(),clearTimeout(Vf),Vf=setTimeout(()=>hi.classList.add("hidden"),4200)}const Jh=new Set;function x2(i){return Jh.add(i),()=>Jh.delete(i)}function Fu(){for(const i of Jh)i()}const ki=["The needle and its 0x","A penguin on the twins","A clownfish over the dome","The billboard","A bubble in the ring","The padlock vault","The Nightwatch SOC radar","The firewall bridge","The hex tower","A USB stick in a roof"];let gr=new Set(Lc("0xsurgeon:secrets",[]));function Dc(){return gr}function _2(i,t=!1){return gr.has(i)?!1:(gr.add(i),Ic("0xsurgeon:secrets",[...gr]),t||Or("Secret found",`${ki[i]} (${gr.size}/${ki.length})`),Fu(),!0)}const y2=["The alchemist's circle (Fullmetal Alchemist)","A promise about the moon (Cyberpunk: Edgerunners)"],M2=["Something is drawn in chalk in the grass.","Wait for the night, up high, on a bench."];let Qa=new Set(Lc("0xsurgeon:eggs",[]));function B0(){return Qa}function H0(i){return Qa.has(i)?!1:(Qa.add(i),Ic("0xsurgeon:eggs",[...Qa]),Fu(),!0)}const w2={"challenges.txt":["three flags are hidden on this machine. submit them with: submit flag{...}","","1. something on this desk is hidden. it is also encoded.","2. auth.log: someone hammered ssh and then got in. which account did they get? flag{<account>}","3. wallet.log: one withdrawal went to an address that only looks like the usual one.","   flag{<tx id of that withdrawal>}","","tools: ls -a, cat, grep, awk '{print $N}', sort, uniq -c, wc -l, head, base64 -d, and pipes ( | )"].join(`
`),"auth.log":(()=>{const i=[],t=(n,s)=>`Nov 21 03:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")} desk sshd[${4100+n*7+s}]:`;return i.push(`${t(10,2)} Accepted publickey for surgeon from 192.168.1.20 port 51022 ssh2`),["admin","root","test","oracle","ubuntu","admin","root","guest","pi","admin","root","deploy"].forEach((n,s)=>i.push(`${t(14,s*4)} Failed password for invalid user ${n} from 203.0.113.66 port ${40100+s} ssh2`)),i.push(`${t(15,1)} Failed password for svc_backup from 203.0.113.66 port 40212 ssh2`),i.push(`${t(15,9)} Failed password for svc_backup from 203.0.113.66 port 40213 ssh2`),i.push(`${t(15,30)} Accepted password for svc_backup from 203.0.113.66 port 40214 ssh2`),i.push(`${t(16,2)} Accepted publickey for surgeon from 192.168.1.20 port 51090 ssh2`),i.push(`${t(17,44)} Failed password for invalid user admin from 198.51.100.9 port 33001 ssh2`),i.join(`
`)})(),"wallet.log":(()=>{const i="0x7a3f9c2e1b44d0a8e6f5c3b2a1d0e9f8c7b691ce",t="0x7a3f9c5d2e8b1f04a7c6e3d9b0f2a5c8e14d91ce";return[["tx-5518","u1042","withdraw","0.40 ETH",i],["tx-5519","u2210","deposit","1.20 ETH","0x51be00c2d7a4e9f13b6c8d0e2f4a6b8c0d2e4f61"],["tx-5522","u1042","withdraw","0.25 ETH",i],["tx-5524","u1042","receive","0.00 ETH",t],["tx-5527","u3307","withdraw","2.00 ETH","0x9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d"],["tx-5529","u1042","withdraw","0.30 ETH",i],["tx-5531","u1042","withdraw","3.10 ETH",t],["tx-5533","u2210","withdraw","0.75 ETH","0x51be00c2d7a4e9f13b6c8d0e2f4a6b8c0d2e4f61"]].map(n=>n.join("  ")).join(`
`)})()},Wf={".secret":"ZmxhZ3t3ZWxjb21lX3RvX3RoZV9kZXNrfQ=="},Dl=["flag{welcome_to_the_desk}","flag{svc_backup}","flag{tx-5531}"],Xf=["The hidden note","The brute force that worked","The poisoned address"];let mo=new Set(Lc("0xsurgeon:flags",[]));function S2(){return mo}function b2(i){const t=Dl.indexOf(String(i).trim());if(t<0)return{ok:!1};const e=!mo.has(t);return e&&(mo.add(t),Ic("0xsurgeon:flags",[...mo]),Or("Flag captured",`${Xf[t]} (${mo.size}/${Dl.length})`),Fu()),{ok:!0,fresh:e,name:Xf[t],count:mo.size,total:Dl.length}}const qf=[{from:"IT Service Desk",addr:"helpdesk@nightwatch-support.co",subject:"Your password expires in 2 hours",body:`Your Nightwatch password will expire today. To keep your current password, sign in below before 17:00.

[ Keep my password ]`,phish:!0,tell:'The company is nightwatch.com, the sender is nightwatch-support.co. Real expiry notices never ask you to sign in from the mail, and "keep your current password" is the hook.'},{from:"Harbor Health HR",addr:"hr@harborhealth.org",subject:"Holiday request approved",body:`Hi, your holiday request for 23 to 27 December is approved. You can see it in the HR portal as usual.

Harbor Health HR`,phish:!1,tell:"No link, no attachment, no pressure, nothing to do. It tells you something you expected and points to a place you already use."},{from:"Dana Cole",addr:"dana.cole.ceo@outlook-mail.net",subject:"Quick favour",body:"Are you at your desk? I need five gift cards for a client today, I will pay you back. I am in meetings so do not call, just send me the codes.",phish:!0,tell:'CEO fraud: a boss on a private address, urgency, secrecy ("do not call") and something that cannot be taken back. Always confirm on a known number.'},{from:"Exchange Security",addr:"security@exchange-verify.app",subject:"New login from Lagos, NG",body:`We noticed a new login to your account. If this was not you, secure your account within 30 minutes or withdrawals will be paused.

[ Secure my account ]`,phish:!0,tell:"Fear and a clock. The domain is not your exchange. Open the exchange the way you always do and check the sessions there."},{from:"Forgebase",addr:"noreply@forgebase.dev",subject:"A new SSH key was added",body:`A new SSH key "laptop-2026" was added to your account.
If this was you, there is nothing to do. If not, review the keys under Settings and remove it.`,phish:!1,tell:"It reports an action, asks for nothing and tells you to go to settings yourself instead of clicking. If you did not add a key, that is your incident."},{from:"Parcel Service",addr:"track@parcel-redelivery.info",subject:"We could not deliver your parcel",body:`Your parcel is on hold. Pay the 1.99 EUR redelivery fee to choose a new date.

[ Pay and reschedule ]`,phish:!0,tell:"A tiny payment is the bait: the form collects your full card details. Carriers do not ask for fees by mail link."},{from:"Priya Shah",addr:"priya.shah@meridianresponse.com",subject:"Invitation: incident review, Thursday 10:00",body:`Hi, as discussed in standup: review of Tuesday's alert storm, Thursday 10:00, room 3.
Attachment: invite.ics`,phish:!1,tell:"Expected, from the company domain, from someone you work with, about something already discussed. A calendar file is normal here."},{from:"DocShare",addr:"share@docshare-files.net",subject:'Dana shared "Q4 bonuses.xlsx" with you',body:`Dana Cole shared a file with you.

Q4 bonuses.xlsx

[ Sign in to view ]`,phish:!0,tell:"The file name is chosen to make you curious, the sharing service is not one your company uses, and it wants your login before you see anything."}];function G0(){return Lc("0xsurgeon:inbox-best",0)}function E2(i){i>G0()&&Ic("0xsurgeon:inbox-best",i)}const yn={x:-12,z:17,r:2.3},ss={x:yn.x-3.4,z:yn.z+.6};function T2(){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d"),n=ue(5);e.translate(1024/2,1024/2),e.lineCap="round",e.lineJoin="round";const s=(c,l=7)=>{for(const[h,u,d]of[[0,0,.9],[1.5,-1,.35]])e.save(),e.translate(h,u),e.strokeStyle=`rgba(255,255,255,${d})`,e.lineWidth=l,e.beginPath(),c(),e.stroke(),e.restore()},o=c=>()=>e.arc(0,0,c,0,Math.PI*2);s(o(486),8),s(o(452),6),s(o(300),7),s(o(78),6),s(()=>{for(let c=0;c<=3;c++){const l=-Math.PI/2+c/3*Math.PI*2;c?e.lineTo(Math.cos(l)*300,Math.sin(l)*300):e.moveTo(Math.cos(l)*300,Math.sin(l)*300)}}),s(o(150),5);{const l=Math.PI*2*460;e.font='700 27px "Segoe UI", Arial, sans-serif';const h="EQUIVALENT EXCHANGE  ·  TO OBTAIN, SOMETHING OF EQUAL VALUE MUST BE LOST  ·  ",u=h.repeat(Math.max(1,Math.floor(l/e.measureText(h).width))),d=l/e.measureText(u).width;let p=-Math.PI/2;e.fillStyle="rgba(255,255,255,0.88)";for(const g of u){const v=e.measureText(g).width*d;e.save(),e.rotate(p+v/(2*460)+Math.PI/2),e.translate(0,-450),e.fillText(g,-e.measureText(g).width/2,0),e.restore(),p+=v/460}}const r=[()=>{e.arc(0,0,14,0,Math.PI*2),e.moveTo(4,0),e.arc(0,0,4,0,Math.PI*2)},()=>{e.arc(0,0,22,Math.PI*.3,Math.PI*1.7),e.arc(8,0,18,Math.PI*1.6,Math.PI*.4,!0)},()=>{e.moveTo(0,-22),e.lineTo(19,12),e.lineTo(-19,12),e.closePath()},()=>{e.moveTo(0,22),e.lineTo(19,-12),e.lineTo(-19,-12),e.closePath()},()=>{e.moveTo(0,-24),e.lineTo(0,24),e.moveTo(-18,0),e.lineTo(18,0)},()=>{for(let c=0;c<40;c++){const l=c/39*Math.PI*3.2,h=3+l*6;c?e.lineTo(Math.cos(l)*h,Math.sin(l)*h):e.moveTo(h,0)}}];for(let c=0;c<6;c++){const l=-Math.PI/2+c/6*Math.PI*2;e.save(),e.translate(Math.cos(l)*376,Math.sin(l)*376),s(o(46),6),s(r[c],5),e.restore()}s(()=>{for(let c=0;c<=3;c++){const l=-Math.PI/2+c/3*Math.PI*2;c?e.lineTo(Math.cos(l)*60,Math.sin(l)*60):e.moveTo(Math.cos(l)*60,Math.sin(l)*60)}},5);for(let c=0;c<900;c++){e.fillStyle=`rgba(255,255,255,${n()*.12})`;const l=n()*Math.PI*2,h=Math.sqrt(n())*490;e.fillRect(Math.cos(l)*h,Math.sin(l)*h,2,2)}const a=new be(t);return a.colorSpace=se,a.anisotropy=8,a}function $f(i,t,e){const n=new Re(i,i,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let o=0;o<s.count;o++)s.setY(o,He(yn.x+s.getX(o),yn.z+s.getZ(o))+e);return n.computeVertexNormals(),n}function A2(i){const t=new ft;t.name="alchemy";const e=T2(),n=yn.r*2,s=new I($f(n,32,.05),new Xe({map:e,transparent:!0,depthWrite:!1,color:"#eef4ff"}));s.position.set(yn.x,0,yn.z),s.renderOrder=1;const o=new Xe({map:e,transparent:!0,depthWrite:!1,blending:ii,color:"#4fc8ff",opacity:0}),r=new I($f(n,32,.07),o);r.position.copy(s.position),r.renderOrder=2,t.add(s,r);const a=140,c=new xe;c.setAttribute("position",new Bt(new Float32Array(a*2*3),3));const l=new Fy(c,new m0({color:"#a8ecff",transparent:!0,blending:ii,depthWrite:!1}));l.frustumCulled=!1,l.visible=!1,t.add(l);const h=new mt({color:"#cbc4b6",roughness:.92,flatShading:!0}),u=new ft,d=new I(new zt(.32,.62,3.3,6,3),h);d.position.y=1.65,d.castShadow=!0;const p=d.geometry.attributes.position,g=ue(9);for(let f=0;f<p.count;f++)p.setX(f,p.getX(f)*(.9+g()*.2)),p.setZ(f,p.getZ(f)*(.9+g()*.2));d.geometry.computeVertexNormals(),u.add(d);for(const[f,x,_,y]of[[.7,.2,1.4,.3],[-.5,.6,1,-.4],[.1,-.7,1.7,.15]]){const b=new I(new zt(.08,.3,_,5),h);b.position.set(f,_/2-.1,x),b.rotation.z=y,b.castShadow=!0,u.add(b)}const v=He(ss.x,ss.z)-.15;u.position.set(ss.x,v-3.6,ss.z),t.add(u),t.add(R2());const m=B0().has(0);return m&&(u.position.y=v),t.userData={glowMat:o,sparks:l,pillar:u,groundY:v,state:m?"done":"idle",t:0},i.add(t),t}function C2(){const e=document.createElement("canvas");e.width=900,e.height=640;const n=e.getContext("2d");n.fillStyle="#2b3a33",n.fillRect(0,0,900,640);const s=ue(11);for(let r=0;r<2600;r++)n.fillStyle=`rgba(255,255,255,${s()*.05})`,n.fillRect(s()*900,s()*640,2+s()*6,1+s()*2);n.fillStyle="#f3f1e8",n.textAlign="center",n.font='400 46px "Segoe UI", Arial, sans-serif',n.fillText("a fan nod to the anime",900/2,120),n.font='800 92px "Segoe UI", Arial, sans-serif',n.fillText("FULLMETAL",900/2,250),n.fillText("ALCHEMIST",900/2,352),n.strokeStyle="rgba(243,241,232,0.8)",n.lineWidth=5,n.beginPath(),n.moveTo(150,400),n.lineTo(750,400),n.stroke(),n.font="italic 400 44px Georgia, serif",n.fillText('"Equivalent exchange"',900/2,475),n.font='600 44px "Segoe UI", Arial, sans-serif',n.fillStyle="#9fe0ff",n.fillText("step into the circle",900/2,570);const o=new be(e);return o.colorSpace=se,o.anisotropy=8,o}function R2(){const i=yn.x+2.3,t=yn.z-2.2,e=new ft,n=new mt({color:"#b98a5a",roughness:.85}),s=C2(),o=new I(new Re(.9,.64),new mt({map:s,roughness:1,emissive:"#ffffff",emissiveMap:s,emissiveIntensity:.22})),r=new I(new Xt(.98,.72,.03),n),a=new ft;a.rotation.x=-.2,a.position.y=.06,r.position.set(0,.62,0),o.position.set(0,.62,.017),r.castShadow=!0,a.add(r,o);for(const c of[-1,1]){const l=new I(new Xt(.045,1.05,.035),n);l.position.set(c*.44,.5,.02),l.rotation.x=-.2,l.castShadow=!0;const h=new I(new Xt(.045,1,.035),n);h.position.set(c*.44,.47,-.32),h.rotation.x=.28,h.castShadow=!0,e.add(l,h)}return e.add(a),e.position.set(i,He(i,t)-.02,t),e.rotation.y=Math.atan2(0-i,4-t),e.name="alchemy-sign",e}const hr=new E;function P2(i,t,e,n){const s=i.userData,o=n.position;if(s.pillar.position.y>s.groundY-2.5){const r=o.x-ss.x,a=o.z-ss.z,c=Math.hypot(r,a),l=.95;c<l&&c>1e-4&&(o.x=ss.x+r/c*l,o.z=ss.z+a/c*l)}if(s.state==="idle"){s.glowMat.opacity=0,Math.hypot(o.x-yn.x,o.z-yn.z)<yn.r*.6&&n.grounded&&(s.state="charge",s.t=0,te.alchemy());return}if(s.state==="charge"){s.t+=e,s.glowMat.opacity=Math.min(1,s.t*1.6)*(.75+.25*Math.sin(t*40));const r=s.sparks.geometry.attributes.position;let a=0;s.sparks.visible=!0;for(let c=0;c<14;c++){const l=[.95,.62,.16][c%3]*yn.r;let h=Math.random()*Math.PI*2,u=null;for(let d=0;d<11;d++){h+=.09+Math.random()*.05;const p=yn.x+Math.cos(h)*l,g=yn.z+Math.sin(h)*l;hr.set(p,He(p,g)+.08+Math.random()*.25,g),u&&a<140&&(r.setXYZ(a*2,u.x,u.y,u.z),r.setXYZ(a*2+1,hr.x,hr.y,hr.z),a++),u=hr.clone()}}for(let c=a;c<140;c++)r.setXYZ(c*2,0,-99,0),r.setXYZ(c*2+1,0,-99,0);if(r.needsUpdate=!0,s.t>.5){const c=Math.min(1,(s.t-.5)/.7),l=1-Math.pow(1-c,3);s.pillar.position.y=s.groundY-3.6*(1-l)+(c<1?(Math.random()-.5)*.04:0),c>=1&&!s.landed&&(s.landed=!0,te.thump())}s.t>1.6&&(s.state="done",s.sparks.visible=!1,H0(0)&&Or("Equivalent exchange","The first law of alchemy in Fullmetal Alchemist: to get something, you give something. You found the alchemist's circle (easter egg 1 of 2)."));return}s.glowMat.opacity=.12+.05*Math.sin(t*1.5)}const Ua={x:-80,z:62};function Yf(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,250,220,1)"),e.addColorStop(.25,"rgba(255,214,110,0.85)"),e.addColorStop(.6,"rgba(255,170,40,0.25)"),e.addColorStop(1,"rgba(255,150,20,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new be(i);return n.colorSpace=se,n}function L2(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,226,140,0.55)"),e.addColorStop(.45,"rgba(255,190,70,0.16)"),e.addColorStop(1,"rgba(255,170,40,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new be(i);return n.colorSpace=se,n}function I2(i){const t=ue(1618),e=new ft;e.name="goldtree";const n=He(Ua.x,Ua.z)-2;e.position.set(Ua.x,n,Ua.z);const s=new mt({color:"#b07818",emissive:"#e8961a",emissiveIntensity:.45,roughness:.5,metalness:.35,fog:!0}),o=46,r=16;for(let b=0;b<r;b++){const M=b/r*Math.PI*2+t()*.2,C=1.35+t()*.3,A=[],S=15+t()*9;A.push(new E(Math.cos(M)*S*1.25,-3,Math.sin(M)*S*1.25));for(let V=0;V<=8;V++){const J=V/8,et=J*o,ht=3.2+(S-3.2)*Math.pow(1-J,2.4),Y=M+J*C;A.push(new E(Math.cos(Y)*ht,et,Math.sin(Y)*ht))}const w=M+C+(t()-.5)*.6,P=22+t()*16,F=82+t()*22;for(let V=1;V<=5;V++){const J=V/5,et=3.2+P*Math.pow(J,1.25),ht=o+(F-o)*Math.sin(J*Math.PI/2),Y=w+J*.5;A.push(new E(Math.cos(Y)*et,ht,Math.sin(Y)*et))}const k=new wi(A),W=new Bi(k,90,1,8,!1),$=W.attributes.position,D=W.attributes.normal,O=90,N=8;for(let V=0;V<=O;V++){const J=V/O,et=2.2*(1-Math.pow(J,1.5))+.25+(J<.06?(.06-J)*18:0),ht=k.getPointAt(J);for(let Y=0;Y<=N;Y++){const q=V*(N+1)+Y;$.setXYZ(q,ht.x+D.getX(q)*et,ht.y+D.getY(q)*et,ht.z+D.getZ(q)*et)}}W.computeVertexNormals();const B=new I(W,s);e.add(B);for(let V=0;V<3;V++){const J=.72+t()*.22,et=k.getPointAt(J),ht=new E(et.x,0,et.z).normalize().multiplyScalar(8+t()*8),Y=et.clone().add(ht).add(new E((t()-.5)*6,6+t()*10,(t()-.5)*6)),q=new Bi(new Ac(et,et.clone().lerp(Y,.5).add(new E(0,3,0)),Y),12,.45,6,!1);e.add(new I(q,s))}}const a=9e3,c=new Float32Array(a*3),l=new Float32Array(a);for(let b=0;b<a;b++){const M=t()*Math.PI*2,C=Math.pow(t(),.7)*52,A=86+(1-Math.pow(C/52,2))*24*(.5+t()*.5)+(t()-.5)*10;c[b*3]=Math.cos(M)*C,c[b*3+1]=A,c[b*3+2]=Math.sin(M)*C*.92,l[b]=t()*Math.PI*2}const h=new xe;h.setAttribute("position",new Be(c,3));const u=new Hh({map:Yf(),size:3.8,sizeAttenuation:!0,transparent:!0,depthWrite:!1,color:"#ffb020",fog:!1}),d=new Vh(h,u);e.add(d);const p=L2(),g=[];for(const[b,M,C,A]of[[0,98,0,120],[-24,92,10,70],[26,94,-8,72],[6,106,18,64],[-10,88,-22,60],[0,40,0,46]]){const S=new Tc(new Hr({map:p,transparent:!0,depthWrite:!1,color:"#ffc040",fog:!1}));S.position.set(b,M,C),S.scale.setScalar(A),e.add(S),g.push(S)}const v=260,m=new Float32Array(v*3),f=new Float32Array(v*4);for(let b=0;b<v;b++)f[b*4]=t()*Math.PI*2,f[b*4+1]=10+t()*46,f[b*4+2]=t(),f[b*4+3]=.6+t()*.8;const x=new xe;x.setAttribute("position",new Be(m,3));const _=new Hh({map:Yf(),size:1.6,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:ii,color:"#ffe39a",fog:!1}),y=new Vh(x,_);return y.frustumCulled=!1,e.add(y),bi(e,b=>b.material===s),e.userData={bark:s,motes:u,glows:g,leaves:y,lseed:f},i.add(e),e}function D2(i,t){const e=i.userData,n=ae.k;e.bark.emissiveIntensity=.45+n*.8,e.motes.opacity=.85+Math.sin(t*.8)*.05,e.motes.size=3.8+n*.6;const s=n>.5?ii:Cs;if(e.motes.blending!==s){e.motes.blending=s,e.motes.needsUpdate=!0;for(const a of e.glows)a.material.blending=s,a.material.needsUpdate=!0}for(const a of e.glows)a.material.opacity=.28+n*.62;e.motes.color.set(n>.5?"#ffb020":"#ffcc33");const o=e.leaves.geometry.attributes.position,r=e.lseed;for(let a=0;a<o.count;a++){const c=r[a*4],l=r[a*4+1],h=r[a*4+2],u=r[a*4+3],d=(t*.018*u+h)%1,p=96-d*92,g=c+d*3.5;o.setXYZ(a,Math.cos(g)*(l+d*8)+Math.sin(t*.7+c)*1.5,p,Math.sin(g)*(l+d*8))}o.needsUpdate=!0}const Qh=72,Es=150,Zn=16,tu=Math.PI*2;function U2(){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,512),o=[[0,"#145c2a"],[.18,"#228a3c"],[.3,"#36ab50"],[.33,"#8fbf5e"],[.37,"#e6d38c"],[.5,"#f2e2a4"],[.63,"#e6d38c"],[.67,"#8fbf5e"],[.7,"#36ab50"],[.82,"#228a3c"],[1,"#145c2a"]];for(const[c,l]of o)s.addColorStop(c,l);n.fillStyle=s,n.fillRect(0,0,512,512);const r=32;for(let c=-1;c<512/(r*.55)+1;c++){const l=c*r*.55;if(!(l>512*.37&&l<512*.63))for(let h=-1;h<512/r+1;h++){const u=h*r+(c%2?r/2:0),d=n.createRadialGradient(u,l-r*.15,1,u,l,r*.6);d.addColorStop(0,"rgba(255,255,210,0.16)"),d.addColorStop(1,"rgba(0,30,10,0.0)"),n.fillStyle=d,n.beginPath(),n.arc(u,l,r*.52,0,Math.PI),n.fill(),n.strokeStyle="rgba(6,40,16,0.5)",n.lineWidth=2.5,n.beginPath(),n.arc(u,l,r*.52,.15,Math.PI-.15),n.stroke()}}for(let c=0;c<512/24;c++)n.strokeStyle="rgba(150,115,45,0.6)",n.lineWidth=3,n.beginPath(),n.moveTo(c*24,512*.39),n.quadraticCurveTo(c*24+8,512*.5,c*24,512*.61),n.stroke();const a=new be(e);return a.colorSpace=se,a.wrapS=Oi,a.anisotropy=4,a}const V0=(i,t,e,n=12,s=7)=>new I(new Bi(new wi(i),n,t,s),e),Qt=(i,t,e)=>new E(i,t,e);function jf(i){return t=>{if(t<=i[0][0])return i[0].slice(1);for(let e=1;e<i.length;e++)if(t<=i[e][0]){const n=i[e-1],s=i[e],o=(t-n[0])/(s[0]-n[0]),r=o*o*(3-2*o);return n.slice(1).map((a,c)=>a+(s[c+1]-a)*r)}return i[i.length-1].slice(1)}}const on=(i,t)=>Math.exp(-(i/t)*(i/t)),uo=(i,t)=>{let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},Zf=(i,t,e)=>i.clone().lerp(t,Math.min(1,Math.max(0,e)));function Kf(i,t,e,n,s=96,o=56,r=.31){const a=[],c=[],l=[],h=[],u=new gt,d=(g,v)=>{const[m,f,x]=t(g),_=Math.cos(v),y=Math.sin(v),b=2.7,M=Math.sign(_)*Math.pow(Math.abs(_),2/b),C=Math.sign(y)*Math.pow(Math.abs(y),2/b),A=M*(M>0?f:x),S=C*m,w=e(g,v),P=Math.hypot(M,C)||1;return[g,A+M/P*w,S+C/P*w]};for(let g=0;g<=s;g++){const v=i[0]+(i[1]-i[0])*(g/s);for(let m=0;m<=o;m++){const f=m/o*Math.PI*2-Math.PI;a.push(...d(v,f)),n(v,f,u),c.push(u.r,u.g,u.b),l.push(v*r,Math.abs(f)/(Math.PI*2))}}for(let g=0;g<s;g++)for(let v=0;v<o;v++){const m=g*(o+1)+v,f=m+o+1;h.push(m,m+1,f,f,m+1,f+1)}const p=new xe;return p.setAttribute("position",new Bt(a,3)),p.setAttribute("color",new Bt(c,3)),p.setAttribute("uv",new Bt(l,2)),p.setIndex(h),p.computeVertexNormals(),{geo:p,surf:d}}const ks=i=>new gt(i),N2=ks("#f2e2a4"),F2=ks("#d9c27a"),k2=ks("#6e1616"),O2=ks("#36ab50"),Jf=ks("#e6d38c"),z2=ks("#f0e6c0"),B2=ks("#8a1c1c");function H2(i){const t=new ft,e=new mt({map:i.scales,vertexColors:!0,roughness:.4,metalness:.15,emissive:"#262214",emissiveIntensity:.25}),n=new mt({vertexColors:!0,roughness:.42,metalness:.12,emissive:"#10200e",emissiveIntensity:.25}),s=jf([[-1.4,.03,.03,.03],[-1.25,.48,.52,.42],[-.95,.74,.84,.62],[-.4,.84,.96,.68],[.2,.86,.92,.58],[.8,.7,.78,.44],[1.35,.54,.54,.34],[2,.53,.46,.3],[2.65,.5,.45,.29],[3.15,.54,.5,.29],[3.5,.44,.42,.25],[3.7,.22,.22,.14],[3.8,.03,.03,.03]]),a=Kf([-1.4,3.8],s,(p,g)=>{let v=0;for(const m of[-1,1])v+=.26*on(p-.85,.42)*on(uo(g,m*.72),.32),v-=.13*on(p-1.2,.22)*on(uo(g,m*1.2),.3),v+=.16*on(p-.05,.4)*on(uo(g,m*1.75),.35),v+=.13*on(p-3.25,.2)*on(uo(g,m*.62),.28),v+=.05*on(p-2.3,.9)*on(uo(g,m*.45),.2);return p>1.3&&p<3.1&&(v+=.006*Math.sin(p*26)*on(g,.9)),v+=.12*on(p-.1,.7)*on(g,.22),v-=.06*on(p-1.6,.5)*on(Math.abs(g)-1.6,.5),v},(p,g,v)=>{const m=Math.abs(g);v.setRGB(1,1,1),m>2.05&&p>.55&&p<3.4&&v.copy(m<2.35?z2:B2)});t.add(new I(a.geo,e));const c=jf([[0,.03,.03,.03],[.15,.55,.12,.42],[.6,.6,.12,.4],[1.5,.48,.1,.3],[2.5,.4,.1,.24],[3.05,.37,.1,.24],[3.3,.24,.08,.16],[3.42,.03,.03,.03]]),h=Kf([0,3.42],c,(p,g)=>.08*on(p-3.05,.25)*on(uo(g,Math.PI),.6),(p,g,v)=>{const m=Math.abs(g);v.copy(m<.95?k2:m<1.25?F2:m<1.9?Zf(O2,Jf,(m-1.25)/.65):Zf(Jf,N2,(m-1.9)/.5))},64,40),u=new ft;u.position.set(.15,-.3,0),u.rotation.z=-.3,t.add(u),u.add(new I(h.geo,n)),u.add(V0([Qt(.5,.1,0),Qt(1.6,.12,0),Qt(2.5,.2,0),Qt(3,.3,0)],.1,i.mouth,10,6));for(let p=1;p<=3.25;p+=.27)for(const g of[-1,1]){const v=Math.abs(p-2.89)<.1,[m,,f]=s(p),[x]=c(p-.15),_=new I(new Rn(v?.075:.05,v?.5:.2,7),i.tooth);_.rotation.x=Math.PI,_.position.set(p,-f*.92-(v?.2:.07),g*m*.78),t.add(_);const y=new I(new Rn(v?.065:.045,v?.4:.17,7),i.tooth);y.position.set(p-.35,.1+(v?.17:.06),g*x*.78),u.add(y)}for(let p=0;p<5;p++){const g=(p-2)*.1;u.add(Kn([Qt(2.9-p*.05,-.15,g),Qt(2.6-p*.1,-.7,g*1.6),Qt(2.1-p*.15,-1.15-p%2*.2,g*2.2)],v=>.08*(1-v*.8),i.whisk,10,6))}for(const p of[-1,1]){const[g,v,m]=a.surf(1.2,p*1.2),f=new I(new qt(1,20,14),i.pupil);f.position.set(g-.02,v,m-p*.06),f.scale.set(.34,.19,.1),f.rotation.z=-.15,t.add(f);const x=new I(new qt(1,20,14),i.eye);x.position.set(g,v,m-p*.03),x.scale.set(.28,.155,.1),x.rotation.z=-.15,t.add(x);const _=new I(new qt(1,10,8),i.pupil);_.position.set(g+.02,v,m+p*.05),_.scale.set(.035,.135,.03),t.add(_);const[y,b,M]=a.surf(3.42,p*.75),C=new I(new qt(1,10,8),i.nostril);C.position.set(y,b,M),C.scale.set(.07,.025,.045),C.rotation.y=p*.5,t.add(C),t.add(Kn([Qt(.2,.65,p*.45),Qt(-.6,1.4,p*.6),Qt(-1.9,2,p*.85),Qt(-3.3,2.15,p*1.05)],A=>.2*(1-A*.75),i.horn,20,8)),t.add(Kn([Qt(-.95,1.65,p*.66),Qt(-1.1,2.4,p*.8),Qt(-1.55,3,p*.95)],A=>.11*(1-A*.7),i.horn,10,7)),t.add(Kn([Qt(-2.2,2.05,p*.9),Qt(-2.35,2.7,p*1.02),Qt(-2.8,3.1,p*1.12)],A=>.09*(1-A*.7),i.horn,10,7));for(let A=0;A<5;A++)t.add(Kn([Qt(-.4,-.1+A*.14,p*.95),Qt(-1-A*.05,A*.2,p*(1.2+A*.03)),Qt(-1.7-A*.1,-.1+A*.32,p*(1.35+A*.05))],S=>.12*(1-S*.9),A%2?i.whisk:i.belly,10,6));t.add(Kn([Qt(.85,.85,p*.62),Qt(.1,1.3,p*.95),Qt(-.8,1.4,p*1.45),Qt(-1.5,1.1,p*1.95)],A=>.05*(1-A*.6),i.whisk,14,6))}for(let p=0;p<15;p++){const g=p%2?1:-1,v=-.3-p*.26,m=.8-p*.04,f=1.7-p*.05;t.add(Kn([Qt(v,m,g*.15),Qt(v-f*.45,m+f*.45,g*.38),Qt(v-f,m+f*.28,g*.6)],x=>(.16-p*.004)*(1-x*.8),i.mane,10,6))}const d=[];for(const p of[-1,1]){const g=Array.from({length:9},(f,x)=>Qt(3.25-x/8*5.7,-(x/8)*.6,p*(.45+x/8*2.4))),v=new wi(g),m=new I(new Bi(v,tc,.075,ec),i.whisk);m.name="whisker",m.frustumCulled=!1,t.add(m),d.push({mesh:m,s:p,pts:g,curve:v})}return bi(t),t.userData={whiskers:d},t}function Kn(i,t,e,n=20,s=10){const o=new wi(i),r=new Bi(o,n,1,s,!1),a=r.attributes.position,c=new E;for(let l=0;l<=n;l++){o.getPointAt(l/n,c);const h=t(l/n);for(let u=0;u<=s;u++){const d=l*(s+1)+u;a.setXYZ(d,c.x+(a.getX(d)-c.x)*h,c.y+(a.getY(d)-c.y)*h,c.z+(a.getZ(d)-c.z)*h)}}return r.computeVertexNormals(),new I(r,e)}function G2(i,t){const e=new ft,n=h=>h*t,s=Qt(0,0,n(-.15)),o=Qt(-1.1,-1.25,n(.95)),r=Qt(.15,-2.05,n(1.15)),a=new I(new qt(1,16,12),i.limb);a.scale.set(.85,.62,.55),a.position.set(-.15,-.12,n(.05)),e.add(a),e.add(Kn([s,Qt(-.45,-.55,n(.6)),o,Qt(-.5,-1.8,n(1.1)),r],h=>h<.45?.62-h*.62:.34-(h-.45)*.3,i.limb,28,12));for(let h=0;h<4;h++)e.add(Kn([Qt(-1.1,-1.2-h*.12,n(.95)),Qt(-1.7,-1.1-h*.2,n(1+h*.05)),Qt(-2.3-h*.15,-.85-h*.3,n(1.05+h*.08))],u=>.11*(1-u*.85),i.whisk,10,6));const c=new I(new qt(1,14,10),i.limb);c.position.copy(r).add(Qt(.15,-.08,0)),c.scale.set(.32,.15,.3),e.add(c);const l=[[.35,1],[.05,1],[-.28,.95],[Math.PI-.5,.6]];for(const[h,u]of l){const d=Math.cos(h),p=n(Math.sin(h)),g=(f,x)=>Qt(r.x+.15+d*f,r.y-.1+x,r.z+p*f),v=g(.45*u,.06),m=g(.85*u,-.2);e.add(Kn([g(.1,0),v,m],f=>.1-f*.035,i.limb,10,7)),e.add(Kn([m,g(1.05*u,-.32),g(1.18*u,-.58),g(1.12*u,-.78)],f=>.07*(1-f)+.004,i.tooth,12,7))}return bi(e),e}function V2(i=1){const t=new ft,e={skin:new mt({color:"#2f9e47",roughness:.38,metalness:.18,emissive:"#0b3a14",emissiveIntensity:.25}),belly:new mt({color:"#ecd896",roughness:.55,emissive:"#3a2e10",emissiveIntensity:.15}),horn:new mt({color:"#efe4c0",roughness:.45}),whisk:new mt({color:"#e9dc9a",roughness:.5,emissive:"#8a7a40",emissiveIntensity:.45}),mane:new mt({color:"#174d24",roughness:.7}),tooth:new mt({color:"#fbf6e6",roughness:.3}),mouth:new mt({color:"#8a1c1c",roughness:.6}),white:new mt({color:"#fff1c8",emissive:"#ffcf60",emissiveIntensity:.4}),eye:new mt({color:"#ff3a1a",emissive:"#ff2a0a",emissiveIntensity:2.2}),pupil:new mt({color:"#0a0a0a",roughness:.3}),nostril:new mt({color:"#0f3d1c",roughness:.8})};e.scales=U2();const n=e.scales.clone();n.repeat.set(4,1),n.needsUpdate=!0,e.limb=new mt({map:n,roughness:.4,metalness:.15,emissive:"#262214",emissiveIntensity:.25});const s=new mt({map:e.scales,roughness:.4,metalness:.15,emissive:"#262214",emissiveIntensity:.25}),o=new xe,r=new Float32Array((Es+1)*(Zn+1)*3),a=new Float32Array((Es+1)*(Zn+1)*2),c=[];for(let v=0;v<=Es;v++)for(let m=0;m<=Zn;m++){const f=v*(Zn+1)+m;a[f*2]=v/Es*9,a[f*2+1]=m/Zn}for(let v=0;v<Es;v++)for(let m=0;m<Zn;m++){const f=v*(Zn+1)+m,x=f+Zn+1;c.push(f,x,f+1,x,x+1,f+1)}o.setAttribute("position",new Be(r,3)),o.setAttribute("uv",new Be(a,2)),o.setAttribute("normal",new Be(new Float32Array(r.length),3)),o.setIndex(c);const l=new I(o,s);l.frustumCulled=!1,t.add(l);const h=H2(e);t.add(h);const u=[0,1,2,3].map(v=>{const m=G2(e,v%2?1:-1);return t.add(m),m}),d=new Rn(.3,1.5,7);d.translate(0,.6,0);const p=new cs(d,e.belly,40);p.frustumCulled=!1,t.add(p);const g=new ft;for(let v=0;v<9;v++){const m=v/9*tu,f=.35;g.add(V0([Qt(0,0,0),Qt(-1.2,Math.cos(m)*f*2,Math.sin(m)*f*2),Qt(-2.6,Math.cos(m)*f*3.2+.3,Math.sin(m)*f*3.2)],.16,v%2?e.whisk:e.mane,10,6))}return bi(g),t.add(g),t.scale.setScalar(i),t.userData={body:l,head:h,legs:u,spines:p,tuft:g,pts:Array.from({length:Qh},()=>new E),frame:0,ready:!1},t}function Ul(i){return i<.05?.6+i*6:i<.22?.9+(i-.05)*2.4:Math.max(.1,1.31*(1-Math.pow((i-.22)/.78,1.4)))}const W2=new E(0,1,0),Qf=new oe,tp=new E;function ur(i,t,e,n,s,o){i.getPoint(t,e),i.getTangent(t,n).negate(),o.crossVectors(n,W2),o.lengthSq()<1e-6&&o.set(0,0,1),o.normalize(),s.crossVectors(o,n).normalize()}function Na(i,t,e,n){tp.crossVectors(e,n),Qf.makeBasis(e,n,tp),i.quaternion.setFromRotationMatrix(Qf),i.position.copy(t)}const tc=24,ec=6,Fa=new E,Nl=new E,dr=new E,ka=new E,An=new E,ui=new E,Ve=new E,gn=new E,X2=new we;function q2(i,t,e){const n=i.userData;for(let o=0;o<Qh;o++)e(o/(Qh-1),t,n.pts[o]);const s=n.curve||(n.curve=new wi(n.pts));if((n.frame++&1)===0||!n.ready){const o=n.body.geometry.attributes.position,r=n.body.geometry.attributes.normal;for(let a=0;a<=Es;a++){const c=a/Es,l=Ul(c);ur(s,c,An,ui,Ve,gn);for(let h=0;h<=Zn;h++){const u=h/Zn*tu,d=Math.cos(u),p=Math.sin(u),g=d<0?.88:1,v=Ve.x*d*g+gn.x*p,m=Ve.y*d*g+gn.y*p,f=Ve.z*d*g+gn.z*p,x=a*(Zn+1)+h;o.setXYZ(x,An.x+v*l,An.y+m*l,An.z+f*l);const _=Math.hypot(Ve.x*d/g+gn.x*p,Ve.y*d/g+gn.y*p,Ve.z*d/g+gn.z*p)||1;r.setXYZ(x,(Ve.x*d/g+gn.x*p)/_,(Ve.y*d/g+gn.y*p)/_,(Ve.z*d/g+gn.z*p)/_)}}o.needsUpdate=!0,r.needsUpdate=!0,n.ready=!0}if(ur(s,0,An,ui,Ve,gn),Na(n.head,An.addScaledVector(ui,.5),ui,Ve),(n.frame&1)===0)for(const o of n.head.userData.whiskers){for(let c=0;c<=8;c++){const l=c/8;o.pts[c].set(3.25-l*5.7,0-l*.6+Math.sin(t*1.8+l*5)*.55*l,o.s*(.45+l*2.4+Math.sin(t*1.4+l*4)*.5*l))}const r=o.mesh.geometry.attributes.position,a=o.mesh.geometry.attributes.normal;for(let c=0;c<=tc;c++){o.curve.getPoint(c/tc,Fa),o.curve.getTangent(c/tc,Nl),dr.set(0,1,0).cross(Nl).normalize(),ka.crossVectors(Nl,dr).normalize();for(let l=0;l<=ec;l++){const h=l/ec*tu,u=Math.cos(h),d=Math.sin(h),p=c*(ec+1)+l,g=dr.x*u+ka.x*d,v=dr.y*u+ka.y*d,m=dr.z*u+ka.z*d;r.setXYZ(p,Fa.x+g*.075,Fa.y+v*.075,Fa.z+m*.075),a.setXYZ(p,g,v,m)}}r.needsUpdate=!0,a.needsUpdate=!0}n.legs.forEach((o,r)=>{const a=r<2?.17:.48,c=r%2?1:-1,l=Ul(a);ur(s,a,An,ui,Ve,gn),An.addScaledVector(gn,c*l*.62).addScaledVector(Ve,-l*.18),Na(o,An,ui,Ve),o.scale.setScalar(r<2?1.1:.9),o.rotateZ(Math.sin(t*1.4+r*1.9)*.22)});for(let o=0;o<n.spines.count;o++){const r=.03+o*.0235,a=Ul(r),c=X2;ur(s,Math.min(.98,r),An,ui,Ve,gn),Na(c,An.addScaledVector(Ve,a*.85),ui,Ve),c.rotateZ(.65),c.scale.setScalar(Math.max(.25,r<.12?.75+r*2:1-(r-.12)*.9)),c.updateMatrix(),n.spines.setMatrixAt(o,c.matrix)}n.spines.instanceMatrix.needsUpdate=!0,ur(s,1,An,ui,Ve,gn),Na(n.tuft,An,ui,Ve)}const Oa={x:140,y:34,z:72};function W0(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new be(n);return s.colorSpace=se,s}const $2=()=>W0(256,256,i=>{const t=ue(3);for(let e=0;e<14;e++){const n=70+t()*116,s=90+t()*90,o=40+t()*50,r=i.createRadialGradient(n,s-o*.2,0,n,s,o);r.addColorStop(0,"rgba(255,255,255,0.95)"),r.addColorStop(.6,"rgba(255,255,255,0.5)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,256,256)}}),Y2=()=>W0(512,512,i=>{const t=i.createRadialGradient(256,256,60,256,256,256);t.addColorStop(0,"#8ff0e6"),t.addColorStop(.35,"#3fc9d6"),t.addColorStop(.75,"#1f8fd0"),t.addColorStop(1,"rgba(31,143,208,0)"),i.fillStyle=t,i.fillRect(0,0,512,512);const e=ue(8);for(let n=0;n<260;n++){const s=e()*Math.PI*2,o=90+e()*140;i.fillStyle=`rgba(255,255,255,${.3+e()*.5})`,i.fillRect(256+Math.cos(s)*o,256+Math.sin(s)*o,2+e()*5,1.5)}});function Fl(i,t,e){const n=new ft,s=new mt({color:"#8a6a44",roughness:.95}),o=new mt({color:"#2f9a3a",roughness:.8,side:ge}),r=[];for(let l=0;l<=8;l++){const h=l/8;r.push(new E(Math.sin(h*1.2)*e,h*t,0))}const a=new wi(r);n.add(new I(new Bi(a,24,.32,10),s));for(let l=1;l<8;l++){const h=a.getPointAt(l/8),u=new I(new Le(.34,.06,6,16),s);u.rotation.x=Math.PI/2,u.position.copy(h),n.add(u)}const c=a.getPointAt(1);for(let l=0;l<9;l++){const h=l/9*Math.PI*2+i()*.3,u=4.2+i()*1.2,d=new Re(u,.9,12,1),p=d.attributes.position;for(let v=0;v<p.count;v++){const m=p.getX(v)+u/2,f=m/u;p.setXYZ(v,m,-f*f*2.2+.4*f,p.getY(v)*(1-f*.85))}d.computeVertexNormals();const g=new I(d,o);g.position.copy(c),g.rotation.y=h,n.add(g)}for(let l=0;l<3;l++){const h=new I(new qt(.28,10,8),s);h.position.set(c.x+Math.cos(l*2)*.35,c.y-.35,Math.sin(l*2)*.35),n.add(h)}return n}function ep(i,t,e,n){const s=new Rn(Math.SQRT1_2,1,4,1);return s.rotateY(Math.PI/4),s.scale(i,e,t),s.translate(0,e/2,0),new I(s,n)}function j2(){const i=new ft,t=new mt({color:"#f4b3bd",roughness:.8}),e=new mt({color:"#d8323c",roughness:.6}),n=new mt({color:"#ffffff",roughness:.7}),s=new mt({color:"#7fc4ff",roughness:.2,emissive:"#1f5fa0",emissiveIntensity:.25}),o=6,r=5,a=4,c=new I(new Xt(o,a,r),t);c.position.y=a/2,i.add(c);const l=ep(o*1.15,r*1.15,1.6,e);l.position.y=a,i.add(l);const h=new I(new Xt(o*1.16,.18,r*1.16),n);h.position.y=a+.05,i.add(h);const u=new I(new Xt(o*.6,2.2,r*.65),t);u.position.set(-.6,a+1,-.3),i.add(u);const d=ep(o*.72,r*.78,1.4,e);d.position.set(-.6,a+2.1,-.3),i.add(d);const p=new I(new Xt(o*.73,.16,r*.79),n);p.position.set(-.6,a+2.15,-.3),i.add(p);const g=new I(new Xt(1.2,2.2,.12),e);g.position.set(1.4,1.1,r/2+.06),i.add(g);const v=(b,M,C,A)=>{const S=new I(new Xt(1.5,1.3,.08),n),w=new I(new Xt(1.2,1,.1),s),P=new ft;P.add(S,w),w.position.z=.02,P.position.set(b,M,C),P.rotation.y=A,i.add(P)};v(-1.5,2.2,r/2+.04,0),v(o/2+.04,2.2,-1,Math.PI/2),v(o/2+.04,2.2,1.2,Math.PI/2),v(-.6,a+1.1,r*.325-.3+.05,0);const m=new I(new Xt(2.4,.8,.12),n);m.position.set(-1.3,3.5,r/2+.07),i.add(m);const f=new I(new Xt(1.8,.3,.8),n);f.position.set(1.4,.15,r/2+.4),i.add(f);for(let b=0;b<5;b++){const M=new I(new Xt(o*1.05-b*1.1,.06,.12),new mt({color:"#b52630"}));M.position.set(0,a+.3+b*.28,r*.5-b*.5),i.add(M)}const x=new I(new Xt(.6,1.6,.6),n);x.position.set(1.8,a+1.3,-1),i.add(x);const _=new I(new zt(.05,.05,2.2,6),n);_.position.set(-1.6,a+4.2,-.6),i.add(_);for(const b of[.3,.7]){const M=new I(new Xt(1.2-b,.05,.05),n);M.position.set(-1.6,a+4.2+b,-.6),i.add(M)}for(let b=0;b<7;b++){const M=new I(new Xt(.1,.8,.1),n);M.position.set(-o/2+.2+b*.75,.4,r/2+1),Math.abs(M.position.x-1.4)>.8&&i.add(M)}const y=new I(new Xt(o-.2,.08,.08),n);return y.position.set(0,.82,r/2+1),i.add(y),i}function Z2(i){const t=ue(808),e=new ft;e.name="skyisland",e.position.set(Oa.x,Oa.y,Oa.z),e.rotation.y=Math.atan2(-140,-72)-.35;const n=new ft;n.rotation.x=.42,e.add(n);const s=new I(new Nn(26,64),new Xe({map:Y2(),transparent:!0,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.05,n.add(s);const o=new qt(11,48,16,0,Math.PI*2,0,Math.PI/2);o.scale(1,.12,.85),n.add(new I(o,new mt({color:"#f2dca0",roughness:1})));const r=new I(new Nn(5.5,32),new mt({color:"#5fb84a",roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(-.5,1.31,-.5),r.scale.set(1.25,1,1),n.add(r);const a=j2();a.position.set(-.5,1.3,-1),a.rotation.y=.15,n.add(a);const c=Fl(t,9,1.6);c.position.set(-7.5,.6,-2),c.rotation.y=.6,n.add(c);const l=Fl(t,10.5,-1.8);l.position.set(6.5,.6,-3.5),l.rotation.y=-.4,n.add(l);const h=Fl(t,7,1.2);h.position.set(-5,.6,5),h.rotation.y=2.2,n.add(h);const u=new mt({color:"#ffffff",roughness:.6}),d=new ft,p=new I(new Xt(2.2,.15,.9),u);p.position.y=.45,d.add(p);const g=new I(new Xt(.9,.15,.9),u);g.position.set(-1.2,.75,0),g.rotation.z=.7,d.add(g),d.position.set(6.2,.9,3.2),d.rotation.y=-.5,n.add(d);const v=new mt({color:"#a7845a",roughness:1,flatShading:!0}),m=new mt({color:"#7d6a58",roughness:1,flatShading:!0});for(let b=0;b<9;b++){const M=b/9*Math.PI*2+t()*.4,C=b===0?0:3+t()*5,A=b===0?11:4+t()*6,S=b===0?7:2.4+t()*2.2,w=new Rn(S,A,7,3);w.rotateX(Math.PI);const P=w.attributes.position;for(let k=0;k<P.count;k++)P.setXYZ(k,P.getX(k)*(.8+.4*Math.sin(k*1.7+b)),P.getY(k),P.getZ(k)*(.8+.4*Math.cos(k*1.3+b)));w.computeVertexNormals();const F=new I(w,b%3?v:m);F.position.set(Math.cos(M)*C,.3-A/2,Math.sin(M)*C*.85),n.add(F)}const f=$2(),x=new Hr({map:f,transparent:!0,depthWrite:!1,opacity:.9}),_=[];for(let b=0;b<22;b++){const M=t()*Math.PI*2,C=4+t()*14,A=new Tc(x);A.position.set(Math.cos(M)*C,-11-t()*5,Math.sin(M)*C);const S=12+t()*10;A.scale.set(S,S*.55,1),n.add(A),_.push(A)}const y=V2(1.2);return e.add(y),e.traverse(b=>{if(b.isMesh||b.isSprite){b.castShadow=!1,b.receiveShadow=!1;for(const M of[].concat(b.material))M.fog=!1}}),bi(n),R0(n),e.scale.setScalar(2),e.userData={clouds:_,dragon:y,base:Oa.y},i.add(e),e}function K2(i,t){const e=i.userData,n=ae.k;i.position.y=e.base+Math.sin(t*.15)*.8;for(const s of e.clouds)s.material.color.setRGB(1-n*.72,1-n*.7,1-n*.55);q2(e.dragon,t,(s,o,r)=>{const a=o*.055-s*1.5,c=28+Math.sin(a*2+s*6)*3;return r.set(Math.cos(a)*c,15+Math.sin(a*3+1)*4+Math.sin(s*14-o*1.3)*1.4,Math.sin(a)*c-30)})}const Ne={x:-22,z:-8},np=5,J2=.52,Q2=.48,ip=28,Ni=[];let zr=null,Ms=null,nc=null;function tS(i){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#5fb3ff"),n.addColorStop(1,"#1a5fc8"),e.fillStyle=n,e.fillRect(0,0,512,256),e.fillStyle="rgba(255,255,255,0.25)",e.fillRect(0,0,512,90),e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=6,e.strokeRect(4,4,504,248),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font='bold 64px "Silkscreen", monospace',e.fillText(i[0],256,96),e.font='30px "Silkscreen", monospace',e.fillText(i[1],256,176);const s=new be(t);return s.colorSpace=se,s}function eS(i){const t=Qe(),e=new ft;e.name="parkour";const n=He(Ne.x,Ne.z),s=F=>new mt({color:F,emissive:F,emissiveIntensity:1.4}),o=s("#5fd0ff"),r=s("#7dff8a"),a=s("#3b8fff"),c=s("#ffd27a"),l=new Ht({color:"#f6f8fb",roughness:.38,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.35}),h=new Ht({color:"#4fa8ff",roughness:.05,clearcoat:1,clearcoatRoughness:.03,emissive:"#1f6fd0",emissiveIntensity:.25});let u=n+.35;for(let F=0;F<ip;F++){const k=F*J2,W=F===9||F===18?"checkpoint":F%9===5?"spring":F%6===2?"mover":"pad";F>0&&(u+=Ni[F-1].kind==="spring"?1.25:Q2);const $=W==="checkpoint"?.95:.75,D=Ne.x+Math.cos(k)*np,O=Ne.z+Math.sin(k)*np,N=new ft,B=new I(new zt($,$*.92,.22,40),l);B.position.y=-.11,B.castShadow=!1,B.receiveShadow=!0,N.add(B);const V=new I(new Le($,.035,10,48),W==="checkpoint"?r:W==="mover"?a:o);if(V.rotation.x=Math.PI/2,V.position.y=-.02,N.add(V),W==="spring"){const J=new I(new qt($*.7,32,16,0,Math.PI*2,0,Math.PI/2),h);J.scale.y=.45,J.castShadow=!0,N.add(J)}if(W==="checkpoint"){const J=new I(new Le(.55,.05,12,48),t.chrome.clone());J.position.y=1.4,J.name="spin",N.add(J),V.material=V.material.clone()}N.position.set(D,u,O),e.add(N),Ni.push({x:D,z:O,r:$,baseTop:u,top:u,kind:W,index:F,mesh:N,bob:F*1.7})}const d=u+.3,p=d-n-.2,g=new Ht({color:"#cfefff",roughness:.08,metalness:0,clearcoat:1,transparent:!0,opacity:.55,emissive:"#3b8fe0",emissiveIntensity:.12});nc=new I(new zt(1.4,1.6,p,48,1,!0),g),nc.position.set(Ne.x,n+p/2,Ne.z),e.add(nc);for(let F=1;F<8;F++){const k=new I(new Le(1.42+.2*(1-F/8),.03,8,48),o);k.rotation.x=Math.PI/2,k.position.set(Ne.x,n+p*F/8,Ne.z),e.add(k)}const v=new I(new zt(2.6,2.4,.3,64),l);v.position.set(Ne.x,d-.15,Ne.z),v.castShadow=!0,v.receiveShadow=!0,e.add(v);const m=new I(new Le(2.6,.05,12,96),c);m.rotation.x=Math.PI/2,m.position.set(Ne.x,d-.02,Ne.z),e.add(m),zr={x:Ne.x,z:Ne.z,r:2.6,top:d,kind:"summit",index:ip},Ni.push({...zr,baseTop:d,mesh:v,bob:0}),Ms=new ft;const f=new I(new ve(1.6,.1,.5,3,.04),t.white);f.position.y=.45,f.castShadow=!0,Ms.add(f);const x=new I(new ve(1.6,.5,.08,3,.03),t.white);x.position.set(0,.78,.22),x.rotation.x=-.12,x.castShadow=!0,Ms.add(x);for(const F of[-.65,.65]){const k=new I(new zt(.03,.03,.45,12),t.chrome);k.position.set(F,.225,0),Ms.add(k)}Ms.position.set(Ne.x,d,Ne.z+.9),e.add(Ms);const _=tS(["SKY STEPS","jump: space"]),y=new mt({map:_,emissive:"#ffffff",emissiveIntensity:.15,emissiveMap:_}),b=new I(new ve(2.2,1.1,.07,2,.02),[t.white,t.white,t.white,t.white,y,t.white]),M=Ni[0],C=M.x+1.8,A=M.z+1.2,S=He(C,A),w=new ft;w.position.set(C,S,A),w.lookAt(0,S,0),b.position.set(0,1.4,.06),b.castShadow=!0,w.add(b);const P=new I(new zt(.045,.055,1.95,12),t.chrome);return P.position.set(0,.975,-.04),w.add(P),e.add(w),i.add(e),e}function nS(i){for(const t of Ni){t.kind==="mover"&&(t.top=t.baseTop+Math.sin(i*1.1+t.bob)*.18,t.mesh.position.y=t.top);const e=t.mesh.getObjectByName&&t.mesh.getObjectByName("spin");if(e){e.rotation.y=i*(t.reached?2.2:1.2),e.position.y=1.4+Math.sin(i*2+t.bob)*.08,t.pulse>0&&(t.pulse=Math.max(0,t.pulse-.016*1.6));const n=1+Math.sin((1-(t.pulse||0))*Math.PI)*(t.pulse>0?.55:0);e.scale.setScalar(n)}}}function iS(i,t,e,n,s){let o=null;for(const r of Ni){if(Math.hypot(i-r.x,t-r.z)>r.r+.12)continue;(n?r.top<=e+.2&&r.top>=e-.7:s>=r.top-.05&&e<=r.top+.05)&&(!o||r.top>o.top)&&(o=r)}return o}function sS(i){if(!nc||!zr||i.y>zr.top-.4)return;const t=i.x-Ne.x,e=i.z-Ne.z,n=Math.hypot(t,e),s=1.6+.3;n<s&&n>1e-4&&(i.x=Ne.x+t/n*s,i.z=Ne.z+e/n*s)}function ku(){return Ms}function oS(){return zr}const X0="0xsurgeon:sky";function qr(){try{return JSON.parse(localStorage.getItem(X0))??null}catch{return null}}function rS(i){try{localStorage.setItem(X0,JSON.stringify(i))}catch{}}function q0(){return Ni.filter(i=>i.kind==="checkpoint"||i.kind==="summit")}const za=new gt("#ffc94a");function $0(i,t=!0){const e=Ni.find(o=>o.index===i&&o.kind==="checkpoint");if(!e)return;const n=e.mesh.getObjectByName("spin");n.material.color.copy(za),n.material.metalness=.35,n.material.roughness=.2,n.material.envMapIntensity=.4,n.material.emissive=za.clone(),n.material.emissiveIntensity=1.3;const s=e.mesh.children.find(o=>o.geometry&&o.geometry.type==="TorusGeometry"&&o!==n);s&&(s.material.color.copy(za),s.material.emissive.copy(za),s.material.emissiveIntensity=1.8),e.reached=!0,t&&(e.pulse=1)}function aS(){const i=qr();if(i!=null)for(const t of Ni)t.kind==="checkpoint"&&t.index<=i&&$0(t.index,!1)}function cS(){const i=new Ze({side:fn,depthWrite:!1,fog:!1,uniforms:{top:{value:new gt("#0a48c4")},mid:{value:new gt("#3d97f6")},horizon:{value:new gt("#b9e0ff")},sunDir:{value:new E(-.4,.5,-.75).normalize()},night:{value:0},nTop:{value:new gt("#04051a")},nMid:{value:new gt("#14103a")},nHorizon:{value:new gt("#2a1450")},moonDir:{value:new E(.42,.66,-.62).normalize()},dusk:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 sunDir;
      uniform float night; uniform vec3 nTop; uniform vec3 nMid; uniform vec3 nHorizon; uniform vec3 moonDir; uniform float dusk;
      varying vec3 vDir;
      float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 c = mix(horizon, mid, smoothstep(0.0, 0.09, h));
        c = mix(c, top, smoothstep(0.09, 0.5, h));
        float s = max(dot(d, sunDir), 0.0);
        c += vec3(1.0, 0.92, 0.75) * pow(s, 10.0) * 0.22;
        // night: violet haze at the horizon, deep navy above, stars and a soft moon
        vec3 n = mix(nHorizon, nMid, smoothstep(0.0, 0.16, h));
        n = mix(n, nTop, smoothstep(0.16, 0.65, h));
        // a magenta glow low over the city (north) and a cyan one to the east
        n += vec3(0.55, 0.08, 0.45) * pow(max(dot(d, normalize(vec3(-0.2, 0.04, -1.0))), 0.0), 6.0) * 0.2 * (1.0 - h);
        n += vec3(0.05, 0.35, 0.5) * pow(max(dot(d, normalize(vec3(1.0, 0.04, 0.2))), 0.0), 6.0) * 0.22 * (1.0 - h);
        vec3 cell = floor(d * 420.0);
        float st = step(0.9972, hash(cell)) * smoothstep(0.05, 0.3, h);
        float tw = 0.6 + 0.4 * hash(cell + 7.0);
        n += vec3(0.85, 0.9, 1.0) * st * tw;
        float m = max(dot(d, moonDir), 0.0);
        n += vec3(0.45, 0.5, 0.85) * pow(m, 60.0) * 0.3;
        vec3 col = mix(c, n, night);
        // sunset and sunrise: an orange band low on the horizon, pink above it, strongest toward the sun
        vec3 duskCol = mix(vec3(1.0, 0.46, 0.18), vec3(0.85, 0.32, 0.58), smoothstep(0.0, 0.22, h));
        float band = 1.0 - smoothstep(0.0, 0.42, h);
        band *= 0.45 + 0.55 * pow(max(dot(d, normalize(vec3(sunDir.x, 0.0, sunDir.z))), 0.0), 2.0);
        col = mix(col, duskCol, band * dusk * 0.95);
        gl_FragColor = vec4(col, 1.0);
      }`}),t=new I(new qt(400,48,24),i);return t.name="sky",t}function Ba(i){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=ue(i);for(let r=0;r<40;r++){const a=70+n()*370,c=90+n()*90,l=26+n()*70,h=e.createRadialGradient(a,c-l*.2,0,a,c,l);h.addColorStop(0,"rgba(255,255,255,0.9)"),h.addColorStop(.55,"rgba(255,255,255,0.45)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(0,0,512,256)}const s=e.createLinearGradient(0,120,0,256);s.addColorStop(0,"rgba(120,170,230,0)"),s.addColorStop(1,"rgba(120,170,230,0.25)"),e.globalCompositeOperation="source-atop",e.fillStyle=s,e.fillRect(0,0,512,256);const o=new be(t);return o.colorSpace=se,o}function lS(){const i=new ft,t=ue(9),e=[Ba(1),Ba(2),Ba(3),Ba(4)];for(let n=0;n<24;n++){const s=new Hr({map:e[n%4],transparent:!0,depthWrite:!1,opacity:1,fog:!1}),o=new Tc(s),r=t()*Math.PI*2,a=150+t()*120;o.position.set(Math.cos(r)*a,48+t()*30,Math.sin(r)*a);const c=60+t()*80;o.scale.set(c,c*.5,1),o.userData.speed=.3+t()*.5,i.add(o)}return i.name="clouds",i}function hS(){const i=new ft,t=ue(17),e=new qt(1,32,24),n=new Ht({color:16777215,roughness:.02,metalness:0,transmission:.97,thickness:.15,ior:1.12,iridescence:1,iridescenceIOR:1.3,iridescenceThicknessRange:[120,520],transparent:!0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.4}),s=new cs(e,n,40);s.frustumCulled=!1;const o=[];for(let r=0;r<40;r++){const a=new we,c=.14+t()*.5;a.scale.setScalar(c);const l=t()*Math.PI*2,h=1.5+t()*16;a.position.set(Math.cos(l)*h,.4+t()*7,Math.sin(l)*h),a.userData={rise:.1+t()*.22,sway:t()*Math.PI*2,swayAmp:.1+t()*.3,base:a.position.clone(),r:c,pop:0},o.push(a),a.updateMatrix(),s.setMatrixAt(r,a.matrix)}return i.add(s),i.userData={list:o,inst:s},i.name="bubbles",i}function uS(){const t=new qt(.02,8,6),e=new Xe({color:"#eaf6ff",transparent:!0,opacity:.9}),n=new cs(t,e,14);return n.visible=!1,n.userData={t:1,vel:Array.from({length:14},()=>new E),origin:new E},n}function dS(){const i=Qe(),t=new ft,e=ue(33);for(let n=0;n<7;n++){const s=3.6+n*1.2,o=new I(new zt(.42+e()*.1,.46+e()*.1,.06,48),i.stone);o.position.set((e()-.5)*.6,He(0,s)+.03,s),o.receiveShadow=!0,o.castShadow=!0,t.add(o)}return t}function fS(i){i.fog=new bu("#bfe0ff",70,320),i.add(cS());const t=lS();i.add(t),i.add(HM());const e=GM();i.add(e),i.add(VM()),i.add(dS());const n=QM(i),s=hS();i.add(s);const o=uS();i.add(o);const r=new E(-.4,.5,-.75).normalize(),a=xw(r);i.add(a),i.add(a.userData.bed),i.add(a.userData.volume);const c=Mw(He,Qe);i.add(c);const l=Yw();l.position.copy(c.userData.top),l.position.y+=.06,l.position.z-=.3,l.rotation.y=Math.atan2(-(0-l.position.x),-(-95-l.position.z)),i.add(l);const h=bw();i.add(h);const u=Dw();i.add(u);const d=Kw();i.add(d);const p=Qw();i.add(p);const g=a2();i.add(g),eS(i);const v=Fw();i.add(v);const m=qw();i.add(m);const f=m.getObjectByName("flag");i.add(tw()),i.add(ew());const x=nw();x.position.set(0,_n,-.14),i.add(x);const _=iw();_.position.set(0,_n+.006,.16),i.add(_);const y=rw();y.position.set(-.68,_n,-.05),i.add(y);const b=aw();b.position.set(.56,_n,.12),b.rotation.y=.6,i.add(b);const M=cw();M.position.set(-.5,_n,.2),M.rotation.y=.2,i.add(M);const C=lw(.06);C.position.set(.66,_n,-.22),i.add(C);const A=uw();A.position.set(-.44,_n,-.24),A.rotation.y=.35,i.add(A);const S=dw("/os/bots.jpg");S.position.set(.45,_n,-.2),S.rotation.y=-.5,i.add(S);const w=sw();w.position.set(.05,.21,.78),w.rotation.y=.25,i.add(w);const P=new Mf("#fff3dc",2);P.position.set(-14,22,-20),P.castShadow=!0,P.shadow.mapSize.set(2048,2048),P.shadow.camera.left=-16,P.shadow.camera.right=16,P.shadow.camera.top=16,P.shadow.camera.bottom=-16,P.shadow.camera.near=1,P.shadow.camera.far=90,P.shadow.bias=-4e-4,P.shadow.normalBias=.03,P.shadow.radius=3,P.shadow.intensity=.62,i.add(P),i.add(P.target),i.add(new _M("#cfe8ff","#4f9a3a",.55));const F=new Mf("#e8f2ff",.55);F.position.set(6,8,14),i.add(F);const k=new Iu("#9cc8ff",.7,1.8,2);k.position.set(0,_n+.3,.35),i.add(k);const W=A2(i),$=I2(i),D=Z2(i),O=f2();i.add(O);const N=i.children.find(K=>K.isHemisphereLight),B=i.getObjectByName("sky").material,V=i.children.find(K=>K.isLensflare),J=new gt,et=new E(-14,22,-20).normalize();P.userData.dir=et.clone();const ht=new E(-.4,.5,-.75).normalize(),Y=new E(-.55,-.28,-.8).normalize(),q=new E(.42,.66,-.62).normalize(),at=new E(.62,-.25,-.74).normalize(),tt=(K,U,Lt)=>{const lt=Math.min(1,Math.max(0,(Lt-K)/(U-K)));return lt*lt*(3-2*lt)},vt=K=>Math.pow(Math.sin(Math.PI*Math.min(1,K*1.15)),1.4),Ct=new E,Ut=new E,Zt=[];x.traverse(K=>{K.isMesh&&K.material.userData.bezel&&!Zt.includes(K.material)&&Zt.push(K.material)});for(const K of Zt)K.userData.dayColor=K.color.clone();Vr(K=>{for(const ut of Zt)ut.color.copy(ut.userData.dayColor).lerp(J.set("#1c1f3a"),K*.92),ut.envMapIntensity=1-K*.85,ut.clearcoat=1-K*.8;Ct.lerpVectors(ht,Y,tt(0,.6,K)).normalize(),Ut.lerpVectors(at,q,tt(.4,1,K)).normalize();const U=vt(K);B.uniforms.sunDir.value.copy(Ct),B.uniforms.moonDir.value.copy(Ut),B.uniforms.dusk.value=U,g2(O,Ct,Ut,K,U),B.uniforms.night.value=tt(.15,.95,K),K<.5?P.userData.dir.lerpVectors(et,Y,tt(0,.6,K)).normalize():P.userData.dir.copy(Ut),jn("#bfe0ff","#100b26",K,i.fog.color),i.fog.color.lerp(J.set("#c9707a"),U*.45),i.fog.near=70-K*10,i.fog.far=320-K*40,jn("#fff3dc","#9fb4ff",K,P.color),P.color.lerp(J.set("#ff8a4a"),U*.75),P.intensity=(2-K*1.05)*(1-.55*U),P.shadow.intensity=.62-K*.25,jn("#cfe8ff","#5a62c0",K,N.color),jn("#4f9a3a","#1c3238",K,N.groundColor),N.intensity=.55+K*.45,jn("#e8f2ff","#c06cff",K,F.color),F.intensity=.55+K*.05,V&&(V.visible=K<.25);for(const ut of t.children)jn("#ffffff","#5a4a8c",K,ut.material.color),ut.material.color.lerp(J.set("#ffa98a"),U*.7),ut.userData.base=1-K*.45,ut.material.opacity=ut.userData.base*(ut.userData.clear??1);e.material.uniforms.night.value=K;const Lt=a.material.uniforms;jn("#2b8df0","#0c1638",K,Lt.waterColor.value),jn("#fff2d0","#4a5aa8",K,Lt.sunColor.value);const lt=a.userData.bed.material,bt=a.userData.volume.material;jn("#1a6fd6","#0a1230",K,lt.color),jn("#0b3f8a","#1a0f40",K,lt.emissive),jn("#2f8ae8","#101a44",K,bt.color)});const ot=x.getObjectByName("screen");return{forest:n,screen:ot,computer:x,sun:P,clouds:t,bubbles:s,grass:e,pop:o,glow:k,lake:a,fishes:h,sparkles:v,penguins:u,whale:d,zeppelin:p,blockchain:g,flag:f,celestial:O,alchemy:W,goldtree:$,skyisland:D,city:m,telescope:l}}const kl=new E,sp=new E,op=new E,Ol=new E,zl=new E;function pS(i,t,e,n,s){const o=n.position,r=i.skyisland&&i.skyisland.userData.dragon;if(kl.copy(s?s.position:o),r){r.userData.head.getWorldPosition(sp);const h=r.userData.body.geometry.attributes.position;op.fromBufferAttribute(h,Math.floor(h.count/2)).applyMatrix4(r.userData.body.matrixWorld)}for(const h of i.clouds.children){h.position.x+=h.userData.speed*e,h.position.x>280&&(h.position.x=-280);const u=h.userData;let d=1;if(r){Ol.subVectors(h.position,kl);const p=Ol.length(),g=h.scale.x*.45/p;for(const v of[sp,op])if(zl.subVectors(v,kl),zl.length()>p-h.scale.x*.3&&Ol.angleTo(zl)<g){d=.12;break}}u.clear=(u.clear??1)+(d-(u.clear??1))*Math.min(1,e*1.2),h.material.opacity=(u.base??1)*u.clear}const a=i.pop,c=i.bubbles.userData;for(const h of c.list){const u=h.userData;if(u.pop>0){u.pop-=e,u.pop<=0&&(h.visible=!0,h.position.y=He(u.base.x,u.base.z)+.3,h.scale.setScalar(.001));continue}h.scale.x<u.r&&h.scale.setScalar(Math.min(u.r,h.scale.x+e*.4)),h.position.y+=u.rise*e,h.position.x=u.base.x+Math.sin(t*.6+u.sway)*u.swayAmp,h.position.z=u.base.z+Math.cos(t*.45+u.sway)*u.swayAmp,h.position.y>14&&(h.position.y=He(u.base.x,u.base.z)+.3);const d=h.position.x-o.x,p=h.position.z-o.z,g=h.position.y-(o.y+.8);if(d*d+p*p+g*g<(u.r+.45)**2){h.visible=!1,u.pop=6+Math.random()*6,te.pop(),a.visible=!0,a.userData.t=0,a.userData.origin.copy(h.position);for(const v of a.userData.vel)v.set(Math.random()-.5,Math.random()-.2,Math.random()-.5).normalize().multiplyScalar(1.2+Math.random()*1.5)}}for(let h=0;h<c.list.length;h++){const u=c.list[h];u.visible?u.updateMatrix():u.matrix.makeScale(0,0,0),c.inst.setMatrixAt(h,u.matrix)}if(c.inst.instanceMatrix.needsUpdate=!0,a.visible){const h=a.userData;h.t+=e;const u=new we;h.vel.forEach((d,p)=>{u.position.copy(h.origin).addScaledVector(d,h.t).add(new E(0,-2.5*h.t*h.t,0)),u.scale.setScalar(Math.max(.01,1-h.t*1.6)),u.updateMatrix(),a.setMatrixAt(p,u.matrix)}),a.instanceMatrix.needsUpdate=!0,h.t>.7&&(a.visible=!1)}ww(i.lake,e),Cw(i.fishes,t),Uw(i.penguins,t),Jw(i.whale,t),s2(i.zeppelin,t,e),c2(i.blockchain,t),Bw(i.flag,t),v2(i.celestial,t),P2(i.alchemy,t,e,n),D2(i.goldtree,t),K2(i.skyisland,t),jw(i.telescope,t,e),nS(t),$w(i.city,t),kw(i.sparkles,t),i.grass.userData.uniforms.time.value=t,i.grass.userData.uniforms.player.value.copy(o);const l=i.sun.userData.dir;i.sun.position.set(o.x+l.x*31.4,Math.max(2,l.y*31.4),o.z+l.z*31.4),i.sun.target.position.copy(o),i.glow.intensity=(.65+Math.sin(t*7.3)*.04+Math.sin(t*1.7)*.05)*(1-ae.k*.6)}const mS=3.4,rp=14,gS=4.6,vS=10;function xS(){const i=new ft,t=new Ht({color:"#5db0ff",roughness:.04,metalness:0,transmission:.55,thickness:.5,ior:1.35,clearcoat:1,clearcoatRoughness:.02,attenuationColor:new gt("#8fd0ff"),attenuationDistance:1.6,emissive:"#1a5fc8",emissiveIntensity:.22,envMapIntensity:1.4});t.userData.solidity=.93;const e=new Xe({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1}),n=new Ht({color:"#1456b8",roughness:.2,metalness:0,clearcoat:1,transparent:!0,opacity:.25,side:fn}),s=[],o=[[0,0],[.22,0],[.3,.06],[.33,.2],[.3,.4],[.22,.56],[.12,.66],[0,.7]];for(const[x,_]of o)s.push(new st(x,_));const r=new us(s,48);r.computeVertexNormals();const a=new I(r,t);a.position.y=0,a.castShadow=!0,a.name="body",i.add(a);const c=new I(r,n);c.scale.setScalar(1.02),i.add(c);const l=new I(new qt(.11,24,16),e);l.scale.set(1,.55,.3),l.position.set(-.12,.5,.26),l.rotation.z=.5,i.add(l);const h=new I(new qt(.25,48,32),t);h.position.y=.93,h.castShadow=!0,h.name="head",i.add(h);const u=new I(new qt(.255,48,32),n);u.position.y=.93,i.add(u);const d=new I(new qt(.09,24,16),e);d.scale.set(1,.6,.3),d.position.set(-.1,1.04,.2),d.rotation.z=.6,i.add(d);const p=new I(new qt(.03,16,12),e);p.scale.set(1,1,.3),p.position.set(.1,.82,.21),i.add(p);const g=document.createElement("canvas");g.width=g.height=128;const v=g.getContext("2d"),m=v.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,"rgba(0,20,60,0.45)"),m.addColorStop(1,"rgba(0,20,60,0)"),v.fillStyle=m,v.fillRect(0,0,128,128);const f=new I(new Re(.9,.9),new Xe({map:new be(g),transparent:!0,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.y=.01,f.name="blob",i.add(f),i}function _S(i){const t=new Ht({color:"#4fa8ff",roughness:.05,clearcoat:1,transparent:!0,opacity:.8,emissive:"#1f6fd0",emissiveIntensity:.4,side:ge,depthWrite:!1}),e=new I(new Le(.3,.05,10,40),t);e.rotation.x=Math.PI/2,e.visible=!1,i.add(e);const n=new cs(new qt(.045,10,8),t,8);return n.visible=!1,i.add(n),{ring:e,drops:n,t:1,vel:Array.from({length:8},()=>new E),origin:new E}}class yS{constructor(t,e,n){this.scene=t,this.splat=_S(t),this.camera=e,this.mesh=xS(),this.mesh.position.set(0,0,9.5),this.mesh.rotation.y=Math.PI,t.add(this.mesh),this.vel=new E,this.keys=new Set,this.yaw=0,this.pitch=.32,this.walkT=0,this.enabled=!0,this.dragging=!1,this.touch=null,this.moveVec=new st,this.vy=0,this.grounded=!0,this.squash=0,window.addEventListener("keydown",o=>{this.enabled&&(o.code==="Space"&&(o.preventDefault(),this.grounded&&!o.repeat&&(this.vy=gS,this.grounded=!1,te.jump())),this.keys.add(o.code))}),window.addEventListener("keyup",o=>this.keys.delete(o.code)),this.fingers=new Map,n.addEventListener("pointerdown",o=>{if(this.enabled){if(o.pointerType==="touch"){const r=[...this.fingers.values()].some(c=>c.role==="move"),a=o.clientX<window.innerWidth*.5&&!r?"move":"look";this.fingers.set(o.pointerId,{role:a,x:o.clientX,y:o.clientY,lastX:o.clientX,lastY:o.clientY});return}this.dragging=!0,this.lastX=o.clientX,this.lastY=o.clientY}}),window.addEventListener("pointermove",o=>{const r=this.fingers.get(o.pointerId);if(r){r.role==="move"?this.moveVec.set((o.clientX-r.x)/70,(o.clientY-r.y)/70).clampLength(0,1):(this.yaw-=(o.clientX-r.lastX)*.007,this.pitch=In.clamp(this.pitch+(o.clientY-r.lastY)*.006,-.75,1.15)),r.lastX=o.clientX,r.lastY=o.clientY;return}this.dragging&&(this.yaw-=(o.clientX-this.lastX)*.005,this.pitch=In.clamp(this.pitch+(o.clientY-this.lastY)*.004,-.75,1.15),this.lastX=o.clientX,this.lastY=o.clientY)});const s=o=>{const r=this.fingers.get(o.pointerId);if(r){r.role==="move"&&this.moveVec.set(0,0),this.fingers.delete(o.pointerId);return}this.dragging=!1};window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),window.addEventListener("blur",()=>this.keys.clear())}get position(){return this.mesh.position}update(t,e){if(this.seated)return;const n=this.keys;let s=0,o=0;this.enabled&&((n.has("KeyW")||n.has("ArrowUp"))&&(o-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(o+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(s-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(s+=1),s+=this.moveVec.x,o+=this.moveVec.y);const r=Math.hypot(s,o),a=r>.05,c=new E(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),l=new E(c.z,0,-c.x),h=new E;a&&h.addScaledVector(c,-o/Math.max(1,r)).addScaledVector(l,-s/Math.max(1,r)).normalize();const u=h.clone().multiplyScalar(mS*Math.min(1,r));this.vel.lerp(u,1-Math.exp(-t*10));const d=this.mesh.position,p=d.z;d.x+=this.vel.x*t,d.z+=this.vel.z*t;const g=_w();if(g&&d.x>g.x0+.4&&d.x<g.x1-.4){const W=Math.abs(p-g.z)<1,$=g.curve.getPoint(Math.min(1,Math.max(0,(d.x-g.x0)/(g.x1-g.x0)))).y;d.y<$+1.1&&(W?d.z=Math.min(g.z+1-.3,Math.max(g.z-1+.3,d.z)):Math.abs(d.z-g.z)<1+.3&&(d.z=g.z+Math.sign(p-g.z||1)*(1+.3)))}const v=Math.hypot(d.x,d.z);v<1.25&&(d.x*=1.25/v,d.z*=1.25/v);const m=Math.hypot(d.x,d.z);m>41&&(d.x*=41/m,d.z*=41/m),sS(d);let f=Math.max(He(d.x,d.z),v<2.5?.23:-1/0);this.swimming=Fr(d.x,d.z)&&f<un.y-.35,this.swimming&&(f=un.y-.35+Math.sin(e*2.2)*.03);const x=yw(d.x,d.z);x!==null&&(d.y>x-.6||this.grounded&&!this.swimming)&&(f=Math.max(f,x),this.swimming=!1);const _=this.grounded?d.y:d.y+(this.vy-rp*t)*t,y=iS(d.x,d.z,_,this.grounded,d.y);if(this.onPad=null,y&&y.top>f&&(f=y.top,this.swimming=!1,this.onPad=y),this.grounded?(this.onPad?d.y=f:d.y+=(f-d.y)*(1-Math.exp(-t*14)),d.y-f>.6&&(this.grounded=!1)):(this.vy-=rp*t,d.y+=this.vy*t,d.y<=f&&this.vy<=0&&(d.y=f,this.grounded=!0,this.squash=1,te.land(),this.landSplat(Math.min(1,-this.vy/6)),this.vy=0,this.onPad&&this.onPad.kind==="spring"&&(this.vy=7.6,this.grounded=!1,te.jump()))),this.vel.lengthSq()>.05){let k=Math.atan2(this.vel.x,this.vel.z)-this.mesh.rotation.y;k=Math.atan2(Math.sin(k),Math.cos(k)),this.mesh.rotation.y+=k*Math.min(1,t*vS)}const b=this.vel.length();this.walkT+=t*b*3.4,this.squash=Math.max(0,this.squash-t*4);const M=Math.abs(Math.sin(this.walkT))*.06*Math.min(1,b/1.5),C=1-this.squash*.25+(this.grounded?0:.12),A=this.mesh.getObjectByName("body"),S=this.mesh.getObjectByName("head");A.scale.set(1/Math.sqrt(C),C,1/Math.sqrt(C)),A.position.y=M,S.position.y=.93*C+M+(this.grounded?0:.05);const w=Math.min(.25,b*.08);this.mesh.rotation.x=w;const P=this.mesh.getObjectByName("blob");P.position.y=-(d.y-f)+.01,P.material.opacity=In.clamp(1-(d.y-f)*.6,.2,1),this.tickSplat(t)}landSplat(t){const e=this.splat;e.t=0,e.strength=.5+t,e.origin.copy(this.mesh.position),e.ring.visible=!0,e.drops.visible=!0;for(const n of e.vel)n.set(Math.random()-.5,.8+Math.random()*.8,Math.random()-.5).normalize().multiplyScalar((1.5+Math.random()*1.5)*e.strength)}tickSplat(t){const e=this.splat;if(e.t>=.8)return;e.t+=t;const n=e.t/.8;e.ring.position.copy(e.origin),e.ring.position.y+=.02,e.ring.scale.setScalar((.4+n*2.2)*e.strength),e.ring.scale.z=.4,e.ring.material.opacity=.8*(1-n);const s=new we;e.vel.forEach((o,r)=>{const a=e.t;s.position.copy(e.origin).addScaledVector(o,a),s.position.y+=-6*a*a,s.position.y<e.origin.y+.02&&(s.position.y=e.origin.y+.02),s.scale.setScalar(Math.max(.05,1-n*.8)),s.updateMatrix(),e.drops.setMatrixAt(r,s.matrix)}),e.drops.instanceMatrix.needsUpdate=!0,e.t>=.8&&(e.ring.visible=!1,e.drops.visible=!1)}cameraPose(t){const e=this.mesh.position,n=4.2;t.position.set(e.x+Math.sin(this.yaw)*n*Math.cos(this.pitch),e.y+1.4+Math.sin(this.pitch)*n,e.z+Math.cos(this.yaw)*n*Math.cos(this.pitch));const o=Math.max(He(t.position.x,t.position.z),Fr(t.position.x,t.position.z)?un.y:-1/0)+.4;return t.position.y<o&&(t.position.y=o),t.target.set(e.x,e.y+1+Math.max(0,-this.pitch)*9,e.z),t}}const MS={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_SITE_URL:"https://stongeren.github.io/"},Y0=MS&&"/"||"/",ap={title:"desk on a hill",artist:"0xsurgeon",synth:!0};let Ye=[],Bn=0,sn=!1,is=.55,Pn=null,ko=!1;const eu=new Set;function si(){for(const i of eu)i(Fe)}function cp(i){return i==null?0:typeof i=="number"?i:String(i).split(":").map(Number).reduce((t,e)=>t*60+e,0)}function wS(i){const t=Array.isArray(i)?null:i.youtube||null,e=(Array.isArray(i)?i:i.tracks||[]).map(n=>({...n,youtube:n.youtube||t||null,start:cp(n.start),end:n.end!=null?cp(n.end):null})).filter(n=>n.youtube||n.file);return e.forEach((n,s)=>{const o=e[s+1];n.end==null&&o&&o.youtube===n.youtube&&o.start>n.start&&(n.end=o.start)}),e}const lp=i=>fetch(`${Y0}music/${i}`).then(t=>t.ok?t.json():[]).then(wS).catch(()=>[]),Cr={day:[],night:[]};let ic=document.documentElement.classList.contains("night")?"night":"day";const Ha=Promise.all([lp("playlist.json"),lp("night-playlist.json")]).then(([i,t])=>{Cr.day=i,Cr.night=t.length?t:i,Ye=Cr[ic],Bn=Ye.length?Math.floor(Math.random()*Ye.length):0,si()});let ze=null,Ga=null,nu=null,To=!1,hp=0,fc=null;function iu(){To||(To=!0,clearTimeout(fc),ko=!1,sn&&Pn==="yt"&&(j0(),Pn="synth",ou()),si())}function SS(){return Ga||(Ga=new Promise(i=>{const t=document.createElement("div");t.style.cssText="position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1";const e=document.createElement("div");e.id="yt-music",t.appendChild(e),document.body.appendChild(t),window.onYouTubeIframeAPIReady=()=>{ze=new window.YT.Player("yt-music",{width:2,height:2,playerVars:{autoplay:0,controls:0,disablekb:1,playsinline:1,rel:0},events:{onReady:()=>i(ze),onStateChange:s=>{s.data===window.YT.PlayerState.PLAYING&&(ko=!1,hp=0,clearTimeout(fc)),s.data===window.YT.PlayerState.ENDED&&sn&&Pn==="yt"&&Fe.next(),si()},onError:()=>{++hp>=3?iu():sn&&Fe.next()}}})};const n=document.createElement("script");n.src="https://www.youtube.com/iframe_api",n.onerror=iu,document.head.appendChild(n)}),Ga)}async function bS(i){ko=!0,si(),clearTimeout(fc),fc=setTimeout(()=>{sn&&Pn==="yt"&&ko&&iu()},15e3),await SS(),ze.setVolume(Math.round(is*100)),ze.loadVideoById({videoId:i.youtube,startSeconds:i.start||0,endSeconds:i.end||void 0}),ze.playVideo(),clearInterval(nu),nu=setInterval(()=>{if(!ze||Pn!=="yt")return;const t=Ye[Bn];if(sn&&t&&t.end&&ze.getCurrentTime()>=t.end-.25){Fe.next();return}si()},500)}function j0(){clearInterval(nu),ko=!1,ze&&ze.pauseVideo&&ze.pauseVideo()}let dn=null;function ES(){if(!dn)return;const i=dn;dn=null;const t=i.volume,e=performance.now(),n=()=>{const s=Math.min(1,(performance.now()-e)/900);i.volume=t*(1-s),s<1?requestAnimationFrame(n):i.pause()};n()}function TS(i){const t=new Audio(`${Y0}music/${i.file}`);dn=t,t.volume=0,t.addEventListener("ended",()=>{sn&&dn===t&&Fe.next()}),t.addEventListener("error",()=>{sn&&dn===t&&Fe.next()}),t.addEventListener("timeupdate",si),t.play().catch(()=>{});const e=performance.now(),n=()=>{if(dn!==t)return;const s=Math.min(1,(performance.now()-e)/1500);t.volume=is*s,s<1&&sn&&requestAnimationFrame(n)};n()}let pe=null,rn=null,su=null,pc=!1,go=0,Va=0;const AS=88,Bl=60/AS,Hl=[[48,55,59,62,67,71],[45,52,55,60,64,71],[41,48,52,57,60,64],[43,50,55,59,62,64]],CS=[[72,76,79,83,86,83,79,76],[69,72,76,79,83,79,76,72],[65,69,72,76,81,76,72,69],[67,71,74,79,81,79,74,71]],mc=i=>440*Math.pow(2,(i-69)/12);function RS(i,t){const e=pe.sampleRate,n=e*i,s=pe.createBuffer(2,n,e);for(let o=0;o<2;o++){const r=s.getChannelData(o);for(let a=0;a<n;a++)r[a]=(Math.random()*2-1)*Math.pow(1-a/n,t)}return s}function PS(){pe=new(window.AudioContext||window.webkitAudioContext),rn=pe.createGain(),rn.gain.value=0;const i=pe.createConvolver();i.buffer=RS(3.2,2.6);const t=pe.createGain();t.gain.value=.42;const e=pe.createGain();e.gain.value=.8,rn.connect(e).connect(pe.destination),rn.connect(i).connect(t).connect(pe.destination)}function LS(i,t,e){const n=pe.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(600,t),n.frequency.linearRampToValueAtTime(1800,t+e*.5),n.frequency.linearRampToValueAtTime(700,t+e);const s=pe.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.05,t+1.2),s.gain.setValueAtTime(.05,t+e-1),s.gain.linearRampToValueAtTime(0,t+e+.4),n.connect(s).connect(rn);for(const o of i)for(const r of[-7,6]){const a=pe.createOscillator();a.type="sawtooth",a.frequency.value=mc(o),a.detune.value=r,a.connect(n),a.start(t),a.stop(t+e+.5)}}function IS(i,t){const e=pe.createOscillator();e.type="triangle",e.frequency.value=mc(i);const n=pe.createOscillator();n.type="sine",n.frequency.value=mc(i)*2;const s=pe.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.07,t+.012),s.gain.exponentialRampToValueAtTime(8e-4,t+.9);const o=pe.createGain();o.gain.value=.25,e.connect(s),n.connect(o).connect(s),s.connect(rn),e.start(t),n.start(t),e.stop(t+1),n.stop(t+1)}function DS(i,t,e){const n=pe.createOscillator();n.type="sine",n.frequency.value=mc(i-12);const s=pe.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.09,t+.05),s.gain.setValueAtTime(.09,t+e-.2),s.gain.linearRampToValueAtTime(0,t+e),n.connect(s).connect(rn),n.start(t),n.stop(t+e+.1)}function up(){for(;go<pe.currentTime+.4;){const i=Math.floor(Va/8),t=Math.floor(i/2)%Hl.length,e=Va%8;Va%16===0&&(LS(Hl[t],go,Bl*8),DS(Hl[t][0],go,Bl*8)),i%4===3&&e>3||IS(CS[t][e],go+(e%2?.015:0)),go+=Bl/2,Va++}}function ou(){pe||PS(),pe.state==="suspended"&&pe.resume(),pc=!0,go=pe.currentTime+.1,rn.gain.cancelScheduledValues(pe.currentTime),rn.gain.setValueAtTime(rn.gain.value,pe.currentTime),rn.gain.linearRampToValueAtTime(is*1.6,pe.currentTime+2),clearInterval(su),su=setInterval(up,120),up()}function US(){pc&&(pc=!1,clearInterval(su),rn.gain.cancelScheduledValues(pe.currentTime),rn.gain.setValueAtTime(rn.gain.value,pe.currentTime),rn.gain.linearRampToValueAtTime(0,pe.currentTime+1.2))}function Z0(){j0(),ES(),US()}function Wa(i){if(Z0(),!Ye.length){Pn="synth",ou(),si();return}Bn=(i+Ye.length)%Ye.length;const t=Ye[Bn];t.youtube&&To?(Pn="synth",ou()):t.youtube?(Pn="yt",bS(t)):(Pn="file",TS(t)),si()}const Fe={get playing(){return sn},get loading(){return sn&&ko},get list(){return Ye.length&&!To?Ye:[ap]},get index(){return Ye.length&&!To?Bn:0},get track(){return Ye.length&&Pn!=="synth"?Ye[Bn]:ap},get blocked(){return To},get time(){const i=this.track;return Pn==="yt"&&ze&&ze.getCurrentTime?Math.max(0,ze.getCurrentTime()-(i.start||0)):dn?dn.currentTime:0},get duration(){const i=this.track;return Pn==="yt"&&ze&&ze.getDuration?Math.max(0,(i.end||ze.getDuration())-(i.start||0)):dn&&isFinite(dn.duration)?dn.duration:0},get volume(){return is},set volume(i){is=Math.max(0,Math.min(1,i)),ze&&ze.setVolume&&ze.setVolume(Math.round(is*100)),dn&&(dn.volume=is),pc&&rn&&rn.gain.setTargetAtTime(is*1.6,pe.currentTime,.05),si()},subscribe(i){return eu.add(i),i(this),()=>eu.delete(i)},get mode(){return ic},async playId(i){await Ha;const t=Ye.findIndex(e=>e.youtube===i);return t<0?!1:(sn&&Bn===t||(sn=!0,Wa(t)),!0)},async setMode(i){await Ha,!(i===ic||!Cr[i])&&(ic=i,Ye=Cr[i],Bn=Ye.length?Math.floor(Math.random()*Ye.length):0,sn?Wa(Bn):si())},toggle(){return sn?this.stop():this.start(),sn},async start(){await Ha,sn=!0,Wa(Bn)},async play(i){await Ha,sn=!0,Wa(i)},next(){Ye.length&&this.play(Bn+1)},prev(){Ye.length&&this.play(Bn-1)},seek(i){const t=this.track;Pn==="yt"&&ze?ze.seekTo((t.start||0)+i*this.duration,!0):dn&&this.duration&&(dn.currentTime=i*this.duration)},stop(){sn=!1,Z0(),si()}},NS={chain:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#e09a12"/></linearGradient></defs><path d="M13 24h6M29 24h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="2" y="17" width="13" height="14" rx="3" fill="url(#gH)" stroke="#fff" stroke-opacity=".85" stroke-width="1.5"/><rect x="17.5" y="14" width="13" height="20" rx="3" fill="url(#gH)" stroke="#fff" stroke-opacity=".85" stroke-width="1.5"/><rect x="33" y="17" width="13" height="14" rx="3" fill="url(#gH)" stroke="#fff" stroke-opacity=".85" stroke-width="1.5"/><path d="M20 18h8M20 22h6" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/></svg>',about:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd1ff"/><stop offset="1" stop-color="#1a6fd6"/></linearGradient></defs><circle cx="24" cy="24" r="21" fill="url(#gA)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><circle cx="24" cy="18" r="7" fill="#fff"/><path d="M10 38c2-8 8-11 14-11s12 3 14 11" fill="#fff"/><ellipse cx="24" cy="12" rx="14" ry="6" fill="#fff" opacity=".35"/></svg>',projects:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#e59a1c"/></linearGradient></defs><path d="M5 12h14l4 4h20v22a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="url(#gP)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><path d="M5 20h38v4H5z" fill="#fff" opacity=".35"/></svg>',launch:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe3f7"/></linearGradient><linearGradient id="gN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5468f0"/><stop offset="1" stop-color="#2b3fd6"/></linearGradient></defs><path d="M8 4h20l10 10v30H8z" fill="url(#gL)" stroke="#6f9ac8" stroke-width="1.5"/><path d="M28 4v10h10" fill="#a9c8ea"/><path d="M23 15c5 4 6 11 4 18h-8c-2-7-1-14 4-18z" fill="url(#gN)" stroke="#fff" stroke-width="1.2"/><circle cx="23" cy="23" r="2.4" fill="#fff"/><path d="M19 29l-4 5h5M27 29l4 5h-5" fill="#2b3fd6"/><path d="M21 34c0 3 1 5 2 7 1-2 2-4 2-7z" fill="#f0a91a"/></svg>',trace:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe3f7"/></linearGradient><linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#e8890c"/></linearGradient></defs><path d="M8 4h20l10 10v30H8z" fill="url(#gQ)" stroke="#6f9ac8" stroke-width="1.5"/><path d="M28 4v10h10" fill="#a9c8ea"/><circle cx="15" cy="22" r="3" fill="#7d55d6"/><circle cx="27" cy="28" r="3" fill="#2f6fd8"/><circle cx="17" cy="36" r="3" fill="#e8890c"/><path d="M15 22l12 6-10 8" stroke="#6f9ac8" stroke-width="1.5" fill="none"/><circle cx="33" cy="35" r="7" fill="url(#gR)" stroke="#fff" stroke-width="1.5"/><path d="M37.5 39.5l5 5" stroke="#8a5300" stroke-width="3" stroke-linecap="round"/></svg>',writeups:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe3f7"/></linearGradient></defs><path d="M10 4h20l10 10v30H10z" fill="url(#gW)" stroke="#6f9ac8" stroke-width="1.5"/><path d="M30 4v10h10" fill="#a9c8ea"/><path d="M15 22h18M15 28h18M15 34h12" stroke="#2f6fb5" stroke-width="2.2" stroke-linecap="round"/></svg>',terminal:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5260"/><stop offset="1" stop-color="#15181e"/></linearGradient></defs><rect x="4" y="8" width="40" height="32" rx="4" fill="url(#gT)" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/><path d="M11 17l7 6-7 6" stroke="#7CFF8A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 30h12" stroke="#7CFF8A" stroke-width="3" stroke-linecap="round"/></svg>',contact:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9f0a3"/><stop offset="1" stop-color="#3aa832"/></linearGradient></defs><rect x="4" y="10" width="40" height="28" rx="4" fill="url(#gC)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><path d="M6 13l18 13 18-13" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>',experience:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a27a"/><stop offset="1" stop-color="#7a4f2a"/></linearGradient></defs><rect x="4" y="14" width="40" height="26" rx="4" fill="url(#gE)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><path d="M17 14v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M4 24h40" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><rect x="20" y="21" width="8" height="6" rx="1.5" fill="#fff"/></svg>',skills:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9f0a3"/><stop offset="1" stop-color="#2f9a2c"/></linearGradient></defs><path d="M24 4l17 6v12c0 11-7 18-17 22C14 40 7 33 7 22V10z" fill="url(#gK)" stroke="#fff" stroke-opacity=".85" stroke-width="1.5"/><path d="M16 24l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="24" cy="12" rx="12" ry="4" fill="#fff" opacity=".35"/></svg>',passion:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd1ff"/><stop offset="1" stop-color="#1a4fb6"/></linearGradient></defs><rect x="6" y="6" width="15" height="15" rx="3" fill="url(#gB)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><rect x="27" y="6" width="15" height="15" rx="3" fill="url(#gB)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><rect x="6" y="27" width="15" height="15" rx="3" fill="url(#gB)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><rect x="27" y="27" width="15" height="15" rx="3" fill="#ff9a3c" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><path d="M21 13h6M13 21v6M34 21v6M21 34h6" stroke="#fff" stroke-width="2.5"/></svg>',secrets:'<svg viewBox="0 0 48 48"><defs><radialGradient id="gS" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#e8fbff"/><stop offset=".6" stop-color="#5fb3ff"/><stop offset="1" stop-color="#1a5fc8"/></radialGradient></defs><circle cx="20" cy="20" r="14" fill="url(#gS)" stroke="#fff" stroke-width="2"/><path d="M30 30l12 12" stroke="#9aa3b0" stroke-width="6" stroke-linecap="round"/><path d="M30 30l12 12" stroke="#eef3f8" stroke-width="3" stroke-linecap="round"/><ellipse cx="16" cy="14" rx="6" ry="3.5" fill="#fff" opacity=".7"/></svg>',inbox:'<svg viewBox="0 0 48 48"><defs><linearGradient id="gI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd38a"/><stop offset="1" stop-color="#ff8c2a"/></linearGradient></defs><rect x="4" y="10" width="40" height="28" rx="4" fill="url(#gI)" stroke="#fff" stroke-opacity=".85" stroke-width="1.5"/><path d="M6 13l18 13 18-13" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 2l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" fill="#fff3b0" stroke="#e0a020" stroke-width="1" transform="translate(10 -1) scale(.55)"/></svg>',player:'<svg viewBox="0 0 48 48"><defs><radialGradient id="gM" cx="50%" cy="35%" r="65%"><stop offset="0" stop-color="#9fdcff"/><stop offset="0.6" stop-color="#2a86ea"/><stop offset="1" stop-color="#0b3f9c"/></radialGradient></defs><circle cx="24" cy="24" r="21" fill="url(#gM)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><path d="M19 15l14 9-14 9z" fill="#fff"/><ellipse cx="24" cy="13" rx="13" ry="6" fill="#fff" opacity=".35"/></svg>',leave:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#e9eef5" stroke="#9fb3c8" stroke-width="1.5"/><path d="M28 14l-10 10 10 10" fill="none" stroke="#2f6fb5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'};let FS=0;function zn(i){const t=++FS;return NS[i].replace(/id="(g[A-Z])"/g,(e,n)=>`id="${n}${t}"`).replace(/url\(#(g[A-Z])\)/g,(e,n)=>`url(#${n}${t})`)}const dp='<svg class="logo-orb" viewBox="0 0 64 64"><defs><radialGradient id="lgA" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="#9fdcff"/><stop offset="0.55" stop-color="#2a86ea"/><stop offset="1" stop-color="#0b3f9c"/></radialGradient><linearGradient id="lgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#lgA)"/><ellipse cx="32" cy="20" rx="20" ry="11" fill="url(#lgB)"/><text x="32" y="43" text-anchor="middle" font-family="Silkscreen, monospace" font-size="24" fill="#fff">0x</text></svg>',fp='<svg class="nl-flag" viewBox="0 0 9 6" aria-label="Dutch flag"><rect width="9" height="2" fill="#ae1c28"/><rect y="2" width="9" height="2" fill="#fff"/><rect y="4" width="9" height="2" fill="#21468b"/></svg>',Xa={about:{title:"About me",w:860,h:640},experience:{title:"Experience",w:1040,h:690},projects:{title:"Projects",w:780,h:540},skills:{title:"Skills",w:820,h:690},passion:{title:"Passion",w:680,h:560},chain:{title:"Chain Watch",w:980,h:640},writeups:{title:"Writing",w:580,h:480},terminal:{title:"Command Prompt",w:640,h:400},player:{title:"Media Player",w:540,h:720},secrets:{title:"Secrets",w:560,h:700},inbox:{title:"Phish or Not",w:700,h:560},contact:{title:"Contact",w:480,h:330}};function Ue(i){const t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild}function Ji(i){return i.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t])}function kS({onExit:i}){const t=Ue(`<div class="os">
    <div class="boot"><pre class="boot-log"></pre></div>
    <div class="login hidden">
      <div class="login-top"></div>
      <div class="login-main">
        <div class="login-left">
          <div class="logo">${dp}<span class="logo-word">surgeon<b>OS</b></span></div>
          <div class="login-msg">To begin, click your user name</div>
        </div>
        <div class="login-divider"></div>
        <div class="login-right">
          <div class="login-title">Welcome</div>
          <button class="login-user">
            <span class="login-avatar">${zn("about")}</span>
            <span class="login-name">${Xn.handle}<small>${Xn.title}</small></span>
          </button>
        </div>
      </div>
      <div class="login-bottom"><span class="login-off">${zn("leave")}<i>Leave desk</i></span><span class="login-tip">After you log on, you can look through my projects, read about me and poke at the terminal.</span></div>
    </div>
    <div class="desktop hidden">
      <div class="wallpaper"><div class="wp-sun"></div><div class="wp-hill"></div><div class="wp-b b1"></div><div class="wp-b b2"></div><div class="wp-b b3"></div></div>
      <div class="icons"></div>
      <div class="windows"></div>
      <div class="startmenu hidden">
        <div class="sm-user">${zn("about")}<div><b>${Xn.handle}</b><small>${Xn.title}</small></div></div>
        <div class="sm-list"></div>
        <div class="sm-foot"><button class="sm-leave">${zn("leave")}<span>Leave desk</span></button></div>
      </div>
      <div class="taskbar">
        <button class="start"><span>0x</span></button>
        <div class="tasks"></div>
        <div class="tray"><span class="lang" title="Dutch, based in the Netherlands">${fp}NL</span><span class="clock">00:00</span></div>
      </div>
    </div>
  </div>`),e=t.querySelector(".boot"),n=t.querySelector(".login"),s=t.querySelector(".desktop"),o=t.querySelector(".icons"),r=t.querySelector(".windows"),a=t.querySelector(".tasks"),c=t.querySelector(".startmenu"),l=t.querySelector(".sm-list");let h=!1,u="off",d=10;const p=new Map;po.articles.forEach((D,O)=>{const N=D.kind==="Hackathon"?"launch":"trace",B=O===0?'<span class="icon-badge">new</span>':"",V=Ue(`<a class="icon icon-new" href="${D.url}" target="_blank" rel="noopener" title="${D.title.replace(/"/g,"&quot;")}"><span class="icon-img">${zn(N)}</span><span class="icon-label">${D.short}</span>${B}</a>`);V.addEventListener("click",()=>te.click()),o.appendChild(V);const J=Ue(`<a class="sm-item" href="${D.url}" target="_blank" rel="noopener">${zn(N)}<span>${D.short}${O===0?" (new)":""}</span></a>`);l.appendChild(J)});const g=["about","experience","projects","skills","chain","passion","writeups","player","inbox","secrets","terminal","contact"];for(const D of g){const O=Ue(`<button class="icon" data-app="${D}"><span class="icon-img">${zn(D)}</span><span class="icon-label">${Xa[D].title}</span></button>`);O.addEventListener("click",()=>{o.querySelectorAll(".icon").forEach(B=>B.classList.remove("sel")),O.classList.add("sel"),f(D)}),o.appendChild(O);const N=Ue(`<button class="sm-item">${zn(D)}<span>${Xa[D].title}</span></button>`);N.addEventListener("click",()=>{v(!1),f(D)}),l.appendChild(N)}t.querySelector(".start").addEventListener("click",()=>{te.click(),v()}),t.querySelector(".sm-leave").addEventListener("click",()=>{v(!1),i()}),t.querySelector(".login-off").addEventListener("click",()=>i()),s.addEventListener("pointerdown",D=>{!D.target.closest(".startmenu")&&!D.target.closest(".start")&&v(!1),D.target.closest(".icon")||o.querySelectorAll(".icon").forEach(O=>O.classList.remove("sel"))});function v(D){const O=D===void 0?c.classList.contains("hidden"):D;c.classList.toggle("hidden",!O)}function m(){const D=new Date;t.querySelector(".clock").textContent=`${String(D.getHours()).padStart(2,"0")}:${String(D.getMinutes()).padStart(2,"0")}`}m(),setInterval(m,1e4);function f(D){if(p.has(D)){const V=p.get(D);V.el.classList.remove("min"),_(V);return}const O=Xa[D],N=p.size,B={id:D,el:Ue(`<div class="win" style="width:${O.w}px;height:${O.h}px;left:${120+N*36}px;top:${24+N*26}px">
      <div class="titlebar"><span class="t-icon">${zn(D)}</span><span class="t-title">${O.title}</span>
        <span class="t-btns"><button class="t-min" title="Minimize"><i></i></button><button class="t-max" title="Maximize"><i></i></button><button class="t-close" title="Close"><i></i></button></span></div>
      <div class="content"></div></div>`)};B.el.querySelector(".content").appendChild(M(D,B)),B.el.querySelector(".t-close").addEventListener("click",()=>x(D)),B.el.querySelector(".t-min").addEventListener("click",()=>{B.el.classList.add("min"),te.click()}),B.el.querySelector(".t-max").addEventListener("click",()=>{B.el.classList.toggle("max"),te.click()}),B.el.addEventListener("pointerdown",()=>_(B)),y(B),r.appendChild(B.el),B.task=Ue(`<button class="task">${zn(D)}<span>${O.title}</span></button>`),B.task.addEventListener("click",()=>{B.el.classList.contains("min")?(B.el.classList.remove("min"),_(B)):B.el.classList.contains("active")?B.el.classList.add("min"):_(B)}),a.appendChild(B.task),p.set(D,B),_(B),te.open(),requestAnimationFrame(()=>B.el.classList.add("in")),D==="terminal"&&setTimeout(()=>{var V;return(V=B.el.querySelector(".term-in"))==null?void 0:V.focus({preventScroll:!0})},50)}function x(D){const O=p.get(D);O&&(O.el.classList.remove("in"),O.onClose&&O.onClose(),setTimeout(()=>{O.el.remove(),O.task.remove()},160),p.delete(D),te.close())}function _(D){D.el.style.zIndex=++d,p.forEach(O=>{O.el.classList.toggle("active",O===D),O.task.classList.toggle("active",O===D)})}function y(D){const O=D.el.querySelector(".titlebar");let N,B,V,J,et=!1;O.addEventListener("pointerdown",ht=>{ht.target.closest("button")||D.el.classList.contains("max")||(et=!0,N=ht.clientX,B=ht.clientY,V=D.el.offsetLeft,J=D.el.offsetTop,O.setPointerCapture(ht.pointerId))}),O.addEventListener("pointermove",ht=>{if(!et)return;const Y=b();D.el.style.left=`${V+(ht.clientX-N)/Y}px`,D.el.style.top=`${Math.max(0,J+(ht.clientY-B)/Y)}px`}),O.addEventListener("pointerup",()=>{et=!1}),O.addEventListener("dblclick",()=>D.el.classList.toggle("max"))}function b(){return t.getBoundingClientRect().width/1280||1}function M(D,O){if(D==="about")return Ue(`<div class="pane about">
      <div class="about-head">${zn("about")}<div><h1>${Xn.name}</h1><p>${Xn.title}</p></div></div>
      <div class="status-card"><div><span>Looking for</span><b>${Zr.looking}</b></div><div><span>Focus</span><b>${Zr.focus}</b></div><div><span>Where</span><b class="where">${fp}${Zr.where}</b></div><div class="latest-win"><span>Latest win</span><b>${Zr.latest}</b></div></div>
      ${Sm.map(N=>`<p>${N}</p>`).join("")}
      <div class="about-foot">${sd.map(N=>`<a href="${N.url}" target="_blank" rel="noopener">${N.label}</a>`).join("")}</div>
    </div>`);if(D==="experience")return Ue(`<div class="pane experience">
      <h1>Where I have been</h1>
      <div class="award"><img src="/${qo.photo}" alt="${qo.alt}"><div><span class="award-tag">Award</span><b>${qo.title}</b><span>${qo.where}</span><p>${qo.note}</p></div></div>
      <div class="timeline">${bm.map(N=>`<div class="tl-item"><div class="tl-when">${N.when}</div><div class="tl-body"><b>${N.what}</b><span>${N.where}</span><p>${N.note}</p></div></div>`).join("")}</div>
    </div>`);if(D==="skills")return Ue(`<div class="pane skills">
      <h1>What I work with</h1>
      <div class="skill-grid">${Em.map(N=>`<div class="skill-group"><b>${N.group}</b><ul>${N.items.map(B=>`<li>${Ji(B)}</li>`).join("")}</ul></div>`).join("")}</div>
      <div class="labs"><b>${Bc.platform}</b>${Bc.facts.map(N=>`<span>${N}</span>`).join("")}<a class="btn" href="${Bc.url}" target="_blank" rel="noopener">Open profile</a></div>
    </div>`);if(D==="passion")return Ue(`<div class="pane passion">
      <h1>What keeps me up</h1>
      <div class="cards">${Tm.map(N=>`<div class="card"><b>${N.title}</b><p>${N.text}</p></div>`).join("")}</div>
    </div>`);if(D==="projects"){const N=Ue('<div class="pane projects"><div class="p-list"></div><div class="p-detail"></div></div>'),B=N.querySelector(".p-list"),V=N.querySelector(".p-detail"),J=et=>{B.querySelectorAll(".p-item").forEach(ht=>ht.classList.toggle("sel",ht.dataset.id===et.id)),V.innerHTML=`<h1>${et.name}</h1><div class="p-meta"><span>${et.tag}</span><span>${et.year}</span><span class="p-status">${et.status}</span></div>
          ${et.body.map(ht=>`<p>${ht}</p>`).join("")}
          <div class="p-stack">${et.stack}</div>
          ${et.url?`<a class="btn" href="${et.url}" target="_blank" rel="noopener">${et.urlLabel||"Open on GitHub"}</a>`:""}`};for(const et of Hc){const ht=Ue(`<button class="p-item" data-id="${et.id}">${zn("projects")}<span><b>${et.name}</b><small>${et.short}</small></span></button>`);ht.addEventListener("click",()=>{te.click(),J(et)}),B.appendChild(ht)}return J(Hc[0]),N}return D==="writeups"?Ue(`<div class="pane writeups">
      <h1>Published</h1>
      <div class="articles">${po.articles.map(N=>`<a class="article" href="${N.url}" target="_blank" rel="noopener"><span class="a-date">${N.kind} &middot; ${N.date}</span><b>${N.title}</b><span class="a-go">Read it</span></a>`).join("")}</div>
      <h1>Road to crypto security</h1><p>${po.intro}</p>
      <ol>${po.episodes.map(N=>`<li>${N}</li>`).join("")}</ol>
      <p class="note">${po.note}</p>
    </div>`):D==="contact"?Ue(`<div class="pane contact">
      <p>No form, no inbox to leak. Find me here:</p>
      <div class="c-links">${sd.map(N=>`<a href="${N.url}" target="_blank" rel="noopener"><b>${N.label}</b><span>${N.text}</span></a>`).join("")}</div>
    </div>`):D==="terminal"?P():D==="player"?C(O):D==="chain"?A():D==="secrets"?S(O):D==="inbox"?w():Ue('<div class="pane"></div>')}function C(D){const O=Ue(`<div class="pane mp">
      <div class="mp-top">
        <div class="mp-art">${dp}</div>
        <div class="mp-now"><div class="mp-title">-</div><div class="mp-artist">-</div>
          <div class="mp-bar"><div class="mp-fill"></div></div>
          <div class="mp-time"><span class="mp-cur">0:00</span><span class="mp-dur">0:00</span></div>
        </div>
      </div>
      <div class="mp-ctl">
        <button class="mp-prev" title="Previous"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5l-11 7 11 7z"/></svg></button>
        <button class="mp-play" title="Play"><svg class="i-play" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg><svg class="i-pause" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button>
        <button class="mp-next" title="Next"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/></svg></button>
        <div class="mp-vol"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8a5 5 0 0 1 0 8" fill="none" stroke="currentColor" stroke-width="2"/></svg><input class="mp-volume" type="range" min="0" max="100" value="${Math.round(Fe.volume*100)}" /></div>
      </div>
      <ol class="mp-list"></ol>
    </div>`),N=et=>`${Math.floor(et/60)}:${String(Math.floor(et%60)).padStart(2,"0")}`,B=O.querySelector(".mp-list"),V=et=>{const ht=et.track;O.querySelector(".mp-title").textContent=ht.title;const Y=O.querySelector(".mp-art"),q=ht.youtube?`https://i.ytimg.com/vi/${ht.youtube}/hqdefault.jpg`:"";Y.dataset.thumb!==q&&(Y.dataset.thumb=q,Y.style.backgroundImage=q?`url(${q})`:"",Y.classList.toggle("has-art",!!q)),O.querySelector(".mp-artist").textContent=ht.artist,O.querySelector(".mp-fill").style.width=`${et.duration?et.time/et.duration*100:et.playing&&ht.synth?100:0}%`,O.querySelector(".mp-cur").textContent=N(et.time),O.querySelector(".mp-dur").textContent=et.duration?N(et.duration):ht.synth?"live":"0:00",O.classList.toggle("playing",et.playing),B.children.length!==et.list.length&&(B.innerHTML="",et.list.forEach((at,tt)=>{const vt=Ue(`<li><span class="mp-n">${String(tt+1).padStart(2,"0")}</span><span class="mp-t">${Ji(at.title)}</span><span class="mp-a">${Ji(at.artist)}</span></li>`);vt.addEventListener("click",()=>{te.click(),Fe.play(tt)}),B.appendChild(vt)})),[...B.children].forEach((at,tt)=>at.classList.toggle("on",tt===et.index&&et.playing))},J=Fe.subscribe(V);return D.onClose=J,O.querySelector(".mp-play").addEventListener("click",()=>{te.click(),Fe.toggle()}),O.querySelector(".mp-prev").addEventListener("click",()=>{te.click(),Fe.prev()}),O.querySelector(".mp-next").addEventListener("click",()=>{te.click(),Fe.next()}),O.querySelector(".mp-bar").addEventListener("click",et=>{const ht=et.currentTarget.getBoundingClientRect();Fe.seek((et.clientX-ht.left)/ht.width)}),O.querySelector(".mp-volume").addEventListener("input",et=>{Fe.volume=et.target.value/100}),O}function A(){const D=$o.filter(V=>V.start==="person").length,O=Ue(`<div class="pane chain">
      <h1>Chain Watch</h1>
      <p class="note">The biggest crypto hacks, one block each. Pick a block: how it started, and where I would have looked for it in the logs.</p>
      <div class="chain-row">${$o.map((V,J)=>`${J?'<span class="chain-link"></span>':""}<button class="block ${V.start}" data-i="${J}"><span class="b-year">${V.date.slice(-4)}</span><b>${V.name}</b><span class="b-amt">${V.amount}</span></button>`).join("")}</div>
      <div class="chain-detail"></div>
      <p class="chain-foot"><b>${D} of ${$o.length} started with a person, not a bug.</b> That is why I want to work on detection, not only on code. Amounts: rekt.news leaderboard; Coinbase: its own filing.</p>
    </div>`),N=O.querySelector(".chain-detail"),B=V=>{const J=$o[V];O.querySelectorAll(".block").forEach(et=>et.classList.toggle("sel",+et.dataset.i===V)),N.innerHTML=`<div class="cd-head"><h2>${J.name}</h2><span>${J.date}</span><span>${J.amount}</span><span class="cd-start ${J.start}">Started with ${J.start==="person"?"a person":"a bug"}: ${J.how.toLowerCase()}</span></div>
        <div class="cd-cols"><div><b>What happened</b><p>${J.story}</p></div><div class="cd-look"><b>Where I would look</b><p>${J.look}</p></div></div>`,te.click&&te.click()};return O.querySelectorAll(".block").forEach(V=>V.addEventListener("click",()=>B(+V.dataset.i))),B($o.length-1),O}function S(D){const O=Ue('<div class="pane secrets"><h1>Secrets</h1><p class="note">Ten things are hidden in the city. Walk onto the bridge, look through the telescope (E) and hold one in the middle of the lens.</p><ol class="sec-list"></ol><h1 class="ctf-h">Flags</h1><p class="note">Three flags hide on this computer. Open the terminal and type <b>cat challenges.txt</b>.</p><ol class="flag-list"></ol><h1 class="ctf-h">Easter eggs</h1><p class="note">Two small nods to two favourite series. They are out in the world, not on this computer.</p><ol class="egg-list"></ol></div>'),N=()=>{const B=Dc();O.querySelector(".sec-list").innerHTML=ki.map((et,ht)=>`<li class="${B.has(ht)?"got":""}">${B.has(ht)?et:"? ? ?"}</li>`).join("");const V=S2();O.querySelector(".flag-list").innerHTML=["The hidden note","The brute force that worked","The poisoned address"].map((et,ht)=>`<li class="${V.has(ht)?"got":""}">${V.has(ht)?et:"? ? ?"}</li>`).join("");const J=B0();O.querySelector(".egg-list").innerHTML=y2.map((et,ht)=>`<li class="${J.has(ht)?"got":""}">${J.has(ht)?et:"? ? ? <small>"+M2[ht]+"</small>"}</li>`).join("")};return N(),D.onClose=x2(N),O}function w(D){const O=Ue('<div class="pane inbox"></div>');let N=[],B=0,V=0;const J=()=>{N=qf.map((ht,Y)=>Y).sort(()=>Math.random()-.5),B=0,V=0,et()},et=()=>{if(B>=N.length){E2(V),O.innerHTML=`<div class="ib-end"><h1>${V} out of ${N.length}</h1><p>${V===N.length?"Clean sweep. You would make a good L1.":V>=N.length-2?"Solid. The ones you missed are the ones that work on busy people.":"Phishing works because it is good at it. Read the tells and try again."}</p><p class="note">Best so far: ${G0()} / ${N.length}</p><button class="btn ib-again">Play again</button></div>`,O.querySelector(".ib-again").addEventListener("click",()=>{te.click(),J()});return}const ht=qf[N[B]];O.innerHTML=`<div class="ib-top"><span>Mail ${B+1} of ${N.length}</span><span>Score ${V}</span></div>
        <div class="ib-mail"><div class="ib-from"><b>${Ji(ht.from)}</b> &lt;${Ji(ht.addr)}&gt;</div><div class="ib-subj">${Ji(ht.subject)}</div><div class="ib-body">${Ji(ht.body).replace(/\n/g,"<br>")}</div></div>
        <div class="ib-actions"><button class="btn ib-phish">Report phish</button><button class="btn ib-legit">Looks legit</button></div>
        <div class="ib-verdict hidden"></div>`;const Y=q=>{const at=q===ht.phish;at?(V++,te.open()):te.error();const tt=O.querySelector(".ib-verdict");tt.classList.remove("hidden"),tt.classList.toggle("right",at),tt.innerHTML=`<b>${at?"Right":"Not this time"}: ${ht.phish?"phishing":"legitimate"}.</b> ${Ji(ht.tell)} <button class="btn ib-next">Next</button>`,O.querySelectorAll(".ib-actions button").forEach(vt=>{vt.disabled=!0}),tt.querySelector(".ib-next").addEventListener("click",()=>{te.click(),B++,et()})};O.querySelector(".ib-phish").addEventListener("click",()=>Y(!0)),O.querySelector(".ib-legit").addEventListener("click",()=>Y(!1))};return J(),O}function P(D){const O=Ue(`<div class="pane term"><div class="term-out"></div><div class="term-line"><span class="term-ps">C:\\Users\\${Xn.handle}&gt;</span><input class="term-in" spellcheck="false" autocomplete="off" /></div></div>`),N=O.querySelector(".term-out"),B=O.querySelector(".term-in"),V=(q,at="")=>{const tt=document.createElement("div");tt.className=at,tt.textContent=q,N.appendChild(tt),N.scrollTop=N.scrollHeight};V("SURGEON OS [Version 1.0.2007]"),V("(c) 0xsurgeon. Type help."),V("");const J={help:()=>["help        this list","whoami      who is behind this desk","projects    list projects","open <app>  about | experience | projects | skills | chain | passion | writeups | player | contact","hire        why you should","ls [-a]     list files","cat <file>  read a file","grep, sort, uniq -c, wc -l, head, awk, base64 -d  and pipes","submit <flag>  hand in a CTF flag (cat challenges.txt)","neofetch    system info","clear       clear screen","exit        leave the desk"].forEach(q=>V(q)),whoami:()=>V(`${Xn.handle} - ${Xn.name}, ${Xn.title}`),projects:()=>Hc.forEach(q=>V(`${q.name.padEnd(26)} ${q.tag.padEnd(24)} ${q.status}`)),submit:q=>{const at=b2(q);at.ok?V(at.fresh?`correct: ${at.name}. ${at.count}/${at.total} flags.`:`already have that one. ${at.count}/${at.total} flags.`):(te.error(),V("wrong flag. keep digging.","err"))},open:q=>Xa[q]?f(q):V(`open: unknown app "${q||""}"`,"err"),hire:()=>od["hire.txt"].split(`
`).forEach(q=>V(q)),uname:()=>V("Linux desk 6.12.4-surgeon #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux"),dmesg:()=>Gc.forEach((q,at)=>V(`[${(at*.137).toFixed(6).padStart(12)}] ${q}`)),clear:()=>{N.innerHTML=""},neofetch:()=>["      ____        OS: SURGEON OS 1.0 (Aero edition)","     / __ \\__  __ Host: desk on a hill","    / / / / |/_/ Shell: cmd","   / /_/ />  <   Resolution: 1280x800","   \\____/_/|_|   Uptime: since you sat down","                 Theme: blue sky, glass, bubbles"].forEach(q=>V(q)),exit:()=>i(),leave:()=>i(),sudo:()=>{te.error(),V("nice try.","err")}},et={...od,...w2},ht=q=>et[q]??Wf[q]??null,Y={ls:q=>[...Object.keys(et),...q.includes("-a")?Object.keys(Wf):[]].sort(),cat:(q,at)=>{if(!q.length)return at;const tt=ht(q[0]);if(tt==null)throw new Error(`cat: ${q[0]}: no such file`);return tt.split(`
`)},grep:(q,at)=>{const tt=q[0]==="-v",vt=tt?q.slice(1):q,Ct=(vt[0]||"").toLowerCase();return(vt[1]?(ht(vt[1])??"").split(`
`):at).filter(Zt=>Zt.toLowerCase().includes(Ct)!==tt)},sort:(q,at)=>[...at].sort(),uniq:(q,at)=>{const tt=[];for(const vt of at){const Ct=tt[tt.length-1];Ct&&Ct.l===vt?Ct.n++:tt.push({l:vt,n:1})}return tt.map(vt=>q.includes("-c")?`${String(vt.n).padStart(4)} ${vt.l}`:vt.l)},wc:(q,at)=>[String(at.length)],head:(q,at)=>at.slice(0,Number(q[1]||10)),base64:(q,at)=>{if(!q.includes("-d"))throw new Error("base64: only -d is supported here");const tt=q.filter(vt=>vt!=="-d").join("")||at.join("");try{return[atob(tt.trim())]}catch{throw new Error("base64: invalid input")}},awk:(q,at)=>{const tt=/^'?\{print \$(\d+)\}'?$/.exec(q.join(" "));if(!tt)throw new Error("awk: only '{print $N}' is supported here");const vt=Number(tt[1]);return at.map(Ct=>Ct.trim().split(/\s+/)[vt-1]||"")}};return B.addEventListener("keydown",q=>{if(q.stopPropagation(),q.key==="Escape"){i();return}if(q.key!=="Enter"){te.key();return}const at=B.value.trim();if(B.value="",V(`C:\\Users\\${Xn.handle}>${at}`,"echo"),!at)return;const tt=at.split("|").map(Ct=>Ct.trim().split(/\s+/)),vt=tt[0][0].toLowerCase();if(tt.length===1&&J[vt]){J[vt](tt[0].slice(1).join(" ")),V("");return}try{let Ct=[];for(const[Ut,...Zt]of tt){const ot=Y[Ut.toLowerCase()];if(!ot)throw new Error(`'${Ut}' is not recognized as an internal or external command.`);Ct=ot(Zt,Ct)}Ct.forEach(Ut=>V(Ut))}catch(Ct){te.error(),V(Ct.message,"err")}V("")}),O.addEventListener("click",()=>B.focus({preventScroll:!0})),O}function F(){u="login",e.classList.add("hidden"),n.classList.remove("hidden")}function k(){u!=="login"&&n.classList.contains("hidden")||u!=="desktop"&&(u="desktop",te.startup(),s.classList.remove("hidden"),requestAnimationFrame(()=>{s.classList.add("in"),n.classList.add("out")}),setTimeout(()=>n.classList.add("hidden"),650))}t.querySelector(".login-user").addEventListener("click",k),window.addEventListener("keydown",D=>{h&&u==="login"&&D.code!=="Escape"&&k()});function W(){const D=t.querySelector(".boot-log");D.textContent="";let O=0,N=0;const B=J=>{D.textContent+=J+`
`,e.scrollTop=e.scrollHeight},V=()=>{if(O<Gc.length){N+=.02+Math.random()*.09,B(`[${N.toFixed(6).padStart(12)}] ${Gc[O++]}`),setTimeout(V,18+Math.random()*55+(O===12||O===24?260:0));return}setTimeout(()=>B(`
Arch Linux 6.12.4-surgeon (tty1)
`),300),setTimeout(()=>B("desk login: "),700),$(D,"surgeon",1e3,()=>{B(""),setTimeout(()=>B("Password: "),300),setTimeout(()=>B(""),900),setTimeout(()=>B("Last login: Sun Jul 22 09:41:07 2007 on tty1"),1100),setTimeout(()=>B("[surgeon@desk ~]$ "),1500),$(D,"startx",1900,()=>{B(""),setTimeout(F,500)})})};V()}function $(D,O,N,B){let V=0;setTimeout(function J(){D.textContent+=O[V++],e.scrollTop=e.scrollHeight,V<O.length?setTimeout(J,60+Math.random()*90):B()},N)}return{element:t,boot(){u="boot",e.classList.remove("hidden"),W()},resume(){F()},focus(){h=!0,t.classList.add("focused")},blur(){h=!1,t.classList.remove("focused"),v(!1)}}}const Oo=[{name:"high",maxPixels:36e5,ratio:1.5,samples:4,grass:1,shadow:2048,shadowEvery:1,waterEvery:2,bloomHalf:!1},{name:"medium",maxPixels:24e5,ratio:1,samples:2,grass:.7,shadow:1024,shadowEvery:2,waterEvery:3,bloomHalf:!1},{name:"low",maxPixels:15e5,ratio:1,samples:2,grass:.5,shadow:1024,shadowEvery:3,waterEvery:4,bloomHalf:!0}];function K0(i){try{const t=i.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER))}catch{return""}}const OS=i=>/swiftshader|llvmpipe|software|basic render/i.test(K0(i));function zS(i){const t=new URLSearchParams(location.search).get("quality"),e=Oo.findIndex(r=>r.name===t);if(e>=0)return{level:e,forced:!0};const n=K0(i);if(/swiftshader|llvmpipe|software|basic render/i.test(n))return{level:2,forced:!1};const s=matchMedia("(pointer: coarse)").matches,o=/intel|hd graphics|uhd|iris|mali|adreno|powervr|apple gpu|videocore/i.test(n)||(navigator.hardwareConcurrency||8)<=4;return{level:s?2:o?1:0,forced:!1}}function BS(i,{target:t=48,window:e=2.5,settle:n=2}={}){let s=0,o=0,r=n,a=!1;return{start(){a=!0,s=0,o=0,r=n},tick(c){if(!a||document.hidden)return;if(c>.25){s=0,o=0;return}if(r>0){r-=c;return}if(s+=c,o++,s<e)return;const l=o/s;s=0,o=0,l<t&&i(l)&&(r=n)}}}const vo=1,sc=.7,Cn=[1400,980],fo=70;function pp(i,t,e){const n=t.split(" "),s=[];let o="";for(const r of n){const a=o?o+" "+r:r;i.measureText(a).width>e&&o?(s.push(o),o=r):o=a}return o&&s.push(o),s}function HS(i,t){const e=document.createElement("canvas");e.width=i.naturalWidth,e.height=i.naturalHeight;const n=e.getContext("2d");return n.drawImage(i,0,0),n.globalCompositeOperation="source-in",n.fillStyle=t,n.fillRect(0,0,e.width,e.height),e}function GS(i,t){const e=Qe(),n=new ft;n.name="writing-board";for(const b of[-1,1]){const M=new I(new zt(.016,.016,1.62,16),e.chrome);M.position.set(b*(vo/2-.06),.81,-.03),M.castShadow=!0,n.add(M);const C=new I(new ve(.09,.03,.34,3,.012),e.white);C.position.set(b*(vo/2-.06),.015,-.03),C.castShadow=!0,C.receiveShadow=!0,n.add(C)}const s=1.2,o=new I(new ve(vo+.06,sc+.06,.04,5,.02),e.white);o.position.set(0,s,0),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const r=new I(new ve(vo+.02,.012,.03,2,.006),new mt({color:"#7fd0ff",emissive:"#3aa8ff",emissiveIntensity:1.6}));r.position.set(0,s-sc/2-.045,.01),n.add(r);const a=document.createElement("canvas");a.width=Cn[0],a.height=Cn[1];const c=a.getContext("2d"),l=new be(a);l.colorSpace=se,l.anisotropy=8;const h=new I(new Re(vo,sc),new Xe({map:l,toneMapped:!1,color:"#f6f6f6"}));h.position.set(0,s,.0205),h.name="board-face",n.add(h);const u=Math.max(1,i.length),d=250,p=50,g=(Cn[0]-fo*2-p*(u-1))/u,v=Cn[1]-d-fo,m=i.map((b,M)=>({a:b,x:fo+M*(g+p),y:d,w:g,h:v,tilt:M%2?.012:-.01})),f=[];for(const b of["logo-mollie.png","logo-openai.png"]){const M=new Image;M.onload=()=>{f.push({f:b,c:HS(M,"#16181d")}),_(x)},M.src=t+"writeups/launch-day/"+b}let x=-1;function _(b){c.fillStyle="#f7f8fa",c.fillRect(0,0,Cn[0],Cn[1]),c.strokeStyle="rgba(31,127,232,0.06)",c.lineWidth=2;for(let M=0;M<Cn[0];M+=70)c.beginPath(),c.moveTo(M,0),c.lineTo(M,Cn[1]),c.stroke();for(let M=0;M<Cn[1];M+=70)c.beginPath(),c.moveTo(0,M),c.lineTo(Cn[0],M),c.stroke();c.fillStyle="#16181d",c.font='700 92px "Segoe UI", system-ui, Arial, sans-serif',c.textBaseline="alphabetic",c.fillText("Writing",fo,150),c.fillStyle="#5b6472",c.font='500 38px "Segoe UI", system-ui, Arial, sans-serif',c.fillText(`${i.length} pinned  ·  pick one to read`,fo,208),c.fillStyle="#1f7fe8",c.beginPath(),c.arc(Cn[0]-fo-14,118,14,0,Math.PI*2),c.fill(),m.forEach((M,C)=>{const A=C===b,S=A?10:0;c.save(),c.translate(M.x+M.w/2,M.y+M.h/2-S),c.rotate(A?0:M.tilt),c.translate(-M.w/2,-M.h/2),c.shadowColor="rgba(10,30,70,"+(A?.32:.18)+")",c.shadowBlur=A?46:22,c.shadowOffsetY=A?22:10,c.fillStyle="#fbfaf6",c.fillRect(0,0,M.w,M.h),c.shadowColor="transparent",A&&(c.strokeStyle="#1f7fe8",c.lineWidth=6,c.strokeRect(3,3,M.w-6,M.h-6)),c.fillStyle=C===0?"#1f7fe8":"#e8890c",c.beginPath(),c.arc(M.w/2,30,17,0,Math.PI*2),c.fill(),c.fillStyle="rgba(255,255,255,0.55)",c.beginPath(),c.arc(M.w/2-5,25,6,0,Math.PI*2),c.fill();const w=44,P=M.w-88;let F=96;if(M.a.kind==="Hackathon"&&f.length===2){const $=f.find(V=>V.f.includes("mollie")).c,D=f.find(V=>V.f.includes("openai")).c,O=40,N=$.width*O/$.height,B=D.width*O/D.height;c.drawImage($,w,F,N,O),c.fillStyle="#8f8c84",c.font="400 40px Georgia, serif",c.fillText("×",w+N+16,F+34),c.drawImage(D,w+N+52,F-2,B,O+4),F+=80}else F+=10;c.fillStyle=C===0?"#1f6fd8":"#c76a0a",c.font='600 30px "Segoe UI", system-ui, Arial, sans-serif',c.fillText(`${C===0?"NEW  ·  ":""}${M.a.kind.toUpperCase()}  ·  ${M.a.date}`,w,F),F+=62,c.fillStyle=A?"#1f6fd8":"#16181d",c.font='700 50px "Segoe UI", system-ui, Arial, sans-serif';for(const $ of pp(c,M.a.title,P).slice(0,4))c.fillText($,w,F),F+=62;c.fillStyle="#4a4f59",c.font='400 33px "Segoe UI", system-ui, Arial, sans-serif',F+=14;const k=Math.max(0,Math.floor((M.h-110-F)/44)),W=pp(c,M.a.summary||"",P);W.slice(0,k).forEach(($,D)=>{c.fillText(D===k-1&&W.length>k?$.replace(/\s+\S*$/,"")+"…":$,w,F),F+=44}),c.fillStyle=A?"#1f6fd8":"#d9461a",c.font='700 38px "Segoe UI", system-ui, Arial, sans-serif',c.fillText(A?"Click to read  →":"Read it  →",w,M.h-44),c.restore()}),l.needsUpdate=!0}_(-1);function y(b){const M=b.x*Cn[0],C=(1-b.y)*Cn[1];return m.findIndex(A=>M>=A.x&&M<=A.x+A.w&&C>=A.y-12&&C<=A.y+A.h)}return n.userData={face:h,centre:new E(0,s,0),setHover(b){b!==x&&(x=b,_(b))},get hover(){return x},cardAt:y,urlOf:b=>m[b]&&m[b].a.url},n}qM(we);const Hi=document.getElementById("gl"),ke=new Ly({canvas:Hi,antialias:!0,alpha:!0,powerPreference:"high-performance"});ke.setPixelRatio(Math.min(window.devicePixelRatio,1.5));ke.setSize(window.innerWidth,window.innerHeight);ke.setClearColor(12574975,0);ke.shadowMap.enabled=!0;ke.shadowMap.type=Lp;ke.toneMapping=uu;ke.toneMappingExposure=1;ke.outputColorSpace=se;const Oe=new f0,It=new Sn(50,window.innerWidth/window.innerHeight,.12,500);It.position.set(0,3,14);const Jn=new AM;Jn.setSize(window.innerWidth,window.innerHeight);document.getElementById("css3d").appendChild(Jn.domElement);const jt=fS(Oe);{const i=GS(po.articles,"/");i.position.set(1.68,.21,-.25),i.rotation.y=-.5,i.scale.setScalar(1.12),Oe.add(i),jt.board=i}aS();const J0=jt.city.children.filter(i=>i.userData.secret).map(i=>{const t=new hs().setFromObject(i),e=t.getSize(new E);return{point:new E((t.min.x+t.max.x)/2,t.max.y-e.y*.22,(t.min.z+t.max.z)/2),dwell:0}});bi(jt.city);Ww(jt.city);for(const i of[jt.city,jt.forest,jt.goldtree,Oe.getObjectByName("lakeBridge"),Oe.getObjectByName("terrain")])i&&R0(i);P0(Oe);const yo={};{const i=new zh(ke),t=Oe.getObjectByName("sky"),e=n=>{const s=new f0,o=t.clone();o.material=t.material.clone(),o.material.uniforms.night.value=n?1:0,s.add(o),n||s.add(Oe.getObjectByName("clouds").clone());const r=new I(new zt(380,380,1,48),new Xe({color:n?"#06121a":"#3f9f36"}));if(r.position.y=-6,s.add(r),n){const a=[["#ff3fbf",-.3,-1],["#28e0ff",1,.15],["#ffb347",-1,.4],["#8a5cff",.4,1]];for(const[l,h,u]of a){const d=new I(new qt(40,16,12),new Xe({color:l}));d.position.set(h,.05,u).normalize().multiplyScalar(340),d.position.y=20,d.scale.y=.35,s.add(d)}const c=new I(new qt(10,16,12),new Xe({color:"#e8ecff"}));c.position.set(.42,.66,-.62).normalize().multiplyScalar(360),s.add(c)}else{const a=new I(new qt(14,16,12),new Xe({color:"#fff6d8"}));a.position.set(-.4,.5,-.75).normalize().multiplyScalar(360),s.add(a)}return i.fromScene(s,.03).texture};yo.day=e(!1),yo.night=e(!0),i.dispose(),Oe.environment=ae.k>.5?yo.night:yo.day,Oe.environmentIntensity=.75}const VS=new Dn(window.innerWidth,window.innerHeight,{type:xi,samples:4}),ni=new IM(ke,VS);ni.addPass(new DM(Oe,It));ni.addPass(new T0({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (!(c.r < 1e4 && c.g < 1e4 && c.b < 1e4 && c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0)) c.rgb = vec3(1.0);
      if (!(c.a >= 0.0 && c.a <= 1.0)) c.a = 1.0;
      gl_FragColor = vec4(min(c.rgb, vec3(24.0)), c.a);
    }`}));const Un=new No(new st(window.innerWidth,window.innerHeight),.32,.7,.86);Un.blendMaterial.blending=Ip;Un.blendMaterial.blendSrc=Mc;Un.blendMaterial.blendDst=Mc;Un.blendMaterial.blendSrcAlpha=Dp;Un.blendMaterial.blendDstAlpha=Mc;ni.addPass(Un);const WS=jt.grass.geometry.instanceCount;let ti=zS(ke);function Ou(i){const t=Oo[i],e=Math.sqrt(t.maxPixels/Math.max(1,window.innerWidth*window.innerHeight)),n=Math.max(.5,Math.min(window.devicePixelRatio,t.ratio,e));ke.setPixelRatio(n),ke.setSize(window.innerWidth,window.innerHeight);for(const o of[ni.renderTarget1,ni.renderTarget2])o.samples!==t.samples&&(o.samples=t.samples,o.dispose());ni.setPixelRatio(n),ni.setSize(window.innerWidth,window.innerHeight),document.documentElement.dataset.quality=t.name,jt.grass.geometry.instanceCount=Math.round(WS*t.grass),jt.lake.userData.every=t.waterEvery,jt.sparkles.userData.pixelRatio=n,XS();const s=jt.sun.shadow;s.mapSize.x!==t.shadow&&(s.mapSize.set(t.shadow,t.shadow),s.map&&(s.map.dispose(),s.map=null))}function XS(){if(!Oo[ti.level].bloomHalf)return;const i=ke.getPixelRatio();Un.setSize(Math.round(window.innerWidth*i/2),Math.round(window.innerHeight*i/2))}Ou(ti.level);ke.shadowMap.autoUpdate=!1;let mp=0,gp=!1;function Q0(i){const t=document.getElementById("perf-note");try{if(sessionStorage.getItem("0xsurgeon:perfnote"))return;sessionStorage.setItem("0xsurgeon:perfnote",i)}catch{}t&&(t.querySelector("p").textContent=i==="software"?"Your browser is drawing this 3D world without the graphics card (hardware acceleration is off), so it will be slow. Turn it on in the browser settings, or read the one-page version.":"This computer is struggling with the 3D world, even on the lowest settings. The one-page version has everything on it, without the lag.",t.classList.remove("hidden"),t.querySelector(".pn-stay").onclick=()=>t.classList.add("hidden"))}const tm=BS(i=>{if(ti.level>=Oo.length-1&&i<25&&!gp){gp=!0;const t=document.getElementById("quick");t&&(t.classList.add("slow"),t.textContent="running slow? quick view"),Q0("slow")}return ti.forced||ti.level>=Oo.length-1?!1:(ti.level++,Ou(ti.level),xm(),!0)});Un.materialHighPassFilter.fragmentShader=Un.materialHighPassFilter.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv ); texel = any(isnan(texel)) ? vec4(0.0) : clamp(texel, 0.0, 64.0);");Un.materialHighPassFilter.needsUpdate=!0;Vr(i=>{ke.toneMappingExposure=1-i*.04,Un.strength=.24+i*.46,Un.threshold=.92-i*.2,Un.radius=.7+i*.1,Oe.environment=i>.5?yo.night:yo.day,Oe.environmentIntensity=.75-i*.1});ni.addPass(new FM);const Wt=new yS(Oe,It,Hi);WM(Oe);const oi=kS({onExit:()=>Gu()}),Br=document.createElement("div");Br.style.cssText=`width:${as[0]}px;height:${as[1]}px;overflow:hidden;background:transparent`;Br.appendChild(oi.element);oi.element.inert=!0;const vr=document.getElementById("os-overlay"),Uc=new EM(Br),Gi=new E,$r=new ls;jt.screen.getWorldPosition(Gi);jt.screen.getWorldQuaternion($r);Uc.position.copy(Gi);Uc.quaternion.copy($r);Uc.scale.setScalar(Ui/as[0]);Oe.add(Uc);const zu=new E(0,0,1).applyQuaternion($r),qS=jt.screen.material,$S=new Xe({color:"#0c1530"}),Gl=new E;let xr=!0;const YS=new E(1,0,0).applyQuaternion($r),jS=new E(0,1,0).applyQuaternion($r);function em(){It.updateMatrixWorld();const i=window.innerWidth,t=window.innerHeight;let e=1/0,n=1/0,s=-1/0;for(const[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const c=Gi.clone().addScaledVector(YS,r*Ui/2).addScaledVector(jS,a*Ui*as[1]/as[0]/2).project(It),l=(c.x+1)/2*i,h=(1-c.y)/2*t;e=Math.min(e,l),n=Math.min(n,h),s=Math.max(s,l)}const o=(s-e)/as[0];vr.style.transform=`translate(${e}px, ${n}px) scale(${o})`,oi.element.parentElement!==vr&&vr.appendChild(oi.element),oi.element.inert=!1,vr.classList.add("on")}function ZS(){vr.classList.remove("on"),oi.element.parentElement!==Br&&Br.appendChild(oi.element),oi.element.inert=!0}const Gn=document.getElementById("hint"),Nc=document.getElementById("back"),ri=document.getElementById("scope-back"),zo=window.matchMedia("(pointer: coarse)").matches,fr=i=>zo?`<span class="hint-key">tap</span> ${i}`:`<span class="hint-key">E</span> ${i}`;zo&&(Nc.innerHTML='<span class="hint-key">tap</span> lean back',ri.innerHTML='<span class="hint-key">tap</span> step back',document.getElementById("scope-hint").innerHTML='<span class="hint-key">drag</span> aim');Nc.addEventListener("click",()=>Gu());ri.addEventListener("click",()=>{At==="chill"?am():At==="board"?um():lm()});const We=document.getElementById("prompt"),_r=document.getElementById("music"),KS=window.matchMedia("(pointer: coarse)").matches;KS&&(Gn.innerHTML='<span class="hint-key">left</span> walk &nbsp; <span class="hint-key">right</span> look',document.getElementById("jump").classList.remove("hidden"),document.getElementById("jump").addEventListener("pointerdown",i=>{i.preventDefault(),Wt.enabled&&Wt.grounded&&(Wt.vy=4.6,Wt.grounded=!1,te.jump())}));We.addEventListener("click",()=>{At==="walk"&&(Vu()?rm():Wu()?ru():qu()?cm():kc()?$u():Oc()&&Hu())});function Bu(){const i=window.innerWidth<window.innerHeight&&window.innerWidth<700;document.getElementById("rotate").classList.toggle("hidden",!(i&&At==="focus"))}window.addEventListener("resize",Bu);Fe.subscribe(i=>{_r.classList.toggle("loading",i.loading),_r.innerHTML=(i.loading?'<span class="m-spin"></span>':"")+(i.playing?`${i.track.title} - ${i.track.artist}`.replace(/</g,"&lt;"):"music off"),_r.classList.toggle("on",i.playing),_r.parentElement.classList.toggle("on",i.playing&&i.list.length>1)});_r.addEventListener("click",()=>Fe.toggle());document.getElementById("music-next").addEventListener("click",()=>Fe.next());let At="walk",Se=null,vn=null,vp=!1;const qe={position:new E,target:new E},Ds=new E,Us=new E;function nm(){const i=In.degToRad(It.fov),t=2*Math.atan(Math.tan(i/2)*It.aspect),e=Ui/2/Math.tan(t/2)/.9,n=Ui*as[1]/as[0]/2/Math.tan(i/2)/.9;return Math.max(e,n)}function Os(i,t,e,n){const s=It.position.clone(),o=It.quaternion.clone(),r=It.clone();r.position.copy(i),r.lookAt(t),r.updateMatrixWorld();const a=r.quaternion.clone();vn={fromPos:s,toPos:i.clone(),fromQ:o,toQ:a,t:0,dur:e,done:n}}function Hu(){if(At!=="walk")return;At="tween",Wt.enabled=!1,Wt.keys.clear(),We.classList.add("hidden"),Gn.classList.add("hidden"),te.sit();const i=Gi.clone().addScaledVector(zu,nm());Os(i,Gi.clone(),1.5,()=>{At="focus",document.body.classList.add("focused"),Nc.classList.remove("hidden"),em(),Bu(),vp||(vp=!0,oi.boot()),oi.focus()})}function Gu(){At==="focus"&&(At="tween",document.body.classList.remove("focused"),Nc.classList.add("hidden"),oi.blur(),ZS(),Bu(),te.logoff(),Wt.cameraPose(qe),Os(qe.position,qe.target,1.3,()=>{At="walk",Wt.enabled=!0,Ds.copy(It.position),Us.copy(qe.target),Gn.classList.remove("hidden")}))}window.addEventListener("keydown",i=>{if(i.code==="Escape"&&At==="focus"&&Gu(),i.code==="Escape"&&At==="scope"&&lm(),(i.code==="Escape"||i.code==="KeyE")&&At==="board"){um();return}if(At==="board"&&/^(Digit|Numpad)[1-9]$/.test(i.code)){dm(+i.code.slice(-1)-1);return}if((i.code==="Escape"||i.code==="KeyE")&&At==="chill"){am();return}if(i.code==="KeyE"&&At==="walk"&&Vu()){rm();return}if(i.code==="KeyE"&&At==="walk"&&Wu()){ru();return}if(i.code==="KeyR"&&At==="walk"&&qr()!=null){ru();return}if(i.code==="KeyE"&&At==="walk"&&qu()){cm();return}if(i.code==="KeyE"&&At==="walk"&&kc()){$u();return}i.code==="KeyE"&&At==="walk"&&Oc()&&Hu()});const Rr=new SM,gc=new st;let yr=null;Hi.addEventListener("pointerdown",i=>{yr=[i.clientX,i.clientY]});Hi.addEventListener("pointerup",i=>{if(!yr||At!=="walk")return;const t=Math.hypot(i.clientX-yr[0],i.clientY-yr[1]);if(yr=null,t>6)return;if(gc.set(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1),Rr.setFromCamera(gc,It),Rr.intersectObject(jt.board.userData.face).length&&kc()){$u();return}Rr.intersectObject(jt.computer,!0).length&&(Oc()?Hu():hb("walk closer to the desk"))});function Vu(){const i=ku(),t=Wt.position;return i&&Math.hypot(t.x-i.position.x,t.z-i.position.z)<1.6&&Math.abs(t.y-i.position.y)<.6}function Wu(){const i=Wt.position;return qr()!=null&&Math.hypot(i.x-Ne.x,i.z-Ne.z)<9&&i.y<2.5}function ru(){const i=qr(),t=q0().find(e=>e.index===i);t&&(Wt.mesh.position.set(t.x,t.top+.05,t.z),Wt.vy=0,Wt.grounded=!0,Wt.vel.set(0,0,0),te.pop())}let Vl=null;function JS(){const i=Wt.onPad;if(!i||i===Vl){i||(Vl=null);return}if(Vl=i,i.kind!=="checkpoint"&&i.kind!=="summit")return;const t=qr();t!=null&&t>=i.index||(rS(i.index),i.kind==="checkpoint"&&$0(i.index),te.checkpoint(),i.kind==="summit"?(Or("Sky Steps","You made it to the top. Sit on the bench and listen for a while."),tb()):Or("Checkpoint",`${q0().filter(e=>e.kind==="checkpoint").findIndex(e=>e.index===i.index)+1} of 2. Fall, and you can jump back here.`))}let Ao=0,Xu=!1;const QS=new E,xp=new E,au=new E;function tb(){if(At!=="walk")return;At="tween",Wt.enabled=!1,Wt.keys.clear(),Xu=!0,Ao=0,Gn.classList.add("hidden"),We.classList.add("hidden");const i=jt.skyisland.position,t=new E(i.x,i.y+12,i.z),e=Wt.position.clone().add(new E(0,2.4,0)),n=t.clone().sub(e).normalize();au.copy(t),Os(e.addScaledVector(n,-4.5).add(new E(0,.8,0)),t,1.8,()=>{At="hold",Ao=Ao===.01?.01:5})}let vc=!1;function im(){At="tween",vc=!0,Wt.cameraPose(qe),Os(qe.position,qe.target,1.5,()=>{At="walk",Wt.enabled=!0,Xu=!1,Ds.copy(It.position),Us.copy(qe.target)})}let $e=null;const Wl=new E,_p=new E;let cu=null,sm=null;function eb(){const i=oS(),t=(n,s,o)=>new E(n,s,o),e=[[t(i.x,i.top+3,i.z+7),t(i.x,i.top+1.5,i.z-40)],[t(-8,16,4),t(10,2,0)],[t(8,9,24),t(19,0,6)],[t(30,4.5,18),t(19,1.5,2)],[t(26,10,-6),t(0,26,-95)],[t(4,20,-24),t(-30,18,-80)],[t(26,24,24),t(140,48,72)],[t(2,24,40),t(-80,66,62)],[t(-6,10,18),t(0,1,0)],[t(i.x+8,i.top+6,i.z+12),t(i.x,i.top,i.z)]];cu=new wi(e.map(n=>n[0]),!0,"centripetal"),sm=new wi(e.map(n=>n[1]),!0,"centripetal")}function om(i,t=0){cu||eb();const e=(i/7.2%1+1)%1;cu.getPointAt(e,It.position),sm.getPointAt(e,Wl),t>0&&(_p.copy(jt.celestial.userData.moon.position),Wl.lerp(_p,t*t*(3-2*t)));const n=50-22*t*t*(3-2*t);Math.abs(It.fov-n)>.01&&(It.fov=n,It.updateProjectionMatrix()),It.lookAt(Wl)}function rm(){if(At!=="walk")return;At="chill",Wt.enabled=!1,Wt.keys.clear();const i=ku();Wt.mesh.position.set(i.position.x,i.position.y+.51,i.position.z-.2),Wt.seated=!0,Wt.mesh.rotation.y=Math.PI,We.classList.add("hidden"),Gn.classList.add("hidden"),ri.classList.remove("hidden"),ri.innerHTML=zo?'<span class="hint-key">tap</span> stand up':'<span class="hint-key">esc</span> stand up',$e={angle:0},om(0),ae.k>.9?($e.song=!0,Fe.playId("KvMY1uzSC1E")):Fe.playing||Fe.start(),te.sit()}function am(){if(At!=="chill")return;At="walk",$e=null,jt.zeppelin.visible=!0,jt.blockchain.visible=!0,It.fov=50,It.updateProjectionMatrix(),ri.classList.add("hidden"),ri.innerHTML=zo?'<span class="hint-key">tap</span> step back':'<span class="hint-key">esc</span> step back';const i=ku();Wt.seated=!1,Wt.mesh.position.set(i.position.x,i.position.y,i.position.z-.6),Wt.enabled=!0,Gn.classList.remove("hidden")}function qu(){const i=Wt.position,t=jt.telescope.position;return Math.hypot(i.x-t.x,i.z-t.z)<1.6&&Math.abs(i.y-t.y)<2}function cm(){if(At!=="walk")return;At="scope",Wt.enabled=!1,Wt.keys.clear(),We.classList.add("hidden"),Gn.classList.add("hidden");const i=jt.telescope,t=new E(i.position.x,i.position.y+1.2,i.position.z),e=J0.map(r=>Math.atan2(-(r.point.x-t.x),-(r.point.z-t.z))),n=Math.min(...e)-.15,s=Math.max(...e)+.15,o=(n+s)/2;Se={yaw:o,pitch:.12,baseYaw:o,minYaw:n,maxYaw:s},jt.telescope.userData.inUse=!0,It.fov=9,It.updateProjectionMatrix(),document.body.classList.add("scoped"),hm(),document.getElementById("scope-hint").classList.remove("hidden"),ri.classList.remove("hidden"),te.click()}function lm(){At==="scope"&&(At="walk",Fc.clear(),Se=null,jt.telescope.userData.inUse=!1,It.fov=50,It.updateProjectionMatrix(),document.body.classList.remove("scoped"),Mo.classList.remove("on"),document.getElementById("scope-hint").classList.add("hidden"),ri.classList.add("hidden"),Wt.enabled=!0,Gn.classList.remove("hidden"))}const zs=document.getElementById("scope-ui"),nb=zs.querySelector(".lock"),ib=zs.querySelector(".lock-fill"),Xl=zs.querySelector(".flash"),Mo=zs.querySelector(".stamp"),yp=zs.querySelector(".seen"),sb=zs.querySelector(".dots"),ob=zs.querySelector(".tally-n");let Mp=0,wp=0;function hm(){const i=Dc();sb.innerHTML=ki.map((t,e)=>`<i class="${i.has(e)?"got":""}"></i>`).join(""),ob.textContent=`${i.size} / ${ki.length} found`}function rb(i,t){nb.classList.toggle("on",i>.02),ib.style.strokeDasharray=`${(i*100).toFixed(1)} 100`;const e=Math.floor(i*4);e>wp&&i<1&&te.tick(),wp=e;const n=t>=0&&!Mo.classList.contains("on");yp.classList.toggle("on",n),n&&(yp.textContent=`Already found: ${ki[t]}`)}function ab(i){const t=Dc().size;Mo.querySelector(".st-name").textContent=ki[i],Mo.querySelector(".st-count").textContent=t===ki.length?`All ${t} found`:`${t} / ${ki.length}`,Mo.classList.add("on"),Xl.classList.remove("go"),Xl.offsetWidth,Xl.classList.add("go"),te.found(),hm(),clearTimeout(Mp),Mp=setTimeout(()=>Mo.classList.remove("on"),2800)}let wo=null;const Fc=new Set;window.addEventListener("keydown",i=>{At==="scope"&&Fc.add(i.code)});window.addEventListener("keyup",i=>Fc.delete(i.code));Hi.addEventListener("pointerdown",i=>{At==="scope"&&(wo=[i.clientX,i.clientY])});window.addEventListener("pointermove",i=>{!wo||!Se||(Se.yaw-=(i.clientX-wo[0])*9e-4,Se.pitch=In.clamp(Se.pitch+(i.clientY-wo[1])*9e-4,-.12,1.15),Se.yaw=In.clamp(Se.yaw,Se.minYaw,Se.maxYaw),wo=[i.clientX,i.clientY])});window.addEventListener("pointerup",()=>{wo=null});const Sp=new E,bp=new E;function cb(){const i=jt.board;return i.updateMatrixWorld(),Sp.copy(i.userData.centre).applyMatrix4(i.matrixWorld),bp.set(0,0,1).applyQuaternion(i.quaternion),{centre:Sp,normal:bp}}function kc(){const i=Wt.position,t=jt.board.position;return Math.hypot(i.x-t.x,i.z-t.z)<1.45&&i.y<1.2}function lb(){const i=In.degToRad(It.fov),t=2*Math.atan(Math.tan(i/2)*It.aspect);return jt.board.scale.x*Math.max(vo/2/Math.tan(t/2)/.86,sc/2/Math.tan(i/2)/.8)}function $u(){if(At!=="walk")return;At="tween",Wt.enabled=!1,Wt.keys.clear(),We.classList.add("hidden"),Gn.classList.add("hidden"),te.click();const{centre:i,normal:t}=cb();Os(i.clone().addScaledVector(t,lb()),i.clone(),1.1,()=>{At="board",Wt.mesh.visible=!1,document.body.classList.add("boarding"),ri.classList.remove("hidden"),ri.innerHTML=zo?'<span class="hint-key">tap</span> step back':'<span class="hint-key">esc</span> step back',zo||(Ns.innerHTML='<span class="hint-key">click</span> a card to read it &nbsp; <span class="hint-key">1</span> <span class="hint-key">2</span>'),Ns.classList.remove("hidden")})}function um(){At==="board"&&(At="tween",jt.board.userData.setHover(-1),Hi.style.cursor="",Wt.mesh.visible=!0,document.body.classList.remove("boarding"),ri.classList.add("hidden"),Ns.classList.add("hidden"),Wt.cameraPose(qe),Os(qe.position,qe.target,1,()=>{At="walk",Wt.enabled=!0,Ds.copy(It.position),Us.copy(qe.target),Gn.classList.remove("hidden")}))}function dm(i){const t=jt.board.userData.urlOf(i);t&&(te.open(),jt.board.userData.setHover(i),window.open(t,"_blank","noopener"))}const Ns=document.createElement("div");Ns.className="hint hidden";Ns.id="board-hint";Ns.innerHTML='<span class="hint-key">tap</span> a card to read it';document.body.appendChild(Ns);function fm(i){gc.set(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1),Rr.setFromCamera(gc,It);const t=Rr.intersectObject(jt.board.userData.face)[0];return t&&t.uv?jt.board.userData.cardAt(t.uv):-1}Hi.addEventListener("pointermove",i=>{if(At!=="board")return;const t=fm(i);jt.board.userData.setHover(t),Hi.style.cursor=t>=0?"pointer":""});Hi.addEventListener("click",i=>{if(At!=="board")return;const t=fm(i);t>=0&&dm(t)});function Oc(){const i=Wt.position;return Math.hypot(i.x,i.z-.6)<2.9}let di=0;function hb(i){We.textContent=i,We.classList.remove("hidden"),di=1.6}window.addEventListener("resize",()=>{It.aspect=window.innerWidth/window.innerHeight,It.updateProjectionMatrix(),Ou(ti.level),Jn.setSize(window.innerWidth,window.innerHeight),At==="focus"&&(It.position.copy(Gi).addScaledVector(zu,nm()),It.lookAt(Gi),em()),ni.render(),xr&&Jn.render(Oe,It)});const pm=document.getElementById("theme-btn"),ub=pm.querySelector(".theme-label");function mm(){ub.textContent=ae.name==="night"?"day":"night"}mm();function gm(i){Fe.setMode(i),i!==ae.name?(Cf(i),te.click()):Cf(i),mm()}pm.addEventListener("click",i=>{i.stopPropagation(),gm(ae.name==="night"?"day":"night")});window.addEventListener("keydown",i=>{i.code==="KeyN"&&At==="walk"&&gm(ae.name==="night"?"day":"night")});let gi=null;const Ep=3.4,db=new E(1.5,5,15),fb=new E(1,5.2,11),ql=new E;function pb(){At="intro",gi={t:0},Wt.enabled=!1,Gn.classList.add("hidden")}function Yu(){At==="intro"&&(gi=null,At="tween",Wt.cameraPose(qe),Os(qe.position,qe.target,2.2,()=>{At="walk",Wt.enabled=!0,lu=99,Ds.copy(It.position),Us.copy(qe.target),Gn.classList.remove("hidden")}))}window.addEventListener("keydown",()=>{At==="intro"&&gi&&gi.t>.4&&Yu(),vm()});function vm(){Xu&&(At==="hold"?im():At==="tween"&&!vc&&(Ao=.01))}window.addEventListener("pointerdown",vm);window.addEventListener("pointerdown",i=>{i.target.closest&&i.target.closest("#theme-pick, #theme-btn")||At==="intro"&&gi&&gi.t>.4&&Yu()});const Tp=new b0;let lu=0;const mb=2.6;Wt.cameraPose(qe);Ds.set(0,6,22);Us.set(0,1,0);function Ap(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}const Cp=new E;let $l=0,Rp=performance.now(),gb=0,Rs=1,xc=16.7,ju=1;const Co=[];(function i(t){requestAnimationFrame(e=>{if(t){const n=e-t;n>2&&n<50&&Co.push(n)}Co.length<60?i(e):xm()})})();function xm(){if(Co.length<60)return;xc=[...Co].sort((n,s)=>n-s)[Co.length>>1];const i=1e3/xc,t=matchMedia("(pointer: coarse)").matches,e=Math.max(1,Math.round(i/60));Rs=Math.max(Rs,t||ti.level>0?e:1),ju=t||ti.level>0?e:Math.min(2,e)}let Yl=0,jl=0,Zl=0,Kl=0;const Jl=new URLSearchParams(location.search).has("perf")?(window.__perf={draws:[],get pacing(){return{skipN:Rs,refreshMs:xc,maxSkip:ju}}}).draws:null;function vb(i){if(!yc||Co.length<60||document.hidden){Yl=i;return}const t=i-Yl;Yl=i,!(t>250)&&(Zl++,jl+=t,t>xc*(Rs+.6)&&Kl++,!(jl<2e3)&&(Kl/Zl>.15&&Rs<ju&&Rs++,jl=0,Zl=0,Kl=0))}function _c(){const i=performance.now();if(++gb%Rs!==0){requestAnimationFrame(_c);return}vb(i),Jl&&Jl.length<3e4&&Jl.push(i),$l++,performance.now()-Rp>1e3&&(window.__dbg&&(window.__dbg.fps=$l),$l=0,Rp=performance.now());const t=Tp.getDelta(),e=Math.min(t,.05);tm.tick(t),yc||yb(t);const n=Tp.elapsedTime;if(OM(e),jt.board.userData.face.material.color.setScalar(.965-ae.k*.42),Wt.update(e,n),Cp.copy(Wt.position).y+=.9,Ew([It.position,Cp]),pS(jt,n,e,Wt,It),At==="walk"){Wt.cameraPose(qe),lu+=e;const a=lu<mb?1-Math.exp(-e*1.4):1-Math.exp(-e*6);Ds.lerp(qe.position,a),Us.lerp(qe.target,a),It.position.copy(Ds),It.lookAt(Us),JS(),At!=="walk"||(Vu()?di<=0&&(We.innerHTML=fr("sit and listen"),We.classList.remove("hidden")):Wu()?di<=0&&(We.innerHTML=fr("back to your checkpoint"),We.classList.remove("hidden")):qu()?di<=0&&(We.innerHTML=fr("look through the telescope"),We.classList.remove("hidden")):kc()?di<=0&&(We.innerHTML=fr("read the writing board"),We.classList.remove("hidden")):Oc()?di<=0&&(We.innerHTML=fr("sit down"),We.classList.remove("hidden")):di<=0&&We.classList.add("hidden"))}else if(At==="chill"&&$e){if($e.angle+=e*($e.moon>0?.02:.08),$e.t=($e.t||0)+e,ae.k>.9&&$e.t>4&&!$e.moonDone){$e.song||($e.song=!0,Fe.playId("KvMY1uzSC1E"));const c=$e.t-4;$e.moon=c<4?c/4:c<10?1:Math.max(0,1-(c-10)/4),c>=4&&H0(1),c>=14&&($e.moonDone=!0,$e.moon=0)}const a=ae.k>.9&&!$e.moonDone;jt.zeppelin.visible=!a,jt.blockchain.visible=!a,om($e.angle,$e.moon||0)}else if(At==="scope"&&Se){const a=jt.telescope,c=Fc,l=.55*e;(c.has("KeyA")||c.has("ArrowLeft"))&&(Se.yaw+=l),(c.has("KeyD")||c.has("ArrowRight"))&&(Se.yaw-=l),(c.has("KeyW")||c.has("ArrowUp"))&&(Se.pitch+=l),(c.has("KeyS")||c.has("ArrowDown"))&&(Se.pitch-=l),Se.yaw=In.clamp(Se.yaw,Se.minYaw,Se.maxYaw),Se.pitch=In.clamp(Se.pitch,-.12,1.15);const h=a.getObjectByName("head");h.rotation.y=Se.yaw-a.rotation.y,a.getObjectByName("tilt").rotation.x=Se.pitch,It.position.set(a.position.x,a.position.y+1.2,a.position.z);const u=new E(-Math.sin(Se.yaw)*Math.cos(Se.pitch),Math.sin(Se.pitch),-Math.cos(Se.yaw)*Math.cos(Se.pitch));It.lookAt(It.position.clone().add(u)),It.position.addScaledVector(u,.9),It.updateMatrixWorld();const d=Dc();let p=0,g=-1;J0.forEach((v,m)=>{const f=v.point.clone().project(It),x=f.z<1&&Math.hypot(f.x,f.y)<.18;if(d.has(m)){x&&(g=m);return}v.dwell=x?v.dwell+e:0,p=Math.max(p,Math.min(1,v.dwell/.5)),v.dwell>.5&&_2(m,!0)&&ab(m)}),rb(p,g)}else if(At==="intro"&&gi){yc&&(gi.t+=e);const a=Ap(Math.min(1,gi.t/Ep));It.position.lerpVectors(db,fb,a),o2(jt.zeppelin,ql),ql.y+=1.5,It.lookAt(ql),jt.zeppelin.userData.highlight=1,gi.t>=Ep&&Yu()}else if(At==="hold"){Ao-=e,It.fov+=(26-It.fov)*Math.min(1,e*1.1),It.updateProjectionMatrix();const a=jt.skyisland,c=a.userData.dragon.userData.head.getWorldPosition(QS);xp.set(a.position.x,a.position.y+10,a.position.z).lerp(c,.42),au.lerp(xp,Math.min(1,e*1.5)),It.lookAt(au),Ao<=0&&im()}else if(At==="tween"&&vn){vn.t+=e;const a=Ap(Math.min(1,vn.t/vn.dur));if(It.position.lerpVectors(vn.fromPos,vn.toPos,a),It.quaternion.slerpQuaternions(vn.fromQ,vn.toQ,a),vn.t>=vn.dur){const c=vn.done;vn=null,c()}}di>0&&(di-=e,di<=0&&We.classList.add("hidden")),vc&&(It.fov+=(50-It.fov)*Math.min(1,e*3),It.updateProjectionMatrix(),Math.abs(It.fov-50)<.05&&(It.fov=50,It.updateProjectionMatrix(),vc=!1)),Gl.subVectors(It.position,Gi);const s=Gl.length(),o=Gl.dot(zu),r=At==="focus"||At==="tween"&&vn&&vn.toPos.distanceTo(Gi)<2||(xr?s<9.5&&o>0:s<8.5&&o>.1);r!==xr&&(xr=r,jt.screen.material=r?qS:$S,r&&Jn.render(Oe,It),Jn.domElement.style.display=r?"":"none"),++mp>=Oo[ti.level].shadowEvery&&(mp=0,ke.shadowMap.needsUpdate=!0),ni.render(),xr&&Jn.render(Oe,It),(Jn.domElement.scrollTop||Jn.domElement.scrollLeft)&&(Jn.domElement.scrollTop=0,Jn.domElement.scrollLeft=0),requestAnimationFrame(_c)}new URLSearchParams(location.search);At==="walk"&&pb();let yc=!1,_m=!1,Ql=0;const xb=performance.now();async function _b(){P0(Oe);const i=[];Oe.traverse(n=>{n.visible||(i.push(n),n.visible=!0)}),ke.setRenderTarget(ni.renderTarget1);const t=ke.compileAsync(Oe,It);ke.setRenderTarget(null);for(const n of i)n.visible=!1;const e=new Set;Oe.traverse(n=>{for(const s of n.material?[].concat(n.material):[])for(const o of["map","emissiveMap","normalMap","roughnessMap","alphaMap","bumpMap"]){const r=s[o];r&&!e.has(r)&&(e.add(r),ke.initTexture(r))}});try{await t}catch{}performance.mark("0x:warm"),_m=!0,tm.start()}function yb(i){const t=performance.now()-xb;Ql=_m&&i<.034?Ql+1:0,(t>3200&&Ql>=40||t>12e3)&&(yc=!0,performance.mark("0x:loader-gone"),OS(ke)&&setTimeout(()=>Q0("software"),1500),document.getElementById("loader").classList.add("gone"))}document.fonts.ready.then(()=>{performance.mark("0x:fonts"),_b().then(_c,_c)});
