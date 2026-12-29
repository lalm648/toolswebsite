/*
  Plays Brahui sounds one after another: stored clips, and sentences the site speaks when asked.

  Phones let a page play sound only from a tap, and a new sentence takes a moment to be made. So the
  player starts on the tap with a moment of silence, and the same player then carries the real sounds.
*/
const SILENCE = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";

export type Playing = { stop: () => void };

export function playSounds(addresses: string[], tell: (state: "making" | "playing" | "ended" | "failed") => void): Playing {
  const player = new Audio(SILENCE);
  const quit = new AbortController();
  let made = "";
  player.play().catch(() => {});
  const get = async (address: string) => {
    const answer = await fetch(address, { signal: quit.signal });
    if (!answer.ok) throw new Error(`${answer.status} ${address}`);
    return answer.blob();
  };
  const run = async () => {
    let next = get(addresses[0]);
    for (let at = 0; at < addresses.length; at++) {
      tell("making");
      const sound = await next;
      if (quit.signal.aborted) return;
      // The next sentence is made while this one is heard. Its failure is met on its own turn.
      if (at + 1 < addresses.length) { next = get(addresses[at + 1]); next.catch(() => {}); }
      URL.revokeObjectURL(made);
      made = URL.createObjectURL(sound);
      const ended = new Promise<void>((done, fail) => { player.onended = () => done(); player.onerror = () => fail(new Error("not played")); });
      ended.catch(() => {});
      player.src = made;
      await player.play();
      tell("playing");
      await ended;
    }
    tell("ended");
  };
  const stop = () => { quit.abort(); player.onended = player.onerror = null; player.pause(); URL.revokeObjectURL(made); };
  run().catch(() => { if (!quit.signal.aborted) { stop(); tell("failed"); } });
  return { stop };
}
