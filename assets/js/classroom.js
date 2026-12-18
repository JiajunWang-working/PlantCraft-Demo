(()=>{var uh="170";var P0=0,Nd=1,I0=2;var Io=1,F0=2,Si=3,tr=0,on=1,Mt=2,Qi=0,ys=1,qa=2,zd=3,Vd=4,B0=5,Rr=100,U0=101,k0=102,D0=103,L0=104,O0=200,N0=201,z0=202,V0=203,Xl=204,Yl=205,H0=206,W0=207,G0=208,q0=209,X0=210,Y0=211,$0=212,Z0=213,j0=214,$l=0,Zl=1,jl=2,_s=3,Kl=4,Jl=5,Ql=6,eu=7,dc=0,K0=1,J0=2,er=0,Q0=1,ey=2,ty=3,ny=4,iy=5,ry=6,sy=7;var jf=300,bs=301,As=302,tu=303,nu=304,fc=306,bo=1e3,Fr=1001,iu=1002,gn=1003,oy=1004;var da=1005;var Cn=1006,fl=1007;var Ei=1008;var Ri=1009,Kf=1010,Jf=1011,Ao=1012,hh=1013,Br=1014,ri=1015,Fo=1016,dh=1017,fh=1018,Ss=1020,Qf=35902,ep=1021,tp=1022,Wn=1023,np=1024,ip=1025,xs=1026,Ms=1027,ph=1028,mh=1029,rp=1030,gh=1031;var yh=1033,za=33776,Va=33777,Ha=33778,Wa=33779,ru=35840,su=35841,ou=35842,au=35843,cu=36196,lu=37492,uu=37496,hu=37808,du=37809,fu=37810,pu=37811,mu=37812,gu=37813,yu=37814,xu=37815,wu=37816,vu=37817,_u=37818,bu=37819,Au=37820,Su=37821,Ga=36492,Mu=36494,Eu=36495,sp=36283,Tu=36284,Cu=36285,Ru=36286;var Xa=2300,Pu=2301,pl=2302,Hd=2400,Wd=2401,Gd=2402;var ay=3200,cy=3201;var xh=0,ly=1,Ji="",Tn="srgb",Rs="srgb-linear",pc="linear",pt="srgb";var Qr=7680;var qd=519,uy=512,hy=513,dy=514,op=515,fy=516,py=517,my=518,gy=519,Xd=35044,Lr=35048;var Yd="300 es",Ti=2e3,Ya=2001,nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,wo=Math.PI/180,So=180/Math.PI;function Ps(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function wh(n,e){return(n%e+e)%e}function yy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function xy(n,e,t){return n!==e?(t-n)/(e-n):0}function vo(n,e,t){return(1-t)*n+t*e}function wy(n,e,t,i){return vo(n,e,1-Math.exp(-t*i))}function vy(n,e=1){return e-Math.abs(wh(n,e*2)-e)}function _y(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function by(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ay(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sy(n,e){return n+Math.random()*(e-n)}function My(n){return n*(.5-Math.random())}function Ey(n){n!==void 0&&($d=n);let e=$d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ty(n){return n*wo}function Cy(n){return n*So}function Ry(n){return(n&n-1)===0&&n!==0}function Py(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Iy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fy(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ps(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:wo,RAD2DEG:So,generateUUID:Ps,clamp:Ht,euclideanModulo:wh,mapLinear:yy,inverseLerp:xy,lerp:vo,damp:wy,pingpong:vy,smoothstep:_y,smootherstep:by,randInt:Ay,randFloat:Sy,randFloatSpread:My,seededRandom:Ey,degToRad:Ty,radToDeg:Cy,isPowerOfTwo:Ry,ceilPowerOfTwo:Py,floorPowerOfTwo:Iy,setQuaternionFromProperEuler:Fy,normalize:Qt,denormalize:ps},$e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],y=r[0],g=r[3],p=r[6],x=r[1],w=r[4],v=r[7],E=r[2],b=r[5],S=r[8];return s[0]=o*y+a*x+c*E,s[3]=o*g+a*w+c*b,s[6]=o*p+a*v+c*S,s[1]=l*y+u*x+h*E,s[4]=l*g+u*w+h*b,s[7]=l*p+u*v+h*S,s[2]=d*y+f*x+m*E,s[5]=d*g+f*w+m*b,s[8]=d*p+f*v+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,m=t*h+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(r*l-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ml=new et;function ap(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function By(){let n=$a("canvas");return n.style.display="block",n}var Zd={};function yo(n){n in Zd||(Zd[n]=!0,console.warn(n))}function Uy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ky(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dy(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?pc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jd=[.64,.33,.3,.6,.15,.06],Kd=[.2126,.7152,.0722],Jd=[.3127,.329],Qd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[Rs]:{primaries:jd,whitePoint:Jd,transfer:pc,toXYZ:Qd,fromXYZ:ef,luminanceCoefficients:Kd,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:jd,whitePoint:Jd,transfer:pt,toXYZ:Qd,fromXYZ:ef,luminanceCoefficients:Kd,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});var es,Iu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=$a("canvas")),es.width=e.width,es.height=e.height;let i=es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ly=0,Za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gl(r[o].image)):s.push(gl(r[o]))}else s=gl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Iu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Oy=0,yn=class n extends nr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fr,r=Fr,s=Cn,o=Ei,a=Wn,c=Ri,l=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Ps(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bo:e.x=e.x-Math.floor(e.x);break;case Fr:e.x=e.x<0?0:1;break;case iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bo:e.y=e.y-Math.floor(e.y);break;case Fr:e.y=e.y<0?0:1;break;case iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=jf;yn.DEFAULT_ANISOTROPY=1;var Pt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(f+1)/2,E=(p+1)/2,b=(u+d)/4,S=(h+y)/4,M=(m+g)/4;return w>v&&w>E?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=b/i,s=S/i):v>E?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=b/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=S/s,r=M/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-y)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fu=class extends nr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new yn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Fu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bu=class extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],m=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(h!==y||c!==d||l!==f||u!==m){let g=1-a,p=c*d+l*f+u*m+h*y,x=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let E=Math.sqrt(w),b=Math.atan2(E,p*x);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}let v=a*x;if(c=c*g+d*v,l=l*g+f*v,u=u*g+m*v,h=h*g+y*v,g===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new O,tf=new xn,Pi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),pa.subVectors(this.max,lo),ts.subVectors(e.a,lo),ns.subVectors(e.b,lo),is.subVectors(e.c,lo),Xi.subVectors(ns,ts),Yi.subVectors(is,ns),br.subVectors(ts,is);let t=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-br.z,br.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,br.z,0,-br.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-br.y,br.x,0];return!xl(t,ts,ns,is,pa)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,ts,ns,is,pa))?!1:(ma.crossVectors(Xi,Yi),t=[ma.x,ma.y,ma.z],xl(t,ts,ns,is,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new O,new O,new O,new O,new O,new O,new O,new O],zn=new O,fa=new Pi,ts=new O,ns=new O,is=new O,Xi=new O,Yi=new O,br=new O,lo=new O,pa=new O,ma=new O,Ar=new O;function xl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ar.fromArray(n,s);let a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),c=e.dot(Ar),l=t.dot(Ar),u=i.dot(Ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ny=new Pi,uo=new O,wl=new O,Ii=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ny.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(uo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(wl)),this.expandByPoint(uo.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new O,vl=new O,ga=new O,$i=new O,_l=new O,ya=new O,bl=new O,Mo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(vl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=$i.dot(this.direction),c=-$i.dot(ga),l=$i.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=s*u,h>=0)if(d>=-m)if(d<=m){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vl).addScaledVector(ga,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,r,s){_l.subVectors(t,e),ya.subVectors(i,e),bl.crossVectors(_l,ya);let o=this.direction.dot(bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let c=a*this.direction.dot(ya.crossVectors($i,ya));if(c<0)return null;let l=a*this.direction.dot(_l.cross($i));if(l<0||c+l>o)return null;let u=-a*$i.dot(bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,d,f,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,f,m,y,g)}set(e,t,i,r,s,o,a,c,l,u,h,d,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,y=l*h;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,y=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zy,e,Vy)}lookAt(e,t,i){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Zi.crossVectors(i,pn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Zi.crossVectors(i,pn)),Zi.normalize(),xa.crossVectors(pn,Zi),r[0]=Zi.x,r[4]=xa.x,r[8]=pn.x,r[1]=Zi.y,r[5]=xa.y,r[9]=pn.y,r[2]=Zi.z,r[6]=xa.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],p=i[14],x=i[3],w=i[7],v=i[11],E=i[15],b=r[0],S=r[4],M=r[8],A=r[12],_=r[1],C=r[5],P=r[9],F=r[13],k=r[2],B=r[6],U=r[10],z=r[14],L=r[3],Z=r[7],K=r[11],$=r[15];return s[0]=o*b+a*_+c*k+l*L,s[4]=o*S+a*C+c*B+l*Z,s[8]=o*M+a*P+c*U+l*K,s[12]=o*A+a*F+c*z+l*$,s[1]=u*b+h*_+d*k+f*L,s[5]=u*S+h*C+d*B+f*Z,s[9]=u*M+h*P+d*U+f*K,s[13]=u*A+h*F+d*z+f*$,s[2]=m*b+y*_+g*k+p*L,s[6]=m*S+y*C+g*B+p*Z,s[10]=m*M+y*P+g*U+p*K,s[14]=m*A+y*F+g*z+p*$,s[3]=x*b+w*_+v*k+E*L,s[7]=x*S+w*C+v*B+E*Z,s[11]=x*M+w*P+v*U+E*K,s[15]=x*A+w*F+v*z+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*f-i*c*f)+y*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+g*(+t*l*h-t*a*f-s*o*h+i*o*f+s*a*u-i*l*u)+p*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],x=h*g*l-y*d*l+y*c*f-a*g*f-h*c*p+a*d*p,w=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,v=u*y*l-m*h*l+m*a*f-o*y*f-u*a*p+o*h*p,E=m*h*c-u*y*c-m*a*d+o*y*d+u*a*g-o*h*g,b=t*x+i*w+r*v+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=x*S,e[1]=(y*d*s-h*g*s-y*r*f+i*g*f+h*r*p-i*d*p)*S,e[2]=(a*g*s-y*c*s+y*r*l-i*g*l-a*r*p+i*c*p)*S,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*f-i*c*f)*S,e[4]=w*S,e[5]=(u*g*s-m*d*s+m*r*f-t*g*f-u*r*p+t*d*p)*S,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*S,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*f+t*c*f)*S,e[8]=v*S,e[9]=(m*h*s-u*y*s-m*i*f+t*y*f+u*i*p-t*h*p)*S,e[10]=(o*y*s-m*a*s+m*i*l-t*y*l-o*i*p+t*a*p)*S,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*f-t*a*f)*S,e[12]=E*S,e[13]=(u*y*r-m*h*r+m*i*d-t*y*d-u*i*g+t*h*g)*S,e[14]=(m*a*r-o*y*r-m*i*c+t*y*c+o*i*g-t*a*g)*S,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,m=s*h,y=o*u,g=o*h,p=a*h,x=c*l,w=c*u,v=c*h,E=i.x,b=i.y,S=i.z;return r[0]=(1-(y+p))*E,r[1]=(f+v)*E,r[2]=(m-w)*E,r[3]=0,r[4]=(f-v)*b,r[5]=(1-(d+p))*b,r[6]=(g+x)*b,r[7]=0,r[8]=(m+w)*S,r[9]=(g-x)*S,r[10]=(1-(d+y))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),a=rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);let l=1/s,u=1/o,h=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ti){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(a===Ti)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ya)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ti){let c=this.elements,l=1/(t-e),u=1/(i-r),h=1/(o-s),d=(t+e)*l,f=(i+r)*u,m,y;if(a===Ti)m=(o+s)*h,y=-2*h;else if(a===Ya)m=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rs=new O,Vn=new st,zy=new O(0,0,0),Vy=new O(1,1,1),Zi=new O,xa=new O,pn=new O,nf=new st,rf=new xn,wn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hy=0,sf=new O,ss=new xn,_i=new st,wa=new O,ho=new O,Wy=new O,Gy=new xn,of=new O(1,0,0),af=new O(0,1,0),cf=new O(0,0,1),lf={type:"added"},qy={type:"removed"},os={type:"childadded",child:null},Al={type:"childremoved",child:null},ct=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new wn,i=new xn,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new et}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wa.copy(e):wa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(ho,wa,this.up):_i.lookAt(wa,ho,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(_i),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qy),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,Wy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Gy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ct.DEFAULT_UP=new O(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new O,bi=new O,Sl=new O,Ai=new O,as=new O,cs=new O,uf=new O,Ml=new O,El=new O,Tl=new O,Cl=new Pt,Rl=new Pt,Pl=new Pt,Pr=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hn.subVectors(e,t),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hn.subVectors(r,t),bi.subVectors(i,t),Sl.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(bi),c=Hn.dot(Sl),l=bi.dot(bi),u=bi.dot(Sl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cl.setScalar(0),Rl.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cl,s.x),o.addScaledVector(Rl,s.y),o.addScaledVector(Pl,s.z),o}static isFrontFacing(e,t,i,r){return Hn.subVectors(i,t),bi.subVectors(e,t),Hn.cross(bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Hn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;as.subVectors(r,i),cs.subVectors(s,i),Ml.subVectors(e,i);let c=as.dot(Ml),l=cs.dot(Ml);if(c<=0&&l<=0)return t.copy(i);El.subVectors(e,r);let u=as.dot(El),h=cs.dot(El);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(as,o);Tl.subVectors(e,s);let f=as.dot(Tl),m=cs.dot(Tl);if(m>=0&&f<=m)return t.copy(s);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(cs,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return uf.subVectors(s,r),a=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(uf,a);let p=1/(g+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(as,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},va={h:0,s:0,l:0};function Il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=wh(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Il(o,s,e+1/3),this.g=Il(o,s,e),this.b=Il(o,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=cp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return ot.fromWorkingColorSpace(jt.copy(this),e),Math.round(Ht(jt.r*255,0,255))*65536+Math.round(Ht(jt.g*255,0,255))*256+Math.round(Ht(jt.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,s=jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Tn){ot.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(va);let i=vo(ji.h,va.h,t),r=vo(ji.s,va.s,t),s=vo(ji.l,va.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ge;ge.NAMES=cp;var Xy=0,si=class extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=Ps(),this.name="",this.blending=ys,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=Yl,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==Yl&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Eo=class extends si{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new O,_a=new $e,an=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xd,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ps(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xd&&(e.usage=this.usage),e}};var Ja=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qa=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ge=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yy=0,En=new st,Fl=new ct,ls=new O,mn=new Pi,fo=new Pi,Vt=new O,bt=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?Qa:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(mn.min,fo.min),mn.expandByPoint(Vt),Vt.addVectors(mn.max,fo.max),mn.expandByPoint(Vt)):(mn.expandByPoint(fo.min),mn.expandByPoint(fo.max))}mn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Vt.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(e,l),Vt.add(ls)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<i.count;M++)a[M]=new O,c[M]=new O;let l=new O,u=new O,h=new O,d=new $e,f=new $e,m=new $e,y=new O,g=new O;function p(M,A,_){l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),d.fromBufferAttribute(s,M),f.fromBufferAttribute(s,A),m.fromBufferAttribute(s,_),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(C),a[M].add(y),a[A].add(y),a[_].add(y),c[M].add(g),c[A].add(g),c[_].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let M=0,A=x.length;M<A;++M){let _=x[M],C=_.start,P=_.count;for(let F=C,k=C+P;F<k;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new O,v=new O,E=new O,b=new O;function S(M){E.fromBufferAttribute(r,M),b.copy(E);let A=a[M];w.copy(A),w.sub(E.multiplyScalar(E.dot(A))).normalize(),v.crossVectors(b,A);let C=v.dot(c[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,C)}for(let M=0,A=x.length;M<A;++M){let _=x[M],C=_.start,P=_.count;for(let F=C,k=C+P;F<k;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new an(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hf=new st,Sr=new Mo,ba=new Ii,df=new O,Aa=new O,Sa=new O,Ma=new O,Bl=new O,Ea=new O,ff=new O,Ta=new O,kt=class extends ct{constructor(e=new bt,t=new Eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ea.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Bl.fromBufferAttribute(h,e),o?Ea.addScaledVector(Bl,u):Ea.addScaledVector(Bl.sub(t),u))}t.add(Ea)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(ba.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(ba,df)===null||Sr.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(hf.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(hf),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,E=w;v<E;v+=3){let b=a.getX(v),S=a.getX(v+1),M=a.getX(v+2);r=Ca(this,p,e,i,l,u,h,b,S,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);r=Ca(this,o,e,i,l,u,h,x,w,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,E=w;v<E;v+=3){let b=v,S=v+1,M=v+2;r=Ca(this,p,e,i,l,u,h,b,S,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=g,w=g+1,v=g+2;r=Ca(this,o,e,i,l,u,h,x,w,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function $y(n,e,t,i,r,s,o,a){let c;if(e.side===on?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===tr,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ta);return l<t.near||l>t.far?null:{distance:l,point:Ta.clone(),object:n}}function Ca(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Aa),n.getVertexPosition(c,Sa),n.getVertexPosition(l,Ma);let u=$y(n,e,t,i,Aa,Sa,Ma,ff);if(u){let h=new O;Pr.getBarycoord(ff,Aa,Sa,Ma,h),r&&(u.uv=Pr.getInterpolatedAttribute(r,a,c,l,h,new $e)),s&&(u.uv1=Pr.getInterpolatedAttribute(s,a,c,l,h,new $e)),o&&(u.normal=Pr.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Pr.getNormal(Aa,Sa,Ma,d.normal),u.face=d,u.barycoord=h}return u}var To=class n extends bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(h,2));function m(y,g,p,x,w,v,E,b,S,M,A){let _=v/S,C=E/M,P=v/2,F=E/2,k=b/2,B=S+1,U=M+1,z=0,L=0,Z=new O;for(let K=0;K<U;K++){let $=K*C-F;for(let ie=0;ie<B;ie++){let he=ie*_-P;Z[y]=he*x,Z[g]=$*w,Z[p]=k,l.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[p]=b>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(ie/S),h.push(1-K/M),z+=1}}for(let K=0;K<M;K++)for(let $=0;$<S;$++){let ie=d+$+B*K,he=d+$+B*(K+1),N=d+($+1)+B*(K+1),X=d+($+1)+B*K;c.push(ie,he,X),c.push(he,N,X),L+=6}a.addGroup(f,L,A),f+=L,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=Es(n[t]);for(let r in i)e[r]=i[r]}return e}function Zy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var jy={clone:Es,merge:en},Ky=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends si{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ky,this.fragmentShader=Jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Zy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ec=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new O,pf=new $e,mf=new $e,Kt=class extends ec{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=-90,hs=1,Uu=class extends ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(us,hs,e,t);r.layers=this.layers,this.add(r);let s=new Kt(us,hs,e,t);s.layers=this.layers,this.add(s);let o=new Kt(us,hs,e,t);o.layers=this.layers,this.add(o);let a=new Kt(us,hs,e,t);a.layers=this.layers,this.add(a);let c=new Kt(us,hs,e,t);c.layers=this.layers,this.add(c);let l=new Kt(us,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},tc=class extends yn{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:bs,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ku=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new To(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Qi});s.uniforms.tEquirect.value=t;let o=new kt(r,s),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Cn),new Uu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ul=new O,Qy=new O,ex=new et,Mi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ul.subVectors(i,t).cross(Qy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ul),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ex.getNormalMatrix(e),r=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mr=new Ii,Ra=new O,Co=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],f=r[8],m=r[9],y=r[10],g=r[11],p=r[12],x=r[13],w=r[14],v=r[15];if(i[0].setComponents(c-s,d-l,g-f,v-p).normalize(),i[1].setComponents(c+s,d+l,g+f,v+p).normalize(),i[2].setComponents(c+o,d+u,g+m,v+x).normalize(),i[3].setComponents(c-o,d-u,g-m,v-x).normalize(),i[4].setComponents(c-a,d-h,g-y,v-w).normalize(),t===Ti)i[5].setComponents(c+a,d+h,g+y,v+w).normalize();else if(t===Ya)i[5].setComponents(a,h,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){return Mr.center.set(0,0,0),Mr.radius=.7071067811865476,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ra.x=r.normal.x>0?e.max.x:e.min.x,Ra.y=r.normal.y>0?e.max.y:e.min.y,Ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function up(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function tx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],y=h[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let y=h[f];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Gt=class n extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let x=p*d-o;for(let w=0;w<l;w++){let v=w*h-s;m.push(v,-x,0),y.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let w=x+l*p,v=x+l*(p+1),E=x+1+l*(p+1),b=x+1+l*p;f.push(w,v,b),f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,e1=`struct PhysicalMaterial {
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
}`,t1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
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
#endif`,x1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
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
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ew=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nw=`uniform sampler2D t2D;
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
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ow=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aw=`#include <common>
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
}`,cw=`#if DEPTH_PACKING == 3200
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
}`,lw=`#define DISTANCE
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
}`,uw=`#define DISTANCE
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
}`,hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fw=`uniform float scale;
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
}`,pw=`uniform vec3 diffuse;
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
}`,mw=`#include <common>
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
}`,gw=`uniform vec3 diffuse;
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
}`,yw=`#define LAMBERT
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
}`,xw=`#define LAMBERT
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
}`,ww=`#define MATCAP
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
}`,vw=`#define MATCAP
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
}`,_w=`#define NORMAL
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
}`,bw=`#define NORMAL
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
}`,Aw=`#define PHONG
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
}`,Sw=`#define PHONG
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
}`,Mw=`#define STANDARD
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
}`,Ew=`#define STANDARD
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
}`,Tw=`#define TOON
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
}`,Cw=`#define TOON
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
}`,Rw=`uniform float size;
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
}`,Pw=`uniform vec3 diffuse;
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
}`,Iw=`#include <common>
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
}`,Fw=`uniform vec3 color;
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
}`,Bw=`uniform float rotation;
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
}`,Uw=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:rx,alphamap_pars_fragment:sx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:cx,aomap_pars_fragment:lx,batching_pars_vertex:ux,batching_vertex:hx,begin_vertex:dx,beginnormal_vertex:fx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:vx,color_fragment:_x,color_pars_fragment:bx,color_pars_vertex:Ax,color_vertex:Sx,common:Mx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Rx,emissivemap_fragment:Px,emissivemap_pars_fragment:Ix,colorspace_fragment:Fx,colorspace_pars_fragment:Bx,envmap_fragment:Ux,envmap_common_pars_fragment:kx,envmap_pars_fragment:Dx,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:$x,envmap_vertex:Ox,fog_vertex:Nx,fog_pars_vertex:zx,fog_fragment:Vx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Gx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Xx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:jx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Jx,lights_physical_fragment:Qx,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:s1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:c1,map_pars_fragment:l1,map_particle_fragment:u1,map_particle_pars_fragment:h1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:f1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:y1,morphtarget_vertex:x1,normal_fragment_begin:w1,normal_fragment_maps:v1,normal_pars_fragment:_1,normal_pars_vertex:b1,normal_vertex:A1,normalmap_pars_fragment:S1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:C1,opaque_fragment:R1,packing:P1,premultiplied_alpha_fragment:I1,project_vertex:F1,dithering_fragment:B1,dithering_pars_fragment:U1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:O1,shadowmap_vertex:N1,shadowmask_pars_fragment:z1,skinbase_vertex:V1,skinning_pars_vertex:H1,skinning_vertex:W1,skinnormal_vertex:G1,specularmap_fragment:q1,specularmap_pars_fragment:X1,tonemapping_fragment:Y1,tonemapping_pars_fragment:$1,transmission_fragment:Z1,transmission_pars_fragment:j1,uv_pars_fragment:K1,uv_pars_vertex:J1,uv_vertex:Q1,worldpos_vertex:ew,background_vert:tw,background_frag:nw,backgroundCube_vert:iw,backgroundCube_frag:rw,cube_vert:sw,cube_frag:ow,depth_vert:aw,depth_frag:cw,distanceRGBA_vert:lw,distanceRGBA_frag:uw,equirect_vert:hw,equirect_frag:dw,linedashed_vert:fw,linedashed_frag:pw,meshbasic_vert:mw,meshbasic_frag:gw,meshlambert_vert:yw,meshlambert_frag:xw,meshmatcap_vert:ww,meshmatcap_frag:vw,meshnormal_vert:_w,meshnormal_frag:bw,meshphong_vert:Aw,meshphong_frag:Sw,meshphysical_vert:Mw,meshphysical_frag:Ew,meshtoon_vert:Tw,meshtoon_frag:Cw,points_vert:Rw,points_frag:Pw,shadow_vert:Iw,shadow_frag:Fw,sprite_vert:Bw,sprite_frag:Uw},be={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ii={basic:{uniforms:en([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:en([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ge(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:en([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:en([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:en([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:en([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:en([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:en([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:en([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:en([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:en([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:en([be.common,be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:en([be.lights,be.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ii.physical={uniforms:en([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Pa={r:0,b:0,g:0},Er=new wn,kw=new st;function Dw(n,e,t,i,r,s,o){let a=new ge(0),c=s===!0?0:1,l,u,h=null,d=0,f=null;function m(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?t:e).get(w)),w}function y(x){let w=!1,v=m(x);v===null?p(a,c):v&&v.isColor&&(p(v,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,w){let v=m(w);v&&(v.isCubeTexture||v.mapping===fc)?(u===void 0&&(u=new kt(new To(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Es(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Er.copy(w.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kw.makeRotationFromEuler(Er)),u.material.toneMapped=ot.getTransfer(v.colorSpace)!==pt,(h!==v||d!==v.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new kt(new Gt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Es(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,w){x.getRGB(Pa,lp(n)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:y,addToRenderList:g}}function Lw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,C,P,F,k){let B=!1,U=h(F,P,C);s!==U&&(s=U,l(s.object)),B=f(_,F,P,k),B&&m(_,F,P,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(_,C,P,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,C,P){let F=P.wireframe===!0,k=i[_.id];k===void 0&&(k={},i[_.id]=k);let B=k[C.id];B===void 0&&(B={},k[C.id]=B);let U=B[F];return U===void 0&&(U=d(c()),B[F]=U),U}function d(_){let C=[],P=[],F=[];for(let k=0;k<t;k++)C[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,C,P,F){let k=s.attributes,B=C.attributes,U=0,z=P.getAttributes();for(let L in z)if(z[L].location>=0){let K=k[L],$=B[L];if($===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),K===void 0||K.attribute!==$||$&&K.data!==$.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function m(_,C,P,F){let k={},B=C.attributes,U=0,z=P.getAttributes();for(let L in z)if(z[L].location>=0){let K=B[L];K===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));let $={};$.attribute=K,K&&K.data&&($.data=K.data),k[L]=$,U++}s.attributes=k,s.attributesNum=U,s.index=F}function y(){let _=s.newAttributes;for(let C=0,P=_.length;C<P;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){let P=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;P[_]=1,F[_]===0&&(n.enableVertexAttribArray(_),F[_]=1),k[_]!==C&&(n.vertexAttribDivisor(_,C),k[_]=C)}function x(){let _=s.newAttributes,C=s.enabledAttributes;for(let P=0,F=C.length;P<F;P++)C[P]!==_[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function w(_,C,P,F,k,B,U){U===!0?n.vertexAttribIPointer(_,C,P,k,B):n.vertexAttribPointer(_,C,P,F,k,B)}function v(_,C,P,F){y();let k=F.attributes,B=P.getAttributes(),U=C.defaultAttributeValues;for(let z in B){let L=B[z];if(L.location>=0){let Z=k[z];if(Z===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let K=Z.normalized,$=Z.itemSize,ie=e.get(Z);if(ie===void 0)continue;let he=ie.buffer,N=ie.type,X=ie.bytesPerElement,te=N===n.INT||N===n.UNSIGNED_INT||Z.gpuType===hh;if(Z.isInterleavedBufferAttribute){let G=Z.data,ne=G.stride,ye=Z.offset;if(G.isInstancedInterleavedBuffer){for(let xe=0;xe<L.locationSize;xe++)p(L.location+xe,G.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let xe=0;xe<L.locationSize;xe++)g(L.location+xe);n.bindBuffer(n.ARRAY_BUFFER,he);for(let xe=0;xe<L.locationSize;xe++)w(L.location+xe,$/L.locationSize,N,K,ne*X,(ye+$/L.locationSize*xe)*X,te)}else{if(Z.isInstancedBufferAttribute){for(let G=0;G<L.locationSize;G++)p(L.location+G,Z.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let G=0;G<L.locationSize;G++)g(L.location+G);n.bindBuffer(n.ARRAY_BUFFER,he);for(let G=0;G<L.locationSize;G++)w(L.location+G,$/L.locationSize,N,K,$*X,$/L.locationSize*G*X,te)}}else if(U!==void 0){let K=U[z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(L.location,K);break;case 3:n.vertexAttrib3fv(L.location,K);break;case 4:n.vertexAttrib4fv(L.location,K);break;default:n.vertexAttrib1fv(L.location,K)}}}}x()}function E(){M();for(let _ in i){let C=i[_];for(let P in C){let F=C[P];for(let k in F)u(F[k].object),delete F[k];delete C[P]}delete i[_]}}function b(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let P in C){let F=C[P];for(let k in F)u(F[k].object),delete F[k];delete C[P]}delete i[_.id]}function S(_){for(let C in i){let P=i[C];if(P[_.id]===void 0)continue;let F=P[_.id];for(let k in F)u(F[k].object),delete F[k];delete P[_.id]}}function M(){A(),o=!0,s!==r&&(s=r,l(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Ow(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,i,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let m=0;for(let y=0;y<h;y++)m+=u[y]*d[y];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Nw(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Wn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let M=S===Fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ri&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ri&&!M)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:E,maxSamples:b}}function zw(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Mi,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let x=s?0:i,w=x*4,v=p.clippingState||null;c.value=v,v=u(m,d,w,f);for(let E=0;E!==w;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,v=f;w!==y;++w,v+=4)o.copy(h[w]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Vw(n){let e=new WeakMap;function t(o,a){return a===tu?o.mapping=bs:a===nu&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tu||a===nu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ku(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Gn=class extends ec{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ms=4,gf=[.125,.215,.35,.446,.526,.582],Ir=20,kl=new Gn,yf=new ge,Dl=null,Ll=0,Ol=0,Nl=!1,Cr=(1+Math.sqrt(5))/2,ds=1/Cr,xf=[new O(-Cr,ds,0),new O(Cr,ds,0),new O(-ds,0,Cr),new O(ds,0,Cr),new O(0,Cr,-ds),new O(0,Cr,ds),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Dl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Ll,Ol),this._renderer.xr.enabled=Nl,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Fo,format:Wn,colorSpace:Rs,depthBuffer:!1},r=wf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hw(s)),this._blurMaterial=Ww(s,e,t)}return r}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,i,r){let a=new Kt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(yf),u.toneMapping=er,u.autoClear=!1;let f=new Eo({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new kt(new To,f),y=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,y=!0):(f.color.copy(yf),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;Ia(r,x*w,p>2?w:0,w,w),u.setRenderTarget(r),y&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===bs||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ia(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,kl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xf[(r-s-1)%xf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new kt(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ir-1),y=s/m,g=isFinite(s)?1+Math.floor(u*y):Ir;g>Ir&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ir}`);let p=[],x=0;for(let S=0;S<Ir;++S){let M=S/y,A=Math.exp(-M*M/2);p.push(A),S===0?x+=A:S<g&&(x+=2*A)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-i;let v=this._sizeLods[r],E=3*v*(r>w-ms?r-w+ms:0),b=4*(this._cubeSize-v);Ia(t,E,b,3*v,2*v),c.setRenderTarget(t),c.render(h,kl)}};function Hw(n){let e=[],t=[],i=[],r=n,s=n-ms+1+gf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ms?c=gf[o-n+ms-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,y=3,g=2,p=1,x=new Float32Array(y*m*f),w=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){let S=b%3*2/3-1,M=b>2?0:-1,A=[S,M,0,S+2/3,M,0,S+2/3,M+1,0,S,M,0,S+2/3,M+1,0,S,M+1,0];x.set(A,y*m*b),w.set(d,g*m*b);let _=[b,b,b,b,b,b];v.set(_,p*m*b)}let E=new bt;E.setAttribute("position",new an(x,y)),E.setAttribute("uv",new an(w,g)),E.setAttribute("faceIndex",new an(v,p)),e.push(E),r>ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wf(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ia(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ww(n,e,t){let i=new Float32Array(Ir),r=new O(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function vf(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function _f(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Gw(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===tu||c===nu,u=c===bs||c===As;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new nc(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new nc(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function qw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&yo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Xw(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let y=d.morphAttributes[m];for(let g=0,p=y.length;g<p;g++)e.remove(y[g])}d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let m in f){let y=f[m];for(let g=0,p=y.length;g<p;g++)e.update(y[g],n.ARRAY_BUFFER)}}function l(h){let d=[],f=h.index,m=h.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let w=0,v=x.length;w<v;w+=3){let E=x[w+0],b=x[w+1],S=x[w+2];d.push(E,b,b,S,S,E)}}else if(m!==void 0){let x=m.array;y=m.version;for(let w=0,v=x.length/3-1;w<v;w+=3){let E=w+0,b=w+1,S=w+2;d.push(E,b,b,S,S,E)}}else return;let g=new(ap(d)?Qa:Ja)(d,1);g.version=y;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Yw(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,d*o,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(d,f,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,y,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*y[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $w(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Zw(n,e,t){let i=new WeakMap,r=new Pt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let v=a.attributes.position.count*w,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*E*4*h),S=new ja(b,v,E,h);S.type=ri,S.needsUpdate=!0;let M=w*4;for(let _=0;_<h;_++){let C=g[_],P=p[_],F=x[_],k=v*E*4*_;for(let B=0;B<C.count;B++){let U=B*M;f===!0&&(r.fromBufferAttribute(C,B),b[k+U+0]=r.x,b[k+U+1]=r.y,b[k+U+2]=r.z,b[k+U+3]=0),m===!0&&(r.fromBufferAttribute(P,B),b[k+U+4]=r.x,b[k+U+5]=r.y,b[k+U+6]=r.z,b[k+U+7]=0),y===!0&&(r.fromBufferAttribute(F,B),b[k+U+8]=r.x,b[k+U+9]=r.y,b[k+U+10]=r.z,b[k+U+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new $e(v,E)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function jw(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Ur=class extends yn{constructor(e,t,i,r,s,o,a,c,l,u=xs){if(u!==xs&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=Br),i===void 0&&u===Ms&&(i=Ss),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hp=new yn,bf=new Ur(1,1),dp=new ja,fp=new Bu,pp=new tc,Af=[],Sf=[],Mf=new Float32Array(16),Ef=new Float32Array(9),Tf=new Float32Array(4);function Is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Af[r];if(s===void 0&&(s=new Float32Array(r),Af[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mc(n,e){let t=Sf[e];t===void 0&&(t=new Int32Array(e),Sf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function Qw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ot(t,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),Nt(t,i)}}function nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ot(t,i))return;Ef.set(i),n.uniformMatrix3fv(this.addr,!1,Ef),Nt(t,i)}}function iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ot(t,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),Nt(t,i)}}function rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function dv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(bf.compareFunction=op,s=bf):s=hp,t.setTexture2D(e||s,r)}function fv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fp,r)}function pv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pp,r)}function mv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||dp,r)}function gv(n){switch(n){case 5126:return Kw;case 35664:return Jw;case 35665:return Qw;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return rv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function yv(n,e){n.uniform1fv(this.addr,e)}function xv(n,e){let t=Is(e,this.size,2);n.uniform2fv(this.addr,t)}function wv(n,e){let t=Is(e,this.size,3);n.uniform3fv(this.addr,t)}function vv(n,e){let t=Is(e,this.size,4);n.uniform4fv(this.addr,t)}function _v(n,e){let t=Is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bv(n,e){let t=Is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Av(n,e){let t=Is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sv(n,e){n.uniform1iv(this.addr,e)}function Mv(n,e){n.uniform2iv(this.addr,e)}function Ev(n,e){n.uniform3iv(this.addr,e)}function Tv(n,e){n.uniform4iv(this.addr,e)}function Cv(n,e){n.uniform1uiv(this.addr,e)}function Rv(n,e){n.uniform2uiv(this.addr,e)}function Pv(n,e){n.uniform3uiv(this.addr,e)}function Iv(n,e){n.uniform4uiv(this.addr,e)}function Fv(n,e,t){let i=this.cache,r=e.length,s=mc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||hp,s[o])}function Bv(n,e,t){let i=this.cache,r=e.length,s=mc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fp,s[o])}function Uv(n,e,t){let i=this.cache,r=e.length,s=mc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||pp,s[o])}function kv(n,e,t){let i=this.cache,r=e.length,s=mc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dp,s[o])}function Dv(n){switch(n){case 5126:return yv;case 35664:return xv;case 35665:return wv;case 35666:return vv;case 35674:return _v;case 35675:return bv;case 35676:return Av;case 5124:case 35670:return Sv;case 35667:case 35671:return Mv;case 35668:case 35672:return Ev;case 35669:case 35673:return Tv;case 5125:return Cv;case 36294:return Rv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return kv}}var Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dv(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},zl=/(\w+)(\])?(\[|\.)?/g;function Cf(n,e){n.seq.push(e),n.map[e.id]=e}function Lv(n,e,t){let i=n.name,r=i.length;for(zl.lastIndex=0;;){let s=zl.exec(i),o=zl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Cf(t,l===void 0?new Du(a,n,e):new Lu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ou(a),Cf(t,h)),t=h}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Lv(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Rf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ov=37297,Nv=0;function zv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Pf=new et;function Vv(n){ot._getMatrix(Pf,ot.workingColorSpace,n);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case pc:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function If(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+zv(n.getShaderSource(e),o)}else return r}function Hv(n,e){let t=Vv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wv(n,e){let t;switch(e){case Q0:t="Linear";break;case ey:t="Reinhard";break;case ty:t="Cineon";break;case ny:t="ACESFilmic";break;case ry:t="AgX";break;case sy:t="Neutral";break;case iy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new O;function Gv(){ot.getLuminanceCoefficients(Fa);let n=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Xv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xo(n){return n!==""}function Ff(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace($v,jv)}var Zv=new Map;function jv(n,e){let t=nt[e];if(t===void 0){let i=Zv.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nu(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(n){return n.replace(Kv,Jv)}function Jv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Qv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===F0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function e_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bs:case As:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function n_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dc:e="ENVMAP_BLENDING_MULTIPLY";break;case K0:e="ENVMAP_BLENDING_MIX";break;case J0:e="ENVMAP_BLENDING_ADD";break}return e}function i_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function r_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Qv(t),l=e_(t),u=t_(t),h=n_(t),d=i_(t),f=qv(t),m=Xv(s),y=r.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(g=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?nt.tonemapping_pars_fragment:"",t.toneMapping!==er?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Hv("linearToOutputTexel",t.outputColorSpace),Gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Nu(o),o=Ff(o,t),o=Bf(o,t),a=Nu(a),a=Ff(a,t),a=Bf(a,t),o=Uf(o),a=Uf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=x+g+o,v=x+p+a,E=Rf(r,r.VERTEX_SHADER,w),b=Rf(r,r.FRAGMENT_SHADER,v);r.attachShader(y,E),r.attachShader(y,b),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function S(C){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(y).trim(),F=r.getShaderInfoLog(E).trim(),k=r.getShaderInfoLog(b).trim(),B=!0,U=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,E,b);else{let z=If(r,E,"vertex"),L=If(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+z+`
`+L)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||k==="")&&(U=!1);U&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:F,prefix:g},fragmentShader:{log:k,prefix:p}})}r.deleteShader(E),r.deleteShader(b),M=new vs(r,y),A=Yv(r,y)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,Ov)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=b,this}var s_=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vu(e),t.set(e,i)),i}},Vu=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function o_(n,e,t,i,r,s,o){let a=new Ka,c=new zu,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,_,C,P,F){let k=P.fog,B=F.geometry,U=A.isMeshStandardMaterial?P.environment:null,z=(A.isMeshStandardMaterial?t:e).get(A.envMap||U),L=z&&z.mapping===fc?z.image.height:null,Z=m[A.type];A.precision!==null&&(f=r.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=K!==void 0?K.length:0,ie=0;B.morphAttributes.position!==void 0&&(ie=1),B.morphAttributes.normal!==void 0&&(ie=2),B.morphAttributes.color!==void 0&&(ie=3);let he,N,X,te;if(Z){let Je=ii[Z];he=Je.vertexShader,N=Je.fragmentShader}else he=A.vertexShader,N=A.fragmentShader,c.update(A),X=c.getVertexShaderID(A),te=c.getFragmentShaderID(A);let G=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),ye=F.isInstancedMesh===!0,xe=F.isBatchedMesh===!0,Ae=!!A.map,Be=!!A.matcap,ze=!!z,V=!!A.aoMap,Ct=!!A.lightMap,qe=!!A.bumpMap,Ke=!!A.normalMap,Fe=!!A.displacementMap,it=!!A.emissiveMap,Ue=!!A.metalnessMap,I=!!A.roughnessMap,T=A.anisotropy>0,j=A.clearcoat>0,ce=A.dispersion>0,de=A.iridescence>0,oe=A.sheen>0,Ce=A.transmission>0,_e=T&&!!A.anisotropyMap,Me=j&&!!A.clearcoatMap,tt=j&&!!A.clearcoatNormalMap,pe=j&&!!A.clearcoatRoughnessMap,Ee=de&&!!A.iridescenceMap,Ve=de&&!!A.iridescenceThicknessMap,He=oe&&!!A.sheenColorMap,Re=oe&&!!A.sheenRoughnessMap,ae=!!A.specularMap,fe=!!A.specularColorMap,Se=!!A.specularIntensityMap,D=Ce&&!!A.transmissionMap,le=Ce&&!!A.thicknessMap,q=!!A.gradientMap,ee=!!A.alphaMap,ue=A.alphaTest>0,me=!!A.alphaHash,ke=!!A.extensions,Xe=er;A.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let ht={shaderID:Z,shaderType:A.type,shaderName:A.name,vertexShader:he,fragmentShader:N,defines:A.defines,customVertexShaderID:X,customFragmentShaderID:te,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:xe,batchingColor:xe&&F._colorsTexture!==null,instancing:ye,instancingColor:ye&&F.instanceColor!==null,instancingMorph:ye&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Rs,alphaToCoverage:!!A.alphaToCoverage,map:Ae,matcap:Be,envMap:ze,envMapMode:ze&&z.mapping,envMapCubeUVHeight:L,aoMap:V,lightMap:Ct,bumpMap:qe,normalMap:Ke,displacementMap:d&&Fe,emissiveMap:it,normalMapObjectSpace:Ke&&A.normalMapType===ly,normalMapTangentSpace:Ke&&A.normalMapType===xh,metalnessMap:Ue,roughnessMap:I,anisotropy:T,anisotropyMap:_e,clearcoat:j,clearcoatMap:Me,clearcoatNormalMap:tt,clearcoatRoughnessMap:pe,dispersion:ce,iridescence:de,iridescenceMap:Ee,iridescenceThicknessMap:Ve,sheen:oe,sheenColorMap:He,sheenRoughnessMap:Re,specularMap:ae,specularColorMap:fe,specularIntensityMap:Se,transmission:Ce,transmissionMap:D,thicknessMap:le,gradientMap:q,opaque:A.transparent===!1&&A.blending===ys&&A.alphaToCoverage===!1,alphaMap:ee,alphaTest:ue,alphaHash:me,combine:A.combine,mapUv:Ae&&y(A.map.channel),aoMapUv:V&&y(A.aoMap.channel),lightMapUv:Ct&&y(A.lightMap.channel),bumpMapUv:qe&&y(A.bumpMap.channel),normalMapUv:Ke&&y(A.normalMap.channel),displacementMapUv:Fe&&y(A.displacementMap.channel),emissiveMapUv:it&&y(A.emissiveMap.channel),metalnessMapUv:Ue&&y(A.metalnessMap.channel),roughnessMapUv:I&&y(A.roughnessMap.channel),anisotropyMapUv:_e&&y(A.anisotropyMap.channel),clearcoatMapUv:Me&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:tt&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:He&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:Re&&y(A.sheenRoughnessMap.channel),specularMapUv:ae&&y(A.specularMap.channel),specularColorMapUv:fe&&y(A.specularColorMap.channel),specularIntensityMapUv:Se&&y(A.specularIntensityMap.channel),transmissionMapUv:D&&y(A.transmissionMap.channel),thicknessMapUv:le&&y(A.thicknessMap.channel),alphaMapUv:ee&&y(A.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ke||T),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Ae||ee),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ne,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ae&&A.map.isVideoTexture===!0&&ot.getTransfer(A.map.colorSpace)===pt,decodeVideoTextureEmissive:it&&A.emissiveMap.isVideoTexture===!0&&ot.getTransfer(A.emissiveMap.colorSpace)===pt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Mt,flipSided:A.side===on,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ke&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&A.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(A){let _=[];if(A.shaderID?_.push(A.shaderID):(_.push(A.customVertexShaderID),_.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)_.push(C),_.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(x(_,A),w(_,A),_.push(n.outputColorSpace)),_.push(A.customProgramCacheKey),_.join()}function x(A,_){A.push(_.precision),A.push(_.outputColorSpace),A.push(_.envMapMode),A.push(_.envMapCubeUVHeight),A.push(_.mapUv),A.push(_.alphaMapUv),A.push(_.lightMapUv),A.push(_.aoMapUv),A.push(_.bumpMapUv),A.push(_.normalMapUv),A.push(_.displacementMapUv),A.push(_.emissiveMapUv),A.push(_.metalnessMapUv),A.push(_.roughnessMapUv),A.push(_.anisotropyMapUv),A.push(_.clearcoatMapUv),A.push(_.clearcoatNormalMapUv),A.push(_.clearcoatRoughnessMapUv),A.push(_.iridescenceMapUv),A.push(_.iridescenceThicknessMapUv),A.push(_.sheenColorMapUv),A.push(_.sheenRoughnessMapUv),A.push(_.specularMapUv),A.push(_.specularColorMapUv),A.push(_.specularIntensityMapUv),A.push(_.transmissionMapUv),A.push(_.thicknessMapUv),A.push(_.combine),A.push(_.fogExp2),A.push(_.sizeAttenuation),A.push(_.morphTargetsCount),A.push(_.morphAttributeCount),A.push(_.numDirLights),A.push(_.numPointLights),A.push(_.numSpotLights),A.push(_.numSpotLightMaps),A.push(_.numHemiLights),A.push(_.numRectAreaLights),A.push(_.numDirLightShadows),A.push(_.numPointLightShadows),A.push(_.numSpotLightShadows),A.push(_.numSpotLightShadowsWithMaps),A.push(_.numLightProbes),A.push(_.shadowMapType),A.push(_.toneMapping),A.push(_.numClippingPlanes),A.push(_.numClipIntersection),A.push(_.depthPacking)}function w(A,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){let _=m[A.type],C;if(_){let P=ii[_];C=jy.clone(P.uniforms)}else C=A.uniforms;return C}function E(A,_){let C;for(let P=0,F=u.length;P<F;P++){let k=u[P];if(k.cacheKey===_){C=k,++C.usedTimes;break}}return C===void 0&&(C=new r_(n,_,A,s),u.push(C)),C}function b(A){if(--A.usedTimes===0){let _=u.indexOf(A);u[_]=u[u.length-1],u.pop(),A.destroy()}}function S(A){c.remove(A)}function M(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:S,programs:u,dispose:M}}function a_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function c_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,f,m,y,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:y,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=y,p.group=g),e++,p}function a(h,d,f,m,y,g){let p=o(h,d,f,m,y,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(h,d,f,m,y,g){let p=o(h,d,f,m,y,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||c_),i.length>1&&i.sort(d||Df),r.length>1&&r.sort(d||Df)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function l_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Lf,n.set(i,[o])):r>=s.length?(o=new Lf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ge};break;case"SpotLight":t={position:new O,direction:new O,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function h_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var d_=0;function f_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p_(n){let e=new u_,t=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new st,o=new st;function a(l){let u=0,h=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,x=0,w=0,v=0,E=0,b=0,S=0;l.sort(f_);for(let A=0,_=l.length;A<_;A++){let C=l[A],P=C.color,F=C.intensity,k=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=P.r*F,h+=P.g*F,d+=P.b*F;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],F);S++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,L=t.get(C);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.directionalShadow[f]=L,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=C.shadow.matrix,x++}i.directional[f]=U,f++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(P).multiplyScalar(F),U.distance=k,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[y]=U;let z=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,z.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[y]=z.matrix,C.castShadow){let L=t.get(C);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.spotShadow[y]=L,i.spotShadowMap[y]=B,v++}y++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(P).multiplyScalar(F),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=U,g++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let z=C.shadow,L=t.get(C);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=U,m++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(F),U.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[p]=U,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let M=i.hash;(M.directionalLength!==f||M.pointLength!==m||M.spotLength!==y||M.rectAreaLength!==g||M.hemiLength!==p||M.numDirectionalShadows!==x||M.numPointShadows!==w||M.numSpotShadows!==v||M.numSpotMaps!==E||M.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=v+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,M.directionalLength=f,M.pointLength=m,M.spotLength=y,M.rectAreaLength=g,M.hemiLength=p,M.numDirectionalShadows=x,M.numPointShadows=w,M.numSpotShadows=v,M.numSpotMaps=E,M.numLightProbes=S,i.version=d_++)}function c(l,u){let h=0,d=0,f=0,m=0,y=0,g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let w=l[p];if(w.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(w.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:i}}function Of(n){let e=new p_(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function m_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Of(n),e.set(r,[a])):s>=o.length?(a=new Of(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Hu=class extends si{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ay,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wu=class extends si{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function x_(n,e,t){let i=new Co,r=new $e,s=new $e,o=new Pt,a=new Hu({depthPacking:cy}),c=new Wu,l={},u=t.maxTextureSize,h={[tr]:on,[on]:tr,[Mt]:Mt},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:g_,fragmentShader:y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new kt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let p=this.type;this.render=function(b,S,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let A=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Qi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==Si&&this.type===Si,k=p===Si&&this.type!==Si;for(let B=0,U=b.length;B<U;B++){let z=b[B],L=z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let Z=L.getFrameExtents();if(r.multiply(Z),s.copy(L.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,L.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,L.mapSize.y=s.y)),L.map===null||F===!0||k===!0){let $=this.type!==Si?{minFilter:gn,magFilter:gn}:{};L.map!==null&&L.map.dispose(),L.map=new Rn(r.x,r.y,$),L.map.texture.name=z.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let K=L.getViewportCount();for(let $=0;$<K;$++){let ie=L.getViewport($);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),P.viewport(o),L.updateMatrices(z,$),i=L.getFrustum(),v(S,M,L.camera,z,this.type)}L.isPointLightShadow!==!0&&this.type===Si&&x(L,M),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(A,_,C)};function x(b,S){let M=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rn(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,M,d,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,M,f,y,null)}function w(b,S,M,A){let _=null,C=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)_=C;else if(_=M.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let P=_.uuid,F=S.uuid,k=l[P];k===void 0&&(k={},l[P]=k);let B=k[F];B===void 0&&(B=_.clone(),k[F]=B,S.addEventListener("dispose",E)),_=B}if(_.visible=S.visible,_.wireframe=S.wireframe,A===Si?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:h[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=n.properties.get(_);P.light=M}return _}function v(b,S,M,A,_){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Si)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let F=e.update(b),k=b.material;if(Array.isArray(k)){let B=F.groups;for(let U=0,z=B.length;U<z;U++){let L=B[U],Z=k[L.materialIndex];if(Z&&Z.visible){let K=w(b,Z,A,_);b.onBeforeShadow(n,b,S,M,F,K,L),n.renderBufferDirect(M,null,F,K,b,L),b.onAfterShadow(n,b,S,M,F,K,L)}}}else if(k.visible){let B=w(b,k,A,_);b.onBeforeShadow(n,b,S,M,F,B,null),n.renderBufferDirect(M,null,F,B,b,null),b.onAfterShadow(n,b,S,M,F,B,null)}}let P=b.children;for(let F=0,k=P.length;F<k;F++)v(P[F],S,M,A,_)}function E(b){b.target.removeEventListener("dispose",E);for(let M in l){let A=l[M],_=b.target.uuid;_ in A&&(A[_].dispose(),delete A[_])}}}var w_={[$l]:Zl,[jl]:Ql,[Kl]:eu,[_s]:Jl,[Zl]:$l,[Ql]:jl,[eu]:Kl,[Jl]:_s};function v_(n,e){function t(){let D=!1,le=new Pt,q=null,ee=new Pt(0,0,0,0);return{setMask:function(ue){q!==ue&&!D&&(n.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){D=ue},setClear:function(ue,me,ke,Xe,ht){ht===!0&&(ue*=Xe,me*=Xe,ke*=Xe),le.set(ue,me,ke,Xe),ee.equals(le)===!1&&(n.clearColor(ue,me,ke,Xe),ee.copy(le))},reset:function(){D=!1,q=null,ee.set(-1,0,0,0)}}}function i(){let D=!1,le=!1,q=null,ee=null,ue=null;return{setReversed:function(me){if(le!==me){let ke=e.get("EXT_clip_control");le?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let Xe=ue;ue=null,this.setClear(Xe)}le=me},getReversed:function(){return le},setTest:function(me){me?G(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(me){q!==me&&!D&&(n.depthMask(me),q=me)},setFunc:function(me){if(le&&(me=w_[me]),ee!==me){switch(me){case $l:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case jl:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case Kl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case eu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=me}},setLocked:function(me){D=me},setClear:function(me){ue!==me&&(le&&(me=1-me),n.clearDepth(me),ue=me)},reset:function(){D=!1,q=null,ee=null,ue=null,le=!1}}}function r(){let D=!1,le=null,q=null,ee=null,ue=null,me=null,ke=null,Xe=null,ht=null;return{setTest:function(Je){D||(Je?G(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(Je){le!==Je&&!D&&(n.stencilMask(Je),le=Je)},setFunc:function(Je,xt,It){(q!==Je||ee!==xt||ue!==It)&&(n.stencilFunc(Je,xt,It),q=Je,ee=xt,ue=It)},setOp:function(Je,xt,It){(me!==Je||ke!==xt||Xe!==It)&&(n.stencilOp(Je,xt,It),me=Je,ke=xt,Xe=It)},setLocked:function(Je){D=Je},setClear:function(Je){ht!==Je&&(n.clearStencil(Je),ht=Je)},reset:function(){D=!1,le=null,q=null,ee=null,ue=null,me=null,ke=null,Xe=null,ht=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,x=null,w=null,v=null,E=null,b=null,S=new ge(0,0,0),M=0,A=!1,_=null,C=null,P=null,F=null,k=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=z>=2);let Z=null,K={},$=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),he=new Pt().fromArray($),N=new Pt().fromArray(ie);function X(D,le,q,ee){let ue=new Uint8Array(4),me=n.createTexture();n.bindTexture(D,me),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<q;ke++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(le+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return me}let te={};te[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(_s),qe(!1),Ke(Nd),G(n.CULL_FACE),V(Qi);function G(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function ne(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ye(D,le){return h[D]!==le?(n.bindFramebuffer(D,le),h[D]=le,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function xe(D,le){let q=f,ee=!1;if(D){q=d.get(le),q===void 0&&(q=[],d.set(le,q));let ue=D.textures;if(q.length!==ue.length||q[0]!==n.COLOR_ATTACHMENT0){for(let me=0,ke=ue.length;me<ke;me++)q[me]=n.COLOR_ATTACHMENT0+me;q.length=ue.length,ee=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ee=!0);ee&&n.drawBuffers(q)}function Ae(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let Be={[Rr]:n.FUNC_ADD,[U0]:n.FUNC_SUBTRACT,[k0]:n.FUNC_REVERSE_SUBTRACT};Be[D0]=n.MIN,Be[L0]=n.MAX;let ze={[O0]:n.ZERO,[N0]:n.ONE,[z0]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[X0]:n.SRC_ALPHA_SATURATE,[G0]:n.DST_COLOR,[H0]:n.DST_ALPHA,[V0]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[W0]:n.ONE_MINUS_DST_ALPHA,[Y0]:n.CONSTANT_COLOR,[$0]:n.ONE_MINUS_CONSTANT_COLOR,[Z0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function V(D,le,q,ee,ue,me,ke,Xe,ht,Je){if(D===Qi){y===!0&&(ne(n.BLEND),y=!1);return}if(y===!1&&(G(n.BLEND),y=!0),D!==B0){if(D!==g||Je!==A){if((p!==Rr||v!==Rr)&&(n.blendEquation(n.FUNC_ADD),p=Rr,v=Rr),Je)switch(D){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qa:n.blendFunc(n.ONE,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,w=null,E=null,b=null,S.set(0,0,0),M=0,g=D,A=Je}return}ue=ue||le,me=me||q,ke=ke||ee,(le!==p||ue!==v)&&(n.blendEquationSeparate(Be[le],Be[ue]),p=le,v=ue),(q!==x||ee!==w||me!==E||ke!==b)&&(n.blendFuncSeparate(ze[q],ze[ee],ze[me],ze[ke]),x=q,w=ee,E=me,b=ke),(Xe.equals(S)===!1||ht!==M)&&(n.blendColor(Xe.r,Xe.g,Xe.b,ht),S.copy(Xe),M=ht),g=D,A=!1}function Ct(D,le){D.side===Mt?ne(n.CULL_FACE):G(n.CULL_FACE);let q=D.side===on;le&&(q=!q),qe(q),D.blending===ys&&D.transparent===!1?V(Qi):V(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let ee=D.stencilWrite;a.setTest(ee),ee&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),it(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){_!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),_=D)}function Ke(D){D!==P0?(G(n.CULL_FACE),D!==C&&(D===Nd?n.cullFace(n.BACK):D===I0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),C=D}function Fe(D){D!==P&&(U&&n.lineWidth(D),P=D)}function it(D,le,q){D?(G(n.POLYGON_OFFSET_FILL),(F!==le||k!==q)&&(n.polygonOffset(le,q),F=le,k=q)):ne(n.POLYGON_OFFSET_FILL)}function Ue(D){D?G(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function I(D){D===void 0&&(D=n.TEXTURE0+B-1),Z!==D&&(n.activeTexture(D),Z=D)}function T(D,le,q){q===void 0&&(Z===null?q=n.TEXTURE0+B-1:q=Z);let ee=K[q];ee===void 0&&(ee={type:void 0,texture:void 0},K[q]=ee),(ee.type!==D||ee.texture!==le)&&(Z!==q&&(n.activeTexture(q),Z=q),n.bindTexture(D,le||te[D]),ee.type=D,ee.texture=le)}function j(){let D=K[Z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(D){he.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),he.copy(D))}function Re(D){N.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),N.copy(D))}function ae(D,le){let q=l.get(le);q===void 0&&(q=new WeakMap,l.set(le,q));let ee=q.get(D);ee===void 0&&(ee=n.getUniformBlockIndex(le,D.name),q.set(D,ee))}function fe(D,le){let ee=l.get(le).get(D);c.get(le)!==ee&&(n.uniformBlockBinding(le,ee,D.__bindingPointIndex),c.set(le,ee))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,K={},h={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,x=null,w=null,v=null,E=null,b=null,S=new ge(0,0,0),M=0,A=!1,_=null,C=null,P=null,F=null,k=null,he.set(0,0,n.canvas.width,n.canvas.height),N.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:ne,bindFramebuffer:ye,drawBuffers:xe,useProgram:Ae,setBlending:V,setMaterial:Ct,setFlipSided:qe,setCullFace:Ke,setLineWidth:Fe,setPolygonOffset:it,setScissorTest:Ue,activeTexture:I,bindTexture:T,unbindTexture:j,compressedTexImage2D:ce,compressedTexImage3D:de,texImage2D:Ee,texImage3D:Ve,updateUBOMapping:ae,uniformBlockBinding:fe,texStorage2D:tt,texStorage3D:pe,texSubImage2D:oe,texSubImage3D:Ce,compressedTexSubImage2D:_e,compressedTexSubImage3D:Me,scissor:He,viewport:Re,reset:Se}}function Nf(n,e,t,i){let r=__(i);switch(t){case ep:return n*e;case np:return n*e;case ip:return n*e*2;case ph:return n*e/r.components*r.byteLength;case mh:return n*e/r.components*r.byteLength;case rp:return n*e*2/r.components*r.byteLength;case gh:return n*e*2/r.components*r.byteLength;case tp:return n*e*3/r.components*r.byteLength;case Wn:return n*e*4/r.components*r.byteLength;case yh:return n*e*4/r.components*r.byteLength;case za:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:case au:return Math.max(n,16)*Math.max(e,8)/4;case ru:case ou:return Math.max(n,8)*Math.max(e,8)/2;case cu:case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _u:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Mu:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sp:case Tu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cu:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function __(n){switch(n){case Ri:case Kf:return{byteLength:1,components:1};case Ao:case Jf:case Fo:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case Br:case hh:case ri:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function b_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):$a("canvas")}function y(I,T,j){let ce=1,de=Ue(I);if((de.width>j||de.height>j)&&(ce=j/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ce*de.width),Ce=Math.floor(ce*de.height);h===void 0&&(h=m(oe,Ce));let _e=T?m(oe,Ce):h;return _e.width=oe,_e.height=Ce,_e.getContext("2d").drawImage(I,0,0,oe,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+oe+"x"+Ce+")."),_e}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,T,j,ce,de=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=T;if(T===n.RED&&(j===n.FLOAT&&(oe=n.R32F),j===n.HALF_FLOAT&&(oe=n.R16F),j===n.UNSIGNED_BYTE&&(oe=n.R8)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.R8UI),j===n.UNSIGNED_SHORT&&(oe=n.R16UI),j===n.UNSIGNED_INT&&(oe=n.R32UI),j===n.BYTE&&(oe=n.R8I),j===n.SHORT&&(oe=n.R16I),j===n.INT&&(oe=n.R32I)),T===n.RG&&(j===n.FLOAT&&(oe=n.RG32F),j===n.HALF_FLOAT&&(oe=n.RG16F),j===n.UNSIGNED_BYTE&&(oe=n.RG8)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RG8UI),j===n.UNSIGNED_SHORT&&(oe=n.RG16UI),j===n.UNSIGNED_INT&&(oe=n.RG32UI),j===n.BYTE&&(oe=n.RG8I),j===n.SHORT&&(oe=n.RG16I),j===n.INT&&(oe=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),j===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),j===n.UNSIGNED_INT&&(oe=n.RGB32UI),j===n.BYTE&&(oe=n.RGB8I),j===n.SHORT&&(oe=n.RGB16I),j===n.INT&&(oe=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),j===n.UNSIGNED_INT&&(oe=n.RGBA32UI),j===n.BYTE&&(oe=n.RGBA8I),j===n.SHORT&&(oe=n.RGBA16I),j===n.INT&&(oe=n.RGBA32I)),T===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),T===n.RGBA){let Ce=de?pc:ot.getTransfer(ce);j===n.FLOAT&&(oe=n.RGBA32F),j===n.HALF_FLOAT&&(oe=n.RGBA16F),j===n.UNSIGNED_BYTE&&(oe=Ce===pt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(I,T){let j;return I?T===null||T===Br||T===Ss?j=n.DEPTH24_STENCIL8:T===ri?j=n.DEPTH32F_STENCIL8:T===Ao&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Br||T===Ss?j=n.DEPTH_COMPONENT24:T===ri?j=n.DEPTH_COMPONENT32F:T===Ao&&(j=n.DEPTH_COMPONENT16),j}function E(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=I.target;T.removeEventListener("dispose",b),M(T),T.isVideoTexture&&u.delete(T)}function S(I){let T=I.target;T.removeEventListener("dispose",S),_(T)}function M(I){let T=i.get(I);if(T.__webglInit===void 0)return;let j=I.source,ce=d.get(j);if(ce){let de=ce[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(I),Object.keys(ce).length===0&&d.delete(j)}i.remove(I)}function A(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let j=I.source,ce=d.get(j);delete ce[T.__cacheKey],o.memory.textures--}function _(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let de=0;de<T.__webglFramebuffer[ce].length;de++)n.deleteFramebuffer(T.__webglFramebuffer[ce][de]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=I.textures;for(let ce=0,de=j.length;ce<de;ce++){let oe=i.get(j[ce]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(j[ce])}i.remove(I)}let C=0;function P(){C=0}function F(){let I=C;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function k(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function B(I,T){let j=i.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let ce=I.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(j,I,T);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function U(I,T){let j=i.get(I);if(I.version>0&&j.__version!==I.version){N(j,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function z(I,T){let j=i.get(I);if(I.version>0&&j.__version!==I.version){N(j,I,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function L(I,T){let j=i.get(I);if(I.version>0&&j.__version!==I.version){X(j,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let Z={[bo]:n.REPEAT,[Fr]:n.CLAMP_TO_EDGE,[iu]:n.MIRRORED_REPEAT},K={[gn]:n.NEAREST,[oy]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[fl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},$={[uy]:n.NEVER,[gy]:n.ALWAYS,[hy]:n.LESS,[op]:n.LEQUAL,[dy]:n.EQUAL,[my]:n.GEQUAL,[fy]:n.GREATER,[py]:n.NOTEQUAL};function ie(I,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===fl||T.magFilter===da||T.magFilter===Ei||T.minFilter===Cn||T.minFilter===fl||T.minFilter===da||T.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Z[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Z[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Z[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,K[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==da&&T.minFilter!==Ei||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function he(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));let ce=T.source,de=d.get(ce);de===void 0&&(de={},d.set(ce,de));let oe=k(T);if(oe!==I.__cacheKey){de[oe]===void 0&&(de[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),de[oe].usedTimes++;let Ce=de[I.__cacheKey];Ce!==void 0&&(de[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&A(T)),I.__cacheKey=oe,I.__webglTexture=de[oe].texture}return j}function N(I,T,j){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);let de=he(I,T),oe=T.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+j);let Ce=i.get(oe);if(oe.version!==Ce.__version||de===!0){t.activeTexture(n.TEXTURE0+j);let _e=ot.getPrimaries(ot.workingColorSpace),Me=T.colorSpace===Ji?null:ot.getPrimaries(T.colorSpace),tt=T.colorSpace===Ji||_e===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pe=y(T.image,!1,r.maxTextureSize);pe=it(T,pe);let Ee=s.convert(T.format,T.colorSpace),Ve=s.convert(T.type),He=w(T.internalFormat,Ee,Ve,T.colorSpace,T.isVideoTexture);ie(ce,T);let Re,ae=T.mipmaps,fe=T.isVideoTexture!==!0,Se=Ce.__version===void 0||de===!0,D=oe.dataReady,le=E(T,pe);if(T.isDepthTexture)He=v(T.format===Ms,T.type),Se&&(fe?t.texStorage2D(n.TEXTURE_2D,1,He,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,He,pe.width,pe.height,0,Ee,Ve,null));else if(T.isDataTexture)if(ae.length>0){fe&&Se&&t.texStorage2D(n.TEXTURE_2D,le,He,ae[0].width,ae[0].height);for(let q=0,ee=ae.length;q<ee;q++)Re=ae[q],fe?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Re.width,Re.height,Ee,Ve,Re.data):t.texImage2D(n.TEXTURE_2D,q,He,Re.width,Re.height,0,Ee,Ve,Re.data);T.generateMipmaps=!1}else fe?(Se&&t.texStorage2D(n.TEXTURE_2D,le,He,pe.width,pe.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Ee,Ve,pe.data)):t.texImage2D(n.TEXTURE_2D,0,He,pe.width,pe.height,0,Ee,Ve,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,He,ae[0].width,ae[0].height,pe.depth);for(let q=0,ee=ae.length;q<ee;q++)if(Re=ae[q],T.format!==Wn)if(Ee!==null)if(fe){if(D)if(T.layerUpdates.size>0){let ue=Nf(Re.width,Re.height,T.format,T.type);for(let me of T.layerUpdates){let ke=Re.data.subarray(me*ue/Re.data.BYTES_PER_ELEMENT,(me+1)*ue/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,me,Re.width,Re.height,1,Ee,ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Re.width,Re.height,pe.depth,Ee,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,He,Re.width,Re.height,pe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Re.width,Re.height,pe.depth,Ee,Ve,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,He,Re.width,Re.height,pe.depth,0,Ee,Ve,Re.data)}else{fe&&Se&&t.texStorage2D(n.TEXTURE_2D,le,He,ae[0].width,ae[0].height);for(let q=0,ee=ae.length;q<ee;q++)Re=ae[q],T.format!==Wn?Ee!==null?fe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Re.width,Re.height,Ee,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,q,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Re.width,Re.height,Ee,Ve,Re.data):t.texImage2D(n.TEXTURE_2D,q,He,Re.width,Re.height,0,Ee,Ve,Re.data)}else if(T.isDataArrayTexture)if(fe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,He,pe.width,pe.height,pe.depth),D)if(T.layerUpdates.size>0){let q=Nf(pe.width,pe.height,T.format,T.type);for(let ee of T.layerUpdates){let ue=pe.data.subarray(ee*q/pe.data.BYTES_PER_ELEMENT,(ee+1)*q/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,pe.width,pe.height,1,Ee,Ve,ue)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ee,Ve,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,pe.width,pe.height,pe.depth,0,Ee,Ve,pe.data);else if(T.isData3DTexture)fe?(Se&&t.texStorage3D(n.TEXTURE_3D,le,He,pe.width,pe.height,pe.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ee,Ve,pe.data)):t.texImage3D(n.TEXTURE_3D,0,He,pe.width,pe.height,pe.depth,0,Ee,Ve,pe.data);else if(T.isFramebufferTexture){if(Se)if(fe)t.texStorage2D(n.TEXTURE_2D,le,He,pe.width,pe.height);else{let q=pe.width,ee=pe.height;for(let ue=0;ue<le;ue++)t.texImage2D(n.TEXTURE_2D,ue,He,q,ee,0,Ee,Ve,null),q>>=1,ee>>=1}}else if(ae.length>0){if(fe&&Se){let q=Ue(ae[0]);t.texStorage2D(n.TEXTURE_2D,le,He,q.width,q.height)}for(let q=0,ee=ae.length;q<ee;q++)Re=ae[q],fe?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ee,Ve,Re):t.texImage2D(n.TEXTURE_2D,q,He,Ee,Ve,Re);T.generateMipmaps=!1}else if(fe){if(Se){let q=Ue(pe);t.texStorage2D(n.TEXTURE_2D,le,He,q.width,q.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ve,pe)}else t.texImage2D(n.TEXTURE_2D,0,He,Ee,Ve,pe);g(T)&&p(ce),Ce.__version=oe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function X(I,T,j){if(T.image.length!==6)return;let ce=he(I,T),de=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+j);let oe=i.get(de);if(de.version!==oe.__version||ce===!0){t.activeTexture(n.TEXTURE0+j);let Ce=ot.getPrimaries(ot.workingColorSpace),_e=T.colorSpace===Ji?null:ot.getPrimaries(T.colorSpace),Me=T.colorSpace===Ji||Ce===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let tt=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let ee=0;ee<6;ee++)!tt&&!pe?Ee[ee]=y(T.image[ee],!0,r.maxCubemapSize):Ee[ee]=pe?T.image[ee].image:T.image[ee],Ee[ee]=it(T,Ee[ee]);let Ve=Ee[0],He=s.convert(T.format,T.colorSpace),Re=s.convert(T.type),ae=w(T.internalFormat,He,Re,T.colorSpace),fe=T.isVideoTexture!==!0,Se=oe.__version===void 0||ce===!0,D=de.dataReady,le=E(T,Ve);ie(n.TEXTURE_CUBE_MAP,T);let q;if(tt){fe&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,ae,Ve.width,Ve.height);for(let ee=0;ee<6;ee++){q=Ee[ee].mipmaps;for(let ue=0;ue<q.length;ue++){let me=q[ue];T.format!==Wn?He!==null?fe?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,0,0,me.width,me.height,He,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,ae,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,0,0,me.width,me.height,He,Re,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,ae,me.width,me.height,0,He,Re,me.data)}}}else{if(q=T.mipmaps,fe&&Se){q.length>0&&le++;let ee=Ue(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,ae,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(pe){fe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ee[ee].width,Ee[ee].height,He,Re,Ee[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ae,Ee[ee].width,Ee[ee].height,0,He,Re,Ee[ee].data);for(let ue=0;ue<q.length;ue++){let ke=q[ue].image[ee].image;fe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,0,0,ke.width,ke.height,He,Re,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,ae,ke.width,ke.height,0,He,Re,ke.data)}}else{fe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,He,Re,Ee[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ae,He,Re,Ee[ee]);for(let ue=0;ue<q.length;ue++){let me=q[ue];fe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,0,0,He,Re,me.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,ae,He,Re,me.image[ee])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),oe.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function te(I,T,j,ce,de,oe){let Ce=s.convert(j.format,j.colorSpace),_e=s.convert(j.type),Me=w(j.internalFormat,Ce,_e,j.colorSpace),tt=i.get(T),pe=i.get(j);if(pe.__renderTarget=T,!tt.__hasExternalTextures){let Ee=Math.max(1,T.width>>oe),Ve=Math.max(1,T.height>>oe);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,oe,Me,Ee,Ve,T.depth,0,Ce,_e,null):t.texImage2D(de,oe,Me,Ee,Ve,0,Ce,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ke(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,de,pe.__webglTexture,0,qe(T)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,de,pe.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(I,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ce=T.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,oe=v(T.stencilBuffer,de),Ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=qe(T);Ke(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,oe,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,I)}else{let ce=T.textures;for(let de=0;de<ce.length;de++){let oe=ce[de],Ce=s.convert(oe.format,oe.colorSpace),_e=s.convert(oe.type),Me=w(oe.internalFormat,Ce,_e,oe.colorSpace),tt=qe(T);j&&Ke(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,Me,T.width,T.height):Ke(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=i.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let de=ce.__webglTexture,oe=qe(T);if(T.depthTexture.format===xs)Ke(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(T.depthTexture.format===Ms)Ke(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ye(I){let T=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=ce}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");ne(T.__webglFramebuffer,I)}else if(j){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),G(T.__webglDepthbuffer[ce],I,!1);else{let de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),G(T.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(I,T,j){let ce=i.get(I);T!==void 0&&te(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ye(I)}function Ae(I){let T=I.texture,j=i.get(I),ce=i.get(T);I.addEventListener("dispose",S);let de=I.textures,oe=I.isWebGLCubeRenderTarget===!0,Ce=de.length>1;if(Ce||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,o.memory.textures++),oe){j.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[_e]=[];for(let Me=0;Me<T.mipmaps.length;Me++)j.__webglFramebuffer[_e][Me]=n.createFramebuffer()}else j.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let _e=0;_e<T.mipmaps.length;_e++)j.__webglFramebuffer[_e]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let _e=0,Me=de.length;_e<Me;_e++){let tt=i.get(de[_e]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ke(I)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let _e=0;_e<de.length;_e++){let Me=de[_e];j.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[_e]);let tt=s.convert(Me.format,Me.colorSpace),pe=s.convert(Me.type),Ee=w(Me.internalFormat,tt,pe,Me.colorSpace,I.isXRRenderTarget===!0),Ve=qe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,j.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),G(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ie(n.TEXTURE_CUBE_MAP,T);for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)te(j.__webglFramebuffer[_e][Me],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Me);else te(j.__webglFramebuffer[_e],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let _e=0,Me=de.length;_e<Me;_e++){let tt=de[_e],pe=i.get(tt);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),ie(n.TEXTURE_2D,tt),te(j.__webglFramebuffer,I,tt,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),g(tt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),ie(_e,T),T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)te(j.__webglFramebuffer[Me],I,T,n.COLOR_ATTACHMENT0,_e,Me);else te(j.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,_e,0);g(T)&&p(_e),t.unbindTexture()}I.depthBuffer&&ye(I)}function Be(I){let T=I.textures;for(let j=0,ce=T.length;j<ce;j++){let de=T[j];if(g(de)){let oe=x(I),Ce=i.get(de).__webglTexture;t.bindTexture(oe,Ce),p(oe),t.unbindTexture()}}}let ze=[],V=[];function Ct(I){if(I.samples>0){if(Ke(I)===!1){let T=I.textures,j=I.width,ce=I.height,de=n.COLOR_BUFFER_BIT,oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(I),_e=T.length>1;if(_e)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let tt=i.get(T[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,j,ce,0,0,j,ce,de,n.NEAREST),c===!0&&(ze.length=0,V.length=0,ze.push(n.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ze.push(oe),V.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let tt=i.get(T[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function qe(I){return Math.min(r.maxSamples,I.samples)}function Ke(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Fe(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function it(I,T){let j=I.colorSpace,ce=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Rs&&j!==Ji&&(ot.getTransfer(j)===pt?(ce!==Wn||de!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=xe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ke}function A_(n,e){function t(i,r=Ji){let s,o=ot.getTransfer(r);if(i===Ri)return n.UNSIGNED_BYTE;if(i===dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kf)return n.BYTE;if(i===Jf)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Fo)return n.HALF_FLOAT;if(i===ep)return n.ALPHA;if(i===tp)return n.RGB;if(i===Wn)return n.RGBA;if(i===np)return n.LUMINANCE;if(i===ip)return n.LUMINANCE_ALPHA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===ph)return n.RED;if(i===mh)return n.RED_INTEGER;if(i===rp)return n.RG;if(i===gh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===za||i===Va||i===Ha||i===Wa)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ru||i===su||i===ou||i===au)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ru)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===su)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===au)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cu||i===lu||i===uu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cu||i===lu)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hu||i===du||i===fu||i===pu||i===mu||i===gu||i===yu||i===xu||i===wu||i===vu||i===_u||i===bu||i===Au||i===Su)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===du)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_u)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Au)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Su)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===Mu||i===Eu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ga)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sp||i===Tu||i===Cu||i===Ru)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ga)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ru)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gu=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gs=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},S_={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new yn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:M_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends nr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,y=new qu,g=t.getContextAttributes(),p=null,x=null,w=[],v=[],E=new $e,b=null,S=new Kt;S.viewport=new Pt;let M=new Kt;M.viewport=new Pt;let A=[S,M],_=new Gu,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let X=w[N];return X===void 0&&(X=new _o,w[N]=X),X.getTargetRaySpace()},this.getControllerGrip=function(N){let X=w[N];return X===void 0&&(X=new _o,w[N]=X),X.getGripSpace()},this.getHand=function(N){let X=w[N];return X===void 0&&(X=new _o,w[N]=X),X.getHandSpace()};function F(N){let X=v.indexOf(N.inputSource);if(X===-1)return;let te=w[X];te!==void 0&&(te.update(N.inputSource,N.frame,l||o),te.dispatchEvent({type:N.type,data:N.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",B);for(let N=0;N<w.length;N++){let X=v[N];X!==null&&(v[N]=null,w[N].disconnect(X))}C=null,P=null,y.reset(),e.setRenderTarget(p),f=null,d=null,h=null,r=null,x=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Rn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let X=null,te=null,G=null;g.depth&&(G=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?Ms:xs,te=g.stencil?Ss:Br);let ne={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Rn(d.textureWidth,d.textureHeight,{format:Wn,type:Ri,depthTexture:new Ur(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(N){for(let X=0;X<N.removed.length;X++){let te=N.removed[X],G=v.indexOf(te);G>=0&&(v[G]=null,w[G].disconnect(te))}for(let X=0;X<N.added.length;X++){let te=N.added[X],G=v.indexOf(te);if(G===-1){for(let ye=0;ye<w.length;ye++)if(ye>=v.length){v.push(te),G=ye;break}else if(v[ye]===null){v[ye]=te,G=ye;break}if(G===-1)break}let ne=w[G];ne&&ne.connect(te)}}let U=new O,z=new O;function L(N,X,te){U.setFromMatrixPosition(X.matrixWorld),z.setFromMatrixPosition(te.matrixWorld);let G=U.distanceTo(z),ne=X.projectionMatrix.elements,ye=te.projectionMatrix.elements,xe=ne[14]/(ne[10]-1),Ae=ne[14]/(ne[10]+1),Be=(ne[9]+1)/ne[5],ze=(ne[9]-1)/ne[5],V=(ne[8]-1)/ne[0],Ct=(ye[8]+1)/ye[0],qe=xe*V,Ke=xe*Ct,Fe=G/(-V+Ct),it=Fe*-V;if(X.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(it),N.translateZ(Fe),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ne[10]===-1)N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Ue=xe+Fe,I=Ae+Fe,T=qe-it,j=Ke+(G-it),ce=Be*Ae/I*Ue,de=ze*Ae/I*Ue;N.projectionMatrix.makePerspective(T,j,ce,de,Ue,I),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Z(N,X){X===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(X.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let X=N.near,te=N.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(te=y.depthFar)),_.near=M.near=S.near=X,_.far=M.far=S.far=te,(C!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,P=_.far),S.layers.mask=N.layers.mask|2,M.layers.mask=N.layers.mask|4,_.layers.mask=S.layers.mask|M.layers.mask;let G=N.parent,ne=_.cameras;Z(_,G);for(let ye=0;ye<ne.length;ye++)Z(ne[ye],G);ne.length===2?L(_,S,M):_.projectionMatrix.copy(S.projectionMatrix),K(N,_,G)};function K(N,X,te){te===null?N.matrix.copy(X.matrixWorld):(N.matrix.copy(te.matrixWorld),N.matrix.invert(),N.matrix.multiply(X.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=So*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(N){c=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let $=null;function ie(N,X){if(u=X.getViewerPose(l||o),m=X,u!==null){let te=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let G=!1;te.length!==_.cameras.length&&(_.cameras.length=0,G=!0);for(let ye=0;ye<te.length;ye++){let xe=te[ye],Ae=null;if(f!==null)Ae=f.getViewport(xe);else{let ze=h.getViewSubImage(d,xe);Ae=ze.viewport,ye===0&&(e.setRenderTargetTextures(x,ze.colorTexture,d.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(x))}let Be=A[ye];Be===void 0&&(Be=new Kt,Be.layers.enable(ye),Be.viewport=new Pt,A[ye]=Be),Be.matrix.fromArray(xe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(xe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ye===0&&(_.matrix.copy(Be.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),G===!0&&_.cameras.push(Be)}let ne=r.enabledFeatures;if(ne&&ne.includes("depth-sensing")){let ye=h.getDepthInformation(te[0]);ye&&ye.isValid&&ye.texture&&y.init(e,ye,r.renderState)}}for(let te=0;te<w.length;te++){let G=v[te],ne=w[te];G!==null&&ne!==void 0&&ne.update(G,X,l||o)}$&&$(N,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),m=null}let he=new up;he.setAnimationLoop(ie),this.setAnimationLoop=function(N){$=N},this.dispose=function(){}}},Tr=new wn,T_=new st;function C_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,lp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),y(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),w=x.envMap,v=x.envMapRotation;w&&(g.envMap.value=w,Tr.copy(v),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),g.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Tr)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function R_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){let v=w.program;i.uniformBlockBinding(x,v)}function l(x,w){let v=r[x.id];v===void 0&&(m(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",g));let E=w.program;i.updateUBOMapping(x,E);let b=e.render.frame;s[x.id]!==b&&(d(x),s[x.id]=b)}function u(x){let w=h();x.__bindingPointIndex=w;let v=n.createBuffer(),E=x.__size,b=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let w=r[x.id],v=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,S=v.length;b<S;b++){let M=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,_=M.length;A<_;A++){let C=M[A];if(f(C,b,A,E)===!0){let P=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],k=0;for(let B=0;B<F.length;B++){let U=F[B],z=y(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,P+k,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,w,v,E){let b=x.value,S=w+"_"+v;if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:E[S]=b.clone(),!0;{let M=E[S];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return E[S]=b,!0}else if(M.equals(b)===!1)return M.copy(b),!0}return!1}function m(x){let w=x.uniforms,v=0,E=16;for(let S=0,M=w.length;S<M;S++){let A=Array.isArray(w[S])?w[S]:[w[S]];for(let _=0,C=A.length;_<C;_++){let P=A[_],F=Array.isArray(P.value)?P.value:[P.value];for(let k=0,B=F.length;k<B;k++){let U=F[k],z=y(U),L=v%E,Z=L%z.boundary,K=L+Z;v+=Z,K!==0&&E-K<z.storage&&(v+=E-K),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=z.storage}}}let b=v%E;return b>0&&(v+=E-b),x.__size=v,x.__cache={},this}function y(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function g(x){let w=x.target;w.removeEventListener("dispose",g);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ro=class{constructor(e={}){let{canvas:t=By(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,x=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=er,this.toneMappingExposure=1;let v=this,E=!1,b=0,S=0,M=null,A=-1,_=null,C=new Pt,P=new Pt,F=null,k=new ge(0),B=0,U=t.width,z=t.height,L=1,Z=null,K=null,$=new Pt(0,0,U,z),ie=new Pt(0,0,U,z),he=!1,N=new Co,X=!1,te=!1,G=new st,ne=new st,ye=new O,xe=new Pt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function ze(){return M===null?L:1}let V=i;function Ct(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uh}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",me,!1),V===null){let H="webgl2";if(V=Ct(H,R),V===null)throw Ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let qe,Ke,Fe,it,Ue,I,T,j,ce,de,oe,Ce,_e,Me,tt,pe,Ee,Ve,He,Re,ae,fe,Se,D;function le(){qe=new qw(V),qe.init(),fe=new A_(V,qe),Ke=new Nw(V,qe,e,fe),Fe=new v_(V,qe),Ke.reverseDepthBuffer&&d&&Fe.buffers.depth.setReversed(!0),it=new $w(V),Ue=new a_,I=new b_(V,qe,Fe,Ue,Ke,fe,it),T=new Vw(v),j=new Gw(v),ce=new tx(V),Se=new Lw(V,ce),de=new Xw(V,ce,it,Se),oe=new jw(V,de,ce,it),He=new Zw(V,Ke,I),pe=new zw(Ue),Ce=new o_(v,T,j,qe,Ke,Se,pe),_e=new C_(v,Ue),Me=new l_,tt=new m_(qe),Ve=new Dw(v,T,j,Fe,oe,f,c),Ee=new x_(v,oe,Ke),D=new R_(V,it,Ke,Fe),Re=new Ow(V,qe,it),ae=new Yw(V,qe,it),it.programs=Ce.programs,v.capabilities=Ke,v.extensions=qe,v.properties=Ue,v.renderLists=Me,v.shadowMap=Ee,v.state=Fe,v.info=it}le();let q=new Xu(v,V);this.xr=q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=qe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=qe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(R){R!==void 0&&(L=R,this.setSize(U,z,!1))},this.getSize=function(R){return R.set(U,z)},this.setSize=function(R,H,Q=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,z=H,t.width=Math.floor(R*L),t.height=Math.floor(H*L),Q===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(U*L,z*L).floor()},this.setDrawingBufferSize=function(R,H,Q){U=R,z=H,L=Q,t.width=Math.floor(R*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,H,Q,J){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,H,Q,J),Fe.viewport(C.copy($).multiplyScalar(L).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,H,Q,J){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,H,Q,J),Fe.scissor(P.copy(ie).multiplyScalar(L).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){Fe.setScissorTest(he=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(R=!0,H=!0,Q=!0){let J=0;if(R){let W=!1;if(M!==null){let we=M.texture.format;W=we===yh||we===gh||we===mh}if(W){let we=M.texture.type,Te=we===Ri||we===Br||we===Ao||we===Ss||we===dh||we===fh,De=Ve.getClearColor(),Le=Ve.getClearAlpha(),Ze=De.r,Qe=De.g,Oe=De.b;Te?(m[0]=Ze,m[1]=Qe,m[2]=Oe,m[3]=Le,V.clearBufferuiv(V.COLOR,0,m)):(y[0]=Ze,y[1]=Qe,y[2]=Oe,y[3]=Le,V.clearBufferiv(V.COLOR,0,y))}else J|=V.COLOR_BUFFER_BIT}H&&(J|=V.DEPTH_BUFFER_BIT),Q&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Me.dispose(),tt.dispose(),Ue.dispose(),T.dispose(),j.dispose(),oe.dispose(),Se.dispose(),D.dispose(),Ce.dispose(),q.dispose(),q.removeEventListener("sessionstart",Rt),q.removeEventListener("sessionend",At),Yt.stop()};function ee(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=it.autoReset,H=Ee.enabled,Q=Ee.autoUpdate,J=Ee.needsUpdate,W=Ee.type;le(),it.autoReset=R,Ee.enabled=H,Ee.autoUpdate=Q,Ee.needsUpdate=J,Ee.type=W}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ke(R){let H=R.target;H.removeEventListener("dispose",ke),Xe(H)}function Xe(R){ht(R),Ue.remove(R)}function ht(R){let H=Ue.get(R).programs;H!==void 0&&(H.forEach(function(Q){Ce.releaseProgram(Q)}),R.isShaderMaterial&&Ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Q,J,W,we){H===null&&(H=Ae);let Te=W.isMesh&&W.matrixWorld.determinant()<0,De=$t(R,H,Q,J,W);Fe.setMaterial(J,Te);let Le=Q.index,Ze=1;if(J.wireframe===!0){if(Le=de.getWireframeAttribute(Q),Le===void 0)return;Ze=2}let Qe=Q.drawRange,Oe=Q.attributes.position,at=Qe.start*Ze,wt=(Qe.start+Qe.count)*Ze;we!==null&&(at=Math.max(at,we.start*Ze),wt=Math.min(wt,(we.start+we.count)*Ze)),Le!==null?(at=Math.max(at,0),wt=Math.min(wt,Le.count)):Oe!=null&&(at=Math.max(at,0),wt=Math.min(wt,Oe.count));let vt=wt-at;if(vt<0||vt===1/0)return;Se.setup(W,J,De,Q,Le);let sn,dt=Re;if(Le!==null&&(sn=ce.get(Le),dt=ae,dt.setIndex(sn)),W.isMesh)J.wireframe===!0?(Fe.setLineWidth(J.wireframeLinewidth*ze()),dt.setMode(V.LINES)):dt.setMode(V.TRIANGLES);else if(W.isLine){let Ne=J.linewidth;Ne===void 0&&(Ne=1),Fe.setLineWidth(Ne*ze()),W.isLineSegments?dt.setMode(V.LINES):W.isLineLoop?dt.setMode(V.LINE_LOOP):dt.setMode(V.LINE_STRIP)}else W.isPoints?dt.setMode(V.POINTS):W.isSprite&&dt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)dt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ne=W._multiDrawStarts,xi=W._multiDrawCounts,ft=W._multiDrawCount,Nn=Le?ce.get(Le).bytesPerElement:1,Jr=Ue.get(J).currentProgram.getUniforms();for(let fn=0;fn<ft;fn++)Jr.setValue(V,"_gl_DrawID",fn),dt.render(Ne[fn]/Nn,xi[fn])}else if(W.isInstancedMesh)dt.renderInstances(at,vt,W.count);else if(Q.isInstancedBufferGeometry){let Ne=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,xi=Math.min(Q.instanceCount,Ne);dt.renderInstances(at,vt,xi)}else dt.render(at,vt)};function Je(R,H,Q){R.transparent===!0&&R.side===Mt&&R.forceSinglePass===!1?(R.side=on,R.needsUpdate=!0,On(R,H,Q),R.side=tr,R.needsUpdate=!0,On(R,H,Q),R.side=Mt):On(R,H,Q)}this.compile=function(R,H,Q=null){Q===null&&(Q=R),p=tt.get(Q),p.init(H),w.push(p),Q.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Q&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let J=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let Te=0;Te<we.length;Te++){let De=we[Te];Je(De,Q,W),J.add(De)}else Je(we,Q,W),J.add(we)}),w.pop(),p=null,J},this.compileAsync=function(R,H,Q=null){let J=this.compile(R,H,Q);return new Promise(W=>{function we(){if(J.forEach(function(Te){Ue.get(Te).currentProgram.isReady()&&J.delete(Te)}),J.size===0){W(R);return}setTimeout(we,10)}qe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xt=null;function It(R){xt&&xt(R)}function Rt(){Yt.stop()}function At(){Yt.start()}let Yt=new up;Yt.setAnimationLoop(It),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(R){xt=R,q.setAnimationLoop(R),R===null?Yt.stop():Yt.start()},q.addEventListener("sessionstart",Rt),q.addEventListener("sessionend",At),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,H,M),p=tt.get(R,w.length),p.init(H),w.push(p),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N.setFromProjectionMatrix(ne),te=this.localClippingEnabled,X=pe.init(this.clippingPlanes,te),g=Me.get(R,x.length),g.init(),x.push(g),q.enabled===!0&&q.isPresenting===!0){let we=v.xr.getDepthSensingMesh();we!==null&&Ln(we,H,-1/0,v.sortObjects)}Ln(R,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,K),Be=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Be&&Ve.addToRenderList(g,R),this.info.render.frame++,X===!0&&pe.beginShadows();let Q=p.state.shadowsArray;Ee.render(Q,R,H),X===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,W=g.transmissive;if(p.setupLights(),H.isArrayCamera){let we=H.cameras;if(W.length>0)for(let Te=0,De=we.length;Te<De;Te++){let Le=we[Te];Vi(J,W,R,Le)}Be&&Ve.render(R);for(let Te=0,De=we.length;Te<De;Te++){let Le=we[Te];_r(g,R,Le,Le.viewport)}}else W.length>0&&Vi(J,W,R,H),Be&&Ve.render(R),_r(g,R,H);M!==null&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(v,R,H),Se.resetDefaultState(),A=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],X===!0&&pe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ln(R,H,Q,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||N.intersectsSprite(R)){J&&xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);let Te=oe.update(R),De=R.material;De.visible&&g.push(R,Te,De,Q,xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||N.intersectsObject(R))){let Te=oe.update(R),De=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xe.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),xe.copy(Te.boundingSphere.center)),xe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(De)){let Le=Te.groups;for(let Ze=0,Qe=Le.length;Ze<Qe;Ze++){let Oe=Le[Ze],at=De[Oe.materialIndex];at&&at.visible&&g.push(R,Te,at,Q,xe.z,Oe)}}else De.visible&&g.push(R,Te,De,Q,xe.z,null)}}let we=R.children;for(let Te=0,De=we.length;Te<De;Te++)Ln(we[Te],H,Q,J)}function _r(R,H,Q,J){let W=R.opaque,we=R.transmissive,Te=R.transparent;p.setupLightsView(Q),X===!0&&pe.setGlobalState(v.clippingPlanes,Q),J&&Fe.viewport(C.copy(J)),W.length>0&&Jt(W,H,Q),we.length>0&&Jt(we,H,Q),Te.length>0&&Jt(Te,H,Q),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Vi(R,H,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Rn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Fo:Ri,minFilter:Ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let we=p.state.transmissionRenderTarget[J.id],Te=J.viewport||C;we.setSize(Te.z,Te.w);let De=v.getRenderTarget();v.setRenderTarget(we),v.getClearColor(k),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Be&&Ve.render(Q);let Le=v.toneMapping;v.toneMapping=er;let Ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),X===!0&&pe.setGlobalState(v.clippingPlanes,J),Jt(R,Q,J),I.updateMultisampleRenderTarget(we),I.updateRenderTargetMipmap(we),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Oe=0,at=H.length;Oe<at;Oe++){let wt=H[Oe],vt=wt.object,sn=wt.geometry,dt=wt.material,Ne=wt.group;if(dt.side===Mt&&vt.layers.test(J.layers)){let xi=dt.side;dt.side=on,dt.needsUpdate=!0,Hi(vt,Q,J,sn,dt,Ne),dt.side=xi,dt.needsUpdate=!0,Qe=!0}}Qe===!0&&(I.updateMultisampleRenderTarget(we),I.updateRenderTargetMipmap(we))}v.setRenderTarget(De),v.setClearColor(k,B),Ze!==void 0&&(J.viewport=Ze),v.toneMapping=Le}function Jt(R,H,Q){let J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,we=R.length;W<we;W++){let Te=R[W],De=Te.object,Le=Te.geometry,Ze=J===null?Te.material:J,Qe=Te.group;De.layers.test(Q.layers)&&Hi(De,H,Q,Le,Ze,Qe)}}function Hi(R,H,Q,J,W,we){R.onBeforeRender(v,H,Q,J,W,we),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,H,Q,J,R,we),W.transparent===!0&&W.side===Mt&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,v.renderBufferDirect(Q,H,J,W,R,we),W.side=tr,W.needsUpdate=!0,v.renderBufferDirect(Q,H,J,W,R,we),W.side=Mt):v.renderBufferDirect(Q,H,J,W,R,we),R.onAfterRender(v,H,Q,J,W,we)}function On(R,H,Q){H.isScene!==!0&&(H=Ae);let J=Ue.get(R),W=p.state.lights,we=p.state.shadowsArray,Te=W.state.version,De=Ce.getParameters(R,W.state,we,H,Q),Le=Ce.getProgramCacheKey(De),Ze=J.programs;J.environment=R.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(R.isMeshStandardMaterial?j:T).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",ke),Ze=new Map,J.programs=Ze);let Qe=Ze.get(Le);if(Qe!==void 0){if(J.currentProgram===Qe&&J.lightsStateVersion===Te)return Wi(R,De),Qe}else De.uniforms=Ce.getUniforms(R),R.onBeforeCompile(De,v),Qe=Ce.acquireProgram(De,Le),Ze.set(Le,Qe),J.uniforms=De.uniforms;let Oe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),Wi(R,De),J.needsLights=ti(R),J.lightsStateVersion=Te,J.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Qe,J.uniformsList=null,Qe}function Ye(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=vs.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Wi(R,H){let Q=Ue.get(R);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function $t(R,H,Q,J,W){H.isScene!==!0&&(H=Ae),I.resetTextureUnits();let we=H.fog,Te=J.isMeshStandardMaterial?H.environment:null,De=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Rs,Le=(J.isMeshStandardMaterial?j:T).get(J.envMap||Te),Ze=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qe=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Oe=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,wt=!!Q.morphAttributes.color,vt=er;J.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(vt=v.toneMapping);let sn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dt=sn!==void 0?sn.length:0,Ne=Ue.get(J),xi=p.state.lights;if(X===!0&&(te===!0||R!==_)){let Mn=R===_&&J.id===A;pe.setState(J,R,Mn)}let ft=!1;J.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==xi.state.version||Ne.outputColorSpace!==De||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==Le||J.fog===!0&&Ne.fog!==we||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==pe.numPlanes||Ne.numIntersection!==pe.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==Qe||Ne.morphTargets!==Oe||Ne.morphNormals!==at||Ne.morphColors!==wt||Ne.toneMapping!==vt||Ne.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Ne.__version=J.version);let Nn=Ne.currentProgram;ft===!0&&(Nn=On(J,H,W));let Jr=!1,fn=!1,ao=!1,_t=Nn.getUniforms(),ni=Ne.uniforms;if(Fe.useProgram(Nn.program)&&(Jr=!0,fn=!0,ao=!0),J.id!==A&&(A=J.id,fn=!0),Jr||_!==R){Fe.buffers.depth.getReversed()?(G.copy(R.projectionMatrix),ky(G),Dy(G),_t.setValue(V,"projectionMatrix",G)):_t.setValue(V,"projectionMatrix",R.projectionMatrix),_t.setValue(V,"viewMatrix",R.matrixWorldInverse);let Gi=_t.map.cameraPosition;Gi!==void 0&&Gi.setValue(V,ye.setFromMatrixPosition(R.matrixWorld)),Ke.logarithmicDepthBuffer&&_t.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,fn=!0,ao=!0)}if(W.isSkinnedMesh){_t.setOptional(V,W,"bindMatrix"),_t.setOptional(V,W,"bindMatrixInverse");let Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),_t.setValue(V,"boneTexture",Mn.boneTexture,I))}W.isBatchedMesh&&(_t.setOptional(V,W,"batchingTexture"),_t.setValue(V,"batchingTexture",W._matricesTexture,I),_t.setOptional(V,W,"batchingIdTexture"),_t.setValue(V,"batchingIdTexture",W._indirectTexture,I),_t.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(V,"batchingColorTexture",W._colorsTexture,I));let co=Q.morphAttributes;if((co.position!==void 0||co.normal!==void 0||co.color!==void 0)&&He.update(W,Q,Nn),(fn||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,_t.setValue(V,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ni.envMap.value=Le,ni.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(ni.envMapIntensity.value=H.environmentIntensity),fn&&(_t.setValue(V,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&dn(ni,ao),we&&J.fog===!0&&_e.refreshFogUniforms(ni,we),_e.refreshMaterialUniforms(ni,J,L,z,p.state.transmissionRenderTarget[R.id]),vs.upload(V,Ye(Ne),ni,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vs.upload(V,Ye(Ne),ni,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(V,"center",W.center),_t.setValue(V,"modelViewMatrix",W.modelViewMatrix),_t.setValue(V,"normalMatrix",W.normalMatrix),_t.setValue(V,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Mn=J.uniformsGroups;for(let Gi=0,qi=Mn.length;Gi<qi;Gi++){let Od=Mn[Gi];D.update(Od,Nn),D.bind(Od,Nn)}}return Nn}function dn(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ti(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,H,Q){Ue.get(R.texture).__webglTexture=H,Ue.get(R.depthTexture).__webglTexture=Q;let J=Ue.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Q===void 0,J.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let Q=Ue.get(R);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,Q=0){M=R,b=H,S=Q;let J=!0,W=null,we=!1,Te=!1;if(R){let Le=Ue.get(R);if(Le.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(Le.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Le.__hasExternalTextures)I.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Oe=R.depthTexture;if(Le.__boundDepthTexture!==Oe){if(Oe!==null&&Ue.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Te=!0);let Qe=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[H])?W=Qe[H][Q]:W=Qe[H],we=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?W=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[Q]:W=Qe,C.copy(R.viewport),P.copy(R.scissor),F=R.scissorTest}else C.copy($).multiplyScalar(L).floor(),P.copy(ie).multiplyScalar(L).floor(),F=he;if(Fe.bindFramebuffer(V.FRAMEBUFFER,W)&&J&&Fe.drawBuffers(R,W),Fe.viewport(C),Fe.scissor(P),Fe.setScissorTest(F),we){let Le=Ue.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,Q)}else if(Te){let Le=Ue.get(R.texture),Ze=H||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.__webglTexture,Q||0,Ze)}A=-1},this.readRenderTargetPixels=function(R,H,Q,J,W,we,Te){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(De=De[Te]),De){Fe.bindFramebuffer(V.FRAMEBUFFER,De);try{let Le=R.texture,Ze=Le.format,Qe=Le.type;if(!Ke.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&Q>=0&&Q<=R.height-W&&V.readPixels(H,Q,J,W,fe.convert(Ze),fe.convert(Qe),we)}finally{let Le=M!==null?Ue.get(M).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,H,Q,J,W,we,Te){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(De=De[Te]),De){let Le=R.texture,Ze=Le.format,Qe=Le.type;if(!Ke.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-J&&Q>=0&&Q<=R.height-W){Fe.bindFramebuffer(V.FRAMEBUFFER,De);let Oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.bufferData(V.PIXEL_PACK_BUFFER,we.byteLength,V.STREAM_READ),V.readPixels(H,Q,J,W,fe.convert(Ze),fe.convert(Qe),0);let at=M!==null?Ue.get(M).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,at);let wt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Uy(V,wt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,we),V.deleteBuffer(Oe),V.deleteSync(wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,Q=0){R.isTexture!==!0&&(yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-Q),W=Math.floor(R.image.width*J),we=Math.floor(R.image.height*J),Te=H!==null?H.x:0,De=H!==null?H.y:0;I.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Te,De,W,we),Fe.unbindTexture()},this.copyTextureToTexture=function(R,H,Q=null,J=null,W=0){R.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],H=arguments[2],W=arguments[3]||0,Q=null);let we,Te,De,Le,Ze,Qe,Oe,at,wt,vt=R.isCompressedTexture?R.mipmaps[W]:R.image;Q!==null?(we=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,Le=Q.min.x,Ze=Q.min.y,Qe=Q.isBox3?Q.min.z:0):(we=vt.width,Te=vt.height,De=vt.depth||1,Le=0,Ze=0,Qe=0),J!==null?(Oe=J.x,at=J.y,wt=J.z):(Oe=0,at=0,wt=0);let sn=fe.convert(H.format),dt=fe.convert(H.type),Ne;H.isData3DTexture?(I.setTexture3D(H,0),Ne=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Ne=V.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Ne=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let xi=V.getParameter(V.UNPACK_ROW_LENGTH),ft=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Nn=V.getParameter(V.UNPACK_SKIP_PIXELS),Jr=V.getParameter(V.UNPACK_SKIP_ROWS),fn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,vt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,vt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Le),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ze),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qe);let ao=R.isDataArrayTexture||R.isData3DTexture,_t=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let ni=Ue.get(R),co=Ue.get(H),Mn=Ue.get(ni.__renderTarget),Gi=Ue.get(co.__renderTarget);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let qi=0;qi<De;qi++)ao&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,W,Qe+qi),R.isDepthTexture?(_t&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(H).__webglTexture,W,wt+qi),V.blitFramebuffer(Le,Ze,we,Te,Oe,at,we,Te,V.DEPTH_BUFFER_BIT,V.NEAREST)):_t?V.copyTexSubImage3D(Ne,W,Oe,at,wt+qi,Le,Ze,we,Te):V.copyTexSubImage2D(Ne,W,Oe,at,wt+qi,Le,Ze,we,Te);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else _t?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ne,W,Oe,at,wt,we,Te,De,sn,dt,vt.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Ne,W,Oe,at,wt,we,Te,De,sn,vt.data):V.texSubImage3D(Ne,W,Oe,at,wt,we,Te,De,sn,dt,vt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Oe,at,we,Te,sn,dt,vt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Oe,at,vt.width,vt.height,sn,vt.data):V.texSubImage2D(V.TEXTURE_2D,W,Oe,at,we,Te,sn,dt,vt);V.pixelStorei(V.UNPACK_ROW_LENGTH,xi),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Nn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Jr),V.pixelStorei(V.UNPACK_SKIP_IMAGES,fn),W===0&&H.generateMipmaps&&V.generateMipmap(Ne),Fe.unbindTexture()},this.copyTextureToTexture3D=function(R,H,Q=null,J=null,W=0){return R.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,J=arguments[1]||null,R=arguments[2],H=arguments[3],W=arguments[4]||0),yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,Q,J,W)},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Fe.unbindTexture()},this.resetState=function(){b=0,S=0,M=null,Fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}},ic=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fi=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Po=class extends yn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=gn,u=gn,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rc=class extends an{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new st,zf=new st,Ba=[],Vf=new Pi,P_=new st,po=new kt,mo=new Ii,Dt=class extends kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,P_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),Vf.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),mo.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fs),zf.multiplyMatrices(i,fs),po.matrixWorld=zf,po.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let c=Ba[o];c.instanceId=s,c.object=this,t.push(c)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(r*this.count),r,this.count,ph,ri));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yu=class extends si{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sc=new O,oc=new O,Hf=new st,go=new Mo,Ua=new Ii,Vl=new O,Wf=new O,$u=class extends ct{constructor(e=new bt,t=new Yu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)sc.fromBufferAttribute(t,r-1),oc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=sc.distanceTo(oc);e.setAttribute("lineDistance",new Ge(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(r),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;Hf.copy(r).invert(),go.copy(e.ray).applyMatrix4(Hf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=u.getX(y),x=u.getX(y+1),w=ka(this,e,go,c,p,x);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(f),p=ka(this,e,go,c,y,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=ka(this,e,go,c,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=ka(this,e,go,c,m-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ka(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(sc.fromBufferAttribute(o,r),oc.fromBufferAttribute(o,s),t.distanceSqToSegment(sc,oc,Vl,Wf)>i)return;Vl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:Wf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Gf=new O,qf=new O,ac=class extends $u{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Gf.fromBufferAttribute(t,r),qf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Gf.distanceTo(qf);e.setAttribute("lineDistance",new Ge(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zu=class extends si{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new st,ju=new Mo,Da=new Ii,La=new O,Ts=class extends ct{constructor(e=new bt,t=new Zu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),Da.radius+=s,e.ray.intersectsSphere(Da)===!1)return;Xf.copy(r).invert(),ju.copy(e.ray).applyMatrix4(Xf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let g=l.getX(m);La.fromBufferAttribute(h,g),Yf(La,g,c,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,y=f;m<y;m++)La.fromBufferAttribute(h,m),Yf(La,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yf(n,e,t,i,r,s,o){let a=ju.distanceSqToPoint(n);if(a<t){let c=new O;ju.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ku=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new $e:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,r=[],s=[],o=[],a=new O,c=new st;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ht(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ht(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function _h(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Oa=new O,Hl=new _h,Wl=new _h,Gl=new _h,cc=class extends Ku{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Oa.subVectors(r[0],r[1]).add(r[0]),l=Oa);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Oa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Hl.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,y,g),Wl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,y,g),Gl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Wl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Gl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(Hl.calc(c),Wl.calc(c),Gl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var lc=class n extends bt{constructor(e=[new $e(0,-.5),new $e(.5,0),new $e(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ht(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new O,d=new $e,f=new O,m=new O,y=new O,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(m)}for(let x=0;x<=t;x++){let w=i+x*u*r,v=Math.sin(w),E=Math.cos(w);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*v,h.y=e[b].y,h.z=e[b].x*E,o.push(h.x,h.y,h.z),d.x=x/t,d.y=b/(e.length-1),a.push(d.x,d.y);let S=c[3*b+0]*v,M=c[3*b+1],A=c[3*b+0]*E;l.push(S,M,A)}}for(let x=0;x<t;x++)for(let w=0;w<e.length-1;w++){let v=w+x*e.length,E=v,b=v+e.length,S=v+e.length+1,M=v+1;s.push(E,b,M),s.push(S,M,b)}this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ir=class n extends bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],m=0,y=[],g=i/2,p=0;x(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function x(){let v=new O,E=new O,b=0,S=(t-e)/i;for(let M=0;M<=s;M++){let A=[],_=M/s,C=_*(t-e)+e;for(let P=0;P<=r;P++){let F=P/r,k=F*c+a,B=Math.sin(k),U=Math.cos(k);E.x=C*B,E.y=-_*i+g,E.z=C*U,h.push(E.x,E.y,E.z),v.set(B,S,U).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-_),A.push(m++)}y.push(A)}for(let M=0;M<r;M++)for(let A=0;A<s;A++){let _=y[A][M],C=y[A+1][M],P=y[A+1][M+1],F=y[A][M+1];(e>0||A!==0)&&(u.push(_,C,F),b+=3),(t>0||A!==s-1)&&(u.push(C,P,F),b+=3)}l.addGroup(p,b,0),p+=b}function w(v){let E=m,b=new $e,S=new O,M=0,A=v===!0?e:t,_=v===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),m++;let C=m;for(let P=0;P<=r;P++){let k=P/r*c+a,B=Math.cos(k),U=Math.sin(k);S.x=A*U,S.y=g*_,S.z=A*B,h.push(S.x,S.y,S.z),d.push(0,_,0),b.x=B*.5+.5,b.y=U*.5*_+.5,f.push(b.x,b.y),m++}for(let P=0;P<r;P++){let F=E+P,k=C+P;v===!0?u.push(k,k+1,F):u.push(k+1,k,F),M+=3}l.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cn=class n extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,d=new O,f=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let x=[],w=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let b=E/t;h.x=-e*Math.cos(r+b*s)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(r+b*s)*Math.sin(o+w*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(b+v,1-w),x.push(l++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let w=u[p][x+1],v=u[p][x],E=u[p+1][x],b=u[p+1][x+1];(p!==0||o>0)&&f.push(w,v,b),(p!==i-1||c<Math.PI)&&f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bi=class extends si{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ge(16777215),this.specular=new ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vn=class extends si{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Na(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function I_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ju=class extends Cs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hd,endingEnd:Hd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wd:s=e,a=2*t-i;break;case Gd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wd:o=e,c=2*i-t;break;case Gd:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*y+.5*m,v=f*g-f*y;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+x*o[l+E]+w*o[c+E]+v*o[h+E];return s}},Qu=class extends Cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},eh=class extends Cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ju(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Pu:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Pu;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&I_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let y=t[h+m];if(y!==t[d+m]||y!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Pu;var kr=class extends qn{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Xa;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends qn{};th.prototype.ValueTypeName="color";var nh=class extends qn{};nh.prototype.ValueTypeName="number";var ih=class extends Cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)xn.slerpFlat(s,0,o,l-a,o,l,c);return s}},uc=class extends qn{InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};uc.prototype.ValueTypeName="quaternion";uc.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends qn{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Xa;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends qn{};rh.prototype.ValueTypeName="vector";var sh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},F_=new sh,oh=class{constructor(e){this.manager=e!==void 0?e:F_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var hc=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ui=class extends hc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new st,$f=new O,Zf=new O,ah=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ch=class extends ah{constructor(){super(new Gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pn=class extends hc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bh="\\[\\]\\.:\\/",B_=new RegExp("["+bh+"]","g"),Ah="[^"+bh+"]",U_="[^"+bh.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",Ah),D_=/(WCOD+)?/.source.replace("WCOD",U_),L_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),O_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),N_=new RegExp("^"+k_+D_+L_+O_+"$"),z_=["material","materials","bones","map"],lh=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(e){let t=N_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);z_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=lh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uh);function rr(n,e,t,i){let r=e;for(let[s,o]of n.layers.entries()){let a=r,c=o===n.layers.at(-1);if(r=o.bias.map((l,u)=>{let h=l,d=u*a.length;for(let f=0;f<a.length;f++)h+=a[f]*o.weights[d+f];return c?h:Math.tanh(h)}),!c&&i?.layer===s){let{unit:l,delta:u}=i;r[l]=Math.max(-1,Math.min(1,r[l]+u))}c||t?.push(r)}return r}function sr(n,e){let t=new Float64Array(n.center);for(let i=0;i<e.length;i++){let r=i*t.length,s=e[i];for(let o=0;o<t.length;o++)t[o]+=s*n.projection[r+o]}return t}function Xn(n,e){return sr(n,rr(n,e))}var zt=24;function Sh(n,e,t){let{smoothstep:i,lerp:r,clamp:s}=je,o=s(n,0,zt),a=i(o,0,9),c=i(o,13,zt),l=i(o,3,10)*(1-i(o,14,21)),u=i(o,5,17),h=.44+.49*a+.55*c,d=-.38+.88*u-.46*c,f=t.size*r(2.32,1.52,i(e,.6,1.65)),m=15.6*Math.min(1,1.72/e),y=r(r(4.9,f,l),m,c),g=new O(t.across,(t.ground??0)+t.height+.1*t.size,t.depth);return g.x+=r(-4.9,0,a)+(.24-.51*u)*l,g.z+=1.7*(1-a)-.28*c,g.y-=.22*(1-a)+.32*c,{eye:new O().setFromSphericalCoords(y,Math.PI/2-h,d).add(g),center:g,distance:y,detail:l,aperture:(1.9+2.7*l)*(1-c),chapter:o<7?0:o<15?1:2}}function gc(n,[e,t]){let i=(t-1)/2,r=(e-1)/2,s=(h,d,f)=>n[(h*t+d)*3+f],o=s(r,t-1,1)-s(r,0,1),a=0,c=0,l=0;for(let h=Math.ceil(r/2);h<=Math.floor(1.5*r);h++)for(let d of[0,t-1]){let f=s(h,d,2);a+=f-s(h,i,2),c+=(s(h-1,d,2)-2*f+s(h+1,d,2))**2,l++}let u=Math.atan2(s(e-1,i,0),s(e-1,i,2))*180/Math.PI;return[(o-.38)/.005,(a/l-.02)/8e-4,Math.sqrt(c/l)/13e-5,(u-28)/.82]}function Mh(n,e,t,i){let r=Math.max(0,Math.min(t.length-1,i)),s=Math.min(Math.floor(r),t.length-2),o=r-s,a=h=>t[s][h].map((d,f)=>d*(1-o)+t[s+1][h][f]*o),c=a("traits"),l=rr(n,[...c,...e]),u=sr(n,l);return{traits:c,scores:l,surface:u,measures:gc(u,n.grid),linear:a("measures")}}function mp(n,e,t){let r=t.slice(1).map((s,o)=>{let a=t[o],c=Array.from({length:9},(h,d)=>Mh(n,e,[a,s],d/8)),l=c.map(()=>0),u=c.map(h=>(h.measures[2]-h.linear[2])**2);for(let h of[.16,.08,.04,.02,.01])for(let d=1;d<8;d++){let{traits:f,linear:m}=c[d],y=p=>650*((p-l[d-1])**2+(p-l[d+1])**2),g=l[d];for(let p of[g-h,g+h]){let x=f[2]+p;if(Math.abs(x)>1)continue;let w=Xn(n,[...f.with(2,x),...e]),v=(gc(w,n.grid)[2]-m[2])**2;v+y(p)<u[d]+y(l[d])&&(l[d]=p,u[d]=v)}}return l});return(s,o)=>{let a=Math.min(r.length,Math.max(0,s));if(Number.isInteger(a))return o;let c=Math.floor(a),l=(a-c)*8,u=Math.floor(l),h=l-u,d=r[c],f=d[u]*(1-h)+d[u+1]*h;if(!f)return o;let m=o.traits.with(2,o.traits[2]+f),y=Xn(n,[...m,...e]);return{traits:m,measures:gc(y,n.grid),linear:o.linear}}}function In(n,e){let t=.26*Math.sin(.55*n+.16*e)+.17*Math.sin(.68*e-.35*n)+.09*Math.sin(1.17*n+.9*e),i=je.smoothstep(Math.hypot(n,e),8,24);return t+i*(1.15+1.02*Math.sin(.27*n+.22*e)+.66*Math.cos(.45*e))}function mt(n){let e=Math.sin(n*17.13+11.2)*43758.545;return e-Math.floor(e)}function V_(){let n=new Gt(80,80,256,256),e=n.attributes.position,t=[];for(let o=0;o<e.count;o++){let a=e.getX(o),c=-e.getY(o);e.setZ(o,In(a,c)-.014);let l=je.smoothstep(Math.hypot(a,c),9,18),u=.5+.31*Math.sin(.76*a+Math.sin(c))+.19*Math.cos(1.48*c-a*.53),h=(.63+.31*mt(o)+.28*u)*(1-.37*l);t.push(h*(.78+.48*u),h,h*(.95-.28*u))}n.setAttribute("color",new Ge(t,3)),n.computeVertexNormals();let i=new Uint8Array(128*128*4);for(let o=0;o<i.length;o+=4){let a=152+103*mt(o);i.set([a,a,a,255],o)}let r=new Po(i,128,128);r.wrapS=r.wrapT=bo,r.repeat.set(22,22),r.magFilter=Cn,r.minFilter=Ei,r.generateMipmaps=!0,r.needsUpdate=!0;let s=new kt(n,new vn({color:5269049,map:r,vertexColors:!0}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function H_(){let n=new bt,e=[],t=[],i=[];for(let l=0;l<6;l++){let u=l*2.4,h=.37+.31*mt(l),d=.68+.48*mt(19+l),f=Math.sin(u),m=Math.cos(u);for(let[g,p]of[[0,-.048],[0,.048],[.56,-.034],[.56,.034],[1,0]]){let x=.14+h*g*g;e.push(x*f+p*m,g*d,x*m-p*f),t.push(.23+.95*g,.29+.77*g,.18+.54*g)}let y=l*5;i.push(y,y+1,y+2,y+2,y+1,y+3,y+2,y+3,y+4)}n.setIndex(i),n.setAttribute("position",new Ge(e,3)),n.setAttribute("color",new Ge(t,3)),n.computeVertexNormals();let r={value:new O(0,0,1)},s=new vn({side:Mt,vertexColors:!0});s.onBeforeCompile=l=>{l.uniforms.meadowAir=r,l.vertexShader=`uniform vec3 meadowAir;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 root = instanceMatrix[3].xz;
      float sway = sin(meadowAir.x*2.15-dot(root,vec2(.91,.46)));
      transformed.x += meadowAir.y*position.y*position.y*(.31+.15*sway);
      transformed.y *= meadowAir.z;
    `)};let o=new Dt(n,s,26800);o.receiveShadow=!0;let a=new ct,c=new ge;for(let l=0;l<o.count;l++){let u=l>=21500,h=(mt(5*l)-.5)*(u?34:26),d=(mt(5*l+1)-.5)*(u?28:20),f=.5+.28*Math.cos(1.3*h+d)+.22*Math.sin(2*d-.72*h),m=(.085+.188*f+.105*mt(5*l+2))*(u?1.55:1);a.position.set(h,In(h,d)-.025,d),a.rotation.y=mt(5*l+3)*Math.PI*2;let y=u?.4:.21+.08*f;a.scale.set(y,m,y),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,c.setHSL(.18+.12*f,.46,.115+.078*f+.104*mt(5*l+4)))}return{grass:o,air:r}}function W_(){let n=new cn(1,13,9),e=n.attributes.position,t=[],i=[],r=Array.from(n.index.array);for(let a=0;a<e.count;a++){let c=new O().fromBufferAttribute(e,a),l=.79+.085*Math.sin(6*c.x+4*c.y)*Math.cos(5*c.z-3*c.y)+.066*Math.sin(13*c.z+c.x),u=.58+.29*c.y+.15*l;t.push(...c.multiplyScalar(l).toArray()),i.push(u,u,u*.86)}n.dispose();let s=new O(0,1,0);for(let a=0;a<82;a++){let c=new O().setFromSphericalCoords(1,Math.acos(1-2*(a+.5)/82),a*2.4),l=new O().crossVectors(c,s).normalize(),u=new O().crossVectors(l,c),h=c.clone().multiplyScalar(.77+.19*mt(53+a));for(let d=0;d<4;d++){let f=4*a+d,m=d*1.57+a,y=l.clone().multiplyScalar(Math.cos(m)).addScaledVector(u,Math.sin(m)),g=new O().crossVectors(c,y).multiplyScalar(.05+.064*mt(f)),p=h.clone().addScaledVector(y,.1),x=h.clone().addScaledVector(y,.22+.1*mt(530+f)).addScaledVector(c,.08),w=t.length/3,v=(.84+.38*c.y)*(.81+.54*mt(f+211));for(let E of[h,p.clone().sub(g),x,p.clone().add(g)])t.push(...E.toArray()),i.push(v*1.14,v,v*.76);r.push(w,w+1,w+2,w,w+2,w+3)}}let o=new bt;return o.setIndex(r),o.setAttribute("position",new Ge(t,3)),o.setAttribute("color",new Ge(i,3)),o.computeVertexNormals(),o}function G_(){let r=new Dt(new ir(.44,1,1,8),new vn({color:6441271}),616),s=new Dt(W_(),new vn({vertexColors:!0,side:Mt}),88*12+370),o=new ct,a=new ge,c=new O(0,1,0),l=new O;function u(d,f,m,y){l.subVectors(m,f),o.position.lerpVectors(f,m,.5),o.scale.set(y,l.length(),y),o.quaternion.setFromUnitVectors(c,l.normalize()),o.updateMatrix(),r.setMatrixAt(d,o.matrix)}function h(d,f,m,y,g,p){o.position.copy(f),o.rotation.set(.32*mt(d),d*2.4,.52*mt(d+32)-.26),o.scale.set(m,y,m*(.74+.32*mt(d+123))),o.updateMatrix(),s.setMatrixAt(d,o.matrix),s.setColorAt(d,a.setHSL(g,.43,p))}for(let d=0;d<88;d++){let f=d*2.39996,m=14.7+mt(d)*10,y=m*Math.cos(f),g=m*.84*Math.sin(f),p=2.45+mt(d+204)*3.7,x=new O(y,In(y,g)-.09,g),w=x.clone().add(new O(.23*Math.sin(f),p*.85,.21*Math.cos(f))),v=.208+.105*mt(d+83),E=.17+.095*mt(d+44),b=d*7;u(b,x,w,.032*p);for(let S=0;S<12;S++){let M=d*12+S,A=S*2.4+f,_=S/11,C=p*E*Math.sqrt(1-_)*(.83+.33*mt(M)),P=x.clone().lerp(w,.49+.6*_);P.x+=C*Math.cos(A),P.z+=C*Math.sin(A),S<6&&u(b+S+1,x.clone().lerp(w,.25+.45*_),P,.014*p);let F=p*(.145+.09*mt(M+51));h(M,P,F,F*(.78+.48*mt(M+41)),v,.092+.054*_+.055*mt(M))}}for(let d=0;d<370;d++){let f=2.4*d,m=1+.66*mt(d+701),y=Math.cos(f)*14.6*m,g=Math.sin(f)*10.9*m,p=.38+mt(d+502)*1.21,x=new O(y,In(y,g)+p*.26,g);h(88*12+d,x,p,p*.72,.184+.092*mt(d+91),.11+.093*mt(d+302))}return s.receiveShadow=r.receiveShadow=!0,{trunks:r,leaves:s}}function gp(n,e,t){let i=V_(),{grass:r,air:s}=H_(),{trunks:o,leaves:a}=G_(),c=[i,r,o,a];n.add(...c),e.shadowMap.enabled=!0,e.shadowMap.type=Io,t.castShadow=!0,t.shadow.mapSize.set(1536,1536),Object.assign(t.shadow.camera,{left:-15,right:15,bottom:-15,top:15,near:.3,far:55}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=.021,t.shadow.bias=-35e-5,a.castShadow=o.castShadow=!0;let l=new ge(1.7,.73,.32),u=new ge(1.2,1.16,1.5);return{floor:i,draw(h,d){let f=h?.frost??0,m=h?.amber??0;s.value.set(d?.time??0,d?.breeze??0,1-.95*f),r.visible=f<1,r.material.color.set(16777215).lerp(l,m).lerp(u,f),a.material.color.copy(r.material.color),t.shadow.intensity=.78-.45*(d?.rain??0)},dispose(){i.material.map.dispose();for(let h of c)n.remove(h),h.geometry.dispose(),h.material.dispose(),h.isInstancedMesh&&h.dispose();t.shadow.dispose()}}}var Eh=16,tn=9;function yp(){let n=[];for(let e=-5;e<=5;e++)for(let t=-7;t<=7;t++){let i=n.length+1,r=(t+.32*(e%2)+.25*Math.sin(13.73*i))*1.58+.43*Math.sin(e*.87+t*.43),s=(e+.23*Math.sin(5.27*i))*1.42+.46*Math.sin(t*.81-e*.23),o=1.35+.24*Math.cos(1.4*r+s)+.18*Math.sin(5.6*i),a=.69+.14*Math.sin(8.75*i),c=Math.sin(r*.68+s*.39+.8*Math.sin(s*.76)+.5)>0;n.push({across:r,depth:s,height:o,size:a,corrected:c,turn:i*2.4,ground:In(r,s)})}return n}function yc({across:n,depth:e},t){if(t===2)return 0;let i=t===1?Math.hypot(n,e)/11:.5+n/20;return Math.round(Math.min(1,Math.max(0,i))*(tn-1))}function xp(n,e,t){let i=mp(n,e,t);return(r,s)=>{let o=1-Math.cos(2*Math.PI*(r/Eh-s/tn)),a=Mh(n,e,t,o);return[a.traits,i(o,a).traits]}}var yM=[0,zt/2,zt];function wp(n){let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}function Th(n,e=!1){let t=Math.max(0,Math.min(zt,n)),i=e?1:wp((Math.min(t,zt-t)-1)/7);return{weights:Array.from({length:tn},(s,o)=>wp((t-6-8*o/(tn-1))/4)),shot:11+12*i,chapter:t<6?0:t<18?1:2}}function Bo(n,e,t,i){let{reference:r,current:s}=t;if(i===0)return r.surface;if(i===1)return s.surface;let o=r.traits.map((a,c)=>a+(s.traits[c]-a)*i);return Xn(n,[...o,...e])}var{lerp:Or,smootherstep:Nr,clamp:xc}=je;function vp(n,e,t,i,r){let s=e.map(([E,b])=>{let S=new O(2*E-1,1-2*b,.5).unproject(n).sub(n.position),M=n.position.clone().addScaledVector(S,(1.5-n.position.y)/S.y);return M.x=xc(M.x,-9,9),M.z=xc(M.z,-6,6),M.y=In(M.x,M.z)+1.5,M}),o=[0];for(let E=1;E<e.length;E++){let[b,S]=e[E-1];o.push(o.at(-1)+Math.hypot((e[E][0]-b)*n.aspect,e[E][1]-S))}function a(E){let b=o.at(-1)*E,S=o.findIndex(M=>M>b);return S<1?s.at(-1).clone():s[S-1].clone().lerp(s[S],(b-o[S-1])/(o[S]-o[S-1]))}let c=a(.5),l=1/0,u,h;for(let E of t){let b=new O(E.across,E.ground+(E.referenceHeight??E.height)+.15*E.size,E.depth),S=b.clone().project(n),M=i(.5+.5*S.x,.5-.5*S.y),A=c.distanceToSquared(b)+.36*(M-(tn-1)/2)**2;A<l&&(l=A,u=E,h=b)}h.y=u.ground+u.height+.15*u.size;function d(E,b){let S=Array.from({length:6},(M,A)=>{let _=Or(E,b,A/6),C=a(_).multiplyScalar(2);for(let P of[-.05,.05])C.add(a(xc(_+P,0,1)));return C.multiplyScalar(.25).lerp(h,(A/6)**3)});return S.push(h),new cc(S)}let f=d(0,.5),m=d(1,.5),y=s.at(-1).x<s[0].x?-1:1,g=Math.min(.94,Math.max(.32,Math.abs(s[0].z-s.at(-1).z)/8)),p=r.eye.clone().sub(r.center),x=Math.atan2(p.x,p.z),w=Math.asin(p.y/r.distance),v=u.size*Or(4.1,2.76,Nr(n.aspect,.52,1.6));return E=>{let b=xc(E,0,zt);if(b===0||b===zt)return r;let S=zt-b,M=Math.min(b,S),A=Nr(M,0,6.5),_=Nr(b,6,11)*(1-Nr(b,15,20)),C=b<12?Nr(b,2,11):Nr(S,1,9),P=b<12?f:m,F=P.getLength()<.001?h:P.getPointAt(C),k=r.center.clone().lerp(F,A),B=y*(Nr(b,3,21)-.5)*g*2,U=Or(Or(r.distance,5.4,A),v,_),z=Or(w,Or(.47,.93,_),A);return{eye:new O().setFromSphericalCoords(U,Math.PI/2-z,Or(x,B,A)).add(k),center:k,distance:U,detail:_,aperture:A*(1.35+2.4*_)}}}var{smoothstep:TM}=je;function _p(n=15){let e=new bt,t=[];for(let r=0;r<1500;r++)t.push(n*(r*.618034%1-.5),5*(r*.367879%1),n*(r*.414214%1-.5));e.setAttribute("position",new Ge(t,3));let i=new Wt({transparent:!0,depthWrite:!1,uniforms:{weather:{value:new $e},flurry:{value:1}},vertexShader:`uniform vec2 weather;
      varying float intensity;
      void main(){
        vec3 flake=position;
        flake.y=mod(position.y-weather.x*(.38+.14*cos(position.x*12.)),5.);
        flake.x+=weather.y*.41*sin(1.2*weather.x+position.z);
        vec4 view=modelViewMatrix*vec4(flake,1.);
        intensity=smoothstep(.34,1.35,-view.z)*(1.-smoothstep(6.,13.,-view.z));
        gl_PointSize=clamp(13./max(.25,-view.z),1.5,8.);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`varying float intensity;
      uniform float flurry;
      void main(){
        gl_FragColor=vec4(.89,.94,1.,.85*flurry*intensity*(1.-smoothstep(.06,.5,length(gl_PointCoord-.5))));
        #include <colorspace_fragment>
      }`});return new Ts(e,i)}var{smoothstep:Fn,clamp:$_}=je;function bp(n){let e=$_(n,0,zt),t=1-Fn(e,1.6,6),i=Fn(e,2.6,4.6)*(1-Fn(e,6,8.6)),r=Fn(e,7,9.5)*(1-Fn(e,11,14)),s=Fn(e,3,6)*(1-Fn(e,10,14)),o=.56+.48*i+.72*Fn(e,12,16)-1.03*Fn(e,18,22);return{time:e,mist:t,rain:i,sun:r,wet:s,breeze:o}}function Fs(n,e,t){let{time:i,breeze:r}=e,s=i*2.15-n.across*.91-n.depth*.46,o=.43+.68*Math.sin(s)+.23*Math.cos(s*1.68+n.turn),a=n.height*t*r;return{across:.12*a*o,depth:.048*a*Math.sin(s*1.18+n.turn)}}function Z_(){let n=new bt,e=[];for(let i=0;i<5200;i++){let r=23*(i*.618034%1-.5),s=18*(i*.414214%1-.5),o=5*(i*.754878%1);e.push(r,o,s,r,o,s)}n.setAttribute("position",new Ge(e,3));let t=new Wt({transparent:!0,depthWrite:!1,uniforms:{storm:{value:new $e}},vertexShader:`uniform vec2 storm;
      varying float alpha;
      void main(){
        float tail = float(gl_VertexID % 2);
        float speed = 4.4+sin(position.z*5.2);
        float height = mod(position.y-storm.x*speed,5.0)+tail*.029*speed;
        vec3 drop = vec3(position.x-.17*height,height,position.z);
        vec4 view = modelViewMatrix*vec4(drop,1.0);
        alpha = storm.y*mix(.52,.04,tail)*smoothstep(.35,1.6,-view.z)*(1.-smoothstep(5.,13.,-view.z));
        gl_Position = projectionMatrix*view;
      }`,fragmentShader:`varying float alpha;
      void main(){
        gl_FragColor=vec4(.78,.89,1.,alpha);
        #include <colorspace_fragment>
      }`});return new ac(n,t)}function j_(n){let e=new cn(1,9,5),t=e.attributes.position;for(let c=0;c<t.count;c++){let l=t.getX(c),u=t.getZ(c);t.setY(c,.13*t.getY(c)+.3*l*l+.21*u*u),t.setZ(c,u*(.54+.21*l))}e.computeVertexNormals();let i=new Dt(e,new Bi({side:Mt}),n.length*3);i.frustumCulled=!1;let r=new ct,s=new ge,o=Array.from({length:i.count},(c,l)=>{let u=n[l%n.length],h=l*2.39996,d=13.2+5.4*(l*.716173%1),f=2.55+.52*Math.cos(h);return{site:u,twist:h,release:d,duration:f,color:u.corrected?16740737:16762970}});function a(c){if(i.count=0,i.visible=c>13.2&&c<21.8,!!i.visible){for(let{site:l,twist:u,release:h,duration:d,color:f}of o){let m=c-h;if(m<=0||m>=d)continue;let y=m/d,g=Math.sin(y*Math.PI),p=.22*l.size*Fn(y,0,.1)*(1-Fn(y,.86,1)),x=l.height*(1-.31*Fn(h,14,21)),w=l.across+.31*Math.cos(u)+1.41*y+.28*g*Math.sin(5*m+u),v=l.depth+.38*Math.sin(u)+.37*g*Math.cos(3.1*m+u),E=In(w,v)+.03;r.position.set(w,E+(l.ground+x-E)*(1-y**1.45)+g*(.26+.12*Math.cos(6*m+u)),v),r.rotation.set(3.7*m+u,u+m*2.5,.68*Math.sin(4*m+u)),r.scale.setScalar(p),r.updateMatrix(),i.setMatrixAt(i.count,r.matrix),i.setColorAt(i.count,s.set(f)),i.count++}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}}return{mesh:i,draw:a}}function Ap(n,e){let t=Z_(),i=j_(e),r=new ge(12768973),s=new ge(8428202);return n.add(t,i.mesh),{apply(o,a){if(t.visible=!!o?.rain,i.draw(o?.time??0),!o)return;let{time:c,mist:l}=o;t.material.uniforms.storm.value.set(c,o.rain),n.fog.color.lerp(r,l*.78).lerp(s,o.rain*.84),a.color.lerp(s,o.rain*.71)},dispose(){n.remove(t,i.mesh),i.mesh.dispose();for(let o of[t,i.mesh])o.geometry.dispose(),o.material.dispose()}}}function Rh(n){let{smoothstep:e,clamp:t}=je,i=t(n,0,zt),r=e(i,0,8),s=e(i,1,8),o=e(i,12,17),a=e(i,14,21),c=e(i,18,23);return{chapter:Math.min(3,Math.floor(i*4/zt)),stem:.39+.61*r-.31*a,core:.31+.69*s,leaf:.54+.46*r-.23*a-.41*c,petal:(.32+.68*s)*(1-a),tilt:1.02*(1-s)-.95*a,spring:1-r,amber:o,wilt:a,frost:c,snow:e(i,18,21),time:i}}function Sp({scene:n,sites:e,stems:t,leaves:i,disks:r,pollen:s,petals:o,sunlight:a,floor:c}){let l=c.material.color.clone(),u=_p(26);u.visible=!1,n.add(u);let h=i.instanceMatrix.array.slice(),d=i.instanceColor.array.slice(),f=[r,s].map(C=>({mesh:C,initial:C.instanceMatrix.array.slice(),perPlant:C.instanceMatrix.count/e.length})),[m,y,g,p,x]=[10930511,13863477,10964002,7824213,10069685].map(C=>new ge(C)),w=new ge,v=new ge(16760698),E=new ge(13755903),b=new ge(4797730),S=new ge(13229034),M,A=new Map;function _(C,P,F){if(!C&&!M)return;let{stem:k,core:B,leaf:U,spring:z,amber:L,wilt:Z,frost:K}=C||Rh(10),$=P||A.size>0||k!==(M?.stem??1);if($){A.clear();for(let[he,N]of e.entries()){let X=P?Fs(N,P,k):{across:0,depth:0};P&&A.set(N,X);let te=he*16,G=t.instanceMatrix.array;G[te+4]=X.across,G[te+6]=X.depth,G[te+12]=N.across+.5*X.across,G[te+13]=N.ground/k+.5*N.height,G[te+14]=N.depth+.5*X.depth}t.instanceMatrix.needsUpdate=!0;for(let he of F.values())for(let N of he){let X=N.instanceMatrix.array,te=N.userData.offsets;for(let[G,ne]of N.userData.sites.entries()){let ye=A.get(ne);for(let xe=te[G];xe<te[G+1];xe++){let Ae=xe*16;X[Ae+12]=ne.across+(ye?.across??0),X[Ae+13]=ne.ground/k+ne.height,X[Ae+14]=ne.depth+(ye?.depth??0)}}N.instanceMatrix.needsUpdate=!0}}if($||B!==1||M?.core<1)for(let{mesh:he,initial:N,perPlant:X}of f){let te=he.instanceMatrix.array;if(!P&&B===1&&k===1)te.set(N);else for(let G=0;G<he.instanceMatrix.count;G++){let ne=e[Math.floor(G/X)],ye=A.get(ne),xe=G*16;for(let Ae=0;Ae<12;Ae++)te[xe+Ae]=N[xe+Ae]*B;te[xe+12]=ne.across+(N[xe+12]-ne.across)*B+(ye?.across??0),te[xe+13]=ne.ground/k+ne.height+(N[xe+13]-ne.height-ne.ground)*B,te[xe+14]=ne.depth+(N[xe+14]-ne.depth)*B+(ye?.depth??0)}he.instanceMatrix.needsUpdate=!0}let ie=i.instanceMatrix.array;for(let he=0;he<i.instanceMatrix.count;he++){let N=e[Math.floor(he/13)],X=he*16;for(let te=0;te<12;te++)ie[X+te]=h[X+te]*U;if(ie[X+12]=N.across+(h[X+12]-N.across)*U,ie[X+13]=N.ground+(h[X+13]-N.ground)*k,ie[X+14]=N.depth+(h[X+14]-N.depth)*U,P){let te=A.get(N),G=(h[X+13]-N.ground)/N.height;ie[X+12]+=te.across*G,ie[X+14]+=te.depth*G,ie[X+1]+=.06*U*P.breeze*Math.sin(P.time*4.8+he*2.2)}w.fromArray(d,he*3).lerp(m,.46*z).lerp(he%3?y:g,L*.76),w.lerp(p,Z).lerp(x,K*(.26+.54*Math.sin(he*1.72)**2)),C&&w.multiplyScalar(1-(.18*L+.26*K)*(he%5)/4),i.setColorAt(he,w)}i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0,t.scale.y=r.scale.y=s.scale.y=k,t.material.color.set(16777215).lerp(v,L).lerp(p,Z),o.color.set(16777215).lerp(v,.6*L).lerp(p,Z),a.color.set(16770746).lerp(v,.78*L).lerp(E,K),n.fog.color.set(1518370).lerp(b,L).lerp(S,K),c.material.color.copy(l).lerp(b,L).lerp(S,K),u.visible=!!(P&&C?.snow),u.visible&&(u.material.uniforms.weather.value.set(C.time,1),u.material.uniforms.flurry.value=C.snow),M=C}return{apply:_,dispose(){n.remove(u),u.geometry.dispose(),u.material.dispose()}}}var K_=`
  varying float specimen;
  uniform float moisture;
  float speck(vec2 seed) {
    vec3 bits = fract(vec3(seed.xyx)*vec3(.1031,.1030,.0973));
    bits += dot(bits,bits.yzx+33.33);
    return fract((bits.x+bits.y)*bits.z);
  }
  float filament(float pitch,float width) {
    float footprint = fwidth(pitch);
    float dist = abs(fract(pitch+.5)-.5);
    return (1.-smoothstep(width,width+max(.001,footprint),dist))*(1.-smoothstep(.14,.65,footprint));
  }
  vec3 bead(vec2 coord,float seed) {
    vec2 cell = floor(coord);
    float pick = speck(cell+seed);
    vec2 offset = vec2(speck(cell.yx+seed+4.),speck(cell+seed+28.));
    float radius = (.065+.245*pick*pick)*smoothstep(0.,.84,moisture);
    vec2 point = (fract(coord)-.5-.35*(offset-.5))/max(radius,.001);
    float edge = 1.-smoothstep(.91,1.,length(point));
    float coverage = smoothstep(.43,.73,pick)*smoothstep(.01,.32,moisture);
    coverage *= 1.-smoothstep(.05,.2,length(fwidth(coord)));
    return vec3(point*edge,edge*coverage);
  }
`,J_=`
  float along = 1.-vUv.y;
  float across = vUv.x*2.-1.;
  vec2 positionOnPetal = vec2(vUv.x*.65,along);
  vec3 dew = bead(positionOnPetal*6.5+specimen,17.+specimen);
  vec3 spray = bead(positionOnPetal*13.0+specimen,43.+specimen);
  spray.z *= .74;
  if (dew.z<.01) dew = spray;
  dew.z *= smoothstep(.18,.38,along)*(1.-smoothstep(.81,.97,abs(across)))*(1.-smoothstep(.9,1.,along));
  vec3 dome = vec3(dew.xy,sqrt(max(.001,1.-dot(dew.xy,dew.xy))));
  vec3 ray = refract(vec3(0.,0.,-1.),dome,1./1.333);
  vec2 coord = vec2(across,along)+ray.xy*vec2(.11,.042)*dew.z;
  float tissueWidth = smoothstep(.01,.23,along)*(1.-smoothstep(.9,1.,along));
  float fibre = coord.x*(.82+.34*coord.y)+.025*sin(6.*coord.y+coord.x*4.+specimen);
  float rib = filament(fibre*4.7,.026)*tissueWidth;
  float forks = filament(10.2*fibre+.6*sin(along*4.1+specimen+fibre*3.),.02)*tissueWidth;
  float fine = filament(fibre*31.+.16*sin(11.*coord.y+specimen+fibre*9.),.034)*tissueWidth;
  float edge = max(smoothstep(.73,1.,abs(across)),smoothstep(.83,1.,along));
  float rim = max(smoothstep(.955,1.,abs(across)),smoothstep(.974,1.,along));
  float grain = speck(floor(coord*vec2(390.,620.))+specimen)-.5;
  grain *= 1.-smoothstep(.001,.006,length(fwidth(coord)));
  float down = .03*fine;
  float throat = 1.-smoothstep(.13,.53+.03*sin(23.*fibre),along);
  float veins = .15*rib+.074*forks+.062*fine;
  float shade = 1.-.34*smoothstep(.26,.98,-across)*tissueWidth;
  diffuseColor.rgb *= shade*(1.-.38*throat)*(.96+.11*grain-veins*(1.-.59*along));
  diffuseColor.rgb += vec3(.13,.049,.006)*throat*(.6+.4*fine);
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(1.,.83,.67),(.086*edge+.105*rim)*along);
  float scatter = (.12+.32*edge+.16*along+.12*rim)*(1.-.75*veins)*(1.-.6*throat);
`,Q_=`
  float lengthwise = vUv.x;
  float span = abs(2.*vUv.y-1.);
  float arch = lengthwise*8.7-span*(1.31-.76*lengthwise)-.22*span*span;
  float branches = filament(arch+.12*sign(vUv.y-.5)+.06*sin(11.*lengthwise+specimen),.022);
  float rib = 1.-smoothstep(.008,.024+fwidth(span),span);
  float patchwork = speck(floor(vUv*vec2(113.,51.))+specimen);
  float fine = filament(span*14.+arch*.94+.07*sin(43.*lengthwise),.028);
  float edge = smoothstep(.84,1.,span);
  float down = filament(lengthwise*132.+.35*span,.08)*edge;
  float scatter = .22+.43*edge;
  diffuseColor.rgb *= .8+.22*patchwork+.081*fine+.2*edge;
  diffuseColor.rgb += vec3(.136,.178,.036)*(.73*rib+.36*branches*(1.-span)+.1*fine);
`,eb=`
  vec3 eye = normalize(vViewPosition);
  float grazing = pow(max(0.,1.-abs(dot(normal,eye))),2.);
  float backLight = max(0.,dot(-normal,directionalLights[0].direction));
  outgoingLight += diffuseColor.rgb*directionalLights[0].color*backLight*scatter;
  outgoingLight += vec3(1.,.89,.71)*(grazing*(.04+.17*scatter)+down*(.11+.43*grazing));
`,tb=`
  float through = max(0.,dot(eye,-directionalLights[0].direction));
  outgoingLight += sqrt(max(vec3(0.),diffuseColor.rgb))*directionalLights[0].color*scatter*(.034+.26*through*through)*(.4+.6*edge);
  vec3 excess = max(outgoingLight-.68,vec3(0.));
  outgoingLight = min(outgoingLight,vec3(.68))+excess/(1.+3.25*excess);
  vec3 sky = normalize(vec3(-.43,.56,.69));
  float gleam = pow(max(0.,dot(dome,sky)),54.);
  float shine = pow(max(0.,dot(dome,normalize(vec3(.35,-.47,.81)))),15.);
  float border = 1.-smoothstep(.06,.57,dome.z);
  vec3 water = outgoingLight*(.71-.46*border+.57*shine);
  water += vec3(.62,.83,1.)*(.07+.23*border)+vec3(1.45*gleam+.26*shine);
  outgoingLight = mix(outgoingLight,water,dew.z);
`;function Ph(n,e){let t=new Bi({side:Mt,vertexColors:!0,specular:n?4596513:1582100,shininess:n?32:24});return t.defines={USE_UV:1},t.customProgramCacheKey=()=>n?"meadow-petal":"meadow-leaf",t.onBeforeCompile=i=>{i.uniforms.moisture=e,i.vertexShader=`varying float specimen;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      specimen = fract(float(gl_InstanceID%8)*.618034+instanceMatrix[0].x*3.1)*9.7;
    `),i.fragmentShader=K_+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(n?J_:Q_)).replace("#include <opaque_fragment>",eb+(n?tb:"")+`
#include <opaque_fragment>`)},t}var oi=55;function Bs(){let n=[[.64,-.34],[.81,.19],[.96,.42],[.54,.3],[.18,.24],[.115,.89],[.36,.97],[.36,1.11],[0,1.19]],e=[.19,.48,.98,.58,.32,.92,.97,1,.96],t=new lc(n.map(([c,l])=>new $e(c,l)),10),i=t.attributes.position,r=[];for(let c=0;c<i.count;c++){let l=c%n.length,u=Math.floor(c/n.length)%2;l===2&&i.setY(c,.38+.12*u),l>=6&&i.setX(c,.72*i.getX(c));let h=e[l];r.push(h,h*(.55+.45*h),h*(l>=6?1.58:.68))}t.setAttribute("color",new Ge(r,3));let s=(n.length-1)*6;t.setIndex(Array.from(t.index.array).filter((c,l)=>l%s<s-3)),t.computeVertexNormals();let o=t.attributes.normal,a=i.count-n.length;for(let c=0;c<n.length-1;c++){let l=new O().fromBufferAttribute(o,c).add(new O().fromBufferAttribute(o,a+c)).normalize();o.setXYZ(c,l.x,l.y,l.z),o.copyAt(a+c,o,c)}for(let c=n.length-1;c<i.count;c+=n.length)o.setXYZ(c,0,1,0),t.attributes.uv.setX(c,Math.min(1,(Math.floor(c/n.length)+.5)/t.parameters.segments));return t}function Mp(){let n=new Bi({side:Mt,vertexColors:!0,specular:4601623,shininess:18});return n.defines={USE_UV:1},n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 grain = floor(vUv*vec2(40.,18.));
      float dust = fract(sin(dot(grain,vec2(26.13,9.77)))*2347.);
      float detail = 1.-smoothstep(.025,.16,length(fwidth(vUv)));
      diffuseColor.rgb *= .96+.26*(dust-.5)*detail;
      diffuseColor.rgb += vec3(.42,.25,.05)*smoothstep(.68,1.,dust)*smoothstep(.53,.86,vUv.y)*detail;
      diffuseColor.rgb += vec3(.21,.155,.036)*smoothstep(.62,.91,vUv.y);
    `)},n}var zr=Math.PI*2,Ep=["rose","tulip","sunflower","lavender","grass"],nb={rose:1.15,tulip:1.02,sunflower:1.94,lavender:1.36,grass:1.02};function Tp(n){let e=[],t=[];for(let[i,r]of n.entries()){let{across:s,depth:o,turn:a}=r,c=Math.sin(.81*s+.45*o)+Math.cos(.94*o-.31*s);if(Math.hypot(s,o)<1||Math.sin(i*1.87+c*2)>.69){e.push(r);continue}let l=Ep[Math.max(0,Math.min(4,Math.floor(2.5+c*1.38+.54*Math.cos(i*2.4))))];l==="sunflower"&&o>0&&Math.abs(s)<1.8&&(l="tulip");let u=nb[l]*(1+.13*Math.cos(a*1.7));t.push({site:r,kind:l,height:u})}return{original:e,companions:t}}function Cp(){let n=[],e=[],t=[],i=new ge;function r(o,a,c,l){i.set(c);let u=n.length/3;for(let h=0;h<=o;h++)for(let d=0;d<=a;d++){let[f,m,y,g]=l(h/o,d/a);if(n.push(f,m,y),e.push(i.r*g,i.g*g,i.b*g),h&&d){let p=u+h*(a+1)+d,x=p-a-1;t.push(x-1,x,p,x-1,p,p-1)}}}function s(){let o=new bt;return o.setIndex(t),o.setAttribute("position",new Ge(n,3)),o.setAttribute("color",new Ge(e,3)),o.computeVertexNormals(),o}return{surface:r,finish:s}}function Uo(n,e,t,i,r){return[e*Math.cos(n)-i*Math.sin(n),t,e*Math.sin(n)+i*Math.cos(n),r]}function ib(n){let{surface:e,finish:t}=Cp(),i=n==="grass",r=n==="lavender",s=n==="tulip",o=i?11:r?7:1;for(let c=0;c<o;c++){let l=c*2.4,u=Math.sqrt(c/o),h=u*(i?.61:.43),d=1-.32*u+.09*Math.sin(c*3.7),f=o>1?.009:n==="sunflower"?.035:.022;if(e(4,6,5731898,(m,y)=>{let g=h*m**1.6;return[g*Math.cos(l)+f*Math.sin(zr*y),d*m,g*Math.sin(l)+f*Math.cos(zr*y),.54+m*.51]}),o>1){let m=[h*Math.cos(l),h*Math.sin(l)];for(let y=0;y<10;y++){let g=y/10,p=(i?.04:.062)*(1-.53*g),x=i?y%2?15254910:16768672:[7361717,9860057,12229875][y%3];e(4,10,x,(w,v)=>{let E=g*.49+w*.107,b=zr*v+y*2.4,S=p*Math.sin(Math.PI*w)*(.79+.24*Math.cos(5*b+y));return[m[0]*(1+E*.71)+S*Math.cos(b),d+E,m[1]*(1+E*.71)+S*Math.sin(b),.38+w*.72+g*.32]})}}}let a=i?44:r?30:s?6:13;for(let c=0;c<a;c++){let l=c*2.4,u=o>1,h=.69+.21*Math.cos(c*4.1),d=i?.018:r?.039:s?.133:.203,f=i?9148239:r?5339490:s?4552785:c%2?2643001:4549426;e(10,u?2:6,f,(m,y)=>{let g=2*y-1,p=u||s?.01:.1+.057*c,x=u||s?h*(1.53*m-.91*m*m):.26*Math.sin(3*m)-.14*m,w=h*m*(s?.65:1),v=Math.sin(Math.PI*m)**(i?.32:.7);return Uo(l+.13*m,w,p+x-d*.28*v*Math.abs(g),d*g*v,.45+.46*m+.21*(1-Math.abs(g)))})}return t()}function rb(n){let{surface:e,finish:t}=Cp(),i=n==="rose",r=n==="tulip",s=i?29:r?6:32;for(let o=0;o<s;o++){let a=i?o*2.39996:zr*o/s,c=i?o/s:o%2,l=i?[11870279,14168660,15948918][Math.floor(3*c)]:r?c?16756101:16769467:c?16756232:16764711;e(i?10:8,8,l,(u,h)=>{let d=2*h-1,f=Math.sin(u*Math.PI*.72),m=d*d;if(i){let p=.032+.13*c+u*(.045+.39*c**2)+.045*Math.sin(u*5)-m*.057*f,x=u*(.43-.24*c)+.13*f-.07*m+.032*Math.cos(4*d+a)*u;return Uo(a+.67*u,p,x,d*(.063+.18*c)*f,.27+.84*u+.15*m)}if(r){let p=.028+(.254+.041*c)*Math.sin(2.47*u)+.094*u**4+.018*m,x=u*(.64+.04*c)-.135*m*u+.012*u*Math.sin(6*d+a);return Uo(a+d*(.64+.1*f),p,x,0,.44+.87*u+.052*Math.cos(d*17))}let y=.099*Math.sin(Math.PI*u)**.65,g=.24+u*(.45+.059*c+.042*Math.sin(a*7));return Uo(a+.048*u,g,.065*Math.sin(4*u)+.054*m-.092*c*u,d*y,.48+.6*u+.15*m)})}if(n==="sunflower"){e(12,64,5318159,(o,a)=>Uo(zr*a,.321*o,.113*(1-o**2),0,.52+.39*o));for(let o=0;o<139;o++){let a=Math.sqrt(o/139)*.308,c=o*2.4;e(3,5,a>.251?12678675:7814413,(l,u)=>{let h=.022*Math.sin(l*Math.PI);return[a*Math.cos(c)+h*Math.cos(u*zr),.097-a**2+.036*l,a*Math.sin(c)+h*Math.sin(u*zr),.42+.75*l]})}}return t()}function Rp(n,e){let t=new Bi({side:Mt,vertexColors:!0,specular:2497555,shininess:22}),i={value:0};t.onBeforeCompile=u=>{u.uniforms.winter=i,u.fragmentShader=`uniform float winter;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight += diffuseColor.rgb*(.13+.29*max(0.,dot(-normal,directionalLights[0].direction)));
      float luminance = dot(outgoingLight,vec3(.2126,.7152,.0722));
      outgoingLight = mix(outgoingLight,vec3(.86,.93,1.)*(.075+.74*luminance),winter);
      #include <opaque_fragment>
    `)};let r=new ct,s=new ge,o=new ge(12031858),a=new ge(12175835),c=Ep.map(u=>{let h=e.filter(f=>f.kind===u);function d(f){let m=new Dt(f,t,h.length);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,n.add(m),m}return{kind:u,plants:h,body:d(ib(u)),head:u==="grass"||u==="lavender"?null:d(rb(u))}});function l(u,h){i.value=u?.frost??0;for(let{kind:d,plants:f,body:m,head:y}of c){if(m.visible=!!u,y&&(y.visible=!!u?.petal),!u)continue;let g=d==="tulip"?(.62+.38*u.petal)*(1-u.wilt):u.petal;for(let[p,{site:x,height:w}]of f.entries()){let v=h?Fs(x,h,u.stem):{across:0,depth:0},E=w*u.stem,b=x.size*1.46*(.46+.54*u.leaf);r.position.set(x.across,x.ground,x.depth),r.rotation.set(0,x.turn,0),r.scale.set(b,E,b),r.updateMatrix(),r.matrix.elements[4]+=v.across,r.matrix.elements[6]+=v.depth,m.setMatrixAt(p,r.matrix),m.setColorAt(p,s.set(16777215).lerp(o,u.amber).lerp(a,u.frost)),y?.visible&&(r.position.set(x.across+v.across,x.ground+E,x.depth+v.depth),r.rotation.set(d==="sunflower"?.66+.15*Math.sin(x.turn):.14*Math.cos(x.turn),x.turn,.14*Math.sin(x.turn),"ZXY"),r.scale.setScalar(g*x.size*1.54),r.updateMatrix(),y.setMatrixAt(p,r.matrix),y.setColorAt(p,s.set(16777215).lerp(o,u.wilt)))}for(let p of[m,y])p?.visible&&p.count&&(p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0)}}return{draw:l,dispose(){for(let{body:u,head:h}of c)for(let d of[u,h])d&&(n.remove(d),d.geometry.dispose(),d.dispose());t.dispose()}}}var Pp=[1,10,17,23];var wc=[[0,16757378,6651304,16758137,16766385,6898759,12618606,2.25,1.12],[10,16773073,4684986,16773068,16775664,7562312,9745083,3.28,1.48],[17,16749924,5586806,16751701,16757649,7618384,11365220,2.65,1.03],[20,9721980,1976663,15696999,12362460,5785448,5850986,.58,.68],[23,4414085,527911,10210047,8498172,4473443,2308449,1.12,.63]].map(([n,...e])=>({time:n,colors:e.slice(0,6).map(t=>new ge(t)),key:e[6],fill:e[7]}));function ko(n){let{clamp:e,smoothstep:t,lerp:i}=je,r=e(n,0,zt),s=wc.findIndex(g=>g.time>r),o=s<0?wc.length-1:s,a=wc[o-1],c=wc[o],l=t(r,a.time,c.time),u=a.colors.map((g,p)=>g.clone().lerp(c.colors[p],l)),h=t(r,1,10)*(1-t(r,10,17)),d=t(r,18,22.4),f=.49-1.05*t(r,1,17)+.8*d,m=.18+1.04*h+.048*d,y=new O().setFromSphericalCoords(24,Math.PI/2-m,Math.PI-f);return{time:r,night:d,light:y,colors:u,key:i(a.key,c.key,l),fill:i(a.fill,c.fill,l),chapter:Math.min(3,Math.floor(r/6))}}function Ip(n,e,t){let{smoothstep:i}=je,r=1-i(e.time,2,9),s=i(e.time,11.8,17),o=r+s,a=i(e.time,17,24),c=new O(t.across-2.7*r+1.2*s,t.ground+2.02+.29*s+.47*a,t.depth-1.5),l=c.clone().add(new O(-1.88*r+2.5*s-3.8*a,.31-.14*a,5.7+a));n.center.lerp(c,o),n.eye.lerp(l,o),n.distance=n.eye.distanceTo(n.center),n.aperture=je.lerp(n.aperture,.61,o)}function Fp(n,e){let{smoothstep:t,lerp:i}=je,r=t(n,0,8),s=t(n,8,16),o=t(n,16,zt),a=r-s,c=s-o,l=new O(e.across+1.2*(1-r)-.95*o,e.ground+2.78+(e.height+.1*e.size-2.78)*a-1.4*c-.28*o,e.depth-1.5*(1-a)),u=l.clone().add(new O(-1.3*(1-r)+1.4*c+.1*o,.17+.94*a+8.7*c+.21*o,6.7-5.24*a-2.9*c-.6*o));return{center:l,eye:u,distance:u.distanceTo(l),aperture:i(.57,2.45,a)*(1-c),detail:a}}function sb(){let n=new bt,e=[];for(let i=1;i<=260;i++){let r=22*(i*.618034%1-.5),s=15*(i*.414214%1-.5);e.push(r,In(r,s)+.64+2.12*(i*.754878%1),s)}n.setAttribute("position",new Ge(e,3));let t=new Wt({transparent:!0,depthWrite:!1,blending:qa,uniforms:{clock:{value:new O}},vertexShader:`uniform vec3 clock;
      varying float pulse;
      void main(){
        float phase=position.z*1.78+position.x*5.14;
        float beat=clock.x*(1.7+.45*sin(phase))+phase;
        vec3 drift=vec3(.48*cos(.38*beat),.18*sin(.78*beat),.42*sin(.41*beat));
        vec4 view=modelViewMatrix*vec4(position+drift,1.);
        pulse=clock.y*(.18+.82*pow(.5+.5*sin(beat),3.))*smoothstep(.5,1.8,-view.z);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(clock.z*.16/max(.5,-view.z),5.,54.);
      }`,fragmentShader:`varying float pulse;
      void main(){
        vec2 coord=gl_PointCoord*2.-1.;
        float radius=dot(coord,coord);
        float halo=exp(-5.*radius)*.26+exp(-98.*radius)*2.6;
        gl_FragColor=vec4(1.,.86,.22,pulse*halo);
      }`});return new Ts(n,t)}function Bp(n,e,t,i){let r=sb();r.visible=!1,n.add(r);let s=!1;return{apply(o,a){if(!o&&!s)return;if(s=!!o,r.visible=!!o?.night,!o){t.color.set(16774895),t.groundColor.set(7560264),t.intensity=1.55,i.horizon.value.set(16767399),i.zenith.value.set(7771310),i.day.value=1,i.moon.value=0;return}let[c,l,u,h,d,f]=o.colors;e.position.copy(o.light),e.color.copy(u),e.intensity=o.key,t.color.copy(h),t.groundColor.copy(d),t.intensity=o.fill,i.horizon.value.copy(c),i.zenith.value.copy(l),i.day.value=1-o.night,i.moon.value=o.night,n.fog.color.copy(f),n.fog.density=o.density??.048+.016*o.night,r.material.uniforms.clock.value.set(o.time,o.night,a)},dispose(){n.remove(r),r.material.dispose(),r.geometry.dispose()}}}var GM=Math.PI*2;var qM=`
varying vec4 vTissue;
#ifdef MUSEUM_MACRO
varying vec2 vGirth;
varying float vScale;
#endif
uniform float veinDetail;
uniform float petalLight;
uniform float epidermis;
uniform float cellAspect;
uniform vec3 fusion;
uniform vec3 rayColor;
float hashCell(vec2 cell) {
  vec3 point = fract(vec3(cell.xyx) * vec3(.1031, .1030, .0973));
  point += dot(point, point.yzx + 33.33);
  return fract((point.x + point.y) * point.z);
}
float grain(vec2 coord) {
  vec2 cell = floor(coord);
  vec2 part = fract(coord);
  part = part*part*(3.0-2.0*part);
  return mix(mix(hashCell(cell), hashCell(cell+vec2(1,0)), part.x),
             mix(hashCell(cell+vec2(0,1)), hashCell(cell+vec2(1)), part.x),part.y);
}
float stripe(float coord, float radius) {
  float aa = max(0.001, fwidth(coord));
  return (1.0-smoothstep(radius-aa, radius+aa, abs(coord))) * min(1.0, radius*2.0/aa);
}
float filaments(float phase, float radius) {
  float footprint = max(.001, fwidth(phase));
  float distanceToRib = abs(fract(phase + .5) - .5);
  return (1.0 - smoothstep(radius - footprint, radius + footprint, distanceToRib))
    * min(1.0, radius * 2.0 / footprint) * (1.0 - smoothstep(.25, .56, footprint));
}
#ifdef FORM_RELIEF
#ifdef MUSEUM_MACRO
float barkRidge() {
  float seed = fract(vTissue.w);
  vec2 ring = normalize(vGirth);
  float along = vTissue.y;
  vec2 bend = .14*vec2(sin(along*9.+seed*8.),cos(along*11.-seed*7.));
  vec2 grainUV = ring+bend+vec2(.03,.07)*grain(ring*4.+along*13.);
  float plate = grain(grainUV*6.+seed*31.);
  float split = grain(grainUV*18.+seed*53.);
  float rough = grain(ring*38.+along*89.);
  return .52*plate+.33*split+.15*rough;
}
#endif
float petalFold(vec2 coord, float seed) {
  return coord.x*(5.7+1.45*coord.y)+.13*sin(5.*coord.y+seed*6.)+.06*sin(18.*coord.y+coord.x*4.);
}
#ifdef TISSUE_FIELD
uniform highp sampler3D tissueMap;
#ifdef PIGMENT_FIELD
uniform sampler2D pigmentMap;
uniform float pigmentStrength;
uniform vec4 pigmentWeights;
uniform vec4 pigmentBase;
uniform vec4 pigmentPalette[4];
vec3 pigmentInk(vec3 nativeInk,vec4 ink) {
  return mix(nativeInk,ink.rgb,ink.a);
}
${ob()}
vec3 patternedPetal(vec3 silk,float seed) {
  vec4 masks = petalMap(seed);
  vec3 core = mix(vec3(.105,.018,.083),vec3(.39,.035,.023),step(6.,vTissue.w));
  vec4 amount = vec4(.68*masks.r,.53*masks.g,.94*smoothstep(.13,.81,masks.b),.61*masks.a);
  amount = clamp(amount*pigmentWeights,0.,1.);
  vec3 pigment = mix(silk,pigmentInk(core,pigmentPalette[0]),amount.r);
  pigment = mix(pigment,pigmentInk(vec3(1.,.64,.23),pigmentPalette[1]),amount.g);
  pigment = mix(pigment,pigmentInk(core*.23,pigmentPalette[2]),amount.b);
  return mix(pigment,pigmentInk(vec3(1.,.85,.68),pigmentPalette[3]),amount.a);
}
#endif
vec4 optics;
float vascular;
float fibre;
bool thinOrgan() {
  return abs(vTissue.z-2.)<.1 || (abs(vTissue.z-7.)<.1 && vTissue.w<8.);
}
void sampleTissue() {
  vec2 coord = vTissue.xy;
  float across = abs(coord.x), along = coord.y;
  float seed = fract(vTissue.w);
  bool petal = vTissue.z>6.;
  float centre = stripe(coord.x,.008+.032*(1.-along));
  float warp = grain(coord*vec2(4.,8.)+seed*28.)-.5;
  float phase = petalFold(coord,seed)+.32*warp;
  if (petal) {
    float fork = 2.*phase+.34*sin(4.*along+seed*13.+coord.x*2.);
    vascular = .52*centre+(.34+.22*warp)*filaments(phase,.045)+.21*filaments(fork,.035);
  } else {
    bool parallel = floor(vTissue.w)==7. || floor(vTissue.w)==11.;
    float branch = along*7.5-across*(1.2+.6*along)-.62*across*across+.17*warp+seed;
    phase = parallel ? coord.x*7.3+.21*sin(5.*along+seed)+.09*warp : branch;
    float fork = parallel ? 2.7*phase : across*11.+.42*sin(branch*6.28)+.36*warp;
    float ribs = filaments(phase,.05)*(.6-.33*across);
    vascular = centre+ribs+.22*filaments(fork,.043)*smoothstep(.04,.24,across);
  }
  vascular = clamp(vascular,0.,1.);
  float detail = 1.-smoothstep(.04,.15,fwidth(phase));
  fibre = detail*(grain(vec2(phase*7.,along*11.)+seed*91.)-.5);
  vec3 lattice = vec3(across,along,vascular)*15.+.5;
  if (petal) lattice.z += 16.;
  optics = texture(tissueMap,lattice/vec3(16.,16.,32.));
}
vec3 tissuePigment(vec3 pigment) {
  float along = vTissue.y;
  float seed = fract(vTissue.w);
  float mottling = grain(vTissue.xy*vec2(5.,12.)+seed*43.)-.5;
  float density = optics.a;
  float thickness = optics.r;
  if (vTissue.z<3.) {
    vec3 blade = pigment*vec3(.72,.91,.89)*(.98+.26*mottling+.17*fibre);
    blade *= 1.18-.48*thickness;
    #ifdef MUSEUM_MACRO
    float rim = smoothstep(.94,1.,abs(vTissue.x));
    blade *= .93+.19*along+.16*rim;
    #endif
    return mix(blade,vec3(.34,.46,.096),vascular*(.33+.28*density));
  }
  float throat = 1.-smoothstep(.03,.65,along);
  vec3 ground = pigment;
  #ifdef PIGMENT_FIELD
  ground = mix(pigment,pigmentBase.rgb,pigmentBase.a*pigmentStrength);
  #endif
  vec3 silk = ground*(1.01+.23*mottling+.16*fibre-.32*throat);
  silk *= vec3(1.02,.99,.98)-vec3(.18,.21,.2)*density;
  silk *= 1.-.25*vascular;
  #ifdef MUSEUM_MACRO
  silk *= mix(vec3(.75,.52,.48),vec3(1.13,1.05,1.),smoothstep(.06,.88,along));
  #endif
  #ifdef PIGMENT_FIELD
  vec3 patterned = patternedPetal(silk,seed);
  #endif
  if (floor(vTissue.w)==7.) {
    float spots = grain(vTissue.xy*vec2(15.,32.)+seed*17.);
    float mask = smoothstep(.07,.27,along)*(1.-smoothstep(.33,.56,along));
    silk = mix(silk,vec3(.19,.032,.021),smoothstep(.74,.89,spots)*mask*.52);
  }
  #ifdef PIGMENT_FIELD
  silk = mix(silk,patterned,pigmentStrength);
  #endif
  return mix(silk,vec3(1.,.76,.63),.28*smoothstep(.48,.8,optics.g));
}
#endif
float formHeight() {
  vec2 coord = vTissue.xy;
  float seed = fract(vTissue.w);
  float along = coord.y;
  float across = abs(coord.x);
  float height = 0.;
  if (abs(vTissue.z-7.)<.1) {
    float fold = petalFold(coord,seed);
    height = .00027*cos(6.283*fold)+.00011*cos(15.7*fold+seed*5.)+.00064*exp(-across*across*120.);
    height *= smoothstep(.02,.27,along)*(1.-smoothstep(.82,1.,along));
    height *= vTissue.w>=7. ? 1. : vTissue.w>=6. ? .065 : .31;
  } else if (abs(vTissue.z-2.)<.1) {
    float lateral = vTissue.w>=7. ? coord.x*6.5+.12*sin(along*6.) : along*6.-across*(1.42-along*.5)-.46*across*across+seed+.07*coord.x;
    height = .00076*exp(-across*across*355.)+.00017*pow(.5+.5*cos(6.283*lateral),6.)*(1.-across);
    height *= sin(3.14159*along)*veinDetail;
  } else if (vTissue.z>8.5) {
    height = .00023*smoothstep(.68,.8,along)*grain(coord*vec2(24.,46.)+seed*33.);
  }
  #ifdef TISSUE_FIELD
  if (thinOrgan()) {
    float scale = vTissue.z<3. ? .00076 : vTissue.w>=7. ? .00046 : vTissue.w>=6. ? .000045 : .00018;
    height = .24*height+scale*(vascular*(.42+optics.r)+.14*fibre);
  }
  #endif
  return height;
}
vec3 reliefNormal(vec3 position, vec3 surface) {
  float height = formHeight();
  #ifdef MUSEUM_MACRO
  if (vTissue.z<1.5) height = barkRidge()*(floor(vTissue.w)==8. ? .0018 : .00036);
  height *= vScale;
  #endif
  vec3 tangent = dFdx(position), bitangent = dFdy(position);
  vec3 first = cross(bitangent,surface), second = cross(surface,tangent);
  float area = dot(tangent,first);
  vec3 slope = dFdx(height)*first+dFdy(height)*second;
  float fade = 1.-smoothstep(.018,.075,max(fwidth(vTissue.x),fwidth(vTissue.y)));
  return normalize(surface-fade*sign(area)*slope/max(max(abs(area),2.8*length(slope)),1.e-10));
}
#endif
vec3 cuticle(vec3 blade, vec2 uv) {
  vec2 point = uv*vec2(11.,22.*cellAspect);
  point += .12*vec2(sin(point.y*3.1),sin(point.x*2.8));
  vec2 cell = floor(point);
  vec2 part = fract(point);
  float nearest = 5., second = 5., tone = 0.;
  vec2 center = vec2(0.);
  for (int row=-1;row<=1;row++) {
    for (int col=-1;col<=1;col++) {
      vec2 shift = vec2(float(col),float(row));
      float seed = hashCell(cell+shift);
      vec2 delta = part-shift-.2-.6*vec2(seed,hashCell(cell+shift+37.1));
      float metric = dot(delta,delta);
      if (metric<nearest) {
        second = nearest; nearest = metric; tone = seed; center = delta;
      } else second = min(second,metric);
    }
  }
  float border = sqrt(second)-sqrt(nearest);
  float wall = 1.-smoothstep(.01,.06,border);
  vec3 edgeTint = vTissue.z>6. ? vec3(.31,.19,.14) : vec3(.13,.21,.069);
  vec3 cells = blade*(.86+.28*tone+.2*border) + edgeTint*wall;
  #ifdef TISSUE_FIELD
  float dome = 1.-smoothstep(.0,.54,nearest);
  float glint = 1.-smoothstep(.0,.19,length(center+vec2(.11,.08)));
  cells *= .91+.12*dome+.09*grain(point*7.);
  cells += edgeTint*(.14*glint+.06*wall)*(.5+tone);
  #endif
  if (tone>.88 && vTissue.z<3.) {
    vec2 pore = vec2(center.x+.16*center.y,center.y);
    float rim = length(pore*vec2(6.2,3.6));
    cells = mix(cells,vec3(.23,.43,.103)*(.62+.36*rim),1.-smoothstep(.82,1.,rim));
    cells *= .13+.87*smoothstep(.52,.84,length(pore*vec2(21.,4.5)));
  }
  return mix(blade,cells,epidermis);
}
vec3 botanical(vec3 pigment, float species) {
  vec2 coord = vTissue.xy;
  float across = abs(coord.x);
  float along = coord.y;
  float part = vTissue.z;
  float variation = fract(vTissue.w);
  float mottling = grain(coord*vec2(6.5,17.0)+variation*47.0);
  float flecks = grain(coord*vec2(35,80)+variation*73.0);
  if (part < 0.5) return pigment;
  #ifdef MUSEUM_MACRO
  if (part<1.5) {
    float ridge = barkRidge();
    float groove = 1.-smoothstep(.19,.45,ridge);
    float pore = grain(vGirth*6.+vec2(0.,along*195.));
    float wood = species==8. ? 1. : .36;
    vec3 grainTint = pigment*(.68+.94*ridge-.42*groove);
    grainTint += vec3(.078,.062,.037)*smoothstep(.76,.95,pore);
    return mix(pigment,grainTint,wood);
  }
  #endif
  if (species>=8.) {
    if (part<1.5) {
      float bark = grain(coord*vec2(27.,4.)+variation*53.);
      return pigment*(.58+.47*bark+.24*mottling+.12*flecks);
    }
    if (part<2.5) {
      float vein = stripe(coord.x,.016+.028*(1.-along));
      float lateral = species==11. ? coord.x*5. : 6.*along-across*(1.1+.44*along)+.09*mottling;
      float ribs = filaments(lateral,.042)*(1.-.66*across);
      vec3 blade = pigment*(.69+.34*mottling+.14*flecks+.13*along);
      return blade+vec3(.15,.19,.047)*(.78*vein+.33*ribs);
    }
    return pigment*(.84+.23*mottling+.11*flecks);
  }
  if (species >= 5.0 && part > 8.5) {
    float pollen = grain(coord*vec2(24.,46.)+variation*33.);
    float lobe = .5+.5*cos(12.566*coord.x+.45*along);
    float crown = smoothstep(.68,.79,along);
    float cleft = 1.-smoothstep(.02,.16,lobe);
    float visible = 1.-smoothstep(.018,.07,fwidth(coord.x)+fwidth(along));
    float grains = mix(.24,smoothstep(.53,.82,pollen),visible);
    vec3 dust = mix(vec3(.75,.27,.014),vec3(1.,.74,.19),grains);
    vec3 anther = mix(pigment,dust,.18+.69*grains)*(.92+.19*mottling-.47*cleft);
    return mix(pigment*(.83+.2*mottling+.12*lobe),anther,crown);
  }
  if (species >= 5.0 && abs(part-7.)<.1) {
    #ifdef FORM_RELIEF
    float rib = petalFold(coord,variation);
    #else
    float rib = coord.x*(6.2+along*1.4)+.12*sin(4.*along+variation*6.)+.08*mottling;
    #endif
    float veins = filaments(rib,.054)+.37*filaments(2.4*rib+.1*flecks,.04);
    float throat = 1.-smoothstep(.03,.57,along);
    float edge = max(smoothstep(.88,.995,across)*smoothstep(.16,.9,along),smoothstep(.86,1.,along));
    float threads = grain(vec2(rib*7.,along*6.)+variation*21.);
    vec3 silk = pigment*(.74+.14*mottling+.08*flecks+.15*threads-.17*veins);
    if (species==7.) {
      float spots = grain(coord*vec2(15.,32.)+variation*17.);
      float mask = smoothstep(.07,.27,along)*(1.-smoothstep(.33,.56,along));
      silk = mix(silk,vec3(.22,.041,.026),smoothstep(.76,.88,spots)*mask*.64);
      silk += vec3(.15,.085,.021)*stripe(coord.x,.025)*(1.-along);
    }
    return mix(silk*(1.-.38*throat),vec3(1.,.88,.75),(.09+.12*threads)*edge);
  }
  if (part > 8.5) {
    vec3 base = species == 4.0 ? vec3(.066,.027,.215) : vec3(.285,.068,.004);
    if (species == 3.0) base *= .35;
    vec3 gold = species == 4.0 ? vec3(.65,.49,.88) : vec3(1.,.56,.032);
    float speck = grain(coord*vec2(260.,35.)+variation*43.);
    if (part > 9.5) return mix(gold,vec3(1.,.88,.5),.38+.36*along)*(.73+.36*speck);
    return mix(base,gold,smoothstep(.53,.93,along)*(.52+.46*speck));
  }
  if (part > 7.5) {
    float folds = cos(16.0*coord.x + 1.5*mottling);
    float ridge = stripe(coord.x,.062);
    vec3 leaf = mix(vec3(.027,.078,.023),vec3(.171,.299,.064),.39*variation+.53*along);
    if (species == 4.0) leaf = mix(leaf,vec3(.088,.157,.087),.64);
    vec3 margin = species == 4.0 ? vec3(.195,.081,.046) : vec3(.28,.29,.089);
    leaf *= .69+.34*mottling+.17*flecks+.09*folds+.23*ridge;
    float edge = smoothstep(.74,.97,across);
    return mix(leaf,margin,.57*edge+(species == 4.0 ? .43 : .18)*pow(along,5.0));
  }
  if (part < 1.5 || (part > 2.5 && part < 3.5)) {
    float bract = step(2.5, part);
    float rib = cos(6.2831853*(coord.x*mix(17.0,10.0,bract)+mottling*0.18+bract*along));
    vec3 green = mix(vec3(.048,.084,.029),vec3(.157,.215,.065),along*.66+variation*.29);
    green = mix(green,pigment,.33+bract*.2);
    green *= .76+.24*mottling+.13*flecks+.14*rib;
    return green * mix(.84,1.12,along);
  }
  if (part < 2.5) {
    float tooth = 0.5+0.5*sin(132.0*along+8.0*variation+3.0*mottling);
    if (species != 2.0 && across > .991 - .019*tooth) discard;
    float lateral = along*(species == 3.0 ? 8.0 : 6.0) - across*(1.42-along*.5) - .46*across*across + variation;
    lateral += .055*(mottling-.5) + .07*coord.x;
    float vein = filaments(lateral,.035-.023*across) * (1.0-across*.71);
    float branches = across*8.0 + .8*cos(3.14159*lateral) + .23*mottling;
    float lace = filaments(branches,.022) * smoothstep(.0,.18,across) * (1.0-.73*across);
    float rib = stripe(coord.x,.037*(1.0-along)+.009);
    if (species==7.) {
      float track = coord.x*6.5+.12*sin(along*6.);
      float parallel = filaments(track,.046)+.42*filaments(track*3.+.07*mottling,.064);
      vec3 strap = pigment*(.6+.36*mottling+.16*flecks+.12*along)+vec3(.046,.074,.022)*parallel;
      strap += vec3(.043,.052,.009)*smoothstep(.94,1.,across);
      return mix(strap,vec3(.25,.38,.11),rib*(.54-.33*along));
    }
    float furrow = stripe(across-.065,.021);
    vec3 deep = vec3(.018,.056,.026);
    vec3 fresh = vec3(.121,.262,.063);
    if (species == 4.0) fresh = vec3(.118,.226,.142);
    vec3 blade = mix(deep, fresh, .12 + variation*.32 + along*.23 + .24*mottling);
    blade = mix(blade,pigment,.19);
    blade *= .70 + .32*mottling + .12*flecks + .07*cos(6.283*lateral) - .15*furrow;
    blade *= .74 + .26*smoothstep(0.0,.25,along);
    float tributary = filaments(lateral*3.0+branches*.37+.21*mottling,.046);
    float net = filaments(branches*2.6-.48*sin(lateral*12.56)+flecks*.19,.043);
    float margin = smoothstep(.04,.18,across)*(1.0-smoothstep(.74,.99,across));
    float forks = filaments(lateral*2.0-branches*.68+.34*flecks,.052);
    float network = (tributary*.49+net*.28+forks*.32)*margin*(.38+.62*mottling);
    float relief = filaments(lateral+.061,.045)*(1.-across)*margin;
    blade *= 1.-veinDetail*(.11*relief+.08*network);
    if (species != 2.0) blade += vec3(.097,.124,.037)*(vein + .39*lace + veinDetail*(network+vein*.62+lace*.4));
    else blade += vec3(.038,.079,.021)*veinDetail*stripe(coord.x,.14)*(1.0-along*.43);
    if (epidermis>0.) blade = cuticle(blade,coord);
    blade += vec3(.027,.03,.006)*smoothstep(.88,.98,across);
    return mix(blade, vec3(.31,.37,.122),rib*(.68-.42*along));
  }
  if (part < 4.5) {
    float radius = length(coord);
    float sunflower = 1.0-step(.1,abs(species-3.0));
    float cornflower = step(3.5,species);
    float theta = atan(coord.y,coord.x+.00001)/6.2831853;
    float ring = sqrt(radius+.0001);
    vec2 cells = vec2(21.0*theta+10.0*ring,34.0*theta-16.0*ring);
    cells += .24*vec2(mottling,flecks);
    float scatter = hashCell(floor(cells));
    vec2 floret = fract(cells)-.5;
    float tip = 1.0-smoothstep(.08,.54,length(floret));
    float light = 1.0-smoothstep(.035,.25,length(floret+vec2(.09,.10)));
    vec3 base = mix(vec3(.36,.098,.009),vec3(.97,.54,.04),smoothstep(.05,.82,radius));
    base = mix(base,mix(vec3(.036,.012,.005),vec3(.19,.083,.018),smoothstep(.47,.88,radius)),sunflower);
    base = mix(base,vec3(.061,.035,.155),cornflower);
    float relief = .39 + .45*scatter + .66*tip + .28*mottling;
    vec3 pollen = vec3(.99,.69,.23)*light*(.10+.32*scatter)*(.2+radius*.8);
    return mix(base*(.67+.41*flecks),base*relief+pollen,smoothstep(.04,.33,radius));
  }
  if (part > 5.5 && part < 6.5) {
    vec3 pollen = mix(vec3(.53,.14,.004),vec3(1.0,.71,.048),.45*across+.55*along);
    if (species == 3.0) pollen = mix(vec3(.044,.015,.004),vec3(.55,.22,.024),smoothstep(.65,1.0,across)*along);
    if (species == 4.0) pollen = mix(vec3(.037,.014,.14),vec3(.46,.36,.73),along*along);
    vec3 dust = species == 4.0 ? vec3(.74,.57,.88) : vec3(1.,.74,.19);
    float crown = smoothstep(6.27,6.4,part) * (.18+.53*along);
    if (species == 3.0) crown *= smoothstep(.66,.93,across);
    return mix(pollen * (.64+.52*along),dust,crown);
  }
  if (part < 5.5) {
    float fringe = species > 3.5 ? .15 : (species > 1.5 && species < 2.5 ? .032 : .013);
    float lengthLimit = .87+.126*variation - .13*pow(across,3.0) + fringe*(cos(11.0*coord.x)-1.0)*.5;
    if (species == 3.0) lengthLimit -= .125*across*across;
    if (along > lengthLimit || across > .94-.09*sin(along*5.0+variation*7.0)-.048*mottling) discard;
  }
  float veins = coord.x*(2.6+along*.38) + .12*sin(6.283*(variation+along)) + .038*(mottling-.5);
  float groove = filaments(veins+.25,.045);
  float fibres = filaments(veins*3.0 + .12*mottling,.034);
  vec3 base = pigment;
  if (species == 1.0) base = mix(vec3(.74,.49,.22),vec3(.99,.958,.92),smoothstep(.0,.36,along));
  if (species == 2.0) base = mix(vec3(.32,.006,.049),vec3(.99,.243,.421),smoothstep(.07,.86,along + .047*mottling));
  if (species == 3.0) base = mix(vec3(.56,.118,.003),vec3(.97,.566,.013),smoothstep(.06,.76,along));
  if (species == 4.0) base = mix(vec3(.029,.012,.163),vec3(.097,.245,.93),smoothstep(.0,.94,along));
  #ifdef FORM_FUSION
  if (rayColor.r >= 0.0) {
    vec3 root = rayColor * vec3(.34,.19,.27);
    vec3 tip = mix(rayColor,vec3(1.,.97,.93),.12);
    base = mix(root,tip,smoothstep(.03,.93,along+.045*mottling));
  }
  #endif
  float silk = grain(vec2(coord.x*51.,along*4.) + 15.*variation);
  base *= .66+.18*variation+.12*mottling+.051*flecks-.21*groove-.11*fibres+.052*sin(veins*6.283)+.21*silk;
  base *= (.52+.48*smoothstep(.0,.54,along))*(1.0-.11*across*across);
  float edge = smoothstep(.76,1.0,along) + .43*smoothstep(.91,1.,across);
  return mix(base,vec3(.98,.88,.76),edge*(.025+.062*silk));
}
vec3 surfaceColor(vec3 pigment) {
  #ifdef FORM_FUSION
  if (vTissue.z > 3.5) {
    return mix(botanical(pigment, fusion.x), botanical(pigment, fusion.y), fusion.z);
  }
  #endif
  return botanical(pigment, floor(vTissue.w));
}`;function ob(){return`vec4 petalMap(float seed) {
    float lateral = vTissue.w<7. ? 2.*vTissue.x-1. : vTissue.x;
    float along = vTissue.y;
    float shift = (seed-.5)*.16*sin(3.141593*along);
    vec2 uv = vec2(.5+.5*lateral+shift*(1.-abs(lateral)),along+shift*.47);
    return texture2D(pigmentMap,uv);
  }`}var ab=n=>new Float32Array(Uint8Array.from(atob(n),e=>e.charCodeAt(0)).buffer);function Up(n){let e=n.layers.map(({weights:t,bias:i})=>({weights:ab(t),bias:i}));return(t,i,r,s,o)=>{let a=t;for(let[c,{weights:l,bias:u}]of e.entries()){let h=c===1||c===2,d=c===e.length-1,f=h&&o?.round===c?o.receiver:null,m=y=>f!=null&&r[y]?.id===f?null:a[i[y]];if(s&&h){let y=new Map;r.forEach((g,p)=>{let x=i[p];x>=0&&y.set(g.id,m(p)??new Float32Array(a[x].length))}),s.push(y)}a=a.map((y,g)=>{let p=m(g),x=new Float32Array(u.length),w=0;for(let v=0;v<u.length;v++){let E=u[v];for(let b=0;b<y.length;b++)E+=y[b]*l[w++];if(h&&p)for(let b=0;b<p.length;b++)E+=p[b]*l[w++];else h&&(w+=y.length);x[v]=d?E:Math.max(0,E)}return x})}return a}}function cb(n,e,t,i){let r=new Map(e.map((l,u)=>[l.id,u])),s=e.map(l=>r.get(l.parent)??-1),o=new Map,a=e.map(({type:l},u)=>{let h=`${s[u]}:${l}`;o.has(h)||o.set(h,[]);let d=o.get(h);return d.push(u),d});return{features:e.map(({type:l},u)=>{let h=a[u],d=h.indexOf(u)/Math.max(1,h.length-1);return[...n.kinds.map(f=>+(f===l)),...n.forms.map(f=>+(f===t)),d,l==="flower"?i:0]}),parents:s}}function Fh(n,e=cb){let t=Up(n),i=n.model.frames;return(r,s,o,a,c)=>{let{features:l,parents:u}=e(n,r,s,o),h=t(l,u,r,a,c),d=[];return h.forEach((f,m)=>{let y=d[u[m]],g=y?Math.max(y.birth,f[0]):Math.min(0,f[0]),p=new Float32Array(i),x=new Float32Array(i);for(let w=0;w<i-1;w++)w/(i-1)<g||y&&!y.growth[w]||(p[w]=Math.min(1,Math.max(p[w-1]??0,f[1+w])),x[w]=Math.min(p[w],Math.max(x[w-1]??0,f[1+i+w])));p[i-1]=x[i-1]=1,d.push({birth:g,growth:p,opening:x})}),d}}var dE=new O(0,1,0),fE=Math.PI*2,pE=Math.PI*(3-Math.sqrt(5));var mE=je.smoothstep;var lb=1.58,ub=2.9,hb=1.3;var db=`
  float windPhase(float seconds,vec2 point) {
    return seconds*${lb}-dot(point,vec2(${ub},${hb}));
  }
  float windPulse(float phase) {
    return .73+.27*sin(.47*phase-.8);
  }
`;var fb=["#233b70","#197d99","#43bba3","#f0d370","#e67838"],kE=fb.map(n=>new ge(n));var NE=Math.PI*2,zE=new O(0,1,0);function Dp(n,e){let t={image:{value:n.texture},depthMap:{value:n.depthTexture},pixel:{value:new $e},focus:{value:1},aperture:{value:1},near:{value:e.near},far:{value:e.far},horizon:{value:new ge},zenith:{value:new ge},light:{value:new O},skyMatrix:{value:new st},day:{value:1},moon:{value:0}},i=new Wt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 screen;
      void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 screen;
      uniform sampler2D image,depthMap;
      uniform float near,far,focus,aperture,day,moon;
      uniform vec2 pixel;
      uniform vec3 horizon,zenith,light;
      uniform mat4 skyMatrix;
      float distanceAt(vec2 coord){
        return near*far/(far-texture2D(depthMap,coord).x*(far-near));
      }
      vec3 sky(vec2 coord){
        vec3 ray=normalize((skyMatrix*vec4(coord*2.-1.,1.,1.)).xyz);
        float longitude=atan(ray.x,ray.z);
        float ridge=.045+.018*sin(11.*longitude)+.028*cos(5.*longitude)+.004*cos(48.*longitude);
        float glow=max(0.,dot(ray,light));
        vec3 color=mix(horizon,zenith,smoothstep(.0,.58,ray.y));
        color+=vec3(1.,.68,.34)*day*(.5*pow(glow,24.)+1.4*pow(glow,280.)+smoothstep(.9993,.9997,glow));
        if(moon>0.) {
          vec2 cell=vec2(longitude,ray.y)*145.;
          float seed=fract(sin(dot(floor(cell),vec2(17.13,31.64)))*2741.);
          float star=smoothstep(.954,1.,seed)*(1.-smoothstep(.02,.21,length(fract(cell)-.5)));
          color+=moon*vec3(.66,.81,1.)*(.38*star+.19*pow(glow,105.)+1.32*smoothstep(.99935,.9995,glow));
        }
        return mix(horizon*.58,color,smoothstep(ridge-.009,ridge+.009,ray.y));
      }
      void main(){
        float depth=distanceAt(screen);
        float blur=aperture*smoothstep(.07,.83,abs(depth-focus)/max(depth,.1));
        vec3 color=depth>far-.1 ? sky(screen) : texture2D(image,screen).rgb;
        float total=1.;
        if(blur>.08){
          vec2 direction=vec2(1.,0.);
          for(int tap=0;tap<16;tap++){
            direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
            vec2 coord=screen+direction*pixel*blur*sqrt(float(tap)+.5);
            float sampleDepth=distanceAt(coord);
            float weight=smoothstep(-1.,-.35,sampleDepth-depth);
            color+=weight*(sampleDepth>far-.1 ? sky(coord) : texture2D(image,coord).rgb);
            total+=weight;
          }
        }
        color/=total;
        color*=1.-.34*dot(screen-.5,screen-.5);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`});return new kt(new Gt(2,2),i)}function Us(n){let[e,t]=n.grid,i=new Gt(1,1,t-1,e-1),r=[],s=new Float32Array(e*t);for(let o=0;o<e;o++){let a=o/(e-1);for(let c=0;c<t;c++){let l=2*c/(t-1)-1,u=je.smoothstep(Math.abs(l),.56,1),h=je.smoothstep(a,.74,.96),d=.006*Math.sin(31*a+4*l)+.003*Math.sin(48*a-3*l);s[o*t+c]=(u*d+.006*h*Math.cos(14*l+7*a))*je.smoothstep(a,.25,.68)*(1-je.smoothstep(a,.91,1));let f=(.31+.67*Math.sin(a*1.59))*(.91+.09*l**2);r.push(f,f*(.6+.44*a),f*(.52+.55*a))}}return i.setAttribute("color",new Ge(r,3)),i.userData.ripples=s,i.attributes.position.setUsage(Lr),i.attributes.normal.setUsage(Lr),i}function Yn(n,e,t){let{position:i,normal:r}=n.attributes,s=n.parameters.widthSegments+1,o=t?.petal??1,a=t?.tilt??0,c=o*Math.cos(a),l=o*Math.sin(a),u=t?.hinge??0;for(let h=0;h<i.count;h++){let d=3*h,f=e[d],m=e[d+1],y=e[d+2],g=je.smoothstep(f,.16,.5),p=(.64+.12*g)*Math.max(0,f)+.008,x=m/Math.sqrt(1+(m/p)**2),w=je.smoothstep(Math.abs(x),.14*f,.45*f+.001),v=Math.min(y,.22*f),E=v+(y-v)*g+x*(.035+.21*w)+n.userData.ripples[h],b=u?u*je.smoothstep(f,0,u*1.5):0,S=o*b+c*(f-b)-l*E;i.setXYZ(h,S,(l*(f-b)+c*E)/(t?.stem??1),-o*x)}i.needsUpdate=!0,n.computeVertexNormals();for(let h=0;h<s;h++){let d=i.count-s+h;r.copyAt(h,r,s+h),r.copyAt(d,r,d-s)}}var Lp={classic:[{count:8,length:1,width:1,rise:1,tilt:0}],double:[{count:9,length:1.01,width:.91,rise:.79,tilt:-.1},{count:7,length:.78,width:.78,rise:.75,tilt:.095}],cup:[{count:6,length:.91,width:1.34,rise:.82,tilt:.37}],ray:[{count:10,length:1.05,width:.63,rise:.56,tilt:-.09}],slender:[{count:14,length:1.08,width:.31,rise:.74,tilt:.045}]},Bh=["mixed","double","cup","ray","slender","classic"];function Uh(n,e){if(e!=="mixed")return e;if(Math.hypot(n.across,n.depth)<1)return"double";let t=Math.round(n.turn/2.4),i=je.euclideanModulo(Math.sin(t*41.31)*43758.5453,1);return Bh[1+Math.floor(i*4)]}function Op(n,e){let t=n.map(r=>Uh(r,e)),i=[0];for(let r of t){let s=Lp[r].reduce((o,a)=>o+a.count,0);i.push(i.at(-1)+s)}return{kinds:t,offsets:i}}function kh(n){let e=new Map;for(let t of n){let i=1;for(let r of n){if(r===t)continue;let s=t.posture?.tip,o=r.posture?.tip,a=Math.hypot((s?.x??t.across)-(o?.x??r.across),(s?.z??t.depth)-(o?.z??r.depth));i=Math.min(i,a/(1.07*(t.size+r.size)))}e.set(t.turn,Math.max(.78,i))}return e}function vc(n,e){if(e.posture){let{rotation:t,tip:i}=e.posture;n.position.applyQuaternion(t).add(i),n.quaternion.premultiply(t)}else n.position.x+=e.across,n.position.y+=e.ground+e.height,n.position.z+=e.depth}function ks(n,e,t,i,r=1){let{size:s,turn:o,posture:a}=e;for(let[c,l]of Lp[t].entries()){let{count:u,length:h,width:d,rise:f,tilt:m}=l;for(let y=0;y<u;y++){let g=o+(y+c*.5)*2*Math.PI/u,p=y*2.4+o,x=(a?.weight??0)*Math.sin(1.37*o+g+c),w=s*(1+.033*Math.cos(p)+.074*x)*(t==="classic"?1:r),v=m+.038*Math.sin(o+g)+.018*(y%2)+(a?.spread??0)+.058*x;n.position.set(0,0,0),n.rotation.set(.029*Math.sin(p)+.054*x,g,v,"YXZ"),n.scale.set(h*w,f*w,d*w*(1-.045*x)),vc(n,e),i(c)}}}function gb(n){let e=[{id:1,type:"stem",parent:null}];for(let t=0;t<n;t++){let i=e.length+1;e.push({id:i,type:"branch",parent:1},{id:i+1,type:"flower",parent:i})}return e}function Np(n){if(!n)return null;let e=Fh(n),t=new Map;return(i,r,s=!1,o=null)=>{if(!i||r==null)return null;if(!n.presets.includes(r))throw new RangeError("Unknown flowering preset");if(o&&(![1,2].includes(o.round)||!Number.isInteger(o.slot)||o.slot<0||o.slot>=i))throw new RangeError("Invalid message path");let a=i+":"+r+(o?":"+o.slot+":"+o.round:"");if(!t.has(a)){let l=gb(i),u=[],h=o&&l.filter(g=>g.type==="flower")[o.slot],d=o&&{round:o.round,receiver:o.round===1?h.parent:h.id},f=e(l,"raceme",r,u,d),m=[],y=[];l.forEach((g,p)=>{g.type==="flower"&&(m.push(f[p]),y.push({stem:u[0].get(g.parent),branch:u[1].get(g.id)}))}),t.set(a,{flowers:m,paths:y})}let c=t.get(a);return s?c:c.flowers}}function _c({predict:n,preset:e},t,i){return n(t,e).map(({opening:s},o)=>{let a=n(t,e,!1,{slot:o,round:i})[o].opening,c=Array.from(s,(l,u)=>100*(a[u]-l));return{opening:s,muted:a,changes:c}})}function Vr(n,e){let t=n.length-1,i=Math.floor(t/2),r=i+Math.min(1,Math.max(0,e))*(t-i),s=Math.floor(r),o=Math.min(t,s+1);return n[s]+(n[o]-n[s])*(r-s)}function bc(n,e){return{growth:Vr(n.growth,e),open:Vr(n.opening,e)}}function $n(n){let e=0,t=0,i=0;for(let r=0;r<n.length;r+=3)e=Math.max(e,n[r]),t=Math.max(t,Math.abs(n[r+1])),i=Math.max(i,n[r+2]);return{length:Math.min(1.15,Math.max(.74,e)),width:Math.min(1.32,Math.max(.72,.55+1.4*t)),curl:Math.min(.37,Math.atan2(i,e)*.48)}}function Dh(n,e){let t=je.smootherstep(e,n.delay,n.delay+.57);return je.lerp(n.initial,n.final,t)}function zp(n){let e=new Gt(1,1,6,12),{position:t,uv:i}=e.attributes,r=[];for(let s=0;s<t.count;s++){let o=1-i.getY(s),a=2*i.getX(s)-1,c=Math.sin(Math.PI*o),l=.055+.29*c**.78+.067*o,u=n?.205*c**.88:(.365+.11*o)*c**.53,h=u*a*(.052-.42*a);t.setXYZ(s,l+h,o,-a*u);let d=.47+.53*o-.13*Math.abs(a);r.push(d,d*(n?1:.68+.32*o),d*(n?.8:.68+.4*o))}return e.setAttribute("color",new Ge(r,3)),e.computeVertexNormals(),e}function yb(){let n=new cn(1,20,12),e=n.attributes.position,t=[];for(let i=0;i<e.count;i++){let r=Math.floor(i/21),s=i%21,o=r%2&&s%2?1:.76,a=e.getY(i),c=(.52+.48*a)*o;e.setY(i,a+.88*(o-.76)*(1-a**2)),t.push(c,c*o,c*.38)}return n.setAttribute("color",new Ge(t,3)),n.computeVertexNormals(),n}function Vp(n,e,t,i,r){let s=n.filter(v=>v.shoots.length);if(!s.length)return()=>{};let o=s.reduce((v,E)=>v+E.shoots.length,0),a=e(zp(!1),t,s.reduce((v,E)=>v+E.shoots.length*E.shoots[0].count,0)),c=e(zp(!0),t,o*5),l=e(yb(),t,o),u=new ct,h=new xn,d=new wn,f=new ge;function m(v,E,b){u.updateMatrix(),v.setMatrixAt(v.count,u.matrix),g||v.setColorAt(v.count,f.set(E).multiplyScalar(b)),v.count++}let y=[a,c,l];for(let v of y)v.frustumCulled=!1,v.instanceMatrix.setUsage(Lr);let g=!1,p,x;function w(v,E,b,S){let M=E?.predict?E.preset:null,A=!g||M!==p||S!==x;for(let C of s){let P=v(C.site);C.weight!==P&&(A=!0),C.weight=P}if(!A)return!1;p=M,x=S;for(let C of y)C.count=0;let _=0;for(let{site:C,shoots:P,weight:F}of s){let k=r&&!g?y.map(L=>L.count):null,B=i(C),U=M==null?null:E.predict(P.length,E.presetAt?.(C)??M),z=U&&b?.(C);for(let[L,Z]of P.entries()){let{tip:K,yaw:$,count:ie,size:he}=Z,N=U&&bc(U[L],F),X=N?N.open:Dh(Z,F);_+=X;let te=he*(N?Math.max(.001,N.growth)*(.8+.2*X):.59+.41*X)*(z?.length??1),G=te*(.76+.24*X);h.setFromEuler(d.set(0,$,-.33+.18*X,"YXZ")),u.position.copy(K);for(let ne=0;ne<ie;ne++){let ye=ne*2*Math.PI/ie,xe=C.kind==="double"&&ne%2,Ae=.012+X*((xe?.94:1.32)-(z?.curl??0))+.042*Math.sin(3.7*ne+$);u.quaternion.setFromEuler(d.set(0,ye,-Ae,"YXZ")).premultiply(h),u.scale.set(G,te*(xe?.85:1),G*(C.kind==="slender"?.48:1)*(z?.width??1)),m(a,B,xe?1.23:.91+.12*Math.sin(ne))}for(let ne=0;ne<5;ne++)u.quaternion.setFromEuler(d.set(0,ne*2*Math.PI/5,-.32-X*1.36,"YXZ")).premultiply(h),u.scale.set(G*.92,te*(.79-.36*X),G),m(c,6389820,.91+.11*Math.sin(ne));u.quaternion.copy(h),u.position.set(0,.13*te,0).applyQuaternion(h).add(K),u.scale.set(.225*G,.15*te,.225*G),m(l,16760133,1.32)}k&&y.forEach((L,Z)=>r.bind(L,C,k[Z],"shoot"))}for(let C of y)C.instanceMatrix.needsUpdate=!0;return w.meanOpening=M==null?null:_/o,g=!0,!0}return w(()=>0),w}var Ac={double:{height:1.03,thickness:.028,branches:3,levels:5,reach:.6,width:.157,angle:.36,arch:.14,stem:4612140,leaf:3498045},cup:{height:.78,thickness:.032,branches:0,levels:6,reach:.94,width:.104,angle:.81,arch:.12,stem:6852676,leaf:4685409},ray:{height:1.24,thickness:.035,branches:2,levels:7,reach:.74,width:.205,angle:.29,arch:.19,stem:7570229,leaf:5863214},slender:{height:1.4,thickness:.016,branches:5,levels:9,reach:.52,width:.041,angle:.56,arch:.07,stem:5465147,leaf:4682848}};function xb({across:n,ground:e,depth:t,height:i,turn:r,kind:s}){let o=je.smoothstep(Math.hypot(n,t),.5,1.6),a=1.73*r+.55*Math.sin(r),c=o*(s==="slender"?.14:.11)*(.4+.86*Math.sin(4.13*r)**2),l=o*.055*Math.cos(2.71*r),u=Array.from({length:7},(m,y)=>{let g=y/6,p=i*c*g**2,x=i*l*Math.sin(Math.PI*g);return new O(n+p*Math.cos(a)-x*Math.sin(a),e+i*g,t+p*Math.sin(a)+x*Math.cos(a))}),h=u.at(-1),d=h.clone().sub(u.at(-2)).normalize(),f=new xn().setFromUnitVectors(new O(0,1,0),d);return{nodes:u,tip:h,rotation:f,spread:o*(.055+.18*Math.sin(3.41*r)),weight:o}}function Sc(n,e,t=!1){return e==="classic"?n:n.map(i=>{let r=Uh(i,e),s={...i,kind:r,referenceHeight:i.height,height:i.height*Ac[r].height};return t&&(s.posture=xb(s)),s})}function Do(n){let{kind:e,turn:t,height:i,across:r,depth:s,ground:o}=n,a=Ac[e],c=new O(r,o,s),l=c.clone().add(new O(0,i,0)),u=n.posture?.nodes??[c,l],h=u.slice(1).map((p,x)=>({start:u[x],end:p,radius:a.thickness*(1-.055*x)}));function d(p){let x=p*(u.length-1),w=Math.floor(x);return u[w].clone().lerp(u[w+1],x-w)}let f=[],m=[],y=.88+.16*n.size;function g(p,x,w,v){let E=a.reach*y*v;f.push({origin:p,yaw:x,angle:w,length:E,width:a.width*v,arch:a.arch*v})}for(let p=0;p<a.levels;p++){let x=p/(a.levels-1),w=e==="cup"?.02+.105*x:.11+.56*x,v=d(w),E=t+p*(e==="ray"?1.57:2.4),b=a.angle+.19*x+.11*Math.sin(p*3.7+t),S=1-.27*x+.06*Math.sin(p+t);g(v,E,b,S),(e==="ray"||e==="slender")&&g(v,E+Math.PI,b+.08,S*.94)}for(let p=0;p<a.branches;p++){let x=p/Math.max(1,a.branches-1),w=d(.18+.33*x),v=t+p*2.4-.44+(p===2?.57:0),E=y*(e==="slender"?.48:.56)*(.96+.08*Math.sin(v)),b=w.clone().add(new O(E*Math.cos(v),i*(.24+.024*Math.cos(v)),-E*Math.sin(v)));h.push({start:w,end:b,radius:a.thickness*.54});let S=p===a.branches-1,M=e==="double"?12:e==="ray"?8:10,A=n.size*(e==="slender"?.35:.43)*(1-.12*x);m.push({tip:b,yaw:v,count:M,size:A,delay:.04+.36*x,initial:p===0?.41:.02,final:S?.1:.97-.37*x});let _=e==="slender"?4:2;for(let C=0;C<_;C++){let P=w.clone().lerp(b,.18+C*.5/_);for(let F of[-1,1])g(P,v+F*(1.29-.29*C),.55+.12*C,.53-.05*C)}}return{stems:h,leaves:f,shoots:m}}function wb(n){let e=new Gt(1,1,32,6),{position:t,uv:i}=e.attributes,r=[];for(let s=0;s<t.count;s++){let o=i.getX(s),a=i.getY(s)*2-1,c=Math.sin(Math.PI*o),l=.95+.05*Math.cos(32*Math.PI*o),u=c;n==="double"&&(u=c**.76*l),n==="cup"&&(u=(1-o**3)**.72*(.48+.58*Math.sin(Math.PI*o))),n==="ray"&&(u=c**.74*(1.36-.84*o)*(.89+.11*Math.cos(10*Math.PI*o))),n==="slender"&&(u=c**.58);let h=.34*Math.abs(a)*u,d=.19*Math.sin(5*o)*a*u,f=c*(n==="cup"?1.28:.68)+h+d;t.setXYZ(s,o,f,-a*u);let m=(.66+.31*o)*(1-.13*Math.abs(a))+(a===0?.12:0);r.push(m,m,m)}return e.setAttribute("color",new Ge(r,3)),e.computeVertexNormals(),e}function Mc(n,e,t,i,r,s=()=>15097465,o){let a=e.map(x=>({site:x,...Do(x)})),c=[],l=new ct,u=new O(0,1,0),h=new O,d=new ge;function f(x,w,v){let E=new Dt(x,w,v);return E.castShadow=E.receiveShadow=!0,c.push(E),n.add(E),E.count=0,E}function m(x,w,v){l.updateMatrix(),x.setMatrixAt(x.count,l.matrix),x.setColorAt(x.count,d.set(w).multiplyScalar(v)),x.count++}let y=e[0]?.posture?.94:.65,g=f(new ir(y,1,1,8),t,a.reduce((x,w)=>x+w.stems.length,0));for(let{site:x,stems:w}of a){let v=g.count;for(let{start:E,end:b,radius:S}of w)l.position.lerpVectors(E,b,.5),h.subVectors(b,E),l.scale.set(S,h.length()+(x.posture?.16*S:0),S),l.quaternion.setFromUnitVectors(u,h.normalize()),m(g,Ac[x.kind].stem,1);o?.bind(g,x,v)}for(let[x,w]of Object.entries(Ac)){let v=a.filter(b=>b.site.kind===x);if(!v.length)continue;let E=f(wb(x),i,v.reduce((b,S)=>b+S.leaves.length,0));for(let{site:b,leaves:S}of v){let M=E.count;for(let{origin:A,yaw:_,angle:C,length:P,width:F,arch:k}of S)l.position.copy(A),l.rotation.set(0,_,C,"YXZ"),l.scale.set(P,k,F),m(E,w.leaf,.92+.24*Math.sin(_));o?.bind(E,b,M,"leaf")}}return{animate:Vp(a,f,r??t,s,o),dispose(){for(let x of c)n.remove(x),x.geometry.dispose(),x.dispose()}}}var Xp="#00746b",Tc="#ae4727",or="#5d7068",Hp="#bfc5b4",Lo="#103e32",Lh="#f6f3e9",Wp=n=>Number(n.toFixed(1)),Ec=n=>n===0?"0.0":(n>0?"+":"\u2212")+Math.abs(n).toFixed(1),Gp=n=>n>0?Xp:n<0?Tc:or,qp=n=>(100*n).toFixed(1)+"%";function Yp({context:n,canvas:e,stems:t,timing:i,frame:r,round:s,period:o,text:a,serif:c,mono:l,project:u,label:h,line:d,dot:f}){let m=_c(i,t.length-1,s),y=a(["\u4E0B\u679D","\u4E2D\u679D","\u4E0A\u679D"],["Lower","Middle","Upper"]),g=s===1?a("\u7B2C\u4E00\u8F6E   \u4E3B\u830E \u2192 \u4FA7\u679D","Round 1   Stem \u2192 branch"):a("\u7B2C\u4E8C\u8F6E   \u4FA7\u679D \u2192 \u4FA7\u82B1","Round 2   Branch \u2192 flower"),p=a(" \u4E2A\u767E\u5206\u70B9"," pp"),x=1680,w=3090,v=[],E=[];n.drawImage(e,80,243,1440,1440),h(a("\u5168\u682A\u6D88\u606F\u54CD\u5E94","Whole-plant response"),96,215,88),h(g,96,304,48,Tc),h(a("\u9010\u679D\u5173\u95ED\u6D88\u606F\uFF0C\u6BCF\u6B21\u53EA\u5173\u95ED\u4E00\u6761\u3002\u56FE\u4E2D\u690D\u682A\u4E3A\u539F\u9884\u6D4B\u3002","One message muted per run. Plant shows the original."),96,1696,43,or),h(o+a("\u82B1\u671F"," timing"),x,150,68),h(a("\u751F\u957F\u5E27  ","FRAME  ")+String(r+1).padStart(2,"0")+" / "+m[0].opening.length,w,145,41,Tc,l,"right"),d([[x,215],[w,215]],Hp,2),h(a("\u679D\u4F4D","Branch"),x,320,42,or),h(a("\u5F00\u653E\u5EA6   \u6B63\u5E38 \u2192 \u5173\u95ED\u540E","Opening   Original \u2192 Muted"),1940,320,42,or),h(a("\u53D8\u5316 / \u767E\u5206\u70B9","Change / pp"),w,320,42,or,c,"right"),h(a("\u5F00\u653E\u5EA6\u53D8\u5316","Change in opening"),x,1080,55);for(let[C,P]of a(["\u589E\u52A0","\u51CF\u5C11","\u4E0D\u53D8"],["Higher","Lower","Equal"]).entries()){let F=2442+C*239;f([F,1063],15,[Xp,Tc,or][C]),h(P,F+32,1078,42)}let b=1902,S=132,M=m[0].changes.length-7;for(let C=0;C<M;C++)h(String(C+8).padStart(2,"0"),b+S*(C+.5),1180,39,C===r-7?Lo:or,l,"center");for(let[C,P]of[2,1,0].entries()){let{opening:F,muted:k,changes:B}=m[P],U=Wp(B[r]),z=Gp(U),L=y[P],[Z,K]=u(t[P+1].end),$=Z>800?1:-1,ie=$>0?1478:96,he=$>0?"right":"left",N=[1425,802,677][P],X=ie-$*228,te=[[Z,K-24],[X,N],[ie,N]];d(te,Lh,14),d(te,z,5),f(te[0],23,Lh),f(te[0],16,z),h(L,ie,N-30,48,Lo,c,he),h(Ec(U),ie,N+90,74,z,l,he),v.push({slot:P,name:L,point:te[0],anchor:[ie-$*114,N],reading:Ec(U)+p}),E.push(L+" "+Ec(U)+p);let G=472+C*191;h(L,x,G,53),h(qp(F[r])+" \u2192 "+qp(k[r]),1940,G,56,Lo,l),h(Ec(U),w,G,79,z,l,"right"),d([[x,G+73],[w,G+73]],Hp,2);let ne=1274+C*123;h(L,x,ne+17,48),B.slice(7).forEach((ye,xe)=>{let Ae=Wp(ye),Be=b+S*(xe+.5),ze=Math.min(1,Math.abs(Ae)/60);n.fillStyle=Ae===0?"#e1e4db":Gp(Ae),n.globalAlpha=Ae===0?1:.12+.88*ze,n.fillRect(Be-61,ne-55,122,110),n.globalAlpha=1,h(Ae>0?"+":Ae<0?"\u2212":"\xB7",Be,ne+17,50,ze>.52?Lh:Lo,l,"center")})}n.strokeStyle=Lo,n.lineWidth=6,n.strokeRect(b+S*(r-7),1209,S,376),h(a("\u5173\u95ED\u540E\u51CF\u53BB\u6B63\u5E38\u503C\u3002\u989C\u8272\u8D8A\u6DF1\uFF0C\u53D8\u5316\u5E45\u5EA6\u8D8A\u5927\u3002","Muted minus original. Deeper color means a larger change."),x,1696,42,or);let A={left:(b-1600)/16,top:1120/18,width:S*M/16,height:475/18,columns:M},_=a("\u7B2C "+(r+1)+" \u5E27 \xB7 \u70B9\u679D\u4F4D\u770B\u7EC6\u8282\uFF0C\u70B9\u8272\u5757\u6362\u5E27","Frame "+(r+1)+" \xB7 Select a branch or a frame");return{segments:[],targets:v,timeline:A,description:_,summary:g+" \xB7 "+o+" \xB7 "+E.join(" / ")}}function Y(n){if(!n)throw new Error("Assertion failed.")}var vb=Math.PI/180,Rc=180/Math.PI,Oo=n=>{let e=(n%360+360)%360;if(e===0||e===90||e===180||e===270)return e;throw new Error(`Invalid rotation ${n}.`)},Hh=[1,0,0,0,1,0,0,0,1],jp=(n,e,t)=>{let[i,r,,s,o]=n,a=Math.abs(i)*e+Math.abs(s)*t,c=Math.abs(r)*e+Math.abs(o)*t;return Ds(Ds($p(-e/2,-t/2),n),$p(a/2,c/2))},Kp=n=>{let[e,t]=n,i=Math.atan2(t,_b(n)?-e:e);return Oo(Bc(i*Rc,90))},_b=n=>{let[e,t,,i,r]=n;return e*r-t*i<0},Pc=n=>{let e=n*vb,t=Math.round(Math.cos(e)),i=Math.round(Math.sin(e));return[t,i,0,-i,t,0,0,0,1]},$p=(n,e)=>[1,0,0,0,1,0,n,e,1],Jp=(n,e)=>[n,0,0,0,e,0,0,0,1],Ds=(n,e)=>{let t=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)t[3*i+r]=n[3*i]*e[r]+n[3*i+1]*e[3+r]+n[3*i+2]*e[6+r];return t},Qp=(n,e,t,i)=>({rotation:Oo(n+(e?-t:t)),flip:e!==i}),Lt=n=>n&&n[n.length-1],ai=n=>n>=0&&n<2**32,Wh=n=>n>=-(2**31)&&n<2**31,ve=n=>{let e=0;for(;n.readBits(1)===0&&e<32;)e++;if(e>=32)throw new Error("Invalid exponential-Golomb code.");return 2**e-1+n.readBits(e)};var ci=n=>{let e=ve(n);return e%2===0?-(e/2):(e+1)/2},Et=n=>n.constructor===Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):new Uint8Array(n),_n=n=>n.constructor===DataView?n:ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n),bb=typeof globalThis.TextEncoder<"u"?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(e=""){let t=new Uint8Array(3*e.length),i=0;for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);if(s<128)t[i++]=s;else if(s<2048)t[i++]=192|s>>6,t[i++]=128|s&63;else if(s<55296||s>57343)t[i++]=224|s>>12,t[i++]=128|s>>6&63,t[i++]=128|s&63;else{let o=r+1<e.length?e.charCodeAt(r+1):0;s<56320&&o>=56320&&o<=57343?(s=65536+(s-55296<<10)+(o-56320),r++,t[i++]=240|s>>18,t[i++]=128|s>>12&63,t[i++]=128|s>>6&63,t[i++]=128|s&63):(t[i++]=239,t[i++]=191,t[i++]=189)}}return t.slice(0,i)}};var Ft=new bb;var Zn={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12};var jn={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18};var Kn={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9};var Ic=n=>!n||n.primaries==null&&n.transfer==null&&n.matrix==null&&n.fullRange==null;var No=n=>n instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer||ArrayBuffer.isView(n),ar=class{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let e,t=new Promise(r=>{let s=!1;e=()=>{s||(r(),this.pending--,s=!0)}}),i=this.currentPromise;return this.currentPromise=t,this.pending++,await i,e}};var Gh=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join("");var qh=n=>(n=n>>1&1431655765|(n&1431655765)<<1,n=n>>2&858993459|(n&858993459)<<2,n=n>>4&252645135|(n&252645135)<<4,n=n>>8&16711935|(n&16711935)<<8,n=n>>16&65535|(n&65535)<<16,n>>>0);var Xh=(n,e,t)=>{let i=0,r=n.length-1,s=-1;for(;i<=r;){let o=i+(r-i+1)/2|0;t(n[o])<=e?(s=o,i=o+1):r=o-1}return s};var lr=()=>{let n,e;return{promise:new Promise((i,r)=>{n=i,e=r}),resolve:n,reject:e}};var Xt=n=>{throw new Error(`Unexpected value: ${n}`)},Yh=(n,e,t)=>{let i=n.getUint8(e),r=n.getUint8(e+1),s=n.getUint8(e+2);return t?i|r<<8|s<<16:i<<16|r<<8|s};var $h=(n,e,t,i)=>{t=t>>>0,t=t&16777215,i?(n.setUint8(e,t&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t>>>16&255)):(n.setUint8(e,t>>>16&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t&255))};var Ls=(n,e,t)=>Math.max(e,Math.min(t,n)),em=(n,e,t)=>n+(e-n)*t;var Fc="und";var Bc=(n,e)=>Math.round(n/e)*e,Uc=(n,e)=>Math.round(n*e)/e;var Zh=(n,e)=>Math.floor(n*e)/e;var tm=n=>{let e=0;for(;n!==0;)n&=n-1,e++;return e},Ab=/^[a-z]{3}$/,nm=n=>Ab.test(n),ur=1e6*(1+Number.EPSILON);var im=(n,e)=>{let t=n<0?-1:1;n=Math.abs(n);let i=0,r=1,s=1,o=0,a=n;for(;;){let c=Math.floor(a),l=c*s+i,u=c*o+r;if(u>e)return{num:t*s,den:o};if(i=s,r=o,s=l,o=u,a=1/(a-c),!isFinite(a))break}return{num:t*s,den:o}},Cc=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let t=this.currentPromise.then(e);return this.currentPromise=t.catch(()=>{}),t}},Oh=null,zo=()=>Oh!==null?Oh:Oh=!!(typeof navigator<"u"&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),Nh=null,Hr=()=>Nh!==null?Nh:Nh=typeof navigator<"u"&&navigator.userAgent?.includes("Firefox"),zh=null,rm=()=>zh!==null?zh:zh=!!(typeof navigator<"u"&&(navigator.vendor?.includes("Google Inc")||/Chrome/.test(navigator.userAgent))),Vh=null,sm=()=>{if(Vh!==null)return Vh;if(typeof navigator>"u")return null;let n=/\bChrome\/(\d+)/.exec(navigator.userAgent);return n?Vh=Number(n[1]):null};var om=n=>typeof globalThis.isSecureContext<"u"&&!globalThis.isSecureContext?`${n} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`:`${n} is not available in this environment.`,am=n=>n instanceof DOMException&&n.name==="QuotaExceededError"&&/reclaimed/i.test(n.message),Sb=(async()=>{})().constructor,Bn=n=>n instanceof Sb||n instanceof Promise?!0:typeof n?.then=="function";var Os=function*(n){for(let e in n){let t=n[e];t!==void 0&&(yield{key:e,value:t})}},cm=n=>{switch(n.toLowerCase()){case"image/jpeg":case"image/jpg":return".jpg";case"image/png":return".png";case"image/gif":return".gif";case"image/webp":return".webp";case"image/bmp":return".bmp";case"image/svg+xml":return".svg";case"image/tiff":return".tiff";case"image/avif":return".avif";case"image/x-icon":case"image/vnd.microsoft.icon":return".ico";default:return null}};var lm=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},um=()=>{Symbol.dispose??=Symbol("Symbol.dispose")},jh=n=>typeof n=="number"&&!Number.isNaN(n);var hm=(n,e)=>{let t=-1,i=1/0;for(let r=0;r<n.length;r++){let s=e(n[r]);(t===-1||s<i)&&(i=s,t=r)}return t};var Ns=n=>{Y(Number.isInteger(n.num)),Y(Number.isInteger(n.den)),Y(n.den!==0);let e=Math.abs(n.num),t=Math.abs(n.den);for(;t!==0;){let r=e%t;e=t,t=r}let i=e||1;return{num:n.num/i,den:n.den/i}},dm=(n,e)=>{if(typeof n!="object"||!n)throw new TypeError(`${e} must be an object.`);if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(`${e}.left must be a non-negative integer.`);if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(`${e}.top must be a non-negative integer.`);if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(`${e}.width must be a non-negative integer.`);if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(`${e}.height must be a non-negative integer.`)};var Zp=new Map,fm=(n,e)=>{let t=globalThis[Symbol.for("mediabunny:workerUrl")];if(t!==void 0&&typeof t!="string"&&!(t instanceof URL))throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");if(t!==void 0)return new Worker(t,{name:n});let i=Zp.get(e);return i||(i=URL.createObjectURL(new Blob([`(${e.toString()})();`],{type:"text/javascript"})),Zp.set(e,i)),new Worker(i,{name:n})};var pm=n=>new Promise(e=>setTimeout(e,n));var kc=n=>Array.isArray(n)?n:[n],cr=class{constructor(){this._listeners=new Map}on(e,t,i){this._listeners.has(e)||this._listeners.set(e,new Set);let r={fn:t,once:i?.once??!1};return this._listeners.get(e).add(r),()=>{this._listeners.get(e)?.delete(r)}}_emit(...e){let[t,i]=e,r=this._listeners.get(t);if(r){for(let s of[...r])if(r.has(s)){s.once&&r.delete(s);try{s.fn(i)}catch(o){console.error(o)}}}}};var mm=n=>n!==null&&typeof n=="object"&&Object.getPrototypeOf(n)===Object.prototype&&Object.values(n).every(e=>typeof e=="string");var li;(function(n){n[n.Silent=0]="Silent",n[n.Errors=1]="Errors",n[n.Warnings=2]="Warnings",n[n.Info=3]="Info"})(li||(li={}));var Bt=class n{constructor(){}static get level(){return n._level}static set level(e){if(e!==li.Silent&&e!==li.Errors&&e!==li.Warnings&&e!==li.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");n._level=e}static get _emitter(){return n._emitterInstance??=new cr}static on(e,t,i){return n._emitter.on(e,t,i)}static _error(...e){n._emitter._emit("error",e),n._level>=li.Errors&&console.error(...e)}static _warn(...e){n._emitter._emit("warn",e),n._level>=li.Warnings&&console.warn(...e)}static _info(...e){n._emitter._emit("info",e),n._level>=li.Info&&console.info(...e)}};Bt._level=li.Info;Bt._emitterInstance=null;var Vo=class{constructor(e,t){if(this.data=e,this.mimeType=t,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(typeof t!="string")throw new TypeError("mimeType must be a string.")}},Ho=class{constructor(e,t,i,r){if(this.data=e,this.mimeType=t,this.name=i,this.description=r,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!==void 0&&typeof t!="string")throw new TypeError("mimeType, when provided, must be a string.");if(i!==void 0&&typeof i!="string")throw new TypeError("name, when provided, must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError("description, when provided, must be a string.")}},gm=n=>{if(!n||typeof n!="object")throw new TypeError("tags must be an object.");if(n.title!==void 0&&typeof n.title!="string")throw new TypeError("tags.title, when provided, must be a string.");if(n.description!==void 0&&typeof n.description!="string")throw new TypeError("tags.description, when provided, must be a string.");if(n.artist!==void 0&&typeof n.artist!="string")throw new TypeError("tags.artist, when provided, must be a string.");if(n.album!==void 0&&typeof n.album!="string")throw new TypeError("tags.album, when provided, must be a string.");if(n.albumArtist!==void 0&&typeof n.albumArtist!="string")throw new TypeError("tags.albumArtist, when provided, must be a string.");if(n.trackNumber!==void 0&&(!Number.isInteger(n.trackNumber)||n.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(n.tracksTotal!==void 0&&(!Number.isInteger(n.tracksTotal)||n.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(n.discNumber!==void 0&&(!Number.isInteger(n.discNumber)||n.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(n.discsTotal!==void 0&&(!Number.isInteger(n.discsTotal)||n.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(n.genre!==void 0&&typeof n.genre!="string")throw new TypeError("tags.genre, when provided, must be a string.");if(n.date!==void 0&&(!(n.date instanceof Date)||Number.isNaN(n.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(n.creationTime!==void 0&&n.creationTime!==null&&(!(n.creationTime instanceof Date)||Number.isNaN(n.creationTime.getTime())))throw new TypeError("tags.creationTime, when provided, must be a valid Date or null.");if(n.beatsPerMinute!==void 0&&(!Number.isInteger(n.beatsPerMinute)||n.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(n.lyrics!==void 0&&typeof n.lyrics!="string")throw new TypeError("tags.lyrics, when provided, must be a string.");if(n.images!==void 0){if(!Array.isArray(n.images))throw new TypeError("tags.images, when provided, must be an array.");for(let e of n.images){if(!e||typeof e!="object")throw new TypeError("Each image in tags.images must be an object.");if(!(e.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if(typeof e.mimeType!="string")throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(e.kind))throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");if(e.name!==void 0&&typeof e.name!="string")throw new TypeError("Each image.name, when provided, must be a string.");if(e.description!==void 0&&typeof e.description!="string")throw new TypeError("Each image.description, when provided, must be a string.")}}if(n.comment!==void 0&&typeof n.comment!="string")throw new TypeError("tags.comment, when provided, must be a string.");if(n.raw!==void 0){if(!n.raw||typeof n.raw!="object")throw new TypeError("tags.raw, when provided, must be an object.");for(let e of Object.values(n.raw))if(e!==null&&typeof e!="string"&&!(Array.isArray(e)&&e.every(t=>typeof t=="string"))&&!(e instanceof Uint8Array)&&!(Array.isArray(e)&&e.every(t=>t instanceof Uint8Array))&&!(e instanceof Vo)&&!(e instanceof Ho)&&!mm(e))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.")}};var ym=n=>{if(!n||typeof n!="object")throw new TypeError("disposition must be an object.");if(n.default!==void 0&&typeof n.default!="boolean")throw new TypeError("disposition.default must be a boolean.");if(n.primary!==void 0&&typeof n.primary!="boolean")throw new TypeError("disposition.primary must be a boolean.");if(n.forced!==void 0&&typeof n.forced!="boolean")throw new TypeError("disposition.forced must be a boolean.");if(n.original!==void 0&&typeof n.original!="boolean")throw new TypeError("disposition.original must be a boolean.");if(n.commentary!==void 0&&typeof n.commentary!="boolean")throw new TypeError("disposition.commentary must be a boolean.");if(n.hearingImpaired!==void 0&&typeof n.hearingImpaired!="boolean")throw new TypeError("disposition.hearingImpaired must be a boolean.");if(n.visuallyImpaired!==void 0&&typeof n.visuallyImpaired!="boolean")throw new TypeError("disposition.visuallyImpaired must be a boolean.")};var gt=class n{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,i=7-(this.pos&7),r=(t&1<<i)>>i;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let i=0;i<e;i++)t=2*t+this.readBit();return t}writeBits(e,t){let i=this.pos+e;for(let r=this.pos;r<i;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),c=Math.floor(t/2**(i-r-1))&1;o&=~(1<<a),o|=c<<a,this.bytes[s]=o}this.pos=i}copyBits(e,t){let i=0;for(i;i<e-7;i+=8)this.writeBits(8,t.readBits(8));let r=e-i;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new n(this.bytes);return e.pos=this.pos,e}};var ki=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],zs=[-1,1,2,3,4,5,6,8],Mb=[1,2,3,4,6,7,17,19,20,21,22],Dc=n=>{if(!n||n.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new gt(n),t=Kh(e),{frequencyIndex:i,sampleRate:r}=Jh(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=zs[s]);let a=t,c=!1,l=r;(t===5||t===29)&&(c=t===29,l=Jh(e).sampleRate,a=Kh(e),a===22&&e.skipBits(4));let u=1024,h=null;if(Mb.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),h=vm(e),o=Wo(h))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let d=e.pos;if(e.readBits(11)!==695){e.pos=d+1;continue}Kh(e)===5&&e.readBits(1)&&(l=Jh(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(c=!!e.readBits(1)));break}return o!==null&&o>1&&(c=!1),{objectType:t,coreObjectType:a,frequencyIndex:i,channelConfiguration:s,coreSampleRate:r,outputSampleRate:l,outputNumberOfChannels:c&&o===1?2:o,frameLength:u,programConfigElement:h}},Kh=n=>{let e=n.readBits(5);return e===31?32+n.readBits(6):e},Jh=n=>{let e=n.readBits(4);return e===15?{frequencyIndex:e,sampleRate:n.readBits(24)}:{frequencyIndex:e,sampleRate:e<ki.length?ki[e]:null}},Lc=n=>{let e=n.objectType===5||n.objectType===29,t=n.objectType===29,i=e?n.outputSampleRate/2:n.outputSampleRate,r=t?1:n.outputNumberOfChannels,s=n.programConfigElement?0:zs.indexOf(r);if(s===-1)throw new TypeError(`Unsupported number of channels: ${n.outputNumberOfChannels}`);let o=16;n.objectType>=32&&(o+=6),Qh(i)===15&&(o+=24),e&&(o+=9,Qh(n.outputSampleRate)===15&&(o+=24));let a=Math.ceil(o/8)+(n.programConfigElement?Eb(n.programConfigElement):0),c=new Uint8Array(a),l=new gt(c);return xm(l,n.objectType),wm(l,i),l.writeBits(4,s),e&&(wm(l,n.outputSampleRate),xm(l,2)),l.writeBits(3,0),n.programConfigElement&&Tb(l,n.programConfigElement),c.subarray(0,Math.ceil(l.pos/8))},xm=(n,e)=>{e<32?n.writeBits(5,e):(n.writeBits(5,31),n.writeBits(6,e-32))},wm=(n,e)=>{let t=Qh(e);n.writeBits(4,t),t===15&&n.writeBits(24,e)},Qh=n=>{let e=ki.indexOf(n);return e===-1?15:e};var Eb=n=>64+n.comment.byteLength,Tb=(n,e)=>{n.writeBits(4,e.elementInstanceTag),n.writeBits(2,e.objectType),n.writeBits(4,e.samplingFrequencyIndex),n.writeBits(4,e.frontElements.length),n.writeBits(4,e.sideElements.length),n.writeBits(4,e.backElements.length),n.writeBits(2,e.lfeElementTags.length),n.writeBits(3,e.assocDataElementTags.length),n.writeBits(4,e.ccElements.length),n.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&n.writeBits(4,e.monoMixdownElementNumber),n.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&n.writeBits(4,e.stereoMixdownElementNumber),n.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(n.writeBits(2,e.matrixMixdown.index),n.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])n.writeBits(1,+t.isCpe),n.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])n.writeBits(4,t);for(let t of e.ccElements)n.writeBits(1,+t.isIndependentlySwitched),n.writeBits(4,t.tagSelect);n.pos=8*Math.ceil(n.pos/8),n.writeBits(8,e.comment.byteLength),n.bytes.set(e.comment,n.pos/8),n.pos+=8*e.comment.byteLength};var Vs=n=>{let e=new gt(n);if(e.readBits(3)!==5)return null;let t=vm(e),i=e.pos/8;if(i>n.byteLength)throw new Error("Invalid ADTS frame: its program config element extends past the end of the frame.");return{programConfigElement:t,size:i}},vm=n=>{let e=n.readBits(4),t=n.readBits(2),i=n.readBits(4),r=n.readBits(4),s=n.readBits(4),o=n.readBits(4),a=n.readBits(2),c=n.readBits(3),l=n.readBits(4),u=n.readBits(1)?n.readBits(4):null,h=n.readBits(1)?n.readBits(4):null,d=n.readBits(1)?{index:n.readBits(2),pseudoSurroundEnabled:!!n.readBits(1)}:null,f=b=>Array.from({length:b},()=>({isCpe:!!n.readBits(1),tagSelect:n.readBits(4)})),m=f(r),y=f(s),g=f(o),p=Array.from({length:a},()=>n.readBits(4)),x=Array.from({length:c},()=>n.readBits(4)),w=Array.from({length:l},()=>({isIndependentlySwitched:!!n.readBits(1),tagSelect:n.readBits(4)}));n.pos=8*Math.ceil(n.pos/8);let v=n.readBits(8),E=n.bytes.slice(n.pos/8,n.pos/8+v);return n.pos+=8*v,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:i,frontElements:m,sideElements:y,backElements:g,lfeElementTags:p,assocDataElementTags:x,ccElements:w,monoMixdownElementNumber:u,stereoMixdownElementNumber:h,matrixMixdown:d,comment:E}},Wo=n=>[...n.frontElements,...n.sideElements,...n.backElements].reduce((t,i)=>t+(i.isCpe?2:1),n.lfeElementTags.length);var _m=[48e3,44100,32e3],bm=[24e3,22050,16e3];var Cb="1.66.7",Wr=`Mediabunny v${Cb}`;var Am=new Uint8Array(0),hr=class n{constructor(e,t,i,r,s=-1,o,a){if(this.data=e,this.type=t,this.timestamp=i,this.duration=r,this.sequenceNumber=s,e===Am&&o===void 0)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(o===void 0&&(o=e.byteLength),!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError('type must be either "key" or "delta".');if(!Number.isFinite(i))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(r)||r<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(s))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(o)||o<0)throw new TypeError("byteLength must be a non-negative integer.");if(a!==void 0&&(typeof a!="object"||!a))throw new TypeError("sideData, when provided, must be an object.");if(a?.alpha!==void 0&&!(a.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(a?.alphaByteLength!==void 0&&(!Number.isInteger(a.alphaByteLength)||a.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=o,this.sideData=a??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Am}get microsecondTimestamp(){return Math.trunc(ur*this.timestamp)}get microsecondDuration(){return Math.trunc(ur*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if(typeof EncodedAudioChunk>"u")throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(e,t){if(!(e instanceof EncodedVideoChunk||e instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");let i=new Uint8Array(e.byteLength);return e.copyTo(i),new n(i,e.type,e.timestamp/1e6,(e.duration??0)/1e6,void 0,void 0,t)}clone(e){if(e!==void 0&&(typeof e!="object"||e===null))throw new TypeError("options, when provided, must be an object.");if(e?.data!==void 0&&!(e.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(e?.type!==void 0&&e.type!=="key"&&e.type!=="delta")throw new TypeError('options.type, when provided, must be either "key" or "delta".');if(e?.timestamp!==void 0&&!Number.isFinite(e.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(e?.duration!==void 0&&!Number.isFinite(e.duration))throw new TypeError("options.duration, when provided, must be a number.");if(e?.sequenceNumber!==void 0&&!Number.isFinite(e.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(e?.sideData!==void 0&&(typeof e.sideData!="object"||e.sideData===null))throw new TypeError("options.sideData, when provided, must be an object.");return new n(e?.data??this.data,e?.type??this.type,e?.timestamp??this.timestamp,e?.duration??this.duration,e?.sequenceNumber??this.sequenceNumber,e?.data?.byteLength??this.byteLength,e?.sideData??this.sideData)}};var Sm=2082844800,Mm=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isQuickTime?"quicktime":"mp4");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings)];t+=`; codecs="${i.join(", ")}"`}return t};var Go=8,Oc=16;var ui=class{constructor(e){this.value=e}},Gr=class{constructor(e){this.value=e}},Hs=class{constructor(e){this.value=e}},Un=class{constructor(e){this.value=e}},re;(function(n){n[n.EBML=440786851]="EBML",n[n.EBMLVersion=17030]="EBMLVersion",n[n.EBMLReadVersion=17143]="EBMLReadVersion",n[n.EBMLMaxIDLength=17138]="EBMLMaxIDLength",n[n.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",n[n.DocType=17026]="DocType",n[n.DocTypeVersion=17031]="DocTypeVersion",n[n.DocTypeReadVersion=17029]="DocTypeReadVersion",n[n.Void=236]="Void",n[n.Segment=408125543]="Segment",n[n.SeekHead=290298740]="SeekHead",n[n.Seek=19899]="Seek",n[n.SeekID=21419]="SeekID",n[n.SeekPosition=21420]="SeekPosition",n[n.Duration=17545]="Duration",n[n.Info=357149030]="Info",n[n.TimestampScale=2807729]="TimestampScale",n[n.DateUTC=17505]="DateUTC",n[n.Title=31657]="Title",n[n.MuxingApp=19840]="MuxingApp",n[n.WritingApp=22337]="WritingApp",n[n.Tracks=374648427]="Tracks",n[n.TrackEntry=174]="TrackEntry",n[n.TrackNumber=215]="TrackNumber",n[n.TrackUID=29637]="TrackUID",n[n.TrackType=131]="TrackType",n[n.FlagEnabled=185]="FlagEnabled",n[n.FlagDefault=136]="FlagDefault",n[n.FlagForced=21930]="FlagForced",n[n.FlagOriginal=21934]="FlagOriginal",n[n.FlagHearingImpaired=21931]="FlagHearingImpaired",n[n.FlagVisualImpaired=21932]="FlagVisualImpaired",n[n.FlagCommentary=21935]="FlagCommentary",n[n.FlagLacing=156]="FlagLacing",n[n.MaxBlockAdditionID=21998]="MaxBlockAdditionID",n[n.Name=21358]="Name",n[n.Language=2274716]="Language",n[n.LanguageBCP47=2274717]="LanguageBCP47",n[n.CodecID=134]="CodecID",n[n.CodecPrivate=25506]="CodecPrivate",n[n.CodecDelay=22186]="CodecDelay",n[n.SeekPreRoll=22203]="SeekPreRoll",n[n.DefaultDuration=2352003]="DefaultDuration",n[n.Video=224]="Video",n[n.PixelWidth=176]="PixelWidth",n[n.PixelHeight=186]="PixelHeight",n[n.DisplayWidth=21680]="DisplayWidth",n[n.DisplayHeight=21690]="DisplayHeight",n[n.DisplayUnit=21682]="DisplayUnit",n[n.StereoMode=21432]="StereoMode",n[n.AlphaMode=21440]="AlphaMode",n[n.Audio=225]="Audio",n[n.SamplingFrequency=181]="SamplingFrequency",n[n.OutputSamplingFrequency=30901]="OutputSamplingFrequency",n[n.Channels=159]="Channels",n[n.BitDepth=25188]="BitDepth",n[n.SimpleBlock=163]="SimpleBlock",n[n.BlockGroup=160]="BlockGroup",n[n.Block=161]="Block",n[n.BlockAdditions=30113]="BlockAdditions",n[n.BlockMore=166]="BlockMore",n[n.BlockAdditional=165]="BlockAdditional",n[n.BlockAddID=238]="BlockAddID",n[n.BlockDuration=155]="BlockDuration",n[n.ReferenceBlock=251]="ReferenceBlock",n[n.Cluster=524531317]="Cluster",n[n.Timestamp=231]="Timestamp",n[n.Cues=475249515]="Cues",n[n.CuePoint=187]="CuePoint",n[n.CueTime=179]="CueTime",n[n.CueTrackPositions=183]="CueTrackPositions",n[n.CueTrack=247]="CueTrack",n[n.CueClusterPosition=241]="CueClusterPosition",n[n.CueRelativePosition=240]="CueRelativePosition",n[n.Colour=21936]="Colour",n[n.MatrixCoefficients=21937]="MatrixCoefficients",n[n.TransferCharacteristics=21946]="TransferCharacteristics",n[n.Primaries=21947]="Primaries",n[n.Range=21945]="Range",n[n.Projection=30320]="Projection",n[n.ProjectionType=30321]="ProjectionType",n[n.ProjectionPoseYaw=30323]="ProjectionPoseYaw",n[n.ProjectionPosePitch=30324]="ProjectionPosePitch",n[n.ProjectionPoseRoll=30325]="ProjectionPoseRoll",n[n.Attachments=423732329]="Attachments",n[n.AttachedFile=24999]="AttachedFile",n[n.FileDescription=18046]="FileDescription",n[n.FileName=18030]="FileName",n[n.FileMediaType=18016]="FileMediaType",n[n.FileData=18012]="FileData",n[n.FileUID=18094]="FileUID",n[n.Chapters=272869232]="Chapters",n[n.Tags=307544935]="Tags",n[n.Tag=29555]="Tag",n[n.Targets=25536]="Targets",n[n.TargetTypeValue=26826]="TargetTypeValue",n[n.TargetType=25546]="TargetType",n[n.TagTrackUID=25541]="TagTrackUID",n[n.TagEditionUID=25545]="TagEditionUID",n[n.TagChapterUID=25540]="TagChapterUID",n[n.TagAttachmentUID=25542]="TagAttachmentUID",n[n.SimpleTag=26568]="SimpleTag",n[n.TagName=17827]="TagName",n[n.TagLanguage=17530]="TagLanguage",n[n.TagString=17543]="TagString",n[n.TagBinary=17541]="TagBinary",n[n.ContentEncodings=28032]="ContentEncodings",n[n.ContentEncoding=25152]="ContentEncoding",n[n.ContentEncodingOrder=20529]="ContentEncodingOrder",n[n.ContentEncodingScope=20530]="ContentEncodingScope",n[n.ContentCompression=20532]="ContentCompression",n[n.ContentCompAlgo=16980]="ContentCompAlgo",n[n.ContentCompSettings=16981]="ContentCompSettings",n[n.ContentEncryption=20533]="ContentEncryption"})(re||(re={}));var Rb=[re.EBML,re.Segment],Pb=[re.SeekHead,re.Info,re.Cluster,re.Tracks,re.Cues,re.Attachments,re.Chapters,re.Tags],QT=[...Rb,...Pb],Nc=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,ed=n=>n<1n<<8n?1:n<1n<<16n?2:n<1n<<24n?3:n<1n<<32n?4:n<1n<<40n?5:n<1n<<48n?6:n<1n<<56n?7:8,td=n=>n>=-64&&n<64?1:n>=-8192&&n<8192?2:n>=-(1<<20)&&n<1<<20?3:n>=-(1<<27)&&n<1<<27?4:n>=-(2**34)&&n<2**34?5:6,dr=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML varint size not supported "+n)},zc=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}writeByte(e){this.helperView.setUint8(0,e),this.writer.write(this.helper.subarray(0,1))}writeFloat32(e){this.helperView.setFloat32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeFloat64(e){this.helperView.setFloat64(0,e,!1),this.writer.write(this.helper)}writeUnsignedInt(e,t=Nc(e)){let i=0;switch(t){case 6:this.helperView.setUint8(i++,e/2**40|0);case 5:this.helperView.setUint8(i++,e/2**32|0);case 4:this.helperView.setUint8(i++,e>>24);case 3:this.helperView.setUint8(i++,e>>16);case 2:this.helperView.setUint8(i++,e>>8);case 1:this.helperView.setUint8(i++,e);break;default:throw new Error("Bad unsigned int size "+t)}this.writer.write(this.helper.subarray(0,i))}writeUnsignedBigInt(e,t=ed(e)){let i=0;for(let r=t-1;r>=0;r--)this.helperView.setUint8(i++,Number(e>>BigInt(r*8)&0xffn));this.writer.write(this.helper.subarray(0,i))}writeSignedInt(e,t=td(e)){e<0&&(e+=2**(t*8)),this.writeUnsignedInt(e,t)}writeVarInt(e,t=dr(e)){if(e>=2**(7*t)-1)throw new Error(`EBML variable-size integer ${e} doesn't fit into ${t} bytes.`);let i=0;switch(t){case 1:this.helperView.setUint8(i++,128|e);break;case 2:this.helperView.setUint8(i++,64|e>>8),this.helperView.setUint8(i++,e);break;case 3:this.helperView.setUint8(i++,32|e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 4:this.helperView.setUint8(i++,16|e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 5:this.helperView.setUint8(i++,8|e/2**32&7),this.helperView.setUint8(i++,e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 6:this.helperView.setUint8(i++,4|e/2**40&3),this.helperView.setUint8(i++,e/2**32|0),this.helperView.setUint8(i++,e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;default:throw new Error("Bad EBML varint size "+t)}this.writer.write(this.helper.subarray(0,i))}writeAsciiString(e){this.writer.write(new Uint8Array(e.split("").map(t=>t.charCodeAt(0))))}writeEBML(e){if(e!==null)if(e instanceof Uint8Array)this.writer.write(e);else if(Array.isArray(e))for(let t of e)this.writeEBML(t);else if(this.offsets.set(e,this.writer.getPos()),this.writeUnsignedInt(e.id),Array.isArray(e.data))if(e.size===void 0)this.writeVarInt(nd(e.data)),this.dataOffsets.set(e,this.writer.getPos()),this.writeEBML(e.data);else{let t=this.writer.getPos(),i=e.size===-1?1:e.size;e.size===-1?this.writeByte(255):this.writer.seek(this.writer.getPos()+i);let r=this.writer.getPos();if(this.dataOffsets.set(e,r),this.writeEBML(e.data),e.size!==-1){let s=this.writer.getPos()-r,o=this.writer.getPos();this.writer.seek(t),this.writeVarInt(s,i),this.writer.seek(o)}}else if(typeof e.data=="number"){let t=e.size??Nc(e.data);this.writeVarInt(t),this.writeUnsignedInt(e.data,t)}else if(typeof e.data=="bigint"){let t=e.size??ed(e.data);this.writeVarInt(t),this.writeUnsignedBigInt(e.data,t)}else if(typeof e.data=="string")this.writeVarInt(e.data.length),this.writeAsciiString(e.data);else if(e.data instanceof Uint8Array)this.writeVarInt(e.data.byteLength,e.size),this.writer.write(e.data);else if(e.data instanceof ui)this.writeVarInt(4),this.writeFloat32(e.data.value);else if(e.data instanceof Gr)this.writeVarInt(8),this.writeFloat64(e.data.value);else if(e.data instanceof Hs){let t=e.size??td(e.data.value);this.writeVarInt(t),this.writeSignedInt(e.data.value,t)}else if(e.data instanceof Un){let t=Ft.encode(e.data.value);this.writeVarInt(t.length),this.writer.write(t)}else Xt(e.data)}},nd=n=>{if(n===null)return 0;if(n instanceof Uint8Array)return n.byteLength;if(Array.isArray(n))return n.reduce((i,r)=>i+nd(r),0);let e,t;return Array.isArray(n.data)?(e=nd(n.data),t=n.size===void 0?dr(e):n.size===-1?1:n.size):typeof n.data=="number"?(e=n.size??Nc(n.data),t=dr(e)):typeof n.data=="bigint"?(e=n.size??ed(n.data),t=dr(e)):typeof n.data=="string"?(e=n.data.length,t=dr(e)):n.data instanceof Uint8Array?(e=n.data.byteLength,t=n.size??dr(e)):n.data instanceof ui?(e=4,t=1):n.data instanceof Gr?(e=8,t=1):n.data instanceof Hs?(e=n.size??td(n.data.value),t=dr(e)):(Y(n.data instanceof Un),e=Ft.encode(n.data.value).length,t=dr(e)),Nc(n.id)+t+e},Tm=Date.UTC(2001,0,1),Ib=8;var e2=2*Ib;var Cm={avc:"V_MPEG4/ISO/AVC",hevc:"V_MPEGH/ISO/HEVC",vp8:"V_VP8",vp9:"V_VP9",av1:"V_AV1",prores:"V_PRORES",aac:"A_AAC",mp3:"A_MPEG/L3",opus:"A_OPUS",vorbis:"A_VORBIS",flac:"A_FLAC",ac3:"A_AC3",eac3:"A_EAC3",dts:"A_DTS",truehd:"A_TRUEHD","pcm-u8":"A_PCM/INT/LIT","pcm-s16":"A_PCM/INT/LIT","pcm-s16be":"A_PCM/INT/BIG","pcm-s24":"A_PCM/INT/LIT","pcm-s24be":"A_PCM/INT/BIG","pcm-s32":"A_PCM/INT/LIT","pcm-s32be":"A_PCM/INT/BIG","pcm-f32":"A_PCM/FLOAT/IEEE","pcm-f64":"A_PCM/FLOAT/IEEE",webvtt:"S_TEXT/WEBVTT"};var Rm=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isWebM?"webm":"x-matroska");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings.filter(Boolean))];t+=`; codecs="${i.join(", ")}"`}return t};var Fb=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},Bb=function(n){return function(e){function t(o){e.error=e.hasError?new n(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var i,r=0;function s(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(s);if(i.dispose){var o=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}}(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i});um();var Pm=-1/0,Im=-1/0,rd=null;typeof FinalizationRegistry<"u"&&(rd=new FinalizationRegistry(n=>{let e=performance.now();n.type==="video"?(e-Pm>=1e3&&(Bt._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."),Pm=e),typeof VideoFrame<"u"&&n.data instanceof VideoFrame&&n.data.close()):(e-Im>=1e3&&(Bt._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."),Im=e),typeof AudioData<"u"&&n.data instanceof AudioData&&n.data.close())}));var Di=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}},sd=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],Ub=new Set(sd),fr=class n{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180===0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180===0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc(ur*this.timestamp)}get microsecondDuration(){return Math.trunc(ur*this.duration)}get hasAlpha(){return this.format&&this.format.includes("A")}constructor(e,t){if(this._closed=!1,e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e)){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.format===void 0||!Ub.has(t.format))throw new TypeError("init.format must be one of: "+sd.join(", "));if(!Number.isInteger(t.codedWidth)||t.codedWidth<=0)throw new TypeError("init.codedWidth must be a positive integer.");if(!Number.isInteger(t.codedHeight)||t.codedHeight<=0)throw new TypeError("init.codedHeight must be a positive integer.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.layout!==void 0){if(!Array.isArray(t.layout))throw new TypeError("init.layout, when provided, must be an array.");for(let o of t.layout){if(!o||typeof o!="object"||Array.isArray(o))throw new TypeError("Each entry in init.layout must be an object.");if(!Number.isInteger(o.offset)||o.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(o.stride)||o.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}let s=$o(t.format).length;if(t.layout.length!==s)throw new TypeError(`init.layout must have ${s} entries for format ${t.format}.`)}if(t.visibleRect!==void 0&&id(t.visibleRect),t.displayWidth!==void 0&&(!Number.isInteger(t.displayWidth)||t.displayWidth<=0))throw new TypeError("init.displayWidth, when provided, must be a positive integer.");if(t.displayHeight!==void 0&&(!Number.isInteger(t.displayHeight)||t.displayHeight<=0))throw new TypeError("init.displayHeight, when provided, must be a positive integer.");if(t.displayWidth!==void 0!=(t.displayHeight!==void 0))throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");this.format=t.format,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0;let i=t.layout??Lb(t.format,t.codedWidth,t.codedHeight),r=t.colorSpace??null;r===null&&(this.format==="RGBA"||this.format==="RGBX"||this.format==="BGRA"||this.format==="BGRX"?r={primaries:"bt709",transfer:"iec61966-2-1",matrix:"rgb",fullRange:!0}:r={primaries:"bt709",transfer:"bt709",matrix:"bt709",fullRange:!1}),this.visibleRect={left:t.visibleRect?.left??0,top:t.visibleRect?.top??0,width:t.visibleRect?.width??t.codedWidth,height:t.visibleRect?.height??t.codedHeight},t.displayWidth!==void 0?(this.squarePixelWidth=this.rotation%180===0?t.displayWidth:t.displayHeight,this.squarePixelHeight=this.rotation%180===0?t.displayHeight:t.displayWidth):(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height),this._data=t._doNotCopy?Et(e):Et(e).slice(),this._layout=i,this.colorSpace=new Yo(r)}else if(typeof VideoFrame<"u"&&e instanceof VideoFrame){if(e.codedWidth===0)throw new TypeError("data must not be a closed VideoFrame.");if(t?.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t?.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(t?.timestamp!==void 0&&!Number.isFinite(t?.timestamp))throw new TypeError("init.timestamp, when provided, must be a number.");if(t?.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");t?.visibleRect!==void 0&&id(t.visibleRect),this._data=e,this._layout=null,this.format=e.format,this.visibleRect={left:e.visibleRect?.x??0,top:e.visibleRect?.y??0,width:e.visibleRect?.width??e.codedWidth,height:e.visibleRect?.height??e.codedHeight},this.rotation=t?.rotation??0,this.flip=t?.flip??!1,this.squarePixelWidth=e.displayWidth,this.squarePixelHeight=e.displayHeight,this.timestamp=t?.timestamp??e.timestamp/1e6,this.duration=t?.duration??(e.duration??0)/1e6;let{primaries:i,transfer:r,matrix:s,fullRange:o}=e.colorSpace;this.colorSpace=new Yo({primaries:i!==null&&i in Zn?i:null,transfer:r!==null&&r in jn?r:null,matrix:s!==null&&s in Kn?s:null,fullRange:o})}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof SVGImageElement<"u"&&e instanceof SVGImageElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.visibleRect!==void 0&&id(t.visibleRect),typeof VideoFrame<"u")return new n(new VideoFrame(e,{timestamp:Math.trunc(t.timestamp*ur),duration:Math.trunc((t.duration??0)*ur)||void 0,visibleRect:t.visibleRect&&{x:t.visibleRect.left,y:t.visibleRect.top,width:t.visibleRect.width,height:t.visibleRect.height}}),t);let i=0,r=0;if("naturalWidth"in e?(i=e.naturalWidth,r=e.naturalHeight):"videoWidth"in e?(i=e.videoWidth,r=e.videoHeight):"width"in e&&(i=Number(e.width),r=Number(e.height)),!i||!r)throw new TypeError("Could not determine dimensions.");let s=t.visibleRect??{left:0,top:0,width:i,height:r},o=new OffscreenCanvas(s.width,s.height),a=o.getContext("2d",{alpha:Hr(),willReadFrequently:!0});if(!a)throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");a.drawImage(e,-s.left,-s.top),this._data=o,this._layout=null,this.format="RGBX",this.visibleRect={left:0,top:0,width:s.width,height:s.height},this.squarePixelWidth=s.width,this.squarePixelHeight=s.height,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=new Yo({matrix:"rgb",primaries:"bt709",transfer:"iec61966-2-1",fullRange:!0})}else if(e instanceof Di){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(this.format=e.getFormat(),this.format!==null&&!sd.includes(this.format))throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");if(this.visibleRect={left:0,top:0,width:e.getCodedWidth(),height:e.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw new TypeError("getCodedWidth() must return a positive integer.");if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw new TypeError("getCodedHeight() must return a positive integer.");if(this.squarePixelWidth=e.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw new TypeError("getSquarePixelWidth() must return a positive integer.");if(this.squarePixelHeight=e.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw new TypeError("getSquarePixelHeight() must return a positive integer.");this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=e.getColorSpace(),this._data=e,e._referenceCount++}else throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");this.encodeOptions=t?.encodeOptions??{},this.pixelAspectRatio=Ns({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),rd?.register(this,{type:"video",data:this._data},this)}clone(){if(this._closed)throw new Error("VideoSample is closed.");return Y(this._data!==null),this._data instanceof Di?new n(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):Xo(this._data)?new n(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(Y(this._layout),new n(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new n(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||(rd?.unregister(this),this._data instanceof Di?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):Xo(this._data)?this._data.close():this._data=null,this._closed=!0)}allocationSize(e={}){if(km(e),this._closed)throw new Error("VideoSample is closed.");if((e.format??this.format)==null)throw new Error("Cannot get allocation size when format is null.");return Xo(this._data)?this._data.allocationSize(e):Dm(this,e).allocationSize}async copyTo(e,t={}){if(!No(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(km(t),this._closed)throw new Error("VideoSample is closed.");if((t.format??this.format)==null)throw new Error("Cannot copy video sample data when format is null.");if(Y(this._data!==null),Xo(this._data))return this._data.copyTo(e,t);if(t.format&&!["RGBA","RGBX","BGRA","BGRX"].includes(this.format)&&["RGBA","RGBX","BGRA","BGRX"].includes(t.format))if(this._data instanceof Di){let l={stack:[],error:void 0,hasError:!1};try{let u=Fb(l,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},t.colorSpace??"srgb"),!1);if(!(u instanceof n))throw new TypeError("toRgbSample() must return a VideoSample.");if(!["RGBA","RGBX","BGRA","BGRX"].includes(u.format))throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);return await u.copyTo(e,t)}catch(u){l.error=u,l.hasError=!0}finally{Bb(l)}}else{if(typeof VideoFrame>"u")throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");let l=this.toVideoFrame();try{return await l.copyTo(e,t)}finally{l.close()}}let i=Dm(this,t);Y(this.format);let r=Et(e);if(r.byteLength<i.allocationSize)throw new TypeError(`Destination buffer too small. Required: ${i.allocationSize}, Available: ${r.byteLength}`);let s=$o(this.format),o;if(this._data instanceof Di){let l=this._data.getDataPlanes();if(Bn(l)&&(l=await l),!Array.isArray(l)||l.some(u=>!(u.data instanceof Uint8Array)||!Number.isInteger(u.stride)||u.stride<0))throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');o=l}else if(this._data instanceof Uint8Array)Y(this._layout),Y(this._layout.length===s.length),o=this._layout.map((l,u)=>{let h=Math.ceil((this.visibleRect.top+this.visibleRect.height)/s[u].heightDivisor);return{data:this._data.subarray(l.offset,l.offset+l.stride*h),stride:l.stride}});else{let u=this._data.getContext("2d");Y(u);let h=u.getImageData(0,0,this.codedWidth,this.codedHeight);o=[{data:Et(h.data),stride:4*this.codedWidth}]}let a=[],c=s.length;for(let l=0;l<c;l++){let u=i.computedLayouts[l],h=o[l].stride,d=o[l].data,f=u.sourceTop*h;f+=u.sourceLeftBytes;let m=u.destinationOffset,y=u.sourceWidthBytes,g={offset:m,stride:u.destinationStride};for(let p=0;p<u.sourceHeight;p++){if(f+y>d.byteLength)throw new Error("Source buffer OOB read.");if(m+y>r.byteLength)throw new Error("Destination buffer OOB write.");let x=d.subarray(f,f+y);r.set(x,m),f+=h,m+=u.destinationStride}a.push(g)}if(t.format!==void 0){let l=this.format.startsWith("RGB")!==t.format.startsWith("RGB"),u=this.format.includes("X")&&t.format.includes("A");if(l||u){let h=i.computedLayouts[0];for(let d=0;d<h.sourceHeight;d++){let f=h.destinationOffset+d*h.destinationStride,m=f+h.sourceWidthBytes;for(let y=f;y<m;y+=4){if(l){let g=r[y],p=r[y+2];r[y]=p,r[y+2]=g}u&&(r[y+3]=255)}}}}return a}toVideoFrame(){if(this._closed)throw new Error("VideoSample is closed.");Y(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Di){if(this.format===null)throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");let t=this._data.getDataPlanes();if(Bn(t))throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");let i=t.reduce((a,c)=>a+c.data.byteLength,0),r=new Uint8Array(i),s=0,o=[];for(let a of t)r.set(a.data,s),o.push(s),s+=a.data.byteLength;return new VideoFrame(r,{format:this.format,layout:t.map((a,c)=>({offset:o[c],stride:a.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}else return Xo(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(Y(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,t,i,r,s,o,a,c,l){let u=0,h=0,d=this.displayWidth,f=this.displayHeight,m=0,y=0,g=this.displayWidth,p=this.displayHeight;if(o!==void 0?(u=t,h=i,d=r,f=s,m=o,y=a,c!==void 0?(g=c,p=l):(g=d,p=f)):(m=t,y=i,r!==void 0&&(g=r,p=s)),!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!Number.isFinite(u))throw new TypeError("sx must be a number.");if(!Number.isFinite(h))throw new TypeError("sy must be a number.");if(!Number.isFinite(d)||d<0)throw new TypeError("sWidth must be a non-negative number.");if(!Number.isFinite(f)||f<0)throw new TypeError("sHeight must be a non-negative number.");if(!Number.isFinite(m))throw new TypeError("dx must be a number.");if(!Number.isFinite(y))throw new TypeError("dy must be a number.");if(!Number.isFinite(g)||g<0)throw new TypeError("dWidth must be a non-negative number.");if(!Number.isFinite(p)||p<0)throw new TypeError("dHeight must be a non-negative number.");if(this._closed)throw new Error("VideoSample is closed.");({sx:u,sy:h,sWidth:d,sHeight:f}=this._unmapSourceRegion(u,h,d,f,this.rotation,this.flip));let x=this.toCanvasImageSource();e.save();let w=m+g/2,v=y+p/2;e.translate(w,v),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let E=this.rotation%180===0?1:g/p;e.scale(1/E,E),e.drawImage(x,u,h,d,f,-g/2,-p/2,g,p),e.restore()}drawWithFit(e,t){if(!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!["fill","contain","cover"].includes(t.fit))throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");t.crop!==void 0&&Vc(t.crop,"options.");let i=e.canvas.width,r=e.canvas.height,s=t.rotation??this.rotation,o=t.flip??this.flip,[a,c]=s%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],l=t.crop;l&&(l=Um(l,a,c));let u,h,d,f,{sx:m,sy:y,sWidth:g,sHeight:p}=this._unmapSourceRegion(l?.left??0,l?.top??0,l?.width??a,l?.height??c,s,o);if(t.fit==="fill")u=0,h=0,d=i,f=r;else{let[v,E]=l?[l.width,l.height]:[a,c],b=t.fit==="contain"?Math.min(i/v,r/E):Math.max(i/v,r/E);d=v*b,f=E*b,u=(i-d)/2,h=(r-f)/2}let x=this.toCanvasImageSource();e.save();let w=s%180===0?1:d/f;e.translate(i/2,r/2),o&&e.scale(-1,1),e.rotate(s*Math.PI/180),e.scale(1/w,w),e.translate(-i/2,-r/2),e.drawImage(x,m,y,g,p,u,h,d,f),e.restore()}_unmapSourceRegion(e,t,i,r,s,o){return o&&(e=(s%180===0?this.squarePixelWidth:this.squarePixelHeight)-e-i),s===90?[e,t,i,r]=[t,this.squarePixelHeight-e-i,r,i]:s===180?[e,t]=[this.squarePixelWidth-e-i,this.squarePixelHeight-t-r]:s===270&&([e,t,i,r]=[this.squarePixelWidth-t-r,e,r,i]),{sx:e,sy:t,sWidth:i,sHeight:r}}_drawWithFitAndMipmapping(e,t,i){let r=e.width,s=e.height,[o,a]=i.rotation%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=i.crop?i.crop.width:o,l=i.crop?i.crop.height:a,u=0;2*r<c&&2*s<l&&(u=Math.floor(Math.log2(Math.min(c/r,l/s))));let h=r*2**u,d=s*2**u,{canvas:f,context:m,isNew:y}=u>0?Bm(h,d):{canvas:e,context:t,isNew:i.targetIsFresh};m.imageSmoothingQuality="high",i.fillBlack?(m.fillStyle="black",m.fillRect(0,0,h,d)):y||m.clearRect(0,0,h,d),this.drawWithFit(m,{fit:i.fit,rotation:i.rotation,flip:i.flip,crop:i.crop}),m.globalCompositeOperation="copy";for(let g=u;g>1;g--){let p=r*2**g,x=s*2**g;m.drawImage(f,0,0,p,x,0,0,p/2,x/2)}m.globalCompositeOperation="source-over",u>0&&(t.imageSmoothingQuality="high",t.globalCompositeOperation="copy",t.drawImage(f,0,0,2*r,2*s,0,0,r,s),t.globalCompositeOperation="source-over")}toCanvasImageSource(){if(this._closed)throw new Error("VideoSample is closed.");if(Y(this._data!==null),this._data instanceof Di||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}else return this._data}async transform(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.width!==void 0&&(!Number.isInteger(e.width)||e.width<=0))throw new TypeError("options.width, when provided, must be a positive integer.");if(e.height!==void 0&&(!Number.isInteger(e.height)||e.height<=0))throw new TypeError("options.height, when provided, must be a positive integer.");if(e.roundDimensionsTo!==void 0&&(!Number.isInteger(e.roundDimensionsTo)||e.roundDimensionsTo<=0))throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");if(e.fit!==void 0&&!["fill","contain","cover"].includes(e.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(e.width!==void 0&&e.height!==void 0&&e.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(e.rotate!==void 0&&![0,90,180,270].includes(e.rotate))throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");if(e.flip!==void 0&&typeof e.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(e.crop!==void 0&&Vc(e.crop,"options."),e.alpha!==void 0&&!["keep","discard"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");let{rotation:t,flip:i}=Qp(this.rotation,this.flip,e.rotate??0,e.flip??!1),[r,s]=t%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],o=e.crop;o&&(o=Um(o,r,s));let a=o?o.width:r,c=o?o.height:s,l=a/c,u,h;e.width!==void 0&&e.height===void 0?(u=e.width,h=u/l):e.width===void 0&&e.height!==void 0?(h=e.height,u=h*l):e.width!==void 0&&e.height!==void 0?(u=e.width,h=e.height):(u=a,h=c),u=Bc(u,e.roundDimensionsTo??1),h=Bc(h,e.roundDimensionsTo??1);let d={width:u,height:h,fit:e.fit??"fill",rotation:t,flip:i,crop:o??{left:0,top:0,width:r,height:s},alpha:e.alpha??"keep"};for(let g of kb){let p=g(this,d);if(Bn(p)&&(p=await p),p!==null)return p}let{canvas:f,context:m,isNew:y}=Bm(d.width,d.height);return this._drawWithFitAndMipmapping(f,m,{fit:d.fit,rotation:d.rotation,flip:d.flip,crop:d.crop,targetIsFresh:y,fillBlack:d.alpha==="discard"}),new n(f,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw new TypeError("newRotation must be 0, 90, 180, or 270.");this.rotation=e}setFlip(e){if(typeof e!="boolean")throw new TypeError("newFlip must be a boolean.");this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw new TypeError("newDuration must be a non-negative number.");this.duration=e}setEncodeOptions(e){if(!e||typeof e!="object")throw new TypeError("newEncodeOptions must be an object.");this.encodeOptions=e}[Symbol.dispose](){this.close()}},kb=[];var Db=3,qo=[],Fm=0,Bm=(n,e)=>{for(let r of qo)if(r.canvas.width===n&&r.canvas.height===e)return r.age=Fm++,{canvas:r.canvas,context:r.context,isNew:!1};let t;if(typeof OffscreenCanvas<"u")t=new OffscreenCanvas(n,e);else{if(typeof window>"u"||typeof document>"u")throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");t=document.createElement("canvas"),t.width=n,t.height=e}let i=t.getContext("2d",{alpha:!0,willReadFrequently:!1});if(!i)throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");return qo.length>=Db&&qo.splice(hm(qo,r=>r.age),1),qo.push({canvas:t,context:i,age:Fm++}),{canvas:t,context:i,isNew:!0}},Yo=class{constructor(e){if(e!==void 0){if(!e||typeof e!="object")throw new TypeError("init.colorSpace, when provided, must be an object.");let t=Object.keys(Zn);if(e.primaries!=null&&!t.includes(e.primaries))throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);let i=Object.keys(jn);if(e.transfer!=null&&!i.includes(e.transfer))throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${i.join(", ")}.`);let r=Object.keys(Kn);if(e.matrix!=null&&!r.includes(e.matrix))throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(", ")}.`);if(e.fullRange!=null&&typeof e.fullRange!="boolean")throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}},Xo=n=>typeof VideoFrame<"u"&&n instanceof VideoFrame,Um=(n,e,t)=>{let i=Math.min(n.left,e),r=Math.min(n.top,t),s=Math.min(n.width,e-i),o=Math.min(n.height,t-r);return Y(s>=0),Y(o>=0),{left:i,top:r,width:s,height:o}},Vc=(n,e)=>{if(!n||typeof n!="object")throw new TypeError(e+"crop, when provided, must be an object.");if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(e+"crop.left must be a non-negative integer.");if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(e+"crop.top must be a non-negative integer.");if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(e+"crop.width must be a non-negative integer.");if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(e+"crop.height must be a non-negative integer.")},id=n=>{if(dm(n,"init.visibleRect"),n.width===0||n.height===0)throw new TypeError("init.visibleRect must not be empty.")},km=n=>{if(!n||typeof n!="object")throw new TypeError("options must be an object.");if(n.colorSpace!==void 0&&!["display-p3","srgb"].includes(n.colorSpace))throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");if(n.format!==void 0&&typeof n.format!="string")throw new TypeError("options.format, when provided, must be a string.");if(n.layout!==void 0){if(!Array.isArray(n.layout))throw new TypeError("options.layout, when provided, must be an array.");for(let e of n.layout){if(!e||typeof e!="object")throw new TypeError("Each entry in options.layout must be an object.");if(!Number.isInteger(e.offset)||e.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(e.stride)||e.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}}if(n.rect!==void 0){if(!n.rect||typeof n.rect!="object")throw new TypeError("options.rect, when provided, must be an object.");if(n.rect.x!==void 0&&(!Number.isInteger(n.rect.x)||n.rect.x<0))throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");if(n.rect.y!==void 0&&(!Number.isInteger(n.rect.y)||n.rect.y<0))throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");if(n.rect.width!==void 0&&(!Number.isInteger(n.rect.width)||n.rect.width<0))throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");if(n.rect.height!==void 0&&(!Number.isInteger(n.rect.height)||n.rect.height<0))throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")}},Lb=(n,e,t)=>{let i=$o(n),r=[],s=0;for(let o of i){let a=Math.ceil(e/o.widthDivisor),c=Math.ceil(t/o.heightDivisor),l=a*o.sampleBytes,u=l*c;r.push({offset:s,stride:l}),s+=u}return r},$o=n=>{let e=(t,i,r,s,o)=>{let a=[{sampleBytes:t,widthDivisor:1,heightDivisor:1},{sampleBytes:i,widthDivisor:r,heightDivisor:s},{sampleBytes:i,widthDivisor:r,heightDivisor:s}];return o&&a.push({sampleBytes:t,widthDivisor:1,heightDivisor:1}),a};switch(n){case"I420":return e(1,1,2,2,!1);case"I420P10":case"I420P12":return e(2,2,2,2,!1);case"I420A":return e(1,1,2,2,!0);case"I420AP10":case"I420AP12":return e(2,2,2,2,!0);case"I422":return e(1,1,2,1,!1);case"I422P10":case"I422P12":return e(2,2,2,1,!1);case"I422A":return e(1,1,2,1,!0);case"I422AP10":case"I422AP12":return e(2,2,2,1,!0);case"I444":return e(1,1,1,1,!1);case"I444P10":case"I444P12":return e(2,2,1,1,!1);case"I444A":return e(1,1,1,1,!0);case"I444AP10":case"I444AP12":return e(2,2,1,1,!0);case"NV12":return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case"RGBA":case"RGBX":case"BGRA":case"BGRX":return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:Xt(n),Y(!1)}},Dm=(n,e)=>{let t={x:n.visibleRect.left,y:n.visibleRect.top,width:n.visibleRect.width,height:n.visibleRect.height},i=e.rect,r=Ob(t,i,n.visibleRect.left+n.visibleRect.width,n.visibleRect.top+n.visibleRect.height,n.format),s=e.layout,o;if(!e.format||e.format===n.format)o=n.format;else if(["RGBA","RGBX","BGRA","BGRX"].includes(e.format))o=e.format;else throw new Error("NotSupportedError: Invalid destination format.");return zb(r,o,s)},Ob=(n,e,t,i,r)=>{let s={...n};if(e!==void 0){if(!e.width||!e.height)throw new TypeError("visibleRect dimensions cannot be zero.");if((e.x||0)+(e.width||0)>t)throw new TypeError("visibleRect exceeds codedWidth.");if((e.y||0)+(e.height||0)>i)throw new TypeError("visibleRect exceeds codedHeight.");s.x=e.x||0,s.y=e.y||0,s.width=e.width||0,s.height=e.height||0}if(!Nb(r,s))throw new TypeError("visibleRect alignment is invalid for the format.");return s},Nb=(n,e)=>{if(n===null)return!0;let t=$o(n);for(let i=0;i<t.length;i++){let r=t[i],s=r.widthDivisor,o=r.heightDivisor;if((e.x||0)%s!==0||(e.y||0)%o!==0)return!1}return!0},zb=(n,e,t)=>{let i=$o(e),r=i.length;if(t!==void 0&&t.length!==r)throw new TypeError(`Layout must have ${r} planes.`);let s=0,o=[],a=[];for(let c=0;c<r;c++){let l=i[c],u=l.sampleBytes,h=l.widthDivisor,d=l.heightDivisor,f={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(f.sourceTop=Math.ceil(Math.trunc(n.y||0)/d),f.sourceHeight=Math.ceil(Math.trunc(n.height||0)/d),f.sourceLeftBytes=Math.floor(Math.trunc(n.x||0)/h)*u,f.sourceWidthBytes=Math.ceil(Math.trunc(n.width||0)/h)*u,t!==void 0){let g=t[c];if(g.stride<f.sourceWidthBytes)throw new TypeError(`Stride for plane ${c} is too small.`);f.destinationOffset=g.offset,f.destinationStride=g.stride}else f.destinationOffset=s,f.destinationStride=f.sourceWidthBytes;let y=f.destinationStride*f.sourceHeight+f.destinationOffset;if(y>4294967295)throw new TypeError("Allocation size exceeds limit.");a.push(y),s=Math.max(s,y);for(let g=0;g<c;g++){let p=o[g];if(!(a[c]<=p.destinationOffset||a[g]<=f.destinationOffset))throw new TypeError("Planes overlap.")}o.push(f)}return{allocationSize:s,computedLayouts:o}};var Lm=new Map;var zm=n=>{if(!n||typeof n!="object")throw new TypeError("Encoding config must be an object.");if(!ln.includes(n.codec))throw new TypeError(`Invalid video codec '${n.codec}'. Must be one of: ${ln.join(", ")}.`);let e=n.bitrate;if(n.quality===void 0&&e===void 0)throw new TypeError("config.quality must be provided.");if(n.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(n.quality!==void 0&&!(n.quality instanceof hi))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof hi)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(n.keyFrameInterval!==void 0&&(!Number.isFinite(n.keyFrameInterval)||n.keyFrameInterval<0))throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");if(n.sizeChangeBehavior!==void 0&&!["deny","passThrough","fill","contain","cover"].includes(n.sizeChangeBehavior))throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");if(n.transform!==void 0){if(typeof n.transform!="object"||!n.transform)throw new TypeError("config.transform, when provided, must be an object.");if(n.transform.width!==void 0&&(!Number.isInteger(n.transform.width)||n.transform.width<=0))throw new TypeError("config.transform.width, when provided, must be a positive integer.");if(n.transform.height!==void 0&&(!Number.isInteger(n.transform.height)||n.transform.height<=0))throw new TypeError("config.transform.height, when provided, must be a positive integer.");if(n.transform.fit!==void 0&&!["fill","contain","cover"].includes(n.transform.fit))throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');if(n.transform.width!==void 0&&n.transform.height!==void 0&&n.transform.fit===void 0&&!["fill","contain","cover"].includes(n.sizeChangeBehavior))throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");if(n.transform.fit!==void 0&&["fill","contain","cover"].includes(n.sizeChangeBehavior)&&n.transform.fit!==n.sizeChangeBehavior)throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");if(n.transform.rotate!==void 0&&![0,90,180,270].includes(n.transform.rotate))throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");if(n.transform.flip!==void 0&&typeof n.transform.flip!="boolean")throw new TypeError("config.transform.flip, when provided, must be a boolean.");if(n.transform.crop!==void 0&&Vc(n.transform.crop,"config.transform."),n.transform.alpha!==void 0&&!["keep","discard"].includes(n.transform.alpha))throw new TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");if(n.transform.process!==void 0&&typeof n.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.");if(n.transform.frameRate!==void 0&&(!Number.isFinite(n.transform.frameRate)||n.transform.frameRate<=0))throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");if(n.transform.force!==void 0&&typeof n.transform.force!="boolean")throw new TypeError("config.transform.force, when provided, must be a boolean.")}if(n.onEncodedPacket!==void 0&&typeof n.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(n.onEncoderConfig!==void 0&&typeof n.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(n.onEncodedSample!==void 0&&typeof n.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");Vm(n.codec,n)},Vm=(n,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");if(e.alpha!==void 0&&!["discard","keep"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.latencyMode!==void 0&&!["quality","realtime"].includes(e.latencyMode))throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Wc(e.fullCodecString)!==n)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${n}).`);if(e.hardwareAcceleration!==void 0&&!["no-preference","prefer-hardware","prefer-software"].includes(e.hardwareAcceleration))throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");if(e.scalabilityMode!==void 0&&typeof e.scalabilityMode!="string")throw new TypeError("scalabilityMode, when provided, must be a string.");if(e.contentHint!==void 0&&typeof e.contentHint!="string")throw new TypeError("contentHint, when provided, must be a string.")},ad=n=>{let e=n.bitrateMode,t=n.quality._toVideoRateControl(n.codec,n.width,n.height,e),i=(s,o,a)=>({codec:n.fullCodecString??Hm(n.codec,n.width,n.height,a,n.alpha==="keep"),width:n.width,height:n.height,displayWidth:n.squarePixelWidth,displayHeight:n.squarePixelHeight,bitrate:s,bitrateMode:o,alpha:n.alpha??"discard",framerate:n.framerate,latencyMode:n.latencyMode,hardwareAcceleration:n.hardwareAcceleration,scalabilityMode:n.scalabilityMode,contentHint:n.contentHint,...Wm(n.codec)}),r=[];return t.quantizer!==null&&r.push({config:i(void 0,"quantizer",t.bitrate),quantizer:t.quantizer}),t.bitrateMode!=="quantizer"&&r.push({config:i(t.bitrate,t.bitrateMode,t.bitrate),quantizer:null}),Y(r.length>0),r};var hi=class{constructor(e){if((typeof e=="number"||typeof e=="string")&&(e={quality:e}),!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.bitrateMode!==void 0&&!["constant","variable"].includes(e.bitrateMode))throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");if("quality"in e){if(typeof e.quality=="string"?!Object.prototype.hasOwnProperty.call(Om,e.quality):typeof e.quality!="number"||Number.isNaN(e.quality))throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");if(e.preferBitrate!==void 0&&typeof e.preferBitrate!="boolean")throw new TypeError("options.preferBitrate, when provided, must be a boolean.");if("bitrate"in e||"quantizer"in e)throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");this._quality=typeof e.quality=="string"?Om[e.quality]:e.quality,this._preferBitrate=e.preferBitrate??!1,this._bitrate=void 0,this._quantizer=void 0}else{if(e.bitrate!==void 0&&(!Number.isInteger(e.bitrate)||e.bitrate<=0))throw new TypeError("options.bitrate, when provided, must be a positive integer.");if(e.quantizer!==void 0&&(!Number.isInteger(e.quantizer)||e.quantizer<0))throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");if(e.bitrate===void 0&&e.quantizer===void 0)throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");if("preferBitrate"in e)throw new TypeError("options.preferBitrate can only be combined with options.quality.");this._quality=void 0,this._preferBitrate=!1,this._bitrate=e.bitrate,this._quantizer=e.quantizer}this._bitrateMode=e.bitrateMode}_toVideoRateControl(e,t,i,r){let s=Vb[e],o=null,a=this._bitrateMode??r??"variable";if(this._quantizer!==void 0){if(s)if(this._quantizer<s.min||this._quantizer>s.max){if(this._bitrate===void 0)throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${s.min} and ${s.max}.`)}else o=this._quantizer,this._bitrate===void 0&&(a="quantizer");else if(this._bitrate===void 0)throw new Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)}else this._bitrate===void 0&&s&&!this._preferBitrate&&(Y(this._quality!==void 0),o=Ls(Math.round(em(s.worst,s.best,this._quality)),s.min,s.max));let c;if(this._bitrate!==void 0)c=this._bitrate;else{let l=this._quality;l===void 0&&(Y(o!==null&&s),l=Ls((o-s.worst)/(s.best-s.worst),0,1)),c=Nm(e,t,i,od(l))}return{quantizer:o,bitrate:c,bitrateMode:a}}_toVideoBitrate(e,t,i){return this._bitrate!==void 0?this._bitrate:(Y(this._quality!==void 0),Nm(e,t,i,od(this._quality)))}_toAudioBitrate(e,t){if(nn.includes(e)||e==="flac"||e==="truehd")return;if(this._bitrate!==void 0)return this._bitrate;if(this._quality===void 0)throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");let i=od(this._quality),s={aac:128e3,opus:64e3,mp3:16e4,vorbis:64e3,ac3:384e3,eac3:192e3,dts:768e3}[e];if(!s)throw new Error(`Unhandled codec: ${e}`);let o=s*i;return(e==="opus"||e==="vorbis")&&(o*=t/2),e==="aac"?o=[96e3,128e3,16e4,192e3].reduce((c,l)=>Math.abs(l-o)<Math.abs(c-o)?l:c):e==="opus"||e==="vorbis"?o=Math.max(6e3,o):e==="mp3"&&(o=[8e3,16e3,24e3,32e3,4e4,48e3,64e3,8e4,96e3,112e3,128e3,16e4,192e3,224e3,256e3,32e4].reduce((c,l)=>Math.abs(l-o)<Math.abs(c-o)?l:c)),Math.round(o/1e3)*1e3}},Om={"very-low":0,low:.25,medium:.5,high:.75,"very-high":1},Vb={avc:{min:0,max:51,worst:41,best:16},hevc:{min:0,max:51,worst:41,best:16},vp9:(sm()??1/0)<145?{min:0,max:63,worst:52,best:20}:{min:0,max:255,worst:208,best:80},av1:{min:0,max:255,worst:208,best:80}},od=n=>.3*Math.exp(2.5538*n),Nm=(n,e,t,i)=>{let r=e*t,s=1920*1080,o=3e6,a=Math.pow(r/s,.95),c=o*a,l={avc:1,hevc:.6,vp9:.6,av1:.4,vp8:1.2,prores:22e7/o},h=c*l[n]*i;return Math.ceil(h/1e3)*1e3},cd=(n,e)=>{if(n==="avc")return{avc:{quantizer:e}};if(n==="hevc")return{hevc:{quantizer:e}};if(n==="vp9")return{vp9:{quantizer:e}};if(n==="av1")return{av1:{quantizer:e}};Y(!1)};var ld=async(n,e={})=>{let{width:t=1280,height:i=720,quality:r,bitrate:s,frameRate:o,...a}=e;if(!ln.includes(n))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("width must be a positive integer.");if(!Number.isInteger(i)||i<=0)throw new TypeError("height must be a positive integer.");if(r!==void 0&&!(r instanceof hi))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof hi)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer or a quality.");if(o!==void 0&&(!Number.isFinite(o)||o<=0))throw new TypeError("frameRate, when provided, must be a finite positive number.");Vm(n,a);let c=ud(r,s)??new hi("medium"),l;try{l=ad({codec:n,width:t,height:i,quality:c,framerate:o,...a,alpha:"discard"})}catch{return!1}let u=JSON.stringify(l),h=Lm.get(u);if(h)return h;let d=(async()=>{for(let{config:m}of l)if(Hc.some(y=>y.supports(n,m)))return!0;if(typeof VideoEncoder>"u"||(t%2===1||i%2===1)&&(n==="avc"||n==="hevc"))return!1;for(let{config:m,quantizer:y}of l){try{if(!(await VideoEncoder.isConfigSupported(m)).supported)continue}catch{continue}if(!Hr()||await new Promise(async p=>{let x=new VideoEncoder({output:()=>{},error:()=>p(!1)});try{x.configure(m);let w=new Uint8Array(t*i*4),v=new VideoFrame(w,{format:"RGBA",codedWidth:t,codedHeight:i,timestamp:0});x.encode(v,y!==null?cd(n,y):void 0),v.close(),await x.flush(),p(!0)}catch{p(!1)}finally{x.state!=="closed"&&x.close()}}))return!0}return!1})();return Lm.set(u,d),d};var ud=(n,e)=>{if(n!==void 0)return n;if(e!==void 0)return e instanceof hi?e:new hi({bitrate:e})};var Hc=[];var mr=class n{constructor(e,t,i,r,s){this.bytes=e,this.view=t,this.offset=i,this.start=r,this.end=s,this.bufferPos=r-i}static tempFromBytes(e){return new n(e,_n(e),0,0,e.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(e,t=this.end-e){if(e<this.start||e+t>this.end)throw new RangeError("Slicing outside of original slice.");return new n(this.bytes,this.view,this.offset,e,e+t)}},Gm=(n,e)=>{if(e<0||n.filePos<n.start||n.filePos+e>n.end)throw new RangeError(`Tried reading [${n.filePos}, ${n.filePos+e}), but slice is [${n.start}, ${n.end}). This is likely an internal error, please report it alongside the file that caused it.`)},qm=(n,e)=>{Gm(n,e);let t=n.bytes.subarray(n.bufferPos,n.bufferPos+e);return n.bufferPos+=e,t};var Xm=n=>{Gm(n,2);let e=n.view.getUint16(n.bufferPos,!1);return n.bufferPos+=2,e};var gr=7,Ws=9;var Gs=n=>{let e=n.filePos;if(n.remainingLength<gr)return null;let t=qm(n,gr),i=new gt(t);if(i.readBits(12)!==4095||(i.skipBits(1),i.readBits(2)!==0))return null;let o=i.readBits(1),a=i.readBits(2)+1,c=i.readBits(4);if(c>=ki.length)return null;i.skipBits(1);let l=i.readBits(3);i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let u=i.readBits(13);i.skipBits(11);let h=i.readBits(2)+1;if(h!==1)return null;let d=null;if(o===0){if(n.remainingLength<2)return null;d=Xm(n)}return u<n.filePos-e?null:{objectType:a,samplingFrequencyIndex:c,channelConfiguration:l,frameLength:u,numberOfAacFrames:h,crcCheck:d,startPos:e}};var Li;(function(n){n[n.NON_IDR_SLICE=1]="NON_IDR_SLICE",n[n.SLICE_DPA=2]="SLICE_DPA",n[n.SLICE_DPB=3]="SLICE_DPB",n[n.SLICE_DPC=4]="SLICE_DPC",n[n.IDR=5]="IDR",n[n.SEI=6]="SEI",n[n.SPS=7]="SPS",n[n.PPS=8]="PPS",n[n.AUD=9]="AUD",n[n.SPS_EXT=13]="SPS_EXT"})(Li||(Li={}));var rn;(function(n){n[n.RASL_N=8]="RASL_N",n[n.RASL_R=9]="RASL_R",n[n.BLA_W_LP=16]="BLA_W_LP",n[n.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",n[n.VPS_NUT=32]="VPS_NUT",n[n.SPS_NUT=33]="SPS_NUT",n[n.PPS_NUT=34]="PPS_NUT",n[n.AUD_NUT=35]="AUD_NUT",n[n.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",n[n.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"})(rn||(rn={}));var qs=function*(n){let e=0,t=-1;for(;e<n.length-2;){let i=n.indexOf(0,e);if(i===-1||i>=n.length-2)break;e=i;let r=0;if(e+3<n.length&&n[e+1]===0&&n[e+2]===0&&n[e+3]===1?r=4:n[e+1]===0&&n[e+2]===1&&(r=3),r===0){e++;continue}t!==-1&&e>t&&(yield{offset:t,length:e-t}),t=e+r,e=t}t!==-1&&t<n.length&&(yield{offset:t,length:n.length-t})},Qm=function*(n,e){let t=0,i=new DataView(n.buffer,n.byteOffset,n.byteLength);for(;t+e<=n.length;){let r;e===1?r=i.getUint8(t):e===2?r=i.getUint16(t,!1):e===3?r=Yh(i,t,!1):(Y(e===4),r=i.getUint32(t,!1)),t+=e,yield{offset:t,length:r},t+=r}},qb=(n,e)=>{if(e.description){let r=(Et(e.description)[4]&3)+1;return Qm(n,r)}else return qs(n)},eg=n=>n&31,Gc=n=>{let e=new Uint8Array(n.length),t=n.length,i=0;for(let r=0;r<t;r++)r+2<t&&n[r]===0&&n[r+1]===0&&n[r+2]===3?(e[i++]=0,e[i++]=0,r+=2):e[i++]=n[r];return e.subarray(0,i)};var R2=new Uint8Array([0,0,0,1]);var tg=(n,e)=>{let t=n.reduce((s,o)=>s+e+o.byteLength,0),i=new Uint8Array(t),r=0;for(let s of n){let o=new DataView(i.buffer,i.byteOffset,i.byteLength);switch(e){case 1:o.setUint8(r,s.byteLength);break;case 2:o.setUint16(r,s.byteLength,!1);break;case 3:$h(o,r,s.byteLength,!1);break;case 4:o.setUint32(r,s.byteLength,!1);break}r+=e,i.set(s,r),r+=s.byteLength}return i};var qc=n=>{try{let e=[],t=[],i=[];for(let a of qs(n)){let c=n.subarray(a.offset,a.offset+a.length),l=eg(c[0]);l===Li.SPS&&e.length<31?e.push(c):l===Li.PPS&&t.length<255?t.push(c):l===Li.SPS_EXT&&i.length<255&&i.push(c)}if(e.length===0||t.length===0)return null;let r=e[0],s=ig(r);if(!s)return null;let o=dd(s.profileIdc);return{configurationVersion:1,avcProfileIndication:s.profileIdc,profileCompatibility:s.constraintFlags,avcLevelIndication:s.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:e,pictureParameterSets:t,chromaFormat:o?s.chromaFormatIdc:null,bitDepthLumaMinus8:o?s.bitDepthLumaMinus8:null,bitDepthChromaMinus8:o?s.bitDepthChromaMinus8:null,sequenceParameterSetExt:o?i:null}}catch(e){return Bt._error("Error building AVC Decoder Configuration Record:",e),null}},Xc=n=>{let e=[];e.push(n.configurationVersion),e.push(n.avcProfileIndication),e.push(n.profileCompatibility),e.push(n.avcLevelIndication),e.push(252|n.lengthSizeMinusOne&3),e.push(224|n.sequenceParameterSets.length&31);for(let t of n.sequenceParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}e.push(n.pictureParameterSets.length);for(let t of n.pictureParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}if(dd(n.avcProfileIndication)&&n.chromaFormat!==null){Y(n.bitDepthLumaMinus8!==null),Y(n.bitDepthChromaMinus8!==null),Y(n.sequenceParameterSetExt!==null),e.push(252|n.chromaFormat&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.sequenceParameterSetExt.length);for(let t of n.sequenceParameterSetExt){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}}return new Uint8Array(e)},hd=n=>{try{let e=_n(n),t=0,i=e.getUint8(t++),r=e.getUint8(t++),s=e.getUint8(t++),o=e.getUint8(t++),a=e.getUint8(t++)&3,c=e.getUint8(t++)&31,l=[];for(let f=0;f<c;f++){let m=e.getUint16(t,!1);t+=2,l.push(n.subarray(t,t+m)),t+=m}let u=e.getUint8(t++),h=[];for(let f=0;f<u;f++){let m=e.getUint16(t,!1);t+=2,h.push(n.subarray(t,t+m)),t+=m}let d={configurationVersion:i,avcProfileIndication:r,profileCompatibility:s,avcLevelIndication:o,lengthSizeMinusOne:a,sequenceParameterSets:l,pictureParameterSets:h,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(dd(r)&&t+4<=n.length){let f=e.getUint8(t++)&3,m=e.getUint8(t++)&7,y=e.getUint8(t++)&7,g=e.getUint8(t++);d.chromaFormat=f,d.bitDepthLumaMinus8=m,d.bitDepthChromaMinus8=y;let p=[];for(let x=0;x<g;x++){let w=e.getUint16(t,!1);t+=2,p.push(n.subarray(t,t+w)),t+=w}d.sequenceParameterSetExt=p}return d}catch(e){return Bt._error("Error deserializing AVC Decoder Configuration Record:",e),null}},dd=n=>n!==66&&n!==77&&n!==88,ng={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},ig=n=>{try{let e=Gc(n),t=new gt(e);if(t.skipBits(1),t.skipBits(2),t.readBits(5)!==7)return null;let r=t.readAlignedByte(),s=t.readAlignedByte(),o=t.readAlignedByte();ve(t);let a=1,c=0,l=0,u=0;if((r===100||r===110||r===122||r===244||r===44||r===83||r===86||r===118||r===128||r===138||r===139||r===134||r===135||r===144)&&(a=ve(t),a===3&&(u=t.readBits(1)),c=ve(t),l=ve(t),t.skipBits(1),t.readBits(1))){for(let z=0;z<(a!==3?8:12);z++)if(t.readBits(1)){let Z=z<6?16:64,K=8,$=8;for(let ie=0;ie<Z;ie++){if($!==0){let he=ci(t);$=(K+he+256)%256}K=$===0?K:$}}}ve(t);let h=ve(t);if(h===0)ve(t);else if(h===1){t.skipBits(1),ci(t),ci(t);let U=ve(t);for(let z=0;z<U;z++)ci(t)}let d=ve(t);t.skipBits(1);let f=ve(t),m=ve(t),y=t.readBits(1);y||t.skipBits(1);let g=16*(f+1),p=16*(2-y)*(m+1),x=g,w=p;if(t.skipBits(1),t.readBits(1)){let U=ve(t),z=ve(t),L=ve(t),Z=ve(t),K,$;if((u===0?a:0)===0)K=1,$=2-y;else{let he=a===3?1:2,N=a===1?2:1;K=he,$=N*(2-y)}x-=K*(U+z),w-=$*(L+Z)}if(x<=0||w<=0)return null;let E=2,b=2,S=2,M=0,A={num:1,den:1},_=null,C=null,P=null,F=null,k=t.pos;if(t.readBits(1)){if(t.readBits(1)){let he=t.readBits(8);if(he===255)A={num:t.readBits(16),den:t.readBits(16)};else{let N=ng[he];N&&(A=N)}}t.readBits(1)&&t.skipBits(1),t.readBits(1)&&(t.skipBits(3),M=t.readBits(1),t.readBits(1)&&(E=t.readBits(8),b=t.readBits(8),S=t.readBits(8))),t.readBits(1)&&(ve(t),ve(t)),t.readBits(1)&&(t.skipBits(32),t.skipBits(32),t.skipBits(1));let $=t.readBits(1);$&&Ym(t);let ie=t.readBits(1);ie&&Ym(t),($||ie)&&t.skipBits(1),t.skipBits(1),P=t.pos,F=t.readBits(1),F&&(t.skipBits(1),ve(t),ve(t),ve(t),ve(t),_=Math.min(ve(t),16),C=Math.min(ve(t),16))}if(_===null){Y(C===null);let U=s&16;if((r===44||r===86||r===100||r===110||r===122||r===244)&&U)_=0,C=0;else{let z=f+1,L=m+1,Z=(2-y)*L,K=o===11&&U&&(r===66||r===77||r===88),$=Zo.find(he=>he.level>=(K?10:o))??Lt(Zo),ie=Math.min(Math.floor($.maxDpbMbs/(z*Z)),16);_=ie,C=Math.min(Math.max(ie,d),16)}}return Y(C!==null),{emulationUnpreventedBytes:e,profileIdc:r,constraintFlags:s,levelIdc:o,frameMbsOnlyFlag:y,chromaFormatIdc:a,bitDepthLumaMinus8:c,bitDepthChromaMinus8:l,codedWidth:g,codedHeight:p,displayWidth:x,displayHeight:w,pixelAspectRatio:A,colourPrimaries:E,matrixCoefficients:S,transferCharacteristics:b,fullRangeFlag:M,numReorderFrames:_,maxDecFrameBuffering:C,vuiParametersFlagBitOffset:k,bitstreamRestrictionFlagBitOffset:P,bitstreamRestrictionFlag:F}}catch(e){return Bt._error("Error parsing AVC SPS:",e),null}},Ym=n=>{let e=ve(n);n.skipBits(4),n.skipBits(4);for(let t=0;t<=e;t++)ve(n),ve(n),n.skipBits(1);n.skipBits(5),n.skipBits(5),n.skipBits(5),n.skipBits(5)};var Xb=(n,e)=>{if(e.description){let r=(Et(e.description)[21]&3)+1;return Qm(n,r)}else return qs(n)},rg=n=>n>>1&63,sg=n=>{try{let e=new gt(Gc(n));e.skipBits(16),e.readBits(4);let t=e.readBits(3),i=e.readBits(1),{general_profile_space:r,general_tier_flag:s,general_profile_idc:o,general_profile_compatibility_flags:a,general_constraint_indicator_flags:c,general_level_idc:l}=Yb(e,t);ve(e);let u=ve(e),h=0;u===3&&(h=e.readBits(1));let d=ve(e),f=ve(e),m=d,y=f;if(e.readBits(1)){let F=ve(e),k=ve(e),B=ve(e),U=ve(e),z=1,L=1,Z=h===0?u:0;Z===1?(z=2,L=2):Z===2&&(z=2,L=1),m-=(F+k)*z,y-=(B+U)*L}if(m<=0||y<=0)return null;let g=ve(e),p=ve(e),x=ve(e),v=e.readBits(1)?0:t,E=0;for(let F=v;F<=t;F++)ve(e),E=ve(e),ve(e);ve(e),ve(e),ve(e),ve(e),ve(e),ve(e),e.readBits(1)&&e.readBits(1)&&$b(e),e.skipBits(1),e.skipBits(1),e.readBits(1)&&(e.skipBits(4),e.skipBits(4),ve(e),ve(e),e.skipBits(1));let b=ve(e);if(Zb(e,b),e.readBits(1)){let F=ve(e);for(let k=0;k<F;k++)e.skipBits(x+4),e.skipBits(1)}e.skipBits(1),e.skipBits(1);let S=2,M=2,A=2,_=0,C=0,P={num:1,den:1};if(e.readBits(1)){let F=Kb(e,t);P=F.pixelAspectRatio,S=F.colourPrimaries,M=F.transferCharacteristics,A=F.matrixCoefficients,_=F.fullRangeFlag,C=F.minSpatialSegmentationIdc}return{displayWidth:m,displayHeight:y,pixelAspectRatio:P,colourPrimaries:S,transferCharacteristics:M,matrixCoefficients:A,fullRangeFlag:_,maxDecFrameBuffering:Math.min(E+1,16),spsMaxSubLayersMinus1:t,spsTemporalIdNestingFlag:i,generalProfileSpace:r,generalTierFlag:s,generalProfileIdc:o,generalProfileCompatibilityFlags:a,generalConstraintIndicatorFlags:c,generalLevelIdc:l,chromaFormatIdc:u,bitDepthLumaMinus8:g,bitDepthChromaMinus8:p,minSpatialSegmentationIdc:C}}catch(e){return Bt._error("Error parsing HEVC SPS:",e),null}},Yc=n=>{try{let e=[],t=[],i=[],r=[],s=[];for(let h of qs(n)){let d=n.subarray(h.offset,h.offset+h.length),f=rg(d[0]);f===rn.VPS_NUT&&e.length<65535?e.push(d):f===rn.SPS_NUT&&t.length<65535?t.push(d):f===rn.PPS_NUT&&i.length<65535?i.push(d):f===rn.PREFIX_SEI_NUT&&r.length<65535?r.push(d):f===rn.SUFFIX_SEI_NUT&&s.length<65535&&s.push(d)}if(t.length===0||i.length===0)return null;let a=sg(t[0]);if(!a)return null;let c=0;if(i.length>0){let h=i[0],d=new gt(Gc(h));d.skipBits(16),ve(d),ve(d),d.skipBits(1),d.skipBits(1),d.skipBits(3),d.skipBits(1),d.skipBits(1),ve(d),ve(d),ci(d),d.skipBits(1),d.skipBits(1),d.readBits(1)&&ve(d),ci(d),ci(d),d.skipBits(1),d.skipBits(1),d.skipBits(1),d.skipBits(1);let f=d.readBits(1),m=d.readBits(1);!f&&!m?c=0:f&&!m?c=2:!f&&m?c=3:c=0}let l=[...e.length?[{arrayCompleteness:1,nalUnitType:rn.VPS_NUT,nalUnits:e}]:[],...t.length?[{arrayCompleteness:1,nalUnitType:rn.SPS_NUT,nalUnits:t}]:[],...i.length?[{arrayCompleteness:1,nalUnitType:rn.PPS_NUT,nalUnits:i}]:[],...r.length?[{arrayCompleteness:0,nalUnitType:rn.PREFIX_SEI_NUT,nalUnits:r}]:[],...s.length?[{arrayCompleteness:0,nalUnitType:rn.SUFFIX_SEI_NUT,nalUnits:s}]:[]];return{configurationVersion:1,generalProfileSpace:a.generalProfileSpace,generalTierFlag:a.generalTierFlag,generalProfileIdc:a.generalProfileIdc,generalProfileCompatibilityFlags:a.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:a.generalConstraintIndicatorFlags,generalLevelIdc:a.generalLevelIdc,minSpatialSegmentationIdc:a.minSpatialSegmentationIdc,parallelismType:c,chromaFormatIdc:a.chromaFormatIdc,bitDepthLumaMinus8:a.bitDepthLumaMinus8,bitDepthChromaMinus8:a.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:a.spsMaxSubLayersMinus1+1,temporalIdNested:a.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:l}}catch(e){return Bt._error("Error building HEVC Decoder Configuration Record:",e),null}},Yb=(n,e)=>{let t=n.readBits(2),i=n.readBits(1),r=n.readBits(5),s=0;for(let u=0;u<32;u++)s=s<<1|n.readBits(1);let o=new Uint8Array(6);for(let u=0;u<6;u++)o[u]=n.readBits(8);let a=n.readBits(8),c=[],l=[];for(let u=0;u<e;u++)c.push(n.readBits(1)),l.push(n.readBits(1));if(e>0)for(let u=e;u<8;u++)n.skipBits(2);for(let u=0;u<e;u++)c[u]&&n.skipBits(88),l[u]&&n.skipBits(8);return{general_profile_space:t,general_tier_flag:i,general_profile_idc:r,general_profile_compatibility_flags:s,general_constraint_indicator_flags:o,general_level_idc:a}},$b=n=>{for(let e=0;e<4;e++)for(let t=0;t<(e===3?2:6);t++)if(!n.readBits(1))ve(n);else{let r=Math.min(64,1<<4+(e<<1));e>1&&ci(n);for(let s=0;s<r;s++)ci(n)}},Zb=(n,e)=>{let t=[];for(let i=0;i<e;i++)t[i]=jb(n,i,e,t)},jb=(n,e,t,i)=>{let r=0,s=0,o=0;if(e!==0&&(s=n.readBits(1)),s){if(e===t){let c=ve(n);o=e-(c+1)}else o=e-1;n.readBits(1),ve(n);let a=i[o]??0;for(let c=0;c<=a;c++)(n.readBits(1)||n.readBits(1))&&r++}else{let a=ve(n),c=ve(n);for(let l=0;l<a;l++)ve(n),n.readBits(1);for(let l=0;l<c;l++)ve(n),n.readBits(1);r=a+c}return r},Kb=(n,e)=>{let t=2,i=2,r=2,s=0,o=0,a={num:1,den:1};if(n.readBits(1)){let c=n.readBits(8);if(c===255)a={num:n.readBits(16),den:n.readBits(16)};else{let l=ng[c];l&&(a=l)}}return n.readBits(1)&&n.readBits(1),n.readBits(1)&&(n.readBits(3),s=n.readBits(1),n.readBits(1)&&(t=n.readBits(8),i=n.readBits(8),r=n.readBits(8))),n.readBits(1)&&(ve(n),ve(n)),n.readBits(1),n.readBits(1),n.readBits(1),n.readBits(1)&&(ve(n),ve(n),ve(n),ve(n)),n.readBits(1)&&(n.readBits(32),n.readBits(32),n.readBits(1)&&ve(n),n.readBits(1)&&Jb(n,!0,e)),n.readBits(1)&&(n.readBits(1),n.readBits(1),n.readBits(1),o=ve(n),ve(n),ve(n),ve(n),ve(n)),{pixelAspectRatio:a,colourPrimaries:t,transferCharacteristics:i,matrixCoefficients:r,fullRangeFlag:s,minSpatialSegmentationIdc:o}},Jb=(n,e,t)=>{let i=!1,r=!1,s=!1;e&&(i=n.readBits(1)===1,r=n.readBits(1)===1,(i||r)&&(s=n.readBits(1)===1,s&&(n.readBits(8),n.readBits(5),n.readBits(1),n.readBits(5)),n.readBits(4),n.readBits(4),s&&n.readBits(4),n.readBits(5),n.readBits(5),n.readBits(5)));for(let o=0;o<=t;o++){let a=n.readBits(1)===1,c=!0;a||(c=n.readBits(1)===1);let l=!1;c?ve(n):l=n.readBits(1)===1;let u=1;l||(u=ve(n)+1),i&&$m(n,u,s),r&&$m(n,u,s)}},$m=(n,e,t)=>{for(let i=0;i<e;i++)ve(n),ve(n),t&&(ve(n),ve(n)),n.readBits(1)},og=n=>{let e=[];e.push(n.configurationVersion),e.push((n.generalProfileSpace&3)<<6|(n.generalTierFlag&1)<<5|n.generalProfileIdc&31),e.push(n.generalProfileCompatibilityFlags>>>24&255),e.push(n.generalProfileCompatibilityFlags>>>16&255),e.push(n.generalProfileCompatibilityFlags>>>8&255),e.push(n.generalProfileCompatibilityFlags&255),e.push(...n.generalConstraintIndicatorFlags),e.push(n.generalLevelIdc&255),e.push(240|n.minSpatialSegmentationIdc>>8&15),e.push(n.minSpatialSegmentationIdc&255),e.push(252|n.parallelismType&3),e.push(252|n.chromaFormatIdc&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.avgFrameRate>>8&255),e.push(n.avgFrameRate&255),e.push((n.constantFrameRate&3)<<6|(n.numTemporalLayers&7)<<3|(n.temporalIdNested&1)<<2|n.lengthSizeMinusOne&3),e.push(n.arrays.length&255);for(let t of n.arrays){e.push((t.arrayCompleteness&1)<<7|0|t.nalUnitType&63),e.push(t.nalUnits.length>>8&255),e.push(t.nalUnits.length&255);for(let i of t.nalUnits){e.push(i.length>>8&255),e.push(i.length&255);for(let r=0;r<i.length;r++)e.push(i[r])}}return new Uint8Array(e)};var Zm;(function(n){n[n.audAllowed=0]="audAllowed",n[n.beforeFirstVcl=1]="beforeFirstVcl",n[n.afterFirstVcl=2]="afterFirstVcl",n[n.eoBitstreamAllowed=3]="eoBitstreamAllowed",n[n.noMoreDataAllowed=4]="noMoreDataAllowed"})(Zm||(Zm={}));var Qb={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},ag=n=>{let e=new gt(n);if(e.readBits(2)!==2)return null;let i=e.readBits(1),s=(e.readBits(1)<<1)+i;if(s===3&&e.skipBits(1),e.readBits(1)===1||e.readBits(1)!==0||(e.skipBits(2),e.readBits(24)!==4817730))return null;let l=8;s>=2&&(l=e.readBits(1)?12:10);let u=e.readBits(3),h=0,d=0;if(u!==7)if(d=e.readBits(1),s===1||s===3){let M=e.readBits(1),A=e.readBits(1);h=!M&&!A?3:M&&!A?2:1,e.skipBits(1)}else h=1;else h=3,d=1,(s===1||s===3)&&e.skipBits(1);let f=e.readBits(16),m=e.readBits(16),y=f+1,g=m+1,p=y*g,x=Lt(qr).level;for(let S of qr)if(p<=S.maxPictureSize){x=S.level;break}let w=Qb[u],v=w?.colourPrimaries??2,E=w?.transferCharacteristics??2,b=w?.matrixCoefficients??2;return{profile:s,level:x,bitDepth:l,chromaSubsampling:h,videoFullRangeFlag:d,colourPrimaries:v,transferCharacteristics:E,matrixCoefficients:b}};var cg=function*(n){let e=new gt(n),t=()=>{let i=0;for(let r=0;r<8;r++){let s=e.readAlignedByte();if(i+=(s&127)*2**(r*7),!(s&128))break;if(r===7&&s&128)return null}return i>2**32-1?null:i};for(;e.getBitsLeft()>=8;){e.skipBits(1);let i=e.readBits(4),r=e.readBits(1),s=e.readBits(1);e.skipBits(1),r&&e.skipBits(8);let o;if(s){let a=t();if(a===null)return;o=a}else o=Math.floor(e.getBitsLeft()/8);Y(e.pos%8===0),yield{type:i,data:n.subarray(e.pos/8,e.pos/8+o)},e.skipBits(o*8)}},lg=n=>{for(let{type:e,data:t}of cg(n)){if(e!==1)continue;let i=new gt(t),r=i.readBits(3),s=i.readBits(1),o=i.readBits(1),a=0,c=0,l=0;if(o)a=i.readBits(5);else{let _=i.readBits(1),C=0;if(_){if(i.skipBits(32),i.skipBits(32),i.readBits(1)){let B=0;for(;B<32&&!i.readBits(1);)B++;B<32&&i.skipBits(B)}C=i.readBits(1),C&&(l=i.readBits(5),i.skipBits(32),i.skipBits(5),i.skipBits(5))}let P=i.readBits(1),F=i.readBits(5);for(let k=0;k<=F;k++){i.skipBits(12);let B=i.readBits(5);if(k===0&&(a=B),B>7){let U=i.readBits(1);k===0&&(c=U)}if(C&&i.readBits(1)){let z=l+1;i.skipBits(z),i.skipBits(z),i.skipBits(1)}P&&i.readBits(1)&&i.skipBits(4)}}let u=i.readBits(4),h=i.readBits(4),d=u+1;i.skipBits(d);let f=h+1;i.skipBits(f);let m=0;if(o?m=0:m=i.readBits(1),m&&(i.skipBits(4),i.skipBits(3)),i.skipBits(1),i.skipBits(1),i.skipBits(1),!o){i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let _=i.readBits(1);_&&(i.skipBits(1),i.skipBits(1));let C=i.readBits(1),P=0;C?P=2:P=i.readBits(1),P>0&&(i.readBits(1)||i.skipBits(1)),_&&i.skipBits(3)}i.skipBits(1),i.skipBits(1),i.skipBits(1);let y=i.readBits(1),g=8;r===2&&y?g=i.readBits(1)?12:10:r<=2&&(g=y?10:8);let p=0;r!==1&&(p=i.readBits(1));let x=2,w=2,v=2;i.readBits(1)&&(x=i.readBits(8),w=i.readBits(8),v=i.readBits(8));let b=0,S=1,M=1,A=0;return p?b=i.readBits(1):x===1&&w===13&&v===0?(b=1,S=0,M=0):(b=i.readBits(1),r===0?(S=1,M=1):r===1?(S=0,M=0):g===12?(S=i.readBits(1),M=S?i.readBits(1):0):(S=1,M=0),S&&M&&(A=i.readBits(2))),{profile:r,level:a,tier:c,bitDepth:g,monochrome:p,chromaSubsamplingX:S,chromaSubsamplingY:M,chromaSamplePosition:A,videoFullRangeFlag:b,colourPrimaries:x,transferCharacteristics:w,matrixCoefficients:v}}return null},ug=n=>n.colourPrimaries!==2||n.transferCharacteristics!==2||n.matrixCoefficients!==2;var fd=n=>{if(n.byteLength<19)throw new Error("Invalid Opus identification header: too short.");let e=_n(n),t=e.getUint8(9),i=e.getUint16(10,!0),r=e.getUint32(12,!0),s=e.getInt16(16,!0),o=e.getUint8(18),a=null;return o&&(a=n.subarray(19)),{outputChannelCount:t,preSkip:i,inputSampleRate:r,outputGain:s,channelMappingFamily:o,channelMappingTable:a}},eA=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],hg=n=>{let e=n[0]>>3,t=n[0]&3,i;return t===0?i=1:t===1||t===2?i=2:i=n[1]&63,{durationInSamples:eA[e]*i}};var dg=(n,e,t)=>{switch(n){case"avc":{for(let i of qb(t,e)){let r=t[i.offset],s=eg(r);if(s>=Li.NON_IDR_SLICE&&s<=Li.SLICE_DPC)return"delta";if(s===Li.IDR)return"key";if(s===Li.SEI&&!rm()){let o=t.subarray(i.offset,i.offset+i.length),a=Gc(o),c=1;do{let l=0;for(;;){let d=a[c++];if(d===void 0||(l+=d,d<255))break}let u=0;for(;;){let d=a[c++];if(d===void 0||(u+=d,d<255))break}if(l===6){let d=new gt(a);d.pos=8*c;let f=-1;try{f=ve(d)}catch{}let m=d.readBits(1);if(f===0&&m===1)return"key"}c+=u}while(c<a.length-1)}}return"delta"}case"hevc":{for(let i of Xb(t,e)){let r=rg(t[i.offset]);if(r<rn.BLA_W_LP)return"delta";if(r<=rn.RSV_IRAP_VCL23)return"key"}return"delta"}case"vp8":return(t[0]&1)===0?"key":"delta";case"vp9":{let i=new gt(t);if(i.readBits(2)!==2)return null;let r=i.readBits(1);return(i.readBits(1)<<1)+r===3&&i.skipBits(1),i.readBits(1)?null:i.readBits(1)===0?"key":"delta"}case"av1":{let i=!1;for(let{type:r,data:s}of cg(t))if(r===1){let o=new gt(s);o.skipBits(4),i=!!o.readBits(1)}else if(r===3||r===6||r===7){if(i)return"key";let o=new gt(s);if(o.readBits(1))return null;let c=o.readBits(2),l=o.readBits(1);return c===0&&l===1?"key":"delta"}return null}case"prores":return"key";default:Xt(n),Y(!1)}};var fg=(n,e)=>n==="truehd"?(e.byteLength>=8?_n(e).getUint32(4):null)===4168249274?"key":"delta":"key";var jm;(function(n){n[n.STREAMINFO=0]="STREAMINFO",n[n.VORBIS_COMMENT=4]="VORBIS_COMMENT",n[n.PICTURE=6]="PICTURE"})(jm||(jm={}));var pg=n=>{if(n.length<7||n[0]!==11||n[1]!==119)return null;let e=new gt(n);e.skipBits(16),e.skipBits(16);let t=e.readBits(2);if(t===3)return null;let i=e.readBits(6),r=e.readBits(5);if(r>8)return null;let s=e.readBits(3),o=e.readBits(3);o&1&&o!==1&&e.skipBits(2),o&4&&e.skipBits(2),o===2&&e.skipBits(2);let a=e.readBits(1),c=Math.floor(i/2);return{fscod:t,bsid:r,bsmod:s,acmod:o,lfeon:a,bitRateCode:c}},P2=[64*2,69*2,96*2,64*2,70*2,96*2,80*2,87*2,120*2,80*2,88*2,120*2,96*2,104*2,144*2,96*2,105*2,144*2,112*2,121*2,168*2,112*2,122*2,168*2,128*2,139*2,192*2,128*2,140*2,192*2,160*2,174*2,240*2,160*2,175*2,240*2,192*2,208*2,288*2,192*2,209*2,288*2,224*2,243*2,336*2,224*2,244*2,336*2,256*2,278*2,384*2,256*2,279*2,384*2,320*2,348*2,480*2,320*2,349*2,480*2,384*2,417*2,576*2,384*2,418*2,576*2,448*2,487*2,672*2,448*2,488*2,672*2,512*2,557*2,768*2,512*2,558*2,768*2,640*2,696*2,960*2,640*2,697*2,960*2,768*2,835*2,1152*2,768*2,836*2,1152*2,896*2,975*2,1344*2,896*2,976*2,1344*2,1024*2,1114*2,1536*2,1024*2,1115*2,1536*2,1152*2,1253*2,1728*2,1152*2,1254*2,1728*2,1280*2,1393*2,1920*2,1280*2,1394*2,1920*2];var I2=new Uint8Array([5,4,65,67,45,51]),F2=new Uint8Array([5,4,69,65,67,51]),mg=[1,2,3,6],gg=n=>{if(n.length<6||n[0]!==11||n[1]!==119)return null;let e=new gt(n);e.skipBits(16);let t=e.readBits(2);if(e.skipBits(3),t!==0&&t!==2)return null;let i=e.readBits(11),r=e.readBits(2),s=0,o;r===3?(s=e.readBits(2),o=3):o=e.readBits(2);let a=e.readBits(3),c=e.readBits(1),l=e.readBits(5);if(l<11||l>16)return null;let u=mg[o],h;r<3?h=_m[r]/1e3:h=bm[s]/1e3;let d=Math.round((i+1)*h/(u*16)),f=0,m=0,y=0,g=2*(i+1);for(;g+2<=n.length&&(e.seekToByte(g),!(e.readBits(16)!==2935||e.readBits(2)!==1));){e.skipBits(3);let x=e.readBits(11);e.skipBits(4);let w=e.readBits(3);if(e.skipBits(11),e.readBits(1)&&e.skipBits(8),w===0&&(e.skipBits(5),e.readBits(1)&&e.skipBits(8)),e.readBits(1)){let v=e.readBits(16);for(let E=0;E<8;E++)v&1<<10-E&&(y|=1<<E);v&2&&(y|=256)}m++,g+=2*(x+1)}return{dataRate:d,substreams:[{fscod:r,fscod2:s,bsid:l,bsmod:f,acmod:a,lfeon:c,numDepSub:m,chanLoc:y}]}},yg=n=>{let e=[],t=0;for(;t<n.length;){if(t+6>n.length||n[t]!==11||n[t+1]!==119)return null;let i=n[t+2]>>6,r=(n[t+2]&7)<<8|n[t+3],o=n[t+4]>>6===3?3:n[t+4]>>4&3,a=n[t+5]>>3,c=2*(r+1);if(a<=10||t+c>n.length)return null;if(i===1){let l=Lt(e);if(!l)return null;l.size+=c}else e.push({offset:t,size:c,blockCount:mg[o]});t+=c}return e};var tA=1683496997,nA=18,iA=10;var Km=32,rA=20,sA=8,oA=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],aA=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],cA=[16,16,20,20,0,24,24,0],Jm=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],lA=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],uA=8;var hA=[32e3,44100,48e3,0],dA=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],fA=[512,1024,2048,4096],xg=n=>{let e=pA(n),t=_n(n),i=e?Math.ceil(e.frameSize/4)*4:0,r=null;for(;i+4<=n.length&&t.getUint32(i)===tA;){let o=mA(n.subarray(i));if(!o)break;r??=o,i+=o.frameSize}if(e)return{frameSize:r?i:e.frameSize,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,sampleCount:e.sampleCount,channelLayout:e.channelLayout,pcmResolution:e.pcmResolution,bitRate:e.bitRate,core:e,hasExtensions:r!==null};if(!r?.asset)return null;let{asset:s}=r;return{frameSize:i,sampleRate:s.sampleRate,numberOfChannels:s.numberOfChannels,sampleCount:s.sampleCount,channelLayout:s.channelLayout,pcmResolution:s.pcmResolution,bitRate:0,core:null,hasExtensions:!0}};var pA=n=>{if(n.length<nA||n[0]!==127||n[1]!==254||n[2]!==128||n[3]!==1)return null;let e=new gt(n);if(e.skipBits(32),e.skipBits(1),e.readBits(5)!==Km-1)return null;let t=e.readBits(1),i=e.readBits(7)+1;if(i%sA!==0)return null;let r=e.readBits(14)+1;if(r<96)return null;let s=e.readBits(6);if(s>=Jm.length)return null;let o=oA[e.readBits(4)];if(o===0)return null;let a=aA[e.readBits(5)];if(e.readBits(1)!==0)return null;e.skipBits(4);let c=e.readBits(3),l=e.readBits(1);e.skipBits(1);let u=e.readBits(2);if(u===3)return null;e.skipBits(1),t&&e.skipBits(16),e.skipBits(7);let h=cA[e.readBits(3)];if(h===0)return null;let d=u!==0;return{frameSize:r,sampleRate:o,numberOfChannels:Jm[s]+(d?1:0),sampleCount:i*Km,channelLayout:lA[s]|(d?uA:0),amode:s,lfePresent:d,bitRate:a,pcmResolution:h,extAudioId:l?c:null}},mA=n=>{if(n.length<iA||n[0]!==100||n[1]!==88||n[2]!==32||n[3]!==37)return null;let e=new gt(n);e.skipBits(32),e.skipBits(8);let t=e.readBits(2),i=e.readBits(1),r=8+4*i,s=16+4*i;e.skipBits(r);let o=e.readBits(s)+1,a={frameSize:o,asset:null};if(!e.readBits(1))return a;let c=hA[e.readBits(2)],l=512*(e.readBits(3)+1);e.readBits(1)&&e.skipBits(36);let u=e.readBits(3)+1,h=e.readBits(3)+1,d=[];for(let p=0;p<u;p++)d.push(e.readBits(t+1));for(let p of d)e.skipBits(8*tm(p));if(e.readBits(1)){e.skipBits(2);let p=e.readBits(2)+1<<2,x=e.readBits(2)+1;e.skipBits(x*p)}for(let p=0;p<h;p++)e.skipBits(s);e.skipBits(9),e.skipBits(3),e.readBits(1)&&e.skipBits(4),e.readBits(1)&&e.skipBits(24),e.readBits(1)&&e.skipBits(8*(e.readBits(10)+1));let f=e.readBits(5)+1,m=dA[e.readBits(4)],y=e.readBits(8)+1,g=0;if(e.readBits(1)&&(y>2&&e.skipBits(1),y>6&&e.skipBits(1),e.readBits(1))){let p=e.readBits(2)+1<<2;g=e.readBits(p)}return c===0||e.getBitsLeft()<0?a:{frameSize:o,asset:{sampleRate:m,numberOfChannels:y,sampleCount:Math.round(l*m/c),channelLayout:g,pcmResolution:f}}};var gA={0:2,2:4,6:3},wg=n=>{let e=new Uint8Array(rA),t=_n(e);t.setUint32(0,n.sampleRate),t.setUint32(4,n.bitRate),t.setUint32(8,n.bitRate),e[12]=n.pcmResolution;let i=0;if(n.core&&!n.hasExtensions){let{extAudioId:s}=n.core;i=s===null?1:gA[s]??0}let r=new gt(e);return r.seekToByte(13),r.writeBits(2,Math.max(fA.indexOf(n.sampleCount),0)),r.writeBits(5,i),r.writeBits(1,n.core?.lfePresent?1:0),r.writeBits(6,n.core?.amode??0),r.writeBits(14,n.core?n.core.frameSize-1:0),r.writeBits(1,0),r.writeBits(3,0),r.writeBits(16,n.channelLayout),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(5,0),e};var Xs=/<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g;var yA=/(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})/,vg=n=>{let e=yA.exec(n);if(!e)throw new Error("Expected match.");return 60*60*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])},Zc=n=>{let e=Math.round(1e3*n),t=Math.floor(e/(60*60*1e3)),i=Math.floor(e%(60*60*1e3)/(60*1e3)),r=Math.floor(e%(60*1e3)/1e3),s=e%1e3;return t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+":"+r.toString().padStart(2,"0")+"."+s.toString().padStart(3,"0")};var xA=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},wA=function(n){return function(e){function t(o){e.error=e.hasError?new n(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var i,r=0;function s(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(s);if(i.dispose){var o=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}}(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i}),Ys=class{constructor(){this._connectedTrack=null,this._closingPromise=null,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if(this._connectedTrack.output.state==="canceled")throw new Error("Output has been canceled.");if(this._connectedTrack.output.state==="finalizing"||this._connectedTrack.output.state==="finalized")throw new Error("Output has been finalized.");if(this._connectedTrack.output.state==="pending")throw new Error("Output has not started.");if(this._closingPromise)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(e){}close(){if(this._closingPromise)return;let e=this._connectedTrack;if(!e)throw new Error("Cannot call close without connecting the source to an output track.");if(e.output.state==="pending")throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),!(e.output.state==="finalizing"||e.output.state==="finalized")&&await e.output._muxer.onTrackClose(e)})(),this._closingPromise.catch(()=>{})}async _flushOrWaitForOngoingClose(e){return this._closingPromise??=this._flushAndClose(e)}},$s=class extends Ys{constructor(e){if(super(),!ln.includes(e))throw new TypeError(`Invalid video codec '${e}'. Must be one of: ${ln.join(", ")}.`);this._codec=e}},_g=(n,e)=>{if(n.metadata.hasOnlyKeyPackets&&e.type!=="key")throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};var pd=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.encoderConfig=null,this.encodersReclaimed=!1,this.muxer=null,this.lastMultipleOfKeyFrameInterval=null,this.emittedEncoderPackets=0,this.chunkTimestampsAreShiftedByDuration=!1,this.codedWidth=null,this.codedHeight=null,this.outputWidth=null,this.outputHeight=null,this.addMutex=new ar,this.frameRateLastSample=null,this.frameRateLastTimestamp=null,this.frameRateLastEndTimestamp=null,this.preciseTimings=[],this.customEncoder=null,this.customEncoderCallSerializer=new Cc,this.customEncoderQueueSize=0,this.defaultEncodeOptions={},this.alphaEncoder=null,this.splitter=null,this.splitterCreationFailed=!1,this.alphaFrameQueue=[],this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t,i){let r=e,s=null;try{if(this.checkForEncoderError(),s=await this.addMutex.acquire(),this.closed)return;let o=this.encodingConfig,a=o.sizeChangeBehavior??"deny",c=!1;if(this.codedWidth!==null&&this.codedHeight!==null){if((e.codedWidth!==this.codedWidth||e.codedHeight!==this.codedHeight)&&(c=!0,a==="deny"))throw new Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`)}else this.codedWidth=e.codedWidth,this.codedHeight=e.codedHeight;if(o.transform?.width!==void 0||o.transform?.height!==void 0||o.transform?.rotate!==void 0||o.transform?.flip!==void 0||o.transform?.crop!==void 0||o.transform?.alpha==="discard"||o.transform?.force===!0||c&&a!=="passThrough"){let d=o.transform?.width,f=o.transform?.height,m=o.transform?.fit??"fill";a!=="deny"&&a!=="passThrough"&&(m=a),c&&a!=="passThrough"&&(Y(this.outputWidth),Y(this.outputHeight),d=this.outputWidth,f=this.outputHeight);let y=await e.transform({width:d,height:f,roundDimensionsTo:2,crop:o.transform?.crop,rotate:o.transform?.rotate,flip:o.transform?.flip,fit:m,alpha:o.transform?.alpha});(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=y.displayWidth,this.outputHeight=y.displayHeight),t&&e.close(),e=y,t=!0}else(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=e.codedWidth,this.outputHeight=e.codedHeight);let h=o.transform?.frameRate;if(h!==void 0){let d=e.timestamp+e.duration,f=Zh(e.timestamp,h);if(this.frameRateLastSample!==null)if(f<=this.frameRateLastTimestamp){this.frameRateLastSample.close(),this.frameRateLastSample=e.clone(),this.frameRateLastEndTimestamp=d;return}else await this.padFrameRate(f,i);if(e===r){let m=e.clone();t&&e.close(),e=m,t=!0}e.setTimestamp(f),e.setDuration(1/h),this.frameRateLastSample?.close(),this.frameRateLastSample=e.clone(),this.frameRateLastTimestamp=f,this.frameRateLastEndTimestamp=d}await this.processAndEncode(e,i)}finally{s?.(),t&&e.close()}}async processAndEncode(e,t){let i=this.encodingConfig,r;if(i.transform?.process){let s=i.transform.process(e);if(Bn(s)&&(s=await s),s===null)return;Array.isArray(s)||(s=[s]);let o=[];try{for(let a of s)a instanceof fr?o.push(a):typeof VideoFrame<"u"&&a instanceof VideoFrame?o.push(new fr(a)):o.push(new fr(a,{timestamp:e.timestamp,duration:e.duration}))}catch(a){for(let c of o)c!==e&&c.close();for(let c of s)(c instanceof fr&&c!==e||typeof VideoFrame<"u"&&c instanceof VideoFrame)&&c.close();throw a}r=o}else r=[e];try{for(let s of r){if(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(s),this.encoderInitialized||await this.ensureEncoderPromise),Y(this.encoderInitialized),this.closed)break;this.encodersReclaimed&&this.recreateWebCodecsEncoders();let o=this.encodingConfig.keyFrameInterval??2,a=Math.floor(s.timestamp/o),c={...this.defaultEncodeOptions,...s.encodeOptions,...t},l={...c,keyFrame:c.keyFrame!==void 0?c.keyFrame:o===0||a!==this.lastMultipleOfKeyFrameInterval};if(this.lastMultipleOfKeyFrameInterval=a,this.encodingConfig.onEncodedSample?.(s),this.customEncoder){this.customEncoderQueueSize++;let u=s.clone(),h=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(u,l)).catch(d=>this.setError(d)).finally(()=>{this.customEncoderQueueSize--,u.close()});this.customEncoderQueueSize>=4&&await h}else{Y(this.encoder);let u=s.toVideoFrame(),h=Xh(this.preciseTimings,u.timestamp,f=>f.microsecondTimestamp),d=h!==-1?this.preciseTimings[h]:null;if(d&&d.microsecondTimestamp===u.timestamp?(d.timestamp!==s.timestamp&&(d.timestampIsValid=!1),d.duration!==s.duration&&(d.durationIsValid=!1)):(this.preciseTimings.splice(h+1,0,{microsecondTimestamp:u.timestamp,timestamp:s.timestamp,duration:s.duration,timestampIsValid:!0,durationIsValid:!0}),this.preciseTimings.length>128&&this.preciseTimings.shift()),this.alphaEncoder)if(!!u.format&&!u.format.includes("A")||this.splitterCreationFailed){this.alphaFrameQueue.push(null);try{this.encoder.encode(u,l)}finally{u.close()}}else{this.splitter||(this.splitter=new md);let{colorFrame:m,alphaFrame:y}=await this.splitter.split(u);this.alphaFrameQueue.push(y);try{this.encoder.encode(m,l)}finally{m.close()}}else try{this.encoder.encode(u,l)}finally{u.close()}this.encoder.encodeQueueSize>=4&&await new Promise(f=>this.encoder.addEventListener("dequeue",f,{once:!0}))}await this.lastMuxerPromise}}finally{for(let s of r)s!==e&&s.close()}}async padFrameRate(e,t){let i=this.encodingConfig.transform.frameRate;Y(this.frameRateLastSample);let r=Math.round((e-this.frameRateLastTimestamp)*i);for(let s=1;s<r;s++){let o={stack:[],error:void 0,hasError:!1};try{let a=xA(o,this.frameRateLastSample.clone(),!1);a.setTimestamp(this.frameRateLastTimestamp+s/i),a.setDuration(1/i),await this.processAndEncode(a,t)}catch(a){o.error=a,o.hasError=!0}finally{wA(o)}}}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let t=ud(this.encodingConfig.quality,this.encodingConfig.bitrate);Y(t!==void 0);let i=ad({...this.encodingConfig,quality:t,width:e.codedWidth,height:e.codedHeight,squarePixelWidth:e.squarePixelWidth,squarePixelHeight:e.squarePixelHeight,framerate:this.source._connectedTrack?.metadata.frameRate}),r=null,s;for(let a of i){let c=a.config;if(this.encodingConfig.onEncoderConfig?.(c),s=Hc.find(u=>u.supports(this.encodingConfig.codec,c)),s){r=a;break}if(typeof VideoEncoder>"u")continue;if(c.alpha="discard",this.encodingConfig.alpha==="keep"&&(c.latencyMode="quality"),(c.width%2===1||c.height%2===1)&&(this.encodingConfig.codec==="avc"||this.encodingConfig.codec==="hevc"))throw new Error(`The dimensions ${c.width}x${c.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);try{if((await VideoEncoder.isConfigSupported(c)).supported){r=a;break}}catch{}}if(!r){if(typeof VideoEncoder>"u")throw new Error(om("VideoEncoder"));let a=i[0].config,c=i.map(({config:l,quantizer:u})=>u!==null?`quantizer ${u}`:`${l.bitrate} bps`);throw new Error(`This specific encoder configuration (${a.codec}, ${c.join(" / ")}, ${a.width}x${a.height}, hardware acceleration: ${a.hardwareAcceleration??"no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`)}let o=r.config;r.quantizer!==null?this.defaultEncodeOptions=cd(this.encodingConfig.codec,r.quantizer):this.source._nominalBitrate=o.bitrate??null,s?(this.customEncoder=new s,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=o,this.customEncoder.onPacket=(a,c)=>{if(!(a instanceof hr))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(c!==void 0&&(!c||typeof c!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");_g(this.source._connectedTrack,a),this.encodingConfig.onEncodedPacket?.(a,c),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,a,c).catch(l=>{this.setError(l)})},this.customEncoder.onError=a=>{this.setError(a)},await this.customEncoder.init()):(this.encoderConfig=o,this.encodingConfig.codec==="avc"&&Hr()&&(this.chunkTimestampsAreShiftedByDuration=await vA()),this.createWebCodecsEncoders()),Y(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}createWebCodecsEncoders(){let e=this.encoderConfig;Y(e);let t=[],i=[],r=0,s=0,o=(c,l)=>{if(am(c)){this.encodersReclaimed=!0;return}c.stack=l,this.setError(c)},a=new Error("Encoding error").stack;if(this.encoder=new VideoEncoder({output:(c,l)=>{try{if(!this.alphaEncoder){this.addPacket(c,null,l);return}let u=this.alphaFrameQueue.shift();Y(u!==void 0),u?(this.alphaEncoder.encode(u,{...this.defaultEncodeOptions,keyFrame:c.type==="key"}),s++,u.close(),t.push({chunk:c,meta:l})):s===0?this.addPacket(c,null,l):(i.push(r+s),t.push({chunk:c,meta:l}))}catch(u){this.setError(u)}},error:c=>o(c,a)}),this.encoder.configure(e),this.encodingConfig.alpha==="keep"){let c=new Error("Encoding error").stack;this.alphaEncoder=new VideoEncoder({output:(l,u)=>{try{s--;let h=t.shift();for(Y(h!==void 0),this.addPacket(h.chunk,l,h.meta),r++;i.length>0&&i[0]===r;){i.shift();let d=t.shift();Y(d!==void 0),this.addPacket(d.chunk,null,d.meta)}}catch(h){this.setError(h)}},error:l=>o(l,c)}),this.alphaEncoder.configure(e)}}addPacket(e,t,i){let r={};if(t){let h=new Uint8Array(t.byteLength);t.copyTo(h),r.alpha=h}let s=hr.fromEncodedChunk(e,r),o=this.encoderConfig;if(Y(o),i?.decoderConfig&&(i.decoderConfig.codec=Ag({width:o.width,height:o.height,codec:this.encodingConfig.codec,codecDescription:i.decoderConfig.description?Et(i.decoderConfig.description):null,colorSpace:i.decoderConfig.colorSpace??null,avcType:o.codec.includes("avc1.")?1:o.codec.includes("avc3.")?3:null,avcCodecInfo:this.encodingConfig.codec==="avc"&&!i.decoderConfig.description?qc(s.data):null,hevcType:o.codec.includes("hev1.")?"hev1":o.codec.includes("hvc1.")?"hvc1":null,hevcCodecInfo:this.encodingConfig.codec==="hevc"&&!i.decoderConfig.description?Yc(s.data):null,vp9CodecInfo:this.encodingConfig.codec==="vp9"?ag(s.data):null,av1CodecInfo:this.encodingConfig.codec==="av1"?lg(s.data):null,proresFormat:null}),this.encodingConfig.codec==="avc"&&i.decoderConfig.description&&Hr())){let h=hd(Et(i.decoderConfig.description)),d=h?.sequenceParameterSets[0];if(d&&d[0]===d[1]){Y(h),d=d.subarray(1);let f=h.pictureParameterSets[0];f&&(f=f.subarray(1));let m=Xc({...h,sequenceParameterSets:[d],pictureParameterSets:f?[f]:[]});i.decoderConfig.description=m}}let a=e.timestamp;this.chunkTimestampsAreShiftedByDuration&&(a-=e.duration??0,s=s.clone({timestamp:a/1e6}));let c=Xh(this.preciseTimings,a,h=>h.microsecondTimestamp),l=c!==-1?this.preciseTimings[c]:null,u=null;this.emittedEncoderPackets===0&&s.type==="delta"&&i?.decoderConfig&&(u=dg(this.encodingConfig.codec,i.decoderConfig,s.data)),(l&&l.microsecondTimestamp===a||u!==null)&&(s=s.clone({timestamp:l?.timestampIsValid?l.timestamp:void 0,duration:l?.durationIsValid?l.duration:void 0,type:u??void 0})),_g(this.source._connectedTrack,s),this.encodingConfig.onEncodedPacket?.(s,i),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,s,i).catch(h=>{this.setError(h)}),this.emittedEncoderPackets++}recreateWebCodecsEncoders(){Y(this.encoder),this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(e=>e?.close()),this.alphaFrameQueue.length=0,this.encodersReclaimed=!1,this.lastMultipleOfKeyFrameInterval=null,this.createWebCodecsEncoders()}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{if(this.frameRateLastSample){let i=this.encodingConfig.transform.frameRate,r=Zh(this.frameRateLastEndTimestamp,i);await this.padFrameRate(r)}}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&!this.encodersReclaimed&&(await this.encoder.flush(),await this.alphaEncoder?.flush(),await pm(25)))}finally{this.closed=!0,this.frameRateLastSample?.close(),this.frameRateLastSample=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&(this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(t=>t?.close()),this.alphaFrameQueue.length=0,this.splitter?.close())}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},bg=null,vA=()=>bg??=(async()=>{let n=null,e=new VideoEncoder({output:t=>{n??=t.timestamp},error:()=>{}});try{e.configure({codec:"avc1.64001f",width:1280,height:720});let t=new VideoFrame(new Uint8Array(1280*720*1.5),{format:"I420",codedWidth:1280,codedHeight:720,timestamp:0,duration:500});e.encode(t,{keyFrame:!0}),t.close(),await e.flush()}catch{return bg=null,!1}finally{e.state!=="closed"&&e.close()}return n===500})(),md=class{constructor(){this.worker=null,this.pendingRequests=new Map,this.nextRequestId=0}split(e){this.worker||(this.worker=fm("color-alpha-splitter",_A),this.worker.addEventListener("message",r=>{let s=r.data,o=this.pendingRequests.get(s.id);o&&(this.pendingRequests.delete(s.id),"error"in s?o.reject(new Error(s.error)):o.resolve({colorFrame:s.colorFrame,alphaFrame:s.alphaFrame}))}),this.worker.addEventListener("error",r=>{let s=new Error(r.message||"Color/alpha splitter worker error.");for(let o of this.pendingRequests.values())o.reject(s);this.pendingRequests.clear()}));let t=this.nextRequestId++,i=lr();return this.pendingRequests.set(t,i),this.worker.postMessage({id:t,sourceFrame:e},{transfer:[e]}),i.promise}close(){this.worker?.terminate(),this.worker=null;let e=new Error("Color/alpha splitter closed.");for(let t of this.pendingRequests.values())t.reject(e);this.pendingRequests.clear()}},_A=()=>{let n=null,e=Promise.resolve();self.addEventListener("message",s=>{let{id:o,sourceFrame:a}=s.data;e=e.then(async()=>{try{let{colorFrame:c,alphaFrame:l}=await t(a);self.postMessage({id:o,colorFrame:c,alphaFrame:l},{transfer:[c,l]})}catch(c){self.postMessage({id:o,error:c.message})}finally{a.close()}})});let t=async s=>{let o=s.format;if(!o)throw new Error("CPU color/alpha splitting requires a known VideoFrame format.");let a=s.allocationSize();if((!n||n.byteLength!==a)&&(n=new Uint8Array(a)),await s.copyTo(n),o==="RGBA"||o==="BGRA")return i(n,o,s);if(o==="I420A"||o==="I420AP10"||o==="I420AP12"||o==="I422A"||o==="I422AP10"||o==="I422AP12"||o==="I444A"||o==="I444AP10"||o==="I444AP12")return r(n,o,s);throw new Error(`CPU color/alpha splitting does not support format '${o}'.`)},i=(s,o,a)=>{let c=a.visibleRect?.width??a.codedWidth,l=a.visibleRect?.height??a.codedHeight,u=c*l,h=Math.ceil(c/2),d=Math.ceil(l/2),f=u+h*d*2,m=new Uint8Array(f);for(let x=0,w=3;x<u;x++,w+=4)m[x]=s[w];m.fill(128,u);let y=new VideoFrame(s,{format:o==="RGBA"?"RGBX":"BGRX",codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0}),g={format:"I420",codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[m.buffer]},p=new VideoFrame(m,g);return{colorFrame:y,alphaFrame:p}},r=(s,o,a)=>{let c=a.visibleRect?.width??a.codedWidth,l=a.visibleRect?.height??a.codedHeight,u=o.includes("P10"),h=o.includes("P12"),d=u||h?2:1,f,m;o.startsWith("I420")?(f=Math.ceil(c/2),m=Math.ceil(l/2)):o.startsWith("I422")?(f=Math.ceil(c/2),m=l):(f=c,m=l);let y=c*l,g=f*m,p=y*d,x=g*d,w=y*d,v=p+x*2,E=o.replace("A",""),b=Math.ceil(c/2),S=Math.ceil(l/2),M=b*S,A=M*d,_=w+2*A,C=new Uint8Array(_),P=v;C.set(s.subarray(P,P+w),0);let F=w,k=u?512:h?2048:128;d===1?C.fill(k,F):new Uint16Array(C.buffer,F,2*M).fill(k);let B=u?"I420P10":h?"I420P12":"I420",U=new VideoFrame(s.subarray(0,v),{format:E,codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:a.colorSpace}),z={format:B,codedWidth:c,codedHeight:l,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[C.buffer]},L=new VideoFrame(C,z);return{colorFrame:U,alphaFrame:L}}};var jo=class extends $s{constructor(e,t){if(!(typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement)&&!(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas))throw new TypeError("canvas must be an HTMLCanvasElement or OffscreenCanvas.");zm(t),super(t.codec),this._encoder=new pd(this,t),this._canvas=e}add(e,t=0,i){if(!Number.isFinite(e))throw new TypeError("timestamp must be a finite number.");if(!Number.isFinite(t)||t<0)throw new TypeError("duration must be a non-negative number.");this._ensureValidAdd();let r=new fr(this._canvas,{timestamp:e,duration:t});return this._encoder.add(r,!0,i)}_flushAndClose(e){return this._encoder.flushAndClose(e)}};var Ko=class extends Ys{constructor(e){if(super(),!pr.includes(e))throw new TypeError(`Invalid audio codec '${e}'. Must be one of: ${pr.join(", ")}.`);this._codec=e}};var Jo=class extends Ys{constructor(e){if(super(),!di.includes(e))throw new TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${di.join(", ")}.`);this._codec=e}};var ln=["avc","hevc","vp9","av1","vp8","prores"],nn=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],ea=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts","truehd"],pr=[...ea,...nn],di=["webvtt"];var Zo=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Sg=[{maxPictureSize:36864,maxBitrate:128e3,tier:"L",level:30},{maxPictureSize:122880,maxBitrate:15e5,tier:"L",level:60},{maxPictureSize:245760,maxBitrate:3e6,tier:"L",level:63},{maxPictureSize:552960,maxBitrate:6e6,tier:"L",level:90},{maxPictureSize:983040,maxBitrate:1e7,tier:"L",level:93},{maxPictureSize:2228224,maxBitrate:12e6,tier:"L",level:120},{maxPictureSize:2228224,maxBitrate:3e7,tier:"H",level:120},{maxPictureSize:2228224,maxBitrate:2e7,tier:"L",level:123},{maxPictureSize:2228224,maxBitrate:5e7,tier:"H",level:123},{maxPictureSize:8912896,maxBitrate:25e6,tier:"L",level:150},{maxPictureSize:8912896,maxBitrate:1e8,tier:"H",level:150},{maxPictureSize:8912896,maxBitrate:4e7,tier:"L",level:153},{maxPictureSize:8912896,maxBitrate:16e7,tier:"H",level:153},{maxPictureSize:8912896,maxBitrate:6e7,tier:"L",level:156},{maxPictureSize:8912896,maxBitrate:24e7,tier:"H",level:156},{maxPictureSize:35651584,maxBitrate:6e7,tier:"L",level:180},{maxPictureSize:35651584,maxBitrate:24e7,tier:"H",level:180},{maxPictureSize:35651584,maxBitrate:12e7,tier:"L",level:183},{maxPictureSize:35651584,maxBitrate:48e7,tier:"H",level:183},{maxPictureSize:35651584,maxBitrate:24e7,tier:"L",level:186},{maxPictureSize:35651584,maxBitrate:8e8,tier:"H",level:186}],qr=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],jc=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:"M",level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:"M",level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:"M",level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:"M",level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:"M",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:"H",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:"M",level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:"H",level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:"M",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:"H",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:"M",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:"H",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:"M",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:"H",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:"M",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:"H",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:19}],Mg=".01.01.01.01.00",Eg=".0.110.01.01.01.0",Qo=["ap4x","ap4h","apch","apcn","apcs","apco"],gd=["dtsc","dtsh","dtsl","dtse"],bA=[{fourCc:"apco",bitrate:45e6,alpha:!1},{fourCc:"apcs",bitrate:102e6,alpha:!1},{fourCc:"apcn",bitrate:147e6,alpha:!1},{fourCc:"apch",bitrate:22e7,alpha:!1},{fourCc:"ap4h",bitrate:33e7,alpha:!0},{fourCc:"ap4x",bitrate:5e8,alpha:!0}],Hm=(n,e,t,i,r)=>{if(n==="avc"){let s=zo(),o=s?66:100,a=Math.ceil(e/16)*Math.ceil(t/16),c=Zo.find(f=>a<=f.maxMacroblocks&&i<=f.maxBitrate)??Lt(Zo),l=c?c.level:0,u=o.toString(16).padStart(2,"0"),h=s?"40":"00",d=l.toString(16).padStart(2,"0");return`avc1.${u}${h}${d}`}else if(n==="hevc"){let s="",a="6",c=e*t,l=Sg.find(h=>c<=h.maxPictureSize&&i<=h.maxBitrate)??Lt(Sg);return`hvc1.${s}1.${a}.${l.tier}${l.level}.B0`}else{if(n==="vp8")return"vp8";if(n==="vp9"){let s="00",o=e*t,a=qr.find(l=>o<=l.maxPictureSize&&i<=l.maxBitrate)??Lt(qr);return`vp09.${s}.${a.level.toString().padStart(2,"0")}.08`}else if(n==="av1"){let o=e*t,a=jc.find(u=>o<=u.maxPictureSize&&e<=u.maxHSize&&t<=u.maxVSize&&i<=u.maxBitrate)??Lt(jc);return`av01.0.${a.level.toString().padStart(2,"0")}${a.tier}.08`}else if(n==="prores"){let o=Math.pow(e*t/2073600,.95),a=bA.filter(u=>u.alpha===r),c=a[0].fourCc,l=1/0;for(let{fourCc:u,bitrate:h}of a){let d=Math.abs(h*o-i);d<l&&(l=d,c=u)}return c}else Xt(n)}throw new TypeError(`Unhandled codec '${String(n)}'.`)},Tg=n=>{let e=n.split("."),t=Number(e[1]),i=Number(e[2]),r=Number(e[3]),s=e[4]?Number(e[4]):1;return[1,1,t,2,1,i,3,1,r,4,1,s]},Kc=n=>{let e=n.split("."),r=(1<<7)+1,s=Number(e[1]),o=e[2],a=Number(o.slice(0,-1)),c=(s<<5)+a,l=o.slice(-1)==="H"?1:0,u=Number(e[3]),h=u===8?0:1,d=u===12?1:0,f=e[4]?Number(e[4]):0,m=e[5]?Number(e[5][0]):1,y=e[5]?Number(e[5][1]):1,g=e[5]?Number(e[5][2]):0,p=(l<<7)+(h<<6)+(d<<5)+(f<<4)+(m<<3)+(y<<2)+g;return[r,c,p,0]},Ag=n=>{let{codec:e,codecDescription:t,colorSpace:i,avcCodecInfo:r,hevcCodecInfo:s,vp9CodecInfo:o,av1CodecInfo:a,proresFormat:c}=n;if(e==="avc"){if(Y(n.avcType!==null),r){let l=new Uint8Array([r.avcProfileIndication,r.profileCompatibility,r.avcLevelIndication]);return`avc${n.avcType}.${Gh(l)}`}if(!t||t.byteLength<4)throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");return`avc${n.avcType}.${Gh(t.subarray(1,4))}`}else if(e==="hevc"){Y(n.hevcType!==null);let l,u,h,d,f,m;if(s)l=s.generalProfileSpace,u=s.generalProfileIdc,h=qh(s.generalProfileCompatibilityFlags),d=s.generalTierFlag,f=s.generalLevelIdc,m=[...s.generalConstraintIndicatorFlags];else{if(!t||t.byteLength<23)throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");let g=_n(t),p=g.getUint8(1);l=p>>6&3,u=p&31,h=qh(g.getUint32(2)),d=p>>5&1,f=g.getUint8(12),m=[];for(let x=0;x<6;x++)m.push(g.getUint8(6+x))}let y=`${n.hevcType}.`;for(y+=["","A","B","C"][l]+u,y+=".",y+=h.toString(16).toUpperCase(),y+=".",y+=d===0?"L":"H",y+=f;m.length>0&&m[m.length-1]===0;)m.pop();return m.length>0&&(y+=".",y+=m.map(g=>g.toString(16).toUpperCase()).join(".")),y}else{if(e==="vp8")return"vp8";if(e==="vp9"){let l=n.width*n.height,u=Lt(qr).level;for(let v of qr)if(l<=v.maxPictureSize){u=v.level;break}if(!o)return`vp09.00.${u.toString().padStart(2,"0")}.08`;let h=o.profile.toString().padStart(2,"0"),d=(o.level===0?u:o.level).toString().padStart(2,"0"),f=o.bitDepth.toString().padStart(2,"0"),m=o.chromaSubsampling.toString().padStart(2,"0"),y=o.colourPrimaries.toString().padStart(2,"0"),g=o.transferCharacteristics.toString().padStart(2,"0"),p=o.matrixCoefficients.toString().padStart(2,"0"),x=o.videoFullRangeFlag.toString().padStart(2,"0"),w=`vp09.${h}.${d}.${f}.${m}`;return w+=`.${y}.${g}.${p}.${x}`,w.endsWith(Mg)&&(w=w.slice(0,-Mg.length)),w}else if(e==="av1"){if(!a){let v=n.width*n.height,E=Lt(jc).level;for(let b of jc)if(v<=b.maxPictureSize&&n.width<=b.maxHSize&&n.height<=b.maxVSize){E=b.level;break}return`av01.0.${E.toString().padStart(2,"0")}M.08`}let l=a.profile,u=a.level.toString().padStart(2,"0"),h=a.tier?"H":"M",d=a.bitDepth.toString().padStart(2,"0"),f=a.monochrome?"1":"0",m=100*a.chromaSubsamplingX+10*a.chromaSubsamplingY+1*(a.chromaSubsamplingX&&a.chromaSubsamplingY?a.chromaSamplePosition:0),y,g,p,x;ug(a)?(y=a.colourPrimaries,g=a.transferCharacteristics,p=a.matrixCoefficients,x=a.videoFullRangeFlag):(y=i?.primaries?Zn[i.primaries]:1,g=i?.transfer?jn[i.transfer]:1,p=i?.matrix?Kn[i.matrix]:1,x=i?.fullRange?1:0);let w=`av01.${l}.${u}${h}.${d}`;return w+=`.${f}.${m.toString().padStart(3,"0")}`,w+=`.${y.toString().padStart(2,"0")}`,w+=`.${g.toString().padStart(2,"0")}`,w+=`.${p.toString().padStart(2,"0")}`,w+=`.${x}`,w.endsWith(Eg)&&(w=w.slice(0,-Eg.length)),w}else{if(e==="prores")return c??"apch";e!==null&&Xt(e)}}throw new TypeError(`Unhandled codec '${e}'.`)};var Cg=(n,e)=>{switch(n){case"aac":{if(!e.description)return 1024/e.sampleRate;let t=Dc(Et(e.description));if(t.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return t.frameLength/t.coreSampleRate}case"opus":return yd;case"mp3":{let{sampleRate:t,numberOfChannels:i}=e,r=t>=32e3,s=r?1152:576,o=r?32e3:8e3,a=r?511:255,c=r?i===1?17:32:i===1?9:17,u=Math.floor(s/8*o/t)-4-c;return(1+Math.ceil(a/u))*s/t}case"vorbis":{Y(e.description);let t=Et(e.description),i=1,r=2;for(;r>0;)t[i++]<255&&r--;return(1<<(t[i+28]>>4))/2/e.sampleRate}case"ac3":case"eac3":return 256/e.sampleRate;case"dts":return 512/e.sampleRate;case"flac":case"truehd":case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return 0;default:Xt(n),Y(!1)}};var $c=48e3,yd=.4,Rg=/^pcm-([usf])(\d+)(be)?$/,bn=n=>{if(Y(nn.includes(n)),n==="ulaw")return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if(n==="alaw")return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};let e=Rg.exec(n);Y(e);let t;e[1]==="u"?t="unsigned":e[1]==="s"?t="signed":t="float";let i=Number(e[2])/8,r=e[3]!=="be",s=n==="pcm-u8"?2**7:0;return{dataType:t,sampleSize:i,littleEndian:r,silentValue:s}},Wc=n=>n.startsWith("avc1")||n.startsWith("avc3")?"avc":n.startsWith("hev1")||n.startsWith("hvc1")?"hevc":n==="vp8"?"vp8":n.startsWith("vp09")?"vp9":n.startsWith("av01")?"av1":Qo.includes(n)?"prores":n==="mp3"||n==="mp4a.69"||n==="mp4a.6B"||n==="mp4a.6b"||n==="mp4a.40.34"?"mp3":n.startsWith("mp4a.40.")||n==="mp4a.67"?"aac":n==="opus"||n==="Opus"?"opus":n==="vorbis"?"vorbis":n==="flac"||n==="fLaC"?"flac":n==="ac-3"||n==="ac3"?"ac3":n==="ec-3"||n==="eac3"?"eac3":gd.includes(n)?"dts":n==="mlpa"?"truehd":n==="ulaw"?"ulaw":n==="alaw"?"alaw":Rg.test(n)?n:n==="webvtt"?"webvtt":null,Wm=n=>n==="avc"?{avc:{format:"avc"}}:n==="hevc"?{hevc:{format:"hevc"}}:{};var AA=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Qo],SA=/^(avc1|avc3)\.[0-9a-fA-F]{6}$/,MA=/^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,EA=/^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,TA=/^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,Zs=(n,e)=>{if(!n)throw new TypeError("Video chunk metadata must be provided.");if(typeof n!="object")throw new TypeError("Video chunk metadata must be an object.");if(!n.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if(typeof n.decoderConfig!="object")throw new TypeError("Video chunk metadata decoder configuration must be an object.");if(typeof n.decoderConfig.codec!="string")throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!AA.some(t=>n.decoderConfig.codec.startsWith(t)))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(n.decoderConfig.codedWidth)||n.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(n.decoderConfig.codedHeight)||n.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(n.decoderConfig.displayAspectWidth!==void 0&&(!Number.isInteger(n.decoderConfig.displayAspectWidth)||n.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(n.decoderConfig.displayAspectHeight!==void 0&&(!Number.isInteger(n.decoderConfig.displayAspectHeight)||n.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(n.decoderConfig.displayAspectWidth!==void 0!=(n.decoderConfig.displayAspectHeight!==void 0))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(n.decoderConfig.description!==void 0&&!No(n.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(n.decoderConfig.colorSpace!==void 0){let{colorSpace:t}=n.decoderConfig;if(typeof t!="object")throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");let i=Object.keys(Zn);if(t.primaries!=null&&!i.includes(t.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${i.join(", ")}.`);let r=Object.keys(jn);if(t.transfer!=null&&!r.includes(t.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${r.join(", ")}.`);let s=Object.keys(Kn);if(t.matrix!=null&&!s.includes(t.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${s.join(", ")}.`);if(t.fullRange!=null&&typeof t.fullRange!="boolean")throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(n.decoderConfig.codec.startsWith("avc1")||n.decoderConfig.codec.startsWith("avc3")){if(!SA.test(n.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(n.decoderConfig.codec.startsWith("hev1")||n.decoderConfig.codec.startsWith("hvc1")){if(!MA.test(n.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(n.decoderConfig.codec.startsWith("vp8")){if(n.decoderConfig.codec!=="vp8")throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')}else if(n.decoderConfig.codec.startsWith("vp09")){if(!EA.test(n.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')}else if(n.decoderConfig.codec.startsWith("av01")){if(!TA.test(n.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')}else if(Qo.some(t=>n.decoderConfig.codec.startsWith(t))&&!Qo.some(t=>n.decoderConfig.codec===t))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Qo.join(", ")}.`);if(e!==null&&Wc(n.decoderConfig.codec)!==e)throw new TypeError(`Video chunk metadata decoder configuration codec string '${n.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},CA=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts","mlpa"],js=(n,e)=>{if(!n)throw new TypeError("Audio chunk metadata must be provided.");if(typeof n!="object")throw new TypeError("Audio chunk metadata must be an object.");if(!n.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if(typeof n.decoderConfig!="object")throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if(typeof n.decoderConfig.codec!="string")throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!CA.some(t=>n.decoderConfig.codec.startsWith(t)))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(n.decoderConfig.sampleRate)||n.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(n.decoderConfig.numberOfChannels)||n.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(n.decoderConfig.description!==void 0&&!No(n.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(n.decoderConfig.codec.startsWith("mp4a")&&n.decoderConfig.codec!=="mp4a.69"&&n.decoderConfig.codec!=="mp4a.6B"&&n.decoderConfig.codec!=="mp4a.6b"){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.40.42","mp4a.67"].includes(n.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("mp3")||n.decoderConfig.codec.startsWith("mp4a")){if(n.decoderConfig.codec!=="mp3"&&n.decoderConfig.codec!=="mp4a.69"&&n.decoderConfig.codec!=="mp4a.6B"&&n.decoderConfig.codec!=="mp4a.6b")throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')}else if(n.decoderConfig.codec.startsWith("opus")){if(n.decoderConfig.codec!=="opus")throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');if(n.decoderConfig.description&&n.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(n.decoderConfig.codec.startsWith("vorbis")){if(n.decoderConfig.codec!=="vorbis")throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');if(!n.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("flac")){if(n.decoderConfig.codec!=="flac")throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');if(!n.decoderConfig.description||n.decoderConfig.description.byteLength<42)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("ac-3")||n.decoderConfig.codec.startsWith("ac3")){if(n.decoderConfig.codec!=="ac-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')}else if(n.decoderConfig.codec.startsWith("ec-3")||n.decoderConfig.codec.startsWith("eac3")){if(n.decoderConfig.codec!=="ec-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')}else if(n.decoderConfig.codec.startsWith("dts")){if(!gd.includes(n.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${gd.join(", ")}.`)}else if(n.decoderConfig.codec.startsWith("mlpa")){if(n.decoderConfig.codec!=="mlpa")throw new TypeError('Audio chunk metadata decoder configuration codec string for TrueHD must be "mlpa".')}else if((n.decoderConfig.codec.startsWith("pcm")||n.decoderConfig.codec.startsWith("ulaw")||n.decoderConfig.codec.startsWith("alaw"))&&!nn.includes(n.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${nn.join(", ")}).`);if(e!==null&&Wc(n.decoderConfig.codec)!==e)throw new TypeError(`Audio chunk metadata decoder configuration codec string '${n.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},Jc=n=>{if(!n)throw new TypeError("Subtitle metadata must be provided.");if(typeof n!="object")throw new TypeError("Subtitle metadata must be an object.");if(!n.config)throw new TypeError("Subtitle metadata must include a config object.");if(typeof n.config!="object")throw new TypeError("Subtitle metadata config must be an object.");if(typeof n.config.description!="string")throw new TypeError("Subtitle metadata config description must be a string.")};var Ks=class{constructor(e){this.mutex=new ar,this.trackPacketOrderValidators=new WeakMap,this.output=e}async onTrackClose(e){}validateTimestamp(e,t,i){let r=this.trackPacketOrderValidators.get(e);r||(r=new xd,this.trackPacketOrderValidators.set(e,r));let s=i?"key":"delta";if(r.digest(t,s))return;if(r.maxTimestamp===null)throw new Error("First packet must be a key packet.");let o=s==="key"?r.maxTimestamp:r.maxTimestampBeforeLastKeyPacket;throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${t}s, but largest timestamp is ${o}s.`)}},xd=class{constructor(){this.maxTimestamp=null,this.maxTimestampBeforeLastKeyPacket=null}check(e,t){if(this.maxTimestamp===null)return t==="key";let i=t==="key"?this.maxTimestamp:this.maxTimestampBeforeLastKeyPacket;return i===null||e>=i}digest(e,t){return this.check(e,t)?(t==="key"&&(this.maxTimestampBeforeLastKeyPacket=this.maxTimestamp),this.maxTimestamp=Math.max(this.maxTimestamp??-1/0,e),!0):!1}};var Xr=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(e){this.helperView.setUint32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(e){this.helperView.setUint32(0,Math.floor(e/2**32),!1),this.helperView.setUint32(4,e,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)this.helperView.setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.writer.write(this.helper);e.length%8!==0&&this.writer.write(this.helper.subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.writer.getPos()),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.writer.write(e.contents);else{let t=this.writer.getPos();if(this.writeBoxHeader(e,0),e.contents&&this.writer.write(e.contents),e.children)for(let s of e.children)s&&this.writeBox(s);let i=this.writer.getPos(),r=e.size??i-t;this.writer.seek(t),this.writeBoxHeader(e,r),this.writer.seek(i)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.offsets.get(e);Y(t!==void 0);let i=this.writer.getPos();this.writer.seek(t),this.writeBox(e),this.writer.seek(i)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let i of e.children)i&&(t+=this.measureBox(i));return t}}},We=new Uint8Array(8),An=new DataView(We.buffer),Tt=n=>[(n%256+256)%256],Pe=n=>(An.setUint16(0,n,!1),[We[0],We[1]]),ta=n=>(An.setInt16(0,n,!1),[We[0],We[1]]),Bg=n=>(An.setUint32(0,n,!1),[We[1],We[2],We[3]]),se=n=>(An.setUint32(0,n,!1),[We[0],We[1],We[2],We[3]]),Qn=n=>(An.setInt32(0,n,!1),[We[0],We[1],We[2],We[3]]),ei=n=>(An.setUint32(0,Math.floor(n/2**32),!1),An.setUint32(4,n,!1),[We[0],We[1],We[2],We[3],We[4],We[5],We[6],We[7]]),Pg=n=>(An.setInt32(0,Math.floor(n/2**32),!1),An.setUint32(4,n,!1),[We[0],We[1],We[2],We[3],We[4],We[5],We[6],We[7]]),RA=n=>(An.setFloat64(0,n,!1),[We[0],We[1],We[2],We[3],We[4],We[5],We[6],We[7]]),Ug=n=>(An.setInt16(0,2**8*n,!1),[We[0],We[1]]),kn=n=>(An.setInt32(0,2**16*n,!1),[We[0],We[1],We[2],We[3]]),wd=n=>(An.setInt32(0,2**30*n,!1),[We[0],We[1],We[2],We[3]]),vd=(n,e)=>{let t=[],i=n;do{let r=i&127;i>>=7,t.length>0&&(r|=128),t.push(r),e!==void 0&&e--}while(i>0||e);return t.reverse()},lt=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},kg=n=>[kn(n[0]),kn(n[1]),wd(n[2]),kn(n[3]),kn(n[4]),wd(n[5]),kn(n[6]),kn(n[7]),wd(n[8])],Ie=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),rt=(n,e,t,i,r)=>Ie(n,[Tt(e),Bg(t),i??[]],r),Dg=n=>n.isQuickTime?Ie("ftyp",[lt("qt  "),se(512),lt("qt  ")]):n.fragmented?n.cmaf?Ie("ftyp",[lt("iso5"),se(512),lt("iso5"),lt("iso6"),lt("mp41"),lt("cmfc"),lt("dash")]):Ie("ftyp",[lt("iso5"),se(512),lt("iso5"),lt("iso6"),lt("mp41")]):Ie("ftyp",[lt("isom"),se(512),lt("isom"),n.holdsAvc?lt("avc1"):[],lt("mp41")]),bd=()=>Ie("styp",[lt("iso5"),se(0),lt("iso5"),lt("iso6"),lt("mp41"),lt("cmfc"),lt("dash")]),Ad=(n,e)=>{Y(e<2**31);let t=Math.max(0,n.minWrittenTimestamp),i=Math.max(0,n.maxWrittenEndTimestamp-t);Number.isFinite(i)||(i=0);let r=ut(i,un);if(r>=2**32)throw new Error("CMAF segments must be shorter than 20.712612 hours.");return rt("sidx",1,0,[se(1),se(un),ei(ut(t,un)),ei(0),Pe(0),Pe(1),se(e),se(r),se(0)])},na=n=>({type:"mdat",largeSize:n}),Lg=n=>({type:"free",size:n}),Js=n=>Ie("moov",void 0,[PA(n.creationTime,n.trackDatas),...n.trackDatas.map(e=>IA(e,n.creationTime)),n.isFragmented?yS(n.trackDatas):null,ES(n)]),PA=(n,e)=>{let t=Math.max(0,...e.map(o=>Math.max(0,ut(Yr(o),un)+ut(o.startTimestampOffset??0,un)))),i=Math.max(0,...e.map(o=>o.track.id))+1,r=!ai(n)||!ai(t),s=r?ei:se;return rt("mvhd",+r,0,[s(n),s(n),se(un),s(t),kn(1),Ug(1),Array(10).fill(0),kg(Hh),Array(24).fill(0),se(i)])},IA=(n,e)=>{let t=Zg(n),i=n.startTimestampOffset!==null&&n.startTimestampOffset!==0;return Ie("trak",void 0,[FA(n,e),i?BA(n):null,UA(n,e),t.name!==void 0?Ie("udta",void 0,[Ie("name",[...Ft.encode(t.name)])]):null])},FA=(n,e)=>{let t=Math.max(0,ut(Yr(n),un)+ut(n.startTimestampOffset??0,un)),i=!ai(e)||!ai(t),r=i?ei:se,s;if(n.type==="video"&&n.track.metadata.transformationMatrix)s=n.track.metadata.transformationMatrix;else if(n.type==="video"){let{rotation:c,flip:l}=n.track.metadata,u=Ds(Pc(c??0),Jp(l?-1:1,1));s=jp(u,n.info.width,n.info.height)}else s=Hh;let o=2;n.track.metadata.disposition?.default!==!1&&(o|=1);let a=n.type==="video"?0:n.type==="audio"?1:n.type==="subtitle"?2:Xt(n);return rt("tkhd",+i,o,[r(e),r(e),se(n.track.id),se(0),r(t),Array(8).fill(0),Pe(0),Pe(a),Ug(n.type==="audio"?1:0),Pe(0),kg(s),kn(n.type==="video"?n.info.width:0),kn(n.type==="video"?n.info.height:0)])},BA=n=>{let e=n.startTimestampOffset;if(Y(e!==null),e>0){let t=ut(e,un),i=ut(Yr(n),un),r=!ai(t)||!ai(i),s=r?ei:se,o=r?Pg:Qn;return Ie("edts",void 0,[rt("elst",r?1:0,0,[se(2),s(t),o(-1),kn(1),s(i),o(0),kn(1)])])}else{let t=ut(-e,n.timescale),i=Math.max(0,ut(Yr(n),un)+ut(e,un)),r=!Wh(t)||!ai(i),s=r?ei:se,o=r?Pg:Qn;return Ie("edts",void 0,[rt("elst",r?1:0,0,[se(1),s(i),o(t),kn(1)])])}},UA=(n,e)=>Ie("mdia",void 0,[kA(n,e),Sd(!0,DA[n.type],LA[n.type],void 0,n.muxer.isQuickTime),OA(n)]),kA=(n,e)=>{let t=ut(Yr(n),n.timescale),i=!ai(e)||!ai(t),r=i?ei:se;return rt("mdhd",+i,0,[r(e),r(e),se(n.timescale),r(t),Pe($g(n.track.metadata.languageCode??Fc)),Pe(0)])},DA={video:"vide",audio:"soun",subtitle:"text"},LA={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Sd=(n,e,t,i="\0\0\0\0",r=!1)=>rt("hdlr",0,0,[n?lt("mhlr"):se(0),lt(e),lt(i),se(0),se(0),r?[Tt(t.length),lt(t)]:lt(t,!0)]),OA=n=>Ie("minf",void 0,[HA[n.type](),WA(),XA(n)]),NA=()=>rt("vmhd",0,1,[Pe(0),Pe(0),Pe(0),Pe(0)]),zA=()=>rt("smhd",0,0,[Pe(0),Pe(0)]),VA=()=>rt("nmhd",0,0),HA={video:NA,audio:zA,subtitle:VA},WA=()=>Ie("dinf",void 0,[GA()]),GA=()=>rt("dref",0,0,[se(1)],[qA()]),qA=()=>rt("url ",0,1),XA=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Ie("stbl",void 0,[YA(n),uS(n),e?mS(n):null,e?gS(n):null,dS(n),fS(n),pS(n),hS(n),...zg(n.samples,!1)])},YA=n=>{let e;if(n.type==="video")e=$A(IS(n.track.source._codec,n.info.decoderConfig.codec),n);else if(n.type==="audio"){let t=Yg(n.track.source._codec,n.info.decoderConfig.codec,n.muxer.isQuickTime);Y(t),e=eS(t,n)}else n.type==="subtitle"&&(e=cS(US[n.track.source._codec],n));return Y(e),rt("stsd",0,0,[se(1)],[e])},$A=(n,e)=>Ie(n,[Array(6).fill(0),Pe(1),Pe(0),Pe(0),Array(12).fill(0),Pe(e.info.width),Pe(e.info.height),se(4718592),se(4718592),se(0),Pe(1),Tt(Wr.length),lt(Wr),Array(31-Wr.length).fill(0),Pe(e.info.hasAlphaChannel?32:24),ta(65535)],[FS[e.track.source._codec]?.(e)??null,ZA(e),Ic(e.info.decoderConfig.colorSpace)?null:jA(e),Md(e)]),Md=n=>n.avgBitrate===0&&n.maxBitrate===0?null:Ie("btrt",[se(0),se(n.maxBitrate),se(n.avgBitrate)]),ZA=n=>n.info.pixelAspectRatio.num===n.info.pixelAspectRatio.den?null:Ie("pasp",[se(n.info.pixelAspectRatio.num),se(n.info.pixelAspectRatio.den)]),jA=n=>{let e=n.info.decoderConfig.colorSpace;return Ie("colr",[lt(n.muxer.isQuickTime?"nclc":"nclx"),Pe(e?.primaries!=null?Zn[e.primaries]:2),Pe(e?.transfer!=null?jn[e.transfer]:2),Pe(e?.matrix!=null?Kn[e.matrix]:2),n.muxer.isQuickTime?[]:Tt((e?.fullRange?1:0)<<7)])},KA=n=>n.info.decoderConfig&&Ie("avcC",[...Et(n.info.decoderConfig.description)]),JA=n=>n.info.decoderConfig&&Ie("hvcC",[...Et(n.info.decoderConfig.description)]),Ig=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig,t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),s=t[3]?Number(t[3]):8,o=t[4]?Number(t[4]):1,a=t[8]?Number(t[8]):Number(e.colorSpace?.fullRange??0),c=(s<<4)+(o<<1)+a,l=t[5]?Number(t[5]):e.colorSpace?.primaries?Zn[e.colorSpace.primaries]:1,u=t[6]?Number(t[6]):e.colorSpace?.transfer?jn[e.colorSpace.transfer]:1,h=t[7]?Number(t[7]):e.colorSpace?.matrix?Kn[e.colorSpace.matrix]:1;return rt("vpcC",1,0,[Tt(i),Tt(r),Tt(c),Tt(l),Tt(u),Tt(h),Pe(0)])},QA=n=>Ie("av1C",Kc(n.info.decoderConfig.codec)),eS=(n,e)=>{let t=0,i,r=16,s=e.info.sampleRate,o=BS(e.track.source._codec,e.muxer.isQuickTime)?.(e)??null,a=nn.includes(e.track.source._codec);if(a){let c=e.track.source._codec,{sampleSize:l}=bn(c);r=8*l}else if(e.track.source._codec==="flac"){let c=e.info.decoderConfig?.description;Y(c);let l=new gt(Et(c));for(l.skipBits(167),r=l.readBits(5)+1;s>=2**16;)s=Math.floor(s/2)}if(e.muxer.isQuickTime&&e.track.source._codec!=="truehd"&&(t=e.info.sampleRate<2**16&&e.info.numberOfChannels<=2?1:2),t===0)i=[Array(6).fill(0),Pe(1),Pe(t),Pe(0),se(0),Pe(e.info.numberOfChannels),Pe(r),Pe(0),Pe(0),e.track.source._codec==="truehd"?se(e.info.sampleRate):[Pe(s<2**16?s:0),Pe(0)]];else if(t===1){let c=a?0:-2;i=[Array(6).fill(0),Pe(1),Pe(t),Pe(0),se(0),Pe(e.info.numberOfChannels),Pe(Math.min(r,16)),ta(c),Pe(0),Pe(e.info.sampleRate<2**16?e.info.sampleRate:0),Pe(0),a?[se(1),se(r/8),se(e.info.numberOfChannels*r/8)]:[se(0),se(0),se(0)],se(2)]}else if(t===2){let c=0;if(a){let{dataType:l,littleEndian:u}=bn(e.track.source._codec);l!=="ulaw"&&l!=="alaw"&&(n="lpcm",o=null,c=(l==="float"?1:0)|(u?0:2)|(l==="signed"?4:0)|8)}i=[Array(6).fill(0),Pe(1),Pe(t),Pe(0),se(0),Pe(3),Pe(16),ta(-2),Pe(0),se(65536),se(72),RA(e.info.sampleRate),se(e.info.numberOfChannels),se(2130706432),a?[se(r),se(c),se(e.info.numberOfChannels*r/8),se(1)]:[se(0),se(0),se(0),se(0)]]}else Xt(t),Y(!1);return Ie(n,i,[(n==="ipcm"||n==="fpcm")&&e.info.sampleRate>=2**16?tS(e):null,o,Md(e)])},tS=n=>rt("srat",0,0,[se(n.info.sampleRate)]),_d=n=>{let e;switch(n.track.source._codec){case"aac":e=64;break;case"mp3":e=107;break;case"vorbis":e=221;break;default:throw new Error(`Unhandled audio codec: ${n.track.source._codec}`)}let t=[...Tt(e),...Tt(21),...Bg(0),...se(n.maxBitrate),...se(n.avgBitrate)];if(n.info.decoderConfig.description){let i=Et(n.info.decoderConfig.description);t=[...t,...Tt(5),...vd(i.byteLength),...i]}return t=[...Pe(1),...Tt(0),...Tt(4),...vd(t.length),...t,...Tt(6),...Tt(1),...Tt(2)],t=[...Tt(3),...vd(t.length),...t],rt("esds",0,0,t)},fi=n=>Ie("wave",void 0,[nS(n),n.track.source._codec==="ac3"?Og(n):n.track.source._codec==="eac3"?Ng(n):iS(n),Ie("\0\0\0\0")]),nS=n=>Ie("frma",[lt(Yg(n.track.source._codec,n.info.decoderConfig.codec,n.muxer.isQuickTime))]),iS=n=>{let{littleEndian:e}=bn(n.track.source._codec);return Ie("enda",[Pe(+e)])},rS=n=>{let e=n.info.numberOfChannels,t=312,i=n.info.sampleRate,r=0,s=0,o=new Uint8Array(0),a=n.info.decoderConfig?.description;if(a){Y(a.byteLength>=18);let c=Et(a),l=fd(c);e=l.outputChannelCount,t=l.preSkip,i=l.inputSampleRate,r=l.outputGain,s=l.channelMappingFamily,l.channelMappingTable&&(o=l.channelMappingTable)}return Ie("dOps",[Tt(0),Tt(e),Pe(t),se(i),ta(r),Tt(s),...o])},sS=n=>{let e=n.info.decoderConfig?.description;Y(e);let t=Et(e);return rt("dfLa",0,0,[...t.subarray(4)])},pi=n=>{let{littleEndian:e,sampleSize:t}=bn(n.track.source._codec),i=+e;return rt("pcmC",0,0,[Tt(i),Tt(8*t)])},Og=n=>{Y(n.info.primingPacket);let e=pg(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");let t=new Uint8Array(3),i=new gt(t);return i.writeBits(2,e.fscod),i.writeBits(5,e.bsid),i.writeBits(3,e.bsmod),i.writeBits(3,e.acmod),i.writeBits(1,e.lfeon),i.writeBits(5,e.bitRateCode),i.writeBits(5,0),Ie("dac3",[...t])},Ng=n=>{Y(n.info.primingPacket);let e=gg(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let t=16;for(let o of e.substreams)t+=23,o.numDepSub>0?t+=9:t+=1;let i=Math.ceil(t/8),r=new Uint8Array(i),s=new gt(r);s.writeBits(13,e.dataRate),s.writeBits(3,e.substreams.length-1);for(let o of e.substreams)s.writeBits(2,o.fscod),s.writeBits(5,o.bsid),s.writeBits(1,0),s.writeBits(1,0),s.writeBits(3,o.bsmod),s.writeBits(3,o.acmod),s.writeBits(1,o.lfeon),s.writeBits(3,0),s.writeBits(4,o.numDepSub),o.numDepSub>0?s.writeBits(9,o.chanLoc):s.writeBits(1,0);return Ie("dec3",[...r])},oS=n=>{Y(n.info.primingPacket);let e=xg(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Ie("ddts",[...wg(e)])},aS=n=>{Y(n.info.primingPacket);let e=n.info.primingPacket.data;if(fg("truehd",e)!=="key")throw new Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");let t=_n(e),i=t.getUint32(8),r=t.getUint16(18)&32767;return Ie("dmlp",[se(i),Pe(r<<1),se(0)])},cS=(n,e)=>Ie(n,[Array(6).fill(0),Pe(1)],[kS[e.track.source._codec](e),Md(e)]),lS=n=>Ie("vttC",[...Ft.encode(n.info.config.description)]);var uS=n=>rt("stts",0,0,[se(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[se(e.sampleCount),se(e.sampleDelta)])]),hS=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return rt("stss",0,0,[se(e.length),e.map(([t])=>se(t+1))])},dS=n=>rt("stsc",0,0,[se(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[se(e.firstChunk),se(e.samplesPerChunk),se(1)])]),fS=n=>{if(n.type==="audio"&&n.info.requiresPcmTransformation){let{sampleSize:e}=bn(n.track.source._codec);return rt("stsz",0,0,[se(e*n.info.numberOfChannels),se(n.samples.reduce((t,i)=>t+ut(i.duration,n.timescale),0))])}return rt("stsz",0,0,[se(0),se(n.samples.length),n.samples.map(e=>se(e.size))])},pS=n=>n.finalizedChunks.length>0&&Lt(n.finalizedChunks).offset>=2**32?rt("co64",0,0,[se(n.finalizedChunks.length),n.finalizedChunks.map(e=>ei(e.offset))]):rt("stco",0,0,[se(n.finalizedChunks.length),n.finalizedChunks.map(e=>se(e.offset))]),mS=n=>rt("ctts",1,0,[se(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[se(e.sampleCount),Qn(e.sampleCompositionTimeOffset)])]),gS=n=>{if(Y(n.compositionTimeOffsetTable.length>0),n.samples.length===0)return null;let e=1/0,t=-1/0,i=1/0,r=-1/0;for(let o=0;o<n.compositionTimeOffsetTable.length;o++){let a=n.compositionTimeOffsetTable[o];e=Math.min(e,a.sampleCompositionTimeOffset),t=Math.max(t,a.sampleCompositionTimeOffset)}for(let o=0;o<n.samples.length;o++){let a=n.samples[o];i=Math.min(i,ut(a.timestamp,n.timescale)),r=Math.max(r,ut(a.timestamp+a.duration,n.timescale))}let s=Math.max(-e,0);return r>=2**31?null:rt("cslg",0,0,[Qn(s),Qn(e),Qn(t),Qn(i),Qn(r)])},zg=(n,e)=>{let t=[];for(let s of n)if(t.length===0)t.push({sampleCount:1,prerollSamples:s.prerollSamples});else{let o=t[t.length-1];o.prerollSamples===s.prerollSamples?o.sampleCount++:t.push({sampleCount:1,prerollSamples:s.prerollSamples})}let i=t.filter(s=>s.prerollSamples!==0);if(i.length===0)return[];let r=e?65537:1;return[rt("sgpd",1,0,[lt("roll"),se(2),se(i.length),...i.map(s=>ta(s.prerollSamples))]),rt("sbgp",0,0,[lt("roll"),se(t.length),...t.map(s=>[se(s.sampleCount),se(s.prerollSamples!==0?r++:0)])])]},yS=n=>Ie("mvex",void 0,n.map(xS)),xS=n=>rt("trex",0,0,[se(n.track.id),se(1),se(0),se(0),se(0)]),Ed=(n,e)=>Ie("moof",void 0,[wS(n),...e.map(vS)]),wS=n=>rt("mfhd",0,0,[se(n)]),Vg=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},vS=n=>Ie("traf",void 0,[_S(n),bS(n),AS(n),...zg(n.currentChunk.samples,!0)]),_S=n=>{Y(n.currentChunk);let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Vg(t)};return rt("tfhd",0,e,[se(n.track.id),se(i.duration),se(i.size),se(i.flags)])},bS=n=>(Y(n.currentChunk),rt("tfdt",1,0,[ei(ut(n.currentChunk.samples[0].decodeTimestamp,n.timescale))])),AS=n=>{Y(n.currentChunk);let e=n.currentChunk.offset-n.currentChunk.moofOffset||0;Y(Wh(e));let t=n.currentChunk.samples.map(g=>g.timescaleUnitsToNextSample),i=n.currentChunk.samples.map(g=>g.size),r=n.currentChunk.samples.map(Vg),s=n.currentChunk.samples.map(g=>ut(g.timestamp-g.decodeTimestamp,n.timescale)),o=new Set(t),a=new Set(i),c=new Set(r),l=new Set(s),u=c.size===2&&r.lastIndexOf(r[0])===0,h=o.size>1,d=a.size>1,f=!u&&c.size>1,m=l.size>1||[...l].some(g=>g!==0),y=0;return y|=1,y|=4*+u,y|=256*+h,y|=512*+d,y|=1024*+f,y|=2048*+m,rt("trun",1,y,[se(n.currentChunk.samples.length),Qn(e),u?se(r[0]):[],n.currentChunk.samples.map((g,p)=>[h?se(t[p]):[],d?se(i[p]):[],f?se(r[p]):[],m?Qn(s[p]):[]])])},Hg=n=>Ie("mfra",void 0,[...n.map(SS),MS()]),SS=n=>rt("tfra",1,0,[se(n.track.id),se(63),se(n.tfraEntries.length),n.tfraEntries.map(t=>[ei(ut(t.timestamp,n.timescale)),ei(t.moofOffset),se(t.trafIndex+1),se(1),se(t.sampleIndex+1)])]),MS=()=>rt("mfro",0,0,[se(0)]),Wg=()=>Ie("vtte"),Gg=(n,e,t,i,r)=>Ie("vttc",void 0,[r!==null?Ie("vsid",[Qn(r)]):null,t!==null?Ie("iden",[...Ft.encode(t)]):null,e!==null?Ie("ctim",[...Ft.encode(Zc(e))]):null,i!==null?Ie("sttg",[...Ft.encode(i)]):null,Ie("payl",[...Ft.encode(n)])]),qg=n=>Ie("vtta",[...Ft.encode(n)]),ES=n=>{let e=[],t=n.format._options.metadataFormat??"auto",i=n.output._metadataTags;if(t==="mdir"||t==="auto"&&!n.isQuickTime){let r=RS(i);r&&e.push(r)}else if(t==="mdta"){let r=PS(i);r&&e.push(r)}else(t==="udta"||t==="auto"&&n.isQuickTime)&&TS(e,n.output._metadataTags);return e.length===0?null:Ie("udta",void 0,e)},TS=(n,e)=>{for(let{key:t,value:i}of Os(e))switch(t){case"title":n.push(mi("\xA9nam",i));break;case"description":n.push(mi("\xA9des",i));break;case"artist":n.push(mi("\xA9ART",i));break;case"album":n.push(mi("\xA9alb",i));break;case"albumArtist":n.push(mi("albr",i));break;case"genre":n.push(mi("\xA9gen",i));break;case"date":n.push(mi("\xA9day",i.toISOString().slice(0,10)));break;case"comment":n.push(mi("\xA9cmt",i));break;case"lyrics":n.push(mi("\xA9lyr",i));break;case"raw":break;case"creationTime":break;case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Xt(t)}if(e.raw)for(let t in e.raw){let i=e.raw[t];i==null||t.length!==4||n.some(r=>r.type===t)||(typeof i=="string"?n.push(mi(t,i)):i instanceof Uint8Array&&n.push(Ie(t,Array.from(i))))}},mi=(n,e)=>{let t=Ft.encode(e);return Ie(n,[Pe(t.length),Pe($g("und")),Array.from(t)])},Fg={"image/jpeg":13,"image/png":14,"image/bmp":27},CS=new Set(["HMMT","loci","chpl"]),Xg=(n,e)=>{let t=[];for(let{key:i,value:r}of Os(n))switch(i){case"title":t.push({key:e?"title":"\xA9nam",value:Jn(r)});break;case"description":t.push({key:e?"description":"\xA9des",value:Jn(r)});break;case"artist":t.push({key:e?"artist":"\xA9ART",value:Jn(r)});break;case"album":t.push({key:e?"album":"\xA9alb",value:Jn(r)});break;case"albumArtist":t.push({key:e?"album_artist":"aART",value:Jn(r)});break;case"comment":t.push({key:e?"comment":"\xA9cmt",value:Jn(r)});break;case"genre":t.push({key:e?"genre":"\xA9gen",value:Jn(r)});break;case"beatsPerMinute":e||t.push({key:"tmpo",value:Ie("data",[se(21),se(0),Pe(r)])});break;case"lyrics":t.push({key:e?"lyrics":"\xA9lyr",value:Jn(r)});break;case"date":t.push({key:e?"date":"\xA9day",value:Jn(r.toISOString().slice(0,10))});break;case"images":for(let s of r)s.kind==="coverFront"&&t.push({key:"covr",value:Ie("data",[se(Fg[s.mimeType]??0),se(0),Array.from(s.data)])});break;case"trackNumber":if(e){let s=n.tracksTotal!==void 0?`${r}/${n.tracksTotal}`:r.toString();t.push({key:"track",value:Jn(s)})}else t.push({key:"trkn",value:Ie("data",[se(0),se(0),Pe(0),Pe(r),Pe(n.tracksTotal??0),Pe(0)])});break;case"discNumber":e||t.push({key:"disk",value:Ie("data",[se(0),se(0),Pe(0),Pe(r),Pe(n.discsTotal??0),Pe(0)])});break;case"tracksTotal":case"discsTotal":break;case"raw":break;case"creationTime":break;default:Xt(i)}if(n.raw)for(let i in n.raw){let r=n.raw[i];r==null||!e&&(i.length!==4||CS.has(i))||t.some(s=>s.key===i)||(typeof r=="string"?t.push({key:i,value:Jn(r)}):r instanceof Uint8Array?t.push({key:i,value:Ie("data",[se(0),se(0),Array.from(r)])}):r instanceof Vo&&t.push({key:i,value:Ie("data",[se(Fg[r.mimeType]??0),se(0),Array.from(r.data)])}))}return t},RS=n=>{let e=Xg(n,!1);return e.length===0?null:rt("meta",0,0,void 0,[Sd(!1,"mdir","","appl"),Ie("ilst",void 0,e.map(t=>Ie(t.key,void 0,[t.value])))])},PS=n=>{let e=Xg(n,!0);return e.length===0?null:Ie("meta",void 0,[Sd(!1,"mdta",""),rt("keys",0,0,[se(e.length)],e.map(t=>Ie("mdta",[...Ft.encode(t.key)]))),Ie("ilst",void 0,e.map((t,i)=>{let r=String.fromCharCode(...se(i+1));return Ie(r,void 0,[t.value])}))])},Jn=n=>Ie("data",[se(1),se(0),...Ft.encode(n)]),IS=(n,e)=>{switch(n){case"avc":return e.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return e}},FS={avc:KA,hevc:JA,vp8:Ig,vp9:Ig,av1:QA,prores:null},Yg=(n,e,t)=>{switch(n){case"aac":return"mp4a";case"mp3":return t?".mp3":"mp4a";case"opus":return"Opus";case"vorbis":return"mp4a";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return e;case"truehd":return"mlpa"}if(t)switch(n){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":return"in24";case"pcm-s24be":return"in24";case"pcm-s32":return"in32";case"pcm-s32be":return"in32";case"pcm-f32":return"fl32";case"pcm-f32be":return"fl32";case"pcm-f64":return"fl64";case"pcm-f64be":return"fl64"}else switch(n){case"pcm-s16":return"ipcm";case"pcm-s16be":return"ipcm";case"pcm-s24":return"ipcm";case"pcm-s24be":return"ipcm";case"pcm-s32":return"ipcm";case"pcm-s32be":return"ipcm";case"pcm-f32":return"fpcm";case"pcm-f32be":return"fpcm";case"pcm-f64":return"fpcm";case"pcm-f64be":return"fpcm"}},BS=(n,e)=>{switch(n){case"aac":return _d;case"mp3":return e?null:_d;case"opus":return rS;case"vorbis":return _d;case"flac":return sS;case"ac3":return e?fi:Og;case"eac3":return e?fi:Ng;case"dts":return oS;case"truehd":return aS}if(e)switch(n){case"pcm-s24":return fi;case"pcm-s24be":return fi;case"pcm-s32":return fi;case"pcm-s32be":return fi;case"pcm-f32":return fi;case"pcm-f32be":return fi;case"pcm-f64":return fi;case"pcm-f64be":return fi}else switch(n){case"pcm-s16":return pi;case"pcm-s16be":return pi;case"pcm-s24":return pi;case"pcm-s24be":return pi;case"pcm-s32":return pi;case"pcm-s32be":return pi;case"pcm-f32":return pi;case"pcm-f32be":return pi;case"pcm-f64":return pi;case"pcm-f64be":return pi}return null},US={webvtt:"wvtt"},kS={webvtt:lS},$g=n=>{Y(n.length===3);let e=0;for(let t=0;t<3;t++)e<<=5,e+=n.charCodeAt(t)-96;return e};var $r=class{constructor(e,t){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,e._writerAcquired)throw new Error("Can't have multiple Writers for the same Target.");if(e._closed)throw new Error("Can't create a Writer for a Target that has already been closed.");this.target=e,e._setMonotonicity(t),e._writerAcquired=!0}start(){Y(!this.started),this.target._start(),this.started=!0}write(e){Y(this.started&&!this.finalized),this.maybeTrackWrites(e),this.target._write(e,this.pos),this.pos+=e.byteLength}seek(e){this.pos=e}getPos(){return this.pos}async flush(){return Y(this.started&&!this.finalized),this.target._flush()}async finalize(){Y(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(e){if(!this.trackedWrites)return;let t=this.getPos();if(t<this.trackedStart){if(t+e.byteLength<=this.trackedStart)return;e=e.subarray(this.trackedStart-t),t=this.trackedStart}let i=t+e.byteLength-this.trackedStart,r=this.trackedWrites.byteLength;for(;r<i;)r*=2;if(r!==this.trackedWrites.byteLength){let s=new Uint8Array(r);s.set(this.trackedWrites,0),this.trackedWrites=s}this.trackedWrites.set(e,t-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,t+e.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(2**10),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");let t={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,t}};var hn=class extends cr{constructor(){super(...arguments),this._writerAcquired=!1,this._closed=!1,this._monotonicity=null,this.onwrite=null}_close(){return this._closed=!0,this._release()}_setMonotonicity(e){this._monotonicity!==!1&&(this._monotonicity=e)}_dispatchWrite(e,t){this.onwrite?.(e,t),this._emit("write",{start:e,end:t})}slice(e){if(!Number.isInteger(e)||e<0)throw new TypeError("offset must be a non-negative integer.");return new Qc(this,e)}},Td=2**16,Cd=2**32,Oi=class extends hn{constructor(e={}){if(super(),this.buffer=null,this._maxPos=0,!e||typeof e!="object")throw new TypeError("BufferTarget options, when provided, must be an object.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=e,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Td,{maxByteLength:Cd})}catch{this._buffer=new ArrayBuffer(Td),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Td);this._bytes=new Uint8Array(this._buffer)}_ensureSize(e){Y(this._buffer),Y(this._bytes);let t=this._buffer.byteLength;for(;t<e;)t*=2;if(t!==this._buffer.byteLength){if(t>Cd)throw new Error(`ArrayBuffer exceeded maximum size of ${Cd} bytes. Please consider using another target.`);if(this._supportsResize)this._buffer.resize(t);else{let i=new ArrayBuffer(t),r=new Uint8Array(i);r.set(this._bytes,0),this._buffer=i,this._bytes=r}}}_start(){}_write(e,t){Y(this._bytes),this._ensureSize(t+e.byteLength),this._bytes.set(e,t),this._maxPos=Math.max(this._maxPos,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){}async _finalize(){Y(this._buffer),"transferToFixedLength"in this._buffer?this.buffer=this._buffer.transferToFixedLength(this._maxPos):this.buffer=this._buffer.slice(0,this._maxPos),this._buffer=null,this._bytes=null,this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _release(){}_getSlice(e,t){return Y(this._bytes),this._bytes.slice(e,t)}},_C=2**24;var Qc=class extends hn{constructor(e,t){super(),this._baseTarget=e,this._offset=t}_start(){}_write(e,t){this._baseTarget._write(e,this._offset+t),this._dispatchWrite(t,t+e.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _release(){}_setMonotonicity(e){super._setMonotonicity(e),this._baseTarget._setMonotonicity(e)}},Zr=class{constructor(e,t){if(this.rootPath=e,this.getTarget=t,typeof e!="string")throw new TypeError("rootPath must be a string.");if(typeof t!="function")throw new TypeError("getTarget must be a function.")}};var un=57600,jg=.5,Zg=n=>{let e={},t=n.track;return t.metadata.name!==void 0&&(e.name=t.metadata.name),e},ut=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Yr=n=>{if(n.samples.length===0)return 0;let e=1/0,t=-1/0;for(let i=0;i<n.samples.length;i++){let r=n.samples[i];r.timestamp<e&&(e=r.timestamp),r.timestamp+r.duration>t&&(t=r.timestamp+r.duration)}return e===1/0?0:t-e},el=class extends Ks{constructor(e,t){super(e),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Oi,this.auxWriter=new $r(this.auxTarget,!1),this.auxBoxWriter=new Xr(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=lr(),this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=t,this.formatOptions={...t._options},this.isQuickTime=t instanceof eo,this.isCmaf=t instanceof Qs,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(t instanceof Qs?1/0:1),this.auxWriter.start()}async start(){let e=await this.mutex.acquire();try{let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime;if(this.creationTime=t?Math.floor(t.getTime()/1e3)+Sm:0,t&&this.creationTime<=0)throw new Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter(r=>this.formatOptions.fastStart!==void 0?this.formatOptions.fastStart==="in-memory"||this.formatOptions.fastStart==="fragmented":r instanceof Oi),this.boxWriter=new Xr(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Oi?"in-memory":!1),this.isFragmented=this.fastStart==="fragmented"),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");let r=await this.output._getInitTarget(),s=new $r(r,!0);s.start(),this.initWriter=s,this.initBoxWriter=new Xr(s)}let i=this.output.tracks.some(r=>r.isVideoTrack()&&r.source._codec==="avc");{let r=this.initBoxWriter??this.boxWriter;if(Y(r),this.formatOptions.onFtyp&&r.writer.startTrackingWrites(),r.writeBox(Dg({isQuickTime:this.isQuickTime,holdsAvc:i,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){let{data:s,start:o}=r.writer.stopTrackingWrites();this.formatOptions.onFtyp(s,o)}this.ftypSize=r.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if(this.fastStart!=="in-memory")if(this.fastStart==="reserve")for(let r of this.output.tracks){if(r.metadata.maximumPacketCount===void 0)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");if(r.metadata.maximumPacketCount>2**32-1)throw new Error(`Track #${r.id} has a maximumPacketCount of ${r.metadata.maximumPacketCount}, which exceeds the maximum of ${2**32-1} packets per track that a non-fragmented file can hold.`)}else this.isFragmented||(Y(this.writer),Y(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=na(!0),this.boxWriter.writeBox(this.mdat));await this.writer?.flush();for(let r of this.output.tracks)r.isVideoTrack()&&r.metadata.decoderConfig?this.getVideoTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig}):r.isAudioTrack()&&r.metadata.decoderConfig&&this.getAudioTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig})}finally{e()}}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Mm({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,i){let r=this.trackDatas.find(f=>f.track===e);if(r)return r;Zs(i,e.source._codec),Y(i),Y(i.decoderConfig);let s={...i.decoderConfig};Y(s.codedWidth!==void 0),Y(s.codedHeight!==void 0);let o=!1;if(e.source._codec==="avc"&&!s.description){if(!t)throw new Error("No AVC description provided; you must therefore provide a priming packet.");let f=qc(t.data);if(!f)throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");s.description=Xc(f),o=!0}else if(e.source._codec==="hevc"&&!s.description){if(!t)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");let f=Yc(t.data);if(!f)throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");s.description=og(f),o=!0}let a=im(1/(e.metadata.frameRate??un),1e6).den,c=s.displayAspectWidth,l=s.displayAspectHeight,u=c===void 0||l===void 0?{num:1,den:1}:Ns({num:c*s.codedHeight,den:l*s.codedWidth}),h=s.codec==="ap4h"||s.codec==="ap4x",d={muxer:this,track:e,type:"video",info:{width:s.codedWidth,height:s.codedHeight,pixelAspectRatio:u,decoderConfig:s,requiresAnnexBTransformation:o,hasAlphaChannel:h},timescale:a,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(d),this.trackDatas.sort((f,m)=>f.track.id-m.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),d}getAudioTrackData(e,t,i){let r=this.trackDatas.find(c=>c.track===e);if(r)return r;js(i,e.source._codec),Y(i),Y(i.decoderConfig);let s={...i.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let c=Gs(mr.tempFromBytes(t.data));if(!c)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let l,u=null;if(c.channelConfiguration===0){let h=c.crcCheck===null?gr:Ws,d=Vs(t.data.subarray(h));if(!d)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=d.programConfigElement,l=Wo(u)}else l=zs[c.channelConfiguration];s.description=Lc({objectType:c.objectType,outputSampleRate:ki[c.samplingFrequencyIndex],outputNumberOfChannels:l,programConfigElement:u}),o=!0}if(!t){if(e.source._codec==="ac3"||e.source._codec==="eac3")throw new Error("AC-3/E-AC-3 require a priming packet.");if(e.source._codec==="dts")throw new Error("DTS requires a priming packet.");if(e.source._codec==="truehd")throw new Error("TrueHD requires a priming packet.")}let a={muxer:this,track:e,type:"audio",info:{numberOfChannels:i.decoderConfig.numberOfChannels,sampleRate:i.decoderConfig.sampleRate,decoderConfig:s,requiresPcmTransformation:!this.isFragmented&&nn.includes(e.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:o,primingPacket:t,pendingEac3Packets:[],preroll:{packetCount:0,accumulatedAudioSamples:0,audioSampleDurationHistory:[]}},timescale:s.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(a),this.trackDatas.sort((c,l)=>c.track.id-l.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let i=this.trackDatas.find(s=>s.track===e);if(i)return i;Jc(t),Y(t),Y(t.config);let r={muxer:this,track:e,type:"subtitle",info:{config:t.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,i),o=t.data;if(s.info.requiresAnnexBTransformation){let c=[...qs(o)].map(l=>o.subarray(l.offset,l.offset+l.length));if(c.length===0)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");o=tg(c,4)}this.validateTimestamp(s.track,t.timestamp,t.type==="key");let a=this.createSampleForTrack(s,o,t.timestamp,t.duration,t.type,0);await this.registerSample(s,a)}finally{r()}}async addEncodedAudioPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,i),o=t.data;if(s.info.requiresAdtsStripping){let d=Gs(mr.tempFromBytes(o));if(!d)throw new Error("Expected ADTS frame, didn't get one.");let f=d.crcCheck===null?gr:Ws;if(o=o.subarray(f),d.channelConfiguration===0){let m=Vs(o);m&&(o=o.subarray(m.size))}}if(this.validateTimestamp(s.track,t.timestamp,t.type==="key"),e.source._codec==="eac3"){let d=yg(o),f=d?d.reduce((g,p)=>g+p.blockCount,0):6,m=s.info.pendingEac3Packets,y=m.reduce((g,p)=>g+p.blockCount,0)+f;if(y>6)throw new Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");m.push({packet:t,blockCount:f}),y===6&&await this.writePendingEac3Packets(s);return}let a=t.timestamp,c=t.duration;if(s.info.requiresPcmTransformation){let f=bn(s.info.decoderConfig.codec).sampleSize*s.info.numberOfChannels;if(c=o.byteLength/f/s.info.sampleRate,s.info.expectedNextPcmPacketTimestamp!==null){let m=a-s.info.expectedNextPcmPacketTimestamp;if(m<.01)a=s.info.expectedNextPcmPacketTimestamp;else{let y=await this.padWithSilence(s,s.info.expectedNextPcmPacketTimestamp,m);a=s.info.expectedNextPcmPacketTimestamp+y}}s.info.expectedNextPcmPacketTimestamp=a+c}let{preroll:l}=s.info,u=0;if(e.source._codec==="aac"||e.source._codec==="vorbis")u=-Math.min(1,l.packetCount);else if(e.source._codec==="mp3")u=-Math.min(2,l.packetCount);else if(e.source._codec==="opus"){let d=Math.round(yd*$c);u=-l.audioSampleDurationHistory.length;let f=hg(o);for(l.accumulatedAudioSamples+=f.durationInSamples,l.audioSampleDurationHistory.push(f.durationInSamples);l.accumulatedAudioSamples-l.audioSampleDurationHistory[0]>=d;)l.accumulatedAudioSamples-=l.audioSampleDurationHistory.shift(),Y(l.audioSampleDurationHistory.length>0)}l.packetCount++;let h=this.createSampleForTrack(s,o,a,c,t.type,u);await this.registerSample(s,h)}finally{r()}}async padWithSilence(e,t,i){let r=ut(i,e.timescale),{sampleSize:s,silentValue:o}=bn(e.info.decoderConfig.codec),a=s*e.info.numberOfChannels,c=new Uint8Array(a*Math.min(r,e.timescale)).fill(o);for(let l=0;l<r;l+=e.timescale){let u=Math.min(r-l,e.timescale),h=this.createSampleForTrack(e,c.subarray(0,a*u),t+l/e.timescale,u/e.timescale,"key",0);await this.registerSample(e,h)}return r/e.timescale}async addSubtitleCue(e,t,i){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,i);if(this.validateTimestamp(s.track,t.timestamp,!0),e.source._codec==="webvtt"){let o=ut(t.timestamp,s.timescale)/s.timescale,a=ut(t.timestamp+t.duration,s.timescale)/s.timescale;a>o&&s.cueQueue.push({cue:t,start:o,end:a}),await this.processWebVTTCues(s,o)}}finally{r()}}async processWebVTTCues(e,t){for(;e.cueQueue.length>0;){e.lastCueEndTimestamp??=Math.min(0,e.cueQueue[0].start);let i=new Set([]);for(let{start:l,end:u}of e.cueQueue)Y(l<=t),Y(e.lastCueEndTimestamp<=u),i.add(Math.max(l,e.lastCueEndTimestamp)),i.add(u);let r=[...i].sort((l,u)=>l-u),s=r[0],o=r[1]??s;if(t<o)break;if(e.lastCueEndTimestamp<s){this.auxWriter.seek(0);let l=Wg();this.auxBoxWriter.writeBox(l);let u=this.auxTarget._getSlice(0,this.auxWriter.getPos()),h=this.createSampleForTrack(e,u,e.lastCueEndTimestamp,s-e.lastCueEndTimestamp,"key",0);await this.registerSample(e,h),e.lastCueEndTimestamp=s}this.auxWriter.seek(0);for(let l=0;l<e.cueQueue.length;l++){let{cue:u,start:h,end:d}=e.cueQueue[l];if(h>=o)break;Xs.lastIndex=0;let f=Xs.test(u.text),m=e.cueToSourceId.get(u);if(m===void 0&&o<d&&(m=e.nextSourceId++,e.cueToSourceId.set(u,m)),u.notes){let g=qg(u.notes);this.auxBoxWriter.writeBox(g)}let y=Gg(u.text,f?s:null,u.identifier??null,u.settings??null,m??null);this.auxBoxWriter.writeBox(y),d===o&&e.cueQueue.splice(l--,1)}let a=this.auxTarget._getSlice(0,this.auxWriter.getPos()),c=this.createSampleForTrack(e,a,s,o-s,"key",0);await this.registerSample(e,c),e.lastCueEndTimestamp=o}}createSampleForTrack(e,t,i,r,s,o){return{timestamp:i,decodeTimestamp:i,duration:r,data:t,size:t.byteLength,type:s,timescaleUnitsToNextSample:ut(r,e.timescale),prerollSamples:o}}processTimestamps(e,t){if(e.timestampProcessingQueue.length===0)return;if(e.type==="audio"&&e.info.requiresPcmTransformation){Y(!this.isFragmented),e.startTimestampOffset??=e.timestampProcessingQueue[0].timestamp;let c=0;for(let l=0;l<e.timestampProcessingQueue.length;l++){let u=e.timestampProcessingQueue[l],h=ut(u.duration,e.timescale);c+=h}if(e.timeToSampleTable.length===0)e.timeToSampleTable.push({sampleCount:c,sampleDelta:1});else{let l=Lt(e.timeToSampleTable);l.sampleCount+=c}e.timestampProcessingQueue.length=0;return}let i=e.timestampProcessingQueue,r=i.map(c=>c.timestamp).sort((c,l)=>c-l),s=ut(r[0],e.timescale);this.isFragmented?e.startTimestampOffset??=Math.min(r[0],0):e.startTimestampOffset??=r[0];let o;e.lastTimescaleUnits===null?o=s:(Y(e.lastSample),o=Math.round(e.lastTimescaleUnits)+e.lastSample.timescaleUnitsToNextSample);let a=0;for(let c=0;c<i.length;c++){let l=i[c],u=o+ut(r[c],e.timescale)-s;l.decodeTimestamp=u/e.timescale;let h=ut(l.timestamp,e.timescale)-u,d=ut(l.duration,e.timescale);if(e.lastTimescaleUnits!==null){Y(e.lastSample);let f=ut(l.decodeTimestamp,e.timescale,!1),m=Math.round(f-e.lastTimescaleUnits);if(Y(m>=0),e.lastTimescaleUnits+=m,e.lastSample.timescaleUnitsToNextSample=m,a=m,!this.isFragmented){let y=Lt(e.timeToSampleTable);if(Y(y),y.sampleCount===1){y.sampleDelta=m;let p=e.timeToSampleTable[e.timeToSampleTable.length-2];p&&p.sampleDelta===m&&(p.sampleCount++,e.timeToSampleTable.pop(),y=p)}else y.sampleDelta!==m&&(y.sampleCount--,e.timeToSampleTable.push(y={sampleCount:1,sampleDelta:m}));y.sampleDelta===d?y.sampleCount++:e.timeToSampleTable.push({sampleCount:1,sampleDelta:d});let g=Lt(e.compositionTimeOffsetTable);Y(g),g.sampleCompositionTimeOffset===h?g.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:h})}}else e.lastTimescaleUnits=ut(l.decodeTimestamp,e.timescale,!1),this.isFragmented||(e.timeToSampleTable.push({sampleCount:1,sampleDelta:d}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:h}));e.lastSample=l}if(e.timestampProcessingQueue.length=0,Y(e.lastSample),Y(e.lastTimescaleUnits!==null),t){let l=ut(t.timestamp,e.timescale)-Math.round(e.lastTimescaleUnits);e.lastSample.timescaleUnitsToNextSample=l>0?l:a}}async registerSample(e,t){t.type==="key"&&this.processTimestamps(e,t),e.timestampProcessingQueue.push(t),e.sampleQueue.push(t),await this.interleaveSamples()}async addSampleToTrack(e,t){if(!this.isFragmented&&(e.samples.push(t),this.fastStart==="reserve")){let r=e.track.metadata.maximumPacketCount;if(Y(r!==void 0),e.samples.length>r)throw new Error(`Track #${e.track.id} has already reached the maximum packet count (${r}). Either add fewer packets or increase the maximum packet count.`)}let i=!1;if(!e.currentChunk)i=!0;else{e.currentChunk.startTimestamp=Math.min(e.currentChunk.startTimestamp,t.timestamp);let r=t.timestamp-e.currentChunk.startTimestamp;if(this.isFragmented){let s=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let c=a.sampleQueue[0];return c?c.type==="key":this.closedTracks.has(a.track)}),o=this.wroteFragmentedHeader||this.trackDatas.every(a=>a.startTimestampOffset!==null||this.closedTracks.has(a.track));r>=this.minimumFragmentDuration&&s&&t.timestamp>this.maxWrittenTimestamp&&o&&(i=!0,await this.finalizeFragment())}else i=r>=jg}if(i){if(!this.isFragmented){let r=this.trackDatas.filter(s=>s.currentChunk&&t.timestamp-s.currentChunk.startTimestamp>=jg).sort((s,o)=>s.currentChunk.startTimestamp-o.currentChunk.startTimestamp);for(let s of r)await this.finalizeCurrentChunk(s)}e.currentChunk={startTimestamp:t.timestamp,samples:[],offset:null,moofOffset:null}}Y(e.currentChunk),e.currentChunk.samples.push(t),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,t.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,t.timestamp+t.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,t.timestamp))}async finalizeCurrentChunk(e){Y(!this.isFragmented),Y(this.writer);let t=e.currentChunk;Y(t),e.currentChunk=null,e.finalizedChunks.push(t);let i=t.samples.length;if(e.type==="audio"&&e.info.requiresPcmTransformation&&(i=t.samples.reduce((r,s)=>r+ut(s.duration,e.timescale),0)),(e.compactlyCodedChunkTable.length===0||Lt(e.compactlyCodedChunkTable).samplesPerChunk!==i)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:i}),this.fastStart==="in-memory"){t.offset=0,this.finalizedChunks.push(t);return}t.offset=this.writer.getPos();for(let r of t.samples)Y(r.data),this.writer.write(r.data),r.data=null;t.samples.length=0,await this.writer.flush()}async interleaveSamples(e=!1){if(!(!e&&!this.allTracksAreKnown())){this.fastStart==="reserve"&&!this.mdat&&await this.createFastStartReserveMdat();e:for(;;){let t=null,i=1/0;for(let s of this.trackDatas){if(!e&&s.sampleQueue.length===0&&!this.closedTracks.has(s.track))break e;s.sampleQueue.length>0&&s.sampleQueue[0].timestamp<i&&(t=s,i=s.sampleQueue[0].timestamp)}if(!t)break;let r=t.sampleQueue.shift();await this.addSampleToTrack(t,r)}}}async finalizeFragment(e=!this.isCmaf){if(Y(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;let f=this.initBoxWriter??this.boxWriter;Y(f),this.formatOptions.onMoov&&f.writer.startTrackingWrites(),this.ensureOneEnabledTrack();let m=Js(this);if(f.writeBox(m),this.formatOptions.onMoov){let{data:y,start:g}=f.writer.stopTrackingWrites();this.formatOptions.onMoov(y,g)}if(this.isCmaf){Y(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Xr(this.writer);let y=this.boxWriter.measureBox(bd()),g=this.boxWriter.measureBox(Ad(this,0));this.segmentHeaderSize=y+g,this.writer.seek(this.segmentHeaderSize)}}Y(this.writer),Y(this.boxWriter);let t=this.trackDatas.filter(f=>f.currentChunk);if(t.length===0){e&&await this.writer.flush();return}let i=this.nextFragmentNumber++,r=Ed(i,t),s=this.writer.getPos(),o=s+this.boxWriter.measureBox(r),a=o+Go,c=1/0;for(let f=0;f<t.length;f++){let m=t[f];Y(m.currentChunk),Y(m.startTimestampOffset!==null),c=Math.min(c,m.currentChunk.startTimestamp),m.currentChunk.offset=a,m.currentChunk.moofOffset=s,m.currentChunk.startTimestamp-=m.startTimestampOffset;for(let y of m.currentChunk.samples)a+=y.size,y.timestamp-=m.startTimestampOffset,y.decodeTimestamp-=m.startTimestampOffset}let l=a-o,u=l>=2**32;if(u){for(let f of t)f.currentChunk.offset+=Oc-Go;l+=Oc-Go}if(Lt(t).currentChunk.offset-s>=2**31)throw new Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");this.formatOptions.onMoof&&this.writer.startTrackingWrites();let h=Ed(i,t);if(this.boxWriter.writeBox(h),this.formatOptions.onMoof){let{data:f,start:m}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(f,m,c)}Y(this.writer.getPos()===o),this.formatOptions.onMdat&&this.writer.startTrackingWrites();let d=na(u);d.size=l,this.boxWriter.writeBox(d),this.writer.seek(o+(u?Oc:Go));for(let f of t)for(let m of f.currentChunk.samples)this.writer.write(m.data),m.data=null;if(this.formatOptions.onMdat){let{data:f,start:m}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(f,m)}for(let f=0;f<t.length;f++){let m=t[f];if(Y(m.currentChunk),!this.isCmaf){let y=m.currentChunk.samples.findIndex(g=>g.type==="key");y!==-1&&m.tfraEntries.push({timestamp:m.currentChunk.samples[y].timestamp,moofOffset:s,trafIndex:f,sampleIndex:y})}m.currentChunk=null}e&&await this.writer.flush()}async createFastStartReserveMdat(){Y(this.writer),Y(this.boxWriter),this.ensureOneEnabledTrack();let e=Js(this),i=this.boxWriter.measureBox(e)+this.computeSampleTableSizeUpperBound()+4096;Y(this.ftypSize!==null),this.writer.seek(this.ftypSize+i),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=na(!0),this.boxWriter.writeBox(this.mdat)}computeSampleTableSizeUpperBound(){Y(this.fastStart==="reserve");let e=0;for(let t of this.trackDatas){let i=t.track.metadata.maximumPacketCount;Y(i!==void 0),e+=8*Math.ceil(2/3*i),e+=4*i,e+=8*Math.ceil(2/3*i),e+=12*Math.ceil(2/3*i),e+=4*i,e+=8*i,t.type==="audio"&&(e+=2*i,e+=8*i)}return e}async onTrackClose(e){let t=await this.mutex.acquire();try{let i=this.trackDatas.find(r=>r.track===e);i?.type==="subtitle"&&e.source._codec==="webvtt"&&await this.processWebVTTCues(i,1/0),i?.type==="audio"&&i.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(i),this.closedTracks.add(e),i&&this.processTimestamps(i),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveSamples()}finally{t()}}ensureOneEnabledTrack(){for(let e of["video","audio","subtitle"]){let t=this.trackDatas.filter(r=>r.type===e);if(t.length===0)continue;if(!t.some(r=>r.track.metadata.disposition?.default!==!1)){let r=t[0];r.track.metadata.disposition={...r.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Y(this.isFragmented);let e=await this.mutex.acquire();try{for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),this.processTimestamps(t);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{e()}}async writePendingEac3Packets(e){let t=e.info.pendingEac3Packets.map(o=>o.packet);e.info.pendingEac3Packets.length=0;let i=t[0].data;if(t.length>1){i=new Uint8Array(t.reduce((a,c)=>a+c.data.byteLength,0));let o=0;for(let a of t)i.set(a.data,o),o+=a.data.byteLength}let r=t.reduce((o,a)=>o+a.duration,0),s=this.createSampleForTrack(e,i,t[0].timestamp,r,"key",0);await this.registerSample(e,s)}async finalize(){let e=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack();for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),t.type==="audio"&&t.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(t),this.closedTracks.add(t.track),this.processTimestamps(t);if(await this.interleaveSamples(!0),this.isFragmented)await this.finalizeFragment(!1);else{let t=this.trackDatas.filter(i=>i.currentChunk).sort((i,r)=>i.currentChunk.startTimestamp-r.currentChunk.startTimestamp);for(let i of t)await this.finalizeCurrentChunk(i);for(let i of this.trackDatas){let r=Yr(i);if(r>0){let c=0;for(let l of i.samples)c+=l.size;i.avgBitrate=Math.round(8*c/r)}else i.avgBitrate=0;let s=0,o=0,a=0;for(let c=0;c<i.samples.length;c++){let l=i.samples[c];for(o+=l.size;l.decodeTimestamp-i.samples[s].decodeTimestamp>=1;)o-=i.samples[s].size,s++;a=Math.max(a,o)}if(i.maxBitrate=8*a,i.startTimestampOffset!==null)for(let c=0;c<i.samples.length;c++){let l=i.samples[c];l.timestamp-=i.startTimestampOffset,l.decodeTimestamp-=i.startTimestampOffset}}}if(Y(this.writer),Y(this.boxWriter),this.fastStart==="in-memory"){this.mdat=na(!1);let t,i=null;for(;;){let s=this.boxWriter.measureBox(Js(this)),o=this.boxWriter.measureBox(this.mdat),a=s+o;if(a===i)break;i=a,t=o;let c=this.writer.getPos()+a;for(let l of this.finalizedChunks){l.offset=c;for(let{data:u}of l.samples)Y(u),c+=u.byteLength,t+=u.byteLength}t>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();let r=Js(this);if(this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=t,this.boxWriter.writeBox(this.mdat);for(let s of this.finalizedChunks){for(let o of s.samples)Y(o.data),this.writer.write(o.data),o.data=null;await this.writer.flush()}if(this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}}else if(this.isFragmented)if(this.isCmaf){let t=this.segmentHeaderSize!==null?this.writer.getPos()-this.segmentHeaderSize:0;if(t>=2**31)throw new Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");this.writer.seek(0),this.boxWriter.writeBox(bd()),this.boxWriter.writeBox(Ad(this,t))}else{let t=this.writer.getPos(),i=Hg(this.trackDatas);this.boxWriter.writeBox(i);let r=this.writer.getPos()-t;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(r)}else{Y(this.mdat);let t=this.boxWriter.offsets.get(this.mdat);Y(t!==void 0);let i=this.writer.getPos()-t;if(this.mdat.size=i,this.mdat.largeSize=i>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}let r=Js(this);if(this.fastStart==="reserve"){Y(this.ftypSize!==null);let s=this.boxWriter.offsets.get(this.mdat)-this.ftypSize,o=this.boxWriter.measureBox(r);if(o+8>s)throw new Error(`The moov box (${o} bytes) plus a free box (8 bytes) exceed the space reserved for them (${s} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);this.writer.seek(this.ftypSize+o),this.boxWriter.writeBox(Lg(s-o)),this.writer.seek(this.ftypSize)}if(this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}}e()}};var DS=-(2**15),LS=2**15-1,Kg=6,OS=6,NS={video:1,audio:2,subtitle:17},tl=class extends Ks{constructor(e,t){super(e),this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=lr(),this.segment=null,this.segmentInfo=null,this.seekHead=null,this.tracksElement=null,this.tagsElement=null,this.attachmentsElement=null,this.segmentDuration=null,this.cues=null,this.currentClusterBlocks=[],this.currentClusterStartMsTimestamp=null,this.currentClusterMaxMsTimestamp=null,this.endTimestamp=-1/0,this.warnedAboutTooNegativeTimestamp=!1,this.format=t}async start(){let e=await this.mutex.acquire();try{this.writer=await this.output._getRootWriter(!!this.format._options.appendOnly),this.ebmlWriter=new zc(this.writer),this.writeEBMLHeader(),this.createSegmentInfo(),this.createCues(),await this.writer.flush();for(let t of this.output.tracks)t.isVideoTrack()&&t.metadata.decoderConfig?this.getVideoTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig}):t.isAudioTrack()&&t.metadata.decoderConfig&&this.getAudioTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig})}finally{e()}}writeEBMLHeader(){this.format._options.onEbmlHeader&&this.writer.startTrackingWrites();let e={id:re.EBML,data:[{id:re.EBMLVersion,data:1},{id:re.EBMLReadVersion,data:1},{id:re.EBMLMaxIDLength,data:4},{id:re.EBMLMaxSizeLength,data:8},{id:re.DocType,data:this.format instanceof Dn?"webm":"matroska"},{id:re.DocTypeVersion,data:4},{id:re.DocTypeReadVersion,data:2}]};if(this.ebmlWriter.writeEBML(e),this.format._options.onEbmlHeader){let{data:t,start:i}=this.writer.stopTrackingWrites();this.format._options.onEbmlHeader(t,i)}}maybeCreateSeekHead(e){if(this.format._options.appendOnly)return;let t=new Uint8Array([28,83,187,107]),i=new Uint8Array([21,73,169,102]),r=new Uint8Array([22,84,174,107]),s=new Uint8Array([25,65,164,105]),o=new Uint8Array([18,84,195,103]),a={id:re.SeekHead,data:[{id:re.Seek,data:[{id:re.SeekID,data:i},{id:re.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.segmentInfo)-this.segmentDataOffset:0}]},{id:re.Seek,data:[{id:re.SeekID,data:r},{id:re.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tracksElement)-this.segmentDataOffset:0}]},this.attachmentsElement?{id:re.Seek,data:[{id:re.SeekID,data:s},{id:re.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.attachmentsElement)-this.segmentDataOffset:0}]}:null,this.tagsElement?{id:re.Seek,data:[{id:re.SeekID,data:o},{id:re.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tagsElement)-this.segmentDataOffset:0}]}:null,{id:re.Seek,data:[{id:re.SeekID,data:t},{id:re.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.cues)-this.segmentDataOffset:0}]}]};this.seekHead=a}createSegmentInfo(){let e={id:re.Duration,data:new Gr(0)};this.segmentDuration=e;let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime,i=null;if(t){let s=1000000n*BigInt(t.getTime()-Tm);if(BigInt.asIntN(64,s)!==s)throw new Error("creationTime is out of the range representable by Matroska files.");i={id:re.DateUTC,size:8,data:BigInt.asUintN(64,s)}}let r={id:re.Info,data:[{id:re.TimestampScale,data:1e6},this.format._options.appendOnly?null:e,i,{id:re.MuxingApp,data:Wr},{id:re.WritingApp,data:Wr}]};this.segmentInfo=r}createTracks(){let e={id:re.Tracks,data:[]};this.tracksElement=e;for(let t of this.trackDatas){let i=Cm[t.track.source._codec];Y(i),t.type==="audio"&&t.track.source._codec==="dts"?t.info.decoderConfig.codec==="dtse"?i="A_DTS/EXPRESS":t.info.decoderConfig.codec==="dtsl"&&(i="A_DTS/LOSSLESS"):t.type==="subtitle"&&this.format instanceof Dn&&(i="D_WEBVTT/SUBTITLES");let r=0;if(t.type==="audio"){let s=Cg(t.track.source._codec,t.info.decoderConfig);r=Math.round(1e9*s)}e.data.push({id:re.TrackEntry,data:[{id:re.TrackNumber,data:t.track.id},{id:re.TrackUID,data:t.track.id},{id:re.TrackType,data:NS[t.type]},t.track.metadata.disposition?.default===!1?{id:re.FlagDefault,data:0}:null,t.track.metadata.disposition?.forced?{id:re.FlagForced,data:1}:null,t.track.metadata.disposition?.hearingImpaired?{id:re.FlagHearingImpaired,data:1}:null,t.track.metadata.disposition?.visuallyImpaired?{id:re.FlagVisualImpaired,data:1}:null,t.track.metadata.disposition?.original?{id:re.FlagOriginal,data:1}:null,t.track.metadata.disposition?.commentary?{id:re.FlagCommentary,data:1}:null,{id:re.FlagLacing,data:0},t.type==="video"&&t.info.alphaMode||t.type==="subtitle"&&!(this.format instanceof Dn)?{id:re.MaxBlockAdditionID,data:1}:null,{id:re.Language,data:t.track.metadata.languageCode??Fc},{id:re.CodecID,data:i},t.codecPrivate?{id:re.CodecPrivate,data:Et(t.codecPrivate)}:null,t.type==="audio"&&t.info.codecDelay?{id:re.CodecDelay,data:Math.round(1e9*t.info.codecDelay)}:null,r>0?{id:re.SeekPreRoll,data:r}:null,t.track.metadata.name!==void 0?{id:re.Name,data:new Un(t.track.metadata.name)}:null,t.type==="video"?this.videoSpecificTrackInfo(t):null,t.type==="audio"?this.audioSpecificTrackInfo(t):null,t.type==="subtitle"?this.subtitleSpecificTrackInfo(t):null]})}}videoSpecificTrackInfo(e){let{frameRate:t,transformationMatrix:i}=e.track.metadata,r=[t?{id:re.DefaultDuration,data:Math.round(1e9/t)}:null],s,o,a;if(i){s=Kp(i);let m=Ds(Pc(-s),i);o=Math.sign(m[0]),a=Math.sign(m[4]),a===-1&&(a=1,o=-o,s=Oo(s+180))}else s=e.track.metadata.rotation??0,o=e.track.metadata.flip?-1:1,a=1;let c=s?Oo(o===-1?s:-s):0,l=Math.round(Math.acos(o)*Rc),u=Math.round(Math.acos(a)*Rc),h=!!e.info.aspectRatio&&e.info.aspectRatio.num*e.info.height!==e.info.aspectRatio.den*e.info.width,d=e.info.decoderConfig.colorSpace,f={id:re.Video,data:[{id:re.PixelWidth,data:e.info.width},{id:re.PixelHeight,data:e.info.height},h?{id:re.DisplayWidth,data:e.info.aspectRatio.num}:null,h?{id:re.DisplayHeight,data:e.info.aspectRatio.den}:null,h?{id:re.DisplayUnit,data:3}:null,e.info.alphaMode?{id:re.AlphaMode,data:1}:null,Ic(d)?null:{id:re.Colour,data:[{id:re.MatrixCoefficients,data:d?.matrix!=null?Kn[d.matrix]:2},{id:re.TransferCharacteristics,data:d?.transfer!=null?jn[d.transfer]:2},{id:re.Primaries,data:d?.primaries!=null?Zn[d.primaries]:2},{id:re.Range,data:d?.fullRange!=null?d.fullRange?2:1:0}]},c||l||u?{id:re.Projection,data:[{id:re.ProjectionType,data:0},l?{id:re.ProjectionPoseYaw,data:new ui(l)}:null,u?{id:re.ProjectionPosePitch,data:new ui(u)}:null,c?{id:re.ProjectionPoseRoll,data:new ui((c+180)%360-180)}:null]}:null]};return r.push(f),r}audioSpecificTrackInfo(e){let t=nn.includes(e.track.source._codec)?bn(e.track.source._codec):null,i=e.info.sampleRate;return e.track.source._codec==="aac"&&(Y(e.codecPrivate),i=Dc(Et(e.codecPrivate)).coreSampleRate??i),[{id:re.Audio,data:[{id:re.SamplingFrequency,data:new ui(i)},i!==e.info.sampleRate?{id:re.OutputSamplingFrequency,data:new ui(e.info.sampleRate)}:null,{id:re.Channels,data:e.info.numberOfChannels},t?{id:re.BitDepth,data:8*t.sampleSize}:null]}]}subtitleSpecificTrackInfo(e){return[]}maybeCreateTags(){let e=[],t=(s,o)=>{e.push({id:re.SimpleTag,data:[{id:re.TagName,data:new Un(s)},typeof o=="string"?{id:re.TagString,data:new Un(o)}:{id:re.TagBinary,data:o}]})},i=this.output._metadataTags,r=new Set;for(let{key:s,value:o}of Os(i))switch(s){case"title":t("TITLE",o),r.add("TITLE");break;case"description":t("DESCRIPTION",o),r.add("DESCRIPTION");break;case"artist":t("ARTIST",o),r.add("ARTIST");break;case"album":t("ALBUM",o),r.add("ALBUM");break;case"albumArtist":t("ALBUM_ARTIST",o),r.add("ALBUM_ARTIST");break;case"genre":t("GENRE",o),r.add("GENRE");break;case"beatsPerMinute":t("BPM",o.toString()),r.add("BPM");break;case"comment":t("COMMENT",o),r.add("COMMENT");break;case"lyrics":t("LYRICS",o),r.add("LYRICS");break;case"date":t("DATE",o.toISOString().slice(0,10)),r.add("DATE");break;case"trackNumber":{let a=i.tracksTotal!==void 0?`${o}/${i.tracksTotal}`:o.toString();t("PART_NUMBER",a),r.add("PART_NUMBER")}break;case"discNumber":{let a=i.discsTotal!==void 0?`${o}/${i.discsTotal}`:o.toString();t("DISC",a),r.add("DISC")}break;case"tracksTotal":case"discsTotal":break;case"images":case"raw":case"creationTime":break;default:Xt(s)}if(i.raw)for(let s in i.raw){let o=i.raw[s];o==null||r.has(s)||(typeof o=="string"||o instanceof Uint8Array)&&t(s,o)}e.length!==0&&(this.tagsElement={id:re.Tags,data:[{id:re.Tag,data:[{id:re.Targets,data:[{id:re.TargetTypeValue,data:50},{id:re.TargetType,data:"MOVIE"}]},...e]}]})}maybeCreateAttachments(){let e=this.output._metadataTags,t=[],i=new Set,r=e.images??[];for(let s of r){let o=s.name;o===void 0&&(o=(s.kind==="coverFront"?"cover":s.kind==="coverBack"?"back":"image")+(cm(s.mimeType)??""));let a;for(;;){a=0n;for(let c=0;c<8;c++)a<<=8n,a|=BigInt(Math.floor(Math.random()*256));if(a!==0n&&!i.has(a))break}i.add(a),t.push({id:re.AttachedFile,data:[s.description!==void 0?{id:re.FileDescription,data:new Un(s.description)}:null,{id:re.FileName,data:new Un(o)},{id:re.FileMediaType,data:s.mimeType},{id:re.FileData,data:s.data},{id:re.FileUID,data:a}]})}for(let[s,o]of Object.entries(e.raw??{}))!(o instanceof Ho)||!/^\d+$/.test(s)||r.find(c=>c.mimeType===o.mimeType&&lm(c.data,o.data))||t.push({id:re.AttachedFile,data:[o.description!==void 0?{id:re.FileDescription,data:new Un(o.description)}:null,{id:re.FileName,data:new Un(o.name??"")},{id:re.FileMediaType,data:o.mimeType??""},{id:re.FileData,data:o.data},{id:re.FileUID,data:BigInt(s)}]});t.length!==0&&(this.attachmentsElement={id:re.Attachments,data:t})}createSegment(){this.createTracks(),this.maybeCreateTags(),this.maybeCreateAttachments(),this.maybeCreateSeekHead(!1);let e={id:re.Segment,size:this.format._options.appendOnly?-1:Kg,data:[this.seekHead,this.segmentInfo,this.tracksElement,this.attachmentsElement,this.tagsElement]};if(this.segment=e,this.format._options.onSegmentHeader&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(e),this.format._options.onSegmentHeader){let{data:t,start:i}=this.writer.stopTrackingWrites();this.format._options.onSegmentHeader(t,i)}}createCues(){this.cues={id:re.Cues,data:[]}}get segmentDataOffset(){return Y(this.segment),this.ebmlWriter.dataOffsets.get(this.segment)}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Rm({isWebM:this.format instanceof Dn,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,i){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;Zs(i,e.source._codec),Y(i),Y(i.decoderConfig),Y(i.decoderConfig.codedWidth!==void 0),Y(i.decoderConfig.codedHeight!==void 0);let s=i.decoderConfig.displayAspectWidth,o=i.decoderConfig.displayAspectHeight,a=s===void 0||o===void 0?null:Ns({num:s,den:o}),c={track:e,type:"video",info:{width:i.decoderConfig.codedWidth,height:i.decoderConfig.codedHeight,aspectRatio:a,decoderConfig:i.decoderConfig,alphaMode:e.metadata.canBeTransparent||(t?!!t.sideData.alpha:null)},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:i.decoderConfig.description??null};return e.source._codec==="vp9"?c.codecPrivate=new Uint8Array(Tg(c.info.decoderConfig.codec)):e.source._codec==="av1"?c.codecPrivate=new Uint8Array(Kc(c.info.decoderConfig.codec)):e.source._codec==="prores"&&(c.codecPrivate=Ft.encode(i.decoderConfig.codec)),this.trackDatas.push(c),this.trackDatas.sort((l,u)=>l.track.id-u.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),c}getAudioTrackData(e,t,i){let r=this.trackDatas.find(c=>c.track===e);if(r)return r;js(i,e.source._codec),Y(i),Y(i.decoderConfig);let s={...i.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let c=Gs(mr.tempFromBytes(t.data));if(!c)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let l,u=null;if(c.channelConfiguration===0){let h=c.crcCheck===null?gr:Ws,d=Vs(t.data.subarray(h));if(!d)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=d.programConfigElement,l=Wo(u)}else l=zs[c.channelConfiguration];s.description=Lc({objectType:c.objectType,outputSampleRate:ki[c.samplingFrequencyIndex],outputNumberOfChannels:l,programConfigElement:u}),o=!0}let a={track:e,type:"audio",info:{numberOfChannels:i.decoderConfig.numberOfChannels,sampleRate:i.decoderConfig.sampleRate,decoderConfig:s,requiresAdtsStripping:o,codecDelay:null},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:s.description??null};return this.trackDatas.push(a),this.trackDatas.sort((c,l)=>c.track.id-l.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let i=this.trackDatas.find(s=>s.track===e);if(i)return i;Jc(t),Y(t),Y(t.config);let r={track:e,type:"subtitle",info:{config:t.config},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:Ft.encode(t.config.description)};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,i);s.info.alphaMode??=!!t.sideData.alpha;let o=t.data;if(e.source._codec==="prores"){if(o.byteLength<8)throw new Error("ProRes packet too small, expected at least 8 bytes.");o=o.subarray(8)}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a);let c=t.timestamp,l=t.duration;e.metadata.frameRate!==void 0&&(c=Uc(c,e.metadata.frameRate),l=Uc(l,e.metadata.frameRate));let u=s.info.alphaMode?t.sideData.alpha??null:null,h=this.createInternalChunk(o,c,l,t.type,u);s.chunkQueue.push(h),await this.interleaveChunks()}finally{r()}}async addEncodedAudioPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,i),o=t.data;if(s.info.requiresAdtsStripping){let l=Gs(mr.tempFromBytes(o));if(!l)throw new Error("Expected ADTS frame, didn't get one.");let u=l.crcCheck===null?gr:Ws;if(o=o.subarray(u),l.channelConfiguration===0){let h=Vs(o);h&&(o=o.subarray(h.size))}}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a),s.info.codecDelay??=Math.max(-t.timestamp,0);let c=this.createInternalChunk(o,t.timestamp+s.info.codecDelay,t.duration,t.type);s.chunkQueue.push(c),await this.interleaveChunks()}finally{r()}}async addSubtitleCue(e,t,i){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,i);this.validateTimestamp(s.track,t.timestamp,!0);let o=t.text,a=Math.round(t.timestamp*1e3);Xs.lastIndex=0,o=o.replace(Xs,l=>{let h=vg(l.slice(1,-1))-a;return`<${Zc(h/1e3)}>`});let c;if(this.format instanceof Dn){let l=Ft.encode(`${t.identifier??""}
${t.settings??""}
${o}`);c=this.createInternalChunk(l,t.timestamp,t.duration,"key")}else{let l=Ft.encode(o),u=`${t.settings??""}
${t.identifier??""}
${t.notes??""}`;c=this.createInternalChunk(l,t.timestamp,t.duration,"key",u.trim()?Ft.encode(u):null)}s.chunkQueue.push(c),await this.interleaveChunks()}finally{r()}}async interleaveChunks(e=!1){if(!(!e&&!this.allTracksAreKnown())){e:for(;;){let t=null,i=1/0;for(let s of this.trackDatas){if(!e&&s.chunkQueue.length===0&&!this.closedTracks.has(s.track))break e;s.chunkQueue.length>0&&s.chunkQueue[0].timestamp<i&&(t=s,i=s.chunkQueue[0].timestamp)}if(!t)break;let r=t.chunkQueue.shift();this.addBlock(t,r)}e||await this.writer.flush()}}createInternalChunk(e,t,i,r,s=null){return{data:e,type:r,timestamp:t,duration:i,additions:s}}addBlock(e,t){this.segment||this.createSegment();let i=Math.round(1e3*t.timestamp),r=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let c=a.chunkQueue[0];return c?c.type==="key":this.closedTracks.has(a.track)}),s=!1;if(this.currentClusterStartMsTimestamp===null)s=!0;else{Y(this.currentClusterMaxMsTimestamp!==null);let a=i-this.currentClusterStartMsTimestamp;s=r&&i>this.currentClusterMaxMsTimestamp&&a>=1e3*(this.format._options.minimumClusterDuration??1)||a>LS}if(s&&this.startNewCluster(i),i-this.currentClusterStartMsTimestamp<DS){if(!this.warnedAboutTooNegativeTimestamp){let a=this.format instanceof Dn?"WebM":"Matroska";Bt._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${a}.`),this.warnedAboutTooNegativeTimestamp=!0}return}this.currentClusterBlocks.push({trackData:e,chunk:t,msTimestamp:i,previousMsTimestamp:e.lastWrittenMsTimestamp}),this.endTimestamp=Math.max(this.endTimestamp,i+Math.round(1e3*t.duration)),e.lastWrittenMsTimestamp=i,this.currentClusterMaxMsTimestamp=Math.max(this.currentClusterMaxMsTimestamp,i)}startNewCluster(e){this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster();let t=Math.max(0,e);this.currentClusterStartMsTimestamp=t,this.currentClusterMaxMsTimestamp=t}writeCurrentCluster(){Y(this.currentClusterStartMsTimestamp!==null);let e=this.currentClusterStartMsTimestamp,t=new Map,i=new Map;for(let u of this.currentClusterBlocks){u.chunk.type==="key"&&!t.has(u.trackData)&&t.set(u.trackData,u);let h=i.get(u.trackData);(!h||u.msTimestamp>=h.msTimestamp)&&i.set(u.trackData,u)}let r=new Map;for(let u of this.currentClusterBlocks)r.set(u,this.createBlockElement(u,e,i.get(u.trackData)===u));let s={id:re.Cluster,size:this.format._options.appendOnly?-1:OS,data:[{id:re.Timestamp,data:e},...r.values()]};if(this.format._options.onCluster&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(s),this.currentClusterBlocks=[],this.format._options.onCluster){let{data:u,start:h}=this.writer.stopTrackingWrites();this.format._options.onCluster(u,h,e/1e3)}let o=this.ebmlWriter.offsets.get(s)-this.segmentDataOffset,a=this.ebmlWriter.dataOffsets.get(s),c=new Map;for(let u of t.values())c.has(u.msTimestamp)||c.set(u.msTimestamp,[]),c.get(u.msTimestamp).push(u);let l=[...c.entries()].sort((u,h)=>u[0]-h[0]);for(let[u,h]of l)Y(this.cues),this.cues.data.push({id:re.CuePoint,data:[{id:re.CueTime,data:Math.max(0,u)},...h.map(d=>{let f=this.ebmlWriter.offsets.get(r.get(d));return{id:re.CueTrackPositions,data:[{id:re.CueTrack,data:d.trackData.track.id},{id:re.CueClusterPosition,data:o},{id:re.CueRelativePosition,data:f-a}]}})]})}createBlockElement(e,t,i){let{trackData:r,chunk:s,msTimestamp:o}=e,a=new Uint8Array(4),c=new DataView(a.buffer);c.setUint8(0,128|r.track.id),c.setInt16(1,o-t,!1);let l=Math.round(1e3*s.duration);return!!s.additions||r.type==="subtitle"||i&&l>0?{id:re.BlockGroup,data:[{id:re.Block,data:[a,s.data]},s.type==="delta"?{id:re.ReferenceBlock,data:new Hs(e.previousMsTimestamp-o)}:null,s.additions?{id:re.BlockAdditions,data:[{id:re.BlockMore,data:[{id:re.BlockAddID,data:1},{id:re.BlockAdditional,data:s.additions}]}]}:null,l>0?{id:re.BlockDuration,data:l}:null]}:(c.setUint8(3,+(s.type==="key")<<7),{id:re.SimpleBlock,data:[a,s.data]})}async onTrackClose(e){let t=await this.mutex.acquire();try{this.closedTracks.add(e),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveChunks()}finally{t()}}async finalize(){let e=await this.mutex.acquire();try{this.allTracksKnown.resolve();for(let t of this.trackDatas)this.closedTracks.add(t.track);if(this.segment||this.createSegment(),await this.interleaveChunks(!0),this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster(),Y(this.cues),this.ebmlWriter.writeEBML(this.cues),!this.format._options.appendOnly){let t=this.writer.getPos()-this.segmentDataOffset;this.writer.seek(this.ebmlWriter.offsets.get(this.segment)+4),this.ebmlWriter.writeVarInt(t,Kg);let i=Math.max(this.endTimestamp,0);this.segmentDuration.data=new Gr(i),this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)),this.ebmlWriter.writeEBML(this.segmentDuration),Y(this.seekHead),this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)),this.maybeCreateSeekHead(!0),this.ebmlWriter.writeEBML(this.seekHead)}}finally{e()}}};var jr=class{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}get requiresMaximumPacketCount(){return!1}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter(e=>ln.includes(e))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter(e=>pr.includes(e))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter(e=>di.includes(e))}_codecUnsupportedHint(e){return""}_isFragmentedIsobmff(){return!1}_withoutXingHeader(){return this}},to=class extends jr{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.fastStart!==void 0&&![!1,"in-memory","reserve","fragmented"].includes(e.fastStart))throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");if(e.minimumFragmentDuration!==void 0&&(!jh(e.minimumFragmentDuration)||e.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(e.onFtyp!==void 0&&typeof e.onFtyp!="function")throw new TypeError("options.onFtyp, when provided, must be a function.");if(e.onMoov!==void 0&&typeof e.onMoov!="function")throw new TypeError("options.onMoov, when provided, must be a function.");if(e.onMdat!==void 0&&typeof e.onMdat!="function")throw new TypeError("options.onMdat, when provided, must be a function.");if(e.onMoof!==void 0&&typeof e.onMoof!="function")throw new TypeError("options.onMoof, when provided, must be a function.");if(e.metadataFormat!==void 0&&!["mdir","mdta","udta","auto"].includes(e.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");super(),this._options=e}getSupportedTrackCounts(){return{video:{min:0,max:4294967295},audio:{min:0,max:4294967295},subtitle:{min:0,max:4294967295},total:{min:0,max:4294967295}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}get requiresMaximumPacketCount(){return this._options.fastStart==="reserve"}_createMuxer(e){return new el(e,this)}_isFragmentedIsobmff(){return this._options.fastStart==="fragmented"}},no=class extends to{constructor(e){super(e)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ln,...ea,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...di]}_codecUnsupportedHint(e){return new eo().getSupportedCodecs().includes(e)?" Switching to MOV will grant support for this codec.":""}},Qs=class extends to{constructor(e){super(e)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ln,...ea,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...di]}},eo=class extends to{constructor(e){super(e)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...ln,...pr]}_codecUnsupportedHint(e){return new no().getSupportedCodecs().includes(e)?" Switching to MP4 will grant support for this codec.":""}},ia=class extends jr{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.appendOnly!==void 0&&typeof e.appendOnly!="boolean")throw new TypeError("options.appendOnly, when provided, must be a boolean.");if(e.minimumClusterDuration!==void 0&&(!jh(e.minimumClusterDuration)||e.minimumClusterDuration<0))throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");if(e.onEbmlHeader!==void 0&&typeof e.onEbmlHeader!="function")throw new TypeError("options.onEbmlHeader, when provided, must be a function.");if(e.onSegmentHeader!==void 0&&typeof e.onSegmentHeader!="function")throw new TypeError("options.onSegmentHeader, when provided, must be a function.");if(e.onCluster!==void 0&&typeof e.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");super(),this._options=e}_createMuxer(e){return new tl(e,this)}get _name(){return"Matroska"}getSupportedTrackCounts(){return{video:{min:0,max:127},audio:{min:0,max:127},subtitle:{min:0,max:127},total:{min:0,max:127}}}get fileExtension(){return".mkv"}get mimeType(){return"video/x-matroska"}getSupportedCodecs(){return[...ln,...ea,...nn.filter(e=>!["pcm-s8","pcm-f32be","pcm-f64be","ulaw","alaw"].includes(e)),...di]}get supportsVideoTransformationMetadata(){return!1}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"prefer-non-negative"}},Dn=class extends ia{constructor(e){super(e)}getSupportedCodecs(){return[...ln.filter(e=>["vp8","vp9","av1"].includes(e)),...pr.filter(e=>["opus","vorbis"].includes(e)),...di]}get _name(){return"WebM"}get fileExtension(){return".webm"}get mimeType(){return"video/webm"}_codecUnsupportedHint(e){return new ia().getSupportedCodecs().includes(e)?" Switching to MKV will grant support for this codec.":""}};var Jg=["video","audio","subtitle"],io=class n{constructor(e,t,i,r,s){this.id=e,this.output=t,this.type=i,this.source=r,this.metadata=s}isVideoTrack(){return this.type==="video"}isAudioTrack(){return this.type==="audio"}isSubtitleTrack(){return this.type==="subtitle"}canBePairedWith(e){if(!(e instanceof n))throw new TypeError("other must be an OutputTrack.");if(this===e)return!1;let t=kc(this.metadata.group),i=kc(e.metadata.group);for(let r of t)if(this.type!==e.type&&i.some(a=>r===a)||i.some(a=>r._pairedGroups.has(a)))return!0;return!1}},nl=class extends io{constructor(e,t,i,r){super(e,t,"video",i,r)}},il=class extends io{constructor(e,t,i,r){super(e,t,"audio",i,r)}},rl=class extends io{constructor(e,t,i,r){super(e,t,"subtitle",i,r)}},ro=class n{constructor(){this._pairedGroups=new Set}pairWith(e){if(!(e instanceof n))throw new TypeError("other must be an OutputTrackGroup.");if(this===e)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(e),e._pairedGroups.add(this)}},Rd=n=>{if(!n||typeof n!="object")throw new TypeError("metadata must be an object.");if(n.languageCode!==void 0&&!nm(n.languageCode))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");if(n.name!==void 0&&typeof n.name!="string")throw new TypeError("metadata.name, when provided, must be a string.");if(n.disposition!==void 0&&ym(n.disposition),n.maximumPacketCount!==void 0&&(!Number.isInteger(n.maximumPacketCount)||n.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(n.bitrate!==void 0&&(!Number.isFinite(n.bitrate)||n.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(n.averageBitrate!==void 0&&(!Number.isFinite(n.averageBitrate)||n.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(n.group!==void 0&&!(n.group instanceof ro)&&(!Array.isArray(n.group)||n.group.some(e=>!(e instanceof ro))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")},ra=class extends cr{get target(){let e="Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";if(this._rootTargetPromise)throw new TypeError(e);let t=this._getRootTarget();if(Bn(t))throw t.catch(()=>{}),new TypeError(e);return t}constructor(e){if(super(),this.state="pending",this.defaultTrackGroup=new ro,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._targetsClosed=!1,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._canceled=lr(),this._finalizePromise=null,this._mutex=new ar,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!e||typeof e!="object")throw new TypeError("options must be an object.");if(!(e.format instanceof jr))throw new TypeError("options.format must be an OutputFormat.");if(!(e.target instanceof hn||e.target instanceof Zr))throw new TypeError("options.target must be a Target or a PathedTarget.");if(e.target instanceof hn&&this._rememberTarget(e.target),e.initTarget!==void 0&&!(e.initTarget instanceof hn)&&typeof e.initTarget!="function")throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=e.format,this._target=e.target,this._onFinalize=e.onFinalize??null,this._initTarget=e.initTarget??null,this._initTarget instanceof hn&&this._rememberTarget(this._initTarget),this._muxer=e.format._createMuxer(this)}_getTargetValidated(e){Y(this._target instanceof Zr);let t=this._target.getTarget(e),i=r=>{if(!(r instanceof hn))throw new TypeError("getTarget must return a Target.");return r};return Bn(t)?t.then(i):i(t)}async _getTarget(e){Y(this._target instanceof Zr);let t=await this._getTargetValidated(e);if(this._emit("target",{target:t,request:e,isRoot:e.isRoot}),this._targetsClosed)throw await t._close(),new Error(this.state==="canceled"?"Output has been canceled.":"Output has already been finalized.");return this._rememberTarget(t),t}_rememberTarget(e){this._unfinalizedTargets.add(e),e.on("finalized",()=>this._unfinalizedTargets.delete(e),{once:!0})}async _getInitTarget(){if(Y(this._initTarget!==null),this._initTarget instanceof hn)return this._initTarget;let e=await this._initTarget();if(!(e instanceof hn))throw new TypeError("initTarget must return or resolve to a Target.");return this._targetsClosed?await e._close():this._rememberTarget(e),e}_hasInitTarget(){return this._initTarget!==null}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof hn)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;let e={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},t=this._getTargetValidated(e),i=r=>(this._targetsClosed?r._close().catch(()=>{}):this._rememberTarget(r),this._emit("target",{target:r,request:e,isRoot:!0}),this._rootTarget=r,r);return Bn(t)?this._rootTargetPromise=t.then(i):i(t)}_getRootWriter(e){return this._rootWriterPromise??=(async()=>{let t=await this._getRootTarget(),i=new $r(t,typeof e=="boolean"?e:e(t));return i.start(),i})()}addVideoTrack(e,t={}){if(!(e instanceof $s))throw new TypeError("source must be a VideoSource.");if(Rd(t),t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError(`Invalid video rotation: ${t.rotation}. Has to be 0, 90, 180 or 270.`);if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("metadata.flip, when provided, must be a boolean.");if(t.transformationMatrix!==void 0&&(!Array.isArray(t.transformationMatrix)||t.transformationMatrix.length!==9||!t.transformationMatrix.every(r=>Number.isFinite(r))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(t.frameRate!==void 0&&(!Number.isFinite(t.frameRate)||t.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.frameRate}. Must be a positive number.`);if(t.hasOnlyKeyPackets!==void 0&&typeof t.hasOnlyKeyPackets!="boolean")throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(t.canBeTransparent!==void 0&&typeof t.canBeTransparent!="boolean")throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(t.decoderConfig!==void 0&&Zs({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof hr))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new nl(this.tracks.length+1,this,e,i))}addAudioTrack(e,t={}){if(!(e instanceof Ko))throw new TypeError("source must be an AudioSource.");if(Rd(t),t.decoderConfig!==void 0&&js({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof hr))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new il(this.tracks.length+1,this,e,i))}addSubtitleTrack(e,t={}){if(!(e instanceof Jo))throw new TypeError("source must be a SubtitleSource.");Rd(t);let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new rl(this.tracks.length+1,this,e,i))}setMetadataTags(e){if(gm(e),this.state!=="pending")throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=e}_addTrack(e){if(this.state!=="pending")throw new Error("Cannot add track after output has been started or canceled.");if(e.source._connectedTrack)throw new Error("Source is already used for a track.");let t=this.format.getSupportedTrackCounts(),i=this.tracks.reduce((o,a)=>o+(a.type===e.type?1:0),0),r=t[e.type].max;if(i===r)throw new Error(r===0?`${this.format._name} does not support ${e.type} tracks.`:`${this.format._name} does not support more than ${r} ${e.type} track${r===1?"":"s"}.`);let s=t.total.max;if(this.tracks.length===s)throw new Error(`${this.format._name} does not support more than ${s} track${s===1?"":"s"} in total.`);if(e.isVideoTrack()){let o=this.format.getSupportedVideoCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isAudioTrack()){let o=this.format.getSupportedAudioCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isSubtitleTrack()){let o=this.format.getSupportedSubtitleCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}return this.tracks.push(e),e.source._connectedTrack=e,e}hasEnoughTracks(){let e=this.format.getSupportedTrackCounts();for(let i of Jg){let r=this.tracks.reduce((o,a)=>o+(a.type===i?1:0),0),s=e[i].min;if(r<s)return!1}let t=e.total.min;return!(this.tracks.length<t)}async start(){let e=this.format.getSupportedTrackCounts();for(let i of Jg){let r=this.tracks.reduce((o,a)=>o+(a.type===i?1:0),0),s=e[i].min;if(r<s)throw new Error(s===e[i].max?`${this.format._name} requires exactly ${s} ${i} track${s===1?"":"s"}.`:`${this.format._name} requires at least ${s} ${i} track${s===1?"":"s"}.`)}let t=e.total.min;if(this.tracks.length<t)throw new Error(t===e.total.max?`${this.format._name} requires exactly ${t} track${t===1?"":"s"}.`:`${this.format._name} requires at least ${t} track${t===1?"":"s"}.`);if(this._cancelPromise||this.state==="canceled")throw new Error("Output has been canceled.");return this._startPromise?(Bt._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";let i=this._mutex.acquire();try{try{await this._muxer.start();let r=this.tracks.map(s=>s.source._start());await Promise.all(r)}finally{(await i)()}}catch(r){throw await this.cancel(),r}})()}getMimeType(){return Promise.race([this._muxer.getMimeType(),this._canceled.promise.then(()=>{throw new Error("Output has been canceled.")})])}async cancel(){if(this._cancelPromise||this.state==="canceled")return this._cancelPromise??void 0;if(this.state==="finalized"){Bt._warn("Output has already been finalized.");return}else if(this._finalizePromise)return this._finalizePromise.catch(()=>{});return this._cancelPromise=(async()=>{let e=await this._mutex.acquire();try{this.state="canceled",this._canceled.resolve();let t=this.tracks.map(i=>i.source._flushOrWaitForOngoingClose(!0).catch(()=>{}));await Promise.all(t),this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(i=>i._close().catch(()=>{}))),this._unfinalizedTargets.clear()}finally{e()}})()}async finalize(){if(this.state==="pending")throw new Error("Cannot finalize before starting.");if(this._cancelPromise||this.state==="canceled")throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Bt._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{let e=await this._mutex.acquire();try{this.state="finalizing";let t=this.tracks.map(i=>i.source._flushOrWaitForOngoingClose(!1));if(await Promise.all(t),await this._muxer.finalize(),this._rootWriterPromise){let i=await this._rootWriterPromise;i.finalized||(await i.flush(),await i.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(t){throw this.state="canceled",this._canceled.resolve(),t}finally{this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(t=>t._close().catch(()=>{}))),this._unfinalizedTargets.clear(),e()}})()}};var Qg=Symbol.for("mediabunny loaded");globalThis[Qg]&&Bt._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);globalThis[Qg]=!0;var sa=24,e0=5e6;async function Pd({width:n,height:e}){if(!globalThis.VideoEncoder||!globalThis.VideoFrame)return null;for(let t of["avc","vp9","vp8"])if(await ld(t,{width:n,height:e,bitrate:e0,frameRate:sa}))return{codec:t,extension:t==="avc"?"mp4":"webm"};return null}async function Id({canvas:n,duration:e,format:t,draw:i,signal:r}){let s=new Oi,o=new ra({target:s,format:t.codec==="avc"?new no:new Dn}),a=new jo(n,{codec:t.codec,bitrate:e0,keyFrameInterval:1});o.addVideoTrack(a,{frameRate:sa});let c=e*sa;try{await o.start();let l=performance.now();for(let u=0;u<c;u++){r.throwIfAborted();let h=u/sa;i(h),await a.add(h,1/sa),performance.now()-l>32&&(await new Promise(d=>setTimeout(d,0)),l=performance.now())}r.throwIfAborted(),await o.finalize()}catch(l){throw await o.cancel(),l}return r.throwIfAborted(),new Blob([s.buffer],{type:`video/${t.extension}`})}var yt=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function t0(n){let e=Math.max(0,Math.min(24,n)),t=e<4?0:e<8?1:e<14?2:3,i=.5*yt((e-8)/5)+.25*yt((e-16)/2.75)+.25*yt((e-20.25)/2.5);return{stage:t,time:e,weight:i,frame:8+8*i}}function n0(n,e){let t=Array.from({length:41},(o,a)=>{let c=(a-20)/20;return{value:c,surface:n(e,c).surface}}),i=t.slice(1).map(({surface:o},a)=>{let c=t[a].surface,l=0;for(let u=0;u<o.length;u++)l+=(o[u]-c[u])**2;return Math.sqrt(l/(o.length/3))}),r=Math.max(...i),s=r>0?i.indexOf(r):-1;return{axis:e,frames:t,shifts:i,peak:s,maximum:r}}var oa="#fff5df",yr="#90dfc9",sl="#ffcc81",zS="#06251f";function i0({canvas:n,sheet:e,render:t,labels:i,text:r,serif:s,mono:o,mesh:a},c){let{axis:l,frames:u,shifts:h,peak:d,maximum:f}=c,m=i[l],y=d<0?r("\u65E0\u4F4D\u79FB","No displacement"):u[d].value.toFixed(2)+" \u2192 "+u[d+1].value.toFixed(2),g=r("\u6700\u5927\u5F62\u53D8\u533A\u95F4","Peak interval")+"   "+y,p=r("\u6700\u5C0F / \u6700\u5927","Min / max")+"   "+Math.min(...h).toFixed(5)+" / "+f.toFixed(5),x=r("\u9759\u98CE  /  \u56FA\u5B9A\u673A\u4F4D  /  \u82B1\u671F 10.8 \u79D2","Still air  /  Locked camera  /  10.8 s");function w(b){let S=b.getContext("2d");function M(F,k,B,U,z){S.fillStyle=z,S.fillRect(F,k,B,U)}function A(F,k,B,U,z=oa,L=s,Z="left"){S.font="500 "+U+"px "+L,S.fillStyle=z,S.textAlign=Z,S.fillText(F,k,B)}function _(F,k,B,U){t(10.8,!1,!0,!1,F.surface),S.drawImage(n,k,B,U,U*9/16)}function C(F,k,B,U){S.save(),S.translate(k,B),S.scale(U,U),S.translate(-1230,-554),a(14,F.surface,S),S.restore()}function P(F,k,B,U,z){let L=B/h.length;M(F,k,B,2,"#5e8b79"),h.forEach((Z,K)=>{let $=f?U*Z/f:0;M(F+L*K+3,k-$,L-6,$,K===d?sl:"#559b88")});for(let Z=0;Z<=40;Z+=40/4)A(u[Z].value.toFixed(2),F+L*Z,k+42,29,yr,o,"center");if(z!==void 0){let Z=F+L*z;M(Z-2,k-U-12,4,U+13,oa),S.beginPath(),S.arc(Z,k-U-12,7,0,2*Math.PI),S.fill()}}return M(0,0,b.width,b.height,zS),{type:A,block:M,meadow:_,petal:C,chart:P}}function v(b){let S=u[b],{type:M,block:A,meadow:_,petal:C,chart:P}=w(e);M("PLANTCRAFT   /   "+r("\u53C2\u6570\u626B\u63CF","INPUT SWEEP"),54,65,30,yr,o),M(x,1249,65,29,yr,s,"right"),_(S,52,106,1200),M(m,1314,171,54),M(S.value.toFixed(2),1856,171,62,sl,o,"right"),A(1316,209,540,2,"#477264"),C(S,1585,483,.41),M(r("\u82B1\u74E3\u66F2\u9762","Petal mesh"),1314,760,34),M(String(b+1).padStart(2,"0")+" / "+u.length,1856,760,31,yr,o,"right"),A(52,822,1816,2,"#477264"),M(r("\u6BCF\u6B65\u5F62\u53D8","Step displacement"),52,881,40),M(r("\u8F93\u5165\u6B65\u957F 0.05 \xB7 \u9876\u70B9\u5747\u65B9\u6839\u4F4D\u79FB","Step 0.05 \xB7 RMS vertex shift"),52,934,30,yr),M(p,52,980,29,oa),M(g,52,1033,33,sl),P(664,995,1152,121,b)}function E(){let b=document.createElement("canvas");b.width=3840,b.height=1560;let{type:S,block:M,meadow:A,petal:_,chart:C}=w(b);S("PLANTCRAFT    /    "+r("\u53C2\u6570\u626B\u63CF","INPUT SWEEP"),80,88,40,yr,o),S(m,78,203,78),S(x,3760,196,45,yr,s,"right");for(let P=0;P<5;P++){let F=u[P*40/4],k=80+P*740;A(F,k,263,720),_(F,k+360,930,.34),S(F.value.toFixed(2),k+360,1200,54,oa,o,"center")}return M(80,1252,3680,2,"#477264"),S(g,80,1343,54,sl),S(r("\u8F93\u5165\u6BCF\u589E\u52A0 0.05\uFF0C\u6BD4\u8F83\u76F8\u90BB\u66F2\u9762\u7684\u9876\u70B9\u5747\u65B9\u6839\u4F4D\u79FB\u3002","RMS vertex displacement per 0.05 input step."),80,1420,42,oa),S(p,80,1492,40,yr),C(1330,1456,2360,137),b}return{frames:u,peak:d,peakText:g,draw:v,poster:E}}function Fd(n,e,t,i){let r=[...n],s=o=>Math.max(-1,Math.min(1,Math.round(o*100)/100));return r[e[0]]=s(t),r[e[1]]=s(i),r}function r0(n,e,t){let i=[...n];return n[1-e]===t&&(i[1-e]=n[e]),i[e]=t,i}var Bd=[[-.94,-.88],[-.64,-.63],[-.23,-.56],[.38,-.62],[.75,-.52],[.88,-.32],[.79,-.13],[.47,.01],[-.35,.08],[-.68,.2],[-.82,.44],[-.71,.66],[-.4,.81],[.02,.88],[.48,.83],[.93,.63]];function ol(n){let e=[],t=[],i=0;for(let[s,o]of n){if(![s,o].every(Number.isFinite))throw new RangeError("Invalid path point");let a=[s,o].map(l=>Math.max(-1,Math.min(1,l))),c=e.at(-1);if(c){let l=Math.hypot(a[0]-c[0],a[1]-c[1]);if(l<1e-6)continue;i+=l}e.push(a),t.push(i)}if(!i)return null;function r(s){if(s<=0)return e[0];if(s>=1)return e.at(-1);let o=s*i,a=0,c=e.length-1;for(;c-a>1;){let u=Math.floor((a+c)/2);t[u]<o?a=u:c=u}let l=(o-t[a])/(t[c]-t[a]);return e[a].map((u,h)=>u+(e[c][h]-u)*l)}return{vertices:e,at:r,length:i}}var Ni=12;function VS(n,e,t="sync",i=4){let r=t==="sync"?0:i,s=Array.from({length:tn},(a,c)=>{let l=c/(tn-1),u=t==="reverse"?1-l:t==="outward"?Math.abs(2*l-1):l;return Math.max(0,Math.min(1,(e-.5-r*u)/(Ni-1-r)))}),o=s[Math.floor(tn/2)];return{fraction:o,coordinates:n.at(o),progress:s,regions:r?s.map(n.at):null}}function s0({brush:n,studio:e,canvas:t,render:i,labels:r,axes:s,type:o,text:a,serif:c,mono:l,sample:u,project:h},d){let{vertices:f,coordinates:m,fraction:y,regions:g,progress:p}=d,x=new Map;function w(k){let B=k.join(",");return x.has(B)||x.set(B,u(...k)),x.get(B)}let{surface:v,point:E}=w(m),b=g?.map(k=>w(k).surface);if(i(10.8,!1,!0,!1,v,b),d.stage){n.drawImage(t,0,0,1920,1080);return}let S="#ffd28b",M="#94cfba",A="#fff3da",_=new Path2D;f.forEach((k,B)=>{let U=h(...k);B?_.lineTo(...U):_.moveTo(...U)}),n.lineJoin=n.lineCap="round",n.strokeStyle="#03241dc9",n.lineWidth=12,n.stroke(_),n.strokeStyle=S,n.lineWidth=5,n.stroke(_);function C(k,B,U){n.beginPath(),n.arc(...h(...k),B,0,Math.PI*2),n.fillStyle=U,n.fill()}C(f[0],9,M),C(f.at(-1),9,S),g?.forEach(k=>{C(k,9,"#073b32"),C(k,6,M)}),C(m,19,A),C(m,13,"#073b32"),C(m,7,S),o(n,g?a("\u4E5D\u533A\u82B1\u6D6A","Nine regions")+"   /   "+d.modeLabel:a("\u82B1\u578B\u6F14\u5316\u8F68\u8FF9","Morphology in motion"),1080,74,42,A),o(n,g?d.delay+" s":Math.round(y*100)+"%",1872,72,32,S,l,"right"),n.drawImage(t,1072,112,800,450);let P=g?p:[y],F=800/P.length;P.forEach((k,B)=>{let U=1072+B*F;n.fillStyle="#35584d",n.fillRect(U,579,F-6,7),n.fillStyle=!g||B===Math.floor(tn/2)?S:M,n.fillRect(U,579,(F-6)*k,7)}),e.paint(n,[v],1,416,1064,606,1),s.forEach((k,B)=>{let U=714+B*101;o(n,r[k],1510,U,37,A,c),o(n,E[k].toFixed(2),1860,U,44,S,l,"right"),n.fillStyle="#35584d",n.fillRect(1510,U+30,350,3),n.fillStyle=S,n.fillRect(1507+175*(1+E[k]),U+21,6,21)}),o(n,g?a("\u4E2D\u533A\u8FDB\u5EA6  ","Center  ")+Math.round(y*100)+"%":a("\u9759\u98CE  /  \u56FA\u5B9A\u673A\u4F4D","Still air  /  Fixed view"),1510,946,30,M)}function o0({sheet:n,text:e,panel:t,draw:i,leave:r,score:s}){let o=document.createElement("div");o.className="trace-controls trajectory-controls",o.innerHTML='<select data-mode aria-label="'+e("\u4F20\u64AD\u65B9\u5411","Direction")+'"><option value="sync">'+e("\u5168\u56ED\u540C\u6B65","Sync")+'</option><option value="forward">'+e("\u4ECE\u5DE6\u5411\u53F3","Left to right")+'</option><option value="reverse">'+e("\u4ECE\u53F3\u5411\u5DE6","Right to left")+'</option><option value="outward">'+e("\u4E2D\u5FC3\u6269\u6563","Outward")+'</option></select><select data-delay aria-label="'+e("\u9996\u672B\u533A\u65F6\u5DEE","Total delay")+'">'+[2,4,6].map(z=>'<option value="'+z+'">'+e("\u65F6\u5DEE ","Lag ")+z+" s</option>").join("")+'</select><button data-stage aria-pressed="false">'+e("\u7EAF\u82B1\u6D77","Meadow only")+'</button><button data-run></button><input type="range" min="0" max="'+Ni+'" step="0.01" aria-label="'+e("\u8F68\u8FF9\u8FDB\u5EA6","Path time")+'"><output></output><button data-example>'+e("\u793A\u4F8B\u8F68\u8FF9","Example")+"</button><button data-exit>"+e("\u8FD4\u56DE\u56FE\u8C31","Back to map")+"</button><button data-movie disabled>"+e("\u5BFC\u51FA\u8F68\u8FF9","Save path film")+"</button>",t.append(o),o.oninput=z=>z.stopPropagation(),o.onkeydown=z=>z.stopPropagation();let a=o.querySelector("input"),c=o.querySelector("output"),l=o.querySelector("[data-run]"),u=o.querySelector("[data-example]"),h=o.querySelector("[data-movie]"),d=o.querySelector("[data-exit]"),f=new AbortController,m=t.querySelector("#playback");t.addEventListener("replay",P,{signal:f.signal});let y=o.querySelector("[data-mode]"),g=o.querySelector("[data-delay]"),p=o.querySelector("[data-stage]");y.value=s.mode,g.value=String(s.delay),g.disabled=y.value==="sync";let x=s.route??ol(Bd),w,v=s.seconds??0,E=0,b=0,S,M,A=!1,_=t.querySelector(".spray-head strong"),C=_.textContent;function P(){cancelAnimationFrame(E),E=0,l.textContent=v>=Ni?e("\u91CD\u64AD","Replay"):e("\u64AD\u653E\u8F68\u8FF9","Play path")}function F(z){v=Math.min(Ni,z),a.valueAsNumber=v,c.textContent=v.toFixed(1)+" / "+Ni+" s",i({vertices:x.vertices,...VS(x,v,y.value,Number(g.value)),stage:A,delay:g.value,modeLabel:y.selectedOptions[0].textContent})}function k(){if(S||w)return;if(E)return P();v>=Ni&&(v=0);let z=performance.now()-v*1e3;function L(Z){F(Math.max(0,(Z-z)/1e3)),v>=Ni?P():E=requestAnimationFrame(L)}l.textContent=e("\u6682\u505C\u8F68\u8FF9","Pause path"),E=requestAnimationFrame(L)}function B(z){m&&(m.disabled=z),a.disabled=u.disabled=l.disabled=d.disabled=z,p.disabled=y.disabled=z,g.disabled=z||y.value==="sync",h.disabled=!M||!!w}function U(z,L){if(!(S||A)&&(z==="pointerdown"&&(P(),w=[],B(!0)),!!w)){if(L){let Z=w.at(-1);(!Z||Z.some((K,$)=>K!==L[$]))&&w.push(L)}if(z==="pointerup"||z==="pointercancel"||z==="lostpointercapture"){cancelAnimationFrame(b),b=0;let Z=z==="pointerup"&&ol(w);w=null,B(!1),Z&&(x=Z),F(Z?0:v),P(),Z||(c.textContent=e("\u8BF7\u62D6\u52A8\u753B\u7EBF","Drag to draw"))}else b||(b=requestAnimationFrame(()=>{b=0,i({vertices:w,coordinates:w.at(-1),fraction:0})}))}}return l.onclick=k,y.onchange=g.onchange=()=>{P(),g.disabled=y.value==="sync",F(v)},p.onclick=()=>{A=!A,p.setAttribute("aria-pressed",String(A)),p.textContent=A?e("\u770B\u56FE\u8C31","Show map"):e("\u7EAF\u82B1\u6D77","Meadow only"),_.textContent=A?e("\u795E\u7ECF\u82B1\u6D77 \xB7 12 \u79D2","Neural Meadow \xB7 12 s"):C,n.classList.toggle("meadow-only",A),n.setAttribute("aria-label",_.textContent),F(v)},a.oninput=()=>{F(a.valueAsNumber),P()},u.onclick=()=>{x=ol(Bd),F(0),P()},d.onclick=r,document.addEventListener("visibilitychange",()=>{document.hidden&&P()},{signal:f.signal}),Pd(n).catch(()=>null).then(z=>{f.signal.aborted||(M=z,h.disabled=!M||!!w,h.textContent=M?e("\u5BFC\u51FA\u8F68\u8FF9","Save path film")+" \xB7 "+M.extension.toUpperCase():e("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5BFC\u51FA","Encoding unavailable"))}),h.onclick=async()=>{if(S)return S.abort();P();let z=v,L=h.textContent;S=new AbortController;let{signal:Z}=S;B(!0),h.textContent=e("\u53D6\u6D88\u5BFC\u51FA","Cancel");let K=!1;try{let $=await Id({canvas:n,duration:Ni,format:M,signal:Z,draw(N){F(N),c.textContent=Math.floor(N/Ni*100)+"%"}});Z.throwIfAborted();let ie=document.createElement("a"),he=y.value==="sync"?"Trajectory":"Ensemble-"+y.value+"-"+g.value+"s";ie.download="PlantCraft-"+he+(A?"-Meadow":"")+"."+M.extension,ie.href=URL.createObjectURL($),ie.click(),setTimeout(()=>URL.revokeObjectURL(ie.href),3e4)}catch($){K=!Z.aborted,K&&console.error($)}finally{S=null,f.signal.aborted||(B(!1),h.textContent=L,F(z),P(),K&&(c.textContent=e("\u5BFC\u51FA\u5931\u8D25","Export failed")))}},F(v),P(),l.focus({preventScroll:!0}),{stroke:U,dispose(){m&&(m.disabled=!1),Object.assign(s,{route:x,mode:y.value,delay:Number(g.value),seconds:v}),n.classList.remove("meadow-only"),f.abort(),S?.abort(),P(),cancelAnimationFrame(b),o.remove()}}}var c0="#06251f",Ud="#fff3da",al="#94cfba",cl="#ffd28b",aa=[-1,-.5,0,.5,1],xr=124,wr=106,Kr=174,ll=aa.length*Kr;function HS(n,e,t,i,r){let s=Fd(e,t,i,r);return{point:s,surface:Xn(n,s)}}function WS(n,e){return[(n-xr)/Kr/2-1.25,1.25-(e-wr)/Kr/2]}function l0({renderer:n,model:e,plain:t,petals:i,gold:r,matrix:s,stamp:o,stampHead:a}){let c=new Fi;c.background=new ge(c0);let l=new Pn(16772057,2.65);l.position.set(-3,6,3);let u=new Pn(16759194,1.45);u.position.set(2,2,-4),c.add(l,u,new Ui(16775142,6832443,1.38));let h=new Gn(-1.19,1.19,1.19,-1.19,.01,20);h.position.set(0,5.6,5),h.lookAt(0,.12,0);let d=[];function f(x,w,v){let E=new Dt(x,w,v);return E.frustumCulled=!1,E.count=0,c.add(E),d.push(E),E}let m={across:0,height:0,ground:0,depth:0,size:1,turn:.34},y=Us(e),g=f(y,i,16);a(m,f(new cn(1,24,14),t,1),f(Bs(),r,oi)),ks(s,m,"double",x=>o(g,x?16755848:15160937));function p(x,w,v,E,b,S,M){let A=n.domElement,_=A.width,C=A.height,P=E*M,F=v*P,k=F>Math.min(_,C);try{k&&n.setSize(F,F,!1),n.setScissorTest(!0),w.forEach((B,U)=>{let z=U%v*P,L=F-P*(1+Math.floor(U/v));n.setViewport(z,L,P,P),n.setScissor(z,L,P,P),Yn(y,B),n.render(c,h)}),x.drawImage(A,0,A.height-F,F,F,b,S,v*E,v*E)}finally{n.setScissorTest(!1),k&&n.setSize(_,C,!1),n.setViewport(0,0,_,C)}}return{paint:p,dispose(){for(let x of d)x.geometry.dispose(),x.dispose()}}}function a0(n){let e=document.createElement("canvas");return e.width=1920*n,e.height=1080*n,e}function GS({model:n,trace:e,studio:t,labels:i,text:r,mono:s,serif:o,sheet:a,canvas:c,render:l}){let u=a0(1),h,d,f=(v,E)=>HS(n,e.inputs,h,v,E);function m(v,E,b,S,M,A=Ud,_=o,C="left"){v.textAlign=C,v.fillStyle=A,v.font="500 "+M+"px "+_,v.fillText(E,b,S)}function y(v,E){let b=v.getContext("2d");b.save(),b.scale(E,E),b.fillStyle=c0,b.fillRect(0,0,1920,1080),t.paint(b,d,aa.length,Kr,xr,wr,E),m(b,"PLANTCRAFT   /   "+r("\u4E8C\u7EF4\u82B1\u578B\u56FE\u8C31","MORPHOLOGY MAP"),50,63,29,al,s),m(b,i[h[1]]+" \u2191     "+i[h[0]]+" \u2192",982,65,33,Ud,o,"right"),aa.forEach((S,M)=>{let A=(M+.5)*Kr;m(b,S.toFixed(1),xr+A,1024,27,al,s,"center"),m(b,(-S).toFixed(1),105,wr+A+10,27,al,s,"right")}),b.fillStyle="#35584d",b.fillRect(1032,44,2,986),b.fillRect(46,89,946,2),b.fillRect(46,976,946,2),b.restore()}function g(v){h=v,d=aa.flatMap(E=>aa.map(b=>f(b,-E).surface)),y(u,1)}let p=(v,E)=>[xr+Kr*(2.5+2*v),wr+Kr*(2.5-2*E)];function x(v){let E=a.getContext("2d");E.save(),E.drawImage(u,0,0),s0({brush:E,studio:t,canvas:c,render:l,labels:i,axes:h,type:m,text:r,mono:s,serif:o,sample:f,project:p},v),E.restore()}function w(v,E=!1){let b=E?2:1,S=E?a0(b):a,M=S.getContext("2d");E?y(S,b):M.drawImage(u,0,0),M.save(),M.scale(b,b);let[A,_]=h.map(B=>v[B]),[C,P]=p(A,_);M.strokeStyle="#ffda9777",M.lineWidth=2,M.beginPath(),M.moveTo(xr,P),M.lineTo(xr+ll,P),M.moveTo(C,wr),M.lineTo(C,wr+ll),M.stroke(),M.strokeStyle=cl,M.lineWidth=4,M.beginPath(),M.arc(C,P,16,0,Math.PI*2),M.stroke(),M.fillStyle=cl,M.beginPath(),M.arc(C,P,5,0,Math.PI*2),M.fill(),m(M,i[h[0]]+"   "+A.toFixed(2),1100,98,49,cl),m(M,i[h[1]]+"   "+_.toFixed(2),1848,98,49,cl,o,"right"),t.paint(M,[f(A,_).surface],1,778,1086,132,b);let F=i.flatMap((B,U)=>h.includes(U)?[]:[B+"  "+v[U].toFixed(3)]);m(M,r("\u56FA\u5B9A","Fixed")+"    "+F.join("     \xB7     "),1475,945,33,al,o,"center");let k=E?r("\u91CD\u74E3\u82B1\u51A0  /  \u5916\u5C42 9 \u74E3\uFF0C\u5185\u5C42 7 \u74E3","Double corolla  /  9 outer + 7 inner petals"):r("\u5728\u56FE\u4E0A\u62D6\u52A8\uFF0C\u6216\u7528\u65B9\u5411\u952E\u5FAE\u8C03","Drag on the map or use the arrow keys");return m(M,k,1475,1022,32,Ud,o,"center"),M.restore(),S}return{setAxes:g,draw:w,trajectory:x}}function u0(n,e,t,i=!1){let r={mode:i?"forward":"sync",delay:4},{labels:s,trace:o,text:a,sheet:c,createStudio:l}=n,u=l(),h=GS({...n,studio:u}),d=document.createElement("div");d.className="trace-controls matrix-controls";let f=s.map(B=>"<option>"+B+"</option>").join("");d.innerHTML=[a("\u6A2A\u8F74","Across"),a("\u7EB5\u8F74","Up")].map(B=>"<label>"+B+" <select>"+f+"</select></label>").join("")+"<output></output><button data-origin>"+a("\u56DE\u5230\u4E2D\u5FC3","Center")+"</button><button data-path>"+a("\u753B\u8F68\u8FF9","Draw path")+"</button><button data-back>"+a("\u8FD4\u56DE\u8C03\u53C2","Back to input")+"</button><button data-png>"+a("\u5BFC\u51FA\u56FE\u8C31","Save map")+"</button>",e.append(d);let m=[...d.querySelectorAll("select")],y=d.querySelector("output"),g=[0,3],p,x=0,w,v=new AbortController,E=(B,U)=>c.addEventListener(B,U,{signal:v.signal});function b(){x=0,h.draw(p)}function S(B,U){p=Fd(o.inputs,g,B,U),y.textContent=g.map(z=>s[z]+" "+p[z].toFixed(2)).join("  \xB7  "),x||(x=requestAnimationFrame(b))}function M(B){g=B,m.forEach((U,z)=>U.selectedIndex=g[z]),h.setAxes(g),S(0,0)}d.oninput=B=>B.stopPropagation(),d.onkeydown=B=>B.stopPropagation(),m.forEach((B,U)=>B.onchange=()=>M(r0(g,U,B.selectedIndex))),c.tabIndex=0,c.classList.add("matrix-active"),c.setAttribute("aria-label",a("\u4E8C\u7EF4\u82B1\u578B\u56FE\u8C31\uFF0C\u4F7F\u7528\u65B9\u5411\u952E\u79FB\u52A8\uFF0CHome \u56DE\u5230\u4E2D\u5FC3","Morphology map. Use arrows to move, Home to center."));let A=d.querySelector("[data-path]");i&&(d.querySelector("[data-back]").hidden=!0);let _=e.querySelector(".spray-head strong"),C=_.textContent,P=c.getAttribute("aria-label");function F(){w.dispose(),w=null,d.hidden=!1,_.textContent=C,c.setAttribute("aria-label",P),b(),A.focus({preventScroll:!0})}A.onclick=()=>{cancelAnimationFrame(x),x=0,d.hidden=!0,_.textContent=a("\u5728\u5DE6\u56FE\u753B\u4E00\u7B14 \xB7 12 \u79D2","Draw on the left \xB7 12 s"),c.setAttribute("aria-label",_.textContent),w=o0({sheet:c,panel:e,text:a,draw:h.trajectory,leave:F,score:r})};function k(B){if(!B.isPrimary)return;let U=c.getBoundingClientRect(),z=(B.clientX-U.left)*c.width/U.width,L=(B.clientY-U.top)*c.height/U.height;if(B.type==="pointerdown"){if(!B.isPrimary||B.button!==0||z<xr||z>xr+ll||L<wr||L>wr+ll)return;c.focus({preventScroll:!0}),c.setPointerCapture(B.pointerId)}else if(!c.hasPointerCapture(B.pointerId))return;let Z=WS(z,L);w?w.stroke(B.type,Z.map(K=>Math.max(-1,Math.min(1,K)))):S(...Z)}E("pointerdown",k),E("pointermove",k),E("pointerup",k);for(let B of["pointercancel","lostpointercapture"])E(B,U=>{U.isPrimary&&w?.stroke(B)});return E("keydown",B=>{if(w)return;let U=B.shiftKey?.5:.01,z={ArrowLeft:[-U,0],ArrowRight:[U,0],ArrowUp:[0,U],ArrowDown:[0,-U]}[B.key];!z&&B.key!=="Home"||(B.preventDefault(),B.stopPropagation(),z?S(p[g[0]]+z[0],p[g[1]]+z[1]):S(0,0))}),d.querySelector("[data-origin]").onclick=()=>{S(0,0),c.focus({preventScroll:!0})},d.querySelector("[data-back]").onclick=t,d.querySelector("[data-png]").onclick=()=>{h.draw(p,!0).toBlob(B=>{if(!B){y.textContent=a("\u5BFC\u51FA\u5931\u8D25","Export failed");return}let U=document.createElement("a");U.download="PlantCraft-Matrix.png",U.href=URL.createObjectURL(B),U.click(),setTimeout(()=>URL.revokeObjectURL(U.href),3e4)})},M(g),i?A.onclick():c.focus({preventScroll:!0}),()=>{v.abort(),w?.dispose(),_.textContent=C,cancelAnimationFrame(x),c.classList.remove("matrix-active"),c.removeAttribute("tabindex"),c.removeAttribute("aria-label"),d.remove(),u.dispose()}}function h0(n){let{canvas:e,sheet:t,trace:i,render:r,labels:s,text:o,serif:a,mono:c,mesh:l,predict:u}=n,h=t.getContext("2d"),d="#ffce86",f="#89dccc",m="#fff5df",y=document.createElement("canvas");y.width=888,y.height=500;let g=y.getContext("2d"),p=!1,x=Math.max(1e-5,...i.scores.map(Math.abs));function w(S,M,A,_,C=m,P=a){h.font="500 "+_+"px "+P,h.fillStyle=C,h.fillText(S,M,A)}function v(S,M,A,_,C){let P=_?o("\u539F\u59CB","Reference"):o("\u8C03\u6574\u540E","Adjusted");w(P,M,135,48),w(s[A]+"   "+S.inputs[A].toFixed(3),M+426,133,39,_?f:d),p||(r(10.8,!1,!0,!1,i.surface),g.drawImage(e,0,0,888,500),p=!0),S===i?h.drawImage(y,M,167):(r(10.8,!1,!0,!1,S.surface),h.drawImage(e,M,167,888,500)),h.save(),h.translate(M+156,840),h.scale(.21,.21),h.translate(-1230,-554),l(14,S.surface),h.restore(),S.hidden.forEach((F,k)=>{let B=[10,8,6][k],U=M+[332,467,578][k];F.forEach((z,L)=>{h.fillStyle=z<0?f:d,h.globalAlpha=.12+.88*Math.abs(z),h.fillRect(U+L%B*12,726+Math.floor(L/B)*12,10,10)}),h.globalAlpha=1}),h.fillStyle="#689789",h.fillRect(M+698,820,190,2),S.scores.forEach((F,k)=>{h.fillStyle=F<0?f:d,h.fillRect(M+699+k*9.5,821,7,-92*F/C)}),h.textAlign="center",w(o("\u82B1\u74E3\u66F2\u9762","Petal surface"),M+147,982,32),w(o("\u9690\u85CF\u5C42\u6FC0\u6D3B","Hidden layers"),M+491,982,32),w(o("20 \u4E2A\u7CFB\u6570","20 scores"),M+793,982,32),h.textAlign="left"}let E=S=>i0(n,n0(u,S)),b=(S,M,A)=>u0(n,S,M,A);return{labels:s,values:i.inputs.slice(0,4),sweep:E,matrix:b,draw(S,M){let A=M===i.inputs[S]?i:u(S,M),_=Math.max(x,...A.scores.map(Math.abs));h.fillStyle="#082b24",h.fillRect(0,0,1920,1080),w("PLANTCRAFT    /    "+o("\u5355\u53C2\u6570\u5BF9\u7167","ONE INPUT"),48,58,28,f,c),w(o("\u56FA\u5B9A\u673A\u4F4D \xB7 \u9759\u98CE \xB7 10.8 \u79D2","Fixed camera \xB7 Still air \xB7 10.8 s"),984,58,29,f),v(i,48,S,!0,_),v(A,984,S,!1,_),w(o("\u91D1\u8272\u4E3A\u6B63\uFF0C\u9752\u8272\u4E3A\u8D1F\u3002\u8272\u5757\u8D8A\u4EAE\uFF0C\u6FC0\u6D3B\u503C\u7684\u7EDD\u5BF9\u503C\u8D8A\u5927\u3002","Gold: positive. Teal: negative. Brighter cells indicate larger absolute activations."),48,1052,29,"#b8d4c7")}}}var gi="#103e32",Sn="#aa4828",ul="#567061",ca="#f6f3e9";function d0({context:n,canvas:e,reference:t,camera:i,stems:r,frame:s,slot:o,round:a,overview:c,timing:l,text:u,serif:h,mono:d}){let f=u(["\u65E9\u82B1","\u6807\u51C6","\u665A\u82B1"],["Early","Standard","Late"])[l.preset+1];function m(G,ne,ye,xe,Ae=gi,Be=h,ze="left"){n.fillStyle=Ae,n.font="500 "+xe+"px "+Be,n.textAlign=ze,n.fillText(G,ne,ye)}function y(G,ne,ye){n.beginPath();for(let[xe,Ae]of G)n.lineTo(xe,Ae);n.strokeStyle=ne,n.lineWidth=ye,n.lineJoin="round",n.stroke()}function g([G,ne],ye,xe){n.fillStyle=xe,n.beginPath(),n.arc(G,ne,ye,0,Math.PI*2),n.fill()}let p=G=>{let ne=G.clone().project(i);return[800+720*ne.x,963-720*ne.y]};if(m("PLANTCRAFT    /    GNN",96,100,36,Sn,d),y([[1560,88],[1560,1712]],"#bfc5b4",2),c)return Yp({context:n,canvas:e,stems:r,timing:l,frame:s,round:a,period:f,text:u,serif:h,mono:d,project:p,label:m,line:y,dot:g});let x=l.predict(r.length-1,l.preset,!0),{paths:w,flowers:v}=a?l.predict(r.length-1,l.preset,!0,{slot:o,round:a}):x,E=x.flowers[o].opening,b=Math.round(E[s]*100)+"%",S=w[o],M=v[o].opening,A=r[o+1],_=u(["\u4E0B\u679D","\u4E2D\u679D","\u4E0A\u679D"],["Lower","Middle","Upper"])[o],C=Math.round(M[s]*100)+"%",P=p(r[0].start.clone().lerp(A.start,.26)),F=p(A.start),k=p(A.start.clone().lerp(A.end,.47)),B=p(A.end),U=a?[]:[[P,F,k],[k,B]];if(a){let G=a===1?u("\u7B2C\u4E00\u8F6E\uFF1A\u4E3B\u830E \u2192 \u4FA7\u679D","Round 1: Stem \u2192 branch"):u("\u7B2C\u4E8C\u8F6E\uFF1A\u4FA7\u679D \u2192 \u4FA7\u82B1","Round 2: Branch \u2192 flower");m(u("\u5173\u95ED\u4E00\u6761\u6D88\u606F","One message disabled"),96,207,82),m(G,96,294,49,Sn);let ne=[B[0]-80,B[1]-243];for(let[ye,xe]of[t,e].entries()){let Ae=431+ye*737,Be=ye?Sn:gi;n.drawImage(xe,Ae-360,329,720,720),n.beginPath(),n.arc(Ae-360+ne[0]/2,329+ne[1]/2-24,84,0,Math.PI*2),n.lineWidth=10,n.strokeStyle=ca,n.stroke(),n.lineWidth=5,n.strokeStyle=Be,n.stroke(),n.save(),n.beginPath(),n.arc(Ae,1278,218,0,Math.PI*2),n.clip(),n.drawImage(xe,ne[0]-205,ne[1]-253,410,410,Ae-218,1060,436,436),n.restore(),n.lineWidth=3,n.strokeStyle=Be,n.stroke(),m(ye?u("\u6D88\u606F\u5173\u95ED","Disabled"):u("\u6B63\u5E38\u4F20\u9012","Original"),Ae,1590,50,Be,h,"center"),m(ye?C:b,Ae,1710,94,Be,h,"center")}}else{n.drawImage(e,80,243,1440,1440),m(u("\u4FA7\u82B1\u4F55\u65F6\u5F00\u653E\uFF1F","When does a side flower open?"),96,212,86);for(let[G,ne]of U.entries())y(ne,ca,25),y(ne,G===0?gi:Sn,13);for(let[G,ne]of[P,k,B].entries())g(ne,33,ca),g(ne,28,G===2?Sn:gi),m(String(G+1),ne[0],ne[1]+12,36,ca,d,"center");m(u("1  \u4E3B\u830E     \u2192     2  \u4FA7\u679D     \u2192     3  \u4FA7\u82B1","1  Stem     \u2192     2  Branch     \u2192     3  Flower"),800,1700,46,gi,h,"center")}let z=1680,L=3090,Z=L-z;m(_+"   /   "+f,z,151,66),m(u("\u751F\u957F\u5E27  ","FRAME  ")+String(s+1).padStart(2,"0")+" / "+M.length,L,143,40,Sn,d,"right"),y([[z,215],[L,215]],"#bfc5b4",2);let K=x.paths[o],$=Math.max(.001,...K.stem,...K.branch,...S.stem,...S.branch);function ie(G,ne,ye,xe,Ae,Be){m(ye,z,ne,51,xe),m(Be?u("\u5DF2\u7F6E\u96F6","ZEROED"):G.length+u(" \u7EF4"," D"),L,ne,37,Be?Sn:ul,d,"right");let ze=Z/G.length;function V(Ct,qe){n.fillStyle=qe,Ct.forEach((Ke,Fe)=>{let it=Ke/$*146;n.fillRect(z+ze*Fe,ne+192-it,ze*.76,it)})}a&&V(Ae,"#b5bcaf"),V(G,xe),y([[z,ne+193],[L,ne+193]],"#bfc5b4",2)}ie(S.stem,325,u("\u7B2C\u4E00\u8F6E   \u4E3B\u830E\u4F20\u7ED9\u4FA7\u679D","Round 1   Stem to branch"),gi,K.stem,a===1),ie(S.branch,643,u("\u7B2C\u4E8C\u8F6E   \u4FA7\u679D\u4F20\u7ED9\u4FA7\u82B1","Round 2   Branch to flower"),Sn,K.branch,a===2),m(a?u("\u7070\u8272\u4E3A\u539F\u5411\u91CF\u3002\u53EA\u5C06\u6240\u9009\u679D\u4F4D\u8FD9\u4E00\u8F6E\u7684\u7236\u8282\u70B9\u6D88\u606F\u7F6E\u96F6\u3002","Gray: original vector. Only the chosen incoming message is zeroed."):u("\u6BCF\u6761\u7AD6\u7EBF\u5BF9\u5E94\u7236\u8282\u70B9\u5411\u91CF\u7684\u4E00\u7EF4\uFF0C\u4E24\u56FE\u5171\u7528\u540C\u4E00\u523B\u5EA6\u3002","Each bar is one parent feature. Both rows use the same scale."),z,935,37,ul),m(u("\u4FA7\u82B1\u5F00\u653E\u5EA6","Flower opening"),z,1130,60);let he=a?b+" \u2192 "+C:C;m(he,L,1130,a?84:110,Sn,h,"right");let N=G=>Array.from(G,(ne,ye)=>[z+Z*ye/(G.length-1),1544-ne*302]),X=N(M);for(let G of[1242,1393,1544])y([[z,G],[L,G]],"#c8cdbf",2);if(a){let G=N(E);n.setLineDash([22,14]),y(G,gi,8),n.setLineDash([]),g(G[s],17,gi)}y(X,a?Sn:gi,8);for(let G of X)g(G,10,a?Sn:gi);let te=X[s];y([[te[0],1550],[te[0],te[1]]],Sn,4),g(te,25,ca),g(te,18,Sn);for(let G of[0,3,7,11,15])m(String(G+1).padStart(2,"0"),X[G][0],1610,32,ul,d,"center");return m(a?u("\u7EFF\u865A\u7EBF\uFF1A\u6B63\u5E38\u4F20\u9012\u3000\u3000\u6A59\u5B9E\u7EBF\uFF1A\u5173\u95ED\u6D88\u606F\u540E\u91CD\u65B0\u63A8\u7406","Green dashed: original     Orange: message disabled"):u("\u82B1\u671F\u6761\u4EF6\u8F93\u5165\u4FA7\u82B1\u8282\u70B9\u3002\u66F2\u7EBF\u663E\u793A\u7EA6\u675F\u540E\u7684\u6A21\u578B\u8F93\u51FA\u3002","The flower receives the timing preset. Curve shown after constraints."),z,1710,37,ul),{segments:U,description:_+" \xB7 "+f+" \xB7 "+u("\u7B2C "+(s+1)+" \u5E27\uFF0C\u5F00\u653E\u5EA6 ","Frame "+(s+1)+", opening ")+he}}function kd({renderer:n,model:e,canvas:t,frames:i,text:r,plain:s,silk:o,petals:a,gold:c,matrix:l,stamp:u,stampHead:h,timing:d,comparison:f,inspection:m}){let y=f==="timing",g=y||f==="stages"||!!m,p=document.createElement("canvas");p.width=3200,p.height=1800;let x=p.getContext("2d"),w=getComputedStyle(t).getPropertyValue("--serif"),v=getComputedStyle(t).getPropertyValue("--mono"),E=y?r(["\u65E9\u82B1","\u6807\u51C6","\u665A\u82B1"],["Early","Standard","Late"]):g?r(["\u8D77\u70B9","\u4E2D\u70B9","\u7EC8\u70B9"],["Start","Midpoint","End"]):r(["\u91CD\u74E3","\u676F\u72B6","\u653E\u5C04","\u7EC6\u957F"],["Double","Cup","Ray","Slender"]),b=r(["\u5375\u5F62\u53F6 \xB7 \u4E09\u4FA7\u679D","\u57FA\u751F\u5E26\u72B6\u53F6 \xB7 \u72EC\u830E","\u5BF9\u751F\u9614\u53F6 \xB7 \u53CC\u4FA7\u679D","\u7A84\u53F6 \xB7 \u4E94\u4FA7\u679D"],["Ovate \xB7 3 branches","Basal straps \xB7 single stem","Opposite \xB7 2 branches","Narrow \xB7 5 branches"]),S=la({model:e,canvas:t,plain:s,silk:o,petals:a,gold:c,matrix:l,stamp:u,stampHead:h,sequence:g}),{scene:M,camera:A,grid:_,specimens:C,foliage:P,shoots:F,stems:k}=S,B=t.width;try{if(x.fillStyle="#f6f3e9",x.fillRect(0,0,p.width,p.height),m){let K=function(ie){P.animate(()=>L,ie,()=>Z,ie),n.render(M,A)},{surface:z,weight:L}=i[0];Yn(_,z);let Z=$n(z);K(d);let $;return m.round&&!m.overview&&($=document.createElement("canvas"),$.width=t.width,$.height=t.height,$.getContext("2d").drawImage(t,0,0),K({...d,predict:(he,N)=>d.predict(he,N,!1,m)})),{paper:p,...d0({context:x,canvas:t,reference:$,camera:A,stems:k,timing:d,text:r,serif:w,mono:v,...m})}}x.fillStyle="#113e32",x.font="600 83px "+w;let U=y?r("\u540C\u4E00\u5E27\uFF0C\u4E09\u79CD\u82B1\u671F","One frame, three flowering presets"):g?r("\u540C\u4E00\u682A\u82B1\uFF0C\u4E09\u6BB5\u82B1\u671F","One plant, three stages"):r("\u540C\u4E00\u82B1\u74E3\uFF0C\u56DB\u79CD\u682A\u578B","One petal, four plant forms");x.fillText(U,82,130),x.textAlign="right",x.font="italic 600 60px "+w,x.fillText("PlantCraft",3118,130),x.fillStyle="#a8ad97",x.fillRect(84,184,3032,2),x.textAlign="center",E.forEach((z,L)=>{let Z=i[f==="stages"?L:0],K=y?{...d,preset:L-1}:d;if(g||L===0){Yn(_,Z.surface);let N=$n(Z.surface);P.animate(()=>Z.weight,K,()=>N,Z.surface)}A.position.x=C[g?0:L].across,n.render(M,A);let $=64+L*B,ie=$+B/2;x.drawImage(t,$,202,B,1280),x.fillStyle="#a8ad97",x.fillRect($+22,1370,B-44,2),x.fillStyle="#96502e",x.font="32px "+v;let he=y?r("\u751F\u957F\u5E27  12 / 16","GROWTH FRAME  12 / 16"):g?r("\u8F93\u5165 B \u6743\u91CD  ","INPUT B WEIGHT  ")+Math.round(Z.weight*100)+"%":"0"+(L+1);if(x.fillText(he,ie,1460),x.fillStyle="#113e32",x.font="600 72px "+w,x.fillText(z,ie,1565),x.font="42px "+w,g){let N=K.predict?.(F.length,K.preset)?.[1],X=N?bc(N,Z.weight).open:Dh(F[1],Z.weight),te=N?"GNN":r("\u7A0B\u5E8F","Rule");x.fillText(te+r(" \u4E2D\u679D\u5F00\u653E\u5EA6  "," \xB7 Middle flower  ")+Math.round(X*100)+"%",ie,1650)}else x.fillText(b[L],ie,1650)})}finally{S.dispose()}return new Promise((U,z)=>p.toBlob(L=>L?U(L):z(new Error("PNG"))))}function la({model:n,canvas:e,plain:t,silk:i,petals:r,gold:s,matrix:o,stamp:a,stampHead:c,sequence:l,planting:u}){let h=new Fi;h.background=new ge(16184297);let d=new Pn(16772822,2.95);d.position.set(-3,5,4),h.add(d,new Ui(16775658,9993565,1.86));let f=l?1.26:1.55,m=e.width,y=f*m/e.height,g=new Gn(-y,y,f,-f,.01,25),p=l?1.04:1.28;g.position.set(0,p+2.27,8),g.lookAt(0,p,0);let x=[];function w(B,U,z){let L=new Dt(B,U,z);return h.add(L),x.push(L),L.count=0,L}let v=w(new cn(1,24,14),t,4),E=w(Bs(),s,4*oi),b=Us(n),S=w(b,r,64),M=l?["double"]:Bh.slice(1,5),_=(u??M.map((B,U)=>({kind:B,across:l?0:(U-1.5)*2.1,depth:0,height:1.4,turn:.34,size:.68}))).map(B=>Sc([{ground:0,...B}],B.kind)[0]),C=Mc(h,_,t,i,r,B=>B.tint??15097465),{shoots:P,stems:F}=Do(_[0]),k=new ge(16754341);for(let B of _)c(B,v,E),ks(o,B,B.kind,U=>a(S,U?k:B.tint??15097465));return{scene:h,camera:g,grid:b,specimens:_,foliage:C,shoots:P,stems:F,dispose(){C.dispose();for(let B of x)B.geometry.dispose(),B.dispose()}}}function f0(n){let{canvas:e,renderer:t,text:i,timing:r,surface:s}=n,{paths:o}=r.predict(3,r.preset,!0),a=_c(r,3,2),c=la({...n,sequence:!0}),{camera:l,stems:u,scene:h,foliage:d,grid:f}=c;Yn(f,s);let m=$n(s),y=Math.max(.001,...o.flatMap(K=>[...K.stem,...K.branch])),g=document.createElement("canvas");g.width=1920,g.height=1080;let p=g.getContext("2d"),x=getComputedStyle(e),w=x.getPropertyValue("--serif"),v=x.getPropertyValue("--mono"),E="#103e32",b="#f6f3e9",S="#a64329",M="#ffca83",A="#90e3c3",_=i(["\u65E9\u82B1","\u6807\u51C6","\u665A\u82B1"],["Early","Standard","Late"])[r.preset+1],C=i(["\u4E0B\u679D","\u4E2D\u679D","\u4E0A\u679D"],["Lower","Middle","Upper"]),P=i(["\u4E3B\u830E\u53D1\u51FA\u6D88\u606F","\u4FA7\u679D\u4F20\u7ED9\u4FA7\u82B1","\u4E09\u6735\u82B1\uFF0C\u4E09\u79CD\u8282\u594F","\u5173\u6389\u8FD9\u4E00\u6761\u6D88\u606F"],["From stem to branch","From branch to flower","Three opening rhythms","Mute one message"]),F=i(["\u4E09\u6761\u4FA7\u679D\u6536\u5230\u540C\u4E00\u4E2A\u4E3B\u830E\u5411\u91CF\u3002","\u679D\u4F4D\u4E0D\u540C\uFF0C\u4F20\u7ED9\u4FA7\u82B1\u7684\u5411\u91CF\u4E5F\u4E0D\u540C\u3002","\u82B1\u671F\u6761\u4EF6\u8F93\u5165\u4FA7\u82B1\uFF0C\u7F51\u7EDC\u9884\u6D4B\u5F00\u653E\u5EA6\u3002","\u6BCF\u6B21\u53EA\u5173\u4E00\u6761\u6D88\u606F\uFF0C\u6BD4\u8F83\u540C\u5E27\u5F00\u653E\u5EA6\u3002"],["All three branches read the same stem vector.","Each branch passes on a different vector.","Each flower receives the timing preset.","Mute one branch at a time, at the same frame."]),k=i(["\u7B2C\u4E00\u8F6E","\u7B2C\u4E8C\u8F6E","\u9884\u6D4B","\u5E72\u9884"],["Round 1","Round 2","Opening","Response"]),B=(K,$,ie,he,N,X=w,te="left",G=750)=>{p.fillStyle=N,p.font="500 "+he+"px "+X,p.textAlign=te,p.fillText(K,$,ie,G)};function U(K,$,ie){p.beginPath();for(let he of K)p.lineTo(...he);p.strokeStyle=$,p.lineWidth=ie,p.stroke()}function z(K,$,ie){p.beginPath(),p.arc(...K,$,0,2*Math.PI),p.fillStyle=ie,p.fill()}function L(K,$,ie){let he=K.map((N,X)=>N+($[X]-N)*ie);U([K,he],b,10),U([K,he],S,5),z(he,15,b),z(he,10,S)}function Z(K){let{stage:$,time:ie,weight:he,frame:N}=t0(K),X=$===3,te=X?i("\u53D8\u5316 / \u767E\u5206\u70B9","Change / pp"):$===2?i("\u5F00\u653E\u5EA6","Opening"):i("\u7236\u8282\u70B9\u5411\u91CF  /  128 \u7EF4","Incoming vector  /  128 D"),G=-.145+.23*yt(ie/13)-.12*yt((ie-14)/10);l.position.set(8*Math.sin(G),3.31,8*Math.cos(G)),l.lookAt(0,1.04,0),l.zoom=1.035+.105*yt(ie/9)-.09*yt((ie-19)/5),l.updateProjectionMatrix(),d.animate(()=>he,r,()=>m,s),t.render(h,l);let ne=Be=>{let ze=Be.clone().project(l);return[514+540*ze.x,502-540*ze.y]};p.fillStyle=b,p.fillRect(0,0,1920,1080),p.drawImage(e,-26,-38,1080,1080),p.fillStyle="#0a332c",p.fillRect(1030,0,890,1080),B("PLANTCRAFT    /    GNN",60,75,27,S,v),B(i("\u795E\u7ECF\u751F\u957F","Neural Growth"),965,78,40,E,w,"right"),U([[60,113],[965,113]],"#b3bcac",2),B("0"+($+1)+"    /    04",1102,94,28,M,v),B(k[$],1844,96,34,M,w,"right"),B(P[$],1100,212,70,b),B(F[$],1102,285,35,"#c5d7c8",w,"left",742),B(te,1102,384,30,M),$>=2&&B(X?i("\u5173\u95ED\u540E \u2212 \u6B63\u5E38","Muted \u2212 original"):i("\u6B63\u5E38\u4F20\u9012","Original"),1844,384,30,M,w,"right");let ye=yt((ie-$*4)/3.25),xe=ne(u[0].start);for(let[Be,ze]of[2,1,0].entries()){let V=u[ze+1],Ct=ne(V.start),qe=ne(V.start.clone().lerp(V.end,.48)),Ke=ne(V.end),Fe=494+Be*149;if(U([[1102,Fe-70],[1844,Fe-70]],"#426257",2),B(C[ze],1102,Fe+16,40,b,w,"left",135),$<2){$===0?(L(xe,Ct,Math.min(1,ye*2)),ye>.5&&L(Ct,qe,2*ye-1)):L(qe,Ke,ye);let ce=$===0?o[ze].stem:o[ze].branch;ce.forEach((de,oe)=>{p.fillStyle=oe/ce.length<ye?$===0?A:M:"#6e8577";let Ce=2+de/y*92;p.fillRect(1260+oe*4.55,Fe+48-Ce,3.5,Ce)})}else{let ce=a[ze],de=Vr(ce.opening,he),oe=X?Vr(ce.changes,he):0,Ce=Number(oe.toFixed(1)),_e=X?Ce>0?A:Ce<0?M:"#b5c6ba":b,Me=X?(Ce>0?"+":"")+Ce.toFixed(1):(de*100).toFixed(1)+"%";B(Me,1844,Fe+18,51,_e,v,"right");let tt=1265,pe=350,Ee=X?Fe:Fe+47,Ve=X?ce.changes:ce.opening,He=X?.93:98,Re=Array.from(Ve.slice(7),(fe,Se)=>[tt+pe*Se/8,Ee-He*fe]);U([[tt,Ee],[tt+pe,Ee]],"#78948a",2),U(Re,"#829e8f",4);let ae=[tt+pe*he,Ee-He*(X?oe:de)];U([...Re.slice(0,Math.floor(8*he)+1),ae],_e,5),z(ae,9,_e)}let it=$===0?qe:Ke,Ue=ze===1?-1:1,I=[Ue>0?941:82,[806,532,465][ze]],j=[[it[0]+Ue*14,it[1]],[I[0]-Ue*100,I[1]],I];U(j,b,8),U(j,E,3),z(it,10,b),z(it,6,E),B(C[ze],I[0],I[1]-15,33,E,w,Ue>0?"right":"left")}U([[1102,867],[1844,867]],"#426257",2);let Ae=$<2?i("\u6CBF\u4E09\u6761\u8DEF\u5F84\uFF0C\u9010\u8F6E\u8FFD\u8E2A\u7236\u8282\u70B9\u6D88\u606F\u3002","Tracing three paths through two updates."):X?N===16?i("\u672B\u5E27\u7EA6\u675F\uFF1A\u6240\u6709\u4FA7\u82B1\u7684\u5F00\u653E\u5EA6\u90FD\u4E3A 100%\u3002","All curves end at 100% by construction."):i("\u5DE6\u56FE\u4FDD\u6301\u6B63\u5E38\u4F20\u9012\uFF0C\u53F3\u56FE\u9010\u679D\u5173\u95ED\u7B2C\u4E8C\u8F6E\u3002","Original plant at left. Round 2 muted at right."):i("\u4E09\u6761\u66F2\u7EBF\u5171\u7528\u540C\u4E00\u5957\u7F51\u7EDC\u6743\u91CD\u3002","All flowers share the same network weights.");return B(Ae,1102,958,33,b,w,"left",742),B(_+i("\u82B1\u671F"," timing"),60,1007,35,E),B($<2?i("\u6D88\u606F\u8DEF\u5F84","Message path"):i("\u751F\u957F\u5E27  ","FRAME  ")+N.toFixed(1)+" / 16",965,1007,32,S,v,"right"),p.fillStyle="#d99854",p.fillRect(0,1073,1920*ie/24,7),P[$]}return{canvas:g,draw:Z,dispose:c.dispose}}var qS=[{kind:"ray",across:-1.7,depth:.05,height:1.17,size:.63,turn:.34,tint:16760658,preset:-1},{kind:"double",across:0,depth:-.28,height:1.6,size:.75,turn:.34,tint:15556727,preset:0},{kind:"slender",across:1.7,depth:.08,height:1.18,size:.65,turn:.51,tint:15064831,preset:1}];function XS(n){let e=Math.max(0,Math.min(24,n)),t=.5*(yt((e-1)/9)+yt((e-14)/8));return{weight:t,frame:8+8*t,time:e}}function YS(n,e,t){let i=s=>t?e.preset:s.preset,r=n.map(s=>{let o=Do(s).shoots.length,a=i(s),c=e.predict(o,a),l=Array.from(c[0].opening,(u,h)=>c.reduce((d,f)=>d+f.opening[h],0)/o);return{count:o,preset:a,mean:l}});return{...e,presetAt:i,plants:r}}function p0(n){let{canvas:e,renderer:t,surface:i,timing:r,text:s}=n,o=la({...n,sequence:!1,planting:qS}),{scene:a,camera:c,foliage:l,grid:u,specimens:h}=o;Yn(u,i);let d=$n(i),f=[!1,!0].map(P=>YS(h,r,P)),m=s(["\u653E\u5C04","\u91CD\u74E3","\u7EC6\u957F"],["Ray","Double","Slender"]),y=s(["\u65E9\u82B1","\u6807\u51C6","\u665A\u82B1"],["Early","Standard","Late"]),g=["#ffca76","#ff999f","#daceff"],p="#faf4e4",x=document.createElement("canvas");x.width=1920,x.height=1080;let w=x.getContext("2d"),v=getComputedStyle(e),E=v.getPropertyValue("--serif"),b=v.getPropertyValue("--mono");a.background=new ge(664606);let S=new Pn(16770220,1.55);S.position.set(2,3,-4),a.add(S);let M=w.createLinearGradient(0,645,0,905);M.addColorStop(0,"rgba(5,24,20,0)"),M.addColorStop(1,"#051814");function A(P,F,k,B,U=p,z=E,L="left",Z=760){w.fillStyle=U,w.font="500 "+B+"px "+z,w.textAlign=L,w.fillText(P,F,k,Z)}function _(P,F,k){w.beginPath();for(let B of P)w.lineTo(...B);w.strokeStyle=F,w.lineWidth=k,w.stroke()}function C(P,F=!1){let{weight:k,frame:B,time:U}=XS(P),z=f[Number(F)],L=yt(U/24),Z=-.16+.32*L;c.position.set(8*Math.sin(Z),3.5-.8*L,8*Math.cos(Z)),c.lookAt(0,.91,0),c.zoom=.98+.075*Math.sin(L*Math.PI),c.updateProjectionMatrix(),l.animate(()=>k,z,()=>d,z),t.render(a,c),w.drawImage(e,0,0,1920,1080),w.fillStyle=M,w.fillRect(0,645,1920,435),A("PLANTCRAFT   /   GNN",76,74,26,"#b2cbb6",b),A(s("\u7FA4\u843D\u751F\u957F","Garden in Bloom"),76,148,58);let K=F?s("\u7EDF\u4E00\u82B1\u671F","Shared timing"):s("\u9519\u5CF0\u82B1\u671F","Staggered timing");A(K,1844,79,39,p,E,"right"),A(s("\u751F\u957F\u5E27  ","FRAME  ")+B.toFixed(1)+" / 16",1844,137,30,"#e2c695",b,"right");let $=[];return z.plants.forEach(({count:ie,mean:he,preset:N},X)=>{let te=g[X],G=76+X*612,ne=Vr(he,k),ye=(100*ne).toFixed(1)+"%",xe=m[X]+"   /   "+y[N+1];$.push(xe+" "+ye),_([[G,838],[G+543,838]],"#537467",2),_([[G,838],[G+78,838]],te,6),A(xe,G,909,44,p,E,"left",328),A(ye,G+544,910,53,te,b,"right",205),A(ie+s(" \u6735\u4FA7\u82B1"," side flowers"),G,980,30,"#b2cbb6");let Ae=he.slice(7).map((ze,V)=>[G+216+41*V,990-52*ze]),Be=[G+216+328*k,990-52*ne];_(Ae,"#527168",3),_([...Ae.slice(0,Math.floor(8*k)+1),Be],te,5),w.beginPath(),w.arc(...Be,8,0,Math.PI*2),w.fillStyle=te,w.fill()}),A(s("\u4FA7\u82B1\u5E73\u5747\u5F00\u653E\u5EA6  \xB7  \u4E3B\u82B1\u56FA\u5B9A","Mean side-flower opening  \xB7  Main blooms fixed"),76,1049,25,"#b2cbb6"),A(s("\u5171\u7528\u4E00\u5957\u56FE\u795E\u7ECF\u7F51\u7EDC\u6743\u91CD","One shared set of GNN weights"),1844,1049,25,"#b2cbb6",E,"right"),K+" \xB7 "+$.join(" \xB7 ")}return{canvas:x,draw:C,dispose:o.dispose}}function m0(n,e,t,i){let r="#fff5de",s="#bfd1c6",o=e(["\u4E5D\u7EC4\u9519\u5CF0","\u5168\u56ED\u540C\u6B65"],["Staggered starts","Shared start"]),a=["#ffce85","#97dfce"];function c(u,h,d,f,m,y="left"){n.font=f,n.textAlign=y,n.fillStyle=m,n.fillText(u,h,d)}function l(u,h,d){let f=48+d*928,m=a[d];n.drawImage(u,f,181,896,504),c(d?"02":"01",f,140,"32px "+i,m),c(o[d],f+68,142,"500 55px "+t,r),c(d?e("\u7B2C 9 \u79D2\u542F\u52A8","Starts at 9 s"):e("\u7B2C 5\u201313 \u79D2\u4F9D\u6B21\u542F\u52A8","Starts from 5 to 13 s"),f+896,140,"31px "+t,s,"right"),c(e("\u5404\u7EC4\u751F\u957F\u8FDB\u5EA6","Growth progress by group"),f,748,"32px "+t,s);let y=h.opening==null?"":(100*h.opening).toFixed(1)+"%";y&&c(e("\u4FA7\u82B1\u5E73\u5747\u5F00\u653E\u5EA6  ","Mean side-flower opening  ")+y,f+896,748,"32px "+t,m,"right");let g=906/h.weights.length;for(let[p,x]of h.weights.entries()){let w=f+p*g;n.fillStyle="#25493f",n.fillRect(w,780,g-10,90),n.fillStyle=m,n.fillRect(w,870-x*90,g-10,x*90),c(String(p+1).padStart(2,"0"),w+(g-10)/2,912,"28px "+i,s,"center")}return o[d]+(y?" "+e("\u4FA7\u82B1\u5E73\u5747\u5F00\u653E\u5EA6 ","mean side-flower opening ")+y:"")}return(u,h,d,f,m)=>{n.save(),n.fillStyle="#092c24",n.fillRect(0,0,1920,1080),c("PLANTCRAFT   /   "+e("\u540C\u5E27\u5BF9\u7167","SAME FRAME"),48,57,"27px "+i,s);let y=h(d,!1,f,m),g=l(u,y,0),p=h(d,!0,f,m),x=l(u,p,1);c(y.time.toFixed(1)+" / 24 s",1872,57,"28px "+i,s,"right"),n.fillStyle="#456458",n.fillRect(48,953,1824,2);let w=y.time<5?e("\u540C\u4E00\u7247\u82B1\u56ED\uFF0C\u540C\u4E00\u4E2A\u8D77\u70B9\u3002","Both gardens begin at the same stage."):y.time<22?e("\u7A0B\u5E8F\u5B89\u6392\u5404\u7EC4\u7684\u542F\u52A8\u65F6\u95F4\uFF0C\u56FE\u7F51\u7EDC\u9884\u6D4B\u6BCF\u6735\u4FA7\u82B1\u7684\u5F00\u653E\u5EA6\u3002","The schedule sets start times. The graph network predicts how each side flower opens."):e("\u4E5D\u7EC4\u90FD\u5DF2\u8D70\u5B8C\u751F\u957F\u8FC7\u7A0B\uFF0C\u4E24\u8FB9\u518D\u6B21\u4E00\u81F4\u3002","All nine groups have finished. The two views match again.");return c(w,48,1029,"36px "+t,r),n.restore(),g+" \xB7 "+x}}function hl(n){return yc(n,0)}function g0(n,e,t=!1,i=!0){let r=Math.max(0,Math.min(24,n)),s=Array.from({length:tn},(p,x)=>yt((r-5-(t?4:x*8/(tn-1)))/9)),o=1-yt(r/8),a=yt((r-3)/20),c=yt((r-6)/17),l=new O(e.across+.13*o,e.ground+e.height+.09*o,e.depth+.13*o);l.y-=.35*(1-o)+.12*a,l.z-=1.4*a;let u=.76+1.87*(1-o)+13.6*a,h=-.29+.54*yt(r/24),d=.48+.32*o+.14*c,f=l.clone().add(new O().setFromSphericalCoords(u,Math.PI/2-d,h)),m=ko(2.1+4.6*yt(r/24)),y=yt((r-3)/16);m.density=.053-.036*y,m.colors[5].set(15058600).lerp(new ge(10139822),y),m.colors[3].lerp(new ge(14807295),.46),m.light.setFromSphericalCoords(24,1.23-.45*y,2.62+.16*y),m.key+=.38,m.fill+=.48;let g={time:r,breeze:i?(.115+.69*(1-o))*(.91+.14*Math.sin(r*.78)):0};return{time:r,weights:s,day:m,air:g,eye:f,center:l,distance:u,detail:o,aperture:2.55*o+.76*(1-c),chapter:r<5?0:r<15?1:2}}function y0({canvas:n,text:e,render:t,dispose:i}){let r=document.createElement("canvas");r.width=1920,r.height=1080;let s=r.getContext("2d"),o=getComputedStyle(n),a=o.getPropertyValue("--serif"),c=o.getPropertyValue("--mono"),l=s.createLinearGradient(0,690,0,1080);l.addColorStop(0,"rgba(4,22,18,0)"),l.addColorStop(1,"rgba(4,22,18,.77)");let u=e(["\u6668\u96FE\u82B1\u56ED","\u6CBF\u5761\u6B21\u7B2C\u5F00\u653E","\u4E00\u7247\u82B1\u6D77"],["Garden at Dawn","A wave across the slope","The meadow in bloom"]),h=m0(s,e,a,c);function d(f,m,y=!0,g=!0,p=!1){if(p)return h(n,t,f,y,g);let{chapter:x,time:w}=t(f,m,y,g);s.drawImage(n,0,0,r.width,r.height);let v=m&&x===1?e("\u5168\u56ED\u540C\u6B65","A shared clock"):u[x],E=e(["\u82B1\u74E3\u66F2\u9762\u7531\u795E\u7ECF\u7F51\u7EDC\u91CD\u5EFA",m?"\u540C\u4E00\u8FDB\u5EA6\uFF0C\u4FA7\u82B1\u4ECD\u6309\u679D\u4F4D\u5C55\u5F00":"\u4E5D\u7EC4\u4F9D\u6B21\u542F\u52A8\uFF0C\u4FA7\u82B1\u7531\u56FE\u7F51\u7EDC\u9A71\u52A8","\u56DB\u79CD\u682A\u578B\uFF0C165 \u682A\u82B1"],["A neural surface reconstructed from petal traits",m?"One clock, distinct branch positions":"Nine starts, with GNN-driven side flowers","Four growth habits, 165 plants"]),b=x===0?5-w:x===1?Math.min(w-5,15-w):w-15;return s.globalAlpha=yt(b/.75),s.fillStyle=l,s.fillRect(0,690,1920,390),s.fillStyle="#ffe2a7",s.font="28px "+c,s.fillText("PLANTCRAFT    /    0"+(x+1),89,865),s.fillStyle="#fff9e9",s.font="500 72px "+a,s.fillText(v,84,953),s.font="34px "+a,s.fillText(E[x],88,1016),s.globalAlpha=1,v+" \xB7 "+E[x]}return{canvas:r,draw:d,dispose:i}}var x0={double:.88,cup:.68,ray:.79,slender:1.14};function w0(n,e,t,i){return n.makeRotationZ(i),n.premultiply($S.makeRotationX(t)),v0.copy(e).applyMatrix4(n).negate().add(e),n.setPosition(v0)}var $S=new st,v0=new O;function _0(){let n=new Map,e=new Set,t=new st,i=new st,r=new st,s=new st,o=new O,a=!1;function c(u,h,d,f="stem"){if(d===u.count)return;if(!n.has(h)){let y=new O(h.across,h.ground,h.depth),g=h.posture?.tip??new O(h.across,h.ground+h.height,h.depth);n.set(h,{root:y,tip:g,parts:[]})}let m=u.instanceMatrix.array.subarray(16*d,16*u.count);n.get(h).parts.push({values:m,rest:m.slice(),part:f}),u.instanceMatrix.setUsage(Lr),u.frustumCulled=!1,e.add(u)}function l(u,h){let d=u.breeze>0;if(!(!d&&!a&&!h)){for(let[f,{root:m,tip:y,parts:g}]of n){let p=u.time*2.15-f.across*.91-f.depth*.46,x=u.breeze*x0[f.kind];if(d){let w=Fs(f,u,x0[f.kind]);w0(t,m,w.depth/f.height,-w.across/f.height),w0(i,y,.027*x*Math.cos(p+f.turn),-.085*x*Math.sin(p-.64)),i.premultiply(t)}for(let{values:w,rest:v,part:E}of g){if(h&&E==="shoot"&&v.set(w),!d){a&&w.set(v);continue}for(let b=0;b<w.length;b+=16){if(r.fromArray(v,b).premultiply(E==="head"?i:t),E==="leaf"){let S=.115*x*Math.sin(p*2.62+f.turn+b/16*2.4);o.setFromMatrixPosition(r),r.premultiply(s.makeRotationZ(S)).setPosition(o)}r.toArray(w,b)}}}if(d||a)for(let f of e)f.instanceMatrix.needsUpdate=!0;a=d}}return{bind:c,draw:l}}function b0(n,e){let i=[...e.reference.traits.map((r,s)=>r+(e.current.traits[s]-r)*.5),...e.orientation];return A0(n,i)}function ZS(n,e,t,i){if(!Number.isInteger(t)||t<0||t>3||!Number.isFinite(i)||Math.abs(i)>1)throw new RangeError("Invalid petal input");return A0(n,e.inputs.with(t,i))}function A0(n,e){let t=[],i=rr(n,e,t),r=sr(n,i);return{inputs:e,hidden:t,scores:i,surface:r}}function S0({canvas:n,text:e,render:t,dispose:i,trace:r,model:s,count:o,createStudio:a}){let c=document.createElement("canvas");c.width=1920,c.height=1080;let l=c.getContext("2d"),u=getComputedStyle(n),h=u.getPropertyValue("--serif"),d=u.getPropertyValue("--mono"),f="#fff7e6",m="#ffd18c",y="#8cd5c1",g="#c1d6c9",{inputs:p,hidden:x,scores:w,surface:v}=r,[E,b]=s.grid,S=l.createRadialGradient(1300,480,40,1100,440,1200);S.addColorStop(0,"#22493c"),S.addColorStop(1,"#061e19");let M=l.createLinearGradient(0,0,1050,0);M.addColorStop(0,"rgba(2,20,16,.95)"),M.addColorStop(.62,"rgba(2,20,16,.72)"),M.addColorStop(1,"rgba(2,20,16,0)");let A=l.createLinearGradient(0,610,0,1080);A.addColorStop(0,"rgba(2,20,16,0)"),A.addColorStop(1,"rgba(2,20,16,.93)");let _=e(["\u74E3\u5BBD","\u5377\u66F2","\u8936\u76B1","\u5F20\u89D2"],["Width","Curl","Pleats","Angle"]),C=e(["\u4ECE\u53C2\u6570\u5230\u82B1\u6D77","\u7F51\u7EDC\u9884\u6D4B\u7CFB\u6570","\u91CD\u5EFA\u4E00\u7247\u82B1\u74E3","\u7EC4\u88C5\u4E00\u6735\u91CD\u74E3\u82B1","\u56DB\u79CD\u682A\u578B\uFF0C\u4E00\u7247\u82B1\u6D77"],["From traits to meadow","Predicting coefficients","Rebuilding a petal","A double flower","Four forms, one meadow"]);function P(K,$,ie,he,N=f,X=h,te=1740){l.font="500 "+he+"px "+X,l.fillStyle=N,l.fillText(K,$,ie,te)}function F(K,$){P("PLANTCRAFT    /    0"+(K+1),96,$,29,m,d),P(C[K],92,$+106,78,f,h,K===0?780:1700)}function k(K){t(.4+.35*K,!1,!0,!0),l.drawImage(n,0,0,1920,1080,455,0,1920,1080),l.fillStyle=M,l.fillRect(0,0,1920,1080),F(0,161),_.forEach(($,ie)=>{let he=422+108*ie,N=p[ie];P($,98,he,40),l.fillStyle="#587064",l.fillRect(268,he-18,300,3),l.fillStyle=m,l.beginPath(),l.arc(418+150*N,he-17,9,0,2*Math.PI),l.fill(),P(N.toFixed(2),614,he,39,m,d)}),P(e("\u65B9\u4F4D\u7F16\u7801","Orientation")+"    "+p.slice(4).map($=>$.toFixed(2)).join("   "),98,932,34,g,d)}function B(K){F(1,112);let $=[p,...x,w],ie=e(["\u8F93\u5165","\u9690\u85CF\u5C42 1","\u9690\u85CF\u5C42 2","\u9690\u85CF\u5C42 3","\u4E3B\u6210\u5206\u7CFB\u6570"],["Inputs","Hidden 1","Hidden 2","Hidden 3","PCA scores"]);$.forEach((he,N)=>{let X=224+N*368,te=yt((K-4-N*.88)/1.13);l.globalAlpha=.26+.74*te;let G=[1,10,8,6,4][N],ne=N===0?64:N===4?62:29,ye=Math.ceil(he.length/G),xe=N===4?Math.max(1e-5,...he.map(Math.abs)):1;he.forEach((Ae,Be)=>{let ze=Math.abs(Ae)/xe,V=X+(Be%G-(G-1)/2)*ne,Ct=557+(Math.floor(Be/G)-(ye-1)/2)*ne;l.fillStyle=Ae<0?y:m,l.beginPath(),l.arc(V,Ct,(N===0||N===4?6:2.8)+te*ze*(N===0||N===4?16:9),0,2*Math.PI),l.fill()}),l.textAlign="center",P(ie[N]+"  "+he.length,X,860,33,f,h,315),l.textAlign="left",l.globalAlpha=1,N<4&&P("\u2192",X+167,570,41,g)}),P(e("\u91D1\u8272\u4E3A\u6B63\uFF0C\u9752\u8272\u4E3A\u8D1F\u3002\u5706\u70B9\u5927\u5C0F\u8868\u793A\u540C\u5C42\u6570\u503C\u7684\u7EDD\u5BF9\u503C\u3002","Gold is positive, teal negative. Dot size shows magnitude within a layer."),96,1001,35,g)}function U(K,$,ie=l){let he=yt((K-10.25)/3.7),N=.16+.78*yt((K-10)/6),X=[];for(let te=0;te<$.length;te+=3){let G=ze=>s.center[te+ze]+he*($[te+ze]-s.center[te+ze]),ne=G(0)-.48,ye=G(1),xe=G(2)-.14,Ae=ne*Math.cos(N)-ye*Math.sin(N),Be=ne*Math.sin(N)+ye*Math.cos(N);X.push([1230+Ae*1080,554-(.68*Be+.72*xe)*1080])}for(let te=E-2;te>=0;te--)for(let G=0;G<b-1;G++){let ne=te*b+G;ie.beginPath(),ie.moveTo(...X[ne]);for(let ye of[1,b+1,b])ie.lineTo(...X[ne+ye]);ie.closePath(),ie.fillStyle="hsl("+(346+te*.64)+" 58% "+(31+te*.92+7*Math.sin(G*.55))+"%)",ie.fill(),ie.strokeStyle="rgba(255,228,186,.68)",ie.lineWidth=1.4,ie.stroke()}}function z(K){U(K,v),F(2,115),P(E+" \xD7 "+b,97,446,72,m,d),P(e("\u4E09\u7EF4\u91C7\u6837\u7F51\u683C","3D sample grid"),99,513,39,g),P(e("\u5E73\u5747\u5F62\u72B6","Mean shape"),99,679,39),P(e("+ 20 \u9879\u52A0\u6743\u5F62\u53D8","+ 20 weighted modes"),99,748,39,m),P(e("\u4ECE\u5E73\u5747\u66F2\u9762\u8FC7\u6E21\u5230\u672C\u6B21\u9884\u6D4B\u7684\u82B1\u74E3\u3002","From the mean surface to this predicted petal."),96,1001,35,g)}function L(K){let $=Math.max(0,Math.min(24,K)),ie=$<4?0:$<10?1:$<16?2:$<20?3:4;l.fillStyle=S,l.fillRect(0,0,1920,1080),ie?ie===1?B($):ie===2?z($):(t(24*yt(($-16)/8),!1,!0,!0),l.drawImage(n,0,0),l.fillStyle=A,l.fillRect(0,610,1920,470),F(ie,806),P(ie===3?e("\u5916\u5C42 9 \u74E3\uFF0C\u5185\u5C42 7 \u74E3\u3002\u7A0B\u5E8F\u6392\u5217\u540C\u4E00\u5F20\u57FA\u7840\u66F2\u9762\u3002","Nine outer petals and seven inner petals share one base surface."):e(o+" \u682A\u82B1\uFF0C\u4FA7\u82B1\u5F00\u653E\u7531\u56FE\u795E\u7ECF\u7F51\u7EDC\u9A71\u52A8\u3002",o+" plants. A graph network drives the side flowers."),97,994,38)):k($);let he=Math.min(...[4,10,16].map(N=>Math.abs($-N)));return he<.36&&(l.globalAlpha=1-yt(he/.36),l.fillStyle=S,l.fillRect(0,0,1920,1080),l.globalAlpha=1),C[ie]}let Z=h0({canvas:n,sheet:c,trace:r,render:t,labels:_,text:e,serif:h,mono:d,mesh:U,model:s,createStudio:a,predict:(K,$)=>ZS(s,r,K,$)});return{canvas:c,draw:L,dispose:i,board:Z}}function M0(n,e,t,i,r){let s={predict:Np(r),preset:r?0:null},o=new Ro({canvas:n,antialias:!0}),a=new Fi,c=new Kt(40,1,.08,60),l=yp(),u,h=l[Math.floor(l.length/2)],{original:d,companions:f}=Tp(l),m=d.concat(f.map(ae=>ae.site)),y=new Set(d),g=kh(m),p=new Rn(1,1,{depthTexture:new Ur(1,1)}),x=Dp(p,c),w=x.material.uniforms,v=new Gn(-1,1,1,-1,0,1);w.horizon.value.set(16767399),w.zenith.value.set(7771310);let E={value:0},b=Ph(!0,E),S=new ge(4736084),M=new ct,A=new ge,_=new vn({side:Mt}),C=Ph(!1,E),P=Mp(),F=new Pn(16770746,2.65);F.position.set(-4,6,-3),a.background=new ge(1059619),a.fog=new ic(1518370,.041);let k=new Ui(16774895,7560264,1.55);a.add(k,F);let B=Bp(a,F,k,w),U=gp(a,o,F),{floor:z}=U;function L(ae,fe,Se=_){let D=new Dt(ae,Se,fe);return D.castShadow=Se!==P,D.receiveShadow=!0,D.frustumCulled=!1,D.count=0,a.add(D),D}function Z(ae,fe){M.updateMatrix(),ae.setMatrixAt(ae.count,M.matrix),ae.setColorAt(ae.count,A.set(fe)),ae.count++}let K=L(new ir(.022,.038,1,6),m.length),$=new Gt(2,2,16,6),ie=$.attributes.position,he=[];for(let ae=0;ae<ie.count;ae++){let fe=ie.getX(ae),Se=ie.getY(ae),D=1-fe**2,le=.095*Math.sin(8*fe+Se)*Se;ie.setXYZ(ae,fe,(.95-.53*Math.abs(Se)+le)*D-.7*fe**2,-Se*D*(1-.17*fe));let q=.56+.25*fe+.15*D+(Se===0?.13:0);he.push(q,q,q)}$.setAttribute("color",new Ge(he,3)),$.computeVertexNormals();let N=L($,m.length*13,C),X=L(new cn(1,24,14),m.length),te=L(Bs(),m.length*oi,P);for(let{across:ae,depth:fe,height:Se,turn:D,ground:le}of m){M.position.set(ae,le+Se/2,fe),M.rotation.set(0,0,0),M.scale.set(1,Se,1),Z(K,5338180);for(let q=0;q<13;q++){let ee=q*2.4+D,ue=.48+.18*Math.sin(q*1.7+D);M.position.set(ae+ue*Math.cos(ee),le+Se*(.12+q*.042)+.055*Math.cos(ee*3),fe-ue*Math.sin(ee)),M.rotation.set(.34*Math.cos(ee),ee,.36+.35*Math.sin(D+q),"YXZ"),M.scale.set(ue*1.28,.14,ue*.41),Z(N,[2116409,4089142,2444585,5271868][q%4])}}function G(ae,fe,Se){let{turn:D,size:le}=ae,q=.133,ee=.064,ue=.033;M.position.set(0,ue*le,0),M.scale.set(q*le,ee*le,q*le),M.rotation.set(0,D,0),vc(M,ae),Z(fe,10373914);for(let me=0;me<oi;me++){let ke=me*2.399963+D,Xe=.924*Math.sqrt(me/oi),ht=q*Xe*le,Je=ue+ee*Math.sqrt(1-Xe*Xe);M.position.set(ht*Math.cos(ke),le*Je,-ht*Math.sin(ke)),M.rotation.set(.09*Math.sin(3.9*me+D),ke,-.57*Xe,"YXZ"),vc(M,ae);let xt=le*(.015+.0025*Math.sin(3.9*me+D)**2),It=le*(.039+.019*Xe+.007*Math.cos(5.7*me+D));M.scale.set(xt,It,xt),Z(Se,me<11?15307060:me%3===0?16767608:16758338)}}let ne=[[16759626,16767877,16748625,16770217],[14829416,16745109,16755904,15093626]];function ye(ae){let fe=ne[Number(ae.corrected)];return fe[Math.floor(ae.turn*4.37)%fe.length]}let xe=m,Ae,Be,ze,V;function Ct(ae,fe=!1,Se){if(!(Be===ae&&ze===fe&&V===Se)){V=Se,Be=ae,ze=fe,Ae?.dispose(),xe=Sc(m,ae,fe),Ae=ae==="classic"?null:Mc(a,xe,_,C,b,ye,V),K.visible=N.visible=!Ae,X.count=te.count=0;for(let D of xe)G(D,X,te),V?.bind(X,D,X.count-1,"head"),V?.bind(te,D,te.count-oi,"head");X.instanceMatrix.needsUpdate=te.instanceMatrix.needsUpdate=!0}}Ct("classic");let qe=new Map;function Ke(ae){a.remove(ae),ae.geometry.dispose(),ae.dispose()}let Fe;function it(ae,fe,Se="classic",D=!1){Fe=[ae,fe,Se,D],Ct(Se,D,fe===hl?_0():void 0);let le=D?kh(xe):g;for(let ee of qe.values())ee.forEach(Ke);qe.clear();let q=new Map;for(let ee of xe){let ue=fe?fe(ee):yc(ee,ae);Ae&&(ee.band=ue),q.has(ue)||q.set(ue,[[],[]]),q.get(ue)[Number(ee.corrected)].push(ee)}for(let[ee,ue]of q){let me=ue.map((ke,Xe)=>{let{kinds:ht,offsets:Je}=Op(ke,Se),xt=L(Us(e),Math.max(1,Je.at(-1)),b);xt.userData.sites=ke,xt.userData.offsets=Je,xt.userData.retained=Je[ke.filter(It=>y.has(It)).length];for(let[It,Rt]of ke.entries()){let At=ye(Rt),Yt=new ge(At).lerp(new ge(16765885),.23);ks(M,Rt,ht[It],Ln=>Z(xt,Ln?Yt:At),le.get(Rt.turn)),V?.bind(xt,Rt,Je[It],"head")}return xt});qe.set(ee,me)}}function Ue(ae,fe){o.setSize(ae,fe,!1),c.aspect=ae/fe,c.updateProjectionMatrix()}function I(){let ae=Math.max(1,n.clientWidth),fe=Math.max(1,n.clientHeight),Se=Math.min(window.devicePixelRatio,1.5,1600/Math.max(ae,fe));Ue(Math.round(ae*Se),Math.round(fe*Se))}let T=Pp.map(ko);function j(ae,fe){ae&&B.apply(ae,fe),w.light.value.copy(F.position).normalize(),o.setRenderTarget(p),o.render(a,c),o.setRenderTarget(null),o.render(x,v)}function ce(ae,fe,Se){try{o.setScissorTest(!0),T.forEach((D,le)=>{let q=le%2?fe:0,ee=le<2?Se:0,ue=q?n.width-q:fe,me=ee?n.height-ee:Se;o.setViewport(q,ee,ue,me),o.setScissor(q,ee,ue,me),j({...D,time:ae},Se)})}finally{o.setScissorTest(!1),o.setViewport(0,0,n.width,n.height)}}let de,oe,Ce,_e;function Me(ae,fe,Se=!1,D=!0,le=!1,q=!0,ee=!1,ue="",me=null,ke=null){let Xe=ue==="plate",ht=ue==="dawn"?ke:null,Je=ht?.day??(ue==="day"?ko(ae):null),xt=ue==="story",It=xt?ae-3:ue?10:ae,Rt=le?Rh(It):null,At=Rt&&q?bp(It):null;ue&&At&&(At.time=ae,At.wet=0);let Yt=le&&ee,Ln=Yt?d.length:m.length;Yt&&!Ce&&(Ce=Rp(a,f)),Ce?.draw(Yt?Rt:null,At),K.count=X.count=Ln,N.count=Ln*13,te.count=Ln*oi,Rt&&!de&&(de=Sp({scene:a,sites:m,stems:K,leaves:N,disks:X,pollen:te,petals:b,sunlight:F,floor:z})),At&&!oe&&(oe=Ap(a,l)),de?.apply(Rt,At,qe),oe?.apply(ue?null:At,F),U.draw(Rt,ht?.air??At),E.value=ht?.57:At?.wet??0,b.shininess=12+24*E.value,b.specular.set(2497302).lerp(S,.57*E.value);for(let[Ye,Wi]of qe){let $t=!Rt||Rt.petal>0,dn=xt?je.smoothstep(ae,11,20):1,ti=$t&&me?.(Ye),R=$t&&!ti&&(u??=xp(e,t,i))(It,Ye*dn);Wi.forEach((H,Q)=>{if(H.count=Yt?H.userData.retained:H.userData.offsets.at(-1),H.visible=$t,H.scale.y=Rt?.stem??1,$t&&H.count){let J=ht?1-ht.weights[Ye]:0,W=ht?{stem:1,petal:1-.27*J,tilt:.32*J,hinge:.2}:Rt;Yn(H.geometry,ti??Xn(e,[...R[Q],...t]),W)}})}if((!ue||xt)&&B.apply(null),Se){let Ye=ke??(Xe?Fp(ae,h):Sh(ae,c.aspect,h));if(!ke&&me&&Ye.detail>0&&(Ye.eye.lerp(Ye.center,-.49*Ye.detail),Ye.center.y+=.12*Ye.detail,Ye.distance=Ye.eye.distanceTo(Ye.center)),Je&&!ht)Ip(Ye,Je,h);else if(Rt&&!Xe){let{smoothstep:ti}=je,R=ti(ae,0,5.8)*(1-ti(ae,6.1,10))+.6*ti(ae,12,16)*(1-ti(ae,16,20));Ye.eye.lerp(Ye.center,R*(1-7.6/Ye.distance)),Ye.aperture*=1-.88*R;let H=h.height*(Rt.stem-1);Ye.center.y+=H,Ye.eye.y+=H;let Q=1-ti(ae,1.2,5.3);Ye.center.y+=1.13*Q,Ye.aperture*=1-.8*Q;let J=je.smoothstep(ae,16,24);Ye.eye.y+=J*(Ye.center.y+2.35-Ye.eye.y),Ye.eye.z+=J*(Ye.center.z+5.8-Ye.eye.z),Ye.aperture+=J*1.4,Ye.distance=Ye.eye.distanceTo(Ye.center)}c.position.copy(Ye.eye),c.lookAt(Ye.center),c.updateMatrixWorld(),F.position.set(-3,3.6+Ye.detail*2,-4).multiplyScalar(4),F.intensity=(3.05+Ye.detail*.45)*(At?1-.18*At.mist-.32*At.rain+.26*At.sun:1);let Wi=Rt?1-je.smoothstep(ae,1.8,6):0;a.fog.density=.033+.042*(1-Ye.detail)*(1-je.smoothstep(ae,12,22))-.039*Wi+(At?.028*At.mist+.046*At.rain:0);let $t=Xe?Math.max(1,Math.floor(n.width/2)):n.width,dn=Xe?Math.max(1,Math.floor(n.height/2)):n.height;return p.setSize($t,dn),w.pixel.value.set(1/$t,1/dn),w.skyMatrix.value.extractRotation(c.matrixWorld).multiply(c.projectionMatrixInverse),w.focus.value=Ye.distance,w.aperture.value=D?Ye.aperture:0,Xe?ce(ae,$t,dn):j(Je,dn),Je?.chapter??Rt?.chapter??Ye.chapter}a.fog.density=.041,F.position.set(-16,24,-12),F.intensity=2.65;let _r=2*Math.PI*ae/Eh,Vi=Math.min(1,1.68/c.aspect),Jt=(fe?4.6:12.6)*Vi,Hi=fe?.73:1.04,On=.82*Math.sin(_r);c.position.set(On+.16*Jt,1.25+Math.sin(Hi)*Jt,Math.cos(Hi)*Jt),c.lookAt(On,1.25,0),o.render(a,c)}function tt(ae,fe){Me(fe?23:11,!1,!0,!0,!1,!1,!1,"",()=>ae)}function pe(ae,fe,Se,D=null){let le=Th(ae,Se),q=[],ee=[],ue=Xe=>q[Xe]??=Bo(e,fe.orientation,fe,le.weights[Xe]),me=Xe=>ee[Xe.band]??=$n(ue(Xe.band));Ae?.animate(Xe=>le.weights[Xe.band],s,me,fe.current.surface);let ke=D===null?null:_e(D);return Me(le.shot,!1,!0,!0,!1,!1,!1,"",ue,ke),le}function Ee({route:ae,points:fe},Se=!1,D="classic"){Ct(D);let le=Sh(23,c.aspect,h),q=c.clone();q.position.copy(le.eye),q.lookAt(le.center),q.updateMatrixWorld(),_e=Se?vp(q,fe,xe,ae,le):null;let ee=new O;it(0,ue=>(ee.set(ue.across,ue.ground+(ue.referenceHeight??ue.height),ue.depth).project(q),ae(.5+.5*ee.x,.5-.5*ee.y)),D)}function Ve(ae,fe,Se,D){let{weights:le}=Th(ae,!0),ee=(D==="stages"?[0,.5,1]:[D==="timing"?.5:le[Math.floor(le.length/2)]]).map(ue=>({weight:ue,surface:Bo(e,fe.orientation,fe,ue)}));return kd({renderer:o,model:e,canvas:n,frames:ee,text:Se,plain:_,silk:C,petals:b,gold:P,matrix:M,stamp:Z,stampHead:G,timing:s,comparison:D})}function He(ae,fe,Se){Ue(1440,1440);let le=[{surface:Bo(e,ae.orientation,ae,.5),weight:(Se.frame-7)/8}];return kd({renderer:o,model:e,canvas:n,frames:le,text:fe,plain:_,silk:C,petals:b,gold:P,matrix:M,stamp:Z,stampHead:G,timing:{...s,preset:Se.preset},inspection:Se})}function Re(ae,fe,Se,D){Ue(D==="single"?1080:1920,1080);let le=D==="genesis"?b0(e,ae):null,q=le?.surface??Bo(e,ae.orientation,ae,.5);if(D==="dawn"||le){let ue=Fe??[0],me=a.fog.color.clone(),ke=F.color.clone(),Xe={...s,preset:Se},ht=$n(q),Je=m.indexOf(h);return it(0,hl,"mixed",!0),(le?S0:y0)({canvas:n,text:fe,trace:le,model:e,createStudio:()=>l0({renderer:o,model:e,plain:_,petals:b,gold:P,matrix:M,stamp:Z,stampHead:G}),count:m.length,render(Rt,At,Yt,Ln,_r=q,Vi=null){Yt!==ze&&it(0,hl,"mixed",Yt);let Jt=g0(Rt,xe[Je],At,Ln),Hi=$t=>Vi?Vi[$t]:_r,On=new Map([[q,ht]]),Ye=$t=>{let dn=Hi($t.band);return On.has(dn)||On.set(dn,$n(dn)),On.get(dn)},Wi=Ae.animate($t=>Jt.weights[$t.band],Xe,Ye,Vi??_r);return Jt.opening=Ae.animate.meanOpening,V.draw(Jt.air,Wi),Me(Jt.time,!1,!0,!0,!1,!1,!1,"dawn",Hi,Jt),Jt},dispose(){B.apply(null),a.fog.color.copy(me),F.color.copy(ke),E.value=0,it(...ue)}})}return(D==="garden"?p0:f0)({renderer:o,model:e,canvas:n,surface:q,text:fe,plain:_,silk:C,petals:b,gold:P,matrix:M,stamp:Z,stampHead:G,timing:{...s,preset:Se}})}return{count:m.length,timing:s,arrange:it,draw:Me,resize:I,setSize:Ue,preview:tt,variation:pe,choreograph:Ee,specimens:Ve,messages:He,growthFilm:Re,dispose(){Ae?.dispose();for(let ae of qe.values())ae.forEach(Ke);[K,N,X,te].forEach(Ke),de?.dispose(),oe?.dispose(),Ce?.dispose(),U.dispose(),B.dispose(),_.dispose(),C.dispose(),P.dispose(),b.dispose(),p.dispose(),x.geometry.dispose(),x.material.dispose(),o.dispose(),o.forceContextLoss()}}}var so=[[-.52,-.4,-.35,-.83],[.56,.75,1,.32],[.73,-.24,.04,.92]];function E0(n,e){function t(s){let o=rr(n,[...s,...e]);return{traits:[...s],scores:o,surface:sr(n,o)}}let i=t(so[0]),r=t(so[2]);return{get orientation(){return e},get reference(){return i},get current(){return r},restore(s){e=[...s.orientation],i=t(s.start),r=t(s.end)},edit(s,o){r=t(r.traits.with(s,o))},preset(s){r=t(so[s])},pin(){i=r},reset(){r=i}}}function jS(n,e){n.altKey||n.ctrlKey||n.metaKey||n.shiftKey||n.defaultPrevented||n.target.closest("input,select,textarea,video,[contenteditable]")||n.key!=="ArrowLeft"&&n.key!=="ArrowRight"||(n.preventDefault(),n.repeat||e(n.key==="ArrowRight"?1:-1))}function T0(n,e){if(parent===window||!new URLSearchParams(location.search).has("defense"))return!1;document.body.classList.add("projected");let t=i=>parent.postMessage({type:"plantcraft:turn",step:i},"*");return window.addEventListener("keydown",i=>jS(i,t),!0),document.addEventListener("click",i=>{i.target.closest('a[href="#archive"]')&&(i.preventDefault(),t(1))}),window.addEventListener("message",i=>{i.source===parent&&(i.data==="plantcraft:pause"&&n(),i.data==="plantcraft:question"&&e?.(!1),i.data==="plantcraft:answer"&&e?.(!0))}),!0}var KS=n=>n,yi=document.querySelector(".growth-reel"),vr=yi.querySelector("video"),ha=yi.querySelector("[role=status]"),ua=document.getElementById("playback"),Ld=document.getElementById("project"),JS=yi.querySelector("strong"),dl,Dd,oo,C0=!1;function R0(){C0=!0,ua.hidden=!0,JS.textContent="\u4E5D\u533A\u82B1\u6D77\u7F16\u66F2 \xB7 \u5F55\u50CF",yi.classList.add("is-replay"),ha.textContent="\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u8FD0\u884C\u4E09\u7EF4\u5C55\u6F14\uFF0C\u8BF7\u64AD\u653E\u4E0B\u65B9\u672C\u5730\u5F55\u50CF\u3002",ha.hidden=!1,vr.hidden=!1}function QS(){let n=document.createElement("canvas");n.hidden=!0,yi.append(n);let e=[-1,0,1],t=window.COROLLA_FIELD,i=E0(t,e);i.restore({orientation:e,start:so[1],end:so[2]}),Dd=M0(n,t,e,null,window.FORM_GROWTH),dl=Dd.growthFilm(i,KS,0,"genesis"),yi.append(dl.canvas),ha.hidden=!0,oo=dl.board.matrix(yi,()=>ua.click(),!0),n.addEventListener("webglcontextlost",()=>{oo&&(oo(),oo=null,R0())})}ua.onclick=()=>{let n=vr.hidden;n?(yi.dispatchEvent(new Event("replay")),vr.currentTime=0,vr.play().catch(()=>{})):vr.pause(),vr.hidden=!n,yi.classList.toggle("is-replay",n),ua.setAttribute("aria-pressed",String(n)),ua.textContent=n?"\u8FD4\u56DE\u4E92\u52A8":"\u5F55\u50CF\u56DE\u653E"};vr.onerror=()=>{ha.textContent="\u5F55\u50CF\u65E0\u6CD5\u64AD\u653E\u3002\u8BF7\u5B8C\u6574\u89E3\u538B\u5C55\u6F14\u5305\uFF0C\u6216\u7528\u7B54\u8FA9\u5305\u5185\u7684 MP4\u3002",ha.hidden=!1};var eM=T0(()=>{vr.pause(),yi.dispatchEvent(new Event("replay"))});Ld.hidden=eM||!document.fullscreenEnabled;Ld.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.onfullscreenchange=()=>Ld.textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F";window.addEventListener("pagehide",n=>{n.persisted||(oo?.(),oo=null,C0||dl?.dispose(),Dd?.dispose())});try{QS()}catch(n){console.error(n),R0()}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

mediabunny/dist/modules/src/misc.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/logging.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/metadata.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/shared/bitstream.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/shared/aac-misc.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/shared/ac3-misc.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/version.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/packet.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/isobmff/isobmff-misc.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/isobmff/isobmff-reader.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/matroska/ebml.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/matroska/matroska-misc.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/sample.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/encode.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/custom-coder.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/reader.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/adts/adts-reader.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/codec-data.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/subtitles.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/media-source.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/codec.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/muxer.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/isobmff/isobmff-boxes.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/writer.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/target.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/isobmff/isobmff-muxer.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/matroska/matroska-muxer.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/output-format.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/output.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)

mediabunny/dist/modules/src/index.js:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)
*/
