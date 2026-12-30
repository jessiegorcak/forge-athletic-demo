import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

interface DeferredPictureProps {
  avifSrcSet: string;
  webpSrcSet: string;
  sizes: string;
  img: ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };
}

/**
 * Below-the-fold picture that only starts downloading once the visitor scrolls,
 * so it never competes with the hero on first paint. Falls back to loading
 * shortly after the window load event for visitors who never scroll.
 */
export function DeferredPicture({ avifSrcSet, webpSrcSet, sizes, img }: DeferredPictureProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 2 && rect.bottom > -window.innerHeight) reveal();
    };
    const onScroll = () => check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // If the page was restored mid-scroll, reveal immediately.
    if (window.scrollY > 0) check();
    let idleTimer = 0;
    const onLoad = () => {
      idleTimer = window.setTimeout(reveal, 4000);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(idleTimer);
    };
  }, [ready]);

  return (
    <span ref={ref} className="block w-full h-full">
      {ready ? (
        <picture>
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          <img {...img} loading="lazy" decoding="async" />
        </picture>
      ) : null}
    </span>
  );
}
