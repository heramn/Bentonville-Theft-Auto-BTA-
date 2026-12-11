import{G as $,M as z}from"./meshopt_decoder.module-C9iuEC6q.js";import{z as B,Q as y,aa as K,T as F,a9 as J,a7 as Q,J as ee,Z as te,a1 as P,a_ as N}from"./three-CID3jG7c.js";import{s as ae}from"./regional-art-DI3vnVxf.js";import{i as re}from"./index-Bpry2mzQ.js";const G=["Courier","Wagon","Sprint","GT","Patrol"],Ce=t=>G.includes(t),L={Pickup:"Wagon"},Re=[...G,...Object.keys(L)],we=t=>t in L?L[t]:t,g={paint:0,paint2:1,trim:2,chrome:4,glass:5,headlamp:6,lampHousing:7,taillamp:9,indicator:10,reverse:11,rubber:12,interior:13,underbody:14,grille:15,plate:16,rim:17,gap:22,mirror:23,interiorLight:26};function C(t){t.updateWorldMatrix(!0,!1);const e=t.geometry,a=new B,c=e.getAttribute("position"),r=e.getAttribute("normal"),l=e.getAttribute("color");if(!c||!r||!l)throw new Error(`vehicle mesh ${t.name} lacks position, normal or COLOR_0`);const s=c.count,i=new Float32Array(s*3),n=new Float32Array(s*3),d=new Float32Array(s*4);for(let f=0;f<s;f++)i[f*3]=c.getX(f),i[f*3+1]=c.getY(f),i[f*3+2]=c.getZ(f),n[f*3]=r.getX(f),n[f*3+1]=r.getY(f),n[f*3+2]=r.getZ(f),d[f*4]=l.getX(f),d[f*4+1]=l.getY(f),d[f*4+2]=l.getZ(f),d[f*4+3]=l.itemSize>3?l.getW(f):1;a.setAttribute("position",new y(i,3)),a.setAttribute("normal",new y(n,3)),a.setAttribute("carStyle",new y(d,4));const u=e.getIndex();return u&&a.setIndex(new y(s>65535?Uint32Array.from(u.array):Uint16Array.from(u.array),1)),a.applyMatrix4(t.matrixWorld),a.computeBoundingSphere(),a}function H(t){let e=0,a=0;for(const i of t)e+=i.getAttribute("position").count,a+=i.getIndex().count;const c=new B;for(const[i,n]of[["position",3],["normal",3],["carStyle",4]]){const d=new Float32Array(e*n);let u=0;for(const f of t){const p=f.getAttribute(i).array;d.set(p,u),u+=p.length}c.setAttribute(i,new y(d,n))}const r=e>65535?new Uint32Array(a):new Uint16Array(a);let l=0,s=0;for(const i of t){const n=i.getIndex().array;for(let d=0;d<n.length;d++)r[s++]=n[d]+l;l+=i.getAttribute("position").count}return c.setIndex(new y(r,1)),c.computeBoundingSphere(),c}function E(t){const e=t.getAttribute("position").array,a=t.getAttribute("normal").array,c=t.getAttribute("carStyle").array,r=t.getIndex().array,l=new Uint8Array(e.length/3);let s=0;for(let i=0;i<r.length;i+=3){const n=r[i],d=r[i+1],u=r[i+2];if(Math.round(c[n*4]*255)!==g.glass)continue;const f=e[d*3]-e[n*3],p=e[d*3+1]-e[n*3+1],A=e[d*3+2]-e[n*3+2],o=e[u*3]-e[n*3],h=e[u*3+1]-e[n*3+1],v=e[u*3+2]-e[n*3+2],S=p*v-A*h,q=A*o-f*v,Z=f*h-p*o,Y=(e[n*3]+e[d*3]+e[u*3])/3,V=(e[n*3+1]+e[d*3+1]+e[u*3+1])/3,O=(e[n*3+2]+e[d*3+2]+e[u*3+2])/3;S*Y+q*(V-.9)+Z*(O-Math.max(-1,Math.min(1,O)))>=0||(r[i+1]=u,r[i+2]=d,l[n]=l[d]=l[u]=1,s++)}for(let i=0;i<l.length;i++)l[i]&&(a[i*3]=-a[i*3],a[i*3+1]=-a[i*3+1],a[i*3+2]=-a[i*3+2]);return s}function ie(t){const e=t.getAttribute("position").array,a=t.getAttribute("normal").array,c=t.getAttribute("carStyle").array,r=t.getIndex().array,l=e.length/3,s=new Int32Array(l);for(let o=0;o<l;o++)s[o]=o;const i=o=>{for(;s[o]!==o;)s[o]=s[s[o]],o=s[o];return o},n=(o,h)=>{o=i(o),h=i(h),o!==h&&(s[o]=h)};for(let o=0;o<r.length;o+=3)n(r[o],r[o+1]),n(r[o],r[o+2]);const d=(o,h)=>`${Math.round(o*2e3)},${Math.round(e[h*3+1]*2e3)},${Math.round(e[h*3+2]*2e3)}`,u=new Map;for(let o=0;o<l;o++){const h=d(e[o*3],o),v=u.get(h);v===void 0?u.set(h,o):n(o,v)}const f=new Map;for(let o=0;o<l;o++){const h=i(o),v=Math.round(c[o*4]*255);let S=f.get(h);S||f.set(h,S={cabin:!0,count:0,twins:0}),S.cabin&&=(v===g.interior||v===g.interiorLight)&&c[o*4+1]<=.5,S.count++,u.has(d(-e[o*3],o))&&S.twins++}const p=new Uint8Array(l);let A=0;for(let o=0;o<l;o++){const h=f.get(i(o));if(h.cabin&&h.twins<h.count*.5){p[o]=1,A++;continue}e[o*3]=-e[o*3],a[o*3]=-a[o*3]}for(let o=0;o<r.length;o+=3){if(p[r[o]])continue;const h=r[o+1];r[o+1]=r[o+2],r[o+2]=h}return t.computeBoundingSphere(),A}const oe=new Set([g.trim,g.headlamp,g.lampHousing,g.taillamp,g.indicator,g.reverse,g.grille,g.plate,g.gap,g.mirror]),ce=new Set([g.headlamp,g.lampHousing,g.taillamp,g.indicator,g.reverse]);function k(t,e,a=e,c=e){const r=t.getAttribute("position").array,l=t.getAttribute("normal").array,s=t.getAttribute("carStyle").array;let i=0;for(let n=0;n<r.length/3;n++){const d=Math.round(s[n*4]*255);if(!oe.has(d))continue;const u=d===g.grille?c:ce.has(d)?a:e;r[n*3]+=l[n*3]*u,r[n*3+1]+=l[n*3+1]*u,r[n*3+2]+=l[n*3+2]*u,i++}return i}function ne(t,e){const a=t.getAttribute("position"),c=t.getAttribute("carStyle");let r=0,l=0;for(let s=0;s<a.count;s++){const i=Math.round(c.getX(s)*255);if(i!==g.paint&&i!==g.paint2)continue;const n=Math.abs(a.getX(s)),d=a.getY(s),u=a.getZ(s);Math.abs(u)<.45&&Math.abs(d-(e-.15))<.12&&(r=Math.max(r,n)),Math.abs(u+.2)<.6&&n<.3&&(l=Math.max(l,d))}return{halfWidth:r,roof:l}}function j(t,e){return new Promise((a,c)=>t.parse(e,"",a,c))}function W(t){const e=new Map;return t.updateMatrixWorld(!0),t.traverse(a=>{a.isMesh&&e.set(a.name,a)}),e}function R(t,e){const a=t.get(e);if(!a)throw new Error(`vehicle glb lacks node ${e}`);return a}function X(t){t.traverse(e=>{const a=e;if(a.isMesh){a.geometry.dispose();for(const c of Array.isArray(a.material)?a.material:[a.material])c.dispose()}})}async function xe(t,e,a,c){const r=new $;r.setMeshoptDecoder(z);const l=await j(r,t),s=W(l.scene),i=C(R(s,"body_lod0")),n=C(R(s,"glass_lod0")),d=C(R(s,"body_lod1")),u=C(R(s,"glass_lod1"));for(const A of[i,n,d,u])ie(A);E(n),E(u),k(i,.002),k(d,.006,.013,.026);const f=H([d,u]);d.dispose(),u.dispose(),X(l.scene);const p={hingeX:-a.door.hinge[0],hingeZ:a.door.hinge[2],sign:-1};return{kind:e,lod0:{body:i,glass:n},lod1:{body:f},decal:ne(i,c),door:p,manifest:a}}async function Me(t){const e=new $;e.setMeshoptDecoder(z);const a=await j(e,t),c=W(a.scene),r=s=>{const i=C(R(c,`wheel_lod${s}`)),n=C(R(c,`caliper_lod${s}`)),d=H([i,n]);return i.dispose(),n.dispose(),d},l={lod0:r(0),lod1:r(1)};return X(a.scene),l}const M=[5,20],I=[M[0]*4,M[1]*4];function D(t,e,a,c){const r=new K(t,e,a);return r.name=c,r.count=0,r.frustumCulled=!1,r.visible=!1,r.matrixAutoUpdate=!1,r.instanceMatrix.setUsage(F),r}function x(t,e,a,c){const r=new J(new Float32Array(a*c),c);r.setUsage(F);for(const l of t)l.setAttribute(e,r);return r}class U{constructor(e,a,c,r,l){this.capacity=r,this.body=D(e,c.body,r,l),this.glass=a?D(a,c.glass,r,l+" glass"):null,this.glass&&(this.glass.renderOrder=1);const s=a?[e,a]:[e];this.state=x(s,"carState",r,4),this.paint=x([e],"carPaint",r,3),this.paint2=x([e],"carPaint2",r,3)}capacity;body;glass;state;paint;paint2;count=0;get meshes(){return this.glass?[this.body,this.glass]:[this.body]}write(e,a,c,r,l,s,i){const n=this.count++;this.body.setMatrixAt(n,e),this.glass?.setMatrixAt(n,e),this.state.setXYZW(n,a,c,r,l),this.paint.setXYZ(n,s.r,s.g,s.b),this.paint2.setXYZ(n,i.r,i.g,i.b)}finish(e){for(const a of this.meshes)a.count=this.count,a.visible=e&&this.count>0;if(this.count){for(const a of this.meshes)a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,this.count*16),a.instanceMatrix.needsUpdate=!0;for(const[a,c]of[[this.state,4],[this.paint,3],[this.paint2,3]])a.clearUpdateRanges(),a.addUpdateRange(0,this.count*c),a.needsUpdate=!0}}setShown(e){for(const a of this.meshes)a.visible=e&&this.count>0}dispose(){for(const e of this.meshes)e.removeFromParent(),e.geometry.dispose(),e.dispose()}}class T{constructor(e,a,c,r){this.capacity=c,this.mesh=D(e,a,c,r),this.spin=x([e],"wheelSpin",c,1)}capacity;mesh;spin;count=0;write(e,a){if(this.count>=this.capacity)return;const c=this.count++;this.mesh.setMatrixAt(c,e),this.spin.setX(c,a)}finish(e){this.mesh.count=this.count,this.mesh.visible=e&&this.count>0,this.count&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,this.count*16),this.mesh.instanceMatrix.needsUpdate=!0,this.spin.clearUpdateRanges(),this.spin.addUpdateRange(0,this.count),this.spin.needsUpdate=!0)}setShown(e){this.mesh.visible=e&&this.count>0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose()}}function _e(t,e){return{geometry:t,lods:[new U(t.lod0.body,t.lod0.glass,e,M[0],`Glb ${t.kind} LOD0`),new U(t.lod1.body,null,e,M[1],`Glb ${t.kind} LOD1`)]}}function Le(t,e){return[new T(t.lod0,e,I[0],"Glb wheels LOD0"),new T(t.lod1,e,I[1],"Glb wheels LOD1")]}const m={head:1,tail:2,brake:4,reverse:8,indicatorLeft:16,indicatorRight:32,beaconRed:64,beaconBlue:128,drl:256,trim:512},_=t=>t-Math.floor(t),se=.38,le=.16,de=9.5;function De(t){let e=m.drl;if(t.night>se&&(e|=m.head|m.tail),(t.braking||t.traffic&&Math.abs(t.speed)<.4)&&(e|=m.brake),t.reverse&&(e|=m.reverse),_(t.time*1.5+t.id*.137)<.5&&(t.doorOpen||t.wrecked?e|=m.indicatorLeft|m.indicatorRight:Math.abs(t.speed)<de&&Math.abs(t.steer)>le&&(e|=t.steer>0?m.indicatorLeft:m.indicatorRight)),t.patrol){const r=_(t.time*1.7+t.id*.31),l=s=>s<.09||s>=.15&&s<.24;l(r)&&(e|=m.beaconRed),l(_(r+.5))&&(e|=m.beaconBlue)}return e}function Oe(t,e,a){const c=Math.abs(e);if(c<.3)return 0;const r=Math.atan(a*t/Math.max(c,1))*Math.sign(e);return Math.max(-.6,Math.min(.6,r))}const b=t=>`${m[t].toFixed(1)}`,fe=`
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
  if (abs(carStyle.x * 255.0 - 27.0) < 0.5 && mod(floor(carState.y / ${b("trim")} + 0.001), 2.0) < 0.5) transformed = vec3(0.0);
#endif
#ifdef CAR_WHEEL
  transformed.yz = vec2(transformed.y * carSpinC - transformed.z * carSpinS,
    transformed.y * carSpinS + transformed.z * carSpinC);
#endif
`,ge=`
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
`,me=`
int carS = int(vCarStyle.x * 255.0 + 0.5);
float carAO = vCarStyle.z;
vec3 carAlbedo = vec3(0.04);
float carRough = 0.6, carMetal = 0.0, carCoat = 0.0, carSpec = 1.0, carAlpha = 1.0;
vec3 carEmit = vec3(0.0);
#ifdef CAR_PAINT
  float carNightLit = carLamp(${b("tail")});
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
  carEmit = vec3(1.0, 0.95, 0.86) * (carLamp(${b("head")}) * 5.5 + carLamp(${b("drl")}) * 0.4);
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
  carEmit += red * (carNightLit * 1.6 + carLamp(${b("brake")}) * 6.0);
#endif
} else if (carS == 10) {
  carAlbedo = vec3(0.55, 0.24, 0.02); carRough = 0.12; carCoat = 1.0;
#ifdef CAR_PAINT
  float left = step(0.0, vCarLocal.x);
  carEmit = vec3(1.0, 0.42, 0.04) * 5.0 *
    (left * carLamp(${b("indicatorLeft")}) + (1.0 - left) * carLamp(${b("indicatorRight")}));
#endif
} else if (carS == 11) {
  carAlbedo = vec3(0.70); carRough = 0.1; carCoat = 1.0;
#ifdef CAR_PAINT
  carEmit = vec3(1.0, 0.97, 0.92) * carLamp(${b("reverse")}) * 4.0;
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
  carEmit = vec3(1.0, 0.04, 0.03) * (0.15 + carLamp(${b("beaconRed")}) * 9.0);
#endif
} else if (carS == 21) {
  carAlbedo = vec3(0.02, 0.05, 0.36); carRough = 0.15; carCoat = 1.0;
#ifdef CAR_PAINT
  carEmit = vec3(0.05, 0.18, 1.0) * (0.15 + carLamp(${b("beaconBlue")}) * 9.0);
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
`;function w(t,e){if(!t.includes(e))throw new Error(`vehicle shader: three chunk ${e} missing`)}function be(t,e){const a={CAR_SURFACE:""};e==="body"&&Object.assign(a,{CAR_DOOR:"",CAR_PAINT:""}),e==="glass"&&Object.assign(a,{CAR_DOOR:"",CAR_GLASS:""}),e==="wheel"&&(a.CAR_WHEEL="");const c=t;c.defines={...c.defines,...a},t.onBeforeCompile=r=>{for(const i of["#include <beginnormal_vertex>","#include <begin_vertex>"])w(r.vertexShader,i);r.vertexShader=fe+r.vertexShader.replace("#include <beginnormal_vertex>",ue).replace("#include <begin_vertex>",he);const l=r.fragmentShader;for(const i of["#include <color_fragment>","#include <roughnessmap_fragment>","#include <metalnessmap_fragment>","#include <emissivemap_fragment>","#include <lights_physical_fragment>","#include <aomap_fragment>"])w(l,i);let s=ge+l.replace("#include <color_fragment>",`#include <color_fragment>
`+me).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = carRough;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = carMetal;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += carEmit;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat *= carCoat;
        #endif
        material.specularColor *= carSpec;
        material.specularF90 *= carSpec;`).replace("#include <aomap_fragment>",pe);if(e==="glass"){const i="vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;";w(s,i),w(s,"#include <opaque_fragment>"),s=s.replace(i,`
        float carFresnel = pow(1.0 - saturate(dot(normal, geometryViewDir)), 5.0);
        diffuseColor.a = mix(carAlpha, 1.0, carFresnel * 0.85);
        vec3 outgoingLight = totalDiffuse * diffuseColor.a + totalSpecular + totalEmissiveRadiance;`)}r.fragmentShader=s},t.customProgramCacheKey=()=>`bta-vehicle-${e}-v2`}function Pe(t){const e=new Q({color:16777215,roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.035});return e.name=`Vehicle ${t}`,e.side=ee,t==="glass"&&(e.forceSinglePass=!0,e.transparent=!0,e.depthWrite=!1,e.blending=te,e.blendSrc=P,e.blendDst=N,e.blendSrcAlpha=P,e.blendDstAlpha=N),be(e,t),ae(re(e,t==="glass"?14:9))}export{U as B,m as L,g as S,xe as a,we as b,Pe as c,_e as d,H as e,Ce as i,M as k,De as l,Re as m,Me as p,Oe as s,Le as w};
