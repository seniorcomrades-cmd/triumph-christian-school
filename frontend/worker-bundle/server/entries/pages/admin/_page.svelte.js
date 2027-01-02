import { d as clsx, i as ensure_array_like, p as escape_html, t as attr_class, u as attr } from "../../../chunks/server.js";
import "../../../chunks/index-server.js";
// src/routes/admin/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		typeof window !== "undefined" && window.location.hostname;
		let email = "director@triumphchristianschool.org";
		let password = "";
		let loggedIn = !!(typeof localStorage !== "undefined" ? localStorage.getItem("token") || "" : "");
		let tabs = [
			"settings",
			"hero",
			"triumph",
			"home",
			"about",
			"academics",
			"sports",
			"fees",
			"admissions-info",
			"contact",
			"photos",
			"documents",
			"news",
			"events",
			"staff",
			"testimonials",
			"admissions",
			"recruitment",
			"donations",
			"event-applications",
			"feedback",
			"collaborations",
			"surveys",
			"faqs",
			"tenders"
		];
		let currentKey = "home";
		let content = {};
		let msg = "";
		let saving = false;
		let uploading = false;
		let newDocTitle = "";
		function pretty(s) {
			return String(s).replace(/_/g, " ").replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
		}
		$$renderer.push(`<main class="svelte-1jef3w8"><h1>Triumph Admin — Director</h1> `);
		if (!loggedIn) $$renderer.push(`<!--[0--><section><p>Login as Director. Just type words, no codes.</p><label class="svelte-1jef3w8">Email <input${attr("value", email)} class="svelte-1jef3w8"/></label><label class="svelte-1jef3w8">Password <input type="password"${attr("value", password)} class="svelte-1jef3w8"/></label><p><button class="svelte-1jef3w8">Login</button></p><p><b>${escape_html(msg)}</b></p></section>`);
		else {
			$$renderer.push(`<!--[-1--><header><button class="ghost svelte-1jef3w8">Logout</button> <span>✅ Logged in as Director</span></header> <nav class="svelte-1jef3w8"><!--[-->`);
			const each_array = ensure_array_like(tabs);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let t = each_array[$$index];
				$$renderer.push(`<button${attr_class(clsx(currentKey === t ? "" : "ghost"), "svelte-1jef3w8")}>${escape_html(pretty(t))}</button>`);
			}
			$$renderer.push(`<!--]--></nav> <section><h2>Editing: ${escape_html(pretty(currentKey))}</h2> <p><small class="svelte-1jef3w8">Type plain English in the boxes, then press Save.</small></p> `);
			{
				$$renderer.push(`<!--[-1--><!--[-->`);
				const each_array_14 = ensure_array_like(Object.keys(content));
				for (let $$index_15 = 0, $$length = each_array_14.length; $$index_15 < $$length; $$index_15++) {
					let key = each_array_14[$$index_15];
					if (typeof content[key] === "string") {
						$$renderer.push(`<!--[0--><label class="svelte-1jef3w8">${escape_html(pretty(key))} `);
						if (key === "text" || key === "description" || key === "body") {
							$$renderer.push(`<!--[0--><textarea rows="6" style="width:100%" placeholder="Write as much as you want - no limit" class="svelte-1jef3w8">`);
							const $$body_6 = escape_html(content[key]);
							if ($$body_6) $$renderer.push(`${$$body_6}`);
							$$renderer.push(`</textarea>`);
						} else if (content[key].length > 80) {
							$$renderer.push(`<!--[1--><textarea rows="4" class="svelte-1jef3w8">`);
							const $$body_7 = escape_html(content[key]);
							if ($$body_7) $$renderer.push(`${$$body_7}`);
							$$renderer.push(`</textarea>`);
						} else $$renderer.push(`<!--[-1--><input${attr("value", content[key])} class="svelte-1jef3w8"/>`);
						$$renderer.push(`<!--]--></label>`);
					} else if (typeof content[key] === "number") $$renderer.push(`<!--[1--><label class="svelte-1jef3w8">${escape_html(pretty(key))} <input type="number"${attr("value", content[key])} class="svelte-1jef3w8"/></label>`);
					else if (typeof content[key] === "boolean") {
						$$renderer.push(`<!--[2--><label class="svelte-1jef3w8">${escape_html(pretty(key))} `);
						$$renderer.select({
							value: content[key],
							class: ""
						}, ($$renderer) => {
							$$renderer.option({ value: true }, ($$renderer) => {
								$$renderer.push(`Yes`);
							});
							$$renderer.option({ value: false }, ($$renderer) => {
								$$renderer.push(`No`);
							});
						}, "svelte-1jef3w8");
						$$renderer.push(`</label>`);
					} else if (Array.isArray(content[key])) {
						$$renderer.push(`<!--[3--><label class="svelte-1jef3w8">${escape_html(pretty(key))} — one per line</label><textarea rows="4" class="svelte-1jef3w8">`);
						const $$body_8 = escape_html((content[key] || []).join("\n"));
						if ($$body_8) $$renderer.push(`${$$body_8}`);
						$$renderer.push(`</textarea>`);
					} else if (content[key] && typeof content[key] === "object") {
						$$renderer.push(`<!--[4--><fieldset class="svelte-1jef3w8"><legend>${escape_html(pretty(key))}</legend><!--[-->`);
						const each_array_15 = ensure_array_like(Object.keys(content[key]));
						for (let $$index_14 = 0, $$length = each_array_15.length; $$index_14 < $$length; $$index_14++) {
							let sub = each_array_15[$$index_14];
							if (typeof content[key][sub] === "string") {
								$$renderer.push(`<!--[0--><label class="svelte-1jef3w8">${escape_html(pretty(sub))} `);
								if (content[key][sub].length > 80) {
									$$renderer.push(`<!--[0--><textarea rows="3" class="svelte-1jef3w8">`);
									const $$body_9 = escape_html(content[key][sub]);
									if ($$body_9) $$renderer.push(`${$$body_9}`);
									$$renderer.push(`</textarea>`);
								} else $$renderer.push(`<!--[-1--><input${attr("value", content[key][sub])} class="svelte-1jef3w8"/>`);
								$$renderer.push(`<!--]--></label>`);
							} else if (typeof content[key][sub] === "number") $$renderer.push(`<!--[1--><label class="svelte-1jef3w8">${escape_html(pretty(sub))} <input type="number"${attr("value", content[key][sub])} class="svelte-1jef3w8"/></label>`);
							else if (typeof content[key][sub] === "boolean") {
								$$renderer.push(`<!--[2--><label class="svelte-1jef3w8">${escape_html(pretty(sub))} `);
								$$renderer.select({
									value: content[key][sub],
									class: ""
								}, ($$renderer) => {
									$$renderer.option({ value: true }, ($$renderer) => {
										$$renderer.push(`Yes`);
									});
									$$renderer.option({ value: false }, ($$renderer) => {
										$$renderer.push(`No`);
									});
								}, "svelte-1jef3w8");
								$$renderer.push(`</label>`);
							} else $$renderer.push("<!--[-1-->");
							$$renderer.push(`<!--]-->`);
						}
						$$renderer.push(`<!--]--></fieldset>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]-->`);
				}
				$$renderer.push(`<!--]--> <p><button${attr("disabled", saving, true)} class="svelte-1jef3w8">${escape_html("Save " + pretty(currentKey) + " ✅")}</button></p>`);
			}
			$$renderer.push(`<!--]--> `);
			$$renderer.push(`<!--[0--><fieldset class="svelte-1jef3w8"><legend>Attach Document / Circular To THIS Section - ${escape_html(pretty(currentKey))}</legend> <label class="svelte-1jef3w8">Choose File - PDF, Word, Excel, Photo <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.png" class="svelte-1jef3w8"/></label> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <label class="svelte-1jef3w8">Title For Parents - plain words <input${attr("value", newDocTitle)} placeholder="e.g. UNEB Circular, Admission Form, Fees PDF" class="svelte-1jef3w8"/></label> <p><button${attr("disabled", uploading, true)} class="svelte-1jef3w8">${escape_html("Attach To " + pretty(currentKey) + " ✅")}</button></p> <p><small class="svelte-1jef3w8">This file will be saved under Section = ${escape_html(pretty(currentKey))} and also listed in Documents tab.</small></p></fieldset>`);
			$$renderer.push(`<!--]--> <p><b>${escape_html(msg)}</b></p></section>`);
		}
		$$renderer.push(`<!--]--></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map