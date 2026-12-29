import { d as escape_html, l as attr } from "../../../chunks/server.js";
// src/routes/volunteers/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let type = "volunteer";
		let fullName = "";
		let email = "";
		let phone = "";
		let country = "Uganda";
		let specialization = "";
		let availabilityStart = "";
		let motivation = "";
		let submitting = false;
		$$renderer.push(`<header class="bg-[#0B2545] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-orange-500"><section class="max-w-5xl mx-auto"><p class="text-orange-400 font-extrabold uppercase tracking-wider text-xs">Serve &amp; Teach With Us</p> <h1 class="text-3xl sm:text-5xl font-extrabold mt-2">Volunteers, Internships &amp; Careers</h1> <p class="mt-4 text-blue-100 max-w-2xl text-base sm:text-lg">Join our team of dedicated educators, student interns, international volunteers, sports coaches, and music trainers shaping young lives in Uganda.</p></section></header> <section class="py-16 px-4 sm:px-6 lg:px-8 bg-white"><article class="max-w-3xl mx-auto"><header class="mb-8"><h2 class="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">Online Application Form</h2> <p class="text-sm text-slate-600 mt-1">Questions? Reach our coordinator at <a href="mailto:volunteer@triumphchristianschool.org" class="text-[#1D4E89] underline">volunteer@triumphchristianschool.org</a>.</p></header> `);
		{
			$$renderer.push(`<!--[-1--><form class="space-y-6 bg-[#EFF6FF]/60 p-6 sm:p-8 rounded-2xl border border-blue-100 shadow-sm">`);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <fieldset class="space-y-4"><legend class="text-lg font-extrabold text-[#0B2545] border-b border-blue-200 pb-2 w-full">Role &amp; Personal Details</legend> <p class="grid sm:grid-cols-2 gap-4"><label class="block text-sm font-semibold text-slate-700">Opportunity Type * `);
			$$renderer.select({
				value: type,
				class: "mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"
			}, ($$renderer) => {
				$$renderer.option({ value: "volunteer" }, ($$renderer) => {
					$$renderer.push(`Volunteer (Local / International)`);
				});
				$$renderer.option({ value: "intern" }, ($$renderer) => {
					$$renderer.push(`Teaching Practice / Student Intern`);
				});
				$$renderer.option({ value: "teacher" }, ($$renderer) => {
					$$renderer.push(`Qualified Teacher (Kindergarten / Primary)`);
				});
				$$renderer.option({ value: "sports_coach" }, ($$renderer) => {
					$$renderer.push(`Sports &amp; Fitness Coach`);
				});
				$$renderer.option({ value: "music_trainer" }, ($$renderer) => {
					$$renderer.push(`Music, Choir &amp; MDD Trainer`);
				});
			});
			$$renderer.push(`</label> <label class="block text-sm font-semibold text-slate-700">Full Name * <input type="text" required=""${attr("value", fullName)} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"/></label></p> <p class="grid sm:grid-cols-3 gap-4"><label class="block text-sm font-semibold text-slate-700">Email * <input type="email" required=""${attr("value", email)} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"/></label> <label class="block text-sm font-semibold text-slate-700">Phone / WhatsApp * <input type="tel" required=""${attr("value", phone)} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"/></label> <label class="block text-sm font-semibold text-slate-700">Country * <input type="text" required=""${attr("value", country)} class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"/></label></p> <p class="grid sm:grid-cols-2 gap-4"><label class="block text-sm font-semibold text-slate-700">Subject / Skill Specialization * <input type="text" required=""${attr("value", specialization)} placeholder="e.g. Lower Primary, Football, Keyboard &amp; Choir" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"/></label> <label class="block text-sm font-semibold text-slate-700">Preferred Start Date / Term * <input type="text" required=""${attr("value", availabilityStart)} placeholder="e.g. Term 1 2027 or June–August" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5"/></label></p> <label class="block text-sm font-semibold text-slate-700">Statement of Faith &amp; Motivation (min 20 characters) * <textarea rows="4" required="" minlength="20" class="mt-1 w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5">`);
			const $$body = escape_html(motivation);
			if ($$body) $$renderer.push(`${$$body}`);
			$$renderer.push(`</textarea></label> <label class="block text-sm font-semibold text-slate-700">Upload CV / Academic Transcripts (PDF/DOC/JPG) <input type="file" accept=".pdf,.doc,.docx,.jpg,.png" class="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#1D4E89] file:text-white file:font-semibold"/></label></fieldset> <button type="submit"${attr("disabled", submitting, true)} class="px-8 py-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-extrabold shadow-md transition">${escape_html("Submit Application")}</button></form>`);
		}
		$$renderer.push(`<!--]--></article></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map