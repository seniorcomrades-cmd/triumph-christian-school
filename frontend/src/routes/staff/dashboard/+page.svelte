<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { API_BASE, postJson } from '$lib/api';

  let staff = $state<{ fullName: string; role: string; title: string } | null>(null);
  let activeTab = $state<'admissions' | 'recruitment' | 'donations'>('admissions');
  let admissions = $state<any[]>([]);
  let recruitment = $state<any[]>([]);
  let donations = $state<any[]>([]);
  let loading = $state(true);

  const statuses = ['pending', 'under_review', 'interview_scheduled', 'accepted', 'rejected'];

  async function fetchAll() {
    loading = true;
    const [admRes, recRes, donRes] = await Promise.all([
      fetch(`${API_BASE}/admin/admissions`, { credentials: 'include' }),
      fetch(`${API_BASE}/admin/recruitment`, { credentials: 'include' }),
      fetch(`${API_BASE}/admin/donations`, { credentials: 'include' }),
    ]);

    if (admRes.status === 401) {
      await goto('/staff/login');
      return;
    }

    admissions = await admRes.json();
    recruitment = await recRes.json();
    donations = await donRes.json();
    loading = false;
  }

  async function updateStatus(kind: 'admissions' | 'recruitment', id: number, status: string) {
    await fetch(`${API_BASE}/admin/${kind}/${id}/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    await fetchAll();
  }

  async function handleLogout() {
    await postJson('/auth/logout', {});
    sessionStorage.removeItem('tcs_staff');
    await goto('/staff/login');
  }

  onMount(() => {
    const saved = sessionStorage.getItem('tcs_staff');
    if (saved) staff = JSON.parse(saved);
    fetchAll();
  });
</script>

<header class="bg-[#0B2545] text-white py-10 px-4 sm:px-6 lg:px-8 border-b-4 border-orange-500">
  <section class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
    <article>
      <p class="text-orange-400 font-extrabold uppercase tracking-wider text-xs">Administration Dashboard</p>
      <h1 class="text-2xl sm:text-3xl font-extrabold mt-1">Welcome, {staff?.fullName ?? 'School Leadership'}</h1>
      {#if staff?.title}<p class="text-blue-200 text-sm mt-0.5">{staff.title}</p>{/if}
    </article>
    <button type="button" onclick={handleLogout} class="px-4 py-2 rounded-md border border-orange-400 text-orange-300 hover:bg-orange-500 hover:text-white text-sm font-bold transition">
      Sign Out
    </button>
  </section>
</header>

<section class="py-10 px-4 sm:px-6 lg:px-8 bg-[#EFF6FF] min-h-[70vh]">
  <article class="max-w-7xl mx-auto space-y-8">
    <dl class="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <article class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#1D4E89]">
        <dt class="text-xs font-bold uppercase text-slate-500">Student Applications</dt>
        <dd class="text-3xl font-extrabold text-[#0B2545] mt-1">{admissions.length}</dd>
      </article>
      <article class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
        <dt class="text-xs font-bold uppercase text-slate-500">Volunteers, Interns &amp; Staff</dt>
        <dd class="text-3xl font-extrabold text-[#0B2545] mt-1">{recruitment.length}</dd>
      </article>
      <article class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#0B2545]">
        <dt class="text-xs font-bold uppercase text-slate-500">Sponsorship &amp; Fee Pledges</dt>
        <dd class="text-3xl font-extrabold text-[#0B2545] mt-1">{donations.length}</dd>
      </article>
    </dl>

    <a href="/staff/dashboard/fees" class="px-5 py-2.5 rounded-lg text-sm font-bold bg-orange-500 text-white">School Fees</a>
    <nav aria-label="Dashboard sections" class="flex flex-wrap gap-3 border-b border-blue-200 pb-3">
      <button type="button" onclick={() => (activeTab = 'admissions')} class="px-5 py-2.5 rounded-lg text-sm font-bold transition {activeTab === 'admissions' ? 'bg-[#0B2545] text-white' : 'bg-white text-[#0B2545] hover:bg-blue-100'}">
        Student Admissions ({admissions.length})
      </button>
      <button type="button" onclick={() => (activeTab = 'recruitment')} class="px-5 py-2.5 rounded-lg text-sm font-bold transition {activeTab === 'recruitment' ? 'bg-[#0B2545] text-white' : 'bg-white text-[#0B2545] hover:bg-blue-100'}">
        Volunteers &amp; Staff ({recruitment.length})
      </button>
      <button type="button" onclick={() => (activeTab = 'donations')} class="px-5 py-2.5 rounded-lg text-sm font-bold transition {activeTab === 'donations' ? 'bg-[#0B2545] text-white' : 'bg-white text-[#0B2545] hover:bg-blue-100'}">
        Giving &amp; Tuition Pledges ({donations.length})
      </button>
    </nav>

    {#if loading}
      <p class="text-slate-600 font-semibold">Loading records...</p>
    {:else if activeTab === 'admissions'}
      <figure class="m-0 overflow-x-auto bg-white rounded-xl shadow border border-blue-100">
        <table class="w-full text-left border-collapse text-sm">
          <thead class="bg-[#0B2545] text-white">
            <tr>
              <th scope="col" class="py-3.5 px-4">Ref Code</th>
              <th scope="col" class="py-3.5 px-4">Pupil Name</th>
              <th scope="col" class="py-3.5 px-4">Class</th>
              <th scope="col" class="py-3.5 px-4">Origin</th>
              <th scope="col" class="py-3.5 px-4">Guardian Contact</th>
              <th scope="col" class="py-3.5 px-4">Sponsorship</th>
              <th scope="col" class="py-3.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            {#each admissions as item}
              <tr>
                <th scope="row" class="py-3.5 px-4 font-bold text-[#1D4E89]">{item.referenceCode}</th>
                <td class="py-3.5 px-4 font-semibold">{item.studentFirstName} {item.studentLastName}</td>
                <td class="py-3.5 px-4">{item.applyingForClass}</td>
                <td class="py-3.5 px-4 capitalize">{item.applicantOrigin}</td>
                <td class="py-3.5 px-4">
                  <span class="block font-medium">{item.guardianName}</span>
                  <small class="text-slate-500">{item.guardianPhone} • {item.guardianEmail}</small>
                </td>
                <td class="py-3.5 px-4">{item.needsSponsorship ? 'Requested' : 'Self-Sponsored'}</td>
                <td class="py-3.5 px-4">
                  <select value={item.status} onchange={(e) => updateStatus('admissions', item.id, e.currentTarget.value)} class="rounded-md border-slate-300 text-xs font-bold py-1.5 px-2">
                    {#each statuses as st}<option value={st}>{st.replace('_', ' ')}</option>{/each}
                  </select>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </figure>
    {:else if activeTab === 'recruitment'}
      <figure class="m-0 overflow-x-auto bg-white rounded-xl shadow border border-blue-100">
        <table class="w-full text-left border-collapse text-sm">
          <thead class="bg-[#0B2545] text-white">
            <tr>
              <th scope="col" class="py-3.5 px-4">Applicant</th>
              <th scope="col" class="py-3.5 px-4">Role</th>
              <th scope="col" class="py-3.5 px-4">Specialization</th>
              <th scope="col" class="py-3.5 px-4">Country &amp; Start</th>
              <th scope="col" class="py-3.5 px-4">Contact</th>
              <th scope="col" class="py-3.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            {#each recruitment as item}
              <tr>
                <th scope="row" class="py-3.5 px-4 font-bold text-[#0B2545]">{item.fullName}</th>
                <td class="py-3.5 px-4 capitalize">{item.type.replace('_', ' ')}</td>
                <td class="py-3.5 px-4">{item.specialization}</td>
                <td class="py-3.5 px-4">{item.country} ({item.availabilityStart})</td>
                <td class="py-3.5 px-4">
                  <span class="block">{item.email}</span>
                  <small class="text-slate-500">{item.phone}</small>
                </td>
                <td class="py-3.5 px-4">
                  <select value={item.status} onchange={(e) => updateStatus('recruitment', item.id, e.currentTarget.value)} class="rounded-md border-slate-300 text-xs font-bold py-1.5 px-2">
                    {#each statuses as st}<option value={st}>{st.replace('_', ' ')}</option>{/each}
                  </select>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </figure>
    {:else}
      <figure class="m-0 overflow-x-auto bg-white rounded-xl shadow border border-blue-100">
        <table class="w-full text-left border-collapse text-sm">
          <thead class="bg-[#0B2545] text-white">
            <tr>
              <th scope="col" class="py-3.5 px-4">Reference</th>
              <th scope="col" class="py-3.5 px-4">Donor / Payer</th>
              <th scope="col" class="py-3.5 px-4">Purpose</th>
              <th scope="col" class="py-3.5 px-4">Amount</th>
              <th scope="col" class="py-3.5 px-4">Payment Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            {#each donations as item}
              <tr>
                <th scope="row" class="py-3.5 px-4 font-bold text-orange-600">{item.paymentReference}</th>
                <td class="py-3.5 px-4">
                  <span class="block font-semibold text-[#0B2545]">{item.donorName}</span>
                  <small class="text-slate-500">{item.donorEmail}</small>
                </td>
                <td class="py-3.5 px-4 capitalize">{item.purpose.replace('_', ' ')}</td>
                <td class="py-3.5 px-4 font-bold text-[#0B2545]">{item.currency} {Number(item.amount).toLocaleString()}</td>
                <td class="py-3.5 px-4 capitalize">{item.paymentStatus}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </figure>
    {/if}
  </article>
</section>