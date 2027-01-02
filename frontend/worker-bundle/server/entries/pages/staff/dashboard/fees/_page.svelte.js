import { i as ensure_array_like, p as escape_html, u as attr } from "../../../../../chunks/server.js";
import "../../../../../chunks/index-server.js";
import "../../../../../chunks/api.js";
// src/routes/staff/dashboard/fees/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let fees = {
			registrationFee: 5e4,
			rows: [{
				class: "Baby - Top",
				day: 0,
				boarding: 0
			}],
			note: ""
		};
		let msg = "";
		let saving = false;
		$$renderer.push(`<section class="py-10 px-4 bg-[#EFF6FF] min-h-[70vh]"><article class="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow"><h1 class="text-2xl font-extrabold">School Fees - Edit from Dashboard</h1> <label class="block font-bold mt-6">Registration Fee (UGX)</label> <input type="number"${attr("value", fees.registrationFee)} class="border rounded-md p-2 w-full"/> <!--[-->`);
		const each_array = ensure_array_like(fees.rows);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let row = each_array[i];
			$$renderer.push(`<div class="flex gap-2 mt-2"><input${attr("value", row.class)} placeholder="Class e.g. P1 - P3" class="border rounded p-2 flex-1"/> <input type="number"${attr("value", row.day)} placeholder="Day" class="border rounded p-2 w-32"/> <input type="number"${attr("value", row.boarding)} placeholder="Boarding" class="border rounded p-2 w-32"/> <button class="text-red-600 font-bold">Delete</button></div>`);
		}
		$$renderer.push(`<!--]--> <button class="mt-3 px-4 py-2 border rounded-lg font-bold">+ Add Class</button> <label class="block font-bold mt-6">Note</label> <input${attr("value", fees.note)} class="border rounded-md p-2 w-full" placeholder="Fees per term..."/> <button${attr("disabled", saving, true)} class="mt-6 px-6 py-3 bg-orange-500 text-white font-bold rounded-lg">Save Fees</button> <p class="mt-2 font-semibold">${escape_html(msg)}</p> <a href="/staff/dashboard">Back to Dashboard</a></article></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map