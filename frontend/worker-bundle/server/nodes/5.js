

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/careers/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.CyIE94X-.js","_app/immutable/chunks/D2aqXoMZ.js"];
export const stylesheets = [];
export const fonts = [];
