// ─── MATHEMATICAL & MECHANICAL FORMULAS (ISOLATED — ZERO MATH DRIFT) ───
const PI = Math.PI;

// 1. Kesme Hızı
function calcVc() {
  const D = parseFloat(document.getElementById('vc-d').value);
  const n = parseFloat(document.getElementById('vc-n').value);
  document.getElementById('vc-d-val').textContent = D + ' mm';
  document.getElementById('vc-n-val').textContent = n + ' rpm';
  document.getElementById('vc-result').textContent = ((PI * D * n) / 1000).toFixed(1);
}
document.getElementById('vc-d').addEventListener('input', calcVc);
document.getElementById('vc-n').addEventListener('input', calcVc);

// 2. Piston Kuvveti
const pistonMap = { "12":"6","16":"6","20":"8","25":"10","32":"12","40":"16","50":"20","63":"20","80":"25","100":"25" };
function calcPiston() {
  const D = parseFloat(document.getElementById('p-bore').value);
  const d = parseFloat(document.getElementById('p-rod').value);
  const bar = parseFloat(document.getElementById('p-bar').value);
  const unit = document.getElementById('p-unit').value;

  document.getElementById('p-bar-val').textContent = bar + ' Bar';

  const A_push = (PI * Math.pow(D/10, 2)) / 4;
  const A_pull = (PI * (Math.pow(D/10, 2) - Math.pow(d/10, 2))) / 4;

  let F_push_daN = A_push * bar;
  let F_pull_daN = A_pull * bar;

  let resPush, resPull, textUnit;
  if (unit === 'N') {
    resPush = (F_push_daN * 10).toFixed(0);
    resPull = (F_pull_daN * 10).toFixed(0);
    textUnit = ' N';
  } else if (unit === 'daN') {
    resPush = F_push_daN.toFixed(1);
    resPull = F_pull_daN.toFixed(1);
    textUnit = ' daN';
  } else {
    resPush = (F_push_daN * 1.0197).toFixed(1);
    resPull = (F_pull_daN * 1.0197).toFixed(1);
    textUnit = ' kgf';
  }

  document.getElementById('p-push').textContent = resPush + textUnit;
  document.getElementById('p-pull').textContent = resPull + textUnit;
}
document.getElementById('p-bore').addEventListener('change', (e) => {
  document.getElementById('p-rod').value = pistonMap[e.target.value] || "25";
  calcPiston();
});
document.getElementById('p-rod').addEventListener('change', calcPiston);
document.getElementById('p-bar').addEventListener('input', calcPiston);
document.getElementById('p-unit').addEventListener('change', calcPiston);

// 3. Helis Dişli
function calcHelis() {
  const m = parseFloat(document.getElementById('h-m').value);
  const z = parseFloat(document.getElementById('h-z').value);
  if (!m || !z || isNaN(m) || isNaN(z)) return;
  const cosB = Math.cos(19.528 * PI / 180);
  const d = (m * z) / cosB;
  const da = d + 2 * m;
  const c = d / 2 + 25 - m;
  document.getElementById('h-d').textContent  = d.toFixed(2) + ' mm';
  document.getElementById('h-da').textContent = da.toFixed(2) + ' mm';
  document.getElementById('h-c').textContent  = c.toFixed(2) + ' mm';
}
document.getElementById('h-m').addEventListener('input', calcHelis);
document.getElementById('h-z').addEventListener('input', calcHelis);

// 4. Motor Torku
function calcTork() {
  const P = parseFloat(document.getElementById('tork-p').value);
  const n = parseFloat(document.getElementById('tork-n').value);
  if (!P || !n || n === 0) return;
  document.getElementById('tork-result').textContent = ((P * 60) / (2 * PI * n)).toFixed(2);
}
document.getElementById('tork-p').addEventListener('input', calcTork);
document.getElementById('tork-n').addEventListener('input', calcTork);

// 5. Vidalı Mil
function calcVidali() {
  const P = parseFloat(document.getElementById('v-p').value);
  const n = parseFloat(document.getElementById('v-n').value);
  const h = parseFloat(document.getElementById('v-h').value);
  if (!P || !n || !h || n === 0 || h === 0) return;
  const T = (P * 60) / (2 * PI * n);
  const F = (T * 2 * PI * 0.90 * 1000) / (h * 9.81);
  const v = (h * n) / 1000;

  const speedUnit = currentLanguage === 'tr' ? ' m/dk' : ' m/min';
  const forceUnit = currentLanguage === 'tr' ? ' kg' : ' kg';

  document.getElementById('v-tork').textContent  = T.toFixed(2) + ' Nm';
  document.getElementById('v-force').textContent = F.toFixed(1) + forceUnit;
  document.getElementById('v-speed').textContent = v.toFixed(1) + speedUnit;
}
document.getElementById('v-p').addEventListener('input', calcVidali);
document.getElementById('v-n').addEventListener('input', calcVidali);
document.getElementById('v-h').addEventListener('input', calcVidali);

// 6. Triger Kayış / Senkron Kayış Hesabı
function calcTimingBelt() {
  const n1 = parseFloat(document.getElementById('tb-n1')?.value);
  const t = parseFloat(document.getElementById('tb-pitch')?.value);
  const z1 = parseFloat(document.getElementById('tb-z1')?.value);
  const z2 = parseFloat(document.getElementById('tb-z2')?.value);
  const C = parseFloat(document.getElementById('tb-c')?.value);

  if (![n1,t,z1,z2,C].every(Number.isFinite) || n1 <= 0 || t <= 0 || z1 <= 0 || z2 <= 0 || C <= 0) return;

  const d1 = z1 * t / PI;
  const d2 = z2 * t / PI;
  // AT profilinde yaklaşık dış çap: bölüm çapından profil payı düşülür.
  // Bu değer ön tasarım içindir; nihai ölçü üretici kasnak geometrisinden doğrulanmalıdır.
  const da1 = d1 - 0.185 * t;
  const da2 = d2 - 0.185 * t;
  const L = 2*C + (PI*(d1+d2))/2 + Math.pow(d2-d1,2)/(4*C);
  const ratio = z2 / z1;
  const n2 = n1 * z1 / z2;
  const travelPerRev = z1 * t;
  const travelPerMin = travelPerRev * n1;

  document.getElementById('tb-ratio').textContent = ratio.toFixed(3);
  document.getElementById('tb-n2').textContent = n2.toFixed(1) + ' rpm';
  document.getElementById('tb-turn-path').textContent = travelPerRev.toFixed(1) + ' mm';
  document.getElementById('tb-travel').textContent = travelPerMin.toFixed(0) + ' mm';
  document.getElementById('tb-d1').textContent = d1.toFixed(2) + ' mm';
  document.getElementById('tb-d2').textContent = d2.toFixed(2) + ' mm';
  document.getElementById('tb-da1').textContent = da1.toFixed(2) + ' mm';
  document.getElementById('tb-da2').textContent = da2.toFixed(2) + ' mm';
  document.getElementById('tb-length').textContent = L.toFixed(2) + ' mm';
}
['tb-n1','tb-pitch','tb-z1','tb-z2','tb-c'].forEach(id => {
  const el=document.getElementById(id);
  if(el) el.addEventListener(el.tagName==='SELECT'?'change':'input', calcTimingBelt);
});
calcTimingBelt();

// 7. Tolerans Analizi
let tolRows = [{u: 0.05, l: -0.05}, {u: 0.05, l: 0.00}, {u: 0.00, l: -0.03}];
function renderTolRows() {
  const container = document.getElementById('dynamic-tol-list');
  if (!container) return;

  const headerUpper = currentLanguage === 'tr' ? 'ÜST (Max)' : 'UPPER (Max)';
  const headerLower = currentLanguage === 'tr' ? 'ALT (Min)' : 'LOWER (Min)';
  const componentLabel = currentLanguage === 'tr' ? 'Parça' : 'Part';

  let html = `
    <div class="tol-row-head">
      <span></span>
      <span>${headerUpper}</span>
      <span>${headerLower}</span>
      <span></span>
    </div>
  `;
  tolRows.forEach((val, idx) => {
    html += `
      <div class="tol-row-item">
        <span class="input-label">${componentLabel} ${idx + 1}</span>
        <input type="number" value="${val.u}" step="0.01" oninput="updateTolRow(${idx}, 'u', this.value)" class="tool-input tol-cell-input" aria-label="${componentLabel} ${idx + 1} Upper Limit">
        <input type="number" value="${val.l}" step="0.01" oninput="updateTolRow(${idx}, 'l', this.value)" class="tool-input tol-cell-input" aria-label="${componentLabel} ${idx + 1} Lower Limit">
        <button onclick="removeTolRow(${idx})" class="tol-row-del" type="button" aria-label="${componentLabel} ${idx + 1}"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
      </div>
    `;
  });
  container.innerHTML = html;
  calcDynamicTol();
}
function updateTolRow(idx, type, val) {
  tolRows[idx][type] = parseFloat(val) || 0;
  calcDynamicTol();
}
function addTolRow() {
  tolRows.push({u: 0.01, l: -0.01});
  renderTolRows();
}
function removeTolRow(idx) {
  tolRows.splice(idx, 1);
  if(tolRows.length === 0) tolRows.push({u: 0, l: 0});
  renderTolRows();
}
function calcDynamicTol() {
  let wc = 0; let rssSq = 0;
  tolRows.forEach(t => {
    let t_eff = Math.abs(t.u - t.l) / 2;
    wc += t_eff;
    rssSq += (t_eff * t_eff);
  });
  document.getElementById('tol-wc').textContent = '± ' + wc.toFixed(3);
  document.getElementById('tol-rss').textContent = '± ' + Math.sqrt(rssSq).toFixed(3);
}

// 8. Monte Carlo Tolerans Simülasyonu
function mcRandom(seedObj){
  if(seedObj===null) return Math.random();
  seedObj.x = (1664525 * seedObj.x + 1013904223) >>> 0;
  return seedObj.x / 4294967296;
}
function mcNormal(rng){
  let u=0,v=0; while(u===0) u=rng(); while(v===0) v=rng();
  return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);
}
function runMonteCarlo(){
  if(!Array.isArray(tolRows) || !tolRows.length) return;
  const N=parseInt(document.getElementById('mc-samples').value,10)||50000;
  const target=Math.abs(parseFloat(document.getElementById('mc-target').value))||0.1;
  const dist=document.getElementById('mc-dist').value;
  const fixed=document.getElementById('mc-seed').value==='1';
  const seedObj=fixed?{x:0x4D555354}:null;
  const rng=()=>mcRandom(seedObj);
  const values=new Array(N); let sum=0, sum2=0, within=0;
  for(let i=0;i<N;i++){
    let stack=0;
    for(const t of tolRows){
      const center=(t.u+t.l)/2, half=Math.abs(t.u-t.l)/2;
      let d;
      if(dist==='normal3'){
        d=center + mcNormal(rng)*(half/3);
        d=Math.max(center-half,Math.min(center+half,d));
      } else { d=center + (rng()*2-1)*half; }
      stack+=d;
    }
    values[i]=stack; sum+=stack; sum2+=stack*stack; if(Math.abs(stack)<=target) within++;
  }
  const mean=sum/N; const variance=Math.max(0,sum2/N-mean*mean); const sigma=Math.sqrt(variance);
  const sorted=values.slice().sort((a,b)=>a-b); const q025=sorted[Math.floor((N-1)*0.025)]; const q975=sorted[Math.floor((N-1)*0.975)];
  document.getElementById('mc-mean').textContent=mean.toFixed(3);
  document.getElementById('mc-sigma').textContent=sigma.toFixed(3);
  document.getElementById('mc-p95').textContent='['+q025.toFixed(3)+' … '+q975.toFixed(3)+']';
  document.getElementById('mc-yield').textContent=(within/N*100).toFixed(2)+'%';
  document.getElementById('mc-component-count').textContent=tolRows.length;
  drawMonteCarlo(values,target);
}
function drawMonteCarlo(values,target){
  const c=document.getElementById('mc-canvas'); if(!c) return; const ctx=c.getContext('2d');
  const W=c.width,H=c.height; ctx.clearRect(0,0,W,H);
  const bins=42, min=Math.min(...values), max=Math.max(...values), span=(max-min)||1; const counts=new Array(bins).fill(0);
  values.forEach(v=>{let b=Math.floor((v-min)/span*bins); if(b>=bins)b=bins-1; counts[b]++;});
  const pad={l:42,r:16,t:18,b:34}, pw=W-pad.l-pad.r, ph=H-pad.t-pad.b, maxC=Math.max(...counts);
  ctx.strokeStyle='rgba(242,244,240,0.22)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(pad.l,pad.t); ctx.lineTo(pad.l,H-pad.b); ctx.lineTo(W-pad.r,H-pad.b); ctx.stroke();
  const barW=pw/bins; counts.forEach((n,i)=>{const bh=(n/maxC)*ph; ctx.fillStyle='#E85D22'; ctx.fillRect(pad.l+i*barW,H-pad.b-bh,Math.max(1,barW-1),bh);});
  const xTargetL=pad.l+(((-target)-min)/span)*pw, xTargetR=pad.l+(((target)-min)/span)*pw; ctx.fillStyle='rgba(74,222,128,0.14)'; ctx.fillRect(Math.max(pad.l,xTargetL),pad.t,Math.min(W-pad.r,xTargetR)-Math.max(pad.l,xTargetL),ph);
  ctx.strokeStyle='#4ADE80'; ctx.setLineDash([5,4]); [xTargetL,xTargetR].forEach(x=>{if(x>=pad.l&&x<=W-pad.r){ctx.beginPath();ctx.moveTo(x,pad.t);ctx.lineTo(x,H-pad.b);ctx.stroke();}}); ctx.setLineDash([]);
  ctx.fillStyle='#B0B7BF'; ctx.font='11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'; ctx.fillText(min.toFixed(3),pad.l,H-10); ctx.fillText(max.toFixed(3),W-pad.r-55,H-10); ctx.fillText('0',Math.max(pad.l,Math.min(W-pad.r-8,pad.l+((-min)/span)*pw)),H-10);
}
document.getElementById('btn-run-montecarlo').addEventListener('click',runMonteCarlo);
document.getElementById('mc-samples').addEventListener('change',runMonteCarlo);
document.getElementById('mc-dist').addEventListener('change',runMonteCarlo);
document.getElementById('mc-target').addEventListener('input',()=>{clearTimeout(window.mcTimer);window.mcTimer=setTimeout(runMonteCarlo,250);});
document.getElementById('mc-seed').addEventListener('change',runMonteCarlo);
runMonteCarlo();

// 9. Kiriş Sehim Analizi
function calcBeam() {
  const F = parseFloat(document.getElementById('beam-f').value);
  const L = parseFloat(document.getElementById('beam-l').value);
  const E_GPa = parseFloat(document.getElementById('beam-e').value);
  const I_cm4 = parseFloat(document.getElementById('beam-i').value);

  if (!F || !L || !E_GPa || !I_cm4) return;

  const E = E_GPa * 1000; // to N/mm² (MPa)
  const I = I_cm4 * 10000; // to mm⁴
  const delta = (F * Math.pow(L, 3)) / (48 * E * I);

  document.getElementById('beam-result').textContent = delta.toFixed(3);
}
document.getElementById('beam-f').addEventListener('input', calcBeam);
document.getElementById('beam-l').addEventListener('input', calcBeam);
document.getElementById('beam-e').addEventListener('change', calcBeam);
document.getElementById('beam-i').addEventListener('input', calcBeam);

// ─── TECHNICAL REPORT 2.0 ───
function escReport(v){return String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function activeReportPanel(){return document.querySelector('.tool-panel.active');}
function reportInputRows(panel){
  const rows=[];
  panel.querySelectorAll('.input-field').forEach(field=>{
    const label=(field.querySelector('label')?.textContent||'Value').replace(/\s+/g,' ').trim();
    const input=field.querySelector('input,select');
    let val='';
    if(input){
      if(input.tagName==='SELECT') val=input.options[input.selectedIndex]?.text||input.value;
      else if(input.type==='range') val=field.querySelector('.input-val')?.textContent||input.value;
      else val=input.value;
    } else val=field.querySelector('.input-val')?.textContent||'';
    if(label || val) rows.push({label,val});
  });
  return rows;
}
function reportResultRows(panel){
  const rows=[];
  const main=panel.querySelector('.result-box');
  if(main){
    const v=main.querySelector('.result-value')?.textContent||''; const u=main.querySelector('.result-unit')?.textContent||'';
    rows.push({label:currentLanguage==='tr'?'Ana Çıktı':'Primary Output',val:(v+' '+u).trim()});
  }
  panel.querySelectorAll('.result-card').forEach(card=>rows.push({label:card.querySelector('.result-card-label')?.textContent?.trim()||'Output',val:card.querySelector('.result-card-value')?.textContent?.trim()||''}));
  return rows;
}
function reportAssessment(panel,resultRows){
  const id=panel?.id||'';
  if(id==='t-tolerance-tool'){
    return currentLanguage==='tr'
      ? `<span class="ok">ÖN DEĞERLENDİRME:</span> Worst Case ve RSS sonuçları aynı tolerans zinciri üzerinden raporlanmıştır. WC tasarımın deterministik üst sınırını, RSS ise bağımsız sapmalar varsayımındaki istatistiksel davranışı gösterir.`
      : `<span class="ok">PRELIMINARY ASSESSMENT:</span> Worst Case and RSS are reported for the same tolerance chain. WC represents the deterministic upper bound; RSS represents statistical behavior under an independent-variation assumption.`;
  }
  if(id==='t-montecarlo'){
    const yieldText=document.getElementById('mc-yield')?.textContent||'';
    const y=parseFloat(yieldText);
    const cls=Number.isFinite(y)&&y>=99?'ok':'warn';
    return currentLanguage==='tr'
      ? `<span class="${cls}">MONTE CARLO DEĞERLENDİRMESİ:</span> Simülasyon sonucu hedef tolerans içindeki oran <strong>${escReport(yieldText)}</strong> olarak hesaplanmıştır. Bu sonuç simülasyon varsayımlarına bağlıdır; üretim kabiliyeti yerine geçmez.`
      : `<span class="${cls}">MONTE CARLO ASSESSMENT:</span> The simulated in-target rate is <strong>${escReport(yieldText)}</strong>. The result depends on the selected distribution and simulation assumptions; it is not a substitute for production capability data.`;
  }
  return currentLanguage==='tr'
    ? `<span class="ok">MÜHENDİSLİK NOTU:</span> Hesap sonucu konsept / ön tasarım doğrulaması amacıyla raporlanmıştır. Nihai tasarım kararı için uygun emniyet katsayıları, malzeme verileri, standartlar ve üretim doğrulaması ayrıca değerlendirilmelidir.`
    : `<span class="ok">ENGINEERING NOTE:</span> The result is reported for concept / preliminary design validation. Final design decisions require appropriate safety factors, material data, applicable standards and manufacturing validation.`;
}
function buildTechnicalReport(){
  const panel=activeReportPanel(); if(!panel) return null;
  const moduleName=panel.querySelector('.tool-panel-title')?.textContent?.trim()||'Engineering Calculation';
  const formula=panel.querySelector('.tool-panel-formula')?.textContent?.replace(/\s+/g,' ').trim()||'—';
  const inputs=reportInputRows(panel), results=reportResultRows(panel);
  const tol=(panel.id==='t-tolerance-tool' && Array.isArray(tolRows)) ? tolRows.slice() : [];
  const mc=(panel.id==='t-montecarlo') ? {
    samples:document.getElementById('mc-samples')?.value||'—',dist:document.getElementById('mc-dist')?.options[document.getElementById('mc-dist')?.selectedIndex]?.text||'—',target:document.getElementById('mc-target')?.value||'—',seed:document.getElementById('mc-seed')?.value==='1'?'Deterministic / fixed':'Random'
  } : null;
  const date=new Date(); const stamp=date.toLocaleString(currentLanguage==='tr'?'tr-TR':'en-US',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  const title=currentLanguage==='tr'?'MÜHENDİSLİK TEKNİK RAPORU':'ENGINEERING TECHNICAL REPORT';
  let html=`<div class="report2-meta">
    <div class="report2-meta-card"><small>${currentLanguage==='tr'?'MODÜL':'MODULE'}</small><strong>${escReport(moduleName)}</strong></div>
    <div class="report2-meta-card"><small>${currentLanguage==='tr'?'RAPOR TİPİ':'REPORT TYPE'}</small><strong>${title}</strong></div>
    <div class="report2-meta-card"><small>${currentLanguage==='tr'?'OLUŞTURMA ZAMANI':'GENERATED'}</small><strong>${escReport(stamp)}</strong></div>
  </div><div class="report2-grid">`;
  html+=`<section class="report2-section"><h4>${currentLanguage==='tr'?'1 / GİRDİLER':'1 / INPUTS'}</h4><table class="report2-table"><thead><tr><th>${currentLanguage==='tr'?'PARAMETRE':'PARAMETER'}</th><th>${currentLanguage==='tr'?'DEĞER':'VALUE'}</th></tr></thead><tbody>`;
  inputs.forEach(r=>html+=`<tr><td>${escReport(r.label)}</td><td>${escReport(r.val)}</td></tr>`);
  if(!inputs.length) html+=`<tr><td colspan="2">—</td></tr>`; html+='</tbody></table></section>';
  html+=`<section class="report2-section"><h4>${currentLanguage==='tr'?'2 / METODOLOJİ':'2 / METHODOLOGY'}</h4><p class="report2-assessment"><strong>${currentLanguage==='tr'?'Modül:':'Module:'}</strong> ${escReport(moduleName)}<br><strong>${currentLanguage==='tr'?'Formül:':'Formula:'}</strong> ${escReport(formula)}<br><br>${reportAssessment(panel,results)}</p></section>`;
  html+=`<section class="report2-section full"><h4>${currentLanguage==='tr'?'3 / SONUÇLAR':'3 / RESULTS'}</h4><div class="report2-result-grid">`;
  results.forEach(r=>html+=`<div class="report2-result"><small>${escReport(r.label)}</small><strong>${escReport(r.val)}</strong></div>`);
  html+='</div></section>';
  if(tol.length){ html+=`<section class="report2-section full"><h4>${currentLanguage==='tr'?'4 / TOLERANS ZİNCİRİ':'4 / TOLERANCE CHAIN'}</h4><table class="report2-table"><thead><tr><th>#</th><th>Upper</th><th>Lower</th><th>${currentLanguage==='tr'?'Nominal':'Nominal'}</th><th>Half Range</th></tr></thead><tbody>`; tol.forEach((r,i)=>{const nom=(Number(r.u)+Number(r.l))/2,half=Math.abs(Number(r.u)-Number(r.l))/2;html+=`<tr><td>${i+1}</td><td>${escReport(r.u)}</td><td>${escReport(r.l)}</td><td>${nom.toFixed(3)}</td><td>${half.toFixed(3)}</td></tr>`}); html+='</tbody></table></section>'; }
  if(mc){ html+=`<section class="report2-section full"><h4>${currentLanguage==='tr'?'4 / MONTE CARLO KONFİGÜRASYONU':'4 / MONTE CARLO CONFIGURATION'}</h4><table class="report2-table"><tbody><tr><td>${currentLanguage==='tr'?'Simülasyon':'Samples'}</td><td>${escReport(mc.samples)}</td></tr><tr><td>${currentLanguage==='tr'?'Dağılım':'Distribution'}</td><td>${escReport(mc.dist)}</td></tr><tr><td>${currentLanguage==='tr'?'Hedef tolerans':'Target tolerance'}</td><td>${escReport(mc.target)}</td></tr><tr><td>${currentLanguage==='tr'?'Rastgelelik':'Randomness'}</td><td>${escReport(mc.seed)}</td></tr></tbody></table></section>`; }
  html+=`<section class="report2-section full"><h4>${currentLanguage==='tr'?'5 / MÜHENDİSLİK DEĞERLENDİRMESİ':'5 / ENGINEERING ASSESSMENT'}</h4><p class="report2-assessment">${reportAssessment(panel,results)}</p><p class="report2-footer-note">${currentLanguage==='tr'?'Not: Bu rapor konsept / ön tasarım doğrulaması içindir. Nihai imalat kararı; ilgili standartlar, emniyet katsayıları, malzeme toleransları ve gerçek üretim ölçümleri ile doğrulanmalıdır.':'Note: This report is intended for concept / preliminary design validation. Final manufacturing decisions should be verified against applicable standards, safety factors, material tolerances and actual production measurements.'}</p></section></div>`;
  let text=`${title}\n==============================\nModule: ${moduleName}\nGenerated: ${stamp}\n\n[INPUT PARAMETERS]\n`;
  inputs.forEach(r=>text+=`- ${r.label}: ${r.val}\n`);
  text+=`\n[METHODOLOGY]\n- Formula: ${formula}\n\n[RESULTS]\n`; results.forEach(r=>text+=`- ${r.label}: ${r.val}\n`);
  if(tol.length){text+='\n[TOLERANCE CHAIN]\n';tol.forEach((r,i)=>{const nom=(Number(r.u)+Number(r.l))/2,half=Math.abs(Number(r.u)-Number(r.l))/2;text+=`- Item ${i+1}: Upper=${r.u}, Lower=${r.l}, Nominal=${nom.toFixed(3)}, Half Range=${half.toFixed(3)}\n`;})}
  if(mc){text+=`\n[MONTE CARLO CONFIGURATION]\n- Samples: ${mc.samples}\n- Distribution: ${mc.dist}\n- Target: ${mc.target}\n- Randomness: ${mc.seed}\n`;}
  text+=`\n[ENGINEERING ASSESSMENT]\n${panel.id==='t-montecarlo'?`Simulated in-target rate: ${document.getElementById('mc-yield')?.textContent||'—'}. Result depends on distribution and simulation assumptions.`:'Preliminary design-validation result; final manufacturing decisions require standards, safety factors and production validation.'}\n\n[DISCLAIMER]\nMustafa Üner Portfolio | mustafauner.com.tr\n`;
  return {html,text,moduleName};
}
function openTechnicalReport(){const r=buildTechnicalReport();if(!r)return;document.getElementById('report2-content').innerHTML=r.html;const m=document.getElementById('report2-modal');m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';m._reportText=r.text;m._reportName=r.moduleName;}
function closeTechnicalReport(){const m=document.getElementById('report2-modal');m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('btn-export-report').addEventListener('click',openTechnicalReport);
document.getElementById('report2-close').addEventListener('click',closeTechnicalReport);
document.getElementById('report2-modal').addEventListener('click',e=>{if(e.target.id==='report2-modal')closeTechnicalReport();});
document.getElementById('report2-copy').addEventListener('click',async()=>{const m=document.getElementById('report2-modal');try{await navigator.clipboard.writeText(m._reportText||'');}catch(e){const ta=document.createElement('textarea');ta.value=m._reportText||'';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();} const b=document.getElementById('report2-copy');const old=b.innerHTML;b.innerHTML=currentLanguage==='tr'?'<i class="fa-solid fa-check"></i><span>KOPYALANDI</span>':'<i class="fa-solid fa-check"></i><span>COPIED</span>';setTimeout(()=>b.innerHTML=old,1600);});
document.getElementById('report2-download').addEventListener('click',()=>{const m=document.getElementById('report2-modal');const blob=new Blob([m._reportText||''],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Mustafa_Uner_Technical_Report_'+(m._reportName||'Engineering').replace(/[^a-z0-9ğüşöçıİĞÜŞÖÇ -]/gi,'').trim().replace(/\s+/g,'_')+'.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),500);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('report2-modal').classList.contains('open'))closeTechnicalReport();});
