"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Wraps a line drawing and flips `data-drawn` to "true" the first time it
 * scrolls into view, which starts the stroke animation in globals.css
 * (`.line-art`). With `immediate` it draws on mount (for pop-ups and the
 * hero). Reduced-motion users get the finished drawing straight away.
 */
export function DrawOnView({
  children,
  className,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      data-drawn={drawn ? "true" : "false"}
      className={`line-art ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
