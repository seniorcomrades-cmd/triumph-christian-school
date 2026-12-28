<script lang="ts">
  import { postJson, uploadFile } from '$lib/api';

  let studentFirstName = $state('');
  let studentLastName = $state('');
  let dateOfBirth = $state('');
  let gender = $state<'Male' | 'Female'>('Female');
  let applyingForClass = $state('Baby Class');
  let applicantOrigin = $state<'local' | 'international'>('local');
  let previousSchool = $state('');
  let guardianName = $state('');
  let guardianPhone = $state('');
  let guardianEmail = $state('');
  let needsSponsorship = $state(false);
  let documentFile = $state<File | null>(null);

  let submitting = $state(false);
  let referenceCode = $state('');
  let errorMessage = $state('');

  const classes = [
    'Baby Class',
    'Middle Class',
    'Top Class',
    'P1',
    'P2',
    'P3',
    'P4',
    'P5',
    'P6',
    'P7',
  ];

  async function handleAdmissionSubmit(e: SubmitEvent) {
    e.preventDefault();
    submitting = true;
    errorMessage = '';
    referenceCode = '';

    try {
      let documentUrl: string | undefined;
      if (documentFile) {
        documentUrl = await uploadFile(documentFile);
      }

      const res = await postJson<{ referenceCode: string }>('/admissions', {
        studentFirstName,
        studentLastName,
        dateOfBirth,
        gender,
        applyingForClass,
        applicantOrigin,
        previousSchool: previousSchool || undefined,
        guardianName,
        guardianPhone,
        guardianEmail,
        needsSponsorship,
        documentUrl,
      });

      referenceCode = res.referenceCode;
    } catch (err: any) {
      errorMessage = err.message;
    } finally {
      submitting = false;
    }
  }
</script>

<header class="bg-[#0B2545] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-orange-500">
  <section class="max-w-5xl mx-auto">
    <p class="text-orange-400 font-extrabold uppercase tracking-wider text-xs">Uganda UNEB Admissions</p>
    <h1 class="text-3xl sm:text-5xl font-extrabold mt-2">Admissions &amp; Tuition</h1>
    <p class="mt-4 text-blue-100 max-w-2xl text-base sm:text-lg">
      Apply online for Kindergarten (Baby–Top Class) or Primary (P1–P7). Welcoming local Ugandan families, diaspora parents, and international sponsors.
    </p>
  </section>
</header>

<!-- TUITION STRUCTURE TABLE (LOCAL UGX & INTERNATIONAL USD) -->
<section id="tuition" aria-labelledby="tuition-heading" class="py-16 px-4 sm:px-6 lg:px-8 bg-[#EFF6FF]">
  <article class="max-w-5xl mx-auto">
    <header class="mb-8">
      <p class="text-orange-600 font-extrabold uppercase tracking-wider text-xs">Transparent Fee Structure</p>
      <h2 id="tuition-heading" class="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
        Termly Tuition &amp; Online Payment Options
      </h2>
      <p class="text-sm text-slate-600 mt-2">
        Fees cover UNEB instruction, daily porridge/lunch, and co-curricular clubs. Pay online via Mobile Money (UGX) or International Card/Transfer (USD).
      </p>
    </header>

    <figure class="m-0 overflow-x-auto rounded-xl shadow bg-white border border-blue-100">
      <table class="w-full text-left border-collapse text-sm">
        <thead class="bg-[#0B2545] text-white">
          <tr>
            <th scope="col" class="py-4 px-5 font-bold">Section / Class</th>
            <th scope="col" class="py-4 px-5 font-bold">Local Day Fee (UGX / Term)</th>
            <th scope="col" class="py-4 px-5 font-bold">International / Sponsor (USD / Term)</th>
            <th scope="col" class="py-4 px-5 font-bold">Includes</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr>
            <th scope="row" class="py-4 px-5 font-bold text-[#0B2545]">Kindergarten (Baby – Top Class)</th>
            <td class="py-4 px-5 font-semibold">UGX 350,000</td>
            <td class="py-4 px-5 font-semibold text-[#1D4E89]">$105 USD ($35/mo)</td>
            <td class="py-4 px-5 text-slate-600">Play materials, meals, phonics &amp; care</td>
          </tr>
          <tr class="bg-blue-50/40">
            <th scope="row" class="py-4 px-5 font-bold text-[#0B2545]">Lower Primary (P1 – P3)</th>
            <td class="py-4 px-5 font-semibold">UGX 420,000</td>
            <td class="py-4 px-5 font-semibold text-[#1D4E89]">$120 USD ($40/mo)</td>
            <td class="py-4 px-5 text-slate-600">Thematic UNEB lessons, meals, MDD &amp; sports</td>
          </tr>
          <tr>
            <th scope="row" class="py-4 px-5 font-bold text-[#0B2545]">Upper Primary (P4 – P7)</th>
            <td class="py-4 px-5 font-semibold">UGX 480,000</td>
            <td class="py-4 px-5 font-semibold text-[#1D4E89]">$135 USD ($45/mo)</td>
            <td class="py-4 px-5 text-slate-600">UNEB PLE prep, science practicals, meals &amp; clubs</td>
          </tr>
        </tbody>
      </table>
    </figure>

    <aside class="mt-6 p-5 rounded-xl bg-white border-l-4 border-orange-500 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <p class="text-sm text-slate-700">
        <strong>Already have a Student Reference Code?</strong> Settle tuition online in UGX or USD.
      </p>
      <a href="/giving?purpose=tuition_fee" class="px-5 py-2.5 rounded-md bg-[#1D4E89] hover:bg-[#0B2545] text-white text-sm font-bold transition">
        Pay Tuition Online →
      </a>
    </aside>
  </article>
</section>

<!-- ONLINE STUDENT APPLICATION FORM -->
<section aria-labelledby="apply-form-heading" class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
  <article class="max-w-3xl mx-auto">
    <header class="mb-8">
      <p class="text-orange-600 font-extrabold uppercase tracking-wider text-xs">Online Enrollment</p>
      <h2 id="apply-form-heading" class="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
        Student Admission Application Form
      </h2>
      <p class="text-sm text-slate-600 mt-1">
        Reviewed directly by Headteacher <strong>Kuarimpa Prosy</strong> and our Admissions Office (<a href="mailto:admissions@triumphchristianschool.org" class="text-[#1D4E89] underline">admissions@triumphchristianschool.org</a>).
      </p>
    </header>

    {#if referenceCode}
      <aside role="status" class="p-6 rounded-2xl bg-blue-50 border-2 border-[#1D4E89] text-[#0B2545] space-y-2">
        <h3 class="text-xl font-extrabold text-[#1D4E89]">Application Submitted Successfully!</h3>
        <p class="text-sm">
          Your Admissions Reference Code is <strong class="px-2 py-0.5 rounded bg-orange-500 text-white">{referenceCode}</strong>.
        </p>
        <p class="text-sm text-slate-700">
          Please keep this code for interview scheduling and online tuition payment.
        </p>
      </aside>
    {:else}
      <form onsubmit={handleAdmissionSubmit} class="space-y-8 bg-[#EFF6FF]/60 p-6 sm:p-8 rounded-2xl border border-blue-100 shadow-sm">
        {#if errorMessage}
          <p role="alert" class="p-4 rounded-lg bg-red-50 border border-red-300 text-red-700 text-sm font-semibold">
            {errorMessage}
          </p>
        {/if}

        <fieldset class="space-y-4">
          <legend class="text-lg font-extrabold text-[#0B2545] border-b border-blue-200 pb-2 w-full">
            1. Pupil Information
          </legend>

          <p class="grid sm:grid-cols-2 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              First Name *
              <input type="text" required bind:value={studentFirstName} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm focus:border-[#1D4E89] focus:ring-[#1D4E89]" />
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Last Name *
              <input type="text" required bind:value={studentLastName} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm focus:border-[#1D4E89] focus:ring-[#1D4E89]" />
            </label>
          </p>

          <p class="grid sm:grid-cols-3 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Date of Birth *
              <input type="date" required bind:value={dateOfBirth} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm" />
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Gender *
              <select bind:value={gender} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm">
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Applying For Class *
              <select bind:value={applyingForClass} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm">
                {#each classes as cls}
                  <option value={cls}>{cls}</option>
                {/each}
              </select>
            </label>
          </p>

          <p class="grid sm:grid-cols-2 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Applicant Category *
              <select bind:value={applicantOrigin} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm">
                <option value="local">Local Ugandan Student (UGX)</option>
                <option value="international">International / Sponsored Student (USD)</option>
              </select>
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Previous School (if any)
              <input type="text" bind:value={previousSchool} placeholder="Optional for Baby Class" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm" />
            </label>
          </p>
        </fieldset>

        <fieldset class="space-y-4">
          <legend class="text-base font-extrabold text-[#0B2545] px-2">Guardian / Parent Details</legend>
          <p class="grid sm:grid-cols-2 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Guardian Full Name *
              <input type="text" bind:value={guardianName} required placeholder="e.g. John Doe" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm" />
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Guardian Phone *
              <input type="tel" bind:value={guardianPhone} required placeholder="+256 700 000 000" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm" />
            </label>
          </p>
          <p class="grid sm:grid-cols-2 gap-4">
            <label class="block text-sm font-semibold text-slate-700">
              Guardian Email
              <input type="email" bind:value={guardianEmail} placeholder="parent@example.com" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm" />
            </label>
            <label class="flex items-center gap-2 text-sm font-semibold text-slate-700 pt-6">
              <input type="checkbox" bind:checked={needsSponsorship} class="w-4 h-4" />
              Needs Sponsorship / Financial Support?
            </label>
          </p>
          <p>
            <label class="block text-sm font-semibold text-slate-700">
              Supporting Document (optional - Birth Certificate / Report)
              <input type="file" onchange={(e) => documentFile = (e.target as HTMLInputElement).files?.[0] ?? null} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 shadow-sm" />
            </label>
          </p>
        </fieldset>

        <button type="submit" disabled={submitting} class="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-extrabold text-base transition">
          {submitting ? 'Submitting...' : 'Submit Application →'}
        </button>
      </form>
    {/if}
  </article>
</section>
