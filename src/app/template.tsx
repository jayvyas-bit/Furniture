import { ViewTransition } from "react";

// Re-mounts on every navigation: the old page leaves and the new one arrives
// as a named view transition (see .page-swap in globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition default="page-swap">
      <div>{children}</div>
    </ViewTransition>
  );
}
