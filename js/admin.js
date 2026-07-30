/* ============================================================
   ADMIN LOGIC
   ============================================================ */
const PW_KEY = "kt_admin_pw";
let data = DB.load();

function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>t.classList.remove("show"), 2200);
}
function uid(){ return Math.random().toString(36).slice(2,9); }
function save(){
  try{
    DB.save(data);
    return true;
  }catch(e){
    toast("Không lưu được — dữ liệu (đặc biệt là video/tài liệu tải lên) đã vượt quá dung lượng lưu trữ của trình duyệt. Hãy xoá bớt file lớn hoặc dùng link ngoài (YouTube/Drive) thay vì tải file trực tiếp.");
    return false;
  }
}

/* ---------------- AUTH ---------------- */
(function auth(){
  const stored = localStorage.getItem(PW_KEY) || "admin123";
  const lock = document.getElementById("lockScreen");
  const shell = document.getElementById("adminShell");
  function tryLogin(){
    const v = document.getElementById("pwInput").value;
    if(v === stored){
      lock.style.display = "none";
      shell.style.display = "grid";
      initAdmin();
    } else {
      toast("Sai mật khẩu, vui lòng thử lại.");
    }
  }
  document.getElementById("pwSubmit").addEventListener("click", tryLogin);
  document.getElementById("pwInput").addEventListener("keydown", e=>{ if(e.key==="Enter") tryLogin(); });
})();

/* ---------------- TABS ---------------- */
function initTabs(){
  document.querySelectorAll(".admin-tab[data-tab]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".admin-tab[data-tab]").forEach(b=>b.classList.remove("active"));
      document.querySelectorAll(".admin-panel").forEach(p=>p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-"+btn.dataset.tab).classList.add("active");
    });
  });
}

/* ---------------- PROFILE ---------------- */
function fillProfileForm(){
  const p = data.profile;
  document.getElementById("p_fullName").value = p.fullName || "";
  document.getElementById("p_displayName").value = p.displayName || "";
  document.getElementById("p_role").value = p.role || "";
  document.getElementById("p_tagline").value = p.tagline || "";
  document.getElementById("p_dob").value = p.dob || "";
  document.getElementById("p_location").value = p.location || "";
  document.getElementById("p_school").value = p.school || "";
  document.getElementById("p_major").value = p.major || "";
  document.getElementById("p_email").value = p.email || "";
  document.getElementById("p_phone").value = p.phone || "";
  document.getElementById("p_cvUrl").value = p.cvUrl || "";
  document.getElementById("p_formEndpoint").value = p.formEndpoint || "";
  document.getElementById("p_github").value = (p.socials||{}).github || "";
  document.getElementById("p_linkedin").value = (p.socials||{}).linkedin || "";
  document.getElementById("p_facebook").value = (p.socials||{}).facebook || "";
  document.getElementById("p_instagram").value = (p.socials||{}).instagram || "";
  document.getElementById("avatarPreview").src = p.avatar || "";
  document.getElementById("p_cvUrl").value = (p.cvFile ? "" : p.cvUrl) || "";
  updateCvInfo();

  document.getElementById("statsFields").innerHTML = (p.stats||[]).map((s,i)=>`
    <div class="field"><label>${s.label}</label><input data-stat="${i}" value="${s.value}"></div>
  `).join("");

  document.getElementById("avatarFile").onchange = (e)=>{
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = ()=>{ data.profile.avatar = reader.result; document.getElementById("avatarPreview").src = reader.result; };
    reader.readAsDataURL(file);
  };

  document.getElementById("p_cvFile").onchange = (e)=>{
    const file = e.target.files[0]; if(!file) return;
    if(file.type !== "application/pdf"){ toast("Vui lòng chọn file định dạng PDF."); return; }
    if(file.size > 4*1024*1024){ toast("File PDF nên nhỏ hơn 4MB."); return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      data.profile.cvFile = reader.result;
      data.profile.cvFileName = file.name;
      save();
      updateCvInfo();
      toast("Đã tải lên CV. Nhớ bấm 'Lưu thay đổi' để chắc chắn lưu toàn bộ hồ sơ.");
    };
    reader.readAsDataURL(file);
  };
}
function updateCvInfo(){
  const p = data.profile;
  const info = document.getElementById("cvCurrentInfo");
  if(p.cvFile){
    info.innerHTML = `Đang dùng file: <b>${p.cvFileName||'CV.pdf'}</b> · <a href="#" id="removeCvBtn" style="color:#ff6b6b;">Xoá file này</a>`;
    document.getElementById("removeCvBtn").addEventListener("click", (e)=>{
      e.preventDefault();
      data.profile.cvFile = ""; data.profile.cvFileName = "";
      save(); updateCvInfo();
      toast("Đã xoá file CV đã tải lên.");
    });
  } else {
    info.textContent = "Chưa có file CV nào được tải lên — nút Download CV sẽ dùng link ở ô bên dưới (nếu có).";
  }
}
function saveProfile(){
  const p = data.profile;
  p.fullName = document.getElementById("p_fullName").value;
  p.displayName = document.getElementById("p_displayName").value;
  p.role = document.getElementById("p_role").value;
  p.tagline = document.getElementById("p_tagline").value;
  p.dob = document.getElementById("p_dob").value;
  p.location = document.getElementById("p_location").value;
  p.school = document.getElementById("p_school").value;
  p.major = document.getElementById("p_major").value;
  p.email = document.getElementById("p_email").value;
  p.phone = document.getElementById("p_phone").value;
  p.cvUrl = document.getElementById("p_cvUrl").value.trim();
  p.formEndpoint = document.getElementById("p_formEndpoint").value.trim();
  p.socials = {
    github: document.getElementById("p_github").value,
    linkedin: document.getElementById("p_linkedin").value,
    facebook: document.getElementById("p_facebook").value,
    instagram: document.getElementById("p_instagram").value
  };
  document.querySelectorAll("[data-stat]").forEach(inp=>{
    p.stats[+inp.dataset.stat].value = inp.value;
  });
  save();
  toast("Đã lưu hồ sơ cá nhân.");
}

/* ---------------- GENERIC LIST HELPERS ---------------- */
function confirmDelete(msg){ return confirm(msg || "Bạn có chắc muốn xoá mục này?"); }

/* ---------------- PROJECTS ---------------- */
let editingProjectId = null;
function projectFormHtml(p={}){
  return `
    <div style="padding:22px;">
      <div class="form-grid">
        <div class="field full"><label>Tên dự án</label><input id="pf_title" value="${p.title||''}"></div>
        <div class="field full"><label>Mô tả</label><textarea id="pf_desc">${p.desc||''}</textarea></div>
        <div class="field full"><label>Danh sách tính năng (mỗi dòng 1 tính năng)</label><textarea id="pf_features" style="min-height:140px;">${(p.features||[]).join('\n')}</textarea></div>
        <div class="field"><label>Danh mục (AI / Web / Security / Mobile / Data...)</label><input id="pf_category" value="${p.category||''}"></div>
        <div class="field"><label>Trạng thái</label>
          <select id="pf_status">
            <option ${p.status==='Đang phát triển'?'selected':''}>Đang phát triển</option>
            <option ${p.status==='Hoàn thành'?'selected':''}>Hoàn thành</option>
          </select>
        </div>
        <div class="field"><label>Ngày (YYYY-MM)</label><input id="pf_date" value="${p.date||''}"></div>
        <div class="field"><label>Tags (cách nhau bởi dấu phẩy)</label><input id="pf_tags" value="${(p.tags||[]).join(', ')}"></div>
        <div class="field"><label>Link GitHub</label><input id="pf_github" value="${p.github||''}"></div>
        <div class="field"><label>Link Demo</label><input id="pf_demo" value="${p.demo||''}"></div>
        <div class="field full"><label>Link Video Demo (YouTube/Drive...) — giúp dự án chuyên nghiệp hơn</label><input id="pf_videoDemo" value="${p.videoDemo||''}" placeholder="https://youtube.com/watch?v=..."></div>
        <div class="field full">
          <label>Ảnh xem trước dự án (thumbnail)</label>
          <div class="avatar-upload" style="align-items:flex-start;">
            <div class="avatar-preview" style="width:110px;height:70px;border-radius:8px;">
              <img id="pf_imagePreview" src="${p.image||''}" style="width:100%;height:100%;object-fit:cover;${p.image?'':'display:none;'}">
            </div>
            <div style="flex:1;">
              <input type="file" id="pf_imageFile" accept="image/*">
              <p class="small-note" style="margin:8px 0;">Ảnh sẽ lưu trực tiếp trong trình duyệt (base64). Nên dùng ảnh tỉ lệ ngang, dưới 1.5MB. Hoặc dán link ảnh có sẵn ở ô dưới (nếu tải file lên thì link sẽ bị bỏ qua).</p>
              <input id="pf_image" value="${p.image||''}" placeholder="https://... (không bắt buộc nếu đã tải ảnh)">
            </div>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:10px;">
        <button class="btn btn-primary btn-sm" id="pf_save">Lưu dự án</button>
        <button class="btn btn-outline btn-sm" id="pf_cancel">Huỷ</button>
      </div>
    </div>`;
}
function openProjectForm(p){
  editingProjectId = p ? p.id : null;
  const box = document.getElementById("projectForm");
  box.innerHTML = projectFormHtml(p||{});
  box.style.display = "block";
  document.getElementById("pf_imageFile").onchange = (e)=>{
    const file = e.target.files[0]; if(!file) return;
    if(file.size > 2*1024*1024){ toast("Ảnh nên nhỏ hơn 2MB."); return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      document.getElementById("pf_image").value = reader.result;
      const prev = document.getElementById("pf_imagePreview");
      prev.src = reader.result; prev.style.display = "";
    };
    reader.readAsDataURL(file);
  };
  document.getElementById("pf_save").addEventListener("click", ()=>{
    const obj = {
      id: editingProjectId || uid(),
      title: document.getElementById("pf_title").value.trim(),
      desc: document.getElementById("pf_desc").value.trim(),
      features: document.getElementById("pf_features").value.split("\n").map(f=>f.trim()).filter(Boolean),
      category: document.getElementById("pf_category").value.trim() || "Khác",
      status: document.getElementById("pf_status").value,
      date: document.getElementById("pf_date").value.trim(),
      tags: document.getElementById("pf_tags").value.split(",").map(t=>t.trim()).filter(Boolean),
      github: document.getElementById("pf_github").value.trim(),
      demo: document.getElementById("pf_demo").value.trim(),
      videoDemo: document.getElementById("pf_videoDemo").value.trim(),
      image: document.getElementById("pf_image").value.trim()
    };
    if(!obj.title){ toast("Vui lòng nhập tên dự án."); return; }
    const idx = data.projects.findIndex(x=>x.id===obj.id);
    if(idx>-1) data.projects[idx] = obj; else data.projects.unshift(obj);
    save(); box.style.display="none"; renderProjectList();
    toast("Đã lưu dự án. Trang chủ đã được cập nhật.");
  });
  document.getElementById("pf_cancel").addEventListener("click", ()=>{ box.style.display="none"; });
}
function renderProjectList(){
  document.getElementById("projectList").innerHTML = (data.projects||[]).map(p=>`
    <div class="list-item">
      <div><div><b>${p.title}</b></div><div class="meta">${p.category} · ${p.status} · ${p.date} · ${(p.features||[]).length} tính năng</div></div>
      <div class="actions">
        <button class="icon-action" data-edit="${p.id}">✎</button>
        <button class="icon-action danger" data-del="${p.id}">🗑</button>
      </div>
    </div>`).join("") || `<p class="small-note">Chưa có dự án nào. Bấm "+ Thêm dự án" để bắt đầu.</p>`;
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click", ()=>{
    openProjectForm(data.projects.find(x=>x.id===b.dataset.edit));
  }));
  document.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>{
    if(!confirmDelete()) return;
    data.projects = data.projects.filter(x=>x.id!==b.dataset.del);
    save(); renderProjectList(); toast("Đã xoá dự án.");
  }));
}

/* ---------------- LEARNING PATHS (Data Analyst / Data Engineer / Data Scientist) ---------------- */
let selectedPathId = null;
let editingLessonId = null;

function currentPath(){
  return (data.learningPaths||[]).find(x=>x.id===selectedPathId) || (data.learningPaths||[])[0];
}

function renderPathTabsAdmin(){
  const paths = data.learningPaths || [];
  if(!selectedPathId && paths.length) selectedPathId = paths[0].id;
  document.getElementById("pathTabRow").innerHTML = paths.map(p=>`
    <button class="chip path-chip ${p.id===selectedPathId?'active':''}" data-path="${p.id}">
      ${p.name} <span class="mono" style="opacity:.7;">(${(p.lessons||[]).length})</span>
    </button>`).join("");
  document.querySelectorAll(".path-chip").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      selectedPathId = btn.dataset.path;
      document.getElementById("lessonForm").style.display = "none";
      renderPathTabsAdmin();
      renderLessonListAdmin();
    });
  });
}

function lessonFormHtml(l={}){
  return `<div style="padding:22px;"><div class="form-grid">
    <div class="field"><label>Ngày thứ (1-100)</label><input type="number" min="1" max="100" id="lf_day" value="${l.day!=null?l.day:1}"></div>
    <div class="field full"><label>Tiêu đề bài giảng</label><input id="lf_title" value="${l.title||''}" placeholder="VD: SQL căn bản: SELECT, WHERE..."></div>
    <div class="field full"><label>Lý thuyết</label><textarea id="lf_theory" style="min-height:100px;">${l.theory||''}</textarea></div>
    <div class="field full"><label>Thực hành</label><textarea id="lf_practice" style="min-height:100px;">${l.practice||''}</textarea></div>

    <div class="field full">
      <label>Tải lên file video bài giảng (.mp4, .webm...)</label>
      <input type="file" id="lf_videoFileInput" accept="video/*">
      <p class="small-note" id="lf_videoFileInfo" style="margin:8px 0;">${l.videoFile ? `Đang dùng file: <b>${esc(l.videoFileName||'video.mp4')}</b> · <a href="#" id="lf_removeVideoFile" style="color:#ff6b6b;">Xoá file này</a>` : 'Chưa có file video nào được tải lên.'}</p>
      <p class="small-note" style="margin:0 0 12px;">Video sẽ được lưu trực tiếp trong trình duyệt (base64) — nên dùng file dưới 8MB vì dung lượng lưu trữ của trình duyệt có giới hạn. Với video dài/nặng, hãy dùng link ngoài (YouTube, Google Drive...) ở ô bên dưới thay vì tải file trực tiếp.</p>
      <label>Hoặc dán link video ngoài (không bắt buộc nếu đã tải file ở trên)</label>
      <input id="lf_video" value="${l.videoUrl||''}" placeholder="https://youtube.com/watch?v=...">
    </div>

    <div class="field full">
      <label>Tải lên file tài liệu bài học (PDF, Word, PowerPoint...)</label>
      <input type="file" id="lf_materialFileInput" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip">
      <p class="small-note" id="lf_materialFileInfo" style="margin:8px 0;">${l.materialFile ? `Đang dùng file: <b>${esc(l.materialFileName||'tai-lieu')}</b> · <a href="#" id="lf_removeMaterialFile" style="color:#ff6b6b;">Xoá file này</a>` : 'Chưa có tài liệu nào được tải lên.'}</p>
      <p class="small-note" style="margin:0;">Tài liệu nên dưới 5MB. File cũng được lưu trực tiếp trong trình duyệt (base64).</p>
    </div>
  </div>
  <div style="display:flex;gap:10px;"><button class="btn btn-primary btn-sm" id="lf_save">Lưu bài giảng</button><button class="btn btn-outline btn-sm" id="lf_cancel">Huỷ</button></div></div>`;
}
function openLessonForm(l){
  editingLessonId = l ? l.id : null;
  const box = document.getElementById("lessonForm");
  box.innerHTML = lessonFormHtml(l||{});
  box.style.display = "block";

  // giữ dữ liệu file đã tải lên (nếu có) qua các biến tạm, để không mất khi mở lại form
  let pendingVideoFile = l ? (l.videoFile || "") : "";
  let pendingVideoFileName = l ? (l.videoFileName || "") : "";
  let pendingMaterialFile = l ? (l.materialFile || "") : "";
  let pendingMaterialFileName = l ? (l.materialFileName || "") : "";

  function bindRemove(id, clearFn){
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener("click", (e)=>{ e.preventDefault(); clearFn(); });
  }

  document.getElementById("lf_videoFileInput").onchange = (e)=>{
    const file = e.target.files[0]; if(!file) return;
    if(file.size > 25*1024*1024){ toast("File video quá lớn (nên dưới 8MB, tối đa 25MB). Hãy dùng link ngoài thay thế."); e.target.value=""; return; }
    if(file.size > 8*1024*1024){ toast("File khá lớn — có thể khiến trình duyệt lưu dữ liệu chậm hoặc đầy bộ nhớ. Vẫn tiếp tục tải lên."); }
    const reader = new FileReader();
    reader.onload = ()=>{
      pendingVideoFile = reader.result; pendingVideoFileName = file.name;
      document.getElementById("lf_videoFileInfo").innerHTML = `Đang dùng file: <b>${esc(file.name)}</b> · <a href="#" id="lf_removeVideoFile" style="color:#ff6b6b;">Xoá file này</a>`;
      bindRemove("lf_removeVideoFile", ()=>{ pendingVideoFile=""; pendingVideoFileName=""; document.getElementById("lf_videoFileInfo").textContent="Chưa có file video nào được tải lên."; document.getElementById("lf_videoFileInput").value=""; });
    };
    reader.readAsDataURL(file);
  };
  document.getElementById("lf_materialFileInput").onchange = (e)=>{
    const file = e.target.files[0]; if(!file) return;
    if(file.size > 8*1024*1024){ toast("File tài liệu nên dưới 5MB (tối đa 8MB)."); e.target.value=""; return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      pendingMaterialFile = reader.result; pendingMaterialFileName = file.name;
      document.getElementById("lf_materialFileInfo").innerHTML = `Đang dùng file: <b>${esc(file.name)}</b> · <a href="#" id="lf_removeMaterialFile" style="color:#ff6b6b;">Xoá file này</a>`;
      bindRemove("lf_removeMaterialFile", ()=>{ pendingMaterialFile=""; pendingMaterialFileName=""; document.getElementById("lf_materialFileInfo").textContent="Chưa có tài liệu nào được tải lên."; document.getElementById("lf_materialFileInput").value=""; });
    };
    reader.readAsDataURL(file);
  };
  bindRemove("lf_removeVideoFile", ()=>{ pendingVideoFile=""; pendingVideoFileName=""; document.getElementById("lf_videoFileInfo").textContent="Chưa có file video nào được tải lên."; });
  bindRemove("lf_removeMaterialFile", ()=>{ pendingMaterialFile=""; pendingMaterialFileName=""; document.getElementById("lf_materialFileInfo").textContent="Chưa có tài liệu nào được tải lên."; });

  document.getElementById("lf_save").addEventListener("click", ()=>{
    const path = currentPath();
    if(!path){ toast("Chưa chọn hướng học."); return; }
    const obj = {
      id: editingLessonId || uid(),
      day: Math.max(1, Math.min(100, +document.getElementById("lf_day").value || 1)),
      title: document.getElementById("lf_title").value.trim(),
      theory: document.getElementById("lf_theory").value.trim(),
      practice: document.getElementById("lf_practice").value.trim(),
      videoUrl: document.getElementById("lf_video").value.trim(),
      videoFile: pendingVideoFile, videoFileName: pendingVideoFileName,
      materialFile: pendingMaterialFile, materialFileName: pendingMaterialFileName
    };
    if(!obj.title){ toast("Nhập tiêu đề bài giảng."); return; }
    path.lessons = path.lessons || [];
    const idx = path.lessons.findIndex(x=>x.id===obj.id);
    if(idx>-1) path.lessons[idx] = obj; else path.lessons.push(obj);
    const ok = save();
    if(!ok) return;
    box.style.display="none";
    renderPathTabsAdmin(); renderLessonListAdmin();
    toast("Đã lưu bài giảng. Trang chủ đã được cập nhật.");
  });
  document.getElementById("lf_cancel").addEventListener("click", ()=>{ box.style.display="none"; });
}
function renderLessonListAdmin(){
  const path = currentPath();
  const lessons = path ? [...(path.lessons||[])].sort((a,b)=>(a.day||0)-(b.day||0)) : [];
  document.getElementById("lessonListAdmin").innerHTML = lessons.map(l=>{
    const videoBadge = l.videoFile ? "Video (file đã tải)" : (l.videoUrl ? "Video (link ngoài)" : "Chưa có video");
    const materialBadge = l.materialFile ? ` · ${esc(l.materialFileName||'Tài liệu đã tải')}` : "";
    return `
    <div class="list-item">
      <div><b>Ngày ${l.day} — ${esc(l.title)}</b><div class="meta">${videoBadge}${materialBadge}</div></div>
      <div class="actions">
        <button class="icon-action" data-edit="${l.id}">✎</button>
        <button class="icon-action danger" data-del="${l.id}">🗑</button>
      </div>
    </div>`;
  }).join("") || `<p class="small-note">Chưa có bài giảng nào cho hướng này. Bấm "+ Thêm bài giảng" để bắt đầu xây lộ trình 100 ngày.</p>`;
  document.querySelectorAll("#lessonListAdmin [data-edit]").forEach(b=>b.addEventListener("click", ()=>{
    openLessonForm((currentPath().lessons||[]).find(x=>x.id===b.dataset.edit));
  }));
  document.querySelectorAll("#lessonListAdmin [data-del]").forEach(b=>b.addEventListener("click", ()=>{
    if(!confirmDelete()) return;
    const path = currentPath();
    path.lessons = (path.lessons||[]).filter(x=>x.id!==b.dataset.del);
    save(); renderPathTabsAdmin(); renderLessonListAdmin(); toast("Đã xoá bài giảng.");
  }));
}

/* ---------------- CERTIFICATES ---------------- */
let editingCertIdx = null;
function certFormHtml(c={}){
  return `<div style="padding:22px;"><div class="form-grid">
    <div class="field full"><label>Tên chứng chỉ</label><input id="cf_name" value="${c.name||''}"></div>
    <div class="field"><label>Đơn vị cấp</label><input id="cf_org" value="${c.org||''}"></div>
    <div class="field"><label>Ngày cấp (MM/YYYY)</label><input id="cf_issued" value="${c.issued||''}"></div>
  </div><div style="display:flex;gap:10px;"><button class="btn btn-primary btn-sm" id="cf_save">Lưu</button><button class="btn btn-outline btn-sm" id="cf_cancel">Huỷ</button></div></div>`;
}
function openCertForm(c, idx){
  editingCertIdx = idx!=null?idx:null;
  const box = document.getElementById("certForm");
  box.innerHTML = certFormHtml(c||{}); box.style.display="block";
  document.getElementById("cf_save").addEventListener("click", ()=>{
    const obj = { name: document.getElementById("cf_name").value.trim(), org: document.getElementById("cf_org").value.trim(), issued: document.getElementById("cf_issued").value.trim() };
    if(!obj.name){toast("Nhập tên chứng chỉ.");return;}
    if(editingCertIdx!=null) data.certificates[editingCertIdx]=obj; else data.certificates.unshift(obj);
    save(); box.style.display="none"; renderCertList(); toast("Đã lưu chứng chỉ.");
  });
  document.getElementById("cf_cancel").addEventListener("click",()=>box.style.display="none");
}
function renderCertList(){
  document.getElementById("certList").innerHTML = (data.certificates||[]).map((c,i)=>`
    <div class="list-item"><div><b>${c.name}</b><div class="meta">${c.org} · ${c.issued}</div></div>
    <div class="actions"><button class="icon-action" data-edit="${i}">✎</button><button class="icon-action danger" data-del="${i}">🗑</button></div></div>`).join("");
  document.querySelectorAll("#certList [data-edit]").forEach(b=>b.addEventListener("click",()=>openCertForm(data.certificates[+b.dataset.edit],+b.dataset.edit)));
  document.querySelectorAll("#certList [data-del]").forEach(b=>b.addEventListener("click",()=>{
    if(!confirmDelete())return; data.certificates.splice(+b.dataset.del,1); save(); renderCertList(); toast("Đã xoá.");
  }));
}

/* ---------------- BLOG ---------------- */
let editingBlogIdx = null;
function blogFormHtml(b={}){
  const today = new Date().toISOString().slice(0,10);
  return `<div style="padding:22px;"><div class="form-grid">
    <div class="field full"><label>Tiêu đề</label><input id="bf_title" value="${b.title||''}"></div>
    <div class="field"><label>Ngày đăng</label><input type="date" id="bf_date" value="${b.date||today}"></div>
    <div class="field full"><label>Tóm tắt</label><textarea id="bf_excerpt">${b.excerpt||''}</textarea></div>
  </div><div style="display:flex;gap:10px;"><button class="btn btn-primary btn-sm" id="bf_save">Lưu</button><button class="btn btn-outline btn-sm" id="bf_cancel">Huỷ</button></div></div>`;
}
function openBlogForm(b, idx){
  editingBlogIdx = idx!=null?idx:null;
  const box = document.getElementById("blogForm");
  box.innerHTML = blogFormHtml(b||{}); box.style.display="block";
  document.getElementById("bf_save").addEventListener("click", ()=>{
    const obj = { title: document.getElementById("bf_title").value.trim(), date: document.getElementById("bf_date").value, excerpt: document.getElementById("bf_excerpt").value.trim() };
    if(!obj.title){toast("Nhập tiêu đề bài viết.");return;}
    if(editingBlogIdx!=null) data.blog[editingBlogIdx]=obj; else data.blog.unshift(obj);
    save(); box.style.display="none"; renderBlogListAdmin(); toast("Đã lưu bài viết.");
  });
  document.getElementById("bf_cancel").addEventListener("click",()=>box.style.display="none");
}
function renderBlogListAdmin(){
  document.getElementById("blogListAdmin").innerHTML = (data.blog||[]).map((b,i)=>`
    <div class="list-item"><div><b>${b.title}</b><div class="meta">${b.date}</div></div>
    <div class="actions"><button class="icon-action" data-edit="${i}">✎</button><button class="icon-action danger" data-del="${i}">🗑</button></div></div>`).join("");
  document.querySelectorAll("#blogListAdmin [data-edit]").forEach(b=>b.addEventListener("click",()=>openBlogForm(data.blog[+b.dataset.edit],+b.dataset.edit)));
  document.querySelectorAll("#blogListAdmin [data-del]").forEach(b=>b.addEventListener("click",()=>{
    if(!confirmDelete())return; data.blog.splice(+b.dataset.del,1); save(); renderBlogListAdmin(); toast("Đã xoá.");
  }));
}

/* ---------------- MESSAGES (hộp thư liên hệ) ---------------- */
function fmtMsgDate(iso){
  try{
    const d = new Date(iso);
    return d.toLocaleString("vi-VN", { day:"2-digit", month:"2-digit", year:"numeric", hour:"2-digit", minute:"2-digit" });
  }catch(e){ return iso; }
}
function updateMsgBadge(){
  const unread = (data.messages||[]).filter(m=>!m.read).length;
  const badge = document.getElementById("msgBadge");
  if(unread>0){ badge.textContent = unread; badge.style.display = ""; }
  else { badge.style.display = "none"; }
}
function renderEndpointCallout(){
  const endpoint = (data.profile.formEndpoint||"").trim();
  const box = document.getElementById("endpointCallout");
  if(endpoint){
    box.innerHTML = `Đang gửi email thật qua: <b>${endpoint}</b>. Tin nhắn mới sẽ vừa hiện ở đây, vừa được gửi vào email của bạn.`;
  } else {
    box.innerHTML = `Bạn chưa cấu hình Formspree Endpoint — tin nhắn hiện chỉ lưu cục bộ trong trình duyệt này. Vào tab <b>Hồ sơ cá nhân</b> để bật gửi email thật.`;
  }
}
function renderMessageListAdmin(){
  renderEndpointCallout();
  updateMsgBadge();
  const list = [...(data.messages||[])].sort((a,b)=> new Date(b.date) - new Date(a.date));
  document.getElementById("messageListAdmin").innerHTML = list.map(m=>`
    <div class="msg-card ${m.read?'':'unread'}" data-id="${m.id}">
      <div class="msg-top">
        <div class="msg-from">${esc(m.name)} <span>${esc(m.email)}</span></div>
        <div class="msg-date">${fmtMsgDate(m.date)}${m.read?'':' · <b style=\"color:var(--blue);\">Mới</b>'}</div>
      </div>
      <div class="msg-body">${esc(m.message)}</div>
      <div class="msg-actions">
        <a class="btn btn-outline btn-sm" href="mailto:${esc(m.email)}?subject=${encodeURIComponent('Re: Liên hệ qua portfolio')}">↩ Trả lời qua email</a>
        ${m.read ? '' : `<button class="btn btn-outline btn-sm" data-read="${m.id}">✓ Đánh dấu đã đọc</button>`}
        <button class="icon-action danger" data-delmsg="${m.id}">🗑</button>
      </div>
    </div>`).join("") || `<p class="small-note">Chưa có tin nhắn nào. Khi có người điền form Liên hệ ở trang chủ, tin nhắn sẽ xuất hiện ở đây.</p>`;

  document.querySelectorAll("[data-read]").forEach(b=>b.addEventListener("click", ()=>{
    const m = data.messages.find(x=>x.id===b.dataset.read);
    if(m){ m.read = true; save(); renderMessageListAdmin(); }
  }));
  document.querySelectorAll("[data-delmsg]").forEach(b=>b.addEventListener("click", ()=>{
    if(!confirmDelete("Xoá tin nhắn này?")) return;
    data.messages = data.messages.filter(x=>x.id!==b.dataset.delmsg);
    save(); renderMessageListAdmin();
  }));
}
function esc(str){ return String(str==null?'':str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ---------------- DATA / SECURITY TAB ---------------- */
function initDataTab(){
  document.getElementById("changePwBtn").addEventListener("click", ()=>{
    const v = document.getElementById("newPwInput").value.trim();
    if(v.length < 4){ toast("Mật khẩu cần ít nhất 4 ký tự."); return; }
    localStorage.setItem(PW_KEY, v);
    document.getElementById("newPwInput").value = "";
    toast("Đã đổi mật khẩu quản trị.");
  });
  document.getElementById("exportBtn").addEventListener("click", ()=>{
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `portfolio-data-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    toast("Đã tải file sao lưu JSON.");
  });
  document.getElementById("importFile").addEventListener("change", (e)=>{
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = ()=>{
      try{
        const imported = JSON.parse(reader.result);
        data = { ...structuredClone(DEFAULT_DATA), ...imported };
        save(); refreshAll();
        toast("Đã nhập dữ liệu thành công.");
      }catch(err){ toast("File JSON không hợp lệ."); }
    };
    reader.readAsText(file);
  });
  document.getElementById("resetBtn").addEventListener("click", ()=>{
    if(!confirm("Khôi phục toàn bộ dữ liệu về mặc định? Thao tác này không thể hoàn tác.")) return;
    DB.reset(); data = DB.load(); refreshAll();
    toast("Đã khôi phục dữ liệu mặc định.");
  });
}

function refreshAll(){
  fillProfileForm();
  renderProjectList();
  renderPathTabsAdmin();
  renderLessonListAdmin();
  renderCertList();
  renderBlogListAdmin();
  renderMessageListAdmin();
}

/* ---------------- INIT ---------------- */
function initAdmin(){
  initTabs();
  refreshAll();
  document.querySelector('[data-save="profile"]').addEventListener("click", saveProfile);
  document.getElementById("addProjectBtn").addEventListener("click", ()=>openProjectForm());
  document.getElementById("addLessonBtn").addEventListener("click", ()=>openLessonForm());
  document.getElementById("addCertBtn").addEventListener("click", ()=>openCertForm());
  document.getElementById("addBlogBtn").addEventListener("click", ()=>openBlogForm());
  document.getElementById("clearReadBtn").addEventListener("click", ()=>{
    const readCount = (data.messages||[]).filter(m=>m.read).length;
    if(readCount===0){ toast("Không có tin nhắn đã đọc để xoá."); return; }
    if(!confirmDelete(`Xoá ${readCount} tin nhắn đã đọc?`)) return;
    data.messages = (data.messages||[]).filter(m=>!m.read);
    save(); renderMessageListAdmin(); toast("Đã xoá các tin nhắn đã đọc.");
  });
  initDataTab();
}
