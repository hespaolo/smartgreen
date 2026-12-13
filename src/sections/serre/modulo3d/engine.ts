// @ts-nocheck
/* The SmartGreen Terra 1 aeroponic module, in 3D.
 *
 * Ported from the team's standalone file (Modulo aeroponico SmartGreen,
 * fotorealistico): same geometry, materials, lights and post-processing, on
 * three r128 so the look is unchanged. What changed: it mounts into a root
 * element instead of the document, takes every word from the page's locale,
 * reads its backdrop and selection colours from the brand tokens, stops when
 * scrolled away or unmounted, and the props that were not the module (tent,
 * fans, ducting, ceiling loom, webcam, cardboard) are gone.
 *
 * Trimmed for load time: no post-processing, no picking, info card or quiz,
 * a smaller shadow map, a pixel ratio capped lower on phones, and no redraw
 * while the scene stands still. What remains: the three zoom levels and the
 * floating labels, which take the camera to their component.
 *
 * Left untyped on purpose: it is a direct port of a large imperative script,
 * and typing three r128 internals line by line would add noise, not safety. */
import * as THREE from "three";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

export function mount(root, labels, onReady) {
const $=s=>root.querySelector(s);
const stage=root; // il root del componente è lo stage
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const R=(a,b)=>a+rnd()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- renderer ---------- */
const canvas=$('#m3d-c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setClearColor(0x000000,0);
const coarse=matchMedia('(pointer: coarse)').matches;
let PR_MAX=Math.min(devicePixelRatio||1,coarse?1.5:2);
renderer.setPixelRatio(PR_MAX);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.9;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.localClippingEnabled=true;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,0.01,30);
/* sfondo: il canvas è trasparente, sotto si vede il gradiente CSS dello stage.
   Dipinto nella scena passerebbe dal tone mapping e diventerebbe grigio. */
/* ambiente di riflessione: tenda buia, un pannello LED sopra, pareti in mylar che riflettono */
(function(){const pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();
  es.add(new THREE.Mesh(new THREE.BoxGeometry(6,6,6),new THREE.MeshBasicMaterial({color:0x15181a,side:THREE.BackSide})));
  const pl=(c,x,y,z,w,h,rx,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);es.add(m);};
  pl(new THREE.Color(11,10.8,10.4),0,1.4,0,1.5,.95,Math.PI/2,0);                       // lampada LED
  pl(new THREE.Color(1.5,1.56,1.6),0,.3,-2.9,5,3.2,0,0);                               // parete di fondo
  pl(new THREE.Color(.42,.45,.48),-2.9,.2,0,5,3.2,0,Math.PI/2);                         // parete sinistra
  pl(new THREE.Color(.65,.68,.7),2.9,.4,.6,4,3,0,Math.PI/2);                        // parete destra
  pl(new THREE.Color(.35,.38,.4),0,.3,2.9,4,2.4,0,0);                                  // fronte aperto
  pl(new THREE.Color(.03,.03,.03),0,-2.9,0,6,6,Math.PI/2,0);                           // pavimento nero
  scene.environment=pm.fromScene(es,0.035).texture;pm.dispose();})();
if(RectAreaLightUniformsLib)RectAreaLightUniformsLib.init();

/* ---------- procedural textures ---------- */
function cv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c;}
function tex(c,srgb=true,rep){const t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}return t;}
function normalFromHeight(hc,strength){
  const w=hc.width,h=hc.height,src=hc.getContext('2d').getImageData(0,0,w,h).data;
  return cv(w,h,(g)=>{const img=g.createImageData(w,h),d=img.data,H=(x,y)=>src[(((y+h)%h)*w+((x+w)%w))*4]/255;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x+1,y)-H(x-1,y))*strength,dy=(H(x,y+1)-H(x,y-1))*strength;const l=Math.hypot(dx,dy,1),i=(y*w+x)*4;
      d[i]=(-dx/l*.5+.5)*255;d[i+1]=(dy/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=255;}
    g.putImageData(img,0,0);});
}
const slotA=tex(cv(64,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#000';
  const rr=(x,y,ww,hh,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+hh,r);g.arcTo(x+ww,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+ww,y,r);g.fill();};
  rr(24,20,16,92,8);rr(24,148,16,92,8);g.beginPath();g.arc(32,130,6,0,7);g.fill();}),false);
slotA.wrapT=THREE.RepeatWrapping;
function leafCanvas(){return cv(160,240,(g,w,h)=>{
  const cx=w/2,pts=[],N=90;
  const hw=u=>.47*Math.pow(Math.sin(Math.PI*Math.min(.999,Math.pow(u,.85))),.75)*(u<.12?u/.12*.6+.4:1);
  const ser=u=>u>.2?.045*Math.pow(1-((u*15)%1),1.6):0;
  for(let i=0;i<=N;i++){const u=i/N;pts.push([cx+(hw(u)+ser(u))*w,h-2-u*(h-6)]);}
  for(let i=N;i>=0;i--){const u=i/N;pts.push([cx-(hw(u)+ser(u+.033))*w,h-2-u*(h-6)]);}
  const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();};
  path();g.save();g.clip();
  const gr=g.createLinearGradient(0,h,0,0);gr.addColorStop(0,'#4f8d2c');gr.addColorStop(.6,'#62a337');gr.addColorStop(1,'#6fb141');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const rg=g.createRadialGradient(cx,h*.45,10,cx,h*.45,w*.55);rg.addColorStop(0,'rgba(20,50,10,0)');rg.addColorStop(1,'rgba(20,50,10,.28)');g.fillStyle=rg;g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(205,240,160,.55)';g.lineWidth=2.4;g.beginPath();g.moveTo(cx,h);g.lineTo(cx,6);g.stroke();
  g.lineWidth=1.3;g.strokeStyle='rgba(200,235,150,.4)';
  for(let i=1;i<13;i++){const y=h-i*h/13.5;[1,-1].forEach(s=>{g.beginPath();g.moveTo(cx,y+8);g.quadraticCurveTo(cx+s*w*.2,y-4,cx+s*w*.46,y-24);g.stroke();});}
  for(let i=0;i<1400;i++){const c=rnd()<.5?'30,70,15':'170,215,120';g.fillStyle=`rgba(${c},${R(.03,.09)})`;g.beginPath();g.arc(R(0,w),R(0,h),R(1,3),0,7);g.fill();}
  g.lineWidth=3.5;g.strokeStyle='rgba(225,245,190,.9)';path();g.stroke();g.restore();
});}
const leafTex=tex(leafCanvas());
function fruitTex(top,bot,seedC){return tex(cv(256,256,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(.3,bot);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let r=0;r<13;r++)for(let c=0;c<15;c++){const x=(c+(r%2)*.5)/15*w,y=(r+.6)/13.5*h;g.fillStyle='rgba(60,0,0,.3)';g.beginPath();g.ellipse(x,y+1,5.5,7,0,0,7);g.fill();g.fillStyle=seedC;g.beginPath();g.ellipse(x,y,2.6,3.6,0,0,7);g.fill();}}));}
const ripeTex=fruitTex('#e4503f','#b8121c','#f2cf63'), unripeTex=fruitTex('#dbe8b8','#eef0d6','#cbb766');
const glowTex=tex(cv(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}));
const lineGlow=tex(cv(8,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}));
const ledStrip=tex(cv(32,8,(g,w,h)=>{g.fillStyle='#8a8a86';g.fillRect(0,0,w,h);g.fillStyle='#fffdf6';g.fillRect(4,1,22,6);}),true,[120,1]);
const woodTex=tex(cv(256,256,(g,w,h)=>{g.fillStyle='#d2b07e';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=`rgba(${R(120,160)|0},${R(80,110)|0},50,${R(.08,.25)})`;g.lineWidth=R(1,3);const y=R(0,h);g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x*.03+i)*R(1,4));g.stroke();}}));
const breadTex=tex(cv(128,80,(g,w,h)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,w,h);g.fillStyle='#3b3b3b';for(let y=6;y<h-4;y+=5)for(let x=4;x<w-2;x+=4){if(y>36&&y<44)continue;g.fillRect(x,y,1.6,1.6);}g.fillStyle='#d33';g.fillRect(2,2,w-4,1);g.fillStyle='#35c';g.fillRect(2,h-3,w-4,1);}));
const ductBump=tex(cv(8,64,(g,w,h)=>{for(let y=0;y<h;y++){const c=128+127*Math.sin(y/h*Math.PI*2*4);g.fillStyle=`rgb(${c|0},${c|0},${c|0})`;g.fillRect(0,y,w,1);}}),false,[30,1]);


/* ---------- texture aggiuntive per il realismo ---------- */
// vasetto a rete: asole verticali
const potSlits=tex(cv(128,64,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(0,0,w,5);
  for(let i=0;i<14;i++){const x=i*w/14+2;g.fillRect(x,10,w/14-5,h-18);}}),false);
// spugna: taglio a croce al centro
const foamMap=tex(cv(128,128,(g,w,h)=>{g.fillStyle='#2e2f31';g.fillRect(0,0,w,h);
  for(let i=0;i<1800;i++){const c=R(30,70)|0;g.fillStyle=`rgba(${c},${c},${c+2},${R(.3,.8)})`;g.fillRect(R(0,w),R(0,h),R(1,2.2),R(1,2.2));}
  g.strokeStyle='#050506';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w/2,h*.2);g.moveTo(w/2,h/2);g.lineTo(w*.3,h*.68);g.moveTo(w/2,h/2);g.lineTo(w*.7,h*.68);g.stroke();
  g.strokeStyle='rgba(120,120,125,.45)';g.lineWidth=1;g.beginPath();g.arc(w/2,h/2,w*.44,0,7);g.stroke();}));
// cartone ondulato
const cardTex=tex(cv(256,256,(g,w,h)=>{g.fillStyle='#b88a58';g.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=3){g.fillStyle=`rgba(${R(90,130)|0},${R(60,90)|0},35,${R(.08,.22)})`;g.fillRect(x,0,1.5,h);}
  for(let i=0;i<500;i++){g.fillStyle=`rgba(${R(70,150)|0},${R(50,100)|0},30,${R(.04,.12)})`;g.fillRect(R(0,w),R(0,h),R(2,12),R(1,3));}
  g.fillStyle='rgba(60,40,20,.25)';g.fillRect(0,h*.5-1,w,2);}),true,[2,2]);
// foglia: nervature in rilievo e superficie "bollosa" tra una nervatura e l'altra
const leafNorm=tex(normalFromHeight(cv(160,240,(g,w,h)=>{const cx=w/2;g.fillStyle='#707070';g.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){const x=R(0,w),y=R(0,h),r=R(3,9),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,255,255,${R(.04,.12)})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);}
  g.lineCap='round';g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(cx,h);g.lineTo(cx,6);g.stroke();
  g.lineWidth=2.6;for(let i=1;i<13;i++){const y=h-i*h/13.5;[1,-1].forEach(s=>{g.beginPath();g.moveTo(cx,y+8);g.quadraticCurveTo(cx+s*w*.2,y-4,cx+s*w*.46,y-24);g.stroke();});}
  g.lineWidth=1.1;g.strokeStyle='rgba(255,255,255,.55)';for(let i=0;i<34;i++){const y=h-i*h/34,s=i%2?1:-1;g.beginPath();g.moveTo(cx,y);g.lineTo(cx+s*w*R(.12,.3),y-R(6,16));g.stroke();}}),2.4),false);
// etichette scritte a pennarello / stampate
function labelTex(txt,w,h,bg,fg,font){return tex(cv(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+2);}));}
const lampLabel=labelTex('LAMP 1   100',256,48,'#b9bdbf','#17314f','italic 600 26px "Comic Sans MS","Segoe Print",cursive');
// gocce di condensa sul coperchio
const dropGeo=new THREE.SphereGeometry(1,10,8);
/* ---------- materials ---------- */
const clipPlane=new THREE.Plane(V3(0,0,-1),100);
const S=o=>new THREE.MeshStandardMaterial(o), P=o=>new THREE.MeshPhysicalMaterial(o);
const clip=m=>{m.clippingPlanes=[clipPlane];m.clipShadows=true;m.side=THREE.DoubleSide;return m;};
const V2=(x,y)=>new THREE.Vector2(x,y);
const M={
  // tenda: le pareti guardano verso l'interno; dall'esterno si vedono solo come un velo scuro (vedi sezione tenda)
  pole:S({color:0xa5aaad,metalness:.85,roughness:.38}), poleBlack:S({color:0x151617,roughness:.55}),
  cord:S({color:0xf0c21c,roughness:.7}), strap:S({color:0xf2b705,roughness:.75}),
  rack:S({color:0xb4b8b6,metalness:.18,roughness:.5,alphaMap:slotA,alphaTest:.5,side:THREE.DoubleSide}),
  shelf:S({color:0xa5a9a7,metalness:.12,roughness:.55}),
  tub:clip(P({color:0x0b0c0d,roughness:.62,clearcoat:.14,clearcoatRoughness:.5,envMapIntensity:.9})),
  tubIn:clip(S({color:0x0f1011,roughness:.85})),
  pot:clip(S({color:0x151617,roughness:.5,alphaMap:potSlits,alphaTest:.5})),
  potRim:clip(S({color:0x151617,roughness:.5})),
  foam:clip(S({color:0xffffff,map:foamMap,roughness:1})),
  capO:clip(P({color:0xe8380f,roughness:.55,clearcoat:.25,clearcoatRoughness:.35})), capRing:clip(P({color:0xf0684a,roughness:.38,clearcoat:.4})),
  pebble:clip(S({roughness:.97})),
  leaf:S({map:leafTex,normalMap:leafNorm,normalScale:V2(.9,.9),alphaTest:.45,side:THREE.DoubleSide,roughness:.6,envMapIntensity:.9,vertexColors:true,emissive:0x1d3a0c,emissiveMap:leafTex,emissiveIntensity:.22}),
  stem:S({color:0x6f9440,roughness:.55}), runner:S({color:0xbb7461,roughness:.55}), sheath:S({color:0xa9604e,roughness:.6}),
  petal:S({color:0xfbfaf4,roughness:.6,side:THREE.DoubleSide,emissive:0x333328,emissiveIntensity:.35}), yellow:S({color:0xf0c030,roughness:.6}),
  ripe:P({map:ripeTex,roughness:.3,clearcoat:.7,clearcoatRoughness:.25}), unripe:S({map:unripeTex,roughness:.45}),
  root:S({color:0xdccfae,roughness:.8,emissive:0x1a150a,emissiveIntensity:.5}),
  pvc:S({color:0xeeeeea,roughness:.35}), pvcGrey:S({color:0xb4b8b4,roughness:.45}),
  brass:S({color:0xc49a45,metalness:.9,roughness:.28}), black:S({color:0x121212,roughness:.4}),
  steel:S({color:0xc2c7ca,metalness:1,roughness:.22}), alu:S({color:0xd6dadd,metalness:.95,roughness:.3}), aluDark:S({color:0x9ba1a5,metalness:.9,roughness:.35}),
  water:clip(P({color:0x1f6d66,transparent:true,opacity:.55,roughness:.05,metalness:0,depthWrite:false})),
  waterVol:clip(S({color:0x184f4a,transparent:true,opacity:.35,roughness:.2,depthWrite:false})),
  box:P({color:0xd2d5d3,roughness:.42,clearcoat:.15,clearcoatRoughness:.4}), boxLid:P({color:0xe8eae8,roughness:.1,transparent:true,opacity:.35,side:THREE.DoubleSide}),
  wood:S({map:woodTex,roughness:.8}), bread:S({map:breadTex,roughness:.5}),
  pcbP:S({color:0x5a2f86,roughness:.45}), pcbR:S({color:0x9a2330,roughness:.45}), pcbG:S({color:0x1f6b3a,roughness:.45}), pcbB:S({color:0x234e9a,roughness:.45}),
  chip:S({color:0x222222,roughness:.35}), gold:S({color:0xd8ad4c,metalness:.9,roughness:.3}),
  pump:S({color:0x2b3033,roughness:.55}), motor:S({color:0x3b4043,metalness:.6,roughness:.35}),
  glass:P({color:0xdff0f4,roughness:.05,transparent:true,opacity:.55}), probeG:P({color:0x2d8a55,roughness:.35,clearcoat:.4}),
  fan:S({color:0xf1f1ee,roughness:.5}), duct:S({color:0xc8ccce,metalness:1,roughness:.35,bumpMap:ductBump,bumpScale:.004}),
  conduit:S({color:0x151515,roughness:.6,bumpMap:ductBump,bumpScale:.002}),
  ledOn:new THREE.MeshBasicMaterial({map:ledStrip,color:new THREE.Color(1.3,1.3,1.3),toneMapped:false}),
  card:S({map:cardTex,roughness:.92}),
  drop:clip(P({color:0xffffff,roughness:.02,metalness:0,transparent:true,opacity:.3,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.2,depthWrite:false})),
  lampLabel:S({map:lampLabel,roughness:.6}),
  fanWhite:P({color:0xf3f3f1,roughness:.35,clearcoat:.3}), wire:S({color:0xb7bcbe,metalness:.9,roughness:.3}),
};
// l'ambiente illumina poco i materiali non metallici: la luce arriva soprattutto dalla lampada
{const KEEP=new Set(['steel','alu','aluDark','pole','brass','gold','wire','duct']);
 Object.keys(M).forEach(k=>{const m=M[k];if(m.isMeshStandardMaterial&&!KEEP.has(k))m.envMapIntensity=(m.envMapIntensity===undefined?1:m.envMapIntensity)*.3;});}
const cableMats={}; const cableMat=c=>cableMats[c]||(cableMats[c]=S({color:c,roughness:.5}));
/* ---------- geometry helpers ---------- */
const UP=V3(0,1,0);
function mesh(geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);return m;}
function box(w,h,d,mat,x,y,z){return mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z);}
function cyl(a,b,r,mat,seg=16,r2){const d=b.clone().sub(a),L=d.length();const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r2===undefined?r:r2,L,seg),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(UP,d.normalize());return m;}
function cable(pts,color,r=.0028){return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(40,pts.length*20),r,7),cableMat(color));}
function rrLoop(w,d,r,n=7){const pts=[],hw=w/2-r,hd=d/2-r;[[hw,hd,0],[-hw,hd,1],[-hw,-hd,2],[hw,-hd,3]].forEach(([cx,cz,q])=>{for(let i=0;i<=n;i++){const a=q*Math.PI/2+i/n*Math.PI/2;pts.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r]);}});return pts;}
function loft(levels){const loops=levels.map(l=>rrLoop(l.w,l.d,l.r)),n=loops[0].length,pos=[],uv=[],idx=[];
  loops.forEach((lp,j)=>lp.forEach((p,i)=>{pos.push(p[0],levels[j].y,p[1]);uv.push(i/n,j/(loops.length-1));}));
  for(let j=0;j<loops.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;idx.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
function rrShape(w,d,r,cx=0,cz=0){const s=new THREE.Shape(),x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2;s.moveTo(x0+r,z0);s.lineTo(x1-r,z0);s.quadraticCurveTo(x1,z0,x1,z0+r);s.lineTo(x1,z1-r);s.quadraticCurveTo(x1,z1,x1-r,z1);s.lineTo(x0+r,z1);s.quadraticCurveTo(x0,z1,x0,z1-r);s.lineTo(x0,z0+r);s.quadraticCurveTo(x0,z0,x0+r,z0);return s;}
function mergeGeos(list){
  let n=0;const hasC=list.some(g=>g.attributes.color);list.forEach(g=>n+=g.attributes.position.count);
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=hasC?new Float32Array(n*3):null;const idx=[];let off=0;
  for(const g of list){const p=g.attributes.position,no=g.attributes.normal,u=g.attributes.uv,c=g.attributes.color;
    pos.set(p.array,off*3);if(no)nor.set(no.array,off*3);if(u)uv.set(u.array,off*2);
    if(col){if(c)col.set(c.array,off*3);else col.fill(1,off*3,(off+p.count)*3);}
    if(g.index){const a=g.index.array;for(let i=0;i<a.length;i++)idx.push(a[i]+off);}else for(let i=0;i<p.count;i++)idx.push(i+off);off+=p.count;}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(pos,3));o.setAttribute('normal',new THREE.BufferAttribute(nor,3));o.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(col)o.setAttribute('color',new THREE.BufferAttribute(col,3));o.setIndex(idx);return o;}
const xf=(geo,obj)=>{let r=obj;while(r.parent)r=r.parent;r.updateMatrixWorld(true);return geo.clone().applyMatrix4(obj.matrixWorld);};

/* ---------- registry ---------- */
const COMP={};
function reg(key,obj,meta){obj.traverse(o=>{if(o.isMesh){if(meta.cast!==false)o.castShadow=true;o.receiveShadow=true;}});COMP[key]=Object.assign({key,obj},meta);scene.add(obj);return obj;}

/* ---------- dimensions (m) ---------- */
const RX=.62, RZ=.40, SH=[.06,.50,1.46], POST_H=1.62;
const Y0=.506, YF=Y0+.225, YT=YF+.195, LID_TOP=YT+.018, WY=.655;
const PY=.705, PZ=.13, PX0=-.36, PX1=.34, PR=.014;
const LAMP_Y=1.30;
const TX=1.0, TZ=.72, TH=1.84; // semi-larghezza, semi-profondità e altezza della tenda
// griglia 6 x 4: P pianta, F spugna, O tappo, S agitatore, H sonda pH, E sonda EC
const LAYOUT=['SPFPFP','POPFOH','FPPPPE','POFPOP'];
const cells=[];LAYOUT.forEach((row,j)=>[...row].forEach((t,i)=>cells.push({x:-.30+i*.12,z:-.18+j*.12,t})));
const cellOf=t=>cells.find(c=>c.t===t);

/* ---------- ground shadow (appoggio morbido della tenda sullo stage) ---------- */
{const sh=mesh(new THREE.PlaneGeometry(3.6,2.7),new THREE.MeshBasicMaterial({alphaMap:glowTex,color:0x1b2326,transparent:true,opacity:.16,depthWrite:false}),0,-.002,.05);sh.rotation.x=-Math.PI/2;sh.renderOrder=-1;scene.add(sh);}
/* ---------- rack (slotted angle) ---------- */
(function(){
  const g=new THREE.Group(), W=.042, T=.0022, tiles=POST_H/.085;
  const corners=[[-RX,-RZ],[RX,-RZ],[RX,RZ],[-RX,RZ]];
  corners.forEach(([x,z])=>{const sx=Math.sign(x),sz=Math.sign(z);
    const g1=new THREE.BoxGeometry(W,POST_H,T),g2=new THREE.BoxGeometry(T,POST_H,W);
    [g1,g2].forEach(gg=>{const uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*tiles);});
    g.add(mesh(g1,M.rack,x-sx*W/2,POST_H/2,z));g.add(mesh(g2,M.rack,x,POST_H/2,z-sz*W/2));
    g.add(box(.05,.006,.05,M.black,x-sx*.02,.003,z-sz*.02));});
  SH.forEach((y,si)=>{g.add(box(2*RX,.004,2*RZ,M.shelf,0,y,0));{const nm=S({map:labelTex(String(si+1),64,64,'#c4c7c5','#202020','600 38px sans-serif'),roughness:.7}),pl=mesh(new THREE.PlaneGeometry(.045,.045),nm,.02,y-.016,RZ+.0027);g.add(pl);}
    [-1,1].forEach(s=>{g.add(box(2*RX,.035,.004,M.shelf,0,y-.016,s*RZ));g.add(box(.004,.035,2*RZ,M.shelf,s*RX,y-.016,0));});
    corners.forEach(([x,z])=>g.add(box(.012,.012,.012,M.aluDark,x-Math.sign(x)*.02,y-.01,z+Math.sign(z)*.002)));});
  reg('scaffale',g,{name:'Scaffale',cat:'Struttura',view:[.6,1.25],rmul:.9,cast:false,
    desc:'Scaffale in angolari forati: il modulo sta su un ripiano, la lampada è appesa a quello sopra.'});
  g.traverse(o=>{if(o.isMesh)o.castShadow=false;});
})();

/* ---------- reservoir + lid ---------- */
(function(){
  const g=new THREE.Group();
  const lv=[{y:Y0,w:.84,d:.58,r:.05},{y:Y0+.19,w:.91,d:.65,r:.07},{y:YF-.004,w:.925,d:.665,r:.075},{y:YF,w:.99,d:.73,r:.09},{y:YF-.02,w:.996,d:.736,r:.09}];
  g.add(new THREE.Mesh(loft(lv),M.tub));
  g.add(new THREE.Mesh(loft(lv.slice(0,3).map(l=>({y:l.y+.008,w:l.w-.014,d:l.d-.014,r:l.r-.006}))),M.tubIn));
  const bot=mesh(new THREE.ShapeGeometry(rrShape(.84,.58,.05)),M.tub,0,Y0,0);bot.rotation.x=Math.PI/2;g.add(bot);
  reg('serbatoio',g,{name:'Serbatoio',cat:'Soluzione nutritiva',view:[.4,1.2],rmul:1.1,
    desc:'La vasca di sotto contiene la soluzione nutritiva. Nera e opaca, così la luce non entra e le alghe non crescono.'});
  const d=new THREE.Group();
  const dl=[{y:YF-.016,w:.955,d:.695,r:.085},{y:YF+.008,w:.955,d:.695,r:.085},{y:YF+.012,w:.875,d:.615,r:.072},{y:YT-.02,w:.81,d:.55,r:.06},{y:YT,w:.79,d:.53,r:.045}];
  d.add(new THREE.Mesh(loft(dl),M.tub));
  d.add(new THREE.Mesh(loft(dl.slice(2).map(l=>({y:l.y-.004,w:l.w-.014,d:l.d-.014,r:l.r-.005}))),M.tubIn));
  const holes=(s,list,r)=>list.forEach(c=>{const h=new THREE.Path();h.absarc(c.x,c.z,r,0,Math.PI*2,true);s.holes.push(h);});
  const plate=rrShape(.79,.53,.045);holes(plate,cells,.027);
  const pg=new THREE.ExtrudeGeometry(plate,{depth:.004,bevelEnabled:false,curveSegments:18});pg.rotateX(Math.PI/2);
  d.add(mesh(pg,M.tub,0,YT,0));
  const gap=.022,qw=.79/2-gap/2-.012,qd=.53/2-gap/2-.012;
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>{const cx=sx*(gap/2+qw/2),cz=sz*(gap/2+qd/2);
    const s=rrShape(qw,qd,.035,cx,cz);holes(s,cells.filter(c=>Math.sign(c.x)===sx&&Math.sign(c.z)===sz),.027);
    const eg=new THREE.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelThickness:.005,bevelSize:.005,bevelSegments:3,curveSegments:18});eg.rotateX(Math.PI/2);
    d.add(mesh(eg,M.tub,0,YT+.013,0));});
  reg('coperchio',d,{name:'Coperchio a 24 fori',cat:'Camera radicale',view:[.5,.95],rmul:1,
    desc:'Il coperchio ha quattro settori in rilievo e 24 fori. Separa la chioma, sopra e alla luce, dalla camera radicale, sotto e al buio. I fori liberi si chiudono con dischi di spugna o tappi arancioni.'});
})();

/* ---------- nutrient solution ---------- */
const waterN=tex(normalFromHeight(cv(256,256,(g,w,h)=>{const img=g.createImageData(w,h),d=img.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/w*Math.PI*2,v=y/h*Math.PI*2;
  const val=.5+.12*Math.sin(u*3+Math.sin(v*2)*1.3)+.1*Math.sin(v*4+u)+.06*Math.sin((u+v)*7)+.04*Math.sin(u*11-v*5);const o=(y*w+x)*4;d[o]=d[o+1]=d[o+2]=clamp(val,0,1)*255;d[o+3]=255;}g.putImageData(img,0,0);}),2.5),false,[3,3]);
(function(){
  const g=new THREE.Group(),lerp=(a,b,t)=>a+(b-a)*t,lvl=y=>{const t=(y-Y0)/.19;return {y,w:lerp(.84,.91,t)-.03,d:lerp(.58,.65,t)-.03,r:lerp(.05,.07,t)-.012};};
  const top=lvl(WY);
  M.water.normalMap=waterN;M.water.normalScale=new THREE.Vector2(.35,.35);M.water.needsUpdate=true;
  const sg=new THREE.ShapeGeometry(rrShape(top.w,top.d,top.r),10);sg.rotateX(Math.PI/2);
  const uv=sg.attributes.uv,ps=sg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)+.5,ps.getZ(i)+.5);
  const s=mesh(sg,M.water,0,WY,0);s.userData.low=true;s.renderOrder=2;g.add(s);
  const v=new THREE.Mesh(loft([lvl(Y0+.01),lvl(WY-.001)]),M.waterVol);v.userData.low=true;v.renderOrder=1;g.add(v);
  const vb=mesh(new THREE.ShapeGeometry(rrShape(lvl(Y0+.01).w,lvl(Y0+.01).d,lvl(Y0+.01).r),8),M.waterVol,0,Y0+.01,0);vb.rotation.x=Math.PI/2;vb.userData.low=true;g.add(vb);
  reg('soluzione',g,{name:'Soluzione nutritiva',cat:'Soluzione nutritiva',inside:true,view:[.2,1.28],rmul:.9,cast:false,
    desc:'Acqua e sali minerali, circa 15 cm sul fondo del serbatoio. Quello che le radici non trattengono gocciola e torna qui: il ciclo è chiuso, e la pompa rimette in giro la stessa soluzione.'});
})();

/* ---------- pots, pebbles, foam, caps ---------- */
(function(){
  const g=new THREE.Group(),body=[],rim=[],foam=[],capA=[],capB=[],d=new THREE.Object3D();
  const add=(arr,geo,x,y,z)=>{d.position.set(x,y,z);d.rotation.set(0,0,0);d.scale.set(1,1,1);d.updateMatrixWorld(true);arr.push(geo.clone().applyMatrix4(d.matrixWorld));};
  const bG=new THREE.CylinderGeometry(.026,.02,.06,20,1,true), rG=new THREE.TorusGeometry(.028,.0035,8,28), fG=new THREE.CylinderGeometry(.028,.028,.01,26), cG=new THREE.CylinderGeometry(.05,.05,.008,36), rgG=new THREE.TorusGeometry(.04,.0035,8,36);
  rG.rotateX(Math.PI/2);rgG.rotateX(Math.PI/2);
  cells.forEach(c=>{
    if(c.t==='P'){add(body,bG,c.x,LID_TOP-.03,c.z);add(rim,rG,c.x,LID_TOP+.002,c.z);}
    else if(c.t==='F')add(foam,fG,c.x,LID_TOP-.004,c.z);
    else if(c.t==='O'){add(capA,cG,c.x,LID_TOP+.004,c.z);add(capB,rgG,c.x,LID_TOP+.0085,c.z);}});
  g.add(new THREE.Mesh(mergeGeos(body),M.pot));g.add(new THREE.Mesh(mergeGeos(rim),M.potRim));
  g.add(new THREE.Mesh(mergeGeos(foam),M.foam));g.add(new THREE.Mesh(mergeGeos(capA),M.capO));g.add(new THREE.Mesh(mergeGeos(capB),M.capRing));
  const pebs=[];cells.forEach(c=>{if(c.t!=='P')return;for(let k=0;k<30;k++){const a=R(0,6.28),r=Math.sqrt(rnd())*.022;pebs.push([c.x+Math.cos(a)*r,LID_TOP+R(.0,.012),c.z+Math.sin(a)*r,R(.75,1.3)]);}});
  const pi=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.0065,2),M.pebble,pebs.length),col=new THREE.Color();
  pebs.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.scale.set(p[3],p[3]*R(.8,1),p[3]);d.rotation.set(R(0,3),R(0,3),0);d.updateMatrix();pi.setMatrixAt(i,d.matrix);col.setHSL(R(.04,.07),R(.55,.72),R(.15,.29));pi.setColorAt(i,col);});
  g.add(pi);
  // gocce di condensa sul coperchio
  const drops=[];for(let t=0;t<400&&drops.length<170;t++){const x=R(-.385,.385),z=R(-.255,.255);if(Math.abs(x)<.018||Math.abs(z)<.018)continue;if(cells.some(c=>Math.hypot(c.x-x,c.z-z)<.036))continue;drops.push([x,z,R(.0012,.0032)]);}
  const di=new THREE.InstancedMesh(dropGeo,M.drop,drops.length);
  drops.forEach((q,i)=>{d.position.set(q[0],LID_TOP+.0006,q[1]);d.scale.set(q[2],q[2]*.55,q[2]*(rnd()<.3?1.5:1));d.rotation.set(0,R(0,3),0);d.updateMatrix();di.setMatrixAt(i,d.matrix);});g.add(di);
  reg('vasi',g,{name:'Vasetti, argilla e tappi',cat:'Camera radicale',view:[.5,.8],rmul:.8,
    desc:'Ogni pianta sta in un vasetto a rete riempito di argilla espansa, che tiene fermo il colletto. Gli altri fori sono chiusi da spugna nera o da tappi arancioni.'});
})();

/* ---------- plants ---------- */
function leafletGeo(){const g=new THREE.PlaneGeometry(1.22,1.4,10,14);g.translate(0,.7,0);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.abs(x)*.26-.2*y*y/1.4+.028*Math.sin(x*10+y*3)*y+.04*Math.abs(x)*Math.sin(y*7+x*3));}g.computeVertexNormals();return g;}
const LEAF=leafletGeo();
function tinted(geo,h,s,l){const g=geo.clone(),n=g.attributes.position.count,c=new Float32Array(n*3),col=new THREE.Color();col.setHSL(h,s,l);for(let i=0;i<n;i++){c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b;}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;}
function fruitGeo(){const P=[[0,0],[.1,.03],[.24,.12],[.35,.28],[.41,.46],[.42,.62],[.39,.78],[.3,.9],[.16,.975],[0,1]].map(p=>new THREE.Vector2(p[0],p[1]));return new THREE.LatheGeometry(P,22);}
const FRUIT=fruitGeo();
(function(){
  const leafG=[],stemG=[],runG=[],sheathG=[],ripeG=[],unripeG=[],petalG=[],centG=[],rootG=[];
  const root=new THREE.Object3D();
  const addLeaf=(pos,az,elev,size)=>{const a=new THREE.Object3D();a.position.copy(pos);a.rotation.y=az;root.add(a);
    const t=new THREE.Object3D();t.rotation.x=Math.PI/2-elev;a.add(t);
    [0,1.0,-1.0].forEach((rz,j)=>{const l=new THREE.Object3D();l.rotation.z=rz+R(-.12,.12);l.rotation.y=R(-.25,.25);l.scale.setScalar(size*(j?.86:1));t.add(l);
      leafG.push(xf(tinted(LEAF,R(.2,.27),R(.38,.62),R(.34,.52)),l));});root.remove(a);};
  let fruitsLeft=6;
  cells.forEach(c=>{
    if(c.t!=='P')return;
    const s=R(.8,1.2),crown=V3(c.x,LID_TOP+.012,c.z),nP=Math.floor(R(7,11));
    for(let k=0;k<nP;k++){
      const az=k/nP*Math.PI*2+R(-.4,.4),dir=V3(Math.sin(az),0,Math.cos(az)),young=k<2;
      const rr=(young?R(.01,.03):R(.035,.085))*s,h=(young?R(.07,.12):R(.06,.15))*s;
      const tip=crown.clone().addScaledVector(dir,rr).add(V3(0,h,0)),ctrl=crown.clone().addScaledVector(dir,rr*.15).add(V3(0,h*.75,0));
      stemG.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(crown.clone(),ctrl,tip),10,.0019*s,6));
      sheathG.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(crown.clone().add(V3(0,-.004,0)),crown.clone().addScaledVector(dir,.003).add(V3(0,.01,0)),crown.clone().addScaledVector(dir,rr*.08).add(V3(0,.022,0))),4,.0032,6));
      addLeaf(tip,az+R(-.3,.3),young?R(.5,.95):R(-.12,.38),(young?R(.03,.042):R(.05,.074))*s);}
    if(rnd()<.4){const az=R(0,6.28),dir=V3(Math.sin(az),0,Math.cos(az)),top=crown.clone().addScaledVector(dir,R(.04,.06)).add(V3(0,R(.08,.12),0));
      stemG.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(crown.clone(),crown.clone().add(V3(0,.07,0)),top),8,.0015,5));
      const f=new THREE.Object3D();f.position.copy(top);f.rotation.set(R(-.5,.5),0,R(-.5,.5));root.add(f);
      for(let p=0;p<5;p++){const pe=new THREE.Object3D();pe.rotation.y=p*Math.PI*2/5;f.add(pe);const q=new THREE.Object3D();q.position.set(0,0,.0068);q.rotation.x=-Math.PI/2+.25;pe.add(q);petalG.push(xf(new THREE.CircleGeometry(.0065,12),q));}
      const ce=new THREE.Object3D();f.add(ce);ce.position.y=.0015;centG.push(xf(new THREE.SphereGeometry(.0038,10,6),ce));root.remove(f);}
    if(fruitsLeft>0&&rnd()<.55){fruitsLeft--;
      const az=R(0,6.28),dir=V3(Math.sin(az),0,Math.cos(az)),rr=R(.06,.09),top=crown.clone().addScaledVector(dir,rr).add(V3(0,R(.03,.06),0));
      stemG.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([crown.clone(),crown.clone().addScaledVector(dir,rr*.3).add(V3(0,.06,0)),crown.clone().addScaledVector(dir,rr*.8).add(V3(0,top.y-crown.y+.02,0)),top]),12,.0016,5));
      const H=R(.028,.038),ripe=rnd()<.6,fr=new THREE.Object3D();fr.position.copy(top);fr.rotation.set(R(-.3,.3),R(0,6),R(-.3,.3));root.add(fr);
      const b=new THREE.Object3D();b.position.y=-H;b.scale.set(H*(ripe?1:.85),H,H*(ripe?1:.85));fr.add(b);(ripe?ripeG:unripeG).push(xf(FRUIT,b));
      for(let q=0;q<9;q++){const sp=new THREE.Object3D();sp.rotation.y=q*Math.PI*2/9;fr.add(sp);const t=new THREE.Object3D();t.rotation.x=Math.PI/2+.3;sp.add(t);t.scale.setScalar(.009);leafG.push(xf(tinted(LEAF,.26,.4,.5),t));}
      root.remove(fr);}
    if(rnd()<.55){const az=R(0,6.28),dir=V3(Math.sin(az),0,Math.cos(az)),L=R(.12,.22);
      runG.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([crown.clone(),crown.clone().addScaledVector(dir,.03).add(V3(0,.05,0)),crown.clone().addScaledVector(dir,L*.6).add(V3(0,.02,0)),crown.clone().addScaledVector(dir,L).add(V3(0,.004,0))]),24,.0014,5));}
    rootG.push(new THREE.CylinderGeometry(.006,.0035,.07,8).translate(c.x,LID_TOP-.028,c.z));
    for(let k=0;k<26;k++){const a=R(0,6.28),spread=R(.02,.1),len=R(.1,.22),st=V3(c.x+R(-.01,.01),LID_TOP-.058,c.z+R(-.01,.01)),pts=[V3(c.x+R(-.003,.003),LID_TOP+.004,c.z+R(-.003,.003)),V3(c.x+(st.x-c.x)*.5,LID_TOP-.03,c.z+(st.z-c.z)*.5)];
      for(let q=0;q<=5;q++){const t=q/5;pts.push(V3(st.x+Math.cos(a)*spread*t*t+R(-.006,.006)*t,Math.max(WY+.02,st.y-len*t),st.z+Math.sin(a)*spread*t*t+R(-.006,.006)*t));}
      const cur=new THREE.CatmullRomCurve3(pts);rootG.push(new THREE.TubeGeometry(cur,16,R(.0007,.0013),4));
      for(let q=0;q<2;q++){const p=cur.getPoint(R(.3,.85)),b=R(0,6.28);rootG.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p,p.clone().add(V3(Math.cos(b)*.015,-.012,Math.sin(b)*.015)),p.clone().add(V3(Math.cos(b)*.024,-.035,Math.sin(b)*.024))]),6,.0005,3));}}
  });
  const pg=new THREE.Group();
  pg.add(new THREE.Mesh(mergeGeos(leafG),M.leaf));pg.add(new THREE.Mesh(mergeGeos(stemG),M.stem));pg.add(new THREE.Mesh(mergeGeos(sheathG),M.sheath));pg.add(new THREE.Mesh(mergeGeos(runG),M.runner));
  if(petalG.length){pg.add(new THREE.Mesh(mergeGeos(petalG),M.petal));pg.add(new THREE.Mesh(mergeGeos(centG),M.yellow));}
  reg('piante',pg,{name:'Piante di fragola',cat:'Coltura',view:[.55,1.05],rmul:.9,
    desc:'Dodici piantine di fragola da stolone. Foglie trifogliate su piccioli lunghi, qualche fiore e stoloni rosati che corrono sul coperchio.'});
  const fg=new THREE.Group();if(ripeG.length)fg.add(new THREE.Mesh(mergeGeos(ripeG),M.ripe));if(unripeG.length)fg.add(new THREE.Mesh(mergeGeos(unripeG),M.unripe));
  if(fg.children.length)reg('fragole',fg,{name:'Frutti',cat:'Coltura',view:[.35,1.0],rmul:.8,desc:'I primi frutti, dal verde-bianco al rosso. I peduncoli li portano fuori dalla chioma, asciutti e facili da raccogliere.'});
  const rg=new THREE.Group();rg.add(new THREE.Mesh(mergeGeos(rootG),M.root));
  reg('radici',rg,{name:'Radici',cat:'Camera radicale',inside:true,view:[.25,1.4],rmul:.7,cast:false,
    desc:'Le radici pendono nel buio della camera, sospese in aria. Gli ugelli le bagnano a cicli con una nebbia fine; tra un ciclo e l’altro respirano. È tutto il senso dell’aeroponica.'});
})();

/* ---------- pipes + nozzles ---------- */
const nozzles=[];
(function(){
  const g=new THREE.Group();
  [-PZ,PZ].forEach(z=>{g.add(cyl(V3(PX0,PY,z),V3(PX1,PY,z),PR,M.pvc));g.add(cyl(V3(PX0-.012,PY,z),V3(PX0+.006,PY,z),PR*1.25,M.pvcGrey));
    g.add(cyl(V3(-.2,Y0+.01,z),V3(-.2,PY-PR,z),.005,M.pvcGrey,8));g.add(cyl(V3(.2,Y0+.01,z),V3(.2,PY-PR,z),.005,M.pvcGrey,8));});
  g.add(cyl(V3(PX1,PY,-PZ),V3(PX1,PY,PZ),PR,M.pvc));[-PZ,PZ].forEach(z=>g.add(mesh(new THREE.SphereGeometry(PR*1.2,16,12),M.pvcGrey,PX1,PY,z)));g.add(box(PR*2.8,PR*2.8,PR*2.8,M.pvcGrey,PX1,PY,0));
  g.add(cyl(V3(PX1,.575,0),V3(PX1,PY,0),PR,M.pvc));
  reg('tubi',g,{name:'Tubi rigidi',cat:'Aeroponica',inside:true,view:[.25,1.3],rmul:.75,
    desc:'Due collettori in PVC corrono sotto le radici. Li alimenta la pompa con una mandata verticale e un raccordo a T.'});
  const n=new THREE.Group(),xs=[-.3,-.18,-.06,.06,.18,.3];
  [-PZ,PZ].forEach(z=>xs.forEach((x,k)=>{const dir=V3(R(-.15,.15),1,((k%2)?1:-1)*.35).normalize(),q=new THREE.Group();q.position.set(x,PY+PR*.8,z);q.quaternion.setFromUnitVectors(UP,dir);
    q.add(mesh(new THREE.CylinderGeometry(.0078,.0078,.008,6),M.brass,0,.004,0));q.add(mesh(new THREE.CylinderGeometry(.0045,.0045,.014,10),M.brass,0,.014,0));q.add(mesh(new THREE.CylinderGeometry(.0034,.006,.008,12),M.black,0,.025,0));
    n.add(q);nozzles.push({p:V3(x,PY+PR*.8,z).addScaledVector(dir,.03),d:dir});}));
  reg('ugelli',n,{name:'Ugelli nebulizzatori',cat:'Aeroponica',inside:true,view:[.3,1.22],rmul:.7,rmin:.3,
    desc:'Dodici ugelli in ottone, sei per tubo, inclinati a turno. Con la pompa accesa trasformano la soluzione in nebbia.'});
})();

/* ---------- pump ---------- */
(function(){const g=new THREE.Group(),px=PX1,py=Y0+.04;
  g.add(box(.1,.065,.08,M.pump,px,py,0));g.add(mesh(new THREE.CylinderGeometry(.028,.028,.02,24),M.pump,px,py+.042,0));
  for(let i=0;i<6;i++)g.add(box(.003,.042,.006,M.black,px-.0515,py,-.028+i*.011));
  reg('pompa',g,{name:'Pompa sommersa',cat:'Aeroponica',inside:true,view:[.6,1.3],rmin:.35,
    desc:'Immersa nella soluzione, la spinge in pressione verso gli ugelli. Il Raspberry Pi la accende e la spegne con un relè, a cicli.'});})();

/* ---------- stirrer + probes ---------- */
let impeller;
(function(){const c=cellOf('S'),g=new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(.03,.03,.006,28),M.aluDark,c.x,LID_TOP+.003,c.z));
  g.add(mesh(new THREE.CylinderGeometry(.022,.022,.06,28),M.motor,c.x,LID_TOP+.036,c.z));
  g.add(mesh(new THREE.CylinderGeometry(.016,.022,.01,28),M.black,c.x,LID_TOP+.071,c.z));
  g.add(cyl(V3(c.x,Y0+.04,c.z),V3(c.x,LID_TOP+.006,c.z),.0032,M.steel,10));
  impeller=new THREE.Group();impeller.position.set(c.x,Y0+.045,c.z);impeller.add(mesh(new THREE.CylinderGeometry(.008,.008,.014,14),M.steel));
  for(let i=0;i<3;i++){const p=new THREE.Group();p.rotation.y=i*2.094;const b=box(.032,.003,.014,M.steel,.02,0,0);b.rotation.x=.45;p.add(b);impeller.add(p);}g.add(impeller);
  reg('agitatore',g,{name:'Agitatore',cat:'Soluzione nutritiva',inside:true,view:[-.7,1.25],rmul:.8,rmin:.4,
    desc:'Un motorino sul coperchio fa girare una piccola elica nel serbatoio. Mescola di continuo, così i nutrienti restano uniformi e le sonde leggono il valore vero.'});})();
function probe(key,cell,capMat,isPH,meta){const c=cellOf(cell),g=new THREE.Group(),x=c.x,z=c.z;
  g.add(mesh(new THREE.CylinderGeometry(.028,.028,.006,26),M.foam,x,LID_TOP-.001,z));
  g.add(mesh(new THREE.CylinderGeometry(.011,.011,.07,20),capMat,x,LID_TOP+.035,z));g.add(mesh(new THREE.CylinderGeometry(.006,.006,.01,12),M.black,x,LID_TOP+.075,z));
  if(isPH){g.add(cyl(V3(x,Y0+.06,z),V3(x,LID_TOP,z),.006,M.glass,16));g.add(mesh(new THREE.SphereGeometry(.0068,16,10),M.glass,x,Y0+.058,z));}
  else{g.add(cyl(V3(x,Y0+.06,z),V3(x,LID_TOP,z),.0068,M.black,16));[Y0+.07,Y0+.085].forEach(y=>g.add(mesh(new THREE.CylinderGeometry(.0074,.0074,.005,16),M.steel,x,y,z)));}
  reg(key,g,meta);}
probe('s_ph','H',M.probeG,true,{name:'Sonda pH',cat:'Sensori',inside:true,view:[.9,1.25],rmin:.4,desc:'Elettrodo a bulbo di vetro che attraversa il coperchio e pesca nella soluzione. Per le fragole teniamo il pH intorno a 5,8–6,2.'});
probe('s_ec','E',M.black,false,{name:'Sonda di conducibilità',cat:'Sensori',inside:true,view:[.9,1.25],rmin:.4,desc:'Misura quanti sali sono sciolti nell’acqua, cioè quanto è concentrata la soluzione. Legge anche la temperatura del liquido.'});

/* ---------- LED lamp ---------- */
(function(){
  const g=new THREE.Group(),LX=.78,LZ=.46,nb=12;
  [-1,1].forEach(s=>{g.add(box(.024,.004,LZ+.04,M.alu,s*(LX/2+.012),LAMP_Y+.012,0));g.add(box(.004,.03,LZ+.04,M.alu,s*(LX/2+.024),LAMP_Y,0));});
  g.add(box(.2,.024,.05,M.aluDark,0,LAMP_Y+.026,-LZ/2+.02));
  const glowM=new THREE.MeshBasicMaterial({map:lineGlow,color:0xfff6e8,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
  for(let i=0;i<nb;i++){const z=-LZ/2+.02+i*(LZ-.04)/(nb-1);
    g.add(box(LX,.006,.016,M.alu,0,LAMP_Y+.006,z));
    const st=mesh(new THREE.PlaneGeometry(LX-.02,.008),M.ledOn,0,LAMP_Y+.0025,z);st.rotation.x=Math.PI/2;g.add(st);
    const gl=mesh(new THREE.PlaneGeometry(LX+.03,.05),glowM,0,LAMP_Y+.001,z);gl.rotation.x=Math.PI/2;g.add(gl);}
  // traversa con etichetta scritta a pennarello
  g.add(box(.3,.03,.006,M.alu,0,LAMP_Y+.02,LZ/2+.026));
  g.add(mesh(new THREE.PlaneGeometry(.26,.048),M.lampLabel,0,LAMP_Y+.02,LZ/2+.0295));
  const halo=mesh(new THREE.PlaneGeometry(1.4,1.0),new THREE.MeshBasicMaterial({map:glowTex,color:0xfff3e0,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}),0,LAMP_Y-.004,0);halo.rotation.x=Math.PI/2;g.add(halo);
  const link=new THREE.TorusGeometry(.006,.0014,6,12),pts=[];
  [[-LX/2-.012,-LZ/2+.01],[LX/2+.012,-LZ/2+.01],[-LX/2-.012,LZ/2-.01],[LX/2+.012,LZ/2-.01]].forEach(([x,z])=>{for(let y=LAMP_Y+.02;y<SH[2]-.01;y+=.0105)pts.push([x,y,z,pts.length%2]);});
  const inst=new THREE.InstancedMesh(link,M.steel,pts.length),d=new THREE.Object3D();
  pts.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.rotation.set(0,p[3]?Math.PI/2:0,0);d.updateMatrix();inst.setMatrixAt(i,d.matrix);});g.add(inst);
  reg('led',g,{name:'Lampada LED',cat:'Luce',view:[.5,1.9],rmul:1.1,cast:false,
    desc:'Dodici barre LED su due staffe in alluminio, appese con catenelle al ripiano superiore. Si abbassa o si alza seguendo la crescita della chioma.'});
})();

/* ---------- control box ---------- */
let actMat; const relayMats=[];
(function(){
  const g=new THREE.Group();g.position.set(RX+.13,.74,RZ+.005);
  const W=.2,H=.25,D=.1,t=.004;
  g.add(box(W,H,t,M.box,0,0,0));[-1,1].forEach(s=>{g.add(box(t,H,D,M.box,s*W/2,0,D/2));g.add(box(W,t,D,M.box,0,s*H/2,D/2));});
  [-.07,0,.07].forEach(y=>[-1,1].forEach(s=>{const k=mesh(new THREE.CylinderGeometry(.012,.012,.006,20),M.box,s*(W/2+.003),y,D/2);k.rotation.z=Math.PI/2;g.add(k);}));
  [-.06,0,.06].forEach(x=>[-1,1].forEach(s=>g.add(mesh(new THREE.CylinderGeometry(.012,.012,.006,20),M.box,x,s*(H/2+.003),D/2))));
  const hinge=new THREE.Group();hinge.position.set(-W/2,0,D);hinge.rotation.y=-1.9;hinge.add(box(W,H,t,M.boxLid,W/2,0,0));g.add(hinge);
  const Z=.008;g.add(box(W-.02,H-.02,.008,M.wood,0,0,Z));
  g.add(box(.13,.08,.008,M.bread,.01,-.06,Z+.008));
  [[-.055,.06,M.pcbP],[-.055,-.005,M.pcbR]].forEach(([x,y,m])=>{g.add(box(.032,.042,.0016,m,x,y,Z+.005));g.add(box(.012,.01,.006,M.chip,x,y-.004,Z+.008));const bnc=mesh(new THREE.CylinderGeometry(.005,.005,.012,12),M.steel,x,y+.026,Z+.009);g.add(bnc);});
  const pi=new THREE.Group();pi.position.set(.04,.06,Z+.006);g.add(pi);
  pi.add(box(.085,.056,.0016,M.pcbG,0,0,0));pi.add(box(.015,.015,.0014,M.steel,-.012,.003,.0015));pi.add(box(.051,.005,.0085,M.black,-.006,.0235,.005));
  const pins=new THREE.InstancedMesh(new THREE.BoxGeometry(.0007,.0007,.006),M.gold,40),dd=new THREE.Object3D();
  for(let i=0;i<40;i++){dd.position.set(-.0301+(i%20)*.00254,.0222+Math.floor(i/20)*.0026,.011);dd.updateMatrix();pins.setMatrixAt(i,dd.matrix);}pi.add(pins);
  pi.add(box(.021,.0135,.016,M.steel,.04,.019,.0088));pi.add(box(.021,.0135,.016,M.steel,.04,0,.0088));pi.add(box(.021,.016,.0135,M.steel,.04,-.019,.0076));
  pi.add(box(.0025,.0015,.001,new THREE.MeshBasicMaterial({color:0xff2a1a,toneMapped:false}),-.039,-.021,.0013));
  actMat=new THREE.MeshBasicMaterial({color:0x2aff5a,toneMapped:false});pi.add(box(.0025,.0015,.001,actMat,-.039,-.017,.0013));
  const rl=new THREE.Group();rl.position.set(.045,-.01,Z+.006);g.add(rl);rl.add(box(.07,.035,.0016,M.pcbB,0,0,0));
  for(let i=0;i<4;i++){rl.add(box(.014,.017,.014,cableMat(0x2a6fd8),-.025+i*.017,.003,.008));const lm=new THREE.MeshBasicMaterial({color:0x3a1512,toneMapped:false});relayMats.push(lm);rl.add(box(.003,.002,.0015,lm,-.025+i*.017,-.013,.0015));}
  const JC=[0xff3b30,0x1d1d1d,0xf2c230,0x2d8cff,0x2ecc71,0xff8c1a,0xb04adf,0xffffff];
  for(let i=0;i<9;i++){const a=V3(R(-.07,.07),R(-.02,.08),Z+.01),b=V3(R(-.04,.07),R(-.09,-.03),Z+.014),m=a.clone().add(b).multiplyScalar(.5);m.z+=R(.015,.035);m.x+=R(-.02,.02);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,m,b),20,.0011,5),cableMat(JC[i%JC.length])));}
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.06,H/2,D/2),V3(.06,H/2+.2,D/2-.01),V3(.03,SH[2]-.05-.74,-.02)]),30,.009,10),M.conduit));
  reg('quadro',g,{name:'Quadro con Raspberry Pi',cat:'Controllo',view:[.15,1.45],rmin:.35,rmul:1.3,
    desc:'Cassetta stagna con fondo in legno: Raspberry Pi, scheda relè, schede per le sonde di pH e conducibilità, breadboard e cavetti. Da qui partono i comandi per pompa, agitatore e luce, e arrivano i dati dei sensori.'});
})();

/* ---------- air sensors, fan, duct, cables ---------- */
(function(){
  const g=new THREE.Group(),x=.42,z=-.18,y=1.1;
  g.add(cable([V3(x,SH[2]-.005,z),V3(x+.004,y+.2,z),V3(x,y+.035,z)],0x151515,.0024));
  g.add(mesh(new THREE.CylinderGeometry(.009,.009,.05,20),M.steel,x,y+.01,z));g.add(mesh(new THREE.CylinderGeometry(.0092,.0092,.018,20),S({color:0xa7abad,metalness:.4,roughness:.8}),x,y-.024,z));
  reg('s_clima',g,{name:'Sonda temperatura e umidità',cat:'Sensori',view:[.3,1.5],rmin:.3,desc:'Una sonda in acciaio appesa tra la lampada e le foglie. Misura temperatura e umidità dell’aria dove crescono le piante.'});
  const a=new THREE.Group(),ax=-RX+.004,az=-RZ+.12,ay=1.05;
  a.add(box(.004,.09,.12,M.box,ax+.004,ay,az));a.add(box(.004,.04,.05,M.pcbG,ax+.008,ay+.012,az-.02));a.add(box(.012,.014,.014,M.gold,ax+.014,ay+.014,az-.02));
  const cell=mesh(new THREE.CylinderGeometry(.011,.011,.02,20),M.steel,ax+.016,ay-.02,az+.03);cell.rotation.z=Math.PI/2;a.add(cell);
  reg('s_aria',a,{name:'Sensori CO₂ e O₂',cat:'Sensori',view:[1.35,1.4],rmin:.3,desc:'Sul montante sinistro: un sensore a infrarossi per la CO₂ e una cella elettrochimica per l’ossigeno. Dicono quando serve ricambiare l’aria.'});


  // Quadro: centro (RX+.13,.74,RZ+.005). Passacavi: sopra y .868 (x .69/.75/.81), fianco sinistro x .647 (y .67/.74/.81), z .455
  const cg=new THREE.Group(),cols=[0x1b3f8a,0x2b5fc0,0x151515,0x333333,0x2d8c4e,0xc8342c,0xe8c43a,0x6b4a2a],CT=V3(.78,1.405,.385);
  // fascio sotto il ripiano superiore che entra nella guaina corrugata del quadro
  for(let i=0;i<10;i++){const dz=R(-.012,.012),dy=R(-.012,0);cg.add(cable([V3(-RX+.04,1.432+dy,.372+dz),V3(-.2,1.428+dy,.372+dz),V3(.4,1.43+dy,.372+dz),V3(.7,1.43+dy,.375+dz*.6),V3(.77,1.418,.382),CT],cols[i%cols.length],.0021));}
  // lampada: dal fascio al driver
  cg.add(cable([V3(.4,1.428,.37),V3(.25,1.43,.1),V3(.05,1.42,-.15),V3(0,1.345,-.21),V3(0,1.337,-.21)],0x111111,.0035));
  // sonda T/UR e sensori CO2/O2 verso il fascio
  cg.add(cable([V3(.42,1.44,-.18),V3(.42,1.435,.2),V3(.42,1.432,.37)],0x151515,.0022));
  cg.add(cable([V3(-RX+.012,1.08,-RZ+.12),V3(-RX+.01,1.25,-RZ+.08),V3(-RX+.012,1.42,-RZ+.06),V3(-RX+.04,1.432,0),V3(-RX+.04,1.432,.37)],0x2b5fc0,.0022));
  // sonde pH ed EC -> passacavo superiore sinistro
  [[-.06,0x2d8a55],[.06,0x151515]].forEach(([z,c])=>cg.add(cable([V3(.3,LID_TOP+.08,z),V3(.3,LID_TOP+.115,z),V3(.42,LID_TOP+.12,z*.5+.1),V3(.5,1.0,.43),V3(.66,.93,.46),V3(.69,.875,.455),V3(.69,.866,.455)],c,.0026)));
  // agitatore -> fianco sinistro, passacavo alto
  cg.add(cable([V3(-.3,LID_TOP+.076,-.18),V3(-.3,LID_TOP+.1,-.2),V3(-.25,LID_TOP+.012,-.245),V3(.2,LID_TOP+.006,-.25),V3(.37,LID_TOP+.004,-.245),V3(.43,LID_TOP-.01,-.22),V3(.52,.87,.1),V3(.5,.84,.43),V3(.63,.815,.46),V3(.651,.81,.455)],0x333333,.0028));
  // pompa: passa tra bordo del serbatoio e flangia del coperchio e scende nella soluzione
  cg.add(cable([V3(.651,.67,.455),V3(.62,.68,.45),V3(.55,.7,.43),V3(.5,YF+.006,.3),V3(.47,YF-.003,.24),V3(.42,.69,.16),V3(.37,.62,.06),V3(PX1,Y0+.082,.02),V3(PX1,Y0+.072,.02)],0x1b1b1b,.003));

  reg('cavi',cg,{name:'Cablaggi',cat:'Controllo',view:[.9,1.3],rmul:.9,desc:'Ogni cavo arriva al quadro da un passacavo: il fascio dei sensori d’aria e della lampada scende nella guaina corrugata, le sonde entrano dall’alto, pompa e agitatore dal fianco. Il cavo della pompa passa tra serbatoio e coperchio.'});
})();

/* ---------- lights ---------- */
scene.add(new THREE.HemisphereLight(0xe8eef1,0x9aa3a6,.12));
const area=new THREE.RectAreaLight(0xf6f9ff,3.2,.78,.46);area.position.set(0,LAMP_Y-.005,0);area.lookAt(0,0,0);scene.add(area);
const spot=new THREE.SpotLight(0xf6f8ff,.9,3.2,1.2,.85,1.15);spot.position.set(0,LAMP_Y-.01,0);spot.target.position.set(0,.5,0);
spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.camera.near=.05;spot.shadow.camera.far=3.2;spot.shadow.bias=-.0003;spot.shadow.radius=3;scene.add(spot);scene.add(spot.target);
// rimbalzi della luce sulle pareti in mylar
[[-.78,1.05,-.45,.28],[.8,1.05,-.45,.28],[0,1.0,.62,.15]].forEach(([x,y,z,i])=>{const l=new THREE.PointLight(0xeaf1f4,i,2.4,2);l.position.set(x,y,z);scene.add(l);});
const fill=new THREE.DirectionalLight(0xf2f4f5,.22);fill.position.set(2,2.5,3);scene.add(fill);
const inner=new THREE.PointLight(0xd5ecff,0,1.2,1.6);inner.position.set(.05,.8,.1);scene.add(inner);
/* ---------- mist ---------- */
const MAXP=2600,pPos=new Float32Array(MAXP*3),pCol=new Float32Array(MAXP*3),pVel=new Float32Array(MAXP*3),pAge=new Float32Array(MAXP).fill(9),pLife=new Float32Array(MAXP).fill(1);let pNext=0;
const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));pGeo.setAttribute('color',new THREE.BufferAttribute(pCol,3));
const mist=new THREE.Points(pGeo,new THREE.PointsMaterial({size:.014,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,clippingPlanes:[clipPlane]}));mist.frustumCulled=false;scene.add(mist);
const tv=V3(0,0,0);
function emit(n){const i=pNext;pNext=(pNext+1)%MAXP;tv.set(R(-1,1),R(-1,1),R(-1,1)).multiplyScalar(.45).addScaledVector(n.d,R(.8,1.4));pPos[i*3]=n.p.x;pPos[i*3+1]=n.p.y;pPos[i*3+2]=n.p.z;pVel[i*3]=tv.x;pVel[i*3+1]=tv.y;pVel[i*3+2]=tv.z;pAge[i]=0;pLife[i]=R(.7,1.3);}
let emitAcc=0;
function updateMist(dt,on){if(on){emitAcc+=dt*80;const k=Math.floor(emitAcc);emitAcc-=k;for(let j=0;j<k;j++)nozzles.forEach(emit);}
  const drag=Math.exp(-2.4*dt);
  for(let i=0;i<MAXP;i++){if(pAge[i]>=pLife[i]){pCol[i*3]=pCol[i*3+1]=pCol[i*3+2]=0;continue;}pAge[i]+=dt;const o=i*3;
    pVel[o]*=drag;pVel[o+1]=pVel[o+1]*drag-.2*dt;pVel[o+2]*=drag;pPos[o]+=pVel[o]*dt;pPos[o+1]+=pVel[o+1]*dt;pPos[o+2]+=pVel[o+2]*dt;
    if(pPos[o+1]>YT-.01){pPos[o+1]=YT-.01;pVel[o+1]*=-.2;}if(pPos[o+1]<WY)pAge[i]=9;
    const up=pPos[o+1]>YF,hx=up?.375:.415,hz=up?.245:.29;if(Math.abs(pPos[o])>hx){pPos[o]=Math.sign(pPos[o])*hx;pVel[o]*=-.3;}if(Math.abs(pPos[o+2])>hz){pPos[o+2]=Math.sign(pPos[o+2])*hz;pVel[o+2]*=-.3;}
    const a=Math.sin(Math.PI*Math.min(1,pAge[i]/pLife[i]))*.5;pCol[o]=.66*a;pCol[o+1]=.78*a;pCol[o+2]=.86*a;}
  pGeo.attributes.position.needsUpdate=true;pGeo.attributes.color.needsUpdate=true;}

/* ---------- camera ---------- */
const cur={target:V3(0,.9,0),r:4.0,theta:1.0,phi:1.1}, goal={target:V3(.02,.94,0),r:2.95,theta:.55,phi:1.2};
function applyCam(){const sp=Math.sin(cur.phi);camera.position.set(cur.target.x+cur.r*sp*Math.sin(cur.theta),cur.target.y+cur.r*Math.cos(cur.phi),cur.target.z+cur.r*sp*Math.cos(cur.theta));camera.lookAt(cur.target);}
const nearAngle=(a,ref)=>{while(a-ref>Math.PI)a-=Math.PI*2;while(a-ref<-Math.PI)a+=Math.PI*2;return a;};
let autoRotate=!reduceMotion;
const ptrs=new Map();let lastPinch=0,lastMid=null;
function pan(dx,dy){camera.updateMatrix();const rt=V3(0,0,0).setFromMatrixColumn(camera.matrix,0),up=V3(0,0,0).setFromMatrixColumn(camera.matrix,1),k=goal.r*.0013;goal.target.addScaledVector(rt,-dx*k).addScaledVector(up,dy*k);}
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button,s:e.shiftKey});autoRotate=false;
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];lastPinch=Math.hypot(a.x-b.x,a.y-b.y);lastMid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};}});
canvas.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(ptrs.size===1){if(p.b===2||p.s||e.shiftKey)pan(dx,dy);else{goal.theta-=dx*.006;goal.phi=clamp(goal.phi-dy*.006,.1,2.9);}}
  else if(ptrs.size===2){const [a,b]=[...ptrs.values()],dist=Math.hypot(a.x-b.x,a.y-b.y),mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};if(lastPinch)goal.r=clamp(goal.r*lastPinch/dist,.08,5);if(lastMid)pan(mid.x-lastMid.x,mid.y-lastMid.y);lastPinch=dist;lastMid=mid;}});
const upH=e=>{ptrs.delete(e.pointerId);lastPinch=0;lastMid=null;};
canvas.addEventListener('pointerup',upH);canvas.addEventListener('pointercancel',upH);
canvas.addEventListener('wheel',e=>{e.preventDefault();autoRotate=false;goal.r=clamp(goal.r*Math.exp(e.deltaY*.0012),.08,5);},{passive:false});
canvas.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- views ---------- */
let mode='esterno';
const PRESET={esterno:[V3(.02,.94,0),2.95,.55,1.2,100],sezione:[V3(0,.78,0),1.2,.08,1.33,0],dentro:[V3(-.06,.74,-.08),.44,.35,1.45,.03]};
function setMode(m,moveCam=true){mode=m;const p=PRESET[m];clipPlane.constant=p[4];inner.intensity=m==='esterno'?0:(m==='dentro'?.5:.55);
  root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===m)));
  /* su un telefono in verticale la macro si allarga un po', o le etichette restano fuori quadro */
  if(moveCam){goal.target.copy(p[0]);goal.r=p[1]*(m==='dentro'&&camera.aspect<1?1.8:1);goal.theta=nearAngle(p[2],cur.theta);goal.phi=p[3];}}
root.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{autoRotate=false;select(null);setMode(b.dataset.mode);}));

/* ---------- labels ---------- */
/* Una pillola per componente, ancorata nel modello. Da fuori solo le parti
   esterne, in sezione tutte, in macro solo quelle dentro. Il clic porta la
   camera sul componente. */
const ANCH={scaffale:V3(-RX,1.2,RZ),serbatoio:V3(-.38,.6,.34),coperchio:V3(-.36,LID_TOP+.01,.24),soluzione:V3(.1,WY+.01,.22),radici:V3(-.12,.8,.06),tubi:V3(-.25,PY+.02,PZ),ugelli:V3(.18,PY+.04,-PZ),pompa:V3(PX1,Y0+.09,0),
  piante:V3(-.05,1.1,0),vasi:V3(.3,LID_TOP+.02,.18),led:V3(0,LAMP_Y+.04,.25),quadro:V3(RX+.13,.88,RZ+.06),s_clima:V3(.42,1.07,-.18),s_aria:V3(-RX,1.12,-RZ+.12),cavi:V3(RX-.02,1.3,RZ),
  s_ph:V3(cellOf('H').x,LID_TOP+.14,cellOf('H').z),s_ec:V3(cellOf('E').x,LID_TOP+.07,cellOf('E').z)};
function focusOn(key){const c=COMP[key],b=new THREE.Box3().setFromObject(c.obj),ctr=b.getCenter(V3(0,0,0)),sz=b.getSize(V3(0,0,0));
  goal.target.copy(ctr);goal.r=clamp(sz.length()*(c.rmul||1.3),c.rmin||.15,2.6);if(c.view){goal.theta=nearAngle(c.view[0],cur.theta);goal.phi=c.view[1];}}
const tagBox=$('#m3d-labels');
const tags=Object.keys(COMP).map(k=>{const c=COMP[k];let a=ANCH[k];if(!a){const b=new THREE.Box3().setFromObject(c.obj);a=b.getCenter(V3(0,0,0));a.y=b.max.y+.012;}
  const el=document.createElement('button');el.type='button';el.className='tag'+(c.inside?' in':'');el.textContent=(labels&&labels[k])||k;el.hidden=true;
  el.addEventListener('click',()=>select(k));tagBox.appendChild(el);return {key:k,a,el,inside:!!c.inside};});
function select(key){tags.forEach(t=>t.el.classList.toggle('sel',t.key===key));if(!key)return;
  autoRotate=false;if(COMP[key].inside&&mode==='esterno')setMode('sezione',false);focusOn(key);}
const pv=V3(0,0,0);
function updateTags(w,h){const shown=[];
  tags.forEach(t=>{let vis=mode==='esterno'?!t.inside:(mode==='dentro'?t.inside:true);
    const dist=camera.position.distanceTo(t.a),op=clamp((4.2-dist)/.6,0,1);if(op<=.1)vis=false;
    if(vis){pv.copy(t.a).project(camera);if(pv.z>1||pv.z<-1||Math.abs(pv.x)>1.02||Math.abs(pv.y)>1.02)vis=false;}
    t.el.hidden=!vis;if(!vis)return;
    if(!t.w){t.w=t.el.offsetWidth;t.h=t.el.offsetHeight;}
    t.el.style.opacity=op.toFixed(2);shown.push({t,x:(pv.x*.5+.5)*w,y:(-pv.y*.5+.5)*h});});
  // due etichette non si coprono mai: dall'alto in basso, quella sotto scende quanto serve
  shown.sort((a,b)=>a.y-b.y);const GAP=4,placed=[];
  shown.forEach(s=>{const hw=s.t.w/2+GAP/2;let top=s.y-1.2*s.t.h,moved=true;
    while(moved){moved=false;for(const p of placed){if(Math.abs(s.x-p.x)<hw+p.hw&&top<p.top+p.h+GAP&&top+s.t.h+GAP>p.top){top=p.top+p.h+GAP;moved=true;}}}
    placed.push({x:s.x,hw,top,h:s.t.h});
    s.t.el.style.transform=`translate(${s.x.toFixed(1)}px,${top.toFixed(1)}px) translate(-50%,0)`;});}

/* ---------- resize + loop ---------- */
let W=1,H=1,dirty=2;
function resize(){const r=stage.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);renderer.setSize(W,H,false);dirty=2;camera.aspect=W/H;camera.fov=W<560?50:38;camera.updateProjectionMatrix();}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
const perf={n:0,sum:0,lvl:0,f:0};
let last=performance.now(),time=0,cycleT=0,blink=0,sensT=0;const ON=5,OFF=10;
let alive=true,visible=true,raf=0;
const io=new IntersectionObserver(([e])=>{const was=visible;visible=e.isIntersecting;if(visible&&!was&&alive){last=performance.now();dirty=2;raf=requestAnimationFrame(frame);}});io.observe(stage);
function frame(now){if(!alive||!visible)return;const dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;
  cycleT=(cycleT+dt)%(ON+OFF);const mistOn=cycleT<ON;mist.visible=mode!=='esterno';updateMist(dt,mistOn&&mist.visible);
  impeller.rotation.y+=dt*18;
  waterN.offset.set(time*.012,time*.007);
  relayMats[0].color.setHex(mistOn?0xff2a1a:0x3a1512);relayMats[1].color.setHex(0xff2a1a);relayMats[2].color.setHex(0xff2a1a);
  sensT+=dt;if(sensT>1){sensT=0;blink=.1;}blink-=dt;actMat.color.setHex(blink>0?0x2aff5a:0x0b3314);
  if(autoRotate)goal.theta+=dt*.1;
  const k=1-Math.exp(-dt*(reduceMotion?30:6)),gap=Math.abs(goal.r-cur.r)+Math.abs(goal.theta-cur.theta)+Math.abs(goal.phi-cur.phi)+cur.target.distanceTo(goal.target);
  cur.target.lerp(goal.target,k);cur.r+=(goal.r-cur.r)*k;cur.theta+=(goal.theta-cur.theta)*k;cur.phi+=(goal.phi-cur.phi)*k;applyCam();
  // da fuori, a camera ferma, la scena non cambia: niente ridisegno finché non ci si muove
  const still=mode==='esterno'&&!autoRotate&&gap<1e-4&&ptrs.size===0;
  if(!still||dirty>0){renderer.render(scene,camera);updateTags(W,H);if(dirty>0)dirty--;}
  // qualità adattiva: se il dispositivo fatica, abbassa la risoluzione
  if(!still){if(++perf.f>45){perf.n++;perf.sum+=dt;}if(perf.n===90){const avg=perf.sum/90;perf.n=0;perf.sum=0;
    if(avg>.034&&perf.lvl<2){perf.lvl++;PR_MAX=Math.max(1,PR_MAX*.75);renderer.setPixelRatio(PR_MAX);resize();}}}
  raf=requestAnimationFrame(frame);}
// il primo fotogramma è pronto: chi ha montato il motore toglie il caricamento
raf=requestAnimationFrame(t=>{last=t;frame(t);if(onReady)onReady();});

return ()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();
  scene.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{for(const k in x){const v=x[k];if(v&&v.isTexture)v.dispose();}x.dispose();});});
  if(scene.environment)scene.environment.dispose();
  renderer.dispose();tagBox.textContent='';};
}
