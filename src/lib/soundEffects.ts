export type ObsidianSfxType =
  | "open"
  | "close"
  | "tab"
  | "file"
  | "tick"
  | "unlock";

export function emitSoundEvent(type: ObsidianSfxType): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ type: ObsidianSfxType }>("obsidian:sfx", {
      detail: { type },
    })
  );
}
