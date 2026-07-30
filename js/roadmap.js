/* ============================================================
   ROADMAP DASHBOARD — logic riêng cho roadmap.html
   ============================================================ */
function esc(str){ return String(str==null?'':str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function pathLetter(p){ return (p && p.name ? p.name.trim().charAt(0) : "?").toUpperCase(); }
const ACCENT_POOL = ["var(--violet)", "var(--blue)", "var(--teal)", "var(--amber)"];
function accentFor(idx){ return ACCENT_POOL[idx % ACCENT_POOL.length]; }

/* ---------------- Tiến độ học (lưu ở trình duyệt) ---------------- */
const LESSON_PROGRESS_KEY = "kt_portfolio_lesson_progress_v1";
function pad2(n){ return String(n).padStart(2, "0"); }
function fmtDate(d){ return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`; }
function loadLessonProgress(){
  try { return JSON.parse(localStorage.getItem(LESSON_PROGRESS_KEY)) || {}; }
  catch(e){ return {}; }
}
function isLessonDone(id){ return !!loadLessonProgress()[id]; }
function setLessonDone(id, done){
  const p = loadLessonProgress();
  if(done) p[id] = fmtDate(new Date()); else delete p[id];
  localStorage.setItem(LESSON_PROGRESS_KEY, JSON.stringify(p));
}
function getCompletionDatesSet(){
  const p = loadLessonProgress();
  const set = new Set();
  Object.values(p).forEach(v=>{
    if(typeof v === "string" && v) set.add(v);
    else if(v) set.add(fmtDate(new Date())); // dữ liệu cũ dạng boolean -> coi như hôm nay
  });
  return set;
}
function computeStreak(datesSet){
  let streak = 0;
  const cursor = new Date();
  if(!datesSet.has(fmtDate(cursor))) cursor.setDate(cursor.getDate() - 1);
  while(datesSet.has(fmtDate(cursor))){
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/* ---------------- State ---------------- */
let data = DB.load();
let paths = data.learningPaths || [];
let currentPathId = null;
let currentPhaseIndex = null;
let currentLessonId = null;

function getCurrentPath(){ return paths.find(p=>p.id===currentPathId); }
function getCurrentIndex(){ return paths.indexOf(getCurrentPath()); }
function getCurrentAccent(){ return accentFor(Math.max(0, getCurrentIndex())); }
function getCurrentLessons(){
  const p = getCurrentPath();
  return p ? [...(p.lessons||[])].sort((a,b)=>(a.day||0)-(b.day||0)) : [];
}
function buildPhases(lessons){
  const phases = [];
  for(let i=0;i<5;i++){
    const start = i*20 + 1, end = start + 19;
    const list = lessons.filter(l=>l.day>=start && l.day<=end);
    const doneCount = list.filter(l=>isLessonDone(l.id)).length;
    phases.push({
      index: i+1, start, end, lessons: list,
      progressStatus: (list.length>0 && doneCount===list.length) ? "done" : "todo"
    });
  }
  return phases;
}
function getCurrentPhases(){ return buildPhases(getCurrentLessons()); }

/* ---------------- Sidebar: hồ sơ, streak, thống kê ---------------- */
function renderSidebarProfile(){
  const p = data.profile || {};
  const name = p.displayName || p.fullName || "Portfolio";
  document.title = `Lộ trình học 100 ngày — ${name}`;
  document.getElementById("rmName").textContent = name;
  document.getElementById("rmMobileName").textContent = name;
  document.getElementById("rmRole").textContent = p.role || "";
}

function renderStreakWidget(){
  const datesSet = getCompletionDatesSet();
  const streak = computeStreak(datesSet);
  document.getElementById("rmStreakCount").textContent = `${streak} ngày`;
  document.getElementById("rmStreakSub").textContent = streak > 0
    ? "Cố gắng duy trì nhé!"
    : "Hoàn thành 1 bài học hôm nay để bắt đầu chuỗi ngày học.";

  const today = new Date();
  const dow = (today.getDay() + 6) % 7; // 0 = Thứ 2
  const monday = new Date(today); monday.setDate(today.getDate() - dow);
  const labels = ["T2","T3","T4","T5","T6","T7","CN"];
  let html = "";
  for(let i=0;i<7;i++){
    const d = new Date(monday); d.setDate(monday.getDate() + i);
    const isToday = fmtDate(d) === fmtDate(today);
    const active = datesSet.has(fmtDate(d));
    html += `<div class="rm-week-day ${active ? "active":""} ${isToday ? "today":""}"><span>${labels[i]}</span></div>`;
  }
  document.getElementById("rmWeek").innerHTML = html;
}

function renderSidebarStats(){
  const progress = loadLessonProgress();
  document.getElementById("statDone").textContent = Object.keys(progress).length;
  const activePaths = paths.filter(p=>(p.lessons||[]).some(l=>isLessonDone(l.id))).length;
  document.getElementById("statActive").textContent = activePaths;
}

/* ---------------- Path cards ---------------- */
function renderPathCards(){
  document.getElementById("rmPathCards").innerHTML = paths.map((p, idx)=>{
    const lessons = p.lessons || [];
    const doneCount = lessons.filter(l=>isLessonDone(l.id)).length;
    const contentCount = lessons.length;
    const pct = Math.min(100, doneCount);
    const accent = accentFor(idx);
    return `
    <div class="rm-path-card ${p.id===currentPathId ? "active":""}" data-path="${esc(p.id)}" style="--accent:${accent}">
      <div class="rm-path-card-icon">${pathLetter(p)}</div>
      <h4>${esc(p.name)}</h4>
      <p>${esc(p.tagline)}</p>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <span class="rm-path-card-pct">${doneCount}/100 ngày hoàn thành${contentCount ? " · "+contentCount+" ngày đã có nội dung" : ""}</span>
      <div class="rm-path-card-cta">Tiếp tục học →</div>
    </div>`;
  }).join("") || `<p class="small-note">Chưa có lộ trình nào. Vào trang <a href="admin.html" style="color:var(--blue);">Quản trị</a> để thêm.</p>`;

  document.querySelectorAll(".rm-path-card").forEach(card=>{
    card.addEventListener("click", ()=> selectPath(card.dataset.path));
  });
}

function selectPath(id){
  currentPathId = id;
  currentPhaseIndex = null;
  currentLessonId = null;
  const url = new URL(location.href);
  url.searchParams.set("path", id);
  history.replaceState(null, "", url);
  renderPathCards();
  renderRoadmapPanel();
}

/* ---------------- Roadmap panel: stepper + day list + detail ---------------- */
function renderRoadmapPanel(){
  const p = getCurrentPath();
  const panel = document.getElementById("rmPanel");
  if(!p){
    document.getElementById("rmPanelTitle").textContent = "Chưa có lộ trình nào";
    document.getElementById("rmPanelIcon").textContent = "";
    document.getElementById("rmStepper").innerHTML = "";
    document.getElementById("rmDayList").innerHTML = "";
    document.getElementById("rmDetail").innerHTML = `<div class="rm-detail-empty">Vào trang <a href="admin.html">Quản trị</a> để thêm lộ trình học.</div>`;
    document.getElementById("rmDonutWrap").innerHTML = "";
    document.getElementById("rmLegend").innerHTML = "";
    return;
  }
  const accent = getCurrentAccent();
  panel.style.setProperty("--accent", accent);
  document.getElementById("rmPanelIcon").textContent = pathLetter(p);
  document.getElementById("rmPanelTitle").textContent = `${p.name} Roadmap`;

  const phases = getCurrentPhases();
  if(currentPhaseIndex === null || currentPhaseIndex >= phases.length){
    const firstTodo = phases.findIndex(ph=>ph.progressStatus==="todo");
    currentPhaseIndex = firstTodo === -1 ? phases.length - 1 : firstTodo;
  }
  renderStepper();
  renderDayList();
  renderDonut();
}

function renderStepper(){
  const phases = getCurrentPhases();
  const html = phases.map((ph,i)=>{
    const classes = ["rm-step"];
    if(ph.progressStatus === "done") classes.push("done");
    if(i === currentPhaseIndex) classes.push("active");
    const circle = ph.progressStatus === "done" ? "✓" : ph.index;
    const connector = i>0 ? `<div class="rm-step-connector ${phases[i-1].progressStatus==="done" ? "done":""}"></div>` : "";
    return `${connector}<div class="${classes.join(" ")}" data-phase="${i}">
      <div class="rm-step-circle">${circle}</div>
      <div class="rm-step-label">Giai đoạn ${ph.index}</div>
      <div class="rm-step-range">Ngày ${ph.start}-${ph.end}</div>
    </div>`;
  }).join("");
  const el = document.getElementById("rmStepper");
  el.innerHTML = html;
  el.querySelectorAll("[data-phase]").forEach(node=>{
    node.addEventListener("click", ()=>{
      currentPhaseIndex = +node.dataset.phase;
      currentLessonId = null;
      renderStepper();
      renderDayList();
    });
  });
}

function renderDayList(){
  const phases = getCurrentPhases();
  const phase = phases[currentPhaseIndex];
  const box = document.getElementById("rmDayList");
  if(!phase || phase.lessons.length === 0){
    box.innerHTML = `<div class="rm-day-empty">Chưa có bài học nào cho giai đoạn này.<br>Vào trang <a href="admin.html">Quản trị</a> để thêm nội dung.</div>`;
    renderDetailEmpty();
    return;
  }
  if(currentLessonId === null || !phase.lessons.some(l=>l.id===currentLessonId)){
    const firstTodo = phase.lessons.find(l=>!isLessonDone(l.id));
    currentLessonId = (firstTodo || phase.lessons[0]).id;
  }
  box.innerHTML = phase.lessons.map(l=>{
    const done = isLessonDone(l.id);
    const hasVideo = l.videoFile || l.videoUrl;
    const selected = l.id === currentLessonId;
    return `
    <div class="rm-day-row ${done ? "done":""} ${selected ? "selected":""}" data-lesson-row="${esc(l.id)}">
      <div class="rm-day-check">${done ? "✓" : String(l.day).padStart(2,"0")}</div>
      <div class="rm-day-main">
        <div class="rm-day-title">Ngày ${esc(l.day)}: ${esc(l.title)}</div>
      </div>
      <div class="rm-day-badge">${hasVideo ? "▶ Video" : "Lý thuyết"}</div>
    </div>`;
  }).join("");
  box.querySelectorAll("[data-lesson-row]").forEach(row=>{
    row.addEventListener("click", ()=>{
      currentLessonId = row.dataset.lessonRow;
      renderDayList();
    });
  });
  renderDetail();
}

function renderDetailEmpty(){
  document.getElementById("rmDetail").innerHTML = `<div class="rm-detail-empty">Chọn một ngày có nội dung để xem chi tiết.</div>`;
}

function renderDetail(){
  const lessons = getCurrentLessons();
  const l = lessons.find(x=>x.id===currentLessonId);
  const box = document.getElementById("rmDetail");
  if(!l){ renderDetailEmpty(); return; }
  const done = isLessonDone(l.id);
  box.innerHTML = `
    <div class="rm-detail-head">
      <h4>${esc(l.title)}</h4>
      <span class="rm-detail-badge ${done ? "done":"pending"}">${done ? "✓ Đã hoàn thành" : "● Đang học"}</span>
    </div>
    <div class="rm-detail-day">NGÀY ${esc(l.day)}</div>
    ${l.theory ? `<h5>LÝ THUYẾT</h5><p>${esc(l.theory)}</p>` : ""}
    ${l.practice ? `<h5>THỰC HÀNH</h5><p>${esc(l.practice)}</p>` : ""}
    ${l.videoFile ? `<h5>VIDEO BÀI GIẢNG</h5><video controls preload="metadata" data-lesson-video="${esc(l.id)}" src="${esc(l.videoFile)}"></video>`
      : (l.videoUrl ? `<a class="btn btn-outline btn-sm" href="${esc(l.videoUrl)}" target="_blank" rel="noopener">▶ Xem video bài giảng</a>` : "")}
    ${l.materialFile ? `<a class="btn btn-outline btn-sm" href="${esc(l.materialFile)}" download="${esc(l.materialFileName||"tai-lieu")}">Tải tài liệu${l.materialFileName ? " — "+esc(l.materialFileName) : ""}</a>` : ""}
    <button type="button" class="btn ${done ? "btn-outline" : "btn-primary"} rm-detail-done-btn" id="rmDoneBtn">
      ${done ? "✓ Đã hoàn thành — bấm để bỏ đánh dấu" : "✓ Đánh dấu hoàn thành"}
    </button>
  `;
  document.getElementById("rmDoneBtn").addEventListener("click", ()=>{
    setLessonDone(l.id, !done);
    afterProgressChange();
  });
  const video = box.querySelector("video[data-lesson-video]");
  if(video){
    video.addEventListener("ended", ()=>{
      if(!isLessonDone(l.id)){
        setLessonDone(l.id, true);
        afterProgressChange();
      }
    });
  }
}

function afterProgressChange(){
  renderPathCards();
  renderStepper();
  renderDayList();
  renderSidebarStats();
  renderStreakWidget();
  renderDonut();
}

/* ---------------- Donut tiến độ tổng thể ---------------- */
function renderDonut(){
  const p = getCurrentPath();
  const wrap = document.getElementById("rmDonutWrap");
  const legend = document.getElementById("rmLegend");
  if(!p){ wrap.innerHTML = ""; legend.innerHTML = ""; return; }
  const lessons = getCurrentLessons();
  const doneCount = lessons.filter(l=>isLessonDone(l.id)).length;
  const pct = Math.min(100, doneCount);
  const accent = getCurrentAccent();
  const r = 54, c = 2*Math.PI*r;
  const offset = c - (pct/100)*c;
  wrap.innerHTML = `
    <svg viewBox="0 0 140 140" width="150" height="150">
      <circle cx="70" cy="70" r="${r}" fill="none" stroke="var(--border)" stroke-width="12"/>
      <circle cx="70" cy="70" r="${r}" fill="none" stroke="${accent}" stroke-width="12"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
        transform="rotate(-90 70 70)" style="transition:stroke-dashoffset .6s ease;"/>
      <text x="70" y="66" text-anchor="middle" class="rm-donut-pct">${pct}%</text>
      <text x="70" y="86" text-anchor="middle" class="rm-donut-lbl">Hoàn thành</text>
    </svg>`;
  const remaining = 100 - doneCount;
  legend.innerHTML = `
    <div class="rm-legend-row"><span class="rm-legend-name"><span class="rm-legend-dot" style="background:${accent}"></span>Đã hoàn thành</span><span class="rm-legend-val">${doneCount} ngày</span></div>
    <div class="rm-legend-row"><span class="rm-legend-name"><span class="rm-legend-dot" style="background:var(--border-strong)"></span>Chưa học</span><span class="rm-legend-val">${remaining} ngày</span></div>
    <div class="rm-legend-total"><span>${esc(p.name)}</span><span>Tổng 100 ngày</span></div>
  `;
}

/* ---------------- Chia sẻ + sidebar mobile ---------------- */
function initShareButton(){
  const btn = document.getElementById("rmShareBtn");
  const original = btn.textContent;
  btn.addEventListener("click", async ()=>{
    const url = location.href;
    try{
      if(!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("no clipboard api");
      await navigator.clipboard.writeText(url);
      btn.textContent = "✓ Đã copy link!";
    }catch(e){
      window.prompt("Copy đường link lộ trình:", url);
      btn.textContent = original;
      return;
    }
    setTimeout(()=>{ btn.textContent = original; }, 1800);
  });
}

function initMobileSidebar(){
  const burger = document.getElementById("rmBurger");
  const sidebar = document.getElementById("rmSidebar");
  if(!burger) return;
  burger.addEventListener("click", ()=> sidebar.classList.toggle("open"));
  sidebar.querySelectorAll("a").forEach(a=> a.addEventListener("click", ()=> sidebar.classList.remove("open")));
}

/* ---------------- Init ---------------- */
(function init(){
  renderSidebarProfile();
  renderStreakWidget();
  renderSidebarStats();
  renderPathCards();

  const params = new URLSearchParams(location.search);
  const requested = params.get("path");
  currentPathId = (requested && paths.some(p=>p.id===requested)) ? requested : (paths[0] && paths[0].id) || null;
  renderRoadmapPanel();

  initShareButton();
  initMobileSidebar();
})();
