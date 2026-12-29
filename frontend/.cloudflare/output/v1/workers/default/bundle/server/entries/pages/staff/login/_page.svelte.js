import { d as escape_html, l as attr } from "../../../../chunks/server.js";
import "../../../../chunks/navigation.js";
// src/routes/staff/login/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let email = "";
		let password = "";
		let loading = false;
		$$renderer.push(`<header class="bg-[#0B2545] text-white py-12 px-4 sm:px-6 lg:px-8 border-b-4 border-orange-500"><section class="max-w-md mx-auto text-center"><p class="text-orange-400 font-extrabold uppercase tracking-wider text-xs">Triumph Christian School</p> <h1 class="text-3xl font-extrabold mt-1">Staff &amp; Leadership Portal</h1> <p class="text-blue-200 text-sm mt-2">Sign in to review student admissions, volunteer applications, and donor pledges.</p></section></header> <section class="py-16 px-4 bg-[#EFF6FF]"><article class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-blue-100"><form class="space-y-5">`);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <fieldset class="space-y-4"><legend class="text-lg font-extrabold text-[#0B2545] border-b border-slate-200 pb-2 w-full">Authorized Sign In</legend> <label class="block text-sm font-semibold text-slate-700">School Email Address * <input type="email" required=""${attr("value", email)} placeholder="director@triumphchristianschool.org" class="mt-1 w-full rounded-lg border-slate-300 px-3.5 py-2.5 shadow-sm focus:border-[#1D4E89] focus:ring-[#1D4E89]"/></label> <label class="block text-sm font-semibold text-slate-700">Password * <input type="password" required=""${attr("value", password)} placeholder="••••••••••••" class="mt-1 w-full rounded-lg border-slate-300 px-3.5 py-2.5 shadow-sm focus:border-[#1D4E89] focus:ring-[#1D4E89]"/></label></fieldset> <button type="submit"${attr("disabled", loading, true)} class="w-full py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-extrabold shadow transition disabled:opacity-60">${escape_html("Access Dashboard")}</button></form></article></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map