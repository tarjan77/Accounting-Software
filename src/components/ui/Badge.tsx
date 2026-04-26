import type { ReactNode } from "react";

type Tone = "neutral" | "green" | "amber" | "red" | "blue";

export function Badge({
  children,
  tone = "neutral"
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
