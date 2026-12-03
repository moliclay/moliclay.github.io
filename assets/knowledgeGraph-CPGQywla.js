import{e as h,P as c,K as S,a as u,h as k,p as d,g as L,b as w,c as E}from"./portfolioApp-B0ycYml2.js";import"./index-Bx33F5H4.js";import"./ui-vendor-CiWM6K_3.js";import"./katex-vendor-BfG5m8Dv.js";import"./markdown-vendor-C2r7ciNc.js";const j={"looped-transformer":{x:245,y:150},"sparse-moe":{x:145,y:310},"ssm-hybrid":{x:355,y:300},"native-sparse-attention":{x:255,y:455},"test-time-scaling":{x:645,y:120},"rlvr-posttraining":{x:895,y:140},"speculative-mtp":{x:650,y:285},"diffusion-llms":{x:965,y:305},"test-time-training":{x:545,y:485},"agentic-memory":{x:830,y:495},"mechanistic-interp":{x:470,y:175},"world-models":{x:1085,y:485}},C=[{domain:"architecture",label:"底层架构集群",en:"CORE ARCHITECTURE",x:42,y:66,w:392,h:468,color:"#3b82f6"},{domain:"reasoning",label:"推理与极速解码",en:"REASONING & DECODING",x:560,y:44,w:492,h:325,color:"#ffb84d"},{domain:"memory",label:"在线记忆与长程智能体",en:"MEMORY & AGENTS",x:465,y:400,w:462,h:190,color:"#c084fc"},{domain:"frontier",label:"世界模拟 & 白盒对齐",en:"WORLD & ALIGNMENT",x:960,y:400,w:244,h:190,color:"#22d3ee"}];class F{container;callbacks;positions=new Map;svgEl=null;activeDomain="all";hoveredSlug=null;inspectedSlug=null;draggingSlug=null;dragOffset={x:0,y:0};pointerDownClient={x:0,y:0};didDrag=!1;constructor(r,s){this.container=r,this.callbacks=s,this.resetPositions(),this.render(),h.subscribe(()=>this.syncProgressUI())}resetPositions(){this.positions.clear(),c.forEach(r=>{const s=j[r.slug]||{x:600,y:340};this.positions.set(r.slug,{x:s.x,y:s.y})})}getCurveGeometry(r){const s=this.positions.get(r.from),o=this.positions.get(r.to),a=o.x-s.x,i=o.y-s.y,t=Math.hypot(a,i)||1,e=34,n=s.x+a/t*e,l=s.y+i/t*e,g=o.x-a/t*(e+5),p=o.y-i/t*(e+5),f=Math.min(46,t*.14)*(r.kind==="drive"?-1:1),v=-i/t,x=a/t,m=(n+g)*.5+v*f,y=(l+p)*.5+x*f,b=.25*n+.5*m+.25*g,$=.25*l+.5*y+.25*p;return{d:`M ${n.toFixed(1)} ${l.toFixed(1)} Q ${m.toFixed(1)} ${y.toFixed(1)} ${g.toFixed(1)} ${p.toFixed(1)}`,midX:b,midY:$}}render(){const r=S.map(t=>`<button class="p-graph-chip js-g-domain${t.id===this.activeDomain?" is-active":""}" type="button" data-domain="${t.id}">${t.label}</button>`).join(""),s=C.map(t=>`
      <g class="p-graph-zone" data-domain="${t.domain}">
        <rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="20"
              fill="${t.color}08" stroke="${t.color}30" stroke-width="1" stroke-dasharray="6 5" />
        <text x="${t.x+16}" y="${t.y+22}" fill="${t.color}" font-size="11" font-weight="700"
              font-family="ui-monospace, SFMono-Regular, Menlo, monospace" letter-spacing="1.4" opacity="0.78">${t.en}</text>
        <text x="${t.x+16}" y="${t.y+39}" fill="rgba(250,250,250,0.45)" font-size="12">${t.label}</text>
      </g>`).join(""),o=c.map(t=>`
      <clipPath id="gClip-${t.slug}">
        <circle cx="0" cy="0" r="27" />
      </clipPath>`).join(""),a=u.map((t,e)=>{const n=this.getCurveGeometry(t),l=t.kind==="drive"?"#21ffc0":t.kind==="evolve"?"#38bdf8":"#a78bfa",g=t.kind==="drive"?"url(#gArrowDrive)":t.kind==="evolve"?"url(#gArrowEvolve)":"url(#gArrowSynergy)",p=Math.max(82,t.label.length*11+18);return`
      <g class="p-graph-edge" data-edge-idx="${e}" data-from="${t.from}" data-to="${t.to}">
        <path class="p-graph-edge-path" d="${n.d}" stroke="${l}" stroke-width="1.6"
              fill="none" marker-end="${g}" />
        <g class="p-graph-edge-label" transform="translate(${n.midX.toFixed(1)}, ${n.midY.toFixed(1)})">
          <rect x="${(-p/2).toFixed(1)}" y="-11" width="${p}" height="22" rx="11"
                fill="#0a0e16" stroke="${l}77" stroke-width="1" />
          <text x="0" y="3.5" fill="#f3f6fb" font-size="10.5" font-weight="500" text-anchor="middle">${t.label}</text>
        </g>
      </g>`}).join(""),i=c.map(t=>{const e=this.positions.get(t.slug),n=t.originalTitle.split("·")[0].trim();return`
      <g class="p-graph-node" data-slug="${t.slug}" data-domain="${t.domain}"
         transform="translate(${e.x}, ${e.y})">
        <circle class="p-graph-node-halo" cx="0" cy="0" r="35" fill="${t.accentColor}16" stroke="${t.accentColor}45" stroke-width="1" />
        <circle class="p-graph-node-ring" cx="0" cy="0" r="29.5" fill="#07090e" stroke="${t.accentColor}" stroke-width="2" />
        <image href="${t.thumbnail}" x="-27" y="-27" width="54" height="54"
               preserveAspectRatio="xMidYMid slice" clip-path="url(#gClip-${t.slug})" />
        <g transform="translate(-26, -24)">
          <rect x="-2" y="-9" width="24" height="16" rx="8" fill="#090c12" stroke="${t.accentColor}" stroke-width="1.2" />
          <text x="10" y="2.5" fill="#fafafa" font-size="9.5" font-weight="700"
                font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="middle">${t.index}</text>
        </g>
        <g class="p-graph-read-dot" transform="translate(21, -21)">
          <circle cx="0" cy="0" r="7.5" fill="#07120e" stroke="#21ffc0" stroke-width="1.4" />
          <path d="M -3 0.2 L -0.8 2.4 L 3.3 -2.2" stroke="#21ffc0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        </g>
        ${k(t.slug)?`<g class="p-graph-lab-dot" transform="translate(22, 20)">
                 <circle cx="0" cy="0" r="8.5" fill="#0c121e" stroke="#21ffc0" stroke-width="1.3" />
                 <text x="0" y="3.5" fill="#21ffc0" font-size="9.5" text-anchor="middle">⚡</text>
               </g>`:""}
        <text class="p-graph-node-title" x="0" y="48" fill="#fafafa" font-size="13.5" font-weight="600" text-anchor="middle">${t.title}</text>
        <text class="p-graph-node-sub" x="0" y="64" fill="rgba(250,250,250,0.48)" font-size="10.5"
              font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="middle">${n}</text>
      </g>`}).join("");this.container.innerHTML=`
      <div class="p-graph-top-meta">
        <span class="p-graph-eyebrow">FRONTIER TOPOLOGY · 12 NODES · ${u.length} LINKS</span>
        <div class="p-graph-legend">
          <span><i style="background:#21ffc0"></i>核心驱动</span>
          <span><i style="background:#a78bfa"></i>架构协同</span>
          <span><i style="background:#38bdf8"></i>范式演进</span>
        </div>
      </div>

      <div class="p-graph-canvas-wrap">
        <svg class="p-graph-svg js-g-svg" viewBox="0 0 1240 625" xmlns="http://www.w3.org/2000/svg">
          <defs>
            ${o}
            <marker id="gArrowDrive" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#21ffc0"/>
            </marker>
            <marker id="gArrowSynergy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
            </marker>
            <marker id="gArrowEvolve" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
            </marker>
          </defs>
          <g class="p-graph-zones-layer">${s}</g>
          <g class="p-graph-edges-layer">${a}</g>
          <g class="p-graph-nodes-layer">${i}</g>
        </svg>
      </div>

      <div class="p-graph-hud">
        <button class="p-graph-progress-pill js-g-progress" type="button" title="点击查看探索进度 / 全通徽章">
          <span class="p-progress-dot"></span>
          <span class="js-g-progress-text">已探索 0 / ${c.length}</span>
        </button>
        <div class="p-graph-chips">${r}</div>
        <button class="p-graph-reset js-g-reset" type="button">重置布局</button>
      </div>
      <div class="p-graph-inspector js-g-inspector" aria-live="polite"></div>
      <div class="p-graph-hint">拖拽 · 悬停看关联与专栏 · 点击阅读专题</div>
    `,this.svgEl=this.container.querySelector(".js-g-svg"),this.bindEvents(),this.syncProgressUI()}clientToSvg(r,s){const o=this.svgEl,a=o.getBoundingClientRect(),i=o.viewBox.baseVal;return{x:(r-a.left)/Math.max(1,a.width)*i.width,y:(s-a.top)/Math.max(1,a.height)*i.height}}updateConnectedEdges(r){u.forEach((s,o)=>{if(s.from!==r&&s.to!==r)return;const a=this.container.querySelector(`.p-graph-edge[data-edge-idx="${o}"]`);if(!a)return;const i=this.getCurveGeometry(s),t=a.querySelector(".p-graph-edge-path"),e=a.querySelector(".p-graph-edge-label");t?.setAttribute("d",i.d),e?.setAttribute("transform",`translate(${i.midX.toFixed(1)}, ${i.midY.toFixed(1)})`)})}applySpotlight(){const r=this.container.querySelectorAll(".p-graph-node"),s=this.container.querySelectorAll(".p-graph-edge"),o=this.container.querySelectorAll(".p-graph-zone");if(this.hoveredSlug){const i=new Set([this.hoveredSlug]),t=new Set;u.forEach((e,n)=>{(e.from===this.hoveredSlug||e.to===this.hoveredSlug)&&(i.add(e.from),i.add(e.to),t.add(n))}),r.forEach(e=>{const n=e.dataset.slug||"";e.classList.toggle("is-dimmed",!i.has(n)),e.classList.toggle("is-focused",n===this.hoveredSlug)}),s.forEach(e=>{const n=Number(e.dataset.edgeIdx),l=t.has(n);e.classList.toggle("is-dimmed",!l),e.classList.toggle("is-lit",l)}),o.forEach(e=>e.classList.add("is-dimmed"));return}if(o.forEach(i=>{i.classList.toggle("is-dimmed",this.activeDomain!=="all"&&i.dataset.domain!==this.activeDomain)}),this.activeDomain==="all"){r.forEach(i=>{i.classList.remove("is-dimmed","is-focused")}),s.forEach(i=>{i.classList.remove("is-dimmed","is-lit")});return}const a=new Set(c.filter(i=>i.domain===this.activeDomain).map(i=>i.slug));r.forEach(i=>{const t=i.dataset.slug||"";i.classList.toggle("is-dimmed",!a.has(t)),i.classList.remove("is-focused")}),s.forEach(i=>{const t=i.dataset.from||"",e=i.dataset.to||"",n=a.has(t)||a.has(e);i.classList.toggle("is-dimmed",!n),i.classList.toggle("is-lit",a.has(t)&&a.has(e))})}bindEvents(){this.container.querySelectorAll(".p-graph-node").forEach(s=>{const o=s.dataset.slug,a=c.find(t=>t.slug===o);s.addEventListener("mouseenter",()=>{this.draggingSlug||(d.play("hover"),this.hoveredSlug=o,this.inspectedSlug=o,this.applySpotlight(),this.renderInspector(o))}),s.addEventListener("mouseleave",()=>{this.draggingSlug||(this.hoveredSlug=null,this.applySpotlight())}),s.addEventListener("pointerdown",t=>{t.stopPropagation(),s.setPointerCapture(t.pointerId),this.draggingSlug=o,this.didDrag=!1,this.pointerDownClient={x:t.clientX,y:t.clientY};const e=this.clientToSvg(t.clientX,t.clientY),n=this.positions.get(o);this.dragOffset={x:n.x-e.x,y:n.y-e.y},s.classList.add("is-dragging"),this.hoveredSlug=o,this.applySpotlight()}),s.addEventListener("pointermove",t=>{if(this.draggingSlug!==o)return;Math.hypot(t.clientX-this.pointerDownClient.x,t.clientY-this.pointerDownClient.y)>5&&(this.didDrag=!0);const n=this.clientToSvg(t.clientX,t.clientY),l=Math.max(60,Math.min(1180,n.x+this.dragOffset.x)),g=Math.max(58,Math.min(558,n.y+this.dragOffset.y));this.positions.set(o,{x:l,y:g}),s.setAttribute("transform",`translate(${l.toFixed(1)}, ${g.toFixed(1)})`),this.updateConnectedEdges(o)});const i=t=>{if(this.draggingSlug!==o)return;try{s.releasePointerCapture(t.pointerId)}catch{}s.classList.remove("is-dragging");const e=!this.didDrag;this.draggingSlug=null,e&&(d.play("longclick"),this.hoveredSlug=null,this.applySpotlight(),this.callbacks.onSelectProject(a))};s.addEventListener("pointerup",i),s.addEventListener("pointercancel",i)}),this.container.querySelectorAll(".js-g-domain").forEach(s=>{s.addEventListener("click",()=>{d.play("click"),this.activeDomain=s.dataset.domain||"all",this.container.querySelectorAll(".js-g-domain").forEach(o=>{o.classList.toggle("is-active",o===s)}),this.hoveredSlug=null,this.applySpotlight()})}),this.container.querySelector(".js-g-reset")?.addEventListener("click",()=>{d.play("switch"),this.resetPositions(),c.forEach(s=>{const o=this.positions.get(s.slug);this.container.querySelector(`.p-graph-node[data-slug="${s.slug}"]`)?.setAttribute("transform",`translate(${o.x}, ${o.y})`),this.updateConnectedEdges(s.slug)})}),this.svgEl?.addEventListener("click",s=>{s.target.closest(".p-graph-node")||(this.inspectedSlug=null,this.renderInspector(null))}),this.container.querySelector(".js-g-progress")?.addEventListener("click",()=>{d.play("click"),this.callbacks.onOpenBadge()})}renderInspector(r){const s=this.container.querySelector(".js-g-inspector");if(!s)return;if(!r){s.classList.remove("is-open"),s.innerHTML="";return}const o=c.find(e=>e.slug===r);if(!o)return;const a=L(r),i=w(r),t=a.length?a.map(e=>{const n=h.isPostRead(e.slug),l=E(e.slug);return`
            <button class="p-g-ins-post js-g-ins-post${n?" is-read":""}" type="button" data-slug="${e.slug}">
              <span class="p-g-ins-post-dot" style="background:${e.accentColor}"></span>
              <span class="p-g-ins-post-main">
                <span class="p-g-ins-post-title">${e.title}</span>
                <span class="p-g-ins-post-meta">${l?`${l.track.code.replace("TRACK ","路线 ")} · `:""}${e.category} · ${e.readingMinutes} 分钟${n?" · ✓ 已读":""}</span>
              </span>
              <span class="p-g-ins-post-go">→</span>
            </button>`}).join(""):'<div class="p-g-ins-empty">点击上方进入专题深度解析</div>';s.style.setProperty("--ins-accent",o.accentColor),s.innerHTML=`
      <div class="p-g-ins-left">
        <div class="p-g-ins-head">
          <div class="p-g-ins-title-wrap">
            <span class="p-g-ins-idx">${o.index}</span>
            <div>
              <div class="p-g-ins-title">${o.title}</div>
              <div class="p-g-ins-sub">${o.category}</div>
            </div>
          </div>
          <button class="p-g-ins-close js-g-ins-close" type="button" aria-label="收起节点卡片">×</button>
        </div>
        <div class="p-g-ins-actions">
          <button class="p-g-ins-btn is-primary js-g-ins-open-topic" type="button">阅读专题解析 →</button>
          ${i?`<button class="p-g-ins-btn is-lab js-g-ins-open-lab" type="button">⚡ ${i.name}</button>`:""}
        </div>
      </div>
      <div class="p-g-ins-right">
        <div class="p-g-ins-section-label">关联深度专栏（${a.length} 篇）</div>
        <div class="p-g-ins-posts">${t}</div>
      </div>
    `,s.classList.add("is-open"),s.querySelector(".js-g-ins-close")?.addEventListener("click",()=>{d.play("click"),this.inspectedSlug=null,this.renderInspector(null)}),s.querySelector(".js-g-ins-open-topic")?.addEventListener("click",()=>{d.play("longclick"),this.callbacks.onSelectProject(o)}),s.querySelector(".js-g-ins-open-lab")?.addEventListener("click",()=>{d.play("longclick"),this.callbacks.onSelectProjectLab?this.callbacks.onSelectProjectLab(o):this.callbacks.onSelectProject(o)}),s.querySelectorAll(".js-g-ins-post").forEach(e=>{e.addEventListener("click",()=>{const n=a.find(l=>l.slug===e.dataset.slug);n&&this.callbacks.onSelectPost&&(d.play("longclick"),this.callbacks.onSelectPost(n))})})}syncProgressUI(){const r=h.getCount(),s=c.length,o=r>=s,a=this.container.querySelector(".js-g-progress-text"),i=this.container.querySelector(".js-g-progress");a&&(a.textContent=o?`★ 已全通 ${r} / ${s} · 查看徽章`:`已探索 ${r} / ${s}`),i?.classList.toggle("is-complete",o),this.container.querySelectorAll(".p-graph-node").forEach(t=>{const e=t.dataset.slug||"";t.classList.toggle("is-explored",h.isExplored(e))}),this.inspectedSlug&&this.renderInspector(this.inspectedSlug)}}export{F as KnowledgeGraphView};
