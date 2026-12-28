<script>
  import { onMount, onDestroy } from 'svelte';
  let slides = [
    { img: '/images/hero-campus.jpg', title: 'Welcome to Triumph Christian School', sub: 'Faith • Excellence • Character — Kampala' },
    { img: '/images/kindergarten-dance.jpg', title: 'Joyful Learning from the Start', sub: 'Kindergarten — where love for learning begins' },
    { img: '/images/primary-dance.jpg', title: 'Confidence in Every Child', sub: 'Primary — talent, discipline & teamwork' },
    { img: '/images/crafts-exhibition.jpg', title: 'Creativity on Display', sub: 'Crafts Exhibition — hands that create' },
    { img: '/images/chapel-worship.jpg', title: 'Grounded in Faith', sub: 'Chapel — worship, values & community' },
    { img: '/images/chapel-service.jpg', title: 'A School That Prays Together', sub: 'Weekly chapel service with our chaplaincy' }
  ];
  let current = 0;
  let timer;
  onMount(() => { timer = setInterval(() => current = (current + 1) % slides.length, 5000); });
  onDestroy(() => clearInterval(timer));
</script>

<style>
  @keyframes kenburns { from { transform: scale(1) translate(0,0); } to { transform: scale(1.25) translate(-2%, -2%); } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  .kenburns { animation: kenburns 9s ease-in-out infinite alternate; }
  .fade-up { animation: fadeUp 0.8s ease both; }
  .card { transition: transform .35s ease, box-shadow .35s ease; }
  .card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 20px 40px rgba(0,0,0,.18); }
  .card img { transition: transform .6s ease; }
  .card:hover img { transform: scale(1.08); }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .marquee { animation: marquee 22s linear infinite; }
</style>

<!-- HERO SLIDER -->
<section class="relative h-[78vh] min-h-[520px] overflow-hidden bg-slate-900">
  {#each slides as s, i}
    <div class="absolute inset-0 transition-opacity duration-1000" style="opacity:{i === current ? 1 : 0}">
      <img src={s.img} alt={s.title} class="kenburns h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"></div>
    </div>
  {/each}
  <div class="fade-up relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
    <img src="/images/logo.png" alt="Triumph logo" class="mb-4 h-20 w-20 rounded-full bg-white p-1 object-contain shadow-xl" />
    <h1 class="max-w-3xl text-4xl font-black leading-tight md:text-6xl">{slides[current].title}</h1>
    <p class="mt-3 text-lg text-white/90 md:text-xl">{slides[current].sub}</p>
    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <a href="/admissions" class="rounded-full bg-orange-500 px-7 py-3.5 font-bold shadow-lg hover:bg-orange-600">Apply Now →</a>
      <a href="/giving" class="rounded-full bg-white px-7 py-3.5 font-bold text-slate-900 shadow-lg hover:bg-slate-100">Give / Support</a>
    </div>
    <div class="mt-8 flex gap-2">
      {#each slides as _, i}
        <button on:click={() => current = i} class="h-2.5 rounded-full transition-all {i === current ? 'w-8 bg-orange-500' : 'w-2.5 bg-white/60'}" aria-label="Slide {i+1}"></button>
      {/each}
    </div>
  </div>
  <button on:click={() => current = (current - 1 + slides.length) % slides.length} class="absolute left-3 top-1/2 z-10 rounded-full bg-black/40 px-3 py-2 text-white text-xl">‹</button>
  <button on:click={() => current = (current + 1) % slides.length} class="absolute right-3 top-1/2 z-10 rounded-full bg-black/40 px-3 py-2 text-white text-xl">›</button>
</section>

<!-- MARQUEE -->
<div class="overflow-hidden bg-orange-500 py-2.5 text-white font-bold whitespace-nowrap">
  <div class="marquee inline-flex gap-8"><span>✦ FAITH &nbsp; ✦ EXCELLENCE &nbsp; ✦ CHARACTER &nbsp; ✦ DISCIPLINE &nbsp; ✦ SERVICE &nbsp;</span><span>✦ FAITH &nbsp; ✦ EXCELLENCE &nbsp; ✦ CHARACTER &nbsp; ✦ DISCIPLINE &nbsp; ✦ SERVICE &nbsp;</span></div>
</div>

<!-- PROGRAMS / GALLERY -->
<section class="mx-auto max-w-6xl px-4 py-12">
  <h2 class="text-center text-3xl font-black text-slate-900">Life at Triumph</h2>
  <p class="mt-2 text-center text-slate-600">Tap any card — photos zoom, cards lift, just like Kings.</p>
  <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {#each [{img:'/images/kindergarten-dance.jpg',t:'Kindergarten',d:'Play, dance, phonics & faith-filled beginnings.'},{img:'/images/primary-dance.jpg',t:'Exhibition',d:'Hands-on learning on display — crafts, food & pupil projects.'},{img:'/images/crafts-exhibition.jpg',t:'Chapel Service',d:'Weekly worship with our chaplaincy, prayer & the Word.'},{img:'/images/chapel-worship.jpg',t:'Creativity',d:'Art, crafts & hands-on exhibitions.'},{img:'/images/chapel-service.jpg',t:'Sports & Games',d:'Teamwork, fitness & confidence on the field.'},{img:'/images/hero-campus.jpg',t:'Dance & Joy',d:'Music, dance & happy beginnings in colour.'}] as c}
      <article class="card overflow-hidden rounded-2xl bg-white shadow-md">
        <div class="h-52 overflow-hidden"><img src={c.img} alt={c.t} class="h-full w-full object-cover" /></div>
        <div class="p-5"><h3 class="text-xl font-bold">{c.t}</h3><p class="mt-1 text-slate-600">{c.d}</p></div>
      </article>
    {/each}
  </div>
  <div class="mt-10 flex flex-wrap justify-center gap-3">
    <a href="/admissions" class="rounded-full bg-green-700 px-7 py-3 font-bold text-white">Start Application →</a>
    <a href="/volunteers" class="rounded-full border-2 border-slate-900 px-7 py-3 font-bold">Volunteer With Us</a>
  </div>
</section>

<!-- STICKY MOBILE APPLY -->
<div class="fixed bottom-0 left-0 right-0 z-50 flex gap-2 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur md:hidden">
  <a href="/admissions" class="flex-1 rounded-full bg-orange-500 py-3 text-center font-bold text-white">Apply Now</a>
  <a href="tel:+256700000000" class="rounded-full border px-5 py-3 font-bold">Call</a>
</div>
<div class="h-16 md:hidden"></div>
