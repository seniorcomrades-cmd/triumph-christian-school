export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["images/chapel-service.jpg","images/chapel-worship.jpg","images/crafts-exhibition.jpg","images/hero-campus.jpg","images/kindergarten-dance.jpg","images/logo.png","images/primary-dance.jpg","robots.txt"]),
	mime_types: {".jpg":"image/jpeg",".png":"image/png",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.BI2sc5wC.js",app:"_app/immutable/entry/app.DwWbn1z1.js",imports:["_app/immutable/entry/start.BI2sc5wC.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Tajvzt7p.js","_app/immutable/chunks/CAeUu6zF.js","_app/immutable/chunks/DWddJ1a2.js","_app/immutable/chunks/D2aqXoMZ.js","_app/immutable/chunks/DNTNvrel.js","_app/immutable/entry/app.DwWbn1z1.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js')),
		__memo(() => import('./nodes/8.js')),
		__memo(() => import('./nodes/9.js')),
		__memo(() => import('./nodes/10.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/admin",
			pattern: /^\/admin\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/admissions",
			pattern: /^\/admissions\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/careers",
			pattern: /^\/careers\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/giving",
			pattern: /^\/giving\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/staff/dashboard",
			pattern: /^\/staff\/dashboard\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/staff/dashboard/fees",
			pattern: /^\/staff\/dashboard\/fees\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 8 },
			endpoint: null
		},
		{
			id: "/staff/login",
			pattern: /^\/staff\/login\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 9 },
			endpoint: null
		},
		{
			id: "/volunteers",
			pattern: /^\/volunteers\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 10 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
