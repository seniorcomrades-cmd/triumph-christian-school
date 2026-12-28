<script lang="ts">
  import { goto } from '$app/navigation';
  import { postJson } from '$lib/api';

  let email = $state('');
  let password = $state('');
  let loading = $state(false);
  let errorMessage = $state('');

  async function handleLogin(e: SubmitEvent) {
    e.preventDefault();
    loading = true;
    errorMessage = '';

    try {
      const res = await postJson<{ user: { fullName: string; role: string; title: string } }>(
        '/auth/login',
        { email, password }
      );
      sessionStorage.setItem('tcs_staff', JSON.stringify(res.user));
      await goto('/staff/dashboard');
    } catch (err: any) {
      errorMessage = err.message || 'Invalid email or password';
    } finally {
      loading = false;
    }
  }
</script>

<header class="bg-[#0B2545] text-white py-12 px-4 sm:px-6 lg:px-8 border-b-4 border-orange-500">
  <section class="max-w-md mx-auto text-center">
    <p class="text-orange-400 font-extrabold uppercase tracking-wider text-xs">Triumph Christian School</p>
    <h1 class="text-3xl font-extrabold mt-1">Staff &amp; Leadership Portal</h1>
    <p class="text-blue-200 text-sm mt-2">
      Sign in to review student admissions, volunteer applications, and donor pledges.
    </p>
  </section>
</header>

<section class="py-16 px-4 bg-[#EFF6FF]">
  <article class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
    <form onsubmit={handleLogin} class="space-y-5">
      {#if errorMessage}
        <p role="alert" class="p-3 rounded-lg bg-red-50 border border-red-300 text-red-700 text-sm font-semibold">
          {errorMessage}
        </p>
      {/if}

      <fieldset class="space-y-4">
        <legend class="text-lg font-extrabold text-[#0B2545] border-b border-slate-200 pb-2 w-full">
          Authorized Sign In
        </legend>

        <label class="block text-sm font-semibold text-slate-700">
          School Email Address *
          <input
            type="email"
            required
            bind:value={email}
            placeholder="director@triumphchristianschool.org"
            class="mt-1 w-full rounded-lg border-slate-300 px-3.5 py-2.5 shadow-sm focus:border-[#1D4E89] focus:ring-[#1D4E89]"
          />
        </label>

        <label class="block text-sm font-semibold text-slate-700">
          Password *
          <input
            type="password"
            required
            bind:value={password}
            placeholder="••••••••••••"
            class="mt-1 w-full rounded-lg border-slate-300 px-3.5 py-2.5 shadow-sm focus:border-[#1D4E89] focus:ring-[#1D4E89]"
          />
        </label>
      </fieldset>

      <button
        type="submit"
        disabled={loading}
        class="w-full py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-extrabold shadow transition disabled:opacity-60"
      >
        {loading ? 'Signing In...' : 'Access Dashboard'}
      </button>
    </form>
  </article>
</section>
