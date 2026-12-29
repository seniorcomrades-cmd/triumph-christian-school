import { d as escape_html, i as ensure_array_like, l as attr, n as attr_style, o as stringify, t as attr_class } from "../../chunks/server.js";
import { t as onDestroy } from "../../chunks/index-server.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let slides = [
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
		let current = 0;
		let timer;
		onDestroy(() => clearInterval(timer));
		$$renderer.push(`<section class="relative h-[78vh] min-h-[520px] overflow-hidden bg-slate-900"><!--[-->`);
		const each_array = ensure_array_like(slides);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let s = each_array[i];
			$$renderer.push(`<div class="absolute inset-0 transition-opacity duration-1000"${attr_style(`opacity:${stringify(i === current ? 1 : 0)}`)}><img${attr("src", s.img)}${attr("alt", s.title)} class="kenburns h-full w-full object-cover svelte-1uha8ag"/> <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"></div></div>`);
		}
		$$renderer.push(`<!--]--> <div class="fade-up relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white svelte-1uha8ag"><img src="/images/logo.png" alt="Triumph logo" class="mb-4 h-20 w-20 rounded-full bg-white p-1 object-contain shadow-xl"/> <h1 class="max-w-3xl text-4xl font-black leading-tight md:text-6xl">${escape_html(slides[current].title)}</h1> <p class="mt-3 text-lg text-white/90 md:text-xl">${escape_html(slides[current].sub)}</p> <div class="mt-7 flex flex-wrap justify-center gap-3"><a href="/admissions" class="rounded-full bg-orange-500 px-7 py-3.5 font-bold shadow-lg hover:bg-orange-600">Apply Now →</a> <a href="/giving" class="rounded-full bg-white px-7 py-3.5 font-bold text-slate-900 shadow-lg hover:bg-slate-100">Give / Support</a></div> <div class="mt-8 flex gap-2"><!--[-->`);
		const each_array_1 = ensure_array_like(slides);
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			each_array_1[i];
			$$renderer.push(`<button${attr_class(`h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-orange-500" : "w-2.5 bg-white/60"}`)}${attr("aria-label", `Slide ${stringify(i + 1)}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <button class="absolute left-3 top-1/2 z-10 rounded-full bg-black/40 px-3 py-2 text-white text-xl">‹</button> <button class="absolute right-3 top-1/2 z-10 rounded-full bg-black/40 px-3 py-2 text-white text-xl">›</button></section> <div class="overflow-hidden bg-orange-500 py-2.5 text-white font-bold whitespace-nowrap"><div class="marquee inline-flex gap-8 svelte-1uha8ag"><span>✦ FAITH   ✦ EXCELLENCE   ✦ CHARACTER   ✦ DISCIPLINE   ✦ SERVICE  </span><span>✦ FAITH   ✦ EXCELLENCE   ✦ CHARACTER   ✦ DISCIPLINE   ✦ SERVICE  </span></div></div> <section class="mx-auto max-w-6xl px-4 py-12"><h2 class="text-center text-3xl font-black text-slate-900">Life at Triumph</h2> <p class="mt-2 text-center text-slate-600">Tap any card — photos zoom, cards lift, just like Kings.</p> <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
		const each_array_2 = ensure_array_like([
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
				d: "Teamwork, fitness & confidence on the field."
			},
			{
				img: "/images/hero-campus.jpg",
				t: "Dance & Joy",
				d: "Music, dance & happy beginnings in colour."
			}
		]);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let c = each_array_2[$$index_2];
			$$renderer.push(`<article class="card overflow-hidden rounded-2xl bg-white shadow-md svelte-1uha8ag"><div class="h-52 overflow-hidden"><img${attr("src", c.img)}${attr("alt", c.t)} class="h-full w-full object-cover svelte-1uha8ag"/></div> <div class="p-5"><h3 class="text-xl font-bold">${escape_html(c.t)}</h3><p class="mt-1 text-slate-600">${escape_html(c.d)}</p></div></article>`);
		}
		$$renderer.push(`<!--]--></div> <div class="mt-10 flex flex-wrap justify-center gap-3"><a href="/admissions" class="rounded-full bg-green-700 px-7 py-3 font-bold text-white">Start Application →</a> <a href="/volunteers" class="rounded-full border-2 border-slate-900 px-7 py-3 font-bold">Volunteer With Us</a></div></section> <div class="fixed bottom-0 left-0 right-0 z-50 flex gap-2 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur md:hidden"><a href="/admissions" class="flex-1 rounded-full bg-orange-500 py-3 text-center font-bold text-white">Apply Now</a> <a href="tel:+256700000000" class="rounded-full border px-5 py-3 font-bold">Call</a></div> <div class="h-16 md:hidden"></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map