
// Demo data (would come from backend in real app)
const TAILORS = [
  { id:1, name:"Shanti Tailors", locality:"Golghar", rating:4.6, priceRange:"₹200-700", approved:false, img:"logo2.jpg" },
  { id:2, name:"Asha Stitches", locality:"Sector 5", rating:4.8, priceRange:"₹300-900", approved:true, img:"logo1.jpg" },
  { id:3, name:"Neha's Atelier", locality:"Market Road", rating:4.4, priceRange:"₹250-650", approved:false, img:"logo3.jpg" },
  { id:4, name:"Radha Tailoring", locality:"Golghar", rating:4.7, priceRange:"₹300-800", approved:true, img:"logo2.jpg" }
];

// Utility to render tailor cards based on locality match
function renderTailors(localityFilter=""){
  const list = document.getElementById('tailor-list');
  list.innerHTML='';
  const matches = TAILORS.filter(t=> t.locality.toLowerCase().includes(localityFilter.toLowerCase()));
  const show = (localityFilter.trim()==="") ? TAILORS : matches;
  if(show.length===0){
    list.innerHTML='<p class="small">No tailors found — try another locality or ask us to onboard tailors from there.</p>'
    return;
  }
  for(const t of show){
    const card = document.createElement('div');
    card.className='card';
    card.innerHTML = `
      <img src="${t.img}" alt="${t.name}" style="width:100%;border-radius:8px;max-height:120px;object-fit:cover" />
      <h3>${t.name} <span style="float:right;color:#666;font-size:14px">⭐ ${t.rating}</span></h3>
      <p>${t.priceRange} • ${t.locality}</p>
      <div style="margin-top:8px">
        <button class="btn" onclick="openProfile(${t.id})">View Profile</button>
        <button style="margin-left:8px" onclick="quickBook(${t.id})">Quick Book</button>
      </div>
    `;
    list.appendChild(card);
  }
}

function openProfile(id){
  const t = TAILORS.find(x=>x.id===id);
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h2>${t.name}</h2>
    <p class="small">Locality: <strong>${t.locality}</strong> • Rating: ${t.rating}</p>
    <p class="small">Price range: ${t.priceRange}</p>
    <p class="small">About: Experienced stitcher, specializes in salwar-suits, blouses and small alterations. Home visit available.</p>
    <div style="margin-top:10px"><button class="btn" onclick="book(${t.id})">Book Home Visit</button></div>
  `;
  showModal();
}

function quickBook(id){
  // simulate auto-approved customer & booking flow
  const t = TAILORS.find(x=>x.id===id);
  alert('Booking confirmed with ' + t.name + '. The tailor will contact you for measurements.');
}

function book(id){
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h3>Schedule measurement visit</h3>
    <div class="kv"><input id="cust-name" class="input" placeholder="Your name" /></div>
    <div class="kv"><input id="cust-phone" class="input" placeholder="Phone number" /></div>
    <div class="kv"><input id="cust-date" class="input" placeholder="Preferred date (e.g. 2025-09-03)" /></div>
    <div style="display:flex;gap:8px"><button class="btn" onclick="confirmBooking(${id})">Confirm</button><button class="btn" style="background:#999" onclick="closeModal()">Cancel</button></div>
  `;
}

function confirmBooking(id){
  const name = document.getElementById('cust-name').value || 'Guest';
  const phone = document.getElementById('cust-phone').value || 'N/A';
  alert('Thanks '+name+'. Booking requested — tailor will contact ' + phone + '. (Customer auto-approved)');
  closeModal();
}

function showModal(){ document.getElementById('modal').classList.remove('hidden'); }
function closeModal(){ document.getElementById('modal').classList.add('hidden'); }
document.getElementById('modal-close').onclick = closeModal;

// Search handler
document.getElementById('btn-search').onclick = ()=>{
  const loc = document.getElementById('input-locality').value;
  renderTailors(loc);
  document.getElementById('results').scrollIntoView({behavior:'smooth'});
}

// simple nav links
document.getElementById('link-admin').onclick = ()=>{
  showAdminLogin();
}
document.getElementById('link-login').onclick = ()=>{
  showLoginChooser();
}

// --- Admin demo ---
// Demo admin credentials (for investor mock only):
// Shubham@silaibuddy.in / shubham123#
// rishad@silaibuddy.in / rishad123#
// aashna@silaibuddy.in / aashnasingh123#

function showAdminLogin(){
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h3>Admin Login (demo)</h3>
    <div class="kv"><input id="admin-user" class="input" placeholder="admin email" /></div>
    <div class="kv"><input id="admin-pass" type="password" class="input" placeholder="password" /></div>
    <div style="display:flex;gap:8px"><button class="btn" onclick="adminLogin()">Sign in</button><button class="btn" style="background:#999" onclick="closeModal()">Cancel</button></div>
    <p class="small">Demo admins (use for prototype):<br/>Shubham@silaibuddy.in / shubham123#<br/>rishad@silaibuddy.in / rishad123#<br/>aashna@silaibuddy.in / aashnasingh123#</p>
  `;
  showModal();
}

function adminLogin(){
  const u = document.getElementById('admin-user').value.trim();
  const p = document.getElementById('admin-pass').value.trim();
  const demo = {
    "Shubham@silaibuddy.in":"shubham123#",
    "rishad@silaibuddy.in":"rishad123#",
    "aashna@silaibuddy.in":"aashnasingh123#"
  };
  if(demo[u] && demo[u]===p){
    renderAdminPanel(u);
  } else {
    alert('Invalid demo credentials. Use the sample admin users listed in the modal.');
  }
}

function renderAdminPanel(user){
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h2>Admin Dashboard</h2>
    <p class="small">Signed in as <strong>${user}</strong></p>
    <h3>Pending Tailors</h3>
    <div id="pending-list"></div>
    <h3 style="margin-top:12px">Analytics (demo)</h3>
    <div style="display:flex;gap:12px;align-items:center">
      <div style="flex:1;background:#faf8ff;padding:12px;border-radius:8px"><strong>Total tailors</strong><div id="total-tailors">0</div></div>
      <div style="flex:1;background:#faf8ff;padding:12px;border-radius:8px"><strong>Approved</strong><div id="approved-count">0</div></div>
    </div>
    <div style="margin-top:12px"><button class="btn" onclick="closeModal()">Logout</button></div>
  `;
  // populate pending list
  const pnl = document.getElementById('pending-list');
  pnl.innerHTML='';
  TAILORS.forEach(t=>{
    const wrap = document.createElement('div');
    wrap.style.borderBottom='1px solid #eee'; wrap.style.padding='8px 0';
    wrap.innerHTML = `<strong>${t.name}</strong> • ${t.locality} — <span style="color:${t.approved?'green':'#c65'}">${t.approved?'Approved':'Pending'}</span>
      <div style="margin-top:6px">${t.approved?'<button class="btn" onclick="toggleApprove('+t.id+')">Unapprove</button>':'<button class="btn" onclick="toggleApprove('+t.id+')">Approve</button>'} <button style="margin-left:8px" onclick="editTailor('+t.id+')">Edit</button></div>`;
    pnl.appendChild(wrap);
  });
  document.getElementById('total-tailors').innerText = TAILORS.length;
  document.getElementById('approved-count').innerText = TAILORS.filter(t=>t.approved).length;
}

function toggleApprove(id){
  const t = TAILORS.find(x=>x.id===id);
  if(!t) return;
  t.approved = !t.approved;
  alert((t.approved? 'Approved ':'Unapproved ')+t.name);
  renderAdminPanel('admin@demo');
}

function editTailor(id){
  const t = TAILORS.find(x=>x.id===id);
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h3>Edit tailor</h3>
    <div class="kv"><input id="e-name" class="input" value="${t.name}" /></div>
    <div class="kv"><input id="e-locality" class="input" value="${t.locality}" /></div>
    <div class="kv"><input id="e-price" class="input" value="${t.priceRange}" /></div>
    <div style="display:flex;gap:8px"><button class="btn" onclick="saveTailor(${t.id})">Save</button><button class="btn" style="background:#999" onclick="renderAdminPanel('admin@demo')">Cancel</button></div>
  `;
}

function saveTailor(id){
  const t = TAILORS.find(x=>x.id===id);
  t.name = document.getElementById('e-name').value;
  t.locality = document.getElementById('e-locality').value;
  t.priceRange = document.getElementById('e-price').value;
  alert('Saved');
  renderAdminPanel('admin@demo');
}

// Login chooser for tailor/customer
function showLoginChooser(){
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h3>Sign in / Register</h3>
    <div style="display:flex;gap:8px">
      <button class="btn" onclick="showCustomer()">I'm a Customer</button>
      <button class="btn" onclick="showTailor()">I'm a Tailor</button>
    </div>
  `;
  showModal();
}

function showCustomer(){
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h3>Customer</h3>
    <div class="kv"><input id="c-name" class="input" placeholder="Your name" /></div>
    <div class="kv"><input id="c-phone" class="input" placeholder="Phone" /></div>
    <div style="display:flex;gap:8px"><button class="btn" onclick="customerDone()">Continue</button><button class="btn" style="background:#999" onclick="closeModal()">Cancel</button></div>
    <p class="small">Customers are auto-approved in this demo (no manual review).</p>
  `;
}

function customerDone(){ alert('Customer created — proceed to search. (auto-approved)'); closeModal(); }

function showTailor(){
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h3>Tailor Registration</h3>
    <div class="kv"><input id="t-name" class="input" placeholder="Tailor / Shop name" /></div>
    <div class="kv"><input id="t-locality" class="input" placeholder="Locality" /></div>
    <div class="kv"><input id="t-phone" class="input" placeholder="Phone" /></div>
    <div style="display:flex;gap:8px"><button class="btn" onclick="tailorRegister()">Register</button><button class="btn" style="background:#999" onclick="closeModal()">Cancel</button></div>
    <p class="small">Tailor registrations go into admin review in this demo.</p>
  `;
}

function tailorRegister(){
  const name=document.getElementById('t-name').value||'New Tailor';
  const loc=document.getElementById('t-locality').value||'Unknown';
  const id = TAILORS.length+1;
  TAILORS.push({id,name,locality:loc,rating:4.0,priceRange:"₹200-700",approved:false,img:"logo3.jpg"});
  alert('Thanks — registration submitted for admin approval.');
  closeModal();
}

// initialize
renderTailors();
