"use client";
import { useEffect, useRef, useState } from "react";

// Sets the video src only when it nears the viewport, so offscreen/hidden videos cost no bandwidth.
export default function LazyVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={active ? src : undefined}
      muted
      loop
      autoPlay
      playsInline
      preload="none"
      className={className}
    />
  );
}
