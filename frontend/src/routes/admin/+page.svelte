<script>
  import { onMount } from 'svelte';
  let API = typeof window !== 'undefined' && window.location.hostname === 'localhost'
  ? 'http://localhost:4000'
  : 'https://triumph-christian-school.onrender.com';
  let email = $state('director@triumphchristianschool.org');
  let password = $state('');
  let token = $state(typeof localStorage !== 'undefined' ? (localStorage.getItem('token') || '') : '');
  let loggedIn = $state(!!token);
  let tabs = ['settings','hero','triumph','home','about','academics','sports','fees','admissions-info','contact','photos','documents','news','events','staff','testimonials','admissions','recruitment','donations','event-applications','feedback','collaborations','surveys','faqs','tenders'];
  let currentKey = $state('home');
  let fees = $state({ registrationFee: 0, rows: [], note: '' });
  let content = $state({});
  let items = $state([]);
  let photos = $state([]);
  let documents = $state([]);
  let msg = $state('');
  let saving = $state(false);
  let uploading = $state(false);
  let newPhotoTitle = $state('');
  let newPhotoFile = $state(null);
  let previewUrl = $state('');
  let newDocTitle = $state('');
  let newDocSection = $state('Downloads');
  let newDocFile = $state(null);
  let newSurveyQ = $state('');
  let newSurveyOpts = $state('Yes\nNo\nMaybe');
  let surveyResults = $state({});
  let newFaqQ = $state('');
  let newFaqA = $state('');
  let newTenderTitle = $state('');
  let newTenderDesc = $state('');
  let newTenderDeadline = $state('');
  function pretty(s){ return String(s).replace(/_/g,' ').replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()); }
  function authHeaders(){ return token ? { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` } : { 'Content-Type':'application/json' }; }
  async function login(){
    const r = await fetch(`${API}/api/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({email, password}) });
    const d = await r.json().catch(()=>({}));
    if(r.ok && (d.user || d.token)){ token = d.token || ''; if(token) localStorage.setItem('token', token); loggedIn = true; msg='Logged in as Director ✅'; loadTab(); }
    else msg = 'Login failed - check email / password';
  }
  async function logout(){ try{ await fetch(`${API}/api/auth/logout`, { method:'POST', credentials:'include' }); }catch(e){} token=''; localStorage.removeItem('token'); loggedIn=false; msg='Logged out'; }
  async function loadTab(){
    msg=''; items=[]; content={}; photos=[]; documents=[];
    try{
      if(currentKey==='fees'){
        const r = await fetch(`${API}/api/content/fees`, { headers: authHeaders(), credentials:'include' });
        const d = await r.json().catch(()=>({}));
        fees = { registrationFee: d.registrationFee ?? 0, rows: Array.isArray(d.rows)?d.rows:[], note: d.note ?? '' };
      } else if(['admissions','recruitment','donations','event-applications','feedback','collaborations','surveys','faqs','tenders'].includes(currentKey)){
        const r = await fetch(`${API}/api/admin/${currentKey}`, { headers: authHeaders(), credentials:'include' });
        const d = await r.json().catch(()=>[]);
        items = Array.isArray(d) ? d : (d.data || d.items || []);
      } else if(currentKey==='photos'){
        const r = await fetch(`${API}/api/content/photos`, { headers: authHeaders(), credentials:'include' });
        const d = await r.json().catch(()=>({}));
        photos = Array.isArray(d) ? d : (Array.isArray(d.photos) ? d.photos : []);
      } else if(currentKey==='documents'){
        const r = await fetch(`${API}/api/content/documents`, { headers: authHeaders(), credentials:'include' });
        const d = await r.json().catch(()=>({}));
        documents = Array.isArray(d) ? d : (Array.isArray(d.documents) ? d.documents : []);
      } else {
        const r = await fetch(`${API}/api/content/${currentKey}`, { headers: authHeaders(), credentials:'include' });
        const d = await r.json().catch(()=>({}));
        let raw = (d && typeof d==='object' && !Array.isArray(d)) ? (d.content || d.data || d) : { title:'', text:'' };
        content = raw;
        if(currentKey==='settings' && !content.phone && !content.email){ content = { phone:'', whatsapp:'', email:'', address:'' }; }
        if(currentKey==='hero' && !Array.isArray(content.slides)){ content = { slides: [{title:'Welcome to Triumph Christian School',sub:'Faith • Excellence • Character — Kampala'},{title:'Joyful Learning from the Start',sub:'Kindergarten — where love for learning begins'},{title:'Confidence in Every Child',sub:'Primary — talent, discipline & teamwork'},{title:'Creativity on Display',sub:'Crafts Exhibition — hands that create'},{title:'Grounded in Faith',sub:'Chapel — worship, values & community'},{title:'A School That Prays Together',sub:'Weekly chapel service with our chaplaincy'}] }; }
        if(currentKey==='triumph' && !Array.isArray(content.cards)){ content = { cards: [{t:'Kindergarten',d:'Play, dance, phonics & faith-filled beginnings.'},{t:'Exhibition',d:'Hands-on learning on display — crafts, food & pupil projects.'},{t:'Chapel Service',d:'Weekly worship with our chaplaincy, prayer & the Word.'},{t:'Creativity',d:'Art, crafts & hands-on exhibitions.'},{t:'Sports & Games',d:'Volleyball with visiting coach, Football, teamwork, fitness & confidence on the field.'},{t:'Dance & Joy',d:'Music, dance & happy beginnings in colour.'}] }; }
        if(Object.keys(content).length===0){ content = { title:'', text:'' }; }
      }
    }catch(e){ msg='Could not load - check Backend is running'; }
  }
  async function saveFees(){
    saving=true; const r = await fetch(`${API}/api/content/fees`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify(fees) });
    msg = r.ok ? 'Fees saved ✅ - check homepage' : 'Save failed ❌ - are you logged in?'; saving=false;
  }
  async function saveContent(){
    saving=true; const r = await fetch(`${API}/api/content/${currentKey}`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify(content) });
    msg = r.ok ? `${pretty(currentKey)} saved ✅ - check homepage` : 'Save failed ❌ - are you logged in?'; saving=false;
  }
  async function setStatus(type, id, status){
    let r = await fetch(`${API}/api/admin/${type}/${id}/status`, { method:'PATCH', headers: authHeaders(), credentials:'include', body: JSON.stringify({status}) });
    if(!r.ok){ r = await fetch(`${API}/api/admin/${type}/${id}/status`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({status}) }); }
    msg = r.ok ? `Changed to ${pretty(status)} ✅` : 'Failed ❌ - try again';
    if(r.ok) loadTab();
  }
  function addRow(){ fees.rows = [...fees.rows, { class:'', tuition:0 }]; }
  function removeRow(i){ fees.rows = fees.rows.filter((_,j)=>j!==i); }
  function onFile(e){
    const f = e.target.files?.[0]; if(!f) return; newPhotoFile = f;
    const reader = new FileReader(); reader.onload = ()=>{ previewUrl = String(reader.result||''); }; reader.readAsDataURL(f);
  }
  async function uploadPhoto(){
    if(!newPhotoFile){ msg='Please choose a photo first'; return; }
    uploading=true; msg='Uploading photo...';
    const data = await new Promise((res)=>{ const r=new FileReader(); r.onload=()=>res(String(r.result)); r.readAsDataURL(newPhotoFile); });
    const r = await fetch(`${API}/api/upload`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ filename: newPhotoFile.name, data }) });
    const d = await r.json().catch(()=>({}));
    if(!r.ok || !d.url){ msg='Upload failed ❌ - '+(d.message||'try again'); uploading=false; return; }
    photos = [...photos, { title: newPhotoTitle || newPhotoFile.name, url: d.url }];
    const s = await fetch(`${API}/api/content/photos`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ photos }) });
    msg = s.ok ? 'Photo saved ✅ - now on website' : 'Photo uploaded but not saved ❌';
    newPhotoTitle=''; newPhotoFile=null; previewUrl=''; uploading=false;
  }
  async function deletePhoto(i){
    photos = photos.filter((_,j)=>j!==i);
    await fetch(`${API}/api/content/photos`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ photos }) });
    msg='Photo removed ✅';
  }
  function onDocFile(e){ const f=e.target.files?.[0]; if(f) newDocFile=f; }
  async function uploadDoc(){
    if(!newDocFile){ msg='Please choose a document first'; return; }
    if(!newDocTitle){ msg='Please type a Title for the document'; return; }
    uploading=true; msg='Uploading document...';
    const data = await new Promise((res)=>{ const r=new FileReader(); r.onload=()=>res(String(r.result)); r.readAsDataURL(newDocFile); });
    const r = await fetch(`${API}/api/upload`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ filename: newDocFile.name, data }) });
    const d = await r.json().catch(()=>({}));
    if(!r.ok || !d.url){ msg='Upload failed ❌ - '+(d.message||'try again'); uploading=false; return; }
    documents = [...documents, { title: newDocTitle, url: d.url, section: newDocSection, filename: newDocFile.name }];
    const s = await fetch(`${API}/api/content/documents`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ documents }) });
    msg = s.ok ? 'Document saved ✅ - parents can download it' : 'Document uploaded but not saved ❌';
    newDocTitle=''; newDocFile=null; uploading=false;
  }
  async function uploadDocForCurrent(){
    if(!newDocFile){ msg='Please choose a document first'; return; }
    newDocSection = currentKey;
    if(!newDocTitle) newDocTitle = newDocFile.name;
    await uploadDoc();
  }
  async function deleteDoc(i){
    documents = documents.filter((_,j)=>j!==i);
    await fetch(`${API}/api/content/documents`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ documents }) });
    msg='Document removed ✅';
  }
  async function createSurvey(){
    if(!newSurveyQ){ msg='Type a survey question first'; return; }
    const opts = newSurveyOpts.split('\n').map(x=>x.trim()).filter(Boolean);
    const r = await fetch(`${API}/api/admin/surveys`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify({ question: newSurveyQ, options: opts, isActive: true }) });
    msg = r.ok ? 'Survey created ✅ - parents can vote now' : 'Survey failed ❌';
    if(r.ok){ newSurveyQ=''; loadTab(); }
  }
  async function toggleShowFeedback(id){
    const r = await fetch(`${API}/api/admin/feedback/${id}/toggle-show`, { method:'POST', headers: authHeaders(), credentials:'include' });
    msg = r.ok ? 'Feedback show/hide changed ✅' : 'Failed ❌';
    if(r.ok) loadTab();
  }
  async function loadSurveyResults(id){
    const r = await fetch(`${API}/api/surveys/${id}/results`);
    const d = await r.json().catch(()=>({}));
    surveyResults = { ...surveyResults, [id]: d };
  }
  async function addFaq(){
    if(!newFaqQ || !newFaqA){ msg='Type Question + Answer first'; return; }
    if(!Array.isArray(content.items)) content.items = [];
    content.items = [...content.items, { question: newFaqQ, answer: newFaqA }];
    const r = await fetch(`${API}/api/content/faqs`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify(content) });
    msg = r.ok ? 'FAQ added ✅' : 'Failed ❌'; if(r.ok){ newFaqQ=''; newFaqA=''; }
  }
  async function removeFaq(i){
    content.items = content.items.filter((_,j)=>j!==i);
    await fetch(`${API}/api/content/faqs`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify(content) });
    msg='FAQ removed ✅';
  }
  async function addTender(){
    if(!newTenderTitle){ msg='Type Tender Title first'; return; }
    if(!Array.isArray(content.items)) content.items = [];
    content.items = [...content.items, { title: newTenderTitle, description: newTenderDesc, deadline: newTenderDeadline, documentUrl: newDocFile ? '' : '' }];
    const r = await fetch(`${API}/api/content/tenders`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify(content) });
    msg = r.ok ? 'Tender added ✅ - attach document below in Attach box' : 'Failed ❌'; if(r.ok){ newTenderTitle=''; newTenderDesc=''; newTenderDeadline=''; }
  }
  async function removeTender(i){
    content.items = content.items.filter((_,j)=>j!==i);
    await fetch(`${API}/api/content/tenders`, { method:'POST', headers: authHeaders(), credentials:'include', body: JSON.stringify(content) });
    msg='Tender removed ✅';
  }
  onMount(()=>{ if(loggedIn) loadTab(); });
</script>
<style>
  main{max-width:900px;margin:0 auto;padding:16px;font-family:system-ui}
  input,textarea,select{padding:8px;border:1px solid #ccc;border-radius:6px;width:100%;box-sizing:border-box}
  button{padding:8px 14px;border-radius:6px;border:1px solid #1a5cff;background:#1a5cff;color:#fff;cursor:pointer}
  button.ghost{background:#fff;color:#1a5cff}
  article,fieldset{border:1px solid #ddd;border-radius:8px;padding:12px;margin:10px 0}
  label{font-weight:600;display:block;margin-top:12px}
  small{color:#666}
  nav{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
  img{max-width:100%;border-radius:8px}
</style>
<main>
<h1>Triumph Admin — Director</h1>
{#if !loggedIn}
  <section><p>Login as Director. Just type words, no codes.</p><label>Email <input bind:value={email} /></label><label>Password <input type="password" bind:value={password} /></label><p><button on:click={login}>Login</button></p><p><b>{msg}</b></p></section>
{:else}
  <header><button class="ghost" on:click={logout}>Logout</button> <span>✅ Logged in as Director</span></header>
  <nav>{#each tabs as t}<button class={currentKey===t?'':'ghost'} on:click={()=>{currentKey=t; loadTab();}}>{pretty(t)}</button>{/each}</nav>
  <section>
  <h2>Editing: {pretty(currentKey)}</h2>
  <p><small>Type plain English in the boxes, then press Save.</small></p>
  {#if currentKey==='fees'}
    <fieldset><legend>Fees</legend><label>Registration Fee (UGX) <input type="number" bind:value={fees.registrationFee} /></label><label>Note for Parents <textarea rows="2" bind:value={fees.note}></textarea></label></fieldset>
    <fieldset><legend>Classes &amp; Tuition</legend>{#each fees.rows as row, i}<article><label>Class Name <input bind:value={row.class} placeholder="e.g. Baby Class" /></label><label>Tuition per Term (UGX) <input type="number" bind:value={row.tuition} /></label><p><button class="ghost" on:click={()=>removeRow(i)}>Remove this class</button></p></article>{/each}<p><button class="ghost" on:click={addRow}>+ Add Class</button></p></fieldset>
    <p><button on:click={saveFees} disabled={saving}>{saving?'Saving...':'Save Fees ✅'}</button></p>
  {:else if currentKey==='photos'}
    <fieldset><legend>Add New Photo</legend><label>1. Choose Photo From Your Phone / Laptop <input type="file" accept="image/*" on:change={onFile} /></label>{#if previewUrl}<p><img src={previewUrl} alt="Preview" /></p>{/if}<label>2. Title For This Photo <input bind:value={newPhotoTitle} placeholder="e.g. School Choir 2026" /></label><p><button on:click={uploadPhoto} disabled={uploading}>{uploading?'Uploading...':'Save Photo ✅'}</button></p><p><small>Max 10MB. JPG or PNG.</small></p></fieldset>
    <fieldset><legend>Photos Already On Website ({photos.length})</legend>{#each photos as ph, i}<article><p><b>{ph.title||'Photo'}</b></p><p><small>{ph.url||''}</small></p><p><button class="ghost" on:click={()=>deletePhoto(i)}>Remove Photo</button></p></article>{:else}<p>No photos yet. Add one above.</p>{/each}</fieldset>
  {:else if currentKey==='documents'}
    <fieldset><legend>Add New Document - UNEB, Circular, Form, Fees PDF</legend><label>1. Choose Document (PDF, Word, Excel) <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt" on:change={onDocFile} /></label>{#if newDocFile}<p><small>Chosen: {newDocFile.name}</small></p>{/if}<label>2. Title For Parents - plain words <input bind:value={newDocTitle} placeholder="e.g. UNEB Timetable 2026 - P7" /></label><label>3. Show In Which Section? <select bind:value={newDocSection}><option>Downloads</option><option>Homepage</option><option>News</option><option>Admissions</option><option>Fees</option><option>Academics</option></select></label><p><button on:click={uploadDoc} disabled={uploading}>{uploading?'Uploading...':'Save Document ✅'}</button></p><p><small>Max 10MB. Parents can download without login.</small></p></fieldset>
    <fieldset><legend>Documents Already On Website ({documents.length})</legend>{#each documents as doc, i}<article><p><b>{doc.title||'Document'}</b> — {doc.section||'Downloads'}</p><p><small>{doc.filename||''} • {doc.url||''}</small></p><p><a href={doc.url} target="_blank" rel="noreferrer">Download / View</a> &nbsp; <button class="ghost" on:click={()=>deleteDoc(i)}>Remove Document</button></p></article>{:else}<p>No documents yet. Add one above.</p>{/each}</fieldset>
  {:else if currentKey==='admissions' || currentKey==='recruitment'}
    <p><small>Choose a status for each person. No typing needed.</small></p>
    {#each items as it}<article><h3>{it.childName || it.fullName || it.name || it.applicantName || 'Applicant'}</h3><p>{it.status || 'pending'}</p><p><small>{it.email || it.parentEmail || ''} {it.phone || it.parentPhone || ''} {it.classApplyingFor || it.position || ''}</small></p><p><small>{it.message || it.coverLetter || ''}</small></p><label>Change Status<select value={it.status||'pending'} on:change={(e)=>setStatus(currentKey, it.id, e.target.value)}><option value="pending">Pending — Waiting</option><option value="under_review">Under Review</option><option value="interview_scheduled">Interview Scheduled</option><option value="accepted">Accepted ✅</option><option value="rejected">Rejected ❌</option></select></label></article>{:else}<p>No items yet.</p>{/each}
  {:else if currentKey==='faqs'}
    <fieldset><legend>Add New FAQ - Question Parents Ask</legend><label>Question <input bind:value={newFaqQ} placeholder="e.g. What time does school start?" /></label><label>Answer - plain words <textarea rows="3" bind:value={newFaqA} placeholder="e.g. School starts at 8:00am..." /></label><p><button on:click={addFaq}>Add FAQ ✅</button></p></fieldset>
    <fieldset><legend>FAQs On Website ({(content.items||[]).length})</legend>{#each (content.items||[]) as f, i}<article><h3>Q: {f.question}</h3><p>A: {f.answer}</p><p><button class="ghost" on:click={()=>removeFaq(i)}>Remove</button></p></article>{:else}<p>No FAQs yet.</p>{/each}</fieldset>
  {:else if currentKey==='tenders'}
    <fieldset><legend>Add New Tender - Supply / Construction</legend><label>Tender Title <input bind:value={newTenderTitle} placeholder="e.g. Supply of 200 School Desks" /></label><label>Description <textarea rows="3" bind:value={newTenderDesc} placeholder="What do you need, quantity, conditions..." /></label><label>Deadline Date <input type="date" bind:value={newTenderDeadline} /></label><p><button on:click={addTender}>Add Tender ✅</button></p><p><small>After adding, use Attach box below to attach Tender Document PDF.</small></p></fieldset>
    <fieldset><legend>Tenders On Website ({(content.items||[]).length})</legend>{#each (content.items||[]) as t, i}<article><h3>{t.title}</h3><p>{t.description}</p><p><small>Deadline: {t.deadline}</small></p><p><button class="ghost" on:click={()=>removeTender(i)}>Remove</button></p></article>{:else}<p>No tenders yet.</p>{/each}</fieldset>
  {:else if currentKey==='event-applications'}
    <p><small>Parents who applied for an event. Change status, no typing.</small></p>
    {#each items as it}<article><h3>{it.childName || 'Child'} — {it.eventTitle || ''}</h3><p>{it.status || 'pending'}</p><p><small>Parent: {it.parentName || ''} • Class: {it.childClass || ''} • {it.phone || ''} {it.email || ''}</small></p><p><small>{it.message || ''}</small></p>{#if it.documentUrl}<p><a href={it.documentUrl} target="_blank">View Uploaded File</a></p>{/if}<label>Change Status<select value={it.status||'pending'} on:change={(e)=>setStatus('event-applications', it.id, e.target.value)}><option value="pending">Pending — Waiting</option><option value="under_review">Under Review</option><option value="accepted">Accepted ✅</option><option value="rejected">Rejected ❌</option></select></label></article>{:else}<p>No event applications yet.</p>{/each}
  {:else if currentKey==='feedback'}
    <p><small>Parents feedback. Tick Show on Website to publish as Testimonial.</small></p>
    {#each items as it}<article><h3>{it.parentName || 'Anonymous'} — ⭐ {it.rating || ''} — Class: {it.childClass || ''}</h3><p>{it.message || ''}</p><p><small>Show on website: {it.showOnWebsite ? 'YES ✅' : 'No'} • Status: {it.status || ''}</small></p><p><button on:click={()=>toggleShowFeedback(it.id)}>{it.showOnWebsite ? 'Hide from Website' : 'Show on Website ✅'}</button></p></article>{:else}<p>No feedback yet.</p>{/each}
  {:else if currentKey==='collaborations'}
    <p><small>Organisations wanting to partner. Change status.</small></p>
    {#each items as it}<article><h3>{it.organisationName || ''} — {it.contactPerson || ''}</h3><p>{it.status || 'pending'} • {it.offerType || ''}</p><p><small>{it.email || ''} • {it.phone || ''}</small></p><p><small>{it.message || ''}</small></p>{#if it.documentUrl}<p><a href={it.documentUrl} target="_blank">View Proposal File</a></p>{/if}<label>Change Status<select value={it.status||'pending'} on:change={(e)=>setStatus('collaborations', it.id, e.target.value)}><option value="pending">Pending</option><option value="under_review">Under Review</option><option value="accepted">Accepted ✅</option><option value="rejected">Rejected ❌</option></select></label></article>{:else}<p>No collaborations yet.</p>{/each}
  {:else if currentKey==='surveys'}
    <fieldset><legend>Create New Survey - One Question</legend><label>Question For Parents <input bind:value={newSurveyQ} placeholder="e.g. Should we add school transport?" /></label><label>Options - one per line <textarea rows="3" bind:value={newSurveyOpts}></textarea></label><p><button on:click={createSurvey}>Create Survey ✅</button></p></fieldset>
    <fieldset><legend>Surveys ({items.length})</legend>{#each items as it}<article><h3>{it.question || ''}</h3><p><small>Options: {it.options || ''} • Active: {it.isActive ? 'Yes' : 'No'}</small></p><p><button class="ghost" on:click={()=>loadSurveyResults(it.id)}>Show Results</button></p>{#if surveyResults[it.id]}<p><b>Results:</b> {JSON.stringify(surveyResults[it.id].counts)} • Total: {surveyResults[it.id].total}</p>{/if}</article>{:else}<p>No surveys yet.</p>{/each}</fieldset>
  {:else if currentKey==='donations'}
    <p><small>Donations are view-only.</small></p>
    {#each items as it}<article><h3>{it.donorName || 'Donor'}</h3><p>{it.amount} {it.currency || 'UGX'} — {it.paymentStatus || it.status || ''}</p><p><small>{it.donorEmail || ''} • {it.purpose || ''} • Ref: {it.paymentReference || ''}</small></p></article>{:else}<p>No donations yet.</p>{/each}
  {:else if currentKey==='settings'}
    <fieldset><legend>School Contact — This Replaces The Old Phone Number Everywhere</legend>
    <label>Phone — parents will call this <input bind:value={content.phone} placeholder="e.g. +256 772 123 456" /></label>
    <label>WhatsApp Number <input bind:value={content.whatsapp} placeholder="e.g. 256772123456" /></label>
    <label>Email <input bind:value={content.email} placeholder="e.g. info@triumphchristianschool.org" /></label>
    <label>School Address / Location <textarea rows="2" bind:value={content.address} placeholder="e.g. Kampala, Uganda"></textarea></label>
    </fieldset>
    <p><button on:click={saveContent} disabled={saving}>{saving?'Saving...':'Save Settings ✅'}</button></p>
  {:else if currentKey==='hero'}
    <fieldset><legend>Hero Slides — Big Words On Top Of Homepage Photos (Photos Stay The Same)</legend>
    {#each (content.slides||[]) as s, i}<article><h3>Slide {i+1}</h3><label>Big Title <input bind:value={s.title} /></label><label>Small Subtitle <input bind:value={s.sub} /></label></article>{/each}
    </fieldset>
    <p><button on:click={saveContent} disabled={saving}>{saving?'Saving...':'Save Hero ✅'}</button></p>
  {:else if currentKey==='triumph'}
    <fieldset><legend>Life At Triumph — 6 Cards (Photos Stay The Same)</legend>
    {#each (content.cards||[]) as c, i}<article><h3>Card {i+1}</h3><label>Card Title <input bind:value={c.t} /></label><label>Card Text <textarea rows="2" bind:value={c.d}></textarea></label></article>{/each}
    </fieldset>
    <p><button on:click={saveContent} disabled={saving}>{saving?'Saving...':'Save Life At Triumph ✅'}</button></p>
  {:else}
    {#each Object.keys(content) as key}
      {#if typeof content[key]==='string'}<label>{pretty(key)} {#if key==='text' || key==='description' || key==='body'}<textarea rows="6" style="width:100%" bind:value={content[key]} placeholder="Write as much as you want - no limit"></textarea>{:else if content[key].length>80}<textarea rows="4" bind:value={content[key]}></textarea>{:else}<input bind:value={content[key]} />{/if}</label>
      {:else if typeof content[key]==='number'}<label>{pretty(key)} <input type="number" bind:value={content[key]} /></label>
      {:else if typeof content[key]==='boolean'}<label>{pretty(key)} <select bind:value={content[key]}><option value={true}>Yes</option><option value={false}>No</option></select></label>
      {:else if Array.isArray(content[key])}<label>{pretty(key)} — one per line</label><textarea rows="4" value={(content[key]||[]).join('\n')} on:input={(e)=>content[key]=e.target.value.split('\n')}></textarea>
      {:else if content[key] && typeof content[key]==='object'}<fieldset><legend>{pretty(key)}</legend>{#each Object.keys(content[key]) as sub}{#if typeof content[key][sub]==='string'}<label>{pretty(sub)} {#if content[key][sub].length>80}<textarea rows="3" bind:value={content[key][sub]}></textarea>{:else}<input bind:value={content[key][sub]} />{/if}</label>{:else if typeof content[key][sub]==='number'}<label>{pretty(sub)} <input type="number" bind:value={content[key][sub]} /></label>{:else if typeof content[key][sub]==='boolean'}<label>{pretty(sub)} <select bind:value={content[key][sub]}><option value={true}>Yes</option><option value={false}>No</option></select></label>{/if}{/each}</fieldset>{/if}
    {/each}
    <p><button on:click={saveContent} disabled={saving}>{saving?'Saving...':'Save '+pretty(currentKey)+' ✅'}</button></p>
  {/if}
  {#if currentKey!=='documents'}
  <fieldset><legend>Attach Document / Circular To THIS Section - {pretty(currentKey)}</legend>
    <label>Choose File - PDF, Word, Excel, Photo <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.png" on:change={onDocFile} /></label>
    {#if newDocFile}<p><small>Chosen: {newDocFile.name}</small></p>{/if}
    <label>Title For Parents - plain words <input bind:value={newDocTitle} placeholder="e.g. UNEB Circular, Admission Form, Fees PDF" /></label>
    <p><button on:click={uploadDocForCurrent} disabled={uploading}>{uploading?'Uploading...':'Attach To '+pretty(currentKey)+' ✅'}</button></p>
    <p><small>This file will be saved under Section = {pretty(currentKey)} and also listed in Documents tab.</small></p>
  </fieldset>
  {/if}
  <p><b>{msg}</b></p>
  </section>
{/if}
</main>
