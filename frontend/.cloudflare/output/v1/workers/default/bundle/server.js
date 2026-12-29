import { create_server } from './server/index.js';
const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["images/chapel-service.jpg","images/chapel-worship.jpg","images/crafts-exhibition.jpg","images/hero-campus.jpg","images/kindergarten-dance.jpg","images/logo.png","images/primary-dance.jpg","robots.txt"]),
	mime_types: {".jpg":"image/jpeg",".png":"image/png",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.Oh_lrI5B.js",app:"_app/immutable/entry/app.BvPtCc4g.js",imports:["_app/immutable/entry/start.Oh_lrI5B.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/Tajvzt7p.js","_app/immutable/chunks/Da5Ey3AU.js","_app/immutable/chunks/CeC-QrYr.js","_app/immutable/chunks/DA3_XdwX.js","_app/immutable/chunks/B0h0_OaK.js","_app/immutable/entry/app.BvPtCc4g.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./server/nodes/0.js')),
		__memo(() => import('./server/nodes/1.js')),
		__memo(() => import('./server/nodes/2.js')),
		__memo(() => import('./server/nodes/3.js')),
		__memo(() => import('./server/nodes/4.js')),
		__memo(() => import('./server/nodes/5.js')),
		__memo(() => import('./server/nodes/6.js')),
		__memo(() => import('./server/nodes/7.js'))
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
			id: "/admissions",
			pattern: /^\/admissions\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/giving",
			pattern: /^\/giving\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/staff/dashboard",
			pattern: /^\/staff\/dashboard\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/staff/login",
			pattern: /^\/staff\/login\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/volunteers",
			pattern: /^\/volunteers\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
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
export const server = create_server(manifest);