const STORAGE_KEY = "campusdesk-pro-students-v2";
const ATTENDANCE_KEY = "campusdesk-pro-attendance-v2";
const sampleStudents = [
 {id:1,name:"Aarav Singh",roll:"SRM2024001",email:"aarav.s@example.edu",department:"Computer Science",year:"3rd Year",status:"Active",fee:45000,paid:true},
 {id:2,name:"Aditi Sharma",roll:"SRM2024002",email:"aditi.s@example.edu",department:"Information Technology",year:"2nd Year",status:"Active",fee:42000,paid:true},
 {id:3,name:"Rohan Verma",roll:"SRM2024003",email:"rohan.v@example.edu",department:"Electronics",year:"4th Year",status:"Active",fee:46000,paid:false},
 {id:4,name:"Sneha Gupta",roll:"SRM2024004",email:"sneha.g@example.edu",department:"Computer Science",year:"1st Year",status:"Inactive",fee:45000,paid:false},
 {id:5,name:"Kabir Khan",roll:"SRM2024005",email:"kabir.k@example.edu",department:"Mechanical",year:"3rd Year",status:"Active",fee:40000,paid:true},
 {id:6,name:"Meera Joshi",roll:"SRM2024006",email:"meera.j@example.edu",department:"Business",year:"2nd Year",status:"Active",fee:38000,paid:false}
];
let students = loadStudents();
let attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || "{}");
let toastTimer;
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
const initials = name => name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
const today = () => new Date().toISOString().slice(0,10);
function loadStudents(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)) || sampleStudents.map(s=>({...s}));}catch{return sampleStudents.map(s=>({...s}));}}
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(students));}
function notify(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function studentCell(s){return `<div class="student-cell"><span class="student-avatar">${initials(s.name)}</span><span><strong>${escapeHTML(s.name)}</strong><small>${escapeHTML(s.email)}</small></span></div>`;}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderAll(){renderDashboard();renderStudents();renderAttendance();renderFees();renderReports();$("navStudentCount").textContent=students.length;}
function renderDashboard(){
 const active=students.filter(s=>s.status==="Active").length, paid=students.filter(s=>s.paid).reduce((a,s)=>a+Number(s.fee),0), total=students.reduce((a,s)=>a+Number(s.fee),0);
 const todayRecords=attendance[today()]||{}, marked=students.filter(s=>todayRecords[s.id]), present=marked.filter(s=>todayRecords[s.id]==="Present").length;
 $("statTotal").textContent=students.length;$("statActive").textContent=active;$("statFees").textContent=money(paid);$("statFeesSub").textContent=`Of ${money(total)} expected fees`;$("statAttendance").textContent=(marked.length?Math.round(present/marked.length*100):0)+"%";
 $("recentStudents").innerHTML=students.slice(-5).reverse().map(s=>`<tr><td>${studentCell(s)}</td><td>${escapeHTML(s.roll)}</td><td>${escapeHTML(s.department)}</td><td>${escapeHTML(s.year)}</td><td><span class="pill ${s.status.toLowerCase()}">${s.status}</span></td></tr>`).join("")||emptyRow(5,"No student records yet");
 const depts={};students.forEach(s=>depts[s.department]=(depts[s.department]||0)+1);
 $("departmentSummary").innerHTML=Object.entries(depts).map(([name,count])=>`<div class="dept-row"><span>${escapeHTML(name)}</span><strong>${count}</strong><div class="progress"><span style="width:${students.length?count/students.length*100:0}%"></span></div></div>`).join("")||'<p class="muted">No departments yet.</p>';
}
function filteredStudents(){const q=$("studentSearch").value.toLowerCase(),d=$("departmentFilter").value,st=$("statusFilter").value;return students.filter(s=>(`${s.name} ${s.roll} ${s.email} ${s.department}`.toLowerCase().includes(q))&&(!d||s.department===d)&&(!st||s.status===st));}
function renderStudents(){
 const list=filteredStudents();$("studentsTable").innerHTML=list.map(s=>`<tr><td>${studentCell(s)}</td><td>${escapeHTML(s.roll)}</td><td>${escapeHTML(s.department)}</td><td>${escapeHTML(s.year)}</td><td>${escapeHTML(s.email)}</td><td><span class="pill ${s.status.toLowerCase()}">${s.status}</span></td><td><button class="action-btn" data-edit="${s.id}">Edit</button><button class="action-btn delete" data-delete="${s.id}">Delete</button></td></tr>`).join("")||emptyRow(7,"No matching students");
 $("studentCountText").textContent=`Showing ${list.length} of ${students.length} records`;
}
function emptyRow(cols,msg){return `<tr><td colspan="${cols}" style="text-align:center;padding:28px;color:var(--muted)">${msg}</td></tr>`;}
function renderAttendance(){
 const date=$("attendanceDate").value||today(),records=attendance[date]||{};let p=0,a=0,u=0;
 $("attendanceList").innerHTML=students.map(s=>{const status=records[s.id]||"Unmarked";if(status==="Present")p++;else if(status==="Absent")a++;else u++;return `<div class="attendance-row"><div>${studentCell(s)}</div><span class="muted">${escapeHTML(s.roll)}</span><div class="attendance-actions"><button class="${status==="Present"?"selected present":""}" data-attend="${s.id}" data-status="Present">✓ Present</button><button class="${status==="Absent"?"selected absent":""}" data-attend="${s.id}" data-status="Absent">✕ Absent</button></div></div>`;}).join("")||'<p class="muted">Add students to mark attendance.</p>';
 $("presentCount").textContent=p;$("absentCount").textContent=a;$("unmarkedCount").textContent=u;$("attendanceRate").textContent=(p+a?Math.round(p/(p+a)*100):0)+"%";
}
function renderFees(){
 const total=students.reduce((a,s)=>a+Number(s.fee),0),collected=students.filter(s=>s.paid).reduce((a,s)=>a+Number(s.fee),0);
 $("feeExpected").textContent=money(total);$("feeCollected").textContent=money(collected);$("feePending").textContent=money(total-collected);
 $("feesTable").innerHTML=students.map(s=>`<tr><td>${studentCell(s)}</td><td>${escapeHTML(s.roll)}</td><td>${money(s.fee)}</td><td><span class="pill ${s.paid?"paid":"pending"}">${s.paid?"Paid":"Pending"}</span></td><td><button class="action-btn" data-fee="${s.id}">${s.paid?"Mark pending":"Mark paid"}</button></td></tr>`).join("")||emptyRow(5,"No fee records");
}
function renderReports(){
 const depts={};students.forEach(s=>depts[s.department]=(depts[s.department]||0)+1);const max=Math.max(1,...Object.values(depts));
 $("departmentBars").innerHTML=Object.entries(depts).map(([name,count])=>`<div class="bar-item"><span>${escapeHTML(name)}</span><div class="bar-track"><span style="width:${count/max*100}%"></span></div><strong>${count}</strong></div>`).join("")||'<p class="muted">No data available.</p>';
 const active=students.filter(s=>s.status==="Active").length,paid=students.filter(s=>s.paid).length;
 $("statusReport").innerHTML=`<div class="summary-line"><span>Total student records</span><strong>${students.length}</strong></div><div class="summary-line"><span>Active enrollment</span><strong>${active}</strong></div><div class="summary-line"><span>Inactive enrollment</span><strong>${students.length-active}</strong></div><div class="summary-line"><span>Fee accounts paid</span><strong>${paid}</strong></div><div class="summary-line"><span>Fee accounts pending</span><strong>${students.length-paid}</strong></div>`;
}
function openModal(student=null){
 $("studentForm").reset();$("editId").value=student?student.id:"";$("modalTitle").textContent=student?"Edit student":"Add new student";
 if(student){$("studentName").value=student.name;$("studentRoll").value=student.roll;$("studentEmail").value=student.email;$("studentDepartment").value=student.department;$("studentYear").value=student.year;$("studentFee").value=student.fee;$("studentStatus").value=student.status;}
 $("studentModal").classList.add("open");$("studentModal").setAttribute("aria-hidden","false");$("studentName").focus();
}
function closeModal(){$("studentModal").classList.remove("open");$("studentModal").setAttribute("aria-hidden","true");}
function downloadCSV(filename,rows){const csv=rows.map(row=>row.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);}
function switchPage(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const label={dashboard:"Overview",students:"Students",attendance:"Attendance",fees:"Fee Management",reports:"Reports",settings:"Settings"};$("crumb").textContent=label[page]||"Overview";$("sidebar").classList.remove("open");}
document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.addEventListener("click",()=>switchPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>switchPage(b.dataset.go)));
document.querySelectorAll("[data-open-add]").forEach(b=>b.addEventListener("click",()=>openModal()));
$("studentSearch").addEventListener("input",renderStudents);$("departmentFilter").addEventListener("change",renderStudents);$("statusFilter").addEventListener("change",renderStudents);
$("studentsTable").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const s=students.find(x=>x.id===Number(edit.dataset.edit));if(s)openModal(s);}if(del){const id=Number(del.dataset.delete),s=students.find(x=>x.id===id);if(s&&confirm(`Delete ${s.name}'s record?`)){students=students.filter(x=>x.id!==id);persist();renderAll();notify("Student record deleted.");}}});
$("studentForm").addEventListener("submit",e=>{e.preventDefault();const id=$("editId").value;const data={id:id?Number(id):Date.now(),name:$("studentName").value.trim(),roll:$("studentRoll").value.trim(),email:$("studentEmail").value.trim(),department:$("studentDepartment").value,year:$("studentYear").value,fee:Number($("studentFee").value),status:$("studentStatus").value,paid:false};if(students.some(s=>s.roll.toLowerCase()===data.roll.toLowerCase()&&s.id!==data.id)){notify("That roll number already exists.");return;}if(id){const old=students.find(s=>s.id===Number(id));data.paid=old.paid;students=students.map(s=>s.id===Number(id)?data:s);notify("Student details updated.");}else{students.unshift(data);notify("New student added.");}persist();closeModal();renderAll();});
$("closeModal").addEventListener("click",closeModal);$("cancelModal").addEventListener("click",closeModal);$("studentModal").addEventListener("click",e=>{if(e.target===$("studentModal"))closeModal();});
$("attendanceDate").value=today();$("attendanceDate").addEventListener("change",renderAttendance);
$("attendanceList").addEventListener("click",e=>{const b=e.target.closest("[data-attend]");if(!b)return;const date=$("attendanceDate").value;attendance[date]=attendance[date]||{};attendance[date][b.dataset.attend]=b.dataset.status;renderAttendance();});
$("saveAttendance").addEventListener("click",()=>{localStorage.setItem(ATTENDANCE_KEY,JSON.stringify(attendance));renderAll();notify("Attendance saved in this browser.");});
$("feesTable").addEventListener("click",e=>{const b=e.target.closest("[data-fee]");if(!b)return;const s=students.find(x=>x.id===Number(b.dataset.fee));if(s){s.paid=!s.paid;persist();renderAll();notify(`Fee status updated: ${s.paid?"Paid":"Pending"}.`);}});
$("exportStudents").addEventListener("click",()=>downloadCSV("campusdesk-students.csv",[["Name","Roll Number","Email","Department","Year","Status","Annual Fee","Fee Paid"],...students.map(s=>[s.name,s.roll,s.email,s.department,s.year,s.status,s.fee,s.paid?"Yes":"No"])]));
$("exportFees").addEventListener("click",()=>downloadCSV("campusdesk-fees.csv",[["Name","Roll Number","Fee Amount","Status"],...students.map(s=>[s.name,s.roll,s.fee,s.paid?"Paid":"Pending"])]));
$("printReport").addEventListener("click",()=>window.print());
function toggleTheme(){document.body.classList.toggle("dark");localStorage.setItem("campusdesk-dark",document.body.classList.contains("dark")?"1":"0");}
$("themeToggle").addEventListener("click",toggleTheme);$("settingsTheme").addEventListener("click",toggleTheme);
$("resetData").addEventListener("click",()=>{if(confirm("Restore original fictional sample records? This will replace your current local demo data.")){students=sampleStudents.map(s=>({...s}));attendance={};persist();localStorage.removeItem(ATTENDANCE_KEY);renderAll();notify("Sample data restored.");}});
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
if(localStorage.getItem("campusdesk-dark")==="1")document.body.classList.add("dark");
$("todayLabel").textContent=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
renderAll();