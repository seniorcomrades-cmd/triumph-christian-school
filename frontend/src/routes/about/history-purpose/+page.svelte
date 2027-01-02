<script lang="ts">
  let { data } = $props();
  const a = $derived(data.about || {});
  const values = $derived(a.core_values || []);
</script>
<main class="bg-white text-slate-800">
  <section class="bg-gradient-to-br from-blue-900 via-blue-800 to-amber-500 text-white">
    <div class="max-w-6xl mx-auto px-4 py-14 md:py-20 text-center">
      <p class="uppercase tracking-[0.3em] text-amber-300 text-xs font-bold">About Us • Triumph Christian School</p>
      <h1 class="text-4xl md:text-6xl font-black mt-4 leading-tight">Our History<br/><span class="text-amber-300">& Purpose</span></h1>
      <p class="mt-5 text-blue-100 max-w-2xl mx-auto text-lg">Gayaza • Central Uganda • Founded 19 May 2019</p>
      <div class="flex justify-center gap-3 mt-8 flex-wrap">
        <span class="bg-white/15 backdrop-blur px-5 py-2 rounded-full font-semibold">Opened with 7 learners</span>
        <span class="bg-amber-400 text-blue-950 px-5 py-2 rounded-full font-bold">Today: 150 pupils</span>
      </div>
    </div>
  </section>
  <section class="max-w-6xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-5 gap-8 items-start">
    <div class="md:col-span-3">
      <p class="text-blue-700 font-bold uppercase tracking-widest text-sm">Our History</p>
      <h2 class="text-3xl md:text-4xl font-black mt-2 leading-tight">Founded on Faith.<br/>Growing with Purpose.</h2>
      <p class="mt-5 text-lg leading-relaxed text-slate-700">{a.history || a.founding_story}</p>
      <div class="grid grid-cols-2 gap-4 mt-8">
        <div class="bg-blue-50 rounded-2xl p-5 border border-blue-100"><p class="text-4xl font-black text-blue-800">7</p><p class="text-sm font-semibold text-slate-600 mt-1">Learners at opening</p></div>
        <div class="bg-amber-50 rounded-2xl p-5 border border-amber-100"><p class="text-4xl font-black text-amber-600">150</p><p class="text-sm font-semibold text-slate-600 mt-1">Pupils today</p></div>
      </div>
    </div>
    <div class="md:col-span-2 bg-slate-900 text-white rounded-3xl p-6 md:p-7 shadow-xl">
      <p class="text-amber-400 font-bold uppercase tracking-widest text-xs">Our Motto</p>
      <p class="text-3xl font-black mt-3 leading-snug">{a.motto}</p>
      <p class="text-slate-300 mt-4 text-sm leading-relaxed">Quality and Affordable Education for the people of Gayaza and surrounding areas.</p>
    </div>
  </section>
  <section class="max-w-6xl mx-auto px-4 pb-14 grid md:grid-cols-2 gap-6">
    <article class="rounded-3xl border p-7 bg-white shadow-sm"><p class="text-xs font-bold uppercase tracking-widest text-blue-700">Our Vision</p><p class="text-xl md:text-2xl font-semibold leading-relaxed mt-3">{a.vision}</p></article>
    <article class="rounded-3xl border p-7 bg-blue-900 text-white shadow-sm"><p class="text-xs font-bold uppercase tracking-widest text-amber-300">Our Mission</p><p class="text-xl md:text-2xl font-semibold leading-relaxed mt-3">{a.mission}</p></article>
  </section>
  <section class="max-w-6xl mx-auto px-4 pb-14">
    <h2 class="text-2xl md:text-3xl font-black text-center">Core Values</h2>
    <div class="flex flex-wrap justify-center gap-3 mt-6">{#each values as v}<span class="px-5 py-2.5 rounded-full bg-slate-100 border font-semibold">{v}</span>{/each}</div>
  </section>
  <section class="bg-amber-50 border-y border-amber-100">
    <div class="max-w-6xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-5 gap-8 items-start">
      <div class="md:col-span-2">
        <div class="rounded-3xl overflow-hidden shadow-xl bg-white">
          <img src={a.director_photo || '/images/director.jpg'} alt="Luke Muhwezi (PhD), Director" class="w-full h-[380px] object-cover object-top" />
          <div class="p-5 text-center"><p class="font-black text-lg">{a.director_name}</p><p class="text-blue-700 font-semibold text-sm">{a.director_title}</p></div>
        </div>
      </div>
      <div class="md:col-span-3">
        <p class="text-amber-600 font-bold uppercase tracking-widest text-sm">Welcome Message from Director</p>
        <h2 class="text-3xl md:text-4xl font-black mt-2">Welcome to Triumph<br/>Christian School!</h2>
        <p class="mt-5 font-semibold">{a.director_greeting}</p>
        <div class="mt-4 space-y-4 text-slate-700 leading-relaxed text-lg whitespace-pre-line">{a.director_message}</div>
        <p class="mt-6 font-black">Warm regards,</p>
        <p class="font-black text-lg">{a.director_name},</p>
        <p class="text-blue-700 font-semibold">{a.director_title}</p>
      </div>
    </div>
  </section>
  <footer class="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-slate-500"><p>Triumph Christian School • Gayaza, Central Uganda</p><p class="mt-1 font-semibold text-slate-700">{a.motto}</p></footer>
</main>
