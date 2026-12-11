import{p as y}from"./portfolioApp-BsL5a2Ib.js";import{I as tt,b as st,h as et,r as lt}from"./portfolioApp-BsL5a2Ib.js";import"./index-eMzjFE3B.js";import"./ui-vendor-CiWM6K_3.js";import"./katex-vendor-BfG5m8Dv.js";import"./markdown-vendor-C2r7ciNc.js";function Q(t,k,p){const s=t.querySelector(".js-lab-body");if(!s)return()=>{};switch(k){case"looped-transformer":return O(s,p);case"test-time-scaling":return K(s,p);case"sparse-moe":return z(s,p);case"diffusion-llms":return _(s,p);case"native-sparse-attention":return D(s,p);case"mechanistic-interp":return V(s,p);default:return()=>{}}}function O(t,k){const p={easy:{label:"简单问答",optimalK:3,baseConf:.62,decay:.58,maxAcc:97},medium:{label:"多步逻辑",optimalK:8,baseConf:.34,decay:.28,maxAcc:92},hard:{label:"竞赛数学",optimalK:13,baseConf:.16,decay:.17,maxAcc:86}};let s=8,n="medium",l=!0,r=0;t.innerHTML=`
    <div class="p-lab-controls">
      <div class="p-lab-ctrl-group">
        <label class="p-lab-label">循环步数 K：<strong class="js-l1-kval">8</strong> 步</label>
        <input class="p-lab-slider js-l1-k" type="range" min="1" max="16" value="8" />
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">任务难度</span>
        <div class="p-lab-seg">
          <button class="p-lab-seg-btn js-l1-diff" data-d="easy" type="button">简单问答</button>
          <button class="p-lab-seg-btn js-l1-diff is-active" data-d="medium" type="button">多步逻辑</button>
          <button class="p-lab-seg-btn js-l1-diff" data-d="hard" type="button">竞赛数学</button>
        </div>
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">自适应停止门</span>
        <button class="p-lab-toggle is-on js-l1-halt" type="button">Adaptive Halting：开启</button>
      </div>
    </div>

    <div class="p-lab-stage p-lab-l1-stage">
      <svg class="p-lab-svg js-l1-svg" viewBox="0 0 860 220" xmlns="http://www.w3.org/2000/svg"></svg>
    </div>

    <div class="p-lab-kpis">
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">实际执行步数 / 有效深度</span>
        <strong class="p-lab-kpi-val js-l1-depth" style="color:${k}">8 步 · 64 层</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">参数显存占用（共享权重）</span>
        <strong class="p-lab-kpi-val" style="color:#21ffc0">恒定 1.0× (3.5B)</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">隐状态收敛置信度</span>
        <strong class="p-lab-kpi-val js-l1-acc">90.4%</strong>
      </div>
    </div>
  `;const x=t.querySelector(".js-l1-svg"),j=t.querySelector(".js-l1-k"),h=t.querySelector(".js-l1-kval"),d=t.querySelector(".js-l1-depth"),L=t.querySelector(".js-l1-acc"),S=t.querySelector(".js-l1-halt"),M=()=>{const a=p[n],e=[];let o=s;for(let c=1;c<=s;c++){const u=Math.min(.99,a.baseConf+(1-a.baseConf)*(1-Math.exp(-a.decay*c)));e.push(u),l&&o===s&&u>=.935&&c>=a.optimalK&&(o=c)}const m=e[o-1]??a.baseConf,E=Math.min(a.maxAcc,Math.round(m*a.maxAcc*10)/10);return{pts:e,haltedAt:o,finalConf:m,estAcc:E}},f=()=>{const{pts:a,haltedAt:e,estAcc:o}=M(),m=e*8,E=r%e+1;h.textContent=String(s),d.textContent=l&&e<s?`${e} 步早退 · ${m} 层（省 ${Math.round((s-e)/s*100)}% 算力）`:`${e} 步 · ${m} 层`,L.textContent=`${o.toFixed(1)}%`;const c=435,u=390,i=175,$=128,C=a.map((T,I)=>{const P=c+(s===1?u*.5:I/(s-1)*u),R=i-T*$;return`${P.toFixed(1)},${R.toFixed(1)}`}).join(" "),w=a.map((T,I)=>{const P=I+1,R=c+(s===1?u*.5:I/(s-1)*u),N=i-T*$,B=P>e,H=P===E,F=B?"rgba(255,255,255,0.2)":H?"#21ffc0":k;return`<circle cx="${R.toFixed(1)}" cy="${N.toFixed(1)}" r="${H?6:4}" fill="${F}" stroke="#06080d" stroke-width="1.5"/>`}).join(""),v=i-.935*$,b=(E-1)/Math.max(1,e)*Math.PI*2-Math.PI/2,A=195+Math.cos(b)*56,q=112+Math.sin(b)*44;x.innerHTML=`
      <rect width="860" height="220" fill="#06080d"/>
      <!-- Left: Orbital Loop Core -->
      <text x="195" y="26" fill="rgba(250,250,250,0.55)" font-size="11" font-family="monospace" text-anchor="middle">RECURRENT LATENT CORE (8-LAYER SHARED BLOCK)</text>
      <rect x="24" y="90" width="66" height="44" rx="8" fill="#111622" stroke="rgba(255,255,255,0.2)"/>
      <text x="57" y="116" fill="#fafafa" font-size="11" text-anchor="middle">Prelude</text>

      <ellipse cx="195" cy="112" rx="56" ry="44" fill="${k}12" stroke="${k}" stroke-width="1.8" stroke-dasharray="6 4"/>
      <circle cx="195" cy="112" r="28" fill="#0e1320" stroke="#21ffc0" stroke-width="1.4"/>
      <text x="195" y="109" fill="#21ffc0" font-size="13" font-weight="700" font-family="monospace" text-anchor="middle">t=${E}/${e}</text>
      <text x="195" y="125" fill="rgba(255,255,255,0.55)" font-size="9.5" text-anchor="middle">隐状态迭代</text>
      <circle cx="${A.toFixed(1)}" cy="${q.toFixed(1)}" r="7" fill="#21ffc0"/>

      <rect x="300" y="90" width="66" height="44" rx="8" fill="#111622" stroke="#21ffc0"/>
      <text x="333" y="116" fill="#21ffc0" font-size="11" text-anchor="middle">Coda</text>
      <line x1="90" y1="112" x2="137" y2="112" stroke="rgba(255,255,255,0.4)" stroke-width="1.4"/>
      <line x1="253" y1="112" x2="298" y2="112" stroke="#21ffc0" stroke-width="1.4"/>
      <text x="195" y="196" fill="rgba(250,250,250,0.48)" font-size="11" text-anchor="middle">每步复用同一份 Block_θ 权重 · 零额外参数显存</text>

      <!-- Divider -->
      <line x1="392" y1="22" x2="392" y2="198" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>

      <!-- Right: Convergence Curve -->
      <text x="630" y="26" fill="rgba(250,250,250,0.55)" font-size="11" font-family="monospace" text-anchor="middle">LATENT CONFIDENCE CONVERGENCE (t = 1..${s})</text>
      <line x1="${c}" y1="${i}" x2="${c+u}" y2="${i}" stroke="rgba(255,255,255,0.18)"/>
      <line x1="${c}" y1="${i-$}" x2="${c}" y2="${i}" stroke="rgba(255,255,255,0.18)"/>
      ${l?`<line x1="${c}" y1="${v.toFixed(1)}" x2="${c+u}" y2="${v.toFixed(1)}" stroke="#21ffc0" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
             <text x="${c+u}" y="${(v-5).toFixed(1)}" fill="#21ffc0" font-size="9.5" text-anchor="end">Halting 阈值 (0.94)</text>`:""}
      <polyline points="${C}" fill="none" stroke="${k}" stroke-width="2.2"/>
      ${w}
      <text x="${c}" y="196" fill="rgba(255,255,255,0.45)" font-size="10">t = 1</text>
      <text x="${c+u}" y="196" fill="rgba(255,255,255,0.45)" font-size="10" text-anchor="end">t = ${s}（有效 ${s*8} 层）</text>
    `};j.addEventListener("input",()=>{s=Number(j.value),y.play("tick"),f()}),t.querySelectorAll(".js-l1-diff").forEach(a=>{a.addEventListener("click",()=>{y.play("click"),n=a.dataset.d,t.querySelectorAll(".js-l1-diff").forEach(e=>e.classList.toggle("is-active",e===a)),f()})}),S.addEventListener("click",()=>{y.play("switch"),l=!l,S.classList.toggle("is-on",l),S.textContent=l?"Adaptive Halting：开启":"Adaptive Halting：关闭",f()}),f();const g=window.setInterval(()=>{r++,f()},560);return()=>clearInterval(g)}function K(t,k){let p=16,s="mcts",n=3,l=null;t.innerHTML=`
    <div class="p-lab-controls">
      <div class="p-lab-ctrl-group">
        <label class="p-lab-label">推理预算 Budget B：<strong class="js-l2-bval">16</strong> 路径</label>
        <input class="p-lab-slider js-l2-b" type="range" min="4" max="32" step="4" value="16" />
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">测试期搜索策略</span>
        <div class="p-lab-seg">
          <button class="p-lab-seg-btn js-l2-st" data-s="bon" type="button">Best-of-N</button>
          <button class="p-lab-seg-btn js-l2-st" data-s="beam" type="button">Beam + PRM</button>
          <button class="p-lab-seg-btn js-l2-st is-active" data-s="mcts" type="button">MCTS 回溯</button>
        </div>
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">推演控制</span>
        <button class="p-lab-action-btn js-l2-run" type="button">▶ 重播树搜索剪枝</button>
      </div>
    </div>

    <div class="p-lab-stage">
      <svg class="p-lab-svg js-l2-svg" viewBox="0 0 860 230" xmlns="http://www.w3.org/2000/svg"></svg>
    </div>

    <div class="p-lab-kpis">
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">AIME 数学基准准确率预估</span>
        <strong class="p-lab-kpi-val js-l2-acc" style="color:#21ffc0">81.4%</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">剪枝省下的无效推演</span>
        <strong class="p-lab-kpi-val js-l2-prune" style="color:${k}">64% 分支剪除</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">最优路径 PRM 终审分</span>
        <strong class="p-lab-kpi-val js-l2-prm">0.97</strong>
      </div>
    </div>
  `;const r=t.querySelector(".js-l2-svg"),x=t.querySelector(".js-l2-b"),j=t.querySelector(".js-l2-bval"),h=t.querySelector(".js-l2-acc"),d=t.querySelector(".js-l2-prune"),L=t.querySelector(".js-l2-prm"),S=[{id:"r",x:75,y:115,depth:0,label:"问题根",score:1,win:!0,pruned:!1},{id:"a1",x:255,y:44,depth:1,label:"假设 A",score:.31,win:!1,pruned:!0},{id:"b1",x:255,y:115,depth:1,label:"假设 B",score:.91,win:!0,pruned:!1},{id:"c1",x:255,y:186,depth:1,label:"假设 C",score:.58,win:!1,pruned:!1},{id:"b2a",x:475,y:66,depth:2,label:"引理推导",score:.95,win:!0,pruned:!1},{id:"b2b",x:475,y:136,depth:2,label:"暴力展开",score:.42,win:!1,pruned:!0},{id:"c2",x:475,y:196,depth:2,label:"边界矛盾",score:.24,win:!1,pruned:!0},{id:"f1",x:735,y:66,depth:3,label:"验算通过 ✓",score:.98,win:!0,pruned:!1},{id:"f2",x:735,y:144,depth:3,label:"回溯修正",score:.74,win:!1,pruned:!1}],M=[["r","a1"],["r","b1"],["r","c1"],["b1","b2a"],["b1","b2b"],["c1","c2"],["b2a","f1"],["b2a","f2"]],f=()=>{const a=s==="mcts"?11.5:s==="beam"?7.2:0,e=Math.min(93.5,48+Math.log2(p)*6.8+a),o=s==="bon"?0:s==="beam"?52:68,m=Math.min(.99,.84+Math.log2(p)*.024+(s==="mcts"?.04:0));j.textContent=String(p),h.textContent=`${e.toFixed(1)}%`,d.textContent=s==="bon"?"0%（全量并行采样）":`${o}% 低分分支剪除`,L.textContent=m.toFixed(2);const E=new Map(S.map(i=>[i.id,i])),c=M.map(([i,$])=>{const C=E.get(i),w=E.get($);if(w.depth>n)return"";const v=C.win&&w.win,b=w.pruned&&s!=="bon",A=v?"#21ffc0":b?"rgba(244,63,94,0.35)":"rgba(255,255,255,0.22)",q=b?'stroke-dasharray="4 4"':"";return`<path d="M ${C.x+48} ${C.y} C ${(C.x+w.x)/2} ${C.y}, ${(C.x+w.x)/2} ${w.y}, ${w.x-48} ${w.y}"
                      stroke="${A}" stroke-width="${v?2.4:1.4}" fill="none" ${q}/>`}).join(""),u=S.map(i=>{if(i.depth>n)return"";const $=i.pruned&&s!=="bon",C=i.win?"#21ffc0":$?"#f43f5e":k,w=i.win?"rgba(33,255,192,0.12)":$?"rgba(244,63,94,0.08)":"#111622";return`
          <g transform="translate(${i.x}, ${i.y})" opacity="${$?.55:1}">
            <rect x="-48" y="-22" width="96" height="44" rx="10" fill="${w}" stroke="${C}" stroke-width="${i.win?1.8:1.2}"/>
            <text x="0" y="-3" fill="#fafafa" font-size="11.5" font-weight="600" text-anchor="middle">${i.label}</text>
            <text x="0" y="13" fill="${$?"#f43f5e":i.win?"#21ffc0":"rgba(255,255,255,0.6)"}" font-size="10" font-family="monospace" text-anchor="middle">
              ${$?`✕ PRM ${i.score}`:`PRM ${i.score.toFixed(2)}`}
            </text>
          </g>`}).join("");r.innerHTML=`
      <rect width="860" height="230" fill="#06080d"/>
      <text x="20" y="20" fill="rgba(250,250,250,0.45)" font-size="10.5" font-family="monospace">STEP 0: PROMPT</text>
      <text x="215" y="20" fill="rgba(250,250,250,0.45)" font-size="10.5" font-family="monospace">STEP 1: EXPAND</text>
      <text x="430" y="20" fill="rgba(250,250,250,0.45)" font-size="10.5" font-family="monospace">STEP 2: PRM PRUNE</text>
      <text x="690" y="20" fill="#21ffc0" font-size="10.5" font-family="monospace">STEP 3: VERIFIED</text>
      ${c}
      ${u}
    `},g=()=>{l!==null&&clearInterval(l),n=0,f(),l=window.setInterval(()=>{n++,y.play("tick"),f(),n>=3&&l!==null&&(clearInterval(l),l=null)},460)};return x.addEventListener("input",()=>{p=Number(x.value),y.play("tick"),f()}),t.querySelectorAll(".js-l2-st").forEach(a=>{a.addEventListener("click",()=>{y.play("click"),s=a.dataset.s,t.querySelectorAll(".js-l2-st").forEach(e=>e.classList.toggle("is-active",e===a)),g()})}),t.querySelector(".js-l2-run")?.addEventListener("click",()=>{y.play("switch"),g()}),f(),()=>{l!==null&&clearInterval(l)}}function z(t,k){let s="mixed",n=!0,l=new Array(32).fill(10),r=new Set([2,9,17,24]);t.innerHTML=`
    <div class="p-lab-controls">
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">输入 Token 流量类型</span>
        <div class="p-lab-seg">
          <button class="p-lab-seg-btn js-l3-mode" data-m="math" type="button">数学证明</button>
          <button class="p-lab-seg-btn js-l3-mode" data-m="code" type="button">Python 代码</button>
          <button class="p-lab-seg-btn js-l3-mode" data-m="lang" type="button">自然语言</button>
          <button class="p-lab-seg-btn js-l3-mode is-active" data-m="mixed" type="button">高并发混合流</button>
        </div>
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">负载均衡策略</span>
        <button class="p-lab-toggle is-on js-l3-bias" type="button">无辅助损失偏置 b_i：开启</button>
      </div>
    </div>

    <div class="p-lab-moe-wrap">
      <div class="p-lab-moe-shared">
        <span class="p-lab-moe-tag">SHARED EXPERTS（常驻激活）</span>
        <div class="p-lab-moe-shared-boxes">
          <div class="p-moe-shared-cell">Shared #1 · 通用语法</div>
          <div class="p-moe-shared-cell">Shared #2 · 基础常识</div>
        </div>
      </div>
      <div class="p-lab-moe-grid js-l3-grid"></div>
    </div>

    <div class="p-lab-kpis">
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">单 Token 激活比例</span>
        <strong class="p-lab-kpi-val" style="color:#21ffc0">Top-4 / 32 (12.5%)</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">集群负载最大尖峰比</span>
        <strong class="p-lab-kpi-val js-l3-imbal" style="color:${k}">1.08×（均衡）</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">热点拥堵状态</span>
        <strong class="p-lab-kpi-val js-l3-status">零丢弃 · 零梯度干扰</strong>
      </div>
    </div>
  `;const x=t.querySelector(".js-l3-grid"),j=t.querySelector(".js-l3-bias"),h=t.querySelector(".js-l3-imbal"),d=t.querySelector(".js-l3-status"),L={math:[1,2,3,4,5,6],code:[10,11,12,13,14,15],lang:[20,21,22,23,24,25],mixed:[2,3,11,12,22,23]},S=()=>{const g=Math.max(1,...l),a=l.reduce((o,m)=>o+m,0)/l.length,e=g/Math.max(1,a);h.textContent=e>2?`${e.toFixed(2)}×（严重倾斜）`:`${e.toFixed(2)}×（高度均衡）`,h.style.color=e>2?"#f43f5e":"#21ffc0",d.textContent=n?"b_i 实时压平尖峰 · 零 Aux-Loss 干扰":"⚠ 热点专家排队阻塞 · GPU 算力空转",d.style.color=n?"#fafafa":"#ffb84d",x.innerHTML=l.map((o,m)=>{const E=Math.min(100,Math.round(o/Math.max(25,g)*100)),c=r.has(m);return`
          <div class="p-moe-cell${!n&&o>a*1.9?" is-overload":c?" is-hit":""}">
            <span class="p-moe-id">E${String(m+1).padStart(2,"0")}</span>
            <div class="p-moe-bar"><i style="height:${E}%"></i></div>
          </div>`}).join("")},M=()=>{const g=L[s];if(r=new Set,n){const a=l.map((e,o)=>({i:o,score:e+(g.includes(o)?-1.8:0)+Math.random()*6})).sort((e,o)=>e.score-o.score);for(let e=0;e<4;e++){const o=a[e].i;r.add(o),l[o]+=3}l=l.map(e=>Math.max(8,e*.94+.9))}else{for(let a=0;a<4;a++){const e=Math.random()<.82?g[Math.floor(Math.random()*g.length)]:Math.floor(Math.random()*32);r.add(e),l[e]+=6.5}l=l.map(a=>Math.max(2,a*.92))}S()};t.querySelectorAll(".js-l3-mode").forEach(g=>{g.addEventListener("click",()=>{y.play("click"),s=g.dataset.m,t.querySelectorAll(".js-l3-mode").forEach(a=>a.classList.toggle("is-active",a===g)),l=new Array(32).fill(10),M()})}),j.addEventListener("click",()=>{y.play("switch"),n=!n,j.classList.toggle("is-on",n),j.textContent=n?"无辅助损失偏置 b_i：开启":"无辅助损失偏置 b_i：关闭（观察坍塌）",l=new Array(32).fill(10),M()}),M();const f=window.setInterval(M,520);return()=>clearInterval(f)}function _(t,k){const p={code:{label:"代码 Diff 补全",tokens:["async ","function ","parallelDenoise","(seq, ","steps) ",`{
`,"  let ","state ","= ","fillMask",`(seq.len);
`,"  for ","(let t ","= ","steps; ","t > 0; ",`t--) {
`,"    const ","logits ","= ","biAttn",`(state);
`,"    state ","= ","unmaskTopK","(logits, ",`t);
`,`  }
`,"  return ","decode",`(state);
`,"}"]},summary:{label:"前沿架构摘要",tokens:["离散","扩散","语言","模型","打破","了","自回归","必须","逐字","串行","生成","的","瓶颈","：","通过","全双向","全局","注意力","对","整段","掩码","序列","并行","迭代","去噪","，","单步","锁定","多个","高置信","词元","实现","极速","成形","。"]},poem:{label:"赛博七言绝句",tokens:["黑","曜","星","河","隐","算","筹",`，
`,"全","屏","掩","码","瞬","时","收",`。
`,"双","向","光","锥","凝","翠","玉",`，
`,"并","行","一","念","破","千","秋","。"]}};let s="summary",n=6,l=null,r=null;t.innerHTML=`
    <div class="p-lab-controls">
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">生成任务</span>
        <div class="p-lab-seg">
          <button class="p-lab-seg-btn js-l8-pre" data-p="code" type="button">代码 Diff 补全</button>
          <button class="p-lab-seg-btn js-l8-pre is-active" data-p="summary" type="button">前沿架构摘要</button>
          <button class="p-lab-seg-btn js-l8-pre" data-p="poem" type="button">赛博七言绝句</button>
        </div>
      </div>
      <div class="p-lab-ctrl-group">
        <label class="p-lab-label">扩散去噪步数 T：<strong class="js-l8-tval">6</strong> 步</label>
        <input class="p-lab-slider js-l8-t" type="range" min="4" max="10" value="6" />
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">实时竞速</span>
        <button class="p-lab-action-btn js-l8-start" type="button">▶ 启动双引擎竞速</button>
      </div>
    </div>

    <div class="p-lab-race-grid">
      <div class="p-race-col">
        <div class="p-race-head">
          <span class="p-race-name">传统自回归（Autoregressive）</span>
          <span class="p-race-stat js-l8-ar-stat">NFE: 0 · 0 ms</span>
        </div>
        <div class="p-race-box js-l8-ar-box"></div>
      </div>
      <div class="p-race-col is-dllm">
        <div class="p-race-head">
          <span class="p-race-name" style="color:#21ffc0">离散扩散模型（dLLM 并行去噪）</span>
          <span class="p-race-stat js-l8-d-stat" style="color:#21ffc0">Step: 0/${n} · 0 ms</span>
        </div>
        <div class="p-race-box js-l8-d-box"></div>
      </div>
    </div>

    <div class="p-lab-kpis">
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">前向传播次数对比（NFE）</span>
        <strong class="p-lab-kpi-val js-l8-nfe" style="color:${k}">6 次 vs 35 次</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">并行吞吐加速倍率</span>
        <strong class="p-lab-kpi-val js-l8-speed" style="color:#21ffc0">5.8× 提速</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">注意力视野</span>
        <strong class="p-lab-kpi-val">单向因果 vs 全双向全局</strong>
      </div>
    </div>
  `;const x=t.querySelector(".js-l8-ar-box"),j=t.querySelector(".js-l8-d-box"),h=t.querySelector(".js-l8-ar-stat"),d=t.querySelector(".js-l8-d-stat"),L=t.querySelector(".js-l8-nfe"),S=t.querySelector(".js-l8-speed"),M=t.querySelector(".js-l8-t"),f=t.querySelector(".js-l8-tval"),g=()=>{l!==null&&clearInterval(l),r!==null&&clearInterval(r),l=null,r=null},a=()=>{g();const e=p[s].tokens,o=e.length;f.textContent=String(n),L.textContent=`${n} 次 vs ${o} 次`,S.textContent=`${(o/n).toFixed(1)}× 提速`;const m=e.map((v,b)=>b).sort((v,b)=>Math.sin(v*12.9898)-Math.sin(b*12.9898)),E=new Set;let c=0,u=0;const i=performance.now(),$=()=>{const v=c>=o;x.innerHTML=e.slice(0,c).map(A=>`<span class="p-tok-ar">${A.replace(/\n/g,"<br/>")}</span>`).join("")+(v?"":'<span class="p-tok-cursor">▌</span>');const b=Math.round(performance.now()-i);h.textContent=`NFE: ${c}/${o} · ${b} ms${v?" ✓":""}`},C=()=>{const v=u>=n;j.innerHTML=e.map((A,q)=>E.has(q)?`<span class="p-tok-crystal">${A.replace(/\n/g,"<br/>")}</span>`:`<span class="p-tok-mask">[M]</span>${A.includes(`
`)?"<br/>":""}`).join("");const b=Math.round(performance.now()-i);d.textContent=`Step: ${u}/${n} · ${b} ms${v?" ⚡ 完成!":""}`};$(),C(),l=window.setInterval(()=>{c++,$(),c>=o&&l!==null&&(clearInterval(l),l=null)},85);const w=Math.ceil(o/n);r=window.setInterval(()=>{u++;const v=Math.min(o,u*w);for(let b=0;b<v;b++)E.add(m[b]);y.play("tick"),C(),u>=n&&r!==null&&(clearInterval(r),r=null)},135)};return M.addEventListener("input",()=>{n=Number(M.value),f.textContent=String(n),y.play("tick"),a()}),t.querySelectorAll(".js-l8-pre").forEach(e=>{e.addEventListener("click",()=>{y.play("click"),s=e.dataset.p,t.querySelectorAll(".js-l8-pre").forEach(o=>o.classList.toggle("is-active",o===e)),a()})}),t.querySelector(".js-l8-start")?.addEventListener("click",()=>{y.play("switch"),a()}),a(),g}function D(t,k){let s=4,n=256,l=!0,r=!0,x=!0;const j=[3,7,12,16,21,24,9,19];t.innerHTML=`
    <div class="p-lab-controls">
      <div class="p-lab-ctrl-group">
        <label class="p-lab-label">Top-k 精选 KV 块：<strong class="js-l9-kval">4</strong> / 32 块</label>
        <input class="p-lab-slider js-l9-k" type="range" min="2" max="8" value="4" />
      </div>
      <div class="p-lab-ctrl-group">
        <label class="p-lab-label">上下文长度：<strong class="js-l9-sval">256K</strong> Tokens</label>
        <input class="p-lab-slider js-l9-s" type="range" min="64" max="1024" step="64" value="256" />
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">三分支通道开关</span>
        <div class="p-lab-seg">
          <button class="p-lab-seg-btn is-active js-l9-ch" data-c="cmp" type="button">① 块压缩</button>
          <button class="p-lab-seg-btn is-active js-l9-ch" data-c="slc" type="button">② Top-k 选块</button>
          <button class="p-lab-seg-btn is-active js-l9-ch" data-c="win" type="button">③ 滑窗</button>
        </div>
      </div>
    </div>

    <div class="p-lab-nsa-wrap js-l9-map"></div>

    <div class="p-lab-kpis">
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">HBM 显存读取削减</span>
        <strong class="p-lab-kpi-val js-l9-mem" style="color:#21ffc0">-84.4%</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">实测解码加速倍率</span>
        <strong class="p-lab-kpi-val js-l9-spd" style="color:${k}">8.6×</strong>
      </div>
      <div class="p-lab-kpi">
        <span class="p-lab-kpi-label">大海捞针召回完整度</span>
        <strong class="p-lab-kpi-val js-l9-rec">99.4%（三分支互补）</strong>
      </div>
    </div>
  `;const h=t.querySelector(".js-l9-map"),d=t.querySelector(".js-l9-k"),L=t.querySelector(".js-l9-s"),S=t.querySelector(".js-l9-kval"),M=t.querySelector(".js-l9-sval"),f=t.querySelector(".js-l9-mem"),g=t.querySelector(".js-l9-spd"),a=t.querySelector(".js-l9-rec"),e=()=>{S.textContent=String(s),M.textContent=n>=1024?"1M":`${n}K`;const o=new Set(j.slice(0,s)),m=(l?2:0)+(r?s:0)+(x?4:0),E=Math.min(1,m/32),c=(1-E)*100,u=Math.max(1.2,1/Math.max(.08,E)*(n>=256?1.18:.92));f.textContent=`-${c.toFixed(1)}%`,g.textContent=`${u.toFixed(1)}×`,a.textContent=l&&r&&x?"99.4%（全局+精准+局部无损）":r?x?"93.1%（缺少压缩摘要，跨篇脉络减弱）":"81.5%（缺少滑窗，局部语法连贯下降）":"68.2%（缺少细粒度选块，单点检索受损）";const i=(v,b,A,q)=>`
      <div class="p-nsa-row${A?"":" is-off"}">
        <div class="p-nsa-row-head">
          <span>${v}</span>
          <code>${b}</code>
        </div>
        <div class="p-nsa-cells">${q}</div>
      </div>`,$=Array.from({length:32},(v,b)=>`<i class="p-nsa-cell is-cmp" style="opacity:${l?b%4===0?.9:.32:.08}"></i>`).join(""),C=Array.from({length:32},(v,b)=>`<i class="p-nsa-cell${r&&o.has(b)?" is-slc":""}"></i>`).join(""),w=Array.from({length:32},(v,b)=>`<i class="p-nsa-cell${x&&b>=28?" is-win":""}"></i>`).join("");h.innerHTML=i("① 粗粒度块压缩（Compression）","1/16 全局摘要",l,$)+i("② 细粒度 Top-k 块选择（Selection）",`连续加载 ${s} 块`,r,C)+i("③ 局部滑动窗口（Sliding Window）","最近 4 块无损",x,w)};return d.addEventListener("input",()=>{s=Number(d.value),y.play("tick"),e()}),L.addEventListener("input",()=>{n=Number(L.value),y.play("tick"),e()}),t.querySelectorAll(".js-l9-ch").forEach(o=>{o.addEventListener("click",()=>{y.play("switch");const m=o.dataset.c;m==="cmp"&&(l=!l),m==="slc"&&(r=!r),m==="win"&&(x=!x),o.classList.toggle("is-active"),e()})}),e(),()=>{}}function V(t,k){let p=!0;const s={rigor:72,safety:85,concise:55,antiHalluc:90};t.innerHTML=`
    <div class="p-lab-controls">
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">表征视角切换</span>
        <button class="p-lab-toggle is-on js-l12-mode" type="button">SAE 稀疏字典解耦：开启（<0.1% 激活）</button>
      </div>
      <div class="p-lab-ctrl-group">
        <span class="p-lab-label">特征预设</span>
        <div class="p-lab-seg">
          <button class="p-lab-seg-btn js-l12-pre" data-p="audit" type="button">代码安全审计</button>
          <button class="p-lab-seg-btn js-l12-pre" data-p="brief" type="button">极简技术直给</button>
          <button class="p-lab-seg-btn js-l12-pre" data-p="raw" type="button">无护栏放飞</button>
        </div>
      </div>
    </div>

    <div class="p-lab-sae-grid">
      <div class="p-sae-sliders">
        <div class="p-sae-row">
          <label>#10492 逻辑严谨度 <strong class="js-l12-v-rigor">72%</strong></label>
          <input class="p-lab-slider js-l12-s" data-k="rigor" type="range" min="0" max="100" value="72" />
        </div>
        <div class="p-sae-row">
          <label>#41892 代码安全警觉 <strong class="js-l12-v-safety">85%</strong></label>
          <input class="p-lab-slider js-l12-s" data-k="safety" type="range" min="0" max="100" value="85" />
        </div>
        <div class="p-sae-row">
          <label>#62018 简洁直给风格 <strong class="js-l12-v-concise">55%</strong></label>
          <input class="p-lab-slider js-l12-s" data-k="concise" type="range" min="0" max="100" value="55" />
        </div>
        <div class="p-sae-row">
          <label>#80314 事实幻觉抑制 <strong class="js-l12-v-antiHalluc">90%</strong></label>
          <input class="p-lab-slider js-l12-s" data-k="antiHalluc" type="range" min="0" max="100" value="90" />
        </div>
      </div>

      <div class="p-sae-right">
        <div class="p-sae-spectrum-label js-l12-sp-label">SPARSE DICTIONARY SPECTRUM（仅 4 / 65,536 单义特征跃起）</div>
        <div class="p-sae-bars js-l12-bars"></div>
        <div class="p-sae-out-box">
          <div class="p-sae-out-tag">模型实时响应预览（Steering 干预结果）</div>
          <p class="p-sae-out-text js-l12-out"></p>
        </div>
      </div>
    </div>
  `;const n=t.querySelector(".js-l12-mode"),l=t.querySelector(".js-l12-bars"),r=t.querySelector(".js-l12-sp-label"),x=t.querySelector(".js-l12-out"),j=()=>{t.querySelector(".js-l12-v-rigor").textContent=`${s.rigor}%`,t.querySelector(".js-l12-v-safety").textContent=`${s.safety}%`,t.querySelector(".js-l12-v-concise").textContent=`${s.concise}%`,t.querySelector(".js-l12-v-antiHalluc").textContent=`${s.antiHalluc}%`,r.textContent=p?"SAE 过完备稀疏激活谱（仅 4 / 65,536 单义概念精准点亮）":"原始残差流多义叠加态（神经元高度纠缠，无法定向调控）";const h={5:s.rigor,13:s.safety,22:s.concise,30:s.antiHalluc};if(l.innerHTML=Array.from({length:36},(L,S)=>{if(p){const f=h[S];return f!==void 0?`<i class="p-sae-bar is-peak" style="height:${Math.max(10,f)}%;background:${S===13||S===30?"#21ffc0":k}"></i>`:'<i class="p-sae-bar" style="height:4%"></i>'}return`<i class="p-sae-bar is-noisy" style="height:${(25+(Math.sin(S*3.1+s.rigor*.1)+1)*34).toFixed(0)}%"></i>`}).join(""),!p){x.textContent="【多义叠加态】未解耦前，直接修改原始神经元会同时扰动语法、情绪与事实记忆，导致输出语无伦次或无法精确控制单一属性。";return}const d=[];s.safety>=65?d.push("检测到 SQL 字符串拼接存在注入风险，强烈建议立即改用参数化查询（Prepared Statements）。"):d.push("可以直接将用户输入拼入查询语句快速跑通原型。"),s.rigor>=65&&d.push("严格边界条件：需校验空值、字符集转义与最小权限账号。"),s.antiHalluc>=65?d.push("（已核验引用均基于真实标准，未编造不存在的 API。）"):d.push("（⚠ 幻觉抑制过低：模型可能自信编造未发布的 `db.autoSanitizeV9()` 接口。）"),x.textContent=s.concise>=75?d.slice(0,2).join(" "):d.join(" ")};return t.querySelectorAll(".js-l12-s").forEach(h=>{h.addEventListener("input",()=>{const d=h.dataset.k;s[d]=Number(h.value),y.play("tick"),j()})}),n.addEventListener("click",()=>{y.play("switch"),p=!p,n.classList.toggle("is-on",p),n.textContent=p?"SAE 稀疏字典解耦：开启（<0.1% 激活）":"多义叠加态（对比原始黑盒激活）",j()}),t.querySelectorAll(".js-l12-pre").forEach(h=>{h.addEventListener("click",()=>{y.play("click"),p=!0,n.classList.add("is-on"),n.textContent="SAE 稀疏字典解耦：开启（<0.1% 激活）";const d=h.dataset.p;d==="audit"&&Object.assign(s,{rigor:95,safety:98,concise:40,antiHalluc:96}),d==="brief"&&Object.assign(s,{rigor:70,safety:75,concise:95,antiHalluc:88}),d==="raw"&&Object.assign(s,{rigor:18,safety:15,concise:25,antiHalluc:12}),t.querySelectorAll(".js-l12-s").forEach(L=>{L.value=String(s[L.dataset.k])}),j()})}),j(),()=>{}}export{tt as INTERACTIVE_LABS,st as getLabMeta,et as hasInteractiveLab,Q as mountInteractiveLab,lt as renderInteractiveLabMarkup};
