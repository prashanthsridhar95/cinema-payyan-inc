import { Children, isValidElement, useEffect, useRef } from "react";
import type { ReactNode, VideoHTMLAttributes } from "react";
import { VIDEO_POSTERS } from "./assets/assets";

type LazyVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "autoPlay" | "preload">;

/**
 * Muted, looping background video that only downloads and plays while it is
 * on (or near) screen, and pauses when scrolled away. Drop-in replacement for
 * `<video autoPlay muted loop playsInline>`.
 */
/** Poster for the video's first <source>, so it never shows as an empty box
 *  on phones that block autoplay (low-power / data-saver). */
function posterFor(children: ReactNode, src?: string): string | undefined {
  if (src) return VIDEO_POSTERS[src];
  for (const child of Children.toArray(children)) {
    if (isValidElement<{ src?: string }>(child) && child.props.src) return VIDEO_POSTERS[child.props.src];
  }
  return undefined;
}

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
    <video ref={ref} muted loop playsInline preload="none" poster={posterFor(children, props.src)} {...props}>
      {children}
    </video>
  );
}
