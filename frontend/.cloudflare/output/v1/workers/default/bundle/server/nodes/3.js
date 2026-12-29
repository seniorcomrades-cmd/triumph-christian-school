

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admissions/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.CCMqoKz1.js","_app/immutable/chunks/DA3_XdwX.js","_app/immutable/chunks/BXf0AG_T.js"];
export const stylesheets = [];
export const fonts = [];
