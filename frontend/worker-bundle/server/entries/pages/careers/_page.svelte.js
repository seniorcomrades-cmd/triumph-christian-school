import { a as head } from "../../../chunks/server.js";
import "../../../chunks/index-server.js";
// src/routes/careers/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head("1thlcsk", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Careers at Triumph | Triumph Christian School Uganda</title>`);
			});
		});
		$$renderer.push(`<section class="max-w-5xl mx-auto px-4 py-10"><h1 class="text-3xl font-bold text-blue-900">Careers at Triumph</h1> <p class="text-slate-600 mt-2">Join our Christ-centered team — nurturing character, excellence in faith &amp; learning, from Baby Class to Primary Seven. "Our God Reigns"</p> `);
		$$renderer.push(`<!--[0--><p class="mt-8">Loading vacancies...</p>`);
		$$renderer.push(`<!--]--> <div class="mt-10 bg-slate-50 rounded p-5 text-sm text-slate-600"><b>To add a job:</b> Director → /admin → tab <b>recruitment</b> → Add Job. It will appear here automatically.</div></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map