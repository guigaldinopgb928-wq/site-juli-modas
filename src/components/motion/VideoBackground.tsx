import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface VideoBackgroundProps {
  posterDesktop: string;
  posterMobile: string;
  desktopMp4?: string;
  mobileMp4?: string;
  alt: string;
  className?: string;
  mediaClassName?: string;
  priority?: boolean;
}

export function VideoBackground({
  posterDesktop,
  posterMobile,
  desktopMp4,
  mobileMp4,
  alt,
  className = "",
  mediaClassName = "",
  priority = false
}: VideoBackgroundProps) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const poster = isMobile ? posterMobile : posterDesktop;
  const src = isMobile ? mobileMp4 || desktopMp4 : desktopMp4 || mobileMp4;

  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused || !visible || reduced) {
      video.pause();
      return;
    }

    void video.play().catch(() => undefined);
  }, [paused, reduced, visible, src]);

  const moving = !reduced && !paused && visible && ready;
  const imageFallback = (
    <picture>
      <source media="(max-width: 767px)" srcSet={posterMobile} />
      <img
        src={posterDesktop}
        alt={alt}
        width="1600"
        height="1200"
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        className={`h-full w-full object-cover ${moving ? "animate-hero-drift" : ""} ${mediaClassName}`}
      />
    </picture>
  );

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`} role="img" aria-label={alt}>
      {(!src || reduced) && imageFallback}
      {src && !reduced && (
        <>
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            width="1600"
            height="1200"
            className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${
              ready ? "opacity-0" : "opacity-100"
            } ${mediaClassName}`}
          />
          <video
            ref={videoRef}
            key={src}
            className={`h-full w-full object-cover transition duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            } ${moving ? "animate-hero-drift" : ""} ${mediaClassName}`}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            onCanPlay={() => setReady(true)}
          >
            <source src={src} type="video/mp4" />
          </video>
          <button
            type="button"
            aria-label={paused ? "Retomar vídeo" : "Pausar vídeo"}
            onClick={() => setPaused((value) => !value)}
            className="absolute bottom-5 right-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-[rgba(36,28,26,0.35)] text-white backdrop-blur-md transition hover:bg-[rgba(36,28,26,0.60)]"
          >
            {paused ? <Play aria-hidden="true" size={17} /> : <Pause aria-hidden="true" size={17} />}
          </button>
        </>
      )}
    </div>
  );
}
