const students = [
  {name:'Aarav Singh',email:'aarav.s@example.edu',roll:'SRM2024001',dept:'Computer Science',year:'3rd Year',active:true},
  {name:'Aditi Sharma',email:'aditi.s@example.edu',roll:'SRM2024002',dept:'Information Technology',year:'2nd Year',active:true},
  {name:'Rohan Verma',email:'rohan.v@example.edu',roll:'SRM2024003',dept:'Electronics',year:'4th Year',active:false},
  {name:'Meera Gupta',email:'meera.g@example.edu',roll:'SRM2024004',dept:'Management',year:'1st Year',active:true}
];
const rows=document.getElementById('studentRows');
function render(list=students){
  rows.innerHTML=list.map(s=>`<tr><td><div class="student-name">${escapeHtml(s.name)}</div><div class="student-sub">${escapeHtml(s.email||'New student record')}</div></td><td>${escapeHtml(s.roll)}</td><td>${escapeHtml(s.dept)}</td><td>${escapeHtml(s.year)}</td><td><span class="pill ${s.active===false?'inactive':''}">${s.active===false?'Inactive':'Active'}</span></td></tr>`).join('');
  document.getElementById('totalCount').textContent=students.length;
  document.getElementById('activeCount').textContent=students.filter(s=>s.active!==false).length;
  document.getElementById('recordCount').textContent=`${list.length} records`;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
document.getElementById('today').textContent=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric'}).format(new Date());
document.getElementById('searchInput').addEventListener('input',e=>{const q=e.target.value.toLowerCase();render(students.filter(s=>[s.name,s.roll,s.dept].some(v=>v.toLowerCase().includes(q))));});
const dialog=document.getElementById('studentDialog');
document.getElementById('addBtn').addEventListener('click',()=>dialog.showModal());
document.getElementById('closeBtn').addEventListener('click',()=>dialog.close());
document.getElementById('studentForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);students.unshift({name:data.get('name'),roll:data.get('roll'),dept:data.get('dept'),year:data.get('year'),active:true});e.currentTarget.reset();dialog.close();render();});
render();
