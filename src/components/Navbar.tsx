import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "Anatomy", href: "#anatomy" },
  { label: "Facility", href: "#facility" },
  { label: "Schedule", href: "#schedule" },
  { label: "Results", href: "#results" },
  { label: "Coaches", href: "#coaches" },
  { label: "TDEE Lab", href: "#macros" },
  { label: "Membership", href: "#membership" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{ backgroundColor: scrolled ? "rgba(247,244,238,0.96)" : "rgba(247,244,238,0.88)" }}
      className={
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 " +
        (scrolled
          ? "bg-[#F7F4EE]/85 backdrop-blur-xl border-b border-[#1C1B19]/10 py-3.5"
          : "bg-gradient-to-b from-[#F7F4EE]/80 to-transparent py-5")
      }
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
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

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.18em] text-[#55514B] hover:text-[#8F2C12] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#trial"
            className="px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium border border-[#E4572E]/60 text-[#8F2C12] hover:bg-[#E4572E] hover:text-[#070709] transition-all duration-300"
          >
            Private Tour
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 text-[#1C1B19] hover:text-[#8F2C12] transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F4EE]/98 backdrop-blur-xl border-b border-[#1C1B19]/10 px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#3B3833] hover:text-[#8F2C12] py-1"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#trial"
              onClick={() => setMobileOpen(false)}
              className="mt-2 text-center py-3 text-xs uppercase tracking-[0.2em] font-medium bg-[#E4572E] text-[#070709]"
            >
              Request Private Tour
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
