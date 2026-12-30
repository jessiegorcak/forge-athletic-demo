import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Play } from "lucide-react";

const TOTAL_FRAMES = 72;

function frameSrc(index: number, mobile: boolean) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, "0");
  return mobile
    ? `/media/frames-mobile/frame_${num}.webp`
    : `/media/frames-desktop/frame_${num}.webp`;
}

export function HeroScrollScrub() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    let cancelled = false;

    const loadIndex = (idx: number) => {
      if (cancelled || framesRef.current[idx]) return;
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(idx, isMobile);
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        setLoadedCount((c) => c + 1);
        if (idx === 0) setCanvasReady(true);
      };
    };

    let started = false;
    const startLoading = () => {
      if (started || cancelled) return;
      started = true;
      for (let i = 0; i < TOTAL_FRAMES; i += 4) loadIndex(i);
      window.setTimeout(() => {
        for (let i = 0; i < TOTAL_FRAMES; i++) {
          if (i % 4 !== 0) loadIndex(i);
        }
      }, 350);
    };

    const onFirstScroll = () => startLoading();
    window.addEventListener("scroll", onFirstScroll, { passive: true, once: true });
    const timer = window.setTimeout(startLoading, 1600);

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onFirstScroll);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawCover = (img: HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      // Portrait screens crop the sides; bias toward the athlete on the right of the frame.
      const focusX = cw < ch ? 0.7 : 0.5;
      const dx = (cw - dw) * focusX;
      const dy = (ch - dh) * 0.5;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const findNearestLoaded = (idx: number): HTMLImageElement | null => {
      if (framesRef.current[idx]) return framesRef.current[idx];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (idx - offset >= 0 && framesRef.current[idx - offset]) return framesRef.current[idx - offset];
        if (idx + offset < TOTAL_FRAMES && framesRef.current[idx + offset]) return framesRef.current[idx + offset];
      }
      return null;
    };

    let lastDrawn = -1;
    let rafId = 0;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetFrameRef.current = raw * (TOTAL_FRAMES - 1);
      setProgress(raw);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.14;
      const rounded = Math.round(currentFrameRef.current);
      if (rounded !== lastDrawn || lastDrawn === -1) {
        const img = findNearestLoaded(rounded);
        if (img) {
          drawCover(img);
          lastDrawn = rounded;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const currentFrameDisplay = String(Math.min(TOTAL_FRAMES, Math.round(progress * (TOTAL_FRAMES - 1)) + 1)).padStart(2, "0");

  // Three choreographed narrative beats across the 260vh scroll runway
  const beat1Opacity = Math.max(0, 1 - progress * 3.1);
  const beat2Opacity = Math.max(0, 1 - Math.abs(progress - 0.5) * 3.8);
  const beat3Opacity = Math.max(0, (progress - 0.68) * 3.4);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[250vh] sm:h-[270vh] bg-[#F7F4EE]"
      aria-label="Cinematic hero"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Instant LCP Poster behind Canvas */}
        <picture>
          <source
            type="image/avif"
            srcSet="/media/images/hero-poster.avif"
            media="(min-width: 768px)"
          />
          <source
            type="image/webp"
            srcSet="/media/images/hero-poster-mobile.webp"
            media="(max-width: 767px)"
          />
          <img
            src="/media/images/hero-poster.webp"
            alt="Athlete setting up for a deadlift in a bright, sunlit Forge Athletic Club strength studio"
            width={1280}
            height={720}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[68%_center] md:object-center"
          />
        </picture>

        {/* 72-Frame Scroll-Scrubbed Canvas */}
        <canvas
          ref={canvasRef}
          className={
            "absolute inset-0 w-full h-full transition-opacity duration-500 " +
            (canvasReady ? "opacity-100" : "opacity-0")
          }
          aria-hidden="true"
        />

        {/* Architectural Vignette & Contrast Gradient */}
        {/* Soft daylight wash keeps the headline legible without darkening the scene */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F4EE]/85 via-[#F7F4EE]/10 to-[#F7F4EE]/35 pointer-events-none md:hidden" />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#F7F4EE]/70 via-[#F7F4EE]/25 via-40% to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 hidden md:block bg-gradient-to-t from-[#F7F4EE]/80 to-transparent pointer-events-none" />

        {/* Beat 1: Opening Editorial Hero */}
        <div
          style={{ opacity: beat1Opacity, transform: `translateY(${progress * -32}px)` }}
          className="absolute inset-0 flex flex-col justify-end pb-24 sm:pb-28 px-5 sm:px-8 max-w-7xl mx-auto pointer-events-none"
        >
          <div className="max-w-2xl pointer-events-auto">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#E4572E]/35 bg-[#F7F4EE]/60 backdrop-blur-md mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E4572E]" />
              <span className="font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#8F2C12]">
                Waterfront District · Capped at 250 Members
              </span>
            </div>
            <h1 className="font-editorial text-5xl sm:text-7xl lg:text-[84px] leading-[0.94] font-normal tracking-[-0.02em] text-[#1C1B19]">
              Engineered <br />
              <span className="italic text-[#8F2C12]">for Force.</span>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#45413B] max-w-lg leading-relaxed font-light">
              A bright, sunlit performance club where expert coaching, strength science and
              restorative recovery come together under one roof.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#E4572E] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F26B3A] transition-colors"
              >
                Reserve a Session
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#anatomy"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#1C1B19]/25 bg-[#F7F4EE]/45 backdrop-blur-md text-[#1C1B19] text-xs uppercase tracking-[0.2em] hover:border-[#E4572E]/70 hover:text-[#8F2C12] transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Explore 3D Anatomy
              </a>
            </div>
          </div>
        </div>

        {/* Beat 2: Mid-Lift Telemetry Beat */}
        <div
          style={{ opacity: beat2Opacity }}
          className="absolute inset-0 flex items-center justify-center px-5 text-center pointer-events-none"
        >
          <div className="max-w-xl bg-[#F7F4EE]/55 backdrop-blur-md border border-[#1C1B19]/10 px-8 py-7">
            <p className="font-telemetry text-[11px] uppercase tracking-[0.26em] text-[#8F2C12] mb-3">
              02 · Velocity &amp; Ground Reaction Force
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C1B19] leading-tight">
              Every Rep Measured.<br />
              <span className="italic text-[#8F2C12]">Zero Guesswork.</span>
            </h2>
            <p className="mt-3 text-sm text-[#4A4640] leading-relaxed">
              Optical bar-speed trackers and embedded force plates calibrate load, tempo, and
              recovery to your nervous system in real time.
            </p>
          </div>
        </div>

        {/* Beat 3: Lockout & Invitation */}
        <div
          style={{ opacity: beat3Opacity }}
          className="absolute inset-0 flex flex-col justify-end items-end pb-24 sm:pb-28 px-5 sm:px-8 max-w-7xl mx-auto pointer-events-none"
        >
          <div className="max-w-md text-right pointer-events-auto bg-[#F7F4EE]/75 backdrop-blur-md border border-[#1C1B19]/10 px-6 py-5 sm:px-8 sm:py-7">
            <p className="font-telemetry text-[11px] uppercase tracking-[0.26em] text-[#8F2C12] mb-3">
              03 · Private Longevity Club
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl text-[#1C1B19] leading-[0.98]">
              Quiet Power.<br />
              <span className="italic text-[#8F2C12]">Built to Last.</span>
            </h2>
            <a
              href="#membership"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8F2C12] border-b border-[#E4572E]/60 pb-1 hover:text-[#1C1B19] hover:border-[#1C1B19] transition-colors"
            >
              View Founding Memberships
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Scroll Telemetry Strip */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[#1C1B19]/10 bg-[#F7F4EE]/70 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#8F2C12]">
                FRAME {currentFrameDisplay} / {TOTAL_FRAMES}
              </span>
              <div className="hidden sm:block w-36 h-[2px] bg-[#1C1B19]/15 overflow-hidden">
                <div
                  className="h-full bg-[#E4572E] transition-all duration-75"
                  style={{ width: `${Math.max(4, progress * 100)}%` }}
                />
              </div>
              <span className="hidden md:inline font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#6E6961]">
                {loadedCount >= TOTAL_FRAMES ? "1080P SEQUENCE LOCKED" : `STREAMING ${Math.round((loadedCount / TOTAL_FRAMES) * 100)}%`}
              </span>
            </div>
            <div className="flex items-center gap-3 font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#55514B]">
              <span>Scroll to Scrub Lift</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E4572E] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
