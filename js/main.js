/* ============================================================
   RENDER + INTERACTION LOGIC
   ============================================================ */
const ICONS = {
  db: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
  brain: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2a3.5 3.5 0 0 0-3.5 3.5V6a3 3 0 0 0-2 5.24V13a3 3 0 0 0 2 2.83V17a3.5 3.5 0 0 0 3.5 3.5"/><path d="M14.5 2A3.5 3.5 0 0 1 18 5.5V6a3 3 0 0 1 2 5.24V13a3 3 0 0 1-2 2.83V17a3.5 3.5 0 0 1-3.5 3.5"/><path d="M9.5 2v18.5M14.5 2v18.5"/></svg>',
  code2: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-12"/><path d="M7 8l-4 4 4 4"/><path d="M17 8l4 4-4 4"/></svg>',
  code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/></svg>',
  grad: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
  trophy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3a2 2 0 0 1-2 4M7 5H4a2 2 0 0 0 2 4"/></svg>',
  github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.78-1.34-1.78-1.1-.75.08-.73.08-.73 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1 .1-.79.42-1.32.77-1.62-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.98.36 1.94.68 2.86a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.22-1.25a2 2 0 0 1 2.11-.45c.92.32 1.88.55 2.86.68A2 2 0 0 1 22 16.92Z"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  school: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 7 10-5 10 5-10 5L2 7Z"/><path d="M6 9.5V15c0 1.5 2.5 3 6 3s6-1.5 6-3V9.5"/></svg>',
  major: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
  linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a2 2 0 1 1-4-.02 2 2 0 0 1 4 .02ZM7 8.48H3V21h4V8.48Zm6.32 0H9.35V21h3.94v-6.57c0-3.66 4.77-3.96 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.68-2.91V8.48Z"/></svg>',
  facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.7-1.6h1.5V3.2C15.9 3.1 14.9 3 13.8 3c-2.6 0-4.3 1.6-4.3 4.4v2.4H6.8V13h2.7v8h4Z"/></svg>',
  instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
  ext: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  send: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  spark: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2Z"/></svg>',
  play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15l13-7.5-13-7.5Z"/></svg>',
  arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
function icon(name){return ICONS[name] || '';}
function esc(str){ return String(str==null?'':str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

let data = DB.load();

/* ---------------- LOADER ---------------- */
(function runLoader(){
  const greetings = [
    `Xin chào, mình là ${data.profile.fullName}`,
    "Rất vui được gặp bạn tại đây.",
    "Đang chuẩn bị hồ sơ của mình..."
  ];
  const el = document.getElementById("loaderGreeting");
  const bar = document.getElementById("loaderBar");
  const cursor = '<span class="cursor"></span>';
  let gi = 0, ci = 0, deleting = false;

  function tick(){
    const full = greetings[gi];
    if(!deleting){
      ci++;
      el.innerHTML = full.slice(0, ci) + cursor;
      if(ci === full.length){
        deleting = gi < greetings.length - 1;
        if(!deleting) return; // giữ nguyên câu cuối
        setTimeout(tick, 900);
        return;
      }
    } else {
      ci--;
      el.innerHTML = full.slice(0, ci) + cursor;
      if(ci === 0){ deleting = false; gi++; }
    }
    setTimeout(tick, deleting ? 20 : 45);
  }
  tick();

  let p = 0;
  const progressTimer = setInterval(() => {
    p += Math.random() * 18 + 6;
    if(p >= 100){ p = 100; clearInterval(progressTimer); finish(); }
    bar.style.width = p + "%";
  }, 220);

  function finish(){
    setTimeout(() => {
      document.getElementById("loader").classList.add("hide");
      document.body.classList.remove("lock");
      initScrollReveal();
      animateBars();
    }, 400);
  }
  // an toàn: tự tắt loader tối đa sau 4.5s dù thế nào
  setTimeout(finish, 4500);
})();

/* ---------------- RENDER: PROFILE / HERO / NAV ---------------- */
function renderProfile(){
  const p = data.profile;
  document.title = `${p.displayName} — Portfolio`;
  document.getElementById("navName").textContent = p.displayName;
  document.getElementById("heroName").textContent = p.fullName;
  document.getElementById("heroRole").textContent = p.role;
  document.getElementById("heroTagline").textContent = p.tagline;
  const cvBtn = document.getElementById("cvBtn");
  if(p.cvFile){
    cvBtn.href = p.cvFile;
    cvBtn.setAttribute("download", p.cvFileName || `CV-${(p.fullName||'CV').replace(/\s+/g,'-')}.pdf`);
    cvBtn.removeAttribute("target");
  } else if(p.cvUrl && p.cvUrl !== "#"){
    cvBtn.href = p.cvUrl;
    cvBtn.setAttribute("target","_blank");
    cvBtn.removeAttribute("download");
  } else {
    cvBtn.href = "#";
    cvBtn.addEventListener("click", (e)=>{ e.preventDefault(); alert("CV chưa được tải lên. Vào trang Quản trị để thêm file CV (PDF)."); });
  }
  document.getElementById("footerText").textContent = `© 2026 ${p.fullName}. All rights reserved.`;

  [document.getElementById("loaderAvatar"), document.getElementById("heroAvatar")].forEach(img=>{
    if(p.avatar){ img.src = p.avatar; img.style.display=""; }
  });

  const socialIcons = {github:'github', linkedin:'linkedin', facebook:'facebook', instagram:'instagram'};
  let socialHtml = "";
  Object.entries(p.socials || {}).forEach(([k,url])=>{
    if(!url) return;
    socialHtml += `<a class="icon-btn" href="${esc(url)}" target="_blank" rel="noopener">${icon(socialIcons[k]||'ext')}</a>`;
  });
  socialHtml += `<a class="icon-btn" href="mailto:${esc(p.email)}">${icon('mail')}</a>`;
  document.getElementById("heroSocials").innerHTML = socialHtml;
  document.getElementById("footerSocials").innerHTML = socialHtml;

  document.getElementById("statStrip").innerHTML = (p.stats||[]).map(s=>`
    <div class="stat">
      <div class="icon">${icon(s.icon)}</div>
      <div><div class="num">${esc(s.value)}</div><div class="lbl">${esc(s.label)}</div></div>
    </div>`).join("");

  document.getElementById("infoList").innerHTML = `
    <div class="info-row"><div class="icon">${icon('major')}</div><div><div class="k">FULL NAME</div><div class="v">${esc(p.fullName)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('cal')}</div><div><div class="k">DATE OF BIRTH</div><div class="v">${esc(p.dob)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('pin')}</div><div><div class="k">LOCATION</div><div class="v">${esc(p.location)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('school')}</div><div><div class="k">EDUCATION</div><div class="v">${esc(p.school)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('major')}</div><div><div class="k">MAJOR</div><div class="v">${esc(p.major)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('mail')}</div><div><div class="k">EMAIL</div><div class="v">${esc(p.email)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('phone')}</div><div><div class="k">PHONE</div><div class="v">${esc(p.phone)}</div></div></div>`;

  document.getElementById("contactInfoList").innerHTML = `
    <div class="info-row"><div class="icon">${icon('mail')}</div><div><div class="k">EMAIL</div><div class="v">${esc(p.email)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('phone')}</div><div><div class="k">PHONE</div><div class="v">${esc(p.phone)}</div></div></div>
    <div class="info-row"><div class="icon">${icon('pin')}</div><div><div class="k">LOCATION</div><div class="v">${esc(p.location)}</div></div></div>`;
}

function renderPassions(){
  document.getElementById("passionGrid").innerHTML = (data.passions||[]).map(x=>`
    <div class="card passion-card"><div class="icon">${icon(x.icon)}</div><h4>${esc(x.title)}</h4><p>${esc(x.desc)}</p></div>
  `).join("");
}

function renderJourney(){
  document.getElementById("journeyTrack").innerHTML = (data.journey||[]).map(x=>`
    <div class="journey-item"><div class="period mono">${esc(x.period)}</div><h4>${esc(x.title)}</h4><p>${esc(x.desc)}</p></div>
  `).join("");
}

function animateBars(){
  document.querySelectorAll(".bar-fill[data-level]").forEach(el=>{
    setTimeout(()=>{ el.style.width = el.dataset.level + "%"; }, 200);
  });
}

/* ---------------- PROJECTS ---------------- */
let activeCat = "All";
function renderProjectFilters(){
  const cats = ["All", ...new Set((data.projects||[]).map(p=>p.category))];
  document.getElementById("filterRow").innerHTML = cats.map(c=>
    `<button class="chip ${c===activeCat?'active':''}" data-cat="${esc(c)}">${c==='All'?'Tất cả':esc(c)}</button>`
  ).join("");
  document.querySelectorAll(".chip").forEach(btn=>{
    btn.addEventListener("click", ()=>{ activeCat = btn.dataset.cat; renderProjectFilters(); renderProjects(); });
  });
}
function renderProjects(){
  let list = data.projects || [];
  if(activeCat !== "All") list = list.filter(p=>p.category===activeCat);
  list = [...list].sort((a,b)=> (b.date||"").localeCompare(a.date||""));
  if(list.length===0){
    document.getElementById("projectGrid").innerHTML = `<div class="empty-state">Chưa có dự án nào trong mục này. Vào trang <a href="admin.html" style="color:var(--blue);">Quản trị</a> để thêm dự án mới.</div>`;
    return;
  }
  document.getElementById("projectGrid").innerHTML = list.map(p=>{
    const feats = (p.features||[]).slice(0,3);
    return `
    <div class="card project-card">
      <div class="project-thumb">
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : `<span class="mono" style="font-size:12px;">NO PREVIEW</span>`}
        <span class="project-status ${p.status==='Hoàn thành'?'done':'progress'}">${esc(p.status||'')}</span>
      </div>
      <div class="project-body">
        <span class="project-cat">${esc(p.category)}</span>
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.desc)}</p>
        ${feats.length ? `<ul class="feature-list">${feats.map(f=>`<li>${icon('check')}<span>${esc(f)}</span></li>`).join("")}</ul>` : ""}
        <div class="tag-row">${(p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="project-footer">
          <button class="btn btn-outline btn-sm project-detail-btn" data-id="${esc(p.id)}">Xem chi tiết</button>
          <div class="project-links">
            ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener" title="Mã nguồn">${icon('github')}</a>`:''}
            ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener" title="Demo trực tiếp">${icon('ext')}</a>`:''}
            ${p.videoDemo ? `<a href="${esc(p.videoDemo)}" target="_blank" rel="noopener" title="Video demo">${icon('play')}</a>`:''}
          </div>
        </div>
      </div>
    </div>`;
  }).join("");

  document.querySelectorAll(".project-detail-btn").forEach(btn=>{
    btn.addEventListener("click", ()=> openProjectModal(btn.dataset.id));
  });
}

/* ---------------- PROJECT MODAL ---------------- */
function openProjectModal(id){
  const p = (data.projects||[]).find(x=>x.id===id);
  if(!p) return;
  const overlay = document.getElementById("projectModal");
  document.getElementById("modalCat").textContent = p.category;
  document.getElementById("modalStatus").textContent = p.status;
  document.getElementById("modalStatus").className = "project-status " + (p.status==='Hoàn thành' ? 'done':'progress');
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalFeatures").innerHTML = (p.features||[]).map(f=>`<li>${icon('check')}<span>${esc(f)}</span></li>`).join("") || `<li><span>Đang cập nhật danh sách tính năng...</span></li>`;
  document.getElementById("modalTags").innerHTML = (p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  const linksBox = document.getElementById("modalLinks");
  let linksHtml = "";
  if(p.github) linksHtml += `<a class="btn btn-outline btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">${icon('github')} Mã nguồn</a>`;
  if(p.demo) linksHtml += `<a class="btn btn-primary btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon('ext')} Xem demo</a>`;
  if(p.videoDemo) linksHtml += `<a class="btn btn-primary btn-sm" href="${esc(p.videoDemo)}" target="_blank" rel="noopener">${icon('play')} Video demo</a>`;
  linksBox.innerHTML = linksHtml || `<span class="small-note">Dự án chưa công khai link demo / mã nguồn.</span>`;
  overlay.classList.add("open");
  document.body.classList.add("modal-lock");
}
function closeProjectModal(){
  document.getElementById("projectModal").classList.remove("open");
  document.body.classList.remove("modal-lock");
}
function initProjectModal(){
  document.getElementById("modalCloseBtn").addEventListener("click", closeProjectModal);
  document.getElementById("projectModal").addEventListener("click", (e)=>{
    if(e.target.id === "projectModal") closeProjectModal();
  });
  document.addEventListener("keydown", (e)=>{ if(e.key==="Escape") closeProjectModal(); });
}

/* ---------------- LEARNING PATHS (Data Analyst / Data Engineer / Data Scientist) ---------------- */
function renderLearningPaths(){
  const paths = data.learningPaths || [];
  document.getElementById("pathGrid").innerHTML = paths.map(p=>{
    const count = (p.lessons||[]).length;
    const pct = Math.min(100, Math.round((count/100)*100));
    return `
    <div class="card path-card" data-path="${esc(p.id)}">
      <div class="path-icon">${icon(p.icon)}</div>
      <h4>${esc(p.name)}</h4>
      <p>${esc(p.tagline)}</p>
      <div class="path-progress">
        <div class="bar-track"><div class="bar-fill" data-level="${pct}"></div></div>
        <span class="mono">${count}/100 ngày</span>
      </div>
      <div class="path-cta">Xem lộ trình ${icon('arrow')}</div>
    </div>`;
  }).join("");
  document.querySelectorAll(".path-card").forEach(card=>{
    card.addEventListener("click", ()=> { window.location.href = `roadmap.html?path=${encodeURIComponent(card.dataset.path)}`; });
  });
  // các bar-fill mới thêm vào cần được kích hoạt animation
  setTimeout(animateBars, 50);
}

/* ---------------- BLOG ---------------- */
function renderBlog(){
  const posts = [...(data.blog||[])].sort((a,b)=> (b.date||"").localeCompare(a.date||""));
  document.getElementById("blogGrid").innerHTML = posts.map(b=>`
    <div class="card blog-card">
      <div class="date mono">${esc(b.date)}</div>
      <h4>${esc(b.title)}</h4>
      <p>${esc(b.excerpt)}</p>
    </div>
  `).join("") || `<p style="color:var(--muted);">Chưa có bài viết nào.</p>`;
}

/* ---------------- CONTACT FORM (gửi & nhận tin nhắn thật) ---------------- */
function initContactForm(){
  const form = document.getElementById("contactForm");
  const statusBox = document.getElementById("formStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");
  const [nameInput, emailInput, msgInput] = form.querySelectorAll("input,textarea");

  function setStatus(type, html){
    statusBox.className = "form-status " + type;
    statusBox.innerHTML = html;
  }

  form.addEventListener("submit", async (e)=>{
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();
    if(!name || !email || !message){
      setStatus("error", "Vui lòng điền đầy đủ họ tên, email và nội dung.");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.dataset.originalText = submitBtn.dataset.originalText || submitBtn.innerHTML;
    submitBtn.innerHTML = "Đang gửi...";

    // 1) Luôn lưu vào hộp thư nội bộ (localStorage) để admin xem trong trang Quản trị
    data.messages = data.messages || [];
    const entry = {
      id: Math.random().toString(36).slice(2,9),
      name, email, message,
      date: new Date().toISOString(),
      read: false
    };
    data.messages.unshift(entry);
    DB.save(data);

    const endpoint = (data.profile.formEndpoint||"").trim();
    let deliveredRemote = false;

    if(endpoint){
      try{
        const fd = new FormData();
        fd.append("name", name);
        fd.append("email", email);
        fd.append("message", message);
        fd.append("_subject", `[Portfolio] Tin nhắn mới từ ${name}`);
        const res = await fetch(endpoint, { method:"POST", body: fd, headers:{ "Accept":"application/json" } });
        deliveredRemote = res.ok;
      }catch(err){ deliveredRemote = false; }
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = submitBtn.dataset.originalText;

    if(deliveredRemote){
      setStatus("success", `${icon('check')} Cảm ơn <b>${esc(name)}</b>! Tin nhắn của bạn đã được gửi thành công, mình sẽ phản hồi sớm qua email <b>${esc(email)}</b>.`);
      form.reset();
    } else if(endpoint){
      setStatus("error", `Gửi trực tuyến thất bại (có thể do mất kết nối). Tin nhắn đã được lưu lại — bạn có thể <a href="mailto:${esc(data.profile.email)}?subject=${encodeURIComponent('Liên hệ từ '+name)}&body=${encodeURIComponent(message+'\\n\\n— '+name+' ('+email+')')}">gửi trực tiếp qua email</a> để chắc chắn mình nhận được.`);
    } else {
      setStatus("success", `${icon('check')} Đã ghi nhận tin nhắn của bạn! (Chủ trang chưa bật gửi email tự động — bạn có thể bấm nút bên dưới để gửi thẳng qua email cho chắc chắn.)<br><a class="btn btn-outline btn-sm" style="margin-top:10px;" href="mailto:${esc(data.profile.email)}?subject=${encodeURIComponent('Liên hệ từ '+name)}&body=${encodeURIComponent(message+'\\n\\n— '+name+' ('+email+')')}">${icon('mail')} Gửi qua email</a>`);
      form.reset();
    }
  });
}

/* ---------------- NAV / SCROLL / MISC ---------------- */
function initNav(){
  const links = document.querySelectorAll(".nav-links a");
  const sections = [...links].map(l=>document.querySelector(l.getAttribute("href")));
  window.addEventListener("scroll", ()=>{
    let idx = 0;
    sections.forEach((sec,i)=>{ if(sec && window.scrollY >= sec.offsetTop - 140) idx = i; });
    links.forEach(l=>l.classList.remove("active"));
    links[idx] && links[idx].classList.add("active");
  });
  document.getElementById("burgerBtn").addEventListener("click", ()=>{
    document.getElementById("navLinks").classList.toggle("open");
  });
  links.forEach(l=>l.addEventListener("click", ()=> document.getElementById("navLinks").classList.remove("open")));
}

function initScrollReveal(){
  document.querySelectorAll(".card, .stat-strip, .journey-item, .panel").forEach(el=>el.classList.add("reveal"));
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
}

/* ---------------- INIT ---------------- */
renderProfile();
renderPassions();
renderJourney();
renderProjectFilters();
renderProjects();
renderLearningPaths();
renderBlog();
initNav();
initContactForm();
initProjectModal();
