import * as THREE from './assets/three.module.min.js';
import {GLTFLoader} from './assets/GLTFLoader.js';
const host=document.getElementById('world3d'),fallback=document.getElementById('villageFallback'),root=document.getElementById('experience');
const fallbackVideo=document.getElementById('rotationFallback');
function enableFallback(){window.villageStatus='fallback';fallback.hidden=true;fallbackVideo.hidden=false;function sync(){const s=root.dataset.state;if(['opening','emerging','globe','finale'].includes(s))fallbackVideo.play().catch(()=>{fallback.hidden=false;fallbackVideo.hidden=true});else fallbackVideo.pause()}new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-state']});window.resetVillage=()=>{fallbackVideo.currentTime=0};sync()}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.background=null;const camera=new THREE.OrthographicCamera(-2.35,2.35,2.35,-2.35,.1,30);camera.position.set(0,3.77,7.7);camera.lookAt(0,1.44,0);
 const rig=new THREE.Group();scene.add(rig);
 const ambient=new THREE.HemisphereLight(0xb9d8ff,0x533015,1.28);scene.add(ambient);
 const key=new THREE.DirectionalLight(0xffd4a1,3.0);key.position.set(-3,5,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-3.2;key.shadow.camera.right=3.2;key.shadow.camera.top=3.2;key.shadow.camera.bottom=-3.2;key.shadow.camera.near=.1;key.shadow.camera.far=14;key.shadow.bias=-.0003;key.shadow.normalBias=.025;scene.add(key);
 const rim=new THREE.DirectionalLight(0x8caaff,1.5);rim.position.set(3,4,-4);scene.add(rim);
 const fill=new THREE.DirectionalLight(0xff9952,1.0);fill.position.set(2,2,3);scene.add(fill);
 // The window light is parented to the model and turns with the village, not with the outer glass.
 for(const p of [[.34,.75,.9],[-.63,1.1,.4],[.36,.57,1.65]]){const l=new THREE.PointLight(0xffad45,4.0,1.9,2);l.position.set(...p);rig.add(l)}
 let loaded=false,last=performance.now();
 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);const aspect=w/h;camera.left=-2.35*aspect;camera.right=2.35*aspect;camera.top=2.35;camera.bottom=-2.35;camera.updateProjectionMatrix()};
 new ResizeObserver(resize).observe(host);resize();
 new GLTFLoader().load('./assets/village.glb',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.side=THREE.DoubleSide;if(o.material.emissiveIntensity>1)o.material.emissiveIntensity*=1.3}}});rig.add(g.scene);loaded=true;fallback.hidden=true;window.villageStatus='ready'},undefined,err=>{console.error('Village load failed',err);enableFallback();renderer.domElement.hidden=true});
 window.resetVillage=()=>{rig.rotation.y=0};
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.domElement.hidden=true;enableFallback()});
 function draw(now){const dt=Math.min(.075,Math.max(0,(now-last)/1000));last=now;const s=root.dataset.state;if(loaded&&['opening','emerging','globe','finale','done'].includes(s)){if(!reduced&&s!=='done')rig.rotation.y-=dt*(2*Math.PI/15);renderer.render(scene,camera)}requestAnimationFrame(draw)}requestAnimationFrame(draw);
}catch(err){console.warn('WebGL unavailable; using render preview',err);enableFallback()}
