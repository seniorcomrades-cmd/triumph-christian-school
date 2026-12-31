<script lang="ts">
  import { onMount } from 'svelte';
  import { API_BASE } from '$lib/api';
  let fees = $state({ registrationFee: 50000, rows: [{ class: 'Baby - Top', day: 0, boarding: 0 }], note: '' });
  let msg = $state('');
  let saving = $state(false);
  onMount(async () => {
    try {
      const r = await fetch(`${API_BASE}/content/fees`, { credentials: 'include' });
      const d = await r.json();
      if (d && d.rows) fees = d;
    } catch {}
  });
  function addRow() { fees.rows = [...fees.rows, { class: '', day: 0, boarding: 0 }]; }
  function delRow(i: number) { fees.rows = fees.rows.filter((_, j) => j !== i); }
  async function save() {
    saving = true; msg = 'Saving...';
    const r = await fetch(`${API_BASE}/content/fees`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fees) });
    msg = r.ok ? 'Fees saved!' : 'Failed - are you logged in?';
    saving = false;
  }
</script>
<section class="py-10 px-4 bg-[#EFF6FF] min-h-[70vh]">
  <article class="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">
    <h1 class="text-2xl font-extrabold">School Fees - Edit from Dashboard</h1>
    <label class="block font-bold mt-6">Registration Fee (UGX)</label>
    <input type="number" bind:value={fees.registrationFee} class="border rounded-md p-2 w-full" />
    {#each fees.rows as row, i}
      <div class="flex gap-2 mt-2">
        <input bind:value={row.class} placeholder="Class e.g. P1 - P3" class="border rounded p-2 flex-1" />
        <input type="number" bind:value={row.day} placeholder="Day" class="border rounded p-2 w-32" />
        <input type="number" bind:value={row.boarding} placeholder="Boarding" class="border rounded p-2 w-32" />
        <button onclick={() => delRow(i)} class="text-red-600 font-bold">Delete</button>
      </div>
    {/each}
    <button onclick={addRow} class="mt-3 px-4 py-2 border rounded-lg font-bold">+ Add Class</button>
    <label class="block font-bold mt-6">Note</label>
    <input bind:value={fees.note} class="border rounded-md p-2 w-full" placeholder="Fees per term..." />
    <button onclick={save} disabled={saving} class="mt-6 px-6 py-3 bg-orange-500 text-white font-bold rounded-lg">Save Fees</button>
    <p class="mt-2 font-semibold">{msg}</p>
    <a href="/staff/dashboard">Back to Dashboard</a>
  </article>
</section>
