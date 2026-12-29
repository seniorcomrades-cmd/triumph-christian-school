import { d as escape_html, i as ensure_array_like, l as attr } from "../../../chunks/server.js";
import "../../../chunks/index-server.js";
import "../../../chunks/state.js";
import "../../../chunks/api.js";
// src/routes/giving/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let donorName = "";
		let donorEmail = "";
		let purpose = "general_fund";
		let currency = "UGX";
		let amount = "";
		let loading = false;
		let children = [];
		$$renderer.push(`<div class="max-w-5xl mx-auto p-6"><h1 class="text-3xl font-bold mb-2 text-center">Give to Triumph</h1> <p class="text-gray-600 mb-8 text-center">Partner with Triumph Christian School Uganda. Pay with Mobile Money or Card via Flutterwave.</p> `);
		if (children.length > 0) {
			$$renderer.push(`<!--[0--><section aria-labelledby="sponsor-directory-heading" class="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-blue-100 rounded-2xl mb-8"><article class="max-w-5xl mx-auto"><header class="mb-8 text-center"><p class="text-orange-600 font-extrabold uppercase tracking-wider text-xs">Change a Life Today</p> <h2 id="sponsor-directory-heading" class="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">Pupils Waiting for a Sponsor</h2></header> <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
			const each_array = ensure_array_like(children);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let child = each_array[$$index];
				$$renderer.push(`<li><article class="group bg-[#EFF6FF]/60 rounded-2xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition flex flex-col h-full"><figure class="relative h-56 m-0 overflow-hidden"><img${attr("src", child.photoUrl)}${attr("alt", child.displayName)} class="w-full h-full object-cover"/> <figcaption class="absolute top-3 left-3 bg-[#0B2545] text-white text-xs font-bold px-3 py-1 rounded-full">${escape_html(child.classLevel)} • Age ${escape_html(child.age)}</figcaption></figure> <section class="p-5 flex-1 flex flex-col justify-between"><header><h3 class="text-lg font-extrabold text-[#0B2545]">${escape_html(child.displayName)}</h3> <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${escape_html(child.story)}</p></header> <button type="button" class="mt-4 w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition">Sponsor ${escape_html(child.displayName)} ($${escape_html(child.monthlyGoalUsd)}/mo)</button></section></article></li>`);
			}
			$$renderer.push(`<!--]--></ul></article></section>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <form id="giving-form" class="space-y-4 max-w-xl mx-auto">`);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <input required="" placeholder="Full Name"${attr("value", donorName)} class="w-full border p-3 rounded"/> <input required="" type="email" placeholder="Email"${attr("value", donorEmail)} class="w-full border p-3 rounded"/> `);
		$$renderer.select({
			value: purpose,
			class: "w-full border p-3 rounded"
		}, ($$renderer) => {
			$$renderer.option({ value: "general_fund" }, ($$renderer) => {
				$$renderer.push(`General Fund`);
			});
			$$renderer.option({ value: "child_sponsorship" }, ($$renderer) => {
				$$renderer.push(`Child Sponsorship`);
			});
			$$renderer.option({ value: "building_fund" }, ($$renderer) => {
				$$renderer.push(`Building Fund`);
			});
			$$renderer.option({ value: "feeding_program" }, ($$renderer) => {
				$$renderer.push(`Feeding Program`);
			});
		});
		$$renderer.push(` <div class="flex gap-3">`);
		$$renderer.select({
			value: currency,
			class: "border p-3 rounded"
		}, ($$renderer) => {
			$$renderer.option({ value: "UGX" }, ($$renderer) => {
				$$renderer.push(`UGX - Uganda Shillings`);
			});
			$$renderer.option({ value: "USD" }, ($$renderer) => {
				$$renderer.push(`USD - Dollars`);
			});
		});
		$$renderer.push(` <input required="" type="number" placeholder="Amount"${attr("value", amount)} class="flex-1 border p-3 rounded"/></div> <button${attr("disabled", loading, true)} class="w-full bg-green-700 text-white py-3 rounded font-bold">${escape_html(`Give ${currency} ${amount}`)}</button></form></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map