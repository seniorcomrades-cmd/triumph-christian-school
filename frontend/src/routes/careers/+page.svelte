<script>
  import { onMount } from 'svelte';
  let API = 'http://localhost:4000';
  let jobs = $state([]);
  let loading = $state(true);
  onMount(async () => {
    try {
      // try public recruitment list, fallback to empty
      for (let url of [`${API}/api/content/recruitment`, `${API}/api/admin/recruitment`, `${API}/api/recruitment`]) {
        try {
          const r = await fetch(url);
          if (r.ok) {
            const d = await r.json().catch(()=>[]);
            const arr = Array.isArray(d) ? d : (d.data || d.items || []);
            if (arr.length) { jobs = arr; break; }
          }
        } catch(e) {}
      }
    } catch(e) {}
    loading = false;
  });
</script>

<svelte:head><title>Careers at Triumph | Triumph Christian School Uganda</title></svelte:head>

<section class="max-w-5xl mx-auto px-4 py-10">
  <h1 class="text-3xl font-bold text-blue-900">Careers at Triumph</h1>
  <p class="text-slate-600 mt-2">Join our Christ-centered team — nurturing character, excellence in faith &amp; learning, from Baby Class to Primary Seven. "Our God Reigns"</p>

  {#if loading}
    <p class="mt-8">Loading vacancies...</p>
  {:else if jobs.length === 0}
    <div class="mt-8 bg-blue-50 border border-blue-100 rounded p-6">
      <h2 class="font-bold text-blue-900">No vacancies right now</h2>
      <p class="mt-2 text-slate-700">We don't have open paid positions at the moment, but we are always happy to hear from passionate Christian teachers and staff.</p>
      <p class="mt-3">Send your CV + cover letter to: <a class="text-blue-700 underline font-bold" href="mailto:careers@triumphchristianschool.org">careers@triumphchristianschool.org</a></p>
      <a href="/volunteers" class="inline-block mt-4 px-5 py-2.5 bg-orange-500 text-white rounded font-bold">See Volunteer &amp; Intern Opportunities →</a>
    </div>
  {:else}
    <div class="mt-8 space-y-4">
      {#each jobs as j}
        <article class="border rounded p-5 bg-white shadow-sm">
          <h2 class="text-xl font-bold text-blue-900">{j.title || j.position || 'Vacancy'}</h2>
          <p class="text-slate-700 mt-1 whitespace-pre-line">{j.description || j.text || j.details || ''}</p>
          {#if j.deadline}<p class="text-sm mt-2">Deadline: <b>{j.deadline}</b></p>{/if}
          <a href="/admissions" class="inline-block mt-3 px-4 py-2 bg-blue-900 text-white rounded text-sm font-bold">Apply Now</a>
        </article>
      {/each}
    </div>
  {/if}

  <div class="mt-10 bg-slate-50 rounded p-5 text-sm text-slate-600">
    <b>To add a job:</b> Director → /admin → tab <b>recruitment</b> → Add Job. It will appear here automatically.
  </div>
</section>
