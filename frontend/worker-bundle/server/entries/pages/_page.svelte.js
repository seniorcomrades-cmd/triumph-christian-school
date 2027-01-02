import { i as ensure_array_like, n as attr_style, p as escape_html, r as derived, s as stringify, t as attr_class, u as attr } from "../../chunks/server.js";
import { t as onDestroy } from "../../chunks/index-server.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		typeof window !== "undefined" && window.location.hostname;
		let cms = {};
		function unwrap(v) {
			if (!v || typeof v !== "object") return {};
			return v.content || v.data || v;
		}
		let settings = derived(() => unwrap(cms.settings));
		let heroData = derived(() => unwrap(cms.hero));
		let triumphData = derived(() => unwrap(cms.triumph));
		let phone = derived(() => settings().phone || settings().title || "");
		let phoneHref = derived(() => phone() ? "tel:" + String(phone()).replace(/[^+0-9]/g, "") : "");
		derived(() => settings().whatsapp ? "https://wa.me/" + String(settings().whatsapp).replace(/[^0-9]/g, "") : "");
		let lifeCardsDefault = derived(() => [
			{
				img: "/images/kindergarten-dance.jpg",
				t: "Kindergarten",
				d: "Play, dance, phonics & faith-filled beginnings."
			},
			{
				img: "/images/primary-dance.jpg",
				t: "Exhibition",
				d: "Hands-on learning on display — crafts, food & pupil projects."
			},
			{
				img: "/images/crafts-exhibition.jpg",
				t: "Chapel Service",
				d: "Weekly worship with our chaplaincy, prayer & the Word."
			},
			{
				img: "/images/chapel-worship.jpg",
				t: "Creativity",
				d: "Art, crafts & hands-on exhibitions."
			},
			{
				img: "/images/chapel-service.jpg",
				t: "Sports & Games",
				d: "Volleyball with visiting coach, Football, teamwork, fitness & confidence on the field."
			},
			{
				img: "/images/hero-campus.jpg",
				t: "Dance & Joy",
				d: "Music, dance & happy beginnings in colour."
			}
		]);
		let lifeCards = derived(() => Array.isArray(triumphData().cards) && triumphData().cards.length ? triumphData().cards.map((c, i) => ({
			img: c.img || lifeCardsDefault()[i]?.img || "/images/hero-campus.jpg",
			t: c.t || c.title || lifeCardsDefault()[i]?.t || "",
			d: c.d || c.text || c.desc || lifeCardsDefault()[i]?.d || ""
		})) : lifeCardsDefault());
		let slidesDefault = [
			{
				img: "/images/hero-campus.jpg",
				title: "Welcome to Triumph Christian School",
				sub: "Faith • Excellence • Character — Kampala"
			},
			{
				img: "/images/kindergarten-dance.jpg",
				title: "Joyful Learning from the Start",
				sub: "Kindergarten — where love for learning begins"
			},
			{
				img: "/images/primary-dance.jpg",
				title: "Confidence in Every Child",
				sub: "Primary — talent, discipline & teamwork"
			},
			{
				img: "/images/crafts-exhibition.jpg",
				title: "Creativity on Display",
				sub: "Crafts Exhibition — hands that create"
			},
			{
				img: "/images/chapel-worship.jpg",
				title: "Grounded in Faith",
				sub: "Chapel — worship, values & community"
			},
			{
				img: "/images/chapel-service.jpg",
				title: "A School That Prays Together",
				sub: "Weekly chapel service with our chaplaincy"
			}
		];
		let slides = derived(() => Array.isArray(heroData().slides) && heroData().slides.length ? heroData().slides.map((s, i) => ({
			img: s.img || slidesDefault[i]?.img || "/images/hero-campus.jpg",
			title: s.title || slidesDefault[i]?.title || "",
			sub: s.sub || s.text || slidesDefault[i]?.sub || ""
		})) : slidesDefault);
		let current = 0;
		let timer;
		onDestroy(() => clearInterval(timer));
		$$renderer.push(`<section class="relative h-[78vh] min-h-[520px] overflow-hidden bg-slate-900"><!--[-->`);
		const each_array = ensure_array_like(slides());
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let s = each_array[i];
			$$renderer.push(`<div class="absolute inset-0 transition-opacity duration-1000"${attr_style(`opacity:${stringify(i === current ? 1 : 0)}`)}><img${attr("src", s.img)}${attr("alt", s.title)} class="kenburns h-full w-full object-cover svelte-1uha8ag"/> <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"></div></div>`);
		}
		$$renderer.push(`<!--]--> <div class="fade-up relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white svelte-1uha8ag"><img src="/images/logo.png" alt="Triumph logo" class="mb-4 h-20 w-20 rounded-full bg-white p-1 object-contain shadow-xl"/> <h1 class="max-w-3xl text-4xl font-black leading-tight md:text-6xl">${escape_html(slides()[current].title)}</h1> <p class="mt-3 text-lg text-white/90 md:text-xl">${escape_html(slides()[current].sub)}</p> <div class="mt-7 flex flex-wrap justify-center gap-3"><a href="/admissions" class="rounded-full bg-orange-500 px-7 py-3.5 font-bold shadow-lg hover:bg-orange-600">Apply Now →</a> <a href="/giving" class="rounded-full bg-white px-7 py-3.5 font-bold text-slate-900 shadow-lg hover:bg-slate-100">Give / Support</a></div> <div class="mt-8 flex gap-2"><!--[-->`);
		const each_array_1 = ensure_array_like(slides());
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			each_array_1[i];
			$$renderer.push(`<button${attr_class(`h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-orange-500" : "w-2.5 bg-white/60"}`)}${attr("aria-label", `Slide ${stringify(i + 1)}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <button class="absolute left-3 top-1/2 z-10 rounded-full bg-black/40 px-3 py-2 text-white text-xl">‹</button> <button class="absolute right-3 top-1/2 z-10 rounded-full bg-black/40 px-3 py-2 text-white text-xl">›</button></section> <div class="overflow-hidden bg-orange-500 py-2.5 text-white font-bold whitespace-nowrap"><div class="marquee inline-flex gap-8 svelte-1uha8ag"><span>✦ FAITH   ✦ EXCELLENCE   ✦ CHARACTER   ✦ DISCIPLINE   ✦ SERVICE  </span><span>✦ FAITH   ✦ EXCELLENCE   ✦ CHARACTER   ✦ DISCIPLINE   ✦ SERVICE  </span></div></div> <section class="mx-auto max-w-6xl px-4 py-12"><h2 class="text-center text-3xl font-black text-slate-900">Life at Triumph</h2> <p class="mt-2 text-center text-slate-600">Tap any card — photos zoom, cards lift, just like Kings.</p> <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
		const each_array_2 = ensure_array_like(lifeCards());
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let c = each_array_2[$$index_2];
			$$renderer.push(`<article class="card overflow-hidden rounded-2xl bg-white shadow-md svelte-1uha8ag"><div class="h-52 overflow-hidden"><img${attr("src", c.img)}${attr("alt", c.t)} class="h-full w-full object-cover svelte-1uha8ag"/></div> <div class="p-5"><h3 class="text-xl font-bold">${escape_html(c.t)}</h3><p class="mt-1 text-slate-600">${escape_html(c.d)}</p></div></article>`);
		}
		$$renderer.push(`<!--]--></div> <div class="mt-10 flex flex-wrap justify-center gap-3"><a href="/admissions" class="rounded-full bg-green-700 px-7 py-3 font-bold text-white">Start Application →</a> <a href="/volunteers" class="rounded-full border-2 border-slate-900 px-7 py-3 font-bold">Volunteer With Us</a></div></section> <section class="mx-auto max-w-6xl px-4 py-8"><div class="grid gap-5 md:grid-cols-2">`);
		if (cms.about?.title || cms.about?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.about?.title || "About Us")}</h2><p class="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">${escape_html(cms.about?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.academics?.title || cms.academics?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.academics?.title || "Academics")}</h2><p class="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">${escape_html(cms.academics?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms["admissions-info"]?.title || cms["admissions-info"]?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500 md:col-span-2"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms["admissions-info"]?.title || "Admissions")}</h2><p class="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">${escape_html(cms["admissions-info"]?.text || "")}</p><a href="/admissions" class="mt-4 inline-block rounded-full bg-green-700 px-6 py-3 font-bold text-white">Start Application →</a></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.fees?.note || cms.fees?.rows && cms.fees.rows.length) {
			$$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700 md:col-span-2"><div class="p-6"><h2 class="text-xl font-black text-slate-900">Fees</h2>`);
			if (cms.fees?.note) $$renderer.push(`<!--[0--><p class="mt-2 text-slate-600 whitespace-pre-line">${escape_html(cms.fees.note)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
			if (cms.fees?.rows?.length) {
				$$renderer.push(`<!--[0--><div class="mt-4 overflow-hidden rounded-xl border"><table class="w-full text-left text-sm"><thead><tr class="bg-slate-100"><th class="p-3">Class</th><th class="p-3">Tuition</th></tr></thead><tbody><!--[-->`);
				const each_array_3 = ensure_array_like(cms.fees.rows);
				for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
					let r = each_array_3[$$index_3];
					$$renderer.push(`<tr class="border-t"><td class="p-3">${escape_html(r.class)}</td><td class="p-3">${escape_html(r.tuition)}</td></tr>`);
				}
				$$renderer.push(`<!--]--></tbody></table></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></article>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.news?.title || cms.news?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.news?.title || "News")}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">${escape_html(cms.news?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.events?.title || cms.events?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.events?.title || "Events")}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">${escape_html(cms.events?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.staff?.title || cms.staff?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.staff?.title || "Our Staff")}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">${escape_html(cms.staff?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.testimonials?.title || cms.testimonials?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.testimonials?.title || "Testimonials")}</h2><p class="mt-2 text-slate-600 italic whitespace-pre-line">${escape_html(cms.testimonials?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.faqs?.title || cms.faqs?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-orange-500"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.faqs?.title || "FAQs")}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">${escape_html(cms.faqs?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.tenders?.title || cms.tenders?.text) $$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-white shadow-md border-t-4 border-green-700"><div class="p-6"><h2 class="text-xl font-black text-slate-900">${escape_html(cms.tenders?.title || "Tenders")}</h2><p class="mt-2 text-slate-600 whitespace-pre-line">${escape_html(cms.tenders?.text || "")}</p></div></article>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (cms.contact?.title || cms.contact?.text) {
			$$renderer.push(`<!--[0--><article class="overflow-hidden rounded-2xl bg-slate-900 shadow-md md:col-span-2"><div class="p-6"><h2 class="text-xl font-black text-white">${escape_html(cms.contact?.title || "Contact Us")}</h2><p class="mt-2 text-slate-300 whitespace-pre-line">${escape_html(cms.contact?.text || "")}</p>`);
			if (phone()) $$renderer.push(`<!--[0--><a${attr("href", phoneHref())} class="mt-4 inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white">Call Us — ${escape_html(phone())}</a>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></article>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></section> <div class="fixed bottom-0 left-0 right-0 z-50 flex gap-2 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur md:hidden"><a href="/admissions" class="flex-1 rounded-full bg-orange-500 py-3 text-center font-bold text-white">Apply Now</a> `);
		if (phone()) $$renderer.push(`<!--[0--><a${attr("href", phoneHref())} class="rounded-full border px-5 py-3 font-bold">Call — ${escape_html(phone())}</a>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="h-16 md:hidden"></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map