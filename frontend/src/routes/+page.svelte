<script>
  let API = typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:4000' : 'https://triumph-christian-school.onrender.com';
  let cmsSports = $state('');
  let cms = $state({});
  function unwrap(v){ if(!v||typeof v!=='object') return {}; return v.content||v.data||v; }
  let settings = $derived(unwrap(cms.settings));
  let heroData = $derived(unwrap(cms.hero));
  let triumphData = $derived(unwrap(cms.triumph));
  let phone = $derived(settings.phone || settings.title || '');
  let phoneHref = $derived(phone ? 'tel:' + String(phone).replace(/[^+0-9]/g,'') : '');
  let whatsappHref = $derived(settings.whatsapp ? 'https://wa.me/' + String(settings.whatsapp).replace(/[^0-9]/g,'') : '');
  async function loadCms(key){
    try{ const r = await fetch(`${API}/api/content/${key}`); if(!r.ok) return; const d = await r.json().catch(()=>({}));
      if(d && typeof d==='object' && Object.keys(d).length) cms = {...cms, [key]: d};
    }catch(e){}
  }
  let lifeCardsDefault = $derived([{img:'/images/kindergarten-dance.jpg',t:'Kindergarten',d:'Play, dance, phonics & faith-filled beginnings.'},{img:'/images/primary-dance.jpg',t:'Exhibition',d:'Hands-on learning on display — crafts, food & pupil projects.'},{img:'/images/crafts-exhibition.jpg',t:'Chapel Service',d:'Weekly worship with our chaplaincy, prayer & the Word.'},{img:'/images/chapel-worship.jpg',t:'Creativity',d:'Art, crafts & hands-on exhibitions.'},{img:'/images/chapel-service.jpg',t:'Sports & Games',d: cmsSports || 'Volleyball with visiting coach, Football, teamwork, fitness & confidence on the field.'},{img:'/images/hero-campus.jpg',t:'Dance & Joy',d:'Music, dance & happy beginnings in colour.'}]);
  let lifeCards = $derived(Array.isArray(triumphData.cards) && triumphData.cards.length ? triumphData.cards.map((c,i)=>({img: c.img || lifeCardsDefault[i]?.img || '/images/hero-campus.jpg', t: c.t || c.title || lifeCardsDefault[i]?.t || '', d: c.d || c.text || c.desc || lifeCardsDefault[i]?.d || ''})) : lifeCardsDefault);
  onMount(async () => {
    try {
      const r = await fetch(`${API}/api/content/sports`);
      if (!r.ok) return;
      const j = await r.json();
      const c = j.content || j.data || j || {};
      const vals = [];
      if (typeof c === 'string') vals.push(c);
      else if (Array.isArray(c)) vals.push(...c.map(x => typeof x === 'string' ? x : (x?.title || x?.name || x?.description || '')));
      else if (typeof c === 'object') {
        for (const v of Object.values(c)) {
          if (typeof v === 'string' && v.trim()) vals.push(v);
          else if (Array.isArray(v)) vals.push(...v.map(x => typeof x === 'string' ? x : (x?.title || x?.name || x?.description || '')));
        }
      }
      const txt = vals.filter(Boolean).join(' • ').trim();
      if (txt) cmsSports = txt;
      for (const k of ['home','about','academics','fees','admissions-info','contact','news','events','staff','testimonials','faqs','tenders','settings','hero','triumph']) loadCms(k);
    } catch(e) {}
  });

  import { onMount, onDestroy } from 'svelte';
  let slidesDefault = [
    { img: '/images/hero-campus.jpg', title: 'Welcome to Triumph Christian School', sub: 'Faith • Excellence • Character — Kampala' },
    { img: '/images/kindergarten-dance.jpg', title: 'Joyful Learning from the Start', sub: 'Kindergarten — where love for learning begins' },
    { img: '/images/primary-dance.jpg', title: 'Confidence in Every Child', sub: 'Primary — talent, discipline & teamwork' },
    { img: '/images/crafts-exhibition.jpg', title: 'Creativity on Display', sub: 'Crafts Exhibition — hands that create' },
    { img: '/images/chapel-worship.jpg', title: 'Grounded in Faith', sub: 'Chapel — worship, values & community' },
    { img: '/images/chapel-service.jpg', title: 'A School That Prays Together', sub: 'Weekly chapel service with our chaplaincy' }
  ];
  let slides = $derived(Array.isArray(heroData.slides) && heroData.slides.length ? heroData.slides.map((s,i)=>({img: s.img || slidesDefault[i]?.img || '/images/hero-campus.jpg', title: s.title || slidesDefault[i]?.title || '', sub: s.sub || s.text || slidesDefault[i]?.sub || ''})) : slidesDefault);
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
    {#each lifeCards as c}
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


<!-- CMS SECTIONS - styled like Life at Triumph -->
<section class="mx-auto max-w-6xl px-4 py-8">
  <div class="grid gap-5 md:grid-cols-2">
    {#if cms.about?.title || cms.about?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.about?.title || 'About Us'}</h2><p class="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">{cms.about?.text || ''}</p></div></article>
    {/if}
    {#if cms.academics?.title || cms.academics?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.academics?.title || 'Academics'}</h2><p class="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">{cms.academics?.text || ''}</p></div></article>
    {/if}
    {#if cms['admissions-info']?.title || cms['admissions-info']?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500 md:col-span-2"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms['admissions-info']?.title || 'Admissions'}</h2><p class="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">{cms['admissions-info']?.text || ''}</p><a href="/admissions" class="mt-4 inline-block rounded-full bg-green-700 px-6 py-3 font-bold text-white">Start Application →</a></div></article>
    {/if}
    {#if cms.fees?.note || (cms.fees?.rows && cms.fees.rows.length)}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700 md:col-span-2"><div class="p-6"><h2 class="text-xl font-black text-slate-900">Fees</h2>{#if cms.fees?.note}<p class="mt-2 text-slate-600 whitespace-pre-line">{cms.fees.note}</p>{/if}{#if cms.fees?.rows?.length}<div class="mt-4 overflow-hidden rounded-xl border"><table class="w-full text-left text-sm"><thead><tr class="bg-slate-100"><th class="p-3">Class</th><th class="p-3">Tuition</th></tr></thead><tbody>{#each cms.fees.rows as r}<tr class="border-t"><td class="p-3">{r.class}</td><td class="p-3">{r.tuition}</td></tr>{/each}</tbody></table></div>{/if}</div></article>
    {/if}
    {#if cms.news?.title || cms.news?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.news?.title || 'News'}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">{cms.news?.text || ''}</p></div></article>
    {/if}
    {#if cms.events?.title || cms.events?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.events?.title || 'Events'}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">{cms.events?.text || ''}</p></div></article>
    {/if}
    {#if cms.staff?.title || cms.staff?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.staff?.title || 'Our Staff'}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">{cms.staff?.text || ''}</p></div></article>
    {/if}
    {#if cms.testimonials?.title || cms.testimonials?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.testimonials?.title || 'Testimonials'}</h2><p class="mt-2 text-slate-600 italic whitespace-pre-line">{cms.testimonials?.text || ''}</p></div></article>
    {/if}
    {#if cms.faqs?.title || cms.faqs?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.faqs?.title || 'FAQs'}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">{cms.faqs?.text || ''}</p></div></article>
    {/if}
    {#if cms.tenders?.title || cms.tenders?.text}
    <article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">{cms.tenders?.title || 'Tenders'}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">{cms.tenders?.text || ''}</p></div></article>
    {/if}
    {#if cms.contact?.title || cms.contact?.text}
    <article class="overflow-hidden rounded-2xl bg-slate-900 shadow-md md:col-span-2"><div class="p-6"><h2 class="text-xl font-black text-white">{cms.contact?.title || 'Contact Us'}</h2><p class="mt-2 text-slate-300 whitespace-pre-line">{cms.contact?.text || ''}</p>{#if phone}<a href={phoneHref} class="mt-4 inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white">Call Us — {phone}</a>{/if}</div></article>
    {/if}
  </div>
</section>

<!-- STICKY MOBILE APPLY -->
<div class="fixed bottom-0 left-0 right-0 z-50 flex gap-2 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur md:hidden">
  <a href="/admissions" class="flex-1 rounded-full bg-orange-500 py-3 text-center font-bold text-white">Apply Now</a>
  {#if phone}<a href={phoneHref} class="rounded-full border px-5 py-3 font-bold">Call — {phone}</a>{/if}
</div>
<div class="h-16 md:hidden"></div>
