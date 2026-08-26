"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export function SpotlightCard({
  className,
  onMouseMove,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      ref.current!.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      ref.current!.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn("group/spotlight relative", className)}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spotlight:opacity-[0.15] dark:group-hover/spotlight:opacity-[0.25]"
        style={{
          background:
            "radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--brand) 0%, transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
