"use client";

import { useSyncExternalStore } from "react";
import { getSoundOn, playSound, setSoundOn, subscribeSound } from "@/lib/sound";

// One switch for all sound: interface sounds and background music. On by default.
export function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, getSoundOn, () => true);

  return (
    <button
      type="button"
      data-sound="own"
      onClick={() => {
        setSoundOn(!on);
        if (!on) playSound("open"); // confirms sound is on, and unlocks audio
      }}
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      className="focus-ring flex h-9 items-center gap-2 rounded-[4px] bg-ink px-3 text-[12px] font-normal text-paper md:h-[3.333rem] md:gap-[0.5rem] md:rounded-[0.25rem] md:px-[1rem] md:text-[1rem]"
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="md:h-[1.1rem] md:w-[1.1rem]">
        <path d="M2.5 6v4h2.6L8.5 13V3L5.1 6Z" fill={on ? "currentColor" : "none"} />
        {on ? <path d="M11 5.5a3.6 3.6 0 0 1 0 5M12.8 3.8a6 6 0 0 1 0 8.4" /> : <path d="m11 6 3 4m0-4-3 4" />}
      </svg>
      {on ? "sound on" : "sound off"}
    </button>
  );
}
