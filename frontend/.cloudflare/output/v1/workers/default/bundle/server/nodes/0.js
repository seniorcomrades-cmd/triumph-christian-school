

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.BeG0vjQ8.js","_app/immutable/chunks/DA3_XdwX.js"];
export const stylesheets = ["_app/immutable/assets/0.DKxjEuAw.css"];
export const fonts = [];
