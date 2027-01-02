/* For looking at the app in a browser while it is being made. The phone uses files.ts. */
export const readText = (name: string): string | null => localStorage.getItem(name);
export async function writeText(name: string, text: string) { localStorage.setItem(name, text); }
export const removeText = (name: string) => localStorage.removeItem(name);
export const soundAt = (_name: string): string | null => null;
export const fetchSound = async (_name: string, address: string) => address;
export const soundsKept = () => ({ count: 0, bytes: 0 });
export const removeSounds = () => {};
