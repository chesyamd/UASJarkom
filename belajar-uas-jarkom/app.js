/* =========================================================
   APP — render materi (deck + reader), latihan, kuis
   ========================================================= */

const $  = (s,e=document)=>e.querySelector(s);
const $$ = (s,e=document)=>[...e.querySelectorAll(s)];
const LETTERS = "ABCDEF";

/* ------------------ tema ------------------ */
const themeBtn = $("#themeBtn");
(function initTheme(){
  const saved = localStorage.getItem("jarkom-theme");
  if(saved) document.documentElement.dataset.theme = saved;
  else if(matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark";
  else document.documentElement.dataset.theme = "light";
})();
themeBtn.onclick = ()=>{
  const cur = document.documentElement.dataset.theme;
  const nxt = cur === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nxt;
  localStorage.setItem("jarkom-theme", nxt);
};

/* ------------------ tabs ------------------ */
$$("#tabs .seg").forEach(b=>{
  b.onclick = ()=>{
    $$("#tabs .seg").forEach(x=>x.classList.remove("on"));
    b.classList.add("on");
    $$(".page").forEach(p=>p.classList.remove("on"));
    $("#page-"+b.dataset.page).classList.add("on");
    window.scrollTo({top:0, behavior:"smooth"});
  };
});

/* =========================================================
   1. MATERI — deck + reader
   ========================================================= */
const deck = $("#deck");
const reader = $("#reader");
const readerBody = $("#readerBody");
const readerTitle = $("#readerTitle");

MATERI.forEach((m,i)=>{
  const card = document.createElement("button");
  card.className = "pcard";
  card.style.setProperty("--ac", m.ac);
  card.style.animationDelay = (i*70)+"ms";
  card.innerHTML = `
    <div class="pcard-glow"></div>
    <div class="pcard-n">${m.n}</div>
    <div class="pcard-title">${m.title}</div>
    <div class="pcard-desc">${m.desc}</div>
    <div class="pcard-tags">${m.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <span class="pcard-hint">buka →</span>`;
  card.onclick = ()=> openReader(i);
  deck.appendChild(card);
});

let currentIdx = 0;

function openReader(i){
  currentIdx = i;
  const m = MATERI[i];
  document.documentElement.style.setProperty("--ac", m.ac);
  readerTitle.textContent = `${m.n} · ${m.title}`;

  // daftar isi singkat (judul bab) supaya bisa loncat langsung
  const toc = m.chapters.filter(ch=>ch.h).map((ch,k)=>`<a href="#ch-${k}" data-toc="${k}">${ch.h}</a>`).join("");

  let html = `<h2>${m.title}</h2><p class="sub">${m.desc}</p>`;
  if(toc) html += `<nav class="toc">${toc}</nav>`;

  let chNo = -1;
  m.chapters.forEach(ch=>{
    if(ch.h){ chNo++; html += `<h3 class="ch" id="ch-${chNo}">${ch.h}</h3>`; }
    if(ch.ps) ch.ps.forEach(p=> html += `<p>${p}</p>`);
    if(ch.code) html += `<pre class="codeblock"><code>${escapeHtml(ch.code)}</code></pre>`;
    if(ch.ps2) ch.ps2.forEach(p=> html += `<p>${p}</p>`);
    if(ch.table){
      html += `<div class="tablewrap"><table><thead><tr>`
           + ch.table.head.map(h=>`<th>${h}</th>`).join("")
           + `</tr></thead><tbody>`
           + ch.table.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")
           + `</tbody></table></div>`;
    }
    if(ch.quote) html += `<div class="quote">${ch.quote}</div>`;
    if(ch.callout) html += `<div class="callout"><b>${ch.callout.t}.</b> ${ch.callout.b}</div>`;
  });
  html += `<div class="endfoot">Selesai untuk pertemuan ini. Lanjut ke pertemuan berikutnya lewat tombol panah di kanan atas.</div>`;

  readerBody.innerHTML = html;

  // smooth scroll untuk daftar isi (tanpa mengubah hash URL)
  $$(".toc a", readerBody).forEach(a=>{
    a.onclick = (ev)=>{
      ev.preventDefault();
      const target = $("#ch-"+a.dataset.toc, readerBody);
      if(target) target.scrollIntoView({behavior:"smooth", block:"start"});
    };
  });

  deck.hidden = true;
  reader.hidden = false;
  window.scrollTo({top:0, behavior:"smooth"});
}

function escapeHtml(s){
  return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

$("#readerBack").onclick = ()=>{
  reader.hidden = true;
  deck.hidden = false;
  document.documentElement.style.setProperty("--ac","#0071e3");
  if(location.hash) history.replaceState(null,"",location.pathname+location.search);
  window.scrollTo({top:0, behavior:"smooth"});
};
$("#readerNext").onclick = ()=>{
  if(currentIdx < MATERI.length-1) openReader(currentIdx+1);
  else { reader.hidden = true; deck.hidden = false; if(location.hash) history.replaceState(null,"",location.pathname+location.search); }
};

/* deep link: index.html#p13 langsung membuka pertemuan 13 */
(function openFromHash(){
  const id = location.hash.replace("#","");
  const i = MATERI.findIndex(m=> m.id === id);
  if(i >= 0) openReader(i);
})();

/* =========================================================
   2. LATIHAN
   ========================================================= */
const latihanFilter = $("#latihanFilter");
const latihanList = $("#latihanList");
let latihanCat = 0;

const CATS = [0,9,10,11,12,13,14,15];
function catLabel(c){ return c===0 ? "Semua" : "T"+c; }

CATS.forEach(c=>{
  const b = document.createElement("button");
  b.className = "chip" + (c===0?" on":"");
  b.textContent = catLabel(c);
  b.onclick = ()=>{
    $$("#latihanFilter .chip").forEach(x=>x.classList.remove("on"));
    b.classList.add("on");
    latihanCat = c;
    renderLatihan();
  };
  latihanFilter.appendChild(b);
});

const TYPE_LABEL = { mcq:"Pilihan Ganda", multi:"Pilih Semua", num:"Isian Angka", parts:"Bertahap" };

function renderLatihan(){
  const items = LATIHAN.filter(x=> latihanCat===0 || x.t===latihanCat);
  latihanList.innerHTML = "";
  if(!items.length){
    latihanList.innerHTML = `<p class="mut">Belum ada soal untuk kategori ini.</p>`;
    return;
  }
  items.forEach((it,i)=>{
    const card = document.createElement("article");
    card.className = "qcard";
    card.style.animationDelay = (Math.min(i,12)*45)+"ms";

    const ac = MATERI.find(m=> m.id === "p"+it.t)?.ac || "#0071e3";
    card.style.setProperty("--ac", ac);

    let inner = `
      <div class="qcard-head">
        <div class="q-num">${String(i+1).padStart(2,"0")}</div>
        <div class="q-body">
          <span class="q-tag">T${it.t} · ${TYPE_LABEL[it.type]||"Soal"}</span>
          <div class="q-text">${it.q}</div>
        </div>
        <button class="q-toggle" aria-label="Buka jawaban">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
      </div>
      <div class="q-ans"><div class="q-ans-in"><div class="q-ans-pad">`;

    if(it.o && it.type!=="parts"){
      inner += it.o.map((o,j)=>`<div class="opt" style="cursor:default"><span class="box"></span><span class="opt-txt">${LETTERS[j]}. ${o}</span></div>`).join("");
      inner += `<div style="height:12px"></div>`;
    }

    inner += `<div class="q-answer"><b>Jawaban.</b> ${it.ans}</div>`;
    inner += `<div class="q-explain"><b>Pembahasan.</b> ${it.exp}</div>`;
    inner += `</div></div></div>`;

    card.innerHTML = inner;

    const head = $(".qcard-head", card);
    const toggle = $(".q-toggle", card);
    const toggleFn = ()=>{
      card.classList.toggle("open");
    };
    toggle.onclick = (e)=>{ e.stopPropagation(); toggleFn(); };
    head.style.cursor = "pointer";
    head.onclick = toggleFn;

    latihanList.appendChild(card);
  });
}
renderLatihan();

/* =========================================================
   3. KUIS
   ========================================================= */
const kuisStart  = $("#quizStart");
const kuisRun    = $("#quizRun");
const kuisResult = $("#quizResult");
const kuisFilter = $("#kuisFilter");
const quizBody   = $("#quizBody");
const progFill   = $("#progFill");
const quizPos    = $("#quizPos");
const sideGrid   = $("#sideGrid");
const sideCount  = $("#sideCount");
const sideStats  = $("#sideStats");
const quizRevealBtn = $("#quizRevealBtn");

let quizCat = 0;
let quizSet = [];
let qIdx = 0;
let qScore = 0;
let qResults = [];
/* status per soal: undefined = belum, {ok:true|false, revealed:bool, info} = sudah */
let qState = [];
let quizStartAt = 0;
let quizElapsed = 0;
let qOpenedAt = Date.now();

const KCATS = [0,9,10,11,12,13,14,15];
KCATS.forEach(c=>{
  const b = document.createElement("button");
  b.className = "chip" + (c===0?" on":"");
  b.textContent = catLabel(c);
  b.onclick = ()=>{
    $$("#kuisFilter .chip").forEach(x=>x.classList.remove("on"));
    b.classList.add("on");
    quizCat = c;
    updateQuizCount();
  };
  kuisFilter.appendChild(b);
});

function updateQuizCount(){
  const n = KUIS.filter(q=> quizCat===0 || q.t===quizCat).length;
  $("#quizCount").textContent = `${n} soal tersedia untuk cakupan ini.`;
}
updateQuizCount();

function startQuiz(list){
  const useShuffle = $("#quizShuffle").checked;
  quizSet = list ? [...list] : KUIS.filter(q=> quizCat===0 || q.t===quizCat);
  if(useShuffle) shuffle(quizSet);
  qIdx = 0; qScore = 0; qResults = [];
  qState = new Array(quizSet.length).fill(undefined);
  quizStartAt = Date.now(); quizElapsed = 0;
  kuisStart.hidden = true;
  kuisResult.hidden = true;
  kuisRun.hidden = false;
  renderQuestion();
  buildSide();
  window.scrollTo({top:0, behavior:"smooth"});
}

$("#quizBegin").onclick = ()=> startQuiz(null);

function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

/* --- panel navigasi soal (kanan) --- */
function buildSide(){
  sideGrid.innerHTML = "";
  quizSet.forEach((q,i)=>{
    const b = document.createElement("button");
    b.className = "side-btn";
    b.type = "button";
    b.textContent = i+1;
    b.title = `Soal ${i+1} · T${q.t}`;
    b.dataset.i = i;
    b.onclick = ()=> gotoQuestion(i);
    sideGrid.appendChild(b);
  });
  paintSide();
}

function paintSide(){
  const st = qState;
  let done = 0, okc = 0;
  $$("#sideGrid .side-btn").forEach((b,i)=>{
    b.classList.toggle("cur", i===qIdx);
    b.classList.remove("done","ok","bad");
    const s = st[i];
    if(s){
      done++;
      if(s.ok) okc++;
      b.classList.add(s.ok ? "ok" : "bad");
      b.classList.add("done");
    }
  });
  sideCount.textContent = `${done} / ${quizSet.length}`;
  const pct = done ? Math.round(okc/done*100) : 0;
  sideStats.innerHTML = done
    ? `Sudah dikerjakan <b>${done}</b> dari <b>${quizSet.length}</b> soal · benar <b>${okc}</b> (${pct}%)<span class="side-note">Klik nomor untuk loncat ke soal itu.</span>`
    : `<span class="side-note">Belum ada soal yang dikerjakan. Klik nomor mana pun untuk loncat.</span>`;
}

function gotoQuestion(i){
  if(i<0 || i>=quizSet.length) return;
  qIdx = i;
  renderQuestion();
  paintSide();
  window.scrollTo({top:0, behavior:"smooth"});
}

/* keyboard: 1–9 pilih opsi, Enter = periksa jawaban / lanjut ke soal berikutnya */
document.addEventListener("keydown", e=>{
  if(kuisRun.hidden) return;
  const tag = (e.target.tagName || "").toLowerCase();
  const isInput = tag === "input" || tag === "textarea";
  const opts = $$("#opts .opt");
  if(/^[1-9]$/.test(e.key) && opts.length && !isInput && !opts.some(b=>b.disabled)){
    const btn = opts[+e.key - 1];
    if(!btn) return;
    btn.click();
    return;
  }
  if(e.key === "Enter"){
    if(isInput) return; // input sudah punya handler sendiri
    const buttons = $$("#afterRow button");
    const nxt = buttons[buttons.length - 1];
    // kalau masih belum dijawab: Enter = tombol periksa (Periksa / Cocokkan)
    const submit = buttons.find(b=> b.id !== "nextQBtn" && !b.disabled);
    if(submit){ submit.click(); return; }
    if(nxt) nxt.click();
  }
  /* panah kiri/kanan: pindah soal */
  if(e.key === "ArrowLeft" && !isInput) gotoQuestion(qIdx-1);
  if(e.key === "ArrowRight" && !isInput) gotoQuestion(qIdx+1);
});

/* --- render soal --- */
function renderQuestion(){
  const q = quizSet[qIdx];
  qOpenedAt = Date.now();
  quizPos.textContent = `Soal ${qIdx+1} / ${quizSet.length}`;
  progFill.style.width = ((qIdx)/quizSet.length*100)+"%";
  quizRevealBtn.disabled = !!qState[qIdx];

  let html = "";
  if(q.hots) html += `<span class="q-hint">🔥 HOTS · ${q.topic||""}</span>`;
  else if(q.topic) html += `<span class="q-hint" style="color:var(--ink-3)">${q.topic}</span>`;

  if(q.sc) html += `<div class="q-scenario">${q.sc.replace(/\n/g,"<br>")}</div>`;
  html += `<div class="q-prompt">${q.q}</div>`;

  if(q.type==="mcq" || q.type==="multi"){
    const items = q.o.map((o,i)=>({o,i}));
    if(q.type==="mcq" || q.type==="multi") shuffle(items);
    html += `<div class="opts" id="opts">`
      + items.map(({o,i})=>`
        <button class="opt ${q.type==="multi"?"multi":""}" data-i="${i}">
          <span class="box">${checkSvg()}</span>
          <span class="opt-txt">${o}</span>
        </button>`).join("")
      + `</div>
      <div class="verdict" id="verdict" hidden></div>
      <div class="row" id="afterRow" hidden></div>`;
    quizBody.innerHTML = html;

    const opts = $$("#opts .opt");
    const isMulti = q.type === "multi";
    // pilih dulu (MCQ: satu pilihan, multi: toggle), lalu tekan tombol periksa
    let chosen = new Set();
    opts.forEach(btn=>{
      btn.onclick = ()=>{
        const i = +btn.dataset.i;
        if(isMulti){
          if(chosen.has(i)){ chosen.delete(i); btn.classList.remove("sel"); }
          else { chosen.add(i); btn.classList.add("sel"); }
        } else {
          chosen.clear();
          opts.forEach(b=>b.classList.remove("sel"));
          chosen.add(i); btn.classList.add("sel");
        }
        const sub = $("#checkBtn");
        if(sub) sub.disabled = chosen.size === 0;
      };
    });
    const row = $("#afterRow");
    const submit = document.createElement("button");
    submit.className = "btn primary";
    submit.id = "checkBtn";
    submit.textContent = isMulti ? "Cocokkan jawaban" : "Periksa jawaban";
    submit.disabled = true;
    submit.onclick = ()=>{
      opts.forEach(b=>b.disabled = true);
      submit.disabled = true;
      if(isMulti){
        const correctSet = new Set(q.ansIdx || correctIndices(q));
        // tandai
        opts.forEach(b=>{
          const i = +b.dataset.i;
          if(correctSet.has(i)) b.classList.add("correct");
          else if(chosen.has(i)) b.classList.add("wrong");
        });
        // skor: benar semua = 1, salah pilih mengurangi
        let hit = 0, miss = 0, extra = 0;
        correctSet.forEach(i=> chosen.has(i) ? hit++ : miss++);
        chosen.forEach(i=>{ if(!correctSet.has(i)) extra++; });
        const perfect = hit === correctSet.size && extra === 0;
        judge(q, perfect, {hit, miss, extra, total:correctSet.size});
      } else {
        const picked = [...chosen][0];
        const correctIdx = findMcqAnswer(q);
        opts.forEach(b=>{
          const i = +b.dataset.i;
          if(i === correctIdx) b.classList.add("correct");
          else if(i === picked) b.classList.add("wrong");
        });
        judge(q, picked === correctIdx, {picked});
      }
    };
    row.appendChild(submit);
    row.hidden = false;
  }
  else if(q.type==="num"){
    html += `<div class="input-row">
        <input class="num-input" id="numIn" inputmode="decimal" placeholder="angka" autocomplete="off">
      </div>
      <div class="verdict" id="verdict" hidden></div>
      <div class="row" id="afterRow">
        <button class="btn primary" id="numSubmit">Periksa</button>
      </div>`;
    quizBody.innerHTML = html;
    const inp = $("#numIn");
    $("#numSubmit").onclick = ()=>{
      const raw = inp.value.replace(",",".").trim();
      const val = parseFloat(raw);
      const ok = Math.abs(val - q.ans) < 0.011;
      inp.classList.add(ok ? "ok" : "no");
      inp.disabled = true;
      $("#numSubmit").disabled = true;
      judge(q, ok, {given: raw});
    };
    inp.addEventListener("keydown", e=>{ if(e.key==="Enter") $("#numSubmit").click(); });
    setTimeout(()=>inp.focus(), 60);
  }
  else if(q.type==="parts"){
    html += `<div class="parts" id="parts">`
      + q.parts.map((p,i)=>`
        <div class="part">
          <label>${p.l}</label>
          <input class="num-input" data-i="${i}" inputmode="decimal" placeholder="…" autocomplete="off">
        </div>`).join("")
      + `</div>
      <div class="verdict" id="verdict" hidden></div>
      <div class="row" id="afterRow">
        <button class="btn primary" id="partsSubmit">Periksa</button>
      </div>`;
    quizBody.innerHTML = html;
    $("#partsSubmit").onclick = ()=>{
      const ins = $$("#parts .num-input");
      let hit = 0;
      ins.forEach((inp,i)=>{
        const val = parseFloat(inp.value.replace(",",".").trim());
        const ok = Math.abs(val - q.parts[i].ans) < 0.011;
        inp.classList.add(ok ? "ok" : "no");
        inp.disabled = true;
        if(ok) hit++;
      });
      $("#partsSubmit").disabled = true;
      judge(q, hit === q.parts.length, {hit, total:q.parts.length, perPart:q.parts});
    };
    setTimeout(()=>{ const f=$("#parts .num-input"); if(f) f.focus(); }, 60);
  }

  // soal yang sudah dikerjakan -> tampilkan hasilnya lagi
  const prev = qState[qIdx];
  if(prev) restoreAnswered(q, prev);
}

/* pulihkan tampilan soal yang sudah dijawab (saat loncat balik) */
function restoreAnswered(q, prev){
  const opts = $$("#opts .opt");
  opts.forEach(b=>{
    b.disabled = true;
    const i = +b.dataset.i;
    if(q.type==="mcq"){
      if(i === findMcqAnswer(q)) b.classList.add("correct");
      else if(prev.info && prev.info.picked === i) b.classList.add("wrong");
    }
    if(q.type==="multi" && (q.ansIdx||[]).includes(i)) b.classList.add("correct");
  });
  if(q.type==="num"){
    const inp = $("#numIn");
    if(inp){ inp.disabled = true; inp.classList.add(prev.ok ? "ok" : "no"); }
    const s = $("#numSubmit"); if(s) s.disabled = true;
  }
  if(q.type==="parts"){
    $$("#parts .num-input").forEach(inp=>{
      inp.disabled = true;
      inp.classList.add(prev.ok ? "ok" : "no");
    });
    const s = $("#partsSubmit"); if(s) s.disabled = true;
  }
  showVerdict(q, prev.ok, prev.info, prev.revealed);
}

function checkSvg(){
  return `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`;
}
function findMcqAnswer(q){
  if(Array.isArray(q.ansIdx)) return q.ansIdx[0];
  if(q.ansIdx!==undefined) return q.ansIdx;
  return 0;
}
function correctIndices(q){
  return q.ansIdx || [];
}

/* tombol "Cek jawaban" — buka jawaban tanpa mengerjakan (nilai 0) */
quizRevealBtn.onclick = ()=>{
  const q = quizSet[qIdx];
  if(qState[qIdx]) return;
  const opts = $$("#opts .opt");
  opts.forEach(b=>{
    b.disabled = true;
    if(q.type==="mcq" && +b.dataset.i === findMcqAnswer(q)) b.classList.add("correct");
    if(q.type==="multi" && (q.ansIdx||[]).includes(+b.dataset.i)) b.classList.add("correct");
  });
  if(q.type==="num"){
    const inp = $("#numIn");
    if(inp){ inp.disabled = true; inp.classList.add("no"); }
  }
  if(q.type==="parts"){
    $$("#parts .num-input").forEach(inp=>{ inp.disabled = true; inp.classList.add("no"); });
  }
  const sub = $("#numSubmit") || $("#partsSubmit");
  if(sub) sub.disabled = true;
  judge(q, false, null, true);
};

function judge(q, full, info, revealed){
  const spent = Date.now() - qOpenedAt;
  qState[qIdx] = {ok: full, info: info||null, revealed: !!revealed, ms: spent};
  if(full) qScore++;
  qResults.push({q, ok: full, info: info||null, revealed: !!revealed, ms: spent, idx: qIdx});
  showVerdict(q, full, info, revealed);
  paintSide();
}

function showVerdict(q, ok, info, revealed){
  const v = $("#verdict");
  if(!v) return;
  quizRevealBtn.disabled = true;
  let txt = revealed
    ? `<b>Jawaban dibuka.</b> Soal ini tidak dihitung benar.`
    : `<b>${ok ? "Benar" : "Belum tepat"}.</b>`;
  if(info && info.hit!==undefined && q.type==="multi"){
    txt += ` Kamu cocok <b>${info.hit}/${info.total}</b>` + (info.extra? `, dan ada ${info.extra} pilihan salah yang ikut dipilih (mengurangi skor).` : ".");
  }
  if(info && q.type==="parts" && info.total){
    txt += ` ${info.hit}/${info.total} kotak benar.`;
  }
  txt += `<span class="ans-line"><span>Jawaban:</span> ${q.ans}</span>`;
  txt += `Pembahasan: ${q.exp}`;

  v.className = "verdict " + (ok?"ok":"no");
  v.innerHTML = txt;
  v.hidden = false;

  const row = $("#afterRow");
  row.hidden = false;
  // tombol "sudah ada hasil" — pastikan tidak dobel
  if(!$("#nextQBtn")){
    const next = document.createElement("button");
    next.className = "btn primary";
    next.id = "nextQBtn";
    next.textContent = (qIdx === quizSet.length-1) ? "Lihat hasil →" : "Soal berikutnya →";
    next.onclick = ()=>{
      if(qIdx >= quizSet.length-1){ finishQuiz(); }
      else gotoQuestion(qIdx+1);
    };
    row.appendChild(next);
    // pastikan tombol submit (jika ada) dinonaktifkan
    $$("#afterRow button").forEach(b=>{ if(b!==next) b.disabled = true; });
  }
}

/* --- rekap per materi --- */
function topicStats(){
  const byTopic = new Map();
  quizSet.forEach((q,i)=>{
    const key = q.t;
    if(!byTopic.has(key)) byTopic.set(key, {t:key, total:0, done:0, ok:0, ms:0});
    const o = byTopic.get(key);
    o.total++;
    const s = qState[i];
    if(s){ o.done++; if(s.ok) o.ok++; }
    o.ms += (s && s.ms) ? s.ms : 0;
  });
  return [...byTopic.values()].sort((a,b)=> a.t-b.t);
}

function fmtTime(ms){
  if(ms < 60000) return Math.round(ms/1000)+"s";
  const m = Math.floor(ms/60000), s = Math.round((ms%60000)/1000);
  return `${m}m ${s}s`;
}

function finishQuiz(){
  quizElapsed = Date.now() - quizStartAt;
  kuisRun.hidden = true;
  kuisResult.hidden = false;

  const total = quizSet.length;
  const doneN = qState.filter(Boolean).length;
  const pct = total ? Math.round(qScore/total*100) : 0;

  $("#resTitle").textContent = "Kuis selesai";
  $("#resScore").textContent = `${qScore}/${total}`;
  $("#resPct").textContent = `${pct}%`;

  const ring = $("#ringFg");
  ring.style.strokeDashoffset = 327 - (327*pct/100);
  ring.style.stroke = pct>=80 ? "var(--green)" : pct>=60 ? "var(--blue)" : "var(--red)";

  const notes = [
    "Ayo ulangi bagian yang belum tepat — baca lagi materi singkatnya.",
    "Sudah lumayan. Perbaiki bagian yang salah lalu uji ulang.",
    "Bagus. Pastikan kamu bisa menjelaskan alasannya, bukan hanya menjawab.",
    "Mantap. Kamu siap untuk ujian seperti ini."
  ];
  const ni = pct>=85?3 : pct>=70?2 : pct>=50?1 : 0;
  $("#resNote").textContent = notes[ni] + ` · durasi ${fmtTime(quizElapsed)} · ${doneN}/${total} soal dikerjakan`;

  /* per materi: persentase benar + durasi */
  const stats = topicStats();
  const tlist = $("#resTopics");
  tlist.innerHTML = "";
  const mat = t => (MATERI.find(m=>m.id === "p"+t)||{});
  stats.forEach(s=>{
    const pctT = s.done ? Math.round(s.ok/s.done*100) : 0;
    const col = pctT>=80 ? "var(--green)" : pctT>=60 ? "var(--blue)" : "var(--red)";
    const d = document.createElement("div");
    d.className = "res-topic";
    d.innerHTML = `<span class="rt-name">P${s.t}</span>
      <span class="rt-bar"><span class="rt-fill" style="width:${pctT}%;background:${col}"></span></span>
      <span class="rt-pct">${s.ok}/${s.done || s.total} · ${pctT}%</span>
      <span class="rt-time">${fmtTime(s.ms)}</span>`;
    tlist.appendChild(d);
  });

  /* saran: materi mana yang paling lemah */
  const pctOf = s => s.done ? Math.round(s.ok/s.done*100) : -1;
  const rated = stats.filter(s=> s.done>0);
  const weak = rated.filter(s=> pctOf(s) < 90)
    .sort((a,b)=> pctOf(a) - pctOf(b));
  const strong = rated.filter(s=> pctOf(s) >= 90)
    .sort((a,b)=> pctOf(b) - pctOf(a));
  const adv = $("#resAdvice");
  if(weak.length){
    const worst = weak[0];
    const m = mat(worst.t);
    let h = `<b>Perlu dipelajari lebih dalam:</b> <b>P${worst.t} — ${m.title||""}</b> (benar ${pctOf(worst)}%). `;
    h += `Baca ulang cerita ${m.n||("Pertemuan "+worst.t)}, lalu kerjakan lagi soal P${worst.t}.`;
    if(weak.length>1){
      h += `<ul>` + weak.slice(1,3).map(s=>
        `<li>P${s.t} — ${(mat(s.t).title)||""} · ${pctOf(s)}% benar</li>`
      ).join("") + `</ul>`;
    }
    if(strong.length){
      h += `<div style="margin-top:8px" class="adv-ok">Sudah kuat: ` +
        strong.slice(0,3).map(s=>`P${s.t} (${pctOf(s)}%)`).join(", ") + `.</div>`;
    }
    adv.innerHTML = h;
  } else if(rated.length){
    adv.innerHTML = `<b class="adv-ok">Semua materi ≥ 90% benar.</b> Pertahankan — coba ulangi dengan urutan acak untuk memastikan benar-benar paham.`;
  } else {
    adv.innerHTML = `<b>Belum ada soal yang dikerjakan.</b> Kerjakan sedikit lagi untuk melihat saran materi.`;
  }

  const wrong = qResults.filter(r=> !r.ok);
  const list = $("#resList");
  list.innerHTML = "";
  [...qResults].sort((a,b)=> a.idx-b.idx).forEach(r=>{
    const d = document.createElement("div");
    d.className = "res-item " + (r.ok ? "ok" : "no");
    d.innerHTML = `<span class="ic">${r.ok ? "✓" : "✕"}</span>
      <span class="rt"><b>${r.idx+1}. ${r.q.topic || ("Pertemuan "+r.q.t)}</b><br>${r.q.q.slice(0,110)}…</span>`;
    list.appendChild(d);
  });

  $("#quizWrongOnly").style.display = wrong.length ? "" : "none";
  $("#quizWrongOnly").onclick = ()=>{
    quizSet = wrong.map(r=>r.q);
    qIdx = 0; qScore = 0; qResults = [];
    qState = new Array(quizSet.length).fill(undefined);
    quizStartAt = Date.now();
    kuisResult.hidden = true;
    kuisRun.hidden = false;
    renderQuestion();
    buildSide();
  };
  $("#quizAgain").onclick = ()=> $("#quizBegin").click();
  window.scrollTo({top:0, behavior:"smooth"});
}

/* kecil: tombol ruang agar reader tidak menangkap klik ganda */
document.addEventListener("keydown", e=>{
  if(e.key === "Escape" && !reader.hidden){ $("#readerBack").click(); }
});
