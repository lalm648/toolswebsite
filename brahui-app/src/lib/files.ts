/* What the app keeps on the phone: small lists, newer words, and sounds already heard. */
import { Directory, File, Paths } from "expo-file-system";

const kept = (name: string) => new File(Paths.document, name);

export function readText(name: string): string | null {
  try {
    const file = kept(name);
    return file.exists ? file.textSync() : null;
  } catch { return null; }
}
export async function writeText(name: string, text: string): Promise<void> {
  // Written beside the old one and then moved over it, so a phone that goes off halfway never leaves half a file.
  const next = kept(`${name}.new`);
  await next.write(text);
  await next.move(kept(name), { overwrite: true });
}
export function removeText(name: string): void {
  try { const file = kept(name); if (file.exists) file.delete(); } catch { /* It is gone, or it will be written over. */ }
}

const SOUNDS = "sounds";
const folder = () => new Directory(Paths.document, SOUNDS);
let ready = false;
const coming = new Map<string, Promise<string>>();

export function soundAt(name: string): string | null {
  const file = new File(folder(), name);
  return file.exists ? file.uri : null;
}
/** The sound on the phone, fetched first if it is not there. */
export function fetchSound(name: string, address: string): Promise<string> {
  const here = soundAt(name);
  if (here) return Promise.resolve(here);
  const already = coming.get(name);
  if (already) return already;
  const get = (async () => {
    if (!ready) { folder().create({ idempotent: true, intermediates: true }); ready = true; }
    // Android may leave part of a file when the internet drops, so it takes its real name only when whole.
    const part = new File(folder(), `${name}.part`);
    try {
      await File.downloadFileAsync(address, part, { idempotent: true });
      await part.move(new File(folder(), name), { overwrite: true });
    } catch (error) {
      try { if (part.exists) part.delete(); } catch { /* Written over the next time. */ }
      throw error;
    }
    return new File(folder(), name).uri;
  })().finally(() => coming.delete(name));
  coming.set(name, get);
  return get;
}
export function soundsKept(): { count: number; bytes: number } {
  try {
    const files = folder().exists ? folder().list() : [];
    return { count: files.length, bytes: files.reduce((sum, file) => sum + (file.size ?? 0), 0) };
  } catch { return { count: 0, bytes: 0 }; }
}
export function removeSounds(): void {
  try { if (folder().exists) folder().delete(); } catch { /* Nothing was kept. */ }
  ready = false;
}
