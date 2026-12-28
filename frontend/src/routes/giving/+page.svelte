<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { API_BASE, postJson } from '$lib/api';

  let donorName = $state('');
  let donorEmail = $state('');
  let purpose = $state('general_fund');
  let currency = $state('UGX');
  let amount: number | string = $state('');
  let loading = $state(false);
  let error = $state('');

  let children = $state<any[]>([]);
  let selectedChildId = $state<number | undefined>(undefined);
  let selectedChildName = $state('');

  onMount(async () => {
    const res = await fetch(`${API_BASE}/sponsorship/children`);
    if (res.ok) children = await res.json();
    const childId = page.url.searchParams.get('child');
    if (childId) {
      const found = children.find((c: any) => String(c.id) === childId);
      if (found) chooseChild(found);
    }
  });

  function chooseChild(child: any) {
    selectedChildId = child.id;
    selectedChildName = child.displayName;
    purpose = 'child_sponsorship';
    currency = 'USD';
    amount = Number(child.monthlyGoalUsd) || 35;
    document.getElementById('giving-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function handleSubmit() {
    loading = true;
    error = '';
    try {
      const data = await postJson<{ paymentReference: string }>(`/giving`, {
        donorName, donorEmail, purpose, currency, amount: Number(amount), childId: selectedChildId,
      });
      const checkout = await postJson<{ checkoutUrl: string }>(`/giving/checkout/${data.paymentReference}`, {});
      window.location.href = checkout.checkoutUrl;
    } catch (e: any) {
      error = e.message || 'Something went wrong';
      loading = false;
    }
  }
</script>

<div class="max-w-5xl mx-auto p-6">
  <h1 class="text-3xl font-bold mb-2 text-center">Give to Triumph</h1>
  <p class="text-gray-600 mb-8 text-center">Partner with Triumph Christian School Uganda. Pay with Mobile Money or Card via Flutterwave.</p>

  <!-- YOUR SNIPPET GOES HERE - START -->
  {#if children.length > 0}
    <section aria-labelledby="sponsor-directory-heading" class="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-blue-100 rounded-2xl mb-8">
      <article class="max-w-5xl mx-auto">
        <header class="mb-8 text-center">
          <p class="text-orange-600 font-extrabold uppercase tracking-wider text-xs">Change a Life Today</p>
          <h2 id="sponsor-directory-heading" class="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
            Pupils Waiting for a Sponsor
          </h2>
        </header>
        <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {#each children as child}
            <li>
              <article class="group bg-[#EFF6FF]/60 rounded-2xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition flex flex-col h-full">
                <figure class="relative h-56 m-0 overflow-hidden">
                  <img src={child.photoUrl} alt={child.displayName} class="w-full h-full object-cover" />
                  <figcaption class="absolute top-3 left-3 bg-[#0B2545] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {child.classLevel} • Age {child.age}
                  </figcaption>
                </figure>
                <section class="p-5 flex-1 flex flex-col justify-between">
                  <header>
                    <h3 class="text-lg font-extrabold text-[#0B2545]">{child.displayName}</h3>
                    <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">{child.story}</p>
                  </header>
                  <button
                    type="button"
                    onclick={() => chooseChild(child)}
                    class="mt-4 w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition"
                  >
                    Sponsor {child.displayName} (${child.monthlyGoalUsd}/mo)
                  </button>
                </section>
              </article>
            </li>
          {/each}
        </ul>
      </article>
    </section>
  {/if}
  <!-- YOUR SNIPPET ENDS HERE -->

  {#if error}
    <p class="bg-red-50 text-red-600 p-3 rounded mb-4 max-w-xl mx-auto">{error}</p>
  {/if}

  <form id="giving-form" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-4 max-w-xl mx-auto">
    {#if selectedChildName}
      <p class="bg-green-50 text-green-800 p-3 rounded">Sponsoring: <strong>{selectedChildName}</strong></p>
    {/if}
    <input required placeholder="Full Name" bind:value={donorName} class="w-full border p-3 rounded" />
    <input required type="email" placeholder="Email" bind:value={donorEmail} class="w-full border p-3 rounded" />
    <select bind:value={purpose} class="w-full border p-3 rounded">
      <option value="general_fund">General Fund</option>
      <option value="child_sponsorship">Child Sponsorship</option>
      <option value="building_fund">Building Fund</option>
      <option value="feeding_program">Feeding Program</option>
    </select>
    <div class="flex gap-3">
      <select bind:value={currency} class="border p-3 rounded">
        <option value="UGX">UGX - Uganda Shillings</option>
        <option value="USD">USD - Dollars</option>
      </select>
      <input required type="number" placeholder="Amount" bind:value={amount} class="flex-1 border p-3 rounded" />
    </div>
    <button disabled={loading} class="w-full bg-green-700 text-white py-3 rounded font-bold">
      {loading ? 'Redirecting to payment...' : `Give ${currency} ${amount}`}
    </button>
  </form>
</div>