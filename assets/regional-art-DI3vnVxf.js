const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./roadDecals-DBEHDfA_.js","./world-map-ckbULxEt.js","./three-CID3jG7c.js"])))=>i.map(i=>d[i]);
import{S as An,V as it,M as rt,P as Gn,a as Us,b as N,C as q,c as at,d as Rt,B as Os,e as Ba,f as on,g as Gs,h as ce,W as $s,H as Vs,U as Tn,F as Gt,i as Fa,j as nn,k as He,l as Pt,D as $t,R as js,L as Vt,m as qs,n as an,o as sn,p as ie,q as Hs,r as Xs,s as ge,t as Ke,A as Zs,u as En,v as De,w as Ln,x as Na,y as Ua,z as Pe,E as ee,O as So,I as rn,G as Oa,J as lt,K as Ks,N as Ga,Q as Ht,T as xe,X as $n,Y as Dn,Z as Vn,_ as jn,$ as Ys,a0 as Js,a1 as Eo,a2 as $a,a3 as Qs,a4 as ei,a5 as ti,a6 as oi,a7 as qn,a8 as ni,a9 as Mt,aa as co,ab as ai,ac as si,ad as ii,ae as ri,af as li,ag as ci}from"./three-CID3jG7c.js";import{r as Va,n as di,e as hi,t as fi,a as It,b as mi,c as ui}from"./world-map-ckbULxEt.js";const pi="modulepreload",gi=function(t,e){return new URL(t,e).href},Hn={},vi=function(e,o,n){let a=Promise.resolve();if(o&&o.length>0){let d=function(h){return Promise.all(h.map(c=>Promise.resolve(c).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const i=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");a=d(o.map(h=>{if(h=gi(h,n),h in Hn)return;Hn[h]=!0;const c=h.endsWith(".css"),f=c?'[rel="stylesheet"]':"";if(n)for(let u=i.length-1;u>=0;u--){const g=i[u];if(g.href===h&&(!c||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const m=document.createElement("link");if(m.rel=c?"stylesheet":pi,c||(m.as="script"),m.crossOrigin="",m.href=h,l&&m.setAttribute("nonce",l),document.head.appendChild(m),c)return new Promise((u,g)=>{m.addEventListener("load",u),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return a.then(i=>{for(const r of i||[])r.status==="rejected"&&s(r.reason);return e().catch(s)})},oe=(t,e,o)=>Math.max(e,Math.min(o,t)),Lo=(t,e)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),ac=1/60,Xn={performance:{shadows:0,resolution:.7,distance:180},balanced:{shadows:1,resolution:1,distance:265},cinematic:{shadows:1,resolution:1,distance:385}},xi={low:"Low",medium:"Medium",high:"High",ultra:"Ultra"},Zn={performance:"low",balanced:"high",cinematic:"ultra"},bi={low:{quality:"performance",shadows:0,resolution:.7,distance:180},medium:{quality:"balanced",shadows:0,resolution:.8,distance:250},high:{quality:"balanced",shadows:1,resolution:1,distance:265},ultra:{quality:"cinematic",shadows:1,resolution:1,distance:385}},ja={low:{resolution:.4,distance:180},medium:{resolution:.4,distance:180},high:{resolution:.55,distance:180},ultra:{resolution:.7,distance:180}},qa="bta6ix.graphics-preset";function Kn(t){return typeof t=="string"&&Object.hasOwn(xi,t)}function wi(t,e){const o=bi[t];return e?{...o,...ja[t],shadows:0}:{...o}}function sc(t){try{globalThis.localStorage.setItem(qa,t)}catch{}}function yi(){try{return globalThis.localStorage.getItem(qa)}catch{return null}}function Mi(t,e){const o=globalThis.navigator?.deviceMemory,n=t.getParameter(t.MAX_TEXTURE_SIZE),a=/\bintel(?:\(r\))?\s+(?:gma\b|hd graphics\s+[2-5]\d{3}\b)|\bmali-[4-7]\d{2}\b|\badreno(?:\s*\(tm\))?\s*[2-4]\d{2}\b/i.test(e),s=typeof o=="number"&&o>0&&o<=4,i=typeof n=="number"&&n>0&&n<4096;return s||i||a?"medium":"high"}function ic(t){const e=t.getExtension("WEBGL_debug_renderer_info"),o=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)),n=/swiftshader|llvmpipe|softpipe|software|swrast|\bwarp\b|microsoft basic render|mesa offscreen/i.test(o),a=new URLSearchParams(window.location.search).get("quality");if(a&&Object.hasOwn(Zn,a)){const l=a,d={quality:l,...Xn[l],...n?ja.low:{},shadows:n?0:Xn[l].shadows};return{adapter:o,software:n,preset:Zn[l],legacyQuery:!0,profile:d,...d}}const s=yi(),i=Kn(a)?a:Kn(s)?s:n?"low":Mi(t,o),r=wi(i,n);return{adapter:o,software:n,preset:i,legacyQuery:!1,profile:r,...r}}class rc{constructor(e,o){this.minimum=e,this.maximum=o}minimum;maximum;seconds=0;frames=0;quickWindows=0;reset(e){return this.seconds=0,this.frames=0,this.quickWindows=0,Math.max(this.minimum,Math.min(this.maximum,e))}update(e,o){if(e<=0||(this.seconds+=e,this.frames++,this.seconds<.6||this.frames<4))return o;const n=this.seconds/this.frames;this.seconds=0,this.frames=0,this.quickWindows=n<.0175?this.quickWindows+1:0;const a=n>.021;if(!a&&this.quickWindows<4)return o;this.quickWindows=0;const s=a?n>.035?-.1:-.05:.05,i=Math.round((o+s)*100)/100;return Math.max(this.minimum,Math.min(this.maximum,i))}}const ki=Object.freeze({cardTrees:0,cardRange:0,impostorRange:0,standTrees:0,lightPoles:0,lightPools:0,headlightSpills:0,places:0,placesAtlas:0,parkedCars:0,parkedRange:0,riders:0,crowd:0,roadDecalRange:0,ambience:!1}),Do={medium:Object.freeze({cardTrees:24,cardRange:60,impostorRange:250,standTrees:600,lightPoles:24,lightPools:12,headlightSpills:0,places:1,placesAtlas:1024,parkedCars:6,parkedRange:60,riders:3,crowd:7,roadDecalRange:45,ambience:!0}),high:Object.freeze({cardTrees:90,cardRange:110,impostorRange:265,standTrees:1500,lightPoles:48,lightPools:24,headlightSpills:4,places:2,placesAtlas:2048,parkedCars:12,parkedRange:90,riders:6,crowd:10,roadDecalRange:90,ambience:!0}),ultra:Object.freeze({cardTrees:160,cardRange:150,impostorRange:385,standTrees:2500,lightPoles:80,lightPools:40,headlightSpills:8,places:3,placesAtlas:2048,parkedCars:20,parkedRange:120,riders:9,crowd:14,roadDecalRange:120,ambience:!0})},zi=Object.freeze({tier:0,characters:Object.freeze({slots:0,lod0:0,lod0Range:0,lod1Range:0,bones:0,fullRateRange:0,ragdolls:0,castShadows:!1}),vehicles:Object.freeze({lod0:0,lod0Range:0,lod1:0,lod1Range:0,castShadows:!1}),probe:Object.freeze({size:0,facesPerFrame:0,far:0}),water:0,impactParticles:0,ambientOcclusion:!1,downloadBytes:0,world:ki}),Si={medium:Object.freeze({tier:1,characters:Object.freeze({slots:6,lod0:0,lod0Range:0,lod1Range:20,bones:23,fullRateRange:0,ragdolls:1,castShadows:!1}),vehicles:Object.freeze({lod0:0,lod0Range:0,lod1:8,lod1Range:45,castShadows:!1}),probe:Object.freeze({size:0,facesPerFrame:0,far:0}),water:1,impactParticles:48,ambientOcclusion:!1,downloadBytes:13e5,world:Do.medium}),high:Object.freeze({tier:2,characters:Object.freeze({slots:12,lod0:3,lod0Range:9,lod1Range:32,bones:23,fullRateRange:10,ragdolls:2,castShadows:!1}),vehicles:Object.freeze({lod0:3,lod0Range:18,lod1:14,lod1Range:70,castShadows:!1}),probe:Object.freeze({size:96,facesPerFrame:.5,far:90}),water:2,impactParticles:48,ambientOcclusion:!1,downloadBytes:45e5,world:Do.high}),ultra:Object.freeze({tier:3,characters:Object.freeze({slots:18,lod0:5,lod0Range:12,lod1Range:45,bones:23,fullRateRange:16,ragdolls:3,castShadows:!0}),vehicles:Object.freeze({lod0:5,lod0Range:26,lod1:20,lod1Range:92,castShadows:!0}),probe:Object.freeze({size:128,facesPerFrame:1,far:140}),water:3,impactParticles:48,ambientOcclusion:!0,downloadBytes:45e5,world:Do.ultra})};function Ri(t,e,o){return e||o||t==="low"?zi:Si[t]}const Ha=.22,Xa=An.envmap_physical_pars_fragment,Pi="vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {",Yn="#ifdef USE_ANISOTROPY",vt=Xa.replace("return PI * envMapColor.rgb * envMapIntensity;","return PI * envMapColor.rgb * envMapIntensity * SKY_DIFFUSE;").replace("return envMapColor.rgb * envMapIntensity;","return envMapColor.rgb * envMapIntensity * SKY_REFLECT;").replace(Pi,"vec3 skyIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {").replace(Yn,`#include <local_probe_radiance>
	`+Yn);if(vt===Xa||!vt.includes("SKY_DIFFUSE")||!vt.includes("SKY_REFLECT")||!vt.includes("skyIBLRadiance")||!vt.includes("<local_probe_radiance>"))throw new Error("three IBL chunk changed");const Ci=`
#if defined( LOCAL_PROBE ) && defined( ENVMAP_TYPE_CUBE_UV )
uniform samplerCube localProbeMap;
uniform vec4 localProbeCenter;
uniform vec4 localProbeBox;
uniform float localProbeScale;
#ifndef LOCAL_PROBE_GAIN
#define LOCAL_PROBE_GAIN ( envMapIntensity * localProbeScale )
#endif
vec3 localProbeLookup( const in vec3 world, const in vec3 dir ) {
  // Box projection: follow the reflected ray to the walls of a street-sized
  // box around the capture point, then look up the cube toward that point.
  vec3 lo = localProbeCenter.xyz - vec3( localProbeBox.x, localProbeBox.y, localProbeBox.x );
  vec3 hi = localProbeCenter.xyz + vec3( localProbeBox.x, localProbeBox.z, localProbeBox.x );
  vec3 d = dir + vec3( equal( dir, vec3( 0.0 ) ) ) * 1e-4;
  vec3 exits = max( ( hi - world ) / d, ( lo - world ) / d );
  float t = min( min( exits.x, exits.y ), exits.z );
  vec2 offset = abs( world.xz - localProbeCenter.xz ) / max( localProbeBox.x, 1.0 );
  float parallax = ( 1.0 - smoothstep( .72, .98, max( offset.x, offset.y ) ) ) * step( 0.0, t );
  vec3 hit = world + d * max( t, 0.0 ) - localProbeCenter.xyz;
  return parallax > 0.0 ? normalize( mix( dir, normalize( hit + d * 1e-3 ), parallax ) ) : dir;
}
#ifdef LOCAL_PROBE_SURFACE
float localProbePuddle() {
  float up = smoothstep( .9, .97, normalize( vRmNormal ).y );
  if ( up <= 0.0 || rmWet <= .04 ) return 0.0;
  vec2 p = vRmWorld.xz;
  float field = sin( p.x * .31 + sin( p.y * .19 ) * 1.9 ) * sin( p.y * .37 - sin( p.x * .17 ) * 1.4 )
    + .55 * sin( p.x * 1.13 + p.y * .71 ) * sin( p.y * .97 - p.x * .59 )
    + .25 * sin( p.x * 3.7 - p.y * 2.3 ) * sin( p.y * 3.1 + p.x * 1.9 );
  float level = 1.0 - .52 * smoothstep( .04, 1.0, rmWet );
  return up * smoothstep( level, level + .16, field * .28 + .5 );
}
#endif
#endif
vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
  #if defined( LOCAL_PROBE ) && defined( ENVMAP_TYPE_CUBE_UV )
    vec3 probeNormal = normal;
    float probeRoughness = roughness;
    #ifdef LOCAL_PROBE_SURFACE
      float puddle = localProbePuddle();
      probeNormal = normalize( mix( normal, ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz, puddle ) );
      probeRoughness = mix( roughness, .03, puddle );
    #endif
    vec3 sky = skyIBLRadiance( viewDir, probeNormal, probeRoughness );
    float weight = localProbeCenter.w * ( 1.0 - smoothstep( .3, .74, probeRoughness ) );
    if ( weight <= 0.0 ) return sky;
    vec3 reflectVec = reflect( - viewDir, probeNormal );
    reflectVec = normalize( mix( reflectVec, probeNormal, probeRoughness * probeRoughness ) );
    reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
    vec3 world = cameraPosition + ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz;
    vec3 lookup = localProbeLookup( world, reflectVec );
    float lod = localProbeBox.w * min( 1.0, probeRoughness * 1.3 );
    vec3 local = textureLod( localProbeMap, lookup, lod ).rgb * LOCAL_PROBE_GAIN;
    #ifdef LOCAL_PROBE_SURFACE
      local *= 1.0 + .5 * puddle;
    #endif
    #ifdef LOCAL_PROBE_SHARP
      // Clear coats and glass: lift the mirror-sharp lobe where Fresnel keeps it
      // faint (faces turned toward the viewer), so the street reads in paint and
      // panes beside their diffuse colour; grazing faces are bright enough already.
      float facing = clamp( dot( probeNormal, viewDir ), 0.0, 1.0 );
      local *= 1.0 + LOCAL_PROBE_SHARP * facing * ( 1.0 - smoothstep( .08, .3, probeRoughness ) );
    #endif
    #ifdef LOCAL_PROBE_UNDER
      // Vehicle panels: the cube is drawn with the cars hidden, so it holds sunlit
      // road where a real car sees its own shadow and underbody. Darken downward lookups.
      local *= mix( 1.0, .3, 1.0 - smoothstep( -.55, -.05, reflectVec.y ) );
    #endif
    return mix( sky, local, weight );
  #else
    return skyIBLRadiance( viewDir, normal, roughness );
  #endif
}
`;An.local_probe_radiance=Ci;An.envmap_physical_pars_fragment=`#ifndef SKY_DIFFUSE
#define SKY_DIFFUSE 1.0
#endif
#ifndef SKY_REFLECT
#define SKY_REFLECT 1.0
#endif
`+vt;const _i=/^(Vehicle |Sculpted vehicle)/,Ai=.7,ho={localProbeMap:{value:null},localProbeCenter:{value:new it(0,0,0,0)},localProbeBox:{value:new it(20,1.5,40,6)},localProbeScale:{value:1/Ha}};function Ti(t,e){const o=t;o.defines={...o.defines,...e}}const Bt=new Map,Jn=new WeakSet;let ln=!1;function Za(t,e,o){const n=t,a=n.defines??={},s="LOCAL_PROBE"in a;o?(a.LOCAL_PROBE="",e.gain&&(a.LOCAL_PROBE_GAIN=e.gain),e.surface&&(a.LOCAL_PROBE_SURFACE=""),e.sharp&&(a.LOCAL_PROBE_SHARP=e.sharp.toFixed(2)),_i.test(t.name)&&(a.LOCAL_PROBE_UNDER="")):(delete a.LOCAL_PROBE,delete a.LOCAL_PROBE_GAIN,delete a.LOCAL_PROBE_SURFACE,delete a.LOCAL_PROBE_SHARP,delete a.LOCAL_PROBE_UNDER),s!==o&&(t.needsUpdate=!0)}function Ka(t,e,o,n=0){const a={gain:e,surface:o,sharp:n};Bt.set(t,a),t.addEventListener("dispose",()=>Bt.delete(t)),ln&&Za(t,a,!0)}function Ei(t){const e=t.onBeforeCompile,o=t.customProgramCacheKey===Ba.prototype.customProgramCacheKey?()=>e.toString():t.customProgramCacheKey.bind(t);t.onBeforeCompile=function(n,a){e.call(this,n,a),Object.assign(n.uniforms,ho)},t.customProgramCacheKey=()=>o()+"|local-probe"}const Li=/^remaster:[a-z]+:pbr$/;function lc(t){t.traverse(e=>{const o=e.material;if(!(!e.isMesh||!o))for(const n of Array.isArray(o)?o:[o]){if(Jn.has(n)||Bt.has(n))continue;const a=n,s=n.defines;if(!a.isMeshStandardMaterial||a.envMap||s?.SKY_REFLECT==="0.0"){Jn.add(n);continue}Ei(a),Ka(a,"",Li.test(a.name))}})}let fo=!1,Ya=null;function Ja(){const t=fo||!!Ya;if(t!==ln){ln=t;for(const[e,o]of Bt)Za(e,o,t)}}function cc(t){t!==fo&&(fo=t,Ja())}function dc(){return fo}function hc(t){ho.localProbeMap.value=t,Ya=t,t||(ho.localProbeCenter.value.w=0),Ja()}function fc(){return Bt.size}function Di(t,e=0){Ti(t,{SKY_REFLECT:"skyReflect",SKY_DIFFUSE:e.toFixed(2)});const o=t.onBeforeCompile,n=t.customProgramCacheKey.bind(t);return t.onBeforeCompile=(a,s)=>{o.call(t,a,s),a.uniforms.skyReflect={get value(){return t.envMapIntensity/Ha}},Object.assign(a.uniforms,ho),a.fragmentShader=`uniform float skyReflect;
`+a.fragmentShader},t.customProgramCacheKey=()=>n()+"|sky-reflect",Ka(t,"( envMapIntensity * SKY_REFLECT )",!1,Ai),t}const Wo={low:{size:64,interval:12,city:!1},medium:{size:128,interval:8,city:!0},high:{size:128,interval:3,city:!0},ultra:{size:128,interval:3,city:!0}},Wi=.9995,Ii=.012,cn=1.45,Et=30,Qn=`
varying vec3 vWorld;
void main() {
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Bi=`
uniform vec3 daylight, sunDir, windowGlow;
uniform float night;
varying vec3 vWorld;
float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
void main() {
  float azimuth = atan(vWorld.z, vWorld.x) / 6.2831853 + .5;
  float block = floor(azimuth * 46.0);
  float local = fract(azimuth * 46.0);
  float height = mix(2.2, 9.5, pow(hash(block), 1.6));
  float y = vWorld.y + ${cn.toFixed(2)};
  float cornice = step(height - .35, y);
  if (y > height || local < .015 || local > .985 && y > height - 1.4) discard;
  vec3 facade = mix(vec3(.30, .16, .12), vec3(.42, .40, .36), hash(block + 7.1));
  facade = mix(facade, facade * 1.25, cornice);
  vec3 inward = -normalize(vec3(vWorld.x, 0.0, vWorld.z));
  float facing = max(dot(inward, sunDir), 0.0) * smoothstep(-.02, .2, sunDir.y);
  vec3 color = facade * daylight * (.55 + 1.1 * facing) * (.75 + .25 * smoothstep(0.0, 6.0, y));
  // Window grid with a few panes lit at night; shopfronts glow along the street.
  vec2 cell = vec2(local * 7.0, y / 2.6);
  vec2 pane = fract(cell);
  float window = step(.22, pane.x) * step(pane.x, .78) * step(.3, pane.y) * step(pane.y, .82) * step(3.2, y);
  float lit = step(.58, hash(block * 13.0 + floor(cell.x) * 3.1 + floor(cell.y) * 7.7));
  color = mix(color, daylight * vec3(.10, .12, .14), window * .65);
  color += windowGlow * night * (window * lit + .5 * (1.0 - smoothstep(.4, 3.0, y)));
  gl_FragColor = vec4(color, 1.0);
}`,Fi=`
uniform vec3 daylight, windowGlow;
uniform float night;
varying vec3 vWorld;
void main() {
  float r = length(vWorld.xz);
  vec3 color = daylight * mix(vec3(.085, .086, .088), vec3(.07, .085, .06), smoothstep(14.0, 26.0, r));
  color += windowGlow * night * .05 * smoothstep(10.0, ${Et}.0, r);
  gl_FragColor = vec4(color, 1.0);
}`;function Ni(){const t={daylight:{value:new q},sunDir:{value:new N(0,1,0)},windowGlow:{value:new q(1,.66,.36)},night:{value:0}},e=new rt(new at(Et,Et,12,64,1,!0).translate(0,6-cn,0),new Rt({uniforms:t,vertexShader:Qn,fragmentShader:Bi,side:Os,toneMapped:!1,fog:!1})),o=new rt(new at(Et,Et,.01,48,1,!1).translate(0,-cn,0),new Rt({uniforms:t,vertexShader:Qn,fragmentShader:Fi,toneMapped:!1,fog:!1}));return e.frustumCulled=o.frustumCulled=!1,e.name="sky probe skyline",o.name="sky probe ground",{meshes:[e,o],uniforms:t}}class mc{constructor(e,o,n){this.renderer=e,this.world=o;const a=new rt(n.geometry,n.material);a.renderOrder=n.renderOrder,a.frustumCulled=!1,this.source.add(a),this.pmrem=new Gn(e)}renderer;world;source=new Us;sunDirection=new N(0,1,0);horizon=new q;pmrem;size=Wo.medium.size;interval=Wo.medium.interval;target=null;builtAt=-1/0;city=null;cityShown=!1;configure(e,o=!0){const n=Wo[e];this.interval=n.interval;const a=n.city&&o;if(a!==this.cityShown){this.cityShown=a;const s=this.city??=Ni();for(const i of s.meshes)a?this.source.add(i):this.source.remove(i);this.builtAt=-1/0,this.sunDirection.set(0,0,0)}n.size!==this.size&&(this.size=n.size,this.pmrem.dispose(),this.pmrem=new Gn(this.renderer),this.builtAt=-1/0,this.sunDirection.set(0,0,0))}stale(e,o,n){return this.target?n-this.builtAt<this.interval?!1:this.sunDirection.dot(e)<Wi?!0:Math.abs(this.horizon.r-o.r)+Math.abs(this.horizon.g-o.g)+Math.abs(this.horizon.b-o.b)>Ii:!0}update(e,o,n,a){if(this.stale(e,o,a)){if(this.cityShown&&this.city){const r=this.city.uniforms,l=Math.max(0,Math.min(1,(e.y+.08)/.5));r.daylight.value.copy(o).multiplyScalar(.9+.9*l),r.sunDir.value.copy(e),r.night.value=Math.max(0,Math.min(1,(.06-e.y)/.16))}const s=this.renderer.getRenderTarget(),i=this.pmrem.fromScene(this.source,0,.05,40,{size:this.size});this.renderer.setRenderTarget(s),this.target?.dispose(),this.target=i,this.world.environment=i.texture,this.sunDirection.copy(e),this.horizon.copy(o),this.builtAt=a}this.world.environmentIntensity=n}dispose(){this.target?.dispose(),this.target=null,this.world.environment=null,this.pmrem.dispose();for(const e of this.city?.meshes??[])e.geometry.dispose(),e.material.dispose()}get ready(){return!!this.target}}const Ui=globalThis.__btaLookControls??={ao:{value:0},reflections:{value:0},lock:{ao:null,reflections:null}},pe=globalThis.__btaSunState??={direction:{value:new N(0,1,0)},color:{value:new q(1,1,1)}};function uc(t,e){pe.direction.value.copy(t),pe.color.value.copy(e)}class Ro extends rt{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new on;const n=this,a=o.color!==void 0?new q(o.color):new q(8355711),s=o.textureWidth||512,i=o.textureHeight||512,r=o.clipBias||0,l=o.shader||Ro.ReflectorShader,d=o.multisample!==void 0?o.multisample:4,h=new Gs,c=new N,f=new N,m=new N,u=new ce,g=new N(0,0,-1),p=new it,v=new N,x=new N,b=new it,w=new ce,M=this.camera,z=new $s(s,i,{samples:d,type:Vs}),y=new Rt({name:l.name!==void 0?l.name:"unspecified",uniforms:Tn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=z.texture,y.uniforms.color.value=a,y.uniforms.textureMatrix.value=w,this.material=y,this.onBeforeRender=function(k,S,R){if(f.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(R.matrixWorld),u.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(u),v.subVectors(f,m),v.dot(c)>0===!0&&this.forceUpdate===!1)return;v.reflect(c).negate(),v.add(f),u.extractRotation(R.matrixWorld),g.set(0,0,-1),g.applyMatrix4(u),g.add(m),x.subVectors(f,g),x.reflect(c).negate(),x.add(f),M.position.copy(v),M.up.set(0,1,0),M.up.applyMatrix4(u),M.up.reflect(c),M.lookAt(x),M.far=R.far,M.updateMatrixWorld(),M.projectionMatrix.copy(R.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(M.projectionMatrix),w.multiply(M.matrixWorldInverse),w.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(c,f),h.applyMatrix4(M.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const P=M.projectionMatrix;b.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],b.z=-1,b.w=(1+P.elements[10])/P.elements[14],p.multiplyScalar(2/p.dot(b)),P.elements[2]=p.x,P.elements[6]=p.y,P.elements[10]=p.z+1-r,P.elements[14]=p.w,n.visible=!1;const A=k.getRenderTarget(),E=k.xr.enabled,B=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(z),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(S,M),k.xr.enabled=E,k.shadowMap.autoUpdate=B,k.setRenderTarget(A);const C=R.viewport;C!==void 0&&k.state.viewport(C),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return z},this.dispose=function(){z.dispose(),n.material.dispose()}}}Ro.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Oi(t,e){if(e<1||(e&e-1)!==0||e*e!==t.length)throw new RangeError("BC1 surface maps require a square power-of-two pixel grid");const o=[];let n=t,a=e;for(;;){const s=Math.ceil(a/4),i=new Uint8Array(s*s*8),r=new DataView(i.buffer),l=new Uint8Array(16);for(let c=0;c<s;c++)for(let f=0;f<s;f++){let m=255,u=0;for(let b=0;b<4;b++)for(let w=0;w<4;w++){const M=Math.min(a-1,c*4+b),z=Math.min(a-1,f*4+w),y=n[M*a+z];l[b*4+w]=y,m=Math.min(m,y),u=Math.max(u,y)}const g=Math.floor(m*63/255),p=Math.ceil(u*63/255),v=(c*s+f)*8;r.setUint16(v,ea(p),!0),r.setUint16(v+2,ea(g),!0);let x=0;if(p!==g)for(let b=0;b<16;b++){const w=Math.round(3*(l[b]*63/255-g)/(p-g));x|=Gi[w]<<b*2}r.setUint32(v+4,x,!0)}if(o.push({data:i,width:a,height:a}),a===1)return o;const d=a/2,h=new Uint8Array(d*d);for(let c=0;c<d;c++)for(let f=0;f<d;f++){const m=(c*a+f)*2;h[c*d+f]=Math.round((n[m]+n[m+1]+n[m+a]+n[m+a+1])*.25)}n=h,a=d}}const Gi=[1,3,2,0];function ea(t){const e=Math.round(t*31/63);return e<<11|t<<5|e}const Wn={asphalt:{size:[2.5,2.5],mottle:.065,aggregate:.085,grain:.0018,roughness:.86,roughnessShift:.14,normalStrength:.8,aoStrength:.35,wetDarken:.46},brick:{size:[1.25,1.25],mottle:.075,aggregate:.05,grain:.0011,roughness:.84,roughnessShift:.09,normalStrength:.7,aoStrength:.55,wetDarken:.3,joints:{columns:8,rows:12,stagger:!0,gap:.009,bevel:.011,depth:.006,tone:1.16}},stone:{size:[2.4,2.4],mottle:.06,aggregate:.045,grain:.0016,roughness:.8,roughnessShift:.08,normalStrength:.62,aoStrength:.5,wetDarken:.26,joints:{columns:4,rows:5,stagger:!0,gap:.011,bevel:.016,depth:.005,tone:.8}},paving:{size:[1.15,1.15],mottle:.04,aggregate:.05,grain:9e-4,roughness:.78,roughnessShift:.1,normalStrength:.5,aoStrength:.45,wetDarken:.34,joints:{columns:3,rows:3,gap:.008,bevel:.013,depth:.004,tone:.84}},concrete:{size:[3.2,3.2],mottle:.07,aggregate:.06,grain:.0015,roughness:.87,roughnessShift:.12,normalStrength:.65,aoStrength:.36,wetDarken:.31,joints:{columns:3,rows:3,gap:.008,bevel:.014,depth:.003,tone:.77}},plaster:{size:[2.4,2.4],mottle:.07,aggregate:.055,grain:.0025,roughness:.89,roughnessShift:.1,normalStrength:.95,aoStrength:.32,wetDarken:.22},paint:{size:[2.3,2.3],mottle:.045,aggregate:.045,grain:.0011,roughness:.61,roughnessShift:.18,normalStrength:.6,aoStrength:.2,wetDarken:.22},metal:{size:[1.2,1.2],mottle:.1,aggregate:.08,grain:.0012,roughness:.56,metalness:.56,roughnessShift:.22,normalStrength:.58,aoStrength:.45,wetDarken:.19},marking:{size:[3.7,3.7],mottle:.07,aggregate:.065,grain:.0016,roughness:.73,roughnessShift:.14,normalStrength:.62,aoStrength:.15,wetDarken:.23}},jt={asphalt:{albedo:512,detail:512,macro:.1},brick:{albedo:1024,detail:512,macro:.045},stone:{albedo:512,detail:512,macro:.06},paving:{albedo:512,detail:512,macro:.08},concrete:{albedo:512,detail:512,macro:.07},plaster:{albedo:512,detail:512,macro:.05},metal:{albedo:512,detail:512,macro:.05}},Io=new Map,mo=new Map;function Po(){return typeof document>"u"||typeof Image>"u"?null:"./textures/"}function Qa(t){const e=Io.get(t);if(e!==void 0)return e;const o=Po();if(!o||!jt[t])return null;Io.set(t,null);const n=`${o}${t}/`,a=c=>{const f=new Image;return f.decoding="async",f.src=`${n}${c}.webp`,f},s=a("albedo"),i=a("detail");let r=!1,l=0;const d=c=>{if(!r){r=!0,Io.set(t,c);for(const f of mo.get(t)??[])f(c);mo.delete(t)}},h=()=>{++l===2&&d({albedo:s,detail:i})};return s.onload=i.onload=h,s.onerror=i.onerror=()=>d(null),null}const Bo={canvas:null};function $i(t){Bo.canvas||(Bo.canvas=document.createElement("canvas"));const e=Bo.canvas;e.width!==t&&(e.width=e.height=t);const o=e.getContext("2d",{willReadFrequently:!0});if(!o)throw new Error("Remastered photo surfaces need a 2D canvas context");return o}function Vi(t,e,o,n){for(let a=0;a<n;a++){const s=(a*e/n|0)*e;for(let i=0;i<n;i++){const r=(s+(i*e/n|0))*4,l=(a*n+i)*4;o[l]=t[r],o[l+1]=t[r+1],o[l+2]=t[r+2],o[l+3]=t[r+3]}}}function ta(t,e,o){const a=t.albedo.image.getContext("2d"),s=t.detail.image.data,i=t.detail.image.width;if(a){if(o){a.imageSmoothingQuality="high",a.drawImage(o.albedo,0,0,t.resolution,t.resolution);const r=$i(i);r.drawImage(o.detail,0,0,i,i);const l=r.getImageData(0,0,i,i).data,d=i*4;for(let h=0;h<i;h++)s.set(l.subarray(h*d,(h+1)*d),(i-1-h)*d)}else{const r=ts(e,Math.max(t.resolution,i),t.anisotropy,e.charCodeAt(0)*7+t.resolution);a.drawImage(r.albedo.image,0,0,t.resolution,t.resolution),Vi(r.detail.image.data,r.detail.image.width,s,i),r.albedo.dispose(),r.detail.dispose()}t.albedo.needsUpdate=!0,t.detail.needsUpdate=!0}}function ji(t,e,o){const n=jt[t];if(!n||!Po()||e<256)return;const a=performance.now(),s=es(n.albedo,ge,o);s.context.fillStyle="#f4f4f4",s.context.fillRect(0,0,n.albedo,n.albedo);const i=new Uint8Array(n.detail*n.detail*4);for(let h=0;h<i.length;h+=4)i[h]=i[h+1]=127,i[h+2]=Math.round(Wn[t].roughness*255),i[h+3]=255;const r=new $t(i,n.detail,n.detail);r.wrapS=r.wrapT=Ke,r.magFilter=Vt,r.minFilter=En,r.generateMipmaps=!0,r.anisotropy=o,r.needsUpdate=!0;const l={albedo:s.texture,detail:r,resolution:n.albedo,anisotropy:o,photo:!0,bakeMs:performance.now()-a};l.albedo.name=`remaster:${t}:albedo`,l.detail.name=`remaster:${t}:detail`;const d=Qa(t);if(d)ta(l,t,d);else{let h=mo.get(t);h||mo.set(t,h=new Set),h.add(c=>ta(l,t,c))}return l}if(Po())for(const t of Object.keys(jt))Qa(t);const oa=new Map;function dn(t,e,o){let n=Math.imul(t^o,668265261)^Math.imul(e+o,374761393);return n=Math.imul(n^n>>>15,73244475),((n^n>>>16)>>>0)/4294967295*2-1}const Dt=(t,e,o)=>t+(e-t)*o,hn=t=>t*t*(3-2*t);function na(t,e,o){const n=Float32Array.from({length:e*e},(s,i)=>dn(i%e,i/e|0,o)),a=new Float32Array(t*t);for(let s=0,i=0;s<t;s++){const r=s*e/t,l=r|0,d=hn(r-l),h=l*e,c=(l+1)%e*e;for(let f=0;f<t;f++,i++){const m=f*e/t,u=m|0,g=hn(m-u),p=(u+1)%e;a[i]=Dt(Dt(n[h+u],n[h+p],g),Dt(n[c+u],n[c+p],g),d)}}return a}function es(t,e,o){const n=document.createElement("canvas");n.width=n.height=t;const a=n.getContext("2d");if(!a)throw new Error("Remastered surfaces need a 2D canvas context");const s=a.createImageData(t,t),i=new De(n);return i.wrapS=i.wrapT=Ke,i.colorSpace=e,i.anisotropy=o,o===1&&(i.minFilter=Ln),i.name=`remaster:${e}`,{context:a,image:s,texture:i}}function qi(t){const e=document.createElement("canvas");e.width=e.height=t;const o=e.getContext("2d",{willReadFrequently:!0});if(!o)throw new Error("Asphalt wear needs a 2D canvas context");o.fillStyle="#808080",o.fillRect(0,0,t,t),o.scale(t,t),o.lineJoin=o.lineCap="round";const n=s=>{o.beginPath(),s.forEach(([i,r],l)=>l?o.lineTo(i,r):o.moveTo(i,r))};n([[.55,.62],[.65,.6],[.76,.62],[.77,.67],[.81,.69],[.8,.78],[.78,.84],[.62,.87],[.59,.82],[.53,.79],[.54,.72]]),o.closePath(),o.fillStyle="#606060",o.fill(),o.lineWidth=.008,o.strokeStyle="#686868",o.stroke(),n([[.24,.28],[.31,.27],[.37,.31],[.36,.37],[.32,.39],[.23,.37],[.22,.34]]),o.closePath(),o.fillStyle="#909090",o.fill();const a=[[[.08,.67],[.15,.65],[.2,.67],[.24,.64],[.33,.66],[.38,.63],[.46,.63],[.5,.6]],[[.2,.67],[.23,.73],[.29,.74],[.31,.8],[.36,.83]],[[.38,.63],[.36,.59],[.39,.55],[.38,.51],[.43,.47]],[[.63,.16],[.69,.19],[.72,.25],[.77,.25],[.83,.3],[.85,.35],[.92,.37]],[[.77,.25],[.8,.22],[.83,.23],[.88,.2]]];for(const s of a)n(s),o.lineWidth=.0035,o.strokeStyle="#575757",o.stroke();for(const s of[0,.095]){const i=o.createLinearGradient(.39+s,.11,.44+s,.52);i.addColorStop(0,"rgba(51,51,51,0)"),i.addColorStop(.44,"rgba(51,51,51,.31)"),i.addColorStop(1,"rgba(51,51,51,0)"),n([[.39+s,.11],[.42+s,.21],[.43+s,.31],[.435+s,.43],[.44+s,.52]]),o.lineWidth=.015,o.strokeStyle=i,o.stroke()}return o.resetTransform(),o.getImageData(0,0,t,t).data}function ts(t,e,o,n){const a=performance.now(),s=Wn[t],i=e-1,r=es(e,ge,o),l=r.image.data,d=new Uint8Array(e*e*4),h=new Float32Array(e*e),c=na(e,8,113+n),f=na(e,96,57+n),m=t==="asphalt"?qi(e):void 0,u=s.joints,[g,p]=s.size;for(let M=0,z=0;M<e;M++){const y=(M+.5)/e*(u?.rows??1),k=y|0,S=y-k,R=u?.stagger&&k%2?.5:0,T=Math.min(S,1-S)*p/(u?.rows??1);for(let P=0;P<e;P++,z++){const A=dn(P&i,M,79+n),E=f[z],B=c[z],C=.72*E+.28*A;let _=1,D=0,L=1,O=0;if(u){const Y=(P+.5)/e*u.columns+R,ae=Y|0,be=Y-ae,J=Math.min(be,1-be)*g/u.columns,X=Math.min(T,J);_=hn(Math.max(0,Math.min(1,(X-u.gap*.5+E*.0018)/u.bevel))),D=u.depth*_,L=u.tone,O=dn(ae%u.columns,k,n)*s.mottle*.9}const W=z*4,U=m?(m[W]-128)/128:0,I=t==="marking"&&A+E>1.1?.19:0,F=1+s.mottle*B+s.aggregate*C+O+U*.42-I,G=Dt(L,F,_);l[W]=G*255,l[W+1]=G*255,l[W+2]=G*255,l[W+3]=255;const V=((i-M)*e+P)*4;d[V+2]=Math.round(255*Math.min(1,s.roughness+s.roughnessShift*(.4*B+.6*(1-_)-.35*C)+U*.09)),d[V+3]=Math.round(255*(1-s.aoStrength*((1-_)*.8+(1-B)*.2))),h[z]=D+s.grain*C*Dt(.45,1,_)+U*.007-I*.001}}const v=e/(2*g),x=e/(2*p);for(let M=0;M<e;M++){const z=M*e,y=(M-1&i)*e,k=(M+1&i)*e,S=(i-M)*e;for(let R=0;R<e;R++){const T=(h[z+(R-1&i)]-h[z+(R+1&i)])*v,P=(h[k+R]-h[y+R])*x,A=127.5/Math.sqrt(1+T*T+P*P),E=(S+R)*4;d[E]=Math.round(127.5+T*A),d[E+1]=Math.round(127.5+P*A)}}r.context.putImageData(r.image,0,0);const b=new $t(d,e,e);b.wrapS=b.wrapT=Ke,b.magFilter=Vt,b.minFilter=En,b.generateMipmaps=!0,b.anisotropy=o,b.needsUpdate=!0;const w={albedo:r.texture,detail:b,resolution:e,anisotropy:o,photo:!1,bakeMs:performance.now()-a};return w.albedo.name=`remaster:${t}:albedo`,w.detail.name=`remaster:${t}:detail`,w}function Hi(t){if(t.compressedAlbedo)return t.compressedAlbedo;const e=t.resolution,n=t.albedo.image.getContext("2d").getImageData(0,0,e,e).data,a=new Uint8Array(e*e);for(let i=0;i<e;i++)for(let r=0;r<e;r++)a[(e-1-i)*e+r]=n[(i*e+r)*4+1];const s=new Hs(Oi(a,e),e,e,Xs);return s.name=`${t.albedo.name}:bc1`,s.colorSpace=ge,s.wrapS=s.wrapT=Ke,s.anisotropy=t.albedo.anisotropy,s.needsUpdate=!0,t.compressedAlbedo=s,s}function Xi(t,e={}){const o=e.resolution??512,n=e.anisotropy??4,a=o>=256&&!!jt[t]&&!!Po(),s=`${t}:${a?"photo":o}:${n}`;let i=oa.get(s);return i||(i=a&&ji(t,o,n)||ts(t,o,n,t.charCodeAt(0)*7+o),oa.set(s,i)),i}const Ft={wet:{value:0},sky:{value:new q(.35,.37,.38)}},Se=7,Ue=40,so={value:new Pt},io={value:null},os={value:0},fn=new Set;let Ct=!1,ro=-1/0;function ns(t){if(t!==Ct){Ct=t;for(const e of fn)e.needsUpdate=!0}}function pc(t,e,o,n,a){os.value=n;const s=(Se-1)*Ue/2,i=Math.floor(t/Ue)*Ue-s,r=Math.floor(e/Ue)*Ue-s;if(i===so.value.x&&r===so.value.y&&o>=ro&&o-ro<.5)return;if(so.value.set(i,r),ro=o,!io.value){const c=new $t(new Uint8Array(Se**2),Se,Se,js);c.name="Regional pavement moisture",c.magFilter=c.minFilter=Vt,io.value=c}const l=io.value,d=l.image.data;let h=0;for(let c=0;c<Se;c++)for(let f=0;f<Se;f++){const m=a(i+f*Ue,r+c*Ue),u=Math.round(255*Math.max(0,Math.min(1,m)));d[c*Se+f]=u,h=Math.max(h,u)}ns(h>=(Ct?2:5)),Ct&&(l.needsUpdate=!0)}function gc(){ns(!1),ro=-1/0}const Fo=`
uniform sampler2D rmMoisture;
uniform vec2 rmMoistureOrigin;
uniform float rmMoistureBlend;
float localRoadMoisture( vec2 position ) {
  vec2 area = ( position - rmMoistureOrigin ) / ${(Se-1)*Ue}.0;
  vec2 distanceToEdge = min( area, 1.0 - area );
  float interior = smoothstep( 0.0, 0.2, min( distanceToEdge.x, distanceToEdge.y ) );
  if ( interior <= 0.0 ) return rmWet;
  vec2 uv = ( area * ${Se-1}.0 + 0.5 ) / ${Se}.0;
  return mix( rmWet, texture2D( rmMoisture, uv ).r, interior * rmMoistureBlend );
}
`,Le=4,Ge={sites:{value:Array.from({length:Le},()=>new it)},colors:{value:Array.from({length:Le},()=>new q(0,0,0))},strength:{value:0}};function vc(t,e){Ge.strength.value=t.length?Math.max(0,Math.min(1,e)):0;for(let o=0;o<Le;o++){const n=t[o];n?(Ge.sites.value[o].set(n.x,n.z,n.width,1),Ge.colors.value[o].copy(n.color)):(Ge.sites.value[o].set(0,0,1,0),Ge.colors.value[o].setRGB(0,0,0))}}const kt=8,$e={sites:{value:Array.from({length:kt},()=>new it)},colors:{value:Array.from({length:kt},()=>new q(0,0,0))},strength:{value:0}};function No(t,e){$e.strength.value=t.length?Math.max(0,Math.min(1.5,e)):0;for(let o=0;o<kt;o++){const n=t[o];n?($e.sites.value[o].set(n.x,n.z,Math.max(.5,n.height),1),$e.colors.value[o].copy(n.color)):($e.sites.value[o].set(0,0,1,0),$e.colors.value[o].setRGB(0,0,0))}}const Zi=.028;function Ki(t,e){Ft.wet.value=Math.max(0,Math.min(1,t)),e&&Ft.sky.value.copy(e)}const Xt="#include <common>",aa=`#include <common>
varying vec3 vRmWorld;
varying vec3 vRmNormal;`,as=t=>`vec4 rmPosition = vec4( transformed, 1.0 );
  vec3 rmNormal = ${t};
  #ifdef USE_BATCHING
    rmPosition = batchingMatrix * rmPosition;
    rmNormal = mat3( batchingMatrix ) * rmNormal;
  #endif
  #ifdef USE_INSTANCING
    rmPosition = instanceMatrix * rmPosition;
    rmNormal = mat3( instanceMatrix ) * rmNormal;
  #endif
  vec4 mvPosition = modelViewMatrix * rmPosition;
  gl_Position = projectionMatrix * mvPosition;
  vec4 worldPosition = modelMatrix * rmPosition;
  vRmWorld = worldPosition.xyz;
  vRmNormal = normalize( mat3( modelMatrix ) * rmNormal );`,ss=as("objectNormal"),Yi=ss.replace("normalize( mat3( modelMatrix ) * rmNormal )","inverseTransformDirection( transformedNormal, viewMatrix )"),Ji=as("normal"),Qi=`
  vec3 rmAxis = abs( vRmNormal );
  vRmUv = rmAxis.y >= rmAxis.x && rmAxis.y >= rmAxis.z ? vRmWorld.xz : rmAxis.x >= rmAxis.z ? vRmWorld.zy : vRmWorld.xy;`,is=`
float rmHash( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}
float rmValue( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( rmHash( i ), rmHash( i + vec2( 1.0, 0.0 ) ), f.x ),
              mix( rmHash( i + vec2( 0.0, 1.0 ) ), rmHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
float rmFbm( vec2 p ) { return .55 * rmValue( p ) + .3 * rmValue( p * 2.13 + 17.1 ) + .15 * rmValue( p * 4.7 - 9.3 ); }
`,rs=`
varying vec4 vRmRoad;
uniform vec4 rmLampSite[ ${kt} ];
uniform vec3 rmLampColor[ ${kt} ];
uniform float rmLampStrength;
${is}
// A second, rotated and rescaled sample of the same tile, blended in by a
// 11 m noise, so the 2.5 m photo never lines up into a grid from above.
float rmAntiTile( sampler2D map, vec2 uv, vec2 world ) {
  float a = texture2D( map, uv ).g;
  float b = texture2D( map, mat2( .8, .6, -.6, .8 ) * uv * .71 + vec2( .31, .17 ) ).g;
  return mix( a, b, smoothstep( .32, .68, rmValue( world * .09 + 5.3 ) ) );
}
// x: albedo multiplier, y: roughness shift, z: gutter (0..1), w: puddle (0..1).
// vRmRoad holds the slab's own metres: across, along, width, length.
vec4 rmRoadWear( vec2 p, float wet ) {
  float tone = ( .85 + .28 * rmFbm( p * .045 ) ) * ( .93 + .14 * rmValue( p * .21 + 3.7 ) );
  // Resurfaced stretches: blocks of newer, darker asphalt with fairly crisp seams.
  tone *= 1.0 - .11 * smoothstep( .54, .58, rmValue( p * .019 + 41.0 ) );
  float rough = 0.0, gutter = 0.0;
  float near = 1.0 - smoothstep( 24.0, 46.0, length( cameraPosition.xz - p ) );
  float W = vRmRoad.z, L = vRmRoad.w;
  if ( W > 2.5 && L > 2.5 ) {
    float a = abs( vRmRoad.x ), along = vRmRoad.y;
    float junction = 1.0 - step( .25, abs( W - L ) );
    if ( junction < .5 ) {
      float lanes = W >= 19.0 ? max( 1.0, floor( ( W - 6.2 ) / 7.2 ) ) : W >= 17.0 ? 2.0 : 1.0;
      float pitch = W >= 19.0 ? 3.6 : 3.5, start = W >= 19.0 ? 1.025 : 0.0;
      float k = clamp( floor( ( a - start ) / pitch ), 0.0, lanes - 1.0 );
      float d = a - ( start + pitch * ( k + .5 ) );
      float inLane = 1.0 - step( start + pitch * lanes, a );
      float side = vRmRoad.x < 0.0 ? 3.0 : 0.0;
      float drip = smoothstep( .3, .8, rmValue( vec2( along * .13, k * 7.0 + side ) + p * .017 ) );
      float oil = exp( - d * d / .13 ) * inLane * ( .3 + .7 * drip );
      float tracks = exp( - ( abs( d ) - .86 ) * ( abs( d ) - .86 ) / .06 ) * inLane;
      tone *= ( 1.0 - .32 * oil ) * ( 1.0 + .07 * tracks * ( .4 + .6 * rmValue( p * .7 ) ) );
      // Sealed joints between lanes and along the crown: thin tar lines with gaps.
      float joint = abs( a - ( start + pitch * clamp( floor( ( a - start ) / pitch + .5 ), 0.0, lanes ) ) );
      float sealed = step( .42, rmValue( vec2( along * .07, k + side * 5.0 ) ) );
      tone *= 1.0 - .32 * near * sealed * exp( - joint * joint / .0035 ) * ( .7 + .3 * rmValue( p * 9.0 ) );
      rough += .05 * oil - .12 * tracks;
      if ( W >= 11.0 && W < 17.0 && a > 3.7 && a < W * .5 - .5 ) {
        // Parking strip: a stain under most bays.
        float bay = floor( along / 6.4 ) + side * 31.0;
        float h = rmHash( vec2( bay, floor( p.x * .003 ) + floor( p.y * .003 ) * 7.0 ) );
        vec2 spot = vec2( along - ( floor( along / 6.4 ) + .5 ) * 6.4 - ( h - .5 ) * 2.2, a - W * .5 + 1.35 );
        float stain = 1.0 - smoothstep( .25, 1.0, length( spot * vec2( .62, 1.0 ) ) / ( .55 + .5 * h ) );
        tone *= 1.0 - .3 * stain * step( .3, h ) * ( .7 + .3 * rmValue( p * 3.1 ) );
      }
      gutter = 1.0 - smoothstep( .05, 1.1, W * .5 - a );
    } else {
      // Junction box: turning wheels scrub rubber over the middle.
      float r = length( vRmRoad.xy ) / ( W * .5 );
      tone *= 1.0 - .1 * ( 1.0 - smoothstep( .15, .95, r ) ) * ( .45 + .55 * rmValue( p * .4 ) );
    }
    tone *= 1.0 - .34 * gutter * ( .55 + .45 * rmValue( p * .85 ) );
    rough += .05 * gutter;
  }
  // Standing water: low spots of a 4-9 m field, more of them as the rain goes on,
  // and always along the gutter.
  float low = rmFbm( p * .16 + 9.1 ) + .28 * gutter;
  float puddle = wet > .2 ? smoothstep( .86 - .3 * wet, .96 - .3 * wet, low ) : 0.0;
  return vec4( tone, rough, gutter, puddle );
}
// Bulbs mirrored on wet ground. Worked in view angles: the streak is centred
// on the bulb's mirror image (its elevation below the horizon), as narrow as a
// fraction of a degree across and stretched down the screen by roughness.
vec3 rmLampStreaks( vec3 world, float rough ) {
  vec3 sum = vec3( 0.0 );
  if ( rmLampStrength <= 0.0 ) return sum;
  float eye = max( cameraPosition.y - world.y, .3 );
  vec2 toFrag = world.xz - cameraPosition.xz;
  float reach = max( length( toFrag ), .05 );
  float elevation = atan( eye, reach );
  vec2 view = toFrag / reach;
  float spreadDown = .025 + .34 * rough, spreadAcross = .005 + .022 * rough;
  for ( int i = 0; i < ${kt}; i++ ) {
    vec4 site = rmLampSite[ i ];
    if ( site.w <= 0.0 ) continue;
    vec2 toLamp = site.xy - cameraPosition.xz;
    float span = length( toLamp );
    if ( span < .5 ) continue;
    vec2 lampView = toLamp / span;
    if ( dot( view, lampView ) <= 0.0 ) continue;
    float mirror = atan( site.z + eye, span );
    float down = ( elevation - mirror ) / spreadDown;
    float across = ( view.x * lampView.y - view.y * lampView.x ) / spreadAcross;
    sum += rmLampColor[ i ] * exp( - down * down - across * across ) / ( 1.0 + span * span * .0004 );
  }
  return sum * rmLampStrength;
}
`,er=`
  #ifdef USE_INSTANCING
    vec2 rmSpan = vec2( length( instanceMatrix[ 0 ].xyz ), length( instanceMatrix[ 2 ].xyz ) );
    vRmRoad = vec4( position.x * rmSpan.x, position.z * rmSpan.y, rmSpan );
  #else
    vRmRoad = vec4( 0.0 );
  #endif`,sa=`#include <common>
uniform sampler2D rmAlbedoMap;
uniform sampler2D rmDetailMap;
uniform vec2 rmScale;
uniform float rmNormalScale;
uniform float rmAOStrength;
uniform float rmWetDarken;
uniform float rmWetRoughness;
uniform float rmMacro;
uniform float rmWet;
uniform vec3 rmSky;
uniform vec4 rmNeonSite[ ${Le} ];
uniform vec3 rmNeonColor[ ${Le} ];
uniform float rmNeonStrength;
varying vec3 vRmWorld;
varying vec3 vRmNormal;
float rmGloss;
vec4 rmWearAt = vec4( 1.0, 0.0, 0.0, 0.0 );
// Low-frequency tone over the world, so one photographed tile does not repeat
// as a grid across a long road or wall. Wavelengths sit around 7 m and 30 m.
float rmMacroTone( vec2 p ) {
  return sin( p.x * .83 + p.y * .51 ) * sin( p.y * .77 - p.x * .37 ) * .6
       + sin( p.x * .17 - p.y * .23 + 2.1 ) * .4;
}`,ls=`#include <map_fragment>
  vec3 rmAxis = abs( vRmNormal );
  vec2 rmUv;
  vec3 rmT;
  vec3 rmB;
  if ( rmAxis.y >= rmAxis.x && rmAxis.y >= rmAxis.z ) {
    rmUv = vRmWorld.xz; rmT = vec3( 1.0, 0.0, 0.0 ); rmB = vec3( 0.0, 0.0, 1.0 );
  } else if ( rmAxis.x >= rmAxis.z ) {
    rmUv = vRmWorld.zy; rmT = vec3( 0.0, 0.0, 1.0 ); rmB = vec3( 0.0, 1.0, 0.0 );
  } else {
    rmUv = vRmWorld.xy; rmT = vec3( 1.0, 0.0, 0.0 ); rmB = vec3( 0.0, 1.0, 0.0 );
  }
  rmUv /= rmScale;
  float rmWetness = rmWet;
  vec4 rmPacked = texture2D( rmDetailMap, rmUv );
  float rmCavity = mix( 1.0, rmPacked.a, rmAOStrength );
  rmGloss = 1.0 - mix( rmPacked.b, rmPacked.b * rmWetRoughness, rmWetness );
  diffuseColor.rgb *= texture2D( rmAlbedoMap, rmUv ).g * rmCavity * mix( 1.0, rmWetDarken, rmWetness ) * ( 1.0 + rmMacro * rmMacroTone( vRmWorld.xz ) );`,tr=`
vec4 rmPavingWear( vec2 p, float wet ) {
  float tone = ( .94 + .12 * rmFbm( p * .11 ) ) * ( 1.0 - .13 * smoothstep( .8, .93, rmValue( p * 1.9 + 2.0 ) ) );
  tone *= 1.0 - .09 * smoothstep( .58, .8, rmFbm( p * .33 + 4.4 ) );
  float W = vRmRoad.z;
  if ( W > 2.5 && vRmRoad.w > 2.5 ) tone *= 1.0 - .12 * ( 1.0 - smoothstep( 0.0, .7, W * .5 - abs( vRmRoad.x ) ) );
  float puddle = wet > .25 ? smoothstep( .9 - .2 * wet, .97 - .2 * wet, rmFbm( p * .3 + 1.7 ) ) : 0.0;
  return vec4( tone, .04 * ( 1.0 - tone ), 0.0, puddle );
}
`,cs=`
vec4 rmMarkingWear( vec2 p, float wet ) {
  float fresh = step( .58, rmValue( p * .021 + 1.3 ) );
  float flake = .55 * rmValue( p * 6.5 ) + .65 * rmFbm( p * 1.2 + 4.0 );
  float worn = smoothstep( .56, .86, flake ) * ( 1.0 - .8 * fresh );
  return vec4( mix( 1.0, .48, worn ), .12 * worn, 0.0, 0.0 );
}
`;function or(){const t=new ie;return t.name="remaster:marking:street",t.onBeforeCompile=e=>{e.uniforms.rmWet=Ft.wet,e.vertexShader=mn(e.vertexShader,"#include <common>",`#include <common>
varying vec2 vRmMark;`).replace("#include <project_vertex>",`#include <project_vertex>
  vec4 rmMarkWorld = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    rmMarkWorld = instanceMatrix * rmMarkWorld;
  #endif
  vRmMark = ( modelMatrix * rmMarkWorld ).xz;`),e.fragmentShader=mn(e.fragmentShader,"#include <common>",`#include <common>
varying vec2 vRmMark;
uniform float rmWet;
${is}${cs}`).replace("#include <map_fragment>",`#include <map_fragment>
  diffuseColor.rgb *= rmMarkingWear( vRmMark, rmWet ).x * ( 1.0 - .3 * rmWet );`)},t.customProgramCacheKey=()=>"remaster:marking:street:1",t}function mn(t,e,o){if(!t.includes(e))throw new Error("Remaster shader chunk changed");return t.replace(e,o)}const nr={asphalt:"rmRoadWear",paving:"rmPavingWear",concrete:"rmPavingWear",marking:"rmMarkingWear"},ar=t=>mn(ls,`rmGloss = 1.0 - mix( rmPacked.b, rmPacked.b * rmWetRoughness, rmWetness );
  diffuseColor.rgb *= texture2D( rmAlbedoMap, rmUv ).g`,`rmWearAt = mix( vec4( 1.0, 0.0, 0.0, 0.0 ), ${t}( vRmWorld.xz, rmWetness ), smoothstep( .8, .95, normalize( vRmNormal ).y ) );
  float rmRough = clamp( rmPacked.b + rmWearAt.y, 0.0, 1.0 );
  rmGloss = 1.0 - mix( rmRough, rmRough * rmWetRoughness * ( 1.0 - .72 * rmWearAt.w ), rmWetness );
  diffuseColor.rgb *= rmAntiTile( rmAlbedoMap, rmUv, vRmWorld.xz ) * rmWearAt.x * mix( 1.0, .8, rmWearAt.w * rmWetness )`),sr=`
    float rmSoak = rmWetness * smoothstep( .8, .95, normalize( vRmNormal ).y );
    if ( rmSoak > 0.0 ) {
      vec3 rmSpec = reflectedLight.indirectSpecular;
      float rmLuma = dot( rmSpec, vec3( .2126, .7152, .0722 ) );
      float rmKnee = rmSpecularKnee * ( 1.0 + 1.1 * rmWearAt.w );
      float rmKept = rmKnee * ( 1.0 - exp( - rmLuma / rmKnee ) );
      reflectedLight.indirectSpecular = mix( rmSpec, rmSpec * ( rmKept / max( rmLuma, 1e-5 ) ), rmSoak );
      reflectedLight.indirectSpecular += rmLampStreaks( vRmWorld, 1.0 - rmGloss ) * rmSoak * ( .35 + .65 * rmFresnel );
    }`,ia=`#include <common>
uniform sampler2D rmAlbedoMap;
uniform vec2 rmScale;
uniform float rmWet;
uniform float rmWetDarken;
uniform float rmSpecularKnee;
uniform vec3 rmSky;
uniform vec4 rmNeonSite[ ${Le} ];
uniform vec3 rmNeonColor[ ${Le} ];
uniform float rmNeonStrength;
varying vec3 vRmWorld;
varying vec3 vRmNormal;
varying vec2 vRmUv;
${rs}`,ra=`#include <map_fragment>
  float rmWetness = rmWet;
  float rmUpFace = step( .75, vRmNormal.y );
  vec4 rmWearAt = mix( vec4( 1.0, 0.0, 0.0, 0.0 ), rmRoadWear( vRmWorld.xz, rmWetness ), rmUpFace );
  diffuseColor.rgb *= rmAntiTile( rmAlbedoMap, vRmUv / rmScale, vRmWorld.xz ) * rmWearAt.x *
    mix( 1.0, rmWetDarken * mix( 1.0, .78, rmWearAt.w ), rmWetness );
  if ( rmWetness > 0.035 && rmUpFace > 0.0 ) {
    vec3 rmEye = cameraPosition - vRmWorld;
    float rmGlance = clamp( 1.0 - abs( rmEye.y ) / max( length( rmEye ), .001 ), 0.0, 1.0 );
    float rmGlance2 = rmGlance * rmGlance;
    float rmFresnel = .04 + .96 * rmGlance2 * rmGlance2 * rmGlance;
    float rmRough = clamp( mix( .34, .07, rmWearAt.w ) + rmWearAt.y, .04, 1.0 );
    // The night sky is dark: the film mostly hides the asphalt, it does not light it.
    vec3 rmSheen = rmSky * rmFresnel * ( .1 + .45 * rmWearAt.w ) * rmWetness;
    float rmLuma = dot( rmSheen, vec3( .2126, .7152, .0722 ) );
    float rmKnee = rmSpecularKnee * .79 * ( 1.0 + 1.4 * rmWearAt.w );
    diffuseColor.rgb += rmSheen * ( rmKnee * ( 1.0 - exp( - rmLuma / rmKnee ) ) / max( rmLuma, 1e-5 ) );
    if ( rmNeonStrength > 0.0 ) {
      for ( int i = 0; i < ${Le}; i++ ) {
        vec4 site = rmNeonSite[ i ];
        if ( site.w <= 0.0 ) continue;
        vec2 toEye = cameraPosition.xz - site.xy;
        vec2 axis = toEye / max( length( toEye ), 0.001 );
        vec2 offset = vRmWorld.xz - site.xy;
        float along = dot( offset, axis );
        float across = offset.x * axis.y - offset.y * axis.x;
        float streak = exp( -across * across / ( site.z * site.z * 0.18 ) ) * exp( -max( along, 0.0 ) * 0.11 - max( -along, 0.0 ) * 1.6 );
        diffuseColor.rgb += rmNeonColor[ i ] * streak * rmNeonStrength * ( 0.25 + rmFresnel ) * rmWetness * 1.1;
      }
    }
    diffuseColor.rgb += rmLampStreaks( vRmWorld, rmRough ) * rmWetness * ( .35 + .65 * rmFresnel );
  }`,ir=`#include <normal_fragment_maps>
  vec2 rmSlope = rmPacked.rg * 2.0 - 1.0;
  float rmNormalZ = sqrt( max( 1.0 - dot( rmSlope, rmSlope ), 0.0064 ) );
  rmSlope *= rmNormalScale;
  vec3 rmWorldNormal = normalize( rmT * rmSlope.x + rmB * rmSlope.y + normalize( vRmNormal ) * rmNormalZ );
  normal = mat3( viewMatrix ) * rmWorldNormal;`,rr=`#include <normal_fragment_maps>
  vec2 rmSlope = ( rmPacked.rg * 2.0 - 1.0 ) * rmNormalScale;
  vec3 rmGeom = normalize( vRmNormal );
  vec3 rmPerturb = rmT * rmSlope.x + rmB * rmSlope.y;
  rmPerturb -= rmGeom * dot( rmGeom, rmPerturb );
  normal = normalize( mat3( viewMatrix ) * ( rmGeom + rmPerturb ) );`,lr=`#include <roughnessmap_fragment>
  roughnessFactor = clamp( 1.0 - rmGloss, 0.08, 1.0 );`,cr=`#include <metalnessmap_fragment>
  metalnessFactor *= mix( 0.38, 1.0, rmPacked.a );`,la=`#include <lights_fragment_end>
  {
    float rmEdge = 1.0 - saturate( dot( normal, geometryViewDir ) );
    float rmEdge2 = rmEdge * rmEdge;
    float rmFresnel = 0.045 + 0.955 * rmEdge2 * rmEdge2 * rmEdge;
    reflectedLight.indirectSpecular += rmSky * rmFresnel * rmGloss * ( 0.60 + rmWet * 0.94 );
    #ifdef RM_GROUND
    ${sr}
    #endif
    if ( rmNeonStrength > 0.0 ) {
      // Neon on wet paving: a streak stretched from the sign toward the viewer.
      for ( int i = 0; i < ${Le}; i++ ) {
        vec4 site = rmNeonSite[ i ];
        if ( site.w <= 0.0 ) continue;
        vec2 toEye = cameraPosition.xz - site.xy;
        vec2 axis = toEye / max( length( toEye ), 0.001 );
        vec2 offset = vRmWorld.xz - site.xy;
        float along = dot( offset, axis );
        float across = offset.x * axis.y - offset.y * axis.x;
        float streak = exp( -across * across / ( site.z * site.z * 0.18 ) ) * exp( -max( along, 0.0 ) * 0.11 - max( -along, 0.0 ) * 1.6 );
        #ifdef RM_GROUND
        streak *= .7;
        #endif
        reflectedLight.indirectSpecular += rmNeonColor[ i ] * streak * rmNeonStrength * rmGloss * ( 0.25 + rmFresnel ) * rmWetness * 1.6;
      }
    }
  }`,ca=`#include <common>
uniform sampler2D rmAlbedoMap;
uniform vec2 rmScale;
uniform float rmWet;
varying vec3 vRmWorld;
varying vec3 vRmNormal;
varying vec2 vRmUv;`,ds=`#include <map_fragment>
  float rmWetness = rmWet;
  vec3 rmGrain = texture2D( rmAlbedoMap, vRmUv / rmScale ).rgb;
  diffuseColor.rgb *= rmGrain * mix( 1.0, 0.55, rmWetness * 0.8 );`,dr=`${ds}
  if ( rmWetness > 0.035 && vRmNormal.y >= 0.75 ) {
    vec3 rmEye = cameraPosition - vRmWorld;
    vec2 rmHorizontal = abs( rmEye.xz );
    float rmSpan = max( rmHorizontal.x, rmHorizontal.y ) + 0.414 * min( rmHorizontal.x, rmHorizontal.y );
    float rmGlance = rmSpan / max( rmSpan + abs( rmEye.y ), 0.001 );
    float rmEdge = rmGlance * rmGlance;
    diffuseColor.rgb += rmSky * rmEdge * rmEdge * rmWetness * ( 0.10 + 0.065 * rmGrain.r );
  }`,hr=`#include <lights_lambert_pars_fragment>
void RE_Direct_Remaster( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
  vec3 irradiance = dotNL * directLight.color;
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  vec3 rmHalf = normalize( directLight.direction + geometryViewDir );
  float power = 2.0 + rmGloss * rmGloss * 720.0;
  float fresnel = 0.045 + 0.955 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 );
  float lobe = pow( saturate( dot( geometryNormal, rmHalf ) ), power ) * ( power + 8.0 ) / 25.1327;
  reflectedLight.directSpecular += irradiance * ( lobe * fresnel * rmGloss );
}
#undef RE_Direct
#define RE_Direct RE_Direct_Remaster`;function me(t,e="lit",o={}){const n=Xi(t,o),a=Wn[t];let s;if(e==="pbr"){s=new qs({roughness:a.roughness,metalness:a.metalness??0});const r=s;r.defines={...r.defines,SKY_DIFFUSE:"0.0"}}else e==="wet"?s=new an({shininess:40,specular:7175293}):e==="flat"||e==="street"?s=new sn:s=new ie;s.name=`remaster:${t}:${e}`;const i=t==="asphalt";return i&&(fn.add(s),s.addEventListener("dispose",()=>fn.delete(s))),s.onBeforeCompile=(r,l)=>{const d=i&&Ct,h=e==="pbr"&&!n.photo&&l.extensions.has("WEBGL_compressed_texture_s3tc_srgb");r.uniforms.rmAlbedoMap={value:h?Hi(n):n.albedo},r.uniforms.rmWet=Ft.wet,r.uniforms.rmSky=Ft.sky,r.uniforms.rmNeonSite=Ge.sites,r.uniforms.rmNeonColor=Ge.colors,r.uniforms.rmNeonStrength=Ge.strength,r.uniforms.rmScale={value:new Pt(...a.size)},d&&(r.uniforms.rmMoisture=io,r.uniforms.rmMoistureOrigin=so,r.uniforms.rmMoistureBlend=os);const c=e==="street",f=e==="flat"||e==="lite"||c,m=e==="pbr"?nr[t]:c?"rmRoadWear":void 0,u=e==="flat"||c?Ji:e==="pbr"?Yi:ss,g=(f?`${aa}
varying vec2 vRmUv;`:aa)+(m?`
varying vec4 vRmRoad;`:"");if(r.vertexShader=r.vertexShader.replace(Xt,g).replace("#include <project_vertex>",(f?u+Qi:u)+(m?er:"")).replace("#include <worldpos_vertex>",""),m&&(r.uniforms.rmLampSite=$e.sites,r.uniforms.rmLampColor=$e.colors,r.uniforms.rmLampStrength=$e.strength,r.uniforms.rmSpecularKnee={value:Zi}),c){r.uniforms.rmWetDarken={value:1-Math.min(.75,a.wetDarken*1.55)},r.fragmentShader=r.fragmentShader.replace(Xt,d?ia+Fo:ia).replace("#include <map_fragment>",d?ra.replace("rmWetness = rmWet","rmWetness = localRoadMoisture( vRmWorld.xz )"):ra);return}if(f){const b=i?`${ca}
uniform vec3 rmSky;`:ca,w=i?dr:ds;r.fragmentShader=r.fragmentShader.replace(Xt,d?b+Fo:b).replace("#include <map_fragment>",d?w.replace("rmWetness = rmWet","rmWetness = localRoadMoisture( vRmWorld.xz )"):w);return}r.uniforms.rmDetailMap={value:n.detail},r.uniforms.rmNormalScale={value:a.normalStrength},r.uniforms.rmAOStrength={value:a.aoStrength},r.uniforms.rmWetDarken={value:1-a.wetDarken},r.uniforms.rmWetRoughness={value:.38},r.uniforms.rmMacro={value:jt[t]?.macro??0};const p=m?`#define RM_GROUND
${sa}
uniform float rmSpecularKnee;
${rs}${tr}${cs}`:sa,v=m?ar(m):ls;let x=r.fragmentShader.replace(Xt,d?p+Fo:p).replace("#include <map_fragment>",d?v.replace("rmWetness = rmWet","rmWetness = localRoadMoisture( vRmWorld.xz )"):v).replace("#include <normal_fragment_maps>",e==="pbr"?rr:ir).replace("#include <lights_fragment_end>",d?la.replace("rmWet * 0.94","rmWetness * 0.94"):la);e==="lit"&&(x=x.replace("#include <lights_lambert_pars_fragment>",hr)),e==="pbr"&&(x=x.replace("#include <roughnessmap_fragment>",lr).replace("#include <metalnessmap_fragment>",cr)),r.fragmentShader=x},s.customProgramCacheKey=()=>`remaster:${t}:${e}${i&&Ct?":regional":""}`,s}const We=[{hour:0,exposure:1.15},{hour:5.4,exposure:1.15},{hour:6.5,exposure:1.35},{hour:9,exposure:.9},{hour:12,exposure:.86},{hour:16,exposure:1},{hour:17.7,exposure:1.25},{hour:18.5,exposure:1.45},{hour:20.5,exposure:1.2},{hour:23.2,exposure:1.15},{hour:24,exposure:1.15}];function fr(t,e=0){const o=(t%24+24)%24;let n=We[We.length-1],a=We[0];for(let r=0;r<We.length-1;r++)if(o>=We[r].hour&&o<=We[r+1].hour){n=We[r],a=We[r+1];break}const s=a.hour===n.hour?0:(o-n.hour)/(a.hour-n.hour),i=(n.exposure+(a.exposure-n.exposure)*s)*(1+Math.min(1,Math.max(0,e))*.1);return{toneMapping:Zs,exposure:Math.round(i*100)/100,note:"ACESFilmic, matches the authored frame at this hour"}}function xc(t,e,o=0,n){const a=fr(e,o);t.toneMapping=a.toneMapping;const s=globalThis.__btaNightExposure;return t.toneMappingExposure=typeof s=="number"&&s>0?a.exposure*s:a.exposure,a}const bc=1,Ie=(Math.sqrt(.98+.98/(1.05*1.05))+.25-1)/2,un=[[-.5,-Ie],[-Ie,-.5],[Ie,-.5],[.5,-Ie],[.5,Ie],[Ie,.5],[-Ie,.5],[-.5,Ie]],hs=[[2,1],[0,1],[0,-1],[1,1],[1,-1],[2,-1]],da=()=>Array.from({length:un.length+hs.length},()=>new it);class wc{mesh;stats={passes:0,calls:0,triangles:0,capturePixels:0,width:0,height:0};sites;radius;surface;viewProjection=new ce;frustum=new Gt;captureCamera=new on;captureWindow=new ce;captureUV=new ce;projectedOutline=da();clippedOutline=da();current=-1;now=0;nextCapture=-1/0;constructor(e,o,n={}){this.radius=n.radius??58,this.sites=o.map(l=>{const d=l.y??n.height??.068,h=l.yaw??0,c=Math.abs(Math.cos(h)),f=Math.abs(Math.sin(h)),m=(l.w*c+l.d*f)/2,u=(l.w*f+l.d*c)/2,g=new Fa(new N(l.x-m,d-.01,l.z-u),new N(l.x+m,d+.01,l.z+u));return{...l,y:d,bounds:g}});const a=n.resolution??320,s=Math.max(64,a>>1);this.stats.width=a,this.stats.height=s,this.surface=new Ro(new nn(1,1),{textureWidth:a,textureHeight:s,multisample:0,clipBias:.002,shader:{name:"WetPuddle",uniforms:{color:{value:new q},textureMatrix:{value:new ce},tDiffuse:{value:null},strength:{value:0},tint:{value:new q(.94,.96,.98)}},vertexShader:`uniform mat4 textureMatrix;varying vec4 vProjection;varying vec2 vShape;varying vec3 vWorld;
void main(){vShape=uv;vProjection=textureMatrix*vec4(position,1.);vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float strength;uniform vec3 tint;varying vec4 vProjection;varying vec2 vShape;varying vec3 vWorld;
void main(){
  vec2 p=vShape*2.-1.;
  float rag=.18*sin(p.x*23.)+.07*sin(p.x*61.);
  float side=(p.y+rag)*1.05;
  float edge=1.-smoothstep(.35,.98,p.x*p.x+side*side);
  if(edge<=0.||vProjection.w<=0.)discard;
  vec2 uv=vProjection.xy/vProjection.w;
  uv.x+=sin(p.x*29.)*sin(p.y*17.)*.0026;
  vec2 border=min(uv,1.-uv);
  edge*=smoothstep(0.,.035,min(border.x,border.y));
  if(edge<=0.)discard;
  vec3 rgb=texture2D(tDiffuse,uv).rgb*tint;
  vec3 toEye=normalize(cameraPosition-vWorld);
  float grazing=1.-abs(toEye.y);
  float grazing2=grazing*grazing;
  float fresnel=.05+.95*grazing2*grazing2*grazing;
  gl_FragColor=vec4(rgb,edge*strength*fresnel);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}});const i=this.surface.material;i.transparent=!0,i.depthWrite=!1,i.toneMapped=!0,this.surface.renderOrder=4,this.surface.visible=!1,this.surface.receiveShadow=!1,this.surface.name="wet puddles";const r=this.surface.onBeforeRender;this.surface.onBeforeRender=(l,d,h,c,f,m)=>{if(this.now<this.nextCapture)return;const u=this.prepareCapture(h);if(!u)return;const g=l.info,p=g.render,v=g.autoReset,x=l.shadowMap.needsUpdate,b=d.matrixWorldAutoUpdate,{calls:w,triangles:M,lines:z,points:y,frame:k}=p;g.autoReset=!1,l.shadowMap.needsUpdate=!1,d.matrixWorldAutoUpdate=!1;try{if(r.call(this.surface,l,d,u,c,f,m),p.frame!==k){u!==h&&i.uniforms.textureMatrix.value.premultiply(this.captureUV);const S=this.surface.getRenderTarget().viewport;this.nextCapture=this.now+1e3/12,this.stats.passes++,this.stats.calls+=p.calls-w,this.stats.triangles+=p.triangles-M,this.stats.capturePixels+=S.z*S.w}}finally{g.autoReset=v,l.shadowMap.needsUpdate=x,d.matrixWorldAutoUpdate=b,p.calls=w,p.triangles=M,p.lines=z,p.points=y}},e.add(this.surface),this.mesh=this.surface}prepareCapture(e){const o=this.surface.getRenderTarget(),{width:n,height:a}=o;if(o.viewport.set(0,0,n,a),o.scissorTest=!1,!(e instanceof on)||e.projectionMatrix.elements[8]!==0||e.viewport)return e;this.viewProjection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.surface.matrixWorld);let s=this.projectedOutline,i=this.clippedOutline,r=un.length;for(let z=0;z<r;z++){const[y,k]=un[z];s[z].set(y,k,0,1).applyMatrix4(this.viewProjection)}for(const[z,y]of hs){let k=0,S=s[r-1],R=S.w+y*S.getComponent(z);for(let P=0;P<r;P++){const A=s[P],E=A.w+y*A.getComponent(z);if(R<0&&E>0||R>0&&E<0){const B=R/(R-E);i[k++].lerpVectors(S,A,B)}E>=0&&i[k++].copy(A),S=A,R=E}if(k===0)return null;r=k;const T=s;s=i,i=T}let l=1/0,d=1/0,h=-1/0,c=-1/0;for(let z=0;z<r;z++){const y=s[z],k=(.5-.5*y.x/y.w)*n,S=(.5+.5*y.y/y.w)*a;l=Math.min(l,k),h=Math.max(h,k),d=Math.min(d,S),c=Math.max(c,S)}const f=Math.ceil(n*.0026)+2;l=Math.max(0,Math.floor(l)-f),h=Math.min(n,Math.ceil(h)+f),d=Math.max(0,Math.floor(d)-2),c=Math.min(a,Math.ceil(c)+2);const m=h-l,u=c-d;if(m<=0||u<=0)return null;if(m===n&&u===a)return e;const g=m/n,p=u/a,v=l/n,x=d/a,b=v*2+g-1,w=x*2+p-1;this.captureWindow.set(1/g,0,0,-b/g,0,1/p,0,-w/p,0,0,1,0,0,0,0,1),this.captureUV.set(g,0,0,v,0,p,0,x,0,0,1,0,0,0,0,1);const M=this.captureCamera;return M.matrixWorld.copy(e.matrixWorld),M.far=e.far,M.projectionMatrix.multiplyMatrices(this.captureWindow,e.projectionMatrix),o.viewport.set(l,d,m,u),o.scissor.copy(o.viewport),o.scissorTest=!0,M}update(e,o,n=!0,a=!1,s=performance.now()){const i=Math.min(1,Math.max(0,(e-.18)/.82));if(!n||i<=0)return this.surface.visible=!1,!1;const r=o.position,l=this.radius*this.radius;this.frustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));let d=-1,h=l,c=1/0;for(let m=0;m<this.sites.length;m++){const u=this.sites[m],g=u.x-r.x,p=u.z-r.z,v=g*g+p*p,x=v*(m===this.current?.8:1);x<c&&v<l&&r.y>u.y&&this.frustum.intersectsBox(u.bounds)&&(h=v,c=x,d=m)}if(d<0)return this.surface.visible=!1,!1;if(d!==this.current){const m=this.sites[d];this.surface.position.set(m.x,m.y,m.z),this.surface.rotation.set(-Math.PI/2,0,m.yaw??0),this.surface.scale.set(m.w,m.d,1),this.nextCapture=-1/0,this.current=d}(!this.surface.visible||a)&&(this.nextCapture=-1/0),this.now=s,this.surface.visible=!0;const f=1-He.smoothstep(Math.sqrt(h),this.radius*.72,this.radius);return this.surface.material.uniforms.strength.value=i*f,!0}dispose(){this.surface.removeFromParent(),this.surface.geometry.dispose(),this.surface.material.dispose(),this.surface.getRenderTarget().dispose()}}const pn=5e-4;function gn(t,e,o,n,a,s){const i=t-oe(t,-n,n),r=e-oe(e,-a,a),l=i*i+r*r;if(s.hit=l<o*o,!s.hit)return!1;let d;if(l>0){const h=Math.sqrt(l);s.nx=i/h,s.nz=r/h,d=o-h}else{const h=n-Math.abs(t),c=a-Math.abs(e);s.nx=h<c?t>=0?1:-1:0,s.nz=h<c?0:e>=0?1:-1,d=Math.min(h,c)+o}return s.x=t+s.nx*(d+pn),s.z=e+s.nz*(d+pn),!0}class yc{cells=new Map;result={x:0,z:0,hit:!1,nx:0,nz:0};castNormalX=0;castNormalZ=0;overlap={x:0,z:0,hit:!1,nx:0,nz:0};key(e,o){return(e+8192)*16384+o+8192}constructor(e){for(const o of e)for(let n=Math.floor((o.x-o.w/2)/32);n<=Math.floor((o.x+o.w/2)/32);n++)for(let a=Math.floor((o.z-o.d/2)/32);a<=Math.floor((o.z+o.d/2)/32);a++){const s=this.key(n,a);let i=this.cells.get(s);i||this.cells.set(s,i=[]),i.push(o)}}resolve(e,o,n){const a=this.result;a.x=e,a.z=o,a.hit=!1,a.nx=a.nz=0;for(let s=Math.floor((e-n)/32);s<=Math.floor((e+n)/32);s++)for(let i=Math.floor((o-n)/32);i<=Math.floor((o+n)/32);i++){const r=this.cells.get(this.key(s,i));if(r)for(let l=0;l<r.length;l++){const d=r[l],h=a.x-d.x,c=a.z-d.z,f=d.w/2+n-Math.abs(h),m=d.d/2+n-Math.abs(c);f<=0||m<=0||(f<m?(a.nx=h>=0?1:-1,a.x+=a.nx*f):(a.nz=c>=0?1:-1,a.z+=a.nz*m),a.hit=!0)}}return a}castCircle(e,o,n,a,s){const i=n-e,r=a-o,l=i*i+r*r,d=Math.floor((Math.min(e,n)-s)/32),h=Math.floor((Math.max(e,n)+s)/32),c=Math.floor((Math.min(o,a)-s)/32),f=Math.floor((Math.max(o,a)+s)/32);let m=1;this.castNormalX=this.castNormalZ=0;for(let u=d;u<=h;u++)for(let g=c;g<=f;g++){const p=this.cells.get(this.key(u,g));if(p)for(const v of p){const x=v.w/2,b=v.d/2,w=e-v.x,M=o-v.z;if(!(Math.min(w,w+i)>x+s||Math.max(w,w+i)<-x-s||Math.min(M,M+r)>b+s||Math.max(M,M+r)<-b-s)){if(gn(w,M,s,x,b,this.overlap))return this.castNormalX=this.overlap.nx,this.castNormalZ=this.overlap.nz,0;if(l!==0){if(i!==0){const z=-Math.sign(i),y=(z*(x+s)-w)/i;y>=0&&y<m&&Math.abs(M+r*y)<=b&&(m=y,this.castNormalX=z,this.castNormalZ=0)}if(r!==0){const z=-Math.sign(r),y=(z*(b+s)-M)/r;y>=0&&y<m&&Math.abs(w+i*y)<=x&&(m=y,this.castNormalX=0,this.castNormalZ=z)}for(let z=-1;z<=1;z+=2)for(let y=-1;y<=1;y+=2){const k=w-z*x,S=M-y*b,R=k*i+S*r;if(R>=0)continue;const T=R*R-l*(k*k+S*S-s*s);if(T<=0)continue;const P=(-R-Math.sqrt(T))/l;if(P<0||P>=m)continue;const A=k+i*P,E=S+r*P;A*z<0||E*y<0||(m=P,this.castNormalX=A/s,this.castNormalZ=E/s)}}}}}return m}moveCircle(e,o,n,a,s){const i=this.result;i.x=e,i.z=o,i.hit=!1,i.nx=i.nz=0;for(let d=0;d<3;d++){let h=!1;for(let c=Math.floor((i.x-s)/32);c<=Math.floor((i.x+s)/32);c++)for(let f=Math.floor((i.z-s)/32);f<=Math.floor((i.z+s)/32);f++){const m=this.cells.get(this.key(c,f));if(m)for(const u of m)gn(i.x-u.x,i.z-u.z,s,u.w/2,u.d/2,this.overlap)&&(i.x=u.x+this.overlap.x,i.z=u.z+this.overlap.z,i.nx=this.overlap.nx,i.nz=this.overlap.nz,i.hit=h=!0)}if(!h)break}let r=n-e,l=a-o;for(let d=0;d<3;d++){const h=Math.hypot(r,l);if(h===0)break;const c=this.castCircle(i.x,i.z,i.x+r,i.z+l,s);if(c===1){i.x+=r,i.z+=l;break}const f=Math.max(0,c-pn/h);i.x+=r*f,i.z+=l*f,i.nx=this.castNormalX,i.nz=this.castNormalZ,i.hit=!0;const m=Math.min(0,r*i.nx+l*i.nz);r=(r-m*i.nx)*(1-c),l=(l-m*i.nz)*(1-c)}return i}occluded(e,o,n,a){const s=Math.hypot(n-e,a-o),i=Math.ceil(s/3);for(let r=1;r<i;r++){const l=e+(n-e)*r/i,d=o+(a-o)*r/i;if(this.resolve(l,d,.04).hit)return!0}return!1}}function mr(){const t=new Na,e=Array.from(t.index.array);return t.setIndex([...e.slice(0,6),...e.slice(12,18),...e.slice(24,30)]),t.clearGroups(),t}function ha(t,e,o,n){return+(t[0]*e+t[1]*o+t[2]*n<0)|+(t[4]*e+t[5]*o+t[6]*n<0)<<1|+(t[8]*e+t[9]*o+t[10]*n<0)<<2}function ur(t,e,o){const n=o&1?-1:1,a=o&2?-1:1,s=o&4?-1:1,i=n*a*s<0;for(let r=e;r<e+3;r++){const l=t[r]*n,d=t[r+4]*a;t[r]=i?d:l,t[r+4]=i?l:d,t[r+8]*=s}}const pr=[{x:-1306,z:1679,w:64,d:34,h:5.25,kind:"brick"},{x:-1231.5,z:1681,w:56,d:34,h:5.45,kind:"brick"},{x:-1270,z:1664,w:16,d:4,h:5.35,kind:"glass"},{x:-1273,z:1696,w:24,d:60,h:6.5,kind:"brick"},{x:-1310,z:1716.5,w:54,d:56,h:10.1,kind:"gym"},{x:-1229,z:1714.5,w:56,d:61,h:11.2,kind:"natatorium"},{x:-1276,z:1735,w:17,d:26,h:10.5,kind:"stucco"}],gr=[{x:-1291,z:1635,w:69,d:22},{x:-1214,z:1634,w:52,d:20}],vr=[-1282,-1275.8,-1263.4,-1257.2].map(t=>({x:t,z:1650.7})),xr={x:-1254,z:1770,w:76,d:31},br=[{x:853.5,z:1294,w:27,d:42,h:11.1,kind:"brick"},{x:893.5,z:1279,w:56,d:15,h:10.5,kind:"brick"},{x:930,z:1291,w:22,d:30,h:10.2,kind:"brick"},{x:866,z:1311,w:54,d:16,h:10.5,kind:"brick"},{x:931,z:1312,w:50,d:14,h:10.7,kind:"brick"},{x:899.5,z:1309,w:13,d:20,h:9.7,kind:"brick"},{x:896,z:1321.5,w:26,d:5,h:11.25,kind:"glass"},{x:983,z:1300,w:40,d:47,h:12.4,kind:"gym"},{x:956.5,z:1303,w:13,d:15,h:8.4,kind:"brick"},{x:983,z:1411,w:48,d:31,h:11.3,kind:"gym"},{x:1017.5,z:1408,w:21,d:34,h:10.2,kind:"brick"},{x:1015,z:1427,w:25,d:12,h:9.3,kind:"brick"}],wr=[{x:900,z:1350,w:110,d:28},{x:821,z:1317,w:22,d:66},{x:1e3,z:1358,w:78,d:52},{x:973,z:1270.5,w:41,d:4.5}],Mc=[{x:918.5,z:1325.4,w:17,d:.11},{x:942,z:1325.4,w:22,d:.11}],Be=(t,e,o,n)=>[{x:t,z:o},{x:e,z:o},{x:e,z:n},{x:t,z:n}],fs={commons:{id:"commons",name:"Bentonville Community Center",short:"Community Center",real:{lat:36.3313,lon:-94.22537},center:{x:-1270,z:1700},lot:{x0:-1360,x1:-1180,z0:1612,z1:1790},safeZone:Be(-1366,-1174,1600,1796),blocks:pr,parking:gr,drive:{x:-1270,z:1597,w:8,d:56},sign:{x:-1296,z:1618,yaw:Math.PI,lines:["BENTONVILLE COMMUNITY CENTER","GYM  ·  POOL  ·  CLASSES"]},venue:"commons",entrance:{x:-1270,z:1660.6},board:{x:-1258,z:1660.6}},tigers:{id:"tigers",name:"Bentonville High School",short:"Bentonville High",real:{lat:36.35068,lon:-94.19573},center:{x:925,z:1408},lot:{x0:806,x1:1050,z0:1268,z1:1548},safeZone:Be(800,1056,1262,1556),blocks:br,parking:wr,drive:{x:1020,z:1350,w:130,d:8},sign:{x:1072,z:1340,yaw:Math.PI/2,lines:["BENTONVILLE HIGH SCHOOL","HOME OF THE TIGERS"]},stadium:{name:"TIGER STADIUM",x:900,z:1462,home:"TIGERS",color:14905118,trim:1907999},venue:"tigerGym",entrance:{x:896,z:1324.6},laps:{x:880,z:1490}},wolverines:{id:"wolverines",name:"Bentonville West High School",short:"West High",real:{lat:36.37687,lon:-94.29683},center:{x:-2070,z:-195},lot:{x0:-2168,x1:-1974,z0:-318,z1:-70},safeZone:Be(-2174,-1968,-324,-64),blocks:[{x:-2109,z:-132,w:60,d:43,h:11.6,kind:"brick"},{x:-2063,z:-136,w:34,d:44,h:12.2,kind:"stucco"},{x:-2020,z:-130,w:52,d:38,h:12.1,kind:"stucco"},{x:-2020,z:-108.5,w:22,d:5,h:6.2,kind:"glass"},{x:-1985,z:-135,w:18,d:43,h:11.3,kind:"brick"},{x:-1996,z:-162,w:37,d:31,h:11.6,kind:"brick"},{x:-2044,z:-162,w:62,d:32,h:14,kind:"gym"},{x:-2105,z:-162,w:61,d:25,h:12.5,kind:"gym"}],parking:[{x:-2018,z:-83,w:86,d:24},{x:-2143,z:-83,w:32,d:18}],drive:{x:-1980,z:-86,w:32,d:8},sign:{x:-1976,z:-100,yaw:Math.PI/2,lines:["BENTONVILLE WEST HIGH SCHOOL","HOME OF THE WOLVERINES"]},stadium:{name:"WOLVERINE STADIUM",x:-2075,z:-248,home:"WOLVERINES",color:3825563,trim:14263601},venue:"wolverineGym",entrance:{x:-2020,z:-105.4},laps:{x:-2095,z:-276}},library:{id:"library",name:"Bentonville Public Library",short:"Public Library",real:{lat:36.36795,lon:-94.20826},center:{x:108,z:473},lot:{x0:73,x1:143,z0:450,z1:497},safeZone:Be(70,146,447,500),blocks:[{x:110,z:485,w:52,d:20,h:9,kind:"library"},{x:110,z:473,w:12,d:4,h:7,kind:"glass"}],parking:[{x:104,z:460,w:56,d:16}],drive:{x:58,z:460,w:38,d:8},sign:{x:49,z:452,yaw:Math.PI/2,lines:["BENTONVILLE PUBLIC LIBRARY","405 S MAIN ST  ·  ALL ARE WELCOME"]},grounds:[{kind:"garden",x:137,z:462,w:8,d:18}],venue:"library",entrance:{x:110,z:469.6},face:"N",counter:"study"},amazeum:{id:"amazeum",name:"Scott Family Amazeum",short:"Amazeum",real:{lat:36.37911,lon:-94.19724},center:{x:872,z:-628},lot:{x0:806,x1:940,z0:-700,z1:-556},safeZone:Be(800,946,-706,-550),blocks:[{x:865,z:-657,w:64,d:42,h:12,kind:"museum"},{x:865,z:-634,w:16,d:4,h:8,kind:"glass"}],parking:[{x:872,z:-596,w:100,d:28}],drive:{x:912,z:-566,w:8,d:36},sign:{x:932,z:-562,yaw:0,lines:["SCOTT FAMILY AMAZEUM","HANDS-ON SCIENCE  ·  ALL AGES"]},grounds:[{kind:"playground",x:920,z:-662,w:22,d:30}],venue:"amazeum",entrance:{x:865,z:-630.4},face:"S",counter:"tinker"},orchards:{id:"orchards",name:"Orchards Park",short:"Orchards Park",real:{lat:36.37625,lon:-94.19529},center:{x:951,z:-310},lot:{x0:856,x1:1046,z0:-362,z1:-259},safeZone:Be(852,1050,-366,-254),blocks:[],parking:[{x:951,z:-276,w:60,d:20}],drive:{x:951,z:-249,w:8,d:36},sign:{x:937,z:-262,yaw:0,lines:["ORCHARDS PARK","PLAYGROUND  ·  SPLASH PAD  ·  LOOP"]},grounds:[{kind:"path",x:951,z:-322,w:170,d:66},{kind:"playground",x:900,z:-322,w:30,d:26},{kind:"splash",x:1e3,z:-322,w:26,d:26},{kind:"pavilion",x:951,z:-322,w:18,d:12}],spots:[{id:"loop",x:951,z:-289,prompt:"Walk a lap of the Orchards Park loop"}]},memorial:{id:"memorial",name:"Memorial Park",short:"Memorial Park",real:{lat:36.37487,lon:-94.18538},center:{x:1620,z:-326},lot:{x0:1480,x1:1760,z0:-460,z1:-192},safeZone:Be(1476,1764,-464,-188),blocks:[{x:1700,z:-444,w:26,d:10,h:4.5,kind:"bathhouse"}],parking:[{x:1510,z:-300,w:40,d:60}],drive:{x:1466,z:-300,w:52,d:8},sign:{x:1484,z:-262,yaw:Math.PI/2,lines:["MEMORIAL PARK","BALL FIELDS  ·  COURTS  ·  POOL"]},grounds:[{kind:"field",x:1600,z:-236,w:70,d:70},{kind:"field",x:1690,z:-236,w:70,d:70},{kind:"courts",x:1600,z:-390,w:64,d:40},{kind:"pool",x:1700,z:-405,w:40,d:26},{kind:"cage",x:1530,z:-400,w:6,d:22}],spots:[{id:"batting",x:1530,z:-387.5,prompt:"Swing in the batting cage"}]},airport:{id:"airport",name:"Thaden Field",short:"Thaden Field",safe:!1,real:{lat:36.34506,lon:-94.21984},center:{x:-540,z:1412},lot:{x0:-670,x1:-412,z0:1296,z1:1528},safeZone:Be(-670,-412,1296,1528),blocks:[{x:-480,z:1370,w:30,d:18,h:6,kind:"terminal"},{x:-463.5,z:1370,w:3,d:12,h:5,kind:"glass"},{x:-484,z:1320,w:30,d:24,h:9,kind:"hangar"},{x:-484,z:1470,w:30,d:24,h:9,kind:"hangar"}],parking:[{x:-432,z:1362,w:36,d:44}],drive:{x:-389.5,z:1350,w:51,d:8},sign:{x:-422,z:1338,yaw:0,lines:["THADEN FIELD","BENTONVILLE MUNICIPAL AIRPORT"]},grounds:[{kind:"runway",x:-632,z:1412,w:18,d:220},{kind:"taxiway",x:-604,z:1412,w:8,d:190},{kind:"apron",x:-547,z:1412,w:78,d:150},{kind:"plane",x:-560,z:1380,w:11,d:8},{kind:"plane",x:-560,z:1415,w:11,d:8},{kind:"plane",x:-545,z:1450,w:11,d:8},{kind:"tower",x:-470,z:1398,w:4,d:4}],venue:"thaden",entrance:{x:-460.6,z:1370},face:"E",counter:"planes"}},Co={name:"Lake Bella Vista Trailhead",center:{x:-250,z:-1172},parking:{x:-250,z:-1172,w:32,d:20},drive:{x:-250,z:-1146.5,w:8,d:31},sign:{x:-270,z:-1158,yaw:0,lines:["LAKE BELLA VISTA TRAILHEAD","LAKESIDE LOOP  ·  DAM  ·  PAVILION"]},trail:[{x:-250,z:-1182},{x:-270,z:-1250},{x:-300,z:-1300},{x:-350,z:-1306}],pavilion:{x:-350,z:-1306,w:12,d:9},dam:{from:18,to:58,scale:1.06}};function yr(){const t=Co,e=[{...t.parking,w:t.parking.w+8,d:t.parking.d+8},{...t.pavilion,w:t.pavilion.w+6,d:t.pavilion.d+6}];for(let o=1;o<t.trail.length;o++){const n=t.trail[o-1],a=t.trail[o];e.push({x:(n.x+a.x)/2,z:(n.z+a.z)/2,w:Math.abs(n.x-a.x)+8,d:Math.abs(n.z-a.z)+8})}for(const o of ms())e.push({x:o.x,z:o.z,w:14,d:14});return e}function ms(){const{from:t,to:e,scale:o}=Co.dam,n=[];for(let a=t;a<=e;a+=5){const s=a*Math.PI/180;n.push({x:-416+198.5*o*Math.cos(s),z:-1490+175*o*Math.sin(s),yaw:Math.atan2(198.5*Math.sin(s),-175*Math.cos(s))+Math.PI/2})}return n}function kc(){const t=Co,e=t.pavilion,o=[{x:t.sign.x,z:t.sign.z,w:6,d:1}];for(const n of[-1,1])for(const a of[-1,1])o.push({x:e.x+n*(e.w/2-.5),z:e.z+a*(e.d/2-.5),w:.5,d:.5});return o}const us=Object.values(fs);function ps(t){return{track:{x:t.x,z:t.z,w:175,d:65},bleachers:[{x:t.x,z:t.z+40,w:100,d:12},{x:t.x,z:t.z-40,w:70,d:10}],scoreboard:{x:t.x+96,z:t.z,w:2,d:16}}}function zc(t){const e=t.blocks.map(({x:o,z:n,w:a,d:s})=>({x:o,z:n,w:a,d:s}));if(t.stadium){const o=ps(t.stadium);e.push(...o.bleachers,{x:o.scoreboard.x,z:o.scoreboard.z-6,w:.8,d:.8},{x:o.scoreboard.x,z:o.scoreboard.z+6,w:.8,d:.8});for(const n of[-1,1])for(const a of[-1,1])e.push({x:t.stadium.x+n*70,z:t.stadium.z+a*46,w:.7,d:.7})}for(const o of t.grounds??[])if(o.kind==="plane")e.push({x:o.x,z:o.z,w:2.2,d:7},{x:o.x,z:o.z,w:11,d:1.4});else if(o.kind==="tower")e.push({x:o.x,z:o.z,w:o.w,d:o.d});else if(o.kind==="pavilion")for(const n of[-1,1])for(const a of[-1,1])e.push({x:o.x+n*(o.w/2-.5),z:o.z+a*(o.d/2-.5),w:.5,d:.5});else o.kind==="playground"&&e.push({x:o.x,z:o.z,w:Math.min(10,o.w-8),d:Math.min(6,o.d-8)});return e.push({x:t.sign.x,z:t.sign.z,w:t.sign.yaw?1:6,d:t.sign.yaw?6:1}),e}function Mr(t,e,o){let n=!1;for(let a=0,s=t.length-1;a<t.length;s=a++){const i=t[a],r=t[s];i.z>o!=r.z>o&&e<(r.x-i.x)*(o-i.z)/(r.z-i.z)+i.x&&(n=!n)}return n}function Sc(t,e){for(const o of us)if(o.safe!==!1&&Mr(o.safeZone,t,e))return o;return null}function Rc(t,e,o=0){return us.some(n=>t>n.lot.x0-o&&t<n.lot.x1+o&&e>n.lot.z0-o&&e<n.lot.z1+o)||yr().some(n=>Math.abs(n.x-t)<n.w/2+o&&Math.abs(n.z-e)<n.d/2+o)}const Pc={commons:[{id:"hoops",x:-7.5,z:-11,service:"Take free throws"},{id:"swim",x:7.5,z:.4,service:"Swim laps in the pool"},{id:"board",x:-13.6,z:9,service:"Read the community events board"}],tigerGym:[{id:"hoops",x:0,z:-8.4,service:"Take free throws"}],wolverineGym:[{id:"hoops",x:0,z:-8.4,service:"Take free throws"}],library:[{id:"read",x:-9,z:-7,service:"Read a chapter in the reading room"},{id:"kids",x:9,z:-7,service:"Join story time in the kids' corner"}],amazeum:[{id:"puzzle",x:-9,z:-3.6,service:"Solve the water table puzzle"},{id:"climb",x:9,z:-3.6,service:"Climb the tree canopy net"}],thaden:[{id:"flightsim",x:8,z:-5,service:"Try the flight-sim kiosk"}]},Cc={commons:[[1.4,13.6,-16.2,-.6]],amazeum:[[-12.5,-5.5,-10,-5.2],[5.5,12.5,-12,-5.2]]},fa=-2200,Zt=1980,Uo={hydrant:{keep:.85,lift:.15,clank:1},mailbox:{keep:.9,lift:.15,clank:.7},post:{keep:.91,lift:.08,clank:.8},marker:{keep:.91,lift:.09,clank:.45},sign:{keep:.92,lift:.05,clank:.6},delineator:{keep:.92,lift:.07,clank:.4}},we=Object.freeze({breakSpeed:5,brushSpeed:1.5,restoreDistance:150,maxRadius:.45,maxHeight:6.5,fallSeconds:.42,fallAngle:Math.PI/2*.96,slide:.7}),Fe=Object.freeze({offCentre:.4,ahead:.3,minSpeed:1.5,push:1,pushShare:.45,pushMax:4.5,keep:.96,turnAway:.45});function _c(t,e,o,n,a,s,i){const r=Math.sin(t.yaw),l=Math.cos(t.yaw),d=e-t.x,h=o-t.z,c=d*r+h*l,f=d*l-h*r;if(c<t.halfLength*Fe.ahead||Math.abs(f)<t.halfWidth*Fe.offCentre||Math.abs(f)>t.halfWidth+n+.25||s<Fe.minSpeed)return null;const m=f>0?-1:1,u=t.vx*r+t.vz*l,g=t.vx*l-t.vz*r,p=Math.min(Fe.pushMax,Fe.push+s*Fe.pushShare),v=m*Math.max(g*m,p),x=Math.max(0,u)*Math.pow(Fe.keep,i*60),b=a*m<0?m*Fe.turnAway:a;return{vx:x*r+v*l,vz:x*l-v*r,spin:b}}const ze=8,kr=(t,e)=>Math.floor(t/ze)*65536+Math.floor(e/ze);class zr{pieces=[];cells=new Map;fallen=new Set;listeners=new Set;view=null;physics=null;open=null;last=-1;breaks=0;restores=0;get count(){return this.pieces.length}get down(){return this.fallen.size}begin(e,o,n,a,s,i){if(this.open&&this.end(),!(s>0&&s<=we.maxRadius&&i>0&&i<=we.maxHeight)||![o,a,n].every(Number.isFinite))return-1;const r={id:this.pieces.length,kind:e,x:o,z:n,y:a,radius:s,height:i,parts:[],broken:!1,fall:0,dirX:0,dirZ:1,spin:0,posed:0};this.pieces.push(r);const l=kr(o,n),d=this.cells.get(l);return d?d.push(r):this.cells.set(l,[r]),this.open=r,r.id}part(e,o,n,a){const s=this.pieces[e];s&&s===this.open&&s.parts.push({x:o,y:n,z:a})}openPart(e,o,n){this.open&&this.open.parts.push({x:e,y:o,z:n})}end(){this.open=null}attachView(e){this.view=e}attachPhysics(e){this.physics=e;for(const o of this.fallen)o.parts.length&&e.setBreakableSolids(o.parts,!1);return()=>{this.physics===e&&(this.physics=null)}}onBreak(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}strike(e,o){if(!this.pieces.length)return 1;const n=Math.hypot(e.vx,e.vz);if(n<we.brushSpeed)return 1;const a=Math.sin(e.yaw),s=Math.cos(e.yaw),i=Math.hypot(e.halfWidth,e.halfLength)+we.maxRadius+n*o*2+.1;let r=1;for(let l=Math.floor((e.x-i)/ze);l<=Math.floor((e.x+i)/ze);l++)for(let d=Math.floor((e.z-i)/ze);d<=Math.floor((e.z+i)/ze);d++)for(const h of this.cells.get(l*65536+d)??[]){if(h.broken)continue;const c=h.x-e.x,f=h.z-e.z,m=c*a+f*s,u=c*s-f*a,g=h.radius+n*o*2+.04;if(Math.abs(m)>e.halfLength+g||Math.abs(u)>e.halfWidth+g)continue;const p=Math.max(-e.halfLength,Math.min(e.halfLength,m)),v=Math.max(-e.halfWidth,Math.min(e.halfWidth,u));let x=m-p,b=u-v;const w=Math.hypot(x,b);if(w>1e-4)x/=w,b/=w;else{const S=Math.hypot(m,u)||1;x=m/S,b=u/S}const M=x*a+b*s,z=x*s-b*a,y=e.vx*M+e.vz*z,k=h.parts.length>0;y<(k?we.breakSpeed:we.brushSpeed)||(this.knock(h,e.vx/n,e.vz/n,y),r=Math.min(r,k?Uo[h.kind].keep:.97))}return r}knock(e,o,n,a){e.broken=!0,e.fall=0,e.dirX=o,e.dirZ=n,e.spin=((e.id*2654435761>>>0)/4294967296-.5)*.7,this.fallen.add(e),this.breaks++,e.parts.length&&this.physics?.setBreakableSolids(e.parts,!1),this.pose(e,.001);const s={id:e.id,kind:e.kind,x:e.x,y:e.y+Math.min(.6,e.height*.3),z:e.z,dirX:o,dirZ:n,speed:a,clank:Uo[e.kind].clank};for(const i of this.listeners)i(s)}pose(e,o){e.posed=o;const n=o*o;this.view?.poseBreakable(e.id,{x:e.x,y:e.y,z:e.z,dirX:e.dirX,dirZ:e.dirZ,angle:we.fallAngle*n,slide:we.slide*Math.sin(o*Math.PI/2),lift:Uo[e.kind].lift*n,spin:e.spin*o})}restore(e){e.broken=!1,e.fall=e.posed=0,this.fallen.delete(e),this.restores++,e.parts.length&&this.physics?.setBreakableSolids(e.parts,!0),this.view?.poseBreakable(e.id,null)}restoreAll(){for(const e of[...this.fallen])this.restore(e)}frame(e,o,n,a){if(!this.fallen.size){this.last=a;return}const s=this.last<0?0:Math.max(0,Math.min(.1,a-this.last));this.last=a;const i=we.restoreDistance**2;for(const r of[...this.fallen]){if(r.fall<1){r.fall=Math.min(1,r.fall+s/we.fallSeconds),r.fall!==r.posed&&this.pose(r,r.fall);continue}(r.x-e)**2+(r.z-o)**2>i&&!this.onScreen(r,n)&&this.restore(r)}}onScreen(e,o){if(!o)return!1;const n=o.matrixWorld.elements,a=e.x-n[12],s=e.y+e.height/2-n[13],i=e.z-n[14],r=-(a*n[8]+s*n[9]+i*n[10]);return r<=0?!1:r/Math.hypot(a,s,i)>.55}stats(){return{pieces:this.pieces.length,down:this.fallen.size,breaks:this.breaks,restores:this.restores}}near(e,o,n=30){const a=[];for(let s=Math.floor((e-n)/ze);s<=Math.floor((e+n)/ze);s++)for(let i=Math.floor((o-n)/ze);i<=Math.floor((o+n)/ze);i++)for(const r of this.cells.get(s*65536+i)??[]){const l=Math.hypot(r.x-e,r.z-o);l<=n&&a.push({id:r.id,kind:r.kind,x:r.x,z:r.z,y:r.y,solid:r.parts.length>0,down:r.broken,distance:l})}return a.sort((s,i)=>s.distance-i.distance)}}const tt=new zr;typeof location<"u"&&new URLSearchParams(location.search).has("verify")&&(globalThis.__breakaway=tt);const vn={rungs:{x:-417.31,z:-1326.34},exit:{x:-416.79,z:-1326.34,yaw:Math.PI/2},deckHeight:.407},Ac={x:-416,z:-1321.786,w:2.57,d:15.548,bottom:.12,top:vn.deckHeight,posts:[-1.19,1.19].flatMap(t=>[-2.3,-6.1,-9.9,-14].map(e=>({x:-416+t,z:-1314+e,w:.21,d:.21,bottom:-1.66,top:.767})))};function Sr(t){const e=[-1,1].map(o=>t.map(({x:n,z:a,halfWidth:s},i)=>{const r=t[Math.max(0,i-1)],l=t[Math.min(i+1,t.length-1)],d=l.x-r.x,h=l.z-r.z,c=s*o/Math.hypot(d,h);return{x:n-h*c,z:a+d*c}}));return[...e[0],...e[1].reverse()]}const ma=[{x:-1036,z:1013,halfWidth:.25},{x:-1050,z:1022,halfWidth:2.4},{x:-1065,z:1029,halfWidth:2.8},{x:-1080,z:1041,halfWidth:3.1},{x:-1098,z:1053,halfWidth:2.3},{x:-1115,z:1059,halfWidth:3.2},{x:-1133,z:1064,halfWidth:2.7},{x:-1146,z:1072,halfWidth:.25}],ua=[6186.8,6197.99].map(t=>({rungs:{x:7063.6,z:t},exit:{x:7064.38,z:t,yaw:Math.PI/2}})),Rr=.152,pa=[-413,-397].map(t=>({rungs:{x:1720,z:t},exit:{x:1720.82,z:t,yaw:Math.PI/2},deckHeight:Rr})),ue={northLake:{id:"northLake",name:"Lake Bella Vista",surface:.195,minDepth:.24,maxDepth:10.74,shape:{kind:"ellipse",x:-416,z:-1490,radiusX:198.5,radiusZ:175},exits:[vn.exit,{x:-416,z:-1314,yaw:Math.PI}],ladders:[vn]},museumPond:{id:"museumPond",name:"Crystal Bridges Pond",surface:.207,minDepth:.18,maxDepth:4.4,shape:{kind:"ellipse",x:329,z:-751,radiusX:156.5,radiusZ:108.5},exits:[{x:206,z:-657,yaw:Math.PI}]},colerCreek:{id:"colerCreek",name:"Coler Creek",surface:-.035,minDepth:.1,maxDepth:.65,shape:{kind:"ribbon",points:ma,banks:Sr(ma)}},memorialPool:{id:"memorialPool",name:"Memorial Park Pool",surface:.12,minDepth:1.2,maxDepth:1.95,shape:{kind:"rect",x:1700,z:-405,halfWidth:20,halfDepth:13},exits:[...pa.map(t=>t.exit),{x:1700,z:-419.1,yaw:Math.PI}],ladders:pa},commonsPool:{id:"commonsPool",name:"Community Center Pool",surface:.125,minDepth:1.6,maxDepth:1.85,room:"commons",shape:{kind:"rect",x:7057.5,z:6191.6,halfWidth:6.1,halfDepth:7.8},exits:[...ua.map(t=>t.exit),{x:7057.5,z:6200.4,yaw:0}],ladders:ua}},Pr=[ue.northLake,ue.museumPond,ue.colerCreek,ue.memorialPool];function he(t,e,o){const n=t.shape;if(n.kind==="ellipse")return(1-Math.hypot((e-n.x)/n.radiusX,(o-n.z)/n.radiusZ))*Math.min(n.radiusX,n.radiusZ);if(n.kind==="rect")return Math.min(n.halfWidth-Math.abs(e-n.x),n.halfDepth-Math.abs(o-n.z));if(e<-1152||e>-1030||o<1006||o>1079)return-Math.hypot(Math.max(0,-1152-e,e+1030),Math.max(0,1006-o,o-1079))-3;const a=n.banks;let s=!1,i=1/0;for(let r=0,l=a.length-1;r<a.length;l=r++){const d=a[l],h=a[r],c=h.x-d.x,f=h.z-d.z,m=oe(((e-d.x)*c+(o-d.z)*f)/(c*c+f*f),0,1);i=Math.min(i,(e-d.x-c*m)**2+(o-d.z-f*m)**2),d.z>o!=h.z>o&&e<d.x+(o-d.z)*c/f&&(s=!s)}return Math.sqrt(i)*(s?1:-1)}function ga(t,e,o){return o?o==="commons"&&he(ue.commonsPool,t,e)>0?ue.commonsPool:void 0:Pr.find(n=>he(n,t,e)>0)}function Ce(t,e,o){const n=he(t,e,o);if(t.id==="northLake")return t.surface-(.24+10.5*oe(n/(175*.43),0,1)**.87);const a=t.id==="museumPond"?36:t.id==="colerCreek"?2.5:6,s=t.minDepth+(t.maxDepth-t.minDepth)*oe(n/a,0,1);return t.surface-s}const ye=(t,e,o,n,a,s,i)=>{const r=Ce(ue[t],o,n)-.12;return{kind:e,x:o,z:n,w:a,d:s,bottom:r,top:r+i}},gs={northLake:[ye("northLake","rock",-426.4,-1332.1,2.3,2.15,1.13),ye("northLake","rock",-429.1,-1340.7,3.07,2.46,1.44),ye("northLake","rock",-406.4,-1341,2.1,2.7,1.09),ye("northLake","log",-407.8,-1327.9,1.18,5.4,.79),ye("northLake","rock",-436.7,-1358.3,3.52,2.93,1.98),ye("northLake","rock",-403.7,-1352.6,2.7,2.3,1.49)],museumPond:[ye("museumPond","rock",316.4,-649.2,2.05,2.39,.57),ye("museumPond","rock",306.7,-651.2,2.82,2.42,.75),ye("museumPond","log",289.8,-652.5,.59,3.8,.61),ye("museumPond","rock",256.5,-664.6,1.69,1.57,.76)]};function Cr(t,e=64){const o=t.shape;if(o.kind==="ribbon")return o.banks;if(o.kind==="rect"){const{x:n,z:a,halfWidth:s,halfDepth:i}=o;return[{x:n-s,z:a-i},{x:n+s,z:a-i},{x:n+s,z:a+i},{x:n-s,z:a+i}]}return Array.from({length:e},(n,a)=>{const s=a/e*Math.PI*2;return{x:o.x+Math.cos(s)*o.radiusX,z:o.z+Math.sin(s)*o.radiusZ}})}const xn=256,Wt=Math.PI*2;function _r(t=44,e=911){let o=e>>>0;const n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,a=[],s=new Set;for(let i=0;a.length<t&&i<4e3;i++){const r=2+n()**1.35*30,d=.62+(n()<.8?(n()-.5)*1.9:(n()-.5)*Wt),h=Math.round(Math.cos(d)*r),c=Math.round(Math.sin(d)*r),f=`${h},${c}`;if(h===0&&c===0||s.has(f)||s.has(`${-h},${-c}`))continue;s.add(f);const m=Math.hypot(h,c);a.push({kx:h,ky:c,amplitude:m**-1.55*(.75+n()*.5),phase:n()*Wt})}return a}function va(t,e,o){let n=o>>>0;const a=()=>(n=Math.imul(n,22695477)+1>>>0)/4294967296,s=Array.from({length:e*e},()=>[a(),a()]),i=new Float32Array(t*t);for(let r=0;r<t;r++)for(let l=0;l<t;l++){const d=(l+.5)/t*e,h=(r+.5)/t*e,c=Math.floor(d),f=Math.floor(h);let m=9,u=9;for(let g=-1;g<=1;g++)for(let p=-1;p<=1;p++){const v=c+p,x=f+g,b=s[(x+e)%e*e+(v+e)%e],w=Math.hypot(v+b[0]-d,x+b[1]-h);w<m?(u=m,m=w):w<u&&(u=w)}i[r*t+l]=u-m}return i}function Ar(t=xn){const e=_r(),o=new Float32Array(t*t),n=new Float32Array(t*t),a=new Float32Array(t*t),s=(f,m)=>{const u=new Float32Array(t),g=new Float32Array(t);for(let p=0;p<t;p++){const v=Wt*f*p/t+m;u[p]=Math.sin(v),g[p]=Math.cos(v)}return{s:u,c:g}};for(const{kx:f,ky:m,amplitude:u,phase:g}of e){const p=s(f,g),v=s(m,0);for(let x=0;x<t;x++){const b=v.s[x],w=v.c[x];for(let M=0;M<t;M++){const z=p.s[M]*w+p.c[M]*b,y=p.c[M]*w-p.s[M]*b,k=x*t+M;a[k]+=u*z,o[k]+=u*Wt*f*y,n[k]+=u*Wt*m*y}}}let i=0,r=1/0,l=-1/0;for(let f=0;f<t*t;f++)i=Math.max(i,Math.abs(o[f]),Math.abs(n[f])),r=Math.min(r,a[f]),l=Math.max(l,a[f]);const d=va(t,9,4021),h=va(t,23,77),c=new Uint8Array(t*t*4);for(let f=0;f<t*t;f++){const m=Math.max(0,1-d[f]/.16)**2*.72+Math.max(0,1-h[f]/.12)**2*.45;c[f*4]=Math.round(127.5+127.5*o[f]/i),c[f*4+1]=Math.round(127.5+127.5*n[f]/i),c[f*4+2]=Math.round(255*Math.min(1,m)),c[f*4+3]=Math.round(255*(a[f]-r)/(l-r))}return{bytes:c,slopeScale:i}}let Kt;function Tr(){if(Kt)return Kt;const{bytes:t,slopeScale:e}=Ar(),o=new $t(t,xn,xn,Ua);return o.name="Water detail (slopes, foam web, height)",o.wrapS=o.wrapT=Ke,o.magFilter=Vt,o.minFilter=En,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,Kt={texture:o,slopeScale:e},Kt}const bn=Math.PI*2;function Er(){return{xyz:[],data:[],tint:[],indices:[]}}function In(t){const e=t.shape;return e.kind==="ribbon"?e.points[0]:e}function Te(t,e,o,n,a,s){const i=In(e);o+=i.x,a+=i.z;const r=t.xyz.length/3;return t.xyz.push(o-i.x,n,a-i.z),t.data.push(Math.max(0,he(e,o,a)),e.surface-Ce(e,o,a)),t.tint.push(s?.r??0,s?.g??0,s?.b??0,s?1:0),r}function Lr(t,e,o,n,a,s){const i=e.shape;if(i.kind!=="ellipse")return;Te(t,e,0,o?Ce(e,i.x,i.z):e.surface,0);const r=o?n+1:n;for(let l=1;l<=r;l++){const d=l>n,h=d?1.008:s?.[l-1]??l/n;for(let c=0;c<a;c++){const f=bn*c/a,m=h*i.radiusX*Math.cos(f),u=h*i.radiusZ*Math.sin(f);Te(t,e,m,o?d?-.16:Ce(e,m+i.x,u+i.z):e.surface,u);const g=1+(l-1)*a,p=g+c,v=g+(c+1)%a;l===1?t.indices.push(0,v,p):t.indices.push(p,v-a,v,p,p-a,v-a)}}}function Dr(t,e,o){const n=e.shape;if(n.kind!=="rect")return;const{halfWidth:a,halfDepth:s,x:i,z:r}=n,l=o?8:2,d=o?10:2,h=(f,m)=>Ce(e,f+i,m+r);for(let f=0;f<=d;f++)for(let m=0;m<=l;m++){const u=a*(2*m/l-1),g=s*(2*f/d-1),p=Te(t,e,u,o?h(u,g):e.surface,g);if(f>0&&m>0){const v=p-l-1;t.indices.push(p,v,v-1,p,v-1,p-1)}}if(!o)return;const c=[[-a,-s],[a,-s],[a,s],[-a,s]];for(let f=0;f<4;f++){const[m,u]=c[f],[g,p]=c[(f+1)%4],v=Te(t,e,m,h(m,u),u),x=Te(t,e,g,h(g,p),p),b=Te(t,e,g,e.surface+.025,p),w=Te(t,e,m,e.surface+.025,u);t.indices.push(v,b,x,v,w,b)}}function Wr(t,e,o){const n=e.shape;if(n.kind!=="ribbon")return;const{points:a,banks:s}=n,i=In(e),r=o?6:4;for(let l=0;l<a.length;l++){const d=s[l],h=s[s.length-1-l];for(let c=0;c<=r;c++){const f=c/r,m=He.lerp(d.x,h.x,f),u=He.lerp(d.z,h.z,f),g=o?Ce(e,m,u):e.surface,p=Te(t,e,m-i.x,g,u-i.z);if(l>0&&c>0){const v=p-r-1;t.indices.push(p,v-1,v,p,p-1,v-1)}}}}function xa(t,e,o,n,a){const s=o.getAttribute("position"),i=t.xyz.length/3,r=new N;for(let l=0;l<s.count;l++)r.fromBufferAttribute(s,l).applyMatrix4(n),Te(t,e,r.x,r.y,r.z,a);if(o.index)for(let l=0;l<o.index.count;l++)t.indices.push(i+o.index.getX(l));else for(let l=0;l<s.count;l++)t.indices.push(i+l)}function Ir(t,e,o){if(e.shape.kind==="rect")return;const n=In(e),a=new So,s=new rn(.5,0),i=new at(.48,.57,1,o?5:7).rotateX(Math.PI/2),r=new Pe;r.setAttribute("position",new ee([-.1,0,0,.1,0,0,-.03,.42,.07,.1,0,0,.12,.43,.13,-.03,.42,.07,-.03,.42,.07,.12,.43,.13,.28,.91,.18],3));const l=new q(7829098),d=new q(7886650),h=new q(5731140);for(const f of gs[e.id]??[])a.position.set(f.x-n.x,(f.bottom+f.top)/2,f.z-n.z),a.scale.set(f.w,f.top-f.bottom,f.d),a.rotation.set(0,0,0),a.updateMatrix(),xa(t,e,f.kind==="rock"?s:i,a.matrix,f.kind==="rock"?l:d);const c=e.id==="northLake"?[[-426,-1327],[-407,-1327],[-432,-1350],[-402,-1345],[-445,-1362],[-394,-1370]]:e.id==="museumPond"?[[309,-648],[283,-653],[256,-663],[355,-650],[416,-674]]:[[-1052,1021],[-1080,1042],[-1117,1058],[-1135,1064]];for(const[f,m]of c)for(let u=0;u<(o?6:10);u++){const g=u*2.39996,p=.32+u%3*.31,v=f+Math.cos(g)*p,x=m+Math.sin(g)*p;if(he(e,v,x)<.4)continue;const b=e.id==="colerCreek"?.18+u%3*.05:.36+u%4*.081;a.position.set(v-n.x,Ce(e,v,x)-.018,x-n.z),a.scale.set(b,b,b*.72),a.rotation.set(0,g,0),a.updateMatrix(),xa(t,e,r,a.matrix,h)}s.dispose(),i.dispose(),r.dispose()}const Br=[.82,1];function Fr(t,e,o,n=!1){const a=Er(),s=!e&&o&&n&&t.id==="museumPond"?Br:void 0;t.shape.kind==="ellipse"?Lr(a,t,e,s?.length??(e?o?9:17:o?6:11),64,s):t.shape.kind==="rect"?Dr(a,t,e):Wr(a,t,e),e&&Ir(a,t,o);const i=new Pe;return i.setAttribute("position",new ee(a.xyz,3)),i.setAttribute("waterData",new ee(a.data,2)),i.setAttribute("bedColor",new ee(a.tint,4)),i.setIndex(a.indices),i.computeBoundingSphere(),!e&&i.boundingSphere&&(i.boundingSphere.radius+=.12),i}const Ae=64;function vs(){const t=new Uint8Array(Ae*Ae*4);let e=296142;for(let n=0;n<Ae;n++)for(let a=0;a<Ae;a++){e=Math.imul(e,1664525)+1013904223>>>0;const s=a/Ae*bn,i=n/Ae*bn,r=(n*Ae+a)*4,l=Math.sin(s*5+Math.sin(i*4))*Math.sin(i*7+Math.sin(s*3)),d=Math.sin(s*3-i*4+.72*Math.sin(i*3)),h=Math.sin(s*2+.82*Math.sin(i*3))+Math.cos(i*3+.64*Math.sin(s));t[r]=(d*.22+.67)*255,t[r+1]=Math.max(0,l)**3*(132+(e>>>25)),t[r+2]=Math.max(0,1-Math.abs(h+.14*Math.sin(s*3-i*4)))**5*255,t[r+3]=255}const o=new $t(t,Ae,Ae,Ua);return o.wrapS=o.wrapT=Ke,o.magFilter=Vt,o.minFilter=Ln,o.generateMipmaps=!0,o.needsUpdate=!0,o}const uo=6,wn=`
  varying vec3 world;
  varying vec2 basin;
  varying vec4 decoration;
  uniform sampler2D pattern;
  uniform float time;
  uniform float daylight;
  uniform vec3 sunDirection, sunColor;
  uniform float wet;
  uniform float level;
  uniform float kind;
  uniform vec2 lane;
  const vec2 waveA = vec2(.29,.19);
  const vec2 waveB = vec2(-.22,.48);
  float phaseA() { return dot(world.xz,waveA)+time*1.55; }
  float phaseB() { return dot(world.xz,waveB)-time*1.25; }
`,Nr=`
  uniform vec4 ripples[${uo}];
  uniform float activeRipples;
  float wake() {
    float waves=0.0;
    if (activeRipples>.5) {
      for (int i = 0; i < ${uo}; ++i) {
        vec4 wave=ripples[ i ];
        float seconds=time-wave.z;
        if (wave.w>.0 && seconds>=0.0 && seconds<2.1) {
          vec2 delta=world.xz-wave.xy;
          float distance2=dot(delta,delta);
          if (distance2<49.0) {
            float phase=sqrt(distance2)-seconds*1.86;
            float band=1.0-smoothstep(.05,.65,abs(phase));
            waves+=band*(.55+.45*cos(phase*17.0))*(1.0-seconds*.475)*wave.w;
          }
        }
      }
    }
    return min(waves,1.0);
  }
`,Ur=`
  float sand=1.0-smoothstep(.27,3.8,basin.y);
  bool beneath=cameraPosition.y<level-.12;
  vec2 materialUv=world.xz*vec2(.41,.48);
  vec3 chips=texture2D(pattern,materialUv).rgb;
  vec3 color=mix(vec3(.090,.109,.085),vec3(.39,.31,.195),sand);
  color=mix(color,vec3(.23,.229,.195),chips.g*(.4+.37*sand));
  if (kind>2.5) {
    vec2 grid=fract(world.xz*2.4);
    float grout=min(min(grid.x,1.0-grid.x),min(grid.y,1.0-grid.y));
    float tile=smoothstep(.014,.038,grout);
    color=mix(vec3(.32,.43,.43),vec3(.52,.70,.67)*(.89+chips.r*.21),tile);
    float line=abs(mod(world.x-lane.x+lane.y*.5,lane.y)-lane.y*.5);
    if (world.y<level-.67) color=mix(vec3(.045,.13,.20),color,smoothstep(.047,.063,line));
  }
  color=mix(color,decoration.rgb,decoration.a);
  float light=.18+daylight*(.57+.22*sand)*(1.0-.28*wet);
  if (beneath || kind>2.5) {
    vec2 lightUv=world.xz*.127+vec2(time*.085,-time*.041)+vec2(.14,-.09)*basin.y;
    float bands=texture2D(pattern,lightUv).b;
    light+=bands*daylight*(1.0-.76*wet)*.39/(1.0+basin.y*.15);
  }
  vec3 absorbed=mix(vec3(.50,.75,.76),vec3(.13,.36,.41),clamp(basin.y*.075,0.0,1.0));
  color*=mix(vec3(1.0),absorbed,beneath?.41:.17)*light*(.84+.24*chips.r);
  gl_FragColor=vec4(color,1.0);
`;function Or(t){return`
    vec3 incident=normalize(cameraPosition-world);
    bool beneath=cameraPosition.y<level-.09;
    float falloff=clamp(basin.x*.38,0.0,1.0);
    float swell=cos(phaseA());
    vec2 slope=waveA*swell*.064;
    ${t?"":"slope+=waveB*cos(phaseB())*.033 + vec2(.012,.009)*sin(dot(world.xz,vec2(1.78,-1.37))-time*2.15)*(1.0+wet);"}
    slope*=falloff;
    if (kind>1.5) slope*=.44;
    float incidence=clamp(abs(incident.y-dot(slope,incident.xz)),0.0,1.0);
    float grazing=1.0-incidence;
    float g2=grazing*grazing;
    float fresnel=.035+.965*g2*g2*grazing;
    float depth=clamp(basin.y/(kind>2.5?2.4:kind>1.5?1.1:5.9),0.0,1.0);
    vec3 sky=mix(vec3(.027,.061,.105),vec3(.48,.63,.67),daylight);
    float shoreSilhouette=${t?".63+.28*swell":"texture2D(pattern,world.xz*.035+incident.xz*(3.1+basin.y*.05)+slope*17.0).r"};
    sky*=mix(.67+.37*shoreSilhouette,1.0,smoothstep(.02,.33,incidence));
    if (kind>2.5) {
      float roof=abs(fract((world.z+incident.z*5.2+slope.y*12.0)*.208)-.5)*2.0;
      sky=mix(vec3(.12,.21,.23),vec3(.73,.81,.72),smoothstep(.86,1.0,roof)*.57)*daylight;
    }
    vec2 bent=world.xz+(slope+incident.xz*.052)*(1.0+min(basin.y,6.0)*2.7);
    float floorBand=texture2D(pattern,bent*.139+vec2(time*.074,-time*.033)).b;
    vec3 shallow=kind>2.5?vec3(.08,.34,.36):vec3(.087,.235,.185);
    vec3 tint=mix(shallow,vec3(.015,.073,.092),depth);
    tint*=.29+.71*daylight;
    tint+=floorBand*(1.0-depth)*daylight*vec3(.040,.079,.058);
    vec3 rgb=mix(tint,sky,fresnel*.85);
    // A sharp solar reflection, not a painted highlight: the wave slope tilts
    // the mirror so the glint breaks into the same sparkle a real pond shows.
    vec3 reflected=reflect(-incident,normalize(vec3(-slope.x,1.0,-slope.y)));
    float glint=pow(max(dot(reflected,sunDirection),0.0),8.0);
    rgb+=sunColor*glint*daylight*(1.0-.55*wet)*3.0;
    float wash=(1.0-smoothstep(.08,1.03,basin.x))*(.55+.45*swell);
    if(kind>2.5) wash*=.15;
    float rings=wake();
    rgb=mix(rgb,vec3(.43,.61,.56)*(.3+.7*daylight),wash*.34+rings*.42);
    float opacity=min(.97,.12+.52*depth+fresnel*.61+wash*.15+rings*.24);
    if (beneath) {
      rgb=mix(vec3(.025,.105,.129),sky,incidence*.71)*(.27+.73*daylight);
      opacity=mix(.86,.17,incidence);
    }
    gl_FragColor=vec4(rgb,opacity);`}const xs=`
  varying vec2 bands;
  varying vec3 base;
  varying float effect;
`,Gr=`
    attribute vec2 waterData;
    uniform float time;
    uniform float daylight;
    uniform float wet;
    ${xs}
    #include <fog_pars_vertex>
    void main() {
      vec3 local=position;
      vec3 world=(modelMatrix*vec4(position,1.0)).xyz;
      float wave=sin(dot(world.xz,vec2(.29,.19))+time*1.55);
      local.y+=wave*.044*clamp(waterData.x*.09143,0.0,1.0);
      vec3 eye=normalize(cameraPosition-world);
      float g=1.0-clamp(eye.y,0.0,1.0);
      float reflection=.035+.965*g*g*g*g*g;
      float depth=clamp(waterData.y/5.9,0.0,1.0);
      vec3 tint=mix(vec3(.087,.235,.185),vec3(.015,.073,.092),depth)*(.29+.71*daylight);
      vec3 sky=mix(vec3(.027,.061,.105),vec3(.48,.63,.67),daylight)*(.75+.11*wave);
      float sand=1.0-smoothstep(.22,3.8,waterData.y);
      vec3 bed=mix(vec3(.090,.109,.085),vec3(.35,.31,.205),sand);
      bed*=.18+daylight*(.57+.22*sand)*(1.0-.28*wet);
      vec3 surface=mix(tint,sky,reflection*.85);
      base=mix(bed,surface,min(.93,.12+.52*depth+reflection*.61));
      bands=(world.xz+eye.xz*(.22+waterData.y*.17))*.139+vec2(time*.074,-time*.033);
      effect=(1.0-depth)*daylight*(1.0-.55*wet);
      vec4 mvPosition=modelViewMatrix*vec4(local,1.0);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`,$r=`
    uniform sampler2D pattern;
    ${xs}
    #include <fog_pars_fragment>
    void main() {
      vec2 patternLight=texture2D(pattern,bands).rb;
      gl_FragColor=vec4(base*(.94+.12*patternLight.x)+patternLight.y*effect*vec3(.040,.079,.058),1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`;let po;function Tc(t,e,o,n,a=!1){po??=vs();const s=t.id==="northLake"?0:t.id==="museumPond"?1:t.id==="colerCreek"?2:3,i=!e&&o&&a&&t.id==="museumPond",r=t.id==="memorialPool"&&t.shape.kind==="rect"?new Pt(t.shape.x-t.shape.halfWidth,t.shape.halfWidth/3):new Pt(7052.62,2.44),l=new Rt({uniforms:{...Tn.clone(Ga.fog),time:{value:0},daylight:{value:1},wet:{value:0},level:{value:t.surface},kind:{value:s},lane:{value:r},pattern:{value:po},ripples:n.entries,activeRipples:n.active,sunDirection:pe.direction,sunColor:pe.color},fog:!0,side:i||e&&t.shape.kind!=="rect"?Oa:lt,transparent:!e&&!i,depthWrite:e||i,forceSinglePass:!0,vertexShader:i?Gr:`
      attribute vec2 waterData;
      attribute vec4 bedColor;
      ${wn}
      #include <fog_pars_vertex>
      void main() {
        vec3 local=position;
        world=(modelMatrix*vec4(position,1.0)).xyz;
        basin=waterData;
        decoration=bedColor;
        ${e?"":`float amplitude=kind>2.5?.028:kind>1.5?.36:kind>.5?.61:1.0;
          local.y+=amplitude*clamp(basin.x*.09143,0.0,1.0)*(.062*sin(phaseA())+.035*sin(phaseB()));`}
        vec4 mvPosition=modelViewMatrix*vec4(local,1.0);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:i?$r:`
      ${wn}
      ${e?"":Nr}
      #include <fog_pars_fragment>
      void main() {
        ${e?Ur:Or(o)}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return e?l.name=`${t.name} / illuminated bed`:l.name=`${t.name} / reflective surface`,l}function Vr(t){return typeof t=="number"?Number.isFinite(t)?Math.max(0,Math.min(3,Math.round(t))):0:t==="medium"?1:t==="high"?2:t==="ultra"?3:0}function Ec(t=globalThis.location?.search??""){const e=new URLSearchParams(t).get("water");return e===null?null:Vr(e)}const Oo=new Set,ba={level:0,probe:null,set(t,e){this.level=t,this.probe=e;for(const o of Oo)o(t,e)},listen(t){return Oo.add(t),()=>Oo.delete(t)}},jr={0:{gain:1,foam:.5,absorb:new N(.74,.26,.36),scatter:new N(.0042,.0118,.0082),swell:1},1:{gain:.72,foam:.4,absorb:new N(.82,.31,.42),scatter:new N(.005,.0128,.0072),swell:.7},2:{gain:.62,foam:.45,absorb:new N(.34,.12,.15),scatter:new N(.0046,.009,.0066),swell:.55},3:{gain:.3,foam:.05,absorb:new N(.3,.055,.042),scatter:new N(.0045,.026,.036),swell:.25}},qr=`
  uniform sampler2D detail;
  vec2 rotate2(vec2 v, float c, float s) { return vec2(c*v.x-s*v.y, s*v.x+c*v.y); }
  // Two scrolling layers at different scales and headings, plus a broad
  // third so the 8.7 m and 3 m tiles never line up into a visible grid.
  vec2 detailLayers(vec2 p, float t) {
    vec2 a = texture2D(detail, p*.115 + vec2(.018,.011)*t).rg*2.0-1.0;
    vec2 b = rotate2(texture2D(detail, rotate2(p,.34,.94)*.33 + vec2(-.031,.047)*t).rg*2.0-1.0, .34, -.94);
    vec2 c = rotate2(texture2D(detail, rotate2(p,.81,-.59)*.037 + vec2(.004,.003)*t).rg*2.0-1.0, .81, .59);
    return a*.105 + b*.07 + c*.05;
  }
  float detailWeb(vec2 p) { return texture2D(detail, p).b; }
  float schlick(float cosine) { float g = 1.0-clamp(cosine,0.0,1.0); float g2 = g*g; return .02+.98*g2*g2*g; }
  // GGX lobe for a light of unit radiance, already times N.L.
  float glintLobe(vec3 n, vec3 v, vec3 l, float roughness) {
    vec3 h = normalize(l+v);
    float nh = max(dot(n,h),0.0), a2 = roughness*roughness*roughness*roughness;
    float d = nh*nh*(a2-1.0)+1.0;
    float D = a2/(3.14159*d*d);
    float nl = max(dot(n,l),0.0);
    return D*schlick(max(dot(h,v),0.0))*nl/(4.0*max(dot(n,v),.12)*max(nl,.12));
  }
  // Raindrop rings on a jittered 0.62 m grid, two offset grids for density.
  vec2 rainRings(vec2 p, float t, float amount) {
    vec2 sum = vec2(0.0);
    for (int g = 0; g < 2; g++) {
      vec2 q = p/.62 + float(g)*vec2(.5,.37);
      vec2 cell = floor(q);
      float h = fract(sin(dot(cell,vec2(127.1,311.7)))*43758.5453);
      float h2 = fract(h*17.31+.13);
      vec2 center = cell + .3 + .4*vec2(h, h2);
      float age = fract(t*.95 + h*3.1);
      vec2 delta = q-center;
      float r = length(delta);
      float ring = (r-age*.32)/.045;
      float wave = exp(-ring*ring)*sin(ring*2.4)*(1.0-age);
      sum += delta/max(r,.001)*wave;
    }
    return sum*amount*.22;
  }
`,bs=`
  ${wn}
  ${qr}
  uniform float detailGain, foamAmount, swell;
  uniform vec3 absorb, scatterTint;
  float moonUp() { return clamp((1.0-daylight)/.81,0.0,1.0)*smoothstep(-.02,.12,-sunDirection.y); }
  float sunUp() { return smoothstep(-.035,.07,sunDirection.y); }
`,Hr=`
  uniform vec4 ripples[${uo}];
  uniform float activeRipples;
  // The shipped wake intensity, plus its radial slope for the normal.
  vec3 wakeSlope() {
    vec3 sum = vec3(0.0);
    if (activeRipples>.5) {
      for (int i = 0; i < ${uo}; ++i) {
        vec4 wave=ripples[ i ];
        float seconds=time-wave.z;
        if (wave.w>.0 && seconds>=0.0 && seconds<2.1) {
          vec2 delta=world.xz-wave.xy;
          float distance2=dot(delta,delta);
          if (distance2<49.0) {
            float radius=sqrt(distance2);
            float phase=radius-seconds*1.86;
            float band=1.0-smoothstep(.05,.65,abs(phase));
            float fade=(1.0-seconds*.475)*wave.w;
            sum.z+=band*(.55+.45*cos(phase*17.0))*fade;
            sum.xy+=delta/max(radius,.01)*band*sin(phase*17.0)*fade*.16;
          }
        }
      }
    }
    sum.z=min(sum.z,1.0);
    return sum;
  }
`;function Xr(t){return`
    attribute vec2 waterData;
    attribute vec4 bedColor;
    #ifdef WATER_FLOW
      attribute vec2 flow;
      varying vec2 current;
    #endif
    ${bs}
    #include <fog_pars_vertex>
    void main() {
      vec3 local=position;
      world=(modelMatrix*vec4(position,1.0)).xyz;
      basin=waterData;
      decoration=bedColor;
      #ifdef WATER_FLOW
        current=flow;
      #endif
      ${t?"":`float amplitude=kind>2.5?.028:kind>1.5?.36:kind>.5?.61:1.0;
        local.y+=amplitude*clamp(basin.x*.09143,0.0,1.0)*(.062*sin(phaseA())+.035*sin(phaseB()));`}
      vec4 mvPosition=modelViewMatrix*vec4(local,1.0);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`}const Zr=`
  float sand=1.0-smoothstep(.27,3.8,basin.y);
  bool beneath=cameraPosition.y<level-.12;
  vec2 materialUv=world.xz*vec2(.41,.48);
  vec3 chips=texture2D(pattern,materialUv).rgb;
  vec3 color=mix(vec3(.090,.109,.085),vec3(.39,.31,.195),sand);
  color=mix(color,vec3(.23,.229,.195),chips.g*(.4+.37*sand));
  if (kind>2.5) {
    vec2 grid=fract(world.xz*2.4);
    float grout=min(min(grid.x,1.0-grid.x),min(grid.y,1.0-grid.y));
    float tile=smoothstep(.014,.038,grout);
    color=mix(vec3(.32,.43,.43),vec3(.52,.70,.67)*(.89+chips.r*.21),tile);
    float line=abs(mod(world.x-lane.x+lane.y*.5,lane.y)-lane.y*.5);
    if (world.y<level-.67) color=mix(vec3(.045,.13,.20),color,smoothstep(.047,.063,line));
  }
  if (kind>1.5 && kind<2.5) {
    // Creek: rounded pebbles bedded in olive-brown silt.
    // Each Worley cell is a stone, shaded as a dome from its edge distance,
    // varied in tone, with fine gravel and silt between and a film of algae.
    float edge=detailWeb(world.xz*.75+chips.rg*.06);
    float dome=sqrt(clamp(1.0-edge*1.6,0.0,1.0));
    float tone=texture2D(pattern,world.xz*.31).g;
    vec3 pebbles=mix(vec3(.30,.27,.21),vec3(.47,.43,.35),tone)*(.62+.38*dome);
    vec3 gravel=mix(vec3(.20,.18,.13),vec3(.28,.25,.18),chips.r);
    color=mix(gravel,pebbles,smoothstep(.0,.35,dome)*.85);
    color=mix(color,color*vec3(.78,.92,.70),.35*chips.b);
  }
  color=mix(color,decoration.rgb,decoration.a);
  float light=.06+.12*daylight+daylight*(.57+.22*sand)*(1.0-.28*wet);
  float column=max(level-world.y,0.0);
  // Caustics: the cellular web sampled twice with different drift, focused
  // where the water is shallow and the sun is up.
  vec2 cuv=world.xz*.19;
  float webA=detailWeb(cuv+vec2(time*.021,-time*.013));
  float webB=detailWeb(rotate2(cuv,.6,.8)*1.31-vec2(time*.017,time*.024));
  float caustic=pow(max(webA*webB*2.6,0.0),1.6)*sunUp()*daylight*(1.0-.8*wet)*(kind>1.5&&kind<2.5?.45:1.0);
  if (beneath) {
    vec2 lightUv=world.xz*.127+vec2(time*.085,-time*.041)+vec2(.14,-.09)*basin.y;
    float bands=texture2D(pattern,lightUv).b;
    light+=bands*daylight*(1.0-.76*wet)*.39/(1.0+basin.y*.15);
    vec3 absorbed=mix(vec3(.50,.75,.76),vec3(.13,.36,.41),clamp(basin.y*.075,0.0,1.0));
    color*=absorbed*.41+.59;
    color*=light*(.84+.24*chips.r)*(1.0+caustic*1.4/(1.0+column*.5));
  } else {
    vec3 view=normalize(cameraPosition-world);
    float viewPath=column/max(view.y,.07);
    float sunPath=column/max(sunDirection.y,.3);
    vec3 seen=exp(-absorb*viewPath);
    // The basin rim beyond the waterline is wet shore, not water.
    float submerged=smoothstep(0.0,.4,basin.x);
    vec3 lit=color*light*(.84+.24*chips.r)*(1.0+caustic*2.2*exp(-column*.55)*submerged);
    vec3 under=lit*seen*exp(-absorb*sunPath*.5)+scatterTint*(.04+3.3*daylight*daylight*(1.0-.4*wet))*(1.0-seen);
    color=mix(lit*.72,under,submerged);
  }
  gl_FragColor=vec4(color,1.0);
`,Kr=`
  vec3 eye=cameraPosition-world;
  float range=length(eye);
  vec3 incident=eye/range;
  bool beneath=cameraPosition.y<level-.09;
  float falloff=clamp(basin.x*.38,0.0,1.0);
  vec2 slope=waveA*cos(phaseA())*.064+waveB*cos(phaseB())*.033;
  slope*=falloff*swell;
  float far=mix(1.0,.42,smoothstep(25.0,420.0,range));
  float storm=1.0+.9*wet;
  #ifdef WATER_FLOW
    float speed=length(current);
    float phase0=fract(time*.45), phase1=fract(time*.45+.5);
    // Creek riffles are shorter than lake chop: sample the map at 1.3x.
    vec2 drift0=detailLayers(world.xz*1.3-current*phase0*2.2,time*.35);
    vec2 drift1=detailLayers(world.xz*1.3-current*phase1*2.2+vec2(.43,.71),time*.35);
    float blend=abs(1.0-2.0*phase0);
    slope+=mix(drift0,drift1,blend)*detailGain*(.7+speed*.9)*far*storm;
  #else
    slope+=detailLayers(world.xz,time)*detailGain*far*storm;
  #endif
  vec3 wake=wakeSlope();
  slope+=wake.xy;
  if (wet>.12 && range<34.0) slope+=rainRings(world.xz,time,smoothstep(.12,.7,wet)*(1.0-range/34.0));
  vec3 normal=normalize(vec3(-slope.x,1.0,-slope.y));
  float facing=max(dot(normal,incident),0.0);
  float fresnel=schlick(facing);
  float roughness=clamp(.035+range*.0007+wet*.09,.035,.42);
  vec3 ray=reflect(-incident,normal);
  ray.y=abs(ray.y);
  // Far water mirrors the sky alone: past ~60 m the environment map, the
  // probe and the planar capture only hold distant tree crowns, which read
  // as dark blobs afloat on the lake, cut off from their shore by the thin
  // unreflected bank. The environment is read just above the tree line there.
  // Lake Bella Vista only (kind 0); the pond and creek keep their mirrored banks.
  float mirrorReach=kind<.5?1.0-smoothstep(40.0,90.0,range):1.0;
  vec3 skyRay=normalize(vec3(ray.x,max(ray.y,.11*(1.0-mirrorReach)),ray.z));
  vec3 reflection=reflectedSky(skyRay,roughness);
  #ifdef WATER_PROBE
    vec3 probe=textureLod(probeMap,vec3(probeFlip*ray.x,ray.yz),roughness*probeLod).rgb;
    reflection=mix(reflection,probe,probeWeight*mirrorReach);
  #endif
  #ifdef WATER_PLANAR
    if (planarWeight>0.0) {
      vec4 projected=planarMatrix*vec4(world.x,level,world.z,1.0);
      // Ripples smear the mirror image mostly along the view (vertical
      // streaks on screen), and less so with distance where the fine
      // normals alias. A mip floor keeps small dark features (birds, far
      // foliage) from breaking into speckle at half resolution.
      vec2 ahead=normalize(-incident.xz+vec2(1e-4,0.0));
      vec2 bend=vec2(dot(normal.xz,vec2(ahead.y,-ahead.x))*.45,dot(normal.xz,ahead)*1.6);
      // Clamp rather than fade at the capture's edges: the edge texels are
      // the right content there, while the sky behind them is far brighter.
      vec2 mirror=clamp(projected.xy/projected.w+bend*(.03/(1.0+range*.045)),vec2(.002),vec2(.998));
      float inside=step(0.0,projected.w);
      vec3 captured=texture2D(planarMap,mirror,1.1+roughness*4.0).rgb;
      reflection=mix(reflection,captured,inside*planarWeight*mirrorReach);
    }
  #endif
  // Shore foam laps in and out with a slow travelling swash.
  float lap=.5+.5*sin(time*.82+dot(world.xz,vec2(.071,.047))*5.0);
  float reach=(.35+1.5*lap)*foamAmount*(1.0+.6*wet);
  float shore=1.0-smoothstep(0.0,max(reach,.01),basin.x);
  float webA=detailWeb(world.xz*.23+vec2(time*.013,-time*.006)+slope*.4);
  float webB=detailWeb(world.xz*.61-vec2(time*.009,time*.021));
  float foam=shore*smoothstep(.22,.78,webA*.72+webB*.48+shore*.42)*foamAmount;
  foam+=(1.0-smoothstep(0.0,.12,basin.x))*.9*foamAmount;
  #ifdef WATER_FLOW
    foam+=smoothstep(.55,.95,webA*webB*2.2+speed*.25)*(1.0-smoothstep(.0,1.6,basin.x))*.6*foamAmount;
  #endif
  foam=clamp(foam+wake.z*.55,0.0,1.0);
  vec3 foamColor=vec3(.70,.75,.74)*(.08+.55*daylight)*mix(vec3(1.0),sunColor,.25*sunUp());
  // Glint from the sun, capped so it blooms but never floods the frame.
  float sharp=clamp(.06+range*.00035+wet*.06,.06,.22);
  vec3 glint=sunColor*glintLobe(normal,incident,sunDirection,sharp)*sunUp()*daylight*(1.0-.85*wet)*2.4;
  glint=min(glint,vec3(24.0));
  vec3 moon=vec3(.50,.58,.72)*glintLobe(normal,incident,-sunDirection,sharp*1.4)*moonUp()*(1.0-.9*wet)*.12;
  glint+=min(moon,vec3(.9));
  // Light through the backs of waves facing the sun.
  float crest=texture2D(detail,world.xz*.115+vec2(.018,.011)*time).a;
  vec3 through=scatterTint*crest*pow(max(dot(-incident,sunDirection)*.5+.5,0.0),3.0)*sunUp()*daylight*(1.0-fresnel)*2.2;
  vec3 premultiplied=reflection*fresnel*(1.0-foam)+foamColor*foam+through;
  float opacity=1.0-(1.0-fresnel)*(1.0-foam);
  float lift=dot(glint,vec3(.2126,.7152,.0722));
  opacity=clamp(opacity+lift,0.0,1.0);
  vec3 rgb=(premultiplied+glint)/max(opacity,.001);
  if (beneath) {
    vec3 sky=reflectedSky(vec3(incident.x,abs(incident.y),incident.z),.2);
    float incidence=clamp(abs(incident.y),0.0,1.0);
    rgb=mix(vec3(.025,.105,.129),sky,incidence*.71)*(.27+.73*daylight);
    opacity=mix(.86,.17,incidence);
  }
  gl_FragColor=vec4(rgb,opacity);
`,Yr=`
  #ifdef WATER_ENV
    uniform sampler2D envMap;
    #include <cube_uv_reflection_fragment>
  #endif
  uniform float envActive, envTrust, skyKnown;
  uniform vec3 envTint, skyHorizon, skyZenith;
  vec3 reflectedSky(vec3 ray, float roughness) {
    #ifdef WATER_ENV
      if (envActive>.5 && envTrust>.5) return textureCubeUV(envMap,ray,roughness).rgb*envTint;
    #endif
    if (skyKnown>.5) return mix(skyHorizon,skyZenith,sqrt(clamp(ray.y,0.0,1.0)));
    vec3 horizon=mix(vec3(.030,.050,.075),vec3(.56,.66,.72),daylight);
    vec3 zenith=mix(vec3(.010,.018,.034),vec3(.26,.42,.66),daylight);
    return mix(horizon,zenith,sqrt(clamp(ray.y,0.0,1.0)));
  }
`,Jr=`
  ${Yr}
  #ifdef WATER_PROBE
    uniform samplerCube probeMap;
    uniform float probeFlip, probeLod, probeWeight;
  #endif
  #ifdef WATER_PLANAR
    uniform sampler2D planarMap;
    uniform mat4 planarMatrix;
    uniform float planarWeight;
  #endif
`,At={envTint:{value:new N(1,1,1)},envTrust:{value:0},skyHorizon:{value:new q(.56,.66,.72)},skyZenith:{value:new q(.26,.42,.66)},skyKnown:{value:0},colours:void 0,scene:void 0,calls:0,searched:-1/0,env:null,watching:!1,trusted:!1,built:new q,live:new q,watch(t){this.scene!==t&&this.reset(t),t.environment||(this.env=null,this.watching=!0)},idle(){this.watching=!1},reset(t){this.scene=t,this.colours=void 0,this.searched=-1/0,this.env=null,this.watching=!1,this.trusted=!1},update(t){this.scene!==t&&this.reset(t);const e=t.environment,o=e!==this.env;this.calls++,!this.colours&&(o||this.calls-this.searched>120)&&(this.searched=this.calls,this.colours=null,t.traverse(i=>{const r=i.material?.uniforms;!this.colours&&r?.upper&&r.lower&&r.solar&&r.sunBlend&&(this.colours=r)}));const n=this.colours;this.skyKnown.value=+!!n,n&&(this.skyHorizon.value.copy(n.lower.value),this.skyZenith.value.copy(n.upper.value));const a=this.live.copy(this.skyHorizon.value).add(this.skyZenith.value);if(o&&(this.trusted=this.watching&&!!n,this.env=e,this.built.copy(a)),this.watching=!0,this.envTrust.value=Number(this.trusted),!this.trusted)return;const s=(i,r)=>Math.min(6,Math.max(.03,(i+.002)/(r+.002)));this.envTint.value.set(s(a.r,this.built.r),s(a.g,this.built.g),s(a.b,this.built.b))}};function Qr(){return{envMap:{value:null},envActive:{value:0},envTint:At.envTint,envTrust:At.envTrust,skyHorizon:At.skyHorizon,skyZenith:At.skyZenith,skyKnown:At.skyKnown,probeMap:{value:null},probeFlip:{value:1},probeLod:{value:7},probeWeight:{value:1},planarMap:{value:null},planarMatrix:{value:new ce},planarWeight:{value:0}}}function Lc(t,e,o,n){const a=t.uniforms,s=t.defines,i=e?.image?.height??0,r=!!e&&e.mapping===Ks&&i>=16;let l=!1;const d=(h,c)=>{c===!1?h in s&&(delete s[h],l=!0):s[h]!==c&&(s[h]=c,l=!0)};if(r){const h=Math.log2(i)-2;d("WATER_ENV",""),d("ENVMAP_TYPE_CUBE_UV",""),d("CUBEUV_TEXEL_WIDTH",String(1/(3*Math.max(2**h,112)))),d("CUBEUV_TEXEL_HEIGHT",String(1/i)),d("CUBEUV_MAX_MIP",h.toFixed(1))}else for(const h of["WATER_ENV","ENVMAP_TYPE_CUBE_UV","CUBEUV_TEXEL_WIDTH","CUBEUV_TEXEL_HEIGHT","CUBEUV_MAX_MIP"])d(h,!1);if(a.envMap.value=r?e:null,a.envActive.value=Number(r),d("WATER_PROBE",o?"":!1),o){a.probeMap.value=o,a.probeFlip.value=o.isRenderTargetTexture?1:-1;const h=o.image?.[0]?.width??o.image?.width??128;a.probeLod.value=Math.log2(Math.max(2,h))}else a.probeMap.value=null;return d("WATER_PLANAR",n?"":!1),a.planarMap.value=n??null,n||(a.planarWeight.value=0),l&&(t.needsUpdate=!0),l}function e0(t){return t.id==="northLake"?0:t.id==="museumPond"?1:t.id==="colerCreek"?2:3}function Dc(t,e){const o=Fr(t,e,!1),n=t.shape;if(n.kind!=="ribbon")return o;const a=4,s=new Float32Array(n.points.length*(a+1)*2);for(let i=0;i<n.points.length;i++){const r=n.points[Math.max(0,i-1)],l=n.points[Math.min(n.points.length-1,i+1)],d=l.x-r.x,h=l.z-r.z,c=Math.hypot(d,h)||1,f=Math.min(1.1,Math.max(.3,1.6/Math.max(n.points[i].halfWidth,.4)));for(let m=0;m<=a;m++){const u=2*m/a-1,g=1-.65*u*u,p=(i*(a+1)+m)*2;s[p]=d/c*f*g,s[p+1]=h/c*f*g}}return o.setAttribute("flow",new ee(s,2)),o}function Wc(t,e,o,n=Qr()){po??=vs();const a=e0(t),s=jr[a],i=t.id==="memorialPool"&&t.shape.kind==="rect"?new Pt(t.shape.x-t.shape.halfWidth,t.shape.halfWidth/3):new Pt(7052.62,2.44),r={};!e&&t.shape.kind==="ribbon"&&(r.WATER_FLOW="");const l=new Rt({defines:r,uniforms:{...Tn.clone(Ga.fog),time:{value:0},daylight:{value:1},wet:{value:0},level:{value:t.surface},kind:{value:a},lane:{value:i},pattern:{value:po},detail:{value:Tr().texture},detailGain:{value:s.gain},foamAmount:{value:s.foam},swell:{value:s.swell},absorb:{value:s.absorb.clone()},scatterTint:{value:s.scatter.clone()},ripples:o.entries,activeRipples:o.active,sunDirection:pe.direction,sunColor:pe.color,...e?{}:n},fog:!0,side:e&&t.shape.kind!=="rect"?Oa:lt,transparent:!e,depthWrite:e,forceSinglePass:!0,vertexShader:Xr(e),fragmentShader:`
      ${bs}
      ${e?"":Hr+Jr}
      #ifdef WATER_FLOW
        varying vec2 current;
      #endif
      #include <fog_pars_fragment>
      void main() {
        ${e?Zr:Kr}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return l.name=`${t.name} / ${e?"realistic bed":"realistic surface"}`,l}const j={display:0,entry:1,cafe:2,goods:3,arch:4,lintel:5,pediment:6,paired:7,service:8,warehouse:9,brick:10,alley:11,roof:12,office:13,workshop:14,house:15},zt=4,H=256,yn=8,_t={lit:{value:.5},time:{value:0}};function Ic(t,e){const o=(t%24+24)%24,n=Math.max(0,Math.min(1,(o-17.5)/2.5))*(1-Math.max(0,Math.min(1,(o-22.5)/2.5))),a=o>=1&&o<5?1:0;_t.lit.value=.35+.25*n+.04*(1-a)*(1-n),_t.time.value=e%3600}const ws=`
  uniform float facadeLit, facadeTime;
  float facadeHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  vec3 facadeRoom(vec3 bay,vec2 pane){
    vec3 cell=floor(vec3(bay.x/2.6,bay.y/3.1,bay.z/2.6));
    float pick=facadeHash(cell+vec3(.37,1.9,4.1));
    if(pick>facadeLit)return vec3(0.);
    float kind=facadeHash(cell+vec3(7.3,2.1,.6));
    float across=fract((bay.x+bay.z)/2.6),up=fract(bay.y/3.1);
    // A ceiling lamp: brighter up the middle of the room, darker in the corners.
    float room=.55+.45*exp(-pow(abs(across-.5)*2.4,2.))*(.7+.3*up);
    vec3 warm=mix(vec3(1.,.70,.42),vec3(1.,.82,.58),facadeHash(cell+3.3));
    if(kind<.38)return warm*room;
    if(kind<.62){
      // Venetian blinds: bright slats with dark gaps.
      float slat=.62+.38*smoothstep(.2,.55,fract(pane.y*58.));
      return mix(warm,vec3(.96,.88,.74),.4)*room*slat*.85;
    }
    if(kind<.80){
      // Drawn curtains: deep warm cloth, folds, a lit gap in the middle.
      float folds=.78+.22*sin(across*44.+kind*30.);
      float gap=smoothstep(.06,.0,abs(across-.5));
      return vec3(.92,.48,.26)*(.42*folds+.55*gap);
    }
    if(kind<.92){
      // Shelving or a bookcase seen through the glass.
      float shelf=.55+.45*step(.18,fract(pane.y*14.));
      float books=.75+.25*step(.5,fract(pane.x*31.+floor(pane.y*14.)*.37));
      return warm*room*shelf*books*.8;
    }
    // A screen in a dark room: cool and slowly changing.
    float flicker=.78+.22*sin(facadeTime*1.7+kind*40.)*sin(facadeTime*.63+kind*11.);
    return vec3(.42,.58,.92)*flicker*(.5+.5*room);
  }
`;function t0(t){const e=document.createElement("canvas"),o=t?128:256;e.width=e.height=zt*o;const n=e.getContext("2d"),a=document.createElement("canvas");a.width=a.height=e.width;const s=a.getContext("2d");for(let c=0;c<16;c++){n.save(),s.save();const f=c%zt*o,m=Math.floor(c/zt)*o;for(const y of[n,s])y.translate(f,m),y.scale(o/H,o/H),y.beginPath(),y.rect(0,0,H,H),y.clip();let u=2171+17*c;const g=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,p=(y,k,S,R,T,P=!1)=>{n.fillStyle=y,n.fillRect(k,S,R,T),P&&(s.fillStyle="#404040",s.fillRect(k,S,R,T))},v=(y,k,S,R,T)=>p(y,k,S,R,T,!0),x=(y,k,S,R,T)=>{const P=n.createLinearGradient(0,k,0,k+R);P.addColorStop(0,`rgba(26,20,16,${T})`),P.addColorStop(1,"rgba(26,20,16,0)"),n.fillStyle=P,n.fillRect(y,k,S,R)};s.fillStyle="#ffffff",s.fillRect(0,0,H,H),p("#cec1b1",0,0,H,H);for(let y=0;y<37;y++)for(let k=-15;k<H;k+=15){const S=Math.floor(226+g()*22),R=k+y%2*7.5,T=y*7,P=Math.floor(g()*9);p(`rgb(${S},${S-4-P},${S-8-P})`,R,T,14.18,6.13),p("rgba(253,243,220,.20)",R+.35,T+.25,13.3,.74),p("rgba(90,64,52,.17)",R+.5,T+5.48,13.28,.55),!t&&g()>.73&&p("rgba(106,76,57,.20)",R+1+g()*8,T+1.5+g()*3,1.6,.7)}const b=n.createLinearGradient(0,0,0,H);b.addColorStop(0,"rgba(49,32,24,.13)"),b.addColorStop(.15,"rgba(93,55,35,0)"),b.addColorStop(.82,"rgba(93,55,35,0)"),b.addColorStop(1,"rgba(45,34,22,.30)"),n.fillStyle=b,n.fillRect(0,0,H,H);const w=(y,k,S,R,T=!1)=>{const P=n.createLinearGradient(y,k,y+S*.54,k+R);P.addColorStop(0,T?"#b0a38b":"#9caeb7"),P.addColorStop(.32,T?"#777d76":"#788f98"),P.addColorStop(.48,T?"#776c5b":"#546b73"),P.addColorStop(1,T?"#3d4542":"#304750"),n.fillStyle=P,n.fillRect(y,k,S,R),s.fillStyle=T?"#202020":"#404040",s.fillRect(y,k,S,R),n.save(),n.beginPath(),n.rect(y,k,S,R),n.clip(),n.fillStyle=T?"rgba(221,179,112,.24)":"rgba(185,203,196,.11)",n.fillRect(y+S*.68,k+R*.42,S*.18,R*.46),n.fillStyle="rgba(40,52,48,.27)",n.fillRect(y+S*.1,k+R*.73,S*.78,R*.11),n.fillStyle="rgba(230,238,232,.18)",n.beginPath(),n.moveTo(y,k+R*.05),n.lineTo(y+S*.83,k),n.lineTo(y+S*.24,k+R*.41),n.lineTo(y,k+R*.48),n.fill(),n.fillStyle="rgba(224,235,229,.10)",n.beginPath(),n.moveTo(y+S*.23,k+R*.43),n.lineTo(y+S*.98,k+R*.09),n.lineTo(y+S*.98,k+R*.18),n.lineTo(y+S*.46,k+R*.47),n.fill(),n.restore(),v("rgba(22,32,32,.45)",y,k,S,Math.min(2.6,R*.08)),v("rgba(226,228,211,.22)",y+.7,k+R-Math.min(2,R*.08),S-1.4,1)},M=(y,k,S,R,T,P=!1)=>{if(T===0)for(const A of[n,s])A.beginPath(),A.moveTo(y-6,k+30),A.ellipse(y+S/2,k+30,S/2+6,34,0,Math.PI,0),A.lineTo(y+S+6,k+R+3),A.lineTo(y-6,k+R+3),A.closePath(),A.fillStyle=A===n?"#d7c8af":"#404040",A.fill();else T===1?(v("#ede0c6",y-7,k-6,S+14,10),v("#b1a48c",y-4,k+4,S+8,4)):(n.beginPath(),n.moveTo(y-10,k+3),n.lineTo(y+S/2,k-23),n.lineTo(y+S+10,k+3),n.closePath(),n.fillStyle="#e7dbc1",n.fill(),s.beginPath(),s.moveTo(y-10,k+3),s.lineTo(y+S/2,k-23),s.lineTo(y+S+10,k+3),s.closePath(),s.fillStyle="#404040",s.fill());v("#afa28b",y-5,k+16,S+11,R-16),v("#454740",y,k+25,S,R-24),w(y+3,k+29,S-6,R-36,P),v("#d3c9b1",y+S/2-1.2,k+27,2.4,R-26),v("#ccbea8",y+1,k+.61*R,S-2,3.4),v("#e6d7bc",y-9,k+R,S+18,7),v("#776a58",y-6,k+R+7,S+16,3),x(y-7,k+R+10,S+14,9,.22),x(y,k+25,S,9,.3)},z=y=>{v("#daceba",0,y,H,5),v("#9f927e",0,y+5,H,3);for(let k=0;k<H;k+=20)v("#c8bda9",k,y+7,9,6);x(0,y+13,H,10,.24)};if(c<=j.goods){const T=c===j.cafe,P=c===j.entry,A=T?"#41655c":c===j.goods?"#744d3b":"#455653";v("#c2b59d",13,41,230,194),v("#3d3d34",18,50,221,182),v(A,22,53,212,174);const E=P?4:T?2:3,B=200/E;for(let C=0;C<E;C++){const _=28+C*B,D=P&&(C===1||C===2);if(v("#303b36",_-1,58,B-2,27),v("#303b36",_-1,89,B-2,D?124:106),w(_,59,B-4,25,T||P),w(_,90,B-4,D?122:104,T||C===0),D)v("#9d8256",_+B*.68,176,5,15),v("#dcc08a",_+B*.69,176,2,14),v("#222c29",_,212,B-4,7);else{v("#dad0b6",_+8,162,B*.37,3),v(C%2?"#a88d62":"#aaa883",_+10,152,B*.24,9),v(A,_,194,B-4,27),v("rgba(231,213,177,.24)",_+2,197,B-8,2),v("rgba(32,37,31,.37)",_+4,201,B-12,16),v("rgba(230,217,180,.11)",_+5,202,B-14,13);for(let L=0;L<3;L++)v("rgba(224,194,146,.12)",_+7+g()*3,205+L*3,B-20-g()*4,.7)}}z(26),v("#b6aa94",0,228,H,8),v("#a09685",0,236,H,12)}else if(c<=j.paired)c===j.paired?(M(57,47,53,127,0),M(144,47,53,127,0,!0)):M(85,40,86,140,c-j.arch,c===j.lintel),v("#aea08a",0,212,H,3),c===j.pediment&&z(15);else if(c===j.service||c===j.alley)c===j.service?(v("#c6ba9f",77,51,104,189),v("#46534f",84,57,90,183),v("#5c6459",90,64,77,174),w(99,76,58,54),v("#b3ad93",151,154,7,5),v("#868171",73,236,111,12)):M(86,60,84,122,1);else if(c===j.warehouse||c===j.workshop){v("#aca992",31,47,194,199),v("#484f4b",38,54,180,191),v(c===j.warehouse?"#888b82":"#717c7a",44,60,168,182);for(let y=62;y<240;y+=12)v("#5a6461",44,y,168,2.5),v("#afb0a0",44,y+3,168,1.5);if(c===j.workshop)for(let y=52;y<210;y+=37)w(y,109,32,24)}else if(c===j.office){v("#c5bca8",12,23,232,196),v("#586867",20,31,216,179);for(let y=24;y<230;y+=52)w(y,34,49,172)}else if(c===j.house){for(let y=0;y<256;y+=16)p("#f4f0e8",0,y,256,13),p("#c8c6ba",0,y+13,256,3);M(81,71,94,112,1)}else if(c===j.roof){p("#e8e6df",0,0,H,H);for(let y=0;y<H;y+=28){const k=Math.floor(216+g()*17);p(`rgb(${k},${k},${k-6})`,y,0,28,H),p("#c8c8bf",y+.25,0,1.4,H),p("#ecece5",y+1.7,0,1.2,H)}p("rgba(114,114,103,.11)",47,35,53,37),p("rgba(130,130,121,.12)",151,150,62,44);for(let y=0;y<280;y++){const k=g()*256,S=g()*256;p("rgba(90,95,93,.14)",k,S,g()*5+1,1.2)}for(const[y,k,S,R]of[[25,39,21,31],[172,166,34,20],[124,196,19,21]])v("#8e9188",y+2,k+3,S+6,R+5),v("#bac0b7",y,k,S,R),v("#777d77",y+3,k+3,S-6,4)}n.restore(),s.restore()}const i=n.getImageData(0,0,e.width,e.height),r=s.getImageData(0,0,e.width,e.height).data;for(let c=0;c<i.data.length;c+=4)i.data[c+3]=r[c];n.putImageData(i,0,0);const l=new De(e);l.colorSpace=ge,l.anisotropy=t?1:4;const d=new ie({map:l,emissive:16766113,emissiveIntensity:0}),h=yn/H;return d.onBeforeCompile=c=>{c.vertexShader=`attribute float plaqueCell;
`+c.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv=(vec2(mod(plaqueCell,4.),3.-floor(plaqueCell/4.))+${h}+${1-h*2}*uv)/4.;`),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
      vec4 facadeTexel=texture2D(map,vMapUv);
      diffuseColor.rgb*=facadeTexel.rgb*mix(vec3(1.),vColor,clamp((facadeTexel.a-.251)/.749,0.,1.));`).replace("#include <color_fragment>","").replace("#include <emissivemap_fragment>",t?"totalEmissiveRadiance *= clamp((.25-facadeTexel.a)*7.5,0.,1.);":"totalEmissiveRadiance *= clamp((.25-facadeTexel.a)*7.5,0.,1.)*facadeRoom(vFacadeBay,fract(vMapUv*4.));"),!t&&(c.uniforms.facadeLit=_t.lit,c.uniforms.facadeTime=_t.time,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFacadeBay;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
      #ifdef USE_INSTANCING
        vFacadeBay=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
        vFacadeBay=(modelMatrix*vec4(transformed,1.)).xyz;
      #endif`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFacadeBay;
`+ws))},d.customProgramCacheKey=()=>t?"bta-block-facade-sw":"bta-block-facade-rooms",d}const $={clapboard:0,cedar:1,brick:2,foundation:3,shingles:4,standingSeam:5,linenGlass:6,openGlass:7,darkDoor:8,garage:9,commercialGlass:10,limestone:11,towerGlass:12,boardBatten:13,stone:14,screened:15};function o0(){const e=document.createElement("canvas");e.width=e.height=zt*256;const o=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=e.width;const a=n.getContext("2d");for(let c=0;c<16;c++){o.save(),a.save();const f=c%zt*256,m=Math.floor(c/zt)*256;for(const x of[o,a])x.translate(f,m),x.beginPath(),x.rect(0,0,256,256),x.clip();let u=(c+1)*21437;const g=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,p=(x,b=0,w=0,M=256,z=256)=>{o.fillStyle=x,o.fillRect(b,w,M,z)},v=(x,b,w,M,z=!0)=>{const y=o.createLinearGradient(0,0,z?0:w,z?M:0);y.addColorStop(0,x),y.addColorStop(1,b),o.fillStyle=y,o.fillRect(0,0,w,M)};if(p("#ffffff"),a.fillStyle="#ffffff",a.fillRect(0,0,256,256),[$.linenGlass,$.openGlass,$.commercialGlass,$.towerGlass,$.screened].some(x=>x===c)){const x=c===$.linenGlass,b=c===$.commercialGlass;if(v("#a1b2b3",x?"#606b69":"#394e56",256,256),p(x?"#9c978e":"#525955",0,146,256,110),x)for(let M=-18;M<256;M+=16)p("rgba(210,201,185,.25)",M,18,8,238),p("rgba(41,53,52,.13)",M+8,20,4,236);else if(p("rgba(47,57,54,.58)",0,180,256,76),p("rgba(23,36,40,.62)",14,159,81,28),p("rgba(179,167,145,.50)",129,158,101,13),b)for(let M=15;M<256;M+=36){const z=35+48*g();p("rgba(188,173,138,.44)",M,181-z,14+13*g(),z)}const w=o.createLinearGradient(0,0,0,256);if(w.addColorStop(0,"rgba(211,222,227,.57)"),w.addColorStop(.42,"rgba(159,183,186,.23)"),w.addColorStop(.55,"rgba(105,130,121,.11)"),w.addColorStop(1,"rgba(106,130,124,.06)"),o.fillStyle=w,o.fillRect(0,0,256,256),p("rgba(24,38,42,.34)",0,0,256,14),p("rgba(224,227,216,.12)",18,237,223,6),c===$.screened)for(let M=7;M<256;M+=4)p("rgba(42,48,42,.32)",M,0,1.2,256);(x||b||c===$.towerGlass)&&(a.fillStyle=x?"#3e3e3e":b?"#5e5e5e":"#777777",a.fillRect(0,0,256,256))}else if(c===$.clapboard||c===$.cedar||c===$.boardBatten){const x=c===$.boardBatten;x&&(o.translate(256,0),o.rotate(Math.PI/2));const b=x?16:c===$.cedar?13:12;for(let w=-4;w<256;w+=b){const M=232+Math.floor(g()*16);if(p(`rgb(${M},${M-2},${M-6})`,0,w,256,b),p("rgba(94,85,72,.28)",0,w+b-2.3,256,2.3),p("rgba(255,252,237,.46)",0,w+1.1,256,1.3),c===$.cedar)for(let z=-9+g()*14;z<256;z+=16+g()*16)p("rgba(98,80,60,.17)",z,w+1,1.2,b-3),p("rgba(120,106,88,.09)",z+4,w+2,8,b-4)}for(let w=0;w<480;w++)p("rgba(153,135,107,.09)",g()*256,g()*256,5+g()*18,.7)}else if(c===$.darkDoor||c===$.garage){v("#f5efe5","#b9ae9e",256,256);const x=c===$.garage,b=x?6:3,w=x?4:2;for(let M=0;M<b;M++)for(let z=0;z<w;z++){const y=14+z*(228/w),k=14+M*(228/b),S=228/w-10,R=228/b-6;p("rgba(77,66,62,.27)",y,k,S,R),p("#cfc8bd",y+3,k+3,S-5,R-6),p("rgba(255,254,245,.46)",y+3,k+R-3,S-5,2)}if(x)for(let M=0;M<w;M++)p("#626f70",19+M*57,21,37,22);else p("#8e9a95",17,17,48,48),p("#8e9a95",131,17,48,48),p("#d5c18b",196,118,17,5)}else if(c===$.shingles||c===$.standingSeam){const x=c===$.shingles;if(p(x?"#e3e0d9":"#e4e3dd"),x)for(let b=-3,w=0;b<256;b+=12,w++)for(let M=-27+w%2*13;M<256;M+=27){const z=191+Math.floor(g()*49);p(`rgb(${z},${z-2},${z-6})`,M,b,26,11),p("rgba(101,94,79,.27)",M,b+9,26,2),p("rgba(249,245,233,.32)",M+2,b+1,23,.9)}else for(let b=0;b<256;b+=26){const w=215+Math.floor(g()*22);p(`rgb(${w},${w},${w-2})`,b,0,25,256),p("rgba(101,105,103,.22)",b,0,2,256),p("rgba(255,255,251,.48)",b+2,0,1.5,256)}for(let b=0;b<1200;b++)p("rgba(111,100,86,.13)",g()*256,g()*256,1+g()*2,.8)}else{const x=c===$.brick,b=c===$.stone,w=c===$.limestone,M=x?8:b?20:w?36:17,z=x?27:w?107:b?49:65;p(x?"#d0c5b6":"#bcb9ad");for(let y=-1,k=0;y<256;y+=M,k++)for(let S=-z+k%2*z*.46;S<256;S+=z){const R=198+Math.floor(g()*40);p(`rgb(${R},${R-3},${R-8})`,S,y,z-1.5,M-1.3),p("rgba(255,251,237,.23)",S+1,y+.5,z-3.7,1),p("rgba(97,86,78,.15)",S+1,y+M-2.6,z-3,.9)}for(let y=0;y<960;y++)p("rgba(102,91,81,.09)",g()*256,g()*256,1+g()*2.5,.9)}o.restore(),a.restore()}const s=o.getImageData(0,0,e.width,e.height),i=a.getImageData(0,0,e.width,e.height).data;for(let c=0;c<s.data.length;c+=4)s.data[c+3]=i[c];o.putImageData(s,0,0);const r=new De(e);r.colorSpace=ge,r.anisotropy=4;const l=new ie({map:r,emissive:16762253,emissiveIntensity:0}),d=(yn/256).toFixed(4),h=(1-2*yn/256).toFixed(4);return l.onBeforeCompile=c=>{c.vertexShader=`attribute float plaqueCell;
`+c.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv = (vec2(mod(plaqueCell,4.),3.-floor(plaqueCell/4.)) + ${d} + ${h} * uv) / 4.;`),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>","vec4 architecturalFinish = texture2D(map,vMapUv); diffuseColor.rgb *= architecturalFinish.rgb;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= clamp((1.0 - architecturalFinish.a) * .8, 0., 1.) * (.45 + .55 * architecturalFinish.rgb) * facadeRoom(vFacadeBay, fract(vMapUv * 4.));").replace("#include <common>",`#include <common>
varying vec3 vFacadeBay;
`+ws),c.uniforms.facadeLit=_t.lit,c.uniforms.facadeTime=_t.time,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFacadeBay;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
      #ifdef USE_INSTANCING
        vFacadeBay = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;
      #else
        vFacadeBay = (modelMatrix * vec4(transformed, 1.)).xyz;
      #endif`)},l.customProgramCacheKey=()=>"bta-refined-facade-rooms",l}const n0=`
#if NUM_POINT_LIGHTS == 0 && NUM_SPOT_LIGHTS == 0 && NUM_RECT_AREA_LIGHTS == 0 && !defined(USE_LIGHT_PROBES) && !defined(USE_SHADOWMAP)
  vec3 cityNormal = normalize(transformedNormal);
  vec3 cityLight = ambientLightColor;
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
    cityLight += getHemisphereLightIrradiance(hemisphereLights[ i ], cityNormal);
  }
  #pragma unroll_loop_end
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
    cityLight += directionalLights[ i ].color * max(dot(directionalLights[ i ].direction, cityNormal), 0.0);
  }
  #pragma unroll_loop_end
  cityWorldLight = cityLight * RECIPROCAL_PI;
#endif`,a0=`
#if NUM_POINT_LIGHTS == 0 && NUM_SPOT_LIGHTS == 0 && NUM_RECT_AREA_LIGHTS == 0 && !defined(USE_LIGHT_PROBES) && !defined(USE_SHADOWMAP)
  reflectedLight.indirectDiffuse = diffuseColor.rgb * cityWorldLight;
#else
  #include <lights_lambert_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
#endif`;function s0(t){const e=t.onBeforeCompile,o=t.customProgramCacheKey;t.onBeforeCompile=function(n,a){e.call(this,n,a),n.vertexShader=n.vertexShader.replace("#include <normal_pars_vertex>",`#include <normal_pars_vertex>
        #include <lights_pars_begin>
        varying vec3 cityWorldLight;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
        ${n0}`),n.fragmentShader=n.fragmentShader.replace("#include <normal_pars_fragment>",`#include <normal_pars_fragment>
 varying vec3 cityWorldLight;`).replace(/#include <lights_lambert_fragment>[\s\S]*?#include <lights_fragment_end>/,a0)},t.customProgramCacheKey=function(){return`${o===Ba.prototype.customProgramCacheKey?e.toString():o.call(this)}|city-vertex-light`}}const Re=32,wa=118,ya=24,ys=40,se=5,Oe=(se+1)**2,Go=se*se*6,Mn=new WeakMap,Bn=new WeakMap;function Bc(t,e){const o=Bn.get(t);o&&(o.style=e?{...e,extraPools:Math.max(0,Math.min(ys,Math.round(e.extraPools)))}:null,o.dirty=!0)}function Fc(t,e){const o=Bn.get(t);if(!o)return()=>{};const n=[];for(const s of e){if(s.height<2.8||s.height>14)continue;const i=Ms({x:s.x,z:s.z,height:s.height,radius:Math.min(12.4,s.height*1.42),yaw:s.yaw??0,tint:new q(s.color)},o.groundAt),r=Nt(Math.floor(s.x/Re),Math.floor(s.z/Re));let l=o.cells.get(r);l||o.cells.set(r,l=[]),l.push(i),n.push(i)}Ma(o),o.dirty=!0;let a=!1;return()=>{if(a)return;a=!0;const s=new Set(n);for(const[i,r]of o.cells){const l=r.filter(d=>!s.has(d));l.length!==r.length&&(l.length?o.cells.set(i,l):o.cells.delete(i))}Ma(o),o.dirty=!0}}const Nt=(t,e)=>`${t}:${e}`;function Ma(t){for(const e of t.cells.values())for(const o of e)o.crowd=void 0}function i0(t,e){if(e.crowd!==void 0)return e.crowd;let o=0;const n=Math.floor(e.x/Re),a=Math.floor(e.z/Re);for(let s=n-1;s<=n+1;s++)for(let i=a-1;i<=a+1;i++)for(const r of t.cells.get(Nt(s,i))??[]){if(r===e)continue;const l=(e.radius+r.radius)*.8,d=Math.hypot(r.x-e.x,r.z-e.z);d<l&&(o+=1-d/l)}return e.crowd=o}function r0(t,e,o,n,a,s=0){if(n<2.8||n>14)return;let i=Mn.get(t);i||Mn.set(t,i=new Map);const r=Nt(Math.round(e*2),Math.round(o*2));i.has(r)||i.set(r,{x:e,z:o,height:n,radius:Math.min(12.4,n*1.42),yaw:s,tint:new q(a)})}function Ms(t,e){const o=new Float32Array(Oe*3),n=Math.sin(t.yaw),a=Math.cos(t.yaw);let s=1/0,i=-1/0;for(let r=0;r<=se;r++)for(let l=0;l<=se;l++){const d=(l*2/se-1)*t.radius*.83,h=(r*2/se-1)*t.radius,c=t.x+d*a+h*n,f=t.z-d*n+h*a,m=e(c,f)+.036,u=(r*(se+1)+l)*3;o[u]=c,o[u+1]=m,o[u+2]=f,s=Math.min(m,s),i=Math.max(m,i)}return{...t,positions:o,bottom:s,top:i,distance:1/0}}const l0=`
  attribute vec3 bulbTint;
  varying vec2 lightUV;
  varying vec3 lightTint;
  varying float eyeDepth;
  void main() {
    lightUV = uv * 2.0 - 1.0;
    lightTint = bulbTint;
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    eyeDepth = -eye.z;
    gl_Position = projectionMatrix * eye;
  }
`,c0=`
  uniform float brightness;
  uniform float dampRoad;
  uniform float lightMode, gain, fadeStart, fadeEnd, lift;
  varying vec2 lightUV;
  varying vec3 lightTint;
  varying float eyeDepth;
  void main() {
    float radial = dot(lightUV, lightUV);
    float cutoff = 1.0 - smoothstep(.25, 1.0, radial);
    float inverseSquare = 1.0 / (1.0 + 3.75 * radial);
    float fade = 1.0 - smoothstep(84.0, 118.0, eyeDepth);
    float alpha = cutoff * inverseSquare * fade * brightness;
    float wetCore = 1.0 + dampRoad * .16 * (1.0 - smoothstep(0.0, .5, radial));
    gl_FragColor = vec4(lightTint * wetCore, alpha);
    #include <colorspace_fragment>
    if (lightMode > .5) {
      // Light, not paint: blended as dst * (1 + src), so the pool scales what the
      // surface already shows under the night ambient. Dark asphalt brightens to a
      // mid grey, pale paving keeps its texture and never turns into a flat white
      // sheet. A cone: a hot centre under the head, a soft shoulder, no rim.
      float r = clamp(radial, 0.0, 1.0);
      float cone = pow(1.0 / (1.0 + 3.2 * r), 1.6);
      float edge = 1.0 - smoothstep(.45, 1.0, r);
      float far = 1.0 - smoothstep(fadeStart, fadeEnd, eyeDepth);
      float core = 1.0 - dampRoad * .35;
      vec3 warm = mix(vec3(max(lightTint.r, max(lightTint.g, lightTint.b))), lightTint, .85);
      gl_FragColor = vec4(warm * (gain * brightness * cone * edge * far * core), 1.0);
      if (lightMode > 1.5) {
        // The colour pass: a little warm light added under the hot core only, so dark
        // asphalt turns sodium-orange instead of a brighter blue-grey.
        float hot = cone * edge;
        gl_FragColor = vec4(lightTint * (lift * brightness * hot * far * core), 1.0);
      }
    }
  }
`;function Nc(t,e,o){const n=Mn.get(t);if(!n?.size)return;const a=new Map,s={cells:a,groundAt:e,style:null,dirty:!1};Bn.set(t,s);for(const _ of n.values()){const D=Nt(Math.floor(_.x/Re),Math.floor(_.z/Re));let L=a.get(D);L||a.set(D,L=[]),L.push(Ms(_,e))}const i=ya+ys,r=new Ht(new Float32Array(i*Oe*3),3).setUsage(xe),l=new Ht(new Float32Array(i*Oe*3),3).setUsage(xe),d=new Float32Array(i*Oe*2),h=new Uint16Array(i*Go);for(let _=0;_<i;_++){const D=_*Oe;let L=_*Go;for(let O=0;O<=se;O++)for(let W=0;W<=se;W++){const U=D+O*(se+1)+W;if(d[U*2]=W/se,d[U*2+1]=O/se,O>=se||W>=se)continue;const I=U+se+1;h.set([U,I,U+1,U+1,I,I+1],L),L+=6}}const c=new Pe;c.setAttribute("position",r),c.setAttribute("uv",new Ht(d,2)),c.setAttribute("bulbTint",l),c.setIndex(new Ht(h,1));const f={value:0},m={value:0},u={value:0},g={value:0},p={value:84},v={value:118},x={value:0},b=new Rt({name:"Soft streetlight spill",uniforms:{brightness:f,dampRoad:m,lightMode:u,gain:g,fadeStart:p,fadeEnd:v,lift:x},vertexShader:l0,fragmentShader:c0,transparent:!0,blending:$n,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),w=new rt(c,b);w.name="Baked streetlight ground pools",w.frustumCulled=!1,w.visible=!1,w.layers.set(o),t.add(w);let M=null;const z=_=>{if(_&&!M){const D=b.clone();D.name="Soft streetlight colour",D.uniforms={...b.uniforms,lightMode:{value:2}},D.blending=Vn,D.blendEquation=jn,D.blendSrc=Eo,D.blendDst=Eo,M=new rt(c,D),M.name="Baked streetlight ground colour",M.frustumCulled=!1,M.renderOrder=1,M.layers.set(o),t.add(M)}M&&(M.visible=_)},y=new ce,k=new Gt,S=new Dn,R=new N,T=new N,P=new N(1/0,1/0,1/0),A=[],E=[];let B=0,C=null;return(_,D,L,O)=>{if(!O||D<.04||_.position.y>62){w.visible=!1,z(!1);return}const W=s.style;W!==C&&(C=W,b.blending=W?Vn:$n,b.blendEquation=jn,b.blendSrc=W?Ys:Js,b.blendDst=Eo,u.value=W?1:0,E.length=0,v.value=W?W.range:wa,p.value=W?W.range*.7:84),W&&(g.value=W.gain),x.value=W?.lift??0;const U=W?W.range:wa,I=ya+(W?W.extraPools:0);f.value=Math.min(1,Math.max(0,(D-.04)/.88))*(W?1:.28),m.value=L,w.visible=E.length>0,z(w.visible&&x.value>0);const F=_.projectionMatrix.elements[0];if(_.getWorldDirection(R),!s.dirty&&P.distanceToSquared(_.position)<9&&T.dot(R)>.9986&&Math.abs(F-B)<=Math.abs(F)*.01)return;s.dirty=!1,P.copy(_.position),T.copy(R),B=F,k.setFromProjectionMatrix(y.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));const{x:G,y:V,z:Y}=_.position;A.length=0;for(let J=Math.floor((G-U)/Re);J<=Math.floor((G+U)/Re);J++)for(let X=Math.floor((Y-U)/Re);X<=Math.floor((Y+U)/Re);X++){const de=a.get(Nt(J,X));if(de)for(const Q of de){const _e=(Q.top+Q.bottom)*.5;Q.distance=(Q.x-G)**2+(_e-V)**2+(Q.z-Y)**2,!(Q.distance>U**2)&&(S.center.set(Q.x,_e,Q.z),S.radius=Q.radius+(Q.top-Q.bottom)*.5+4,k.intersectsSphere(S)&&A.push(Q))}}A.sort((J,X)=>J.distance-X.distance);const ae=Math.min(I,A.length);let be=!1;for(let J=0;J<ae;J++){const X=A[J];if(E[J]===X)continue;E[J]=X,be=!0;const de=J*Oe;r.array.set(X.positions,de*3);const{r:Q,g:_e,b:dt}=X.tint,Ye=W?1/(1+i0(s,X)):1;for(let ve=de;ve<de+Oe;ve++)l.setXYZ(ve,Q*Ye,_e*Ye,dt*Ye)}if(E.length=ae,w.visible=ae>0,z(w.visible&&x.value>0),c.setDrawRange(0,ae*Go),be)for(const J of[r,l])J.clearUpdateRanges(),J.addUpdateRange(0,ae*Oe*3),J.needsUpdate=!0}}const Yt="./",_o={canopy:`${Yt}textures/foliage/canopy-atlas.png`,roadside:`${Yt}textures/foliage/roadside-atlas.png`,bark:`${Yt}textures/foliage/bark.jpg`,lawn:`${Yt}textures/foliage/lawn.jpg`},ka=new Map;function Ao(t,e){const o=ka.get(t);return o?Object.assign(e,{image:o.image,needsUpdate:!0}):(typeof Image>"u"||new $a().load(t,n=>{n.image&&(ka.set(t,n),e.image=n.image,e.needsUpdate=!0)},void 0,()=>{}),e)}const go=new Set;let vo=0;function Uc(t){const e=t.map(o=>({x:o.x,z:o.z,height:o.height,color:new q(o.color)}));return go.add(e),vo++,()=>{go.delete(e)&&vo++}}const d0={greenNS:0,redNS:1,greenEW:2,redEW:3},za={road:"asphalt",brick:"brick",stone:"stone",paving:"paving",concrete:"concrete",plaster:"plaster",metal:"metal",marking:"marking"};function h0(t){return t.onBeforeCompile=e=>{e.uniforms.sunDirection=pe.direction,e.uniforms.sunColor=pe.color,e.fragmentShader=`uniform vec3 sunDirection, sunColor;
`+e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      {
        vec3 sunView = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
        float sunGlint = pow(max(dot(normal, normalize(geometryViewDir + sunView)), 0.0), 420.0) * smoothstep(-0.02, 0.10, sunDirection.y);
        reflectedLight.directSpecular += sunColor * sunGlint * 14.0;
      }`)},t.customProgramCacheKey=()=>"city-glass-sun-glint",t}const f0=10984328,Qe=3425088,Z=new So,m0=new N(0,1,0),fe=new N,Sa=new ce,$o=new ce,Ra=new N,u0=new ce,Pa=new Map,p0=["low","medium","high","ultra"];function g0(t){return Ri(p0[t],!1,!1).world.roadDecalRange}function ks(t){let e=Pa.get(t);return e||(e=new q(t),Pa.set(t,e)),e}function v0(){const t=[-.5,-.5,-.5,.5,-.5,-.5,0,.5,-.5,-.5,-.5,.5,.5,-.5,.5,0,.5,.5],e=new Pe;e.setAttribute("position",new ee(t,3)),e.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,2,5,4,2,4,1,0,1,4,0,4,3]);const o=e.toNonIndexed();return e.dispose(),o.computeVertexNormals(),o}function x0(){const t=[],e=[],o=[-.5,-.5,.5],n=[.5,-.5,.5],a=[-.5,-.5,-.5],s=[.5,-.5,-.5],i=[0,.5,.5],r=[0,.5,-.5],l=(c,f,m,u,g,p)=>{t.push(...c,...f,...m),e.push(...u,...g,...p)},d=(c,f,m,u)=>{l(c,f,m,[0,0],[1,0],[1,1]),l(c,m,u,[0,0],[1,1],[0,1])};d(a,o,i,r),d(n,s,r,i),l(o,n,i,[0,0],[1,0],[.5,1]),l(s,a,r,[0,0],[1,0],[.5,1]),d(o,a,s,n);const h=new Pe;return h.setAttribute("position",new ee(t,3)),h.setAttribute("uv",new ee(e,2)),h.computeVertexNormals(),h}function b0(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");let o=5616;const n=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);e.fillStyle="#ece9e0",e.fillRect(0,0,128,128);for(let i=0;i<3200;i++){e.fillStyle=n()>.5?"rgba(36,44,23,.12)":"rgba(255,247,220,.39)";const r=n()*128,l=n()*128,d=1+n()*3;e.fillRect(r,l,d,1),r+d>128&&e.fillRect(r-128,l,d,1)}const a=new De(t);a.wrapS=a.wrapT=Ke,a.colorSpace=ge,Ao(_o.lawn,a);const s=new ie({map:a});return s.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    vMapUv = (instanceMatrix * vec4(position,1.)).xz / 2.7;`),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    diffuseColor.rgb = mix(vec3(.67, .67, .50) * diffuse, diffuseColor.rgb, .5);`)},s}function w0(){const t=new si;t.moveTo(-.5,-.5),t.lineTo(.5,-.5),t.lineTo(.5,.04),t.quadraticCurveTo(.48,.28,0,.5),t.quadraticCurveTo(-.48,.28,-.5,.04),t.closePath();const e=new ii(t,12),o=e.attributes.uv;for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)+.5,o.getY(n)+.5);return e}function y0(){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d"),o=["#8f713d","#8f5243","#bda16a","#6a7d7b","#5f8587","#d5bd83"];e.fillStyle="#424950",e.fillRect(0,0,128,256);for(let a=-1;a<7;a++)for(let s=-1;s<4;s++){const i=s*33+a%2*17,r=a*43;e.beginPath(),e.moveTo(i,r-31),e.lineTo(i+16,r-7),e.lineTo(i,r+31),e.lineTo(i-16,r-7),e.closePath(),e.fillStyle=o[((s+2)*13+(a+2)*17)%o.length],e.fill(),e.strokeStyle="#313c41",e.lineWidth=2.7,e.stroke()}e.fillStyle="#333a3c",e.fillRect(62,0,4,256),e.fillRect(0,140,128,4);const n=new De(t);return n.colorSpace=ge,new ie({map:n,emissive:16766624,emissiveMap:n,emissiveIntensity:.1})}class M0{canvas=document.createElement("canvas");g;map;cells=new Map;columns=4;rows=32;constructor(){this.canvas.width=2048,this.canvas.height=2048,this.g=this.canvas.getContext("2d"),this.map=new De(this.canvas),this.map.colorSpace=ge,this.map.anisotropy=4}add(e,o,n,a){const s=[e,o,n,a].join("|"),i=this.cells.get(s);if(i!==void 0)return i;const r=this.cells.size;if(r>=128)return 0;this.cells.set(s,r);const l=r%4*512,d=Math.floor(r/4)*64,h=this.g;h.fillStyle=o,h.fillRect(l,d,512,64),h.strokeStyle=n,h.globalAlpha=.68,h.lineWidth=1.3,h.strokeRect(l+5,d+5,502,54),h.globalAlpha=1;const c=e.length<19?" ":"",f=e.split("").join(c);h.font=`${a?"bold 43px Georgia":"bold 40px Arial"}`,h.textAlign="center",h.textBaseline="middle";const m=Math.min(1,470/h.measureText(f).width);return h.save(),h.translate(l+256,d+34),h.scale(m,1),h.fillStyle=n,h.fillText(f,0,0),h.restore(),this.map.needsUpdate=!0,r}window(e,o){const n=`sash-${e}-${o}`,a=this.cells.get(n);if(a!==void 0)return a;const s=this.cells.size;this.cells.set(n,s);const i=s%4*512,r=Math.floor(s/4)*64,l=this.g;l.save(),l.translate(i,r),l.fillStyle=o?"#415856":"#b39b7e",l.fillRect(0,0,512,64);const d=l.createLinearGradient(0,0,48,63);return d.addColorStop(0,e?"#d6bb8d":"#95aeab"),d.addColorStop(.54,e?"#a89372":"#6b8483"),d.addColorStop(.56,e?"#c4a283":"#5e7776"),d.addColorStop(1,e?"#d3b08b":"#496665"),l.fillStyle=d,l.fillRect(16,3,480,57),l.fillStyle=e?"#c8b495":"#a5b9ae",l.globalAlpha=.39,l.beginPath(),l.moveTo(21,4),l.lineTo(180,4),l.lineTo(90,55),l.lineTo(21,55),l.fill(),l.fillRect(20,6,470,2),l.globalAlpha=1,l.fillStyle=o?"#738178":"#d1c5ac",l.fillRect(245,3,17,57),l.fillRect(16,26,480,2),o&&(l.fillStyle="#4c5f56",l.fillRect(20,50,472,8),l.fillStyle="#b69e77",l.fillRect(331,41,40,10),l.fillStyle="#92a09b",l.fillRect(395,44,35,7)),l.fillStyle=o?"#485949":"#e0d2b7",l.fillRect(0,0,512,2),l.fillRect(0,60,512,4),l.restore(),this.map.needsUpdate=!0,s}}class Oc{constructor(e,o=!1,n,a){this.scene=e,this.software=o,this.solids=n,this.coveredSolid=a;const s=o?{resolution:128,anisotropy:1}:void 0;this.flatRoad=me("asphalt","flat",s),this.flatPaving=me("paving","flat",s),o||(this.wetRoad=me("asphalt","wet")),this.simpleSurfaces={brick:me("brick","lite",s),stone:me("stone","lite",s),paving:me("paving","lite",s)};const i=o?5:7,r=v0();this.geo={box:new Na(1,1,1),post:new at(.5,.5,1,i),taper:new at(.34,.5,1,i),crown:new rn(.58,0),stone:new oi(.59,0),ball:new rn(.5,o?0:1),bulb:new ti(.54),cone:new ei(.5,1,o?5:8),circle:new at(.5,.5,1,o?24:56),face:new nn(1,1),gothic:w0(),roof:r,houseGable:o?r:x0(),tile:new nn(1,1).rotateX(-Math.PI/2),hill:new Qs(.5,o?9:14,o?3:5,0,Math.PI*2,0,Math.PI/2)};const l=()=>new ie({emissive:16777215,emissiveIntensity:0}),d=new sn;d.onBeforeCompile=u=>{u.uniforms.signalColors={value:this.signalColors},u.vertexShader=`attribute float plaqueCell;
uniform vec3 signalColors[4];
`+u.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz *= signalColors[int(plaqueCell + 0.5)];`)};const h=new sn({map:this.press.map}),c=new ie({map:this.press.map}),f=new ie({map:this.press.map,emissive:16777215,emissiveIntensity:0});for(const u of[h,c,f])u.onBeforeCompile=g=>{g.vertexShader=`attribute float plaqueCell;
`+g.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv = vec2((mod(plaqueCell,4.) + .003 + .994*uv.x)/4., (31.-floor(plaqueCell/4.)+.015+.97*uv.y)/32.);`),u===f&&(g.fragmentShader=g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb;`))};const m=new ie;this.mat={paint:m,brick:o?this.simpleSurfaces.brick:me("brick"),stone:o?this.simpleSurfaces.stone:me("stone"),road:o?this.flatRoad:me("asphalt"),paving:o?this.simpleSurfaces.paving:me("paving"),concrete:this.simpleSurfaces.paving,plaster:m,metal:m,marking:m,turf:o?new ie:b0(),water:new an({color:16777215,specular:8559515,shininess:40}),glass:o?new an({shininess:24,specular:10270902}):Di(h0(new qn({roughness:.07,metalness:.08,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.3}))),window:l(),churchWindow:y0(),lamp:l(),letter:h,sash:c,sashLit:f,facade:t0(o),envelope:m,signal:d};for(const u of["window","lamp"])this.mat[u].onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb;`)};if(o)for(const u of["paint","brick","stone","paving","window","lamp","facade","sash","sashLit"])s0(this.mat[u]);n&&tt.attachView(this),o?this.facingBoxes=mr():(ba.listen(u=>this.setRoadTier(u)),this.setRoadTier(ba.level))}scene;software;solids;coveredSolid;chunks=new Map;premiumChunks=new Map;refinedChunks=new Map;buckets=new Map;geo;mat;press=new M0;cx=1/0;cz=1/0;lastReach=-1;frustum=new Gt;vp=new ce;dir=new N;prevDir=new N;lastProjection=0;active=[];wetRoad;flatRoad;flatPaving;simpleSurfaces;pbrMaterials=new Map;envelopeMaterial;envelopeNight=0;facingBoxes;facingBuckets=new Set;masonryShadows=!1;signalColors=[7792301,4271401,1849651,16742244].map(e=>new q(e));nsGreen=!0;shadowsOn=!1;breakGroup=-1;breakItems=new Map;physicalSurfaces=!1;cosmetic=!1;premiumDetail=!1;modelVariant;refinedTrees;refinedBuildings=!1;isWet=!1;roadTier=0;streetRoad;streetMarking;roadLamps=[];lampVersion=0;roadLampKeys=new Set;lampView=new N(1/0,0,0);lampDir=new N;lampPick=[];lampStrength=-1;decals;decalsLoading=!1;roadCamera;tier="items";detail=!1;get hardwareDetail(){return!this.software}setRoadTier(e){const o=this.software?0:e;o!==this.roadTier&&(this.roadTier=o,o>0&&(this.streetRoad??=me("asphalt","street"),this.streetMarking??=or()),o>0&&!this.decals&&!this.decalsLoading&&(this.decalsLoading=!0,vi(()=>import("./roadDecals-DBEHDfA_.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(n=>{this.decals=new n.RoadDecals(this.scene)},n=>console.warn("Road decals unavailable",n)).finally(()=>{this.decalsLoading=!1})),o===0&&(this.decals?.update(this.roadCamera??new ni,0,!1),No([],0),this.lampStrength=-1),this.lastReach=-1,this.refreshSurfaces())}get roadDetail(){return{tier:this.roadTier,lamps:this.roadLamps.length,decals:this.decals?.stats??null,loading:this.decalsLoading}}addRoadLamp(e,o,n,a){const s=`${Math.round(e*2)}:${Math.round(o*2)}`;this.roadLampKeys.has(s)||(this.roadLampKeys.add(s),this.roadLamps.push({x:e,z:o,height:n,color:new q(a),key:s}))}updateRoadLamps(e,o){const n=this.roadTier>0&&o>.14&&e>.12?Math.min(1,(e-.12)/.5):0,a=this.roadCamera;if(!n||!a){this.lampStrength!==0&&(No([],0),this.lampStrength=0);return}a.getWorldDirection(fe);const s=a.position;if(this.lampStrength===n&&this.lampVersion===vo&&this.lampView.distanceToSquared(s)<.36&&this.lampDir.dot(fe)>.995)return;this.lampView.copy(s),this.lampDir.copy(fe),this.lampStrength=n,this.lampVersion=vo;const i=this.lampPick,r=6400,l=[];for(const d of go.size?[...this.roadLamps,...[...go].flat()]:this.roadLamps){const h=d.x-s.x,c=d.z-s.z,f=h*h+c*c;if(f>r)continue;const m=(h*fe.x+c*fe.z)/Math.sqrt(f+1e-6);m<-.2&&f>36||l.push([f*(m<.3?2.5:1),d])}l.sort((d,h)=>d[0]-h[0]),i.length=0;for(let d=0;d<Math.min(8,l.length);d++)i.push(l[d][1]);No(i,n)}shape(e,o,n,a,s,i,r,l,d="paint",h=0,c=0,f=0,m=-1){e==="ball"&&Math.max(s,i,r)<.6&&(e="bulb"),e==="box"&&n<1&&i<.2&&s>i&&r>i&&!f&&!c&&(e="tile",n+=i/2),Z.position.set(o,n,a),Z.scale.set(s,i,r),Z.rotation.set(f,h,c,"YXZ"),Z.updateMatrix(),this.record(e,o,a,l,d,m)}record(e,o,n,a,s,i){const r=typeof this.modelVariant=="object"&&this.modelVariant.refined;!this.cosmetic&&!this.premiumDetail&&!r&&this.recordSolid(e,o,n,s),!this.software&&s==="lamp"&&Z.position.y>=2.8&&Z.position.y<8&&this.solids&&r0(this.scene,o,n,Z.position.y,a,Z.rotation.y),!this.software&&s==="lamp"&&Z.position.y>=2.8&&Z.position.y<=14&&this.solids&&Math.max(Z.scale.x,Z.scale.z)>=.3&&this.addRoadLamp(o,n,Z.position.y,a),this.software&&((s==="glass"||s==="turf"||s==="concrete"||s==="plaster"||s==="metal"||s==="marking")&&(s="paint"),(e==="ball"||e==="stone")&&(e="crown"));let l;s==="greenNS"||s==="redNS"||s==="greenEW"||s==="redEW"?(l="signal",i=d0[s]):l=s;const d=e+"/"+l;let h=this.buckets.get(d);h||(h={shape:e,surface:l,items:[],next:[],cap:0},this.buckets.set(d,h));const c=Math.floor(o/32),f=Math.floor(n/32),m=`${c}:${f}`,u=r?this.refinedChunks:this.premiumDetail?this.premiumChunks:this.chunks;let g=u.get(m);g||(g={x:c,z:f,items:[],detail:[],mid:[],proxy:[],bounds:new Fa},u.set(m,g));const p=Z.matrix.elements,v=(Math.abs(p[0])+Math.abs(p[4])+Math.abs(p[8]))*.6+5,x=(Math.abs(p[1])+Math.abs(p[5])+Math.abs(p[9]))*.6+3,b=(Math.abs(p[2])+Math.abs(p[6])+Math.abs(p[10]))*.6+5;g.bounds.expandByPoint(fe.set(o-v,p[13]-x,n-b)),g.bounds.expandByPoint(fe.set(o+v,p[13]+x,n+b));const w={b:h,m:new Float32Array(p),c:ks(a),cell:i,radius:Math.hypot(v-5,x-3,b-5)};if(this.modelVariant!==void 0&&(w.variant=this.modelVariant),this.breakGroup>=0){w.base=w.m.slice();const M=this.breakItems.get(this.breakGroup);M?M.push(w):this.breakItems.set(this.breakGroup,[w])}g[this.detail?"detail":this.tier].push(w)}recordSolid(e,o,n,a){const s=this.solids;if(!s||this.tier==="proxy"||a==="lamp"||a==="water")return;const i=Z.matrix,{x:r,y:l,z:d}=Z.scale;if(e==="hill"||e==="stone"&&Math.min(r,d)>12){const m=this.geo[e==="stone"&&this.software?"crown":e];s.terrainGeometry(m,i);return}if(e==="roof"){s.terrainGeometry(this.geo.roof,i,!1);return}if(e!=="box"&&e!=="post"&&e!=="taper"&&e!=="stone"&&e!=="circle"||this.coveredSolid?.(o,n))return;const h=i.elements,c=(Math.abs(h[1])+Math.abs(h[5])+Math.abs(h[9]))/2,f=h[13]+c;if(!(f<.16||h[13]-c>11||r*l*d<.016||Math.min(r,l,d)<.039))if(this.breakGroup>=0&&tt.part(this.breakGroup,h[12],h[13],h[14]),e==="taper")s.cylinder(i);else if(e==="post")s.cylinder(i);else if(e==="stone")Math.max(r,d)>=.55&&s.terrainGeometry(this.geo[this.software?"crown":"stone"],i,!1);else if(e==="circle")s.terrainGeometry(this.geo.circle,i,!1);else{const m=f<1.4&&r>1.05&&d>1.05&&l<r*.3&&l<d*.3;s.box(i,m)}}box(e,o,n,a,s,i,r,l="paint",d=0){this.shape("box",e,o,n,a,s,i,r,l,d)}post(e,o,n,a,s,i,r="paint"){this.shape("post",e,o,n,a,s,a,i,r)}bar(e,o,n,a,s,i,r,l,d="paint",h="post",c=r){fe.set(a-e,s-o,i-n);const f=fe.length();f&&(Z.position.set((e+a)/2,(o+s)/2,(n+i)/2),Z.scale.set(r,f,c),Z.quaternion.setFromUnitVectors(m0,fe.multiplyScalar(1/f)),Z.updateMatrix(),this.record(r<.22?"box":h,Z.position.x,Z.position.z,l,d,-1))}plaque(e,o,n,a,s,i,r,l="#263e39",d="#f7dfa6",h=!0){const c=this.press.add(r,l,d,h);this.shape("face",e,o,n,a,s,1,16777215,"letter",i,0,0,c)}sash(e,o,n,a,s,i,r,l=!1){this.shape("face",e,o,n,a,s,1,16777215,r?"sashLit":"sash",i,0,0,this.press.window(r,l))}facade(e,o,n,a,s,i,r,l,d=0){this.shape("face",e,o,n,a,s,1,l,"facade",i,0,d,r)}refinedFacade(e,o,n,a,s,i,r,l,d=0){this.shape("face",e,o,n,a,s,1,l,"envelope",i,0,d,r)}refinedRoof(e,o,n,a,s,i,r,l,d){this.shape("houseGable",e,o,n,a,s,i,d,"envelope",r,0,0,l)}breakable(e,o,n,a,s,i,r){const l=this.breakGroup;this.breakGroup=tt.begin(e,o,n,a,s,i);try{r()}finally{tt.end(),this.breakGroup=l}}poseBreakable(e,o){const n=this.breakItems.get(e);if(n){if(o){const{x:a,y:s,z:i,dirX:r,dirZ:l,angle:d,slide:h,lift:c,spin:f}=o;Ra.set(l,0,-r).normalize(),Sa.makeTranslation(a+r*h,s+c,i+l*h).multiply($o.makeRotationY(f)).multiply($o.makeRotationAxis(Ra,d)).multiply($o.makeTranslation(-a,-s,-i))}for(const a of n){o?a.m.set(u0.fromArray(a.base).premultiply(Sa).elements):a.m.set(a.base);const s=a.b,i=s.pool,r=i?s.items.indexOf(a):-1;!i||r<0||r>=i.count||(i.instanceMatrix.array.set(a.m,r*16),i.instanceMatrix.addUpdateRange(r*16,16),i.instanceMatrix.needsUpdate=!0,s.faces&&(s.faces[r]=-1,s.boxFaces.view.x=NaN))}}}withPremiumDetail(e){if(this.software)return;const o=this.premiumDetail,n=this.tier;this.premiumDetail=!0;try{e()}finally{this.premiumDetail=o,this.tier=n}}withCosmetic(e){if(this.software)return;const o=this.cosmetic;this.cosmetic=!0;try{e()}finally{this.cosmetic=o}}withTreeModel(e,o){const n=this.modelVariant;this.modelVariant=e;try{o()}finally{this.modelVariant=n}}setRefinedTrees(e){this.refinedTrees!==e&&(this.refinedTrees=e,this.lastReach=-1)}setRefinedBuildings(e){e=e&&!this.software,this.refinedBuildings!==e&&(this.refinedBuildings=e,this.lastReach=-1)}withRefinement(e,o,n,a,s){if(this.software){a();return}const i=this.modelVariant,r=this.tier,l=n*n;try{this.modelVariant={x:e,z:o,distanceSq:l,refined:!1},a(),this.tier=r,this.modelVariant={x:e,z:o,distanceSq:l,refined:!0},s()}finally{this.modelVariant=i,this.tier=r}}gothic(e,o,n,a,s,i,r,l){this.shape("gothic",e,o,n,a,s,1,r,l,i)}stream(e,o,n,a){this.breakItems.size&&tt.frame(e,o,a,performance.now()/1e3),a&&(this.roadCamera=a,this.decals&&this.decals.update(a,this.roadTier>0?g0(this.roadTier):0,n>1));const s=Math.min(1500,n),i=a?a.projectionMatrix.elements[0]:0;a&&a.getWorldDirection(this.dir);const r=Math.abs(i-this.lastProjection)<=Math.abs(i)*.009;if(Math.abs(e-this.cx)<4&&Math.abs(o-this.cz)<4&&s===this.lastReach&&(!a||this.prevDir.dot(this.dir)>.99925)&&r){this.faceBoxes(a);return}if(this.cx=e,this.cz=o,this.lastReach=s,this.lastProjection=i,a){this.prevDir.copy(this.dir),this.vp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp);for(let u=0;u<4;u++)this.frustum.planes[u].constant+=3.5}const l=this.active;l.length=0;const d=!this.shadowsOn&&s<=180,h=s+36,c=Math.min(s+24,this.software?54:d?76:102),f=Math.min(s+24,this.software?114:d?154:210),m=this.refinedBuildings?this.refinedChunks:void 0;if(s>3)for(let u=Math.floor((e-h-96)/32);u<=Math.floor((e+h+96)/32);u++)for(let g=Math.floor((o-h-96)/32);g<=Math.floor((o+h+96)/32);g++){const p=`${u}:${g}`,v=this.chunks.get(p),x=this.physicalSurfaces?this.premiumChunks.get(p):void 0;if(!v&&!x&&!m)continue;const b=u*32+16-e,w=g*32+16-o,M=b*b+w*w,z=m&&M<f*f?m.get(p):void 0;!v&&!x&&!z||(v&&(M<=h*h||v.bounds.distanceToPoint(fe.set(e,5,o))<=s)&&(!a||this.frustum.intersectsBox(v.bounds))&&(l.push(v.items),M<c*c?l.push(v.detail):l.push(v.proxy),M<f*f&&l.push(v.mid)),x&&M<f*f&&(!a||this.frustum.intersectsBox(x.bounds))&&(l.push(x.mid),M<c*c&&l.push(x.detail)),z&&(!a||this.frustum.intersectsBox(z.bounds))&&(l.push(z.items,z.mid),M<(c+18)**2&&l.push(z.detail)))}for(const u of this.buckets.values())u.next.length=0;for(const u of l)for(const g of u){if(this.refinedTrees||m){const b=g.variant;if(typeof b=="number"){if(this.refinedTrees?.has(b))continue}else if(b){const w=!!m&&(b.x-e)**2+(b.z-o)**2<b.distanceSq;if(b.refined!==w)continue}}const p=g.m,v=Math.abs(p[12]-e)+Math.abs(p[14]-o),x=this.software?.0034+Math.min(.0042,Math.max(0,(v-24)*75e-6)):d?.0034+Math.min(.0016,Math.max(0,(v-36)*4e-5)):.0034;if(!(g.radius<v*x)){if(a){if(g.b.shape==="face"&&(g.b.surface==="facade"||g.b.surface==="envelope")&&(a.position.x-p[12])*p[8]+(a.position.y-p[13])*p[9]+(a.position.z-p[14])*p[10]<-7||this.software&&g.b.shape==="tile"&&Math.abs(p[5])<.001&&(a.position.x-p[12])*p[4]+(a.position.z-p[14])*p[6]<-.15)continue;fe.set(p[12],p[13],p[14]);const b=g.radius+v*.036;let w=!1;for(let M=0;M<6;M++)if(this.frustum.planes[M].distanceToPoint(fe)<-b){w=!0;break}if(w)continue}g.b.next.push(g)}}for(const u of this.buckets.values()){const g=u.next,p=u.items,v=g.length,x=p.length;let b=0,w=v;for(;b<Math.min(v,x)&&g[b]===p[b];)b++;if(b===v&&v===x)continue;if(v===x)for(;w>b&&g[w-1]===p[w-1];)w--;if(u.next=p,u.items=g,v>u.cap){const S=u.shape==="face"||u.surface==="signal"||u.surface==="envelope";u.pool&&(this.scene.remove(u.pool),u.pool.dispose(),S&&u.pool.geometry.dispose()),u.cap=Math.max(24,2**Math.ceil(Math.log2(v*1.08)));const R=u.shape==="box"&&(u.surface==="paint"||u.surface==="brick"||u.surface==="stone"||u.surface==="paving")?this.facingBoxes:void 0,T=R&&(u.surface==="paint"||a&&!this.masonryShadows)?R:void 0,P=S?this.geo[u.shape].clone():T??this.geo[u.shape];S&&P.setAttribute("plaqueCell",new Mt(new Float32Array(u.cap),1).setUsage(xe)),u.pool=new co(P,this.material(u),u.cap),R&&(u.faces=new Int8Array(u.cap).fill(-1),u.boxFaces??={view:new N(NaN,0,0),ortho:!1},this.facingBuckets.add(u)),u.pool.name=`City / ${u.shape} ${u.surface}`,u.pool.instanceMatrix.setUsage(xe),u.pool.instanceColor=new Mt(new Float32Array(u.cap*3),3).setUsage(xe),u.pool.castShadow=["paint","brick","glass","plaster","envelope"].includes(u.surface)&&!["circle","face"].includes(u.shape),u.pool.receiveShadow=!["letter","lamp","window"].includes(u.surface),u.pool.frustumCulled=!1,this.scene.add(u.pool),b=0}const M=u.pool;if(M.count=v,M.visible=v>0,b===w)continue;const z=M.instanceMatrix.array,y=M.geometry.attributes.plaqueCell;u.faces&&(u.faces.fill(-1,b,w),u.boxFaces.view.x=NaN);for(let S=b;S<w;S++){const R=g[S];z.set(R.m,S*16),M.setColorAt(S,R.c),y?.setX(S,R.cell)}const k=S=>{S.addUpdateRange(b*S.itemSize,(w-b)*S.itemSize),S.needsUpdate=!0};k(M.instanceMatrix),k(M.instanceColor),y&&k(y)}this.faceBoxes(a)}faceBoxes(e){if(!this.facingBoxes)return;const o=e instanceof ai,n=o?this.dir:e?.position;for(const{surface:a,pool:s,faces:i,boxFaces:r,items:l}of this.facingBuckets){if(!s?.visible||!i||!r)continue;const d=a==="paint";if(d&&!n)continue;const h=d||!!n&&!this.masonryShadows,c=h?this.facingBoxes:this.geo.box;if(s.geometry!==c)s.geometry=c,r.view.x=NaN;else if(!h||n&&o===r.ortho&&r.view.equals(n))continue;const f=s.instanceMatrix.array;let m=1/0,u=-1;for(let g=0;g<s.count;g++){const p=l[g].m,v=h&&n?o?ha(p,-n.x,-n.y,-n.z):ha(p,n.x-p[12],n.y-p[13],n.z-p[14]):-1;if(i[g]===v)continue;i[g]=v;const x=g*16;f.set(p,x),v>0&&ur(f,x,v),m=Math.min(m,g),u=g}h&&n&&(r.view.copy(n),r.ortho=o),!(u<0)&&(s.instanceMatrix.addUpdateRange(m*16,(u-m+1)*16),s.instanceMatrix.needsUpdate=!0)}}forShadowPool(e){for(const{pool:o,items:n}of this.buckets.values())o?.visible&&o.castShadow&&e(o,n)}material(e){if(e.surface==="envelope")return this.envelopeMaterial??=o0(),this.envelopeMaterial.emissiveIntensity=this.envelopeNight,this.envelopeMaterial;const o=za[e.surface];if(this.physicalSurfaces&&o){let n=this.pbrMaterials.get(o);return n||(n=me(o,"pbr",{resolution:o==="asphalt"?512:256}),this.pbrMaterials.set(o,n)),n}if(e.surface==="road")return this.shadowsOn?this.isWet&&this.wetRoad?this.wetRoad:this.mat.road:this.roadTier>0&&this.streetRoad?this.streetRoad:this.flatRoad;if(!this.shadowsOn){if(e.surface==="marking"&&this.roadTier>0&&this.streetMarking)return this.streetMarking;if(e.surface==="paving"&&e.shape==="tile")return this.flatPaving;if(e.surface==="brick"||e.surface==="stone"||e.surface==="paving")return this.simpleSurfaces[e.surface]}return this.mat[e.surface]}refreshSurfaces(){for(const e of this.buckets.values())za[e.surface]&&e.pool&&(e.pool.material=this.material(e))}setSurfaceQuality(e){const o=e&&!this.software;o!==this.physicalSurfaces&&(this.physicalSurfaces=o,this.lastReach=-1,this.refreshSurfaces())}shadows(e){this.shadowsOn=e&&!this.software,this.masonryShadows=e,this.lastReach=-1,this.refreshSurfaces()}updateLight(e,o,n,a){Ki(o,a),this.updateRoadLamps(e,o),this.envelopeNight=.68*e,this.envelopeMaterial&&(this.envelopeMaterial.emissiveIntensity=this.envelopeNight),this.mat.window.emissiveIntensity=1.15*e,this.mat.facade.emissiveIntensity=.63*e,this.mat.glass instanceof qn&&(this.mat.glass.envMapIntensity=1.6*Ui.reflections.value),this.mat.sashLit.emissiveIntensity=.92*e,this.mat.churchWindow.emissiveIntensity=.08+1.21*e,this.mat.lamp.emissiveIntensity=2.2*e+.1;const s=o>.14;s!==this.isWet&&(this.isWet=s,this.refreshSurfaces()),this.wetRoad?.color.setRGB(1-.36*o,1-.32*o,1-.26*o),a&&(this.flatRoad.color.copy(a),this.flatPaving.color.copy(a),this.streetRoad?.color.copy(a));const i=Math.floor(n/8)%2===0;i!==this.nsGreen&&(this.nsGreen=i,this.signalColors[0].setHex(i?7792301:1849651),this.signalColors[1].setHex(i?4271401:16742244),this.signalColors[2].setHex(i?1849651:7792301),this.signalColors[3].setHex(i?16742244:4271401))}}function xt(t,e,o,n,a,s,i,r,l="paint",d=0){t.box(e,o,n,a,s,i,r,l,d),o-s/2>11&&t.solids?.boxAt?.(e,o,n,a,s,i,d)}function Fn(t,e,o,n,a,s,i,r=0,l=!0){t.tier=r>0?"items":"mid",r>0?t.box(e,r+n*.22,o,n*.08,n*.66,n*.08,7492928):t.shape("taper",e,r+n*.26,o,n*.054,n*.52,n*.057,7492928);const h=i>.87;if(t.tier="items",!l)return;if(h){t.shape("cone",e,r+n*.58,o,a*1.65,n*.91,a*1.65,s),t.tier="mid",t.shape("cone",e,r+n*.78,o,a*1.05,n*.49,a*1.05,s),t.tier="items";return}t.shape("crown",e,r+n*.68,o,a*1.72,n*.64,a*1.73,s,"paint",i*6,i*.22),t.tier="detail";const c=ks(s).clone().multiplyScalar(1.12),f=c.getHex();t.shape("crown",e+a*.4,r+n*.7,o-a*.15,a*1.15,n*.47,a*1.3,f,"paint",i*3,-.22),i<.54&&t.shape("crown",e-a*.31,r+n*.81,o+a*.12,a*1.23,n*.42,a*1.2,s,"paint",i,i*.37),t.tier="items"}function zs(t,e,o,n){const a=(s,i)=>[e+s*Math.cos(n)+i*Math.sin(n),o-s*Math.sin(n)+i*Math.cos(n)];for(const s of[-.21,0,.21]){const[i,r]=a(0,s);t.box(i,.55,r,2.2,.095,.16,12094560,"paint",n)}for(const s of[.83,1.06]){const[i,r]=a(0,-.32);t.box(i,s,r,2.2,.16,.09,11238483,"paint",n)}for(const s of[-.78,.78]){const[i,r]=a(s,-.13);t.box(i,.33,r,.14,.65,.6,Qe,"paint",n)}}function k0(t,e,o,n=5.3){t.post(e,.21,o,.65,.38,Qe),t.shape("taper",e,.78,o,.42,1.05,.42,Qe),t.post(e,n*.51,o,.145,n-.7,Qe),t.post(e,n-.12,o,.49,.12,Qe),t.shape("stone",e,n+.17,o,.57,.66,.57,16770990,"lamp"),t.shape("cone",e,n+.6,o,.7,.26,.7,Qe),t.post(e,n+.81,o,.07,.27,Qe)}function Gc(t,e,o,n,a){t.box(e,.19,o,n,.32,a,f0),t.box(e,.37,o,n-.24,.09,a-.24,5986117);for(let s=0;s<Math.max(4,Math.floor(n*1.25));s++){const i=e+(s*.618%1-.5)*(n-.6),r=o+(s*.391%1-.5)*(a-.48);t.shape("crown",i,.49,r,.62,.43,.66,6650962),t.shape("crown",i+.06,.68,r,.32,.25,.35,[14992232,14852198,13136998][s%3])}}const wt=24,Vo=104,z0=[ue.colerCreek,ue.memorialPool,ue.northLake,ue.museumPond],kn=new WeakMap,mt=new So,Ss=(t,e)=>`${t}:${e}`;function Rs(t,e,o,n,a,s,i,r){const l=a*.85;for(const u of z0)if(he(u,e,o)>=-l)return;const d=(r?.(e,o)??-.09)+.005;mt.position.set(e,d,o),mt.rotation.y=n,mt.scale.set(a,s,a),mt.updateMatrix();const h=mt.matrix.elements;if(r){const u=a*.5,g=r(e-u,o),p=r(e+u,o),v=r(e,o-u),x=r(e,o+u),b=(p-g)/a,w=(x-v)/a;if(!Number.isFinite(d+b+w)||Math.hypot(b,w)>.95||Math.max(Math.abs((g+p)*.5-d),Math.abs((v+x)*.5-d))>.32)return;h[1]=h[0]*b+h[2]*w,h[9]=h[8]*b+h[10]*w}let c=kn.get(t);c||kn.set(t,c=new Map);const f=Ss(Math.floor(e/wt),Math.floor(o/wt));let m=c.get(f);m||c.set(f,m=[]),m.push({x:e,y:d,z:o,reach:l,distance:0,transform:mt.matrix.clone(),tint:new q(i)})}function S0(){const t=[],e=[],o=[],n=[[-.54,-.23,.48,.49,.029,.12],[-.39,.32,2.53,.34,.023,.09],[-.19,-.46,2.89,.38,.022,.11],[-.03,.08,1.17,.56,.035,.17],[.18,.38,.29,.43,.024,.11],[.34,-.09,2.18,.28,.026,.08],[.56,-.3,.87,.37,.02,.13],[.6,.42,3.02,.53,.029,.18]];for(const[s,i,r,l,d,h]of n){const c=Math.cos(r),f=Math.sin(r),m=t.length/3,u=(g,p,v,x)=>{t.push(s+c*g-f*v,p,i+f*g+c*v),o.push(x,x,x*.92)};u(-d,0,0,.52),u(d,0,0,.52),u(-d*.64,l*.58,h*.37,.9),u(d*.64,l*.58,h*.37,.9),u(0,l,h,1.12),e.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}const a=new Pe;return a.setAttribute("position",new ee(t,3)),a.setAttribute("color",new ee(o,3)),a.setIndex(e),a.computeVertexNormals(),a}function $c(t){const e=kn.get(t);if(!e?.size)return;const o={value:0},n={value:0},a=new ie({vertexColors:!0,side:lt});a.onBeforeCompile=g=>{g.uniforms.regionalGrassTime=o,g.uniforms.regionalGrassRange=n,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform float regionalGrassTime;
uniform float regionalGrassRange;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 patchOffset = instanceMatrix[3].xyz;
float travel = 0.086 * patchOffset.x + 0.052 * patchOffset.z;
float strength = 0.59 + 0.37 * sin(regionalGrassTime * 0.96 - travel);
float tipFlex = transformed.y * transformed.y;
transformed.x += (0.60 * strength + 0.21 * sin(regionalGrassTime * 2.7 + travel + position.z * 3.7)) * tipFlex;
transformed.z += 0.34 * strength * tipFlex;
transformed.y *= 1.0 - smoothstep(regionalGrassRange - 13.0, regionalGrassRange, length(patchOffset - cameraPosition));`)};const s=new co(S0(),a,Vo);s.name="Ozark grass and sedge clusters",s.count=0,s.visible=!1,s.frustumCulled=!1,s.instanceMatrix.setUsage(xe),s.instanceColor=new Mt(new Float32Array(Vo*3),3).setUsage(xe),t.add(s);const i=new ce,r=new Gt,l=new Dn,d=new N,h=new N,c=new N(1/0,1/0,1/0),f=[];let m=0,u=0;return(g,p,v,x)=>{if(!v||!p||!x||p.position.y>57){s.visible=!1,u=0;return}o.value=g,n.value=x;const b=p.projectionMatrix.elements[0];if(p.getWorldDirection(d),u===x&&Math.abs(m-b)<.006&&c.distanceToSquared(p.position)<4&&h.dot(d)>.9993)return;u=x,m=b,c.copy(p.position),h.copy(d);const{x:w,y:M,z}=p.position,y=x*x;r.setFromProjectionMatrix(i.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)),f.length=0;for(let S=Math.floor((w-x)/wt);S<=Math.floor((w+x)/wt);S++)for(let R=Math.floor((z-x)/wt);R<=Math.floor((z+x)/wt);R++){const T=e.get(Ss(S,R));if(T)for(const P of T)P.distance=(P.x-w)**2+(P.y-M)**2+(P.z-z)**2,!(P.distance>y)&&(l.center.set(P.x,P.y+.3,P.z),l.radius=P.reach+2.7,r.intersectsSphere(l)&&f.push(P))}f.sort((S,R)=>S.distance-R.distance);const k=Math.min(Vo,f.length);for(let S=0;S<k;S++){const R=f[S];s.setMatrixAt(S,R.transform),s.setColorAt(S,R.tint)}s.count=k,s.visible=k>0,s.visible&&(s.instanceMatrix.addUpdateRange(0,k*16),s.instanceMatrix.needsUpdate=!0,s.instanceColor.addUpdateRange(0,k*3),s.instanceColor.needsUpdate=!0)}}const xo=["oak","maple","shortleaf pine","flowering dogwood"];function Nn(t){let e=t>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}const Ps={oak:[109,136,68],maple:[116,144,74],"shortleaf pine":[106,135,76],"flowering dogwood":[117,142,80]},Me=256,R0=Math.PI*2;function bo([t,e,o],n){return`rgb(${Math.round(t*n)},${Math.round(e*n)},${Math.round(o*n)})`}function P0(t,e,o,n,a){const s=Ps[e],i=e==="oak"?4:e==="maple"?3:1;t.beginPath(),t.moveTo(0,0);for(const r of[-1,1])for(let l=0;l<i;l++){const d=r===-1?l:i-1-l,h=(d+.05)/i,c=(d+1)/i,f=n*Math.sin(Math.PI*(d+.45)/i)**.6,m=r===-1?c:h,u=e==="maple"?.27:.54;t.quadraticCurveTo(r*f*1.16,-o*(h+c)*.52,r*n*Math.sin(m*Math.PI)*(i===1?0:u),-o*m)}t.closePath(),t.fillStyle=bo(s,a),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(n*.12,-o*.32,0,-o*.8),t.lineWidth=.42,t.strokeStyle=bo(s,a*1.28),t.stroke()}function C0(t,e,o,n){const a=Ps["shortleaf pine"];t.fillStyle=bo(a,o*.76),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(-e*.35,-e*.32,-e*.22,-e*.69),t.lineTo(-e*.07,-e*.91),t.lineTo(e*.14,-e*.78),t.quadraticCurveTo(e*.34,-e*.43,0,0),t.fill(),t.beginPath();for(let s=0;s<12;s++){const i=s%2?1:-1,r=e*s*.054,l=(2.1+n()*5.6)*i;t.moveTo(0,-r),t.quadraticCurveTo(l*.75,-r-e*.14,l,-r-e*(.28+n()*.13))}t.lineWidth=1.12,t.strokeStyle=bo(a,o),t.stroke()}function _0(){const t=document.createElement("canvas");t.width=Me*xo.length,t.height=Me*2;const e=t.getContext("2d");for(const[n,a]of xo.entries())for(let s=0;s<2;s++){const i=Nn(14031+n*591+s*8107),r=n*Me+Me*.5,l=s*Me+Me*.5,d=a==="shortleaf pine",h=d?8:7;e.save(),e.beginPath(),e.rect(n*Me+3,s*Me+3,Me-6,Me-6),e.clip(),e.translate(r,l);for(let c=0;c<h;c++){const f=R0*c/h+(i()-.5)*.54,m=53+i()*39,u=Math.cos(f),g=Math.sin(f),p=(i()-.5)*24;e.strokeStyle="#74684a",e.lineWidth=d?.85:1.15,e.beginPath(),e.moveTo(u*9,g*9),e.quadraticCurveTo(u*m*.46-g*p,g*m*.46+u*p,u*m,g*m),e.stroke();const v=d?20:31;for(let x=0;x<v;x++){const b=.12+i()*.9,w=(i()-.5)*(63-b*29)+p*(1-b),M=u*m*b-g*w,z=g*m*b+u*w,y=(9.1+i()*10.7)*(d?1:1.13),k=y*(.33+i()*.24),S=(.69+i()*.51)*(.82+.2*b);e.save(),e.translate(M,z),e.rotate(f+Math.PI*.5+(i()-.5)*2.9),d?C0(e,y,S,i):P0(e,a,y,k,S),e.restore()}}e.restore()}const o=new De(t);return o.colorSpace=ge,o.anisotropy=4,o.wrapS=o.wrapT=ri,Ao(_o.roadside,o)}function A0(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),o=Nn(625312);e.fillStyle="#978572",e.fillRect(0,0,128,128);for(let a=0;a<880;a++){const s=o()*128,i=o()*128,r=65+Math.round(o()*165);e.strokeStyle=`rgba(${r},${Math.round(r*.9)},${Math.round(r*.78)},.33)`,e.lineWidth=.2+o()*1.6,e.beginPath(),e.moveTo(s,i),e.quadraticCurveTo(s+(o()-.5)*5,i+11,s+(o()-.5)*4,i+4+o()*29),e.stroke()}const n=new De(t);return n.colorSpace=ge,n.anisotropy=4,Ao(_o.bark,n)}const te={x:-416,z:-1490,radiusX:198.5,radiusZ:175,surface:.195},Ve={x:-416,z:-1314,yaw:Math.PI},T0=6,jo=.962,qo=.68,E0=.78,L0=1.85,ut=(t,e)=>-Math.expm1(-t*e),ke=t=>Number.isFinite(t)?t:0,Cs=.002,Jt=t=>{const e=oe(t,0,1);return e*e*(3-2*e)};function pt(t,e,o,n,a,s,i){if(!t)return 1;const r=a-e,l=s-o,d=i-n,h=Math.hypot(r,l,d);if(h<=1e-6)return 1;const c=1+Cs/h,f=t(e,o,n,e+r*c,o+l*c,n+d*c);return f>=1?1:Math.max(0,f*c-(c-1))}function Ca(t,e,o,n){const a=t.surface-Ce(t,e,n),s=1-oe((t.surface-o)*2.7,0,1),i=oe((1.08-a)/.81,0,1)*s;return o+Math.max(0,i*.32-Math.max(0,o-t.surface))}function Un(t,e){return Math.hypot((t-te.x)/te.radiusX,(e-te.z)/te.radiusZ)}function D0(t,e){const o=oe((1-Un(t,e))/.43,0,1);return te.surface-(.24+10.5*o**.87)}function W0(t,e,o){return oe((1-Un(t,e))*16,0,1)*(.062*Math.sin(t*.29+e*.19+o*1.55)+.035*Math.sin(t*-.22+e*.48-o*1.25))}function Qt(){return{x:Ve.x,z:Ve.z-17.85,y:te.surface,yaw:Ve.yaw,speed:0,stroke:0,roll:0,freestyle:0}}function _s(t,e,o){const a=he(t,e-.25,o)-he(t,e+.25,o),s=he(t,e,o-.25)-he(t,e,o+.25),i=Math.hypot(a,s);return i>1e-6?{x:a/i,z:s/i}:{x:0,z:1}}function wo(t,e,o,n){const a=he(t,e,o),s=_s(t,e,o);for(const i of[0,.75,1.5])for(const r of[0,.88,-.88]){const l=Math.max(0,a)+E0+i,d=e+s.x*l+s.z*r,h=o+s.z*l-s.x*r;if(!(he(t,d,h)>-.22||n&&!n(d,h)))return{x:d,z:h,yaw:Math.atan2(s.x,s.z)}}return null}function I0(t,e,o,n){const a=wo(t,e,o,n);if(a)return a;let s=null,i=1/0;for(const r of Cr(t,32)){const l=(r.x-e)**2+(r.z-o)**2;if(l>=i)continue;const d=wo(t,r.x,r.z,n);d&&(s=d,i=l)}return s}class Vc{mode=null;pose=Qt();previous=Qt();blended=Qt();body=null;resume=Ve;climb=null;air=1;dampClothes=0;recovering=!1;contact={x:0,z:0,hit:!1,nx:0,nz:0};vx=0;vz=0;vy=0;get safeExit(){return this.resume}get bodyId(){return this.body?.id??null}get surface(){return this.body?.surface??te.surface}get depth(){return Math.max(0,this.surface-this.pose.y)}get breath(){return this.air}get wetness(){return this.dampClothes}get resurfacing(){return this.recovering}get climbProgress(){return this.climb?oe(this.climb.time/qo,0,1):0}get freestyle(){return this.mode==="swim"?this.pose.freestyle:0}bottom(e,o){return this.body?Ce(this.body,e,o):D0(e,o)}wave(e,o,n){return this.body?.id==="northLake"||!this.body?W0(e,o,n):0}nearLaunch(e,o){return Math.hypot(e-Ve.x,o-Ve.z)<T0}nearShore(e,o,n=""){return!!ga(e,o,n)}enter(e,o,n){return this.mode||!this.nearLaunch(o,n)?!1:(this.begin(e,ue.northLake,Qt(),Ve),!0)}enterShore(e,o,n,a="",s){if(this.mode||!Number.isFinite(e)||!Number.isFinite(o))return!1;const i=ga(e,o,a);if(!i)return!1;const r=i.room?i.exits?.at(-1):I0(i,e,o,s)??i.exits?.at(-1);return r?(this.begin("swim",i,{x:e,z:o,yaw:ke(n),y:i.surface,speed:0,stroke:0,roll:0,freestyle:0},r),!0):!1}begin(e,o,n,a){this.mode=e,this.body=o,this.resume=a,this.air=1,this.recovering=!1,this.climb=null,e!=="kayak"&&(this.dampClothes=1),Object.assign(this.pose,n),Object.assign(this.previous,this.pose),this.vx=this.vz=this.vy=0}ladder(){const e=this.body;if(!e?.ladders||this.mode==="kayak"||this.depth>.35)return null;let o=null,n=L0;for(const a of e.ladders){const{exit:s,rungs:i}=a;if((this.pose.x-i.x)*Math.sin(s.yaw)+(this.pose.z-i.z)*Math.cos(s.yaw)>.06)continue;const l=Math.hypot(s.x-this.pose.x,s.z-this.pose.z);l>=n||(o=a,n=l)}return o}get exitKind(){return this.climb||this.ladder()?"ladder":!this.body?.room&&this.body&&this.mode!=="kayak"&&this.depth<=.35&&he(this.body,this.pose.x,this.pose.z)<1.8?"shore":null}leave(e=!1,o){const n=this.body;if(!this.mode||!n||this.climb)return null;const a=this.ladder();if(e&&a&&(!o||o(a.exit.x,a.exit.z)))return this.climb={from:{...this.pose},ladder:a,time:0},this.vx=this.vz=this.vy=this.pose.speed=0,null;const s=this.exitKind==="shore"?wo(n,this.pose.x,this.pose.z,o):null;return this.finish(s??this.resume)}finish(e){return this.clear(),e}reset(){this.clear(),this.dampClothes=0}clear(){this.mode=null,this.body=null,this.resume=Ve,this.climb=null,this.air=1,this.recovering=!1,this.pose.freestyle=this.previous.freestyle=this.blended.freestyle=0,this.vx=this.vz=this.vy=0}dry(e){!this.mode&&e>0&&Number.isFinite(e)&&(this.dampClothes=Math.max(0,this.dampClothes-e/30))}get submerged(){return!!this.mode&&this.mode!=="kayak"&&this.depth>.46}get prompt(){return this.climb?this.body?.room?"Climbing onto the pool deck":"Climbing onto the dock":this.recovering?"Catch your breath at the surface":this.mode==="kayak"?"Paddle out and steer across the lake":this.submerged?"Swim underwater · ascend to the surface":this.mode==="scuba"?"Hold dive to explore beneath the surface":"Swim, tread water or dive"}step(e,o,n,a=0,s=0,i,r){const l=this.mode,d=this.body;if(!l||!d||!(e>0)||!Number.isFinite(e))return;if(Object.assign(this.previous,this.pose),this.climb)return this.advanceClimb(Math.min(e,.15),d);const h=oe(ke(o.forward),-1,1),c=oe(ke(o.side),-1,1),f=oe(ke(o.vertical),-1,1),m=ke(n),u=Math.hypot(ke(a),ke(s)),g=u>0?Math.min(u,24)/u:0;let p=Math.min(e,.15);const v=l==="swim"&&o.freestyle?1:0,x=r&&l!=="kayak"&&!d.room?(b,w,M,z,y,k)=>r(b,Ca(d,b,w,M),M,z,Ca(d,z,y,k),k):r;for(;p>1e-7;){const b=Math.min(p,.008333333333333333);this.pose.freestyle+=(v-this.pose.freestyle)*ut(8,b);const w=this.integrate(b,l,d,h,c,f,m,ke(a)*g,ke(s)*g,i,x);if(w)return this.finish(w);p-=b}}advanceClimb(e,o){const n=this.climb;n.time+=e;const{from:a,ladder:s}=n,i=s.exit;if(n.time>=qo)return this.finish(i);const r=n.time/qo,l=Jt(r),d=this.pose;if(s.deckHeight!==void 0){const h=Jt(r/.24),c=Jt((r-.72)/.28),f=Jt((r-.12)/.6),m=s.rungs.x-Math.sin(i.yaw)*.33,u=s.rungs.z-Math.cos(i.yaw)*.33,g=a.x+(m-a.x)*h,p=a.z+(u-a.z)*h;d.x=g+(i.x-g)*c,d.z=p+(i.z-p)*c,d.y=a.y+(s.deckHeight+.36-a.y)*f}else d.x=a.x+(i.x-a.x)*l,d.z=a.z+(i.z-a.z)*l,d.y=a.y+(o.surface-a.y)*l+Math.sin(r*Math.PI/2)*.22;d.yaw=a.yaw+Lo(a.yaw,i.yaw)*l,d.stroke+=e*4.4,d.roll*=1-ut(8,e)}integrate(e,o,n,a,s,i,r,l,d,h,c){const f=this.pose,m=o==="kayak",u=m?a<0?1.8:5.05:o==="scuba"?2.05:this.submerged?1.74:2.32;let g,p;if(m)f.yaw+=s*(1.3-Math.min(.5,f.speed*.092))*e*(a<-.12?-.76:1),g=Math.sin(f.yaw)*a*u+l*.043,p=Math.cos(f.yaw)*a*u+d*.043;else{const z=Math.max(1,Math.hypot(a,s)),y=Math.sin(r),k=Math.cos(r);g=(y*a+k*s)*u/z,p=(k*a-y*s)*u/z,Math.hypot(g,p)>.06&&(f.yaw+=Lo(f.yaw,Math.atan2(g,p))*ut(6.4,e))}const v=ut(m?1.55:3.4,e);if(this.vx+=(g-this.vx)*v,this.vz+=(p-this.vz)*v,this.moveAcross(e,c),m){const z=Un(f.x,f.z);if(z>jo){f.x=te.x+(f.x-te.x)*jo/z,f.z=te.z+(f.z-te.z)*jo/z;const y=(f.x-te.x)/te.radiusX**2,k=(f.z-te.z)/te.radiusZ**2,S=Math.hypot(y,k);this.keepTangent(y/S,k/S)}}else{const z=he(n,f.x,f.z),y=n.room?.28:.075;if(z<=y){const C=_s(n,f.x,f.z),_=Math.max(this.vx*C.x+this.vz*C.z,g*C.x+p*C.z);if(!n.room&&z<=.075&&_>.28&&this.depth<.31){const D=wo(n,f.x,f.z,(L,O)=>(!h||h(L,O))&&(!c||c(f.x,n.surface+.25,f.z,L,n.surface+.25,O)>=1));if(D)return D}f.x-=C.x*(y-z),f.z-=C.z*(y-z),this.keepTangent(C.x,C.z)}this.updateBreath(e,i,o);const k=o==="scuba"?.74:.35,S=this.bedLevel(n,k,c),R=o==="swim"&&i===0?.56:0,T=this.recovering?1.75:i*(o==="scuba"?1.68:1.12)+R;this.vy+=(T-this.vy)*ut(5.7,e);const P=f.y+this.vy*e,A=oe(P,S,n.surface),E=A-f.y,B=pt(c,f.x,f.y,f.z,f.x,A,f.z);f.y+=E*B,f.y!==P&&(this.vy=0)}f.speed=Math.hypot(this.vx,this.vz);const x=m?2.55*Math.min(1.5,f.speed/2.9):1.9+Math.min(1,f.speed/2.32)*3;f.stroke+=x*e;const w=1-.85*(o==="swim"?1-oe(this.depth*2.7,0,1):0)*(1-f.freestyle),M=m?-s*Math.min(f.speed*.032,.13):Math.sin(f.stroke)*Math.min(.2,f.speed*.08)*w;f.roll+=(M-f.roll)*ut(6,e)}moveAcross(e,o){const n=this.pose,a=this.vx*e,s=this.vz*e,i=pt(o,n.x,n.y,n.z,n.x+a,n.y,n.z+s);if(n.x+=a*i,n.z+=s*i,!o||i>=1)return;const r=a*(1-i),l=s*(1-i);let d=1,h=1;if(Math.abs(r)>1e-6&&(d=pt(o,n.x,n.y,n.z,n.x+r,n.y,n.z),n.x+=r*d),Math.abs(l)>1e-6&&(h=pt(o,n.x,n.y,n.z,n.x,n.y,n.z+l),n.z+=l*h),d<1&&h<1){const c=2*Cs;this.slideOffContact(o,-Math.sign(a)*c,0,0,l*(1-h))?h=1:this.slideOffContact(o,0,-Math.sign(s)*c,r*(1-d),0)&&(d=1)}d<1&&(this.vx=0),h<1&&(this.vz=0)}slideOffContact(e,o,n,a,s){const i=this.pose,r=i.x+o,l=i.z+n;return e(i.x,i.y,i.z,r,i.y,l)<1||pt(e,r,i.y,l,r+a,i.y,l+s)<1?!1:(i.x=r+a,i.z=l+s,!0)}keepTangent(e,o){const n=Math.max(0,this.vx*e+this.vz*o);this.vx-=n*e,this.vz-=n*o}bedLevel(e,o,n){const a=this.pose;let s=-1/0;for(const i of gs[e.id]??[]){if(a.y+.3<i.bottom||a.y-o>i.top+.025||!gn(a.x-i.x,a.z-i.z,.28,i.w/2,i.d/2,this.contact))continue;const r=i.top+o;if(a.y>=r-.027)s=Math.max(s,r);else{const l=i.x+this.contact.x,d=i.z+this.contact.z,h=pt(n,a.x,a.y,a.z,l,a.y,d);a.x+=(l-a.x)*h,a.z+=(d-a.z)*h,this.keepTangent(-this.contact.nx,-this.contact.nz)}}return Math.min(e.surface,Math.max(s,Ce(e,a.x,a.z)+o))}updateBreath(e,o,n){this.submerged?(this.air=Math.max(0,this.air-e/(n==="scuba"?100:14)),this.air<=.05&&(this.recovering=!0)):this.depth<.17&&(this.air=Math.min(1,this.air+e*.54),this.recovering&&o>=0&&this.air>=.35&&(this.recovering=!1))}sample(e){const o=this.pose,n=this.previous,a=this.blended,s=oe(ke(e),0,1);return a.x=n.x+(o.x-n.x)*s,a.y=n.y+(o.y-n.y)*s,a.z=n.z+(o.z-n.z)*s,a.yaw=n.yaw+Lo(n.yaw,o.yaw)*s,a.speed=n.speed+(o.speed-n.speed)*s,a.roll=n.roll+(o.roll-n.roll)*s,a.stroke=n.stroke+(o.stroke-n.stroke)*s,a.freestyle=n.freestyle+(o.freestyle-n.freestyle)*s,a}}const B0={tigers:{brick:9653569,coping:15130320,panel:11576468,glass:7706267,frame:5332578},wolverines:{brick:10643791,coping:13617849,panel:7503236,glass:7770777,frame:4279125}};function jc(t,e,o,n){if(o.id!=="tigers"&&o.id!=="wolverines")return!1;const a=B0[o.id],{x:s,z:i,w:r,d:l,h:d}=e;if(e.kind==="glass")return F0(t,e,a,n),!0;if(e.kind!=="brick"&&e.kind!=="gym")return!1;if(t.box(s,d/2,i,r,d,l,a.brick,"brick"),t.box(s,.66,i,r+.1,1.32,l+.1,a.panel,"stone"),n||t.box(s,d-.32,i,r+.16,.38,l+.16,a.frame),t.box(s,d+.26,i,r+.64,.52,l+.64,a.coping,"stone"),e.kind==="gym"){const m=d-1.32;t.box(s,m,i,r+.2,.6,l+.2,o.stadium?.color??a.frame),t.box(s-r*.12,d+1.31,i,r*.68,1.62,l*.71,a.panel),n||t.box(s-r*.12,d+2.18,i,r*.7,.12,l*.72,a.coping,"stone");for(const u of[-1,1]){const g=i+u*(l/2+.052);if(n&&o.id==="wolverines")for(const p of[-.27,.27])t.facade(s+p*r,d-3.4,g,r*.25,1.58,u>0?0:Math.PI,j.office,a.brick);else{t.box(s,d-3.4,g,r-6,1.59,.09,a.frame);for(const p of[-.32,-.21,.21,.32])t.box(s+p*r,d-3.4,g+u*.03,r*.096,1.27,.085,a.glass,"glass")}}return!0}t.box(s,5.27,i,r+.1,.22,l+.1,a.coping,"stone");const h=t.detail;for(const m of[-1,1])for(const u of[!1,!0]){const g=u?l:r,p=m*((u?r:l)/2+.06),v=Math.max(3,Math.round(g/8.2)),x=g/v,b=u?m*Math.PI/2:m<0?Math.PI:0;for(let w=0;w<v;w++){const M=(w+.5)*x-g/2,z=s+(u?p:M),y=i+(u?M:p);for(const k of[2.9,7.22])n?t.facade(z,k,y,x*.68,2.1,b,j.office,a.brick):(t.box(z,k,y,x*.62,1.8,.09,a.glass,"glass",b),t.detail=!0,t.box(z,k-.93,y,x*.68,.14,.32,a.coping,"stone",b),t.detail=h)}}const c=o.id==="tigers"?r*.29:-r*.24,f=o.id==="tigers"?3.36:1.94;return t.box(s+c,d+.5+f*.5,i-l*.16,r*.26,f,l*.56,a.panel,"stone"),n||(t.box(s+c,d+.62+f,i-l*.16,r*.27,.24,l*.58,a.coping,"stone"),t.box(s-c,d+.73,i+l*.17,6,.42,3.4,a.frame)),!0}function F0(t,e,o,n){const{x:a,z:s,w:i,d:r,h:l}=e,d=s+r*.5;t.box(a,l*.5,s,i,l,r,o.glass,"glass"),t.box(a,l+.16,s,i+.64,.32,r+.7,o.coping,"stone"),n||t.box(a,.31,d+.032,i,.62,.1,o.panel,"stone");const h=n?[3.2]:[3.2,6.08,l-.45];for(const m of h)t.box(a,m,d+.063,i+.08,.13,.17,o.frame);const c=Math.round(i/3.3),f=i/c;for(let m=0;m<c;m++){const u=a+(m+.5)*f-i*.5;t.facade(u,1.88,d+.08,f-.075,2.48,0,j.office,11907237),t.facade(u,5.99,d+.08,f-.075,5.5,0,j.office,11907237)}for(const m of[-1,1]){const u=a+m*(i/2+.039);t.facade(u,l*.5,s,r-.1,l-.58,m*Math.PI/2,j.office,10791593),n||t.box(u,l*.5,d+.07,.22,l,.24,o.frame)}t.box(a,3.24,d+.63,10.6,.19,1.5,n?o.coping:o.frame),n||t.box(a,3.36,d+.63,10.8,.09,1.56,o.coping)}function qc(t,e,o){const{x:n,z:a,color:s,trim:i}=e,{bleachers:r,scoreboard:l}=ps(e),d=15920352,h=11976385,c=t.tier;o&&(t.tier="mid");for(const m of[-1,1])for(let u=1;u<=5;u++){const g=24.5+u*1.33;for(let p=0;p<12;p++){const v=(p/12-.5)*Math.PI,x=((p+1)/12-.5)*Math.PI,b=m*g*(Math.cos(x)-Math.cos(v)),w=g*(Math.sin(x)-Math.sin(v));t.box(n+m*(55+g*(Math.cos(x)+Math.cos(v))/2),.075,a+g*(Math.sin(x)+Math.sin(v))/2,.084,.007,Math.hypot(b,w)+.02,d,"paint",Math.atan2(b,w))}}for(const m of[-1,1])t.box(n,.092,a+m*23.81,109.9,.01,.07,d);t.tier=c;const f=t.detail;t.detail=!0;for(let m=-44;m<=44;m+=2)for(const u of[-1,1])t.box(n+m,.095,a+u*19.6,.08,.008,.55,d);for(const[m,u]of r.entries()){const g=Math.sign(u.z-a),p=Math.round(u.d/2),v=p*.7,x=u.z+g*(u.d/2-.24);t.box(n,v+.7,x,u.w-.6,.1,.14,h);for(let b=-u.w/2+2;b<u.w/2;b+=6)t.box(n+b,v+.41,x,.13,.74,.13,h);for(const b of[-1,1])for(let w=0;w<p;w++)t.box(n+b*(u.w/2-1.4),.69+w*.7,u.z-g*u.d/2+g*(2*w+1),2.6,.12,1.9,13748149);if(m===0){const b=u.z+g*(u.d/2+2);t.box(n,v+4.14,b,27.8,.28,4.75,i),t.box(n,v+4.38,b,24.8,.2,3.7,10923440);for(let w=-9;w<=9;w+=3)t.box(n+w,v+2.6,b-g*2.11,.12,1.49,.11,4278862)}}t.box(l.x,13.3,l.z,.83,.17,17.4,s),t.detail=f}const Lt=5053,N0=2448,et=15854811,U0=7757899,Ho=[{side:-1,displacedFeet:227,digits:[1,8]},{side:1,displacedFeet:600,digits:[3,6]}],O0=[[0,1.4,1.45,.22],[.72,.7,.22,1.4],[.72,-.7,.22,1.4],[0,-1.4,1.45,.22],[-.72,-.7,.22,1.4],[-.72,.7,.22,1.4],[0,0,1.45,.22]],G0={1:[1,2],3:[0,1,2,3,6],6:[0,2,3,4,5,6],8:[0,1,2,3,4,5,6]};function $0(t,e,o,n,a){a.forEach((s,i)=>{for(const r of G0[s]){const[l,d,h,c]=O0[r];t.box(e+n*((i-.5)*2.25+l),.14,o-n*d,h,.009,c,et)}})}function Hc(t,e,{x:o,z:n,w:a,d:s}){t.box(o,.1,n,a,.04,s,3816768),e.add(o,n,a,s,.12);for(const l of[-1,1]){t.box(o+l*(a/2+.8),.067,n,1.65,.026,s-3,6777692),t.box(o+l*(a/2-.6),.139,n,.16,.009,s-4,13749952);for(let d=-s/2+3;d<s/2;d+=17)t.post(o+l*(a/2+.55),.14,n+d,.27,.25,14274988)}const i=n-s/2+s*Ho[0].displacedFeet/Lt,r=n+s/2-s*Ho[1].displacedFeet/Lt;for(let l=i+12;l<r-8;l+=11)t.box(o,.139,l,.36,.009,5,et);for(const{side:l,displacedFeet:d,digits:h}of Ho){const c=n+l*(s/2-s*d/Lt);t.box(o,.139,c,a-1.6,.009,.46,et);for(const m of[-3,-2,-1,1,2,3])t.box(o+m*(a/9),.139,c-l*2.5,.67,.009,3,et);$0(t,o,c-l*7,l,h);const f=Math.max(1,Math.floor((s*d/Lt-3)/8));for(let m=0;m<f;m++){const u=c+l*(2.8+m*7.6);t.box(o,.139,u+l*2.4,.22,.009,3.5,et);for(const g of[-1,1])t.box(o+g*.37,.139,u+l*.85,.23,.009,1.84,et,"paint",g*l*.42)}for(const m of[-1,1])t.post(o+m*(a/2+.61),.15,c,.3,.28,9357984),t.post(o+m*(a/2-.3),.15,n+l*(s/2+.36),.3,.28,13334109)}t.post(o+a/2+6,3,n-40,.14,6,et),t.shape("cone",o+a/2+7.2,5.8,n-40,.8,2.2,.8,14905118,"paint",0,Math.PI/2)}function Xc(t){const e=fs.airport.grounds??[],o=e.find(d=>d.kind==="runway"),n=e.find(d=>d.kind==="apron");if(!o||!n)return;const a=o.x-o.w-9,s=o.z+5,i=Math.PI/18,r=o.d*N0/Lt;t.box(a,-.067,s,o.w,.025,r,7899996,"paint",i);for(const d of[-.27,.27]){const h=o.w*d;t.box(a+h*Math.cos(i),-.051,s-h*Math.sin(i),2.1,.015,r-4,8294496,"paint",i)}for(const d of[-1,1]){const h=d*(r/2-2),c=a+h*Math.sin(i),f=s+h*Math.cos(i);t.box(c,-.034,f,5,.012,.24,12763296,"paint",i)}const l=t.tier;t.tier="mid";for(let d=n.z-n.d/2+27;d<n.z+n.d/2-10;d+=24)t.box(n.x,.144,d,n.w-5,.01,.1,6382951);for(const d of e.filter(h=>h.kind==="plane"))t.box(d.x,.146,d.z-4.5,.25,.01,3.7,14201962),t.box(d.x,.146,d.z-6.35,4.8,.01,.21,14201962);t.tier=l}function zn(t,e,o,n,a,s,i){t.box((e.x+o.x)/2,a,(e.z+o.z)/2,n,s,Math.hypot(o.x-e.x,o.z-e.z)+.23,i,"paint",Math.atan2(o.x-e.x,o.z-e.z))}function V0(t){const{trail:e}=Co;for(let o=1;o<e.length;o++){const n=e[o-1],a=e[o];zn(t,n,a,3.85,.058,.024,10325617),zn(t,n,a,2.95,.095,.022,8552049)}for(const[o,{x:n,z:a}]of e.entries())o===0||o===e.length-1||(t.box(n,.058,a,3.78,.024,3.78,10325617),t.box(n,.095,a,2.86,.022,2.86,8552049),t.post(n+2.25,.4,a+.25,.17,.84,U0),t.box(n+2.25,.74,a+.35,.15,.16,.024,15782813))}function j0(t,e,o,n,a){const s=o.x-e.x,i=o.z-e.z,r=Math.hypot(s,i),l=(r+n-a)/(2*r),d=e.x+l*s,h=e.z+l*i,c=Math.atan2(-i,s),f=r-n-a+.13;t.box(d,.16,h,f,.42,8,7043409,"paint",c),t.box(d,.6,h,f,.5,4.55,8753249,"paint",c),t.box(d,1.045,h,f,.4,1.16,11183503,"stone",c);const m=t.tier;t.tier="detail",t.box(d,.36,h,f,.42,6.3,8094551,"paint",c),t.box(d,1.28,h,f,.09,1.37,12762282,"stone",c),t.tier=m}function q0(t,{x:e,z:o,yaw:n},a){const s=Math.sin(n),i=Math.cos(n),r=(u,g)=>({x:e+u*i+g*s,z:o-u*s+g*i});for(let u=0;u<4;u++){const g=2.9-1.9*u,p=.97-u*.21,v=r(0,g);t.box(v.x,(p-.09)/2,v.z,6.2+u*.3,p+.09,1.94,10526351,"stone",n);for(const x of[-1,1]){const b=r(x*(3.15+u*.15),g);t.box(b.x,p+.07,b.z,.31,.32,1.97,11973021,"stone",n)}}const l=a.x-e,d=a.z-o,h=6.4/Math.hypot(l,d),c=Math.atan2(-d,l),f=e+h*l-.59*Math.sin(c),m=o+h*d-.59*Math.cos(c);t.plaque(f,1.045,m,5.6,.36,c+Math.PI,"LAKE BELLA VISTA DAM","#2b3436","#f0d28c",!1)}function Xo(t,e){const o=t*Math.PI/180;return{x:te.x+e*Math.cos(o)*te.radiusX,z:te.z+e*Math.sin(o)*te.radiusZ}}function H0(t){const e=t.tier;t.tier="mid";for(let o=20;o<82;o+=4){const n=Xo(o,1.01),a=Xo(o+4,1.01);zn(t,n,a,2.25,-.038,.03,o%3?10786422:9405547)}t.tier="detail";for(let o=0;o<21;o++){const n=21+o*3+o%3*.58,a=Xo(n,1.004+o%4*.004);t.shape("box",a.x,.045,a.z,.63+o%4*.24,.19+o%3*.04,.45+o%5*.07,[8553076,10656905,6910051,9274735][o%4],"paint",o*.46,.24,-.17)}t.tier=e}function Zc(t){V0(t);const e=ms(),o=Math.floor(e.length/2);for(let n=0;n<e.length-1;n++)j0(t,e[n],e[n+1],n===o?3.75:0,n+1===o?3.75:0);q0(t,e[o],e[o+1]),H0(t)}const X0=9853001,As=8471864,Z0=10903632,Sn=13022092,K0=13943460,yo=14931385,Ut=5207410,st=3693403,Ee=3491914,St=13090734,Y0=5330266,J0=11161931,Q0=new q(16777215),Zo=[{x:-1318,z:1644},{x:-1317.7,z:1648.8},{x:-1315.5,z:1652.6},{x:-1311.5,z:1654.7},{x:-1305.3,z:1655.7},{x:-1296.5,z:1655.9},{x:-1271,z:1655.9},{x:-1252,z:1655.7},{x:-1246.2,z:1654.4},{x:-1242.3,z:1651.7},{x:-1239.9,z:1647.6},{x:-1237.3,z:1643.6},{x:-1232.8,z:1640.8}];function el(t,e,o=!1){const{x:n,z:a,w:s,d:i,h:r,kind:l}=e;if(l==="glass"){t.box(n,r/2,a,s,r,i,st),gt(t,n,2.55,a-i/2-.055,s-.65,4.55,Math.PI,8947577,o,"window");for(const m of[-1,1])t.box(n+m*(s/2+.06),2.5,a,.12,4.55,i-.15,5798262,"glass");return t.box(n,r+.06,a,s+.3,.2,i+.44,Ut),!0}if(l==="stucco"){t.box(n,r/2,a,s,r,i,Sn,"stone"),t.box(n,r+.08,a,s+.26,.22,i+.26,st);for(const m of[-1,1])gt(t,n+m*4.5,3.1,a+i/2+.055,3.6,5.6,0,6654338,o),t.box(n+m*(s/2+.05),r*.7,a+2.4,.14,1.35,2.8,5859939);return!0}if(l!=="brick"&&l!=="gym"&&l!=="natatorium")return!1;const d=l!=="brick",h=l==="natatorium",c=r-(d?1.75:1.22),f=h?Z0:X0;t.box(n,(c-.09)/2,a,s,c+.09,i,f,"stone"),t.box(n,(c+r)/2,a,s,r-c,i,Sn),t.box(n,.48,a,s+.03,.96,i+.03,As,"stone");for(const m of d?[1.03,4.26,c+.1]:[1.05,c+.1])t.box(n,m,a,s+.095,.15,i+.095,yo);xt(t,n,r+.035,a,s+.28,.13,i+.28,11182740),xt(t,n,r+.2,a,s+.61,.24,i+.55,Ut),xt(t,n,r+.35,a,s+.63,.08,i+.58,7374978);for(const m of[-1,1]){const u=a+m*(i/2+.065),g=m>0?0:Math.PI,p=Math.max(2,Math.floor((s-6)/(d?9.4:8.3))),v=(s-5)/p;for(let x=0;x<p;x++){const b=n+(x-(p-1)/2)*v;if(d)gt(t,b,6.55,u,Math.min(v-1.1,h?4.25:5.15),3.66,g,7772305,o),(!h||x%3===1)&&gt(t,b,2.48,u,Math.min(v-1.4,4.6),2.44,g,6323571,o);else{const w=[1.8,4.1,2.55,5.22];gt(t,b,2.53,u,Math.min(v-1.3,w[(x+(m+1))%w.length]),1.53,g,7704452,o)}}if(!d&&m<0&&tl(t,n,s,u-.16,r),d){const x=Math.max(2,Math.floor((i-5)/10));for(let b=0;b<x;b++){const w=a+((b+.5)/x-.5)*(i-5);gt(t,n+m*(s/2+.065),6.35,w,3.1,3.22,m*Math.PI/2,6849927,o)}}}if(d)for(const[m,u]of[[-s*.23,-i*.21],[s*.18,i*.18]])xt(t,n+m,r+.63,a+u,6.1,.87,4,8620421),xt(t,n+m,r+1.13,a+u,6.22,.16,4.12,11119520);return!0}function gt(t,e,o,n,a,s,i,r,l,d="paint"){const h=Math.sin(i),c=Math.cos(i),f=(u,g,p,v,x,b,w=.063,M="paint")=>{const z=e+u*c+p*h,y=n-u*h+p*c;l?t.solids?.boxAt?.(z,o+g,y,v,x,w,i):t.box(z,o+g,y,v,x,w,b,M,i)};if(l){const u=d==="window"?j.entry:a<2.15?j.lintel:j.office,g=new q(r).lerp(Q0,.66).getHex();t.facade(e+.16*h,o,n+.16*c,a+.16,s+.16,i,u,g)}f(0,0,0,a+.16,s+.16,yo,.14),f(0,0,.076,a,s,r,.079,d);const m=a<2.15?1:a>7?7:3;t.tier="mid";for(let u=1;u<m;u++)f((u/m-.5)*a,0,.125,.082,s,Ee);s>2.8&&(f(0,s*.17,.128,a,.11,Ee),f(0,-s*.22,.128,a,.086,Ee)),t.tier="items",f(0,-s/2,.129,a+.31,.155,yo)}function tl(t,e,o,n,a){t.box(e,a-.035,n-.14,o+.38,.27,.31,st),t.tier="mid";for(let s=-o/2+1.1;s<o/2-.8;s+=9.45)t.bar(e+s,.12,n,e+s,a-.65,n,.12,st),t.bar(e+s,a-.65,n,e+s,a-.08,n-.3,.12,Ut);t.tier="items"}function je(t,e,o,n,a,s,i,r,l=0,d="paint"){t.box(o,i-.011,n,a,.022,s,r,d,l),e.add(o,n,a,s,i,l)}function ol(t,e,o){const n=o?"paint":"road",a=o?"paint":"paving";for(let s=1;s<Zo.length;s++){const i=Zo[s-1],r=Zo[s],l=r.x-i.x,d=r.z-i.z,h=Math.hypot(l,d),c=(i.x+r.x)/2,f=(i.z+r.z)/2,m=Math.atan2(l,d);je(t,e,c,f,8.8,h+1.2,.105+s*44e-5,Y0,m,n);for(const u of[-1,1]){const g=u*d/h,p=-u*l/h,v=c+g*4.43,x=f+p*4.43;je(t,e,v,x,.26,h+.56,.153+s*35e-5,J0,m),(u<0||s<10)&&je(t,e,c+g*5.65,f+p*5.65,2.18,h+.9,.145+s*27e-5,St,m,a)}}je(t,e,-1270,1660,24.5,3.6,.17,St,0,a);for(const s of[-1282,-1271,-1260])for(let i=0;i<7;i++)t.box(s+(i-3)*.52,.124,1656,.27,.014,7.8,14604750)}function nl(t,e){t.box(-1269.6,6.82,1655.25,29.1,.35,13.65,st),t.box(-1269.6,7.045,1655.25,29.1+.21,.092,13.65+.2,Ut),t.box(-1269.6,6.59,1655.25,29.1-.26,.155,13.65-.28,K0),t.box(-1270,4.77,1661.74,15.3,.84,.32,st),t.plaque(-1270,4.77,1661.56,14.9,.67,Math.PI,"BENTONVILLE COMMUNITY CENTER","#344742","#eee3c6",!1);for(const{x:i,z:r}of vr)t.box(i,2.45,r,.88,4.9,.88,As,e?"stone":"brick"),t.box(i,.24,r,1.07,.48,1.07,10325366),t.box(i,4.92,r,1,.16,1,yo),t.box(i,5.78,r,.18,1.61,.21,Ee),t.box(i,6.48,1655.25,.17,.16,13.65-.29,st),e?t.shape("stone",i,6.39,1655.45,.54,.17,.3,16767148,"lamp"):t.box(i,6.49,1655.45,.72,.055,.24,16767148,"lamp")}function lo(t,e,o,n,a,s,i,r,l){for(let d=0;d<l;d++){const h=(d+.5)/l*2-1,c=h*s/2;t.box(e+c*Math.sin(r),o,n+c*Math.cos(r),a*Math.sqrt(1-h*h),.015,s/l,i,"paint",r)}}function al(t,e,o,n,a,s,i,r,l){if(!l){t.shape("hill",o,-.07,n,a,i,s,8032591,"paint",r),t.shape("circle",o+.9,.045,n+.1,a*.85,.021,s*.7,5851194,"paint",r);return}const d=[[1,.045,8032591],[.82,.04+.13*i,8484941],[.64,Math.max(.165,-.07+i/2),5917502]];for(const[h,c,f]of d){const m=a*h,u=s*h;t.box(o,c-.15,n,m,.3,u*.68,f,"paint",r),e.add(o,n,m,u*.68,c,r)}}function sl(t,e,o,n,a){if(!a){k0(t,e,o,n);return}t.post(e,.25,o,.48,.5,Ee),t.post(e,n/2,o,.148,n,Ee),t.shape("stone",e,n+.12,o,.48,.61,.48,16770491,"lamp"),t.box(e,n+.45,o,.53,.12,.53,Ee)}function il(t,e,o){for(const[a,s,i,r,l,d]of[[-1249,1643,16,8,.51,-.22],[-1260,1645,13,6.5,.42,.3],[-1333,1646.4,14,6.8,.35,-.32]]){al(t,e,a,s,i,r,l,d,o);for(let h=0;h<9;h++){const c=h*2.399,f=.8+h*.68,m=a+Math.cos(c)*f,u=s+Math.sin(c)*f*.39;t.shape("crown",m,.23,u,1.19,.55,.92,[7179337,7837006,5402432][h%3]),h%3===0&&t.shape("crown",m,.43,u,.59,.27,.48,12428363)}}const n=[[-1327,1655,3.8],[-1308,1660,3.6],[-1294,1660,4.35],[-1249,1642,3.55],[-1260,1645,4.1],[-1229,1654,3.65],[-1212,1651.1,4.4],[-1198,1655.2,3.92]];for(const[a,[s,i,r]]of n.entries())o?lo(t,s,.07,i,1.35,1.22,6705469,0,3):t.shape("circle",s,.035,i,1.35,.073,1.22,6705469),Fn(t,s,i,r,.8+.07*(a%3),[7113034,7770952,8936791][a%3],a*.13%.81,o?.001:0);for(const[a,s,i]of[[-1303.4,1660.45,Math.PI],[-1289.5,1660.93,Math.PI],[-1234.6,1654.3,-.65]])je(t,e,a,s,2.8,1.42,.163,St,i,o?"paint":"paving"),zs(t,a,s,i);for(const[a,s]of[[-1321,1658.74],[-1297,1661.2],[-1244.4,1660.1],[-1225.5,1649]])sl(t,a,s,4.15,o)}function rl(t,e,o){const n=o?"paint":"paving";je(t,e,-1270,1753.6,112,2.8,.143,St,0,n),je(t,e,-1294.6,1750.4,3,9.8,.14,St,0,n),je(t,e,-1225.8,1749.7,3,10,.14,St,0,n);for(const[c,[f,m]]of[[-1328,1755.7],[-1307,1764],[-1291,1757.8],[-1233,1756.8],[-1218,1755.9],[-1200,1766.5]].entries())Fn(t,f,m,3.65+c%3*.65,.9+.12*(c%3),[6589766,7707214,7374667][c%3],.13+c*.137,o?.001:0);const a=xr,s=a.x+26,i=a.z+9.75;if(o){lo(t,a.x,.01,a.z,a.w+2.1,a.d+1.65,6847820,0,16),lo(t,a.x,.03,a.z,a.w,a.d,5400935,0,16),lo(t,s,.05,i,6.2,3.12,6652284,0,4),t.box(s,.115,i,.63,.24,.63,Ee);for(let c=0;c<12;c++){const f=a.x-28+c*6.31%52,m=a.z-6+c*2.73%13;t.box(f,.049,m,2.6+c%5*.92,.012,.07,[6321520,7373691,5467498][c%3])}}else t.shape("circle",a.x,.011,a.z,a.w+2.1,.04,a.d+1.65,6847820),t.shape("circle",a.x,.028,a.z,a.w,.043,a.d,5860446,"water"),t.shape("circle",s,.053,i,5.6,.015,2.95,7176822,"water"),t.shape("circle",s,.108,i,.63,.17,.63,Ee);const r=o?8:11,l=o?3:5,d=o?"paint":"water",h=c=>.15+2.83*Math.sin(Math.PI*c)*(1-.42*c);for(let c=0;c<r;c++){const f=c*Math.PI*2/r,m=2.65+.34*(c%3);for(let u=0;u<l;u++){const g=u/l,p=(u+1)/l;t.bar(s+Math.sin(f)*m*g,h(g),i+Math.cos(f)*m*g,s+Math.sin(f)*m*p,h(p),i+Math.cos(f)*m*p,.066,13228500,d)}}t.bar(s,.15,i,s+.36,3.55,i+.24,.066,13359309,d)}function ll(t,e){t.box(-1245+2.15,4.65,1748.7+.45,3.1,9.3,3,Sn,e?"stone":"brick"),t.box(-1245+2.15,9.55,1748.7+.45,3.26,.5,3.17,Ut),t.box(-1245+2.15,7.59,1748.7+2,2.16,1.54,.12,7900806,e?"paint":"window");const a=[-1,1],s=[0,.45,.92],i=1.5,r=e?26:38,l=h=>({x:-1245-.4+2.47*Math.cos(h*i*Math.PI*2),y:8.6-h*6.5,z:1748.7+3.25+2.55*Math.sin(h*i*Math.PI*2)});for(let h=1;h<=r;h++){const c=l((h-1)/r),f=l(h/r);t.bar(c.x,c.y,c.z,f.x,f.y,f.z,.88,h%4?12140854:13587783)}const d=l(1);t.bar(d.x,d.y,d.z,d.x-3.4,1.11,d.z-.29,.86,12208187);for(const h of s){const c=l(h);for(const f of a)t.post(c.x+f*.39,(c.y-.35)/2,c.z+.51,.2,c.y-.35,11841456)}}function Kc(t,e,o){ol(t,e,o),nl(t,o),il(t,e,o),rl(t,e,o),ll(t,o)}const ot=4543570,eo=13352867,nt=12433061,_a=15657175,ct=7493958,Ko=7507860;function Yc(t,e,o,n=!1){if(e.kind==="library")cl(t,e);else if(e.kind==="museum")dl(t,e);else return o.id==="commons"&&e.kind!=="glass"?el(t,e,n):!1;return!0}function cl(t,{x:e,z:o,w:n,d:a,h:s}){t.box(e,.44,o,n,.88,a,10786686,"stone"),t.box(e,s/2+.44,o,n-2.2,s-.88,a,eo,"stone"),t.box(e,s/2+.44,o,n,s-.88,a-2.2,eo,"stone");for(const i of[-1,1]){const r=e+i*(n/2-.55),l=o+i*(a/2-.55);t.box(r,s/2+.44,l,1.1,s-.88,1.1,eo,"stone"),t.box(r,s/2+.44,o-i*(a/2-.73),1.55,s-.88,.23,eo,"stone",-Math.PI/4)}t.box(e,s+.09,o,n+.16,.22,a+.16,ot),t.box(e,s+.34,o,n+1.5,.28,a+1.5,9595468),t.box(e,s+.54,o,n+1.7,.13,a+1.7,5071451),t.box(e+13.5,s+1.1,o-2.2,18.5,1.03,9.5,11382171),t.box(e+13.5,s+1.58,o-2.2,18.8,.2,9.8,6386027),t.box(e+13.5,s+1.09,o+2.57,17.5,.4,.06,Ko,"glass");for(const i of[-1,1]){const r=o+i*(a/2+.055),l=3.96;for(const d of[-18,-10.5,10.5,18]){const h=e+d;t.box(h,l,r,6.35,5.8,.14,ct),t.box(h,l,r+i*.08,5.98,5.42,.12,Ko,"glass");for(const c of[-1.99,0,1.99])t.box(h+c,l,r+i*.17,.11,5.44,.07,ot);t.box(h,l+1.63,r+i*.165,5.98,.13,.11,ot),t.box(h,.95,r+i*.11,6.56,.21,.42,_a,"stone")}t.box(e,7.46,r,n-4.6,.18,.3,_a,"stone")}for(const i of[-1,1]){const r=e+i*(n/2+.04);t.box(r,3.98,o,.13,5.2,a-5.8,ct),t.box(r+i*.085,3.98,o,.12,4.88,a-6.3,Ko,"glass");for(const l of[-4.1,0,4.1])t.box(r+i*.16,3.98,o+l,.1,4.9,.15,ot);t.box(r+i*.15,2.48,o,.11,.14,a-6.3,ot)}}function dl(t,{x:e,z:o,w:n,d:a,h:s}){const r=n*.29,l=e-n/2+r/2,d=e+r/2,h=o+a/2+.92;t.box(e,2.65,o,n,5.3,a,14801089),t.box(l,6.45,o-1.15,r-.08,2.3,a-2.3,13617078),t.box(d,(s+5.3)/2,o,n-r,s-5.3,a,14801089),t.box(l,7.76,o-1.15,r+.4,.33,a-1.8,5663337),t.box(d,s+.12,o+.3,n-r+.8,.26,a+1.1,6912120),t.box(d+6,s+.64,o-7,11,.9,15,6254962),t.box(d+6,s+1,o-7,11.25,.21,15.25,9541771);const c=o+a/2,f=[11823171,4883850,13937750,7442532,5271680];for(const[m,u]of[-27.3,-24.4,-21.5,-18.6,-15.7,13.5,16.4,19.3,22.2,25.1,28].entries()){const g=u<0?4.45:7.65;t.box(e+u,g/2+.65,c+.265,.65,g,.56,f[m%f.length])}t.box(l,3.1,c+.032,r-2.4,2.7,.07,6585730,"glass"),t.box(e+21,5.5,c+.035,17.2,5.1,.07,6719112,"glass"),t.box(e+21,5.83,c+.1,17.5,.15,.08,ot),t.box(e+21,9.76,c+.035,17.7,1.25,.07,9610915,"glass");for(const m of[-1,1]){t.box(e+m*(n/2+.045),3.4,o+.7,.09,2.22,a-8.2,6718344,"glass"),t.box(e+m*(n/2+.1),2.22,o+.7,.19,.19,a-7.9,8091760);for(const u of[-12,-6,0,6,12])t.box(e+m*(n/2+.11),3.4,o+u,.12,2.25,.13,ot)}t.box(l,6.02,c-1.1,r-.06,.58,2.7,ct),t.box(e,6.02,h,61,.58,2.45,ct),t.box(e,6.38,h,61.32,.16,2.56,5069397),t.box(e,5.68,h,60.8,.11,2.36,11569768),t.tier="detail";for(let m=-27;m<29;m+=2.7)t.box(e+m,5.57,h,.11,.12,2.35,7561031);t.tier="items"}function Jc(t,e){if(e.id==="orchards")for(const o of e.grounds??[])o.kind==="pavilion"&&hl(t,o),o.kind==="path"&&fl(t,o);if(e.id==="memorial"){ml(t,e);for(const o of e.grounds??[])o.kind==="field"&&ul(t,o),o.kind==="courts"&&pl(t,o)}}function hl(t,{x:e,z:o,w:n,d:a}){t.box(e,.098,o,n+4,.03,a+3.2,nt);for(const s of[-1,1])for(const i of[-1,1]){const r=e+s*(n/2-.5),l=o+i*(a/2-.5);t.box(r,.21,l,.48,.42,.48,10525581),t.bar(r,2.12,l,r-s*.82,3.23,l,.17,ct),t.bar(r,2.12,l,r,3.23,l-i*.82,.14,ct)}for(const s of[-1,1])t.box(e,3.4,o+s*(a/2+.19),n+.94,.17,.28,8414542),t.box(e,3.5,o+s*(a/2+.26),n+1.5,.095,.21,7099720);t.box(e,5.23,o,.23,.12,a+1.45,7099720)}function fl(t,{x:e,z:o,w:n,d:a}){for(const i of[-1,1])for(const r of[-1,1])t.box(e,.126,o+i*a/2+r*1.36,n+2.83,.008,.17,11049603),t.box(e+i*n/2+r*1.36,.126,o,.17,.008,a-3,11049603);for(const i of[-48,0,48])t.box(e+i,.095,o+19,3.5,.034,27,nt),t.box(e+i,.12,o+a/2-1.8,3.6,.01,.35,11969931);t.box(e+23,.055,o-17,3,.024,28,nt);const s=o-24;t.box(e+23,.086,s,13.5,.03,6.5,11706762),t.box(e+23,.103,s-2.6,13.1,.02,.2,ct);for(const[i,r]of[14,17,20].entries())t.box(e+23,.082,s+6.1+2.05*i,r,.024,.88,9740404)}function ml(t,{parking:e,grounds:o}){const n=e[0],a=o?.find(d=>d.kind==="courts"),s=o?.filter(d=>d.kind==="field");if(!a||!s?.length)return;const i=n.x+n.w/2+9,r=(a.z+a.d/2+s[0].z-s[0].d/2)/2;t.box(i,.068,(r+n.z)/2,3.6,.026,Math.abs(r-n.z)+2,nt);const l=s[s.length-1];t.box((i+l.x)/2,.065,r,l.x-i,.028,3.6,nt);for(const d of s){const h=d.z-d.d/2;t.box(d.x-d.w/2-2,.068,(r+h)/2,2.8,.026,h-r,nt)}t.box((i+n.x+n.w/2)/2,.068,n.z,i-n.x-n.w/2,.026,3.6,nt)}function ul(t,{x:e,z:o,w:n,d:a}){const s=o+a/2-8,i=5665893,r=14668980;for(const l of[-1,1])t.box(e+l*(n/2-6.7),.081,o-6.5,7.4,.007,a-16,6591311),t.box(e+l*(n/2-.035),1.25,o,.13,.1,a,i),t.box(e+l*18,.103,s-18,50.9,.014,.12,r,"paint",l*Math.PI/4);t.box(e,1.25,o-a/2+.025,n,.1,.13,i);for(const l of[-3.75,-1.25,1.25,3.75])t.box(e+l,2,s+4,.09,3.85,.075,7109232);for(const l of[1.03,2.02,3.01])t.box(e,l,s+4,9.8,.053,.075,7109232)}function pl(t,{x:e,z:o,w:n,d:a}){for(const i of[-1,1]){const r=o+i*a/2;t.box(e,.32,r,n,.24,.13,5401441),t.box(e,1.69,r,n,.052,.074,5401441);for(const l of[-.46,-.21,.21,.46]){const d=e+n*l;t.box(d,2.96,r,.14,.13,.14,8491402)}}}const yt=32,gl=78,Tt=86,Rn=28,vl=18,xl=63,bl=84,Aa=2.39996323,Ta=Math.PI*2,Mo=new WeakMap,Ts=(t,e)=>`${t}:${e}`,Es=t=>{let e=Mo.get(t);return e||Mo.set(t,e={cells:new Map,count:0,trees:[],shrubs:[]}),e};function Ls(t,e){const o=Es(t),n=Math.hypot(e.spread*1.45,e.height*.57)+.45,a={...e,id:o.count++,bounds:new Dn(new N(e.x,(e.y??0)+e.height*.5,e.z),n)},s=Ts(Math.floor(e.x/yt),Math.floor(e.z/yt));let i=o.cells.get(s);return i||o.cells.set(s,i=[]),i.push(a),o.trees.push(a),a.id}function wl(t,e){const o=Es(t),n=o.count++;return o.shrubs.push(Object.freeze({...e,id:n})),n}function Qc(t){const e=Mo.get(t);return e&&{trees:e.trees,shrubs:e.shrubs}}class yl extends Set{has(){return!0}}const Ml=new yl,Pn=new WeakSet;function e1(t,e){e?Pn.add(t):Pn.delete(t)}const kl=new N(0,1,0),to=new N,re=new So,Yo=new q(6323016),Ds=t=>{const e=new q(t);return e.setRGB(e.r/Yo.r,e.g/Yo.g,e.b/Yo.b)};function zl(t){const{x:e,z:o,height:n,spread:a,species:s,seed:i}=t,r=[],l=[],d=[],h=Nn(i*4294967295^6879521),c=s==="shortleaf pine",f=s==="flowering dogwood",m=s==="maple",u=new q(t.bark).multiplyScalar(1.24),g=Ds(t.tint),p=xo.indexOf(s),v=(h()-.5)*n*.05,x=h()*Ta,b=(R,T,P,A)=>{to.subVectors(T,R);const E=to.length();re.position.copy(R).addScaledVector(to,.5),re.quaternion.setFromUnitVectors(kl,to.multiplyScalar(1/E)),re.scale.set(P,E,P),re.updateMatrix(),r.push({matrix:re.matrix.clone(),color:u.clone().multiplyScalar(A)})},w=(R,T,P,A,E,B)=>{re.position.set(e+R,n*T,o+P),re.rotation.set((h()-.5)*2.9,h()*Ta,(h()-.5)*2.65),re.scale.set(A,A*(c?.76:.91),1),re.updateMatrix();const C={matrix:re.matrix.clone(),color:g.clone().multiplyScalar(E),cell:p+(h()<.51?0:4)};B?d.push(C):l.push(C)},M=(c?.42:f?.36:.43)*n,z=new N(e,-.11,o),y=new N(e+v*.45,M,o-v*.36),k=new N(e+v,n*(c?1.02:f?.76:.87),o-v*.51);b(z,y,n*(f?.027:.035),.98),b(y,k,n*(c?.02:.023),1.05);const S=c?8:7;for(let R=0;R<S;R++){const T=R/(S-1),P=x+R*Aa+(h()-.5)*.4,A=Math.cos(P),E=Math.sin(P),B=c?.35+T*.47:(f?.39:.44)+T*.25,C=a*(c?.95-T*.69:.76+h()*.15-T*.3),_=c?B+.028+T*.06:B+(f?.12:.15)+h()*.077,D=c?B+.025:B+.06,L=new N(e+v*B,n*B,o-v*B*.5),O=new N(L.x+A*C*.47,n*D,L.z+E*C*.47),W=new N(e+A*C,n*_,o+E*C);b(L,O,n*(.0115-T*.0041),.94+T*.1),b(O,W,n*(.0064-T*.0027),1.13);const U=a*((c?.67:m?.72:.8)-T*(c?.38:.12));for(let I=0;I<4;I++){const F=I===1&&!c,G=(F?.32:.57)+h()*(F?.34:.54),V=(I-1.5)*(.09+h()*.066)*a,Y=_+(h()-.42)*(c?.12:.21)-(F?.08:0);w(A*C*G-E*V,Y,E*C*G+A*V,U*(.82+h()*.29),.82+T*.12+h()*.21,F)}for(let I=0;I<3;I++){const F=.59+h()*.52,G=(h()-.5)*(c?.44:.62)*a,V=_+(h()-.6)*(c?.133:.25);w(A*C*F-E*G,V,E*C*F+A*G,U*(.72+h()*.28),.73+T*.12+h()*.28,!0)}}for(let R=0;R<7;R++){const T=R*Aa+x,P=a*(.07+h()*(c?.26:.38)),A=(c?.7:f?.48:.54)+R/6*(c?.31:f?.32:.39),E=c?.57-R/6*.38:.6-R/6*.19;w(Math.cos(T)*P,A,Math.sin(T)*P,a*E,.83+R*.045,!1)}return{branches:r,primary:l,secondary:d}}function Sl(){const t=new Pe,e=[],o=[],n=[],a=[],s=.17;for(let i=0;i<2;i++){const r=i?Math.PI/2+s:s*.5,l=Math.cos(r),d=Math.sin(r),h=-Math.sin(r),c=Math.cos(r),f=e.length/3;for(const[m,u]of[[-1,1],[-1,-1],[1,-1],[1,1]])e.push(l*m*.5,u*.5,d*m*.5),o.push(h,i?.22:-.22,c),n.push((m+1)*.5,(u+1)*.5);a.push(f,f+1,f+2,f,f+2,f+3)}return t.setAttribute("position",new ee(e,3)),t.setAttribute("normal",new ee(o,3)),t.setAttribute("uv",new ee(n,2)),t.setIndex(a),t}function Rl(t){return e=>{e.uniforms.regionalTreeTime=t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aSprayCell;
      attribute float aImpostor;
      uniform float regionalTreeTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv = (vMapUv * .972 + .014 + vec2(mod(aSprayCell, 4.), floor(aSprayCell * .25))) / vec2(4., 2.);`).replace("#include <project_vertex>",`
      vec3 sprayed = (instanceMatrix * vec4(transformed, 1.0)).xyz;
      if (aImpostor > .5) {
        // Beyond the near range one camera-facing billboard stands in for the spray cluster.
        vec3 centre = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 facing = normalize(cameraPosition - centre);
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), facing));
        vec3 up = cross(facing, right);
        vec2 extent = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        sprayed = centre + right * transformed.x * extent.x + up * transformed.y * extent.y;
      }
      float swayPhase = sprayed.x * .12 + sprayed.z * .087;
      float sway = .045 * sin(regionalTreeTime * 1.49 + swayPhase) + .015 * sin(regionalTreeTime * 3.02 - swayPhase * .8);
      vec4 mvPosition = modelViewMatrix * vec4(sprayed + vec3(sway * .91, sway * .24, sway * .52), 1.0);
      gl_Position = projectionMatrix * mvPosition;`).replace("#include <worldpos_vertex>",`#if defined(USE_ENVMAP) || defined(DISTANCE) || defined(USE_SHADOWMAP) || defined(USE_TRANSMISSION) || NUM_SPOT_LIGHT_COORDS > 0
      vec4 worldPosition = modelMatrix * vec4(sprayed + vec3(sway * .91, sway * .24, sway * .52), 1.0);
      #endif`)}}function Pl(t){const e=Sl(),o=Rn*xl,n=new Mt(new Float32Array(o),1).setUsage(xe),a=new Mt(new Float32Array(o),1).setUsage(xe);e.setAttribute("aSprayCell",n),e.setAttribute("aImpostor",a);const s=_0(),i=new ie({map:s,alphaTest:.31,side:lt}),r=new li({map:s,alphaTest:.31,side:lt,depthPacking:ci}),l={value:0},d=Rl(l);i.onBeforeCompile=m=>{d(m),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      // Daylight only: under moonlight the tilt would frost the crowns.
      float crownDay = 0.0;
      #if NUM_DIR_LIGHTS > 0
      crownDay = smoothstep(.6, 1.6, dot(directionalLights[0].color, vec3(.3, .59, .11)));
      #endif
      normal = normalize(normal + (viewMatrix * vec4(0.0, 1.2 * crownDay, 0.0, 0.0)).xyz);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      // Light bounces around inside a crown and shines through thin leaves, so
      // the shaded side stays green rather than going black.
      reflectedLight.indirectDiffuse *= 1.0 + .3 * crownDay;
      #if NUM_DIR_LIGHTS > 0
      {
        float through = pow(max(dot(normalize(vViewPosition), -directionalLights[0].direction), 0.0), 4.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * vec3(.55, .72, .2) * through * .12;
      }
      #endif`)},i.customProgramCacheKey=()=>"regional-spray-crown-light",r.onBeforeCompile=d;const h=new co(e,i,o);h.customDepthMaterial=r,h.name="Refined regional tree sprays";const c=Rn*vl,f=new co(new at(.57,1,1,7,1,!0),new ie({map:A0()}),c);f.name="Refined regional branches";for(const m of[h,f])m.instanceMatrix.setUsage(xe),m.instanceColor=new Mt(new Float32Array(m.count*3),3).setUsage(xe),m.visible=!1,m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,t.add(m);return h.renderOrder=7200,{canopy:h,wood:f,cellIds:n,impostors:a,treeTime:l}}function t1(t){const e=Mo.get(t);let o,n,a=[];const s=new ce,i=new Gt,r=new N,l=new N,d=new N(1/0,1/0,1/0),h=new Map;let c=0,f=0;return(m,u,g)=>{if(Pn.has(t))return o&&(o.canopy.visible=o.wood.visible=!1),d.set(1/0,1/0,1/0),n=void 0,a=[],Ml;if(!u||!e||!e.count||m.position.y>48){n&&(o&&(o.canopy.visible=o.wood.visible=!1),d.set(1/0,1/0,1/0),n=void 0,a=[]);return}o&&(o.treeTime.value=g);const{position:p}=m;m.getWorldDirection(r);const v=m.projectionMatrix.elements[0],x=m.projectionMatrix.elements[5];if(p.distanceToSquared(d)<5.5&&r.dot(l)>.9982&&Math.abs(c-v)<.015&&Math.abs(f-x)<.015)return n;d.copy(p),l.copy(r),c=v,f=x,s.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),i.setFromProjectionMatrix(s);for(let C=0;C<4;C++)i.planes[C].constant+=10;const b=[],{x:w,z:M}=p;for(let C=Math.floor((w-Tt)/yt);C<=Math.floor((w+Tt)/yt);C++)for(let _=Math.floor((M-Tt)/yt);_<=Math.floor((M+Tt)/yt);_++){const D=e.cells.get(Ts(C,_));if(D)for(const L of D){if(L.y)continue;const O=n?.has(L.id),W=(L.x-w)**2+(L.z-M)**2;W>(O?Tt:gl)**2||!i.intersectsSphere(L.bounds)||b.push({site:L,distanceSq:W,priority:W-(O?120:0)})}}b.sort((C,_)=>C.priority-_.priority||C.site.id-_.site.id);const z=b.slice(0,Rn).map(({site:C,distanceSq:_})=>({site:C,grade:_<29**2?2:_<56**2?1:0})).sort((C,_)=>C.site.id-_.site.id);if(z.length===a.length&&z.every((C,_)=>C.site.id===a[_].site.id&&C.grade===a[_].grade))return n;if((z.length!==a.length||z.some(({site:C})=>!n?.has(C.id)))&&(n=z.length?new Set(z.map(({site:C})=>C.id)):void 0),a=z,!z.length)return o&&(o.canopy.visible=o.wood.visible=!1),n;o??=Pl(t);const{canopy:y,wood:k,cellIds:S,impostors:R,treeTime:T}=o;T.value=g;let P=0,A=0;const E=C=>{y.setMatrixAt(P,C.matrix),y.setColorAt(P,C.color),S.setX(P,C.cell),R.setX(P++,0)},B=C=>{re.position.set(C.x,C.height*.62,C.z),re.rotation.set(0,0,0),re.scale.set(C.spread*1.75,C.spread*1.55,1),re.updateMatrix(),y.setMatrixAt(P,re.matrix);const _=Ds(C.tint).multiplyScalar(.94);y.setColorAt(P,_),S.setX(P,xo.indexOf(C.species)),R.setX(P++,1)};for(const{site:C,grade:_}of z){let D=h.get(C.id);D||(h.size>=bl&&h.delete(h.keys().next().value),h.set(C.id,D=zl(C)));for(const L of D.branches)k.setMatrixAt(A,L.matrix),k.setColorAt(A++,L.color);if(!_)B(C);else{D.primary.forEach(E);for(let L=0;L<D.secondary.length;L+=_===2?1:3)E(D.secondary[L])}}y.count=P,k.count=A;for(const C of[y,k])C.visible=C.count>0,C.instanceMatrix.addUpdateRange(0,C.count*16),C.instanceMatrix.needsUpdate=!0,C.instanceColor.addUpdateRange(0,C.count*3),C.instanceColor.needsUpdate=!0;return S.addUpdateRange(0,P),S.needsUpdate=!0,R.addUpdateRange(0,P),R.needsUpdate=!0,n}}const To={upland:{leaves:[5402947,5930056,4154184,7373652],undergrowth:[4414266,6386500,8291922],accent:10196581,bark:6837058,spread:.94,height:1.05,evergreen:.68},shore:{leaves:[6390874,8099679,4746835,8756324],undergrowth:[6324057,7967350,9082208],accent:10921066,bark:8022616,spread:1.07,height:1.04,evergreen:.91},town:{leaves:[6455116,8231255,4417856,8820320],undergrowth:[6387016,7768147,8950110],accent:12823920,bark:7887174,spread:.9,height:.95,evergreen:.86},meadow:{leaves:[7503951,8426327,4810568,9018984],undergrowth:[7176266,8623954,10264419],accent:13021824,bark:7756615,spread:1.1,height:.93,evergreen:.93}},Ws=2*Math.PI,Jo=(t,e,o,n,a,s)=>((t-o)/a)**2+((e-n)/s)**2<1;function On(t,e){return Jo(t,e,-416,-1490,400,355)||Jo(t,e,330,-750,360,260)?"shore":Jo(t,e,-1050,1110,545,490)||e<-980||Math.abs(t)>1750?"upland":Math.abs(t)<805&&Math.abs(e)<790?"town":"meadow"}function bt(t,e,o){const n=a=>Math.round((t>>a&255)*(1-o)+(e>>a&255)*o);return n(16)<<16|n(8)<<8|n(0)}const Cl={oak:{color:0,top:.68,width:1.79,height:.59,layer:.38,lighter:10990957},maple:{color:1,top:.7,width:1.5,height:.72,layer:.29,lighter:11974773},"shortleaf pine":{color:2,top:.61,width:1.39,height:.7,layer:.24,lighter:10135670},"flowering dogwood":{color:3,top:.63,width:1.69,height:.43,layer:.5,lighter:13948583}};function _l(t,e,o,n){const a=n?.87:To[o].evergreen;return t>a?"shortleaf pine":e<9&&t>.45&&t<.63?"flowering dogwood":t>.34&&t<.71?"maple":"oak"}function o1(t,e,o,n,a,s,i,r){const l=On(e,o),d=To[l],h=_l(i,n,l,r),c=Cl[h],f=bt(s,d.leaves[c.color],.78),m=a*d.spread,u=i*Ws,g=n*d.height,p=Math.cos(u)*m,v=Math.sin(u)*m,x=()=>{if(t.tier="mid",t.shape("taper",e,n*.26,o,n*.054,n*.52,n*.057,d.bark),t.tier="items",h==="shortleaf pine")t.shape("cone",e,n*c.top,o,m*c.width,n*c.height,m*c.width,f,"paint",u),t.tier="mid",t.shape("cone",e+p*.06,n*.81,o+v*.06,m*.85,n*.43,m*.78,bt(f,c.lighter,.13),"paint",u+.45);else{if(t.shape("crown",e,n*c.top,o,m*c.width,g*c.height,m*c.width*.93,f,"paint",u,(i-.4)*.26),t.tier="detail",t.shape("crown",e+p*c.layer,n*(c.top+.025),o+v*c.layer,m*1.18,g*c.height*.69,m*1.15,bt(f,c.lighter,.23),"paint",u+.7,-.2),i<.54){const b=h==="flowering dogwood"?.63:.82;t.shape("crown",e-p*c.layer,n*b,o-v*c.layer,m*1.13,g*c.height*.61,m*1.2,bt(f,c.lighter,.18),"paint",u,.15)}!r&&i<.28&&t.shape("taper",e+p*.14,n*.51,o+v*.14,n*.032,n*.32,n*.033,d.bark,"paint",-u,.61)}!r&&h!=="shortleaf pine"&&t.withPremiumDetail(()=>{t.tier="mid";const b=i<.48?4:3;for(let w=0;w<b;w++){const M=u+w*2.39996,z=m*(.42+.095*(w%3)),y=e+Math.cos(M)*z,k=o+Math.sin(M)*z,S=n*(c.top+w%2*.056+(w===2?-.084:0)),R=bt(f,w%2?c.lighter:d.undergrowth[0],.13+w*.035);t.tier=w<2?"mid":"detail",t.shape(w<2?"crown":"ball",y,S,k,m*1.19,g*c.height*.63,m*1.1,R,"paint",M,(w-2)*.12),(w===0||w===2)&&(t.tier="detail",t.bar(e,n*.44,o,y,S-g*c.height*.2,k,n*.018,d.bark,"paint","post"))}}),t.tier="items"};if(!r&&t.scene){const b=Ls(t.scene,{x:e,z:o,height:n,spread:m,species:h,tint:f,bark:d.bark,seed:i});t.withTreeModel(b,x)}else x()}function n1(t,e,o,n,a,s,i,r,l){if(!t.hardwareDetail||!t.scene){l();return}const d=r>.87?"shortleaf pine":a<9&&r>.45&&r<.63?"flowering dogwood":r>.34&&r<.71?"maple":"oak",h=Ls(t.scene,{x:e,z:o,y:n,height:a,spread:s,species:d,tint:i,bark:7492928,seed:r});t.withTreeModel(h,l)}function Al(t,e,o,n,a,s,i,r,l){if(!t.hardwareDetail||!t.scene){l();return}t.withTreeModel(wl(t.scene,{x:e,y:o,z:n,size:a,rise:s,tint:i,yaw:r}),l)}function Is(t,e){let o=(Math.imul(t,2654435761)^Math.imul(e,2246822519)^1256678327)>>>0;return()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296)}function a1(t,e,o,n,a){const i=Math.floor(-Zt/72),r=Math.floor(fa/72),l=Math.floor(Zt/72),d=o?1:2;t.tier="detail";for(let h=i;h<=l;h++)for(let c=r;c<=l;c++){const f=Is(c,h);for(let m=0;m<d;m++){const u=(c+.16+f()*.68)*72,g=(h+.16+f()*.68)*72;if(Math.abs(u)<104&&Math.abs(g)<104)continue;const p=On(u,g),v=To[p],x=1+f()*1.5,b=f()*Ws,w=v.undergrowth[Math.floor(f()*v.undergrowth.length)],M=x*1.25;if(u-M<fa||u+M>Zt||Math.abs(g)+M>Zt||!e(u,g,M))continue;const z=p==="town"&&Va(u,g)<18,y=x*(p==="shore"?.36:p==="town"?.34:.3),k=z?1.7:1.45;if(Al(t,u,0,g,x*k*.5,y,w,b,()=>{t.shape("crown",u,y*.39,g,x*k,y,x*1.24,w,"paint",b,.12),t.shape("crown",u+Math.cos(b)*x*.45,y*.35,g+Math.sin(b)*x*.45,x*.86,y*.8,x,v.undergrowth[1],"paint",b+.4,-.14),o||t.shape("crown",u-Math.cos(b)*x*.4,y*.46,g-Math.sin(b)*x*.4,x*.65,y*.7,x*.7,bt(w,v.accent,.47),"paint",b+.8,.19)}),!o){const S=.7+f()*.46;n&&Rs(n,u,g,b,x,S,w,a)}}}t.tier="items",!o&&n&&Tl(n,e,a)}function Tl(t,e,o){const n=new Map(di.map(a=>[a.id,a]));for(const[a,s]of hi.entries()){const i=n.get(s.a),r=n.get(s.b);if(!i||!r)continue;const l=fi(s)??[i,r],d=Is(a,313);for(let h=1;h<l.length;h++){const c=l[h-1],f=l[h],m=f.x-c.x,u=f.z-c.z,g=Math.hypot(m,u),p=s.kind==="highway"?13:s.kind==="trail"?7:11,v=Math.atan2(m,u);for(let x=7+6*d();x<g-7;x+=p+5*d())for(const b of[-1,1]){const w=s.width/2+6.1+d()*5,M=c.x+(m*x+u*b*w)/g,z=c.z+(u*x-m*b*w)/g,y=1.45+d()*1.35;if(!e(M,z,y*.87))continue;const k=To[On(M,z)],S=k.undergrowth[Math.floor(d()*k.undergrowth.length)];Rs(t,M,z,v+d()*.9,y,.54+d()*.74,S,o)}}}}const El={street:[44,65],highway:[48,70],trail:[46,68]},Ll={delineator:.31,fence:1.75,bench:1.29,waypost:.35,light:.67,hydrant:.43,mailbox:.42,speedSign:.46,vergeBlock:.68},Dl=["waypost","fence","bench","waypost"],Wl=["hydrant","light","speedSign","bench"],Il=["mailbox","light","hydrant","speedSign","mailbox","bench"],Bl=new Set(["Central Avenue","Main Street","Walton Blvd / US-71B"]),Qo=7955783,en=4410697,Fl={hydrant:{kind:"hydrant",radius:.24,height:.74},mailbox:{kind:"mailbox",radius:.3,height:1.2},speedSign:{kind:"sign",radius:.24,height:2.03},waypost:{kind:"marker",radius:.16,height:1.3},delineator:{kind:"delineator",radius:.1,height:.92}};function Ea(t,e,o,n,a,s,i,r,l){const d=Math.sin(a),h=Math.cos(a),c=(f,m,u,g,p,v,x)=>{const b=o+f*h+u*d,w=n-f*d+u*h;if(!l||!i){t.box(b,m,w,g,p,v,x,"paint",a);return}p>=.07&&m+p/2>.16&&t.solids&&(t.solids.boxAt(b,m,w,g,p,v,a),tt.openPart(b,m,w));for(const M of[-1,1])g>=v*.6&&t.shape("tile",b+d*v*M/2,m,w+h*v*M/2,g,1,p,x,"paint",a,0,M*Math.PI/2),v>=g*.6&&t.shape("tile",b+h*g*M/2,m,w-d*g*M/2,v,1,p,x,"paint",a+Math.PI/2,0,M*Math.PI/2);p<Math.min(g,v)*.33&&t.shape("tile",b,m+p/2,w,g,1,v,x,"paint",a)};if(e==="delineator"){const f=s?14933948:14201707;c(0,.47,0,.13,.92,.13,11448485),c(0,.82,0,.17,.17,.17,5067599),c(0,.82,-.095,.12,.102,.036,f),l||c(0,.82,.095,.12,.102,.036,f)}else if(e==="fence"){for(const f of[-1,1])c(0,.46,f*1.54,.17,.96,.18,Qo);for(const f of[.39,.7])c(0,f,0,.12,.14,3.16,11045731)}else if(e==="bench"){const f=s?1:-1;for(const m of[-1,1])c(0,.22,m*.74,.46,.47,.11,en);c(0,.46,0,.52,.1,1.92,10979172),c(f*.27,.74,0,.1,.35,1.92,10320985),l||c(f*.325,.74,0,.017,.03,1.82,7101e3)}else if(e==="waypost"){const f=i?12950110:7119242;c(0,.63,0,.18,1.34,.18,Qo),c(0,.93,0,.23,.23,.23,3887678),c(0,.99,0,.268,.07,.27,f),c(0,.86,0,.26,.052,.26,15130305)}else if(e==="light"){const f=s?-1:1;c(0,1.83,0,.135,3.8,.135,en),c(f*.27,3.7,0,.65,.13,.19,en),c(f*.53,3.6,0,.32,.11,.23,12039580),l||(c(0,.16,0,.32,.39,.32,5594196),t.shape("bulb",o+f*.53*h,3.55,n-f*.53*d,.23,.12,.14,16768933,"lamp",a))}else if(e==="hydrant")t.post(o,.31,n,.22,.6,11354414),t.shape("taper",o,.65,n,.29,.18,.29,11354414,"paint",a),c(0,.43,0,.43,.17,.16,12803902),l||(t.post(o,.12,n,.33,.12,10047553),c(0,.45,-.12,.13,.12,.086,11767659));else if(e==="mailbox"){const f=s?-1:1;c(0,.5,0,.13,.99,.13,Qo),c(0,1.02,0,.49,.25,.29,4541004),c(f*.24,1.03,0,.024,.22,.26,6646634),c(f*.13,1.08,.156,.12,.044,.021,11815477)}else if(e==="speedSign"){if(c(0,.91,0,.065,1.82,.07,7962491),c(0,1.79,0,.43,.46,.047,14671316),!l){const f=s?a+Math.PI:a,m=o+Math.sin(f)*.028,u=n+Math.cos(f)*.028,g=String(Math.round(r*2.237/5)*5);t.plaque(m,1.88,u,.34,.12,f,"SPEED","#eeede3","#2c322c",!1),t.plaque(m,1.71,u,.29,.19,f,g,"#eeede3","#2c322c",!1)}}else{for(const f of[-.36,.36])c(0,.13,f,.22,.31,.36,10329223);c(0,.03,0,.64,.04,1.25,11707533)}}function Nl(t,e,o,n){const s=o?1:2,i=new Map;t.tier="detail";for(const{a:r,b:l,kind:d,width:h,name:c,speed:f=11,pointDistance:m,canPlace:u}of e){const g=l.x-r.x,p=l.z-r.z,v=Math.hypot(g,p);if(v<16)continue;const x=g/v,b=p/v,w=Math.atan2(g,p),M=d==="trail"&&c.startsWith("Coler"),z=d==="trail"?Dl:n(h),y=Math.abs(Math.round(r.x*31+r.z*17+l.x*11+l.z*23)),k=El[d][o?1:0],S=Math.min(12,Math.max(1,Math.round(v/k))),R=Math.min(18,v*.27);for(let T=0;T<S;T++){const P=R+(T+.5)*(v-R*2)/S,A=r.x+x*P,E=r.z+b*P,B=d==="highway"?0:Math.abs(A)<250&&Math.abs(E)<247?4.25:d==="street"?1.7:0;let C=d==="highway"?"delineator":z[(y+T)%z.length];C==="light"&&Bl.has(c)&&Math.abs(A)<270&&Math.abs(E)<258&&(C="vergeBlock");const _=Ll[C],D=h/2+B+_+(d==="highway"?2.35:.78),L=(y+T)%2?1:-1;for(const O of[L,-L]){const W=A+b*O*D,U=E-x*O*D;if(Math.abs(W)<108&&Math.abs(U)<102)continue;const I=`${Math.floor(W/42)},${Math.floor(U/42)}`,F=i.get(I)??0;if(F>=s||m(W,U)<B+_+.2||u&&!u(W,U,_))continue;const G=Fl[C];G&&t.breakable?t.breakable(G.kind,W,U,0,G.radius,G.height,()=>Ea(t,C,W,U,w,O>0,M,f,o)):Ea(t,C,W,U,w,O>0,M,f,o),i.set(I,F+1);break}}}t.tier="items"}function s1(t,e,o){Nl(t,e,o,n=>n>=12?Wl:Il)}const Ul=[14275522,13092025,14208700,12961724,12568520],Ol=[4348240,6703421,4413277,5990480,7687752],La=[11575948,11905953,10395282],Da=[12821131,10976619,10722184],Gl=[6847559,7243344,7636301,6715729];function Cn(t,e,o,n,a){const s=Math.cos(n),i=Math.sin(n),r=(h,c)=>[e+h*s+c*i,o-h*i+c*s];return{point:r,box:(h,c,f,m,u,g,p,v="paint")=>{const[x,b]=r(h,a+f);t.box(x,c,b,m,u,g,p,v,n)},panel:(h,c,f,m,u,g,p)=>{const[v,x]=r(h,a+f);t.refinedFacade(v,c,x,m,u,n,g,p)}}}function $l(t,e,o,n,a,s,i,r){const{x:l,z:d,h}=e,c=It(Math.imul(Math.round(l*40),16697)^Math.imul(Math.round(d*40),7187)|0),f=Math.floor(c()*5),m=Ul[f],u=Ol[f],g=La[f%La.length],p=Cn(t,l,d,a,i/2),v=e.w>e.d?Math.PI/2:0,x=Math.min(e.w,e.d)+1.1,b=Math.max(e.w,e.d)+1,w=f===3?$.standingSeam:$.shingles,M=f===3?9015949:f===1?6582638:n,z=[$.clapboard,$.brick,$.cedar,$.clapboard,$.boardBatten][f],y=f===1?Da[Math.floor(c()*Da.length)]:o;t.tier="mid",t.box(l,h/2,d,e.w,h,e.d,y),t.refinedRoof(l,h+.99,d,x,2.7,b,v,w,M);const k=Math.cos(v),S=Math.sin(v);for(const P of[-1,1]){const A=P*(x*.5-.026);t.box(l+A*k,h-.34,d-A*S,.112,.17,b-.03,m,"paint",v),t.box(l+A*k,h-.4,d-A*S,.146,.055,b-.065,6908769,"paint",v)}if(f!==4){const[P,A]=p.point(-s*.23,-.4);t.box(P,h+.97,A,.94,1.65,1.03,f===1?10845804:10784640,"brick",a),t.box(P,h+1.76,A,1.05,.12,1.14,g,"paint",a),t.box(P,h+1.87,A,.42,.13,.48,5590337,"paint",a)}for(let P=0;P<4;P++){const A=a+P*Math.PI/2,E=P%2===0?s:i,B=(P%2===0?i:s)/2,C=Cn(t,l,d,A,B),_=P===2&&f===1?11969938:y;if(C.panel(0,(h+.59)/2,.022,E-.026,h-.59,z,_),C.panel(0,.3,.042,E-.038,.6,$.foundation,g),C.box(0,.61,.085,E-.04,.075,.105,m),P<2)for(const I of[-1,1])C.box(I*(E/2-.052),(h+.63)/2,.057,.12,h-.66,.105,m);f===1&&C.box(0,h-.24,.075,E-.054,.12,.13,m);const D=P===0,L=f===1?1.28:1.01,O=h>=5.58,W=Math.min(O?1.68:1.48,Math.max(.92,h-L-.43)),U=(I,F,G,V,Y,ae)=>{const be=f===3?5398620:m;C.box(I,F,.084,G+.19,V+.17,.164,f===1?13483690:m),C.panel(I,F,.169,G-.07,V-.035,Y?$.linenGlass:$.openGlass,13424599),ae&&C.box(I,F,.177,.048,V,.05,be),(D||f===0)&&C.box(I,F-V*.05,.177,G-.04,.047,.048,be),C.box(I,F-V/2-.065,.116,G+.25,.078,.22,f===1?g:m),f===1&&C.box(I,F+V/2+.076,.113,G+.29,.125,.165,g)};if(D){const I=E*(f===3?.275:.272),F=Math.min(f===3?2.68:2.34,E*.25),G=Math.min(f===3?1.47:1.91,E*.216);if(U(-I,L+W/2,F,W,f%2===0,F>1.74),U(I,L+W/2+.09,G,W-.12,f%2!==0,G>1.64),f===2&&E>10.5)for(const V of[-I-F*.6,-I+F*.6])C.panel(V,L+W/2,.095,.25,W+.11,$.boardBatten,u)}else{const I=P===2&&E>11.5?3:2;for(let F=0;F<I;F++){const G=E*((F+.5)/I-.5),V=Math.floor(c()*3),Y=Math.min(V===0?1.83:V===1?1.35:.97,E/I*.5),ae=W*(V===2?.78:1);U(G,L+ae*.5+V*.1,Y,ae,(P+F+f)%3===0,Y>=1.52)}}if(O){const I=E>14.2?3:2,F=Math.min(1.66,E/I*.46),G=Math.min(1.36,h-4.02);for(let V=0;V<I;V++)U(E*((V+.5)/I-.5),h-.52-G*.5,F,G,(V+f)%2===0,!0);D&&f!==0&&C.box(0,h*.57,.061,E-.11,.1,.12,m)}}t.tier="detail";const R=Math.min(2.7,h-.45);p.box(0,1.06,.1,1.12,2.1,.12,u),p.box(0,.12,.49,2.28,.19,.89,11511696),p.box(0,R,.58,2.44,.15,1.03,n);const T=R-.27;for(const P of[-1,1]){const A=P*.97;p.box(A,.21+T/2,.86,.1,T,.1,m),p.box(A,.35,.86,.157,.22,.158,m),p.box(A,R-.143,.86,.15,.112,.154,m)}p.box(0,.05,.93,1.73,.16,.39,12102809),p.box(0,1.11,.107,1.3,2.2,.106,m),p.panel(0,1.08,.163,1.03,2.02,$.darkDoor,u),p.box(0,R-.07,1.103,2.45,.129,.07,m),p.box(0,.272,.99,2.2,.064,.059,g);for(const P of[-1,1]){const A=P*Math.min(s*.31,4.6),[E,B]=p.point(A,i/2+1.86);r(E,B,1.08)&&(p.box(A,-.046,1.82,1.9,.049,.9,7693910),t.shape("ball",E,.33,B,1.54,.69,.87,Gl[(f+P+4)%4],"paint",a))}}function i1(t,e,o,n,a,s,i,r,l,d){const h=l===j.paired||a>5.6,c=Math.min(a*.65,h?2.46:1.87),f=Math.min(s*.73,l===j.arch?1.82:2.08),m=Cn(t,e,n,i,0),u=d?$.towerGlass:$.openGlass;m.panel(0,o,.012,c-.1,f-.16,u,12964562),m.box(0,o+f*.5+.1,.11,c+.36,.18,.28,r),m.box(0,o-f*.5-.1,.12,c+.36,.17,.32,r);for(const g of[-1,1])m.box(g*(c/2+.11),o,.1,.17,f+.2,.24,r);h&&m.box(0,o,.055,.073,f-.15,.3,r),m.box(0,o-f*.1,.06,c-.079,.043,.3,r),l===j.pediment&&(m.box(0,o+f*.5+.2,.13,c+.42,.14,.3,r),m.box(0,o+f*.5+.29,.12,c*.52,.09,.24,r))}const Wa=[6903630,5860727,7176048,10129527,9261896,12629923],Ne=[7505490,8885584,6322500,7309141],oo=9402978;function r1(t,e,o,n,a,s,i,r,l,d){const h=Math.cos(a),c=Math.sin(a),f=i/2,{x:m,z:u,h:g}=e,p=It(m*73977+u*97187|0),v=(_,D)=>[m+_*h+D*c,u-_*c+D*h],x=(_,D,L,O,W,U,I,F="paint")=>{const[G,V]=v(_,L);t.box(G,D,V,O,W,U,I,F,a)},b=(_,D,L)=>l(...v(_,D),L),w=(_,D,L)=>{let O=D;for(let W=D;W<=D+24;W+=.7){if(Va(...v(_,W))<=L+1.9)return O;if(!b(_,W,L))break;O=W}return D};t.withRefinement(m,u,78,()=>{d(),t.tier="detail";const _=s>=15?3:2,D=s/_;for(let I=0;I<_;I++){const[F,G]=v((I+.5)*D-s/2,f+.042),V=I===0&&p()>.58?j.paired:j.house;t.facade(F,g*.51,G,D+.005,g*.97,a,V,o)}x(0,1.06,f+.1,1.12,2.1,.12,4742999),x(0,.12,f+.49,2.28,.19,.89,11511696);const L=Math.min(2.7,g-.45);if(x(0,L,f+.58,2.44,.15,1.03,n),r)return;const[O,W]=v(0,-f-.04);t.facade(O,g*.51,W,s-.08,g*.96,a+Math.PI,j.paired,o);for(const I of[-1,1]){const[F,G]=v(I*(s/2+.037),0);t.facade(F,g*.51,G,i-.1,g*.97,a+I*Math.PI/2,j.house,o)}x(-s*.23,g+.97,-.4,.94,1.65,1.03,10517608),x(0,g*.96,f+.09,s,.15,.23,11315352);const U=L-.27;for(const I of[-.97,.97])x(I,.21+U/2,f+.86,.1,U,.1,13090224);x(0,.05,f+.93,1.73,.16,.39,12102809),t.withPremiumDetail(()=>{const I=It(Math.imul(m*100,35897)^Math.imul(u*100,89419)|0),F=[13945010,11970959,13684418,10263947][Math.floor(I()*4)],G=[9471352,11177854,8224884][Math.floor(I()*3)],V=e.w>e.d?Math.PI/2:0,Y=Math.min(e.w,e.d)+1.1,ae=Math.max(e.w,e.d)+1,be=-Math.atan2(Y/2,2.7),J=Math.hypot(Y/2,2.7);for(const X of[-1,1]){const de=V+X*Math.PI/2,Q=m+Math.sin(de)*Y/4,_e=u+Math.cos(de)*Y/4;t.facade(Q,g+1.01,_e,ae-.035,J-.038,de,j.roof,n,be);const[dt,Ye]=v(X*(s/2+.048),0),ve=a+X*Math.PI/2,Je=i>=14?3:2,ht=(i-.12)/Je;for(let ft=0;ft<Je;ft++){const qt=(ft+.5)*ht-(i-.12)/2,Ns=ft===0&&I()>.52?F:o;t.facade(dt+Math.cos(ve)*qt,g*.51,Ye-Math.sin(ve)*qt,ht-.005,g*.95,ve,j.house,Ns)}x(X*(s/2+.07),.27,0,.19,.44,i+.12,G,"stone"),x(X*(s/2+.05),g*.49,f-.01,.14,g*.91,.16,F)}t.box(m,g+2.35,u,.17,.087,ae-.03,n,"paint",V);for(const X of[-1,1])x(X*(s/4+.4),.27,f+.048,s/2-.82,.43,.15,G,"stone");x(0,L-.24,f+1.09,2.12,.16,.13,F);for(const X of[-1,1]){const de=X*Math.min(s*.32,5.15),Q=f+2.08+I()*.36,[_e,dt]=v(de,Q);if(!l(_e,dt,1.15))continue;const Ye=Ne[Math.floor(I()*Ne.length)],ve=1.22+I()*.55,Je=.63+I()*.65;x(de,-.032,Q,ve*1.88,.045,1.21,6774859),t.shape("ball",_e,Je*.55,dt,ve*1.18,Je*1.17,1.12,Ye,"paint",a);for(const ht of[-1,1]){const[ft,qt]=v(de+ht*ve*.56,Q+ht*.14);t.shape("ball",ft,Je*(.39+I()*.31),qt,1.04,Je*.81,.93,Ne[Math.floor(I()*Ne.length)],"paint",a+ht*.22)}}})},()=>$l(t,e,o,n,a,s,i,l)),t.tier="detail";const M=f+1.05,z=w(0,f+2.3,.68);z>M+1.3?x(0,-.01,(M+z)/2,1.38,.05,z-M,11577234,r?"paint":"paving"):b(0,f+2.3,1.08)&&x(0,-.01,f+2.3,1.38,.05,2.5,11773584);const y=p()>.5?1:-1,[k,S]=v(y*(s/2+1.92),f-1.7),R=p()<.23&&l(k,S,2.85);if(R){const _=y*(s/2+1.92),D=f-1.7,L=Wa[Math.floor(p()*Wa.length)];x(_,-.006,D,2.75,.07,6.5,11116943,r?"paint":"paving"),x(_,.6,D,1.78,.54,4.16,L),x(_,1.05,D-.14,1.49,.5,1.95,6518651),x(_,1.32,D-.18,1.46,.12,1.54,L);for(const O of[-1,1])for(const W of[-1,1])x(_+O*.82,.3,D+W*1.29,.24,.51,.51,3422521);for(const O of[-1,1])x(_+O*.62,.65,D+2.09,.24,.12,.051,14736064)}const T=p()>.54?1.6:-.9,P=y*(s/2+1.1),A=f+T,[E,B]=v(P,A);if(l(E,B,1.1)){const _=Ne[Math.floor(p()*Ne.length)];t.shape("crown",E,.42,B,1.34,.94,1.25,_,"paint",a),r||t.shape("crown",E+.31,.57,B-.31,.82,.8,.76,9214044,"paint",a+.7)}if(R||p()<(r?.12:.32)){const _=y*(s/2+1.92),D=f+1.4,L=w(_,D,1.4);if(L-D>2.2&&(x(_,-.003,(D+L)/2,2.78,.07,L-D,11051672,r?"paint":"paving"),!r))for(let O=D+2.6;O<L-.7;O+=2.6)x(_,.028,O,2.72,.012,.032,9341308)}const C=p();if(C<(r?.19:.58)){const _=f+5.15+p()*1.6,D=s*.28,L=Math.min(4.6,s*.28);for(const O of[-1,1]){const W=O*D;if(b(W,_,L/2+.18))if(C<.18){const U=r?"paint":o&1?"stone":"plaster";x(W,.32,_,L,.63,.29,11247499,U),r||x(W,.65,_,L+.08,.12,.39,13155755,"paving")}else if(C<.38){for(const I of[-1,1])x(W+I*L/2,.52,_,.17,1.08,.17,oo);for(const I of[.37,.75])x(W,I,_,L,.115,.105,oo);const U=W-O*L/2;if(b(U,_-.67,.53)){x(U,.56,_-1.06,.12,1.02,.12,oo);for(const I of[.37,.75])x(U,I,_-.52,.1,.095,1.07,oo)}}else{const U=Ne[Math.floor(p()*Ne.length)];for(let G=-L/2;G<=L/2+.01;G+=L/4){const[V,Y]=v(W+G,_);t.shape("crown",V,.48+p()*.09,Y,1.32,.98,1.04,U,"paint",a)}const[I,F]=v(W,_);t.solids?.boxAt(I,.39,F,L+.67,.76,.79,a)}}}t.tier="items"}function l1(t){const e=t?256:512,o=document.createElement("canvas");o.width=o.height=e;const n=o.getContext("2d"),a=It(71521);n.fillStyle="#e6e1c8",n.fillRect(0,0,e,e);const s=["126,88,58","108,122,63","247,246,212","167,153,113","111,132,77"];for(let r=0;r<64;r++){const l=a()*e,d=a()*e,h=(.031+a()*.14)*e,c=s[r%s.length];for(const f of[-e,0,e])for(const m of[-e,0,e]){const u=l+f,g=d+m;if(u<-h||u>e+h||g<-h||g>e+h)continue;const p=n.createRadialGradient(u,g,0,u,g,h);p.addColorStop(0,`rgba(${c},.31)`),p.addColorStop(.44,`rgba(${c},.21)`),p.addColorStop(1,`rgba(${c},0)`),n.fillStyle=p,n.fillRect(u-h,g-h,h*2,h*2)}}for(let r=0;r<e*38;r++){const l=Math.floor(a()*e),d=Math.floor(a()*e),h=a()*(e/170)+.35;n.fillStyle=r%3===0?"#64583e38":r%3===1?"#f3eecc51":"#73914c4e",n.fillRect(l,d,h,1),l+h>e&&n.fillRect(l-e,d,h,1)}for(let r=0;r<36;r++){const l=e*(.009+a()*.018),d=l+a()*(e-2*l),h=l+a()*(e-2*l);for(let c=0;c<8;c++){const f=(a()-.5)*2*l,m=(a()-.5)*2*l,u=e*(.0012+a()*.0042),g=u*(.45+a()*.45);n.fillStyle="#6e644049",n.fillRect(d+f,h+m,u,g),n.fillStyle="#fcf5d572",n.fillRect(d+f,h+m,u*.63,g*.41)}}const i=new De(o);return i.name="Ozark grass and clay",i.wrapS=i.wrapT=Ke,i.colorSpace=ge,i.anisotropy=t?1:4,t&&(i.minFilter=Ln),t?i:Ao(_o.lawn,i)}const Bs={value:0};function c1(t){Bs.value=t}function d1(t,e){t.onBeforeCompile=o=>{e||(o.uniforms.regionalGroundDetail=Bs),o.vertexShader=o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      // The 9.4 km ground plane and the cutout lake plane share raw metre axes.
      // Hardware: a 3.4 m tile keeps grass blades near their real size, with a broad
      // second sample for variation. Software keeps its one fetch at the old 24 m
      // tile, whose broad patches read better than a uniform fine grain.
      vMapUv = position.xy * (1.0 / ${e?"24.0":"3.4"});`),o.vertexShader=`varying float groundDepth;
${o.vertexShader}`.replace("#include <project_vertex>",`#include <project_vertex>
 groundDepth = -mvPosition.z;`),o.fragmentShader=`varying float groundDepth;
const vec3 LAWN_MEAN = vec3(.67, .67, .50);
${e?"":`uniform float regionalGroundDetail;
float groundHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float groundNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(groundHash(i), groundHash(i + vec2(1.0, 0.0)), u.x), mix(groundHash(i + vec2(0.0, 1.0)), groundHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`}${o.fragmentShader}`.replace("#include <map_fragment>",e?`
        vec3 distantGrass = vec3(.73, .71, .55);
        if (groundDepth < 30.0) {
          float detail = 1.0 - smoothstep(15.0, 30.0, groundDepth);
          diffuseColor.rgb *= mix(distantGrass, mix(LAWN_MEAN, texture2D(map, vMapUv).rgb, .5), detail);
        } else {
          diffuseColor.rgb *= distantGrass;
        }`:`
        // Broad grass and chert bands carry to the horizon without sampling
        // the fine turf texture where its grain falls below a screen pixel.
        float grain = sin(dot(vMapUv, vec2(.84, .49))) * sin(dot(vMapUv, vec2(-.37, .71)));
        vec3 distantGrass = vec3(.73, .71, .55);
        vec3 groundColor = distantGrass;
        if (groundDepth < 104.0) {
          float detail = 1.0 - smoothstep(53.0, 104.0, groundDepth);
          // Softened speckle, varied by a broad second sample so the 3.4 m
          // repeat never lines up into a visible grid.
          vec3 turf = mix(LAWN_MEAN, texture2D(map, vMapUv).rgb, .8);
          float broad = texture2D(map, vMapUv * (3.4 / 24.0)).g / LAWN_MEAN.g;
          groundColor = mix(distantGrass, turf * mix(.72, 1.28, clamp(broad - .5, 0.0, 1.0)), detail);
        }
        if (regionalGroundDetail > .5) {
          // Meadow patches at three broad scales and drier, sun-bleached swales:
          // irregular, so the air view shows fields rather than a checkerboard.
          vec2 groundWorld = vMapUv * 3.4;
          float patches = groundNoise(groundWorld / 170.0) * .5 + groundNoise(groundWorld / 63.0 + 7.3) * .32 + groundNoise(groundWorld / 21.0 + 3.1) * .18;
          float dry = smoothstep(.5, .82, groundNoise(groundWorld / 330.0 + 1.7));
          grain = clamp((patches - .5) * 2.4, -1.0, 1.0);
          groundColor *= mix(vec3(1.0), vec3(1.1, 1.03, .84), dry * .55);
        }
        diffuseColor.rgb *= groundColor * mix(vec3(.92, .97, .91), vec3(1.11, 1.04, .96), .5 + grain * .5);`),e||(o.fragmentShader=o.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
      #ifdef FOG_EXP2
        float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      #else
        float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
      #endif
      vec3 groundFogColor = fogColor;
      if (regionalGroundDetail > .5) {
        float farFog = smoothstep( fogNear, fogFar * 1.9, vFogDepth ) * .82;
        float reach = smoothstep( fogNear + ( fogFar - fogNear ) * .45, fogFar, vFogDepth );
        fogFactor = mix( fogFactor, farFog, reach );
        groundFogColor = mix( fogColor, vec3( dot( fogColor, vec3( .3, .59, .11 ) ) ) * vec3( .64, .76, .80 ), .7 * reach );
      }
      gl_FragColor.rgb = mix( gl_FragColor.rgb, groundFogColor, fogFactor );
      #endif`))},t.customProgramCacheKey=()=>`regional-ground-${e?"software":"hardware"}-r3`}const Vl={roof:1,"standing-seam":2,glass:3,"roof-rib":4,"cross-glass":5,omit:0},jl=[9067070,8147001,9856584,8607295,7622714],Ot=[7101e3,7692363,6838342,7890512],K=[12237233,13289403,13815749,11908526],Ze=[7506832,8887452,6521224,10267815,8427159],ql=5133653,Fs=5858401,ko=12433060,zo=[.012,.02,.488,.98],Xe=[.512,.02,.988,.98],ne=[.713,.477,.714,.478],Hl=new ce,Ia=[{x:329,z:-698,length:143,width:24,yaw:-.085,eave:7.3,rise:4.6,patinated:!0},{x:329,z:-753,length:144,width:28,yaw:.026,eave:7.9,rise:6.7,patinated:!0},{x:333,z:-808,length:116,width:24,yaw:-.065,eave:7.55,rise:5.65,patinated:!1}],Xl=[{x:251,z:-729,length:60,width:41,yaw:-Math.PI/2,height:10.3,bend:13},{x:248,z:-786,length:54,width:35,yaw:-Math.PI/2,height:8.1,bend:9},{x:404,z:-760,length:106,width:37,yaw:Math.PI/2,height:9.8,bend:6},{x:395,z:-824,length:43,width:34,yaw:Math.PI/2,height:9.25,bend:5}];function le({x:t,z:e,yaw:o},n,a,s){const i=Math.cos(o),r=Math.sin(o);return[t+n*i+s*r,a,e-n*r+s*i]}function qe(t,e,o,n,a,s,i,r,l){const[d,h,c]=le(e,o,n,a);xt(t,d,h,c,s,i,r,l,"paint",e.yaw)}function _n(t,e,o,n,a,s,i,r){e?t.box(o,n,a,s,i,s,r):t.post(o,n,a,s,i,r)}class Zl{positions=[];colors=[];uvs=[];light=[];indices=[];colliders={solid:[],walkable:[]};refined;constructor(e){e||(this.refined={indices:[],surfaces:[],corners:[]})}quad(e,o,[n,a,s,i],r=0,l,d,h=!0){const c=this.positions.length/3,f=new q(o);for(const u of e)this.positions.push(...u),this.colors.push(f.r,f.g,f.b),this.light.push(r);this.uvs.push(n,a,n,i,s,i,s,a);const m=[c,c+1,c+2,c,c+2,c+3];if(h&&this.indices.push(...m),this.refined){const u=d?Vl[d]:0;this.refined.surfaces.push(u,u,u,u),this.refined.corners.push(0,0,0,1,1,1,1,0),d!=="omit"&&this.refined.indices.push(...m)}if(l)for(const u of m)this.colliders[l].push(this.positions[u*3],this.positions[u*3+1],this.positions[u*3+2])}detail(e,o,n){this.refined&&this.quad(e,o,n,0,void 0,void 0,!1)}addTo(e,o){const n=new Pe;n.setAttribute("position",new ee(this.positions,3)),n.setAttribute("color",new ee(this.colors,3)),n.setAttribute("uv",new ee(this.uvs,2)),n.setAttribute("pavilionGlow",new ee(this.light,1)),n.setIndex(this.indices),n.computeVertexNormals(),n.computeBoundingSphere();for(const f of["solid","walkable"]){const m=new Pe;m.setAttribute("position",new ee(this.colliders[f],3)),e.solids?.terrainGeometry(m,Hl,f==="walkable"),m.dispose()}const a=new $a().load("./world-detail/crystal-bridges-materials.webp");a.colorSpace=ge;const s={value:0},i=new ie({map:a,vertexColors:!0,side:lt});i.onBeforeCompile=f=>{f.uniforms.pavilionNight=s,f.uniforms.sunDirection=pe.direction,f.uniforms.sunColor=pe.color,f.vertexShader=`attribute float pavilionGlow;
varying float vPavilionGlow;
`+f.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vPavilionGlow = pavilionGlow;`),f.fragmentShader=`uniform float pavilionNight;
uniform vec3 sunDirection, sunColor;
varying float vPavilionGlow;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 eye = normalize(vViewPosition);
        vec3 reflected = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
        float fresnel = pow(1.0 - max(0.0, dot(normal, eye)), 4.0);
        float glint = pow(max(dot(reflected, sunDirection), 0.0), 210.0) * smoothstep(-0.02, 0.10, sunDirection.y);
        vec3 sunView = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
        vec3 halfDir = normalize(eye + sunView);
        float lobe = pow(max(dot(normal, halfDir), 0.0), 40.0) * smoothstep(-0.02, 0.10, sunDirection.y);
        totalEmissiveRadiance += sunColor * (glint * 34.0 * fresnel + lobe * 9.0);
        totalEmissiveRadiance += vec3(1.0, 0.56, 0.16) * pavilionNight * vPavilionGlow;`)};const r=new rt(n,i);r.name="Crystal Bridges / roofs, pale stone, glass and paths",r.receiveShadow=!0,r.castShadow=!o;const l=e.mat.window;r.onBeforeRender=()=>{s.value=l.emissiveIntensity/.88},e.scene.add(r);let d=this.refined,h;return{mesh:r,setRefined:f=>{f&&!h&&d&&(h=Kl(n,d,a,s),d=void 0);const m=f?h:void 0,u=m?.geometry??n;r.geometry!==u&&(r.geometry=u,r.material=m?.material??i)}}}}function Kl(t,e,o,n){const a=new Pe;for(const[i,r]of Object.entries(t.attributes))i!=="normal"&&a.setAttribute(i,r);a.setAttribute("pavilionFinish",new ee(e.surfaces,1)),a.setAttribute("pavilionPanel",new ee(e.corners,2)),a.setIndex(e.indices),a.computeVertexNormals(),a.boundingSphere=t.boundingSphere;const s=new ie({map:o,vertexColors:!0,side:lt});return s.onBeforeCompile=i=>{i.uniforms.pavilionNight=n,i.uniforms.sunDirection=pe.direction,i.uniforms.sunColor=pe.color,i.vertexShader=`attribute float pavilionGlow;
    attribute float pavilionFinish;
    attribute vec2 pavilionPanel;
    varying float vPavilionGlow, vPavilionFinish;
    varying vec2 vPavilionPanel;
    ${i.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
      vPavilionGlow = pavilionGlow;
      vPavilionFinish = pavilionFinish;
      vPavilionPanel = pavilionPanel;`)}`,i.fragmentShader=`uniform float pavilionNight;
    uniform vec3 sunDirection, sunColor;
    varying float vPavilionGlow, vPavilionFinish;
    varying vec2 vPavilionPanel;

    float pavilionEdge(float distanceToEdge, float width, float pixels) {
      return 1.0 - smoothstep(max(0.0, width - pixels * .5), width + pixels * .5, distanceToEdge);
    }
    ${i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float finish = vPavilionFinish;
      bool roof = finish > .5 && finish < 2.5;
      bool glazing = (finish > 2.5 && finish < 3.5) || finish > 4.5;
      bool thinRib = finish > 3.5 && finish < 4.5;
      vec2 panel = finish > 4.5 ? vPavilionPanel.yx : vPavilionPanel;
      vec2 footprint = max(fwidth(panel), vec2(.0002));
      vec3 eye = normalize(vViewPosition);
      vec3 reflected = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
      float fresnel = pow(1.0 - max(0.0, dot(normal, eye)), 4.0);
      float sky = smoothstep(-.09, .78, reflected.y);
      vec3 skyTint = mix(vec3(.26,.31,.34), vec3(.18,.31,.44), sky);
      skyTint *= mix(1.0, .35, pavilionNight);
      float glow = vPavilionGlow;

      if (roof) {
        // Raised seams run in one direction across all transverse sections.
        // Screen-space coverage keeps the slender strips intact at distance.
        float repeats = finish > 1.5 ? 2.0 : 3.0;
        float phase = fract(panel.x * repeats);
        float line = pavilionEdge(min(phase, 1.0 - phase), .023, footprint.x * repeats);
        float shadow = pavilionEdge(abs(phase - .060), .014, footprint.x * repeats);
        vec3 metal = mix(diffuseColor.rgb, vColor.rgb, finish > 1.5 ? .60 : .28);
        diffuseColor.rgb = metal * (1.0 - shadow * .18) + metal * line * .23;
        totalEmissiveRadiance += skyTint * (.11 + fresnel * .26 + line * .064);
      } else if (glazing) {
        // Recessed silhouettes sit behind the warm room color and cool glass.
        float vertical = pavilionEdge(abs(panel.x - .5), .014, footprint.x);
        float horizontal = pavilionEdge(abs(panel.y - .60), .018, footprint.y);
        float frame = max(vertical, horizontal);
        float shade = smoothstep(.06, .42, panel.y) * (1.0 - .60 * smoothstep(.79, 1.0, panel.y));
        float interior = .44 + .49 * shade;
        vec3 tint = mix(diffuseColor.rgb * interior, skyTint, .27 + fresnel * .38);
        diffuseColor.rgb = mix(tint, vec3(.07, .079, .077), frame * .87);
        float glint = pow(max(dot(reflected, sunDirection), 0.0), 210.0) * smoothstep(-0.02, 0.10, sunDirection.y);
        totalEmissiveRadiance += sunColor * glint * 34.0 * fresnel * (1.0 - frame);
        totalEmissiveRadiance += skyTint * (.12 + .26 * fresnel) * (1.0 - frame);
        glow *= (.55 + shade * .42) * (1.0 - frame * .90);
      } else if (thinRib) {
        diffuseColor.rgb *= .64;
        glow *= .68;
      }
      vec3 sunView = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
      vec3 halfDir = normalize(eye + sunView);
      float finishGlint = pow(max(dot(normal, halfDir), 0.0), 40.0) * smoothstep(-0.02, 0.10, sunDirection.y);
      totalEmissiveRadiance += sunColor * finishGlint * 9.0;
      totalEmissiveRadiance += vec3(1.0, .56, .16) * pavilionNight * glow;
    `)}`},{geometry:a,material:s}}function Yl(t,e,o,n){const{length:a,width:s,rise:i,patinated:r}=o,l=r?Ot:jl,d=n?20:28,h=n?7:12,c=3.15,f=p=>o.eave+1.65*p*p,m=p=>s*(.5-.12*p*p),u=(p,v,x=0)=>le(o,p*a/2,f(p)+i*(1-.49*p*p)*(1-v*v)+x,v*m(p)),g=(p,v,x,b=0)=>{const w=s*.373;return le(o,p*a/2,He.lerp(c+.04,f(p)-.19,v),x*(He.lerp(w,m(p),v)+b))};for(let p=0;p<d;p++){const v=2*p/d-1,x=2*(p+1)/d-1,b=v+.13/d;for(let w=0;w<h;w++){const M=2*w/h-1,z=2*(w+1)/h-1,y=[zo[0],.03+.93*w/h,zo[2],.03+.93*(w+1)/h];e.quad([u(v,M),u(v,z),u(x,z),u(x,M)],l[p%l.length],y,0,"solid","roof"),e.quad([u(v,M,.08),u(v,z,.08),u(b,z,.08),u(b,M,.08)],10267301,ne,.73,void 0,"roof-rib")}for(const w of[-1,1]){e.quad([g(v,0,w),g(v,1,w),g(x,1,w),g(x,0,w)],Ze[p%Ze.length],ne,.64+p%4*.11,"solid","glass"),e.quad([g(v,0,w,.025),g(v,1,w,.025),g(b,1,w,.026),g(b,0,w,.025)],Fs,ne),e.quad([g(v,.1,w,.033),g(v,.135,w,.033),g(x,.135,w,.033),g(x,.1,w,.033)],5331281,ne),e.quad([g(v,.83,w,.039),g(v,.85,w,.039),g(x,.85,w,.039),g(x,.83,w,.039)],10987419,ne);const M=(z,y,k)=>le(o,z*a/2,f(z)+y,w*(m(z)+k));e.detail([M(v,-.18,.13),M(v,.045,.13),M(x,.045,.13),M(x,-.18,.13)],7829614,ne),e.detail([M(v,.045,.13),M(v,.068,0),M(x,.068,0),M(x,.045,.13)],10921370,ne)}}qe(t,o,0,2.83,0,a+1,.65,s*.79,K[2]),qe(t,o,0,2.47,0,a+1.1,.19,s*.8,8291455);for(const p of[-.36,-.22,-.08,.08,.22,.36])for(const v of[-1,1])qe(t,o,p*a,.83,v*s*.255,1.48,3.14,1.6,K[1]);for(const p of[-1,1]){const v=p*(a/2-3.3),x=p*(a/2+5.4),b=s*.444,w=f(.98)+.15,M=(E,B,C)=>le(o,E,B,C),z=M(v,-.55,-b),y=M(v,-.55,b),k=M(v+p*2.3,w,-b),S=M(v+p*2.3,w,b),R=M(x,-.55,-b),T=M(x,-.55,b),P=M(x,w+.45,-b),A=M(x,w+.45,b);for(const[E,B]of[[[z,k,S,y],K[0]],[[k,P,A,S],K[2]],[[z,R,P,k],K[1]],[[y,S,A,T],K[3]],[[R,T,A,P],K[1]]])e.quad(E,B,Xe,0,"solid");for(const E of[-b-.025,b+.025])for(const B of[2.65,4.85,7.32]){const C=v+p*(B+.55)*2.3/(w+.55);qe(t,o,(C+x)/2,B,E,Math.abs(x-C),.075,.095,K[3])}}}function Jl(t,e,o){const n=Math.round(e.length/(o?4.8:3.05)),a=(i,r,l)=>{const d=e.width*.48,h=He.lerp(-d+e.bend*i*i,d-.26*e.bend*i*i,r);return le(e,i*e.length/2,l,h)},s=(i,r)=>a(i,r,e.height+(1-i*i)*2.4*(1-1.31*(r-.56)**2));for(let i=0;i<n;i++){const r=2*i/n-1,l=2*(i+1)/n-1,d=r+.15/n;for(let h=0;h<4;h++){const c=h/4,f=(h+1)/4,m=(u,g)=>{const[p,v,x]=s(u,g);return[p,v+.065,x]};t.quad([s(r,c),s(r,f),s(l,f),s(l,c)],Ot[(i+h%2)%Ot.length],zo,0,"solid","standing-seam"),t.quad([m(r,c),m(r,f),m(d,f),m(d,c)],11843499,ne,0,void 0,"omit")}for(const h of[0,1]){const c=m=>[a(r,h,m),a(l,h,m),s(l,h),s(r,h)];t.quad(c(-2),K[(i+h)%K.length],Xe,0,"solid");const f=(m,u)=>a(m,h===0?-.004:1.004,s(m,h)[1]+u);t.detail([f(r,-.28),f(l,-.28),f(l,.08),f(r,.08)],7830902,ne);for(const m of[1.45,4.05,7.25]){const u=h===0?-.006:1.006;t.quad([a(r,u,m),a(l,u,m),a(l,u,m+.115),a(r,u,m+.115)],8751491,ne)}if(h===0&&i%5!==0){const m=He.lerp(r,l,.09),u=He.lerp(r,l,.91),g=-.007,p=i%4===0?5.05:2.55,v=i%4===0?7.05:6.32;t.quad([a(m,g,p),a(u,g,p),a(u,g,v),a(m,g,v)],Ze[(i+3)%Ze.length],ne,.58+i%3*.1,void 0,"cross-glass")}}}for(const i of[-1,1])t.quad([a(i,0,-2),a(i,1,-2),s(i,1),s(i,0)],K[0],Xe,0,"solid")}function no(t,e,o,n,a){qe(t,o,0,(n-2.35)/2,0,o.length,n+2.35,o.width,K[1]),qe(t,o,0,n+.14,0,o.length+.19,.32,o.width+.19,K[2]),qe(t,o,0,n+.31,0,o.length-1.2,.105,o.width-1.1,9278094);const s=o.length/2,i=a*(o.width/2+.014);for(const l of[1.3,3.75,6.2,8.65,10.8])l<n-.42&&e.quad([le(o,-s,l,i),le(o,s,l,i),le(o,s,l+.13,i),le(o,-s,l+.13,i)],9146250,ne);const r=Math.round(o.length/4.6);for(let l=1;l<r-1;l++)for(const d of[2.05,5.45,9.25])if(d<n-2.2){const h=o.length/r,c=(l-r/2)*h,f=c+h*.68;e.quad([le(o,c,d,i),le(o,f,d,i),le(o,f,d+2.35,i),le(o,c,d+2.35,i)],Ze[l%Ze.length],ne,.58,void 0,"cross-glass")}for(const l of[-o.length*.31,o.length*.16])qe(t,o,l,n+.56,-.16*o.width,3.7,.46,2.35,10067349)}function Ql(t,e){no(t,e,{x:429,z:-671.25,length:38,width:32.1,yaw:0},6.15,1);const o={x:429,z:-670,yaw:0},n=(s,i,r=0)=>le(o,s,i,17.05-1.75*(s/19)**2+r),a=10;for(let s=0;s<a;s++){const i=(s-5)*3.8,r=(s-4)*3.8;e.quad([n(i,1.04),n(r,1.04),n(r,5.67),n(i,5.67)],Ze[s%Ze.length],ne,.94,void 0,"cross-glass");const l=(d,h)=>n(d,h,.18);if(e.quad([l(i,2.6),l(r,2.6),l(r,2.7),l(i,2.7)],Fs,ne),e.quad([l(i,4.7),l(r,4.7),l(r,4.92),l(i,4.92)],K[2],Xe),s!==5){const[d,,h]=n(i,0,.26);t.box(d,2.88,h,.47,5.57,.52,K[1])}}t.box(429,5.78,-652.8,11.9,.68,.35,K[2]),t.plaque(429,5.78,-652.612,11.7,.46,0,"CRYSTAL BRIDGES","#d0ccbf","#2d4648",!1),t.plaque(429,3.2,-652.78,4.5,.29,0,"GALLERY 02  /  THE WATERLINE","#536662","#eee3cf",!1),no(t,e,{x:427,z:-695,length:33,width:21,yaw:0},9.85,-1),no(t,e,{x:236,z:-815,length:27,width:42,yaw:.19},12.65,1),no(t,e,{x:277,z:-838,length:46,width:19,yaw:-.19},7.25,1)}function ao(t,e,o,n,a){const s=e.map(([i,r,l],d)=>{const h=e[Math.max(0,d-1)],c=e[Math.min(e.length-1,d+1)],f=Math.hypot(c[0]-h[0],c[2]-h[2]),m=(c[2]-h[2])*o/(2*f),u=(h[0]-c[0])*o/(2*f);return[[i-m,r,l-u],[i+m,r,l+u]]});for(let i=1;i<s.length;i++){const r=s[i-1],l=s[i];t.quad([r[1],r[0],l[0],l[1]],n,Xe,0,a)}return s}function tn(t,e,o,n,a,s){const l=(d,h,c)=>{const f=d*Math.PI*2/20;return[e+Math.cos(f)*n*h,c,o+Math.sin(f)*a*h]};for(let d=0;d<20;d++)t.quad([[e,s,o],[e,s,o],l(d+1,1,s),l(d,1,s)],ko,Xe,0,"walkable"),t.quad([l(d,1+.41,-2.1),l(d,1,s),l(d+1,1,s),l(d+1,1+.41,-2.1)],K[d%K.length],Xe,0,"solid"),t.quad([l(d,1.028,s-.15),l(d,1,s+.07),l(d+1,1,s+.07),l(d+1,1.028,s-.15)],K[2],Xe)}function ec(t,e,o){const a=ao(e,[[232,.25,-662],[255,.38,-668],[277,.52,-676],[303,.76,-684],[319,.78,-682],[344,.6,-673],[367,.41,-664],[385,.22,-650],[398,.104,-646]],3.7,10123862,"walkable");for(let l=2;l<7;l++)for(const[d,h]of a[l].entries()){const[c,f,m]=h,[u,g,p]=a[l+1][d];_n(t,o,c,f+.52,m,.205,1.09,8672318),t.bar(c,f+1.07,m,u,g+1.07,p,.085,8672318,"paint","box",.13),t.bar(c,f+.11,m,u,g+.11,p,.18,6638912),t.bar(c,f+.22,m,u,g+.93,p,.086,9855559);const v=.14*(u-c)/Math.hypot(u-c,p-m),x=.14*(p-m)/Math.hypot(u-c,p-m);e.quad([[c-v,f+.4,m-x],[c-v,f+.54,m-x],[c+v,f+.54,m+x],[c+v,f+.4,m+x]],13941637,ne,.36)}ao(e,[[206,.11,-649],[229,.2,-658],[252,.31,-657],[278,.34,-665]],4.15,ko,"walkable"),ao(e,[[395,.36,-673],[388,.77,-696],[389,1.05,-721],[399,1.2,-750],[398,1.23,-790],[382,.94,-825]],4.45,ko,"walkable"),ao(e,[[189,.106,-675],[184,.18,-701],[180,.33,-754],[187,.34,-802],[215,.22,-836]],3.05,11840921,"walkable"),tn(e,282,-727,14.7,11.1,.73),tn(e,375,-723,16.7,10.8,.85),tn(e,362,-680,17.8,10.7,.63);const s=[378,-688],i=15,r=(l,d,h=0)=>{const c=.22+l*2.55/i;return[s[0]+Math.cos(c)*d,5.1+1.32*Math.sin(d*.18)+.038*d+h,s[1]-Math.sin(c)*d]};for(let l=0;l<i;l++){for(const d of[4,8,12,16]){const h=d+4;e.quad([r(l,d),r(l,h),r(l+1,h),r(l+1,d)],Ot[l%Ot.length],zo,0,"solid","roof"),e.quad([r(l,d,.06),r(l,h,.06),r(l+.06,h,.06),r(l+.06,d,.06)],K[2],ne,0,void 0,"roof-rib")}if(l%3===0){const[d,h,c]=r(l,16);_n(t,o,d,(h+.52)/2,c,.27,h-.53,K[1])}}}function tc(t,e){const n=(d,h)=>Math.min(mi(d,h),ui(d,h)-2.4);t.box(485,.036,-608.5,63,.13,22,7172204,"road");const a=[[438,-635],[446,-630],[458,-630],[468,-635],[475,-640],[485,-639],[491,-632],[491,-623],[479,-617],[463,-616],[451,-618]];for(let d=1;d<a.length;d++){const[h,c]=a[d-1],[f,m]=a[d],u=f-h,g=m-c,p=Math.hypot(u,g),v=Math.atan2(u,g);t.box((h+f)/2,.058,(c+m)/2,6.6,.09,p+.9,7172204,"road",v);const x=(h+f)/2+g/p*3.55,b=(c+m)/2-u/p*3.55;n(x,b)>p/2+.5&&t.box(x,.146,b,.76,.08,p+.35,ko,"paving",v)}t.box(469,.033,-628,22,.12,8,7965286,"turf");for(const d of[459,470,480])n(d,-627)>1&&Fn(t,d,-627,5.2,1.94,5862983,d%19/19,e?.095:0);for(const d of[454,479,505])_n(t,e,d,2.26,-597,.17,4.5,ql),t.shape("ball",d,4.54,-597,.45,.17,.26,16768928,"lamp");for(const[d,h]of[[449,-661],[464,-629],[475,-627]])n(d,h)>1.3&&zs(t,d,h,Math.PI*.5);const s=15196365;for(const d of[-616,-601])for(let h=0;h<22;h++)t.box(457+h*2.6,.107,d,.1,.014,5,s);for(let d=0;d<6;d++)t.box(445+d*.56,.114,-632,.31,.013,3.25,s);const i=[15657696,5728620,8483427,5462103,9653820],r=It(2759),l=[[0,-616],[3,-616],[7,-616],[11,-616],[16,-616],[2,-601],[5,-601],[12,-601],[17,-601],[19,-601]];for(const[d,h]of l){const c=458.28+d*2.6,f=i[Math.floor(r()*i.length)],m=.62+.17*r();n(c,h)<3||(t.box(c,.52,h,1.81,.62,4.29,f),t.box(c,1,h-.2,1.54,m,2.67,6451573),t.box(c,1.32+(m-.62)*.5,h-.25,1.44,.085,1.81,f),t.box(c,.54,h+2.147,1.59,.11,.095,11909808),t.box(c,.51,h-2.172,1.62,.1,.09,8801340))}}function h1(t,e){const o=new Zl(e);for(const i of Ia)Yl(t,o,i,e);for(const i of Xl)Jl(o,i,e);Ql(t,o),ec(t,o,e),tc(t,e);const{mesh:n,setRefined:a}=o.addTo(t,e);return{obstacles:Ia.map(({x:i,z:r,length:l,width:d,yaw:h})=>({x:i,z:r,w:Math.abs(l*Math.cos(h))+Math.abs(d*Math.sin(h)),d:Math.abs(l*Math.sin(h))+Math.abs(d*Math.cos(h))})),mesh:n,setRefined:a}}export{j as $,Ec as A,Vr as B,qr as C,Yr as D,Tr as E,At as F,Lc as G,Ve as H,uo as I,Fr as J,Tc as K,In as L,he as M,Ce as N,Wc as O,Dc as P,ga as Q,Cr as R,ac as S,te as T,W0 as U,Mc as V,Zt as W,zs as X,Fn as Y,xt as Z,vi as _,oe as a,Bc as a$,us as a0,Kc as a1,Jc as a2,Xc as a3,zc as a4,kc as a5,sl as a6,jc as a7,Yc as a8,el as a9,fs as aA,Pc as aB,bc as aC,yr as aD,Sc as aE,Kn as aF,xi as aG,ic as aH,rc as aI,mc as aJ,Nc as aK,wc as aL,Vc as aM,Ri as aN,sc as aO,wi as aP,xc as aQ,uc as aR,Ha as aS,ho as aT,hc as aU,fc as aV,c1 as aW,e1 as aX,Qc as aY,_t as aZ,ws as a_,Rr as aa,Hc as ab,Gc as ac,ps as ad,qc as ae,Co as af,Zc as ag,Oc as ah,l1 as ai,d1 as aj,t1 as ak,Ac as al,s1 as am,r1 as an,h1 as ao,n1 as ap,Al as aq,o1 as ar,yc as as,a1 as at,i1 as au,Rc as av,r0 as aw,vc as ax,pc as ay,gc as az,Lo as b,Ic as b0,Fc as b1,Uc as b2,Cc as c,cc as d,dc as e,lc as f,Ui as g,gn as h,pe as i,ha as j,tt as k,s0 as l,_c as m,fa as n,ur as o,$c as p,Ti as q,A0 as r,Di as s,Ao as t,_o as u,me as v,ue as w,k0 as x,ba as y,Qr as z};
