

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/volunteers/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/10.DCjjnamz.js","_app/immutable/chunks/D2aqXoMZ.js","_app/immutable/chunks/CCOFumXq.js"];
export const stylesheets = [];
export const fonts = [];
