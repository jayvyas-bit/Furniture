"use client";

import { useState } from "react";

// Plays public/videos/showroom.mp4 (and .webm if present) over the card's photo frames.
// Opt-in: set NEXT_PUBLIC_SHOWROOM_VIDEO=1 once the file is in place, so no 404 is requested before then.
// If it fails to load, the photo loop underneath shows instead.
export function ShowroomVideo() {
  const [ok, setOk] = useState(true);
  if (!ok || !process.env.NEXT_PUBLIC_SHOWROOM_VIDEO) return null;
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover"
      onError={() => setOk(false)}
    >
      <source src="/videos/showroom.webm" type="video/webm" onError={() => undefined} />
      <source src="/videos/showroom.mp4" type="video/mp4" onError={() => setOk(false)} />
    </video>
  );
}
