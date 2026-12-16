"use client";

import { useSyncExternalStore } from "react";
import { getMusicOn, setMusicOn, subscribeSound } from "@/lib/sound";

// Opt-in background music. Sits beside the sound and lights toggles in the menu.
export function MusicToggle() {
  const on = useSyncExternalStore(subscribeSound, getMusicOn, () => false);

  return (
    <button
      type="button"
      data-sound="own"
      onClick={() => setMusicOn(!on)}
      aria-pressed={on}
      aria-label={on ? "Turn music off" : "Turn music on"}
      className="focus-ring flex h-9 items-center gap-2 rounded-[4px] bg-ink px-3 text-[12px] font-normal text-paper md:h-[3.333rem] md:gap-[0.5rem] md:rounded-[0.25rem] md:px-[1rem] md:text-[1rem]"
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="md:h-[1.1rem] md:w-[1.1rem]">
        <path d="M6 12V3.5l7-1.5V10.5" />
        <circle cx="4.5" cy="12" r="1.5" fill={on ? "currentColor" : "none"} />
        <circle cx="11.5" cy="10.5" r="1.5" fill={on ? "currentColor" : "none"} />
        {!on && <path d="m2 14 12-12" />}
      </svg>
      {on ? "music on" : "music off"}
    </button>
  );
}
