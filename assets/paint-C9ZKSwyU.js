import{G as U}from"./GLTFLoader-D9JawWPz.js";import{M as G}from"./meshopt_decoder.module-j6OW_3Rk.js";import{z as $,Q as A,ab as K,T as H,aa as J,a7 as Q,J as ee,Z as te,a1 as P,b6 as O}from"./three-D-uhAm6N.js";import{s as ae}from"./regional-art-BNddq5vH.js";import{i as re}from"./index-BnQUw0EC.js";const B=["Courier","Wagon","Sprint","GT","Patrol"],xe=a=>B.includes(a),k={Pickup:"Wagon"},we=[...B,...Object.keys(k)],Me=a=>a in k?k[a]:a,m={paint:0,paint2:1,trim:2,glossBlack:3,chrome:4,glass:5,headlamp:6,lampHousing:7,lens:8,taillamp:9,indicator:10,reverse:11,rubber:12,interior:13,underbody:14,grille:15,plate:16,rim:17,disc:18,caliper:19,gap:22,mirror:23,tailLens:25,interiorLight:26};function R(a){a.updateWorldMatrix(!0,!1);const e=a.geometry,t=new $,n=e.getAttribute("position"),r=e.getAttribute("normal"),s=e.getAttribute("color");if(!n||!r||!s)throw new Error(`vehicle mesh ${a.name} lacks position, normal or COLOR_0`);const l=n.count,c=new Float32Array(l*3),i=new Float32Array(l*3),d=new Float32Array(l*4);for(let f=0;f<l;f++)c[f*3]=n.getX(f),c[f*3+1]=n.getY(f),c[f*3+2]=n.getZ(f),i[f*3]=r.getX(f),i[f*3+1]=r.getY(f),i[f*3+2]=r.getZ(f),d[f*4]=s.getX(f),d[f*4+1]=s.getY(f),d[f*4+2]=s.getZ(f),d[f*4+3]=s.itemSize>3?s.getW(f):1;t.setAttribute("position",new A(c,3)),t.setAttribute("normal",new A(i,3)),t.setAttribute("carStyle",new A(d,4));const u=e.getIndex();return u&&t.setIndex(new A(l>65535?Uint32Array.from(u.array):Uint16Array.from(u.array),1)),t.applyMatrix4(a.matrixWorld),t.computeBoundingSphere(),t}function F(a){let e=0,t=0;for(const c of a)e+=c.getAttribute("position").count,t+=c.getIndex().count;const n=new $;for(const[c,i]of[["position",3],["normal",3],["carStyle",4]]){const d=new Float32Array(e*i);let u=0;for(const f of a){const p=f.getAttribute(c).array;d.set(p,u),u+=p.length}n.setAttribute(c,new A(d,i))}const r=e>65535?new Uint32Array(t):new Uint16Array(t);let s=0,l=0;for(const c of a){const i=c.getIndex().array;for(let d=0;d<i.length;d++)r[l++]=i[d]+s;s+=c.getAttribute("position").count}return n.setIndex(new A(r,1)),n.computeBoundingSphere(),n}function N(a){const e=a.getAttribute("position").array,t=a.getAttribute("normal").array,n=a.getAttribute("carStyle").array,r=a.getIndex().array,s=new Uint8Array(e.length/3);let l=0;for(let c=0;c<r.length;c+=3){const i=r[c],d=r[c+1],u=r[c+2];if(Math.round(n[i*4]*255)!==m.glass)continue;const f=e[d*3]-e[i*3],p=e[d*3+1]-e[i*3+1],S=e[d*3+2]-e[i*3+2],o=e[u*3]-e[i*3],h=e[u*3+1]-e[i*3+1],b=e[u*3+2]-e[i*3+2],y=p*b-S*h,q=S*o-f*b,X=f*h-p*o,V=(e[i*3]+e[d*3]+e[u*3])/3,Y=(e[i*3+1]+e[d*3+1]+e[u*3+1])/3,D=(e[i*3+2]+e[d*3+2]+e[u*3+2])/3;y*V+q*(Y-.9)+X*(D-Math.max(-1,Math.min(1,D)))>=0||(r[c+1]=u,r[c+2]=d,s[i]=s[d]=s[u]=1,l++)}for(let c=0;c<s.length;c++)s[c]&&(t[c*3]=-t[c*3],t[c*3+1]=-t[c*3+1],t[c*3+2]=-t[c*3+2]);return l}function ce(a){const e=a.getAttribute("position").array,t=a.getAttribute("normal").array,n=a.getAttribute("carStyle").array,r=a.getIndex().array,s=e.length/3,l=new Int32Array(s);for(let o=0;o<s;o++)l[o]=o;const c=o=>{for(;l[o]!==o;)l[o]=l[l[o]],o=l[o];return o},i=(o,h)=>{o=c(o),h=c(h),o!==h&&(l[o]=h)};for(let o=0;o<r.length;o+=3)i(r[o],r[o+1]),i(r[o],r[o+2]);const d=(o,h)=>`${Math.round(o*2e3)},${Math.round(e[h*3+1]*2e3)},${Math.round(e[h*3+2]*2e3)}`,u=new Map;for(let o=0;o<s;o++){const h=d(e[o*3],o),b=u.get(h);b===void 0?u.set(h,o):i(o,b)}const f=new Map;for(let o=0;o<s;o++){const h=c(o),b=Math.round(n[o*4]*255);let y=f.get(h);y||f.set(h,y={cabin:!0,count:0,twins:0}),y.cabin&&=(b===m.interior||b===m.interiorLight)&&n[o*4+1]<=.5,y.count++,u.has(d(-e[o*3],o))&&y.twins++}const p=new Uint8Array(s);let S=0;for(let o=0;o<s;o++){const h=f.get(c(o));if(h.cabin&&h.twins<h.count*.5){p[o]=1,S++;continue}e[o*3]=-e[o*3],t[o*3]=-t[o*3]}for(let o=0;o<r.length;o+=3){if(p[r[o]])continue;const h=r[o+1];r[o+1]=r[o+2],r[o+2]=h}return a.computeBoundingSphere(),S}const oe=new Set([m.trim,m.headlamp,m.lampHousing,m.taillamp,m.indicator,m.reverse,m.grille,m.plate,m.gap,m.mirror]),ie=new Set([m.headlamp,m.lampHousing,m.taillamp,m.indicator,m.reverse]);function E(a,e,t=e,n=e){const r=a.getAttribute("position").array,s=a.getAttribute("normal").array,l=a.getAttribute("carStyle").array;let c=0;for(let i=0;i<r.length/3;i++){const d=Math.round(l[i*4]*255);if(!oe.has(d))continue;const u=d===m.grille?n:ie.has(d)?t:e;r[i*3]+=s[i*3]*u,r[i*3+1]+=s[i*3+1]*u,r[i*3+2]+=s[i*3+2]*u,c++}return c}function ne(a,e){const t=a.getAttribute("position"),n=a.getAttribute("carStyle");let r=0,s=0;for(let l=0;l<t.count;l++){const c=Math.round(n.getX(l)*255);if(c!==m.paint&&c!==m.paint2)continue;const i=Math.abs(t.getX(l)),d=t.getY(l),u=t.getZ(l);Math.abs(u)<.45&&Math.abs(d-(e-.15))<.12&&(r=Math.max(r,i)),Math.abs(u+.2)<.6&&i<.3&&(s=Math.max(s,d))}return{halfWidth:r,roof:s}}function W(a,e){return new Promise((t,n)=>a.parse(e,"",t,n))}function j(a){const e=new Map;return a.updateMatrixWorld(!0),a.traverse(t=>{t.isMesh&&e.set(t.name,t)}),e}function C(a,e){const t=a.get(e);if(!t)throw new Error(`vehicle glb lacks node ${e}`);return t}function Z(a){a.traverse(e=>{const t=e;if(t.isMesh){t.geometry.dispose();for(const n of Array.isArray(t.material)?t.material:[t.material])n.dispose()}})}async function _e(a,e,t,n){const r=new U;r.setMeshoptDecoder(G);const s=await W(r,a),l=j(s.scene),c=R(C(l,"body_lod0")),i=R(C(l,"glass_lod0")),d=R(C(l,"body_lod1")),u=R(C(l,"glass_lod1"));for(const S of[c,i,d,u])ce(S);N(i),N(u),E(c,.002),E(d,.006,.013,.026);const f=F([d,u]);d.dispose(),u.dispose(),Z(s.scene);const p={hingeX:-t.door.hinge[0],hingeZ:t.door.hinge[2],sign:-1};return{kind:e,lod0:{body:c,glass:i},lod1:{body:f},decal:ne(c,n),door:p,manifest:t}}async function ke(a){const e=new U;e.setMeshoptDecoder(G);const t=await W(e,a),n=j(t.scene),r=l=>{const c=R(C(n,`wheel_lod${l}`)),i=R(C(n,`caliper_lod${l}`)),d=F([c,i]);return c.dispose(),i.dispose(),d},s={lod0:r(0),lod1:r(1)};return Z(t.scene),s}const M=[5,20],z=[M[0]*4,M[1]*4];function L(a,e,t,n){const r=new K(a,e,t);return r.name=n,r.count=0,r.frustumCulled=!1,r.visible=!1,r.matrixAutoUpdate=!1,r.instanceMatrix.setUsage(H),r}function w(a,e,t,n){const r=new J(new Float32Array(t*n),n);r.setUsage(H);for(const s of a)s.setAttribute(e,r);return r}class I{constructor(e,t,n,r,s){this.capacity=r,this.body=L(e,n.body,r,s),this.glass=t?L(t,n.glass,r,s+" glass"):null,this.glass&&(this.glass.renderOrder=1);const l=t?[e,t]:[e];this.state=w(l,"carState",r,4),this.paint=w([e],"carPaint",r,3),this.paint2=w([e],"carPaint2",r,3)}capacity;body;glass;state;paint;paint2;count=0;get meshes(){return this.glass?[this.body,this.glass]:[this.body]}write(e,t,n,r,s,l,c){const i=this.count++;this.body.setMatrixAt(i,e),this.glass?.setMatrixAt(i,e),this.state.setXYZW(i,t,n,r,s),this.paint.setXYZ(i,l.r,l.g,l.b),this.paint2.setXYZ(i,c.r,c.g,c.b)}finish(e){for(const t of this.meshes)t.count=this.count,t.visible=e&&this.count>0;if(this.count){for(const t of this.meshes)t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,this.count*16),t.instanceMatrix.needsUpdate=!0;for(const[t,n]of[[this.state,4],[this.paint,3],[this.paint2,3]])t.clearUpdateRanges(),t.addUpdateRange(0,this.count*n),t.needsUpdate=!0}}setShown(e){for(const t of this.meshes)t.visible=e&&this.count>0}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.dispose()}}class T{constructor(e,t,n,r){this.capacity=n,this.mesh=L(e,t,n,r),this.spin=w([e],"wheelSpin",n,1)}capacity;mesh;spin;count=0;write(e,t){if(this.count>=this.capacity)return;const n=this.count++;this.mesh.setMatrixAt(n,e),this.spin.setX(n,t)}finish(e){this.mesh.count=this.count,this.mesh.visible=e&&this.count>0,this.count&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,this.count*16),this.mesh.instanceMatrix.needsUpdate=!0,this.spin.clearUpdateRanges(),this.spin.addUpdateRange(0,this.count),this.spin.needsUpdate=!0)}setShown(e){this.mesh.visible=e&&this.count>0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose()}}function Le(a,e){return{geometry:a,lods:[new I(a.lod0.body,a.lod0.glass,e,M[0],`Glb ${a.kind} LOD0`),new I(a.lod1.body,null,e,M[1],`Glb ${a.kind} LOD1`)]}}function De(a,e){return[new T(a.lod0,e,z[0],"Glb wheels LOD0"),new T(a.lod1,e,z[1],"Glb wheels LOD1")]}const g={head:1,tail:2,brake:4,reverse:8,indicatorLeft:16,indicatorRight:32,beaconRed:64,beaconBlue:128,drl:256,trim:512},_=a=>a-Math.floor(a),se=.38,le=.16,de=9.5;function Pe(a){let e=g.drl;if(a.night>se&&(e|=g.head|g.tail),(a.braking||a.traffic&&Math.abs(a.speed)<.4)&&(e|=g.brake),a.reverse&&(e|=g.reverse),_(a.time*1.5+a.id*.137)<.5&&(a.doorOpen||a.wrecked?e|=g.indicatorLeft|g.indicatorRight:Math.abs(a.speed)<de&&Math.abs(a.steer)>le&&(e|=a.steer>0?g.indicatorLeft:g.indicatorRight)),a.patrol){const r=_(a.time*1.7+a.id*.31),s=l=>l<.09||l>=.15&&l<.24;s(r)&&(e|=g.beaconRed),s(_(r+.5))&&(e|=g.beaconBlue)}return e}function Oe(a,e,t){const n=Math.abs(e);if(n<.3)return 0;const r=Math.atan(t*a/Math.max(n,1))*Math.sign(e);return Math.max(-.6,Math.min(.6,r))}const v=a=>`${g[a].toFixed(1)}`,fe=`
attribute vec4 carStyle;
varying vec4 vCarStyle;
varying vec3 vCarLocal;
#ifdef CAR_DOOR
attribute vec4 carState;
#endif
#ifdef CAR_PAINT
attribute vec3 carPaint;
attribute vec3 carPaint2;
varying vec3 vCarPaint;
varying vec3 vCarPaint2;
varying float vCarMask;
#endif
#ifdef CAR_WHEEL
attribute float wheelSpin;
#endif
`,ue=`
#include <beginnormal_vertex>
vCarStyle = carStyle;
#ifdef CAR_DOOR
  // Driver door: rotate about the vertical hinge axis; + swings out toward -x.
  float carDoor = carState.x * step(0.5, carStyle.y);
  float carDoorC = cos(carDoor), carDoorS = sin(carDoor);
  objectNormal = vec3(objectNormal.x * carDoorC + objectNormal.z * carDoorS, objectNormal.y,
    -objectNormal.x * carDoorS + objectNormal.z * carDoorC);
#endif
#ifdef CAR_WHEEL
  // Spin about the axle; the caliper (style 19) stays put.
  float carStyleId = floor(carStyle.x * 255.0 + 0.5);
  float carSpin = wheelSpin * (1.0 - step(18.5, carStyleId) * step(carStyleId, 19.5));
  float carSpinC = cos(carSpin), carSpinS = sin(carSpin);
  objectNormal.yz = vec2(objectNormal.y * carSpinC - objectNormal.z * carSpinS,
    objectNormal.y * carSpinS + objectNormal.z * carSpinC);
#endif
#ifdef CAR_PAINT
  vCarPaint = carPaint;
  vCarPaint2 = carPaint2;
  vCarMask = carState.y;
#endif
`,he=`
#include <begin_vertex>
vCarLocal = transformed;
#ifdef CAR_DOOR
  vec2 carHinge = transformed.xz - carState.zw;
  transformed.xz = carState.zw + vec2(carHinge.x * carDoorC + carHinge.y * carDoorS,
    -carHinge.x * carDoorS + carHinge.y * carDoorC);
#endif
#ifdef CAR_PAINT
  // Trim part (style 27) only on instances with the trim bit: else collapse it.
  if (abs(carStyle.x * 255.0 - 27.0) < 0.5 && mod(floor(carState.y / ${v("trim")} + 0.001), 2.0) < 0.5) transformed = vec3(0.0);
#endif
#ifdef CAR_WHEEL
  transformed.yz = vec2(transformed.y * carSpinC - transformed.z * carSpinS,
    transformed.y * carSpinS + transformed.z * carSpinC);
#endif
`,me=`
varying vec4 vCarStyle;
varying vec3 vCarLocal;
#ifdef CAR_PAINT
varying vec3 vCarPaint;
varying vec3 vCarPaint2;
varying float vCarMask;
float carLamp(float lampBit) { return mod(floor(vCarMask / lampBit + 0.001), 2.0); }
#endif
// Hexagonal grille mesh: 0 inside a cell, 1 on the web between cells.
float carHoneycomb(vec2 p) {
  const vec2 r = vec2(1.0, 1.7320508);
  vec2 a = mod(p, r) - 0.5 * r;
  vec2 b = mod(p - 0.5 * r, r) - 0.5 * r;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;
  vec2 q = abs(g);
  float d = max(dot(q, vec2(0.5, 0.8660254)), q.x);
  float w = max(fwidth(d), 1e-4) * 1.2;
  return smoothstep(0.40 - w, 0.40 + w, d);
}
`,ge=`
int carS = int(vCarStyle.x * 255.0 + 0.5);
float carAO = vCarStyle.z;
vec3 carAlbedo = vec3(0.04);
float carRough = 0.6, carMetal = 0.0, carCoat = 0.0, carSpec = 1.0, carAlpha = 1.0;
vec3 carEmit = vec3(0.0);
#ifdef CAR_PAINT
  float carNightLit = carLamp(${v("tail")});
  // Road grime on the lower body.
  float carGrime = smoothstep(0.58, 0.16, vCarLocal.y);
#else
  float carNightLit = 0.0;
  float carGrime = 0.0;
#endif
if (carS <= 1) {
#ifdef CAR_PAINT
  carAlbedo = carS == 0 ? vCarPaint : vCarPaint2;
#endif
  carRough = 0.34; carMetal = 0.4; carCoat = 1.0;
  carAlbedo = mix(carAlbedo, vec3(0.085, 0.072, 0.058), carGrime * 0.32);
  carRough = mix(carRough, 0.8, carGrime * 0.45);
  carCoat *= 1.0 - carGrime * 0.4;
} else if (carS == 2) {
  carAlbedo = vec3(0.028); carRough = 0.74;
  carAlbedo = mix(carAlbedo, vec3(0.06, 0.052, 0.045), carGrime * 0.4);
} else if (carS == 3) {
  carAlbedo = vec3(0.010); carRough = 0.14; carCoat = 0.9;
} else if (carS == 4) {
  carAlbedo = vec3(0.92); carMetal = 1.0; carRough = 0.08;
} else if (carS == 5) {
  // Opaque glazing (LOD1 merges the glass into the body).
  carAlbedo = vec3(0.010, 0.013, 0.015); carRough = 0.04; carCoat = 1.0;
#ifdef CAR_GLASS
  // Tinted: the cabin shows through, darker than the sky it reflects.
  carAlpha = 0.7;
#endif
} else if (carS == 6) {
  carAlbedo = vec3(0.80); carRough = 0.12; carMetal = 0.5;
#ifdef CAR_PAINT
  carEmit = vec3(1.0, 0.95, 0.86) * (carLamp(${v("head")}) * 5.5 + carLamp(${v("drl")}) * 0.4);
#endif
} else if (carS == 7) {
  carAlbedo = vec3(0.80); carMetal = 1.0; carRough = 0.16;
} else if (carS == 8) {
#ifdef CAR_GLASS
  carAlbedo = vec3(0.5); carRough = 0.02; carAlpha = 0.08;
#else
  discard;
#endif
} else if (carS == 9 || carS == 25) {
  // Tail lamps. On red paint a bright red lamp vanishes, so the lamp turns
  // to deep smoked ruby there and keeps a faint glow to read as a lamp.
  float redness = 0.0;
#ifdef CAR_PAINT
  redness = clamp((vCarPaint.r - max(vCarPaint.g, vCarPaint.b)) / max(vCarPaint.r, 1e-3) * 1.6 - 0.35, 0.0, 1.0);
#endif
  carAlbedo = mix(vec3(0.36, 0.012, 0.010), vec3(0.075, 0.004, 0.005), redness);
  carRough = 0.1; carCoat = 1.0;
  vec3 red = vec3(1.0, 0.035, 0.02);
  carEmit = red * (0.10 + 0.22 * redness);
#ifdef CAR_PAINT
  carEmit += red * (carNightLit * 1.6 + carLamp(${v("brake")}) * 6.0);
#endif
} else if (carS == 10) {
  carAlbedo = vec3(0.55, 0.24, 0.02); carRough = 0.12; carCoat = 1.0;
#ifdef CAR_PAINT
  float left = step(0.0, vCarLocal.x);
  carEmit = vec3(1.0, 0.42, 0.04) * 5.0 *
    (left * carLamp(${v("indicatorLeft")}) + (1.0 - left) * carLamp(${v("indicatorRight")}));
#endif
} else if (carS == 11) {
  carAlbedo = vec3(0.70); carRough = 0.1; carCoat = 1.0;
#ifdef CAR_PAINT
  carEmit = vec3(1.0, 0.97, 0.92) * carLamp(${v("reverse")}) * 4.0;
#endif
} else if (carS == 12) {
  carAlbedo = vec3(0.030, 0.029, 0.028); carRough = 0.86; carSpec = 0.5;
} else if (carS == 13) {
  carAlbedo = vec3(0.032); carRough = 0.78;
} else if (carS == 14) {
  carAlbedo = vec3(0.016); carRough = 0.95; carSpec = 0.3;
} else if (carS == 15) {
  float web = carHoneycomb(vCarLocal.xy / 0.024);
  carAlbedo = mix(vec3(0.004), vec3(0.045), web);
  carRough = mix(0.95, 0.32, web); carCoat = 0.6 * web; carSpec = mix(0.2, 1.0, web);
  carAO *= mix(0.35, 1.0, web);
} else if (carS == 16) {
  carAlbedo = vec3(0.72, 0.72, 0.68); carRough = 0.5;
} else if (carS == 17) {
  carAlbedo = vec3(0.58, 0.59, 0.6); carMetal = 1.0; carRough = 0.3;
} else if (carS == 18) {
  carAlbedo = vec3(0.30, 0.29, 0.28); carMetal = 1.0; carRough = 0.55;
} else if (carS == 19) {
  carAlbedo = vec3(0.34, 0.035, 0.03); carRough = 0.4; carCoat = 0.6;
} else if (carS == 20) {
  carAlbedo = vec3(0.30, 0.02, 0.02); carRough = 0.15; carCoat = 1.0;
#ifdef CAR_PAINT
  carEmit = vec3(1.0, 0.04, 0.03) * (0.15 + carLamp(${v("beaconRed")}) * 9.0);
#endif
} else if (carS == 21) {
  carAlbedo = vec3(0.02, 0.05, 0.36); carRough = 0.15; carCoat = 1.0;
#ifdef CAR_PAINT
  carEmit = vec3(0.05, 0.18, 1.0) * (0.15 + carLamp(${v("beaconBlue")}) * 9.0);
#endif
} else if (carS == 22) {
  carAlbedo = vec3(0.003); carRough = 1.0; carSpec = 0.0; carAO *= 0.4;
} else if (carS == 23) {
  carAlbedo = vec3(0.85); carMetal = 1.0; carRough = 0.03;
} else if (carS == 24) {
  carAlbedo = vec3(0.022); carRough = 0.45;
} else if (carS == 27) {
  // Tailgate pad: dark padded canvas.
  carAlbedo = vec3(0.030, 0.038, 0.052); carRough = 0.92; carSpec = 0.4;
} else {
  carAlbedo = vec3(0.11, 0.10, 0.09); carRough = 0.9;
}
diffuseColor.rgb = carAlbedo * mix(1.0, carAO, 0.3);
`,pe=`
{
  float ambientOcclusion = mix(1.0, carAO, 0.92);
  reflectedLight.indirectDiffuse *= ambientOcclusion;
  reflectedLight.directDiffuse *= mix(1.0, carAO, 0.45);
  #if defined( USE_CLEARCOAT )
    clearcoatSpecularIndirect *= ambientOcclusion;
  #endif
  #if defined( USE_ENVMAP ) && defined( STANDARD )
    float carDotNV = saturate( dot( geometryNormal, geometryViewDir ) );
    reflectedLight.indirectSpecular *= computeSpecularOcclusion( carDotNV, ambientOcclusion, material.roughness );
  #endif
}
`;function x(a,e){if(!a.includes(e))throw new Error(`vehicle shader: three chunk ${e} missing`)}const ve=`
  #ifndef USE_ENVMAP
  float carGlass = 1.0 - step(.5, abs(float(carS) - 5.0));
  float carEnamel = 1.0 - step(1.5, float(carS));
  float carChrome = max(1.0 - step(.5, abs(float(carS) - 4.0)), 1.0 - step(.5, abs(float(carS) - 23.0)));
  vec3 carReflected = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
  float skyAngle = sqrt(max(0.0, carReflected.y));
  vec3 reflectedSky = mix(carSkyHorizon, carSkyZenith, skyAngle * .92);
  float carFacingSun = max(0.0, dot(carReflected, carSkySun));
  float carGlint = pow(carFacingSun, mix(91.0, 7.5, carRough)) * (1.0 - carSkyNight);
  reflectedSky += vec3(1.0, .82, .55) * carGlint * .64;
  // Road and tree tones meet the sky at a broken, roughness-filtered horizon.
  float crownHeight = .015 + .045 * sin(carReflected.x * 20.0 + carReflected.z * 8.0)
    + .021 * cos(carReflected.z * 33.0);
  float horizonWidth = .026 + carRough * .16;
  float skyCoverage = smoothstep(crownHeight - horizonWidth, crownHeight + horizonWidth, carReflected.y);
  vec3 roadBounce = carSkyGround * mix(vec3(.17,.17,.16),vec3(.135,.20,.124),smoothstep(-.50,.0,carReflected.y));
  vec3 reflectedLocal = mix(roadBounce, reflectedSky, skyCoverage);
  float edge = pow(1.0 - saturate(dot(geometryViewDir, normal)), 5.0);
  vec3 finishTint = mix(vec3(1.0), mix(carAlbedo, vec3(.83), .57), carEnamel);
  float finish = dot(vec3(carGlass, carEnamel, carChrome), vec3(.65,.43,.74));
  reflectedLight.indirectSpecular += reflectedLocal * finishTint * finish *
    mix(.33,1.0,edge) * (1.0 - .45*carRough) * mix(1.0,.42,carSkyNight);
  #endif
`;function be(a,e,t){const n={CAR_SURFACE:""};e==="body"&&Object.assign(n,{CAR_DOOR:"",CAR_PAINT:""}),e==="glass"&&Object.assign(n,{CAR_DOOR:"",CAR_GLASS:""}),e==="wheel"&&(n.CAR_WHEEL="");const r=a;r.defines={...r.defines,...n},a.onBeforeCompile=s=>{for(const i of["#include <beginnormal_vertex>","#include <begin_vertex>"])x(s.vertexShader,i);s.vertexShader=fe+s.vertexShader.replace("#include <beginnormal_vertex>",ue).replace("#include <begin_vertex>",he);const l=s.fragmentShader;for(const i of["#include <color_fragment>","#include <roughnessmap_fragment>","#include <metalnessmap_fragment>","#include <emissivemap_fragment>","#include <lights_physical_fragment>","#include <aomap_fragment>"])x(l,i);let c=me+l.replace("#include <color_fragment>",`#include <color_fragment>
`+ge).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = carRough;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = carMetal;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += carEmit;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat *= carCoat;
        #endif
        material.specularColor *= carSpec;
        material.specularF90 *= carSpec;`).replace("#include <aomap_fragment>",(t?ve:"")+pe);if(t&&(s.uniforms.carSkyHorizon={get value(){return t.horizon()}},s.uniforms.carSkyZenith={get value(){return t.zenith()}},s.uniforms.carSkyGround={value:t.ground},s.uniforms.carSkySun={value:t.sun},s.uniforms.carSkyNight={get value(){return t.night()}},c=`uniform vec3 carSkyHorizon, carSkyZenith, carSkyGround, carSkySun;
uniform float carSkyNight;
`+c),e==="glass"){const i="vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;";x(c,i),x(c,"#include <opaque_fragment>"),c=c.replace(i,`
        float carFresnel = pow(1.0 - saturate(dot(normal, geometryViewDir)), 5.0);
        diffuseColor.a = mix(carAlpha, 1.0, carFresnel * 0.85);
        vec3 outgoingLight = totalDiffuse * diffuseColor.a + totalSpecular + totalEmissiveRadiance;`)}s.fragmentShader=c},a.customProgramCacheKey=()=>`bta-vehicle-${e}-v2${t?"-directional-sky":""}`}function Ne(a,e){const t=new Q({color:16777215,roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.035});return t.name=`Vehicle ${a}`,t.side=ee,a==="glass"&&(t.forceSinglePass=!0,t.transparent=!0,t.depthWrite=!1,t.blending=te,t.blendSrc=P,t.blendDst=O,t.blendSrcAlpha=P,t.blendDstAlpha=O),be(t,a,e),ae(re(t,a==="glass"?14:9))}export{I as B,g as L,m as S,_e as a,Me as b,Ne as c,Le as d,F as e,xe as i,M as k,Pe as l,we as m,ke as p,Oe as s,De as w};
