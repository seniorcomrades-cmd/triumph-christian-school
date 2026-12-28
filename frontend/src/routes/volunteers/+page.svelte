<script lang="ts">
  import { postJson, uploadFile } from '$lib/api';

  let type = $state<'teacher' | 'volunteer' | 'intern' | 'sports_coach' | 'music_trainer'>('volunteer');
  let fullName = $state('');
  let email = $state('');
  let phone = $state('');
  let country = $state('Uganda');
  let specialization = $state('');
  let availabilityStart = $state('');
  let motivation = $state('');
  let cvFile = $state<File | null>(null);

  let submitting = $state(false);
  let submitted = $state(false);
  let errorMessage = $state('');

  async function handleRecruitmentSubmit(e: SubmitEvent) {
    e.preventDefault();
    submitting = true;
    errorMessage = '';

    try {
      let cvUrl: string | undefined;
      if (cvFile) {
        cvUrl = await uploadFile(cvFile);
      }

      await postJson('/recruitment', {
        type,
        fullName,
        email,
        phone,
        country,
        specialization,
        availabilityStart,
        motivation,
        cvUrl,
      });

      submitted = true;
    } catch (err: any) {
      errorMessage = err.message;
    } finally {
      submitting = false;
    }
  }
</script>

<header class="bg-[#0B2545] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-orange-500">
  <section class="max-w-5xl mx-auto">
    <p class="text-orange-400 font-extrabold uppercase tracking-wider text-xs">Serve &amp; Teach With Us</p>
    <h1 class="text-3xl sm:text-5xl font-extrabold mt-2">Volunteers, Internships &amp; Careers</h1>
    <p class="mt-4 text-blue-100 max-w-2xl text-base sm:text-lg">
      Join our team of dedicated educators, student interns, international volunteers, sports coaches, and music trainers shaping young lives in Uganda.
    </p>
  </section>
</header>

<section class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
  <article class="max-w-3xl mx-auto">
    <header class="mb-8">
      <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Online Application Form</h2>
      <p class="text-sm text-slate-600 mt-1">
        Questions? Reach our coordinator at <a href="mailto:volunteer@triumphchristianschool.org" class="text-[#1D4E89] underline">volunteer@triumphchristianschool.org</a>.
      </p>
    </header>

    {#if submitted}
      <aside role="status" class="p-6 rounded-2xl bg-blue-50 border-2 border-[#1D4E89] space-y-2">
        <h3 class="text-xl font-extrabold text-[#0B2545]">Application Received!</h3>
        <p class="text-sm text-slate-700">
          Thank you, <strong>{fullName}</strong>. Our leadership team (Director Luke Muhwezi &amp; Headteacher Kuarimpa Prosy) will review your application and contact you at <strong>{email}</strong>.
        </p>
      </aside>
    {:else}
      <form onsubmit={handleRecruitmentSubmit} class="space-y-6 bg-[#EFF6FF]/60 p-6 sm:p-8 rounded-2xl border border-blue-100 shadow-sm">
        {#if errorMessage}
          <p role="alert" class="p-3 rounded bg-red-50 text-red-700 text-sm font-semibold">{errorMessage}</p>
        {/if}

        <fieldset class="space-y-4">
          <legend class="text-lg font-extrabold text-[#0B2545] border-b border-blue-200 pb-2 w-full">
            Role &amp; Personal Details
          </legend>

          <p class="grid sm:grid-cols-2 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Opportunity Type *
              <select bind:value={type} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5">
                <option value="volunteer">Volunteer (Local / International)</option>
                <option value="intern">Teaching Practice / Student Intern</option>
                <option value="teacher">Qualified Teacher (Kindergarten / Primary)</option>
                <option value="sports_coach">Sports &amp; Fitness Coach</option>
                <option value="music_trainer">Music, Choir &amp; MDD Trainer</option>
              </select>
            </label>

            <label class="block text-sm font-semibold text-slate-700">
              Full Name *
              <input type="text" required bind:value={fullName} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5" />
            </label>
          </p>

          <p class="grid sm:grid-cols-3 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Email *
              <input type="email" required bind:value={email} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5" />
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Phone / WhatsApp *
              <input type="tel" required bind:value={phone} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5" />
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Country *
              <input type="text" required bind:value={country} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5" />
            </label>
          </p>

          <p class="grid sm:grid-cols-2 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Subject / Skill Specialization *
              <input type="text" required bind:value={specialization} placeholder="e.g. Lower Primary, Football, Keyboard & Choir" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5" />
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Preferred Start Date / Term *
              <input type="text" required bind:value={availabilityStart} placeholder="e.g. Term 1 2027 or June–August" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5" />
            </label>
          </p>

          <label class="block text-sm font-semibold text-slate-700">
            Statement of Faith &amp; Motivation (min 20 characters) *
            <textarea rows="4" required minlength="20" bind:value={motivation} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"></textarea>
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Upload CV / Academic Transcripts (PDF/DOC/JPG)
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.png"
              onchange={(e) => (cvFile = e.currentTarget.files?.[0] ?? null)}
              class="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#1D4E89] file:text-white file:font-semibold"
            />
          </label>
        </fieldset>

        <button
          type="submit"
          disabled={submitting}
          class="px-8 py-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-extrabold shadow-md transition"
        >
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    {/if}
  </article>
</section>
