import{de as w,d as v,df as P,S as f,b as x,U as S,Y as T,cS as D,an as y,L as C,c0 as g,K as M,dg as b,D as z}from"./three.module-BZlve3qt.js";const Y=`
varying vec2 vUv;
#define PI 3.14159265359

uniform float uScrollSpeed;

void main() {
  vec3 worldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
  vec3 newPosition = position;
  newPosition.z = sin(uv.x * PI) * 0.2;

  vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  viewPosition.x += pow(worldPosition.y, 2.0) * 0.1;
  viewPosition.x += sin(uv.y * PI) * uScrollSpeed * 2.0;

  gl_Position = projectionMatrix * viewPosition;
  vUv = uv;
}
`,R=`
uniform sampler2D uTexture;
uniform float uColorStrength;
uniform float uZoom;
uniform vec2 uPlaneSizes;
uniform vec2 uImageSizes;
uniform float uRevealProgress;

varying vec2 vUv;

float roundedRectSDF(vec2 uv, vec2 size, float radius) {
  vec2 d = abs(uv - 0.5) - size * 0.5 + radius;
  return length(max(d, 0.0)) - radius;
}

void main() {
  vec2 ratio = vec2(
    min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
    min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
  );

  vec2 uv = vec2(
    vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
    vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
  );

  vec2 zoomedUv = (uv - 0.5) / uZoom + 0.5;

  vec4 color;
  if (gl_FrontFacing) {
    color = texture2D(uTexture, zoomedUv);
    color = mix(color, vec4(0.0, 0.0, 0.0, 1.0), uColorStrength);
  } else {
    float offset = 40.0 / 1024.0;
    vec4 c = vec4(0.0);
    c += texture2D(uTexture, uv + vec2(-offset, -offset)) * 1.0;
    c += texture2D(uTexture, uv + vec2( 0.0,    -offset)) * 2.0;
    c += texture2D(uTexture, uv + vec2( offset, -offset)) * 1.0;
    c += texture2D(uTexture, uv + vec2(-offset,  0.0))   * 2.0;
    c += texture2D(uTexture, uv)                         * 4.0;
    c += texture2D(uTexture, uv + vec2( offset,  0.0))   * 2.0;
    c += texture2D(uTexture, uv + vec2(-offset,  offset)) * 1.0;
    c += texture2D(uTexture, uv + vec2( 0.0,     offset)) * 2.0;
    c += texture2D(uTexture, uv + vec2( offset,  offset)) * 1.0;
    c /= 16.0;
    color = c;
  }

  float reveal = clamp(uRevealProgress, 0.0, 1.0);
  vec2 revealSize = vec2(reveal);
  float baseRadius = 0.05;
  float radius = baseRadius * reveal;

  float sdf = roundedRectSDF(vUv, revealSize, radius);
  float edge = 0.002;
  float alpha = 1.0 - smoothstep(0.0, edge, sdf);
  alpha *= smoothstep(0.1, 1.0, uRevealProgress);

  // Subtle smoked-glass hairline rim so obsidian optical sculptures pop crisply in 3D space
  float rim = smoothstep(-0.007, -0.001, sdf) * (1.0 - smoothstep(-0.001, 0.002, sdf));
  vec3 rimColor = mix(vec3(0.48, 0.62, 0.68), vec3(0.13, 1.0, 0.75), uColorStrength);
  vec3 finalRgb = color.rgb + rimColor * rim * (gl_FrontFacing ? 0.28 : 0.12);

  gl_FragColor = vec4(finalRgb, alpha);
}
`;function d(l,e,t){return l+(e-l)*t}class k extends M{project;index;totalCount;centerIndex;isHovered=!1;hoverProgress=0;hoverTarget=0;isHidden=!0;hiddenProgress=1;hiddenTarget=1;baseScaleX=1.7;baseScaleY=1;verticalGap=.5;angleGap=.85;baseRadius=2;constructor(e,t,i,a,s){const r=s.image?.width||1600,n=s.image?.height||900,o=new b({uniforms:{uTexture:{value:s},uColorStrength:{value:0},uZoom:{value:1},uPlaneSizes:{value:new v(1.7,1)},uImageSizes:{value:new v(r,n)},uRevealProgress:{value:0},uScrollSpeed:{value:0}},vertexShader:Y,fragmentShader:R,transparent:!0,side:z});super(a,o),this.project=e,this.index=t,this.totalCount=i,this.centerIndex=Math.floor(i/2),this.scale.set(this.baseScaleX,this.baseScaleY,1)}updateTextureSize(e,t){this.material.uniforms.uImageSizes.value.set(e,t)}reveal(){this.isHidden=!1,this.hiddenTarget=0}hide(){this.isHidden=!0,this.hiddenTarget=1}setHovered(e){this.isHovered=e,this.hoverTarget=e?1:0}updateCard(e,t,i){const a=this.isHidden?1.5:-1.5,s=this.isHovered?.09:.07,r=1-Math.pow(1-s,e*.2);this.hoverProgress=d(this.hoverProgress,this.hoverTarget,r);const n=1-Math.pow(1-.05,e*.15);this.hiddenProgress=d(this.hiddenProgress,this.hiddenTarget,n);let o=this.index-t;o=(o%this.totalCount+this.totalCount)%this.totalCount;const h=o-this.centerIndex,p=h*this.verticalGap-.8-this.hiddenProgress*a,m=this.baseRadius*(1-this.hiddenProgress*.5),u=h*this.angleGap;this.position.set(Math.cos(u)*m,p,Math.sin(u)*m),this.rotation.y=-u+Math.PI/2;const c=this.material.uniforms;c.uColorStrength.value=.55*this.hoverProgress,c.uZoom.value=1+.05*this.hoverProgress,c.uRevealProgress.value=(1-this.hoverProgress*.05)*(1-this.hiddenProgress),c.uScrollSpeed.value=i}}class H{canvas;renderer;scene;camera;raycaster=new w;cards=[];sharedGeometry;textures=[];callbacks;rafId=null;lastTime=performance.now();isPaused=!0;wantsRunning=!1;hidePauseTimer=null;isInteractive=!0;isMenuBlocked=!1;pointerDirty=!1;lastHoverCheckAt=0;get paused(){return this.isPaused}scrollOffset=0;wheelDeltaY=0;targetWheelDeltaY=0;wheelDirection=1;minWheelSpeed=.002;easing=.1;normalizedMouse=new v(-10,-10);hoveredCard=null;isTouchDevice;touchStartX=0;touchStartY=0;lastTouchY=0;isDragging=!1;pointerDownPos={x:0,y:0};constructor(e,t,i){this.canvas=e,this.callbacks=i,this.isTouchDevice="ontouchstart"in window||navigator.maxTouchPoints>0,this.renderer=new P({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=f;const a=this.isTouchDevice?1.5:1.75;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,a)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.scene=new x,this.camera=new S(window.innerWidth<900?45:35,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,0,8),this.sharedGeometry=new T(1,1,8,8),this.buildCards(t),this.bindEvents()}buildCards(e){const t=new D,i=new Map;for(const s of e){const r=t.load(s.thumbnail,n=>{const o=n.image;o?.width&&o?.height&&this.cards.forEach(h=>{h.project.slug===s.slug&&h.updateTextureSize(o.width,o.height)})});r.colorSpace=f,r.generateMipmaps=!0,r.minFilter=y,r.magFilter=C,r.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),i.set(s.slug,r),this.textures.push(r)}const a=[...e,...e];a.forEach((s,r)=>{const n=i.get(s.slug),o=new k(s,r,a.length,this.sharedGeometry,n);this.scene.add(o),this.cards.push(o)})}bindEvents(){window.addEventListener("resize",this.onResize),document.addEventListener("visibilitychange",this.onVisibilityChange),this.canvas.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("mousemove",this.onMouseMove,{passive:!0}),this.canvas.addEventListener("pointerdown",this.onPointerDown),this.canvas.addEventListener("click",this.onClick),this.canvas.addEventListener("touchstart",this.onTouchStart,{passive:!0}),this.canvas.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.canvas.addEventListener("touchend",this.onTouchEnd)}onVisibilityChange=()=>{document.hidden?this.stopLoop():this.wantsRunning&&this.startLoop()};onResize=()=>{const e=window.innerWidth,t=window.innerHeight;if(!e||!t)return;const i=this.isTouchDevice?1.5:1.75;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,i)),this.camera.aspect=e/t,this.camera.fov=e<900?45:35,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};onWheel=e=>{this.isPaused||!this.isInteractive||this.isMenuBlocked||(this.pointerDirty=!0,this.targetWheelDeltaY+=e.deltaY*15e-5,this.targetWheelDeltaY=g.clamp(this.targetWheelDeltaY,-2,2),e.deltaY!==0&&(this.wheelDirection=e.deltaY>0?1:-1))};onMouseMove=e=>{this.normalizedMouse.x=e.clientX/window.innerWidth*2-1,this.normalizedMouse.y=-(e.clientY/window.innerHeight)*2+1,this.pointerDirty=!0};onPointerDown=e=>{this.pointerDownPos={x:e.clientX,y:e.clientY}};onClick=e=>{if(this.isPaused||!this.isInteractive||this.isMenuBlocked||Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>10)return;this.normalizedMouse.x=e.clientX/window.innerWidth*2-1,this.normalizedMouse.y=-(e.clientY/window.innerHeight)*2+1;const i=this.pickFrontCard();i&&i.hiddenProgress<.05&&(this.canvas.style.cursor="default",this.callbacks.onSelect(i.project))};onTouchStart=e=>{if(this.isPaused||!this.isInteractive||this.isMenuBlocked)return;const t=e.touches[0];t&&(this.touchStartX=t.clientX,this.touchStartY=t.clientY,this.lastTouchY=t.clientY,this.isDragging=!1)};onTouchMove=e=>{if(this.isPaused||!this.isInteractive||this.isMenuBlocked)return;const t=e.touches[0];if(!t)return;const i=this.lastTouchY-t.clientY;(Math.abs(t.clientY-this.touchStartY)>8||Math.abs(t.clientX-this.touchStartX)>8)&&(this.isDragging=!0),this.isDragging&&(e.preventDefault(),this.targetWheelDeltaY+=i*.0022,this.targetWheelDeltaY=g.clamp(this.targetWheelDeltaY,-2,2),i!==0&&(this.wheelDirection=i>0?1:-1)),this.lastTouchY=t.clientY};onTouchEnd=e=>{if(this.isPaused||!this.isInteractive||this.isMenuBlocked||this.isDragging)return;const t=e.changedTouches[0];if(!t)return;this.normalizedMouse.x=t.clientX/window.innerWidth*2-1,this.normalizedMouse.y=-(t.clientY/window.innerHeight)*2+1;const i=this.pickFrontCard();i&&i.hiddenProgress<.05&&this.callbacks.onSelect(i.project)};pickFrontCard(){this.raycaster.setFromCamera(this.normalizedMouse,this.camera);const e=this.raycaster.intersectObjects(this.cards,!1);if(!e.length)return null;const t=e[0],i=t.object;return t.face&&t.face.normal.clone().transformDirection(i.matrixWorld).dot(this.raycaster.ray.direction)<0?i:null}checkHover(){if(this.isTouchDevice||this.isMenuBlocked||!this.isInteractive){this.hoveredCard&&(this.hoveredCard.setHovered(!1),this.hoveredCard=null,this.canvas.style.cursor="default",this.callbacks.onHover(null));return}const e=this.pickFrontCard();e&&e.hiddenProgress<.05?this.hoveredCard!==e&&(this.hoveredCard?.setHovered(!1),this.hoveredCard=e,e.setHovered(!0),this.canvas.style.cursor="pointer",this.callbacks.onHover(e.project)):this.hoveredCard&&(this.hoveredCard.setHovered(!1),this.hoveredCard=null,this.canvas.style.cursor="default",this.callbacks.onHover(null))}setMenuBlocked(e){this.isMenuBlocked=e,e&&this.hoveredCard&&(this.hoveredCard.setHovered(!1),this.hoveredCard=null,this.callbacks.onHover(null))}setInteractive(e){this.isInteractive=e,!e&&this.hoveredCard&&(this.hoveredCard.setHovered(!1),this.hoveredCard=null,this.canvas.style.cursor="default",this.callbacks.onHover(null))}revealCards(){this.hidePauseTimer!==null&&(window.clearTimeout(this.hidePauseTimer),this.hidePauseTimer=null),this.wantsRunning=!0,this.resume(),this.isInteractive=!0,this.cards.forEach((e,t)=>{setTimeout(()=>e.reveal(),t%4*50)})}hideCards(){this.wantsRunning=!1,this.isInteractive=!1,this.cards.forEach((e,t)=>{setTimeout(()=>e.hide(),t%4*30)}),this.hidePauseTimer!==null&&window.clearTimeout(this.hidePauseTimer),this.hidePauseTimer=window.setTimeout(()=>{this.hidePauseTimer=null,this.wantsRunning||this.pause()},450)}startLoop(){!this.isPaused||document.hidden||(this.isPaused=!1,this.lastTime=performance.now(),this.onResize(),this.tick())}stopLoop(){this.isPaused=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}resume(){this.hidePauseTimer!==null&&(window.clearTimeout(this.hidePauseTimer),this.hidePauseTimer=null),this.wantsRunning=!0,this.startLoop()}pause(){this.wantsRunning=!1,this.stopLoop()}tick=()=>{if(this.isPaused)return;this.rafId=requestAnimationFrame(this.tick);const e=performance.now(),t=Math.min(50,e-this.lastTime);this.lastTime=e;const i=this.minWheelSpeed*this.wheelDirection;this.targetWheelDeltaY=d(this.targetWheelDeltaY,i,.08),this.wheelDeltaY=d(this.wheelDeltaY,this.targetWheelDeltaY,this.easing),this.scrollOffset+=this.wheelDeltaY*(t/16.67);const a=Math.abs(this.wheelDeltaY)>this.minWheelSpeed*2.5;(this.pointerDirty||a)&&e-this.lastHoverCheckAt>=32&&(this.pointerDirty=!1,this.lastHoverCheckAt=e,this.checkHover());for(const s of this.cards)s.updateCard(t,this.scrollOffset,this.wheelDeltaY);this.renderer.render(this.scene,this.camera)};destroy(){this.hidePauseTimer!==null&&(window.clearTimeout(this.hidePauseTimer),this.hidePauseTimer=null),this.pause(),window.removeEventListener("resize",this.onResize),document.removeEventListener("visibilitychange",this.onVisibilityChange),this.canvas.removeEventListener("wheel",this.onWheel),window.removeEventListener("mousemove",this.onMouseMove),this.canvas.removeEventListener("pointerdown",this.onPointerDown),this.canvas.removeEventListener("click",this.onClick),this.canvas.removeEventListener("touchstart",this.onTouchStart),this.canvas.removeEventListener("touchmove",this.onTouchMove),this.canvas.removeEventListener("touchend",this.onTouchEnd),this.cards.forEach(e=>{e.material.dispose(),this.scene.remove(e)}),this.textures.forEach(e=>e.dispose()),this.sharedGeometry.dispose(),this.renderer.dispose()}}export{H as SpiralGallery};
