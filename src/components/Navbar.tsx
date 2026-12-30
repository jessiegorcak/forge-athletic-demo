import { useEffect, useState } from "react";
import { CinematicHubLink } from "./CinematicHubLink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(247,244,238,0.96)" : "rgba(247,244,238,0.88)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(28,27,25,0.10)",
        padding: "12px 0",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-3 group" aria-label="Forge Athletic Club Home">
          <span className="w-8 h-8 rounded-full border border-[#E4572E]/50 flex items-center justify-center text-[#8F2C12] font-editorial text-lg font-medium tracking-wider group-hover:bg-[#E4572E] group-hover:text-[#070709] transition-colors">
            F
          </span>
          <div className="leading-none">
            <span className="block text-sm tracking-[0.26em] font-medium text-[#1C1B19]">FORGE</span>
            <span className="block text-[9px] tracking-[0.24em] text-[#66615A] uppercase mt-1">
              Athletic Club
            </span>
          </div>
        </a>
        <CinematicHubLink
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            flexShrink: 0,
            minHeight: 40,
            padding: "6px 13px",
            borderRadius: 999,
            fontSize: 12,
            lineHeight: 1.2,
            fontWeight: 500,
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
            textDecoration: "none",
            color: "#1C1B19", backgroundColor: "rgba(255,255,255,0.72)", border: "1px solid rgba(28,27,25,0.22)",
          }}
        />
      </div>
    </header>
  );
}
