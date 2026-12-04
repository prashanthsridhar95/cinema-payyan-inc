import { useEffect, useRef } from "react";
import type { VideoHTMLAttributes } from "react";

type LazyVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "autoPlay" | "preload">;

/**
 * Muted, looping background video that only downloads and plays while it is
 * on (or near) screen, and pauses when scrolled away. Drop-in replacement for
 * `<video autoPlay muted loop playsInline>`.
 */
export default function LazyVideo({ children, ...props }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (typeof IntersectionObserver === "undefined") {
      video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} muted loop playsInline preload="none" {...props}>
      {children}
    </video>
  );
}
