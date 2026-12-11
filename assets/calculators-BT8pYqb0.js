import{d as C,A as D,p as y}from"./portfolioApp-BsL5a2Ib.js";import"./index-eMzjFE3B.js";import"./ui-vendor-CiWM6K_3.js";import"./katex-vendor-BfG5m8Dv.js";import"./markdown-vendor-C2r7ciNc.js";const S=[{id:"7b",label:"7B",totalB:7.6,activeB:7.6,layers:32,heads:32,kvHeads:4,headDim:128,defaultAttn:"gqa"},{id:"14b",label:"14B",totalB:14.8,activeB:14.8,layers:48,heads:40,kvHeads:8,headDim:128,defaultAttn:"gqa"},{id:"32b",label:"32B",totalB:32.8,activeB:32.8,layers:64,heads:40,kvHeads:8,headDim:128,defaultAttn:"gqa"},{id:"70b",label:"70B",totalB:70.6,activeB:70.6,layers:80,heads:64,kvHeads:8,headDim:128,defaultAttn:"gqa"},{id:"671b",label:"671B-A37B",totalB:671,activeB:37,layers:61,heads:128,kvHeads:128,headDim:128,defaultAttn:"mla"}],F=[{id:"4090",label:"RTX 4090 · 24G",vramGB:24,bandwidthGBs:1008},{id:"m4max",label:"Mac M4 Max · 128G",vramGB:96,bandwidthGBs:546},{id:"a100",label:"A100 · 80G",vramGB:80,bandwidthGBs:2039},{id:"h100",label:"H100 · 80G",vramGB:80,bandwidthGBs:3350},{id:"b200",label:"B200 · 192G",vramGB:192,bandwidthGBs:8e3},{id:"8xh100",label:"8×H100 · 640G",vramGB:640,bandwidthGBs:26800}],A={bf16:{label:"BF16",bytesPerParam:2},fp8:{label:"FP8",bytesPerParam:1},nvfp4:{label:"NVFP4",bytesPerParam:.56},q4km:{label:"Q4_K_M",bytesPerParam:.6},iq4xs:{label:"IQ4_XS",bytesPerParam:.5}};function M(a){let d="14b",n="q4km",o="gqa",c=1,b=32,r=1,i="4090";a.innerHTML=`
    <div class="p-calc-grid">
      <div class="p-calc-controls">
        <div class="p-calc-field">
          <div class="p-calc-label">模型规模</div>
          <div class="p-calc-seg js-vram-model">
            ${S.map(t=>`<button type="button" class="p-calc-chip${t.id===d?" is-active":""}" data-val="${t.id}">${t.label}</button>`).join("")}
          </div>
        </div>

        <div class="p-calc-row2">
          <div class="p-calc-field">
            <div class="p-calc-label">权重精度</div>
            <div class="p-calc-seg js-vram-quant">
              ${Object.entries(A).map(([t,s])=>`<button type="button" class="p-calc-chip${t===n?" is-active":""}" data-val="${t}">${s.label}</button>`).join("")}
            </div>
          </div>
          <div class="p-calc-field">
            <div class="p-calc-label">注意力 & KV</div>
            <div class="p-calc-seg js-vram-attn">
              <button type="button" class="p-calc-chip" data-val="mha">MHA</button>
              <button type="button" class="p-calc-chip is-active" data-val="gqa">GQA</button>
              <button type="button" class="p-calc-chip" data-val="mla">MLA</button>
            </div>
          </div>
        </div>

        <div class="p-calc-row2">
          <div class="p-calc-field">
            <div class="p-calc-label">KV Cache 精度</div>
            <div class="p-calc-seg js-vram-kv">
              <button type="button" class="p-calc-chip" data-val="2">FP16</button>
              <button type="button" class="p-calc-chip is-active" data-val="1">FP8 / Q8</button>
              <button type="button" class="p-calc-chip" data-val="0.56">FP4</button>
            </div>
          </div>
          <div class="p-calc-field">
            <div class="p-calc-label">目标硬件</div>
            <div class="p-calc-seg js-vram-hw">
              ${F.map(t=>`<button type="button" class="p-calc-chip${t.id===i?" is-active":""}" data-val="${t.id}">${t.label}</button>`).join("")}
            </div>
          </div>
        </div>

        <div class="p-calc-row2">
          <label class="p-calc-slider-wrap">
            <div class="p-calc-label"><span>上下文长度</span><strong class="js-vram-ctx-val">32K</strong></div>
            <input class="p-calc-range js-vram-ctx" type="range" min="4" max="128" step="4" value="32" />
          </label>
          <label class="p-calc-slider-wrap">
            <div class="p-calc-label"><span>并发 Batch</span><strong class="js-vram-batch-val">1</strong></div>
            <input class="p-calc-range js-vram-batch" type="range" min="1" max="32" step="1" value="1" />
          </label>
        </div>
      </div>

      <div class="p-calc-output">
        <div class="p-calc-kpi-row">
          <div class="p-calc-kpi">
            <span>总显存需求</span>
            <strong class="js-vram-total">—</strong>
          </div>
          <div class="p-calc-kpi">
            <span>预估单路吐字</span>
            <strong class="js-vram-tps" style="color:#21ffc0;">—</strong>
          </div>
          <div class="p-calc-kpi">
            <span>硬件适配</span>
            <strong class="js-vram-fit">—</strong>
          </div>
        </div>

        <div class="p-calc-bar-wrap">
          <div class="p-calc-bar">
            <span class="p-calc-bar-seg is-w js-bar-w"></span>
            <span class="p-calc-bar-seg is-kv js-bar-kv"></span>
            <span class="p-calc-bar-seg is-act js-bar-act"></span>
          </div>
          <div class="p-calc-legend">
            <span><i style="background:#21ffc0"></i>权重 <b class="js-leg-w">—</b></span>
            <span><i style="background:#38bdf8"></i>KV Cache <b class="js-leg-kv">—</b></span>
            <span><i style="background:#a855f7"></i>激活/框架 <b class="js-leg-act">—</b></span>
          </div>
        </div>

        <div class="p-calc-insight js-vram-insight"></div>
      </div>
    </div>
  `;const l=(t,s)=>{a.querySelectorAll(`${t} .p-calc-chip`).forEach(v=>{v.classList.toggle("is-active",v.dataset.val===s)})},e=()=>{const t=S.find(w=>w.id===d),s=A[n],v=F.find(w=>w.id===i),u=t.totalB*s.bytesPerParam,$=t.activeB*s.bytesPerParam,m=b*1024;let p=0;o==="mla"?p=t.layers*576*c:o==="gqa"?p=2*t.layers*t.kvHeads*t.headDim*c:p=2*t.layers*t.heads*t.headDim*c;const j=p*m/1e9,k=j*r,h=Math.max(.8,.45+r*.12+u*.04),g=u+k+h,x=Math.max(g,.1);a.querySelector(".js-bar-w").style.width=`${u/x*100}%`,a.querySelector(".js-bar-kv").style.width=`${k/x*100}%`,a.querySelector(".js-bar-act").style.width=`${h/x*100}%`,a.querySelector(".js-leg-w").textContent=`${u.toFixed(1)} GB`,a.querySelector(".js-leg-kv").textContent=`${k.toFixed(1)} GB`,a.querySelector(".js-leg-act").textContent=`${h.toFixed(1)} GB`,a.querySelector(".js-vram-total").textContent=`${g.toFixed(1)} GB`;const B=$+j*.65,f=1+(r-1)*.08,G=Math.max(1,v.bandwidthGBs/Math.max(B,.5)*.72/f),T=G*r;a.querySelector(".js-vram-tps").textContent=`${G.toFixed(0)} tok/s`;const q=g<=v.vramGB,E=Math.ceil(g/v.vramGB),L=a.querySelector(".js-vram-fit");L.innerHTML=q?`<span style="white-space:nowrap;">✓ 可运行</span> <span style="white-space:nowrap;font-size:0.84em;opacity:0.86;">余 ${(v.vramGB-g).toFixed(1)}G</span>`:`<span style="white-space:nowrap;">超出显存</span> <span style="white-space:nowrap;font-size:0.84em;opacity:0.86;">需 ${E}×</span>`,L.style.color=q?"#21ffc0":"#f43f5e";const R=a.querySelector(".js-vram-insight"),H=r>1?` · 并发总吞吐约 ${T.toFixed(0)} tok/s`:"",K=t.activeB<t.totalB?`（MoE 仅激活 ${t.activeB}B 参数）`:"";R.textContent=q?`${v.label} 可流畅承载${K}${H}。`:`当前配置超出 ${v.label} 可用显存 ${(g-v.vramGB).toFixed(1)} GB，可尝试降至 NVFP4 / Q4_K_M、FP4 KV 或开启 MLA / 多卡张量并行。`};a.querySelector(".js-vram-model")?.addEventListener("click",t=>{const s=t.target.closest(".p-calc-chip");if(!s?.dataset.val)return;y.play("tick"),d=s.dataset.val,o=S.find(u=>u.id===d).defaultAttn,l(".js-vram-model",d),l(".js-vram-attn",o),e()}),a.querySelector(".js-vram-quant")?.addEventListener("click",t=>{const s=t.target.closest(".p-calc-chip");s?.dataset.val&&(y.play("tick"),n=s.dataset.val,l(".js-vram-quant",n),e())}),a.querySelector(".js-vram-attn")?.addEventListener("click",t=>{const s=t.target.closest(".p-calc-chip");s?.dataset.val&&(y.play("tick"),o=s.dataset.val,l(".js-vram-attn",o),e())}),a.querySelector(".js-vram-kv")?.addEventListener("click",t=>{const s=t.target.closest(".p-calc-chip");s?.dataset.val&&(y.play("tick"),c=Number(s.dataset.val),l(".js-vram-kv",s.dataset.val),e())}),a.querySelector(".js-vram-hw")?.addEventListener("click",t=>{const s=t.target.closest(".p-calc-chip");s?.dataset.val&&(y.play("tick"),i=s.dataset.val,l(".js-vram-hw",i),e())}),a.querySelector(".js-vram-ctx")?.addEventListener("input",t=>{b=Number(t.target.value),a.querySelector(".js-vram-ctx-val").textContent=`${b}K`,e()}),a.querySelector(".js-vram-batch")?.addEventListener("input",t=>{r=Number(t.target.value),a.querySelector(".js-vram-batch-val").textContent=String(r),e()}),e()}function P(a,d){let n=14,o="dora",c=16,b="all";a.innerHTML=`
    <div class="p-calc-grid">
      <div class="p-calc-controls">
        <div class="p-calc-row2">
          <div class="p-calc-field">
            <div class="p-calc-label">基座规模</div>
            <div class="p-calc-seg js-peft-size">
              <button type="button" class="p-calc-chip" data-val="7">7B</button>
              <button type="button" class="p-calc-chip is-active" data-val="14">14B</button>
              <button type="button" class="p-calc-chip" data-val="32">32B</button>
              <button type="button" class="p-calc-chip" data-val="70">70B</button>
            </div>
          </div>
          <div class="p-calc-field">
            <div class="p-calc-label">微调方法</div>
            <div class="p-calc-seg js-peft-method">
              <button type="button" class="p-calc-chip" data-val="full">全参 BF16</button>
              <button type="button" class="p-calc-chip" data-val="lora">LoRA</button>
              <button type="button" class="p-calc-chip" data-val="qlora">QLoRA</button>
              <button type="button" class="p-calc-chip is-active" data-val="dora">QLoRA+DoRA</button>
            </div>
          </div>
        </div>

        <div class="p-calc-row2">
          <div class="p-calc-field">
            <div class="p-calc-label">低秩 Rank (r)</div>
            <div class="p-calc-seg js-peft-rank">
              <button type="button" class="p-calc-chip" data-val="8">8</button>
              <button type="button" class="p-calc-chip is-active" data-val="16">16</button>
              <button type="button" class="p-calc-chip" data-val="32">32</button>
              <button type="button" class="p-calc-chip" data-val="64">64</button>
              <button type="button" class="p-calc-chip" data-val="128">128</button>
            </div>
          </div>
          <div class="p-calc-field">
            <div class="p-calc-label">目标线性层</div>
            <div class="p-calc-seg js-peft-target">
              <button type="button" class="p-calc-chip" data-val="qv">仅 Q/V</button>
              <button type="button" class="p-calc-chip is-active" data-val="all">all-linear</button>
            </div>
          </div>
        </div>

        <div class="p-calc-code-box">
          <div class="p-calc-code-head">
            <span>PEFT 配置代码</span>
            <button type="button" class="p-calc-copy-btn js-peft-copy">复制配置</button>
          </div>
          <pre class="p-calc-pre"><code class="js-peft-code"></code></pre>
        </div>
      </div>

      <div class="p-calc-output">
        <div class="p-calc-kpi-row">
          <div class="p-calc-kpi">
            <span>预计训练显存</span>
            <strong class="js-peft-vram" style="color:#a855f7;">—</strong>
          </div>
          <div class="p-calc-kpi">
            <span>可训练参数占比</span>
            <strong class="js-peft-pct">—</strong>
          </div>
          <div class="p-calc-kpi">
            <span>推荐显卡</span>
            <strong class="js-peft-gpu" style="color:#21ffc0;">—</strong>
          </div>
        </div>

        <div class="p-calc-breakdown js-peft-breakdown"></div>
      </div>
    </div>
  `;let r="";const i=(e,t)=>{a.querySelectorAll(`${e} .p-calc-chip`).forEach(s=>{s.classList.toggle("is-active",s.dataset.val===t)})},l=()=>{const e=o==="full",t=o==="qlora"||o==="dora",s=o==="dora",u=e?n:n*(b==="all"?.0046:.0012)*(c/16)*Math.pow(7/n,.22),$=u/n*100,m=n*(t?.56:2),p=e?0:u*2,j=u*2,k=u*(t?6:12),h=(2.2+n*.14)*(s?1.08:1),g=m+p+j+k+h,x=g<=22?"单张 RTX 4090 (24G)":g<=44?"单张 A6000 / L40S (48G)":g<=76?"单张 A100 / H100 (80G)":`约 ${Math.ceil(g/72)}× 80G 节点`;a.querySelector(".js-peft-vram").textContent=`${g.toFixed(1)} GB`,a.querySelector(".js-peft-pct").textContent=e?"100%":`${$.toFixed(2)}% (${(u*1e3).toFixed(0)}M)`,a.querySelector(".js-peft-gpu").textContent=x,a.querySelector(".js-peft-breakdown").innerHTML=`
      <div class="p-calc-stat-item"><span>基座权重</span><b>${m.toFixed(1)} GB</b></div>
      <div class="p-calc-stat-item"><span>优化器状态</span><b>${k.toFixed(1)} GB</b></div>
      <div class="p-calc-stat-item"><span>梯度张量</span><b>${j.toFixed(1)} GB</b></div>
      <div class="p-calc-stat-item"><span>激活与余量</span><b>${h.toFixed(1)} GB</b></div>
    `;const B=b==="all"?'"all-linear"':'["q_proj", "v_proj"]';e?r=`# 全参 BF16 微调建议开启 FSDP / DeepSpeed ZeRO-3 + Gradient Checkpointing
training_args = dict(
    bf16=True,
    gradient_checkpointing=True,
    optim="adamw_torch_fused",
    learning_rate=2e-5,
)`:r=`${t?`bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True,
    bnb_4bit_compute_dtype=torch.bfloat16,
)
`:""}peft_config = LoraConfig(
    r=${c},
    lora_alpha=${c*2},
    lora_dropout=0.05,
    use_dora=${s?"True":"False"},
    use_rslora=${c>=32||s?"True":"False"},
    target_modules=${B},
    task_type="CAUSAL_LM",
)`,a.querySelector(".js-peft-code").textContent=r};a.querySelector(".js-peft-size")?.addEventListener("click",e=>{const t=e.target.closest(".p-calc-chip");t?.dataset.val&&(y.play("tick"),n=Number(t.dataset.val),i(".js-peft-size",t.dataset.val),l())}),a.querySelector(".js-peft-method")?.addEventListener("click",e=>{const t=e.target.closest(".p-calc-chip");t?.dataset.val&&(y.play("tick"),o=t.dataset.val,i(".js-peft-method",o),l())}),a.querySelector(".js-peft-rank")?.addEventListener("click",e=>{const t=e.target.closest(".p-calc-chip");t?.dataset.val&&(y.play("tick"),c=Number(t.dataset.val),i(".js-peft-rank",t.dataset.val),l())}),a.querySelector(".js-peft-target")?.addEventListener("click",e=>{const t=e.target.closest(".p-calc-chip");t?.dataset.val&&(y.play("tick"),b=t.dataset.val,i(".js-peft-target",b),l())}),a.querySelector(".js-peft-copy")?.addEventListener("click",()=>{y.play("click"),navigator.clipboard?.writeText(r).catch(()=>{}),d("已复制微调配置代码")}),l()}function _(a){let d=92,n=10;a.innerHTML=`
    <div class="p-calc-grid">
      <div class="p-calc-controls">
        <label class="p-calc-slider-wrap">
          <div class="p-calc-label"><span>单步独立成功率 p</span><strong class="js-pk-p-val">92.0%</strong></div>
          <input class="p-calc-range js-pk-p" type="range" min="55" max="99.5" step="0.5" value="92" />
        </label>
        <label class="p-calc-slider-wrap">
          <div class="p-calc-label"><span>串联步数 / 连续次数 k</span><strong class="js-pk-k-val">10</strong></div>
          <input class="p-calc-range js-pk-k" type="range" min="1" max="30" step="1" value="10" />
        </label>

        <div class="p-calc-kpi-row">
          <div class="p-calc-kpi">
            <span>pass@k（探索上限）</span>
            <strong class="js-pk-at" style="color:#21ffc0;">—</strong>
          </div>
          <div class="p-calc-kpi">
            <span>pass^k（全对稳定性）</span>
            <strong class="js-pk-pow" style="color:#f97316;">—</strong>
          </div>
          <div class="p-calc-kpi">
            <span>达 90% 稳态需单步 p</span>
            <strong class="js-pk-req">—</strong>
          </div>
        </div>
      </div>

      <div class="p-calc-output">
        <svg class="p-calc-svg js-pk-svg" viewBox="0 0 520 190" role="img" aria-label="pass@k 与 pass^k 曲线对比"></svg>
        <div class="p-calc-legend">
          <span><i style="background:#21ffc0"></i>pass@k = 1 − (1−p)^k</span>
          <span><i style="background:#f97316"></i>pass^k = p^k</span>
        </div>
      </div>
    </div>
  `;const o=()=>{const c=d/100,b=1-Math.pow(1-c,n),r=Math.pow(c,n),i=Math.pow(.9,1/n);a.querySelector(".js-pk-p-val").textContent=`${d.toFixed(1)}%`,a.querySelector(".js-pk-k-val").textContent=String(n),a.querySelector(".js-pk-at").textContent=`${(b*100).toFixed(1)}%`,a.querySelector(".js-pk-pow").textContent=`${(r*100).toFixed(1)}%`,a.querySelector(".js-pk-req").textContent=`≥ ${(i*100).toFixed(2)}%`;const l=36,e=16,t=14,s=26,v=520-l-e,u=190-t-s,$=30,m=f=>l+(f-1)/($-1)*v,p=f=>t+(1-f)*u,j=[],k=[];for(let f=1;f<=$;f++)j.push(`${m(f).toFixed(1)},${p(1-Math.pow(1-c,f)).toFixed(1)}`),k.push(`${m(f).toFixed(1)},${p(Math.pow(c,f)).toFixed(1)}`);const h=m(n),g=p(b),x=p(r),B=a.querySelector(".js-pk-svg");B.innerHTML=`
      <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
        <line x1="${l}" y1="${p(1)}" x2="${l+v}" y2="${p(1)}" />
        <line x1="${l}" y1="${p(.5)}" x2="${l+v}" y2="${p(.5)}" stroke-dasharray="4 4" />
        <line x1="${l}" y1="${p(0)}" x2="${l+v}" y2="${p(0)}" />
      </g>
      <g fill="currentColor" fill-opacity="0.45" font-size="10" font-family="ui-monospace, monospace">
        <text x="4" y="${p(1)+4}">100%</text>
        <text x="10" y="${p(.5)+4}">50%</text>
        <text x="16" y="${p(0)+4}">0%</text>
        <text x="${m(1)-3}" y="182">1</text>
        <text x="${m(10)-6}" y="182">10</text>
        <text x="${m(20)-6}" y="182">20</text>
        <text x="${m(30)-8}" y="182">30</text>
      </g>
      <line x1="${h.toFixed(1)}" y1="${t}" x2="${h.toFixed(1)}" y2="${t+u}" stroke="#ffffff" stroke-opacity="0.28" stroke-dasharray="3 3" />
      <polyline fill="none" stroke="#21ffc0" stroke-width="2.4" stroke-linejoin="round" points="${j.join(" ")}" />
      <polyline fill="none" stroke="#f97316" stroke-width="2.4" stroke-linejoin="round" points="${k.join(" ")}" />
      <circle cx="${h.toFixed(1)}" cy="${g.toFixed(1)}" r="5" fill="#21ffc0" />
      <circle cx="${h.toFixed(1)}" cy="${x.toFixed(1)}" r="5" fill="#f97316" />
    `};a.querySelector(".js-pk-p")?.addEventListener("input",c=>{d=Number(c.target.value),o()}),a.querySelector(".js-pk-k")?.addEventListener("input",c=>{n=Number(c.target.value),o()}),o()}function O(a,d,n){const o=C(d);a.innerHTML=`
    <section class="p-calc-card" id="p-calc-anchor" style="--calc-accent:${o.accent}">
      <div class="p-calc-head">
        <div class="p-calc-head-left">
          <span class="p-calc-badge">◈ INTERACTIVE CALCULATOR</span>
          <h3 class="p-calc-title">${o.name}</h3>
        </div>
        <span class="p-calc-tagline">${o.tagline}</span>
      </div>
      <div class="p-calc-body js-calc-body"></div>
    </section>
  `;const c=a.querySelector(".js-calc-body");d==="vram"?M(c):d==="peft"?P(c,n):_(c)}function X(a,d,n,o){let c=d;a.innerHTML=`
    <div class="p-tools-head">
      <div>
        <div class="p-tools-eyebrow">CLAY · AI TOOLKIT</div>
        <h2 class="p-tools-title">AI 工程师计算台</h2>
      </div>
      <button class="p-badge-close js-p-tools-close" type="button" aria-label="关闭工具箱">×</button>
    </div>
    <div class="p-tools-tabs js-p-tools-tabs">
      ${D.map(i=>`<button type="button" class="p-tools-tab${i.id===c?" is-active":""}" data-tab="${i.id}" style="--tab-accent:${i.accent}">${i.shortName}</button>`).join("")}
    </div>
    <div class="p-tools-stage js-p-tools-stage"></div>
  `;const b=a.querySelector(".js-p-tools-stage"),r=i=>{c=i,a.querySelectorAll(".p-tools-tab").forEach(t=>{t.classList.toggle("is-active",t.dataset.tab===i)});const l=C(i);b.innerHTML=`<div class="p-calc-tagline" style="margin-bottom:14px;">${l.tagline}</div><div class="p-calc-body js-calc-body"></div>`;const e=b.querySelector(".js-calc-body");i==="vram"?M(e):i==="peft"?P(e,o):_(e)};a.querySelector(".js-p-tools-close")?.addEventListener("click",n),a.querySelector(".js-p-tools-tabs")?.addEventListener("click",i=>{const l=i.target.closest(".p-tools-tab");!l?.dataset.tab||l.dataset.tab===c||(y.play("switch"),r(l.dataset.tab))}),r(c)}export{O as mountSingleCalculator,X as mountToolboxModal};
