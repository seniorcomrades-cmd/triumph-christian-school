<script lang="ts">
  import '../app.css';
  let { children } = $props();
  let mobileMenuOpen = $state(false);
</script>

<aside aria-label="School highlights" class="bg-[#071930] text-blue-100 text-xs py-2 px-4 border-b border-blue-900/60">
  <ul class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
    <li>Uganda UNEB Curriculum • Kindergarten (Baby–Top Class) &amp; Primary (P1–P7)</li>
    <li class="flex items-center gap-4 font-semibold">
      <a href="mailto:info@triumphchristianschool.org" class="hidden md:inline hover:text-orange-400">
        info@triumphchristianschool.org
      </a>
      <a href="/careers" class="hover:text-white">Careers</a></li><li><a href="/volunteers" class="hover:text-orange-400 transition">Volunteers &amp; Careers</a>
      <a href="/staff/login" class="text-blue-300 hover:text-white transition">Staff Portal</a>
    </li>
  </ul>
</aside>

<header class="sticky top-0 z-50 bg-[#0B2545]/95 backdrop-blur-md text-white shadow-lg">
  <nav aria-label="Primary navigation" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
    <a href="/" class="flex items-center gap-3 group">
      <img
        src="/images/logo.png"
        alt="Triumph Christian School Logo"
        class="h-12 w-12 rounded-full bg-white p-1 object-contain shadow group-hover:scale-105 transition"
      />
      <strong class="flex flex-col leading-none">
        <span class="text-lg sm:text-xl font-extrabold tracking-tight">TRIUMPH CHRISTIAN</span>
        <span class="text-xs tracking-widest text-orange-400 font-bold uppercase mt-1">School • Uganda</span>
      </strong>
    </a>

    <ul class="hidden lg:flex items-center gap-7 text-sm font-semibold">
      <li class="relative"><details class="group"><summary class="cursor-pointer hover:text-orange-400 transition list-none">About Us ▾</summary><ul class="absolute left-0 top-full mt-2 w-64 bg-blue-950 border border-white/10 rounded-xl shadow-xl p-2 z-50"><li><a href="/about/history-purpose" class="block px-3 py-2 rounded-lg hover:bg-white/10">History &amp; Purpose</a></li><li><a href="/about/headteacher-message" class="block px-3 py-2 rounded-lg hover:bg-white/10">Message from the Head Teacher</a></li><li><a href="/about/history-purpose" class="block px-3 py-2 rounded-lg hover:bg-white/10">Message from the Director</a></li></ul></details></li>
      <li><a href="/#christian-values" class="hover:text-orange-400 transition">Christian Values</a></li>
      <li><a href="/#academics" class="hover:text-orange-400 transition">Academics (UNEB)</a></li>
      <li><a href="/#sports-arts" class="hover:text-orange-400 transition">Sports, Arts &amp; Clubs</a></li>
      <li><a href="/admissions" class="hover:text-orange-400 transition">Admissions &amp; Tuition</a></li>
    </ul>

    <ul class="hidden sm:flex items-center gap-3">
      <li>
        <a
          href="/giving"
          class="inline-block px-4 py-2.5 rounded-md border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white text-sm font-bold transition"
        >
          Sponsor / Donate
        </a>
      </li>
      <li>
        <a
          href="/admissions"
          class="inline-block px-5 py-2.5 rounded-md bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-md transition"
        >
          Apply Online
        </a>
      </li>
    </ul>

    <button
      type="button"
      onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
      class="lg:hidden p-2 rounded-md text-white hover:bg-blue-900"
      aria-expanded={mobileMenuOpen}
      aria-label="Toggle Menu"
    >
      ☰
    </button>
  </nav>

  {#if mobileMenuOpen}
    <nav aria-label="Mobile navigation" class="lg:hidden bg-[#0B2545] border-t border-blue-800 px-6 py-4">
      <ul class="space-y-3 text-sm font-semibold">
        <li><a href="/about/history-purpose" class="block py-1 hover:text-orange-400">History &amp; Purpose</a></li><li><a href="/about/headteacher-message" class="block py-1 hover:text-orange-400">Message from the Head Teacher</a></li><li><a href="/about/history-purpose" class="block py-1 hover:text-orange-400">Message from the Director</a></li>
        <li><a href="/#christian-values" class="block py-1 hover:text-orange-400">Christian Values</a></li>
        <li><a href="/#academics" class="block py-1 hover:text-orange-400">Academics (Kindergarten–P7)</a></li>
        <li><a href="/#sports-arts" class="block py-1 hover:text-orange-400">Sports, Arts &amp; Clubs</a></li>
        <li><a href="/careers" class="hover:text-white">Careers</a></li><li><a href="/volunteers" class="block py-1 hover:text-orange-400">Volunteers &amp; Internships</a></li>
        <li class="pt-2 flex gap-3">
          <a href="/admissions" class="flex-1 text-center py-2.5 rounded bg-orange-500 text-white font-bold">
            Apply Online
          </a>
          <a href="/giving" class="flex-1 text-center py-2.5 rounded border border-orange-400 text-orange-300 font-bold">
            Give / Sponsor
          </a>
        </li>
      </ul>
    </nav>
  {/if}
</header>

<main class="flex-1 bg-white text-slate-800 font-sans">
  {@render children()}
</main>

<footer class="bg-[#0B2545] text-blue-100 pt-16 pb-10 border-t-4 border-orange-500">
  <section aria-label="Footer directory" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
    <article>
      <h2 class="text-white font-extrabold text-lg">Triumph Christian School</h2>
      <p class="text-sm text-blue-200 mt-3 leading-relaxed">
        Nurturing Christ-centered character, academic excellence under the Uganda UNEB curriculum, and creative talents from Baby Class to Primary Seven.
      </p>
    </article>

    <nav aria-label="Footer quick links">
      <h2 class="text-orange-400 font-bold uppercase text-xs tracking-wider mb-3">Quick Links</h2>
      <ul class="space-y-2 text-sm">
        <li><a href="/admissions" class="hover:text-white">Online Student Application</a></li>
        <li><a href="/admissions#tuition" class="hover:text-white">Local (UGX) &amp; International (USD) Fees</a></li>
        <li><a href="/giving" class="hover:text-white">Sponsor a Child</a></li>
        <li><a href="/careers" class="hover:text-white">Careers</a></li><li><a href="/volunteers" class="hover:text-white">Volunteer, Intern &amp; Teaching Jobs</a></li>
      </ul>
    </nav>

    <address class="not-italic">
      <h2 class="text-orange-400 font-bold uppercase text-xs tracking-wider mb-3">School Offices</h2>
      <ul class="space-y-2 text-xs text-blue-200">
        <li>Director (Luke Muhwezi): <a href="mailto:director@triumphchristianschool.org" class="text-white hover:underline">director@triumphchristianschool.org</a></li>
        <li>Headteacher (Kyarimpa Prosy): <a href="mailto:headteacher@triumphchristianschool.org" class="text-white hover:underline">headteacher@triumphchristianschool.org</a></li>
        <li>Admissions: <a href="mailto:admissions@triumphchristianschool.org" class="text-white hover:underline">admissions@triumphchristianschool.org</a></li>
        <li>Volunteers: <a href="mailto:volunteer@triumphchristianschool.org" class="text-white hover:underline">volunteer@triumphchristianschool.org</a></li>
      </ul>
    </address>

    <article>
      <h2 class="text-orange-400 font-bold uppercase text-xs tracking-wider mb-3">Support Our Mission</h2>
      <p class="text-sm text-blue-200 mb-4">
        Partner with us locally or internationally to educate and mentor young leaders in Uganda.
      </p>
      <a
        href="/giving"
        class="inline-block px-5 py-2.5 rounded bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition"
      >
        Donate or Sponsor Today →
      </a>
    </article>
  </section>

  <p class="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-blue-900 text-xs text-blue-300 flex flex-wrap justify-between gap-2">
    <span>© {new Date().getFullYear()} Triumph Christian School Uganda. All rights reserved.</span>
    <span>"Our God Reigns" — Excellence in Faith &amp; Learning</span>
  </p>
</footer>
