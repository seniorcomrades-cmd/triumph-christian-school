

export const index = 7;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/volunteers/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/7.CX9rJmqy.js","_app/immutable/chunks/DA3_XdwX.js","_app/immutable/chunks/BXf0AG_T.js"];
export const stylesheets = [];
export const fonts = [];
