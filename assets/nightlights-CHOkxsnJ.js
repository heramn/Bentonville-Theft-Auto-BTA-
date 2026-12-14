import{b5 as oe,b6 as Se,az as W,i as ae,b7 as ze,ay as Me,b8 as ke}from"./regional-art-BNddq5vH.js";import{s as X}from"./index-BnQUw0EC.js";import{a as ce}from"./interior-art-DlmT3Vd6.js";import{l as C,a as Ce,b as k,p as Ae}from"./sites-CLpGNGQg.js";import{m as Ge,b5 as Pe,b as z,a3 as K,as as Ie,aU as De,a4 as Be,au as Le,Q as T,aa as ne,T as Z,d as de,X as Re,M as he,c as Fe,C as M,_ as _e,b6 as je,a1 as Ee,Z as Oe,B as Ue,F as Ne,h as se,Y as We,b7 as Xe,l as qe,ab as re,az as Ve}from"./three-D-uhAm6N.js";import"./world-map-ckbULxEt.js";import"./rapier-CKC5f6tm.js";import"./r3Sites-BfmDK9kW.js";const q=new M(10133665),Te=new M(9276035),Ze=new M(7238519),I=new M(1909540),Ke=new M(16773590),$e=new M(16774364);function D(t,o,e=0){const s=(t.index,t),r=s.attributes.position.count,c=new Float32Array(r*3),i=new Float32Array(r).fill(e);for(let l=0;l<r;l++)o.toArray(c,l*3);return s.setAttribute("color",new T(c,3)),s.setAttribute("glow",new T(i,1)),s.deleteAttribute("uv"),s}const A=(t,o,e,s,r,c,i=!1,l=0)=>D(new Fe(t,o,e,s,1,i).translate(0,r+e/2,0),c,l);function He(){const t=C.cobra,o=Ce.cobra,e=new Pe(new z(0,t-.75,0),new z(0,t+.05,.25),new z(0,t+.02,o-.42)),s=new K(1,8,3,0,Math.PI*2,0,Math.PI/2).scale(.24,.15,.5).rotateX(-.06).translate(0,t-.02,o-.06),r=new Ie(1,8).rotateX(Math.PI/2).scale(.19,1,.4).translate(0,t-.035,o-.04),c=[A(.26,.3,.32,6,0,Te),A(.075,.125,t-.35,6,.32,q,!0),A(.06,.075,.18,6,t-.05,q),D(new De(e,5,.045,4,!1),q),D(s,Ze),D(r,Ke,1)],i=ce(c);for(const l of c)l.dispose();return i}function Qe(){const t=C.post,o=new K(1,8,6).scale(.285,.33,.285).translate(0,t+.17,0),e=[A(.3,.33,.4,8,0,I),A(.09,.21,1.05,6,.26,I,!0),A(.07,.07,t-1.45,6,1.2,I,!0),A(.245,.2,.13,8,t-.2,I),D(o,$e,1),D(new Be(.35,.26,8,1,!0).translate(0,t+.6,0),I),A(.02,.035,.27,4,t+.7,I)],s=ce(e);for(const r of e)r.dispose();return s}function ie(t){const o=new Ge({vertexColors:!0,roughness:.52,metalness:.55,emissive:t,emissiveIntensity:0});return o.name="Street light pole and lens",o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float glow;
varying float lensGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lensGlow=glow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float lensGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=lensGlow;`)},o.customProgramCacheKey=()=>"bta-nightlights-pole",o}const Ye=`
  attribute vec4 halo;      // xyz head position, w size (metres)
  attribute vec3 haloTint;
  uniform float minPixels, pixelScale;
  varying vec2 corner;
  varying vec3 tint;
  void main() {
    corner = position.xy;
    tint = haloTint;
    vec4 eye = viewMatrix * vec4(halo.xyz, 1.0);
    // Pull the card toward the eye so the lamp head does not cut it.
    eye.xyz += normalize(-eye.xyz) * .45;
    float depth = max(-eye.z, .1);
    float size = max(halo.w, minPixels * depth / pixelScale);
    eye.xy += position.xy * size;
    gl_Position = projectionMatrix * eye;
  }`,Je=`
  uniform float strength;
  varying vec2 corner;
  varying vec3 tint;
  void main() {
    float r2 = dot(corner, corner);
    if (r2 > 1.0) discard;
    float core = exp(-r2 * 14.0);
    float bloom = exp(-r2 * 3.2) * .22;
    gl_FragColor = vec4(tint * (core + bloom) * strength, 1.0);
  }`;function et(t){const o=new Le;o.setAttribute("position",new T(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);const e=new ne(new Float32Array(t*4),4).setUsage(Z),s=new ne(new Float32Array(t*3),3).setUsage(Z);o.setAttribute("halo",e),o.setAttribute("haloTint",s),o.instanceCount=0;const r={strength:{value:0},minPixels:{value:2.6},pixelScale:{value:600}},c=new de({name:"Street lamp halo",uniforms:r,vertexShader:Ye,fragmentShader:Je,transparent:!0,depthWrite:!1,blending:Re,toneMapped:!1}),i=new he(o,c);return i.name="Street lamp halos",i.frustumCulled=!1,i.renderOrder=20,{mesh:i,halo:e,tint:s,uniforms:r}}class tt{constructor(o,e=64){this.items=o,this.cell=e,o.forEach((s,r)=>{const c=`${Math.floor(s.x/e)}:${Math.floor(s.z/e)}`,i=this.cells.get(c);i?i.push(r):this.cells.set(c,[r])})}items;cell;cells=new Map;nearest(o,e,s,r,c){if(r<=0||s<=0)return[];const i=[],l=this.cell,g=s*s;for(let w=Math.floor((o-s)/l);w<=Math.floor((o+s)/l);w++)for(let y=Math.floor((e-s)/l);y<=Math.floor((e+s)/l);y++)for(const x of this.cells.get(`${w}:${y}`)??[]){const b=this.items[x],B=(b.x-o)**2+(b.z-e)**2;B<=g&&(!c||c(b,x))&&i.push({i:x,d:B})}return i.sort((w,y)=>w.d-y.d||w.i-y.i),i.slice(0,r).map(w=>w.i)}}function le(t,o,e){return t<=0?{poles:0,range:0,pools:0,solids:0}:{poles:o,range:t>=3?460:t>=2?380:300,pools:e,solids:t>=1?40:0}}class ot{constructor(o,e=150,s=20){this.grid=o,this.range=e,this.step=s}grid;range;step;anchorX=1/0;anchorZ=1/0;current=new Set;update(o,e,s){return s<=0?this.current.size?(this.current=new Set,this.anchorX=1/0,this.current):null:(o-this.anchorX)**2+(e-this.anchorZ)**2<this.step*this.step?null:(this.anchorX=o,this.anchorZ=e,this.current=new Set(this.grid.nearest(o,e,this.range,s)),this.current)}reset(){this.anchorX=1/0,this.anchorZ=1/0,this.current=new Set}}const at=`
  varying vec3 ray;
  void main() {
    ray = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
    gl_Position = clip.xyww;
  }`,nt=`
  uniform vec3 sunDir, sunColor, horizon, townDir;
  uniform float night, day, golden, wet, time, moonPhase, starStrength, cloudStrength, townGlow, drift, moonRadius;
  varying vec3 ray;

  float hash13(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float hash12(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3. - 2. * f);
    return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0., a = .5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= .5; }
    return v;
  }

  // Stars on a 3D cell grid over the unit sphere: one candidate per cell, kept
  // well inside its cell, anti-aliased by the screen footprint of the grid.
  vec3 stars(vec3 dir) {
    vec3 total = vec3(0.);
    for (int layer = 0; layer < 2; layer++) {
      float density = layer == 0 ? 150. : 320.;
      vec3 p = dir * density;
      vec3 cell = floor(p);
      float h = hash13(cell + float(layer) * 71.);
      float keep = layer == 0 ? .007 : .0035;
      if (h > keep) continue;
      vec3 jitter = vec3(hash13(cell + 3.1), hash13(cell + 7.7), hash13(cell + 1.3));
      vec3 star = cell + .3 + .4 * jitter;
      float pixel = max(length(fwidth(p)), 1e-4);
      float d = length(p - star - dir * dot(p - star, dir));
      float spot = 1. - smoothstep(.0, 1.15 * pixel, d);
      float magnitude = pow(h / keep, 2.2);
      float bright = (layer == 0 ? 1.1 : .42) * (1. - magnitude * .8);
      float twinkle = .72 + .28 * sin(time * (1.3 + 3.1 * jitter.x) + jitter.y * 40.);
      vec3 hue = mix(vec3(.78, .86, 1.), vec3(1., .9, .76), jitter.z);
      total += hue * spot * bright * twinkle;
    }
    return total;
  }

  void main() {
    vec3 dir = normalize(ray);
    float e = dir.y;
    vec3 color = vec3(0.);
    float alpha = 0.;

    // Light dome over town: a low warm band, strongest toward downtown.
    float lowSky = exp(-max(e, 0.) / .075) * smoothstep(-.06, .02, e);
    vec2 across = normalize(dir.xz + 1e-5);
    float toward = mix(1., .25 + .75 * pow(max(0., dot(across, townDir.xy)), 2.), townDir.z);
    color += vec3(.62, .40, .25) * lowSky * toward * townGlow * night;

    // Stars above the haze line (the painted ridges reach about 11 degrees).
    float clearSky = smoothstep(.17, .36, e) * starStrength * night * night * (1. - wet);
    if (clearSky > .001) color += stars(dir) * clearSky * (1. - .55 * exp(-max(e, 0.) / .12));

    // Moon opposite the sun, as the base sky has it, drawn larger with its phase.
    vec3 moonDir = -sunDir;
    float moonVisible = smoothstep(.12, .55, night) * smoothstep(-.02, .03, moonDir.y) * (1. - .85 * wet);
    if (moonVisible > .001) {
      vec3 right = normalize(cross(vec3(0., 1., 0.), moonDir) + vec3(1e-4, 0., 0.));
      vec3 up = cross(moonDir, right);
      float facing = dot(dir, moonDir);
      vec2 disc = vec2(dot(dir, right), dot(dir, up)) / moonRadius;
      float r2 = dot(disc, disc);
      if (facing > 0.) {
        float edgeWidth = max(fwidth(r2), .02);
        float inside = 1. - smoothstep(1. - edgeWidth, 1., r2);
        if (inside > 0.) {
          vec3 n = vec3(disc, sqrt(max(0., 1. - r2)));
          float phaseAngle = moonPhase * 6.2831853;
          vec3 light = vec3(sin(phaseAngle), 0., -cos(phaseAngle));
          float lit = smoothstep(-.06, .08, dot(n, light));
          float maria = fbm(disc * 2.6 + 4.) ;
          float albedo = .92 - .34 * smoothstep(.42, .7, maria);
          vec3 moon = vec3(1., .97, .9) * (lit * albedo * (.82 + .18 * n.z) + .035);
          color = mix(color, moon * 1.6, inside * moonVisible);
          alpha = max(alpha, inside * moonVisible);
        }
        float glowAngle = sqrt(max(0., 2. * (1. - facing)));
        float litShare = .5 - .5 * cos(moonPhase * 6.2831853);
        color += vec3(.55, .62, .74) * exp(-glowAngle / .05) * .16 * litShare * moonVisible * (1. - inside * moonVisible);
      }
    }

    // Fair-weather cumulus on a cloud deck, fading into the horizon band the base sky paints.
    float deck = smoothstep(.05, .2, e) * cloudStrength * (1. - .8 * wet);
    if (deck > .001) {
      vec2 p = dir.xz / max(e, .05) * .62 + vec2(drift, drift * .37);
      float base = fbm(p);
      float shape = smoothstep(.52, .78, base + .12 * fbm(p * 3.1 + 5.));
      if (shape > .001) {
        vec2 toSun = normalize(sunDir.xz + 1e-4) * .09;
        float ahead = fbm(p + toSun);
        float lit = clamp((base - ahead) * 7. + .45, 0., 1.);
        float rim = smoothstep(.0, .35, 1. - shape) * lit;
        vec3 shadeDay = mix(horizon * .78, vec3(.74, .79, .86), .45);
        vec3 brightDay = mix(vec3(1.), sunColor, .45 + .4 * golden) * 1.15;
        vec3 cloud = mix(shadeDay, brightDay, lit * .85);
        // At night: dark vapour, faintly warm underneath from the town and cool on top from the moon.
        vec3 nightCloud = horizon * .45 + vec3(.05, .032, .02) * townGlow * 2. + vec3(.012, .016, .024) * lit;
        cloud = mix(cloud, nightCloud, night);
        cloud += sunColor * rim * (.25 + .9 * golden) * day;
        cloud = mix(cloud, horizon, smoothstep(.3, .06, e) * .6);
        float cover = shape * deck * (.55 + .45 * day);
        color = mix(color, cloud, cover);
        alpha = alpha + cover * (1. - alpha);
      }
    }
    // Premultiplied: additive light (stars, glows) carries no alpha, moon and clouds cover.
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }`;function st(){const t={sunDir:{value:new z(0,1,0)},sunColor:{value:new M(1,1,1)},horizon:{value:new M(.7,.75,.8)},townDir:{value:new z(0,1,0)},night:{value:0},day:{value:1},golden:{value:0},wet:{value:0},time:{value:0},moonPhase:{value:.62},starStrength:{value:1},cloudStrength:{value:1},townGlow:{value:.12},drift:{value:0},moonRadius:{value:.017}},o=new de({name:"Night and cumulus sky layer",uniforms:t,vertexShader:at,fragmentShader:nt,side:Ue,transparent:!0,depthWrite:!1,blending:Oe,blendSrc:Ee,blendDst:je,blendEquation:_e,toneMapped:!1,fog:!1}),e=new he(new K(1,32,16),o);return e.name="Stars, moon, town glow and cumulus",e.frustumCulled=!1,e.renderOrder=9001,{mesh:e,uniforms:t}}const rt={sashLit:{key:"sash",gain:.78},window:{key:"window",gain:.72}},it=t=>t.startsWith("City / ")?rt[t.slice(t.lastIndexOf(" ")+1)]:void 0;function lt(){const t=new Map;function o(e,s,r){if(t.has(e))return;const c=e.onBeforeCompile,i=e.customProgramCacheKey;t.set(e,{material:e,onBeforeCompile:c,cacheKey:i}),e.onBeforeCompile=(l,g)=>{c.call(e,l,g),l.uniforms.facadeLit=oe.lit,l.uniforms.facadeTime=oe.time,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoomBay;
varying vec2 vRoomPane;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vRoomPane=uv;
          #ifdef USE_INSTANCING
            vRoomBay=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
          #else
            vRoomBay=(modelMatrix*vec4(transformed,1.)).xyz;
          #endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRoomBay;
varying vec2 vRoomPane;
`+Se).replace("totalEmissiveRadiance *= diffuseColor.rgb;",`totalEmissiveRadiance *= facadeRoom(vRoomBay,vRoomPane)*(.55+.45*diffuseColor.rgb)*${r.toFixed(3)};`)},e.customProgramCacheKey=()=>`${i.call(e)}|bta-rooms-${s}`,e.needsUpdate=!0}return{apply(e){for(const r of e.children)s(r);function s(r){const c=it(r.name);if(c){const i=r.material;for(const l of Array.isArray(i)?i:[i])o(l,c.key,c.gain)}for(const i of r.children)s(i)}return t.size},restore(){for(const e of t.values())e.material.onBeforeCompile=e.onBeforeCompile,e.material.customProgramCacheKey=e.cacheKey,e.material.needsUpdate=!0;t.clear()},get count(){return t.size}}}const V={display:{exposureLift:-.08,poolGain:2,poolLift:.26,beamGain:.3,glow:1.6,halo:.55},hdr:{exposureLift:-.12,poolGain:7,poolLift:.22,beamGain:.19,glow:3.2,halo:1.1}},ct="__btaNightExposure",j=t=>{globalThis[ct]=t};function yt(t){const{scene:o}=t,e=new tt(k),s=new ot(e),r=new Map;let c=0,i=le(0,0,0),l=V.display,g=null,w=null,y=[],x=0,b={x:1/0,z:1/0,dx:0,dz:0,frames:0};const B=.38,$=new Ne,ue=new se,E=new We,L=new z,O=new se,H=new Ve,Q=new z,Y=new z,me=new z(0,1,0),_=new M,R=lt();let U=0;function pe(){const h=ie(16761466),u=ie(16771268),m=new re(He(),h,96),f=new re(Qe(),u,96);for(const d of[m,f])d.count=0,d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!1,d.instanceMatrix.setUsage(Z),o.add(d);m.name="Street lights: cobra heads",f.name="Street lights: globe posts";const p=et(192),v=st();return v.uniforms.moonPhase.value=B,o.add(p.mesh,v.mesh),{cobra:m,post:f,cobraMat:h,postMat:u,halo:p,sky:v}}function N(a){if(a&&!w){const n=k.map(m=>({x:m.headX,z:m.headZ,height:m.headY,color:m.color,yaw:m.yaw})),h=Me(o,n),u=ke(n);w=()=>{h(),u()}}else!a&&w&&(w(),w=null)}function J(){for(const a of r.values())a.remove();r.clear(),s.reset()}function ee(){g&&(g.cobra.visible=g.post.visible=g.halo.mesh.visible=g.sky.mesh.visible=!1)}function fe(a){const n=a.camera,{x:h,z:u}=n.position;n.getWorldDirection(L);const m=(h-b.x)**2+(u-b.z)**2,f=L.x*b.dx+L.z*b.dz;return m<16&&f>.997&&++b.frames<45?!1:(b={x:h,z:u,dx:L.x,dz:L.z,frames:0},$.setFromProjectionMatrix(ue.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),y=e.nearest(h,u,i.range,i.poles,p=>(E.center.set((p.x+p.headX)/2,C[p.kind]/2,(p.z+p.headZ)/2),E.radius=C[p.kind]*.6+2,$.intersectsSphere(E))),!0)}function ve(a){const n=g;let h=0,u=0;x=0;const m=a.night>.05,f=n.halo.halo.array,p=n.halo.tint.array;for(const v of y){const d=k[v],F=t.ground(d.x,d.z,1.5),S=d.kind==="corner"?.81:1;if(H.setFromAxisAngle(me,d.yaw),Q.set(S,S,S),Y.set(d.x,F,d.z),O.compose(Y,H,Q),d.kind==="post"?n.post.setMatrixAt(u++,O):n.cobra.setMatrixAt(h++,O),m){const G=d.kind==="post",P=F+(G?C.post+.17:C[d.kind]*S-.12),xe=G?d.x:d.x+(d.headX-d.x)*S,be=G?d.z:d.z+(d.headZ-d.z)*S;f.set([xe,P,be,G?.8:d.kind==="corner"?.95:1.2],x*4),_.setHex(d.color),p.set([_.r,_.g,_.b],x*3),x++}}n.cobra.count=h,n.post.count=u,n.cobra.instanceMatrix.needsUpdate=n.post.instanceMatrix.needsUpdate=!0,n.halo.mesh.geometry.instanceCount=x,n.halo.halo.needsUpdate=n.halo.tint.needsUpdate=!0}function ge(a){const n=s.update(a.player.x,a.player.z,i.solids);if(n){for(const[h,u]of r)n.has(h)||(u.remove(),r.delete(h));for(const h of n)if(!r.has(h)){const u=k[h],m=Ae[u.kind],f=u.kind==="post"?C.post:C[u.kind]*(u.kind==="corner"?.81:1);r.set(h,t.addSolid({x:u.x,z:u.z,w:m*2,d:m*2,h:f,shape:"cylinder"}))}}}let te=!1;function we(a){if(c<=0||!g)return;if(!a.outdoor){ee(),j(void 0);return}const n=g;n.cobra.visible=n.post.visible=n.sky.mesh.visible=!0;const h=a.night>.05;(fe(a)||h!==te)&&ve(a),te=h,ge(a);const m=Math.min(1,Math.max(0,(a.night-.08)/.7));n.cobraMat.emissiveIntensity=n.postMat.emissiveIntensity=l.glow*m,n.halo.mesh.visible=h&&x>0,n.halo.uniforms.strength.value=l.halo*m*(1-.25*a.wet);const f=a.camera,p=t.renderer.domElement.height||720;n.halo.uniforms.pixelScale.value=p*.5*f.projectionMatrix.elements[5];const v=n.sky.uniforms,d=ae.direction.value;v.sunDir.value.copy(d).normalize(),v.sunColor.value.copy(ae.color.value),o.fog&&"color"in o.fog&&v.horizon.value.copy(o.fog.color),v.night.value=a.night,v.day.value=1-a.night,v.wet.value=a.wet;const F=v.sunDir.value.y;v.golden.value=Math.max(0,Math.min(1,(.34-F)/.26))*Math.max(0,Math.min(1,(F+.06)/.1)),v.time.value=a.time,v.drift.value=a.time*.0035%1e3;const{x:S,z:G}=f.position,P=Math.hypot(S,G);v.townDir.value.set(-S/(P||1),-G/(P||1),Math.min(1,Math.max(0,(P-150)/750))),v.townGlow.value=.13*(1-.55*Math.min(1,Math.max(0,(P-300)/2200))),j(1+l.exposureLift*m),ze(a.hour,a.time),R.count<2&&(U-=a.dt)<=0&&(U=2,R.apply(o))}function ye(a){if(c=a.tier,i=le(c,a.world.lightPoles,a.world.lightPools),c<=0){ee(),J(),N(!1),R.restore(),U=0,W(o,null),X(null),j(void 0);return}l=c>=2?V.hdr:V.display,g??=pe(),N(!0),W(o,{extraPools:i.pools,range:175,gain:l.poolGain,lift:l.poolLift}),X({gain:l.beamGain}),b.frames=1e9}return{update:we,setBudget:ye,drawnLamps:()=>y.map(a=>({...k[a],ground:t.ground(k[a].x,k[a].z,1.5)})),scene:()=>o,pick:(a,n)=>{const h=t.camera,u=new Xe,m=t.renderer.domElement;return u.setFromCamera(new qe(a/m.clientWidth*2-1,1-n/m.clientHeight*2),h),u.intersectObjects(o.children,!0).slice(0,4).map(f=>{const p=f.object.material;return{name:f.object.name,type:f.object.type,distance:Math.round(f.distance*10)/10,material:p?.type,materialName:p?.name,emissive:p?.emissive?.getHexString(),intensity:p?.emissiveIntensity,map:p?.map?.name??!!p?.map,instance:f.instanceId}})},stats:()=>({lamps:k.length,poles:y.length,halos:x,pools:i.pools,solids:r.size,roomMaterials:R.count,moonPhase:Math.round(B*100)/100,tier:c}),dispose(){if(J(),N(!1),R.restore(),W(o,null),X(null),j(void 0),g){const a=g;for(const n of[a.cobra,a.post,a.halo.mesh,a.sky.mesh])o.remove(n),n.geometry.dispose(),n.material.dispose();a.cobra.dispose(),a.post.dispose(),g=null}}}}export{yt as createNightLights};
